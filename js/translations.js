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
    introAudienceTitle: "Who is this assessment for?",
    introAudienceDesc:
      "Teams that build, integrate, sell, or operate digital products for the EU market.",
    introAudienceManufacturerTitle: "Manufacturers and software vendors",
    introAudienceIntegratorTitle: "System integrators and solution builders",
    introAudienceDistributorTitle: "Distributors, importers, and resellers",
    introAudienceDigitalServiceTitle: "Digital service and cloud providers",
    introDeadlineTitle: "CRA timeline at a glance",
    introDeadlineDesc:
      "Mandatory dates to plan and comply against.",
    introDeadlineDateLabel: "By when",
    introDeadlineFirst: "Milestone 1",
    introDeadlineSecond: "Milestone 2",
    introDeadlineThird: "Milestone 3",
    introDeadlineFourth: "Milestone 4",
    introDeadlineFallbackLabel: "Milestone",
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
    resultsMoreSummary: "Read requirement scope and timeline details",
    backButton: "Back",
    nextButton: "Next",
    finishButton: "Finish",
    assessmentProgress: "Assessment progress",

    // CTA
    actionCtaTitle: "Book a free introductory CRA call",
    actionCtaDesc:
      "No cost, no commitment. We review your context, clarify likely scope, and outline practical next steps.",
    actionCtaCourse: "Book your free introductory call",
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
    timelineTitle: "CRA deadlines and what to do",
    timelineDesc: "Product-facing view of what should be ready by each date.",
    timelineMustTitle: "CRA timeline: mandatory dates",
    timelineMustDesc: "These are the dates you need to adhere to.",
    timelineMustConformity: "Conformity route decided",
    timelineMustReporting: "Incident reporting active",
    timelineMustGeneral: "Full CRA requirements apply",
    timelineMustCertificates: "Legacy certificates checked",
    timelineEntailsTitle: "What each deadline entails",
    timelineEntailsDesc: "Use this short checklist to clarify what should be operational by each date.",
    timelineEntailsToggle: "What\u2019s required",
    timelineDateLabel: "By when",
    deadlineDoLabel: "Do this",
    deadlineSendLabel: "Send this",
    deadlineToWhomLabel: "To whom",
    deadlineDoneWhenLabel: "Done when",
    deadlineConformityTitle: "By 11 June 2026: decide how you will prove CRA compliance",
    timelineDateConformity: "11 June 2026",
    timelineDateConformityDesc:
      "Choose how you will demonstrate conformity and prepare ownership and technical documentation.",
    deadlineConformityDo:
      "Decide your conformity route and who is responsible (self-assessment or third-party assessment if required).",
    deadlineConformitySend:
      "No routine submission is required at this date. Keep your decision, justification, and technical documentation ready.",
    deadlineConformityToWhom:
      "Internal records; provide to market-surveillance authorities on request.",
    deadlineReportingTitle:
      "By 11 September 2026: be ready to report incidents and exploited vulnerabilities",
    timelineDateReporting: "11 September 2026",
    timelineDateReportingDesc:
      "Operate a working reporting process with roles, evidence capture, and escalation timelines.",
    deadlineReportingDo:
      "Run an operational process to detect and triage actively exploited vulnerabilities and severe incidents.",
    deadlineReportingSend:
      "Initial notification of incident/exploited vulnerability within 24 hours, then follow-up information.",
    deadlineReportingToWhom:
      "ENISA and, where required, relevant CSIRT or competent authorities.",
    deadlineReportingDoneWhen:
      "Roles are assigned, the 24-hour reporting path is tested, and evidence capture is in place.",
    deadlineGeneralTitle: "By 11 December 2027: full CRA requirements apply",
    timelineDateGeneral: "11 December 2027",
    timelineDateGeneralDesc:
      "Core product security controls, lifecycle processes, and documentation should be in place.",
    deadlineGeneralDo:
      "Place only CRA-compliant products on the EU market and maintain lifecycle security obligations.",
    deadlineGeneralSend:
      "EU declaration of conformity and CE marking, with technical documentation kept available.",
    deadlineGeneralToWhom:
      "To the market and customers, and to market-surveillance authorities on request.",
    deadlineGeneralDoneWhen:
      "Conformity package is complete and maintained for products placed on the EU market.",
    deadlineCertificatesTitle: "By 11 June 2028: check validity of older certificates",
    timelineDateCertificates: "11 June 2028",
    timelineDateCertificatesDesc:
      "If you rely on older EU type-examination certificates under other EU laws, verify validity and replacement timing.",
    deadlineCertificatesDo:
      "If you rely on older type-examination certificates under other EU laws, verify whether replacements are needed.",
    deadlineCertificatesSend:
      "Updated conformity evidence or replacement certification where applicable.",
    deadlineCertificatesToWhom:
      "Relevant notified body or authority for that sector, plus market-surveillance authorities on request.",
    countdownDaysLeft: "{{count}} days left",
    countdownDayLeft: "{{count}} day left",
    countdownToday: "Deadline is today",
    countdownPassedDay: "Passed {{count}} day ago",
    countdownPassedDays: "Passed {{count}} days ago",
    timelineFlowTitle: "Suggested implementation sequence",
    timelineFlowDesc:
      "Use this order to move from scope clarification to practical implementation and ongoing readiness.",
    timelineDetailsSummary: "Show full timeline details",
    flowNowLabel: "Now",
    flowStepNowShort: "Scope and owners",
    flowStepNowTitle: "Confirm scope and assign owners",
    flowStepNowDesc:
      "Validate product scope, define accountable roles, and set a CRA implementation plan.",
    flowStepReportingShort: "Reporting ready",
    flowStepReportingTitle: "Operationalize reporting capability",
    flowStepReportingDesc:
      "Run incident and vulnerability reporting in practice with clear timelines and escalation paths.",
    flowStepGeneralShort: "Full CRA baseline",
    flowStepGeneralTitle: "Implement full CRA baseline",
    flowStepGeneralDesc:
      "Ensure essential requirements, technical documentation, and lifecycle security controls are in production.",
    flowStepCertificatesShort: "Certificates checked",
    flowStepCertificatesTitle: "Verify certificate transition needs",
    flowStepCertificatesDesc:
      "If you rely on legacy type-examination certificates under other EU laws, confirm validity and replacement timing.",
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
    introAudienceTitle: "Vem är bedömningen till för?",
    introAudienceDesc:
      "Team som utvecklar, integrerar, säljer eller driver digitala produkter för EU-marknaden.",
    introAudienceManufacturerTitle: "Tillverkare och mjukvaruleverantörer",
    introAudienceIntegratorTitle: "Systemintegratörer och lösningsbyggare",
    introAudienceDistributorTitle: "Distributörer, importörer och återförsäljare",
    introAudienceDigitalServiceTitle: "Digitala tjänste- och molnleverantörer",
    introDeadlineTitle: "CRA-tidslinje i korthet",
    introDeadlineDesc:
      "Bindande datum att planera och följa.",
    introDeadlineDateLabel: "Senast",
    introDeadlineFirst: "Milstolpe 1",
    introDeadlineSecond: "Milstolpe 2",
    introDeadlineThird: "Milstolpe 3",
    introDeadlineFourth: "Milstolpe 4",
    introDeadlineFallbackLabel: "Milstolpe",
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
    resultsMoreSummary: "Läs mer om kravens omfattning och tidslinje",
    backButton: "Tillbaka",
    nextButton: "Nästa",
    finishButton: "Färdig",
    assessmentProgress: "Bedömningsstatus",

    // CTA
    actionCtaTitle: "Börja med ett kostnadsfritt första CRA-samtal",
    actionCtaDesc:
      "Kostnadsfritt och utan förpliktelser. Vi går igenom er situation, klargör sannolikt scope och skissar praktiska nästa steg.",
    actionCtaCourse: "Boka ert kostnadsfria första samtal",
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
    timelineTitle: "CRA-deadlines och vad ni behöver göra",
    timelineDesc: "Produktfokuserad översikt över vad som bör vara på plats vid varje datum.",
    timelineMustTitle: "CRA-tidslinje: bindande datum",
    timelineMustDesc: "Detta är datumen ni behöver följa.",
    timelineMustConformity: "Väg för överensstämmelse beslutad",
    timelineMustReporting: "Incidentrapportering aktiv",
    timelineMustGeneral: "Fulla CRA-krav gäller",
    timelineMustCertificates: "Äldre certifikat kontrollerade",
    timelineEntailsTitle: "Vad varje deadline innebär",
    timelineEntailsDesc: "Använd denna korta checklista för vad som ska vara operativt vid varje datum.",
    timelineEntailsToggle: "Vad krävs",
    timelineDateLabel: "Senast",
    deadlineDoLabel: "Gör detta",
    deadlineSendLabel: "Skicka detta",
    deadlineToWhomLabel: "Till vem",
    deadlineDoneWhenLabel: "Klart när",
    deadlineConformityTitle: "Senast 11 juni 2026: fastställ väg för överensstämmelse",
    timelineDateConformity: "11 juni 2026",
    timelineDateConformityDesc:
      "Bestäm hur ni ska visa överensstämmelse och förbered ansvarsfördelning samt teknisk dokumentation.",
    deadlineConformityDo:
      "Bestäm er väg för överensstämmelse och ansvariga (egenkontroll eller tredjepartsbedömning om det krävs).",
    deadlineConformitySend:
      "Ingen löpande inlämning krävs vid detta datum. Spara beslut, motivering och teknisk dokumentation.",
    deadlineConformityToWhom:
      "Internt; lämnas till marknadskontrollmyndighet på begäran.",
    deadlineReportingTitle:
      "Senast 11 september 2026: var redo att rapportera incidenter och exploaterade sårbarheter",
    timelineDateReporting: "11 september 2026",
    timelineDateReportingDesc:
      "Ha en fungerande rapporteringsprocess med roller, evidensinsamling och eskaleringstider.",
    deadlineReportingDo:
      "Ha en fungerande process för att upptäcka och triagera aktivt exploaterade sårbarheter och allvarliga incidenter.",
    deadlineReportingSend:
      "Initial rapport om incident eller exploaterad sårbarhet inom 24 timmar, följt av kompletterande information.",
    deadlineReportingToWhom:
      "ENISA och vid behov relevant CSIRT eller behörig myndighet.",
    deadlineReportingDoneWhen:
      "Roller är utsedda, rapporteringsvägen inom 24 timmar är testad och evidensinsamling fungerar.",
    deadlineGeneralTitle: "Senast 11 december 2027: fulla CRA-krav gäller",
    timelineDateGeneral: "11 december 2027",
    timelineDateGeneralDesc:
      "Kärnkontroller för produktsäkerhet, livscykelprocesser och dokumentation bör vara på plats.",
    deadlineGeneralDo:
      "Släpp endast CRA-förenliga produkter på EU-marknaden och upprätthåll livscykelkrav.",
    deadlineGeneralSend:
      "EU-försäkran om överensstämmelse och CE-märkning; håll teknisk dokumentation tillgänglig.",
    deadlineGeneralToWhom:
      "Till marknad och kunder samt marknadskontrollmyndigheter på begäran.",
    deadlineGeneralDoneWhen:
      "Överensstämmelsepaketet är komplett och underhålls för produkter som släpps på EU-marknaden.",
    deadlineCertificatesTitle: "Senast 11 juni 2028: kontrollera giltighet för äldre certifikat",
    timelineDateCertificates: "11 juni 2028",
    timelineDateCertificatesDesc:
      "Om ni förlitar er på äldre EU-typintyg enligt annan EU-lagstiftning, verifiera giltighet och plan för ersättning.",
    deadlineCertificatesDo:
      "Om ni använder äldre typintyg enligt annan EU-lagstiftning, kontrollera om de måste ersättas.",
    deadlineCertificatesSend:
      "Uppdaterad överensstämmelseevidens eller ersättande certifiering där det krävs.",
    deadlineCertificatesToWhom:
      "Berört anmält organ eller myndighet samt marknadskontrollmyndighet på begäran.",
    countdownDaysLeft: "{{count}} dagar kvar",
    countdownDayLeft: "{{count}} dag kvar",
    countdownToday: "Deadline är idag",
    countdownPassedDay: "Passerade för {{count}} dag sedan",
    countdownPassedDays: "Passerade för {{count}} dagar sedan",
    timelineFlowTitle: "Föreslagen implementeringsordning",
    timelineFlowDesc:
      "Följ ordningen från scope-förtydligande till praktisk implementering och löpande beredskap.",
    timelineDetailsSummary: "Visa fulla tidslinjedetaljer",
    flowNowLabel: "Nu",
    flowStepNowShort: "Scope och ansvar",
    flowStepNowTitle: "Bekräfta scope och utse ansvariga",
    flowStepNowDesc:
      "Bekräfta vilka produkter som omfattas, fördela ansvar och sätt en tydlig CRA-plan.",
    flowStepReportingShort: "Rapportering på plats",
    flowStepReportingTitle: "Sätt rapporteringsförmåga i drift",
    flowStepReportingDesc:
      "Inför rapportering av incidenter och sårbarheter i praktiken med tydliga tider och eskalering.",
    flowStepGeneralShort: "Full CRA-baslinje",
    flowStepGeneralTitle: "Implementera full CRA-baslinje",
    flowStepGeneralDesc:
      "Säkerställ att väsentliga krav, teknisk dokumentation och livscykelkontroller fungerar i praktiken.",
    flowStepCertificatesShort: "Certifikat kontrollerade",
    flowStepCertificatesTitle: "Verifiera behov kring certifikatövergång",
    flowStepCertificatesDesc:
      "Om ni använder äldre typintyg enligt annan EU-lagstiftning, bekräfta giltighet och plan för ersättning.",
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
