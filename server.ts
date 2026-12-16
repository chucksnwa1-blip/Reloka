import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";
import {
  validateProfileCompleteness,
  evaluateAllRoutesForProfile,
  getCountryChartSummaries,
  calculateFSWScore,
  calculateCRSScore,
  calculateGermanyChancenkarteScore,
  calculateUKSkilledWorkerScore,
  calculateAustraliaPoints,
  calculateUSAEB2NIWScore,
  calculateLuxembourgBlueCardScore,
  calculatePortugalD8Score,
  calculateNetherlandsKennismigrantScore,
  calculateIrelandCSEPScore,
  calculateUAEGoldenVisaScore,
  getCountryPoFThreshold,
  analyzeBankStatementBalance,
  validateCredentialAssessmentBody,
  STANDARD_DISCLAIMER
} from "./src/utils/immigrationRulesEngine";
import { INITIAL_VISA_PATHWAYS } from "./src/data/mockDatabase";
import { OFFICIAL_COUNTRY_SOURCES, isOfficialGovernmentUrl } from "./src/data/officialSourceDomains";
import { LAST_CHECKED_DATE } from "./src/data/groundedPathwayRepository";
import { groundedPolicyService, RateLimitError } from "./src/server/groundedPolicyService";
import {
  getAdminAuthStatus,
  setupInitialAdminPassword,
  verifyAdminPassword,
  issueAdminSessionToken,
  verifyAdminSessionToken,
  createPaymentRequest,
  listAllPaymentRequests,
  confirmPaymentRequest,
  createStandaloneAccessCode,
  revokePaymentRequest,
  verifyUserAccessCode,
  createRefundRequest,
  listAllRefundRequests,
  updateRefundStatus
} from "./src/server/roadmapOrderStore";
import {
  approvePartnerSubmission,
  createPartnerSubmission,
  getPublishedPartnersPublic,
  listAllPartnerSubmissions,
  PartnerCategory,
  rejectPartnerSubmission
} from "./src/server/partnerSubmissionStore";
import { TargetCountry } from "./src/types";

dotenv.config();

const app = express();
app.set("trust proxy", 1);
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

function createRateLimiter(options: { windowMs: number; max: number; message: string }): express.RequestHandler {
  const hits = new Map<string, number[]>();
  return (req, res, next) => {
    const clientIp = (req.headers["x-forwarded-for"] as string)?.split(",")[0]?.trim() || req.ip || "unknown";
    const now = Date.now();
    const recent = (hits.get(clientIp) || []).filter((ts) => now - ts < options.windowMs);
    if (recent.length >= options.max) {
      return res.status(429).json({
        success: false,
        rateLimited: true,
        error: options.message
      });
    }
    recent.push(now);
    hits.set(clientIp, recent);
    if (hits.size > 5000) {
      hits.clear();
    }
    return next();
  };
}

const aiChatLimiter = createRateLimiter({
  windowMs: 5 * 60 * 1000,
  max: 20,
  message: "Too many questions sent in a short time. Please wait a couple of minutes and try again."
});

const refreshAllLimiter = createRateLimiter({
  windowMs: 10 * 60 * 1000,
  max: 5,
  message: "Please wait a few minutes before checking all 10 countries again."
});

const adminAuthLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: "Too many sign-in attempts. Please wait 15 minutes and try again."
});

let ai: GoogleGenAI | null = null;
try {
  if (process.env.GEMINI_API_KEY) {
    ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build"
        }
      }
    });
  }
} catch (err) {
  console.warn("Search client setup deferred or key missing:", err);
}

function getGeminiClient(): GoogleGenAI {
  if (!ai) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY is not set in environment variables.");
    }
    ai = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build"
        }
      }
    });
  }
  return ai;
}

const VALID_10_COUNTRIES: TargetCountry[] = [
  "CAN",
  "DEU",
  "GBR",
  "LUX",
  "NLD",
  "IRL",
  "PRT",
  "AUS",
  "USA",
  "ARE"
];

// 1. Single-Source Eligibility Check API (10 Countries, 13 Routes)
app.post("/api/eligibility/evaluate", async (req, res) => {
  try {
    const profile = req.body;
    const completeness = validateProfileCompleteness(profile);

    if (!completeness.isComplete) {
      return res.status(400).json({
        success: false,
        isIncomplete: true,
        missingFields: completeness.missingFields,
        message: "Please fill in all your profile details before checking your visa options.",
        disclaimer: STANDARD_DISCLAIMER
      });
    }

    const storedThresholds = groundedPolicyService.getStoredThresholds();
    const evaluatedRoutes = evaluateAllRoutesForProfile(profile, INITIAL_VISA_PATHWAYS, storedThresholds);
    const countrySummaries = getCountryChartSummaries(evaluatedRoutes);
    const topRoute = evaluatedRoutes[0];

    const fswEduMap: Record<string, any> = {
      PHD: "PHD",
      MASTERS: "MASTERS",
      BACHELORS: "BACHELORS",
      DIPLOMA: "TWO_YEAR_DIPLOMA",
      HIGH_SCHOOL: "SECONDARY"
    };
    const langOverall = Number(profile.languageProficiency?.overall || 0);
    const clbVal =
      profile.languageProficiency?.clbLevel ||
      (langOverall >= 8 ? 10 : langOverall >= 7.5 ? 9 : langOverall >= 7 ? 8 : langOverall >= 6 ? 7 : langOverall >= 5 ? 5 : 4);

    const fswCalc = calculateFSWScore(
      {
        age: Number(profile.age),
        highestEducation: fswEduMap[profile.highestEducation] || "SECONDARY",
        yearsExperience: Number(profile.yearsExperience),
        language: {
          firstLangCLB: {
            listening: clbVal,
            reading: clbVal,
            writing: clbVal,
            speaking: clbVal
          }
        },
        hasArrangedEmployment: Boolean(profile.hasJobOffer),
        adaptability: {
          arrangedEmploymentInCanada: Boolean(profile.hasJobOffer),
          relativeInCanada: false
        }
      },
      storedThresholds.CAN
        ? {
            passMark: storedThresholds.CAN.pointsPassMark,
            sourceUrl: storedThresholds.CAN.sourceUrl,
            lastVerified: storedThresholds.CAN.lastVerified,
            isVerified: storedThresholds.CAN.isVerified,
            verificationStatus: storedThresholds.CAN.verificationStatus
          }
        : undefined
    );

    const crsCalc = calculateCRSScore({
      hasSpouse: Number(profile.familyMembersCount || 1) > 1,
      age: Number(profile.age),
      highestEducation: fswEduMap[profile.highestEducation] || "SECONDARY",
      firstLangCLB: {
        listening: clbVal,
        reading: clbVal,
        writing: clbVal,
        speaking: clbVal
      },
      canadianWorkExperienceYears: Number(profile.canadianWorkExperienceYears || 0),
      hasHighWageCanadianWorkBonus: Boolean(profile.hasHighWageCanadianWorkBonus),
      foreignWorkExperienceYears: Number(profile.yearsExperience),
      jobOfferWageTier: Boolean(profile.hasJobOffer)
        ? profile.jobOfferWageTier || "UNCONFIRMED"
        : "UNCONFIRMED",
      additionalPoints: {
        siblingInCanadaCitizenOrPR: false
      }
    });

    const pofCanada = getCountryPoFThreshold("CAN", Number(profile.familyMembersCount || 1));

    return res.json({
      success: true,
      data: {
        topRecommendedRoute: topRoute?.pathwayName,
        topCountryCode: topRoute?.countryCode,
        topMatchLabel: topRoute?.matchLabel,
        summaryReason: topRoute?.plainReason,
        routes: evaluatedRoutes,
        countrySummaries,
        canadaScores: {
          fsw: fswCalc,
          crs: crsCalc,
          proofOfFunds: pofCanada
        }
      },
      lastChecked: LAST_CHECKED_DATE,
      disclaimer: STANDARD_DISCLAIMER
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message || "Could not check your options right now." });
  }
});

