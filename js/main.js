// Main JavaScript File - 777 Barber House
class BarberShop {
    constructor() {
        this.init();
    }

    init() {
        this.setupNavigation();
        this.setupBookingButtons();
        this.setupMobileMenu();
        this.setupScrollEffects();
        this.setupImageLoading();
        this.removeLoadingScreen();
    }

    // Navegação suave
    setupNavigation() {
        const links = document.querySelectorAll('a[href^="#"]');
        links.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href').substring(1);
                this.smoothScrollTo(targetId);
                
                // Fechar menu mobile se estiver aberto
                const navMenu = document.getElementById('nav-menu');
                const mobileMenu = document.getElementById('mobile-menu');
                if (navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    mobileMenu.innerHTML = '<i class="fas fa-bars"></i>';
                }
            });
        });
    }

    smoothScrollTo(targetId) {
        const target = document.getElementById(targetId);
        if (target) {
            const headerHeight = document.querySelector('.header').offsetHeight;
            const targetPosition = target.offsetTop - headerHeight - 20;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    }

    // Botões de agendamento
    setupBookingButtons() {
        const bookingButtons = document.querySelectorAll(
            '#hero-booking-btn, #booking-section-btn, .price-btn, #main-booking-btn'
        );
        
        bookingButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                this.openBooking();
            });
        });
    }

    openBooking() {
        const bookingUrl = 'https://sites.appbarber.com.br/agendamento/777barberhousel-nt2w';
        
        // Tentar abrir em nova janela
        const newWindow = window.open('', '_blank');
        
        if (newWindow) {
            newWindow.location.href = bookingUrl;
            
            // Fallback se a janela ficar vazia
            setTimeout(() => {
                if (!newWindow.location.href || newWindow.location.href === 'about:blank') {
                    newWindow.close();
                    // Redirecionar na mesma janela com confirmação
                    if (confirm('Deseja ser redirecionado para a página de agendamento?')) {
                        window.location.href = bookingUrl;
                    }
                }
            }, 2000);
        } else {
            // Se pop-up foi bloqueado, perguntar
            if (confirm('Deseja ser redirecionado para a página de agendamento?')) {
                window.location.href = bookingUrl;
            }
        }
    }

    // Menu mobile
    setupMobileMenu() {
        const mobileMenu = document.getElementById('mobile-menu');
        const navMenu = document.getElementById('nav-menu');
        
        if (mobileMenu && navMenu) {
            mobileMenu.addEventListener('click', () => {
                navMenu.classList.toggle('active');
                mobileMenu.innerHTML = navMenu.classList.contains('active') ? 
                    '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
            });

            // Fechar menu ao clicar fora
            document.addEventListener('click', (e) => {
                if (!navMenu.contains(e.target) && !mobileMenu.contains(e.target)) {
                    navMenu.classList.remove('active');
                    mobileMenu.innerHTML = '<i class="fas fa-bars"></i>';
                }
            });
        }
    }

    // Efeitos de scroll
    setupScrollEffects() {
        // Header scroll effect
        const header = document.querySelector('.header');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });

        // Reveal animations
        const revealElements = document.querySelectorAll('.reveal');
        const revealOnScroll = () => {
            revealElements.forEach(element => {
                const elementTop = element.getBoundingClientRect().top;
                if (elementTop < window.innerHeight - 100) {
                    element.classList.add('active');
                }
            });
        };

        window.addEventListener('scroll', revealOnScroll);
        revealOnScroll(); // Initial check

        // Ativar links do menu conforme scroll
        this.setupActiveMenuLinks();
    }

    setupActiveMenuLinks() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');
        
        window.addEventListener('scroll', () => {
            let current = '';
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                
                if (scrollY >= (sectionTop - 200)) {
                    current = section.getAttribute('id');
                }
            });

            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${current}`) {
                    link.classList.add('active');
                }
            });
        });
    }

    // Verificação de carregamento de imagens
    setupImageLoading() {
        setTimeout(() => {
            // Verificar imagens de background
            const backgroundImages = document.querySelectorAll('[style*="background-image"]');
            backgroundImages.forEach((element) => {
                const bgImage = element.style.backgroundImage;
                if (bgImage && bgImage !== 'none') {
                    const imageUrl = bgImage.replace(/url\(['"]?(.*?)['"]?\)/i, '$1');
                    this.checkImageLoad(imageUrl, element);
                }
            });

            // Verificar imagens normais
            const images = document.querySelectorAll('img');
            images.forEach(img => {
                img.onerror = () => {
                    console.warn('Imagem não carregada:', img.src);
                    this.handleImageError(img);
                };
            });

        }, 1000);
    }

    checkImageLoad(imageUrl, element) {
        const img = new Image();
        img.src = imageUrl;
        
        img.onerror = () => {
            console.warn('Background image não carregada:', imageUrl);
            const fallback = element.querySelector('.image-fallback');
            if (fallback) {
                fallback.style.display = 'flex';
            }
        };
        
        img.onload = () => {
            const fallback = element.querySelector('.image-fallback');
            if (fallback) {
                fallback.style.display = 'none';
            }
        };
    }

    handleImageError(img) {
        img.style.display = 'none';
        const container = img.closest('.instagram-post, .static-map-simple');
        if (container) {
            const fallback = document.createElement('div');
            fallback.className = 'image-fallback';
            
            if (container.classList.contains('instagram-post')) {
                fallback.textContent = 'Instagram Post';
            } else if (container.classList.contains('static-map-simple')) {
               
            }
            
            container.appendChild(fallback);
        }
    }

    // Remover loading screen
    removeLoadingScreen() {
        window.addEventListener('load', () => {
            setTimeout(() => {
                const loadingScreen = document.getElementById('loading-screen');
                if (loadingScreen) {
                    loadingScreen.style.opacity = '0';
                    setTimeout(() => {
                        loadingScreen.style.display = 'none';
                    }, 500);
                }
            }, 1000);
        });

        // Fallback após 5 segundos
        setTimeout(() => {
            const loadingScreen = document.getElementById('loading-screen');
            if (loadingScreen && loadingScreen.style.display !== 'none') {
                loadingScreen.style.opacity = '0';
                setTimeout(() => {
                    loadingScreen.style.display = 'none';
                }, 500);
            }
        }, 5000);
    }

    // Utilitário para debug
    debug() {
        console.log('=== 777 BARBER HOUSE DEBUG ===');
        console.log('Images loaded:', document.images.length);
        console.log('Services:', document.querySelectorAll('.service-card').length);
        console.log('Barbers:', document.querySelectorAll('.barber-card').length);
        console.log('Instagram posts:', document.querySelectorAll('.instagram-post').length);
    }
}

// Inicialização quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', function() {
    const barberShop = new BarberShop();
    
    // Expor para debug no console
    window.barberShop = barberShop;
    
    console.log('🐻 777 Barber House - Site carregado com sucesso!');
});

// Funções globais para uso externo
window.smoothScrollTo = function(sectionId) {
    const target = document.getElementById(sectionId);
    if (target) {
        const headerHeight = document.querySelector('.header').offsetHeight;
        const targetPosition = target.offsetTop - headerHeight - 20;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
};

window.openBooking = function() {
    const bookingUrl = 'https://sites.appbarber.com.br/agendamento/777barberhousel-nt2w';
    window.open(bookingUrl, '_blank');
};