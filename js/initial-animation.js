// Initial Portfolio Animation Controller
class PortfolioAnimation {
    constructor() {
        this.currentStep = 0;
        this.typingSpeed = 50;
        this.chart = null;
        this.init();
    }

    init() {
        // Hide main content initially
        this.hideMainContent();
        // Start the animation sequence
        setTimeout(() => this.startSequence(), 1000);
    }

    hideMainContent() {
        const mainContent = document.querySelectorAll('nav, section, footer');
        mainContent.forEach(element => {
            element.style.opacity = '0';
            element.style.visibility = 'hidden';
        });
        document.body.style.overflow = 'hidden';
    }

    showMainContent() {
        const mainContent = document.querySelectorAll('nav, section, footer');
        mainContent.forEach(element => {
            element.style.transition = 'opacity 1s ease, visibility 1s ease';
            element.style.opacity = '1';
            element.style.visibility = 'visible';
        });
        document.body.style.overflow = 'auto';
    }

    async startSequence() {
        try {
            // Step 1: Show terminal and start typing immediately
            setTimeout(async () => {
                await this.startTyping();
                
                // Step 2: After typing completes, wait 1 second then show loading screen
                setTimeout(() => {
                    this.showLoadingScreen();
                    
                    // Step 3: After loading screen shows, wait 2 seconds then show portfolio
                    setTimeout(() => {
                        this.completeAnimation();
                    }, 2000);
                }, 500);
            }, 500);
        } catch (error) {
            console.error('Animation error:', error);
            this.completeAnimation(); // Fallback to show main content
        }
    }

    fadeToFinalScreen() {
        const terminalScreen = document.getElementById('terminal-screen');
        const finalScreen = document.getElementById('final-screen');
        
        if (terminalScreen && finalScreen) {
            terminalScreen.classList.add('fade-out');
            
            setTimeout(() => {
                finalScreen.classList.add('active');
                this.setupFinalScreenInteractions();
            }, 1000);
        }
    }

    async startTyping() {
        const container = document.getElementById('typing-container');
        const cursor = document.getElementById('cursor');
        
        if (!container || !cursor) return Promise.resolve();

        const commands = [
            '> $ npm start',
            '> Loading portfolio...',
            '> ✓ Components ready',
            '> ✓ Portfolio loaded! 🎨'
        ];

        // Type all commands
        for (let i = 0; i < commands.length; i++) {
            await this.typeCommand(container, commands[i]);
            await this.sleep(200);
        }
        
        // Wait a bit after the last command, then hide cursor
        await this.sleep(300);
        cursor.style.display = 'none';
        
        // Return resolved promise to indicate typing is complete
        return Promise.resolve();
    }

    async typeCommand(container, text) {
        const div = document.createElement('div');
        div.style.marginBottom = '8px';
        div.style.color = '#00ff00';
        container.appendChild(div);

        for (let i = 0; i < text.length; i++) {
            div.textContent = text.substring(0, i + 1);
            await this.sleep(this.typingSpeed);
        }
    }



    showLoadingScreen() {
        const terminalScreen = document.getElementById('terminal-screen');
        const loadingScreen = document.getElementById('loading-screen');
        
        if (terminalScreen && loadingScreen) {
            terminalScreen.classList.add('fade-out');
            
            setTimeout(() => {
                loadingScreen.classList.add('active');
            }, 500);
        }
    }

    setupFinalScreenInteractions() {
        const portfolioText = document.getElementById('portfolio-text');
        
        if (portfolioText) {
            // Add subtle glitch effect to portfolio text
            this.addGlitchEffect(portfolioText);
        }
    }

    addGlitchEffect(element) {
        setInterval(() => {
            if (Math.random() < 0.05) { // 5% chance every interval
                element.style.textShadow = `
                    ${Math.random() * 4 - 2}px ${Math.random() * 4 - 2}px 0 #ff6b9d,
                    ${Math.random() * 4 - 2}px ${Math.random() * 4 - 2}px 0 #8a2be2,
                    ${Math.random() * 4 - 2}px ${Math.random() * 4 - 2}px 0 #7c3aed
                `;
                
                setTimeout(() => {
                    element.style.textShadow = '0 0 40px rgba(138, 43, 226, 0.6)';
                }, 100);
            }
        }, 3000);
    }

    completeAnimation() {
        const loader = document.getElementById('initial-loader');
        
        if (loader) {
            loader.classList.add('fade-out');
            
            setTimeout(() => {
                loader.remove();
                this.showMainContent();
            }, 1000);
        } else {
            this.showMainContent();
        }
    }

    sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}



// Initialize animation when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new PortfolioAnimation();
});

// Export for potential use in other modules
if (typeof window !== 'undefined') {
    window.PortfolioAnimation = PortfolioAnimation;
}