import os
import re

directory = os.path.dirname(os.path.abspath(__file__))

def get_boilerplate(title, content):
    return f"""<!DOCTYPE html>
<html lang="en" class="scroll-smooth">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{title} | Aura Jewelry</title>
    <!-- Tailwind CSS -->
    <script src="{{url_for('static',filename='js/script.js')}}"></script>
    <script>
        tailwind.config = {{
            darkMode: 'class',
            theme: {{
                extend: {{
                    colors: {{
                        brand: {{ light: '#fdfbf7', pastel: '#fce4ec', gold: '#d4af37', beige: '#f5f5dc', dark: '#1a1a1a', gold_dark: '#b8962e' }}
                    }}
                }}
            }}
        }}
    </script>
    <link href="https://unpkg.com/aos@2.3.1/dist/aos.css" rel="stylesheet">
    <link rel="stylesheet" href="{{url_for('static',filename='assets/css/style.css')}}">
    <link rel="stylesheet" href="{{url_for('static',filename='assets/css/style.css')}}">
</head>
<body class="bg-brand-light dark:bg-brand-dark text-gray-800 dark:text-gray-200 transition-colors duration-300">
    <div id="header-placeholder"></div>
    
    <main class="min-h-screen pt-24 pb-12">
        {content}
    </main>

    <div id="footer-placeholder"></div>
    <script src="https://unpkg.com/aos@2.3.1/dist/aos.js"></script>
    <script src="js/components.js"></script>
    <script src="{{url_for('static',filename='js/script.js')}}"></script>
</body>
</html>

new_pages = {
    'rings.html': ('Rings', '<section class="max-w-7xl mx-auto px-4"><h1 class="text-4xl font-serif font-bold mb-6" data-aos="fade-up">Rings Collection</h1><div class="grid grid-cols-1 md:grid-cols-3 gap-8 ring-grid"></div></section>'),
    'necklaces.html': ('Necklaces', '<section class="max-w-7xl mx-auto px-4"><h1 class="text-4xl font-serif font-bold mb-6" data-aos="fade-up">Necklaces Collection</h1><div class="grid grid-cols-1 md:grid-cols-3 gap-8 necklace-grid"></div></section>'),
    'earrings.html': ('Earrings', '<section class="max-w-7xl mx-auto px-4"><h1 class="text-4xl font-serif font-bold mb-6" data-aos="fade-up">Earrings Collection</h1><div class="grid grid-cols-1 md:grid-cols-3 gap-8 earring-grid"></div></section>'),
    'bracelets.html': ('Bracelets', '<section class="max-w-7xl mx-auto px-4"><h1 class="text-4xl font-serif font-bold mb-6" data-aos="fade-up">Bracelets Collection</h1><div class="grid grid-cols-1 md:grid-cols-3 gap-8 bracelet-grid"></div></section>'),
    'collections.html': ('Collections', '<section class="max-w-7xl mx-auto px-4 text-center"><h1 class="text-5xl font-serif font-bold mb-10" data-aos="fade-up">Exclusive Collections</h1><div class="grid grid-cols-1 md:grid-cols-3 gap-8"><div class="glass p-8 rounded-lg soft-shadow hover-lift cursor-pointer"><h3 class="font-serif text-2xl font-bold text-brand-gold">Bridal</h3><p class="mt-4 text-gray-600 dark:text-gray-400">Perfect pieces for your perfect day.</p></div><div class="glass p-8 rounded-lg soft-shadow hover-lift cursor-pointer"><h3 class="font-serif text-2xl font-bold text-brand-gold">Party Wear</h3><p class="mt-4 text-gray-600 dark:text-gray-400">Stand out with sparkling luxury.</p></div><div class="glass p-8 rounded-lg soft-shadow hover-lift cursor-pointer"><h3 class="font-serif text-2xl font-bold text-brand-gold">Daily Wear</h3><p class="mt-4 text-gray-600 dark:text-gray-400">Minimalist elegance for everyday.</p></div></div></section>'),
    'offers.html': ('Offers & Deals', '<section class="max-w-7xl mx-auto px-4"><h1 class="text-4xl font-serif font-bold mb-6 text-red-500" data-aos="fade-up">Special Offers</h1><div class="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 p-8 rounded-lg text-center soft-shadow"><h2 class="text-3xl font-bold font-serif mb-4">Summer Sale - Up to 40% Off!</h2><p class="text-gray-700 dark:text-gray-300 mb-6">Use code SUMMER40 at checkout.</p><a href="shop.html" class="inline-block px-8 py-3 bg-red-500 text-white rounded font-medium hover:bg-red-600 transition shadow-lg">Shop the Sale</a></div></section>'),
    'wishlist.html': ('Wishlist', '<section class="max-w-7xl mx-auto px-4"><h1 class="text-4xl font-serif font-bold mb-6" data-aos="fade-up">Your Wishlist <i class="text-red-500 fas fa-heart ml-2"></i></h1><div class="glass p-12 text-center rounded-lg soft-shadow"><i class="far fa-heart text-6xl text-gray-300 dark:text-gray-700 mb-4"></i><p class="text-gray-500 text-lg mb-6">Your wishlist is currently empty.</p><a href="shop.html" class="px-6 py-2 bg-brand-gold text-white rounded hover:bg-white hover:text-brand-gold border border-brand-gold transition">Browse Jewelry</a></div></section>'),
    'account.html': ('My Account', '<section class="max-w-7xl mx-auto px-4 flex justify-center"><div class="w-full max-w-md glass p-8 rounded-lg soft-shadow" data-aos="fade-up"><h1 class="text-3xl font-serif font-bold mb-6 text-center">Login / Sign Up</h1><form class="space-y-4"><input type="email" placeholder="Email Address" class="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 bg-transparent rounded focus:border-brand-gold focus:outline-none"><input type="password" placeholder="Password" class="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 bg-transparent rounded focus:border-brand-gold focus:outline-none"><div class="flex justify-between items-center text-sm"><label class="flex items-center"><input type="checkbox" class="mr-2 accent-brand-gold"> Remember me</label><a href="#" class="text-brand-gold hover:underline">Forgot password?</a></div><button type="button" class="w-full py-3 bg-brand-gold text-white rounded font-bold hover:bg-opacity-90 transition shadow-lg">Login</button></form><p class="mt-6 text-center text-gray-500">Do not have an account? <a href="#" class="text-brand-gold font-medium hover:underline">Sign up</a></p></div></section>'),
    'tracking.html': ('Order Tracking', '<section class="max-w-3xl mx-auto px-4"><h1 class="text-4xl font-serif font-bold mb-6 text-center" data-aos="fade-up">Track Your Order</h1><div class="glass p-8 rounded-lg soft-shadow"><p class="text-gray-600 dark:text-gray-400 mb-6 text-center">To track your order, please enter your Order ID in the box below and press the "Track" button.</p><div class="flex flex-col space-y-4"><input type="text" placeholder="Order ID (e.g. #AURA-1234)" class="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 bg-transparent rounded focus:border-brand-gold focus:outline-none"><input type="email" placeholder="Billing Email" class="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 bg-transparent rounded focus:border-brand-gold focus:outline-none"><button class="px-8 py-3 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded font-medium hover:bg-brand-gold dark:hover:bg-brand-gold transition shadow-lg">Track Order</button></div></div></section>'),
    'faq.html': ('FAQ', '<section class="max-w-4xl mx-auto px-4"><h1 class="text-4xl font-serif font-bold mb-10 text-center" data-aos="fade-up">Frequently Asked Questions</h1><div class="space-y-4"><a href="shipping.html" class="block border border-gray-200 dark:border-gray-800 rounded p-4 glass hover-lift"><h3 class="font-bold text-lg mb-2 flex justify-between items-center">Do you offer international shipping? <i class="fas fa-arrow-right text-brand-gold"></i></h3><p class="text-gray-600 dark:text-gray-400 mt-2">Yes, we ship globally! Click to learn more about our shipping policies.</p></a><a href="returns.html" class="block border border-gray-200 dark:border-gray-800 rounded p-4 glass hover-lift"><h3 class="font-bold text-lg mb-2 flex justify-between items-center">What is your return policy? <i class="fas fa-arrow-right text-brand-gold"></i></h3><p class="text-gray-600 dark:text-gray-400 mt-2">We offer a 30-day return policy. Click to view full details.</p></a><a href="contact.html" class="block border border-gray-200 dark:border-gray-800 rounded p-4 glass hover-lift"><h3 class="font-bold text-lg mb-2 flex justify-between items-center">Can I request a custom design? <i class="fas fa-arrow-right text-brand-gold"></i></h3><p class="text-gray-600 dark:text-gray-400 mt-2">Absolutely. Please contact our bespoke team here.</p></a></div></section>'),
    'blog.html': ('Blog & Articles', '<section class="max-w-7xl mx-auto px-4"><h1 class="text-5xl font-serif font-bold mb-4 text-center" data-aos="fade-up">The Journal</h1><p class="text-center text-gray-500 mb-12">Trends, styling tips, and the art of fine jewelry.</p><div class="grid grid-cols-1 md:grid-cols-2 gap-8"><a href="article-trends.html" class="block glass rounded-lg overflow-hidden soft-shadow hover-lift cursor-pointer"><img src="https://images.unsplash.com/photo-1599643478514-4a4e09d56334?w=800&q=80" alt="Blog 1" class="w-full h-64 object-cover"><div class="p-6"><span class="text-brand-gold text-xs font-bold uppercase tracking-widest">Trends</span><h3 class="font-serif text-2xl font-bold mt-2 mb-3">Top Ring Trends for 2026</h3><p class="text-gray-600 dark:text-gray-400 mb-4">Discover the most sought-after styles that are taking the luxury world by storm.</p><span class="text-brand-gold font-medium hover:underline">Read Full Article &rarr;</span></div></a><a href="article-layering.html" class="block glass rounded-lg overflow-hidden soft-shadow hover-lift cursor-pointer"><img src="https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&q=80" alt="Blog 2" class="w-full h-64 object-cover"><div class="p-6"><span class="text-brand-gold text-xs font-bold uppercase tracking-widest">Styling Guides</span><h3 class="font-serif text-2xl font-bold mt-2 mb-3">How to Layer Necklaces Like a Pro</h3><p class="text-gray-600 dark:text-gray-400 mb-4">Master the art of layering and elevate your everyday look with endless elegance.</p><span class="text-brand-gold font-medium hover:underline">Read Full Article &rarr;</span></div></a></div></section>'),
    'testimonials.html': ('Testimonials', '<section class="max-w-7xl mx-auto px-4"><h1 class="text-5xl font-serif font-bold mb-10 text-center" data-aos="fade-up">Client Love</h1><div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"><div class="glass p-8 rounded-xl soft-shadow hover-lift"><div class="flex text-brand-gold mb-4"><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i></div><p class="text-gray-600 dark:text-gray-300 italic mb-6">"Absolutely stunning experience! My wife was completely breathless when she saw the ring."</p><h4 class="font-bold">- James T.</h4></div><div class="glass p-8 rounded-xl soft-shadow hover-lift"><div class="flex text-brand-gold mb-4"><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i></div><p class="text-gray-600 dark:text-gray-300 italic mb-6">"The best customer service and immaculate craftsmanship. Will buy again!"</p><h4 class="font-bold">- Sophia M.</h4></div><div class="glass p-8 rounded-xl soft-shadow hover-lift"><div class="flex text-brand-gold mb-4"><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i></div><p class="text-gray-600 dark:text-gray-300 italic mb-6">"Every piece feels like it was crafted for royalty. Thank you, Aura."</p><h4 class="font-bold">- Chloe R.</h4></div></div><div class="mt-12 text-center"><a href="shop.html" class="px-8 py-4 bg-brand-gold text-white font-medium hover:bg-white hover:text-brand-gold transition duration-300 rounded shadow-lg">Experience It Yourself</a></div></section>'),
    'privacy.html': ('Privacy Policy', '<section class="max-w-4xl mx-auto px-4 bg-white dark:bg-gray-900 p-10 rounded-lg soft-shadow"><h1 class="text-4xl font-serif font-bold mb-6">Privacy Policy</h1><div class="space-y-4 text-gray-700 dark:text-gray-300 leading-relaxed"><p><strong>Effective Date:</strong> March 2026</p><p>We highly value your privacy at Aura Jewelry. This policy outlines how we collect, use, and protect your personal information.</p><h3 class="text-xl font-bold font-serif text-gray-900 dark:text-white mt-6">1. Information We Collect</h3><p>We may collect personal details such as name, email, shipping address, and payment information when you make a purchase or subscribe to our newsletter.</p><h3 class="text-xl font-bold font-serif text-gray-900 dark:text-white mt-6">2. How We Use It</h3><p>Your details are used to process orders, improve your shopping experience, and communicate relevant offers via email.</p><h3 class="text-xl font-bold font-serif text-gray-900 dark:text-white mt-6">3. Security</h3><p>We implement top-tier encryption to secure your transactions and data.</p></div></section>'),
    'terms.html': ('Terms of Service', '<section class="max-w-4xl mx-auto px-4 bg-white dark:bg-gray-900 p-10 rounded-lg soft-shadow"><h1 class="text-4xl font-serif font-bold mb-6">Terms of Service</h1><div class="space-y-4 text-gray-700 dark:text-gray-300 leading-relaxed"><p>Welcome to Aura Jewelry. By using our website, you agree to these Terms.</p><h3 class="text-xl font-bold font-serif text-gray-900 dark:text-white mt-6">1. Acceptance</h3><p>By accessing our site, you confirm your understanding of these terms and conditions.</p><h3 class="text-xl font-bold font-serif text-gray-900 dark:text-white mt-6">2. Pricing and Availability</h3><p>All prices are subject to change. Products may occasionally be out of stock, and we reserve the right to cancel orders if necessary.</p><h3 class="text-xl font-bold font-serif text-gray-900 dark:text-white mt-6">3. Copyright</h3><p>All content and imagery on this site is the property of Aura Jewelry and cannot be repurposed without consent.</p></div></section>')
}
}

# 1. Generate new pages
for filename, data in new_pages.items():
    filepath = os.path.join(directory, filename)
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(get_boilerplate(data[0], data[1]))
    print(f"Created {filename}")

# 2. Modify existing pages to use header/footer placeholder
files_to_process = ['index.html', 'shop.html', 'product.html', 'cart.html', 'about.html', 'contact.html']

for filename in files_to_process:
    filepath = os.path.join(directory, filename)
    if os.path.exists(filepath):
        with open(filepath, 'r', encoding='utf-8') as f:
            raw = f.read()
        
        # Replace hardcoded nav
        raw = re.sub(r'<nav[\s\S]*?</nav>', '<div id="header-placeholder"></div>', raw, count=1)
        
        # Replace hardcoded footer
        raw = re.sub(r'<footer[\s\S]*?</footer>', '<div id="footer-placeholder"></div>', raw, count=1)
        
        # Ensure components.js is referenced
        if 'js/components.js' not in raw:
            raw = raw.replace('</body>', '    <script src="js/components.js"></script>\n</body>')
        
        # Additional fixes for missing script.js
        if 'js/script.js' not in raw:
            raw = raw.replace('</body>', '    <script src="js/script.js"></script>\n</body>')
            
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(raw)
        print(f"Updated {filename}")

print('Build process completed successfully.')