// 2. Document & Savings Self-Check API (Never claims verification)
app.post("/api/documents/analyze", async (req, res) => {
  try {
    const {
      documentName = "Uploaded Document",
      category = "PASSPORT",
      localAmount = 0,
      localCurrency = "NGN",
      targetCountry = "CAN",
      familySize = 1,
      credentialBody = "",
      simulateLumpSum = false,
      accountHolderName = ""
    } = req.body;

    const RATES_TO_USD: Record<string, number> = {
      NGN: 0.00067,
      INR: 0.012,
      PKR: 0.0036,
      KES: 0.0077,
      GHS: 0.066,
      ZAR: 0.055,
      EUR: 1.087,
      GBP: 1.282,
      CAD: 0.74,
      AUD: 0.665,
      AED: 0.2723,
      USD: 1.0
    };

    const rate = RATES_TO_USD[localCurrency] || 0.00067;
    const amountUSD = Number(localAmount || 0) * rate;
    const countryKey = VALID_10_COUNTRIES.includes(targetCountry) ? targetCountry : "CAN";

    const statutoryPof = getCountryPoFThreshold(countryKey, Number(familySize || 1));
    const isSufficient = amountUSD >= statutoryPof.approxUSDThreshold;
    const diffUSD = Math.abs(amountUSD - statutoryPof.approxUSDThreshold);

    let bankStatementReport = null;
    if (category === "BANK_STATEMENT" && Number(localAmount) > 0) {
      const closingBal = Number(localAmount);
      const txs = req.body.transactions || [
        { id: "tx_1", date: "Month 1", description: "Regular deposit", amount: Math.round(closingBal * 0.12), type: "CREDIT", runningBalance: Math.round(closingBal * 0.5) },
        {
          id: "tx_2",
          date: "Month 6",
          description: simulateLumpSum ? "Large recent deposit" : "Regular deposit",
          amount: simulateLumpSum ? Math.round(closingBal * 0.35) : Math.round(closingBal * 0.12),
          type: "CREDIT",
          runningBalance: closingBal
        }
      ];
      const monthlyBalances = req.body.monthlyBalances || [
        Math.round(closingBal * 0.6),
        Math.round(closingBal * 0.7),
        Math.round(closingBal * 0.8),
        Math.round(closingBal * 0.85),
        Math.round(closingBal * 0.92),
        closingBal
      ];

      bankStatementReport = analyzeBankStatementBalance({
        accountHolderName: accountHolderName || "Your Account",
        currency: localCurrency,
        closingBalance: closingBal,
        statementStartDate: "6 months ago",
        statementEndDate: "Today",
        monthlyBalances,
        transactions: txs
      });
    }

    let ecaValidationResult = null;
    if (category === "CREDENTIAL_EVALUATION" || category === "TRANSCRIPT") {
      const selectedEca =
        credentialBody ||
        req.body.selectedBody ||
        (documentName.includes("ZAB") ? "ZAB" : documentName.includes("ECCTIS") ? "ECCTIS" : "WES_CANADA");
      ecaValidationResult = validateCredentialAssessmentBody(countryKey, selectedEca);
    }

    return res.json({
      success: true,
      documentName,
      category,
      statusLabel: "UPLOADED",
      note: "Reloka does not verify documents. Only the government or an approved check body can verify your papers.",
      pofAnalysis: {
        localAmount: Number(localAmount || 0),
        localCurrency,
        convertedUSD: Math.round(amountUSD),
        targetCountry: countryKey,
        embassyRequiredThresholdUSD: statutoryPof.approxUSDThreshold,
        embassyThresholdNative: statutoryPof.nativeDisplayString,
        holdingPeriodDays: statutoryPof.holdingPeriodDays,
        statutoryRuleSummary: statutoryPof.statutoryRuleSummary,
        officialUrl: statutoryPof.officialUrl,
        isSufficient,
        surplusDeficitUSD: Math.round(diffUSD),
        exchangeRateText: `Approximate rate: 1 ${localCurrency} ≈ $${rate.toFixed(6)} USD (checked ${LAST_CHECKED_DATE})`
      },
      bankStatementReport,
      ecaValidationResult
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message || "Could not check this document right now." });
  }
});

// 2b. Plain Document Self-Check Helper
app.post("/api/documents/anomaly-detection", async (req, res) => {
  try {
    const {
      documentId = `doc_${Date.now()}`,
      documentName = "Uploaded File",
      category = "PASSPORT"
    } = req.body;

    return res.json({
      success: true,
      data: {
        documentId,
        documentName,
        category,
        authenticityStatus: "UPLOADED",
        analyzedAt: new Date().toISOString(),
        summaryConclusion:
          "File saved to your checklist. Reloka has not checked or approved this document — please verify your paper copies match official government instructions.",
        manualReviewRequired: false,
        checklist: [
          "Confirm your name matches your passport exactly.",
          "Make sure scans are clear, full-page, and in color.",
          "Check expiry dates before submitting any official form."
        ]
      }
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message || "Could not run file check." });
  }
});

// 2c. User Document Self-Status Update (Uploaded / Checked off by you / Needs info)
app.post("/api/documents/manual-review", (req, res) => {
  try {
    const { documentId, action = "CHECK_OFF", notes = "Checked off by user." } = req.body;
    const updatedStatus =
      action === "REQUEST_REPLACEMENT" ? "NEEDS_INFO" : action === "CHECK_OFF" ? "CHECKED_BY_YOU" : "UPLOADED";

    res.json({
      success: true,
      documentId,
      action,
      updatedStatus,
      updatedAt: new Date().toISOString(),
      notes,
      message: `Saved status '${updatedStatus}' for your checklist.`
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message || "Could not update document status." });
  }
});

// 3 & 4. Preview Endpoints (Coming Soon)
app.post("/api/marketplace/match", (req, res) => {
  const { targetCountry } = req.body;
  res.json({
    success: true,
    previewOnly: true,
    message: `Showing sample listings for ${targetCountry || "all 10 countries"}. Direct booking is coming soon.`
  });
});

app.post("/api/escrow/action", (_req, res) => {
  return res.status(410).json({
    success: false,
    status: "COMING_SOON",
    error: "This feature is coming later."
  });
});

// 5. Official Government Rules Lookup & Refresh API
app.post("/api/visa/grounded-updates", async (req, res) => {
  try {
    const { countryCode, countryName, forceRefresh } = req.body;
    let target: TargetCountry = "CAN";

    const code = (countryCode || "").toUpperCase();
    if (VALID_10_COUNTRIES.includes(code as TargetCountry)) {
      target = code as TargetCountry;
    } else if (countryName) {
      const name = countryName.toLowerCase();
      if (name.includes("canada")) target = "CAN";
      else if (name.includes("germany")) target = "DEU";
      else if (name.includes("united kingdom") || name.includes("britain") || name.includes("uk")) target = "GBR";
      else if (name.includes("luxembourg")) target = "LUX";
      else if (name.includes("netherlands")) target = "NLD";
      else if (name.includes("ireland")) target = "IRL";
      else if (name.includes("portugal")) target = "PRT";
      else if (name.includes("australia")) target = "AUS";
      else if (name.includes("united states") || name.includes("usa")) target = "USA";
      else if (name.includes("emirates") || name.includes("uae")) target = "ARE";
    }

    const clientIp = (req.headers["x-forwarded-for"] as string)?.split(",")[0]?.trim() || req.ip || "unknown";
    const result = await groundedPolicyService.getCountryData(target, Boolean(forceRefresh), clientIp);

    return res.json({
      success: true,
      data: result.data,
      thresholds: groundedPolicyService.getStoredThresholds(),
      isFreshLookup: result.isLiveGrounded,
      message: result.message,
      lastRefreshedAt: result.data.lastVerifiedDate
    });
  } catch (err: any) {
    if (err instanceof RateLimitError) {
      return res.status(429).json({
        success: false,
        rateLimited: true,
        retryAfterSeconds: err.retryAfterSeconds,
        error: err.message
      });
    }
    console.error("Error in /api/visa/grounded-updates:", err);
    res.status(500).json({
      success: false,
      error: "Could not check official government websites right now. Please try again later."
    });
  }
});

