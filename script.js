/* =========================================
   GARUDA JAPAN TRIP - JAVASCRIPT LOGIC
   (TAILWIND CSS VERSION)
   ========================================= */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Mobile Menu Toggle
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    const header = document.getElementById('header');
    const logo = document.getElementById('logo');

    if (mobileBtn && mobileMenu) {
        mobileBtn.addEventListener('click', () => {
            const isHidden = mobileMenu.classList.contains('hidden');
            const icon = mobileBtn.querySelector('i');
            
            if (isHidden) {
                // Open menu
                mobileMenu.classList.remove('hidden');
                // Use a tiny timeout to allow display:block to apply before animating opacity/transform
                setTimeout(() => {
                    mobileMenu.classList.remove('opacity-0', 'scale-95', 'invisible');
                    mobileMenu.classList.add('opacity-100', 'scale-100', 'visible');
                }, 10);
                
                icon.classList.remove('ph-list');
                icon.classList.add('ph-x');
                
                // Force header to have background if opening menu
                header.classList.add('bg-brand-navy', 'shadow-md');
                logo.classList.remove('text-brand-navy');
                logo.classList.add('text-white');
                mobileBtn.classList.remove('text-brand-navy');
                mobileBtn.classList.add('text-white');

            } else {
                // Close menu
                mobileMenu.classList.remove('opacity-100', 'scale-100', 'visible');
                mobileMenu.classList.add('opacity-0', 'scale-95', 'invisible');
                
                setTimeout(() => {
                    mobileMenu.classList.add('hidden');
                }, 300); // match duration-300
                
                icon.classList.remove('ph-x');
                icon.classList.add('ph-list');
                
                // Check scroll position to reset header if needed
                handleScroll();
            }
        });
    }

    // Close mobile menu when clicking a link
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mobileMenu && mobileBtn) {
                mobileMenu.classList.remove('opacity-100', 'scale-100', 'visible');
                mobileMenu.classList.add('opacity-0', 'scale-95', 'invisible');
                
                setTimeout(() => {
                    mobileMenu.classList.add('hidden');
                }, 300);
                
                const icon = mobileBtn.querySelector('i');
                icon.classList.remove('ph-x');
                icon.classList.add('ph-list');
                
                handleScroll();
            }
        });
    });

    // 2. Sticky Header Logic
    const navLinksDesktop = document.querySelectorAll('#nav-links a');
    
    function handleScroll() {
        if (window.scrollY > 50) {
            header.classList.add('bg-white/95', 'backdrop-blur-md', 'shadow-sm', 'py-4');
            header.classList.remove('py-6');
            
            logo.classList.remove('text-white');
            logo.classList.add('text-brand-navy');
            
            if(mobileBtn) {
                mobileBtn.classList.remove('text-white');
                mobileBtn.classList.add('text-brand-navy');
            }
            
            navLinksDesktop.forEach(link => {
                link.classList.remove('text-white');
                link.classList.add('text-brand-navy');
            });
            
        } else {
            // Only revert if mobile menu is closed
            if (mobileMenu && mobileMenu.classList.contains('hidden')) {
                header.classList.remove('bg-white/95', 'backdrop-blur-md', 'shadow-sm', 'py-4', 'bg-brand-navy');
                header.classList.add('py-6');
                
                logo.classList.remove('text-brand-navy');
                logo.classList.add('text-white');
                
                if(mobileBtn) {
                    mobileBtn.classList.remove('text-brand-navy');
                    mobileBtn.classList.add('text-white');
                }
                
                navLinksDesktop.forEach(link => {
                    link.classList.remove('text-brand-navy');
                    link.classList.add('text-white');
                });
            }
        }
    }

    window.addEventListener('scroll', handleScroll);
    // Init on load
    handleScroll();

    // 3. Scroll Reveal Animation (Intersection Observer)
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
    
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-active');
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // 4. FAQ Accordion Logic
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const btn = item.querySelector('.faq-btn');
        const content = item.querySelector('.faq-content');
        const icon = item.querySelector('i');
        
        btn.addEventListener('click', () => {
            const isOpen = content.classList.contains('max-h-0');
            
            // Close all
            faqItems.forEach(otherItem => {
                const otherContent = otherItem.querySelector('.faq-content');
                const otherIcon = otherItem.querySelector('i');
                otherContent.classList.add('max-h-0');
                otherContent.classList.remove('max-h-96');
                otherIcon.classList.remove('rotate-180');
            });
            
            // Open clicked if it was closed
            if (isOpen) {
                content.classList.remove('max-h-0');
                content.classList.add('max-h-96');
                icon.classList.add('rotate-180');
            }
        });
    });

    // 5. CTA Popup Logic
    const popup = document.getElementById('ctaPopup');
    const popupContent = document.getElementById('popupContent');
    const closeBtn = document.getElementById('closePopup');
    let hasShownPopup = false;

    function showPopup() {
        if(popup && popupContent) {
            popup.classList.remove('opacity-0', 'invisible');
            popup.classList.add('opacity-100', 'visible');
            
            popupContent.classList.remove('scale-95');
            popupContent.classList.add('scale-100');
            
            hasShownPopup = true;
        }
    }

    function hidePopup() {
        if(popup && popupContent) {
            popup.classList.add('opacity-0', 'invisible');
            popup.classList.remove('opacity-100', 'visible');
            
            popupContent.classList.add('scale-95');
            popupContent.classList.remove('scale-100');
        }
    }

    // Show popup after 10 seconds
    setTimeout(() => {
        if (!hasShownPopup) {
            showPopup();
        }
    }, 10000);

    // Show popup on exit intent (desktop only)
    document.addEventListener('mouseleave', (e) => {
        if (e.clientY <= 0 && !hasShownPopup) {
            showPopup();
        }
    });

    if (closeBtn) {
        closeBtn.addEventListener('click', hidePopup);
    }

    // Close popup when clicking outside content
    if (popup) {
        popup.addEventListener('click', (e) => {
            if (e.target === popup) {
                hidePopup();
            }
        });
    }
});
