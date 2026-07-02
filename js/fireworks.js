/**
 * DateVerse Visual Celebration Fireworks & Confetti Particle Engine
 * Connects Canvas Confetti libraries to programmatically fire spatial displays.
 */

function triggerMassiveCelebrationExplosion() {
    // Stage 1: Standard Center Spray
    confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#ff477e', '#9b51e0', '#ff7eb3', '#ffffff']
    });

    // Stage 2: Dynamic Left/Right Flank Rocket Bursts
    const endWindowTime = Date.now() + (3 * 1000); // Execute animation sequence for exactly 3 seconds

    (function frameExecutionLoop() {
        confetti({
            particleCount: 3,
            angle: 60,
            spread: 55,
            origin: { x: 0 },
            colors: ['#ff477e', '#ff7eb3']
        });
        confetti({
            particleCount: 3,
            angle: 120,
            spread: 55,
            origin: { x: 1 },
            colors: ['#9b51e0', '#8ec5fc']
        });

        if (Date.now() < endWindowTime) {
            requestAnimationFrame(frameExecutionLoop);
        }
    }());
}

function triggerHeartConfettiShower() {
    const heartDefaults = { spread: 360, ticks: 100, gravity: 0.8, decay: 0.94, startVelocity: 30, colors: ['#ff477e', '#ff7eb3', '#ff0044'] };
    
    confetti({
        ...heartDefaults,
        particleCount: 50,
        scalar: 1.2
    });
}