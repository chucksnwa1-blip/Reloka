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
    'app.title': 'RELOKA',
    'app.tagline': 'Simple Immigration & Visa Guide',
    'header.target': 'Country:',
    'header.allDestinations': 'All 10 Countries',
    'header.selectLanguage': 'Select Language',
    'header.profile': 'Your Details',
    'header.proofOfFunds': 'Money You Need to Show',

    'nav.home': 'Home',
    'nav.eligibility': 'Check Eligibility',
    'nav.journey': 'Step-by-Step Guide',
    'nav.roadmap': 'My Roadmap (PDF)',
    'nav.news': 'Immigration News',
    'nav.documents': 'My Documents',
    'nav.directory': 'Schools & Employers',
    'nav.blog': 'Guides',
    'nav.coach': 'Ask a Question',
    'nav.avoidScams': 'Avoid Scams',
    'nav.tutorials': 'Videos',
    'nav.about': 'About',
    'nav.contact': 'Contact',

    'btn.inspectPathway': 'See Route Details',
    'btn.viewChecklist': 'See Document Checklist',
    'btn.uploadDoc': 'Upload Document',
    'btn.searchPolicy': 'Refresh Official Rules',
    'btn.startChat': 'Ask a Question',
    'btn.close': 'Close',
    'btn.cancel': 'Cancel',
    'btn.save': 'Save Changes',
    'btn.editProfile': 'Edit Your Details',

    'section.eligibilityTitle': 'Check Your Eligibility',
    'section.eligibilityDesc': 'Compare official visa routes across 10 countries based on your details',
    'section.groundedPolicyTitle': 'Official Rules & Fee Check',
    'section.groundedPolicyDesc': 'Checked directly against official government immigration websites',

    'doc.vaultTitle': 'My Documents & Money Checklist',
    'doc.ocrNotice': 'Store your passport, bank statement, and school papers in one place',

    'dir.title': 'Universities & Sponsoring Employers',
    'dir.universities': 'Universities',
    'dir.employers': 'Sponsoring Employers',
    'dir.lawyers': 'Legal Help (Coming soon)'
  },

  fr: {
    'app.title': 'RELOKA',
    'app.tagline': 'Guide Simple pour Émigrer',
    'header.target': 'Pays :',
    'header.allDestinations': 'Les 10 Pays',
    'header.selectLanguage': 'Choisir la langue',
    'header.profile': 'Vos Informations',
    'header.proofOfFunds': 'Argent Requis',

    'nav.home': 'Accueil',
    'nav.eligibility': 'Vérifier votre éligibilité',
    'nav.journey': 'Guide étape par étape',
    'nav.roadmap': 'Mon Plan PDF',
    'nav.news': 'Actualités Immigration',
    'nav.documents': 'Mes Documents',
    'nav.directory': 'Écoles & Employeurs',
    'nav.blog': 'Guides',
    'nav.coach': 'Poser une Question',
    'nav.avoidScams': 'Éviter les arnaques',
    'nav.tutorials': 'Vidéos',
    'nav.about': 'À propos',
    'nav.contact': 'Contact',

    'btn.inspectPathway': 'Voir les détails',
    'btn.viewChecklist': 'Voir la liste',
    'btn.uploadDoc': 'Ajouter un document',
    'btn.searchPolicy': 'Actualiser les règles',
    'btn.startChat': 'Poser une Question',
    'btn.close': 'Fermer',
    'btn.cancel': 'Annuler',
    'btn.save': 'Enregistrer',
    'btn.editProfile': 'Modifier vos infos',

    'section.eligibilityTitle': 'Vérifier votre éligibilité',
    'section.eligibilityDesc': 'Comparez les visas officiels dans 10 pays selon votre profil',
    'section.groundedPolicyTitle': 'Règles Officielles & Frais',
    'section.groundedPolicyDesc': 'Vérifié sur les sites officiels des gouvernements',

    'doc.vaultTitle': 'Mes Documents & Budget',
    'doc.ocrNotice': 'Gardez votre passeport, relevé bancaire et diplômes au même endroit',

    'dir.title': 'Universités & Employeurs',
    'dir.universities': 'Universités',
    'dir.employers': 'Employeurs',
    'dir.lawyers': 'Aide juridique (Bientôt)'
  },

  es: {
    'app.title': 'RELOKA',
    'app.tagline': 'Guía Simple de Inmigración',
    'header.target': 'País:',
    'header.allDestinations': 'Los 10 Países',
    'header.selectLanguage': 'Seleccionar Idioma',
    'header.profile': 'Tus Datos',
    'header.proofOfFunds': 'Dinero Requerido',

    'nav.home': 'Inicio',
    'nav.eligibility': 'Verificar Elegibilidad',
    'nav.journey': 'Guía paso a paso',
    'nav.roadmap': 'Mi Hoja de Ruta PDF',
    'nav.news': 'Noticias de Inmigración',
    'nav.documents': 'Mis Documentos',
    'nav.directory': 'Escuelas y Empleadores',
    'nav.blog': 'Guías',
    'nav.coach': 'Hacer una Pregunta',
    'nav.avoidScams': 'Evitar estafas',
    'nav.tutorials': 'Videos',
    'nav.about': 'Acerca de',
    'nav.contact': 'Contacto',

    'btn.inspectPathway': 'Ver detalles de la ruta',
    'btn.viewChecklist': 'Ver lista de documentos',
    'btn.uploadDoc': 'Subir documento',
    'btn.searchPolicy': 'Actualizar reglas oficiales',
    'btn.startChat': 'Hacer una Pregunta',
    'btn.close': 'Cerrar',
    'btn.cancel': 'Cancelar',
    'btn.save': 'Guardar cambios',
    'btn.editProfile': 'Editar tus datos',

    'section.eligibilityTitle': 'Verificar Elegibilidad',
    'section.eligibilityDesc': 'Compara rutas oficiales de visa en 10 países según tus datos',
    'section.groundedPolicyTitle': 'Reglas Oficiales y Tarifas',
    'section.groundedPolicyDesc': 'Consultado directamente en sitios web oficiales de gobiernos',

    'doc.vaultTitle': 'Mis Documentos y Dinero Requerido',
    'doc.ocrNotice': 'Guarda tu pasaporte, estado de cuenta y títulos en un solo lugar',

    'dir.title': 'Universidades y Empleadores',
    'dir.universities': 'Universidades',
    'dir.employers': 'Empleadores',
    'dir.lawyers': 'Ayuda legal (Próximamente)'
  },

  de: {
    'app.title': 'RELOKA',
    'app.tagline': 'Einfacher Leitfaden zum Auswandern',
    'header.target': 'Zielland:',
    'header.allDestinations': 'Alle 10 Länder',
    'header.selectLanguage': 'Sprache auswählen',
    'header.profile': 'Deine Angaben',
    'header.proofOfFunds': 'Benötigtes Geld',

    'nav.home': 'Startseite',
    'nav.eligibility': 'Eignung prüfen',
    'nav.journey': 'Schritt-für-Schritt-Plan',
    'nav.roadmap': 'Mein PDF-Fahrplan',
    'nav.news': 'Einwanderungs-News',
    'nav.documents': 'Meine Dokumente',
    'nav.directory': 'Unis & Arbeitgeber',
    'nav.blog': 'Leitfäden',
    'nav.coach': 'Frage stellen',
    'nav.avoidScams': 'Betrug vermeiden',
    'nav.tutorials': 'Videos',
    'nav.about': 'Über uns',
    'nav.contact': 'Kontakt',

    'btn.inspectPathway': 'Details zur Route',
    'btn.viewChecklist': 'Dokumentenliste ansehen',
    'btn.uploadDoc': 'Dokument hochladen',
    'btn.searchPolicy': 'Offizielle Regeln aktualisieren',
    'btn.startChat': 'Frage stellen',
    'btn.close': 'Schließen',
    'btn.cancel': 'Abbrechen',
    'btn.save': 'Speichern',
    'btn.editProfile': 'Angaben bearbeiten',

    'section.eligibilityTitle': 'Eignung prüfen',
    'section.eligibilityDesc': 'Vergleiche offizielle Visa-Wege in 10 Ländern anhand deiner Angaben',
    'section.groundedPolicyTitle': 'Offizielle Regeln & Gebühren',
    'section.groundedPolicyDesc': 'Direkt von offiziellen Regierungsseiten geprüft',

    'doc.vaultTitle': 'Meine Dokumente & Nachweise',
    'doc.ocrNotice': 'Bewahre Reisepass, Kontoauszug und Zeugnisse sicher an einem Ort auf',

    'dir.title': 'Universitäten & Arbeitgeber',
    'dir.universities': 'Universitäten',
    'dir.employers': 'Arbeitgeber',
    'dir.lawyers': 'Rechtshilfe (Demnächst)'
  }
};