// Rate-limited Refresh all 10 countries (admin / scheduled safe trigger)
let lastPublicAllRefreshAt = 0;
app.post("/api/visa/refresh-all", refreshAllLimiter, async (_req, res) => {
  try {
    const now = Date.now();
    if (now - lastPublicAllRefreshAt < 10 * 60 * 1000) {
      return res.status(429).json({
        success: false,
        rateLimited: true,
        error: "All countries were checked recently. Please wait a few minutes before checking all 10 countries again."
      });
    }
    lastPublicAllRefreshAt = now;
    const results = await groundedPolicyService.refreshAllCountries("PUBLIC");
    res.json({
      success: true,
      refreshedAt: new Date().toISOString(),
      successfulCount: results.successful.length,
      failedCount: results.failed.length,
      successful: results.successful,
      failed: results.failed,
      summary: results.summary,
      thresholds: groundedPolicyService.getStoredThresholds()
    });
  } catch (err: any) {
    if (err instanceof RateLimitError) {
      return res.status(429).json({ success: false, rateLimited: true, error: err.message });
    }
    res.status(500).json({ success: false, error: "Could not refresh official rules right now." });
  }
});

// Scheduled Daily Cron Endpoint (supports Vercel Cron GET/POST)
const handleCronRefresh: express.RequestHandler = async (req, res) => {
  try {
    const cronSecret = process.env.CRON_SECRET;
    if (cronSecret) {
      const auth = req.headers.authorization || "";
      if (auth !== `Bearer ${cronSecret}`) {
        return res.status(401).json({ success: false, error: "Unauthorized cron request." });
      }
    }
    const results = await groundedPolicyService.refreshAllCountries("CRON");
    return res.json({
      success: true,
      summary: results.summary,
      successfulCount: results.successful.length,
      failedCount: results.failed.length
    });
  } catch (err: any) {
    if (err instanceof RateLimitError) {
      return res.status(429).json({ success: false, error: err.message });
    }
    return res.status(500).json({ success: false, error: "Scheduled refresh failed." });
  }
};
app.get("/api/visa/cron-refresh", handleCronRefresh);
app.post("/api/visa/cron-refresh", handleCronRefresh);

