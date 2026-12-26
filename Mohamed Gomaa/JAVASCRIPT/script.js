"use strict";

const DB_KEY = "growance2_db_v1";
const SESSION_KEY = "growance2_session";
const pages = {};
const actions = {};
const forms = {};

const day = (offset) => {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, "0"), String(d.getDate()).padStart(2, "0")].join("-");
};
const fmtDate = (iso) => iso ? new Date(iso + "T12:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "-";

const DEMO_PASSWORD = "demo1234";

function seed() {
  const q = (text, options, answer) => ({ q: text, o: options, a: answer });
  const week = (hours) => Object.fromEntries(hours.map((h, i) => [day(i - hours.length + 1), h]));
  return {
    users: [
      { id: "u1", role: "learner", name: "Mohamed Gomaa", email: "learner1@growance.demo", pass: DEMO_PASSWORD, status: "active", joined: day(-120), passport: "GRW-2026-1042", uniId: "n1", major: "Business Information Systems", headline: "HTML developer", city: "Cairo", phone: "", bio: "BIS student who enjoys turning messy requirements into simple web pages.", links: "", verification: { number: "ID-22-0417", file: "student-card.jpg", status: "approved" }, activity: week([1.5, 2, 3.5, 2.5, 4, 2, 1]) },
      { id: "u2", role: "learner", name: "Haneen Ashraf", email: "learner2@growance.demo", pass: DEMO_PASSWORD, status: "active", joined: day(-210), passport: "GRW-2026-1017", uniId: "n1", major: "Computer Science", headline: "JavaScript developer", city: "Giza", phone: "", bio: "I build small interactive tools and explain how they work.", links: "", verification: { number: "ID-21-0288", file: "id.jpg", status: "approved" }, activity: week([0, 1, 2, 0, 1.5, 2, 1]) },
      { id: "u3", role: "learner", name: "Learner 3", email: "learner3@growance.demo", pass: DEMO_PASSWORD, status: "active", joined: day(-9), passport: "GRW-2026-1088", uniId: "n1", major: "Information Technology", headline: "Aspiring web developer", city: "Alexandria", phone: "", bio: "", links: "", verification: { number: "ID-23-0932", file: "card-scan.png", status: "pending" }, activity: week([0, 0, 1, 1, 0, 2, 1]) },
      { id: "u4", role: "learner", name: "Youssef Anwar", email: "learner4@growance.demo", pass: DEMO_PASSWORD, status: "active", joined: day(-60), passport: "GRW-2026-1063", uniId: "n1", major: "Business Information Systems", headline: "CSS developer", city: "Cairo", phone: "", bio: "I style calm, usable interfaces.", links: "", verification: { number: "ID-22-0551", file: "card.jpg", status: "approved" }, activity: week([1, 1, 0, 2, 1, 0, 1]) },
      { id: "u5", role: "company", orgId: "c1", name: "Mohamed Anwar", email: "company1@growance.demo", pass: DEMO_PASSWORD, status: "active", joined: day(-200) },
      { id: "u6", role: "company", orgId: "c2", name: "Company 2", email: "company2@growance.demo", pass: DEMO_PASSWORD, status: "active", joined: day(-190) },
      { id: "u7", role: "company", orgId: "c3", name: "Company 3", email: "company3@growance.demo", pass: DEMO_PASSWORD, status: "active", joined: day(-2) },
      { id: "u8", role: "university", orgId: "n1", name: "Youssef Mohamed", email: "university1@growance.demo", pass: DEMO_PASSWORD, status: "active", joined: day(-220) },
      { id: "u9", role: "university", orgId: "n2", name: "University 2", email: "university2@growance.demo", pass: DEMO_PASSWORD, status: "active", joined: day(-1) },
      { id: "u10", role: "instructor", name: "Lojain Mohamed", email: "instructor1@growance.demo", pass: DEMO_PASSWORD, status: "active", joined: day(-205), approval: "approved", headline: "Front-end engineer and teacher", expertise: "HTML, CSS, JavaScript", bio: "Ten years of building web products, five years of teaching them.", links: "" },
      { id: "u11", role: "instructor", name: "Instructor 2", email: "instructor2@growance.demo", pass: DEMO_PASSWORD, status: "active", joined: day(-3), approval: "pending", headline: "Web developer", expertise: "CSS, JavaScript", bio: "I teach people to build their first web pages.", links: "" },
      { id: "u12", role: "admin", name: "Lojain Mohamed", email: "admin@growance.demo", pass: DEMO_PASSWORD, status: "active", joined: day(-240) }
    ],
    companies: [
      { id: "c1", name: "Company 1", industry: "Software", city: "Cairo", size: "51-200", website: "company1.example", about: "We build booking and payment tools for small businesses across Egypt.", status: "approved" },
      { id: "c2", name: "Company 2", industry: "Software", city: "Giza", size: "11-50", website: "company2.example", about: "A small studio that builds web dashboards for retailers.", status: "approved" },
      { id: "c3", name: "Company 3", industry: "Design", city: "Alexandria", size: "1-10", website: "company3.example", about: "Brand and product design studio.", status: "pending" }
    ],
    universities: [
      { id: "n1", name: "University 1", city: "Cairo", website: "university1.example", about: "Private university with programs in business, computing and engineering.", hours: 120, weeks: 4, logs: 4, rules: "Training must match the student's major. Log entries are due every week.", status: "approved" },
      { id: "n2", name: "University 2", city: "Mansoura", website: "university2.example", about: "Applied sciences university.", hours: 160, weeks: 6, logs: 6, rules: "", status: "pending" }
    ],
    courses: [
      { id: "k1", title: "HTML", instructorId: "u10", skill: "HTML", level: "Beginner", price: 0, icon: "code", status: "published", desc: "Build the structure of a page: headings, links, images and forms that work for everyone.",
        lessons: [
          { t: "Structure of a page", b: "HTML describes what each part of a page is. Use header, nav, main and footer for the big regions, one h1 for the page topic, and h2 or h3 for the sections under it.\n\nA page with good structure is easier to style, easier to read with a screen reader and easier for your teammates to change." },
          { t: "Links and images", b: "The a element creates a link and href holds its address. Write link text that says where it goes, so avoid words like click here.\n\nEvery img needs alt text that describes the picture. If the picture is only decoration, leave the alt text empty." },
          { t: "Forms", b: "Connect each input to a label so people know what to type and can click the label to focus the field.\n\nUse the right input type, such as email or date. The phone then shows the right keyboard and the browser checks the value for you." }
        ],
        quiz: [q("Which element should wrap the main content of a page?", ["<div>", "<main>", "<section>", "<content>"], 1), q("Which attribute describes an image?", ["title", "src", "alt", "name"], 2), q("Which element names a form field?", ["<label>", "<title>", "<span>", "<legend>"], 0)] },
      { id: "k2", title: "CSS", instructorId: "u10", skill: "CSS", level: "Beginner", price: 0, icon: "palette", status: "published", desc: "Style pages with color, spacing and layouts that fit a phone and a desktop.",
        lessons: [
          { t: "The box model", b: "Every element is a box: content, then padding, then border, then margin. Set box-sizing to border-box so the width you write includes padding and border.\n\nWhen spacing looks wrong, open the browser tools and look at the box diagram before changing any code." },
          { t: "Flexbox and grid", b: "Use flexbox when items sit in one line, such as a menu. Use grid when you need rows and columns together, such as a set of cards.\n\nThe gap property adds space between items without margins on the first or last one." },
          { t: "Media queries", b: "Start with the layout that works on a small screen, then add columns when there is room for them.\n\nTest by dragging the window slowly. The width where the layout starts to look bad is where you need a breakpoint." }
        ],
        quiz: [q("What does box-sizing: border-box include in the width?", ["Content only", "Content and margin", "Content, padding and border", "Margin only"], 2), q("Which layout tool suits rows and columns together?", ["Grid", "Float", "Inline text", "Position absolute"], 0), q("Which rule changes the layout by screen width?", ["@font-face", "@media", "@import", "@keyframes"], 1)] },
      { id: "k3", title: "JavaScript", instructorId: "u10", skill: "JavaScript", level: "Beginner", price: 350, icon: "code", status: "published", desc: "Make pages respond: events, forms, lists and saving data in the browser.",
        lessons: [
          { t: "Values and functions", b: "Use const for values that stay the same and let for values that change. A function takes inputs, does one job and returns a result.\n\nIf you cannot name a function with one verb, it is probably doing more than one job." },
          { t: "Working with the page", b: "document.querySelector finds an element. textContent changes its text safely.\n\nAvoid putting user input into innerHTML directly, because it can run code that someone typed into your form." },
          { t: "Events and forms", b: "addEventListener runs a function when something happens. For forms, listen to submit instead of a click on the button, so pressing Enter also works.\n\nCall preventDefault to stop the page from reloading." }
        ],
        quiz: [q("Which keyword fits a value that never changes?", ["var", "let", "const", "fixed"], 2), q("Which is the safe way to show text a user typed?", ["innerHTML", "textContent", "document.write", "eval"], 1), q("Which form event also catches the Enter key?", ["click", "hover", "submit", "load"], 2)] }
    ],
    enrollments: [
      { id: "e1", userId: "u1", courseId: "k1", done: [0, 1, 2], score: 100, date: day(-70) },
      { id: "e2", userId: "u1", courseId: "k2", done: [0, 1], score: null, date: day(-16) },
      { id: "e3", userId: "u2", courseId: "k1", done: [0, 1, 2], score: 100, date: day(-150) },
      { id: "e4", userId: "u2", courseId: "k3", done: [0, 1, 2], score: 100, date: day(-140) },
      { id: "e5", userId: "u3", courseId: "k1", done: [0], score: null, date: day(-6) },
      { id: "e6", userId: "u4", courseId: "k2", done: [0, 1, 2], score: 67, date: day(-40) }
    ],
    banks: {
      "HTML": [q("Which tag creates a link?", ["<a>", "<link>", "<url>", "<go>"], 0), q("Which tag is the most important heading?", ["<h6>", "<head>", "<h1>", "<title>"], 2), q("What does alt text describe?", ["A link", "An image", "A table", "A script"], 1), q("Which tag creates a numbered list?", ["<ul>", "<ol>", "<li>", "<dl>"], 1)],
      "CSS": [q("Which property changes text color?", ["font-color", "text-color", "color", "ink"], 2), q("Which unit follows the root font size?", ["px", "rem", "vh", "pt"], 1), q("Which selector matches a class named card?", [".card", "#card", "card", "*card"], 0), q("Which property adds space inside an element?", ["margin", "gap", "border", "padding"], 3)],
      "JavaScript": [q("What does === compare?", ["Value only", "Type only", "Value and type", "Length"], 2), q("Which method adds an item to the end of an array?", ["push", "pop", "shift", "slice"], 0), q("What does JSON.parse return?", ["A string", "A JavaScript value", "A file", "A number only"], 1), q("Where does localStorage keep data?", ["On the server", "In the browser", "In the HTML file", "In the URL"], 1)]
    },
    results: [
      { id: "r1", userId: "u1", skill: "HTML", score: 50, date: day(-80) }, { id: "r2", userId: "u1", skill: "HTML", score: 100, date: day(-65) },
      { id: "r3", userId: "u1", skill: "CSS", score: 50, date: day(-30) },
      { id: "r4", userId: "u2", skill: "JavaScript", score: 50, date: day(-170) }, { id: "r5", userId: "u2", skill: "JavaScript", score: 100, date: day(-130) },
      { id: "r6", userId: "u2", skill: "HTML", score: 100, date: day(-120) },
      { id: "r7", userId: "u3", skill: "HTML", score: 50, date: day(-5) },
      { id: "r8", userId: "u4", skill: "CSS", score: 100, date: day(-38) }, { id: "r9", userId: "u4", skill: "HTML", score: 75, date: day(-37) }
    ],
    posts: [
      { id: "i1", type: "internship", companyId: "c1", title: "HTML intern", skills: ["HTML"], city: "Cairo", mode: "Hybrid", paid: true, salary: 4500, weeks: 4, seats: 3, status: "open", date: day(-55), desc: "Work with our product team on the booking pages. You will write clean page structure, improve forms and join weekly reviews." },
      { id: "i2", type: "internship", companyId: "c1", title: "CSS intern", skills: ["CSS"], city: "Cairo", mode: "On site", paid: true, salary: 4000, weeks: 6, seats: 2, status: "open", date: day(-20), desc: "Help us tidy our styles, fix layout issues on small screens and build two new customer pages." },
      { id: "i3", type: "internship", companyId: "c2", title: "JavaScript intern", skills: ["JavaScript"], city: "Giza", mode: "Remote", paid: false, salary: 0, weeks: 6, seats: 2, status: "open", date: day(-160), desc: "Add small interactive features to our dashboard and present one of them at the end of the month." },
      { id: "j1", type: "job", companyId: "c1", title: "HTML developer", skills: ["HTML"], city: "Cairo", mode: "Hybrid", paid: true, salary: 12000, weeks: 0, seats: 1, status: "open", date: day(-12), desc: "Own the structure and accessibility of our customer pages with support from a senior developer." },
      { id: "j2", type: "job", companyId: "c1", title: "CSS developer", skills: ["CSS"], city: "Cairo", mode: "On site", paid: true, salary: 13000, weeks: 0, seats: 1, status: "open", date: day(-10), desc: "Look after our shared styles and make every page work well on phones." },
      { id: "j3", type: "job", companyId: "c2", title: "JavaScript developer", skills: ["JavaScript"], city: "Giza", mode: "Remote", paid: true, salary: 15000, weeks: 0, seats: 1, status: "open", date: day(-8), desc: "Build and maintain interactive features for our client dashboards." }
    ],
    applications: [
      { id: "a1", postId: "i1", userId: "u1", status: "accepted", note: "I finished the HTML course and want to use it on a real product.", date: day(-50), interview: { date: day(-46), time: "11:00", place: "Online call" } },
      { id: "a2", postId: "i2", userId: "u1", status: "rejected", note: "I would like to get better at CSS.", date: day(-18), interview: null, reason: "We needed stronger CSS skills for this role." },
      { id: "a3", postId: "i1", userId: "u3", status: "applied", note: "I am at the start of my journey and learn quickly.", date: day(-3), interview: null },
      { id: "a4", postId: "i2", userId: "u4", status: "accepted", note: "Styling interfaces is what I want to do full time.", date: day(-15), interview: { date: day(-10), time: "13:30", place: "Company office" } },
      { id: "a5", postId: "i3", userId: "u2", status: "accepted", note: "I enjoy JavaScript and building small tools.", date: day(-125), interview: { date: day(-120), time: "10:00", place: "Online call" } },
      { id: "a6", postId: "j1", userId: "u2", status: "interview", note: "I would like to move closer to product work.", date: day(-6), interview: { date: day(3), time: "12:00", place: "Online call" } }
    ],
    mentors: [
      { id: "m1", companyId: "c1", name: "Mentor 1", title: "Senior front-end developer" },
      { id: "m2", companyId: "c1", name: "Mentor 2", title: "CSS developer" },
      { id: "m3", companyId: "c2", name: "Mentor 3", title: "JavaScript developer" }
    ],
    agreements: [
      { id: "g1", appId: "a1", userId: "u1", companyId: "c1", uniId: "n1", mentorId: "m1", start: day(-28), hours: 120, signedCompany: day(-40), signedLearner: day(-39), approvedUni: day(-37), status: "active", evaluation: null, grade: null, note: "" },
      { id: "g2", appId: "a4", userId: "u4", companyId: "c1", uniId: "n1", mentorId: "m2", start: day(5), hours: 120, signedCompany: day(-5), signedLearner: day(-4), approvedUni: null, status: "university", evaluation: null, grade: null, note: "" },
      { id: "g3", appId: "a5", userId: "u2", companyId: "c2", uniId: "n1", mentorId: "m3", start: day(-110), hours: 120, signedCompany: day(-116), signedLearner: day(-115), approvedUni: day(-113), status: "completed", evaluation: { technical: 5, quality: 4, teamwork: 5, commitment: 5, comment: "Asked good questions, and the final feature is now part of our dashboard.", date: day(-70) }, grade: { company: 57, university: 36, total: 93, note: "Complete logbook and a strong final report.", date: day(-66) }, note: "" }
    ],
    logs: [
      { id: "l1", agreementId: "g1", week: 1, hours: 32, tasks: "Set up the project and rebuilt the booking form with labels.", learned: "How the team names branches and reviews changes.", status: "approved", comment: "Good start.", reviewed: true, date: day(-22) },
      { id: "l2", agreementId: "g1", week: 2, hours: 30, tasks: "Added headings and page regions to five pages.", learned: "Clear headings help screen reader users move around.", status: "approved", comment: "", reviewed: true, date: day(-15) },
      { id: "l3", agreementId: "g1", week: 3, hours: 30, tasks: "Rebuilt the booking summary as an HTML table.", learned: "When a table is the right choice and when it is not.", status: "approved", comment: "Clean work.", reviewed: false, date: day(-8) },
      { id: "l4", agreementId: "g1", week: 4, hours: 30, tasks: "Fixed five accessibility issues and presented the result.", learned: "Keyboard users depend on real buttons and links.", status: "submitted", comment: "", reviewed: false, date: day(-1) },
      { id: "l5", agreementId: "g3", week: 1, hours: 30, tasks: "Set up the dashboard project.", learned: "Reading existing code before changing it.", status: "approved", comment: "", reviewed: true, date: day(-104) },
      { id: "l6", agreementId: "g3", week: 2, hours: 30, tasks: "Added sorting to the orders table.", learned: "Working with arrays.", status: "approved", comment: "", reviewed: true, date: day(-97) },
      { id: "l7", agreementId: "g3", week: 3, hours: 30, tasks: "Built the date filter.", learned: "Keeping each function to one job.", status: "approved", comment: "", reviewed: true, date: day(-90) },
      { id: "l8", agreementId: "g3", week: 4, hours: 30, tasks: "Presented the finished filter to the team.", learned: "Explaining code in plain words.", status: "approved", comment: "", reviewed: true, date: day(-83) }
    ],
    certificates: [
      { code: "GRW-C-7KQ2M", userId: "u1", type: "course", refId: "k1", title: "HTML", org: "Growance", date: day(-60) },
      { code: "GRW-C-4XN8P", userId: "u2", type: "course", refId: "k1", title: "HTML", org: "Growance", date: day(-145) },
      { code: "GRW-C-9TB3W", userId: "u2", type: "course", refId: "k3", title: "JavaScript", org: "Growance", date: day(-135) },
      { code: "GRW-T-5HD6R", userId: "u2", type: "internship", refId: "g3", title: "JavaScript intern", org: "Company 2", date: day(-66), hours: 120, grade: 93 },
      { code: "GRW-C-2VJ5L", userId: "u4", type: "course", refId: "k2", title: "CSS", org: "Growance", date: day(-36) }
    ],
    challenges: [
      { id: "h1", companyId: "c1", title: "Rebuild our pricing card", skill: "CSS", deadline: day(14), desc: "Build one pricing card that works from 320 px to a wide desktop. Send a link to your code or a live page." },
      { id: "h2", companyId: "c2", title: "Build a small to-do list", skill: "JavaScript", deadline: day(9), desc: "Build a list where people can add, finish and delete tasks. Send a link and three sentences about how it works." }
    ],
    submissions: [
      { id: "s1", challengeId: "h1", userId: "u4", link: "https://example.com/pricing-card", text: "I used grid for the features list.", score: null, feedback: "", date: day(-2) }
    ],
    reports: [
      { id: "p1", kind: "course", refId: "k3", reason: "The quiz has a question that is not covered in the lessons.", userId: "u2", status: "open", date: day(-1) }
    ],
    notifications: [
      { id: "t1", userId: "u1", text: "Your week 3 log was approved by Mentor 1.", date: day(-7), read: false },
      { id: "t2", userId: "u5", text: "Mohamed Gomaa submitted the week 4 log.", date: day(-1), read: false },
      { id: "t3", userId: "u8", text: "Youssef Anwar's training agreement is waiting for your approval.", date: day(-4), read: false },
      { id: "t4", userId: "u12", text: "A new company, a university and an instructor are waiting for approval.", date: day(-1), read: false },
      { id: "t5", userId: "u2", text: "Company 1 invited you to an interview.", date: day(-2), read: false }
    ]
  };
}

function loadDb() {
  try {
    const saved = JSON.parse(localStorage.getItem(DB_KEY));
    if (saved && saved.users) return saved;
  } catch { return seed(); }
  return seed();
}
let db = loadDb();
function save() {
  try { localStorage.setItem(DB_KEY, JSON.stringify(db)); }
  catch { toast("Your browser is blocking storage, so changes will not be saved."); }
}
const newId = (prefix) => prefix + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
const byId = (list, id) => db[list].find((x) => x.id === id);

function currentUser() {
  try { return byId("users", localStorage.getItem(SESSION_KEY)) || null; } catch { return null; }
}
let me = currentUser();
const HOME = { learner: "dashboard.html", company: "company.html", university: "university.html", instructor: "instructor-dashboard.html", admin: "admin-dashboard.html" };
const PROFILE = { learner: "learner-profile.html", company: "profile.html", university: "university.html#section-profile", instructor: "instructor-profile.html" };
const ROLE_NAME = { learner: "Learner", company: "Company", university: "University", instructor: "Instructor", admin: "Platform admin" };
const param = (name) => new URLSearchParams(location.search).get(name);
const FOLDERS = {
  "Youssef Anwar": ["index", "about", "courses", "login", "register", "forgot", "dashboard", "users"],
  "Haneen Ashraf": ["learner-profile", "course", "lesson", "assessments", "quiz", "result", "verification"],
  "Mohamed Gomaa": ["opportunities", "internships", "internship-details", "applications", "agreement", "logbook", "jobs", "career-passport", "certificate", "cv"],
  "Mohamed Anwar": ["company", "profile", "posts", "applicants", "applicant", "interviews", "challenges", "recruitment"],
  "Youssef Mohamed": ["university"],
  "Lojain Mohamed": ["instructor-dashboard", "instructor-profile", "instructor-courses", "course-editor", "instructor-learners", "admin-dashboard", "admin-users", "admin-approvals", "admin-verification", "admin-moderation", "admin-questions"]
};
const [OWNER, FILE] = decodeURIComponent(location.pathname).replace(/\.html$/, "").split("/").slice(-2);
const LEARN_COURSES = "../Haneen%20Ashraf/courses";
const pageUrl = (url) => {
  const name = url.split(/\.html/)[0], folder = Object.keys(FOLDERS).find((f) => FOLDERS[f].includes(name));
  return folder ? `../${encodeURIComponent(folder)}/${url}` : url;
};
const fixLinks = (markup) => markup.replace(/href="([\w-]+\.html[^"]*)"/g, (_, url) => `href="${pageUrl(url)}"`);
const loginUrl = (next) => "login.html?next=" + encodeURIComponent(next);
const go = (url) => { location.href = pageUrl(url); };

const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
class Safe { constructor(s) { this.s = s; } }
const toHtml = (v) => v == null || v === false ? "" : Array.isArray(v) ? v.map(toHtml).join("") : v instanceof Safe ? v.s : esc(v);
const html = (parts, ...values) => new Safe(fixLinks(parts.reduce((out, part, i) => out + toHtml(values[i - 1]) + part)));
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const show = (selector, content) => { const el = $(selector); if (el) el.innerHTML = toHtml(content); };
const safeUrl = (url) => /^https?:\/\//i.test(url || "") ? url : "";

const icon = (name) => html`<svg class="icon" viewBox="0 -960 960 960" aria-hidden="true"><path d="${ICONS[name] || ""}"/></svg>`;
const initials = (name) => name.split(/\s+/).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
const avatar = (name, size = "") => html`<span class="avatar ${size}" aria-hidden="true">${initials(name)}</span>`;
const money = (n) => "EGP " + Number(n).toLocaleString("en-US");
const btn = (label, act, id, style = "sm", ic) => html`<button type="button" class="btn ${style}" data-act="${act}" data-id="${id}">${ic && icon(ic)}${label}</button>`;
const linkBtn = (label, href, style = "sm", ic) => html`<a class="btn ${style}" href="${href}">${ic && icon(ic)}${label}</a>`;
const empty = (text, extra) => html`<div class="empty"><p>${text}</p>${extra}</div>`;
const bar = (label, value, text) => html`<div class="meter"><div><span>${label}</span><span>${text || value + "%"}</span></div><div class="bar"><i style="width:${Math.max(0, Math.min(100, value))}%"></i></div></div>`;
const stats = (list) => list.map(([value, label, href]) => href ? html`<a class="stat" href="${href}"><b>${value}</b><span>${label}</span></a>` : html`<div class="stat"><b>${value}</b><span>${label}</span></div>`);
const table = (heads, rows, none = "Nothing here yet.") => rows.length
  ? html`<table><thead><tr>${heads.map((h) => html`<th scope="col" class="${h === "Actions" ? "end" : ""}">${h}</th>`)}</tr></thead><tbody>${rows.map((r) => html`<tr>${r.map((c, i) => html`<td data-label="${heads[i]}">${c}</td>`)}</tr>`)}</tbody></table>`
  : empty(none);
