// Instagram Feed Integration
class InstagramFeed {
    constructor() {
        this.username = '777barberhouse';
        this.init();
    }

    async init() {
        await this.loadInstagramFeed();
        this.setupInstagramLinks();
    }

    // Load Instagram Feed (Simulated - in production, use Instagram API)
    async loadInstagramFeed() {
        const feedContainer = document.getElementById('instagram-feed');
        if (!feedContainer) return;

        try {
            // Simulated Instagram posts data
            const posts = [
                {
                    id: 1,
                    image: 'https://images.unsplash.com/photo-1621605815976-3a2be6f44f6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80',
                    link: 'https://www.instagram.com/p/example1/',
                    likes: 245,
                    caption: 'Corte clássico executado com perfeição ✂️'
                },
                {
                    id: 2,
                    image: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1476&q=80',
                    link: 'https://www.instagram.com/p/example2/',
                    likes: 189,
                    caption: 'Barba impecável para o final de semana 🧔'
                },
                {
                    id: 3,
                    image: 'https://images.unsplash.com/photo-1633332754556-52d4d6ab5e7e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80',
                    link: 'https://www.instagram.com/p/example3/',
                    likes: 312,
                    caption: 'Combo completo - estilo renovado 💈'
                },
                {
                    id: 4,
                    image: 'https://images.unsplash.com/photo-1567894340315-735d5f4d1ecc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80',
                    link: 'https://www.instagram.com/p/example4/',
                    likes: 156,
                    caption: 'Detalhes que fazem a diferenza ✨'
                },
                {
                    id: 5,
                    image: 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80',
                    link: 'https://www.instagram.com/p/example5/',
                    likes: 278,
                    caption: 'Técnicas avançadas para resultados perfeitos 💯'
                },
                {
                    id: 6,
                    image: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?ixlib=rb-4.0.3&auto=format&fit=crop&w=1474&q=80',
                    link: 'https://www.instagram.com/p/example6/',
                    likes: 421,
                    caption: 'Ambiente premium para clientes especiais 🏆'
                }
            ];

            feedContainer.innerHTML = posts.map(post => `
                <div class="instagram-post reveal" data-post-id="${post.id}">
                    <img src="${post.image}" alt="Instagram Post" style="width: 100%; height: 100%; object-fit: cover;">
                    <div class="instagram-overlay">
                        <div class="instagram-stats">
                            <span><i class="fas fa-heart"></i> ${post.likes}</span>
                            <span><i class="fas fa-comment"></i> ${Math.floor(post.likes * 0.3)}</span>
                        </div>
                        <p class="instagram-caption">${post.caption}</p>
                    </div>
                    <div class="instagram-icon">
                        <i class="fab fa-instagram"></i>
                    </div>
                </div>
            `).join('');

        } catch (error) {
            console.error('Error loading Instagram feed:', error);
            this.showFallbackContent(feedContainer);
        }
    }

    // Setup Instagram Links
    setupInstagramLinks() {
        document.addEventListener('click', (e) => {
            const instagramPost = e.target.closest('.instagram-post');
            if (instagramPost) {
                // In a real implementation, this would open the specific post
                window.open('https://www.instagram.com/777barberhouse/', '_blank');
            }
        });
    }

    // Fallback Content
    showFallbackContent(container) {
        container.innerHTML = `
            <div class="instagram-fallback">
                <p>Siga-nos no Instagram para ver nossos trabalhos!</p>
                <a href="https://www.instagram.com/777barberhouse/" class="btn btn-primary" target="_blank">
                    <i class="fab fa-instagram"></i> Seguir @777barberhouse
                </a>
            </div>
        `;
    }

    // Refresh feed (could be used for real-time updates)
    refreshFeed() {
        this.loadInstagramFeed();
    }
}

// Initialize Instagram Feed
const instagramFeed = new InstagramFeed();

// Auto-refresh every 5 minutes (optional)
setInterval(() => {
    instagramFeed.refreshFeed();
}, 300000);