import React, { useState, useEffect } from 'react';
import { 
  Home, 
  Landmark, 
  Receipt, 
  Users, 
  CheckSquare, 
  Square, 
  ExternalLink, 
  MapPin, 
  Sparkles, 
  HeartHandshake,
  MessageSquare,
  CheckCircle2,
  X,
  Search,
  Building,
  Languages,
  ShieldCheck,
  Send,
  UserCheck,
  Award
} from 'lucide-react';
import { SettlementGuideItem, TargetCountry } from '../types';
import { useAuth } from '../AuthContext';
import { 
  saveSettlementChecklistToFirestore, 
  getSettlementChecklistFromFirestore, 
  dispatchBuddyRequestToFirestore 
} from '../firestoreService';

interface SettlementConciergeProps {
  guides: SettlementGuideItem[];
  selectedCountryFilter: string;
}

interface ExpatBuddy {
  id: string;
  name: string;
  avatarBg: string;
  city: string;
  countryCode: TargetCountry;
  countryName: string;
  originCountry: string;
  profession: string;
  company: string;
  yearsInCity: number;
  languages: string[];
  bio: string;
  helpAreas: string[];
  verified: boolean;
  matchScore: number;
}

const SAMPLE_BUDDIES: ExpatBuddy[] = [
  {
    id: 'buddy-1',
    name: 'Elena Rostova',
    avatarBg: 'bg-emerald-600',
    city: 'Toronto, ON',
    countryCode: 'CAN',
    countryName: 'Canada 🇨🇦',
    originCountry: 'Ukraine 🇺🇦',
    profession: 'Senior Fullstack Architect',
    company: 'Shopify / Tech',
    yearsInCity: 3,
    languages: ['English', 'Ukrainian', 'French'],
    bio: 'Relocated via Express Entry in 2023. Happy to share rental search strategies in GTA, OHIP health card steps, and SIN setup.',
    helpAreas: ['Housing Lease Search', 'Tax & CRA Registration', 'Tech Industry Networking'],
    verified: true,
    matchScore: 96
  },
  {
    id: 'buddy-2',
    name: 'Marcus Vance',
    avatarBg: 'bg-blue-600',
    city: 'Munich, Bavaria',
    countryCode: 'DEU',
    countryName: 'Germany 🇩🇪',
    originCountry: 'Nigeria 🇳🇬',
    profession: 'Data Platform Engineer',
    company: 'BMW Group',
    yearsInCity: 2,
    languages: ['English', 'German (B2)'],
    bio: 'Moved via EU Blue Card fast-track. Expert in Munich KVR Anmeldung appointment booking, Sperrkonto releases, and TK health insurance.',
    helpAreas: ['KVR Registration', 'Bank Account Setup', 'German Language Practice'],
    verified: true,
    matchScore: 92
  },
  {
    id: 'buddy-3',
    name: 'Aisha Patel',
    avatarBg: 'bg-indigo-600',
    city: 'London, Greater London',
    countryCode: 'GBR',
    countryName: 'United Kingdom 🇬🇧',
    originCountry: 'India 🇮🇳',
    profession: 'NHS Healthcare Specialist',
    company: 'NHS Trust London',
    yearsInCity: 4,
    languages: ['English', 'Hindi', 'Gujarati'],
    bio: 'Relocated via UK Skilled Worker Visa. Can assist with NI number generation, NHS GP registration, and Zone 2-4 tube neighborhood guides.',
    helpAreas: ['NHS GP Registration', 'Schooling & Childcare', 'Public Transit & Flatsharing'],
    verified: true,
    matchScore: 89
  },
  {
    id: 'buddy-4',
    name: 'Jean-Luc Weber',
    avatarBg: 'bg-purple-600',
    city: 'Luxembourg City',
    countryCode: 'LUX',
    countryName: 'Luxembourg 🇱🇺',
    originCountry: 'France 🇫🇷',
    profession: 'Financial Compliance Lead',
    company: 'PwC Luxembourg',
    yearsInCity: 5,
    languages: ['French', 'English', 'German', 'Luxembourgish'],
    bio: 'Long-time Kirchberg expat. Helps new arrivals navigate Guichet.lu, CNS health insurance, and cross-border commuting from Trier/Metz.',
    helpAreas: ['CNS Medical Claims', 'Guichet.lu Admin', 'Banking & Tax Class 1/2'],
    verified: true,
    matchScore: 88
  },
  {
    id: 'buddy-5',
    name: 'Bram van der Meer',
    avatarBg: 'bg-orange-600',
    city: 'Amsterdam, North Holland',
    countryCode: 'NLD',
    countryName: 'Netherlands 🇳🇱',
    originCountry: 'South Africa 🇿🇦',
    profession: 'Senior Product Manager',
    company: 'Booking.com',
    yearsInCity: 4,
    languages: ['English', 'Dutch (B1)', 'Afrikaans'],
    bio: 'Moved on a Kennismigrant visa. Passionate about helping new expats register their BSN, setup 30% ruling with HR, and find apartments in Amsterdam/Utrecht.',
    helpAreas: ['BSN & Expat Center', '30% Tax Ruling Setup', 'Funda Housing Search'],
    verified: true,
    matchScore: 94
  },
  {
    id: 'buddy-6',
    name: 'Niamh Gallagher',
    avatarBg: 'bg-emerald-700',
    city: 'Dublin, Leinster',
    countryCode: 'IRL',
    countryName: 'Ireland 🇮🇪',
    originCountry: 'Nigeria 🇳🇬',
    profession: 'Cloud Infrastructure Lead',
    company: 'Stripe Ireland',
    yearsInCity: 3,
    languages: ['English', 'Yoruba'],
    bio: 'Relocated via CSEP Critical Skills. Successfully transitioned to Stamp 4 PR. Expert in PPSN registration, Leap Card, and Grand Canal Dock living.',
    helpAreas: ['PPSN & Tax MyAccount', 'Stamp 4 PR Transition', 'DART & Dublin Housing'],
    verified: true,
    matchScore: 95
  },
  {
    id: 'buddy-7',
    name: 'Zaid Al-Husseini',
    avatarBg: 'bg-amber-600',
    city: 'Dubai (Downtown / Marina)',
    countryCode: 'ARE',
    countryName: 'United Arab Emirates 🇦🇪',
    originCountry: 'Jordan 🇯🇴',
    profession: 'Principal AI Architect',
    company: 'G42 / DIFC FinTech',
    yearsInCity: 5,
    languages: ['English', 'Arabic'],
    bio: 'Holder of 10-Year Golden Visa in Dubai. Can guide through Smart Salem VIP medical tests, Ejari tenancy registration, and 0% tax corporate setups.',
    helpAreas: ['Golden Visa Medical & ICP', 'Ejari & Housing Setup', 'DIFC / ADGM Banking'],
    verified: true,
    matchScore: 93
  }
];