const STATUS = {
  applied: ["Applied", "wait"], shortlisted: ["Shortlisted", ""], interview: ["Interview", ""], accepted: ["Accepted", "solid"], rejected: ["Not selected", "off"],
  pending: ["Pending review", "wait"], approved: ["Approved", "solid"], active: ["Active", "solid"], suspended: ["Suspended", "off"], open: ["Open", "solid"], closed: ["Closed", "off"],
  removed: ["Removed", "off"], draft: ["Draft", "off"], published: ["Published", "solid"], submitted: ["Waiting for mentor", "wait"], returned: ["Returned", "off"],
  learner: ["Waiting for learner", "wait"], university: ["Waiting for university", "wait"], evaluated: ["Waiting for grade", ""], completed: ["Completed", "solid"], none: ["Not submitted", "off"], dismissed: ["Dismissed", "off"]
};
const badge = (status) => { const [label, style] = STATUS[status] || [status, ""]; return html`<span class="badge ${style}">${label}</span>`; };

let toastTimer;
function toast(text) {
  let el = $("#msg") || $("#toast");
  if (!el) { el = document.createElement("div"); el.id = "toast"; el.setAttribute("role", "status"); document.body.append(el); }
  el.textContent = text;
  requestAnimationFrame(() => el.classList.add("show"));
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 3200);
}
const notify = (userId, text) => userId && db.notifications.unshift({ id: newId("t"), userId, text, date: day(0), read: false });
const notifyOrg = (orgId, text) => db.users.filter((u) => u.orgId === orgId).forEach((u) => notify(u.id, text));
const notifyAdmins = (text) => db.users.filter((u) => u.role === "admin").forEach((u) => notify(u.id, text));

function done(message) { save(); render(); if (message) toast(message); }

function openDialog(content) {
  const d = document.createElement("dialog");
  d.innerHTML = toHtml(content);
  d.setAttribute("aria-label", $("h2", d).textContent);
  document.body.append(d);
  d.addEventListener("close", () => d.remove());
  d.showModal();
  return d;
}
function closeDialogs() { $$("dialog[open]").forEach((d) => d.close()); }
actions.closeDialog = closeDialogs;
let confirmed = null;
function ask(title, text, label, onYes) {
  confirmed = onYes;
  openDialog(html`<h2>${title}</h2><p class="muted">${text}</p><div class="dialog-actions" style="margin-top:24px">${btn("Cancel", "closeDialog", "", "soft")}${btn(label, "confirmYes", "", "")}</div>`);
}
actions.confirmYes = () => { const run = confirmed; closeDialogs(); if (run) run(); };
const dialogForm = (title, name, id, fields, label) => openDialog(html`<h2>${title}</h2><form class="form" data-form="${name}" data-id="${id}">${fields}<div class="dialog-actions">${btn("Cancel", "closeDialog", "", "soft")}<button type="submit" class="btn">${label}</button></div></form>`);
const field = (label, name, value = "", attrs = "required", type = "text") => html`<label class="field">${label}<input name="${name}" type="${type}" value="${value}" ${new Safe(attrs)}></label>`;
const area = (label, name, value = "", attrs = "required") => html`<label class="field">${label}<textarea name="${name}" ${new Safe(attrs)}>${value}</textarea></label>`;
const select = (label, name, options, value) => html`<label class="field">${label}<select name="${name}">${options.map((o) => { const [v, t] = Array.isArray(o) ? o : [o, o]; return html`<option value="${v}" ${new Safe(String(v) === String(value) ? "selected" : "")}>${t}</option>`; })}</select></label>`;

function formError(form, text) {
  let el = $(".form-error", form);
  if (!el) { el = document.createElement("p"); el.className = "form-error"; el.setAttribute("role", "alert"); form.prepend(el); }
  el.textContent = text;
  return false;
}

const NAV = {
  learner: [
    ["Overview", [["dashboard", "Overview"]]],
    ["Learn", [[LEARN_COURSES, "Courses"], ["lesson", "Lessons"], ["assessments", "Skill assessments"]]],
    ["Train", [["opportunities", "Internships and jobs"], ["internships", "Internships"], ["applications", "My applications"], ["agreement", "Training agreement"], ["logbook", "Logbook"]]],
    ["Work", [["jobs", "Jobs"]]],
    ["Grow", [["career-passport", "Career Passport"], ["certificate", "Certificates"], ["cv", "CV"], ["learner-profile", "Profile"]]]
  ],
  company: [["company", "Dashboard"], ["profile", "Company Profile"], ["posts", "Internships & Jobs"], ["applicants", "Applicants"], ["interviews", "Interviews"], ["challenges", "Challenges"], ["recruitment", "Recruitment"]],
  university: [["university", "University Portal"]],
  instructor: [["instructor-dashboard", "Overview"], ["instructor-courses", "My courses"], ["instructor-learners", "Learners"], ["instructor-profile", "Profile"]],
  admin: [["admin-dashboard", "Overview"], ["admin-users", "Users"], ["users", "Add or edit"], ["admin-approvals", "Approvals"], ["admin-verification", "Verification"], ["admin-moderation", "Moderation"], ["admin-questions", "Question banks"]]
};
const PUBLIC_NAV = [["index.html", "Home"], ["about.html", "About"], ["courses.html", "Courses"], ["opportunities.html", "Internships and jobs"], ["certificate.html", "Verify a certificate"]];
const PARENT = { "internship-details": "internships", "course-editor": "instructor-courses", "learn-courses": LEARN_COURSES, "learn-course": LEARN_COURSES, "learn-lesson": "lesson", "learn-assessments": "assessments", "learn-quiz": "assessments", "learn-result": "assessments", "learn-learner-profile": "learner-profile", "learn-verification": "learner-profile" };
const LOGO = '<svg class="mark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 928 1074" aria-hidden="true"><path d="M263,66c12.95,2.37,233.74,141.63,264.16,160.44c1.81,1.12,11.1,6.23,11.84,8.56c1.1,3.46,.02,10.2-.06,13.98c-.28,13.16-2.98,48.1-.54,58.81c.49,2.14,2.19,4.18,3.85,5.52c8.08,6.5,18.76,11.6,27.61,17.31c21.7,13.99,43.39,28.01,65.09,42.02C700.58,415,766.09,457.57,831.82,499.78c11.72,7.53,58.42,34.59,64.18,43.22c-25.61,18.78-55.41,34.19-82.64,50.71c-54.58,33.12-109.26,66.11-164.05,98.9C500.35,781.74,352.15,872.14,203.37,961.58C187.87,970.9,82.51,1037,75,1037c-.37-78.18-.53-156.36-.78-234.54c-.03-11.63-2.42-64.15,.38-71.44c2.24-5.85,148.2-88.92,166.57-99.85c5.68-3.39,12.63-4.97,17.96-8.74c1.81-1.27,3.15-3.51,3.85-5.59c3.89-11.57,.93-108.4,.89-128.26c-.23-140.86-.35-281.72-.87-422.58Z" fill="#173B57"/><path d="M330,784c-1.76-1.76-1.14-4.56-1.13-6.8c.47-148.32-.25-296.65,0-444.97c.01-2.69-.84-7.26,1.13-9.23c22.5,10.91,44.25,24.63,65.86,37.26c26.96,15.76,54.23,31.02,81.33,46.54c50.76,29.09,101.58,58.14,152.23,87.37c20.04,11.57,40.72,22.12,60.59,34.05c4.21,2.53,33.99,18.77,33.99,20.77c0,.67,0,1.34,0,2.01c-93.44,53.01-185.09,109.67-277.57,164.38C408.16,738.02,369.78,764.35,330,784Z" fill="#DFF3FC"/></svg>';

function accountArea(links, isCurrent) {
  const unread = db.notifications.filter((n) => n.userId === me.id && !n.read).length;
  return html`<div class="header-side added"><button type="button" class="round" data-pop="notes" aria-expanded="false" aria-label="Notifications, ${unread} unread">${icon("notifications")}${unread ? html`<span class="count">${unread}</span>` : ""}</button>
    <button type="button" class="user-btn" data-pop="user" aria-expanded="false">${avatar(me.name)}<span>${me.name}<small>${ROLE_NAME[me.role]}</small></span></button>
    <button type="button" class="round menu-btn" data-pop="menu" aria-expanded="false" aria-label="Menu">${icon("menu")}</button></div>${popups(links, isCurrent)}`;
}
const popups = (links, isCurrent) => html`<div class="pop added" id="pop-menu" hidden>${links.map(([h, t]) => html`<a href="${h}" ${currentPage(isCurrent(h))}>${t}</a>`)}${!me && html`<a href="login.html">Log in</a>`}</div>
  ${me && html`<div class="pop added" id="pop-user" hidden><a href="${PROFILE[me.role] || HOME[me.role]}">${icon("person")}${PROFILE[me.role] ? "Profile" : "Dashboard"}</a><button type="button" class="pop-btn" data-act="logout">${icon("logout")}Log out</button></div>
  <div class="pop added" id="pop-notes" hidden>${noteList()}</div>`}`;
const currentPage = (yes) => new Safe(yes ? 'aria-current="page"' : "");
const brand = (tagline) => html`<a class="logo" href="index.html">${new Safe(LOGO)}<span><b>GROWANCE</b>${tagline && html`<small>Learn · Train · Work · Grow</small>`}</span></a>`;

const credits = () => html`<div class="credits added"><span>HTML: <b>${OWNER}</b></span><span>CSS: <b>Lojain Mohamed</b></span><span>JavaScript: <b>Mohamed Gomaa</b></span></div>`;
function drawStaticHeader(header) {
  $$(".added", header).forEach((el) => el.remove());
  const logo = $("span.logo", header);
  if (logo) logo.outerHTML = toHtml(brand());
  else if (!$(".logo", header)) header.insertAdjacentHTML("afterbegin", toHtml(brand()));
  const links = $$("nav a", header).map((el) => [el.getAttribute("href"), el.textContent]);
  const active = $("nav a[aria-current]", header);
  header.insertAdjacentHTML("beforeend", toHtml(accountArea(links, (h) => active && h === active.getAttribute("href"))));
  header.insertAdjacentHTML("afterbegin", toHtml(credits()));
}
function drawHeader() {
  const header = $("#header");
  if (!header) return drawStaticHeader($("body > header"));
  const here = document.body.dataset.page, active = !me && ["internships", "jobs", "internship-details"].includes(here) ? "opportunities" : !me && here === "learn-course" ? "courses" : PARENT[here] || here;
  const file = FILE + ".html";
  const isCurrent = (h) => h === active + ".html" || h === file;
  const isPublicLook = !me || here === "home" || here === "about";
  let nav, sub = "", all;
  if (isPublicLook) {
    all = PUBLIC_NAV;
    nav = html`<nav class="nav public" aria-label="Main">${all.map(([h, t]) => html`<a href="${h}" ${currentPage(isCurrent(h))}>${t}</a>`)}</nav>`;
  } else if (me.role === "learner") {
    const group = NAV.learner.find(([, links]) => links.some(([p]) => p === active));
    all = NAV.learner.flatMap(([, links]) => links).map(([p, t]) => [p + ".html", t]);
    nav = html`<nav class="nav pills" aria-label="Main">${NAV.learner.map(([t, links]) => html`<a href="${links[0][0]}.html" ${currentPage(group && group[0] === t)}>${t}</a>`)}</nav>`;
    if (group && group[1].length > 1) sub = html`<nav class="subnav" aria-label="${group[0]}">${group[1].map(([p, t]) => html`<a href="${p}.html" ${currentPage(p === active)}>${t}</a>`)}</nav>`;
  } else {
    all = NAV[me.role].map(([p, t]) => [p + ".html", t]);
    nav = html`<nav class="nav pills" aria-label="Main">${all.map(([h, t]) => html`<a href="${h}" ${currentPage(isCurrent(h))}>${t}</a>`)}</nav>`;
  }
  const guest = html`<div class="header-side">${me ? html`<a class="btn" href="${HOME[me.role]}">My dashboard</a>` : html`<a class="btn soft hide-mobile" href="login.html">Log in</a><a class="btn" href="register.html">Start free</a>`}<button type="button" class="round menu-btn" data-pop="menu" aria-expanded="false" aria-label="Menu">${icon("menu")}</button></div>${popups(all, isCurrent)}`;
  show("#header", html`${credits()}<div class="inner">${brand(isPublicLook)}${nav}${isPublicLook ? guest : accountArea(all, isCurrent)}</div>${sub}`);
}
const noteList = () => {
  const list = db.notifications.filter((n) => n.userId === me.id).slice(0, 12);
  return list.length ? list.map((n) => html`<div class="note ${n.read ? "" : "new"}">${n.text}<div class="muted small">${fmtDate(n.date)}</div></div>`) : html`<div class="note muted">No notifications yet.</div>`;
};
function drawFooter() {
  if (!$("#footer")) document.body.insertAdjacentHTML("beforeend", '<footer class="site-footer" id="footer"></footer>');
  show("#footer", html`<div class="inner"><span><b>GROWANCE</b> · Learn · Train · Work · Grow</span></div>`);
}
actions.logout = () => { try { localStorage.removeItem(SESSION_KEY); } catch { return undefined; } go("index.html"); };

function render() {
  me = currentUser();
  const name = document.body.dataset.page, main = $("main");
  if (VIEWS[name] && !main.children.length) main.innerHTML = fixLinks(VIEWS[name]);
  if (pages[name]) pages[name]();
  drawHeader();
  $$("i[data-icon]").forEach((el) => { el.outerHTML = toHtml(icon(el.dataset.icon)); });
}
function drawTabIcon() {
  const link = document.createElement("link");
  link.rel = "icon";
  link.href = "data:image/svg+xml," + encodeURIComponent(LOGO);
  document.head.append(link);
}
const ROLE_OF = { dashboard: "learner", users: "admin", "learn-lesson": "learner", "learn-assessments": "learner", "learn-quiz": "learner", "learn-result": "learner", "learn-learner-profile": "learner", "learn-verification": "learner", university: "university" };
function prepareShell() {
  const body = document.body, main = $("main");
  if (OWNER === "Haneen Ashraf") {
    body.dataset.page = "learn-" + FILE;
    $("#navbar").className = "site-header";
    $("#navbar").id = "header";
    main.classList.add("page");
  }
  if (OWNER === "Youssef Anwar") {
    $("body > nav").outerHTML = '<header class="site-header" id="header"></header>';
    $("body > footer").className = "site-footer";
    $("body > footer").id = "footer";
    if (FILE !== "index") main.classList.add("page");
  }
  if (OWNER === "Youssef Mohamed") { body.classList.add("university"); body.dataset.page = "university"; }
  if (ROLE_OF[body.dataset.page]) body.dataset.role = ROLE_OF[body.dataset.page];
}
function start() {
  if (OWNER === "Youssef Anwar" && FILE === "opportunities") return go("opportunities.html");
  drawTabIcon();
  prepareShell();
  const role = document.body.dataset.role;
  if (role && !me) return go(loginUrl(FILE + ".html" + location.search));
  if (role && me.role !== role) return go(HOME[me.role]);
  drawFooter();
  render();
  if (location.hash && document.body.dataset.page !== "university") { const target = document.getElementById(location.hash.slice(1)); if (target) target.scrollIntoView(); }
}

document.addEventListener("click", (e) => {
  const popBtn = e.target.closest("[data-pop]");
  $$(".pop").forEach((p) => { if (!popBtn || p.id !== "pop-" + popBtn.dataset.pop) { if (!p.contains(e.target)) p.hidden = true; } });
  $$("[data-pop]").forEach((b) => { if (b !== popBtn) b.setAttribute("aria-expanded", "false"); });
  if (popBtn) {
    const pop = $("#pop-" + popBtn.dataset.pop);
    pop.hidden = !pop.hidden;
    popBtn.setAttribute("aria-expanded", String(!pop.hidden));
    if (popBtn.dataset.pop === "notes" && !pop.hidden) {
      db.notifications.forEach((n) => { if (n.userId === me.id) n.read = true; });
      save();
      const count = $(".count", popBtn); if (count) count.remove();
    }
    return;
  }
  const el = e.target.closest("[data-act]");
  if (el && actions[el.dataset.act]) actions[el.dataset.act](el.dataset.id, el);
});
document.addEventListener("keydown", (e) => { if (e.key !== "Escape") return; $$(".pop").forEach((p) => { p.hidden = true; }); $$("[data-pop]").forEach((b) => b.setAttribute("aria-expanded", "false")); });
document.addEventListener("submit", (e) => {
  const form = e.target.closest("[data-form]");
  if (!form) return;
  e.preventDefault();
  const data = {};
  new FormData(form).forEach((v, k) => { data[k] = typeof v === "string" ? v.trim() : v; });
  const old = $(".form-error", form); if (old) old.remove();
  const missing = $$("[required]", form).find((f) => f.type !== "radio" && f.type !== "checkbox" && !f.value.trim());
  if (missing) { missing.focus(); return formError(form, "Please fill in every required field."); }
  const wrong = $$("input", form).find((f) => ["email", "url"].includes(f.type) && !f.validity.valid);
  if (wrong) { wrong.focus(); return formError(form, wrong.type === "email" ? "Enter a valid email address." : "Enter a full link that starts with https://"); }
  forms[form.dataset.form](data, form);
});
document.addEventListener("input", (e) => { if (e.target.closest("[data-filter]")) render(); });
const filterValue = (name) => { const el = $(`[data-filter="${name}"]`); return el ? el.value.trim().toLowerCase() : ""; };
const matches = (text, search) => !search || text.toLowerCase().includes(search);

let tab = param("tab");
const tabs = (list) => {
  if (!list.some(([id]) => id === tab)) tab = list[0][0];
  return html`<div class="tabs" role="group">${list.map(([id, label]) => html`<button type="button" aria-pressed="${tab === id}" data-act="tab" data-id="${id}">${label}</button>`)}</div>`;
};
actions.tab = (id) => { tab = id; render(); };

const orgName = (list, id) => (byId(list, id) || { name: "-" }).name;
const latestScore = (userId, skill) => { const r = db.results.filter((x) => x.userId === userId && x.skill === skill); return r.length ? r[r.length - 1].score : 0; };
const firstScore = (userId, skill) => { const r = db.results.find((x) => x.userId === userId && x.skill === skill); return r ? r.score : 0; };
const matchScore = (userId, skills) => Math.round(skills.reduce((sum, s) => sum + latestScore(userId, s), 0) / (skills.length || 1));
const learnerSkills = (userId) => Object.keys(db.banks).filter((s) => db.results.some((r) => r.userId === userId && r.skill === s));
const certsOf = (userId) => db.certificates.filter((c) => c.userId === userId);
const hasTraining = (userId) => certsOf(userId).some((c) => c.type === "internship");
const logsOf = (agreementId) => db.logs.filter((l) => l.agreementId === agreementId).sort((a, b) => a.week - b.week);
const approvedHours = (agreementId) => logsOf(agreementId).filter((l) => l.status === "approved").reduce((s, l) => s + Number(l.hours), 0);
const agreementTitle = (g) => { const a = byId("applications", g.appId); const p = a && byId("posts", a.postId); return p ? p.title : "Internship"; };
const evaluationMark = (ev) => Math.round((Number(ev.technical) + Number(ev.quality) + Number(ev.teamwork) + Number(ev.commitment)) / 20 * 60);
const verificationOf = (u) => (u.verification && u.verification.status) || "none";

function readiness(user) {
  const skills = learnerSkills(user.id);
  const avg = skills.length ? skills.reduce((s, k) => s + latestScore(user.id, k), 0) / skills.length : 0;
  const courses = certsOf(user.id).filter((c) => c.type === "course").length;
  const profile = ["headline", "city", "major", "bio"].filter((k) => user[k]).length;
  const parts = [
    ["Complete profile", Math.round(profile / 4 * 15), 15],
    ["Verified academic ID", verificationOf(user) === "approved" ? 15 : 0, 15],
    ["Skill assessments", Math.round(avg / 100 * Math.min(1, skills.length / 2) * 25), 25],
    ["Course certificates", Math.min(20, courses * 10), 20],
    ["Verified training", hasTraining(user.id) ? 25 : 0, 25]
  ];
  return { parts, total: parts.reduce((s, p) => s + p[1], 0) };
}
function addActivity(hours) {
  me.activity = me.activity || {};
  me.activity[day(0)] = Math.round(((me.activity[day(0)] || 0) + hours) * 10) / 10;
}
function newCertificate(cert) {
  const letters = "23456789ABCDEFGHJKLMNPQRSTVWXYZ";
  let code;
  do { code = `GRW-${cert.type === "course" ? "C" : "T"}-` + Array.from({ length: 5 }, () => letters[Math.floor(Math.random() * letters.length)]).join(""); } while (db.certificates.some((c) => c.code === code));
  db.certificates.push({ code, date: day(0), ...cert });
  return code;
}
const gradeQuiz = (questions, answers) => Math.round(questions.filter((x, i) => answers[i] === x.a).length / questions.length * 100);
const accountStatus = () => me.role === "instructor" ? me.approval : byId(me.role === "company" ? "companies" : "universities", me.orgId).status;
const isApproved = () => accountStatus() === "approved";
const approvalNotice = () => isApproved() ? "" : accountStatus() === "rejected"
  ? html`<div class="notice">${icon("info")}<div><b>Your account was not approved.</b><p class="muted">Update your profile and save it to send the account for review again.</p></div></div>`
  : html`<div class="notice">${icon("schedule")}<div><b>Your account is waiting for approval.</b><p class="muted">You can complete your profile now. Publishing opens once the platform admin approves the account.</p></div></div>`;
function saveProfile() {
  if (accountStatus() !== "rejected") return done("Profile saved.");
  if (me.role === "instructor") me.approval = "pending"; else byId(me.role === "company" ? "companies" : "universities", me.orgId).status = "pending";
  notifyAdmins(me.name + " updated the profile and is waiting for approval.");
  done("Profile saved and sent for review.");
}
function needApproval() { if (isApproved()) return false; toast("This opens after the platform admin approves your account."); return true; }
const skillBadges = (skills) => html`<div class="row" style="gap:8px">${skills.map((s) => html`<span class="badge">${s}</span>`)}</div>`;

actions.report = (id, el) => me ? dialogForm("Report this content", "report", id, html`<input type="hidden" name="kind" value="${el.dataset.kind}">${area("What is wrong with it?", "reason")}`, "Send report") : go("login.html");
forms.report = (d, form) => { db.reports.unshift({ id: newId("p"), kind: d.kind, refId: form.dataset.id, reason: d.reason, userId: me.id, status: "open", date: day(0) }); notifyAdmins("New content report from " + me.name + "."); closeDialogs(); done("Report sent. The platform admin will review it."); };

