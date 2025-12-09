import { db } from "./firebase.js";
import {
  ref,
  push,
  set,
  get
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

export async function getActivities(uid, date) {
  const path = ref(db, `users/${uid}/days/${date}/activities`);
  const snap = await get(path);

  const list = [];
  if (snap.exists()) {
    snap.forEach(child => {
      list.push({ id: child.key, ...child.val() });
    });
  }
  return list;
}
