// The Toggle button and Nav Bars
const mobileToggle = document.getElementById("mobile-toggle");
const priNav = document.getElementById("pri-navigation");

mobileToggle?.addEventListener("click", function () {
  const visibility = priNav?.getAttribute("data-visible");

  if (visibility === "false") {
    priNav?.setAttribute("data-visible", "true");
    mobileToggle.setAttribute("aria-expanded", "true");
  } else {
    priNav?.setAttribute("data-visible", "false");
    mobileToggle.setAttribute("aria-expanded", "false");
  }
});

// The Destination Tabs
const tabList = document.querySelector('[role="tablist"]')!;
const tabs = tabList?.querySelectorAll('[role="tab"]');

// tabList?.addEventListener("keydown", changeTabFocus);
tabList?.addEventListener("keydown", (e) => changeTabFocus(e as KeyboardEvent));

tabs?.forEach((tab) => {
  tab.addEventListener("click", changeTabPanels);
});
let tabFocus: number = 0;

function changeTabFocus(e: KeyboardEvent) {
  if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
    tabs[tabFocus]?.setAttribute("tabindex", "-1");

    if (e.key === "ArrowRight") {
      tabFocus++;
      if (tabFocus >= tabs.length) {
        tabFocus = 0;
      }
    } else if (e.key === "ArrowLeft") {
      tabFocus--;
      if (tabFocus < 0) {
        tabFocus = tabs.length - 1;
      }
    }

    tabs[tabFocus]?.setAttribute("tabindex", "0");
    (tabs[tabFocus] as HTMLElement)?.focus();
  }
}

function changeTabPanels(e: Event) {
  const targetTab = e.target as HTMLElement;
  const targetPanel = targetTab.getAttribute("aria-controls");
  const targetImage = targetTab.getAttribute("data-image");
  const tabContainer = targetTab.parentNode;
  const mainContainer = tabContainer?.parentNode;

  tabContainer
    ?.querySelector('[aria-selected="true"]')
    ?.setAttribute("aria-selected", "false");

  targetTab.setAttribute("aria-selected", "true");

  hideContent(mainContainer, '[role="tabpanel"]');
  showContent(mainContainer, [`#${targetPanel}`]);

  hideContent(mainContainer, "picture");
  showContent(mainContainer, [`#${targetImage}`]);

  console.log(mainContainer);
}

function hideContent(parent, content: string) {
  parent
    .querySelectorAll(content)
    .forEach((item: Element) => item.setAttribute("hidden", "true"));
}

function showContent(parent: Element, content: string) {
  parent.querySelector(content)!.removeAttribute("hidden");
}

// Crew Page
const btnCom = document.getElementById("btn-com");
const btnMission = document.getElementById("btn-mission");
const btnPilot = document.getElementById("btn-pilot");
const btnCrew = document.getElementById("btn-crew");

const dotButtons = document.querySelectorAll(".dot-indicators button");

const crewTabs = [
  document.getElementById("commander-tab"),
  document.getElementById("mission-tab"),
  document.getElementById("pilot-tab"),
  document.getElementById("crew-tab"),
];

const crewImages = [
  document.getElementById("commander-image"),
  document.getElementById("mission-image"),
  document.getElementById("pilot-image"),
  document.getElementById("crew-image"),
];

function showCrewTab(tabId: string) {
  crewTabs.forEach((tab) => tab?.setAttribute("hidden", "true"));
  document.getElementById(tabId)?.removeAttribute("hidden");
}

function showCrewImage(imageId: string) {
  crewImages.forEach((image) => image?.setAttribute("hidden", "true"));
  document.getElementById(imageId)?.removeAttribute("hidden");
}

btnCom?.addEventListener("click", () => {
  dotButtons.forEach((button) => {
    button.setAttribute("aria-selected", "false");
  });
  btnCom.setAttribute("aria-selected", 'true')

  showCrewTab("commander-tab");
  showCrewImage("commander-image");
});

btnMission?.addEventListener("click", () => {
  dotButtons.forEach((button) => {
    button.setAttribute("aria-selected", "false");
  });
  btnMission.setAttribute("aria-selected", "true");

  showCrewTab("mission-tab");
  showCrewImage("mission-image");
});

btnPilot?.addEventListener("click", () => {
  dotButtons.forEach((button) => {
    button.setAttribute("aria-selected", "false");
  });
  btnPilot.setAttribute("aria-selected", 'true')

  showCrewTab("pilot-tab");
  showCrewImage("pilot-image");
});

btnCrew?.addEventListener("click", () => {
  dotButtons.forEach(button => button.setAttribute("aria-selected", 'false'))
  btnCrew.setAttribute("aria-selected", 'true')

  showCrewTab("crew-tab");
  showCrewImage("crew-image");
});
