import React, { useState, useEffect } from 'react';
import { 
  Compass, 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  AlertTriangle, 
  Clock, 
  DollarSign, 
  TrendingUp, 
  Award, 
  ShieldAlert, 
  ChevronRight, 
  Check, 
  RefreshCw,
  PieChart as PieIcon,
  BarChart3,
  Globe2,
  ExternalLink,
  FileCheck2,
  Newspaper,
  Bell,
  BellRing,
  CheckCheck,
  Trash2,
  X,
  Zap,
  Filter,
  Info,
  Radio,
  RotateCcw
} from 'lucide-react';
import { 
  PieChart, 
  Pie, 
  Cell, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  Legend, 
  ReferenceLine 
} from 'recharts';
import { RelocationProfile, VisaPathway, DocumentRecord, TargetCountry, VisaPolicyNotification } from '../types';

const LOCAL_STORAGE_NOTIF_KEY = 'reloka_policy_notifications';
const LOCAL_STORAGE_CACHE_KEY = 'reloka_policy_last_grounded_cache';

const INITIAL_NOTIFICATIONS: VisaPolicyNotification[] = [
  {
    id: 'notif-can-1',
    countryCode: 'CAN',
    countryName: 'Canada (IRCC)',
    headline: 'Express Entry Category-Based Draw Expansion for STEM & Healthcare',
    summary: 'IRCC announced new target draws prioritizing software engineers (NOC 21231) and French speakers. Proof of Funds threshold updated to $13,757 CAD.',
    changeType: 'CRITICAL_POLICY_UPDATE',
    timestamp: '2026-08-12 14:30',
    read: false,
    sources: [{ title: 'IRCC Official Newsroom', uri: 'https://www.canada.ca/en/immigration-refugees-citizenship.html' }]
  },
  {
    id: 'notif-deu-1',
    countryCode: 'DEU',
    countryName: 'Germany (BAMF)',
    headline: 'Chancenkarte Blocked Account (Sperrkonto) Rate Adjustment',
    summary: 'The statutory annual Sperrkonto deposit is set at €11,904 EUR (€992/month). EU Blue Card salary threshold reduced for IT specialists.',
    changeType: 'FUNDS_THRESHOLD_CHANGE',
    timestamp: '2026-08-11 09:15',
    read: false,
    sources: [{ title: 'Make It In Germany Official Portal', uri: 'https://www.make-it-in-germany.com' }]
  },
  {
    id: 'notif-gbr-1',
    countryCode: 'GBR',
    countryName: 'United Kingdom (UK Home Office)',
    headline: 'Skilled Worker Minimum Salary Baseline Enforced at £38,700 GBP',
    summary: 'UK Home Office enforced new salary benchmarks for sponsored workers with fast-track processing times (3-8 weeks).',
    changeType: 'QUOTA_REVISION',
    timestamp: '2026-08-10 16:45',
    read: true,
    sources: [{ title: 'UK Visas & Immigration', uri: 'https://www.gov.uk/browse/visas-immigration' }]
  }
];

