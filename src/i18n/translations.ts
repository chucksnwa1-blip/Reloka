export type SupportedLanguage = 'en' | 'fr' | 'es' | 'de';

export interface LanguageOption {
  code: SupportedLanguage;
  name: string;
  nativeName: string;
  flag: string;
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇬🇧' },
  { code: 'fr', name: 'French', nativeName: 'Français', flag: '🇫🇷' },
  { code: 'es', name: 'Spanish', nativeName: 'Español', flag: '🇪🇸' },
  { code: 'de', name: 'German', nativeName: 'Deutsch', flag: '🇩🇪' },
];

export const translations: Record<SupportedLanguage, Record<string, string>> = {
  en: {
    // App Header & Branding
    'app.title': 'RELOKAENGINE',
    'app.tagline': 'AI-Native Global Migration & Placement Engine',
    'app.activeBadge': 'v1.0 ACTIVE',
    'header.target': 'Target:',
    'header.allDestinations': 'All Global Destinations',
    'header.selectLanguage': 'Select Language',
    'header.profile': 'Profile Settings',
    'header.proofOfFunds': 'Proof of Funds',

    // Navigation Tabs
    'nav.eligibility': 'Eligibility & Pathways',
    'nav.news': 'Global Mobility News',
    'nav.documents': 'Document & PoF Vault',
    'nav.directory': 'Accredited Placement',
    'nav.escrow': 'Escrow Marketplace',
    'nav.settlement': 'Post-Arrival Concierge',
    'nav.blog': 'Luxembourg & Reloka Guide',
    'nav.coach': 'AI Migration Coach',
    'nav.tutorials': 'Video Tutorials',
    'nav.system': 'System Architecture',

    // Nav Badges
    'badge.aiEngine': 'AI Engine',
    'badge.liveSearch': 'Live Search',
    'badge.ocr': 'OCR',
    'badge.protected': 'Protected',
    'badge.gemini': 'Gemini',
    'badge.api': 'API',
    'badge.luxGuide': '6 Guides',

    // Common Buttons & Actions
    'btn.inspectPathway': 'Inspect Pathway Details',
    'btn.viewChecklist': 'View Admission Checklist',
    'btn.requestBuddy': 'Request Expat Buddy Match',
    'btn.uploadDoc': 'Upload Document',
    'btn.applySponsorship': 'Apply for Sponsorship',
    'btn.searchPolicy': 'Run Grounded Live Search',
    'btn.startChat': 'Ask AI Migration Coach',
    'btn.close': 'Close',
    'btn.cancel': 'Cancel',
    'btn.save': 'Save Changes',
    'btn.editProfile': 'Edit Migration Profile',

    // Section Titles
    'section.eligibilityTitle': 'Global Immigration Eligibility Matrix',
    'section.eligibilityDesc': 'Real-time multi-jurisdictional visa score calculation & point breakdown',
    'section.groundedPolicyTitle': 'Live Government Policy & Embassy Processing Search',
    'section.groundedPolicyDesc': 'Powered by Google Search Grounding for live visa quota updates and processing times',
    'section.buddyMatchTitle': 'Expat Peer Buddy Matchmaking',
    'section.buddyMatchDesc': 'Connect directly with verified peer mentors in your destination city',

    // Document Hub
    'doc.vaultTitle': 'Document & Proof of Funds Vault',
    'doc.ocrNotice': 'Automated OCR extraction & verification compliant with IRCC / BAMF / Home Office',

    // Directory
    'dir.title': 'Accredited Educational & Employer Directory',
    'dir.universities': 'Universities & PSWP',
    'dir.employers': 'Sponsoring Employers',
    'dir.lawyers': 'Licensed Immigration Counsel',

    // Concierge
    'concierge.title': 'Post-Arrival Relocation & Settlement Concierge',
    'concierge.checklist': 'Arrival Action Checklist',
  },

  fr: {
    // App Header & Branding
    'app.title': 'RELOKAENGINE',
    'app.tagline': 'Moteur Mondial de Migration et de Placement IA',
    'app.activeBadge': 'v1.0 ACTIF',
    'header.target': 'Cible :',
    'header.allDestinations': 'Toutes les Destinations',
    'header.selectLanguage': 'Choisir la langue',
    'header.profile': 'Profil',
    'header.proofOfFunds': 'Preuve de Fonds',

    // Navigation Tabs
    'nav.eligibility': 'Éligibilité & Voies',
    'nav.news': 'Actualités Mobilité Mondiale',
    'nav.documents': 'Coffre Documents & Preuve',
    'nav.directory': 'Placement Accrédité',
    'nav.escrow': 'Marché Escrow Sécurisé',
    'nav.settlement': 'Conciergerie d\'Arrivée',
    'nav.blog': 'Guide Luxembourg & Reloka',
    'nav.coach': 'Coach IA Migration',
    'nav.tutorials': 'Tutoriels Vidéo',
    'nav.system': 'Architecture Système',

    // Nav Badges
    'badge.aiEngine': 'Moteur IA',
    'badge.liveSearch': 'Recherche Live',
    'badge.ocr': 'OCR',
    'badge.protected': 'Protégé',
    'badge.gemini': 'Gemini',
    'badge.api': 'API',
    'badge.luxGuide': '6 Guides',

    // Common Buttons & Actions
    'btn.inspectPathway': 'Inspecter le parcours',
    'btn.viewChecklist': 'Voir la liste de contrôle',
    'btn.requestBuddy': 'Demander un Expat Buddy',
    'btn.uploadDoc': 'Téléverser un document',
    'btn.applySponsorship': 'Postuler au parrainage',
    'btn.searchPolicy': 'Lancer la recherche en direct',
    'btn.startChat': 'Poser une question à l\'IA',
    'btn.close': 'Fermer',
    'btn.cancel': 'Annuler',
    'btn.save': 'Enregistrer',
    'btn.editProfile': 'Modifier le profil',

    // Section Titles
    'section.eligibilityTitle': 'Matrice d\'Éligibilité d\'Immigration',
    'section.eligibilityDesc': 'Calcul de score de visa multi-juridictionnel en temps réel',
    'section.groundedPolicyTitle': 'Recherche des politiques & délais d\'ambassade',
    'section.groundedPolicyDesc': 'Propulsé par Google Search Grounding pour des mises à jour officielles',
    'section.buddyMatchTitle': 'Jumelage de mentors expatriés',
    'section.buddyMatchDesc': 'Connectez-vous directement avec des mentors expatriés vérifiés',

    // Document Hub
    'doc.vaultTitle': 'Coffre-fort de documents et preuves financières',
    'doc.ocrNotice': 'Extraction OCR automatisée et vérification conforme aux normes officielles',

    // Directory
    'dir.title': 'Annuaire accrédité d\'établissements et d\'employeurs',
    'dir.universities': 'Universités & Permis Post-Études',
    'dir.employers': 'Employeurs Parrains',
    'dir.lawyers': 'Avocats en immigration',

    // Concierge
    'concierge.title': 'Conciergerie d\'installation et réinstallation',
    'concierge.checklist': 'Liste de contrôle d\'arrivée',
  },

  es: {
    // App Header & Branding
    'app.title': 'RELOKAENGINE',
    'app.tagline': 'Motor Global de Migración y Ubicación Nativo de IA',
    'app.activeBadge': 'v1.0 ACTIVO',
    'header.target': 'Destino:',
    'header.allDestinations': 'Todos los Destinos',
    'header.selectLanguage': 'Seleccionar Idioma',
    'header.profile': 'Ajustes de Perfil',
    'header.proofOfFunds': 'Prueba de Fondos',

    // Navigation Tabs
    'nav.eligibility': 'Elegibilidad y Vías',
    'nav.news': 'Noticias de Movilidad Global',
    'nav.documents': 'Bóveda de Documentos',
    'nav.directory': 'Ubicación Acreditada',
    'nav.escrow': 'Mercado en Garantía',
    'nav.settlement': 'Conserjería de Llegada',
    'nav.blog': 'Guía Luxemburgo & Reloka',
    'nav.coach': 'Coaching IA de Migración',
    'nav.tutorials': 'Tutoriales en Video',
    'nav.system': 'Arquitectura del Sistema',

    // Nav Badges
    'badge.aiEngine': 'Motor IA',
    'badge.liveSearch': 'Búsqueda Live',
    'badge.ocr': 'OCR',
    'badge.protected': 'Protegido',
    'badge.gemini': 'Gemini',
    'badge.api': 'API',
    'badge.luxGuide': '6 Guías',

    // Common Buttons & Actions
    'btn.inspectPathway': 'Inspeccionar vía de visado',
    'btn.viewChecklist': 'Ver lista de requisitos',
    'btn.requestBuddy': 'Solicitar Expat Buddy',
    'btn.uploadDoc': 'Subir documento',
    'btn.applySponsorship': 'Solicitar patrocinio',
    'btn.searchPolicy': 'Buscar política en vivo',
    'btn.startChat': 'Consultar con el Coach IA',
    'btn.close': 'Cerrar',
    'btn.cancel': 'Cancelar',
    'btn.save': 'Guardar cambios',
    'btn.editProfile': 'Editar perfil migratorio',

    // Section Titles
    'section.eligibilityTitle': 'Matriz de Elegibilidad de Inmigración Global',
    'section.eligibilityDesc': 'Cálculo de puntaje de visado en tiempo real',
    'section.groundedPolicyTitle': 'Búsqueda de políticas de visado y tiempos consulares',
    'section.groundedPolicyDesc': 'Con tecnología Google Search Grounding para actualizaciones oficiales en tiempo real',
    'section.buddyMatchTitle': 'Emparejamiento con Mentores Expatriados',
    'section.buddyMatchDesc': 'Conéctese directamente con mentores verificados en su ciudad de destino',

    // Document Hub
    'doc.vaultTitle': 'Bóveda de Documentos y Verificación Financiera',
    'doc.ocrNotice': 'Extracción automatizada OCR y verificación compatible con organismos oficiales',

    // Directory
    'dir.title': 'Directorio Acreditado de Universidades y Empleadores',
    'dir.universities': 'Universidades y Permiso Post-Estudios',
    'dir.employers': 'Empleadores Patrocinadores',
    'dir.lawyers': 'Abogados de Inmigración',

    // Concierge
    'concierge.title': 'Conserjería de Asentamiento y Reubicación',
    'concierge.checklist': 'Lista de Tareas de Llegada',
  },

  de: {
    // App Header & Branding
    'app.title': 'RELOKAENGINE',
    'app.tagline': 'KI-gestützte globale Migrations- und Vermittlungsplattform',
    'app.activeBadge': 'v1.0 AKTIV',
    'header.target': 'Zielort:',
    'header.allDestinations': 'Alle weltweiten Zielorte',
    'header.selectLanguage': 'Sprache auswählen',
    'header.profile': 'Profil-Einstellungen',
    'header.proofOfFunds': 'Finanznachweis',

    // Navigation Tabs
    'nav.eligibility': 'Eignung & Visazuweisung',
    'nav.news': 'Globale Mobilitäts-News',
    'nav.documents': 'Dokumenten-Tresor',
    'nav.directory': 'Akkreditierte Partner',
    'nav.escrow': 'Treuhand-Marktplatz',
    'nav.settlement': 'Ankunfts-Concierge',
    'nav.blog': 'Luxemburg & Reloka Ratgeber',
    'nav.coach': 'KI-Migrations Coach',
    'nav.tutorials': 'Video-Anleitungen',
    'nav.system': 'Systemarchitektur',

    // Nav Badges
    'badge.aiEngine': 'KI-Engine',
    'badge.liveSearch': 'Live-Suche',
    'badge.ocr': 'OCR',
    'badge.protected': 'Geschützt',
    'badge.gemini': 'Gemini',
    'badge.api': 'API',
    'badge.luxGuide': '6 Leitfäden',

    // Common Buttons & Actions
    'btn.inspectPathway': 'Details zum Visum anzeigen',
    'btn.viewChecklist': 'Zulassungs-Checkliste anzeigen',
    'btn.requestBuddy': 'Expat-Buddy anfordern',
    'btn.uploadDoc': 'Dokument hochladen',
    'btn.applySponsorship': 'Sponsoring beantragen',
    'btn.searchPolicy': 'Echtzeit-Politiksuche',
    'btn.startChat': 'KI-Coach fragen',
    'btn.close': 'Schließen',
    'btn.cancel': 'Abbrechen',
    'btn.save': 'Speichern',
    'btn.editProfile': 'Migrationsprofil bearbeiten',

    // Section Titles
    'section.eligibilityTitle': 'Globale Einwanderungs-Eignungsmatrix',
    'section.eligibilityDesc': 'Echtzeit-Punktewertung für Visa in verschiedenen Ländern',
    'section.groundedPolicyTitle': 'Aktuelle Behörden- & Botschaftszeiten-Suche',
    'section.groundedPolicyDesc': 'Unterstützt von Google Search Grounding für aktuelle Richtlinien',
    'section.buddyMatchTitle': 'Expat-Mentor Vermittlung',
    'section.buddyMatchDesc': 'Direkter Kontakt zu verifizierten Mentoren in Ihrer Zielstadt',

    // Document Hub
    'doc.vaultTitle': 'Dokumenten- und Finanznachweis-Tresor',
    'doc.ocrNotice': 'Automatische OCR-Extraktion gemäß behördlichen Standards',

    // Directory
    'dir.title': 'Akkreditiertes Hochschul- & Arbeitgeberverzeichnis',
    'dir.universities': 'Universitäten & Arbeitserlaubnisse',
    'dir.employers': 'Sponsor-Arbeitgeber',
    'dir.lawyers': 'Zugelassene Anwälte',

    // Concierge
    'concierge.title': 'Ankunfts- & Ansiedlungs-Concierge',
    'concierge.checklist': 'Ankunfts-Checkliste',
  }
};
