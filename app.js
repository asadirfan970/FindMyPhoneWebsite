// Find My Phone Website — 3D WebGL, Scroll Choreography & Interactive Tutorials

const scrollProgress = document.getElementById('scrollProgress');
const menuToggle = document.getElementById('menuToggle');
const mobileDrawer = document.getElementById('mobileDrawer');

menuToggle?.addEventListener('click', () => {
    const isOpen = mobileDrawer.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
});

mobileDrawer?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
        menuToggle?.setAttribute('aria-expanded', 'false');
    });
});

// Scroll Progress Bar
let scrollRatio = 0;
function updateScrollProgress() {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    scrollRatio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
    if (scrollProgress) {
        scrollProgress.style.width = `${(scrollRatio * 100).toFixed(2)}%`;
    }
}
window.addEventListener('scroll', updateScrollProgress, { passive: true });
updateScrollProgress();

// Pointer tracking for 3D parallax
const pointer = { x: 0, y: 0 };
window.addEventListener('pointermove', (e) => {
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
}, { passive: true });

// Hero 3D Phone Mouse Tilt
const heroPhoneWrap = document.getElementById('heroPhoneWrap');
if (heroPhoneWrap && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let targetRx = 4;
    let targetRy = -10;
    let curRx = 4;
    let curRy = -10;

    window.addEventListener('pointermove', (e) => {
        if (window.innerWidth < 900) return;
        const nx = (e.clientX / window.innerWidth) - 0.5;
        const ny = (e.clientY / window.innerHeight) - 0.5;
        targetRy = nx * 22;
        targetRx = -ny * 16;
    }, { passive: true });

    function animateHeroPhone() {
        curRx += (targetRx - curRx) * 0.08;
        curRy += (targetRy - curRy) * 0.08;
        heroPhoneWrap.style.transform = `rotateX(${curRx.toFixed(2)}deg) rotateY(${curRy.toFixed(2)}deg)`;
        requestAnimationFrame(animateHeroPhone);
    }
    animateHeroPhone();
}

// Hero Interactive Simulator
const heroDndPill = document.getElementById('heroDndPill');
const heroNotifApp = document.getElementById('heroNotifApp');
const heroNotifText = document.getElementById('heroNotifText');
const heroConsole = document.getElementById('heroConsole');
const heroConsoleBody = document.getElementById('heroConsoleBody');

const simScenarios = {
    alarm: {
        dndLabel: 'DND OFF',
        dndOff: true,
        app: '<i class="fab fa-whatsapp"></i> WhatsApp • Mom',
        text: '"ASAD please pick up!"',
        consoleClass: 'sim-console alarm',
        tag: 'EMERGENCY ALARM ACTIVE',
        body: 'DND turned OFF • Volume 100% • Siren & vibration active on lock screen.'
    },
    locate: {
        dndLabel: 'DND ON',
        dndOff: false,
        app: '<i class="fas fa-comment-sms"></i> SMS • +92 300 ***4567',
        text: '"FINDME"',
        consoleClass: 'sim-console locate',
        tag: 'DUAL-SIM GPS SMS SENT',
        body: 'Live Fix: https://maps.google.com/?q=31.52040,74.35870 (Acc:12m, Bat:84%) confirmed via SIM1.'
    },
    qs: {
        dndLabel: 'LOCKED',
        dndOff: true,
        app: '<i class="fas fa-sliders"></i> SystemUI Quick Settings',
        text: 'Swipe-down detected while screen is locked',
        consoleClass: 'sim-console guard',
        tag: 'CONTROL PANEL BLOCKED',
        body: 'Accessibility Guard collapsed Quick Settings immediately. Airplane Mode & Data remain protected.'
    },
    power: {
        dndLabel: 'LOCKED',
        dndOff: true,
        app: '<i class="fas fa-power-off"></i> GlobalActions Power Menu',
        text: 'Power Off / Restart dialog detected on lock screen',
        consoleClass: 'sim-console guard',
        tag: 'POWER MENU DISMISSED',
        body: 'Anti-Shutdown Guard dismissed Power Menu & logged TAMPER_POWER_MENU event.'
    }
};

function applyHeroSim(key) {
    const data = simScenarios[key];
    if (!data) return;
    document.querySelectorAll('.chip-btn[data-sim]').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.sim === key);
    });
    heroDndPill.textContent = data.dndLabel;
    heroDndPill.classList.toggle('off', data.dndOff);
    heroNotifApp.innerHTML = data.app;
    heroNotifText.textContent = data.text;
    heroConsole.className = data.consoleClass;
    heroConsole.querySelector('.tag').textContent = data.tag;
    heroConsoleBody.textContent = data.body;
}

