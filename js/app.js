import {
  qualificationQuestions,
  detailedQuestions,
  securityMeasures,
} from "./cyberResilienceData.js";
import { translations } from "./translations.js";

const STORAGE_KEY = "cra_assessment_progress_v1";
const DEV_NOTICE_DISMISSED_KEY = "cra_dev_notice_dismissed_v1";
const SHOW_DEVELOPMENT_NOTICE = true;

const linkedInUrl = "https://www.linkedin.com/company/devies-cybersecurity";
const servicesUrl = "https://www.devies.se/product-category/cybersecurity/";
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

const initialState = {
  language: "en",
  step: "qualify",
  answers: {},
  qualificationIndex: 0,
  detailedIndex: 0,
  assessmentStarted: false,
  detailedAssessmentCompleted: false,
  detailedAssessmentStarted: false,
  detailedNudgeDismissed: false,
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
    next.step = ["qualify", "detailed", "results"].includes(next.step)
      ? next.step
      : "qualify";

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
    next.detailedIndex = sanitizeIndex(next.detailedIndex, detailedQuestions.length);
    next.assessmentStarted = Boolean(next.assessmentStarted);
    next.detailedAssessmentCompleted = Boolean(next.detailedAssessmentCompleted);
    next.detailedAssessmentStarted = Boolean(next.detailedAssessmentStarted);
    next.detailedNudgeDismissed = Boolean(next.detailedNudgeDismissed);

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

  if (state.step === "detailed" && state.detailedAssessmentStarted) {
    return detailedQuestions[state.detailedIndex]?.id || "";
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

  if (state.step === "detailed") {
    return state.detailedAssessmentStarted ? `detailed-${state.detailedIndex}` : "detailed-intro";
  }

  return `results-${state.detailedAssessmentCompleted ? "complete" : "partial"}-${
    state.detailedNudgeDismissed ? "dismissed" : "shown"
  }`;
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
  const buttonSelector =
    state.step === "qualify"
      ? '[data-action="qual-next"]'
      : state.step === "detailed" && state.detailedAssessmentStarted
        ? '[data-action="detailed-next"]'
        : "";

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
        ? "Applicability could not be determined. Please complete all qualification questions to see your CRA status."
        : "Vi kunde inte avgöra tillämpligheten. Besvara alla kvalificeringsfrågor för att se er CRA-status.";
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
        ? "Your products appear to be covered by sector-specific regulatory frameworks (for example medical, aviation, or radio-equipment rules). In those cases, CRA typically does not apply to the same scope. Confirm with your relevant sectoral authority."
        : "Era produkter verkar omfattas av sektorsspecifika regelverk (t.ex. för medicinteknik, luftfart eller radioutrustning). I sådana fall gäller CRA normalt inte för samma omfattning. Verifiera med relevant sektorsmyndighet.";
  } else if (isNonManufacturer) {
    reason =
      activeLanguage === "en"
        ? "Based on your role and answers, the CRA applies primarily to manufacturers in your case. As a distributor, operator, or service role, you typically have limited obligations. You must still ensure products you place on the market meet CRA requirements (verify manufacturer compliance). Specific obligations are in Article 19-20."
        : "Utifrån er roll och era svar gäller CRA i ert fall främst tillverkare. Som distributör, operatör eller tjänsteaktör har ni normalt mer begränsade skyldigheter, men ni ska fortfarande säkerställa att produkter som tillhandahålls på marknaden uppfyller CRA. Se särskilt artiklarna 19-20.";
  } else if (!isMadeAvailableOnMarket && marketAvailability !== "Uncertain") {
    reason =
      activeLanguage === "en"
        ? "If products are developed exclusively for internal or private use (not made available on the market), the CRA does not apply. However, if you plan to offer them commercially in the future, CRA obligations will apply."
        : "Om produkter enbart utvecklas för internt eller privat bruk (och inte tillhandahålls på marknaden) gäller inte CRA. Om ni senare erbjuder dem kommersiellt blir CRA-kraven tillämpliga.";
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
        ? "Your organization is subject to the Cyber Resilience Act. As a manufacturer placing products with digital elements on the market, you must comply with all essential cybersecurity requirements (Article 13) and vulnerability handling requirements (Article 14). Proceed to the assessment to understand your specific obligations." +
          reliefSummary
        : "Er organisation omfattas av Cyber Resilience Act. Som tillverkare som tillhandahåller produkter med digitala element på marknaden ska ni uppfylla väsentliga cybersäkerhetskrav (artikel 13) och krav för sårbarhetshantering (artikel 14)." +
          reliefSummary;
  } else {
    reason =
      activeLanguage === "en"
        ? "We could not definitively determine your CRA status due to uncertain or mixed answers. Please review whether you: (1) Develop/manufacture products with digital elements, (2) Make them available on the market, (3) Are not already covered by overlapping sector-specific regulation for the same scope, and (4) Have a role aligned with manufacturer obligations."
        : "Vi kunde inte fastställa er CRA-status eftersom flera svar är osäkra eller motsägelsefulla. Granska särskilt om ni (1) utvecklar/tillverkar produkter med digitala element, (2) tillhandahåller dem på marknaden, (3) inte redan omfattas av överlappande sektorsspecifik reglering för samma omfattning och (4) har en roll som motsvarar tillverkaransvar.";
  }

  return { applicable, reason };
}

