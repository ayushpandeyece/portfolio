if (window.lucide) lucide.createIcons();

    // =========================================================================
    // 1. REAL RESUME PDF DOWNLOAD (EMBEDDED BASE64 FROM UPLOADED PDF)
    // =========================================================================
    const RESUME_DATA_URI = "assets/documents/Ayush_Pandey_Resume.pdf";
    function downloadResume() {
      const a = document.createElement('a');
      a.href = RESUME_DATA_URI;
      a.download = 'Ayush_Pandey_Resume.pdf';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      showToast('Downloading Ayush_Pandey_Resume.pdf');
    }

    // =========================================================================
    // 2. BOOT CURTAIN SCRAMBLE
    // =========================================================================
    const bootCurtain = document.getElementById('boot-curtain');
    const bootBar = document.getElementById('boot-bar');
    const bootNum = document.getElementById('boot-num');
    const bootWord = document.getElementById('boot-word');
    const titleStr = 'AYUSH PANDEY';
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ·/';
    let bp = 0;
    const bt = setInterval(() => {
      bp = Math.min(100, bp + 6);
      bootBar.style.width = bp + '%';
      bootNum.textContent = String(bp).padStart(2, '0') + '%';
      bootWord.textContent = titleStr.split('').map((c, idx) => {
        if (c === ' ') return ' ';
        return (idx / titleStr.length) * 85 < bp ? c : chars[Math.floor(Math.random() * chars.length)];
      }).join('');
      if (bp >= 100) {
        clearInterval(bt);
        setTimeout(() => bootCurtain.classList.add('open'), 200);
      }
    }, 30);

    // =========================================================================
    // 3. FLOATING GOLDEN SAND-DUST PARTICLE FIELD + CLICK RIPPLES
    // =========================================================================
    const sc = document.getElementById('sand-canvas');
    const sctx = sc.getContext('2d');
    let sw = 0, sh = 0;
    const mx = { x: -999, y: -999 };
    const grains = [];

    function resizeSand() {
      sw = sc.width = window.innerWidth;
      sh = sc.height = window.innerHeight;
    }
    resizeSand();
    window.addEventListener('resize', resizeSand);
    window.addEventListener('mousemove', (e) => { mx.x = e.clientX; mx.y = e.clientY; });

    for (let i = 0; i < 65; i++) {
      grains.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() * 0.4) + 0.12,
        vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 2.2 + 0.8,
        a: Math.random() * 0.35 + 0.14
      });
    }

    function spawnRipple(x, y) {
      const ring = document.createElement('div');
      ring.className = 'click-ring';
      ring.style.left = x + 'px';
      ring.style.top = y + 'px';
      ring.style.width = '48px';
      ring.style.height = '48px';
      document.body.appendChild(ring);
      setTimeout(() => ring.remove(), 900);
    }

    document.getElementById('ripple-btn').addEventListener('click', (e) => {
      const r = e.target.getBoundingClientRect();
      spawnRipple(r.left + r.width / 2, r.top + r.height / 2);
      setTimeout(() => spawnRipple(window.innerWidth * 0.65, window.innerHeight * 0.45), 140);
      showToast('Golden sand wave triggered!');
    });
    window.addEventListener('click', (e) => {
      if (!e.target.closest('a, button, input, textarea')) spawnRipple(e.clientX, e.clientY);
    });

    function animateSand() {
      sctx.clearRect(0, 0, sw, sh);
      for (let i = 0; i < grains.length; i++) {
        const g = grains[i];
        g.x += g.vx;
        g.y += g.vy;
        if (g.x > sw + 10) g.x = -10;
        if (g.y < -10) g.y = sh + 10;
        if (g.y > sh + 10) g.y = -10;

        const dx = g.x - mx.x;
        const dy = g.y - mx.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 120 && dist > 1) {
          g.x += (dx / dist) * 1.4;
          g.y += (dy / dist) * 1.4;
        }

        sctx.beginPath();
        sctx.arc(g.x, g.y, g.r, 0, Math.PI * 2);
        sctx.fillStyle = i % 3 === 0
          ? `rgba(181, 101, 48, ${g.a})`
          : `rgba(197, 142, 70, ${g.a})`;
        sctx.fill();
      }
      requestAnimationFrame(animateSand);
    }
    animateSand();

    // =========================================================================
    // 4. 3D PORTRAIT TILT + MAGNETIC BUTTONS + SPOTLIGHT CARDS
    // =========================================================================
    const pStage = document.getElementById('portrait-stage');
    const pCard = document.getElementById('portrait-card');
    const pSheen = document.getElementById('portrait-sheen');
    if (pStage && pCard) {
      pStage.addEventListener('mousemove', (e) => {
        const r = pStage.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        pCard.style.transform = `rotateX(${(0.5 - py) * 16}deg) rotateY(${(px - 0.5) * 16}deg)`;
        pSheen.style.background = `radial-gradient(280px circle at ${px * 100}% ${py * 100}%, rgba(197,142,70,0.22), transparent 65%)`;
      });
      pStage.addEventListener('mouseleave', () => { pCard.style.transform = 'rotateX(0deg) rotateY(0deg)'; });
    }

    document.addEventListener('mousemove', (e) => {
      document.querySelectorAll('.sand-card').forEach((c) => {
        const r = c.getBoundingClientRect();
        c.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        c.style.setProperty('--my', (e.clientY - r.top) + 'px');
      });
    });

    // Subtle magnetic button pull
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      document.querySelectorAll('.mag-btn').forEach((btn) => {
        btn.addEventListener('mousemove', (e) => {
          const r = btn.getBoundingClientRect();
          const x = (e.clientX - r.left - r.width / 2) * 0.16;
          const y = (e.clientY - r.top - r.height / 2) * 0.18;
          btn.style.transform = `translate(${x}px, ${y}px)`;
        });
        btn.addEventListener('mouseleave', () => { btn.style.transform = 'translate(0, 0)'; });
      });
    }

    // =========================================================================
    // 5. TYPEWRITER + SLIDING PILL NAV + SCROLL TIMELINE + COUNT-UP
    // =========================================================================
    const roleList = [
      'Aspiring Full-stack Developer',
      'Electronics & Communication Engineer',
      'Robotics & Arduino Builder',
      'Java & DSA Problem Solver'
    ];
    let ri = 0, ci = 0, del = false;
    const rw = document.getElementById('role-writer');
    function tickRole() {
      const w = roleList[ri];
      rw.textContent = del ? w.slice(0, ci--) : w.slice(0, ci++);
      let d = del ? 34 : 58;
      if (!del && ci > w.length) { del = true; d = 1750; }
      else if (del && ci < 0) { del = false; ri = (ri + 1) % roleList.length; ci = 0; d = 320; }
      setTimeout(tickRole, d);
    }
    setTimeout(tickRole, 1200);

    const navItems = document.querySelectorAll('.nav-link-item');
    const activePill = document.getElementById('nav-active-pill');
    const scrollProgress = document.getElementById('scroll-progress');
    const eduTl = document.getElementById('edu-timeline');
    const tlFill = document.getElementById('timeline-fill');

    function placePill(el) {
      if (!el || !activePill || el.offsetWidth === 0) return;
      activePill.style.width = el.offsetWidth + 'px';
      activePill.style.transform = `translateX(${el.offsetLeft - 4}px)`;
    }
    placePill(document.querySelector('.nav-link-item.active'));
    window.addEventListener('resize', () => placePill(document.querySelector('.nav-link-item.active')));

    window.addEventListener('scroll', () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollProgress.style.width = ((window.scrollY / max) * 100) + '%';
      if (eduTl && tlFill) {
        const r = eduTl.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (window.innerHeight * 0.78 - r.top) / Math.max(1, r.height)));
        tlFill.style.height = (p * 100) + '%';
      }
    }, { passive: true });

    const secObs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          navItems.forEach((item) => {
            const on = item.dataset.sec === e.target.id;
            item.classList.toggle('active', on);
            if (on) placePill(item);
          });
        }
      });
    }, { rootMargin: '-40% 0px -50% 0px' });
    document.querySelectorAll('main section[id]').forEach((s) => secObs.observe(s));

    const revObs = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('in-view'); });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach((el) => revObs.observe(el));

    // Mobile drawer
    const mToggle = document.getElementById('mobile-toggle');
    const mDrawer = document.getElementById('mobile-drawer');
    mToggle.addEventListener('click', () => {
      const open = mDrawer.classList.toggle('hidden');
      mToggle.setAttribute('aria-expanded', String(!open));
    });
    document.querySelectorAll('[data-m-link]').forEach((a) => a.addEventListener('click', () => mDrawer.classList.add('hidden')));

    // =========================================================================
    // 6. PROJECTS MODAL (Exact resume bullets)
    // =========================================================================
    const PROJECT_DATA = {
      humanoid: {
        kicker: 'PROJECT 01 · ROBOTICS & EMBEDDED',
        title: 'Humanoid Robot: The Future of Tech',
        bullets: [
          'Engineered a humanoid robot prototype from scratch focusing on hardware design, motor integration, and sensor-based functionality with C/C++ programming.',
          'Arduino Uno, servo motors, DC motors, ultrasonic sensors, and facial display.',
          'Integrated voice control and facial expressions for human-robot communication.',
          'Implemented obstacle detection and navigation using ultrasonic sensors.',
          'Developed motor control algorithms for smooth limb and head movements.',
          'Built a custom hardware-software integration system for coordinated actions.',
          'Presented the project in technical showcases, robotics events, and hackathons.'
        ],
        stack: ['Arduino Uno', 'C/C++', 'HC-SR04 Ultrasonic', 'Servo Motors', 'DC Motors', 'GPIO / PWM', 'Arduino IDE']
      },
      braking: {
        kicker: 'PROJECT 02 · VEHICLE SAFETY CONCEPT',
        title: 'Automatic Braking System',
        bullets: [
          'Developed an automatic braking system using sensors to detect obstacles.',
          'Programmed the system to trigger brakes automatically when an obstacle is detected.',
          'Improved vehicle safety concept by reducing collision risk and reaction time.'
        ],
        stack: ['Python', 'Arduino Uno R3', 'Ultrasonic Sensor', 'Dual Shaft DC Motor', 'Jumper Wires']
      }
    };

    function openProjectModal(key) {
      const p = PROJECT_DATA[key];
      if (!p) return;
      document.getElementById('pm-kicker').textContent = p.kicker;
      document.getElementById('pm-title').textContent = p.title;
      document.getElementById('pm-body').innerHTML = `
        <ul class="space-y-2.5">${p.bullets.map((b) => `<li class="flex items-start gap-2.5"><span class="mt-2 h-1.5 w-1.5 rounded-full bg-terracotta shrink-0"></span><span>${b}</span></li>`).join('')}</ul>
        <div class="pt-4 border-t border-espresso/10 flex flex-wrap gap-2">
          ${p.stack.map((s) => `<span class="rounded-full bg-sand px-3 py-1 font-mono text-[10px] text-espresso uppercase">${s}</span>`).join('')}
        </div>`;
      const m = document.getElementById('proj-modal');
      m.classList.remove('hidden'); m.classList.add('flex');
    }
    function closeProjModal() {
      const m = document.getElementById('proj-modal');
      m.classList.add('hidden'); m.classList.remove('flex');
    }
    document.getElementById('proj-modal').addEventListener('click', (e) => { if (e.target.id === 'proj-modal') closeProjModal(); });

    // =========================================================================
    // 7. SKILLS & VERIFIED CERTIFICATIONS
    // =========================================================================
    const SKILLS = [
      { n: 'Java', c: 'Technical' }, { n: 'HTML', c: 'Technical' }, { n: 'CSS', c: 'Technical' },
      { n: 'JavaScript', c: 'Technical' }, { n: 'Node.js (Basics)', c: 'Technical' }, { n: 'React.js (Basic)', c: 'Technical' },
      { n: 'Data Structures & Algorithms', c: 'Core Concepts' }, { n: 'Object-Oriented Programming', c: 'Core Concepts' },
      { n: 'Computer Network Fundamentals', c: 'Core Concepts' }, { n: 'Analog & Digital Circuits', c: 'Core Concepts' },
      { n: 'Arduino Development', c: 'Core Concepts' }, { n: 'Hardware Troubleshooting', c: 'Core Concepts' },
      { n: 'Leadership', c: 'Soft Skills' }, { n: 'Problem Solving', c: 'Soft Skills' }, { n: 'Teamwork', c: 'Soft Skills' },
      { n: 'Communication', c: 'Soft Skills' }, { n: 'Adaptability', c: 'Soft Skills' }, { n: 'Time Management', c: 'Soft Skills' },
      { n: 'Basic German', c: 'Soft Skills' }
    ];
    const sTabs = ['All', 'Technical', 'Core Concepts', 'Soft Skills'];
    let curSkill = 'All';
    function renderSkills() {
      document.getElementById('skill-tabs').innerHTML = sTabs.map((t) => `
        <button type="button" data-st="${t}" class="rounded-full px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] border transition-colors ${t === curSkill ? 'bg-espresso text-dune border-espresso' : 'border-espresso/15 text-driftwood hover:text-espresso bg-cream/60'}">${t}</button>
      `).join('');
      document.querySelectorAll('[data-st]').forEach((b) => b.addEventListener('click', () => { curSkill = b.dataset.st; renderSkills(); }));
      const list = curSkill === 'All' ? SKILLS : SKILLS.filter((x) => x.c === curSkill);
      document.getElementById('skill-cards').innerHTML = list.map((x) => `
        <div class="sand-card rounded-2xl p-4">
          <p class="font-mono text-[10px] uppercase tracking-[0.12em] text-terracotta">${x.c}</p>
          <p class="mt-1 font-display text-base font-semibold text-espresso">${x.n}</p>
        </div>
      `).join('');
    }
    renderSkills();

    const CERTS = [
      { id: '01', title: 'Learn Java', org: 'KnowledgeGate', links: [{ label: 'Verify Java', url: 'https://www.knowledgegate.ai/certificate/E2B79AD1' }] },
      { id: '02', title: 'HTML & CSS Course Certificate', org: 'KnowledgeGate', links: [{ label: 'HTML', url: 'https://www.knowledgegate.ai/certificate/A88330F7' }, { label: 'CSS', url: 'https://www.knowledgegate.ai/certificate/98020733' }] },
      { id: '03', title: 'JavaScript & React Course Certificates', org: 'KnowledgeGate', links: [{ label: 'JavaScript', url: 'https://www.knowledgegate.ai/certificate/5A8FF76C' }, { label: 'React', url: 'https://knowledgegate.in/certificate/A727C087' }] },
      { id: '04', title: 'Full Stack Certification', org: 'Innovative Research Lab', links: [] },
      { id: '05', title: 'Basic Cyber Course Certification', org: 'NIELIT', links: [] },
      { id: '06', title: 'Hardware Internship Certification', org: 'Vardaan Electronics Industries Pvt. Ltd.', links: [] },
      { id: '07', title: 'LeetCode 50 Days Badge', org: 'LeetCode', links: [{ label: 'Verify', url: 'https://leetcode.com/u/ayushpandey_22/' }] },
      { id: '08', title: 'NCC Certification', org: '23 Punjab Unit', links: [] }
    ];
    document.getElementById('certs-grid').innerHTML = CERTS.map((c) => `
      <div class="sand-card rounded-2xl p-6 flex flex-col justify-between">
        <div>
          <span class="font-mono text-[11px] font-medium text-terracotta">${c.id}</span>
          <h3 class="mt-3 font-display text-lg font-bold text-espresso leading-snug">${c.title}</h3>
          <p class="mt-1.5 text-xs text-driftwood">${c.org}</p>
        </div>
        <div class="mt-5 flex flex-wrap gap-2">
          ${c.links.length
            ? c.links.map((l) => `<a href="${l.url}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 rounded-full border border-terracotta/35 bg-terracotta/10 px-3 py-1 font-mono text-[10px] font-medium text-bronze uppercase hover:bg-terracotta hover:text-cream transition-colors">${l.label} <i data-lucide="arrow-up-right" class="h-3 w-3"></i></a>`).join('')
            : `<span class="font-mono text-[10px] text-driftwood/75 uppercase">Listed on Resume</span>`}
        </div>
      </div>
    `).join('');
    if (window.lucide) lucide.createIcons();

    // =========================================================================
    // 8. TOAST, COPY & CONTACT FORM
    // =========================================================================
    let toastTimer;
    function showToast(msg) {
      const t = document.getElementById('toast');
      t.textContent = msg;
      t.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => t.classList.remove('show'), 2500);
    }
    function copyText(val, label) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(val).then(() => showToast(label)).catch(() => fallbackCopy(val, label));
      } else fallbackCopy(val, label);
    }
    function fallbackCopy(val, label) {
      const ta = document.createElement('textarea');
      ta.value = val;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); showToast(label); } catch (e) {}
      document.body.removeChild(ta);
    }

    // Contact form intentionally removed per user request.
    

    
    // =========================================================================
    // 9. CUSTOM MAGNETIC CURSOR + HERO VIDEO PARALLAX
    // =========================================================================
    (function initCreativeCursor() {
      const heroVid = document.getElementById('hero-bg-video');
      const heroSec = document.getElementById('home');
      const dot = document.getElementById('cursor-dot');
      const ring = document.getElementById('cursor-ring');
      const finePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

      if (heroSec && heroVid && finePointer) {
        heroSec.addEventListener('mousemove', (e) => {
          const r = heroSec.getBoundingClientRect();
          const dx = ((e.clientX - r.left) / r.width - 0.5) * -22;
          const dy = ((e.clientY - r.top) / r.height - 0.5) * -14;
          heroVid.style.transform = `scale(1.08) translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
        });
        heroSec.addEventListener('mouseleave', () => {
          heroVid.style.transform = 'scale(1.06) translate(0px, 0px)';
        });
      }

      if (finePointer && dot && ring) {
        let tx = -100, ty = -100, rx = -100, ry = -100;
        window.addEventListener('mousemove', (e) => {
          tx = e.clientX; ty = e.clientY;
          dot.style.opacity = '1'; ring.style.opacity = '1';
          dot.style.left = tx + 'px'; dot.style.top = ty + 'px';
        });
        document.addEventListener('mouseover', (e) => {
          ring.classList.toggle('is-hover', Boolean(e.target.closest('a, button, input, textarea, [onclick]')));
        });
        function lerpRing() {
          rx += (tx - rx) * 0.16;
          ry += (ty - ry) * 0.16;
          ring.style.left = rx + 'px';
          ring.style.top = ry + 'px';
          requestAnimationFrame(lerpRing);
        }
        lerpRing();
      }
    })();

    // =========================================================================
    // 10. TASTEFUL 0101 ASCII DECODE-ON-SCROLL TRANSITIONS
    // =========================================================================
    (function initAsciiFx() {
      const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const liveBits = document.getElementById('ascii-live-bits');
      if (liveBits && !reduced) {
        const patterns = ['0101 1010', '1010 0101', '0110 1001', '0101 0110', '1001 0101'];
        let pi = 0;
        setInterval(() => {
          pi = (pi + 1) % patterns.length;
          liveBits.textContent = patterns[pi];
        }, 1400);
      }

      if (reduced) return;
      const decodeEl = (el) => {
        if (el.dataset.decoded) return;
        el.dataset.decoded = '1';
        const finalText = el.dataset.ascii || el.textContent;
        const totalFrames = 14;
        let frame = 0;
        const iv = setInterval(() => {
          frame++;
          const revealed = Math.floor((frame / totalFrames) * finalText.length);
          el.textContent = finalText.split('').map((ch, idx) => {
            if (ch === ' ' || ch === '/' || ch === '&') return ch;
            return idx < revealed ? ch : (Math.random() > 0.5 ? '0' : '1');
          }).join('');
          if (frame >= totalFrames) {
            el.textContent = finalText;
            clearInterval(iv);
          }
        }, 38);
      };

      const aObs = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            decodeEl(e.target);
            aObs.unobserve(e.target);
          }
        });
      }, { threshold: 0.25 });
      document.querySelectorAll('.ascii-decode').forEach((el) => aObs.observe(el));
    })();
