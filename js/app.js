import {
  qualificationQuestions,
} from "./cyberResilienceData.js";
import { translations } from "./translations.js";

const STORAGE_KEY = "cra_assessment_progress_v1";
const DEV_NOTICE_DISMISSED_KEY = "cra_dev_notice_dismissed_v1";
const SHOW_DEVELOPMENT_NOTICE = true;

const linkedInUrl = "https://www.linkedin.com/company/devies-cybersecurity";
const craCrashCourseUrl = "https://www.devies.se/product/cyber-resilience-act-cra-crash-course/";
const EXEMPTION_NONE_OPTION = "None of these - no overlapping sector-specific regulation applies";
const LEGACY_EXEMPTION_NONE_OPTION = "None of these - our products are in scope";
const EXEMPTION_UNCERTAIN_OPTION = "Uncertain";
const EXEMPTION_EXCLUSIVE_OPTIONS = new Set([EXEMPTION_NONE_OPTION, EXEMPTION_UNCERTAIN_OPTION]);

const MANUFACTURER_ROLE_OPTIONS = new Set([
  "Manufacturer (develop/design hardware or software products)",
  "System Integrator (integrate components into systems)",
]);

const NON_MANUFACTURER_ROLE_OPTIONS = new Set([
  "Distributor (sell/distribute products unchanged)",
  "Critical Infrastructure Operator (energy, water, transport, health)",
  "Digital Service Provider (cloud, SaaS, online marketplaces)",
  "Public Authority/Government",
  "Other",
]);

const ORGANIZATION_ROLE_HELP_KEYS = {
  "Manufacturer (develop/design hardware or software products)": "roleHintManufacturer",
  "System Integrator (integrate components into systems)": "roleHintIntegrator",
  "Distributor (sell/distribute products unchanged)": "roleHintDistributor",
  "Critical Infrastructure Operator (energy, water, transport, health)": "roleHintOperator",
  "Digital Service Provider (cloud, SaaS, online marketplaces)": "roleHintDigitalService",
  "Public Authority/Government": "roleHintGovernment",
  Other: "roleHintOther",
};

const INTRO_AUDIENCE_MODEL = [
  { id: "manufacturer", titleKey: "introAudienceManufacturerTitle", descKey: "roleHintManufacturer" },
  { id: "integrator", titleKey: "introAudienceIntegratorTitle", descKey: "roleHintIntegrator" },
  { id: "distributor", titleKey: "introAudienceDistributorTitle", descKey: "roleHintDistributor" },
  { id: "digital_service", titleKey: "introAudienceDigitalServiceTitle", descKey: "roleHintDigitalService" },
];

const REQUIRED_AREA_MODEL = [
  {
    id: "area_risk",
    labelKey: "requiredAreaRiskTitle",
    descriptionKey: "requiredAreaRiskDesc",
    requirementType: "always_required",
  },
  {
    id: "area_secure_design",
    labelKey: "requiredAreaSecureDesignTitle",
    descriptionKey: "requiredAreaSecureDesignDesc",
    requirementType: "risk_conditioned",
  },
  {
    id: "area_vuln",
    labelKey: "requiredAreaVulnerabilityTitle",
    descriptionKey: "requiredAreaVulnerabilityDesc",
    requirementType: "always_required",
  },
  {
    id: "area_updates",
    labelKey: "requiredAreaUpdatesTitle",
    descriptionKey: "requiredAreaUpdatesDesc",
    requirementType: "always_required",
  },
  {
    id: "area_incident",
    labelKey: "requiredAreaIncidentTitle",
    descriptionKey: "requiredAreaIncidentDesc",
    requirementType: "always_required",
  },
  {
    id: "area_user_comms",
    labelKey: "requiredAreaUserCommsTitle",
    descriptionKey: "requiredAreaUserCommsDesc",
    requirementType: "risk_conditioned",
  },
  {
    id: "area_supply_chain",
    labelKey: "requiredAreaSupplyChainTitle",
    descriptionKey: "requiredAreaSupplyChainDesc",
    requirementType: "risk_conditioned",
  },
  {
    id: "area_docs",
    labelKey: "requiredAreaDocumentationTitle",
    descriptionKey: "requiredAreaDocumentationDesc",
    requirementType: "always_required",
  },
];

const CRA_DEADLINES = [
  {
    id: "reporting",
    dateIso: "2026-09-11",
    titleKey: "deadlineReportingTitle",
    shortTitleKey: "timelineMustReporting",
    descriptionKey: "timelineDateReportingDesc",
    actionKey: "deadlineReportingDo",
    sendKey: "deadlineReportingSend",
    recipientKey: "deadlineReportingToWhom",
    doneKey: "deadlineReportingDoneWhen",
    introLabelKey: "introDeadlineFirst",
  },
  {
    id: "general",
    dateIso: "2027-12-11",
    titleKey: "deadlineGeneralTitle",
    shortTitleKey: "timelineMustGeneral",
    descriptionKey: "timelineDateGeneralDesc",
    actionKey: "deadlineGeneralDo",
    sendKey: "deadlineGeneralSend",
    recipientKey: "deadlineGeneralToWhom",
    doneKey: "deadlineGeneralDoneWhen",
    introLabelKey: "introDeadlineSecond",
  },
];

const CRA_FLOW_STEPS = [
  {
    id: "now",
    titleKey: "flowStepNowTitle",
    shortTitleKey: "flowStepNowShort",
    descriptionKey: "flowStepNowDesc",
    dateLabelKey: "flowNowLabel",
  },
  {
    id: "reporting",
    titleKey: "flowStepReportingTitle",
    shortTitleKey: "flowStepReportingShort",
    descriptionKey: "flowStepReportingDesc",
    dateIso: "2026-09-11",
  },
  {
    id: "general",
    titleKey: "flowStepGeneralTitle",
    shortTitleKey: "flowStepGeneralShort",
    descriptionKey: "flowStepGeneralDesc",
    dateIso: "2027-12-11",
  },
];

const CRA_MUST_TIMELINE = [
  {
    id: "reporting",
    dateIso: "2026-09-11",
    shortTitleKey: "timelineMustReporting",
    fallbackTitleKey: "deadlineReportingTitle",
  },
  {
    id: "general",
    dateIso: "2027-12-11",
    shortTitleKey: "timelineMustGeneral",
    fallbackTitleKey: "deadlineGeneralTitle",
  },
];

