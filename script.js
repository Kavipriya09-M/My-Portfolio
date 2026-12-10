// ===== DOM Elements =====
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const contactForm = document.getElementById('contactForm');

// ===== Initialize AOS (Animate On Scroll) =====
AOS.init({
    duration: 800,
    once: true,
    offset: 100
});

// ===== Mobile Navigation Toggle =====
menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    menuToggle.innerHTML = navLinks.classList.contains('active') 
        ? '<i class="fas fa-times"></i>' 
        : '<i class="fas fa-bars"></i>';
});

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
    });
});

// ===== Smooth Scrolling =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// ===== Download Resume Button =====
// The resume link uses the HTML download attribute in index.html.
// Do not prevent its default action; the browser downloads the local PDF.

// ===== Contact Form Submission =====
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);
        
        // In a real implementation, this would send data to a server
        // For now, we'll show a success message
        alert('Thank you for your message! I will get back to you soon.');
        
        // Reset form
        contactForm.reset();
    });
}

// ===== Sticky Navigation on Scroll =====
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.08)';
    }
});

// ===== Skills Data =====

const skillsData = [
    {
        title: 'Programming Languages',
        icon: 'fas fa-code',
        skills: ['C', 'Python', 'Java', 'JavaScript', 'PHP']
    },
    {
        title: 'Web Development',
        icon: 'fas fa-globe',
        skills: ['HTML', 'CSS', 'React.js', 'Node.js', 'Express.js', 'REST APIs']
    },
    {
        title: 'Databases',
        icon: 'fas fa-database',
        skills: ['MongoDB', 'MySQL']
    },
    {
        title: 'Salesforce',
        icon: 'fas fa-cloud',
        skills: [
            'Salesforce CRM',
            'Objects & Fields',
            'SOQL',
            'Apex',
            'Lightning Web Components (LWC)',
            'Salesforce Flows',
            'Reports & Dashboards'
        ]
    },
    {
        title: 'AI & Machine Learning',
        icon: 'fas fa-brain',
        skills: ['Machine Learning', 'Deep Learning']
    },
    {
        title: 'Data Analytics & Visualization',
        icon: 'fas fa-chart-bar',
        skills: ['Power BI', 'Microsoft Excel', 'Tableau', 'Data Visualization']
    },
    {
        title: 'Libraries & Frameworks',
        icon: 'fas fa-book',
        skills: ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn']
    },
    {
        title: 'Tools & Platforms',
        icon: 'fas fa-tools',
        skills: [
            'Git',
            'GitHub',
            'VS Code',
            'Google Colab',
            'Android Studio',
            'XAMPP'
        ]
    }
];

// ===== Experience Data =====
const experienceData = [
    {
        title: 'Full Stack Development Intern',
        company: 'Tremendous Technologies',
        period: 'December 2025 – January 2026',
        description: [
            'Developed web interfaces using HTML, CSS and JavaScript.',
            'Designed login portals and interactive dashboard layouts.',
            'Worked with Node.js, Express.js and MongoDB.'
        ]
    },
    {
        title: 'Infosys Springboard Internship 7.0',
        company: 'Infosys',
        period: 'August 2026 – October 2026',
        description: [
            'Completed the mandatory assignment on AI-Powered Manufacturing Defect Detection and Automated Quality Inspection.',
            'Gained exposure to AI applications in manufacturing and automated quality inspection.'
        ]
    }
];