document.querySelectorAll('.chip-btn[data-sim]').forEach((btn) => {
    btn.addEventListener('click', () => applyHeroSim(btn.dataset.sim));
});
applyHeroSim('alarm');

// Scroll-to-Experience Full-Phone Cinema
const scrollyCinema = document.getElementById('scrollyCinema');
const scrollyPills = Array.from(document.querySelectorAll('.scrolly-pill[data-step]'));
const scrollyProgressFill = document.getElementById('scrollyProgressFill');
const scrollyLiveTitle = document.getElementById('scrollyLiveTitle');
const storyPhone = document.getElementById('storyPhone');
const storyDndPill = document.getElementById('storyDndPill');
const storyScreenContent = document.getElementById('storyScreenContent');
let currentStoryStep = -1;

const storyStates = [
    {
        transform: 'rotateY(-9deg) rotateX(4deg)',
        pill: 'LISTENING',
        caption: '01 / 04 • Trigger from WhatsApp, Instagram, Telegram & SMS',
        html: `
            <div class="ui-card">
                <div class="ui-card-title">
                    <span><i class="fas fa-shield-halved" style="color:#38bdf8;"></i> Universal Listener</span>
                    <span class="ui-pill pill-blue">ALL APPS</span>
                </div>
                <div style="font-size:0.78rem;color:#94a3b8;">Extracts <code>MessagingStyle</code>, <code>BigText</code> &amp; SMS PDUs from any app</div>
            </div>
            <div class="sim-notif" style="margin-top:0;">
                <div class="sim-notif-head"><span><i class="fab fa-whatsapp"></i> WhatsApp</span><span>just now</span></div>
                <div class="sim-notif-body"><strong>Mom:</strong> "ASAD ring now"</div>
            </div>
            <div class="sim-notif" style="margin-top:0;">
                <div class="sim-notif-head"><span><i class="fab fa-instagram"></i> Instagram DM</span><span>just now</span></div>
                <div class="sim-notif-body"><strong>asad_friend:</strong> "FINDME lost phone!"</div>
            </div>
            <div class="sim-notif" style="margin-top:0;border-color:rgba(16,185,129,0.4);">
                <div class="sim-notif-head" style="color:#34d399;"><span><i class="fab fa-telegram"></i> Telegram</span><span>2s ago</span></div>
                <div class="sim-notif-body"><strong>Backup:</strong> Keyword verified via TriggerEngine</div>
            </div>
            <div class="sim-console locate" style="margin-top:auto;">
                <span class="tag">TRIGGER ENGINE MATCHED</span>
                <div>5s mutex cooldown active • zero duplicate triggers</div>
            </div>
        `
    },
    {
        transform: 'rotateY(8deg) rotateX(3deg)',
        pill: 'DND OFF',
        caption: '02 / 04 • Auto DND Off + Full-Volume Lock-Screen Siren',
        html: `
            <div class="alarm-ring-ui">
                <div class="siren-circle"><i class="fas fa-volume-high"></i></div>
                <div>
                    <div style="font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:1.18rem;">EMERGENCY ALARM</div>
                    <div style="font-size:0.78rem;opacity:0.92;margin-top:4px;">Keyword "ASAD" triggered from WhatsApp</div>
                </div>
                <div style="width:100%;background:rgba(0,0,0,0.3);border-radius:14px;padding:12px;font-size:0.76rem;text-align:left;display:grid;gap:6px;">
                    <div><i class="fas fa-check-circle"></i> Dual-Channel DND Policy Forced OFF</div>
                    <div><i class="fas fa-check-circle"></i> Alarm &amp; Ring Streams Raised to 100%</div>
                    <div><i class="fas fa-check-circle"></i> Continuous Vibration + WakeLock Active</div>
                    <div><i class="fas fa-lock"></i> Un-backable Full-Screen Overlay</div>
                </div>
                <div style="width:100%;background:white;color:#991b1b;font-weight:800;padding:11px;border-radius:12px;font-size:0.86rem;">
                    ENTER SECURITY PIN TO SILENCE
                </div>
            </div>
        `
    },
    {
        transform: 'rotateY(-7deg) rotateX(-3deg)',
        pill: 'GPS LOCK',
        caption: '03 / 04 • 14s Parallel GPS Fix & Verified Dual-SIM Maps SMS',
        html: `
            <div class="ui-card">
                <div class="ui-card-title">
                    <span><i class="fas fa-satellite"></i> Multi-Provider Location</span>
                    <span class="ui-pill pill-green">12m ACC</span>
                </div>
                <div class="map-radar">
                    <div class="radar-pin"><i class="fas fa-location-dot"></i></div>
                </div>
                <div style="font-size:0.74rem;color:#94a3b8;margin-top:8px;">Fused + Native GPS + Network race in 14s with freshest cache fallback</div>
            </div>
            <div class="ui-card">
                <div class="ui-card-title">
                    <span><i class="fas fa-sim-card" style="color:#34d399;"></i> Dual-SIM GSM-7 SMS</span>
                    <span class="ui-pill pill-green">RESULT_OK</span>
                </div>
                <div style="font-family:'JetBrains Mono',monospace;font-size:0.71rem;color:#cbd5e1;line-height:1.45;">
                    FindMyPhone: https://maps.google.com/?q=31.52040,74.35870 (Acc:12m, Bat:84%)
                </div>
            </div>
            <div class="sim-console locate" style="margin-top:auto;">
                <span class="tag">DELIVERY CONFIRMED • SIM 1</span>
                <div>Verified via carrier PendingIntent &amp; auto-logged</div>
            </div>
        `
    },
    {
        transform: 'rotateY(9deg) rotateX(-3deg)',
        pill: 'GUARD ON',
        caption: '04 / 04 • Control Panel Lock & Anti-Shutdown Power Guard',
        html: `
            <div class="lock-clock" style="margin-top:4px;">
                <div class="time" style="font-size:2.1rem;">16:05</div>
                <div class="date">Screen Locked • Anti-Theft Armed</div>
            </div>
            <div class="shield-overlay-ui">
                <div style="color:#f87171;font-weight:700;font-size:0.78rem;letter-spacing:0.06em;margin-bottom:6px;">
                    <i class="fas fa-shield-halved"></i> LOCK GUARD ACTIVE
                </div>
                <div style="font-size:0.86rem;font-weight:700;color:white;">
                    Control Panel &amp; Power Menu Blocked
                </div>
                <div style="font-size:0.74rem;color:#94a3b8;margin-top:6px;">
                    Quick Settings swipe-down &amp; GlobalActions shutdown menu collapsed instantly while locked.
                </div>
            </div>
            <div class="ui-card">
                <div class="ui-card-title">
                    <span><i class="fas fa-user-lock" style="color:#38bdf8;"></i> Anti-Uninstall + PIN</span>
                    <span class="ui-pill pill-blue">PROTECTED</span>
                </div>
                <div style="font-size:0.74rem;color:#94a3b8;">Device Admin active • SHA-256 PIN lock • Tamper siren armed</div>
            </div>
            <div class="sim-console guard" style="margin-top:auto;">
                <span class="tag">TAMPER LOGGED</span>
                <div>Event: TAMPER_POWER_MENU • Action: Dismissed</div>
            </div>
        `
    }
];