// Read saved official thresholds & active Rule Changes
app.get("/api/visa/cached-thresholds", (_req, res) => {
  try {
    const thresholds = groundedPolicyService.getStoredThresholds();
    res.json({
      success: true,
      thresholds,
      ruleChanges: groundedPolicyService.getActiveRuleChanges(),
      timestamp: new Date().toISOString()
    });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Report outdated info (both endpoint paths supported)
const handleOutdatedReport = (req: express.Request, res: express.Response) => {
  try {
    const {
      countryCode,
      pathwayId,
      reportedThreshold,
      officialUrl,
      notes,
      details,
      userEmail
    } = req.body;
    const messageText = (notes || details || "").trim();
    if (!countryCode || !messageText) {
      return res.status(400).json({ success: false, error: "Please include the country and what looks wrong." });
    }

    const report = groundedPolicyService.logOutdatedReport({
      countryCode,
      pathwayId,
      fieldReported: req.body.fieldReported || "rule_or_fee",
      statedValue: reportedThreshold,
      reportedDiscrepancy: messageText,
      officialSourceUrl: officialUrl,
      reportedByEmail: userEmail
    });

    return res.json({
      success: true,
      reportId: report.id,
      message: "Thank you. Your note was saved so we can check the official website."
    });
  } catch (err: any) {
    return res.status(500).json({ success: false, error: err.message });
  }
};

app.post("/api/reports/outdated-info", handleOutdatedReport);
app.post("/api/visa/report-outdated", handleOutdatedReport);

// 6. Ask a Question (Plain Q&A Helper)
app.post("/api/coach/chat", aiChatLimiter, async (req, res) => {
  try {
    const { message } = req.body;

    const systemInstruction = `You are a helpful, plain-language immigration guide for Reloka.
Rules:
1. Write in simple, everyday words that a 12-year-old can easily follow.
2. Never refer to yourself as AI, a model, or an engine. Never use technical jargon.
3. Rely ONLY on official government facts for the 10 Reloka countries (Canada: canada.ca, Germany: make-it-in-germany.com / bamf.de, UK: gov.uk, Luxembourg: guichet.lu, Netherlands: ind.nl, Ireland: enterprise.gov.ie / irishimmigration.ie, Portugal: vistos.mne.gov.pt / aima.gov.pt, Australia: immi.homeaffairs.gov.au, US: uscis.gov, UAE: icp.gov.ae / gdrfad.gov.ae).
4. Current verified numbers: Canada FSW pass mark is 67/100 and savings for 1 person is $15,263 CAD; effective 3 November 2026, Express Entry CRS max is 1,270 with Labour Market Integration (up to 150 single / 140 spouse; Option B job offer wage tiers 1.3x = 50, 1.5x = 70, 2x = 100 without an LMIA, and an LMIA gives 0 extra points or priority); Germany Opportunity Card needs 6/14 points and €13,092 EUR (€1,091/mo) blocked account; UK Skilled Worker needs £41,700 GBP/yr and a licensed sponsor job offer; Luxembourg Blue Card needs €65,652 EUR/yr and a job contract; Netherlands Kennismigrant needs €5,942 EUR/mo (age 30+) or €4,357/mo (<30); Ireland CSEP needs €40,904 EUR/yr with a degree; Portugal D8 needs €3,680 EUR/mo remote income and €11,040 EUR savings; Australia 189 needs 65 points.
5. Note strictly for Study Permits (never mix into Express Entry): Canada's Student Direct Stream (SDS) and Nigeria Student Express (NSE) ended on 8 November 2024.
6. End with this exact note: "${STANDARD_DISCLAIMER}"`;

    let textResponse = "";

    try {
      const client = getGeminiClient();
      const response = await client.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: `Question from user: ${message || "Which countries do not require a job offer first?"}`,
        config: {
          systemInstruction,
          tools: [{ googleSearch: {} }]
        }
      });
      textResponse = response.text || "";
    } catch {
      textResponse = `Here are simple facts from official government websites (last checked ${LAST_CHECKED_DATE}):
• **No job offer needed first:** Canada Express Entry (67/100 pass mark, $15,263 CAD savings for 1 person), Germany Opportunity Card (6/14 points, €13,092 EUR blocked account), Australia Subclass 189 (65 points), Portugal D8 (€3,680/mo remote income + €11,040 savings), and US EB-2 NIW.
• **Job offer needed first:** UK Skilled Worker (£41,700 GBP/year), Luxembourg EU Blue Card (€65,652 EUR/year), Netherlands Skilled Migrant (€5,942/month age 30+ or €4,357/month under 30), and Ireland Critical Skills (€40,904/year with degree).

${STANDARD_DISCLAIMER}`;
    }

    return res.json({
      success: true,
      reply: textResponse,
      suggestedActions: [
        "How much money do I need for Canada Express Entry?",
        "Which countries do not need a job offer first?",
        "What is the UK Skilled Worker minimum pay?"
      ]
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message || "Could not answer right now. Please try again." });
  }
});

// Partner submission & disabled payout endpoints
app.post("/api/notifications/attorney-escrow-invite", (_req, res) => {
  return res.status(410).json({
    success: false,
    status: "COMING_SOON",
    error: "This feature is coming later."
  });
});

app.post("/api/attorneys/register", (req, res) => {
  const application = req.body;
  if (!application?.fullName || !application?.lawFirm || !application?.licenseNumber) {
    return res.status(400).json({ success: false, error: "Name, firm name, and license number are required." });
  }
  const saved = createPartnerSubmission("ATTORNEY", application);
  return res.json({
    success: true,
    applicationId: saved.id,
    status: saved.status,
    message: "Applications are reviewed by Reloka before anything is shown.",
    submittedAt: saved.submittedAt
  });
});

app.post("/api/attorneys/stripe-connect/create-session", (_req, res) => {
  return res.status(410).json({
    success: false,
    status: "COMING_SOON",
    error: "This feature is coming later."
  });
});

app.post("/api/universities/register", (req, res) => {
  const application = req.body;
  if (!application?.institutionName || !application?.country || !application?.licenseOrDliNumber) {
    return res.status(400).json({ success: false, error: "School name, country, and license number are required." });
  }
  const saved = createPartnerSubmission("UNIVERSITY", application);
  return res.json({
    success: true,
    applicationId: saved.id,
    status: saved.status,
    message: "Applications are reviewed by Reloka before anything is shown.",
    submittedAt: saved.submittedAt
  });
});

app.post("/api/employers/register", (req, res) => {
  const application = req.body;
  if (!application?.companyName || !application?.country || !application?.sponsorLicenseNumber) {
    return res.status(400).json({ success: false, error: "Company name, country, and sponsor license are required." });
  }
  const saved = createPartnerSubmission("EMPLOYER", application);
  return res.json({
    success: true,
    applicationId: saved.id,
    status: saved.status,
    message: "Applications are reviewed by Reloka before anything is shown.",
    submittedAt: saved.submittedAt
  });
});

app.get("/api/partners/published", (_req, res) => {
  return res.json({
    success: true,
    ...getPublishedPartnersPublic()
  });
});

app.post("/api/attorneys/admin/approve", (req, res, next) => requireRoadmapAdmin(req, res, next), (req, res) => {
  try {
    const updated = approvePartnerSubmission("ATTORNEY", String(req.body?.applicationId || ""), {
      officialRegisterUrl: String(req.body?.officialRegisterUrl || ""),
      registerIdOrNumber: String(req.body?.registerIdOrNumber || ""),
      verifiedDate: String(req.body?.verifiedDate || ""),
      verificationSourceName: req.body?.verificationSourceName,
      officialRegisterName: req.body?.officialRegisterName,
      adminNotes: req.body?.adminNotes
    });
    if (!updated) return res.status(404).json({ success: false, error: "Application not found." });
    return res.json({ success: true, applicationId: updated.id, status: updated.status, submission: updated });
  } catch (err: any) {
    return res.status(400).json({ success: false, error: err?.message || "Could not approve application." });
  }
});

app.post("/api/universities/admin/approve", (req, res, next) => requireRoadmapAdmin(req, res, next), (req, res) => {
  try {
    const updated = approvePartnerSubmission("UNIVERSITY", String(req.body?.applicationId || ""), {
      officialRegisterUrl: String(req.body?.officialRegisterUrl || ""),
      registerIdOrNumber: String(req.body?.registerIdOrNumber || ""),
      verifiedDate: String(req.body?.verifiedDate || ""),
      verificationSourceName: req.body?.verificationSourceName,
      officialRegisterName: req.body?.officialRegisterName,
      adminNotes: req.body?.adminNotes
    });
    if (!updated) return res.status(404).json({ success: false, error: "Application not found." });
    return res.json({ success: true, applicationId: updated.id, status: updated.status, submission: updated });
  } catch (err: any) {
    return res.status(400).json({ success: false, error: err?.message || "Could not approve application." });
  }
});

app.post("/api/employers/admin/approve", (req, res, next) => requireRoadmapAdmin(req, res, next), (req, res) => {
  try {
    const updated = approvePartnerSubmission("EMPLOYER", String(req.body?.applicationId || ""), {
      officialRegisterUrl: String(req.body?.officialRegisterUrl || ""),
      registerIdOrNumber: String(req.body?.registerIdOrNumber || ""),
      verifiedDate: String(req.body?.verifiedDate || ""),
      verificationSourceName: req.body?.verificationSourceName,
      officialRegisterName: req.body?.officialRegisterName,
      adminNotes: req.body?.adminNotes
    });
    if (!updated) return res.status(404).json({ success: false, error: "Application not found." });
    return res.json({ success: true, applicationId: updated.id, status: updated.status, submission: updated });
  } catch (err: any) {
    return res.status(400).json({ success: false, error: err?.message || "Could not approve application." });
  }
});

app.get("/api/admin/partners", (req, res, next) => requireRoadmapAdmin(req, res, next), (_req, res) => {
  return res.json({
    success: true,
    ...listAllPartnerSubmissions()
  });
});

app.post("/api/admin/partners/approve", (req, res, next) => requireRoadmapAdmin(req, res, next), (req, res) => {
  try {
    const partnerType = String(req.body?.partnerType || "").toUpperCase() as PartnerCategory;
    if (!["ATTORNEY", "UNIVERSITY", "EMPLOYER"].includes(partnerType)) {
      return res.status(400).json({ success: false, error: "Invalid partner type." });
    }
    const updated = approvePartnerSubmission(partnerType, String(req.body?.applicationId || ""), {
      officialRegisterUrl: String(req.body?.officialRegisterUrl || ""),
      registerIdOrNumber: String(req.body?.registerIdOrNumber || ""),
      verifiedDate: String(req.body?.verifiedDate || ""),
      verificationSourceName: req.body?.verificationSourceName,
      officialRegisterName: req.body?.officialRegisterName,
      adminNotes: req.body?.adminNotes
    });
    if (!updated) return res.status(404).json({ success: false, error: "Application not found." });
    return res.json({ success: true, submission: updated });
  } catch (err: any) {
    return res.status(400).json({ success: false, error: err?.message || "Could not approve application." });
  }
});

app.post("/api/admin/partners/reject", (req, res, next) => requireRoadmapAdmin(req, res, next), (req, res) => {
  const partnerType = String(req.body?.partnerType || "").toUpperCase() as PartnerCategory;
  if (!["ATTORNEY", "UNIVERSITY", "EMPLOYER"].includes(partnerType)) {
    return res.status(400).json({ success: false, error: "Invalid partner type." });
  }
  const updated = rejectPartnerSubmission(
    partnerType,
    String(req.body?.applicationId || ""),
    typeof req.body?.adminNotes === "string" ? req.body.adminNotes : undefined
  );
  if (!updated) return res.status(404).json({ success: false, error: "Application not found." });
  return res.json({ success: true, submission: updated });
});

// 14. Immigration News API (10 Official Countries Only, Official Domains Only)
app.post("/api/news/global-mobility", async (req, res) => {
  try {
    const { countryCode = "ALL", countryName = "All 10 Countries", category = "ALL", query } = req.body;

    const countryLabels: Record<string, string> = {
      ALL: "All 10 Reloka Countries",
      CAN: "Canada (IRCC - canada.ca)",
      DEU: "Germany (make-it-in-germany.com / bamf.de)",
      GBR: "United Kingdom (gov.uk)",
      LUX: "Luxembourg (guichet.lu)",
      NLD: "Netherlands (IND - ind.nl)",
      IRL: "Ireland (enterprise.gov.ie / irishimmigration.ie)",
      PRT: "Portugal (vistos.mne.gov.pt / aima.gov.pt)",
      AUS: "Australia (immi.homeaffairs.gov.au)",
      USA: "United States (uscis.gov)",
      ARE: "United Arab Emirates (icp.gov.ae / gdrfad.gov.ae)"
    };

    const normalizedCode = countryCode === "ALL" || VALID_10_COUNTRIES.includes(countryCode) ? countryCode : "ALL";
    const targetLabel = countryLabels[normalizedCode] || countryName || "All 10 Countries";
    let searchGroundingText: string | null = null;
    let webSources: Array<{ title: string; uri: string }> = [];

    const CURATED_NEWS_BY_COUNTRY: Record<
      TargetCountry,
      Array<{
        id: string;
        title: string;
        summary: string;
        countryCode: TargetCountry;
        countryName: string;
        authority: string;
        date: string;
        category: "POLICY_ALERT" | "SALARY_THRESHOLD" | "QUOTA_UPDATE" | "STUDENT_PSWP" | "TECH_TALENT";
        impactLevel: "HIGH" | "MEDIUM" | "INFO";
        keyTakeaways: string[];
        affectedVisas: string[];
        officialUrl: string;
      }>
    > = {
      CAN: [
        {
          id: "can-news-lmia-2026",
          title: "Canada Express Entry: Job Offers No Longer Need an LMIA (Effective 3 November 2026)",
          summary:
            "Starting 3 November 2026, Canada changed Express Entry job offer rules: a valid Canadian job offer no longer needs an LMIA (Labour Market Impact Assessment — an approval document an employer used to get) to count for Federal Skilled Worker eligibility or Express Entry points.",
          countryCode: "CAN",
          countryName: "Canada",
          authority: "IRCC (canada.ca)",
          date: "2026-12-09",
          category: "POLICY_ALERT",
          impactLevel: "HIGH",
          keyTakeaways: [
            "Effective 3 November 2026, having an LMIA gives 0 extra Express Entry points and 0 priority.",
            "Express Entry CRS maximum is now 1,270, with Labour Market Integration in Section A (150 single / 140 spouse max; job-offer wage tiers 1.3x = 50, 1.5x = 70, 2x = 100).",
            "Applies to Federal Skilled Worker 67/100 eligibility as well."
          ],
          affectedVisas: ["Express Entry (Federal Skilled Worker)"],
          officialUrl:
            "https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/documents/job-offer.html"
        },
        {
          id: "can-news-1",
          title: "Canada Express Entry: Settlement Funds Update ($15,263 CAD for 1 Person)",
          summary:
            "IRCC lists $15,263 CAD in savings for a single applicant under the Federal Skilled Worker route (67/100 pass mark), while Express Entry invitations depend on CRS scores.",
          countryCode: "CAN",
          countryName: "Canada",
          authority: "IRCC (canada.ca)",
          date: "2026-12-09",
          category: "POLICY_ALERT",
          impactLevel: "HIGH",
          keyTakeaways: [
            "Pass mark on the FSW grid is 67 out of 100 points.",
            "Single applicant proof of savings is $15,263 CAD ($19,003 CAD for 2 people).",
            "Main PR application fee is $1,525 CAD plus $85 CAD biometrics."
          ],
          affectedVisas: ["Express Entry (Federal Skilled Worker)"],
          officialUrl:
            "https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/documents/proof-funds.html"
        },
        {
          id: "can-news-study-sds-ended",
          title: "Canada Study Permit Rule: SDS & Nigeria Student Express (NSE) Ended",
          summary:
            "Canada ended the Student Direct Stream (SDS) and Nigeria Student Express (NSE) on 8 November 2024. Study permit applicants from Nigeria, India, and other eligible countries now apply through the regular study permit process.",
          countryCode: "CAN",
          countryName: "Canada",
          authority: "IRCC (canada.ca)",
          date: "2026-12-09",
          category: "STUDENT_PSWP",
          impactLevel: "INFO",
          keyTakeaways: [
            "Applies strictly to Canada Study Permits (not Express Entry).",
            "Both SDS and NSE closed on 8 November 2024.",
            "Students apply via regular IRCC study permit channels."
          ],
          affectedVisas: ["Canada Study Permit"],
          officialUrl:
            "https://www.canada.ca/en/immigration-refugees-citizenship/news/notices/end-student-direct-stream-nigeria-student-express.html"
        }
      ],
      DEU: [
        {
          id: "deu-news-1",
          title: "Germany Opportunity Card (Chancenkarte): €13,092 EUR Blocked Account Rule",
          summary:
            "Skilled workers with a recognized degree or 6 points on the German points grid can stay in Germany up to 1 year to find work without a prior job offer.",
          countryCode: "DEU",
          countryName: "Germany",
          authority: "Make it in Germany / BAMF",
          date: LAST_CHECKED_DATE,
          category: "POLICY_ALERT",
          impactLevel: "HIGH",
          keyTakeaways: [
            "Requires 6 out of 14 points (or a fully recognized university degree).",
            "Blocked bank account (Sperrkonto) requirement is €1,091 EUR/month (€13,092 EUR total for 1 year).",
            "National visa fee is €75 EUR."
          ],
          affectedVisas: ["Chancenkarte (Opportunity Card)"],
          officialUrl: "https://www.make-it-in-germany.com/en/visa-residence/types/opportunity-card"
        }
      ],
      GBR: [
        {
          id: "gbr-news-1",
          title: "UK Skilled Worker Visa: £41,700 GBP Standard Salary Threshold",
          summary:
            "Applicants must hold a confirmed job offer from a UK-licensed sponsor paying at least £41,700 GBP/year (or the occupation going rate) plus £1,270 GBP savings unless sponsor-certified.",
          countryCode: "GBR",
          countryName: "United Kingdom",
          authority: "UK Home Office (gov.uk)",
          date: LAST_CHECKED_DATE,
          category: "SALARY_THRESHOLD",
          impactLevel: "HIGH",
          keyTakeaways: [
            "Standard minimum salary is £41,700 GBP/year.",
            "Requires a Certificate of Sponsorship from a licensed UK employer.",
            "Application fee starts from £819 (up to 3 years) plus £1,035/year health fee."
          ],
          affectedVisas: ["Skilled Worker Visa"],
          officialUrl: "https://www.gov.uk/skilled-worker-visa"
        }
      ],
      LUX: [
        {
          id: "lux-news-1",
          title: "Luxembourg EU Blue Card: €65,652 EUR Minimum Yearly Salary",
          summary:
            "Workers with a higher education degree and a Luxembourg work contract of at least 6 months paying €65,652 EUR/year or more can apply for an EU Blue Card.",
          countryCode: "LUX",
          countryName: "Luxembourg",
          authority: "Guichet.lu (Luxembourg)",
          date: LAST_CHECKED_DATE,
          category: "SALARY_THRESHOLD",
          impactLevel: "HIGH",
          keyTakeaways: [
            "Minimum gross salary is €65,652 EUR/year.",
            "Visa fee is €80 EUR.",
            "Requires a signed Luxembourg job contract first."
          ],
          affectedVisas: ["EU Blue Card (Luxembourg)"],
          officialUrl:
            "https://guichet.public.lu/en/citoyens/immigration/plus-3-mois/ressortissant-tiers/salarie-hautement-qualifie/carte-bleue-europeenne.html"
        }
      ],
      NLD: [
        {
          id: "nld-news-1",
          title: "Netherlands IND: €5,942 EUR/Month Salary Rule for Age 30+ (Kennismigrant)",
          summary:
            "Dutch IND requires an approved sponsor employer paying €5,942 EUR/month gross (age 30+) or €4,357 EUR/month (under 30), while recent graduates can apply for Orientation Year (€254 EUR fee).",
          countryCode: "NLD",
          countryName: "Netherlands",
          authority: "IND (ind.nl)",
          date: LAST_CHECKED_DATE,
          category: "SALARY_THRESHOLD",
          impactLevel: "HIGH",
          keyTakeaways: [
            "Age 30+ monthly gross minimum: €5,942 EUR (excluding 8% holiday allowance).",
            "Under age 30 monthly gross minimum: €4,357 EUR.",
            "Orientation Year (Zoekjaar) fee is €254 EUR for eligible recent graduates."
          ],
          affectedVisas: ["Highly Skilled Migrant (Kennismigrant)", "Orientation Year (Zoekjaar)"],
          officialUrl: "https://ind.nl/en/residence-permits/work/highly-skilled-migrant"
        }
      ],
      IRL: [
        {
          id: "irl-news-1",
          title: "Ireland Critical Skills Permit: €40,904 EUR/Year Salary Minimum with Degree",
          summary:
            "Ireland requires a 2-year job offer on the Critical Skills Occupations List paying €40,904+ EUR/year with a relevant degree (€68,911+ EUR/year for other eligible jobs).",
          countryCode: "IRL",
          countryName: "Ireland",
          authority: "DETE / ISD (enterprise.gov.ie)",
          date: LAST_CHECKED_DATE,
          category: "SALARY_THRESHOLD",
          impactLevel: "HIGH",
          keyTakeaways: [
            "Minimum salary is €40,904 EUR/year with a relevant degree.",
            "Permit fee is €1,000 EUR plus €300 EUR for the IRP card.",
            "Graduates of Irish colleges can use Stamp 1G without a sponsor first."
          ],
          affectedVisas: ["Critical Skills Employment Permit", "Third Level Graduate Scheme (Stamp 1G)"],
          officialUrl:
            "https://enterprise.gov.ie/en/what-we-do/workplace-and-skills/employment-permits/permit-types/critical-skills-employment-permit/"
        }
      ],
      PRT: [
        {
          id: "prt-news-1",
          title: "Portugal D8 Remote Work Visa: €3,680 EUR/Month Income & €11,040 EUR Savings",
          summary:
            "Remote workers earning from outside Portugal need at least €3,680 EUR/month (4x Portuguese minimum wage) plus €11,040 EUR in savings.",
          countryCode: "PRT",
          countryName: "Portugal",
          authority: "Portuguese Visa Portal / AIMA",
          date: LAST_CHECKED_DATE,
          category: "POLICY_ALERT",
          impactLevel: "MEDIUM",
          keyTakeaways: [
            "Monthly remote income rule is €3,680 EUR/month.",
            "Minimum bank savings rule is €11,040 EUR.",
            "National visa fee is €110 EUR."
          ],
          affectedVisas: ["D8 Digital Nomad Visa"],
          officialUrl: "https://vistos.mne.gov.pt/en/national-visas/general-information/type-of-visa"
        }
      ],
      AUS: [
        {
          id: "aus-news-1",
          title: "Australia Skilled Independent (189): 65-Point Pass Mark & $6,135 AUD Fee",
          summary:
            "Applicants under age 45 with Competent English and a positive skills assessment need at least 65 points to submit an Expression of Interest.",
          countryCode: "AUS",
          countryName: "Australia",
          authority: "Department of Home Affairs (immi.homeaffairs.gov.au)",
          date: LAST_CHECKED_DATE,
          category: "POLICY_ALERT",
          impactLevel: "HIGH",
          keyTakeaways: [
            "Minimum pass mark is 65 points, though invitations often go higher.",
            "Main applicant fee starts from AUD $6,135.",
            "Skills assessment required for your job before invitation."
          ],
          affectedVisas: ["Skilled Independent Visa (Subclass 189)"],
          officialUrl:
            "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/skilled-independent-189/points-tested"
        }
      ],
      USA: [
        {
          id: "usa-news-1",
          title: "US EB-2 NIW Self-Petition Fees: $715 Form I-140 + $300 Asylum Fee",
          summary:
            "Applicants with a Master’s/PhD (or Bachelor’s + 5 years experience) can self-petition without a job offer if they prove national importance.",
          countryCode: "USA",
          countryName: "United States",
          authority: "USCIS (uscis.gov)",
          date: LAST_CHECKED_DATE,
          category: "POLICY_ALERT",
          impactLevel: "HIGH",
          keyTakeaways: [
            "No US job offer required for National Interest Waiver.",
            "Standard fees are $715 USD (Form I-140) + $300 USD Asylum Program Fee.",
            "Optional fast processing (I-907) costs $2,965 USD."
          ],
          affectedVisas: ["EB-2 National Interest Waiver (NIW)"],
          officialUrl:
            "https://www.uscis.gov/working-in-the-united-states/permanent-workers/employment-based-immigration-second-preference-eb-2"
        }
      ],
      ARE: [
        {
          id: "are-news-1",
          title: "UAE Golden Visa (AED 30,000/mo Salary) & Green Visa Freelance Track",
          summary:
            "Skilled specialists with an accredited Bachelor’s degree and an AED 30,000/month UAE job contract can apply for a 10-year Golden Visa; freelancers with AED 360,000 2-year earnings can apply for a 5-year Green Visa.",
          countryCode: "ARE",
          countryName: "United Arab Emirates",
          authority: "UAE ICP (icp.gov.ae)",
          date: LAST_CHECKED_DATE,
          category: "POLICY_ALERT",
          impactLevel: "HIGH",
          keyTakeaways: [
            "Golden Visa specialist track requires an AED 30,000/month UAE contract.",
            "Green Visa freelance track requires AED 360,000 in 2-year self-employed earnings or solvency.",
            "Government fees typically range between AED 2,280 and AED 4,000."
          ],
          affectedVisas: ["10-Year Golden Visa", "5-Year Green Visa"],
          officialUrl: "https://icp.gov.ae/en/services/golden-residency/"
        }
      ]
    };

    try {
      const client = getGeminiClient();
      const allowedList =
        normalizedCode !== "ALL" && OFFICIAL_COUNTRY_SOURCES[normalizedCode as TargetCountry]
          ? OFFICIAL_COUNTRY_SOURCES[normalizedCode as TargetCountry].allowedDomains
          : Object.values(OFFICIAL_COUNTRY_SOURCES).flatMap((c) => c.allowedDomains);
      const siteClause = allowedList.slice(0, 12).map((d) => `site:${d}`).join(" OR ");
      const searchQuery = query || `latest official visa fees, salary rules, or rule changes for ${targetLabel}`;

      const prompt = `Search ONLY official government websites (${siteClause}) for: "${searchQuery}".
Do NOT use blogs, forums, or third-party websites.
Write a short, plain-English summary (3-4 simple sentences, reading level age 12) for ${targetLabel}. If nothing new is found on those official websites, say "No new changes confirmed today on official websites; check the official links below."`;

      const response = await client.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: prompt,
        config: {
          tools: [{ googleSearch: {} }]
        }
      });

      searchGroundingText = response.text || null;
      const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
      if (chunks && Array.isArray(chunks)) {
        chunks.forEach((chunk: any) => {
          const uri = chunk.web?.uri;
          if (uri && isOfficialGovernmentUrl(uri, normalizedCode !== "ALL" ? (normalizedCode as TargetCountry) : undefined)) {
            if (!webSources.some((s) => s.uri === uri)) {
              webSources.push({
                title: chunk.web?.title || "Official Government Page",
                uri
              });
            }
          }
        });
      }
    } catch {
      // Fallback handled cleanly below
    }

    const baseArticles =
      normalizedCode === "ALL"
        ? Object.values(CURATED_NEWS_BY_COUNTRY).flat()
        : CURATED_NEWS_BY_COUNTRY[normalizedCode as TargetCountry] || [];

    const autoRuleChanges = groundedPolicyService
      .getActiveRuleChanges()
      .filter((rc) => normalizedCode === "ALL" || rc.countryCode === normalizedCode);

    let articles = [...autoRuleChanges, ...baseArticles];

    if (category && category !== "ALL") {
      articles = articles.filter((a) => a.category === category);
    }

    if (webSources.length === 0) {
      webSources = articles.slice(0, 4).map((a) => ({
        title: `${a.countryName} — ${a.authority}`,
        uri: a.officialUrl
      }));
    }

    return res.json({
      success: true,
      data: {
        countryCode: normalizedCode,
        countryName: targetLabel,
        lastRefreshed: new Date().toISOString(),
        executiveBriefing:
          searchGroundingText ||
          `Showing saved official summaries for ${targetLabel} (last checked ${LAST_CHECKED_DATE}). Always confirm fees and rules on the official government website links below before applying.`,
        articles,
        sources: webSources,
        totalArticles: articles.length
      }
    });
  } catch (err: any) {
    return res.status(500).json({
      success: false,
      error: "Could not load immigration updates right now. Please try again later."
    });
  }
});