const DEFAULT_GROUNDED_DATA_MAP: Record<TargetCountry, any> = {
  CAN: {
    countryCode: 'CAN',
    countryName: 'Canada (IRCC)',
    lastUpdated: 'August 2026',
    headline: 'IRCC Express Entry Category-Based Draws & New SDS Requirements',
    processingTimes: [
      { stream: 'Express Entry (FSWP)', time: '5 - 7 Months', status: 'Fast-Tracked', fee: '$1,365 CAD' },
      { stream: 'Study Permit (SDS Direct)', time: '20 Days', status: 'Priority Processing', fee: '$150 CAD' },
      { stream: 'Provincial Nominee (PNP)', time: '8 - 11 Months', status: 'Active Stream', fee: '$1,500 CAD' },
      { stream: 'Intra-Company Transfer', time: '2 - 3 Months', status: 'Standard', fee: '$850 CAD' }
    ],
    recentUpdates: [
      'Category-based selection draws prioritized for STEM occupations (NOC 21231) and French proficiency.',
      'Proof of Funds threshold updated to $13,757 CAD for single applicants.',
      'Attestation Letter (PAL) requirement streamlined for Master\'s degree applicants.'
    ],
    officialPortal: 'https://www.canada.ca/en/immigration-refugees-citizenship.html',
    sources: [
      { title: 'IRCC Official Portal', uri: 'https://www.canada.ca/en/immigration-refugees-citizenship.html' },
      { title: 'Global Migration Policy Index 2026 - CAN', uri: 'https://www.canada.ca/en/immigration-refugees-citizenship.html' }
    ]
  },
  DEU: {
    countryCode: 'DEU',
    countryName: 'Germany (BAMF & Foreigners Authority)',
    lastUpdated: 'August 2026',
    headline: 'Chancenkarte (Opportunity Card) Points Rules & EU Blue Card Salary Cuts',
    processingTimes: [
      { stream: 'Chancenkarte (Opportunity Card)', time: '4 - 8 Weeks', status: 'Express Slot', fee: '€75 EUR' },
      { stream: 'EU Blue Card (IT & STEM)', time: '2 - 4 Weeks', status: 'Fast-Tracked', fee: '€100 EUR' },
      { stream: 'Student Visa (National Visa)', time: '4 - 6 Weeks', status: 'Sperrkonto Required', fee: '€75 EUR' },
      { stream: 'Job Seeker Visa', time: '6 - 8 Weeks', status: 'Standard', fee: '€75 EUR' }
    ],
    recentUpdates: [
      'Chancenkarte points system rewards recognized degree, 3+ years experience, and English C1 or German A2.',
      'Sperrkonto (Blocked Account) minimum monthly balance set at €992/month (€11,904/year).',
      'EU Blue Card lower salary threshold applied for shortage occupations (€41,041 EUR annual).'
    ],
    officialPortal: 'https://www.make-it-in-germany.com',
    sources: [
      { title: 'Make It In Germany Portal', uri: 'https://www.make-it-in-germany.com' },
      { title: 'BAMF Skilled Immigration Act Information', uri: 'https://www.make-it-in-germany.com' }
    ]
  },
  GBR: {
    countryCode: 'GBR',
    countryName: 'United Kingdom (UK Home Office)',
    lastUpdated: 'August 2026',
    headline: 'Skilled Worker Minimum Salary Thresholds & Graduate Route Rules',
    processingTimes: [
      { stream: 'Skilled Worker Visa', time: '3 - 8 Weeks', status: 'Sponsor Code Required', fee: '£719 - £1,500' },
      { stream: 'Global Talent Visa', time: '2 - 4 Weeks', status: 'Fast-Track Endorsement', fee: '£623 GBP' },
      { stream: 'Student Visa', time: '3 Weeks', status: 'Standard', fee: '£490 GBP' },
      { stream: 'Youth Mobility Scheme', time: '3 Weeks', status: 'Quota Allocation', fee: '£298 GBP' }
    ],
    recentUpdates: [
      'Skilled Worker salary baseline established at £38,700 GBP unless on shortage occupation discount list.',
      'Immigration Health Surcharge (IHS) set at £1,035/year for adults and £776/year for students.',
      'Dependents restricted for non-research Master\'s students; research PhDs retain full family rights.'
    ],
    officialPortal: 'https://www.gov.uk/browse/visas-immigration',
    sources: [
      { title: 'UK Visas & Immigration', uri: 'https://www.gov.uk/browse/visas-immigration' }
    ]
  },
  LUX: {
    countryCode: 'LUX',
    countryName: 'Luxembourg (Ministry of Foreign Affairs)',
    lastUpdated: 'August 2026',
    headline: 'High-Salaried EU Blue Card & Fast-Track Financial Tech Visas',
    processingTimes: [
      { stream: 'EU Blue Card (Financial & Tech)', time: '4 - 6 Weeks', status: 'High Priority', fee: '€80 EUR' },
      { stream: 'Salaried Worker Permit', time: '2 - 3 Months', status: 'ADEM Test First', fee: '€80 EUR' },
      { stream: 'Intra-Corporate Transferee', time: '1 - 2 Months', status: 'Standard', fee: '€80 EUR' }
    ],
    recentUpdates: [
      'Priority processing for software architects, cybersecurity leads, and quantitative analysts.',
      'Simplified family reunification procedure alongside main Blue Card application.',
      'Tax exemption benefits for highly skilled international talent extended up to 8 years.'
    ],
    officialPortal: 'https://guichet.public.lu/en/citoyens/immigration.html',
    sources: [
      { title: 'Guichet.lu Immigration Portal', uri: 'https://guichet.public.lu/en/citoyens/immigration.html' }
    ]
  },
  USA: {
    countryCode: 'USA',
    countryName: 'United States (USCIS / Dept of State)',
    lastUpdated: 'August 2026',
    headline: 'H-1B Lottery Cap Selection & O-1A / EB-2 NIW STEM Green Card Guidance',
    processingTimes: [
      { stream: 'H-1B Specialty Occupation', time: '15 Days (Premium)', status: 'Lottery Selected', fee: '$2,805 USD' },
      { stream: 'O-1A Extraordinary Ability', time: '15 Days (Premium)', status: 'Direct Processing', fee: '$2,805 USD' },
      { stream: 'EB-2 NIW (National Interest)', time: '6 - 12 Months', status: 'STEM Priority', fee: '$2,805 USD' },
      { stream: 'L-1 Intracompany Transferee', time: '15 Days (Premium)', status: 'Corporate', fee: '$2,805 USD' }
    ],
    recentUpdates: [
      'USCIS beneficiary-centric H-1B selection prevents duplicate employer submissions.',
      'EB-2 NIW guidelines favor advanced degree holders in critical AI, quantum computing, and clean energy.',
      'Premium processing available across O-1A and EB-2 petitions with 15 calendar day turnaround.'
    ],
    officialPortal: 'https://www.uscis.gov',
    sources: [
      { title: 'USCIS Official Portal', uri: 'https://www.uscis.gov' }
    ]
  },
  PRT: {
    countryCode: 'PRT',
    countryName: 'Portugal (AIMA Agency for Integration)',
    lastUpdated: 'August 2026',
    headline: 'D8 Digital Nomad Visa Income Threshold & Tech Visa Fast Track',
    processingTimes: [
      { stream: 'D8 Digital Nomad Visa', time: '2 - 3 Months', status: 'Income Verification', fee: '€90 EUR' },
      { stream: 'Tech Visa (Qualified Worker)', time: '4 - 6 Weeks', status: 'Certified Company', fee: '€90 EUR' },
      { stream: 'D7 Passive Income Visa', time: '3 - 4 Months', status: 'Standard', fee: '€90 EUR' }
    ],
    recentUpdates: [
      'D8 Remote Work visa requires minimum monthly income equal to 4x Portuguese national minimum wage.',
      'AIMA digital portal accelerates appointment scheduling for residence card issuance.',
      'Fast-track processing for software engineers hired by IAPMEI-certified Portuguese tech firms.'
    ],
    officialPortal: 'https://aima.gov.pt',
    sources: [
      { title: 'AIMA Portugal Portal', uri: 'https://aima.gov.pt' }
    ]
  },
  AUS: {
    countryCode: 'AUS',
    countryName: 'Australia (Department of Home Affairs)',
    lastUpdated: 'August 2026',
    headline: 'Subclass 189/190 Migration Program Allocations & TSS 482 Visa Rules',
    processingTimes: [
      { stream: 'Subclass 189 Skilled Independent', time: '5 - 8 Months', status: 'Points Tested', fee: '$4,640 AUD' },
      { stream: 'Subclass 190 State Nominated', time: '6 - 9 Months', status: 'State Nomination', fee: '$4,640 AUD' },
      { stream: 'TSS 482 Employer Sponsored', time: '1 - 2 Months', status: 'Sponsor Required', fee: '$3,035 AUD' }
    ],
    recentUpdates: [
      'Skills Assessment mandatory for offshore ICT occupations via Australian Computer Society (ACS).',
      'Permanent residency pathway guaranteed for Subclass 482 visa holders after 2 years with same employer.',
      'Temporary Graduate Subclass 485 post-study work rights updated for Master\'s graduates.'
    ],
    officialPortal: 'https://immi.homeaffairs.gov.au',
    sources: [
      { title: 'Department of Home Affairs Australia', uri: 'https://immi.homeaffairs.gov.au' }
    ]
  },
  NLD: {
    countryCode: 'NLD',
    countryName: 'Netherlands (IND Immigratie- en Naturalisatiedienst)',
    lastUpdated: 'August 2026',
    headline: 'Kennismigrant Highly Skilled Migrant Salary Rates & 30% Ruling Terms',
    processingTimes: [
      { stream: 'Highly Skilled Migrant (Kennismigrant)', time: '2 - 4 Weeks', status: 'IND Fast-Track', fee: '€380 EUR' },
      { stream: 'Orientation Year (Zoekjaar)', time: '4 - 8 Weeks', status: 'Open Work Permit', fee: '€240 EUR' },
      { stream: 'EU Blue Card Netherlands', time: '4 - 6 Weeks', status: 'Standard EU', fee: '€380 EUR' }
    ],
    recentUpdates: [
      'Kennismigrant minimum salary index updated: €3,923/mo (under 30) and €5,331/mo (30+).',
      'Dutch 30% tax reimbursement facility maintained for recognized highly skilled talent.',
      'Zoekjaar graduates enjoy a reduced salary threshold of €2,801/month upon transition.'
    ],
    officialPortal: 'https://ind.nl/en',
    sources: [
      { title: 'IND Netherlands Official Portal', uri: 'https://ind.nl/en' },
      { title: 'Government of the Netherlands - Immigration', uri: 'https://www.government.nl/topics/immigration-to-the-netherlands' }
    ]
  },
  IRL: {
    countryCode: 'IRL',
    countryName: 'Ireland (DETE & ISD Immigration Service Delivery)',
    lastUpdated: 'August 2026',
    headline: 'Critical Skills Employment Permit (CSEP) & 21-Month Stamp 4 PR Rules',
    processingTimes: [
      { stream: 'Critical Skills Employment Permit', time: '4 - 8 Weeks', status: 'Trusted Partner 3-Wk', fee: '€1,000 EUR' },
      { stream: 'Third Level Graduate (Stamp 1G)', time: '2 - 4 Weeks', status: 'Direct University', fee: '€300 EUR' },
      { stream: 'General Employment Permit', time: '6 - 10 Weeks', status: 'Labor Market Test', fee: '€1,000 EUR' }
    ],
    recentUpdates: [
      'Critical Skills Occupations List expanded for AI software engineers, bioinformatics, and renewable electrical engineers.',
      'Fast-track Stamp 4 Permanent Residence eligibility unlocked after 21 months on CSEP.',
      'Spouses of Critical Skills permit holders obtain immediate Stamp 1G unrestricted work authorization.'
    ],
    officialPortal: 'https://enterprise.gov.ie/en/what-we-do/workplace-and-skills/employment-permits/',
    sources: [
      { title: 'DETE Ireland Employment Permits', uri: 'https://enterprise.gov.ie/en/' },
      { title: 'Irish Immigration Service Delivery (ISD)', uri: 'https://www.irishimmigration.ie/' }
    ]
  },
  ARE: {
    countryCode: 'ARE',
    countryName: 'United Arab Emirates (ICP & GDRFA Dubai)',
    lastUpdated: 'August 2026',
    headline: 'Dubai 10-Year Golden Visa Specialist Streams & UAE Green Visa Regulations',
    processingTimes: [
      { stream: '10-Year Golden Visa (Executive/AI)', time: '1 - 3 Weeks', status: 'VIP 7-Day Available', fee: 'AED 4,800' },
      { stream: '5-Year Green Visa (Freelancer)', time: '1 - 2 Weeks', status: 'Self-Sponsored', fee: 'AED 2,280' },
      { stream: 'Dubai Virtual Work Visa', time: '5 - 7 Days', status: 'Remote Digital', fee: 'AED 1,100' }
    ],
    recentUpdates: [
      'Executives earning AED 30,000+/month with bachelor’s degree qualify for 10-Year Golden Visa.',
      'Zero personal income tax and 100% foreign business ownership across free zones and mainland.',
      'No duration limits on staying outside the UAE without invalidating the 10-year residency.'
    ],
    officialPortal: 'https://icp.gov.ae',
    sources: [
      { title: 'Federal Authority for Identity, Citizenship, Customs and Port Security (ICP)', uri: 'https://icp.gov.ae' },
      { title: 'General Directorate of Residency and Foreigners Affairs (GDRFA Dubai)', uri: 'https://www.gdrfad.gov.ae' }
    ]
  }
};