function setStoryStep(index) {
    const clamped = Math.max(0, Math.min(storyStates.length - 1, index));
    if (clamped === currentStoryStep) return;
    currentStoryStep = clamped;

    scrollyPills.forEach((btn, idx) => btn.classList.toggle('active', idx === clamped));
    const state = storyStates[clamped];
    if (storyPhone && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        storyPhone.style.transform = state.transform;
    }
    if (storyDndPill) storyDndPill.textContent = state.pill;
    if (scrollyLiveTitle) scrollyLiveTitle.textContent = state.caption;
    if (storyScreenContent) {
        storyScreenContent.classList.remove('step-anim');
        void storyScreenContent.offsetWidth;
        storyScreenContent.innerHTML = state.html;
        storyScreenContent.classList.add('step-anim');
    }
}

scrollyPills.forEach((pill) => {
    pill.addEventListener('click', () => {
        const idx = Number(pill.dataset.step);
        setStoryStep(idx);
        if (scrollyCinema) {
            const scrollable = Math.max(1, scrollyCinema.offsetHeight - window.innerHeight);
            const targetTop = scrollyCinema.offsetTop + scrollable * ((idx + 0.12) / storyStates.length);
            window.scrollTo({ top: targetTop, behavior: 'smooth' });
        }
    });
});