export const SettlementConcierge: React.FC<SettlementConciergeProps> = ({
  guides,
  selectedCountryFilter
}) => {
  const { user } = useAuth();

  // LocalStorage and Firestore state for checklist completion
  const [completedItems, setCompletedItems] = useState<Record<string, boolean>>(() => {
    if (typeof window !== 'undefined') {
      try {
        const stored = localStorage.getItem('reloka_settlement_checklist');
        if (stored) return JSON.parse(stored);
      } catch (e) {
        console.warn('Failed to load settlement checklist state:', e);
      }
    }
    return {};
  });

  // Hydrate checklist from Firestore if user logged in
  useEffect(() => {
    if (!user) return;
    async function loadCloudChecklist() {
      const cloudChecklist = await getSettlementChecklistFromFirestore(user!.uid);
      if (cloudChecklist && Object.keys(cloudChecklist).length > 0) {
        setCompletedItems(cloudChecklist);
      }
    }
    loadCloudChecklist();
  }, [user]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('reloka_settlement_checklist', JSON.stringify(completedItems));
      } catch (e) {
        console.warn('Failed to save settlement checklist state:', e);
      }
    }
    if (user) {
      saveSettlementChecklistToFirestore(user.uid, completedItems);
    }
  }, [completedItems, user]);

  const toggleCheck = (itemId: string, checkIndex: number) => {
    const key = `${itemId}_${checkIndex}`;
    setCompletedItems(prev => ({ ...prev, [key]: !prev[key] }));
  };

  // Expat Buddy Modal & Match Form State
  const [isBuddyModalOpen, setIsBuddyModalOpen] = useState(false);
  const [targetCityFilter, setTargetCityFilter] = useState<string>('ALL');
  const [selectedBuddy, setSelectedBuddy] = useState<ExpatBuddy | null>(null);
  const [customMatchMessage, setCustomMatchMessage] = useState('');
  const [isSubmittingMatch, setIsSubmittingMatch] = useState(false);
  const [matchSuccess, setMatchSuccess] = useState<{ buddyName: string; city: string } | null>(null);

  // Filter buddies by active country tab or city dropdown
  const filteredBuddies = SAMPLE_BUDDIES.filter(b => {
    if (selectedCountryFilter !== 'ALL' && b.countryCode !== selectedCountryFilter) return false;
    if (targetCityFilter !== 'ALL' && !b.city.toLowerCase().includes(targetCityFilter.toLowerCase())) return false;
    return true;
  });

  const handleSendBuddyRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedBuddy) return;

    setIsSubmittingMatch(true);

    if (user) {
      try {
        await dispatchBuddyRequestToFirestore(
          user.uid,
          user.email || 'anonymous-expat@reloka.com',
          { id: selectedBuddy.id, name: selectedBuddy.name, city: selectedBuddy.city },
          customMatchMessage
        );
      } catch (err) {
        console.error('Error saving buddy dispatch to Firestore:', err);
      }
    }

    setTimeout(() => {
      setIsSubmittingMatch(false);
      setMatchSuccess({
        buddyName: selectedBuddy.name,
        city: selectedBuddy.city
      });
    }, 600);
  };

  const handleResetMatchModal = () => {
    setSelectedBuddy(null);
    setCustomMatchMessage('');
    setMatchSuccess(null);
  };

  return (
    <div className="space-y-8 py-6">
      {/* Banner */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-lg bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 text-xs font-extrabold uppercase tracking-wider">
              <Home className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              <span>Post-Arrival Settlement Concierge</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              Arrival to Permanent Integration Roadmap
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium max-w-2xl leading-relaxed">
              Step-by-step guidance for pre-departure cross-border banking, housing lease registration, local tax number generation, and expat buddy matching.
            </p>
          </div>

          <div className="bg-slate-50 dark:bg-slate-800/80 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 text-xs text-slate-500 dark:text-slate-400">
            <p className="font-bold text-slate-900 dark:text-white mb-1 flex items-center space-x-1">
              <MapPin className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <span>Active Destination: {selectedCountryFilter === 'ALL' ? 'Global Pathways' : selectedCountryFilter}</span>
            </p>
            <p className="text-[11px] font-medium">Personalized relocation checklist active</p>
          </div>
        </div>
      </div>

      {/* Guide Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {guides.map((item) => {
          const getIcon = () => {
            if (item.category === 'BANKING') return Landmark;
            if (item.category === 'HOUSING') return Home;
            if (item.category === 'TAX_LEGAL') return Receipt;
            return Users;
          };
          const Icon = getIcon();

          return (
            <div key={item.id} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4 shadow-sm">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-2xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 flex items-center justify-center text-blue-600 dark:text-blue-400">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">{item.title}</h3>
                    <p className="text-xs text-blue-700 dark:text-blue-400 font-bold">{item.providerOrStep}</p>
                  </div>
                </div>

                <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                  {item.estimatedTime}
                </span>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-800/80 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700 font-medium">
                {item.description}
              </p>

              {/* Checklist */}
              <div className="space-y-2">
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500">Action Steps</p>
                {item.checklist.map((step, idx) => {
                  const isChecked = !!completedItems[`${item.id}_${idx}`];
                  return (
                    <button
                      key={idx}
                      onClick={() => toggleCheck(item.id, idx)}
                      className={`w-full text-left p-3 rounded-2xl text-xs flex items-start space-x-3 transition-all border font-medium cursor-pointer ${
                        isChecked
                          ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 line-through'
                          : 'bg-slate-50 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-600'
                      }`}
                    >
                      {isChecked ? (
                        <CheckSquare className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      ) : (
                        <Square className="w-4 h-4 text-slate-400 dark:text-slate-500 shrink-0 mt-0.5" />
                      )}
                      <span>{step}</span>
                    </button>
                  );
                })}
              </div>

              {/* Partner Links */}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                <span className="text-slate-400 dark:text-slate-500 text-[11px] font-medium">Integrated Partners:</span>
                <div className="flex items-center space-x-3">
                  {item.partnerLinks.map((link, idx) => (
                    <a
                      key={idx}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-bold flex items-center space-x-1"
                    >
                      <span>{link.name}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Community Buddy Match Banner */}
      <div className="bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-800 rounded-3xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-2xl bg-blue-600 text-white flex items-center justify-center shrink-0">
            <HeartHandshake className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-slate-900 dark:text-white text-sm">Join the Reloka Local Expat Buddy Network</h4>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5 font-medium">Connect with 1,200+ verified migrants in Munich, Toronto, London, and Luxembourg for housing tips & community.</p>
          </div>
        </div>

        <button
          onClick={() => {
            handleResetMatchModal();
            setIsBuddyModalOpen(true);
          }}
          className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 text-white font-extrabold text-xs uppercase tracking-wider shadow-sm transition-all shrink-0 cursor-pointer active:scale-95 flex items-center space-x-2"
        >
          <Users className="w-4 h-4" />
          <span>Request Expat Buddy Match</span>
        </button>
      </div>

      {/* EXPAT BUDDY MATCHING MODAL */}
      {isBuddyModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 max-w-2xl w-full space-y-6 shadow-2xl relative animate-in fade-in zoom-in-95 my-8">
            
            {/* Modal Header */}
            <div className="flex items-start justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-2xl bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
                  <HeartHandshake className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-black text-slate-900 dark:text-white">Expat Peer Buddy Matchmaking</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Connect directly with verified peer mentors in your destination city.</p>
                </div>
              </div>
              <button
                onClick={() => setIsBuddyModalOpen(false)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Success State */}
            {matchSuccess ? (
              <div className="py-8 text-center space-y-4">
                <div className="w-16 h-16 rounded-3xl bg-emerald-100 dark:bg-emerald-950/80 border-2 border-emerald-500 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto shadow-md">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-xl font-black text-slate-900 dark:text-white">Match Request Dispatched!</h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300 max-w-md mx-auto">
                    We have notified <span className="font-bold text-blue-600 dark:text-blue-400">{matchSuccess.buddyName}</span> in <span className="font-bold">{matchSuccess.city}</span>.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs text-left space-y-2 max-w-md mx-auto">
                  <p className="font-bold text-slate-900 dark:text-white flex items-center space-x-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-500" />
                    <span>Next Peer Onboarding Step</span>
                  </p>
                  <p className="text-slate-600 dark:text-slate-300">
                    You will receive an encrypted Telegram / WhatsApp peer invitation link via email within <span className="font-bold text-slate-900 dark:text-white">12-24 hours</span> once approved.
                  </p>
                </div>

                <button
                  onClick={() => setIsBuddyModalOpen(false)}
                  className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs uppercase tracking-wider transition-all shadow-sm cursor-pointer"
                >
                  Return to Concierge
                </button>
              </div>
            ) : (
              <>
                {/* Step 1: Buddy List Selection */}
                {!selectedBuddy ? (
                  <div className="space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50 dark:bg-slate-800/50 p-3 rounded-2xl border border-slate-200 dark:border-slate-700">
                      <span className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center space-x-1.5">
                        <MapPin className="w-3.5 h-3.5 text-blue-600" />
                        <span>Filter Destination City:</span>
                      </span>

                      <select
                        value={targetCityFilter}
                        onChange={(e) => setTargetCityFilter(e.target.value)}
                        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-bold rounded-xl px-3 py-1.5 focus:outline-none cursor-pointer text-slate-900 dark:text-white"
                      >
                        <option value="ALL">All Destinations</option>
                        <option value="Toronto">🇨🇦 Toronto, ON</option>
                        <option value="Munich">🇩🇪 Munich, Bavaria</option>
                        <option value="London">🇬🇧 London, UK</option>
                        <option value="Luxembourg">🇱🇺 Luxembourg City</option>
                      </select>
                    </div>

                    <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
                      {filteredBuddies.length === 0 ? (
                        <div className="text-center py-8 text-xs text-slate-500">
                          No mentors currently available in this specific filter. Try choosing "All Destinations".
                        </div>
                      ) : (
                        filteredBuddies.map(buddy => (
                          <div
                            key={buddy.id}
                            className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-blue-500 dark:hover:border-blue-500 bg-white dark:bg-slate-800/80 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm"
                          >
                            <div className="flex items-start space-x-3">
                              <div className={`w-11 h-11 rounded-2xl ${buddy.avatarBg} text-white font-black text-sm flex items-center justify-center shrink-0 shadow-sm`}>
                                {buddy.name.split(' ').map(n => n[0]).join('')}
                              </div>

                              <div className="space-y-1">
                                <div className="flex items-center space-x-2">
                                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">{buddy.name}</h4>
                                  {buddy.verified && (
                                    <span className="inline-flex items-center space-x-0.5 px-2 py-0.2 rounded bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-[10px] font-bold border border-emerald-200 dark:border-emerald-800">
                                      <ShieldCheck className="w-3 h-3 text-emerald-600" />
                                      <span>Verified Expat</span>
                                    </span>
                                  )}
                                </div>

                                <p className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                                  {buddy.profession} @ {buddy.company}
                                </p>

                                <p className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center space-x-2">
                                  <span>📍 {buddy.city} ({buddy.yearsInCity} yrs)</span>
                                  <span>•</span>
                                  <span>Origin: {buddy.originCountry}</span>
                                </p>

                                <div className="flex flex-wrap gap-1.5 pt-1">
                                  {buddy.helpAreas.map((area, aIdx) => (
                                    <span key={aIdx} className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
                                      {area}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            </div>

                            <button
                              onClick={() => setSelectedBuddy(buddy)}
                              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shrink-0 transition-all cursor-pointer shadow-sm active:scale-95 self-end sm:self-center"
                            >
                              Request Intro
                            </button>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                ) : (
                  /* Step 2: Connection Note Form */
                  <form onSubmit={handleSendBuddyRequest} className="space-y-5">
                    <div className="p-4 rounded-2xl bg-blue-50/60 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className={`w-10 h-10 rounded-2xl ${selectedBuddy.avatarBg} text-white font-extrabold text-xs flex items-center justify-center`}>
                          {selectedBuddy.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-slate-900 dark:text-white">Connecting with {selectedBuddy.name}</h4>
                          <p className="text-xs text-blue-700 dark:text-blue-300 font-medium">{selectedBuddy.city} • {selectedBuddy.profession}</p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedBuddy(null)}
                        className="text-xs font-bold text-slate-500 hover:text-slate-800 dark:hover:text-white underline cursor-pointer"
                      >
                        Change Buddy
                      </button>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-900 dark:text-slate-200 block">
                        Introduce Yourself & State Your Arrival Timeline:
                      </label>
                      <textarea
                        required
                        rows={4}
                        value={customMatchMessage}
                        onChange={(e) => setCustomMatchMessage(e.target.value)}
                        placeholder={`Hi ${selectedBuddy.name}, I am planning my relocation to ${selectedBuddy.city} in a few months. I would love some peer advice on housing and neighborhood selection...`}
                        className="w-full p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                      />
                    </div>

                    <div className="flex items-center justify-end space-x-3 pt-2">
                      <button
                        type="button"
                        onClick={() => setSelectedBuddy(null)}
                        className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs font-bold hover:bg-slate-50 cursor-pointer"
                      >
                        Back
                      </button>

                      <button
                        type="submit"
                        disabled={isSubmittingMatch || !customMatchMessage.trim()}
                        className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold uppercase tracking-wider flex items-center space-x-2 transition-all cursor-pointer shadow-sm disabled:opacity-50"
                      >
                        {isSubmittingMatch ? (
                          <span>Sending Request...</span>
                        ) : (
                          <>
                            <Send className="w-3.5 h-3.5" />
                            <span>Dispatch Peer Request</span>
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </>
            )}

          </div>
        </div>
      )}
    </div>
  );
};
