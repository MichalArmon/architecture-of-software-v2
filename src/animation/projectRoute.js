import { useSyncExternalStore } from "react";

// איזה פרויקט פתוח נקבע לפי הכתובת: ‎/?project=classflow
// לכן אפשר לשלוח קישור לפרויקט, וכפתור "אחורה" של הדפדפן סוגר אותו.
// הדף הראשי נשאר מאחור, וחוזרים בדיוק למקום שממנו יצאנו

const listeners = new Set();

const notify = () => listeners.forEach((listener) => listener());

const getProjectId = () =>
  new URLSearchParams(window.location.search).get("project");

const getProjectUrl = (id) => `?project=${id}`;

// המקום על המסך של הדף שלחצו עליו. ממנו התמונה גדלה אל העמוד

let openedFrom = null;

const getOpenedFrom = () => openedFrom;

// לחיצה עם Ctrl או Cmd פותחת לשונית חדשה, כמו כל קישור

const isNewTabClick = ({ ctrlKey, metaKey, shiftKey }) =>
  ctrlKey || metaKey || shiftKey;

function openProject(event, id, element) {
  if (isNewTabClick(event)) return;

  event.preventDefault();

  openedFrom = element?.getBoundingClientRect() ?? null;

  window.history.pushState({ isProject: true }, "", getProjectUrl(id));
  notify();
}

// מעבר לפרויקט הבא מחליף את הכתובת, ולכן "אחורה" עדיין חוזר לערימה

function switchProject(event, id) {
  if (isNewTabClick(event)) return;

  event.preventDefault();

  openedFrom = null;

  window.history.replaceState(window.history.state, "", getProjectUrl(id));
  notify();
}

function closeProject() {
  // נכנסו ישר מקישור: אין לאן לחזור, ולכן רק מנקים את הכתובת

  if (!window.history.state?.isProject) {
    window.history.replaceState(null, "", window.location.pathname);
    notify();
    return;
  }

  window.history.back();
}

function subscribe(listener) {
  listeners.add(listener);
  window.addEventListener("popstate", listener);

  return () => {
    listeners.delete(listener);
    window.removeEventListener("popstate", listener);
  };
}

const useProjectId = () => useSyncExternalStore(subscribe, getProjectId);

export {
  useProjectId,
  getProjectUrl,
  getOpenedFrom,
  openProject,
  switchProject,
  closeProject,
};
