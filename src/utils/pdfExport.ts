import { jsPDF } from 'jspdf';
import { RelocationProfile, DocumentRecord, TargetCountry } from '../types';
import {
  STANDARD_DISCLAIMER,
  getCountryPoFThreshold,
  getEducationLabel
} from './immigrationRulesEngine';
import { LAST_CHECKED_DATE } from '../data/groundedPathwayRepository';

export interface ExportChecklistOptions {
  userProfile: RelocationProfile;
  documents: DocumentRecord[];
  selectedTargetCountry: TargetCountry;
  signatureName?: string;
}

const COUNTRY_NAMES: Record<TargetCountry, string> = {
  CAN: 'Canada (IRCC - canada.ca)',
  DEU: 'Germany (make-it-in-germany.com)',
  GBR: 'United Kingdom (gov.uk)',
  LUX: 'Luxembourg (guichet.lu)',
  NLD: 'Netherlands (ind.nl)',
  IRL: 'Ireland (enterprise.gov.ie / irishimmigration.ie)',
  PRT: 'Portugal (aima.gov.pt / vistos.mne.gov.pt)',
  AUS: 'Australia (immi.homeaffairs.gov.au)',
  USA: 'United States (uscis.gov)',
  ARE: 'United Arab Emirates (icp.gov.ae / gdrfad.gov.ae)'
};

const STANDARD_MANDATORY_REQUIREMENTS: Record<TargetCountry, string[]> = {
  CAN: [
    'Valid International Passport',
    'Degree Evaluation (WES / Approved ECA)',
    'English or French Test (IELTS / CELPIP / TEF)',
    'Bank Statement ($15,263+ CAD for 1 person)',
    'Work Reference Letters',
    'Police Clearance Certificate'
  ],
  DEU: [
    'Valid International Passport',
    'Degree check on Anabin or ZAB letter',
    'Blocked Account (€13,092 EUR / €1,091 per month)',
    'English (B2) or German (A1) proof',
    'Health Insurance',
    'CV and Degree Certificates'
  ],
  GBR: [
    'Valid Passport',
    'Certificate of Sponsorship from licensed UK employer',
    'English Requirement (B1 or approved degree)',
    '£1,270 GBP savings for 28 days (unless sponsor covers)',
    'TB Test (if required)',
    'Criminal Record Check (some jobs)'
  ],
  LUX: [
    'Valid Passport',
    'Job Contract in Luxembourg (6+ months, €65,652+ EUR/yr)',
    'University Degree Certificate (or 5 yrs senior experience)',
    'Criminal Record Check (Apostilled)',
    'Health Insurance & Housing Proof'
  ],
  NLD: [
    'Valid Passport',
    'Contract from IND-Recognized Sponsor (or Zoekjaar degree)',
    'Degree Certificates',
    'Clean Criminal Record Declaration'
  ],
  IRL: [
    'Valid Passport',
    '2-Year Job Offer (€40,904+ EUR/yr or €68,911+ EUR/yr)',
    'Degree Certificate & Transcript',
    'Health Insurance'
  ],
  PRT: [
    'Valid Passport',
    '3 Months Remote Income Proof (€3,680+ EUR/month)',
    'Savings Proof (€11,040+ EUR)',
    'Housing Proof in Portugal & NIF',
    'Criminal Record Check (Apostilled)'
  ],
  AUS: [
    'Valid Passport',
    'Skills Assessment Outcome Letter',
    'English Test (IELTS / PTE)',
    'Work Reference Letters',
    'Police & Health Checks'
  ],
  USA: [
    'Valid Passport',
    'Master’s/PhD or Bachelor’s + 5 yrs experience',
    'Evidence of National Importance & Impact',
    'Reference Letters & Form I-140'
  ],
  ARE: [
    'Valid Passport',
    'Attested University Degree',
    'UAE Job Contract (AED 30,000/mo) or Freelance Income Proof',
    'UAE Medical Test & Health Insurance'
  ]
};

