/**
 * DateVerse Success Engine Core File
 * Unpacks the data payload, updates summary widgets, and manages page restart commands.
 */

document.addEventListener('DOMContentLoaded', () => {
    // Initializing AOS (required so [data-aos] sections become visible on this page)
    try {
        if (typeof AOS !== 'undefined') {
            AOS.init({ duration: 1000, once: true });
        }
    } catch (e) {
        console.warn('AOS failed to initialize, continuing without scroll animations.', e);
    }

    // Verification protocol parameters data matching constraints security loops
    const targetUserName = localStorage.getItem('dateverse-user-name');
    const targetDate = localStorage.getItem('dateverse-target-date');
    const targetTime = localStorage.getItem('dateverse-target-time');
    const targetVenue = localStorage.getItem('dateverse-target-venue');
    const targetFoodsRaw = localStorage.getItem('dateverse-target-foods');
    const targetMessage = localStorage.getItem('dateverse-target-message');

    if (!targetUserName || !targetDate || !targetTime || !targetVenue) {
        window.location.href = 'index.html';
        return;
    }

    // Inject data directly into card summary UI element nodes securely
    document.getElementById('summary-name').textContent = targetUserName;
    document.getElementById('summary-date').textContent = targetDate;
    document.getElementById('summary-time').textContent = targetTime;
    document.getElementById('summary-place').textContent = targetVenue;
    document.getElementById('summary-message').textContent = `"${targetMessage}"`;

    const tokensTargetBoxNode = document.getElementById('summary-foods');
    let foodsListForEmail = [];
    if (tokensTargetBoxNode && targetFoodsRaw) {
        foodsListForEmail = JSON.parse(targetFoodsRaw);
        foodsListForEmail.forEach(foodItem => {
            const tokenBadge = document.createElement('span');
            tokenBadge.className = 'food-token';
            tokenBadge.innerHTML = `<i class="fas fa-cookie-bite text-pink"></i> ${foodItem}`;
            tokensTargetBoxNode.appendChild(tokenBadge);
        });
    }

    // ==========================================================================
    // EMAIL NOTIFICATION — sends the owner an email once per confirmed booking
    // ==========================================================================
    (function sendBookingNotificationEmail() {
        if (typeof emailjs === 'undefined') {
            console.warn('EmailJS SDK not loaded — skipping email notification.');
            return;
        }
        if (!EMAILJS_CONFIG || EMAILJS_CONFIG.PUBLIC_KEY.startsWith('PASTE_YOUR')) {
            console.warn('EmailJS is not configured yet. Fill in js/email-config.js to enable email notifications.');
            return;
        }

        // Avoid sending duplicate emails if the user refreshes this page or clicks "Replay"
        const bookingFingerprint = `${targetUserName}|${targetDate}|${targetTime}|${targetVenue}`;
        const lastNotifiedFingerprint = localStorage.getItem('dateverse-last-notified-booking');
        if (lastNotifiedFingerprint === bookingFingerprint) {
            return;
        }

        try {
            emailjs.init(EMAILJS_CONFIG.PUBLIC_KEY);
            emailjs.send(EMAILJS_CONFIG.SERVICE_ID, EMAILJS_CONFIG.TEMPLATE_ID, {
                user_name: targetUserName,
                target_date: targetDate,
                target_time: targetTime,
                target_venue: targetVenue,
                target_foods: foodsListForEmail.join(', '),
                target_message: targetMessage || 'No extra requirements added.'
            }).then(() => {
                localStorage.setItem('dateverse-last-notified-booking', bookingFingerprint);
                console.log('Booking notification email sent successfully.');
            }).catch(err => {
                console.error('Failed to send booking notification email:', err);
            });
        } catch (err) {
            console.error('EmailJS send error:', err);
        }
    })();

    // Trigger Initial Celebration Particle Blast sequence events
    setTimeout(() => {
        playSoundEffect('sound-confetti');
        triggerMassiveCelebrationExplosion();
    }, 600);

    setTimeout(() => {
        playSoundEffect('sound-fireworks');
        triggerHeartConfettiShower();
    }, 1800);

    // Replay celebration handler hooks mapping sequence executions
    const replayAnimationBtnNode = document.getElementById('replay-animation-btn');
    if (replayAnimationBtnNode) {
        replayAnimationBtnNode.addEventListener('click', () => {
            playSoundEffect('sound-confetti');
            triggerMassiveCelebrationExplosion();
            triggerHeartConfettiShower();
        });
    }

    // Restart/Wipe infrastructure state metrics operations mapping loops
    const restartPlannerBtnNode = document.getElementById('restart-planner-btn');
    if (restartPlannerBtnNode) {
        restartPlannerBtnNode.addEventListener('click', () => {
            // Flush localized session configurations targets safely without dropping username parameters
            localStorage.removeItem('dateverse-target-date');
            localStorage.removeItem('dateverse-target-time');
            localStorage.removeItem('dateverse-target-venue');
            localStorage.removeItem('dateverse-target-foods');
            localStorage.removeItem('dateverse-target-message');
            
            window.location.href = 'planner.html';
        });
    }
});