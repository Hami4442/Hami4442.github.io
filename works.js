// Shared content for all three drafts. Edit here once and every draft updates.
// m = media file name in /media (m.mp4 loop + m.jpg still). No m = text-only tile until a still is added.
window.SITE = {
  name: "Tom Hamilton",
  role: "Video Editor",
  sub: "Reality · Documentary · True Crime · Sports · AI Generative Video",
  email: "hami2@comcast.net",
  phone: "845.661.1974",
  location: "Mahopac, NY — remote available",
  bio: "Senior video editor with 20+ years cutting broadcast-ready television for VH1, MTV, TLC, Discovery, ID, WE tv, CBS, PBS, ABC, NBC, Nickelodeon, Nat Geo, Food Network and ESPN. Fast-turnaround reality, documentary, unscripted, scripted and sports — with a focus on pacing, tone and story clarity under tight deadlines. Now also building AI generative work alongside traditional edits.",
  tools: [
    ["Edit", "Avid Media Composer, Adobe Premiere Pro, DaVinci Resolve"],
    ["Motion & Graphics", "After Effects, Photoshop, Blender (3D)"],
    ["Specialties", "Sound design, multi-cam, color correction, broadcast delivery"],
    ["Emerging", "AI generative video (Kling, Seedance, Magnific and others) · AI-assisted workflows with Claude, connected directly to DaVinci Resolve (MCP): editing, graphics, sound and music edits, delivery QC, media management, prompt and shot design, and web design"],
    ["Education", "Center for the Media Arts, NY — Television Technology · SUNY Stony Brook — M.A. Music"]
  ],
  // "Additional Skills" block in the end-credits roll
  extra: [
    ["Motion Graphics & Design", "Show opens, title sequences, in-show graphics, lower thirds and info graphics · After Effects, Boris FX, Sapphire, Photoshop, Illustrator · Blender: 3D blockouts and camera moves for AI-finished shots · Full graphics package for an Annenberg Foundation CD project"],
    ["Camera & Field", "Shooter and camera assistant (Betacam, DigiBeta) · Interviews, B-roll, corporate · Interview lighting setup, field sound, drone"],
    ["Photography & Real Estate", "Stills · Real estate photo and video"],
    ["Studio, Live & On-Site", "On-site same-day edits for live events · Studio setup and breakdown, live switching, podcast production from setup and recording through the edit"],
    ["Music", "M.A. in Music — a trained ear behind music edits, pacing and sound design"]
  ]
};

// networks for the scrolling banner
window.NETS = ["VH1", "MTV", "TLC", "Discovery+", "CBS", "PBS", "ABC", "NBC", "Lifetime", "Nickelodeon", "TV One", "Discovery", "Investigation Discovery", "HGTV", "WE tv", "Oxygen", "Sundance Channel", "A&E", "Nat Geo", "History", "Food Network", "Travel Channel", "Cooking Channel", "ESPN", "USA Network", "NHL Network", "Science Channel", "Versus", "Big Ten Network", "WWE"];

window.CATS = ["Reality", "True Crime", "Docs & News", "Sports", "Music & Food", "AI Generative", "Corporate"];