export const exportCompiledDocumentChecklistPDF = (options: ExportChecklistOptions) => {
  const {
    userProfile,
    documents,
    selectedTargetCountry,
    signatureName = userProfile.fullName || 'Applicant'
  } = options;

  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 14;
  const contentWidth = pageWidth - margin * 2;
  let currentY = margin;

  const targetCountryName = COUNTRY_NAMES[selectedTargetCountry] || selectedTargetCountry;
  const pofInfo = getCountryPoFThreshold(selectedTargetCountry, userProfile.familyMembersCount || 1);
  const userMoneyUSD = userProfile.proofOfFundsUSD || 0;
  const isPofSufficient = userMoneyUSD >= pofInfo.approxUSDThreshold;
  const dateStr = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  // Header
  doc.setFillColor(15, 23, 42);
  doc.roundedRect(margin, currentY, contentWidth, 22, 3, 3, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.text('RELOKA — PERSONAL DOCUMENT CHECKLIST', margin + 5, currentY + 10);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(203, 213, 225);
  doc.text(`Target: ${targetCountryName}  •  Date: ${dateStr}`, margin + 5, currentY + 17);
  currentY += 27;

  // Disclaimer Box
  doc.setFillColor(254, 243, 199);
  doc.setDrawColor(252, 211, 77);
  const discLines = doc.splitTextToSize(STANDARD_DISCLAIMER, contentWidth - 8);
  const discHeight = discLines.length * 4 + 6;
  doc.roundedRect(margin, currentY, contentWidth, discHeight, 2, 2, 'FD');
  doc.setFontSize(7.5);
  doc.setTextColor(120, 53, 15);
  doc.text(discLines, margin + 4, currentY + 5);
  currentY += discHeight + 6;

  // Profile Summary
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(15, 23, 42);
  doc.text('1. DETAILS YOU ENTERED', margin, currentY);
  currentY += 4;

  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(margin, currentY, contentWidth, 20, 2, 2, 'FD');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(30, 41, 59);
  doc.text(
    `Name: ${signatureName}   |   Origin: ${userProfile.nationality || '-'}   |   Age: ${userProfile.age ?? '-'}`,
    margin + 4,
    currentY + 7
  );
  doc.text(
    `Education: ${getEducationLabel(userProfile.highestEducation)}   |   Work: ${userProfile.yearsExperience ?? '-'} yrs   |   IELTS: ${userProfile.languageProficiency?.overall ?? '-'}`,
    margin + 4,
    currentY + 14
  );
  currentY += 26;

  // Money You Need to Show
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(15, 23, 42);
  doc.text('2. MONEY YOU NEED TO SHOW', margin, currentY);
  currentY += 4;

  doc.setFillColor(248, 250, 252);
  doc.roundedRect(margin, currentY, contentWidth, 16, 2, 2, 'FD');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.text(`Official rule: ${pofInfo.nativeDisplayString} (Last checked: ${LAST_CHECKED_DATE})`, margin + 4, currentY + 6);
  doc.text(
    `What you entered: ${(userProfile.proofOfFundsLocal || 0).toLocaleString()} ${userProfile.localCurrency || ''} (~$${userMoneyUSD.toLocaleString()} USD) — ${isPofSufficient ? 'Meets official amount' : 'Below official amount'}`,
    margin + 4,
    currentY + 12
  );
  currentY += 22;

  // Saved Documents
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.text(`3. YOUR DOCUMENTS (${documents.length})`, margin, currentY);
  currentY += 5;

  documents.forEach((docItem) => {
    if (currentY > pageHeight - 25) {
      doc.addPage();
      currentY = margin;
    }
    const statusLabel =
      docItem.status === 'CHECKED_BY_YOU'
        ? 'Checked off by you'
        : docItem.status === 'UPLOADED'
        ? 'Uploaded'
        : 'Needs info';
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(15, 23, 42);
    doc.text(`• ${docItem.title}`, margin + 2, currentY);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(71, 85, 105);
    doc.text(`[${statusLabel}]`, pageWidth - margin - 2, currentY, { align: 'right' });
    currentY += 5.5;
  });

  currentY += 5;

  // Common Requirements Checklist
  if (currentY > pageHeight - 50) {
    doc.addPage();
    currentY = margin;
  }
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(15, 23, 42);
  doc.text(`4. COMMON REQUIREMENTS FOR ${selectedTargetCountry} (CONFIRM ON OFFICIAL SITE)`, margin, currentY);
  currentY += 5;

  const list = STANDARD_MANDATORY_REQUIREMENTS[selectedTargetCountry] || STANDARD_MANDATORY_REQUIREMENTS.CAN;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  list.forEach((item) => {
    doc.text(`[ ]  ${item}`, margin + 2, currentY);
    currentY += 5;
  });

  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setFontSize(7.5);
    doc.setTextColor(148, 163, 184);
    doc.text(
      `Reloka Simple Immigration Guide • ${selectedTargetCountry} • Page ${i} of ${totalPages}`,
      pageWidth / 2,
      pageHeight - 8,
      { align: 'center' }
    );
  }

  const sanitizedName = (userProfile.fullName || 'Checklist').replace(/[^a-zA-Z0-9]/g, '_');
  const fileName = `Reloka_Checklist_${selectedTargetCountry}_${sanitizedName}.pdf`;
  doc.save(fileName);
  return fileName;
};
