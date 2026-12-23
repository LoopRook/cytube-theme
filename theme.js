/* LAMPLIGHT: a CyTube theme with a shared wheel, room modes and a picture over the video. Goes with theme.css.

   ==================== SETTINGS YOU CAN CHANGE ==================== */
var LAMPLIGHT_SETTINGS = {

  // Who may do what. Use "everyone", "members" (people with an account) or "moderators".
  WHO_CAN_SPIN: "everyone",             // spin the wheel
  WHO_CAN_EDIT_THE_WHEEL: "everyone",   // add and remove picks
  WHO_CAN_SWITCH_MODES: "everyone",     // turn anime night on or off for the whole room
  WHO_CAN_SWITCH_OVERLAYS: "everyone",  // put a picture over the video for the whole room

  // The wheel
  SPIN_SECONDS: 7,                      // how long a spin lasts (each one varies by up to half a second)
  OPENS_FOR_EVERYONE: true,             // when someone spins, the wheel opens on every screen
  CLOSES_AFTER_SECONDS: 14,             // ...and closes by itself this long after the winner (0 = stays open)
  SOUND_ON: true,                       // everyone can mute it for themselves
  WHEEL_LOOK: "dial",                   // the look people start with: "dial" (Quiet dial) or "close" (Close-up). Each person can switch their own

  // The room remembers its mode in the channel's message (MOTD), as an invisible tag, whenever somebody allowed
  // to edit that message is in the room. Set to false and the script never touches your message.
  REMEMBER_IN_MOTD: true,

  // Room modes. To add your own pictures, put an https address between the quotes. Empty = the built-in drawing.
  MODES: {
    anime: {
      name: "Anime night",
      overlay: null,                    // null = leave the overlay alone, "show" or "big" = also turn on that one (see OVERLAYS), "" = turn it off
      pictures: {
        backdrop: "",                   // behind the video and panels; shows in the space around the video. 1920 x 1080 or larger
        banner: "",                     // across the top of the playlist. About 800 x 300, it fades out downwards
        corner: "",                     // bottom right of the playlist, behind the titles. A see-through PNG looks best, about 600 x 480
        wheel: ""                       // behind the wheel. 1920 x 1080, quiet in the middle
      }
    }
  },

  // Pictures over the video. Use a see-through PNG or SVG of 1920 x 1080: it covers the video exactly, at every size.
  // A picture is a file name in PICTURES_FROM, or a full https address.
  OVERLAYS: {
    show: { name: "MST3K silhouettes", about: "As on the show", picture: "mst-a.png" },
    big: { name: "MST3K big silhouettes", about: "Same seats, larger figures", picture: "mst-c.png" }
  },
  PICTURES_FROM: ""                     // the folder with those files, as an https address. Empty = the folder theme.js itself came from
};
/* ==================== END OF SETTINGS ====================

   How the room stays in step. There is no server of ours, so everything travels as ordinary chat sentences:
     "added Paddington 2 to the wheel", "took Kaz off the wheel", "is spinning the wheel: Ann, Bob, Cy",
     "The wheel picked Bob!", "turned on Anime night".
   CyTube's server hands every message to everyone in the same order, so every screen applies the same changes in the
   same order and ends up with the same list, even when two people edit at once.
   The winner comes from the time CyTube's server stamps on the "is spinning" message. The person spinning can't know
   that time until the message is already in front of everybody.
   Someone who arrives later asks quietly (their away light flicks on and off, which only this script notices) and
   one person already here answers them with private messages the script hides. Until that answer is in, a newcomer's
   screen starts no spin and shows none as real, because anyone can type a line that looks like one. If someone does
   spin a list the room doesn't have, one of the others says so in chat ("says Ines's spin didn't count, because ...")
   and Ines's screen calls the spin off before it stops. */
