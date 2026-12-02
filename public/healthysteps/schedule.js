/* Healthy Steps practice data, shared by the one-pager (schedule), edit/ (editing screens) and join/
   (sign-up). The editor saves to localStorage under KEY; everything else reads it and falls back to
   the same defaults, so an edit in edit/ shows up on the schedule. Defaults live only here.

   Sample dates are worked out from today, so the practice copy always shows future dates on the
   right weekdays. dow: 0 = Sunday ... 6 = Saturday. */
(function () {
  "use strict";
  var KEY = "hs-edit-demo-v1";

  function iso(d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function parse(s) { var p = String(s).split("-"); return new Date(+p[0], +p[1] - 1, +p[2], 12); }
  function nextDow(dow, minDaysAhead) { var d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + minDaysAhead); while (d.getDay() !== dow) d.setDate(d.getDate() + 1); return d; }
  function plusDays(d, n) { var x = new Date(d); x.setDate(x.getDate() + n); return x; }
  /* Classes run on Pacific time, so "today" and the 8:30 cutoff use Chico's clock, not the visitor's. */
  function pacificNow() {
    var p = {};
    new Intl.DateTimeFormat("en-US", { timeZone: "America/Los_Angeles", year: "numeric", month: "2-digit", day: "2-digit",
      hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
    return { date: p.year + "-" + p.month + "-" + p.day, minutes: (+p.hour % 24) * 60 + (+p.minute) };
  }
  function today() { return pacificNow().date; }
  function nice(s) { return parse(s).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }); }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }

  function defaults() {
    var breakMon = nextDow(1, 7), firstSat = nextDow(6, 1);
    return {
      notice: { on: true, noClasses: true, until: iso(plusDays(breakMon, 4)),
        text: "No classes the week of " + breakMon.toLocaleDateString("en-US", { month: "long", day: "numeric" }) + ". See you the week after!" },
      classes: [
        { id: "zoom", name: "Healthy Steps on Zoom", place: "On Zoom", where: "From your own living room",
          when: "Tuesday & Thursday, 8:30–9:30 am", cost: "$12 drop-in or $50 a month", dates: [], show: true },
        { id: "move-feel", name: "Move and Feel Better", place: "In Chico", where: "Lakeside Pavilion, 2565 California Park Dr",
          when: "Tuesday & Thursday, 10:15–11:15 am", cost: "$64 for 4 weeks (8 classes)", dates: [iso(nextDow(2, 21))], show: true,
          datesLabel: "Next session starts" },
        { id: "thrive", name: "Move and Thrive", place: "In Chico", where: "Enloe Cancer Center, 265 Cohasset Rd",
          when: "Mondays 4:00 pm, Wednesdays 2:30 pm", cost: "No cost", dates: [], show: true },
        { id: "beat", name: "Balance with a Beat", place: "In Chico", where: "Westmont Senior Living, 2750 Sierra Sunrise Terrace",
          when: "A few times a month", cost: "Free, just show up", dates: [iso(firstSat), iso(plusDays(firstSat, 7)), iso(plusDays(firstSat, 14))], show: true,
          datesLabel: "Next dates" }
      ],
      photos: [
        { src: "../img/dance-floor.jpg", alt: "Students dancing at Lakeside Pavilion" },
        { src: "../img/zoom-teaparty.jpg", alt: "Zoom class tea party" },
        { src: "../img/class-lakeside.jpg", alt: "Stretching together in class" },
        { src: "../img/zoom-birthday.jpg", alt: "Zoom class birthday" },
        { src: "../img/zoom-class.jpg", alt: "Smiling faces on Zoom" },
        { src: "../img/custard-tart.jpg", alt: "Custard Tart the cat" }
      ],
      quotes: [
        { text: "I acquired balance, strength and community.", who: "Donna L." },
        { text: "I always feel so much better when we have completed a class.", who: "Stephaney H., since 2020" },
        { text: "Not only did we exercise, but we became like a close family.", who: "Eleanor A." },
        { text: "It helps with the physical challenges of recovery and gives a comfortable network of support.", who: "Dr. Jason Gonzales, DC" }
      ],
      contact: { phone: "530-228-4753", email: "healthystepswithmjb@gmail.com", facebook: "https://www.facebook.com/healthystepswithmjb" }
    };
  }

  function load() {
    var base = defaults();
    try {
      var s = localStorage.getItem(KEY), d = s && JSON.parse(s);
      if (d && typeof d === "object") {
        // Any part that's missing or the wrong shape comes from the defaults, so a partial save can't break a page.
        Object.keys(base).forEach(function (k) { if (Array.isArray(base[k]) ? !Array.isArray(d[k]) : (!d[k] || typeof d[k] !== "object")) d[k] = base[k]; });
        d.notice.text = String(d.notice.text || "");
        // Saves from before the "No classes that week" switch have no noClasses. Back then a dated
        // notice was a week off, so keep it one; otherwise the banner says "no classes" over a full week.
        if (typeof d.notice.noClasses !== "boolean") d.notice.noClasses = !!d.notice.until;
        return d;
      }
    } catch (e) {}
    return base;
  }

  function noticeLive(st) { var n = st.notice; return !!(n && n.on && String(n.text || "").trim() && (!n.until || n.until >= today())); }

  /* A week off: only when Mary Jo ticks "No classes that week" on a live notice. Then the 7 days
     ending on the take-down date come off the Zoom schedule. Other notices never remove classes. */
  function onBreak(st, day) { return breakCovers(st.notice, day) && noticeLive(st); }
  function breakCovers(n, day) {
    if (!n || !n.noClasses || !n.until) return false;
    return day <= n.until && day > iso(plusDays(parse(n.until), -7));
  }

  /* Specific dates an in-person class has, from today on. */
  function upcoming(c) { var t = today(); return (c.dates || []).filter(function (d) { return d && d >= t; }).sort(); }

  /* The Zoom class is a standing Tue & Thu 8:30 am pattern, so its dates are generated, not stored.
     Today counts until class starts at 8:30 Pacific. Break-week dates are skipped. */
  function zoomDates(st, count) {
    var out = [], now = pacificNow(), d = parse(now.date);
    if (now.minutes >= 8 * 60 + 30) d.setDate(d.getDate() + 1);
    for (var i = 0; out.length < (count || 6) && i < 60; i++) {
      var day = d.getDay(), s = iso(d);
      if ((day === 2 || day === 4) && !onBreak(st, s)) out.push(s);
      d.setDate(d.getDate() + 1);
    }
    return out;
  }

  function zoomClass(st) { return st.classes.filter(function (c) { return c.id === "zoom" && c.show; })[0] || null; }

  function telHref(phone) { return "tel:" + String(phone || "").replace(/[^0-9+]/g, ""); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  window.HSData = {
    KEY: KEY, ZOOM_TIME: "8:30–9:30 am", defaults: defaults, load: load, clone: clone, iso: iso, parse: parse, today: today, nice: nice,
    noticeLive: noticeLive, onBreak: onBreak, breakCovers: breakCovers, upcoming: upcoming, zoomDates: zoomDates, zoomClass: zoomClass,
    telHref: telHref, esc: esc
  };
})();