window.WORKS = [
  // featured: f = layout weight (1 = full width, 2 = half, 3 = third)
  { t: "AI Generative Reel", net: "Demo 2026", cat: "AI Generative", v: "1254088244", m: "ai_reel", feat: 2 },
  { t: "Blockout to Final", net: "Blender + AI 2026", cat: "AI Generative", v: "1257637503", m: "ai_blender", feat: 2 },
  { t: "Love & Hip Hop: Atlanta S13", net: "VH1", cat: "Reality", v: "1247092523", m: "lhh", feat: 2 },
  { t: "90 Day Fiancé: Happily Ever After — Tell All EP 211", net: "TLC", cat: "Reality", v: "254665781", m: "hea211", feat: 2 },
  { t: "Homicide Hunter EP 508", net: "Investigation Discovery", cat: "True Crime", v: "253492956", m: "hh508", feat: 3 },
  { t: "Love After Lockup: Clint & Tracie", net: "WE tv", cat: "Reality", v: "552515337", m: "lal1", feat: 3 },

  { t: "90 Day Fiancé: Colt & Larissa", net: "TLC", cat: "Reality", v: "556899218", m: "t_colt" },
  { t: "Black Ink Crew: Compton", net: "VH1", cat: "Reality", v: "555394442", m: "t_bic" },
  { t: "Before the 90 Days: Courtney & Antonio — Flamenco", net: "TLC", cat: "Reality", v: "552413493", m: "b90d" },
  { t: "90 Day Fiancé: Pillow Talk — Kenneth & Armando", net: "TLC", cat: "Reality", v: "556914208", m: "t_ptka" },
  { t: "Love After Lockup: Clint & Tracie — The Call", net: "WE tv", cat: "Reality", v: "552414512", m: "lal2" },
  { t: "Unexpected: Chloe & Max", net: "TLC", cat: "Reality", v: "555412755", m: "t_unexp" },
  { t: "BAD INK EP 15", net: "A&E", cat: "Reality", v: "123510967", m: "t_badink" },
  { t: "My Crazy Obsession — Strongest Family in the World", net: "TLC", cat: "Reality", v: "558599818", m: "t_family" },
  { t: "Before the 90 Days: Courtney & Antonio — Goodbye", net: "TLC", cat: "Reality", v: "343130662", m: "b90d_goodbye" },

  { t: "Murder Chose Me EP 101", net: "Investigation Discovery", cat: "True Crime", v: "555395502", m: "t_mcm" },
  { t: "Snapped: Killer Couples — Hawkins & Hanson", net: "Oxygen", cat: "True Crime", v: "555401030", m: "t_snap" },
  { t: "Homicide Hunter EP 408", net: "Investigation Discovery", cat: "True Crime", v: "119852121", m: "t_hh408" },
  { t: "True Life: Crime", net: "MTV", cat: "True Crime", v: "1250948728", m: "t_truelife" },
  { t: "Homicide Hunter EP 503", net: "Investigation Discovery", cat: "True Crime", v: "252056769", m: "t_hh503" },
  { t: "Homicide Hunter EP 513", net: "Investigation Discovery", cat: "True Crime", v: "1250948622", m: "t_hh513" },

  { t: "Nightline — Sugar Daddy, with Martin Bashir", net: "ABC", cat: "Docs & News", v: "552621604", m: "nightline" },
  { t: "Mickey Kross Pétanque", net: "ABC", cat: "Docs & News", v: "559201078", m: "mickey" },
  { t: "Wild Transport", net: "A&E", cat: "Docs & News", v: "122152670", m: "wild" },
  { t: "Doomsday Preppers", net: "Nat Geo", cat: "Docs & News", v: "558723066", m: "t_doom" },
  { t: "Punkin Chunkin", net: "Discovery", cat: "Docs & News", v: "558723887", m: "t_punkin" },
  { t: "Fish Tank Kings", net: "Nat Geo", cat: "Docs & News", v: "552569568", m: "t_ftk" },

  { t: "SPARQ Rating National Championship", net: "ESPN2", cat: "Sports", v: "116801796", m: "sparq" },
  { t: "U.S. Open — Djokovic SOT Bump", net: "USA Network", cat: "Sports", v: "552633204", m: "djokovic" },
  { t: "Forever B1G EP 6", net: "Big Ten Network", cat: "Sports", v: "1250948703", m: "t_b1g6" },
  { t: "Tour de France & Cyclysm Sunday Open", net: "Versus", cat: "Sports", v: "552624176", m: "tdf" },
  { t: "Cyclysm Sundays — David Miller Profile", net: "Versus", cat: "Sports", v: "552631867", m: "cyclysm" },
  { t: "NHL Network — Voices: Doc Emrick", net: "NHL Network", cat: "Sports", v: "559201597", m: "t_emrick" },
  { t: "The B1G Moments — Sebastian Elney", net: "Big Ten", cat: "Sports", v: "1168972129", m: "t_elney" },

  { t: "X Games Festival — Green Day: Geek Stink Breath", net: "ESPN", cat: "Music & Food", v: "1162863833", m: "greenday" },
  { t: "X Games Festival — Green Day: Basket Case", net: "ESPN", cat: "Music & Food", v: "552632214", m: "t_xgames" },
  { t: "United States of Bacon — LA", net: "Destination America", cat: "Music & Food", v: "120890637", m: "usob" },
  { t: "Kingsford BBQ Championships", net: "Versus", cat: "Music & Food", v: "552631713", m: "t_bbq" },
  { t: "MTV's The Seven — Show Open", net: "MTV", cat: "Music & Food", v: "552627829", m: "seven", feat: 3 },

  // AI tiles parked until there are enough pieces for a full board (clips stay in /media)
  /*
  { t: "Golden Gunfight", net: "AI Generative", cat: "AI Generative", local: "ai_reel_720.mp4", m: "ai_gun" },
  { t: "Firelight Stallion", net: "AI Generative", cat: "AI Generative", local: "ai_reel_720.mp4", m: "ai_horse" },
  { t: "Noir Leaper", net: "AI Generative", cat: "AI Generative", local: "ai_reel_720.mp4", m: "ai_noir" },
  { t: "Ring of Fire", net: "AI Generative", cat: "AI Generative", local: "ai_reel_720.mp4", m: "ai_fire" },
  { t: "Summit", net: "AI Generative", cat: "AI Generative", local: "ai_reel_720.mp4", m: "ai_mouse" },
  { t: "Diver's Treasure", net: "AI Generative", cat: "AI Generative", local: "ai_reel_720.mp4", m: "ai_skate" },
  */

  { t: "Jazz Pharmaceuticals", net: "Corporate", cat: "Corporate", v: "1169017846", m: "t_jazz" },
  { t: "LSW Chauffeured Transportation Spot", net: "Corporate", cat: "Corporate", v: "1250946802", m: "t_lsw" }
];