(function () {
  "use strict";
  if (window.LAMPLIGHT) return;
  // CyTube takes the script tag out of the page as soon as it has run, so its address has to be read now
  var FROM = (document.currentScript || document.querySelector('script[src*="theme.js"]') || {}).src || (document.getElementById("chanexternalcss") || {}).href || document.baseURI;
  var S = LAMPLIGHT_SETTINGS, $ = window.jQuery, body = document.body, root = document.documentElement;
  var WHEEL = "\uD83C\uDFA1", ROOM = "\uD83C\uDFA8", SEP = " \u2022 ", SECRET = "lamplight:", MAX = 100, LONGEST = 110;
  var calm = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ===== small helpers ===== */
  function id(x) { return document.getElementById(x); }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function fill(node, kids) { node.textContent = ""; [].concat(kids).forEach(function (k) { if (k != null) node.append(k); }); return node; }
  function button(cls, text, fn, label) {
    var b = el("button", cls, text); b.type = "button"; b.addEventListener("click", fn);
    if (label) { b.title = label; b.setAttribute("aria-label", label); }
    return b;
  }
  function icon(n) { return el("i", "ll-i ll-i-" + n); }
  function load(k, def) { try { var v = JSON.parse(localStorage.getItem("lamplight_" + k)); return v == null ? def : v; } catch (e) { return def; } }
  function store(k, v) { try { localStorage.setItem("lamplight_" + k, JSON.stringify(v)); } catch (e) { /* private window */ } }
  function bare() { return Object.create(null); } // people's names are used as keys, and somebody may be called "constructor"
  function has(set, k) { return Object.prototype.hasOwnProperty.call(set, k); }
  function low(s) { return String(s).toLowerCase(); }
  function same(a, b) { return low(a) === low(b); }
  function count(n, one) { return n + " " + one + (n === 1 ? "" : "s"); }
  function cut(s, n) { return s.length <= n ? s : s.slice(0, n - 1).replace(/[\uD800-\uDBFF]$/, "").trim() + "\u2026"; }
  function clean(s) { return cut(String(s).replace(/[\u0000-\u001f\s]+/g, " ").replace(/\u2022/g, "\u00B7").trim(), LONGEST); }

  /* ===== who may do what =====
     Ranks come from CyTube's server (the user list, and the name colour it only passes on when it is true). */
  var NEED = { everyone: 0, members: 1, moderators: 2 };
  function need(what) { var v = S[what]; return typeof v === "number" ? v : NEED[v] == null ? 2 : NEED[v]; }
  function rankOf(name, flair) {
    var u = window.findUserlistItem && window.findUserlistItem(name);
    return Math.max(+flair || 0, u ? +u.data("rank") || 0 : 0);
  }
  function named() { return !!CLIENT.name && CLIENT.rank >= 0 && CLIENT.logged_in !== false; }
  function may(what) { return named() && CLIENT.rank >= need(what) && window.hasPermission("chat"); }

  /* ===== sending chat lines =====
     One at a time: the next goes out when the last has come back, which also keeps inside CyTube's chat limit. */
  var out = [], waiting = null, sentAt = 0;
  function say(msg, opt) { out.push($.extend({ msg: msg, tries: 0 }, opt)); pump(); }
  function pump() {
    if (waiting || !out.length) return;
    waiting = out.shift();
    // CyTube takes 20 lines at once and then 10 a second, so a long list slows down before it is told to
    var soonest = used < 18 ? 0 : 130 - (performance.now() - sentAt);
    if (soonest > 0) waiting.timer = setTimeout(send, soonest); else send();
  }
  function send() {
    var w = waiting;
    if (!w) return;
    w.sent = true; sentAt = performance.now();
    socket.emit("chatMsg", { msg: w.msg, meta: CLIENT.rank >= 2 ? { modflair: CLIENT.rank } : {} });
    clearTimeout(w.timer);
    w.timer = setTimeout(function () { if (waiting !== w) return; if (++w.tries > 2) giveUp("Chat didn't take that. You may be muted or offline."); else send(); }, 3500);
  }
  function giveUp(why) { var w = waiting; if (w) clearTimeout(w.timer); waiting = null; out = []; pending = []; wheel.busy = false; wheel.tell(why); wheel.refresh(); }
  function heard(user, text) {
    var a = parse(text), b = waiting && parse(waiting.msg);
    if (!waiting || !waiting.sent || !same(user, CLIENT.name) || !(text === waiting.msg || a && b && a.kind === b.kind)) return;
    clearTimeout(waiting.timer); waiting = null; pump();
  }

  /* CyTube's default chat filters turn pairs of * _ ` ~~ into formatting, so those are swapped for lookalikes, but only
     when a line really holds a pair. */
  var SWAP = [["*", "\u2217"], ["_", "\u02CD"], ["`", "\u02CB"], ["~", "\u223C"]];
  function enc(line) { SWAP.forEach(function (p) { var b = line.split(p[0]); if (b.length > 2) line = b.join(p[1]); }); return line; }
  function dec(line) { SWAP.forEach(function (p) { line = line.split(p[1]).join(p[0]); }); return line; }
  function plain(html) {
    var d = new DOMParser().parseFromString(html, "text/html");
    d.querySelectorAll("img").forEach(function (i) { i.replaceWith(i.title || i.alt || ""); });
    return d.body.textContent.trim();
  }
  function room() { var c = id("chatline"); return Math.min(c && c.maxLength > 0 ? c.maxLength : 320, 1000); }
  // split a list of picks over as few lines as will hold it
  function lines(before, items, after) {
    var space = room() - before.length - after.length - 4, rows = [""];
    items.forEach(function (t) {
      var last = rows[rows.length - 1], next = last ? last + SEP + t : t;
      if (next.length > space && last) rows.push(t); else rows[rows.length - 1] = next;
    });
    return rows.map(function (r) { return enc(before + r + after); });
  }

  /* ===== reading chat lines ===== */
  function parse(raw) {
    var m, t;
    if (raw.indexOf(ROOM) === 0) {
      t = raw.slice(ROOM.length).trim();
      if ((m = /^turned on (.+)$/.exec(t))) return byName(S.MODES, m[1], "mode");
      if (t === "switched back to the everyday look") return { kind: "mode", key: "" };
      if ((m = /^put (.+) over the video$/.exec(t))) return byName(S.OVERLAYS, m[1], "over");
      if (t === "took the picture off the video") return { kind: "over", key: "" };
      return null;
    }
    if (raw.indexOf(WHEEL) !== 0) return /^\W*the wheel (has )?(picked|landed on|chose)\b/i.test(raw) ? { kind: "odd" } : null;
    t = dec(raw.slice(WHEEL.length).trim());
    if (t === "cleared the wheel") return { kind: "clear" };
    if ((m = /^added (.+) to the wheel$/.exec(t))) return { kind: "add", items: m[1].split(SEP) };
    if ((m = /^(?:took (.+) off and )?is spinning the wheel: (.+)$/.exec(t))) return { kind: "spin", off: m[1], names: m[2].split(SEP) };
    if ((m = /^(?:took (.+) off and )?is spinning the wheel with (\d+) picks \(list no\. (\d+)\)$/.exec(t))) return { kind: "spin", off: m[1], n: +m[2], sum: m[3] };
    if ((m = /^took (.+) off the wheel$/.exec(t))) return { kind: "take", items: m[1].split(SEP) };
    if ((m = /^says (\S+)'s spin didn't count, because it wasn't the room's list$/.exec(t))) return { kind: "no", who: m[1] };
    if ((m = /^The wheel picked (.+)!$/.exec(t))) return { kind: "won", name: m[1] };
    return { kind: "odd" };
  }
  // The plain cinema seats are gone. Chat lines, the tag in the channel's message and settings that still name them mean "as on the show".
  var OLD = { "seats": "show", "cinema seats": "show" };
  function overKey(k) { return k && !has(S.OVERLAYS, k) && has(OLD, low(k)) ? OLD[low(k)] : k; }
  function byName(set, name, kind) {
    for (var k in set) if (same(set[k].name, name)) return { kind: kind, key: k };
    return kind === "over" && has(S.OVERLAYS, overKey(name)) ? { kind: kind, key: overKey(name) } : null;
  }
  var RULE = { add: "WHO_CAN_EDIT_THE_WHEEL", take: "WHO_CAN_EDIT_THE_WHEEL", clear: "WHO_CAN_EDIT_THE_WHEEL", spin: "WHO_CAN_SPIN", won: "WHO_CAN_SPIN", mode: "WHO_CAN_SWITCH_MODES", over: "WHO_CAN_SWITCH_OVERLAYS" };

  /* ===== the room's shared state ===== */
  var picks = [];            // [{ t: title, by: who added it }], the same on every screen
  var past = [];             // recent versions of the list, so a spin sent just before someone's edit still counts
  var stamp = 0;             // server time of the last change applied here
  var log = [];              // changes and spins heard while catching up, to lay over an answer that was sent before them
  var pending = [];          // my own picks that chat hasn't echoed yet
  var look = { mode: "", over: "" };
  var spin = null, results = [], missedOne = false;
  // How far this screen can trust its own list:
  var inStep = false;        // somebody here confirmed it, or there was nobody to ask
  var whole = false;         // I have seen every change since the wheel was last cleared, so it needs no confirming
  var had = false;           // I have been in step before, so I can help others even while I check again
  var vouched = false;       // somebody did confirm it, as opposed to me giving up asking
  var before = bare(), misses = 0; // people who were here before me and never confirmed my list; how often I asked in vain
  var since = 0, arrived = Date.now(); // from when this list has been watched without a break: copied along with the list, or else since I arrived
  function watched() { return since || arrived - (isFinite(lag) ? lag * 1000 : 0); } // in CyTube's time
  function unsure() { return !whole && Object.keys(before).length > 0; }
  // Somebody who runs this script was here before me and hasn't confirmed my list. The room's list may well be another
  // one, so I may not spin mine. People without the script have no list, so they never stand in the way.
  function blocked() { return !whole && Object.keys(before).some(function (k) { return known[k]; }); }
  function canAsk() { return named() && window.hasPermission("chat"); }
  function confirmed() { before = bare(); misses = 0; vouched = true; }

  function find(t) { for (var i = 0; i < picks.length; i++) if (same(picks[i].t, t)) return i; return -1; }
  function titles(list) { return (list || picks).map(function (p) { return p.t; }); }
  function sum(names) { var h = 7, s = low(names.join("\n")); for (var i = 0; i < s.length; i++) h = (Math.imul(h, 31) + s.charCodeAt(i)) | 0; return String((h >>> 0) % 9000 + 1000); }
  // how a spin names the picks: all of them on one line where they fit, shortened if need be; otherwise a count and a check number
  function spoken(names, head) {
    var space = room() - head.length - 21;
    for (var cap = LONGEST; cap >= 14; cap -= 4) { var s = names.map(function (n) { return cut(n, cap); }); if (s.join(SEP).length <= space && new Set(s.map(low)).size === s.length) return s; }
    return null;
  }
  function spinLine(names, off) {
    var head = WHEEL + " " + (off ? "took " + off + " off and " : "") + "is spinning the wheel", s = names.length && spoken(names, head);
    return enc(s ? head + ": " + s.join(SEP) : head + " with " + names.length + " picks (list no. " + sum(names) + ")");
  }
  function change(m, user, time) {
    past.push({ until: time, list: picks.slice() });
    past = past.filter(function (p) { return p.until > time - 6000; }).slice(-12);
    if (m.kind === "clear") { picks = []; whole = true; confirmed(); }
    if (m.kind === "add") m.items.map(clean).forEach(function (t) { if (t && find(t) < 0 && picks.length < MAX) picks.push({ t: t, by: user }); });
    if (m.kind === "take") m.items.forEach(function (t) { var i = find(clean(t)); if (i >= 0) picks.splice(i, 1); });
    stamp = Math.max(stamp, time || 0);
    keepCopy();
  }
  function keepCopy() { if (picks.length) store("last", { picks: picks, when: Date.now() }); }

  // Which version of the list does a spin line describe? Everybody checks the same recent versions and finds the same one.
  function listFor(m, time) {
    var tries = [picks].concat(past.filter(function (p) { return p.until > time - 5000; }).reverse().map(function (p) { return p.list; }));
    for (var i = 0; i < tries.length; i++) {
      var names = titles(tries[i]);
      if (m.off) names = names.filter(function (n) { return !same(n, m.off); });
      if (m.names ? m.names.length === names.length && m.names.every(function (n, j) { return n === names[j] || (/\u2026$/.test(n) && low(names[j]).indexOf(low(n.slice(0, -1))) === 0); }) : m.n === names.length && m.sum === sum(names)) return names;
    }
    return null;
  }

  /* ===== one server time, one result ===== */
  function randoms(seed) {
    var h = 2166136261, i;
    for (i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
    return function () {
      h = (h + 0x6D2B79F5) | 0;
      var t = Math.imul(h ^ (h >>> 15), 1 | h);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  var TAU = Math.PI * 2, WINDUP = 0.45, BACK = 0.14, RAMP = 0.06, DRAG = 1.9, SETTLE = 0.75;
  // Who wins and when the wheel stops. Nothing here depends on the look, so every screen agrees on both.
  function plan(time, n) {
    var r = randoms("lamplight" + time), winner = Math.floor(r() * n), at = 0.1 + r() * 0.8;
    r(); // once chose the number of turns. Still drawn, so a screen with an older copy of this script stops at the same moment
    return { winner: winner, at: at, secs: Math.max(1.5, S.SPIN_SECONDS) + r() * 0.5 };
  }
  // How one look gets there: always onto the same winner, always in the same time
  function route(p, n, f) {
    var seg = TAU / n, turns = f.turns(n, p.winner), to = TAU * turns - (p.winner + p.at) * seg;
    // the last moment: click home to the middle of the slice, or run a hair past and rock back, never leaving the slice
    return { secs: p.secs, from: -seg / 2, run: f.detent ? to : to + Math.min(0.045, p.at * seg * 0.55), to: f.detent ? TAU * turns - (p.winner + 0.5) * seg : to, back: Math.min(BACK, seg * 0.45) };
  }
  function angleAt(p, t) { // pulled back a touch, let go, a long run-down like a heavy wheel, then it settles
    if (t >= p.secs) return p.to;
    if (t < WINDUP) return p.from - p.back * Math.sin(Math.PI / 2 * Math.max(0, t) / WINDUP);
    if (t > p.secs - SETTLE) return p.run + (p.to - p.run) * KIT.smooth((t - p.secs + SETTLE) / SETTLE);
    var u = (t - WINDUP) / (p.secs - SETTLE - WINDUP), k = DRAG + 1, a = RAMP / 2, b = (1 - RAMP) / k;
    var s = u < RAMP ? u * u / (2 * RAMP) : a + b * (1 - Math.pow((1 - u) / (1 - RAMP), k));
    return p.from - p.back + (p.run - p.from + p.back) * s / (a + b);
  }
  function under(angle, n) { return Math.floor((((-angle) % TAU) + TAU) % TAU / (TAU / n)) % n; }

  /* ===== following along =====
     Returns "ok" (a real line, folded into the tidy note), or "fake" (looks like ours but isn't), or null (ordinary chat). */
  function follow(user, flair, text, time) {
    var m = parse(text);
    if (!m) return null;
    if (m.kind === "no") return turnedDown(user, m.who);
    if (m.kind === "odd" || rankOf(user, flair) < need(RULE[m.kind])) return "fake";
    if (m.kind === "mode" || m.kind === "over") { setLook(m.kind, m.key, time); letGo = false; note(user, m); remember(); earlier(user); return "ok"; }
    if (m.kind === "won") return result(user, m);
    if (m.kind === "spin") return start(user, m, time);
    keep({ m: m, user: user, time: time });
    change(m, user, time);
    if (same(user, CLIENT.name)) pending = pending.filter(function (p) { return find(p) < 0; });
    note(user, m); wheel.changed(); earlier(user);
    return "ok";
  }
  function keep(x) { log.push(x); if (log.length > 300) log.shift(); }
  // Somebody who was here before me runs this script after all, so they can tell me the room's list
  function earlier(user) { if (before[low(user)] && !whole) askAgain(); }

  // A spin counts only if it names the list this screen can trust. Until there is one, the spin waits (see "catching up").
  function ends(time) { return time + plan(time, 2).secs * 1000 + 400; }
  function clock() { return Date.now() - (isFinite(lag) ? lag * 1000 : 0); } // about what CyTube's own clock says
  function hold(user, m, time) {
    keep({ m: m, user: user, time: time });
    note(user, { kind: "text", text: " is spinning the wheel. Checking the list with the room first" });
    return "ok";
  }
  function unheld() { return log.filter(function (x) { return x.m.kind === "spin" && !x.done; }); }
  function leftOut(user, time) { missedOne = true; note(user, { kind: "text", text: " spun the wheel " + (time > joinedAt ? "while you were arriving" : "before you got here") + ", not checked" }); }
  function start(user, m, time, late) {
    if (canAsk() && !inStep && !whole) return hold(user, m, time);
    if (spin && time < ends(spin.time) || time > roomSpin && time < ends(roomSpin)) { if (same(user, CLIENT.name)) wheel.idle("Somebody else spun first."); return "ok"; }
    var names = listFor(m, time), checked = inStep || whole;
    if (names && before[low(user)]) confirmed(); // we both have the same list
    if (!names && before[low(user)] && !whole && askAgain()) return hold(user, m, time);
    if (!names && checked && before[low(user)] && !whole) { leftOut(user, time); return "ok"; } // they may well be the one who's right
    if (!names && checked) { // this spin isn't of the room's wheel
      note(user, { kind: "text", text: " spun a list that doesn't match the room's, so it doesn't count" });
      if (same(user, CLIENT.name)) wheel.idle("The list moved while you spun. Try again."); else turnDown(user);
      return "ok";
    }
    if (!names) names = m.names || null;
    if (m.off) { var off = { kind: "take", items: [m.off] }; keep({ m: off, user: user, time: time }); change(off, user, time); }
    var n = names ? names.length : m.n;
    if (n < 2 || n > MAX) return "fake";
    if (!names) { names = []; for (var i = 1; i <= n; i++) names.push("No. " + i); }
    // unchecked: only on a screen that can't ask (not signed in). It shows the spin, says so, and never passes the result on.
    spin = { by: user, mine: same(user, CLIENT.name), names: names, blank: !m.names && names[0] === "No. 1", time: time, plan: plan(time, n), unchecked: !checked, late: late != null }; missedOne = false;
    note(user, { kind: "spin", n: n });
    var gone = late != null ? late : Math.max(0, (Date.now() - time) / 1000 - lag);
    run(gone > spin.plan.secs + 3 ? spin.plan.secs : gone > 1.5 ? gone : 0);
    return "ok";
  }
  function run(gone) {
    var s = spin;
    s.t0 = performance.now() - gone * 1000;
    if (gone >= s.plan.secs) return finish(true);
    wheel.show(s);
    s.timer = setTimeout(function () { if (spin === s) finish(false); }, (s.plan.secs - gone) * 1000 + 100);
  }
  function finish(quiet) {
    var s = spin;
    if (!s || s.done) return;
    clearTimeout(s.timer);
    if (!s.unchecked && !whole && !vouched) { // no winner is shown while the room's list may be another one
      if (asking) { s.timer = setTimeout(function () { if (spin === s) finish(quiet); }, 250); return; }
      if (blocked()) return callOff("The room hasn't confirmed your list, so that spin doesn't count.");
    }
    s.done = true;
    s.name = s.told || s.names[s.plan.winner];
    if (!s.unchecked) { results.unshift(s.name); results = results.slice(0, 5); }
    note(s.by, { kind: "won", name: s.name, n: s.names.length, unchecked: s.unchecked });
    if (quiet) { wheel.refresh(); return; }
    var line = enc(WHEEL + " The wheel picked " + s.name + "!");
    if (s.unchecked) { /* never passed on */ }
    else if (s.mine) say(line, { won: true });
    else if (may("WHO_CAN_SPIN") && !s.late) {
      // if whoever spun has dropped out, somebody else posts the result for the people reading along in chat
      var queue = runners().filter(function (n) { return !same(n, s.by); });
      setTimeout(function () { if (!s.told) say(line, { won: true }); }, 4000 + 2500 * Math.max(0, queue.indexOf(low(CLIENT.name))));
    }
    wheel.win(s);
  }
  function callOff(msg) { // takes a spin back that the room doesn't share
    clearTimeout(spin.timer); if (spin.done && !spin.unchecked) results.shift();
    if (!spin.mine) missedOne = true;
    spin = null; wheel.cancel(msg);
  }
  /* A list nobody confirmed can still be spun when nobody seems to run this script. If somebody does after all, their
     screen says in chat that the spin didn't count, the moment they hear it and long before the wheel stops. Chat is
     what carries the spin itself, so this gets through whenever the spin does. */
  function turnDown(user) {
    var k = low(user), now = performance.now();
    if (before[k] || !inStep || !canAsk() || now - (turned[k] || -1e9) < 10000) return;
    turned[k] = now;
    var place = runners().filter(function (n) { return n !== k; }).indexOf(low(CLIENT.name));
    function tell() { if ((refused[k] || -1e9) < now) { out.unshift({ msg: enc(WHEEL + " says " + user + "'s spin didn't count, because it wasn't the room's list"), tries: 0 }); pump(); } }
    if (place < 1) tell(); else setTimeout(tell, Math.min(place, 6) * 700); // one is enough; the others step in if it doesn't come
  }
  function turnedDown(user, who) { // changes nothing for anybody whose own list is confirmed
    refused[low(who)] = performance.now();
    note(user, { kind: "text", text: " says " + who + "'s spin didn't count" });
    if (whole || vouched || same(user, who)) return "ok";
    var me = same(who, CLIENT.name), hit = !!spin && same(spin.by, who) && !(spin.done && clock() > ends(spin.time) + 5000);
    unheld().forEach(function (x) { if (same(x.user, who)) { x.done = hit = true; if (me) wheel.idle("That spin didn't count. Spin again."); } });
    if (!hit) return "ok";
    if (spin && same(spin.by, who)) callOff(me ? "The room has another list, so that spin didn't count. Fetching theirs." : "");
    if (canAsk() && !same(user, CLIENT.name)) { before[low(user)] = 1; ask(true); }
    return "ok";
  }
  function result(user, m) {
    if (unheld().length) return "old";
    if (missedOne && (!spin || spin.done)) { missedOne = false; return "old"; } // this wheel was already turning when I got here
    if (!spin) return "fake";
    if (spin.blank) { // I only know how many picks there were, so I take the word of whoever spun, and say so
      if (!same(user, spin.by)) return "fake";
      spin.told = m.name; if (spin.done) { spin.name = m.name; wheel.win(spin, true); } return "ok";
    }
    var due = spin.names[spin.plan.winner], head = due.replace(/\u2026$/, "");
    if (!same(m.name, due) && !(head !== due && low(m.name).indexOf(low(head)) === 0)) return "fake";
    spin.told = m.name;
    return "ok";
  }

  /* ===== catching up with the room ===== */
  var known = bare(), asking = null, askedAt = -1e9, away = bare(), lag = Infinity, answered = bare(), turned = bare(), refused = bare();
  var newest = 0;            // the latest server time heard
  var early = 0;
  var roomSpin = 0, hush = 0; // a spin the others are watching that I couldn't show; until when I shouldn't start one
  function runners() { // people here who are known to run this script, in an order everyone agrees on
    var here = people();
    return here.map(low).filter(function (n) { return known[n] || same(n, CLIENT.name); }).sort();
  }
  function people(notAway) {
    return $("#userlist .userlist_item").filter(function () { return !notAway || !($(this).data("meta") || {}).afk; }).map(function () { return $(this).data("name"); }).get().filter(Boolean);
  }
  // Two flips of the away light, faster than anyone could type them: "I'm new, what's on the wheel?"
  function knock() { spent(2); ["/afk", "/afk"].forEach(function (t) { socket.emit("chatMsg", { msg: t, meta: {} }); }); }
  function ask(again) {
    if (asking || inStep && !again || !canAsk()) return false;
    var others = people().length > 1;
    if (!people().some(function (n) { return same(n, CLIENT.name); }) && ++early < 30) { setTimeout(function () { ask(again); }, 300); return false; } // the user list isn't in yet
    asking = { n: 0, again: again, max: !others ? 0 : again ? 2 : runners().length > 1 ? 5 : 3, gap: again ? 1200 : 1800, heard: -1e9, until: performance.now() + 60000, from: bare() };
    inStep = false; wait(); wheel.refresh();
    return true;
  }
  function askAgain() { return !!asking || performance.now() - askedAt > 15000 && ask(true); }
  function wait() {
    var a = asking, now = performance.now();
    if (!a) return;
    if (now - a.heard < 5000 && now < a.until) { a.timer = setTimeout(wait, 500); return; } // an answer is on its way in
    if (a.spare) return accept(a.spare);
    if (a.n++ >= a.max) return alone();
    knock(); a.timer = setTimeout(wait, a.gap);
  }
  /* Nobody answered. Who is here decides what happens next:
     - nobody else: my list is the room's;
     - only people who don't seem to run this script: I can spin what chat showed me (and see turnDown);
     - somebody who does run it: no spinning until one of them answers. I keep asking, less and less often. */
  var retryTimer, retries = 0;
  function alone() {
    var again = asking && asking.again, here = bare();
    if (asking) clearTimeout(asking.timer); asking = null; if (again) askedAt = performance.now();
    people().forEach(function (n) { if (!same(n, CLIENT.name) && (!again || before[low(n)])) here[low(n)] = 1; });
    if (++misses > 2) Object.keys(here).forEach(function (k) { if (!known[k]) delete here[k]; });
    before = here;
    if (people().length < 2) whole = true;
    inStep = had = true;
    unheld().forEach(function (x) { x.done = true; leftOut(x.user, x.time); hush = Math.max(hush, performance.now() + ends(x.time) - clock()); if (same(x.user, CLIENT.name)) wheel.idle("That spin couldn't be checked with the room. Try again."); });
    remember(); wheel.refresh();
    clearTimeout(retryTimer);
    if (blocked()) retryTimer = setTimeout(retry, [1500 + Math.random() * 1500, 10000, 20000, 40000][retries++] || 60000);
  }
  function retry() { if (!inStep || !blocked()) return; if (spin && !spin.done) retryTimer = setTimeout(retry, 3000); else ask(true); }
  // whatever went wrong, nobody is left on "Catching up" with nothing on the way
  setInterval(function () { if (!inStep && !asking && canAsk() && performance.now() > 8000) ask(); }, 4000);
  function flipped(name, isAway) {
    var k = low(name), a = away[k] || (away[k] = { at: 0, was: null });
    if (a.was === null) { a.was = !!isAway; if (!isAway) return; a.at = performance.now(); return; }
    if (a.was === !!isAway) return;
    a.was = !!isAway;
    var now = performance.now(), quick = now - a.at < 700;
    a.at = now;
    if (!quick || same(name, CLIENT.name)) return;
    a.at = 0; known[k] = 1;
    if (!inStep && !had) return;
    // The first person on the shared order answers; if they don't, the question comes again and everybody does.
    // Someone whose own list was never confirmed lets the others go first.
    var again = now - (answered[k] || -1e9) < 6000, sure = inStep && !unsure(); answered[k] = now;
    var order = runners().filter(function (n) { return n !== k; }), place = order.indexOf(low(CLIENT.name));
    if (again || (sure ? place === 0 : order.length < 2)) setTimeout(function () { answer(name); }, Math.min(Math.max(place, 0), 6) * 60 + (sure ? 0 : 500));
  }

  /* Handing over the list. It goes as private messages, and CyTube counts those together with a person's chat lines:
     20 at once, then only 10 a second until they have been quiet for 2 seconds (src/channel/chat.js, MIN_ANTIFLOOD).
     So it goes in batches with a pause between them that clears the count, always leaving a few for the person to chat
     with. CyTube sends every private message back to its sender as well, which serves as the receipt: whatever has none
     is sent again. */
  var BATCH = 14, QUIET = 2150, jobs = [], flying = {}, used = 0, usedAt = -1e9, postTimer;
  function spent(n) { var now = performance.now(); if (now - usedAt > QUIET) used = 0; used += n; usedAt = now; }
  function answer(to) {
    var busy = jobs.slice(), now = performance.now(); for (var f in flying) busy.push(flying[f].job);
    if (busy.some(function (j) { return same(j.to, to) && now - j.at < 3500; })) return; // already on its way
    dropJobs(to); // or it got stuck, so start afresh
    var names = [], sure = inStep && !unsure();
    var data = JSON.stringify({ q: sure ? 1 : 0, w: names, l: picks.map(function (p) { var i = names.indexOf(p.by); if (i < 0) i = names.push(p.by) - 1; return [p.t, i]; }), t: stamp, e: watched(), h: newest, s: spin && !spin.unchecked ? spin.time : roomSpin, m: look.mode, o: look.over, a: [lookAt.mode, lookAt.over], k: runners(), r: results });
    var code = btoa(unescape(encodeURIComponent(data))), size = room() - 40, n = Math.ceil(code.length / size), tag = (sure ? "s" : "u") + Math.random().toString(36).slice(2, 6), left = [];
    for (var i = 0; i < n; i++) left.push({ key: tag + ":" + (i + 1), msg: SECRET + tag + ":" + (i + 1) + "/" + n + ":" + code.substr(i * size, size) });
    jobs.push({ to: to, left: left, at: now }); post();
  }
  function post() {
    if (!jobs.length || Object.keys(flying).length) return; // while parts are out, the timer that sends lost ones again stays set
    clearTimeout(postTimer);
    var free = performance.now() - usedAt > QUIET ? BATCH : BATCH - used;
    if (free < 1) { postTimer = setTimeout(post, QUIET + 50 - (performance.now() - usedAt)); return; }
    for (var n = 0; n < free && jobs.length; n++) { // everybody waiting gets a share of each batch
      var j = jobs.shift(), part = j.left.shift();
      flying[part.key] = { part: part, job: j }; spent(1);
      socket.emit("pm", { to: j.to, msg: part.msg, meta: {} });
      if (j.left.length) jobs.push(j);
    }
    postTimer = setTimeout(function () { // no receipt: back in the queue
      for (var k in flying) { var f = flying[k]; f.job.left.unshift(f.part); if (jobs.indexOf(f.job) < 0) jobs.push(f.job); }
      flying = {}; post();
    }, 5000);
  }
  // the next batch is timed from the last receipt, not from a chain of timers, which browsers slow right down in a hidden tab
  function receipt(text) {
    var m = /^lamplight:(\w+:\d+)\//.exec(text);
    if (!m || !flying[m[1]]) return;
    usedAt = flying[m[1]].job.at = performance.now(); delete flying[m[1]];
    if (!Object.keys(flying).length) { clearTimeout(postTimer); postTimer = setTimeout(post, used < BATCH ? 0 : QUIET + 50); }
  }
  function dropJobs(name) {
    jobs = name == null ? [] : jobs.filter(function (j) { return !same(j.to, name); });
    for (var k in flying) if (name == null || same(flying[k].job.to, name)) delete flying[k];
    if (jobs.length && !Object.keys(flying).length) { clearTimeout(postTimer); postTimer = setTimeout(post, 300); }
  }

  // A private message never changes anything by itself. A list is taken only while I'm asking for one, and no private
  // message can make me ask.
  var parts = {};
  function answerPart(from, text) {
    var m = /^lamplight:(\w+):(\d+)\/(\d+):([A-Za-z0-9+/=]+)$/.exec(text);
    if (!m || !asking || +m[3] > 400 || +m[2] < 1 || +m[2] > +m[3]) return;
    var k = low(from) + ":" + m[1], p = parts[k] = parts[k] || { sure: m[1][0] === "s", got: [] }, now = performance.now();
    if (!p.got[m[2] - 1]) { // a real answer comes in at several parts a second; a trickle doesn't keep me waiting
      var f = asking.from[low(from)] = asking.from[low(from)] || { at: now, n: 0 };
      if (++f.n >= (now - f.at) / 1000 - 8) asking.heard = now;
    }
    p.got[m[2] - 1] = m[4]; p.at = now;
    for (var i = 0; i < +m[3]; i++) if (!p.got[i]) return;
    delete parts[k];
    var d;
    try { d = JSON.parse(decodeURIComponent(escape(atob(p.got.join(""))))); } catch (e) { return; }
    if (!proper(d)) return; // anybody can send me anything: a broken answer is as good as none, and I go on asking
    known[low(from)] = 1;
    // from someone unsure themselves: only if nobody better is in the middle of answering
    if (!d.q) for (var o in parts) if (parts[o].sure && now - parts[o].at < 5000) { asking.spare = d; return; }
    accept(d);
  }
  function proper(d) {
    function text(x) { return typeof x === "string"; }
    function num(x) { return typeof x === "number" && isFinite(x) && x >= 0; }
    function listOf(x, ok) { return x == null || Array.isArray(x) && x.length <= 1000 && x.every(ok); }
    return !!d && typeof d === "object" && Array.isArray(d.l) && d.l.length <= MAX && d.l.every(function (p) { return Array.isArray(p) && text(p[0]) && (p[1] == null || num(p[1])); }) &&
      num(d.t) && [d.e, d.h, d.s].every(function (x) { return x == null || num(x); }) && [d.m, d.o].every(function (x) { return x == null || text(x); }) &&
      listOf(d.w, text) && listOf(d.k, text) && listOf(d.r, text) && listOf(d.a, num);
  }
  function accept(d) { try { adopt(d); } catch (e) { vouched = false; alone(); } }
  function adopt(d) {
    if (asking) clearTimeout(asking.timer); asking = null; askedAt = performance.now(); parts = {};
    // Two screens, neither of them sure: the one that heard the later change is right, or else the one that has been
    // watching for longer. Both sides work it out the same way, so both end up with the same list.
    var at = newest ? Math.min(d.t, newest) : d.t, from = d.e == null ? Infinity : +d.e, mine = whole || had && !d.q && (at < stamp || at === stamp && watched() <= from), seen = +d.h || 0, last = +d.s <= newest ? +d.s || 0 : 0, theirs = d.q || !mine;
    if (!mine) {
      picks = []; past = [];
      (d.l || []).slice(0, MAX).forEach(function (p) { var t = clean(p[0]); if (t && find(t) < 0) picks.push({ t: t, by: clean((d.w || [])[p[1]] || "").slice(0, 20) }); });
      stamp = at; since = from;
    }
    inStep = had = true; confirmed(); hush = 0;
    function drop() { // the room never took the spin this screen is showing
      callOff(spin.mine ? "Your list had fallen behind the room's. It's up to date now, so spin again." : "");
    }
    // an answer from before that spin can't say whether the room took it, but the list it brings can
    function doubt() { if (!mine && spin && spin.time > seen && !listFor({ names: spin.names }, spin.time)) drop(); }
    if (theirs && !whole && spin && seen >= spin.time && last < spin.time) drop();
    if (last && !(spin && spin.time === last)) roomSpin = last;
    log.slice().forEach(function (x) { // in the order they were heard
      if (spin && x.time > spin.time) doubt();
      if (x.m.kind !== "spin") { if (!mine && x.time >= at) change(x.m, x.user, x.time); return; }
      if (x.done) return;
      x.done = true;
      var ran = (clock() - x.time) / 1000, over = ran > plan(x.time, 2).secs, own = same(x.user, CLIENT.name);
      if (x.time === last ? !listFor(x.m, x.time) : theirs && seen >= x.time) { // not the room's spin, or I can't tell what was on it
        if (x.time === last) leftOut(x.user, x.time); else { missedOne = true; note(x.user, { kind: "text", text: " spun the wheel, but it didn't count" }); }
        if (own) wheel.idle("That spin didn't count. Spin again.");
      } else if (over) { leftOut(x.user, x.time); if (own) wheel.idle(""); }
      else start(x.user, x.m, x.time, Math.max(0, ran));
    });
    doubt();
    if (spin && spin.time === roomSpin) roomSpin = 0;
    if (roomSpin && clock() < ends(roomSpin) + 3000) missedOne = true; // its winner is real, I just didn't see it turn
    clearTimeout(retryTimer); retries = 0;
    (d.k || []).forEach(function (n) { known[low(n)] = 1; });
    if (!results.length) results = (d.r || []).map(clean).slice(0, 5);
    var then = (d.a || []).map(function (t) { return Math.min(+t || 0, newest); });
    mergeLook({ mode: d.m, over: d.o, at: { mode: then[0], over: then[1] } });
    keepCopy(); remember();
    pending = pending.filter(function (p) { return find(p) < 0; });
    wheel.changed();
  }

  /* ===== mode and overlay ===== */
  var lookAt = { mode: 0, over: 0 }; // the server time of the switch each one came from: the latest switch wins everywhere
  var over = el("div");
  over.id = "ll-over"; over.hidden = true;
  function mergeLook(t) { // what a hand-over or the channel message says, where it is at least as recent as what I know
    t.over = overKey(t.over);
    var newMode = t.at.mode >= lookAt.mode && t.at.mode && t.mode !== look.mode && (!t.mode || has(S.MODES, t.mode)), newOver = t.at.over >= lookAt.over && t.at.over && t.over !== look.over && (!t.over || has(S.OVERLAYS, t.over));
    if (newMode) setLook("mode", t.mode || "", t.at.mode, true);
    if (newOver) setLook("over", t.over || "", t.at.over);
  }
  function address(file) { try { return new URL(file, S.PICTURES_FROM ? S.PICTURES_FROM.replace(/\/*$/, "/") : FROM).href; } catch (e) { return file; } }
  function setLook(kind, key, at, keepOverlay) {
    lookAt[kind] = at;
    if (kind === "over") {
      look.over = key = overKey(key);
      var o = S.OVERLAYS[key];
      over.hidden = !o; over.style.backgroundImage = o && o.picture ? "url(" + JSON.stringify(address(o.picture)) + ")" : "";
    } else {
      if (look.mode) body.classList.remove("ll-mode-" + look.mode);
      look.mode = key;
      var m = S.MODES[key], art = m && m.pictures || {};
      if (key) body.classList.add("ll-mode-" + key);
      ["backdrop", "banner", "corner", "wheel"].forEach(function (slot) {
        if (art[slot]) body.style.setProperty("--art-" + slot, "url(" + JSON.stringify(art[slot]) + ")"); else body.style.removeProperty("--art-" + slot);
      });
      if (m && typeof m.overlay === "string" && !keepOverlay) setLook("over", m.overlay, at);
      wheel.repaint();
    }
    menus();
  }
  function switchLook(kind, key) {
    var set = kind === "mode" ? S.MODES : S.OVERLAYS;
    if (kind === "over") key = overKey(key);
    if (look[kind] === key || !may(RULE[kind])) return;
    say(ROOM + " " + (kind === "mode" ? (key ? "turned on " + set[key].name : "switched back to the everyday look") : (key ? "put " + set[key].name + " over the video" : "took the picture off the video")));
  }

  /* The channel message is the one thing an unattended room keeps, so the mode is tucked in there as an invisible tag:
     <span class="ll-keep ll-m-anime ll-o-show ll-t-..."></span>, the last part being when it was switched. Only people
     CyTube allows to edit the message can write it, and several of them may be here at once:
     - They take turns, and whoever finds the right tag already there does nothing.
     - If two disagree, the later switch wins on both screens, so they can't keep undoing each other.
     - CyTube can only replace the whole message. If somebody's edit slips in just before mine lands, my own copy coming
       back tells me so, and I put their words back at once. */
  var TAG = /\s*<span class="ll-keep[^"]*">\s*<\/span>/g, keepTimer, writes = [], letGo = false, mineOut = null, oldTexts = [];
  function untag(html) { return String(html || "").replace(TAG, ""); }
  function tagged(html) {
    var t = /class="ll-keep([^"]*)"/.exec(html || ""); if (!t) return null;
    var m = / ll-m-(\w+)/.exec(t[1]), o = / ll-o-(\w+)/.exec(t[1]), w = / ll-t-(\w+)-(\w+)/.exec(t[1]);
    o = o ? overKey(o[1]) : "";
    return { mode: m && has(S.MODES, m[1]) ? m[1] : "", over: has(S.OVERLAYS, o) ? o : "", at: { mode: w ? parseInt(w[1], 36) : 1, over: w ? parseInt(w[2], 36) : 1 } };
  }
  function withTag(text) {
    var tag = look.mode || look.over ? '<span class="ll-keep' + (look.mode ? " ll-m-" + look.mode : "") + (look.over ? " ll-o-" + look.over : "") + " ll-t-" + lookAt.mode.toString(36) + "-" + lookAt.over.toString(36) + '"></span>' : "";
    return text.length + tag.length > 20000 ? text : text + tag; // CyTube cuts the message there
  }
  function savers() { var n = CHANNEL.perms ? CHANNEL.perms.motdedit : 3; return runners().filter(function (k) { return same(k, CLIENT.name) || rankOf(k) >= n; }); }
  function remember() {
    clearTimeout(keepTimer);
    if (S.REMEMBER_IN_MOTD) keepTimer = setTimeout(save, 1200 + 900 * Math.max(0, savers().indexOf(low(CLIENT.name || ""))));
  }
  function save() {
    if (!inStep || letGo || !named() || !window.hasPermission("motdedit")) return;
    var t = tagged(CHANNEL.motd), text = untag(CHANNEL.motd), now = performance.now();
    if (t ? t.mode === look.mode && t.over === look.over : !look.mode && !look.over) return;
    if (withTag(text) === text && !t) return; // too long to hold it
    writes = writes.filter(function (w) { return now - w < 60000; });
    if (writes.length >= 20) { keepTimer = setTimeout(save, 60050 - (now - writes[0])); return; } // never a runaway
    write(text);
  }
  function write(text) {
    var full = withTag(text);
    writes.push(performance.now()); mineOut = { text: text, full: full, at: performance.now(), theirs: null };
    socket.emit("setMotd", { motd: full });
  }
  function heardMotd(html, was) {
    var text = untag(html), wasText = untag(was), t = tagged(html), out0 = mineOut;
    if (oldTexts.indexOf(wasText) < 0) { oldTexts.push(wasText); if (oldTexts.length > 30) oldTexts.shift(); }
    if (text !== wasText) letGo = false;
    else if (!t && tagged(was) && !out0 && savers().length > 1) letGo = true; // another of us took it out on purpose
    if (t) mergeLook(t);
    if (out0 && performance.now() - out0.at > 8000) out0 = mineOut = null;
    if (out0 && html === out0.full) { mineOut = null; if (out0.theirs != null) return write(out0.theirs); }
    else if (out0 && oldTexts.indexOf(text) < 0) out0.theirs = text;
    remember();
  }

  /* ===== the tidy note in chat ===== */
  var current = null;
  function note(user, m) {
    var buf = id("messagebuffer"), box = current && current.box;
    if (!box || buf.lastElementChild !== box || current.rows > 5 && m.kind !== "won") {
      box = el("div", "ll-note"); buf.append(box); current = { box: box, rows: 0 };
      if (window.trimChatBuffer) trimChatBuffer();
      if (window.LASTCHAT) LASTCHAT.name = "";
    }
    var p = el("p"), who = el("b", "", user), say1 = "";
    if (m.kind === "add") {
      if (current.add && current.add.user === user && current.add.p === box.lastElementChild) { current.add.items = current.add.items.concat(m.items); p = current.add.p; p.textContent = ""; current.rows--; }
      else current.add = { user: user, items: m.items, p: p };
      var all = current.add.items; p.append(who, " added ", el("b", "", all.slice(0, 3).join(", ")), all.length > 3 ? " and " + (all.length - 3) + " more" : "");
      say1 = user + " added " + count(all.length, "pick");
    } else if (m.kind === "take") p.append(who, " took off ", el("b", "", m.items.slice(0, 3).join(", ")), m.items.length > 3 ? " and " + (m.items.length - 3) + " more" : "");
    else if (m.kind === "clear") p.append(who, " cleared the wheel");
    else if (m.kind === "spin") { p.append(who, " is spinning " + count(m.n, "pick")); current.spin = p; }
    else if (m.kind === "won") {
      if (current.spin) { p = current.spin; p.textContent = ""; current.rows--; current.spin = null; }
      p.append(el("span", "ll-won", m.name), el("em", "", "  1 of " + m.n + ", spun by " + user + (m.unchecked ? ", not checked" : ""))); say1 = "The wheel picked " + m.name;
    } else if (m.kind === "mode") p.append(who, m.key ? " turned on " + S.MODES[m.key].name : " switched back to the everyday look");
    else if (m.kind === "over") p.append(who, m.key ? " put " + S.OVERLAYS[m.key].name + " over the video" : " took the picture off the video");
    else p.append(who, m.text);
    if (!p.parentNode) box.append(p);
    current.rows++;
    preview(say1 || p.textContent);
    if (window.SCROLLCHAT) scrollChat();
  }
  function tagFake(row, why) { if (row && !row.querySelector(".ll-fake")) row.append(el("em", "ll-fake", why || "typed by hand, not the wheel")); }

  /* ===== sound: made here, nothing recorded =====
     Browsers keep a page silent until somebody clicks or types in it, so until then this quietly does nothing. */
  var prefs = $.extend({ sound: S.SOUND_ON, auto: S.OPENS_FOR_EVERYONE, face: S.WHEEL_LOOK }, load("prefs", {}));
  var sound = (function () {
    var ac = null, hiss = null, out1;
    function wake() {
      if (!prefs.sound) return;
      try {
        if (!ac) {
          ac = new (window.AudioContext || window.webkitAudioContext)();
          var c = ac.createDynamicsCompressor(); c.connect(ac.destination); out1 = ac.createGain(); out1.gain.value = 0.8; out1.connect(c);
          hiss = ac.createBuffer(1, ac.sampleRate * 0.6, ac.sampleRate);
          for (var d = hiss.getChannelData(0), i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
        }
        if (ac.state === "suspended") { var p = ac.resume(); if (p && p.catch) p.catch(function () {}); }
      } catch (e) { ac = null; }
    }
    ["pointerdown", "keydown"].forEach(function (ev) { document.addEventListener(ev, wake, true); });
    function on() { return prefs.sound && ac && ac.state === "running"; }
    function shape(node, t, vol, len, attack) { var g = ac.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + (attack || 0.001)); g.gain.exponentialRampToValueAtTime(0.0001, t + len); node.connect(g); g.connect(out1); }
    function noise(t, freq, q, vol, len, type) { var s = ac.createBufferSource(), f = ac.createBiquadFilter(); s.buffer = hiss; f.type = type || "bandpass"; f.frequency.value = freq; f.Q.value = q; s.connect(f); shape(f, t, vol, len); s.start(t, Math.random() * 0.3, len + 0.02); }
    function tone(t, freq, vol, len, type, attack, bend) { var o = ac.createOscillator(); o.type = type; o.frequency.setValueAtTime(freq, t); if (bend) o.frequency.exponentialRampToValueAtTime(bend, t + len); shape(o, t, vol, len, attack); o.start(t); o.stop(t + len + 0.02); }
    return {
      wake: wake, ready: on,
      // a flap slapping past a peg: a sharp click, a woody knock, and more weight as the wheel slows
      clack: function (slow) { if (!on()) return; var t = ac.currentTime; noise(t, 2600 - 900 * slow, 1.2, 0.5 + 0.35 * slow, 0.028 + 0.02 * slow); tone(t, 420 - 130 * slow, 0.22 + 0.3 * slow, 0.05 + 0.05 * slow, "triangle", 0.001, 160); },
      win: function () {
        if (!on()) return;
        var t = ac.currentTime + 0.04;
        [[0, 392], [0.13, 392], [0.26, 523.25], [0.42, 659.25], [0.62, 783.99]].forEach(function (n, i) { var l = i === 4 ? 1.3 : 0.24; tone(t + n[0], n[1], 0.13, l, "sawtooth", 0.015); tone(t + n[0], n[1] * 1.004, 0.1, l, "sawtooth", 0.015); tone(t + n[0], n[1] / 2, 0.12, l, "triangle", 0.015); });
        [523.25, 659.25, 1046.5].forEach(function (f) { tone(t + 0.62, f, 0.07, 1.4, "sawtooth", 0.02); });
        [1568, 2093, 2637, 3136].forEach(function (f, i) { tone(t + 0.7 + i * 0.07, f, 0.09, 0.7, "sine"); });
        noise(t + 0.62, 6500, 0.4, 0.22, 0.55, "highpass");
      }
    };
  })();

  /* ===== the two looks of the wheel =====
     Each person picks one for their own screen. A look only draws: it is handed the names and the angle and knows nothing
     about who spins, who wins or what the room says. Sizes are for an area of 1440 x 1080 and scale with the window. */
  var PAL = { lamp: [255, 181, 125], dark: [42, 21, 3], ink: [245, 245, 247] }; // follows the colours in theme.css, so a mode can change them
  var KIT = {
    clamp: function (x) { return x < 0 ? 0 : x > 1 ? 1 : x; },
    smooth: function (x) { x = KIT.clamp(x); return x * x * (3 - 2 * x); },
    mix: function (a, b, t) { return "rgb(" + a.map(function (v, i) { return Math.round(v + (b[i] - v) * t); }).join(",") + ")"; },
    font: function (c, size, weight) { c.font = weight + " " + size + "px 'Hanken Grotesk', 'Segoe UI', sans-serif"; c.letterSpacing = (-0.018 * size).toFixed(2) + "px"; },
    // how far slice i's middle is from the pointer (3 o'clock), in radians, -PI..PI
    off: function (i, seg, turn) { var a = ((i + 0.5) * seg + turn) % TAU; if (a > Math.PI) a -= TAU; if (a < -Math.PI) a += TAU; return a; },
    // one slice with an even gap either side and rounded corners
    pane: function (c, r0, r1, a0, a1, gap, q) {
      var g = gap / 2, w0 = (a1 - a0) * r0 - gap, q1 = Math.min(q, ((a1 - a0) * r1 - gap) * 0.45), q0 = Math.max(0, Math.min(q, w0 * 0.45));
      function x(r, a) { return Math.cos(a) * r; } function y(r, a) { return Math.sin(a) * r; }
      function L(r) { return a0 + g / r; } function H(r) { return a1 - g / r; }
      c.beginPath(); c.moveTo(x(r0 + q0, L(r0 + q0)), y(r0 + q0, L(r0 + q0))); c.lineTo(x(r1 - q1, L(r1 - q1)), y(r1 - q1, L(r1 - q1)));
      c.quadraticCurveTo(x(r1, L(r1)), y(r1, L(r1)), x(r1, L(r1) + q1 / r1), y(r1, L(r1) + q1 / r1)); c.arc(0, 0, r1, L(r1) + q1 / r1, H(r1) - q1 / r1);
      c.quadraticCurveTo(x(r1, H(r1)), y(r1, H(r1)), x(r1 - q1, H(r1 - q1)), y(r1 - q1, H(r1 - q1))); c.lineTo(x(r0 + q0, H(r0 + q0)), y(r0 + q0, H(r0 + q0)));
      c.quadraticCurveTo(x(r0, H(r0)), y(r0, H(r0)), x(r0, H(r0) - q0 / r0), y(r0, H(r0) - q0 / r0)); c.arc(0, 0, r0, H(r0) - q0 / r0, L(r0) + q0 / r0, true);
      c.quadraticCurveTo(x(r0, L(r0)), y(r0, L(r0)), x(r0 + q0, L(r0 + q0)), y(r0 + q0, L(r0 + q0))); c.closePath();
    },
    // break a title into lines that fit a slice: the largest size that fits, then evened out; shortened only as a last resort
    lay: function (c, text, o) { // o: r (outer edge of the text), width, seg, max, min, rows, weight
      function wrap(w) { var out = [""]; text.split(" ").forEach(function (word) { var l = out[out.length - 1], t = l ? l + " " + word : word; if (l && c.measureText(t).width > w) out.push(word); else out[out.length - 1] = t; }); return out; }
      function wide(ls) { return Math.max.apply(null, ls.map(function (l) { return c.measureText(l).width; })); }
      function space(w) { var h = o.seg >= Math.PI ? 1e4 : 2 * (o.r - w) * Math.tan(o.seg / 2); return h * 0.86; }
      for (var s = o.max; s >= o.min; s -= Math.max(0.5, o.max * 0.04)) {
        KIT.font(c, s, o.weight);
        var ls = wrap(o.width), w = wide(ls);
        if (w > o.width || ls.length > o.rows || ls.length * s * 1.14 > space(w) && ls.length > 1 || s > space(w)) continue;
        for (var k = 0.96; k > 0.4 && ls.length > 1; k -= 0.04) { var t = wrap(o.width * k); if (t.length !== ls.length || wide(t) > o.width * k) break; ls = t; }
        return { lines: ls, size: s, w: wide(ls) };
      }
      KIT.font(c, o.min, o.weight); var cut = text;
      while (cut.length > 1 && c.measureText(cut + "\u2026").width > o.width) cut = cut.slice(0, -1);
      cut = cut.trim() + "\u2026"; return { lines: [cut], size: o.min, w: c.measureText(cut).width };
    },
    // write a laid-out title along its slice. rest = 1 turns names on the far side the right way up; 0 leaves them fixed to the wheel
    write: function (c, l, mid, r, rest, alpha, weight) {
      KIT.font(c, l.size, weight); c.textBaseline = "middle";
      function put(flip, a) {
        if (a <= 0.01) return; c.save(); c.globalAlpha = a; c.rotate(mid); c.translate(r, 0); if (flip) c.rotate(Math.PI); c.textAlign = flip ? "left" : "right";
        l.lines.forEach(function (t, i) { c.fillText(t, 0, (i - (l.lines.length - 1) / 2) * l.size * 1.14 + l.size * 0.04); }); c.restore();
      }
      if (Math.cos(mid) < -0.01) { put(false, alpha * (1 - rest)); put(true, alpha * rest); } else put(false, alpha);
    },
    // how blurred things are when the rim moves this many px in a sixtieth of a second: 0 sharp, 1 a full smear
    blur: function (px) { return KIT.smooth((px - 20) / 40); },
    // Blurred names are costly to draw, so each is made once, as three small pictures (short, middle and long smear) in each ink,
    // a few at a time while the page is idle. A spin then only places pictures. Names already made are kept when the list changes.
    LONG: [12, 30, 80], made: {}, job: 0, todo: 0,
    prepare: function (laid, weight, inks) {
      var old = KIT.made, now = {}, todo = [], job = ++KIT.job, tag = weight + "/" + inks.join("/") + "/";
      laid.forEach(function (l) { var key = tag + l.size.toFixed(1) + l.lines.join("|"); l.g = now[key] = now[key] || old[key] || []; if (!l.g.length) todo.push(l); }); KIT.made = now;
      (function some() { if (job !== KIT.job) return; var t = performance.now(); while (todo.length && performance.now() - t < 5) KIT.bake(todo.shift(), weight, inks); KIT.todo = todo.length; if (todo.length) setTimeout(some, 8); })();
    },
    bake: function (l, weight, inks) {
      var f = l.size > 30 ? 0.5 : 1, tall = l.lines.length * l.size * 1.14 + l.size * 0.3;
      KIT.LONG.forEach(function (long, k) {
        var m = Math.ceil(long / 5), first, i;
        inks.forEach(function (ink, j) {
          var v = document.createElement("canvas"), c = v.getContext("2d"); v.w = l.w + 12; v.h = tall + long; v.up = tall / 2 + long; v.width = Math.ceil(v.w * f); v.height = Math.ceil(v.h * f); c.scale(f, f);
          if (!first) { first = v; c.fillStyle = "rgb(" + ink + ")"; for (i = 0; i < m; i++) { c.save(); c.translate(v.w - 6, v.up - long * i / m); KIT.write(c, l, 0, 0, 0, Math.min(1, 1.7 / m), weight); c.restore(); } }
          else { c.drawImage(first, 0, 0, v.w, v.h); c.globalCompositeOperation = "source-in"; c.fillStyle = "rgb(" + ink + ")"; c.fillRect(0, 0, v.w, v.h); }
          (l.g[j] = l.g[j] || [])[k] = v;
        });
      });
    },
    // place a moving name; false when it is slow enough to be written sharp. The smear shortens as the wheel slows, so names are sharp before they can be read
    smear: function (c, l, ink, mid, r, px, b, alpha) {
      var long = px * b, v = long >= 5 && l.g && l.g[ink] && l.g[ink][long < 20 ? 0 : long < 50 ? 1 : 2]; if (!v) return false;
      c.save(); c.globalAlpha = alpha; c.rotate(mid); c.drawImage(v, r - v.w + 6, -v.up, v.w, v.h); c.restore(); return true;
    }
  };

  /* turns(n, winner): laps of the list in a spin. lay(c, names): fit the names. draw(c, s): one picture of
     s = { names, turn, heat (how lit each name still is), step (turn in a sixtieth of a second), rest and won (0 to 1) }.
     needs: the strip across the 1440 that has to stay in view in a narrow window. title: the winner's largest and smallest letters. */
  var FACES = {
    dial: (function () { // Quiet dial: one dark dial, fine marks, one light. The result is set in the middle of it
      var X = 720, Y = 508, R = 470, laid = [], SOFT = [168, 168, 176];
      return {
        name: "Quiet dial", caption: true, needs: [205, 1030], title: { max: 148, min: 44, high: 330 },
        turns: function () { return 5; }, // four to five whole turns, wherever the winner sits
        lay: function (c, names) {
          var seg = TAU / Math.max(1, names.length);
          laid = names.map(function (t) { return KIT.lay(c, t, { r: R * 0.885, width: R * 0.6, seg: seg, max: Math.max(19, Math.min(46, 12 + seg * 30)), min: names.length > 24 ? 17 : 21, rows: 3, weight: 550 }); });
          KIT.prepare(laid, 550, [SOFT, PAL.ink]);
        },
        draw: function (c, s) {
          var n = s.names.length, seg = TAU / Math.max(1, n), i, a, k, face = 1 - s.won, b = KIT.blur(s.step * R), LAMP = PAL.lamp;
          c.save(); c.translate(X, Y);
          // the dial: near-black, with a still sheen that does not turn
          var g = c.createLinearGradient(-R * 0.6, -R, R * 0.6, R); g.addColorStop(0, "#1c1b1c"); g.addColorStop(0.5, "#121213"); g.addColorStop(1, "#0d0d0e");
          c.beginPath(); c.arc(0, 0, R, 0, TAU); c.fillStyle = g; c.fill();
          g = c.createLinearGradient(0, -R, 0, R); g.addColorStop(0, "rgba(255,255,255,.26)"); g.addColorStop(0.5, "rgba(255,255,255,.07)"); g.addColorStop(1, "rgba(255,255,255,.04)"); c.lineWidth = 1.5; c.strokeStyle = g; c.stroke();
          if (n) {
            // lamplight on the slice at the pointer
            for (i = 0; i < n; i++) if (s.heat[i] > 0.02 && face > 0.01) {
              g = c.createRadialGradient(0, 0, R * 0.24, 0, 0, R * 0.93); g.addColorStop(0, "rgba(" + LAMP + ",0)"); g.addColorStop(1, "rgba(" + LAMP + "," + 0.2 * s.heat[i] * face + ")");
              c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, R * 0.925, i * seg + s.turn, (i + 1) * seg + s.turn); c.closePath(); c.fillStyle = g; c.fill();
            }
            // fine marks round the edge, a longer one where slices meet
            var per = Math.max(2, Math.round(240 / n)), hair = c.createRadialGradient(0, 0, R * 0.24, 0, 0, R * 0.92); hair.addColorStop(0, "rgba(255,255,255,0)"); hair.addColorStop(0.35, "rgba(255,255,255,.1)"); hair.addColorStop(1, "rgba(255,255,255,.16)");
            if (b) { c.globalAlpha = b; c.beginPath(); c.arc(0, 0, R * 0.965, 0, TAU); c.lineWidth = R * 0.02; c.strokeStyle = "#29292c"; c.stroke(); } // marks run together at speed
            c.lineCap = "round";
            // all the unlit marks go down in one stroke per kind; only lit ones are drawn singly
            var ray = function (a, r0, r1) { c.moveTo(Math.cos(a) * r0, Math.sin(a) * r0); c.lineTo(Math.cos(a) * r1, Math.sin(a) * r1); };
            var kinds = [[0, 0.955, 1.5, [78, 78, 84], 1 - 0.85 * b], [1, 0.938, 2.5, [150, 150, 156], 1 - 0.55 * b]], lit = function (i, big) { return Math.max(s.heat[i], big ? s.heat[(i + n - 1) % n] : 0); };
            kinds.forEach(function (m) {
              function marks(i) { if (m[0]) ray(i * seg + s.turn, R * 0.975, R * m[1]); else for (k = 1; k < per; k++) ray((i + k / per) * seg + s.turn, R * 0.975, R * m[1]); }
              c.globalAlpha = m[4]; c.lineWidth = m[2]; c.strokeStyle = KIT.mix(m[3], LAMP, 0); c.beginPath(); for (i = 0; i < n; i++) if (lit(i, m[0]) < 0.03) marks(i); c.stroke();
              for (i = 0; i < n; i++) if (lit(i, m[0]) >= 0.03) { c.strokeStyle = KIT.mix(m[3], LAMP, lit(i, m[0])); c.beginPath(); marks(i); c.stroke(); }
            });
            if (n > 1 && face > 0.01) { c.globalAlpha = face * (1 - 0.7 * b); c.lineWidth = 1; c.strokeStyle = hair; c.beginPath(); for (i = 0; i < n; i++) ray(i * seg + s.turn, R * 0.24, R * 0.92); c.stroke(); }
            c.globalAlpha = 1;
            // names: grey, and white while they are at the pointer
            for (i = 0; i < n; i++) {
              a = (i + 0.5) * seg + s.turn; if (KIT.smear(c, laid[i], s.heat[i] > 0.5 ? 1 : 0, a, R * 0.885, s.step * R, b, face)) continue;
              c.fillStyle = KIT.mix(SOFT, PAL.ink, s.heat[i]); KIT.write(c, laid[i], a, R * 0.885, s.rest, face * (1 - 0.6 * b), 550);
            }
          }
          // the pointer: one still mark across the edge
          c.beginPath(); c.moveTo(R * 0.925, 0); c.lineTo(R + 26, 0); c.lineCap = "round"; c.lineWidth = 12; c.strokeStyle = "#080808"; c.stroke(); c.lineWidth = 6; c.strokeStyle = "rgb(" + LAMP + ")"; c.stroke();
          c.restore();
        }
      };
    })(),
    close: (function () { // Close-up: a wheel too big for the screen. The slab that stops at the mark opens out into the result
      var X = -60, Y = 540, R0 = 500, R1 = 1290, laid = [], k = 1, SOFT = [214, 214, 220];
      return {
        name: "Close-up", detent: true, middle: true, needs: [70, 1225], title: { max: 178, min: 56, high: 310 },
        turns: function (n, w) { // about ninety names go by, however many there are and wherever the winner sits
          var t = Math.max(1, Math.round((90 + w + 0.5) / n)); return t * n - w < 60 ? t + 1 : t;
        },
        lay: function (c, names) {
          var n = Math.max(1, names.length); k = Math.max(1, Math.round(40 / n)); // short lists repeat round the rim, so the wheel is always full
          laid = names.map(function (t) { return KIT.lay(c, t, { r: R1 - 56, width: 610, seg: TAU / (n * k), max: Math.min(54, 2000 / (n * k)), min: Math.min(30, 1400 / (n * k)), rows: 2, weight: 650 }); });
          KIT.prepare(laid, 650, [SOFT, PAL.dark]);
        },
        draw: function (c, s) {
          var n = s.names.length, slots = Math.max(1, n) * k, seg = TAU / slots, turn = s.turn / k, step = s.step / k, b = KIT.blur(step * 900), i, lit = 0;
          for (i = 0; i < slots; i++) if (Math.abs(KIT.off(i, seg, turn)) <= seg / 2) lit = KIT.off(i, seg, turn) * (1 - b);
          function near(d) { return n ? KIT.smooth((0.62 - Math.abs(d) / seg) / 0.24) : 0; }
          function away(d) { return 1 - KIT.clamp(Math.abs(d) / 0.85) * 0.75; }
          c.save(); c.translate(X, Y);
          for (i = 0; i < slots; i++) {
            var d = KIT.off(i, seg, turn), hit = b ? 0 : near(d), tone = 40 * away(d) * (1 - 0.55 * s.won); if (Math.abs(d) > 0.95) continue;
            KIT.pane(c, R0 - 14 * hit, R1 + 14 * hit, d - seg / 2, d + seg / 2, 8 - 5 * b, 24 - 18 * b); c.fillStyle = KIT.mix([tone, tone, tone * 1.06], PAL.lamp, hit); c.fill();
          }
          // at speed there is one lit slab, held nearly still at the mark, and the names run through it
          if (b) { KIT.pane(c, R0 - 14, R1 + 14, lit - seg / 2, lit + seg / 2, 8, 24); c.fillStyle = "rgb(" + PAL.lamp + ")"; c.fill(); }
          for (i = 0; i < slots && n; i++) {
            var mid = KIT.off(i, seg, turn); if (Math.abs(mid) > 0.95) continue;
            var h = b ? near(mid - lit) : near(mid), g = 1 + 0.1 * h * (1 - b), ink = (0.25 + 0.75 * away(mid)) * (h > 0.5 ? 1 : 0.8) * (1 - 0.6 * s.won);
            if (KIT.smear(c, laid[i % n], h > 0.5 ? 1 : 0, mid, R1 - 56, step * 900, b, ink)) continue;
            c.save(); c.rotate(mid); c.translate(R1 - 56, 0); c.scale(g, g); c.rotate(-mid); c.fillStyle = KIT.mix(SOFT, PAL.dark, h); KIT.write(c, laid[i % n], mid, 0, 0, ink * (1 - 0.6 * b), 650); c.restore();
          }
          // the mark
          c.translate(R1 + 34, 0); c.beginPath(); c.moveTo(0, 0); c.lineTo(15, -9); c.lineTo(15, 9); c.closePath(); c.lineJoin = "round"; c.lineWidth = 6; c.fillStyle = c.strokeStyle = "#f5f5f7"; c.globalAlpha = 1 - s.won; c.fill(); c.stroke();
          c.restore();
        }
      };
    })()
  };
  if (!has(FACES, prefs.face)) prefs.face = has(FACES, S.WHEEL_LOOK) ? S.WHEEL_LOOK : "dial";

  /* ===== the wheel ===== */
  var wheel = (function () {
    var box = el("section"), open = false, byItself = false, view = null, closer, raf, last = 0, tellTimer;
    box.id = "ll-wheel"; box.hidden = true; box.setAttribute("aria-label", "The wheel");
    var arena = el("div", "ll-arena"), top = el("div", "ll-wtop"), disc = el("div", "ll-disc"), face = el("canvas", "ll-face"), c = face.getContext("2d"), passing = el("div", "ll-passing"), ticket = el("div", "ll-ticket");
    var hub = button("ll-hub", "Spin", function () { go(); });
    var closeB = button("ll-tool", "", function () { api.close(); }), soundB = button("ll-tool", "", function () { prefs.sound = !prefs.sound; store("prefs", prefs); sound.wake(); setTimeout(function () { sound.clack(1); }, 60); api.refresh(); });
    closeB.append(icon("close"), "Close"); closeB.title = "Close the wheel on your screen. A result stays in chat.";
    // which look: this screen's own business, nobody else hears about it
    var faceBs = el("div", "ll-faces"); faceBs.setAttribute("role", "radiogroup"); faceBs.setAttribute("aria-label", "Look of the wheel, on your screen only");
    Object.keys(FACES).forEach(function (k) { var b = button("ll-tool", FACES[k].name, function () { api.face(k); }); b.title = "How the wheel looks on your screen. Everyone still gets the same winner."; b.setAttribute("role", "radio"); b.dataset.face = k; faceBs.append(b); });
    faceBs.addEventListener("keydown", function (e) { if (!/^Arrow/.test(e.key)) return; e.preventDefault(); var ks = Object.keys(FACES), to = ks[(ks.indexOf(prefs.face) + (/Left|Up/.test(e.key) ? ks.length - 1 : 1)) % ks.length]; api.face(to); faceBs.querySelector("[data-face=" + to + "]").focus(); });
    top.append(closeB, soundB, faceBs); face.setAttribute("aria-hidden", "true");
    ticket.hidden = true; ticket.setAttribute("role", "status");
    disc.append(face, hub); arena.append(top, disc, passing, ticket);

    /* the list everyone builds */
    var side = el("div", "ll-picks"), ptop = el("div", "ll-ptop"), h2 = el("h2"), clearB = button("ll-text", "Clear all", function () { undo = titles(); say(WHEEL + " cleared the wheel"); }), sub = el("p", "ll-sub");
    var addrow = el("div", "ll-addrow"), field = el("textarea", "form-control"), addB = button("btn btn-primary", "Add", addTyped), quick = el("div", "ll-quick"), names = el("ol", "ll-names"), tell = el("p", "ll-say"), pastP = el("p", "ll-past"), undo = null;
    tell.setAttribute("role", "status");
    field.rows = 1; field.placeholder = "Add a pick"; field.setAttribute("aria-label", "Add a pick. Paste a list to add one per line.");
    field.addEventListener("keydown", function (e) { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); addTyped(); } });
    field.addEventListener("input", function () { if (/\n/.test(field.value) && named()) addTyped(); });
    var autoRow = el("button", "ll-row"); autoRow.type = "button"; autoRow.setAttribute("role", "switch"); autoRow.append(el("span", "", "Open when someone spins"), el("i", "ll-switch"));
    autoRow.addEventListener("click", function () { prefs.auto = !prefs.auto; store("prefs", prefs); api.refresh(); });
    ptop.append(h2, clearB); addrow.append(field, addB); side.append(ptop, sub, addrow, quick, names, tell, pastP, autoRow); box.append(arena, side);
    function quickB(text, get) { var b = button("btn btn-sm btn-default", text, function () { add(get()); }); b.get = get; quick.append(b); return b; }
    var quicks = [quickB("Everyone here", function () { return people(); }), quickB("The playlist", function () { return queue().map(function () { return $(this).data("media").title; }).get(); })];
    var lastB = quickB("Last time's list", function () { var l = load("last", null); return l ? titles(l.picks) : []; }); lastB.last = true; quicks.push(lastB);

    // one per line; a single line of three or more short comma-separated names counts as a list too
    function split(text) {
      var rows = text.split(/[\r\n\t]+/).filter(function (r) { return r.trim(); }), b = rows.length === 1 ? rows[0].split(",") : [];
      return b.length > 2 && b.every(function (x) { return x.trim().length < 25; }) ? b : rows;
    }
    function addTyped() {
      if (!named()) { // CyTube only lets people with a name speak, so the box doubles as the guest sign-in
        var n = field.value.trim(); if (n) socket.emit("login", { name: n });
        field.value = ""; return;
      }
      add(split(field.value)); field.value = ""; field.focus({ preventScroll: true });
    }
    // picks typed within a second of each other share one chat line
    var batch = [], batchTimer;
    function fresh() { if (view && view.done) { view = null; ticket.hidden = true; clearTimeout(closer); } } // your own edit puts the result away
    function add(list) {
      fresh();
      var full = 0, dupes = [];
      list.map(clean).filter(Boolean).forEach(function (t) {
        if (find(t) >= 0 || pending.some(function (p) { return same(p, t); })) { dupes.push(t); return; }
        if (picks.length + pending.length >= MAX) { full++; return; }
        pending.push(t); batch.push(t);
      });
      api.tell(full ? "The wheel holds " + MAX + ", so " + full + " didn't fit." : dupes.length === 1 && list.length === 1 ? dupes[0] + " is already on the wheel." : "");
      clearTimeout(batchTimer); batchTimer = setTimeout(flush, 900);
      api.refresh();
    }
    function flush() { clearTimeout(batchTimer); if (batch.length) lines(WHEEL + " added ", batch, " to the wheel").forEach(function (l) { say(l); }); batch = []; }
    function take(t) { fresh(); var i = pending.indexOf(t); if (i >= 0 && batch.indexOf(t) >= 0) { pending.splice(i, 1); batch.splice(batch.indexOf(t), 1); return api.refresh(); } say(enc(WHEEL + " took " + t + " off the wheel")); }

    function turning() { return !!spin && !spin.done; }
    // "off": take this one off and spin what's left, in a single line
    function go(off) {
      if (!may("WHO_CAN_SPIN") || turning() || api.busy) return;
      var saw = inStep && !unsure() ? null : titles().concat(pending).join("\n");
      if (inStep && blocked()) ask(true); else if (inStep && unsure()) askAgain(); // nobody has confirmed my list yet, so check before the room sees a spin of it
      flush();
      api.busy = true; api.refresh();
      (function ready(n) { if (!api.busy) return; // my own unsent picks go first, so they're on the wheel being spun
        if (pending.length && n < 60 || !inStep && n < 620) return setTimeout(function () { ready(n + 1); }, 100);
        if (turning() || performance.now() < hush || roomSpin && clock() < ends(roomSpin)) return api.idle("A spin is already turning. Yours can go when it stops.");
        if (saw !== null && saw !== titles().join("\n")) return api.idle("Now you have the room's list. Have a look, then spin.");
        if (blocked()) return api.idle("Someone here has the room's list but hasn't sent it yet, so this can't spin. I'll keep asking." + (may("WHO_CAN_EDIT_THE_WHEEL") ? " Clear all starts a new list for everyone." : ""));
        var left = titles().filter(function (t) { return !off || !same(t, off); });
        if (left.length < 2) return api.idle("Two picks make a spin. Add another.");
        say(spinLine(left, off && find(off) >= 0 ? off : ""));
        setTimeout(function () { if (api.busy) api.idle("That spin didn't get through. Try again."); }, 12000);
      })(0);
    }

    /* drawing: what a look is given on every frame, and when there are frames at all */
    var F = { names: [], turn: 0, heat: [], step: 0, rest: 1, won: 0 }, hot = -1, going = false, laid = null, area = { u: 1, x: 0, y: 0, w: 0, h: 0 };
    function shown() { return view ? view.names : titles().concat(pending); }
    function near(v, to, rate, dt) { return Math.abs(to - v) < 0.004 ? to : v + (to - v) * (1 - Math.exp(-rate * dt)); }
    // u: how many px one unit of the look's 1440 x 1080 is here. The look sits in the middle; in a narrow window its empty sides go first
    function measure() {
      var w = arena.clientWidth, h = arena.clientHeight, f = FACES[prefs.face], u = Math.max(0.1, Math.min(w / f.needs[1], h / 1080)), d = Math.min(window.devicePixelRatio || 1, 2 / u), spare = h - 1080 * u;
      area = { u: u, w: w, h: h, d: d, x: Math.min(Math.max((w - 1440 * u) / 2, -f.needs[0] * u), w - (f.needs[0] + f.needs[1]) * u), y: f.middle ? spare / 2 : Math.min(spare, Math.max(spare / 2, 60)) };
      face.width = Math.round(w * d); face.height = Math.round(h * d);
      box.style.setProperty("--u", u + "px"); box.style.setProperty("--ox", area.x + "px"); box.style.setProperty("--oy", area.y + "px");
    }
    function rgb(name, def) { var m = /^#(..)(..)(..)$/.exec(getComputedStyle(box).getPropertyValue(name).trim()); return m ? m.slice(1).map(function (x) { return parseInt(x, 16); }) : def; }
    // brings the picture in line with the list and the spin. again: the size, the font or the colours changed too
    function paint(again) {
      if (!open) return;
      var list = shown(), key = prefs.face + "\n" + list.join("\n"), done = !!view && !!view.done, n = list.length;
      if (!area.w) again = true;
      if (again) { PAL.lamp = rgb("--lamp", PAL.lamp); PAL.dark = rgb("--lamp-ink", PAL.dark); measure(); }
      if (again || key !== laid) { if (key !== laid) F.heat = []; laid = key; F.names = list.slice(); FACES[prefs.face].lay(c, F.names); }
      going = !!view && !done;
      if (done) F.turn = view.route.to; else if (!view || calm.matches) F.turn = n ? -Math.PI / n : 0;
      hot = n ? under(F.turn, n) : -1;
      box.classList.toggle("ll-called", done);
      if (again && !ticket.hidden) fit();
      wake();
    }
    function wake() { if (!raf) raf = requestAnimationFrame(frame); }
    function frame() {
      raf = 0; if (!open) return;
      var now = performance.now(), dt = Math.min(0.05, (now - last) / 1000 || 0.016), n = F.names.length, moving = false, i, h; last = now; F.step = 0;
      if (going && !calm.matches) { // with reduced motion the wheel stays where it is until the result is due, like everyone's
        var t = (now - view.t0) / 1000, a = angleAt(view.route, t);
        F.step = Math.max(0, a - angleAt(view.route, t - 1 / 60));
        for (i = Math.min(n - 1, Math.floor(Math.max(0, a - F.turn) / (TAU / n))); i > 0; i--) F.heat[(under(a, n) + i) % n] = 1; // every name that went by lights, even between two frames
        F.turn = a; moving = true;
        if (under(a, n) !== hot) { hot = under(a, n); sound.clack(Math.pow(KIT.clamp(t / view.route.secs), 2)); if (FACES[prefs.face].caption) passingName(F.names[hot]); }
      }
      for (i = 0; i < n; i++) { h = i === hot ? 1 : near(F.heat[i] || 0, 0, 7, dt); if (h !== F.heat[i]) moving = true; F.heat[i] = h; }
      var r = near(F.rest, going ? 0 : 1, 6, dt), w = near(F.won, view && view.done ? 1 : 0, 6, dt);
      if (calm.matches) { r = 1; w = view && view.done ? 1 : 0; }
      if (r !== F.rest || w !== F.won) moving = true; F.rest = r; F.won = w;
      var q = area.d * area.u; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, face.width, face.height); c.globalAlpha = 1; c.setTransform(q, 0, 0, q, area.x * area.d, area.y * area.d);
      FACES[prefs.face].draw(c, F);
      if (moving) wake();
    }
    function passingName(t) { passing.className = "ll-passing"; fill(passing, el("span", "", t)); }
    function quiet(t) { passing.className = "ll-passing ll-quiet"; passing.textContent = t; }
    // the winner's name as large as the panel allows, with everything under it still in view
    function fit() {
      var name = ticket.querySelector("strong"), t = FACES[prefs.face].title, u = area.u; if (!name) return;
      for (var s = t.max; s >= t.min; s -= 2) { name.style.fontSize = s * u + "px"; if (name.offsetHeight <= t.high * u && name.scrollWidth <= name.clientWidth + 1 && ticket.offsetHeight <= area.h - 80 * u) break; }
    }
    function showTicket(s) {
      var inner = el("div"), acts = el("div", "ll-acts"), foot = el("div", "ll-foot"), mineToSpin = may("WHO_CAN_SPIN"), at = find(s.name), left = picks.length - (find(s.name) >= 0 ? 1 : 0);
      if (mineToSpin) {
        acts.append(button("btn btn-primary", "Spin again", function () { go(); }));
        if (find(s.name) >= 0 && left >= 2) acts.append(button("btn", "Take it off and spin again", function () { go(s.name); }));
        else if (find(s.name) >= 0 && may("WHO_CAN_EDIT_THE_WHEEL")) { var gone = button("btn", "Take it off", function () { say(enc(WHEEL + " took " + s.name + " off the wheel")); gone.disabled = true; gone.textContent = "Taken off"; }); acts.append(gone); }
      }
      var li = queue().filter(function () { return same(clean($(this).data("media").title), s.name); }).first();
      if (li.length && li.data("uid") !== PL_CURRENT && window.hasPermission("playlistmove")) {
        var play = button("btn", "Play it next", function () { socket.emit("moveMedia", { from: li.data("uid"), after: PL_CURRENT }); play.disabled = true; play.textContent = "Up next"; });
        acts.append(play);
      }
      acts.append(button("btn", "Done", function () { api.close(); })); // this screen only: the result stays in chat and under "Earlier"
      var whose = at < 0 || same(picks[at].by, s.name) ? "" : same(picks[at].by, CLIENT.name) ? "Your pick, " : picks[at].by ? picks[at].by + "\u2019s pick, " : "";
      foot.append(el("p", "ll-by", whose + "1 of " + s.names.length + ", spun by " + (s.mine ? "you" : s.by) + (s.blank ? (s.told ? ". You joined mid-spin, so this is their word for it" : ". Waiting to hear the name") : s.unchecked ? ". This screen couldn't check the list" : "")), acts);
      inner.append(el("p", "ll-lead", same(s.name, CLIENT.name) ? "It's you!" : "The wheel picked"), el("strong", "", s.name), foot);
      var keys = s.mine && ticket.hidden && (document.activeElement === hub || document.activeElement === body);
      fill(ticket, inner); ticket.hidden = false; quiet(""); fit();
      if (keys && acts.firstChild) acts.firstChild.focus({ preventScroll: true }); // the hub it was on has gone
    }

    box.addEventListener("pointerdown", function () { byItself = false; clearTimeout(closer); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && open && !$(".modal.in").length) { e.preventDefault(); api.close(); } });
    var api = {
      box: box, busy: false, split: split, add: add, go: go, take: take, flush: flush,
      isOpen: function () { return open; },
      open: function (auto) {
        byItself = !!auto; clearTimeout(closer);
        if (!open) { open = true; box.hidden = false; place(function () { body.classList.add("ll-wheel-on"); }); if (!auto && !turning()) { view = null; ticket.hidden = true; } settle(); area.w = 0; }
        api.refresh();
        if (!auto) (field.offsetParent ? field : closeB).focus({ preventScroll: true });
      },
      close: function () {
        if (!open) return;
        open = false; box.hidden = true; place(function () { body.classList.remove("ll-wheel-on"); }); clearTimeout(closer); cancelAnimationFrame(raf); raf = 0;
        if (!turning()) { view = null; ticket.hidden = true; }
        settle();
      },
      show: function (s) { api.busy = false; view = s; s.route = route(s.plan, s.names.length, FACES[prefs.face]); ticket.hidden = true; undo = null; clearTimeout(closer); if (!open && (prefs.auto || s.mine)) api.open(!s.mine); else api.refresh(); if (open && FACES[prefs.face].caption && !calm.matches) passingName(s.names[Math.max(0, hot)]); },
      // the other look, also in the middle of a spin: same winner, same second
      face: function (k) {
        if (!has(FACES, k) || k === prefs.face) return;
        prefs.face = k; store("prefs", prefs); if (view) view.route = route(view.plan, view.names.length, FACES[k]);
        area.w = 0; api.refresh();
      },
      now: function () { return { face: prefs.face, names: F.names.slice(), turn: F.turn, route: view && view.route, going: going, done: !!view && !!view.done, unblurred: KIT.todo }; },
      win: function (s, quiet) {
        if (view !== s) return;
        api.refresh(); if (!open) return;
        showTicket(s); if (quiet) return;
        sound.win();
        if (byItself && S.CLOSES_AFTER_SECONDS) closer = setTimeout(function () { if (byItself) api.close(); }, S.CLOSES_AFTER_SECONDS * 1000);
      },
      idle: function (msg) { api.busy = false; api.tell(msg); api.refresh(); },
      tell: function (msg) { clearTimeout(tellTimer); tell.textContent = msg || ""; if (msg) tellTimer = setTimeout(function () { tell.textContent = ""; }, 7000); },
      cancel: function (msg) { view = null; ticket.hidden = true; api.idle(msg); if (open && byItself) closer = setTimeout(function () { if (byItself) api.close(); }, 5000); },
      changed: function () {
        if (undo && !picks.length) { var was = undo; tell.textContent = "Cleared. "; tell.append(button("btn btn-xs btn-default", "Put them back", function () { undo = null; tell.textContent = ""; add(was); })); }
        api.refresh();
      },
      repaint: function () { paint(true); },
      refresh: function () {
        $(".ll-open-wheel b").text(picks.length || "");
        if (!open) return;
        var e = shown(), n = picks.length + pending.length, busy = turning() && view === spin, can = may("WHO_CAN_SPIN"), edit = may("WHO_CAN_EDIT_THE_WHEEL"), done = view && view.done;
        soundB.textContent = ""; soundB.append(icon(prefs.sound ? "sound" : "mute"), prefs.sound ? "Sound on" : "Sound off"); soundB.setAttribute("aria-pressed", prefs.sound);
        soundB.title = prefs.sound && !sound.ready() ? "Your browser stays silent until you click or press a key on this page" : "";
        Object.keys(FACES).forEach(function (k, i) { var on = k === prefs.face, b = faceBs.children[i]; b.setAttribute("aria-checked", on); b.tabIndex = on ? 0 : -1; box.classList.toggle("ll-look-" + k, on); });
        hub.textContent = api.busy ? "\u2026" : "Spin"; hub.disabled = !can || busy || api.busy || n < 2; hub.tabIndex = done ? -1 : 0; hub.setAttribute("aria-label", "Spin the wheel for everyone");
        h2.textContent = n ? count(n, "pick") + " on the wheel" : "The wheel is empty";
        sub.textContent = !named() ? "Watching only. Type a name below to join in." : asking || !inStep && canAsk() ? "Catching up with the room\u2026" : !canAsk() ? "You can't chat here, so you can only watch." : blocked() ? "Still waiting for the room's list, so this can't spin yet." : unsure() ? "Nobody here has confirmed this list yet." : edit ? "The whole room shares this list." : "Moderators look after this list.";
        clearB.hidden = !edit || !picks.length || busy;
        field.placeholder = named() ? "Add a pick" : "Your name"; addB.textContent = named() ? "Add" : "Join in"; addrow.style.display = !named() || edit ? "" : "none";
        quick.style.display = edit ? "" : "none"; quicks.forEach(function (b) { var l = b.get().map(clean).filter(function (t) { return find(t) < 0; }); b.disabled = !l.length; b.hidden = !!b.last && (picks.length > 0 || !l.length); });
        if (!view) quiet(n > 1 ? (can ? "Everyone sees the same spin" : named() ? "Moderators spin this one" : "When someone spins, you'll see it here") : n ? "One more pick and it can spin" : "Everyone throw a pick in, then spin");
        else if (busy && calm.matches) quiet("Picking\u2026"); else if (busy && !FACES[prefs.face].caption) quiet("");
        var cur = titles(), hit = done ? view.name : null;
        fill(names, cur.concat(pending).map(function (t, i) {
          var li = el("li", i >= cur.length ? "ll-wait" : hit && same(t, hit) ? "ll-hit" : ""), by = i < cur.length ? picks[i].by : "";
          li.append(el("span", "", t));
          if (by && !same(by, t)) li.append(el("small", "", same(by, CLIENT.name) ? "you" : by));
          if (edit && !busy) li.append(button("ll-x", "\u00D7", function () { take(t); }, "Take " + t + " off the wheel"));
          return li;
        }));
        var hitLi = names.querySelector(".ll-hit"); if (hitLi) names.scrollTop = Math.max(0, hitLi.offsetTop - names.offsetTop - names.clientHeight / 2);
        var past = results.slice(view && view.done && view.name === results[0] ? 1 : 0); // the one on the ticket isn't "earlier" yet
        pastP.textContent = past.length ? "Earlier: " + past.join(", ") : "";
        autoRow.setAttribute("aria-checked", !!prefs.auto);
        paint();
      }
    };
    if (window.ResizeObserver) new ResizeObserver(function () { if (open && (arena.clientWidth !== area.w || arena.clientHeight !== area.h)) paint(true); }).observe(arena);
    return api;
  })();
  function queue() { return $("#queue > li").filter(function () { return $(this).data("media"); }); }

  /* ===== the frame: top bar, video, deck, side panel ===== */
  var NAMES = { top: "Top bar", deck: "Now playing", side: "Side panel", notice: "Notice", poll: "Poll", list: "Playlist", chat: "Chat", people: "Who's here" };
  var shows = $.extend({ top: true, deck: true, side: true, notice: true, poll: true, list: true, chat: false, people: true }, load("panels", {})), hidden = null, alreadyOnly = false;
  var side = el("aside"), deck = el("div"), stage = el("div"), cards = {}, looks, panels, edge;
  side.id = "ll-side"; deck.id = "ll-deck"; stage.id = "ll-stage"; side.setAttribute("aria-label", "Playlist and chat"); stage.append(el("p"));
  function card(key, title) {
    var c = el("section", "ll-card ll-" + key), head = el("div", "ll-head"), fold = button("ll-fold", "", function () { set(key, !shows[key]); });
    fold.append(title, el("small")); head.append(fold); c.append(head, el("div", "ll-body"));
    cards[key] = { box: c, head: head, fold: fold, small: fold.querySelector("small"), body: c.lastElementChild };
    return c;
  }
  function preview(t) { if (cards.chat) cards.chat.last = t; heads(); }

  function build() {
    var bar = el("div", "ll-bar"), w = button("ll-open-wheel", "", function () { sound.wake(); wheel.open(); });
    w.append(icon("wheel"), "Wheel", el("b"));
    var lookB = button("ll-tool", "", function () { pop(looks, lookB); }, "Look: modes and overlays for the room"), panB = button("ll-tool", "", function () { pop(panels, panB); }, "Panels: choose what shows"), hideB = button("ll-tool", "", function () { set("side", false); }, "Hide the side panel");
    lookB.append(icon("look")); panB.append(icon("panels")); hideB.append(icon("hide"));
    bar.append(w, lookB, panB, hideB);
    looks = el("div", "ll-pop"); panels = el("div", "ll-pop"); looks.hidden = panels.hidden = true;
    side.append(bar, looks, panels, card("notice", "Notice"), card("poll", "Poll"), card("list", "Up next"), card("chat", "Chat"));
    var now = el("div", "ll-now"), next = el("div", "", ""); next.id = "ll-next"; now.append(next);
    var ctl = el("div", "ll-ctl"); ctl.style.display = "flex"; ctl.append(el("div", "ll-size"));
    deck.append(now, ctl);
    edge = button("", "", function () { bring(); }, "Bring the panels back"); edge.id = "ll-edge";
    document.addEventListener("pointerdown", function (e) { if (!e.target.closest || !e.target.closest(".ll-pop, .ll-tool")) pop(null); });
    document.addEventListener("keydown", function (e) { if (e.key !== "Escape" || e.defaultPrevented || wheel.isOpen()) return; if (!looks.hidden || !panels.hidden) pop(null); else if (hidden && !$(".modal.in").length) bring(); });
  }
  // CyTube's own pieces, moved into place. Safe to run again after CyTube's layout code has shuffled them.
  function arrange() {
    var wrap = id("wrap"), page = id("mainpage"), video = id("videowrap");
    if (!wrap || !page) return;
    [stage, deck, side, edge, wheel.box].forEach(function (n) { if (n.parentNode !== wrap) wrap.append(n); });
    if (video && (deck.contains(video) || side.contains(video))) (id("main") || page.firstElementChild).append(video);
    function put(node, into, first) { node = typeof node === "string" ? id(node) : node; if (node && node.parentNode !== into) { if (first) into.prepend(node); else into.append(node); } }
    put("announcements", side); if (id("announcements")) side.insertBefore(id("announcements"), cards.notice.box);
    put("motdwrap", cards.notice.body);
    put("pollwrap", cards.poll.body); put("playlistmanagerwrap", cards.list.body);
    put("rightpane", cards.list.body); put("plcontrol", cards.list.head);
    put("chatwrap", cards.chat.body); put("leftcontrols", cards.chat.body);
    var box = id("queue") && id("queue").parentNode; if (box && box.id !== "rightpane-inner") box.classList.add("ll-queuebox");
    var now = deck.querySelector(".ll-now"), ctl = deck.querySelector(".ll-ctl"), sizes = deck.querySelector(".ll-size");
    put("currenttitle", now, true); put("drinkbar", ctl, true); put("resize-video-smaller", sizes); put("resize-video-larger", sizes); put("videocontrols", ctl);
    var v = document.querySelector("#videowrap .embed-responsive"); if (v && over.parentNode !== v) v.append(over);
    body.classList.toggle("ll-no-video", !video); stage.firstChild.textContent = video ? "" : "The video is switched off. Reload the page to bring it back.";
    ["rightpane-inner", "leftcontrols"].forEach(function (n) { if (id(n)) id(n).style.marginTop = ""; });
  }
  function apply() {
    place(function () { ["top", "deck", "side"].forEach(function (k) { body.classList.toggle("ll-no-" + k, !shows[k]); }); });
    ["notice", "poll", "list", "chat"].forEach(function (k) { cards[k].box.classList.toggle("ll-shut", !shows[k]); cards[k].fold.setAttribute("aria-expanded", !!shows[k]); });
    var ul = id("userlist"); if (ul && (ul.style.display === "none") === !!shows.people && window.$) $("#userlisttoggle").trigger("click", [true]);
    // CyTube folds the message itself; ours folds the card, so keep the message showing inside it
    if (id("motd") && id("motd").style.display === "none") $("#togglemotd").trigger("click");
    menus(); heads(); settle();
  }
  function set(key, on) { shows[key] = !!on; if (key !== "chat" && on) hidden = null; store("panels", shows); apply(); if (key === "chat" && on && window.scrollChat) scrollChat(); }
  function videoOnly() {
    if (shows.top || shows.deck || shows.side) { hidden = { top: shows.top, deck: shows.deck, side: shows.side }; alreadyOnly = false; } else alreadyOnly = true;
    shows.top = shows.deck = shows.side = false; store("panels", shows); pop(null); apply();
    body.classList.add("ll-hint"); setTimeout(function () { body.classList.remove("ll-hint"); }, 3000);
  }
  function bring() { $.extend(shows, hidden || { side: true }); if (!shows.side) shows.side = true; hidden = null; store("panels", shows); apply(); }
  // The video may slide to its new place only if no panel, where it stands now, touches the spot the video is leaving. Otherwise it is there at once.
  // The slide is switched off again afterwards: a window that is not being drawn stops the browser's animation clock, and would leave the video part way.
  var gliding;
  function still() { clearTimeout(gliding); body.classList.remove("ll-glide"); }
  function place(change) {
    var video = id("videowrap"), was = video && video.getBoundingClientRect();
    clearTimeout(gliding); body.classList.add("ll-glide"); change();
    var touched = !was || [side, deck, document.querySelector(".navbar")].some(function (n) {
      var r = n && n.getBoundingClientRect();
      return r && r.width && r.height && r.left < was.right - 1 && r.right > was.left + 1 && r.top < was.bottom - 1 && r.bottom > was.top + 1;
    });
    if (touched) still(); else gliding = setTimeout(still, 400);
  }
  var settling;
  function settle() { // tell CyTube's player about its new size, now and once the move has finished
    spare(); if (window.handleVideoResize) handleVideoResize();
    clearTimeout(settling); settling = setTimeout(function () { spare(); if (window.handleVideoResize) handleVideoResize(); if (window.SCROLLCHAT && shows.chat) scrollChat(); }, 360);
  }
  function spare() { var v = id("videowrap"); body.classList.toggle("ll-spare", !v || root.clientWidth - v.getBoundingClientRect().right >= 13); }

  function pop(which, from) {
    [looks, panels].forEach(function (p) { p.hidden = p !== which || !p.hidden; });
    side.querySelectorAll(".ll-bar .ll-tool").forEach(function (b) { b.setAttribute("aria-expanded", b === from && !which.hidden); });
    menus();
  }
  function row(role, on, text, small, fn, mark, lead) {
    var b = button("ll-row", "", fn), s = el("span", "", text); b.setAttribute("role", role); b.setAttribute("aria-checked", !!on);
    if (small) s.append(el("small", "", small)); if (lead) b.append(lead); b.append(s, el("i", mark)); return b;
  }
  function menus() {
    if (!panels) return;
    if (!looks.hidden) {
      var okM = may("WHO_CAN_SWITCH_MODES"), okO = may("WHO_CAN_SWITCH_OVERLAYS"), kids = [el("h4", "", "Mode, for the whole room")];
      [""].concat(Object.keys(S.MODES)).forEach(function (k) {
        var sw = el("i", "ll-swatch" + (k ? " ll-mode-" + k : "")), m = S.MODES[k];
        if (k) sw.style.backgroundImage = m.pictures && m.pictures.backdrop ? "url(" + JSON.stringify(m.pictures.backdrop) + ")" : "var(--art-backdrop)";
        var r = row("menuitemradio", look.mode === k, k ? m.name : "Everyday", "", function () { switchLook("mode", k); }, "ll-tick", sw); r.disabled = !okM; kids.push(r);
      });
      kids.push(el("h4", "", "Over the video, for the whole room"));
      Object.keys(S.OVERLAYS).forEach(function (k) { var r = row("menuitemcheckbox", look.over === k, S.OVERLAYS[k].name, S.OVERLAYS[k].about, function () { switchLook("over", look.over === k ? "" : k); }, "ll-switch"); r.disabled = !okO; kids.push(r); });
      kids.push(el("p", "", !named() ? "Type a guest name in chat to switch these." : okM || okO ? "Everyone in the room sees the change." : "Only moderators can switch these."));
      fill(looks, kids);
    }
    if (!panels.hidden) {
      var list = [row("menuitem", false, "Video only", "Bring everything back from the edge of the window, or with Esc", videoOnly, ""), el("h4", "", "Show on my screen")];
      ["top", "deck", "notice", "poll", "list", "chat", "people"].forEach(function (k) { list.push(row("menuitemcheckbox", shows[k], NAMES[k], "", function () { set(k, !shows[k]); }, "ll-switch")); });
      list.push(el("h4", "", "Everything")); list.push(row("menuitem", false, "Open it all", "", function () { Object.keys(shows).forEach(function (k) { shows[k] = true; }); store("panels", shows); apply(); }, ""));
      var credit = document.querySelector("#footer .credit"); if (credit) list.push(credit.cloneNode(true));
      fill(panels, list);
    }
  }
  function heads() {
    if (!cards.chat) return;
    var text = id("plcount") ? id("plcount").textContent + ", " + id("pllength").textContent : "", here = people().length;
    cards.list.small.textContent = text;
    cards.chat.small.textContent = shows.chat ? "" : cards.chat.last || (here ? here + " here" : "");
    var motd = id("motd"), poll = document.querySelector("#pollwrap .well"), hasMotd = motd && (motd.textContent.trim() || motd.querySelector("img, iframe, video"));
    cards.notice.box.hidden = !hasMotd; cards.notice.small.textContent = shows.notice || !hasMotd ? "" : motd.textContent.trim();
    cards.poll.box.hidden = !poll; var h = document.querySelector("#pollwrap .well h3"); cards.poll.small.textContent = shows.poll || !h ? "" : h.textContent;
    var active = document.querySelector("#queue > .queue_active"), nx = active ? $(active).nextAll(".queue_entry").first() : $("#queue > li").first(), n = id("ll-next");
    if (!nx.length && active) nx = $("#queue > li").first().not(active);
    if (n) n.textContent = nx.length && nx.data("media") ? "Next: " + nx.data("media").title : "";
  }

  /* playlist rows: a small picture for YouTube videos, a labelled tile for the rest */
  var KIND = { gd: "Drive", fi: "File", vi: "Vimeo", dm: "Daily", tw: "Twitch", tv: "Twitch", li: "Live", sc: "Sound", cu: "Embed", hb: "Live", rt: "Live", hl: "Live", pt: "PeerTube", od: "Odysee", bc: "BitChute", bn: "Banned", nv: "Nico", sb: "Stream", cm: "Media", yt: "YouTube" };
  function art(li) {
    var m = $(li).data("media");
    if (!m || li.querySelector(".ll-art, img")) return;
    var a = el("span", "ll-art", KIND[m.type] || "Video");
    if (m.type === "yt" && /^[\w-]{11}$/.test(m.id)) { var i = el("img"); i.alt = ""; i.loading = "lazy"; i.onerror = function () { i.remove(); }; i.src = "https://i.ytimg.com/vi/" + m.id + "/mqdefault.jpg"; a.append(i); }
    li.prepend(a);
  }

  /* ===== joining CyTube's page ===== */
  function after(name, fn) { var was = Callbacks[name]; Callbacks[name] = function (d) { was.apply(this, arguments); fn(d); }; }
  // read each chat line before CyTube draws it
  var draw = Callbacks.chatMsg, seenLines = {}, seenOrder = [];
  Callbacks.chatMsg = function (d) {
    var meta = d.meta || {}, text = plain(d.msg), mine = same(d.username, CLIENT.name), ignored = window.IGNORED && IGNORED.indexOf(d.username) >= 0;
    if (mine) { if (d.time > joinedAt) spent(1); heard(d.username, text); }
    var m = !meta.shadow && !meta.action && d.username !== "[server]" && parse(text);
    if (!m || ignored && m.kind === "odd") { newest = Math.max(newest, d.time || 0); draw(d); if (!meta.shadow && !ignored && d.username !== "[server]") preview(d.username + ": " + text); return; }
    var key = d.time + "|" + d.username + "|" + text; // CyTube repeats recent lines after a dropped connection
    if (seenLines[key]) return;
    seenLines[key] = 1; seenOrder.push(key); if (seenOrder.length > 200) delete seenLines[seenOrder.shift()];
    if (d.time <= joinedAt) return; // already read when this script started
    lag = Math.min(lag, (Date.now() - d.time) / 1000); newest = Math.max(newest, d.time);
    if (m.kind !== "odd" && m.kind !== "won") known[low(d.username)] = 1;
    var verdict = follow(d.username, meta.modflair, text, d.time);
    if (verdict === "fake" || verdict === "old") {
      var buf = id("messagebuffer"), end = buf.lastElementChild; draw(d); // CyTube draws nothing for people you ignore
      if (buf.lastElementChild !== end) tagFake(buf.lastElementChild, verdict === "old" ? "spun before you got here, not checked" : ""); if (!ignored) preview(d.username + ": " + text); }
    else if (window.LASTCHAT) LASTCHAT.time = Math.max(LASTCHAT.time, d.time);
    if (m.kind === "won" && waiting && waiting.won) { clearTimeout(waiting.timer); waiting = null; pump(); }
  };
  // private messages between copies of this script stay out of sight
  var pm = Callbacks.pm;
  Callbacks.pm = function (d) {
    var text = plain(d.msg);
    if (text.indexOf(SECRET) !== 0) return pm(d);
    if (d.time) { lag = Math.min(lag, (Date.now() - d.time) / 1000); newest = Math.max(newest, d.time); }
    if (same(d.username, CLIENT.name)) receipt(text); else answerPart(d.username, text);
  };
  after("setUserMeta", function (d) { flipped(d.name, d.meta && d.meta.afk); });
  after("addUser", function (d) { away[low(d.name)] = { at: 0, was: !!(d.meta && d.meta.afk) }; });
  after("userLeave", function (d) { var k = low(d.name); delete known[k]; delete answered[k]; delete before[k]; delete turned[k]; dropJobs(d.name); });
  after("userlist", function (l) { away = bare(); l.forEach(function (u) { away[low(u.name)] = { at: 0, was: !!(u.meta && u.meta.afk) }; }); });
  after("disconnect", function () { if (waiting) clearTimeout(waiting.timer); waiting = null; dropJobs(); });
  after("connect", function () { inStep = whole = vouched = false; since = 0; arrived = Date.now(); before = bare(); misses = 0; if (asking) clearTimeout(asking.timer); asking = null; askedAt = -1e9; setTimeout(function () { ask(); }, 2500); });
  after("login", function (d) { if (d.success) setTimeout(function () { ask(); wheel.refresh(); menus(); }, 400); });
  after("cooldown", function (ms) { if (waiting) { clearTimeout(waiting.timer); var w = waiting; w.timer = setTimeout(function () { if (waiting === w) send(); }, (+ms || 1000) + 300); } });
  after("noflood", function (d) { if (waiting && d.action === "chat") giveUp("You're muted on this channel, so the wheel can't hear you."); });
  after("clearchat", function () { current = null; preview(""); });
  ["userlist", "addUser", "userLeave", "rank", "setUserRank", "setPermissions", "playlist", "queue", "delete", "moveVideo", "setCurrent"].forEach(function (k) { after(k, function () { soon(); }); });
  var soonTimer; function soon() { clearTimeout(soonTimer); soonTimer = setTimeout(function () { heads(); if (wheel.isOpen() && !(spin && !spin.done)) wheel.refresh(); }, 120); }
  after("setPlaylistMeta", heads);

  // the notice: keep our tag out of the editor, and don't wipe an edit in progress just because the mode changed
  var setMotd = Callbacks.setMotd;
  Callbacks.setMotd = function (html) {
    var box = id("cs-motdtext"), typed = box && box.value, was = CHANNEL.motd, onlyTag = untag(html) === untag(was);
    setMotd(html);
    if (box) box.value = onlyTag && typed != null ? untag(typed) : untag(html);
    heads(); heardMotd(html, was);
  };
  // saving the message from this page takes the tag along, so there is nothing to put back afterwards
  $("#cs-motdsubmit").off("click").on("click", function () { clearTimeout(keepTimer); var text = untag($("#cs-motdtext").val()); socket.emit("setMotd", { motd: S.REMEMBER_IN_MOTD && inStep ? withTag(text) : text }); });

  // the title without "Currently Playing:" in front of it
  function nowPlaying() { var t = id("currenttitle"); if (!t) return; t.textContent = t.title = t.textContent.replace(/^Currently Playing: /, ""); heads(); }
  after("changeMedia", nowPlaying);
  // poll results as bars
  function pollBars() {
    $("#pollwrap .well").each(function () {
      var b = $(this).find(".option > button"), total = 0;
      b.each(function () { total += parseInt(this.textContent, 10) || 0; });
      b.each(function () { this.parentNode.style.setProperty("--share", total ? (parseInt(this.textContent, 10) || 0) / total : 0); });
    });
    heads();
  }
  after("newPoll", pollBars); after("updatePoll", pollBars);

  build();
  if (id("chatwrap")) id("chatwrap").addEventListener("click", function (e) { // the user menu would be cut off by the list, so float it
    if (!e.target.closest || !e.target.closest(".userlist_item")) return;
    var item = e.target.closest(".userlist_item");
    setTimeout(function () { var m = item.querySelector(".user-dropdown"); if (!m || m.style.display === "none") return; var r = item.getBoundingClientRect(); m.style.position = "fixed"; m.style.top = Math.max(8, Math.min(r.bottom + 4, window.innerHeight - m.offsetHeight - 8)) + "px"; m.style.left = Math.max(8, Math.min(r.left, window.innerWidth - m.offsetWidth - 12)) + "px"; }, 0);
  }, true);
  $("#userlisttoggle, #usercount").on("click", function (e, ours) { if (ours) return; shows.people = id("userlist").style.display !== "none"; store("panels", shows); menus(); });
  $("#newpollbtn").on("click", function () { if (!shows.poll) set("poll", true); heads(); });
  if (id("pollwrap")) new MutationObserver(heads).observe(id("pollwrap"), { childList: true });
  if (id("queue")) new MutationObserver(function (r) { r.forEach(function (x) { x.addedNodes.forEach(function (n) { if (n.nodeType === 1 && n.classList.contains("queue_entry")) art(n); }); }); soon(); }).observe(id("queue"), { childList: true });
  $("#queue").on("mouseover focusin", ".btn", function () { if (!this.title) this.title = this.textContent.trim(); });

  // "make the video larger / smaller" now gives width to, or takes it from, the side panel
  var grow = load("grow", 0);
  function widen(by) { grow = Math.max(-6, Math.min(8, grow + by)); store("grow", grow); place(function () { root.style.setProperty("--grow", grow * 24 + "px"); root.style.setProperty("--side", grow ? "clamp(15rem, calc(20vw + var(--grow)), 40rem)" : ""); if (!grow) root.style.removeProperty("--side"); }); settle(); }
  if (window.CyTube && CyTube.ui) CyTube.ui.changeVideoWidth = function (d) { widen(-d); };
  // Full screen: the whole page goes full screen with only the video showing, so overlays and spins still appear
  $("#fullscreenbtn").off("click").attr("title", "Fill the screen (keeps overlays and the wheel)").on("click", function () {
    var fn = root.requestFullscreen || root.webkitRequestFullscreen || root.mozRequestFullScreen;
    videoOnly(); if (fn) { try { var p = fn.call(root); if (p && p.catch) p.catch(function () {}); } catch (e) { /* the window view still works */ } }
  });
  ["fullscreenchange", "webkitfullscreenchange"].forEach(function (ev) { document.addEventListener(ev, function () { if (!document.fullscreenElement && !document.webkitFullscreenElement && hidden && !alreadyOnly) bring(); }); });

  // CyTube's layout choices move the page's pieces about; put them back afterwards
  if (window.applyOpts) { var applyOpts0 = window.applyOpts; window.applyOpts = function () { applyOpts0.apply(this, arguments); arrange(); apply(); }; }
  if (window.removeVideo) { var removeVideo0 = window.removeVideo; window.removeVideo = function (e) { removeVideo0(e); arrange(); settle(); }; }
  if (window.chatOnly) {
    var chatOnly0 = window.chatOnly;
    window.chatOnly = function () {
      wheel.close(); body.classList.remove("ll"); ["ll-no-top", "ll-no-deck", "ll-no-side"].forEach(function (c) { body.classList.remove(c); });
      if (id("userlist")) id("userlist").style.display = ""; chatOnly0(); body.append(wheel.box);
      $("#chatheader").append($("<span/>").addClass("label label-default pull-right pointer").text("Wheel").on("click", function () { wheel.open(); }));
    };
  }
  // picking another CyTube theme in Options loads it after this one; keep this one on top
  new MutationObserver(function () { var base = id("usertheme"), ours = id("chanexternalcss") || id("chancss"); if (base && ours && ours.compareDocumentPosition(base) & 4) document.head.append(ours); }).observe(document.head, { childList: true });
  window.addEventListener("resize", function () { still(); settle(); });
  if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener("loadingdone", function () { wheel.repaint(); });

  /* ===== starting up ===== */
  var joinedAt = window.LASTCHAT ? LASTCHAT.time : 0;
  // Chat already on screen (CyTube replays the last 15 lines). Picks and modes are read from it. Old results are shown
  // as what somebody said, never as the wheel's word: the exact server time is gone, so they can't be checked.
  function catchUp() {
    var buf = id("messagebuffer"), rows = [].slice.call(buf.children), prev = {}, flairs = { userlist_op: 2, userlist_owner: 3, userlist_siteadmin: 255 }, lastTalk = "", tail = null, lastSpin = null;
    function apart(a, b) { a = /(\d+):(\d+):(\d+)/.exec(a || ""); b = /(\d+):(\d+):(\d+)/.exec(b || ""); return a && b ? ((b[1] - a[1]) * 3600 + (b[2] - a[2]) * 60 + (b[3] - a[3]) + 86400) % 86400 : 0; }
    var readable = rows.map(function (r) {
      var who = /(?:^|\s)chat-msg-([\w-]+)/.exec(r.className), said = r.lastElementChild;
      if (!who || !said) return null;
      var tag = r.querySelector(".username"), rank = 0;
      if (tag) { for (var k in flairs) if (tag.parentNode.classList.contains(k)) rank = flairs[k]; prev = { who: who[1], rank: rank }; } else if (prev.who === who[1]) rank = prev.rank;
      return { row: r, who: who[1], rank: rank, text: plain(said.innerHTML), when: (r.querySelector(".timestamp") || {}).textContent || "" };
    });
    // A spin still turning can be joined only when it is the very last line, because CyTube keeps that line's exact time.
    // What it says is on the wheel is never taken as the list: anyone can type such a line.
    var final = readable.filter(Boolean).pop();
    buf.textContent = "";
    rows.forEach(function (r, i) {
      var x = readable[i], m = x && parse(x.text);
      if (!m) { buf.append(r); if (x) lastTalk = x.who + ": " + x.text; return; }
      if (m.kind === "no") { known[low(x.who)] = 1; note(x.who, { kind: "text", text: " says " + m.who + "'s spin didn't count" }); return; }
      if (m.kind === "odd" || rankOf(x.who, x.rank) < need(RULE[m.kind])) { buf.append(r); if (m.kind === "odd") tagFake(r); else whole = false; return; }
      if (m.kind !== "won") known[low(x.who)] = 1;
      if (m.kind === "mode" || m.kind === "over") { setLook(m.kind, m.key, joinedAt || 1); note(x.who, m); return; }
      if (m.kind === "add" || m.kind === "take" || m.kind === "clear") { change(m, x.who, 0); note(x.who, m); return; }
      if (m.kind === "spin") {
        // two spins close together: only the first counted, and here there is no telling which one that was
        var close = lastSpin !== null && apart(lastSpin, x.when) < S.SPIN_SECONDS + 2; lastSpin = x.when;
        if (m.off && !(whole && !close && !listFor(m, 0))) { if (close || !whole) whole = false; change({ kind: "take", items: [m.off] }, x.who, 0); }
        if (x === final && !close) tail = { who: x.who, m: m }; else { missedOne = true; hush = performance.now() + (S.SPIN_SECONDS + 1) * 1000; note(x.who, { kind: "text", text: " spun the wheel before you got here" }); }
        return;
      }
      missedOne = false; buf.append(r); r.append(el("em", "ll-fake", "before you got here, not checked")); r.lastElementChild.style.color = "var(--faint)";
    });
    if (named() && people().length === 1 && same(people()[0], CLIENT.name)) whole = true; // nobody else is here to have another list
    if (tail) {
      var age = (Date.now() - joinedAt) / 1000;
      if (whole && listFor(tail.m, 0) && age > -3 && age < S.SPIN_SECONDS + 0.5) start(tail.who, tail.m, joinedAt, Math.max(0, age));
      else if (named() && !whole) keep({ m: tail.m, user: tail.who, time: joinedAt }); // the room will tell
      else leftOut(tail.who);
    }
    past = []; stamp = 0; newest = joinedAt;
    if (!current && lastTalk) preview(lastTalk);
  }

  body.classList.add("ll"); if (id("chatline") && !id("chatline").placeholder) id("chatline").placeholder = "Say something";
  arrange(); if (grow) widen(0);
  CHANNEL.motd = CHANNEL.motd || ""; if (id("cs-motdtext")) id("cs-motdtext").value = untag(id("cs-motdtext").value);
  apply(); $("#queue > .queue_entry").each(function () { art(this); });
  nowPlaying(); pollBars(); catchUp();
  var kept = tagged(CHANNEL.motd); if (kept) mergeLook(kept);
  heads(); wheel.refresh();
  if (window.SCROLLCHAT) scrollChat();
  setTimeout(function () { body.classList.add("ll-ready"); }, 400);
  if (named()) setTimeout(function () { ask(); }, 300);

  window.LAMPLIGHT = {
    wheel: wheel, plan: plan, faces: FACES, route: function (p, n, face) { return route(p, n, FACES[face || prefs.face]); }, angleAt: angleAt, under: under, parse: parse, lines: lines, spinLine: spinLine, sum: sum, set: set, videoOnly: videoOnly, bring: bring, switchLook: switchLook, shows: shows, sound: sound, prefs: prefs,
    state: function () { return { picks: titles(), by: picks.map(function (p) { return p.by; }), pending: pending.slice(), look: { mode: look.mode, over: look.over }, spin: spin, inStep: inStep, unsure: unsure(), whole: whole, asking: !!asking, lookAt: lookAt, known: Object.keys(known), results: results.slice() }; }
  };
})();
