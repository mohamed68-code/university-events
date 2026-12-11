// events.js - filter buttons and photo count for the Events page

var events = [
  {
    title: "NASA Space Apps Challenge",
    category: "Competitions",
    date: "14-15 November 2026",
    summary: "Three teams from the faculty took part in the NASA International Space Apps Challenge, working on real challenges with NASA's open data.",
    image: "images/nasa-1.jpg",
    alt: "Photo from the NASA International Space Apps Challenge"
  },
  {
    title: "ECPC qualifiers",
    category: "Competitions",
    date: "2026",
    summary: "Four teams competed in the ECPC qualifiers; team 3al_hady Bdnash_L5a finished 17th on the day and qualified for the finals.",
    image: "images/ecpc-1.jpg",
    alt: "Photo from the ECPC qualifiers"
  },
  {
    title: "Smart Village trip",
    category: "Trips",
    date: "27 April 2025",
    summary: "Third and fourth year students visited ITI and ITIDA in Smart Village.",
    image: "images/smart-village-1.jpg",
    alt: "Photo from the faculty trip to Smart Village"
  },
  {
    title: "AI and Information Warfare leadership programme, Aqaba, Jordan",
    category: "Programmes",
    date: "8-12 September 2024",
    summary: "Student Ahmed Mohamed Abdelhadi was selected for the fifth training programme for leaders in artificial intelligence and information warfare at Aqaba University of Technology, with participants from 16 Arab countries.",
    image: "images/jordan-1.jpg",
    alt: "Photo from the AI and Information Warfare leadership programme in Aqaba, Jordan"
  },
  {
    title: "Innov Egypt",
    category: "Programmes",
    date: "October 2026",
    summary: "The faculty closed its Innov Egypt course in innovation and entrepreneurship, run with TIEC at the Ministry of Communications and Information Technology.",
    image: "images/innov-egypt-1.jpg",
    alt: "Photo from the Innov Egypt innovation and entrepreneurship course"
  },
  {
    title: "International webinar on privacy in the age of generative AI",
    category: "Campus",
    date: "",
    summary: "Sinai University hosted an international webinar on privacy challenges in the age of generative AI.",
    image: "images/webinar-1.jpg",
    alt: "Photo from the international webinar on privacy in the age of generative AI"
  },
  {
    title: "Cyber security seminar",
    category: "Campus",
    date: "19 December 2025",
    summary: "The ACM chapter's first event: an introduction to cyber security with Sinai graduate Khaled Mohamed Aglan.",
    image: "images/acm-seminar-1.jpg",
    alt: "Photo from the ACM chapter's introductory cyber security seminar"
  }
];

var grid = document.getElementById("events-grid");
var statusLine = document.getElementById("events-status");
var filterButtons = document.querySelectorAll(".filter-btn");

// make one event card
function createCard(ev) {
  var card = document.createElement("article");
  card.className = "card event-card";

  var media = document.createElement("div");
  media.className = "card-media";

  var img = document.createElement("img");
  img.addEventListener("error", function () {
    img.hidden = true;
    media.classList.add("is-missing");
    updateStatus();
  });
  img.width = 800;
  img.height = 500;
  img.loading = "lazy";
  img.alt = ev.alt;
  img.src = ev.image;

  var note = document.createElement("span");
  note.className = "missing-note";
  note.textContent = "Photo coming soon";

  media.appendChild(img);
  media.appendChild(note);

  var body = document.createElement("div");
  body.className = "card-body";

  var tag = document.createElement("span");
  tag.className = "tag";
  tag.textContent = ev.category;

  var title = document.createElement("h3");
  title.textContent = ev.title;

  var summary = document.createElement("p");
  summary.className = "event-summary";
  summary.textContent = ev.summary;

  body.appendChild(tag);
  body.appendChild(title);

  if (ev.date !== "") {
    var date = document.createElement("p");
    date.className = "event-date";
    date.textContent = ev.date;
    body.appendChild(date);
  }

  body.appendChild(summary);

  card.appendChild(media);
  card.appendChild(body);
  return card;
}

function plural(n, word) {
  if (n === 1) {
    return n + " " + word;
  }
  return n + " " + word + "s";
}

// "Showing 3 of 7 events - 3 photos"
function updateStatus() {
  var shown = grid.querySelectorAll(".event-card").length;
  var missing = grid.querySelectorAll(".is-missing").length;
  var photos = shown - missing;
  statusLine.textContent =
    "Showing " + shown + " of " + events.length + " events - " + plural(photos, "photo");
}

// draw the cards for one category
function showEvents(category) {
  grid.innerHTML = "";
  for (var i = 0; i < events.length; i++) {
    if (category === "All" || events[i].category === category) {
      grid.appendChild(createCard(events[i]));
    }
  }
  updateStatus();
}

// mark the clicked filter button as pressed
function setPressed(clicked) {
  for (var i = 0; i < filterButtons.length; i++) {
    if (filterButtons[i] === clicked) {
      filterButtons[i].setAttribute("aria-pressed", "true");
    } else {
      filterButtons[i].setAttribute("aria-pressed", "false");
    }
  }
}

for (var i = 0; i < filterButtons.length; i++) {
  filterButtons[i].addEventListener("click", function () {
    setPressed(this);
    showEvents(this.getAttribute("data-filter"));
  });
}

showEvents("All");
