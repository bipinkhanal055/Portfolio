
    (function () {
      var $ = function (i) { return document.getElementById(i) }, G = ['#c8ff3d,#0b3d2e', '#ff6b4a,#3b0d1f', '#7a5cff,#0d1240', '#2ee6d6,#0a2f3a', '#ffd23d,#4a2a00', '#f2f1ec,#6b6a66'];
      var PJ = [{ n: 'Neptune Oceanic', t: 'Luxury yacht charter', y: '2026', g: 0 }, { n: 'Nepal Cleaning', t: 'Services website', y: '2026', g: 1 }, { n: '3D Viewer', t: 'Photogrammetry', y: '2025', g: 2 }, { n: 'Your Next Project', t: 'Let\u2019s talk', y: '2027', g: 3 }];
      function grad(i) { return 'linear-gradient(145deg,' + G[i % 6] + ')' }
      var cols = $('cols'), wc = $('wc'), bx = $('boxes'), cnt = $('count'), i, k;
      for (i = 0; i < 8; i++) { cols.appendChild(Object.assign(document.createElement('div'), { className: 'col' })) }
      $('loader').style.background = 'transparent';
      for (i = 0; i < 6; i++) { wc.appendChild(Object.assign(document.createElement('div'), { className: 'col' })) }
      for (i = 0; i < 10; i++) { bx.appendChild(Object.assign(document.createElement('div'), { className: 'box' })) }
      if (!window.gsap) { $('loader').style.display = 'none'; document.body.classList.remove('lock'); return }
      if (window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);
      var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, o = { v: 0 }, order = []; for (i = 0; i < 25; i++)order.push(i); order.sort(function () { return Math.random() - .5 });
      function pad(n) { return String(Math.round(n)).padStart(3, '0') }
      function runLoader() {
        document.body.classList.add('lock'); window.scrollTo(0, 0);
        gsap.set('#loader', { display: 'block' }); gsap.set('.col', { yPercent: 0, clearProps: 'x' }); gsap.set('#wipe .col', { yPercent: 100 });
        gsap.set('#lc', { opacity: 1, scale: 1 }); Array.prototype.forEach.call(bx.children, function (b) { b.classList.remove('on') });
        gsap.set('.hx', { opacity: 0 }); document.dispatchEvent(new CustomEvent('hero:out')); o.v = 0;
        gsap.killTweensOf('.lcard'); gsap.set('.main', { opacity: 1, scale: 1, y: 0, rotation: 0, rotationX: 0, rotationY: 0 }); gsap.set('.lcard:not(.main)', { opacity: 0 }); var sh = {};
        function pop(sel) { var el = document.querySelector(sel), nt = el.classList.contains('note'); gsap.fromTo(el, { opacity: 0, scale: .4, y: 80, rotation: gsap.utils.random(-40, 40) }, { opacity: 1, scale: 1, y: 0, rotation: sel === '.n1' ? gsap.utils.random(-16, -8) : sel === '.n2' ? gsap.utils.random(6, 14) : gsap.utils.random(-3, 3), rotationX: gsap.utils.random(-10, 10), rotationY: gsap.utils.random(-12, 12), transformPerspective: 900, duration: .9, ease: 'back.out(1.7)' }) }
        var tl = gsap.timeline();
        tl.to(o, { v: 100, duration: 2.6, ease: 'power2.inOut', onUpdate: function () { cnt.textContent = Math.round(o.v) + '%'; if (o.v >= 25 && !sh.a) { sh.a = 1; pop('.n1') } if (o.v >= 55 && !sh.b) { sh.b = 1; pop('.n2') } if (o.v >= 80 && !sh.c) { sh.c = 1; pop('.info') } var n = Math.floor(o.v / 10); for (var q = 0; q < 10; q++)bx.children[q].classList.toggle('on', q < n) } })
          .to('#lc', { opacity: 0, scale: .9, duration: .4, ease: 'power2.in' }, '+=.2')
          .to('#cols .col', { yPercent: -100, duration: 1, ease: 'power4.inOut', stagger: .07 }, '>-.05')
          .add(heroIn, '-=.6').set('#loader', { display: 'none' });
      }
      function heroIn() {
        document.body.classList.remove('lock');
        gsap.fromTo('.hx', { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, ease: 'power4.out', stagger: .09, delay: .15, clearProps: 'transform' });
        document.dispatchEvent(new CustomEvent('hero:in'));
      }
      if (reduce) { $('loader').style.display = 'none'; document.body.classList.remove('lock'); document.dispatchEvent(new CustomEvent('hero:in')) } else runLoader();

      /* reveals */
      gsap.utils.toArray('.rv').forEach(function (el) { gsap.from(el, { y: 70, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%' } }) });
      gsap.utils.toArray('.xp').forEach(function (el) { gsap.from(el, { scale: .94, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' } }) });
      /* footer */
      document.querySelectorAll('.roll').forEach(function (a) { var t = a.textContent; a.innerHTML = t.split('').map(function (c, i) { c = c === ' ' ? '&nbsp;' : c; return '<span class="rc" style="--i:' + i + '"><b>' + c + '</b><b>' + c + '</b></span>' }).join('') });
      var nm = $('nm'), NAME = 'SAGE FRONTEND'; nm.innerHTML = NAME.split('').map(function (c) { return '<span class="ch">' + (c === ' ' ? '&nbsp;' : c) + '</span>' }).join('');
      function fit() { nm.style.fontSize = '100px'; var w = nm.parentNode.clientWidth, m = nm.offsetWidth; if (m) nm.style.fontSize = (100 * w / m * .995) + 'px' }
      fit(); addEventListener('resize', fit); if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { fit(); ScrollTrigger.refresh() });
      gsap.from('.ch', { yPercent: 115, ease: 'none', stagger: { each: .1, from: 'center' }, scrollTrigger: { trigger: '.nmw', start: 'top 105%', end: 'bottom bottom', scrub: 2 } });
      ScrollTrigger.create({ trigger: 'footer', start: 'top 25%', onEnter: function () { gsap.to('nav', { autoAlpha: 0, duration: .3 }) }, onLeaveBack: function () { gsap.to('nav', { autoAlpha: 1, duration: .3 }) } });
      function tick() { var d = new Date(), o = -d.getTimezoneOffset(), h = Math.floor(Math.abs(o) / 60), m = Math.abs(o) % 60; $('ck').textContent = 'Kathmandu (GMT+5:45) ' + d.toLocaleTimeString('en-GB', { timeZone: 'Asia/Kathmandu', hour: '2-digit', minute: '2-digit', hour12: false }) } tick(); setInterval(tick, 1000);
      /* marquee + magnetic */
      var mq = $('mq'); gsap.to(mq, { xPercent: -50, ease: 'none', duration: 18, repeat: -1, modifiers: { xPercent: gsap.utils.wrap(-50, 0) } });
      gsap.to('#mq', { skewX: 0 });
      var mg = $('mg'), mx = gsap.quickTo(mg, 'x', { duration: .5 }), my = gsap.quickTo(mg, 'y', { duration: .5 });
      mg.onmousemove = function (e) { var r = mg.getBoundingClientRect(); mx((e.clientX - r.left - r.width / 2) * .4); my((e.clientY - r.top - r.height / 2) * .4) }; mg.onmouseleave = function () { mx(0); my(0) };
      /* about + stack */
      var abl = $('abl'), abp = $('abp'), lp = { v: 0 }, AL = 1;
      var LP = [[-.03, .03], [.28, -.02], [.66, .0], [.64, .12], [.62, .2], [.26, .23], [.1, .27], [.14, .35], [.2, .42], [.5, .46], [.8, .5], [.88, .6], [.93, .69], [.6, .76], [.3, .83], [.24, .9]];
      function line() {
        var a = $('about'), x = $('abx'), W = a.clientWidth, H = x.offsetTop + x.offsetHeight; if (!W || !H) return;
        abl.setAttribute('width', W); abl.setAttribute('height', H); abl.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
        var g = $('abg'); g.setAttribute('y2', H);
        var sw = Math.max(16, W * .02), q = function (i) { var px = Math.min(Math.max(LP[i][0] * W, -sw), W - sw / 2), py = Math.min(Math.max(LP[i][1] * H, sw / 2), H - sw / 2); return px.toFixed(1) + ' ' + py.toFixed(1) }, d = 'M' + q(0) + ' C' + q(1) + ',' + q(2) + ',' + q(3), i;
        for (i = 4; i < LP.length; i += 2)d += ' S' + q(i) + ',' + q(i + 1);
        abp.setAttribute('d', d); abp.setAttribute('stroke-width', sw); AL = abp.getTotalLength(); abp.style.strokeDasharray = AL; abp.style.strokeDashoffset = AL * (1 - lp.v)
      }
      gsap.to(lp, { v: 1, ease: 'none', onUpdate: function () { abp.style.strokeDashoffset = AL * (1 - lp.v) }, scrollTrigger: { trigger: '#about', start: 'top 75%', endTrigger: '#abx', end: 'bottom bottom', scrub: 1 } });
      line(); addEventListener('resize', line); ScrollTrigger.addEventListener('refresh', line);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { line(); ScrollTrigger.refresh() });
      gsap.from('.ab-h i', { yPercent: 110, duration: 1.3, ease: 'power4.out', stagger: .15, scrollTrigger: { trigger: '.ab-h', start: 'top 85%' } });
      gsap.from('.ab-r', { y: 60, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.ab-r', start: 'top 88%' } });
      /* title: never wraps, always fits the section */
      var ah = document.querySelector('.ab-h');
      function fitTitle() {
        ah.style.fontSize = ''; var avail = ah.clientWidth, w = 0, f = parseFloat(getComputedStyle(ah).fontSize);
        ah.querySelectorAll('span').forEach(function (sp) { var pl = parseFloat(getComputedStyle(sp).paddingLeft) || 0; w = Math.max(w, pl + sp.firstElementChild.offsetWidth) });
        if (w > avail) ah.style.fontSize = (f * avail / w * .99) + 'px'
      }
      fitTitle(); addEventListener('resize', function () { fitTitle(); line() });
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { fitTitle(); line(); ScrollTrigger.refresh() });
      /* stack card: grows from a small card to full width with a warped, curved outline */
      var card = $('abc'), tt = card.querySelector('.ab-t'), gl3 = card.querySelector('.ab-gl'), cw = 0, ch = 0, KMIN = .3, cp = { p: 0 };
      function ring(x0, y0, x1, y1, r) {
        var pts = [], n = 18, m = 8, k, t, c = [[x1 - r, y0 + r, -90], [x1 - r, y1 - r, 0], [x0 + r, y1 - r, 90], [x0 + r, y0 + r, 180]], e = [[x1, y0 + r, x1, y1 - r], [x1 - r, y1, x0 + r, y1], [x0, y1 - r, x0, y0 + r], [x0 + r, y0, x1 - r, y0]];
        for (k = 0; k < 4; k++) {
          for (t = 0; t <= m; t++) { var an = (c[k][2] + 90 * t / m) * Math.PI / 180; pts.push([c[k][0] + r * Math.cos(an), c[k][1] + r * Math.sin(an)]) }
          var ee = e[k]; for (t = 1; t < n; t++)pts.push([ee[0] + (ee[2] - ee[0]) * t / n, ee[1] + (ee[3] - ee[1]) * t / n])
        }
        return pts
      }
      function drawCard(p) {
        if (!cw || !ch) return; var e = p * p * (3 - 2 * p), s = Math.pow(Math.sin(Math.PI * e), 1.1), k = KMIN + (1 - KMIN) * e,
          mx = s * cw * .05, my = s * ch * .17, r = Math.min(22 / k, Math.min(cw, ch) / 2.2), pts = ring(mx, my, cw - mx, ch - my, r), out = [];
        pts.forEach(function (q) {
          var u = q[0] / cw - .5, v = q[1] / ch - .5, x = q[0] + s * cw * .08 * Math.sin(Math.PI * 2 * v), y = q[1] + s * ch * (-.3 * u + .09 * Math.cos(Math.PI * u) * v * 2);
          x = Math.min(Math.max(x, 0), cw); y = Math.min(Math.max(y, 0), ch); out.push(x.toFixed(1) + 'px ' + y.toFixed(1) + 'px')
        });
        var cl = 'polygon(' + out.join(',') + ')'; var ss = function (a, b, x) { x = Math.min(Math.max((x - a) / (b - a), 0), 1); return x * x * (3 - 2 * x) }; tt.style.opacity = 1 - ss(.12, .42, p); gl3.style.opacity = ss(.35, .7, p); card.style.clipPath = cl; card.style.webkitClipPath = cl; card.style.transform = 'scale(' + k.toFixed(4) + ')'
      }
      function sizeCard() { cw = card.offsetWidth; ch = card.offsetHeight; drawCard(cp.p) }
      sizeCard(); addEventListener('resize', sizeCard);
      gsap.to(cp, { p: 1, ease: 'none', onUpdate: function () { drawCard(cp.p) }, scrollTrigger: { trigger: '#abx', start: 'top 35%', end: 'top -55%', scrub: 1 } });
      (function () {
        var cv = $('gl'); if (!cv || !window.THREE) return;
        var R; try { R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true }) } catch (e) { return }
        R.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
        var S = new THREE.Scene(), C = new THREE.PerspectiveCamera(35, 2, .1, 100); C.position.set(0, 0, 15);
        S.add(new THREE.AmbientLight(0xffffff, .6)); var dl = new THREE.DirectionalLight(0xffffff, 1.2); dl.position.set(5, 8, 10); S.add(dl);
        var pl = new THREE.PointLight(0x3346ff, 1.4, 40); pl.position.set(-9, -4, 7); S.add(pl);
        var COL = [[0xf1f1f1, '#f1f1f1', '#0b0b0c'], [0x0b0b0c, '#0b0b0c', '#ffffff'], [0x1626ff, '#1626ff', '#ffffff']];
        var T = ['HTML', 'CSS', 'JavaScript', 'React.js', 'GSAP', 'WordPress', 'Shopify', 'Responsive'];
        var B = [], G = new THREE.Group(); S.add(G);
        function rnd(a, b) { return a + Math.random() * (b - a) }
        function lab(t, bg, fg) { var k = document.createElement('canvas'); k.width = k.height = 256; var x = k.getContext('2d'), fs = 62; x.fillStyle = bg; x.fillRect(0, 0, 256, 256); x.fillStyle = fg; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '700 ' + fs + 'px Archivo,Arial,sans-serif'; while (x.measureText(t).width > 206 && fs > 18) { fs -= 3; x.font = '700 ' + fs + 'px Archivo,Arial,sans-serif' } x.fillText(t, 128, 132); var tx = new THREE.CanvasTexture(k); tx.anisotropy = 4; return tx }
        function jack(c) {
          var g = new THREE.Group(), m = new THREE.MeshPhysicalMaterial({ color: c, roughness: .38, metalness: .05, clearcoat: 1, clearcoatRoughness: .2 }), cg = new THREE.CylinderGeometry(.3, .3, 2.3, 28), a = new THREE.Mesh(cg, m), b = a.clone(), d = a.clone(); b.rotation.z = Math.PI / 2; d.rotation.x = Math.PI / 2; g.add(a, b, d);
          var hm = new THREE.MeshBasicMaterial({ color: 0x050507 }), hg = new THREE.CircleGeometry(.14, 16), P = Math.PI / 2;
          [[0, 1.16, 0, -P, 0, 0], [0, -1.16, 0, P, 0, 0], [1.16, 0, 0, 0, P, 0], [-1.16, 0, 0, 0, -P, 0], [0, 0, 1.16, 0, 0, 0], [0, 0, -1.16, 0, Math.PI, 0]].forEach(function (q) { var h = new THREE.Mesh(hg, hm); h.position.set(q[0], q[1], q[2]); h.rotation.set(q[3], q[4], q[5]); g.add(h) }); return g
        }
        function add(o, r, sc) { o.position.set(rnd(-6, 6), rnd(-3, 3), rnd(-1.5, 1.5)); o.rotation.set(rnd(0, 6), rnd(0, 6), rnd(0, 6)); o.scale.setScalar(.001); G.add(o); B.push({ o: o, r: r, s: sc, v: new THREE.Vector3(), f: new THREE.Vector3(), bs: new THREE.Vector3(rnd(-.45, .45), rnd(-.45, .45), rnd(-.3, .3)), w: new THREE.Vector3(rnd(-.45, .45), rnd(-.45, .45), rnd(-.3, .3)) }) }
        function build() {
          T.forEach(function (t, i) { var c = COL[i % 3], m = new THREE.MeshPhysicalMaterial({ map: lab(t, c[1], c[2]), roughness: .4, metalness: .05, clearcoat: .9, clearcoatRoughness: .2 }); add(new THREE.Mesh(new THREE.BoxGeometry(2.2, 2.2, 2.2), m), 1.6, 1) });
          for (var j = 0; j < 9; j++)add(jack(COL[(j + 1) % 3][0]), 1.7, 1.3);
          ScrollTrigger.create({ trigger: '#abx', start: 'top 70%', once: true, onEnter: function () { B.forEach(function (a, i) { gsap.to(a.o.scale, { x: a.s, y: a.s, z: a.s, duration: 1.4, delay: i * .06, ease: 'back.out(1.6)' }) }) } });
        }
        var W = 0, H = 0, VW = 20, VH = 10, vis = false, ms = 0, mp = new THREE.Vector3(1e3, 1e3, 0), mt = mp.clone();
        function rs() { var P = cv.parentNode, w = P.clientWidth, h = P.clientHeight; if (!w || !h || (w === W && h === H)) return; W = w; H = h; R.setSize(w, h, false); C.aspect = w / h; C.updateProjectionMatrix(); VH = 2 * 15 * Math.tan(17.5 * Math.PI / 180); VW = VH * C.aspect }
        cv.addEventListener('pointermove', function (e) { var r = cv.getBoundingClientRect(), v = new THREE.Vector3(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1, .5).unproject(C), d = v.sub(C.position).normalize(); mt.copy(C.position).add(d.multiplyScalar(-C.position.z / d.z)); if (mp.x > 900) mp.copy(mt); ms = Math.min(ms + Math.hypot(e.movementX || 0, e.movementY || 0), 140) });
        cv.addEventListener('pointerleave', function () { mt.set(1e3, 1e3, 0); mp.copy(mt) });
        new IntersectionObserver(function (en) { vis = en[0].isIntersecting }).observe(cv);
        function step(dt, boost) {
          var ax = VW * .4, ay = VH * .36, i, j, a, b, p, f, q, L, m, u;
          for (i = 0; i < B.length; i++) {
            a = B[i]; p = a.o.position; f = a.f; f.set(-p.x / ax * 7, -p.y / ay * 7, -p.z * 3);
            var dx = p.x - mp.x, dy = p.y - mp.y, dd = Math.hypot(dx, dy), RR = 6;
            if (dd < RR) { var t = 1 - dd / RR, k = 120 * t * t * boost, nx = dx / (dd || 1), ny = dy / (dd || 1); f.x += nx * k; f.y += ny * k; a.w.x += ny * t * boost * dt * 16; a.w.y -= nx * t * boost * dt * 16 }
            a.v.addScaledVector(f, dt)
          }
          for (i = 0; i < B.length; i++)for (j = i + 1; j < B.length; j++) { a = B[i]; b = B[j]; q = a.o.position.clone().sub(b.o.position); L = q.length(); m = a.r + b.r; if (L < m && L > 1e-4) { q.divideScalar(L); u = (m - L) * .5; a.o.position.addScaledVector(q, u); b.o.position.addScaledVector(q, -u); a.v.addScaledVector(q, u * 5); b.v.addScaledVector(q, -u * 5) } }
          for (i = 0; i < B.length; i++) { a = B[i]; a.v.multiplyScalar(Math.exp(-1.7 * dt)); a.o.position.addScaledVector(a.v, dt); a.w.lerp(a.bs, 1 - Math.exp(-.9 * dt)); a.o.rotation.x += a.w.x * dt; a.o.rotation.y += a.w.y * dt; a.o.rotation.z += a.w.z * dt }
        }
        var last = performance.now();
        function loop(t) {
          requestAnimationFrame(loop); var dt = Math.min((t - last) / 1000, .04); last = t; if (!vis || !B.length) return; rs();
          if (mt.x < 900) mp.lerp(mt, 1 - Math.exp(-dt * 16)); var boost = 1 + ms * .016; ms *= Math.exp(-dt * 5);
          step(dt / 2, boost); step(dt / 2, boost); R.render(S, C)
        }
        (document.fonts && document.fonts.load ? document.fonts.load('700 40px Archivo').catch(function () { }) : Promise.resolve()).then(function () { build(); requestAnimationFrame(loop) });
      })();
      /* contact */
      document.querySelectorAll('.chip').forEach(function (c) { c.onclick = function () { c.classList.toggle('on') } });
      document.querySelectorAll('.fld input,.fld textarea').forEach(function (f) { f.addEventListener('input', function () { f.parentNode.classList.remove('err') }) });
      $('cf').onsubmit = function (e) {
        e.preventDefault(); var n = $('fn'), m = $('fe'), t = $('fm'), st = $('fst'), bad = 0;
        [n, m, t].forEach(function (f) { var ok = f.value.trim() && (f !== m || /^\S+@\S+\.\S+$/.test(f.value.trim())); f.parentNode.classList.toggle('err', !ok); if (!ok) bad = 1 });
        if (bad) { st.className = 'bad'; st.textContent = 'Please add your name, a valid email and a short message.'; return false }
        var ty = [].map.call(document.querySelectorAll('.chip.on'), function (c) { return c.textContent }).join(', ') || 'General enquiry';
        var to = 'bipinkhanal055@gmail.com', nm = n.value.trim(), em = m.value.trim(), ms = t.value.trim();
        var su = 'Portfolio enquiry: ' + ty + ' - ' + nm;
        var bd = 'Hi Bipin,\n\n' + ms + '\n\n---\nName: ' + nm + '\nEmail: ' + em + '\nLooking for: ' + ty + '\nSent from your portfolio contact form';
        var q = 'subject=' + encodeURIComponent(su) + '&body=' + encodeURIComponent(bd);
        var urls = {
          app: 'mailto:' + to + '?' + q,
          gmail: 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(to) + '&su=' + encodeURIComponent(su) + '&body=' + encodeURIComponent(bd),
          outlook: 'https://outlook.live.com/mail/0/deeplink/compose?to=' + encodeURIComponent(to) + '&subject=' + encodeURIComponent(su) + '&body=' + encodeURIComponent(bd)
        };
        st.className = 'ok'; st.textContent = '';
        st.appendChild(document.createTextNode('Thanks, ' + nm.split(' ')[0] + '! Opening your email with everything filled in. If it did not open, use: '));
        [['Gmail', urls.gmail], ['Outlook', urls.outlook], ['email app', urls.app]].forEach(function (l, k) { if (k) st.appendChild(document.createTextNode(' \u00b7 ')); var a = document.createElement('a'); a.href = l[1]; a.textContent = l[0]; a.className = 'ul'; if (k < 2) { a.target = '_blank'; a.rel = 'noopener' } st.appendChild(a) });
        var ua = navigator.userAgent, isChrome = /Chrome\/|CriOS\//.test(ua) && !/Edg\/|EdgA\/|OPR\/|SamsungBrowser/.test(ua), isMob = /Android|iPhone|iPad|iPod/i.test(ua);
        if (isChrome && !isMob) { var w = window.open(urls.gmail, '_blank'); if (!w) location.href = urls.gmail; }
        else { location.href = urls.app; }
        setTimeout(function () { try { $('cf').reset(); document.querySelectorAll('.chip.on').forEach(function (c) { c.classList.remove('on') }) } catch (_) { } }, 400);
        return false
      };
      /* page-wipe transition + case study */
      function wipe(label, mid) {
        gsap.set('#wipe', { display: 'block' }); $('wt').textContent = label;
        gsap.timeline().to('#wc .col', { yPercent: 0, duration: .7, ease: 'power4.inOut', stagger: .05 })
          .to('#wt', { opacity: 1, duration: .3 }, '-=.2').add(mid).to('#wt', { opacity: 0, duration: .25 }, '+=.15')
          .to('#wc .col', { yPercent: -100, duration: .8, ease: 'power4.inOut', stagger: .05 }).set('#wipe', { display: 'none' }).set('#wc .col', { yPercent: 100 });
      }
      function open(j) {
        var p = PJ[j]; wipe(p.n, function () {
          $('ct').textContent = p.n; $('cm').innerHTML = '<div><b>Type</b>' + p.t + '</div><div><b>Year</b>' + p.y + '</div><div><b>Role</b>Design to code</div><div><b>Stack</b>HTML · GSAP · React</div>';
          $('cs').innerHTML = ''; for (var s = 0; s < 3; s++) { var d = document.createElement('div'); d.className = 'shot'; d.style.background = grad(p.g + s); $('cs').appendChild(d) }
          $('case').style.display = 'block'; $('case').scrollTop = 0; $('cl').style.display = 'block'; document.body.classList.add('lock');
          gsap.utils.toArray('.shot').forEach(function (el) { gsap.from(el, { y: 80, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, scroller: '#case', start: 'top 92%' } }) });
          ScrollTrigger.refresh();
        });
      }
      $('cl').onclick = function () { wipe('Sage®', function () { $('case').style.display = 'none'; $('cl').style.display = 'none'; document.body.classList.remove('lock') }) };
      /* projects: 3D gallery (corridor, hanging lamp, framed artwork, stools) */
      if (window.THREE) {
        (function () {
          var cv = $('wkc'), pin = $('wkpin'), ui = $('wkui'), nb = $('wkn'), vb = $('wkv'), N = PJ.length, wk = { s: 0, x: 0, i: 0, f: [.044, .0763, .044, .0763], run: false, raf: 0 };
          var R3 = new THREE.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' });
          R3.outputEncoding = THREE.sRGBEncoding; R3.setClearColor(0x0b0b0b); R3.shadowMap.enabled = true; R3.shadowMap.type = THREE.PCFSoftShadowMap;
          var S3 = new THREE.Scene(), C3 = new THREE.PerspectiveCamera(40, 2.3, .1, 90);
          function mk(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; return c }
          function tx(c, rep) { var t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; t.anisotropy = R3.capabilities.getMaxAnisotropy(); if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping } return t }
          function sm(a, b, x) { x = Math.min(Math.max((x - a) / (b - a), 0), 1); return x * x * (3 - 2 * x) }
          var AX = 2.9, BZ = -14.14, AZ = -10.6;
          /* walls: baked light wash, strongest beside the artwork, dark where they meet the back wall */
          function wallTex(k) {
            var w = 1024, h = 512, c = mk(w, h), x = c.getContext('2d'), im = x.createImageData(w, h), d = im.data, u, v, dp, y, g, L, i = 0, r;
            for (r = 0; r < h; r++) {
              y = 14 * (1 - r / h); for (u = 0; u < w; u++) {
                dp = -3.86 + 18 * (u / w);
                g = Math.exp(-.5 * (Math.pow((dp - 10.8) / 3.0, 2) + Math.pow((y - 1.3) / 1.9, 2)));
                L = .1 + .1 * Math.min(Math.max(dp / 10, 0), 1) + .56 * g; L *= 1 - .5 * sm(3, 10, y); L *= 1 - .82 * Math.exp(-Math.pow((14.14 - dp) / .5, 2)); L *= k;
                L = Math.min(L, .84) * 255; d[i++] = L; d[i++] = L; d[i++] = L; d[i++] = 255
              }
            }
            x.putImageData(im, 0, 0); return tx(c)
          }
          function wall(sx) { var m = new THREE.Mesh(new THREE.PlaneGeometry(18, 14), new THREE.MeshBasicMaterial({ map: wallTex(sx < 0 ? 1 : 1.12) })); m.position.set(sx * AX, 7, -5.14); m.rotation.y = sx < 0 ? Math.PI / 2 : -Math.PI / 2; if (sx > 0) { m.material.map.wrapS = THREE.RepeatWrapping; m.material.map.repeat.x = -1; m.material.map.offset.x = 1 } S3.add(m) }
          wall(-1); wall(1);
          var bw = new THREE.Mesh(new THREE.PlaneGeometry(AX * 2, 14), new THREE.MeshBasicMaterial({ color: new THREE.Color('#0d0d0d').convertSRGBToLinear() })); bw.position.set(0, 7, BZ); S3.add(bw);
          /* floor: dark tiles + grain, lit by the lamp so stools cast shadows */
          var fc = mk(1024, 1024), fx = fc.getContext('2d'), q, n; fx.fillStyle = '#262626'; fx.fillRect(0, 0, 1024, 1024);
          for (q = 0; q < 90000; q++) { n = 36 + Math.random() * 12; fx.fillStyle = 'rgb(' + n + ',' + n + ',' + n + ')'; fx.fillRect(Math.random() * 1024, Math.random() * 1024, 2, 2) }
          fx.fillStyle = '#262626'; fx.fillRect(0, 0, 1024, 2); fx.fillRect(0, 0, 2, 1024); fx.fillRect(0, 511, 1024, 2); fx.fillRect(511, 0, 2, 1024);
          var ft = tx(fc, true); ft.repeat.set(AX * 2 / 4.8, 18 / 4.8);
          var fl = new THREE.Mesh(new THREE.PlaneGeometry(AX * 2, 18), new THREE.MeshStandardMaterial({ map: ft, emissiveMap: ft, emissive: 0x1a1a1a, roughness: .5, metalness: 0 })); fl.rotation.x = -Math.PI / 2; fl.position.set(0, 0, -5.14); fl.receiveShadow = true; S3.add(fl);
          S3.add(new THREE.AmbientLight(0xffffff, .22));
          var sp = new THREE.SpotLight(0xffffff, 5.5, 9, 1.2, 1, 1.8); sp.position.set(.05, 1.65, -5); sp.target.position.set(0, 0, -6.8); sp.castShadow = true; sp.shadow.mapSize.set(1024, 1024); sp.shadow.radius = 9; sp.shadow.bias = -.0004; S3.add(sp, sp.target);
          /* LED strips + glow along the wall/floor edge */
          function glowTex(flip) { var c = mk(256, 64), x = c.getContext('2d'), g = x.createLinearGradient(flip ? 256 : 0, 0, flip ? 0 : 256, 0); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 64); return new THREE.CanvasTexture(c) }
          [-1, 1].forEach(function (sx) {
            var led = new THREE.Mesh(new THREE.PlaneGeometry(.09, 18), new THREE.MeshBasicMaterial({ color: 0xffffff })); led.rotation.x = -Math.PI / 2; led.position.set(sx * (AX - .06), .004, -5.14); S3.add(led);
            var gl = new THREE.Mesh(new THREE.PlaneGeometry(.9, 18), new THREE.MeshBasicMaterial({ map: glowTex(sx > 0), transparent: true, opacity: .3, blending: THREE.AdditiveBlending, depthWrite: false })); gl.rotation.x = -Math.PI / 2; gl.position.set(sx * (AX - .45), .005, -5.14); S3.add(gl)
          });
          /* stools */
          var cc = mk(256, 256), cx = cc.getContext('2d'); cx.fillStyle = '#9a9a9a'; cx.fillRect(0, 0, 256, 256);
          for (q = 0; q < 9000; q++) { n = 80 + Math.random() * 130; cx.fillStyle = 'rgba(' + n + ',' + n + ',' + n + ',.7)'; cx.fillRect(Math.random() * 256, Math.random() * 256, 2, 2) }
          var ct = tx(cc, true), cm = new THREE.MeshStandardMaterial({ map: ct, color: 0xb8b8b8, roughness: 1, metalness: 0 });
          [[-1.72, -5.55], [-.65, -4.52], [.58, -5.48], [1.0, -5.48], [-1.32, -3.35], [1.45, -3.5]].forEach(function (p) { var m = new THREE.Mesh(new THREE.CylinderGeometry(.135, .135, .26, 40), cm); m.position.set(p[0], .13, p[1]); m.castShadow = true; m.receiveShadow = true; S3.add(m) });
          /* hanging lamp, cable and ceiling beam */
          var lamp = new THREE.Mesh(new THREE.BoxGeometry(.27, .1, .2), new THREE.MeshStandardMaterial({ color: 0xd8d8d6, roughness: .5 })); lamp.position.set(.05, 1.73, -4.97); S3.add(lamp);
          var cab = new THREE.Mesh(new THREE.CylinderGeometry(.009, .009, 2.4, 6), new THREE.MeshBasicMaterial({ color: 0x050505 })); cab.position.set(.05, 3.0, -4.97); S3.add(cab);
          var beam = new THREE.Mesh(new THREE.BoxGeometry(AX * 2, .05, .05), new THREE.MeshBasicMaterial({ color: 0x000000 })); beam.position.set(0, 4.2, -4.97); S3.add(beam);
          /* framed artwork standing on the floor, with a soft glow beneath it */
          var AW = 3.5, AH = 2.02, ac = mk(1560, 900), aplane = new THREE.Mesh(new THREE.PlaneGeometry(AW, AH), new THREE.MeshBasicMaterial({ map: null })); aplane.position.set(0, AH / 2, AZ); S3.add(aplane);
          var aback = new THREE.Mesh(new THREE.BoxGeometry(AW, AH, .06), new THREE.MeshBasicMaterial({ color: new THREE.Color('#8a8a88').convertSRGBToLinear() })); aback.position.set(0, AH / 2, AZ - .04); S3.add(aback);
          var bleed = new THREE.Mesh(new THREE.PlaneGeometry(AW * 1.35, 1.5), new THREE.MeshBasicMaterial({ map: (function () { var c = mk(256, 128), x = c.getContext('2d'), g = x.createRadialGradient(128, 64, 2, 128, 64, 128); g.addColorStop(0, 'rgba(255,255,255,.7)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 128); return new THREE.CanvasTexture(c) })(), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: .55 })); bleed.rotation.x = -Math.PI / 2; bleed.position.set(0, .006, AZ + .6); S3.add(bleed);
          function drawUI(x, m, w, h) {
            var bw = w - 2 * m, bh = h - 2 * m, W0 = 1916, H0 = 836, k = bw / W0, L = 80.6, t = H0 / 2 - 1 * L, nm = ['Projectile Creations', 'Ivazz Technology'];
            x.save(); x.beginPath(); x.rect(m, m, bw, bh); x.clip(); x.fillStyle = '#1b1b1b'; x.fillRect(m, m, bw, bh); x.translate(m, m + (bh - k * H0) / 2); x.scale(k, k); x.textBaseline = 'alphabetic'; x.textAlign = 'left';
            x.fillStyle = '#fff'; x.font = '300 36px Newsreader, Georgia, serif'; x.fillText('I am proud to have worked with', 31, H0 / 2 + 12);
            x.font = '500 72px Archivo, Arial, sans-serif'; if ('letterSpacing' in x) x.letterSpacing = '-2.9px';
            nm.forEach(function (n, i) { x.fillStyle = i === 0 ? '#e6ff8c' : '#fff'; x.fillText(n, 818, t + i * L + L * .76) });
            x.fillStyle = '#e6ff8c'; x.font = '700 50px Archivo, Arial, sans-serif'; x.textAlign = 'right'; x.fillText('Projectile', 1847, H0 / 2 + 17); x.restore()
          }
          function paint(j) {
            var c = ac, x = c.getContext('2d'), w = c.width, h = c.height, p = PJ[j], gg = G[p.g % 6].split(','), m = w * .044, gr = x.createLinearGradient(0, 0, w, h), dk = parseInt(gg[0].slice(1, 3), 16) * .3 + parseInt(gg[0].slice(3, 5), 16) * .59 + parseInt(gg[0].slice(5, 7), 16) * .11 > 170;
            x.fillStyle = '#dcdcd9'; x.fillRect(0, 0, w, h); x.strokeStyle = '#5a5a58'; x.lineWidth = 4; x.strokeRect(w * .0155, w * .0155, w - w * .031, h - w * .031);
            if (j === 0) { drawUI(x, m, w, h); return c } gr.addColorStop(0, gg[0]); gr.addColorStop(1, gg[1]); x.fillStyle = gr; x.fillRect(m, m, w - 2 * m, h - 2 * m);
            x.fillStyle = dk ? '#0b0b0c' : '#fff'; x.textBaseline = 'alphabetic'; x.font = '700 150px Archivo, Arial, sans-serif'; x.fillText(p.n.toUpperCase().slice(0, 16), m * 2.2, h * .66, w - m * 4.4);
            x.font = '400 34px "IBM Plex Mono", monospace'; x.fillText(p.t.toUpperCase() + ' \u2014 ' + p.y, m * 2.2 + 4, h * .66 + 64); x.fillText('0' + (j + 1) + ' / 0' + N, m * 2.2 + 4, m * 2.2 + 30); return c
          }
          function crop(src, sw, sh, f) { var c = mk(Math.round(sw * (1 - f[0] - f[2])), Math.round(sh * (1 - f[1] - f[3]))), x = c.getContext('2d'); x.drawImage(src, sw * f[0], sh * f[1], c.width, c.height, 0, 0, c.width, c.height); return c.toDataURL('image/jpeg', .92) }
          function layer() { var xp = $('wkxp'); xp.style.width = wk.ui ? pin.clientWidth + 'px' : '100%'; xp.style.height = wk.ui ? pin.clientHeight + 'px' : '100%' }
          function setArt(j) { aplane.material.map = tx(paint(j)); aplane.material.needsUpdate = true; wk.f = [.044, .0763, .044, .0763]; wk.ui = j === 0; var xp = $('wkxp'); xp.classList.toggle('pic', !wk.ui); xp.style.backgroundImage = wk.ui ? '' : 'url(' + crop(ac, ac.width, ac.height, wk.f) + ')'; layer() }
          /* camera path: starts high and pitched down, glides to eye level (keyframes measured from the reference) */
          var KF = [[5.0, -2.4, 25.9], [5.1, -1.4, 36.3], [4.3, -.66, 25.0], [2.2, -.1, 12.3], [1.0, 0, 0]], cu = new THREE.CatmullRomCurve3(KF.map(function (k) { return new THREE.Vector3(k[0], k[1], k[2]) }), false, 'catmullrom', .5);
          function size() { var w = pin.clientWidth, h = pin.clientHeight; if (!w || !h) return; R3.setPixelRatio(Math.min(devicePixelRatio || 1, innerWidth <= 767 ? 1.5 : 2)); R3.setSize(w, h, false); C3.aspect = w / h; C3.fov = Math.min(2 * Math.atan(Math.tan(20 * Math.PI / 180) * 2.309 / (w / h)) * 180 / Math.PI, 76); C3.updateProjectionMatrix() }
          var pt = { x: 0, y: 0, tx: 0, ty: 0 }, mg = { x: 0, y: 0 }; gsap.set(vb, { xPercent: -50, yPercent: -50 }); var mqx = gsap.quickTo(vb, 'x', { duration: .5, ease: 'power3' }), mqy = gsap.quickTo(vb, 'y', { duration: .5, ease: 'power3' });
          pin.addEventListener('pointermove', function (e) {
            var r = pin.getBoundingClientRect(); pt.tx = ((e.clientX - r.left) / r.width - .5) * 2; pt.ty = ((e.clientY - r.top) / r.height - .5) * 2;
            var b = vb.getBoundingClientRect(), cx = b.left + b.width / 2 - mg.x, cy = b.top + b.height / 2 - mg.y, dx = e.clientX - cx, dy = e.clientY - cy, d = Math.hypot(dx, dy);
            if (d < 120 && ui.classList.contains('on')) { mg.x = Math.max(-16, Math.min(16, dx * .35)); mg.y = Math.max(-12, Math.min(12, dy * .35)) } else { mg.x = mg.y = 0 } mqx(mg.x); mqy(mg.y)
          });
          pin.addEventListener('pointerleave', function () { pt.tx = pt.ty = 0; mg.x = mg.y = 0; mqx(0); mqy(0) });
          var xe = $('wkx'), xi = $('wkxi'), xp = $('wkxp'), pv = new THREE.Vector3();
          function scr(x, y, z, W, H) { pv.set(x, y, z).project(C3); return [(pv.x * .5 + .5) * W, (-pv.y * .5 + .5) * H] }
          function draw() {
            var p = cu.getPoint(Math.min(Math.max(wk.s, 0), 1)), X = Math.min(Math.max(wk.x, 0), 1), W = pin.clientWidth, H = pin.clientHeight, k = 1 - sm(0, .12, X); pt.x += (pt.tx - pt.x) * .06; pt.y += (pt.ty - pt.y) * .06;
            C3.position.set(pt.x * .45 * k, p.x - pt.y * .14 * k, p.y); C3.rotation.set(-p.z * Math.PI / 180 + pt.y * .02 * k, -pt.x * .035 * k, 0); C3.updateMatrixWorld(true);
            if (X > .0005) {
              var a = scr(-AW / 2, AH, AZ + .001, W, H), b = scr(AW / 2, 0, AZ + .001, W, H), e = X < .5 ? 2 * X * X : 1 - Math.pow(-2 * X + 2, 2) / 2, f = wk.f,
                l = a[0] * (1 - e), t = a[1] * (1 - e), w = (b[0] - a[0]) * (1 - e) + W * e, h = (b[1] - a[1]) * (1 - e) + H * e, u = 1 - e;
              xe.style.visibility = 'visible'; xe.style.transform = 'translate(' + l + 'px,' + t + 'px)'; xe.style.width = w + 'px'; xe.style.height = h + 'px';
              xi.style.inset = (f[1] * u * 100) + '% ' + (f[2] * u * 100) + '% ' + (f[3] * u * 100) + '% ' + (f[0] * u * 100) + '%';
              if (wk.ui) { var ibw = w * (1 - (f[0] + f[2]) * u), ibh = h * (1 - (f[1] + f[3]) * u), kk = ibw / W; xp.style.transform = 'translate(0,' + ((ibh - kk * H) / 2) + 'px) scale(' + kk + ')' } else xp.style.transform = 'none';
              xe.classList.toggle('live', X > .995); xe.style.setProperty('--xl', Math.max(0, 1 - e * 4));
              aplane.visible = aback.visible = false
            } else { xe.style.visibility = 'hidden'; aplane.visible = aback.visible = true }
            pin.style.setProperty('--fd', 1 - sm(0, .2, X)); R3.render(S3, C3);
            var o = sm(.62, .9, wk.s) * (1 - sm(0, .1, X)); ui.style.opacity = o; ui.classList.toggle('on', o > .6); wk.raf = wk.run ? requestAnimationFrame(draw) : 0
          }
          function go() { if (wk.run) return; wk.run = true; draw() } function stop() { wk.run = false; cancelAnimationFrame(wk.raf); wk.raf = 0 }
          var io = new IntersectionObserver(function (e) { e[0].isIntersecting ? go() : stop() }, { rootMargin: '100px' }); io.observe(pin);
          size(); addEventListener('resize', function () { size(); layer() });
          (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(function () { setArt(wk.i); if (!wk.run) R3.render(S3, C3) }); setArt(0);
          /* scroll: camera follows scroll in both directions */
          gsap.to(wk, { s: 1, ease: 'none', scrollTrigger: { trigger: '#wksc', start: 'top 45%', end: 'top -130%', scrub: 1 } });
          gsap.to(wk, { x: 1, ease: 'none', scrollTrigger: { trigger: '#wksc', start: 'top -140%', end: 'top -260%', scrub: 1 } });
          gsap.fromTo('#wkh i', { yPercent: -115 }, { yPercent: 0, ease: 'none', stagger: .05, scrollTrigger: { trigger: '#work', start: 'top 85%', end: 'top 25%', scrub: .6 } });
          /* project switching + case study */
          function show(j) { wk.i = (j + N) % N; nb.textContent = (wk.i + 1) + '/' + N; setArt(wk.i) }
          nb.onclick = function () { show(wk.i + 1) }; vb.onclick = function () { open(wk.i) };
          addEventListener('keydown', function (e) { var r = pin.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight || wk.s < .9 || $('case').style.display === 'block') return; if (e.key === 'ArrowRight') show(wk.i + 1); if (e.key === 'ArrowLeft') show(wk.i - 1) });
        })()
      }
      /* stacked panels (scroll-scrubbed, reversible) + hover on the clients list */
      (function () {
        var T = gsap.timeline({ scrollTrigger: { trigger: '#wksc', start: 'top -300%', end: 'top -690%', scrub: 1.2 } });
        function ent(p, t0) { T.fromTo(p + ' .st-h,' + p + ' .st-n,' + p + ' .st-d,' + p + ' .st-g,' + p + ' .st-u li,' + p + ' .st-l', { y: 80, opacity: 0 }, { y: 0, opacity: 1, ease: 'power3.out', duration: .55, stagger: .07 }, t0 + .25).fromTo(p + ' .st-m', { scale: 1.2, yPercent: 8 }, { scale: 1, yPercent: 0, ease: 'power2.out', duration: 1 }, t0) }
        var P = ['.st-a', '.st-b', '.st-c', '.st-e'];
        P.forEach(function (p, k) {
          var t = k * 1.3;
          if (k === 0) T.fromTo(p, { yPercent: 100 }, { yPercent: 0, ease: 'power3.inOut', duration: .8, immediateRender: true }, 0);
          else T.fromTo(p, { yPercent: 100 }, { yPercent: 0, ease: 'power3.inOut', duration: .8, immediateRender: true }, t);
          ent(p, t);
          if (k < P.length - 1) T.to(p, { yPercent: -5, rotation: -3, scale: .94, borderRadius: '28px', transformOrigin: '50% 50%', ease: 'power2.inOut', duration: .8 }, t + 1.3)
        });
        T.to({}, { duration: .7 }, 4.7);
        var xp = $('wkxp'), ls = $('cll'), it = [].slice.call(ls.children), mk = [].slice.call($('clm').children), D = 0;
        function pick(k, h) { it.forEach(function (li, i) { li.classList.toggle('on', i === k) }); mk.forEach(function (m, i) { m.classList.toggle('on', i === k) }); ls.classList.toggle('hv', h) }
        pick(D, false);
        it.forEach(function (li, i) { li.addEventListener('pointerenter', function () { pick(i, true) }) });
        ls.addEventListener('pointerleave', function () { pick(D, false) });
        xp.addEventListener('pointermove', function (e) { var r = xp.getBoundingClientRect(); xp.style.setProperty('--gx', (e.clientX - r.left) + 'px'); xp.style.setProperty('--gy', (e.clientY - r.top) + 'px'); xp.style.setProperty('--go', 1) });
        xp.addEventListener('pointerleave', function () { xp.style.setProperty('--go', 0) });
      })();
    })();
  

    /* hero: hanging ID card — Verlet lanyard + rigid card, rendered with Three.js */
    (function () {
      if (!window.THREE) return;
      var hero = document.getElementById('hero'), cv = document.getElementById('hcc'), hit = document.getElementById('hch'), reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
      function T(k) { var e = document.querySelector('#hcData [data-k="' + k + '"]'); return e ? e.textContent.trim() : '' }
      var R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, powerPreference: 'high-performance' });
      R.outputEncoding = THREE.sRGBEncoding; R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.08; R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap;
      var S = new THREE.Scene(), C = new THREE.PerspectiveCamera(30, 1.6, .1, 40), V = new THREE.Vector3();
      /* studio environment: overhead softbox + side strips, so metal and clear-coat reflections move with the card */
      (function () {
        var e = new THREE.Scene(); e.add(new THREE.Mesh(new THREE.SphereGeometry(10, 32, 16), new THREE.MeshBasicMaterial({ color: 0x07080b, side: THREE.BackSide })));
        function bx(w, h, x, y, z, c, i) { var m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); e.add(m) }
        bx(9, 3.2, 0, 7, 2, 0xffffff, 7); bx(1.1, 7, -6.5, 1, 3, 0xcfe0ff, 3.2); bx(1.1, 7, 6.5, 0, 2, 0xffe6cc, 2.4); bx(6, 1.2, 0, -5, 4, 0x8da0c8, .9); bx(1.2, 6, 5.5, -2.5, 3, 0xc8ff3d, 1.3);
        var pm = new THREE.PMREMGenerator(R); S.environment = pm.fromScene(e, .035).texture; pm.dispose()
      })();
      /* lights: soft overhead key (casts the card shadow), cool rim */
      var key = new THREE.SpotLight(0xfff4e6, 2.2, 14, .7, .9, 1.2); key.position.set(.45, 2.2, 4.6); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.radius = 7; key.shadow.bias = -.0004; S.add(key, key.target);
      var rim = new THREE.DirectionalLight(0x9fb6ff, .55); rim.position.set(-2.5, 1.5, -2); S.add(rim); S.add(new THREE.HemisphereLight(0x8fa6d0, 0x090a0d, .22));
      /* ---- environment: procedural rocks, reflective wet floor, lime + white accent lights ---- */
      var envG = new THREE.Group(); S.add(envG); var FY = .15;
      function hs(i, j) { var q = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return q - Math.floor(q) }
      function vn(a, b) { var i = Math.floor(a), j = Math.floor(b), fx = a - i, fy = b - j, u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy); return hs(i, j) * (1 - u) * (1 - v) + hs(i + 1, j) * u * (1 - v) + hs(i, j + 1) * (1 - u) * v + hs(i + 1, j + 1) * u * v }
      function fbm(a, b) { var q = 0, m = .5, f = 1, k; for (k = 0; k < 5; k++) { q += m * vn(a * f, b * f); f *= 2.07; m *= .5 } return q }
      function ridge(a, b) { var q = 0, m = .5, f = 1, k, n; for (k = 0; k < 5; k++) { n = 1 - Math.abs(vn(a * f, b * f) * 2 - 1); q += m * n * n; f *= 2.1; m *= .5 } return q }
      function gs(a, b, cx, cz, sx, sz) { var u = (a - cx) / sx, v = (b - cz) / sz; return Math.exp(-u * u - v * v) }
      var bumpT = (function () { var c = document.createElement('canvas'); c.width = c.height = 256; var x = c.getContext("2d"), d = x.createImageData(256, 256), i, j, v; for (j = 0; j < 256; j++)for (i = 0; i < 256; i++) { v = Math.round(255 * (.55 * fbm(i / 5, j / 5) + .45 * ridge(i / 11, j / 11))); d.data[(j * 256 + i) * 4] = d.data[(j * 256 + i) * 4 + 1] = d.data[(j * 256 + i) * 4 + 2] = v; d.data[(j * 256 + i) * 4 + 3] = 255 } x.putImageData(d, 0, 0); var t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(7, 4); t.anisotropy = 4; return t })();
      var rockM = new THREE.MeshStandardMaterial({ color: 0x707070, vertexColors: true, roughness: .7, metalness: .3, envMapIntensity: .38, bumpMap: bumpT, bumpScale: 2.4 });
      var clipP = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0); rockM.clippingPlanes = [clipP]; R.localClippingEnabled = true;
      function crag(a, b) { var wx = a + 1.1 * (fbm(a * 1.3 + 5, b * 1.3) - .5), wz = b + 1.1 * (fbm(a * 1.3, b * 1.3 + 9) - .5), q = 0, m = .5, f = 1, k, n; for (k = 0; k < 7; k++) { n = 1 - Math.abs(vn(wx * f, wz * f) * 2 - 1); q += m * n; f *= 2.13; m *= .5 } return q }
      var mg = new THREE.PlaneGeometry(7.2, 3.4, 320, 150); mg.rotateX(-Math.PI / 2);
      (function () {
        var p = mg.attributes.position, col = new Float32Array(p.count * 3), k, a, b, base, h, c, r, cr;
        for (k = 0; k < p.count; k++) {
          a = p.getX(k); b = p.getZ(k);
          base = .09 * gs(a, b, -.2, .05, 1.0, .65) + .16 * gs(a, b, -.85, -.05, .42, .4) + .12 * gs(a, b, -.5, -.45, .5, .3) + .14 * gs(a, b, 1.75, -.05, .35, .3) + .07 * gs(a, b, .7, -.1, .3, .3) + .12 * gs(a, b, -2.65, .3, .35, .55) + .19 * gs(a, b, 2.55, .2, .45, .65);
          r = crag(a * 2.1, b * 2.1); h = base * (.2 + 1.5 * r) + .05 * ridge(a * 7, b * 7) * Math.min(1, base * 9) + .012 * fbm(a * 34, b * 34) * Math.min(1, base * 9) - .03; p.setY(k, h);
          cr = Math.max(0, Math.min(1, (r - .7) / .22)); c = .03 + .05 * fbm(a * 9 + 2, b * 9) + .4 * cr * cr * Math.min(1, base * 6); col[k * 3] = c; col[k * 3 + 1] = c * 1.03; col[k * 3 + 2] = c * 1.1
        }
        mg.setAttribute('color', new THREE.BufferAttribute(col, 3)); mg.computeVertexNormals()
      })();
      var mound = new THREE.Mesh(mg, rockM); mound.position.set(0, FY, -.1); envG.add(mound);
      function boulder(r, x_, z_, sy, seed, ry) {
        var g = new THREE.SphereGeometry(r, 72, 44), p = g.attributes.position, v = new THREE.Vector3(), k, n, col = new Float32Array(p.count * 3), c, cr; for (k = 0; k < p.count; k++) { v.fromBufferAttribute(p, k).normalize(); cr = ridge(v.x * 3 + seed, v.y * 3 + v.z * 2.4); n = .55 + .95 * (1 - Math.abs(vn(v.x * 2.2 + seed, v.y * 2.2 + v.z * 1.7 + seed) * 2 - 1)) * (.55 + .7 * cr) + .05 * ridge(v.x * 9 + seed, v.y * 9 + v.z * 7); p.setXYZ(k, v.x * r * n, v.y * r * n * sy, v.z * r * n); c = .03 + .05 * fbm(v.x * 5 + seed, v.y * 5 + v.z * 5) + .3 * Math.max(0, cr - .7); col[k * 3] = c; col[k * 3 + 1] = c * 1.03; col[k * 3 + 2] = c * 1.1 }
        g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.computeVertexNormals(); var m = new THREE.Mesh(g, rockM); m.position.set(x_, FY - .03, z_); m.rotation.y = ry || 0; envG.add(m); return m
      }
      boulder(.42, -2.5, .55, .62, 1.3, .4); boulder(.4, 2.6, .4, .66, 4.1, 1.1); boulder(.2, -.6, .65, .55, 5.5, 1.5); boulder(.22, 1.7, .25, .6, 2.2, .7);
      /* mirror floor: real planar reflection of the card, rocks and lights, with a noisy dark wet-film overlay */
      var floor = new THREE.Reflector(new THREE.PlaneGeometry(14, 8), { color: 0x5b6170, textureWidth: 1024, textureHeight: 512, clipBias: .003 });
      floor.material.transparent = true; floor.material.depthWrite = false;
      floor.material.vertexShader = floor.material.vertexShader.replace('varying vec4 vUv;', 'varying vec4 vUv;varying vec2 vP;').replace('vUv = textureMatrix', 'vP = position.xy;vUv = textureMatrix');
      floor.material.fragmentShader = floor.material.fragmentShader.replace('varying vec4 vUv;', 'varying vec4 vUv;varying vec2 vP;').replace('vec4( blendOverlay( base.rgb, color ), 1.0 )', 'vec4( blendOverlay( base.rgb, color ), 1.0 - smoothstep( 1.9, 3.7, vP.y ) )');
      floor.material.fragmentShader = `uniform vec3 color;uniform sampler2D tDiffuse;varying vec4 vUv;varying vec2 vP;
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1.,0.)),f.x),mix(h2(i+vec2(0.,1.)),h2(i+vec2(1.,1.)),f.x),f.y);}
void main(){float d=clamp(vP.y/3.5,0.,1.);float wob=n2(vec2(vP.x*8.,vP.y*1.4))-.5;vec4 uv=vUv;uv.x+=wob*.012*uv.w;
float blur=(.012+.07*d)*uv.w;vec3 acc=vec3(0.);float ws=0.;
for(int i=-4;i<=4;i++){float k=float(i)/4.;float w=1.-abs(k)*.65;vec4 q=uv;q.y+=k*blur;acc+=texture2DProj(tDiffuse,q).rgb*w;ws+=w;}
vec3 base=acc/ws*vec3(1.7,1.7,1.8)*(1.-.6*d);
gl_FragColor=vec4(base,1.-smoothstep(1.9,3.7,vP.y));}`;
      floor.rotation.x = -Math.PI / 2; floor.position.set(0, FY, 1.4); floor.renderOrder = -1; envG.add(floor);
      (function () {
        var c = document.createElement('canvas'); c.width = c.height = 256; var x = c.getContext('2d'), i, j, d = x.createImageData(256, 256); for (i = 0; i < 256; i++)for (j = 0; j < 256; j++) { var n = fbm(i / 20, j / 3.2), v = Math.max(0, Math.min(255, (n - .3) * 430)); d.data[(j * 256 + i) * 4] = v; d.data[(j * 256 + i) * 4 + 1] = v; d.data[(j * 256 + i) * 4 + 2] = v; d.data[(j * 256 + i) * 4 + 3] = 255 } x.putImageData(d, 0, 0);
        var t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(5, 3);
        var o = new THREE.Mesh(new THREE.PlaneGeometry(14, 8), new THREE.MeshBasicMaterial({ color: 0x000000, alphaMap: t, transparent: true, opacity: .3, depthWrite: false })); o.rotation.x = -Math.PI / 2; o.position.set(0, FY + .003, 1.4); o.renderOrder = 0; envG.add(o)
      })();
      /* accent lights: one lime, two cool white; each gets a small glow and a light-streak bar whose mirror image makes the floor streaks */
      var gTex = (function () { var c = document.createElement('canvas'); c.width = c.height = 128; var x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.18, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c) })();
      var bTex = (function () { var c = document.createElement('canvas'); c.width = 32; c.height = 128; var x = c.getContext('2d'), d = x.createImageData(32, 128), i, j, v; for (j = 0; j < 128; j++)for (i = 0; i < 32; i++) { v = Math.exp(-Math.pow((i - 15.5) / 5, 2)) * Math.pow(j / 127, 1.6); d.data[(j * 32 + i) * 4] = d.data[(j * 32 + i) * 4 + 1] = d.data[(j * 32 + i) * 4 + 2] = 255; d.data[(j * 32 + i) * 4 + 3] = Math.round(255 * (1 - 0) * v * (1 - j / 127 * 0.0)) } x.putImageData(d, 0, 0); var t = new THREE.CanvasTexture(c); t.flipY = false; return t })();
      function accent(col, hex, x_, y_, z_, I, D, gs_) {
        var L = new THREE.PointLight(hex, I, D, 2); L.position.set(x_, y_, z_); envG.add(L);
        var sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: gTex, color: col, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: .85 })); sp.scale.setScalar(gs_); sp.position.set(x_, y_, z_); envG.add(sp);
        var bu = new THREE.Mesh(new THREE.SphereGeometry(.017, 14, 10), new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(2.2) })); bu.position.set(x_, y_, z_); envG.add(bu)
      }
      accent(0xc8ff3d, 0xc8ff3d, 1.3, .25, -.3, .8, 1.4, .24);
      accent(0xe6eeff, 0xdce8ff, -1.85, .23, -.3, .9, 1.6, .2);
      accent(0xe6eeff, 0xdce8ff, .66, .27, -.9, .7, 1.6, .18);
      /* ---- card ---- */
      var CW = 1, CH = 1.4, CT = .05, CR = .095, HY = CH / 2 - .11;
      function rr(w, h, r) { var s = new THREE.Shape(), x = -w / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h); s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return s }
      function slot(s) { var p = new THREE.Path(), w = .2, h = .052, x = -w / 2, y = HY - h / 2, r = h / 2; p.moveTo(x + r, y); p.lineTo(x + w - r, y); p.absarc(x + w - r, y + r, r, -Math.PI / 2, Math.PI / 2, false); p.lineTo(x + r, y + h); p.absarc(x + r, y + r, r, Math.PI / 2, Math.PI * 1.5, false); s.holes.push(p); return s }
      function face(back) { var g = new THREE.ShapeGeometry(slot(rr(CW, CH, CR)), 18), p = g.attributes.position, uv = g.attributes.uv, i; for (i = 0; i < p.count; i++)uv.setXY(i, (p.getX(i) + CW / 2) / CW, (p.getY(i) + CH / 2) / CH); if (back) { g.rotateY(Math.PI) } return g }
      var bodyG = new THREE.ExtrudeGeometry(slot(rr(CW, CH, CR)), { depth: CT - .012, bevelEnabled: true, bevelThickness: .006, bevelSize: .004, bevelSegments: 4, curveSegments: 18 }); bodyG.translate(0, 0, -(CT - .012) / 2);
      var body = new THREE.Mesh(bodyG, new THREE.MeshStandardMaterial({ color: 0x9aa3b2, emissive: 0x0a0f18, roughness: .34, metalness: .95, envMapIntensity: .7 })); body.castShadow = true;

      var fc = document.createElement('canvas'); fc.width = 1024; fc.height = 1434; var bc = document.createElement('canvas'); bc.width = 512; bc.height = 717;
      function tex(c) { var t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; t.anisotropy = R.capabilities.getMaxAnisotropy(); return t }
      var ft = tex(fc), bt = tex(bc);
      var front = new THREE.Mesh(face(false), new THREE.MeshPhysicalMaterial({ map: ft, roughness: .82, metalness: 0, clearcoat: 0, clearcoatRoughness: .8, envMapIntensity: .04 })); front.position.z = CT / 2 + .0006;
      var rear = new THREE.Mesh(face(true), new THREE.MeshPhysicalMaterial({ map: bt, roughness: .5, metalness: 0, clearcoat: .6, clearcoatRoughness: .3, envMapIntensity: .6 })); rear.position.z = -CT / 2 - .0006;
      var tilt = new THREE.Group(); var glow = new THREE.Mesh(bodyG, new THREE.MeshBasicMaterial({ color: 0xc8e1ff, transparent: true, opacity: .05, side: THREE.BackSide, blending: THREE.AdditiveBlending, depthWrite: false })); glow.scale.set(1.022, 1.016, 1.4); tilt.add(body, glow, front, rear); var cardG = new THREE.Group(); cardG.add(tilt); S.add(cardG);
      function paint() {
        var x = fc.getContext('2d'), W = 1024, H = 1434, im = document.getElementById('hcPhoto'), ok = im && im.getAttribute('src') && im.complete && im.naturalWidth, g, m = 64, F = 'Archivo, "Helvetica Neue", Arial, sans-serif', MF = '"IBM Plex Mono", ui-monospace, monospace';
        if (ok) { var k = Math.max(W / im.naturalWidth, H / im.naturalHeight), w = im.naturalWidth * k, h = im.naturalHeight * k; x.drawImage(im, (W - w) / 2, (H - h) / 2, w, h) }
        else {
          g = x.createLinearGradient(0, 0, W * .6, H); g.addColorStop(0, '#274a86'); g.addColorStop(.55, '#16294f'); g.addColorStop(1, '#050a14'); x.fillStyle = g; x.fillRect(0, 0, W, H);
          x.fillStyle = 'rgba(255,255,255,.55)'; x.font = '500 30px ' + MF; x.textAlign = 'center'; x.fillText('ADD YOUR PHOTO', W / 2, H * .4); x.textAlign = 'left'
        }
        x.save(); x.globalCompositeOperation = 'soft-light'; g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1d4272'); g.addColorStop(.22, '#3b5c8d'); g.addColorStop(.45, '#122b47'); g.addColorStop(.68, '#171f2d'); g.addColorStop(1, '#030911'); x.fillStyle = g; x.fillRect(0, 0, W, H); x.restore(); x.save(); x.globalAlpha = .22; x.globalCompositeOperation = 'color'; g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1d4272'); g.addColorStop(.22, '#3b5c8d'); g.addColorStop(.45, '#122b47'); g.addColorStop(.68, '#171f2d'); g.addColorStop(1, '#030911'); x.fillStyle = g; x.fillRect(0, 0, W, H); x.restore(); g = x.createLinearGradient(0, H * .66, 0, H); g.addColorStop(0, 'rgba(23,31,45,0)'); g.addColorStop(1, 'rgba(3,9,17,.62)'); x.fillStyle = g; x.fillRect(0, H * .66, W, H * .34);
        x.textBaseline = 'alphabetic'; x.fillStyle = '#fff'; x.strokeStyle = '#fff'; x.lineWidth = 4; x.beginPath(); x.arc(m + 34, m + 38, 38, 0, 7); x.stroke(); x.font = '700 31px ' + F; x.textAlign = 'center'; x.fillText(T('tag'), m + 34, m + 49);
        x.textAlign = 'right'; x.font = '600 34px ' + F; x.fillText(T('label1'), W - m, m + 28); x.fillText(T('label2'), W - m, m + 70); x.textAlign = 'left';
        x.font = '700 94px ' + F; if ('letterSpacing' in x) x.letterSpacing = '-2px'; x.fillStyle = '#fff'; x.fillText(T('name'), m, 1086); if ('letterSpacing' in x) x.letterSpacing = '0px';
        x.fillStyle = '#c4e615'; x.font = '600 64px ' + F; x.fillText(T('role'), m, 1162);
        x.fillStyle = 'rgba(255,255,255,.5)'; x.fillRect(m, 1198, W - 2 * m, 2);
        x.fillStyle = '#fefefe'; x.font = '500 52px ' + F; x.fillText(T('line1'), m, 1272); x.fillText(T('line2'), m, 1332);
        x.fillStyle = '#fefefe'; x.font = '500 36px ' + MF; x.fillText(T('skills'), m, 1396);
        (function () {
          function rr(a, b, w, h, r) { x.beginPath(); x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath() }
          var e = x.createLinearGradient(0, 0, W, H); e.addColorStop(0, 'rgba(253,254,254,.7)'); e.addColorStop(.3, 'rgba(253,254,254,.3)'); e.addColorStop(.7, 'rgba(253,254,254,.3)'); e.addColorStop(1, 'rgba(253,254,254,.7)');
          x.save(); rr(0, 0, W, H, 98); x.clip(); rr(5, 5, W - 10, H - 10, 92); x.shadowColor = 'rgba(200,225,255,.3)'; x.shadowBlur = 20; x.lineWidth = 8; x.strokeStyle = 'rgba(255,255,255,.1)'; x.stroke(); x.shadowBlur = 0; x.lineWidth = 3; x.strokeStyle = e; x.stroke(); x.restore()
        })();
        ft.needsUpdate = true;
        var y = bc.getContext('2d'); g = y.createLinearGradient(0, 0, 512, 717); g.addColorStop(0, '#122b47'); g.addColorStop(.6, '#171f2d'); g.addColorStop(1, '#030911'); y.fillStyle = g; y.fillRect(0, 0, 512, 717); y.textAlign = 'center'; y.fillStyle = 'rgba(255,255,255,.85)'; y.font = '600 44px ' + F; y.fillText(T('name'), 256, 330); y.fillStyle = '#c8ff3d'; y.font = '500 26px ' + F; y.fillText(T('role'), 256, 370); bt.needsUpdate = true
      }
      paint(); var ph = document.getElementById('hcPhoto'); ph.onload = paint; if (document.fonts && document.fonts.ready) document.fonts.ready.then(paint);
      /* ---- lanyard strap (ribbon) ---- */
      var N = 10, SEG = .08, CL = .27, LC = 1.2, WS = .22, rb = new THREE.BufferGeometry(), rp = new Float32Array((N + 1) * 2 * 3), ru = new Float32Array((N + 1) * 2 * 2), ri = [], i;
      for (i = 0; i <= N; i++) { ru[i * 4] = 0; ru[i * 4 + 1] = i / N * 4; ru[i * 4 + 2] = 1; ru[i * 4 + 3] = i / N * 4; if (i < N) { var a = i * 2; ri.push(a, a + 1, a + 2, a + 1, a + 3, a + 2) } }
      rb.setAttribute('position', new THREE.BufferAttribute(rp, 3)); rb.setAttribute('uv', new THREE.BufferAttribute(ru, 2)); rb.setIndex(ri);
      var sc = document.createElement('canvas'); sc.width = 256; sc.height = 512; (function () {
        var x = sc.getContext('2d'), j, q, v; x.fillStyle = '#0a0b0d'; x.fillRect(0, 0, 256, 512);
        for (j = 0; j < 512; j += 4) { for (q = 0; q < 256; q += 4) { v = ((q + j) >> 2) & 3; x.fillStyle = v === 0 ? 'rgba(255,255,255,.16)' : v === 1 ? 'rgba(255,255,255,.06)' : v === 2 ? 'rgba(0,0,0,.4)' : 'rgba(0,0,0,.15)'; x.fillRect(q, j, 4, 4) } }
        x.fillStyle = 'rgba(255,255,255,.2)'; x.fillRect(0, 0, 5, 512); x.fillRect(251, 0, 5, 512); x.fillStyle = 'rgba(0,0,0,.55)'; x.fillRect(8, 0, 6, 512); x.fillRect(242, 0, 6, 512);
        x.strokeStyle = 'rgba(210,215,225,.55)'; x.setLineDash([12, 9]); x.lineWidth = 3; x.beginPath(); x.moveTo(26, 0); x.lineTo(26, 512); x.moveTo(230, 0); x.lineTo(230, 512); x.stroke()
      })();
      var st = new THREE.CanvasTexture(sc); st.encoding = THREE.sRGBEncoding; st.wrapT = THREE.RepeatWrapping; st.anisotropy = 8;
      var strap = new THREE.Mesh(rb, new THREE.MeshStandardMaterial({ map: st, color: 0xc4c4c8, bumpMap: st, bumpScale: 1.4, roughness: .72, metalness: .05, envMapIntensity: .4, side: THREE.DoubleSide })); strap.castShadow = true; strap.receiveShadow = true; strap.frustumCulled = false; S.add(strap);
      /* ---- metal clip: D-ring on the strap + clasp loop through the card slot ---- */
      var metal = new THREE.MeshStandardMaterial({ color: 0xa9afba, metalness: 1, roughness: .4, envMapIntensity: .62 });
      function loop(w, h, r, rad) {
        var pts = [], n = 28, k, hw = w / 2, hh = h / 2, rr_ = Math.min(r, hw, hh), cx, cy, a;[[hw - rr_, hh - rr_, 0], [-hw + rr_, hh - rr_, 90], [-hw + rr_, -hh + rr_, 180], [hw - rr_, -hh + rr_, 270]].forEach(function (c) { for (k = 0; k <= 7; k++) { a = (c[2] + 90 * k / 7) * Math.PI / 180; pts.push(new THREE.Vector3(c[0] + rr_ * Math.cos(a), c[1] + rr_ * Math.sin(a), 0)) } });
        return new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true, 'centripetal'), 96, rad, 12, true), metal)
      }
      var clip = new THREE.Group(), dr = loop(.24, .15, .05, .014), cl = loop(.115, .28, .05, .014), sw = new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, .07, 20), metal);
      dr.position.y = -.02; cl.position.y = -.2; sw.position.y = -.095; dr.castShadow = cl.castShadow = sw.castShadow = true; clip.add(dr, cl, sw); S.add(clip); cardG.traverse(function (o) { o.layers.set(1) }); strap.layers.set(1); clip.traverse(function (o) { o.layers.set(1) }); key.layers.enable(1); rim.layers.enable(1); S.traverse(function (o) { if (o.isHemisphereLight) o.layers.enable(1) });
      function draw() { R.autoClear = false; R.clear(); C.layers.set(0); R.render(S, C); R.clearDepth(); C.layers.set(1); R.render(S, C) }
      /* ---- physics: particles 0..N strap (0 anchored), N+1 = card hole H, N+2 = card bottom B ---- */
      var NP = N + 3, iH = N + 1, iB = N + 2, x = new Float32Array(NP), y = new Float32Array(NP), ox = new Float32Array(NP), oy = new Float32Array(NP), G = 7, DT = 1 / 120, tm = 0, ax_ = 0, ay_ = 0;
      var DAMP = reduce ? .96 : .9952, LEAN = .6, pt = { x: 0, y: 0, on: false, in_: false }, drag = { on: false, s: 0, o: 0, gx: 0, gy: 0 }, tl = { x: 0, y: 0, f: 0 }, vw = 3, vh = 2.7;
      function reset() { var k, a = .2; for (k = 0; k <= N; k++) { x[k] = ax_; y[k] = ay_ - k * SEG } x[iH] = ax_; y[iH] = ay_ - N * SEG - CL; x[iB] = ax_ + Math.sin(a) * LC; y[iB] = y[iH] - Math.cos(a) * LC; for (k = 0; k < NP; k++) { ox[k] = x[k]; oy[k] = y[k] } }
      function dist(a, b, rest, wa, wb) { var dx = x[b] - x[a], dy = y[b] - y[a], d = Math.sqrt(dx * dx + dy * dy) || 1e-6, df = (d - rest) / d / (wa + wb); x[a] += dx * df * wa; y[a] += dy * df * wa; x[b] -= dx * df * wb; y[b] -= dy * df * wb }
      function step() {
        var k, it, dir, px, py, dx, dy, d, ix, iy, vx, vy, fx, fy, m; tm += DT;
        d = Math.sqrt((x[iB] - x[iH]) * (x[iB] - x[iH]) + (y[iB] - y[iH]) * (y[iB] - y[iH])) || 1; dx = (x[iB] - x[iH]) / d; dy = (y[iB] - y[iH]) / d;
        var aX = new Array(NP), aY = new Array(NP); for (k = 0; k < NP; k++) { aX[k] = 0; aY[k] = -G }
        if (!reduce && !drag.on) { var w = Math.sin(tm * 2.05) * .62 + Math.sin(tm * 1.37 + 1.3) * .38, sw_ = .17; aX[iB] += w * sw_; aX[iH] += w * sw_ * .5 }
        if (!drag.on) { aX[iB] += LEAN; aX[iH] += LEAN * .5 }
        if (!drag.on && tl.f > 0) { var cxw = (x[iH] + x[iB]) / 2, f = tl.f; aX[iB] += (pt.x - cxw) * .22 * f; aX[iH] += (pt.x - cxw) * .1 * f }
        if (drag.on) {
          var gx = x[iH] + dx * drag.s * LC - dy * drag.o, gy = y[iH] + dy * drag.s * LC + dx * drag.o, vgx = ((x[iH] - ox[iH]) * (1 - drag.s) + (x[iB] - ox[iB]) * drag.s) / DT, vgy = ((y[iH] - oy[iH]) * (1 - drag.s) + (y[iB] - oy[iB]) * drag.s) / DT;
          fx = 70 * (pt.x - gx) - 9 * vgx; fy = 70 * (pt.y - gy) - 9 * vgy; m = Math.sqrt(fx * fx + fy * fy); if (m > 130) { fx *= 130 / m; fy *= 130 / m }
          aX[iH] += fx * (1 - drag.s) * 1.4; aY[iH] += fy * (1 - drag.s) * 1.4; aX[iB] += fx * drag.s * 1.4; aY[iB] += fy * drag.s * 1.4
        }
        for (k = 1; k < NP; k++) { vx = (x[k] - ox[k]) * DAMP; vy = (y[k] - oy[k]) * DAMP; m = Math.sqrt(vx * vx + vy * vy); if (m > .05) { vx *= .05 / m; vy *= .05 / m } ox[k] = x[k]; oy[k] = y[k]; x[k] += vx + aX[k] * DT * DT; y[k] += vy + aY[k] * DT * DT }
        for (it = 0; it < 14; it++) {
          x[0] = ax_; y[0] = ay_;
          for (k = 0; k < N; k++)dist(k, k + 1, SEG, k ? 1 : 0, 1);
          dist(N, iH, CL, 1, 1.2); dist(iH, iB, LC, 1, 1);
          for (k = 1; k < N; k++) { x[k] += ((x[k - 1] + x[k + 1]) / 2 - x[k]) * .035; y[k] += ((y[k - 1] + y[k + 1]) / 2 - y[k]) * .035 }
        }
        x[0] = ax_; y[0] = ay_
      }
      /* ---- scene sync ---- */
      var psi = 0, tiltX = 0, tiltY = 0, pxw = 1, rect = { l: 0, t: 0, w: 1, h: 1 };
      function sync() {
        var dx = x[iB] - x[iH], dy = y[iB] - y[iH], d = Math.sqrt(dx * dx + dy * dy) || 1, ux = dx / d, uy = dy / d; psi = Math.atan2(ux, -uy);
        var cx = x[iH] + ux * HY, cy = y[iH] + uy * HY; cardG.position.set(cx, cy, 0); cardG.rotation.z = psi;
        var vxs = (x[iB] - ox[iB]) / DT; tiltY += ((Math.max(-.1, Math.min(.1, tl.x)) + vxs * .08) - tiltY) * .08; tiltX += ((tl.y) - tiltX) * .08; tilt.rotation.set(tiltX, tiltY, 0);
        var p = rp, k, tx, ty, l, nx, ny, w = WS / 2;
        for (k = 0; k <= N; k++) { var a = k ? k - 1 : 0, b = k < N ? k + 1 : N; tx = x[b] - x[a]; ty = y[b] - y[a]; l = Math.sqrt(tx * tx + ty * ty) || 1; nx = -ty / l; ny = tx / l; p[k * 6] = x[k] + nx * w; p[k * 6 + 1] = y[k] + ny * w; p[k * 6 + 2] = .012 + .006 * Math.sin(k * 2.3 + psi * 3) + .007 * Math.sin(k * 1.3 + psi * 2); p[k * 6 + 3] = x[k] - nx * w; p[k * 6 + 4] = y[k] - ny * w; p[k * 6 + 5] = .012 + .006 * Math.sin(k * 2.3 + psi * 3) - .007 * Math.sin(k * 1.3 + psi * 2) }
        rb.attributes.position.needsUpdate = true; rb.computeVertexNormals();
        var ex = x[iH] - x[N], ey = y[iH] - y[N], el = Math.sqrt(ex * ex + ey * ey) || 1; clip.position.set(x[N], y[N], .02); clip.rotation.z = Math.atan2(ex / el, -ey / el);
        V.set(cx, cy, 0).project(C); var sx = (V.x * .5 + .5) * cv.clientWidth, sy = (-V.y * .5 + .5) * cv.clientHeight;
        hit.style.width = (CW * pxw * 1.02) + 'px'; hit.style.height = (CH * pxw * 1.02) + 'px'; hit.style.transform = 'translate(' + sx + 'px,' + sy + 'px) rotate(' + (-psi) + 'rad) translate(-50%,-50%)'; hit.dataset.a = psi.toFixed(3)
      }
      /* ---- sizing ---- */
      function size() {
        var w = cv.parentNode.clientWidth, h = cv.parentNode.clientHeight; if (!w || !h) return; R.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); R.setSize(w, h, false); var asp = w / h;
        vh = asp < 1 ? 2.8 : 2.05; vw = vh * asp; C.aspect = asp; C.fov = 30; C.updateProjectionMatrix(); var dst = vh / 2 / Math.tan(15 * Math.PI / 180); C.position.set(0, 0, dst); C.lookAt(0, 0, 0);
        pxw = h / vh; key.target.position.set(0, 0, 0); ax_ = -.015 * vw; ay_ = vh / 2 + .5; envG.position.set(0, -vh / 2, 0); envG.scale.setScalar(vh / 2.5); clipP.constant = -(-vh / 2 + FY * vh / 2.5); pin_()
      }
      function pin_() { x[0] = ax_; y[0] = ay_ }
      /* ---- pointer ---- */
      function wp(e) { var r = cv.getBoundingClientRect(); return [(((e.clientX - r.left) / r.width) - .5) * vw, -(((e.clientY - r.top) / r.height) - .5) * vh] }
      addEventListener('pointermove', function (e) { var q = wp(e), r = hero.getBoundingClientRect(); pt.x = q[0]; pt.y = q[1]; pt.in_ = e.clientY > r.top && e.clientY < r.bottom && e.clientX > r.left && e.clientX < r.right }, { passive: true });
      document.addEventListener('pointerleave', function () { pt.in_ = false });
      hit.addEventListener('pointerdown', function (e) {
        e.preventDefault(); var q = wp(e), dx = x[iB] - x[iH], dy = y[iB] - y[iH], d = Math.sqrt(dx * dx + dy * dy), ux = dx / d, uy = dy / d, rx = q[0] - x[iH], ry = q[1] - y[iH];
        drag.s = Math.max(0, Math.min(1, (rx * ux + ry * uy) / LC)); drag.o = -(rx * (-uy) + ry * ux) * -1; drag.o = rx * (-uy) + ry * ux; drag.o = Math.max(-.3, Math.min(.3, drag.o));
        pt.x = q[0]; pt.y = q[1]; drag.on = true; hit.classList.add('dn'); try { hit.setPointerCapture(e.pointerId) } catch (_) { }
      });
      function up() { drag.on = false; hit.classList.remove('dn') }
      hit.addEventListener('pointerup', up); hit.addEventListener('pointercancel', up); hit.addEventListener('lostpointercapture', up);
      /* ---- loop ---- */
      var run = false, raf = 0, last = 0, acc = 0;
      function frame(t) {
        if (!run) return; raf = requestAnimationFrame(frame); var dt = Math.min((t - last) / 1000 || .016, .05); last = t; acc += dt; var n = 0;
        var target = (!drag.on && pt.in_ && !reduce) ? 1 : 0; var cxw = (x[iH] + x[iB]) / 2, cyw = (y[iH] + y[iB]) / 2, dd = Math.hypot(pt.x - cxw, pt.y - cyw), prox = target ? Math.max(0, Math.min(1, (1.7 - dd) / 1.2)) : 0; prox = prox * prox * (3 - 2 * prox);
        tl.f += (prox - tl.f) * .06; tl.x += ((pt.x - cxw) * .1 * tl.f - tl.x) * .1; tl.y += ((-(pt.y - cyw)) * .05 * tl.f - tl.y) * .1;
        while (acc >= DT && n < 5) { step(); acc -= DT; n++ } if (n === 5) acc = 0; sync(); draw()
      }
      function go() { if (run) return; run = true; last = performance.now(); raf = requestAnimationFrame(frame) } function halt() { run = false; cancelAnimationFrame(raf) }
      new IntersectionObserver(function (e) { e[0].isIntersecting ? go() : halt() }, { rootMargin: '80px' }).observe(hero);
      document.addEventListener('visibilitychange', function () { document.hidden ? halt() : go() });
      size(); reset(); addEventListener('resize', size); sync(); draw();
      document.addEventListener('hero:in', function () { cv.classList.add('on'); if (!reduce) { ox[iB] -= .0022; ox[iH] -= .0011 } });
      document.addEventListener('hero:out', function () { cv.classList.remove('on') });
      if (reduce) cv.classList.add('on');
    })();
  

    (function () {
      var t = document.getElementById('nvt'), m = document.getElementById('nvm'); if (!t || !m) return;
      function set(o) { m.classList.toggle('on', o); t.setAttribute('aria-expanded', o); m.setAttribute('aria-hidden', !o); t.textContent = o ? 'Close' : 'Menu'; document.body.style.overflow = o ? 'hidden' : '' }
      t.addEventListener('click', function () { set(!m.classList.contains('on')) });
      m.addEventListener('click', function (e) { if (e.target.closest('a')) set(false) });
      addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false) });
      addEventListener('resize', function () { if (innerWidth > 700) set(false) });
    })();
  

    /* Cursor system. Reads page state only; never writes card/physics state.
       Magnets use the independent CSS `translate` property so they can't clash with element transforms. */
    (function () {
      if (!matchMedia('(hover:hover) and (pointer:fine)').matches) return;
      var H = document.documentElement, d = document.getElementById('cxd'), r = document.getElementById('cxr'), hit = document.getElementById('hch');
      var red = matchMedia('(prefers-reduced-motion:reduce)').matches;
      var mx = -100, my = -100, dx = mx, dy = my, rx = mx, ry = my, seen = 0, OX = 0, OY = 0;
      var scNow = 1, cg = document.getElementById('cxg'), cx2 = cg.getContext('2d'), DPR = Math.min(devicePixelRatio || 1, 2), CW = 0, CH = 0;
      function fit() { CW = innerWidth; CH = innerHeight; cg.width = Math.round(CW * DPR); cg.height = Math.round(CH * DPR); cx2.setTransform(DPR, 0, 0, DPR, 0, 0) }
      fit(); addEventListener('resize', fit);
      var RS = [15, 13.5, 12, 10.5, 9, 7.5, 6, 4.8, 3.6, 2.6], RATE = [44, 30, 24, 20, 17, 15, 13, 12, 11, 10], blob = RS.map(function () { return { x: -100, y: -100 } }), lastT = performance.now(), dirty = null, lastMv = 0;
      function drawBlob(t, sc) {
        var pts = [], i, j;
        for (i = 0; i < blob.length; i++)pts.push({ x: blob[i].x, y: blob[i].y, r: RS[i] * sc });
        var minx = 1e9, miny = 1e9, maxx = -1e9, maxy = -1e9;
        if (dirty) cx2.clearRect(dirty[0], dirty[1], dirty[2] - dirty[0], dirty[3] - dirty[1]);
        cx2.fillStyle = '#8fbf1d'; cx2.beginPath();
        for (i = 0; i < pts.length - 1; i++) {
          var p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
          var dd = Math.hypot(p2.x - p1.x, p2.y - p1.y), NS_ = Math.max(4, Math.min(40, Math.ceil(dd / (Math.max(1.5, p2.r) * .55))));
          for (j = 0; j < NS_; j++) {
            var u = j / NS_, u2 = u * u, u3 = u2 * u;
            var x = .5 * ((2 * p1.x) + (-p0.x + p2.x) * u + (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * u2 + (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * u3);
            var y = .5 * ((2 * p1.y) + (-p0.y + p2.y) * u + (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * u2 + (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * u3);
            var rr = p1.r + (p2.r - p1.r) * u;
            cx2.moveTo(x + rr, y); cx2.arc(x, y, rr, 0, 6.2832);
            if (x - rr < minx) minx = x - rr; if (y - rr < miny) miny = y - rr; if (x + rr > maxx) maxx = x + rr; if (y + rr > maxy) maxy = y + rr
          }
        }
        var L = pts[pts.length - 1]; cx2.moveTo(L.x + L.r, L.y); cx2.arc(L.x, L.y, L.r, 0, 6.2832);
        cx2.fill();
        dirty = [Math.floor(minx) - 3, Math.floor(miny) - 3, Math.ceil(maxx) + 3, Math.ceil(maxy) + 3]
      }
      var SEL = 'a,button,.chip,.btn,.sb,.pill,.roll,[role=button],.cl-list li';
      var MAG = '.sb,.btn,.pill,#cl,nav button,.wk-n,.wk-v,.st-l,.chip';
      var MAXD = 6, mags = new Map(), cur = null;
      function mget(el) { var o = mags.get(el); if (!o) { o = { x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0 }; mags.set(el, o) } return o }
      addEventListener('pointermove', function (e) {
        if (e.pointerType && e.pointerType !== 'mouse') return;
        H.classList.remove('cx-kb');
        mx = e.clientX; my = e.clientY; lastMv = performance.now();
        if (!seen) { seen = 1; dx = rx = mx; dy = ry = my }
        H.classList.add('cx-show');
        var el = e.target, hold = !!(hit && hit.classList.contains('dn')), onCard = !!(el.closest && el.closest('.hc-h')), lk = el.closest && el.closest(SEL);
        H.classList.toggle('cx-hold', hold);
        H.classList.toggle('cx-grab', onCard && !hold);
        H.classList.toggle('cx-arrow', !onCard && !hold && !!lk);
        cur = (!onCard && !hold) ? (el.closest && el.closest(MAG)) : null;
      }, { passive: true });
      addEventListener('pointerdown', function () { setTimeout(function () { H.classList.toggle('cx-hold', !!(hit && hit.classList.contains('dn'))); if (H.classList.contains('cx-hold')) H.classList.remove('cx-grab') }, 0) });
      addEventListener('pointerup', function () { setTimeout(function () { var hd = !!(hit && hit.classList.contains('dn')); H.classList.toggle('cx-hold', hd); if (!hd) { var u = document.elementFromPoint(mx, my); H.classList.toggle('cx-grab', !!(u && u.closest && u.closest('.hc-h'))) } }, 0) });
      document.addEventListener('mouseleave', function () { H.classList.remove('cx-show'); cur = null });
      document.addEventListener('mouseenter', function () { if (seen) H.classList.add('cx-show') });
      addEventListener('keydown', function (e) { if (e.key === 'Tab') H.classList.add('cx-kb') });
      function tick() {
        var now = performance.now(), dt = Math.min(.1, (now - lastT) / 1000); lastT = now;
        var px = mx, py = my, moved = 0;
        for (var i = 0; i < blob.length; i++) {
          var bb = blob[i]; if (!seen) { bb.x = mx; bb.y = my }
          var a_ = red ? 1 : 1 - Math.exp(-dt * RATE[i] * ((now - lastMv) > 120 ? .55 : 1)), ox_ = (px - bb.x) * a_, oy_ = (py - bb.y) * a_; bb.x += ox_; bb.y += oy_;
          if (Math.abs(px - bb.x) > .15 || Math.abs(py - bb.y) > .15) moved = 1;
          px = bb.x; py = bb.y
        }
        var it = (now - lastMv) / 1000, idle = it > .12, f = idle ? Math.max(0, 1 - (it - .12) / 1.35) : 1;
        scNow += (f - scNow) * Math.min(1, dt * (idle ? 24 : 16));
        if (H.classList.contains('cx-idle')) H.classList.remove('cx-idle');
        if (H.classList.contains('cx-show') && !H.classList.contains('cx-arrow') && !H.classList.contains('cx-grab') && !H.classList.contains('cx-hold') && scNow > .04) drawBlob(now, scNow);
        else if (dirty) { cx2.clearRect(dirty[0], dirty[1], dirty[2] - dirty[0], dirty[3] - dirty[1]); dirty = null }
        var kd = red ? 1 : 1 - Math.exp(-dt * 42), kr = red ? 1 : 1 - Math.exp(-dt * 17);
        dx += (mx - dx) * kd; dy += (my - dy) * kd; rx += (mx - rx) * kr; ry += (my - ry) * kr;
        d.style.transform = 'translate3d(' + dx + 'px,' + dy + 'px,0)';
        r.style.transform = 'translate3d(' + (rx + OX) + 'px,' + (ry + OY) + 'px,0)';
        if (!red) {
          if (cur) {
            var o = mget(cur), b = cur.getBoundingClientRect(), cx = b.left + b.width / 2 - o.x, cy = b.top + b.height / 2 - o.y;
            var ox = (mx - cx) * .18, oy = (my - cy) * .18, m = Math.hypot(ox, oy); if (m > MAXD) { ox *= MAXD / m; oy *= MAXD / m } o.tx = ox; o.ty = oy
          }
          mags.forEach(function (o, el) {
            if (el !== cur) { o.tx = 0; o.ty = 0 }
            o.vx = (o.vx + (o.tx - o.x) * .16) * .74; o.vy = (o.vy + (o.ty - o.y) * .16) * .74; o.x += o.vx; o.y += o.vy;
            if (el !== cur && Math.abs(o.x) < .02 && Math.abs(o.y) < .02 && Math.abs(o.vx) < .02 && Math.abs(o.vy) < .02) { el.style.translate = ''; mags.delete(el) }
            else el.style.translate = o.x.toFixed(2) + 'px ' + o.y.toFixed(2) + 'px'
          })
        }
        requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick);
    })();
  