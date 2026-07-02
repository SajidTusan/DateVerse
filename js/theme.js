/**
 * DateVerse Theme Engine Core Module
 * Manages lighting layers states and synchronizes across LocalStorage contexts.
 */

document.addEventListener('DOMContentLoaded', () => {
    const themeToggleBtn = document.getElementById('theme-toggle');
    const bodyEl = document.body;

    // Read stored system state preference configuration
    const activeThemeSetting = localStorage.getItem('dateverse-theme') || 'light-theme';
    
    // Inject active class
    if (activeThemeSetting === 'dark-theme') {
        bodyEl.classList.remove('light-theme');
        bodyEl.classList.add('dark-theme');
        updateToggleButtonUI('dark-theme');
    } else {
        bodyEl.classList.remove('dark-theme');
        bodyEl.classList.add('light-theme');
        updateToggleButtonUI('light-theme');
    }

    // Attach tracking listener event hooks
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', (e) => {
            playSoundEffect('sound-click');
            if (bodyEl.classList.contains('light-theme')) {
                bodyEl.classList.remove('light-theme');
                bodyEl.classList.add('dark-theme');
                localStorage.setItem('dateverse-theme', 'dark-theme');
                updateToggleButtonUI('dark-theme');
            } else {
                bodyEl.classList.remove('dark-theme');
                bodyEl.classList.add('light-theme');
                localStorage.setItem('dateverse-theme', 'light-theme');
                updateToggleButtonUI('light-theme');
            }
        });
    }

    function updateToggleButtonUI(theme) {
        if (!themeToggleBtn) return;
        const iconNode = themeToggleBtn.querySelector('i');
        if (theme === 'dark-theme') {
            iconNode.className = 'fas fa-sun';
        } else {
            iconNode.className = 'fas fa-moon';
        }
    }
});