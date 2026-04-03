document.addEventListener('DOMContentLoaded', () => {
    // Initialize AOS
    AOS.init({
        duration: 800,
        once: true,
        offset: 50
    });

    // Dark mode toggle
    const htmlClasses = document.querySelector('html').classList;
    const themeToggle = document.getElementById('theme-toggle');

    if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        htmlClasses.add('dark');
    } else {
        htmlClasses.remove('dark');
    }

    if(themeToggle) {
        themeToggle.addEventListener('click', function() {
            if (htmlClasses.contains('dark')) {
                htmlClasses.remove('dark');
                localStorage.theme = 'light';
                themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
            } else {
                htmlClasses.add('dark');
                localStorage.theme = 'dark';
                themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
            }
        });

        if (htmlClasses.contains('dark')) {
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        } else {
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        }
    }

    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if(mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }

    // Basic Cart Functionality mock
    let cartCount = 0;
    const cartBadges = document.querySelectorAll('.cart-badge');
    const addToCartBtns = document.querySelectorAll('.add-to-cart-btn');

    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            cartCount++;
            cartBadges.forEach(badge => {
                badge.innerText = cartCount;
                badge.classList.remove('hidden');
            });
            
            // simple toast mock
            const toast = document.createElement('div');
            toast.className = 'fixed bottom-5 right-5 bg-brand-gold text-white px-6 py-3 rounded shadow-lg z-50 transition-all duration-300 opacity-0 transform translate-y-5';
            toast.innerText = 'Added to Cart!';
            document.body.appendChild(toast);
            
            setTimeout(() => {
                toast.classList.remove('opacity-0', 'translate-y-5');
            }, 10);
            
            setTimeout(() => {
                toast.classList.add('opacity-0', 'translate-y-5');
                setTimeout(() => toast.remove(), 300);
            }, 2000);
        });
    });
});
