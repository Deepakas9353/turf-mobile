document.addEventListener('DOMContentLoaded', () => {
    // ---- Hamburger Menu Toggle ----
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.querySelector('.nav-menu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            navMenu.classList.toggle('active');
            const icon = menuToggle.querySelector('i');
            if (icon) {
                icon.classList.toggle('fa-bars');
                icon.classList.toggle('fa-times');
            }
        });
    }

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (navMenu && navMenu.classList.contains('active')) {
            if (!navMenu.contains(e.target) && e.target !== menuToggle && !menuToggle?.contains(e.target)) {
                navMenu.classList.remove('active');
                const icon = menuToggle?.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
        }
    });

    // Close mobile menu when clicking a nav link
    navMenu?.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 992) {
                navMenu.classList.remove('active');
                const icon = menuToggle?.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
        });
    });

    // ---- Active Link Highlight ----
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link').forEach(link => {
        if (link.getAttribute('href') === currentPath) {
            link.classList.add('active');
        }
    });

    // ---- Dropdown toggle on arrow click (Desktop) ----
    document.querySelectorAll('.dropdown-trigger-group').forEach(group => {
        const arrow = group.querySelector('.dropdown-arrow');
        const parent = group.closest('.nav-item-dropdown');

        if (arrow && parent) {
            arrow.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();

                const isShown = parent.classList.contains('show');

                // Close all other dropdowns
                document.querySelectorAll('.nav-item-dropdown').forEach(item => {
                    item.classList.remove('show');
                });

                if (!isShown) {
                    parent.classList.add('show');
                }
            });
        }
    });

    // ---- Profile Dropdown ----
    const profileIcon = document.querySelector('#profileMenu .profile-icon');
    const profileDropdown = document.querySelector('#profileMenu .profile-dropdown');

    if (profileIcon && profileDropdown) {
        profileIcon.addEventListener('click', (e) => {
            e.stopPropagation();
            profileDropdown.classList.toggle('show');
            // Close notif dropdown if open
            document.querySelectorAll('.notif-dropdown').forEach(d => d.classList.remove('show'));
        });
    }

    // ---- Notification Bell Dropdown ----
    const universalBell = document.getElementById('universalBell');
    const notifDropdown = universalBell?.querySelector('.notif-dropdown');

    if (universalBell && notifDropdown) {
        universalBell.addEventListener('click', (e) => {
            e.stopPropagation();
            notifDropdown.classList.toggle('show');
            // Close profile dropdown if open
            if (profileDropdown) profileDropdown.classList.remove('show');
        });

        // Prevent clicks inside dropdown from closing it
        notifDropdown.addEventListener('click', (e) => {
            e.stopPropagation();
        });
    }

    // ---- Close all dropdowns on outside click ----
    window.addEventListener('click', () => {
        document.querySelectorAll('.nav-item-dropdown').forEach(item => {
            item.classList.remove('show');
        });
        if (profileDropdown) profileDropdown.classList.remove('show');
        if (notifDropdown) notifDropdown.classList.remove('show');
    });
});