const initialState = {
  language: "sv",
  step: "qualify",
  answers: {},
  qualificationIndex: 0,
  assessmentStarted: false,
};

const root = document.getElementById("app");
let state = loadState();
let lastRenderedViewKey = "";
let pendingFocusSelector = "";
let developmentNoticeDismissed = loadDevelopmentNoticeDismissed();

function loadDevelopmentNoticeDismissed() {
  try {
    return localStorage.getItem(DEV_NOTICE_DISMISSED_KEY) === "1";
  } catch {
    return false;
  }
}

function dismissDevelopmentNotice() {
  developmentNoticeDismissed = true;
  try {
    localStorage.setItem(DEV_NOTICE_DISMISSED_KEY, "1");
  } catch {
    // Ignore persistence errors (for example private browsing restrictions).
  }
}

function normalizeProductExemptionAnswers(answer) {
  const values = Array.isArray(answer)
    ? answer
    : typeof answer === "string" && answer.trim()
      ? [answer]
      : [];

  const normalized = values.filter(
    (item, index, all) => typeof item === "string" && item.trim() && all.indexOf(item) === index
  );
  const normalizedMapped = normalized.map((item) =>
    item === LEGACY_EXEMPTION_NONE_OPTION ? EXEMPTION_NONE_OPTION : item
  );

  const exclusiveAnswers = normalizedMapped.filter((item) => EXEMPTION_EXCLUSIVE_OPTIONS.has(item));
  const specificAnswers = normalizedMapped.filter((item) => !EXEMPTION_EXCLUSIVE_OPTIONS.has(item));

  if (specificAnswers.length > 0) {
    return specificAnswers;
  }

  if (exclusiveAnswers.length > 1) {
    return [exclusiveAnswers[0]];
  }

  return exclusiveAnswers;
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { ...initialState };
    }

    const parsed = JSON.parse(raw);
    const next = {
      ...initialState,
      ...parsed,
    };

    next.language = next.language === "sv" ? "sv" : "en";
    next.step = ["qualify", "results"].includes(next.step) ? next.step : "qualify";

    if (!next.answers || typeof next.answers !== "object") {
      next.answers = {};
    }

    const exemptionAnswer = normalizeProductExemptionAnswers(next.answers.q_product_exemption);
    if (exemptionAnswer.length > 0) {
      next.answers.q_product_exemption = exemptionAnswer;
    } else if (next.answers.q_product_exemption !== undefined) {
      delete next.answers.q_product_exemption;
    }

    next.qualificationIndex = sanitizeIndex(
      next.qualificationIndex,
      qualificationQuestions.length
    );
    next.assessmentStarted = Boolean(next.assessmentStarted);

    return next;
  } catch {
    return { ...initialState };
  }
}