function syncStoryStepOnScroll() {
    if (!scrollyCinema) return;
    const rect = scrollyCinema.getBoundingClientRect();
    const scrollable = Math.max(1, scrollyCinema.offsetHeight - window.innerHeight);
    const progress = Math.max(0, Math.min(1, -rect.top / scrollable));

    if (scrollyProgressFill) {
        scrollyProgressFill.style.width = `${(progress * 100).toFixed(1)}%`;
    }
    const stepIndex = Math.min(storyStates.length - 1, Math.floor(progress * storyStates.length));
    setStoryStep(stepIndex);
}

window.addEventListener('scroll', syncStoryStepOnScroll, { passive: true });
setStoryStep(0);
syncStoryStepOnScroll();

// Real Interactive 6-Step Tutorials
const tutorialData = [
    {
        kicker: 'STEP 1 OF 6',
        title: 'Install APK & Arm the Master Shield',
        desc: 'Install Find My Phone v2.0, open the Shield tab, and confirm the Master Protection toggle at the top-right is armed. Add your emergency contact numbers in Settings.',
        header: 'Shield Tab • Master Control',
        label: 'Anti-Theft Shield Armed',
        sub: 'Starts persistent ForegroundService & boot auto-recovery',
        tip: 'Tip: Use the Contacts button in Settings to pick numbers directly from your phonebook.'
    },
    {
        kicker: 'STEP 2 OF 6',
        title: 'Grant Background Location & SMS Permissions',
        desc: 'In Permissions & Guards, grant Precise Location and tap Background Location -> App Permissions -> Location -> "Allow all the time". Also grant SMS (Send, Receive & SIM).',
        header: 'App Info -> Permissions -> Location',
        label: 'Allow all the time + SMS',
        sub: 'Required so GPS & Dual-SIM SMS work even while locked',
        tip: 'Tip: On Dual-SIM phones, granting SIM permission lets Find My Phone retry across SIM slots automatically.'
    },
    {
        kicker: 'STEP 3 OF 6',
        title: 'Enable Notification Listener Access',
        desc: 'Tap "Notification Listener Access" in Permissions & Guards and toggle Find My Phone ON. This enables keyword detection from WhatsApp, Instagram, Telegram, Messenger, and SMS.',
        header: 'Settings -> Notification Access',
        label: 'Find My Phone Listener',
        sub: 'Reads incoming message titles, BigText & MessagingStyle lines',
        tip: 'Note: Keep message content previews enabled in WhatsApp/Instagram if you use app locks.'
    },
    {
        kicker: 'STEP 4 OF 6',
        title: 'Activate Accessibility Lock Guard',
        desc: 'Tap "Accessibility Lock Guard" in Permissions & Guards and enable "Find My Phone Lock Guard". Then customize Control Panel Lock and Power Menu Guard in the Lock Guard tab.',
        header: 'Settings -> Accessibility -> Downloaded Apps',
        label: 'Find My Phone Lock Guard',
        sub: 'Blocks Quick Settings & Power Off menu while screen is locked',
        tip: 'Optional: Keep "Block Power Menu Even When Unlocked" OFF so you can restart your phone normally when unlocked.'
    },
    {
        kicker: 'STEP 5 OF 6',
        title: 'Allow DND Override, Anti-Uninstall & Security PIN',
        desc: 'Grant "Do Not Disturb Override" so emergency rings turn DND off automatically. In Lock Guard, set a 4–8 digit Security PIN and enable Device Admin anti-uninstall.',
        header: 'Settings -> Do Not Disturb Access',
        label: 'Do Not Disturb Override + PIN',
        sub: 'Turns DND OFF on alarm & locks app settings with SHA-256 PIN',
        tip: 'Tip: Enable "Require PIN to Stop Alarm" so nobody can silence your phone without your PIN.'
    },
    {
        kicker: 'STEP 6 OF 6',
        title: 'Run Live Self-Check in Diagnostics',
        desc: 'Open Diagnostics & Testing from the Shield tab. Confirm every check shows OK, test your siren alarm, and tap "Run Full Locate Workflow" to verify SMS delivery.',
        header: 'Find My Phone -> Diagnostics',
        label: 'All 7 Guard Self-Checks OK',
        sub: 'Verifies Accessibility, Listener Bound, DND, GPS & Carrier SMS',
        tip: 'Tip: Disable Battery Optimization ("Unrestricted") so your OEM never sleeps the service.'
    }
];

