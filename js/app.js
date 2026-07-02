/**
 * DateVerse Core App Engine Blueprint
 * Controls landing procedures, typewriter simulations, floating background components, and evasive NO behavior.
 */

document.addEventListener('DOMContentLoaded', () => {
    // Initializing AOS
    try {
        if (typeof AOS !== 'undefined') {
            AOS.init({ duration: 1000, once: true });
        }
    } catch (e) {
        console.warn('AOS failed to initialize, continuing without scroll animations.', e);
    }

    // Custom Interactive Track Cursor Execution Frame
    const glowCursorNode = document.getElementById('cursor-glow');
    document.addEventListener('mousemove', (e) => {
        if (glowCursorNode) {
            glowCursorNode.style.left = `${e.clientX}px`;
            glowCursorNode.style.top = `${e.clientY}px`;
        }
    });

    // Particle/Heart Canvas Infrastructure Generator
    initBackgroundCanvasAnimation();

    // Application Loading Phase Interface Extinguisher
    const loadingScreenEl = document.getElementById('loading-screen');
    const progressBarEl = document.getElementById('progress-bar');
    if (loadingScreenEl && progressBarEl) {
        let simulatedProgress = 0;
        const progressInterval = setInterval(() => {
            simulatedProgress += Math.floor(Math.random() * 15) + 5;
            if (simulatedProgress >= 100) {
                simulatedProgress = 100;
                clearInterval(progressInterval);
                setTimeout(() => {
                    loadingScreenEl.style.opacity = '0';
                    loadingScreenEl.style.transform = 'scale(1.05)';
                    setTimeout(() => loadingScreenEl.remove(), 500);
                }, 200);
            }
            progressBarEl.style.width = `${simulatedProgress}%`;
        }, 40);
    }

    // Typewriter effect strings
    const typewriterTarget = document.getElementById('typewriter');
    if (typewriterTarget) {
        const statements = ["Welcome to a new dimension...", "I have a special request for you...", "Enter your identity to proceed..."];
        let statementIndex = 0;
        let characterIndex = 0;
        let clearPending = false;

        function runTypewriterSequence() {
            if (statementIndex >= statements.length) {
                statementIndex = 0; // Loop criteria configuration
            }
            let currentLine = statements[statementIndex];
            
            if (!clearPending) {
                typewriterTarget.textContent = currentLine.substring(0, characterIndex++);
                if (characterIndex > currentLine.length) {
                    clearPending = true;
                    setTimeout(runTypewriterSequence, 1500); // Standby pause
                } else {
                    setTimeout(runTypewriterSequence, 70);
                }
            } else {
                typewriterTarget.textContent = currentLine.substring(0, characterIndex--);
                if (characterIndex < 0) {
                    clearPending = false;
                    statementIndex++;
                    setTimeout(runTypewriterSequence, 400);
                } else {
                    setTimeout(runTypewriterSequence, 35);
                }
            }
        }
        runTypewriterSequence();
    }

    // Wizard Flow Landing Operations Handling
    const continueBtnNode = document.getElementById('continue-btn');
    const userNameInputNode = document.getElementById('user-name-input');
    const landingStageSection = document.getElementById('landing-stage');
    const greetingStageSection = document.getElementById('greeting-stage');
    const displayNameSpan = document.getElementById('display-name');

    if (continueBtnNode) {
        continueBtnNode.addEventListener('click', () => {
            playSoundEffect('sound-click');
            const validName = userNameInputNode.value.trim();
            if (!validName) {
                Swal.fire({
                    icon: 'error',
                    title: 'Oops...',
                    text: 'Please reveal your name to open this gateway! ❤️',
                    confirmButtonColor: '#ff477e'
                });
                return;
            }

            // Lock Name State context parameter data safely to browser environment storage mechanisms
            localStorage.setItem('dateverse-user-name', validName);
            if (displayNameSpan) displayNameSpan.textContent = validName;

            // Trigger Transition Animations Pipeline
            gsap.to('#landing-stage .glass-card', {
                duration: 0.6,
                opacity: 0,
                y: -50,
                scale: 0.9,
                onComplete: () => {
                    landingStageSection.classList.add('hidden');
                    greetingStageSection.classList.remove('hidden');
                    
                    gsap.fromTo('#greeting-stage #proposal-card', 
                        { opacity: 0, y: 50, scale: 0.9 },
                        { duration: 0.8, opacity: 1, y: 0, scale: 1, ease: "back.out(1.2)" }
                    );
                }
            });
        });
    }

    // Ripple Element Injector Engine Definition
    document.querySelectorAll('.ripple-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            let x_coord = e.clientX - e.target.getBoundingClientRect().left;
            let y_coord = e.clientY - e.target.getBoundingClientRect().top;
            let rippleElement = document.createElement('span');
            rippleElement.className = 'ripple';
            rippleElement.style.left = `${x_coord}px`;
            rippleElement.style.top = `${y_coord}px`;
            this.appendChild(rippleElement);
            setTimeout(() => rippleElement.remove(), 600);
        });
    });

    // ==========================================================================
    // THE INFINITE ESCAPE / ADAPTIVE REJECTION EVASIVE "NO" BUTTON PROTOCOL
    // ==========================================================================
    const noActionBtnNode = document.getElementById('no-btn');
    const evasivePhrasesList = ["No", "Impossible", "Try Again", "Never", "Nope", "Catch Me", "Click Me If U Can 😉", "In Your Dreams!", "Error 404"];

    if (noActionBtnNode) {
        const triggerEvasionRedirection = () => {
            playSoundEffect('sound-hover');
            
            // Generate calculated boundaries metrics within relative active screen real estate spaces
            const viewportWidth = window.innerWidth;
            const viewportHeight = window.innerHeight;
            
            // Restrict coordinates bounds inside functional cards views boundaries safely
            const dynamicRandomX = Math.random() * (viewportWidth - 160) - (viewportWidth / 2 - 80);
            const dynamicRandomY = Math.random() * (viewportHeight - 100) - (viewportHeight / 2 - 40);
            
            const randomRotationDegree = (Math.random() * 60) - 30; // -30 to 30 degrees rotation variants
            const randomScalingFactor = (Math.random() * 0.4) + 0.8; // 0.8 to 1.2 scale modifications
            
            // Randomly select replacement statement string value
            const randomPhraseIndex = Math.floor(Math.random() * evasivePhrasesList.length);
            noActionBtnNode.textContent = evasivePhrasesList[randomPhraseIndex];

            gsap.to(noActionBtnNode, {
                duration: 0.3,
                x: dynamicRandomX,
                y: dynamicRandomY,
                rotation: randomRotationDegree,
                scale: randomScalingFactor,
                ease: "power2.out"
            });
        };

        // Desktop Pointer Interface Sensor Hook
        noActionBtnNode.addEventListener('mouseenter', triggerEvasionRedirection);
        // Mobile Layout Touch Interface Sensor Hook
        noActionBtnNode.addEventListener('touchstart', (e) => {
            e.preventDefault(); // Inhibit native tapping cascades executing unexpectedly
            triggerEvasionRedirection();
        });
    }

    // Accept Action Trigger Workflow Block
    const yesActionBtnNode = document.getElementById('yes-btn');
    if (yesActionBtnNode) {
        yesActionBtnNode.addEventListener('click', () => {
            playSoundEffect('sound-yes');
            triggerMassiveCelebrationExplosion();
            triggerHeartConfettiShower();

            // Inject core energetic shake structural metrics across the viewport document structure
            document.body.classList.add('screen-shake-active');
            
            gsap.to('#proposal-card', {
                duration: 0.8,
                scale: 1.15,
                opacity: 0,
                delay: 0.4,
                onComplete: () => {
                    document.body.classList.remove('screen-shake-active');
                    // Route to configuration planner panel layout directly
                    window.location.href = 'planner.html';
                }
            });
        });
    }
});

