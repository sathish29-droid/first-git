document.addEventListener('DOMContentLoaded', () => {
    const menuButton = document.getElementById('menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuIcon = document.getElementById('menu-icon');
    
    // Initialize Lucide icons (replaces data-lucide attributes with SVG)
    // Note: lucide is loaded via CDN in index.html head
    lucide.createIcons();

    menuButton.addEventListener('click', () => {
        const isExpanded = mobileMenu.classList.toggle('hidden');
        
        // Toggle icon between 'menu' and 'x' (close)
        // We use setAttribute and then re-create icons because innerHTML manipulation is verbose.
        if (isExpanded) {
            menuIcon.setAttribute('data-lucide', 'x');
        } else {
            menuIcon.setAttribute('data-lucide', 'menu');
        }
        // Re-render icons after changing attribute
        lucide.createIcons();
    });

    // Close menu when a navigation link is clicked (important for mobile UX)
    document.querySelectorAll('#mobile-menu a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
            menuIcon.setAttribute('data-lucide', 'menu');
            lucide.createIcons();
        });
    });
});
