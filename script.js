// ==================== PAGE NAVIGATION ==================== 
function showPage(pageId) {
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
    });

    // Show selected page
    const selectedPage = document.getElementById(pageId);
    if (selectedPage) {
        selectedPage.classList.add('active');
    }

    // Update nav links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
    });

    // Add active class to clicked link
    event.preventDefault();
    event.target.classList.add('active');

    // Scroll to top
    window.scrollTo(0, 0);
}

// ==================== MODAL FUNCTIONS ==================== 
function openSignupModal() {
    const modal = document.getElementById('signupModal');
    modal.classList.add('show');
}

function closeSignupModal() {
    const modal = document.getElementById('signupModal');
    modal.classList.remove('show');
}

function openLoginModal() {
    const modal = document.getElementById('loginModal');
    modal.classList.add('show');
}

function closeLoginModal() {
    const modal = document.getElementById('loginModal');
    modal.classList.remove('show');
}

function openIdeaModal() {
    const modal = document.getElementById('ideaModal');
    modal.classList.add('show');
}

function closeIdeaModal() {
    const modal = document.getElementById('ideaModal');
    modal.classList.remove('show');
}

// Close modal when clicking outside of it
window.onclick = function(event) {
    const signupModal = document.getElementById('signupModal');
    const loginModal = document.getElementById('loginModal');
    const ideaModal = document.getElementById('ideaModal');

    if (event.target === signupModal) {
        signupModal.classList.remove('show');
    }
    if (event.target === loginModal) {
        loginModal.classList.remove('show');
    }
    if (event.target === ideaModal) {
        ideaModal.classList.remove('show');
    }
};

// ==================== FORM HANDLERS ==================== 
function handleSignup(event) {
    event.preventDefault();
    
    const name = document.getElementById('signup-name').value;
    const email = document.getElementById('signup-email').value;
    const type = document.getElementById('signup-type').value;
    
    // Simple validation
    if (!name || !email || !type) {
        alert('Please fill in all fields');
        return;
    }
    
    // Success message
    alert(`Welcome, ${name}! Your account as a ${type} has been created. Check your email at ${email} for verification.`);
    
    // Reset form
    document.querySelector('#signupModal form').reset();
    closeSignupModal();
}

function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    
    if (!email || !password) {
        alert('Please fill in all fields');
        return;
    }
    
    alert(`Welcome back! You've successfully logged in with ${email}`);
    
    document.querySelector('#loginModal form').reset();
    closeLoginModal();
}

function handleIdeaSubmit(event) {
    event.preventDefault();
    
    const title = document.getElementById('idea-title').value;
    const category = document.getElementById('idea-category').value;
    const description = document.getElementById('idea-description').value;
    
    if (!title || !category || !description) {
        alert('Please fill in all required fields');
        return;
    }
    
    alert(`Great idea, ${title}! Your submission in the ${category} category has been received. Our team will review it shortly.`);
    
    document.querySelector('#ideaModal form').reset();
    closeIdeaModal();
}

function handleFormSubmit(event) {
    event.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    
    if (!name || !email || !subject) {
        alert('Please fill in all required fields');
        return;
    }
    
    alert(`Thank you, ${name}! We've received your message. We'll get back to you at ${email} soon.`);
    
    document.querySelector('.contact-form').reset();
}

// ==================== SMOOTH SCROLLING ==================== 
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && !href.includes('onclick')) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        }
    });
});

