const headerHTML = `
    <nav class="fixed w-full z-50 glass transition-all duration-300 shadow-sm">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div class="flex justify-between items-center h-20">
                <!-- Mobile Menu Button -->
                <div class="md:hidden flex items-center">
                    <button id="mobile-menu-btn" class="text-gray-800 dark:text-gray-200 text-2xl focus:outline-none"><i class="fas fa-bars"></i></button>
                </div>
                
                <!-- Logo -->
                <div class="flex-shrink-0 flex items-center justify-center">
                    <a href="index.html" class="font-serif text-3xl font-bold text-gray-900 dark:text-white tracking-wider">Aura<span class="text-brand-gold italic">.</span></a>
                </div>
                
                <!-- Desktop Navigation -->
                <div class="hidden md:flex space-x-6 lg:space-x-8 items-center">
                    <a href="index.html" class="nav-link text-gray-800 dark:text-gray-200 hover:text-brand-gold transition duration-300 font-medium text-sm tracking-wide uppercase">Home</a>
                    <div class="relative group">
                        <a href="shop.html" class="nav-link text-gray-800 dark:text-gray-200 hover:text-brand-gold transition duration-300 font-medium text-sm tracking-wide uppercase flex items-center gap-1">Shop <i class="fas fa-chevron-down text-xs"></i></a>
                        <!-- Megamenu or Dropdown -->
                        <div class="absolute left-0 mt-2 w-48 glass rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 p-2 z-50">
                            <a href="rings.html" class="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:text-brand-gold hover:bg-gray-50 dark:hover:bg-gray-800 rounded">Rings</a>
                            <a href="necklaces.html" class="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:text-brand-gold hover:bg-gray-50 dark:hover:bg-gray-800 rounded">Necklaces</a>
                            <a href="earrings.html" class="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:text-brand-gold hover:bg-gray-50 dark:hover:bg-gray-800 rounded">Earrings</a>
                            <a href="bracelets.html" class="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:text-brand-gold hover:bg-gray-50 dark:hover:bg-gray-800 rounded">Bracelets</a>
                        </div>
                    </div>
                    <a href="collections.html" class="nav-link text-gray-800 dark:text-gray-200 hover:text-brand-gold transition duration-300 font-medium text-sm tracking-wide uppercase">Collections</a>
                    <a href="offers.html" class="nav-link text-red-500 hover:text-red-400 transition duration-300 font-medium text-sm tracking-wide uppercase">Offers</a>
                    <a href="about.html" class="nav-link text-gray-800 dark:text-gray-200 hover:text-brand-gold transition duration-300 font-medium text-sm tracking-wide uppercase">About</a>
                </div>
                
                <!-- Icons -->
                <div class="flex items-center space-x-4 lg:space-x-6">
                    <button id="search-toggle" class="text-lg text-gray-800 dark:text-gray-200 hover:text-brand-gold transition"><i class="fas fa-search"></i></button>
                    <a href="account.html" class="hidden sm:block text-lg text-gray-800 dark:text-gray-200 hover:text-brand-gold transition"><i class="far fa-user"></i></a>
                    <a href="wishlist.html" class="text-lg text-gray-800 dark:text-gray-200 hover:text-brand-gold transition relative">
                        <i class="far fa-heart"></i>
                        <span class="wishlist-badge hidden absolute -top-2 -right-2 bg-brand-gold text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">0</span>
                    </a>
                    <a href="cart.html" class="text-lg text-gray-800 dark:text-gray-200 hover:text-brand-gold transition relative group">
                        <i class="fas fa-shopping-bag"></i>
                        <span class="cart-badge hidden absolute -top-2 -right-2 bg-brand-gold text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full shadow">0</span>
                    </a>
                    <button id="theme-toggle" class="text-lg text-gray-800 dark:text-gray-200 hover:text-brand-gold transition"><i class="fas fa-moon"></i></button>
                </div>
            </div>
            
            <!-- Advanced Search Bar (Hidden by default) -->
            <div id="search-bar" class="hidden overflow-hidden transition-all duration-300 pb-4">
                <form class="relative max-w-3xl mx-auto flex items-center">
                    <input type="text" placeholder="Search for rings, necklaces, elegant gifts..." class="w-full bg-gray-50 dark:bg-gray-800 border-b-2 border-brand-gold px-4 py-3 text-gray-900 dark:text-white focus:outline-none focus:ring-0 placeholder-gray-400 text-lg">
                    <button type="button" class="absolute right-3 text-gray-500 hover:text-brand-gold"><i class="fas fa-arrow-right"></i></button>
                </form>
            </div>
        </div>
        
        <!-- Mobile Menu -->
        <div id="mobile-menu" class="hidden md:hidden glass border-t border-gray-200 dark:border-gray-800 absolute w-full left-0 top-20 shadow-xl max-h-[80vh] overflow-y-auto">
            <div class="px-4 pt-4 pb-6 space-y-2 text-center">
                <a href="index.html" class="block px-3 py-3 text-base font-medium text-gray-800 dark:text-gray-200 border-b border-gray-100 dark:border-gray-800 uppercase tracking-wide">Home</a>
                <a href="shop.html" class="block px-3 py-3 text-base font-medium text-gray-800 dark:text-gray-200 border-b border-gray-100 dark:border-gray-800 uppercase tracking-wide">Shop All</a>
                <div class="py-2 bg-gray-50 dark:bg-gray-800 rounded mx-2 my-2">
                    <p class="text-xs text-brand-gold font-bold mb-2 uppercase tracking-widest">Categories</p>
                    <a href="rings.html" class="block px-3 py-2 text-sm text-gray-600 dark:text-gray-400">Rings</a>
                    <a href="necklaces.html" class="block px-3 py-2 text-sm text-gray-600 dark:text-gray-400">Necklaces</a>
                    <a href="earrings.html" class="block px-3 py-2 text-sm text-gray-600 dark:text-gray-400">Earrings</a>
                    <a href="bracelets.html" class="block px-3 py-2 text-sm text-gray-600 dark:text-gray-400">Bracelets</a>
                </div>
                <a href="collections.html" class="block px-3 py-3 text-base font-medium text-gray-800 dark:text-gray-200 border-b border-gray-100 dark:border-gray-800 uppercase tracking-wide">Collections</a>
                <a href="offers.html" class="block px-3 py-3 text-base font-medium text-red-500 border-b border-gray-100 dark:border-gray-800 uppercase tracking-wide">Offers</a>
                <a href="account.html" class="block px-3 py-3 text-base font-medium text-gray-800 dark:text-gray-200 border-b border-gray-100 dark:border-gray-800 uppercase tracking-wide">My Account</a>
                <a href="contact.html" class="block px-3 py-3 text-base font-medium text-gray-800 dark:text-gray-200 uppercase tracking-wide">Contact</a>
            </div>
        </div>
    </nav>
`;

