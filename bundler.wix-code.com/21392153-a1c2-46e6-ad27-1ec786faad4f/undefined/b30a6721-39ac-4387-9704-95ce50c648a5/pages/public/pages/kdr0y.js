import wixLocation from "wix-location";
import config from "backend/config.json";
import { fireBIEvent } from "public/bi-events.js";
import wixSeoFrontend from "wix-seo-frontend";
import wixWidget from "wix-widget";
import wixSiteFrontend from "wix-site-frontend";
import { SEARCH_CONTENT_LANGS } from "public/translations";

let currentLang = "en";

$w.onReady(async function () {
  addCustomCSS();

  const { localeSetting } = $widget.props;
  currentLang = await getLocaleBySettings(localeSetting);

  setDynamicContent();
  initializePageEvents();
});

function initializePageEvents() {
  if ($widget.props.openInNewTab) {
    setUpSearchEvent();
    $w("#windowOpen").on("inputValidation", handleInputValidation);
  } else {
    searchListeners();
    $w("#searchBtn").onClick(handleButtonClick);
  }
}

async function handleButtonClick() {
  if (!`${$w("#searchInput").value}`.trim()) {
    $w("#searchInput").focus();
    return;
  }
  await $w("#searchBtn").disable();
  redirectToResults();
}

$widget.onPropsChanged(async (oldProps, newProps) => {
  const { value, localeSetting } = newProps;
  $w("#searchInput").value = value;

  currentLang = await getLocaleBySettings(localeSetting);
  setDynamicContent();
});

const getLocaleBySettings = async (localeSetting) => {
  const validLocalesRegex = /^[a-zA-Z]{2,8}(-[a-zA-Z]{2}|\-[0-9]{3})?$/;
  return validLocalesRegex.test(localeSetting) ? localeSetting : "en";
};

function setSearchButtonInitialState() {
  $w("#searchBtn").enable();
}

function setUpSearchEvent() {
  $w("#windowOpen").setAttribute("buttonId", $w("#searchBtn").uniqueId);
  $w("#windowOpen").setAttribute("inputId", $w("#searchInput").uniqueId);
  $w("#windowOpen").setAttribute("baseUrl", getBaseUrl());
}

function handleInputValidation(event) {
  if (event.detail.isValid) {
    const resultsUrl = getResultsUrl();
    fireBiEvents(resultsUrl);
  }
}

function redirectToResults() {
  const searchString = $w("#searchInput").value;
  if (!searchString.trim()) {
    $w("#searchInput").focus();
    return;
  }

  const resultsUrl = getResultsUrl();
  wixLocation.to(resultsUrl);
  fireBiEvents(resultsUrl);

  setTimeout(setSearchButtonInitialState, 3000);
}

function searchListeners() {
  let debounce;
  $w("#searchInput").onKeyPress((event) => {
    clearTimeout(debounce);
    debounce = setTimeout(() => {
      wixWidget.setProps({ value: $w("#searchInput").value });
    }, 300);
    if (event.key === "Enter") {
      redirectToResults();
    }
  });
}

/** Sets dynamic content based on language */
function setDynamicContent() {
  const placeholder = getTranslation("placeholder");
  const ctaText = getTranslation("cta");

  $w("#searchInput").placeholder = placeholder;
  $w("#searchBtn").label = ctaText;
  $w("#searchBtn").accessibility.ariaLabel = ctaText;
}

/** Retrieves translations */
function getTranslation(key) {
  return (
    SEARCH_CONTENT_LANGS[currentLang]?.[key] || SEARCH_CONTENT_LANGS.en[key]
  );
}

const addCustomCSS = () => {
  const searchInput = $w("#searchInput").uniqueId;
  const searchBtn = $w("#searchBtn").uniqueId;

  const css = `
       
        #${searchBtn} svg {
            animation: moving-arrow 1.2s ease infinite alternate;
        }

        @keyframes moving-arrow {
            from {
                transform: translateX(0);
            }

            to {
                transform: translateX(10px);
            }
        }

        #${searchBtn} span {
            overflow: visible;
        }

        #${searchBtn}:hover svg {
            transform: translateX(6px);
        }

        #${searchInput} input{
            padding-right: 13.5vw;
        }



        @media (min-width: 768px) and (max-width: 1099px) { 

            #${searchInput} input{
                padding-right: 22vw;
            }
 
        }

        @media (max-width: 767px) {

            #${searchInput} input{
                padding-right: 33vw;
            }

            @keyframes moving-arrow {
                from {
                    transform: translateX(0);
                }

                to {
                    transform: translateX(6px);
                }
            }
 
        }

    `;
  $w("#specialOprations").setAttribute("css", css);
};

function getBaseUrl() {
  const language = wixSiteFrontend.language;
  return config["domainUrls"][language] || config["domainUrls"].en;
}

function getResultsUrl() {
  return `${getBaseUrl()}${encodeURIComponent($w("#searchInput").value)}`;
}

function fireBiEvents(resultsUrl) {
  const isMainBICta = $widget.props.isSearchMainCta;
  const foldNo = $widget.props.foldNo;
  fireBiEvent_CTA("Search", foldNo, isMainBICta, resultsUrl);
  fireBiEvent_Search($w("#searchInput").value);
}

function fireBiEvent_Search(text) {
  fireBIEvent(19, "any-marketing-lp", 950, { text });
}

function fireBiEvent_CTA(ctaName, foldNumber, isMainCta, targetUrl) {
  fireBIEvent(19, "any-marketing-lp", 2003, {
    buttonName: ctaName,
    foldNumber: foldNumber,
    isMainCta: isMainCta,
    pageName: wixSeoFrontend.title,
    pageUrl: wixLocation.url,
    targetUrl: targetUrl,
  });
}

/**
 * @function
 * @description Initiate a search and redirects to results page
 * @returns void Returns nothing
 * See http://wix.to/VaEzgUn for more information on widget API functions
 */
export function search() {
  redirectToResults();
}

/**
 * @function
 * @description Function description
 * @param {string} value - input value
 * @param {boolean} focus - focus after
 * @returns {void}
 * See http://wix.to/VaEzgUn for more information on widget API functions
 */
export function setValue(value, focus) {
  // Write your public API function code here
  $w("#searchInput").value = value;
  setTimeout(() => wixWidget?.setProps({ value }), 300);
  if (focus === true) {
    $w("#searchInput").focus();
  } else if (focus === false) {
    $w("#searchInput").blur();
  }
}
/**
 * @function
 * @description Function description
 * @returns {string} Return value description
 * See http://wix.to/VaEzgUn for more information on widget API functions
 */
export function getValue() {
  // Write your public API function code here
  return $w("#searchInput").value;
}

let cursorReqId = 0;
/**
 * @function
 * @description Function description
 * @param {string} tld - Parameter description
 * @param {boolean} focus - focus after
 * @returns {void} Return value description
 * See http://wix.to/VaEzgUn for more information on widget API functions
 */
export function setDomainInputTld(tld, focus) {
  const [main, ..._tldPart] = ($w("#searchInput").value ?? "").split(".");
  setValue(`${main}.${tld}`, focus);

  console.log("setDomainTld,", cursorReqId);
  $w("#cursor-placer").setAttribute(
    "placecursor",
    JSON.stringify({
      enabled: true,
      inputId: $w("#searchInput").uniqueId,
      caretPos: main.length,
      requestId: `${cursorReqId++}`,
    })
  );
}