function hasDetailedProgress() {
  return (
    state.detailedIndex > 0 ||
    detailedQuestions.some((question) => isAnswerProvided(state.answers[question.id]))
  );
}

function getFirstUnansweredDetailedIndex(answerSet = state.answers) {
  return detailedQuestions.findIndex((question) => !answerSet[question.id]);
}

function openDetailedAssessment() {
  const firstUnansweredIndex = getFirstUnansweredDetailedIndex();

  if (firstUnansweredIndex === -1) {
    setState({ detailedAssessmentCompleted: true, step: "results" });
    return;
  }

  if (hasDetailedProgress()) {
    setState({
      detailedAssessmentCompleted: false,
      detailedAssessmentStarted: true,
      detailedIndex: firstUnansweredIndex,
      step: "detailed",
    });
  } else {
    setState({
      detailedAssessmentCompleted: false,
      detailedAssessmentStarted: false,
      detailedIndex: 0,
      step: "detailed",
    });
  }
}

function getApplicableMeasures() {
  return securityMeasures;
}

function getImplementationStatus(measureId) {
  const measure = securityMeasures.find((item) => item.id === measureId);
  if (!measure || !measure.relatedQuestionId) {
    return "unknown";
  }

  const answer = state.answers[measure.relatedQuestionId];
  if (!answer) {
    if (!state.detailedAssessmentCompleted) {
      return "skipped";
    }
    return "unknown";
  }

  const lower = answer.toLowerCase();

  if (answer === "N/A - software only") {
    return "notApplicable";
  }

  if (lower.includes("don't know") || lower.includes("uncertain")) {
    return "unknown";
  }

  if (
    lower.includes("never") ||
    /^no\b/i.test(answer) ||
    lower.includes("no formal") ||
    lower.includes("no protection") ||
    lower.includes("exploitable flaws")
  ) {
    return "notImplemented";
  }

  if (
    /^yes,\s*(comprehensive|rapid|complete|full|strong|secure|clear)/i.test(answer) ||
    /^yes,\s*\d+\+\syear/i.test(answer) ||
    [
      "Yes, always free",
      "Yes, security email/contact",
      "Yes, structured notifications",
      "Yes, clear support period",
      "Yes, physical security measures",
      "Yes, DoS protection in place",
      "Yes, minimal attack surface",
      "Yes, strict minimization",
      "Yes, free but we monetize through other means",
    ].includes(answer)
  ) {
    return "implemented";
  }

  if (
    lower.includes("partial") ||
    lower.includes("mostly") ||
    lower.includes("basic") ||
    lower.includes("minimal") ||
    lower.includes("some") ||
    lower.includes("informal") ||
    lower.includes("slowly") ||
    lower.includes("slower") ||
    lower.includes("usually") ||
    lower.includes("embedded") ||
    lower.includes("posted") ||
    [
      "User must manually check",
      "Only available for enterprise",
      "Basic auth only",
      "Limited access control",
      "Minimal encryption",
      "Mostly minimal data",
      "Basic screening only",
      "Basic protection",
      "Many features enabled",
      "Some basic measures",
      "5-7 year archive",
      "Report but slower",
      "Email notifications",
      "Sometimes costs",
    ].includes(answer)
  ) {
    return "partial";
  }

  return "unknown";
}

