// Translations for CRA Assessment

export const translations = {
  en: {
    // Intro Step
    introKicker: "CRA quick check",
    introTitle: "Do you fall within the scope of the Cyber Resilience Act?",
    introDesc: "Answer a few questions to get a fast, preliminary indication.",
    usp1Title: "Check applicability",
    usp1Desc: "Quickly determine if your software or hardware is likely to be classified as a \"product with digital elements\" under the new regulation.",
    usp2Title: "Understand potential impact",
    usp2Desc: "Get an overview of what the CRA could mean for your development process if your product is in scope.",
    usp3Title: "First step guidance",
    usp3Desc: "Receive a tailored summary to help you start the conversation with your compliance or legal teams.",
    introWhoTitle: "Who is this for?",
    introWho1: "Manufacturers, importers, and distributors of connected products and software.",
    introWho2: "Product, engineering, and security teams preparing for CRA readiness discussions.",
    introWho3: "Compliance, legal, and leadership stakeholders who need a fast preliminary signal.",
    introWho4: "Consultant and contract developers building digital products for clients, who may be impacted via client and supply-chain CRA obligations.",
    introTimeLabel: "Time",
    introPrivacyLabel: "Privacy",
    introCostLabel: "Cost",
    introTimeValue: "2-3 minutes",
    introPrivacyValue: "Your answers stay in your browser",
    introCostValue: "Free",
    introButton: "Start assessment",
    introDisclaimer: "This tool provides a preliminary and non-binding indication based on your inputs. It is for general informational purposes only, does not constitute legal advice, and should not be relied on as the sole basis for regulatory or compliance decisions. Use of this tool does not create a client relationship, and no liability is accepted for actions taken based on its results. Always consult qualified legal counsel for definitive advice.",
    noteLabel: "Disclaimer:",
    developmentNoticeKicker: "Important",
    developmentNoticeTitle: "This tool is still in development",
    developmentNoticeBody: "You are viewing an early public version. Content, logic, and results may change while we continue improving the assessment.",
    developmentNoticeButton: "I understand",

    // Qualification
    qualQuestion: "Question",
    qualOf: "of",
    chooseOneOption: "Choose one option",
    chooseAnyOptions: "Choose all applicable options",
    languageSelectorLabel: "Language selector",
    switchToSwedish: "Switch language to Swedish",
    switchToEnglish: "Switch language to English",
    viewRequirements: "View requirements",
    detailedAssessment: "Continue assessment",
    skipToResults: "Skip to results",

    // Applicability
    yourOrganization: "Your organization",
    type: "Type",
    size: "Size",
    revenue: "Revenue",
    startOver: "Start over",
    
    // Assessment Progress
    assessmentProgress: "Assessment progress",
    completeAllQuestions: "Please answer all questions before viewing results",
    
    // Assessment Intro
    assessmentIntroTitle: "Current security measures",
    assessmentIntroDesc: "We will now evaluate your organization's current cybersecurity measures. Please answer honestly regarding your current implementation status. You may indicate if you do not know the answer.",
    assessmentIntroNote: "This allows us to compare your current state against CRA requirements and identify any gaps.",
    assessmentIntroContinue: "Continue to assessment",

    // Results
    securityRequirements: "Security requirements assessment",
    mandatory: "Mandatory",
    recommended: "Best practice",
    optional: "Optional",
    implemented: "Implemented",
    partial: "Partially implemented",
    partiallyImplemented: "Partially implemented",
    notImplemented: "Not implemented",
    unknown: "I don't know",
    notApplicableMeasure: "Not applicable",
    skipped: "Skipped",
    category: "Category",
    bestPractices: "Best practices",
    printRequirements: "Print requirements report",
    printableRequirementsTitle: "CRA requirements report",
    generatedOnLabel: "Generated on",
    emailResults: "Email results",
    legalDisclaimer: "Legal disclaimer",
    legalText: "This report is a preliminary self-assessment based on your inputs and may be inaccurate or incomplete. It is not proof of CRA conformity, does not establish compliance, and must not be used as the sole basis for conformity claims or regulatory decisions. Some relevant requirements may be missing. Review the full CRA legal text and perform a complete legal and technical conformity assessment with qualified experts.",
    
    // Results sections
    "Risk Assessment": "Risk assessment",
    "Secure Development": "Secure development",
    "Vulnerability Management": "Vulnerability management",
    "Incident Reporting": "Incident reporting",
    "Documentation & Conformity": "Documentation and conformity",
    yourImplementation: "Your implementation status",
    regulatoryStatus: "Regulatory status",
    mandatoryByRegulation: "Mandatory by CRA regulation",
    bestPracticeRecommended: "Best practice (recommended)",

    // Organization types
    manufacturer: "Product manufacturer (hardware/software)",
    integrator: "System integrator or distributor",
    operator: "Critical infrastructure operator",
    digital: "Digital service provider",
    government: "Public authority or administration",
    other: "Other",
    roleHintManufacturer: "Organizations that design or build digital products and hold core CRA manufacturer obligations.",
    roleHintIntegrator: "Organizations that combine components into complete solutions; obligations vary based on product role and market placement.",
    roleHintDistributor: "Organizations that supply products without modifying design; limited CRA duties apply compared to manufacturers.",
    roleHintOperator: "Organizations operating critical services where cybersecurity obligations often come from sector-specific frameworks.",
    roleHintDigitalService: "Organizations delivering digital platforms or cloud services that may be subject to overlapping EU cybersecurity regulations.",
    roleHintGovernment: "Public-sector entities often follow separate legal frameworks, but can still be impacted in procurement and supply chains.",
    roleHintOther: "Organizations that do not clearly fit standard categories and may need a role-by-role legal assessment.",

    // Sizes
    fewerThan10: "Fewer than 10",
    employees10to49: "10-49",
    employees50to249: "50-249",
    employees250plus: "250+",

    // Revenue
    revenueBelow2M: "Less than €2M",
    revenue2Mto10M: "€2M - €10M",
    revenue10Mto50M: "€10M - €50M",
    revenueAbove50M: "Over €50M",

    // Qualification questions
    q_type: "Which of the following best describes your organization?",
    q_employees: "How many employees does your organization have?",
    q_revenue: "What is your approximate annual revenue?",

    // Applicability results
    applicableStatus: "In scope",
    applicableDesc: "Your organization falls under the scope of the Cyber Resilience Act. You must comply with the applicable requirements for your category.",
    partiallyStatus: "Potentially in scope",
    partiallyDesc: "Aspects of your organization may be covered by the CRA. Further assessment is needed to determine exactly which requirements apply.",
    notApplicableStatus: "Out of scope",
    notApplicableDesc: "Your organization is not directly covered by CRA requirements. However, implementing security best practices is highly recommended.",
    backButton: "Back",
    nextButton: "Next",
    finishButton: "Finish",

    // Next Steps
    nextSteps: "Mandatory obligations",
    nextStepsApplicable: "Your organization is subject to the Cyber Resilience Act. You must implement the essential cybersecurity requirements (Article 13) and vulnerability handling processes (Article 14). Microenterprises and small enterprises have access to simplified documentation procedures. Consult legal and cybersecurity professionals for compliance.",
    nextStepsPartially: "Your organization is subject to the Cyber Resilience Act based on your role. Review manufacturer, integrator, or distributor obligations below carefully and proceed with implementation accordingly.",
    nextStepsNotApplicable: "Your product may already be covered by sector-specific regulation for this scope. Verify this determination with relevant authorities. Regardless, implementing these security measures represents best practices.",
    resultTitle: "Your CRA applicability",
    applicable: "Applicable",
    notApplicable: "Not applicable",
    detailedAssessmentPrompt: "To understand your specific obligations, proceed to the detailed assessment.",
    startDetailedAssessment: "Start detailed assessment",
    recommendedNextStepTitle: "Recommended next step",
    recommendedNextStepDesc: "Take the detailed assessment for a requirement-by-requirement view. It takes around 3-5 minutes, and you can skip questions if needed.",
    skipDetailedForNow: "Skip for now",
    goToResultsPage: "Go to results page",
    skipQuestion: "Skip question",
    skipDetailedConfirmation: "Skipped for now. You can start the detailed assessment any time from this page.",
    skippedRequirementsIntro: "Here is the full requirements overview. Statuses are shown for each requirement, and skipped ones are highlighted.",
    skippedRequirementsSummary: "Requirement status overview",
    skippedRequirementsNone: "No requirements are available.",
    notApplicableNextStepTitle: "Likely not in CRA scope",
    notApplicableNextStepDesc: "Based on your answers, CRA is likely not directly applicable. You can still take the detailed assessment for a best-practice security baseline.",
    takeDetailedAssessmentAnyway: "Take detailed assessment anyway",
    bestPracticeAssessmentTitle: "Security best-practice assessment",
    bestPracticeAssessmentDesc: "Your implementation status against widely used security practices that align with CRA principles.",
    actionCtaTitle: "Need help with your next step?",
    actionCtaDesc: "Message us directly or explore our cybersecurity services. You can return and continue the assessment any time.",
    actionCtaLinkedIn: "Message us on LinkedIn",
    actionCtaServices: "View cybersecurity services",
    regulationHelpTitle: "Need specific regulatory or security guidance?",
    regulationHelpDesc: "We can help you map applicable regulations and prioritize practical security requirements for your products and organization.",
    industryGuidanceTitle: "Industry-specific guidance",
    industryGuidanceDesc: "Even if CRA does not apply, your sector may still have cybersecurity obligations. Our experts can help you map the applicable rules.",
    emailSubject: "CRA assessment results",
    emailTitle: "CRA assessment results:",
    emailApplicabilityLabel: "Applicability",
    emailReasonLabel: "Reason",
    emailMeasureLabel: "Measure",
    emailStatusLabel: "Status",
    emailFooter: "For a professional cybersecurity evaluation, contact us at Devies Cybersecurity+ (devies.se).",
  },
  sv: {
    // Intro Step
    introKicker: "Snabb CRA-koll",
    introTitle: "Omfattas du av Cyber Resilience Act?",
    introDesc: "Svara på några frågor och få en snabb, preliminär indikation.",
    usp1Title: "Kontrollera tillämplighet",
    usp1Desc: "Avgör snabbt om din mjukvara eller hårdvara sannolikt klassas som en \"produkt med digitala element\" enligt den nya förordningen.",
    usp2Title: "Förstå möjlig påverkan",
    usp2Desc: "Få en överblick över vad CRA kan innebära för er utvecklingsprocess om produkten omfattas.",
    usp3Title: "Första stegets vägledning",
    usp3Desc: "Få en skräddarsydd sammanfattning som hjälper dig att starta dialogen med compliance- eller juridikteam.",
    introWhoTitle: "Vem är detta för?",
    introWho1: "Tillverkare, importörer och distributörer av uppkopplade produkter och mjukvara.",
    introWho2: "Produkt-, utvecklings- och säkerhetsteam som förbereder CRA-arbetet.",
    introWho3: "Compliance-, juridik- och ledningsfunktioner som behöver en snabb preliminär signal.",
    introWho4: "Konsulter och kontraktsutvecklare som bygger digitala produkter åt kunder och kan påverkas via kunders och leveranskedjans CRA-krav.",
    introTimeLabel: "Tid",
    introPrivacyLabel: "Integritet",
    introCostLabel: "Kostnad",
    introTimeValue: "2-3 minuter",
    introPrivacyValue: "Dina svar stannar i din webbläsare",
    introCostValue: "Kostnadsfritt",
    introButton: "Starta bedömning",
    introDisclaimer: "Detta verktyg ger endast en preliminär och icke-bindande indikation baserad på dina svar. Det är endast avsett som allmän information, utgör inte juridisk rådgivning och ska inte användas som enda grund för regulatoriska eller compliance-relaterade beslut. Användning av verktyget skapar inget klientförhållande, och inget ansvar accepteras för åtgärder som vidtas baserat på resultatet. Rådfråga alltid kvalificerad juridisk rådgivare för definitiv bedömning.",
    noteLabel: "Obs:",
    developmentNoticeKicker: "Viktigt",
    developmentNoticeTitle: "Detta verktyg är fortfarande under utveckling",
    developmentNoticeBody: "Du använder en tidig publik version. Innehåll, logik och resultat kan förändras medan vi fortsätter förbättra bedömningen.",
    developmentNoticeButton: "Jag förstår",

    // Qualification
    qualQuestion: "Fråga",
    qualOf: "av",
    chooseOneOption: "Välj ett alternativ",
    chooseAnyOptions: "Välj alla alternativ som stämmer",
    languageSelectorLabel: "Språkväljare",
    switchToSwedish: "Byt språk till svenska",
    switchToEnglish: "Byt språk till engelska",
    viewRequirements: "Visa krav",
    detailedAssessment: "Fortsätt bedömning",
    skipToResults: "Hoppa till resultat",

    // Applicability
    yourOrganization: "Er organisation",
    type: "Typ",
    size: "Storlek",
    revenue: "Omsättning",
    startOver: "Börja om",
    
    // Assessment Progress
    assessmentProgress: "Bedömningsstatus",
    completeAllQuestions: "Vänligen svara på alla frågor innan du visar resultatet",
    
    // Assessment Intro
    assessmentIntroTitle: "Nuvarande säkerhetsåtgärder",
    assessmentIntroDesc: "Nu utvärderar vi organisationens nuvarande cybersäkerhetsåtgärder. Vänligen svara uppriktigt om er nuvarande implementeringsstatus. Du kan ange om du inte vet svaret.",
    assessmentIntroNote: "Detta hjälper oss att jämföra ert nuvarande läge med CRA-kraven och identifiera eventuella brister.",
    assessmentIntroContinue: "Fortsätt till bedömning",

    // Results
    securityRequirements: "Bedömning av säkerhetskrav",
    mandatory: "Obligatoriskt",
    recommended: "Bästa praxis",
    optional: "Valfritt",
    implemented: "Implementerad",
    partial: "Delvis implementerad",
    partiallyImplemented: "Delvis implementerad",
    notImplemented: "Ej implementerad",
    unknown: "Jag vet inte",
    notApplicableMeasure: "Ej tillämpligt",
    skipped: "Hoppade över",
    category: "Kategori",
    bestPractices: "Bästa praxis",
    printRequirements: "Skriv ut kravrapport",
    printableRequirementsTitle: "CRA-kravrapport",
    generatedOnLabel: "Genererad",
    emailResults: "Maila resultat",
    legalDisclaimer: "Juridisk friskrivning",
    legalText: "Denna rapport är en preliminär självskattning baserad på era uppgifter och kan vara felaktig eller ofullständig. Den är inte bevis på överensstämmelse med CRA, fastställer inte regelefterlevnad och får inte användas som enda underlag för påståenden om överensstämmelse eller regulatoriska beslut. Relevanta krav kan saknas. Gå igenom hela CRA-förordningen och gör en fullständig juridisk och teknisk bedömning med kvalificerade experter.",
    
    // Results sections
    "Risk Assessment": "Riskbedömning",
    "Secure Development": "Säker utveckling",
    "Vulnerability Management": "Sårbarhetshantering",
    "Incident Reporting": "Incidentrapportering",
    "Documentation & Conformity": "Dokumentation och regelefterlevnad",
    yourImplementation: "Er implementeringsstatus",
    regulatoryStatus: "Regelstatus",
    mandatoryByRegulation: "Obligatoriskt enligt CRA",
    bestPracticeRecommended: "Bästa praxis (rekommenderas)",

    // Organization types
    manufacturer: "Produkttillverkare (hårdvara/mjukvara)",
    integrator: "Systemintegratör eller distributör",
    operator: "Operatör av kritisk infrastruktur",
    digital: "Leverantör av digitala tjänster",
    government: "Myndighet eller offentlig förvaltning",
    other: "Övrigt",
    roleHintManufacturer: "Organisationer som utvecklar eller tillverkar digitala produkter och bär huvudansvaret enligt CRA.",
    roleHintIntegrator: "Organisationer som integrerar komponenter till kompletta lösningar; ansvar varierar beroende på produktroll och marknadsintroduktion.",
    roleHintDistributor: "Organisationer som säljer vidare produkter utan att ändra design; mer begränsade CRA-skyldigheter än tillverkare.",
    roleHintOperator: "Organisationer som driver samhällsviktig verksamhet där cybersäkerhetskrav ofta styrs av sektorsspecifika regelverk.",
    roleHintDigitalService: "Organisationer som levererar digitala plattformar eller molntjänster och kan omfattas av flera parallella EU-regelverk.",
    roleHintGovernment: "Offentliga aktörer följer ofta separata regelverk men kan påverkas via upphandling och leverantörskedjor.",
    roleHintOther: "Organisationer som inte tydligt passar standardkategorier och kan behöva en rollbaserad juridisk bedömning.",

    // Sizes
    fewerThan10: "Färre än 10",
    employees10to49: "10–49",
    employees50to249: "50–249",
    employees250plus: "250+",

    // Revenue
    revenueBelow2M: "Mindre än 2 M€",
    revenue2Mto10M: "2 M€ – 10 M€",
    revenue10Mto50M: "10 M€ – 50 M€",
    revenueAbove50M: "Över 50 M€",

    // Qualification questions
    q_type: "Vad beskriver bäst er organisation?",
    q_employees: "Hur många anställda har organisationen?",
    q_revenue: "Vad är er ungefärliga årsomsättning?",

    // Applicability results
    applicableStatus: "Omfattas",
    applicableDesc: "Er organisation omfattas av Cyber Resilience Act. Ni måste följa tillämpliga krav för er kategori.",
    partiallyStatus: "Omfattas eventuellt",
    partiallyDesc: "Vissa delar av er verksamhet kan omfattas av CRA. Ytterligare bedömning krävs för att avgöra exakt vilka krav som gäller.",
    notApplicableStatus: "Omfattas inte",
    notApplicableDesc: "Er organisation omfattas inte direkt av CRA-kraven. Det är dock starkt rekommenderat att implementera säkerhet enligt bästa praxis.",
    backButton: "Tillbaka",
    nextButton: "Nästa",
    finishButton: "Färdig",

    // Next Steps
    nextSteps: "Obligatoriska skyldigheter",
    nextStepsApplicable: "Din organisation är föremål för Cyber Resilience Act. Du måste implementera väsentliga cybersäkerhetskrav (artikel 13) och processer för sårbarhetshantering (artikel 14). Mikroföretag och små företag har tillgång till förenklade dokumentationsförfaranden. Rådfråga juridiska och cybersäkerhetsproffs för att säkerställa överensstämmelse.",
    nextStepsPartially: "Din organisation är föremål för Cyber Resilience Act baserat på din roll. Granska skyldigheter för tillverkare, integratör eller distributör noggrant och fortsätt med implementeringen.",
    nextStepsNotApplicable: "Din produkt kan redan omfattas av sektorsspecifik reglering för denna omfattning. Verifiera dock denna bedömning med relevanta myndigheter. Oavsett är implementering av dessa säkerhetsåtgärder ett exempel på bästa praxis.",
    resultTitle: "Din CRA-tillämplighet",
    applicable: "Tillämplig",
    notApplicable: "Ej tillämplig",
    detailedAssessmentPrompt: "För att förstå dina specifika skyldigheter, fortsätt till den detaljerade bedömningen.",
    startDetailedAssessment: "Starta detaljerad bedömning",
    recommendedNextStepTitle: "Rekommenderat nästa steg",
    recommendedNextStepDesc: "Gör den detaljerade bedömningen för en genomgång krav för krav. Det tar cirka 3-5 minuter och du kan hoppa över frågor vid behov.",
    skipDetailedForNow: "Hoppa över just nu",
    goToResultsPage: "Gå till resultatsidan",
    skipQuestion: "Hoppa över frågan",
    skipDetailedConfirmation: "Hoppat över för nu. Du kan starta den detaljerade bedömningen när som helst från den här sidan.",
    skippedRequirementsIntro: "Här är en full översikt över alla krav. Status visas per krav och överhoppade krav markeras tydligt.",
    skippedRequirementsSummary: "Översikt av kravstatus",
    skippedRequirementsNone: "Inga krav finns tillgängliga.",
    notApplicableNextStepTitle: "Sannolikt utanför CRA:s tillämpning",
    notApplicableNextStepDesc: "Baserat på era svar är CRA sannolikt inte direkt tillämplig. Ni kan ändå göra den detaljerade bedömningen som en baslinje för säkerhet enligt bästa praxis.",
    takeDetailedAssessmentAnyway: "Gör detaljerad bedömning ändå",
    bestPracticeAssessmentTitle: "Bedömning av säkerhet enligt bästa praxis",
    bestPracticeAssessmentDesc: "Er implementeringsstatus mot etablerade säkerhetspraktiker som ligger i linje med CRA-principer.",
    actionCtaTitle: "Behöver du hjälp med nästa steg?",
    actionCtaDesc: "Meddela oss direkt eller utforska våra cybersäkerhetstjänster. Du kan när som helst återkomma och fortsätta bedömningen.",
    actionCtaLinkedIn: "Meddela oss på LinkedIn",
    actionCtaServices: "Visa cybersäkerhetstjänster",
    regulationHelpTitle: "Behöver ni specifik hjälp med regler eller säkerhetskrav?",
    regulationHelpDesc: "Vi kan hjälpa er att kartlägga relevanta regelverk och prioritera praktiska säkerhetskrav för era produkter och er verksamhet.",
    industryGuidanceTitle: "Branschspecifik vägledning",
    industryGuidanceDesc: "Även om CRA inte är tillämplig kan er bransch ha särskilda cybersäkerhetskrav. Våra experter kan hjälpa er att identifiera vilka regler som gäller.",
    questionText: {
      q_organization_role: {
        question: "Vilken är er primära roll på marknaden för digitala produkter?",
        description: "Detta hjälper oss att avgöra ert ansvar enligt CRA.",
        options: {
          "Manufacturer (develop/design hardware or software products)":
            "Tillverkare (utvecklar/designar hård- eller mjukvaruprodukter)",
          "System Integrator (integrate components into systems)":
            "Systemintegratör (integrerar komponenter till system)",
          "Distributor (sell/distribute products unchanged)":
            "Distributör (säljer/distribuerar produkter utan ändringar)",
          "Critical Infrastructure Operator (energy, water, transport, health)":
            "Operatör av kritisk infrastruktur (energi, vatten, transport, hälsa)",
          "Digital Service Provider (cloud, SaaS, online marketplaces)":
            "Digital tjänsteleverantör (moln, SaaS, marknadsplatser)",
          "Public Authority/Government": "Myndighet/offentlig förvaltning",
          Other: "Annat",
        },
      },
      q_develop_products: {
        question: "Utvecklar eller tillverkar ni produkter med digitala element?",
        description:
          "Produkter med digitala element omfattar hårdvara, mjukvara eller båda som kan ansluta till nätverk eller enheter.",
        options: {
          "Yes, we develop or manufacture such products":
            "Ja, vi utvecklar eller tillverkar sådana produkter",
          "No, we only distribute/resell products":
            "Nej, vi distribuerar/säljer endast vidare produkter",
          "We do both - develop and distribute": "Vi gör båda - utvecklar och distribuerar",
          Uncertain: "Osäkert",
        },
      },
      q_market_availability: {
        question: "Görs era produkter tillgängliga på marknaden?",
        description:
          "Det innebär att de tillhandahålls för distribution eller användning i kommersiell verksamhet (säljs, licensieras, erbjuds som tjänst eller gratis med monetisering).",
        options: {
          "Yes, sold or distributed commercially": "Ja, säljs eller distribueras kommersiellt",
          "Yes, offered as a service (SaaS, cloud, etc.)": "Ja, erbjuds som tjänst (SaaS, moln, etc.)",
          "Yes, free but we monetize through other means": "Ja, gratis men vi tjänar pengar på annat sätt",
          "No, internal or private use only": "Nej, endast internt eller privat bruk",
          Uncertain: "Osäkert",
        },
      },
      q_product_exemption: {
        question: "Omfattas era produkter redan av något av dessa sektorsspecifika regelområden?",
        description:
          "CRA gäller normalt inte för samma omfattning när likvärdiga sektorsspecifika regler redan styr cybersäkerheten. Välj alla som stämmer.",
        options: {
          "None of these - no overlapping sector-specific regulation applies":
            "Inget av dessa - ingen överlappande sektorsspecifik reglering gäller",
          "Spare parts for replacing components in existing products":
            "Reservdelar för utbyte av komponenter i befintliga produkter",
          "Medical devices (covered by MDR/IVDR)": "Medicintekniska produkter (omfattas av MDR/IVDR)",
          "Aircraft systems (covered by EU 2018/1139)":
            "Flygsystem (omfattas av EU 2018/1139)",
          "Radio equipment (covered by RED 2014/53/EU)":
            "Radioutrustning (omfattas av RED 2014/53/EU)",
          "Products for national security or defence purposes":
            "Produkter för nationell säkerhet eller försvarsändamål",
          Uncertain: "Osäkert",
        },
      },
      q_company_size: {
        question: "Hur stor är ert företag ungefär?",
        description:
          "Detta avgör om ni kan omfattas av lättnader, exempelvis förenklad dokumentation.",
        options: {
          "Microenterprise (fewer than 10 employees AND <€2M revenue)":
            "Mikroföretag (färre än 10 anställda OCH <2 M€ omsättning)",
          "Small enterprise (10-49 employees AND €2M-€10M revenue)":
            "Småföretag (10-49 anställda OCH 2-10 M€ omsättning)",
          "Medium enterprise (50-249 employees AND €10M-€50M revenue)":
            "Medelstort företag (50-249 anställda OCH 10-50 M€ omsättning)",
          "Large enterprise (250+ employees OR >€50M revenue)":
            "Stort företag (250+ anställda ELLER >50 M€ omsättning)",
          Uncertain: "Osäkert",
        },
      },
      q_risk_assessment: {
        question:
          "Genomför ni en dokumenterad cybersäkerhetsriskbedömning innan produkter släpps?",
        description:
          "Bilaga I(2)(a): Bedöm risker utifrån avsedd användning, förutsebar användning, driftsmiljö och skyddsvärda tillgångar.",
        options: {
          "Yes, comprehensive assessment": "Ja, omfattande bedömning",
          "Partially - basic assessment only": "Delvis - endast grundläggande bedömning",
          "No, not yet": "Nej, inte ännu",
          "I don't know": "Jag vet inte",
        },
      },
      q_no_known_vulns: {
        question: "Verifierar ni att produkter släpps utan kända exploaterbara sårbarheter?",
        description:
          "Bilaga I(2)(a): Säkerhetstester och sårbarhetsskanning innan produkten släpps på marknaden.",
        options: {
          "Yes, always tested before release": "Ja, testas alltid före release",
          "Usually tested": "Testas vanligtvis",
          "Rarely tested": "Testas sällan",
          "I don't know": "Jag vet inte",
        },
      },
      q_secure_defaults: {
        question: "Är era produkter säkert konfigurerade som standard?",
        description:
          "Bilaga I(2)(b): Säkerhetsfunktioner aktiverade som standard, med möjlighet att återställa till säkert läge.",
        options: {
          "Yes, secure by default": "Ja, säkra som standard",
          "Mostly secure": "Mestadels säkra",
          "Some features off by default": "Vissa funktioner är avstängda som standard",
          "I don't know": "Jag vet inte",
        },
      },
      q_auto_updates: {
        question: "Har era produkter stöd för automatiska säkerhetsuppdateringar?",
        description:
          "Bilaga I(2)(c): Automatiska uppdateringar aktiverade som standard, med tydliga val för opt-out och uppskjutning.",
        options: {
          "Yes, automatic with opt-out": "Ja, automatiskt med möjlighet att välja bort",
          "User must manually check": "Användaren måste kontrollera manuellt",
          "Only available for enterprise": "Endast tillgängligt för enterprise",
          "I don't know": "Jag vet inte",
        },
      },
      q_authentication_impl: {
        question: "Implementerar era produkter stark autentisering och åtkomstkontroll?",
        description:
          "Bilaga I(2)(d): Mekanismer som skyddar mot obehörig åtkomst, inklusive rapportering av försök.",
        options: {
          "Yes, strong auth implemented": "Ja, stark autentisering implementerad",
          "Basic auth only": "Endast grundläggande autentisering",
          "Limited access control": "Begränsad åtkomstkontroll",
          "I don't know": "Jag vet inte",
        },
      },
      q_encryption_impl: {
        question: "Använder era produkter kryptering för känslig data?",
        description:
          "Bilaga I(2)(e): Modern kryptografi för data under överföring och lagring.",
        options: {
          "Yes, full encryption": "Ja, full kryptering",
          "Partial encryption": "Delvis kryptering",
          "Minimal encryption": "Minimal kryptering",
          "I don't know": "Jag vet inte",
        },
      },
      q_data_minimization: {
        question: "Tillämpas dataminimering i era produkter?",
        description:
          "Bilaga I(2)(f): Behandla endast data som är adekvat, relevant och nödvändig för avsett ändamål.",
        options: {
          "Yes, strict minimization": "Ja, strikt minimering",
          "Mostly minimal data": "Mestadels minimal datainsamling",
          "Collect extra for analysis": "Samlar in extra data för analys",
          "I don't know": "Jag vet inte",
        },
      },
      q_supply_chain_due_diligence: {
        question: "Bedömer ni tredjepartskomponenter och open source-beroenden?",
        description:
          "Artikel 13(5): Verifiera CRA-efterlevnad, kontrollera uppdateringshistorik och skanna kända sårbarheter.",
        options: {
          "Yes, comprehensive assessment": "Ja, omfattande bedömning",
          "Basic screening only": "Endast grundläggande granskning",
          "Minimal review": "Minimal granskning",
          "I don't know": "Jag vet inte",
        },
      },
      q_availability_dos: {
        question: "Har ni motståndsåtgärder mot överbelastningsattacker (DoS)?",
        description:
          "Bilaga I(2)(h): Skydda tillgänglighet för viktiga funktioner med DoS-skydd.",
        options: {
          "Yes, DoS protection in place": "Ja, DoS-skydd finns på plats",
          "Basic protection": "Grundläggande skydd",
          "No DoS protection": "Inget DoS-skydd",
          "I don't know": "Jag vet inte",
        },
      },
      q_attack_surface: {
        question: "Minskar ni attackytan genom att stänga av onödiga funktioner?",
        description:
          "Bilaga I(2)(i): Ta bort eller inaktivera onödiga gränssnitt och funktioner som standard.",
        options: {
          "Yes, minimal attack surface": "Ja, minimal attackyta",
          "Most features disabled": "De flesta funktioner är avstängda",
          "Many features enabled": "Många funktioner är aktiverade",
          "I don't know": "Jag vet inte",
        },
      },
      q_physical_resilience: {
        question: "För hårdvara: implementerar ni fysiskt skydd mot manipulering?",
        description:
          "Bilaga I(2)(j): Proportionerligt fysiskt skydd utifrån er hotmodell.",
        options: {
          "Yes, physical security measures": "Ja, fysiska säkerhetsåtgärder",
          "Some basic measures": "Vissa grundläggande åtgärder",
          "No physical protection": "Inget fysiskt skydd",
          "N/A - software only": "Ej relevant - endast mjukvara",
        },
      },
      q_sbom: {
        question: "Skapar och underhåller ni en Software Bill of Materials (SBOM)?",
        description:
          "Del II(1): Dokumentera alla komponenter i maskinläsbart format inklusive beroenden på hög nivå.",
        options: {
          "Yes, comprehensive SBOM": "Ja, omfattande SBOM",
          "Partial SBOM": "Delvis SBOM",
          "No formal SBOM": "Ingen formell SBOM",
          "I don't know": "Jag vet inte",
        },
      },
      q_vuln_remediation: {
        question: "Har ni en process för att åtgärda sårbarheter utan onödigt dröjsmål?",
        description:
          "Del II(2): Hantera sårbarheter i tid och separera säkerhetsuppdateringar från funktionsuppdateringar.",
        options: {
          "Yes, rapid remediation": "Ja, snabb åtgärd",
          "Reasonable timelines": "Rimliga tidsramar",
          "Slow remediation process": "Långsam åtgärdsprocess",
          "I don't know": "Jag vet inte",
        },
      },
      q_disclosure_policy_impl: {
        question: "Har ni en policy för samordnad sårbarhetsrapportering?",
        description:
          "Del II(3) och (5): Process för att ta emot och åtgärda sårbarheter från interna och externa källor.",
        options: {
          "Yes, documented policy": "Ja, dokumenterad policy",
          "Informal process": "Informell process",
          "No formal process": "Ingen formell process",
          "I don't know": "Jag vet inte",
        },
      },
      q_contact_point: {
        question:
          "Publicerar ni en tydlig kontaktpunkt för rapportering av sårbarheter?",
        description:
          "Artikel 13(17): En kontaktpunkt (inte endast automatiserade verktyg) för säkerhetsrapporter.",
        options: {
          "Yes, security email/contact": "Ja, säkerhetsmejl/kontakt",
          "Embedded in documentation": "Inbäddat i dokumentation",
          "Security team exists": "Säkerhetsteam finns",
          "I don't know": "Jag vet inte",
        },
      },
      q_secure_distribution: {
        question: "Tillhandahåller ni säkra mekanismer för distribution av säkerhetsuppdateringar?",
        description:
          "Del II(7): Krypterade kanaler, integritetskontroll och möjlighet till automatisk distribution.",
        options: {
          "Yes, secure distribution": "Ja, säker distribution",
          "Mostly secure": "Mestadels säker",
          "Basic distribution": "Grundläggande distribution",
          "I don't know": "Jag vet inte",
        },
      },
      q_free_updates: {
        question: "Erbjuder ni säkerhetsuppdateringar kostnadsfritt?",
        description:
          "Del II(8): Distribuera utan dröjsmål och utan kostnad (med undantag för skräddarsydda produkter) samt ge rådgivande information.",
        options: {
          "Yes, always free": "Ja, alltid kostnadsfritt",
          "Usually free": "Vanligtvis kostnadsfritt",
          "Sometimes costs": "Kostar ibland",
          "I don't know": "Jag vet inte",
        },
      },
      q_update_availability: {
        question:
          "Håller ni säkerhetsuppdateringar tillgängliga under den kravställda supportperioden?",
        description:
          "Artikel 13(9): Håll uppdateringar tillgängliga i minst 10 år eller under återstående supportperiod.",
        options: {
          "Yes, 10+ year archive": "Ja, arkiv i 10+ år",
          "5-7 year archive": "Arkiv i 5-7 år",
          "Less than 5 years": "Mindre än 5 år",
          "I don't know": "Jag vet inte",
        },
      },
      q_active_exploit_reporting: {
        question: "Rapporterar ni aktivt exploaterade sårbarheter till myndigheter?",
        description:
          "Artikel 14(1-2): Anmäl till CSIRT och ENISA inom 72 timmar från upptäckt, slutrapport inom 14 dagar.",
        options: {
          "Yes, report within 72 hours": "Ja, rapporterar inom 72 timmar",
          "Report but slower": "Rapporterar, men långsammare",
          "Never reported": "Har aldrig rapporterat",
          "I don't know": "Jag vet inte",
        },
      },
      q_severe_incident_reporting: {
        question: "Rapporterar ni allvarliga incidenter som påverkar produktsäkerheten?",
        description:
          "Artikel 14(3-4): Rapportera allvarliga incidenter (t.ex. skadlig kod) inom 24 timmar till myndigheter.",
        options: {
          "Yes, report within 24 hours": "Ja, rapporterar inom 24 timmar",
          "Report but slower": "Rapporterar, men långsammare",
          "Never reported": "Har aldrig rapporterat",
          "I don't know": "Jag vet inte",
        },
      },
      q_user_notification: {
        question: "Informerar ni användare om sårbarheter och incidenter?",
        description:
          "Artikel 14(8): Informera användare om sårbarheter/incidenter och åtgärder i maskinläsbart format.",
        options: {
          "Yes, structured notifications": "Ja, strukturerade notifieringar",
          "Email notifications": "E-postnotifieringar",
          "Posted publicly only": "Publiceras endast öppet",
          "I don't know": "Jag vet inte",
        },
      },
      q_technical_documentation: {
        question: "Underhåller ni omfattande teknisk dokumentation?",
        description:
          "Artiklar 31 och 28: Design-/utvecklingsdokumentation, SBOM, sårbarhetshantering, bedömning av överensstämmelse och EU-försäkran.",
        options: {
          "Yes, complete documentation": "Ja, komplett dokumentation",
          "Mostly documented": "Mestadels dokumenterat",
          "Basic documentation": "Grundläggande dokumentation",
          "I don't know": "Jag vet inte",
        },
      },
      q_support_period: {
        question: "Definierar och kommunicerar ni en tydlig supportperiod?",
        description:
          "Artikel 13(8): Fastställ supportperioden då sårbarheter hanteras och säkerhetsuppdateringar tillhandahålls.",
        options: {
          "Yes, clear support period": "Ja, tydlig supportperiod",
          "Documented but vague": "Dokumenterad men vag",
          "No defined period": "Ingen definierad period",
          "I don't know": "Jag vet inte",
        },
      },
    },
    emailSubject: "Resultat från CRA-bedömning",
    emailTitle: "Resultat från CRA-bedömning:",
    emailApplicabilityLabel: "Tillämplighet",
    emailReasonLabel: "Motivering",
    emailMeasureLabel: "Kravområde",
    emailStatusLabel: "Status",
    emailFooter: "För en professionell cybersäkerhetsutvärdering, kontakta oss på Devies Cybersecurity+ (devies.se).",
  },
};
