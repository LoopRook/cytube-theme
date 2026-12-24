/* LAMPLIGHT: a CyTube theme with a shared wheel, room modes and a picture over the video. Goes with theme.css.

   ==================== SETTINGS YOU CAN CHANGE ==================== */
var LAMPLIGHT_SETTINGS = {

  // Who may do what. Use "everyone", "members" (people with an account) or "moderators".
  WHO_CAN_SPIN: "everyone",             // spin the wheel
  WHO_CAN_EDIT_THE_WHEEL: "everyone",   // add and remove picks
  WHO_CAN_SWITCH_MODES: "everyone",     // turn anime night on or off for the whole room
  WHO_CAN_SWITCH_OVERLAYS: "everyone",  // put a picture over the video for the whole room
  WHO_CAN_SWITCH_BACKGROUND: "moderators", // change the room's Background from the Look menu. Everybody else doesn't see that part of the menu

  // The wheel
  SPIN_SECONDS: 7,                      // how long a spin lasts (each one varies by up to half a second)
  OPENS_FOR_EVERYONE: true,             // when someone spins, the wheel opens on every screen
  CLOSES_AFTER_SECONDS: 14,             // ...and closes by itself this long after the winner (0 = stays open)
  SOUND_ON: true,                       // whether people start with the sound on. Everyone can turn it off or change how loud it is for themselves
  SOUND_VOLUME: "normal",               // how loud people start with: "quiet", "normal" or "loud"
  WHEEL_LOOK: "dial",                   // the look people start with: "dial" (Quiet dial) or "close" (Close-up). Each person can switch their own

  // The room remembers its mode and Background in the channel's message (MOTD), as an invisible tag, whenever somebody allowed
  // to edit that message is in the room. Set to false and the script never touches your message.
  REMEMBER_IN_MOTD: true,

  // The colour of the room, the same for everybody: what it has until somebody allowed picks another from the Look menu.
  // "tint" (taken from the preview picture of whatever is playing), "black", "matte", "navy", "slate", "forest", "plum", "brown",
  // or a colour of your own, such as "#402030". Bright ones are darkened until white words read well on them. A mode brings its own colours while it is on.
  BACKGROUND: "tint",

  // Room modes. To add your own pictures, put an https address between the quotes. Empty = the built-in drawing.
  MODES: {
    anime: {
      name: "Anime night",
      overlay: null,                    // null = leave the overlay alone, "show", "big" or "move" = also turn on that one (see OVERLAYS), "" = turn it off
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
    show: { name: "MST3K", about: "As on the show", picture: "mst-a.png" },
    big: { name: "MST3K Pointing", about: "Larger figures, one of them pointing", picture: "mst-c.png" },
    // "moving" is the folder with this one's pieces, "walk" the one with the walks. The still picture shows until they are here, and for people whose computer is set to less movement
    move: { name: "MST3K Moving", about: "They walk in, move a little, and walk out", picture: "mst-m.png", moving: "seated/", walk: "walk/" }
  },
  PICTURES_FROM: "",                    // the folder with those files, as an https address. Empty = the folder theme.js itself came from.
                                        // If theme.js is not called that, or lives apart from theme.css, fill this in

  // How much MST3K Moving moves: "barely", "little", "lively" or "never". Or give the least and the most seconds from one movement to the next, for example [5, 15].
  // Everybody needs the same setting to see the same thing: after a change, people see it once they reload the page.
  MOVING_FIGURES: "lively",             // turning, nodding, leaning, laughing.   barely 20 to 60 s, little 8 to 30 s, lively 2.5 to 9 s
  MOVING_ARM: "little",                 // the arm going up to point.   barely 8 to 15 min, little 3 to 6 min, lively 35 to 90 s
  MOVING_WALK: true,                    // the three walk in when MST3K Moving is switched on, and out when it is switched off. false = they appear and vanish

  // The channel's notice (CyTube calls it the MOTD). true = one line at the top of Chat, a press opens it. false = never shown in the room.
  // The room's mode and Background are remembered in it either way, unseen.
  SHOW_NOTICE: false,

  // Saved lists: a tab with your own lists of videos, kept in the database of the "saved playlists" userscript. Each person connects their own,
  // and its address stays in their browser: never write it in here. Anyone who hasn't connected one sees only a short form in that tab. false = no tab.
  LISTS: true
};
/* A channel can change any setting above without its own copy of this file: in Channel Settings, Edit, Javascript, write for example
     window.LAMPLIGHT_CHANNEL = { SHOW_NOTICE: true, WHO_CAN_SPIN: "moderators" };
   Only names that exist above are taken, and only values of the right kind: anything else is as if it were not there. "false" and "7" in
   quotes are understood. A WHO_CAN_ setting that makes no sense means moderators. */
(function (mine) {
  var S = LAMPLIGHT_SETTINGS;
  function thing(x) { return !!x && typeof x === "object" && !Array.isArray(x); }
  // a mode or a picture over the video: always with a name, and nothing but text in the places for text
  function entry(k, x) {
    var o = {}; Object.keys(x).forEach(function (n) { if (typeof x[n] === "string") o[n] = x[n]; });
    if (!o.name || !o.name.trim()) o.name = k;
    if (thing(x.pictures)) { o.pictures = {}; Object.keys(x.pictures).forEach(function (n) { if (typeof x.pictures[n] === "string") o.pictures[n] = x.pictures[n]; }); }
    return o;
  }
  function right(k, v) { // the value to use, or undefined
    var usual = S[k], t = typeof v, set;
    if (/^WHO_/.test(k)) return t === "string" || t === "number" && isFinite(v) ? v : "moderators";
    if (typeof usual === "boolean") return t === "boolean" ? v : /^\s*true\s*$/i.test(v) ? true : /^\s*false\s*$/i.test(v) ? false : undefined;
    if (typeof usual === "number") { if (t === "string" && v.trim()) v = +v; return typeof v === "number" && v >= 0 && v <= 3600 ? v : undefined; }
    if (thing(usual)) { if (!thing(v)) return undefined; set = {}; Object.keys(v).forEach(function (n) { if (/^\w+$/.test(n) && thing(v[n])) set[n] = entry(n, v[n]); }); return set; }
    return t === "string" || /^MOVING_/.test(k) && Array.isArray(v) ? v : undefined;
  }
  if (thing(mine)) Object.keys(mine).forEach(function (k) { try { var v = Object.prototype.hasOwnProperty.call(S, k) ? right(k, mine[k]) : undefined; if (v !== undefined) S[k] = v; } catch (e) { /* as if it were not there */ } });
})(window.LAMPLIGHT_CHANNEL);
/* ==================== END OF SETTINGS ====================

   How the room stays in step. There is no server of ours, so everything travels as ordinary chat sentences:
     "added Paddington 2 to the wheel", "took Kaz off the wheel", "is spinning the wheel: Ann, Bob, Cy",
     "The wheel picked Bob!", "turned on Anime night", "set the background to Plum".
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
  function need(what) { var v = S[what]; return typeof v === "number" && isFinite(v) ? v : has(NEED, v) ? NEED[v] : 2; }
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
      if ((m = /^set the background to (.+)$/.exec(t))) return ground.key(m[1]) ? { kind: "ground", key: ground.key(m[1]) } : null;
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
  // What the pictures were called before. Chat lines, the tag in the channel's message and settings may still say so.
  var OLD = { "seats": "show", "cinema seats": "show", "mst3k silhouettes": "show", "mst3k big silhouettes": "big" };
  function overKey(k) { return k && !has(S.OVERLAYS, k) && has(OLD, low(k)) ? OLD[low(k)] : k; }
  function byName(set, name, kind) {
    for (var k in set) if (same(set[k].name, name)) return { kind: kind, key: k };
    return kind === "over" && has(S.OVERLAYS, overKey(name)) ? { kind: kind, key: overKey(name) } : null;
  }
  var RULE = { add: "WHO_CAN_EDIT_THE_WHEEL", take: "WHO_CAN_EDIT_THE_WHEEL", clear: "WHO_CAN_EDIT_THE_WHEEL", spin: "WHO_CAN_SPIN", won: "WHO_CAN_SPIN", mode: "WHO_CAN_SWITCH_MODES", ground: "WHO_CAN_SWITCH_BACKGROUND", over: "WHO_CAN_SWITCH_OVERLAYS" };

  /* ===== the room's shared state ===== */
  var picks = [];            // [{ t: title, by: who added it }], the same on every screen
  var past = [];             // recent versions of the list, so a spin sent just before someone's edit still counts
  var stamp = 0;             // server time of the last change applied here
  var log = [];              // changes and spins heard while catching up, to lay over an answer that was sent before them
  var pending = [];          // my own picks that chat hasn't echoed yet
  var look = { mode: "", over: "", ground: "" }; // ground "" = what the settings say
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
    if (m.kind === "mode" || m.kind === "over" || m.kind === "ground") { setLook(m.kind, m.key, time); letGo = false; note(user, m); remember(); earlier(user); return "ok"; }
    if (m.kind === "won") return result(user, m);
    if (m.kind === "spin") { m.kept = mayNotTake(m, user, flair); return start(user, m, time); }
    keep({ m: m, user: user, time: time });
    change(m, user, time);
    if (same(user, CLIENT.name)) { var came = m.kind === "add" ? m.items.map(clean).map(low) : []; pending = pending.filter(function (p) { return find(p) < 0 && came.indexOf(low(p)) < 0; }); }
    note(user, m); wheel.changed(); earlier(user);
    return "ok";
  }
  // "took X off and is spinning" from somebody who may spin but not edit: the spin counts, and X stays on the wheel.
  // Settled when the line is heard: by the time it is worked through, they may have left, and their rank with them
  function mayNotTake(m, user, rank) { return !!m.off && rankOf(user, rank) < need(RULE.take); }
  function keep(x) { log.push(x); if (log.length > 300) log.shift(); }
  // Somebody who was here before me runs this script after all, so they can tell me the room's list
  function earlier(user) { if (before[low(user)] && !whole) askAgain(); }

  // A spin counts only if it names the list this screen can trust. Until there is one, the spin waits (see "catching up").
  function ends(time) { return time + plan(time, 2).secs * 1000 + 400; }
  function clock() { return Date.now() - (isFinite(lag) ? lag * 1000 : 0); } // about what CyTube's own clock says
  function telling(time) { var l = (Date.now() - time) / 1000; if (l < lag) { lag = l; moving.clock(); } } // CyTube's clock, read off something that has just come in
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
    if (m.off && !m.kept) { var off = { kind: "take", items: [m.off] }; keep({ m: off, user: user, time: time }); change(off, user, time); }
    var n = names ? names.length : m.n;
    if (n < 2 || n > MAX) return "fake";
    if (!names) { names = []; for (var i = 1; i <= n; i++) names.push("No. " + i); }
    // unchecked: only on a screen that can't ask (not signed in). It shows the spin, says so, and never passes the result on.
    spin = { by: user, mine: same(user, CLIENT.name), names: names, without: m.kept ? m.off : "", blank: !m.names && names[0] === "No. 1", time: time, plan: plan(time, n), unchecked: !checked, late: late != null }; missedOne = false;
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
    if (a.spare) return accept(a.spare.d, a.spare.from);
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
    var data = JSON.stringify({ q: sure ? 1 : 0, w: names, l: picks.map(function (p) { var i = names.indexOf(p.by); if (i < 0) i = names.push(p.by) - 1; return [p.t, i]; }), t: stamp, e: watched(), h: newest, s: spin && !spin.unchecked ? spin.time : roomSpin, m: look.mode, o: look.over, g: look.ground, a: [lookAt.mode, lookAt.over, lookAt.ground], u: ["mode", "over", "ground"].filter(hearsay), k: runners(), r: results });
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
    if (!d.q) for (var o in parts) if (parts[o].sure && now - parts[o].at < 5000) { asking.spare = { d: d, from: from }; return; }
    accept(d, from);
  }
  function proper(d) {
    function text(x) { return typeof x === "string"; }
    function num(x) { return typeof x === "number" && isFinite(x) && x >= 0; }
    function listOf(x, ok) { return x == null || Array.isArray(x) && x.length <= 1000 && x.every(ok); }
    return !!d && typeof d === "object" && Array.isArray(d.l) && d.l.length <= MAX && d.l.every(function (p) { return Array.isArray(p) && text(p[0]) && (p[1] == null || num(p[1])); }) &&
      num(d.t) && [d.e, d.h, d.s].every(function (x) { return x == null || num(x); }) && [d.m, d.o, d.g].every(function (x) { return x == null || text(x); }) &&
      listOf(d.w, text) && listOf(d.k, text) && listOf(d.r, text) && listOf(d.a, num) && listOf(d.u, text);
  }
  function accept(d, from) { try { adopt(d, from); } catch (e) { vouched = false; alone(); } }
  function adopt(d, who) {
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
    function doubt() { if (!mine && spin && spin.time > seen && !listFor({ names: spin.names, off: spin.without }, spin.time)) drop(); }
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
    mergeLook({ mode: d.m, over: d.o, ground: d.g, at: { mode: then[0], over: then[1], ground: then[2] }, hearsay: d.u || [] }, who);
    keepCopy(); remember();
    pending = pending.filter(function (p) { return find(p) < 0; });
    wheel.changed();
  }

  /* ===== mode, overlay and Background ===== */
  var exact = false; // while the chat already on screen is read: is this the very last line, the only one whose time is known?
  var lookAt = { mode: 0, over: 0, ground: 0 }; // the server time of the switch each one came from: the latest switch wins everywhere
  var over = el("div");
  over.id = "ll-over"; over.hidden = true;
  /* Two kinds of news about the look. FIRM: a chat line from somebody who may switch it, the channel's message, or the list
     answer of somebody who may switch it. HEARSAY: a list answer from anybody else. A newcomer to a room of ordinary members
     has nothing better, so it is shown, but only on that screen: it is never saved in the channel's message, it is handed on
     only as hearsay, and the next firm news replaces it. */
  var firm = { mode: { key: "", at: 0 }, over: { key: "", at: 0 }, ground: { key: "", at: 0 } };
  function hearsay(kind) { return look[kind] !== firm[kind].key || lookAt[kind] !== firm[kind].at; }
  // who: whose list answer it is; nobody = the channel's message
  function mergeLook(t, who) {
    t.over = overKey(t.over);
    ["mode", "over", "ground"].forEach(function (kind) {
      var v = t[kind] || "", at = +t.at[kind] || 0, f = firm[kind], ok = !who || (t.hearsay || []).indexOf(kind) < 0 && rankOf(who) >= need(RULE[kind]);
      if (kind === "ground") { if (v && !(v = ground.key(v))) return; if (v === ground.usual()) v = ""; } // one from a newer copy of this script, that I don't know: leave it
      else if (v && !has(kind === "mode" ? S.MODES : S.OVERLAYS, v)) return;
      if (!ok) { if (v === look[kind] || at <= lookAt[kind]) return; }
      else if (!hearsay(kind)) { if (v === look[kind] || !at || at < lookAt[kind]) return; }
      else if (at < f.at || !who && at === f.at && v === f.key) return; // the message saying again what it said before is no news
      if (v === look[kind]) { lookAt[kind] = at; firm[kind] = { key: v, at: at }; } else setLook(kind, v || (kind === "ground" ? ground.usual() : ""), at, true, !ok);
    });
  }
  function address(file) {
    try {
      var own = S.PICTURES_FROM, from = new URL(own || FROM, FROM), u;
      if (own && !/\/$/.test(from.pathname)) from.pathname += "/";
      u = new URL(file, from); if (own && !u.search && u.origin === from.origin) u.search = from.search;
      return u.href;
    } catch (e) { return file; }
  }
  var lost = bare(), stiff = bare(); // pictures, and pieces of the moving one, that didn't load on this screen: the menu says so
  function look4(key, src) { var i = new Image(); i.onload = function () { delete lost[key]; }; i.onerror = function () { lost[key] = 1; menus(); }; i.src = src; }
  function setLook(kind, key, at, keepOverlay, loose) { // loose: only hearsay
    function settled() { lookAt[kind] = at; if (!loose) firm[kind] = { key: look[kind], at: at }; }
    if (kind === "ground") { look.ground = key === ground.usual() ? "" : key; settled(); return menus(); }
    if (kind === "over") {
      look.over = key = overKey(key); settled();
      var o = S.OVERLAYS[key];
      over.hidden = !o; over.style.backgroundImage = o && o.picture ? "url(" + JSON.stringify(address(o.picture)) + ")" : "";
      if (o && o.picture) look4(key, address(o.picture));
      moving.show(key, at);
    } else {
      if (look.mode) body.classList.remove("ll-mode-" + look.mode);
      look.mode = key; settled();
      var m = S.MODES[key], art = m && m.pictures || {};
      if (key) body.classList.add("ll-mode-" + key);
      ["backdrop", "banner", "corner", "wheel"].forEach(function (slot) {
        if (art[slot]) body.style.setProperty("--art-" + slot, "url(" + JSON.stringify(art[slot]) + ")"); else body.style.removeProperty("--art-" + slot);
      });
      if (m && typeof m.overlay === "string" && !keepOverlay) setLook("over", m.overlay, at, false, loose);
      wheel.repaint("colours");
    }
    menus();
  }
  /* ===== the picture that moves =====
     Everybody sees the same movement at the same moment, and nothing is sent for it. Time, by CyTube's clock, is cut into
     equal stretches, one movement in each. Which one, how far and when within its stretch comes from the stretch's number
     alone, so every screen works out the same, also one that opens hours later. Between movements one timer waits; a
     movement is a transform the browser carries out by itself. */
  var moving = (function () {
    // piece: [left, top, width, height, turning point x, y, the piece it hangs on], in pixels of the 1920 x 1080 picture
    var PIECES = {
      "seats": [0, 987, 1920, 93],
      "man": [1664, 947, 131, 114, 1729, 1040], "man-head": [1703, 905, 48, 76, 1728, 969, "man"],
      "arm": [1745, 910, 54, 134, 1774, 988, "man"], "forearm": [1739, 842, 52, 94, 1777, 923, "arm"],
      "servo": [1562, 930, 75, 108, 1595, 1030], "servo-head": [1576, 914, 32, 50, 1592, 952, "servo"],
      "crow": [1837, 953, 38, 57, 1857, 1030], "crow-head": [1828, 914, 53, 73, 1846, 971, "crow"]
    };
    // how large the movements are, how long they take, and the least and most seconds from one to the next
    var FIGURES = { barely: [.6, 1.35, 20, 60], little: [1, 1, 8, 30], lively: [1.7, .8, 2.5, 9] };
    var ARM = { barely: [1, 1, 480, 900], little: [1, 1, 180, 360], lively: [1, 1, 35, 90] };
    var REST = [0, 0, 0, 1], DOWN = [-4, 172, 0, 1]; // a pose is [x, y, degrees, width]. REST for the arm is up, as it points
    var OPENING = 4000, LANDING = 2500, GLIDE = 1200, EASE = "cubic-bezier(.45,.05,.35,1)";

    // numbers that look random and are the same on every screen
    function dice(n, salt) {
      var a = Math.imul(n ^ Math.imul(salt, 0x9E3779B1), 0x85EBCA6B);
      return function () { a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    }
    // Each movement is a list of [seconds from its start, piece, pose, seconds it takes]. A figure stays as it is until its next one, as people do
    var MOVES = [
      [function (R) { return [[0, "servo-head", [0, 0, R.side(2, 4.5), .94], 1.3]]; },
        function () { return [[0, "servo-head", [0, 1, 3.5, 1], .45], [.5, "servo-head", REST, .45], [1, "servo-head", [0, 1, 3, 1], .4], [1.45, "servo-head", REST, .7]]; },
        function (R) { return [[0, "servo", [0, 0, R.side(.8, 1.8), 1], 1.9], [.3, "servo-head", REST, 1.6]]; }],
      [function (R) { return [[0, "man-head", [0, 0, R.side(2, 4.5), 1], 1.4]]; },
        function (R) { return [[0, "man", [0, 2.5, 0, 1], .9], [.95, "man", [0, 0, R.side(.4, 1.1), 1], 1.3], [1, "man-head", REST, 1.3]]; },
        function (R) { var t = R.from(3, 5); return [[0, "man", [0, 0, -1.2, 1], 1.3], [.2, "man-head", [0, 0, -5, 1], 1.2], [1.2, "servo-head", [0, 0, 4.5, 1], 1], [t, "man", REST, 1.5], [t, "man-head", [0, 0, 1, 1], 1.4], [t + .6, "servo-head", REST, 1.3]]; }],
      [function (R) { return [[0, "crow-head", [0, 0, R.side(3, 6.5), 1], 1.1]]; },
        function () { return [[0, "crow-head", [0, 0, -5, 1], .3], [.32, "crow-head", REST, .24], [.58, "crow-head", [0, 0, -4, 1], .24], [.84, "crow-head", REST, .24], [1.1, "crow-head", [0, 0, -3, 1], .24], [1.36, "crow-head", REST, .7]]; },
        function (R) { return [[0, "crow", [0, 0, R.side(.8, 1.8), 1], 1.7], [.3, "crow-head", [0, 0, R.side(0, 2), 1], 1.5]]; }]
    ];
    function lower(at) { return [[at, "forearm", [0, 0, 7, 1], 1], [at + .1, "arm", DOWN, 1.4], [at + .5, "man-head", REST, 1.4]]; }
    function point(R) {
      var hold = R.from(3.5, 6.5), twice = R.from(0, 1) < .5, jab = [0, 0, -4, 1];
      return [[0, "forearm", [0, 0, 9, 1], 0], [.05, "arm", REST, 1.25], [.3, "man-head", [0, 0, 3, 1], 1.2], [.7, "forearm", REST, .8], [1.9, "forearm", jab, .3], [2.25, "forearm", REST, .35]]
        .concat(twice ? [[2.7, "forearm", jab, .3], [3.05, "forearm", REST, .35]] : [], lower(hold));
    }
    // whose turn: never the same figure twice in a row. Every 8th is drawn freely, those between keep clear of both neighbours
    function whose(n) {
      var k = n - n % 8, f = Math.floor(dice(k, 3)() * 3), end = Math.floor(dice(k + 8, 3)() * 3);
      for (var i = k + 1; i <= n; i++) { var can = [0, 1, 2].filter(function (x) { return x !== f && (i % 8 < 7 || x !== end); }); f = can[Math.floor(dice(i, 3)() * can.length)]; }
      return f;
    }

    /* The timetable. Two rows: the figures' small movements, and the arm. In a row, gap = the length of a stretch, play = how far
       a start may stray in it, reach = the longest a movement can last, all in ms. It has always been running, so the only thing
       that depends on when the picture was put on is the opening: the walk in, or without it 4 seconds as in the still; then it falls in. */
    var on = 0, rows = [];
    function row(v, table, usual, least, salt, touches, make) {
      if (v === "never") return null;
      var own = Array.isArray(v) && v[0] >= least && v[1] >= v[0], t = has(table, v) ? table[v] : table[usual], a = own ? +v[0] : t[2], b = own ? +v[1] : t[3];
      return { size: t[0], slow: t[1], gap: (a + b) * 500, play: (b - a) * 500, reach: 8000 * t[1], salt: salt, touches: touches, make: make };
    }
    function timetable(at) {
      on = at;
      rows = [row(S.MOVING_FIGURES, FIGURES, "lively", 1, 1, ["servo", "servo-head", "man", "man-head", "crow", "crow-head"], function (n, R) { return MOVES[whose(n)][Math.floor(R.from(0, 3))](R); }),
        row(S.MOVING_ARM, ARM, "little", 15, 2, ["arm", "forearm", "man-head"], function (n, R) { return point(R); })];
    }
    function steps(list, at, size, slow) {
      return list.map(function (s) { var p = s[2]; return { at: at + s[0] * slow * 1000, piece: s[1], to: p === DOWN ? p : [p[0] * size, p[1] * size, p[2] * size, 1 - (1 - p[3]) * size], ms: s[3] * slow * 1000 }; });
    }
    function startOf(w, n) { return (n + .5) * w.gap + (dice(n, w.salt + 10)() - .5) * w.play; }
    function stretch(w, n) { // everything that happens because of stretch n
      var r = dice(n, w.salt); function from(a, b) { return a + r() * (b - a); }
      return steps(w.make(n, { from: from, side: function (a, b) { return (r() < .5 ? -1 : 1) * from(a, b); } }), startOf(w, n), w.size, w.slow);
    }
    // the last thing asked of a piece up to a time (or strictly before it)
    function latest(piece, t, before) {
      var best = null;
      rows.forEach(function (w) {
        if (!w || w.touches.indexOf(piece) < 0) return;
        for (var n = Math.floor(t / w.gap) + 1; n >= 0 && !(best && startOf(w, n) + w.reach < best.at); n--) stretch(w, n).forEach(function (s) {
          if (s.piece === piece && (before ? s.at < t : s.at <= t) && (!best || s.at > best.at)) best = s;
        });
      });
      return best;
    }
    function ease(x) { // where the browser's own curve is at x
      function b(p, q, u) { return 3 * p * u * (1 - u) * (1 - u) + 3 * q * u * u * (1 - u) + u * u * u; }
      for (var lo = 0, hi = 1, i = 0; i < 30; i++) { var m = (lo + hi) / 2; if (b(.45, .35, m) < x) lo = m; else hi = m; }
      return b(.05, 1, lo);
    }
    function idle(piece) { return piece === "arm" ? DOWN : piece === "forearm" ? [0, 0, 7, 1] : REST; }
    function pose(piece, t, before) { // how a piece stands at a time, also halfway through a movement
      var s = latest(piece, t, before); if (!s) return idle(piece);
      var x = s.ms ? (t - s.at) / s.ms : 1; if (x >= 1) return s.to;
      var a = pose(piece, s.at, true), k = ease(x); return s.to.map(function (v, i) { return a[i] + (v - a[i]) * k; });
    }
    function dueAfter(t) { // when something next happens
      var best = Infinity;
      rows.forEach(function (w) { if (w) for (var n = Math.max(0, Math.floor((t - w.reach) / w.gap) - 1); startOf(w, n) < best; n++) stretch(w, n).forEach(function (s) { if (s.at > t) best = Math.min(best, s.at); }); });
      return best;
    }

    /* The walks. Every pose is one frame of the show with all three in it, on two sheets per walk: one travels with the man, one
       stays put. Each layer gets one animation holding its whole part, and all of them start at one moment of CyTube's clock, so
       everybody sees the same step at the same time and whoever comes later drops in at the right place. No script runs meanwhile.
       cell = [left, top, width, height] of a pose, seen from the point that travels (the top of his head); path = [film frame, x, y] */
    var CLIP = {"path":{"in-walk":[[354,2002,789],[356,1987,789],[358,1971,789],[360,1955,789],[362,1940,789],[364,1924,789],[366,1908,791],[368,1897,791],[370,1878,791],[372,1862,790],[374,1843,791],[376,1829,794],[378,1814,797],[380,1801,798],[382,1788,803],[384,1776,808],[386,1760,815],[388,1752,819],[390,1742,823],[392,1739,823],[394,1739,825],[396,1740,832],[398,1738,847],[400,1734,859],[402,1726,876],[404,1723,884],[406,1721,895]],"out-walk":[[114,1720,903],[116,1723,893],[118,1726,883],[120,1730,866],[122,1733,857],[124,1737,840],[126,1740,830],[128,1748,818],[130,1752,813],[132,1762,806],[134,1768,803],[136,1780,799],[138,1790,797],[140,1801,794],[142,1808,793],[144,1817,791],[146,1822,791],[148,1830,788],[150,1834,788],[152,1840,786],[154,1845,786],[156,1852,786],[158,1858,788],[160,1866,791],[162,1876,791],[164,1888,791],[166,1896,790],[168,1904,791],[170,1912,790],[172,1921,790]]},"in-walk":{"cell":[-124,-8,311,281],"cols":5,"rows":6,"frames":[354,356,358,360,362,364,366,368,370,372,374,376,378,380,382,384,386,388,390,392,394,396,398,400,402,404,406]},"in-sit":{"cell":[1557,889,354,173],"cols":5,"rows":6,"frames":[408,410,412,414,416,418,420,422,424,426,428,430,432,434,436,438,440,443,446,449,452,455,458,461,464,467,470,475]},"out-sit":{"cell":[1565,880,371,182],"cols":5,"rows":6,"frames":[32,35,38,41,44,47,50,53,56,59,62,65,68,71,74,77,80,83,86,89,94,96,98,100,102,104,106,108,110,112]},"out-walk":{"cell":[-83,-8,289,284],"cols":6,"rows":5,"frames":[114,116,118,120,122,124,126,128,130,132,134,136,138,140,142,144,146,148,150,152,154,156,158,160,162,164,166,168,170,172]}};
    var FPS = 24000 / 1001, LEAD = 1200, SETTLE = 380, UP = "steps(1,end)"; // LEAD: time for the pictures to get here. SETTLE: to sit still before getting up
    var WALKS = {
      enter: { from: 350, to: 477, sheets: ["in-walk", "in-sit"], swap: 407 },
      leave: { from: 32, to: 197, sheets: ["out-walk", "out-sit"], swap: 113 }
    };
    function lasts(kind) { return (WALKS[kind].to - WALKS[kind].from) / FPS * 1000; }
    function xy(x, y) { return "translate(" + x + "px," + y + "px)"; }
    function during(a, b, w) { return [[w.from, a <= w.from ? 1 : 0, UP]].concat(a > w.from ? [[a, 1, UP]] : [], b < w.to ? [[b, 0]] : []); }
    function flip(s) { return s.frames.map(function (f, i) { return [i ? (f + s.frames[i - 1]) / 2 : f, xy(-(i % s.cols) * s.cell[2], -Math.floor(i / s.cols) * s.cell[3]), UP]; }); }
    // smooth while he walks; exactly as filmed, pose by pose, while he bends, sits or gets up
    function track(l, still) { return l.map(function (p, i) { var q = still(p[0]); return [q && i ? (p[0] + l[i - 1][0]) / 2 : p[0], xy(p[1], p[2]), q ? UP : "linear"]; }); }
    // what each layer does, as [film frame, transform or opacity, curve to the next]
    function script(kind) {
      var w = WALKS[kind], l = CLIP.path[w.sheets[0]], a = l[0], z = l[l.length - 1], y = l[l.length - 7], inn = kind === "enter";
      var go = track(l, function (f) { return inn ? f > 391 : f < 126; });
      if (inn) go.unshift([w.from, xy(a[1] + 31, a[2])]); else go.push([w.to, xy(z[1] + (z[1] - y[1]) / (z[0] - y[0]) * (w.to - z[0]), z[2])]);
      return { go: go, poses: w.sheets.map(function (k) { return flip(CLIP[k]); }), shown: inn ? [during(w.from, w.swap, w), during(w.swap, w.to - 1, w)] : [during(w.swap, w.to, w), during(w.from + 1.5, w.swap, w)],
        cast: inn ? during(w.to - 1, w.to, w) : during(w.from, w.from + 1.5, w) };
    }
    function fetchWalk(kind, o) {
      var got = {}; return Promise.all(WALKS[kind].sheets.map(function (k) { var i = got[k] = new Image(); i.alt = ""; i.draggable = false; i.src = address(o.walk + k + ".png"); return i.decode(); })).then(function () { return got; });
    }

    /* on the page */
    var host0 = el("div"), host = null, stage, parts = {}, runs = {}, size, timer, done = 0, due = 0, base = 0, key = "", run = 0;
    var cast, act = null, film = {}, came = false, off = 0, went = "", late; // act: the walk under way. film: the sheets here so far. off: when it was switched off, while they are leaving
    function css(p) { return "translate(" + p[0] + "px," + p[1] + "px) rotate(" + p[2] + "deg) scale(" + p[3] + ",1)"; }
    function shift(k, from, to, ms, gone, curve) {
      var e = parts[k]; if (runs[k]) runs[k].cancel(); runs[k] = null; e.style.transform = to;
      if (ms > gone && from !== to) { runs[k] = e.animate([{ transform: from }, { transform: to }], { duration: ms, easing: curve, fill: "backwards" }); runs[k].startTime = performance.now() - gone; } // pinned to the clock: left to itself it starts whenever the browser is ready. "backwards": the frame being drawn can be a little older than that
    }
    function put(s, now) { shift(s.piece, css(pose(s.piece, s.at, true)), css(s.to), s.ms, now - s.at, EASE); }
    function place() { // everything as it should be this very moment, movements under way included
      var now = clock(); Object.keys(parts).forEach(function (k) { var s = latest(k, now); if (s) put(s, now); else shift(k, "", css(idle(k)), 0, 0); });
      done = now; wait();
    }
    function glide(ms) { // from however it stands to where it should be by then, without a jump
      clearTimeout(timer); base = clock() - performance.now(); due = 0;
      var then = clock() + ms; Object.keys(parts).forEach(function (k) { shift(k, getComputedStyle(parts[k]).transform, css(pose(k, then)), ms, 0, "ease-in-out"); });
      timer = setTimeout(safe(place), ms);
    }
    function able(o) { return o && o.moving && !calm.matches && window.ResizeObserver && host0.animate && Image.prototype.decode; }
    function comes() { return on + LEAD + lasts("enter"); } // when they have sat down, if they walk in
    function rest(ms) { Object.keys(parts).forEach(function (k) { shift(k, getComputedStyle(parts[k]).transform, css(idle(k)), ms, 0, "ease-in-out"); }); }
    function halt() { if (!act) return; act.runs.forEach(function (r) { r.cancel(); }); act.boxes.forEach(function (b) { b.remove(); }); cast.style.visibility = ""; act = null; }
    function walk(kind, at, then) { // from wherever it should be by now
      halt(); clearTimeout(timer); var p = script(kind), w = WALKS[kind], ms = lasts(kind), go = el("div", "ll-mv-walk"), runs = [], boxes = [go];
      function play(e, l) {
        var keys = l.map(function (s) { var k = { offset: Math.min(1, Math.max(0, (s[0] - w.from) / (w.to - w.from))), easing: s[2] || "linear" }; k[typeof s[1] === "number" ? "opacity" : "transform"] = s[1]; return k; });
        if (keys[0].offset > 0) keys.unshift($.extend({}, keys[0], { offset: 0, easing: "linear" }));
        keys.push($.extend({}, keys[keys.length - 1], { offset: 1 })); runs.push(e.animate(keys, { duration: ms, fill: "both" }));
      }
      w.sheets.forEach(function (k, i) { // a window the size of one pose, and the sheet jumping behind it
        var s = CLIP[k], c = s.cell, win = el("div", "ll-mv-pose"), sheet = el("div", "ll-mv-walk"), pic = film[kind][k];
        win.style.cssText = "left:" + c[0] + "px;top:" + c[1] + "px;width:" + c[2] + "px;height:" + c[3] + "px"; pic.style.cssText = "width:" + c[2] * s.cols + "px;height:" + c[3] * s.rows + "px";
        sheet.append(pic); win.append(sheet); (i ? stage : go).append(win); boxes.push(win); play(win, p.shown[i]); play(sheet, p.poses[i]);
      });
      stage.append(go); play(go, p.go); play(cast, p.cast);
      act = { kind: kind, at: at, ms: ms, runs: runs, boxes: boxes, go: go, then: then }; pin();
    }
    function pin() { // the walk's start, on this screen's own clock, and its end
      clearTimeout(timer); base = clock() - performance.now(); var gone = clock() - act.at; act.runs.forEach(function (r) { r.startTime = performance.now() - gone; });
      timer = setTimeout(safe(function () { if (clock() < act.at + act.ms - 20) pin(); else act.then(); }), Math.max(0, act.ms - gone));
    }
    function seated() { halt(); begin(); }
    function fetchOut() { // for the walk out; without them they simply vanish
      var o = S.OVERLAYS[key], mine = run; if (film.leave || !S.MOVING_WALK || !o || !o.walk) return;
      fetchWalk("leave", o).then(function (got) { if (mine === run) film.leave = got; }).catch(function () { /* no walk out on this screen */ });
    }
    function leave(at) { // true if they walk out by themselves
      var here = clock(); if (!host || document.hidden || !S.MOVING_WALK || !film.leave || act || !at || here > at + SETTLE + lasts("leave") || on && at < comes()) return false;
      off = at; clearTimeout(timer); base = here - performance.now(); over.hidden = false; over.style.backgroundImage = "none";
      var ms = Math.max(0, at + SETTLE - here); rest(ms); timer = setTimeout(safe(function () { rest(0); walk("leave", off + SETTLE, gone); }), ms); return true;
    }
    function gone() { stop(); over.hidden = !key; }
    function begin() {
      halt(); if (film.enter && clock() < comes()) { came = true; Object.keys(parts).forEach(function (k) { shift(k, "", css(idle(k)), 0, 0); }); return walk("enter", on + LEAD, seated); }
      if (film.enter) { delete film.enter; fetchOut(); }
      var opens = came ? LEAD + lasts("enter") : OPENING;
      var left = on + opens - clock(); clearTimeout(timer); due = 0; base = clock() - performance.now();
      if (left > 0) timer = setTimeout(safe(begin), Math.min(left, OPENING)); else glide(Math.max(GLIDE, left + LANDING));
    }
    function wait() { clearTimeout(timer); due = dueAfter(done); timer = setTimeout(safe(tick), Math.max(0, Math.min(due - clock(), 60000))); }
    function tick() {
      var now = clock(); if (now < due) return wait();
      if (now - due > 1500) return glide(GLIDE); // the computer slept
      Object.keys(parts).forEach(function (k) { var s = latest(k, now); if (s && s.at > done) put(s, now); });
      done = now; wait();
    }
    function fit() { if (host) stage.style.transform = "scale(" + (parseFloat(getComputedStyle(host).width) || 0) / 1920 + ")"; } // not clientWidth: that is rounded
    function stop() {
      run++; clearTimeout(timer); clearTimeout(late); act = null; film = {}; came = false; off = 0; if (size) size.disconnect(); size = null; if (host) host.remove(); host = null; parts = {}; runs = {};
    }
    // The still picture is up already. It gives way once every piece is here, and stays if one can't be had
    function start() {
      stop(); var o = S.OVERLAYS[key], mine = run; if (!able(o)) return;
      var pics = {}, names = Object.keys(PIECES), walks = null, left = comes() - clock();
      if (on && S.MOVING_WALK && o.walk && left > 300) { // they are about to walk in, or doing so: nobody sits there yet. Should their pictures not be here by the time they sit, they are seen seated
        over.style.backgroundImage = "none"; late = setTimeout(safe(function () { if (!host) picture(); }), left);
        walks = Promise.race([fetchWalk("enter", o), new Promise(function (r) { setTimeout(r, left); })]).then(function (got) { if (mine === run && got) film.enter = got; }).catch(function () { if (mine === run && !host) picture(); });
      }
      Promise.all([walks].concat(names.map(function (k) { var i = pics[k] = new Image(); i.alt = ""; i.draggable = false; i.src = address(o.moving + k + ".png"); return i.decode(); }))).then(function () {
        if (mine !== run) return;
        clearTimeout(late);
        delete stiff[key]; host = el("div", "ll-mv"); stage = el("div", "ll-mv-stage"); host.setAttribute("aria-hidden", "true"); host.append(stage); cast = el("div", "ll-mv-walk");
        names.forEach(function (k) {
          var p = PIECES[k], box = stage; pics[k].style.cssText = "left:" + p[0] + "px;top:" + p[1] + "px;width:" + p[2] + "px;height:" + p[3] + "px";
          if (p.length > 4) { box = parts[k] = el("div", "ll-mv-joint"); box.style.transformOrigin = p[4] + "px " + p[5] + "px"; (parts[p[6]] || cast).append(box); shift(k, "", css(idle(k)), 0, 0); }
          box.append(pics[k]);
        });
        stage.append(cast); over.append(host); fit(); size = new ResizeObserver(fit); size.observe(host); over.style.backgroundImage = "none"; menus();
        if (!document.hidden) begin(); if (!film.enter) fetchOut();
      }).catch(function () { if (mine === run) giveUp(); });
    }
    function still() { stop(); picture(); }
    function picture() { var o = S.OVERLAYS[key]; over.style.backgroundImage = o && o.picture ? "url(" + JSON.stringify(address(o.picture)) + ")" : ""; }
    function giveUp() { if (off) return gone(); stiff[key] = 1; still(); menus(); } // whatever goes wrong with the moving one, the still one is what people see
    function safe(fn) { return function () { try { fn(); } catch (e) { giveUp(); } }; }
    document.addEventListener("visibilitychange", safe(function () { if (!host) return; if (off) gone(); else if (document.hidden) { clearTimeout(timer); halt(); } else if (due) place(); else begin(); }));
    if (calm.addEventListener) calm.addEventListener("change", function () { if (key) setLook("over", key, lookAt.over, true, hearsay("over")); else if (off) gone(); });
    return {
      show: function (k, at) { // at: when it was switched, by CyTube's clock, or 0 if that isn't known for certain
        if (at < 2 || at === joinedAt && !exact || clock() < at - 3000) at = 0;
        safe(function () { var was = key; key = k; if (was && !k && leave(at)) { went = was; return; } timetable(at); start(); })();
      },
      leaving: function () { return off ? went : ""; }, skip: function () { if (off) gone(); },
      // the page has learned more about CyTube's clock
      clock: safe(function () { if (!host || document.hidden) return; if (act) { if (Math.abs(clock() - performance.now() - base) > 20) { if (act.kind === "leave" || clock() < comes()) pin(); else seated(); } return; } if (off) return; if (Math.abs(clock() - performance.now() - base) > 400) begin(); else if (due) wait(); }),
      info: function () { return { up: !!host, walk: act && { kind: act.kind, at: +act.runs[0].currentTime, ms: act.ms, places: [act.go].concat(act.boxes.slice(1).map(function (b) { return b.firstChild; })).map(function (e) { return getComputedStyle(e).transform; }) }, off: off, now: clock(), on: on, next: due, poses: Object.keys(parts).map(function (k) { return [k, getComputedStyle(parts[k]).transform]; }) }; },
      pose: pose, timetable: timetable, pieces: Object.keys(PIECES).slice(1),
      starts: function (r, a, b) { var w = rows[r], o = []; if (w) for (var n = Math.floor(a / w.gap); startOf(w, n) < b; n++) if (startOf(w, n) >= a) o.push([startOf(w, n), r ? "arm" : whose(n)]); return o; }
    };
  })();

  function switchLook(kind, key) {
    if (kind === "ground") { key = ground.key(key); if (key && (key !== ground.now() || hearsay(kind)) && may(RULE.ground)) say(ROOM + " set the background to " + ground.nameOf(key)); return; }
    var set = kind === "mode" ? S.MODES : S.OVERLAYS;
    if (kind === "over") key = overKey(key);
    if (look[kind] === key && !hearsay(kind) || !may(RULE[kind])) return;
    say(ROOM + " " + (kind === "mode" ? (key ? "turned on " + set[key].name : "switched back to the everyday look") : (key ? "put " + set[key].name + " over the video" : "took the picture off the video")));
  }

  /* ===== Background: the room's one colour, the same on every screen =====
     Tint is a flat colour from the preview picture of what is on; Black and Matte are written out in theme.css; a colour gets all its steps from its one value. */
  var GROUNDS = { tint: { name: "Tint" }, black: { name: "Black" }, matte: { name: "Matte" }, navy: { name: "Navy", colour: "#12213f" }, slate: { name: "Slate", colour: "#26303b" }, forest: { name: "Forest", colour: "#132a20" }, plum: { name: "Plum", colour: "#2d1a36" }, brown: { name: "Brown", colour: "#30221a" } };
  var ground = (function () {
    var sheet = el("div", "ll-room"), FADE = 1000, WAIT = 6000, lit = "", src = "", trial = "", cap = el("div");
    var SHADES = ["room", "panel", "btn", "btn2", "field", "sel", "hov", "bar", "menu", "menu2", "line", "edge", "seg"];
    // Tint keeps every film between 5.5% and 18% on each of red, green and blue: a white one never gets bright enough to hurt the words, and a pure red one never glares
    cap.style.cssText = "position:absolute;width:0;height:0;overflow:hidden";
    cap.innerHTML = "<svg width='0' height='0' aria-hidden='true'><filter id='ll-cap' color-interpolation-filters='sRGB'><feComponentTransfer>" + ["R", "G", "B"].map(function (c) { return "<feFunc" + c + " type='table' tableValues='.055 .1 .135 .16 .18'/>"; }).join("") + "</feComponentTransfer></filter></svg>";

    function rgb(hex) { return [1, 3, 5].map(function (i) { return parseInt(hex.substr(i, 2), 16); }); }
    function hex(c) { return "#" + c.map(function (v) { return (256 + Math.round(v)).toString(16).slice(1); }).join(""); }
    function bright(c) { return c.reduce(function (sum1, v, i) { v /= 255; return sum1 + [0.2126, 0.7152, 0.0722][i] * (v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)); }, 0); }
    /* A colour of one's own is only ever darkened, never changed otherwise: all three parts are brought down together until
       it is no brighter than Slate, the brightest of the fixed colours, and no part is above 72 of 255. So white words keep their contrast. */
    var MOST = bright(rgb(GROUNDS.slate.colour)) + 1e-6;
    function fits(c) { return bright(c) <= MOST && Math.max.apply(null, c) <= 72; }
    function dim(c) {
      if (fits(c)) return c;
      for (var lo = 0, hi = 1, i = 0; i < 24; i++) { var k = (lo + hi) / 2; if (fits(c.map(function (v) { return v * k; }))) lo = k; else hi = k; }
      return c.map(function (v) { return Math.floor(v * lo); });
    }
    // a name from the list, or a colour code such as #402030 or #423, darkened if need be; "" for anything else
    function key(v) {
      var k = low(v == null ? "" : v).trim(), m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/.exec(k);
      if (has(GROUNDS, k)) return k;
      return m ? hex(dim(rgb(m[1].length === 3 ? "#" + m[1].replace(/./g, "$&$&") : k))) : "";
    }
    function usual() { return key(S.BACKGROUND) || "tint"; }
    function now() { return look.ground || usual(); }
    function nameOf(k) { return has(GROUNDS, k) ? GROUNDS[k].name : k; }
    function code(k) { return has(GROUNDS, k) ? GROUNDS[k].colour || "" : k; }
    function css(c) { return "rgb(" + c.map(Math.round).join(",") + ")"; }
    function step(c, to, a) { return c.map(function (v) { return v + (to - v) * a; }); }
    function steps(c) { // the panel a little darker than the room, buttons a little lighter than the panel
      var p = step(c, 0, 0.16);
      return { room: c, panel: p, btn: step(p, 255, 0.13), btn2: step(p, 255, 0.21), field: step(p, 0, 0.2), sel: step(p, 255, 0.12), hov: step(p, 255, 0.06), bar: step(p, 0, 0.12), menu: step(c, 255, 0.09), menu2: step(c, 255, 0.18), line: step(p, 255, 0.1), edge: step(p, 0, 0.22), seg: step(c, 255, 0.24) };
    }
    // A mode brings its own colours (theme.css); the room's Background is back when it ends
    function paint() {
      var k = trial || now(), c = !look.mode && code(k), by = c && steps(rgb(c));
      body.classList.toggle("ll-tint", !look.mode && k === "tint"); body.classList.toggle("ll-matte", !look.mode && k === "matte");
      SHADES.forEach(function (n) { if (by) body.style.setProperty("--" + n, css(by[n])); else body.style.removeProperty("--" + n); });
      body.setAttribute("data-ll-ground", look.mode ? "mode" : k);
    }
    /* Tint. One sheet of colour for each thing that plays, made once, when it comes on; the next fades in over it. The colour is
       the picture shrunk to a single dot, which is never read, because browsers forbid reading a picture from another site.
       No picture, a blocked one, a slow one: Slate. */
    // The dark, coloured version is made once, on the dot itself. As a filter on the page it covers the whole window, and Firefox
    // works it out again for every frame anything draws: that halved its frame rate. Only a browser that can't do it on the dot
    // (told by a white dot, which must come out dark) still gets the page's filter.
    var FILTER = "saturate(4) url(#ll-cap)", baked;
    function bakes() {
      if (baked != null) return baked;
      var c = el("canvas"), x, a, b; c.width = 2; c.height = 1; x = c.getContext("2d");
      if (!("filter" in x)) return baked = false;
      x.fillStyle = "#fff"; x.fillRect(0, 0, 1, 1); a = el("canvas"); a.width = a.height = 1; b = a.getContext("2d"); b.filter = FILTER; b.drawImage(c, 0, 0);
      x.fillStyle = "#c86432"; x.fillRect(1, 0, 1, 1); x.drawImage(a, 0, 0);
      var d = x.getImageData(0, 0, 2, 1).data, told = Math.abs(d[4] - 200) + Math.abs(d[5] - 100) + Math.abs(d[6] - 50) < 12; // some private modes give made-up pixels: nothing can be told from those
      return baked = !told || d[0] < 60;
    }
    var empty;
    function light(gone) {
      var li = document.querySelector("#queue > .queue_active"), m = li && $(li).data("media"), key1 = m ? m.type + ":" + m.id : "", late, settled = false;
      if (key1 === lit) return;
      clearTimeout(empty);
      if (!key1 && gone !== true) { empty = setTimeout(light, 1500, true); return; } // nothing plays: Slate, unless it was only the moment between two videos
      lit = key1; src = "";
      function put(n, pic) {
        if (settled || lit !== key1) return;
        settled = true; clearTimeout(late); src = pic || "";
        var olds = [].slice.call(sheet.children); n.style.animationDuration = (olds.length ? FADE : 300) + "ms"; sheet.append(n);
        setTimeout(function () { olds.forEach(function (o) { o.remove(); }); }, FADE + 150);
        menus();
      }
      function none() { put(el("div", "ll-sheet ll-plain")); }
      var from = preview(m); if (!from) return none();
      late = setTimeout(none, WAIT);
      var im = new Image(); im.onerror = none;
      im.onload = function () {
        try {
          if (im.naturalWidth <= 120) return none(); // YouTube's grey "no such picture"
          var was = im, to, bake = bakes();
          [[64, 36], [16, 9], [4, 2], [1, 1]].forEach(function (s) { to = el("canvas", "ll-sheet"); to.width = s[0]; to.height = s[1]; var x = to.getContext("2d"); x.imageSmoothingQuality = "high"; if (bake && s[0] === 1) x.filter = FILTER; x.drawImage(was, 0, 0, s[0], s[1]); was = to; });
          if (!bake) to.classList.add("ll-raw");
          put(to, im.src);
        } catch (e) { none(); }
      };
      im.src = from;
    }
    function preview(m) { return m && m.type === "yt" && /^[\w-]{11}$/.test(m.id) ? "https://i.ytimg.com/vi/" + m.id + "/mqdefault.jpg" : ""; }
    return { sheet: sheet, cap: cap, key: key, now: now, usual: usual, nameOf: nameOf, code: code, rgb: rgb, hex: hex, dim: dim, css: css, step: step, paint: paint, light: light, preview: preview, picture: function () { return src; }, trying: function () { return trial; }, attempt: function (k) { if (trial === k) return; trial = k; paint(); } };
  })();

  /* The channel message is the one thing an unattended room keeps, so the mode and the Background are tucked in there as an invisible tag:
     <span class="ll-keep ll-m-anime ll-o-show ll-g-plum-... ll-t-..."></span>, with the time each was switched. Only people
     CyTube allows to edit the message can write it, and several of them may be here at once:
     - They take turns, and whoever finds the right tag already there does nothing.
     - If two disagree, the later switch wins on both screens, so they can't keep undoing each other.
     - CyTube can only replace the whole message. If somebody's edit slips in just before mine lands, my own copy coming
       back tells me so, and I put their words back at once. */
  var TAG = /\s*<span class="ll-keep[^"]*">\s*<\/span>/g, keepTimer, writes = [], letGo = false, mineOut = null, oldTexts = [];
  function untag(html) { return String(html || "").replace(TAG, ""); }
  function tagged(html) {
    var t = /class="ll-keep([^"]*)"/.exec(html || ""); if (!t) return null;
    var m = / ll-m-(\w+)/.exec(t[1]), o = / ll-o-(\w+)/.exec(t[1]), g = / ll-g-(\w+)-(\w+)/.exec(t[1]), w = / ll-t-(\w+)-(\w+)/.exec(t[1]);
    o = o ? overKey(o[1]) : "";
    return { mode: m && has(S.MODES, m[1]) ? m[1] : "", over: has(S.OVERLAYS, o) ? o : "", ground: g && g[1] !== "0" ? ground.key(g[1].replace(/^x(?=.{6}$)/, "#")) : "", at: { mode: w ? parseInt(w[1], 36) : 1, over: w ? parseInt(w[2], 36) : 1, ground: g ? parseInt(g[2], 36) || 0 : 0 } };
  }
  function withTag(text) {
    var m = firm.mode, o = firm.over, g = firm.ground, tag = m.key || o.key || g.key ? '<span class="ll-keep' + (m.key ? " ll-m-" + m.key : "") + (o.key ? " ll-o-" + o.key : "") + (g.at ? " ll-g-" + (g.key.replace("#", "x") || "0") + "-" + g.at.toString(36) : "") + " ll-t-" + m.at.toString(36) + "-" + o.at.toString(36) + '"></span>' : "";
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
    var m = firm.mode.key, o = firm.over.key, g = firm.ground.key; // never hearsay
    if (t ? t.mode === m && t.over === o && t.ground === g : !m && !o && !g) return;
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
    var p = el("p"), who = el("b", "", user);
    if (m.kind === "add" || m.kind === "take") { // a long list takes several lines: they read as one
      var run = current[m.kind], verb = m.kind === "add" ? " added " : " took off ", all = m.items;
      if (run && run.user === user && run.p === box.lastElementChild) { all = run.items.concat(all); p = run.p; p.textContent = ""; current.rows--; }
      current[m.kind] = { user: user, items: all, p: p };
      p.append(who, verb, el("b", "", all.slice(0, 3).join(", ")), all.length > 3 ? " and " + (all.length - 3) + " more" : "");
    }
    else if (m.kind === "clear") p.append(who, " cleared the wheel");
    else if (m.kind === "spin") { p.append(who, " is spinning " + count(m.n, "pick")); current.spin = p; }
    else if (m.kind === "won") {
      if (current.spin) { p = current.spin; p.textContent = ""; current.rows--; current.spin = null; }
      p.append(el("span", "ll-won", m.name), el("em", "", "  1 of " + m.n + ", spun by " + user + (m.unchecked ? ", not checked" : "")));
    } else if (m.kind === "mode") p.append(who, m.key ? " turned on " + S.MODES[m.key].name : " switched back to the everyday look");
    else if (m.kind === "ground") p.append(who, " set the background to " + ground.nameOf(m.key));
    else if (m.kind === "over") p.append(who, m.key ? " put " + S.OVERLAYS[m.key].name + " over the video" : " took the picture off the video");
    else p.append(who, m.text);
    if (!p.parentNode) box.append(p);
    current.rows++;
    if (window.SCROLLCHAT) scrollChat();
  }
  function tagFake(row, why) { if (row && !row.querySelector(".ll-fake")) row.append(el("em", "ll-fake", why || "typed by hand, not the wheel")); }

  /* ===== sound: made here, nothing recorded =====
     Browsers keep a page silent until somebody clicks or types in it, so until then this quietly does nothing. */
  var LEVELS = { quiet: 0.35, normal: 1, loud: 2 }, CLACK = 1.05, FANFARE = 1.13; // "normal" is as loud as Edge played it before there was a choice
  var prefs = $.extend({ sound: S.SOUND_ON, volume: S.SOUND_VOLUME, auto: S.OPENS_FOR_EVERYONE, face: S.WHEEL_LOOK }, load("prefs", {}));
  if (!has(LEVELS, prefs.volume)) prefs.volume = has(LEVELS, S.SOUND_VOLUME) ? S.SOUND_VOLUME : "normal";
  var sound = (function () {
    var ac = null, hiss = null, out1, asked = 0, clicks = 0, trouble = "", mark = null;
    // The last step keeps the loudest moments rounded instead of clipped. It is a fixed curve and not the browser's own
    // compressor: Firefox's compressor swallows a short click that follows silence (1/19 of the energy of Edge's).
    var ROOM = 4;
    function make() {
      ac = new (window.AudioContext || window.webkitAudioContext)(); asked = performance.now(); mark = null;
      var end = ac.createWaveShaper(), curve = new Float32Array(4097), i, x, y;
      for (i = 0; i < curve.length; i++) { x = (i / 2048 - 1) * ROOM; y = Math.abs(x); curve[i] = (y < 0.7 ? y : 0.7 + 0.28 * Math.tanh((y - 0.7) / 0.28)) * (x < 0 ? -1 : 1); }
      end.curve = curve; end.connect(ac.destination); out1 = ac.createGain(); out1.connect(end); level();
      hiss = ac.createBuffer(1, Math.round(ac.sampleRate * 0.6), ac.sampleRate);
      for (var d = hiss.getChannelData(0), k = 0; k < d.length; k++) d[k] = Math.random() * 2 - 1;
      ac.onstatechange = function () { wheel.refresh(); };
    }
    function level() { if (out1) out1.gain.value = LEVELS[prefs.volume] / ROOM; }
    // a press that should have started the sound, and a while later it still isn't running, or its clock stands still
    function stuck() { return performance.now() - asked > 1500 && (ac.state !== "running" || frozen()); }
    function frozen() { return !!mark && mark.ac === ac && performance.now() - mark.at > 600 && ac.currentTime === mark.time; }
    function wake(unasked) { // unasked: not because of a press, so starting afresh would be no use
      if (!prefs.sound) return;
      try {
        if (ac && !unasked && (ac.state === "closed" || stuck())) { var was = ac; ac = null; was.onstatechange = null; if (was.state !== "closed") was.close().catch(function () {}); }
        if (!ac) make();
        if (ac.state !== "running") { var p = ac.resume(); if (p && p.catch) p.catch(function (e) { trouble = String(e); }); setTimeout(function () { wheel.refresh(); }, 900); }
      } catch (e) { ac = null; trouble = String(e); }
    }
    // Browsers differ in which of these counts as the press that allows sound, so each of them tries
    ["pointerdown", "mousedown", "pointerup", "touchend", "click", "keydown"].forEach(function (ev) { document.addEventListener(ev, function () { if (!on()) wake(); }, true); });
    function on() { return !!prefs.sound && !!ac && ac.state === "running" && !frozen(); }
    // Notes start a moment ahead: the clock a page can read runs behind the one the sound is made by, and a click that starts in the past is cut short
    function soonest() { return ac.currentTime + 0.025; }
    function shape(node, t, vol, len, attack) { var g = ac.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + (attack || 0.001)); g.gain.exponentialRampToValueAtTime(0.0001, t + len); node.connect(g); g.connect(out1); }
    function noise(t, freq, q, vol, len, type) { var s = ac.createBufferSource(), f = ac.createBiquadFilter(); s.buffer = hiss; f.type = type || "bandpass"; f.frequency.value = freq; f.Q.value = q; s.connect(f); shape(f, t, vol, len); s.start(t, Math.random() * 0.3, len + 0.02); }
    function tone(t, freq, vol, len, type, attack, bend) { var o = ac.createOscillator(); o.type = type; o.frequency.setValueAtTime(freq, t); if (bend) o.frequency.exponentialRampToValueAtTime(bend, t + len); shape(o, t, vol, len, attack); o.start(t); o.stop(t + len + 0.02); }
    return {
      wake: wake, ready: on, level: level,
      // "on", "off", "waiting" (just asked the browser) or "blocked" (the browser hasn't let this page make a sound)
      state: function () { return !prefs.sound ? "off" : on() ? "on" : ac && ac.state !== "running" && performance.now() - asked < 800 ? "waiting" : "blocked"; },
      // a spin is starting: if sound should be on and isn't, try, and look again shortly
      check: function () {
        if (!prefs.sound) return;
        if (!on() && (ac || navigator.userActivation && navigator.userActivation.hasBeenActive)) wake(true);
        if (ac) mark = { ac: ac, at: performance.now(), time: ac.currentTime };
        setTimeout(function () { wheel.refresh(); }, 900);
      },
      // for finding out why somebody hears nothing: LAMPLIGHT.sound.info()
      info: function () { return { wanted: !!prefs.sound, volume: prefs.volume, state: ac ? ac.state : "never started", running: on(), clock: ac ? +ac.currentTime.toFixed(2) : null, rate: ac ? ac.sampleRate : null, clicksMade: clicks, pressed: navigator.userActivation ? navigator.userActivation.hasBeenActive : "unknown", trouble: trouble }; },
      // a flap slapping past a peg: a sharp click, a woody knock, and more weight as the wheel slows
      clack: function (slow) { if (!on()) return; clicks++; var t = soonest(), v = CLACK; noise(t, 2600 - 900 * slow, 1.2, (0.5 + 0.35 * slow) * v, 0.028 + 0.02 * slow); tone(t, 420 - 130 * slow, (0.22 + 0.3 * slow) * v, 0.05 + 0.05 * slow, "triangle", 0.001, 160); },
      win: function () {
        if (!on()) return;
        var t = soonest() + 0.02, v = FANFARE;
        [[0, 392], [0.13, 392], [0.26, 523.25], [0.42, 659.25], [0.62, 783.99]].forEach(function (n, i) { var l = i === 4 ? 1.3 : 0.24; tone(t + n[0], n[1], 0.13 * v, l, "sawtooth", 0.015); tone(t + n[0], n[1] * 1.004, 0.1 * v, l, "sawtooth", 0.015); tone(t + n[0], n[1] / 2, 0.12 * v, l, "triangle", 0.015); });
        [523.25, 659.25, 1046.5].forEach(function (f) { tone(t + 0.62, f, 0.07 * v, 1.4, "sawtooth", 0.02); });
        [1568, 2093, 2637, 3136].forEach(function (f, i) { tone(t + 0.7 + i * 0.07, f, 0.09 * v, 0.7, "sine"); });
        noise(t + 0.62, 6500, 0.4, 0.22 * v, 0.55, "highpass");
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
    TINY: 11, // the smallest a name on a very full wheel may get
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
      cut = cut.trim() + "\u2026"; w = c.measureText(cut).width;
      if (o.min <= space(w)) return { lines: [cut], size: o.min, w: w };
      // very full wheels: at that size it would run into its neighbours near the middle. Smaller first, and only then shorter
      for (s = o.min; s >= KIT.TINY; s -= 0.5) { KIT.font(c, s, o.weight); w = c.measureText(text).width; if (w <= o.width && s <= space(w)) return { lines: [text], size: s, w: w }; }
      KIT.font(c, KIT.TINY, o.weight); var room = Math.min(o.width, o.r - KIT.TINY / (0.86 * 2 * Math.tan(o.seg / 2))), a = 1, z = text.length;
      function short(n) { return text.slice(0, n).replace(/[\uD800-\uDBFF]$/, "").trim() + "\u2026"; }
      while (a < z) { k = Math.ceil((a + z) / 2); if (c.measureText(short(k)).width <= room) a = k; else z = k - 1; }
      cut = short(a); return { lines: [cut], size: KIT.TINY, w: c.measureText(cut).width };
    },
    // write a laid-out title along its slice. rest = 1 turns names on the far side the right way up; 0 leaves them fixed to the wheel
    write: function (c, l, mid, r, rest, alpha, weight) {
      KIT.font(c, l.size, weight); c.textBaseline = "middle";
      function put(flip, a) { if (a <= 0.01) return; c.save(); c.globalAlpha = a; c.rotate(mid); c.translate(r, 0); KIT.rows(c, l, flip); c.restore(); }
      if (Math.cos(mid) < -0.01) { put(false, alpha * (1 - rest)); put(true, alpha * rest); } else put(false, alpha);
    },
    rows: function (c, l, flip) { if (flip) c.rotate(Math.PI); c.textAlign = flip ? "left" : "right"; l.lines.forEach(function (t, i) { c.fillText(t, 0, (i - (l.lines.length - 1) / 2) * l.size * 1.14 + l.size * 0.04); }); },
    // how blurred things are when the rim moves this many px in a sixtieth of a second: 0 sharp, 1 a full smear
    blur: function (px) { return KIT.smooth((px - 20) / 40); },
    // Writing a hundred turned names afresh for every frame is what makes a wheel stutter. So every name is drawn once, sharp and as a
    // short, middle and long smear, onto a few large sheets, in small steps while nothing else is happening. A spin then only places pieces of those sheets.
    LONG: [0, 12, 30, 80], job: 0, todo: 0,
    prepare: function (laid, weight, inks, wait) {
      var job = ++KIT.job, set = { sheets: [], done: [] }, steps = [], W = 2048, dpr = window.devicePixelRatio || 1;
      var fine = Math.min(2, Math.max(1, 1.5 * dpr * window.innerHeight / 1080)); // sharp ones a little larger than they are shown, so turning them costs nothing you can see
      [0, 3, 2, 1].forEach(function (kind) {
        var long = KIT.LONG[kind], m = Math.ceil(long / 5) || 1, x = 0, y = 0, high = 0, cells = [], pair = set.sheets[kind] = [];
        laid.forEach(function (l) {
          l.set = set; l.at = l.at || [];
          (kind || l.lines.length < 2 ? [false] : [false, true]).forEach(function (flip) { // names of several lines need a picture of their own for the far side
            var tall = l.lines.length * l.size * 1.14 + l.size * 0.3, f = !kind ? fine : l.size > 30 ? 0.5 : 1, fy = !kind ? fine : Math.max(0.25, f * [1, 1, 0.5, 0.25][kind]); // a smear needs little detail along its length
            var p = { l: l, flip: flip, w: l.w + 12, h: tall + long, up: tall / 2 + long, fx: f, fy: fy }, w = Math.ceil(p.w * f) + 2, h = Math.ceil(p.h * fy) + 2;
            if (x + w > W && x) { x = 0; y += high; high = 0; } p.x = x; p.y = y; x += w; high = Math.max(high, h); cells.push(p); l.at[flip ? 4 : kind] = p;
          });
        });
        function sheet() { var v = document.createElement("canvas"); v.width = W; v.height = Math.max(1, y + high); return v; }
        steps.push([0, function () { pair[0] = sheet(); pair.c = pair[0].getContext("2d"); pair.c.fillStyle = "rgb(" + inks[0] + ")"; pair.c.textBaseline = "middle"; }]);
        cells.forEach(function (p) {
          steps.push([m, function () {
            var c = pair.c, i; KIT.font(c, p.l.size, weight); c.globalAlpha = kind ? Math.min(1, 1.7 / m) : 1;
            for (i = 0; i < m; i++) { c.save(); c.translate(p.x, p.y); c.scale(p.fx, p.fy); c.translate(p.w - 6, p.up - long * i / m); KIT.rows(c, p.l, p.flip); c.restore(); }
          }]);
        });
        steps.push([40, function () { var v = pair[1] = sheet(), c = v.getContext("2d"); c.drawImage(pair[0], 0, 0); c.globalCompositeOperation = "source-in"; c.fillStyle = "rgb(" + inks[1] + ")"; c.fillRect(0, 0, v.width, v.height); pair.c = null; set.done[kind] = true; }]);
      });
      KIT.todo = steps.length;
      function some() {
        if (job !== KIT.job) return;
        for (var t = performance.now(), n = 0; steps.length && n < 80 && performance.now() - t < 4;) { var s = steps.shift(); n += s[0]; s[1](); }
        KIT.todo = steps.length; if (steps.length) setTimeout(some, 6);
      }
      setTimeout(some, wait || 0);
    },
    // place one picture of a name with its outer end at r; false while it isn't ready
    place: function (c, l, kind, ink, mid, r, alpha, turned) {
      var p = l.at && l.at[kind], k = kind === 4 ? 0 : kind; if (!p || !l.set.done[k]) return false;
      if (alpha <= 0.01) return true;
      c.save(); c.globalAlpha = alpha; c.rotate(mid); if (turned) { c.translate(r - l.w / 2, 0); c.rotate(Math.PI); c.translate(l.w / 2 - r, 0); }
      c.drawImage(l.set.sheets[k][ink], p.x, p.y, p.w * p.fx, p.h * p.fy, r - p.w + 6, -p.up, p.w, p.h); c.restore(); return true;
    },
    // a name on a wheel that turns slowly enough to read. lit: how far it has gone from the first ink to the second. under: keep the first ink full beneath it
    sharp: function (c, l, mid, r, rest, alpha, lit, under) {
      if (!l.set || !l.set.done[0]) return false;
      function put(flip, a) {
        var two = flip && l.lines.length > 1, kind = two ? 4 : 0;
        if (lit < 0.99) KIT.place(c, l, kind, 0, mid, r, under ? a : a * (1 - lit), flip && !two);
        if (lit > 0.02) KIT.place(c, l, kind, 1, mid, r, a * lit, flip && !two);
      }
      if (Math.cos(mid) < -0.01) { put(false, alpha * (1 - rest)); put(true, alpha * rest); } else put(false, alpha);
      return true;
    },
    // place a moving name; false when it is slow enough to be read. The smear shortens as the wheel slows, so names are sharp before they can be read
    smear: function (c, l, ink, mid, r, px, b, alpha) {
      var long = px * b; return long >= 5 && KIT.place(c, l, long < 20 ? 1 : long < 50 ? 2 : 3, ink, mid, r, alpha);
    }
  };

  /* turns(n, winner): laps of the list in a spin. lay(c, names): fit the names. draw(c, s): one picture of
     s = { names, turn, heat (how lit each name still is), step (turn in a sixtieth of a second), rest and won (0 to 1), moving }.
     needs: the strip across the 1440 that has to stay in view in a narrow window. title: the winner's largest and smallest letters. */
  var FACES = {
    dial: (function () { // Quiet dial: one dark dial, fine marks, one light. The result is set in the middle of it
      var X = 720, Y = 508, R = 470, laid = [], SOFT = [168, 168, 176];
      return {
        name: "Quiet dial", caption: true, needs: [205, 1030], title: { max: 148, min: 44, high: 330 },
        turns: function () { return 5; }, // four to five whole turns, wherever the winner sits
        drop: function () { laid = []; },
        lay: function (c, names, wait) {
          var seg = TAU / Math.max(1, names.length);
          laid = names.map(function (t) { return KIT.lay(c, t, { r: R * 0.885, width: R * 0.6, seg: seg, max: Math.max(19, Math.min(46, 12 + seg * 30)), min: names.length > 24 ? 17 : 21, rows: 3, weight: 550 }); });
          KIT.prepare(laid, 550, [SOFT, PAL.ink], wait); return laid;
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
            g = c.createRadialGradient(0, 0, R * 0.24, 0, 0, R * 0.93); g.addColorStop(0, "rgba(" + LAMP + ",0)"); g.addColorStop(1, "rgba(" + LAMP + ",.2)"); c.fillStyle = g;
            for (i = 0; i < n; i++) if (s.heat[i] > 0.02 && face > 0.01) { c.globalAlpha = s.heat[i] * face; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, R * 0.925, i * seg + s.turn, (i + 1) * seg + s.turn); c.closePath(); c.fill(); }
            c.globalAlpha = 1;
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
            for (i = 0; i < n && face > 0.01; i++) {
              a = (i + 0.5) * seg + s.turn; if (KIT.smear(c, laid[i], s.heat[i] > 0.5 ? 1 : 0, a, R * 0.885, s.step * R, b, face)) continue;
              if ((s.moving || s.won) && KIT.sharp(c, laid[i], a, R * 0.885, s.rest, face * (1 - 0.6 * b), s.heat[i], true)) continue;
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
        drop: function () { laid = []; },
        lay: function (c, names, wait) {
          var n = Math.max(1, names.length); k = Math.max(1, Math.round(40 / n)); // short lists repeat round the rim, so the wheel is always full
          laid = names.map(function (t) { return KIT.lay(c, t, { r: R1 - 56, width: 610, seg: TAU / (n * k), max: Math.min(54, 2000 / (n * k)), min: Math.min(30, 1400 / (n * k)), rows: 2, weight: 650 }); });
          KIT.prepare(laid, 650, [SOFT, PAL.dark], wait); return laid;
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
            c.save(); c.rotate(mid); c.translate(R1 - 56, 0); c.scale(g, g); c.rotate(-mid);
            if (!s.moving || !KIT.sharp(c, laid[i % n], mid, 0, 0, ink * (1 - 0.6 * b), h)) { c.fillStyle = KIT.mix(SOFT, PAL.dark, h); KIT.write(c, laid[i % n], mid, 0, 0, ink * (1 - 0.6 * b), 650); } c.restore();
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
    var closeB = button("ll-tool", "", function () { api.close(); }), soundB = button("ll-tool", "", function () { if (silent) { silent = false; setTimeout(sample, 300); } else vol.hidden = !vol.hidden; api.refresh(); }), silent = false;
    // the press itself already lets the sound in, before the click arrives, so what the button said is noted at the press
    ["pointerdown", "keydown"].forEach(function (ev) { soundB.addEventListener(ev, function () { silent = soundB.classList.contains("ll-stuck"); }); });
    closeB.append(icon("close"), "Close"); closeB.title = "Close the wheel on your screen. A result stays in chat.";
    // one of a few: arrow keys move between them
    function choices(cls, label, keys, text, now, pick) {
      var g = el("div", cls); g.setAttribute("role", "radiogroup"); g.setAttribute("aria-label", label);
      keys.forEach(function (k) { var b = button("ll-tool", text(k), function () { pick(k); }); b.setAttribute("role", "radio"); b.dataset.is = k; g.append(b); });
      g.addEventListener("keydown", function (e) { if (!/^Arrow/.test(e.key)) return; e.preventDefault(); var to = keys[(keys.indexOf(now()) + (/Left|Up/.test(e.key) ? keys.length - 1 : 1)) % keys.length]; pick(to); g.querySelector("[data-is=" + to + "]").focus(); });
      g.mark = function () { [].forEach.call(g.children, function (b) { var on = b.dataset.is === now(); b.setAttribute("aria-checked", on); b.tabIndex = on ? 0 : -1; }); };
      return g;
    }
    // how loud, and which look: this screen's own business, nobody else hears about it
    var LOUD = { off: "Off", quiet: "Quiet", normal: "Normal", loud: "Loud" };
    function loudness() { return prefs.sound ? prefs.volume : "off"; }
    function sample() { [0, 110, 260].forEach(function (ms, i) { setTimeout(function () { sound.clack(i / 2); }, ms); }); }
    var vol = choices("ll-vol", "Sound of the wheel, on your screen only", Object.keys(LOUD), function (k) { return LOUD[k]; }, loudness, function (k) {
      prefs.sound = k !== "off"; if (prefs.sound) prefs.volume = k; store("prefs", prefs); sound.wake(); sound.level(); setTimeout(sample, 60); api.refresh();
    });
    vol.hidden = true; vol.addEventListener("keydown", function (e) { if (e.key === "Escape") { e.stopPropagation(); vol.hidden = true; api.refresh(); soundB.focus(); } });
    var soundBox = el("div", "ll-sound"); soundBox.append(soundB, vol);
    var faceBs = choices("ll-faces", "Look of the wheel, on your screen only", Object.keys(FACES), function (k) { return FACES[k].name; }, function () { return prefs.face; }, function (k) { api.face(k); });
    [].forEach.call(faceBs.children, function (b) { b.title = "How the wheel looks on your screen. Everyone still gets the same winner."; });
    top.append(closeB, soundBox, faceBs); face.setAttribute("aria-hidden", "true");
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
    function quickB(text, get, fn) { var b = button("btn btn-sm btn-default", text, fn || function () { add(get()); }); b.get = get; quick.append(b); return b; }
    var quicks = [quickB("Everyone here", function () { return people(); }), quickB("The playlist", function () { return playlist().all; }, fromPlaylist)];
    var lastB = quickB("Last time's list", function () { var l = load("last", null); return l ? titles(l.picks) : []; }); lastB.last = true; quicks.push(lastB);
    var againB = button("btn btn-sm btn-default", "Reshuffle", reshuffle), swapping = false; quick.append(againB);
    /* A playlist can hold thousands and the wheel holds 100. Whoever presses the button draws a random part of it on their own screen, and
       what they drew goes through chat as ordinary "added" lines. So everybody ends up with the same ones, and nobody else has to draw. */
    function some(from, n) { from = from.slice(); for (var i = 0; i < n && i < from.length; i++) { var j = i + Math.floor(Math.random() * (from.length - i)), t = from[i]; from[i] = from[j]; from[j] = t; } return from.slice(0, n); }
    function sorted() { // what is on the wheel from the playlist, what was added otherwise, and what is on the playlist only
      var pl = playlist(), now = shown(), on = new Set(now.map(low));
      return { on: now.filter(function (t) { return pl.has.has(low(t)); }), own: now.filter(function (t) { return !pl.has.has(low(t)); }), off: pl.all.filter(function (t) { return !on.has(low(t)); }), all: pl.all.length };
    }
    function drew(n, of) { api.tell("A random " + n + " of the playlist\u2019s " + of + " titles. Reshuffle draws others."); }
    function fromPlaylist() {
      var s = sorted(), space = MAX - s.on.length - s.own.length;
      if (s.off.length <= space) add(s.off); else { add(some(s.off, space)); drew(space, s.all); }
    }
    // picks that aren't on the playlist stay, the rest make way for titles that aren't on the wheel now
    function reshuffle() {
      if (swapping || api.busy || turning() || !may("WHO_CAN_EDIT_THE_WHEEL")) return;
      fresh(); flush(); undo = null;
      var s = sorted(), space = MAX - s.own.length, next = some(s.off, space), stay = some(s.on, space - next.length), gone = s.on.filter(function (t) { return stay.indexOf(t) < 0; });
      if (!next.length) return;
      if (!s.own.length && !stay.length) say(WHEEL + " cleared the wheel"); else if (gone.length) lines(WHEEL + " took ", gone, " off the wheel").forEach(function (l) { say(l); });
      swapping = true; api.tell("Drawing others\u2026"); api.refresh();
      (function ready() { // the new ones go out once the old ones are off everybody's wheel
        if (waiting || out.length) return setTimeout(ready, 80);
        swapping = false;
        if (gone.some(function (t) { return find(t) >= 0; })) return api.refresh(); // chat didn't take it, and has said so
        add(next); flush(); drew(next.length + stay.length, s.all);
      })();
    }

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
      if (!may("WHO_CAN_SPIN") || turning() || api.busy || swapping) return;
      if (!may("WHO_CAN_EDIT_THE_WHEEL")) off = "";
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
    var F = { names: [], turn: 0, heat: [], step: 0, rest: 1, won: 0, moving: false }, hot = -1, going = false, laid = null, laidAt = -1e9, stale = false, aheadTimer, fitTimer, area = { u: 1, x: 0, y: 0, w: 0, h: 0 };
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
    // fits the names and has their pictures made, unless that is already done for exactly these
    function fitNames(list, wait) {
      PAL.lamp = rgb("--lamp", PAL.lamp); PAL.dark = rgb("--lamp-ink", PAL.dark);
      var key = prefs.face + PAL.dark + "\n" + list.join("\n"); if (key === laid && !stale) return;
      if (key !== laid) F.heat = []; laid = key; laidAt = performance.now(); stale = false; F.names = list.slice(); FACES[prefs.face].lay(c, F.names, wait);
    }
    // while the wheel is closed: have the pictures ready before somebody else's spin opens it
    function ahead() { clearTimeout(aheadTimer); if (prefs.auto && picks.length > 1) aheadTimer = setTimeout(function () { if (!open) fitNames(shown()); }, 1200); }
    // brings the picture in line with the list and the spin. again: the size, the font or the colours changed too
    function paint(again) {
      if (!open) { if (again) { stale = true; ahead(); } return; }
      var list = shown(), done = !!view && !!view.done, n = list.length;
      if (!area.w || again) { again = true; measure(); }
      going = !!view && !done; clearTimeout(fitTimer);
      if (!view && !again && !stale && performance.now() - laidAt < 160 && list.join("\n") !== F.names.join("\n")) { fitTimer = setTimeout(paint, 170); return; } // a long list is coming in, line after line
      if (list.join("\n") !== F.names.join("\n") || !going || stale === "colours") fitNames(list, going ? 0 : 250); // a font that comes in during a spin waits until it is over
      if (done) F.turn = view.route.to; else if (!view || calm.matches) F.turn = n ? -Math.PI / n : 0;
      hot = n ? under(F.turn, n) : -1;
      box.classList.toggle("ll-called", done);
      if (again && !ticket.hidden) fit();
      wake();
    }
    function wake() { if (!raf) raf = requestAnimationFrame(frame); }
    function frame() {
      raf = 0; if (!open) return;
      var now = performance.now(), dt = Math.min(0.05, (now - last) / 1000 || 0.016), n = F.names.length, moving = false, i, h; last = now; F.step = 0; F.moving = going && !calm.matches;
      if (F.moving) { // with reduced motion the wheel stays where it is until the result is due, like everyone's
        var t = (now - view.t0) / 1000, a = angleAt(view.route, t);
        F.step = Math.max(0, a - angleAt(view.route, t - 1 / 60));
        for (i = Math.min(n - 1, Math.floor(Math.max(0, a - F.turn) / (TAU / n))); i > 0; i--) F.heat[(under(a, n) + i) % n] = 1; // every name that went by lights, even between two frames
        F.turn = a; moving = true;
        if (under(a, n) !== hot) { hot = under(a, n); sound.clack(Math.pow(KIT.clamp(t / view.route.secs), 2)); if (FACES[prefs.face].caption) passingName(F.names[hot]); }
      }
      for (i = 0; i < n; i++) { h = i === hot ? 1 : calm.matches ? 0 : near(F.heat[i] || 0, 0, 7, dt); if (h !== F.heat[i]) moving = true; F.heat[i] = h; }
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
      var inner = el("div"), acts = el("div", "ll-acts"), foot = el("div", "ll-foot"), mineToSpin = may("WHO_CAN_SPIN"), mineToTake = may("WHO_CAN_EDIT_THE_WHEEL"), at = find(s.name), left = picks.length - (find(s.name) >= 0 ? 1 : 0);
      if (mineToSpin) {
        acts.append(button("btn btn-primary", "Spin again", function () { go(); }));
        if (mineToTake && find(s.name) >= 0 && left >= 2) acts.append(button("btn", "Take it off and spin again", function () { go(s.name); }));
        else if (mineToTake && find(s.name) >= 0) { var gone = button("btn", "Take it off", function () { say(enc(WHEEL + " took " + s.name + " off the wheel")); gone.disabled = true; gone.textContent = "Taken off"; }); acts.append(gone); }
      }
      var li = playlist().has.has(low(clean(s.name))) ? queue().filter(function () { return same(clean($(this).data("media").title), s.name); }).first() : $();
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

    box.addEventListener("pointerdown", function (e) { byItself = false; clearTimeout(closer); if (!vol.hidden && !soundBox.contains(e.target)) { vol.hidden = true; api.refresh(); } });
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
        open = false; box.hidden = true; vol.hidden = true; place(function () { body.classList.remove("ll-wheel-on"); }); clearTimeout(closer); cancelAnimationFrame(raf); raf = 0;
        if (!turning()) { view = null; ticket.hidden = true; }
        settle();
      },
      show: function (s) { api.busy = false; view = s; sound.check(); s.route = route(s.plan, s.names.length, FACES[prefs.face]); ticket.hidden = true; undo = null; clearTimeout(closer); if (!open && (prefs.auto || s.mine)) api.open(!s.mine); else api.refresh(); if (open && FACES[prefs.face].caption && !calm.matches) passingName(s.names[Math.max(0, hot)]); },
      // the other look, also in the middle of a spin: same winner, same second
      face: function (k) {
        if (!has(FACES, k) || k === prefs.face) return;
        FACES[prefs.face].drop(); laid = null; stale = "colours"; // the other look's pictures are let go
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
      repaint: function (why) { stale = why || true; paint(true); },
      refresh: function () {
        $(".ll-open-wheel b").text(picks.length || "");
        if (!open) return ahead();
        var e = shown(), n = picks.length + pending.length, busy = turning() && view === spin, can = may("WHO_CAN_SPIN"), edit = may("WHO_CAN_EDIT_THE_WHEEL"), done = view && view.done;
        var heard = sound.state(), stuck = heard === "blocked", say0 = stuck ? "Click for sound" : "Sound " + (prefs.sound ? (prefs.volume === "normal" ? "on" : prefs.volume) : "off");
        if (soundB.textContent !== say0) fill(soundB, [icon(prefs.sound && !stuck ? "sound" : "mute"), say0]);
        soundB.classList.toggle("ll-stuck", stuck); soundB.title = stuck ? "Your browser is keeping this page silent. Click here to allow the wheel's sound." : "How loud the wheel is on your screen"; soundB.setAttribute("aria-expanded", !vol.hidden);
        vol.mark(); faceBs.mark(); Object.keys(FACES).forEach(function (k) { box.classList.toggle("ll-look-" + k, k === prefs.face); });
        hub.textContent = api.busy ? "\u2026" : "Spin"; hub.disabled = !can || busy || api.busy || swapping || n < 2; hub.tabIndex = done ? -1 : 0; hub.setAttribute("aria-label", "Spin the wheel for everyone");
        h2.textContent = n ? count(n, "pick") + " on the wheel" : "The wheel is empty";
        sub.textContent = !named() ? "Watching only. Type a name below to join in." : asking || !inStep && canAsk() ? "Catching up with the room\u2026" : !canAsk() ? "You can't chat here, so you can only watch." : blocked() ? "Still waiting for the room's list, so this can't spin yet." : unsure() ? "Nobody here has confirmed this list yet." : edit ? "The whole room shares this list." : "Moderators look after this list.";
        clearB.hidden = !edit || !picks.length || busy;
        field.placeholder = named() ? "Add a pick" : "Your name"; addB.textContent = named() ? "Add" : "Join in"; addrow.style.display = !named() || edit ? "" : "none";
        quick.style.display = edit ? "" : "none"; quicks.forEach(function (b) { if (b === quicks[1]) return; var l = b.get().map(clean).filter(function (t) { return find(t) < 0; }); b.disabled = !l.length; b.hidden = !!b.last && (picks.length > 0 || !l.length); });
        if (edit) {
          var pl = sorted(), space = MAX - pl.on.length - pl.own.length, part = pl.off.length > space;
          quicks[1].textContent = part && space > 0 ? space + " from the playlist" : "The playlist"; quicks[1].disabled = !pl.off.length || space < 1 || swapping; quicks[1].title = part && space > 0 ? "Adds a random " + space + " of the playlist\u2019s " + pl.all + " titles" : "";
          againB.hidden = !(swapping || pl.on.length && pl.off.length && pl.all + pl.own.length > MAX && pl.on.length + pl.own.length >= MAX / 2); againB.disabled = swapping || busy || api.busy;
          againB.title = "Swaps the picks from the playlist for other random ones, for everyone. Picks that aren\u2019t on the playlist stay.";
        }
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
  // the playlist's titles as the wheel would write them, each once. Kept until the playlist changes, because it may hold thousands
  var listed = null;
  function playlist() {
    if (listed) return listed;
    var has1 = new Set(), all = [];
    queue().each(function () { var t = clean($(this).data("media").title), k = low(t); if (t && !has1.has(k)) { has1.add(k); all.push(t); } });
    return listed = { all: all, has: has1 };
  }
  function queue() { return $("#queue > li").filter(function () { return $(this).data("media"); }); }

  /* ===== the frame: the video, the words under it, and one panel beside it =====
     CyTube's own buttons stay in the page, out of sight, and the ones here press them. So whatever CyTube allows somebody, or
     changes about a button later, holds here too. */
  var side = el("aside"), deck = el("div"), stage = el("div"), cards = {}, panel = { open: true, tab: "next", tv: false };
  side.id = "ll-side"; deck.id = "ll-deck"; stage.id = "ll-stage"; side.setAttribute("aria-label", "Up Next and chat"); stage.append(el("p"));
  (function (was) { if (was && typeof was === "object") { panel.open = was.open !== false; panel.tab = typeof was.tab === "string" ? was.tab : "next"; panel.tv = !!was.tv; } })(load("panel", null));
  try { ["panels", "grow"].forEach(function (k) { localStorage.removeItem("lamplight_" + k); }); } catch (e) { /* private window */ } // what the old layout kept
  function menus() { frame.sync(); }
  function heads() { frame.tidy(); }

  // The video may slide to its new place only if no panel, where it stands now, touches the spot the video is leaving. Otherwise it is there at once.
  // The slide is switched off again afterwards: a window that is not being drawn stops the browser's animation clock, and would leave the video part way.
  var gliding;
  function still() { clearTimeout(gliding); body.classList.remove("ll-glide"); }
  function place(change) {
    var video = id("videowrap"), was = video && video.getBoundingClientRect();
    clearTimeout(gliding); body.classList.add("ll-glide"); change();
    var touched = !was || [].some.call(document.querySelectorAll("#ll-side, #ll-deck, .ll-handle, .ll-mini"), function (n) {
      var r = n.getBoundingClientRect();
      return r.width && r.height && r.left < was.right - 1 && r.right > was.left + 1 && r.top < was.bottom - 1 && r.bottom > was.top + 1;
    });
    if (touched) still(); else gliding = setTimeout(still, 400);
  }
  var settling;
  function settle() { // tell CyTube's player about its new size, now and once the move has finished
    if (window.handleVideoResize) handleVideoResize();
    clearTimeout(settling); settling = setTimeout(function () { if (window.handleVideoResize) handleVideoResize(); if (window.SCROLLCHAT && panel.open && panel.tab === "chat") scrollChat(); }, 360);
  }

  /* ===== saved lists: a database of links that belongs to the person, not to the room =====
     The same one the "saved playlists" userscript keeps (a Google Apps Script): { version, playlists: { name: { savedAt, items: [link] } }, sync: { rev } }.
     Its address is private: whoever has it can read the lists. It stays in this browser and goes to nobody but that address: never into chat, messages, or anything shown on the page. */
  var lists = (function () {
    var room = CHANNEL.name || "", KEY = "lists_" + room, conn = null, theirs = false, doc = null, readAt = 0, wrote = { rev: 0, at: -1e9 }, busy = "", bad = "", reading = null, subs = [], seen = {}, wanted = {}, titles = load("titles", {}), asked = 0, tried = false, trying = false;
    if (!titles || typeof titles !== "object") titles = {};
    function tell(what) { subs.forEach(function (f) { f(what); }); }

    /* ----- the address ----- */
    function site(t) { try { var u = new URL(String(t).trim()); return u.protocol === "https:" && u.hostname === "script.google.com" && !u.port && /^\/(a\/[^\/]+\/)?macros\/./.test(u.pathname) ? u.origin + u.pathname : ""; } catch (e) { return ""; } }
    function whole1(c) { return c && typeof c === "object" && site(c.baseUrl) && typeof c.dbId === "string" && c.dbId.trim() ? { baseUrl: site(c.baseUrl), dbId: c.dbId.trim(), token: typeof c.token === "string" ? c.token.trim() : "" } : null; }
    function raw(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
    function lookup() { // our own copy, then what the userscript left in this browser, in its order
      conn = whole1(load(KEY, null)); theirs = false; if (conn || load(KEY + "_off", false)) return;
      var reg = raw("ct_db_registry"), one = reg && typeof reg === "object" ? Object.keys(reg) : [], last = location.pathname.split("/").filter(Boolean).pop() || "";
      conn = whole1(raw("ct_db_conn:" + room)) || whole1(raw("ct_db_conn:" + last)) || whole1(raw("ct_db_last_used")) || (one.length === 1 && reg[one[0]] ? whole1({ baseUrl: one[0], dbId: reg[one[0]].dbId, token: reg[one[0]].token }) : null);
      theirs = !!conn;
    }
    function connect(link, dbId, token) { // answers with what is wrong, or "" and starts reading
      var base = site(link), q; if (!base) return "That isn\u2019t a database address. It starts with https://script.google.com/macros/";
      q = new URL(String(link).trim()).searchParams; dbId = (dbId || "").trim() || q.get("db") || ""; token = (token || "").trim() || q.get("token") || "";
      if (!dbId) return "It also needs the database id.";
      conn = { baseUrl: base, dbId: dbId, token: token }; theirs = false; doc = reading = null; bad = ""; trying = true; pull().then(function () { trying = false; store(KEY, conn); store(KEY + "_off", false); tell("doc"); }, function () { if (trying) { conn = null; trying = false; tell("doc"); } }); return "";
    }
    function forget() { conn = doc = null; bad = ""; reading = null; seen = {}; wanted = {}; tried = false; store(KEY, null); store(KEY + "_off", true); titles = {}; store("titles", titles); tell("doc"); }

    /* ----- talking to it. Apps Script answers no preflight, so nothing here may cause one: only GET, and POST with plain text ----- */
    function trouble(t, why) { var e = new Error(t); e.why = why; return e; }
    function call(c, body) {
      var stop = new AbortController(), late = false, t = setTimeout(function () { late = true; stop.abort(); }, S.LISTS_WAIT || 30000), u = new URL(c.baseUrl), o = { method: body ? "POST" : "GET", credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store", signal: stop.signal };
      u.searchParams.set("db", c.dbId); if (body) { u.searchParams.set("op", "put"); if (c.token) u.searchParams.set("token", c.token); o.body = body; o.headers = { "Content-Type": "text/plain;charset=utf-8" }; }
      return fetch(u.href, o).then(function (r) { return r.text(); }).then(function (x) { clearTimeout(t); return x; }, function () {
        clearTimeout(t); throw late ? trouble("The database is taking too long to answer.", "slow") : navigator.onLine === false ? trouble("You seem to be offline.", "gone") : trouble("The database can\u2019t be reached. Either the address is wrong or the connection is down.", "gone");
      }).then(function (x) { var d; try { d = JSON.parse(x); } catch (e) { d = null; } if (!d || typeof d !== "object") throw trouble("That address answers with a web page, not with lists. Check that it is the database\u2019s own address.", "page"); return d; });
    }
    function said(e) { // the script's own words, never with an address in them
      e = String(e).replace(/https?:\S+/g, "").slice(0, 120); return /token|key|auth|denied|forbidden|permission/i.test(e) ? trouble("The database wants its key before it saves anything.", "key") : /not found|no such|unknown db|missing db/i.test(e) ? trouble("There is no database with that id at this address.", "page") : trouble("The database said: " + e, "said");
    }
    function sound1(d) { if (d.error) throw said(d.error); if (!d.playlists || typeof d.playlists !== "object" || Array.isArray(d.playlists)) throw trouble("That address answered, but not with saved lists.", "page"); return d; }
    function rev(d) { return d.sync && +d.sync.rev || 0; }
    function take(d) { doc = d; readAt = Date.now(); bad = ""; index(); tell("doc"); }
    function pull() {
      if (reading) return reading; var c = conn; if (!c) return Promise.reject(trouble("Not connected.", "off")); busy = "read"; tell("doc");
      var p = reading = call(c).then(sound1).then(function (d) { if (conn !== c) return; reading = null; busy = ""; if (doc && rev(d) < wrote.rev && Date.now() - wrote.at < 30000) { readAt = Date.now(); bad = ""; return tell("doc"); } take(d); }).catch(function (e) { if (conn === c) { reading = null; busy = ""; bad = e.message; tell("doc"); } throw e; });
      return p;
    }
    function fresh() { if (conn && !reading && Date.now() - readAt > 60000) pull().catch(function () {}); }
    /* The whole database is written at once, so: read the newest, make the one change in it, write. When somebody else was first, make the change again in theirs.
       change(playlists) answers nothing when it is done, or a reason not to write, which is handed back. */
    function write(change) {
      var c = conn, n = 0, no; busy = "write"; tell("busy");
      function attempt(d) {
        var next = JSON.parse(JSON.stringify(d)); no = change(next.playlists); if (no) { take(d); return no; }
        next.sync = next.sync && typeof next.sync === "object" ? next.sync : { rev: 0 };
        return call(c, JSON.stringify(next)).then(function (a) {
          if (a.error === "conflict") { if (++n > 3) throw trouble("Somebody else is changing the lists right now. Try again in a moment.", "busy"); return a.server && a.server.playlists ? attempt(a.server) : call(c).then(sound1).then(attempt); }
          if (a.error) throw said(a.error);
          next.sync.rev = +a.rev || rev(next) + 1; wrote = { rev: next.sync.rev, at: Date.now() }; take(next);
          setTimeout(function () { if (conn === c) pull().catch(function () {}); }, 5000); return null;
        }, function (e) { // it may have arrived all the same: look before saying it didn't
          if (e.why !== "slow" && e.why !== "gone") throw e;
          return call(c).then(sound1).then(function (d) { if (change(JSON.parse(JSON.stringify(d)).playlists) === "done") { take(d); return null; } throw e; }, function () { throw e; });
        });
      }
      return call(c).then(sound1).then(attempt).then(function (r) { busy = ""; tell("busy"); return r; }, function (e) { busy = ""; tell("busy"); throw e; });
    }
    function sig(p) { return p ? (p.savedAt || 0) + "|" + links(p).join("\n") : ""; }
    function links(p) { return p && Array.isArray(p.items) ? p.items.filter(function (x) { return typeof x === "string"; }) : []; }
    function save(name, urls, was) { // was: the list as the person saw it when they agreed to replace it
      return write(function (P) { var p = has(P, name) ? P[name] : null; if (p && links(p).join("\n") === urls.join("\n")) return "done"; if (p && sig(p) !== was) return { there: links(p).length, sig: sig(p), changed: !!was }; P[name] = Object.assign({}, p, { savedAt: Date.now(), items: urls }); }).then(function (r) { return r === "done" ? null : r; });
    }
    function rename(a, b) { return write(function (P) { if (!has(P, a)) return has(P, b) ? "done" : { gone: true }; if (has(P, b)) return { taken: true }; P[b] = P[a]; delete P[a]; }).then(function (r) { return r === "done" ? null : r; }); }
    function remove(a, was) { return write(function (P) { if (!has(P, a)) return "done"; if (sig(P[a]) !== was) return { there: links(P[a]).length, sig: sig(P[a]), changed: true }; delete P[a]; }).then(function (r) { return r === "done" ? null : r; }); }

    /* ----- what is in it. The database has links only: titles and lengths come from CyTube ----- */
    function item(url) { // null when CyTube can't play such a link
      if (has(seen, url)) return seen[url]; var m = null; try { var p = /^https?:\/\/(www\.)?cytu\.be\//i.test(url) ? null : parseMediaLink(url); /* what the userscript saves for a video without a link */ if (p && p.type && p.id) m = { url: url, type: p.type, id: String(p.id), key: p.type + ":" + p.id }; } catch (e) { m = null; } return seen[url] = m;
    }
    function index() { seen = {}; wanted = {}; Object.keys(doc.playlists).forEach(function (n) { links(doc.playlists[n]).forEach(function (u) { var m = item(u); if (m) wanted[m.key] = 1; }); }); Object.keys(queued()).forEach(function (k) { learn(queued.media[k]); }); }
    function names() { return doc ? Object.keys(doc.playlists).sort(function (a, b) { return a.localeCompare(b, undefined, { sensitivity: "base", numeric: true }); }) : []; }
    function items(name) { return doc && has(doc.playlists, name) ? links(doc.playlists[name]).map(function (u) { return item(u) || { url: u, key: "", type: "", id: "" }; }) : []; }
    function title(m) { var t = titles[m.key]; return t ? t[0] : ""; }
    function secs(m) { var t = titles[m.key]; return t ? t[1] : 0; }
    function sum1(all) { var s = 0, miss = 0; all.forEach(function (m) { if (titles[m.key]) s += secs(m); else miss++; }); return { secs: s, miss: miss }; }
    var keep; function learn(m) { if (!m || !m.title) return false; var k = m.type + ":" + m.id, t = titles[k]; if (!wanted[k] || t && t[0] === m.title && t[1] === (m.seconds || 0)) return false; titles[k] = [String(m.title).slice(0, 200), m.seconds || 0]; clearTimeout(keep); keep = setTimeout(function () { for (var x in titles) if (!wanted[x]) delete titles[x]; store("titles", titles); }, 1500); return true; }
    // CyTube remembers every video that was ever added here to stay, with its title. An empty search gets them all; asked once, and only if something is missing
    function library() { if (tried || !doc || !hasPermission("seeplaylist") || !Object.keys(wanted).some(function (k) { return !titles[k]; })) return; tried = true; asked = Date.now(); socket.emit("searchMedia", { source: "library", query: "" }); }
    function queued() { var o = {}; queued.media = {}; [].forEach.call((id("queue") || side).children, function (li) { var m = $(li).data("media"); if (m) { o[m.type + ":" + m.id] = li; queued.media[m.type + ":" + m.id] = m; } }); return o; }

    /* ----- adding many: one at a time, at the speed CyTube allows, and it can be stopped =====
       CyTube lets a member add 3 at once and then one a second, a moderator 10 and then two a second, and refuses the rest. */
    var jobs = [], sent = [], last = -1e9, spare = 0, slow = 0, clock1, off = false, NEXT = 100;
    function mod() { return CLIENT.rank >= 2; }
    function pace() { return spare > 0 ? 260 : (mod() ? 540 : 1060) + slow; }
    function allowed(next) { return hasPermission("playlistadd") && (!next || hasPermission("playlistnext")); }
    function add(name, all, o) { // o: next, temp, quiet. Answers with the job, which goes on by itself
      var here = queued(), now1 = document.querySelector("#queue > .queue_active"), on = now1 && $(now1).data("media"), had = {}, j = { name: name, next: !!o.next, temp: !!o.temp, quiet: !!o.quiet, left: [], had: 0, done: 0, lost: [], uids: [], why: "", then: o.then, more: 0 };
      all.forEach(function (m) { if (!m.key) return j.lost.push([m, "CyTube can\u2019t play this link"]); if (has(had, m.key)) return j.had++; had[m.key] = 1; if (o.next ? on && on.type + ":" + on.id === m.key : has(here, m.key)) return j.had++; j.left.push(m); });
      if (o.next) { if (j.left.length > NEXT) j.more = j.left.splice(NEXT).length; j.left.reverse(); } // each one lands right after what is playing, so the last goes first
      j.total = j.left.length; if (o.first) jobs.unshift(j); else jobs.push(j); step(); return j;
    }
    function step() {
      clearTimeout(clock1); var j = jobs[0], now1 = performance.now(), wait = 250; if (!j) return tell("job"); if (off) return tell("job");
      sent = sent.filter(function (x) { if (now1 - x.at < 25000) return true; x.job.lost.push([x.m, "CyTube didn\u2019t answer"]); return false; });
      if (j.left.length && !allowed(j.next)) end(j, "You may not add videos here right now, so it stopped.");
      if (!j.left.length) { if (!sent.some(function (x) { return x.job === j; })) { jobs.splice(jobs.indexOf(j), 1); tell("job"); tell(j); if (j.then) j.then(j); return step(); } }
      else {
        if (now1 - last > 6000) spare = mod() ? 9 : 3;
        wait = last + pace() - now1; if (wait <= 0 && sent.length < 4) { var m = j.left.shift(); last = now1; spare--; sent.push({ m: m, job: j, at: now1 }); socket.emit("queue", { id: m.id, type: m.type, pos: j.next ? "next" : "end", temp: j.temp }); wait = pace(); } else if (sent.length >= 4) wait = 1000;
      }
      tell("job"); clock1 = setTimeout(step, Math.max(20, wait));
    }
    function end(j, why) { j.why = why; j.missed = j.left.length; j.left = []; }
    function cancel() { jobs.slice().forEach(function (j) { end(j, "Stopped."); }); step(); }
    function pick1(f) { for (var i = 0; i < sent.length; i++) if (f(sent[i])) return sent.splice(i, 1)[0]; return null; }
    function landed(d) {
      learn(d.item.media); if (!sent.length || !same(d.item.queueby, CLIENT.name)) return; var m = d.item.media, x = pick1(function (s) { return s.m.id === String(m.id) && s.m.type === m.type; }) || pick1(function (s) { return s.m.type === m.type && s.m.type !== "yt"; }); // some sites answer with another spelling of the id
      if (x) { slow = Math.max(0, slow - 10); x.job.done++; x.job.uids.push(d.item.uid); step(); }
    }
    function refused(d) { // true: it was one of ours, and is dealt with here
      var x = pick1(function (s) { return d.id != null ? s.m.id === String(d.id) : s.m.url === d.link; }), t = String(d.msg || ""); if (!x) return false; var j = x.job;
      if (/too quickly/i.test(t)) { slow = Math.min(1500, slow + 150); spare = 0; last = performance.now() + 700; if (j.why) j.missed++; else j.left.unshift(x.m); }
      else if (/already on the playlist/i.test(t)) j.had++;
      else { j.lost.push([x.m, t]); if (/limit reached|limit exceeded/i.test(t)) end(j, /per user/.test(t) ? "This room lets each person add only so much, and you are there." : "Up Next is full: CyTube takes no more."); }
      step(); return true;
    }
    function lostLine() { off = true; sent.splice(0).reverse().forEach(function (x) { if (x.job.why) x.job.missed++; else x.job.left.unshift(x.m); }); clearTimeout(clock1); tell("job"); }
    function backAgain() { if (!off) return; setTimeout(function () { if (!off) return; off = false; last = performance.now(); spare = 0; var here = queued(); jobs.forEach(function (j) { if (!j.next) j.left = j.left.filter(function (m) { if (!has(here, m.key)) return true; j.done++; return false; }); }); step(); }, 3000); }
    function progress() { var j = jobs[0]; if (!j) return null; var left = jobs.reduce(function (n, x) { return n + x.left.length; }, 0) + sent.length; return { name: j.name, at: j.total - j.left.length - sent.filter(function (x) { return x.job === j; }).length, of: j.total, secs: left * ((mod() ? 540 : 1060) + slow) / 1000, off: off, quiet: jobs.every(function (x) { return x.quiet; }) }; }

    function begin() {
      if (!S.LISTS) return; lookup();
      var results1 = Callbacks.searchResults, fail = Callbacks.queueFail;
      Callbacks.searchResults = function (d) { if (asked && d && d.source === "library") { var slow1 = Date.now() - asked > 30000, n = 0; asked = 0; if (!slow1) { (d.results || []).forEach(function (m) { if (learn(m)) n++; }); if (n) tell("titles"); return; } } results1.apply(this, arguments); };
      Callbacks.queueFail = function (d) { if (!refused(d || {})) fail.apply(this, arguments); };
      after("queue", landed); after("disconnect", lostLine); after("connect", backAgain); tell("doc");
    }
    return { begin: begin, on: function (f) { subs.push(f); }, connect: connect, forget: forget, pull: pull, fresh: fresh, save: save, rename: rename, remove: remove, names: names, items: items, item: item, title: title, secs: secs, sum: sum1, library: library, queued: queued, add: add, drop: function (j) { end(j, "Stopped."); step(); }, cancel: cancel, progress: progress, allowed: allowed, most: NEXT,
      sig: function (n) { return doc && has(doc.playlists, n) ? sig(doc.playlists[n]) : ""; }, key: function (k) { if (conn) { conn = { baseUrl: conn.baseUrl, dbId: conn.dbId, token: k.trim() }; store(KEY, conn); } },
      is: function () { return { connected: !!conn, trying: trying, theirs: theirs, ready: !!doc, busy: busy, bad: bad, adding: jobs.length > 0 }; } };
  })();

  var frame = (function () {
    function one(s, from) { return (from || document).querySelector(s); }
    function add(node) { [].slice.call(arguments, 1).forEach(function (k) { if (k != null) node.append(k); }); return node; }
    function ic(n) { return el("i", "ll-ic ll-i-" + n); }
    function can(what) { return !!window.hasPermission && window.hasPermission(what); }
    function canSee(sel) { var n = one(sel); return !!n && n.style.display !== "none"; }
    function press(sel) { return function () { var b = typeof sel === "string" ? one(sel) : sel; if (b) b.click(); }; }
    function long(s) { var m = Math.round(s / 60), h = Math.floor(m / 60); return s < 60 ? Math.round(s) + "s" : (h ? h + "h" + (m % 60 ? " " : "") : "") + (m % 60 || !h ? m % 60 + "m" : ""); }
    function flip(b, on) { if (b.getAttribute("aria-checked") !== String(!!on)) b.setAttribute("aria-checked", !!on); }

    /* ----- the panel, top to bottom ----- */
    var h2 = el("h2"), sub = el("p"), who = el("p", "ll-who"), tabs = {}, tabBar = el("nav", "ll-tabs");
    function card(key, title, folds) {
      var c = el("section", "ll-card ll-" + key), b = el("div", "ll-body"); cards[key] = { box: c, body: b, open: !folds };
      if (folds) { var f = button("ll-fold", "", function () { fold(key, !cards[key].open); }); f.append(title, el("small")); cards[key].small = f.lastChild; cards[key].fold = f; c.append(f); }
      c.append(b); return c;
    }
    function fold(key, open) { var c = cards[key]; c.open = open; c.box.classList.toggle("ll-shut", !open); c.fold.setAttribute("aria-expanded", open); heading(); }
    var lookB = button("ll-btn", "", function () { menu("look", lookB); }, "Look: modes, background, pictures over the video, the wheel"), fullB = button("ll-btn", "", press("#fullscreenbtn"), "Full screen"), moreB = button("ll-btn", "", function () { menu("main", moreB); }, "More");
    lookB.append(ic("look")); fullB.append(ic("full")); moreB.append(ic("more")); lookB.setAttribute("aria-haspopup", "menu"); moreB.setAttribute("aria-haspopup", "menu");
    function openWheel() { sound.wake(); wheel.open(); }
    var wheelB = button("ll-act ll-open-wheel", "", openWheel), skipB = button("ll-act", "", press("#voteskip")), skipI = ic("skip"), skipT = el("span", "", "Skip"), skipN = el("small");
    wheelB.title = "Open the wheel"; add(wheelB, ic("wheel"), el("span", "", "Wheel"), el("b")); add(skipB, skipI, skipT, skipN);
    // with the panel away, the same two sit in the black strip beside the video, under the line
    var mini = el("div", "ll-mini"), miniW = button("", "", openWheel, "Open the wheel"), miniS = button("", "", press("#voteskip"), "Vote to skip"), miniI = ic("skip"), two = el("div", "ll-two"); miniW.append(ic("wheel")); miniS.append(miniI); add(mini, miniW, miniS);
    function mirror() { // CyTube switches its button off both when you have voted and when you may not
      var v = id("voteskip"), m = /(\d+)\s*\/\s*(\d+)/.exec(v ? v.textContent : ""), no = !v || !can("voteskip") || !CHANNEL.opts || CHANNEL.opts.allow_voteskip === false, done = !no && v.disabled, say = (done ? "You voted to skip" : "Vote to skip") + (m ? ": " + m[1] + " of " + m[2] + " votes" : "");
      skipN.textContent = m && +m[1] ? m[1] + " of " + m[2] : ""; skipT.textContent = done ? "Voted" : "Skip"; skipI.className = miniI.className = "ll-ic ll-i-" + (done ? "tick" : "skip");
      [skipB, miniS].forEach(function (b) { b.disabled = done; b.hidden = no; b.title = say; b.setAttribute("aria-label", say); }); two.classList.toggle("ll-alone", no);
    }

    /* ----- adding: one field for links and for searching ----- */
    var form = el("form", "ll-add"), text = el("input"), lead = ic("plus"), wipe = button("ll-wipe", "", function () { clear(); text.focus(); }, "Clear"), find = el("section", "ll-find"), mine = -1e9;
    text.type = "text"; text.placeholder = "Paste a link or search"; text.setAttribute("aria-label", "Add to Up Next: paste a link, or search YouTube"); text.autocomplete = "off"; text.spellcheck = false; text.maxLength = 2000; wipe.append(ic("close")); add(form, lead, text, wipe);
    function isLink(t) { if (/^(https?:\/\/|www\.|youtu\.be\/)\S+$/i.test(t)) return true; try { return /^\w\w:\S+$/.test(t) && !!parseMediaLink(t).type; } catch (e) { return false; } }
    function isFile(t) { try { return parseMediaLink(t).type === "fi"; } catch (e) { return false; } }
    // CyTube ticks "add as temporary" until it knows what you may do, and leaves it ticked. Out of sight that would surprise people, so it starts unticked
    var chose = false; $(document).on("change", ".add-temp", function () { chose = true; $(".add-temp").prop("checked", this.checked); });
    function once() { var b = one(".add-temp"); if (b && b.checked && !chose && can("addnontemp")) $(".add-temp").prop("checked", false); return !!b && b.checked; }
    function clear() { text.value = ""; typed(); }
    function where(next, end) { return add(el("div", "ll-where"), can("playlistnext") ? button("ll-pill ll-main", "Play next", next) : null, button("ll-pill" + (can("playlistnext") ? "" : " ll-main"), "Add to end", end)); }
    function hint(t) { return el("p", "ll-hint", t); }
    function typed() {
      var t = text.value.trim(), kind = !t ? "" : isLink(t) ? "link" : "words"; find.textContent = ""; body.classList.toggle("ll-adding", !!kind); wipe.hidden = !t; lead.className = "ll-ic ll-i-" + (kind === "link" ? "link" : kind ? "find" : "plus");
      if (kind === "link") {
        var name; if (isFile(t)) { name = el("input", "form-control"); name.type = "text"; name.placeholder = "Title (optional)"; name.setAttribute("aria-label", "Title, optional"); name.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); send(t, "end", name.value); } }); }
        var tile = add(el("span", "ll-tile"), ic("link")), h = /^(?:https?:\/\/)?(?:www\.)?([^\/]*)/i.exec(t)[1];
        find.append(add(el("div", "ll-found"), tile, add(el("div"), el("strong", "", "Link from " + h), el("p", "", "Enter adds it to the end" + (once() ? ", to play once" : ""))), name, where(function () { send(t, "next", name && name.value); }, function () { send(t, "end", name && name.value); })));
      } else if (kind) add(find, hint("Press Enter to search YouTube for \u201C" + t + "\u201D"), library());
    }
    function library() { return can("seeplaylist") ? button("ll-pill", "Look in this channel\u2019s library", function () { search("library_search"); }) : null; }
    function send(t, pos, title) {
      var m = lists.is().adding && !title && lists.item(t.replace(/^(www\.|youtu\.be)/i, "https://$1")); if (m) { lists.add("", [m], { next: pos === "next", temp: once(), first: true }).one = "it"; return clear(); } // CyTube would refuse it as too quick
      mine = performance.now(); $("#mediaurl").val(t.replace(/^(www\.|youtu\.be)/i, "https://$1")).trigger("keyup"); // this makes CyTube ask for a title where one can be given
      if (title) $("#addfromurl-title-val").val(title); id("queue_" + pos).click(); clear();
    }
    function search(by) { fill(find, hint("Searching\u2026")); id("library_query").value = text.value.trim(); id(by || "youtube_search").click(); }
    after("searchResults", function (d) {
      var t = text.value.trim(), lib = d.source === "library"; if (!t) return; find.textContent = "";
      if (!d.results || !d.results.length) return void add(find, hint((lib ? "Nothing in this channel\u2019s library for \u201C" : "Nothing found for \u201C") + t + "\u201D. Try fewer words, or paste a link."), lib ? null : library());
      if (lib) find.append(hint("From this channel\u2019s library"));
      d.results.slice(0, 30).forEach(function (m) {
        function put(pos) { return function () { mine = performance.now(); if (lists.is().adding) lists.add("", [{ type: m.type, id: String(m.id), key: m.type + ":" + m.id, url: "" }], { next: pos === "next", temp: once(), first: true }).one = m.title; else socket.emit("queue", { id: m.id, type: m.type, title: m.title, pos: pos, temp: once() }); clear(); }; }
        find.append(add(el("div", "ll-found"), picture(m), add(el("div"), el("strong", "", m.title), el("p", "", meta(m))), where(put("next"), put("end"))));
      });
      if (!lib) add(find, library());
    });
    after("queue", function (d) { // show me where mine went. CyTube fades a new row in first
      if (performance.now() - mine > 8000) return; mine = -1e9;
      setTimeout(function () { var li = one("#queue > .pluid-" + d.item.uid), q = id("queue"); if (!li) return; q.scrollTop = li.offsetTop - q.clientHeight / 2; li.classList.add("ll-new"); setTimeout(function () { li.classList.remove("ll-new"); }, 2400); }, 700);
    });
    text.addEventListener("input", typed); text.addEventListener("focus", function () { if (panel.tab !== "next") show("next"); });
    form.addEventListener("submit", function (e) { e.preventDefault(); var t = text.value.trim(); if (t) { if (isLink(t)) send(t, "end"); else search(); } });
    text.addEventListener("keydown", function (e) { if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); if (text.value) clear(); else text.blur(); } });
    document.addEventListener("paste", function (e) { // a link pasted anywhere lands in the field
      var t = (e.clipboardData && e.clipboardData.getData("text") || "").trim(), at = e.target;
      if (at.closest && at.closest("input, textarea, [contenteditable]") || !isLink(t) || form.hidden || wheel.isOpen() || one(".modal.in") || !body.classList.contains("ll") || body.classList.contains("ll-full")) return;
      e.preventDefault(); open(true); show("next"); text.value = t; typed(); text.focus();
    });

    /* ----- the list: a title, then one quiet line ----- */
    var FROM1 = { gd: "Drive", fi: "File", vi: "Vimeo", dm: "Dailymotion", tw: "Twitch", tv: "Twitch", tc: "Twitch", sc: "SoundCloud", cu: "Embed", pt: "PeerTube", od: "Odysee", bc: "BitChute", bn: "Banned", nv: "Nico", sb: "Streamable" };
    function meta(m, temp) { return [m.seconds ? long(m.seconds) : "Live", FROM1[m.type], temp ? "Plays once" : ""].filter(Boolean).join(" \u00B7 "); }
    function picture(m) { // YouTube's own small picture; a drawn tile for the rest
      var a = el("span", "ll-art"), from = ground.preview(m), h = 0; for (var i = 0; i < m.title.length; i++) h = (h * 31 + m.title.charCodeAt(i)) % 360; a.style.setProperty("--h", h);
      if (from) { var im = el("img"); im.alt = ""; im.loading = "lazy"; im.onerror = function () { im.remove(); }; im.src = from; a.append(im); } return a;
    }
    function dress(li) {
      var m = $(li).data("media"); if (!m) return;
      var temp = li.classList.contains("queue_temp"), buttons = li.querySelectorAll(".btn-group .btn"), sig = m.title + "|" + m.seconds + "|" + temp + "|" + buttons.length, t = one(".qe_title", li); if (li.llSig === sig || !t) return; li.llSig = sig;
      if (!one(".ll-art, img", li)) li.prepend(picture(m));
      var l = one(".ll-meta", li); if (!l) { l = el("span", "ll-meta"); t.title = m.title; t.after(l); } l.textContent = meta(m, temp);
      [["play", "Play now"], ["next", "Play next"], ["tmp", temp ? "Keep on the list" : "Play once, then remove"], ["delete", "Remove"]].forEach(function (x) { var b = one(".qbtn-" + x[0], li); if (b) { b.title = x[1]; b.setAttribute("aria-label", x[1]); } });
    }
    // only rows that changed are looked at again: a playlist can be thousands long
    var due, shownAt, fresh = [], total = null;
    function later(list) {
      list.forEach(function (x) { var li = x.target.id !== "queue" && x.target.closest("#queue > li"); if (li) { if (fresh.indexOf(li) < 0) fresh.push(li); } else { total = null; [].forEach.call(x.addedNodes, function (n) { if (n.nodeType === 1) fresh.push(n); }); } });
      clearTimeout(due); due = setTimeout(tidy, 60);
    }
    function tidy() {
      var on = one("#queue > .queue_active"), m = on && $(on).data("media");
      fresh.splice(0).forEach(dress);
      ground.light(); heading(); if (S.LISTS) saved.marks();
      if (on && on !== shownAt) { shownAt = on; toActive(); }
      who.textContent = m ? [($(on).attr("title") || "").replace(/^Added by: /, "Added by "), m.seconds ? long(m.seconds) : ""].filter(Boolean).join(" \u00B7 ") : "";
    }
    function toActive() { var q = id("queue"), on = one("#queue > .queue_active"); if (on && (on.offsetTop < q.scrollTop || on.offsetTop > q.scrollTop + q.clientHeight - 160)) q.scrollTop = on.offsetTop - 8; }

    /* ----- Up Next and Chat ----- */
    [["next", "Up Next", "next"], ["chat", "Chat", "chat"]].forEach(function (v) { var b = tabs[v[0]] = button("ll-tab", "", function () { show(v[0]); }); b.setAttribute("role", "tab"); add(b, ic(v[2]), el("span", "", v[1])); tabBar.append(b); });
    tabBar.setAttribute("role", "tablist"); tabBar.setAttribute("aria-label", "Sections");
    function keep1() { store("panel", panel); }
    function show(v) {
      if (!tabs[v]) v = "next"; panel.tab = v; keep1(); body.setAttribute("data-ll-tab", v);
      for (var k in tabs) tabs[k].setAttribute("aria-selected", k === v);
      if (v === "chat") { tabs.chat.classList.remove("ll-dot"); if (text.value) clear(); if (window.scrollChat) scrollChat(); } else if (extra[v]) { if (text.value) clear(); } else toActive();
      for (var x in extra) extra[x].box.hidden = x !== v; heading(); if (extra[v]) extra[v].shown();
    }
    function unread() { if (panel.tab !== "chat" || !panel.open) tabs.chat.classList.add("ll-dot"); }
    function heading() {
      var q = id("queue"), here = people().length; if (!total) { total = [0, 0]; if (q) [].forEach.call(q.children, function (li) { var m = $(li).data("media"); if (m) { total[0]++; total[1] += m.seconds || 0; } }); }
      var x = extra[panel.tab]; h2.textContent = x ? x.title() : panel.tab === "chat" ? "Chat" : "Up Next"; sub.textContent = x ? x.sub() : panel.tab === "chat" ? here + (here === 1 ? " person here" : " people here") : total[0] ? count(total[0], "video") + (total[1] ? " \u00B7 " + long(total[1]) : "") : "";
      once(); form.hidden = !can("playlistadd"); if (form.hidden && text.value) clear();
      // a poll shows only while it is open, the notice only if the settings ask for it
      var poll = one("#pollwrap .well.active"), making = one("#pollwrap .poll-menu"), h3 = poll && one("h3", poll), motd = id("motd"), says = motd && (motd.textContent.trim() || one("img, iframe, video", motd));
      cards.poll.box.hidden = !poll && !making; cards.poll.small.textContent = cards.poll.open || !h3 ? "" : h3.textContent; body.classList.toggle("ll-newpoll", !!making); if (making && !cards.poll.open) fold("poll", true);
      cards.notice.box.hidden = !S.SHOW_NOTICE || !says; cards.notice.small.textContent = cards.notice.open || !says ? "" : motd.textContent.trim();
    }
    // CyTube's own forms that have no short version here: opened from the menu, above the list, with a way to close them
    function drawer(key, title) {
      var d = id(key); if (!d) return; if (text.value) clear(); open(true); show("next");
      if (!one(".ll-dtop", d)) d.prepend(add(el("div", "ll-dtop"), el("strong", "", title), add(button("ll-btn", "", function () { $(d).collapse("hide"); }, "Close"), ic("close"))));
      $(".plcontrol-collapse.in").not(d).collapse("hide"); $(d).collapse("show");
    }

    /* ----- the menus ----- */
    var keys = false, pop = el("div", "ll-menu"), from = null, page = "", live = [], mix = null; pop.hidden = true; pop.setAttribute("role", "menu");
    document.addEventListener("keydown", function () { keys = true; }, true); document.addEventListener("pointerdown", function (e) { keys = false; if (!pop.hidden && !pop.contains(e.target) && !(from && from.contains(e.target))) shut(); }, true); // move the focus only for people on the keyboard
    function shut() { if (pop.hidden) return; pop.hidden = true; page = ""; live = []; mix = null; if (from) from.setAttribute("aria-expanded", "false"); from = null; ground.attempt(""); }
    // what a menu shows can change while it is open: somebody else switches something, a picture doesn't load. The rows stay, only their marks change
    function sync() { ground.paint(); if (!pop.hidden) live.forEach(function (f) { f(); }); }
    function row(t, fn, o) {
      o = o || {}; var b = button("ll-row", "", fn), s = el("span", "", t), small = o.small && el("small"); b.setAttribute("role", o.role || "menuitem"); if (small) s.append(small); if (o.lead) b.append(o.lead); b.append(s); if (o.end) b.append(el("em", "", o.end));
      if (o.on) b.append(o.sw ? el("i", "ll-switch") : ic("tick")); if (o.go) b.append(ic("fwd")); if (o.off) b.disabled = true; if (o.danger) b.classList.add("ll-danger");
      function mark() { if (o.on) flip(b, o.on()); if (small) small.textContent = typeof o.small === "function" ? o.small() : o.small; } mark(); if (o.on || small) live.push(mark); return b;
    }
    function act(sel) { var f = press(sel); return function () { shut(); f(); }; }
    function account() { return id("logout") ? (id("welcome") || { textContent: "Account" }).textContent.replace(/^Welcome, /, "") : "CyTube"; }
    function menu(p, b) {
      if (b && !pop.hidden && from === b && page !== "") return shut();
      if (from && b && b !== from) from.setAttribute("aria-expanded", "false"); from = b || from; if (from) from.setAttribute("aria-expanded", "true");
      pop.textContent = ""; pop.hidden = false; page = p; live = []; mix = null; pop.setAttribute("data-page", typeof p === "function" ? "own" : p); pop.scrollTop = 0;
      function line() { pop.append(el("hr")); }
      function head(t) { pop.append(el("h3", "", t)); }
      function title(t) { pop.append(add(button("ll-row ll-back", "", function () { menu("main"); }), ic("back"), el("strong", "", t))); }
      if (typeof p === "function") p(line, head); else if (p === "main") mainMenu(line, head); else if (p === "list") { title("Up Next"); listMenu(line); } else if (p === "look") lookMenu(head); else { title(account()); siteMenu(line); }
      var f = one("button:not([disabled])", pop); if (f && keys) f.focus({ preventScroll: true });
    }
    pop.addEventListener("keydown", function (e) { if (!/^Arrow(Up|Down)$/.test(e.key) || e.target.tagName === "INPUT") return; e.preventDefault(); var all = [].slice.call(pop.querySelectorAll("button:not([disabled])")), i = all.indexOf(document.activeElement) + (e.key === "ArrowDown" ? 1 : -1); all[(i + all.length) % all.length].focus(); });
    function mainMenu(line, head) {
      var g = el("div", "ll-seg"); g.setAttribute("role", "radiogroup"); g.setAttribute("aria-label", "Wheel sound, on your screen"); head("Wheel sound, on your screen");
      [].forEach.call(wheel.box.querySelectorAll(".ll-vol [data-is]"), function (r) { var b = button("", r.textContent, function () { r.click(); sync(); }); b.setAttribute("role", "radio"); live.push(function () { flip(b, r.dataset.is === (prefs.sound ? prefs.volume : "off")); }); live[live.length - 1](); g.append(b); }); pop.append(g); line();
      add(pop, row("Who\u2019s Here", function () { shut(); show("chat"); }, { end: String(people().length) }), canSee("#emotelistbtn") ? row("Emotes\u2026", act("#emotelistbtn")) : null, row("Up Next", function () { menu("list"); }, { go: 1 }), canSee("#newpollbtn") ? row("New Poll\u2026", function () { shut(); show("next"); one("#newpollbtn").click(); fold("poll", true); }) : null); line();
      add(pop, row("Larger Text for TV", function () { panel.tv = !panel.tv; keep1(); tv(); sync(); settle(); setTimeout(toActive, 50); }, { role: "menuitemcheckbox", on: function () { return panel.tv; }, sw: 1 }), row("Reload the Video", act("#mediarefresh")), row("Hide the Panel", function () { shut(); open(false); })); line();
      if (canSee("#modflair")) pop.append(row("Show Me as a Moderator", function () { id("modflair").click(); sync(); }, { role: "menuitemcheckbox", on: function () { return id("modflair").classList.contains("label-success"); }, sw: 1 }));
      add(pop, canSee("#showchansettings") ? row("Channel Settings\u2026", act("#showchansettings")) : null, row(account(), function () { menu("site"); }, { go: 1, small: id("logout") ? "Account, options, log out" : "Log in, options" }));
    }
    function listMenu(line) {
      var isOpen = function () { return id("qlockbtn").classList.contains("btn-success"); };
      add(pop, canSee("#shuffleplaylist") ? row("Shuffle", act("#shuffleplaylist")) : null, row("Everyone Can Add", function () { id("qlockbtn").click(); }, { role: "menuitemcheckbox", on: isOpen, sw: 1, off: !can("playlistlock"), small: function () { return isOpen() ? "The list is unlocked" : "The list is locked"; } }));
      if (can("playlistadd")) pop.append(row("Add Everything to Play Once", function () { var v = !once(); chose = true; $(".add-temp").prop("checked", v); sync(); }, { role: "menuitemcheckbox", on: once, sw: 1, off: !can("addnontemp"), small: "It leaves the list after it has played" }));
      pop.append(row("Copy the Links", act("#getplaylist"), { off: !can("seeplaylist") })); line();
      add(pop, row("Channel Library\u2026", function () { shut(); drawer("searchcontrol", "Channel library"); }), canSee("#showcustomembed") ? row("Embed a Frame\u2026", function () { shut(); drawer("customembed", "Embed a frame"); }) : null, canSee("#showplaylistmanager") ? row("CyTube Playlists\u2026", function () { shut(); drawer("playlistmanager", "CyTube playlists"); }) : null);
      if (canSee("#clearplaylist")) { line(); pop.append(row("Clear Up Next\u2026", act("#clearplaylist"), { danger: 1 })); }
    }
    function lookMenu(head) {
      var okM = may("WHO_CAN_SWITCH_MODES"), okO = may("WHO_CAN_SWITCH_OVERLAYS");
      head("Mode, for the whole room");
      [""].concat(Object.keys(S.MODES)).forEach(function (k) {
        var w = el("i", "ll-swatch" + (k ? " ll-mode-" + k : "")), m = S.MODES[k]; if (k) w.style.backgroundImage = m.pictures && m.pictures.backdrop ? "url(" + JSON.stringify(m.pictures.backdrop) + ")" : "var(--art-backdrop)"; else if (ground.picture()) w.style.backgroundImage = "url(\"" + ground.picture() + "\")";
        pop.append(row(k ? m.name : "Everyday", function () { switchLook("mode", k); }, { role: "menuitemradio", on: function () { return look.mode === k; }, lead: w, off: !okM }));
      });
      if (may("WHO_CAN_SWITCH_BACKGROUND")) { head("Background, for the whole room"); grounds(); }
      head("Over the video, for the whole room");
      Object.keys(S.OVERLAYS).forEach(function (k) { pop.append(row(S.OVERLAYS[k].name, function () { if (moving.leaving() === k) moving.skip(); else switchLook("over", look.over === k ? "" : k); }, { role: "menuitemcheckbox", on: function () { return look.over === k; }, sw: 1, off: !okO, small: function () { return lost[k] ? "This picture didn't load on your screen" : stiff[k] ? "Stands still on your screen: its moving parts didn't load" : S.OVERLAYS[k].about || ""; } })); });
      head("The wheel, on your screen"); [].forEach.call(wheel.box.querySelectorAll(".ll-faces [data-is]"), function (r) { pop.append(row(r.textContent, function () { r.click(); sync(); }, { role: "menuitemradio", on: function () { return prefs.face === r.dataset.is; } })); });
      if (!okM || !okO) pop.append(el("p", "", !named() ? "Type a guest name in Chat to switch what the room shares." : !okM && !okO ? "Only moderators can switch modes and pictures." : okM ? "Only moderators can switch pictures over the video." : "Only moderators can switch modes."));
    }
    // the same dots for everybody who may switch it; the last one opens the sliders
    function grounds() {
      var g = el("div", "ll-dots"), say = el("p"); g.setAttribute("role", "group"); g.setAttribute("aria-label", "Background, for the whole room");
      function light1(c) { return ground.css(ground.step(c.map(function (v) { return Math.min(255, v * 2); }), 255, 0.06)); } // lighter than the room, or the dots could not be told apart
      Object.keys(GROUNDS).concat("own").forEach(function (k) {
        var d = el("i"), own = k === "own", b = add(button("ll-bg", "", function () { if (own) { if (mix) { mix.remove(); mix = null; ground.attempt(""); } else g.after(mix = mixer()); b.setAttribute("aria-expanded", !!mix); } else { if (mix) { mix.remove(); mix = null; } ground.attempt(""); switchLook("ground", k); } }), d, el("span", "", own ? "Custom" : GROUNDS[k].name)); b.setAttribute("role", "menuitemradio"); b.dataset.is = k;
        function mark() {
          var at = ground.now(), mineOn = own ? !has(GROUNDS, at) : at === k; flip(b, mineOn);
          if (own) { d.className = mineOn ? "" : "ll-any"; d.style.background = mineOn ? light1(ground.rgb(at)) : ""; } else if (k === "tint") d.style.backgroundImage = ground.picture() ? "url(\"" + ground.picture() + "\")" : ""; else if (GROUNDS[k].colour) d.style.background = light1(ground.rgb(GROUNDS[k].colour));
        } mark(); live.push(mark); g.append(b);
      });
      function tell() { var at = ground.now(); say.textContent = look.mode ? S.MODES[look.mode].name + " brings its own colours. This is back when it ends." : at === "tint" && !ground.picture() && one("#queue > .queue_active") ? "This video has no preview picture, so Tint is showing Slate." : ""; say.hidden = !say.textContent; }
      tell(); live.push(tell); add(pop, g, say);
    }
    // A colour of the room's own. The sliders only reach colours the words can be read on; a code typed in is darkened until it is one
    function mixer() {
      var box = el("div", "ll-mix"), at = { h: 330, s: 60, l: 100 }, S1 = {}, codeF = el("input", "form-control"), say = el("p"), go = button("ll-pill ll-main", "Use for the room", function () { var k = ground.trying(); if (k) switchLook("ground", k); });
      function pure(h, s) { return [0, 8, 4].map(function (n) { var k = (n + h / 30) % 12; return 255 * (0.5 - s / 200 * Math.max(-1, Math.min(k - 3, 9 - k, 1))); }); }
      function mixed() { return ground.hex(ground.dim(pure(at.h, at.s)).map(function (v) { return Math.floor(v * at.l / 100); })); }
      function read(k) { // the sliders, from a colour
        var c = ground.rgb(k), hi = Math.max.apply(null, c), lo = Math.min.apply(null, c), d = hi - lo; if (d) at.h = Math.round(60 * (hi === c[0] ? (c[1] - c[2]) / d + 6 : hi === c[1] ? (c[2] - c[0]) / d + 2 : (c[0] - c[1]) / d + 4)) % 360;
        at.s = hi + lo ? Math.round(100 * d / (hi + lo)) : 0; at.l = Math.max(20, Math.min(100, Math.round(100 * hi / Math.max.apply(null, ground.dim(pure(at.h, at.s))))));
      }
      function draw(k, typed1) { ground.attempt(k); if (!typed1) codeF.value = k; for (var n in S1) S1[n].value = at[n]; box.style.setProperty("--vivid", ground.css(pure(at.h, Math.max(at.s, 45)))); go.disabled = k === ground.now(); }
      [["h", "Colour", 0, 359], ["s", "Strength", 0, 100], ["l", "Light", 20, 100]].forEach(function (x) { var r = S1[x[0]] = el("input", "ll-" + x[0]); r.type = "range"; r.min = x[2]; r.max = x[3]; r.addEventListener("input", function () { at[x[0]] = +r.value; say.textContent = ""; draw(mixed()); }); box.append(add(el("label"), el("span", "", x[1]), r)); });
      codeF.type = "text"; codeF.maxLength = 7; codeF.spellcheck = false; codeF.setAttribute("aria-label", "Colour code, such as #402030");
      codeF.addEventListener("input", function () { var t = codeF.value.trim(), k = /^#/.test(t) ? ground.key(t) : ""; if (!k) return; read(k); say.textContent = /^#.{6}$/.test(t) && k !== low(t) ? "Darkened to " + k + ", so the words stay readable." : ""; draw(k, true); });
      codeF.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); if (!go.disabled) go.click(); } });
      add(box, add(el("div", "ll-code"), codeF, go), say); live.push(function () { if (mix === box) go.disabled = !ground.trying() || ground.trying() === ground.now(); });
      var now1 = ground.code(ground.now()); if (now1) read(now1); draw(now1 || mixed()); return box;
    }
    function siteMenu(line) {
      if (id("logout")) { pop.append(row("Log Out", act("#logout"))); line(); }
      var plain1 = [], groups = [];
      [].forEach.call(document.querySelectorAll("#nav-collapsible .navbar-nav > li"), function (li) {
        var a = one("a", li), subs = li.querySelectorAll(".dropdown-menu a"); if (!a || li.style.display === "none" || a.style.display === "none" || a.id === "showchansettings") return;
        if (!subs.length) return plain1.push(row(a.textContent.trim(), act(a)));
        groups.push(el("h3", "", a.textContent.trim())); [].forEach.call(subs, function (s) { if (id("logout") && /log out/i.test(s.textContent)) return; groups.push(row(s.textContent.trim(), act(s), { danger: /delete/i.test(s.textContent) })); });
      });
      plain1.concat(groups).forEach(function (n) { pop.append(n); });
      var credit = one("#footer .credit"); if (credit) { line(); pop.append(credit.cloneNode(true)); }
    }
    var toastB = el("div", "ll-toast"), toastT; toastB.setAttribute("role", "status");
    function toast(t) { clearTimeout(toastT); toastB.textContent = t; toastB.classList.add("ll-up"); toastT = setTimeout(function () { toastB.classList.remove("ll-up"); }, 7000); }

    /* ----- the line that puts the panel away and brings it back ----- */
    var handle = button("ll-handle", "", function () { open(!panel.open); }, "Hide the panel"), asleep; handle.append(el("i"));
    function open(on) {
      var t = on ? "Hide the panel" : "Bring the panel back";
      shut(); panel.open = on; keep1(); side.classList.toggle("ll-in", on && body.classList.contains("ll-ready")); place(function () { body.classList.toggle("ll-no-side", !on); }); handle.title = t; handle.setAttribute("aria-label", t); handle.setAttribute("aria-expanded", on);
      if (on) { if (extra[panel.tab]) extra[panel.tab].shown(); toActive(); if (panel.tab === "chat") tabs.chat.classList.remove("ll-dot"); } settle(); wake();
    }
    // with the panel away, Wheel and Skip fade after 4 s without a move; the line stays
    function wake() { body.classList.remove("ll-rest"); clearTimeout(asleep); asleep = setTimeout(function () { if (!panel.open && !one(":focus-visible", mini)) body.classList.add("ll-rest"); }, 4000); }
    ["pointermove", "pointerdown", "keydown"].forEach(function (n) { document.addEventListener(n, wake, { passive: true }); });
    document.addEventListener("keydown", function (e) { if (e.key !== "Escape" || e.defaultPrevented || wheel.isOpen() || one(".modal.in") || !body.classList.contains("ll")) return; if (!pop.hidden) { var f = from; shut(); if (f) f.focus(); } else if (panel.open && text.value) clear(); else if (!panel.open && !body.classList.contains("ll-full")) open(true); });
    function tv() { root.classList.toggle("ll-tv", panel.tv); }

    /* ----- saved lists ----- */
    var extra = {}, feed = el("div", "ll-feed"); feed.hidden = true;
    function place1(key, name, icon, o) { // one more tab: o.box is what it shows, o.title and o.sub the words above it, o.shown() runs when it comes up
      extra[key] = o; o.box.classList.add("ll-extra"); o.box.setAttribute("data-of", key); side.insertBefore(o.box, feed.parentNode === side ? feed : null);
      var b = tabs[key] = button("ll-tab", "", function () { show(key); }); b.setAttribute("role", "tab"); add(b, ic(icon), el("span", "", name)); tabBar.insertBefore(b, tabs.chat);
    }
    function grow(box, all, draw) { // long lists are drawn a piece at a time, as you scroll
      var n = 0; function more() { if (n >= all.length || !box.isConnected) return; var f = document.createDocumentFragment(); all.slice(n, n + 60).forEach(function (x) { f.append(draw(x)); }); n += 60; box.append(f); }
      more(); return function (at) { if (n < all.length && at.scrollTop + at.clientHeight > at.scrollHeight - 900) more(); };
    }
    var saved = (function () {
      var box = el("section", "ll-lists"), openL = "", inside = "", said1 = null, further = null, rows = [], where1 = "end", some = 3, words = "", dirty = true, last1 = "";
      function n1(x) { return x.toLocaleString("en"); }
      function videos(n) { return n1(n) + (n === 1 ? " video" : " videos"); }
      function length(all, brief) { var t = lists.sum(all); return !t.secs ? "" : (t.miss && !brief ? "at least " : "") + (brief && t.secs >= 36000 ? n1(Math.floor(t.secs / 3600)) + "h" : long(t.secs)) + (t.miss && brief ? "+" : ""); } // some titles, and so their lengths, may not be known yet
      function name1(m) { return lists.title(m) || m.url.replace(/^https?:\/\/(www\.)?/, ""); }
      function field(label, o) { var f = el("label", "ll-field"), i = el("input", "form-control"); i.type = "text"; i.autocomplete = "off"; i.spellcheck = false; o = o || {}; if (o.hide) i.classList.add("ll-dots1"); if (o.is) i.value = o.is; if (o.max) i.maxLength = o.max; if (o.hint) i.placeholder = o.hint; f.box = i; return add(f, el("span", "", label), i); }
      // a question or a small form, at the top of the tab, until it is answered
      function card1(head, text, o) {
        var c = el("form", "ll-ask"), say = el("p", "ll-bad"), go = o.go && el("button", "ll-pill ll-main" + (o.danger ? " ll-risk" : ""), o.go); if (go) go.type = "submit"; say.setAttribute("role", "alert");
        add(c, el("strong", "", head), text ? el("p", "", text) : null); (o.fields || []).forEach(function (f) { c.append(f); }); add(c, say, add(el("div", "ll-where"), go, button("ll-pill", o.no || "Cancel", function () { close1(); })));
        c.addEventListener("submit", function (e) { e.preventDefault(); if (go.disabled) return; say.textContent = ""; var p = o.run(function (t) { say.textContent = t; }); if (!p || !p.then) return close1(); go.disabled = true; go.textContent = "One moment\u2026"; p.then(function (r) { if (said1 !== c) return; if (typeof r === "string") { go.disabled = false; go.textContent = o.go; say.textContent = r; } else if (r !== c) close1(); }); });
        close1(true); said1 = c; box.prepend(c); box.scrollTop = 0; var f = c.querySelector("input") || (o.danger ? c.querySelector("button[type=button]") : go); if (f) f.focus({ preventScroll: true }); return c;
      }
      function close1(keep) { if (said1) said1.remove(); said1 = null; if (dirty && !keep) draw(); }
      // a change that goes to the database: words for what can go wrong, and the key when it asks for one
      function change(run, after1) {
        return run().then(function (r) { return after1(r); }, function (e) {
          if (e.why !== "key") return e.message + " Nothing was changed.";
          var k = field("Key", { hide: true }); return card1("The database asks for its key", "It is kept in this browser, next to the address.", { go: "Go on", fields: [k], run: function () { if (!k.box.value.trim()) return Promise.resolve("Type or paste the key first."); lists.key(k.box.value); return change(run, after1); } });
        });
      }
      function mine1() { // what is in Up Next, as links somebody can play again later
        var urls = [], had = {}, no = 0; [].forEach.call(id("queue").children, function (li) { var m = $(li).data("media"), u = "", k; if (!m) return; try { u = formatURL(m); k = lists.item(u); } catch (e) { k = null; } if (!k || k.type !== m.type) no++; else if (!had[k.key]) { had[k.key] = 1; urls.push(u); } }); return { urls: urls, no: no };
      }
      function left(no) { return no ? " " + videos(no) + " can\u2019t be saved, because " + (no === 1 ? "it has" : "they have") + " no link." : ""; }
      function put(name, was, text) { // save under this name; asks before it replaces anything
        var q = mine1(); if (!q.urls.length) return Promise.resolve("There is nothing in Up Next to save.");
        return change(function () { return lists.save(name, q.urls, was || ""); }, function (r) {
          if (!r) { toast("Saved \u201C" + name + "\u201D, " + videos(q.urls.length)); openL = name; dirty = true; return; }
          return card1("Replace \u201C" + name + "\u201D?", (r.changed ? "Somebody changed it a moment ago. " : "") + "It has " + videos(r.there) + ". They go, and the " + n1(q.urls.length) + " from Up Next take their place.", { go: "Replace", danger: 1, run: function () { return put(name, r.sig); } });
        });
      }
      function saveAs() {
        var q = mine1(), f = field("Name", { max: 80, hint: "Friday, 2 January" }); if (!q.urls.length) return toast("There is nothing in Up Next to save.");
        card1("Save Up Next as a list", videos(q.urls.length) + "." + left(q.no), { go: "Save", fields: [f], run: function () { var n = f.box.value.trim(); return !n || n === "__proto__" ? Promise.resolve("Give it a name.") : put(n); } });
      }
      function rename() {
        var a = openL, f = field("Name", { max: 80, is: a }); card1("Rename this list", "", { go: "Rename", fields: [f], run: function () {
          var n = f.box.value.trim(); if (!n || n === "__proto__") return Promise.resolve("Give it a name."); if (n === a) return Promise.resolve();
          return change(function () { return lists.rename(a, n); }, function (r) { if (r) return r.taken ? "There is already a list called \u201C" + n + "\u201D." : "Somebody removed or renamed this list a moment ago."; if (openL === a) openL = n; dirty = true; });
        } });
      }
      function removing(name, r) {
        var was = r ? r.sig : lists.sig(name), n = r ? r.there : lists.items(name).length;
        return card1("Delete \u201C" + name + "\u201D?", (r ? "Somebody changed it a moment ago. " : "") + "The list of " + videos(n) + " goes for good, for everybody who uses this database.", { go: "Delete", danger: 1, run: function () { return change(function () { return lists.remove(name, was); }, function (x) { if (x) return removing(name, x); toast("Deleted \u201C" + name + "\u201D"); if (openL === name) openL = ""; dirty = true; }); } });
      }
      function leave() { var t = lists.is().theirs; card1("Disconnect your lists?", "The address is forgotten here. The lists themselves stay in the database." + (t ? " The saved-playlists userscript keeps its own copy of the address." : ""), { go: "Disconnect", run: function () { openL = ""; lists.forget(); } }); }

      /* adding from a list */
      function mix1(all) { all = all.slice(); for (var i = all.length; i > 1;) { var k = Math.floor(Math.random() * i--), t = all[i]; all[i] = all[k]; all[k] = t; } return all; }
      function put1(name, all, next) {
        if (!lists.allowed(next)) return toast("You may not add videos here right now.");
        var one1 = all.length === 1, j = lists.add(name, all, { next: next, temp: once() }); j.one = one1 && name1(all[0]); if (!j.total && !lists.progress()) result(j);
      }
      function result(j) { // in one line: what went in, and what didn't and why
        if (j.quiet) return; var t = [];
        if (j.one) return toast(j.done ? "Added " + j.one : j.had ? "Already in Up Next" : j.lost.length ? "Couldn\u2019t add it: " + j.lost[0][1] : j.why);
        t.push(j.why || "", j.done ? "Added " + videos(j.done) + " from " + j.name + "." : j.why ? "" : j.had && !j.lost.length ? "All of them are in Up Next already." : "Nothing was added.");
        if (j.done && j.had) t.push(n1(j.had) + (j.had === 1 ? " was" : " were") + " there already."); if (j.more) t.push("That is the most Play Next takes at once.");
        if (j.lost.length) t.push(n1(j.lost.length) + " couldn\u2019t be added" + (j.lost.length > 1 ? ", the first because: " : ": ") + j.lost[0][1].replace(/\.$/, "") + "."); toast(t.filter(Boolean).join(" "));
      }

      /* what the tab shows */
      function entry(m, from) {
        var r = el("div", "ll-item"), t = el("strong"), p = el("p"), art = el("span", "ll-art"), known = "";
        function fill() { // again when a title comes in, or when it goes into the list
          var now1 = lists.title(m); if (!m.key) { t.textContent = name1(m); p.textContent = "CyTube can\u2019t play this link"; return; }
          if (!t.textContent || now1 !== known) { known = now1; t.textContent = t.title = name1(m); if (art.parentNode) { var a = picture({ type: m.type, id: m.id, title: known || m.id }); art.replaceWith(a); art = a; } }
          p.textContent = [lists.secs(m) ? long(lists.secs(m)) : known ? "" : "Title not known yet", FROM1[m.type], from, has(here, m.key) ? "In Up Next" : ""].filter(Boolean).join(" \u00B7 ");
        }
        add(r, art, add(el("div"), t, p)); fill(); rows.push(fill);
        if (m.key && lists.allowed()) { var g = el("span", "ll-pair"); [[true, "next", "Play next"], [false, "plus", "Add to end"]].forEach(function (x) { if (lists.allowed(x[0])) g.append(add(button("ll-btn", "", function () { put1(from || openL, [m], x[0]); }, x[2] + ": " + name1(m)), ic(x[1]))); }); r.append(g); }
        return r;
      }
      var here = {};
      function finder(hint1) {
        var f = el("form", "ll-add"), i = el("input"), x = button("ll-wipe", "", function () { i.value = words = ""; body1(); i.focus(); }, "Clear"), t; i.type = "text"; i.placeholder = hint1; i.setAttribute("aria-label", hint1); i.autocomplete = "off"; i.spellcheck = false; i.value = words; x.append(ic("close")); x.hidden = !words;
        i.addEventListener("input", function () { words = i.value; x.hidden = !words; clearTimeout(t); t = setTimeout(body1, 120); }); f.addEventListener("submit", function (e) { e.preventDefault(); });
        i.addEventListener("keydown", function (e) { if (e.key === "Escape" && words) { e.preventDefault(); e.stopPropagation(); x.click(); } }); return add(f, ic("find"), i, x);
      }
      function fits(t) { var w = low(words).split(/\s+/).filter(Boolean); t = low(t); return w.every(function (x) { return t.indexOf(x) >= 0; }); }
      var part = null;
      function body1() { // the rows under the search field
        if (!part) return; part.textContent = ""; rows = []; further = null; here = lists.queued(); var w = words.trim();
        if (openL) {
          var all = lists.items(openL).filter(function (m) { return !w || fits(name1(m)); }); if (!all.length) return void part.append(el("p", "ll-hint", w ? "Nothing in this list for \u201C" + w + "\u201D." : "This list is empty."));
          further = grow(part, all, function (m) { return entry(m, ""); }); return;
        }
        lists.names().filter(function (n) { return !w || fits(n); }).forEach(function (n) {
          var all = lists.items(n), a = el("span", "ll-stack"), l = length(all, true), b = button("ll-name", "", function () { openL = n; words = ""; draw(); box.scrollTop = 0; });
          all.filter(function (m) { return ground.preview(m); }).slice(0, 3).forEach(function (m) { a.append(picture({ type: m.type, id: m.id, title: m.id })); }); if (!a.firstChild) a.append(el("span", "ll-art"));
          var r = add(el("div", "ll-saved"), a, add(b, el("strong", "", n), el("small", "", videos(all.length) + (l ? " \u00B7 " + l : "")))), nx = lists.allowed(true); if (lists.allowed() && all.length) r.append(button("ll-pill", "3 random", function () { put1(n, mix1(all.filter(function (m) { return !has(lists.queued(), m.key); })).slice(0, 3), nx); }, "Add 3 random ones from " + n + (nx ? " to play next" : " to the end")));
          part.append(r);
        });
        if (w) { // and the videos in all of them
          var hits = [], got = {}; lists.names().forEach(function (n) { lists.items(n).forEach(function (m) { if (m.key && !got[m.key] && lists.title(m) && fits(lists.title(m))) { got[m.key] = 1; hits.push([m, n]); } }); });
          if (hits.length) further = grow(part, hits, function (x) { return entry(x[0], x[1]); }); else if (!part.firstChild) part.append(el("p", "ll-hint", "Nothing in your lists for \u201C" + w + "\u201D."));
        } else if (!part.firstChild) part.append(el("p", "ll-hint", "No lists yet. Save Up Next as the first one."));
      }
      function connectForm() {
        var a = field("Address", { hide: true, hint: "https://script.google.com/macros/\u2026" }), d = field("Database id", { hide: true }), k = field("Key, if it has one", { hide: true }), f = el("form", "ll-join"), say = el("p", "ll-bad"), go = el("button", "ll-pill ll-main", "Connect"); go.type = "submit"; say.setAttribute("role", "alert");
        add(f, el("strong", "", "Connect your lists"), el("p", "", "Paste the address of your saved-playlists database, once. It stays in this browser and is used for nothing but reaching that database. Nobody else in the room sees it."), a, d, k, say, go);
        f.addEventListener("submit", function (e) { e.preventDefault(); say.textContent = lists.connect(a.box.value, d.box.value, k.box.value); });
        f.sync1 = function () { var s = lists.is(); go.disabled = s.busy === "read"; go.textContent = go.disabled ? "Connecting\u2026" : "Connect"; if (s.bad) say.textContent = s.bad; }; f.sync1(); return f;
      }
      function draw() {
        if (panel.tab !== "lists" || !panel.open) { dirty = true; return; } if (said1) { dirty = true; return; } // never under somebody's hands
        var s = lists.is(), old = one(".ll-join", box), now1 = !s.ready && (!s.connected || s.trying) ? "join" : !s.ready ? s.bad ? "bad" : "wait" : openL; dirty = false; heading();
        if (now1 === "join" && old) return old.sync1();
        var y = now1 === last1 ? box.scrollTop : 0; last1 = now1; box.textContent = ""; part = null; rows = []; further = null;
        if (now1 === "join") return void box.append(connectForm());
        if (!s.ready) return void add(box, el("p", "ll-hint", s.bad || "Getting your lists\u2026"), s.bad ? add(el("div", "ll-where ll-pad"), button("ll-pill ll-main", "Try again", function () { lists.pull().catch(function () {}); }), button("ll-pill", "Disconnect\u2026", leave)) : null);
        if (openL && lists.names().indexOf(openL) < 0) openL = "";
        var name = openL, all = name ? lists.items(name) : [], top = el("div", "ll-ltop"), more = button("ll-btn", "", function () { menu(name ? listPage : allPage, more); }, name ? "Rename, replace or delete this list" : "More about your lists"); more.append(ic("more")); more.setAttribute("aria-haspopup", "menu");
        if (name) add(top, add(button("ll-up1", "", function () { openL = ""; words = ""; draw(); }), ic("back"), el("span", "", "All lists")), more); else add(top, finder("Search your lists"), more); box.append(top);
        if (s.bad) box.append(el("p", "ll-hint", "These are from earlier. " + s.bad));
        if (name) { if (lists.allowed()) box.append(adding(name, all)); else box.append(el("p", "ll-hint", "You can look, but only people allowed to add videos can use these here.")); box.append(finder("Search in this list")); }
        part = el("div", "ll-part"); box.append(part); body1(); box.scrollTop = y;
        if (!name) add(box, add(el("div", "ll-where ll-pad"), button("ll-pill", "Save Up Next as a list\u2026", saveAs)));
      }
      function adding(name, all) {
        var c = el("div", "ll-put"), g = el("div", "ll-seg"), n = el("input", "form-control"), nx = lists.allowed(true), full = button("ll-pill ll-main", "", function () { put1(name, all, where1 === "next"); }), sh = button("ll-pill", "Shuffled", function () { put1(name, mix1(all), where1 === "next"); }), rnd = button("ll-pill", "Random", function () { some = Math.max(1, Math.min(500, parseInt(n.value, 10) || 1)); n.value = some; var free = lists.queued(); put1(name, mix1(all.filter(function (m) { return !has(free, m.key); })).slice(0, some), where1 === "next"); });
        if (!nx) where1 = "end"; g.setAttribute("role", "radiogroup"); g.setAttribute("aria-label", "Where they go"); n.type = "number"; n.min = 1; n.max = 500; n.value = some; n.setAttribute("aria-label", "How many random ones"); n.addEventListener("change", function () { some = Math.max(1, Math.min(500, parseInt(n.value, 10) || 1)); });
        function mark() { [].forEach.call(g.children, function (b) { flip(b, b.dataset.is === where1); }); var cutoff = where1 === "next" && all.length > lists.most; full.textContent = (cutoff ? "First " : "All ") + n1(cutoff ? lists.most : all.length); full.disabled = sh.disabled = rnd.disabled = !all.length; }
        [["end", "Add to end"], ["next", "Play next"]].forEach(function (x) { if (x[0] === "next" && !nx) return; var b = button("", x[1], function () { where1 = x[0]; mark(); }); b.setAttribute("role", "radio"); b.dataset.is = x[0]; g.append(b); });
        add(c, nx ? g : null, add(el("div", "ll-where"), full, sh, add(el("span", "ll-some"), n, rnd))); mark(); return c;
      }
      function allPage(line) { pop.append(row("Save Up Next as a List\u2026", function () { shut(); saveAs(); })); pop.append(row("Read the Lists Again", function () { shut(); lists.pull().catch(function () {}); })); line(); pop.append(row("Disconnect\u2026", function () { shut(); leave(); })); }
      function listPage(line) {
        var name = openL; add(pop, row("Rename\u2026", function () { shut(); rename(); }), row("Replace with Up Next\u2026", function () { shut(); var was = lists.sig(name), q = mine1(); if (!q.urls.length) return toast("There is nothing in Up Next to save."); card1("Replace \u201C" + name + "\u201D?", "It has " + videos(lists.items(name).length) + ". They go, and the " + n1(q.urls.length) + " from Up Next take their place." + left(q.no), { go: "Replace", danger: 1, run: function () { return put(name, was); } }); }));
        line(); pop.append(row("Delete\u2026", function () { shut(); removing(name); }, { danger: 1 }));
      }
      box.addEventListener("scroll", function () { if (further) further(box); }, { passive: true });
      function marks() { if (panel.tab !== "lists" || !rows.length) return; here = lists.queued(); rows.forEach(function (f) { f(); }); }
      var soon; lists.on(function (what) {
        if (what === "job") return strip(); if (what && what.lost) return result(what);
        if (what === "doc" && lists.is().ready && panel.tab === "lists") lists.library(); if (what === "busy") return;
        clearTimeout(soon); soon = setTimeout(draw, what === "titles" ? 50 : 0);
      });
      // while videos go in, one line says so on every tab, with a way to stop
      var feedT = el("span"), feedB = el("i"), feedX = button("ll-pill", "Stop", function () { lists.cancel(); }); add(feed, feedB, feedT, feedX); feed.setAttribute("role", "status");
      function strip() { var p = lists.progress(); feed.hidden = !p || p.quiet || p.of < 2; if (feed.hidden) return; feedT.textContent = p.off ? "Waiting for CyTube to come back\u2026" : "Adding " + p.name + ": " + n1(p.at) + " of " + n1(p.of) + (p.secs > 5 ? " \u00B7 " + long(p.secs < 60 ? Math.ceil(p.secs / 5) * 5 : p.secs) + " left" : ""); feedB.style.width = 100 * p.at / p.of + "%"; }
      return { box: box, marks: marks, title: function () { return openL || "Saved Lists"; }, sub: function () { var s = lists.is(); if (!s.ready) return ""; if (openL) { var all = lists.items(openL), l = length(all); return videos(all.length) + (l ? " \u00B7 " + l : ""); } return count(lists.names().length, "list"); },
        shown: function () { lists.fresh(); if (lists.is().ready) lists.library(); draw(); } };
    })();

    /* ----- put together ----- */
    side.append(add(el("header", "ll-title"), add(el("div"), h2, sub), lookB, fullB, moreB), add(two, wheelB, skipB), form, find, card("poll", "Poll", true), card("list"), card("notice", "Notice", true), card("chat"), feed, tabBar); if (S.LISTS) place1("lists", "Lists", "lists", saved);
    deck.append(add(el("div", "ll-now"), who)); fold("poll", false); fold("notice", false);
    // CyTube's own pieces, moved into place. Safe to run again after CyTube's layout code has shuffled them.
    function arrange() {
      var wrap = id("wrap"), page1 = id("mainpage"), video = id("videowrap"); if (!wrap || !page1) return;
      [ground.cap, ground.sheet, stage, deck, side, handle, mini, wheel.box, pop, toastB].forEach(function (n) { if (n.parentNode !== wrap) wrap.append(n); });
      if (video && (deck.contains(video) || side.contains(video))) (id("main") || page1.firstElementChild).append(video);
      function put(node, into, first) { node = id(node); if (node && node.parentNode !== into) { if (first) into.prepend(node); else into.append(node); } }
      put("announcements", side); if (id("announcements")) side.insertBefore(id("announcements"), form);
      // CyTube's HD layout puts its own buttons above the list, in a box it makes for them. They work from the menu here
      ["plcontrol", "videocontrols"].forEach(function (n) { var b = id(n), into = id("rightpane-inner"); if (!b || !into || !into.contains(b)) return; while (b.parentNode !== into) b = b.parentNode; b.classList.add("ll-out"); });
      put("motdwrap", cards.notice.body); put("pollwrap", cards.poll.body); put("playlistmanagerwrap", cards.list.body); put("rightpane", cards.list.body); put("chatwrap", cards.chat.body);
      put("currenttitle", deck.querySelector(".ll-now"), true); put("drinkbar", deck);
      var box = id("queue") && id("queue").parentNode; if (box && box.id !== "rightpane-inner") box.classList.add("ll-queuebox");
      var v = one("#videowrap .embed-responsive"); if (v && over.parentNode !== v) v.append(over);
      stage.firstChild.textContent = video ? "" : "The video is switched off. Reload the page to bring it back.";
      if (id("rightpane-inner")) id("rightpane-inner").style.marginTop = "";
      // CyTube folds these two away itself; here the notice folds as a card, and the names always show in Chat
      if (id("motd") && id("motd").style.display === "none") $("#togglemotd").trigger("click"); if (id("userlist") && id("userlist").style.display === "none") $("#userlisttoggle").trigger("click");
    }
    function begin() {
      fresh = [].slice.call(id("queue") ? id("queue").children : []); arrange(); tv(); open(panel.open); typed(); mirror(); show(panel.tab);
      function watch(n, fn, o) { if (n) new MutationObserver(fn).observe(n, o); }
      watch(id("queue"), later, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });
      watch(id("voteskip"), mirror, { childList: true, characterData: true, subtree: true, attributes: true });
      watch(id("qlockbtn"), sync, { attributes: true, attributeFilter: ["class"] });
      watch(id("pollwrap"), heading, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });
      watch(id("queuefail"), function (r) { r.forEach(function (x) { [].forEach.call(x.addedNodes, function (n) { var a = n.nodeType === 1 && (n.matches(".alert") ? n : one(".alert", n)); if (a) { var c = $(a).clone(); c.find("button, strong, .label").remove(); c.find("a").before(" "); toast(c.text().replace(/\s+/g, " ").trim()); $(n).remove(); } }); }); }, { childList: true, subtree: true }); // "couldn't add that". Taken away, or CyTube would only count the next one
    }
    return { kit: { add: add, ic: ic, row: row, toast: toast, long: long, picture: picture, tab: place1, tabs: tabs, heading: heading, el: el, button: button, flip: flip }, begin: begin, arrange: arrange, tidy: tidy, sync: sync, mirror: mirror, unread: unread, open: open, show: show, menu: function (p) { shut(); menu(p || "main", p === "look" ? lookB : moreB); }, shut: shut, again: function () { if (!pop.hidden && !mix && page) { var p = page, y = pop.scrollTop; menu(p); pop.scrollTop = y; } }, tv: function (on) { panel.tv = !!on; keep1(); tv(); settle(); } };
  })();

  /* ===== joining CyTube's page ===== */
  function after(name, fn) { var was = Callbacks[name]; Callbacks[name] = function (d) { was.apply(this, arguments); fn(d); }; }
  // read each chat line before CyTube draws it
  var draw = Callbacks.chatMsg, seenLines = {}, seenOrder = [];
  Callbacks.chatMsg = function (d) {
    var meta = d.meta || {}, text = plain(d.msg), mine = same(d.username, CLIENT.name), ignored = window.IGNORED && IGNORED.indexOf(d.username) >= 0;
    if (mine) { if (d.time > joinedAt) spent(1); heard(d.username, text); }
    var m = !meta.shadow && !meta.action && d.username !== "[server]" && parse(text);
    if (!m || ignored && m.kind === "odd") { if (d.time > joinedAt) telling(d.time); newest = Math.max(newest, d.time || 0); draw(d); if (d.time > joinedAt && !mine && !meta.shadow && !ignored && d.username !== "[server]") frame.unread(); return; }
    var key = d.time + "|" + d.username + "|" + text; // CyTube repeats recent lines after a dropped connection
    if (seenLines[key]) return;
    seenLines[key] = 1; seenOrder.push(key); if (seenOrder.length > 200) delete seenLines[seenOrder.shift()];
    if (d.time <= joinedAt) return; // already read when this script started
    telling(d.time); newest = Math.max(newest, d.time);
    if (m.kind !== "odd" && m.kind !== "won") known[low(d.username)] = 1;
    var verdict = follow(d.username, meta.modflair, text, d.time);
    if (verdict === "fake" || verdict === "old") {
      var buf = id("messagebuffer"), end = buf.lastElementChild; draw(d); // CyTube draws nothing for people you ignore
      if (buf.lastElementChild !== end) tagFake(buf.lastElementChild, verdict === "old" ? "spun before you got here, not checked" : ""); }
    else if (window.LASTCHAT) LASTCHAT.time = Math.max(LASTCHAT.time, d.time);
    if (m.kind === "won" && waiting && waiting.won) { clearTimeout(waiting.timer); waiting = null; pump(); }
  };
  // private messages between copies of this script stay out of sight
  var pm = Callbacks.pm;
  Callbacks.pm = function (d) {
    var text = plain(d.msg);
    if (text.indexOf(SECRET) !== 0) return pm(d);
    if (d.time) { telling(d.time); newest = Math.max(newest, d.time); }
    if (same(d.username, CLIENT.name)) receipt(text); else answerPart(d.username, text);
  };
  after("setUserMeta", function (d) { flipped(d.name, d.meta && d.meta.afk); });
  after("addUser", function (d) { away[low(d.name)] = { at: 0, was: !!(d.meta && d.meta.afk) }; });
  after("userLeave", function (d) { var k = low(d.name); delete known[k]; delete answered[k]; delete before[k]; delete turned[k]; dropJobs(d.name); });
  after("userlist", function (l) { away = bare(); l.forEach(function (u) { away[low(u.name)] = { at: 0, was: !!(u.meta && u.meta.afk) }; }); });
  after("disconnect", function () { if (waiting) clearTimeout(waiting.timer); waiting = null; dropJobs(); });
  after("connect", function () { inStep = whole = vouched = false; since = 0; arrived = Date.now(); before = bare(); misses = 0; if (asking) clearTimeout(asking.timer); asking = null; askedAt = -1e9; setTimeout(function () { ask(); }, 2500); });
  after("login", function (d) { if (d.success) setTimeout(function () { ask(); wheel.refresh(); frame.again(); }, 400); });
  after("cooldown", function (ms) { if (waiting) { clearTimeout(waiting.timer); var w = waiting; w.timer = setTimeout(function () { if (waiting === w) send(); }, (+ms || 1000) + 300); } });
  after("noflood", function (d) { if (waiting && d.action === "chat") giveUp("You're muted on this channel, so the wheel can't hear you."); });
  after("clearchat", function () { current = null; });
  ["userlist", "addUser", "userLeave", "rank", "setUserRank", "setPermissions", "playlist", "queue", "delete", "moveVideo", "setCurrent"].forEach(function (k) { after(k, function () { soon(); }); });
  var soonTimer; function soon() { listed = null; clearTimeout(soonTimer); soonTimer = setTimeout(function () { heads(); frame.mirror(); if (wheel.isOpen() && !(spin && !spin.done)) wheel.refresh(); }, 120); }
  ["rank", "setPermissions", "channelOpts"].forEach(function (k) { after(k, function () { soon(); frame.again(); }); });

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

  if (id("chatwrap")) id("chatwrap").addEventListener("click", function (e) { // the user menu would be cut off by the list, so float it
    if (!e.target.closest || !e.target.closest(".userlist_item")) return;
    var item = e.target.closest(".userlist_item");
    setTimeout(function () { var m = item.querySelector(".user-dropdown"); if (!m || m.style.display === "none") return; var r = item.getBoundingClientRect(); m.style.position = "fixed"; m.style.top = Math.max(8, Math.min(r.bottom + 4, window.innerHeight - m.offsetHeight - 8)) + "px"; m.style.left = Math.max(8, Math.min(r.left, window.innerWidth - m.offsetWidth - 12)) + "px"; }, 0);
  }, true);
  $("#queue").on("mouseover focusin", ".btn", function () { if (!this.title) this.title = this.textContent.trim(); });

  // Full screen: the whole page goes full screen with only the video showing, so overlays and spins still appear. The panel is as it was afterwards
  $("#fullscreenbtn").off("click").on("click", function () {
    var fn = root.requestFullscreen || root.webkitRequestFullscreen || root.mozRequestFullScreen;
    if (!fn) return frame.open(false); // a phone that has none
    try { var p = fn.call(root); if (p && p.catch) p.catch(function () {}); } catch (e) { /* the window view still works */ }
  });
  ["fullscreenchange", "webkitfullscreenchange"].forEach(function (ev) { document.addEventListener(ev, function () { frame.shut(); still(); body.classList.toggle("ll-full", (document.fullscreenElement || document.webkitFullscreenElement) === root); settle(); }); });

  // CyTube's layout choices move the page's pieces about; put them back afterwards
  if (window.applyOpts) { var applyOpts0 = window.applyOpts; window.applyOpts = function () { applyOpts0.apply(this, arguments); frame.arrange(); heads(); settle(); }; }
  if (window.removeVideo) { var removeVideo0 = window.removeVideo; window.removeVideo = function (e) { removeVideo0(e); frame.arrange(); settle(); }; }
  if (window.chatOnly) {
    var chatOnly0 = window.chatOnly;
    window.chatOnly = function () {
      wheel.close(); frame.shut(); ["ll", "ll-no-side", "ll-full", "ll-rest"].forEach(function (c) { body.classList.remove(c); });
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
    var buf = id("messagebuffer"), rows = [].slice.call(buf.children), prev = {}, flairs = { userlist_op: 2, userlist_owner: 3, userlist_siteadmin: 255 }, tail = null, lastSpin = null;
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
      if (!m) { buf.append(r); return; }
      if (m.kind === "no") { known[low(x.who)] = 1; note(x.who, { kind: "text", text: " says " + m.who + "'s spin didn't count" }); return; }
      if (m.kind === "odd" || rankOf(x.who, x.rank) < need(RULE[m.kind])) { buf.append(r); if (m.kind === "odd") tagFake(r); else whole = false; return; }
      if (m.kind !== "won") known[low(x.who)] = 1;
      if (m.kind === "mode" || m.kind === "over" || m.kind === "ground") { exact = x === final; setLook(m.kind, m.key, joinedAt || 1); exact = false; note(x.who, m); return; }
      if (m.kind === "add" || m.kind === "take" || m.kind === "clear") { change(m, x.who, 0); note(x.who, m); return; }
      if (m.kind === "spin") {
        // two spins close together: only the first counted, and here there is no telling which one that was
        var close = lastSpin !== null && apart(lastSpin, x.when) < S.SPIN_SECONDS + 2; lastSpin = x.when;
        m.kept = mayNotTake(m, x.who, x.rank);
        if (m.off && !m.kept && !(whole && !close && !listFor(m, 0))) { if (close || !whole) whole = false; change({ kind: "take", items: [m.off] }, x.who, 0); }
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
  }

  body.classList.add("ll"); if (id("chatline") && !id("chatline").placeholder) id("chatline").placeholder = "Say something";
  lists.begin(); frame.begin();
  CHANNEL.motd = CHANNEL.motd || ""; if (id("cs-motdtext")) id("cs-motdtext").value = untag(id("cs-motdtext").value);
  nowPlaying(); pollBars(); catchUp();
  var kept = tagged(CHANNEL.motd); if (kept) mergeLook(kept);
  heads(); wheel.refresh();
  if (window.SCROLLCHAT) scrollChat();
  setTimeout(function () { body.classList.add("ll-ready"); }, 400);
  if (named()) setTimeout(function () { ask(); }, 300);

  window.LAMPLIGHT = {
    wheel: wheel, lists: lists, plan: plan, faces: FACES, route: function (p, n, face) { return route(p, n, FACES[face || prefs.face]); }, angleAt: angleAt, under: under, parse: parse, lines: lines, spinLine: spinLine, sum: sum, switchLook: switchLook, ground: ground, frame: frame, panel: panel, sound: sound, prefs: prefs, address: address, moving: moving,
    state: function () { return { picks: titles(), by: picks.map(function (p) { return p.by; }), pending: pending.slice(), look: { mode: look.mode, over: look.over, ground: ground.now() }, spin: spin, inStep: inStep, unsure: unsure(), whole: whole, asking: !!asking, lookAt: lookAt, known: Object.keys(known), results: results.slice() }; }
  };
})();