// 15. Plain-Language Page Summary API
app.post("/api/ai/summarize", aiChatLimiter, async (req, res) => {
  try {
    const { type = "NEWS_SEARCH_RESULTS", query = "", countryName = "All 10 Countries", items = [], item = null } =
      req.body;

    const systemInstruction = `Summarize these visa facts in simple, everyday English (reading level age 12).
Never mention AI, models, engines, or algorithms.
Only repeat facts directly present in the input or official government websites.
Include this disclaimer at the end: "${STANDARD_DISCLAIMER}"`;

    const prompt =
      type === "NEWS_ARTICLE" && item
        ? `Summarize this official update clearly:\nTitle: ${item.title}\nCountry: ${item.countryName}\nFacts: ${item.summary}\nKey points: ${(item.keyTakeaways || []).join("; ")}`
        : `Summarize these items for ${countryName} (search: "${query}"):\n${JSON.stringify((items || []).slice(0, 8))}`;

    try {
      const client = getGeminiClient();
      const response = await client.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: prompt,
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              executiveSummary: { type: Type.STRING },
              keyTakeaways: { type: Type.ARRAY, items: { type: Type.STRING } },
              actionableInsights: { type: Type.ARRAY, items: { type: Type.STRING } },
              riskAlerts: { type: Type.ARRAY, items: { type: Type.STRING } },
              affectedCategoriesOrVisas: { type: Type.ARRAY, items: { type: Type.STRING } }
            },
            required: ["title", "executiveSummary", "keyTakeaways", "actionableInsights"]
          }
        }
      });

      const parsed = JSON.parse(response.text || "{}");
      return res.json({
        success: true,
        data: {
          ...parsed,
          synthesizedAt: new Date().toISOString()
        }
      });
    } catch {
      const fallbackData =
        type === "NEWS_ARTICLE" && item
          ? {
              title: `Quick Summary: ${item.title}`,
              executiveSummary: item.summary,
              keyTakeaways: item.keyTakeaways || ["Check the official website link for full details."],
              actionableInsights: [
                `Open the official ${item.countryName || "government"} website link before applying.`,
                "Check if your age, education, and savings match the latest rule."
              ],
              riskAlerts: ["Rules and fees can change without warning. Always confirm before paying."],
              affectedCategoriesOrVisas: item.affectedVisas || [],
              synthesizedAt: new Date().toISOString()
            }
          : {
              title: `Summary: ${query || countryName}`,
              executiveSummary: `Showing ${items.length} saved items for ${countryName}. Check the official links on each item to confirm current fees and timelines.`,
              keyTakeaways: [
                "Countries like Canada (67/100 points, $15,263 CAD) and Germany (6/14 points, €13,092 EUR) do not require a job offer first.",
                "Countries like the UK (£41,700 GBP/year), Luxembourg (€65,652 EUR/year), Netherlands, and Ireland require a job offer first."
              ],
              actionableInsights: [
                "Fill in your full profile on the Check Your Eligibility tab.",
                "Always confirm details on the official government website before you pay or apply."
              ],
              riskAlerts: [STANDARD_DISCLAIMER],
              affectedCategoriesOrVisas: [],
              synthesizedAt: new Date().toISOString()
            };

      return res.json({
        success: true,
        data: fallbackData
      });
    }
  } catch (err: any) {
    res.status(500).json({ error: err.message || "Could not summarize right now." });
  }
});

