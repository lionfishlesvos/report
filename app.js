/*
  app.js — what the website DOES:
  - switches language (EN / ΕΛ) using the words in texts.js
  - shows one "page" at a time (home, report, thanks, info, privacy) based on the # in the address
  - runs the report form: photos, map pin, GPS, checks, and sending to the Google script
  You normally do not need to change this file. Texts are in texts.js, settings in config.js.
*/
(function () {
  "use strict";
  var C = window.CONFIG, T = window.TEXTS;
  var lang = "el";
  var state = { lat: null, lon: null, photos: [], fish: [], place: "" };
  var MAX_FISH = 7;                    // sections in step 5; "More than 7" also opens 7
  var map = null, marker = null;
  var photoWork = Promise.resolve();   // photos still being prepared; sending waits for them

  /* ---------------- language ---------------- */
  // {max} in a text is replaced by MAX_PHOTOS from config.js
  function t(key) { return ((T[lang] && T[lang][key]) || T.en[key] || "").replace(/\{max\}/g, maxPhotos()); }
  function maxPhotos() { return C.MAX_PHOTOS || 5; }

  function applyTexts() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-t]").forEach(function (el) { el.textContent = t(el.getAttribute("data-t")); });
    document.querySelectorAll("[data-t-html]").forEach(function (el) { el.innerHTML = t(el.getAttribute("data-t-html")); });
    document.querySelectorAll("[data-t-ph]").forEach(function (el) { el.placeholder = t(el.getAttribute("data-t-ph")); });
    document.querySelectorAll(".lang button").forEach(function (b) { b.classList.toggle("active", b.dataset.lang === lang); });
    document.querySelectorAll(".js-phone-text").forEach(function (el) { el.textContent = C.PHONE_DISPLAY; });
    document.querySelectorAll(".js-email-text").forEach(function (el) { el.textContent = C.EMAIL; });
    document.querySelectorAll(".js-phone").forEach(function (a) { a.href = C.PHONE_LINK ? "tel:" + C.PHONE_LINK : "#"; });
    document.querySelectorAll(".js-email").forEach(function (a) { a.href = C.EMAIL && C.EMAIL.indexOf("@") > 0 ? "mailto:" + C.EMAIL : "#"; });
    renderPhotos();
    renderFish();
    updatePinText();
  }

  function setLang(l) {
    lang = l;
    try { localStorage.setItem("lionfish-lang", l); } catch (e) { /* storage not available */ }
    applyTexts();
  }

  /* ---------------- pages (views) ---------------- */
  var VIEWS = ["home", "report", "thanks", "info", "privacy"];
  function showView() {
    var name = (location.hash || "#home").slice(1);
    if (VIEWS.indexOf(name) < 0) name = "home";
    VIEWS.forEach(function (v) { document.getElementById("view-" + v).hidden = v !== name; });
    document.querySelectorAll(".topnav-link").forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + name); });
    window.scrollTo(0, 0);
    if (name === "report") initMap();
  }

  /* ---------------- map ---------------- */
  function initMap() {
    if (typeof L === "undefined") return;               // map library not loaded (offline)
    if (map) { setTimeout(function () { map.invalidateSize(); }, 50); return; }
    map = L.map("map", { scrollWheelZoom: false }).setView(C.MAP_CENTER, C.MAP_ZOOM);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 18, attribution: "&copy; OpenStreetMap contributors"
    }).addTo(map);
    map.on("click", function (e) { setPin(e.latlng.lat, e.latlng.lng); });
  }

  var pinIcon = function () {
    return L.divIcon({
      className: "pin", iconSize: [30, 38], iconAnchor: [15, 37],
      html: '<svg width="30" height="38" viewBox="0 0 24 30"><path d="M12 29c-4.5-6.2-10-11.3-10-17a10 10 0 0 1 20 0c0 5.7-5.5 10.8-10 17z" fill="#B8451C"/><circle cx="12" cy="11" r="4" fill="#fff"/></svg>'
    });
  };

  function setPin(lat, lon, zoom) {
    state.lat = Math.round(lat * 100000) / 100000;
    state.lon = Math.round(lon * 100000) / 100000;
    if (map) {
      if (!marker) marker = L.marker([lat, lon], { icon: pinIcon(), draggable: true }).addTo(map)
        .on("dragend", function (e) { var p = e.target.getLatLng(); setPin(p.lat, p.lng); });
      else marker.setLatLng([lat, lon]);
      if (zoom) map.setView([lat, lon], zoom);
    }
    hideError("err-loc");
    updatePinText();
  }

  function updatePinText() {
    var el = document.getElementById("pin-readout");
    el.textContent = state.lat === null ? t("f.loc.none") : t("f.loc.pin") + " " + state.lat + ", " + state.lon;
  }

  function useGps() {
    if (!navigator.geolocation) return showError("err-loc", t("err.gps"));
    navigator.geolocation.getCurrentPosition(
      function (pos) { setPin(pos.coords.latitude, pos.coords.longitude, 14); },
      function () { showError("err-loc", t("err.gps")); },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 }
    );
  }

  function searchPlace() {
    var q = document.getElementById("place-search").value.trim();
    if (!q) return;
    var url = "https://nominatim.openstreetmap.org/search?format=json&limit=1&bounded=1" +
      "&viewbox=25.75,39.45,26.7,38.9&accept-language=" + lang + "&q=" + encodeURIComponent(q);
    fetch(url).then(function (r) { return r.json(); }).then(function (res) {
      if (!res || !res.length) return showError("err-loc", t("err.notFound"));
      state.place = q;
      setPin(parseFloat(res[0].lat), parseFloat(res[0].lon), 14);
    }).catch(function () { showError("err-loc", t("err.notFound")); });
  }

  /* ---------------- photos ---------------- */
  // Each photo is made smaller (max 1600 px) before sending, so it uploads fast even with weak signal.
  // Making it smaller also removes the hidden data of the original file (GPS position, phone model).
  function shrinkPhoto(file) {
    return new Promise(function (resolve, reject) {
      if (!file || !/^image\//.test(file.type)) return reject(new Error("not-image"));
      var img = new Image();
      var url = URL.createObjectURL(file);
      img.onload = function () {
        var max = 1600, w = img.naturalWidth, h = img.naturalHeight;
        var s = Math.min(1, max / Math.max(w, h));
        var canvas = document.createElement("canvas");
        canvas.width = Math.round(w * s); canvas.height = Math.round(h * s);
        canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
        URL.revokeObjectURL(url);
        resolve(canvas.toDataURL("image/jpeg", 0.82));
      };
      img.onerror = function () { URL.revokeObjectURL(url); reject(new Error("not-image")); };
      img.src = url;
    });
  }

  // Adds the chosen files to the list, one after the other, up to MAX_PHOTOS.
  function addPhotos(fileList) {
    var files = Array.prototype.slice.call(fileList || []);
    if (!files.length) return;
    hideError("err-photo");
    var room = maxPhotos() - state.photos.length;
    if (files.length > room) { showError("err-photo", t("err.photoMax")); files = files.slice(0, Math.max(room, 0)); }
    files.forEach(function (f) {
      photoWork = photoWork.then(function () {
        return shrinkPhoto(f).then(function (dataUrl) {
          if (state.photos.length < maxPhotos()) state.photos.push(dataUrl);
          renderPhotos();
        }, function () { showError("err-photo", t("err.photo")); });
      });
    });
  }

  function removePhoto(i) {
    state.photos.splice(i, 1);
    hideError("err-photo");
    renderPhotos();
  }

  // Shows the big box when there are no photos, otherwise the small pictures with a "+" tile.
  function renderPhotos() {
    var grid = document.getElementById("photo-grid"), add = document.getElementById("photo-add-cam");
    grid.querySelectorAll(".thumb").forEach(function (el) { el.remove(); });
    state.photos.forEach(function (src, i) {
      var box = document.createElement("div"); box.className = "thumb";
      var img = document.createElement("img"); img.src = src; img.alt = t("f.photo") + " " + (i + 1);
      var x = document.createElement("button"); x.type = "button"; x.className = "thumb-x";
      x.setAttribute("aria-label", t("f.photo.remove") + " " + (i + 1)); x.innerHTML = "&times;";
      x.addEventListener("click", function () { removePhoto(i); });
      box.appendChild(img); box.appendChild(x);
      grid.insertBefore(box, add);
    });
    var has = state.photos.length > 0;
    document.getElementById("photo-drop").hidden = has;
    grid.hidden = !has;
    var full = state.photos.length >= maxPhotos();
    add.hidden = full;
    document.getElementById("photo-add").hidden = full;
  }

  /* ---------------- fish sections (step 5) ---------------- */
  // As many sections as the number chosen in step 4; "More than 7" opens 7; nothing chosen opens 1.
  function fishCount() {
    var v = val("count");
    if (v === ">7") return MAX_FISH;
    return Math.min(Math.max(parseInt(v, 10) || 1, 1), MAX_FISH);
  }

  // Draws the sections again, keeping what was already typed.
  function renderFish() {
    var n = fishCount(), list = document.getElementById("fish-list");
    while (state.fish.length < n) state.fish.push({ depth: "", length: "", caught: "" });
    var html = "";
    for (var i = 0; i < n; i++) {
      var f = state.fish[i], id = "fish" + i;
      html +=
        '<fieldset class="fish">' +
          '<legend class="fish-title">' + esc(t("f.fish.n")) + " " + (i + 1) + "</legend>" +
          '<div class="fish-row">' +
            '<label class="sub"><span>' + esc(t("f.depth")) + '</span><input type="number" class="in" min="0" max="200" step="0.5" inputmode="decimal" data-fish="' + i + '" data-k="depth" value="' + esc(f.depth) + '"></label>' +
            '<label class="sub"><span>' + esc(t("f.length")) + '</span><input type="number" class="in" min="0" max="100" step="1" inputmode="numeric" data-fish="' + i + '" data-k="length" value="' + esc(f.length) + '"></label>' +
            '<div class="sub"><span id="' + id + '-c">' + esc(t("f.fish.caught")) + '</span>' +
              '<div class="seg" role="group" aria-labelledby="' + id + '-c">' +
                segButton(i, "Yes", t("f.yes"), f.caught) + segButton(i, "No", t("f.no"), f.caught) +
              "</div></div>" +
          "</div>" +
        "</fieldset>";
    }
    list.innerHTML = html;
    document.getElementById("fish-more").hidden = val("count") !== ">7";
  }

  function segButton(i, value, label, current) {
    var on = current === value;
    return '<button type="button" data-fish="' + i + '" data-v="' + value + '" aria-pressed="' + on + '"' + (on ? ' class="active"' : "") + ">" + esc(label) + "</button>";
  }

  function esc(x) { return String(x).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  /* ---------------- form helpers ---------------- */
  // Shows "Choose" in grey while no number is selected.
  function markEmptySelect() { var s = document.getElementById("count"); s.classList.toggle("empty", !s.value); }
  function showError(id, msg) { var el = document.getElementById(id); el.textContent = msg; el.hidden = false; }
  function hideError(id) { document.getElementById(id).hidden = true; }
  function val(id) { return document.getElementById(id).value.trim(); }

  function setNow() {
    var d = new Date();
    var pad = function (n) { return (n < 10 ? "0" : "") + n; };
    document.getElementById("date").value = d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
    document.getElementById("time").value = pad(d.getHours()) + ":" + pad(d.getMinutes());
  }

  function resetForm() {
    document.getElementById("report-form").reset();
    state = { lat: null, lon: null, photos: [], fish: [], place: "" };
    if (marker) { map.removeLayer(marker); marker = null; }
    if (map) map.setView(C.MAP_CENTER, C.MAP_ZOOM);
    hideError("err-photo"); renderPhotos(); markEmptySelect();
    renderFish();
    setNow(); updatePinText();
  }

  function validate() {
    var firstBad = null;
    ["err-loc", "err-date", "err-consent", "err-send"].forEach(hideError);
    if (state.lat === null) { showError("err-loc", t("err.loc")); firstBad = firstBad || "map"; }
    if (!val("date")) { showError("err-date", t("err.date")); firstBad = firstBad || "date"; }
    if (!document.getElementById("consent").checked) { showError("err-consent", t("err.consent")); firstBad = firstBad || "consent"; }
    if (firstBad) document.getElementById(firstBad).scrollIntoView({ behavior: "smooth", block: "center" });
    return !firstBad;
  }

  /* ---------------- sending ---------------- */
  function submit(e) {
    e.preventDefault();
    if (!validate()) return;
    if (val("hp")) { location.hash = "#thanks"; return; }        // robot: pretend success
    if (!C.SCRIPT_URL) return showError("err-send", t("err.notConnected"));

    var payload = {
      key: C.TEST_KEY || "",
      lang: lang,
      date: val("date"), time: val("time"),
      lat: state.lat, lon: state.lon, place: state.place,
      count: val("count"),
      fish: state.fish.slice(0, fishCount()),   // one entry per fish: depth, length, caught
      notes: val("notes"),
      name: val("name"), contact: val("contact"),
      consent: true,
      photos: state.photos
    };
    var btn = document.getElementById("submit-btn");
    btn.disabled = true; btn.textContent = t("f.sending");

    // Waits for photos still being prepared, then sends. Sent as plain text so the browser
    // does not need an extra permission check (CORS) with Google.
    photoWork.then(function () {
      payload.photos = state.photos.slice();
      return fetch(C.SCRIPT_URL, { method: "POST", body: JSON.stringify(payload) });
    })
      .then(function (r) { return r.json(); })
      .then(function (res) {
        if (!res || !res.ok) throw new Error((res && res.error) || "error");
        resetForm();
        location.hash = "#thanks";
      })
      .catch(function () { showError("err-send", t("err.send")); })
      .then(function () { btn.disabled = false; btn.textContent = t("f.submit"); });
  }

  /* ---------------- start ---------------- */
  function start() {
    var saved = null;
    try { saved = localStorage.getItem("lionfish-lang"); } catch (e) { /* ignore */ }
    // The site opens in Greek. Visitors can switch to English with the EN button,
    // and the browser remembers their choice for the next visit.
    lang = saved || "el";

    document.querySelectorAll(".lang button").forEach(function (b) {
      b.addEventListener("click", function () { setLang(b.dataset.lang); });
    });
    // Both inputs (camera and gallery) add to the same list of photos.
    ["photo", "photo-cam"].forEach(function (id) {
      var photoInput = document.getElementById(id);
      photoInput.addEventListener("change", function () {
        addPhotos(photoInput.files);
        photoInput.value = "";                     // so the same file can be chosen again after removing it
      });
    });
    // On a computer, photos can also be dragged onto the box or the grid.
    ["photo-drop", "photo-grid"].forEach(function (id) {
      var zone = document.getElementById(id);
      ["dragenter", "dragover"].forEach(function (ev) { zone.addEventListener(ev, function (e) { e.preventDefault(); zone.classList.add("drag"); }); });
      zone.addEventListener("dragleave", function () { zone.classList.remove("drag"); });
      zone.addEventListener("drop", function (e) { e.preventDefault(); zone.classList.remove("drag"); addPhotos(e.dataTransfer.files); });
    });
    document.getElementById("gps-btn").addEventListener("click", useGps);
    document.getElementById("place-search-btn").addEventListener("click", searchPlace);
    document.getElementById("place-search").addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); searchPlace(); } });
    // Step 5: typing in a fish section, or pressing Yes / No
    var fishList = document.getElementById("fish-list");
    fishList.addEventListener("input", function (e) {
      var i = +e.target.dataset.fish, k = e.target.dataset.k;
      if (k) state.fish[i][k] = e.target.value;
    });
    fishList.addEventListener("click", function (e) {
      var b = e.target.closest(".seg button");
      if (!b) return;
      var i = +b.dataset.fish, f = state.fish[i];
      f.caught = f.caught === b.dataset.v ? "" : b.dataset.v;     // pressing again clears the answer
      b.parentNode.querySelectorAll("button").forEach(function (x) {
        var on = x.dataset.v === f.caught;
        x.classList.toggle("active", on); x.setAttribute("aria-pressed", on);
      });
    });
    document.getElementById("consent").addEventListener("change", function () { hideError("err-consent"); });
    document.getElementById("count").addEventListener("change", function () { markEmptySelect(); renderFish(); });
    document.getElementById("report-form").addEventListener("submit", submit);
    window.addEventListener("hashchange", showView);

    setNow();
    markEmptySelect();
    applyTexts();
    showView();
  }

  document.addEventListener("DOMContentLoaded", start);
})();
