/* Lanka Global Access — shared components
 * Usage on any page:
 *   <script>window.SITE_ROOT = './';</script>   ('../' from subfolders)
 *   <div id="site-header"></div>  where the header should appear
 *   <div id="site-footer"></div>  where the footer should appear
 *   <script src="ROOT/assets/js/components.js"></script>
 *   <script src="ROOT/assets/js/site.js"></script>
 */

(function () {
    const ROOT = window.SITE_ROOT || './';

    const SITE = {
        name: 'Lanka Global Access',
        tagline: 'Study Abroad & Visa Experts',
        phone: '+94 71 722 5223',
        phoneHref: 'tel:+94717225223',
        whatsapp: 'https://wa.me/94717225223?text=Hi%20LankaGlobalAccess%2C%20I%20have%20a%20question%20about%20your%20Visa',
        email: 'admin@lgavisa.com',
        address: '1st Floor, 464 High Level Road, Nugegoda, Sri Lanka',
        hours: 'Monday – Sunday: 8:30 AM – 5:30 PM',
    };

    const NAV = [
        { label: 'Home', href: 'index.html' },
        {
            label: 'Who We Are',
            href: 'about/index.html',
            children: [
                { label: 'About Us', href: 'about/index.html', icon: 'fa-user-group' },
                { label: 'Mission & Vision', href: 'about/mission-vision.html', icon: 'fa-bullseye' },
                { label: 'Why Choose Us', href: 'about/why-choose-us.html', icon: 'fa-award' },
                { label: 'Testimonials', href: 'about/testimonials.html', icon: 'fa-quote-left' },
            ],
        },
        {
            label: 'Study Abroad',
            href: 'study-abroad/index.html',
            children: [
                { label: 'Study in Australia', href: 'study-abroad/australia.html', icon: 'fa-earth-oceania' },
                { label: 'Study in Canada', href: 'study-abroad/canada.html', icon: 'fa-leaf' },
                { label: 'Study in UK', href: 'study-abroad/uk.html', icon: 'fa-crown' },
                { label: 'Study in New Zealand', href: 'study-abroad/new-zealand.html', icon: 'fa-mountain-sun' },
                { label: 'Study in USA', href: 'study-abroad/usa.html', icon: 'fa-flag-usa' },
            ],
        },
        { label: 'Courses', href: 'courses.html' },
        {
            label: 'Universities',
            href: 'universities/index.html',
            children: [
                { label: 'All Countries', href: 'universities/index.html', icon: 'fa-globe' },
                { label: 'Australia', href: 'universities/australia.html', icon: 'fa-earth-oceania' },
                { label: 'Canada', href: 'universities/canada.html', icon: 'fa-leaf' },
                { label: 'United Kingdom', href: 'universities/uk.html', icon: 'fa-crown' },
                { label: 'New Zealand', href: 'universities/new-zealand.html', icon: 'fa-mountain-sun' },
                { label: 'USA', href: 'universities/usa.html', icon: 'fa-flag-usa' },
            ],
        },
        {
            label: 'Student Services',
            href: 'services/student-visa.html',
            children: [
                { label: 'Student Visa Services', href: 'services/student-visa.html', icon: 'fa-passport' },
                { label: 'IELTS / PTE Services', href: 'services/ielts-pte.html', icon: 'fa-language' },
            ],
        },
        {
            label: 'Resources',
            href: 'resources/blog.html',
            children: [
                { label: 'Blog', href: 'resources/blog.html', icon: 'fa-newspaper' },
                { label: 'FAQ', href: 'resources/faq.html', icon: 'fa-circle-question' },
            ],
        },
        { label: 'Contact', href: 'contact.html' },
    ];

    function navHref(href) { return ROOT + href; }

    /* ---------- Header ---------- */
    function renderHeader() {
        const mount = document.getElementById('site-header');
        if (!mount) return;

        const here = window.location.pathname.split('/').pop() || 'index.html';

        const desktopNav = NAV.map(item => {
            if (!item.children) {
                return `<a href="${navHref(item.href)}" class="nav-link text-[#3B4453] hover:text-[#C9A45C] font-medium${item.href === here ? ' active' : ''}">${item.label}</a>`;
            }
            const items = item.children.map(c =>
                `<a href="${navHref(c.href)}"><i class="fas ${c.icon}"></i>${c.label}</a>`
            ).join('');
            return `
                <div class="nav-item">
                    <a href="${navHref(item.href)}" class="nav-link text-[#3B4453] hover:text-[#C9A45C] font-medium flex items-center gap-1">
                        ${item.label}<i class="fas fa-chevron-down text-[10px] opacity-60"></i>
                    </a>
                    <div class="dropdown-menu">${items}</div>
                </div>`;
        }).join('');

        const mobileNav = NAV.map((item, idx) => {
            if (!item.children) {
                return `<a href="${navHref(item.href)}" class="block text-[#3B4453] hover:text-[#C9A45C] font-medium text-lg py-3 border-b border-gray-100">${item.label}</a>`;
            }
            const subs = item.children.map(c =>
                `<a href="${navHref(c.href)}" class="block text-gray-600 hover:text-[#C9A45C] text-base py-2 border-b border-gray-50">${c.label}</a>`
            ).join('');
            return `
                <div class="border-b border-gray-100 py-3">
                    <button type="button" class="mobile-accordion-toggle w-full flex items-center justify-between text-gray-800 font-medium text-lg" data-target="msub-${idx}">
                        <span>${item.label}</span><i class="fas fa-chevron-down text-sm opacity-60"></i>
                    </button>
                    <div class="mobile-submenu" id="msub-${idx}">${subs}</div>
                </div>`;
        }).join('');

        mount.innerHTML = `
        <header class="header fixed top-0 left-0 w-full z-50" id="header">
            <nav class="w-full max-w-none px-6 py-4">
                <div class="flex items-center justify-between">
                    <a href="${navHref('index.html')}" class="flex items-center shrink-0">
                        <img src="${ROOT}images/logo.svg" alt="${SITE.name}" width="56" height="56" class="h-12 w-12 md:h-14 md:w-14 logo-navy" loading="eager">
                        <div class="brand-details hidden md:block lg:hidden min-[1400px]:block ml-3">
                            <span class="block text-xl md:text-2xl font-bold text-gray-800 whitespace-nowrap">${SITE.name}</span>
                            <span class="block text-sm text-gray-600 whitespace-nowrap">${SITE.tagline}</span>
                        </div>
                    </a>
                    <div class="desktop-navigation hidden lg:flex items-center ml-6 gap-5 xl:gap-6 text-sm shrink-0">${desktopNav}
                        <a href="${navHref('contact.html')}" class="bg-[#C9A45C] text-[#0B1F3A] px-5 py-2.5 xl:px-6 xl:py-3 rounded-full font-bold whitespace-nowrap hover:bg-[#E3C88A] hover:shadow-lg transition-colors duration-300">Get Started</a>
                    </div>
                    <button class="lg:hidden text-[#3B4453]" id="mobile-menu-btn" aria-label="Open menu">
                        <i class="fas fa-bars text-2xl"></i>
                    </button>
                </div>
            </nav>
            <div class="lg:hidden fixed top-0 left-0 w-full h-screen bg-white shadow-2xl translate-x-full transition-transform duration-300 z-50 overflow-y-auto" id="mobile-menu">
                <div class="flex justify-between items-center p-6 border-b bg-white sticky top-0">
                    <img src="${ROOT}images/logo.svg" alt="${SITE.name}" width="40" height="40" class="h-10 w-10 logo-navy">
                    <button id="close-menu" class="text-[#3B4453] hover:text-[#C9A45C] transition-colors" aria-label="Close menu">
                        <i class="fas fa-times text-2xl"></i>
                    </button>
                </div>
                <div class="p-6">${mobileNav}
                    <a href="${navHref('contact.html')}" class="block bg-[#C9A45C] text-[#0B1F3A] px-6 py-4 rounded-full font-bold text-center mt-8">Get Started</a>
                </div>
            </div>
        </header>`;
    }

    /* ---------- Footer ---------- */
    function renderFooter() {
        const mount = document.getElementById('site-footer');
        if (!mount) return;

        mount.innerHTML = `
        <footer class="bg-[#081527] text-white pt-12 pb-8">
            <div class="container mx-auto px-6">
                <div class="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
                    <div class="md:col-span-1">
                        <div class="flex items-center gap-3 mb-4">
                            <img src="${ROOT}images/logo.svg" alt="${SITE.name}" width="44" height="44" class="h-11 w-11 shrink-0 logo-navy ring-1 ring-white/15" loading="lazy">
                            <div class="min-w-0">
                                <h3 class="text-lg font-bold leading-tight">${SITE.name}</h3>
                                <p class="text-xs text-[#C7CEDA] leading-snug">${SITE.tagline}</p>
                            </div>
                        </div>
                        <p class="text-[#C7CEDA] mb-4 text-sm">Your trusted partner for student visas and study abroad. From university admission to visa approval, we make your global education dreams a reality.</p>
                        <div class="flex space-x-3">
                            <a href="https://www.instagram.com/lga.visa/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" class="w-9 h-9 bg-[#16305A] rounded-full flex items-center justify-center hover:bg-[#C9A45C] transition-colors"><i class="fab fa-instagram"></i></a>
                            <a href="https://www.facebook.com/lgavisa/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" class="w-9 h-9 bg-[#16305A] rounded-full flex items-center justify-center hover:bg-[#C9A45C] transition-colors"><i class="fab fa-facebook-f"></i></a>
                            <a href="https://www.linkedin.com/company/lanka-global-access/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" class="w-9 h-9 bg-[#16305A] rounded-full flex items-center justify-center hover:bg-[#C9A45C] transition-colors"><i class="fab fa-linkedin-in"></i></a>
                        </div>
                    </div>

                    <div>
                        <h4 class="text-lg font-semibold mb-4 text-[#C9A45C] tracking-wider">Quick Links</h4>
                        <ul class="space-y-2 text-[#C7CEDA]">
                            <li><a href="${navHref('about/index.html')}" class="hover:text-[#C9A45C] transition-colors">About Us</a></li>
                            <li><a href="${navHref('study-abroad/index.html')}" class="hover:text-[#C9A45C] transition-colors">Study Abroad</a></li>
                            <li><a href="${navHref('courses.html')}" class="hover:text-[#C9A45C] transition-colors">Find Courses</a></li>
                            <li><a href="${navHref('universities/index.html')}" class="hover:text-[#C9A45C] transition-colors">Universities</a></li>
                            <li><a href="${navHref('resources/blog.html')}" class="hover:text-[#C9A45C] transition-colors">Blog</a></li>
                            <li><a href="${navHref('resources/faq.html')}" class="hover:text-[#C9A45C] transition-colors">FAQ</a></li>
                            <li><a href="${navHref('contact.html')}" class="hover:text-[#C9A45C] transition-colors">Contact Us</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 class="text-lg font-semibold mb-4 text-[#C9A45C] tracking-wider">Our Services</h4>
                        <ul class="space-y-2 text-[#C7CEDA]">
                            <li><a href="${navHref('services/student-visa.html')}" class="hover:text-[#C9A45C] transition-colors">Student Visa Services</a></li>
                            <li><a href="${navHref('services/ielts-pte.html')}" class="hover:text-[#C9A45C] transition-colors">IELTS / PTE Test Prep</a></li>
                            <li><a href="${navHref('services/student-visa.html')}" class="hover:text-[#C9A45C] transition-colors">Visa Consultations</a></li>
                            <li><a href="${navHref('services/student-visa.html')}" class="hover:text-[#C9A45C] transition-colors">Application Support</a></li>
                            <li><a href="${navHref('services/ielts-pte.html')}" class="hover:text-[#C9A45C] transition-colors">In-House IELTS / PTE Classes</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 class="text-lg font-semibold mb-4 text-[#C9A45C] tracking-wider">Contact Info</h4>
                        <ul class="space-y-3 text-[#C7CEDA] text-sm">
                            <li class="flex items-start gap-3"><i class="fas fa-map-marker-alt mt-1 text-[#C9A45C]"></i><span>${SITE.address}</span></li>
                            <li class="flex items-center gap-3"><i class="fas fa-phone text-[#C9A45C]"></i><a href="${SITE.phoneHref}" class="hover:text-[#C9A45C] transition-colors">${SITE.phone}</a></li>
                            <li class="flex items-center gap-3"><i class="fas fa-envelope text-[#C9A45C]"></i><a href="mailto:${SITE.email}" class="hover:text-[#C9A45C] transition-colors">${SITE.email}</a></li>
                            <li class="flex items-center gap-3"><i class="fas fa-clock text-[#C9A45C]"></i><span>${SITE.hours}</span></li>
                        </ul>
                    </div>
                </div>

                <div class="border-t border-gray-700 mt-8 pt-6">
                    <h4 class="text-sm font-semibold mb-3 text-[#C9A45C] tracking-wider text-center">Study Destinations</h4>
                    <ul class="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-[#C7CEDA]">
                        <li><a href="${navHref('study-abroad/australia.html')}" class="hover:text-[#C9A45C] transition-colors">Study in Australia</a></li>
                        <li><a href="${navHref('study-abroad/uk.html')}" class="hover:text-[#C9A45C] transition-colors">Study in the UK</a></li>
                        <li><a href="${navHref('study-abroad/canada.html')}" class="hover:text-[#C9A45C] transition-colors">Study in Canada</a></li>
                        <li><a href="${navHref('study-abroad/new-zealand.html')}" class="hover:text-[#C9A45C] transition-colors">Study in New Zealand</a></li>
                        <li><a href="${navHref('study-abroad/usa.html')}" class="hover:text-[#C9A45C] transition-colors">Study in the USA</a></li>
                    </ul>
                </div>

                <div class="border-t border-gray-700 mt-6 pt-8 text-center">
                    <p class="text-[#C7CEDA]">&copy; ${new Date().getFullYear()} ${SITE.name}. All rights reserved. <span aria-hidden="true" class="mx-2">·</span><a href="${navHref('privacy-policy.html')}" class="underline hover:text-[#C9A45C] transition-colors">Privacy Policy</a></p>
                </div>
            </div>
        </footer>
        <a href="${SITE.whatsapp}" class="whatsapp-float" target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp">
            <i class="fab fa-whatsapp text-white text-2xl"></i>
        </a>`;
    }

    renderHeader();
    renderFooter();

    // Expose for site.js / pages
    window.LGA_SITE = SITE;
})();
