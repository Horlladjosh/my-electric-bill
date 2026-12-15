/**
 * Landing Page Theme & Interactive Preview Demo Engine
 */
document.addEventListener('DOMContentLoaded', () => {
    initLandingTheme();
    selectDemoAppliance("ac", document.querySelector(".demo-pill-btn.active"));
});

function initLandingTheme() {
    let savedTheme; try { savedTheme = localStorage.getItem('theme'); } catch(e) {}
    const isLight = savedTheme !== 'dark';
    if (isLight) {
        document.body.classList.add('light-mode');
        updateLandingThemeIcons(true);
    } else {
        document.body.classList.remove('light-mode');
        updateLandingThemeIcons(false);
    }
}

function toggleLandingTheme() {
    const isLight = document.body.classList.toggle('light-mode');
    try { localStorage.setItem('theme', isLight ? 'light' : 'dark'); } catch(e) {}
    updateLandingThemeIcons(isLight);
}

function updateLandingThemeIcons(isLight) {
    const iconMoon = document.getElementById('iconMoon');
    const iconSun = document.getElementById('iconSun');
    if (iconMoon && iconSun) {
        if (isLight) {
            iconMoon.style.display = 'none';
            iconSun.style.display = 'block';
        } else {
            iconMoon.style.display = 'block';
            iconSun.style.display = 'none';
        }
    }
}

/**
 * Interactive Demo Preview Calculation Switcher
 */
const SAMPLE_APPLIANCES = {
    ac: {
        name: 'Air Conditioner (1.5 HP)',
        watts: 1500,
        hours: 8,
        qty: 1
    },
    tv: {
        name: 'LED Smart TV (110W)',
        watts: 110,
        hours: 6,
        qty: 2
    },
    fridge: {
        name: 'Refrigerator (180W)',
        watts: 180,
        hours: 24,
        qty: 1
    },
    heater: {
        name: 'Water Heater (2500W)',
        watts: 2500,
        hours: 3,
        qty: 1
    }
};

function selectDemoAppliance(key, btnEl) {
    const data = SAMPLE_APPLIANCES[key];
    if (!data) return;

    // Update active tab styling
    document.querySelectorAll('.demo-pill-btn').forEach(btn => btn.classList.remove('active'));
    if (btnEl) btnEl.classList.add('active');

    // Smoothly update metrics
    const setElemText = (id, txt) => {
        const el = document.getElementById(id);
        if (el) el.textContent = txt;
    };

    const r=estimateSolar([{wattage:data.watts,hoursPerDay:data.hours,quantity:data.qty}]);
    const money=n=>'$'+n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
    const co2=r.daily*365*0.38;
    setElemText('demoDaily',money(r.daily*0.16));
    setElemText('demoMonthly',money(r.daily*30*0.16));
    setElemText('demoYearly',money(r.daily*365*0.16));
    setElemText('demoCo2',Math.round(co2).toLocaleString('en-US')+' kg');
    setElemText('demoTrees',Math.ceil(co2/21)+' trees');
    setElemText('demoPv',r.pv.toFixed(1)+' kWp');
    setElemText('demoInverter',r.inverter.toFixed(1)+' kVA');
    setElemText('demoBattery',r.battery.toFixed(1)+' kWh');
    setElemText('demoSetup','$'+Math.round(r.cost).toLocaleString('en-US'));
    setElemText('demoPayback',r.payback===null?'(payback unavailable)':'('+r.payback.toFixed(1)+' yrs payback)');

}

/**
 * Mobile Hamburger Dropdown Navigation Handler
 */
function toggleMobileMenu() {
    const dropdown = document.getElementById('mobileMenuDropdown');
    const openIcon = document.getElementById('iconMenuOpen');
    const closeIcon = document.getElementById('iconMenuClose');
    if (!dropdown) return;

    const isOpen = dropdown.classList.toggle('active');
    document.body.classList.toggle('menu-open', isOpen);
    document.documentElement.classList.toggle('menu-open', isOpen);
    if (isOpen) {
        document.body.style.overflow = 'hidden';
        document.documentElement.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = '';
        document.documentElement.style.overflow = '';
    }

    if (openIcon && closeIcon) {
        openIcon.style.display = isOpen ? 'none' : 'block';
        closeIcon.style.display = isOpen ? 'block' : 'none';
    }
}

function closeMobileMenu() {
    const dropdown = document.getElementById('mobileMenuDropdown');
    const openIcon = document.getElementById('iconMenuOpen');
    const closeIcon = document.getElementById('iconMenuClose');
    if (dropdown) dropdown.classList.remove('active');
    document.body.classList.remove('menu-open');
    document.documentElement.classList.remove('menu-open');
    document.body.style.overflow = '';
    document.documentElement.style.overflow = '';

    if (openIcon && closeIcon) {
        openIcon.style.display = 'block';
        closeIcon.style.display = 'none';
    }
}

// Close mobile dropdown menu when clicking outside
document.addEventListener('click', (e) => {
    const header = document.querySelector('.landing-header');
    if (header && !header.contains(e.target)) {
        closeMobileMenu();
    }
});
