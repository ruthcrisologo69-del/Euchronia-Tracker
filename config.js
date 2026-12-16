// Paste the values from Firebase > Project settings > Your apps (Web).
window.FIREBASE_CONFIG = {
  apiKey: "PASTE_HERE",
  authDomain: "PASTE_HERE",
  databaseURL: "PASTE_HERE",
  projectId: "PASTE_HERE",
  appId: "PASTE_HERE"
};

// Create these Email/Password users in Firebase Authentication with matching emails.
// The example.com addresses are aliases and cannot receive password-reset emails.
window.LOGIN_USERS = [
  { id: "dm", label: "Ryan (Gamemaster)", email: "ryan@example.com" },
  { id: "choy", label: "Choy", email: "choy@example.com" },
  { id: "yorick", label: "Yorick", email: "yorick@example.com" },
  { id: "ron", label: "Ron", email: "ron@example.com" },
  { id: "ramon", label: "Ramon", email: "ramon@example.com" },
  { id: "zey", label: "Zey", email: "zey@example.com" }
];
