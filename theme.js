/* BASALT: a CyTube theme with a shared wheel, room modes and a picture over the video. Goes with theme.css.

   ==================== SETTINGS YOU CAN CHANGE ==================== */
var ROOM_THEME_SETTINGS = {

  // Who may do what. Use "everyone", "members" (people with an account) or "moderators".
  WHO_CAN_SPIN: "everyone",             // spin the wheel
  WHO_CAN_EDIT_THE_WHEEL: "everyone",   // add and remove picks
  WHO_CAN_SWITCH_MODES: "moderators",   // turn anime night on or off for the whole room. Whoever may not switch something doesn't see it in the Look menu
  WHO_CAN_SWITCH_OVERLAYS: "moderators", // put a picture over the video, and choose the look of the wheel, for the whole room
  WHO_CAN_SWITCH_BACKGROUND: "moderators", // change the room's colours (Background and Accent)
  WHO_CAN_RUN_THE_STATION: "moderators", // start and stop the Station (see STATION). Everybody else sees only what is on

  // The wheel
  SPIN_SECONDS: 7,                      // how long a spin lasts (each one varies by up to half a second)
  OPENS_FOR_EVERYONE: true,             // when someone spins, the wheel opens on every screen
  CLOSES_AFTER_SECONDS: 14,             // ...and closes by itself this long after the winner (0 = stays open)
  SOUND_ON: true,                       // whether people start with the sound on. Everyone can turn it off or change how loud it is for themselves
  SOUND_VOLUME: "normal",               // how loud people start with: "quiet", "normal" or "loud"
  WHEEL_LOOK: "dial",                   // the look of the wheel until somebody switches it for the room: "dial" (Quiet dial) or "close" (Close-up)

  // The room remembers its mode and Background in the channel's message (MOTD), as an invisible tag, whenever somebody allowed
  // to edit that message is in the room. Set to false and the script never touches your message.
  REMEMBER_IN_MOTD: true,

  // The colour of the room, the same for everybody: what it has until somebody allowed picks another from the Look menu.
  // "near-black", "tint" (taken from the preview picture of whatever is playing), "black", "matte", "navy", "slate", "forest", "plum", "brown",
  // or a colour of your own, such as "#402030". Bright ones are darkened until white words read well on them. A mode brings its own colours while it is on.
  BACKGROUND: "near-black",

  // The accent: the one colour on the wheel, on what is playing and in polls, the same for everybody until somebody allowed picks another from the Look menu
  // (whoever may switch the Background may). One of the names below, or a colour of your own, such as "#40a0ff". Every other shade of it is worked out from that one value,
  // and words on it and in it are kept readable: one too dark to be seen is lightened. A mode brings its own.
  ACCENT: "amber",
  ACCENTS: {
    amber: { name: "Amber", colour: "#ff7e00" },
    flame: { name: "Flame", colour: "#ff5f1f" },
    honey: { name: "Honey", colour: "#ff9a1f" },
    apricot: { name: "Apricot", colour: "#ffb57d" },
    green: { name: "Green", colour: "#6fd08c" },
    blue: { name: "Blue", colour: "#6fb1ff" },
    violet: { name: "Violet", colour: "#b69cff" },
    rose: { name: "Rose", colour: "#ff8aa8" },
    white: { name: "White", colour: "#f0f0f3" }
  },

  // Room modes. To add your own pictures, put an https address between the quotes. Empty = the built-in drawing.
  MODES: {
    anime: {
      name: "Anime night",
      overlay: null,                    // null = leave the overlay alone, "show" or "move" = also turn on that one (see OVERLAYS), "" = turn it off
      pictures: {
        backdrop: "",                   // behind the video and panels; shows in the space around the video. 1920 x 1080 or larger
        banner: "",                     // no longer shown since the column became one plain surface. Kept, so that a channel that has one set needs no change
        corner: "",                     // beside the words when nothing is queued. A see-through PNG looks best, about 600 x 480
        wheel: "",                      // behind the wheel. 1920 x 1080, quiet in the middle
        side: "",                       // at the top of the side panel, fading out below. Left empty there is none
        picture: ""                     // one picture for backdrop, wheel and side, wherever none of its own is given
      }
    }
  },

  // Pictures over the video. Use a see-through PNG or SVG of 1920 x 1080: it covers the video exactly, at every size.
  // A picture is a file name in PICTURES_FROM, or a full https address.
  OVERLAYS: {
    show: { name: "MST3K", about: "As on the show", picture: "mst-a.png" },
    // "moving" is the folder with this one's pieces, "walk" the one with the walks. The still picture shows until they are here, and for people whose computer is set to less movement
    move: { name: "MST3K Moving", about: "They walk in, move a little, and walk out", picture: "mst-m.png", moving: "seated/", walk: "walk/" },
    // the same two in the middle: the Look menu shows these four as Off, Still or Moving with one switch, and anything you add below them as a switch of its own. "middle" is how far the pieces stand from their places at the right, in pixels of the picture; "seats" the row that goes with them, "wide" the longer row, for the glide from one place to the other and for MOVING_MIDDLE: "slide"
    showmid: { name: "MST3K Centred", about: "In the middle of the row", picture: "mst-a-mid.png", middle: 768 },
    movemid: { name: "MST3K Moving Centred", about: "They walk in to the middle, move a little, and walk out", picture: "mst-m-mid.png", moving: "seated/", walk: "walk/", middle: 768, seats: "seats-mid.png", wide: "seats-wide.png" }
  },
  PICTURES_FROM: "",                    // the folder with those files, as an https address. Empty = the folder theme.js itself came from.
                                        // If theme.js is not called that, or lives apart from theme.css, fill this in

  // How much MST3K Moving moves: "barely", "little", "lively" or "never". Or give the least and the most seconds from one movement to the next, for example [5, 15].
  // Everybody needs the same setting to see the same thing: after a change, people see it once they reload the page.
  MOVING_FIGURES: "lively",             // turning, nodding, leaning, laughing.   barely 20 to 60 s, little 8 to 30 s, lively 2.5 to 9 s
  MOVING_ARM: "little",                 // the arm going up to point.   barely 8 to 15 min, little 3 to 6 min, lively 35 to 90 s
  MOVING_WALK: true,                    // the three walk in when MST3K Moving is switched on, and out when it is switched off. false = they appear and vanish
  MOVING_MIDDLE: "walk",                // how MST3K Moving Centred gets to the middle: "walk" = they walk all the way. "slide" = they sit down at the right, then the picture moves along the row

  // The channel's notice (CyTube calls it the MOTD). true = one line at the top of Chat, a press opens it. false = never shown in the room.
  // The room's mode and Background are remembered in it either way, unseen.
  SHOW_NOTICE: false,

  // Saved lists: a tab with your own lists of videos, kept in the database of the "saved playlists" userscript. Each person connects their own,
  // and its address stays in their browser: never write it in here. Anyone who hasn't connected one sees only a short form in that tab. false = no tab.
  LISTS: true,

  // The Station: a tab where a moderator turns the room into a TV channel, with shows from the saved lists and ads between them. The page of whoever
  // starts it does the work, and when that person leaves, another moderator's page carries on. It needs LISTS. false = no tab.
  STATION: true
};
/* The theme's name, in this one place. Nothing that is saved or sent carries it, so another name changes nothing else. "old" are the labels earlier versions gave to what they
   save and send: they are what connects this version with those, and with what people have saved, and must stay as they are */
var ROOM_THEME_NAMES = { name: "Basalt", old: { channel: "LAMPLIGHT_CHANNEL", page: "LAMPLIGHT", walks: "LAMPLIGHT_WALKS", database: "lamplight", browser: "lamplight_", message: "lamplight:" } };
/* A channel can change any setting above without its own copy of this file: in Channel Settings, Edit, Javascript, write for example
     window.ROOM_THEME_CHANNEL = { SHOW_NOTICE: true, WHO_CAN_SPIN: "moderators" };
   Only names that exist above are taken, and only values of the right kind: anything else is as if it were not there. "false" and "7" in
   quotes are understood. A WHO_CAN_ setting that makes no sense means moderators. */
(function (all) {
  var S = ROOM_THEME_SETTINGS;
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
  all.filter(thing).forEach(function (mine) { Object.keys(mine).forEach(function (k) { try { var v = Object.prototype.hasOwnProperty.call(S, k) ? right(k, mine[k]) : undefined; if (v !== undefined) S[k] = v; } catch (e) { /* as if it were not there */ } }); });
})([window[ROOM_THEME_NAMES.old.channel], window.ROOM_THEME_CHANNEL]); // a channel's settings under the earlier label keep working; where both say something, the new one counts
/* ==================== END OF SETTINGS ====================

   How the room stays in step. There is no server of ours, so everything travels as ordinary chat sentences:
     "added Paddington 2 to the wheel", "took Kaz off the wheel", "is spinning the wheel: Ann, Bob, Cy",
     "The wheel picked Bob!", "turned on Anime night", "set the background to Plum", "set the accent to Blue".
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
  if (window.ROOM_THEME || window[ROOM_THEME_NAMES.old.page]) return; // one copy in a page, also when the other is an earlier version
  // CyTube takes the script tag out of the page as soon as it has run, so its address has to be read now
  var FROM = (document.currentScript || document.querySelector('script[src*="theme.js"]') || {}).src || (document.getElementById("chanexternalcss") || {}).href || document.baseURI;
  var S = ROOM_THEME_SETTINGS, $ = window.jQuery, body = document.body, root = document.documentElement;
  var WHEEL = "\uD83C\uDFA1", ROOM = "\uD83C\uDFA8", TV = "\uD83D\uDCFA", SEP = " \u2022 ", SECRET = ROOM_THEME_NAMES.old.message, MAX = 100, LONGEST = 110;
  var calm = window.matchMedia("(prefers-reduced-motion: reduce)"), ON = S.STATION && S.LISTS;
  var PAGE = ("000" + Math.floor(Math.random() * 1679616).toString(36)).slice(-4); // this page's own mark: one account can have two pages open

  // an invite link has the address of somebody's saved lists behind the #. It leaves the address bar before anything else happens
  var LINKED = linked();
  function linked() {
    var t = location.hash.slice(1); if (!/(^|&)lists=/.test(t)) return "";
    try { history.replaceState(history.state, "", location.pathname + location.search); } catch (e) { location.hash = ""; } return t;
  }

  /* ===== small helpers ===== */
  function id(x) { return document.getElementById(x); }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function fill(node, kids) { node.textContent = ""; [].concat(kids).forEach(function (k) { if (k != null) node.append(k); }); return node; }
  function button(cls, text, fn, label) {
    var b = el("button", cls, text); b.type = "button"; b.addEventListener("click", fn);
    if (label) { b.title = label; b.setAttribute("aria-label", label); }
    return b;
  }
  /* A press only counts if its button is still there when it ends. So while the mouse button, a finger, a pen, Enter or Space is down on something in these boxes, what builds them anew by itself asks this first
     and waits: after() comes right after the click. After a scroll, a drag or a release elsewhere no click comes, and the end may never be heard of: so the wait is short in any case */
  function pressing(boxes, after) {
    var held = null, timer; // held: which pointer or key
    function here(e, what) { return e.target.closest && boxes.some(function (b) { return b.contains(e.target); }) && e.target.closest(what); }
    function hold(which) { held = which; clearTimeout(timer); timer = setTimeout(letGo, 4000); }
    function letGo() { clearTimeout(timer); held = null; after(); }
    function ends(which) { if (held === null || held !== which) return; clearTimeout(timer); timer = setTimeout(letGo, 400); } // the click comes right after this, or, with a finger, a moment later
    document.addEventListener("pointerdown", function (e) { if (e.button === 0 && here(e, "button, a, input, label, select, textarea")) hold(e.pointerId); }, true);
    document.addEventListener("keydown", function (e) { if (!e.repeat && (e.key === " " || e.key === "Enter") && here(e, "button")) hold(e.key); }, true);
    window.addEventListener("pointerup", function (e) { ends(e.pointerId); }, true); window.addEventListener("keyup", function (e) { ends(e.key); }, true);
    window.addEventListener("pointercancel", function (e) { if (held === e.pointerId) letGo(); }, true); window.addEventListener("blur", function (e) { if (e.target === window && held !== null) letGo(); });
    document.addEventListener("click", function (e) { if (held === null || !e.isTrusted) return; held = null; clearTimeout(timer); timer = setTimeout(letGo, 0); }, true); // what the button does comes first. If it builds the box, nothing waits any more
    return function () { return held !== null; };
  }
  function icon(n) { return el("i", "ll-i ll-i-" + n); }
  /* What this browser keeps has a label without a product name. Earlier versions know only their own label, and one may still be open in another tab, or come back: so everything
     is written under both, theirs first, and read under theirs as long as it is there. That is the newer of the two whenever they differ: only an earlier version writes just one */
  var MINE = "roomtheme_", THEIRS = ROOM_THEME_NAMES.old.browser;
  function kept1(box, k) { var v = box.getItem(THEIRS + k); return v == null ? box.getItem(MINE + k) : v; }
  function keep2(box, k, v) { [THEIRS, MINE].forEach(function (l) { if (v == null) box.removeItem(l + k); else box.setItem(l + k, v); }); }
  function load(k, def, label) { try { var v = JSON.parse(label ? localStorage.getItem(label + k) : kept1(localStorage, k)); return v == null ? def : v; } catch (e) { return def; } }
  function loadAll(k) { return $.extend({}, load(k, null, MINE), load(k, null)); } // settings that earlier versions know only in part: what they write lacks the rest, which is still under our label
  function store(k, v) { try { keep2(localStorage, k, JSON.stringify(v)); } catch (e) { /* private window, or full: what is under their label counts */ } }
  function tabLoad(k) { try { return sessionStorage.getItem(THEIRS + k); } catch (e) { return null; } } // for as long as this tab is open. Only under their label: both are always written, so what is left under ours alone was taken away by an earlier version
  function tabStore(k, v) { try { keep2(sessionStorage, k, v); } catch (e) { /* fine */ } }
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
  function giveUp(why) { var w = waiting, lost = [w].concat(out); if (w) clearTimeout(w.timer); waiting = null; out = []; station.unsent(lost); pending = []; wheel.busy = false; wheel.tell(why); wheel.refresh(); }
  function heard(user, text) {
    var a = parse(text), b = waiting && parse(waiting.msg);
    if (!waiting || !waiting.sent || !same(user, CLIENT.name) || !(text === waiting.msg || a && b && a.kind === b.kind && a.page === b.page)) return;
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
      if ((m = /^set the accent to (.+)$/.exec(t))) return accent.key(m[1]) ? { kind: "accent", key: accent.key(m[1]) } : null;
      if ((m = /^set the wheel to (.+)$/.exec(t))) return wface.key(m[1]) ? { kind: "face", key: wface.key(m[1]) } : null; // a page with an earlier version shows this as an ordinary line, and keeps its own look
      if (t === "switched back to the everyday look") return { kind: "mode", key: "" };
      if ((m = /^put (.+) over the video$/.exec(t))) return byName(S.OVERLAYS, m[1], "over");
      if (t === "took the picture off the video") return { kind: "over", key: "" };
      return null;
    }
    if (ON && raw.indexOf(TV) === 0) { // anything else that starts with a television is ordinary chat
      t = dec(raw.slice(TV.length).trim()); var by = / #([a-z0-9]{4})$/.exec(t), page = by ? by[1] : ""; if (by) t = t.slice(0, -6);
      if ((m = /^(started|carries on with|is running) the station: (.+)$/.exec(t))) return { kind: "air", act: { s: "start", c: "back", i: "on" }[m[1][0]], what: m[2], page: page };
      if ((m = /^took over the station from (\S+)$/.exec(t))) return { kind: "air", act: "take", from: m[1], page: page };
      if (t === "has no more videos for the station") return { kind: "air", act: "short", page: page };
      return t === "stopped the station" ? { kind: "air", act: "stop", page: page } : t === "has played everything, so the station is off" ? { kind: "air", act: "stop", out: true, page: page } : null;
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
  // "Pointing" is gone: a page still on an older copy may have it on, and here that is the nearest one there is, the still three in the same place.
  var OLD = { "seats": "show", "cinema seats": "show", "mst3k silhouettes": "show", "mst3k big silhouettes": "show", "big": "show", "bigmid": "showmid", "mst3k pointing": "show", "mst3k pointing centred": "showmid" };
  function overKey(k) { return k && !has(S.OVERLAYS, k) && has(OLD, low(k)) ? OLD[low(k)] : k; }
  function byName(set, name, kind) {
    for (var k in set) if (same(set[k].name, name)) return { kind: kind, key: k };
    return kind === "over" && has(S.OVERLAYS, overKey(name)) ? { kind: kind, key: overKey(name) } : null;
  }
  var RULE = { add: "WHO_CAN_EDIT_THE_WHEEL", take: "WHO_CAN_EDIT_THE_WHEEL", clear: "WHO_CAN_EDIT_THE_WHEEL", spin: "WHO_CAN_SPIN", won: "WHO_CAN_SPIN", mode: "WHO_CAN_SWITCH_MODES", ground: "WHO_CAN_SWITCH_BACKGROUND", accent: "WHO_CAN_SWITCH_BACKGROUND", over: "WHO_CAN_SWITCH_OVERLAYS", face: "WHO_CAN_SWITCH_OVERLAYS", air: "WHO_CAN_RUN_THE_STATION" };

  /* ===== the room's shared state ===== */
  var picks = [];            // [{ t: title, by: who added it }], the same on every screen
  var past = [];             // recent versions of the list, so a spin sent just before someone's edit still counts
  var stamp = 0;             // server time of the last change applied here
  var log = [];              // changes and spins heard while catching up, to lay over an answer that was sent before them
  var pending = [];          // my own picks that chat hasn't echoed yet
  var look = { mode: "", over: "", ground: "", accent: "", face: "" }; // face: the look of the wheel. ground, accent and face "" = what the settings say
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
  function randoms(seed, h) { // h: where it starts. The wheel's number must never change: earlier versions got to it from a word in front of the time, and everybody has to see the same winner
    var i;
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
    var r = randoms(String(time), 2478653381), winner = Math.floor(r() * n), at = 0.1 + r() * 0.8;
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
    if (has(LOOKS, m.kind)) { setLook(m.kind, m.key, time); letGo = false; note(user, m); remember(); earlier(user); return "ok"; }
    if (m.kind === "air") return station.hear(user, m, time) === false ? "fake" : "ok";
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
  function telling(time) { var l = (Date.now() - time) / 1000; if (l < lag) { var by = lag - l; lag = l; moving.clock(); if (by < 3) sooner(by); } } // CyTube's clock, read off something that has just come in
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
    run(gone > spin.plan.secs + 3 ? spin.plan.secs : gone);
    return "ok";
  }
  function run(gone) {
    var s = spin;
    s.t0 = performance.now() - gone * 1000; // when it began for the room. It ends at t0 + secs on every screen, however late this one heard of it
    if (gone >= s.plan.secs) return finish(true);
    chase(s, gone <= Math.min(1.5, s.plan.secs * 0.35) ? gone : 0); // heard a little late: from the start, a touch faster, until it is where the others are. Later than that it joins them in mid-spin
    wheel.show(s); due(s);
  }
  function due(s) { clearTimeout(s.timer); s.timer = setTimeout(function () { if (spin === s) finish(false); }, s.t0 + s.plan.secs * 1000 + 100 - performance.now()); }
  function chase(s, behind) { var now = performance.now(), left = s.plan.secs - (now - s.t0) / 1000; s.behind = behind; s.since = now; s.over = Math.max(0.05, Math.min(Math.max(1, behind * 2), left * 0.5)); }
  function ran(s, now) { return (now - s.t0) / 1000 - (s.behind ? s.behind * (1 - KIT.smooth((now - s.since) / 1000 / s.over)) : 0); } // how far into the spin this screen shows it
  // this screen has learned that CyTube's clock is further on than it thought
  function sooner(by) {
    var s = spin, now = performance.now(), at; if (!s || s.done || !s.t0 || !s.timer) return;
    at = ran(s, now); s.t0 -= by * 1000; chase(s, Math.max(0, (now - s.t0) / 1000 - at)); due(s);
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
    a.at = 0; known[k] = 1; station.knocked(name);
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
    if (busy.some(function (j) { return !j.tv && same(j.to, to) && now - j.at < 3500; })) return; // already on its way
    dropJobs(to, false); // or it got stuck, so start afresh
    var names = [], sure = inStep && !unsure();
    var data = JSON.stringify({ q: sure ? 1 : 0, w: names, l: picks.map(function (p) { var i = names.indexOf(p.by); if (i < 0) i = names.push(p.by) - 1; return [p.t, i]; }), t: stamp, e: watched(), h: newest, s: spin && !spin.unchecked ? spin.time : roomSpin, m: look.mode, o: look.over, g: lookAt.ground ? ground.wire(ground.now()) : "", c: lookAt.accent ? accent.now() : "", f: lookAt.face ? wface.now() : "", a: [lookAt.mode, lookAt.over, lookAt.ground, lookAt.accent, lookAt.face], u: Object.keys(LOOKS).filter(hearsay), k: runners(), r: results });
    pack(to, data, sure ? "s" : "u", false);
  }
  function pack(to, data, first, tv) {
    var code = btoa(unescape(encodeURIComponent(data))), size = room() - 40, n = Math.ceil(code.length / size), tag = first + Math.random().toString(36).slice(2, 6), left = [];
    for (var i = 0; i < n; i++) left.push({ key: tag + ":" + (i + 1), msg: SECRET + tag + ":" + (i + 1) + "/" + n + ":" + code.substr(i * size, size) });
    jobs.push({ to: to, left: left, at: performance.now(), tv: tv }); post();
  }
  function mail(to, d) { dropJobs(to, true); pack(to, JSON.stringify(d), "t", true); } // the station's own news, the same way. It never holds up an answer, nor the other way round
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
    var m = /^(\w+:\d+)\//.exec(unlabel(text));
    if (!m || !flying[m[1]]) return;
    usedAt = flying[m[1]].job.at = performance.now(); delete flying[m[1]];
    if (!Object.keys(flying).length) { clearTimeout(postTimer); postTimer = setTimeout(post, used < BATCH ? 0 : QUIET + 50); }
  }
  function dropJobs(name, tv) { // tv: only the station's (true), or only the others (false)
    function gone(j) { return name == null || same(j.to, name) && (tv == null || !!j.tv === tv); }
    jobs = jobs.filter(function (j) { return !gone(j); });
    for (var k in flying) if (gone(flying[k].job)) delete flying[k];
    if (jobs.length && !Object.keys(flying).length) { clearTimeout(postTimer); postTimer = setTimeout(post, 300); }
  }

  // A private message never changes anything by itself. A list is taken only while I'm asking for one, and no private
  // message can make me ask.
  var parts = {};
  // a message between copies of this script, without the label in front, under either label; null for anything else. What is sent still has the earlier one: a page can't tell which
  // version another runs, and an earlier version would show the new label to people as an ordinary private message
  function unlabel(text) { var l = [ROOM_THEME_NAMES.old.message, "roomtheme:"].filter(function (x) { return text.indexOf(x) === 0; })[0]; return l ? text.slice(l.length) : null; }
  function answerPart(from, text) {
    var m = /^(\w+):(\d+)\/(\d+):([A-Za-z0-9+/=]+)$/.exec(unlabel(text));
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
    mergeLook({ mode: d.m, over: d.o, ground: d.g || (then[2] && !has(d, "c") ? ground.before() : ""), accent: d.c, face: d.f, at: { mode: then[0], over: then[1], ground: then[2], accent: then[3], face: then[4] }, hearsay: d.u || [], older: !has(d, "f") }, who); // without a "c" it comes from an older copy of this script
    keepCopy(); remember();
    pending = pending.filter(function (p) { return find(p) < 0; });
    wheel.changed();
  }

  /* ===== mode, overlay, Background, accent and the look of the wheel ===== */
  var LOOKS = { mode: 1, over: 1, ground: 1, accent: 1, face: 1 };
  function shade(kind) { return kind === "ground" ? ground : kind === "accent" ? accent : kind === "face" ? wface : null; } // the two that are a colour: a name or a colour code. And the look of the wheel, which goes the same way
  var wface = { // the look of the wheel, for the whole room: a key of FACES. What somebody chose for their own screen in an earlier version stays in "prefs", for that version
    key: function (v) { var k = low(v == null ? "" : v).trim(); if (has(FACES, k)) return k; for (var n in FACES) if (same(FACES[n].name, k)) return n; return ""; },
    usual: function () { return has(FACES, S.WHEEL_LOOK) ? S.WHEEL_LOOK : "dial"; }, now: function () { return look.face || wface.usual(); }, nameOf: function (k) { return FACES[k].name; }
  };
  var exact = false; // while the chat already on screen is read: is this the very last line, the only one whose time is known?
  var lookAt = { mode: 0, over: 0, ground: 0, accent: 0, face: 0 }; // the server time of the switch each one came from: the latest switch wins everywhere
  var over = el("div");
  over.id = "ll-over"; over.hidden = true;
  /* Two kinds of news about the look. FIRM: a chat line from somebody who may switch it, the channel's message, or the list
     answer of somebody who may switch it. HEARSAY: a list answer from anybody else. A newcomer to a room of ordinary members
     has nothing better, so it is shown, but only on that screen: it is never saved in the channel's message, it is handed on
     only as hearsay, and the next firm news replaces it. */
  var firm = { mode: { key: "", at: 0 }, over: { key: "", at: 0 }, ground: { key: "", at: 0 }, accent: { key: "", at: 0 }, face: { key: "", at: 0 } };
  function hearsay(kind) { return look[kind] !== firm[kind].key || lookAt[kind] !== firm[kind].at; }
  // who: whose list answer it is; nobody = the channel's message
  function mergeLook(t, who) {
    t.over = overKey(t.over);
    Object.keys(LOOKS).forEach(function (kind) {
      if (kind === "face" && typeof t.face !== "string") return; // from an earlier version, which doesn't know of it: that says nothing
      var c1 = shade(kind);
      var v = t[kind] || "", at = +t.at[kind] || 0, f = firm[kind], ok = !who || (t.hearsay || []).indexOf(kind) < 0 && rankOf(who) >= need(RULE[kind]);
      if (c1) { if (v && !(v = c1.key(v))) return; if (v === c1.usual()) v = ""; } // one from a newer copy of this script, that I don't know: leave it
      else if (v && !has(kind === "mode" ? S.MODES : S.OVERLAYS, v)) return;
      if ((kind === "mode" || kind === "over") && !v && rooms.is(look[kind]) && at <= lookAt[kind]) return; // a page with an earlier version doesn't know the room's own modes, and reads and writes them as none
      if (!ok && t.older && !c1) return; // up to l5b everybody could switch Mode and MST3K: what such a page of a member says about them may be that member's own doing
      if (!ok) { if (v === look[kind] || at <= lookAt[kind]) return; }
      else if (!hearsay(kind)) { if (c1 && v === look[kind] && at > lookAt[kind]) { lookAt[kind] = at; firm[kind] = { key: v, at: at }; } if (v === look[kind] || !at || at < lookAt[kind]) return; }
      else if (at < f.at || !who && at === f.at && v === f.key) return; // the message saying again what it said before is no news
      if (v === look[kind]) { lookAt[kind] = at; firm[kind] = { key: v, at: at }; } else setLook(kind, v || (c1 ? c1.usual() : ""), at, true, !ok);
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
  var middle = load("middle", false) === true; // whether the three last sat in the middle: kept in this browser, so it is still known while they are off
  function setLook(kind, key, at, keepOverlay, loose) { // loose: only hearsay
    function settled() { lookAt[kind] = at; if (!loose) firm[kind] = { key: look[kind], at: at }; }
    var c1 = shade(kind); if (c1) { look[kind] = key === c1.usual() ? "" : key; settled(); if (kind === "face") wheel.face(wface.now()); menus(); if (kind === "accent") wheel.repaint("colours"); return; }
    if (kind === "over") {
      look.over = key = overKey(key); settled(); var four = /^(?:show|move)(mid)?$/.exec(key); if (four && middle !== !!four[1]) store("middle", middle = !!four[1]);
      var o = S.OVERLAYS[key];
      if (o && o.picture) look4(key, address(o.picture));
      moving.show(key, at);
    } else {
      look.mode = key; settled(); var m = S.MODES[key]; rooms.dress();
      if (m && typeof m.overlay === "string" && !keepOverlay) setLook("over", m.overlay, at, false, loose);
      else if (!keepOverlay && rooms.is(look.over) && look.over !== key) setLook("over", "", at, false, loose); // the picture over the video that came with a room mode goes with it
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

    /* The walks. walk/in.js and walk/out.js hold every frame of the show as outlines, and for each point how far it goes by the next
       frame, so there is a picture for any moment in between and it is drawn at whatever rate the screen has. Where they are comes from
       CyTube's clock alone: everybody sees the same step at the same time, and whoever comes later drops in at the right place.
       To the middle they have further to go than the film shows. "walk": one pose of the film, bent smoothly, carries them past the other seats,
       and the film takes over (or lets go) at the frame "cut". "slide": as at the right, and the picture moves along the row while they sit */
    var PER = 30000 / 1001, LEAD = 1200, SETTLE = 380, ALONG = 1.835; // PER: frames a second. LEAD: time for the files to get here. SETTLE: to sit still before getting up. ALONG: seconds the row takes
    var WALKS = { // in frames, and the seconds the extra distance takes
      enter: { file: "in", end: 154, cut: 25, more: 5.24, pace: 178, x: 1843, y: 791, servo: [1822, 1800], servoAt: [1790, 975], crow: [1906, 1919], crowAt: [1925, 985], sway: 2 },
      leave: { file: "out", end: 193, cut: 144, more: 5.84, pace: 178, from: 92, x: 1822, y: 787, servo: [1844, 1862], servoAt: [1868, 975], crow: [1882, 1897], crowAt: [1920, 990], sway: 5 }
    };
    var over1 = null, born = null, films = {}; // born: the one it was switched on with. They walk in as to that, wherever the row has gone since // over1: the overlay the figures belong to, also while they are leaving. films: the files read so far
    function way(o) { o = o || over1; return !o || !o.middle ? "" : S.MOVING_MIDDLE === "slide" && o.wide ? "slide" : "walk"; }
    function plan(kind) { // from which frame, and the seconds before the film, in it and after it
      var w = WALKS[kind], inn = kind === "enter", h = way(inn ? born : over1), more = h === "walk" ? w.more : h ? ALONG : 0, a = h === "walk" && inn ? w.cut : 0, z = h === "walk" && !inn ? w.cut : w.end;
      return { way: h, inn: inn, a: a, before: inn === (h === "walk") ? more : 0, film: (z - a) / PER, after: inn === (h === "walk") ? 0 : more };
    }
    function lasts(kind) { var p = plan(kind); return (p.before + p.film + p.after) * 1000; }
    function xy(x, y) { return "translate(" + x + "px," + y + "px)"; }
    function unpack(rows, count) { // five rows of numbers, each the difference from the one before: how many outlines and points; x; y; how far x and y go
      var at = [0, 0, 0, 0, 0], poses = [];
      function n(r) { var v = 0, q = 0, d, c; do { c = rows[r].charCodeAt(at[r]++); d = c > 96 ? c - 71 : c > 64 ? c - 65 : c > 47 ? c + 4 : c === 43 ? 62 : 63; if (c !== c) throw new Error("walk: cut short"); v |= (d & 31) << q; q += 5; } while (d & 32); return v & 1 ? -(v + 1) / 2 : v / 2; }
      while (count--) { for (var lines = [], c = n(0); c--;) { var m = n(0) * 4, l = new Float32Array(m), p = [0, 0, 0, 0]; for (var j = 0; j < m; j++) l[j] = (p[j & 3] += n(1 + (j & 3))) / 4; lines.push(l); } poses.push(lines); }
      return poses;
    }
    // a script and not a picture or a request, so that it comes from wherever theme.js may come from
    function fetchWalk(kind, o) {
      var k = WALKS[kind].file; if (films[k]) return Promise.resolve(films[k]);
      return new Promise(function (yes, no) {
        var tag = document.createElement("script"); tag.async = true; tag.src = address(o.walk + k + ".js");
        tag.onerror = function () { tag.remove(); no(new Error("walk: " + k)); };
        tag.onload = function () { tag.remove(); try { var both = [window.ROOM_THEME_WALKS || {}, window[ROOM_THEME_NAMES.old.walks] || {}], d = both[0][k] || both[1][k]; if (!films[k]) films[k] = { slots: d.slots, poses: unpack(d.film, d.slots.length), rig: unpack(d.rig, 1)[0] }; both.forEach(function (a) { delete a[k]; }); yes(films[k]); } catch (e) { no(e); } };
        document.head.append(tag);
      });
    }
    // The way past the other seats: Mike bobs and leans, Servo rides in his arms, Crow bounces on his own. s: seconds from the moment the film takes over or lets go;
    // there everything is exactly the film's pose. Every step has its own length and strength, so no two are alike
    function luck(n, k) { var v = Math.sin(n * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); }
    function soft(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * (3 - 2 * x); }
    function paces(s, len, seed) { for (var n = 0, a = 0, d; ; n++) { d = len * (.86 + .28 * luck(n, seed)); if (a + d > s) return n + (s - a) / d; a += d; } } // how many steps in s seconds
    function strength(q, k) { var n = Math.floor(q), f = soft(q - n); return .55 + .9 * (luck(n, k) * (1 - f) + luck(n + 1, k) * f); }
    function far(w, s) { var v = w.from || w.pace, T = 2; return s < T ? v * s + (w.pace - v) * s * s / T / 2 : (v + w.pace) / 2 * T + w.pace * (s - T); }
    function carry(w, s) {
      var q = paces(s, .5, 7), c = paces(s, .19, 3), e = soft(s / .45), P = Math.PI, a = strength(q, 1), b = strength(q, 2), h = strength(c, 5);
      var bob = -1.8 * a * (1 - Math.cos(2 * P * q)), lean = .011 * b * Math.sin(P * q), nod = .03 * strength(q, 4) * Math.sin(P * q * .7) * e;
      var sy = 4.2 * b * Math.sin(P * q - .5 * e) + 1.4 * Math.sin(2 * P * q), sr = .045 * a * Math.sin(P * q * .8 - .7 * e) * e, cy = 2.6 * h * Math.sin(P * c), cx = w.sway * h * Math.sin(P * c * .5) * e, cr = .05 * h * Math.sin(P * c * .5 + 1) * e;
      return { by: far(w, s) + 1.3 * a * Math.sin(2 * P * q), bend: function (p) {
        var x = p[0], y = p[1], up = soft((1000 - y) / 60), wh = soft((848 - y) / 22) * soft((46 - Math.abs(x - w.x)) / 8), ws = soft((x - w.servo[0]) / (w.servo[1] - w.servo[0])) * up, wc = soft((x - w.crow[0]) / (w.crow[1] - w.crow[0])) * soft((1004 - y) / 34) * soft((y - 860) / 20), nx, ny = bob * up, u, v;
        if (w.from) ws *= 1 - wc;
        nx = lean * (1000 - y) * up * (1 - wc);
        if (wh) { u = x - w.x; v = y - (w.y + 58); nx += wh * -nod * v; ny += wh * nod * u; }
        if (ws) { u = x - w.servoAt[0]; v = y - w.servoAt[1]; nx += ws * -sr * v; ny += ws * (sr * u + sy); }
        if (wc) { u = x - w.crowAt[0]; v = y - w.crowAt[1]; nx += wc * (-cr * v + cx); ny += wc * (cr * u + cy); }
        p[0] = x + nx; p[1] = y + ny;
      } };
    }
    // The pen: a canvas just large enough for the three, in the screen's own dots. It moves by whole dots, the rest is in the drawing
    var WIDE = 470, HIGH = 336, TOP = 746, LEFT = 1487;
    function pen(into, off) {
      var c = el("canvas", "ll-mv-pen"), g = c.getContext("2d"), z = 0, x0 = null; into.append(c);
      return { box: c, seat: function (other, o) { off = o; x0 = null; other.append(c); }, fit: function (s) { if (!(s > 0)) s = 1; if (s === z) return; z = s; x0 = null; c.width = Math.ceil(WIDE * z); c.height = Math.ceil(HIGH * z); },
        draw: function (lines, part, dx, bend) {
          dx += off; var x = Math.round((LEFT + dx) * z) / z, p = [0, 0], k, l, i; if (x !== x0) c.style.transform = xy(x0 = x, TOP) + " scale(" + 1 / z + ")";
          g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, c.width, c.height); g.setTransform(z, 0, 0, z, (dx - x) * z, -TOP * z); g.beginPath();
          for (k = 0; k < lines.length; k++) { l = lines[k]; for (i = 0; i < l.length; i += 4) { p[0] = l[i] + l[i + 2] * part; p[1] = l[i + 1] + l[i + 3] * part; if (bend) bend(p); if (i) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]); } g.closePath(); }
          g.fill();
        } };
    }

    /* on the page */
    var host0 = el("div"), host = null, stage, all, seats, parts = {}, runs = {}, size, timer, done = 0, due = 0, base = 0, key = "", run = 0;
    var fade = null, IN = 400, OUT = 200, FADE = 800; // the whole picture comes and goes softly, by CyTube's clock: from IN after it was switched on (time for the picture to get here; then LEAD is up and they walk in), or OUT after it was switched off
    var cast, act = null, film = {}, came = false, off = 0, went = "", late; // act: the walk under way. film: the ways in and out that are here so far. off: when it was switched off, while they are leaving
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
    function unfade() { if (!fade) return; clearTimeout(fade.timer); fade.run.cancel(); fade = null; }
    function dim(at, up, then) { // false: there is nothing to fade. It starts from however it looks now
      var from = fade ? +getComputedStyle(over).opacity : up ? 0 : 1; if (calm.matches || document.hidden || !over.animate || !at || clock() > at + FADE) { unfade(); return false; }
      unfade(); fade = { at: at, up: up, then: then, run: over.animate([{ opacity: from }, { opacity: up ? 1 : 0 }], { duration: FADE, easing: "ease-in-out", fill: "both" }) }; pinFade(); return true;
    }
    function pinFade() { // like pin, for the fade
      clearTimeout(fade.timer); fade.base = clock() - performance.now(); fade.run.startTime = performance.now() - (clock() - fade.at);
      fade.timer = setTimeout(safe(function () { if (!fade) return; if (clock() < fade.at + FADE - 20) return pinFade(); var then = fade.then; if (then) then(); else unfade(); }), Math.max(0, fade.at + FADE - clock()));
    }
    function halt() { if (!act) return; cancelAnimationFrame(act.frame); act.pen.box.remove(); cast.style.visibility = ""; act = null; row1(1); }
    function row1(k) { if (lane.wide) all.style.transform = xy(-lane.far * rowAt(clock()), 0); else if (over1 && over1.middle) all.style.transform = xy(-over1.middle * k, 0); } // how far the row has moved along: 0 = as at the right

    /* "Centred" is switched while they are up: the row glides along, seats and figures together, and nobody walks in again. Every press is a push of its own, to one side or the other,
       and pushes add up. So the last press wins, a press in the middle of a glide turns it round softly, and the place depends on nothing but the times of the presses: it is the same on every screen.
       The message is the one it always was. A page with an earlier version shows what it always showed */
    var AFTER = 400, lane = { rest: 0, pushes: [], far: 768, wide: false, frame: 0 }, flat = null, wide1 = null; // AFTER: until everybody has heard of it. rest: where the row was before the pushes, 0 or 1. wide: the long row is in. flat: the two still pictures side by side. wide1: the long row, ready to go in
    function pair(a, b) { // the same thing at the right and in the middle. Answers the one in the middle
      var x = S.OVERLAYS[a], y = S.OVERLAYS[b]; return a !== b && x && y && x.picture && y.picture && !!x.moving === !!y.moving && a.replace(/mid$/, "") === b.replace(/mid$/, "") && !x.middle !== !y.middle ? x.middle ? x : y : null;
    }
    function other(k) { var a = /mid$/.test(k) ? k.slice(0, -3) : k + "mid", o = has(S.OVERLAYS, a) && pair(k, a); return o ? { key: a, mid: o } : null; }
    function rowAt(t) { return Math.max(0, Math.min(1, lane.pushes.reduce(function (x, p) { return x + p.by * glideBy((t - p.at) / 1000 / ALONG); }, lane.rest))); }
    function rowEnd() { return lane.pushes.length ? lane.pushes[lane.pushes.length - 1].at + ALONG * 1000 : 0; } // when it has come to rest
    function laid(o, wide) { cancelAnimationFrame(lane.frame); lane = { rest: o && o.middle ? 1 : 0, pushes: [], far: o && o.middle || 768, wide: !!wide, frame: 0 }; }
    function slideTo(k, at) { // true: it is done with that. The key has not changed yet
      var o = S.OVERLAYS[k], mid = pair(key, k), to = o.middle ? 1 : 0, now = clock(), last = rowEnd(), t0 = at ? Math.max(at + AFTER, lane.pushes.length ? lane.pushes[lane.pushes.length - 1].at + 1 : 0) : 0;
      if (!mid || off || act && act.plan.way === "slide") return false;
      var soon = at && !document.hidden && !calm.matches && now < t0 + ALONG * 1000; key = k; over1 = o;
      if (o.moving && host ? !wide1 && !lane.wide : o.moving) { laid(o); born = o; picture(); start(); return true; } // nothing to glide with yet, or never: it is there at once. "on" stays, so who has sat down stays seated
      if (!soon) lane.rest = to, lane.pushes = []; else { if (last && last < now) { lane.rest = 1 - to; lane.pushes = []; } lane.pushes.push({ by: to ? 1 : -1, at: t0 }); }
      lane.far = mid.middle; if (o.moving) { if (soon || lane.wide) broad(); else { lane.wide = false; broad(); } } else if (soon) sideBySide(k); else { flatten(); picture(); }
      if (soon) { cancelAnimationFrame(lane.frame); lane.frame = requestAnimationFrame(slid); } else if (o.moving) row1(1); menus(); return true;
    }
    function broad() { // the long row goes in, and all that moves along hangs on it
      if (!lane.wide) { seats.remove(); seats = wide1; all.prepend(seats); lane.wide = true; } if (act) act.pen.seat(all, 0); row1(1);
    }
    var slid = safe(function () { // once a frame while the row is under way
      lane.frame = 0; var now = clock(), over2 = now >= rowEnd(); if (host) row1(1); else if (flat) flat.place(); else if (!key || !lane.pushes.length) return;
      if (!over2) { lane.frame = requestAnimationFrame(slid); return; } lane.rest = Math.round(rowAt(now)); lane.pushes = []; if (host) row1(1); else if (key && !off) { var f = flat; flat = null; picture(); if (f) setTimeout(function () { f.box.remove(); }, 120); }
    });
    function flatten() { if (flat) flat.box.remove(); flat = null; }
    function sideBySide(k) { // Still: the picture for the right and the one for the middle show the same row, so one goes on where the other ends
      if (flat) return; var a = other(k), right = S.OVERLAYS[a.mid === S.OVERLAYS[k] ? a.key : k], mine = run, box = el("div", "ll-mv"), st = el("div", "ll-mv-stage"), row = el("div", "ll-mv-walk"), LAP = 8, me = { box: box, place: function () { st.style.transform = "scale(" + (parseFloat(getComputedStyle(box).width) || 0) / 1920 + ")"; row.style.transform = xy(-lane.far * rowAt(clock()), 0); } };
      var pics = [[right, 0], [a.mid, a.mid.middle]].map(function (x) { var i = new Image(); i.alt = ""; i.draggable = false; i.src = address(x[0].picture); i.style.cssText = "left:" + x[1] + "px;top:0;width:1920px;height:1080px" + (x[1] ? ";clip-path:inset(0 0 0 " + (1920 - x[1] - LAP) + "px)" : ""); row.append(i); return i; });
      box.setAttribute("aria-hidden", "true"); st.append(row); box.append(st); Promise.all(pics.map(function (i) { return i.decode(); })).then(function () { if (mine !== run || flat || off || !lane.pushes.length) return; flat = me; over.append(box); me.place(); over.style.backgroundImage = "none"; }).catch(function () { /* then the picture just changes at the end */ });
    }
    function ready1() { // what a glide needs is fetched beforehand: a few kB. With reduced motion there is none
      var a = key && other(key), mine = run, i; wide1 = null; if (!a || calm.matches) return; i = new Image(); i.alt = ""; i.draggable = false;
      if (!a.mid.moving) { i.src = address(S.OVERLAYS[a.key].picture); return; } if (!a.mid.wide) return;
      i.style.cssText = "left:0;top:" + PIECES.seats[1] + "px;width:" + (PIECES.seats[2] + a.mid.middle) + "px;height:" + PIECES.seats[3] + "px"; i.src = address(a.mid.moving + a.mid.wide); i.decode().then(function () { if (mine === run) wide1 = i; }).catch(function () { /* it changes at once, then */ });
    }
    function walk(kind, at, then) { // from wherever it should be by now
      halt(); clearTimeout(timer); var slide = plan(kind).way === "slide";
      act = { kind: kind, at: at, ms: lasts(kind), plan: plan(kind), film: film[kind], pen: pen(slide || lane.pushes.length ? all : stage, slide || !over1.middle || lane.pushes.length ? 0 : -over1.middle), then: then, drawn: 0, shown: null }; cast.style.visibility = "hidden"; fit(); pin(); paint(Math.max(0, clock() - at)); act.frame = requestAnimationFrame(tock);
    }
    function pin() { // the walk's start, on this screen's own clock, and its end
      clearTimeout(timer); base = clock() - performance.now();
      timer = setTimeout(safe(function () { if (clock() < act.at + act.ms - 20) pin(); else act.then(); }), Math.max(0, act.ms - (clock() - act.at)));
    }
    var tock = safe(function (now) { // once a frame while they walk, and never else. A screen with more than 200 a second gets every other one
      if (!act) return; var t = now + base - act.at; if (t < act.ms) act.frame = requestAnimationFrame(tock); if (now - act.last < 5) return; act.last = now; paint(Math.max(0, Math.min(act.ms, t)));
    });
    function paint(ms) { // the three as they are so many ms into the walk
      var p = act.plan, f = act.film, w = WALKS[act.kind], u = ms / 1000 - p.before, i = 0, part, rig; act.shown = ms;
      if (p.way === "slide" && lane.wide && !lane.pushes.length) all.style.transform = xy(-lane.far * (p.inn ? glideBy((u - p.film) / ALONG) : 1 - glideBy(ms / 1000 / ALONG)), 0);
      if (p.way === "walk" && (p.inn ? u < 0 : u > p.film)) { rig = carry(w, p.inn ? -u : u - p.film); act.pose = -1; act.part = 0; act.pen.draw(f.rig, 0, rig.by, rig.bend); act.drawn++; return; }
      u = p.a + Math.max(0, Math.min(p.film, u)) * PER; while (i < f.slots.length - 2 && f.slots[i + 1] <= u + 1e-6) i++;
      part = Math.min(1, (u - f.slots[i]) / (f.slots[i + 1] - f.slots[i])); if (act.pose === i && act.part === part) return;
      act.pose = i; act.part = part; act.pen.draw(f.poses[i], part, 0); act.drawn++;
    }
    function glideBy(x) { return x <= 0 ? 0 : x >= 1 ? 1 : x < .5 ? 2 * x * x : 1 - 2 * (1 - x) * (1 - x); }
    function seated() { halt(); begin(); }
    function fetchOut() { // for the walk out; without them they simply vanish
      var o = S.OVERLAYS[key], mine = run; if (film.leave || !S.MOVING_WALK || !o || !o.walk) return;
      fetchWalk("leave", o).then(function (got) { if (mine === run) film.leave = got; }).catch(function () { /* no walk out on this screen */ });
    }
    function leave(at) { // true if they walk out by themselves
      var here = clock(), from = Math.max(at + SETTLE, rowEnd()); /* a row that is gliding comes to rest first */ if (!host || document.hidden || !S.MOVING_WALK || !film.leave || act || !at || here > from + lasts("leave") || on && at < comes()) return false;
      off = at; clearTimeout(timer); base = here - performance.now(); over.hidden = false; over.style.backgroundImage = "none";
      var ms = Math.max(0, from - here); rest(ms); timer = setTimeout(safe(function () { rest(0); walk("leave", from, function () { if (!dim(from + lasts("leave"), false, gone)) gone(); }); }), ms); return true; // they are out of sight by then: only the seats are left to fade
    }
    function gone() { stop(); unfade(); picture(); }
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
    function fit() { // not clientWidth: that is rounded
      if (!host) return; var z = (parseFloat(getComputedStyle(host).width) || 0) / 1920; stage.style.transform = "scale(" + z + ")";
      if (act) { act.pen.fit(z * (window.devicePixelRatio || 1)); if (act.shown !== null) { act.pose = null; paint(act.shown); } }
    }
    function stop() {
      run++; clearTimeout(timer); clearTimeout(late); flatten(); wide1 = null; laid(null); if (act) cancelAnimationFrame(act.frame); act = null; film = {}; came = false; off = due = 0; if (size) size.disconnect(); size = null; if (host) host.remove(); host = null; parts = {}; runs = {};
    }
    // The still picture is up already. It gives way once every piece is here, and stays if one can't be had
    function start() {
      stop(); var o = S.OVERLAYS[key], mine = run; ready1(); if (!able(o)) return laid(o); var slide = way() === "slide", row2 = slide ? o.wide : o.seats || "seats.png";
      var pics = {}, names = Object.keys(PIECES), walks = null, left = comes() - clock();
      if (on && S.MOVING_WALK && o.walk && left > 300) { // they are about to walk in, or doing so: nobody sits there yet. Should their pictures not be here by the time they sit, they are seen seated
        over.style.backgroundImage = "url(" + JSON.stringify(address(o.moving + (way() === "slide" ? "seats.png" : o.seats || "seats.png"))) + ")"; late = setTimeout(safe(function () { if (!host) picture(); }), left);
        walks = Promise.race([fetchWalk("enter", o), new Promise(function (r) { setTimeout(r, left); })]).then(function (got) { if (mine === run && got) film.enter = got; }).catch(function () { if (mine === run && !host) picture(); });
      }
      Promise.all([walks].concat(names.map(function (k) { var i = pics[k] = new Image(); i.alt = ""; i.draggable = false; i.src = address(o.moving + (k === "seats" ? row2 : k + ".png")); return i.decode(); }))).then(function () {
        if (mine !== run) return;
        clearTimeout(late);
        delete stiff[key]; host = el("div", "ll-mv"); stage = el("div", "ll-mv-stage"); host.setAttribute("aria-hidden", "true"); host.append(stage); laid(o, slide); seats = pics.seats; cast = el("div", "ll-mv-walk"); all = el("div", "ll-mv-walk"); row1(1);
        names.forEach(function (k) {
          var p = PIECES[k], box = slide ? all : stage; pics[k].style.cssText = "left:" + p[0] + "px;top:" + p[1] + "px;width:" + (slide && k === "seats" ? p[2] + o.middle : p[2]) + "px;height:" + p[3] + "px";
          if (p.length > 4) { box = parts[k] = el("div", "ll-mv-joint"); box.style.transformOrigin = p[4] + "px " + p[5] + "px"; (parts[p[6]] || cast).append(box); shift(k, "", css(idle(k)), 0, 0); }
          box.append(pics[k]);
        });
        all.append(cast); stage.append(all); over.append(host); fit(); size = new ResizeObserver(fit); size.observe(host); over.style.backgroundImage = "none"; menus();
        if (!document.hidden) begin(); if (!film.enter) fetchOut();
      }).catch(function () { if (mine === run) giveUp(); });
    }
    function still() { stop(); picture(); }
    function picture() { var o = S.OVERLAYS[key]; over.hidden = !o; over.style.backgroundImage = o && o.picture ? "url(" + JSON.stringify(address(o.picture)) + ")" : ""; }
    function giveUp() { if (off) return gone(); stiff[key] = 1; still(); menus(); } // whatever goes wrong with the moving one, the still one is what people see
    function safe(fn) { return function (a) { try { fn(a); } catch (e) { giveUp(); } }; }
    document.addEventListener("visibilitychange", safe(function () { if (off) return gone(); if (!host) return; if (document.hidden) unfade(); if (off) gone(); else if (document.hidden) { clearTimeout(timer); halt(); } else if (due) place(); else begin(); }));
    if (calm.addEventListener) calm.addEventListener("change", function () { if (key) { unfade(); setLook("over", key, lookAt.over, true, hearsay("over")); } else if (off) gone(); });
    return {
      show: function (k, at) { // at: when it was switched, by CyTube's clock, or 0 if that isn't known for certain
        if (at < 2 || at === joinedAt && !exact || clock() < at - 3000) at = 0;
        safe(function () {
          var was = key, back = fade && !fade.up; if (was && k && !back && slideTo(k, at)) return; key = k;
          if (was && !k) { if (leave(at)) { went = was; return; } went = ""; off = at; if (!dim(at && at + OUT, false, gone)) gone(); return; } // no walk: as they are, seats and all
          var bare1 = over.hidden; if (off) stop(); picture(); if (!was && k) { if (!(fade || bare1) || !dim(at && at + IN, true)) unfade(); } else if (back || !k) unfade();
          over1 = born = S.OVERLAYS[k]; timetable(at); start();
        })();
      },
      leaving: function () { return off ? went : ""; }, fading: function () { return fade ? { up: fade.up, at: +fade.run.currentTime, ms: FADE, from: fade.at } : null; }, skip: function () { if (off) gone(); },
      // the page has learned more about CyTube's clock
      clock: safe(function () { if (fade && Math.abs(clock() - performance.now() - fade.base) > 20) pinFade(); if (fade && !fade.up) return; if (!host || document.hidden) return; if (act) { if (Math.abs(clock() - performance.now() - base) > 20) { if (act.kind === "leave" || clock() < comes()) pin(); else seated(); } return; } if (off) return; if (Math.abs(clock() - performance.now() - base) > 400) begin(); else if (due) wait(); }),
      info: function () { return { up: !!host, row: rowAt(clock()), gliding: !!lane.pushes.length, still: !!flat, walk: act && { kind: act.kind, at: act.shown, ms: act.ms, way: act.plan.way, pose: act.pose, part: act.part, drawn: act.drawn }, off: off, now: clock(), on: on, next: due, poses: Object.keys(parts).map(function (k) { return [k, getComputedStyle(parts[k]).transform]; }) }; },
      pose: pose, timetable: timetable, pieces: Object.keys(PIECES).slice(1),
      starts: function (r, a, b) { var w = rows[r], o = []; if (w) for (var n = Math.floor(a / w.gap); startOf(w, n) < b; n++) if (startOf(w, n) >= a) o.push([startOf(w, n), r ? "arm" : whose(n)]); return o; }
    };
  })();

  function switchLook(kind, key) {
    var c1 = shade(kind); if (c1) { key = c1.key(key); if (key && (key !== c1.now() || hearsay(kind)) && may(RULE[kind])) say(ROOM + " set the " + (kind === "ground" ? "background" : kind === "face" ? "wheel" : kind) + " to " + c1.nameOf(kind === "ground" ? ground.wire(key) : key)); return; } // Near-black goes out as its colour, which older copies know as well
    var set = kind === "mode" ? S.MODES : S.OVERLAYS;
    if (kind === "over") key = overKey(key);
    if (look[kind] === key && !hearsay(kind) || !may(RULE[kind])) return;
    say(ROOM + " " + (kind === "mode" ? (key ? "turned on " + set[key].name : "switched back to the everyday look") : (key ? "put " + set[key].name + " over the video" : "took the picture off the video")));
  }

  /* ===== Background: the room's one colour, the same on every screen =====
     Tint is a flat colour from the preview picture of what is on; Black and Matte are written out in theme.css; a colour gets its steps from its one value. */
  var GROUNDS = { "near-black": { name: "Near-black", colour: "#0d0d0f" }, tint: { name: "Tint" }, black: { name: "Black" }, matte: { name: "Matte" }, navy: { name: "Navy", colour: "#12213f" }, slate: { name: "Slate", colour: "#26303b" }, forest: { name: "Forest", colour: "#132a20" }, plum: { name: "Plum", colour: "#2d1a36" }, brown: { name: "Brown", colour: "#30221a" } };
  var ground = (function () {
    var sheet = el("div", "ll-room"), FADE = 1000, WAIT = 6000, lit = "", src = "", trial = "", cap = el("div");
    var SHADES = ["room"];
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
      if (m) k = hex(dim(rgb(m[1].length === 3 ? "#" + m[1].replace(/./g, "$&$&") : k)));
      return !m ? "" : k === GROUNDS["near-black"].colour ? "near-black" : k;
    }
    function usual() { return key(S.BACKGROUND) || "near-black"; }
    // Older copies of this script don't know Near-black, but they know its colour. To them "nothing picked" is Tint, unless the channel's settings say otherwise
    function wire(k) { return k === "near-black" ? GROUNDS[k].colour : k; }
    function before() { var k = low(S.BACKGROUND == null ? "" : S.BACKGROUND).trim(); return k !== "near-black" && key(k) || "tint"; } // what is usual to them
    /* The word for the hidden tag. An older copy reads what is usual to it as "nothing picked", but only when it is written as 0. Written by its name, that copy
       finds the tag wrong for ever, takes it out, and the two versions undo each other. So everything here is written the way the older copy would write it. */
    function word(k) { return k === before() ? "0" : wire(k).replace("#", "x"); }
    function now() { return look.ground || usual(); }
    function nameOf(k) { return has(GROUNDS, k) ? GROUNDS[k].name : k; }
    function code(k) { return has(GROUNDS, k) ? GROUNDS[k].colour || "" : k; }
    function css(c) { return "rgb(" + c.map(Math.round).join(",") + ")"; }
    function step(c, to, a) { return c.map(function (v) { return v + (to - v) * a; }); }
    function steps(c) { return { room: css(c) }; } // fields, buttons and menus are the same in every room: theme.css
    // A mode brings its own colours (theme.css); the room's Background is back when it ends
    function paint() {
      var k = trial || now(), none1 = !moded(), c = none1 && code(k), by = c && steps(rgb(c));
      body.classList.toggle("ll-tint", none1 && k === "tint"); body.classList.toggle("ll-matte", none1 && k === "matte");
      SHADES.forEach(function (n) { if (by) body.style.setProperty("--" + n, by[n]); else if (none1 || !rooms || !rooms.now() || !rooms.now().own) body.style.removeProperty("--" + n); });
      body.setAttribute("data-ll-ground", none1 ? k : "mode"); accent.paint();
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
    return { set: GROUNDS, fix: dim, bright: bright, wire: wire, word: word, before: before, sheet: sheet, cap: cap, key: key, now: now, usual: usual, nameOf: nameOf, code: code, rgb: rgb, hex: hex, dim: dim, css: css, step: step, paint: paint, light: light, preview: preview, picture: function () { return src; }, trying: function () { return trial; }, attempt: function (k) { if (trial === k) return; trial = k; paint(); } };
  })();

  /* ===== Accent: the room's second colour, on the wheel, on what is playing and in polls =====
     One value. All that has to be readable on it, in it or beside it is worked out from that, so any colour will do. A mode has its own in theme.css. */
  var accent = (function () {
    var SET = S.ACCENTS, trial = "", LEAST = 0.2, painted = "", rgb = ground.rgb, hex = ground.hex, step = ground.step, bright = ground.bright;
    function mix(a, b, t) { return a.map(function (v, i) { return v + (b[i] - v) * t; }); }
    function contrast(a, b) { a = bright(a) + 0.05; b = bright(b) + 0.05; return a > b ? a / b : b / a; }
    function until(c, to, from, good) { for (var a = from; a < 1; a += 0.02) { var x = step(c, to, a).map(Math.round); if (good(x)) return x; } return [to, to, to]; } // the first step towards black or white that is good enough
    function lift(c) { return bright(c) >= LEAST ? c : until(c, 255, 0, function (x) { return bright(x) >= LEAST; }); } // never too dark to be seen, and dark words can always be read on it
    function valid(v) { var m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/.exec(low(v == null ? "" : v).trim()); return m ? hex(lift(rgb(m[1].length === 3 ? "#" + m[1].replace(/./g, "$&$&") : "#" + m[1]))) : ""; }
    function key(v) { var k = low(v == null ? "" : v).trim(); if (has(SET, k)) return k; for (var n in SET) if (same(SET[n].name, k)) return n; return valid(k); }
    function usual() { return key(S.ACCENT) || Object.keys(SET)[0] || "#ffffff"; }
    function now() { return look.accent || usual(); }
    function nameOf(k) { return has(SET, k) ? SET[k].name : k; }
    function code(k) { return has(SET, k) ? valid(SET[k].colour) || "#ffffff" : k; }
    function words(c, on) { return until(c, 255, 0, function (x) { return on.every(function (b) { return contrast(x, b) >= 4.6; }); }); }
    function shades(c, room) { // room: the colour behind the words, as light as it gets there
      var ink = until(c, 0, 0.88, function (x) { return contrast(x, c) >= 4.7; }), deep = contrast(ink, step(c, 0, 0.2)) >= 4.5, hub = mix([13, 12, 12], c, 0.13), hover = mix(hub, c, 0.07), text = words(c, [room, hover]);
      return { lamp: hex(c), "lamp-ink": hex(ink), "lamp-dim": "rgba(" + c.map(Math.round) + ",.17)", "lamp-soft": hex(until(c, 0, 0.55, function (x) { return contrast(x, c) >= 4.6; })), "lamp-press": deep ? "rgba(0,0,0,.12)" : "rgba(255,255,255,.2)", "lamp-press2": deep ? "rgba(0,0,0,.2)" : "rgba(255,255,255,.34)",
        "lamp-pale": hex(step(c, 255, 0.78)), "lamp-text": hex(text), "lamp-hi": hex(step(text, 255, 0.5)), hub: hex(hub), "hub-hover": hex(hover), "hub-ring": hex(mix(hub, c, 0.16)) };
    }
    function value(n) { return getComputedStyle(body).getPropertyValue(n).trim(); }
    function paint() {
      var g = ground.trying() || ground.now(), k = trial || now(), m = moded(), sig = [k, g, m].join(), c, r, of, all, n, own = m && rooms.now() && rooms.now().own; if (own) sig += JSON.stringify(own.lamp); if (sig === painted) return;
      c = rgb(code(k)); r = g === "black" ? [0, 0, 0] : g === "tint" || g === "matte" ? rgb(GROUNDS.slate.colour) : rgb(ground.code(g)); all = shades(c, step(r, 255, 0.13));
      for (n in all) { root.style.setProperty("--" + n, all[n]); body.style.removeProperty("--" + n); }
      painted = sig; if (!m) return;
      if (own) { for (n in own.lamp) body.style.setProperty("--" + n, own.lamp[n]); return; }
      of = value("--lamp"); r = value("--panel"); if (!/^#.{6}$/.test(of)) { painted = ""; return; } if (of === all.lamp) return; // this mode has no accent of its own
      all = shades(rgb(of), step(/^#.{6}$/.test(r) ? rgb(r) : [40, 40, 50], 255, 0.13)); ["lamp-text", "lamp-hi", "lamp-pale"].forEach(function (n) { body.style.setProperty("--" + n, all[n]); });
    }
    return { set: SET, fix: lift, key: key, now: now, usual: usual, nameOf: nameOf, code: code, contrast: contrast, shades: shades, paint: paint, trying: function () { return trial; }, attempt: function (k) { if (trial === k) return; trial = k; paint(); } };
  })();

  /* ===== the room's own modes, made in "Make a mode…" =====
     A name, three colours and up to four picture links, never code. They are kept in the channel's message, in an invisible tag of their own beside the one below, because that is the one place that
     reaches everybody at once and every newcomer, without lines of letters in chat:
     <span class="rt-modes rt-m-ID-TIME-DATA rt-x-ID-TIME"></span>. rt-m is a mode, rt-x one that was deleted, TIME when that was, by CyTube's clock. For each ID the latest counts, so two people can save
     at once, and an open page can't bring back what was deleted. An earlier version leaves this tag where it is and knows nothing of these modes.
     What is in it comes from outside, like a code somebody pastes: proper() takes only what is a name, a colour or an https address. Everything else is as if it were not there. */
  function moded() { return rooms ? rooms.key() : look.mode; } // the mode this screen is dressed in: the room's, or the one being made here
  var rooms = (function () {
    var MARK = /\s*<span class="rt-modes[^"]*">\s*<\/span>/g, MOST = 12, NAME = 24, LINK = 400, SPACE = 12000, LEFT = 12, PICS = ["pic", "wheel", "side", "over"], HUES = ["bg", "card", "accent"], WHITE = [255, 255, 255];
    var all = bare(), other = [], out = null, trial = null, rev = 0, on = "", tryOver = el("div"); tryOver.id = "ll-over-try"; tryOver.hidden = true;
    var rgb = ground.rgb, hex = ground.hex, step = ground.step, bright = ground.bright;

    /* ----- what comes from outside ----- */
    function name(v) { // it goes through chat when the mode is switched on, so only what comes out of there as it went in
      var n = String(v == null ? "" : v).replace(/[^\p{L}\p{M}\p{N}\p{Extended_Pictographic}\uFE0F\u200D '\u2019&!?.,+-]/gu, " ").replace(/\s+/g, " ").trim();
      return /[\p{L}\p{N}\p{Extended_Pictographic}]/u.test(n) ? Array.from(n).slice(0, NAME).join("").trim() : "";
    }
    function link(v) { // an https address of an ordinary website, written out by the browser. What could end a text in a stylesheet is replaced by its number
      var t = String(v == null ? "" : v).trim(), u; if (!t || t.length > LINK) return "";
      try { u = new URL(t); } catch (e) { return ""; }
      if (!/^https:\/\//i.test(t) || u.protocol !== "https:" || u.username || u.password || !/^(?=.{4,253}$)([a-z0-9_-]+\.)+[a-z][a-z0-9-]*[a-z0-9]$/.test(u.hostname) || /\.(local|localhost|internal|lan|home|corp)$/.test(u.hostname)) return "";
      t = u.href.replace(/["'()<>\\`\s]/g, function (c) { return "%" + (256 + c.charCodeAt(0)).toString(16).slice(1).toUpperCase(); });
      return t.length > LINK || /[^\x21-\x7e]/.test(t) ? "" : t;
    }
    function hue(k, v) { var m = /^#?([0-9a-f]{6})$/i.exec(String(v == null ? "" : v).trim()); return m ? hex((k === "accent" ? accent : ground).fix(rgb("#" + low(m[1])))) : ""; }
    function proper(x) { // a mode with everything in it right, or null
      var o = { name: name(x && x.name) }; if (!o.name) return null;
      return HUES.every(function (k) { return o[k] = hue(k, x[k]); }) && PICS.every(function (k) { o[k] = link(x[k]); return o[k] || !x[k]; }) ? o : null;
    }
    function pack(d) { var t = [d.name].concat(HUES.map(function (k) { return d[k].slice(1); }), PICS.map(function (k) { return d[k].slice(8); })).join("\n").replace(/\n+$/, ""); return btoa(unescape(encodeURIComponent(t))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); }
    function unpack(s) {
      var t, x = {}; try { t = decodeURIComponent(escape(atob(s.replace(/-/g, "+").replace(/_/g, "/")))).split("\n"); } catch (e) { return null; }
      if (t.length < 4 || t.length > 8) return null; x.name = t[0]; HUES.forEach(function (k, i) { x[k] = t[i + 1]; }); PICS.forEach(function (k, i) { x[k] = t[i + 4] ? "https://" + t[i + 4] : ""; });
      return proper(x);
    }
    // a mode as one code, to hand to another room. The last four letters are worked out from the rest, so a code that was cut is noticed
    function check(s) { var h = 7; for (var i = 0; i < s.length; i++) h = Math.imul(h, 31) + s.charCodeAt(i) | 0; return ("000" + ((h >>> 0) % 1679616).toString(36)).slice(-4); }
    function code(d) { var s = pack(d); return "MODE1-" + s + check(s); }
    function decode(t) { var m = /(?:^|[^\w-])MODE1-([\w-]{12,4000})(?![\w-])/.exec(String(t == null ? "" : t).replace(/\s+/g, "")), s = m && m[1].slice(0, -4); return m && check(s) === m[1].slice(-4) ? unpack(s) : null; }

    /* ----- the other colours, worked out from the three -----
       The quietest words are white at two thirds. What lies behind them is taken at its lightest, which is where the picture is plain white: the cards, and what is on the picture, are then made only as thick as it takes */
    function lay1(c, a, on1) { return on1.map(function (v, i) { return v + (c[i] - v) * a; }); }
    function quiet(b) { return accent.contrast(lay1(WHITE, 0.66, b), b); }
    function least(a, good) { while (a < 1 && !good(a)) a = Math.min(1, a + 0.02); return Math.round(a * 100) / 100; }
    function worked(d) {
      var bg = rgb(d.bg), card = rgb(d.card), lamp = rgb(d.accent), dark = bg, seen, o = {}, worst = card, tint, lit, n;
      while (bright(dark) > 0.0036) dark = dark.map(function (v) { return v * 0.96; }); seen = lay1(dark, 0.74, WHITE); // what the pictures are dimmed with is never lighter than it is in Anime night, where the words on them were measured
      function thick(a, under) { a = least(a, function (x) { return quiet(lay1(WHITE, 0.08, lay1(card, x, under))) >= 4.7; }); /* 0.08: a field in it */ var c = lay1(card, a, under); if (bright(c) > bright(worst)) worst = c; return a; }
      var under = d.pic ? seen : bg; o.room = d.bg; o.panel = d.card; o.cardrgb = card.join(", "); o.dim = dark.map(Math.round).join(", ");
      o["a-see"] = thick(0.62, under); o["a-frost"] = thick(0.5, under); o["a-acrylic"] = thick(0.72, under); if (d.side || d.pic) o["a-side"] = thick(0.82, WHITE);
      for (tint = 0.17; tint > 0.06 && quiet(lay1(lamp, tint, worst)) < 4.9;) tint -= 0.01; lit = lay1(lamp, tint, worst);
      var menu = 0.1; while (menu > 0.02 && quiet(step(card, 255, menu * 1.8)) < 4.6) menu -= 0.01; o.menu = hex(step(card, 255, menu)); o.menu2 = hex(step(card, 255, menu * 1.8)); o.seg = hex(step(card, 255, menu * 2.7));
      var s = accent.shades(lamp, lit); s["lamp-dim"] = "rgba(" + lamp.map(Math.round) + "," + tint.toFixed(2) + ")";
      n = Math.min(quiet(worst), quiet(lit), accent.contrast(rgb(s["lamp-text"]), lit), accent.contrast(rgb(s["lamp-ink"]), lamp));
      return { vars: o, lamp: s, low: Math.floor(n * 10) / 10 };
    }

    /* ----- the list, and the tag ----- */
    function read(html) {
      var t = raw(html).replace(/^\s*<span class="rt-modes|"><\/span>\s*<span class="rt-modes|">\s*<\/span>$/g, " "), was = words(all), hit, f, o;
      t.split(/\s+/).forEach(function (w) {
        var m = /^rt-(?:m-([a-z0-9]{6,14})-([a-z0-9]{1,9})-([\w-]{12,4000})|x-([a-z0-9]{6,14})-([a-z0-9]{1,9}))$/.exec(w), i, at, d, a, e; if (!w) return;
        i = m && (m[1] || m[4]); at = m && parseInt(m[2] || m[5], 36); d = m && m[3] ? unpack(m[3]) : null;
        if (!m || m[3] && !d) { if (/^[\w-]{1,4000}$/.test(w) && other.indexOf(w) < 0) other.push(w); return; } // from a later version perhaps: it stays in the message as it is
        a = all[i]; e = { at: at, raw: m[3] || "", d: d }; if (!a || beats(e, a)) all[i] = e;
      });
      f = fit(all); live().forEach(function (i) { if (f.up.indexOf(i) < 0) delete all[i]; }); other = f.rest; hit = words(all) !== was;
      if (hit) build();
      if (out && (t + " ").indexOf(" " + word(out.id, out) + " ") >= 0) { o = out; out = null; clearTimeout(o.timer); o.then("", KEY + o.id); }
      else if (out && all[out.id] && beats(all[out.id], out)) fail(!out.raw ? "" /* two deleted it at once: it is gone, as wished */ : all[out.id].raw ? "Another moderator saved a new version of this mode. Save again to replace it with your changes." : GONE); // theirs stays. To go on sending this one would be a quarrel
      else if (out && out.raw && fit(withOut()).up.indexOf(out.id) < 0) fail(live().length >= MOST ? MANY : FULL);
      return hit;
    }
    var KEY = "r_", GONE = "This mode was deleted by another moderator. Your changes weren\u2019t saved.", MANY = "There are already " + MOST + " room modes. Delete one first.", FULL = "The channel message is full. Delete a mode or use shorter picture links.";
    function fail(no) { var o = out; out = null; clearTimeout(o.timer); o.then(no, KEY + o.id); }
    function beats(x, y) { return !x.raw !== !y.raw ? !x.raw : x.at !== y.at ? x.at > y.at : x.raw > y.raw; } // of two states of one mode: deleted is for good, whatever the clocks say (a new mode always gets a new ID). Otherwise the later one
    function words(l) { return Object.keys(l).sort().map(function (i) { return word(i, l[i]); }).join(" "); }
    function withOut() { var l = bare(); Object.keys(all).forEach(function (i) { l[i] = all[i]; }); if (out && !(l[out.id] && beats(l[out.id], out))) l[out.id] = out; return l; } // with what is being saved
    /* What there is room for, the same on every page whatever order things came in: the newest marks of deleted modes, then the newest modes, and in what is left of SPACE
       the words a later version may have written. Each of the three ends at the first that doesn't fit, so an old small one never stands in for a newer big one. Several moderators can save at once, and the message can be edited by hand, so more may arrive than one page would ever save */
    function fit(l) {
      var n = 40, ids = Object.keys(l).sort(function (a, b) { return l[b].at - l[a].at || (a < b ? -1 : 1); });
      function first(list, most, text) { var full = false; return list.slice(0, most).filter(function (x) { var w = text(x).length + 1; if (full || n + w > SPACE) { full = true; return false; } n += w; return true; }); }
      function word1(i) { return word(i, l[i]); }
      return { gone: first(ids.filter(function (i) { return !l[i].raw; }), LEFT, word1), up: first(ids.filter(function (i) { return l[i].raw; }), MOST, word1), rest: first(other.slice().sort(), 12, String) };
    }
    function word(i, e) { return e.raw ? "rt-m-" + i + "-" + e.at.toString(36) + "-" + e.raw : "rt-x-" + i + "-" + e.at.toString(36); }
    function tag() { // what belongs in the message. In the same order on every page, so that nobody writes it again only to sort it
      var l = withOut(), f = fit(l), ids = f.gone.concat(f.up).sort().map(function (i) { return word(i, l[i]); }).concat(f.rest);
      return ids.length ? '<span class="rt-modes ' + ids.join(" ") + '"></span>' : "";
    }
    function raw(html) { return (String(html || "").match(MARK) || []).join(""); }
    function live() { return Object.keys(all).filter(function (i) { return all[i].raw; }).sort(); }
    function build() {
      Object.keys(S.MODES).forEach(function (k) { if (S.MODES[k].data) delete S.MODES[k]; }); Object.keys(S.OVERLAYS).forEach(function (k) { if (S.OVERLAYS[k].of) delete S.OVERLAYS[k]; });
      live().slice(0, MOST).forEach(function (i) {
        var d = all[i].d, k = KEY + i, n = d.name, x = 2; while (taken(n)) n = Array.from(d.name).slice(0, NAME - 1 - String(x).length).join("").trim() + " " + x++; // two people gave the same name at once. Chat switches by name
        S.MODES[k] = entry1(d, n, k); if (d.over) S.OVERLAYS[k] = { name: n + " frame", about: "Belongs to " + n, picture: d.over, of: k };
      });
      rev++; var k = look.mode, o = look.over;
      if (o.indexOf(KEY) === 0) { if (!has(S.OVERLAYS, o)) setLook("over", "", lookAt.over, true, hearsay("over")); else setLook("over", o, lookAt.over, true, hearsay("over")); }
      if (k.indexOf(KEY) === 0) setLook("mode", has(S.MODES, k) ? k : "", lookAt.mode, true, hearsay("mode")); else if (body.classList.contains("ll")) menus();
      if (frame.modes) frame.modes();
    }
    function entry1(d, n, k) { return { name: n, overlay: d.over ? k : null, pictures: { backdrop: d.pic, wheel: d.wheel || d.pic, side: d.side || d.pic }, own: worked(d), data: d }; }
    function taken(n, but) { return same(n, "Everyday") || Object.keys(S.MODES).some(function (k) { return k !== but && same(S.MODES[k].name, n); }); }

    /* ----- saving ----- */
    function mine() { return named() && CLIENT.rank >= 2 && may("WHO_CAN_SWITCH_MODES"); }
    function cannot() { // why this person can't save one, in words, or ""
      return !mine() ? "Only moderators can save modes." : !S.REMEMBER_IN_MOTD ? "This room\u2019s settings keep the theme out of the channel message, so it can\u2019t save modes." :
        !window.hasPermission("motdedit") ? "You can\u2019t save modes yet. Ask an admin to set \u201CEdit MOTD\u201D to Moderator in Channel Settings \u2192 Permissions." : "";
    }
    // d: the mode, or null to delete it. then(what went wrong, key) comes once the room has it
    function put(key1, d, then) {
      var i = key1 ? key1.slice(KEY.length) : Date.now().toString(36) + Math.random().toString(36).slice(2, 4), was = all[i], no = cannot(), t, l; if (no) return then(no); if (out) return then("Still saving the last change. Try again in a moment.");
      if (key1 && !(was && was.raw)) return d ? then(GONE) : then("", key1); // somebody else has deleted it meanwhile
      if (d && !(d = proper(d))) return then("This mode has an error. Check its settings and try again."); if (d && taken(d.name, key1)) return then("There is already a mode with this name.");
      if (d && !(was && was.raw) && live().length >= MOST) return then(MANY);
      var o = out = { id: i, at: Math.max(Math.floor(clock()), was ? was.at + 1 : 1), raw: d ? pack(d) : "", then: then }; t = tag(); l = withOut();
      if (d && (fit(l).up.length < Object.keys(l).filter(function (x) { return l[x].raw; }).length || untag(CHANNEL.motd).length + lookTag().length + t.length > 20000)) { out = null; return then(FULL); }
      o.timer = setTimeout(function () { if (out === o) fail("Couldn\u2019t save the change to the room. Try again."); }, 8000); write(untag(CHANNEL.motd));
    }

    /* ----- putting one on this screen ----- */
    var SLOTS = ["backdrop", "banner", "corner", "wheel", "side"], VARS = ["room", "panel", "cardrgb", "dim", "a-see", "a-frost", "a-acrylic", "a-side", "menu", "menu2", "seg"];
    function key() { return trial ? "*" + rev : look.mode; }
    function now() { return trial || S.MODES[look.mode]; }
    function dress() {
      var m = now(), art = m && m.pictures || {}, own = m && m.own, to = trial ? "" : look.mode, c;
      if (on) body.classList.remove("ll-mode-" + on); on = to; if (to) body.classList.add("ll-mode-" + to); body.classList.toggle("ll-own", !!own);
      SLOTS.forEach(function (slot) { var p = art[slot] || slot !== "banner" && slot !== "corner" && art.picture; if (p) body.style.setProperty("--art-" + slot, "url(" + JSON.stringify(p) + ")"); else body.style.removeProperty("--art-" + slot); });
      VARS.forEach(function (n) { var v = own && own.vars[n]; if (v != null) body.style.setProperty("--" + n, v); else body.style.removeProperty("--" + n); });
      c = getComputedStyle(body); [["backdrop", "room"], ["wheel", "wheel"], ["side", "side"]].forEach(function (x) { body.classList.toggle("ll-pic-" + x[1], !!m && /url\(/.test(c.getPropertyValue("--art-" + x[0]))); });
      if (art.backdrop || art.picture) body.style.setProperty("--mid", ".74"); else body.style.removeProperty("--mid"); // a drawing of the theme's own needs less: see theme.css
      tryOver.hidden = !(trial && trial.over); tryOver.style.backgroundImage = trial && trial.over ? "url(" + JSON.stringify(trial.over) + ")" : ""; body.classList.toggle("ll-trying", !tryOver.hidden);
      if (!tryOver.hidden && over.parentNode && tryOver.parentNode !== over.parentNode) over.parentNode.append(tryOver);
      ground.paint(); wheel.repaint("colours");
    }
    function attempt(d) { // the one being made, on this screen only; null = the room's again
      d = d && proper($.extend({}, d, { name: "x" })); if (!d && !trial) return null; trial = d ? entry1(d, d.name, null) : null; if (trial) trial.over = d.over; rev++; dress(); return trial && trial.own;
    }
    return { MARK: MARK, NAME: NAME, key: key, now: now, read: read, tag: tag, raw: raw, settled: function (html) { return raw(html).trim() === tag(); }, any: function () { return !!live().length; }, list: function () { return Object.keys(S.MODES).filter(function (k) { return !!S.MODES[k].data; }); },
      is: function (k) { return String(k).indexOf(KEY) === 0; }, stale: function (html) { var m = /class="ll-keep[^"]* ll-m-(\w+)/.exec(html || ""); return !!m && m[1].indexOf(KEY) === 0 && !has(S.MODES, m[1]); } /* the look still names one that was deleted */, name: name, link: link, hue: hue, proper: proper, code: code, decode: decode, pack: pack, worked: worked, taken: taken, mine: mine, cannot: cannot, put: put, dress: dress, attempt: attempt, trying: function () { return !!trial; } };
  })();
  /* The channel message is the one thing an unattended room keeps, so the mode, the Background, the accent and the look of the wheel are tucked in there as an invisible tag:
     <span class="ll-keep ll-m-anime ll-o-show ll-g-plum-... ll-a-blue-... ll-f-close-... ll-t-..."></span>, with the time each was switched. Only people
     CyTube allows to edit the message can write it, and several of them may be here at once:
     - They take turns, and whoever finds the right tag already there does nothing.
     - If two disagree, the later switch wins on both screens, so they can't keep undoing each other.
     - CyTube can only replace the whole message. If somebody's edit slips in just before mine lands, my own copy coming
       back tells me so, and I put their words back at once. */
  var TAG = /\s*<span class="ll-keep[^"]*">\s*<\/span>/g, keepTimer, writes = [], same3 = [], letGo = false, mineOut = null, oldTexts = [];
  function untag(html) { return String(html || "").replace(TAG, "").replace(rooms.MARK, ""); }
  function tagged(html) {
    var t = /class="ll-keep([^"]*)"/.exec(html || ""); if (!t) return null;
    var m = / ll-m-(\w+)/.exec(t[1]), o = / ll-o-(\w+)/.exec(t[1]), g = / ll-g-(\w+)-(\w+)/.exec(t[1]), a = / ll-a-(\w+)-(\w+)/.exec(t[1]), f = / ll-f-(\w+)-(\w+)/.exec(t[1]), w = / ll-t-(\w+)-(\w+)/.exec(t[1]);
    o = o ? overKey(o[1]) : ""; function hue(c1, x) { var k = c1.key(x.replace(/^x(?=.{6}$)/, "#")); return k === c1.usual() ? "" : k; } // "0": an older copy of this script, and what is usual there
    return { mode: m && has(S.MODES, m[1]) ? m[1] : "", over: has(S.OVERLAYS, o) ? o : "", ground: g ? hue(ground, g[1] !== "0" ? g[1] : ground.before()) : "", accent: a ? hue(accent, a[1]) : "", face: f ? hue(wface, f[1]) : null, at: { mode: w ? parseInt(w[1], 36) : 1, over: w ? parseInt(w[2], 36) : 1, ground: g ? parseInt(g[2], 36) || 0 : 0, accent: a ? parseInt(a[2], 36) || 0 : 0, face: f ? parseInt(f[2], 36) || 0 : 0 } };
  }
  /* A colour that was picked stays in the tag also when it is the usual one, with its time: an older copy can have another usual one, and a page that missed the
     switch learns of it. Without that, one page takes the tag out and the other puts it back */
  function worth() { return !!(firm.mode.key || firm.over.key || firm.ground.key || firm.accent.key || firm.ground.at || firm.accent.at || firm.face.at); }
  // an older copy with nothing of its own to keep takes the whole tag out, an accent and Tint with it: that isn't somebody's wish
  function bare1() { var g = firm.ground; return !firm.mode.key && !firm.over.key && (!g.at || (g.key || ground.usual()) === ground.before()); }
  function lookTag() {
    var m = firm.mode, o = firm.over, g = firm.ground, a = firm.accent, f = firm.face, tag = worth() ? '<span class="ll-keep' + (m.key ? " ll-m-" + m.key : "") + (o.key ? " ll-o-" + o.key : "") + (g.at ? " ll-g-" + ground.word(g.key || ground.usual()) + "-" + g.at.toString(36) : "") + (a.at ? " ll-a-" + (a.key || accent.usual()).replace("#", "x") + "-" + a.at.toString(36) : "") + (f.at ? " ll-f-" + (f.key || wface.usual()) + "-" + f.at.toString(36) : "") + " ll-t-" + m.at.toString(36) + "-" + o.at.toString(36) + '"></span>' : "";
    return tag;
  }
  // The words, the look and the room's own modes. CyTube cuts the message at 20,000 characters. Where not all of it fits, the modes come before the look: a look is chosen again with one press
  function withTag(text) {
    var l = letGo || !inStep ? (String(CHANNEL.motd || "").match(TAG) || []).join("") : lookTag(), m = rooms.tag(), n = 20000 - text.length;
    return l.length + m.length <= n ? text + l + m : m.length <= n ? text + m : l.length <= n ? text + l : text;
  }
  function savers() { var n = CHANNEL.perms ? CHANNEL.perms.motdedit : 3; return runners().filter(function (k) { return same(k, CLIENT.name) || rankOf(k) >= n; }); }
  function remember() {
    clearTimeout(keepTimer);
    if (S.REMEMBER_IN_MOTD) keepTimer = setTimeout(save, 1200 + 900 * Math.max(0, savers().indexOf(low(CLIENT.name || ""))));
  }
  function save() {
    if (!inStep || !named() || !window.hasPermission("motdedit")) return;
    var t = tagged(CHANNEL.motd), text = untag(CHANNEL.motd), now = performance.now();
    var m = firm.mode.key, o = firm.over.key, g = firm.ground.key, a = firm.accent.key, f = firm.face; // never hearsay
    if (rooms.settled(CHANNEL.motd) && !rooms.stale(CHANNEL.motd) && (letGo || (t ? t.mode === m && t.over === o && t.ground === g && t.accent === a && (f.at ? t.face === f.key : t.face === null) : !worth()))) return;
    if (withTag(text) === text && !t && !rooms.raw(CHANNEL.motd) || withTag(text) === CHANNEL.motd) return; // too long to hold it
    /* The same message three times within ten minutes: somebody keeps undoing it. Then it is left alone until the look or the words change, or the first of the three is ten minutes old */
    var full1 = withTag(text); same3 = same3.filter(function (x) { return x.full === full1 && now - x.at < 600000; }); if (same3.length >= 3) { keepTimer = setTimeout(save, 600050 - (now - same3[0].at)); return; }
    writes = writes.filter(function (w) { return now - w < 60000; });
    if (writes.length >= 20) { keepTimer = setTimeout(save, 60050 - (now - writes[0])); return; } // never a runaway
    write(text);
  }
  function write(text) {
    var full = withTag(text);
    writes.push(performance.now()); same3.push({ full: full, at: performance.now() }); mineOut = { text: text, full: full, at: performance.now(), theirs: null };
    socket.emit("setMotd", { motd: full });
  }
  function heardMotd(html, was) {
    rooms.read(html); // before the look, which may name one of them
    var text = untag(html), wasText = untag(was), t = tagged(html), out0 = mineOut;
    if (oldTexts.indexOf(wasText) < 0) { oldTexts.push(wasText); if (oldTexts.length > 30) oldTexts.shift(); }
    if (text !== wasText) letGo = false;
    else if (!t && tagged(was) && !out0 && savers().length > 1 && !bare1()) letGo = true; // another of us took it out on purpose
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
    else if (m.kind === "accent") p.append(who, " set the accent to " + accent.nameOf(m.key));
    else if (m.kind === "face") p.append(who, " set the wheel to " + wface.nameOf(m.key));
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
  var prefs = $.extend({ sound: S.SOUND_ON, volume: S.SOUND_VOLUME, auto: S.OPENS_FOR_EVERYONE, face: S.WHEEL_LOOK, once: true }, load("prefs", {}));
  if (!has(LEVELS, prefs.volume)) prefs.volume = has(LEVELS, S.SOUND_VOLUME) ? S.SOUND_VOLUME : "normal";
  var sound = (function () {
    var ac = null, hiss = null, taps = null, out1, asked = 0, clicks = 0, trouble = "", mark = null;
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
      ready();
    }
    // The clicks are worked out once, beforehand, from light to heavy, and then played like a recording. Put together on the spot, a click
    // that comes late (a busy page, or a clock that runs behind) has lost its loud beginning; a recording that comes late is late, but whole.
    var STEPS = 12, KINDS = 3, SLOT = 0.14;
    function ready() {
      taps = null;
      var mine = ac, to = out1, Off = window.OfflineAudioContext || window.webkitOfflineAudioContext; if (!Off) return;
      try {
        var off = new Off(1, Math.ceil(ac.sampleRate * SLOT * (STEPS + 1) * KINDS), ac.sampleRate);
        off.oncomplete = function (e) { if (ac === mine) taps = e.renderedBuffer; };
        ac = off; out1 = off.destination;
        for (var i = 0; i < (STEPS + 1) * KINDS; i++) knock(i * SLOT, Math.floor(i / KINDS) / STEPS);
        ac = mine; out1 = to;
        var p = off.startRendering(); if (p && p.catch) p.catch(function () {});
      } catch (e) { ac = mine; out1 = to; trouble = String(e); }
    }
    // a flap slapping past a peg: a sharp click, a woody knock, and more weight as the wheel slows
    function knock(t, slow) { var v = CLACK; noise(t, 2600 - 900 * slow, 1.2, (0.5 + 0.35 * slow) * v, 0.028 + 0.02 * slow); tone(t, 420 - 130 * slow, (0.22 + 0.3 * slow) * v, 0.05 + 0.05 * slow, "triangle", 0.001, 160); }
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
      // for finding out why somebody hears nothing: ROOM_THEME.sound.info()
      info: function () { return { wanted: !!prefs.sound, volume: prefs.volume, state: ac ? ac.state : "never started", running: on(), clock: ac ? +ac.currentTime.toFixed(2) : null, rate: ac ? ac.sampleRate : null, clicksMade: clicks, readyMade: !!taps, pressed: navigator.userActivation ? navigator.userActivation.hasBeenActive : "unknown", trouble: trouble }; },
      clack: function (slow) {
        if (!on()) return;
        clicks++; if (!taps) return knock(soonest(), slow);
        var s = ac.createBufferSource(); s.buffer = taps; s.connect(out1); s.start(soonest(), (Math.round(slow * STEPS) * KINDS + Math.floor(Math.random() * KINDS)) * SLOT, SLOT - 0.005);
      },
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
  var PAL = { lamp: [255, 255, 255], dark: [0, 0, 0], ink: [245, 245, 247] }; // the first two follow the accent, read from the page before anything is drawn, so a mode can change them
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
            // light on the slice at the pointer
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

  /* ===== the wheel ===== */
  var wheel = (function () {
    var box = el("section"), faceK = wface.now() /* the look it is drawn in */, open = false, byItself = false, view = null, closer, raf, last = 0, tellTimer;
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
    // how loud: this screen's own business, nobody else hears about it
    var LOUD = { off: "Off", quiet: "Quiet", normal: "Normal", loud: "Loud" };
    function loudness() { return prefs.sound ? prefs.volume : "off"; }
    function sample() { [0, 110, 260].forEach(function (ms, i) { setTimeout(function () { sound.clack(i / 2); }, ms); }); }
    var vol = choices("ll-vol", "Sound of the wheel", Object.keys(LOUD), function (k) { return LOUD[k]; }, loudness, function (k) {
      prefs.sound = k !== "off"; if (prefs.sound) prefs.volume = k; store("prefs", prefs); sound.wake(); sound.level(); setTimeout(sample, 60); api.refresh();
    });
    vol.hidden = true; vol.addEventListener("keydown", function (e) { if (e.key === "Escape") { e.stopPropagation(); vol.hidden = true; api.refresh(); soundB.focus(); } });
    var soundBox = el("div", "ll-sound"); soundBox.append(soundB, vol);
    var faceBs = choices("ll-faces", "Look of the wheel, for the whole room", Object.keys(FACES), function (k) { return FACES[k].name; }, function () { return faceK; }, function (k) { switchLook("face", k); });
    [].forEach.call(faceBs.children, function (b) { b.title = "How the wheel looks, for the whole room"; });
    top.append(closeB, soundBox, faceBs); face.setAttribute("aria-hidden", "true");
    ticket.hidden = true; ticket.setAttribute("role", "status");
    disc.append(face, hub); arena.append(top, disc, passing, ticket);

    /* the list everyone builds */
    var side = el("div", "ll-picks"), ptop = el("div", "ll-ptop"), h2 = el("h2"), clearB = button("ll-text", "Clear all", function () { fresh(); undo = titles(); say(WHEEL + " cleared the wheel"); api.refresh(); }), sub = el("p", "ll-sub");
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
    function fresh() { leaving = null; if (view && view.done) { view = null; ticket.hidden = true; clearTimeout(closer); } } // your own edit puts the result away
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

    // closes only once chat has taken the line. If it doesn't, the wheel stays, with the buttons back and the reason beside them. It stays as well when the person goes on with the picks meanwhile
    var leaving = null;
    function offAndClose(name, acts, b) {
      if (find(name) < 0) return api.close(); // somebody else was quicker
      var me = leaving = {}, held = [].filter.call(acts.querySelectorAll("button"), function (x) { return !x.disabled && x !== acts.lastChild; }), text = b.textContent; // "Done" still works
      held.forEach(function (x) { x.disabled = true; }); b.textContent = "Taking it off\u2026"; api.tell(""); api.refresh();
      say(enc(WHEEL + " took " + name + " off the wheel"));
      function back() { held.forEach(function (x) { x.disabled = false; }); b.textContent = text; api.refresh(); }
      (function ready() {
        if (leaving !== me) return back();
        if (find(name) < 0) return api.close();
        if (waiting || out.length) return setTimeout(ready, 80);
        leaving = null; back();
        if (!tell.textContent) api.tell("It is still on the wheel."); // otherwise chat has said why
        var by = acts.isConnected && ticket.querySelector(".ll-by"); if (by) { by.setAttribute("role", "status"); by.textContent = tell.textContent; } // on a phone the line under the list is out of sight
      })();
    }

    function turning() { return !!spin && !spin.done; }
    // "off": take this one off and spin what's left, in a single line
    function go(off) {
      if (!may("WHO_CAN_SPIN") || turning() || api.busy || swapping || leaving) return;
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
      var w = arena.clientWidth, h = arena.clientHeight, f = FACES[faceK], u = Math.max(0.1, Math.min(w / f.needs[1], h / 1080)), d = Math.min(window.devicePixelRatio || 1, 2 / u), spare = h - 1080 * u;
      area = { u: u, w: w, h: h, d: d, x: Math.min(Math.max((w - 1440 * u) / 2, -f.needs[0] * u), w - (f.needs[0] + f.needs[1]) * u), y: f.middle ? spare / 2 : Math.min(spare, Math.max(spare / 2, 60)) };
      face.width = Math.round(w * d); face.height = Math.round(h * d);
      box.style.setProperty("--u", u + "px"); box.style.setProperty("--ox", area.x + "px"); box.style.setProperty("--oy", area.y + "px");
    }
    function rgb(name, def) { var m = /^#(..)(..)(..)$/.exec(getComputedStyle(box).getPropertyValue(name).trim()); return m ? m.slice(1).map(function (x) { return parseInt(x, 16); }) : def; }
    // fits the names and has their pictures made, unless that is already done for exactly these
    function fitNames(list, wait) {
      PAL.lamp = rgb("--lamp", PAL.lamp); PAL.dark = rgb("--lamp-ink", PAL.dark);
      var key = faceK + PAL.dark + "\n" + list.join("\n"); if (key === laid && !stale) return;
      if (key !== laid) F.heat = []; laid = key; laidAt = performance.now(); stale = false; F.names = list.slice(); FACES[faceK].lay(c, F.names, wait);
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
        var t = ran(view, now), a = angleAt(view.route, t);
        F.step = Math.max(0, a - angleAt(view.route, t - 1 / 60));
        for (i = Math.min(n - 1, Math.floor(Math.max(0, a - F.turn) / (TAU / n))); i > 0; i--) F.heat[(under(a, n) + i) % n] = 1; // every name that went by lights, even between two frames
        F.turn = a; moving = true;
        if (under(a, n) !== hot) { hot = under(a, n); sound.clack(Math.pow(KIT.clamp(t / view.route.secs), 2)); if (FACES[faceK].caption) passingName(F.names[hot]); }
      }
      for (i = 0; i < n; i++) { h = i === hot ? 1 : calm.matches ? 0 : near(F.heat[i] || 0, 0, 7, dt); if (h !== F.heat[i]) moving = true; F.heat[i] = h; }
      var r = near(F.rest, going ? 0 : 1, 6, dt), w = near(F.won, view && view.done ? 1 : 0, 6, dt);
      if (calm.matches) { r = 1; w = view && view.done ? 1 : 0; }
      if (r !== F.rest || w !== F.won) moving = true; F.rest = r; F.won = w;
      var q = area.d * area.u; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, face.width, face.height); c.globalAlpha = 1; c.setTransform(q, 0, 0, q, area.x * area.d, area.y * area.d);
      FACES[faceK].draw(c, F);
      if (moving) wake();
    }
    function passingName(t) { passing.className = "ll-passing"; fill(passing, el("span", "", t)); }
    function quiet(t) { passing.className = "ll-passing ll-quiet"; passing.textContent = t; }
    // the winner's name as large as the panel allows, with everything under it still in view
    function fit() {
      var name = ticket.querySelector("strong"), t = FACES[faceK].title, u = area.u; if (!name) return;
      for (var s = t.max; s >= t.min; s -= 2) { name.style.fontSize = s * u + "px"; if (name.offsetHeight <= t.high * u && name.scrollWidth <= name.clientWidth + 1 && ticket.offsetHeight <= area.h - 80 * u) break; }
    }
    function showTicket(s) {
      var inner = el("div"), acts = el("div", "ll-acts"), foot = el("div", "ll-foot"), mineToSpin = may("WHO_CAN_SPIN"), mineToTake = may("WHO_CAN_EDIT_THE_WHEEL"), at = find(s.name), left = picks.length - (find(s.name) >= 0 ? 1 : 0);
      if (mineToSpin) {
        acts.append(button("btn btn-primary", "Spin again", function () { go(); }));
        if (mineToTake && find(s.name) >= 0 && left >= 2) acts.append(button("btn", "Take it off and spin again", function () { go(s.name); }));
      }
      if (mineToTake && find(s.name) >= 0) { var off = button("btn", "Take it off and close", function () { offAndClose(s.name, acts, off); }); acts.append(off); }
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
        leaving = null; open = false; box.hidden = true; vol.hidden = true; place(function () { body.classList.remove("ll-wheel-on"); }); clearTimeout(closer); cancelAnimationFrame(raf); raf = 0;
        if (!turning()) { view = null; ticket.hidden = true; }
        settle();
      },
      show: function (s) { api.busy = false; view = s; sound.check(); s.route = route(s.plan, s.names.length, FACES[faceK]); ticket.hidden = true; undo = null; clearTimeout(closer); if (!open && (prefs.auto || s.mine)) api.open(!s.mine); else api.refresh(); if (open && FACES[faceK].caption && !calm.matches) passingName(s.names[Math.max(0, hot)]); },
      // the other look, on this screen (setLook calls it when the room switches), also in the middle of a spin: same winner, same second
      face: function (k) {
        if (!has(FACES, k) || k === faceK) return;
        FACES[faceK].drop(); laid = null; stale = "colours"; // the other look's pictures are let go
        faceK = k; if (view) view.route = route(view.plan, view.names.length, FACES[k]);
        area.w = 0; api.refresh();
      },
      now: function () { return { face: faceK, names: F.names.slice(), turn: F.turn, route: view && view.route, going: going, done: !!view && !!view.done, unblurred: KIT.todo }; },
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
        $(".ll-open-wheel b").text(picks.length || ""); $(".ll-open-wheel").attr("aria-label", "Wheel" + (picks.length ? ": " + count(picks.length, "pick") : ""));
        if (!open) return ahead();
        var e = shown(), n = picks.length + pending.length, busy = turning() && view === spin, can = may("WHO_CAN_SPIN"), edit = may("WHO_CAN_EDIT_THE_WHEEL"), done = view && view.done;
        var heard = sound.state(), stuck = heard === "blocked", say0 = stuck ? "Click for sound" : "Sound " + (prefs.sound ? (prefs.volume === "normal" ? "on" : prefs.volume) : "off");
        if (soundB.textContent !== say0) fill(soundB, [icon(prefs.sound && !stuck ? "sound" : "mute"), say0]);
        soundB.classList.toggle("ll-stuck", stuck); soundB.title = stuck ? "Your browser is keeping this page silent. Click here to allow the wheel's sound." : "How loud the wheel is"; soundB.setAttribute("aria-expanded", !vol.hidden);
        vol.mark(); faceBs.mark(); faceBs.hidden = !may("WHO_CAN_SWITCH_OVERLAYS"); Object.keys(FACES).forEach(function (k) { box.classList.toggle("ll-look-" + k, k === faceK); });
        hub.textContent = api.busy ? "\u2026" : "Spin"; hub.disabled = !can || busy || api.busy || swapping || !!leaving || n < 2; hub.tabIndex = done ? -1 : 0; hub.setAttribute("aria-label", "Spin the wheel for everyone");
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
        else if (busy && calm.matches) quiet("Picking\u2026"); else if (busy && !FACES[faceK].caption) quiet("");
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
  var side = el("aside"), deck = el("div"), stage = el("div"), cards = {}, panel = { open: true, tab: "next", tv: false, layout: "stack", surface: "frost", low: "", split: 0.5 }, SURFACES = [["see", "See-through"], ["frost", "Frost"], ["acrylic", "Acrylic"]];
  /* Two layouts, each person's own choice. TABS: one part at a time. STACK: Up Next on top, always in sight, and one card below it with Lists, Station or Chat (panel.low).
     A narrow or low window has tabs, whatever was chosen. They are the same parts in another order (lay, below), and the video is never touched */
  var small = window.matchMedia("(max-width: 760px), (max-aspect-ratio: 1/1), (max-height: 560px)"), stacked = false;
  function beside() { return !small.matches; } // both layouts: the column beside the video, with the poll and the people under it
  function cur() { return stacked ? panel.low : panel.tab; }
  function onTab(v) { return cur() === v || stacked && v === "next"; }
  function seen(v) { return panel.open && onTab(v); }
  side.id = "ll-side"; deck.id = "ll-deck"; stage.id = "ll-stage"; side.setAttribute("aria-label", "Up Next and chat"); stage.append(el("p"));
  (function (was) { if (was && typeof was === "object") { panel.open = was.open !== false; panel.tab = typeof was.tab === "string" ? was.tab : "next"; panel.tv = !!was.tv; if (was.layout === "tabs") panel.layout = "tabs"; if (typeof was.low === "string") panel.low = was.low; if (was.split >= 0.25 && was.split <= 0.75) panel.split = +was.split; }
    // the surface has a place of its own: an earlier version open in another tab writes "panel" anew, without it. Where only "panel" has one (the first l5), it moves over, once
    var known = function (v) { return SURFACES.some(function (x) { return x[0] === v; }); }, own = load("surface", null); if (known(own)) panel.surface = own; else if (was && known(was.surface)) { panel.surface = was.surface; store("surface", panel.surface); }
  })(loadAll("panel"));
  try { ["panels", "grow"].forEach(function (k) { localStorage.removeItem(THEIRS + k); }); } catch (e) { /* private window */ } // what the old layout kept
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
    clearTimeout(settling); settling = setTimeout(function () { if (window.handleVideoResize) handleVideoResize(); if (window.SCROLLCHAT && seen("chat")) scrollChat(); }, 360);
  }

  /* ===== Up Next, from CyTube's messages and never from the rows on the page: those come later, and are away for a moment while they move ===== */
  var up = (function () {
    var u = { line: [], cur: 0, had: {}, came: {} }, clip = null, asked1 = -1e9, unsure1 = null, short1 = 0;
    function entry1(x) { var m = x.media || {}; return { uid: x.uid, key: m.type + ":" + m.id, by: String(x.queueby || ""), temp: !!x.temp, secs: +m.seconds || 0, title: String(m.title || "") }; }
    function at(uid) { for (var i = 0; i < u.line.length; i++) if (u.line[i].uid === uid) return i; return -1; }
    function put(x, after1) { if (after1 === "append") return void u.line.push(x); var i = after1 === "prepend" ? 0 : at(after1) + 1; u.line.splice(i || after1 === "prepend" ? i : u.line.length, 0, x); }
    function heardClip(d) { if (!d) return; if (!clip) unsure1 = null; clip = { secs: +d.seconds || clip && clip.secs || 0, at: +d.currentTime || 0, heard: performance.now() }; if (left1() > 12) unsure1 = null; }
    function left1() { return clip.secs - clip.at - (performance.now() - clip.heard) / 1000; }
    function now2(n) { if (n !== u.cur) clip = null; /* what is known is about the one before */ u.cur = n; u.had[n] = performance.now(); }
    u.at = at; u.left = function () { var q = u.line[at(u.cur)]; return q && q.secs && clip ? Math.max(0, left1()) : null; }; // seconds left of what is playing, or null if nobody can say
    /* CyTube takes a video out first and then looks for the one it should go behind. If that one has just left, the moved one is gone for everybody, and nobody is told.
       And one that stays in the list when it has ended is no better: the moved one is then before what plays now, and never has its turn.
       So a video goes behind what is playing only if that isn't about to end. How far it is, CyTube says every few seconds. A stream without a length has no end to wait for,
       and nothing waits longer than that for one and the same video: 8 s if nobody says how far it is, 20 s if it should have ended long ago.
       A room can play short ones over and over: half of one is enough then, but never less than 3 s, the time a move may take. For those that are shorter still it waits 45 s in all, whatever plays, and then goes ahead */
    u.lasts = function () {
      var q = u.line[at(u.cur)], t = performance.now(); if (!q) return false; if (!q.secs) return true; if (clip && left1() > (q.temp ? 12 : Math.max(3, Math.min(12, q.secs / 2)))) { unsure1 = null; short1 = 0; return true; }
      if (!unsure1 || unsure1.uid !== u.cur) unsure1 = { uid: u.cur, at: t }; if (q.temp || q.secs >= 24) short1 = 0; else if (!short1) short1 = t; if (short1 && t - short1 > 45000) { short1 = 0; return true; } return t - unsure1.at > (clip ? 20000 : 8000);
    };
    u.missed = function (uid) { var i = at(uid); return i >= 0 && i < at(u.cur) && !u.had[uid]; }; // it is before what is playing and hasn't had its turn
    u.ask = function () { if (performance.now() - asked1 <= 65000) return false; asked1 = performance.now(); socket.emit("requestPlaylist"); return true; }; // the whole list. CyTube gives it once a minute
    u.listen = function () { // before anybody else here does, so that everything below finds it up to date
      [].forEach.call((id("queue") || side).children, function (li) { var m = $(li).data("media"), n = +(/pluid-(\d+)/.exec(li.className) || [])[1]; if (m) u.line.push(entry1({ uid: n, media: m, temp: li.classList.contains("queue_temp"), queueby: (li.getAttribute("title") || "").replace(/^Added by: /, "") })); }); now2(+window.PL_CURRENT || 0);
      after("playlist", function (all) { u.line = (all || []).map(entry1); }); after("changeMedia", heardClip); after("mediaUpdate", heardClip); after("setCurrent", now2);
      after("queue", function (d) { u.came[d.item.uid] = performance.now(); put(entry1(d.item), d.after); }); after("delete", function (d) { var i = at(d.uid); if (i >= 0) u.line.splice(i, 1); }); after("moveVideo", function (d) { var i = at(d.from); if (i >= 0) put(u.line.splice(i, 1)[0], d.after); }); after("setTemp", function (d) { var i = at(d.uid); if (i >= 0) u.line[i].temp = !!d.temp; });
      var err = Callbacks.errorMsg; Callbacks.errorMsg = function (d) { if (d && d.code === "REQ_PLAYLIST_LIMIT_REACHED" && performance.now() - asked1 < 10000) return; err.apply(this, arguments); /* the page asked, not the person */ };
    };
    return u;
  })();

  /* ===== connected folders: everything that can be decided without a screen, a clock or a network =====
     Nothing in here knows a site, reads the time or changes what it is given; it answers with something new. Tests: test/folders-core.js

     A connected folder as it is saved beside the lists, in "sources" of our part of the database:
     { id: random key, list: name of the list, name, site, tried, ok: times, state, n: files in the folder, many: [gone, of] while the question about them waits, who: whose check is going on,
       files: { id of the file: [hash of its link, hash of its place and name, missing since] } }
     A file stays in "files" when somebody takes its video out of the list by hand, so that it isn't added again. */
  var foldersCore = (function () {
    var DAY = 86400000, HOUR = 3600000, MINUTE = 60000, MOST = 5000, PART = 200, LONG = 1000, KEY = /^[0-9a-f]{32}$/, FILE = /^[\w-]{1,64}$/;
    var CODES = ["busy", "enough", "failed", "incomplete", "locked", "no", "no-premium", "no-token", "not-a-folder", "not-allowed", "not-found", "not-yours", "slow-down", "stopped", "too-big", "too-soon", "unreachable", "later"];
    var byName = new Intl.Collator(undefined, { numeric: true, sensitivity: "base" });

    function has(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
    function bare() { return Object.create(null); }
    function plain(x) { return !!x && typeof x === "object" && !Array.isArray(x); }
    function whole(x, most) { return typeof x === "number" && x >= 0 && x <= most && Math.floor(x) === x; }
    function neat(t) { return String(t).replace(/[\u0000-\u001f\u007f-\u009f\u200e\u200f\u2028-\u202e\u2066-\u2069]/g, " ").replace(/\s+/g, " ").trim().slice(0, 200); }
    function hash(t) { // 53 bits: enough to find a link again, no secret
      var a = 0xdeadbeef, b = 0x41c6ce57, i, c; for (i = 0; i < t.length; i++) { c = t.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); }
      a = Math.imul(a ^ a >>> 16, 2246822507) ^ Math.imul(b ^ b >>> 13, 3266489909); b = Math.imul(b ^ b >>> 16, 2246822507) ^ Math.imul(a ^ a >>> 13, 3266489909); return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36);
    }
    function spotOf(f) { return hash(f.path + "/" + f.name); }
    function order(a, b) { return byName.compare(a.path, b.path) || byName.compare(a.name, b.name) || (a.id < b.id ? -1 : 1); }

    /* ----- talking to the script ----- */
    function ask(id, what, fields) { return JSON.stringify(Object.assign({ cytubeFolders: 1, to: "script", id: id, ask: what }, fields)); }
    function open(id, what, now) { return { id: id, ask: what, heard: now, parts: [], got: 0, first: null }; }
    /* A message that came in while the question "o" was open. null: it isn't for us, or nonsense that anybody may have sent. Otherwise
       { open } to go on with, and with it perhaps progress: { now, of } and, while the folder is read, { found, dirs }, or done: the whole answer, or failed: one of the fixed words.
       playable(link) says whether CyTube can play it */
    function hear(o, text, now, playable) {
      var m, n, bad = { failed: "failed" }; if (!o || typeof text !== "string" || text.length > 600000 || text.slice(0, 19) !== '{"cytubeFolders":1,') return null;
      try { m = JSON.parse(text); } catch (e) { return null; } if (m.to !== "theme" || m.re !== o.id) return null;
      n = Object.assign({}, o, { heard: now });
      if (m.ok === undefined) { if (!whole(m.now, MOST) || !whole(m.of, MOST)) return null; var p = { now: m.now, of: m.of }; if (whole(m.found, MOST) && whole(m.dirs, MOST)) { p.found = m.found; p.dirs = m.dirs; } return { open: n, progress: p }; }
      if (m.ok !== true) return { failed: CODES.indexOf(m.code) >= 0 ? m.code : "failed" };
      if (o.ask === "hello") return typeof m.script === "string" && typeof m.site === "string" && Array.isArray(m.knows) ? { done: { script: neat(m.script).slice(0, 60), site: neat(m.site).slice(0, 40), ready: m.ready === true, box: m.box === 1, place: m.place === 1, knows: m.knows.filter(function (k) { return typeof k === "string" && KEY.test(k); }).slice(0, 50) } } : bad;
      if (o.ask !== "connect" && o.ask !== "check") return { done: {} };
      if (!whole(m.total, MOST) || !whole(m.parts, MOST / PART) || m.parts !== Math.max(1, Math.ceil(m.total / PART)) || !whole(m.part, m.parts) || !m.part || typeof m.name !== "string" || typeof m.halt !== "string" || !Array.isArray(m.files)) return bad;
      if (o.first && (o.first.total !== m.total || o.first.name !== m.name || o.first.halt !== m.halt) || o.parts[m.part] || m.files.length !== (m.part < m.parts ? PART : m.total - PART * (m.parts - 1))) return bad;
      n.parts = o.parts.slice(); n.first = o.first || { total: m.total, name: m.name, halt: m.halt }; n.got = o.got + 1;
      n.parts[m.part] = m.files.map(function (f) { return plain(f) && typeof f.id === "string" && FILE.test(f.id) && typeof f.name === "string" && neat(f.name) && f.name.length <= 300 && typeof f.path === "string" && f.path.length <= 300 && typeof f.link === "string" ? { id: f.id, name: f.name, path: f.path, link: /^https:\/\/[^\s"<>\\]+$/.test(f.link) && f.link.length <= LONG && playable(f.link) ? f.link : "" } : null; });
      if (n.parts[m.part].indexOf(null) >= 0) return bad; if (n.got < m.parts) return { open: n };
      var all = [], ids = bare(), i; for (i = 1; i <= m.parts; i++) all = all.concat(n.parts[i]); for (i = 0; i < all.length; i++) { if (ids[all[i].id]) return bad; ids[all[i].id] = true; }
      return { done: { name: neat(m.name), files: all, halt: m.halt && CODES.indexOf(m.halt) < 0 ? "failed" : m.halt } };
    }
    function silent(o, now) { return now - o.heard > (o.ask === "hello" ? 3000 : o.ask === "connect" ? 3 * MINUTE : MINUTE); } // no word for so long: nobody is there any more. A person may take two minutes over the script's question

    /* ----- what is saved. Read as a stranger's text: what isn't right is left where it is and not used ----- */
    function sound(s) {
      if (!plain(s) || typeof s.id !== "string" || !KEY.test(s.id) || typeof s.list !== "string" || typeof s.name !== "string" || typeof s.site !== "string" || typeof s.state !== "string" || !plain(s.files)) return false;
      var k = Object.keys(s.files); return k.length <= MOST * 2 && k.every(function (i) { var f = s.files[i]; return FILE.test(i) && Array.isArray(f) && typeof f[0] === "string" && f[0].length < 16 && typeof f[1] === "string" && f[1].length < 16 && (f[2] === undefined || typeof f[2] === "number"); });
    }
    function read(raw) { var had = bare(); return (Array.isArray(raw) ? raw : []).filter(function (s) { if (!sound(s) || had[s.id]) return false; return had[s.id] = true; }); }
    function put(raw, s) { var done = false, out = (Array.isArray(raw) ? raw : []).map(function (x) { if (done || !plain(x) || x.id !== s.id) return x; done = true; return s; }); return done ? out : out.concat([s]); }
    function drop(raw, id) { return (Array.isArray(raw) ? raw : []).filter(function (x) { return !plain(x) || x.id !== id; }); }
    function make(id, list, name, site, now) { return { id: id, list: list, name: neat(name), site: neat(site), tried: now, ok: 0, state: "new", n: 0, files: {} }; }
    function moveList(raw, a, b) { return (Array.isArray(raw) ? raw : []).map(function (x) { return plain(x) && x.list === a ? Object.assign({}, x, { list: b }) : x; }); }
    function dropList(raw, a) { return (Array.isArray(raw) ? raw : []).filter(function (x) { return !plain(x) || x.list !== a; }); }
    function orphans(raw, isList) { return read(raw).filter(function (s) { return !isList(s.list); }); }

    /* ----- who checks, and when ----- */
    function past(t, now) { return typeof t === "number" && t > 0 && t <= now + 10 * MINUTE ? t : 0; } // a time in the future would stop all checking for good
    function due(s, now) { var t = past(s.tried, now); return now - t >= (s.state === "checking" || s.state === "new" ? HOUR : DAY); }
    function held(s, now) { return (s.state === "checking" || s.state === "new") && now - past(s.tried, now) < HOUR; }
    // The first "slow down" of a site: nothing of that site is checked by itself for a day, whoever was told
    function rests(raw, site, now) { return read(raw).some(function (s) { return s.site === site && s.state === "slow-down" && now - past(s.tried, now) < DAY; }); }
    // Claims what is due, in the newest copy. Whoever comes second finds it claimed and gets none. only: one key, somebody pressed "Check now". who: a random mark, so that nobody takes another's claim for their own
    function claim(raw, now, knows, only, who) {
      var mine = read(raw).filter(function (s) { return knows.indexOf(s.id) >= 0 && (only ? s.id === only && !held(s, now) && now - past(s.tried, now) >= MINUTE : due(s, now) && !rests(raw, s.site, now)); }), out = raw;
      mine.forEach(function (s) { out = put(out, Object.assign({}, s, { tried: now, state: "checking", who: who })); }); return { ids: mine.map(function (s) { return s.id; }), raw: out };
    }
    function free(s) { delete s.who; return s; }
    // The script turned down somebody's press: nothing was wrong with the folder, so it is as it was before the claim
    function unclaim(s, was) { s = free(Object.assign({}, s, { tried: was.tried, state: was.state })); if (was.who) s.who = was.who; return s; }
    // A check that didn't come to an end changes nothing else. After "slow down" the claimed ones that were never asked get the same word: no more today
    // When the site was never asked, the next try is an hour away, not a day
    // "tried" is then 23 hours early, and only says when the next try is. When the check really was stands in "at", beside the "tried" it belongs to, so that one left behind by an older version of this theme is never believed
    var EARLY = ["busy", "stopped", "no-token", "not-allowed"], BACK = DAY - HOUR;
    function missed(s, code, now) {
      var early = EARLY.indexOf(code) >= 0, began = s.state === "checking" && past(s.tried, now) || now; s = Object.assign({}, s); delete s.who; delete s.at;
      Object.assign(s, { tried: early ? now - BACK : now, state: CODES.indexOf(code) >= 0 ? code : "failed" }); if (early) s.at = [began, s.tried]; return s;
    }
    function when(s) { var t = +s.tried || 0, a = s.at; return !t || EARLY.indexOf(s.state) < 0 ? t : Array.isArray(a) && a[1] === t && +a[0] > 0 ? +a[0] : t + BACK; } // for people: when the last check was

    /* ----- what a complete answer changes -----
       items: the list as it is saved. o: { now, key(link): the same for two links to one video, sure: somebody has said yes to "mark them as missing", or rather to how many of them }
       Answers { items, source, added, back, swapped, linked: links, gone: links newly missing, renamed: [{ link, name, path, was: hash of the old place and name }], waiting: files without a link }
       or, when suspiciously much is gone, { many: { gone, of }, source } with nothing else changed */
    function merge(s, items, answer, o) {
      var key = o.key, files = answer.files.slice().sort(order), known = s.files, next = bare(), here = bare(), now1 = bare(), at = bare(), r = { added: [], back: [], swapped: [], linked: [], gone: [], renamed: [], waiting: 0 }, put1 = bare(), byHash = bare();
      items.forEach(function (u) { if (typeof u !== "string") return; var h = hash(key(u)); if (!byHash[h]) byHash[h] = u; });
      files.forEach(function (f) { now1[f.id] = f; });
      // files that are gone and new ones, by place and name: a pair of exactly one and one is the same video uploaded again
      var left = Object.keys(known).filter(function (i) { return !now1[i]; }), fresh = files.filter(function (f) { return !has(known, f.id); }), old = bare(), young = bare(), pair = bare(), paired = bare();
      left.forEach(function (i) { var n = known[i][1]; old[n] = old[n] ? "more" : i; }); fresh.forEach(function (f) { var n = spotOf(f); young[n] = young[n] ? "more" : f.id; }); fresh.forEach(function (f) { var n = spotOf(f), i = old[n]; if (f.link && i && i !== "more" && young[n] === f.id && !byHash[hash(key(f.link))]) { pair[f.id] = i; paired[i] = true; } });
      var lost = left.filter(function (i) { return !paired[i] && !known[i][2] && byHash[known[i][0]]; }), before = Object.keys(known).filter(function (i) { return !known[i][2] && byHash[known[i][0]]; }).length;
      if (!(o.sure >= lost.length) && lost.length && (lost.length === before || lost.length >= 5 && lost.length * 2 > before)) return { many: { gone: lost.length, of: before }, source: free(Object.assign({}, s, { tried: o.now, state: "many", many: [lost.length, before] })) };

      left.forEach(function (i) { if (paired[i]) return; next[i] = known[i][2] ? known[i] : [known[i][0], known[i][1], o.now]; }); lost.forEach(function (i) { r.gone.push(byHash[known[i][0]]); });
      files.forEach(function (f) { // here[file]: the link in the list that stands for it. put1[old link]: what is there from now on
        var was = has(known, f.id) ? known[f.id] : pair[f.id] ? known[pair[f.id]] : null, h = f.link && hash(key(f.link)), n = spotOf(f), u = was && byHash[was[0]];
        if (!was) { if (!h) { r.waiting++; return; } next[f.id] = [h, n]; here[f.id] = byHash[h] || ""; if (!byHash[h]) { at[f.id] = f.link; r.added.push(f.link); } return; }
        if (pair[f.id]) { if (u) r.swapped.push(f.link); } else { if (was[2] && u) r.back.push(u); if (was[1] !== n && u) r.renamed.push({ link: h && h !== was[0] && !byHash[h] ? f.link : u, name: f.name, path: f.path, was: was[1] }); if (h && h !== was[0] && u && !byHash[h]) r.linked.push(f.link); }
        if (!h || h === was[0]) { next[f.id] = [was[0], n]; here[f.id] = u || ""; return; }
        next[f.id] = [h, n]; if (u && !byHash[h]) put1[u] = f.link; here[f.id] = u && !byHash[h] ? u : byHash[h] || "";
      });
      // where the new ones go: behind the nearest one before them by name that is in the list; if there is none, in front of the first one after them
      var behind = bare(), front = [], anchor = "", end = [], first = "";
      files.forEach(function (f) { if (at[f.id]) { if (anchor) (behind[anchor] = behind[anchor] || []).push(at[f.id]); else front.push(at[f.id]); } else if (here[f.id]) { anchor = here[f.id]; if (!first) first = anchor; } }); if (!first) { end = front; front = []; }
      var out = [], met = bare(); items.forEach(function (u) { if (typeof u !== "string") { out.push(u); return; } var one = !met[u]; met[u] = true; if (one && u === first) out = out.concat(front); out.push(put1[u] || u); if (one && behind[u]) out = out.concat(behind[u]); });
      r.items = out.concat(end); r.source = Object.assign({}, s, { name: answer.name || s.name, tried: o.now, ok: o.now, state: answer.halt && answer.halt !== "later" ? answer.halt : "ok", n: files.length, files: next }); delete r.source.many; free(r.source); return r;
    }

    /* ----- what is missing, and what one does with it ----- */
    function missing(sources, list, items, key) { // the links of the list that no connected folder has any more
      var gone = bare(), there = bare(), some = false; sources.forEach(function (s) { if (s.list !== list) return; Object.keys(s.files).forEach(function (i) { if (s.files[i][2]) some = gone[s.files[i][0]] = true; else there[s.files[i][0]] = true; }); }); if (!some) return [];
      return items.filter(function (u) { var h = typeof u === "string" && hash(key(u)); return !!h && !!gone[h] && !there[h]; });
    }
    // "Remove them": only those the person was shown and that are still missing. The folder forgets them, so a file that comes back is added again
    function clear(raw, list, items, shown, key) {
      var m = missing(read(raw), list, items, key).filter(function (u) { return shown.indexOf(u) >= 0; }), h = bare(), out = raw; m.forEach(function (u) { h[hash(key(u))] = true; });
      read(raw).forEach(function (s) { if (s.list !== list) return; var f = bare(), n = 0; Object.keys(s.files).forEach(function (i) { if (s.files[i][2] && h[s.files[i][0]]) n++; else f[i] = s.files[i]; }); if (n) out = put(out, Object.assign({}, s, { files: f })); });
      return { items: items.filter(function (u) { return m.indexOf(u) < 0; }), raw: out, removed: m };
    }
    // A second browser has connected "the same" folder: is it?
    function sameFolder(s, files) { return files.some(function (f) { return has(s.files, f.id); }); }

    // The list of a folder is gone and another one takes over. Is it the old one under another name, the folder goes on where it was; otherwise it starts afresh there
    function moveTo(s, list, items, key) { var h = bare(), k = Object.keys(s.files); items.forEach(function (u) { if (typeof u === "string") h[hash(key(u))] = true; }); return Object.assign({}, s, { list: list, files: k.some(function (i) { return h[s.files[i][0]]; }) ? s.files : {} }); }

    return { CODES: CODES, plain: plain, hash: hash, order: order, ask: ask, open: open, hear: hear, silent: silent, read: read, put: put, drop: drop, make: make, moveList: moveList, dropList: dropList, orphans: orphans, due: due, held: held, claim: claim, unclaim: unclaim, missed: missed, when: when, merge: merge, missing: missing, clear: clear, sameFolder: sameFolder, moveTo: moveTo, spot: spotOf };
  })();

  /* ===== saved lists: a database of links that belongs to the person, not to the room =====
     The same one the "saved playlists" userscript keeps (a Google Apps Script): { version, playlists: { name: { savedAt, items: [link] } }, sync: { rev } }.
     Its address is private: whoever has it can read the lists. It stays in this browser and goes to nobody but that address: never into chat, messages, or anything shown on the page.
     Beside the playlists there is one part of ours, which the userscript and older versions of this theme carry along without knowing it:
       (ROOM_THEME_NAMES.old.database): { v: 1, folders: [{ id, name, lists: [names] }], titles: { link: title }, sources: [connected folders, see foldersCore], bumps: [{ of: "list" or "group", is: its name or id, from: the list one is played from, "" for nothing }] }
     A list is in one folder at most. Titles are those of files that people typed. A list's own entry never gets anything new: the userscript writes it anew as { savedAt, items } */
  var lists = (function () {
    var room = CHANNEL.name || "", KEY = "lists_" + room, conn = null, theirs = false, doc = null, readAt = 0, wrote = { rev: 0, at: -1e9 }, busy = "", bad = "", reading = null, subs = [], seen = {}, wanted = {}, titles = load("titles", {}), asked = 0, tried = false, trying = false, other = null, rules = { wait: 30000, first: 120000 + Math.random() * 480000, again: 1800000 };
    var OURS = ROOM_THEME_NAMES.old.database, F = [], inF = bare(), shared = bare(), plain = false, unproven = null, turn1 = 0;
    if (!titles || typeof titles !== "object") titles = {};
    function tell(what) { subs.forEach(function (f) { f(what); }); }

    /* ----- the address ----- */
    function site(t) { try { var u = new URL(String(t).trim()); return u.protocol === "https:" && u.hostname === "script.google.com" && !u.port && /^\/(a\/[^\/]+\/)?macros\/./.test(u.pathname) ? u.origin + u.pathname : ""; } catch (e) { return ""; } }
    function whole1(c) { return c && typeof c === "object" && site(c.baseUrl) && typeof c.dbId === "string" && c.dbId.trim() ? { baseUrl: site(c.baseUrl), dbId: c.dbId.trim(), token: typeof c.token === "string" ? c.token.trim() : "" } : null; }
    function raw(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
    function lookup() { // our own copy, then what the userscript left in this browser, in its order
      conn = whole1(load(KEY, null)); plain = !!load(KEY + "_plain", false); theirs = false; other = null; if (conn || load(KEY + "_off", false)) return;
      var reg = raw("ct_db_registry"), one = reg && typeof reg === "object" ? Object.keys(reg) : [], last = location.pathname.split("/").filter(Boolean).pop() || "";
      conn = whole1(raw("ct_db_conn:" + room)) || whole1(raw("ct_db_conn:" + last));
      theirs = !!conn; if (!conn) other = whole1(raw("ct_db_last_used")) || (one.length === 1 && reg[one[0]] ? whole1({ baseUrl: one[0], dbId: reg[one[0]].dbId, token: reg[one[0]].token }) : null); // last used in some channel, not necessarily this one: only if the person says so
    }
    function adopt1() { return other ? connect(other.baseUrl, other.dbId, other.token) : ""; }
    function connect(link, dbId, token) { // answers with what is wrong, or "" and starts reading
      var base = site(link), q; if (!base) return "That isn\u2019t a database address. It starts with https://script.google.com/macros/";
      q = new URL(String(link).trim()).searchParams; dbId = (dbId || "").trim() || q.get("db") || ""; token = (token || "").trim() || q.get("token") || "";
      if (!dbId) return "It also needs the database id.";
      conn = { baseUrl: base, dbId: dbId, token: token }; theirs = false; doc = reading = null; bad = ""; trying = true; proven(false); pull().then(function () { trying = false; store(KEY, conn); store(KEY + "_off", false); tell("doc"); }, function () { if (trying) { conn = null; trying = false; tell("doc"); } }); return "";
    }
    /* ----- an invite link: this channel's address with the database's address behind the #, a part browsers send to no server. The key is never in it.
       Logging in leaves the page and comes back without that part, so until it is answered the invitation waits in this tab */
    var INVITED = "invite_" + room, invitation = null;
    function invite() { return conn ? location.origin + location.pathname + "#lists=" + encodeURIComponent(conn.baseUrl + "?db=" + encodeURIComponent(conn.dbId)) + (named() ? "&from=" + encodeURIComponent(CLIENT.name) : "") : ""; }
    function invited(t) { // nothing but a Google script with a database id is taken from a link
      var q, u, from1; if (!t || t.length > 2000) return null; try { q = new URLSearchParams(t); u = new URL(q.get("lists")); } catch (e) { return null; }
      from1 = q.get("from") || ""; u = whole1({ baseUrl: u.href, dbId: u.searchParams.get("db") }); return u && { to: u, from: /^[\w\-\u00c0-\u017f]{1,20}$/.test(from1) ? from1 : "", same: !!conn && conn.baseUrl === u.baseUrl && conn.dbId === u.dbId };
    }
    function hold(t) { tabStore(INVITED, t || null); }
    function asked1(t) { // the invitation that waits for an answer, if there is one
      if (invited(t)) hold(t); else t = tabLoad(INVITED) || "";
      invitation = invited(t); if (!invitation || invitation.same) hold(""); return invitation && { from: invitation.from, same: invitation.same, other: !!conn };
    }
    function answer(yes) { // what is connected now stays until the new one has answered
      var c = invitation && invitation.to; if (!yes || !c) { invitation = null; hold(""); return Promise.resolve(); }
      return call(c).then(sound1).then(function (d) { conn = c; theirs = trying = false; other = reading = null; busy = ""; tried = false; wrote = { rev: 0, at: -1e9 }; store(KEY, conn); store(KEY + "_off", false); invitation = null; hold(""); proven(false); take(d); }, function (e) { return e.message; });
    }
    function forget() { conn = doc = null; proven(false); F = []; inF = bare(); shared = bare(); src = []; lostIn = bare(); bad = ""; reading = null; seen = {}; wanted = {}; tried = false; store(KEY, null); store(KEY + "_off", true); titles = {}; store("titles", titles); tell("doc"); }

    /* ----- talking to it. Apps Script answers no preflight, so nothing here may cause one: only GET, and POST with plain text ----- */
    function trouble(t, why) { var e = new Error(t); e.why = why; return e; }
    function call(c, body) {
      var stop = new AbortController(), late = false, t = setTimeout(function () { late = true; stop.abort(); }, rules.wait), u = new URL(c.baseUrl), o = { method: body ? "POST" : "GET", credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store", signal: stop.signal };
      u.searchParams.set("db", c.dbId); if (body) { u.searchParams.set("op", "put"); if (c.token) u.searchParams.set("token", c.token); o.body = body; o.headers = { "Content-Type": "text/plain;charset=utf-8" }; }
      return fetch(u.href, o).then(function (r) { return r.text(); }).then(function (x) { clearTimeout(t); return x; }, function () {
        clearTimeout(t); throw late ? trouble("The database is taking too long to answer.", "slow") : navigator.onLine === false ? trouble("You seem to be offline.", "gone") : null;
      }).catch(function (e) { // the browser doesn't say why it failed. Asked once more in a way that needs nobody's leave, it only tells whether anything is there
        if (e) throw e; var stop2 = new AbortController(), t2 = setTimeout(function () { stop2.abort(); }, Math.min(8000, rules.wait)), u2 = new URL(c.baseUrl); u2.searchParams.set("db", c.dbId);
        return fetch(u2.href, { mode: "no-cors", credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store", signal: stop2.signal }).then(function () { clearTimeout(t2); return true; }, function () { clearTimeout(t2); return false; }).then(function (some) {
          throw some ? trouble("Something answers at that address, but the browser may not read it. Either the address isn\u2019t quite right, or the script isn\u2019t shared with \u201CAnyone\u201D.", "blocked") : trouble("The database can\u2019t be reached. Either the address is wrong or the connection is down.", "gone");
        });
      }).then(function (x) { var d; try { d = JSON.parse(x); } catch (e) { d = null; } if (!d || typeof d !== "object") throw trouble("That address answers with a web page, not with lists. Check that it is the database\u2019s own address.", "page"); return d; });
    }
    function said(e) { // the script's own words, never with an address in them
      e = String(e).replace(/https?:\S+/g, "").slice(0, 120); return /token|key|auth|denied|forbidden|permission/i.test(e) ? trouble("The database wants its key before it saves anything.", "key") : /not found|no such|unknown db|missing db/i.test(e) ? trouble("There is no database with that id at this address.", "page") : trouble("The database said: " + e, "said");
    }
    function sound1(d) { if (d.error) throw said(d.error); if (!d.playlists || typeof d.playlists !== "object" || Array.isArray(d.playlists)) throw trouble("That address answered, but not with saved lists.", "page"); return d; }
    function rev(d) { return d.sync && +d.sync.rev || 0; }
    function take(d, young) { doc = d; turn1++; readAt = Date.now(); bad = ""; if (plain && has(d, OURS)) proven(false); index(); if (!young) tidy(); tell("doc"); } // young: written a moment ago with our part in it for the first time, and not read back yet
    function pull() {
      if (reading) return reading; var c = conn; if (!c) return Promise.reject(trouble("Not connected.", "off")); busy = "read"; tell("doc");
      var p = reading = call(c).then(sound1).then(function (d) { if (conn !== c) return; reading = null; busy = ""; if (doc && rev(d) < wrote.rev && Date.now() - wrote.at < 30000) { readAt = Date.now(); bad = ""; return tell("doc"); } var no = judge(d); take(d); if (no === "asked") tell("plain"); }).catch(function (e) { if (conn === c) { reading = null; busy = ""; bad = e.message; tell("doc"); } throw e; });
      return p;
    }
    function old() { return !!conn && Date.now() - readAt > 60000; }
    function fresh() { if (old() && !reading) pull().catch(function () {}); }
    /* The whole database is written at once, so: read the newest, make the one change in it, write. When somebody else was first, make the change again in theirs.
       change(playlists, the whole of it) answers nothing when it is done, or a reason not to write, which is handed back. folders: the person asked for something with folders. */
    function write(change, folders, sent) { // sent: see posting
      var c = conn, n = 0, no; if (!c) return Promise.reject(trouble("Your lists aren\u2019t connected any more.", "off")); busy = "write"; tell("busy");
      function still() { if (conn !== c) throw trouble("Your lists were disconnected while this was being saved.", "off"); }
      function attempt(d) {
        var next = JSON.parse(JSON.stringify(d)); still(); clean(next); no = change(next.playlists, next); if (no) { take(d); return no; }
        clean(next); spread(next); next.sync = next.sync && typeof next.sync === "object" ? next.sync : { rev: 0 };
        if (sent) sent(rev(d)); return call(c, JSON.stringify(next)).then(function (a) {
          if (a.error && sent) sent(null);
          if (a.error === "conflict") { if (++n > 3) throw trouble("Somebody else is changing the lists right now. Try again in a moment.", "busy"); return a.server && a.server.playlists ? attempt(a.server) : call(c).then(sound1).then(attempt); }
          if (a.error && !folders && !has(d, OURS) && has(next, OURS) && said(a.error).why !== "key") { proven(true); return attempt(d); } // perhaps it was only our part it didn't like, and nobody asked for that: once more without
          if (a.error) throw said(a.error); still();
          next.sync.updatedAt = Date.now(); next.sync.rev = +a.rev || rev(next) + 1; wrote = { rev: next.sync.rev, at: Date.now() }; take(next, !has(d, OURS)); settled1();
          setTimeout(function () { if (conn === c) pull().catch(function () {}); }, 5000); if (has(d, OURS) || !has(next, OURS)) return null;
          unproven = { rev: next.sync.rev, asked: !!folders }; return proof(c, true); // our part is in it for the first time
        }, function (e) { // it may have arrived all the same: look before saying it didn't
          if (e.why !== "slow" && e.why !== "gone" && e.why !== "blocked") throw e;
          return call(c).then(sound1).then(function (d) { var t = JSON.parse(JSON.stringify(d)); if (change(t.playlists, t) === "done") { still(); take(d); return null; } throw e; }, function () { e.may = true; throw e; }); // may: nobody knows whether it arrived
        });
      }
      return call(c).then(sound1).then(attempt).then(function (r) { busy = ""; tell("busy"); return r; }, function (e) { busy = ""; tell("busy"); throw e; });
    }
    /* Whether a database keeps our part isn't known before it has been tried: the first time it is read back at once. Gone: then it isn't tried again, except when somebody asks for a folder once more */
    function proven(no) { plain = no; unproven = null; store(KEY + "_plain", no || null); }
    function judge(d) { // "" our part is there or it is too early to say, "asked" it is gone and somebody waits for it, "gone"
      if (!unproven || rev(d) < unproven.rev) return ""; var no = has(d, OURS) ? "" : unproven.asked ? "asked" : "gone"; proven(!!no); return no;
    }
    function proof(c, again) {
      return call(c).then(sound1).then(function (d) {
        if (conn !== c || !unproven) return null; if (rev(d) < unproven.rev) return again ? new Promise(function (go) { setTimeout(go, 2000); }).then(function () { return proof(c, false); }) : null; // still the old copy: the next reading tells
        var no = judge(d); take(d); return no === "asked" ? { lost: true } : null;
      }, function () { return null; });
    }

    /* ----- our own part of it. Nothing in there is trusted: other versions, other programs and other people write to it too ----- */
    function kind1(d) { if (!has(d, OURS)) return "none"; var o = d[OURS], is1 = !!o && typeof o === "object" && !Array.isArray(o); return is1 && typeof o.v === "number" && o.v > 1 ? "newer" : is1 && o.v === 1 && (o.folders === undefined || Array.isArray(o.folders)) ? "ok" : "damaged"; }
    function fid(f) { return typeof f.id === "string" && f.id ? f.id : f.name; }
    function sorted(all) { return all.sort(function (a, b) { return a.localeCompare(b, undefined, { sensitivity: "base", numeric: true }); }); }
    function rawFolders(d) { // what can be read of them, without names that are no list any more; a list that is in two stays in the first
      var got = bare(), ids = bare(), out = []; if (kind1(d) !== "ok") return out;
      (d[OURS].folders || []).forEach(function (f) {
        if (!f || typeof f.name !== "string" || !f.name.trim() || !Array.isArray(f.lists)) return; var l = f.lists.filter(function (n) { if (typeof n !== "string" || got[n] || !has(d.playlists, n)) return false; return got[n] = true; }), k = fid(f);
        if (ids[k]) ids[k].lists = ids[k].lists.concat(l); else out.push(ids[k] = Object.assign({}, f, { lists: l }));
      }); return out;
    }
    function clean(d) { if (kind1(d) !== "ok") return; d[OURS] = Object.assign({}, d[OURS], { folders: rawFolders(d) }); if (has(d[OURS], "bumps")) putBumps(d, rawBumps(d)); }
    /* ----- before each video of a list, or of all lists in a group, the Station plays one from another list. A list's own setting counts before its group's, also when it says "nothing" ----- */
    var bumpL = bare(), bumpG = bare();
    function rawBumps(d) { // what can be read of them, without lists and groups that are gone
      var o = kind1(d) === "ok" && d[OURS].bumps, f = Array.isArray(o) ? rawFolders(d) : [], got = bare(); if (!Array.isArray(o)) return [];
      return o.filter(function (b) {
        if (!b || typeof b !== "object" || b.of !== "list" && b.of !== "group" || typeof b.is !== "string" || typeof b.from !== "string") return false; var k = b.of + " " + b.is;
        if (got[k] || (b.of === "list" ? !has(d.playlists, b.is) : !find1(f, b.is)) || (b.from ? !has(d.playlists, b.from) : b.of !== "list")) return false; return got[k] = true;
      });
    }
    function putBumps(d, all) { if (all.length) d[OURS].bumps = all; else delete d[OURS].bumps; }
    function setBump(of, is, from) { // from: a list, "" for nothing, null for no setting of its own
      return write(function (P, d) {
        var k = kind1(d), all, was; if (k === "newer") return { newer: true }; if (of === "list" ? !has(P, is) : !find1(rawFolders(d), is)) return { gone: true }; if (from && !has(P, from)) return { gone: true };
        all = rawBumps(d); was = JSON.stringify(all); all = all.filter(function (b) { return b.of !== of || b.is !== is; }); if (from !== null) all.push({ of: of, is: is, from: from }); if (JSON.stringify(all) === was) return "done";
        d[OURS] = Object.assign({}, k === "ok" ? d[OURS] : kept(d), { v: 1, folders: rawFolders(d) }); putBumps(d, all);
      }, true).then(function (r) { return r === "done" ? null : r; });
    }
    function bumpSet(of, is) { var b = (of === "list" ? bumpL : bumpG)[is]; return b === undefined ? null : b; }
    function bumpOf(n) { var b = bumpL[n], f = inF[n]; if (b === undefined) b = f && bumpG[f.id] || ""; return b !== n ? b : ""; }
    function bumped(n) { var f = inF[n]; return !!f && bumpG[f.id] === n; } // the list its own group plays one from: it isn't one of the group's shows
    function neat(t) { t = typeof t === "string" ? t.replace(/[\u0000-\u001f\u007f-\u009f\u200e\u200f\u2028-\u202e\u2066-\u2069]/g, " ").replace(/\s+/g, " ").trim() : ""; return t.length > 100 ? t.slice(0, 97) + "..." : t; } // as long as CyTube lets a title be, and cut its way
    var ROOM = 60000; // all titles with their links, in characters
    function spread(d) { // titles of files that this browser knows better than the file's own name, for a write that somebody asked for anyway. A title that is there stays, unless it was typed here
      var k = kind1(d), was, T = bare(), size = 0, left1, q; if (k !== "ok" && (k !== "none" || plain)) return; was = k === "ok" && d[OURS].titles; if (!was || typeof was !== "object") was = {}; queued(); q = queued.media;
      function put(u, t) { if (T[u]) size -= T[u].length + u.length; else if (size + u.length + t.length > ROOM) return; T[u] = t; size += u.length + t.length; }
      var files = [], had = bare(); Object.keys(d.playlists).forEach(function (n) { links(d.playlists[n]).forEach(function (u) { if (had[u]) return; had[u] = 1; var m = item(u); if (!m || m.type !== "fi") return; files.push(m); if (has(was, u) && good(m, was[u])) put(u, neat(was[u])); }); });
      files.forEach(function (m) { var t = titles[m.key] || q[m.key] && [q[m.key].title], n = t && good(m, t[0]); if (t && t[2] && !n) { if (T[m.url]) { size -= T[m.url].length + m.url.length; delete T[m.url]; } } else if (n && (!T[m.url] || t[2])) put(m.url, neat(t[0])); });
      left1 = !Object.keys(T).length; if (left1 && k === "none") return; if (k === "none") d[OURS] = { v: 1, folders: [] }; if (left1) delete d[OURS].titles; else d[OURS].titles = Object.assign({}, T);
    }
    function good(m, t) { t = neat(t); return !!t && !RAW.test(t) && t !== neat(filed(m.id)); }
    function settled1() { var n = 0; for (var k in titles) if (titles[k][2] && wanted[k]) { titles[k].length = 2; n++; } if (n) store("titles", titles); } // typed here, and everybody has it now
    function folders() { return F; }
    function folder(k) { return F.filter(function (f) { return f.id === k; })[0] || null; }
    // fn(folders) changes them, or answers why not. "done": they are that way already
    function arrange(fn) {
      return write(function (P, d) {
        var k = kind1(d), f, was, no; if (k === "newer") return { newer: true }; f = rawFolders(d); was = JSON.stringify(f); no = fn(f, P); if (no) return no; if (JSON.stringify(f) === was) return "done";
        d[OURS] = Object.assign({}, k === "ok" ? d[OURS] : kept(d), { v: 1, folders: f });
      }, true).then(function (r) { return r === "done" ? null : r; });
    }
    function find1(f, k) { return f.filter(function (x) { return fid(x) === k; })[0]; }
    function named1(f, name) { return f.filter(function (x) { return same(x.name.trim(), name); })[0]; }
    function out1(f, all) { f.forEach(function (x) { x.lists = x.lists.filter(function (n) { return all.indexOf(n) < 0; }); }); }
    function makeFolder(name, all) { var k = Math.random().toString(36).slice(2, 8) || "a"; return arrange(function (f, P) { if (find1(f, k)) return "done"; if (named1(f, name)) return { taken: true }; all = all.filter(function (n) { return has(P, n); }); out1(f, all); f.push({ id: k, name: name, lists: all.slice() }); }).then(function (r) { return r || { made: k }; }); }
    function place(n, k) { return arrange(function (f, P) { var t = k && find1(f, k); if (!has(P, n) || k && !t) return { gone: true }; if (t && t.lists.indexOf(n) >= 0) return "done"; out1(f, [n]); if (t) t.lists.push(n); }); }
    function nameFolder(k, name) { return arrange(function (f) { var t = find1(f, k), o = named1(f, name); if (!t) return { gone: true }; if (o && o !== t) return { taken: true }; if (!t.id) t.id = k; t.name = name; }); }
    function dropFolder(k) { return arrange(function (f) { var t = find1(f, k); if (t) f.splice(f.indexOf(t), 1); }); }
    function fillFolder(k, more, less) { return arrange(function (f, P) { var t = find1(f, k); if (!t) return { gone: true }; more = more.filter(function (n) { return has(P, n) && t.lists.indexOf(n) < 0; }); out1(f, more); t.lists = t.lists.filter(function (n) { return less.indexOf(n) < 0; }).concat(more); }); } // only what was ticked and unticked, so nobody else's change is lost
    function set1(P, n, v) { if (n === "__proto__") Object.defineProperty(P, n, { value: v, enumerable: true, configurable: true, writable: true }); else P[n] = v; } // plain setting would do something else with that name

    function sig(p) { return p ? (p.savedAt || 0) + "|" + links(p).join("\n") : ""; }
    function links(p) { return p && Array.isArray(p.items) ? p.items.filter(function (x) { return typeof x === "string"; }) : []; }
    function save(name, urls, was, into, made) { // was: the list as the person saw it when they agreed to replace it; if it is gone by then, it isn't made again. into: the folder a new one goes in
      // made: when the person began to make it. A list of that name with another time is somebody else's, also when the two are alike
      return write(function (P, d) { var p = has(P, name) ? P[name] : null; if (!p && was) return { gone: true }; if (p && made && p.savedAt !== made) return { taken: true }; if (p && links(p).join("\n") === urls.join("\n")) return "done"; if (p && sig(p) !== was) return { there: links(p).length, sig: sig(p), changed: !!was }; set1(P, name, Object.assign({}, p, { savedAt: made || Date.now(), items: urls })); var t = into && kind1(d) === "ok" && find1(d[OURS].folders, into); if (t) t.lists.push(name); }).then(function (r) { return r === "done" ? null : r; });
    }
    function more(name, urls) { // behind what is in the list at that moment, whoever changed it since. A video that is in it already isn't put in twice
      return write(function (P) {
        if (!has(P, name)) return { gone: true }; var p = P[name], had = bare(), add1; links(p).forEach(function (u) { var m = item(u); had[m ? m.key : u] = 1; }); add1 = urls.filter(function (u) { var m = item(u), k = m ? m.key : u; if (had[k]) return false; return had[k] = true; });
        if (!add1.length) return "done"; set1(P, name, Object.assign({}, p, { savedAt: Date.now(), items: (p && Array.isArray(p.items) ? p.items : []).concat(add1) }));
      }).then(function (r) { return r === "done" ? null : r; });
    }
    function rename(a, b) { return write(function (P, d) { if (!has(P, a)) return has(P, b) ? "done" : { gone: true }; if (has(P, b)) return { taken: true }; set1(P, b, P[a]); delete P[a]; if (kind1(d) === "ok") d[OURS].folders.forEach(function (f) { f.lists = f.lists.map(function (n) { return n === a ? b : n; }); }); if (kind1(d) === "ok" && Array.isArray(d[OURS].bumps)) d[OURS].bumps = d[OURS].bumps.map(function (x) { return !x || typeof x !== "object" ? x : Object.assign({}, x, x.of === "list" && x.is === a ? { is: b } : null, x.from === a ? { from: b } : null); }); if (sources1(d).length) putSources(d, C.moveList(sources1(d), a, b)); }).then(function (r) { return r === "done" ? null : r; }); }
    function remove(a, was) { // its folders are disconnected in the same write
      var keys = []; return write(function (P, d) { if (!has(P, a)) return "done"; if (sig(P[a]) !== was) return { there: links(P[a]).length, sig: sig(P[a]), changed: true }; delete P[a]; keys = C.read(sources1(d)).filter(function (s) { return s.list === a; }).map(function (s) { return s.id; }); if (keys.length) putSources(d, C.dropList(sources1(d), a)); }).then(function (r) { if (!r || r === "done") keys.forEach(function (k) { ask1("forget", { key: k }); }); return r === "done" ? null : r; });
    }

    /* ----- connected folders -----
       A folder on some site whose videos go into a list and stay up to date. This page knows no site: a userscript of the person does, such as CyTube GoFile Pro. The two talk through messages on this page,
       which any other code on it can read and write as well. So the real folder and the script's token are in none of them, a folder is known by a random key, and every answer is read as a stranger's (foldersCore.hear).
       What is known about a folder is in our part of the database, beside the lists. An error, half an answer or a silence never marks a video as missing: only a whole answer reaches foldersCore.merge */
    var C = foldersCore, talks = bare(), script = null, knows = bare(), heardOf = bare(), src = [], lostIn = bare(), temp1 = false, helloT, hellos = 0, askedFor = "", dayT, gaveUp = false, atWork = false, recent = null, reads = null; // reads: how far the check goes that this page is making: { id, now, of, found, dirs, stop }
    function newKey() { return [].map.call(crypto.getRandomValues(new Uint8Array(16)), function (b) { return ("0" + b.toString(16)).slice(-2); }).join(""); }
    function key1(u) { var m = item(u); return m ? m.key : u; }
    function playable(u) { var m = item(u); return !!m && !!m.key; }
    var HERE = /^https?:\/\/./.test(location.origin) ? location.origin : ""; // a page opened from a file has no origin that a message could be sent to: then nothing is asked and nothing heard
    function ask1(what, fields, step1) { // answers { done } or { failed: word }
      if (!HERE) return Promise.resolve({ failed: "silent" });
      return new Promise(function (go) {
        var k = newKey(), t = talks[k] = { open: C.open(k, what, Date.now()), step: step1, end: function (r) { clearInterval(t.clock); delete talks[k]; go(r); } }; t.clock = setInterval(function () { if (C.silent(t.open, Date.now())) t.end({ failed: "silent" }); }, 500);
        window.postMessage(C.ask(k, what, fields), HERE);
      });
    }
    function heard2(e) {
      var d = e.data; if (!HERE || e.source !== window || e.origin !== HERE || typeof d !== "string" || d.slice(0, 19) !== '{"cytubeFolders":1,') return;
      if (d.length < 80 && /"here":true\}$/.test(d)) return hello(); // the script came after this page
      Object.keys(talks).forEach(function (k) { var t = talks[k], r = t && C.hear(t.open, d, Date.now(), playable); if (!r) return; if (r.open) { t.open = r.open; if (r.progress && t.step) t.step(r.progress); } else t.end(r); });
    }
    function hello() { clearTimeout(helloT); helloT = setTimeout(function () { hello1(); }, 300); } // says how videos are added here, and asks which of the folders this browser may check
    function hello1() {
      var all = src.map(function (s) { return s.id; }), got = bare(), ans = bare(), who1 = null, me = ++hellos; clearTimeout(helloT); askedFor = all.join();
      return (function next() {
        var part1 = all.splice(0, 50); return ask1("hello", { keys: part1, temporary: temp1 }).then(function (r) { if (r.done) { who1 = r.done; part1.forEach(function (k) { ans[k] = true; }); r.done.knows.forEach(function (k) { got[k] = true; }); if (all.length) return next(); } else who1 = null; if (me !== hellos) return; /* asked again since: that answer counts, not this silence */ script = who1 || null; knows = got; heardOf = ans; tidy(); tell("script"); });
      })();
    }
    function asTemp(v) { if (temp1 === !!v) return; temp1 = !!v; hello(); }

    function sources1(d) { var o = d[OURS]; return has(d, OURS) && o && typeof o === "object" && o.v === 1 && Array.isArray(o.sources) ? o.sources : []; }
    function putSources(d, all) { // false: a newer version keeps them in a way this one doesn't know
      var k = kind1(d); if (k === "newer") return false; d[OURS] = Object.assign({}, k === "ok" ? d[OURS] : kept(d), { v: 1, folders: rawFolders(d), sources: all }); if (!all.length) delete d[OURS].sources; return true;
    }
    function kept(d) { var all = sources1(d); return all.length ? { sources: all } : null; } // when the rest of our part is damaged and made anew
    function find2(d, k) { return C.read(sources1(d)).filter(function (s) { return s.id === k; })[0] || null; }
    function sorted2() { // what the screens ask for again and again, worked out once for every new copy
      src = C.read(sources1(doc)); lostIn = bare(); var had = bare();
      src.forEach(function (s) { if (had[s.list] || !has(doc.playlists, s.list)) return; had[s.list] = 1; C.missing(src, s.list, links(doc.playlists[s.list]), key1).forEach(function (u) { (lostIn[s.list] = lostIn[s.list] || bare())[key1(u)] = C.hash(key1(u)); }); });
      if (src.map(function (s) { return s.id; }).join() !== askedFor && (script || src.length)) hello(); if (!swept) setTimeout(sweepMarks, 0);
    }
    function view(s) { // one folder, for the screens
      var now1 = Date.now(), g = lostIn[s.list], h = bare(), n = 0, all = 0; if (g) Object.keys(g).forEach(function (k) { h[g[k]] = 1; }); Object.keys(s.files).forEach(function (i) { var f = s.files[i]; if (!f[2]) all++; else if (h[f[0]]) n++; });
      var many = s.state === "many" && Array.isArray(s.many) && +s.many[0] > 0 && +s.many[1] > 0 ? [+s.many[0], +s.many[1]] : null, busy1 = C.held(s, now1);
      return { id: s.id, list: s.list, name: neat(s.name) || "Folder", site: neat(s.site), n: +s.n || 0, state: s.state, tried: C.when(s), ok: +s.ok || 0, gone: n, waiting: s.ok ? Math.max(0, (+s.n || 0) - all) : 0, many: many, busy: busy1, wrong: !!knows[s.id] && !busy1 && !many && s.state !== "ok" && !(s.ok >= C.when(s)) && !(s.state === "no-token" && script && script.ready), mine: !!knows[s.id], off: !!script && !!heardOf[s.id] && !knows[s.id] && !busy1, slow: s.state === "slow-down" && now1 - s.tried < 600000 };
    }
    function sources(name) { return src.filter(function (s) { return s.list === name; }).map(view); }
    function orphans() { return doc ? src.filter(function (s) { return !has(doc.playlists, s.list); }).map(view) : []; }
    function lost1(name, k) { return !!lostIn[name] && !!lostIn[name][k]; }
    function live(name) { var g = lostIn[name], all = items(name); return g ? all.filter(function (m) { return !g[m.key]; }) : all; } // without the missing ones: what is added, and what the station plays
    function dead(k) { return Object.keys(lostIn).some(function (n) { return !!lostIn[n][k]; }); }

    /* What came back for the folders that were claimed with the mark T (or, for one that is new or waits for a yes, last looked at then), all in one write. It is worked out in the newest copy, whatever others have done meanwhile: a folder that was disconnected or claimed by somebody else since is left alone.
       got: { key: { done: answer } or { failed: word } }. o.sure: so many may be marked as missing, somebody said so. o.any: whoever claimed it last */
    function settle(ids, got, T, o) {
      var sum = null; o = o || {}; return write(function (P, d) {
        var raw = sources1(d), t = { added: 0, gone: 0, back: 0, linked: 0, waiting: 0, many: null, left: ids.length }, new1 = [], now1 = Date.now();
        ids.forEach(function (k) {
          var s = find2(d, k), a = got[k] || { failed: "stopped" }, p, r; if (!s || !(o.any ? !C.held(s, now1) : s.state === "checking" ? s.who === T : s.tried === T && (s.state === "new" || o.sure && s.state === "many"))) return; t.left--;
          if (!a.done || !has(P, s.list)) { raw = C.put(raw, a.was ? C.unclaim(s, a.was) : C.missed(s, a.failed || "stopped", now1)); return; }
          p = P[s.list]; r = C.merge(s, p && Array.isArray(p.items) ? p.items : [], a.done, { now: now1, key: key1, sure: o.sure }); raw = C.put(raw, r.source); if (r.many) { t.many = r.many; if (recent && recent.id === k) recent.T = r.source.tried; return; }
          if (r.added.length || r.swapped.length || r.linked.length) set1(P, s.list, Object.assign({}, p, { savedAt: now1, items: r.items }));
          t.added += r.added.length; t.gone += r.gone.length; t.back += r.back.length; t.linked += r.swapped.length + r.linked.length; t.waiting += r.waiting; new1 = new1.concat(r.renamed);
        });
        if (t.left === ids.length) return "done"; if (!putSources(d, raw)) return { newer: true }; retitle(d, new1); sum = t;
      }, true).then(function (r) { return r && r.newer ? { newer: true } : sum || { left: ids.length }; });
    }
    function retitle(d, all) { // a file has a new name: so has its video, unless somebody typed a title for it
      if (!all.length) return; var T = d[OURS].titles && typeof d[OURS].titles === "object" ? Object.assign({}, d[OURS].titles) : {};
      all.forEach(function (x) { var e = (/\.\w{2,4}$/.exec(x.name) || [""])[0], t = has(T, x.link) ? T[x.link] : ""; if (!t || C.spot({ path: x.path, name: t + e }) === x.was) T[x.link] = neat(x.name.slice(0, x.name.length - e.length)); }); d[OURS].titles = T;
    }
    /* Checks folders, one after another. First they are claimed in the lists, in one write: the database refuses the second of two writers, who then finds them claimed. only: the key of the one somebody pressed "Check now" for */
    function check1(only, sure) {
      var T = newKey().slice(0, 12), now1 = Date.now(), mine = [], why = "", was1 = null, let1; if (atWork) return Promise.resolve({ failed: "busy" }); atWork = true; let1 = marked(T);
      return write(function (P, d) {
        var raw = sources1(d), all = C.read(raw), ids = all.filter(function (s) { return knows[s.id] && has(P, s.list); }).map(function (s) { return s.id; }), c = all.filter(function (s) { return s.state === "checking" && s.who === T && ids.indexOf(s.id) >= 0; }), s;
        if (c.length) { mine = c.map(function (s) { return s.id; }); return "done"; } /* it had arrived after all */ c = C.claim(raw, now1, ids, only, T); mine = c.ids; was1 = only ? find2(d, only) : null;
        if (!mine.length) { s = only && find2(d, only); why = !only ? "none" : !s ? "gone" : C.held(s, now1) ? "held" : knows[only] ? "too-soon" : "not-allowed"; return "done"; } if (!putSources(d, c.raw)) { mine = []; why = "newer"; return "done"; }
      }, true).then(function () {
        var got = bare(), left1 = mine.slice(), stop1 = ""; if (!mine.length) return { failed: why };
        return (function next() {
          var k = left1.shift(); if (!k) return settle(mine, got, T, { sure: sure }).then(function (r) { if (only && !got[only].done) r.failed = got[only].failed; if (only && got[only].done) r.halt = got[only].done.halt; return r; });
          if (stop1) { got[k] = { failed: stop1 }; return next(); }
          var rd = reads = { id: k, now: 0, of: 0 }; tell("reads");
          return ask1("check", { key: k, by: only ? "hand" : "itself" }, function (p) { if (reads === rd) { Object.assign(rd, p); tell("reads"); } }).then(function (r) { reads = null; got[k] = r; if (only && (["enough", "too-soon", "no"].indexOf(r.failed) >= 0 || rd.stop && r.failed === "stopped")) r.was = was1; if (rd.stop && r.failed === "stopped") stop1 = "stopped"; /* "no": the person left the login */ if (r.done && only) recent = { id: k, T: T, a: r, at: Date.now() }; if (r.failed === "slow-down" || r.done && r.done.halt === "slow-down") stop1 = "slow-down"; else if (r.failed === "silent") stop1 = "stopped"; return next(); }); // the first "slow down" ends it for all of them
        })();
      }).then(function (r) { atWork = false; let1(true); return r; }, function (e) { atWork = false; let1(false); throw e; });
    }
    /* Every check has a mark in this browser and holds a lock of that name as long as its page is there. A mark without its lock belongs to a page that was closed or reloaded midway:
       then the folders it had claimed are given free, or everybody would see "Checking" for an hour */
    var MARKS = KEY + "_checks", LOCK = "roomtheme_check_";
    function marks1(T, v) { var o = load(MARKS, null), k; if (!C.plain(o)) o = {}; if (v) o[T] = v; else delete o[T]; for (k in o) if (!(Date.now() - o[k] < 36e5)) delete o[k]; store(MARKS, Object.keys(o).length ? o : null); }
    function marked(T) { var L = navigator.locks, end = null, over = false; marks1(T, Date.now()); if (L && L.request) L.request(LOCK + T, function () { return new Promise(function (go) { end = go; if (over) go(); }); }).catch(function () {}); return function (done) { over = true; if (end) end(); if (done) marks1(T); }; }
    var swept = false; function sweepMarks() {
      var L = navigator.locks, o = load(MARKS, null); if (swept || !doc) return; swept = true; if (!C.plain(o) || !L || !L.query) return;
      L.query().then(function (q) {
        var on = (q.held || []).concat(q.pending || []).map(function (l) { return l.name; }); return Object.keys(o).filter(function (T) { return on.indexOf(LOCK + T) < 0; }).reduce(function (p, T) {
          return p.then(function () { var ids = src.filter(function (s) { return s.state === "checking" && s.who === T; }).map(function (s) { return s.id; }); return ids.length ? settle(ids, bare(), T) : null; }).then(function () { marks1(T); });
        }, Promise.resolve());
      }).catch(function () {});
    }
    function checkNow(k) { // an answer that was read but couldn't be written down a moment ago is still here: the site isn't asked for it again
      var x = recent, s = find2(doc, k), g = bare(); if (atWork || !x || x.id !== k || !s || s.state !== "checking" || s.who !== x.T || Date.now() - x.at > 600000) return check1(k); g[k] = x.a; return settle([k], g, x.T);
    }
    function markAll(k, n) { // the person has said that so many are really gone. The answer they were asked about is still here if this page got it a moment ago; otherwise the folder is read again
      var x = recent, s = find2(doc, k); if (x && x.id === k && s && s.tried === x.T && Date.now() - x.at < 600000) return settle([k], (function (g) { g[k] = x.a; return g; })(bare()), x.T, { sure: n }); return check1(k, n);
    }
    // By itself: once a day for each folder, some minutes after the page has opened. The tabs of one browser take turns by a lock, different people by the claim. When the database doesn't take the write, that was the only try
    function daily() {
      if (!conn || !script || !script.ready || gaveUp || atWork || doc && !src.length) return Promise.resolve();
      function run() { return pull().then(hello1).then(function () { var ids = Object.keys(knows); if (!script || !ids.length || !C.claim(sources1(doc), Date.now(), ids.filter(function (k) { var s = find2(doc, k); return s && has(doc.playlists, s.list); })).ids.length) return; return check1().catch(function () { gaveUp = true; }); }, function () {}); }
      var L = navigator.locks; function one(label, then) { return L.request(label + "folders_" + room, { ifAvailable: true }, function (l) { return l ? then() : null; }); } return L && L.request ? one(MINE, function () { return one(THEIRS, run); }) : run(); // theirs as well, so an earlier version in another tab doesn't check at the same time
    }
    function wait1(ms) { clearTimeout(dayT); dayT = setTimeout(function () { function on1() { wait1(rules.again); } daily().then(on1, on1); }, ms); }

    /* Connecting. The script asks the person itself, in its own box: for the address, for a login, and for a yes to many links. No address ever passes through this page. It answers with the videos, all with their links, or with nothing.
       way: "new" for a new list, "list" for one that is there, "again" for a folder that this browser may not check yet, which is s0. When the folder turns out to be the wrong one, the same box says so and asks once more.
       Answers { failed: word } or { id, answer }. Then the folder is written down, and endBox closes the box, whatever came of it */
    function fetch1(way, s0, place) { // place: where in this page the script may show its box. Only for a script that says it can: others refuse a question they don't know
      var was = "", name = ""; return (function go() {
        var k = s0 ? s0.id : newKey(); if (!s0) note(k, { at: Date.now(), on: at1() });
        return ask1("connect", Object.assign({ key: k, way: way, was: was, name: name }, place && script && script.place ? { place: place } : null)).then(function (r) {
          if (r.done && r.done.halt) r = { failed: r.done.halt }; if (!r.done) { if (!s0) refused1(k, r.failed); return r; }
          var s = s0 ? find2(doc, k) : src.filter(function (x) { return has(doc.playlists, x.list) && x.name === (r.done.name || x.name) && C.sameFolder(x, r.done.files); })[0];
          if (!s0 && s) { unlook(k); was = "already"; name = s.list; return go(); } if (s0 && !s) return { failed: "gone", id: k };
          if (s0 && !C.sameFolder(s, r.done.files)) { ask1("forget", { key: k }); was = "other"; name = neat(s.name); return go(); } return { id: k, answer: r.done };
        });
      })();
    }
    function endBox(k) { if (k) ask1("end", { key: k }); }
    function joined(name, k, a, off) { // whoever asks gives the key up (unlook) when it comes to nothing. off: as in start1
      var c = conn, T = Date.now(), n = 0; function half1(e) { e.half = true; throw e; }
      return write(function (P, d) { var s = find2(d, k); if (s) { T = s.tried; return "done"; } if (off()) return { off: true }; if (!has(P, name)) return { gone: true }; if (!putSources(d, C.put(sources1(d), C.make(k, name, a.name || "Folder", script ? script.site : "", T)))) return { newer: true }; }, true, posting(k)).then(function (r) {
        if (r && (r.gone || r.newer || r.off)) return r;
        return (function back1() {
          return call(c).then(sound1).then(function (d) {
            if (conn !== c) return { failed: "stopped" }; if (find2(d, k)) { proven(false); knows[k] = true; var g = bare(); g[k] = { done: a }; return settle([k], g, T).then(function (x) { hello(); return x; }, half1); }
            if (rev(d) < wrote.rev && ++n < 4) return new Promise(function (go) { setTimeout(go, 1500); }).then(back1); if (rev(d) < wrote.rev) return { unsure: true }; // it still shows its old copy
            if (!has(d, OURS)) proven(true); take(d); return { lost: true };
          }, half1);
        })();
      }, function (e) { if (e.why === "said" && !e.half) return { lost: true }; e.open = open1(k); throw e; }); // it takes nothing but lists
    }
    /* A new list from a folder: nothing is made before the folder was allowed and read, and then the list, its videos and the connection go in with one write, so nobody ever sees a half of it.
       The script keeps a permission from "Allow" on. Until the list is there its key is noted in this browser, and whatever ends without a list ends with the script forgetting that key */
    var LOOSE = KEY + "_loose"; // { key: { at: when, on: the database then, up: given up. db, rev: a write with it has gone to this database, made from this revision, and nobody knows yet whether it arrived } }
    function at1() { return conn ? String(C.hash(conn.baseUrl + " " + conn.dbId)) : ""; } // which database, without its address
    function notes() { var o = load(LOOSE, null), out = bare(); if (o && typeof o === "object") Object.keys(o).forEach(function (k) { var n = o[k]; if (n && typeof n === "object" && +n.at) out[k] = n; else if (+n) out[k] = { at: +n }; }); return out; }
    function note(k, n) { var o = notes(); if (n) o[k] = n; else delete o[k]; store(LOOSE, Object.keys(o).length ? o : null); }
    function open1(k) { var n = notes()[k]; return !!n && !!n.db; }
    function posting(k) { var was; return function (base) { if (base === null) return note(k, was); was = notes()[k] || { at: Date.now() }; note(k, { at: Date.now(), db: at1(), rev: base }); }; } // for write: called with the revision before it is sent, and with null when the database has turned it down
    /* A key that is in the lists stays. One that never went to a database is forgotten as soon as it is given up. For one that did it depends on which database this page is connected to now.
       That same one: it is settled there, by a reading of a later revision without it, or by a reading ten minutes after the write, because by then the write has either arrived or never will. A timer sees to that reading while the page is open.
       Another one, or none: this page can't see whether the write arrived. So the key stays until that database is connected again and has been read.
       A key that nobody has given up may belong to another page that is still at work, so it is left alone for a day, and after that it needs such a reading as well. "on" is the database the person was connected to when it began */
    var looseT; function tidy() {
      var o = notes(), all = Object.keys(o), ours = all.length && doc && has(doc, OURS) ? JSON.stringify(doc[OURS]) : "", here = at1(), now1 = Date.now(), next = 0; clearTimeout(looseT);
      all.forEach(function (k) {
        if (ours.indexOf(k) >= 0) { if (!unproven) note(k, null); return; } /* unproven: this database has never kept our part before, and may still lose it */ if (!script) return;
        var n = o[k], never = !!n.up && !n.db, same1 = !!conn && (n.db || n.on || here) === here, seen1 = same1 && !!doc && (!!n.db && rev(doc) > n.rev || readAt - n.at >= 600000), till = n.at + (!n.up ? 864e5 : never || seen1 ? 0 : 600000);
        if (!never && !same1) return; // it may be in use in a database that this page can't read now
        if (now1 < till) { next = Math.min(next || till, till); return; } if (!never && !seen1) return; // its time is up, but the lists haven't been read since: the next reading tells
        ask1("forget", { key: k }).then(function (r) { if (r.done) note(k, null); });
      });
      if (next) looseT = setTimeout(function () { if (conn) pull().catch(tidy); else tidy(); }, Math.min(next - now1 + 1000, 2e9)); // what is over has no timer, so a database that doesn't answer isn't asked again and again
    }
    function refused1(k, why) { if (why === "no") note(k, null); else unlook(k); } // after a "No" the script has kept nothing
    function unlook(k) { var n = notes()[k]; if (!n) return; n.up = 1; note(k, n); if (n.db && n.db === at1()) pull().catch(tidy); else tidy(); }
    function taken1(P, name) { return Object.keys(P).some(function (n) { return same(n, name); }); }
    // off(): the person has gone back on it, or is connected to another database. Answers { list }, or { taken }, { newer }, { off }, { unsure } or { lost } when the database doesn't keep our part. With all of those nothing was made
    function start1(name, k, a, off) {
      var c = conn, n = 0, made = Date.now(), at = name, put = false;
      function kept1() { // our part went in just now, and it wasn't to be seen yet
        if (!unproven) return plain ? { lost: true } : null; if (++n > 3) return { unsure: true, open: open1(k) };
        return new Promise(function (go) { setTimeout(go, 1500); }).then(function () { return call(c).then(sound1); }).then(function (d) { if (conn !== c) return { off: true }; if (unproven && rev(d) >= unproven.rev) { judge(d); take(d); } return kept1(); });
      }
      return write(function (P, d) { // is there room for our part? If it is there, there is. If not, an empty one goes in first, which nobody sees
        if (find2(d, k)) return "done"; if (off()) return { off: true }; if (kind1(d) === "newer") return { newer: true }; if (taken1(P, name)) return { taken: true }; if (kind1(d) !== "none") return "done"; d[OURS] = { v: 1, folders: [] }; put = true;
      }, true).then(function (r) { return r === "done" ? null : r || kept1(); }, function (e) { if (put && e.why === "said") return { lost: true }; throw e; }).then(function (r) {
        return r || write(function (P, d) {
          var s = find2(d, k), now1 = Date.now(), m; if (s) { at = s.list; return "done"; } if (off()) return { off: true }; if (taken1(P, name)) return { taken: true };
          m = C.merge(C.make(k, name, a.name || "Folder", script ? script.site : "", now1), [], a, { now: now1, key: key1 }); set1(P, name, { savedAt: made, items: m.items }); if (!putSources(d, C.put(sources1(d), m.source))) return { newer: true };
        }, true, posting(k)).then(function (r) { if (r && r !== "done") return r; proven(false); knows[k] = true; note(k, null); hello(); return { list: at }; }, function (e) { e.open = open1(k); throw e; });
      });
    }
    function allow1(k, off, place) { // another browser, or another person with the script: is it really the same folder?
      return hello1().then(function () { // may this browser check it already, since another tab was allowed to? Then that permission is not ours to give back
        var had = !!knows[k], s0 = find2(doc, k); function back1(r) { if (!had) { delete knows[k]; ask1("forget", { key: k }).then(hello); } return r || { failed: "stopped" }; } if (!s0) return { failed: "gone" };
        return fetch1("again", s0, place).then(function (r) {
          if (!r.id) return r; if (off()) return Object.assign(back1(), { id: k }); if (r.failed) return back1(r); var g = bare(), a = { done: r.answer }; knows[k] = true; hello(); g[k] = a; recent = { id: k, T: 0, a: a, at: Date.now() };
          return settle([k], g, 0, { any: true }).then(function (x) { x = off() ? back1() : x; x.id = k; return x; }, function (e) { endBox(k); if (off()) return back1(); throw e; });
        });
      });
    }
    function unhook(k) { return write(function (P, d) { var raw = sources1(d), less = C.drop(raw, k); if (less.length === raw.length) return "done"; if (!putSources(d, less)) return { newer: true }; }, true).then(function (r) { if (r && r.newer) return r; ask1("forget", { key: k }); return null; }); }
    function rehook(k, name) { return write(function (P, d) { var s = find2(d, k); if (!s || !has(P, name)) return { gone: true }; if (s.list === name) return "done"; if (!putSources(d, C.put(sources1(d), C.moveTo(s, name, links(P[name]), key1)))) return { newer: true }; }, true).then(function (r) { return r === "done" ? null : r; }); }
    function sweepLost(name, shown) { // only those the person was shown, and only if they are still missing
      var n = 0; return write(function (P, d) { if (!has(P, name)) return { gone: true }; var p = P[name], c = C.clear(sources1(d), name, p && Array.isArray(p.items) ? p.items : [], shown, key1); if (!c.removed.length) return "done"; if (!putSources(d, c.raw)) return { newer: true }; n = c.removed.length; set1(P, name, Object.assign({}, p, { savedAt: Date.now(), items: c.items })); }, true).then(function (r) { return r && r !== "done" ? r : { removed: n }; });
    }


    /* ----- what is in it. The database has links only: titles and lengths come from CyTube ----- */
    function item(url) { // null when CyTube can't play such a link
      if (has(seen, url)) return seen[url]; var m = null; try { var p = /^https?:\/\/(www\.)?cytu\.be\//i.test(url) ? null : parseMediaLink(url); /* what the userscript saves for a video without a link */ if (p && p.type && p.id) m = { url: url, type: p.type, id: String(p.id), key: p.type + ":" + p.id }; } catch (e) { m = null; } if (++parsed > 20000) { seen = {}; parsed = 0; } return seen[url] = m;
    }
    var parsed = 0; function index() {
      F = rawFolders(doc).map(function (f) { return { id: fid(f), name: f.name.trim(), lists: sorted(f.lists.slice()) }; }).sort(function (a, b) { return a.name.localeCompare(b.name, undefined, { sensitivity: "base", numeric: true }); }); inF = bare(); F.forEach(function (f) { f.lists.forEach(function (n) { inF[n] = f; }); }); bumpL = bare(); bumpG = bare(); rawBumps(doc).forEach(function (b) { (b.of === "list" ? bumpL : bumpG)[b.is] = b.from; });
      var T = kind1(doc) === "ok" && doc[OURS].titles; shared = bare(); if (T && typeof T === "object") Object.keys(T).forEach(function (u) { var m = item(u); if (m && m.type === "fi" && good(m, T[u])) shared[m.key] = neat(T[u]); });
      sorted2();
      wanted = {}; Object.keys(doc.playlists).forEach(function (n) { links(doc.playlists[n]).forEach(function (u) { var m = item(u); if (m) wanted[m.key] = 1; }); }); Object.keys(queued()).forEach(function (k) { learn(queued.media[k]); }); }
    function names() { return doc ? sorted(Object.keys(doc.playlists)) : []; }
    function items(name) { return doc && has(doc.playlists, name) ? links(doc.playlists[name]).map(function (u) { return item(u) || { url: u, key: "", type: "", id: "" }; }) : []; }
    /* CyTube calls a file "Raw Video" unless it is told a title or finds one inside. So: the title somebody typed for it, shared through the database or typed here a moment ago; the title this browser has seen it with; or else the file's own name */
    var RAW = /^raw (video|audio|file)$/i;
    function filed(u) { try { return decodeURIComponent(new URL(u).pathname.split("/").pop()).replace(/\.\w{2,4}$/, "").trim().slice(0, 200); } catch (e) { return ""; } }
    function title(m) { var t = titles[m.key], n = shared[m.key] && !(t && t[2]) ? shared[m.key] : t ? t[0] : ""; return m.type === "fi" && (!n || RAW.test(n)) ? filed(m.id) || n : n; }
    function secs(m) { var t = titles[m.key]; return t ? t[1] : 0; }
    function sum1(all) { var s = 0, miss = 0; all.forEach(function (m) { if (titles[m.key]) s += secs(m); else miss++; }); return { secs: s, miss: miss }; }
    var keep; function learn(m) { if (!m || !m.title) return false; var k = m.type + ":" + m.id, t = titles[k]; if (t && RAW.test(m.title) && !RAW.test(t[0])) m = { type: m.type, id: m.id, title: t[0], seconds: m.seconds }; if (!wanted[k] || t && t[0] === m.title && t[1] === (m.seconds || 0)) return false; titles[k] = [String(m.title).slice(0, 200), m.seconds || 0]; keep1(); return true; }
    function keep1() { clearTimeout(keep); keep = setTimeout(function () { for (var x in titles) if (!wanted[x]) delete titles[x]; store("titles", titles); tell("titles"); }, 1500); } // told when they are kept: the totals in the overview are counted again
    // CyTube remembers every video that was ever added here to stay, with its title. An empty search gets them all; asked once, and only if something is missing
    function library() { if (tried || !doc || !hasPermission("seeplaylist") || !Object.keys(wanted).some(function (k) { return !titles[k]; })) return; tried = true; asked = Date.now(); socket.emit("searchMedia", { source: "library", query: "" }); }
    function coming() { var o = bare(); up.line.forEach(function (q) { o[q.key] = 1; }); jobs.forEach(function (j) { j.left.forEach(function (m) { o[m.key] = 1; }); }); sent.forEach(function (x) { o[x.m.key] = 1; }); return o; } // what is in Up Next, or on its way there
    function queued() { var o = {}; queued.media = {}; [].forEach.call((id("queue") || side).children, function (li) { var m = $(li).data("media"); if (m) { o[m.type + ":" + m.id] = li; queued.media[m.type + ":" + m.id] = m; } }); return o; }

    /* ----- adding many: one at a time, at the speed CyTube allows, and it can be stopped =====
       CyTube lets a member add 3 at once and then one a second, a moderator 10 and then two a second, and refuses the rest. */
    var jobs = [], sent = [], overdue = [], heard1 = -1e9, last = -1e9, spare = 0, slow = 0, clock1, off = false, NEXT = 100;
    function mod() { return CLIENT.rank >= 2; }
    function pace() { return spare > 0 ? 260 : (mod() ? 540 : 1060) + slow; }
    function allowed(next) { return hasPermission("playlistadd") && (!next || hasPermission("playlistnext")); }
    function add(name, all, o) { // o: next, temp, quiet. Answers with the job, which goes on by itself
      var here = bare(), now1 = document.querySelector("#queue > .queue_active"), on = now1 && $(now1).data("media"), had = {}, j = { name: name, next: !!o.next, temp: !!o.temp, quiet: !!o.quiet, left: [], had: 0, done: 0, lost: [], uids: [], n: bare(), got: [], back: bare(), why: "", then: o.then, each: o.each, more: 0 };
      up.line.forEach(function (q) { here[q.key] = 1; }); // not from the rows on the page: one that was deleted stays there until it has slid away, and CyTube does that one after another
      all.forEach(function (m) { if (!m.key) return j.lost.push([m, "CyTube can\u2019t play this link"]); if (has(had, m.key)) return j.had++; had[m.key] = 1; if (o.next ? on && on.type + ":" + on.id === m.key : has(here, m.key)) return j.had++; j.left.push(m); });
      if (o.next && j.left.length > NEXT) j.more = j.left.splice(NEXT).length; j.left.forEach(function (m, i) { j.n[m.key] = i; }); if (o.next) { j.left.reverse(); } // each one lands right after what is playing, so the last goes first
      j.total = j.left.length; if (o.first) jobs.unshift(j); else jobs.push(j); step(); return j;
    }
    function step() {
      clearTimeout(clock1); var j = jobs[0], now1 = performance.now(), wait = 250; if (!j) return tell("job"); if (off) return tell("job");
      sent = sent.filter(function (x) { if (now1 - Math.max(x.at, heard1) < 25000) return true; x.job.lost.push([x.m, "CyTube didn\u2019t answer"]); overdue.push(x); return false; }); // it looks files up one after another: as long as answers come, the others are only waiting their turn
      var most1 = hasPermission("playlistmove") ? 4 : 1; // whoever can't put a late one in its place sends them one at a time
      if (j.left.length && !allowed(j.next)) end(j, "You may not add videos here right now, so it stopped.");
      if (!j.left.length) { if (!sent.some(function (x) { return x.job === j; })) { jobs.splice(jobs.indexOf(j), 1); tell("job"); if (!j.told) { j.told = true; tell(j); if (j.then) j.then(j); } return step(); } }
      else {
        if (now1 - last > 6000) spare = mod() ? 9 : 3;
        wait = last + pace() - now1; if (wait <= 0 && sent.length < most1) { var m = j.left.shift(); last = now1; spare--; sent.push({ m: m, job: j, at: now1 }); var q1 = { id: m.id, type: m.type, pos: j.next ? "next" : "end", temp: j.temp }; if (m.type === "fi" && (m.name || title(m))) q1.title = neat(m.name || title(m)); socket.emit("queue", q1); wait = pace(); } else if (sent.length >= most1) wait = 1000;
      }
      tell("job"); clock1 = setTimeout(step, Math.max(20, wait));
    }
    function end(j, why) { j.why = why; j.missed = j.left.length; j.left = []; }
    function cancel() { jobs.slice().forEach(function (j) { end(j, "Stopped."); }); step(); }
    function pick1(f) { for (var i = 0; i < sent.length; i++) if (f(sent[i])) return sent.splice(i, 1)[0]; return null; }
    function landed(d) {
      var m = d.item.media, k = m.type + ":" + m.id, o; learn(m); if (!same(d.item.queueby, CLIENT.name)) return; if (m.type === "fi" && titles[k] && !RAW.test(m.title) && neat(m.title) !== shared[k] && (shared[k] || good({ id: String(m.id) }, m.title))) { titles[k][2] = 1; keep1(); } // typed here, or another one than everybody has
      if (!sent.length && !overdue.length) return; var x = pick1(function (s) { return s.m.id === String(m.id) && s.m.type === m.type; }) || pick1(function (s) { return s.m.type === m.type && s.m.type !== "yt"; }); // some sites answer with another spelling of the id
      if (!x && (o = overdue.filter(function (s) { return s.m.id === String(m.id) && s.m.type === m.type; })[0])) { overdue.splice(overdue.indexOf(o), 1); o.job.lost = o.job.lost.filter(function (l) { return l[0] !== o.m; }); x = o; } // it came after all
      if (x) { heard1 = performance.now(); slow = Math.max(0, slow - 10); x.job.done++; x.job.uids.push(d.item.uid); if (x.job.each) x.job.each(x.m, d.item); else order1(x.job, x.m, d.item.uid); step(); }
    }

    /* ----- in the order they were given -----
       A video can come in behind later ones: refused as too quick and sent again, or CyTube took long to look it up. It then goes behind the one that comes before it in the list.
       One move at a time, each after the last has been confirmed, and only behind a video that is still to come (see up.lasts). A move without an answer: CyTube's whole list tells
       whether the video is still there. If it isn't, it is added once more. */
    var late = [], moving = null, missing = [], just = [], clock2;
    function order1(j, m, uid) {
      var e = { j: j, m: m, n: j.n[m.key], uid: uid, tries: 0 }, all = j.got, i = all.length; while (i && all[i - 1].n > e.n) i--; all.splice(i, 0, e); if (j.next ? i === 0 && !late.length : i === all.length - 1) return; // where it should be
      e.late = true; late.push(e); turn();
    }
    function placed(e) { e.late = false; var i = late.indexOf(e); if (i >= 0) late.splice(i, 1); }
    function gone1(e) { placed(e); var i = e.j.got.indexOf(e); if (i >= 0) e.j.got.splice(i, 1); }
    function turn() {
      if (moving) return; /* its own clock runs */ clearTimeout(clock2); if (off || !late.length) return; if (!hasPermission("playlistmove")) { late.slice().forEach(placed); return; }
      var e = late[0], is = up.at(e.uid), all = e.j.got, k = all.indexOf(e), i, p = -1, s = -1, now1 = up.at(up.cur), to, owed; if (is < 0) { gone1(e); return turn(); } if (now1 < 0) return; // CyTube says first that a video has ended and then what plays now: until then nobody knows what is still to come
      function ahead(x) { var a = x.late ? -1 : up.at(x.uid); return a > now1 ? a : -1; }
      for (i = k - 1; i >= 0 && p < 0; i--) p = ahead(all[i]); for (i = k + 1; i < all.length && s < 0; i++) s = ahead(all[i]); // the one before it and the one after it, of those that are still to come
      if (e.home) { i = up.at(e.home); e.home = 0; if (e.uid !== up.cur || i < 0 || i > is || e.tries > 5) { placed(e); return turn(); } while (i && up.came[up.line[i - 1].uid] > e.sent1 && !up.had[up.line[i - 1].uid]) i--; /* one that came in as "next" meanwhile was jumped over too */ e.next = 0; e.back = true; return send1(e, i ? up.line[i - 1].uid : "prepend"); }
      owed = e.owed && up.missed(e.uid) && e.tries < 6; if (!owed && (is <= now1 || (p < 0 || p < is) && (s < 0 || is < s))) { placed(e); return turn(); }
      to = p >= 0 ? p : s >= 0 ? s - 1 : now1; if (to === now1 && !up.lasts()) { clock2 = setTimeout(turn, 1000); return; }
      e.next = to > is && !owed ? up.line[is + 1].uid : 0; send1(e, up.line[to].uid);
    }
    function send1(e, after1) { clearTimeout(clock2); moving = e; e.tries++; e.sent1 = performance.now(); socket.emit("moveMedia", { from: e.uid, after: after1 }); clock2 = setTimeout(silent, 4000); }
    function silent() { if (!moving) return; missing.push(moving); placed(moving); moving = null; hunt(); turn(); }
    function hunt() { if (missing.length && !off && !up.ask()) setTimeout(hunt, 5000); }
    function moved(d) {
      if (!moving || d.from !== moving.uid) return; var e = moving; clearTimeout(clock2); placed(e); moving = null; e.owed = false; if (e.back) { e.back = false; again(e.j); }
      e.sure1 = performance.now(); just = just.filter(function (x) { return x !== e; }).concat(e); amiss(e); turn();
    }
    /* What was playing can end while a move is on its way. CyTube takes the next video at once but says so a little later, so "moved" and "this plays now" come in either order:
       both look, and the second one for 5 s after a move. Later it is somebody's own choice to go past a video */
    function amiss(e) {
      var i = e.next ? up.at(e.next) : -1; if (e === moving) return;
      if (e.uid === up.cur) { if (i < 0 || i > up.at(e.uid) || up.had[e.next] > e.sent1) return; e.home = e.next; } // it began to play itself: those it went behind would never have their turn, so it goes back in front of them
      else if (up.missed(e.uid)) e.owed = true; else return; // it is before what plays now: it goes behind that
      if (!e.late) { e.late = true; late.unshift(e); }
    }
    function plays1() { var t = performance.now(); just = just.filter(function (e) { return t - e.sure1 < 5000; }); just.forEach(amiss); turn(); }
    function again(j) { var c = up.at(up.cur), most1 = -1; j.got.map(function (x) { return [up.at(x.uid), x]; }).filter(function (x) { return x[0] > c && !x[1].late; }).sort(function (a, b) { return a[0] - b[0]; }).forEach(function (x) { if (x[1].n > most1) most1 = x[1].n; else { x[1].late = true; late.push(x[1]); } }); } // which of them aren't where they should be
    function left2(d) { late.concat(moving || [], missing).forEach(function (e) { if (e.uid === d.uid) { gone1(e); missing = missing.filter(function (x) { return x !== e; }); if (moving === e) moving = null; } }); turn(); } // somebody took it out: that is not for us to mend
    function relisted(away) { // away: something else plays than when the line dropped. Whether one of these had its turn meanwhile nobody can say, so none is put in again or moved behind what plays now
      if (away) late.concat(missing).forEach(function (e) { e.owed = false; e.next = e.home = 0; e.back = false; });
      missing.splice(0).forEach(function (e) {
        if (away && (up.at(e.uid) < 0 || up.missed(e.uid))) return gone1(e); if (up.at(e.uid) >= 0) { if (e.tries < 3) { e.owed = up.missed(e.uid); e.late = true; late.push(e); } return; } gone1(e); var j = e.j; if (j.back[e.m.key]) return; j.back[e.m.key] = 1; j.done--; j.left.unshift(e.m); if (jobs.indexOf(j) < 0) jobs.push(j); step();
      }); turn();
    }
    function refused(d) { // true: it was one of ours, and is dealt with here
      var x = pick1(function (s) { return d.id != null ? s.m.id === String(d.id) : s.m.url === d.link; }), t = String(d.msg || ""); if (!x) return false; heard1 = performance.now(); var j = x.job;
      if (/too quickly/i.test(t)) { slow = Math.min(1500, slow + 150); spare = 0; last = performance.now() + 700; if (j.why) j.missed++; else j.left.unshift(x.m); }
      else if (/already on the playlist/i.test(t)) j.had++;
      else { j.lost.push([x.m, t]); if (/limit reached|limit exceeded/i.test(t)) end(j, /per user/.test(t) ? "This room lets each person add only so much, and you are there." : "Up Next is full: CyTube takes no more."); }
      step(); return true;
    }
    var cutAt = 0;
    function lostLine() { if (!off) cutAt = up.cur; off = true; just = []; sent.splice(0).reverse().forEach(function (x) { if (x.job.why) x.job.missed++; else x.job.left.unshift(x.m); }); clearTimeout(clock1); clearTimeout(clock2); if (moving) { missing.push(moving); placed(moving); moving = null; } overdue = []; tell("job"); }
    function backAgain() { if (!off) return; setTimeout(function () { if (!off) return; off = false; last = performance.now(); spare = 0; var here = queued(); jobs.forEach(function (j) { if (!j.next) j.left = j.left.filter(function (m) { if (!has(here, m.key)) return true; j.done++; var q = up.line.filter(function (x) { return x.key === m.key; })[0]; if (q && !j.each) order1(j, m, q.uid); return false; }); }); relisted(up.cur !== cutAt); step(); }, 3000); }
    function progress() { var j = jobs[0]; if (!j) return null; var left = jobs.reduce(function (n, x) { return n + x.left.length; }, 0) + sent.length; return { name: j.name, at: j.total - j.left.length - sent.filter(function (x) { return x.job === j; }).length, of: j.total, secs: left * ((mod() ? 540 : 1060) + slow) / 1000, off: off, quiet: jobs.every(function (x) { return x.quiet; }) }; }

    function begin() {
      window.addEventListener("message", heard2); hello(); if (!S.LISTS) return; lookup(); wait1(rules.first);
      var results1 = Callbacks.searchResults, fail = Callbacks.queueFail;
      Callbacks.searchResults = function (d) { if (asked && d && d.source === "library") { var slow1 = Date.now() - asked > 30000, n = 0; asked = 0; if (!slow1) { (d.results || []).forEach(function (m) { if (learn(m)) n++; }); if (n) tell("titles"); return; } } results1.apply(this, arguments); };
      Callbacks.queueFail = function (d) { if (!refused(d || {})) fail.apply(this, arguments); };
      after("moveVideo", moved); after("delete", left2); after("setCurrent", plays1); after("changeMedia", function () { if (late.length) turn(); }); /* it has just begun: the best moment to put something behind it */ after("playlist", function () { if (!off) relisted(); }); after("queue", landed); after("disconnect", lostLine); after("connect", backAgain); tell("doc");
    }
    return { begin: begin, on: function (f) { subs.push(f); }, connect: connect, forget: forget, adopt: adopt1, invite: invite, invited: asked1, answer: answer, rules: rules, pull: pull, old: old, fresh: fresh, save: save, more: more, rename: rename, remove: remove, names: names, folders: folders, folder: folder, folderOf: function (n) { return inF[n] || null; }, makeFolder: makeFolder, place: place, nameFolder: nameFolder, dropFolder: dropFolder, fillFolder: fillFolder, setBump: setBump, bumpSet: bumpSet, bumpOf: bumpOf, bumped: bumped, stamp: function () { return turn1; }, items: items, item: item, live: live, lost: lost1, dead: dead, sources: sources, orphans: orphans, script: function () { return script; }, asTemp: asTemp, fetch: fetch1, endBox: endBox, joined: joined, start: start1, unlook: unlook, allow: allow1, unhook: unhook, rehook: rehook, sweep: sweepLost, checkNow: checkNow, markMissing: markAll, daily: daily, stopScript: function () { ask1("stop", {}); }, reading: function () { return reads; }, stopReading: function () { if (reads) { reads.stop = true; ask1("stop", {}); } }, at: at1, linked: function (k) { return src.some(function (s) { return s.id === k; }); }, owns: function (k) { return has(wanted, k); }, title: title, secs: secs, sum: sum1, library: library, queued: queued, coming: coming, add: add, drop: function (j) { end(j, "Stopped."); step(); }, cancel: cancel, progress: progress, allowed: allowed, most: NEXT,
      sig: function (n) { return doc && has(doc.playlists, n) ? sig(doc.playlists[n]) : ""; }, key: function (k) { gaveUp = false; if (conn) { conn = { baseUrl: conn.baseUrl, dbId: conn.dbId, token: k.trim() }; store(KEY, conn); } },
      is: function () { return { connected: !!conn, trying: trying, theirs: theirs, other: !!other && !conn, ready: !!doc, busy: busy, bad: bad, ours: doc ? kind1(doc) : "none", adding: jobs.length > 0 }; } };
  })();

  /* ===== Many videos added at once =====
     CyTube puts new rows in one after another and fades each in, 0.4 s apiece: 3,000 take twenty minutes. When more than a few wait, its own code still makes every row,
     but without the fade, as many as fit in a moment, and then the page gets its turn. Whatever it has queued between them (a removal, a move) keeps its place.
     Should CyTube's code ever be another, it goes its own way. */
  (function () {
    var Q = window.PL_ACTION_QUEUE, FEW = 5, start = [pump, 20000], more = false, round = 0, own = { queue: Callbacks.queue, playlist: Callbacks.playlist, setTemp: Callbacks.setTemp };
    var ok = !!Q && Array.isArray(Q._q) && [Q.next, Q.release, Q.reset, window.playlistFind, own.queue, own.playlist, own.setTemp].every(function (f) { return typeof f === "function"; }); if (!ok) return; var next = Q.next;
    function waits(n) { return !!Q._q[n] && !!Q._q[n].video; }
    Callbacks.queue = function (d) { var was = Q._q[Q._q.length - 1], e; own.queue.apply(this, arguments); e = Q._q[Q._q.length - 1]; if (e && e !== was && e !== start && d && d.item) e.video = d; }; // still waiting: remember which it is
    Q.next = function () { if (ok && Q._q[0] !== start) { for (var n = 0; n <= FEW && waits(n);) n++; if (n > (more ? 0 : FEW)) Q._q.unshift(start); } return next.apply(this, arguments); };
    // "Added" can be followed by "plays once" before the row is there, and CyTube then forgets that
    Callbacks.setTemp = function (d) { Q._q.forEach(function (e) { if (e.video && e.video.item.uid === d.uid) e.video.item.temp = d.temp; }); return own.setTemp.apply(this, arguments); };
    // the whole list anew: what still waits is in it already, and would be there twice
    Callbacks.playlist = function () { if (ok && (Q._q.length || Q._lock)) { round++; more = false; $("#queue li").stop(true); Q.reset(); window.PL_WAIT_SCROLL = false; } return own.playlist.apply(this, arguments); };
    function atTop(q) { // the first row in view, and where it is
      var all = q.children, lo = 0, hi = all.length - 1, mid; if (hi < 0 || q.scrollTop < 1) return null; while (lo < hi) { mid = lo + hi >> 1; if (all[mid].offsetTop + all[mid].offsetHeight > q.scrollTop) hi = mid; else lo = mid + 1; } return { li: all[lo], at: all[lo].offsetTop };
    }
    function pump(plq) {
      var t, long1 = document.hidden ? 1000 : 40, mine = round, q = id("queue"), show = $.fn.show, find = window.playlistFind, made = {}, top = atTop(q), other = false, late = false, back, e, d, li; frame.told(); t = performance.now(); // from here: finding one's place in a long list can take as long as that by itself
      function free() { if (mine === round) plq.release(); }
      var stand = Object.create(plq); stand.release = function () { back = true; if (late) free(); };
      $.fn.show = function (how, then) { if (how !== "fade" || typeof then !== "function") return show.apply(this, arguments); this.css("display", ""); then.call(this[0]); return this; };
      window.playlistFind = function (uid) { // the same row as its own finds. That one goes through the whole list for every video that goes behind another
        var l = made[uid]; if (l && l.parentNode === q) return l; for (l = q.firstElementChild; l && !l.classList.contains("pluid-" + uid);) l = l.nextElementSibling; if (l) made[uid] = l; return l || false;
      };
      try {
        do {
          e = Q._q.shift(); d = e.video; back = false; e[0].call(e, stand); if (!back) { late = true; ok = false; return; } // it waits for something I don't know
          li = d.after === "append" ? q.lastElementChild : d.after === "prepend" ? q.firstElementChild : (li = window.playlistFind(d.after)) && li.nextElementSibling; if (d.after !== "append") other = true;
          if (li && li.classList.contains("pluid-" + d.item.uid)) { made[d.item.uid] = li; frame.dress(li); } else frame.told();
        } while (waits(0) && performance.now() - t < long1);
      } catch (x) { ok = false; if (!find(d.item.uid)) Q._q.unshift(e); } finally { $.fn.show = show; window.playlistFind = find; }
      if (ok) frame.told(true); if (top && other) { q.style.overflowAnchor = "none"; var by = top.li.offsetTop - top.at; if (by) q.scrollTop += by; q.style.overflowAnchor = ""; } // what one is reading stays where it is
      more = ok && waits(0); setTimeout(free, 0);
    }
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
      if (folds) { var f = button("ll-fold", "", function () { if (beside() && key === "poll") { pollUp = false; heading(); } else fold(key, !cards[key].open); }); f.append(title, el("small")); cards[key].small = f.lastChild; cards[key].fold = f; c.append(f); }
      c.append(b); return c;
    }
    function fold(key, open) { var c = cards[key]; c.open = open; c.box.classList.toggle("ll-shut", !open); c.fold.setAttribute("aria-expanded", open); heading(); }
    var lookB = button("ll-btn", "", function () { menu("look", lookB); }, "Look"), fullB = button("ll-btn", "", press("#fullscreenbtn"), "Full screen"), moreB = button("ll-btn", "", function () { menu("main", moreB); }, "More");
    lookB.append(ic("look")); fullB.append(ic("full")); moreB.append(ic("more")); lookB.setAttribute("aria-haspopup", "menu"); moreB.setAttribute("aria-haspopup", "menu");
    function openWheel() { sound.wake(); wheel.open(); }
    var wheelB = button("ll-act ll-open-wheel", "", openWheel), skipB = button("ll-act", "", press("#voteskip")), skipI = ic("skip"), skipT = el("span", "", "Skip"), skipN = el("small");
    wheelB.setAttribute("aria-label", "Wheel"); [lookB, fullB, moreB].forEach(function (b) { b.title = ""; }); add(wheelB, ic("wheel"), el("span", "", "Wheel"), el("b")); add(skipB, skipI, skipT, skipN);
    // with the panel away, the same two sit in the black strip beside the video, under the line
    var mini = el("div", "ll-mini"), miniW = button("", "", openWheel, "Open the wheel"), miniS = button("", "", press("#voteskip"), "Vote to skip"), miniI = ic("skip"), two = el("div", "ll-two"); miniW.append(ic("wheel")); miniS.append(miniI); add(mini, miniW, miniS);
    function mirror() { // CyTube switches its button off both when you have voted and when you may not
      var v = id("voteskip"), m = /(\d+)\s*\/\s*(\d+)/.exec(v ? v.textContent : ""), no = !v || !can("voteskip") || !CHANNEL.opts || CHANNEL.opts.allow_voteskip === false, done = !no && v.disabled, say = (done ? "You voted to skip" : "Vote to skip") + (m ? ": " + m[1] + " of " + m[2] + " votes" : "");
      skipN.textContent = m && +m[1] ? m[1] + " of " + m[2] : ""; skipT.textContent = done ? "Voted" : "Skip"; skipI.className = miniI.className = "ll-ic ll-i-" + (done ? "tick" : "skip");
      [skipB, miniS].forEach(function (b) { b.disabled = done; b.hidden = no; if (b !== skipB) b.title = say; b.setAttribute("aria-label", say); }); skipB.dataset.say = done ? "You voted to skip" : "Vote to skip";
    }
    /* The top buttons are icons; the word of the one that is pointed at comes right below it, and never over another button.
       Looked up from the pointer's place, because a button that is switched off says nothing itself */
    var tipB = el("div", "ll-tip"), tipOf = null; tipB.hidden = true; tipB.setAttribute("aria-hidden", "true");
    function tip(b) {
      if (b && (b.hidden || b.getAttribute("aria-expanded") === "true")) b = null; if (b === tipOf) return; tipOf = b; tipB.hidden = !b; if (!b) return;
      tipB.textContent = b === skipB ? b.dataset.say : b === wheelB ? "Wheel" : b === lookB ? "Look" : b === fullB ? "Full screen" : "More"; if (tipB.parentNode !== side) side.append(tipB);
      var s = side.getBoundingClientRect(), r = b.getBoundingClientRect(), h = headB.getBoundingClientRect(), left = h.left + 8, right = h.right - 8, w1 = tipB.offsetWidth;
      var x = Math.max(left, Math.min((r.left + r.right - w1) / 2, right - w1)), y = h.bottom + 2, t1 = tabs.next.offsetHeight && tabs.next.getBoundingClientRect(); if (t1) y = (t1.top + t1.bottom) / 2 - .42 * parseFloat(getComputedStyle(tabs.next).fontSize) - tipB.offsetHeight; // Tabs: between the icons and the words of the tabs. Else beside a button of the line below, not on it
      side.querySelectorAll("button, input").forEach(function (o) { var q = o.getBoundingClientRect(); if (q.width && !headB.contains(o) && !tabBar.contains(o) && q.top < y + tipB.offsetHeight && q.bottom > y && q.left < x + w1 && q.right > x) x = Math.max(left, q.left - 4 - w1); });
      tipB.style.left = Math.round(x - s.left) + "px"; tipB.style.top = Math.round(y - s.top + side.scrollTop) + "px";
    }
    function tips(box) {
      var all = [wheelB, skipB, lookB, fullB, moreB];
      box.addEventListener("pointermove", function (e) { if (e.pointerType === "touch") return; tip(all.filter(function (b) { var r = b.getBoundingClientRect(); return r.width && e.clientX >= r.left && e.clientX < r.right && e.clientY >= r.top && e.clientY < r.bottom; })[0] || null); });
      ["pointerleave", "click", "focusout"].forEach(function (n) { box.addEventListener(n, function () { tip(null); }); }); box.addEventListener("focusin", function (e) { if (keys && all.indexOf(e.target) >= 0) tip(e.target); });
    }

    /* ----- adding: one field for links and for searching ----- */
    var form = el("form", "ll-add"), text = el("input"), lead = ic("plus"), wipe = button("ll-wipe", "", function () { clear(); text.focus(); }, "Clear"), find = el("section", "ll-find"), mine = -1e9;
    text.type = "text"; text.placeholder = "Paste a link or search"; text.setAttribute("aria-label", "Add to Up Next: paste a link, or search YouTube"); text.autocomplete = "off"; text.spellcheck = false; text.maxLength = 2000; wipe.append(ic("close")); add(form, lead, text, wipe);
    function isLink(t) { if (/^(https?:\/\/|www\.|youtu\.be\/)\S+$/i.test(t)) return true; try { return /^\w\w:\S+$/.test(t) && !!parseMediaLink(t).type; } catch (e) { return false; } }
    function withHttps(t) { return t.replace(/^(www\.|youtu\.be)/i, "https://$1"); }
    function isFile(t) { try { return parseMediaLink(t).type === "fi"; } catch (e) { return false; } }
    // Do added videos leave Up Next after they have played? A setting, shown in two menus and in CyTube's own "add as temporary" boxes, which all say the same. Somebody who may only add that way sees it on; what they chose is kept for when they may
    function once() { return !can("addnontemp") || prefs.once !== false; }
    function boxes() { var v = once(); lists.asTemp(v); $(".add-temp").prop("checked", v); [].forEach.call(find.querySelectorAll(".ll-once"), function (s) { s.textContent = v ? ", as temporary" : ""; }); }
    function setOnce(v) { if (can("addnontemp")) { prefs.once = !!v; store("prefs", prefs); } boxes(); sync(); }
    function onceHint(t) { return add(el("p", "", t), el("span", "ll-once", once() ? ", as temporary" : "")); }
    $(document).on("change", ".add-temp", function () { setOnce(this.checked); });
    var rights = window.handlePermissionChange; if (typeof rights === "function") window.handlePermissionChange = function () { var r = rights.apply(this, arguments); boxes(); return r; }; // it ticks the boxes, and leaves them ticked when the right comes
    function clear() { text.value = ""; typed(); }
    function where(next, end) { return add(el("div", "ll-where"), can("playlistnext") ? button("ll-pill ll-main", "Play next", next) : null, button("ll-pill" + (can("playlistnext") ? "" : " ll-main"), "Add to end", end)); }
    function hint(t) { return el("p", "ll-hint", t); }
    /* many links at once, one per line or with spaces or commas between, in quotes or brackets or not; words among them are left out. The field itself is one line of 2000 characters, so they are kept beside it and it says how many there are */
    var batch = null;
    function many(t) {
      var all = []; t.trim().split(/\s+/).forEach(function (w) { all.push.apply(all, w.split(/^https?:/.test(w) ? /,(?=https?:)/ : /,(?=["'(\[{<\u201C\u2018\u00AB]*(?:https?:\/\/|www\.|youtu\.be\/))/i)); }); // a whole address may hold ",www." itself
      all = all.map(unwrap).filter(isLink); return all.length > 1 ? all.map(withHttps) : null;
    }
    function unwrap(u) { // without what the text around it put there. A bracket or an apostrophe at the end goes only if it wasn't opened inside the address
      var q = /^["'(\[{<\u201C\u2018\u00AB]*/.exec(u)[0], quoted = /['\u2018]/.test(q), over = {}, n, c; u = u.slice(q.length);
      for (n = u.length; n; n--) { // each kind of bracket is counted once, however many there are
        c = u.charAt(n - 1); if (/[.,;">\u201D\u00BB]/.test(c) || quoted && /['\u2019]/.test(c)) continue; if (!/[)\]}]/.test(c)) break;
        if (over[c] === undefined) over[c] = u.slice(0, n).split(c).length - u.split(c === ")" ? "(" : c === "]" ? "[" : "{").length; if (over[c]-- <= 0) break;
      }
      return u.slice(0, n);
    }
    function hold(all) { batch = { all: all, label: all.length + " links" }; text.value = batch.label; typed(); text.focus(); }
    function sendAll(all, next) {
      if (!lists.allowed(next)) return toast("You may not add videos here right now.");
      if (!S.LISTS) { $("#mediaurl").val(all.join(",")); $("#addfromurl-title-val").val(""); /* the last file's, if CyTube hasn't cleared it yet */ id(next ? "queue_next" : "queue_end").click(); return clear(); } // CyTube's own way
      var j = lists.add("your links", all.map(function (u) { var m = lists.item(u); return m || { url: u, key: "", type: "", id: "" }; }), { next: next, temp: once() }); clear(); if (!j.total) saved.result(j);
    }
    function typed() {
      var t = text.value.trim(), some = batch && t === batch.label ? batch.all : many(t), kind = !t ? "" : some ? "many" : isLink(t) ? "link" : "words"; if (!some) batch = null; find.textContent = ""; body.classList.toggle("ll-adding", !!kind); wipe.hidden = !t; lead.className = "ll-ic ll-i-" + (kind === "link" || some ? "link" : kind ? "find" : "plus");
      if (some) {
        find.append(add(el("div", "ll-found"), add(el("span", "ll-tile"), ic("link")), add(el("div"), el("strong", "", some.length + " links"), onceHint("They go in one by one, in this order. Enter adds them to the end")), where(function () { sendAll(some, true); }, function () { sendAll(some, false); })));
      } else if (kind === "link") {
        var name = null; if (isFile(withHttps(t))) { name = el("input", "form-control"); name.type = "text"; name.value = called(withHttps(t)); allAtFirst(name); name.placeholder = "Title (optional)"; name.setAttribute("aria-label", "Title, optional"); name.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); send(t, "end"); } }); } titled = { of: t, box: name };
        var tile = add(el("span", "ll-tile"), ic("link")), h = /^(?:https?:\/\/)?(?:www\.)?([^\/]*)/i.exec(t)[1];
        find.append(add(el("div", "ll-found"), tile, add(el("div"), el("strong", "", "Link from " + h), onceHint("Enter adds it to the end")), name, where(function () { send(t, "next"); }, function () { send(t, "end"); })));
      } else if (kind) add(find, hint("Press Enter to search YouTube for \u201C" + t + "\u201D"), library());
    }
    function library() { return can("seeplaylist") ? button("ll-pill", "Look in this channel\u2019s library", function () { search("library_search"); }) : null; }
    var titled = null; // the title field below the one link that is typed in
    function allAtFirst(n) { var first = false; n.addEventListener("focus", function () { first = true; n.select(); }); n.addEventListener("click", function () { if (first && n.selectionStart === n.selectionEnd) n.select(); first = false; }); } // go to it and type: that takes the place of what is there. A second click puts the cursor where one wants it
    function called(u) { return lists.title(lists.item(u) || { type: "fi", id: u, key: "fi:" + u }); } // a file: the title this browser knows, or else its own name
    function send(t, pos) {
      var u = withHttps(t), title = isFile(u) ? titled && titled.of === t && titled.box && titled.box.value.trim() || called(u) : "", m = lists.is().adding && lists.item(u);
      if (m) { lists.add("", [title ? Object.assign({}, m, { name: title }) : m], { next: pos === "next", temp: once(), first: true }).one = "it"; return clear(); } // CyTube would refuse it as too quick
      mine = performance.now(); $("#mediaurl").val(u).trigger("keyup"); // this makes CyTube ask for a title where one can be given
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
    text.addEventListener("input", typed); text.addEventListener("focus", function () { if (!onTab("next")) show("next"); });
    form.addEventListener("submit", function (e) { e.preventDefault(); var t = text.value.trim(), some = batch && t === batch.label ? batch.all : many(t); if (t) { if (some) sendAll(some, false); else if (isLink(t)) send(t, "end"); else search(); } });
    text.addEventListener("paste", function (e) { var some = many(e.clipboardData && e.clipboardData.getData("text") || ""); if (some) { e.preventDefault(); hold(some); } }); // before the field makes one line of them and cuts it off
    text.addEventListener("keydown", function (e) { if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); if (text.value) clear(); else text.blur(); } });
    document.addEventListener("paste", function (e) { // a link pasted anywhere lands in the field
      var t = (e.clipboardData && e.clipboardData.getData("text") || "").trim(), at = e.target, some = many(t);
      if (at.closest && at.closest("input, textarea, [contenteditable]") || !isLink(t) && !some || form.hidden || wheel.isOpen() || one(".modal.in") || !body.classList.contains("ll") || body.classList.contains("ll-full")) return;
      e.preventDefault(); open(true); show("next"); if (some) return hold(some); text.value = t; typed(); text.focus();
    });

    /* ----- the list: a title, then one quiet line ----- */
    var FROM1 = { gd: "Drive", fi: "File", vi: "Vimeo", dm: "Dailymotion", tw: "Twitch", tv: "Twitch", tc: "Twitch", sc: "SoundCloud", cu: "Embed", pt: "PeerTube", od: "Odysee", bc: "BitChute", bn: "Banned", nv: "Nico", sb: "Streamable" };
    function meta(m) { return [m.seconds ? long(m.seconds) : "Live", FROM1[m.type]].filter(Boolean).join(" \u00B7 "); }
    function picture(m) { // YouTube's own small picture; a drawn tile for the rest
      var a = el("span", "ll-art"), from = ground.preview(m), h = 0; for (var i = 0; i < m.title.length; i++) h = (h * 31 + m.title.charCodeAt(i)) % 360; a.style.setProperty("--h", h);
      if (from) { var im = el("img"); im.alt = ""; im.loading = "lazy"; im.onerror = function () { im.remove(); }; im.src = from; a.append(im); } return a;
    }
    var rowB = button("ll-btn ll-rowmore", "", null, "More for this video"); rowB.setAttribute("aria-haspopup", "menu"); rowB.append(ic("more"));
    function inSight() { // only the rows one can see, and some around them, have those buttons and a start time: there can be thousands of rows, and it would cost each of them time
      var q = id("queue"), put = S.LISTS && lists.is().connected, all, lo, hi, mid, some = [], does = false; if (!q || !seen("next")) return; all = q.children; lo = 0; hi = all.length - 1; if (hi < 0) return;
      while (lo < hi) { mid = lo + hi >> 1; if (all[mid].offsetTop + all[mid].offsetHeight > q.scrollTop - 600) hi = mid; else lo = mid + 1; }
      for (; lo < all.length && all[lo].offsetTop < q.scrollTop + q.clientHeight + 600; lo++) some.push(all[lo]);
      some.forEach(function (li) { var b = one(".ll-rowmore", li), can1 = put || !!one(".btn-group .btn", li); if (can1) { does = true; if (!b) li.append(rowB.cloneNode(true)); } else if (b) b.remove(); when(li); });
      side.classList.toggle("ll-does", does); // a name makes room for buttons only where there are some
    }
    /* When each one starts, by this computer's clock: how far the video is comes from CyTube every few seconds, the lengths from the running order. After the last one CyTube goes on with the first.
       From the first one without a length on (a live video) nobody can know, so nothing is said */
    var starts = {}, clockT;
    function reckon() {
      starts = {}; var l = up.line, c = up.at(up.cur), left = up.left(), t, i, x; if (c < 0 || left == null) return; t = Date.now() + left * 1000;
      for (i = 1; i < l.length; i++) { x = l[(c + i) % l.length]; if (!x.secs) return; starts[x.uid] = t; t += x.secs * 1000; }
    }
    function clock1(t) { var ahead = t - Date.now(), d = new Date(t), o = { hour: "numeric", minute: "2-digit" }; if (ahead > 6 * 864e5) return ""; if (ahead > 72e6) o.weekday = "short"; return "starts " + d.toLocaleTimeString([], o); }
    function when(li) {
      var w = one(".ll-when", li), n, t, on, left; if (!w) return; on = li.classList.contains("queue_active"); n = (/pluid-(\d+)/.exec(li.className) || [])[1];
      if (on) { left = up.left(); t = left == null ? "" : long(left) + " left"; } else t = has(starts, n) ? clock1(starts[n]) : ""; if (w.textContent !== t) w.textContent = t;
    }
    function tick1() { if (!document.hidden && seen("next")) { reckon(); inSight(); } }
    function rowMenu(li) { return function (line, head) {
      var m = $(li).data("media") || { title: "" }, temp = li.classList.contains("queue_temp"); function go(k, t, o) { var b = one(".qbtn-" + k, li); if (b) pop.append(row(t, function () { shut(); b.click(); }, o)); }
      var on = li.classList.contains("queue_active"); head(m.title); if (on || !window.matchMedia("(hover: hover)").matches) { if (!on) go("next", "Play next"); go("play", "Play now"); } /* where a row can be pointed at, these two are on it */
      if (S.LISTS && lists.is().connected) pop.append(row("Add to a list\u2026", function () { shut(); saved.toList(m, one(".ll-rowmore", li)); })); go("tmp", temp ? "Keep on the list" : "Play once, then remove"); go("delete", "Remove", { danger: 1 });
    }; }
    window.addEventListener("resize", inSight);
    side.addEventListener("click", function (e) { var b = e.target.closest && e.target.closest(".ll-rowmore"), li = b && b.closest("#queue > li"); if (li) menu(rowMenu(li), b); });
    function dress(li) {
      var m = $(li).data("media"); if (!m) return;
      var temp = li.classList.contains("queue_temp"), buttons = li.querySelectorAll(".btn-group .btn"), on = li.classList.contains("queue_active"), by = (li.getAttribute("title") || "").replace(/^Added by: /, ""), sig = m.title + "|" + m.seconds + "|" + temp + "|" + buttons.length + "|" + on + "|" + by, t = one(".qe_title", li); if (li.llSig === sig || !t) return; li.llSig = sig;
      if (!one(".ll-art, img", li)) li.prepend(picture(m));
      var l = one(".ll-meta", li); if (!l) { l = el("span", "ll-meta"); t.title = m.title; t.after(l); }
      l.textContent = ""; add(l, on ? el("b", "", "Playing") : el("span", "", m.seconds ? long(m.seconds) : "Live"), el("span", "ll-mid ll-when"), FROM1[m.type] ? el("span", "ll-mid", FROM1[m.type]) : null, temp ? el("span", "ll-mid", "once") : null, by ? el("span", "ll-mid", by) : null); if (on && !m.seconds) l.children[1].before(el("span", "ll-mid", "Live")); when(li); // what doesn't fit is left out whole, from the end
      [["play", "Play now"], ["next", "Play next"], ["tmp", temp ? "Keep on the list" : "Play once, then remove"], ["delete", "Remove"]].forEach(function (x) { var b = one(".qbtn-" + x[0], li); if (b) { b.title = x[1]; b.setAttribute("aria-label", x[1]); } });
    }
    // only rows that changed are looked at again: a playlist can be thousands long
    var due, dueBy = 0, shownAt, fresh = [], total = null, rowsSeen = null;
    function anew(li) { if (!li.llNew) { li.llNew = true; fresh.push(li); } }
    function later(list) {
      list.forEach(function (x) { var li = x.target.id !== "queue" && x.target.closest("#queue > li"); if (li) anew(li); else { total = null; [].forEach.call(x.addedNodes, function (n) { if (n.nodeType === 1) anew(n); }); } });
      soon1();
    }
    function soon1() { var t = performance.now(); if (!dueBy) dueBy = t + 500; else if (t >= dueBy) return; /* it is due already. CyTube fills in a long playlist row by row, every 10 ms: set anew each time, it would never get its turn */ clearTimeout(due); due = setTimeout(tidy, Math.max(0, Math.min(60, dueBy - t))); } // when things settle, but half a second at the most: thousands of rows can take their time
    function told(own1) { if (!rowsSeen) return; var l = rowsSeen.takeRecords(); if (!own1) { if (l.length) later(l); } else { total = null; soon1(); } } // own1: what changed since the last time was put in and dressed here, so nobody has to look at it again
    function tidy() { dueBy = 0;
      var on = one("#queue > .queue_active"), m = on && $(on).data("media");
      reckon(); fresh.splice(0).forEach(function (li) { li.llNew = false; dress(li); }); inSight();
      ground.light(); heading(); if (S.LISTS) saved.marks();
      if (on && on !== shownAt) { shownAt = on; toActive(); }
      who.textContent = m ? [($(on).attr("title") || "").replace(/^Added by: /, "Added by "), m.seconds ? long(m.seconds) : ""].filter(Boolean).join(" \u00B7 ") : "";
    }
    var noneB = add(el("div", "ll-none"), el("i", "ll-cat"), add(el("div"), el("strong", "", "Nothing is queued"), el("p", "", "Paste a link above, or add from your lists."))); noneB.hidden = true;
    function none1() { var q = id("queue"), no = !!q && !q.children.length; if (!q || !q.parentNode) return; if (noneB.parentNode !== q.parentNode) q.after(noneB); one("p", noneB).hidden = !can("playlistadd"); noneB.hidden = !no; q.hidden = no; body.classList.toggle("ll-noqueue", no); }
    function toActive() { var q = id("queue"), on = one("#queue > .queue_active"); if (on && (on.offsetTop < q.scrollTop || on.offsetTop > q.scrollTop + q.clientHeight - 160)) q.scrollTop = on.offsetTop - 8; }

    /* ----- Up Next and Chat ----- */
    [["next", "Up Next", "next"], ["chat", "Chat", "chat"]].forEach(function (v) { var b = tabs[v[0]] = button("ll-tab", "", function () { show(v[0]); }); b.setAttribute("role", "tab"); add(b, ic(v[2]), el("span", "", v[1])); tabBar.append(b); });
    tabBar.setAttribute("role", "tablist"); tabBar.setAttribute("aria-label", "Sections");
    function keep1() { store("panel", $.extend({}, panel, { surface: null })); } // null: "surface" is kept by itself
    function show(v) {
      if (!tabs[v]) v = stacked ? "chat" : "next"; if (stacked && v === "next") { inSight(); toActive(); return heading(); } // it is there already
      if (stacked) panel.low = v; else panel.tab = v; keep1(); body.setAttribute("data-ll-tab", v); inSight();
      for (var k in tabs) tabs[k].setAttribute("aria-selected", k === v);
      if (v !== "next" && !stacked && text.value) clear(); // it would be out of sight
      if (v === "chat") { tabs.chat.classList.remove("ll-dot"); if (window.scrollChat) scrollChat(); } else if (v === "next") toActive();
      for (var x in extra) extra[x].box.hidden = x !== v; heading(); if (extra[v]) extra[v].shown();
    }
    function unread() { if (!seen("chat")) tabs.chat.classList.add("ll-dot"); }
    var hereB = null; // "Who's Here" in the menu, while that is open
    var before1 = false; // the connection was lost: the count is from before that. After the names CyTube can take 10 seconds to send a new one
    function crowd() { var n = people().length, all = Math.max(n, !before1 && Math.floor(+CHANNEL.usercount) || 0); return { all: all, rest: all - n }; } // CyTube's own count has the people without a name in it. It comes a moment after the names, so it is never less than those
    after("usercount", function () { before1 = false; heading(); }); after("disconnect", function () { before1 = true; heading(); });
    function heading() {
      var q = id("queue"), c1 = crowd(), here = c1.all, names = id("userlist"), rest = c1.rest ? (here > c1.rest ? "and " : "") + c1.rest + " without a name" : "";
      if (names) { if (rest) names.setAttribute("data-ll-rest", rest); else names.removeAttribute("data-ll-rest"); } if (hereB && hereB.isConnected) one("em", hereB).textContent = here; // the list itself is CyTube's, which goes through everything in it: the words come from the stylesheet
      if (!total) { total = [0, 0]; if (q) [].forEach.call(q.children, function (li) { var m = $(li).data("media"); if (m) { total[0]++; total[1] += m.seconds || 0; } }); }
      var x = extra[cur()], next1 = stacked || panel.tab === "next", in1 = !!(x && x.inside && x.inside()); sub.textContent = ""; sub.title = ""; sub.removeAttribute("data-none"); none1();
      if (next1) { if (total[0]) add(sub, el("span", "", stacked ? total[0].toLocaleString("en") : count(total[0], "video")), total[1] ? el("span", "ll-mid", long(total[1])) : null); else sub.setAttribute("data-none", "0 videos"); if (stacked && total[0]) sub.title = count(total[0], "video"); }
      else sub.textContent = x ? x.sub() : here + (here === 1 ? " person here" : " people here");
      h2.textContent = stacked ? "Up Next" : next1 || !x ? "" : x.title(); h2.hidden = !h2.textContent; moreQ.hidden = !next1; subB.hidden = !(next1 || in1 || !x && !beside()); subB.classList.toggle("ll-in1", in1 && !stacked); // the names and how many there are stand under the video, where there is room for that
      newPollB.hidden = !canSee("#newpollbtn"); emoteB.hidden = !canSee("#emotelistbtn"); lowH.hidden = !(stacked && in1); if (!lowH.hidden) { lowT.textContent = x.title(); lowS.textContent = x.sub(); if (x.top && x.top.parentNode !== lowH) lowH.append(x.top); } else if (in1 && x.top && x.top.parentNode === lowH) x.box.prepend(x.top);
      boxes(); form.hidden = !can("playlistadd"); if (form.hidden && text.value) clear();
      // a poll shows only while it is open, the notice only if the settings ask for it
      var poll = one("#pollwrap .well.active"), making = one("#pollwrap .poll-menu"), h3 = poll && one("h3", poll), motd = id("motd"), says = motd && (motd.textContent.trim() || one("img, iframe, video", motd));
      var hung = band(poll, making, here); if (!poll) pollUp = false; if (beside() && !cards.poll.open) { cards.poll.open = true; cards.poll.box.classList.remove("ll-shut"); cards.poll.fold.setAttribute("aria-expanded", true); }
      cards.poll.box.hidden = !making && (!poll || beside() && (hung || !pollUp)); cards.poll.small.textContent = cards.poll.open || !h3 ? "" : h3.textContent; body.classList.toggle("ll-newpoll", !!making); cards.poll.fold.disabled = !!making; /* the form for a new poll stays until it is sent or cancelled: no "Hide" that does nothing */ if (making && !cards.poll.open) fold("poll", true);
      cards.notice.box.hidden = !S.SHOW_NOTICE || !says; cards.notice.small.textContent = cards.notice.open || !says ? "" : motd.textContent.trim();
    }
    /* ----- under the video, where the column is beside it: the poll with wide buttons and the people, if there is room; if not, two small buttons. Words are never cut: a poll that doesn't fit whole goes behind its small button ----- */
    var pollUp = false, bandP = el("div", "ll-bandpoll"), ppl = el("div", "ll-ppl"), roomB = add(el("div", "ll-bandroom"), bandP, ppl), pollT = el("span"), hereT = el("span"), faces = el("span", "ll-faces1"), bandSig = "";
    var pollB = add(button("ll-pill", "", function () { pollUp = !pollUp; if (pollUp) { open(true); if (!stacked) show("next"); } heading(); if (pollUp) { var f = one("#pollwrap .option button:not([disabled])"); if (f && keys) f.focus(); } }), el("i", "ll-spot"), pollT), hereB1 = add(button("ll-pill", "", function () { open(true); show("chat"); }), faces, hereT), twoB = add(el("div", "ll-bandtwo"), pollB, hereB1);
    var hereB2 = button("ll-text", "", function () { open(true); show("chat"); });
    function face1(n) { var h = 0, f; for (var i = 0; i < n.length; i++) h = (h * 31 + n.charCodeAt(i)) % 360; f = el("i", "ll-face1", (/[a-z0-9]/i.exec(n) || [n])[0].charAt(0).toUpperCase()); f.style.setProperty("--h", h); f.setAttribute("aria-hidden", "true"); return f; }
    function votes(poll) { return [].reduce.call(poll.querySelectorAll(".option > button"), function (s, b) { return s + parseInt(b.textContent, 10); }, 0); } // not a number: this room hides them until the poll is over
    function hang(into) { var w = id("pollwrap"); if (w && w.parentNode !== into) into.append(w); }
    function band(poll, making, here) { // is the poll under the video?
      if (!beside()) { bandSig = ""; hang(cards.poll.body); return false; }
      var h = deck.clientHeight, w = deck.clientWidth, names = people(), big, fits, sig; if (!h || !w || body.classList.contains("ll-wheel-on")) return bandP.contains(id("pollwrap")); // out of sight: it is measured when it is back
      sig = [h, w, deck.firstChild.textContent, poll ? poll.textContent : "", !!making, here, names.join(), panel.tv].join("|"); if (sig === bandSig) return bandP.contains(id("pollwrap")); bandSig = sig;
      var u = (parseFloat(getComputedStyle(root).fontSize) || 16) / 16; big = h >= 140 * u && w >= 700 * u || h >= 220 * u; /* with larger text everything needs more room */ function wide(on) { big = on; deck.classList.toggle("ll-wide", big); deck.classList.toggle("ll-tall", big && w < 700 * u); ppl.hidden = !big; hereB1.hidden = big; } wide(big);
      hereT.textContent = hereB2.textContent = here + " here"; hereB1.title = hereB2.title = "Who is here"; faces.textContent = ""; names.slice(0, 3).forEach(function (n) { faces.append(face1(n)); });
      ppl.textContent = ""; ppl.append(hereB2); names.forEach(function (n) { ppl.append(add(el("span"), face1(n), n)); }); if (poll) { var v = votes(poll); pollT.textContent = "Poll" + (isNaN(v) ? "" : " \u00B7 " + count(v, "vote")); }
      fits = big && poll && !making; bandP.hidden = !fits; if (fits) { hang(bandP); fits = roomB.scrollHeight <= roomB.clientHeight + 1 && roomB.offsetHeight <= h - 12 && roomB.getBoundingClientRect().bottom <= deck.getBoundingClientRect().bottom - 6 && /* under the title it starts lower */ ![].some.call(bandP.querySelectorAll(".option, h3"), function (n) { return n.scrollWidth > n.clientWidth + 1; }); }
      if (!fits) { bandP.hidden = true; hang(cards.poll.body); if (big && poll && !making) wide(false); /* a poll with many or long answers: the two small buttons, and the title keeps its room */ } else pollUp = false; pollB.hidden = !poll || !!making || fits; twoB.hidden = pollB.hidden && hereB1.hidden; return fits;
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
    function shut() { if (pop.hidden) return; pop.hidden = true; page = ""; live = []; mix = null; if (from) from.setAttribute("aria-expanded", "false"); from = null; ground.attempt(""); accent.attempt(""); }
    // what a menu shows can change while it is open: somebody else switches something, a picture doesn't load. The rows stay, only their marks change
    function sync() { ground.paint(); if (!pop.hidden) live.forEach(function (f) { f(); }); }
    function row(t, fn, o) {
      o = o || {}; var b = button("ll-row", "", fn), s = el("span", "", t), small = o.small && el("small"); b.setAttribute("role", o.role || "menuitem"); if (small) s.append(small); if (o.lead) b.append(o.lead); b.append(s); if (o.end) b.append(el("em", "", o.end));
      if (o.on) b.append(o.sw ? el("i", "ll-switch") : ic("tick")); if (o.go) b.append(ic("fwd")); if (o.off) b.disabled = true; if (o.danger) b.classList.add("ll-danger");
      function mark() { if (o.on) flip(b, o.on()); if (small) small.textContent = typeof o.small === "function" ? o.small() : o.small; } mark(); if (o.on || small) live.push(mark); return b;
    }
    function gear() { // the folder script's own button for its settings: it stands among CyTube's buttons, which are out of sight here
      return [].filter.call(document.querySelectorAll("#leftcontrols button"), function (b) { return /^\s*\u2699\ufe0f?\s*$/.test(b.textContent) && /Queue Random/.test(b.parentNode.textContent); })[0];
    }
    function act(sel) { var f = press(sel); return function () { shut(); f(); }; }
    function account() { return id("logout") ? (id("welcome") || { textContent: "Account" }).textContent.replace(/^Welcome, /, "") : "CyTube"; }
    function menu(p, b) {
      if (b && !pop.hidden && from === b && page !== "") return shut();
      if (from && b && b !== from) from.setAttribute("aria-expanded", "false"); from = b || from; if (from) from.setAttribute("aria-expanded", "true");
      pop.textContent = ""; pop.hidden = false; page = p; live = []; mix = null; pop.setAttribute("data-page", typeof p === "function" ? "own" : p); pop.scrollTop = 0; pop.style.top = "";
      function line() { pop.append(el("hr")); }
      function head(t) { pop.append(el("h3", "", t)); }
      function title(t) { pop.append(add(button("ll-row ll-back", "", function () { menu("main"); }), ic("back"), el("strong", "", t))); }
      if (typeof p === "function") p(line, head); else if (p === "main") mainMenu(line, head); else if (p === "list") { title("Up Next"); listMenu(line); } else if (p === "look") lookMenu(head); else { title(account()); siteMenu(line); }
      if (b && b.closest(".ll-lists, #queue, .ll-stay, .ll-subrow")) { var r1 = b.getBoundingClientRect(), t1 = b.closest(".ll-stay, .ll-subrow") ? 8 : pop.offsetTop, h1 = pop.offsetHeight /* it is still growing: its box is smaller for now */, under = r1.bottom + 4, over = r1.top - 4 - h1; pop.style.top = Math.max(t1, under + h1 <= window.innerHeight - 8 ? under : over >= t1 ? over : window.innerHeight - h1 - 8) + "px"; } // right below its button, or above it, and all of it in sight
      var f = one("button:not([disabled])", pop); if (f && keys) f.focus({ preventScroll: true });
    }
    pop.addEventListener("keydown", function (e) { if (!/^Arrow(Up|Down)$/.test(e.key) || e.target.tagName === "INPUT") return; e.preventDefault(); var all = [].filter.call(pop.querySelectorAll("button:not([disabled])"), function (b) { return b.offsetParent; }), i = all.indexOf(document.activeElement) + (e.key === "ArrowDown" ? 1 : -1); all[(i + all.length) % all.length].focus(); });
    function mainMenu(line, head) {
      var g = el("div", "ll-seg"); g.setAttribute("role", "radiogroup"); g.setAttribute("aria-label", "Wheel sound"); head("Wheel sound");
      [].forEach.call(wheel.box.querySelectorAll(".ll-vol [data-is]"), function (r) { var b = button("", r.textContent, function () { r.click(); sync(); }); b.setAttribute("role", "radio"); live.push(function () { flip(b, r.dataset.is === (prefs.sound ? prefs.volume : "off")); }); live[live.length - 1](); g.append(b); }); pop.append(g); line();
      add(pop, hereB = row("Who\u2019s Here", function () { shut(); show("chat"); }, { end: String(crowd().all) }), canSee("#emotelistbtn") ? row("Emotes\u2026", act("#emotelistbtn")) : null, row("Up Next", function () { menu("list"); }, { go: 1 }), canSee("#newpollbtn") ? row("New Poll\u2026", newPoll) : null); line();
      add(pop, row("Larger Text for TV", function () { panel.tv = !panel.tv; keep1(); tv(); sync(); settle(); setTimeout(toActive, 50); }, { role: "menuitemcheckbox", on: function () { return panel.tv; }, sw: 1 }), can("playlistadd") ? onceRow("Videos Default to Temporary", "Added videos leave Up Next after they play") : null, row("Reload the Video", act("#mediarefresh")), row("Hide the Panel", function () { shut(); open(false); })); line();
      if (canSee("#modflair")) pop.append(row("Show Me as a Moderator", function () { id("modflair").click(); sync(); }, { role: "menuitemcheckbox", on: function () { return id("modflair").classList.contains("label-success"); }, sw: 1 }));
      add(pop, canSee("#showchansettings") ? row("Channel Settings\u2026", act("#showchansettings")) : null, gear() ? row("Gofile Settings\u2026", function () { shut(); var b = gear(); if (b) b.click(); }) : null, row(account(), function () { menu("site"); }, { go: 1, small: id("logout") ? "Account, options, log out" : "Log in, options" }));
    }
    function newPoll() { shut(); open(true); show("next"); one("#newpollbtn").click(); fold("poll", true); }
    function onceRow(t, small) { return row(t, function () { setOnce(!once()); }, { role: "menuitemcheckbox", on: once, sw: 1, off: !can("addnontemp"), small: small }); }
    function listMenu(line) {
      var isOpen = function () { return id("qlockbtn").classList.contains("btn-success"); };
      add(pop, canSee("#shuffleplaylist") ? row("Shuffle", act("#shuffleplaylist")) : null, row("Everyone Can Add", function () { id("qlockbtn").click(); }, { role: "menuitemcheckbox", on: isOpen, sw: 1, off: !can("playlistlock"), small: function () { return isOpen() ? "The list is unlocked" : "The list is locked"; } }));
      if (can("playlistadd")) pop.append(onceRow("Videos Default to Temporary", "Added videos leave Up Next after they play"));
      pop.append(row("Copy the Links", act("#getplaylist"), { off: !can("seeplaylist") })); line();
      add(pop, row("Channel Library\u2026", function () { shut(); drawer("searchcontrol", "Channel library"); }), canSee("#showcustomembed") ? row("Embed a Frame\u2026", function () { shut(); drawer("customembed", "Embed a frame"); }) : null, canSee("#showplaylistmanager") ? row("CyTube Playlists\u2026", function () { shut(); drawer("playlistmanager", "CyTube playlists"); }) : null);
      if (canSee("#clearplaylist")) { line(); pop.append(row("Clear Up Next\u2026", act("#clearplaylist"), { danger: 1 })); }
    }
    /* What changes often is on top: the mode, and what is over the video. The rest is a line each that shows what is set, and folds open in place, one at a time.
       Whoever may not switch something for the room doesn't see it; without any of it, there are only the settings of one's own screen, unfolded */
    function lookMenu(head) {
      var okM = may("WHO_CAN_SWITCH_MODES"), okO = may("WHO_CAN_SWITCH_OVERLAYS"), okC = may("WHO_CAN_SWITCH_BACKGROUND"), folds = [], LAYOUTS = [["stack", "Two cards"], ["tabs", "Tabs"]];
      function named1(set, k) { return (set.filter(function (x) { return x[0] === k; })[0] || ["", ""])[1]; }
      function seg(label, set, now, go) { // one of a few, side by side
        var g = el("div", "ll-seg"); g.setAttribute("role", "radiogroup"); g.setAttribute("aria-label", label);
        set.forEach(function (x) { var b = button("", x[1], function () { go(x[0]); sync(); }); b.setAttribute("role", "radio"); function mark() { flip(b, now() === x[0]); } mark(); live.push(mark); g.append(b); }); pop.append(g);
      }
      function own(under) { // under: in the line of that name, which needs no heading that says it again
        if (!under) head("Layout"); seg("Layout", LAYOUTS, function () { return panel.layout; }, function (k) { panel.layout = k; keep1(); lay(); });
        var say = el("p", "", "This window is too small for two cards, so it has tabs for now."); function mark() { say.hidden = !(panel.layout === "stack" && small.matches); } mark(); live.push(mark); pop.append(say);
        head("Column"); seg("Column", SURFACES, function () { return panel.surface; }, function (k) { panel.surface = k; store("surface", k); surface(); });
      }
      function fold1(label, now, fill) { // now: puts what is set into the end of the line
        var b = row(label, function () { var on = box.hidden; folds.forEach(function (f) { f(false); }); if (on) turn(true); }, { go: 1, end: " " }), box = el("div"), end = one("em", b), from;
        function turn(on) {
          if (!on && mix && box.contains(mix)) { mix.remove(); mix = null; ground.attempt(""); accent.attempt(""); sync(); } box.hidden = !on; b.setAttribute("aria-expanded", on); if (!on) return;
          var p = pop.getBoundingClientRect(), under = box.getBoundingClientRect().bottom + 8 - p.bottom; if (under > 0) pop.scrollTop += Math.min(under, b.getBoundingClientRect().top - p.top); // a full menu scrolls: what opened comes into sight
        }
        function mark() { now(end); } mark(); live.push(mark); b.classList.add("ll-opens"); pop.append(b); from = pop.childNodes.length; fill(); box.append.apply(box, [].slice.call(pop.childNodes, from)); pop.append(box); folds.push(turn); turn(false);
      }
      function part2(t) { pop.append(el("h3", "ll-whose", t)); } // whom it is for. Only for those who see both
      if (!okM && !okO && !okC) own();
      else {
        part2("For everyone");
        if (okM) {
          var keys1 = [""].concat(Object.keys(S.MODES)), tiles = el("div", "ll-tiles" + (keys1.length > 4 ? " ll-tiles3" : "")); head("Mode"); // up to four are large, two in a row; more are smaller, three in a row; past six they scroll in a place of their own
          tiles.setAttribute("role", "group"); tiles.setAttribute("aria-label", "Mode, for the whole room");
          keys1.forEach(function (k) {
            var w = el("i", "ll-swatch" + (k ? " ll-mode-" + k : "")), m = S.MODES[k]; if (m && m.data) maker.swatch(w, m); else if (k) w.style.backgroundImage = m.pictures && m.pictures.backdrop ? "url(" + JSON.stringify(m.pictures.backdrop) + ")" : "var(--art-backdrop)"; else if (ground.picture()) w.style.backgroundImage = "url(\"" + ground.picture() + "\")";
            tiles.append(row(k ? m.name : "Everyday", function () { switchLook("mode", k); }, { role: "menuitemradio", on: function () { return look.mode === k; }, lead: w }));
          }); pop.append(tiles);
          if (keys1.length > 6) { // two rows, and the upper part of the third shows that there are more
            tiles.classList.add("ll-tiles-more"); var t1 = tiles.children, on1 = one("[aria-checked=true]", tiles), fit1 = function () { if (tiles.offsetHeight) tiles.style.maxHeight = Math.round(t1[6].offsetTop - t1[0].offsetTop + t1[6].firstChild.offsetHeight * 0.6) + "px"; }; fit1(); live.push(fit1);
            if (on1) tiles.scrollTop = on1.offsetTop - t1[0].offsetTop - (tiles.clientHeight - on1.offsetHeight) / 2; // the one that is on is in sight
          }
        }
        if (okM && rooms.mine()) { pop.append(row("Make a mode\u2026", function () { maker.open(); })); if (rooms.any()) pop.append(row("Edit room modes\u2026", function () { maker.open("list"); })); }
        if (okO) overMenu(head); if (okM || okO) pop.append(el("hr", "ll-rule"));
        if (okC) fold1("Room colours", dots, function () { head("Background"); colours("ground"); head("Accent"); colours("accent"); });
        if (okO) fold1("The wheel", function (e) { e.textContent = wface.nameOf(wface.now()); }, function () { seg("Look of the wheel, for the whole room", Object.keys(FACES).map(function (k) { return [k, FACES[k].name]; }), wface.now, function (k) { switchLook("face", k); }); });
        part2("Just for you"); fold1("Layout", function (e) { e.textContent = named1(LAYOUTS, panel.layout) + ", " + named1(SURFACES, panel.surface); }, function () { own(true); });
      }
      if (!named() && Math.min(need("WHO_CAN_SWITCH_MODES"), need("WHO_CAN_SWITCH_OVERLAYS")) <= 0) pop.append(el("p", "", "Type a guest name in Chat to switch what the room shares.")); // only where a name is all it takes
      function dots(e) { // the two colours, as dots
        var g = ground.now(), a = el("i"), z = el("i"); e.textContent = ""; e.className = "ll-duo"; e.append(a, z); z.style.background = accent.code(accent.now());
        if (g === "tint") { if (ground.picture()) a.style.backgroundImage = "url(\"" + ground.picture() + "\")"; else a.style.background = "linear-gradient(135deg, #b8574a, #6a4a8c 50%, #2f7fa0)"; } else a.style.background = g === "black" ? "#000" : g === "matte" ? "#46464b" : lighter(ground.rgb(ground.code(g)));
      }
    }
    function lighter(c) { return ground.css(ground.step(c.map(function (v) { return Math.min(255, v * 2); }), 255, 0.06)); } // lighter than the room, or the dots could not be told apart
    /* The three in their seats: Off, Still or Moving, and whether they sit in the middle. Four pictures of OVERLAYS behind two choices. "Centred" is remembered
       while they are off, and can be switched then as well: the next one comes there. A picture the channel has added itself is a switch of its own below them */
    function overMenu(head) { // only for those who may
      var O = S.OVERLAYS, four = /^(show|move)(mid)?$/, kinds = [["show", "Still"], ["move", "Moving"]].filter(function (x) { return has(O, x[0]) || has(O, x[0] + "mid"); });
      function kind1() { return four.test(look.over) ? look.over.slice(0, 4) : ""; }
      function mid1() { return middle; }
      function key1(k, m) { return !k ? "" : has(O, k + (m ? "mid" : "")) ? k + (m ? "mid" : "") : has(O, k) ? k : k + "mid"; }
      function trouble(k) { return lost[k] ? "This picture didn't load on your screen" : stiff[k] ? "Stands still on your screen: its moving parts didn't load" : ""; }
      function press1(k) { if (!k && moving.leaving()) moving.skip(); else if (look.over !== k) switchLook("over", k); }
      if (kinds.length) {
        head("Over the video"); var g = el("div", "ll-seg ll-overseg"), say = el("p"), midB; g.append(el("span", "", "MST3K")); g.setAttribute("role", "radiogroup"); g.setAttribute("aria-label", "MST3K over the video, for the whole room");
        [["", "Off"]].concat(kinds).forEach(function (x) { var b = button("", x[1], function () { press1(key1(x[0], mid1())); }); b.setAttribute("role", "radio"); b.dataset.over = x[0] || "off"; function mark() { flip(b, x[0] ? kind1() === x[0] : !kind1()); } mark(); live.push(mark); g.append(b); });
        midB = row("Centred", function () { var k = kind1(); if (k) press1(key1(k, !mid1())); else { store("middle", middle = !middle); sync(); } }, { role: "menuitemcheckbox", on: mid1, sw: 1, small: function () { return kind1() ? "Off: they sit at the right" : mid1() ? "Next time, they sit in the middle" : "Next time, they sit at the right"; } }); midB.dataset.over = "middle";
        function rest1() { midB.disabled = !kind1() && !kinds.some(function (x) { return has(O, x[0] + "mid"); }); say.textContent = trouble(look.over); say.hidden = !say.textContent || !kind1(); } rest1(); live.push(rest1); add(pop, g, say, midB);
      }
      var more1 = Object.keys(O).filter(function (k) { return !four.test(k) && (!O[k].of || look.mode === O[k].of || look.over === k); }); /* the frame of a room mode only while that mode is on */ if (!more1.length) return; if (!kinds.length) head("Over the video");
      more1.forEach(function (k) { pop.append(row(O[k].name, function () { press1(look.over === k ? "" : k); }, { role: "menuitemcheckbox", on: function () { return look.over === k; }, sw: 1, small: function () { return trouble(k) || O[k].about || ""; } })); });
    }
    // the same dots for everybody who may switch it; the last one opens the sliders
    function colours(kind) {
      var A = shade(kind), room = kind === "ground", g = el("div", "ll-dots"), say = el("p"); g.setAttribute("role", "group"); g.setAttribute("aria-label", (room ? "Background" : "Accent") + ", for the whole room"); g.dataset.of = kind;
      function away() { if (mix) mix.remove(); mix = null; ground.attempt(""); accent.attempt(""); }
      Object.keys(A.set).concat("own").forEach(function (k) {
        var d = el("i"), own = k === "own", b = add(button("ll-bg", "", function () { var was = mix && mix.of === kind; away(); if (!own) switchLook(kind, k); else if (!was) { mix = mixer(kind); g.after(mix); } sync(); }), d, el("span", "", own ? "Custom" : A.set[k].name)); b.setAttribute("role", "menuitemradio"); b.dataset.is = k;
        function mark() {
          var at = A.now(), mineOn = own ? !has(A.set, at) : at === k; flip(b, mineOn); if (own) b.setAttribute("aria-expanded", !!mix && mix.of === kind);
          if (own) { d.className = mineOn ? "" : "ll-any"; d.style.background = !mineOn ? "" : room ? lighter(ground.rgb(at)) : at; } else if (!room) d.style.background = A.code(k); else if (k === "tint") d.style.backgroundImage = ground.picture() ? "url(\"" + ground.picture() + "\")" : ""; else if (GROUNDS[k].colour) d.style.background = lighter(ground.rgb(GROUNDS[k].colour));
        } mark(); live.push(mark); g.append(b);
      });
      function tell() { var at = A.now(); say.textContent = look.mode ? S.MODES[look.mode].name + " brings its own colours. This is back when it ends." : room && at === "tint" && !ground.picture() && one("#queue > .queue_active") ? "This video has no preview picture, so Tint is showing Slate." : ""; say.hidden = !say.textContent; }
      tell(); live.push(tell); add(pop, g, say);
    }
    // A colour of the room's own. The sliders only reach colours the words can be read on; a code typed in is darkened (for the accent: lightened) until it is one
    function mixer(kind) {
      var A = shade(kind), room = kind === "ground", MOST = room ? 100 : 200;
      var box = el("div", "ll-mix"), at = { h: 330, s: 60, l: 100 }, S1 = {}, codeF = el("input", "form-control"), say = el("p"), go = button("ll-pill ll-main", "Use for the room", function () { var k = A.trying(); if (k) switchLook(kind, k); }); box.of = kind;
      function pure(h, s) { return [0, 8, 4].map(function (n) { var k = (n + h / 30) % 12; return 255 * (0.5 - s / 200 * Math.max(-1, Math.min(k - 3, 9 - k, 1))); }); }
      function full(h, s) { return room ? ground.dim(pure(h, s)) : pure(h, s); }
      function mixed() { return ground.hex(A.fix(full(at.h, at.s).map(function (v) { return Math.min(255, Math.floor(v * at.l / 100)); }))); }
      function read(k) { // the sliders, from a colour
        var c = ground.rgb(k), hi = Math.max.apply(null, c), lo = Math.min.apply(null, c), d = hi - lo; if (d) at.h = Math.round(60 * (hi === c[0] ? (c[1] - c[2]) / d + 6 : hi === c[1] ? (c[2] - c[0]) / d + 2 : (c[0] - c[1]) / d + 4)) % 360;
        at.s = hi + lo ? Math.round(100 * d / (hi + lo)) : 0; at.l = Math.max(20, Math.min(MOST, Math.round(100 * hi / Math.max.apply(null, full(at.h, at.s)))));
      }
      function draw(k, typed1) { A.attempt(k); if (!typed1) codeF.value = k; for (var n in S1) S1[n].value = at[n]; box.style.setProperty("--vivid", ground.css(pure(at.h, Math.max(at.s, 45)))); go.disabled = k === A.now(); }
      [["h", "Colour", 0, 359], ["s", "Strength", 0, 100], ["l", "Light", 20, MOST]].forEach(function (x) { var r = S1[x[0]] = el("input", "ll-" + x[0]); r.type = "range"; r.min = x[2]; r.max = x[3]; r.addEventListener("input", function () { at[x[0]] = +r.value; say.textContent = ""; draw(mixed()); }); box.append(add(el("label"), el("span", "", x[1]), r)); });
      codeF.type = "text"; codeF.maxLength = 7; codeF.spellcheck = false; codeF.setAttribute("aria-label", "Colour code, such as #402030");
      codeF.addEventListener("input", function () { var t = codeF.value.trim(), k = /^#/.test(t) ? A.code(A.key(t)) : ""; if (!k) return; read(k); say.textContent = /^#.{6}$/.test(t) && k !== low(t) ? room ? "Darkened to " + k + ", so the words stay readable." : "Lightened to " + k + ", so it can be seen." : ""; draw(k, true); });
      codeF.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); if (!go.disabled) go.click(); } });
      add(box, add(el("div", "ll-code"), codeF, go), say); live.push(function () { if (mix === box) go.disabled = !A.trying() || A.trying() === A.now(); });
      var now1 = A.code(A.now()); if (now1) read(now1); draw(now1 || mixed()); return box;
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
    function seat1() { var up1 = stacked && upper.offsetHeight ? upper.getBoundingClientRect() : null; toastB.style.bottom = up1 ? Math.round(innerHeight - up1.bottom + 10) + "px" : ""; }
    function toast(t) { if (!t) return; clearTimeout(toastT); toastB.textContent = t; seat1(); toastB.classList.add("ll-up"); /* in the two cards: at the lower end of Up Next, never over the buttons of a form in the card below */ toastT = setTimeout(function () { toastB.classList.remove("ll-up"); }, 7000); }

    /* ----- Make a mode…: a window over the side panel. What is made shows in the room behind it, on this screen only, until it is saved ----- */
    var maker = (function () {
      var host = el("section", "ll-maker"), d = null, kept = null /* a new one that isn't saved yet, while another is edited */, editing = "", view = "", back1 = null, tab = "backdrop", fold2 = false, busy = false, late = {}, bad = bare(), say, saveB; host.hidden = true; side.append(host);
      var TABS = { backdrop: "Backdrop", wheel: "Wheel", side: "Side panel" }, HINT = {
        backdrop: "The video hides most of the picture. People see a strip along the bottom, or at the left and right edges on an extra-wide screen.",
        wheel: "The wheel covers the left half, and the list covers the right quarter. Put important parts just right of the middle and in the lower half.",
        side: "It fills the top of the panel and fades out below, so put what matters near the top." };
      // where things are on four screens, as measured in the room: [name, width, height, the video, the cards, the wheel, the video and the list while the wheel is open]
      var SEEN = [["Computer", 1920, 1080, [0, 0, 1576, 886], [[1590, 8, 322, 528], [1590, 544, 322, 528]], [252, 40, 936, 936], [1440, 20, 460, 259], [1430, 446, 480, 333]],
        ["Laptop", 1366, 768, [0, 0, 1046, 588], [[1060, 8, 298, 372], [1060, 388, 298, 372]], [179, 28, 666, 666], [1024, 20, 322, 181], [1014, 368, 342, 342]],
        ["Extra-wide screen", 3440, 1440, [307, 0, 2416, 1359], [[3048, 9, 382, 706], [3048, 725, 382, 706]], [753, 54, 1247, 1247], [2756, 24, 660, 371], [2744, 593, 684, 395]],
        ["Phone", 390, 844, [0, 0, 390, 219], [[0, 279, 390, 565]], [17, 292, 356, 356], [0, 0, 390, 219], [16, 770, 358, 74]]];
      function fresh() { var g = ground.code(ground.now()) || "#0d0d0f"; return { name: "", bg: g, card: "#1c1c20", accent: accent.code(accent.now()), pic: "", wheel: "", side: "", over: "" }; }
      function url(v) { return v ? "url(" + JSON.stringify(v) + ")" : ""; }
      function tell(t, wrong) { say.textContent = t || ""; say.classList.toggle("ll-bad", !!wrong); }
      function input(o) { var i = el("input", "form-control"); i.type = "text"; i.spellcheck = false; i.autocomplete = "off"; i.placeholder = o.hint || ""; i.maxLength = o.most || 1000; i.value = o.value || ""; i.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); i.blur(); } }); return i; }
      function field1(label, end, box) { return add(el("label", "ll-mk-field"), add(el("span"), el("strong", "", label), end ? el("em", "", end) : null), box); }
      function at(box, r, W, H) { ["left", "top", "width", "height"].forEach(function (k, i) { box.style[k] = (100 * r[i] / (i % 2 ? H : W)).toFixed(2) + "%"; }); return box; }
      function mini(kind, s) { // a small room with the picture in it: in colour where people see it
        var W = s[1], H = s[2], f = el("figure"), m = el("div", "ll-tiny"), v = kind === "backdrop" ? d.pic : d[kind] || d.pic, pic = el("i", "ll-tiny-pic"), good = rooms.link(v), C = s[4], phone = W < 500;
        function put(cls, r) { var i = at(el("i", cls), r, W, H); m.append(i); return i; }
        if (kind === "side") { var S1 = C[0], h = Math.min(S1[3], 176); f.style.flexGrow = S1[2] / S1[3]; m.style.aspectRatio = S1[2] + "/" + S1[3]; m.style.background = rooms.hue("card", d.card); at(pic, [0, 0, S1[2], h], S1[2], S1[3]); pic.classList.add("ll-tiny-fade"); m.append(pic); W = S1[2]; H = S1[3]; put("ll-tiny-words", [W * .1, Math.min(190, H * .3), W * .68, H * .64]); }
        else {
          f.style.flexGrow = W / H; m.style.aspectRatio = W + "/" + H; m.style.background = rooms.hue("bg", d.bg); at(pic, kind === "wheel" && phone ? [0, 219, 390, 625] : [0, 0, W, H], W, H); if (kind === "backdrop") pic.style.backgroundPosition = "center bottom"; m.append(pic);
          if (kind === "wheel") { put("ll-tiny-disc", s[5]); put("ll-tiny-video", s[6]); put("ll-tiny-words", s[7]); }
          else { put("ll-tiny-video", s[3]); C.forEach(function (c) { put("ll-tiny-card", c).style.background = rooms.hue("card", d.card); put("ll-tiny-words", [c[0] + c[2] * .1, c[1] + c[3] * .12, c[2] * .7, c[3] * .8]); }); }
        }
        pic.style.backgroundImage = url(good); f.setAttribute("aria-hidden", "true"); return add(f, m, el("figcaption", "", s[0]));
      }
      function minis(box, kind) { box.textContent = ""; (kind === "side" ? [SEEN] : [SEEN.slice(0, 2), SEEN.slice(2)]).forEach(function (l) { var r = el("div", "ll-tinies"); l.forEach(function (s) { r.append(mini(kind, s)); }); box.append(r); }); }

      /* ----- the page with everything on it ----- */
      function wrong(k) { // what is wrong with this link, or ""
        var v = d[k].trim(); if (!v) return ""; if (!rooms.link(v)) return v.length > 400 ? "This link is too long. It can be up to 400 characters." : "Use a link to a picture that starts with https://";
        return bad[v] ? "This picture didn\u2019t load. Check the link." : /^https:\/\/(cdn|media)\.discordapp\.(com|net)\//i.test(v) ? "Links to pictures on Discord stop working after about a day. Put the picture on another site." : "";
      }
      function main() {
        var body1 = el("div", "ll-mk-body"), nameI = input({ hint: "e.g. Horror night", most: rooms.NAME, value: d.name }), note1 = el("p", "ll-hint1"), prev = [];
        nameI.addEventListener("input", function () { d.name = nameI.value; ready(); }); nameI.addEventListener("change", function () { nameI.value = d.name = rooms.name(d.name); ready(); });
        function look1() { // the room behind, the previews and the line about the colours, from what the fields say now
          var x = $.extend({}, d); ["pic", "wheel", "side", "over"].forEach(function (k) { x[k] = bad[x[k].trim()] ? "" : rooms.link(x[k]); }); var own = rooms.attempt(x); prev.forEach(function (f) { f(); });
          var moved = ["bg", "card", "accent"].some(function (k) { return rooms.hue(k, d[k]) !== low(d[k]); }); note1.textContent = own ? (moved ? "Adjusted so words stay readable (" : "Words and accent stay readable (") + own.low.toFixed(1) + ":1)." : ""; ready();
        }
        function ready() { var no = rooms.cannot(); saveB.disabled = busy || !!no; if (no) tell(no); else if (!busy) tell(""); }
        function hue1(k, label) {
          var sw = el("input"), c = input({ most: 7, value: d[k] }); sw.type = "color"; sw.value = d[k]; sw.setAttribute("aria-label", label); c.setAttribute("aria-label", label + ", colour code");
          function set(v) { d[k] = low(v); look1(); }
          sw.addEventListener("input", function () { c.value = sw.value; clearTimeout(late[k]); late[k] = setTimeout(function () { set(sw.value); }, 60); });
          c.addEventListener("input", function () { var m = /^#?([0-9a-f]{6}|[0-9a-f]{3})$/i.exec(c.value.trim()); if (!m) return; m = "#" + low(m[1].length === 3 ? m[1].replace(/./g, "$&$&") : m[1]); sw.value = m; set(m); }); c.addEventListener("change", function () { c.value = d[k]; });
          return add(el("div", "ll-mk-hue"), el("span", "", label), sw, c);
        }
        function picture1(k, label, end, hint, extra1) {
          var i = input({ hint: hint, value: d[k] }), p = el("p", "ll-hint1 ll-bad"); i.inputMode = "url"; i.dataset.of = k;
          function mark() { p.textContent = wrong(k); p.hidden = !p.textContent; } mark();
          function load1() { var v = d[k].trim(), good = rooms.link(v), im; if (!good || bad[v] === 0) { mark(); return look1(); } im = new Image(); im.onload = function () { bad[v] = 0; mark(); if (view === "main") look1(); }; im.onerror = function () { bad[v] = 1; mark(); if (view === "main") look1(); }; delete bad[v]; mark(); im.src = good; look1(); }
          i.addEventListener("input", function () { d[k] = i.value.trim(); clearTimeout(late[k]); late[k] = setTimeout(load1, 500); }); i.addEventListener("change", function () { clearTimeout(late[k]); load1(); });
          return add(field1(label, end, i), p, extra1);
        }
        function shown(kind) { var b = el("div"); function f() { minis(b, kind); } f(); prev.push(f); return b; }
        var hues = add(el("div", "ll-mk-hues"), hue1("bg", "Background"), hue1("card", "Cards"), hue1("accent", "Accent"));
        var used = el("p", "ll-hint1"), seg = el("div", "ll-seg"), hint = el("p", "ll-hint1"), big = el("div"), foldB, foldBox = el("div", "ll-mk-fold"), others = el("div", "ll-mk-part"); seg.setAttribute("role", "radiogroup"); seg.setAttribute("aria-label", "Preview");
        function tabs1() { used.textContent = fold2 ? "Used everywhere you don\u2019t choose another one." : "Used for the backdrop, the wheel and the side panel."; var k = fold2 ? "backdrop" : tab; seg.hidden = fold2; hint.textContent = HINT[k]; [].forEach.call(seg.children, function (b) { flip(b, b.dataset.is === k); }); minis(big, k); }
        Object.keys(TABS).forEach(function (k) { var b = button("", TABS[k], function () { tab = k; tabs1(); }); b.dataset.is = k; b.setAttribute("role", "radio"); seg.append(b); }); prev.push(tabs1);
        ["wheel", "side"].forEach(function (k) { foldBox.append(add(el("div", "ll-mk-part"), picture1(k, TABS[k], "optional", "Uses the picture above"), el("p", "ll-hint1", HINT[k]), shown(k))); });
        foldB = add(button("ll-mk-more", "", function () { fold2 = !fold2; foldBox.hidden = !fold2; foldB.setAttribute("aria-expanded", fold2); tabs1(); }), ic("fwd"), el("span", "", "Use different pictures")); foldB.setAttribute("aria-expanded", fold2); foldBox.hidden = !fold2;
        add(others, picture1("over", "Over the video", "1920 \u00D7 1080 PNG", "Optional frame over the video"), el("p", "ll-hint1", "A transparent picture shown over the video while this mode is on."));
        add(body1, field1("Name", "", nameI), add(el("div", "ll-mk-part"), el("strong", "", "Colours"), hues, note1), add(el("div", "ll-mk-part"), picture1("pic", "Picture", "wide, 1920 \u00D7 1080 or larger", "Paste a picture link"), used, seg, hint, big, el("p", "ll-hint1", "In colour: the part people see. In the room it is darker, so the words stay readable."), foldB, foldBox), others);
        saveB = button("ll-pill ll-main", "Save", save); var copyB = button("ll-pill", "Copy mode", function () { copy(copyB); });
        page(editing ? "Edit a mode" : "Make a mode", body1, [copyB, saveB], editing ? null : add(button("ll-pill", "Paste a code", function () { paste1(); })), el("p", "ll-hint1", "Only you see this until you save."));
        look1(); return nameI;
      }
      function page(title, body1, acts, more, under) {
        var x = add(button("ll-btn", "", close, "Close"), ic("close")); host.textContent = ""; say = el("p", "ll-hint1"); say.setAttribute("role", "status"); host.setAttribute("aria-label", title);
        add(host, add(el("div", "ll-mk-head"), el("h2", "", title), more, x), under || null, body1, add(el("div", "ll-mk-foot"), say, acts.length ? [].reduce.call(acts, function (g, b) { return add(g, b); }, el("div", "ll-mk-acts")) : null));
      }
      function right1(k) { var v = d[k].trim(); return !v || rooms.link(v) && !bad[v]; }
      function whole() { // the mode as it would be saved; what is missing is said, and its field gets the cursor
        var k = ["pic", "wheel", "side", "over"].filter(function (x) { return !right1(x); })[0], i; if (!rooms.name(d.name)) { tell("Give the mode a name first.", true); one("input", host).focus(); return null; }
        if (k) { if ((k === "wheel" || k === "side") && !fold2) one(".ll-mk-more", host).click(); i = one("[data-of=" + k + "]", host); tell("One of the picture links doesn\u2019t work. Fix it or take it out.", true); i.focus(); return null; }
        return rooms.proper(d);
      }
      function save() {
        var x = whole(), was = S.MODES[editing], was1 = editing, over1 = x && x.over; if (!x || busy) return; busy = true; saveB.disabled = true; tell("Saving\u2026");
        rooms.put(editing, x, function (no, key) {
          busy = false; if (no && was1 && editing === was1 && !S.MODES[was1]) return lost(no); if (no) { if (view === "main") { saveB.disabled = false; tell(no, true); } else toast(no); return; }
          d = kept; kept = null; editing = ""; if (!was1) switchLook("mode", key); else if (look.mode === key && over1 && !was.data.over) switchLook("over", key); if (view === "main") close(); toast("\u201C" + x.name + "\u201D is saved" + (was1 ? "." : " and turned on."));
        });
      }
      function copy(b) {
        var x = whole(), t; if (!x) return; t = rooms.code(x); function done() { b.textContent = "Copied"; setTimeout(function () { b.textContent = "Copy mode"; }, 2000); tell("Share this code so someone can add your mode to their room."); }
        function old() { var a = el("textarea"), ok = false; a.value = t; a.style.cssText = "position:fixed;opacity:0;pointer-events:none"; host.append(a); a.select(); try { ok = document.execCommand("copy"); } catch (e) { /* no */ } a.remove(); if (ok) done(); else tell("Your browser blocked copying. Try again.", true); }
        try { navigator.clipboard.writeText(t).then(done, old); } catch (e) { old(); }
      }

      /* ----- a code somebody sent ----- */
      function paste1() {
        var t = el("textarea", "form-control"), go1, back = button("ll-pill", "Cancel", function () { view = "main"; main().focus(); }); t.rows = 6; t.spellcheck = false; t.setAttribute("aria-label", "Mode code"); view = "paste"; rooms.attempt(null);
        go1 = button("ll-pill ll-main", "Load mode", function () { var x = rooms.decode(t.value); if (!x) { tell("That code doesn\u2019t look right. Check that you copied all of it.", true); return t.focus(); } d = x; bad = bare(); fold2 = !!(d.wheel || d.side); view = "main"; main(); });
        page("Paste a code", add(el("div", "ll-mk-body"), el("p", "", "Paste a code copied with \u201CCopy mode\u201D. You can change it before saving."), t), [back, go1]); t.focus();
      }

      /* ----- the modes this room has made ----- */
      function list1(ask1) {
        var b = el("div", "ll-mk-body"), no = rooms.cannot(), first; view = "list"; rooms.attempt(null);
        rooms.list().forEach(function (k) {
          var m = S.MODES[k], r = el("div", "ll-mk-mode"), w = el("i", "ll-swatch"), e, x; swatch1(w, m); r.dataset.of = k;
          if (ask1 === k) { r.classList.add("ll-asks"); add(r, el("p", "", "Delete \u201C" + m.name + "\u201D from this room?"), first = button("ll-pill ll-risk", "Delete", function () { gone(k); }), button("ll-pill", "Keep", function () { list1(); })); b.append(r); return; }
          e = button("ll-pill", "Edit", function () { kept = d; d = $.extend({}, m.data); editing = k; bad = bare(); fold2 = !!(d.wheel || d.side); view = "main"; main().focus(); }, "Edit " + m.name); x = button("ll-pill", "Delete", function () { list1(k); }, "Delete " + m.name); e.disabled = x.disabled = !!no || busy; b.append(add(r, w, el("strong", "", m.name), e, x));
        });
        if (!b.firstChild) b.append(el("p", "", "This room has no modes of its own yet.")); page("Room modes", b, []); if (no) tell(no); if (first) first.focus();
      }
      function gone(k) {
        var n = S.MODES[k] && S.MODES[k].name; if (!n) return list1(); busy = true; if (look.mode === k) switchLook("mode", ""); list1(); tell("Deleting\u2026");
        rooms.put(k, null, function (no) { busy = false; if (view === "list") { list1(); tell(no || "\u201C" + n + "\u201D is deleted.", !!no); } else toast(no || "\u201C" + n + "\u201D is deleted."); });
      }
      function lost(no) { // the mode being changed is no longer there
        for (var k in late) clearTimeout(late[k]); var had = host.contains(document.activeElement); d = kept; kept = null; editing = ""; list1(); tell(no || "This mode was deleted by another moderator. Your changes weren\u2019t saved.", true); if (had) one("button", host).focus();
      }
      function swatch1(w, m) { var x = m.data; w.style.backgroundImage = x.pic ? url(x.pic) : "linear-gradient(135deg, " + x.bg + " 0 50%, " + x.card + " 50% 76%, " + x.accent + " 76%)"; }
      function open1(what) {
        back1 = lookB; shut(); open(true); host.hidden = false; body.classList.add("ll-making"); [].forEach.call(side.children, function (n) { if (n !== host && n !== toastB) n.inert = true; }); side.scrollTop = 0;
        if (what === "list") return list1(); if (!d) { d = fresh(); tab = "backdrop"; fold2 = false; } view = "main"; main().focus({ preventScroll: true });
      }
      function close() { if (host.hidden) return; for (var k in late) clearTimeout(late[k]); if (editing) { d = kept; kept = null; } editing = ""; view = ""; host.hidden = true; host.textContent = ""; body.classList.remove("ll-making"); [].forEach.call(side.children, function (n) { n.inert = false; }); rooms.attempt(null); if (keys && back1) back1.focus(); }
      host.addEventListener("keydown", function (e) { if (e.key !== "Escape") return; e.preventDefault(); e.stopPropagation(); if (view === "paste") { view = "main"; main().focus(); } else close(); });
      return { host: host, open: open1, close: close, isOpen: function () { return !host.hidden; }, swatch: swatch1, changed: function () { if (busy) return; if (view === "list") list1(); else if (editing && !S.MODES[editing]) lost(); } };
    })();
    /* ----- the line that puts the panel away and brings it back ----- */
    var handle = button("ll-handle", "", function () { open(!panel.open); }, "Hide the panel"), asleep; handle.append(el("i"));
    function open(on) {
      if (!on) maker.close(); var t = on ? "Hide the panel" : "Bring the panel back";
      shut(); panel.open = on; keep1(); side.classList.toggle("ll-in", on && body.classList.contains("ll-ready")); place(function () { body.classList.toggle("ll-no-side", !on); }); handle.title = t; handle.setAttribute("aria-label", t); handle.setAttribute("aria-expanded", on);
      if (on) { if (extra[cur()]) extra[cur()].shown(); toActive(); inSight(); if (onTab("chat")) tabs.chat.classList.remove("ll-dot"); } settle(); wake();
    }
    // with the panel away, Wheel and Skip fade after 4 s without a move; the line stays
    function wake() { body.classList.remove("ll-rest"); clearTimeout(asleep); asleep = setTimeout(function () { if (!panel.open && !one(":focus-visible", mini)) body.classList.add("ll-rest"); }, 4000); }
    ["pointermove", "pointerdown", "keydown"].forEach(function (n) { document.addEventListener(n, wake, { passive: true }); });
    document.addEventListener("keydown", function (e) { if (e.key !== "Escape" || e.defaultPrevented || wheel.isOpen() || one(".modal.in") || !body.classList.contains("ll")) return; if (!pop.hidden) { var f = from; shut(); if (f) f.focus(); } else if (panel.open && text.value) clear(); else if (!panel.open && !body.classList.contains("ll-full")) open(true); });
    function tv() { root.classList.toggle("ll-tv", panel.tv); }
    function surface() { body.setAttribute("data-ll-surface", panel.surface); } // what the column is made of, each person's own choice: theme.css

    /* ----- saved lists ----- */
    var extra = {}, feed = el("div", "ll-feed"); feed.hidden = true;
    function place1(key, name, icon, o) { // one more tab: o.box is what it shows, o.title and o.sub the words above it, o.shown() runs when it comes up
      extra[key] = o; o.box.classList.add("ll-extra"); o.box.setAttribute("data-of", key);
      var b = tabs[key] = button("ll-tab", "", function () { show(key); }); b.setAttribute("role", "tab"); add(b, ic(icon), el("span", "", name)); tabBar.insertBefore(b, tabs.chat); lay(true);
    }
    function grow(box, all, draw) { // long lists are drawn a piece at a time, as you scroll
      var n = 0; function more() { if (n >= all.length || !box.isConnected) return; var f = document.createDocumentFragment(); all.slice(n, n + 60).forEach(function (x) { f.append(draw(x)); }); n += 60; box.append(f); }
      more(); return function (at) { if (n < all.length && at.scrollTop + at.clientHeight > at.scrollHeight - 900) more(); };
    }
    var saved = (function () {
      var openC = false, picks1 = null, unfolded = bare(); // CyTube's own playlists are open; the videos ticked for removal; the folders that are open
      var box = el("section", "ll-lists"), openL = "", inside = "", said1 = null, further = null, rows = [], words = "", dirty = true, last1 = "";
      function n1(x) { return x.toLocaleString("en"); }
      var moreL = add(button("ll-btn", "", function () { menu(listPage, moreL); }, "Add links, move, rename or delete this list"), ic("more")), topL = add(el("div", "ll-ltop"), add(button("ll-up1", "", function () { openL = ""; openC = false; words = ""; draw(); }, "All lists"), ic("back"), el("span", "", "All lists")), moreL); moreL.setAttribute("aria-haspopup", "menu");
      function videos(n) { return n1(n) + (n === 1 ? " video" : " videos"); }
      function length(all, brief) { var t = lists.sum(all); return !t.secs ? "" : (t.miss && !brief ? "at least " : "") + (brief && t.secs >= 36000 ? n1(Math.floor(t.secs / 3600)) + "h" : long(t.secs)) + (t.miss && brief ? "+" : ""); } // some titles, and so their lengths, may not be known yet
      function sum2(all, live1, l) { return videos(live1.length) + (live1.length < all.length ? " \u00B7 " + n1(all.length - live1.length) + " missing" : "") + (l ? " \u00B7 " + l : ""); } // the same count as on "All 34"
      function name1(m) { return lists.title(m) || m.url.replace(/^https?:\/\/(www\.)?/, ""); }
      function field(label, o) { var f = el("label", "ll-field"), i = el("input", "form-control"); i.type = "text"; i.autocomplete = "off"; i.spellcheck = false; o = o || {}; if (o.hide) i.classList.add("ll-dots1"); if (o.is) i.value = o.is; if (o.max) i.maxLength = o.max; if (o.hint) i.placeholder = o.hint; f.box = i; return add(f, el("span", "", label), i, o.note ? el("small", "", o.note) : null); }
      function out1(x) { var a = el("a", "ll-pill ll-main", x[0]); a.href = x[1]; a.target = "_blank"; a.rel = "noopener noreferrer"; return a; }
      // a question or a small form, at the top of the tab, until it is answered. o.at: it takes the place of these buttons instead
      function form1(head, text, o, on, end) { // on: it is still the one that is asked. end: it is over
        var c = el("form", "ll-ask"), say = el("p", "ll-bad"), go = o.go && el("button", "ll-pill ll-main" + (o.danger ? " ll-risk" : ""), o.go); if (go) go.type = "submit"; say.setAttribute("role", "alert");
        add(c, el("strong", "", head), text ? el("p", "", text) : null); (o.fields || []).forEach(function (f) { c.append(f); }); add(c, say, add(el("div", "ll-where"), go, o.link ? out1(o.link) : null, button("ll-pill", o.no || "Cancel", function () { if (o.left) o.left(); end(); })));
        c.addEventListener("submit", function (e) { e.preventDefault(); if (go.disabled) return; say.textContent = ""; var p = o.run(function (t) { say.textContent = t; }); if (!p || !p.then) return end(); go.disabled = true; go.textContent = "One moment\u2026"; p.then(function (r) { if (!on(c)) return; if (typeof r === "string") { go.disabled = false; go.textContent = o.go; say.textContent = r; } else if (r !== c) end(r); }); }); c.go = go; return c;
      }
      function card1(head, text, o) {
        var c = form1(head, text, o, function (c) { return said1 === c; }, function () { close1(); }), go = c.go, was1 = said1 && said1.flow; close1(true); said1 = c; c.flow = o.flow; box.classList.add("ll-asking"); stay.classList.add("ll-asking"); if (o.at) { c.back = o.at; c.was = document.activeElement; o.at.replaceWith(c); c.scrollIntoView({ block: "nearest" }); } else { box.prepend(c); box.scrollTop = 0; } var f = c.querySelector("input:not([readonly])") || (o.danger || o.wary ? c.querySelector("button[type=button]") : go || c.querySelector(".ll-where a, .ll-where button")); if (f && !writing1()) f.focus({ preventScroll: true }); if (was1 && was1 !== c.flow) was1.left(); /* a card of another matter has taken its place */ return c;
      }
      function writing1() { var a = document.activeElement; return !!a && a.matches("input, textarea, select") && !box.contains(a); } // in the chat, say, while a folder was read
      function close1(keep) { var c = said1, back; said1 = null; box.classList.remove("ll-asking"); stay.classList.remove("ll-asking"); if (c) { back = c.back && c.contains(document.activeElement); if (c.back) c.replaceWith(c.back); else c.remove(); if (back && c.back.contains(c.was)) c.was.focus({ preventScroll: true }); } if (dirty && !keep) draw(); if (c && c.flow && !keep) c.flow.left(); }
      // a change that goes to the database: words for what can go wrong, and the key when it asks for one
      function change(run, after1, flow) {
        return run().then(function (r) { return after1(r); }, function (e) {
          if (flow) flow.err = e.why !== "key"; if (e.why !== "key") return e.message + (e.half ? " The folder is connected, but its videos haven\u2019t been added to the list yet. Try again." : e.open ? "" : " Nothing was changed.");
          var k = field("Key", { hide: true }); return card1("The database asks for its key", "It is kept in this browser, next to the address.", { go: "Go on", fields: [k], flow: flow, run: function () { if (!k.box.value.trim()) return Promise.resolve("Type or paste the key first."); lists.key(k.box.value); return change(run, after1, flow); } });
        });
      }
      function mine1() { // what is in Up Next, as links somebody can play again later
        var urls = [], had = {}, no = 0; [].forEach.call(id("queue").children, function (li) { var m = $(li).data("media"), u = "", k; if (!m) return; try { u = formatURL(m); k = lists.item(u); } catch (e) { k = null; } if (!k || k.type !== m.type) no++; else if (!had[k.key]) { had[k.key] = 1; urls.push(u); } }); return { urls: urls, no: no };
      }
      function left(no) { return no ? " " + videos(no) + " can\u2019t be saved, because " + (no === 1 ? "it has" : "they have") + " no link." : ""; }
      function GONE1(name) { return "Somebody deleted or renamed \u201C" + name + "\u201D a moment ago. "; }
      function put(name, was, text) { // save under this name; asks before it replaces anything
        var q = mine1(); if (!q.urls.length) return Promise.resolve("There is nothing in the queue to save.");
        return change(function () { return lists.save(name, q.urls, was || ""); }, function (r) {
          if (!r) { toast("Saved \u201C" + name + "\u201D, " + videos(q.urls.length)); openL = name; dirty = true; return; }
          if (r.gone) { dirty = true; return GONE1(name) + "Nothing was replaced."; }
          return card1("Replace \u201C" + name + "\u201D?", (r.changed ? "Somebody changed it a moment ago. " : "") + "It has " + videos(r.there) + ". They go, and the " + n1(q.urls.length) + " in the current queue take their place.", { go: "Replace", danger: 1, run: function () { return put(name, r.sig); } });
        });
      }
      function saveAs() {
        var q = mine1(), f = field("Name", { max: 80, hint: "Friday, 2 January" }); if (!q.urls.length) return toast("There is nothing in the queue to save.");
        card1("Save the current queue as a list", videos(q.urls.length) + "." + left(q.no), { go: "Save", fields: [f], run: function () { var n = f.box.value.trim(); return !n || n === "__proto__" ? Promise.resolve("Give it a name.") : put(n); } });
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

      /* ----- making lists ----- */
      function linksIn(t) { var all = many(t), had = {}; t = t.trim(); return (all || (isLink(t) ? [withHttps(t)] : [])).filter(function (u) { var m = FOLDER1.test(u) ? null : lists.item(u); if (!m || had[m.key]) return false; return had[m.key] = true; }); }
      function another(t) { t = t.trim(); if (!/^\S+$/.test(t) || !isLink(t) || many(t)) return false; var m = linksIn(t).length && lists.item(withHttps(t)); return !m || m.type === "fi" && !/\.\w{2,5}$/.test(withHttps(t).replace(/[?#].*$/, "").replace(/^https?:\/\/[^\/]*/i, "")); } // one link that is no video: perhaps the address of a folder
      function linkBox(label) {
        var f = el("label", "ll-field"), i = el("textarea", "form-control"), say = el("small"); i.rows = 4; i.spellcheck = false; i.placeholder = "One per line, or with commas"; f.box = i;
        i.addEventListener("input", function () { var n = linksIn(i.value).length; say.textContent = n ? videos(n) : i.value.trim() ? "No links in there yet" : ""; }); return add(f, el("span", "", label), i, say);
      }
      var AGAIN = "Give it a name.", NOFOLDERS = "This database can\u2019t save groups. The group is gone, but your lists are still there.";
      function named2(f) { var n = f.box.value.trim(); return n === "__proto__" ? "" : n; }
      function taken(n) { return "There is already a list called \u201C" + n + "\u201D."; }
      function newList(into, urls, title) { // into: a folder. urls: what goes in at once, from "Add to a list"
        var made = Date.now(), f = field("Name", { max: 80, hint: "Friday, 2 January" }), b = linkBox("Links, if you have some already");
        card1("New list" + (into ? " in \u201C" + into.name + "\u201D" : ""), urls ? "\u201C" + title + "\u201D goes in first." : "", { go: "Make the list", fields: urls ? [f] : [f, b], run: function () {
          var n = named2(f), all = urls || linksIn(b.box.value); if (!n) return Promise.resolve(AGAIN); if (lists.names().some(function (x) { return same(x, n); })) return Promise.resolve(taken(n));
          if (!urls && b.box.value.trim() && (!all.length || another(b.box.value))) return Promise.resolve(another(b.box.value) ? say2("new.link") : "There is no link in there that CyTube can play.");
          return change(function () { return lists.save(n, all, "", into && into.id, made); }, function (r) { if (r) return taken(n); if (!urls) openL = n; dirty = true; toast("Made \u201C" + n + "\u201D" + (all.length ? ", " + videos(all.length) : "")); });
        } });
      }
      function behind(name, urls, title) { // more videos for a list
        var had = {}, n; lists.items(name).forEach(function (m) { had[m.key] = 1; }); n = urls.filter(function (u) { return !had[lists.item(u).key]; }).length; if (!n) return Promise.resolve(title ? "It is in \u201C" + name + "\u201D already." : "All of them are in this list already.");
        return change(function () { return lists.more(name, urls); }, function (r) { if (r) return "Somebody removed or renamed this list a moment ago."; toast("Added " + (title ? "\u201C" + title + "\u201D" : videos(n)) + " to \u201C" + name + "\u201D"); dirty = true; });
      }
      function addLinks(name) { var b = linkBox("Links"); card1("Add links to \u201C" + name + "\u201D", "They go after the videos already in it.", { go: "Add", fields: [b], run: function () { var all = linksIn(b.box.value); return all.length ? behind(name, all) : Promise.resolve(another(b.box.value) ? say2("new.link") : "Paste at least one link."); } }); }
      function toList(m, b) { // a video in Up Next
        var u = ""; try { u = formatURL(m); } catch (e) { /* none */ } if (!u || !lists.item(u)) return toast("This video has no link that can be saved.");
        if (!lists.is().ready) { toast("Getting your lists\u2026"); return lists.pull().then(function () { if (b.isConnected) toList(m, b); }, function (e) { toast(e.message); }); }
        var key = lists.item(u).key; menu(function (line, head) {
          function line1(n) { var there1 = lists.items(n).some(function (x) { return x.key === key; }); return row(n, function () { shut(); behind(n, [u], m.title).then(function (t) { if (typeof t === "string") toast(t); else if (t) { open(true); show("lists"); } /* it asks for the key there */ }); }, { role: "menuitemcheckbox", on: function () { return there1; } }); }
          head("Add to a list"); pop.append(row("New list\u2026", function () { shut(); open(true); show("lists"); openL = ""; openC = false; draw(); newList(null, [u], m.title); })); line();
          lists.folders().forEach(function (f) { if (!f.lists.length) return; head(f.name); f.lists.forEach(function (n) { pop.append(line1(n)); }); });
          var rest = lists.names().filter(function (n) { return !lists.folderOf(n); }); if (rest.length && rest.length < lists.names().length) head("Not in a group"); rest.forEach(function (n) { pop.append(line1(n)); });
        }, b);
      }
      function cutBar(name) { // while videos are being ticked for removal
        var n = Object.keys(picks1.on).length, go = button("ll-pill ll-main ll-risk", n ? "Remove " + videos(n) : "Remove", function () {
          var urls = lists.items(name).map(function (m) { return m.url; }).filter(function (u, i) { return !picks1.on[i]; }); go.disabled = true; go.textContent = "One moment\u2026";
          change(function () { return lists.save(name, urls, picks1.sig); }, function (r) { picks1 = null; toast(r ? r.gone ? GONE1(name) + "No videos were removed." : "Somebody changed this list a moment ago. Nothing was removed." : "Removed " + videos(n) + " from \u201C" + name + "\u201D"); draw(); }).then(function (t) { if (typeof t === "string") { toast(t); draw(); } });
        }); go.disabled = !n; return add(el("div", "ll-put ll-cut"), el("p", "", "Tick what to remove from this list. The videos stay in Up Next."), add(el("div", "ll-where"), go, button("ll-pill", "Cancel", function () { picks1 = null; draw(); })));
      }
      /* ----- connected folders ----- */
      var MISS = "Missing from folder";
      /* What is said about folders from somebody's own account. {site} is the name of the service, here and in the script the same. The names on the left are those of the list of words */
      var FOLDER1 = /^(?:https?:\/\/)?(?:www\.)?gofile\.io\/d\/[\w-]+\/?(?:[?#]\S*)?$/i; // its folder addresses, as the add-on reads them
      var SITE = "Gofile", ADDON = "https://greasyfork.org/scripts/576230-cytube-gofile-pro", FW = {
        "btn": "Add a {site} folder\u2026", "box.title": "Add a {site} folder", "done.toast": "Added \u201C{name}\u201D with {videos}", "done.list": "Added {videos} from \u201C{folder}\u201D to \u201C{name}\u201D", "stopped": "Stopped. No list was made.",
        "list.info": "From your {site} folder.", "list.when": "Last checked {when}.", "list.never": "Not checked yet.", "list.other": "Not connected in this browser.", "list.busy": "Checking\u2026", "read.found": "Reading the folder\u2026 {videos} found", "read.in": "Reading the folder\u2026 {videos} found in {n} folders", "read.links": "Making video links: {n} of {total}", "read.stop": "Stop", "list.daily": "New videos you add there are added once a day while CyTube is open in this browser.", "list.check": "Check now", "list.off": "Disconnect\u2026", "line": "{site} \u00B7 checked {when}", "line.never": "{site} \u00B7 not checked yet", "line.busy": "{site} \u00B7 checking\u2026", "menu.off": "Disconnect from {site}\u2026", "menu.daily": "New videos there are added here once a day",
        "off.ask": "Stop adding new videos from this {site} folder?", "off.stay": "The list and its videos will stay.",
        "need.title": "{site} folders need an add-on", "need.text": "Install and turn on CyTube GoFile Pro in Tampermonkey, then reload this page.", "need.old": "CyTube GoFile Pro needs an update. Update it in Tampermonkey, then reload this page.", "need.go": "Get the add-on", "one": "One folder is already being added.",
        "new.link": "No video link found. To add a {site} folder, select Cancel, then +, then {site} folder.", "stray": "The list for this {site} folder is gone."
      };
      function fw(t, o) { return t.replace(/\{(\w+)\}/g, function (all, k) { return k === "site" ? o && o.site || SITE : o && has(o, k) ? o[k] : all; }); }
      function say2(k, o) { return fw(FW[k], o); }
      function clock1(t) { return new Date(t).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }); }
      function day1(t) { var d = new Date(t), n = new Date(), k = Math.round((new Date(n.getFullYear(), n.getMonth(), n.getDate()) - new Date(d.getFullYear(), d.getMonth(), d.getDate())) / 864e5); return k <= 0 ? "today" : k === 1 ? "yesterday" : "on " + d.toLocaleDateString("en-GB", { day: "numeric", month: "long" }); }
      function dayAt(t) { var d = day1(t); return d + (/^on /.test(d) ? "" : " at " + clock1(t)); }
      function last2(f) { return say2("list.when", { when: dayAt(f.ok) }); }
      var NOTDONE = { "slow-down": "{site} asked us to slow down.", "not-found": "The folder wasn\u2019t found on {site}.", "not-a-folder": "The folder wasn\u2019t found on {site}.", "not-yours": "The folder is in another {site} account.", locked: "The folder is locked, or a folder inside it is.", "no-premium": "{site} makes video links only for Premium accounts.", "no-token": "Log in to {site}, then check again.", "too-big": "The folder is too big. It can have up to 5,000 videos.", "too-soon": "It was checked a moment ago. Try again in a minute.", enough: "This folder has been checked enough times today. Try again tomorrow.", busy: "Another tab is working with {site} right now. Try again in a moment.", held: "Somebody is checking this folder right now.", silent: "CyTube GoFile Pro isn\u2019t responding. Reload the page, then try again.", "not-allowed": "This browser can\u2019t check this folder yet.", stopped: "Stopped.", gone: "Somebody disconnected this folder a moment ago.", newer: "These groups and folders were made by a newer version of the theme. Reload the page, then try again." };
      function notDone(w) { return fw(NOTDONE[w] || "The folder couldn\u2019t be read. Nothing was changed."); }
      function when1(f) {
        if (f.busy) return say2("list.busy"); var t = f.ok ? last2(f) : ""; if (!f.wrong) return t || say2("list.never");
        return (/^(slow-down|not-found|locked|no-premium|no-token|too-big|not-yours)$/.test(f.state) ? notDone(f.state) : "The folder couldn\u2019t be checked " + dayAt(f.tried) + ".") + (t ? " " + t : "");
      }
      var srcAt = bare(); // where the question about a folder is asked: in the place of its buttons
      function calm1(f) { return !f.wrong && !f.many && !f.gone && !f.waiting && (f.mine || !lists.script()); }
      function srcPart(name) {
        var all = lists.sources(name), w = el("div", "ll-srcs"), c = null; srcAt = bare(); if (!all.length) return [];
        all.forEach(function (f) { if (calm1(f)) return void w.append(srcLine(f, all.length > 1)); if (!c) w.append(c = el("div", "ll-put ll-srcbox")); c.append(srcOne(name, f, all.length > 1)); }); return [w];
      }
      function srcLine(f, named) { // named: there are several, so each says which one it is
        var s = lists.script(), rd = f.busy && lists.reading() && lists.reading().id === f.id ? lists.reading() : null, d = f.ok ? day1(f.ok) : "", c = add(el("div", "ll-src ll-src1"), ic("cloud")), b, t; srcAt[f.id] = c;
        t = say2(f.busy ? "line.busy" : f.ok ? "line" : "line.never", { site: named ? f.name : f.site, when: d + (/^on /.test(d) ? "" : " " + clock1(f.ok)) }); if (rd) c.append(readPart(rd)); else { b = el("span", "ll-srcinfo", t); b.title = t; c.append(b); } if (!s || !f.mine) return c;
        if (rd) { b = button("ll-pill", say2("read.stop"), function () { b.disabled = true; lists.stopReading(); }); b.disabled = !!rd.stop; } else { b = button("ll-pill", say2("list.check"), function () { checkNow(f, 0, b); }); b.disabled = f.busy || f.slow; } return add(c, b);
      }
      function strays() { return lists.orphans().map(function (f) { return add(el("div", "ll-put ll-srcbox"), strayOne(f)); }); }
      function srcHead(f, t, named) { var c = el("div", "ll-src"); if (named) c.append(el("strong", "", f.name)); return add(c, add(el("p", "ll-srcinfo"), ic("cloud"), el("span", "", t))); }
      function srcOne(name, f, named) { // named: there are several
        var s = lists.script(), w = srcAt[f.id] = el("div", "ll-where"), b, mk, rd = f.busy && lists.reading() && lists.reading().id === f.id ? lists.reading() : null, c = srcHead(f, say2("list.info", { site: f.site }) + (s && !f.mine && !f.busy ? " " + say2("list.other") : "") + (f.wrong || rd ? "" : " " + when1(f)), named); if (f.wrong) c.append(el("p", "ll-bad", when1(f)));
        if (rd) c.append(readPart(rd));
        if (f.many) c.append(el("p", "ll-srcgone", (f.many[0] === f.many[1] ? (f.many[0] === 1 ? "The only video is" : "All " + videos(f.many[0]) + " are") : n1(f.many[0]) + " of " + videos(f.many[1]) + " are") + " missing from the folder." + (s && f.mine ? " Mark them as missing?" : "")));
        if (f.gone && f.many) c.append(el("p", "ll-srcgone", n1(f.gone) + (f.gone === 1 ? " more is" : " more are") + " marked as missing already.")); else if (f.gone) c.append(el("p", "ll-srcgone", f.gone === 1 ? "1 video is missing from the folder." : n1(f.gone) + " videos are missing from the folder."));
        if (f.waiting) c.append(el("p", "", n1(f.waiting) + (f.waiting === 1 ? " more will get its link at the next check." : " more will get links at the next checks.")));
        if (s && f.mine) c.append(el("p", "", say2("list.daily"))); else if (s) w.append(button("ll-pill", "Reconnect\u2026", function () { hereToo(f); }));
        if (s && f.mine) { if (f.many) { mk = button("ll-pill" + white(), "Mark them as missing", function () { checkNow(f, f.many[0], mk); }); w.append(mk); } if (rd) { b = button("ll-pill", say2("read.stop"), function () { b.disabled = true; lists.stopReading(); }); b.disabled = !!rd.stop; } else { b = button("ll-pill", f.busy ? say2("list.busy") : say2("list.check"), function () { checkNow(f, 0, b); }); b.disabled = f.busy || f.slow; } w.append(b); }
        if (f.gone && !f.many) w.append(button("ll-pill", "Remove them\u2026", function () { cutGone(name, w); })); w.append(button("ll-pill", say2("list.off"), function () { parting(f, w); })); return add(c, w);
      }
      /* The check that this page is making, in its folder's part: a count that grows with every answer, and a line that moves, so nobody takes it for frozen. How many there will be isn't known before the end.
         For links there is a total, and the line is a real one. Read aloud calmly: at most every ten seconds */
      function readText(p) { return p.of ? say2("read.links", { n: n1(Math.min(p.now + 1, p.of)), total: n1(p.of) }) : p.dirs === undefined ? say2("list.busy") : say2(p.dirs > 1 ? "read.in" : "read.found", { videos: videos(p.found), n: n1(p.dirs) }); }
      function readPart(p) { var w = el("div", "ll-reads"), h = el("span", "ll-heard"); h.setAttribute("role", "status"); w.append(el("p"), add(el("div", "ll-along"), el("i")), h); one("p", w).setAttribute("aria-hidden", "true"); readNow(w, p); return w; }
      function readNow(w, p) {
        var t = readText(p), i = one("i", w), h = one(".ll-heard", w), now1 = performance.now(); one("p", w).textContent = t; i.className = p.of ? "" : "ll-on"; i.style.width = p.of ? 100 * p.now / p.of + "%" : ""; w.classList.toggle("ll-calm", !p.of && calm.matches); w.dataset.of = p.id;
        if (!(now1 - w.heard < 10000)) { w.heard = now1; h.textContent = t; }
      }
      function reading1() { var p = lists.reading(), w = one(".ll-reads", box); if (p && w && w.dataset.of === p.id) return true; return !p || !onTab("lists"); }
      function strayOne(f) { var w = el("div", "ll-where"); add(w, button("ll-pill" + white(), "Connect to another list\u2026", function () { otherList(f); }), button("ll-pill", say2("list.off"), function () { parting(f, w); })); return add(srcHead(f, say2("stray", { site: f.site }), true), w); }
      function changes(r) { // in a few words, what a check has done
        var t = []; if (r.added) t.push(n1(r.added) + " added"); if (r.gone) t.push(n1(r.gone) + " missing"); if (r.back) t.push(n1(r.back) + " back again"); if (r.linked) t.push(r.linked === 1 ? "1 new link" : n1(r.linked) + " new links"); return t.join(", ");
      }
      function checkNow(f, sure, b) {
        b.disabled = true; var c = said1; return change(function () { return sure ? lists.markMissing(f.id, sure) : lists.checkNow(f.id); }, function (r) {
          dirty = true; draw(); if (r.failed === "no") return; if (r.failed) return void toast(f.name + ": " + notDone(r.failed)); if (r.newer) return void toast(NOTDONE.newer); if (r.many) return void draw();
          var t = changes(r); toast("Checked \u201C" + f.name + "\u201D" + (t ? ": " + t + "." : ". Nothing has changed.") + (r.halt === "slow-down" ? " " + fw("{site} asked us to slow down, so the rest comes later.") : ""));
        }).then(function (t) { if (typeof t === "string") toast(t); if (said1 === c) draw(); });
      }
      function cutGone(name, w) {
        var live1 = bare(), shown = lists.items(name).filter(function (m) { return lists.lost(name, m.key); }).map(function (m) { return m.url; }), n = shown.length; if (!n) return draw();
        card1("Remove " + videos(n) + " from this list?", (n === 1 ? "It is" : "They are") + " missing from the connected folder. Everybody\u2019s list changes. Videos in Up Next stay.", { at: w, go: "Remove", danger: 1, run: function () { return change(function () { return lists.sweep(name, shown); }, function (r) { dirty = true; if (r.gone) return GONE1(name) + "Nothing was removed."; if (r.newer) return NOTDONE.newer; toast(r.removed ? "Removed " + videos(r.removed) : "They are back in the folder. Nothing was removed."); }); } });
      }
      function parting(f, w) { card1(say2("off.ask", { site: f.site }), say2("off.stay"), { at: w, go: "Disconnect", run: function () { return change(function () { return lists.unhook(f.id); }, function (r) { dirty = true; if (r) return NOTDONE.newer; toast("Disconnected \u201C" + f.name + "\u201D"); }); } }); }
      function otherList(f) {
        var to = "", g = el("div", "ll-ticks"), rows1 = []; g.setAttribute("role", "radiogroup"); g.setAttribute("aria-label", "List"); lists.names().forEach(function (n) { var b = tickRow("radio", n); b.addEventListener("click", function () { to = n; rows1.forEach(function (r) { flip(r[1], r[0] === to); }); }); flip(b, false); rows1.push([n, b]); g.append(b); });
        card1("Connect \u201C" + f.name + "\u201D to another list", "New videos in the folder go into that list from then on.", { go: "Connect", fields: [g], run: function () { return !to ? Promise.resolve("Choose a list first.") : change(function () { return lists.rehook(f.id, to); }, function (r) { dirty = true; if (r) return r.newer ? NOTDONE.newer : "That list was deleted or renamed."; openL = to; toast("Connected \u201C" + f.name + "\u201D to \u201C" + to + "\u201D"); }); } });
      }
      /* Adding a folder. Everything up to its links happens in the script's own box; what is left for this page is to write the list down. Until that is over the box stays, so nothing can be taken back halfway */
      var UNSURE = "The database hasn\u2019t confirmed it yet. Look at your lists in a moment before you try again.", MOVED = "Other lists were connected while you were working, so this folder wasn\u2019t connected.", adding1 = false;
      function told(t) { if (said1) return void toast(t); /* somebody has opened something else since, and may be writing in it */ return card1(say2("box.title"), t, { no: "Close" }); }
      function noScript() { // true: the person was told what is missing
        var s = lists.script(); if (s && s.box) return false; card1(say2("need.title"), say2(s ? "need.old" : "need.text"), { link: [say2("need.go"), ADDON], no: "Close" }); return true;
      }
      function box1(way, s0, then1) { // then1(r, off) writes it down. What it answers is a sentence, a card, or nothing
        var at = lists.at(), k = ""; function off() { return lists.at() !== at; } if (adding1) { if (addon.firstChild) toast(say2("one")); return; } if (noScript()) return; close1(); adding1 = true; room1((lists.script() || {}).place); /* the box takes the place of an open question */
        function over(t) { var c = said1, f; adding1 = false; room1(false); lists.endBox(k); if (dirty) draw(); if (typeof t === "string" && t) told(t); else if (t && t === c && (f = one("input:not([readonly])", c))) setTimeout(function () { f.focus({ preventScroll: true }); }, 60); /* under the open box it could have no focus */ }
        return (s0 ? lists.allow(s0.id, off, spot1) : lists.fetch(way, null, spot1)).then(function (r) {
          k = r.id || ""; if (r.failed) return r.failed === "no" ? "" : r.failed === "stopped" ? (off() ? MOVED : void toast(way === "new" ? say2("stopped") : NOTDONE.stopped)) : notDone(r.failed);
          if (off()) { if (!s0) lists.unlook(k); return MOVED; } return then1(r, off);
        }).then(over, function (e) { over(e.message); });
      }
      function linksOf(r) { return r.answer.files.map(function (f) { return f.link; }).filter(Boolean); }
      function added(name, r, rest, old) { var n = linksOf(r).length; toast(say2(old ? "done.list" : "done.toast", { name: name, folder: r.answer.name || SITE, videos: videos(n) }) + (rest ? ". " + n1(rest) + (rest === 1 ? " more will get its link at the next check." : " more will get links at the next checks.") : "")); }
      function writing(r, make1) { // make1(flow) writes it down. When the database fails, what was read is still here: one press tries once more, without the box and without the site
        var J = { err: false, left: function () { lists.unlook(r.id); } }; function go() { J.err = false; return make1(J); }
        return go().then(function (t) { return typeof t === "string" && J.err ? card1(say2("box.title"), t, { go: "Try again", flow: J, run: go }) : t; });
      }
      function hookUp(name) {
        box1("list", null, function (r, off) { return writing(r, function (J) { return change(function () { return lists.joined(name, r.id, r.answer, off); }, function (x) {
          var urls = linksOf(r); dirty = true; if (x.unsure) return UNSURE; if (x.lost && urls.length) { lists.unlook(r.id); return card1("Your database can\u2019t save folder connections. Add " + (urls.length === 1 ? "this video" : "these " + videos(urls.length)) + " to the list once?", "", { go: "Add", run: function () { return behind(name, urls); } }); }
          if (x.off || x.gone || x.newer || x.failed || x.left || x.lost) { lists.unlook(r.id); return x.off ? MOVED : x.gone ? GONE1(name) + "Nothing was connected." : x.newer ? NOTDONE.newer : x.lost ? "Your database can\u2019t save folder connections." : "Your lists changed while this was being connected. Look at the list, then try again."; }
          added(name, r, x.waiting, true);
        }, J); }); });
      }
      function freeName(t) { // a name that a new list can have, as near to this one as possible
        function cut(n) { var x = t.slice(0, n); if (t.length > n && /\S\s+\S*$/.test(x) && !/\s/.test(t.charAt(n))) x = x.replace(/\s+\S*$/, ""); return x.replace(/[\ud800-\udbff]$/, "").trim(); }
        function had(n) { return lists.names().some(function (x) { return same(x, n); }); } var n = cut(80), i = 2; if (n === "__proto__") n = t = "proto"; if (!n) n = t = "Unnamed " + SITE + " folder"; while (had(n)) { n = cut(79 - String(i).length) + " " + i; i++; } return n;
      }
      function newOnline() { // a new list with the folder's name, or the nearest one that is free
        box1("new", null, function (r, off) {
          var urls = linksOf(r), n = freeName(r.answer.name), goes = 0; return writing(r, function make(J) {
            return change(function () { return lists.start(n, r.id, r.answer, off); }, function (x) {
              dirty = true; if (x.list) { openL = x.list; openC = false; words = ""; return added(x.list, r, r.answer.files.length - urls.length); }
              if (x.taken && ++goes < 5) { n = freeName(r.answer.name); return make(J); } if (x.unsure && x.open) return UNSURE; lists.unlook(r.id);
              return x.lost ? once1(n, urls) : x.off ? MOVED : x.newer ? NOTDONE.newer : x.taken ? taken(n) : "The database still shows an old version, so the list wasn\u2019t made. Try again in a moment.";
            }, J);
          });
        });
      }
      function once1(n, urls) { // the database can't keep the connection, but the videos are known
        if (!urls.length) return "Your database can\u2019t save folder connections."; var made = Date.now(), f = field("Name of the new list", { max: 80, is: n });
        return card1("Your database can\u2019t save folder connections. Make a normal list with " + (urls.length === 1 ? "this video" : "these " + videos(urls.length)) + " instead?", "", { go: "Make the list", fields: [f], run: function () {
          var n = named2(f); if (!n) return Promise.resolve(AGAIN); if (lists.names().some(function (x) { return same(x, n); })) return Promise.resolve(taken(n));
          return change(function () { return lists.save(n, urls, "", null, made); }, function (r) { if (r) return taken(n); openL = n; words = ""; dirty = true; toast("Made \u201C" + n + "\u201D, " + videos(urls.length)); });
        } });
      }
      function hereToo(f) { box1("again", f, function () { dirty = true; toast("Connected to \u201C" + f.name + "\u201D in this browser."); }); }
      /* ----- folders ----- */
      function tickRow(role, name, small) { var b = button("ll-row", "", null), s = el("span", "", name); b.setAttribute("role", role); if (small) s.append(el("small", "", small)); return add(b, el("i", "ll-box" + (role === "radio" ? " ll-round" : "")), s); }
      function ticks(on, mine1) { // every list, to be ticked. on: those that are, and it is kept up to date
        var g = el("div", "ll-ticks"); lists.names().forEach(function (n) { var x = lists.folderOf(n), b = tickRow("checkbox", n, x && x.id !== mine1 ? "now in " + x.name : ""); b.addEventListener("click", function () { var i = on.indexOf(n); if (i < 0) on.push(n); else on.splice(i, 1); flip(b, i < 0); }); flip(b, on.indexOf(n) >= 0); g.append(b); }); return g;
      }
      function why(r, name) { return r.lost ? NOFOLDERS : r.newer ? "These groups were made by a newer version of the theme. Reload the page, then try again." : r.taken ? "There is already a group called \u201C" + name + "\u201D." : "Somebody deleted or renamed it a moment ago."; }
      function foldered(run, name, done) { return change(run, function (r) { dirty = true; if (r && !r.made) return why(r, name); done(r); }); }
      function newFolder() {
        var f = field("Name", { max: 40, hint: "Anime" }), on = [];
        card1("New group", "", { go: "Create the group", fields: [f, el("p", "ll-lab", "Which lists go in it"), ticks(on)], run: function () { var n = f.box.value.trim(); return n ? foldered(function () { return lists.makeFolder(n, on); }, n, function (r) { unfolded[r.made] = 1; toast("Group \u201C" + n + "\u201D created"); }) : Promise.resolve(AGAIN); } });
      }
      function chooseLists(f) {
        var on = f.lists.slice(); card1("Lists in \u201C" + f.name + "\u201D", "A list can be in only one group.", { go: "Save", fields: [ticks(on, f.id)], run: function () { return foldered(function () { return lists.fillFolder(f.id, on.filter(function (n) { return f.lists.indexOf(n) < 0; }), f.lists.filter(function (n) { return on.indexOf(n) < 0; })); }, "", function () {}); } });
      }
      function moveTo(name) {
        var x = lists.folderOf(name), was = x ? x.id : "", to = was, g = el("div", "ll-ticks"), nf = field("Or a new group", { max: 40, hint: "Name" }), rows1 = []; g.setAttribute("role", "radiogroup"); g.setAttribute("aria-label", "Group");
        function mark() { rows1.forEach(function (r) { flip(r[1], !nf.box.value.trim() && r[0] === to); }); }
        [{ id: "", name: "No group" }].concat(lists.folders()).forEach(function (f) { var b = tickRow("radio", f.name); b.addEventListener("click", function () { to = f.id; nf.box.value = ""; mark(); }); rows1.push([f.id, b]); g.append(b); }); nf.box.addEventListener("input", mark); mark();
        card1("Move \u201C" + name + "\u201D", "", { go: "Move", fields: [g, nf], run: function () {
          var n = nf.box.value.trim(), t = lists.folder(to); if (!n && to === was) return Promise.resolve();
          return foldered(function () { return n ? lists.makeFolder(n, [name]) : lists.place(name, to); }, n, function (r) { if (r) to = r.made; if (to) unfolded[to] = 1; toast(to ? "Moved to \u201C" + (n || t.name) + "\u201D" : "No longer in a group"); });
        } });
      }
      function before1(of, is, name, on, end) { // what the Station plays before each video of it. With "end" the form isn't put into this tab: the Station's tab has a place for it
        var now1 = lists.bumpSet(of, is), f = of === "list" && lists.folderOf(is), up1 = f ? lists.bumpSet("group", f.id) : null, to = now1, g = el("div", "ll-ticks"), rows1 = []; g.setAttribute("role", "radiogroup"); g.setAttribute("aria-label", "List"); if (up1 === is) up1 = null;
        (up1 ? [[null, "Same as the group", "one from " + up1], ["", "Nothing"]] : [[null, "Nothing"]]).concat(lists.names().filter(function (n) { return of !== "list" || n !== is; }).map(function (n) { return [n, n]; })).forEach(function (x) { var b = tickRow("radio", x[1], x[2]); b.addEventListener("click", function () { to = x[0]; rows1.forEach(function (r) { flip(r[1], r[0] === to); }); }); rows1.push([x[0], b]); flip(b, x[0] === (up1 || now1 !== "" ? now1 : null)); g.append(b); });
        return (end ? form1 : card1)("Before each video from \u201C" + name + "\u201D, play one from:", "The Station does this, for example for the short clips between two episodes.", { go: "Save", fields: [g], run: function () { if (to === now1) return Promise.resolve(); return change(function () { return lists.setBump(of, is, to); }, function (r) {
          dirty = true; if (r) return r.lost ? "This database can\u2019t save this setting. Your lists are still there." : r.newer ? NOTDONE.newer : "That list was deleted or renamed."; var b = to === null ? up1 : to; toast(b ? "Before each video from \u201C" + name + "\u201D: one from \u201C" + b + "\u201D" : "Nothing plays before the videos from \u201C" + name + "\u201D any more");
        }); } }, on, end);
      }
      function beforeRow(of, is, name) { var b = of === "list" ? lists.bumpOf(is) : lists.bumpSet("group", is); return row("Before each video\u2026", function () { shut(); before1(of, is, name); }, { small: b ? "One from \u201C" + b + "\u201D" : "Nothing" }); }
      function folderMenu(f) { return function (line, head) {
        head(f.name); add(pop, row("Choose its lists\u2026", function () { shut(); chooseLists(f); }), row("New list in here\u2026", function () { shut(); newList(f); }), f.lists.length ? beforeRow("group", f.id, f.name) : null); line();
        add(pop, row("Rename\u2026", function () { shut(); var n = field("Name", { max: 40, is: f.name }); card1("Rename this group", "", { go: "Rename", fields: [n], run: function () { var t = n.box.value.trim(); return t ? foldered(function () { return lists.nameFolder(f.id, t); }, t, function () {}) : Promise.resolve(AGAIN); } }); }),
          row("Delete the group\u2026", function () { shut(); card1("Delete the group \u201C" + f.name + "\u201D?", f.lists.length ? "Deleting the group won\u2019t delete its " + (f.lists.length === 1 ? "list. It\u2019ll" : count(f.lists.length, "list") + ". They\u2019ll") + " be outside any group." : "There is no list in it.", { go: "Delete the group", danger: 1, run: function () { return foldered(function () { return lists.dropFolder(f.id); }, "", function () {}); } }); }, { danger: 1 }));
      }; }
      function folderRow(f) {
        var on = !!unfolded[f.id], n = f.lists.reduce(function (s, x) { return s + lists.live(x).length; }, 0), m = button("ll-btn", "", function () { menu(folderMenu(f), m); }, "Choose its lists, rename or delete " + f.name), b = button("ll-name", "", function () { unfolded[f.id] = !on; body1(); var h = one(".ll-folder[data-is=\"" + CSS.escape(f.id) + "\"] .ll-name", part); if (h) h.focus({ preventScroll: true }); }), tile = el("span", "ll-stack ll-gstack"), r, g, go1 = null; // a stack of three pictures from its lists
        f.lists.reduce(function (o, x) { return o.concat(lists.items(x).filter(function (y) { return ground.preview(y); }).slice(0, 2)); }, []).slice(0, 3).forEach(function (y) { tile.append(picture({ type: y.type, id: y.id, title: y.id })); }); if (!tile.firstChild) tile.append(el("span", "ll-art")); while (tile.children.length < 3) tile.append(tile.lastChild.cloneNode(true)); m.append(ic("more")); m.setAttribute("aria-haspopup", "menu"); b.setAttribute("aria-expanded", on); b.title = f.name; // the row has one line for the name: all of it shows when pointed at
        if (lists.allowed() && n) { go1 = add(button("ll-btn" + (on ? "" : " ll-rowadd"), "", function () { menu(function (line, head) { addPage(f.name, f.lists.map(lists.live).filter(function (l) { return l.length; }), line, head); }, go1); }, "Add videos from " + f.name), ic("plus")); go1.setAttribute("aria-haspopup", "menu"); } // closed, it is there as on a list; opened, it stays beside the dots
        r = add(el("div", "ll-saved ll-folder" + (on ? " ll-on" : go1 ? " ll-adds" : "")), tile, add(b, el("strong", "", f.name), el("small", "", count(f.lists.length, "list") + " \u00B7 " + videos(n))), on ? add(el("span", "ll-pair"), go1, m) : go1); r.dataset.is = f.id; part.append(r); if (!on) return;
        g = el("div", "ll-infold"); f.lists.forEach(function (x) { g.append(listRow(x)); }); if (!f.lists.length) add(g, el("p", "ll-hint", "Nothing in it yet."), button("ll-pill", "Choose its lists\u2026", function () { chooseLists(f); })); part.append(g);
      }
      function line2(t, all) { // the grey line of a list. A connected one has the cloud, a dimmed one where this browser has the add-on and may not check the folder
        var s = el("small", "", all.length ? "" : t); if (!all.length) return s; var c = ic("cloud"), off1 = all.some(function (f) { return f.off; }); s.className = "ll-linked" + (off1 ? " ll-unlinked" : ""); c.setAttribute("role", "img"); c.setAttribute("aria-label", (all[0].site || SITE) + " folder"); s.append(c); t.split(" \u00B7 ").forEach(function (x, i, a) { add(s, el("span", /^(\d|not connected)/.test(x) ? "ll-one" : "", x + (i < a.length - 1 ? " \u00B7" : "")), " "); }); return s; // it breaks between these, not inside
      }
      function listRow(n, where2) {
        var all = lists.items(n), live1 = lists.live(n), a = el("span", "ll-stack"), r, l = length(live1, true), b = button("ll-name", "", function () { openL = n; words = ""; draw(); box.scrollTop = 0; }), go1 = null;
        all.filter(function (m) { return ground.preview(m); }).slice(0, 1).forEach(function (m) { a.append(picture({ type: m.type, id: m.id, title: m.id })); }); if (!a.firstChild) a.append(el("span", "ll-art"));
        var from2 = lists.sources(n); b.title = n; add(b, el("strong", "", n), line2((where2 ? "In " + where2 + " \u00B7 " : "") + sum2(all, live1, l) + (from2.some(function (f) { return f.off; }) ? " \u00B7 not connected here" : ""), from2)); if (lists.allowed() && live1.length) { go1 = add(button("ll-btn ll-rowadd", "", function () { menu(function (line, head) { addPage(n, [live1], line, head); }, go1); }, "Add videos from " + n), ic("plus")); go1.setAttribute("aria-haspopup", "menu"); } r = add(el("div", "ll-saved"), a, b, go1); if (go1) r.classList.add("ll-adds"); return r;
      }
      /* ----- CyTube's own playlists, kept in a person's account. CyTube sends them when somebody comes in and after every change, so nothing here asks for them.
         Its server (src/channel/playlist.js) writes over a playlist of the same name without a word, and says nothing at all to somebody who may not add one ----- */
      var asked1 = null, waitT;
      function theirs() { return CLIENT.rank >= 1 && canSee("#showplaylistmanager"); }
      function all1() { return ($("#userpl_list").data("entries") || []).slice().sort(function (a, b) { return a.name.localeCompare(b.name); }); }
      function tellThem(ev, name, done) { asked1 = done; clearTimeout(waitT); waitT = setTimeout(function () { if (asked1) toast("CyTube didn\u2019t answer."); asked1 = null; }, 10000); socket.emit(ev, { name: name }); } // what it answers with is the new list of them, or an error, which it shows itself
      after("listPlaylists", function () { if (asked1) toast(asked1); asked1 = null; own1(); }); after("errorMsg", function () { asked1 = null; });
      function own1() { if (pressed1()) { waits.own = true; return; } var o = one(".ll-own", box); if (o) o.replaceWith(ownPart(openC)); else if (onTab("lists")) draw(); }
      function saveOwn() {
        var f = field("Name", { max: 80, hint: "Halloween" }); if (!id("queue").children.length) return toast("There is nothing in the queue to save.");
        card1("Save the current queue as a CyTube playlist", "It is kept in your CyTube account. Only you see it, in every channel.", { go: "Save", fields: [f], run: function () {
          var n = f.box.value.replace(/[\ud800-\udfff]/g, "").trim(); if (!n) return Promise.resolve(AGAIN); if (all1().some(function (x) { return same(x.name.trim(), n); })) return Promise.resolve("You already have one called \u201C" + n + "\u201D. Choose another name, or delete that one first."); // CyTube can't store pictures in a name
          tellThem("clonePlaylist", n, "Saved \u201C" + n + "\u201D"); dirty = true;
        } });
      }
      function ownPart(alone) {
        var s = el("section", "ll-own"), all = all1(), may1 = can("playlistaddlist"); if (!alone) s.append(el("h3", "", "CyTube playlists"));
        s.append(el("p", "ll-ownnote", "Kept in your CyTube account. Only you see them." + (may1 || !all.length ? "" : " You can\u2019t add whole playlists in this channel right now.")));
        all.forEach(function (x) {
          var b = button("ll-pill", may1 ? "Add\u2026" : "Delete\u2026", function () { if (may1) menu(function (line, head) {
            function put2(t, pos) { return row(t, function () { shut(); socket.emit("queuePlaylist", { name: x.name, pos: pos, temp: once() }); toast("Adding \u201C" + x.name + "\u201D"); }); }
            head(x.name); if (can("playlistnext")) pop.append(put2("Play next", "next")); pop.append(put2("Add to end", "end")); line(); pop.append(row("Delete\u2026", function () { shut(); drop1(); }, { danger: 1 }));
          }, b); else drop1(); }, (may1 ? "Add or delete " : "Delete ") + x.name); if (may1) b.setAttribute("aria-haspopup", "menu");
          function drop1() { card1("Delete \u201C" + x.name + "\u201D?", "This CyTube playlist of " + videos(x.count) + " goes for good.", { go: "Delete", danger: 1, run: function () { tellThem("deletePlaylist", x.name, "Deleted \u201C" + x.name + "\u201D"); dirty = true; } }); }
          s.append(add(el("div", "ll-saved ll-ownrow"), add(el("div", "ll-name"), el("strong", "", x.name), el("small", "", videos(x.count) + (x.duration ? " \u00B7 " + long(x.duration) : ""))), b));
        });
        if (!all.length) s.append(el("p", "ll-hint", "You have none yet.")); return add(s, add(el("div", "ll-where ll-pad"), button("ll-pill", "Save the current queue here\u2026", saveOwn)));
      }
      var stay = el("div", "ll-stay"); stay.hidden = true;
      // the place for the box of a script. Nothing of this page is ever put into it. Its colours are given in the style sheet: --addon-...
      var spot1 = Array.from(crypto.getRandomValues(new Uint8Array(16)), function (x) { return ("0" + x.toString(16)).slice(-2); }).join(""), addon = el("div", "ll-addon"); addon.id = "ll-addon-" + spot1;
      function room1(on) { stay.classList.toggle("ll-adding", !!on); }
      if (window.ResizeObserver) new ResizeObserver(function () { var c = addon.firstElementChild; if (c) room1(adding1 && c.offsetHeight > 160); }).observe(addon);
      // nothing here is built anew by itself while something in this tab is pressed. What came meanwhile is done once, after it
      var waits = bare(), pressed1 = pressing([box, stay, topL], function () { var w = waits; waits = bare(); if (w.own) own1(); if (w.all) draw(); else if (w.rows) body1(); });
      /* The tools of the lists stand on a line that is there already: search, + and the dots. In the two cards that is the line of the three words (theme.css puts them there), in Tabs the line with the first heading.
         They are made once and stay on the page while the lists are drawn anew, so the menu of one stays open and the cursor stays in the search field */
      var seek = false, hint2 = "Search your lists", barH = el("p", "ll-sep"), plusB = add(button("ll-btn", "", function () { menu(newMenu, plusB); }, "New list, group or " + SITE + " folder"), ic("plus")), dotsB = add(button("ll-btn", "", function () { menu(restMenu, dotsB); }, "More for your lists"), ic("more")),
        seekB = add(button("ll-btn", "", function () { seek1(!seek); }, hint2), ic("find")), bar = el("div", "ll-lbar"), seekF = finder(hint2), seekI = one("input", seekF);
      [plusB, dotsB].forEach(function (b) { b.setAttribute("aria-haspopup", "menu"); }); add(bar, barH, add(el("div", "ll-tools"), seekB, plusB, dotsB), seekF); seek2(false);
      function seek2(on) { seek = on; seekF.hidden = !on; seekB.setAttribute("aria-expanded", on); bar.classList.toggle("ll-seek", on); }
      function seek1(on) { seek2(on); if (on) return seekI.focus(); if (words) { words = ""; draw(); } }
      function barFor(on) { if (on) { if (seekI.value !== words) { seekI.value = words; seekI.nextSibling.hidden = !words; } if (words && !seek) seek2(true); if (bar.parentNode !== stay) stay.append(bar); } stay.hidden = !on; }
      function newMenu() { add(pop, row("List", function () { shut(); newList(null); }, { lead: ic("lists"), small: "Empty, or from pasted links" }), row("Group", function () { shut(); newFolder(); }, { lead: ic("folder"), small: "Keeps lists together" }), row(SITE + " folder", function () { shut(); newOnline(); }, { lead: ic("cloud"), small: "Its videos become a list" })); }
      function restMenu(line) {
        if (theirs()) { pop.append(row("CyTube playlists", toOwn, { lead: ic("lists"), end: String(all1().length || "") })); if (all1().length) pop.append(row("Show my CyTube playlists below the lists", function () { ownOn = !ownOn; store("ownrow", ownOn); sync(); ownAgain(); }, { role: "menuitemcheckbox", on: function () { return ownOn; }, sw: 1 })); line(); } allPage(line);
      }
      // the same page from a row below the lists, for people who have such playlists. The switch is remembered in this browser, for every channel, as the playlists are the same in all of them
      var ownOn = load("ownrow", true) !== false; function toOwn() { shut(); openC = true; openL = ""; draw(); box.scrollTop = 0; }
      function ownRow() { var n = theirs() && ownOn ? all1().length : 0, b; if (!n) return null; b = add(button("ll-name", "", toOwn), el("strong", "", "CyTube playlists")); b.setAttribute("aria-label", "CyTube playlists, " + n1(n)); return add(el("div", "ll-cyrow"), add(el("span", "ll-cytile"), ic("lists")), b, el("em", "", n1(n))); }
      function ownAgain() { if (!part || openL || openC || words.trim()) return; if (pressed1()) { waits.rows = true; return; } var was = one(".ll-cyrow", part), now1 = ownRow(); if (!was === !now1) return; if (was) was.remove(); else part.append(now1); } // only this row comes or goes
      ["rank", "setPermissions"].forEach(function (k) { after(k, function () { ownAgain(); }); }); // somebody's rights have changed while the page is open
      var heads2 = []; function onHead() { if (stacked) return; var at = heads2[0] && heads2[0][0], edge = box.getBoundingClientRect().top; heads2.forEach(function (x) { if (x[1] && x[1].getBoundingClientRect().bottom <= edge + 1) at = x[0]; }); barH.textContent = at || ""; } // in Tabs the first heading stands beside the tools and says which part one is in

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
        if (j.done && j.had) t.push(n1(j.had) + (j.had === 1 ? " was" : " were") + " there already."); if (j.more) t.push("That is the most Play next adds at once.");
        if (j.lost.length) t.push(n1(j.lost.length) + " couldn\u2019t be added" + (j.lost.length > 1 ? ", the first because: " : ": ") + j.lost[0][1].replace(/\.$/, "") + "."); toast(t.filter(Boolean).join(" "));
      }

      /* what the tab shows */
      /* What the names of a list have in common at the start or the end is dimmed, and gives way first, so that the part that differs is what can be read. It goes by what more than half of them share.
         A smaller family in the same list, of two or more names, has its own. Nothing is cut inside a word or a number, a number in which names that start alike differ (a season) stays bright, and if two names would look the same, both stay whole */
      function shared1(names) {
        var half = Math.floor(names.length / 2) + 1, out = Object.create(null), looks = Object.create(null), sides = [false, true].map(function (back) {
          var n1 = Object.create(null), cut = names.map(function (n) { var w = n.match(/[\p{L}\p{N}]+|[^\p{L}\p{N}]+/gu) || [], s = ""; if (back) w.reverse(); return w.slice(0, -1).map(function (x) { s = back ? x + s : s + x; n1[s] = (n1[s] || 0) + 1; return [s, x]; }); });
          return cut.map(function (c) { var best = "", big = false, first = c.length ? n1[c[0][0]] : 0; c.some(function (x) { var k = n1[x[0]]; if (k < (back ? 3 : 2) && k < half || !back && k < first && /\p{N}/u.test(x[1]) || big && k < half) return true; best = x[0]; big = k >= half; }); return best.length > (big || back ? 3 : 14) ? [best, big] : ["", false]; });
        });
        names.forEach(function (n, i) {
          var a = sides[0][i], z = sides[1][i], big = a[1], k; a = a[0]; z = a || z[1] ? z[0] : ""; if (names.length < 2 || !n.slice(a.length, Math.max(a.length, n.length - z.length)).trim()) a = z = ""; if (z && /[[({]$/.test(n.slice(a.length, n.length - z.length))) z = n.slice(-z.length - 1);
          k = (a && !big ? a.slice(0, 10) : "") + "|" + n.slice(a.length, n.length - z.length).trim(); out[n] = [a, z]; (looks[k] = looks[k] || []).push(n);
        });
        for (var k in looks) if (looks[k].length > 1) looks[k].forEach(function (n) { out[n] = ["", ""]; }); return out;
      }
      var alike = { key: null, of: {} };
      function alike1() { var names = [], had = Object.create(null), key; lists.items(openL).forEach(function (m) { var n = lists.title(m); if (n && !had[n]) { had[n] = 1; names.push(n); } }); key = names.join("\n"); if (alike.key !== key) alike = { key: key, of: shared1(names) }; }
      function nameIn(t, name, plain) { // its text is always the whole name
        var x = !plain && alike.of[name], a = x ? x[0].replace(/\s+$/, "") : "", z = x ? x[1] : ""; t.textContent = ""; t.classList.toggle("ll-parts", !!(a || z)); if (!a && !z) { t.textContent = name; return; }
        add(t, a ? add(el("i", "ll-na"), el("bdi", "", a)) : null, el("span", "", name.slice(a.length, name.length - z.length)), z ? el("i", "ll-nz", z) : null);
      }
      function entry(m, from, at1) { // at1: its place in the list, while videos are being ticked for removal
        var r = el("div", "ll-item"), t = el("strong"), p = el("p"), art = el("span", "ll-art"), known = "", gone1 = lists.lost(from || openL, m.key); if (gone1) r.classList.add("ll-missing");
        function open1(is) { t.classList.toggle("ll-open1", is); t.setAttribute("aria-expanded", is); nameIn(t, name1(m), is || !!from); } // a press on the name shows all of it, another one shortens it again
        t.tabIndex = 0; t.setAttribute("role", "button"); t.addEventListener("click", function () { open1(!t.classList.contains("ll-open1")); }); t.addEventListener("keydown", function (e) { if (e.key !== "Enter" && e.key !== " ") return; e.preventDefault(); if (!e.repeat) t.click(); });
        function fill() { // again when a title comes in, or when it goes into the list
          var now1 = lists.title(m); if (!m.key) { t.textContent = t.title = name1(m); p.textContent = "CyTube can\u2019t play this link"; return; }
          if (!t.textContent || now1 !== known) { known = now1; t.title = name1(m); open1(false); if (art.parentNode) { var a = picture({ type: m.type, id: m.id, title: known || m.id }); art.replaceWith(a); art = a; } }
          p.textContent = [lists.secs(m) ? long(lists.secs(m)) : "", from, has(here, m.key) ? "In Up Next" : "", gone1 ? MISS : ""].filter(Boolean).join(" \u00B7 "); r.classList.toggle("ll-only1", !p.textContent);
        }
        add(r, art, add(el("div"), t, p)); fill(); rows.push(fill);
        if (at1 != null) { // to be ticked
          var t1 = button("ll-tick", "", function () { if (picks1.on[at1]) delete picks1.on[at1]; else picks1.on[at1] = 1; flip(t1, !!picks1.on[at1]); one(".ll-cut", box).replaceWith(cutBar(openL)); }, "Remove " + name1(m)); t1.setAttribute("role", "checkbox"); flip(t1, !!picks1.on[at1]); t1.append(el("i", "ll-box")); r.append(t1); return r;
        }
        if (m.key && lists.allowed()) { var g = el("span", "ll-pair"); [[true, "first", "Play next"], [false, "plus", "Add to end"]].forEach(function (x) { if (lists.allowed(x[0])) g.append(add(button("ll-btn", "", function () { put1(from || openL, [m], x[0]); }, x[2] + ": " + name1(m)), ic(x[1]))); }); r.append(g); }
        return r;
      }
      var here = {};
      function finder(hint1) {
        var f = el("form", "ll-add"), i = el("input"), x = button("ll-wipe", "", function () { i.value = words = ""; body1(); i.focus(); }, "Clear"), t; i.type = "text"; i.placeholder = hint1; i.setAttribute("aria-label", hint1); i.autocomplete = "off"; i.spellcheck = false; i.value = words; x.append(ic("close")); x.hidden = !words;
        i.addEventListener("input", function () { words = i.value; x.hidden = !words; clearTimeout(t); t = setTimeout(body1, 120); }); f.addEventListener("submit", function (e) { e.preventDefault(); });
        i.addEventListener("keydown", function (e) { if (e.key !== "Escape") return; if (words) { e.preventDefault(); e.stopPropagation(); x.click(); } else if (f === seekF) { e.preventDefault(); e.stopPropagation(); seek1(false); seekB.focus(); } }); return add(f, ic("find"), i, x);
      }
      function fits(t) { var w = low(words).split(/\s+/).filter(Boolean); t = low(t); return w.every(function (x) { return t.indexOf(x) >= 0; }); }
      var part = null;
      function body1() { // the rows under the search field
        if (!part) return; if (pressed1()) { waits.rows = true; return; } part.textContent = ""; rows = []; further = null; here = lists.queued(); var w = words.trim();
        if (openL) {
          alike1(); var all = lists.items(openL).map(function (m, i) { return [m, i]; }).filter(function (x) { return !w || fits(name1(x[0])); }); if (!all.length) return void part.append(el("p", "ll-hint", w ? "Nothing in this list for \u201C" + w + "\u201D." : "This list is empty."));
          further = grow(part, all, function (x) { return entry(x[0], "", picks1 ? x[1] : null); }); return;
        }
        heads2 = []; var groups1 = lists.folders().length, loose = lists.names().filter(function (n) { return w ? fits(n) : !lists.folderOf(n); }), h1; if (!w && groups1) { if (stacked) part.append(el("p", "ll-sep", "Groups")); heads2.push(["Groups"]); lists.folders().forEach(folderRow); }
        if (!w && loose.length) { if (groups1) part.append(h1 = el("p", "ll-sep", "Lists")); heads2.push(["Lists", h1]); } onHead();
        loose.forEach(function (n) { var f = w && lists.folderOf(n); part.append(listRow(n, f ? f.name : "")); });
        if (w) { // and the videos in all of them
          var hits = [], got = {}; lists.names().forEach(function (n) { lists.items(n).forEach(function (m) { if (m.key && !got[m.key] && lists.title(m) && fits(lists.title(m))) { got[m.key] = 1; hits.push([m, n]); } }); });
          if (hits.length) further = grow(part, hits, function (x) { return entry(x[0], x[1]); }); else if (!part.firstChild) part.append(el("p", "ll-hint", "Nothing in your lists for \u201C" + w + "\u201D."));
        } else if (!part.firstChild) part.append(el("p", "ll-hint", "No lists yet. Select + to make one, or save the current queue as your first list."));
        if (!w) add(part, ownRow());
      }
      function connectForm() {
        var a = field("Address", { hide: true, hint: "https://script.google.com/macros/\u2026" }), d = field("Database id", { hide: true }), k = field("Key, if it has one", { hide: true }), f = el("form", "ll-join"), say = el("p", "ll-bad"), go = el("button", "ll-pill ll-main", "Connect"); go.type = "submit"; say.setAttribute("role", "alert");
        add(f, el("strong", "", "Connect your lists"), el("p", "", "Paste the address of your saved-playlists database, once. It stays in this browser and is used for nothing but reaching that database. Nobody else in the room sees it."), a, d, k, say, go); if (lists.is().other) add(f, el("p", "", "This browser has saved lists connected in another channel. They may not be this room\u2019s."), button("ll-pill", "Use them here", function () { say.textContent = lists.adopt(); }));
        f.addEventListener("submit", function (e) { e.preventDefault(); say.textContent = lists.connect(a.box.value, d.box.value, k.box.value); });
        f.sync1 = function () { var s = lists.is(); go.disabled = s.busy === "read"; go.textContent = go.disabled ? "Connecting\u2026" : "Connect"; if (s.bad) say.textContent = s.bad; }; f.sync1(); return f;
      }
      function draw() { // the field "Search in this list" is made anew with the rest: whoever is typing in it goes on where they were
        var i = document.activeElement, on = i && i.closest && i.closest(".ll-add") && box.contains(i), at = on && [i.selectionStart, i.selectionEnd]; draw1(); if (!on || i.isConnected) return;
        i = one(".ll-add input", box); if (i) { i.focus({ preventScroll: true }); i.setSelectionRange(at[0], at[1]); }
      }
      function draw1() {
        if (!seen("lists")) { dirty = true; return; } if (said1) { dirty = true; return; } if (pressed1()) { waits.all = true; return; } waits.all = false; // never under somebody's hands
        var s = lists.is(), old = one(".ll-join", box), now1 = !s.ready && (!s.connected || s.trying) ? "join" : !s.ready ? s.bad ? "bad" : "wait" : openL; dirty = false; if (openC && !theirs()) openC = false; if (openC) now1 = "/own"; heading();
        if (now1 === "join" && old && !!one(".ll-own", box) === theirs()) return old.sync1();
        var y = now1 === last1 ? box.scrollTop : 0; last1 = now1; box.textContent = ""; part = null; rows = []; further = null;
        if (openC || !s.ready || openL) barFor(false); moreL.hidden = openC; if (openC) return void add(box, stacked ? null : topL, ownPart(true));
        if (now1 === "join") return void add(box, old || connectForm(), theirs() ? ownPart(false) : null);
        if (!s.ready) return void add(box, el("p", "ll-hint", s.bad || "Getting your lists\u2026"), theirs() ? add(el("div", "ll-where ll-pad"), button("ll-pill", "CyTube playlists", function () { openC = true; openL = ""; draw(); box.scrollTop = 0; })) : null, s.bad ? add(el("div", "ll-where ll-pad"), button("ll-pill ll-main", "Try again", function () { lists.pull().catch(function () {}); }), button("ll-pill", "Disconnect\u2026", leave)) : null);
        if (openL && lists.names().indexOf(openL) < 0) { openL = ""; heading(); } if (!openL) barFor(true); if (!openL || picks1 && (picks1.of !== openL || picks1.sig !== lists.sig(openL))) picks1 = null; // changed by somebody meanwhile: the ticks would sit on other videos
        var name = openL, all = name ? lists.items(name) : []; whites = 0;
        if (name && !stacked) box.append(topL);
        if (s.bad) box.append(el("p", "ll-hint", "These are from earlier. " + s.bad));
        if (!name && s.ours === "newer") box.append(el("p", "ll-hint", "These groups were made by a newer version of the theme. Reload the page to see them."));
        if (!name) strays().forEach(function (x) { box.append(x); });
        if (name && !all.length) { rows = []; if (lists.sources(name).length) add(box, srcPart(name)[0]); box.append(emptyPart(name)); box.scrollTop = y; return; }
        if (picks1) add(box, cutBar(name), finder("Search in this list")); else if (name) { if (!lists.allowed()) box.append(el("p", "ll-hint", "You can look, but only people allowed to add videos can use these here.")); srcPart(name).forEach(function (x) { box.append(x); }); add(box, add(el("div", "ll-one1"), lists.allowed() ? adding(name) : null, finder("Search in this list"))); }
        part = el("div", "ll-part"); box.append(part); body1(); box.scrollTop = y;
      }
      var whites = 0; function white() { return whites++ ? "" : " ll-main"; } // one button in sight is white: the one that matters most, which is the first to ask
      function emptyPart(name) { // what somebody can do with a list that has nothing in it yet
        var d = add(el("div", "ll-empty"), el("p", "", "This list is empty.")), was = lists.sig(name) /* the list as it is shown here. While a button is held this stays in sight, whatever somebody else puts in */, s1; if (!lists.allowed()) return d;
        s1 = button("ll-pill", "Save the current queue here\u2026", function () { saveHere(name, was); }); function fill() { s1.hidden = !id("queue").children.length; } fill(); rows.push(fill);
        return add(d, button("ll-pill" + white(), "Add video links\u2026", function () { addLinks(name); }), button("ll-pill", say2("btn"), function () { hookUp(name); }), s1);
      }
      function saveHere(name, was) {
        var q = mine1(); if (!q.urls.length) return toast("There is nothing in the queue to save.");
        card1("Save the current queue in \u201C" + name + "\u201D", videos(q.urls.length) + "." + left(q.no), { go: "Save", run: function () { return put(name, was); } });
      }
      function adding(name) { // one button for all the ways, which are the same as behind the + of a list
        var b = add(button("ll-pill ll-add1" + white(), "", function () { menu(function (line, head) { addPage(name, [lists.live(name)], line, head); }, b); }), el("span", "", "Add videos"), ic("fwd")); b.setAttribute("aria-haspopup", "menu"); b.disabled = !lists.live(name).length; return b;
      }
      function random1(parts, n) { // n videos: each time a list first, every one with the same chance, then a video in it. None that is in Up Next, on its way there, or picked already
        var no = lists.coming(), out = [], left = parts; function free(m) { return m.key && !has(no, m.key); }
        while (out.length < n) { left = left.map(function (l) { return l.filter(free); }).filter(function (l) { return l.length; }); if (!left.length) break; var l1 = left[Math.floor(Math.random() * left.length)], m1 = l1[Math.floor(Math.random() * l1.length)]; no[m1.key] = 1; out.push(m1); }
        return out;
      }
      function addPage(name, parts, line, head) { // everything a list or a group can do from the front. parts: the videos of each list
        var all = [].concat.apply([], parts), met = Object.create(null), next1 = lists.allowed(true), cutoff = all.filter(function (m) { if (!m.key || met[m.key]) return false; return met[m.key] = true; }).length > lists.most, some2 = Math.min(50, Math.max(1, Math.round(load("some", 3)) || 3));
        function way(t, small, get, step1) { // a row: what, and at its right where to
          var s = el("span", "", t), g = el("span", "ll-pair"), r = el("div", "ll-way" + (step1 ? " ll-many" : "")); if (small) s.append(el("small", "", small)); r.setAttribute("role", "group"); r.setAttribute("aria-label", t);
          [[true, "first", "Play next"], [false, "plus", "Add to end"]].forEach(function (x) { if (x[0] && !next1) return; var b = add(button("ll-btn", "", function () { shut(); var a = get(); if (a.length) put1(name, a, x[0]); else toast(all.some(function (m) { return m.key; }) ? "All of them are in Up Next already." : "Nothing was added."); }, x[2] + ": " + t), ic(x[1])); b.setAttribute("role", "menuitem"); g.append(b); }); return add(r, s, step1 ? add(el("span", "ll-ends"), step1, g) : g);
        }
        function stepper() { // how many. It stays open while one counts, and this browser remembers it
          var g = el("span", "ll-step"), n = el("b", "", some2), bs = [[-1, "One fewer", "\u2212"], [1, "One more", "+"]].map(function (x) { var b = button("", x[2], function () { var to = some2 + x[0]; if (to < 1 || to > 50) return; some2 = to; store("some", to); n.textContent = to; ends(); }, x[1]); b.setAttribute("role", "menuitem"); return b; });
          function ends() { bs[0].setAttribute("aria-disabled", some2 <= 1); bs[1].setAttribute("aria-disabled", some2 >= 50); } ends(); n.setAttribute("aria-live", "polite"); return add(g, bs[0], n, bs[1]);
        }
        function whole() { add(pop, way("All " + n1(all.length), next1 && cutoff ? "Play next adds the first " + lists.most : "", function () { return all; }), way("All " + n1(all.length) + ", shuffled", next1 && cutoff ? "Play next adds " + lists.most + " at random" : "", function () { return mix1(all); })); }
        function few() { add(pop, way("1 random", parts.length > 1 ? "Each list has the same chance" : "", function () { return random1(parts, 1); }), way("Random videos", "", function () { return random1(parts, some2); }, stepper())); }
        head(name); if (cutoff) { few(); line(); whole(); } else { whole(); line(); few(); }
      }
      function copyLink() {
        var t = lists.invite(); if (!t) return; function done() { toast("Invite link copied. Send it only to people who may see your lists, and not in this chat."); }
        function old() { var a = el("textarea"), ok = false; a.value = t; a.style.cssText = "position:fixed;opacity:0;pointer-events:none"; body.append(a); a.select(); try { ok = document.execCommand("copy"); } catch (e) { /* no */ } a.remove(); if (ok) done(); else toast("The browser didn\u2019t let this page copy. Try once more."); }
        try { navigator.clipboard.writeText(t).then(done, old); } catch (e) { old(); }
      }
      function invited(t) { // somebody opened an invite link: nothing is connected before they say so
        var v = lists.invited(t), who = v && v.from ? v.from : "", a; if (!v) return; if (v.same) return toast("You are connected to these lists already.");
        open(true); show("lists"); box.textContent = ""; last1 = ""; a = field("Address", { hide: true, is: "from the link" }); a.box.readOnly = true;
        card1((v.other ? "Switch to " : "Connect to ") + (who ? "the lists " + who + " shared?" : "the shared lists?"), v.other ? "This browser is connected to other lists. These would take their place here. Nothing is deleted, but to go back you need the old address or an invite link to it." : "The address came with the link you opened. It stays in this browser and is used for nothing but reaching that database.",
          { go: v.other ? "Switch" : "Connect", no: v.other ? "Keep mine" : "Not now", wary: v.other, fields: v.other ? [] : [a], left: function () { lists.answer(false); }, run: function () { return lists.answer(true).then(function (e) { if (e) return e; openL = ""; words = ""; toast("Connected to " + (who ? who + "\u2019s lists." : "the lists.")); }); } }); dirty = true;
      }
      window.addEventListener("hashchange", function () { var t = linked(); if (t) invited(t); }); // the link opened in a tab that is in the room already
      function allPage(line) { pop.append(row("Reload the lists", function () { shut(); lists.pull().catch(function () {}); })); line(); pop.append(row("Copy invite link", function () { shut(); copyLink(); }, { small: "Connects a friend to these lists. Anyone with this link can read them, and change them if the database has no key." })); line(); pop.append(row("Disconnect\u2026", function () { shut(); leave(); })); }
      function listPage(line) {
        var name = openL; add(pop, row("Add links\u2026", function () { shut(); addLinks(name); }), row("Remove videos\u2026", function () { shut(); picks1 = { of: name, sig: lists.sig(name), on: {} }; draw(); }, { off: !lists.items(name).length }), row("Move to a group\u2026", function () { shut(); moveTo(name); }), beforeRow("list", name, name), row(say2("btn"), function () { shut(); hookUp(name); })); line();
        add(pop, row("Rename\u2026", function () { shut(); rename(); }), row("Replace with the current queue\u2026", function () { shut(); var was = lists.sig(name), q = mine1(); if (!q.urls.length) return toast("There is nothing in the queue to save."); card1("Replace \u201C" + name + "\u201D?", "It has " + videos(lists.items(name).length) + ". They go, and the " + n1(q.urls.length) + " in the current queue take their place." + left(q.no), { go: "Replace", danger: 1, run: function () { return put(name, was); } }); }));
        var src1 = lists.sources(name); if (src1.length) line(); src1.forEach(function (f) { pop.append(row(say2("menu.off", { site: src1.length > 1 ? "\u201C" + f.name + "\u201D" : f.site }), function () { shut(); parting(f, srcAt[f.id]); }, lists.script() && f.mine ? { small: say2("menu.daily") } : null)); });
        line(); pop.append(row("Delete\u2026", function () { shut(); removing(name); }, { danger: 1 }));
      }
      box.addEventListener("scroll", function () { if (further) further(box); onHead(); if (from && box.contains(from)) shut(); }, { passive: true });
      function marks() { if (!onTab("lists") || !rows.length) return; here = lists.queued(); rows.forEach(function (f) { f(); }); }
      function linked1() { body.classList.toggle("ll-haslists", lists.is().connected); inSight(); }
      var soon; linked1(); lists.on(function (what) { linked1();
        if (what === "plain") return toast(NOFOLDERS); if (what === "job") return strip(); if (what === "reads" && reading1()) { what = lists.reading(); if (what && one(".ll-reads", box)) readNow(one(".ll-reads", box), what); return; } if (what && what.lost) return result(what);
        if (what === "doc" && lists.is().ready && onTab("lists")) lists.library(); if (what === "busy") return;
        clearTimeout(soon); soon = setTimeout(draw, what === "titles" ? 50 : 0);
      });
      // while videos go in, one line says so on every tab, with a way to stop
      var feedT = el("span"), feedB = el("i"), feedX = button("ll-pill", "Stop", function () { lists.cancel(); }); add(feed, feedB, feedT, feedX); feed.setAttribute("role", "status");
      function strip() { var p = lists.progress(); feed.hidden = !p || p.quiet || p.of < 2; if (feed.hidden) return; feedT.textContent = p.off ? "Waiting for CyTube to come back\u2026" : "Adding " + p.name + ": " + n1(p.at) + " of " + n1(p.of) + (p.secs > 5 ? " \u00B7 " + long(p.secs < 60 ? Math.ceil(p.secs / 5) * 5 : p.secs) + " left" : ""); feedB.style.width = 100 * p.at / p.of + "%"; }
      return { box: box, top: topL, stay: stay, addon: addon, before: before1, saveAs: function () { saveAs(); }, draw: function () { last1 = ""; draw(); }, inside: function () { return openC || !!openL; }, marks: marks, toList: toList, invited: invited, result: result, title: function () { return openC ? "CyTube Playlists" : openL || "Saved Lists"; }, sub: function () { var s = lists.is(); if (openC) return count(all1().length, "playlist"); if (!s.ready) return ""; if (openL) { var on = lists.live(openL); return sum2(lists.items(openL), on, length(on)); } return count(lists.names().length, "list"); },
        shown: function () { lists.fresh(); if (lists.is().ready) lists.library(); draw(); } };
    })();

    /* ----- put together ----- */
    add(two, wheelB, skipB); card("poll", "Poll", true); card("list"); card("notice", "Notice", true); card("chat");
    var subB = el("div", "ll-subrow"), upper = el("section", "ll-upper"), lower = el("section", "ll-lower"), headB = el("div", "ll-head"), lowT = el("strong"), lowS = el("small"), lowH = add(el("div", "ll-lowhead"), lowT, lowS), grip = el("div", "ll-grip"), stripB = null;
    var iconsB = add(el("div", "ll-icons"), lookB, fullB, moreB), moreQ = add(button("ll-btn ll-qmore", "", function () { menu(function (line) { if (lists.is().ready && id("queue").children.length) { pop.append(row("Save as a list\u2026", function () { shut(); show("lists"); saved.saveAs(); })); line(); } listMenu(line); }, moreQ); }, "Shuffle, clear Up Next, and more"), ic("more")), newPollB = button("ll-pill", "New poll\u2026", newPoll), emoteB = button("ll-pill", "Emotes", act("#emotelistbtn")), chatB = add(el("div", "ll-chatacts"), newPollB, emoteB);
    moreQ.setAttribute("aria-haspopup", "menu"); add(headB, two, iconsB); add(subB, h2, sub, moreQ); tips(headB); upper.setAttribute("aria-label", "Up Next"); lower.setAttribute("aria-label", "Lists, Station and Chat"); lowH.hidden = true;
    /* The same parts in one of two orders. CyTube's own pieces come along inside the box they are in. What is scrolled, and where one was typing, stays */
    var wasBeside = null;
    function lay(force) {
      var b1 = beside(), s = panel.layout !== "tabs" && b1, ann = id("announcements"), more1 = Object.keys(extra).map(function (k) { return extra[k].box; }), held = document.activeElement, spots, end = window.SCROLLCHAT; if (body.classList.contains("chatOnly")) return; if (b1 !== wasBeside) { wasBeside = b1; body.classList.toggle("ll-beside", b1); if (s === stacked && began) heading(); } if (s === stacked && !force) return;
      spots = [id("queue"), id("messagebuffer"), id("userlist"), find].concat(more1).filter(Boolean).map(function (n) { return [n, n.scrollTop]; }); if (ann && !side.contains(ann)) ann = null; if (!side.contains(held)) held = null;
      function into(box, all) { all.forEach(function (n) { if (n) box.append(n); }); }
      var turned = s !== stacked; stacked = s; body.classList.toggle("ll-cards", s); tabs.next.hidden = s;
      if (s) {
        if (began && !tabs[panel.low]) panel.low = panel.tab !== "next" && tabs[panel.tab] ? panel.tab : tabs.lists && lists.is().connected ? "lists" : "chat";
        into(upper, [headB, subB, ann, form, find, cards.poll.box, cards.list.box, stripB, feed]); into(lower, [tabBar, lowH, cards.notice.box, cards.chat.box, saved.addon, saved.stay].concat(more1)); into(side, [upper, grip, lower]);
      } else {
        [upper, grip, lower].forEach(function (n) { n.remove(); }); 
        into(side, [headB, tabBar, subB, ann, form, find, cards.poll.box, cards.list.box, cards.notice.box, cards.chat.box, saved.addon, saved.stay].concat(more1, [feed, stripB])); if (cards.poll.fold) fold("poll", false);
      }
      if (cards.chat.body.lastChild !== chatB) cards.chat.body.append(chatB); if (!began) return;
      spots.forEach(function (x) { x[0].scrollTop = x[1]; }); if (end && window.scrollChat) scrollChat(); if (held && held !== document.activeElement) held.focus({ preventScroll: true });
      tip(null); if (turned) { fresh = [].slice.call(id("queue") ? id("queue").children : []); if (!stacked) starts = {}; show(cur()); saved.draw(); tidy(); seat1(); }
    }
    var began = false;
    function share(v, done) { panel.split = Math.max(0.25, Math.min(0.75, v)); upper.style.flexGrow = panel.split; lower.style.flexGrow = 1 - panel.split; grip.setAttribute("aria-valuenow", Math.round(panel.split * 100)); if (done) { keep1(); inSight(); } }
    grip.tabIndex = 0; [["role", "separator"], ["aria-orientation", "horizontal"], ["aria-label", "Height of Up Next: drag, or use the arrow keys"], ["aria-valuemin", 25], ["aria-valuemax", 75]].forEach(function (x) { grip.setAttribute(x[0], x[1]); }); grip.title = "Drag to share the height"; share(panel.split);
    grip.addEventListener("pointerdown", function (e) {
      if (e.button) return; e.preventDefault(); var top = upper.getBoundingClientRect().top, all = upper.offsetHeight + lower.offsetHeight, off = e.clientY - top - upper.offsetHeight; try { grip.setPointerCapture(e.pointerId); } catch (x) { /* a made-up pointer */ }
      function move(ev) { if (all > 0) share((ev.clientY - off - top) / all); } function up1() { ["pointermove", "pointerup", "pointercancel"].forEach(function (n) { grip.removeEventListener(n, n === "pointermove" ? move : up1); }); share(panel.split, true); }
      grip.addEventListener("pointermove", move); grip.addEventListener("pointerup", up1); grip.addEventListener("pointercancel", up1);
    });
    grip.addEventListener("dblclick", function () { share(0.5, true); });
    grip.addEventListener("keydown", function (e) { var d = { ArrowUp: -0.05, ArrowDown: 0.05, Home: -1, End: 1 }[e.key]; if (!d) return; e.preventDefault(); share(panel.split + d, true); });
    lay(true); if (S.LISTS) place1("lists", "Lists", "lists", saved);
    deck.append(add(el("div", "ll-now"), who), roomB, twoB); if (window.ResizeObserver) new ResizeObserver(function () { if (began && beside()) heading(); }).observe(deck); if (window.ResizeObserver) new ResizeObserver(function () { if (!lower.offsetHeight) return; lower.classList.toggle("ll-short", lower.offsetHeight < 17 * (parseFloat(getComputedStyle(root).fontSize) || 16)); seat1(); }).observe(lower); fold("poll", false); fold("notice", false);
    // CyTube's own pieces, moved into place. Safe to run again after CyTube's layout code has shuffled them.
    function arrange() {
      var wrap = id("wrap"), page1 = id("mainpage"), video = id("videowrap"); if (!wrap || !page1) return;
      [ground.cap, ground.sheet, stage, deck, side, handle, mini, wheel.box, pop, toastB].forEach(function (n) { if (n.parentNode !== wrap) wrap.append(n); });
      if (video && (deck.contains(video) || side.contains(video))) (id("main") || page1.firstElementChild).append(video);
      function put(node, into, first) { node = id(node); if (node && node.parentNode !== into) { if (first) into.prepend(node); else into.append(node); } }
      if (id("announcements") && id("announcements").nextElementSibling !== form) form.before(id("announcements"));
      // CyTube's HD layout puts its own buttons above the list, in a box it makes for them. They work from the menu here
      ["plcontrol", "videocontrols"].forEach(function (n) { var b = id(n), into = id("rightpane-inner"); if (!b || !into || !into.contains(b)) return; while (b.parentNode !== into) b = b.parentNode; b.classList.add("ll-out"); });
      put("motdwrap", cards.notice.body); if (!bandP.contains(id("pollwrap"))) put("pollwrap", cards.poll.body); put("playlistmanagerwrap", cards.list.body); put("rightpane", cards.list.body); put("chatwrap", cards.chat.body);
      put("currenttitle", deck.querySelector(".ll-now"), true); put("drinkbar", deck);
      var box = id("queue") && id("queue").parentNode; if (box && box.id !== "rightpane-inner") box.classList.add("ll-queuebox");
      var v = one("#videowrap .embed-responsive"); if (v && over.parentNode !== v) v.append(over);
      stage.firstChild.textContent = video ? "" : "The video is switched off. Reload the page to bring it back.";
      if (id("rightpane-inner")) id("rightpane-inner").style.marginTop = "";
      // CyTube folds these two away itself; here the notice folds as a card, and the names always show in Chat
      if (id("motd") && id("motd").style.display === "none") $("#togglemotd").trigger("click"); if (id("userlist") && id("userlist").style.display === "none") $("#userlisttoggle").trigger("click");
    }
    function begin() {
      fresh = [].slice.call(id("queue") ? id("queue").children : []); arrange(); began = true; surface(); tv(); open(panel.open); typed(); mirror(); lay(true); show(cur());
      window.addEventListener("resize", function () { lay(); }); setInterval(tick1, 15000); ["changeMedia", "setCurrent"].forEach(function (k) { after(k, soon1); }); after("mediaUpdate", function () { if (up.left() != null && !Object.keys(starts).length) soon1(); });
      function watch(n, fn, o) { if (!n) return null; var m = new MutationObserver(fn); m.observe(n, o); return m; }
      if (id("queue")) id("queue").addEventListener("scroll", inSight, { passive: true });
      rowsSeen = watch(id("queue"), later, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });
      watch(id("voteskip"), mirror, { childList: true, characterData: true, subtree: true, attributes: true });
      watch(id("qlockbtn"), sync, { attributes: true, attributeFilter: ["class"] });
      watch(id("pollwrap"), heading, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });
      // CyTube asks in the chat (the room's password, whether a script may run): bring it to the front, wherever you were
      watch(id("chatwrap"), function (r) { if (r.some(function (x) { return [].some.call(x.addedNodes, function (n) { return n.nodeType === 1 && n.matches(".profile-box"); }); })) { open(true); show("chat"); var ask = one("#needpw input"); if (ask) ask.focus(); } }, { childList: true }); // CyTube put the cursor in the box while it was still out of sight
      $(document).on("shown.bs.tab", ".modal a", function () { $(this).closest(".modal").find(".modal-body").scrollTop(0); }); // another page of a window starts at its top
      // CyTube's count of who is what, over the line that says how many are here
      function whoIs(at) { if (typeof calcUserBreakdown !== "function") return; var box = el("div", "profile-box ll-count"), all = calcUserBreakdown(), r = at.getBoundingClientRect(); Object.keys(all).forEach(function (n) { add(box, el("strong", "", n), el("span", "", String(all[n]))); }); body.append(box); if (at === sub) { box.style.left = r.left + "px"; box.style.top = r.bottom + 6 + "px"; } else { box.style.left = Math.max(8, Math.min(r.left, window.innerWidth - box.offsetWidth - 8)) + "px"; box.style.top = Math.max(8, r.top - box.offsetHeight - 6) + "px"; } }
      [sub, hereB1, hereB2].forEach(function (n) { n.addEventListener("mouseenter", function () { if (n !== sub || !stacked && panel.tab === "chat") whoIs(n); }); n.addEventListener("mouseleave", function () { [].forEach.call(document.querySelectorAll(".ll-count"), function (x) { x.remove(); }); }); });
      if (id("pmbar") && window.ResizeObserver) new ResizeObserver(function () { document.body.style.setProperty("--pm", id("pmbar").offsetHeight + "px"); seat1(); }).observe(id("pmbar"), { box: "border-box" });
      watch(id("queuefail"), function (r) { r.forEach(function (x) { [].forEach.call(x.addedNodes, function (n) { var a = n.nodeType === 1 && (n.matches(".alert") ? n : one(".alert", n)); if (a) { var c = $(a).clone(); c.find("button, strong, .label").remove(); c.find("a").before(" "); toast(c.text().replace(/\s+/g, " ").trim()); $(n).remove(); } }); }); }, { childList: true, subtree: true }); // "couldn't add that". Taken away, or CyTube would only count the next one
    }
    return { kit: { add: add, ic: ic, row: row, toast: toast, long: long, picture: picture, tab: place1, strip: function (n) { stripB = n; lay(true); }, tabs: tabs, heading: heading, el: el, button: button, flip: flip }, begin: begin, arrange: arrange, modes: function () { if (!pop.hidden && page === "look" && !mix) menu("look"); maker.changed(); }, maker: maker, tidy: tidy, dress: dress, told: told, sync: sync, mirror: mirror, unread: unread, open: open, show: show, invited: function (t) { saved.invited(t); }, before: function (of, is, name, on, end) { return saved.before(of, is, name, on, end); }, lay: lay, share: share, stacked: function () { return stacked; }, menu: function (p) { shut(); menu(p || "main", p === "look" ? lookB : moreB); }, shut: shut, again: function () { if (!pop.hidden && !mix && page) { var p = page, y = pop.scrollTop; menu(p); pop.scrollTop = y; } }, tv: function (on) { panel.tv = !!on; keep1(); tv(); settle(); } };
  })();

  /* ===== the station: the room as a TV channel =====
     One browser is the station: a moderator's page that keeps videos from the saved lists in Up Next, one hour or three ahead, right after what is playing.
     The room knows it from chat lines, as with the wheel, and chat's order decides: the first Start counts, and the first "took over". When the station's page goes,
     another moderator's page carries on by itself: from the same lists if they are connected there, or else from the running order the station has been sharing.
     That goes as private messages from the station's own page to moderators' pages: links and the names of lists, never the database's address.
     Everything here counts only from somebody who may run the station by CyTube's own ranks. What a member says or sends changes nothing. */
  var station = (function () {
    var K = frame.kit, KEY = "station_" + (CHANNEL.name || ""), MANY = { 1: ["1 ad", 1, 1], 2: ["2 or 3", 2, 3], 3: ["4 to 6", 4, 6] }, NEVER = /^(yp|li|tw|rt|hl|cu|cm)$/; // whole playlists, and what never ends
    var rules = { ahead: 0, order: 3 * 3600, most: 100, grace: 20000, step: 1500, sure: 2500, share: 180000, ask: 6000, gap: 900000 }, air = null, me = null, shared = null, rest = null, catching = null, halted = null, ended = false, down = false, rejoin = false, dead = false, claiming = "", beat = Date.now(), bye = "", note1 = "", more = false, told = {}, began = false, box = el("section", "ll-station"), strip = el("div", "ll-feed ll-onair");
    var own = $.extend({ shows: null, ads: null, movies: null, every: 1, many: 2, films: 3, hold: 1, order: "mixed", hours: 0, pos: {}, used: {} }, load(KEY, null)), PARTS = ["shows", "movies", "ads"], HOLD = [1, 3], FILMS = [1, 2, 3, 5];
    (function () { // whatever is in this browser's storage, these come out in the shape the rest expects
      function set1(x) { return !!x && typeof x === "object" && !Array.isArray(x); } ["shows", "ads"].forEach(function (k) { own[k] = Array.isArray(own[k]) ? own[k].filter(function (n) { return typeof n === "string"; }) : null; }); if (own.shows && !own.ads) own.ads = []; own.movies = texts(own.movies); if (HOLD.indexOf(own.hold) < 0) own.hold = 1; if (FILMS.indexOf(own.films) < 0) own.films = 3;
      if (!has(MANY, own.every)) own.every = 1; if (!has(MANY, own.many)) own.many = 2; if (own.order !== "order") own.order = "mixed"; if ([0, 3, 6].indexOf(own.hours) < 0) own.hours = 0;
      ["showsF", "adsF", "moviesF"].forEach(function (k) { own[k] = texts(own[k]); }); own.pos = Object.assign(bare(), set1(own.pos) ? own.pos : null); own.used = Object.assign(bare(), set1(own.used) ? own.used : null); Object.keys(own.pos).forEach(function (n) { if (!(own.pos[n] >= 0)) delete own.pos[n]; }); Object.keys(own.used).forEach(function (n) { if (!set1(own.used[n])) delete own.used[n]; }); // by the names of lists, and one may be called "constructor"
    })();
    function keepOwn() { store(KEY, own); }
    function able1() { return may("WHO_CAN_RUN_THE_STATION") && hasPermission("playlistadd"); }
    function ranked(n) { return rankOf(n) >= need("WHO_CAN_RUN_THE_STATION"); }
    function send1(t) { say(enc(cut(TV + " " + t, room() - 8) + " #" + PAGE)); }

    /* ----- what is in Up Next (see up) ----- */
    var at = up.at;
    function texts(x) { return Array.isArray(x) ? x.filter(function (t) { return typeof t === "string"; }) : []; }

    /* ----- what plays: single lists, and folders taken whole -----
       wish: { shows, ads, movies: lists by name, showsF, adsF, moviesF: folders by their id }. A list that was picked for another part by itself isn't in its folder's, nor is the one its group plays before each video.
       cfg.shows, cfg.ads and cfg.movies are the lists that come out of it, by name: they are what plays, and what version H2 and before know. cfg.was: the lists each folder had when it was last seen */
    function others(k) { return PARTS.filter(function (x) { return x !== k; }); }
    function reach() { return rules.ahead || (me && me.cfg.hold || 1) * 3600; } // how much is kept in Up Next, in seconds
    function wishOf(x, shows, ads, movies) { return x && typeof x === "object" ? { shows: texts(x.shows), ads: texts(x.ads), movies: texts(x.movies), showsF: texts(x.showsF), adsF: texts(x.adsF), moviesF: texts(x.moviesF) } : { shows: shows.slice(), ads: ads.slice(), movies: (movies || []).slice(), showsF: [], adsF: [], moviesF: [] }; }
    function chosen(w, k, was) {
      var all = lists.names(), got = bare(), out = []; function put(n) { if (!got[n] && all.indexOf(n) >= 0) { got[n] = 1; out.push(n); } } w[k].forEach(put);
      w[k + "F"].forEach(function (id1) { var f = lists.folder(id1); if (f && was) was[id1] = { name: f.name, lists: f.lists.slice() }; (f ? f.lists : was && has(was, id1) ? was[id1].lists : []).forEach(function (n) { if (!lists.bumped(n) && !others(k).some(function (o) { return w[o].indexOf(n) >= 0; })) put(n); }); }); return out;
    }
    function config(w, o) { var c = { shows: [], ads: [], movies: [], every: o.every, many: o.many, films: o.films, hold: o.hold, order: o.order, wish: w, was: {} }; PARTS.forEach(function (k) { c[k] = chosen(w, k, c.was); }); return c; }
    function held1(c, old) { var w = c.wish; w.showsF.concat(w.adsF, w.moviesF).forEach(function (k) { var f = lists.folder(k); if (f) c.was[k] = { name: f.name, lists: f.lists.slice() }; else if (old && has(old, k) && !has(c.was, k)) c.was[k] = old[k]; }); return c; } // another page's station: what its folders hold as long as they are there, in case this page has to go on with it
    function unheld(c) { // a folder that was gone before this page ever saw it: the lists that play and come from nothing else are its lists. Its name isn't known, so they are said by their own
      var w = c.wish; PARTS.forEach(function (k) {
        var no = w[k + "F"].filter(function (x) { return !lists.folder(x) && !has(c.was, x); }), from1 = bare(), rest1; if (!no.length) return; w[k].forEach(function (n) { from1[n] = 1; });
        w[k + "F"].forEach(function (x) { var f = lists.folder(x); (f ? f.lists : []).concat(has(c.was, x) ? c.was[x].lists : []).forEach(function (n) { from1[n] = 1; }); });
        rest1 = c[k].filter(function (n) { return !from1[n]; }); no.forEach(function (x, i) { c.was[x] = { name: "", lists: i ? [] : rest1 }; });
      });
    }
    function follow() { // folders change while the station runs: it goes on with what is in them now. One that is gone keeps the lists it had
      if (me && me.plan.some(function (p) { return lists.dead(p.m.key); })) { me.plan = me.plan.filter(function (p) { return !lists.dead(p.m.key); }); keepOn(); } // missing from its folder since
      var c = me && me.cfg, s, a, v, keys, b; if (!c || !c.wish || !lists.is().ready || me.seen === lists.stamp()) return; me.seen = lists.stamp(); var w = c.wish, all = w.showsF.concat(w.adsF, w.moviesF);
      if (all.length) {
        unheld(c); s = chosen(w, "shows", c.was); a = chosen(w, "ads", c.was); v = chosen(w, "movies", c.was);
        if ((s.length || v.length) && !(same1(s, c.shows) && same1(a, c.ads) && same1(v, c.movies))) {
          c.shows = s; c.ads = a; c.movies = v; keys = [bare(), bare()]; [a.concat(bumpers(c)), s.concat(v)].forEach(function (l, i) { l.forEach(function (n) { lists.items(n).forEach(function (m) { keys[i][m.key] = 1; }); }); });
          me.plan = me.plan.filter(function (p) { return keys[p.show ? 1 : 0][p.m.key]; }).filter(function (p, i, l) { return !p.bump || !!l[i + 1] && l[i + 1].show; }); keepOn();
        }
      }
      b = mains(c).map(function (n) { return n + "\n" + lists.bumpOf(n); }).join("\n"); if (me.bumps !== undefined && me.bumps !== b) replan(); me.bumps = b; // somebody has changed what comes before each video
    }
    function mains(c) { return c.shows.concat(c.movies || []); }
    function bumpers(c) { return mains(c).map(lists.bumpOf).filter(function (n, i, l) { return n && l.indexOf(n) === i; }); }
    function film1(key) { return (me.cfg.movies || []).some(function (n) { return lists.items(n).some(function (m) { return m.key === key; }); }); }
    function recount() { // how many shows since the last movie: only the end of the running order may have been told
      var n = 0, seen1 = false; if (!stocked(me.cfg)) return; me.items.slice().sort(function (a, b) { return at(a.uid) - at(b.uid); }).map(function (x) { return [x.key, x.show]; }).concat(coming1().map(function (p) { return [p.m.key, p.show]; })).forEach(function (x) { if (!x[1]) return; if (film1(x[0])) { n = 0; seen1 = true; } else n++; }); me.since = seen1 ? n : Math.max(n, me.since);
    }
    function replan() { // the running order is made anew. What is in Up Next stays, and a break that has begun is finished
      var i = 0, p = me.plan; while (p[i] && !p[i].show && !p[i].bump) i++; p.slice(i).forEach(function (x) { if (!x.show) return; me.shown = Math.max(0, me.shown - 1); if (film1(x.m.key)) me.filmed = Math.max(0, me.filmed - 1); }); me.plan = p.slice(0, i);
      me.since = 0; recount(); keepOn();
    }
    function same1(a, b) { return a.join("\n") === b.join("\n"); }
    function there() { var o = {}; up.line.forEach(function (q) { o[q.key] = 1; }); return o; }
    // which of these are still the station's: there, the same video, and still to be played once (somebody may have chosen to keep it)
    function still1(list) { var o = {}; up.line.forEach(function (q, i) { o[q.uid] = i; }); return list.filter(function (x) { var i = o[x.uid], q = up.line[i]; x.i = i; return !!q && q.key === x.key && q.temp; }); }
    function ahead(list) { var c = at(up.cur), a = { n: 0, secs: 0, shows: 0, last: 0, first: "" }, best = -1, near = 1e9; list.forEach(function (x) { if (x.i <= c) return; a.n++; a.secs += up.line[x.i].secs || 600; if (x.show) a.shows++; if (x.i > best) { best = x.i; a.last = x.uid; } if (x.i < near) { near = x.i; a.first = up.line[x.i].title; } }); return a; }

    /* ----- what the room hears. The caller has checked the rank -----
       Each line ends in the mark of the page that said it (" #k3x9"). A line under the same name but with another mark is another page of that person's, and
       only one page can be the station. Lines from before this page was here (old) say what was so then, not what is so now: until the room has answered
       (see "catching up" below), nobody takes over or goes on because of them. Only a plain Stop counts without a mark, so it can be typed by hand. */
    function here(n) { var all = people(); return !all.some(function (x) { return same(x, CLIENT.name); }) && !!CLIENT.name || all.some(function (x) { return same(x, n); }); } // while the user list isn't in, nobody is thought gone
    function lives() { return !!air && !air.gone && here(air.by) && ranked(air.by); }
    function runs() { return !!me && me.sure; }
    function theirs1(user, page) { return !!air && same(air.by, user) && air.page === page; }
    function holds() { return !!me && theirs1(CLIENT.name, PAGE); } // the room has heard that it's this page
    function keeps() { return holds() && ranked(CLIENT.name); } // and it still may be
    function before1(user, page) { return low(user) + "#" + page < low(air.by) + "#" + air.page; } // two that both run: everybody lets the same one stay
    function lineOf(act) { return [waiting].concat(out).some(function (w) { var x = w && parse(w.msg); return !!x && x.kind === "air" && (!act || x.act === act); }); }
    function hear(user, m, time, old, hush) {
      if (!m.page && !(m.act === "stop" && !m.out)) return false;
      var mine = same(user, CLIENT.name) && m.page === PAGE, other = !!air && !theirs1(user, m.page), t1 = time || 0, first; old = old || rejoin;
      function tell(t) { if (!hush) note(user, { kind: "text", text: t }); }
      function now1(what1, until) { air = { by: user, page: m.page, what: what1, since: t1 || Date.now(), born: t1, short: false, gone: 0, until: until || 0, old: !!old, fed: old ? t1 ? Date.now() - Math.max(0, clock() - t1) : 0 : Date.now() }; ended = false; halted = null; }
      if (m.act === "start" || m.act === "back" || m.act === "on") {
        first = m.act === "on" && !!air && (t1 - air.born < 10000 || before1(user, m.page));
        if (!old && (me ? !mine && keeps() && !(m.act === "on" && (!me.sure || before1(user, m.page))) : other && lives() && !air.old && !same(air.by, user) && !first)) { // the first one has it
          if (runs()) object(); tell(" pressed Start, but " + air.by + "\u2019s station is on already"); paint(); return true;
        }
        if (me && !mine && !old) lose(same(user, CLIENT.name) ? "Another page of yours runs the station." : user + " runs the station.");
        if (m.act === "start" || !air || !same(air.by, user)) shared = null;
        now1(m.what, me && mine ? me.until : air && same(air.by, user) ? air.until : 0); tell((m.act === "start" ? " started the station: " : m.act === "back" ? " carries on with the station: " : " is running the station: ") + m.what);
        if (mine && !old) { if (me && !me.sure && !me.closing) settle2(); else if (!me && !lineOf("stop")) send1("stopped the station"); } // it came through after this page had given up on it
      } else if (m.act === "take") {
        if (me && !mine && !old && keeps() && !me.short) { if (me.sure) object(); return true; }
        if (air && !(other && same(air.by, m.from) && (!lives() || air.short || air.old))) { if (mine) claiming = ""; return true; } // somebody else was quicker
        if (me && !mine && !old) lose(user + " runs the station now."); now1(air ? air.what : "", air ? air.until : 0); tell(" took over the station from " + m.from);
        if (mine && !old && !me) { if (claiming) become(m.from); else if (!lineOf("stop")) send1("stopped the station"); } if (mine) claiming = "";
      } else if (m.act === "short") { if (!air || other) return true; air.short = true; tell(" has no more videos for the station"); }
      else { // stop
        if (m.out && other) return true; tell(m.out ? "\u2019s station has played everything it had" : " stopped the station"); halted = { by: user, out: !!m.out, at: t1 ? Date.now() - Math.max(0, clock() - t1) : Date.now() }; ended = false; claiming = "";
        if (old) { air = shared = null; paint(); return true; }
        forget(); if (!air && !me) { paint(); return true; }
        var gone1 = !!air && !lives(), left = me ? still1(me.items) : mine && air && shared ? still1(gone1 ? theirs(air.by) : shared.items) : []; air = shared = null; note1 = spares(same(user, CLIENT.name) ? bye : m.out ? "" : user + " stopped the station.", left); bye = ""; if (me) close(); else if (gone1) sweep(left);
      }
      claimed = 0; paint(); return true;
    }
    var spoke = -1e9, speak; function object() { // at most once in 8 seconds, but never not at all: the last line in chat has to be the true one
      clearTimeout(speak); var wait1 = spoke + 8000 - performance.now(); if (wait1 > 0) { speak = setTimeout(function () { if (runs() && holds()) object(); }, wait1); return; } spoke = performance.now(); send1("is running the station: " + what(me.cfg));
    }
    function lose(why, keep1) { if (!me) return; var m = me; clearTimeout(m.timer); me = null; if (m.job) lists.drop(m.job); if (m.sure && !keep1) forget(); note1 = why; } // what is queued stays: the next station has it
    function what(c) { // a folder is said by its name and how many of its lists play. Older versions show the line as it stands, and get the lists' names in a private message
      function part(k) {
        var w = c.wish, f = w && lists.is().ready ? w[k + "F"].filter(function (x) { return has(c.was, x) && c.was[x].name; }) : [], inF = bare(); if (!f.length) return c[k].map(function (n) { return cut(n, 40); });
        f = f.map(function (x) { var l = c.was[x].lists.filter(function (n) { return w[k].indexOf(n) < 0 && c[k].indexOf(n) >= 0; }); l.forEach(function (n) { inF[n] = 1; }); return l.length ? cut(c.was[x].name, 40) + " (" + count(l.length, "list") + ")" : ""; }).filter(Boolean); return c[k].filter(function (n) { return !inF[n]; }).map(function (n) { return cut(n, 40); }).concat(f);
      }
      return part("shows").concat((c.movies || []).length ? part("movies").map(function (t) { return /\(\d+ lists?\)$/.test(t) ? t.replace(/\)$/, ", movies)") : t + " (movies)"; }) : []).join(SEP) + (c.ads.length ? ", with ads from " + part("ads").join(SEP) : "");
    }

    /* ----- being the station ----- */
    function asIs() { // all a page needs to go on with. due: in how many seconds it can come on at the earliest
      var due = {}, s = 0; for (var i = at(up.cur) + 1; i < up.line.length; i++) { due[up.line[i].uid] = s; s += up.line[i].secs || 0; }
      return { by: CLIENT.name, page: PAGE, at: Date.now(), items: me.items.map(function (x) { return { uid: x.uid, key: x.key, show: x.show, due: due[x.uid] || 0, maybe: x.maybe ? 1 : 0 }; }), plan: coming1().map(packed), cfg: me.cfg, until: me.until, shown: me.shown, filmed: me.filmed, since: me.since };
    }
    function keepOn() { if (!runs()) return; me.kept = Date.now(); store(KEY + "_on", asIs()); tabStore(KEY + "_tab", "1"); }
    function forget() { store(KEY + "_on", null); tabStore(KEY + "_tab", null); }
    function fresh(cfg) { return { sure: false, cfg: cfg, items: [], plan: [], waiting: {}, shown: 0, filmed: 0, since: 0, fails: 0, wait: 0, until: 0, sharedAt: -1e9, job: null, short: false, moving: {}, kept: 0, full: false }; }
    function start() {
      var all = lists.names(), has1 = function (n) { return all.indexOf(n) >= 0; }; own.shows = (own.shows || []).filter(has1); own.ads = (own.ads || []).filter(has1); own.movies = own.movies.filter(has1); note1 = "";
      if (lists.is().ours === "ok") ["showsF", "adsF", "moviesF"].forEach(function (k) { own[k] = own[k].filter(function (x) { return !!lists.folder(x); }); }); var c = config(wishOf(own), own);
      if (!able1() || me) return; if (down) { note1 = "This page isn\u2019t connected to the room right now."; return paint(); } if (!mains(c).length) { note1 = "Pick at least one list of shows or movies."; return paint(); } if (lives() && !air.old) return paint();
      keepOwn(); forget(); rest = null; dead = false; me = fresh(c); me.until = own.hours ? Date.now() + own.hours * 36e5 : 0; send1("started the station: " + what(me.cfg)); paint();
    }
    function settle2() { // the room has heard me: long enough for a station I didn't know of to say so
      var m = me; clearTimeout(m.timer); m.timer = setTimeout(function () { if (me !== m || m.closing || !holds()) return; m.sure = true; keepOn(); paint(); tick(); }, rules.sure);
    }
    function stop(why) {
      bye = typeof why === "string" ? why : ""; if (rest) { rest.quit = true; keepQuit(); return paint(); } // said as soon as the room can hear it
      if (me && !me.sure) { me.closing = true; clearTimeout(me.timer); } send1("stopped the station"); paint();
    }
    function keepQuit() { var k = record(); if (!k || k.page === rest.page || k.at <= rest.at) store(KEY + "_on", rest); } // this page may be loaded again before the room has heard of the Stop. A station that another tab started later stays as it is
    function unsent(all) { // chat wouldn't have these
      var t = all.map(function (w) { return w && parse(w.msg); }).filter(function (x) { return !!x && x.kind === "air"; }); if (!t.length) return; claiming = "";
      if (me && me.closing && holds()) { me.closing = false; note1 = "Chat didn\u2019t take the stop. Try again."; if (!me.sure) settle2(); } else if (me && !me.sure) lose(me.closing ? "" : "Chat didn\u2019t take the start. Try again."); else if (t.some(function (x) { return x.act === "stop"; })) note1 = "Chat didn\u2019t take the stop. Try again."; paint();
    }
    function become(from1) { // the room heard me take over
      var s = shared, here1 = there(), items = still1(theirs(from1)); rest = null; me = fresh(s ? s.cfg : heardCfg()); me.sure = true; me.until = air.until || 0; me.shown = s ? s.shown : 0; me.filmed = s && s.filmed || 0; me.since = s && s.since || 0; me.items = items;
      if (s) me.plan = s.plan.filter(function (p) { return !here1[p.m.key]; }); recount(); note1 = ""; keepOn(); paint(); setTimeout(tick, 50);
    }
    /* What the station that is gone has in Up Next. What it told me is certain. The rest is a guess (maybe), because the person who ran it adds videos of their own as well, out of the same lists and to play once:
       what is in the running order it told me, and what came after its last word. A guess counts as filled, but it is never moved or taken out: a video of somebody's own that goes is worse than one of the station's that stays, plays once and is gone */
    function theirs(by) {
      var s = shared, got = {}, keys = {}, all = s ? s.items.slice() : [], i = at(up.cur), q; all.forEach(function (x) { got[x.uid] = 1; });
      if (s) { s.plan.forEach(function (p) { keys[p.m.key] = p.show ? 2 : 1; }); up.line.forEach(function (x) { if (!got[x.uid] && x.temp && same(x.by, by) && keys[x.key]) all.push({ uid: x.uid, key: x.key, show: keys[x.key] === 2, maybe: true }); });
        // and what it added after its last word to me: newer than all of that, right behind it, and from the lists
        var top = 0, run = false; got = {}; all.forEach(function (x) { got[x.uid] = 1; top = Math.max(top, x.uid); });
        if (top) up.line.slice(Math.max(0, i)).forEach(function (x) { if (got[x.uid]) run = true; else if (run = run && x.temp && x.uid > top && same(x.by, by) && lists.owns(x.key)) all.push({ uid: x.uid, key: x.key, maybe: true, show: mains(s.cfg).some(function (n) { return lists.items(n).some(function (m) { return !!m && m.key === x.key; }); }) }); }); return all; }
      for (i = Math.max(0, i); i < up.line.length; i++) { q = up.line[i]; if (q.temp && same(q.by, by) && lists.owns(q.key)) all.push({ uid: q.uid, key: q.key, show: true, maybe: true }); else if (q.uid !== up.cur) break; } return all; // it told me nothing: the unbroken run from what is playing
    }
    function heardCfg() { // all I know is what was said in chat
      var h = air ? air.what.split(", with ads from ") : [""], all = lists.names(), w = wishOf(null, [], []); ["shows", "ads"].forEach(function (k, i) { (h[i] || "").split(SEP).forEach(function (n) { if (all.indexOf(n) >= 0) return w[k].push(n); var v = !i && /^(.+?)(?: \(movies\)|(\(\d+ lists?), movies\))$/.exec(n); if (v) { k = "movies"; n = v[1] + (v[2] ? v[2] + ")" : ""); if (all.indexOf(n) >= 0) { w.movies.push(n); k = "shows"; return; } } var m = /^(.+) \(\d+ lists?\)$/.exec(n), f = m && lists.folders().filter(function (x) { return cut(x.name, 40) === m[1]; })[0]; if (f) w[k + "F"].push(f.id); if (!i) k = "shows"; }); }); return config(w, own);
    }
    function coming() { var l = lists.is(); return l.connected && !l.ready && !l.bad; } // my lists are on their way
    function stocked(cfg) { var all = lists.is().ready ? lists.names() : []; return !!cfg && mains(cfg).some(function (n) { return all.indexOf(n) >= 0; }); } // do I have its lists?
    function secs1(p) { return lists.secs(p.m) || (p.show ? 600 : 30); }

    // the running order: shows and breaks for the next hours after what is queued already
    function fill1() {
      var total = me.plan.reduce(function (s, p) { return s + secs1(p); }, 0); var want = rules.ahead || rules.order; if (total >= want || me.plan.length >= 150 || !stocked(me.cfg)) return;
      lists.fresh(); follow(); var all = lists.names(), c = me.cfg, busy = there(), n = 0, had = function (x) { return all.indexOf(x) >= 0; }, shows = c.shows.filter(had), movies = (c.movies || []).filter(had), ads = c.ads.filter(had), rows = bare(), from2 = "";
      coming1().forEach(function (p) { busy[p.m.key] = 1; });
      function rowsOf(name) { return rows[name] = rows[name] || lists.live(name).filter(fit); }
      function one(name, order) {
        var full = rowsOf(name), free; if (!full.length) return null;
        if (order === "order") { // after the last of this list that is queued or planned, or else where it was left the last time
          var from1 = -1, where = {}; full.forEach(function (m, i) { where[m.key] = i; }); me.items.map(function (x) { return x.key; }).concat(me.plan.map(function (p) { return p.m.key; })).forEach(function (k) { if (has(where, k)) from1 = where[k]; }); if (from1 < 0) from1 = (own.pos[name] || 0) - 1;
          for (var i = 1; i <= full.length; i++) { var m = full[(from1 + i) % full.length]; if (!busy[m.key]) return m; } return null;
        }
        var used = own.used[name] || {}; free = full.filter(function (m) { return !busy[m.key] && !used[m.key]; }); if (!free.length) { own.used[name] = {}; free = full.filter(function (m) { return !busy[m.key]; }); } return free.length ? free[Math.floor(Math.random() * free.length)] : null;
      }
      function clip(name) { var m = one(name, "mixed"), full = rowsOf(name), last = bare(), best = null; if (m || full.length < 2) return m; me.items.map(function (x) { return x.key; }).concat(coming1().map(function (p) { return p.m.key; })).forEach(function (k, i) { last[k] = i; }); full.forEach(function (x) { if (last[x.key] !== undefined && (!best || last[x.key] < last[best.key])) best = x; }); return best; }
      function next1(l, k) { for (var i = 0, m = null; i < l.length && !m; i++) m = one(from2 = l[(k + i) % l.length], c.order); return m; }
      while (total < want && me.plan.length < 150 && n++ < 150) { // a movie's turn comes after so many shows. When one of the two has nothing left, the other goes on
        var film = movies.length > 0 && (!shows.length || me.since >= c.films), s = film ? next1(movies, me.filmed) : next1(shows, me.shown - me.filmed); if (!s && (film ? shows : movies).length) { film = !film; s = film ? next1(movies, me.filmed) : next1(shows, me.shown - me.filmed); } if (!s) break;
        busy[s.key] = 1; var add1 = [], b = lists.bumpOf(from2), bm = b ? clip(b) : null; if (bm) { busy[bm.key] = 1; add1.push({ m: bm, show: false, bump: true }); }
        add1.push({ m: s, show: true }); me.shown++; if (film) { me.filmed++; me.since = 0; } else me.since++; add1.forEach(function (p) { me.plan.push(p); });
        if (ads.length && me.shown % c.every === 0) { var a = MANY[c.many], k = a[1] + Math.floor(Math.random() * (a[2] - a[1] + 1)); while (k--) { var ad = one(ads[Math.floor(Math.random() * ads.length)], "mixed"); if (ad) { busy[ad.key] = 1; var y = { m: ad, show: false }; me.plan.push(y); add1.push(y); } } }
        total += add1.reduce(function (t, p) { return t + secs1(p); }, 0);
      }
    }
    function coming1() { return Object.keys(me.waiting).map(function (k) { return me.waiting[k]; }).concat(me.plan); } // what is on its way into Up Next, and then the running order
    function fit(m) { return !!m && !!m.key && !NEVER.test(m.type) && m.url.length <= 300 && (m.type !== "fi" || /^https:\/\/[^?#]+\.(mp4|m4v|webm|ogv|mov|mkv|flv|mp3|m4a|ogg|opus|flac|wav)([?#]|$)/i.test(m.id)); } // any web link counts as a file for CyTube, so a file has to look like one
    function played(key) { // only what was really shown moves the place in a list
      if (!me) return; mains(me.cfg).concat(me.cfg.ads, bumpers(me.cfg)).forEach(function (n) { var all = lists.live(n), i = -1; all.filter(fit).some(function (m, k) { if (m.key === key) i = k; return i >= 0; }); if (i < 0) return; if (me.cfg.order === "order") own.pos[n] = i + 1; (own.used[n] = own.used[n] || {})[key] = 1; }); keepOwn();
    }
    function says(t) { if (note1 !== t) { note1 = t; paint(); } }
    // Somebody may have changed something on another page. So the lists are read again before more of them goes into Up Next, if what is here is over a minute old: once, and it waits ten seconds at most. Without an answer it goes on with what it has
    var look = { at: -1e9, on: false };
    function looks() {
      var now1 = performance.now(), l; if (now1 - look.at < (look.on ? 10000 : 60000)) return look.on; if (look.on || !lists.old()) return false;
      l = look = { at: now1, on: true }; lists.pull().catch(function () {}).then(function () { l.on = false; tick(); }); return true;
    }
    function tick() {
      if (!runs() || me.closing) return; if (!able1()) return says("You may not add videos right now, so the station waits.");
      if (me.until && Date.now() > me.until) { me.until = 0; return stop("It has run for as long as you asked."); } if (Date.now() - me.kept > 20000) keepOn();
      me.items = still1(me.items); settle1(); fill1(); var a = ahead(me.items), have = stocked(me.cfg), on = me.items.some(function (x) { return x.uid === up.cur; });
      if (!me.plan.length && !me.job && !have && !coming()) { if (!me.short) { me.short = true; keepOn(); share(true); send1("has no more videos for the station"); } if (!a.n && !on) { me.closing = true; send1("has played everything, so the station is off"); } return; }
      if (me.short && have) { me.short = false; spoke = -1e9; object(); share(true); }
      if (me.job || Date.now() < me.wait) return share(); if (a.secs >= reach() || me.items.length >= rules.most) { share(!me.full); me.full = true; return; }
      if (a.secs > 120 && looks()) return share(); // with less than two minutes left it doesn't wait
      if (!me.plan.length) { if (have) says("Everything in those lists is in Up Next already."); return share(); } share();
      var mine = me, next = !a.n && lists.allowed(true) && !there()[me.plan[0].m.key], part = me.plan.splice(0, next ? 1 : some1(reach() - a.secs)); part.forEach(function (p) { me.waiting[p.m.key] = p; });
      var over = false, job = lists.add("the station", part.map(function (p) { return p.m; }), { temp: true, quiet: true, next: next, each: function (m, d) { landed1(mine, m, d, next); }, then: function (j) {
        over = true; if (me !== mine || mine.closing) return; mine.job = null; var back = []; part.forEach(function (p) { if (!mine.waiting[p.m.key]) return; if (j.why) back.push(p); delete mine.waiting[p.m.key]; }); mine.plan = back.concat(mine.plan);
        mine.fails = j.done || j.why ? 0 : mine.fails + 1; note1 = ""; if (j.why) { note1 = j.why + " The station tries again when something has played."; mine.wait = Date.now() + 60000; }
        keepOn(); paint(); if (mine.fails >= 5) return stop("Nothing could be added five times in a row, so the station stopped. Look at the list of shows."); setTimeout(tick, 30);
      } }); if (!over) mine.job = job; // it can be over at once, when all of them are there already. With nothing of its own to come, the first one is added as "next": it needs no move
    }
    function landed1(mine, m, d, next) { // one of its videos is in, at the end: it goes behind the station's last one, or right after what is playing
      if (me !== mine || mine.closing) { if (d.uid !== up.cur) socket.emit("delete", d.uid); return; } // too late
      var p = me.waiting[m.key], i = at(d.uid), q = up.line[i], last; if (!p || !q) return; delete me.waiting[m.key]; me.items = still1(me.items); last = ahead(me.items).last;
      me.items.push({ uid: d.uid, key: q.key, show: p.show, m: p.m, loose: !next && hasPermission("playlistmove") && !(last && at(last) === i - 1 && !me.items.some(function (x) { return x.loose; })) }); place1();
    }
    /* CyTube takes a video out first and then looks for the one it should go behind. If that one has just left, the moved one is gone for everybody, and nobody is told.
       So: only behind a video of the station's own that is still to come, one move at a time, each after the last has been confirmed. Behind what is playing only if that isn't about to end. */
    function place1() {
      if (!me || me.closing || Object.keys(me.moving).length) return; me.items = still1(me.items); var c = at(up.cur), x = me.items.filter(function (y) { if (y.i <= c && !(y.owed && up.missed(y.uid))) y.loose = false; return y.loose && !y.lost; })[0]; if (!x) return;
      var to = ahead(me.items.filter(function (y) { return !y.loose; })).last; if (!to) { if (!up.lasts()) return; to = up.cur; } if (!(to > 0) || at(to) === x.i - 1) { x.loose = false; return place1(); }
      if (!hasPermission("playlistmove")) return; me.moving[x.uid] = Date.now(); socket.emit("moveMedia", { from: x.uid, after: to });
    }
    function some1(left1) { // as many as it takes, six at most. A show whose length nobody knows yet goes in alone, or one hour could become six. A clip never without what it is for
      var n = 0, p; while (n < 6 && left1 > 0 && (p = me.plan[n])) { left1 -= lists.secs(p.m) || (p.show ? 1e9 : 30); n++; } n = Math.max(1, n); if (me.plan[n - 1].bump && me.plan[n]) n++; return n;
    }
    function settle1() { // a move without an answer in 4 seconds: is the video still there? The list itself says so. CyTube gives it once a minute
      Object.keys(me.moving).forEach(function (u) { if (Date.now() - me.moving[u] < 4000) return; delete me.moving[u]; me.items.forEach(function (x) { if (x.uid === +u) x.lost = true; }); });
      if (me.items.some(function (x) { return x.lost; }) ) up.ask(); place1();
    }
    function relisted() { // the whole list has come in again: what a move has lost goes back to the front of the running order
      if (!me || me.closing) return; var gone1 = me.items.filter(function (x) { return x.lost && at(x.uid) < 0 && x.m; }).map(function (x) { return { m: x.m, show: x.show }; }); me.plan = gone1.concat(me.plan); me.items = still1(me.items); me.items.forEach(function (x) { if (x.lost && up.missed(x.uid)) x.loose = x.owed = true; x.lost = false; }); setTimeout(tick, 0);
    }
    function spares(t, list) { var n = list.filter(function (x) { return x.maybe && x.uid !== up.cur; }).length; return n ? (t ? t + " " : "") + count(n, "video") + " that may be somebody\u2019s own " + (n === 1 ? "was" : "were") + " left in Up Next." : t; }
    function sweep(list) { // out of Up Next, the next ones first, and never on a guess. What is playing plays on
      var go = list.filter(function (x) { return x.uid !== up.cur && !x.maybe; }).sort(function (a, b) { return a.i - b.i; }); if (!hasPermission("playlistdelete")) return 0; go.forEach(function (x, i) { setTimeout(function () { if (x.uid !== up.cur && still1([x]).length) socket.emit("delete", x.uid); }, i * 250); }); return go.length * 250;
    }
    function close() { var m = me; clearTimeout(m.timer); m.closing = m.over = true; if (m.job) lists.drop(m.job); setTimeout(function () { if (me === m) me = null; paint(); }, Math.max(1500, sweep(still1(m.items)) + 500)); }

    /* ----- telling the others' pages. Everybody who asks for the wheel's list hears that it is on; moderators' pages get the running order as well ----- */
    function packed(p) { return (p.show ? "1" : "0") + p.m.url; }
    function unpacked(t) { var m = typeof t === "string" && t.length <= 301 && /^[01]/.test(t) ? lists.item(t.slice(1)) : null; return fit(m) ? { m: m, show: t[0] === "1" } : null; } // anything but the address of a video is dropped here
    // names are long and CyTube's messages short, so the lists aren't named twice: those picked one by one are the first in their row (see chosen), and their number is enough
    function wished(c) { var w = c.wish; function first1(k) { return c[k].filter(function (n) { return n.length <= 200 && w[k].indexOf(n) >= 0; }).length; } return w && w.showsF.length + w.adsF.length ? [{ s: first1("shows"), a: first1("ads"), showsF: w.showsF, adsF: w.adsF }] : []; }
    function unwish(x, shows, ads) { if (!x || typeof x !== "object") return wishOf(null, shows, ads); return { shows: shows.slice(0, +x.s || 0), ads: ads.slice(0, +x.a || 0), movies: [], showsF: texts(x.showsF), adsF: texts(x.adsF), moviesF: [] }; }
    function told1(maybe) { return me.items.filter(function (x) { return !!x.maybe === maybe; }).map(function (x) { return [x.uid, x.show ? 1 : 0]; }); } // guesses go apart, as d.g: versions that don't know of them mustn't take them for the station's
    function news(full) { var room1 = 12000, d = { v: 1, i: PAGE, t: air.since, u: me.until, w: what(me.cfg), x: me.short ? 1 : 0 }; if (full) { d.m = { l: me.cfg.movies, n: me.cfg.movies.filter(function (n) { return n.length <= 200 && me.cfg.wish && me.cfg.wish.movies.indexOf(n) >= 0; }).length, F: me.cfg.wish ? me.cfg.wish.moviesF : [], e: me.cfg.films, h: me.cfg.hold, d: me.filmed, s: me.since, o: me.cfg.shows.length ? 0 : 1 }; d.c = [me.cfg.shows.length ? me.cfg.shows : me.cfg.movies, me.cfg.ads, me.cfg.every, me.cfg.many, me.cfg.order].concat(wished(me.cfg)); /* the sixth, only with folders, is new: older versions read the first five */ d.n = me.shown; d.q = told1(false); d.g = told1(true); d.p = []; coming1().some(function (p) { room1 -= p.m.url.length + 4; if (room1 > 0) d.p.push(packed(p)); return room1 <= 0; }); } return d; }
    function share(now1) { // often enough to be of use, seldom enough not to be a load
      if (!runs() || !now1 && performance.now() - me.sharedAt < rules.share) return; var sig = me.cfg.shows.concat("", me.cfg.ads, "", me.cfg.movies).join() + coming1().map(packed).join() + (me.full ? "" : me.items.length) + me.short; if (sig === me.sig) return; me.sig = sig; me.sharedAt = performance.now(); keepOn();
      if (air) runners().forEach(function (n) { if (!same(n, CLIENT.name) && ranked(n)) mail(n, news(true)); });
    }
    function knocked(name) { // somebody has just come in, or come back
      var k = low(name), now1 = performance.now(); if (me ? !runs() || !holds() : catching || !halted || Date.now() - halted.at > 1200000 || !able1() || !ranked(name) || runners().filter(function (n) { return n !== k && ranked(n); })[0] !== low(CLIENT.name)) return;
      if (now1 - (told[k] || -1e9) < 15000) return; told[k] = now1; mail(name, me ? news(ranked(name)) : { v: 1, off: 1, b: halted.by }); // no station here: one moderator's page tells other moderators' that it was stopped
    }
    var bits = {};
    function part1(from1, text) { // only from somebody who may run the station: the one who does, at any time; anybody else only while I'm asking, and never over the word of the one who does
      var m = /^(t\w+):(\d+)\/(\d+):([A-Za-z0-9+/=]+)$/.exec(unlabel(text)), k, p, d, i, sure1 = !!air && !air.old && !air.gone && same(air.by, from1); if (!m || !ranked(from1) || !ON || me || +m[3] > 80 || +m[2] < 1 || +m[2] > +m[3] || !sure1 && (!catching || lives() && !air.old)) return;
      if (catching) catching.heard = performance.now(); k = low(from1); p = bits[k]; if (!p || p.tag !== m[1]) p = bits[k] = { tag: m[1], got: [] }; p.got[m[2] - 1] = m[4]; for (i = 0; i < +m[3]; i++) if (!p.got[i]) return; delete bits[k];
      try { d = JSON.parse(decodeURIComponent(escape(atob(p.got.join(""))))); } catch (e) { return; } if (!d || typeof d !== "object" || d.v !== 1) return;
      if (d.off === 1) { if (sure1) return; known[k] = 1; halted = { by: typeof d.b === "string" ? d.b.slice(0, 20) : from1, out: false, at: Date.now() }; air = shared = null; return paint(); }
      if (typeof d.w !== "string" || !/^[a-z0-9]{4}$/.test(d.i) || sure1 && d.i !== air.page) return; known[k] = 1;
      function num(x) { return typeof x === "number" && isFinite(x) && x >= 0 ? x : 0; } function texts(x) { return Array.isArray(x) ? x.filter(function (t) { return typeof t === "string" && t.length <= 200; }).slice(0, 50) : []; }
      air = { by: from1, page: d.i, what: cut(d.w.replace(/\s+/g, " "), 300), since: num(d.t), born: num(d.t), until: num(d.u), short: d.x === 1, gone: 0, old: false, fed: Date.now() }; claimed = 0; halted = null; ended = false;
      function heard1(a, maybe) { return !Array.isArray(a) ? [] : a.slice(0, 300).filter(function (x) { return Array.isArray(x) && byUid[x[0]]; }).map(function (x) { return { uid: x[0], key: byUid[x[0]].key, show: !!x[1], maybe: maybe }; }); }
      if (Array.isArray(d.p) && Array.isArray(d.q) && Array.isArray(d.c) && able1()) { var byUid = {}, old1 = shared && shared.cfg.was; up.line.forEach(function (q) { byUid[q.uid] = q; });
        var M1 = d.m && typeof d.m === "object" ? d.m : {}, S1 = M1.o === 1 ? [] : texts(d.c[0]), W1 = unwish(d.c[5], S1, texts(d.c[1])); W1.movies = texts(M1.l).slice(0, num(M1.n)); W1.moviesF = texts(M1.F);
        shared = { filmed: num(M1.d), since: num(M1.s), cfg: { wish: W1, was: bare(), shows: S1, ads: texts(d.c[1]), movies: texts(M1.l), films: FILMS.indexOf(M1.e) >= 0 ? M1.e : 3, hold: HOLD.indexOf(M1.h) >= 0 ? M1.h : 1, every: has(MANY, d.c[2]) ? d.c[2] : 1, many: has(MANY, d.c[3]) ? d.c[3] : 2, order: d.c[4] === "order" ? "order" : "mixed" }, shown: num(d.n), plan: d.p.slice(0, 200).map(unpacked).filter(Boolean),
          items: heard1(d.q, false).concat(heard1(d.g, true)) }; held1(shared.cfg, old1); }
      paint();
    }

    /* ----- the station's page is gone: whoever is first in the order everybody shares takes over; those with the lists go before those with only the running order ----- */
    var claimed = 0, claimAt = 0, prepared = 0;
    function watch() {
      var now1 = Date.now(), have, c, wait1, slept = now1 - beat > rules.gap;
      if (slept && runs() && !me.closing) { putBy(false); air = shared = null; wake(); } beat = now1; tick(); // the computer was asleep: the line is gone too, even if the page hasn't been told yet
      if (catching) { if (!down && performance.now() - catching.at > rules.ask && performance.now() - catching.heard > 2500) settled(); return; }
      if (!air || down) return; if (!air.gone && !me && !same(air.by, CLIENT.name) && (!here(air.by) || !ranked(air.by))) { air.gone = now1; paint(); } if (!air.gone && !air.old) air.fed = now1;
      if (air.gone && (now1 - air.fed > rules.gap || now1 - air.gone > 60000 && !remains())) { air = shared = null; ended = true; return paint(); } // nobody has kept it going for too long to start it again unasked
      if (me || dead || !able1() || !air.gone && !air.short) return; if (lists.is().connected && !lists.is().ready && now1 - prepared > 30000) { prepared = now1; lists.pull().catch(function () {}); }
      have = stocked(shared ? shared.cfg : heardCfg()); if (air.gone ? now1 - air.gone < rules.grace || !have && !(shared && shared.plan.length) : !have) { claimAt = 0; return; }
      if (air.gone && !remains()) return;
      if (!claimAt) { c = runners().filter(ranked); wait1 = Math.max(0, c.indexOf(low(CLIENT.name))) * rules.step + (have ? 0 : c.length * rules.step + 1000); claimAt = now1 + wait1; }
      if (now1 >= claimAt && now1 - claimed > 10000) { claimed = now1; claimAt = 0; claiming = air.by; send1("took over the station from " + air.by); }
    }
    function remains() { return up.line.some(function (q, i) { return q.temp && same(q.by, air.by) || shared && shared.items.some(function (x) { return x.uid === q.uid; }); }); }

    /* ----- catching up: for the first seconds, and after a dropped connection, nothing here is sure. The knock for the wheel's list asks for the station as well:
       its page answers, and if it was stopped a moderator's page says so. CyTube also says the last 15 chat lines again. Only then is anything decided ----- */
    function wake() { catching = { at: performance.now(), heard: -1e9, asked: false }; }
    function putBy(quit) { rest = asIs(); rest.at = Math.min(rest.at, beat); rest.quit = quit; lose("", true); if (quit) keepQuit(); }
    function cutOff() { // the line dropped: this page is no station any more. What it had is put by
      var quit = lineOf("stop"); down = true; rejoin = false; catching = null; claiming = ""; clearTimeout(speak); out = out.filter(function (w) { var x = parse(w.msg); return !x || x.kind !== "air"; });
      if (me && (me.sure || me.back) && !me.over) putBy(quit); else if (me) lose(quit || me.closing ? "" : "The connection dropped before the station was on. Start it again."); paint();
    }
    function reconnected() { if (!down) cutOff(); down = false; rejoin = true; air = shared = halted = null; bits = {}; told = {}; wake(); paint(); }
    function kicked(d) { // CyTube lets each account in once: the page that comes last stays. This one is out, and goes on with nothing by itself
      var twice = /duplicate login/i.test(d && d.reason || ""), was = !!me || !!rest; dead = true; claiming = ""; if (me && twice) keepOn(); lose("", twice); rest = null; tabStore(KEY + "_tab", null); if (was && !twice) forget();
      if (was) note1 = twice ? "Your account came into the room on another page, so this page has stopped feeding the station." : "This page was put out of the room, so it has stopped feeding the station."; paint();
    }
    function record() { // the station this browser was before the page was loaded again
      var r = load(KEY + "_on", null); function obj(x) { return !!x && typeof x === "object"; }
      if (!obj(r) || !same(r.by, CLIENT.name) || !obj(r.cfg) || !Array.isArray(r.items) || !Array.isArray(r.plan) || !(r.at > 0)) return null; r.items = r.items.filter(obj); var was = {}; if (obj(r.cfg.was)) Object.keys(r.cfg.was).forEach(function (k) { var x = r.cfg.was[k]; if (obj(x) && typeof x.name === "string") was[k] = { name: x.name, lists: texts(x.lists) }; }); r.cfg = { wish: wishOf(r.cfg.wish, texts(r.cfg.shows), texts(r.cfg.ads), texts(r.cfg.movies)), was: was, shows: texts(r.cfg.shows), ads: texts(r.cfg.ads), movies: texts(r.cfg.movies), films: FILMS.indexOf(r.cfg.films) >= 0 ? r.cfg.films : 3, hold: HOLD.indexOf(r.cfg.hold) >= 0 ? r.cfg.hold : 1, every: has(MANY, r.cfg.every) ? r.cfg.every : 1, many: has(MANY, r.cfg.many) ? r.cfg.many : 2, order: r.cfg.order === "order" ? "order" : "mixed" }; r.quit = r.quit === true; return r;
    }
    function found(list) { // the same video under another number: if none has its old one any more, the room was started again and has numbered them anew. Otherwise somebody may have put it in themselves
      function has1(x) { var i = at(x.uid); return i >= 0 && up.line[i].key === x.key; } var anew = !list.some(has1), top = Math.max.apply(null, list.map(function (x) { return +x.uid || 0; }).concat(0)); // from the start, so not above the old ones
      return list.map(function (x) { var is = has1(x), q = is ? null : up.line.filter(function (l) { return l.key === x.key && l.temp && same(l.by, CLIENT.name); })[0]; return { uid: q ? q.uid : x.uid, key: x.key, show: !!x.show, due: +x.due || 0, maybe: !!x.maybe || !!q && (!anew || q.uid > top) }; });
    }
    function settled() {
      if (air && air.old && here(air.by) && !same(air.by, CLIENT.name) && canAsk() && !catching.asked) { catching.asked = true; catching.at = performance.now() - Math.max(0, rules.ask - 2500); return knock(); } // once more, to be sure
      var flag = !!rest, r = rest, k = named() && (!r || r.quit) ? record() : null; if (!r || k && k.page !== r.page && k.at > r.at) r = k; // stopped here, but another tab has started a new one since
      if (!flag) flag = tabLoad(KEY + "_tab") === "1";
      catching = rest = null; rejoin = false; if (r && !me && !dead && able1()) goOn(r, flag);
      if (!me && air && air.old && (same(air.by, CLIENT.name) || here(air.by) && canAsk())) air.gone = Date.now(); // chat says it runs, but its page doesn't
      paint();
    }
    function goOn(r, flag) { // only if nobody has stopped it, nobody else has it, and it hasn't been away for too long
      var was = !!air && same(air.by, CLIENT.name) && air.page === r.page, items = still1(found(r.items)), late = r.items.filter(function (x) { return x.due * 1000 > Date.now() - r.at + 120000; }), here1 = there(), mine;
      function end1(why, tellThem) { forget(); note1 = spares(why, items); sweep(items); if (tellThem) { bye = note1; send1("stopped the station"); } }
      if (halted) return end1(halted.out ? "" : halted.by + " stopped the station while this page was away.");
      if (air && !was) { forget(); note1 = same(air.by, CLIENT.name) ? "" : air.by + " runs the station now."; return; }
      if (r.quit) { mine = Date.now() - r.at > rules.gap; if (mine) items = still1(r.items); return end1("", was || !mine); } // after that long the room has long given it up, and may have had another one
      if (r.until && Date.now() > r.until) return end1("It has run for as long as you asked.", true);
      if (Date.now() - r.at > rules.gap) { forget(); air = shared = null; ended = true; return; }
      if (late.length && !still1(found(late)).length) return end1("Its videos were taken out of Up Next while this page was away, so the station stopped.", true);
      if (!items.length && !flag) return;
      me = mine = fresh(r.cfg); me.back = true; me.items = items; me.until = +r.until || 0; me.shown = +r.shown || 0; me.filmed = +r.filmed || 0; me.since = +r.since || 0; note1 = "";
      r.plan.map(unpacked).forEach(function (p) { if (!p || items.some(function (x) { return x.key === p.m.key; })) return; if (!here1[p.m.key]) return me.plan.push(p); var q = up.line.filter(function (l) { return l.key === p.m.key && l.temp && same(l.by, CLIENT.name); })[0]; if (q) me.items.push({ uid: q.uid, key: q.key, show: p.show, maybe: true }); }); // one of those had just been added when the line dropped, or the person put it in themselves
      send1("carries on with the station: " + what(me.cfg)); if (lists.is().connected) lists.pull().catch(function () {}).then(function () { if (me === mine) tick(); });
    }

    /* ----- the tab ----- */
    function usual() { var n = lists.names(), ad = /commerc|\bads?\b|advert|bumper|trailer|promo/i; if (own.shows || !n.length) return; own.ads = n.filter(function (x) { return ad.test(x); }).slice(0, 1); own.shows = n.filter(function (x) { return !ad.test(x); }).slice(-1); } // the first time: a list that sounds like ads is the breaks, another one the shows
    /* While nothing is on: Start, the search and the names of the columns stay on top, "Settings" stays at the bottom, and only the table between them scrolls. The introduction is there until "Got it", then behind "?" */
    var READ = "station_read", front = null, help1 = false, setOpen = false, words1 = "", MANY1 = 12, seekI = K.el("input"), seekX = button("ll-wipe", "", function () { seekI.value = words1 = ""; rowsAgain(); seekI.focus(); }, "Clear"), seekF = K.add(K.el("label", "ll-find1"), K.ic("find"), seekI, K.add(seekX, K.ic("close")));
    seekI.type = "text"; seekI.autocomplete = "off"; seekI.spellcheck = false; seekX.hidden = true; seekI.setAttribute("aria-label", "Search your lists");
    seekI.addEventListener("input", function () { words1 = seekI.value.trim(); rowsAgain(); }); seekI.addEventListener("keydown", function (e) { if (e.key === "Escape" && seekI.value) { e.preventDefault(); e.stopPropagation(); seekX.click(); } });
    function find1(n) { n = low(n); return low(words1).split(/\s+/).every(function (w) { return n.indexOf(w) >= 0; }); }
    function used1(n) { return PARTS.some(function (k) { return plays(k, n); }); }
    function ticked1() { // from MANY1 lists on, what is ticked stands first. Worked out when the tab is opened, so that nothing moves while somebody ticks
      front = bare(); lists.folders().forEach(function (f) { if (f.lists.some(used1)) front["f" + f.id] = 1; }); lists.names().forEach(function (n) { if (!lists.folderOf(n) && used1(n)) front["n" + n] = 1; });
    }
    function rowsNow() {
      if (lists.names().length < MANY1) return table(); var w = el("div", "ll-rows1"), a, b;
      if (words1) { a = table(null, true); if (!a.firstChild) a = el("p", "ll-hint", "No list has that in its name."); w.append(a); return w; }
      if (!front) ticked1(); a = table(function (k) { return has(front, k); }); b = table(function (k) { return !has(front, k); }); if (a.firstChild) w.append(a); if (b.firstChild) w.append(b); return w;
    }
    function rowsAgain() { seekX.hidden = !seekI.value; var w = box.querySelector(".ll-tbox"); if (!w) return; if (pressed1()) { waits = true; return; } w.textContent = ""; w.append(rowsNow()); w.scrollTop = 0; if (asks && !box.contains(asks.form)) asks = null; }
    function plan1(words, go, news) { // the tab while it can be started
      own.shows = own.shows || []; own.ads = own.ads || []; var n = lists.names().length, full = !me && !news && (help1 || !load(READ, 0)), top = el("div", "ll-top1" + (full ? " ll-full" : "")), w, h = K.add(el("div", "ll-pickhead"), n < MANY1 ? el("h3", "", "What plays as") : seekF, el("span", "", "Shows"), el("span", "", "Movies"), el("span", "", "Ads"));
      if (n < MANY1) seekI.value = words1 = ""; seekI.placeholder = "Search " + n + " lists"; seekX.hidden = !seekI.value;
      if (full) K.add(top, el("strong", "", "Turn the room into a TV station"), el("p", "", words), K.add(el("div", "ll-where"), go, button("ll-pill ll-got1", load(READ, 0) ? "Close" : "Got it", function () { store(READ, 1); help1 = false; paint(); focus1(".ll-q1"); })));
      else K.add(top, K.add(el("div", "ll-tophead"), el("strong", "", "TV station"), me ? null : button("ll-btn ll-q1", "?", function () { help1 = true; paint(); focus1(".ll-got1"); }, "What the station does"), go), news ? el("p", "", words) : null);
      if (note1) top.append(el("p", "ll-bad", note1)); box.append(top); if (me) return; K.add(box, h, K.add(el("div", "ll-tbox"), rowsNow()), settings1());
    }
    function focus1(s) { var b = box.querySelector(s); if (b) b.focus({ preventScroll: true }); }
    function settings1() { // one line that says what is set. Pressed, it opens in place
      var f = el("div", "ll-foot1"), ads = chosen(own, "ads").length, s1 = chosen(own, "shows").length, v1 = chosen(own, "movies").length, W = s1 || !v1 ? ["Show", " shows"] : ["Movie", " movies"], e1 = choose("every"), m1 = choose("many"), o1 = choose("order"), h1 = choose("hours"), f1 = choose("films"), k1 = choose("hold"), b, w;
      function every(x, w) { return "every " + (x === 1 ? low(w[0]) : x + w[1]); }
      b = K.add(button("ll-set1", "", function () { setOpen = !setOpen; paint(); if (setOpen) box.querySelector(".ll-foot1").scrollIntoView({ block: "nearest" }); }), el("span", "", "Settings"), el("b", "", ads ? MANY[own.many][0].replace(/ ad$/, "") + (own.many === 1 ? " ad after " : " ads after ") + every(own.every, W) : s1 && v1 ? "a movie after " + every(own.films, ["Show", " shows"]) : (own.hold === 1 ? "1 hour" : own.hold + " hours") + " ahead, " + (own.order === "order" ? "in order" : "shuffled")), K.ic("fwd"));
      b.setAttribute("aria-expanded", setOpen); f.append(b); if (!setOpen) return f; w = el("div", "ll-set2"); f.append(w);
      if (ads) K.add(w, chips("An ad break after every", [1, 2, 3].map(function (x) { return [x, x === 1 ? W[0] : x + W[1]]; }), e1[0], e1[1]), chips("Ads in a break", [1, 2, 3].map(function (x) { return [x, MANY[x][0]]; }), m1[0], m1[1]));
      if (s1 && v1) w.append(chips("A movie after every", FILMS.map(function (x) { return [x, x === 1 ? "Show" : x + " shows"]; }), f1[0], f1[1]));
      return K.add(w, chips("How far ahead it queues", [[1, "1 hour"], [3, "3 hours"]], k1[0], k1[1]), chips(W[0] === "Show" ? "Order of the shows" : "Order of the movies", [["mixed", "Shuffled"], ["order", "In order"]], o1[0], o1[1]), chips("It stops by itself", [[0, "Never"], [3, "After 3 hours"], [6, "After 6 hours"]], h1[0], h1[1])), f;
    }
    function chips(name, all, on, press) { var g = el("div", "ll-chips"); g.setAttribute("role", "group"); g.setAttribute("aria-label", name); all.forEach(function (x) { var b = button("ll-chip", x[1], function () { press(x[0]); keepOwn(); paint(); }); b.setAttribute("aria-pressed", !!on(x[0])); g.append(b); }); return K.add(el("div", "ll-group"), el("h3", "", name), g); }
    function choose(key) { return [function (x) { return own[key] === x; }, function (x) { own[key] = x; }]; }
    // the table: every folder and list once, with a box for each part it can play. A folder opens, so that single lists can be taken out of it
    var opened = bare();
    function off1(a, x) { var i = a.indexOf(x); if (i >= 0) a.splice(i, 1); }
    function plays(k, n) { if (own[k].indexOf(n) >= 0) return true; var f = lists.folderOf(n); return !!f && own[k + "F"].indexOf(f.id) >= 0 && !lists.bumped(n) && !others(k).some(function (o) { return own[o].indexOf(n) >= 0; }); }
    function shows1(f) { var l = f.lists.filter(function (n) { return !lists.bumped(n); }); return l.length ? l : f.lists; } // what counts as the whole group: not the list it plays before each video
    function pressFolder(k, f) { // all of it, or none if it was all of it
      var l = shows1(f), all = l.every(function (n) { return plays(k, n); }); off1(own[k + "F"], f.id); l.forEach(function (n) { off1(own[k], n); }); if (all) return; others(k).forEach(function (o) { off1(own[o + "F"], f.id); l.forEach(function (n) { off1(own[o], n); }); }); own[k + "F"].push(f.id);
    }
    function pressList(k, n) {
      var f = lists.folderOf(n), o = others(k), l = f ? shows1(f) : [], whole = !!f && own[k + "F"].indexOf(f.id) >= 0; if (!plays(k, n)) { o.forEach(function (x) { off1(own[x], n); }); if (!plays(k, n)) own[k].push(n); if (f && !whole && l.every(function (x) { return plays(k, x); })) { own[k] = own[k].filter(function (x) { return l.indexOf(x) < 0; }); own[k + "F"].push(f.id); o.forEach(function (x) { off1(own[x + "F"], f.id); }); } return; } // ticked one by one until none is left out: that is the whole folder, and it looks like it
      if (own[k].indexOf(n) >= 0) off1(own[k], n); if (whole) { off1(own[k + "F"], f.id); l.forEach(function (x) { if (x !== n && own[k].indexOf(x) < 0 && !o.some(function (y) { return own[y].indexOf(x) >= 0; })) own[k].push(x); }); } // the folder is no longer taken whole: its others stay, one by one
    }
    /* "Before each" stands under every show and movie: the same setting as in the three dots of a list or group, and pressed, the same question. It stays where it is while the tab is drawn anew */
    var asks = null;
    function asked(k) { return !!asks && asks.key === k; }
    function before(r, of, is, name, sub) {
      var k = of + " " + is, now1 = of === "list" ? lists.bumpOf(is) : lists.bumpSet("group", is), set0 = !now1 && lists.bumpSet(of, is) !== null, b; if (asked(k)) return r.append(asks.form);
      b = K.add(button("ll-before" + (sub ? " ll-picksub" : ""), "", function () {
        var f = frame.before(of, is, name, function (c) { return !!asks && asks.form === c; }, function (r) { var a = document.activeElement, at = asked(k) && (!a || a === body || f.contains(a)); if (asked(k)) asks = null; paint(); if (r && r.nodeType) { frame.show("lists"); r.querySelector("input").focus({ preventScroll: true }); return; } /* the database wants its key: that is asked there */ if (at) [].some.call(box.querySelectorAll(".ll-before"), function (x) { if (x.key === k) x.focus({ preventScroll: true }); return x.key === k; }); });
        asks = { key: k, form: f }; paint(); f.scrollIntoView({ block: "nearest" }); (f.querySelector("[aria-checked=true]") || f.go).focus({ preventScroll: true });
      }, "Before each for \u201C" + name + "\u201D: " + (now1 || "nothing")), el("span", "", now1 || set0 ? "Before each: " : "Before each"), now1 || set0 ? el("b", "", now1 || "nothing") : null, K.ic("fwd")); b.key = k; r.append(b);
    }
    function table(keep, seek) { // keep: only these. seek: what has the words of the search in its name, also a list inside a group
      var g = el("div", "ll-group"), AS = { shows: "As shows", movies: "As movies", ads: "As ads" };
      function box1(name, k, n, of, press) { // n of its lists play as that
        var b = button("ll-pickbox", "", function () { press(k); keepOwn(); paint(); }, AS[k] + ": " + name); b.setAttribute("role", "checkbox"); b.setAttribute("aria-checked", n && n === of ? "true" : n ? "mixed" : "false"); b.append(el("i", "ll-box")); if (n && n < of) b.append(el("small", "", n + " of " + of)); return b;
      }
      function line1(n, cls) { var r = K.add(el("div", "ll-pickrow" + cls), el("span", "ll-pickname", n)); PARTS.forEach(function (k) { r.append(box1(n, k, plays(k, n) ? 1 : 0, 1, function () { pressList(k, n); })); }); if (plays("shows", n) || plays("movies", n)) before(r, "list", n, n, !!cls); return r; }
      lists.folders().forEach(function (f) {
        if (!f.lists.length || keep && !keep("f" + f.id)) return; if (seek && !find1(f.name)) return f.lists.filter(find1).forEach(function (n) { g.append(line1(n, "")); }); var is = !!opened[f.id], b = K.add(button("ll-pickname", "", function () { opened[f.id] = !is; paint(); }), K.ic("fwd"), K.add(el("div"), el("span", "", f.name), el("small", "", count(f.lists.length, "list")))); b.setAttribute("aria-expanded", is);
        function part(k) { var l = shows1(f); return box1(f.name, k, l.filter(function (n) { return plays(k, n); }).length, l.length, function () { pressFolder(k, f); }); } var r = K.add.apply(null, [el("div", "ll-pickrow"), b].concat(PARTS.map(part))); if (shows1(f).some(function (n) { return plays("shows", n) || plays("movies", n); })) before(r, "group", f.id, f.name, true); g.append(r); if (is) f.lists.forEach(function (n) { g.append(line1(n, " ll-picksub")); });
      });
      lists.names().forEach(function (n) { if (!lists.folderOf(n) && !(keep && !keep("n" + n)) && !(seek && !find1(n))) g.append(line1(n, "")); }); return g;
    }
    function onAir() { return !!air && (!air.gone || Date.now() - air.gone < rules.grace + 40000); }
    var waits = false, pressed1 = pressing([box], function () { if (waits) paint(); });
    function paint() {
      if (!began) return; if (pressed1()) { waits = true; return; } waits = false; var on = onAir(), mine = runs(), can1 = able1(), rank1 = named() && CLIENT.rank >= need("WHO_CAN_RUN_THE_STATION"), l = lists.is(), y = box.scrollTop, words, a = mine ? ahead(me.items = still1(me.items)) : null, nx = up.line[at(up.cur) + 1], go = null, b; if (l.ready) usual();
      words = rest ? rest.quit ? "This page is off the line. The station stops as soon as it is back." : "This page lost its connection, so it adds nothing for now. It goes on when it is back, unless somebody has stopped the station or taken it over." : catching && !me && air && air.old ? "Asking the room whether the station is still on\u2026" : !on ? ended ? "The station stopped when everyone left." : air ? air.by + "\u2019s browser is gone and nobody could take over. What the station has queued still plays." : "Shows from saved lists, one after another, with ads between." + (!named() ? " Whether one is on, only people who are signed in are told." : can1 ? " This browser keeps it going while the page is open. If you leave, another moderator\u2019s page carries on." : " " + (need("WHO_CAN_RUN_THE_STATION") === 2 ? "A moderator can start it." : "Whoever this room allows can start it.")) :
        me ? "This browser is the station." : same(air.by, CLIENT.name) && !air.gone ? "Another page of yours runs it." : air.gone ? air.by + "\u2019s browser is gone. Another moderator\u2019s page takes over in a moment." : air.by + "\u2019s browser runs it.";
      if ((on || rest && !rest.quit) && rank1) go = button("ll-act ll-go", "Stop", function () { if (onAir() || rest) stop(); else paint(); }); // somebody else may have stopped it while this was pressed
      else if (can1 && l.ready) { go = button("ll-act ll-go ll-main", me ? "One moment\u2026" : "Start", start); go.disabled = !!me; } else if (can1) go = button("ll-act ll-go", l.connected ? "Getting your lists\u2026" : "Connect your lists first", function () { frame.show("lists"); });
      var held = [].indexOf.call(box.querySelectorAll("button"), document.activeElement), typing = document.activeElement === seekI && [seekI.selectionStart, seekI.selectionEnd], in1 = asks && asks.form.querySelector(".ll-ticks"), y1 = in1 ? in1.scrollTop : 0, plan = !on && can1 && l.ready && !rest, y2 = [".ll-tbox", ".ll-foot1"].map(function (s) { var x = box.querySelector(s); return x ? x.scrollTop : 0; }); box.textContent = ""; box.classList.toggle("ll-plan", plan); if (!plan) front = null;
      if (plan) plan1(words, go, ended || !!air); else { K.add(box, b = K.add(el("div", "ll-air"), el("strong", "", on ? "On the air" : "Turn the room into a TV station"), el("p", "", words)));
      if (on && air.what) b.append(el("p", "", air.what)); if (on && nx) b.append(el("p", "", "Next: " + nx.title));
      if (mine && !me.closing) b.append(el("p", "", a.n ? count(a.n, "video") + " queued, " + K.long(a.secs) + " ahead." + (stocked(me.cfg) ? "" : " There is a running order for " + (me.plan.length ? "about " + K.long(me.plan.reduce(function (s, p) { return s + secs1(p); }, 0)) + " more" : "nothing more") + ", because this browser isn\u2019t connected to the lists. Connect them, and it goes on for good.") : "Filling Up Next\u2026"));
      if (on && air.until) b.append(el("p", "", "It stops by itself at " + new Date(air.until).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) + ".")); if (note1) b.append(el("p", "ll-bad", note1)); if (go) b.append(go);
      }
      [".ll-tbox", ".ll-foot1"].forEach(function (s, i) { var x = box.querySelector(s); if (x) x.scrollTop = y2[i]; });
      if (asks && !box.contains(asks.form)) asks = null; // its row is gone, or the station is on
      if (typing && seekI.isConnected) { seekI.focus({ preventScroll: true }); seekI.setSelectionRange(typing[0], typing[1]); } else if (held >= 0 && (held = box.querySelectorAll("button")[held])) held.focus({ preventScroll: true }); if (in1) in1.scrollTop = y1; box.scrollTop = y; K.tabs.station.classList.toggle("ll-dot", on); K.heading(); quiet();
    }
    function quiet() { strip.hidden = !onAir() || !onTab("next") || cur() === "station"; if (!strip.hidden) strip.firstChild.textContent = air.gone ? "The station is changing hands" : "The station is on, run by " + (runs() ? "this browser" : air.by); }

    function listen() { // before the lists module does, so that a video is known here by the time that says whose it is
      if (!ON) return;
      after("playlist", relisted); after("delete", function () { if (me) { if (me.wait) me.wait = Math.min(me.wait, Date.now() + 1500); setTimeout(tick, 200); } });
      after("moveVideo", function (d) { if (me) { var ours = has(me.moving, d.from); delete me.moving[d.from]; me.items.forEach(function (x) { if (x.uid !== d.from) return; x.loose = x.lost = x.owed = false; if (ours) { x.sure1 = performance.now(); passed(x); } }); place1(); } });
      function passed(x) { if (up.missed(x.uid)) x.loose = x.owed = true; } // what was playing ended while the move was on its way: it is before what plays now, and has to go behind that. The two can be said in either order (see amiss)
      after("setCurrent", function (u) { var i = at(u); if (me) { me.items.forEach(function (x) { if (performance.now() - x.sure1 < 5000 && !has(me.moving, x.uid)) passed(x); }); place1(); } if (runs() && i >= 0 && me.items.some(function (x) { return x.uid === u; })) { played(up.line[i].key); keepOn(); } setTimeout(function () { tick(); if (onTab("station")) paint(); }, 200); });
    }
    function begin() {
      if (!ON) return; began = true;
      after("userLeave", function (d) { delete told[low(d.name)]; if (air && same(d.name, air.by) && !same(d.name, CLIENT.name)) { air.gone = Date.now(); paint(); setTimeout(paint, rules.grace + 41000); } });
      after("login", function (d) { if (d.success && !me && !catching) wake(); }); ["rank", "setPermissions", "login", "setUserRank"].forEach(function (k) { after(k, function () { if (me) me.wait = 0; setTimeout(paint, 200); }); });
      K.tab("station", "Station", "station", { box: box, title: function () { return "Station"; }, sub: function () { return onAir() ? "On the air" : "Off"; }, shown: function () { if (able1()) lists.fresh(); front = null; help1 = false; seekI.value = words1 = ""; paint(); } });
      K.add(strip, el("span"), button("ll-pill", "Station", function () { frame.show("station"); })); K.strip(strip); new MutationObserver(quiet).observe(body, { attributes: true, attributeFilter: ["data-ll-tab"] });
      lists.on(function (w) { if (w === "doc") { if (shared && !me) held1(shared.cfg); follow(); } if (w === "doc" || w === "busy") paint(); if (w === "doc") setTimeout(tick, 0); }); setInterval(watch, 1000); wake(); paint();
    }
    return { listen: listen, begin: begin, hear: hear, knocked: knocked, part: part1, unsent: unsent, cutOff: cutOff, reconnected: reconnected, joined: function () { rejoin = false; }, rejoining: function () { return rejoin; }, kicked: kicked, page: PAGE, rules: rules, start: start, stop: stop, own: own, state: function () { return { on: onAir(), by: air && air.by, gone: !!air && !!air.gone, old: !!air && air.old, page: air && air.page, ended: ended, asking: !!catching, away: !!rest, short: !!air && air.short, mine: !!me, sure: runs(), items: me ? me.items.slice() : [], ahead: me ? ahead(still1(me.items)) : null, plan: me ? me.plan.map(packed) : [], shared: shared && { plan: shared.plan.map(packed), items: shared.items.length, cfg: shared.cfg }, cfg: me && me.cfg, note: note1, busy: !!me && (!!me.job || Object.keys(me.moving).length > 0 || me.items.some(function (x) { return x.loose; })) }; } };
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
    if (m.kind === "air" && station.rejoining() && (seenLines[key] || d.time <= joinedAt) && rankOf(d.username, meta.modflair) >= need(RULE.air)) station.hear(d.username, m, d.time, true, true);
    if (seenLines[key]) return;
    seenLines[key] = 1; seenOrder.push(key); if (seenOrder.length > 200) delete seenLines[seenOrder.shift()];
    if (d.time <= joinedAt) return; // already read when this script started
    telling(d.time); newest = Math.max(newest, d.time);
    if (m.kind !== "odd" && m.kind !== "won") known[low(d.username)] = 1;
    var verdict = follow(d.username, meta.modflair, text, d.time);
    if (verdict === "fake" || verdict === "old") {
      var buf = id("messagebuffer"), end = buf.lastElementChild; draw(d); // CyTube draws nothing for people you ignore
      if (buf.lastElementChild !== end) tagFake(buf.lastElementChild, verdict === "old" ? "spun before you got here, not checked" : m.kind === "air" ? "typed by hand, not the station" : ""); }
    else if (window.LASTCHAT) LASTCHAT.time = Math.max(LASTCHAT.time, d.time);
    if (m.kind === "won" && waiting && waiting.won) { clearTimeout(waiting.timer); waiting = null; pump(); }
  };
  // private messages between copies of this script stay out of sight
  var pm = Callbacks.pm;
  Callbacks.pm = function (d) {
    var text = plain(d.msg);
    if (unlabel(text) === null) return pm(d);
    if (d.time) { telling(d.time); newest = Math.max(newest, d.time); }
    if (same(d.username, CLIENT.name)) receipt(text); else if (/^t/.test(unlabel(text))) station.part(d.username, text); else answerPart(d.username, text);
  };
  after("setUserMeta", function (d) { flipped(d.name, d.meta && d.meta.afk); });
  after("addUser", function (d) { away[low(d.name)] = { at: 0, was: !!(d.meta && d.meta.afk) }; });
  after("userLeave", function (d) { var k = low(d.name); delete known[k]; delete answered[k]; delete before[k]; delete turned[k]; dropJobs(d.name); });
  after("userlist", function (l) { away = bare(); l.forEach(function (u) { away[low(u.name)] = { at: 0, was: !!(u.meta && u.meta.afk) }; }); station.joined(); });
  after("disconnect", function () { station.cutOff(); if (waiting) clearTimeout(waiting.timer); waiting = null; dropJobs(); });
  after("kick", function (d) { station.kicked(d); });
  after("connect", function () { station.reconnected(); inStep = whole = vouched = false; since = 0; arrived = Date.now(); before = bare(); misses = 0; if (asking) clearTimeout(asking.timer); asking = null; askedAt = -1e9; setTimeout(function () { ask(); }, 2500); });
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
  $("#cs-motdsubmit").off("click").on("click", function () { clearTimeout(keepTimer); var text = untag($("#cs-motdtext").val()), all1 = S.REMEMBER_IN_MOTD && inStep ? withTag(text) : text + rooms.raw(CHANNEL.motd);
    if (rooms.any() && (all1.length > 20000 || rooms.raw(all1) === "")) return frame.kit.toast("That message is too long to save with this room\u2019s modes, so it wasn\u2019t saved. Shorten the message or delete a mode from Look."); socket.emit("setMotd", { motd: all1 }); });

  // the title without "Currently Playing:" in front of it
  function nowPlaying() { var t = id("currenttitle"); if (!t) return; t.textContent = t.title = t.textContent.replace(/^Currently Playing: /, ""); heads(); }
  after("changeMedia", nowPlaying);
  // poll results as bars
  function pollBars() {
    $("#pollwrap .well").each(function () {
      var b = $(this).find(".option > button"), total = 0;
      b.each(function () { total += parseInt(this.textContent, 10) || 0; if (!this.llSay) this.llSay = this.parentNode.textContent.slice(this.textContent.length).trim(); this.setAttribute("aria-label", this.llSay + ", " + this.textContent + (this.textContent === "1" ? " vote" : " votes")); });
      if (!this.querySelector(".ll-votes")) $(this).children("h3").after(el("span", "ll-votes"), el("i", "ll-break")); if (b.length) this.querySelector(".ll-votes").textContent = isNaN(parseInt(b[0].textContent, 10)) ? "" : count(total, "vote");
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
      wheel.close(); frame.shut(); ["ll", "ll-cards", "ll-no-side", "ll-full", "ll-rest"].forEach(function (c) { body.classList.remove(c); });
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
    var final = readable.filter(Boolean).pop(), then = joinedAt, later = null;
    for (var z = readable.length - 1; z >= 0; z--) if (readable[z]) { if (later) then = then && later.when && readable[z].when ? then - apart(readable[z].when, later.when) * 1000 : 0; later = readable[z]; later.time = then; } // about when each was said; 0 = can't tell
    buf.textContent = "";
    rows.forEach(function (r, i) {
      var x = readable[i], m = x && parse(x.text);
      if (!m) { buf.append(r); return; }
      if (m.kind === "no") { known[low(x.who)] = 1; note(x.who, { kind: "text", text: " says " + m.who + "'s spin didn't count" }); return; }
      if (m.kind === "odd" || rankOf(x.who, x.rank) < need(RULE[m.kind])) { buf.append(r); if (m.kind === "odd") tagFake(r); else if (m.kind === "air") tagFake(r, "typed by hand, not the station"); else whole = false; return; }
      if (m.kind !== "won") known[low(x.who)] = 1;
      if (has(LOOKS, m.kind)) { exact = x === final; setLook(m.kind, m.key, joinedAt || 1); exact = false; note(x.who, m); return; }
      if (m.kind === "air") { if (station.hear(x.who, m, x.time, true) === false) { buf.append(r); tagFake(r, "typed by hand, not the station"); } return; }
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
  up.listen(); station.listen(); lists.begin(); station.begin(); frame.begin(); if (S.LISTS) frame.invited(LINKED);
  CHANNEL.motd = CHANNEL.motd || ""; if (id("cs-motdtext")) id("cs-motdtext").value = untag(id("cs-motdtext").value);
  rooms.read(CHANNEL.motd); nowPlaying(); pollBars(); catchUp();
  var kept = tagged(CHANNEL.motd); if (kept) mergeLook(kept);
  heads(); wheel.refresh();
  if (window.SCROLLCHAT) scrollChat();
  setTimeout(function () { body.classList.add("ll-ready"); }, 400);
  if (named()) setTimeout(function () { ask(); }, 300);

  window.ROOM_THEME = window[ROOM_THEME_NAMES.old.page] = {
    wheel: wheel, lists: lists, station: station, plan: plan, faces: FACES, route: function (p, n, face) { return route(p, n, FACES[face || wface.now()]); }, angleAt: angleAt, under: under, parse: parse, lines: lines, spinLine: spinLine, sum: sum, switchLook: switchLook, ground: ground, accent: accent, rooms: rooms, frame: frame, panel: panel, sound: sound, prefs: prefs, address: address, moving: moving,
    state: function () { return { picks: titles(), by: picks.map(function (p) { return p.by; }), pending: pending.slice(), look: { mode: look.mode, over: look.over, ground: ground.now(), accent: accent.now(), face: wface.now() }, spin: spin, inStep: inStep, unsure: unsure(), whole: whole, asking: !!asking, lookAt: lookAt, known: Object.keys(known), results: results.slice() }; }
  };
})();