// ===== Projects Data =====
const projectsData = [
    {
        title: 'Padmavathy Handlooms – Full-Stack E-Commerce Platform',
        description: 'Developed a full-stack e-commerce platform for authentic Kerala handloom products with JWT authentication, product browsing, search, shopping cart, wishlist, order tracking, Razorpay payment gateway, Cloudinary image uploads, AI-powered recommendations, chatbot assistance, and English–Malayalam language support.',
        technologies: ['React 18', 'Vite', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT', 'Razorpay', 'Cloudinary', 'Chart.js'],
        githubUrl: 'https://github.com/Kavipriya09-M/Padmavathy-Handlooms',
        image: 'assets/project-ecommerce.jpg'
    },
    {
        title: 'CareerBridge – Placement Management and AI-Based Assessment Platform',
        description: 'Placement management platform with student and admin dashboards, online assessments, task management, camera and microphone permissions, face monitoring, tab-switch detection, automatic MCQ evaluation and malpractice event tracking.',
        technologies: ['React.js', 'HTML', 'CSS', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'YOLOv8', 'Computer Vision'],
        githubUrl: 'https://github.com/Kavipriya09-M/CareerBridge',
        image: 'assets/project1.jpg'
    },
    {
        title: 'Smart Food Court – Online Food Ordering and Management System',
        description: 'Developed a full-stack food ordering platform connecting customers with food court vendors. Built a responsive web application for food browsing, online ordering and order management. Developed a separate Android mobile application for accessing food ordering services. Integrated MongoDB database, backend REST APIs and payment functionality. Implemented order processing and management features.',
        technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Android', 'REST APIs', 'Socket.IO'],
        githubUrl: 'https://github.com/Kavipriya09-M/Smart-Food-Court',
        websiteUrl: '#', // Placeholder - would need actual website URL
        androidAppUrl: 'https://github.com/Kavipriya09-M/Smart-Food-Court/releases/download/v1.0/app-debug.apk',
        image: 'assets/project2.jpg',
        hasMobileApp: true
    },
    {
        title: 'Face Attendance AI System',
        description: 'AI-based attendance management using facial recognition with face detection, recognition, and automated attendance recording.',
        technologies: ['Python', 'Machine Learning', 'Computer Vision', 'OpenCV', 'Deep Learning'],
        githubUrl: 'https://github.com/Kavipriya09-M/face-attendance-ai-system',
        image: 'assets/project3.jpg'
    },
    {
        title: 'Helmet Detection – AI-Based Road Safety Monitoring System',
        description: 'Detects helmet and non-helmet cases using YOLO-based object detection with support for image and video processing for road safety monitoring.',
        technologies: ['Python', 'YOLOv8', 'OpenCV', 'Deep Learning', 'Computer Vision'],
        githubUrl: 'https://github.com/Kavipriya09-M/helmet-detection',
        image: 'assets/project4.jpg'
    }
];

// ===== Certifications Data =====
const certificationsData = [
    {
        title: 'Neural Networks for Computer Vision and NLP',
        organization: 'NPTEL',
        detail: 'Elite + Gold · 90%'
    },
    {
        title: 'Python for Data Science',
        organization: 'NPTEL',
        detail: 'Course Certificate'
    },
    {
        title: 'Cyber Security and Privacy',
        organization: 'NPTEL',
        detail: 'Elite'
    },
    {
        title: 'Fundamentals of Cybersecurity (EDU-102)',
        organization: 'Zscaler',
        detail: 'Course Certificate'
    },
    {
        title: 'MATLAB Onramp',
        organization: 'MathWorks',
        detail: 'Course Certificate'
    },
    {
        title: 'Java Programming Course',
        organization: 'Codethendra',
        detail: 'Course Certificate'
    },
    {
        title: 'Samsung Innovation Campus',
        organization: 'Samsung',
        detail: 'Coding & Programming'
    },
    {
        title: 'Java Programming & Problem Solving',
        organization: 'CodeChef',
        detail: 'Learn Java · Practice Java · Java Problem Solving · Time Complexity'
    },
    {
        title: 'EF SET English Certificate',
        organization: 'EF Standard English Test',
        detail: 'C2 Proficiency · 79/100'
    }
];

// ===== Achievements Data =====
const achievementsData = [
    {
        title: 'CodeChef Problem Solving',
        description: 'Solved 1,000+ problems on CodeChef platform.'
    },
    {
        title: 'Paper Presentation Award',
        description: 'Secured 2nd place in Paper Presentation at Kongu Engineering College and received ₹2,500.'
    },
    {
        title: 'Leadership Role',
        description: 'Event Coordinator, IEEE KPRIET Computer Society (2026–2027).'
    }
];

// ===== Render Skills =====
function renderSkills() {
    const skillsContainer = document.querySelector('.skills-container');
    
    if (!skillsContainer) return;
    
    skillsContainer.innerHTML = skillsData.map(category => `
        <div class="skill-category" data-aos="fade-up">
            <h3><i class="${category.icon}"></i> ${category.title}</h3>
            <div class="skill-items">
                ${category.skills.map(skill => `
                    <span class="skill-item">${skill}</span>
                `).join('')}
            </div>
        </div>
    `).join('');
}

// ===== Render Experience =====
function renderExperience() {
    const timelineContainer = document.querySelector('.timeline');
    
    if (!timelineContainer) return;
    
    timelineContainer.innerHTML = experienceData.map((exp, index) => `
        <div class="timeline-item" data-aos="fade-up">
            <div class="timeline-content">
                <span class="timeline-date">${exp.period}</span>
                <h3>${exp.title}</h3>
                <h4>${exp.company}</h4>
                <ul>
                    ${exp.description.map(item => `<li>${item}</li>`).join('')}
                </ul>
            </div>
        </div>
    `).join('');
}

// ===== Render Projects =====
function renderProjects() {
    const projectsGrid = document.querySelector('.projects-grid');
    
    if (!projectsGrid) return;
    
    projectsGrid.innerHTML = projectsData.map(project => `
        <div class="project-card" data-aos="fade-up">
            <div class="project-image">
                <img src="${project.image}" alt="${project.title}" onerror="this.src='https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'">
                ${project.hasMobileApp ? '<div class="mobile-badge"><i class="fab fa-android"></i> Android App Available</div>' : ''}
            </div>
            <div class="project-content">
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <div class="project-tech">
                    ${project.technologies.map(tech => `
                        <span class="tech-tag">${tech}</span>
                    `).join('')}
                </div>
                <div class="project-links">
                    ${project.websiteUrl && project.websiteUrl !== '#' ? `
                    <a href="${project.websiteUrl}" target="_blank" class="project-link website-link">
                        <i class="fas fa-globe"></i> Live Website
                    </a>
                    ` : ''}
                    ${project.androidAppUrl ? `
                    <a href="${project.androidAppUrl}" target="_blank" class="project-link android-link" download>
                        <i class="fab fa-android"></i> Download App
                    </a>
                    ` : ''}
                    <a href="${project.githubUrl}" target="_blank" class="project-link github-link">
                        <i class="fab fa-github"></i> GitHub
                    </a>
                </div>
            </div>
        </div>
    `).join('');
}

// ===== Render Certifications =====
function renderCertifications() {
    const certsContainer = document.querySelector('.certifications-container');
    
    if (!certsContainer) return;
    
    // Render certifications
    certsContainer.innerHTML = certificationsData.map(cert => `
        <div class="cert-card" data-aos="fade-up">
            <h3>${cert.title}</h3>
            <p class="cert-organization">${cert.organization}</p>
            <p class="cert-detail">${cert.detail}</p>
        </div>
    `).join('');
    
    // Add achievements section after certifications
    const achievementsSection = document.createElement('div');
    achievementsSection.className = 'achievements';
    achievementsSection.innerHTML = `
        <h3 class="text-center mt-4" data-aos="fade-up">Achievements & Leadership</h3>
        ${achievementsData.map(achievement => `
            <div class="achievement-item" data-aos="fade-up">
                <h4>${achievement.title}</h4>
                <p>${achievement.description}</p>
            </div>
        `).join('')}
    `;
    
    certsContainer.parentNode.appendChild(achievementsSection);
}

// ===== Typewriter Effect for Hero Section =====
function initTypewriter() {
    const tagline = document.querySelector('.tagline');
    if (!tagline) return;
    
    const text = tagline.textContent;
    tagline.textContent = '';
    
    let i = 0;
    const typeWriter = () => {
        if (i < text.length) {
            tagline.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 50);
        }
    };
    
    // Start typing after a short delay
    setTimeout(typeWriter, 1000);
}