function getStatusLabel(status, t) {
  if (status === "notApplicable" && t.notApplicableMeasure) {
    return t.notApplicableMeasure;
  }
  if (status === "partial" && t.partiallyImplemented) {
    return t.partiallyImplemented;
  }
  return t[status] || status;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function generateEmailBody(t, applicability) {
  const lines = [t.emailTitle, ""];

  lines.push(`${t.emailApplicabilityLabel}: ${applicability.applicable ? t.applicable : t.notApplicable}`);
  lines.push(`${t.emailReasonLabel}: ${applicability.reason}`);
  lines.push("");

  getApplicableMeasures().forEach((measure) => {
    const status = getImplementationStatus(measure.id);
    lines.push(`${t.emailMeasureLabel}: ${measure.title}`);
    lines.push(`${t.emailStatusLabel}: ${getStatusLabel(status, t)}`);
    lines.push("");
  });

  lines.push("---");
  lines.push(`${t.legalDisclaimer}: ${t.legalText}`);
  lines.push("");
  lines.push(t.emailFooter);

  return encodeURIComponent(lines.join("\n"));
}

function handlePrintRequirements(t, applicability) {
  const measures = getApplicableMeasures();
  const generatedAt = new Intl.DateTimeFormat(state.language === "sv" ? "sv-SE" : "en-US", {
    dateStyle: "long",
    timeStyle: "short",
  }).format(new Date());

  const categoryKeys = Array.from(new Set(measures.map((measure) => measure.category)));

  const sectionsHtml = categoryKeys
    .map((categoryKey) => {
      const categoryMeasures = measures.filter((measure) => measure.category === categoryKey);
      const rowsHtml = categoryMeasures
        .map((measure) => {
          const status = getImplementationStatus(measure.id);
          return `
            <tr>
              <td class="title">${escapeHtml(measure.title)}</td>
              <td class="status">${escapeHtml(getStatusLabel(status, t))}</td>
            </tr>
          `;
        })
        .join("");

      return `
        <section class="category">
          <h2>${escapeHtml(t[categoryKey] || categoryKey)}</h2>
          <table>
            <thead>
              <tr>
                <th>${escapeHtml(t.emailMeasureLabel)}</th>
                <th>${escapeHtml(t.emailStatusLabel)}</th>
              </tr>
            </thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        </section>
      `;
    })
    .join("");

  const reportHtml = `<!doctype html>
<html lang="${state.language}">
  <head>
    <meta charset="utf-8" />
    <title>${escapeHtml(t.printableRequirementsTitle)}</title>
    <style>
      body { margin: 24px; color: #111827; font-family: Arial, sans-serif; line-height: 1.35; }
      h1 { margin: 0 0 8px; font-size: 26px; }
      .meta { margin: 0 0 12px; font-size: 12px; color: #4b5563; }
      .summary { margin: 16px 0 20px; border: 1px solid #d1d5db; border-radius: 8px; padding: 12px; }
      .summary h2 { margin: 0 0 8px; font-size: 18px; }
      .summary p { margin: 0; font-size: 12px; white-space: pre-line; }
      .disclaimer { border-color: #b91c1c; background: #fef2f2; }
      .disclaimer h2 { color: #7f1d1d; }
      .category { margin: 0 0 22px; }
      .category h2 { margin: 0 0 8px; font-size: 18px; }
      table { width: 100%; border-collapse: collapse; table-layout: fixed; }
      th, td { border: 1px solid #d1d5db; padding: 8px; text-align: left; vertical-align: top; font-size: 12px; }
      th { background: #f3f4f6; }
      .title { width: 76%; }
      .status { width: 24%; white-space: nowrap; }
      @page { margin: 14mm; }
    </style>
  </head>
  <body>
    <h1>${escapeHtml(t.printableRequirementsTitle)}</h1>
    <p class="meta">${escapeHtml(t.generatedOnLabel)}: ${escapeHtml(generatedAt)}</p>
    <p class="meta">${escapeHtml(t.emailApplicabilityLabel)}: ${escapeHtml(
      applicability.applicable ? t.applicable : t.notApplicable
    )}</p>
    <section class="summary">
      <h2>${escapeHtml(applicability.applicable ? t.applicable : t.notApplicable)}</h2>
      <p>${escapeHtml(applicability.reason)}</p>
    </section>
    <section class="summary disclaimer">
      <h2>${escapeHtml(t.legalDisclaimer)}</h2>
      <p>${escapeHtml(t.legalText)}</p>
    </section>
    ${sectionsHtml}
  </body>
</html>`;

  const printWindow = window.open("about:blank", "_blank");
  if (!printWindow) {
    window.print();
    return;
  }

  printWindow.document.open();
  printWindow.document.write(reportHtml);
  printWindow.document.close();

  let hasPrinted = false;
  const triggerPrint = () => {
    if (hasPrinted) {
      return;
    }
    hasPrinted = true;
    printWindow.focus();
    printWindow.print();
    printWindow.onafterprint = () => printWindow.close();
  };

  printWindow.onload = triggerPrint;
  setTimeout(triggerPrint, 300);
}

function renderRequirementsStatusOverview(t) {
  const detailedProgressExists = hasDetailedProgress();

  const measuresWithStatus = getApplicableMeasures().map((measure) => ({
    measure,
    status: getImplementationStatus(measure.id),
    title: measure.title,
  }));

  const statusOrder = {
    skipped: 0,
    notImplemented: 1,
    partial: 2,
    unknown: 3,
    notApplicable: 4,
    implemented: 5,
  };

  const categoryKeys = Array.from(new Set(measuresWithStatus.map(({ measure }) => measure.category)));

  const statusCounts = measuresWithStatus.reduce(
    (acc, { status }) => {
      acc[status] += 1;
      return acc;
    },
    {
      implemented: 0,
      partial: 0,
      notImplemented: 0,
      unknown: 0,
      notApplicable: 0,
      skipped: 0,
    }
  );

  const statusClass = {
    implemented: "badge badge-green",
    partial: "badge badge-yellow",
    notImplemented: "badge badge-red",
    unknown: "badge badge-gray",
    notApplicable: "badge badge-gray",
    skipped: "badge badge-amber",
  };

  const groupedMeasuresHtml = categoryKeys
    .map((categoryKey) => {
      const categoryMeasures = measuresWithStatus
        .filter(({ measure }) => measure.category === categoryKey)
        .sort((a, b) => {
          const orderDiff = statusOrder[a.status] - statusOrder[b.status];
          if (orderDiff !== 0) {
            return orderDiff;
          }
          return a.title.localeCompare(b.title);
        });

      return `
        <section class="overview-category">
          <div class="overview-category-head">
            <h4>${escapeHtml(t[categoryKey] || categoryKey)}</h4>
            <span class="badge badge-inline">${escapeHtml(String(categoryMeasures.length))}</span>
          </div>
          <div class="measure-list compact">
            ${categoryMeasures
              .map(
                ({ measure, status, title }) => `
                <div class="measure-card ${status === "skipped" ? "skipped" : ""}">
                  <div>${escapeHtml(title)}</div>
                  <span class="${statusClass[status]}">${escapeHtml(getStatusLabel(status, t))}</span>
                  <p>${escapeHtml(measure.description)}</p>
                </div>
              `
              )
              .join("")}
          </div>
        </section>
      `;
    })
    .join("");

  return `
    <section class="panel panel-muted">
      <div class="panel-row">
        <p>${escapeHtml(t.skippedRequirementsIntro)}</p>
        <button data-action="open-detailed" class="btn btn-primary">${escapeHtml(
          detailedProgressExists ? t.detailedAssessment : t.startDetailedAssessment
        )}</button>
      </div>
      <div class="status-chips">
        ${["implemented", "partial", "notImplemented", "unknown", "notApplicable", "skipped"]
          .map(
            (status) =>
              `<span class="${statusClass[status]}">${escapeHtml(
                `${getStatusLabel(status, t)}: ${statusCounts[status]}`
              )}</span>`
          )
          .join("")}
      </div>
      <details>
        <summary>${escapeHtml(t.skippedRequirementsSummary)} (${measuresWithStatus.length})</summary>
        <div class="measure-groups">
          ${groupedMeasuresHtml}
        </div>
      </details>
    </section>
  `;
}

function renderDetailedBreakdown(t, bestPracticeOnly) {
  const categoryKeys = Array.from(new Set(getApplicableMeasures().map((item) => item.category)));

  return `
    <section>
      <div class="section-title">
        <h2>${escapeHtml(
          bestPracticeOnly ? t.bestPracticeAssessmentTitle : t.securityRequirements
        )}</h2>
        <p>${escapeHtml(bestPracticeOnly ? t.bestPracticeAssessmentDesc : t.yourImplementation)}</p>
      </div>
      ${categoryKeys
        .map((categoryKey) => {
          const measures = getApplicableMeasures().filter((item) => item.category === categoryKey);
          return `
            <div class="category-block">
              <h3>${escapeHtml(t[categoryKey] || categoryKey)}</h3>
              <div class="measure-list">
                ${measures
                  .map((measure) => {
                    const status = getImplementationStatus(measure.id);
                    return `
                      <article class="measure-card">
                        <div class="measure-header">
                          <h4>${escapeHtml(measure.title)}</h4>
                          <span class="badge badge-inline">${escapeHtml(
                            getStatusLabel(status, t)
                          )}</span>
                        </div>
                        <p class="measure-meta">${escapeHtml(`${t.category}: ${t[measure.category] || measure.category}`)}</p>
                        <p>${escapeHtml(measure.description)}</p>
                      </article>
                    `;
                  })
                  .join("")}
              </div>
            </div>
          `;
        })
        .join("")}
    </section>
  `;
}

function renderActionCta(t, regulation = false) {
  return `
    <section class="panel ${regulation ? "panel-muted" : "panel-plain"}">
      <h3>${escapeHtml(regulation ? t.regulationHelpTitle : t.actionCtaTitle)}</h3>
      <p>${escapeHtml(regulation ? t.regulationHelpDesc : t.actionCtaDesc)}</p>
      <div class="actions-row">
        <a href="${linkedInUrl}" target="_blank" rel="noreferrer" class="btn btn-primary">${escapeHtml(
          t.actionCtaLinkedIn
        )}</a>
        <a href="${servicesUrl}" target="_blank" rel="noreferrer" class="btn btn-secondary">${escapeHtml(
          t.actionCtaServices
        )}</a>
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

      <button data-action="start-assessment" class="btn btn-primary btn-lg">${escapeHtml(
        t.introButton
      )}</button>

      <div class="intro-disclaimer">
        <p><strong>${escapeHtml(t.noteLabel)}</strong> ${escapeHtml(t.introDisclaimer)}</p>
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

function renderDetailedStep(t) {
  if (!state.detailedAssessmentStarted) {
    return `
      <section class="question-screen question-screen-intro">
        <h2 tabindex="-1">${escapeHtml(t.assessmentIntroTitle)}</h2>
        <p>${escapeHtml(t.assessmentIntroDesc)}</p>
        <p>${escapeHtml(t.assessmentIntroNote)}</p>
        <div class="nav-row nav-row-wrap">
          <button data-action="detailed-back" class="btn btn-ghost">${escapeHtml(
            t.backButton
          )}</button>
          <button data-action="detailed-go-results" class="btn btn-secondary">${escapeHtml(
            t.goToResultsPage
          )}</button>
          <button data-action="detailed-start" class="btn btn-primary">${escapeHtml(
            t.assessmentIntroContinue
          )}</button>
        </div>
      </section>
    `;
  }

  const currentQ = detailedQuestions[state.detailedIndex];
  const selected = state.answers[currentQ.id] || "";
  const questionContent = getQuestionContent(currentQ, t);
  const progress = ((state.detailedIndex + 1) / detailedQuestions.length) * 100;
  const questionTitleId = `question-title-${currentQ.id}`;
  const questionDescriptionId = `question-description-${currentQ.id}`;
  const progressLabel = `${t.assessmentProgress}: ${t.qualQuestion} ${state.detailedIndex + 1} ${t.qualOf} ${
    detailedQuestions.length
  }`;

  return `
    <section class="question-screen question-screen-flow">
      <div class="progress-meta" aria-live="polite">${escapeHtml(
        `${t.qualQuestion} ${state.detailedIndex + 1} ${t.qualOf} ${detailedQuestions.length}`
      )}</div>
      <div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(
        progress
      )}" aria-label="${escapeHtml(progressLabel)}"><span style="width:${progress}%;"></span></div>

      <h2 id="${questionTitleId}" tabindex="-1">${escapeHtml(questionContent.question)}</h2>
      <p id="${questionDescriptionId}">${escapeHtml(questionContent.description)}</p>

      <fieldset class="options" role="radiogroup" aria-labelledby="${questionTitleId}" aria-describedby="${questionDescriptionId}">
        <legend class="sr-only">${escapeHtml(t.chooseOneOption)}</legend>
        ${questionContent.options
          .map(({ value, label }) => {
            const checked = selected === value ? "checked" : "";
            return `
              <label class="option ${checked ? "selected" : ""}">
                <input type="radio" data-question="${currentQ.id}" name="${currentQ.id}" value="${escapeHtml(
                  value
                )}" ${checked} />
                <span>${escapeHtml(label)}</span>
              </label>
            `;
          })
          .join("")}
      </fieldset>

      <div class="nav-row nav-row-wrap">
        <button data-action="detailed-back" class="btn btn-ghost">${escapeHtml(t.backButton)}</button>
        <button data-action="detailed-go-results" class="btn btn-secondary">${escapeHtml(
          t.goToResultsPage
        )}</button>
        <button data-action="detailed-skip-question" class="btn btn-secondary">${escapeHtml(
          t.skipQuestion
        )}</button>
        <button data-action="detailed-next" class="btn btn-primary" ${
          selected ? "" : "disabled"
        }>${escapeHtml(
          state.detailedIndex < detailedQuestions.length - 1 ? t.nextButton : t.finishButton
        )}</button>
      </div>
    </section>
  `;
}

function renderResultsStep(t) {
  const applicability = evaluateApplicabilityForAnswers(state.language, state.answers);

  let content = "";

  if (applicability.applicable) {
    if (!state.detailedAssessmentCompleted) {
      content += state.detailedNudgeDismissed
        ? ""
        : `
          <section class="panel panel-muted">
            <h3>${escapeHtml(t.recommendedNextStepTitle)}</h3>
            <p>${escapeHtml(t.recommendedNextStepDesc)}</p>
            <div class="actions-row">
              <button data-action="open-detailed" class="btn btn-primary">${escapeHtml(
                t.startDetailedAssessment
              )}</button>
              <button data-action="dismiss-detailed-nudge" class="btn btn-secondary">${escapeHtml(
                t.skipDetailedForNow
              )}</button>
            </div>
          </section>
        `;

      content += renderRequirementsStatusOverview(t);

      if (state.detailedNudgeDismissed) {
        content += renderActionCta(t, false);
      }
    } else {
      content += renderDetailedBreakdown(t, false);
      content += renderActionCta(t, false);
    }
  } else {
    if (!state.detailedAssessmentCompleted) {
      content += `
        <section class="panel panel-muted">
          <h3>${escapeHtml(t.notApplicableNextStepTitle)}</h3>
          <p>${escapeHtml(t.notApplicableNextStepDesc)}</p>
          <button data-action="open-detailed" class="btn btn-primary">${escapeHtml(
            t.takeDetailedAssessmentAnyway
          )}</button>
        </section>
      `;
      content += renderRequirementsStatusOverview(t);
      content += renderActionCta(t, true);
    } else {
      content += renderDetailedBreakdown(t, true);
      content += renderActionCta(t, true);
    }
  }

  return `
    <section class="results">
      <h1 tabindex="-1">${escapeHtml(t.resultTitle)}</h1>
      <div class="applicability ${applicability.applicable ? "applicable" : "not-applicable"}">
        <h2>${escapeHtml(applicability.applicable ? t.applicable : t.notApplicable)}</h2>
        <p>${escapeHtml(applicability.reason)}</p>
      </div>

      ${content}

      <div class="footer-actions">
        <button data-action="start-over" class="btn btn-dark">${escapeHtml(t.startOver)}</button>
        <button data-action="print" class="btn btn-primary">${escapeHtml(t.printRequirements)}</button>
        ${
          state.detailedAssessmentCompleted
            ? `<button data-action="email" class="btn btn-primary">${escapeHtml(t.emailResults)}</button>`
            : ""
        }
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
  } else if (state.step === "detailed") {
    bodyHtml = renderDetailedStep(t);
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

  const button = target.closest("[data-action]");
  if (!button) {
    return;
  }

  const action = button.dataset.action;
  const t = translations[state.language] || translations.en;
  const applicability = evaluateApplicabilityForAnswers(state.language, state.answers);

  switch (action) {
    case "toggle-language": {
      const nextLanguage = state.language === "en" ? "sv" : "en";
      pendingFocusSelector = '[data-action="toggle-language"]';
      setState({ language: nextLanguage });
      break;
    }
    case "start-assessment": {
      setState({ assessmentStarted: true, detailedNudgeDismissed: false });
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
          step: "detailed",
          detailedIndex: 0,
          detailedAssessmentStarted: false,
          detailedAssessmentCompleted: false,
          detailedNudgeDismissed: false,
        });
      }
      break;
    }
    case "detailed-back": {
      if (!state.detailedAssessmentStarted) {
        setState({ step: "qualify" });
        break;
      }

      if (state.detailedIndex > 0) {
        setState({ detailedIndex: state.detailedIndex - 1 });
      } else {
        setState({ detailedAssessmentStarted: false });
      }
      break;
    }
    case "detailed-start": {
      setState({ detailedAssessmentStarted: true });
      break;
    }
    case "detailed-go-results": {
      setState({
        detailedAssessmentStarted: false,
        detailedNudgeDismissed: true,
        step: "results",
      });
      break;
    }
    case "detailed-skip-question": {
      if (state.detailedIndex < detailedQuestions.length - 1) {
        setState({ detailedIndex: state.detailedIndex + 1 });
      } else {
        const firstUnansweredIndex = getFirstUnansweredDetailedIndex();
        setState({
          detailedAssessmentCompleted: firstUnansweredIndex === -1,
          step: "results",
        });
      }
      break;
    }
    case "detailed-next": {
      const currentQ = detailedQuestions[state.detailedIndex];
      if (!isAnswerProvided(state.answers[currentQ.id])) {
        break;
      }

      if (state.detailedIndex < detailedQuestions.length - 1) {
        setState({ detailedIndex: state.detailedIndex + 1 });
      } else {
        const firstUnansweredIndex = getFirstUnansweredDetailedIndex();
        setState({
          detailedAssessmentCompleted: firstUnansweredIndex === -1,
          step: "results",
        });
      }
      break;
    }
    case "open-detailed": {
      openDetailedAssessment();
      break;
    }
    case "dismiss-detailed-nudge": {
      setState({ detailedNudgeDismissed: true });
      break;
    }
    case "start-over": {
      state = { ...initialState };
      localStorage.removeItem(STORAGE_KEY);
      render();
      break;
    }
    case "print": {
      handlePrintRequirements(t, applicability);
      break;
    }
    case "email": {
      const subject = encodeURIComponent(t.emailSubject);
      const body = generateEmailBody(t, applicability);
      window.location.href = `mailto:?subject=${subject}&body=${body}`;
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