// Canvas Interactive Particles Processing Mechanics Engine Setup
function initBackgroundCanvasAnimation() {
    const canvasNode = document.getElementById('background-canvas');
    if (!canvasNode) return;
    const ctx = canvasNode.getContext('2d');

    let processingWidth = canvasNode.width = window.innerWidth;
    let processingHeight = canvasNode.height = window.innerHeight;

    window.addEventListener('resize', () => {
        processingWidth = canvasNode.width = window.innerWidth;
        processingHeight = canvasNode.height = window.innerHeight;
    });

    const elementsCollection = [];
    const maxElementsCapacityCount = 35;

    class HeartBackgroundParticle {
        constructor() {
            this.resetState();
        }
        resetState() {
            this.xCoord = Math.random() * processingWidth;
            this.yCoord = processingHeight + (Math.random() * 100);
            this.scalarRadius = (Math.random() * 12) + 6;
            this.movementVelocityY = (Math.random() * 1.5) + 0.5;
            this.wobbleSpeedX = (Math.random() * 0.02) + 0.01;
            this.wobbleRangeX = Math.random() * 2;
            this.opacityAlpha = (Math.random() * 0.4) + 0.1;
        }
        drawFrame() {
            ctx.save();
            ctx.globalAlpha = this.opacityAlpha;
            ctx.fillStyle = '#ff758c';
            ctx.beginPath();
            
            // Core localized mathematics transformations plotting out perfect vector curves shapes
            const topPivotX = this.xCoord;
            const topPivotY = this.yCoord;
            ctx.moveTo(topPivotX, topPivotY + this.scalarRadius / 4);
            ctx.quadraticCurveTo(topPivotX, topPivotY, topPivotX + this.scalarRadius / 2, topPivotY);
            ctx.quadraticCurveTo(topPivotX + this.scalarRadius, topPivotY, topPivotX + this.scalarRadius, topPivotY + this.scalarRadius / 3);
            ctx.quadraticCurveTo(topPivotX + this.scalarRadius, topPivotY + (this.scalarRadius * 2 / 3), topPivotX + this.scalarRadius / 2, topPivotY + this.scalarRadius);
            ctx.lineTo(topPivotX, topPivotY + this.scalarRadius * 1.2);
            ctx.lineTo(topPivotX - this.scalarRadius / 2, topPivotY + this.scalarRadius);
            ctx.quadraticCurveTo(topPivotX - this.scalarRadius, topPivotY + (this.scalarRadius * 2 / 3), topPivotX - this.scalarRadius, topPivotY + this.scalarRadius / 3);
            ctx.quadraticCurveTo(topPivotX - this.scalarRadius, topPivotY, topPivotX - this.scalarRadius / 2, topPivotY);
            ctx.quadraticCurveTo(topPivotX, topPivotY, topPivotX, topPivotY + this.scalarRadius / 4);
            
            ctx.fill();
            ctx.restore();
        }
        updateMotion() {
            this.yCoord -= this.movementVelocityY;
            this.xCoord += Math.sin(Date.now() * this.wobbleSpeedX) * 0.4;
            if (this.yCoord < -30) {
                this.resetState();
            }
        }
    }

    for (let idx = 0; idx < maxElementsCapacityCount; idx++) {
        elementsCollection.push(new HeartBackgroundParticle());
    }

    function globalRenderLoop() {
        ctx.clearRect(0, 0, processingWidth, processingHeight);
        elementsCollection.forEach(obj => {
            obj.updateMotion();
            obj.drawFrame();
        });
        requestAnimationFrame(globalRenderLoop);
    }
    globalRenderLoop();
}