// 16. Reference Exchange Rates Feed (Labeled clearly as approximate)
app.get("/api/rates/exchange-rates", (req, res) => {
  const baseCurrency = (req.query.base as string) || "USD";
  const rates: Record<string, { currencyCode: string; currencyName: string; rateToUSD: number; unitsPerUSD: number }> = {
    USD: { currencyCode: "USD", currencyName: "US Dollar", rateToUSD: 1.0, unitsPerUSD: 1.0 },
    CAD: { currencyCode: "CAD", currencyName: "Canadian Dollar", rateToUSD: 0.74, unitsPerUSD: 1.35 },
    EUR: { currencyCode: "EUR", currencyName: "Euro", rateToUSD: 1.087, unitsPerUSD: 0.92 },
    GBP: { currencyCode: "GBP", currencyName: "British Pound", rateToUSD: 1.282, unitsPerUSD: 0.78 },
    AUD: { currencyCode: "AUD", currencyName: "Australian Dollar", rateToUSD: 0.665, unitsPerUSD: 1.50 },
    AED: { currencyCode: "AED", currencyName: "UAE Dirham", rateToUSD: 0.2723, unitsPerUSD: 3.6725 },
    NGN: { currencyCode: "NGN", currencyName: "Nigerian Naira (approx.)", rateToUSD: 0.00067, unitsPerUSD: 1500.0 }
  };

  return res.json({
    success: true,
    baseCurrency,
    lastChecked: LAST_CHECKED_DATE,
    note: `Rates shown are approximate reference rates as of ${LAST_CHECKED_DATE}. Always check your bank rate before sending money.`,
    rates
  });
});

