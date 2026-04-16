document.addEventListener('DOMContentLoaded', () => {
    // Artificial 2.5 second loading screen to build hype
    setTimeout(() => {
        const loader = document.getElementById('loader');
        const mainContent = document.getElementById('main-content');
        
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.classList.add('hidden');
            mainContent.classList.remove('hidden');
            
            // Fire welcome confetti!
            fireConfetti();
        }, 800); // Wait for fade out
    }, 2500);
});

// Dynamic content for Modals based on the card clicked
const modalData = {
    message: `
        <div class="modal-inner-content">
            <h2 style="color: var(--primary)">Yo Bro! 🚀</h2>
            <p>Even though we're miles apart right now, I couldn't let your birthday slide by without doing something <span class="funky-highlight">extra</span>.</p>
            <p>You're an absolute legend. Our long-distance friendship is way stronger than any internet connection.</p>
            <p>Hope you have an incredibly funky, wildly amazing birthday! Let's party hard next time we reunite! 🍻</p>
        </div>
    `,
    music: `
        <div class="modal-inner-content">
            <h2 style="color: var(--secondary)">The Vibe Check 🎧</h2>
            <p>I know exactly what track gets you going! Here is the ultimate banger just for your birthday.</p>
            <div style="margin: 35px 0; padding: 25px; background: rgba(0, 255, 255, 0.05); border-radius: 20px; text-align: center; border: 2px dashed var(--secondary);">
                <p style="margin-bottom: 20px; font-weight: bold; font-size: 1.2rem; color: #fff;">Pacha Manja - Thamizh Padam</p>
                <a href="https://www.youtube.com/results?search_query=Pacha+Manja+Thamizh+Padam+Video+Song" target="_blank" class="action-btn" style="border-color: var(--secondary); text-decoration: none; display: inline-block;">Play Song 🎵</a>
            </div>
            <p>Turn it up to 11 and disturb your neighbors! 🤘</p>
        </div>
    `,
    gift: `
        <div class="modal-inner-content">
            <h2 style="color: var(--accent)">The Invoice 🧾</h2>
            <p>Listen up birthday boy. Just because you're miles away doesn't mean you can escape the universal law of "Birthday Treats."</p>
            <p>Your pending balance currently includes:</p>
            <div style="background: rgba(255, 0, 85, 0.1); border-radius: 15px; padding: 20px; margin: 20px 0; border: 1px solid rgba(255, 0, 85, 0.2);">
                <ul style="list-style: none; padding: 0; color: #fff; margin: 0; font-weight: bold; text-align: left; display: inline-block;">
                    <li style="margin-bottom: 12px; font-size: 1.1rem;">🍟 1 Large Fries</li>
                    <li style="margin-bottom: 12px; font-size: 1.1rem;">🍕 2 XL Pizzas</li>
                    <li style="margin-bottom: 0px; font-size: 1.1rem;">🥤 Infinite cold drinks</li>
                </ul>
            </div>
            <div class="gift-box-wrapper" id="gift-wrapper">
                <button class="btn-large" onclick="openGift()">ACKNOWLEDGE DEBT</button>
            </div>
        </div>
    `
};

function openModal(type) {
    const modal = document.getElementById('modal-container');
    const modalBody = document.getElementById('modal-body');
    const modalContent = document.querySelector('.modal-content');
    
    // Inject the specific content
    modalBody.innerHTML = modalData[type];
    
    // Change modal border color depending on context
    if (type === 'message') modalContent.style.borderColor = 'var(--primary)';
    if (type === 'music') modalContent.style.borderColor = 'var(--secondary)';
    if (type === 'gift') modalContent.style.borderColor = 'var(--accent)';
    
    modal.classList.remove('hidden');
}

function closeModal() {
    const modal = document.getElementById('modal-container');
    modal.classList.add('hidden');
}

function openGift() {
    const wrapper = document.getElementById('gift-wrapper');
    // Swap button for the reveal element
    wrapper.innerHTML = `
        <div style="animation: modalPop 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275);">
            <div class="reveal-emoji" style="font-size: clamp(3rem, 15vw, 5.5rem); margin-bottom: 20px; filter: drop-shadow(0 0 10px rgba(255,0,85,0.6));">🤝💰</div>
            <h3 style="color: var(--accent); margin-bottom: 15px; font-size: 1.8rem; font-family: 'Space Grotesk', sans-serif;">Debt Acknowledged!</h3>
            <p style="font-size: 1.1rem; color: #fff;">I have taken a screenshot of this legally binding agreement. Whenever we meet next, be prepared to empty your wallet! Enjoy your day though! 😂</p>
        </div>
    `;
    
    // Trigger intense celebration
    fireBlastConfetti();
}

// Subtle confetti for page load
function fireConfetti() {
    var count = 200;
    var defaults = {
        origin: { y: 0.7 }
    };

    function fire(particleRatio, opts) {
        confetti(Object.assign({}, defaults, opts, {
            particleCount: Math.floor(count * particleRatio)
        }));
    }

    fire(0.25, { spread: 26, startVelocity: 55 });
    fire(0.2, { spread: 60 });
    fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
    fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
    fire(0.1, { spread: 120, startVelocity: 45 });
}

// Explosive continuous confetti for the main gift unboxing
function fireBlastConfetti() {
    var duration = 4 * 1000;
    var animationEnd = Date.now() + duration;
    var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 10000 };

    function randomInRange(min, max) {
        return Math.random() * (max - min) + min;
    }

    var interval = setInterval(function() {
        var timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        var particleCount = 50 * (timeLeft / duration);
        confetti(Object.assign({}, defaults, { particleCount,
            origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
        }));
        confetti(Object.assign({}, defaults, { particleCount,
            origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
        }));
    }, 250);
}
