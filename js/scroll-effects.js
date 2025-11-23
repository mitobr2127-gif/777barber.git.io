// Scroll Effects and Animations
class ScrollEffects {
    constructor() {
        this.init();
    }

    init() {
        this.parallaxEffect();
        this.smoothScrolling();
        this.cursorEffect();
        this.pageTransition();
    }

    // Parallax Effect
    parallaxEffect() {
        const hero = document.querySelector('.hero');
        if (!hero) return;

        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallaxSpeed = 0.5;
            hero.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
        });
    }

    // Smooth Scrolling for Anchor Links
    smoothScrolling() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }

    // Custom Cursor Effect (optional)
    cursorEffect() {
        if (window.innerWidth > 768) {
            const cursor = document.createElement('div');
            cursor.className = 'custom-cursor';
            document.body.appendChild(cursor);

            // Add styles
            cursor.style.cssText = `
                position: fixed;
                width: 20px;
                height: 20px;
                background: var(--secondary);
                border-radius: 50%;
                pointer-events: none;
                z-index: 10000;
                mix-blend-mode: difference;
                transform: translate(-50%, -50%);
                transition: transform 0.1s ease;
            `;

            document.addEventListener('mousemove', (e) => {
                cursor.style.left = e.clientX + 'px';
                cursor.style.top = e.clientY + 'px';
            });

            // Cursor effects on hover
            const hoverElements = document.querySelectorAll('a, button, .service-card, .barber-card');
            hoverElements.forEach(el => {
                el.addEventListener('mouseenter', () => {
                    cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
                    cursor.style.background = 'var(--gold)';
                });
                el.addEventListener('mouseleave', () => {
                    cursor.style.transform = 'translate(-50%, -50%) scale(1)';
                    cursor.style.background = 'var(--secondary)';
                });
            });
        }
    }

    // Page Transition Effects
    pageTransition() {
        // Add transition class to all links
        document.querySelectorAll('a').forEach(link => {
            if (link.hostname === window.location.hostname) {
                link.addEventListener('click', (e) => {
                    e.preventDefault();
                    const href = link.getAttribute('href');
                    
                    // Add fade out effect
                    document.body.style.opacity = '0';
                    document.body.style.transition = 'opacity 0.3s ease';
                    
                    setTimeout(() => {
                        window.location.href = href;
                    }, 300);
                });
            }
        });
    }
}

// Initialize scroll effects
const scrollEffects = new ScrollEffects();