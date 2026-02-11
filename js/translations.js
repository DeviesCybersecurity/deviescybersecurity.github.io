// Translations for CRA Assessment

export const translations = {
  en: {
    // Intro Step
    introKicker: "CRA quick check",
    introTitle: "Do you fall within the scope of the Cyber Resilience Act?",
    introDesc: "Answer a few questions to get a fast, preliminary indication.",
    introTimeLabel: "Time",
    introPrivacyLabel: "Privacy",
    introCostLabel: "Cost",
    introTimeValue: "2-3 minutes",
    introPrivacyValue: "Your answers stay in your browser",
    introCostValue: "Free",
    introButton: "Start assessment",
    introDeadlineTitle: "Upcoming CRA deadlines",
    introDeadlineDesc:
      "Track the first two compliance milestones so responsibilities are clear before implementation pressure increases.",
    introDeadlineDateLabel: "Date",
    introDeadlineFirst: "First deadline",
    introDeadlineSecond: "Second deadline",
    introDeadlineFallbackLabel: "Deadline",
    introDisclaimer:
      "This tool provides a preliminary and non-binding indication based on your inputs. It is for general informational purposes only, does not constitute legal advice, and should not be relied on as the sole basis for regulatory or compliance decisions. Use of this tool does not create a client relationship, and no liability is accepted for actions taken based on its results. Always consult qualified legal counsel for definitive advice.",
    noteLabel: "Disclaimer:",
    developmentNoticeKicker: "Important",
    developmentNoticeTitle: "This tool is still in development",
    developmentNoticeBody:
      "You are viewing an early public version. Content, logic, and results may change while we continue improving the assessment.",
    developmentNoticeButton: "I understand",

    // Qualification
    qualQuestion: "Question",
    qualOf: "of",
    chooseOneOption: "Choose one option",
    chooseAnyOptions: "Choose all applicable options",
    languageSelectorLabel: "Language selector",
    switchToSwedish: "Switch language to Swedish",
    switchToEnglish: "Switch language to English",

    // Applicability + actions
    startOver: "Start over",
    resultTitle: "Your CRA applicability",
    applicable: "Applicable",
    notApplicable: "Not applicable",
    backButton: "Back",
    nextButton: "Next",
    finishButton: "Finish",
    assessmentProgress: "Assessment progress",

    // CTA
    actionCtaTitle: "Need a clear CRA action plan?",
    actionCtaDesc:
      "In one short call, we help you confirm scope, prioritize work, and set a realistic implementation plan.",
    actionCtaCourse: "View CRA crash course",
    actionCtaContact: "Book a CRA call",
    actionCtaLinkedIn: "Or contact us on LinkedIn",
    actionCtaServices: "View cybersecurity services",
    regulationHelpTitle: "Need specific regulatory or security guidance?",
    regulationHelpDesc:
      "We can help you map applicable regulations and prioritize practical security requirements for your products and organization.",

    // Next steps
    nextStepsTitleInScope: "What to do now",
    nextStepsInScopeItem1:
      "CRA likely applies to at least part of your product scope, so planning should start now.",
    nextStepsInScopeItem2:
      "Run a focused risk analysis and map which controls are required for your product context.",
    nextStepsInScopeItem3:
      "Build implementation evidence early: risk analysis, vulnerability process, updates, and technical documentation.",
    nextStepsTitleOutOfScope: "What to do now",
    nextStepsOutOfScopeItem1:
      "CRA is likely not directly applicable to this scope based on current answers.",
    nextStepsOutOfScopeItem2:
      "Maintain a strong baseline anyway: risk review, vulnerability handling, updates, and documentation.",
    nextStepsOutOfScopeItem3:
      "Recheck scope when products, business model, or market placement changes.",
    breadthTitle: "What this usually involves",
    breadthDescInScope:
      "For in-scope products, implementation typically spans engineering, vulnerability operations, and compliance governance.",
    breadthDescOutOfScope:
      "Even when out of scope, these are the areas most teams strengthen to reduce future compliance and security risk.",
    breadthAlwaysTitle: "Usually expected across in-scope products",
    breadthRiskTitle: "Scaled by product risk and context",
    timingSnapshotTitle: "Timing pressure to plan for",
    timingSnapshotDesc:
      "These milestones define when reporting and broader compliance capabilities should be operational.",

    // Required area overview
    requiredAreasTitle: "Security areas to cover",
    requiredAreasDesc:
      "Use these as the core areas your organization needs to cover with policies, controls, and ownership.",
    requiredAreasDescInScope:
      "In CRA scope, some obligations are always mandatory while some controls are implemented based on product risk analysis.",
    requiredAreasDescNotInScope:
      "These areas are a recommended security baseline even when CRA is not currently in scope.",
    requiredAreaInScope: "Mandatory (CRA)",
    requiredAreaRiskConditioned: "Risk-based",
    requiredAreaRiskConditionedIntegrator: "Risk-based (integrator)",
    requiredAreaRiskConditionedService: "Risk-based (service)",
    requiredAreaRiskConditionedReview: "Scope review needed",
    requiredAreaBestPractice: "Recommended",
    requiredAreasAlwaysGroupTitle: "Always required obligations",
    requiredAreasAlwaysGroupDesc:
      "These obligations generally apply across products in scope.",
    requiredAreasRiskGroupTitle: "Risk- and context-dependent controls",
    requiredAreasRiskGroupDesc:
      "Control depth depends on the product risk assessment, intended use, and technical context.",
    requiredAreaRiskTitle: "Risk analysis and governance",
    requiredAreaRiskDesc:
      "Document, maintain, and apply product cybersecurity risk analysis across the lifecycle.",
    requiredAreaSecureDesignTitle: "Secure-by-design and secure release",
    requiredAreaSecureDesignDesc:
      "Ensure secure defaults, strong access control, encryption, and release gating against known exploitable vulnerabilities.",
    requiredAreaVulnerabilityTitle: "Vulnerability handling process",
    requiredAreaVulnerabilityDesc:
      "Operate intake, triage, remediation, and disclosure processes with clear ownership and SLAs.",
    requiredAreaUpdatesTitle: "Security updates and support lifecycle",
    requiredAreaUpdatesDesc:
      "Deliver security updates reliably and keep them available during the defined support period.",
    requiredAreaIncidentTitle: "Incident and exploited-vulnerability reporting",
    requiredAreaIncidentDesc:
      "Prepare reporting workflows for severe incidents and actively exploited vulnerabilities within required timelines.",
    requiredAreaUserCommsTitle: "User and customer security communication",
    requiredAreaUserCommsDesc:
      "Provide timely advisories and mitigation guidance through clear communication channels.",
    requiredAreaSupplyChainTitle: "Supply-chain and component security",
    requiredAreaSupplyChainDesc:
      "Manage third-party component risk, maintain component visibility, and monitor dependency vulnerabilities.",
    requiredAreaDocumentationTitle: "Documentation and conformity evidence",
    requiredAreaDocumentationDesc:
      "Maintain technical documentation and evidence needed for conformity and regulatory engagement.",

    // CRA timeline
    timelineTitle: "CRA timing and transition dates",
    timelineDesc: "Key dates to plan implementation and operating model changes against.",
    timelineDateLabel: "Date",
    deadlineConformityTitle: "Conformity assessment notification framework starts",
    timelineDateConformity: "11 June 2026",
    timelineDateConformityDesc:
      "Rules for notification of conformity assessment bodies apply (Chapter IV, Articles 35-51).",
    deadlineReportingTitle: "Article 14 vulnerability and incident reporting starts",
    timelineDateReporting: "11 September 2026",
    timelineDateReportingDesc:
      "Manufacturer reporting obligations for actively exploited vulnerabilities and severe incidents apply (Article 14).",
    deadlineGeneralTitle: "Most CRA obligations apply in full",
    timelineDateGeneral: "11 December 2027",
    timelineDateGeneralDesc: "Most CRA requirements begin to apply.",
    deadlineCertificatesTitle: "Legacy EU type-examination certificates sunset",
    timelineDateCertificates: "11 June 2028",
    timelineDateCertificatesDesc:
      "EU type-examination certificates under other Union legislation remain valid until this date, unless they expire earlier or other legislation states otherwise.",
    countdownDaysLeft: "{{count}} days left",
    countdownDayLeft: "{{count}} day left",
    countdownToday: "Deadline is today",
    countdownPassedDay: "Passed {{count}} day ago",
    countdownPassedDays: "Passed {{count}} days ago",
    timelineFlowTitle: "What to do and when",
    timelineFlowDesc: "Use this sequence to plan ownership, reporting readiness, and full compliance.",
    flowNowLabel: "Now",
    flowStepNowTitle: "Confirm scope and assign owners",
    flowStepNowDesc:
      "Validate product scope, define accountable roles, and set a CRA implementation plan.",
    flowStepFirstTitle: "Prepare conformity route",
    flowStepFirstDesc:
      "Decide conformity assessment approach and align internal documentation and governance.",
    flowStepSecondTitle: "Operationalize reporting",
    flowStepSecondDesc:
      "Run an incident and vulnerability reporting process with roles, evidence capture, and escalation paths.",
    flowStepGeneralTitle: "Complete full CRA baseline",
    flowStepGeneralDesc:
      "Ensure essential requirements, technical documentation, and lifecycle security controls are in production.",
    timelineTransitionTitle: "Transitional provisions",
    timelineTransitionExistingProducts:
      "Products placed on the market before 11 December 2027 are generally not subject to CRA requirements unless substantially modified after that date.",
    timelineTransitionReportingException:
      "Article 14 reporting obligations apply to all in-scope products, including products placed on the market before 11 December 2027.",
    timelineTransitionCertificateCondition:
      "Certificate validity transition can end earlier if a certificate expires sooner or if other Union legislation specifies otherwise.",

    // Organization role hints
    roleHintManufacturer:
      "Organizations that design or build digital products and hold core CRA manufacturer obligations.",
    roleHintIntegrator:
      "Organizations that combine components into complete solutions; obligations vary based on product role and market placement.",
    roleHintDistributor:
      "Organizations that supply products without modifying design; limited CRA duties apply compared to manufacturers.",
    roleHintOperator:
      "Organizations operating critical services where cybersecurity obligations often come from sector-specific frameworks.",
    roleHintDigitalService:
      "Organizations delivering digital platforms or cloud services that may be subject to overlapping EU cybersecurity regulations.",
    roleHintGovernment:
      "Public-sector entities often follow separate legal frameworks, but can still be impacted in procurement and supply chains.",
    roleHintOther:
      "Organizations that do not clearly fit standard categories and may need a role-by-role legal assessment.",

    // Optional qualification text overrides
    questionText: {
      q_organization_role: {
        question: "What is your primary role in the digital products market?",
        description: "This helps determine your CRA responsibilities.",
      },
      q_develop_products: {
        question: "Do you develop or manufacture products with digital elements?",
        description:
          "Products with digital elements include hardware, software, or both that connect to networks or devices.",
      },
      q_market_availability: {
        question: "Are your products made available on the market?",
        description:
          "This means supplied for distribution or use in commercial activity (sold, licensed, offered as service, even free with monetization).",
      },
      q_product_exemption: {
        question:
          "Are your products already covered by any of these sector-specific regulatory areas?",
        description:
          "CRA typically does not apply to the same scope when equivalent sector-specific rules already govern cybersecurity. Select all that apply.",
      },
      q_company_size: {
        question: "What is your approximate company size?",
        description:
          "This determines eligibility for relief measures like simplified documentation.",
      },
    },
  },

  sv: {
    // Intro Step
    introKicker: "Snabb CRA-koll",
    introTitle: "Omfattas du av Cyber Resilience Act?",
    introDesc: "Svara på några frågor och få en snabb, preliminär indikation.",
    introTimeLabel: "Tid",
    introPrivacyLabel: "Integritet",
    introCostLabel: "Kostnad",
    introTimeValue: "2-3 minuter",
    introPrivacyValue: "Dina svar stannar i din webbläsare",
    introCostValue: "Kostnadsfritt",
    introButton: "Starta bedömning",
    introDeadlineTitle: "Kommande CRA-deadlines",
    introDeadlineDesc:
      "Följ de två första milstolparna så att ansvar och plan blir tydliga i tid.",
    introDeadlineDateLabel: "Datum",
    introDeadlineFirst: "Första deadline",
    introDeadlineSecond: "Andra deadline",
    introDeadlineFallbackLabel: "Deadline",
    introDisclaimer:
      "Detta verktyg ger endast en preliminär och icke-bindande indikation baserad på dina svar. Det är endast avsett som allmän information, utgör inte juridisk rådgivning och ska inte användas som enda grund för regulatoriska eller compliance-relaterade beslut. Användning av verktyget skapar inget klientförhållande, och inget ansvar accepteras för åtgärder som vidtas baserat på resultatet. Rådfråga alltid kvalificerad juridisk rådgivare för definitiv bedömning.",
    noteLabel: "Obs:",
    developmentNoticeKicker: "Viktigt",
    developmentNoticeTitle: "Detta verktyg är fortfarande under utveckling",
    developmentNoticeBody:
      "Du använder en tidig publik version. Innehåll, logik och resultat kan förändras medan vi fortsätter förbättra bedömningen.",
    developmentNoticeButton: "Jag förstår",

    // Qualification
    qualQuestion: "Fråga",
    qualOf: "av",
    chooseOneOption: "Välj ett alternativ",
    chooseAnyOptions: "Välj alla alternativ som stämmer",
    languageSelectorLabel: "Språkväljare",
    switchToSwedish: "Byt språk till svenska",
    switchToEnglish: "Byt språk till engelska",

    // Applicability + actions
    startOver: "Börja om",
    resultTitle: "Din CRA-tillämplighet",
    applicable: "Tillämplig",
    notApplicable: "Ej tillämplig",
    backButton: "Tillbaka",
    nextButton: "Nästa",
    finishButton: "Färdig",
    assessmentProgress: "Bedömningsstatus",

    // CTA
    actionCtaTitle: "Behöver ni en tydlig CRA-plan?",
    actionCtaDesc:
      "I ett kort samtal hjälper vi er att bekräfta scope, prioritera arbetet och sätta en realistisk implementeringsplan.",
    actionCtaCourse: "Visa CRA crash course",
    actionCtaContact: "Boka CRA-samtal",
    actionCtaLinkedIn: "Eller kontakta oss på LinkedIn",
    actionCtaServices: "Visa cybersäkerhetstjänster",
    regulationHelpTitle: "Behöver ni specifik hjälp med regler eller säkerhetskrav?",
    regulationHelpDesc:
      "Vi kan hjälpa er att kartlägga relevanta regelverk och prioritera praktiska säkerhetskrav för era produkter och er verksamhet.",

    // Next steps
    nextStepsTitleInScope: "Vad gör ni nu",
    nextStepsInScopeItem1:
      "CRA är sannolikt tillämplig för minst en del av ert produktscope, så planeringen bör starta nu.",
    nextStepsInScopeItem2:
      "Genomför en fokuserad riskanalys och mappa vilka kontroller som krävs i er produktkontext.",
    nextStepsInScopeItem3:
      "Bygg implementeringsevidens tidigt: riskanalys, sårbarhetsprocess, uppdateringar och teknisk dokumentation.",
    nextStepsTitleOutOfScope: "Vad gör ni nu",
    nextStepsOutOfScopeItem1:
      "CRA är sannolikt inte direkt tillämplig för detta scope utifrån nuvarande svar.",
    nextStepsOutOfScopeItem2:
      "Behåll ändå en stark baslinje: risköversyn, sårbarhetshantering, uppdateringar och dokumentation.",
    nextStepsOutOfScopeItem3:
      "Gör en ny scope-bedömning när produkter, affärsmodell eller marknadstillhandahållande ändras.",
    breadthTitle: "Vad detta vanligtvis innebär",
    breadthDescInScope:
      "För produkter inom scope omfattar implementeringen normalt både utveckling, sårbarhetsarbete och compliance-styrning.",
    breadthDescOutOfScope:
      "Även utanför scope är detta områden som de flesta team stärker för att minska framtida compliance- och säkerhetsrisk.",
    breadthAlwaysTitle: "Vanligtvis förväntat för produkter i scope",
    breadthRiskTitle: "Skalas efter produktens risk och kontext",
    timingSnapshotTitle: "Tidskritiska milstolpar att planera för",
    timingSnapshotDesc:
      "Dessa milstolpar visar när rapporteringsförmåga och bredare compliance-kapacitet bör vara operativ.",

    // Required area overview
    requiredAreasTitle: "Säkerhetsområden att täcka",
    requiredAreasDesc:
      "Använd detta som kärnområden ni behöver täcka med policyer, kontroller och tydligt ägarskap.",
    requiredAreasDescInScope:
      "Inom CRA finns både skyldigheter som alltid är obligatoriska och kontroller som implementeras utifrån produktens riskanalys.",
    requiredAreasDescNotInScope:
      "Dessa områden är en rekommenderad säkerhetsbas även när CRA inte är tillämplig just nu.",
    requiredAreaInScope: "Obligatoriskt (CRA)",
    requiredAreaRiskConditioned: "Riskbaserat",
    requiredAreaRiskConditionedIntegrator: "Riskbaserat (integratör)",
    requiredAreaRiskConditionedService: "Riskbaserat (tjänst)",
    requiredAreaRiskConditionedReview: "Utred omfattning",
    requiredAreaBestPractice: "Rekommenderat",
    requiredAreasAlwaysGroupTitle: "Skyldigheter som alltid krävs",
    requiredAreasAlwaysGroupDesc:
      "Dessa skyldigheter gäller normalt för produkter som omfattas av CRA.",
    requiredAreasRiskGroupTitle: "Risk- och kontextberoende kontroller",
    requiredAreasRiskGroupDesc:
      "Omfattning och nivå på kontroller bestäms av produktens riskanalys, avsedd användning och teknisk kontext.",
    requiredAreaRiskTitle: "Riskanalys och styrning",
    requiredAreaRiskDesc:
      "Dokumentera, underhåll och tillämpa cybersäkerhetsriskanalys för produkter över hela livscykeln.",
    requiredAreaSecureDesignTitle: "Secure-by-design och säker release",
    requiredAreaSecureDesignDesc:
      "Säkerställ säkra standardinställningar, stark åtkomstkontroll, kryptering och release-gating mot kända exploaterbara sårbarheter.",
    requiredAreaVulnerabilityTitle: "Process för sårbarhetshantering",
    requiredAreaVulnerabilityDesc:
      "Driv intake, triage, åtgärd och disclosure med tydligt ansvar och SLA.",
    requiredAreaUpdatesTitle: "Säkerhetsuppdateringar och supportlivscykel",
    requiredAreaUpdatesDesc:
      "Leverera säkerhetsuppdateringar pålitligt och håll dem tillgängliga under definierad supportperiod.",
    requiredAreaIncidentTitle: "Rapportering av incidenter och exploaterade sårbarheter",
    requiredAreaIncidentDesc:
      "Förbered rapporteringsflöden för allvarliga incidenter och aktivt exploaterade sårbarheter inom föreskrivna tidsramar.",
    requiredAreaUserCommsTitle: "Säkerhetskommunikation till användare och kunder",
    requiredAreaUserCommsDesc:
      "Ge tidsenliga advisories och åtgärdsvägledning via tydliga kommunikationskanaler.",
    requiredAreaSupplyChainTitle: "Leveranskedja och komponentsäkerhet",
    requiredAreaSupplyChainDesc:
      "Hantera risk i tredjepartskomponenter, upprätthåll komponentöversikt och övervaka sårbarheter i beroenden.",
    requiredAreaDocumentationTitle: "Dokumentation och evidens för överensstämmelse",
    requiredAreaDocumentationDesc:
      "Underhåll teknisk dokumentation och evidens som krävs för överensstämmelse och dialog med myndigheter.",

    // CRA timeline
    timelineTitle: "CRA-tidslinje och övergångsdatum",
    timelineDesc: "Nyckeldatum för planering av implementering och operativ modell.",
    timelineDateLabel: "Datum",
    deadlineConformityTitle: "Ramverket för anmälan av bedömningsorgan börjar gälla",
    timelineDateConformity: "11 juni 2026",
    timelineDateConformityDesc:
      "Regler för anmälan av organ för bedömning av överensstämmelse börjar gälla (kapitel IV, artiklarna 35-51).",
    deadlineReportingTitle: "Rapportering enligt artikel 14 börjar gälla",
    timelineDateReporting: "11 september 2026",
    timelineDateReportingDesc:
      "Tillverkares rapporteringsskyldigheter för aktivt exploaterade sårbarheter och allvarliga incidenter börjar gälla (artikel 14).",
    deadlineGeneralTitle: "De flesta CRA-krav börjar gälla fullt ut",
    timelineDateGeneral: "11 december 2027",
    timelineDateGeneralDesc: "De flesta CRA-krav börjar gälla.",
    deadlineCertificatesTitle: "Äldre EU-typintyg fasas ut",
    timelineDateCertificates: "11 juni 2028",
    timelineDateCertificatesDesc:
      "EU-typintyg utfärdade enligt annan unionslagstiftning gäller till detta datum, om de inte löper ut tidigare eller annan lagstiftning anger annat.",
    countdownDaysLeft: "{{count}} dagar kvar",
    countdownDayLeft: "{{count}} dag kvar",
    countdownToday: "Deadline är idag",
    countdownPassedDay: "Passerade för {{count}} dag sedan",
    countdownPassedDays: "Passerade för {{count}} dagar sedan",
    timelineFlowTitle: "Vad behövs och när",
    timelineFlowDesc: "Följ stegen för att planera ansvar, rapporteringsförmåga och full efterlevnad.",
    flowNowLabel: "Nu",
    flowStepNowTitle: "Bekräfta scope och utse ansvariga",
    flowStepNowDesc:
      "Bekräfta vilka produkter som omfattas, fördela ansvar och sätt en tydlig CRA-plan.",
    flowStepFirstTitle: "Förbered väg för bedömning",
    flowStepFirstDesc:
      "Välj strategi för bedömning av överensstämmelse och anpassa dokumentation och styrning.",
    flowStepSecondTitle: "Sätt rapportering i drift",
    flowStepSecondDesc:
      "Inför process för rapportering av incidenter och sårbarheter med ansvar, evidens och eskalering.",
    flowStepGeneralTitle: "Slutför full CRA-baslinje",
    flowStepGeneralDesc:
      "Säkerställ att väsentliga krav, teknisk dokumentation och livscykelkontroller fungerar i praktiken.",
    timelineTransitionTitle: "Övergångsbestämmelser",
    timelineTransitionExistingProducts:
      "Produkter som släppts ut på marknaden före 11 december 2027 omfattas normalt inte av CRA-kraven, om de inte genomgår en väsentlig ändring efter detta datum.",
    timelineTransitionReportingException:
      "Rapporteringsskyldigheterna i artikel 14 gäller alla produkter i scope, även produkter som släppts ut på marknaden före 11 december 2027.",
    timelineTransitionCertificateCondition:
      "Övergång för certifikat kan upphöra tidigare om ett certifikat löper ut tidigare eller om annan unionslagstiftning anger annat.",

    // Organization role hints
    roleHintManufacturer:
      "Organisationer som utvecklar eller tillverkar digitala produkter och bär huvudansvaret enligt CRA.",
    roleHintIntegrator:
      "Organisationer som integrerar komponenter till kompletta lösningar; ansvar varierar beroende på produktroll och marknadsintroduktion.",
    roleHintDistributor:
      "Organisationer som säljer vidare produkter utan att ändra design; mer begränsade CRA-skyldigheter än tillverkare.",
    roleHintOperator:
      "Organisationer som driver samhällsviktig verksamhet där cybersäkerhetskrav ofta styrs av sektorsspecifika regelverk.",
    roleHintDigitalService:
      "Organisationer som levererar digitala plattformar eller molntjänster och kan omfattas av flera parallella EU-regelverk.",
    roleHintGovernment:
      "Offentliga aktörer följer ofta separata regelverk men kan påverkas via upphandling och leverantörskedjor.",
    roleHintOther:
      "Organisationer som inte tydligt passar standardkategorier och kan behöva en rollbaserad juridisk bedömning.",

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
    },
  },
};