// ==================== ACTIVE NAV LINK ON SCROLL ==================== 
window.addEventListener('scroll', function() {
    // Update active nav based on scroll position
    const sections = document.querySelectorAll('.page');
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
    });
    
    if (current) {
        const activeLink = document.querySelector(`.nav-link[href*="${current}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }
    }
});

// ==================== INITIALIZE PAGE ==================== 
document.addEventListener('DOMContentLoaded', function() {
    // Set home as default active page
    showPage('home');
    
    // Add smooth transitions
    console.log('FounderHub website loaded successfully!');
});

// ==================== ADD ANIMATION ON SCROLL ==================== 
function observeElements() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeIn 0.6s ease forwards';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all cards
    document.querySelectorAll('.feature-card, .project-card, .idea-card, .news-card').forEach(card => {
        observer.observe(card);
    });
}

// Initialize animations after DOM is loaded
window.addEventListener('load', observeElements);

// ==================== INTERACTIVE FEATURES ==================== 

// Like button functionality
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('btn-icon')) {
        e.target.style.transform = 'scale(1.2)';
        setTimeout(() => {
            e.target.style.transform = 'scale(1)';
        }, 200);
        
        // Get current count
        const countSpan = e.target.querySelector('span');
        if (countSpan) {
            const currentCount = parseInt(countSpan.textContent);
            countSpan.textContent = currentCount + 1;
        }
    }
});

// ==================== HELPER FUNCTIONS ==================== 

// Debounce function for scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Format date helper
function formatDate(date) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(date).toLocaleDateString(undefined, options);
}

// ==================== SEARCH FUNCTIONALITY (FUTURE) ==================== 
function searchProjects(query) {
    const cards = document.querySelectorAll('.project-card');
    cards.forEach(card => {
        const text = card.textContent.toLowerCase();
        if (text.includes(query.toLowerCase())) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// ==================== TOGGLE FEATURES ==================== 

// Add keyboard shortcuts
document.addEventListener('keydown', function(event) {
    // Close modals with Escape key
    if (event.key === 'Escape') {
        closeSignupModal();
        closeLoginModal();
        closeIdeaModal();
    }
    
    // Quick navigation with keyboard (future feature)
    if (event.ctrlKey || event.metaKey) {
        if (event.key === 'h') {
            event.preventDefault();
            showPage('home');
        }
        if (event.key === 'p') {
            event.preventDefault();
            showPage('projects');
        }
        if (event.key === 'i') {
            event.preventDefault();
            showPage('ideas');
        }
        if (event.key === 'n') {
            event.preventDefault();
            showPage('news');
        }
    }
});

// ==================== LOCAL STORAGE FEATURES ==================== 

// Save user preferences
function saveUserPreference(key, value) {
    localStorage.setItem('founderhub_' + key, JSON.stringify(value));
}

function getUserPreference(key) {
    const item = localStorage.getItem('founderhub_' + key);
    return item ? JSON.parse(item) : null;
}

// Remember user's last visited page
window.addEventListener('beforeunload', function() {
    const activePage = document.querySelector('.page.active');
    if (activePage) {
        saveUserPreference('lastPage', activePage.id);
    }
});

// Load last visited page on reload
window.addEventListener('load', function() {
    const lastPage = getUserPreference('lastPage');
    if (lastPage && document.getElementById(lastPage)) {
        setTimeout(() => {
            showPage(lastPage);
        }, 100);
    }
});

// ==================== DARK MODE TOGGLE (FUTURE) ==================== 
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    const isDarkMode = document.body.classList.contains('dark-mode');
    saveUserPreference('darkMode', isDarkMode);
}

// Load dark mode preference
function loadDarkModePreference() {
    const isDarkMode = getUserPreference('darkMode');
    if (isDarkMode) {
        document.body.classList.add('dark-mode');
    }
}

// ==================== LOADING STATE ==================== 
function showLoading(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.innerHTML = '<div class="loading">Loading...</div>';
    }
}

function hideLoading(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.innerHTML = '';
    }
}

// ==================== ERROR HANDLING ==================== 
function handleError(error) {
    console.error('An error occurred:', error);
    alert('Something went wrong. Please try again.');
}

// ==================== ANALYTICS (BASIC) ==================== 
function trackPageView(pageName) {
    console.log(`User viewed: ${pageName}`);
    // In a real application, you would send this to an analytics service
}

// Track page views
window.addEventListener('load', function() {
    const activePage = document.querySelector('.page.active');
    if (activePage) {
        trackPageView(activePage.id);
    }
});

console.log('%cFounderHub v1.0', 'color: #6366f1; font-size: 16px; font-weight: bold;');
console.log('%cBuilding the future together!', 'color: #8b5cf6; font-size: 12px;');