let currentTut = 0;
const tutItems = Array.from(document.querySelectorAll('.tut-item'));
const tutKicker = document.getElementById('tutKicker');
const tutTitle = document.getElementById('tutTitle');
const tutDesc = document.getElementById('tutDesc');
const tutMockHeader = document.getElementById('tutMockHeader');
const tutMockLabel = document.getElementById('tutMockLabel');
const tutMockSub = document.getElementById('tutMockSub');
const tutMockSwitch = document.getElementById('tutMockSwitch');
const tutMockBadge = document.getElementById('tutMockBadge');
const tutTip = document.getElementById('tutTip');
const tutToggleRow = document.getElementById('tutToggleRow');
const tutPrev = document.getElementById('tutPrev');
const tutNext = document.getElementById('tutNext');

function renderTutorial(index) {
    currentTut = (index + tutorialData.length) % tutorialData.length;
    const item = tutorialData[currentTut];
    tutItems.forEach((btn, idx) => btn.classList.toggle('active', idx === currentTut));
    tutKicker.textContent = item.kicker;
    tutTitle.textContent = item.title;
    tutDesc.textContent = item.desc;
    tutMockHeader.innerHTML = `<i class="fas fa-gear"></i> ${item.header}`;
    tutMockLabel.textContent = item.label;
    tutMockSub.textContent = item.sub;
    tutTip.textContent = item.tip;
    tutMockSwitch.classList.add('on');
    tutToggleRow?.setAttribute('aria-pressed', 'true');
    tutMockBadge.textContent = 'Enabled';
    tutMockBadge.className = 'ui-pill pill-green';
}

tutItems.forEach((btn) => {
    btn.addEventListener('click', () => renderTutorial(Number(btn.dataset.tut)));
});

tutToggleRow?.addEventListener('click', () => {
    const isOn = tutMockSwitch.classList.toggle('on');
    tutToggleRow.setAttribute('aria-pressed', String(isOn));
    tutMockBadge.textContent = isOn ? 'Enabled' : 'Disabled';
    tutMockBadge.className = isOn ? 'ui-pill pill-green' : 'ui-pill pill-red';
});

tutPrev?.addEventListener('click', () => renderTutorial(currentTut - 1));
tutNext?.addEventListener('click', () => renderTutorial(currentTut + 1));
renderTutorial(0);

// 3D Hover Tilt on Bento Cards
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('.tilt-card').forEach((card) => {
        card.addEventListener('pointermove', (e) => {
            if (window.innerWidth < 768) return;
            const rect = card.getBoundingClientRect();
            const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -10;
            const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
            card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
        });
        card.addEventListener('pointerleave', () => {
            card.style.transform = '';
        });
    });
}

// Reveal on Scroll Observer (low threshold + scroll safety so tall mobile blocks never stay hidden)
const revealElements = Array.from(document.querySelectorAll('.reveal'));
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.01, rootMargin: '80px 0px' });

revealElements.forEach((el) => revealObserver.observe(el));

function sweepVisibleReveals() {
    const triggerY = window.innerHeight * 0.98;
    revealElements.forEach((el) => {
        if (el.classList.contains('visible')) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY && rect.bottom >= -40) {
            el.classList.add('visible');
            revealObserver.unobserve(el);
        }
    });
}
window.addEventListener('scroll', sweepVisibleReveals, { passive: true });
sweepVisibleReveals();

// Real App Screenshots 3D Coverflow Slider & Lightbox
const screenshotsData = [
    {
        src: 'assets/screenshots/01-shield.png',
        badge: 'SHIELD ENGINE',
        glow: 'rgba(56, 189, 248, 0.34)',
        title: 'Shield Command Center',
        desc: '100% Readiness Score, live service status, and Lock Screen Guard switches.'
    },
    {
        src: 'assets/screenshots/02-lock-guard.png',
        badge: 'ANTI-THEFT GUARD',
        glow: 'rgba(16, 185, 129, 0.32)',
        title: 'Lock Guard & Anti-Theft',
        desc: 'Control Panel Lock, Power Menu Guard, Tamper Response, and Security PIN.'
    },
    {
        src: 'assets/screenshots/03-permissions.png',
        badge: 'FULL GUARD MATRIX',
        glow: 'rgba(99, 102, 241, 0.34)',
        title: 'Permissions & Guards',
        desc: 'Background Location, Dual-SIM SMS, Accessibility, Listener, and DND checks.'
    },
    {
        src: 'assets/screenshots/04-diagnostics.png',
        badge: '7-POINT TELEMETRY',
        glow: 'rgba(244, 63, 94, 0.30)',
        title: 'Diagnostics & Testing',
        desc: 'Live 7-point self-check plus Alarm, GPS, SMS, and App Trigger testing.'
    }
];