const VIEWS = {
  "home": `
<section class="hero">
  <div class="container">
    <div>
      <span class="badge">For students, graduates and career changers</span>
      <h1>Turn curiosity into a career that keeps growing.</h1>
      <p class="lead">Growance connects your first lesson to your next role. Learn a skill, train inside a real company, and carry one verified Career Passport that proves it.</p>
      <div class="row">
        <a class="btn big" href="register.html"><i data-icon="rocket_launch"></i>Start learning free</a>
        <a class="btn soft" style="min-height:50px" href="#journey">See how it works</a>
      </div>
    </div>
    <div class="hero-art">
      <img src="../Youssef%20Anwar/assets/hero.jpg" width="1100" height="821" alt="A learner moves from studying at a desk, to meeting a mentor, to celebrating a new role">
    </div>
  </div>
</section>

<section class="section tint" id="journey">
  <div class="container">
    <div class="section-head">
      <h2>Four connected stages from first spark to career momentum.</h2>
      <p class="muted">Each stage opens the next one. Courses build the skills, training proves them, and the proof opens real jobs.</p>
    </div>
    <div class="stages">
      <a class="card lift stage " href="courses.html">
        <div class="between"><span class="tile "><i data-icon="menu_book"></i></span><span class="mono">Stage 01</span></div>
        <div><h3>Learn</h3><p>Short courses from approved instructors, with a skill test before and after to show what changed.</p></div>
        <span class="next">Browse courses <i data-icon="arrow_forward"></i></span>
      </a>
      <a class="card lift stage ice" href="internships.html">
        <div class="between"><span class="tile "><i data-icon="build_circle"></i></span><span class="mono">Stage 02</span></div>
        <div><h3>Train</h3><p>A real internship with a named mentor, a signed agreement and a weekly logbook.</p></div>
        <span class="next">Find an internship <i data-icon="arrow_forward"></i></span>
      </a>
      <a class="card lift stage " href="jobs.html">
        <div class="between"><span class="tile dark"><i data-icon="work"></i></span><span class="mono">Stage 03</span></div>
        <div><h3>Work</h3><p>Jobs reserved for people with verified training, so companies can hire with confidence.</p></div>
        <span class="next">See open jobs <i data-icon="arrow_forward"></i></span>
      </a>
      <a class="card lift stage navy" href="certificate.html">
        <div class="between"><span class="tile "><i data-icon="trending_up"></i></span><span class="mono">Stage 04</span></div>
        <div><h3>Grow</h3><p>A Career Passport with certificates, skills and mentor feedback in one shareable link.</p></div>
        <span class="next">Verify a certificate <i data-icon="arrow_forward"></i></span>
      </a>
    </div>
  </div>
</section>

<section class="section" id="passport">
  <div class="container passport-row">
    <div class="card navy passport">
      <div class="between"><span class="mono">Career Passport</span><span class="badge"><i data-icon="verified"></i>Verified</span></div>
      <div class="row" style="margin-top:22px"><span class="avatar">HA</span><div><b>Haneen Ashraf</b><p class="muted">JavaScript developer</p></div></div>
      <div class="score"><div><span class="muted small">Final training grade</span><b>93%</b></div><div><span class="muted small">Passport ID</span><b class="mono">GRW-2026-1017</b></div></div>
      <div class="row" style="gap:8px"><span class="badge">HTML</span><span class="badge">JavaScript</span></div>
      <p style="margin-top:18px"><a class="btn soft sm" href="career-passport.html?id=GRW-2026-1017">Open this sample</a></p>
    </div>
    <div>
      <h2 style="font-size:32px">Built for real progress</h2>
      <p class="muted" style="margin:8px 0 18px">Look at the courses and internships inside the demo.</p>
      <div id="featured-tabs"></div>
      <div class="grid-3" id="featured" style="margin-top:20px"></div>
    </div>
  </div>
</section>

<section class="section" style="padding-top:0">
  <div class="container">
    <h2 style="font-size:32px;margin-bottom:24px">Everyone in the journey has a place</h2>
    <div class="grid-3">
      <a class="card lift stack-sm" style="text-decoration:none" href="register.html?role=company"><span class="tile"><i data-icon="apartment"></i></span><h3>Companies</h3><p class="muted">Post internships and jobs, interview applicants and guide trainees with your own mentors.</p></a>
      <a class="card lift stack-sm" style="text-decoration:none" href="register.html?role=university"><span class="tile"><i data-icon="school"></i></span><h3>Universities</h3><p class="muted">Set training requirements, approve agreements, follow logbooks and publish final grades.</p></a>
      <a class="card lift stack-sm" style="text-decoration:none" href="register.html?role=instructor"><span class="tile"><i data-icon="co_present"></i></span><h3>Instructors</h3><p class="muted">Create free or paid courses with lessons and quizzes, and see how each learner is doing.</p></a>
    </div>
  </div>
</section>

<section class="container" style="margin-bottom:80px">
  <div class="cta">
    <div><h2>Ready to build your Career Passport?</h2><p>Create a free account and start with one lesson.</p></div>
    <a class="btn white big" href="register.html"><i data-icon="arrow_forward"></i>Create my account</a>
  </div>
</section>
`,
  "login": `
<div class="auth">
  <section class="card">
    <h1>Welcome back</h1>
    <p class="muted" style="margin:6px 0 24px">Log in to continue your journey.</p>
    <form class="form" data-form="login" novalidate>
      <label class="field">Email<input type="email" name="email" autocomplete="email" required></label>
      <div class="field">
        <label for="password">Password</label>
        <span class="password"><input type="password" id="password" name="password" autocomplete="current-password" required><button type="button" data-act="togglePassword" aria-label="Show password"><i data-icon="visibility"></i></button></span>
      </div>
      <div><a class="text-link" href="forgot.html">Forgot your password?</a></div>
      <button type="submit" class="btn big">Log in</button>
      <p class="muted">New here? <a class="text-link" href="register.html">Create an account</a></p>
    </form>
  </section>
  <section class="card ice">
    <h2>Team accounts</h2>
    <p style="margin-top:6px">Choose a name to open its pages.</p>
    <div class="demo-list" id="demo-accounts"></div>
  </section>
</div>
`,
  "register": `
<div class="auth single">
  <section class="card">
    <h1>Create your account</h1>
    <p class="muted" style="margin:6px 0 24px">Already registered? <a class="text-link" href="login.html">Log in</a></p>
    <form class="form" data-form="register" novalidate>
      <fieldset class="role-pick">
        <legend>I am joining as</legend>
        <label class="option"><input type="radio" name="role" value="learner" checked>Learner</label>
        <label class="option"><input type="radio" name="role" value="company">Company</label>
        <label class="option"><input type="radio" name="role" value="university">University</label>
        <label class="option"><input type="radio" name="role" value="instructor">Instructor</label>
      </fieldset>
      <p class="notice" id="approval-note" style="margin:0" hidden><span>The platform admin reviews this type of account before you can publish.</span></p>
      <label class="field">Full name<input type="text" name="name" autocomplete="name" required></label>
      <div id="org-fields" hidden><label class="field"><span id="org-label">Company name</span><input type="text" name="org" autocomplete="organization"></label></div>
      <div class="form-2" id="learner-fields">
        <label class="field">University<select name="uniId" id="uni-select"><option value="">I am not a student</option></select></label>
        <label class="field">Major or field<input type="text" name="major"></label>
      </div>
      <label class="field">Email<input type="email" name="email" autocomplete="email" required></label>
      <div class="form-2">
        <div class="field">
          <label for="password">Password</label>
          <span class="password"><input type="password" id="password" name="password" autocomplete="new-password" required><button type="button" data-act="togglePassword" aria-label="Show password"><i data-icon="visibility"></i></button></span>
        </div>
        <div class="field">
          <label for="confirm">Repeat password</label>
          <span class="password"><input type="password" id="confirm" name="confirm" autocomplete="new-password" required><button type="button" data-act="togglePassword" aria-label="Show password"><i data-icon="visibility"></i></button></span>
        </div>
      </div>
      <p class="muted small">This demo saves accounts in this browser only and does not encrypt them. Do not use a password you use elsewhere.</p>
      <button type="submit" class="btn big">Create account</button>
    </form>
  </section>
</div>
`,
  "forgot": `
<div class="auth single">
  <section class="card">
    <h1>Reset your password</h1>
    <div id="step-email">
      <p class="muted" style="margin:6px 0 24px">Enter the email of your account to get a reset code.</p>
      <form class="form" data-form="forgot" novalidate>
        <label class="field">Email<input type="email" name="email" autocomplete="email" required></label>
        <button type="submit" class="btn big">Get reset code</button>
      </form>
    </div>
    <div id="step-code" hidden>
      <p class="notice" style="margin:18px 0"><span>This demo does not send emails. Your code is <b class="mono" id="demo-code"></b></span></p>
      <form class="form" data-form="resetPassword" novalidate>
        <label class="field">Reset code<input type="text" name="code" inputmode="numeric" autocomplete="one-time-code" required></label>
        <div class="field">
          <label for="password">New password</label>
          <span class="password"><input type="password" id="password" name="password" autocomplete="new-password" required><button type="button" data-act="togglePassword" aria-label="Show password"><i data-icon="visibility"></i></button></span>
        </div>
        <div class="field">
          <label for="confirm">Repeat new password</label>
          <span class="password"><input type="password" id="confirm" name="confirm" autocomplete="new-password" required><button type="button" data-act="togglePassword" aria-label="Show password"><i data-icon="visibility"></i></button></span>
        </div>
        <button type="submit" class="btn big">Save new password</button>
      </form>
    </div>
    <div id="step-done" hidden><p style="margin:14px 0 22px">Your password is changed.</p><a class="btn" href="login.html">Log in</a></div>
    <p style="margin-top:20px"><a class="text-link" href="login.html">Back to log in</a></p>
  </section>
</div>
`,
  "courses": `
<div class="page-head">
  <div>
    <h1>Courses</h1>
    <p>Short, practical courses. Each one ends with a quiz and a verified certificate.</p>
  </div>
</div>
<div class="filters " id="filters">
  <input type="search" data-filter="search" placeholder="Search courses" aria-label="Search courses">
  <select data-filter="skill" aria-label="Skill">
    <option value="">All skills</option>
  </select>
  <select data-filter="price" aria-label="Price">
    <option value="">Any price</option>
    <option value="free">Free</option>
    <option value="paid">Paid</option>
  </select>
  <select data-filter="mine" aria-label="My courses">
    <option value="">All courses</option>
    <option value="1">My courses</option>
  </select>
</div>
<div class="grid-3" id="courses"></div>
`,
  "dashboard": `
<section class="welcome" id="welcome"></section>
<div class="split">
  <div class="stack">
    <section class="card" id="week"></section>
    <section>
      <div class="between" style="margin-bottom:16px"><h2>Courses for you</h2><a class="text-link" href="courses.html">All courses</a></div>
      <div class="grid-2" id="courses"></div>
    </section>
    <section class="card stack">
      <div class="between"><div><h2>Internship opportunities</h2><p class="muted">Sorted by your assessment scores</p></div><a class="text-link" href="internships.html">All internships</a></div>
      <div class="stack-sm" id="internships"></div>
    </section>
  </div>
  <aside class="stack">
    <section class="card navy passport top" id="passport"></section>
    <section class="card stack"><h2>Skill development</h2><div class="stack" id="skills"></div></section>
    <section class="card stack"><h2>Certificates</h2><div class="stack-sm" id="certs"></div></section>
  </aside>
</div>
`,
  "about": `
<div class="page-head">
  <div>
    <h1>About Growance</h1>
    <p>Growance connects learning, training and work in one verified journey.</p>
  </div>
</div>
<div class="grid-3">
  <section class="card stack-sm"><h2>What it does</h2><p>Learners study short courses, train inside real companies, and keep every result in one Career Passport.</p></section>
  <section class="card stack-sm"><h2>Who it is for</h2><p>Students, graduates and career changers, with the companies, universities and instructors who support them.</p></section>
  <section class="card stack-sm"><h2>Why it matters</h2><p>Companies hire with confidence, because the training behind each certificate is signed, logged and graded.</p></section>
</div>
`,
  "users": `
<div class="page-head">
  <div>
    <h1>User management</h1>
    <p>Add an account, or change the details of an existing one.</p>
  </div>
</div>
<div class="stack">
  <section class="card stack">
    <h2 id="user-title">Add an account</h2>
    <form class="form" id="user-form" data-form="saveUser" novalidate>
      <div class="form-2">
        <label class="field">Name<input type="text" name="name" required></label>
        <label class="field">Email<input type="email" name="email" required></label>
        <label class="field"><span id="password-label">Password</span><input type="password" id="password" name="password" autocomplete="new-password" required></label>
        <label class="field">Role<select id="user-role" name="role"><option value="learner">Learner</option><option value="company">Company</option><option value="university">University</option><option value="instructor">Instructor</option><option value="admin">Platform admin</option></select></label>
      </div>
      <div class="row"><button type="submit" class="btn" id="user-submit">Add account</button><button type="button" class="btn soft" id="user-cancel" data-act="cancelUser" hidden>Cancel</button></div>
    </form>
  </section>
  <input type="search" data-filter="search" placeholder="Search by name or email" aria-label="Search by name or email">
  <section class="card" id="rows"></section>
</div>
`,
  "uni-profile": `
<div class="page-head">
  <div>
    <h2>University Profile</h2>
    <p>Companies and learners see these details.</p>
  </div>
  <div id="status"></div>
</div>
<div id="notice"></div>
<div id="profile"></div>
`,
  "uni-requirements": `
<div class="page-head">
  <div>
    <h2>Training Requirements</h2>
    <p>New agreements use the required hours below. Agreements that already exist do not change.</p>
  </div>
  
</div>
<div id="notice"></div>
<div id="requirements"></div>
`,
  "uni-students": `
<div class="page-head">
  <div>
    <h2>Student Tracking</h2>
    <p>Every learner who joined with your university.</p>
  </div>
</div>
<div id="notice"></div>
<div class="filters two" id="filters">
  <input type="search" data-filter="search" placeholder="Search by name or major" aria-label="Search by name or major">
  <select data-filter="stage" aria-label="Stage">
    <option value="">All stages</option>
    <option value="not started">Not started</option>
    <option value="learner">Waiting for learner</option>
    <option value="university">Waiting for approval</option>
    <option value="active">In training</option>
    <option value="evaluated">Waiting for grade</option>
    <option value="completed">Completed</option>
  </select>
</div>
<section class="card" id="students"></section>
`,
  "uni-agreements": `
<div class="page-head">
  <div>
    <h2>Agreement Approval</h2>
    <p>Training starts after your approval.</p>
  </div>
</div>
<div id="notice"></div>
<div class="stack">
  <div class="stack" id="waiting"></div>
  <section class="card stack">
    <h2>Other agreements</h2>
    <div class="stack-sm" id="all"></div>
  </section>
</div>
`,
  "uni-logbook": `
<div class="page-head">
  <div>
    <h2>Logbook Monitoring</h2>
    <p>Read the weekly entries that mentors approved.</p>
  </div>
</div>
<div id="notice"></div>
<div class="stack" id="logbooks"></div>
`,
  "uni-reports": `
<div class="page-head">
  <div>
    <h2>Grades &amp; Reports</h2>
    <p>The company evaluation counts for 60 marks and the university for 40.</p>
  </div>
  <button class="btn soft" type="button" data-act="exportCsv"><i data-icon="download"></i>Download report (CSV)</button>
</div>
<div id="notice"></div>
<div class="stack">
  <div class="stack" id="ready"></div>
  <section class="card stack">
    <h2>Final grades</h2>
    <div class="stack-sm" id="graded"></div>
  </section>
</div>
`
};

pages.home = () => {
  show("#featured-tabs", tabs([["courses", "Featured courses"], ["internships", "Internships"]]));
  show("#featured", tab === "courses"
    ? db.courses.filter((c) => c.status === "published").slice(0, 3).map(courseCard)
    : db.posts.filter((p) => p.type === "internship" && p.status === "open").slice(0, 3).map(postCard));
};

const DEMO_ACCOUNTS = [["u1", "Learner", "opportunities.html"], ["u12", "Admin", "admin-dashboard.html"], ["u10", "Instructor", "instructor-dashboard.html"], ["u2", "Courses", LEARN_COURSES + ".html"], ["u5", "Company", "company.html"], ["u4", "Student", "dashboard.html"], ["u8", "University", "university.html"]];
pages.login = () => {
  if (me) return go(HOME[me.role]);
  show("#demo-accounts", DEMO_ACCOUNTS.map(([id, note]) => { const u = byId("users", id); return u && html`<button type="button" data-act="demoLogin" data-id="${id}">${avatar(u.name)}<span>${u.name}<small>${note}</small></span></button>`; }));
};
function logIn(user, target) {
  if (user.status === "suspended") return toast("This account is suspended. Contact the platform admin.");
  try { localStorage.setItem(SESSION_KEY, user.id); } catch { return toast("Your browser is blocking storage, so login cannot work here."); }
  save();
  const next = param("next");
  go(target || (next && /^[\w-]+\.html(\?[\w=&%:-]*)?$/.test(next) ? next : HOME[user.role]));
}
actions.demoLogin = (id) => logIn(byId("users", id), DEMO_ACCOUNTS.find((a) => a[0] === id)[2]);
forms.login = (d, form) => {
  const user = db.users.find((u) => u.email === d.email.toLowerCase() && u.pass === d.password);
  if (!user) return formError(form, "That email and password do not match an account.");
  if (user.status === "suspended") return formError(form, "This account is suspended. Contact the platform admin.");
  logIn(user);
};
actions.togglePassword = (id, el) => {
  const input = $("input", el.parentElement);
  input.type = input.type === "password" ? "text" : "password";
  el.setAttribute("aria-label", input.type === "password" ? "Show password" : "Hide password");
  el.innerHTML = toHtml(icon(input.type === "password" ? "visibility" : "visibility_off"));
};

pages.register = () => {
  if (me) return go(HOME[me.role]);
  const list = $("#uni-select");
  if (list.options.length < 2) db.universities.filter((u) => u.status === "approved").forEach((u) => list.add(new Option(u.name, u.id)));
  const wanted = param("role");
  if (wanted && !pages.register.ready) { const radio = $(`input[name="role"][value="${CSS.escape(wanted)}"]`); if (radio) radio.checked = true; }
  pages.register.ready = true;
  drawRoleFields();
};
function drawRoleFields() {
  const role = $('input[name="role"]:checked').value;
  $("#learner-fields").hidden = role !== "learner";
  $("#org-fields").hidden = role !== "company" && role !== "university";
  $("#org-label").textContent = role === "university" ? "University name" : "Company name";
  $("#approval-note").hidden = role === "learner";
}
document.addEventListener("change", (e) => { if (e.target.name === "role" && $("#org-fields")) drawRoleFields(); });
function createUser(d) {
  const user = { id: newId("u"), role: d.role, name: d.name, email: d.email, pass: d.password, status: "active", joined: day(0) };
  if (d.role === "learner") {
    let number; do { number = "GRW-2026-" + Math.floor(1000 + Math.random() * 9000); } while (db.users.some((u) => u.passport === number));
    Object.assign(user, { passport: number, uniId: d.uniId, major: d.major, headline: "", city: "", phone: "", bio: "", links: "", verification: null, activity: {} });
  }
  if (d.role === "instructor") Object.assign(user, { approval: "pending", headline: "", expertise: "", bio: "", links: "" });
  if (d.role === "company") { user.orgId = newId("c"); db.companies.push({ id: user.orgId, name: d.org, industry: "", city: "", size: "", website: "", about: "", status: "pending" }); }
  if (d.role === "university") { user.orgId = newId("n"); db.universities.push({ id: user.orgId, name: d.org, city: "", website: "", about: "", hours: 120, weeks: 4, logs: 4, rules: "", status: "pending" }); }
  db.users.push(user);
  return user;
}
forms.register = (d, form) => {
  const email = d.email.toLowerCase();
  if (db.users.some((u) => u.email === email)) return formError(form, "An account with this email already exists. Log in instead.");
  if (d.password.length < 8) return formError(form, "Use at least 8 characters for the password.");
  if (d.password !== d.confirm) return formError(form, "The two passwords are not the same.");
  if (["company", "university"].includes(d.role) && !d.org) return formError(form, "Enter the name of your organization.");
  const user = createUser({ ...d, email });
  if (d.role !== "learner") notifyAdmins(`${d.org || d.name} registered and is waiting for approval.`);
  notify(user.id, "Welcome to Growance. Start by completing your profile.");
  logIn(user);
};

pages.about = () => {};
pages.opportunities = () => {
  const open = (type) => db.posts.filter((p) => p.type === type && p.status === "open");
  const best = (list) => list.sort((a, b) => me && me.role === "learner" ? matchScore(me.id, b.skills) - matchScore(me.id, a.skills) : b.date.localeCompare(a.date)).slice(0, 3);
  const internships = open("internship"), jobs = open("job");
  show("#internship-count", `${internships.length} open now`);
  show("#job-count", `${jobs.length} open now`);
  show("#internships", internships.length ? best(internships).map(postCard) : empty("No internships are open right now."));
  show("#jobs", jobs.length ? best(jobs).map(postCard) : empty("No jobs are open right now."));
};
let editingUser = null;
pages.users = () => {
  const u = editingUser && byId("users", editingUser);
  show("#user-title", u ? "Edit " + u.name : "Add an account");
  $("#user-submit").textContent = u ? "Save changes" : "Add account";
  $("#user-cancel").hidden = !u;
  $("#user-role").disabled = Boolean(u);
  $("#password").required = !u;
  $("#password-label").textContent = u ? "New password (optional)" : "Password";
  const list = db.users.filter((x) => matches(x.name + " " + x.email, filterValue("search")));
  show("#rows", table(["Name", "Email", "Role", "Actions"], list.map((x) => [html`<b>${x.name}</b>`, x.email, ROLE_NAME[x.role], html`<div class="actions">${btn("Edit", "editUser", x.id, "sm soft")}${x.id !== me.id && btn("Delete", "deleteUser", x.id, "sm soft")}</div>`]), "No accounts match your search."));
};
actions.editUser = (id) => { const u = byId("users", id), form = $("#user-form"); editingUser = id; form.reset(); form.elements.namedItem("name").value = u.name; form.elements.namedItem("email").value = u.email; form.elements.namedItem("role").value = u.role; render(); form.elements.namedItem("name").focus(); };
actions.cancelUser = () => { editingUser = null; $("#user-form").reset(); render(); };
actions.deleteUser = (id) => {
  const u = byId("users", id), lists = ["enrollments", "results", "applications", "agreements", "certificates", "submissions", "reports"];
  const used = lists.some((k) => db[k].some((x) => x.userId === id)) || db.courses.some((c) => c.instructorId === id) || (u.orgId && [...db.posts, ...db.challenges].some((x) => x.companyId === u.orgId)) || (u.orgId && db.users.some((x) => x.uniId === u.orgId));
  if (used) return toast("This account has records on the platform. Suspend it from the Users page instead.");
  ask("Delete this account?", `${u.name} will be removed. This cannot be undone.`, "Delete account", () => {
    db.users = db.users.filter((x) => x.id !== id);
    if (u.orgId) { db.companies = db.companies.filter((x) => x.id !== u.orgId); db.universities = db.universities.filter((x) => x.id !== u.orgId); }
    if (editingUser === id) { editingUser = null; $("#user-form").reset(); }
    done("Account deleted.");
  });
};
forms.saveUser = (d, form) => {
  const email = d.email.toLowerCase();
  if (db.users.some((x) => x.email === email && x.id !== editingUser)) return formError(form, "An account with this email already exists.");
  if ((d.password || !editingUser) && d.password.length < 8) return formError(form, "Use at least 8 characters for the password.");
  const old = editingUser && byId("users", editingUser);
  if (old) { old.name = d.name; old.email = email; if (d.password) old.pass = d.password; }
  else {
    const u = createUser({ ...d, email, org: d.name, uniId: "", major: "" });
    if (u.role === "instructor") u.approval = "approved";
    if (u.orgId) byId(u.role === "company" ? "companies" : "universities", u.orgId).status = "approved";
  }
  editingUser = null;
  form.reset();
  done(old ? "Account saved." : "Account added.");
};

let resetUser = null, resetCode = "";
forms.forgot = (d, form) => {
  resetUser = db.users.find((u) => u.email === d.email.toLowerCase());
  if (!resetUser) return formError(form, "No account uses this email in the demo.");
  resetCode = String(Math.floor(100000 + Math.random() * 900000));
  $("#demo-code").textContent = resetCode;
  $("#step-email").hidden = true;
  $("#step-code").hidden = false;
  $("#step-code input").focus();
};
forms.resetPassword = (d, form) => {
  if (d.code !== resetCode) return formError(form, "That code is not correct.");
  if (d.password.length < 8) return formError(form, "Use at least 8 characters for the password.");
  if (d.password !== d.confirm) return formError(form, "The two passwords are not the same.");
  resetUser.pass = d.password;
  save();
  $("#step-code").hidden = true;
  $("#step-done").hidden = false;
};

