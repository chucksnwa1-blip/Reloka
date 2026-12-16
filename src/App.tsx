import React, { useState, useEffect, useMemo } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HomePage } from './components/HomePage';
import { OnboardingModal } from './components/OnboardingModal';
import { EligibilityEngine } from './components/EligibilityEngine';
import { VisaProgressTimeline } from './components/VisaProgressTimeline';
import { GlobalMobilityNews } from './components/GlobalMobilityNews';
import { DocumentHub } from './components/DocumentHub';
import { AccreditedDirectory } from './components/AccreditedDirectory';
import { AvoidScamsPage } from './components/AvoidScamsPage';
import { SettlementConcierge } from './components/SettlementConcierge';
import { AiMigrationCoach } from './components/AiMigrationCoach';
import { TutorialsSection } from './components/TutorialsSection';
import { LuxembourgBlog } from './components/LuxembourgBlog';
import { AboutPage } from './components/AboutPage';
import { ContactPage } from './components/ContactPage';
import { RoadmapPage } from './components/RoadmapPage';
import { RoadmapAdminPage } from './components/RoadmapAdminPage';
import { WalkthroughWidget } from './components/WalkthroughWidget';
import { AttorneyOnboardingModal } from './components/AttorneyOnboardingModal';
import { UnifiedPartnerModal } from './components/UnifiedPartnerModal';
import { PrivacyPolicyPage, TermsOfUsePage } from './components/LegalPages';
import { AccountDataModal } from './components/AccountDataModal';
import { OfflineIndicator } from './components/OfflineIndicator';
import { useAuth } from './AuthContext';
import {
  getUserProfileFromFirestore,
  saveUserProfileToFirestore,
  getUserDocumentsFromFirestore,
  saveDocumentToFirestore,
  deleteDocumentFromFirestore,
  deleteAllUserDataFromFirestore,
  DeletedUserDataSummary,
  saveAttorneyApplicationToFirestore,
  getAttorneyApplicationsFromFirestore,
  updateAttorneyApplicationStatusInFirestore,
  saveUniversityApplicationToFirestore,
  getUniversityApplicationsFromFirestore,
  updateUniversityApplicationStatusInFirestore,
  saveEmployerApplicationToFirestore,
  getEmployerApplicationsFromFirestore,
  updateEmployerApplicationStatusInFirestore
} from './firestoreService';

import {
  DEFAULT_USER_PROFILE,
  INITIAL_VISA_PATHWAYS,
  INITIAL_UNIVERSITIES,
  INITIAL_SPONSORING_EMPLOYERS,
  INITIAL_IMMIGRATION_EXPERTS,
  INITIAL_DOCUMENTS,
  SETTLEMENT_GUIDES
} from './data/mockDatabase';
import {
  detectOriginFromUrl,
  getOriginCountry,
  convertLocalToUSD
} from './data/originCountries';
import {
  STANDARD_DISCLAIMER,
  validateProfileCompleteness,
  evaluateAllRoutesForProfile,
  getCountryChartSummaries
} from './utils/immigrationRulesEngine';

import {
  RelocationProfile,
  DocumentRecord,
  ImmigrationExpert,
  AttorneyApplication,
  UniversityApplication,
  EmployerApplication,
  UniversityInstitution,
  SponsoringEmployer
} from './types';