const shotShowcase = document.getElementById('shotShowcase');
const shotStage = document.getElementById('shotStage');
const shotSlides = Array.from(document.querySelectorAll('.shot-slide[data-shot]'));
const shotDockBtns = Array.from(document.querySelectorAll('.shot-dock-btn[data-shot]'));
const shotPrevBtn = document.getElementById('shotPrevBtn');
const shotNextBtn = document.getElementById('shotNextBtn');
const shotPlayToggle = document.getElementById('shotPlayToggle');
const shotInspectBtn = document.getElementById('shotInspectBtn');
const shotIndexDisplay = document.getElementById('shotIndexDisplay');
const shotBadge = document.getElementById('shotBadge');
const shotActiveTitle = document.getElementById('shotActiveTitle');
const shotActiveDesc = document.getElementById('shotActiveDesc');
const shotProgressBar = document.getElementById('shotProgressBar');

let activeShot = 0;
let sliderAutoPlay = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let sliderHoverPaused = false;
let sliderDragOffset = 0;
let dragMoved = false;
let autoProgressStart = performance.now();
const AUTO_SLIDE_MS = 4600;

const shotLightbox = document.getElementById('shotLightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxTitle = document.getElementById('lightboxTitle');
const lightboxDesc = document.getElementById('lightboxDesc');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');

function getCircularOffset(index, activeIndex, total) {
    let diff = index - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
}

function getStageSpacing() {
    const w = window.innerWidth;
    if (w <= 480) return { xStep: 132, zStep: 145, rotY: 36, farScale: 0.72 };
    if (w <= 768) return { xStep: 165, zStep: 170, rotY: 38, farScale: 0.74 };
    if (w <= 1024) return { xStep: 215, zStep: 190, rotY: 36, farScale: 0.72 };
    return { xStep: 265, zStep: 210, rotY: 34, farScale: 0.7 };
}

function renderShotSlider() {
    if (!shotSlides.length) return;
    const total = shotSlides.length;
    const { xStep, zStep, rotY, farScale } = getStageSpacing();
    const dragNorm = Math.max(-0.9, Math.min(0.9, sliderDragOffset / xStep));

    shotSlides.forEach((slide, idx) => {
        const rawOffset = getCircularOffset(idx, activeShot, total) + dragNorm;
        const abs = Math.abs(rawOffset);
        const sign = rawOffset === 0 ? 0 : Math.sign(rawOffset);

        let tx;
        let tz;
        let ry;
        let sc;
        let opacity;
        let blurPx;

        if (abs <= 1.2) {
            tx = rawOffset * xStep;
            tz = -abs * zStep;
            ry = -rawOffset * rotY;
            sc = 1 - abs * 0.16;
            opacity = 1 - abs * 0.24;
            blurPx = 0;
        } else {
            tx = sign * (xStep * 1.38);
            tz = -zStep * 1.85;
            ry = -sign * 48;
            sc = farScale;
            opacity = 0.26;
            blurPx = 1.5;
        }

        slide.style.transform = `perspective(1350px) translate3d(${tx.toFixed(1)}px, 0px, ${tz.toFixed(1)}px) rotateY(${ry.toFixed(1)}deg) scale(${sc.toFixed(3)})`;
        slide.style.opacity = opacity.toFixed(2);
        slide.style.filter = (blurPx > 0 && window.innerWidth > 768)
            ? `blur(${blurPx}px) brightness(0.75)`
            : `brightness(${(1 - abs * 0.14).toFixed(2)})`;
        slide.style.zIndex = String(30 - Math.round(abs * 10));
        slide.classList.toggle('is-active', idx === activeShot);
    });

    const item = screenshotsData[activeShot];
    if (item && shotShowcase) {
        shotShowcase.style.setProperty('--shot-glow', item.glow);
        if (shotIndexDisplay) shotIndexDisplay.textContent = `0${activeShot + 1}`;
        if (shotBadge) shotBadge.textContent = item.badge;
        if (shotActiveTitle) shotActiveTitle.textContent = item.title;
        if (shotActiveDesc) shotActiveDesc.textContent = item.desc;
    }

    shotDockBtns.forEach((btn, idx) => {
        const isActive = idx === activeShot;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-selected', String(isActive));
    });
}

function goToShot(nextIdx) {
    const total = screenshotsData.length;
    activeShot = (nextIdx + total) % total;
    sliderDragOffset = 0;
    autoProgressStart = performance.now();
    if (shotProgressBar) shotProgressBar.style.width = '0%';
    renderShotSlider();
}

function openShot(index) {
    activeShot = (index + screenshotsData.length) % screenshotsData.length;
    const item = screenshotsData[activeShot];
    if (!item || !shotLightbox) return;
    lightboxImg.src = item.src;
    lightboxImg.alt = item.title;
    lightboxTitle.textContent = item.title;
    lightboxDesc.textContent = item.desc;
    shotLightbox.classList.add('open');
    shotLightbox.setAttribute('aria-hidden', 'false');
    renderShotSlider();
}

function closeLightbox() {
    shotLightbox?.classList.remove('open');
    shotLightbox?.setAttribute('aria-hidden', 'true');
    autoProgressStart = performance.now();
}

shotSlides.forEach((slide) => {
    const idx = Number(slide.dataset.shot);
    slide.addEventListener('click', () => {
        if (dragMoved) return;
        if (idx === activeShot) openShot(idx);
        else goToShot(idx);
    });
    slide.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            if (idx === activeShot) openShot(idx);
            else goToShot(idx);
        }
    });
});