const footerHTML = `
    <footer class="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 pt-20 pb-10">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                <!-- Branding -->
                <div class="col-span-1" data-aos="fade-up">
                    <a href="index.html" class="font-serif text-4xl font-bold text-gray-900 dark:text-white mb-6 inline-block tracking-wide">
                        Aura<span class="text-brand-gold italic">.</span>
                    </a>
                    <p class="text-gray-600 dark:text-gray-400 mb-8 font-light leading-relaxed">Elegance in every detail. Discover premium jewelry that speaks to your soul, crafted perfectly for modern women who appreciate luxury and timeless design.</p>
                    <div class="flex space-x-5">
                        <a href="#" class="w-10 h-10 rounded-full bg-brand-light dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-brand-gold hover:text-white hover:border-brand-gold transition-all duration-300 hover:-translate-y-1"><i class="fab fa-instagram"></i></a>
                        <a href="#" class="w-10 h-10 rounded-full bg-brand-light dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-brand-gold hover:text-white hover:border-brand-gold transition-all duration-300 hover:-translate-y-1"><i class="fab fa-facebook-f"></i></a>
                        <a href="#" class="w-10 h-10 rounded-full bg-brand-light dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-brand-gold hover:text-white hover:border-brand-gold transition-all duration-300 hover:-translate-y-1"><i class="fab fa-pinterest-p"></i></a>
                        <a href="#" class="w-10 h-10 rounded-full bg-brand-light dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-brand-gold hover:text-white hover:border-brand-gold transition-all duration-300 hover:-translate-y-1"><i class="fab fa-tiktok"></i></a>
                    </div>
                </div>
                
                <!-- Quick Links -->
                <div class="col-span-1" data-aos="fade-up" data-aos-delay="100">
                    <h4 class="font-serif text-xl font-bold text-gray-900 dark:text-white mb-6 uppercase tracking-wider text-sm">Explore</h4>
                    <ul class="space-y-4">
                        <li><a href="shop.html" class="text-gray-500 hover:text-brand-gold hover:pl-2 transition-all duration-300 flex items-center"><i class="fas fa-angle-right text-xs mr-2 border-transparent"></i> Shop All</a></li>
                        <li><a href="collections.html" class="text-gray-500 hover:text-brand-gold hover:pl-2 transition-all duration-300 flex items-center"><i class="fas fa-angle-right text-xs mr-2"></i> Collections</a></li>
                        <li><a href="about.html" class="text-gray-500 hover:text-brand-gold hover:pl-2 transition-all duration-300 flex items-center"><i class="fas fa-angle-right text-xs mr-2"></i> Our Story</a></li>
                        <li><a href="blog.html" class="text-gray-500 hover:text-brand-gold hover:pl-2 transition-all duration-300 flex items-center"><i class="fas fa-angle-right text-xs mr-2"></i> The Journal</a></li>
                    </ul>
                </div>

                <!-- Customer Care -->
                <div class="col-span-1" data-aos="fade-up" data-aos-delay="200">
                    <h4 class="font-serif text-xl font-bold text-gray-900 dark:text-white mb-6 uppercase tracking-wider text-sm">Customer Care</h4>
                    <ul class="space-y-4">
                        <li><a href="contact.html" class="text-gray-500 hover:text-brand-gold hover:pl-2 transition-all duration-300 flex items-center"><i class="fas fa-angle-right text-xs mr-2"></i> Contact Us</a></li>
                        <li><a href="faq.html" class="text-gray-500 hover:text-brand-gold hover:pl-2 transition-all duration-300 flex items-center"><i class="fas fa-angle-right text-xs mr-2"></i> FAQ</a></li>
                        <li><a href="tracking.html" class="text-gray-500 hover:text-brand-gold hover:pl-2 transition-all duration-300 flex items-center"><i class="fas fa-angle-right text-xs mr-2"></i> Order Tracking</a></li>
                        <li><a href="terms.html" class="text-gray-500 hover:text-brand-gold hover:pl-2 transition-all duration-300 flex items-center"><i class="fas fa-angle-right text-xs mr-2"></i> Shipping & Returns</a></li>
                    </ul>
                </div>

                <!-- Newsletter -->
                <div class="col-span-1" data-aos="fade-up" data-aos-delay="300">
                    <h4 class="font-serif text-xl font-bold text-gray-900 dark:text-white mb-6 uppercase tracking-wider text-sm">The Inner Circle</h4>
                    <p class="text-gray-500 mb-6 text-sm leading-relaxed">Subscribe to receive updates, access to exclusive deals, newly released collections, and styling tips.</p>
                    <form class="flex flex-col space-y-3">
                        <div class="relative">
                            <input type="email" placeholder="Email address" class="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 bg-transparent text-gray-900 dark:text-white focus:outline-none focus:border-brand-gold transition rounded-none">
                            <button type="button" class="absolute right-0 top-0 h-full bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-5 hover:bg-brand-gold dark:hover:bg-brand-gold hover:text-white transition"><i class="fas fa-arrow-right"></i></button>
                        </div>
                        <label class="flex items-center space-x-2 text-xs text-gray-500 mt-2 cursor-pointer">
                            <input type="checkbox" class="form-checkbox text-brand-gold rounded-sm border-gray-300 focus:ring-brand-gold">
                            <span>I agree to the <a href="privacy.html" class="underline hover:text-brand-gold">Privacy Policy</a></span>
                        </label>
                    </form>
                </div>
            </div>
            
            <div class="border-t border-gray-200 dark:border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
                <div class="flex space-x-6 mb-4 md:mb-0">
                    <a href="privacy.html" class="hover:text-brand-gold transition duration-300">Privacy Policy</a>
                    <a href="terms.html" class="hover:text-brand-gold transition duration-300">Terms of Service</a>
                </div>
                <p>&copy; 2026 Aura Jewelry. All rights reserved.</p>
                <div class="mt-4 md:mt-0 flex gap-3 h-6">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" class="h-full opacity-60 grayscale hover:grayscale-0 transition object-contain">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" class="h-full opacity-60 grayscale hover:grayscale-0 transition object-contain">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" class="h-full opacity-60 grayscale hover:grayscale-0 transition object-contain">
                </div>
            </div>
        </div>
        
        <!-- Chat Support Button -->
        <button id="chat-btn" class="fixed bottom-6 right-6 w-14 h-14 bg-brand-gold text-white rounded-full shadow-lg flex items-center justify-center text-2xl hover:scale-110 transition-transform duration-300 z-50">
            <i class="far fa-comment-dots"></i>
        </button>
    </footer>
`;

function injectComponents() {
    const headerEl = document.getElementById('header-placeholder');
    if (headerEl) headerEl.innerHTML = headerHTML;
    
    const footerEl = document.getElementById('footer-placeholder');
    if (footerEl) footerEl.innerHTML = footerHTML;
}

// Run immediately to ensure elements exist before script.js runs
injectComponents();