const pendingOrgs = () => [
  ...db.companies.filter((c) => c.status === "pending").map((c) => ({ id: c.id, list: "companies", type: "Company", name: c.name, info: [c.industry, c.city].filter(Boolean).join(", "), text: c.about })),
  ...db.universities.filter((c) => c.status === "pending").map((c) => ({ id: c.id, list: "universities", type: "University", name: c.name, info: c.city, text: c.about })),
  ...db.users.filter((u) => u.role === "instructor" && u.approval === "pending").map((u) => ({ id: u.id, list: "users", type: "Instructor", name: u.name, info: u.expertise, text: u.bio }))
];
const pendingCourses = () => db.courses.filter((c) => c.status === "pending");
const pendingIds = () => db.users.filter((u) => u.role === "learner" && verificationOf(u) === "pending");
const openReports = () => db.reports.filter((r) => r.status === "open");
pages["admin-dashboard"] = () => {
  show("#stats", stats([[db.users.length, "Accounts", "admin-users.html"], [pendingOrgs().length + pendingCourses().length, "Waiting for approval", "admin-approvals.html"], [pendingIds().length, "Academic IDs to check", "admin-verification.html"], [openReports().length, "Open reports", "admin-moderation.html"]]));
  const roles = Object.keys(ROLE_NAME).map((r) => [ROLE_NAME[r], db.users.filter((u) => u.role === r).length]);
  show("#role-chart", roles.map(([label, n]) => bar(label, n / db.users.length * 100, String(n))));
  const flow = [["Applications sent", db.applications.length], ["Applicants accepted", db.applications.filter((a) => a.status === "accepted").length], ["Trainings approved", db.agreements.filter((g) => g.approvedUni || ["active", "evaluated", "completed"].includes(g.status)).length], ["Trainings completed", db.agreements.filter((g) => g.status === "completed").length]];
  show("#flow-chart", flow.map(([label, n]) => bar(label, n / Math.max(1, flow[0][1]) * 100, String(n))));
  show("#recent", db.users.slice().sort((a, b) => b.joined.localeCompare(a.joined)).slice(0, 5).map((u) => html`<div class="item">${avatar(u.name)}<div class="grow"><b>${u.name}</b><div class="muted small">${ROLE_NAME[u.role]}, joined ${fmtDate(u.joined)}</div></div></div>`));
};

pages["admin-users"] = () => {
  const list = db.users.filter((u) => matches(u.name + " " + u.email, filterValue("search")) && (!filterValue("role") || u.role === filterValue("role")) && (!filterValue("status") || u.status === filterValue("status")));
  show("#users", table(["Name", "Role", "Joined", "Status", "Actions"], list.map((u) => [
    html`<div class="person">${avatar(u.name)}<div><b>${u.name}</b><div class="muted small">${u.email}</div></div></div>`,
    ROLE_NAME[u.role], fmtDate(u.joined), badge(u.status),
    html`<div class="actions">${u.role === "admin" ? html`<span class="muted small">Protected</span>` : btn(u.status === "active" ? "Suspend" : "Activate", "toggleUser", u.id, "sm soft")}</div>`
  ]), "No accounts match these filters."));
};
actions.toggleUser = (id) => {
  const u = byId("users", id);
  const change = () => { u.status = u.status === "active" ? "suspended" : "active"; done(`${u.name} is now ${u.status}.`); };
  u.status === "active" ? ask("Suspend this account?", `${u.name} will not be able to log in until you activate the account again.`, "Suspend", change) : change();
};

pages["admin-approvals"] = () => {
  const orgs = pendingOrgs(), courses = pendingCourses();
  show("#tabs", tabs([["orgs", `Accounts (${orgs.length})`], ["courses", `Courses (${courses.length})`]]));
  show("#list", tab === "orgs"
    ? orgs.length ? orgs.map((o) => html`<div class="item"><span class="tile">${icon(o.type === "Company" ? "apartment" : o.type === "University" ? "school" : "co_present")}</span><div class="grow"><b>${o.name}</b> <span class="badge">${o.type}</span><p class="muted">${o.info || "No details added yet"}</p><p>${o.text}</p></div><div class="actions"><button type="button" class="btn sm soft" data-act="rejectOrg" data-id="${o.id}" data-list="${o.list}">Reject</button><button type="button" class="btn sm" data-act="approveOrg" data-id="${o.id}" data-list="${o.list}">Approve</button></div></div>`) : empty("No accounts are waiting for approval.")
    : courses.length ? courses.map((c) => html`<div class="item"><span class="tile">${icon("menu_book")}</span><div class="grow"><b>${c.title}</b><p class="muted">${orgName("users", c.instructorId)}, ${c.skill}, ${c.lessons.length} lessons, ${c.quiz.length} quiz questions</p><p>${c.desc}</p></div><div class="actions">${linkBtn("Preview", "course.html?id=" + c.id, "sm soft")}${btn("Return", "returnCourse", c.id, "sm soft")}${btn("Publish", "publishCourse", c.id)}</div></div>`) : empty("No courses are waiting for approval."));
};
function decideOrg(id, list, status) {
  const o = byId(list, id);
  if (list === "users") { o.approval = status; notify(id, `Your instructor account was ${status}.`); } else { o.status = status; notifyOrg(id, `${o.name} was ${status} by the platform admin.`); }
  done(`${o.name} was ${status}.`);
}
actions.approveOrg = (id, el) => decideOrg(id, el.dataset.list, "approved");
actions.rejectOrg = (id, el) => { const list = el.dataset.list; ask("Reject this account?", "The owner will be told and will not be able to publish.", "Reject", () => decideOrg(id, list, "rejected")); };
actions.publishCourse = (id) => { const c = byId("courses", id); c.status = "published"; c.note = ""; notify(c.instructorId, `"${c.title}" is approved and published.`); done("Course published."); };
actions.returnCourse = (id) => dialogForm("Return the course to the instructor", "returnCourse", id, area("What should change?", "note"), "Return course");
forms.returnCourse = (d, form) => { const c = byId("courses", form.dataset.id); c.status = "draft"; c.note = d.note; notify(c.instructorId, `"${c.title}" needs changes: ${d.note}`); closeDialogs(); done("Course returned to the instructor."); };

pages["admin-verification"] = () => {
  const waiting = pendingIds();
  show("#waiting", waiting.length ? waiting.map((u) => html`<div class="item">${avatar(u.name)}<div class="grow"><b>${u.name}</b><p class="muted">${orgName("universities", u.uniId)}, ${u.major}</p><p>Academic number <span class="mono">${u.verification.number}</span>, file: ${u.verification.file || "none"}</p></div><div class="actions">${btn("Reject", "rejectId", u.id, "sm soft")}${btn("Verify", "approveId", u.id)}</div></div>`) : empty("No academic IDs are waiting."));
  show("#history", table(["Learner", "University", "Number", "Status"], db.users.filter((u) => u.verification && u.verification.status !== "pending").map((u) => [u.name, orgName("universities", u.uniId), html`<span class="mono">${u.verification.number}</span>`, badge(u.verification.status)])));
};
actions.approveId = (id) => { const u = byId("users", id); u.verification.status = "approved"; notify(id, "Your academic ID is verified."); done(`${u.name} is verified.`); };
actions.rejectId = (id) => { const u = byId("users", id); u.verification.status = "rejected"; notify(id, "Your academic ID was not accepted. Check the number and send it again."); done("The learner was asked to send it again."); };

pages["admin-moderation"] = () => {
  const item = (r) => r.kind === "course" ? byId("courses", r.refId) : byId("posts", r.refId);
  show("#open", openReports().length ? openReports().map((r) => { const it = item(r); return html`<div class="item"><span class="tile">${icon("flag")}</span><div class="grow"><b>${it ? it.title : "Deleted item"}</b> <span class="badge">${r.kind}</span><p>${r.reason}</p><p class="muted small">Reported by ${orgName("users", r.userId)} on ${fmtDate(r.date)}</p></div><div class="actions">${btn("Dismiss", "dismissReport", r.id, "sm soft")}${btn("Remove content", "removeContent", r.id)}</div></div>`; }) : empty("No open reports."));
  show("#closed", table(["Content", "Reason", "Result", "Actions"], db.reports.filter((r) => r.status !== "open").map((r) => { const it = item(r); return [it ? it.title : "Deleted item", r.reason, badge(r.status), html`<div class="actions">${r.status === "removed" && it && it.status === "removed" && btn("Restore", "restoreContent", r.id, "sm soft")}</div>`]; }), "No decisions yet."));
};
const reported = (r) => byId(r.kind === "course" ? "courses" : "posts", r.refId);
actions.dismissReport = (id) => { byId("reports", id).status = "dismissed"; done("Report dismissed."); };
actions.removeContent = (id) => ask("Remove this content?", "It will be hidden from everyone. You can restore it later from this page.", "Remove", () => { const r = byId("reports", id), it = reported(r); r.status = "removed"; if (it) { it.status = "removed"; r.kind === "course" ? notify(it.instructorId, `"${it.title}" was removed by the platform admin.`) : notifyOrg(it.companyId, `"${it.title}" was removed by the platform admin.`); } done("Content removed."); });
actions.restoreContent = (id) => { const r = byId("reports", id); reported(r).status = r.kind === "course" ? "published" : "open"; r.status = "dismissed"; done("Content restored."); };

pages["admin-questions"] = () => {
  const skills = Object.keys(db.banks);
  show("#tabs", tabs(skills.map((s) => [s, `${s} (${db.banks[s].length})`])));
  show("#questions", db.banks[tab].length ? db.banks[tab].map((x, i) => html`<div class="item"><div class="grow"><b>${i + 1}. ${x.q}</b><div class="row" style="gap:8px;margin-top:8px">${x.o.map((o, j) => html`<span class="badge ${j === x.a ? "solid" : ""}">${j === x.a && icon("check")}${o}</span>`)}</div></div><div class="actions">${btn("Delete", "deleteBank", i, "sm soft")}</div></div>`) : empty("This bank has no questions yet."));
};
const questionFields = () => html`${field("Question", "q")}<div class="form-2">${[0, 1, 2, 3].map((i) => field("Answer " + (i + 1), "o" + i))}</div>${select("Correct answer", "a", [0, 1, 2, 3].map((i) => [i, "Answer " + (i + 1)]), 0)}`;
const readQuestion = (d) => ({ q: d.q, o: [d.o0, d.o1, d.o2, d.o3], a: Number(d.a) });
actions.addBank = () => dialogForm("Add a question to " + tab, "addBank", "", questionFields(), "Add question");
forms.addBank = (d) => { db.banks[tab].push(readQuestion(d)); closeDialogs(); done("Question added."); };
actions.deleteBank = (i) => ask("Delete this question?", "Learners will no longer see it in the assessment.", "Delete", () => { db.banks[tab].splice(Number(i), 1); done("Question deleted."); });
actions.addSkill = () => dialogForm("Add a skill", "addSkill", "", field("Skill name", "name", "", 'required maxlength="30"'), "Add skill");
forms.addSkill = (d, form) => { if (Object.keys(db.banks).some((s) => s.toLowerCase() === d.name.toLowerCase())) return formError(form, "This skill already exists."); db.banks[d.name] = []; tab = d.name; closeDialogs(); done("Skill added. Now add its questions."); };

const enrollment = (courseId, userId = me && me.id) => db.enrollments.find((e) => e.courseId === courseId && e.userId === userId);
const progress = (e) => { const c = byId("courses", e.courseId); const steps = c.lessons.length + 1; return Math.round((e.done.length + (e.score >= 60 ? 1 : 0)) / steps * 100); };
const COVERS = { HTML: "course-html", CSS: "course-css", JavaScript: "course-js" };
const cover = (c) => html`<div class="cover">${COVERS[c.skill] ? html`<img src="../Lojain%20Mohamed/images/${COVERS[c.skill]}.webp" alt="">` : icon(c.icon || "menu_book")}</div>`;
const price = (c) => c.price ? money(c.price) : "Free";
function courseCard(c) {
  const e = me && me.role === "learner" && enrollment(c.id);
  return html`<a class="card lift course-card" href="course.html?id=${c.id}">${cover(c)}<div class="between"><span class="badge">${c.skill}</span><b class="small">${price(c)}</b></div><h2>${c.title}</h2><p class="muted">${c.desc}</p><div class="foot">${e ? bar(progress(e) === 100 ? "Completed" : "In progress", progress(e)) : html`<span class="muted small">${c.level}, ${c.lessons.length} lessons</span>`}</div></a>`;
}

function nextStep(u) {
  const g = db.agreements.filter((x) => x.userId === u.id).slice(-1)[0];
  const e = db.enrollments.find((x) => x.userId === u.id && progress(x) < 100);
  if (g && g.status === "learner") return ["Your training agreement is ready to sign.", "Review agreement", "agreement.html"];
  if (g && g.status === "active") return [`${approvedHours(g.id)} of ${g.hours} training hours approved at ${orgName("companies", g.companyId)}.`, "Open logbook", "logbook.html"];
  if (e) return [`You are ${progress(e)}% through ${byId("courses", e.courseId).title}.`, "Resume course", resumeLink(e)];
  if (hasTraining(u.id)) return ["Your training is verified, so jobs are open to you.", "Explore jobs", "jobs.html"];
  return ["Your next step starts with one lesson.", "Browse courses", "courses.html"];
}
const resumeLink = (e) => { const c = byId("courses", e.courseId); const next = c.lessons.findIndex((_, i) => !e.done.includes(i)); return next === -1 ? `quiz.html?test=course:${c.id}` : `lesson.html?id=${c.id}&n=${next}`; };
function journeyStages(u) {
  const certs = certsOf(u.id);
  return [["Learn", "menu_book", certs.some((c) => c.type === "course")], ["Train", "build_circle", hasTraining(u.id)], ["Work", "work", db.applications.some((a) => a.userId === u.id && a.status === "accepted" && (byId("posts", a.postId) || {}).type === "job")], ["Grow", "trending_up", readiness(u).total >= 90]];
}
pages.dashboard = () => {
  const [text, label, href] = nextStep(me);
  const hour = new Date().getHours();
  const hi = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
  const active = me.activity || {};
  let streak = 0; for (let i = active[day(0)] ? 0 : -1; active[day(i)]; i--) streak++;
  const stages = journeyStages(me), now = stages.findIndex((s) => !s[2]);
  show("#welcome", html`<div><div class="row">${streak > 0 && html`<span class="badge solid">${icon("local_fire_department")}${streak}-day streak</span>`}<span class="badge wait">${now === -1 ? "Every stage completed" : `Stage 0${now + 1}: ${stages[now][0]}`}</span></div><h1>${hi}, ${me.name.split(" ")[0]}. ${text}</h1><a class="btn big" href="${href}">${icon("play_arrow")}${label}</a></div>
    <div class="card"><div class="between"><b>Your journey</b><span class="mono">${stages.filter((s) => s[2]).length} of 4 stages</span></div><div class="journey">${stages.map(([t, ic, ok], i) => html`<div class="${ok ? "done" : i === now ? "now" : ""}">${icon(ok ? "check_circle" : ic)}${t}</div>`)}</div></div>`);
  const week = [-6, -5, -4, -3, -2, -1, 0].map((o) => [day(o), active[day(o)] || 0]);
  const top = Math.max(...week.map((w) => w[1]), 1), total = week.reduce((s, w) => s + w[1], 0);
  show("#week", html`<div class="between"><div><h2>Learning progress</h2><p class="muted">Study hours in the last 7 days</p></div><h2>${total} hrs</h2></div><div class="week">${week.map(([d, h]) => html`<div class="${h === top && h ? "max" : ""}"><b>${h || ""}</b><i style="height:${h / top * 118}px"></i>${new Date(d + "T12:00:00").toLocaleDateString("en-GB", { weekday: "short" })}</div>`)}</div>`);
  const mine = db.enrollments.filter((e) => e.userId === me.id).map((e) => byId("courses", e.courseId));
  const suggested = db.courses.filter((c) => c.status === "published" && !mine.includes(c));
  show("#courses", mine.filter((c) => progress(enrollment(c.id)) < 100).concat(suggested).slice(0, 2).map(courseCard));
  const posts = db.posts.filter((p) => p.type === "internship" && p.status === "open" && !db.applications.some((a) => a.postId === p.id && a.userId === me.id)).sort((a, b) => matchScore(me.id, b.skills) - matchScore(me.id, a.skills)).slice(0, 2);
  show("#internships", posts.length ? posts.map(postRow) : empty("You have applied to every open internship."));
  const r = readiness(me);
  show("#passport", html`<div class="between"><span class="mono">Career Passport</span>${icon("verified")}</div><p class="big-number">${r.total} / 100</p><p class="muted">Career readiness</p><div class="score"><span class="mono">${me.passport}</span></div><a class="btn soft sm" href="career-passport.html">Open passport</a>`);
  const skills = learnerSkills(me.id);
  show("#skills", skills.length ? skills.map((s) => bar(s, latestScore(me.id, s))) : empty("Take an assessment to see your skills here.", html`<br>${linkBtn("Start one", "assessments.html")}`));
  const certs = certsOf(me.id);
  show("#certs", certs.length ? certs.map(certRow) : empty("Finish a course to earn your first certificate."));
};
const certRow = (c) => html`<a class="item" style="text-decoration:none" href="certificate.html?code=${c.code}"><span class="tile dark">${icon("workspace_premium")}</span><span class="grow"><b>${c.title}</b><br><span class="muted small">${c.type === "course" ? "Course certificate" : "Training at " + c.org}, ${fmtDate(c.date)}</span></span></a>`;

pages.courses = () => {
  const box = $('[data-filter="skill"]');
  if (box.options.length < 2) Object.keys(db.banks).forEach((s) => box.add(new Option(s, s)));
  const list = db.courses.filter((c) => c.status === "published" && matches(c.title + " " + c.desc, filterValue("search")) && (!filterValue("skill") || c.skill.toLowerCase() === filterValue("skill")) && (!filterValue("price") || (filterValue("price") === "free") === !c.price) && (!filterValue("mine") || (me && enrollment(c.id))));
  const learner = me && me.role === "learner";
  $('[data-filter="mine"]').hidden = !learner;
  $("#filters").classList.toggle("three", !learner);
  show("#courses", list.length ? list.map(courseCard) : empty("No courses match these filters."));
};
const canSeeCourse = (c) => c && (c.status === "published" || (me && (me.role === "admin" || me.id === c.instructorId || enrollment(c.id))));
actions.enroll = (id) => {
  if (!me) return go(loginUrl("course.html?id=" + id));
  const c = byId("courses", id);
  const join = () => { db.enrollments.push({ id: newId("e"), userId: me.id, courseId: id, done: [], score: null, date: day(0) }); notify(c.instructorId, `${me.name} enrolled in "${c.title}".`); done("You are enrolled. Start the first lesson."); };
  c.price ? ask("Confirm your enrollment", `${c.title} costs ${money(c.price)}. This is a demo, so no card is needed and nothing is charged.`, "Confirm demo payment", join) : join();
};
pages["learn-course"] = () => {
  const c = byId("courses", param("id"));
  if (!canSeeCourse(c)) return show("#details", empty("This course is not available.", linkBtn("Browse courses", "courses.html")));
  document.title = c.title + " - Growance";
  const e = me && me.role === "learner" && enrollment(c.id);
  const teacher = byId("users", c.instructorId);
  show("#details", html`<div class="split"><div class="stack"><div><div class="row"><span class="badge">${c.skill}</span><span class="badge wait">${c.level}</span>${c.status !== "published" && badge(c.status)}</div><h1 style="margin:14px 0 10px">${c.title}</h1><p class="muted" style="font-size:17px">${c.desc}</p></div>
    <section class="card stack"><h2>What you will study</h2>${c.lessons.length ? c.lessons.map((l, i) => html`<div class="item"><span class="tile">${icon(e && e.done.includes(i) ? "check" : "menu_book")}</span><div class="grow"><b>${l.t}</b><div class="muted small">Lesson ${i + 1}</div></div></div>`) : empty("No lessons yet.")}<div class="item"><span class="tile dark">${icon("quiz")}</span><div class="grow"><b>Final quiz</b><div class="muted small">${c.quiz.length} questions, 60% to pass and earn the certificate</div></div></div></section></div>
    <aside class="stack"><section class="card stack">${cover(c)}<h2>${price(c)}</h2>${e ? html`${bar("Your progress", progress(e))}<a class="btn" href="${progress(e) === 100 ? "certificate.html" : resumeLink(e)}">${progress(e) === 100 ? "See my certificate" : "Continue"}</a>` : !me || me.role === "learner" ? c.status === "published" && btn(c.price ? "Buy and enroll" : "Enroll for free", "enroll", c.id, "") : html`<p class="muted">Log in as a learner to enroll.</p>`}</section>
    <section class="card stack-sm"><h2>Instructor</h2><div class="row">${avatar(teacher.name)}<div><b>${teacher.name}</b><div class="muted small">${teacher.headline}</div></div></div><p class="muted">${teacher.bio}</p></section>
    <button type="button" class="text-link" data-act="report" data-id="${c.id}" data-kind="course">Report this course</button></aside></div>`);
};
pages["learn-courses"] = () => {
  const text = $("#search").value.trim().toLowerCase(), field = $("#field").value, level = $("#level").value;
  const list = db.courses.filter((c) => c.status === "published" && matches(c.title + " " + c.desc, text) && (!field || field === "Programming") && (!level || c.level === level));
  show("#list", list.length ? list.map(courseCard) : empty("No courses match these filters."));
};
document.addEventListener("input", (e) => { if (document.body.dataset.page === "learn-courses" && e.target.closest(".filters")) render(); });

pages["learn-lesson"] = () => {
  const current = db.enrollments.filter((x) => x.userId === me.id).find((x) => progress(x) < 100);
  const c = byId("courses", param("id") || (current && current.courseId)), e = c && enrollment(c.id);
  if (!e || !c.lessons.length) {
    $(".lesson-layout").innerHTML = toHtml(empty(e ? "The instructor is updating this course. Come back soon." : "Enroll in a course to open its lessons.", html`<br><a class="btn sm" href="${LEARN_COURSES}.html">Browse courses</a>`));
    return;
  }
  const first = Math.max(0, c.lessons.findIndex((_, i) => !e.done.includes(i)));
  const n = Math.min(c.lessons.length - 1, Math.max(0, param("n") === null ? first : Number(param("n")) || 0)), last = n === c.lessons.length - 1;
  const link = (i) => `lesson.html?id=${c.id}&n=${i}`;
  $("#back").href = "course.html?id=" + c.id;
  $("#courseName").textContent = `${c.title}, lesson ${n + 1} of ${c.lessons.length}`;
  $("#lessonName").textContent = c.lessons[n].t;
  $("#text").textContent = c.lessons[n].b;
  show("#lessonList", html`${c.lessons.map((l, i) => html`<li><a href="${link(i)}" ${currentPage(i === n)}>${icon(e.done.includes(i) ? "check_circle" : "menu_book")}${l.t}</a></li>`)}<li><a href="quiz.html?test=course:${c.id}">${icon(e.score >= 60 ? "check_circle" : "quiz")}Final quiz</a></li>`);
  $("#prev").hidden = n === 0;
  $("#prev").href = link(n - 1);
  $("#next").href = last ? "quiz.html?test=course:" + c.id : link(n + 1);
  $("#next").textContent = last ? "Finish and open the quiz" : "Next";
  Object.assign($("#next").dataset, { act: "finishLesson", id: `${c.id}:${n}` });
};
actions.finishLesson = (id) => {
  const [courseId, n] = id.split(":"), e = enrollment(courseId);
  if (!e.done.includes(Number(n))) { e.done.push(Number(n)); addActivity(0.5); save(); }
};

const testCard = (title, text, link, label, style = "", extra = "") => html`<article class="card stack"><div class="between"><h3>${title}</h3>${extra}</div><div class="stack-sm">${text}</div><div>${linkBtn(label, link, style)}</div></article>`;
pages["learn-assessments"] = () => {
  show("#skillTests", Object.keys(db.banks).filter((s) => db.banks[s].length).map((s) => {
    const tries = db.results.filter((r) => r.userId === me.id && r.skill === s), first = firstScore(me.id, s), last = latestScore(me.id, s);
    const text = tries.length ? html`${bar("Before", first)}${tries.length > 1 && bar("After", last)}` : html`<p class="muted">${db.banks[s].length} questions. Your first score becomes the "before" result.</p>`;
    return testCard(s + " skills", text, "quiz.html?test=skill:" + encodeURIComponent(s), tries.length ? "Take it again" : "Start assessment", tries.length ? "soft" : "", last >= 60 && html`<span class="badge solid">${icon("verified")}Verified</span>`);
  }));
  const mine = db.enrollments.filter((e) => e.userId === me.id);
  show("#courseTests", mine.length ? mine.map((e) => {
    const c = byId("courses", e.courseId), ready = c.lessons.length && c.lessons.every((_, i) => e.done.includes(i)), passed = e.score >= 60;
    return testCard(c.title + " final quiz", bar("Course progress", progress(e)), passed ? "certificate.html" : resumeLink(e), passed ? "See my certificate" : ready ? "Start quiz" : "Finish the lessons first", passed || !ready ? "soft" : "");
  }) : empty("Enroll in a course to see its final quiz here."));
};

