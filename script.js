// Audio elements
const snapSound = document.getElementById('snapSound');
const screechSound = document.getElementById('screechSound');

// DOM elements
const blinkBtn = document.getElementById('blinkBtn');
const chompBtn = document.getElementById('chompBtn');
const flapBtn = document.getElementById('flapBtn');
const rageBtn = document.getElementById('rageBtn');
const rageFill = document.getElementById('rageFill');
const eagleContainer = document.getElementById('eagleContainer');
const eagleImage = document.getElementById('eagleImage');

// State variables
let isRageMode = false;
let rageLevel = 0;

// Initialize
function init() {
    updateRageMeter();
    updateRageButtonState();
    // Ensure the default eagle image is the provided `eaglewings.png`
    if (eagleImage) {
        eagleImage.src = 'eaglewings.png';
    }
}

// Rage Meter Logic
function fillRageMeter(amount) {
    if (!isRageMode && rageLevel < 100) {
        rageLevel += amount;
        if (rageLevel > 100) rageLevel = 100;
        updateRageMeter();
        updateRageButtonState();
    }
}

function updateRageButtonState() {
    if (rageLevel >= 100) {
        rageBtn.disabled = false;
        rageBtn.style.opacity = '1';
        rageBtn.style.cursor = 'pointer';
    } else {
        rageBtn.disabled = true;
        rageBtn.style.opacity = '0.5';
        rageBtn.style.cursor = 'not-allowed';
    }
}

function updateRageMeter() {
    rageFill.style.width = `${rageLevel}%`;
    
    // Pulse effect when above 80%
    if (rageLevel > 80) {
        rageFill.classList.add('pulse');
    } else {
        rageFill.classList.remove('pulse');
    }
    
    // Flicker effect when full
    if (rageLevel >= 100) {
        rageFill.classList.add('flicker');
    } else {
        rageFill.classList.remove('flicker');
    }
}

// Button Event Listeners
blinkBtn.addEventListener('click', () => {
    if (!isRageMode) {
        performBlink();
        // Fill rage meter by 10% when blink is clicked
        fillRageMeter(10);
    }
});

chompBtn.addEventListener('click', () => {
    if (!isRageMode) {
        performChomp();
        // Fill rage meter by 10% when chomp is clicked
        fillRageMeter(10);
    }
});

flapBtn.addEventListener('click', () => {
    if (!isRageMode) {
        performFlap();
        // Fill rage meter by 10% when flap is clicked
        fillRageMeter(10);
    }
});

rageBtn.addEventListener('click', () => {
    if (!isRageMode) {
        triggerRageMode();
    }
});

// Animation Functions
function performBlink() {
    // Add blink animation class
    eagleContainer.classList.add('blink-animation');

    // Temporarily switch to blink image for 1 second, then restore the current image
    if (eagleImage) {
        const originalSrc = eagleImage.src;
        eagleImage.src = 'blinkwings.png';
        eagleImage.style.opacity = '0.8';

        setTimeout(() => {
            if (eagleImage) {
                eagleImage.style.opacity = '1';
                eagleImage.src = originalSrc;
            }
            eagleContainer.classList.remove('blink-animation');
        }, 1000);
    } else {
        // Ensure the animation class is removed even if the image element is missing
        setTimeout(() => eagleContainer.classList.remove('blink-animation'), 1000);
    }
}

function performChomp() {
    // Play snap sound
    try {
        snapSound.currentTime = 0;
        snapSound.play();
    } catch (e) {
        console.log('Audio not supported or blocked');
    }

    // Add chomp animation
    eagleContainer.classList.add('chomp-animation');

    // Temporarily switch to chomp image for 1 second, then return to default
    if (eagleImage) {
        eagleImage.src = 'chompwings.png';
        eagleImage.style.transform = 'scale(1.05)';
    }

    setTimeout(() => {
        if (eagleImage) {
            eagleImage.src = 'eaglewings.png';
            eagleImage.style.transform = 'scale(1)';
        }
        eagleContainer.classList.remove('chomp-animation');
    }, 1000);
}

function performFlap() {
    // Show flap image for 1 second, then return to eaglewings.png
    if (eagleImage) {
        const originalSrc = eagleImage.src;
        eagleImage.src = 'eagleflap.png';
    }

    setTimeout(() => {
        if (eagleImage) {
            eagleImage.src = 'eaglewings.png';
        }
    }, 1000);
}

function triggerRageMode() {
    isRageMode = true;
    rageLevel = 100;
    updateRageMeter();
    // Immediately switch visuals to rage image
    setRageMode(true);
    
    // Update button state
    rageBtn.classList.add('active');
    rageBtn.textContent = 'RAGE MODE ACTIVE';
    
    // Play screech sound
    try {
        screechSound.currentTime = 0;
        screechSound.play();
    } catch (e) {
        console.log('Audio not supported or blocked');
    }
    
    // Start Rage Mode sequence
    startRageSequence();
}

function startRageSequence() {
    // 1. Screen shake and enhanced visual effects
    eagleContainer.classList.add('rage-mode-active');
    
    // 2. Apply Rage Mode visual effects to image
    showRageElements();
    
    // 3. Wait for animation, then return to normal
    setTimeout(() => {
        endRageMode();
    }, 5000); // 5 second rage mode
}

// Centralized rage mode toggler: swaps image and applies visual effects.
function setRageMode(on) {
    if (!eagleImage || !eagleContainer) return;

    if (on) {
        console.log('Entering rage mode - switching to eagleragewings.png');
        const prev = eagleImage.src;
        eagleImage.dataset._prevSrc = prev;
        eagleImage.src = 'eagleragewings.png';

        eagleImage.style.filter = 'drop-shadow(0 0 20px #ff0000) brightness(1.5) contrast(1.5) saturate(2)';
        eagleImage.style.transform = 'scale(1.3) rotate(5deg)';
        eagleContainer.style.boxShadow = '0 0 50px #ff0000';
        eagleContainer.style.borderRadius = '50%';
        eagleContainer.classList.add('shake');

        eagleImage.onload = () => console.log('Rage image loaded:', eagleImage.src);
        eagleImage.onerror = () => {
            console.error('Failed to load rage image, reverting');
            eagleImage.src = eagleImage.dataset._prevSrc || 'eaglewings.png';
        };
    } else {
        console.log('Exiting rage mode - restoring normal image');
        const prev = eagleImage.dataset._prevSrc || 'eaglewings.png';
        eagleImage.src = prev;

        eagleImage.style.filter = 'drop-shadow(0 10px 10px rgba(0,0,0,0.5))';
        eagleImage.style.transform = 'scale(1)';
        eagleContainer.style.boxShadow = 'none';
        eagleContainer.style.borderRadius = '0';
        eagleContainer.classList.remove('shake');
    }
}

function showRageElements() {
    setRageMode(true);
}

function endRageMode() {
    // Reset button
    rageBtn.classList.remove('active');
    rageBtn.textContent = 'Rage Mode';
    
    // Restore visual state via centralized helper
    setRageMode(false);
    // Ensure the eagle image is the standard eaglewings.png after rage ends
    if (eagleImage) eagleImage.src = 'eaglewings.png';
    // Remove screen shake container class
    eagleContainer.classList.remove('rage-mode-active');
    
    // Reset rage meter
    isRageMode = false;
    rageLevel = 0;
    updateRageMeter();
    updateRageButtonState();
}

// Initialize the application
init();