// ===== Initialize All Components =====
document.addEventListener('DOMContentLoaded', () => {
    renderSkills();
    renderExperience();
    renderProjects();
    renderCertifications();
    initTypewriter();
    
    // Add active class to nav link based on current section
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-links a');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollY >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });
        
        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === `#${current}`) {
                item.classList.add('active');
            }
        });
    });
});

// ===== Back to Top Button =====
const backToTopBtn = document.createElement('button');
backToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
backToTopBtn.className = 'back-to-top';
backToTopBtn.setAttribute('aria-label', 'Back to top');
document.body.appendChild(backToTopBtn);

// Style the back to top button
const backToTopStyle = document.createElement('style');
backToTopStyle.textContent = `
    .back-to-top {
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background-color: var(--primary-main);
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        font-size: 1.25rem;
        display: none;
        align-items: center;
        justify-content: center;
        z-index: 999;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        transition: all 0.3s ease;
    }
    
    .back-to-top:hover {
        background-color: var(--primary-dark);
        transform: translateY(-3px);
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3);
    }
    
    .back-to-top.show {
        display: flex;
    }
`;
document.head.appendChild(backToTopStyle);

// Show/hide back to top button
window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        backToTopBtn.classList.add('show');
    } else {
        backToTopBtn.classList.remove('show');
    }
});

// Scroll to top when clicked
backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ===== Current Year in Footer =====
document.addEventListener('DOMContentLoaded', () => {
    const yearSpan = document.querySelector('.footer-bottom p');
    if (yearSpan) {
        const currentYear = new Date().getFullYear();
        yearSpan.innerHTML = yearSpan.innerHTML.replace('2026', currentYear);
    }
});