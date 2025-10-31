document.addEventListener('DOMContentLoaded', () => {

    // --- NEW: Light/Dark Mode Toggle Logic ---
    const themeToggle = document.getElementById('theme-toggle');
    const sunIcon = document.querySelector('.sun-icon');
    const moonIcon = document.querySelector('.moon-icon');

    // Function to set the theme and update icons
    const setTheme = (isDark) => {
        if (isDark) {
            document.documentElement.classList.add('dark');
            if (sunIcon) sunIcon.classList.remove('hidden');
            if (moonIcon) moonIcon.classList.add('hidden');
            localStorage.theme = 'dark';
        } else {
            document.documentElement.classList.remove('dark');
            if (sunIcon) sunIcon.classList.add('hidden');
            if (moonIcon) moonIcon.classList.remove('hidden');
            localStorage.theme = 'light';
        }
    };

    // Check for saved theme in localStorage or system preference
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const currentTheme = localStorage.theme;

    if (currentTheme === 'dark' || (!currentTheme && prefersDark)) {
        setTheme(true);
    } else {
        setTheme(false);
    }

    // Add click listener to the toggle button
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const isDark = document.documentElement.classList.contains('dark');
            setTheme(!isDark);
        });
    }

    // --- End of Theme Logic ---


    // Initialize Lucide icons
    lucide.createIcons();

    // Initialize Animate On Scroll (AOS)
    AOS.init({
        duration: 800, // Animation duration in milliseconds
        once: true,    // Whether animation should happen only once
        offset: 100,   // Offset (in px) from the original trigger point
    });

    // Mobile Menu Logic
    const menuButton = document.getElementById('mobile-menu-button');
    const closeButton = document.getElementById('close-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    // Select all mobile navigation links for the fix
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');
    const transitionDuration = 300; // Matches CSS transition duration

    window.openMenu = function() {
        if (mobileMenu) {
            mobileMenu.classList.remove('-translate-y-full');
        }
    }

    window.closeMenu = function() {
        if (mobileMenu) {
            mobileMenu.classList.add('-translate-y-full');
        }
    }

    if (menuButton) {
        menuButton.addEventListener('click', openMenu);
    }
    if (closeButton) {
        closeButton.addEventListener('click', closeMenu);
    }

    // FIX: Delay navigation to allow mobile menu to close before page reloads
    mobileLinks.forEach(link => {
        link.addEventListener('click', (event) => {
            // Prevent default navigation immediately
            event.preventDefault(); 
            
            // Get the target URL
            const targetUrl = link.getAttribute('href');

            // 1. Start closing the menu animation
            window.closeMenu();

            // 2. Wait for the transition to finish, then navigate
            setTimeout(() => {
                window.location.href = targetUrl;
            }, transitionDuration);
        });
    });

    // Set current year in footer
    const currentYearEl = document.getElementById('current-year');
    if (currentYearEl) {
        currentYearEl.textContent = new Date().getFullYear();
    }
});