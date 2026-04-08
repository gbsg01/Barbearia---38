// Doubt Bot Premium Logic
const botBubble = document.getElementById('botBubble');
const botMenu = document.getElementById('botMenu');
const botTooltip = document.getElementById('botTooltip');
const notificationBadge = document.querySelector('.notification-badge');
let hasOpenedBot = false;

// Reveal Tooltip automatically after 2 seconds
setTimeout(() => {
    if (!hasOpenedBot && botTooltip) {
        botTooltip.classList.add('show');
    }
}, 2000);

// Hide Tooltip after 8 seconds
setTimeout(() => {
    if (botTooltip) {
        botTooltip.classList.remove('show');
    }
}, 8000);

if (botBubble && botMenu) {
    botBubble.addEventListener('click', (e) => {
        e.stopPropagation();
        hasOpenedBot = true;
        
        // Hide tooltip and badge
        if (botTooltip) botTooltip.classList.remove('show');
        if (notificationBadge) notificationBadge.style.display = 'none';

        botMenu.classList.toggle('active');
        if (botMenu.classList.contains('active')) {
            botBubble.style.background = '#111'; // Dark theme bubble
            botBubble.innerHTML = '<i data-lucide="x" width="28" height="28"></i>';
        } else {
            botBubble.style.background = '#25D366'; // WhatsApp Green
            botBubble.innerHTML = '<i data-lucide="message-circle" width="28" height="28"></i>';
        }
        lucide.createIcons();
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!botBubble.contains(e.target) && !botMenu.contains(e.target)) {
            botMenu.classList.remove('active');
            botBubble.style.background = '#25D366';
            botBubble.innerHTML = '<i data-lucide="message-circle" width="28" height="28"></i>';
            lucide.createIcons();
        }
    });
}

// Simple reveal animation for price rows
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.price-row').forEach(row => {
    row.style.opacity = '0';
    row.style.transform = 'translateY(20px)';
    row.style.transition = 'all 0.6s ease-out';
    observer.observe(row);
});
