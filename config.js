/*
  config.js — the settings you are most likely to change.
  Edit the values between the quotes, save, and upload the file to GitHub again.
*/
window.CONFIG = {
  // Address of the Google Apps Script web app (from Deploy > Manage deployments).
  // While it is empty, the form shows a "not connected yet" message instead of sending.
  SCRIPT_URL: "https://script.google.com/macros/s/AKfycbyZaORl5yqiUdKbpDkHrLkXH2lVDkj9T_yS_hN6O2BfAE5rVw1fteOskPHJxvHuxbBM/exec",

  // Test code. While it is not empty, the script accepts only reports that carry
  // this same code. It must be identical to TEST_KEY in Code.gs.
  // Set it to "" (in BOTH files) when the site goes public.
  TEST_KEY: "lionfish-test",

  // Phone number and email shown in "Prefer to call or write to report?".
  // PHONE_LINK is the number without spaces, used to start the call.
  PHONE_DISPLAY: "00306986883221",
  PHONE_LINK: "00306986883221",
  EMAIL: "lionfish.lesvos@gmail.com",

  // Maximum number of photos per report. Keep it the same as MAX_PHOTOS in Code.gs.
  // The texts "up to ..." on the form follow this number automatically.
  MAX_PHOTOS: 10,

  // Starting view of the map: centre of Lesvos and zoom level.
  MAP_CENTER: [39.2, 26.3],
  MAP_ZOOM: 9
};