shotDockBtns.forEach((btn) => {
    btn.addEventListener('click', () => goToShot(Number(btn.dataset.shot)));
});

shotPrevBtn?.addEventListener('click', () => goToShot(activeShot - 1));
shotNextBtn?.addEventListener('click', () => goToShot(activeShot + 1));
shotInspectBtn?.addEventListener('click', () => openShot(activeShot));

if (shotPlayToggle) {
    const syncPlayBtn = () => {
        shotPlayToggle.setAttribute('aria-pressed', String(sliderAutoPlay));
        shotPlayToggle.setAttribute('aria-label', sliderAutoPlay ? 'Pause auto-slide' : 'Resume auto-slide');
        shotPlayToggle.innerHTML = sliderAutoPlay
            ? '<i class="fas fa-pause"></i><span>Auto</span>'
            : '<i class="fas fa-play"></i><span>Paused</span>';
    };
    syncPlayBtn();
    shotPlayToggle.addEventListener('click', () => {
        sliderAutoPlay = !sliderAutoPlay;
        autoProgressStart = performance.now();
        if (!sliderAutoPlay && shotProgressBar) shotProgressBar.style.width = '0%';
        syncPlayBtn();
    });
}

if (shotShowcase) {
    shotShowcase.addEventListener('mouseenter', () => { sliderHoverPaused = true; });
    shotShowcase.addEventListener('mouseleave', () => {
        sliderHoverPaused = false;
        autoProgressStart = performance.now();
    });
}

if (shotStage) {
    let pointerDown = false;
    let startX = 0;

    shotStage.addEventListener('pointerdown', (e) => {
        if (e.target.closest('.shot-nav')) return;
        pointerDown = true;
        dragMoved = false;
        startX = e.clientX;
        sliderDragOffset = 0;
        shotSlides.forEach((s) => { s.style.transitionDuration = '0s'; });
    });

    window.addEventListener('pointermove', (e) => {
        if (!pointerDown) return;
        sliderDragOffset = e.clientX - startX;
        if (Math.abs(sliderDragOffset) > 10) dragMoved = true;
        renderShotSlider();
    });

    const finishDrag = () => {
        if (!pointerDown) return;
        pointerDown = false;
        shotSlides.forEach((s) => { s.style.transitionDuration = ''; });
        const dx = sliderDragOffset;
        sliderDragOffset = 0;
        if (dx < -48) {
            goToShot(activeShot + 1);
        } else if (dx > 48) {
            goToShot(activeShot - 1);
        } else {
            renderShotSlider();
        }
        setTimeout(() => { dragMoved = false; }, 0);
    };

    window.addEventListener('pointerup', finishDrag);
    window.addEventListener('pointercancel', finishDrag);

    shotStage.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') {
            e.preventDefault();
            goToShot(activeShot + 1);
        } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            goToShot(activeShot - 1);
        }
    });
}

function tickShotAutoPlay(now) {
    const lightboxOpen = shotLightbox?.classList.contains('open');
    if (sliderAutoPlay && !sliderHoverPaused && !lightboxOpen && !document.hidden) {
        const elapsed = now - autoProgressStart;
        const pct = Math.min(100, (elapsed / AUTO_SLIDE_MS) * 100);
        if (shotProgressBar) shotProgressBar.style.width = `${pct.toFixed(1)}%`;
        if (elapsed >= AUTO_SLIDE_MS) {
            goToShot(activeShot + 1);
        }
    } else {
        autoProgressStart = now - ((parseFloat(shotProgressBar?.style.width || '0') / 100) * AUTO_SLIDE_MS);
    }
    requestAnimationFrame(tickShotAutoPlay);
}

