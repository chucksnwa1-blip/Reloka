import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Navbar } from './components/Navbar';
import { OnboardingModal } from './components/OnboardingModal';
import { EligibilityEngine } from './components/EligibilityEngine';
import { GlobalMobilityNews } from './components/GlobalMobilityNews';
import { DocumentHub } from './components/DocumentHub';
import { AccreditedDirectory } from './components/AccreditedDirectory';
import { EscrowMarketplace } from './components/EscrowMarketplace';
import { SettlementConcierge } from './components/SettlementConcierge';
import { AiMigrationCoach } from './components/AiMigrationCoach';
import { SystemBlueprint } from './components/SystemBlueprint';
import { TutorialsSection } from './components/TutorialsSection';
import { LuxembourgBlog } from './components/LuxembourgBlog';
import { WalkthroughWidget } from './components/WalkthroughWidget';
import { AttorneyOnboardingModal } from './components/AttorneyOnboardingModal';
import { UnifiedPartnerModal } from './components/UnifiedPartnerModal';
import { useAuth } from './AuthContext';
import { 
  getUserProfileFromFirestore, 
  saveUserProfileToFirestore,
  getUserDocumentsFromFirestore,
  saveDocumentToFirestore,
  getUserEscrowContractsFromFirestore,
  saveEscrowContractToFirestore,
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
  INITIAL_ESCROW_CONTRACTS, 
  INITIAL_DOCUMENTS, 
  SETTLEMENT_GUIDES 
} from './data/mockDatabase';
import { 
  detectOriginFromUrl, 
  getOriginCountry, 
  convertLocalToUSD 
} from './data/originCountries';

import { 
  RelocationProfile, 
  VisaPathway, 
  DocumentRecord, 
  EscrowContract, 
  ImmigrationExpert,
  AttorneyApplication,
  UniversityApplication,
  EmployerApplication,
  UniversityInstitution,
  SponsoringEmployer
} from './types';

const INITIAL_ATTORNEY_APPLICATIONS: AttorneyApplication[] = [
  {
    id: 'attorney_app_sra_vance',
    fullName: 'Adv. Marcus Vance, LL.M.',
    lawFirm: 'Vance & Partners Global Mobility Law LLP',
    email: 'm.vance@vancelaw.co.uk',
    phone: '+44 20 7946 0912',
    countryFocus: ['GBR', 'CAN', 'DEU'],
    barAssociation: 'Solicitors Regulation Authority (SRA ID - United Kingdom)',
    licenseNumber: 'SRA ID 849201',
    yearsInPractice: 11,
    insuranceProvider: 'Travelers Europe / LawPRO',
    insurancePolicyNumber: 'POL-VNC-2026-88194',
    insuranceCoverageUSD: 2500000,
    insuranceDocFileName: 'SRA_Indemnity_Certificate_2026.pdf',
    insuranceDocVerified: true,
    stripeConnectAccountId: 'acct_1N9VANCE_ACTIVE',
    stripeConnectStatus: 'VERIFIED_ACTIVE',
    bankPayoutDetails: {
      accountHolderName: 'Vance & Partners Client Trust Account',
      bankName: 'Barclays Corporate Bank London',
      routingOrIban: 'GB29 BARC 2000 0087 6543 21',
      payoutCurrency: 'GBP'
    },
    hourlyRateUSD: 280,
    consultationFeeUSD: 150,
    specialties: [
      'UK Skilled Worker & Global Talent',
      'Canada Express Entry & PNP',
      'Germany Chancenkarte & Blue Card'
    ],
    serviceTiers: [
      {
        id: 'tier-vnc-1',
        name: 'Initial Strategy & Dossier Audit',
        priceUSD: 350,
        turnaroundDays: 3,
        description: 'Comprehensive assessment of eligibility, points matrix breakdown, and credential pre-check.',
        deliverables: [
          'Written Strategic Pathway Memorandum',
          'Credential & Proof-of-Funds Deficit Audit',
          '45-Min Video Consultation with Licensed Counsel'
        ]
      },
      {
        id: 'tier-vnc-2',
        name: 'Full Representation & Application Filing',
        priceUSD: 2400,
        turnaroundDays: 14,
        description: 'Complete legal representation from documentation review to formal submission.',
        deliverables: [
          'Official Lawyer Representation Filing (IMM 5476 / Power of Attorney)',
          'Legal Submission Letter with Case Law Citations',
          'Document Dossier Assembly & Embassy Verification'
        ]
      },
      {
        id: 'tier-vnc-3',
        name: 'Priority Fast-Track & Appeal Defense',
        priceUSD: 4500,
        turnaroundDays: 7,
        description: 'Expedited processing, procedural fairness letter response, or formal tribunal appeal defense.',
        deliverables: [
          '72-Hour Response to Procedural Fairness Letters (PFL)',
          'Administrative Review & Judicial Appeals Brief',
          'Senior Partner Case Lead & 24/7 Priority Hotline'
        ]
      }
    ],
    status: 'PENDING_REVIEW',
    submittedAt: new Date().toISOString()
  }
];