// 17. Express Entry Reference Endpoint (No fabricated future dates)
app.get("/api/draws/ircc-trends", (_req, res) => {
  const cachedCan = groundedPolicyService.getStoredThresholds().CAN;
  res.json({
    success: true,
    lastChecked: cachedCan?.lastVerified || LAST_CHECKED_DATE,
    officialUrl: "https://www.canada.ca/en/immigration-refugees-citizenship/corporate/mandate/policies-operational-instructions-agreements/ministerial-instructions/express-entry-rounds.html",
    drawCutoffs: cachedCan?.drawCutoffs || null,
    note: cachedCan?.drawCutoffs
      ? "Latest confirmed draw cutoffs from canada.ca."
      : "Live Express Entry draw cutoffs change every round. Please check the official canada.ca rounds of invitations page."
  });
});

// 18. My Reloka Roadmap Payment, Access Code & Admin Endpoints
const requireRoadmapAdmin: express.RequestHandler = (req, res, next) => {
  const authHeader = req.headers.authorization || "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : "";
  if (!verifyAdminSessionToken(token)) {
    return res.status(401).json({ success: false, error: "Please sign in on the admin page first." });
  }
  return next();
};

app.get("/api/roadmap/admin/auth-status", (_req, res) => {
  return res.json({ success: true, ...getAdminAuthStatus() });
});

app.post("/api/roadmap/admin/setup", adminAuthLimiter, (req, res) => {
  try {
    const password = typeof req.body?.password === "string" ? req.body.password : "";
    setupInitialAdminPassword(password);
    const token = issueAdminSessionToken();
    return res.json({ success: true, token });
  } catch (err: any) {
    return res.status(400).json({ success: false, error: err.message || "Could not set password." });
  }
});

app.post("/api/roadmap/admin/login", adminAuthLimiter, (req, res) => {
  const password = typeof req.body?.password === "string" ? req.body.password : "";
  const status = getAdminAuthStatus();
  if (status.requiresSetup) {
    return res.status(400).json({ success: false, requiresSetup: true, error: "Please create your admin password first." });
  }
  if (!verifyAdminPassword(password)) {
    return res.status(401).json({ success: false, error: "Incorrect admin password." });
  }
  const token = issueAdminSessionToken();
  return res.json({ success: true, token });
});

app.post("/api/roadmap/payment-request", (req, res) => {
  try {
    const fullName = typeof req.body?.fullName === "string" ? req.body.fullName.trim() : "";
    const contact = typeof req.body?.contact === "string" ? req.body.contact.trim() : "";
    const paymentReference = typeof req.body?.paymentReference === "string" ? req.body.paymentReference.trim() : "";
    if (!fullName || !contact || !paymentReference) {
      return res.status(400).json({
        success: false,
        error: "Please enter your name, your email or WhatsApp number, and your payment reference."
      });
    }
    const order = createPaymentRequest({
      fullName,
      contact,
      paymentReference,
      receiptFileName: typeof req.body?.receiptFileName === "string" ? req.body.receiptFileName : undefined,
      originCountryCode: typeof req.body?.originCountryCode === "string" ? req.body.originCountryCode : "NGA",
      amountShown: typeof req.body?.amountShown === "string" ? req.body.amountShown : "",
      routeId: typeof req.body?.routeId === "string" ? req.body.routeId : "",
      routeTitle: typeof req.body?.routeTitle === "string" ? req.body.routeTitle : ""
    });
    return res.json({
      success: true,
      requestId: order.id,
      message: "We will confirm and send your access code within 24 hours."
    });
  } catch (err: any) {
    return res.status(500).json({ success: false, error: err.message || "Could not save your request." });
  }
});

app.post("/api/roadmap/verify-code", (req, res) => {
  const code = typeof req.body?.code === "string" ? req.body.code : "";
  const result = verifyUserAccessCode(code);
  if (!result.valid) {
    return res.status(400).json({
      success: false,
      valid: false,
      error: "That access code was not recognized yet. Please check your message or wait for confirmation."
    });
  }
  return res.json({ success: true, ...result });
});

app.post("/api/roadmap/refund-request", (req, res) => {
  try {
    const name = typeof req.body?.name === "string" ? req.body.name.trim() : "";
    const contact = typeof req.body?.contact === "string" ? req.body.contact.trim() : "";
    const problemDescription = typeof req.body?.problemDescription === "string" ? req.body.problemDescription.trim() : "";
    if (!name || !problemDescription) {
      return res.status(400).json({
        success: false,
        error: "Please enter your name and tell us what error you found."
      });
    }
    const record = createRefundRequest({
      name,
      contact,
      referenceOrCode: typeof req.body?.referenceOrCode === "string" ? req.body.referenceOrCode : "",
      problemDescription
    });
    return res.json({
      success: true,
      refundId: record.id,
      message: "Your refund request was sent. We will review the error and reply."
    });
  } catch (err: any) {
    return res.status(500).json({ success: false, error: err.message || "Could not send refund request." });
  }
});

