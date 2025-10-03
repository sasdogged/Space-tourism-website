// The Toggle button and Nav Bars
var mobileToggle = document.getElementById("mobile-toggle");
var priNav = document.getElementById("pri-navigation");
mobileToggle === null || mobileToggle === void 0 ? void 0 : mobileToggle.addEventListener("click", function () {
    var visibility = priNav === null || priNav === void 0 ? void 0 : priNav.getAttribute("data-visible");
    if (visibility === "false") {
        priNav === null || priNav === void 0 ? void 0 : priNav.setAttribute("data-visible", "true");
        mobileToggle.setAttribute("aria-expanded", "true");
    }
    else {
        priNav === null || priNav === void 0 ? void 0 : priNav.setAttribute("data-visible", "false");
        mobileToggle.setAttribute("aria-expanded", "false");
    }
});
// The Destination Tabs
var tabList = document.querySelector('[role="tablist"]');
var tabs = tabList === null || tabList === void 0 ? void 0 : tabList.querySelectorAll('[role="tab"]');
// tabList?.addEventListener("keydown", changeTabFocus);
tabList === null || tabList === void 0 ? void 0 : tabList.addEventListener("keydown", function (e) { return changeTabFocus(e); });
tabs === null || tabs === void 0 ? void 0 : tabs.forEach(function (tab) {
    tab.addEventListener("click", changeTabPanels);
});
var tabFocus = 0;
function changeTabFocus(e) {
    var _a, _b, _c;
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        (_a = tabs[tabFocus]) === null || _a === void 0 ? void 0 : _a.setAttribute("tabindex", "-1");
        if (e.key === "ArrowRight") {
            tabFocus++;
            if (tabFocus >= tabs.length) {
                tabFocus = 0;
            }
        }
        else if (e.key === "ArrowLeft") {
            tabFocus--;
            if (tabFocus < 0) {
                tabFocus = tabs.length - 1;
            }
        }
        (_b = tabs[tabFocus]) === null || _b === void 0 ? void 0 : _b.setAttribute("tabindex", "0");
        (_c = tabs[tabFocus]) === null || _c === void 0 ? void 0 : _c.focus();
    }
}
function changeTabPanels(e) {
    var _a;
    var targetTab = e.target;
    var targetPanel = targetTab.getAttribute("aria-controls");
    var targetImage = targetTab.getAttribute("data-image");
    var tabContainer = targetTab.parentNode;
    var mainContainer = tabContainer === null || tabContainer === void 0 ? void 0 : tabContainer.parentNode;
    (_a = tabContainer === null || tabContainer === void 0 ? void 0 : tabContainer.querySelector('[aria-selected="true"]')) === null || _a === void 0 ? void 0 : _a.setAttribute("aria-selected", "false");
    targetTab.setAttribute("aria-selected", "true");
    hideContent(mainContainer, '[role="tabpanel"]');
    showContent(mainContainer, ["#".concat(targetPanel)]);
    hideContent(mainContainer, "picture");
    showContent(mainContainer, ["#".concat(targetImage)]);
    console.log(mainContainer);
}
function hideContent(parent, content) {
    parent
        .querySelectorAll(content)
        .forEach(function (item) { return item.setAttribute("hidden", "true"); });
}
function showContent(parent, content) {
    parent.querySelector(content).removeAttribute("hidden");
}
// Crew Page
var btnCom = document.getElementById("btn-com");
var btnMission = document.getElementById("btn-mission");
var btnPilot = document.getElementById("btn-pilot");
var btnCrew = document.getElementById("btn-crew");
var dotButtons = document.querySelectorAll(".dot-indicators button");
var crewTabs = [
    document.getElementById("commander-tab"),
    document.getElementById("mission-tab"),
    document.getElementById("pilot-tab"),
    document.getElementById("crew-tab"),
];
var crewImages = [
    document.getElementById("commander-image"),
    document.getElementById("mission-image"),
    document.getElementById("pilot-image"),
    document.getElementById("crew-image"),
];
function showCrewTab(tabId) {
    var _a;
    crewTabs.forEach(function (tab) { return tab === null || tab === void 0 ? void 0 : tab.setAttribute("hidden", "true"); });
    (_a = document.getElementById(tabId)) === null || _a === void 0 ? void 0 : _a.removeAttribute("hidden");
}
function showCrewImage(imageId) {
    var _a;
    crewImages.forEach(function (image) { return image === null || image === void 0 ? void 0 : image.setAttribute("hidden", "true"); });
    (_a = document.getElementById(imageId)) === null || _a === void 0 ? void 0 : _a.removeAttribute("hidden");
}
btnCom === null || btnCom === void 0 ? void 0 : btnCom.addEventListener("click", function () {
    dotButtons.forEach(function (button) {
        button.setAttribute("aria-selected", "false");
    });
    btnCom.setAttribute("aria-selected", 'true');
    showCrewTab("commander-tab");
    showCrewImage("commander-image");
});
btnMission === null || btnMission === void 0 ? void 0 : btnMission.addEventListener("click", function () {
    dotButtons.forEach(function (button) {
        button.setAttribute("aria-selected", "false");
    });
    btnMission.setAttribute("aria-selected", "true");
    showCrewTab("mission-tab");
    showCrewImage("mission-image");
});
btnPilot === null || btnPilot === void 0 ? void 0 : btnPilot.addEventListener("click", function () {
    dotButtons.forEach(function (button) {
        button.setAttribute("aria-selected", "false");
    });
    btnPilot.setAttribute("aria-selected", 'true');
    showCrewTab("pilot-tab");
    showCrewImage("pilot-image");
});
btnCrew === null || btnCrew === void 0 ? void 0 : btnCrew.addEventListener("click", function () {
    dotButtons.forEach(function (button) { return button.setAttribute("aria-selected", 'false'); });
    btnCrew.setAttribute("aria-selected", 'true');
    showCrewTab("crew-tab");
    showCrewImage("crew-image");
});
