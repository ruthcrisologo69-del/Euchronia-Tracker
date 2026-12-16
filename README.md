# Euchronia Tracker

```
SETUP
1. At console.firebase.google.com create a project.
2. Authentication > Sign-in method: enable Email/Password. Anonymous sign-in is no longer used.
3. Authentication > Users > Add one user for each entry in LOGIN_USERS in config.js.
   Use the exact email listed there and choose a password for each person.
   The example.com addresses are aliases, not inboxes; password resets must be done in Firebase Console.
4. Realtime Database > Create database. Paste database.rules.json in the Rules tab and Publish.
   The database starts empty; the Gamemaster login seeds the campaign automatically.
5. Project settings > Your apps > Web: register an app and copy its values into config.js.
   Make sure databaseURL is filled in (shown on the Realtime Database page).
6. On GitHub, upload these files to the repository root.
   Then Settings > Pages > Deploy from a branch > main > / (root) > Save.
7. Players choose their name from the login list and enter their own password. Ryan uses the Gamemaster account.
```
