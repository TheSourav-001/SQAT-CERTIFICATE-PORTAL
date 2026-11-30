/* =============================================================================
   SQAT — "Ship It Clean": first-person SQA engineer story loop (hero card art)
   Software Quality Assurance & Testing Club, Dept. of Software Engineering, DIU
   Pure SVG + CSS animation. No images, no libraries, no network. White + blue,
   2D cartoon, first-person view: you are the SQA engineer at the desk.

   ONE LOOP (default 40 s), 8 scenes:
     01 Requirement Review      02 Test Case Design        03 Manual & Exploratory Testing
     04 Bug Reporting           05 Retest & Closure        06 Test Automation
     07 CI/CD & Regression      08 Release Sign-off  (SQAT Verified, rocket launch)

   USAGE (plain HTML):
     <section id="hero"></section>
     <script src="sqat-hero-loop.js" data-target="#hero" data-fill="true"
       data-captions="false" data-duration="40"></script>
   API: SqatHeroLoop.mount({ target, fill, captions, duration }); SqatHeroLoop.destroy();
        SqatHeroLoop.build(opts) -> { svg, css }
   ============================================================================= */
(function (root) {
  'use strict';
  var sc = typeof document !== 'undefined' ? document.currentScript : null;
  function attr(n, d) { return sc && sc.getAttribute(n) != null ? sc.getAttribute(n) : d; }

  var C = {
    b900: '#1E3A8A', b700: '#1D4ED8', b600: '#2563EB', b500: '#3B82F6', b400: '#60A5FA', b300: '#93C5FD', b200: '#BFDBFE', b100: '#DBEAFE', b50: '#EFF6FF',
    ink: '#0F172A', slate: '#64748B', line: '#CBD5E1', red: '#EF4444', red2: '#FEE2E2', green: '#16A34A', green2: '#DCFCE7', amber: '#F59E0B', amber2: '#FEF3C7', skin: '#F4C7A1', skin2: '#B9835A'
  };
  var FONT = "Inter,'Segoe UI',system-ui,-apple-system,sans-serif", MONO = "ui-monospace,'SFMono-Regular',Menlo,Consolas,monospace";

  function f(n) { return (Math.round(n * 100) / 100).toString(); }
  function kn(a) { return String(a).replace('.', '_'); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }

  function build(opts) {
    opts = opts || {};
    var KF = {};
    var CAP = opts.labels || ['Requirement Review', 'Test Case Design', 'Manual & Exploratory Testing', 'Bug Reporting', 'Retest & Closure', 'Test Automation', 'CI/CD & Regression', 'Release Sign-off'];

    /* ---------- keyframe registry (percent of the loop) ---------- */
    function reg(n, stops) { KF[n] = stops; return n; }
    function V(a, b) {
      var n = 'v' + kn(a) + '_' + kn(b);
      if (!KF[n]) {
        var s = [];
        if (a <= 0.01) s.push([0, 'opacity:1']); else { s.push([0, 'opacity:0']); s.push([Math.max(0.01, a - 0.8), 'opacity:0']); s.push([a, 'opacity:1']); }
        if (b >= 99.99) s.push([100, 'opacity:1']); else { s.push([Math.max(a + 0.02, b - 0.8), 'opacity:1']); s.push([b, 'opacity:0']); s.push([100, 'opacity:0']); }
        KF[n] = s;
      }
      return n;
    }
    function P(a, b) {
      var n = 'p' + kn(a) + '_' + kn(b);
      if (!KF[n]) KF[n] = [[0, 'opacity:0;transform:scale(.6)'], [a, 'opacity:0;transform:scale(.6)'], [a + 1.2, 'opacity:1;transform:scale(1.07)'], [a + 2, 'opacity:1;transform:scale(1)'], [b - 0.8, 'opacity:1;transform:scale(1)'], [b, 'opacity:0;transform:scale(.9)'], [100, 'opacity:0;transform:scale(.9)']];
      return n;
    }
    function an(cls, inner, pop) { return '<g class="an ' + cls + (pop ? ' pop' : '') + '">' + inner + '</g>'; }
    function R(x, y, w, h, r, fill, stroke, sw) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' : '') + '/>'; }
    function T(x, y, s, size, fill, o) {
      o = o || {};
      return '<text x="' + x + '" y="' + y + '" font-family="' + (o.mono ? MONO : FONT) + '" font-size="' + size + '" font-weight="' + (o.w || 600) + '" fill="' + fill + '" text-anchor="' + (o.a || 'start') + '"' + (o.extra || '') + '>' + esc(s) + '</text>';
    }
    function tick(x, y, c, s) { s = s || 1; return '<path transform="translate(' + x + ' ' + y + ') scale(' + s + ')" d="M-9 0l6 7 12 -14" stroke="' + c + '" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; }
    function cross(x, y, c, s) { s = s || 1; return '<path transform="translate(' + x + ' ' + y + ') scale(' + s + ')" d="M-8 -8l16 16M8 -8l-16 16" stroke="' + c + '" stroke-width="4.5" fill="none" stroke-linecap="round"/>'; }
    function bugIcon(s, col) {
      col = col || C.red;
      return '<g transform="scale(' + s + ')"><g stroke="' + col + '" stroke-width="3" stroke-linecap="round"><path d="M-16 -8l-14 -8M-17 4l-16 0M-16 16l-14 9M16 -8l14 -8M17 4l16 0M16 16l14 9M-6 -22l-5 -10M6 -22l5 -10"/></g>' +
        '<ellipse cx="0" cy="2" rx="17" ry="22" fill="' + col + '"/><circle cx="0" cy="-20" r="10" fill="' + col + '"/><circle cx="-4" cy="-22" r="3" fill="#fff"/><circle cx="4" cy="-22" r="3" fill="#fff"/><circle cx="-4" cy="-22" r="1.3" fill="' + C.ink + '"/><circle cx="4" cy="-22" r="1.3" fill="' + C.ink + '"/>' +
        '<path d="M-17 0h34M-15 12h30" stroke="#fff" stroke-width="2.5" opacity=".6"/></g>';
    }

    /* ======================================================================
       PERSISTENT ROOM: wall, poster, desk, monitor frame, keyboard, hands
       ====================================================================== */
    var room = '';
    room += '<rect width="1600" height="900" fill="url(#sqWall)"/>';
    /* poster */
    room += '<g transform="translate(60 120) rotate(-2)">' + R(0, 0, 210, 290, 14, '#fff', C.b300, 4) + R(14, 14, 182, 150, 10, C.b100) +
      '<g transform="translate(105 88)"><circle r="46" fill="#fff" stroke="' + C.b600 + '" stroke-width="7"/><path d="M33 33l30 30" stroke="' + C.b600 + '" stroke-width="10" stroke-linecap="round"/><g transform="translate(0 2)">' + bugIcon(.75, C.b600) + '</g></g>' +
      T(105, 206, 'SQAT', 44, C.b700, { a: 'middle', w: 800 }) + T(105, 232, 'Software Quality', 17, C.slate, { a: 'middle' }) + T(105, 254, 'Assurance & Testing', 17, C.slate, { a: 'middle' }) + R(60, 266, 90, 6, 3, C.b400) + '</g>';
    /* clock */
    room += '<g transform="translate(1470 150)"><circle r="56" fill="#fff" stroke="' + C.b300 + '" stroke-width="6"/><g stroke="' + C.b300 + '" stroke-width="4" stroke-linecap="round"><path d="M0 -44v8M0 36v8M-44 0h8M36 0h8"/></g>' +
      '<path d="M0 0V-28" stroke="' + C.b900 + '" stroke-width="5" stroke-linecap="round"/><g class="sqclock"><path d="M0 0V-38" stroke="' + C.b600 + '" stroke-width="3.5" stroke-linecap="round"/></g><circle r="5" fill="' + C.b900 + '"/></g>';
    /* plant */
    room += '<g transform="translate(1500 700)"><path d="M-34 0h68l-10 -80h-48z" fill="' + C.b400 + '" stroke="' + C.b900 + '" stroke-width="4" stroke-linejoin="round"/><g class="sqplant"><g fill="#34D399" stroke="#047857" stroke-width="3"><path d="M0 -80Q-50 -120 -44 -190Q-6 -150 0 -80Z"/><path d="M0 -80Q44 -130 38 -200Q4 -150 0 -80Z"/><path d="M0 -80Q-14 -150 4 -220Q22 -150 0 -80Z"/></g></g></g>';
    /* desk */
    room += '<path d="M0 700H1600V900H0Z" fill="' + C.b200 + '"/><path d="M0 700H1600V716H0Z" fill="' + C.b300 + '"/><path d="M0 716H1600" stroke="' + C.b900 + '" stroke-width="3" opacity=".25"/>';
    /* mug */
    room += '<g transform="translate(200 744)"><path d="M-26 0h52l-6 -54h-40z" fill="#fff" stroke="' + C.b900 + '" stroke-width="4" stroke-linejoin="round"/><path d="M26 -40q22 4 16 22q-4 12 -20 12" stroke="' + C.b900 + '" stroke-width="4" fill="none"/>' + R(-18, -36, 36, 8, 4, C.b400) +
      '<path class="sqsteam" d="M-6 -62q-8 -12 0 -22t0 -18" stroke="' + C.b300 + '" stroke-width="4" fill="none" stroke-linecap="round"/><path class="sqsteam d2" d="M8 -62q-8 -12 0 -22t0 -18" stroke="' + C.b300 + '" stroke-width="4" fill="none" stroke-linecap="round"/></g>';
    /* monitor */
    room += R(250, 78, 1100, 616, 30, '#fff', C.b900, 6) + R(268, 96, 1064, 580, 18, C.b100) +
      '<path d="M700 694h200l24 40H676z" fill="#E2E8F0" stroke="' + C.b900 + '" stroke-width="5" stroke-linejoin="round"/>';
    /* keyboard */
    room += '<g transform="translate(800 790)"><path d="M-290 -40H290L330 56H-330Z" fill="#fff" stroke="' + C.b900 + '" stroke-width="5" stroke-linejoin="round"/>';
    for (var kr = 0; kr < 3; kr++) for (var kc = 0; kc < 14; kc++) room += '<rect x="' + (-262 + kc * 38 - kr * 6) + '" y="' + (-24 + kr * 24) + '" width="30" height="16" rx="4" fill="' + (kc % 5 === 0 ? C.b300 : C.b100) + '"/>';
    room += '</g>';
    /* mouse + pad */
    room += '<rect x="1020" y="740" width="230" height="130" rx="22" fill="' + C.b300 + '" opacity=".55"/>';

    /* ======================================================================
       SCREEN SCENES (coordinates 1020 x 520)
       ====================================================================== */
    var S = '';

    /* ---- S1 requirement review (0 - 12.5) ---- */
    var hl = reg('hl1', [[0, 'transform:scaleX(0)'], [4, 'transform:scaleX(0)'], [6, 'transform:scaleX(1)'], [12.5, 'transform:scaleX(1)'], [100, 'transform:scaleX(1)']]);
    S += an(V(0, 12.5),
      R(0, 0, 1020, 520, 0, C.b50) + R(110, 54, 800, 372, 20, '#fff', C.b200, 3) + R(140, 84, 96, 36, 18, C.b100) + T(188, 109, 'REQ-12', 19, C.b700, { a: 'middle', w: 700 }) +
      T(140, 176, 'Login with email and password', 36, C.ink, { w: 800 }) +
      T(140, 238, 'User enters email and password', 26, C.slate, { w: 500 }) + T(140, 288, 'Valid user opens the dashboard', 26, C.slate, { w: 500 }) +
      '<g class="an ol ' + hl + '"><rect x="132" y="306" width="540" height="46" rx="8" fill="#FDE68A"/></g>' + T(140, 340, 'Password rules: ???', 26, C.ink, { w: 700 }) +
      an(P(6.4, 12.5), R(600, 366, 330, 92, 20, '#fff', C.b600, 4) + '<path d="M650 458l-22 26l46 -26z" fill="#fff" stroke="' + C.b600 + '" stroke-width="4" stroke-linejoin="round"/>' + R(640, 454, 36, 8, 0, '#fff') +
        T(765, 404, 'What if the password', 22, C.b700, { a: 'middle', w: 700 }) + T(765, 436, 'is empty?', 22, C.b700, { a: 'middle', w: 700 }), true));

    /* ---- S2 test case design (12.5 - 25) ---- */
    var rows = [['TC-01', 'Valid email + valid password', 'Opens dashboard'], ['TC-02', 'Wrong password', 'Error message shown'], ['TC-03', 'Empty email and password', 'Validation message'], ['TC-04', 'Password length 7 vs 8 (boundary)', '7 rejected, 8 accepted']];
    var s2 = R(0, 0, 1020, 520, 0, C.b50) + T(60, 62, 'Test cases: Login', 32, C.ink, { w: 800 }) + R(60, 88, 900, 50, 12, C.b600) + T(88, 121, 'ID', 20, '#fff', { w: 700 }) + T(210, 121, 'Scenario', 20, '#fff', { w: 700 }) + T(630, 121, 'Expected result', 20, '#fff', { w: 700 });
    rows.forEach(function (r, i) {
      var t0 = 13.4 + i * 1.9;
      s2 += an(V(t0, 25), R(60, 146 + i * 66, 900, 58, 10, i % 2 ? C.b50 : '#fff', C.b200, 2) + T(88, 183 + i * 66, r[0], 22, C.b700, { w: 800, mono: 1 }) + T(210, 183 + i * 66, r[1], 22, C.ink, { w: 600 }) + T(630, 183 + i * 66, r[2], 22, C.slate, { w: 500 }));
    });
    [['Boundary value', 60, 200, 21], ['Equivalence partitioning', 276, 290, 22.2], ['Positive / negative', 582, 230, 23.4]].forEach(function (c) {
      s2 += an(P(c[3], 25), R(c[1], 428, c[2], 46, 23, C.b100, C.b300, 2) + T(c[1] + c[2] / 2, 459, c[0], 20, C.b700, { a: 'middle', w: 700 }), true);
    });
    S += an(V(12.5, 25), s2);

    /* ---- S3 manual & exploratory testing (25 - 37.5) ---- */
    var spin = reg('spin3', [[0, 'transform:rotate(0)'], [100, 'transform:rotate(36000deg)']]);
    var flash = reg('flash3', [[0, 'opacity:0'], [34, 'opacity:0'], [34.2, 'opacity:.45'], [35.4, 'opacity:0'], [100, 'opacity:0']]);
    var s3 = R(0, 0, 1020, 520, 0, C.b50) + R(30, 30, 380, 460, 20, '#fff', C.b200, 3) + T(60, 80, 'Test run', 28, C.ink, { w: 800 });
    var tcs = [['TC-01', 'Valid login', 27.6], ['TC-02', 'Wrong password', 29.6], ['TC-03', 'Empty fields', 34.6], ['TC-04', 'Boundary 7 / 8', 0]];
    tcs.forEach(function (t, i) {
      var y = 140 + i * 82;
      s3 += R(52, y - 34, 336, 66, 14, C.b50) + T(74, y - 2, t[0], 22, C.b700, { w: 800, mono: 1 }) + T(74, y + 22, t[1], 18, C.slate, { w: 500 }) + '<circle cx="354" cy="' + (y - 2) + '" r="20" fill="#fff" stroke="' + C.line + '" stroke-width="3"/>';
    });
    s3 += an(V(27.6, 37.5), '<circle cx="354" cy="138" r="20" fill="' + C.green2 + '" stroke="' + C.green + '" stroke-width="3"/>' + tick(354, 138, C.green, .8)) +
      an(V(29.6, 37.5), '<circle cx="354" cy="220" r="20" fill="' + C.green2 + '" stroke="' + C.green + '" stroke-width="3"/>' + tick(354, 220, C.green, .8)) +
      an(V(31, 34.6), '<g transform="translate(354 302)"><g class="an ol ' + spin + '" style="animation-duration:calc(var(--sq-d) / 60)"><path d="M0 -20a20 20 0 1 1 -20 20" stroke="' + C.b500 + '" stroke-width="5" fill="none" stroke-linecap="round"/></g></g>') +
      an(V(34.6, 37.5), '<circle cx="354" cy="302" r="20" fill="' + C.red2 + '" stroke="' + C.red + '" stroke-width="3"/>' + cross(354, 302, C.red, .85));
    /* login form */
    s3 += R(450, 30, 540, 460, 20, '#fff', C.b200, 3) + T(480, 92, 'Sign in', 34, C.ink, { w: 800 }) +
      R(480, 120, 480, 58, 12, C.b50, C.b200, 2) + T(500, 157, 'Email', 22, C.slate, { w: 500 }) + R(480, 200, 480, 58, 12, C.b50, C.b200, 2) + T(500, 237, 'Password', 22, C.slate, { w: 500 }) +
      an(V(26, 30.8), R(482, 122, 476, 54, 10, '#fff') + T(500, 157, 'student@diu.edu.bd', 22, C.ink, { w: 600 }) + R(482, 202, 476, 54, 10, '#fff') + T(500, 240, '••••••••', 24, C.ink, { w: 700 })) +
      '<rect id="sqSubmit" x="480" y="290" width="480" height="62" rx="14" fill="' + C.b600 + '"/>' + T(720, 330, 'Submit', 26, '#fff', { a: 'middle', w: 700 }) +
      '<rect class="an ' + flash + '" width="1020" height="520" fill="' + C.red + '"/>';
    s3 += an(P(34.2, 37.5), R(450, 30, 540, 460, 20, C.red2, C.red, 4) + T(720, 250, '500', 110, C.red, { a: 'middle', w: 900 }) + T(720, 316, 'App crashed', 34, '#B91C1C', { a: 'middle', w: 800 }) + T(720, 362, 'Empty password was not handled', 22, '#B91C1C', { a: 'middle', w: 500 }), true);
    S += an(V(25, 37.5), s3);

    /* ---- S4 bug report (37.5 - 50) + S5 retest (50 - 60) + kanban (37.5 - 60.5) ---- */
    var s4 = R(0, 0, 1020, 520, 0, C.b50) + R(30, 20, 640, 300, 18, '#fff', C.b200, 3) + T(58, 66, 'Bug report', 28, C.ink, { w: 800 }) + R(214, 40, 110, 36, 18, C.red2) + T(269, 65, 'BUG-101', 18, '#B91C1C', { a: 'middle', w: 800, mono: 1 });
    [['Title', 'Login crashes on empty password', 38.4], ['Steps', 'Open Login, leave fields empty, Submit', 39.8], ['Expected', 'Validation message', 41.2], ['Actual', 'App crashes (500)', 42.6]].forEach(function (r, i) {
      s4 += an(V(r[2], 50), T(58, 112 + i * 40, r[0], 17, C.slate, { w: 600 }) + T(168, 112 + i * 40, r[1], 22, C.ink, { w: 600 }));
    });
    s4 += an(P(44, 50), R(58, 262, 150, 42, 21, C.red2, C.red, 2) + T(133, 291, 'Severity: High', 18, '#B91C1C', { a: 'middle', w: 800 }), true) +
      an(P(45.4, 50), R(226, 262, 190, 42, 21, C.b100, C.b300, 2) + R(238, 272, 24, 22, 4, C.b400) + T(330, 291, 'screenshot.png', 18, C.b700, { a: 'middle', w: 600 }), true);
    s4 += R(700, 20, 290, 300, 18, '#fff', C.b200, 3) + T(724, 66, 'Status', 18, C.slate, { w: 600 }) +
      an(V(38, 42), R(724, 82, 140, 44, 22, C.red2) + T(794, 112, 'New', 22, '#B91C1C', { a: 'middle', w: 800 })) +
      an(V(42, 50), R(724, 82, 170, 44, 22, C.amber2) + T(809, 112, 'Assigned', 22, '#B45309', { a: 'middle', w: 800 })) +
      an(V(42.6, 50), '<circle cx="754" cy="196" r="24" fill="' + C.b400 + '"/><circle cx="754" cy="190" r="9" fill="#fff"/><path d="M738 212q16 -16 32 0" fill="#fff"/>' + T(796, 190, 'Developer', 20, C.ink, { w: 700 }) + T(796, 214, 'working on fix', 17, C.slate, { w: 500 }));
    S += an(V(37.5, 50), s4);
    /* S5 retest */
    var s5 = R(0, 0, 1020, 520, 0, C.b50) + R(30, 20, 640, 300, 18, '#fff', C.b200, 3) + T(58, 66, 'Retest: TC-03 Empty fields', 28, C.ink, { w: 800 }) +
      R(58, 96, 584, 56, 12, C.b50, C.b200, 2) + T(78, 132, 'Password', 22, C.slate, { w: 500 }) + R(58, 176, 584, 56, 12, C.b600) + T(350, 212, 'Submit', 24, '#fff', { a: 'middle', w: 700 }) +
      an(P(52.4, 60), R(58, 246, 584, 56, 14, C.green2, C.green, 3) + tick(92, 274, C.green, .9) + T(120, 282, 'Please enter your password', 24, '#166534', { w: 700 }), true) +
      R(700, 20, 290, 300, 18, '#fff', C.b200, 3) + T(724, 66, 'Status', 18, C.slate, { w: 600 }) +
      an(V(50, 52), R(724, 82, 140, 44, 22, C.b100) + T(794, 112, 'Fixed', 22, C.b700, { a: 'middle', w: 800 })) +
      an(V(52, 56), R(724, 82, 150, 44, 22, C.amber2) + T(799, 112, 'Retest', 22, '#B45309', { a: 'middle', w: 800 })) +
      an(V(56, 60.5), R(724, 82, 150, 44, 22, C.green2) + T(799, 112, 'Closed', 22, '#166534', { a: 'middle', w: 800 })) +
      an(P(56.2, 60.5), '<g transform="translate(850 210) rotate(-12)"><rect x="-96" y="-34" width="192" height="68" rx="10" fill="none" stroke="' + C.green + '" stroke-width="6"/>' + T(0, 14, 'CLOSED', 40, C.green, { a: 'middle', w: 900 }) + '</g>', true) +
      an(P(54.2, 56.4), '<g transform="translate(346 210)"><g fill="' + C.b400 + '"><circle cx="-40" cy="-30" r="8"/><circle cx="46" cy="-24" r="6"/><circle cx="0" cy="-54" r="7"/><circle cx="52" cy="22" r="8"/><circle cx="-50" cy="24" r="6"/></g></g>', true);
    S += an(V(50, 60.5), s5);
    /* kanban (shared) */
    var kc = reg('kcard', [[0, 'transform:translateX(0)'], [41.4, 'transform:translateX(0)'], [42.6, 'transform:translateX(196px)'], [51, 'transform:translateX(196px)'], [52.2, 'transform:translateX(392px)'], [53.6, 'transform:translateX(392px)'], [54.8, 'transform:translateX(588px)'], [56.4, 'transform:translateX(588px)'], [57.6, 'transform:translateX(784px)'], [100, 'transform:translateX(784px)']]);
    var kb = '';
    ['New', 'Assigned', 'Fixed', 'Retest', 'Closed'].forEach(function (l, i) {
      kb += R(30 + i * 196, 340, 188, 170, 14, '#fff', C.b200, 2) + T(124 + i * 196, 372, l, 20, C.b700, { a: 'middle', w: 800 }) + '<path d="M' + (46 + i * 196) + ' 384h156" stroke="' + C.b100 + '" stroke-width="3"/>';
    });
    kb += '<g class="an ' + kc + '">' + R(40, 400, 168, 84, 12, C.red2, C.red, 2) + '<g transform="translate(76 442)">' + bugIcon(.55) + '</g>' + T(112, 450, 'BUG-101', 20, '#B91C1C', { w: 800, mono: 1 }) +
      an(V(57.6, 60.5), R(40, 400, 168, 84, 12, C.green2, C.green, 2) + tick(76, 442, C.green, .9) + T(112, 450, 'BUG-101', 20, '#166534', { w: 800, mono: 1 })) + '</g>';
    S += an(V(37.5, 60.5), kb);

    /* ---- S6 automation (60 - 75) ---- */
    var s6 = R(0, 0, 1020, 520, 0, C.b50) + R(30, 20, 470, 480, 18, '#0B1B3A') + R(30, 20, 470, 40, 18, '#16294F') + '<circle cx="56" cy="40" r="7" fill="#EF4444"/><circle cx="80" cy="40" r="7" fill="#F59E0B"/><circle cx="104" cy="40" r="7" fill="#22C55E"/>';
    s6 += an(V(60.8, 75), T(54, 100, '$ npx playwright test', 20, '#E2E8F0', { mono: 1, w: 600 })) + an(V(62, 75), T(54, 134, 'Running 4 tests with 4 workers', 18, '#94A3B8', { mono: 1, w: 500 }));
    [['TC-01 valid login', 63], ['TC-02 wrong password', 64.2], ['TC-03 empty fields', 65.4], ['TC-04 boundary 7 / 8', 66.6]].forEach(function (t, i) {
      s6 += an(V(t[1], 75), tick(64, 186 + i * 44, '#4ADE80', .8) + T(88, 192 + i * 44, t[0], 20, '#E2E8F0', { mono: 1, w: 500 }));
    });
    var pg = reg('pgbar', [[0, 'transform:scaleX(0)'], [61, 'transform:scaleX(0)'], [68, 'transform:scaleX(1)'], [100, 'transform:scaleX(1)']]);
    s6 += R(54, 380, 422, 14, 7, '#1E3A8A') + '<g class="an ol ' + pg + '"><rect x="54" y="380" width="422" height="14" rx="7" fill="#60A5FA"/></g>' +
      an(V(68, 75), T(54, 440, '4 passed (3.2s)', 22, '#4ADE80', { mono: 1, w: 700 }));
    s6 += R(530, 20, 460, 230, 18, '#fff', C.b200, 3) + T(556, 64, 'API tests (Postman style)', 22, C.ink, { w: 800 });
    [['POST /login', '200 OK', C.green2, '#166534', 66.4], ['POST /login (empty)', '400 Bad Request', C.amber2, '#B45309', 67.8], ['GET /profile', '401 Unauthorized', C.b100, C.b700, 69.2]].forEach(function (r, i) {
      s6 += an(V(r[4], 75), T(556, 118 + i * 50, r[0], 18, C.slate, { mono: 1, w: 600 }) + R(780, 94 + i * 50, 186, 36, 18, r[2]) + T(873, 119 + i * 50, r[1], 17, r[3], { a: 'middle', w: 800 }));
    });
    s6 += R(530, 270, 460, 230, 18, '#fff', C.b200, 3) + T(556, 314, 'Cross-browser run', 22, C.ink, { w: 800 });
    [['Chrome', 69.6], ['Firefox', 70.6], ['Edge', 71.6]].forEach(function (b, i) {
      s6 += R(556 + i * 142, 340, 126, 92, 16, C.b50, C.b200, 2) + T(619 + i * 142, 374, b[0], 18, C.ink, { a: 'middle', w: 700 }) + an(P(b[1], 75), tick(619 + i * 142, 410, C.green, .9), true);
    });
    S += an(V(60, 75), s6);

    /* ---- S7 CI/CD + regression (75 - 87.5) ---- */
    var s7 = R(0, 0, 1020, 520, 0, C.b50) + T(60, 76, 'Pipeline: main', 32, C.ink, { w: 800 }) + R(330, 46, 120, 40, 20, C.b100) + T(390, 73, 'Running', 19, C.b700, { a: 'middle', w: 800 });
    s7 += '<path d="M90 240H930" stroke="' + C.line + '" stroke-width="10" stroke-linecap="round"/>';
    var gl = reg('gline', [[0, 'transform:scaleX(0)'], [76, 'transform:scaleX(0)'], [86, 'transform:scaleX(1)'], [100, 'transform:scaleX(1)']]);
    s7 += '<g class="an ol ' + gl + '"><path d="M90 240H930" stroke="' + C.green + '" stroke-width="10" stroke-linecap="round"/></g>';
    var nodes = [['Build', 76.4], ['Unit', 78], ['Integration', 79.6], ['Regression', 82.6], ['Performance', 84.2], ['Security', 85.6]];
    nodes.forEach(function (n, i) {
      var x = 90 + i * 168;
      s7 += '<circle cx="' + x + '" cy="240" r="50" fill="#fff" stroke="' + C.b300 + '" stroke-width="5"/>' + T(x, 334, n[0], 20, C.ink, { a: 'middle', w: 700 }) +
        an(V(n[1], 87.5), '<circle cx="' + x + '" cy="240" r="50" fill="' + C.green2 + '" stroke="' + C.green + '" stroke-width="5"/>' + tick(x, 240, C.green, 1.2));
    });
    /* regression bug catch */
    s7 += an(P(80.2, 82.4), '<circle cx="426" cy="240" r="58" fill="none" stroke="' + C.red + '" stroke-width="6" stroke-dasharray="10 8"/><g transform="translate(426 160)">' + bugIcon(.9) + '</g>' + T(426, 360, 'Regression caught', 20, '#B91C1C', { a: 'middle', w: 800 }), true);
    /* performance chart + security shield */
    s7 += R(60, 392, 430, 110, 16, '#fff', C.b200, 2) + T(84, 428, 'Regression suite', 20, C.ink, { w: 800 }) + an(V(82.8, 87.5), T(84, 466, 'All checks passed', 20, '#166534', { w: 700 }) + tick(440, 450, C.green, 1.1)) +
      R(520, 392, 440, 110, 16, '#fff', C.b200, 2) + T(544, 428, 'Load test', 20, C.ink, { w: 800 });
    var chart = reg('chartln', [[0, 'stroke-dashoffset:520'], [83.2, 'stroke-dashoffset:520'], [85.6, 'stroke-dashoffset:0'], [100, 'stroke-dashoffset:0']]);
    s7 += '<polyline class="an ' + chart + '" points="544,478 600,468 650,452 700,458 750,440 800,444 850,430 900,432 940,426" fill="none" stroke="' + C.b500 + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="520"/>' +
      an(P(85.2, 87.5), '<g transform="translate(880 372)"><path d="M0 -28l26 10v18c0 18 -12 28 -26 34c-14 -6 -26 -16 -26 -34v-18z" fill="' + C.b600 + '" stroke="' + C.b900 + '" stroke-width="3"/>' + tick(0, 4, '#fff', .9) + '</g>', true) +
      an(V(86, 87.5), R(500, 46, 200, 40, 20, C.green2) + T(600, 73, 'All gates passed', 19, '#166534', { a: 'middle', w: 800 }));
    S += an(V(75, 87.5), s7);

    /* ---- S8 release sign-off (87.5 - 98) ---- */
    var circ = 2 * Math.PI * 100;
    var arc = reg('donut', [[0, 'stroke-dashoffset:' + f(circ)], [88.2, 'stroke-dashoffset:' + f(circ)], [91, 'stroke-dashoffset:' + f(circ * 0.02)], [100, 'stroke-dashoffset:' + f(circ * 0.02)]]);
    var s8 = R(0, 0, 1020, 520, 0, C.b50) + '<g transform="translate(220 200)"><circle r="100" fill="none" stroke="' + C.b100 + '" stroke-width="30"/><circle class="an ' + arc + '" r="100" fill="none" stroke="' + C.b600 + '" stroke-width="30" stroke-linecap="round" stroke-dasharray="' + f(circ) + '" transform="rotate(-90)"/>' +
      T(0, 12, '98%', 56, C.ink, { a: 'middle', w: 900 }) + T(0, 42, 'Pass rate', 20, C.slate, { a: 'middle', w: 600 }) + '</g>';
    [['Defects closed', '12 / 12', 88.6], ['Automation coverage', '91%', 89.4], ['Open critical bugs', '0', 90.2]].forEach(function (m, i) {
      s8 += an(V(m[2], 98), R(440, 50 + i * 112, 540, 92, 18, '#fff', C.b200, 3) + T(472, 106 + i * 112, m[0], 24, C.slate, { w: 600 }) + T(948, 108 + i * 112, m[1], 40, C.b700, { a: 'end', w: 900 }));
    });
    s8 += '<rect x="440" y="394" width="540" height="72" rx="16" fill="' + C.b600 + '"/>' + T(710, 441, 'Approve release', 28, '#fff', { a: 'middle', w: 800 }) +
      an(V(91.4, 98), R(440, 394, 540, 72, 16, C.green) + tick(600, 430, '#fff', 1.2) + T(722, 441, 'Approved', 28, '#fff', { a: 'middle', w: 800 })) +
      an(P(92.4, 98), '<g transform="translate(220 400)"><circle r="76" fill="#fff" stroke="' + C.b600 + '" stroke-width="6"/><circle r="64" fill="none" stroke="' + C.b300 + '" stroke-width="3" stroke-dasharray="6 6"/>' + tick(0, -22, C.b600, 1.6) + T(0, 24, 'SQAT', 26, C.b900, { a: 'middle', w: 900 }) + T(0, 48, 'VERIFIED', 16, C.b700, { a: 'middle', w: 800, extra: ' letter-spacing="2"' }) + '</g>', true);
    S += '<g class="sq-s8">' + an(V(87.5, 98), s8) + '</g>';

    /* cursor (on screen) */
    var cur = reg('cursor', [[0, 'transform:translate(760px,300px)'], [5, 'transform:translate(640px,330px)'], [11, 'transform:translate(800px,360px)'], [14, 'transform:translate(200px,250px)'], [22, 'transform:translate(500px,420px)'], [26, 'transform:translate(700px,150px)'], [28.5, 'transform:translate(700px,230px)'], [33.5, 'transform:translate(720px,320px)'], [36, 'transform:translate(900px,200px)'], [40, 'transform:translate(300px,150px)'], [47, 'transform:translate(700px,300px)'], [52, 'transform:translate(280px,420px)'], [57, 'transform:translate(850px,450px)'], [61, 'transform:translate(400px,400px)'], [70, 'transform:translate(700px,300px)'], [76, 'transform:translate(560px,160px)'], [88, 'transform:translate(700px,420px)'], [91.2, 'transform:translate(700px,462px)'], [97, 'transform:translate(700px,462px)'], [100, 'transform:translate(760px,300px)']]);
    var cursor = '<g class="an ' + cur + '"><path d="M0 0L0 34L9 26L15 40L22 37L16 24L28 24Z" fill="#fff" stroke="' + C.ink + '" stroke-width="2.5" stroke-linejoin="round"/></g>';
    var ripple = an(V(33.8, 34.8), '<circle cx="720" cy="320" r="30" fill="none" stroke="' + C.b600 + '" stroke-width="4"/>') + an(V(91.3, 92.2), '<circle cx="700" cy="462" r="30" fill="none" stroke="#fff" stroke-width="4"/>');

    var screen = '<g transform="translate(290 120)" clip-path="url(#sqClip)">' + R(0, 0, 1020, 520, 0, '#fff') + S + ripple + cursor + '</g>';

    /* ======================================================================
       OVERLAYS OUTSIDE THE SCREEN: bug creature, developer, robot arm, rocket
       ====================================================================== */
    var ov = '';
    ov += an(P(34.5, 40), '<g transform="translate(1240 250)"><g class="sqwig"><g transform="scale(2.1)">' + bugIcon(1) + '</g></g></g>', true);
    /* developer (slides in) */
    var dev = reg('devin', [[0, 'transform:translateX(320px)'], [37.6, 'transform:translateX(320px)'], [38.8, 'transform:translateX(0)'], [59.2, 'transform:translateX(0)'], [60.4, 'transform:translateX(320px)'], [100, 'transform:translateX(320px)']]);
    ov += '<g class="an ' + dev + '"><g transform="translate(1470 560)">' +
      '<path d="M-70 140V50Q-70 0 -20 0H20Q70 0 70 50V140Z" fill="' + C.b400 + '" stroke="' + C.b900 + '" stroke-width="5" stroke-linejoin="round"/><circle cx="0" cy="-34" r="40" fill="' + C.skin + '" stroke="' + C.skin2 + '" stroke-width="4"/>' +
      '<path d="M-42 -40Q-40 -86 0 -84Q42 -86 42 -40Q22 -62 0 -60Q-22 -62 -42 -40Z" fill="#1F2937"/><path d="M-48 -34Q-52 -90 0 -92Q52 -90 48 -34" fill="none" stroke="' + C.b900 + '" stroke-width="8" stroke-linecap="round"/><rect x="-56" y="-44" width="16" height="28" rx="7" fill="' + C.b900 + '"/><rect x="40" y="-44" width="16" height="28" rx="7" fill="' + C.b900 + '"/>' +
      '<circle cx="-14" cy="-32" r="4" fill="' + C.ink + '"/><circle cx="14" cy="-32" r="4" fill="' + C.ink + '"/><path d="M-10 -16q10 8 20 0" stroke="' + C.skin2 + '" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      '<path d="M-96 150L-60 90H60L96 150Z" fill="#E2E8F0" stroke="' + C.b900 + '" stroke-width="5" stroke-linejoin="round"/><g class="sqdevtype"><rect x="-30" y="100" width="60" height="6" rx="3" fill="' + C.b400 + '"/></g>' +
      '</g></g>';
    ov += an(P(39.4, 43.4), '<g transform="translate(1490 440)">' + R(-70, -48, 140, 48, 16, '#fff', C.b600, 3) + T(0, -16, 'On it!', 22, C.b700, { a: 'middle', w: 800 }) + '</g>', true);
    ov += an(P(50, 53), '<g transform="translate(1490 440)">' + R(-70, -48, 140, 48, 16, C.green2, C.green, 3) + T(0, -16, 'Fixed!', 22, '#166534', { a: 'middle', w: 800 }) + '</g>', true);
    /* robot arm */
    var arm = reg('armin', [[0, 'transform:translateY(-520px)'], [60, 'transform:translateY(-520px)'], [61.6, 'transform:translateY(-120px)'], [73.4, 'transform:translateY(-120px)'], [75, 'transform:translateY(-520px)'], [100, 'transform:translateY(-520px)']]);
    ov += '<g class="an ' + arm + '"><g transform="translate(1290 0)"><rect x="-14" y="-40" width="28" height="330" rx="10" fill="' + C.b300 + '" stroke="' + C.b900 + '" stroke-width="5"/><rect x="-22" y="-40" width="44" height="14" rx="6" fill="' + C.b900 + '"/>' +
      '<circle cx="0" cy="290" r="30" fill="' + C.b600 + '" stroke="' + C.b900 + '" stroke-width="5"/><circle cx="0" cy="290" r="10" fill="#fff"/>' +
      '<g class="sqtap"><path d="M-18 316h12v40h-12zM6 316h12v40h-12z" fill="' + C.b700 + '" stroke="' + C.b900 + '" stroke-width="4" stroke-linejoin="round"/><path d="M-24 350l12 18M24 350l-12 18" stroke="' + C.b900 + '" stroke-width="5" stroke-linecap="round"/></g>' +
      R(-120, 120, 100, 40, 20, '#fff', C.b600, 3) + T(-70, 148, 'AUTO', 20, C.b700, { a: 'middle', w: 900 }) + '</g></g>';
    /* rocket */
    var rk = reg('rocket', [[0, 'transform:translate(0,0);opacity:0'], [93.4, 'transform:translate(0,0);opacity:0'], [94, 'transform:translate(0,0);opacity:1'], [95, 'transform:translate(0,-10px);opacity:1'], [98.6, 'transform:translate(0,-900px);opacity:1'], [98.7, 'transform:translate(0,-900px);opacity:0'], [100, 'transform:translate(0,0);opacity:0']]);
    ov += '<g class="an ' + rk + '"><g transform="translate(800 420)"><g class="sqflame"><path d="M-18 78Q0 150 18 78Z" fill="#F59E0B"/><path d="M-9 78Q0 118 9 78Z" fill="#FDE68A"/></g>' +
      '<path d="M0 -110Q46 -40 38 70H-38Q-46 -40 0 -110Z" fill="#fff" stroke="' + C.b900 + '" stroke-width="6" stroke-linejoin="round"/><circle cx="0" cy="-20" r="20" fill="' + C.b200 + '" stroke="' + C.b900 + '" stroke-width="5"/>' +
      '<path d="M-38 40L-72 90L-38 76Z M38 40L72 90L38 76Z" fill="' + C.b600 + '" stroke="' + C.b900 + '" stroke-width="5" stroke-linejoin="round"/><path d="M-4 -110Q0 -130 0 -130Q0 -130 4 -110Z" fill="' + C.b600 + '"/></g></g>';
    /* tagline */
    ov += an(P(93.6, 98.2), T(800, 66, 'Quality is not an act. It is a habit.', 36, C.b900, { a: 'middle', w: 800 }), true);

    /* ======================================================================
       HANDS (first person)
       ====================================================================== */
    function hand(isLeft) {
      var s = '<path d="M-80 160L-58 40Q-54 14 -28 12H44Q70 14 72 40L96 160Z" fill="' + C.b600 + '" stroke="' + C.b900 + '" stroke-width="5" stroke-linejoin="round"/><path d="M-62 60H78" stroke="#fff" stroke-width="12" opacity=".9"/>' +
        '<ellipse cx="6" cy="2" rx="68" ry="42" fill="' + C.skin + '" stroke="' + C.skin2 + '" stroke-width="4"/>';
      for (var i = 0; i < 4; i++) s += '<g class="' + (i % 2 ? 'sqf1' : 'sqf2') + '"><rect x="' + (-54 + i * 28) + '" y="-60" width="22" height="48" rx="11" fill="' + C.skin + '" stroke="' + C.skin2 + '" stroke-width="4"/></g>';
      return s;
    }
    var hands = '<g transform="translate(640 800)"><g class="sqtypeh">' + hand(true) + '</g></g>' +
      '<g transform="translate(1136 810)"><g class="sqmouseh"><path d="M-44 20Q-44 -40 0 -44Q44 -40 44 20Q44 70 0 76Q-44 70 -44 20Z" fill="#fff" stroke="' + C.b900 + '" stroke-width="5"/><path d="M0 -44V6M-44 6H44" stroke="' + C.b900 + '" stroke-width="3"/>' +
      '<path d="M-70 170L-40 40Q-34 10 -6 8H40Q70 10 74 40L98 170Z" fill="' + C.b600 + '" stroke="' + C.b900 + '" stroke-width="5" stroke-linejoin="round"/><ellipse cx="4" cy="2" rx="58" ry="40" fill="' + C.skin + '" stroke="' + C.skin2 + '" stroke-width="4"/>' +
      '<g class="sqf2"><rect x="-28" y="-44" width="22" height="44" rx="11" fill="' + C.skin + '" stroke="' + C.skin2 + '" stroke-width="4"/></g><g class="sqf1"><rect x="-2" y="-46" width="22" height="46" rx="11" fill="' + C.skin + '" stroke="' + C.skin2 + '" stroke-width="4"/></g></g></g>';

    /* captions */
    var caps = '';
    if (opts.captions !== false) {
      CAP.forEach(function (c, i) {
        var a = i === 0 ? 0 : [0, 12.5, 25, 37.5, 50, 60, 75, 87.5][i], b = [12.5, 25, 37.5, 50, 60, 75, 87.5, 98][i];
        var w = 70 + c.length * 13.2;
        caps += an(V(a, b), R(30, 22, w, 52, 26, '#fff', C.b300, 3) + '<circle cx="58" cy="48" r="16" fill="' + C.b600 + '"/>' + T(58, 54, String(i + 1), 18, '#fff', { a: 'middle', w: 800 }) + T(84, 56, c, 23, C.b900, { w: 700 }));
      });
    }

    var svg = '<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Animated story of an SQA engineer testing software">' +
      '<defs><linearGradient id="sqWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EAF2FF"/><stop offset="1" stop-color="#FFFFFF"/></linearGradient>' +
      '<clipPath id="sqClip"><rect width="1020" height="520" rx="10"/></clipPath></defs>' +
      '<g class="sqroot">' + room + screen + ov + hands + caps + '</g></svg>';

    /* ------------------------------- css ------------------------------- */
    var D = opts.duration || 40;
    var css = '.sqbg{--sq-d:' + D + 's;position:relative;width:100%;aspect-ratio:16/9;overflow:hidden;border-radius:24px;background:#fff;border:1px solid #DBEAFE}' +
      '.sqbg svg{position:absolute;inset:0;width:100%;height:100%;display:block}' +
      '.sqbg .sqroot{animation:sqroot var(--sq-d) linear infinite}@keyframes sqroot{0%{opacity:0}1.4%,98%{opacity:1}100%{opacity:0}}' +
      '.sqbg .an{animation-duration:var(--sq-d);animation-iteration-count:infinite;animation-timing-function:linear;opacity:0}' +
      '.sqbg .pop{transform-box:fill-box;transform-origin:50% 50%}.sqbg .ol{transform-box:fill-box;transform-origin:0 50%}' +
      '.sqbg .sqtypeh{animation:sqtype .3s ease-in-out infinite alternate}@keyframes sqtype{to{transform:translateY(-5px)}}' +
      '.sqbg .sqf1{animation:sqfa .26s ease-in-out infinite alternate}.sqbg .sqf2{animation:sqfa .26s ease-in-out infinite alternate-reverse}@keyframes sqfa{to{transform:translateY(-9px)}}' +
      '.sqbg .sqmouseh{animation:sqmouse 6s ease-in-out infinite}@keyframes sqmouse{0%,100%{transform:translate(0,0)}25%{transform:translate(-26px,-8px)}50%{transform:translate(14px,-18px)}75%{transform:translate(-10px,6px)}}' +
      '.sqbg .sqsteam{animation:sqsteam 3s ease-out infinite;opacity:0}.sqbg .sqsteam.d2{animation-delay:-1.5s}@keyframes sqsteam{0%{opacity:0;transform:translateY(0)}30%{opacity:.8}100%{opacity:0;transform:translateY(-26px)}}' +
      '.sqbg .sqplant{transform-box:fill-box;transform-origin:50% 100%;animation:sqplant 6s ease-in-out infinite alternate}@keyframes sqplant{from{transform:rotate(-1.5deg)}to{transform:rotate(1.8deg)}}' +
      '.sqbg .sqclock{transform-box:view-box;transform-origin:0 0;animation:sqclk 60s linear infinite}@keyframes sqclk{to{transform:rotate(360deg)}}' +
      '.sqbg .sqwig{transform-box:fill-box;transform-origin:50% 100%;animation:sqwig .35s ease-in-out infinite alternate}@keyframes sqwig{from{transform:rotate(-8deg)}to{transform:rotate(8deg)}}' +
      '.sqbg .sqtap{animation:sqtap .7s ease-in-out infinite alternate}@keyframes sqtap{to{transform:translateY(22px)}}' +
      '.sqbg .sqflame{transform-box:fill-box;transform-origin:50% 0;animation:sqfl .12s ease-in-out infinite alternate}@keyframes sqfl{to{transform:scaleY(1.35)}}' +
      '.sqbg .sqdevtype{animation:sqtype .25s ease-in-out infinite alternate}' +
      '.sqbg.sq-paused *{animation-play-state:paused!important}@media (prefers-reduced-motion:reduce){.sqbg *{animation:none!important}.sqbg .sqroot{opacity:1}.sqbg .an{opacity:0}.sqbg .sq-s8,.sqbg .sq-s8 .an{opacity:1!important;transform:none!important}.sqbg .sq-s8 .ol{transform:none!important}.sqbg .sq-s8 circle[stroke-dasharray]{stroke-dashoffset:' + f(circ * 0.02) + '!important}}';
    Object.keys(KF).forEach(function (n) {
      css += '@keyframes ' + n + '{' + KF[n].map(function (s) { return f(s[0]) + '%{' + s[1] + (/^[vp]\d/.test(n) || s[1].indexOf('opacity') > -1 ? '' : ';opacity:1') + '}'; }).join('') + '}.sqbg .' + n + '{animation-name:' + n + '}';
    });
    return { svg: svg, css: css };
  }

  var current = null;
  var fillCss = '.sqbg.sq-fill{position:absolute!important;top:0;right:0;bottom:0;width:58%;z-index:1!important;overflow:hidden;border:0;border-radius:0;background:transparent;pointer-events:none;display:flex;align-items:center;justify-content:flex-end}' +
    '.sqbg.sq-fill svg{width:100%;height:100%;display:block;opacity:.84}' +
    '.sqbg.sq-fill:after{content:"";position:absolute;z-index:1;inset:0;pointer-events:none;background:linear-gradient(90deg,rgba(234,242,255,1) 0%,rgba(234,242,255,.72) 18%,rgba(234,242,255,0) 42%,rgba(234,242,255,0) 92%,rgba(234,242,255,.9) 100%),linear-gradient(180deg,rgba(234,242,255,.92) 0%,rgba(234,242,255,0) 14%,rgba(234,242,255,0) 86%,rgba(234,242,255,.95) 100%)}' +
    '@media (max-width:900px){.sqbg.sq-fill{position:relative!important;order:2;width:100%;aspect-ratio:16/9;margin-top:-60px}.sqbg.sq-fill:after{background:linear-gradient(180deg,rgba(234,242,255,1) 0%,rgba(234,242,255,0) 18%,rgba(234,242,255,0) 88%,rgba(234,242,255,.95) 100%)}}';

  function mount(o) {
    o = o || {};
    if (current) current.destroy();
    var host = typeof o.target === 'string' ? document.querySelector(o.target) : o.target;
    if (!host || typeof host.insertBefore !== 'function') throw new Error('SQAT hero target was not found.');

    var useFill = o.fill === true;
    var out = build(o);
    var style = document.createElement('style');
    style.setAttribute('data-sqat-loop', '');
    style.textContent = out.css + (useFill ? fillCss : '');
    var el = document.createElement('div');
    el.className = 'sqbg' + (useFill ? ' sq-fill' : '');
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = out.svg;

    var isIntersecting = true;
    var observer = null;
    var resizeObserver = null;
    var destroyed = false;
    var svg = null;
    function updatePaused() {
      el.classList.toggle('sq-paused', !!document.hidden || !isIntersecting);
    }
    function fitFill() {
      if (!useFill) return;
      var rect = host.getBoundingClientRect();
      var isTall = rect.height >= rect.width;
      el.classList.toggle('sq-fill-tall', isTall);
      if (!svg) svg = el.querySelector('svg');
      svg.setAttribute('preserveAspectRatio', 'xMidYMax meet');
    }
    function onVisibilityChange() {
      updatePaused();
    }
    function onResize() {
      fitFill();
    }

    try {
      document.head.appendChild(style);
      host.insertBefore(el, host.firstChild);
      document.addEventListener('visibilitychange', onVisibilityChange);
      if (useFill) {
        fitFill();
        window.addEventListener('resize', onResize, { passive: true });
        if (typeof ResizeObserver !== 'undefined') {
          resizeObserver = new ResizeObserver(fitFill);
          resizeObserver.observe(host);
        }
        if (typeof IntersectionObserver !== 'undefined') {
          observer = new IntersectionObserver(function (entries) {
            isIntersecting = entries.some(function (entry) { return entry.isIntersecting; });
            updatePaused();
          }, { threshold: 0.01 });
          observer.observe(host);
        }
      }
      updatePaused();
    } catch (error) {
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('resize', onResize);
      if (observer) observer.disconnect();
      if (resizeObserver) resizeObserver.disconnect();
      el.remove();
      style.remove();
      throw error;
    }

    var h = {
      el: el,
      destroy: function () {
        if (destroyed) return;
        destroyed = true;
        document.removeEventListener('visibilitychange', onVisibilityChange);
        window.removeEventListener('resize', onResize);
        if (observer) observer.disconnect();
        if (resizeObserver) resizeObserver.disconnect();
        el.remove();
        style.remove();
        if (current === h) current = null;
      }
    };
    current = h;
    return h;
  }

  var api = { mount: mount, build: build, destroy: function () { if (current) current.destroy(); } };
  root.SqatHeroLoop = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (sc && sc.getAttribute('data-manual') == null) {
    var go = function () {
      mount({
        target: attr('data-target', null),
        duration: parseFloat(attr('data-duration', '40')) || 40,
        fill: attr('data-fill', 'false') === 'true',
        captions: attr('data-captions', 'true') !== 'false'
      });
    };
    if (document.readyState !== 'loading') go(); else document.addEventListener('DOMContentLoaded', go);
  }
})(typeof window !== 'undefined' ? window : this);