window.CREDITS = [
  ["VH1 / MTV", "Love & Hip Hop: Atlanta (S11–13, Run It Back) · Black Ink Crew (New York, Compton) · True Life / Crime · The Seven · MTV's Top 20 Under 25 · CMT Made"],
  ["TLC / Discovery+ — 90 Day Fiancé & its spin-offs, 2017–present", "90 Day Fiancé · Before the 90 Days · Happily Ever After? · The Other Way · The Single Life · Pillow Talk · The Other Way: Pillow Talk · Bares All · 90 Day Diaries · What Now? · Foody Call · The Hunt for Love — Season 2 Tell All · Clip Shows · Tell Alls across the franchise"],
  ["TLC", "My Crazy Obsession · Unexpected (incl. Tell All)"],
  ["WE tv", "Love After Lockup (2018–2019) · 20/20 on WE"],
  ["Discovery / ID / Oxygen / Science", "Homicide Hunter (S3–5) · Murder Chose Me · Snapped: Killer Couples · Punkin Chunkin (2011, 2013) · Focus Earth with Bob Woodruff (Planet Green)"],
  ["ABC / A&E / Nat Geo", "20/20 · Nightline · World News Tonight · Bad Ink · Wild Transport · Doomsday Preppers · Fish Tank Kings"],
  ["Lifetime / Sundance / Travel / HGTV / History", "Million Dollar Shoppers · Love/Lust (S1–2) · Extreme Tours · Stuff Rich People Like (pilot) · Deserving Design · America Eats"],
  ["Food Network / Cooking Channel / Destination America", "Titans of Taste (3 one-hour specials) · Roker on the Road — segments for Roker Productions · Easy Chinese: San Francisco · United States of Bacon"],
  ["CBS — Eye on People (CBS cable)", "60 Minutes More (90 eps) · CBS Classics (27 eps) · Things People Do — re-cut classic CBS stories with new wraps"],
  ["PBS", "The NewsHour with Jim Lehrer — news segments"],
  ["Nickelodeon · TV One · Metro · Syndication", "Splash TV (15 eps) · Decorate My Place (6 half-hour eps) · Kiss and Tell · Maury — segments & packages (3 sweeps periods) · The Montel Williams Show — features & roll-ins"],
  ["Sports", "ESPN — X Games · Latin X Games · EXPN Invitationals · ESPN2 — World TeamTennis (2 seasons) · SPARQ Championship · NBC — Gorge Games · ABC — Red Bull X-Fighters · USA — US Open Tennis · OLN / Versus (2000–2008) — Tour de France · PBR · NHL · America's Cup · Universal Sports — Tour of Missouri · Tour of Pennsylvania · NHL Network — Voices · Big Ten — Forever B1G · B1G Moments · WWE — segments & color"],
  ["Corporate", "Hudson Global · Pfizer · Revlon · Annenberg Foundation · Benjamin Moore · Canon · Martha Stewart (promos) · Pepsi · IBM · Dun & Bradstreet · Gartner · Jazz Pharmaceuticals · LSW Chauffeured Transportation"]
];