function currentTest() {
  const [kind, ...rest] = (param("test") || "").split(":"), id = rest.join(":");
  if (kind === "skill" && db.banks[id] && db.banks[id].length) return { kind, id, name: id + " skills", questions: db.banks[id], course: db.courses.find((c) => c.skill === id && c.status === "published") };
  const c = kind === "course" && byId("courses", id), e = c && enrollment(id);
  return e && c.quiz.length && c.lessons.every((_, i) => e.done.includes(i)) ? { kind, id, name: c.title + " final quiz", questions: c.quiz, course: c } : null;
}
let questionIndex = 0;
const answers = [];
pages["learn-quiz"] = () => {
  const test = currentTest();
  if (!test) { $("#quizForm").innerHTML = toHtml(empty("Finish all the lessons to open this quiz.", html`<br>${linkBtn("Go to assessments", "assessments.html")}`)); return; }
  if (test.kind === "course" && enrollment(test.id).score >= 60) return go("result.html?test=" + param("test"));
  const x = test.questions[questionIndex], last = questionIndex === test.questions.length - 1;
  $("#title").textContent = test.name;
  $("#counter").textContent = `Question ${questionIndex + 1} of ${test.questions.length}`;
  $("#question").textContent = x.q;
  show("#options", x.o.map((o, i) => html`<label class="option"><input type="radio" name="answer" value="${i}" ${new Safe(answers[questionIndex] === i ? "checked" : "")}>${o}</label>`));
  $("#quizForm").dataset.form = "quiz";
  $("#prevBtn").dataset.act = "quizPrev";
  $("#nextBtn").dataset.act = "quizNext";
  $("#prevBtn").hidden = questionIndex === 0;
  $("#nextBtn").hidden = last;
  $("#submitBtn").hidden = !last;
  $("#message").textContent = "";
};
function keepAnswer() {
  const picked = $("#options input:checked");
  if (picked) answers[questionIndex] = Number(picked.value);
  return Boolean(picked);
}
actions.quizPrev = () => { keepAnswer(); questionIndex--; render(); };
actions.quizNext = () => { if (!keepAnswer()) { $("#message").textContent = "Choose an answer first."; return; } questionIndex++; render(); };
forms.quiz = () => {
  if (!keepAnswer()) { $("#message").textContent = "Choose an answer first."; return; }
  const test = currentTest(), score = gradeQuiz(test.questions, answers);
  addActivity(0.5);
  if (test.kind === "skill") db.results.push({ id: newId("r"), userId: me.id, skill: test.id, score, date: day(0) });
  else {
    enrollment(test.id).score = score;
    if (score >= 60) { newCertificate({ userId: me.id, type: "course", refId: test.id, title: test.course.title, org: "Growance" }); notify(me.id, `You earned the certificate for "${test.course.title}".`); }
  }
  save();
  go("result.html?test=" + param("test"));
};
pages["learn-result"] = () => {
  const test = currentTest(), taken = test && (test.kind === "skill" ? db.results.some((r) => r.userId === me.id && r.skill === test.id) : enrollment(test.id).score !== null);
  if (!taken) return show("#result", html`<p>No result yet.</p><p style="margin-top:18px">${linkBtn("Go to assessments", "assessments.html")}</p>`);
  const score = test.kind === "skill" ? latestScore(me.id, test.id) : enrollment(test.id).score, passed = score >= 60;
  const cert = test.kind === "course" && db.certificates.find((x) => x.userId === me.id && x.type === "course" && x.refId === test.id);
  show("#result", html`<h1>${test.name}</h1><p class="result-score">${score}%</p><span class="badge ${passed ? "solid" : "wait"}">${passed ? "Passed" : "You need 60% to pass"}</span>
    <p class="muted">${passed ? test.kind === "course" ? "Your certificate is ready and added to your Career Passport." : "This score is now on your Career Passport." : "Review the course, then try again."}</p>
    <div class="actions">${cert && linkBtn("Open certificate", "certificate.html?code=" + cert.code, "")}${!passed && html`${linkBtn("Try again", "quiz.html?test=" + param("test"), "")}${test.course && linkBtn("View course", "course.html?id=" + test.course.id, "soft")}`}${linkBtn("Back to assessments", "assessments.html", "soft")}</div>`);
};

let editingProfile = false;
pages["learn-learner-profile"] = () => {
  const row = (label, value) => html`<div><dt>${label}</dt><dd>${value || "-"}</dd></div>`;
  $("#avatar").textContent = initials(me.name);
  $("#studentName").textContent = me.name;
  show("#status", badge(verificationOf(me)));
  show("#personal", editingProfile
    ? html`<div class="form">${field("Full name", "name", me.name)}${field("Headline", "headline", me.headline, 'placeholder="HTML developer"')}${field("Phone", "phone", me.phone, "", "tel")}${field("City", "city", me.city, "")}${area("About you", "bio", me.bio, 'maxlength="400"')}${field("Portfolio link", "links", me.links, 'placeholder="https://"', "url")}</div>`
    : html`<dl class="facts">${row("Email", me.email)}${row("Headline", me.headline)}${row("Phone", me.phone)}${row("City", me.city)}${row("Portfolio", me.links)}</dl><p class="muted" style="margin-top:16px">${me.bio}</p>`);
  show("#academic", editingProfile
    ? html`<div class="form">${select("University", "uniId", [["", "No university"], ...db.universities.filter((u) => u.status === "approved").map((u) => [u.id, u.name])], me.uniId)}${field("Major", "major", me.major, "")}</div>`
    : html`<dl class="facts">${row("University", me.uniId && orgName("universities", me.uniId))}${row("Major", me.major)}${row("Passport ID", me.passport)}</dl>`);
  $("#profileForm").dataset.form = "learnerProfile";
  $("#editBtn").dataset.act = "editProfile";
  $("#cancelBtn").dataset.act = "cancelProfile";
  $("#editBtn").hidden = editingProfile;
  $("#saveBtn").hidden = $("#cancelBtn").hidden = !editingProfile;
};
actions.editProfile = () => { editingProfile = true; render(); };
actions.cancelProfile = () => { editingProfile = false; const error = $(".form-error"); if (error) error.remove(); render(); };
forms.learnerProfile = (d) => { const moved = d.uniId !== me.uniId; Object.assign(me, d); if (moved) me.verification = null; editingProfile = false; done("Profile saved."); };

let sentCode = "", sentTo = "";
pages["learn-verification"] = () => {
  const status = verificationOf(me);
  show("#status", html`Status: ${STATUS[status][0]}`);
  $("#verifyForm").hidden = ["pending", "approved"].includes(status);
  $("#verifyForm").dataset.form = "verifyId";
  $("#sendBtn").dataset.act = "sendCode";
};
actions.sendCode = () => {
  const email = $("#email").value.trim();
  if (!/^[^\s@]+@[^\s@]+\.edu(\.[a-z]{2})?$/i.test(email)) { $("#message").textContent = "Enter a university email that ends in .edu or .edu.eg"; return; }
  sentTo = email;
  sentCode = String(Math.floor(1000 + Math.random() * 9000));
  $("#message").textContent = "This demo does not send emails. Your code is " + sentCode;
};
forms.verifyId = () => {
  const file = $("#idCard").files[0], say = (text) => { $("#message").textContent = text; };
  if (!me.uniId) return say("Choose your university in your profile first.");
  if (!file || !file.type.startsWith("image/")) return say("Upload an image of your ID card.");
  if (!sentCode || sentTo !== $("#email").value.trim()) return say("Send a code to your university email first.");
  if ($("#code").value.trim() !== sentCode) return say("The code is not correct.");
  me.verification = { number: sentTo, file: file.name, status: "pending" };
  notifyAdmins(me.name + " sent an academic ID for verification.");
  done("Sent. The platform admin will review it.");
};

const postOf = (id) => byId("posts", id);
const pay = (p) => p.salary === null ? "" : p.paid ? money(p.salary) + " / month" : "Unpaid";
const myApplication = (postId) => me && db.applications.find((a) => a.postId === postId && a.userId === me.id);
const seatsLeft = (p) => p.seats - db.applications.filter((a) => a.postId === p.id && a.status === "accepted").length;
const hasSeats = (p) => !p.seats || seatsLeft(p) > 0;
const postMeta = (p) => [p.mode, p.city, pay(p), p.weeks ? p.weeks + " weeks" : null].filter(Boolean).join(" · ");
const matchBadge = (p) => me && me.role === "learner" && html`<span class="badge">${matchScore(me.id, p.skills)}% match</span>`;
const postCard = (p) => html`<a class="card lift course-card" style="padding:24px" href="internship-details.html?id=${p.id}"><div class="between"><span class="tile dark">${icon("work")}</span>${matchBadge(p)}</div><h2>${p.title}</h2><p><b>${orgName("companies", p.companyId)}</b></p><p class="muted">${postMeta(p)}</p><div class="foot">${skillBadges(p.skills)}</div></a>`;
const postRow = (p) => html`<div class="item"><span class="tile dark">${icon("work")}</span><div class="grow"><div class="row" style="gap:8px"><b>${p.title}, ${orgName("companies", p.companyId)}</b>${matchBadge(p)}</div><p class="muted">${postMeta(p)}</p></div><div class="actions">${linkBtn("View and apply", "internship-details.html?id=" + p.id)}</div></div>`;
if (param("id") && postOf(param("id")) && postOf(param("id")).type === "job") PARENT["internship-details"] = "jobs";

const filterPosts = (type) => db.posts.filter((p) => p.type === type && p.status === "open" && matches(p.title + " " + orgName("companies", p.companyId) + " " + p.skills.join(" "), filterValue("search")) && (!filterValue("mode") || p.mode.toLowerCase() === filterValue("mode")) && (!filterValue("pay") || (filterValue("pay") === "paid") === p.paid));

pages.internships = () => {
  show("#tabs", tabs([["internships", "Internships"], ["challenges", "Company challenges"]]));
  $("#filters").hidden = tab !== "internships";
  if (tab === "internships") {
    const list = filterPosts("internship");
    return show("#list", list.length ? list.map(postCard) : empty("No internships match these filters."));
  }
  show("#list", db.challenges.map((c) => {
    const mine = me && db.submissions.find((s) => s.challengeId === c.id && s.userId === me.id), over = c.deadline < day(0);
    return html`<article class="card stack"><div class="between">${c.skill ? html`<span class="badge">${c.skill}</span>` : html`<span></span>`}<span class="muted small">${over ? "Closed" : "Until " + fmtDate(c.deadline)}</span></div><div><h2>${c.title}</h2><p><b>${orgName("companies", c.companyId)}</b></p></div><p class="muted">${c.desc}</p><div>${mine ? mine.score !== null ? html`<p><b>Score: ${mine.score} / 100</b></p><p class="muted">${mine.feedback}</p>` : html`<span class="badge wait">Sent, waiting for review</span>` : over ? "" : btn("Submit a solution", "submitChallenge", c.id)}</div></article>`;
  }));
};
actions.submitChallenge = (id) => {
  if (!me || me.role !== "learner") return go(loginUrl("internships.html?tab=challenges"));
  dialogForm("Submit your solution", "submitChallenge", id, html`${field("Link to your work", "link", "", 'required placeholder="https://"', "url")}${area("What did you do and why?", "text")}`, "Send solution");
};
forms.submitChallenge = (d, form) => {
  if (!safeUrl(d.link)) return formError(form, "The link must start with https:// or http://");
  const c = byId("challenges", form.dataset.id);
  db.submissions.push({ id: newId("s"), challengeId: c.id, userId: me.id, link: d.link, text: d.text, score: null, feedback: "", date: day(0) });
  notifyOrg(c.companyId, `${me.name} sent a solution for "${c.title}".`); addActivity(1); closeDialogs(); done("Solution sent.");
};

pages["internship-details"] = () => {
  const p = postOf(param("id"));
  if (!p || (p.status === "removed" && !(me && me.role === "admin"))) return show("#post", empty("This opportunity is not available.", linkBtn("Browse internships", "internships.html")));
  document.title = p.title + " - Growance";
  const c = byId("companies", p.companyId), mine = myApplication(p.id), learner = me && me.role === "learner";
  const locked = p.type === "job" && learner && !hasTraining(me.id);
  let box;
  if (mine) box = html`<div class="between"><b>Your application</b>${badge(mine.status)}</div>${linkBtn("See my applications", "applications.html", "soft")}`;
  else if (p.status !== "open" || !hasSeats(p)) box = html`<b>Applications are closed.</b>`;
  else if (!me) box = html`<p class="muted">Log in as a learner to apply.</p><a class="btn" href="login.html?next=${encodeURIComponent("internship-details.html?id=" + p.id)}">Log in to apply</a>`;
  else if (!learner) box = html`<p class="muted">Only learner accounts can apply.</p>`;
  else if (locked) box = html`<div class="row">${icon("lock")}<b>Verified training needed</b></div><p class="muted">Jobs open after you complete one internship on Growance.</p>${linkBtn("Find an internship", "internships.html", "")}`;
  else box = btn("Apply now", "apply", p.id, "big");
  show("#post", html`<div class="split"><div class="stack"><div><span class="badge">${p.type === "job" ? "Job" : "Internship"}</span><h1 style="margin:14px 0 6px">${p.title}</h1><p style="font-size:17px"><b>${c.name}</b> <span class="muted">${postMeta(p)}</span></p></div><section class="card stack">${p.desc && html`<h2>About the role</h2><p class="pre">${p.desc}</p>`}<h2>Skills</h2>${learner ? html`${p.skills.map((s) => bar(s, latestScore(me.id, s)))}<p class="muted small">These are your latest assessment scores. Their average is your match: ${matchScore(me.id, p.skills)}%.</p>` : skillBadges(p.skills)}</section></div>
    <aside class="stack"><section class="card stack">${box}<dl class="facts">${p.seats && html`<div><dt>Seats left</dt><dd>${Math.max(0, seatsLeft(p))} of ${p.seats}</dd></div>`}<div><dt>Posted</dt><dd>${fmtDate(p.date)}</dd></div></dl></section><section class="card stack-sm"><h2>${c.name}</h2><p class="muted">${[c.industry, c.city, c.size && c.size + " people"].filter(Boolean).join(" · ")}</p><p>${c.about}</p></section><button type="button" class="text-link" data-act="report" data-id="${p.id}" data-kind="post">Report this post</button></aside></div>`);
};
actions.apply = (id) => { const p = postOf(id); dialogForm("Apply for " + p.title, "apply", id, html`<p class="muted">The company will see your Career Passport: skills, courses and verified training.</p>${area("Why are you a good fit?", "note", "", 'required maxlength="600"')}`, "Send application"); };
forms.apply = (d, form) => {
  const p = postOf(form.dataset.id);
  if (!myApplication(p.id)) { db.applications.push({ id: newId("a"), postId: p.id, userId: me.id, status: "applied", note: d.note, date: day(0), interview: null }); notifyOrg(p.companyId, `${me.name} applied for ${p.title}.`); }
  closeDialogs(); done("Application sent.");
};

pages.applications = () => {
  const list = db.applications.filter((a) => a.userId === me.id).sort((a, b) => b.date.localeCompare(a.date));
  show("#applications", list.length ? list.map((a) => {
    const p = postOf(a.postId), g = db.agreements.find((x) => x.appId === a.id);
    const courses = a.status === "rejected" ? db.courses.filter((c) => c.status === "published" && p.skills.includes(c.skill)) : [];
    return html`<article class="card stack"><div class="between"><div><h2>${p.title}</h2><p class="muted">${orgName("companies", p.companyId)}, sent ${fmtDate(a.date)}</p></div>${badge(a.status)}</div>
      ${a.status === "interview" && a.interview && html`<div class="item"><span class="tile">${icon("event")}</span><div class="grow"><b>Interview on ${fmtDate(a.interview.date)} at ${a.interview.time}</b><p class="muted">${a.interview.place}</p></div></div>`}
      ${a.status === "accepted" && (g ? html`<div>${linkBtn("Open training agreement", "agreement.html?id=" + g.id, "")}</div>` : html`<p>The company accepted you and will contact you about the next steps.</p>`)}
      ${a.status === "rejected" && html`<p>${a.reason}</p>${courses.length > 0 && html`<div class="stack-sm"><b>Courses that build the skills for this role</b>${courses.map((c) => html`<div class="item"><span class="tile">${icon("menu_book")}</span><div class="grow"><b>${c.title}</b><p class="muted">${c.skill}, ${price(c)}</p></div>${linkBtn("View course", "course.html?id=" + c.id, "sm soft")}</div>`)}</div>`}`}
      ${["applied", "shortlisted"].includes(a.status) && html`<div>${btn("Withdraw", "withdraw", a.id, "sm soft")}</div>`}</article>`;
  }) : empty("You have not applied to anything yet.", html`<br>${linkBtn("Browse internships", "internships.html")}`));
};
actions.withdraw = (id) => ask("Withdraw this application?", "The company will no longer see it.", "Withdraw", () => { db.applications = db.applications.filter((a) => a.id !== id); done("Application withdrawn."); });

const agreementSteps = (g) => [["Company signed", g.signedCompany], ["Learner signed", g.signedLearner], ...(g.uniId ? [["University approved", g.approvedUni]] : []), ["Training hours completed", approvedHours(g.id) >= g.hours ? logsOf(g.id).slice(-1)[0].date : null], ["Company evaluation", g.evaluation && g.evaluation.date], ...(g.uniId ? [["University grade", g.grade && g.grade.date]] : []), ["Certificate issued", g.status === "completed" && (db.certificates.find((c) => c.refId === g.id) || {}).date]];
const agreementFacts = (g) => html`<dl class="facts"><div><dt>Learner</dt><dd>${orgName("users", g.userId)}</dd></div><div><dt>Company</dt><dd>${orgName("companies", g.companyId)}</dd></div><div><dt>University</dt><dd>${g.uniId ? orgName("universities", g.uniId) : "Not linked"}</dd></div><div><dt>Mentor</dt><dd>${orgName("mentors", g.mentorId)}</dd></div><div><dt>Start date</dt><dd>${fmtDate(g.start)}</dd></div><div><dt>Required hours</dt><dd>${g.hours}</dd></div></dl>`;
pages.agreement = () => {
  const list = db.agreements.filter((g) => g.userId === me.id);
  const g = list.find((x) => x.id === (tab || param("id"))) || list[list.length - 1];
  if (!g) return show("#agreement", empty("Your agreement appears here after a company accepts you for an internship.", html`<br>${linkBtn("Browse internships", "internships.html")}`));
  tab = g.id;
  show("#agreement", html`${list.length > 1 && html`<div style="margin-bottom:20px">${tabs(list.map((x) => [x.id, agreementTitle(x)]))}</div>`}<div class="split"><section class="card stack"><div class="between"><h2>${agreementTitle(g)}</h2>${badge(g.status)}</div>${agreementFacts(g)}
    <div><h3>What each side agrees to</h3><p>The company gives you real tasks and a named mentor. You record your work every week in the logbook. The university follows the training and gives the final grade.</p></div>
    ${g.note && g.status === "learner" && html`<div class="notice" style="margin:0">${icon("info")}<div><b>Returned by the university</b><p>${g.note}</p></div></div>`}
    ${g.status === "learner" && html`<form class="form" data-form="signAgreement" data-id="${g.id}"><label class="option"><input type="checkbox" name="agree" required>I have read the agreement and I accept it.</label>${field("Type your full name to sign", "name")}<div><button type="submit" class="btn">Sign agreement</button></div></form>`}
    ${g.status === "active" && html`<div>${linkBtn("Open logbook", "logbook.html", "")}</div>`}</section>
    <aside class="card stack"><h2>Progress</h2><ul class="steps">${agreementSteps(g).map(([t, d]) => html`<li class="${d ? "done" : ""}"><b>${t}</b><div class="muted small">${d ? fmtDate(d) : "Not yet"}</div></li>`)}</ul></aside></div>`);
};
forms.signAgreement = (d, form) => {
  if (!d.agree) return formError(form, "Tick the box to accept the agreement.");
  if (d.name.toLowerCase() !== me.name.toLowerCase()) return formError(form, `Type your name exactly as it appears on your account: ${me.name}`);
  const g = byId("agreements", form.dataset.id);
  g.signedLearner = day(0); g.note = ""; g.status = g.uniId ? "university" : "active";
  if (g.uniId) notifyOrg(g.uniId, `${me.name}'s training agreement is waiting for your approval.`);
  notifyOrg(g.companyId, `${me.name} signed the training agreement.`);
  done(g.uniId ? "Signed. Your university will review it now." : "Signed. Your training is active.");
};

const logRow = (l, extra) => html`<div class="item" style="align-items:flex-start"><span class="tile">${icon("history_edu")}</span><div class="grow"><div class="row" style="gap:8px"><b>Week ${l.week}, ${l.hours} hours</b>${badge(l.status)}${l.reviewed && html`<span class="badge">University reviewed</span>`}</div><p style="margin-top:6px"><b>Tasks:</b> ${l.tasks}</p><p><b>Learned:</b> ${l.learned}</p>${l.comment && html`<p class="muted">Mentor: ${l.comment}</p>`}</div><div class="actions">${extra}</div></div>`;
pages.logbook = () => {
  const list = db.agreements.filter((g) => g.userId === me.id && ["active", "evaluated", "completed"].includes(g.status));
  const g = list.find((x) => x.status === "active") || list[list.length - 1];
  if (!g) return show("#logbook", empty("The logbook opens when your training agreement is approved.", html`<br>${linkBtn("See my agreement", "agreement.html")}`));
  const logs = logsOf(g.id), hours = approvedHours(g.id);
  show("#logbook", html`<div class="split"><section class="stack"><div class="between"><h2>${agreementTitle(g)}, ${orgName("companies", g.companyId)}</h2>${g.status === "active" && btn("Add week " + (logs.length + 1), "addLog", g.id, "", "add")}</div>${logs.length ? logs.slice().reverse().map((l) => logRow(l, l.status === "returned" && btn("Edit and resend", "editLog", l.id))) : empty("Add your first week to start the logbook.")}</section>
    <aside class="card stack"><h2>Training hours</h2>${bar("Approved by mentor", Math.round(hours / g.hours * 100), `${hours} / ${g.hours}`)}<dl class="facts"><div><dt>Entries</dt><dd>${logs.length}</dd></div><div><dt>Waiting</dt><dd>${logs.filter((l) => l.status === "submitted").length}</dd></div><div><dt>Mentor</dt><dd>${orgName("mentors", g.mentorId)}</dd></div><div><dt>Status</dt><dd>${STATUS[g.status][0]}</dd></div></dl></aside></div>`);
};
const logFields = (l = {}) => html`${field("Hours this week", "hours", l.hours || "", 'required min="1" max="60" step="1"', "number")}${area("What did you work on?", "tasks", l.tasks || "")}${area("What did you learn?", "learned", l.learned || "")}`;
actions.addLog = (id) => dialogForm("Add a weekly log", "addLog", id, logFields(), "Send to mentor");
actions.editLog = (id) => dialogForm("Edit the weekly log", "editLog", id, logFields(byId("logs", id)), "Send again");
const checkHours = (d, form) => Number(d.hours) >= 1 && Number(d.hours) <= 60 || formError(form, "Hours must be between 1 and 60.");
forms.addLog = (d, form) => { if (!checkHours(d, form)) return; const g = byId("agreements", form.dataset.id), w = logsOf(g.id).length + 1; db.logs.push({ id: newId("l"), agreementId: g.id, week: w, hours: Number(d.hours), tasks: d.tasks, learned: d.learned, status: "submitted", comment: "", reviewed: false, date: day(0) }); notifyOrg(g.companyId, `${me.name} submitted the week ${w} log.`); addActivity(0.5); closeDialogs(); done("Log sent to your mentor."); };
forms.editLog = (d, form) => { if (!checkHours(d, form)) return; const l = byId("logs", form.dataset.id); Object.assign(l, { hours: Number(d.hours), tasks: d.tasks, learned: d.learned, status: "submitted" }); notifyOrg(byId("agreements", l.agreementId).companyId, `${me.name} updated the week ${l.week} log.`); closeDialogs(); done("Log sent again."); };

