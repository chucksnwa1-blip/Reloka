import { BlogPost } from '../types';

export const BLOG_POSTS: BlogPost[] = [
  // 1. Luxembourg Upskill & Vocational Training Programs
  {
    id: 'lux-upskill-training-programs',
    tabKey: 'upskill',
    title: 'Guide to Luxembourg Job Training & Study Leave',
    subtitle: 'How workers in Luxembourg can get paid time off for training and free job courses',
    author: 'Reloka Editorial Guide',
    authorRole: 'Information compiled from official Luxembourg government portals',
    readTime: '6 min read',
    publishDate: 'Last checked: Dec 7, 2026',
    category: 'Work & Training',
    country: 'LUX',
    heroBadge: 'Luxembourg Guide',
    summary:
      'Luxembourg helps workers learn new job skills through paid training leave (Congé individuel de formation) and courses listed on lifelong-learning.lu. Check guichet.public.lu for current hours, limits, and rules.',
    keyTakeaways: [
      'Paid training leave lets eligible workers take up to 20 paid days over their career (check guichet.public.lu for exact conditions).',
      'Employers can apply for state reimbursement of wages paid during approved training days.',
      'The official portal lifelong-learning.lu lists thousands of certified training courses across finance, technology, trades, and languages.',
      'Jobseekers registered with ADEM can check free training options like digital and green-skills courses.',
      'Course costs not paid by an employer may be claimed as work expenses on your annual Luxembourg tax form — check impotsdirects.public.lu.'
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: 'Check Your Work Eligibility',
        description:
          'You normally need at least 6 months with your current Luxembourg employer and registration with Luxembourg social security (CCSS). Cross-border workers can also qualify.',
        tips: 'Self-employed workers registered with CCSS can also check current rules on guichet.public.lu.',
        actionTag: 'Step 1'
      },
      {
        stepNumber: 2,
        title: 'Pick an Approved Course on Lifelong-Learning.lu',
        description:
          'Browse the national lifelong-learning.lu portal for approved training providers, such as the House of Training, LLLC, or University of Luxembourg Competence Centre.',
        tips: 'Popular options include finance compliance, software skills, and French, German, or Luxembourgish language classes.',
        actionTag: 'Step 2'
      },
      {
        stepNumber: 3,
        title: 'Submit Your Paid Training Leave Form',
        description:
          'Complete the official form on guichet.public.lu at least 2 months before your course starts and have your employer sign it.',
        tips: 'Usually 8 hours of approved training equals 1 working day of leave, up to the official career limit.',
        actionTag: 'Step 3'
      },
      {
        stepNumber: 4,
        title: 'Finish the Course and Keep Your Certificate',
        description:
          'Attend the sessions and ask the school for an official attendance certificate.',
        tips: 'Keep receipts for fees and books in case you can claim them on your tax return.',
        actionTag: 'Step 4'
      },
      {
        stepNumber: 5,
        title: 'Employer Claims Salary Reimbursement',
        description:
          'Your employer sends your attendance certificate and pay slips to the Ministry department to claim the state reimbursement.',
        tips: 'Check guichet.public.lu for the current hourly wage cap.',
        actionTag: 'Step 5'
      }
    ],
    officialLinks: [
      {
        label: 'Lifelong-Learning.lu Official Portal',
        url: 'https://www.lifelong-learning.lu',
        authority: 'INFPC & Ministry of Education',
        description: 'Official directory of approved job training courses in Luxembourg.',
        isGovernment: true
      },
      {
        label: 'Individual Training Leave Rules (Guichet.lu)',
        url: 'https://guichet.public.lu/en/citoyens/travail-emploi/formation-continue/conges-formation.html',
        authority: 'Guichet.lu (Luxembourg Government)',
        description: 'Official rules, limits, and forms for paid training leave.',
        isGovernment: true
      },
      {
        label: 'ADEM Employment & Training Portal',
        url: 'https://adem.public.lu/en.html',
        authority: 'ADEM Luxembourg',
        description: 'Jobseeker support and skills training programs in Luxembourg.',
        isGovernment: true
      }
    ],
    contentSections: [
      {
        heading: 'Why Training Support Matters in Luxembourg',
        paragraphs: [
          'Luxembourg employs residents as well as daily commuters from France, Germany, and Belgium. Official state training support helps workers keep up with new skills in banking, technology, trades, and local languages.',
          'Always confirm current reimbursement percentages, hour caps, and deadlines on guichet.public.lu before enrolling.'
        ],
        highlightStats: [
          { label: 'Career Leave Limit', value: 'Up to 20 Days', subtext: 'Confirm current hours on guichet.public.lu' },
          { label: 'State Portal', value: 'lifelong-learning.lu', subtext: 'Approved training courses' },
          { label: 'Official Forms', value: 'guichet.public.lu', subtext: 'Government rules & forms' }
        ]
      }
    ],
    faqs: [
      {
        question: 'Can cross-border workers use Luxembourg training leave?',
        answer:
          'Yes, workers insured under Luxembourg social security (CCSS) who meet seniority rules on guichet.public.lu can generally apply even if they live across the border.'
      },
      {
        question: 'Does the course have to match my current job?',
        answer:
          'No, approved personal career development and language courses can qualify under the rules shown on guichet.public.lu.'
      }
    ],
    interactiveToolType: 'upskill-calculator'
  },

  // 2. Luxembourg EU Blue Card
  {
    id: 'lux-eu-blue-card-pathway',
    tabKey: 'blue-card',
    title: 'Guide to the Luxembourg EU Blue Card',
    subtitle: 'Official salary rule (€65,652 EUR/year as checked on guichet.public.lu), work contract rules, and application steps',
    author: 'Reloka Editorial Guide',
    authorRole: 'Information compiled from Guichet.lu',
    readTime: '7 min read',
    publishDate: 'Last checked: Dec 7, 2026',
    category: 'Work Visas',
    country: 'LUX',
    heroBadge: 'Requires Job Offer',
    summary:
      'The Luxembourg EU Blue Card is for skilled workers who already have a confirmed job offer from a Luxembourg employer. As confirmed on guichet.public.lu (updated March 2026), the minimum gross annual salary is €65,652 EUR/year (€80 EUR fee).',
    keyTakeaways: [
      'Minimum gross salary listed on guichet.public.lu: €65,652 EUR/year (updated March 3, 2026). Always verify current rates on guichet.public.lu.',
      'You must already have a signed job contract or binding offer of at least 6 months from a Luxembourg company.',
      'You normally need a university degree (at least 3 years) or qualifying relevant experience for certain IT roles.',
      'Government application fee is €80 EUR, and processing usually takes up to 3 months once submitted.',
      'After receiving your temporary authorization to stay, you apply for a Type D visa if your nationality requires one.'
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: 'Get a Job Offer in Luxembourg First',
        description:
          'Secure a signed work contract of at least 6 months paying at least €65,652 EUR/year before applying.',
        tips: 'Without a job offer, you cannot apply for the Luxembourg EU Blue Card.',
        actionTag: 'Step 1'
      },
      {
        stepNumber: 2,
        title: 'Prepare Your Degree & Police Check',
        description:
          'Gather your passport, university diploma, CV, and recent police clearance certificate with certified translations if needed.',
        tips: 'Check guichet.public.lu for which countries need apostille or legalisation stamps.',
        actionTag: 'Step 2'
      },
      {
        stepNumber: 3,
        title: 'Apply for Temporary Authorization to Stay',
        description:
          'Submit the application to Luxembourg’s Ministry of Home Affairs (General Department of Immigration) and pay the €80 EUR fee.',
        tips: 'Standard processing can take up to 3 months. Wait for written approval before travelling.',
        actionTag: 'Step 3'
      },
      {
        stepNumber: 4,
        title: 'Get Your Entry Visa (If Required)',
        description:
          'Use your approval letter to apply for a Type D entry visa at the Luxembourg or representing embassy before the deadline.',
        tips: 'Travel to Luxembourg within 90 days of visa/authorization rules.',
        actionTag: 'Step 4'
      },
      {
        stepNumber: 5,
        title: 'Register at Your Town Hall (Commune)',
        description:
          'Within 3 working days of arriving, declare your address at your local town hall, complete the medical check, and apply for your Blue Card.',
        tips: 'The residence card is normally valid for up to 4 years or the length of your work contract plus 3 months.',
        actionTag: 'Step 5'
      }
    ],
    officialLinks: [
      {
        label: 'Guichet.lu — EU Blue Card Official Page',
        url: 'https://guichet.public.lu/en/citoyens/immigration/plus-3-mois/ressortissant-tiers/salarie-hautement-qualifie/carte-bleue-europeenne.html',
        authority: 'Luxembourg Government (guichet.public.lu)',
        description: 'Official salary threshold (€65,652 EUR/year), €80 fee, required documents, and rules.',
        isGovernment: true
      },
      {
        label: 'Luxembourg Immigration Portal (gouvernement.lu)',
        url: 'https://gouvernement.lu/en.html',
        authority: 'Government of the Grand Duchy of Luxembourg',
        description: 'Official government announcements and legal updates.',
        isGovernment: true
      }
    ],
    contentSections: [
      {
        heading: 'Key Facts Confirmed from Official Luxembourg Sources',
        paragraphs: [
          'Unlike points-based visas where you can apply alone, the Luxembourg EU Blue Card strictly requires a job contract first.',
          'Salary rules are adjusted periodically based on Luxembourg average wages. Check guichet.public.lu right before signing your contract or submitting forms.'
        ],
        highlightStats: [
          { label: 'Salary Threshold', value: '€65,652 / yr', subtext: 'Confirmed on guichet.public.lu' },
          { label: 'Application Fee', value: '€80 EUR', subtext: 'Standard authorization fee' },
          { label: 'Processing Time', value: 'Up to 3 Months', subtext: 'Check guichet.public.lu' }
        ],
        callout: {
          type: 'success',
          title: 'Important: Check Job Offer Requirement',
          text: 'Do not pay agents for a Luxembourg Blue Card unless you already have a genuine job offer from an employer in Luxembourg.'
        }
      }
    ],
    faqs: [
      {
        question: 'Can I get a Luxembourg EU Blue Card without a job offer?',
        answer:
          'No. You must already have a signed work contract or binding offer of at least 6 months from a Luxembourg employer.'
      },
      {
        question: 'What is the current salary rule?',
        answer:
          'Guichet.lu lists €65,652 EUR gross per year (updated March 3, 2026). Always verify the latest figure on guichet.public.lu before applying.'
      }
    ],
    interactiveToolType: 'blue-card-checker'
  },

  // 3. Housing & Free Public Transit
  {
    id: 'lux-housing-commuter-guichet-guide',
    tabKey: 'housing',
    title: 'Housing, Arrival Registration & Free Public Transport',
    subtitle: 'Registering your address within 3 days, getting your social security number, and riding buses, trams, and trains free in Luxembourg',
    author: 'Reloka Editorial Guide',
    authorRole: 'Information compiled from Guichet.lu & Mobiliteit.lu',
    readTime: '6 min read',
    publishDate: 'Last checked: Dec 7, 2026',
    category: 'Settling In',
    country: 'LUX',
    heroBadge: 'Arrival Steps',
    summary:
      'Once you arrive in Luxembourg, your first legal step is registering your address at your local town hall (commune) within 3 working days. Public trains, trams, and buses inside Luxembourg are free.',
    keyTakeaways: [
      'Second-class public trains, trams, and buses across Luxembourg are free for everyone.',
      'You must declare your arrival at your local town hall (commune) within 3 working days of arriving.',
      'Landlords usually ask for 2–3 months deposit. If needed, check the state rental deposit help on logement.gouvernement.lu.',
      'Some workers choose to live in nearby towns in France, Germany, or Belgium, though non-EU permit rules vary — check guichet.public.lu first.',
      'You will receive your 13-digit national ID number (Matricule) and CNS health card after registering.'
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: 'Decide Where to Live',
        description:
          'Most non-EU visa holders must reside inside Luxembourg. Check your residence permit rules on guichet.public.lu before signing any lease outside the country.',
        actionTag: 'Step 1'
      },
      {
        stepNumber: 2,
        title: 'Arrange Your Lease & Deposit',
        description:
          'Landlords typically request work contracts, pay slips, and a deposit. Check logement.gouvernement.lu for tenant protections and state deposit guarantee rules.',
        actionTag: 'Step 2'
      },
      {
        stepNumber: 3,
        title: 'Register at Your Local Commune Within 3 Days',
        description:
          'Visit your municipal town hall (or Bierger-Center in Luxembourg City) with your passport, lease, and entry authorization.',
        actionTag: 'Step 3'
      },
      {
        stepNumber: 4,
        title: 'Use Free Public Transport',
        description:
          'Download the official Mobilitéit.lu app for bus, tram, and train times. No ticket is needed for 2nd class travel inside Luxembourg.',
        actionTag: 'Step 4'
      },
      {
        stepNumber: 5,
        title: 'Check Your Health Insurance (CNS)',
        description:
          'Your employer registers you with social security (CCSS) so you receive your CNS health card and tax card.',
        actionTag: 'Step 5'
      }
    ],
    officialLinks: [
      {
        label: 'Guichet.lu — Arrival Steps in Luxembourg',
        url: 'https://guichet.public.lu/en/citoyens/citoyennete/installation-luxembourg/demarches-arrivee.html',
        authority: 'Luxembourg Government',
        description: 'Official arrival checklist and commune registration rules.',
        isGovernment: true
      },
      {
        label: 'Mobilitéit.lu — Free Public Transport',
        url: 'https://www.mobiliteit.lu/en',
        authority: 'Ministry of Mobility',
        description: 'Train, tram, and bus schedules across Luxembourg.',
        isGovernment: true
      },
      {
        label: 'CNS — National Health Fund',
        url: 'https://cns.public.lu/en.html',
        authority: 'Caisse Nationale de Santé',
        description: 'Official health insurance rules and reimbursements.',
        isGovernment: true
      }
    ],
    contentSections: [
      {
        heading: 'Important First-Week Tips',
        paragraphs: [
          'Keep paper copies of your signed lease, passport, and authorization letter ready when visiting the commune.',
          'Always check official government links before paying deposits to private landlords you have not verified.'
        ],
        highlightStats: [
          { label: '2nd Class Transit', value: '€0 (Free)', subtext: 'Inside Luxembourg' },
          { label: 'Arrival Registration', value: 'Within 3 Days', subtext: 'At local town hall' },
          { label: 'Official Portal', value: 'guichet.public.lu', subtext: 'Citizen guide' }
        ]
      }
    ],
    faqs: [
      {
        question: 'Do I need a ticket for buses or trams in Luxembourg?',
        answer: 'No. Second-class public buses, trams, and trains inside Luxembourg are free.'
      },
      {
        question: 'What is the Matricule number?',
        answer: 'It is your 13-digit national identification number used for health care, work, and taxes.'
      }
    ],
    interactiveToolType: 'housing-checklist'
  },

  // 4. Banking & Tax Basics
  {
    id: 'lux-banking-pof-tax-guide',
    tabKey: 'banking',
    title: 'Banking, Money Rules & Taxes in Luxembourg',
    subtitle: 'Opening a bank account, understanding tax classes, and checking official money requirements',
    author: 'Reloka Editorial Guide',
    authorRole: 'Information compiled from Guichet.lu & ACD Tax Portal',
    readTime: '6 min read',
    publishDate: 'Last checked: Dec 7, 2026',
    category: 'Banking & Taxes',
    country: 'LUX',
    heroBadge: 'Money & Tax',
    summary:
      'Once registered in Luxembourg, you will need a local bank account and a tax card. Check impotsdirects.public.lu for current tax classes and guichet.public.lu for financial rules.',
    keyTakeaways: [
      'Retail banks in Luxembourg include Spuerkeess (BCEE), BGL BNP Paribas, BIL, and POST Finance.',
      'Visa money requirements vary by permit type (student, private reasons, or work). Check guichet.public.lu for your exact visa.',
      'Luxembourg has three main income tax classes (Class 1, Class 1a, and Class 2) managed by the Direct Tax Administration (ACD).',
      'Employers can apply for the impatriate tax rules for eligible specialists hired from abroad — check guichet.public.lu for current salary minimums.'
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: 'Open a Local Bank Account',
        description:
          'Bring your passport, work contract, and residence registration certificate from your commune to open an account and set up LuxTrust.',
        actionTag: 'Step 1'
      },
      {
        stepNumber: 2,
        title: 'Confirm Money Requirements for Your Visa',
        description:
          'If your permit requires proof of savings, check the current monthly or annual amount directly on guichet.public.lu before transferring money.',
        actionTag: 'Step 2'
      },
      {
        stepNumber: 3,
        title: 'Check Your Electronic Tax Card',
        description:
          'After registration, the tax office sends your tax withholding card so your employer deducts the right amount.',
        actionTag: 'Step 3'
      }
    ],
    officialLinks: [
      {
        label: 'Direct Tax Administration (ACD)',
        url: 'https://impotsdirects.public.lu/en.html',
        authority: 'Luxembourg Tax Office',
        description: 'Official tax brackets, classes, and tax forms.',
        isGovernment: true
      },
      {
        label: 'Guichet.lu — Impatriate Tax Rules',
        url: 'https://guichet.public.lu/en/entreprises/ressources-humaines/remuneration/regime-impatries.html',
        authority: 'Guichet.lu (Luxembourg Government)',
        description: 'Official eligibility conditions for skilled workers hired from abroad.',
        isGovernment: true
      }
    ],
    contentSections: [
      {
        heading: 'Always Check Official Thresholds Before Applying',
        paragraphs: [
          'Tax brackets, minimum wage figures, and visa living-cost amounts are indexed in Luxembourg and change when national indexes move.',
          'Use the official government portals above rather than old blog posts when planning your budget.'
        ]
      }
    ],
    faqs: [
      {
        question: 'Can I open a Luxembourg bank account before I arrive?',
        answer: 'Some banks allow pre-application if you have a signed Luxembourg job contract, though final activation usually requires your residence paper.'
      }
    ],
    interactiveToolType: 'tax-estimator'
  },

  // 5. Family & Schooling
  {
    id: 'lux-family-schooling-integration-guide',
    tabKey: 'family-school',
    title: 'Moving with Family, State Schools & Childcare Help',
    subtitle: 'Public European schools, family work rights, childcare vouchers, and language classes in Luxembourg',
    author: 'Reloka Editorial Guide',
    authorRole: 'Information compiled from MENJE, Guichet.lu & CAE',
    readTime: '6 min read',
    publishDate: 'Last checked: Dec 7, 2026',
    category: 'Family & Schools',
    country: 'LUX',
    heroBadge: 'Family Guide',
    summary:
      'Luxembourg offers tuition-free state schools (including Public European Schools with English, French, and German sections), state childcare help (CSA), and monthly child benefits for eligible residents.',
    keyTakeaways: [
      'Family members joining eligible skilled workers can apply to work in Luxembourg once their residence permit is issued (check guichet.public.lu).',
      'Luxembourg runs tuition-free Public European Schools alongside local trilingual state schools.',
      'The Chèque-Service Accueil (CSA) program helps reduce childcare and crèche costs.',
      'The Welcome and Integration Contract (CAI) offers discounted language lessons at the National Institute of Languages (INL).'
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: 'Check Family Reunification Rules',
        description:
          'Review passport, marriage/birth certificate legalisation, and housing requirements on guichet.public.lu.',
        actionTag: 'Step 1'
      },
      {
        stepNumber: 2,
        title: 'Explore Free State Schools',
        description:
          'Visit men.public.lu to check catchment rules and admission windows for Luxembourg’s Public European Schools and municipal schools.',
        actionTag: 'Step 2'
      },
      {
        stepNumber: 3,
        title: 'Apply for Childcare Support & Child Benefits',
        description:
          'After commune registration, check CSA childcare vouchers at your town hall and family allowance eligibility on cae.public.lu.',
        actionTag: 'Step 3'
      }
    ],
    officialLinks: [
      {
        label: 'Ministry of Education (MENJE)',
        url: 'https://men.public.lu/en.html',
        authority: 'Luxembourg Ministry of Education',
        description: 'Official information on free state and Public European schools.',
        isGovernment: true
      },
      {
        label: 'Guichet.lu — Childcare Vouchers (CSA)',
        url: 'https://guichet.public.lu/en/citoyens/famille-education/garde-enfants/cheque-service-accueil.html',
        authority: 'Guichet.lu',
        description: 'Official rules for childcare cost reduction.',
        isGovernment: true
      },
      {
        label: 'CAE (Zukunftskeess) Family Benefits',
        url: 'https://cae.public.lu/en.html',
        authority: 'Caisse pour l’Avenir des Enfants',
        description: 'Official child benefit rates and forms.',
        isGovernment: true
      }
    ],
    contentSections: [
      {
        heading: 'Schooling Options Without Private Tuition Fees',
        paragraphs: [
          'Alongside municipal schools, Luxembourg runs state-funded Public European Schools with English, French, and German language sections.',
          'Check application dates on men.public.lu early, especially before the September school term.'
        ]
      }
    ],
    faqs: [
      {
        question: 'Do Public European Schools charge tuition?',
        answer: 'No, Luxembourg’s state Public European Schools are tuition-free for resident children (small fees may apply for meals or optional activities).'
      }
    ],
    interactiveToolType: 'csa-calculator'
  },

  // 6. How to Use Reloka (Plain English)
  {
    id: 'how-to-use-reloka-platform-master-guide',
    tabKey: 'reloka-guide',
    title: 'How to Use Reloka (Step-by-Step Guide)',
    subtitle: 'How to enter your details once, check your visa routes across 10 countries, organize documents, and confirm facts on official sites',
    author: 'Reloka Team',
    authorRole: 'Simple User Guide',
    readTime: '5 min read',
    publishDate: 'Last checked: Dec 7, 2026',
    category: 'Using Reloka',
    country: 'GLOBAL',
    heroBadge: 'User Guide',
    summary:
      'Reloka helps you understand visa routes across 10 countries in simple words using rules from official government websites. Enter your real details once to see honest match levels.',
    keyTakeaways: [
      'Check Your Eligibility: Compares your real details (age, education, experience, language score, savings, job offer) across 10 countries and 13 routes.',
      'Honest Match Levels: Shows Strong Match, Possible Match, Needs a job offer first, or Hard to Qualify — with simple reasons.',
      'My Documents: Upload or check off your documents and compare your savings against country minimums.',
      'Official Links Only: Every threshold links directly to the official government page and shows when it was last checked.',
      'Ask a Question: Ask general questions about visas, documents, or next steps.'
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: 'Fill In Your Details First',
        description:
          'Click "Edit Profile" and enter your nationality, age, highest education, work experience, language score, available money, and whether you have a job offer.',
        tips: 'Reloka hides results until every key detail is filled in so nothing is guessed.',
        actionTag: 'Step 1'
      },
      {
        stepNumber: 2,
        title: 'Check Your Top Match & All 10 Countries',
        description:
          'Open "Check Eligibility" to see your Best Route, the 10-country chart, and detailed official rules, fees, and money requirements.',
        actionTag: 'Step 2'
      },
      {
        stepNumber: 3,
        title: 'Track Your Documents',
        description:
          'Open "My Documents" to keep a personal checklist of your passport, bank statement, degree check, and language certificate.',
        actionTag: 'Step 3'
      },
      {
        stepNumber: 4,
        title: 'Confirm on the Official Website Before Paying',
        description:
          'Click the official government link shown next to each rule to double-check current fees and dates before submitting any visa form.',
        actionTag: 'Step 4'
      }
    ],
    officialLinks: [
      {
        label: 'Check Your Eligibility (10 Countries)',
        url: '#eligibility',
        authority: 'Reloka Guide',
        description: 'View your match levels across all 10 countries and 13 visa routes.',
        isGovernment: false
      },
      {
        label: 'My Documents Checklist',
        url: '#documents',
        authority: 'Reloka Guide',
        description: 'Organize your documents and compare your savings.',
        isGovernment: false
      },
      {
        label: 'Ask a Question',
        url: '#coach',
        authority: 'Reloka Guide',
        description: 'Ask plain-language questions about visa routes and steps.',
        isGovernment: false
      }
    ],
    contentSections: [
      {
        heading: 'What Reloka Does — and Does Not Do',
        paragraphs: [
          'Reloka is an information guide, not a law firm or immigration agent. We help you compare options clearly so you avoid costly mistakes and bad advice.',
          'Every score and explanation comes only from the details you enter and the official government pages linked on each route.'
        ],
        highlightStats: [
          { label: 'Countries Covered', value: '10 Countries', subtext: '13 visa routes' },
          { label: 'Sources Used', value: 'Official Gov Only', subtext: 'Clickable links & dates' },
          { label: 'Saved Safely', value: 'Your Account', subtext: 'Sync across devices' }
        ]
      }
    ],
    faqs: [
      {
        question: 'Does Reloka verify my documents for the embassy?',
        answer:
          'No. Reloka marks documents as "Uploaded" or "Checked off by you" for your own planning. Only the official government or designated assessment body verifies documents.'
      },
      {
        question: 'Why does a route say "Needs a job offer first"?',
        answer:
          'Routes like UK Skilled Worker, Luxembourg EU Blue Card, Netherlands Skilled Migrant, and Ireland Critical Skills require a confirmed job offer from a licensed employer before you can apply.'
      }
    ],
    interactiveToolType: 'reloka-tour'
  }
];