export default function App() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<string>('eligibility');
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
              proofOfFundsLocal: parsed.localCurrency === urlOrigin.currency ? parsed.proofOfFundsLocal : urlOrigin.defaultPoFLocal,
              proofOfFundsUSD: parsed.localCurrency === urlOrigin.currency ? parsed.proofOfFundsUSD : urlOrigin.defaultPoFUSD
            };
          }
          return parsed;
        }
      } catch (e) {}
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
  const [partnerModalInitialTab, setPartnerModalInitialTab] = useState<'ATTORNEY' | 'UNIVERSITY' | 'EMPLOYER'>('UNIVERSITY');

  // Dynamic Data State
  const [pathways, setPathways] = useState<VisaPathway[]>(INITIAL_VISA_PATHWAYS);
  const [documents, setDocuments] = useState<DocumentRecord[]>(INITIAL_DOCUMENTS);
  const [contracts, setContracts] = useState<EscrowContract[]>(INITIAL_ESCROW_CONTRACTS);
  const [experts, setExperts] = useState<ImmigrationExpert[]>(INITIAL_IMMIGRATION_EXPERTS);
  const [attorneyApplications, setAttorneyApplications] = useState<AttorneyApplication[]>(INITIAL_ATTORNEY_APPLICATIONS);
  const [universityApplications, setUniversityApplications] = useState<UniversityApplication[]>([]);
  const [employerApplications, setEmployerApplications] = useState<EmployerApplication[]>([]);
  const [universitiesList, setUniversitiesList] = useState<UniversityInstitution[]>(INITIAL_UNIVERSITIES);
  const [employersList, setEmployersList] = useState<SponsoringEmployer[]>(INITIAL_SPONSORING_EMPLOYERS);
  const [selectedExpertToBook, setSelectedExpertToBook] = useState<ImmigrationExpert | null>(null);

  // Load user data & partner applications from Firestore
  useEffect(() => {
    async function loadApplications() {
      try {
        const [cloudAttorneys, cloudUnis, cloudEmps] = await Promise.all([
          getAttorneyApplicationsFromFirestore(),
          getUniversityApplicationsFromFirestore(),
          getEmployerApplicationsFromFirestore()
        ]);

        if (cloudAttorneys && cloudAttorneys.length > 0) {
          setAttorneyApplications(prev => {
            const map = new Map<string, AttorneyApplication>();
            prev.forEach(a => map.set(a.id, a));
            cloudAttorneys.forEach(a => map.set(a.id, a));
            return Array.from(map.values());
          });
        }

        if (cloudUnis && cloudUnis.length > 0) {
          setUniversityApplications(cloudUnis);
        }

        if (cloudEmps && cloudEmps.length > 0) {
          setEmployerApplications(cloudEmps);
        }
      } catch (e) {
        console.log('Partner applications cloud hydration info:', e);
      }
    }
    loadApplications();
  }, []);

  // Load user data from Firestore when user signs in
  useEffect(() => {
    if (!user) return;

    async function loadCloudData() {
      try {
        // 1. Fetch Profile
        const cloudProfile = await getUserProfileFromFirestore(user!.uid);
        if (cloudProfile) {
          setUserProfile(cloudProfile);
          recalculatePathways(cloudProfile);
        } else {
          // Initialize user profile in Firestore
          const initial = {
            ...userProfile,
            email: user!.email || userProfile.email,
            fullName: user!.displayName || userProfile.fullName,
            id: user!.uid
          };
          setUserProfile(initial);
          await saveUserProfileToFirestore(user!.uid, initial);
        }

        // 2. Fetch Documents
        const cloudDocs = await getUserDocumentsFromFirestore(user!.uid);
        if (cloudDocs && cloudDocs.length > 0) {
          setDocuments(cloudDocs);
        }

        // 3. Fetch Contracts
        const cloudContracts = await getUserEscrowContractsFromFirestore(user!.uid);
        if (cloudContracts && cloudContracts.length > 0) {
          setContracts(cloudContracts);
        }
      } catch (err) {
        console.error('Error hydrating data from Cloud Firestore:', err);
      }
    }

    loadCloudData();
  }, [user]);

  const recalculatePathways = (profile: RelocationProfile) => {
    const updatedPathways = pathways.map(p => {
      let score = p.feasibilityScore;
      if (profile.proofOfFundsUSD >= p.minFundsRequiredUSD) {
        score = Math.min(98, score + 4);
      } else {
        score = Math.max(35, score - 20);
      }
      return { ...p, feasibilityScore: score };
    });
    setPathways(updatedPathways);
  };

  // Profile save callback
  const handleSaveProfile = async (updatedProfile: RelocationProfile) => {
    setUserProfile(updatedProfile);
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('reloka_profile', JSON.stringify(updatedProfile));
      } catch (e) {}
    }

    // Sync with Firestore if authenticated
    if (user) {
      try {
        await saveUserProfileToFirestore(user.uid, updatedProfile);
      } catch (err) {
        console.error('Failed to sync updated profile to Firestore:', err);
      }
    }

    recalculatePathways(updatedProfile);
  };

  // Origin country quick switch handler
  const handleUpdateOriginCountry = (originCode: string) => {
    const origin = getOriginCountry(originCode);
    const updated: RelocationProfile = {
      ...userProfile,
      nationality: origin.code,
      localCurrency: origin.currency,
      proofOfFundsLocal: userProfile.localCurrency !== origin.currency ? origin.defaultPoFLocal : userProfile.proofOfFundsLocal,
      proofOfFundsUSD: userProfile.localCurrency !== origin.currency ? origin.defaultPoFUSD : convertLocalToUSD(userProfile.proofOfFundsLocal, origin.currency),
      updatedAt: new Date().toISOString()
    };
    handleSaveProfile(updated);
  };

  // Add document handler
  const handleAddDocument = async (newDoc: DocumentRecord) => {
    setDocuments(prev => [newDoc, ...prev]);

    if (user) {
      try {
        await saveDocumentToFirestore(user.uid, newDoc);
      } catch (err) {
        console.error('Failed to sync new document to Firestore:', err);
      }
    }
  };

  // Expert booking handler
  const handleBookExpertFromDirectory = (expert: ImmigrationExpert) => {
    setSelectedExpertToBook(expert);
    setActiveTab('escrow');
  };

  // Escrow handlers
  const handleUpdateContract = async (updatedContract: EscrowContract) => {
    setContracts(prev => prev.map(c => c.id === updatedContract.id ? updatedContract : c));

    if (user) {
      try {
        await saveEscrowContractToFirestore(user.uid, updatedContract);
      } catch (err) {
        console.error('Failed to sync updated contract to Firestore:', err);
      }
    }
  };

  const handleAddNewContract = async (newContract: EscrowContract) => {
    setContracts(prev => [newContract, ...prev]);

    if (user) {
      try {
        await saveEscrowContractToFirestore(user.uid, newContract);
      } catch (err) {
        console.error('Failed to save new escrow contract to Firestore:', err);
      }
    }
  };

  // Attorney Application Handlers
  const handleAttorneyApplicationSubmitted = async (app: AttorneyApplication) => {
    setAttorneyApplications(prev => [app, ...prev.filter(a => a.id !== app.id)]);

    try {
      // Call backend API
      await fetch('/api/attorneys/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(app)
      });
    } catch (e) {
      console.log('Attorney backend register info:', e);
    }

    try {
      // Persist to Cloud Firestore
      await saveAttorneyApplicationToFirestore(app);
    } catch (e) {
      console.error('Failed to save attorney application to Firestore:', e);
    }
  };

  const handleAttorneyApplicationApproved = async (app: AttorneyApplication) => {
    const updatedApp: AttorneyApplication = {
      ...app,
      status: 'APPROVED_PUBLISHED',
      approvedAt: new Date().toISOString()
    };

    setAttorneyApplications(prev => 
      prev.map(a => a.id === app.id ? updatedApp : a)
    );

    try {
      // Call backend API
      await fetch('/api/attorneys/admin/approve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ applicationId: app.id })
      });
    } catch (e) {
      console.log('Attorney backend approve info:', e);
    }

    try {
      // Update in Cloud Firestore
      await updateAttorneyApplicationStatusInFirestore(app.id, 'APPROVED_PUBLISHED');
    } catch (e) {
      console.error('Failed to update attorney status in Firestore:', e);
    }

    // Convert approved application to live published expert in directory
    const newExpert: ImmigrationExpert = {
      id: `exp_${app.id}`,
      name: app.fullName,
      title: `${app.lawFirm} (${app.barAssociation.split('(')[0].trim()})`,
      licenseNumber: app.licenseNumber,
      accreditationBody: app.barAssociation.includes('(') ? app.barAssociation.split('(')[1].replace(')', '').trim() : 'Verified Bar Counsel',
      countryFocus: app.countryFocus,
      rating: 5.0,
      reviewsCount: 1,
      hourlyRateUSD: app.hourlyRateUSD,
      consultationFeeUSD: app.consultationFeeUSD,
      specialties: app.specialties,
      escrowServicesOffered: app.serviceTiers.map(t => `${t.name} ($${t.priceUSD})`)
    };

    setExperts(prev => [newExpert, ...prev.filter(e => e.id !== newExpert.id)]);
  };

  // University Application Handlers
  const handleUniversityApplicationSubmitted = async (app: UniversityApplication) => {
    setUniversityApplications(prev => [app, ...prev]);

    try {
      await fetch('/api/universities/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(app)
      });
    } catch (e) {
      console.log('University backend register info:', e);
    }

    try {
      await saveUniversityApplicationToFirestore(app);
    } catch (e) {
      console.error('Failed to save university application to Firestore:', e);
    }
  };

  const handleUniversityApplicationApproved = async (app: UniversityApplication) => {
    const updatedApp: UniversityApplication = {
      ...app,
      status: 'APPROVED_PUBLISHED',
      approvedAt: new Date().toISOString()
    };

    setUniversityApplications(prev => 
      prev.map(u => u.id === app.id ? updatedApp : u)
    );

    try {
      await fetch('/api/universities/admin/approve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ applicationId: app.id })
      });
    } catch (e) {
      console.log('University backend approve info:', e);
    }

    try {
      await updateUniversityApplicationStatusInFirestore(app.id, 'APPROVED_PUBLISHED');
    } catch (e) {
      console.error('Failed to update university status in Firestore:', e);
    }

    // Convert approved application to live published university in directory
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

    setUniversitiesList(prev => [newUni, ...prev.filter(u => u.id !== newUni.id)]);
  };

  // Employer Application Handlers
  const handleEmployerApplicationSubmitted = async (app: EmployerApplication) => {
    setEmployerApplications(prev => [app, ...prev]);

    try {
      await fetch('/api/employers/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(app)
      });
    } catch (e) {
      console.log('Employer backend register info:', e);
    }

    try {
      await saveEmployerApplicationToFirestore(app);
    } catch (e) {
      console.error('Failed to save employer application to Firestore:', e);
    }
  };

  const handleEmployerApplicationApproved = async (app: EmployerApplication) => {
    const updatedApp: EmployerApplication = {
      ...app,
      status: 'APPROVED_PUBLISHED',
      approvedAt: new Date().toISOString()
    };

    setEmployerApplications(prev => 
      prev.map(e => e.id === app.id ? updatedApp : e)
    );

    try {
      await fetch('/api/employers/admin/approve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ applicationId: app.id })
      });
    } catch (e) {
      console.log('Employer backend approve info:', e);
    }

    try {
      await updateEmployerApplicationStatusInFirestore(app.id, 'APPROVED_PUBLISHED');
    } catch (e) {
      console.error('Failed to update employer status in Firestore:', e);
    }

    // Convert approved application to live published employer in directory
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

    setEmployersList(prev => [newEmp, ...prev.filter(e => e.id !== newEmp.id)]);
  };

  const pendingAttorneyApps = attorneyApplications.filter(a => a.status === 'PENDING_REVIEW');
  const approvedAttorneyApps = attorneyApplications.filter(a => a.status === 'APPROVED_PUBLISHED');

  const pendingUniversityApps = universityApplications.filter(u => u.status === 'PENDING_REVIEW');
  const approvedUniversityApps = universityApplications.filter(u => u.status === 'APPROVED_PUBLISHED');

  const pendingEmployerApps = employerApplications.filter(e => e.status === 'PENDING_REVIEW');
  const approvedEmployerApps = employerApplications.filter(e => e.status === 'APPROVED_PUBLISHED');

  const totalPendingPartners = pendingAttorneyApps.length + pendingUniversityApps.length + pendingEmployerApps.length;

  const openPartnerPortal = (tab: 'UNIVERSITY' | 'EMPLOYER' | 'ATTORNEY' = 'UNIVERSITY') => {
    setPartnerModalInitialTab(tab);
    setIsPartnerModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 font-sans antialiased selection:bg-blue-600 selection:text-white transition-colors duration-200">
      {/* Navbar & Header */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        userProfile={userProfile}
        onOpenOnboarding={() => setIsOnboardingOpen(true)}
        onOpenAttorneyPortal={() => openPartnerPortal('ATTORNEY')}
        onOpenPartnerPortal={openPartnerPortal}
        onUpdateOriginCountry={handleUpdateOriginCountry}
        pendingApplicationsCount={totalPendingPartners}
        selectedCountryFilter={selectedCountryFilter}
        setSelectedCountryFilter={setSelectedCountryFilter}
      />

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 pt-6 min-h-[75vh]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          >
            {activeTab === 'eligibility' && (
              <EligibilityEngine
                userProfile={userProfile}
                pathways={pathways}
                documents={documents}
                selectedCountryFilter={selectedCountryFilter}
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
                onUpdateProfile={handleSaveProfile}
              />
            )}

            {activeTab === 'directory' && (
              <AccreditedDirectory
                universities={universitiesList}
                employers={employersList}
                experts={experts}
                selectedCountryFilter={selectedCountryFilter}
                onBookExpert={handleBookExpertFromDirectory}
                onOpenAttorneyPortal={() => openPartnerPortal('ATTORNEY')}
                onOpenPartnerWizard={openPartnerPortal}
              />
            )}

            {activeTab === 'escrow' && (
              <EscrowMarketplace
                contracts={contracts}
                onUpdateContract={handleUpdateContract}
                selectedExpertToBook={selectedExpertToBook}
                onClearSelectedExpert={() => setSelectedExpertToBook(null)}
                onAddNewContract={handleAddNewContract}
                onOpenAttorneyPortal={() => openPartnerPortal('ATTORNEY')}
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

            {activeTab === 'tutorials' && (
              <TutorialsSection />
            )}

            {activeTab === 'system' && (
              <SystemBlueprint />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Unified Partner Portal (Universities, Employers & Certified Legal Counsel) */}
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
      />

      {/* Direct Lawyer Portal & Attorney Onboarding Modal */}
      <AttorneyOnboardingModal
        isOpen={isAttorneyModalOpen}
        onClose={() => setIsAttorneyModalOpen(false)}
        onApplicationSubmitted={handleAttorneyApplicationSubmitted}
        onApplicationApproved={handleAttorneyApplicationApproved}
        pendingApplications={pendingAttorneyApps}
        approvedApplications={approvedAttorneyApps}
        currentUserEmail={user?.email || userProfile.email}
      />

      {/* Onboarding / Profile Drawer Modal */}
      <OnboardingModal
        isOpen={isOnboardingOpen}
        onClose={() => setIsOnboardingOpen(false)}
        userProfile={userProfile}
        onSaveProfile={handleSaveProfile}
      />

      {/* Interactive Walkthrough Tour Widget */}
      <WalkthroughWidget
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-8 text-xs text-slate-500 dark:text-slate-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="font-bold text-slate-800 dark:text-slate-200">RELOKA Platform Engine © 2026</p>
            <p className="text-[11px] mt-0.5 font-medium">AI-Native Global Migration, Mobility & Placement Engine</p>
          </div>
          <p className="text-right max-w-md text-[10px] text-slate-400 dark:text-slate-500 font-medium">
            Reloka is an informational software platform, not a law firm. Final visa decisions rest solely with sovereign government authorities.
          </p>
        </div>
      </footer>
    </div>
  );
}
