/**
 * DateVerse Precision Live Chronometer Unit Module
 * Calculates time variances and updates real-time UI tickers dynamically.
 */

document.addEventListener('DOMContentLoaded', () => {
    const savedDateString = localStorage.getItem('dateverse-target-date');
    const savedTimeString = localStorage.getItem('dateverse-target-time');

    if (!savedDateString || !savedTimeString) return;

    // Build functional ISO timestamp mapping string variants metrics configurations processing formats
    // Input patterns: Date ("October 24, 2026"), Time ("07:30 PM")
    const targetChronometerTimestamp = new Date(`${savedDateString} ${savedTimeString}`).getTime();

    const daysCounterNode = document.getElementById('days-count');
    const hoursCounterNode = document.getElementById('hours-count');
    const minutesCounterNode = document.getElementById('minutes-count');
    const secondsCounterNode = document.getElementById('seconds-count');

    function executeLiveUpdateTick() {
        const currentTimeMillis = new Date().getTime();
        const durationVarianceDelta = targetChronometerTimestamp - currentTimeMillis;

        if (durationVarianceDelta <= 0) {
            if (daysCounterNode) daysCounterNode.textContent = "00";
            if (hoursCounterNode) hoursCounterNode.textContent = "00";
            if (minutesCounterNode) minutesCounterNode.textContent = "00";
            if (secondsCounterNode) secondsCounterNode.textContent = "00";
            document.querySelector('.countdown-module-box h3').textContent = "Our Magical Date Adventure is Happening Now! ❤️";
            return;
        }

        // Standard time-unit breakdown calculations
        const computedDays = Math.floor(durationVarianceDelta / (1000 * 60 * 60 * 24));
        const computedHours = Math.floor((durationVarianceDelta % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const computedMinutes = Math.floor((durationVarianceDelta % (1000 * 60 * 60)) / (1000 * 60));
        const computedSeconds = Math.floor((durationVarianceDelta % (1000 * 60)) / 1000);

        // Inject string pad metrics formats elements values configurations sets
        if (daysCounterNode) daysCounterNode.textContent = String(computedDays).padStart(2, '0');
        if (hoursCounterNode) hoursCounterNode.textContent = String(computedHours).padStart(2, '0');
        if (minutesCounterNode) minutesCounterNode.textContent = String(computedMinutes).padStart(2, '0');
        if (secondsCounterNode) secondsCounterNode.textContent = String(computedSeconds).padStart(2, '0');
    }

    // Ignite chronometer processing cycle loops immediately
    executeLiveUpdateTick();
    setInterval(executeLiveUpdateTick, 1000);
});