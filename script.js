document.addEventListener('DOMContentLoaded', () => {
    const menuOpenBtn = document.getElementById('menu-open-btn');
    const menuCloseBtn = document.getElementById('menu-close-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (menuOpenBtn && menuCloseBtn && mobileMenu) {
        // Function to open the menu
        menuOpenBtn.addEventListener('click', () => {
            mobileMenu.classList.add('show');
            document.body.style.overflow = 'hidden'; // Prevent scrolling when menu is open
        });

        // Function to close the menu
        const closeMenu = () => {
            mobileMenu.classList.remove('show');
            document.body.style.overflow = ''; // Restore scrolling
        };
        
        menuCloseBtn.addEventListener('click', closeMenu);

        // Close menu if clicking outside the content (on the dark overlay)
        mobileMenu.addEventListener('click', (e) => {
            if (e.target === mobileMenu) {
                closeMenu();
            }
        });
    }
});