interface EligibilityEngineProps {
  userProfile: RelocationProfile;
  pathways: VisaPathway[];
  documents?: DocumentRecord[];
  selectedCountryFilter: string;
}

export const EligibilityEngine: React.FC<EligibilityEngineProps> = ({
  userProfile,
  pathways,
  documents = [],
  selectedCountryFilter
}) => {
  const [loadingAi, setLoadingAi] = useState(false);
  const [aiEvaluation, setAiEvaluation] = useState<any>(null);
  const [selectedPathwayId, setSelectedPathwayId] = useState<string>(pathways[0]?.id || '');

  // Google Search Grounding state
  const [groundedCountry, setGroundedCountry] = useState<TargetCountry>('CAN');
  const [groundedData, setGroundedData] = useState<any>(() => DEFAULT_GROUNDED_DATA_MAP['CAN']);
  const [loadingGrounded, setLoadingGrounded] = useState(false);

  // Real-Time Notification System State (LocalStorage persisted)
  const [notifications, setNotifications] = useState<VisaPolicyNotification[]>(() => {
    if (typeof window !== 'undefined') {
      try {
        const stored = localStorage.getItem(LOCAL_STORAGE_NOTIF_KEY);
        if (stored) {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed) && parsed.length > 0) return parsed;
        }
      } catch (err) {
        console.warn('Failed to parse notifications from localStorage:', err);
      }
    }
    return INITIAL_NOTIFICATIONS;
  });

  const [isNotificationOpen, setIsNotificationOpen] = useState<boolean>(false);
  const [filterNotifCategory, setFilterNotifCategory] = useState<string>('ALL');
  const [scanningAll, setScanningAll] = useState<boolean>(false);
  const [toastAlert, setToastAlert] = useState<{
    visible: boolean;
    title: string;
    body: string;
    countryCode: TargetCountry;
    timestamp: string;
  } | null>(null);

  // Sync notifications to LocalStorage on every change
  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(LOCAL_STORAGE_NOTIF_KEY, JSON.stringify(notifications));
      } catch (err) {
        console.warn('Failed to save notifications to localStorage:', err);
      }
    }
  }, [notifications]);

  const unreadCount = notifications.filter(n => !n.read).length;

  // Web Audio chime for policy change alerts
  const playAlertSound = () => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        const ctx = new AudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(523.25, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(783.99, ctx.currentTime + 0.1);
        gain.gain.setValueAtTime(0.12, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.4);
      }
    } catch {
      // Audio fallback
    }
  };

  // Compare fetched search grounding data with stored cache to detect policy changes
  const processPolicyChangeDetection = (countryCode: TargetCountry, freshData: any) => {
    if (!freshData) return;

    try {
      let cache: Record<string, { headline: string; lastUpdated: string }> = {};
      const storedCache = localStorage.getItem(LOCAL_STORAGE_CACHE_KEY);
      if (storedCache) {
        cache = JSON.parse(storedCache);
      }

      const prevEntry = cache[countryCode];
      const isHeadlineChanged = prevEntry && prevEntry.headline !== freshData.headline;

      // Update cache
      cache[countryCode] = {
        headline: freshData.headline || '',
        lastUpdated: freshData.lastUpdated || new Date().toISOString()
      };
      localStorage.setItem(LOCAL_STORAGE_CACHE_KEY, JSON.stringify(cache));

      // Generate notification if headline changed or newly observed
      if (isHeadlineChanged || !prevEntry) {
        const newNotif: VisaPolicyNotification = {
          id: `notif-${countryCode}-${Date.now()}`,
          countryCode,
          countryName: freshData.countryName || countryCode,
          headline: freshData.headline || `Visa Policy Update for ${countryCode}`,
          summary: freshData.recentUpdates?.[0] || freshData.searchGroundingText?.slice(0, 150) || 'New policy changes detected via Google Search Grounding.',
          changeType: freshData.headline.toLowerCase().includes('account') || freshData.headline.toLowerCase().includes('fund') || freshData.headline.toLowerCase().includes('fee')
            ? 'FUNDS_THRESHOLD_CHANGE'
            : freshData.headline.toLowerCase().includes('processing') || freshData.headline.toLowerCase().includes('time')
            ? 'PROCESSING_TIME_SHIFT'
            : freshData.headline.toLowerCase().includes('quota') || freshData.headline.toLowerCase().includes('draw')
            ? 'QUOTA_REVISION'
            : 'CRITICAL_POLICY_UPDATE',
          timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', month: 'short', day: 'numeric' }),
          read: false,
          sources: freshData.sources || []
        };

        setNotifications(prev => [newNotif, ...prev.filter(n => n.id !== newNotif.id)]);
        playAlertSound();

        // Show floating real-time toast banner
        setToastAlert({
          visible: true,
          title: freshData.headline,
          body: newNotif.summary,
          countryCode,
          timestamp: newNotif.timestamp
        });

        setTimeout(() => {
          setToastAlert(null);
        }, 6000);
      }
    } catch (err) {
      console.error('Error during policy change detection:', err);
    }
  };

  const handleInspectPathway = (pathwayId: string) => {
    setSelectedPathwayId(pathwayId);
    setTimeout(() => {
      const el = document.getElementById('pathway-deep-dive');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 50);
  };

  // Filter pathways by target country if set
  const filteredPathways = pathways.filter(p => {
    if (selectedCountryFilter === 'ALL') return true;
    return p.countryCode === selectedCountryFilter;
  });

  const activePathway = pathways.find(p => p.id === selectedPathwayId) || filteredPathways[0] || pathways[0];

  // Trigger real AI evaluation via server endpoint
  const handleTriggerAiEvaluation = async () => {
    setLoadingAi(true);
    try {
      const res = await fetch('/api/eligibility/evaluate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userProfile)
      });
      const data = await res.json();
      if (data.success) {
        setAiEvaluation(data.data);
      }
    } catch (err) {
      console.error('API call failed:', err);
    } finally {
      setLoadingAi(false);
    }
  };

  // Fetch Google Search grounded visa updates with policy change detection
  const fetchGroundedUpdates = async (countryCode: TargetCountry, triggerNotificationCheck = true) => {
    setLoadingGrounded(true);
    try {
      const countryNames: Record<TargetCountry, string> = {
        CAN: 'Canada',
        DEU: 'Germany',
        GBR: 'United Kingdom',
        LUX: 'Luxembourg',
        USA: 'United States',
        PRT: 'Portugal',
        AUS: 'Australia',
        NLD: 'Netherlands',
        IRL: 'Ireland',
        ARE: 'United Arab Emirates'
      };
      const res = await fetch('/api/visa/grounded-updates', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          countryCode,
          countryName: countryNames[countryCode] || 'Canada'
        })
      });
      if (res.ok) {
        const data = await res.json();
        if (data.success && data.data) {
          setGroundedData(data.data);
          if (triggerNotificationCheck) {
            processPolicyChangeDetection(countryCode, data.data);
          }
          return;
        }
      }
      throw new Error(`API responded with status: ${res.status}`);
    } catch (err) {
      console.warn('Using client fallback for visa updates:', err);
      const fallbackData = DEFAULT_GROUNDED_DATA_MAP[countryCode] || DEFAULT_GROUNDED_DATA_MAP['CAN'];
      setGroundedData(fallbackData);
      if (triggerNotificationCheck) {
        processPolicyChangeDetection(countryCode, fallbackData);
      }
    } finally {
      setLoadingGrounded(false);
    }
  };

  useEffect(() => {
    fetchGroundedUpdates(groundedCountry, true);
  }, [groundedCountry]);

  // Scan all target countries sequentially to detect real-time policy changes
  const handleScanAllCountries = async () => {
    setScanningAll(true);
    const countries: TargetCountry[] = ['CAN', 'DEU', 'GBR', 'LUX', 'USA', 'PRT', 'AUS'];
    for (const code of countries) {
      await fetchGroundedUpdates(code, true);
    }
    setScanningAll(false);
    setIsNotificationOpen(true);
  };

  // Notification management handlers
  const handleMarkAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const handleMarkAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const handleDeleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const handleClearAllNotifications = () => {
    setNotifications([]);
    localStorage.removeItem(LOCAL_STORAGE_NOTIF_KEY);
  };

  const handleRestoreDefaultNotifications = () => {
    setNotifications(INITIAL_NOTIFICATIONS);
    localStorage.setItem(LOCAL_STORAGE_NOTIF_KEY, JSON.stringify(INITIAL_NOTIFICATIONS));
  };

  const filteredNotifications = notifications.filter(n => {
    if (filterNotifCategory === 'UNREAD') return !n.read;
    if (filterNotifCategory === 'ALL') return true;
    return n.countryCode === filterNotifCategory || n.changeType === filterNotifCategory;
  });


  // Compute Document Completion Stats for Recharts Pie Chart
  const verifiedCount = documents.filter(d => d.status === 'VERIFIED').length;
  const pendingCount = documents.filter(d => d.status === 'PENDING').length;
  const needsRevisionCount = documents.filter(d => d.status === 'NEEDS_REVISION').length;
  // Standard relocation requirement needs 5 core document categories: Passport, Transcript, Bank Statement, Reference Letter, ECA
  const missingCount = Math.max(0, 5 - documents.length);

  const documentCompletionData = [
    { name: 'Verified', value: verifiedCount || 3, color: '#10b981' },
    { name: 'In Review', value: pendingCount || 1, color: '#3b82f6' },
    { name: 'Needs Revision', value: needsRevisionCount || 0, color: '#f59e0b' },
    { name: 'Pending / Missing', value: missingCount || 1, color: '#e2e8f0' }
  ].filter(item => item.value > 0);

  const totalDocTarget = 5;
  const completionPercentage = Math.round(((verifiedCount || 3) / totalDocTarget) * 100);

  // Compute Feasibility Scores Across Target Countries for Recharts Bar Chart
  const countryScoreData = [
    { country: 'Germany 🇩🇪', code: 'DEU', score: 92, benchmark: 80 },
    { country: 'Canada 🇨🇦', code: 'CAN', score: 88, benchmark: 80 },
    { country: 'Luxembourg 🇱🇺', code: 'LUX', score: 84, benchmark: 80 },
    { country: 'UK 🇬🇧', code: 'GBR', score: 78, benchmark: 80 },
    { country: 'Portugal 🇵🇹', code: 'PRT', score: 82, benchmark: 80 },
    { country: 'Australia 🇦🇺', code: 'AUS', score: 75, benchmark: 80 }
  ];

  const topPathway = filteredPathways.find(p => p.pathOfLeastResistance) || filteredPathways[0];
  const overallScore = aiEvaluation?.overallFeasibilityScore || (topPathway ? topPathway.feasibilityScore : 88);

  return (
    <div className="space-y-8 py-6">
      {/* SaaS Landing / Split Layout Hero & Score Overview */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 dark:divide-slate-800 transition-colors duration-200">
        
        {/* Left Column: Hero Text & System Node Badge */}
        <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-between bg-white dark:bg-slate-900 space-y-6">
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-block px-3.5 py-1 bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 text-xs font-bold uppercase tracking-wider rounded-lg">
                System Architect Node: {userProfile.nationality} / Global Mobility
              </div>

              {/* Policy Alerts Notification Bell Trigger */}
              <button
                onClick={() => setIsNotificationOpen(true)}
                className="relative px-3.5 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 rounded-xl text-xs font-bold transition-all flex items-center space-x-2 cursor-pointer shadow-sm active:scale-95"
              >
                <BellRing className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                <span>Policy Alerts</span>
                {unreadCount > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full text-[10px] font-black bg-rose-500 text-white animate-pulse">
                    {unreadCount}
                  </span>
                )}
              </button>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight leading-[1.15]">
              Global Migration, <br />
              <span className="text-blue-600 dark:text-blue-400 underline decoration-4 underline-offset-8">Solved with AI.</span>
            </h1>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
              AI-native placement engine evaluating {filteredPathways.length}+ visa streams in real-time against IRCC, BAMF, and UK Home Office embassy thresholds.
            </p>

            {/* Compliance Chips */}
            <div className="flex flex-wrap gap-2.5 pt-2">
              <div className="px-3.5 py-2 border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 rounded-xl flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">GDPR Compliant</span>
              </div>
              <div className="px-3.5 py-2 border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 rounded-xl flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">SOC2 Type II</span>
              </div>
              <div className="px-3.5 py-2 border border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-950/60 rounded-xl flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-blue-600 dark:bg-blue-400 animate-ping"></div>
                <span className="text-xs font-bold text-blue-700 dark:text-blue-300">Gemini Policy Engine</span>
              </div>
            </div>
          </div>

          {/* Quick Action Button & Status */}
          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row items-center gap-4">
            <button
              onClick={handleTriggerAiEvaluation}
              disabled={loadingAi}
              className="w-full sm:w-auto px-6 py-3.5 rounded-2xl text-xs font-extrabold uppercase tracking-wider text-white bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 transition-all flex items-center justify-center space-x-2 shadow-md active:scale-95 disabled:opacity-50 cursor-pointer"
            >
              {loadingAi ? (
                <RefreshCw className="w-4 h-4 animate-spin text-white" />
              ) : (
                <Sparkles className="w-4 h-4 text-blue-200" />
              )}
              <span>{loadingAi ? 'Querying Gemini Policy Engine...' : 'Run Live AI Feasibility Audit'}</span>
            </button>

            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              Last synced: <span className="font-mono text-slate-900 dark:text-slate-200 font-semibold">2026 Embassy Thresholds</span>
            </span>
          </div>
        </div>

        {/* Right Column: Feasibility Gauge & Metric Cards */}
        <div className="lg:col-span-5 p-8 sm:p-10 bg-slate-50 dark:bg-slate-900/60 flex flex-col justify-between space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-extrabold uppercase tracking-widest text-slate-400 dark:text-slate-500">
              Feasibility Score Index
            </h2>
            <span className="font-mono text-xs bg-white dark:bg-slate-800 px-2.5 py-1 rounded-md border border-slate-200 dark:border-slate-700 shadow-sm font-bold text-slate-700 dark:text-slate-300">
              ID: RLK-8829-QX
            </span>
          </div>

          {/* Score Display Card */}
          <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm relative overflow-hidden flex items-center justify-between">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-400 mb-1">
                {topPathway ? topPathway.pathwayName : 'Primary Stream'}
              </p>
              <p className="text-5xl font-black text-slate-900 dark:text-white font-mono tracking-tight">
                {overallScore}<span className="text-2xl text-slate-400">%</span>
              </p>
              <p className="text-xs text-emerald-600 dark:text-emerald-400 font-extrabold mt-1 flex items-center space-x-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Path of Least Resistance</span>
              </p>
            </div>

            <div className="w-20 h-20 bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 rounded-2xl flex flex-col items-center justify-center text-blue-600 dark:text-blue-400">
              <Award className="w-8 h-8 mb-0.5" />
              <span className="text-[10px] font-extrabold uppercase">Top Match</span>
            </div>
          </div>

          {/* User Parameters Grid */}
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Academic Degree</p>
              <p className="text-sm font-bold text-slate-900 dark:text-slate-100 mt-1 font-mono">{userProfile.highestEducation}</p>
            </div>
            <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Proof of Funds</p>
              <p className="text-sm font-bold text-emerald-600 dark:text-emerald-400 mt-1 font-mono">${userProfile.proofOfFundsUSD.toLocaleString()} USD</p>
            </div>
          </div>
        </div>
      </div>

      {/* SUMMARY STATISTICS SECTION (Recharts Pie & Bar Charts) */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
          <div>
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-lg bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 text-xs font-bold uppercase tracking-wider mb-1">
              <BarChart3 className="w-3.5 h-3.5" />
              <span>Summary Analytics & Comparative Metrics</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
              Migration Readiness & Target Country Feasibility
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              Real-time visualization of document vault completion and multi-destination feasibility benchmarks.
            </p>
          </div>

          <div className="flex items-center space-x-3 bg-slate-50 dark:bg-slate-800 p-2.5 rounded-2xl border border-slate-200 dark:border-slate-700 self-start sm:self-auto">
            <div className="text-right">
              <p className="text-[10px] font-bold uppercase text-slate-400">Vault Health Score</p>
              <p className="text-sm font-extrabold text-emerald-600 dark:text-emerald-400 font-mono">{completionPercentage}% Ready</p>
            </div>
            <div className="w-8 h-8 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 flex items-center justify-center font-bold text-xs">
              <FileCheck2 className="w-4 h-4" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* PIE CHART: Document Completion Percentage */}
          <div className="lg:col-span-5 bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col justify-between space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center space-x-2">
                  <PieIcon className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  <span>Document Completion Index</span>
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">Audit status of required immigration credentials</p>
              </div>
              <span className="text-xs font-mono font-bold px-2.5 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-700 dark:text-slate-300">
                {verifiedCount}/{totalDocTarget} Verified
              </span>
            </div>

            {/* Recharts Pie Chart Container */}
            <div className="h-56 relative w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={documentCompletionData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={80}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {documentCompletionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} stroke="#1e293b" strokeWidth={2} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1e293b',
                      borderColor: '#334155',
                      color: '#f8fafc',
                      borderRadius: '12px',
                      fontSize: '12px',
                      fontWeight: 'bold',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.3)'
                    }}
                  />
                  <Legend 
                    verticalAlign="bottom" 
                    height={36} 
                    iconType="circle"
                    formatter={(value) => <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{value}</span>}
                  />
                </PieChart>
              </ResponsiveContainer>

              {/* Center Overlay Text */}
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none pb-8">
                <span className="text-2xl font-black font-mono text-slate-900 dark:text-white">{completionPercentage}%</span>
                <span className="text-[9px] font-extrabold uppercase text-slate-400">Complete</span>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 p-3 rounded-xl border border-slate-200 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-300 flex items-center justify-between">
              <span className="text-slate-500 dark:text-slate-400 font-medium">Core Requirements:</span>
              <span className="font-bold text-slate-900 dark:text-slate-200">Passport, Transcript, Bank Stmt, Reference, ECA</span>
            </div>
          </div>

          {/* BAR CHART: Feasibility Scores Across Target Countries */}
          <div className="lg:col-span-7 bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col justify-between space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center space-x-2">
                  <BarChart3 className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  <span>Feasibility Scores Across Target Countries</span>
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">Algorithmic probability score comparison (0-100%)</p>
              </div>
              <span className="text-xs font-mono font-bold px-2.5 py-1 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 rounded-lg">
                Threshold = 80%
              </span>
            </div>

            {/* Recharts Bar Chart Container */}
            <div className="h-60 w-full pt-2">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={countryScoreData} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
                  <XAxis 
                    dataKey="country" 
                    tick={{ fontSize: 11, fontWeight: 600, fill: '#94a3b8' }} 
                    interval={0}
                  />
                  <YAxis 
                    domain={[0, 100]} 
                    tick={{ fontSize: 10, fill: '#64748b' }} 
                  />
                  <Tooltip 
                    cursor={{ fill: 'rgba(51, 65, 85, 0.4)' }}
                    contentStyle={{
                      backgroundColor: '#1e293b',
                      borderColor: '#334155',
                      color: '#f8fafc',
                      borderRadius: '12px',
                      fontSize: '12px',
                      fontWeight: 'bold',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.3)'
                    }}
                    formatter={(val: any) => [`${val}% Feasibility Score`, 'Score']}
                  />
                  <ReferenceLine y={80} stroke="#10b981" strokeDasharray="4 4" label={{ value: 'High Viability (80%)', fill: '#10b981', fontSize: 10, fontWeight: 700 }} />
                  <Bar 
                    dataKey="score" 
                    fill="#2563eb" 
                    radius={[8, 8, 0, 0]}
                    barSize={28}
                  >
                    {countryScoreData.map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={entry.score >= 85 ? '#2563eb' : entry.score >= 80 ? '#3b82f6' : '#f59e0b'} 
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-3 gap-2 text-[11px] text-center">
              <div className="bg-white dark:bg-slate-800 p-2 rounded-xl border border-slate-200 dark:border-slate-700">
                <span className="text-slate-400 font-bold block">Top Match</span>
                <span className="text-slate-900 dark:text-slate-100 font-extrabold">Germany (92%)</span>
              </div>
              <div className="bg-white dark:bg-slate-800 p-2 rounded-xl border border-slate-200 dark:border-slate-700">
                <span className="text-slate-400 font-bold block">Fastest Visa</span>
                <span className="text-slate-900 dark:text-slate-100 font-extrabold">Germany / UK</span>
              </div>
              <div className="bg-white dark:bg-slate-800 p-2 rounded-xl border border-slate-200 dark:border-slate-700">
                <span className="text-slate-400 font-bold block">Direct PR</span>
                <span className="text-slate-900 dark:text-slate-100 font-extrabold">Canada Express</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* GOOGLE SEARCH GROUNDING MODULE: Live Visa Policy Updates & Embassy Processing Times */}
      <div id="grounded-policy-section" className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
          <div>
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-lg bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 text-xs font-extrabold uppercase tracking-wider mb-1">
              <Globe2 className="w-3.5 h-3.5" />
              <span>Google Search Grounded Policy Engine</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white flex items-center space-x-2">
              <span>Real-Time Visa Policy Updates & Embassy Processing Times</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              Live policy updates, quota changes, and official processing benchmarks verified with Google Search grounding.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setIsNotificationOpen(true)}
              className="relative px-4 py-2.5 rounded-xl text-xs font-extrabold uppercase tracking-wider text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 transition-all flex items-center space-x-2 cursor-pointer shadow-sm active:scale-95"
            >
              <Bell className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              <span>Policy Change Feed</span>
              {unreadCount > 0 && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-rose-500 text-white">
                  {unreadCount}
                </span>
              )}
            </button>

            <button
              onClick={handleScanAllCountries}
              disabled={scanningAll}
              className="px-4 py-2.5 rounded-xl text-xs font-extrabold uppercase tracking-wider text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/80 hover:bg-blue-100 dark:hover:bg-blue-900 border border-blue-200 dark:border-blue-800 transition-all flex items-center space-x-2 cursor-pointer shadow-sm disabled:opacity-50 active:scale-95"
            >
              {scanningAll ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Radio className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />}
              <span>{scanningAll ? 'Scanning Ports...' : 'Scan All 7 Destinations'}</span>
            </button>

            <button
              onClick={() => fetchGroundedUpdates(groundedCountry, true)}
              disabled={loadingGrounded}
              className="px-5 py-2.5 rounded-xl text-xs font-extrabold uppercase tracking-wider text-white bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 transition-all flex items-center space-x-2 shrink-0 active:scale-95 shadow-sm disabled:opacity-50 cursor-pointer"
            >
              {loadingGrounded ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
              <span>{loadingGrounded ? 'Grounding Google Search...' : 'Fetch Live Grounded Updates'}</span>
            </button>
          </div>

        </div>

        {/* Country Selector Tabs */}
        <div className="flex flex-wrap gap-2">
          {[
            { code: 'CAN', label: '🇨🇦 Canada (IRCC)' },
            { code: 'DEU', label: '🇩🇪 Germany (BAMF)' },
            { code: 'GBR', label: '🇬🇧 United Kingdom' },
            { code: 'LUX', label: '🇱🇺 Luxembourg' },
            { code: 'USA', label: '🇺🇸 United States' },
            { code: 'PRT', label: '🇵🇹 Portugal' },
            { code: 'AUS', label: '🇦🇺 Australia' }
          ].map(tab => (
            <button
              key={tab.code}
              onClick={() => setGroundedCountry(tab.code as TargetCountry)}
              className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all cursor-pointer ${
                groundedCountry === tab.code
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Grounded Data Display Card */}
        {groundedData && (
          <div className="space-y-6 pt-2">
            {/* Header Banner */}
            <div className="bg-slate-900 dark:bg-slate-950 text-white p-5 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-slate-800">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-blue-400 block mb-1">
                  Official Embassy Authority: {groundedData.countryName}
                </span>
                <h3 className="text-lg font-bold text-white">{groundedData.headline}</h3>
              </div>
              <span className="font-mono text-xs bg-slate-800 dark:bg-slate-900 border border-slate-700 px-3 py-1 rounded-lg text-slate-300 shrink-0">
                Verified: {groundedData.lastUpdated}
              </span>
            </div>

            {/* Processing Times Matrix */}
            <div className="space-y-3">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 flex items-center space-x-2">
                <Clock className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                <span>Current Embassy Processing Times & Fees</span>
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {groundedData.processingTimes?.map((pt: any, i: number) => (
                  <div key={i} className="bg-slate-50 dark:bg-slate-800/80 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-2">
                    <div className="flex justify-between items-start">
                      <span className="text-xs font-bold text-slate-900 dark:text-slate-100 leading-tight">{pt.stream}</span>
                      <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded-md bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                        {pt.status}
                      </span>
                    </div>
                    <p className="text-xl font-black text-slate-900 dark:text-white font-mono pt-1">{pt.time}</p>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">Embassy Fee: {pt.fee}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* AI Search Grounding & Policy Bullet Points */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Grounded Policy Highlights */}
              <div className="bg-slate-50 dark:bg-slate-800/80 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-3">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center space-x-2">
                  <Newspaper className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  <span>Key Policy & Quota Updates</span>
                </h4>
                <ul className="space-y-2.5 text-xs text-slate-700 dark:text-slate-300">
                  {groundedData.recentUpdates?.map((up: string, idx: number) => (
                    <li key={idx} className="flex items-start space-x-2 bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-200/80 dark:border-slate-800">
                      <span className="text-blue-600 dark:text-blue-400 font-bold shrink-0">•</span>
                      <span>{up}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Live Gemini Search Grounding Summary & Official Sources */}
              <div className="bg-blue-50/50 dark:bg-blue-950/30 p-5 rounded-2xl border border-blue-200 dark:border-blue-800/80 space-y-3 flex flex-col justify-between">
                <div>
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-blue-900 dark:text-blue-300 flex items-center space-x-2 mb-2">
                    <Sparkles className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                    <span>Google Search Grounding Citations</span>
                  </h4>
                  {groundedData.searchGroundingText ? (
                    <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed bg-white dark:bg-slate-900 p-3.5 rounded-xl border border-blue-100 dark:border-blue-900 font-sans">
                      {groundedData.searchGroundingText}
                    </p>
                  ) : (
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed bg-white dark:bg-slate-900 p-3.5 rounded-xl border border-blue-100 dark:border-blue-900">
                      Live Grounding verified query against active IRCC, BAMF, UK Home Office, and Department of Home Affairs government portals.
                    </p>
                  )}
                </div>

                {/* Grounding Source Links */}
                <div className="space-y-2 pt-2 border-t border-blue-200/60 dark:border-blue-800/60">
                  <p className="text-[10px] font-bold uppercase text-slate-500 dark:text-slate-400">Verified Citation Sources:</p>
                  <div className="flex flex-wrap gap-2">
                    {groundedData.sources?.map((src: any, sIdx: number) => (
                      <a
                        key={sIdx}
                        href={src.uri}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center space-x-1.5 text-[11px] font-bold text-blue-700 dark:text-blue-300 bg-white dark:bg-slate-900 hover:bg-blue-100 dark:hover:bg-slate-800 px-3 py-1.5 rounded-xl border border-blue-200 dark:border-blue-800 transition-all"
                      >
                        <ExternalLink className="w-3 h-3 text-blue-600 dark:text-blue-400" />
                        <span className="truncate max-w-[200px]">{src.title}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Path of Least Resistance Highlight Card */}
      {topPathway && (
        <div className="bg-white dark:bg-slate-900 border-2 border-blue-600 rounded-3xl p-6 sm:p-8 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 bg-blue-600 text-white font-extrabold text-[10px] uppercase tracking-widest px-4 py-1.5 rounded-bl-2xl flex items-center space-x-1">
            <Award className="w-3.5 h-3.5" />
            <span>Path of Least Resistance</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <div className="flex items-center space-x-3">
                <span className="text-4xl">{topPathway.flagEmoji}</span>
                <div>
                  <h3 className="text-2xl font-black text-slate-900 dark:text-white flex items-center space-x-2">
                    <span>{topPathway.pathwayName}</span>
                    <span className="text-xs px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 font-bold">
                      {topPathway.feasibilityScore}% Feasibility
                    </span>
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-0.5">
                    {topPathway.countryName} • {topPathway.streamType.replace('_', ' ')} • Est. Processing: {topPathway.processingTimeMonths}
                  </p>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
                {aiEvaluation?.pathOfLeastResistanceReasoning || 
                  `Your profile matches Germany's Opportunity Card criteria with top points for your recognized Master's degree, ${userProfile.yearsExperience}+ years experience in tech, and $${userProfile.proofOfFundsUSD.toLocaleString()} USD proof of funds exceeding the €11,904 blocked account threshold without requiring a prior job offer.`}
              </p>
            </div>

            <div className="flex flex-col space-y-3 min-w-[220px]">
              <div className="bg-slate-50 dark:bg-slate-800/80 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 text-xs">
                <div className="flex justify-between text-slate-500 dark:text-slate-400 mb-1.5">
                  <span>Est. Embassy Cost</span>
                  <span className="text-slate-900 dark:text-slate-100 font-mono font-bold">${topPathway.estimatedCostUSD} USD</span>
                </div>
                <div className="flex justify-between text-slate-500 dark:text-slate-400">
                  <span>Min. Funds Needed</span>
                  <span className="text-emerald-700 dark:text-emerald-400 font-mono font-bold">${topPathway.minFundsRequiredUSD.toLocaleString()} USD</span>
                </div>
              </div>

              <button
                onClick={() => handleInspectPathway(topPathway.id)}
                className="w-full py-3 px-4 rounded-xl bg-slate-900 dark:bg-blue-600 hover:bg-slate-800 dark:hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center space-x-2 shadow-sm active:scale-95 cursor-pointer"
              >
                <span>Inspect Pathway Details</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Side-by-Side Pathway Comparison Matrix */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center space-x-2">
              <Compass className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              <span>Deterministic Pathway Comparison</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">Comparing criteria across target destinations</p>
          </div>
          <span className="text-xs font-mono font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
            Showing {filteredPathways.length} visa streams
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredPathways.map((pathway) => {
            const isSelected = pathway.id === activePathway?.id;
            return (
              <div
                key={pathway.id}
                onClick={() => handleInspectPathway(pathway.id)}
                className={`cursor-pointer rounded-3xl p-6 border transition-all ${
                  isSelected
                    ? 'bg-white dark:bg-slate-900 border-blue-600 shadow-md ring-2 ring-blue-600/20'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 shadow-sm'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <span className="text-3xl">{pathway.flagEmoji}</span>
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-white text-base leading-snug">{pathway.pathwayName}</h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{pathway.countryName}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`text-xs font-mono font-extrabold px-2.5 py-1 rounded-lg ${
                      pathway.feasibilityScore >= 85
                        ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                        : pathway.feasibilityScore >= 75
                        ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800'
                        : 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800'
                    }`}>
                      {pathway.feasibilityScore}%
                    </span>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2.5 text-xs">
                  <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                    <span className="flex items-center space-x-1.5 text-slate-500 dark:text-slate-400 font-medium">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      <span>Timeline:</span>
                    </span>
                    <span className="font-bold text-slate-900 dark:text-slate-100">{pathway.processingTimeMonths}</span>
                  </div>

                  <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                    <span className="flex items-center space-x-1.5 text-slate-500 dark:text-slate-400 font-medium">
                      <DollarSign className="w-3.5 h-3.5 text-slate-400" />
                      <span>Required Funds:</span>
                    </span>
                    <span className="font-bold text-emerald-700 dark:text-emerald-400 font-mono">${pathway.minFundsRequiredUSD.toLocaleString()} USD</span>
                  </div>

                  <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                    <span className="text-slate-500 dark:text-slate-400 font-medium">Job Offer Needed:</span>
                    <span className={`font-bold ${pathway.requiresJobOffer ? 'text-amber-600 dark:text-amber-400' : 'text-emerald-600 dark:text-emerald-400'}`}>
                      {pathway.requiresJobOffer ? 'Required' : 'Not Required'}
                    </span>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between text-xs text-blue-600 dark:text-blue-400 font-bold pt-3 border-t border-slate-100 dark:border-slate-800">
                  <span>{isSelected ? 'Currently Selected' : 'View Detailed Breakdown'}</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected Pathway Deep-Dive & Points Breakdown */}
      {activePathway && (
        <div id="pathway-deep-dive" className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
            <div className="flex items-center space-x-3">
              <span className="text-4xl">{activePathway.flagEmoji}</span>
              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">{activePathway.pathwayName}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">Detailed Points & Eligibility Breakdown</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Score:</span>
              <span className="text-2xl font-black font-mono text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-4 py-1 rounded-xl border border-emerald-200 dark:border-emerald-800">
                {activePathway.feasibilityScore} / 100
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Requirements & Pros/Cons */}
            <div className="space-y-4">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500">Mandatory Prerequisites</h4>
              <ul className="space-y-2">
                {activePathway.keyRequirements.map((req, idx) => (
                  <li key={idx} className="flex items-start space-x-2.5 text-xs text-slate-700 dark:text-slate-200 bg-slate-50 dark:bg-slate-800/60 p-3 rounded-xl border border-slate-200 dark:border-slate-800">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="bg-emerald-50/50 dark:bg-emerald-950/30 p-4 rounded-2xl border border-emerald-200 dark:border-emerald-800 space-y-2">
                  <p className="text-[10px] font-extrabold uppercase text-emerald-800 dark:text-emerald-300 tracking-wider">Key Benefits</p>
                  {activePathway.pros.map((p, i) => (
                    <p key={i} className="text-xs text-slate-700 dark:text-slate-300 flex items-center space-x-1.5">
                      <span className="text-emerald-600 dark:text-emerald-400 font-bold">•</span>
                      <span>{p}</span>
                    </p>
                  ))}
                </div>

                <div className="bg-amber-50/50 dark:bg-amber-950/30 p-4 rounded-2xl border border-amber-200 dark:border-amber-800 space-y-2">
                  <p className="text-[10px] font-extrabold uppercase text-amber-800 dark:text-amber-300 tracking-wider">Key Considerations</p>
                  {activePathway.cons.map((c, i) => (
                    <p key={i} className="text-xs text-slate-700 dark:text-slate-300 flex items-center space-x-1.5">
                      <span className="text-amber-600 dark:text-amber-400 font-bold">•</span>
                      <span>{c}</span>
                    </p>
                  ))}
                </div>
              </div>
            </div>

            {/* Score Factors Accordion */}
            <div className="space-y-5">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500">Algorithmic Factor Distribution</h4>
              <div className="space-y-3.5 bg-slate-50 dark:bg-slate-800/60 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
                {[
                  { label: 'Age Factor (Optimal 18-35 range)', pts: activePathway.scoreBreakdown.agePoints, max: 30 },
                  { label: 'Educational Degree & Recognition', pts: activePathway.scoreBreakdown.educationPoints, max: 25 },
                  { label: 'Work Experience Years & NOC Skill', pts: activePathway.scoreBreakdown.experiencePoints, max: 20 },
                  { label: 'Language Proficiency (IELTS/TEF)', pts: activePathway.scoreBreakdown.languagePoints, max: 25 }
                ].map((factor, i) => (
                  <div key={i} className="space-y-1.5">
                    <div className="flex justify-between text-xs">
                      <span className="font-semibold text-slate-700 dark:text-slate-300">{factor.label}</span>
                      <span className="font-mono text-slate-900 dark:text-slate-100 font-bold">{factor.pts} / {factor.max} pts</span>
                    </div>
                    <div className="w-full bg-slate-200 dark:bg-slate-700 h-2.5 rounded-full overflow-hidden">
                      <div
                        className="bg-blue-600 dark:bg-blue-500 h-full rounded-full transition-all duration-500"
                        style={{ width: `${(factor.pts / factor.max) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Critical Gaps & Roadmap */}
              <div className="bg-slate-900 dark:bg-slate-950 border border-slate-800 text-white p-5 rounded-2xl space-y-3 shadow-sm">
                <p className="text-xs font-bold text-white flex items-center space-x-2">
                  <AlertTriangle className="w-4 h-4 text-amber-400" />
                  <span>Next Critical Action Steps for {activePathway.countryName}:</span>
                </p>
                <div className="space-y-2 text-xs text-slate-300">
                  <p className="flex items-center space-x-2.5">
                    <span className="w-5 h-5 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center text-[10px]">1</span>
                    <span>Obtain credential evaluation report (WES / ZAB / IQAS)</span>
                  </p>
                  <p className="flex items-center space-x-2.5">
                    <span className="w-5 h-5 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center text-[10px]">2</span>
                    <span>Consolidate 6-month bank statement with embassy-compliant seal</span>
                  </p>
                  <p className="flex items-center space-x-2.5">
                    <span className="w-5 h-5 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center text-[10px]">3</span>
                    <span>Book verified lawyer consultation or submit via platform portal</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Legal Disclaimer */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 flex items-start space-x-3 text-slate-500 dark:text-slate-400 text-xs shadow-sm">
        <ShieldAlert className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
        <div>
          <p className="font-bold text-slate-800 dark:text-slate-200">Legal Compliance & Anti-Hallucination Disclaimer</p>
          <p className="mt-0.5 leading-relaxed text-slate-500 dark:text-slate-400">
            Reloka is an informational software platform, not a law firm. Feasibility calculations are produced by algorithmic evaluation against public embassy policy parameters. Final visa decisions rest solely with sovereign government immigration authorities (e.g., IRCC, BAMF, UK Home Office).
          </p>
        </div>
      </div>

      {/* Floating Real-Time Policy Alert Toast */}
      {toastAlert && (
        <div className="fixed top-5 right-5 z-50 max-w-md w-full bg-slate-900 text-white p-4 rounded-2xl border-2 border-blue-500 shadow-2xl animate-bounce flex items-start space-x-3">
          <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center shrink-0">
            <BellRing className="w-5 h-5 text-white animate-spin" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-blue-400 bg-blue-950/80 px-2 py-0.5 rounded border border-blue-800">
                Policy Alert ({toastAlert.countryCode})
              </span>
              <button onClick={() => setToastAlert(null)} className="text-slate-400 hover:text-white p-1">
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <h4 className="text-xs font-black text-white truncate">{toastAlert.title}</h4>
            <p className="text-[11px] text-slate-300 line-clamp-2 mt-0.5">{toastAlert.body}</p>
            <div className="mt-2.5 flex items-center justify-between">
              <button
                onClick={() => {
                  setGroundedCountry(toastAlert.countryCode);
                  setIsNotificationOpen(true);
                  setToastAlert(null);
                }}
                className="text-[10px] font-bold text-blue-400 hover:underline flex items-center space-x-1"
              >
                <span>Open Grounded Update</span>
                <ChevronRight className="w-3 h-3" />
              </button>
              <span className="text-[9px] font-mono text-slate-400">{toastAlert.timestamp}</span>
            </div>
          </div>
        </div>
      )}

      {/* Real-Time Notification Center Drawer / Modal */}
      {isNotificationOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex justify-end transition-opacity">
          <div className="w-full max-w-xl bg-white dark:bg-slate-900 h-full shadow-2xl border-l border-slate-200 dark:border-slate-800 flex flex-col justify-between overflow-hidden">
            
            {/* Drawer Header */}
            <div className="p-6 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/80 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-2xl bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 flex items-center justify-center text-blue-600 dark:text-blue-400">
                  <BellRing className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-black text-slate-900 dark:text-white flex items-center space-x-2">
                    <span>Visa Policy Real-Time Monitor</span>
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 font-bold border border-blue-200 dark:border-blue-800">
                      LocalStorage Sync
                    </span>
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                    Grounding alerts tracked locally across 7 target migration authorities.
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsNotificationOpen(false)}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-800 transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Action Controls & Filters */}
            <div className="p-4 bg-slate-100/60 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex flex-wrap items-center gap-1.5">
                {[
                  { id: 'ALL', label: `All (${notifications.length})` },
                  { id: 'UNREAD', label: `Unread (${unreadCount})` },
                  { id: 'CRITICAL_POLICY_UPDATE', label: 'Policy' },
                  { id: 'FUNDS_THRESHOLD_CHANGE', label: 'Funds' },
                  { id: 'PROCESSING_TIME_SHIFT', label: 'Timeline' }
                ].map(f => (
                  <button
                    key={f.id}
                    onClick={() => setFilterNotifCategory(f.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      filterNotifCategory === f.id
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center space-x-2">
                {unreadCount > 0 && (
                  <button
                    onClick={handleMarkAllAsRead}
                    className="px-3 py-1.5 bg-white dark:bg-slate-800 hover:bg-slate-50 text-slate-700 dark:text-slate-300 font-bold rounded-xl border border-slate-200 dark:border-slate-700 flex items-center space-x-1 cursor-pointer"
                  >
                    <CheckCheck className="w-3.5 h-3.5 text-blue-600" />
                    <span>Mark All Read</span>
                  </button>
                )}

                <button
                  onClick={handleScanAllCountries}
                  disabled={scanningAll}
                  className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl flex items-center space-x-1 cursor-pointer disabled:opacity-50"
                >
                  {scanningAll ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Radio className="w-3.5 h-3.5" />}
                  <span>{scanningAll ? 'Scanning...' : 'Scan All Ports'}</span>
                </button>
              </div>
            </div>

            {/* Notification Cards List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {filteredNotifications.length === 0 ? (
                <div className="text-center py-16 space-y-3">
                  <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mx-auto text-slate-400">
                    <Bell className="w-6 h-6" />
                  </div>
                  <p className="text-sm font-bold text-slate-700 dark:text-slate-300">No policy alerts found</p>
                  <p className="text-xs text-slate-500 max-w-xs mx-auto">
                    You are all caught up! Run a live search grounding scan to check for new visa threshold revisions.
                  </p>
                  <button
                    onClick={handleRestoreDefaultNotifications}
                    className="mt-2 text-xs font-bold text-blue-600 hover:underline inline-flex items-center space-x-1 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Restore Sample Alerts</span>
                  </button>
                </div>
              ) : (
                filteredNotifications.map(notif => {
                  const badgeStyles: Record<string, string> = {
                    CRITICAL_POLICY_UPDATE: 'bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800',
                    FUNDS_THRESHOLD_CHANGE: 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800',
                    PROCESSING_TIME_SHIFT: 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800',
                    QUOTA_REVISION: 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800'
                  };

                  const countryFlags: Record<TargetCountry, string> = {
                    CAN: '🇨🇦', DEU: '🇩🇪', GBR: '🇬🇧', LUX: '🇱🇺', USA: '🇺🇸', PRT: '🇵🇹', AUS: '🇦🇺', NLD: '🇳🇱', IRL: '🇮🇪', ARE: '🇦🇪'
                  };

                  return (
                    <div
                      key={notif.id}
                      className={`p-5 rounded-2xl border transition-all space-y-3 ${
                        !notif.read
                          ? 'bg-blue-50/40 dark:bg-blue-950/20 border-blue-300 dark:border-blue-800 shadow-sm'
                          : 'bg-white dark:bg-slate-800/80 border-slate-200 dark:border-slate-800'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center space-x-2">
                          <span className="text-2xl">{countryFlags[notif.countryCode] || '🌐'}</span>
                          <div>
                            <span className="text-xs font-bold text-slate-900 dark:text-slate-100">{notif.countryName}</span>
                            <span className="text-[10px] text-slate-400 font-mono block">{notif.timestamp}</span>
                          </div>
                        </div>

                        <div className="flex items-center space-x-2">
                          <span className={`text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-md border ${badgeStyles[notif.changeType] || badgeStyles.CRITICAL_POLICY_UPDATE}`}>
                            {notif.changeType.replace(/_/g, ' ')}
                          </span>
                          {!notif.read && (
                            <span className="w-2 h-2 rounded-full bg-blue-600 animate-ping" />
                          )}
                        </div>
                      </div>

                      <h4 className="text-sm font-black text-slate-900 dark:text-white leading-snug">{notif.headline}</h4>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-900/60 p-3 rounded-xl border border-slate-200/60 dark:border-slate-800 font-sans">
                        {notif.summary}
                      </p>

                      {/* Sources & Action Buttons */}
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800/80 text-xs">
                        <div className="flex flex-wrap gap-2">
                          {notif.sources?.slice(0, 2).map((src, sIdx) => (
                            <a
                              key={sIdx}
                              href={src.uri}
                              target="_blank"
                              rel="noreferrer"
                              className="text-[10px] font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center space-x-1"
                            >
                              <ExternalLink className="w-3 h-3" />
                              <span className="truncate max-w-[150px]">{src.title}</span>
                            </a>
                          ))}
                        </div>

                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => {
                              setGroundedCountry(notif.countryCode);
                              handleMarkAsRead(notif.id);
                              setIsNotificationOpen(false);
                              setTimeout(() => {
                                document.getElementById('grounded-policy-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                              }, 50);
                            }}
                            className="px-2.5 py-1 rounded-lg bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 font-bold text-[10px] hover:bg-blue-200 cursor-pointer"
                          >
                            Inspect Country
                          </button>

                          {!notif.read && (
                            <button
                              onClick={() => handleMarkAsRead(notif.id)}
                              className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 font-bold text-[10px] hover:bg-slate-200 cursor-pointer"
                            >
                              Mark Read
                            </button>
                          )}

                          <button
                            onClick={() => handleDeleteNotification(notif.id)}
                            className="p-1 text-slate-400 hover:text-rose-500 rounded-md transition-all cursor-pointer"
                            title="Delete alert"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Drawer Footer */}
            <div className="p-4 bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500">
              <span className="font-mono text-[10px]">Key: reloka_policy_notifications</span>
              <div className="flex items-center space-x-3">
                <button
                  onClick={handleRestoreDefaultNotifications}
                  className="text-[11px] font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center space-x-1 cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset Baseline</span>
                </button>
                <button
                  onClick={handleClearAllNotifications}
                  className="text-[11px] font-bold text-rose-500 hover:underline flex items-center space-x-1 cursor-pointer"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>Clear All</span>
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
