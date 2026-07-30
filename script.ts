// Declare global interface for Lucide CDN script loaded in HTML
declare const lucide: {
    createIcons: () => void;
};

// Wait for DOM to load before executing queries
document.addEventListener('DOMContentLoaded', (): void => {
    
    // 1. Initialize Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    } else {
        console.warn('Lucide library not loaded yet.');
    }

    // 2. Navbar Scroll Hide / Show Logic
    let lastScrollY: number = window.scrollY;
    const navbar: HTMLElement | null = document.getElementById('navbar');

    window.addEventListener('scroll', (): void => {
        if (!navbar) return;

        const currentScrollY: number = window.scrollY;
        
        if (currentScrollY > lastScrollY && currentScrollY > 100) {
            navbar.classList.add('nav-hidden');
        } else {
            navbar.classList.remove('nav-hidden');
        }
        
        lastScrollY = currentScrollY;
    });

    // 3. Carousel Scroll Logic
    const carousel: HTMLElement | null = document.getElementById('carouselContainer');
    const prevBtn: HTMLButtonElement | null = document.getElementById('prevBtn') as HTMLButtonElement;
    const nextBtn: HTMLButtonElement | null = document.getElementById('nextBtn') as HTMLButtonElement;

    const scrollAmount: number = 344; // Card width (320px) + Gap (24px)

    if (carousel && prevBtn && nextBtn) {
        nextBtn.addEventListener('click', (): void => {
            carousel.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        });

        prevBtn.addEventListener('click', (): void => {
            carousel.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
        });
    }
});