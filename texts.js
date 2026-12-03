/*
  texts.js — ALL the words of the website, in English (en) and Greek (el).

  How to change a text:
  1. Find the key (the name before the colon), for example  "home.report.title".
  2. Change the words between the quotes (or between the `back-ticks` for long blocks),
     in "en" AND in "el", so the two languages stay the same.
  3. Save and upload this file to GitHub again.

  Keys ending in .html contain small pieces of HTML (<p>, <strong>, <a>...).
  Change the words, but keep the tags (< >) as they are.
*/
window.TEXTS = {
  en: {
    "site.name": "Lionfish · Lesvos",
    "nav.report": "Report a sighting",
    "nav.learn": "Learn more",

    "home.title.a": "This is our sea.",
    "home.title.b": "Let's protect it together.",
    "home.report.title": "Report a sighting",
    "home.report.desc": "Seen a lionfish? Send a photo and the place in less than a minute.",
    "home.call": "Prefer to call or write to report?",
    "home.learn.title": "Learn more",
    "home.learn.desc": "About the lionfish, why it is a threat, and the project on Lesvos.",

    "report.title": "Seen a lionfish?",
    "report.sub": "Report it in less than a minute.",
    "report.counts": "Every report counts.",

    "f.optional": "(optional)",
    "f.photo": "Photos",
    "f.photo.hint": "Clear photos help us confirm it is a lionfish. You can add up to {max}.",
    "f.photo.btn": "Take or upload photos",
    "f.photo.add": "Add photo",
    "f.photo.camera": "Take a photo",
    "f.photo.gallery": "Choose from gallery",
    "f.photo.camera.short": "Camera",
    "f.photo.gallery.short": "Gallery",
    "f.photo.remove": "Remove photo",
    "f.loc": "Where did you see it?",
    "f.loc.hint": "Use your location, or tap the map to place the pin.",
    "f.loc.gps": "Use my location",
    "f.loc.search": "Search a place, e.g. Molyvos harbour",
    "f.loc.searchBtn": "Search",
    "f.loc.none": "No pin yet.",
    "f.loc.pin": "Pin:",
    "f.when": "When?",
    "f.date": "Date",
    "f.time": "Time",
    "f.count": "How many did you see?",
    "f.count.choose": "Choose",
    "f.count.more": "More than 7",
    "f.fish": "Depth, size and catch",
    "f.fish.hint": "One section for each fish you saw. An estimate is fine.",
    "f.fish.n": "Fish",
    "f.fish.caught": "Caught?",
    "f.fish.more": "There is room for 7 fish. You can write about the others in the notes.",
    "f.depth": "Depth (m)",
    "f.length": "Length (cm)",
    "f.yes": "Yes",
    "f.no": "No",
    "f.notes": "Anything else?",
    "f.notes.ph": "Behaviour, where exactly, anything unusual…",
    "f.contact": "Your contact",
    "f.contact.hint": "Only if you are happy for the team to contact you about this sighting.",
    "f.name": "Name",
    "f.contactPh": "Email or phone",
    "f.consent.html": "I agree that my report is used to monitor the lionfish on Lesvos. <a href=\"#privacy\">Privacy notice</a>",
    "f.submit": "Send report",
    "f.sending": "Sending…",

    "err.loc": "Please place the pin on the map.",
    "err.date": "Please add the date.",
    "err.consent": "Please tick the box to send your report.",
    "err.send": "The report could not be sent. Check your connection and try again: your data is still here.",
    "err.notConnected": "The form is not connected yet (test version).",
    "err.photo": "This file could not be read as an image.",
    "err.photoMax": "You can add up to {max} photos.",
    "err.gps": "We could not get your location. Tap the map to place the pin.",
    "err.notFound": "Place not found. Try another name or tap the map.",

    "safety.html": "<strong>Venomous spines.</strong> The lionfish does not attack, but do not touch it with bare hands. If stung, put the wound in very hot water and seek medical attention.",

    "thanks.title": "Thank you!",
    "thanks.sent": "Your report has been sent to the team.",
    "thanks.text": "Every sighting helps us find each new lionfish in time. If you left a contact, we may get in touch about it.",
    "thanks.sea1": "This is our sea.",
    "thanks.sea2": "Thanks for protecting it.",
    "thanks.again": "Send another report",

    "link.learn": "Learn more about the lionfish →",
    "link.report": "Report a sighting →",
    "link.back": "← Back to the report form",
    "footer.privacy": "Privacy notice",

    /* ---------- LEARN MORE page ---------- */
    "info.title": "LIONFISH",
    "info.button": "If you see it, report it",
    "info.intro.html": `On Lesbos, the lionfish population remains extremely low (estimated at <strong>fewer than 100 individuals</strong>). This gives us a rare and valuable opportunity to achieve complete local eradication, provided that every new individual is detected in time!`,
    "info.body.html": `
      <section class="info-sec">
        <h2>The invader's profile</h2>
        <p>It originates from the Indo-Pacific Ocean and entered the Mediterranean through the Suez Canal.</p>
        <p class="concern">Why is this a concern?</p>
        <div class="facts">
          <div class="fact"><span class="big">90%</span><p><strong>Enormous appetite:</strong> it can eat up to 90% of its body weight daily, feeding on many native fish.</p></div>
          <div class="fact"><span class="big">&gt;2M</span><p><strong>Hyper-reproduction:</strong> it lays more than 2 million eggs per year.</p></div>
          <div class="fact"><span class="icon icon-nofish"></span><p><strong>No predators:</strong> in the Mediterranean it has virtually no natural predators.</p></div>
          <div class="fact"><span class="icon icon-noeye"></span><p>Other fish do not yet recognise it as a predator.</p></div>
        </div>
        <a class="egg" href="game.html"><img class="info-img small" src="assets/lionfish-hunting.webp" alt="Lionfish hunting a shoal of small fish"></a>
      </section>
      <section class="info-sec">
        <h2>The chronicle of the invasion</h2>
        <img class="info-img map" src="assets/invasion-map.webp" alt="Map of the lionfish spread from the Suez Canal into the Mediterranean">
        <dl class="timeline">
          <dt>1991</dt><dd>First sighting in the Mediterranean (off the coast of Israel).</dd>
          <dt>2012</dt><dd>The invasion officially begins with new sightings in Lebanon.</dd>
          <dt>2015</dt><dd>Reaches the Aegean Sea (Rhodes) following the expansion of the Suez Canal.</dd>
          <dt>2016</dt><dd>Officially classified as an invasive species with rapid spread.</dd>
          <dt>2020–2022</dt><dd>Expands into waters previously considered too cold for it (Northern Aegean, Ionian, Adriatic).</dd>
          <dt>2023</dt><dd>Spreads further west and north, with sightings in Croatia, Italy, Malta and Spain.</dd>
        </dl>
      </section>
      <section class="info-sec">
        <h2><span class="accent">Caution:</span> dangerous spines</h2>
        <p><strong>The lionfish does not attack humans.</strong> If it gets caught in fishing gear, wear thick gloves and use scissors or pruning shears with caution to remove all the spines.</p>
        <img class="info-img" src="assets/iucn-spines.webp" alt="IUCN illustration of Pterois miles showing 13 venomous dorsal spines, 1 pelvic and 3 anal">
        <div class="box">
          <h3>First aid</h3>
          <p>The sting causes sharp pain and swelling.</p>
          <p><strong class="accent">Heat:</strong> immerse the sting site in very hot water (it breaks down the toxin).</p>
          <p>Seek medical attention.</p>
        </div>
      </section>`,

    /* ---------- PRIVACY page ---------- */
    "privacy.html": `
      <h1>Privacy notice</h1>
      <p class="meta">Lionfish reporting on Lesvos · Last updated: [DATE]</p>
      <h2>Who is responsible for your data</h2>
      <p>The data controller is the University of the Aegean, University Hill, 81100 Mytilene, Greece.</p>
      <p>Project contact: [PROJECT EMAIL]<br>Data Protection Officer of the University of the Aegean: dpo@aegean.gr</p>
      <h2>What data we collect</h2>
      <p>When you send a report through the website, by phone or by email, we collect:</p>
      <ul>
        <li>information about the sighting: photos, location (coordinates or a description of the place), date and time, number of fish seen, depth, estimated size, whether the fish was caught, and any notes you add;</li>
        <li>if you choose to give them, your name and your email address or phone number.</li>
      </ul>
      <p>Photos taken with a phone can contain hidden information (metadata), such as the place and time the photo was taken. We use this information only to confirm the sighting.</p>
      <p>When you visit the website, the hosting provider may process your IP address for security reasons. The website does not use cookies for tracking or statistics.</p>
      <h2>Why we use your data and on what legal basis</h2>
      <p>We use your data to monitor the lionfish (<i>Pterois miles</i>) on Lesvos and to remove new individuals in time, to check that each report is correct, and, if you gave us your contact details, to contact you about your sighting.</p>
      <p>The legal basis is your consent (Article 6(1)(a) GDPR), which you give by ticking the box on the reporting form, or orally when you report by phone.</p>
      <h2>Do you have to give your data?</h2>
      <p>The information about the sighting is needed to send a report. Your name and contact details are optional: without them your report is still valid, but we cannot contact you about it.</p>
      <h2>Who can see your data</h2>
      <p>Only authorised members of the project team at the University of the Aegean have access to the reports.</p>
      <p>We store the reports using Google services (Google Sheets and Google Drive), and the website is hosted on GitHub Pages. These providers may process data on servers outside the European Union, with the safeguards required by the GDPR.</p>
      <p>We do not sell your data or use it for marketing. We may publish summary or anonymised results, such as maps of sightings without names or contact details, in reports and scientific work.</p>
      <h2>How long we keep your data</h2>
      <p>We keep your data until the end of the project [END DATE]. After that date we delete names and contact details. Anonymised sighting records (place, date, number, size and photos, without personal details) may be kept for scientific research.</p>
      <h2>Your rights</h2>
      <p>You have the right to access your data, to have it corrected or deleted, to restrict or object to its processing, and to receive it in a portable format. You can withdraw your consent at any time; this does not affect the lawfulness of the processing carried out before the withdrawal.</p>
      <p>To exercise your rights, write to [PROJECT EMAIL] or to the Data Protection Officer at dpo@aegean.gr.</p>
      <h2>Complaints</h2>
      <p>If you believe your data is not being handled correctly, you can lodge a complaint with the Hellenic Data Protection Authority, Kifisias 1-3, 115 23 Athens, Greece, <a href="https://www.dpa.gr">www.dpa.gr</a>, tel. +30 210 6475600.</p>
      <h2>Automated decisions</h2>
      <p>We do not make automated decisions or create profiles based on your data.</p>
      <h2>Changes to this notice</h2>
      <p>If we change this notice, we will publish the new version on this page with its date.</p>`
  },

  el: {
    "site.name": "Λεοντόψαρο · Λέσβος",
    "nav.report": "Αναφορά παρατήρησης",
    "nav.learn": "Μάθετε περισσότερα",

    "home.title.a": "Αυτή είναι η θάλασσά μας.",
    "home.title.b": "Ας την προστατέψουμε μαζί.",
    "home.report.title": "Αναφέρετε μια παρατήρηση",
    "home.report.desc": "Είδατε λεοντόψαρο; Στείλτε φωτογραφία και τοποθεσία σε λιγότερο από ένα λεπτό.",
    "home.call": "Προτιμάτε να τηλεφωνήσετε ή να γράψετε;",
    "home.learn.title": "Μάθετε περισσότερα",
    "home.learn.desc": "Για το λεοντόψαρο, γιατί αποτελεί απειλή και για το έργο στη Λέσβο.",

    "report.title": "Είδατε λεοντόψαρο;",
    "report.sub": "Αναφέρετέ το σε λιγότερο από ένα λεπτό.",
    "report.counts": "Κάθε αναφορά μετράει.",

    "f.optional": "(προαιρετικό)",
    "f.photo": "Φωτογραφίες",
    "f.photo.hint": "Καθαρές φωτογραφίες μάς βοηθούν να επιβεβαιώσουμε ότι είναι λεοντόψαρο. Μπορείτε να προσθέσετε έως {max}.",
    "f.photo.btn": "Τραβήξτε ή ανεβάστε φωτογραφίες",
    "f.photo.add": "Προσθήκη",
    "f.photo.camera": "Τραβήξτε φωτογραφία",
    "f.photo.gallery": "Επιλογή από τη συλλογή",
    "f.photo.camera.short": "Κάμερα",
    "f.photo.gallery.short": "Συλλογή",
    "f.photo.remove": "Αφαίρεση φωτογραφίας",
    "f.loc": "Πού το είδατε;",
    "f.loc.hint": "Χρησιμοποιήστε την τοποθεσία σας ή πατήστε στον χάρτη για να βάλετε την πινέζα.",
    "f.loc.gps": "Χρήση της τοποθεσίας μου",
    "f.loc.search": "Αναζήτηση τόπου, π.χ. λιμάνι Μολύβου",
    "f.loc.searchBtn": "Αναζήτηση",
    "f.loc.none": "Δεν έχει οριστεί σημείο.",
    "f.loc.pin": "Σημείο:",
    "f.when": "Πότε;",
    "f.date": "Ημερομηνία",
    "f.time": "Ώρα",
    "f.count": "Πόσα είδατε;",
    "f.count.choose": "Επιλέξτε",
    "f.count.more": "Περισσότερα από 7",
    "f.fish": "Βάθος, μέγεθος και αλίευση",
    "f.fish.hint": "Μία ενότητα για κάθε ψάρι που είδατε. Αρκεί μια εκτίμηση.",
    "f.fish.n": "Ψάρι",
    "f.fish.caught": "Αλιεύτηκε;",
    "f.fish.more": "Υπάρχει χώρος για 7 ψάρια. Για τα υπόλοιπα μπορείτε να γράψετε στις σημειώσεις.",
    "f.depth": "Βάθος (μ.)",
    "f.length": "Μήκος (εκ.)",
    "f.yes": "Ναι",
    "f.no": "Όχι",
    "f.notes": "Κάτι άλλο;",
    "f.notes.ph": "Συμπεριφορά, πού ακριβώς, κάτι ασυνήθιστο…",
    "f.contact": "Στοιχεία επικοινωνίας",
    "f.contact.hint": "Μόνο αν θέλετε να επικοινωνήσει μαζί σας η ομάδα για αυτή την παρατήρηση.",
    "f.name": "Όνομα",
    "f.contactPh": "Email ή τηλέφωνο",
    "f.consent.html": "Συμφωνώ να χρησιμοποιηθεί η αναφορά μου για την παρακολούθηση του λεοντόψαρου στη Λέσβο. <a href=\"#privacy\">Ενημέρωση για τα προσωπικά δεδομένα</a>",
    "f.submit": "Αποστολή αναφοράς",
    "f.sending": "Αποστολή…",

    "err.loc": "Βάλτε την πινέζα στον χάρτη.",
    "err.date": "Προσθέστε την ημερομηνία.",
    "err.consent": "Επιλέξτε το πλαίσιο για να στείλετε την αναφορά.",
    "err.send": "Η αναφορά δεν στάλθηκε. Ελέγξτε τη σύνδεσή σας και δοκιμάστε ξανά: τα στοιχεία σας παραμένουν εδώ.",
    "err.notConnected": "Η φόρμα δεν έχει συνδεθεί ακόμη (δοκιμαστική έκδοση).",
    "err.photo": "Το αρχείο δεν μπορεί να διαβαστεί ως εικόνα.",
    "err.photoMax": "Μπορείτε να προσθέσετε έως {max} φωτογραφίες.",
    "err.gps": "Δεν ήταν δυνατός ο εντοπισμός της θέσης σας. Πατήστε στον χάρτη για να βάλετε την πινέζα.",
    "err.notFound": "Ο τόπος δεν βρέθηκε. Δοκιμάστε άλλο όνομα ή πατήστε στον χάρτη.",

    "safety.html": "<strong>Δηλητηριώδη αγκάθια.</strong> Το λεοντόψαρο δεν επιτίθεται, αλλά μην το αγγίζετε με γυμνά χέρια. Αν τσιμπηθείτε, βάλτε την πληγή σε πολύ ζεστό νερό και αναζητήστε ιατρική βοήθεια.",

    "thanks.title": "Ευχαριστούμε!",
    "thanks.sent": "Η αναφορά σας στάλθηκε στην ομάδα.",
    "thanks.text": "Κάθε παρατήρηση μάς βοηθά να εντοπίζουμε έγκαιρα κάθε νέο λεοντόψαρο. Αν αφήσατε στοιχεία επικοινωνίας, ίσως επικοινωνήσουμε μαζί σας.",
    "thanks.sea1": "Αυτή είναι η θάλασσά μας.",
    "thanks.sea2": "Ευχαριστούμε που την προστατεύετε.",
    "thanks.again": "Στείλτε άλλη αναφορά",

    "link.learn": "Μάθετε περισσότερα για το λεοντόψαρο →",
    "link.report": "Αναφέρετε μια παρατήρηση →",
    "link.back": "← Επιστροφή στη φόρμα αναφοράς",
    "footer.privacy": "Προσωπικά δεδομένα",

    /* ---------- LEARN MORE page ---------- */
    "info.title": "ΛΕΟΝΤΟΨΑΡΟ",
    "info.button": "Αν το δείτε, αναφέρετέ το",
    "info.intro.html": `Στη Λέσβο, ο πληθυσμός του λεοντόψαρου παραμένει εξαιρετικά χαμηλός (εκτιμάται σε <strong>λιγότερα από 100 άτομα</strong>). Αυτό μας δίνει μια σπάνια και πολύτιμη ευκαιρία να πετύχουμε την πλήρη τοπική εξάλειψή του, αρκεί κάθε νέο άτομο να εντοπίζεται έγκαιρα!`,
    "info.body.html": `
      <section class="info-sec">
        <h2>Το προφίλ του εισβολέα</h2>
        <p>Κατάγεται από τον Ινδο-Ειρηνικό Ωκεανό και πέρασε στη Μεσόγειο μέσω της Διώρυγας του Σουέζ.</p>
        <p class="concern">Γιατί μας ανησυχεί;</p>
        <div class="facts">
          <div class="fact"><span class="big">90%</span><p><strong>Τεράστια όρεξη:</strong> μπορεί να τρώει έως και το 90% του βάρους του καθημερινά και τρέφεται με πολλά ιθαγενή ψάρια.</p></div>
          <div class="fact"><span class="big">&gt;2<small> εκατ.</small></span><p><strong>Υπερ-αναπαραγωγή:</strong> γεννά περισσότερα από 2 εκατομμύρια αυγά τον χρόνο.</p></div>
          <div class="fact"><span class="icon icon-nofish"></span><p><strong>Απουσία θηρευτών:</strong> στη Μεσόγειο δεν έχει σχεδόν κανέναν φυσικό θηρευτή.</p></div>
          <div class="fact"><span class="icon icon-noeye"></span><p>Τα άλλα ψάρια δεν το αναγνωρίζουν ακόμη ως θηρευτή.</p></div>
        </div>
        <a class="egg" href="game.html"><img class="info-img small" src="assets/lionfish-hunting.webp" alt="Λεοντόψαρο που κυνηγά κοπάδι μικρών ψαριών"></a>
      </section>
      <section class="info-sec">
        <h2>Το χρονικό της εισβολής</h2>
        <img class="info-img map" src="assets/invasion-map.webp" alt="Χάρτης της εξάπλωσης του λεοντόψαρου από τη Διώρυγα του Σουέζ στη Μεσόγειο">
        <dl class="timeline">
          <dt>1991</dt><dd>Πρώτη καταγραφή στη Μεσόγειο (στα ανοιχτά του Ισραήλ).</dd>
          <dt>2012</dt><dd>Η εισβολή ξεκινά επίσημα με νέες καταγραφές στον Λίβανο.</dd>
          <dt>2015</dt><dd>Φτάνει στο Αιγαίο (Ρόδος) μετά τη διεύρυνση της Διώρυγας του Σουέζ.</dd>
          <dt>2016</dt><dd>Χαρακτηρίζεται επίσημα ως χωροκατακτητικό είδος με ταχεία εξάπλωση.</dd>
          <dt>2020–2022</dt><dd>Εξαπλώνεται σε νερά που θεωρούνταν πολύ κρύα για το λεοντόψαρο (Βόρειο Αιγαίο, Ιόνιο, Αδριατική).</dd>
          <dt>2023</dt><dd>Εξαπλώνεται ακόμη δυτικότερα και βορειότερα, με καταγραφές στην Κροατία, την Ιταλία, τη Μάλτα και την Ισπανία.</dd>
        </dl>
      </section>
      <section class="info-sec">
        <h2><span class="accent">Προσοχή:</span> επικίνδυνα αγκάθια</h2>
        <p><strong>Το λεοντόψαρο δεν επιτίθεται στον άνθρωπο.</strong> Αν πιαστεί σε αλιευτικό εργαλείο, φορέστε χοντρά γάντια και χρησιμοποιήστε ψαλίδι ή κλαδευτήρι με προσοχή για να αφαιρέσετε όλα τα αγκάθια.</p>
        <img class="info-img" src="assets/iucn-spines.webp" alt="Εικονογράφηση IUCN του Pterois miles με 13 δηλητηριώδη ραχιαία αγκάθια, 1 κοιλιακό και 3 εδρικά">
        <div class="box">
          <h3>Πρώτες βοήθειες</h3>
          <p>Το τσίμπημα προκαλεί έντονο πόνο και πρήξιμο.</p>
          <p><strong class="accent">Ζέστη:</strong> βυθίστε το σημείο του τσιμπήματος σε πολύ ζεστό νερό (διασπά την τοξίνη).</p>
          <p>Αναζητήστε ιατρική βοήθεια.</p>
        </div>
      </section>`,

    /* ---------- PRIVACY page ---------- */
    "privacy.html": `
      <h1>Ενημέρωση για τα προσωπικά δεδομένα</h1>
      <p class="meta">Αναφορές λεοντόψαρου στη Λέσβο · Τελευταία ενημέρωση: [ΗΜΕΡΟΜΗΝΙΑ]</p>
      <h2>Ποιος είναι υπεύθυνος για τα δεδομένα σας</h2>
      <p>Υπεύθυνος επεξεργασίας είναι το Πανεπιστήμιο Αιγαίου, Λόφος Πανεπιστημίου, 81100 Μυτιλήνη.</p>
      <p>Επικοινωνία με την ομάδα του έργου: [EMAIL ΕΡΓΟΥ]<br>Υπεύθυνος Προστασίας Δεδομένων του Πανεπιστημίου Αιγαίου: dpo@aegean.gr</p>
      <h2>Ποια δεδομένα συλλέγουμε</h2>
      <p>Όταν στέλνετε μια αναφορά μέσω του ιστότοπου, τηλεφωνικά ή με email, συλλέγουμε:</p>
      <ul>
        <li>στοιχεία της παρατήρησης: φωτογραφίες, τοποθεσία (συντεταγμένες ή περιγραφή του σημείου), ημερομηνία και ώρα, αριθμός ψαριών που είδατε, βάθος, εκτιμώμενο μέγεθος, αν το ψάρι αλιεύτηκε και τυχόν σημειώσεις σας·</li>
        <li>εφόσον το επιθυμείτε, το όνομά σας και τη διεύθυνση email ή τον αριθμό τηλεφώνου σας.</li>
      </ul>
      <p>Οι φωτογραφίες από κινητό τηλέφωνο μπορεί να περιέχουν κρυφές πληροφορίες (μεταδεδομένα), όπως το σημείο και την ώρα λήψης. Χρησιμοποιούμε τις πληροφορίες αυτές μόνο για την επιβεβαίωση της παρατήρησης.</p>
      <p>Όταν επισκέπτεστε τον ιστότοπο, ο πάροχος φιλοξενίας μπορεί να επεξεργάζεται τη διεύθυνση IP σας για λόγους ασφαλείας. Ο ιστότοπος δεν χρησιμοποιεί cookies παρακολούθησης ή στατιστικών.</p>
      <h2>Για ποιο σκοπό και με ποια νομική βάση</h2>
      <p>Χρησιμοποιούμε τα δεδομένα σας για την παρακολούθηση του λεοντόψαρου (<i>Pterois miles</i>) στη Λέσβο και την έγκαιρη απομάκρυνση νέων ατόμων, για τον έλεγχο της ορθότητας κάθε αναφοράς και, εφόσον μας δώσατε στοιχεία επικοινωνίας, για να επικοινωνήσουμε μαζί σας σχετικά με την παρατήρησή σας.</p>
      <p>Νομική βάση είναι η συγκατάθεσή σας (άρθρο 6 παρ. 1 στοιχ. α΄ ΓΚΠΔ), την οποία δίνετε επιλέγοντας το σχετικό πλαίσιο στη φόρμα αναφοράς ή προφορικά όταν κάνετε αναφορά τηλεφωνικά.</p>
      <h2>Είναι υποχρεωτικό να δώσετε τα δεδομένα σας;</h2>
      <p>Τα στοιχεία της παρατήρησης χρειάζονται για να σταλεί μια αναφορά. Το όνομα και τα στοιχεία επικοινωνίας είναι προαιρετικά: χωρίς αυτά η αναφορά σας ισχύει κανονικά, αλλά δεν μπορούμε να επικοινωνήσουμε μαζί σας.</p>
      <h2>Ποιος έχει πρόσβαση στα δεδομένα σας</h2>
      <p>Πρόσβαση στις αναφορές έχουν μόνο εξουσιοδοτημένα μέλη της ομάδας του έργου στο Πανεπιστήμιο Αιγαίου.</p>
      <p>Οι αναφορές αποθηκεύονται με υπηρεσίες της Google (Google Sheets και Google Drive) και ο ιστότοπος φιλοξενείται στο GitHub Pages. Οι πάροχοι αυτοί ενδέχεται να επεξεργάζονται δεδομένα σε διακομιστές εκτός της Ευρωπαϊκής Ένωσης, με τις εγγυήσεις που προβλέπει ο ΓΚΠΔ.</p>
      <p>Δεν πουλάμε τα δεδομένα σας και δεν τα χρησιμοποιούμε για εμπορικούς σκοπούς. Ενδέχεται να δημοσιεύσουμε συγκεντρωτικά ή ανωνυμοποιημένα αποτελέσματα, όπως χάρτες παρατηρήσεων χωρίς ονόματα ή στοιχεία επικοινωνίας, σε εκθέσεις και επιστημονικές εργασίες.</p>
      <h2>Πόσο καιρό διατηρούμε τα δεδομένα σας</h2>
      <p>Διατηρούμε τα δεδομένα σας έως τη λήξη του έργου [ΗΜΕΡΟΜΗΝΙΑ ΛΗΞΗΣ]. Μετά από αυτή την ημερομηνία διαγράφουμε τα ονόματα και τα στοιχεία επικοινωνίας. Ανωνυμοποιημένα στοιχεία παρατηρήσεων (σημείο, ημερομηνία, αριθμός, μέγεθος και φωτογραφίες, χωρίς προσωπικά στοιχεία) μπορεί να διατηρηθούν για επιστημονική έρευνα.</p>
      <h2>Τα δικαιώματά σας</h2>
      <p>Έχετε δικαίωμα πρόσβασης στα δεδομένα σας, διόρθωσης ή διαγραφής τους, περιορισμού της επεξεργασίας ή εναντίωσης σε αυτήν, καθώς και φορητότητας. Μπορείτε να ανακαλέσετε τη συγκατάθεσή σας οποιαδήποτε στιγμή, χωρίς να θίγεται η νομιμότητα της επεξεργασίας που έγινε πριν από την ανάκληση.</p>
      <p>Για να ασκήσετε τα δικαιώματά σας, γράψτε στο [EMAIL ΕΡΓΟΥ] ή στον Υπεύθυνο Προστασίας Δεδομένων στο dpo@aegean.gr.</p>
      <h2>Καταγγελίες</h2>
      <p>Αν θεωρείτε ότι τα δεδομένα σας δεν χρησιμοποιούνται σωστά, μπορείτε να υποβάλετε καταγγελία στην Αρχή Προστασίας Δεδομένων Προσωπικού Χαρακτήρα, Λεωφ. Κηφισίας 1-3, 115 23 Αθήνα, <a href="https://www.dpa.gr">www.dpa.gr</a>, τηλ. 210 6475600.</p>
      <h2>Αυτοματοποιημένες αποφάσεις</h2>
      <p>Δεν λαμβάνουμε αυτοματοποιημένες αποφάσεις ούτε καταρτίζουμε προφίλ με βάση τα δεδομένα σας.</p>
      <h2>Αλλαγές στην παρούσα ενημέρωση</h2>
      <p>Αν αλλάξουμε την παρούσα ενημέρωση, θα δημοσιεύσουμε τη νέα έκδοση σε αυτή τη σελίδα με την ημερομηνία της.</p>`
  }
};