function sanitizeIndex(value, maxExclusive) {
  if (typeof value !== "number" || !Number.isFinite(value) || maxExclusive <= 0) {
    return 0;
  }
  const intValue = Math.floor(value);
  return Math.min(Math.max(intValue, 0), maxExclusive - 1);
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function setState(patch) {
  state = { ...state, ...patch };
  saveState();
  render();
}

function updateAnswers(questionId, answer) {
  const nextAnswers = { ...state.answers };
  const normalizedAnswer =
    questionId === "q_product_exemption" ? normalizeProductExemptionAnswers(answer) : answer;

  if (
    normalizedAnswer === undefined ||
    normalizedAnswer === null ||
    (typeof normalizedAnswer === "string" && !normalizedAnswer.trim()) ||
    (Array.isArray(normalizedAnswer) && normalizedAnswer.length === 0)
  ) {
    delete nextAnswers[questionId];
  } else {
    nextAnswers[questionId] = normalizedAnswer;
  }

  state = {
    ...state,
    answers: nextAnswers,
  };
  saveState();
}

function getActiveQuestionId() {
  if (state.step === "qualify") {
    return qualificationQuestions[state.qualificationIndex]?.id || "";
  }

  return "";
}

function getRenderViewKey() {
  if (!state.assessmentStarted) {
    return "intro";
  }

  if (state.step === "qualify") {
    return `qualify-${state.qualificationIndex}`;
  }

  return "results";
}

function focusPrimaryHeading() {
  if (!root) {
    return;
  }

  const heading = root.querySelector(".main-content h1[tabindex='-1'], .main-content h2[tabindex='-1']");
  if (heading instanceof HTMLElement) {
    heading.focus();
  }
}

function isAnswerProvided(answer) {
  if (Array.isArray(answer)) {
    return answer.length > 0;
  }
  return Boolean(answer);
}

function getQuestionContent(question, t) {
  const localized = t.questionText?.[question.id];

  const optionTranslations = localized?.options || {};
  const options = question.options.map((option) => ({
    value: option,
    label: optionTranslations[option] || option,
  }));

  return {
    question: localized?.question || question.question,
    description: localized?.description || question.description || "",
    options,
  };
}

function getOrganizationRoleNote(optionValue, t) {
  const translationKey = ORGANIZATION_ROLE_HELP_KEYS[optionValue];
  if (!translationKey) {
    return "";
  }
  return t[translationKey] || "";
}

function getProductExemptionSelectionState(answer) {
  const selectedValues = normalizeProductExemptionAnswers(answer);
  const hasExclusiveSelection = selectedValues.some((value) => EXEMPTION_EXCLUSIVE_OPTIONS.has(value));
  const hasSpecificSelection = selectedValues.some((value) => !EXEMPTION_EXCLUSIVE_OPTIONS.has(value));

  return {
    selectedValues,
    disableExclusiveOptions: hasSpecificSelection,
    disableSpecificOptions: hasExclusiveSelection,
  };
}

function syncProductExemptionUi(answer = state.answers.q_product_exemption) {
  if (!root) {
    return;
  }

  const { disableExclusiveOptions, disableSpecificOptions } = getProductExemptionSelectionState(answer);

  root
    .querySelectorAll('input[type="checkbox"][data-question="q_product_exemption"]')
    .forEach((field) => {
      if (!(field instanceof HTMLInputElement)) {
        return;
      }

      const optionType = field.dataset.exemptionOptionType;
      const shouldDisable =
        optionType === "exclusive"
          ? disableExclusiveOptions
          : optionType === "specific"
            ? disableSpecificOptions
            : false;

      field.disabled = shouldDisable;
      const wrapper = field.closest(".option");
      if (wrapper) {
        wrapper.classList.toggle("is-disabled", shouldDisable);
      }
    });
}

function syncOptionSelectionUi(questionId) {
  if (!root || !questionId) {
    return;
  }

  const safeQuestionId =
    typeof CSS !== "undefined" && typeof CSS.escape === "function"
      ? CSS.escape(questionId)
      : questionId;
  const radios = root.querySelectorAll(`input[name="${safeQuestionId}"]`);
  radios.forEach((radio) => {
    if (!(radio instanceof HTMLInputElement)) {
      return;
    }
    const wrapper = radio.closest(".option");
    if (!wrapper) {
      return;
    }
    wrapper.classList.toggle("selected", radio.checked);
  });
}

function syncNextButtonState() {
  if (!root) {
    return;
  }

  const activeQuestionId = getActiveQuestionId();
  if (!activeQuestionId) {
    return;
  }

  const selectedAnswer = state.answers[activeQuestionId];
  const buttonSelector = state.step === "qualify" ? '[data-action="qual-next"]' : "";

  if (!buttonSelector) {
    return;
  }

  const nextButton = root.querySelector(buttonSelector);
  if (nextButton instanceof HTMLButtonElement) {
    nextButton.disabled = !isAnswerProvided(selectedAnswer);
  }
}

function evaluateApplicabilityForAnswers(activeLanguage, answerSet) {
  const developsProducts = answerSet["q_develop_products"];
  const marketAvailability = answerSet["q_market_availability"];
  const productExemption = answerSet["q_product_exemption"];
  const companySize = answerSet["q_company_size"];
  const organizationRole = answerSet["q_organization_role"];
  const productExemptionAnswers = Array.isArray(productExemption)
    ? productExemption
    : typeof productExemption === "string" && productExemption
      ? [productExemption]
      : [];

  let applicable = false;
  let reason = "";

  if (
    !organizationRole ||
    !developsProducts ||
    !marketAvailability ||
    productExemptionAnswers.length === 0 ||
    !companySize
  ) {
    reason =
      activeLanguage === "en"
        ? "Complete all qualification questions to see your CRA status."
        : "Besvara alla kvalificeringsfrågor för att se er CRA-status.";
    return { applicable, reason };
  }

  const hasSectorSpecificCoverage = productExemptionAnswers.some(
    (answer) => answer !== EXEMPTION_NONE_OPTION && answer !== EXEMPTION_UNCERTAIN_OPTION
  );
  const roleSuggestsManufacturer = MANUFACTURER_ROLE_OPTIONS.has(organizationRole);
  const roleSuggestsNonManufacturer = NON_MANUFACTURER_ROLE_OPTIONS.has(organizationRole);
  const developsIsManufacturer =
    developsProducts === "Yes, we develop or manufacture such products" ||
    developsProducts === "We do both - develop and distribute";
  const developsIsNonManufacturer = developsProducts === "No, we only distribute/resell products";
  const developsUncertain = developsProducts === "Uncertain";
  const isManufacturer = developsIsManufacturer || (developsUncertain && roleSuggestsManufacturer);
  const isNonManufacturer = developsIsNonManufacturer || (developsUncertain && roleSuggestsNonManufacturer);

  const isMadeAvailableOnMarket =
    marketAvailability === "Yes, sold or distributed commercially" ||
    marketAvailability === "Yes, offered as a service (SaaS, cloud, etc.)" ||
    marketAvailability === "Yes, free but we monetize through other means";

  if (hasSectorSpecificCoverage) {
    reason =
      activeLanguage === "en"
        ? "You selected sector-specific regulation. CRA is usually not applicable to the same scope, but overlap should still be verified."
        : "Ni har valt sektorsspecifik reglering. CRA gäller normalt inte för samma omfattning, men eventuell överlappning bör ändå verifieras.";
  } else if (isNonManufacturer) {
    reason =
      activeLanguage === "en"
        ? "For your role, CRA obligations are usually more limited than for manufacturers. You still need a clear due-diligence process for products you place on the market."
        : "För er roll är CRA-skyldigheterna normalt mer begränsade än för tillverkare. Ni behöver ändå en tydlig due diligence-process för produkter ni tillhandahåller på marknaden.";
  } else if (!isMadeAvailableOnMarket && marketAvailability !== "Uncertain") {
    reason =
      activeLanguage === "en"
        ? "Products used only internally are usually outside CRA scope. If you later place them on the market, CRA obligations apply."
        : "Produkter som bara används internt ligger normalt utanför CRA:s omfattning. Om ni senare tillhandahåller dem på marknaden blir CRA-kraven tillämpliga.";
  } else if (isManufacturer && isMadeAvailableOnMarket) {
    applicable = true;

    const isMicro =
      companySize === "Microenterprise (fewer than 10 employees AND <€2M revenue)";
    const isSmall =
      companySize === "Small enterprise (10-49 employees AND €2M-€10M revenue)" ||
      companySize === "Small enterprise";

    let reliefSummary = "";
    if (isMicro || isSmall) {
      reliefSummary =
        activeLanguage === "en"
          ? ` As a ${isMicro ? "microenterprise" : "small enterprise"}, you are eligible for relief measures: simplified technical documentation form and reduced conformity assessment fees.`
          : ` Som ${isMicro ? "mikroföretag" : "litet företag"} kan ni ha rätt till lättnader, till exempel förenklad teknisk dokumentation och lägre avgifter för bedömning av överensstämmelse.`;
    }

    reason =
      activeLanguage === "en"
        ? "CRA likely applies. As a manufacturer placing products with digital elements on the market, you need coordinated implementation across cybersecurity, vulnerability handling, and documentation." +
          reliefSummary
        : "CRA är sannolikt tillämplig. Som tillverkare som tillhandahåller produkter med digitala element på marknaden behöver ni en samordnad implementering för cybersäkerhet, sårbarhetshantering och dokumentation." +
          reliefSummary;
  } else {
    reason =
      activeLanguage === "en"
        ? "CRA status is uncertain due to mixed answers. Review role, market placement, and sector-specific overlap."
        : "CRA-status är osäker på grund av blandade svar. Granska roll, marknadstillhandahållande och eventuell sektorsspecifik överlappning.";
  }

  return { applicable, reason };
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function getLocaleForLanguage(language) {
  return language === "sv" ? "sv-SE" : "en-US";
}

function formatCraDate(dateIso, language = state.language) {
  const date = new Date(`${dateIso}T00:00:00Z`);
  return new Intl.DateTimeFormat(getLocaleForLanguage(language), {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

function getDayDeltaToDate(dateIso) {
  const targetUtc = Date.parse(`${dateIso}T00:00:00Z`);
  const now = new Date();
  const todayUtc = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  return Math.round((targetUtc - todayUtc) / 86400000);
}

function applyCountTemplate(template, count) {
  return String(template || "").replace("{{count}}", String(count));
}

function getCountdownState(dateIso, t) {
  const dayDelta = getDayDeltaToDate(dateIso);

  if (dayDelta > 1) {
    return {
      label: applyCountTemplate(t.countdownDaysLeft || "{{count}} days left", dayDelta),
      tone: "upcoming",
    };
  }

  if (dayDelta === 1) {
    return {
      label: applyCountTemplate(t.countdownDayLeft || "{{count}} day left", dayDelta),
      tone: "upcoming",
    };
  }

  if (dayDelta === 0) {
    return {
      label: t.countdownToday || "Deadline is today",
      tone: "today",
    };
  }

  const elapsedDays = Math.abs(dayDelta);
  if (elapsedDays === 1) {
    return {
      label: applyCountTemplate(t.countdownPassedDay || "Passed {{count}} day ago", elapsedDays),
      tone: "passed",
    };
  }

  return {
    label: applyCountTemplate(t.countdownPassedDays || "Passed {{count}} days ago", elapsedDays),
    tone: "passed",
  };
}

function renderDeadlineCard(t, deadline, options = {}) {
  const countdown = getCountdownState(deadline.dateIso, t);
  const title = t[deadline.titleKey] || deadline.id;
  const description = t[deadline.descriptionKey] || "";
  const showDescription = options.showDescription !== false;
  const hasOrderLabel = Boolean(options.orderLabel);
  const cardClassName = [
    "deadline-card",
    options.compact ? "deadline-card-compact" : "",
    options.timeline ? "deadline-card-timeline" : "",
  ]
    .filter(Boolean)
    .join(" ");
  const actionLine = t[deadline.actionKey] || "";
  const sendLine = t[deadline.sendKey] || "";
  const recipientLine = t[deadline.recipientKey] || "";
  const checklistItems = [
    actionLine
      ? `<li><strong>${escapeHtml(t.deadlineDoLabel || "Do this")}:</strong> ${escapeHtml(actionLine)}</li>`
      : "",
    sendLine
      ? `<li><strong>${escapeHtml(t.deadlineSendLabel || "Send this")}:</strong> ${escapeHtml(sendLine)}</li>`
      : "",
    recipientLine
      ? `<li><strong>${escapeHtml(t.deadlineToWhomLabel || "To whom")}:</strong> ${escapeHtml(
          recipientLine
        )}</li>`
      : "",
  ]
    .filter(Boolean)
    .join("");

  return `
    <article class="${cardClassName}">
      <div class="deadline-card-head">
        ${hasOrderLabel ? `<p class="deadline-order">${escapeHtml(options.orderLabel)}</p>` : ""}
        <h3>${escapeHtml(title)}</h3>
        <p class="deadline-date">
          <span class="deadline-date-label">${escapeHtml(options.datePrefix || t.timelineDateLabel || "Date")}:</span>
          <strong>${escapeHtml(formatCraDate(deadline.dateIso, state.language))}</strong>
        </p>
        <p class="deadline-countdown deadline-countdown-${countdown.tone}">${escapeHtml(
          countdown.label
        )}</p>
      </div>
      ${checklistItems ? `<ul class="deadline-checklist">${checklistItems}</ul>` : ""}
      ${
        showDescription && !checklistItems
          ? `<p class="deadline-description">${escapeHtml(description)}</p>`
          : ""
      }
    </article>
  `;
}

function renderTimelineRequirementRows(t, deadline) {
  const action = t[deadline.actionKey] || "";
  const send = t[deadline.sendKey] || "";
  const recipient = t[deadline.recipientKey] || "";
  const doneWhen = t[deadline.doneKey] || "";

  return [
    action
      ? `<li><span>${escapeHtml(t.deadlineDoLabel || "Do this")}</span><p>${escapeHtml(action)}</p></li>`
      : "",
    send
      ? `<li><span>${escapeHtml(t.deadlineSendLabel || "Send this")}</span><p>${escapeHtml(send)}</p></li>`
      : "",
    recipient
      ? `<li><span>${escapeHtml(t.deadlineToWhomLabel || "To whom")}</span><p>${escapeHtml(
          recipient
        )}</p></li>`
      : "",
    doneWhen
      ? `<li><span>${escapeHtml(t.deadlineDoneWhenLabel || "Done when")}</span><p>${escapeHtml(
          doneWhen
        )}</p></li>`
      : "",
  ]
    .filter(Boolean)
    .join("");
}

function renderDeadlinePreview(t) {
  const timelineItems = CRA_MUST_TIMELINE.map((milestone) => {
    const deadlineModel = CRA_DEADLINES.find((item) => item.id === milestone.id);
    const title =
      t[milestone.shortTitleKey] || t[milestone.fallbackTitleKey] || milestone.id;
    const rows = deadlineModel ? renderTimelineRequirementRows(t, deadlineModel) : "";

    return `
      <li class="timeline-must-item timeline-must-item-intro">
        <span class="timeline-must-dot" aria-hidden="true"></span>
        <p class="timeline-must-date">${escapeHtml(formatCraDate(milestone.dateIso, state.language))}</p>
        <h3>${escapeHtml(title)}</h3>
        ${
          rows
            ? `
              <details class="timeline-entails-details timeline-must-details">
                <summary>${escapeHtml(t.timelineEntailsToggle || "What\u2019s required")}</summary>
                <ul class="timeline-entails-list">${rows}</ul>
              </details>
            `
            : ""
        }
      </li>
    `;
  }).join("");

  return `
    <section class="deadline-preview deadline-preview-intro">
      <div class="deadline-preview-head">
        <h2>${escapeHtml(t.introDeadlineTitle)}</h2>
        <p>${escapeHtml(t.introDeadlineDesc)}</p>
      </div>
      <ol class="timeline-must timeline-must-intro" aria-label="${escapeHtml(t.introDeadlineTitle)}">
        ${timelineItems}
      </ol>
    </section>
  `;
}

function renderIntroAudience(t) {
  return `
    <section class="intro-audience">
      <div class="intro-audience-head">
        <h2>${escapeHtml(t.introAudienceTitle || "Who is this assessment for?")}</h2>
        <p>${escapeHtml(
          t.introAudienceDesc ||
            "Teams that build, integrate, sell, or operate digital products in the EU market."
        )}</p>
      </div>
      <div class="intro-audience-grid">
        ${INTRO_AUDIENCE_MODEL.map(
          (item) => `
            <article class="intro-audience-card">
              <h3>${escapeHtml(t[item.titleKey] || item.titleKey)}</h3>
              <p>${escapeHtml(t[item.descKey] || item.descKey)}</p>
            </article>
          `
        ).join("")}
      </div>
    </section>
  `;
}

function renderIntro(t) {
  return `
    <section class="intro">
      <p class="intro-kicker">${escapeHtml(t.introKicker)}</p>
      <h1 tabindex="-1">${escapeHtml(t.introTitle)}</h1>
      <p class="lead">${escapeHtml(t.introDesc)}</p>

      <ul class="intro-meta">
        <li>
          <span>${escapeHtml(t.introTimeLabel)}</span>
          <strong>${escapeHtml(t.introTimeValue)}</strong>
        </li>
        <li>
          <span>${escapeHtml(t.introPrivacyLabel)}</span>
          <strong>${escapeHtml(t.introPrivacyValue)}</strong>
        </li>
        <li>
          <span>${escapeHtml(t.introCostLabel)}</span>
          <strong>${escapeHtml(t.introCostValue)}</strong>
        </li>
      </ul>

      ${renderIntroAudience(t)}
      ${renderDeadlinePreview(t)}

      <button data-action="start-assessment" class="btn btn-primary btn-lg">${escapeHtml(
        t.introButton
      )}</button>

      <div class="intro-disclaimer">
        <p><strong>${escapeHtml(t.noteLabel)}</strong> ${escapeHtml(t.introDisclaimer)}</p>
      </div>
    </section>
  `;
}

function renderCraFlow(t) {
  return `
    <div class="timeline-flow-wrap">
      <h3>${escapeHtml(t.timelineFlowTitle)}</h3>
      <ol class="timeline-flow" aria-label="${escapeHtml(t.timelineFlowTitle)}">
        ${CRA_FLOW_STEPS.map((step, index) => {
          const dateLabel = step.dateIso
            ? formatCraDate(step.dateIso, state.language)
            : t[step.dateLabelKey] || "";
          return `
            <li class="flow-step">
              <p class="flow-step-date">${escapeHtml(dateLabel)}</p>
              <h4>${escapeHtml(t[step.shortTitleKey] || t[step.titleKey] || step.id)}</h4>
              <span class="flow-step-index">${index + 1}</span>
            </li>
          `;
        }).join("")}
      </ol>
    </div>
  `;
}

function renderTimelineEntails(t) {
  const cards = CRA_DEADLINES.map((deadline) => {
    const title = t[deadline.shortTitleKey] || t[deadline.titleKey] || deadline.id;
    const rows = renderTimelineRequirementRows(t, deadline);

    return `
      <article class="timeline-entails-card">
        <p class="timeline-entails-date">${escapeHtml(formatCraDate(deadline.dateIso, state.language))}</p>
        <h3>${escapeHtml(title)}</h3>
        ${
          rows
            ? `
              <details class="timeline-entails-details">
                <summary>${escapeHtml(t.timelineEntailsToggle || "What\u2019s required")}</summary>
                <ul class="timeline-entails-list">${rows}</ul>
              </details>
            `
            : ""
        }
      </article>
    `;
  }).join("");

  return `
    <div class="timeline-entails">
      <h3>${escapeHtml(t.timelineEntailsTitle || "What each deadline entails")}</h3>
      <p>${escapeHtml(
        t.timelineEntailsDesc || "Use this as a short checklist for what should be ready by each date."
      )}</p>
      <div class="timeline-entails-grid">
        ${cards}
      </div>
    </div>
  `;
}

function getRiskConditionedStatusLabel(t, answerSet) {
  const role = answerSet["q_organization_role"];
  const developsProducts = answerSet["q_develop_products"];
  const marketAvailability = answerSet["q_market_availability"];
  const productExemptionAnswers = normalizeProductExemptionAnswers(answerSet["q_product_exemption"]);
  const hasUncertainSignals =
    role === "Other" ||
    developsProducts === "Uncertain" ||
    marketAvailability === "Uncertain" ||
    productExemptionAnswers.includes(EXEMPTION_UNCERTAIN_OPTION);

  if (hasUncertainSignals) {
    return t.requiredAreaRiskConditionedReview || t.requiredAreaRiskConditioned;
  }

  if (role === "System Integrator (integrate components into systems)") {
    return t.requiredAreaRiskConditionedIntegrator || t.requiredAreaRiskConditioned;
  }

  if (marketAvailability === "Yes, offered as a service (SaaS, cloud, etc.)") {
    return t.requiredAreaRiskConditionedService || t.requiredAreaRiskConditioned;
  }

  return t.requiredAreaRiskConditioned || t.requiredAreaInScope;
}

function renderRequiredAreaCards(t, areas, statusLabel) {
  return areas
    .map(
      (area) => `
        <article class="quick-domain-card">
          <div class="quick-domain-head">
            <h3>${escapeHtml(t[area.labelKey] || area.labelKey)}</h3>
            <span class="badge badge-inline">${escapeHtml(statusLabel)}</span>
          </div>
          <p class="quick-domain-meta">${escapeHtml(t[area.descriptionKey] || area.descriptionKey)}</p>
        </article>
      `
    )
    .join("");
}

function renderRequiredAreas(t, applicability, answerSet = state.answers) {
  const inScope = Boolean(applicability.applicable);
  const sectionDescription = inScope
    ? t.requiredAreasDescInScope || t.requiredAreasDesc
    : t.requiredAreasDescNotInScope || t.requiredAreasDesc;
  const alwaysRequiredAreas = REQUIRED_AREA_MODEL.filter(
    (area) => area.requirementType === "always_required"
  );
  const riskConditionedAreas = REQUIRED_AREA_MODEL.filter(
    (area) => area.requirementType === "risk_conditioned"
  );
  const riskConditionedStatusLabel = getRiskConditionedStatusLabel(t, answerSet);

  return `
    <section class="panel panel-plain">
      <div class="section-title quick-section-title">
        <h2>${escapeHtml(t.requiredAreasTitle)}</h2>
        <p>${escapeHtml(sectionDescription)}</p>
      </div>
      ${
        inScope
          ? `
            <div class="quick-domain-section">
              <h3>${escapeHtml(t.requiredAreasAlwaysGroupTitle || "Always required obligations")}</h3>
              <p>${escapeHtml(
                t.requiredAreasAlwaysGroupDesc ||
                  "These obligations generally apply across in-scope products."
              )}</p>
              <div class="quick-domain-grid">
                ${renderRequiredAreaCards(t, alwaysRequiredAreas, t.requiredAreaInScope)}
              </div>
            </div>
            <div class="quick-domain-section">
              <h3>${escapeHtml(
                t.requiredAreasRiskGroupTitle || "Risk- and context-dependent implementation"
              )}</h3>
              <p>${escapeHtml(
                t.requiredAreasRiskGroupDesc ||
                  "Implementation depth depends on product risk analysis, intended use, and technical context."
              )}</p>
              <div class="quick-domain-grid">
                ${renderRequiredAreaCards(t, riskConditionedAreas, riskConditionedStatusLabel)}
              </div>
            </div>
          `
          : `
            <div class="quick-domain-grid">
              ${renderRequiredAreaCards(t, REQUIRED_AREA_MODEL, t.requiredAreaBestPractice)}
            </div>
          `
      }
    </section>
  `;
}

function renderCraTimeline(t) {
  const timelineItems = CRA_MUST_TIMELINE.map((milestone) => {
    const countdown = getCountdownState(milestone.dateIso, t);
    const title =
      t[milestone.shortTitleKey] || t[milestone.fallbackTitleKey] || milestone.id;
    return `
      <li class="timeline-must-item timeline-must-item-${countdown.tone}">
        <span class="timeline-must-dot" aria-hidden="true"></span>
        <p class="timeline-must-date">${escapeHtml(formatCraDate(milestone.dateIso, state.language))}</p>
        <h3>${escapeHtml(title)}</h3>
        <p class="timeline-must-countdown">${escapeHtml(countdown.label)}</p>
      </li>
    `;
  }).join("");

  return `
    <section class="panel panel-muted">
      <div class="section-title quick-section-title">
        <h2>${escapeHtml(t.timelineMustTitle || t.timelineTitle)}</h2>
        <p>${escapeHtml(t.timelineMustDesc || t.timelineDesc)}</p>
      </div>
      <ol class="timeline-must" aria-label="${escapeHtml(t.timelineMustTitle || t.timelineTitle)}">
        ${timelineItems}
      </ol>
      ${renderTimelineEntails(t)}
    </section>
  `;
}

function renderActionCta(t) {
  return `
    <section class="panel panel-muted">
      <h3>${escapeHtml(t.actionCtaTitle)}</h3>
      <p>${escapeHtml(t.actionCtaDesc)}</p>
      <div class="actions-row">
        <a href="${craCrashCourseUrl}" target="_blank" rel="noreferrer" class="btn btn-primary">${escapeHtml(
          t.actionCtaCourse || t.actionCtaContact
        )}</a>
        <a href="${linkedInUrl}" target="_blank" rel="noreferrer" class="btn btn-secondary">
          <img src="public/linkedin.svg" alt="" aria-hidden="true" class="btn-icon" />
          ${escapeHtml(t.actionCtaLinkedIn || "Contact us on LinkedIn")}
        </a>
      </div>
    </section>
  `;
}

function renderNextSteps(t, applicability) {
  if (applicability.applicable) {
    return `
      <section class="panel panel-plain">
        <h2>${escapeHtml(t.nextStepsTitleInScope || "What to do now")}</h2>
        <ul>
          <li>${escapeHtml(
            t.nextStepsInScopeItem1 ||
              "CRA likely applies to at least part of your product scope."
          )}</li>
          <li>${escapeHtml(
            t.nextStepsInScopeItem2 ||
              "Start with product risk analysis and map required controls for your context."
          )}</li>
          <li>${escapeHtml(
            t.nextStepsInScopeItem3 ||
              "Keep concise evidence: risk analysis, vulnerability process, updates, and documentation."
          )}</li>
        </ul>
      </section>
    `;
  }

  return `
    <section class="panel panel-plain">
      <h2>${escapeHtml(t.nextStepsTitleOutOfScope || "What to do now")}</h2>
      <ul>
        <li>${escapeHtml(
          t.nextStepsOutOfScopeItem1 ||
            "CRA is likely not directly applicable to this scope."
        )}</li>
        <li>${escapeHtml(
          t.nextStepsOutOfScopeItem2 ||
            "Keep a basic security baseline: risk review, vulnerability handling, updates, and documentation."
        )}</li>
        <li>${escapeHtml(
          t.nextStepsOutOfScopeItem3 ||
            "Reassess if your role, product type, or market placement changes."
        )}</li>
      </ul>
    </section>
  `;
}

function renderRequirementBreadth(t, applicability) {
  const alwaysRequiredAreas = REQUIRED_AREA_MODEL.filter(
    (area) => area.requirementType === "always_required"
  );
  const riskConditionedAreas = REQUIRED_AREA_MODEL.filter(
    (area) => area.requirementType === "risk_conditioned"
  );
  const inScope = Boolean(applicability.applicable);

  const renderAreaList = (areas) =>
    areas.map((area) => `<li>${escapeHtml(t[area.labelKey] || area.labelKey)}</li>`).join("");

  if (inScope) {
    return `
      <section class="panel panel-plain">
        <h2>${escapeHtml(t.breadthTitle || "Requirement breadth")}</h2>
        <p>${escapeHtml(
          t.breadthDescInScope ||
            "CRA scope usually requires work across multiple product, process, and governance areas."
        )}</p>
        <h3>${escapeHtml(t.breadthAlwaysTitle || "Typically mandatory")}</h3>
        <ul>${renderAreaList(alwaysRequiredAreas)}</ul>
        <h3>${escapeHtml(t.breadthRiskTitle || "Risk- and context-dependent")}</h3>
        <ul>${renderAreaList(riskConditionedAreas)}</ul>
      </section>
    `;
  }

  return `
    <section class="panel panel-plain">
      <h2>${escapeHtml(t.breadthTitle || "Requirement breadth")}</h2>
      <p>${escapeHtml(
        t.breadthDescOutOfScope ||
          "Even out of scope, these are the main areas teams usually need for a strong baseline."
      )}</p>
      <ul>${renderAreaList(REQUIRED_AREA_MODEL)}</ul>
    </section>
  `;
}

function renderTimingSnapshot(t) {
  const cards = CRA_DEADLINES.map((deadline) =>
    renderDeadlineCard(t, deadline, {
      compact: true,
      showDescription: false,
      datePrefix: t.timelineDateLabel,
    })
  )
    .join("");

  return `
    <section class="panel panel-muted">
      <h2>${escapeHtml(t.timingSnapshotTitle || "Key CRA dates")}</h2>
      <p>${escapeHtml(
        t.timingSnapshotDesc ||
          "Use these milestones to plan when readiness, reporting, and full compliance capabilities must be in place."
      )}</p>
      <div class="deadline-grid deadline-grid-compact">
        ${cards}
      </div>
    </section>
  `;
}

function renderDevelopmentNotice(t) {
  if (!SHOW_DEVELOPMENT_NOTICE || developmentNoticeDismissed) {
    return "";
  }

  return `
    <div class="dev-notice-backdrop no-print" role="presentation">
      <section class="dev-notice" role="dialog" aria-modal="true" aria-labelledby="development-notice-title">
        <p class="dev-notice-kicker">${escapeHtml(t.developmentNoticeKicker)}</p>
        <h2 id="development-notice-title">${escapeHtml(t.developmentNoticeTitle)}</h2>
        <p>${escapeHtml(t.developmentNoticeBody)}</p>
        <button data-action="dismiss-development-notice" class="btn btn-primary" type="button">${escapeHtml(
          t.developmentNoticeButton
        )}</button>
      </section>
    </div>
  `;
}

function renderQualificationStep(t) {
  const currentQ = qualificationQuestions[state.qualificationIndex];
  const selected = state.answers[currentQ.id];
  const questionContent = getQuestionContent(currentQ, t);
  const isMultiSelect = Boolean(currentQ.allowMultiple);
  const isProductExemptionQuestion = currentQ.id === "q_product_exemption";
  const exemptionState = isProductExemptionQuestion
    ? getProductExemptionSelectionState(selected)
    : null;
  const selectedValues = Array.isArray(selected)
    ? selected
    : typeof selected === "string" && selected
      ? [selected]
      : [];
  const progress = ((state.qualificationIndex + 1) / qualificationQuestions.length) * 100;
  const questionTitleId = `question-title-${currentQ.id}`;
  const questionDescriptionId = `question-description-${currentQ.id}`;
  const progressLabel = `${t.assessmentProgress}: ${t.qualQuestion} ${state.qualificationIndex + 1} ${t.qualOf} ${
    qualificationQuestions.length
  }`;
  const orderedOptions = isProductExemptionQuestion
    ? [
        ...questionContent.options.filter(({ value }) => !EXEMPTION_EXCLUSIVE_OPTIONS.has(value)),
        ...questionContent.options.filter(({ value }) => EXEMPTION_EXCLUSIVE_OPTIONS.has(value)),
      ]
    : questionContent.options;
  const optionsMarkup = orderedOptions
    .map(({ value, label }) => {
      const isExclusiveOption = isProductExemptionQuestion && EXEMPTION_EXCLUSIVE_OPTIONS.has(value);
      const selectedPool = isProductExemptionQuestion ? exemptionState.selectedValues : selectedValues;
      const isChecked = selectedPool.includes(value);
      const isDisabled = isProductExemptionQuestion
        ? isExclusiveOption
          ? exemptionState.disableExclusiveOptions
          : exemptionState.disableSpecificOptions
        : false;
      const categoryNote =
        currentQ.id === "q_organization_role" && getOrganizationRoleNote(value, t)
          ? `<small>${escapeHtml(getOrganizationRoleNote(value, t))}</small>`
          : "";
      const exemptionTypeAttr = isProductExemptionQuestion
        ? `data-exemption-option-type="${isExclusiveOption ? "exclusive" : "specific"}"`
        : "";
      return `
        <label class="option ${isExclusiveOption ? "option-exclusive" : ""} ${isChecked ? "selected" : ""} ${
          isDisabled ? "is-disabled" : ""
        }">
          <input type="${isMultiSelect ? "checkbox" : "radio"}" data-question="${currentQ.id}" ${exemptionTypeAttr} name="${
            currentQ.id
          }" value="${escapeHtml(value)}" ${isChecked ? "checked" : ""} ${isDisabled ? "disabled" : ""} />
          <span>${escapeHtml(label)}</span>
          ${categoryNote}
        </label>
      `;
    })
    .join("");

  return `
    <section class="question-screen question-screen-flow">
      <div class="progress-meta" aria-live="polite">${escapeHtml(
        `${t.qualQuestion} ${state.qualificationIndex + 1} ${t.qualOf} ${qualificationQuestions.length}`
      )}</div>
      <div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(
        progress
      )}" aria-label="${escapeHtml(progressLabel)}"><span style="width:${progress}%;"></span></div>

      <h2 id="${questionTitleId}" tabindex="-1">${escapeHtml(questionContent.question)}</h2>
      <p id="${questionDescriptionId}">${escapeHtml(questionContent.description)}</p>

      <fieldset class="options" role="${isMultiSelect ? "group" : "radiogroup"}" aria-labelledby="${questionTitleId}" aria-describedby="${questionDescriptionId}">
        <legend class="sr-only">${escapeHtml(
          isMultiSelect ? t.chooseAnyOptions : t.chooseOneOption
        )}</legend>
        ${optionsMarkup}
      </fieldset>

      <div class="nav-row">
        <button data-action="qual-back" class="btn btn-ghost" ${
          state.qualificationIndex === 0 ? "disabled" : ""
        }>${escapeHtml(t.backButton)}</button>
        <button data-action="qual-next" class="btn btn-primary" ${
          isAnswerProvided(selected) ? "" : "disabled"
        }>${escapeHtml(
          state.qualificationIndex < qualificationQuestions.length - 1 ? t.nextButton : t.finishButton
        )}</button>
      </div>
    </section>
  `;
}

function renderResultsStep(t) {
  const applicability = evaluateApplicabilityForAnswers(state.language, state.answers);

  const detailContent = `
    ${renderNextSteps(t, applicability)}
    ${renderRequirementBreadth(t, applicability)}
    ${renderTimingSnapshot(t)}
  `;

  return `
    <section class="results">
      <h1 tabindex="-1">${escapeHtml(t.resultTitle)}</h1>
      <div class="applicability ${applicability.applicable ? "applicable" : "not-applicable"}">
        <h2>${escapeHtml(applicability.applicable ? t.applicable : t.notApplicable)}</h2>
        <p>${escapeHtml(applicability.reason)}</p>
      </div>

      ${renderActionCta(t)}

      <details class="results-more">
        <summary>${escapeHtml(
          t.resultsMoreSummary || "Read requirement scope and timeline details"
        )}</summary>
        <div class="results-more-content">
          ${detailContent}
        </div>
      </details>

      <div class="footer-actions">
        <button data-action="start-over" class="btn btn-dark">${escapeHtml(t.startOver)}</button>
      </div>
    </section>
  `;
}

function render() {
  if (!root) {
    return;
  }

  const t = translations[state.language] || translations.en;
  const pageStepClass = !state.assessmentStarted ? "step-intro" : `step-${state.step}`;
  const nextViewKey = getRenderViewKey();

  let bodyHtml = "";
  if (!state.assessmentStarted) {
    bodyHtml = renderIntro(t);
  } else if (state.step === "qualify") {
    bodyHtml = renderQualificationStep(t);
  } else {
    bodyHtml = renderResultsStep(t);
  }

  root.innerHTML = `
    <div class="page ${pageStepClass}">
      <div class="bg-orb bg-orb-a" aria-hidden="true"></div>
      <div class="bg-orb bg-orb-b" aria-hidden="true"></div>
      <div class="language-toggle no-print" role="group" aria-label="${escapeHtml(
        t.languageSelectorLabel
      )}">
        <span class="${state.language === "en" ? "active" : ""}">EN</span>
        <button data-action="toggle-language" class="toggle" type="button" aria-pressed="${
          state.language === "sv"
        }" aria-label="${escapeHtml(
          state.language === "en" ? t.switchToSwedish : t.switchToEnglish
        )}">
          <span class="knob ${state.language === "sv" ? "right" : ""}"></span>
        </button>
        <span class="${state.language === "sv" ? "active" : ""}">SV</span>
      </div>

      <header class="header no-print">
        <div class="header-shell">
          <img src="public/logo.png" alt="Cybersecurity+" width="300" height="80" class="brand-logo" />
        </div>
      </header>

      <main class="main-content" id="main-content">
        ${bodyHtml}
      </main>

      ${renderDevelopmentNotice(t)}
    </div>
  `;

  document.documentElement.lang = state.language;
  syncProductExemptionUi();

  if (pendingFocusSelector) {
    const focusTarget = root.querySelector(pendingFocusSelector);
    if (focusTarget instanceof HTMLElement) {
      focusTarget.focus();
    }
    pendingFocusSelector = "";
  } else if (lastRenderedViewKey && nextViewKey !== lastRenderedViewKey) {
    focusPrimaryHeading();
  }

  lastRenderedViewKey = nextViewKey;
}

root?.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof Element)) {
    return;
  }

  const summary = target.closest("details > summary");
  if (summary && summary.parentElement instanceof HTMLDetailsElement) {
    event.preventDefault();
    summary.parentElement.open = !summary.parentElement.open;
    return;
  }

  const button = target.closest("[data-action]");
  if (!button) {
    return;
  }

  const action = button.dataset.action;

  switch (action) {
    case "toggle-language": {
      const nextLanguage = state.language === "en" ? "sv" : "en";
      pendingFocusSelector = '[data-action="toggle-language"]';
      setState({ language: nextLanguage });
      break;
    }
    case "start-assessment": {
      setState({ assessmentStarted: true });
      break;
    }
    case "qual-back": {
      if (state.qualificationIndex > 0) {
        setState({ qualificationIndex: state.qualificationIndex - 1 });
      }
      break;
    }
    case "qual-next": {
      const currentQ = qualificationQuestions[state.qualificationIndex];
      if (!isAnswerProvided(state.answers[currentQ.id])) {
        break;
      }

      if (state.qualificationIndex < qualificationQuestions.length - 1) {
        setState({ qualificationIndex: state.qualificationIndex + 1 });
      } else {
        setState({
          step: "results",
        });
      }
      break;
    }
    case "start-over": {
      state = { ...initialState };
      localStorage.removeItem(STORAGE_KEY);
      render();
      break;
    }
    case "dismiss-development-notice": {
      dismissDevelopmentNotice();
      render();
      break;
    }
    default:
      break;
  }
});

root?.addEventListener("change", (event) => {
  const input = event.target;
  if (!(input instanceof HTMLInputElement)) {
    return;
  }

  if ((input.type !== "radio" && input.type !== "checkbox") || !input.dataset.question) {
    return;
  }

  const questionId = input.dataset.question;

  if (input.type === "checkbox") {
    const safeQuestionId =
      typeof CSS !== "undefined" && typeof CSS.escape === "function"
        ? CSS.escape(questionId)
        : questionId;
    let checkedValues = Array.from(
      root?.querySelectorAll(`input[type="checkbox"][name="${safeQuestionId}"]:checked`) || []
    )
      .filter((field) => field instanceof HTMLInputElement)
      .map((field) => field.value);

    if (questionId === "q_product_exemption") {
      if (EXEMPTION_EXCLUSIVE_OPTIONS.has(input.value)) {
        checkedValues = input.checked ? [input.value] : [];
      } else {
        checkedValues = checkedValues.filter(
          (value) => !EXEMPTION_EXCLUSIVE_OPTIONS.has(value)
        );
      }
      checkedValues = normalizeProductExemptionAnswers(checkedValues);

      const checkboxes = root?.querySelectorAll(`input[type="checkbox"][name="${safeQuestionId}"]`) || [];
      checkboxes.forEach((field) => {
        if (field instanceof HTMLInputElement) {
          field.checked = checkedValues.includes(field.value);
        }
      });
    }

    updateAnswers(questionId, checkedValues.length > 0 ? checkedValues : undefined);
  } else {
    updateAnswers(questionId, input.value);
  }

  syncOptionSelectionUi(questionId);
  if (questionId === "q_product_exemption") {
    syncProductExemptionUi();
  }
  syncNextButtonState();
});

render();