export default function App() {
  const { user, loading: authLoading, deleteAccount } = useAuth();
  const [activeTab, setActiveTab] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const t = params.get('tab');
      if (t === 'admin' || window.location.hash === '#admin') return 'admin';
      if (t === 'roadmap') return 'roadmap';
    }
    return 'home';
  });
  const [selectedJourneyPathwayId, setSelectedJourneyPathwayId] = useState<string>('pw_can_express_entry');
  const [userProfile, setUserProfile] = useState<RelocationProfile>(() => {
    const urlOrigin = detectOriginFromUrl();
    if (typeof window !== 'undefined') {
      try {
        const local = localStorage.getItem('reloka_profile');
        if (local) {
          const parsed = JSON.parse(local);
          if (urlOrigin) {
            return {
              ...parsed,
              nationality: urlOrigin.code,
              localCurrency: urlOrigin.currency,
              proofOfFundsLocal:
                parsed.localCurrency === urlOrigin.currency
                  ? parsed.proofOfFundsLocal
                  : urlOrigin.defaultPoFLocal,
              proofOfFundsUSD:
                parsed.localCurrency === urlOrigin.currency
                  ? parsed.proofOfFundsUSD
                  : urlOrigin.defaultPoFUSD
            };
          }
          return parsed;
        }
      } catch {}
    }
    if (urlOrigin) {
      return {
        ...DEFAULT_USER_PROFILE,
        nationality: urlOrigin.code,
        localCurrency: urlOrigin.currency,
        proofOfFundsLocal: urlOrigin.defaultPoFLocal,
        proofOfFundsUSD: urlOrigin.defaultPoFUSD
      };
    }
    return DEFAULT_USER_PROFILE;
  });

  const [selectedCountryFilter, setSelectedCountryFilter] = useState<string>('ALL');
  const [isOnboardingOpen, setIsOnboardingOpen] = useState(false);
  const [isAttorneyModalOpen, setIsAttorneyModalOpen] = useState(false);
  const [isPartnerModalOpen, setIsPartnerModalOpen] = useState(false);
  const [isAccountDataModalOpen, setIsAccountDataModalOpen] = useState(false);
  const [partnerModalInitialTab, setPartnerModalInitialTab] = useState<'ATTORNEY' | 'UNIVERSITY' | 'EMPLOYER'>('UNIVERSITY');
  const [cachedThresholds, setCachedThresholds] = useState<Record<string, any> | undefined>(undefined);

  // State backed by single source of truth
  const [documents, setDocuments] = useState<DocumentRecord[]>(INITIAL_DOCUMENTS);
  const [experts, setExperts] = useState<ImmigrationExpert[]>(INITIAL_IMMIGRATION_EXPERTS);
  const [attorneyApplications, setAttorneyApplications] = useState<AttorneyApplication[]>([]);
  const [universityApplications, setUniversityApplications] = useState<UniversityApplication[]>([]);
  const [employerApplications, setEmployerApplications] = useState<EmployerApplication[]>([]);
  const [universitiesList, setUniversitiesList] = useState<UniversityInstitution[]>(INITIAL_UNIVERSITIES);
  const [employersList, setEmployersList] = useState<SponsoringEmployer[]>(INITIAL_SPONSORING_EMPLOYERS);

  // Fetch cached official thresholds from server
  useEffect(() => {
    let mounted = true;
    fetch('/api/visa/cached-thresholds')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (mounted && data?.thresholds) {
          setCachedThresholds(data.thresholds);
        }
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, []);

  // Single source of truth evaluation for all 13 routes & 10-country chart
  const profileCompleteness = useMemo(() => validateProfileCompleteness(userProfile), [userProfile]);
  const evaluatedPathways = useMemo(
    () => evaluateAllRoutesForProfile(userProfile, INITIAL_VISA_PATHWAYS, cachedThresholds),
    [userProfile, cachedThresholds]
  );
  const countryChartSummaries = useMemo(
    () => getCountryChartSummaries(evaluatedPathways),
    [evaluatedPathways]
  );

  // Load verified public partners from server (PII stripped) and user's own partner applications when signed in
  useEffect(() => {
    let active = true;
    fetch('/api/partners/published')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data) return;
        if (Array.isArray(data.universities) && data.universities.length > 0) {
          setUniversitiesList((prev) => {
            const existingIds = new Set(prev.map((u) => u.id));
            const additions = data.universities.filter((u: UniversityInstitution) => !existingIds.has(u.id));
            return [...additions, ...prev];
          });
        }
        if (Array.isArray(data.employers) && data.employers.length > 0) {
          setEmployersList((prev) => {
            const existingIds = new Set(prev.map((e) => e.id));
            const additions = data.employers.filter((e: SponsoringEmployer) => !existingIds.has(e.id));
            return [...additions, ...prev];
          });
        }
        if (Array.isArray(data.experts) && data.experts.length > 0) {
          setExperts((prev) => {
            const existingIds = new Set(prev.map((x) => x.id));
            const additions = data.experts.filter((x: ImmigrationExpert) => !existingIds.has(x.id));
            return [...additions, ...prev];
          });
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      setAttorneyApplications([]);
      setUniversityApplications([]);
      setEmployerApplications([]);
      return;
    }
    if (typeof navigator !== 'undefined' && navigator.onLine === false) return;

    let active = true;
    async function loadApplications() {
      try {
        const [cloudAttorneys, cloudUnis, cloudEmps] = await Promise.all([
          getAttorneyApplicationsFromFirestore(user!.uid),
          getUniversityApplicationsFromFirestore(user!.uid),
          getEmployerApplicationsFromFirestore(user!.uid)
        ]);
        if (!active) return;
        if (cloudAttorneys?.length) setAttorneyApplications(cloudAttorneys);
        if (cloudUnis?.length) setUniversityApplications(cloudUnis);
        if (cloudEmps?.length) setEmployerApplications(cloudEmps);
      } catch {}
    }
    loadApplications();
    return () => {
      active = false;
    };
  }, [authLoading, user]);

  // Load user data from Firestore on sign-in
  useEffect(() => {
    if (authLoading || !user) return;
    if (typeof navigator !== 'undefined' && navigator.onLine === false) return;

    let active = true;
    async function loadCloudData() {
      try {
        const cloudProfile = await getUserProfileFromFirestore(user!.uid);
        if (!active) return;
        if (cloudProfile) {
          setUserProfile(cloudProfile);
        } else {
          const initial = {
            ...userProfile,
            email: user!.email || userProfile.email,
            fullName: user!.displayName || userProfile.fullName,
            id: user!.uid
          };
          setUserProfile(initial);
          await saveUserProfileToFirestore(user!.uid, initial);
        }

        const cloudDocs = await getUserDocumentsFromFirestore(user!.uid);
        if (active && cloudDocs?.length) setDocuments(cloudDocs);
      } catch (err) {
        console.error('Could not load saved profile:', err);
      }
    }
    loadCloudData();
    return () => {
      active = false;
    };
  }, [authLoading, user]);

  const handleSaveProfile = async (updatedProfile: RelocationProfile) => {
    setUserProfile(updatedProfile);
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('reloka_profile', JSON.stringify(updatedProfile));
      } catch {}
    }
    if (user) {
      try {
        await saveUserProfileToFirestore(user.uid, updatedProfile);
      } catch {}
    }
  };

  const handleUpdateOriginCountry = (originCode: string) => {
    const origin = getOriginCountry(originCode);
    const updated: RelocationProfile = {
      ...userProfile,
      nationality: origin.code,
      localCurrency: origin.currency,
      proofOfFundsLocal:
        userProfile.localCurrency !== origin.currency
          ? origin.defaultPoFLocal
          : userProfile.proofOfFundsLocal,
      proofOfFundsUSD:
        userProfile.localCurrency !== origin.currency
          ? origin.defaultPoFUSD
          : convertLocalToUSD(userProfile.proofOfFundsLocal || 0, origin.currency),
      updatedAt: new Date().toISOString()
    };
    handleSaveProfile(updated);
  };

  const handleStartJourneyForRoute = (pathwayId: string) => {
    setSelectedJourneyPathwayId(pathwayId);
    setActiveTab('journey');
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleAddDocument = async (newDoc: DocumentRecord) => {
    setDocuments((prev) => [newDoc, ...prev]);
    if (user) {
      try {
        await saveDocumentToFirestore(user.uid, newDoc);
      } catch {}
    }
  };

  const handleDeleteDocument = async (docId: string) => {
    setDocuments((prev) => prev.filter((d) => d.id !== docId));
    if (user) {
      try {
        await deleteDocumentFromFirestore(docId);
      } catch {}
    }
  };

  const handleDeleteAccountAndData = async (): Promise<DeletedUserDataSummary> => {
    let summary: DeletedUserDataSummary = {
      profileDeleted: false,
      documentsDeleted: 0,
      checklistDeleted: false,
      applicationsDeleted: 0,
      otherDeleted: 0
    };
    if (user) {
      summary = await deleteAllUserDataFromFirestore(user.uid);
      await deleteAccount();
    }
    if (typeof window !== 'undefined') {
      try {
        const keysToRemove: string[] = [];
        for (let i = 0; i < localStorage.length; i += 1) {
          const k = localStorage.key(i);
          if (k && k.startsWith('reloka_')) keysToRemove.push(k);
        }
        keysToRemove.forEach((k) => localStorage.removeItem(k));
      } catch {}
    }
    setUserProfile(DEFAULT_USER_PROFILE);
    setDocuments([]);
    setAttorneyApplications([]);
    setUniversityApplications([]);
    setEmployerApplications([]);
    return summary;
  };

  const handleToggleDocumentCheck = async (docId: string) => {
    setDocuments((prev) =>
      prev.map((d) => {
        if (d.id !== docId) return d;
        const nextChecked = !d.userChecked;
        const nextStatus: DocumentRecord['status'] = nextChecked
          ? 'CHECKED_BY_YOU'
          : d.fileName
          ? 'UPLOADED'
          : 'NEEDS_INFO';
        return { ...d, userChecked: nextChecked, status: nextStatus };
      })
    );
  };

  const handleAttorneyApplicationSubmitted = async (app: AttorneyApplication) => {
    setAttorneyApplications((prev) => [app, ...prev.filter((a) => a.id !== app.id)]);
    try {
      await fetch('/api/attorneys/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(app)
      });
    } catch {}
    try {
      await saveAttorneyApplicationToFirestore(app);
    } catch {}
  };

  const handleAttorneyApplicationApproved = async (app: AttorneyApplication) => {
    const updatedApp: AttorneyApplication = {
      ...app,
      status: 'APPROVED_PUBLISHED',
      approvedAt: new Date().toISOString()
    };
    setAttorneyApplications((prev) => prev.map((a) => (a.id === app.id ? updatedApp : a)));
    try {
      await fetch('/api/attorneys/admin/approve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ applicationId: app.id })
      });
    } catch {}
    try {
      await updateAttorneyApplicationStatusInFirestore(app.id, 'APPROVED_PUBLISHED');
    } catch {}
    const newExpert: ImmigrationExpert = {
      id: `exp_${app.id}`,
      name: app.fullName,
      title: `${app.lawFirm}`,
      licenseNumber: app.licenseNumber,
      accreditationBody: app.barAssociation,
      countryFocus: app.countryFocus,
      rating: 0,
      reviewsCount: 0,
      hourlyRateUSD: app.hourlyRateUSD,
      consultationFeeUSD: app.consultationFeeUSD,
      specialties: app.specialties,
      escrowServicesOffered: app.serviceTiers.map((tier) => `${tier.name} ($${tier.priceUSD})`)
    };
    setExperts((prev) => [newExpert, ...prev.filter((e) => e.id !== newExpert.id)]);
  };

  const handleUniversityApplicationSubmitted = async (app: UniversityApplication) => {
    setUniversityApplications((prev) => [app, ...prev]);
    try {
      await fetch('/api/universities/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(app)
      });
    } catch {}
    try {
      await saveUniversityApplicationToFirestore(app);
    } catch {}
  };

  const handleUniversityApplicationApproved = async (app: UniversityApplication) => {
    const updatedApp: UniversityApplication = {
      ...app,
      status: 'APPROVED_PUBLISHED',
      approvedAt: new Date().toISOString()
    };
    setUniversityApplications((prev) => prev.map((u) => (u.id === app.id ? updatedApp : u)));
    try {
      await fetch('/api/universities/admin/approve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ applicationId: app.id })
      });
    } catch {}
    try {
      await updateUniversityApplicationStatusInFirestore(app.id, 'APPROVED_PUBLISHED');
    } catch {}
    const newUni: UniversityInstitution = {
      id: `uni_${app.id}`,
      name: app.institutionName,
      country: app.country,
      countryName: app.countryName,
      city: app.city,
      rankWorld: app.globalRankEstimated || 180,
      postStudyWorkPermitYears: app.postStudyWorkPermitYears || 2,
      tuitionFeeRangeUSD: app.tuitionFeeRangeUSD,
      acceptanceRate: app.acceptanceRate,
      topPrograms: app.featuredDegreePrograms,
      intakeMonths: app.intakeMonths,
      accreditedStatus: true
    };
    setUniversitiesList((prev) => [newUni, ...prev.filter((u) => u.id !== newUni.id)]);
  };

  const handleEmployerApplicationSubmitted = async (app: EmployerApplication) => {
    setEmployerApplications((prev) => [app, ...prev]);
    try {
      await fetch('/api/employers/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(app)
      });
    } catch {}
    try {
      await saveEmployerApplicationToFirestore(app);
    } catch {}
  };

  const handleEmployerApplicationApproved = async (app: EmployerApplication) => {
    const updatedApp: EmployerApplication = {
      ...app,
      status: 'APPROVED_PUBLISHED',
      approvedAt: new Date().toISOString()
    };
    setEmployerApplications((prev) => prev.map((e) => (e.id === app.id ? updatedApp : e)));
    try {
      await fetch('/api/employers/admin/approve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ applicationId: app.id })
      });
    } catch {}
    try {
      await updateEmployerApplicationStatusInFirestore(app.id, 'APPROVED_PUBLISHED');
    } catch {}
    const newEmp: SponsoringEmployer = {
      id: `emp_${app.id}`,
      companyName: app.companyName,
      country: app.country,
      industry: app.industry,
      location: app.location,
      sponsorshipTypes: app.sponsorshipTypes,
      activeVisaRoles: app.activeVisaRolesCount,
      featuredJobTitle: app.featuredJobTitle,
      salaryRangeUSD: app.featuredJobSalaryUSD,
      eorPartner: app.eorPartner
    };
    setEmployersList((prev) => [newEmp, ...prev.filter((e) => e.id !== newEmp.id)]);
  };

  const pendingAttorneyApps = attorneyApplications.filter((a) => a.status === 'PENDING_REVIEW');
  const approvedAttorneyApps = attorneyApplications.filter((a) => a.status === 'APPROVED_PUBLISHED');
  const pendingUniversityApps = universityApplications.filter((u) => u.status === 'PENDING_REVIEW');
  const approvedUniversityApps = universityApplications.filter((u) => u.status === 'APPROVED_PUBLISHED');
  const pendingEmployerApps = employerApplications.filter((e) => e.status === 'PENDING_REVIEW');
  const approvedEmployerApps = employerApplications.filter((e) => e.status === 'APPROVED_PUBLISHED');

  const openPartnerPortal = (tab: 'UNIVERSITY' | 'EMPLOYER' | 'ATTORNEY' = 'UNIVERSITY') => {
    setPartnerModalInitialTab(tab);
    setIsPartnerModalOpen(true);
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 font-sans antialiased selection:bg-[#0f3d5e] selection:text-white transition-colors duration-200">
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        userProfile={userProfile}
        onOpenOnboarding={() => setIsOnboardingOpen(true)}
        onUpdateOriginCountry={handleUpdateOriginCountry}
        selectedCountryFilter={selectedCountryFilter}
        setSelectedCountryFilter={setSelectedCountryFilter}
        onOpenAccountData={() => setIsAccountDataModalOpen(true)}
        onOpenPrivacy={() => setActiveTab('privacy')}
        onOpenTerms={() => setActiveTab('terms')}
      />

      <main className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pb-16 pt-4 sm:pt-6 min-h-[75vh]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16 }}
          >
            {activeTab === 'home' && (
              <HomePage
                userProfile={userProfile}
                pathways={evaluatedPathways}
                onUpdateOriginCountry={handleUpdateOriginCountry}
                onNavigate={(tab) => {
                  setActiveTab(tab);
                  if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onStartJourneyForRoute={handleStartJourneyForRoute}
                onOpenOnboarding={() => setIsOnboardingOpen(true)}
              />
            )}

            {activeTab === 'eligibility' && (
              <EligibilityEngine
                userProfile={userProfile}
                pathways={evaluatedPathways}
                countrySummaries={countryChartSummaries}
                profileCompleteness={profileCompleteness}
                documents={documents}
                selectedCountryFilter={selectedCountryFilter}
                cachedThresholds={cachedThresholds}
                onCachedThresholdsUpdate={setCachedThresholds}
                onOpenProfile={() => setIsOnboardingOpen(true)}
                onStartJourney={handleStartJourneyForRoute}
                onOpenRoadmap={(pathwayId) => {
                  setSelectedJourneyPathwayId(pathwayId);
                  setActiveTab('roadmap');
                  if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />
            )}

            {activeTab === 'roadmap' && (
              <RoadmapPage
                userProfile={userProfile}
                pathways={evaluatedPathways}
                documents={documents}
                cachedThresholds={cachedThresholds}
                selectedRouteId={selectedJourneyPathwayId}
                onSelectRouteId={setSelectedJourneyPathwayId}
                onOpenOnboarding={() => setIsOnboardingOpen(true)}
                onNavigate={(tab) => {
                  setActiveTab(tab);
                  if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />
            )}

            {activeTab === 'admin' && <RoadmapAdminPage onRulesUpdated={setCachedThresholds} />}

            {activeTab === 'journey' && (
              <VisaProgressTimeline
                userProfile={userProfile}
                documents={documents}
                pathways={evaluatedPathways}
                universities={universitiesList}
                employers={employersList}
                experts={experts}
                selectedPathwayId={selectedJourneyPathwayId}
                onSelectPathwayId={setSelectedJourneyPathwayId}
                onUpdateOriginCountry={handleUpdateOriginCountry}
                onToggleDocumentCheck={handleToggleDocumentCheck}
                onAddDocument={handleAddDocument}
                onNavigateTab={(tab) => {
                  setActiveTab(tab);
                  if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />
            )}

            {activeTab === 'news' && (
              <GlobalMobilityNews
                selectedCountryFilter={selectedCountryFilter}
                onSelectCountryFilter={setSelectedCountryFilter}
                onNavigateToPathway={(countryCode) => {
                  setSelectedCountryFilter(countryCode);
                  setActiveTab('eligibility');
                }}
              />
            )}

            {activeTab === 'documents' && (
              <DocumentHub
                userProfile={userProfile}
                documents={documents}
                onAddDocument={handleAddDocument}
                onDeleteDocument={handleDeleteDocument}
                onToggleCheck={handleToggleDocumentCheck}
                onUpdateProfile={handleSaveProfile}
                onNavigate={(tab) => {
                  setActiveTab(tab);
                  if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />
            )}

            {activeTab === 'directory' && (
              <AccreditedDirectory
                universities={universitiesList}
                employers={employersList}
                experts={experts}
                selectedCountryFilter={selectedCountryFilter}
                onBookExpert={() => setActiveTab('avoid-scams')}
                onOpenAttorneyPortal={() => openPartnerPortal('ATTORNEY')}
                onOpenPartnerWizard={openPartnerPortal}
                onNavigateAvoidScams={() => setActiveTab('avoid-scams')}
              />
            )}

            {activeTab === 'avoid-scams' && (
              <AvoidScamsPage
                onNavigate={(tab) => {
                  setActiveTab(tab);
                  if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />
            )}

            {activeTab === 'settlement' && (
              <SettlementConcierge
                guides={SETTLEMENT_GUIDES}
                selectedCountryFilter={selectedCountryFilter}
              />
            )}

            {activeTab === 'blog' && (
              <LuxembourgBlog
                onNavigateTab={(tabId) => setActiveTab(tabId)}
                onOpenOnboarding={() => setIsOnboardingOpen(true)}
              />
            )}

            {activeTab === 'coach' && (
              <AiMigrationCoach
                userProfile={userProfile}
                onOpenTutorials={() => setActiveTab('tutorials')}
              />
            )}

            {activeTab === 'tutorials' && <TutorialsSection />}

            {activeTab === 'about' && (
              <AboutPage
                onNavigate={(tab) => setActiveTab(tab)}
              />
            )}

            {activeTab === 'contact' && <ContactPage />}

            {activeTab === 'privacy' && (
              <PrivacyPolicyPage
                onBack={() => setActiveTab('home')}
                onOpenOther={() => setActiveTab('terms')}
              />
            )}

            {activeTab === 'terms' && (
              <TermsOfUsePage
                onBack={() => setActiveTab('home')}
                onOpenOther={() => setActiveTab('privacy')}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <UnifiedPartnerModal
        isOpen={isPartnerModalOpen}
        onClose={() => setIsPartnerModalOpen(false)}
        initialTab={partnerModalInitialTab}
        onAttorneySubmitted={handleAttorneyApplicationSubmitted}
        onAttorneyApproved={handleAttorneyApplicationApproved}
        onUniversitySubmitted={handleUniversityApplicationSubmitted}
        onUniversityApproved={handleUniversityApplicationApproved}
        onEmployerSubmitted={handleEmployerApplicationSubmitted}
        onEmployerApproved={handleEmployerApplicationApproved}
        pendingAttorneys={pendingAttorneyApps}
        approvedAttorneys={approvedAttorneyApps}
        pendingUniversities={pendingUniversityApps}
        approvedUniversities={approvedUniversityApps}
        pendingEmployers={pendingEmployerApps}
        approvedEmployers={approvedEmployerApps}
        currentUserEmail={user?.email || userProfile.email}
        currentUserId={user?.uid}
      />

      <AttorneyOnboardingModal
        isOpen={isAttorneyModalOpen}
        onClose={() => setIsAttorneyModalOpen(false)}
        onApplicationSubmitted={handleAttorneyApplicationSubmitted}
        onApplicationApproved={handleAttorneyApplicationApproved}
        pendingApplications={pendingAttorneyApps}
        approvedApplications={approvedAttorneyApps}
        currentUserEmail={user?.email || userProfile.email}
        currentUserId={user?.uid}
      />

      <OnboardingModal
        isOpen={isOnboardingOpen}
        onClose={() => setIsOnboardingOpen(false)}
        userProfile={userProfile}
        onSaveProfile={handleSaveProfile}
      />

      <AccountDataModal
        isOpen={isAccountDataModalOpen}
        onClose={() => setIsAccountDataModalOpen(false)}
        userEmail={user?.email}
        userId={user?.uid}
        userProfile={userProfile}
        documents={documents}
        attorneyApplications={attorneyApplications}
        universityApplications={universityApplications}
        employerApplications={employerApplications}
        onDeleteAccountAndData={handleDeleteAccountAndData}
        onOpenPrivacy={() => setActiveTab('privacy')}
      />

      <WalkthroughWidget activeTab={activeTab} setActiveTab={setActiveTab} />
      <OfflineIndicator />

      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-8 text-sm text-slate-600 dark:text-slate-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="font-bold text-[#0f3d5e] dark:text-white text-base">Reloka © 2026</p>
              <p className="text-sm mt-0.5">Simple, honest immigration guide based on official sources</p>
            </div>
            <div className="flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => setActiveTab('home')}
                className="min-h-[44px] text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-[#0f3d5e] cursor-pointer"
              >
                Home
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('journey')}
                className="min-h-[44px] text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-[#0f3d5e] cursor-pointer"
              >
                Step-by-Step Guide
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('eligibility')}
                className="min-h-[44px] text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-[#0f3d5e] cursor-pointer"
              >
                Check Eligibility
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('avoid-scams')}
                className="min-h-[44px] text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-[#0f3d5e] cursor-pointer"
              >
                Avoid Scams
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('roadmap')}
                className="min-h-[44px] text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-[#0f3d5e] cursor-pointer"
              >
                My Roadmap (PDF)
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('about')}
                className="min-h-[44px] text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-[#0f3d5e] cursor-pointer"
              >
                About
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('contact')}
                className="min-h-[44px] text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-[#0f3d5e] cursor-pointer"
              >
                Contact
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveTab('privacy');
                  if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="min-h-[44px] text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-[#0f3d5e] cursor-pointer"
              >
                Privacy Policy (Draft)
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveTab('terms');
                  if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="min-h-[44px] text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-[#0f3d5e] cursor-pointer"
              >
                Terms of Use (Draft)
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveTab('admin');
                  if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="min-h-[44px] text-sm font-semibold text-slate-500 dark:text-slate-400 hover:text-[#0f3d5e] cursor-pointer"
              >
                Admin
              </button>
            </div>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800 pt-4 leading-relaxed">
            {STANDARD_DISCLAIMER}
          </p>
        </div>
      </footer>
    </div>
  );
}