pages.jobs = () => {
  const open = me && hasTraining(me.id), list = filterPosts("job");
  show("#gate", me && me.role !== "learner" ? "" : html`<div class="notice">${icon(open ? "lock_open" : "lock")}<div><b>${open ? "Jobs are open to you" : "Jobs open after verified training"}</b><p class="muted">${open ? "Companies can see your verified training on your Career Passport." : "Complete one internship on Growance and you can apply to every job here. You can look around now."}</p></div></div>`);
  show("#list", list.length ? list.map(postCard) : empty("No jobs match these filters."));
};

pages["career-passport"] = () => {
  const id = param("id"), user = id ? db.users.find((u) => u.passport === id.toUpperCase()) : me && me.role === "learner" ? me : null;
  if (!user) return !id && !me ? go("login.html?next=career-passport.html") : show("#passport", empty("No passport has this number."));
  const r = readiness(user), skills = learnerSkills(user.id), certs = certsOf(user.id), own = me && me.id === user.id;
  show("#passport", html`<div class="split"><div class="stack"><section class="card navy passport top"><div class="between"><span class="mono">Career Passport</span>${verificationOf(user) === "approved" && html`<span class="badge">${icon("verified")}Academic ID verified</span>`}</div><div class="row" style="margin-top:24px">${avatar(user.name, "lg")}<div><h1>${user.name}</h1><p>${user.headline || "Learner"}</p></div></div><div class="score"><div><span class="muted small">Career readiness</span><b>${r.total} / 100</b></div><div><span class="muted small">Passport ID</span><b class="mono">${user.passport}</b></div></div>${own && html`<div class="actions">${btn("Copy link", "copyPassport", user.passport, "white sm", "content_copy")}${linkBtn("Open my CV", "cv.html", "soft sm")}</div>`}</section>
    <section class="card stack"><h2>Verified training</h2>${db.agreements.filter((g) => g.userId === user.id && g.status === "completed").map((g) => html`<div class="item"><span class="tile dark">${icon("work")}</span><div class="grow"><b>${agreementTitle(g)}, ${orgName("companies", g.companyId)}</b><p class="muted">${g.hours} hours with ${orgName("mentors", g.mentorId)}${g.grade && `, final grade ${g.grade.total}%`}</p><p>"${g.evaluation.comment}"</p></div></div>`)}${!hasTraining(user.id) && empty("Completed internships appear here.")}</section>
    <section class="card stack"><h2>Certificates</h2>${certs.length ? certs.map(certRow) : empty("No certificates yet.")}</section></div>
    <aside class="stack"><section class="card stack"><h2>Skills</h2>${skills.length ? skills.map((s) => html`<div>${bar(s, latestScore(user.id, s))}<span class="muted small">${firstScore(user.id, s) !== latestScore(user.id, s) ? `Started at ${firstScore(user.id, s)}%` : ""}</span></div>`) : empty("No assessments yet.")}</section>${own && html`<section class="card stack"><h2>How readiness is counted</h2>${r.parts.map(([t, v, max]) => bar(t, v / max * 100, `${v} / ${max}`))}</section>`}</aside></div>`);
};
async function copyText(text, message) { try { await navigator.clipboard.writeText(text); toast(message); } catch { openDialog(html`<h2>Copy this link</h2><input value="${text}" readonly aria-label="Link"><div class="dialog-actions" style="margin-top:18px">${btn("Close", "closeDialog", "", "")}</div>`); } }
actions.copyPassport = (id) => copyText(new URL(pageUrl("career-passport.html?id=" + id), location.href).href, "Passport link copied.");

pages.certificate = () => {
  const code = (param("code") || "").toUpperCase(), c = db.certificates.find((x) => x.code === code);
  const input = $("#code"); if (code && !input.value) input.value = code;
  if (!code) {
    const mine = me && me.role === "learner" ? certsOf(me.id) : [];
    return show("#result", me && me.role === "learner" ? html`<h2 style="margin-bottom:16px">My certificates</h2><div class="stack-sm">${mine.length ? mine.map(certRow) : empty("Finish a course or an internship to earn a certificate.")}</div>` : "");
  }
  if (!c) return show("#result", empty(`No certificate has the code ${code}. Check the letters and try again.`));
  const url = new URL(pageUrl("certificate.html?code=" + c.code), location.href).href;
  show("#result", html`<div class="notice no-print" style="max-width:860px;margin:0 auto 20px">${icon("verified")}<div><b>This certificate is valid.</b><p class="muted">Issued by Growance on ${fmtDate(c.date)}.</p></div></div><article class="certificate"><div class="logo">${new Safe(LOGO)}<b>GROWANCE</b></div><p class="muted" style="margin-top:28px">This certifies that</p><p class="who">${orgName("users", c.userId)}</p><p class="muted">${c.type === "course" ? "completed the course" : `completed ${c.hours} hours of training as`}</p><h2 style="margin-top:10px">${c.title}</h2>${c.type === "internship" && html`<p style="margin-top:6px">at <b>${c.org}</b>${c.grade && `, with a final grade of ${c.grade}%`}</p>`}<div class="bottom"><div><p class="muted small">Date</p><b>${fmtDate(c.date)}</b><p class="muted small" style="margin-top:12px">Certificate code</p><b class="mono">${c.code}</b></div>${qrSvg(/^https?:/.test(url) && url.length <= 78 ? url : c.code)}</div></article><div class="row no-print" style="justify-content:center;margin-top:24px">${btn("Print or save as PDF", "print", "", "", "print")}${btn("Copy link", "copyCertificate", c.code, "soft", "content_copy")}</div>`);
};
forms.verifyCertificate = (d) => go("certificate.html?code=" + encodeURIComponent(d.code));
actions.copyCertificate = (code) => copyText(new URL(pageUrl("certificate.html?code=" + code), location.href).href, "Certificate link copied.");
actions.print = () => window.print();

actions.editCv = () => dialogForm("Edit your CV details", "cvDetails", "", html`<div class="form-2">${field("Full name", "name", me.name)}${field("Headline", "headline", me.headline, 'required placeholder="HTML developer"')}${field("City", "city", me.city, "")}${field("Phone", "phone", me.phone, "", "tel")}${field("Major", "major", me.major, "")}${field("Portfolio link", "links", me.links, 'placeholder="https://"', "url")}</div>${area("About you", "bio", me.bio, 'maxlength="400"')}`, "Save details");
forms.cvDetails = (d) => { Object.assign(me, d); closeDialogs(); done("Details saved."); };
pages.cv = () => {
  const skills = learnerSkills(me.id).filter((s) => latestScore(me.id, s) >= 60), trainings = db.agreements.filter((g) => g.userId === me.id && ["active", "evaluated", "completed"].includes(g.status)), courses = certsOf(me.id).filter((c) => c.type === "course");
  show("#cv", html`<article class="cv"><h2 class="cv-name">${me.name}</h2><p style="font-size:17px">${me.headline}</p><p class="muted">${[me.city, me.email, me.phone, me.links].filter(Boolean).join(" · ")}</p>
    ${me.bio && html`<section><h2>Profile</h2><p>${me.bio}</p></section>`}
    ${trainings.length > 0 && html`<section><h2>Experience</h2><ul>${trainings.map((g) => html`<li><b>${agreementTitle(g)}, ${orgName("companies", g.companyId)}</b><br><span class="muted">From ${fmtDate(g.start)}, ${g.status === "completed" ? g.hours + " hours, verified by Growance" : "in progress"}</span><br>${logsOf(g.id).filter((l) => l.status === "approved").slice(0, 3).map((l) => l.tasks).join(" ")}</li>`)}</ul></section>`}
    ${skills.length > 0 && html`<section><h2>Verified skills</h2>${skillBadges(skills)}</section>`}
    ${courses.length > 0 && html`<section><h2>Courses</h2><ul>${courses.map((c) => html`<li><b>${c.title}</b> <span class="muted">${fmtDate(c.date)}, ${c.code}</span></li>`)}</ul></section>`}
    ${(me.uniId || me.major) && html`<section><h2>Education</h2><p><b>${me.major}</b>${me.uniId && html`<br>${orgName("universities", me.uniId)}`}</p></section>`}
    <section><h2>Career Passport</h2><p class="mono">${me.passport}</p></section></article>`);
};

