import React, { useState, useRef, useEffect } from 'react';
import { 
  FileText, 
  UploadCloud, 
  CheckCircle, 
  AlertCircle, 
  DollarSign, 
  Globe2, 
  FileCheck, 
  ShieldCheck, 
  RefreshCw, 
  ArrowRight, 
  Check, 
  Plus, 
  Search,
  Camera,
  Video,
  X,
  Sparkles,
  ScanLine,
  UserCheck,
  GraduationCap,
  Building2,
  Image as ImageIcon,
  Download,
  Printer,
  Stamp
} from 'lucide-react';
import { DocumentRecord, RelocationProfile, TargetCountry } from '../types';
import { DossierExportModal } from './DossierExportModal';
import { VisaProgressTimeline } from './VisaProgressTimeline';
import { ORIGIN_COUNTRIES, getOriginCountry, convertLocalToUSD } from '../data/originCountries';

interface DocumentHubProps {
  userProfile: RelocationProfile;
  documents: DocumentRecord[];
  onAddDocument: (doc: DocumentRecord) => void;
  onUpdateProfile?: (updated: RelocationProfile) => void;
}

export const DocumentHub: React.FC<DocumentHubProps> = ({
  userProfile,
  documents,
  onAddDocument,
  onUpdateProfile
}) => {
  const [selectedTarget, setSelectedTarget] = useState<TargetCountry>('CAN');
  const [analyzingPoF, setAnalyzingPoF] = useState(false);
  const [pofResult, setPofResult] = useState<any>(null);

  // Export Signed Dossier Report Modal state
  const [showExportModal, setShowExportModal] = useState(false);

  // New Document Upload Modal state
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [newDocTitle, setNewDocTitle] = useState('');
  const [newDocCategory, setNewDocCategory] = useState<any>('PASSPORT');
  const [uploading, setUploading] = useState(false);

  // Camera & OCR Scanner State
  const [showCameraModal, setShowCameraModal] = useState(false);
  const [cameraScanType, setCameraScanType] = useState<'PASSPORT' | 'TRANSCRIPT'>('PASSPORT');
  const [cameraStream, setCameraStream] = useState<MediaStream | null>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [processingOcr, setProcessingOcr] = useState(false);
  const [extractedOcrResult, setExtractedOcrResult] = useState<any>(null);
  const [cameraError, setCameraError] = useState<string | null>(null);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Embassy threshold indexes (USD)
  const EMBASSY_THRESHOLDS: Record<TargetCountry, { name: string; usdThreshold: number; nativeText: string }> = {
    CAN: { name: 'Canada (Express Entry / SDS)', usdThreshold: 10200, nativeText: '$13,757 CAD' },
    DEU: { name: 'Germany (Chancenkarte Blocked Account)', usdThreshold: 12900, nativeText: '€11,904 EUR' },
    GBR: { name: 'United Kingdom (Skilled Worker)', usdThreshold: 1600, nativeText: '£1,270 GBP' },
    LUX: { name: 'Luxembourg (EU Blue Card)', usdThreshold: 3000, nativeText: '€2,800 EUR' },
    PRT: { name: 'Portugal (Digital Nomad D8)', usdThreshold: 15000, nativeText: '€13,800 EUR' },
    USA: { name: 'United States (O1/H1B)', usdThreshold: 18000, nativeText: '$18,000 USD' },
    AUS: { name: 'Australia (Skilled Independent)', usdThreshold: 16500, nativeText: '$24,505 AUD' },
    NLD: { name: 'Netherlands (IND Zoekjaar Living Reserve)', usdThreshold: 15800, nativeText: '€14,500 EUR' },
    IRL: { name: 'Ireland (CSEP / Stamp 1 Settlement Reserve)', usdThreshold: 13100, nativeText: '€12,000 EUR' },
    ARE: { name: 'United Arab Emirates (Dubai Golden / Green Visa Reserve)', usdThreshold: 8200, nativeText: 'AED 30,000' }
  };

  const currentThreshold = EMBASSY_THRESHOLDS[selectedTarget] || EMBASSY_THRESHOLDS['CAN'];

  // Start Camera Stream
  const startCamera = async () => {
    setCameraError(null);
    setCapturedImage(null);
    setExtractedOcrResult(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: false
      });
      setCameraStream(stream);
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err: any) {
      console.warn('Camera access error:', err);
      setCameraError('Camera access unavailable in preview iframe. You can capture using the sample photo button or upload an image.');
    }
  };

  // Stop Camera Stream
  const stopCamera = () => {
    if (cameraStream) {
      cameraStream.getTracks().forEach(track => track.stop());
      setCameraStream(null);
    }
  };

  useEffect(() => {
    if (showCameraModal && !capturedImage) {
      startCamera();
    } else {
      stopCamera();
    }
    return () => stopCamera();
  }, [showCameraModal]);

  // Capture Photo from Camera Canvas
  const handleCapturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth || 640;
      canvas.height = video.videoHeight || 480;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg');
        setCapturedImage(dataUrl);
        stopCamera();
        processMockOcr(dataUrl);
      }
    }
  };

  // Mock Photo Selection (if camera is not active)
  const handleSamplePhotoSelect = (sampleType: 'PASSPORT' | 'TRANSCRIPT') => {
    setCameraScanType(sampleType);
    const mockImage = sampleType === 'PASSPORT'
      ? 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="260" viewBox="0 0 400 260"><rect width="400" height="260" fill="%231e293b" rx="16"/><text x="30" y="50" fill="%2394a3b8" font-size="14" font-family="sans-serif">PASSPORT / REPUBLIQUE</text><text x="30" y="90" fill="%2338bdf8" font-size="20" font-weight="bold" font-family="monospace">P&lt;NGANWA&lt;&lt;ALEXANDER&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;</text><text x="30" y="140" fill="%23ffffff" font-size="16" font-family="sans-serif">NAME: ALEXANDER CHUKS NWA</text><text x="30" y="170" fill="%23ffffff" font-size="14" font-family="sans-serif">NATIONALITY: NIGERIAN (NGA)</text><text x="30" y="200" fill="%2334d399" font-size="14" font-family="sans-serif">EXPIRY: 2031-10-22</text></svg>'
      : 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="260" viewBox="0 0 400 260"><rect width="400" height="260" fill="%23f8fafc" stroke="%23cbd5e1" stroke-width="4" rx="16"/><text x="30" y="50" fill="%230f172a" font-size="16" font-weight="bold" font-family="serif">UNIVERSITY DEGREE TRANSCRIPT</text><text x="30" y="90" fill="%232563eb" font-size="14" font-family="sans-serif">DEGREE: B.Sc. Computer Science</text><text x="30" y="120" fill="%23334155" font-size="14" font-family="sans-serif">HONORS: First Class Honors (3.8/4.0)</text><text x="30" y="150" fill="%23334155" font-size="14" font-family="sans-serif">GRADUATION YEAR: 2021</text><text x="30" y="180" fill="%23059669" font-size="14" font-weight="bold" font-family="sans-serif">ECA COMPLIANT (WES LEVEL 4)</text></svg>';
    
    setCapturedImage(mockImage);
    stopCamera();
    processMockOcr(mockImage);
  };

  // Process Mock OCR Parser
  const processMockOcr = (imageSource: string) => {
    setProcessingOcr(true);
    setTimeout(() => {
      let ocrData: any = {};
      if (cameraScanType === 'PASSPORT') {
        ocrData = {
          documentType: 'PASSPORT',
          fullName: 'Alexander Chuks Nwa',
          passportNumber: 'A98210492',
          nationality: 'NGA',
          dateOfBirth: '1994-08-14',
          expiryDate: '2031-10-22',
          mrzCode: 'P<NGANWA<<ALEXANDER<<<<<<<<<<<<<<<<<<<',
          issuingCountry: 'Federal Republic of Nigeria',
          confidenceScore: 98.4,
          verificationNotes: 'MRZ checksum verified. ICAO Doc 9303 biometric compliance confirmed.'
        };
      } else {
        ocrData = {
          documentType: 'TRANSCRIPT',
          institutionName: 'Global Institute of Technology',
          degreeTitle: 'Master of Science (M.Sc.) Software Engineering',
          gpa: '3.85 / 4.00 (First Class Honors)',
          graduationYear: '2021',
          major: 'Software Architecture & Cloud Systems',
          confidenceScore: 96.8,
          verificationNotes: 'Degree diploma matches Anabin / WES Level 4 recognized academic criteria.'
        };
      }
      setExtractedOcrResult(ocrData);
      setProcessingOcr(false);
    }, 1500);
  };

  // Apply OCR Extraction to User Profile and Add Document
  const handleSaveOcrToProfile = () => {
    if (!extractedOcrResult) return;

    // Create new document record
    const newDoc: DocumentRecord = {
      id: `doc_ocr_${Date.now()}`,
      title: cameraScanType === 'PASSPORT' ? 'Camera Captured Passport Data Page' : 'Camera Captured University Transcript',
      category: cameraScanType,
      fileName: `${cameraScanType.toLowerCase()}_camera_scan_${Date.now()}.jpg`,
      fileSize: '2.4 MB',
      uploadDate: new Date().toISOString().split('T')[0],
      status: 'VERIFIED',
      verificationScore: Math.round(extractedOcrResult.confidenceScore),
      ocrExtractedData: cameraScanType === 'PASSPORT'
        ? {
            'Full Name': extractedOcrResult.fullName,
            'Passport No': extractedOcrResult.passportNumber,
            'Nationality': extractedOcrResult.nationality,
            'Expiry Date': extractedOcrResult.expiryDate,
            'ICAO Compliance': 'VALID (Doc 9303)'
          }
        : {
            'Institution': extractedOcrResult.institutionName,
            'Degree': extractedOcrResult.degreeTitle,
            'GPA / Grade': extractedOcrResult.gpa,
            'Year': extractedOcrResult.graduationYear
          },
      validationNotes: [extractedOcrResult.verificationNotes]
    };

    onAddDocument(newDoc);

    // Update User Profile if handler passed
    if (onUpdateProfile) {
      const updatedProfile: RelocationProfile = {
        ...userProfile,
        ...(cameraScanType === 'PASSPORT'
          ? {
              nationality: extractedOcrResult.nationality || userProfile.nationality
            }
          : {
              highestEducation: 'Master Degree',
              fieldOfStudy: extractedOcrResult.major || userProfile.fieldOfStudy
            })
      };
      onUpdateProfile(updatedProfile);
    }

    setShowCameraModal(false);
    setCapturedImage(null);
    setExtractedOcrResult(null);
  };

  // Trigger PoF Analysis
  const handleAnalyzePoF = async () => {
    setAnalyzingPoF(true);
    try {
      const res = await fetch('/api/documents/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          documentName: 'Bank Statement Analysis',
          category: 'BANK_STATEMENT',
          localAmount: userProfile.proofOfFundsLocal,
          localCurrency: userProfile.localCurrency,
          targetCountry: selectedTarget
        })
      });
      const data = await res.json();
      if (data.success) {
        setPofResult(data.pofAnalysis);
      }
    } catch (err) {
      console.error('PoF analysis error:', err);
    } finally {
      setAnalyzingPoF(false);
    }
  };

  // Upload simulation
  const handleSimulatedUpload = (e: React.FormEvent) => {
    e.preventDefault();
    setUploading(true);

    setTimeout(() => {
      const newDoc: DocumentRecord = {
        id: `doc_${Date.now()}`,
        title: newDocTitle || 'New Document Scan',
        category: newDocCategory,
        fileName: `${(newDocTitle || 'document').toLowerCase().replace(/\s+/g, '_')}_scan.pdf`,
        fileSize: '1.8 MB',
        uploadDate: new Date().toISOString().split('T')[0],
        status: 'VERIFIED',
        verificationScore: 96,
        ocrExtractedData: {
          'Document Type': newDocCategory,
          'Issuing Authority': 'Government Authority / Verified Portal',
          'Verification Status': 'VALID (OCR Matches Identity)',
          'Timestamp': new Date().toLocaleString()
        },
        validationNotes: ['Automated OCR scan confirmed no alterations or visual defects.']
      };

      onAddDocument(newDoc);
      setUploading(false);
      setShowUploadModal(false);
      setNewDocTitle('');
    }, 1200);
  };

  const activeOrigin = getOriginCountry(userProfile.nationality || userProfile.localCurrency || 'IND');
  const isSufficient = userProfile.proofOfFundsUSD >= currentThreshold.usdThreshold;
  const fundDifference = Math.abs(userProfile.proofOfFundsUSD - currentThreshold.usdThreshold);

  return (
    <div className="space-y-8 py-6">
      {/* Dynamic Visa Progress Timeline & Milestone Roadmap */}
      <VisaProgressTimeline
        userProfile={userProfile}
        documents={documents}
        selectedTargetCountry={selectedTarget}
        onCountryChange={(c) => setSelectedTarget(c)}
        onOpenUploadModal={() => setShowUploadModal(true)}
        onOpenCameraScan={() => {
          setShowCameraModal(true);
          setCameraScanType('PASSPORT');
        }}
        onOpenDossierExport={() => setShowExportModal(true)}
      />

      {/* Proof of Funds (PoF) Currency Converter & Embassy Threshold Analyzer */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-200 dark:border-slate-800">
          <div>
            <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-lg bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 text-xs font-extrabold uppercase tracking-wider mb-2">
              <DollarSign className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              <span>Embassy Proof-of-Funds (PoF) Living Cost Analyzer</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
              Real-Time Multi-Currency & Living Cost Conversion
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-1">
              Converts local bank statement balance from <span className="font-bold text-slate-900 dark:text-slate-100">{activeOrigin.flagEmoji} {activeOrigin.name} ({activeOrigin.currency})</span> into target embassy living cost requirements
            </p>
          </div>

          {/* Target & Origin Selector Controls */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Target Destination Selector */}
            <div className="flex items-center space-x-2 bg-slate-50 dark:bg-slate-800 p-2.5 rounded-2xl border border-slate-200 dark:border-slate-700">
              <Globe2 className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <select
                value={selectedTarget}
                onChange={(e) => setSelectedTarget(e.target.value as TargetCountry)}
                className="bg-transparent text-slate-900 dark:text-white text-xs font-bold focus:outline-none cursor-pointer"
              >
                <option value="CAN" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">🇨🇦 Canada ($13,757 CAD)</option>
                <option value="DEU" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">🇩🇪 Germany (€11,904 EUR)</option>
                <option value="GBR" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">🇬🇧 United Kingdom (£1,270 GBP)</option>
                <option value="LUX" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">🇱🇺 Luxembourg (€2,800 EUR)</option>
                <option value="PRT" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">🇵🇹 Portugal (€13,800 EUR)</option>
                <option value="USA" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">🇺🇸 USA ($18,000 USD)</option>
                <option value="AUS" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">🇦🇺 Australia ($24,505 AUD)</option>
                <option value="NLD" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">🇳🇱 Netherlands (€14,500 EUR)</option>
                <option value="IRL" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">🇮🇪 Ireland (€12,000 EUR)</option>
                <option value="ARE" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">🇦🇪 UAE (AED 30,000)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Origin Talent Context Banner */}
        <div className="mt-4 p-3.5 bg-blue-50/60 dark:bg-slate-800/60 border border-blue-100 dark:border-slate-700 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
          <div className="flex items-center space-x-2 text-slate-700 dark:text-slate-300">
            <Building2 className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
            <span>
              <strong className="text-slate-900 dark:text-white font-semibold">Recognized {activeOrigin.name} Financial Institutions:</strong>{' '}
              {activeOrigin.topDomesticBanks.join(', ')}
            </span>
          </div>
          <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
            Rate: 1 {activeOrigin.currency} ≈ ${(1 * (activeOrigin.defaultPoFUSD / activeOrigin.defaultPoFLocal)).toFixed(5)} USD
          </span>
        </div>

        {/* PoF Score Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
          {/* Card 1: User Funds */}
          <div className="bg-slate-50 dark:bg-slate-800/80 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-2">
            <p className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">Candidate Declared Balance</p>
            <p className="text-2xl font-black text-slate-900 dark:text-white font-mono">
              {activeOrigin.currencySymbol} {userProfile.proofOfFundsLocal.toLocaleString()} <span className="text-sm font-normal text-slate-500 dark:text-slate-400">{userProfile.localCurrency}</span>
            </p>
            <p className="text-xs text-emerald-700 dark:text-emerald-400 font-bold font-mono">
              ≈ ${userProfile.proofOfFundsUSD.toLocaleString()} USD Equivalent
            </p>
          </div>

          {/* Card 2: Embassy Threshold */}
          <div className="bg-slate-50 dark:bg-slate-800/80 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-2">
            <p className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">{currentThreshold.name}</p>
            <p className="text-2xl font-black text-amber-600 dark:text-amber-400 font-mono">
              {currentThreshold.nativeText}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">
              ≈ ${currentThreshold.usdThreshold.toLocaleString()} USD Threshold
            </p>
          </div>

          {/* Card 3: Compliance Status */}
          <div className={`p-5 rounded-2xl border space-y-2 ${
            isSufficient
              ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300'
              : 'bg-rose-50 dark:bg-rose-950/50 border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-300'
          }`}>
            <div className="flex items-center justify-between">
              <p className="text-xs font-extrabold uppercase tracking-wider">Embassy Compliance</p>
              {isSufficient ? <CheckCircle className="w-5 h-5 text-emerald-600 dark:text-emerald-400" /> : <AlertCircle className="w-5 h-5 text-rose-600 dark:text-rose-400" />}
            </div>
            <p className="text-2xl font-black font-mono">
              {isSufficient ? 'SUFFICIENT' : 'DEFICIT'}
            </p>
            <p className="text-xs font-mono font-bold">
              {isSufficient
                ? `+ $${fundDifference.toLocaleString()} USD surplus above threshold`
                : `- $${fundDifference.toLocaleString()} USD additional deposit required`}
            </p>
          </div>
        </div>

        {/* PoF Audit Action */}
        <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
            Official embassy compliance requires unencumbered fluid funds held in verified financial institutions with a 6-month transaction log.
          </p>
          <button
            onClick={handleAnalyzePoF}
            disabled={analyzingPoF}
            className="px-5 py-2.5 rounded-xl text-xs font-extrabold uppercase tracking-wider text-white bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 transition-all flex items-center space-x-2 shrink-0 active:scale-95 shadow-sm cursor-pointer"
          >
            {analyzingPoF ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <ShieldCheck className="w-3.5 h-3.5" />}
            <span>{analyzingPoF ? 'Running API Audit...' : 'Re-Run Bank Statement OCR Audit'}</span>
          </button>
        </div>
      </div>

      {/* Document Vault & Credential Evaluator Tracker */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center space-x-2">
              <FileCheck className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              <span>Verified Credential Vault & OCR Inspector</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Intelligent parsing of international passports, transcripts, and ECA evaluations</p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start sm:self-auto">
            {/* Export Signed PDF Dossier Feature Button */}
            <button
              onClick={() => setShowExportModal(true)}
              className="px-4 py-2.5 rounded-xl text-xs font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-700/80 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 shadow-sm transition-all flex items-center space-x-2 active:scale-95 cursor-pointer"
            >
              <Stamp className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>Export Signed PDF Dossier</span>
            </button>

            {/* Camera Access Feature Button */}
            <button
              onClick={() => {
                setShowCameraModal(true);
                setCameraScanType('PASSPORT');
              }}
              className="px-4 py-2.5 rounded-xl text-xs font-extrabold uppercase tracking-wider text-white bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 shadow-sm transition-all flex items-center space-x-2 active:scale-95 cursor-pointer"
            >
              <Camera className="w-4 h-4 text-blue-200" />
              <span>Scan with Camera (OCR)</span>
            </button>

            <button
              onClick={() => setShowUploadModal(true)}
              className="px-4 py-2.5 rounded-xl text-xs font-extrabold uppercase tracking-wider text-white bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 shadow-sm transition-all flex items-center space-x-2 active:scale-95 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Upload Document</span>
            </button>
          </div>
        </div>

        {/* Document Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {documents.map((doc) => (
            <div key={doc.id} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4 shadow-sm">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-2xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 flex items-center justify-center text-blue-600 dark:text-blue-400">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white text-base">{doc.title}</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{doc.fileName} • {doc.fileSize}</p>
                  </div>
                </div>

                <span className="text-xs font-mono font-extrabold px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 flex items-center space-x-1">
                  <Check className="w-3 h-3" />
                  <span>{doc.status} ({doc.verificationScore}%)</span>
                </span>
              </div>

              {/* Extracted OCR Data */}
              {doc.ocrExtractedData && (
                <div className="bg-slate-50 dark:bg-slate-800/80 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-2 text-xs">
                  <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">OCR Extracted Metadata</p>
                  {Object.entries(doc.ocrExtractedData).map(([key, val]) => (
                    <div key={key} className="flex justify-between text-slate-700 dark:text-slate-300 py-1 border-b border-slate-200/60 dark:border-slate-700/60 last:border-none">
                      <span className="text-slate-500 dark:text-slate-400 font-medium">{key}:</span>
                      <span className="font-mono font-bold text-slate-900 dark:text-slate-100">{val}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Notes */}
              {doc.validationNotes && doc.validationNotes.length > 0 && (
                <div className="text-xs text-slate-600 dark:text-slate-300 bg-blue-50/50 dark:bg-blue-950/30 p-3 rounded-xl border border-blue-200 dark:border-blue-800">
                  <span className="text-blue-700 dark:text-blue-300 font-bold">Audit Note: </span>
                  {doc.validationNotes[0]}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* CAMERA ACCESS FEATURE MODAL & LIVE OCR PARSER */}
      {showCameraModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 backdrop-blur-md p-4">
          <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 text-slate-900 dark:text-white shadow-2xl max-h-[90vh] overflow-y-auto">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-md">
                  <Camera className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">Camera Document Scanner & OCR Parser</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Extracts passport data or academic transcripts for automated profile sync</p>
                </div>
              </div>

              <button
                onClick={() => {
                  setShowCameraModal(false);
                  stopCamera();
                }}
                className="p-2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scan Category Selector */}
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  setCameraScanType('PASSPORT');
                  setCapturedImage(null);
                  setExtractedOcrResult(null);
                  startCamera();
                }}
                className={`p-3.5 rounded-2xl border text-xs font-bold transition-all flex items-center justify-center space-x-2 cursor-pointer ${
                  cameraScanType === 'PASSPORT'
                    ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                    : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                <UserCheck className="w-4 h-4" />
                <span>Scan Passport Data Page</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setCameraScanType('TRANSCRIPT');
                  setCapturedImage(null);
                  setExtractedOcrResult(null);
                  startCamera();
                }}
                className={`p-3.5 rounded-2xl border text-xs font-bold transition-all flex items-center justify-center space-x-2 cursor-pointer ${
                  cameraScanType === 'TRANSCRIPT'
                    ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                    : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                <GraduationCap className="w-4 h-4" />
                <span>Scan University Transcript</span>
              </button>
            </div>

            {/* Camera Viewport / Preview Box */}
            <div className="relative bg-slate-900 rounded-2xl overflow-hidden aspect-video border border-slate-800 flex items-center justify-center">
              {!capturedImage ? (
                <>
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    className="w-full h-full object-cover"
                  />

                  {/* Viewfinder Target Frame Overlay */}
                  <div className="absolute inset-6 border-2 border-dashed border-blue-400/80 rounded-2xl pointer-events-none flex flex-col items-center justify-between p-4 bg-blue-900/10">
                    <div className="flex items-center space-x-2 bg-slate-900/80 text-blue-300 px-3 py-1 rounded-full text-[11px] font-bold backdrop-blur-sm">
                      <ScanLine className="w-3.5 h-3.5 animate-pulse text-blue-400" />
                      <span>Align {cameraScanType === 'PASSPORT' ? 'Passport Data & MRZ' : 'Degree Transcript'} inside frame</span>
                    </div>

                    <p className="text-[10px] text-white/70 bg-black/60 px-2.5 py-1 rounded-md font-mono">
                      {cameraScanType === 'PASSPORT' ? 'ICAO Doc 9303 Optical Inspector' : 'Academic Record Document Alignment'}
                    </p>
                  </div>
                </>
              ) : (
                <div className="relative w-full h-full flex items-center justify-center bg-slate-950 p-2">
                  <img
                    src={capturedImage}
                    alt="Captured Scan"
                    className="max-h-full max-w-full object-contain rounded-xl"
                  />
                  <div className="absolute top-3 right-3 bg-slate-900/90 text-white text-[10px] font-bold font-mono px-2.5 py-1 rounded-lg border border-slate-700">
                    Image Frame Captured
                  </div>
                </div>
              )}

              <canvas ref={canvasRef} className="hidden" />
            </div>

            {/* Camera Controls & Fallback Sample Photos */}
            <div className="space-y-3">
              {cameraError && (
                <div className="p-3 bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 rounded-xl text-xs text-amber-800 dark:text-amber-300 font-medium">
                  {cameraError}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="flex items-center space-x-2">
                  <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Or simulate with sample:</span>
                  <button
                    type="button"
                    onClick={() => handleSamplePhotoSelect(cameraScanType)}
                    className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-bold rounded-xl border border-slate-200 dark:border-slate-700 transition-all flex items-center space-x-1.5 cursor-pointer"
                  >
                    <ImageIcon className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                    <span>Load Sample {cameraScanType === 'PASSPORT' ? 'Passport' : 'Transcript'}</span>
                  </button>
                </div>

                {!capturedImage ? (
                  <button
                    type="button"
                    onClick={handleCapturePhoto}
                    className="px-6 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 text-white font-extrabold text-xs uppercase tracking-wider flex items-center space-x-2 shadow-md active:scale-95 cursor-pointer"
                  >
                    <Camera className="w-4 h-4 text-white" />
                    <span>Capture Photo</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setCapturedImage(null);
                      setExtractedOcrResult(null);
                      startCamera();
                    }}
                    className="px-4 py-2.5 rounded-xl bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-xs flex items-center space-x-1.5 cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Retake Photo</span>
                  </button>
                )}
              </div>
            </div>

            {/* OCR Processing Indicator or Extracted Results Card */}
            {processingOcr && (
              <div className="bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 p-6 rounded-2xl flex flex-col items-center justify-center space-y-3 text-center">
                <RefreshCw className="w-8 h-8 text-blue-600 dark:text-blue-400 animate-spin" />
                <div>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">Running Neural OCR Parser...</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Extracting document metadata, MRZ lines, and issuing authority seals</p>
                </div>
              </div>
            )}

            {extractedOcrResult && !processingOcr && (
              <div className="bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 p-5 rounded-2xl space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-700">
                  <div className="flex items-center space-x-2 text-emerald-700 dark:text-emerald-400 font-bold text-xs">
                    <CheckCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    <span>OCR Extraction Complete ({extractedOcrResult.confidenceScore}% Confidence)</span>
                  </div>
                  <span className="font-mono text-[10px] bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-bold px-2.5 py-0.5 rounded-md">
                    OCR VERIFIED
                  </span>
                </div>

                {/* Extracted Fields Matrix */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  {cameraScanType === 'PASSPORT' ? (
                    <>
                      <div className="bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-200 dark:border-slate-800">
                        <span className="text-[10px] font-bold text-slate-400 uppercase">Full Name</span>
                        <p className="font-bold text-slate-900 dark:text-white mt-0.5 font-mono">{extractedOcrResult.fullName}</p>
                      </div>
                      <div className="bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-200 dark:border-slate-800">
                        <span className="text-[10px] font-bold text-slate-400 uppercase">Passport Number</span>
                        <p className="font-bold text-slate-900 dark:text-white mt-0.5 font-mono">{extractedOcrResult.passportNumber}</p>
                      </div>
                      <div className="bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-200 dark:border-slate-800">
                        <span className="text-[10px] font-bold text-slate-400 uppercase">Nationality</span>
                        <p className="font-bold text-slate-900 dark:text-white mt-0.5 font-mono">{extractedOcrResult.nationality}</p>
                      </div>
                      <div className="bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-200 dark:border-slate-800">
                        <span className="text-[10px] font-bold text-slate-400 uppercase">Passport Expiry</span>
                        <p className="font-bold text-emerald-700 dark:text-emerald-400 mt-0.5 font-mono">{extractedOcrResult.expiryDate}</p>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-200 dark:border-slate-800">
                        <span className="text-[10px] font-bold text-slate-400 uppercase">Institution</span>
                        <p className="font-bold text-slate-900 dark:text-white mt-0.5">{extractedOcrResult.institutionName}</p>
                      </div>
                      <div className="bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-200 dark:border-slate-800">
                        <span className="text-[10px] font-bold text-slate-400 uppercase">Degree Earned</span>
                        <p className="font-bold text-slate-900 dark:text-white mt-0.5">{extractedOcrResult.degreeTitle}</p>
                      </div>
                      <div className="bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-200 dark:border-slate-800">
                        <span className="text-[10px] font-bold text-slate-400 uppercase">Academic Honors / GPA</span>
                        <p className="font-bold text-emerald-700 dark:text-emerald-400 mt-0.5 font-mono">{extractedOcrResult.gpa}</p>
                      </div>
                      <div className="bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-200 dark:border-slate-800">
                        <span className="text-[10px] font-bold text-slate-400 uppercase">Graduation Year</span>
                        <p className="font-bold text-slate-900 dark:text-white mt-0.5 font-mono">{extractedOcrResult.graduationYear}</p>
                      </div>
                    </>
                  )}
                </div>

                <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                  {extractedOcrResult.verificationNotes}
                </p>

                {/* Confirm & Sync Action */}
                <div className="pt-2 flex justify-end space-x-3">
                  <button
                    type="button"
                    onClick={handleSaveOcrToProfile}
                    className="w-full sm:w-auto px-6 py-3 rounded-xl text-xs font-extrabold uppercase tracking-wider text-white bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 flex items-center justify-center space-x-2 shadow-md active:scale-95 cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4 text-blue-200" />
                    <span>Save to Vault & Sync to User Profile</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Credential Evaluation Bodies (WES, ZAB, IQAS) Tracking Pipeline */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-5 shadow-sm">
        <h4 className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">
          Credential Evaluation Body (ECA) Tracking Pipeline
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-xs">
          {[
            { body: 'WES (Canada)', desc: 'World Education Services', status: 'VERIFIED', color: 'text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/60' },
            { body: 'ZAB (Germany)', desc: 'Zentralstelle für ausländisches Bildungswesen', status: 'READY TO SUBMIT', color: 'text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-950/60' },
            { body: 'ECCTIS (UK)', desc: 'UK National Information Centre', status: 'OPTIONAL', color: 'text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60' },
            { body: 'ECE (USA)', desc: 'Educational Credential Evaluators', status: 'OPTIONAL', color: 'text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60' }
          ].map((item, idx) => (
            <div key={idx} className="bg-slate-50 dark:bg-slate-800/80 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-bold text-slate-900 dark:text-white">{item.body}</span>
                <span className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded-md border ${item.color}`}>
                  {item.status}
                </span>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="relative w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-5 text-slate-900 dark:text-white shadow-2xl">
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Upload Document for OCR Scan</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Supports PDF, JPG, PNG international scans</p>
            </div>

            <form onSubmit={handleSimulatedUpload} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Document Title</label>
                <input
                  type="text"
                  required
                  value={newDocTitle}
                  onChange={e => setNewDocTitle(e.target.value)}
                  placeholder="e.g. University Degree Transcript"
                  className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-900 dark:text-white focus:outline-none focus:border-blue-600 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Category</label>
                <select
                  value={newDocCategory}
                  onChange={e => setNewDocCategory(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-900 dark:text-white focus:outline-none focus:border-blue-600 font-medium cursor-pointer"
                >
                  <option value="PASSPORT" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">Passport Data Page</option>
                  <option value="TRANSCRIPT" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">Academic Transcript</option>
                  <option value="BANK_STATEMENT" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">Bank Statement / Proof of Funds</option>
                  <option value="EMPLOYMENT_LETTER" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">Employer Reference Letter</option>
                  <option value="CREDENTIAL_EVALUATION" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">WES / ZAB Credential Report</option>
                </select>
              </div>

              <div className="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-2xl p-6 text-center hover:border-blue-600 dark:hover:border-blue-400 transition-colors cursor-pointer bg-slate-50 dark:bg-slate-800/50">
                <UploadCloud className="w-8 h-8 text-blue-600 dark:text-blue-400 mx-auto mb-2" />
                <p className="text-xs text-slate-700 dark:text-slate-200 font-bold">Click or drag file to simulate scan</p>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1 font-medium">PDF, PNG up to 10MB</p>
              </div>

              <div className="flex justify-end space-x-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowUploadModal(false)}
                  className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={uploading}
                  className="px-5 py-2.5 rounded-xl text-xs font-extrabold uppercase tracking-wider text-white bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 flex items-center space-x-2 shadow-sm cursor-pointer"
                >
                  {uploading ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <ShieldCheck className="w-3.5 h-3.5" />}
                  <span>{uploading ? 'Parsing OCR...' : 'Start Automated Audit'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Export Signed PDF Dossier Modal */}
      <DossierExportModal
        isOpen={showExportModal}
        onClose={() => setShowExportModal(false)}
        userProfile={userProfile}
        documents={documents}
        selectedTargetCountry={selectedTarget}
      />
    </div>
  );
};