// Shared player: Vimeo embed for broadcast work, local file for the AI reel.
// Network note: Vimeo only loads when a tile is clicked.
window.openPlayer = function (w) {
  let box = document.getElementById("player");
  if (!box) {
    box = document.createElement("div");
    box.id = "player";
    box.innerHTML = '<div class="pl-in"><button class="pl-x" aria-label="Close">×</button><div class="pl-frame"></div><div class="pl-cap"></div></div>';
    document.body.appendChild(box);
    const close = () => {
      if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(() => {});
      box.classList.remove("on"); box.querySelector(".pl-frame").innerHTML = "";
    };
    box._close = close;
    const subscribe = fr => ["ended", "finish", "timeupdate", "playProgress"].forEach(ev =>
      fr.contentWindow && fr.contentWindow.postMessage(JSON.stringify({ method: "addEventListener", value: ev }), "https://player.vimeo.com"));
    box._subscribe = subscribe;
    // Close automatically when a Vimeo video finishes (Vimeo's postMessage API — no extra script).
    window.addEventListener("message", e => {
      if (!/^https:\/\/player\.vimeo\.com$/.test(e.origin)) return;
      let d = e.data; try { if (typeof d === "string") d = JSON.parse(d); } catch (_) { return; }
      const fr = box.querySelector(".pl-frame iframe");
      if (!d || !fr || e.source !== fr.contentWindow) return;
      if (d.event === "ready") subscribe(fr);
      const pct = d.data && (d.data.percent != null ? d.data.percent : (d.data.duration ? d.data.seconds / d.data.duration : 0));
      const done = d.event === "ended" || d.event === "finish" ||
        ((d.event === "timeupdate" || d.event === "playProgress") && d.data && (pct >= 0.998 || (d.data.duration && d.data.duration - d.data.seconds < 0.3)));
      if (done && !box._closing) { box._closing = true; setTimeout(() => { box._closing = false; close(); }, 600); }
    });
    box.addEventListener("click", e => { if (e.target === box || e.target.classList.contains("pl-x")) close(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
  }
  if (!w.v && !w.local) return; // video link not added yet
  const f = box.querySelector(".pl-frame");
  if (w.v) {
    f.innerHTML = '<iframe src="https://player.vimeo.com/video/' + w.v + (w.h ? '?h=' + w.h + '&' : '?') + 'autoplay=1&title=0&byline=0&portrait=0" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>';
    const fr = f.querySelector("iframe");
    fr.addEventListener("load", () => [300, 1500, 4000].forEach(t => setTimeout(() => box._subscribe(fr), t)));
    box.querySelector(".pl-cap").innerHTML = w.net + " — " + w.t + ' · <a href="https://vimeo.com/' + w.v + (w.h ? '/' + w.h : '') + '" target="_blank" rel="noopener">open on Vimeo ↗</a>';
  } else {
    f.innerHTML = '<video src="media/' + w.local + '" controls autoplay playsinline></video>';
    f.querySelector("video").addEventListener("ended", () => setTimeout(box._close, 600));
    box.querySelector(".pl-cap").textContent = w.t + " — AI generative reel";
  }
  box.classList.add("on");
};

window.PLAYER_CSS = `
#player{position:fixed;inset:0;background:rgba(0,0,0,.92);display:flex;align-items:center;justify-content:center;opacity:0;pointer-events:none;transition:opacity .4s;z-index:100;padding:16px}
#player.on{opacity:1;pointer-events:auto}
.pl-in{width:min(1200px,100%);position:relative}
.pl-frame{aspect-ratio:16/9;background:#000;transform:scale(.96);transition:transform .5s cubic-bezier(.2,.8,.2,1)}
#player.on .pl-frame{transform:none}
.pl-frame iframe,.pl-frame video{width:100%;height:100%;border:0;display:block}
.pl-x{position:absolute;top:-44px;right:0;background:none;border:0;color:#fff;font-size:34px;cursor:pointer;line-height:1}
.pl-cap{color:#bbb;font:13px/1.4 "Avenir Next","Helvetica Neue",sans-serif;margin-top:12px;letter-spacing:.04em}
.pl-cap a{color:#fff}`;
