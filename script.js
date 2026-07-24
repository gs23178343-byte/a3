document.addEventListener('DOMContentLoaded', () => {
    // Mobile navigation toggle
    const menuBtn = document.querySelector('.menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (menuBtn && navLinks) {
        menuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            menuBtn.classList.toggle('open');
        });
    }

    // Comfort & Thermal Interactive Selector
    const fiberSelect = document.getElementById('fiber-select');
    const thermalSlider = document.getElementById('thermal-slider');
    const thermalVal = document.getElementById('thermal-val');
    const comfortGauge = document.getElementById('comfort-gauge');

    if (fiberSelect && comfortGauge) {
        fiberSelect.addEventListener('change', (e) => {
            const val = e.target.value;
            saveStateSafely('cfc_fiber', val);
        });
    }

    if (thermalSlider && thermalVal && comfortGauge) {
        thermalSlider.addEventListener('input', (e) => {
            const val = e.target.value;
            thermalVal.textContent = val + ' TOG';
            comfortGauge.textContent = val + ' TOG';
            saveStateSafely('cfc_thermal', val);
        });
    }

    // Helper for localStorage safety
    function saveStateSafely(key, value) {
        try {
            if (typeof localStorage !== 'undefined') {
                localStorage.setItem(key, value);
            }
        } catch (err) {
            console.warn('localStorage not accessible:', err);
        }
    }
});