app.get("/api/roadmap/admin/orders", requireRoadmapAdmin, (_req, res) => {
  return res.json({
    success: true,
    orders: listAllPaymentRequests(),
    refunds: listAllRefundRequests()
  });
});

app.post("/api/roadmap/admin/confirm", requireRoadmapAdmin, (req, res) => {
  const requestId = typeof req.body?.requestId === "string" ? req.body.requestId : "";
  const customCode = typeof req.body?.customCode === "string" ? req.body.customCode : undefined;
  const adminNote = typeof req.body?.adminNote === "string" ? req.body.adminNote : undefined;
  if (!requestId) {
    return res.status(400).json({ success: false, error: "Request ID is required." });
  }
  const updated = confirmPaymentRequest(requestId, customCode, adminNote);
  if (!updated) {
    return res.status(404).json({ success: false, error: "Payment request not found." });
  }
  return res.json({ success: true, order: updated });
});

app.post("/api/roadmap/admin/create-code", requireRoadmapAdmin, (req, res) => {
  const fullName = typeof req.body?.fullName === "string" ? req.body.fullName : "Manual Entry";
  const contact = typeof req.body?.contact === "string" ? req.body.contact : "Created by admin";
  const customCode = typeof req.body?.customCode === "string" ? req.body.customCode : undefined;
  const routeTitle = typeof req.body?.routeTitle === "string" ? req.body.routeTitle : "Any route";
  const created = createStandaloneAccessCode({ fullName, contact, customCode, routeTitle });
  return res.json({ success: true, order: created });
});

app.post("/api/roadmap/admin/revoke", requireRoadmapAdmin, (req, res) => {
  const requestId = typeof req.body?.requestId === "string" ? req.body.requestId : "";
  const updated = revokePaymentRequest(requestId);
  if (!updated) {
    return res.status(404).json({ success: false, error: "Payment request not found." });
  }
  return res.json({ success: true, order: updated });
});

app.post("/api/roadmap/admin/refund-status", requireRoadmapAdmin, (req, res) => {
  const refundId = typeof req.body?.refundId === "string" ? req.body.refundId : "";
  const status = req.body?.status === "RESOLVED" ? "RESOLVED" : "OPEN";
  const updated = updateRefundStatus(refundId, status);
  if (!updated) {
    return res.status(404).json({ success: false, error: "Refund request not found." });
  }
  return res.json({ success: true, refund: updated });
});

// 19. Admin Official Rules Auto-Updater Controls (Protected by requireRoadmapAdmin)
app.get("/api/visa/admin/audit-state", requireRoadmapAdmin, (_req, res) => {
  return res.json({
    success: true,
    audit: groundedPolicyService.getAdminAuditState(),
    thresholds: groundedPolicyService.getStoredThresholds()
  });
});

app.post("/api/visa/admin/refresh-now", requireRoadmapAdmin, async (req, res) => {
  try {
    const countryCode = typeof req.body?.countryCode === "string" ? req.body.countryCode.toUpperCase() : "ALL";
    if (countryCode !== "ALL" && VALID_10_COUNTRIES.includes(countryCode as TargetCountry)) {
      const result = await groundedPolicyService.getCountryData(countryCode as TargetCountry, true);
      return res.json({
        success: true,
        message: result.message,
        audit: groundedPolicyService.getAdminAuditState(),
        thresholds: groundedPolicyService.getStoredThresholds()
      });
    }
    const results = await groundedPolicyService.refreshAllCountries("ADMIN");
    return res.json({
      success: true,
      message: `Checked ${results.summary.routesChecked} routes across all 10 countries (${results.summary.autoUpdated} auto-updated, ${results.summary.heldForReview} held for review, ${results.summary.couldNotCheck} could not check).`,
      audit: groundedPolicyService.getAdminAuditState(),
      thresholds: groundedPolicyService.getStoredThresholds()
    });
  } catch (err: any) {
    if (err instanceof RateLimitError) {
      return res.status(429).json({ success: false, error: err.message });
    }
    return res.status(500).json({ success: false, error: err?.message || "Could not refresh official rules right now." });
  }
});

app.post("/api/visa/admin/approve-change", requireRoadmapAdmin, (req, res) => {
  const reviewId = typeof req.body?.reviewId === "string" ? req.body.reviewId : "";
  if (!reviewId) {
    return res.status(400).json({ success: false, error: "Review ID is required." });
  }
  const approved = groundedPolicyService.approvePendingChange(reviewId);
  if (!approved) {
    return res.status(404).json({ success: false, error: "Pending review item not found." });
  }
  return res.json({
    success: true,
    review: approved.review,
    audit: groundedPolicyService.getAdminAuditState(),
    thresholds: groundedPolicyService.getStoredThresholds()
  });
});

app.post("/api/visa/admin/reject-change", requireRoadmapAdmin, (req, res) => {
  const reviewId = typeof req.body?.reviewId === "string" ? req.body.reviewId : "";
  if (!reviewId) {
    return res.status(400).json({ success: false, error: "Review ID is required." });
  }
  const rejected = groundedPolicyService.rejectPendingChange(reviewId);
  if (!rejected) {
    return res.status(404).json({ success: false, error: "Pending review item not found." });
  }
  return res.json({
    success: true,
    review: rejected,
    audit: groundedPolicyService.getAdminAuditState(),
    thresholds: groundedPolicyService.getStoredThresholds()
  });
});

app.post("/api/visa/admin/undo-change", requireRoadmapAdmin, (req, res) => {
  const logId = typeof req.body?.logId === "string" ? req.body.logId : "";
  if (!logId) {
    return res.status(400).json({ success: false, error: "Change log ID is required." });
  }
  const undone = groundedPolicyService.undoChangeLogEntry(logId);
  if (!undone) {
    return res.status(404).json({ success: false, error: "Change log entry not found or already undone." });
  }
  return res.json({
    success: true,
    entry: undone,
    audit: groundedPolicyService.getAdminAuditState(),
    thresholds: groundedPolicyService.getStoredThresholds()
  });
});

// Removed System Architecture inspector endpoint
app.get("/api/system/schema", (_req, res) => {
  res.status(404).json({
    success: false,
    message: "This page has been removed."
  });
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true, hmr: false, watch: null },
      appType: "spa"
    });
    // Prevent Vite 6 dev client from opening failing HMR WebSockets when hmr: false
    app.get("/@vite/client", (_req, res) => {
      res.type("application/javascript").send(`
const sheetsMap = new Map();
let lastInsertedStyle;
export function updateStyle(id, content) {
  let style = sheetsMap.get(id);
  if (!style) {
    style = document.createElement('style');
    style.setAttribute('type', 'text/css');
    style.setAttribute('data-vite-dev-id', id);
    style.textContent = content;
    if (!lastInsertedStyle) {
      document.head.appendChild(style);
      setTimeout(() => { lastInsertedStyle = undefined; }, 0);
    } else {
      lastInsertedStyle.insertAdjacentElement('afterend', style);
    }
    lastInsertedStyle = style;
  } else {
    style.textContent = content;
  }
  sheetsMap.set(id, style);
}
export function removeStyle(id) {
  const style = sheetsMap.get(id);
  if (style) {
    document.head.removeChild(style);
    sheetsMap.delete(id);
  }
}
export function createHotContext() {
  return {
    data: {},
    accept() {},
    dispose() {},
    prune() {},
    invalidate() {},
    decline() {},
    on() {},
    off() {},
    send() {}
  };
}
export function injectQuery(url, queryToInject) {
  if (url[0] !== '.' && url[0] !== '/') return url;
  const pathname = url.replace(/[?#].*$/, '');
  const { search, hash } = new URL(url, 'http://vite.dev');
  return \`\${pathname}?\${queryToInject}\${search ? '&' + search.slice(1) : ''}\${hash || ''}\`;
}
export class ErrorOverlay {}
`);
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Reloka server running at http://localhost:${PORT}`);
  });
}

export { app };

if (process.env.RELOKA_NO_LISTEN !== "1") {
  startServer();
}
