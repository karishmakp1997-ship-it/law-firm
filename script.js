// Practice Areas Data
const practiceAreas = [
    { 
        img: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=400', 
        title: 'Criminal Law', 
        desc: 'Defense in criminal cases, white-collar crimes, DUI, assault & more.',
        icon: 'fas fa-gavel'
    },
    { 
        img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400', 
        title: 'Corporate Law', 
        desc: 'Mergers, acquisitions, contracts, compliance & business disputes.',
        icon: 'fas fa-building'
    },
    { 
        img: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400', 
        title: 'Family Law', 
        desc: 'Divorce, child custody, alimony, adoption & domestic violence.',
        icon: 'fas fa-heart'
    },
    { 
        img: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=400', 
        title: 'Real Estate', 
        desc: 'Property disputes, contracts, leasing, foreclosures & transactions.',
        icon: 'fas fa-home'
    }
];

// Team Members
const teamMembers = [
    { 
        img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300', 
        name: 'Advocate Karishma R.', 
        role: 'Senior Partner', 
        experience: '15+ Years',
        specialty: 'Criminal & Corporate Law'
    },
    { 
        img: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300', 
        name: 'Advocate Rajesh K.', 
        role: 'Managing Partner', 
        experience: '20+ Years',
        specialty: 'Family & Real Estate Law'
    }
];

// Load Practice Areas
function loadPracticeAreas() {
    const grid = document.getElementById('practice-grid');
    grid.innerHTML = practiceAreas.map(area => `
        <div class="col-lg-3 col-md-6">
            <div class="practice-card h-100 overflow-hidden">
                <div class="practice-img position-relative">
                    <img src="${area.img}" class="w-100" alt="${area.title}">
                    <div class="practice-overlay">
                        <i class="${area.icon} fa-3x text-white"></i>
                    </div>
                </div>
                <div class="p-4">
                    <h4 class="fw-bold mb-3">${area.title}</h4>
                    <p class="text-muted mb-0">${area.desc}</p>
                </div>
            </div>
        </div>
    `).join('');
}

// Load Team
function loadTeam() {
    const grid = document.getElementById('team-grid');
    grid.innerHTML = teamMembers.map(member => `
        <div class="col-lg-6">
            <div class="team-card d-flex text-white p-4">
                <div class="team-img me-4 rounded-3 overflow-hidden flex-shrink-0" style="width: 200px;">
                    <img src="${member.img}" class="w-100 h-100" alt="${member.name}">
                </div>
                <div class="flex-grow-1">
                    <h4 class="fw-bold mb-2">${member.name}</h4>
                    <h6 class="text-gold mb-2">${member.role}</h6>
                    <p class="text-white-50 mb-2">${member.specialty} | ${member.experience}</p>
                    <a href="#" class="btn btn-outline-light btn-sm">View Profile</a>
                </div>
            </div>
        </div>
    `).join('');
}

// Contact Form
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    // Simulate form submission
    setTimeout(() => {
        bootstrap.Modal.getInstance(document.getElementById('successModal')).show();
        this.reset();
    }, 1000);
});

// Navbar Scroll Effect
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
});

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    loadPracticeAreas();
    loadTeam();
});