const STAGES = { Submitted: "applied", "Under review": "shortlisted", Interview: "interview", Accepted: "accepted", Rejected: "rejected" };
const STAGE_NAME = Object.fromEntries(Object.entries(STAGES).map(([label, status]) => [status, label]));
const companyPosts = () => db.posts.filter((p) => p.companyId === me.orgId && p.status !== "removed");
const companyApps = () => db.applications.filter((a) => companyPosts().some((p) => p.id === a.postId)).sort((a, b) => b.date.localeCompare(a.date));
const companyChallenges = () => db.challenges.filter((c) => c.companyId === me.orgId);
const interviewTime = (a) => a.interview.date + "T" + a.interview.time;
const companyInterviews = () => companyApps().filter((a) => a.interview).sort((a, b) => interviewTime(a).localeCompare(interviewTime(b)));
const nowLocal = () => { const d = new Date(); return day(0) + "T" + String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0"); };
const upcoming = () => companyInterviews().filter((a) => a.status === "interview" && interviewTime(a) >= nowLocal());
const interviewText = (a) => `${postOf(a.postId).title}. ${fmtDate(a.interview.date)} at ${a.interview.time}, ${a.interview.place}`;
const applicantLink = (id) => "applicant.html?id=" + id;

function fillRows(target, templateId, rows, emptyText) {
  const box = $(target), template = $("#" + templateId);
  box.replaceChildren(...rows.map((r) => {
    const row = template.content.firstElementChild.cloneNode(true);
    $("b", row).textContent = r.title;
    $("small", row).textContent = r.info;
    const mark = $(".badge", row);
    mark.hidden = !r.badge;
    mark.textContent = r.badge || "";
    $$("[data-act]", row).forEach((el) => { el.dataset.id = r.id; });
    if (r.extra) $(".actions", row).insertAdjacentHTML("afterbegin", toHtml(r.extra));
    return row;
  }));
  const none = $("#empty");
  if (target === "#list" && none) none.hidden = rows.length > 0;
  else if (!rows.length && emptyText) box.innerHTML = toHtml(empty(emptyText));
}
function companyNotice() {
  const old = $("#notice");
  if (old) old.remove();
  if (!isApproved()) $("#title").insertAdjacentHTML("afterend", `<div id="notice">${toHtml(approvalNotice())}</div>`);
}
const companyForm = (name) => { $("#form").dataset.form = name; };
let editingId = null;
function editMode(id, label) {
  editingId = id;
  $('#form [type="submit"]').textContent = id ? "Save changes" : label;
  $('#form [data-act="cancel"]').hidden = !id;
}

pages["company-dashboard"] = () => {
  companyNotice();
  $("#internships").textContent = companyPosts().filter((p) => p.type === "internship").length;
  $("#jobs").textContent = companyPosts().filter((p) => p.type === "job").length;
  $("#applicants").textContent = companyApps().length;
  $("#upcoming").textContent = upcoming().length;
  $("#challenges").textContent = companyChallenges().length;
  fillRows("#meetings", "meeting", upcoming().slice(0, 3).map((a) => ({ id: a.id, title: orgName("users", a.userId), info: interviewText(a) })), "No upcoming interviews.");
  fillRows("#latest", "person", companyApps().slice(0, 4).map((a) => ({ id: a.id, title: orgName("users", a.userId), badge: STAGE_NAME[a.status], info: `${postOf(a.postId).title}. ${fmtDate(a.date)}` })), "No applicants yet.");
};
document.addEventListener("click", (e) => {
  const card = e.target.closest("[data-go]");
  if (card) go(card.dataset.go + ".html" + (card.dataset.only ? "?only=" + encodeURIComponent(card.dataset.only) : ""));
});
actions.view = (id) => go(applicantLink(id));
actions.back = () => go("applicants.html");

pages.profile = () => {
  companyNotice();
  const form = $("#form"), c = byId("companies", me.orgId);
  companyForm("companyProfile");
  if (form.dataset.ready) return;
  form.dataset.ready = "yes";
  form.elements.namedItem("name").value = c.name;
  form.elements.namedItem("industry").value = c.industry;
  form.elements.namedItem("location").value = c.city;
  form.elements.namedItem("about").value = c.about;
};
forms.companyProfile = (d) => { Object.assign(byId("companies", me.orgId), { name: d.name, industry: d.industry, city: d.location, about: d.about }); saveProfile(); };

pages.posts = () => {
  companyNotice();
  companyForm("companyPost");
  const only = (param("only") || "").toLowerCase();
  const kind = $('#form [name="kind"]');
  if (only === "job" && !kind.dataset.ready) kind.value = "Job";
  kind.dataset.ready = "yes";
  fillRows("#list", "row", companyPosts().filter((p) => !only || p.type === only).map((p) => ({ id: p.id, title: p.title, badge: p.type === "job" ? "Job" : "Internship", info: `${[postMeta(p), p.skills.join(", ")].filter(Boolean).join(" · ")}. Applicants: ${db.applications.filter((a) => a.postId === p.id).length}${p.status === "closed" ? ". Closed" : ""}` })));
};
forms.companyPost = (d, form) => {
  if (needApproval()) return;
  const skills = [...new Set(d.skills.split(",").map((s) => s.trim()).filter(Boolean).map((s) => Object.keys(db.banks).find((k) => k.toLowerCase() === s.toLowerCase()) || s))];
  if (!skills.length) return formError(form, "Add at least one skill.");
  const values = { title: d.name, type: d.kind === "Job" ? "job" : "internship", city: d.location, skills };
  const old = editingId && byId("posts", editingId);
  if (old && old.type !== values.type && db.applications.some((a) => a.postId === old.id)) return formError(form, "This post has applicants, so its type cannot change.");
  if (old) Object.assign(old, values);
  else db.posts.unshift({ id: newId("i"), companyId: me.orgId, status: "open", date: day(0), mode: "", paid: null, salary: null, weeks: null, seats: null, desc: "", ...values });
  form.reset();
  editMode(null, "Publish");
  done(old ? "Changes saved." : "Published. Learners can apply now.");
};
actions.cancel = () => { $("#form").reset(); editMode(null, { posts: "Publish", challenges: "Create challenge", interviews: "Schedule" }[document.body.dataset.page]); };
actions.edit = (id) => {
  const set = (name, value) => { $(`#form [name="${name}"]`).value = value; };
  const page = document.body.dataset.page;
  if (page === "posts") { const p = postOf(id); set("name", p.title); set("kind", p.type === "job" ? "Job" : "Internship"); set("location", p.city); set("skills", p.skills.join(", ")); }
  if (page === "challenges") { const c = byId("challenges", id); set("name", c.title); set("details", c.desc); set("date", c.deadline); }
  if (page === "interviews") { const a = byId("applications", id); set("applicantId", id); set("date", interviewTime(a)); set("link", a.interview.place); }
  editMode(id);
  $("#form").scrollIntoView({ block: "center" });
  $("#form input").focus();
};
actions.delete = (id) => {
  const page = document.body.dataset.page;
  if (page === "posts") {
    const p = postOf(id);
    if (db.applications.some((a) => a.postId === id)) return p.status === "closed" ? toast("This post is already closed. It stays because it has applicants.") : ask("Close this post?", "It has applicants, so it will be closed instead of deleted. No one else can apply.", "Close post", () => { p.status = "closed"; done("Post closed."); });
    return ask("Delete this post?", "This cannot be undone.", "Delete", () => { db.posts = db.posts.filter((x) => x.id !== id); actions.cancel(); done("Post deleted."); });
  }
  if (page === "challenges") return ask("Delete this challenge?", "Its solutions will be deleted too.", "Delete", () => { db.challenges = db.challenges.filter((x) => x.id !== id); db.submissions = db.submissions.filter((s) => s.challengeId !== id); actions.cancel(); done("Challenge deleted."); });
  const a = byId("applications", id);
  if (a.status !== "interview") return toast("This interview is part of the applicant's history.");
  ask("Cancel this interview?", "The applicant goes back to review and will be told.", "Cancel interview", () => { a.interview = null; setStage(a, "shortlisted"); notify(a.userId, `Your interview for ${postOf(a.postId).title} was cancelled.`); actions.cancel(); done("Interview cancelled."); });
};

pages.applicants = () => {
  companyNotice();
  fillRows("#list", "row", companyApps().map((a) => ({ id: a.id, title: orgName("users", a.userId), badge: STAGE_NAME[a.status], info: `${postOf(a.postId).title}. ${matchScore(a.userId, postOf(a.postId).skills)}% match. ${fmtDate(a.date)}` })));
};
const historyOf = (a) => a.history || [{ status: "applied", date: a.date }, ...(a.interview ? [{ status: "interview", date: a.interview.date }] : []), ...(["accepted", "rejected", "shortlisted"].includes(a.status) ? [{ status: a.status, date: a.interview ? a.interview.date : a.date }] : [])];
function setStage(a, status) { a.history = [...historyOf(a), { status, date: day(0) }]; a.status = status; }

pages.applicant = () => {
  const a = companyApps().find((x) => x.id === param("id"));
  if (!a) { $("main").innerHTML = toHtml(empty("This applicant was not found.", linkBtn("All applicants", "applicants.html"))); return; }
  const u = byId("users", a.userId), p = postOf(a.postId), locked = ["accepted", "rejected"].includes(a.status);
  show("#name", html`${u.name}`);
  $("#badge").textContent = STAGE_NAME[a.status];
  $("#position").textContent = p.title;
  $("#college").textContent = [u.uniId ? orgName("universities", u.uniId) : "Not a student", u.major].filter(Boolean).join(", ");
  $("#email").textContent = u.email;
  show("#skills", html`${learnerSkills(u.id).map((s) => `${s} ${latestScore(u.id, s)}%`).join(", ") || "No assessments yet"} <a class="text-link" href="career-passport.html?id=${u.passport}">Career Passport</a>`);
  $$('[data-act="status"]').forEach((el) => { el.disabled = locked; el.setAttribute("aria-pressed", String(STAGES[el.dataset.status] === a.status)); });
  fillRows("#meetings", "meeting", a.interview ? [{ id: a.id, title: `${fmtDate(a.interview.date)} at ${a.interview.time}`, info: a.interview.place }] : [], "No interviews yet.");
  show("#history", html`${historyOf(a).map((h) => html`<p><small>${fmtDate(h.date)}</small>${STAGE_NAME[h.status]}</p>`)}<p><small>Message from the applicant</small>${a.note}</p>${a.reason && html`<p><small>Reason sent to the applicant</small>${a.reason}</p>`}`);
  drawTraining(a);
};
function drawTraining(a) {
  const old = $("#training");
  if (old) old.remove();
  const g = db.agreements.find((x) => x.appId === a.id);
  if (!g) return;
  const hours = approvedHours(g.id), ready = hours >= g.hours, logs = logsOf(g.id);
  $("main").insertAdjacentHTML("beforeend", toHtml(html`<section id="training"><h2>Training</h2><div class="card stack"><div class="between"><p>Mentor: ${orgName("mentors", g.mentorId)}</p>${badge(g.status)}</div>${bar("Approved hours", hours / g.hours * 100, `${hours} / ${g.hours}`)}
    ${logs.length ? logs.map((l) => logRow(l, l.status === "submitted" && html`${btn("Return", "returnLog", l.id, "sm soft")}${btn("Approve", "approveLog", l.id)}`)) : empty("Weekly logs appear here after the training starts.")}
    ${g.status === "active" && html`<div class="between"><p class="muted">${ready ? "The required hours are complete." : `The evaluation opens after ${g.hours} approved hours.`}</p><button type="button" class="btn" data-act="evaluate" data-id="${g.id}" ${new Safe(ready ? "" : "disabled")}>Evaluate trainee</button></div>`}
    ${g.evaluation && html`<p><b>Evaluation: ${evaluationMark(g.evaluation)} / 60.</b> ${g.evaluation.comment}</p>`}</div></section>`));
}
actions.status = (_, el) => {
  const a = byId("applications", param("id")), next = STAGES[el.dataset.status], p = postOf(a.postId);
  if (next === a.status && next !== "interview") return;
  if (next === "interview") return go("interviews.html?applicant=" + a.id);
  if (next === "accepted") return acceptApplicant(a, p);
  if (next === "rejected") return dialogForm("Send your decision", "rejectApp", a.id, area("Short reason the learner can learn from", "reason"), "Send decision");
  if (a.interview) return toast("Cancel the interview first from the Interviews page.");
  setStage(a, next);
  notify(a.userId, `Your application for ${p.title} is now: ${el.dataset.status}.`);
  done("Status changed.");
};
forms.rejectApp = (d, form) => { const a = byId("applications", form.dataset.id); setStage(a, "rejected"); a.reason = d.reason; notify(a.userId, `${orgName("companies", me.orgId)} sent a decision about ${postOf(a.postId).title}.`); closeDialogs(); done("Decision sent."); };
function acceptApplicant(a, p) {
  if (!hasSeats(p)) return toast("All seats for this post are taken.");
  if (p.type === "job") return ask("Accept this applicant?", `${orgName("users", a.userId)} will be told right away.`, "Accept", () => { setStage(a, "accepted"); notify(a.userId, `Congratulations, you were accepted for ${p.title}.`); done("Applicant accepted."); });
  if (db.agreements.some((g) => g.userId === a.userId && g.status !== "completed")) return toast("This learner is already in a training agreement.");
  const first = db.mentors.find((m) => m.companyId === me.orgId);
  dialogForm("Accept and create the agreement", "acceptApp", a.id, html`${field("Mentor name", "mentor", first ? first.name : "")}${field("Start date", "start", day(7), `required min="${day(0)}"`, "date")}<p class="muted">Sending this signs the agreement for your company. The learner signs next.</p>`, "Sign and accept");
}
forms.acceptApp = (d, form) => {
  const a = byId("applications", form.dataset.id), u = byId("users", a.userId), uni = byId("universities", u.uniId);
  let mentor = db.mentors.find((m) => m.companyId === me.orgId && m.name.toLowerCase() === d.mentor.toLowerCase());
  if (!mentor) { mentor = { id: newId("m"), companyId: me.orgId, name: d.mentor, title: "Mentor" }; db.mentors.push(mentor); }
  setStage(a, "accepted");
  db.agreements.push({ id: newId("g"), appId: a.id, userId: u.id, companyId: me.orgId, uniId: u.uniId || null, mentorId: mentor.id, start: d.start, hours: uni ? Number(uni.hours) : 120, signedCompany: day(0), signedLearner: null, approvedUni: null, status: "learner", evaluation: null, grade: null, note: "" });
  notify(u.id, `You were accepted for ${postOf(a.postId).title}. Sign your training agreement.`);
  closeDialogs(); done("Accepted. The agreement is with the learner.");
};

pages.interviews = () => {
  companyNotice();
  companyForm("companyInterview");
  const box = $('#form [name="applicantId"]'), chosen = box.value || param("applicant");
  while (box.options.length > 1) box.remove(1);
  companyApps().filter((a) => !["accepted", "rejected"].includes(a.status)).forEach((a) => box.add(new Option(`${orgName("users", a.userId)}, ${postOf(a.postId).title}`, a.id)));
  if ([...box.options].some((o) => o.value === chosen)) box.value = chosen;
  $('#form [name="date"]').min = nowLocal();
  const list = param("only") === "upcoming" ? upcoming() : companyInterviews();
  fillRows("#list", "row", list.map((a) => ({ id: a.id, title: orgName("users", a.userId), badge: a.status === "interview" ? interviewTime(a) >= nowLocal() ? "Upcoming" : "Past" : STAGE_NAME[a.status], info: interviewText(a) })));
  $$("#list .row").forEach((row, i) => { $$("button", row).forEach((el) => { el.hidden = list[i].status !== "interview"; }); });
};
forms.companyInterview = (d, form) => {
  const a = byId("applications", d.applicantId), [date, time] = d.date.split("T");
  a.interview = { date, time, place: d.link };
  if (a.status !== "interview") setStage(a, "interview");
  notify(a.userId, `Interview for ${postOf(a.postId).title} on ${fmtDate(date)} at ${time}.`);
  form.reset();
  editMode(null, "Schedule");
  if (param("applicant")) history.replaceState(null, "", "interviews.html");
  done("Invitation sent.");
};

pages.challenges = () => {
  companyNotice();
  companyForm("companyChallenge");
  $('#form [name="date"]').min = day(0);
  fillRows("#list", "row", companyChallenges().map((c) => { const n = db.submissions.filter((s) => s.challengeId === c.id).length; return { id: c.id, title: c.title, badge: c.deadline < day(0) ? "Closed" : "Open", info: `${c.desc} Deadline: ${fmtDate(c.deadline)}`, extra: n > 0 && btn(`Solutions (${n})`, "solutions", c.id) }; }));
};
forms.companyChallenge = (d, form) => {
  if (needApproval()) return;
  const values = { title: d.name, desc: d.details, deadline: d.date }, old = editingId && byId("challenges", editingId);
  if (old) Object.assign(old, values); else db.challenges.unshift({ id: newId("h"), companyId: me.orgId, skill: "", ...values });
  form.reset();
  editMode(null, "Create challenge");
  done(old ? "Changes saved." : "Challenge published.");
};
actions.solutions = (id) => openDialog(html`<h2>Solutions for ${byId("challenges", id).title}</h2><div class="stack-sm">${db.submissions.filter((s) => s.challengeId === id).map((s) => html`<div class="item"><div class="grow"><b>${orgName("users", s.userId)}</b><p>${s.text}</p>${safeUrl(s.link) && html`<a class="text-link" href="${safeUrl(s.link)}" target="_blank" rel="noopener noreferrer">Open the work</a>`}${s.score !== null && html`<p class="muted">Score ${s.score}. ${s.feedback}</p>`}</div>${s.score === null && html`<div class="actions">${btn("Review", "reviewSub", s.id)}</div>`}</div>`)}</div><div class="dialog-actions" style="margin-top:18px">${btn("Close", "closeDialog", "", "soft")}</div>`);
actions.reviewSub = (id) => { closeDialogs(); dialogForm("Review the solution", "reviewSub", id, html`${field("Score out of 100", "score", "", 'required min="0" max="100"', "number")}${area("Feedback", "feedback")}`, "Send review"); };
forms.reviewSub = (d, form) => { const s = byId("submissions", form.dataset.id); s.score = Number(d.score); s.feedback = d.feedback; notify(s.userId, `Your solution for "${byId("challenges", s.challengeId).title}" scored ${s.score}.`); closeDialogs(); done("Review sent."); };

pages.recruitment = () => {
  companyNotice();
  $$("[data-stage]").forEach((row) => {
    const list = companyApps().filter((a) => STAGE_NAME[a.status] === row.dataset.stage);
    $("b span", row).textContent = list.length;
    $("small", row).innerHTML = list.length ? toHtml(list.map((a) => html`<a href="${applicantLink(a.id)}">${orgName("users", a.userId)}, ${postOf(a.postId).title}</a>`)) : "No applicants";
  });
};

actions.approveLog = (id) => { const l = byId("logs", id), g = byId("agreements", l.agreementId); l.status = "approved"; notify(g.userId, `Your week ${l.week} log was approved.`); done("Log approved."); };
actions.returnLog = (id) => dialogForm("Return the log", "returnLog", id, area("What should the trainee change?", "comment"), "Return log");
forms.returnLog = (d, form) => { const l = byId("logs", form.dataset.id); l.status = "returned"; l.comment = d.comment; notify(byId("agreements", l.agreementId).userId, `Your week ${l.week} log needs changes.`); closeDialogs(); done("Log returned."); };
const RATING = [[5, "5 - Excellent"], [4, "4 - Very good"], [3, "3 - Good"], [2, "2 - Fair"], [1, "1 - Weak"]];
actions.evaluate = (id) => dialogForm("Evaluate " + orgName("users", byId("agreements", id).userId), "evaluate", id, html`<div class="form-2">${select("Technical skills", "technical", RATING, 4)}${select("Quality of work", "quality", RATING, 4)}${select("Teamwork", "teamwork", RATING, 4)}${select("Commitment", "commitment", RATING, 4)}</div>${area("Comment for the learner and the university", "comment")}`, "Send evaluation");
forms.evaluate = (d, form) => {
  const g = byId("agreements", form.dataset.id);
  g.evaluation = { ...d, date: day(0) };
  ["technical", "quality", "teamwork", "commitment"].forEach((k) => { g.evaluation[k] = Number(d[k]); });
  if (g.uniId) { g.status = "evaluated"; notifyOrg(g.uniId, `${orgName("users", g.userId)} is ready for a final grade.`); notify(g.userId, "Your company sent your evaluation. The university grade is next."); } else completeTraining(g, null);
  closeDialogs(); done("Evaluation sent.");
};
function completeTraining(g, grade) {
  g.status = "completed";
  newCertificate({ userId: g.userId, type: "internship", refId: g.id, title: agreementTitle(g), org: orgName("companies", g.companyId), hours: g.hours, grade });
  notify(g.userId, "Your training is complete. The certificate is ready and jobs are open to you.");
}

const uniAgreements = () => db.agreements.filter((g) => g.uniId === me.orgId);
const uniStudents = () => db.users.filter((u) => u.role === "learner" && u.uniId === me.orgId);
const lastAgreement = (userId) => uniAgreements().filter((g) => g.userId === userId).slice(-1)[0];
const UNI_SECTIONS = { profile: "University Profile", requirements: "Training Requirements", students: "Student Tracking", agreements: "Agreement Approval", logbook: "Logbook Monitoring", reports: "Grades & Reports" };
let uniSection = null;
const uniDraw = {
  profile: () => {
    const u = byId("universities", me.orgId);
    show("#status", badge(u.status));
    if (!$("#profile form")) show("#profile", html`<form class="card form" data-form="universityProfile"><div class="form-2">${field("University name", "name", u.name)}${field("City", "city", u.city)}${field("Website", "website", u.website, "")}${field("Training coordinator", "contact", me.name)}</div>${area("About", "about", u.about, "")}<div><button type="submit" class="btn">Save profile</button></div></form>`);
  },
  requirements: () => {
    const u = byId("universities", me.orgId);
    if (!$("#requirements form")) show("#requirements", html`<form class="card form" data-form="requirements"><div class="form-2">${field("Required hours", "hours", u.hours, 'required min="1"', "number")}${field("Minimum weeks", "weeks", u.weeks, 'required min="1"', "number")}${field("Minimum log entries", "logs", u.logs, 'required min="1"', "number")}</div>${area("Rules for students and companies", "rules", u.rules, "")}<div><button type="submit" class="btn">Save requirements</button></div></form>`);
  },
  students: () => {
  const stage = (u) => { const g = lastAgreement(u.id); return g ? g.status : "not started"; };
  const list = uniStudents().filter((u) => matches(u.name + " " + u.major, filterValue("search")) && (!filterValue("stage") || stage(u) === filterValue("stage")));
  show("#students", table(["Student", "Major", "Company", "Hours", "Stage", "Actions"], list.map((u) => { const g = lastAgreement(u.id); return [html`<div class="person">${avatar(u.name)}<b>${u.name}</b></div>`, u.major, g ? orgName("companies", g.companyId) : "-", g ? `${approvedHours(g.id)} / ${g.hours}` : "-", g ? badge(g.status) : html`<span class="badge off">Not started</span>`, html`<div class="actions">${linkBtn("Passport", "career-passport.html?id=" + u.passport, "sm soft")}</div>`]; }), "No students match these filters."));
},
  agreements: () => {
  const waiting = uniAgreements().filter((g) => g.status === "university"), uni = byId("universities", me.orgId);
  show("#waiting", waiting.length ? waiting.map((g) => html`<article class="card stack"><div class="between"><h2>${orgName("users", g.userId)}: ${agreementTitle(g)}</h2>${badge(g.status)}</div>${agreementFacts(g)}<p class="muted">Signed by the company on ${fmtDate(g.signedCompany)} and by the learner on ${fmtDate(g.signedLearner)}. Your current requirement is ${uni.hours} hours.</p><div class="actions">${btn("Return", "returnAgreement", g.id, "soft")}${btn("Approve agreement", "approveAgreement", g.id, "")}</div></article>`) : empty("No agreements are waiting for you."));
  show("#all", table(["Student", "Company", "Start", "Hours", "Status"], uniAgreements().filter((g) => g.status !== "university").map((g) => [orgName("users", g.userId), orgName("companies", g.companyId), fmtDate(g.start), g.hours, badge(g.status)])));
},
  logbook: () => {
  const list = uniAgreements().filter((g) => logsOf(g.id).length || g.status === "active");
  show("#logbooks", list.length ? list.map((g) => html`<article class="card stack"><div class="between"><div><h2>${orgName("users", g.userId)}</h2><p class="muted">${agreementTitle(g)} at ${orgName("companies", g.companyId)}</p></div>${badge(g.status)}</div>${bar("Approved hours", approvedHours(g.id) / g.hours * 100, `${approvedHours(g.id)} / ${g.hours}`)}<details ${new Safe(g.status === "active" || logsOf(g.id).some((l) => l.status === "approved" && !l.reviewed) ? "open" : "")}><summary class="text-link" style="display:inline-block;margin-bottom:12px">${logsOf(g.id).length} log entries</summary><div class="stack-sm">${logsOf(g.id).map((l) => logRow(l, !l.reviewed && l.status === "approved" && btn("Mark as reviewed", "reviewLog", l.id, "sm soft")))}</div></details></article>`) : empty("Logbooks open when you approve an agreement."));
},
  reports: () => {
  const ready = uniAgreements().filter((g) => g.status === "evaluated"), graded = uniAgreements().filter((g) => g.grade);
  show("#ready", ready.length ? ready.map((g) => html`<article class="card stack"><div class="between"><h2>${orgName("users", g.userId)}</h2>${badge(g.status)}</div><p class="muted">${agreementTitle(g)} at ${orgName("companies", g.companyId)}, ${logsOf(g.id).length} log entries, ${approvedHours(g.id)} approved hours</p><p><b>Company evaluation: ${evaluationMark(g.evaluation)} / 60.</b> ${g.evaluation.comment}</p><div>${btn("Give final grade", "grade", g.id, "")}</div></article>`) : empty("Students appear here after the company evaluation."));
  show("#graded", table(["Student", "Company", "Company / 60", "University / 40", "Total", "Date"], graded.map((g) => [orgName("users", g.userId), orgName("companies", g.companyId), g.grade.company, g.grade.university, html`<b>${g.grade.total}%</b>`, fmtDate(g.grade.date)]), "No final grades yet."));
}
};
pages.university = () => {
  const wanted = location.hash.replace("#section-", ""), section = UNI_SECTIONS[wanted] ? wanted : "profile";
  if (uniSection !== section) { uniSection = section; $("#view").innerHTML = fixLinks(VIEWS["uni-" + section]); }
  show("#nav", Object.entries(UNI_SECTIONS).map(([k, t]) => html`<a href="#section-${k}" ${new Safe(k === section ? 'aria-current="page"' : "")}>${t}</a>`));
  show("#notice", approvalNotice());
  uniDraw[section]();
};
window.addEventListener("hashchange", () => { if (document.body.dataset.page === "university") { render(); window.scrollTo(0, 0); } });
forms.universityProfile = (d) => { me.name = d.contact; delete d.contact; Object.assign(byId("universities", me.orgId), d); saveProfile(); };
forms.requirements = (d, form) => { if ([d.hours, d.weeks, d.logs].some((n) => Number(n) < 1)) return formError(form, "Hours, weeks and log entries must be at least 1."); Object.assign(byId("universities", me.orgId), { hours: Number(d.hours), weeks: Number(d.weeks), logs: Number(d.logs), rules: d.rules }); done("Requirements saved. New agreements will use them."); };
actions.approveAgreement = (id) => { if (needApproval()) return; const g = byId("agreements", id); g.approvedUni = day(0); g.status = "active"; notify(g.userId, "Your university approved the training agreement. Your logbook is open."); notifyOrg(g.companyId, `The university approved ${orgName("users", g.userId)}'s agreement.`); done("Agreement approved."); };
actions.returnAgreement = (id) => dialogForm("Return the agreement", "returnAgreement", id, area("What needs to change?", "note"), "Return agreement");
forms.returnAgreement = (d, form) => { const g = byId("agreements", form.dataset.id); g.status = "learner"; g.signedLearner = null; g.note = d.note; notify(g.userId, "Your university returned the training agreement: " + d.note); closeDialogs(); done("Agreement returned to the student."); };

actions.reviewLog = (id) => { byId("logs", id).reviewed = true; done("Marked as reviewed."); };

actions.grade = (id) => dialogForm("Final grade", "grade", id, html`<p>The company gave ${evaluationMark(byId("agreements", id).evaluation)} out of 60. Add the university mark for the logbook and report.</p>${field("University mark out of 40", "mark", "", 'required min="0" max="40"', "number")}${area("Note for the student", "note")}`, "Publish grade");
forms.grade = (d, form) => {
  const mark = Number(d.mark), g = byId("agreements", form.dataset.id);
  if (mark < 0 || mark > 40) return formError(form, "The mark must be between 0 and 40.");
  const company = evaluationMark(g.evaluation);
  g.grade = { company, university: mark, total: company + mark, note: d.note, date: day(0) };
  if (g.grade.total >= 50) completeTraining(g, g.grade.total); else { g.status = "active"; g.grade = null; g.evaluation = null; notify(g.userId, `Your training was not passed (${company + mark}%): ${d.note} More training is needed.`); }
  closeDialogs(); done(company + mark >= 50 ? "Grade published and certificate issued." : "Below 50%. The student continues the training.");
};
actions.exportCsv = () => {
  const cell = (v) => { let s = String(v ?? ""); if (/^[=+\-@]/.test(s)) s = "'" + s; return '"' + s.replace(/"/g, '""') + '"'; };
  const rows = [["Student", "Major", "Company", "Role", "Approved hours", "Required hours", "Status", "Final grade"], ...uniAgreements().map((g) => { const u = byId("users", g.userId); return [u.name, u.major, orgName("companies", g.companyId), agreementTitle(g), approvedHours(g.id), g.hours, STATUS[g.status][0], g.grade ? g.grade.total : ""]; })];
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob(["\ufeff" + rows.map((r) => r.map(cell).join(",")).join("\r\n")], { type: "text/csv" }));
  a.download = "growance-training-report.csv"; a.click(); URL.revokeObjectURL(a.href); toast("Report downloaded.");
};

const myCourses = () => db.courses.filter((c) => c.instructorId === me.id);
const courseLearners = (id) => db.enrollments.filter((e) => e.courseId === id);
pages["instructor-dashboard"] = () => {
  show("#notice", approvalNotice());
  const list = myCourses(), all = list.flatMap((c) => courseLearners(c.id)), passed = all.filter((e) => e.score >= 60).length;
  show("#stats", stats([[list.filter((c) => c.status === "published").length, "Published courses", "instructor-courses.html"], [all.length, "Enrollments", "instructor-learners.html"], [passed, "Certificates earned"], [list.filter((c) => c.status === "pending").length, "Waiting for approval", "instructor-courses.html"]]));
  const top = Math.max(1, ...list.map((c) => courseLearners(c.id).length));
  show("#chart", list.length ? list.map((c) => bar(c.title, courseLearners(c.id).length / top * 100, String(courseLearners(c.id).length))) : empty("Create your first course to see enrollments."));
  show("#recent", all.length ? all.slice().sort((a, b) => b.date.localeCompare(a.date)).slice(0, 4).map((e) => html`<div class="item">${avatar(orgName("users", e.userId))}<div class="grow"><b>${orgName("users", e.userId)}</b><p class="muted">${byId("courses", e.courseId).title}</p></div><span class="badge">${progress(e)}%</span></div>`) : empty("New learners appear here."));
};
pages["instructor-profile"] = () => {
  show("#status", badge(me.approval));
  if (pages["instructor-profile"].ready) return;
  show("#profile", html`<form class="form" data-form="instructorProfile"><div class="form-2">${field("Full name", "name", me.name)}${field("Headline", "headline", me.headline)}${field("What you teach", "expertise", me.expertise)}${field("Portfolio link", "links", me.links, 'placeholder="https://"', "url")}</div>${area("About you", "bio", me.bio)}<div><button type="submit" class="btn">Save profile</button></div></form>`);
  pages["instructor-profile"].ready = true;
};
forms.instructorProfile = (d) => { Object.assign(me, d); saveProfile(); };

pages["instructor-courses"] = () => {
  show("#notice", approvalNotice());
  show("#courses", myCourses().length ? myCourses().map((c) => html`<article class="card course-card">${cover(c)}<div class="between">${badge(c.status)}<b class="small">${price(c)}</b></div><h2>${c.title}</h2><p class="muted">Lessons: ${c.lessons.length}, quiz questions: ${c.quiz.length}, learners: ${courseLearners(c.id).length}</p>${c.note && html`<p class="form-error">Admin note: ${c.note}</p>`}<div class="foot actions">${linkBtn("Open", "course-editor.html?id=" + c.id)}${linkBtn("Preview", "course.html?id=" + c.id, "sm soft")}</div></article>`) : empty("You have no courses yet."));
};
actions.newCourse = () => { const c = { id: newId("k"), title: "Untitled course", instructorId: me.id, skill: Object.keys(db.banks)[0], level: "Beginner", price: 0, icon: "menu_book", image: "", status: "draft", desc: "", lessons: [], quiz: [] }; db.courses.push(c); save(); go("course-editor.html?id=" + c.id); };

const editing = () => { const c = byId("courses", param("id")); return c && c.instructorId === me.id ? c : null; };
pages["course-editor"] = () => {
  const c = editing();
  if (!c) return show("#editor", empty("This course was not found.", linkBtn("My courses", "instructor-courses.html")));
  const open = c.status === "draft";
  show("#editor", html`<div class="page-head"><div><a class="text-link" href="instructor-courses.html">My courses</a><h1 style="margin-top:10px">${c.title}</h1></div><div class="row">${badge(c.status)}${open && btn("Submit for approval", "submitCourse", c.id, "", "send")}${c.status === "published" && btn("Unpublish to edit", "unpublish", c.id, "soft")}</div></div>
    ${!open && html`<div class="notice">${icon("lock")}<p>${c.status === "pending" ? "The platform admin is reviewing this course, so it is locked for now." : c.status === "removed" ? "The platform admin removed this course." : "Published courses are locked. Unpublish the course to change it. Learners who already enrolled keep their access."}</p></div>`}
    ${c.note && open && html`<div class="notice">${icon("info")}<div><b>Requested changes</b><p>${c.note}</p></div></div>`}
    <div class="grid-2" style="align-items:start"><section class="card"><h2 style="margin-bottom:18px">Course details</h2><form data-form="courseDetails"><fieldset ${new Safe(open ? "" : "disabled")} style="border:0;padding:0;margin:0" class="form">${field("Title", "title", c.title)}<div class="form-2">${select("Skill", "skill", Object.keys(db.banks), c.skill)}${select("Level", "level", ["Beginner", "Intermediate", "Advanced"], c.level)}</div>${field("Price in EGP (0 for free)", "price", c.price, 'required min="0"', "number")}${area("Description", "desc", c.desc)}${open && html`<div><button type="submit" class="btn">Save details</button></div>`}</fieldset></form></section>
    <div class="stack"><section class="card stack"><div class="between"><h2>Lessons</h2>${open && btn("Add lesson", "lessonForm", "", "sm", "add")}</div>${c.lessons.length ? c.lessons.map((l, i) => html`<div class="item"><div class="grow"><b>${i + 1}. ${l.t}</b></div>${open && html`<div class="actions">${btn("Edit", "lessonForm", i, "sm soft")}${btn("Delete", "deleteLesson", i, "sm soft")}</div>`}</div>`) : empty("Add at least one lesson.")}</section>
    <section class="card stack"><div class="between"><h2>Final quiz</h2>${open && btn("Add question", "quizForm", "", "sm", "add")}</div>${c.quiz.length ? c.quiz.map((x, i) => html`<div class="item"><div class="grow"><b>${i + 1}. ${x.q}</b><p class="muted">Answer: ${x.o[x.a]}</p></div>${open && html`<div class="actions">${btn("Delete", "deleteQuiz", i, "sm soft")}</div>`}</div>`) : empty("Add at least one question.")}</section></div></div>`);
};
forms.courseDetails = (d, form) => { if (Number(d.price) < 0) return formError(form, "The price cannot be negative."); Object.assign(editing(), d, { price: Number(d.price) }); done("Details saved."); };
actions.lessonForm = (i) => { const l = i !== "" ? editing().lessons[i] : {}; dialogForm(i !== "" ? "Edit lesson" : "Add a lesson", "lesson", i, html`${field("Title", "t", l.t || "")}${area("Lesson text", "b", l.b || "", 'required style="min-height:220px"')}`, "Save lesson"); };
forms.lesson = (d, form) => { const c = editing(), i = form.dataset.id; if (i !== "") c.lessons[i] = d; else c.lessons.push(d); closeDialogs(); done("Lesson saved."); };
actions.deleteLesson = (i) => ask("Delete this lesson?", "This cannot be undone.", "Delete lesson", () => { const c = editing(); c.lessons.splice(Number(i), 1); courseLearners(c.id).forEach((e) => { e.done = e.done.filter((x) => x !== Number(i)).map((x) => x > Number(i) ? x - 1 : x); }); done("Lesson deleted."); });
actions.quizForm = () => dialogForm("Add a quiz question", "quizQuestion", "", questionFields(), "Add question");
forms.quizQuestion = (d) => { editing().quiz.push(readQuestion(d)); closeDialogs(); done("Question added."); };
actions.deleteQuiz = (i) => { editing().quiz.splice(Number(i), 1); done("Question deleted."); };
actions.submitCourse = () => { const c = editing(); if (needApproval()) return; if (!c.lessons.length || !c.quiz.length || !c.desc || c.title === "Untitled course") return toast("Add a title, a description, one lesson and one quiz question first."); c.status = "pending"; c.note = ""; notifyAdmins(`"${c.title}" is waiting for approval.`); done("Sent for approval."); };
actions.unpublish = () => ask("Unpublish this course?", "It leaves the catalogue until the platform admin approves it again. Enrolled learners keep their access.", "Unpublish", () => { editing().status = "draft"; done("You can edit the course now."); });

pages["instructor-learners"] = () => {
  const box = $('[data-filter="course"]');
  if (box.options.length < 2) myCourses().forEach((c) => box.add(new Option(c.title, c.id)));
  const list = myCourses().flatMap((c) => courseLearners(c.id)).filter((e) => (!box.value || e.courseId === box.value) && matches(orgName("users", e.userId), filterValue("search")));
  show("#learners", table(["Learner", "Course", "Enrolled", "Progress", "Quiz"], list.map((e) => [html`<div class="person">${avatar(orgName("users", e.userId))}<b>${orgName("users", e.userId)}</b></div>`, byId("courses", e.courseId).title, fmtDate(e.date), html`<div style="min-width:110px">${bar("", progress(e))}</div>`, e.score === null ? "Not taken" : e.score + "%"]), "No learners match these filters."));
};

function qrSvg(text) {
  const bytes = [...new TextEncoder().encode(text)].slice(0, 78), N = 33;
  let bits = "0100" + bytes.length.toString(2).padStart(8, "0") + bytes.map((b) => b.toString(2).padStart(8, "0")).join("") + "0000";
  while (bits.length % 8) bits += "0";
  const data = bits.match(/.{8}/g).slice(0, 80).map((b) => parseInt(b, 2));
  for (let i = 0; data.length < 80; i++) data.push(i % 2 ? 17 : 236);
  const exp = [], log = [];
  for (let i = 0, x = 1; i < 255; i++) { exp[i] = x; log[x] = i; x <<= 1; if (x > 255) x ^= 285; }
  const mul = (a, b) => a && b ? exp[(log[a] + log[b]) % 255] : 0;
  let gen = [1];
  for (let i = 0; i < 20; i++) { const next = Array(gen.length + 1).fill(0); gen.forEach((g, j) => { next[j] ^= g; next[j + 1] ^= mul(g, exp[i]); }); gen = next; }
  const rest = data.concat(Array(20).fill(0));
  for (let i = 0; i < 80; i++) { const f = rest[i]; if (f) gen.forEach((g, j) => { rest[i + j] ^= mul(g, f); }); }
  const stream = data.concat(rest.slice(80)).map((b) => b.toString(2).padStart(8, "0")).join("");
  const m = Array.from({ length: N }, () => Array(N).fill(null));
  const put = (r, c, v) => { if (r >= 0 && c >= 0 && r < N && c < N) m[r][c] = v ? 1 : 0; };
  [[0, 0], [0, N - 7], [N - 7, 0]].forEach(([r0, c0]) => { for (let r = -1; r < 8; r++) for (let c = -1; c < 8; c++) { const ring = Math.max(Math.abs(r - 3), Math.abs(c - 3)); put(r0 + r, c0 + c, ring !== 2 && ring < 4); } });
  for (let r = -2; r < 3; r++) for (let c = -2; c < 3; c++) put(26 + r, 26 + c, Math.max(Math.abs(r), Math.abs(c)) !== 1);
  for (let i = 8; i < N - 8; i++) { put(6, i, i % 2 === 0); put(i, 6, i % 2 === 0); }
  const format = "111011111000100";
  for (let i = 0; i < 15; i++) {
    const v = format[i] === "1";
    if (i < 6) put(8, i, v); else if (i === 6) put(8, 7, v); else if (i === 7) put(8, 8, v); else if (i === 8) put(7, 8, v); else put(14 - i, 8, v);
    if (i < 7) put(N - 1 - i, 8, v); else put(8, N - 15 + i, v);
  }
  put(N - 8, 8, 1);
  let k = 0;
  for (let c = N - 1, up = true; c > 0; c -= 2, up = !up) {
    if (c === 6) c--;
    for (let i = 0; i < N; i++) { const r = up ? N - 1 - i : i; for (const cc of [c, c - 1]) if (m[r][cc] === null) { const bit = stream[k++] === "1"; m[r][cc] = (bit !== ((r + cc) % 2 === 0)) ? 1 : 0; } }
  }
  const path = m.flatMap((row, r) => row.map((v, c) => v ? `M${c + 2} ${r + 2}h1v1h-1z` : "")).join("");
  return html`<svg class="qr" viewBox="0 0 37 37" role="img" aria-label="QR code for this certificate" shape-rendering="crispEdges"><rect width="37" height="37" fill="#fff"/><path d="${path}" fill="#173B57"/></svg>`;
}

const ICONS = {
  menu_book: "M560-574v-48q33-14 67.5-21t72.5-7q26 0 51 4t49 10v44q-24-9-48.5-13.5T700-610q-38 0-73 9.5T560-574Zm0 220v-49q33-13.5 67.5-20.25T700-430q26 0 51 4t49 10v44q-24-9-48.5-13.5T700-390q-38 0-73 9t-67 27Zm0-110v-48q33-14 67.5-21t72.5-7q26 0 51 4t49 10v44q-24-9-48.5-13.5T700-500q-38 0-73 9.5T560-464ZM248-300q53.57 0 104.28 12.5Q403-275 452-250v-427q-45-30-97.62-46.5Q301.76-740 248-740q-38 0-74.5 9.5T100-707v434q31-14 70.5-20.5T248-300Zm264 50q50-25 98-37.5T712-300q38 0 78.5 6t69.5 16v-429q-34-17-71.82-25-37.82-8-76.18-8-54 0-104.5 16.5T512-677v427Zm-30 90q-51-38-111-58.5T248-239q-36.54 0-71.77 9T106-208q-23.1 11-44.55-3Q40-225 40-251v-463q0-15 7-27.5T68-761q42-20 87.39-29.5 45.4-9.5 92.61-9.5 63 0 122.5 17T482-731q51-35 109.5-52T712-800q46.87 0 91.93 9.5Q849-781 891-761q14 7 21.5 19.5T920-714v463q0 27.89-22.5 42.45Q875-194 853-208q-34-14-69.23-22.5Q748.54-239 712-239q-63 0-121 21t-109 58ZM276-489Z",
  build_circle: "m643-273 44-41q7-7 7-15.5t-7-15.5L535-497q5-14 8-27t3-27q0-58-41-99t-99-41q-17 0-34 5t-33 14l88 87-54 51-86-85q-9 16-13.5 33t-4.5 35q0 57 40 96.5t97 39.5q14 0 27.5-2.5T461-425l151 152q6 6 15.5 6t15.5-6ZM480-80q-82 0-155-31.5t-127.5-86Q143-252 111.5-325T80-480q0-83 31.5-156t86-127Q252-817 325-848.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 82-31.5 155T763-197.5q-54 54.5-127 86T480-80Zm0-60q142 0 241-99.5T820-480q0-142-99-241t-241-99q-141 0-240.5 99T140-480q0 141 99.5 240.5T480-140Zm0-340Z",
  work: "M140-120q-24 0-42-18t-18-42v-480q0-24 18-42t42-18h180v-100q0-24 18-42t42-18h200q24 0 42 18t18 42v100h180q24 0 42 18t18 42v480q0 24-18 42t-42 18H140Zm0-60h680v-480H140v480Zm240-540h200v-100H380v100ZM140-180v-480 480Z",
  trending_up: "m123-240-43-43 292-291 167 167 241-241H653v-60h227v227h-59v-123L538-321 371-488 123-240Z",
  verified: "m346-60-76-130-151-31 17-147-96-112 96-111-17-147 151-31 76-131 134 62 134-62 77 131 150 31-17 147 96 111-96 112 17 147-150 31-77 130-134-62-134 62Zm27-79 107-45 110 45 67-100 117-30-12-119 81-92-81-94 12-119-117-28-69-100-108 45-110-45-67 100-117 28 12 119-81 94 81 92-12 121 117 28 70 100Zm107-341Zm-43 133 227-225-45-41-182 180-95-99-46 45 141 140Z",
  rocket_launch: "m187-551 106 45q18-36 38.5-71t43.5-67l-79-16-109 109Zm154 81 133 133q57-26 107-59t81-64q81-81 119-166t41-192q-107 3-192 41T464-658q-31 31-64 81t-59 107Zm209-145.5q0-29.5 20-49.5t49.5-20q29.5 0 49.5 20t20 49.5q0 29.5-20 49.5t-49.5 20q-29.5 0-49.5-20t-20-49.5Zm5 432.5 109-109-16-79q-32 23-67 43.5T510-289l45 106Zm326-694q9 136-34 248T705-418l-2 2-2 2 22 110q3 15-1.5 29T706-250L535-78l-85-198-170-170-198-85 172-171q11-11 25-15.5t29-1.5l110 22q1-1 2-1.5t2-1.5q99-99 211-142.5T881-877ZM149-325q35-35 85.5-35.5T320-326q35 35 34.5 85.5T319-155q-26 26-80.5 43T75-80q15-109 31.5-164t42.5-81Zm42 43q-14 15-25 47t-19 82q50-8 82-19t47-25q19-17 19.5-42.5T278-284q-19-18-44.5-17.5T191-282Z",
  arrow_forward: "M686-450H160v-60h526L438-758l42-42 320 320-320 320-42-42 248-248Z",
  arrow_back: "m274-450 248 248-42 42-320-320 320-320 42 42-248 248h526v60H274Z",
  notifications: "M160-200v-60h80v-304q0-84 49.5-150.5T420-798v-22q0-25 17.5-42.5T480-880q25 0 42.5 17.5T540-820v22q81 17 130.5 83.5T720-564v304h80v60H160Zm320-302Zm0 422q-33 0-56.5-23.5T400-160h160q0 33-23.5 56.5T480-80ZM300-260h360v-304q0-75-52.5-127.5T480-744q-75 0-127.5 52.5T300-564v304Z",
  menu: "M120-240v-60h720v60H120Zm0-210v-60h720v60H120Zm0-210v-60h720v60H120Z",
  close: "m249-207-42-42 231-231-231-231 42-42 231 231 231-231 42 42-231 231 231 231-42 42-231-231-231 231Z",
  check_circle: "m421-298 283-283-46-45-237 237-120-120-45 45 165 166Zm59 218q-82 0-155-31.5t-127.5-86Q143-252 111.5-325T80-480q0-83 31.5-156t86-127Q252-817 325-848.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 82-31.5 155T763-197.5q-54 54.5-127 86T480-80Zm0-60q142 0 241-99.5T820-480q0-142-99-241t-241-99q-141 0-240.5 99T140-480q0 141 99.5 240.5T480-140Zm0-340Z",
  play_arrow: "M320-203v-560l440 280-440 280Zm60-280Zm0 171 269-171-269-171v342Z",
  local_fire_department: "M220-400q0 63 28.5 118.5T328-189q-4-12-6-24.5t-2-24.5q0-32 12-60t35-51l113-111 113 111q23 23 35 51t12 60q0 12-2 24.5t-6 24.5q51-37 79.5-92.5T740-400q0-54-23-105.5T651-600q-21 15-44 23.5t-46 8.5q-61 0-101-41.5T420-714v-20q-46 33-83 73t-63 83.5q-26 43.5-40 89T220-400Zm260 24-71 70q-14 14-21.5 31t-7.5 37q0 41 29 69.5t71 28.5q42 0 71-28.5t29-69.5q0-20-7.5-37T551-306l-71-70Zm0-464v132q0 34 23.5 57t57.5 23q18 0 33.5-7.5T622-658l18-22q74 42 117 117t43 163q0 134-93 227T480-80q-134 0-227-93t-93-227q0-128 86-246.5T480-840Z",
  workspace_premium: "m385-412 36-115-95-74h116l38-119 37 119h117l-95 74 35 115-94-71-95 71ZM244-40v-304q-45-47-64.5-103T160-560q0-136 92-228t228-92q136 0 228 92t92 228q0 57-19.5 113T716-344v304l-236-79-236 79Zm420.5-335.5Q740-451 740-560t-75.5-184.5Q589-820 480-820t-184.5 75.5Q220-669 220-560t75.5 184.5Q371-300 480-300t184.5-75.5ZM304-124l176-55 176 55v-171q-40 29-86 42t-90 13q-44 0-90-13t-86-42v171Zm176-86Z",
  school: "M479-120 189-279v-240L40-600l439-240 441 240v317h-60v-282l-91 46v240L479-120Zm0-308 315-172-315-169-313 169 313 172Zm0 240 230-127v-168L479-360 249-485v170l230 127Zm1-240Zm-1 74Zm0 0Z",
  apartment: "M120-120v-555h165v-165h390v330h165v390H533v-165H427v165H120Zm60-60h105v-105H180v105Zm0-165h105v-105H180v105Zm0-165h105v-105H180v105Zm165 165h105v-105H345v105Zm0-165h105v-105H345v105Zm0-165h105v-105H345v105Zm165 330h105v-105H510v105Zm0-165h105v-105H510v105Zm0-165h105v-105H510v105Zm165 495h105v-105H675v105Zm0-165h105v-105H675v105Z",
  description: "M319-250h322v-60H319v60Zm0-170h322v-60H319v60ZM220-80q-24 0-42-18t-18-42v-680q0-24 18-42t42-18h361l219 219v521q0 24-18 42t-42 18H220Zm331-554v-186H220v680h520v-494H551ZM220-820v186-186 680-680Z",
  add: "M450-450H200v-60h250v-250h60v250h250v60H510v250h-60v-250Z",
  search: "M796-121 533-384q-30 26-70 40.5T378-329q-108 0-183-75t-75-181q0-106 75-181t182-75q106 0 180.5 75T632-585q0 43-14 83t-42 75l264 262-44 44ZM377-389q81 0 138-57.5T572-585q0-81-57-138.5T377-781q-82 0-139.5 57.5T180-585q0 81 57.5 138.5T377-389Z",
  logout: "M180-120q-24 0-42-18t-18-42v-600q0-24 18-42t42-18h299v60H180v600h299v60H180Zm486-185-43-43 102-102H360v-60h363L621-612l43-43 176 176-174 174Z",
  person: "M372-523q-42-42-42-108t42-108q42-42 108-42t108 42q42 42 42 108t-42 108q-42 42-108 42t-108-42ZM160-160v-94q0-38 19-65t49-41q67-30 128.5-45T480-420q62 0 123 15.5T731-360q31 14 50 41t19 65v94H160Zm60-60h520v-34q0-16-9.5-30.5T707-306q-64-31-117-42.5T480-360q-57 0-111 11.5T252-306q-14 7-23 21.5t-9 30.5v34Zm324.5-346.5Q570-592 570-631t-25.5-64.5Q519-721 480-721t-64.5 25.5Q390-670 390-631t25.5 64.5Q441-541 480-541t64.5-25.5ZM480-631Zm0 411Z",
  event: "M528-248.18q-28-28.19-28-69Q500-358 528.18-386q28.19-28 69-28Q638-414 666-385.82q28 28.19 28 69Q694-276 665.82-248q-28.19 28-69 28Q556-220 528-248.18ZM180-80q-24 0-42-18t-18-42v-620q0-24 18-42t42-18h65v-60h65v60h340v-60h65v60h65q24 0 42 18t18 42v620q0 24-18 42t-42 18H180Zm0-60h600v-430H180v430Zm0-490h600v-130H180v130Zm0 0v-130 130Z",
  schedule: "m627-287 45-45-159-160v-201h-60v225l174 181ZM480-80q-82 0-155-31.5t-127.5-86Q143-252 111.5-325T80-480q0-82 31.5-155t86-127.5Q252-817 325-848.5T480-880q82 0 155 31.5t127.5 86Q817-708 848.5-635T880-480q0 82-31.5 155t-86 127.5Q708-143 635-111.5T480-80Zm0-400Zm0 340q140 0 240-100t100-240q0-140-100-240T480-820q-140 0-240 100T140-480q0 140 100 240t240 100Z",
  code: "M320-242 80-482l242-242 43 43-199 199 197 197-43 43Zm318 2-43-43 199-199-197-197 43-43 240 240-242 242Z",
  palette: "M480-80q-82 0-155-31.5t-127.5-86Q143-252 111.5-325T80-480q0-85 32-158t87.5-127q55.5-54 130-84.5T489-880q79 0 150 26.5T763.5-780q53.5 47 85 111.5T880-527q0 108-63 170.5T650-294h-75q-18 0-31 14t-13 31q0 27 14.5 46t14.5 44q0 38-21 58.5T480-80Zm0-400Zm-198 11q15-15 15-35t-15-35q-15-15-35-15t-35 15q-15 15-15 35t15 35q15 15 35 15t35-15Zm126-170q15-15 15-35t-15-35q-15-15-35-15t-35 15q-15 15-15 35t15 35q15 15 35 15t35-15Zm214 0q15-15 15-35t-15-35q-15-15-35-15t-35 15q-15 15-15 35t15 35q15 15 35 15t35-15Zm131 170q15-15 15-35t-15-35q-15-15-35-15t-35 15q-15 15-15 35t15 35q15 15 35 15t35-15ZM480-140q11 0 15.5-4.5T500-159q0-14-14.5-26T471-238q0-46 30-81t76-35h73q76 0 123-44.5T820-527q0-132-100-212.5T489-820q-146 0-247.5 98.5T140-480q0 141 99.5 240.5T480-140Z",
  quiz: "M572-352q12-12 12-29t-12-29q-12-12-29-12t-29 12q-12 12-12 29t12 29q12 12 29 12t29-12Zm-54-114h47q2-29 8.5-43t32.5-39q27-26 37.5-45.4Q654-612.79 654-639q0-45.88-31.5-74.94Q591-743 540-743q-38 0-68 20.5T428-665l45 19q11-25 27.5-38t39.5-13q29.78 0 48.39 17T607-637q0 20-9 35t-32 32q-32 29-40 46.5t-8 57.5ZM260-200q-24 0-42-18t-18-42v-560q0-24 18-42t42-18h560q24 0 42 18t18 42v560q0 24-18 42t-42 18H260Zm0-60h560v-560H260v560ZM140-80q-24 0-42-18t-18-42v-620h60v620h620v60H140Zm120-740v560-560Z",
  lock: "M220-80q-24.75 0-42.37-17.63Q160-115.25 160-140v-434q0-24.75 17.63-42.38Q195.25-634 220-634h70v-96q0-78.85 55.61-134.42Q401.21-920 480.11-920q78.89 0 134.39 55.58Q670-808.85 670-730v96h70q24.75 0 42.38 17.62Q800-598.75 800-574v434q0 24.75-17.62 42.37Q764.75-80 740-80H220Zm0-60h520v-434H220v434Zm314.5-162.03Q557-324.06 557-355q0-30-22.67-54.5t-54.5-24.5q-31.83 0-54.33 24.5t-22.5 55q0 30.5 22.67 52.5t54.5 22q31.83 0 54.33-22.03ZM350-634h260v-96q0-54.17-37.88-92.08-37.88-37.92-92-37.92T388-822.08q-38 37.91-38 92.08v96ZM220-140v-434 434Z",
  lock_open: "M220-634h390v-96q0-54.17-37.88-92.08-37.88-37.92-92-37.92T388-822.08q-38 37.91-38 92.08h-60q0-79 55.61-134.5 55.6-55.5 134.5-55.5 78.89 0 134.39 55.58Q670-808.85 670-730v96h70q24.75 0 42.38 17.62Q800-598.75 800-574v434q0 24.75-17.62 42.37Q764.75-80 740-80H220q-24.75 0-42.37-17.63Q160-115.25 160-140v-434q0-24.75 17.63-42.38Q195.25-634 220-634Zm0 494h520v-434H220v434Zm314.5-162.03Q557-324.06 557-355q0-30-22.67-54.5t-54.5-24.5q-31.83 0-54.33 24.5t-22.5 55q0 30.5 22.67 52.5t54.5 22q31.83 0 54.33-22.03ZM220-140v-434 434Z",
  flag: "M200-120v-680h343l19 86h238v370H544l-18.93-85H260v309h-60Zm300-452Zm95 168h145v-250H511l-19-86H260v251h316l19 85Z",
  download: "M480-313 287-506l43-43 120 120v-371h60v371l120-120 43 43-193 193ZM220-160q-24 0-42-18t-18-42v-143h60v143h520v-143h60v143q0 24-18 42t-42 18H220Z",
  print: "M658-648v-132H302v132h-60v-192h476v192h-60Zm-518 60h680-680Zm599 95q12 0 21-9t9-21q0-12-9-21t-21-9q-12 0-21 9t-9 21q0 12 9 21t21 9Zm-81 313v-192H302v192h356Zm60 60H242v-176H80v-246q0-45.05 30.5-75.53Q141-648 186-648h588q45.05 0 75.53 30.47Q880-587.05 880-542v246H718v176Zm102-236v-186.21Q820-562 806.78-575q-13.23-13-32.78-13H186q-19.55 0-32.77 13.22Q140-561.55 140-542v186h102v-76h476v76h102Z",
  content_copy: "M300-200q-24 0-42-18t-18-42v-560q0-24 18-42t42-18h440q24 0 42 18t18 42v560q0 24-18 42t-42 18H300Zm0-60h440v-560H300v560ZM180-80q-24 0-42-18t-18-42v-620h60v620h500v60H180Zm120-180v-560 560Z",
  visibility: "M600.5-379.5Q650-429 650-500t-49.5-120.5Q551-670 480-670t-120.5 49.5Q310-571 310-500t49.5 120.5Q409-330 480-330t120.5-49.5Zm-200-41Q368-453 368-500t32.5-79.5Q433-612 480-612t79.5 32.5Q592-547 592-500t-32.5 79.5Q527-388 480-388t-79.5-32.5ZM216-283Q98-366 40-500q58-134 176-217t264-83q146 0 264 83t176 217q-58 134-176 217t-264 83q-146 0-264-83Zm264-217Zm222.5 174.5Q804-391 857-500q-53-109-154.5-174.5T480-740q-121 0-222.5 65.5T102-500q54 109 155.5 174.5T480-260q121 0 222.5-65.5Z",
  visibility_off: "m629-419-44-44q26-71-27-118t-115-24l-44-44q17-11 38-16t43-5q71 0 120.5 49.5T650-500q0 22-5.5 43.5T629-419Zm129 129-40-40q49-36 85.5-80.5T857-500q-50-111-150-175.5T490-740q-42 0-86 8t-69 19l-46-47q35-16 89.5-28T485-800q143 0 261.5 81.5T920-500q-26 64-67 117t-95 93Zm58 226L648-229q-35 14-79 21.5t-89 7.5q-146 0-265-81.5T40-500q20-52 55.5-101.5T182-696L56-822l42-43 757 757-39 44ZM223-654q-37 27-71.5 71T102-500q51 111 153.5 175.5T488-260q33 0 65-4t48-12l-64-64q-11 5-27 7.5t-30 2.5q-70 0-120-49t-50-121q0-15 2.5-30t7.5-27l-97-97Zm305 142Zm-116 58Z",
  history_edu: "M321-160q-24 0-42-18t-18-42v-100h124v-127q-38 3-76-10.5T241-500v-58h-50L60-689q36-34 86-55.5T248-766q30 0 68.5 9.5T385-726v-74h455v535q0 44-30.5 74.5T735-160H321Zm124-160h245v55q0 20 12.5 32.5T735-220q20 0 32.5-12.5T780-265v-475H445v57l241 241v43h-43L517-525l-17 20q-13 15-26 23t-29 15v147ZM218-618h83v89q17 11 33.5 16.5T368-507q25 0 51-13.5t38-27.5l17-20-69-69q-32-32-72-50.5T248-706q-27 0-49 6.5T154-682l64 64Zm412 358H321v40h323q-6-6-10-16.5t-4-23.5Zm-309 40v-40 40Z",
  co_present: "M860-131v-649H100v320H40v-320q0-25 17.63-42.5Q75.25-840 100-840h760q24.75 0 42.38 17.62Q920-804.75 920-780v580q0 26-17 45.5T860-131ZM252-443q-42-42-42-108t42-108q42-42 108-42t108 42q42 42 42 108t-42 108q-42 42-108 42t-108-42Zm172.5-43.5Q450-512 450-551t-25.5-64.5Q399-641 360-641t-64.5 25.5Q270-590 270-551t25.5 64.5Q321-461 360-461t64.5-25.5ZM40-80v-94q0-38 19-65t49-41q67-30 128.5-45T360-340q62 0 123 15.5t127.92 44.69q31.3 14.13 50.19 40.97Q680-212 680-174v94H40Zm60-60h520v-34q0-16-9.5-30.5T587-226q-64-31-117-42.5T360-280q-57 0-111 11.5T132-226q-14 7-23 21.5t-9 30.5v34Zm260-411Zm0 411Z",
  info: "M453-280h60v-240h-60v240Zm50.5-323.2q9.5-9.2 9.5-22.8 0-14.45-9.48-24.22-9.48-9.78-23.5-9.78t-23.52 9.78Q447-640.45 447-626q0 13.6 9.48 22.8 9.48 9.2 23.5 9.2t23.52-9.2ZM480.27-80q-82.74 0-155.5-31.5Q252-143 197.5-197.5t-86-127.34Q80-397.68 80-480.5t31.5-155.66Q143-709 197.5-763t127.34-85.5Q397.68-880 480.5-880t155.66 31.5Q709-817 763-763t85.5 127Q880-563 880-480.27q0 82.74-31.5 155.5Q817-252 763-197.68q-54 54.31-127 86Q563-80 480.27-80Zm.23-60Q622-140 721-239.5t99-241Q820-622 721.19-721T480-820q-141 0-240.5 98.81T140-480q0 141 99.5 240.5t241 99.5Zm-.5-340Z",
  send: "M120-160v-640l760 320-760 320Zm60-93 544-227-544-230v168l242 62-242 60v167Zm0 0v-457 457Z",
  check: "M378-246 154-470l43-43 181 181 384-384 43 43-427 427Z",
  link: "M450-280H280q-83 0-141.5-58.5T80-480q0-83 58.5-141.5T280-680h170v60H280q-58.33 0-99.17 40.76-40.83 40.77-40.83 99Q140-422 180.83-381q40.84 41 99.17 41h170v60ZM325-450v-60h310v60H325Zm185 170v-60h170q58.33 0 99.17-40.76 40.83-40.77 40.83-99Q820-538 779.17-579q-40.84-41-99.17-41H510v-60h170q83 0 141.5 58.5T880-480q0 83-58.5 141.5T680-280H510Z"
};

window.addEventListener("storage", (e) => {
  if (e.key === SESSION_KEY) return location.reload();
  if (e.key !== DB_KEY) return;
  db = loadDb();
  me = currentUser();
  if (!$("main [data-form]") && !$("dialog[open]")) render();
});
window.addEventListener("pageshow", (e) => { if (e.persisted) location.reload(); });

start();