renderShotSlider();
window.addEventListener('resize', renderShotSlider, { passive: true });
requestAnimationFrame(tickShotAutoPlay);

lightboxClose?.addEventListener('click', closeLightbox);
lightboxPrev?.addEventListener('click', () => openShot(activeShot - 1));
lightboxNext?.addEventListener('click', () => openShot(activeShot + 1));
shotLightbox?.addEventListener('click', (e) => {
    if (e.target === shotLightbox) closeLightbox();
});
window.addEventListener('keydown', (e) => {
    if (!shotLightbox?.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') openShot(activeShot - 1);
    if (e.key === 'ArrowRight') openShot(activeShot + 1);
});

// Three.js WebGL 3D Security Scene (Graceful fallback if CDN unavailable)
async function initThreeScene() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const canvas = document.getElementById('bg-canvas');
    if (!canvas) return;

    try {
        const THREE = await import('https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js');

        const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(window.innerWidth, window.innerHeight);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 100);
        camera.position.z = 8;

        const group = new THREE.Group();
        scene.add(group);

        // Wireframe Security Shield Icosahedron
        const shieldGeo = new THREE.IcosahedronGeometry(2.15, 1);
        const shieldMat = new THREE.MeshBasicMaterial({
            color: 0x38bdf8,
            wireframe: true,
            transparent: true,
            opacity: 0.22
        });
        const shieldMesh = new THREE.Mesh(shieldGeo, shieldMat);
        group.add(shieldMesh);

        // Inner Core
        const coreGeo = new THREE.OctahedronGeometry(1.15, 0);
        const coreMat = new THREE.MeshBasicMaterial({
            color: 0x3b82f6,
            wireframe: true,
            transparent: true,
            opacity: 0.28
        });
        const coreMesh = new THREE.Mesh(coreGeo, coreMat);
        group.add(coreMesh);

        // Orbiting Radar Rings
        const ringGeo = new THREE.TorusGeometry(3.05, 0.015, 12, 96);
        const ringMat = new THREE.MeshBasicMaterial({ color: 0x10b981, transparent: true, opacity: 0.32 });
        const ring1 = new THREE.Mesh(ringGeo, ringMat);
        ring1.rotation.x = Math.PI / 2.6;
        group.add(ring1);

        const ring2 = new THREE.Mesh(
            new THREE.TorusGeometry(3.6, 0.012, 12, 96),
            new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.18 })
        );
        ring2.rotation.y = Math.PI / 3;
        group.add(ring2);

        // Floating Signal Particles
        const count = 420;
        const positions = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
            positions[i * 3] = (Math.random() - 0.5) * 22;
            positions[i * 3 + 1] = (Math.random() - 0.5) * 16;
            positions[i * 3 + 2] = (Math.random() - 0.5) * 12;
        }
        const particleGeo = new THREE.BufferGeometry();
        particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        const particleMat = new THREE.PointsMaterial({
            color: 0x38bdf8,
            size: 0.045,
            transparent: true,
            opacity: 0.55
        });
        const particles = new THREE.Points(particleGeo, particleMat);
        scene.add(particles);

        window.addEventListener('resize', () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        });

        const clock = new THREE.Clock();
        function animate() {
            const t = clock.getElapsedTime();

            // Scroll choreography for 3D scene
            const targetX = Math.sin(scrollRatio * Math.PI * 2) * 1.4;
            const targetY = -scrollRatio * 1.1;
            group.position.x += (targetX - group.position.x) * 0.05;
            group.position.y += (targetY - group.position.y) * 0.05;

            shieldMesh.rotation.y = t * 0.18 + pointer.x * 0.35;
            shieldMesh.rotation.x = t * 0.12 + pointer.y * 0.25;
            coreMesh.rotation.y = -t * 0.3;
            ring1.rotation.z = t * 0.22;
            ring2.rotation.z = -t * 0.15;

            particles.rotation.y = t * 0.03 + pointer.x * 0.08;
            particles.rotation.x = pointer.y * 0.05;

            renderer.render(scene, camera);
            requestAnimationFrame(animate);
        }
        animate();
    } catch (err) {
        console.warn('WebGL 3D background fallback active:', err);
    }
}

initThreeScene();
