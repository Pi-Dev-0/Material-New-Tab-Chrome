/*
 * Material You NewTab
 * Copyright (c) 2023-2025 XengShi
 * Licensed under the GNU General Public License v3.0 (GPL-3.0)
 * You should have received a copy of the GNU General Public License along with this program.
 * If not, see <https://www.gnu.org/licenses/>.
 */

/* ------ Helper functions for saving and loading states ------ */

// Function to save checkbox state to localStorage
function saveCheckboxState(key, checkbox) {
  localStorage.setItem(key, checkbox.checked ? "checked" : "unchecked");
}

const bookmarkGridCheckbox = document.getElementById("bookmarkGridCheckbox");
// Function to load and apply checkbox state from localStorage
function loadCheckboxState(key, checkbox) {
  const savedState = localStorage.getItem(key);
  if (savedState === null) {
    // Define which keys should be TRUE (checked) by default
    const trueByDefault = [
      "shortcutsCheckboxState",
      "adaptiveIconToggle",
      "bookmarksCheckboxState",
      "aiToolsCheckboxState",
      "googleAppsCheckboxState",
      "todoListCheckboxState",
      "greetingcheckboxState",
      "userTextCheckboxState",
      "motivationalQuotesCheckboxState",
      "searchsuggestionscheckboxState",
      "hourcheckboxState",
    ];
    checkbox.checked = trueByDefault.includes(key);
  } else {
    checkbox.checked = savedState === "checked";
  }

  if (key === "bookmarkGridCheckboxState") {
    if (!savedState) {
      bookmarkGridCheckbox.click();
    } else {
      bookmarkGridCheckbox.click();
      bookmarkGridCheckbox.click();
    }
  }
}

// Function to save display status to localStorage
function saveDisplayStatus(key, displayStatus) {
  localStorage.setItem(key, displayStatus);
}

// Function to load and apply display status from localStorage
function loadDisplayStatus(key, element) {
  const savedStatus = localStorage.getItem(key);
  if (savedStatus === null) {
    // Define which keys should be flex by default
    const flexByDefault = [
      "shortcutsDisplayStatus",
      "bookmarksDisplayStatus",
      "aiToolsDisplayStatus",
      "googleAppsDisplayStatus",
      "todoListDisplayStatus",
    ];
    element.style.display = flexByDefault.includes(key) ? "flex" : "none";
  } else {
    element.style.display = savedStatus === "flex" ? "flex" : "none";
  }
}

// Function to save activeness status to localStorage
function saveActiveStatus(key, activeStatus) {
  localStorage.setItem(key, activeStatus);
}

// Function to load and apply activeness status from localStorage
function loadActiveStatus(key, element) {
  const savedStatus = localStorage.getItem(key);
  if (savedStatus === null) {
    const activeByDefault = [
      "timeformatField",
      "greetingField",
      "shortcutEditField",
      "adaptiveIconField",
    ];
    if (activeByDefault.includes(key)) {
      element.classList.remove("inactive");
    } else {
      element.classList.add("inactive");
    }
  } else if (savedStatus === "active") {
    element.classList.remove("inactive");
  } else {
    element.classList.add("inactive");
  }
}
