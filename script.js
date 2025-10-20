// ===================================
// DOWNLOAD CV FUNCTIONALITY (PDF)
// ===================================
document.addEventListener('DOMContentLoaded', () => {
    const downloadBtn = document.getElementById('downloadCV');
    
    if (downloadBtn) {
        downloadBtn.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Initialize jsPDF
            const { jsPDF } = window.jspdf;
            const doc = new jsPDF();
            
            // Set colors
            const primaryColor = [0, 212, 255]; // Cyan
            const darkColor = [26, 26, 26];
            const textColor = [255, 255, 255];
            
            // Add header with background
            doc.setFillColor(primaryColor[0], primaryColor[1], primaryColor[2]);
            doc.rect(0, 0, 210, 40, 'F');
            
            // Add name
            doc.setTextColor(darkColor[0], darkColor[1], darkColor[2]);
            doc.setFontSize(24);
            doc.setFont(undefined, 'bold');
            doc.text('TOMAS B. PEREZ JR', 105, 20, { align: 'center' });
            
            // Add title
            doc.setFontSize(14);
            doc.setFont(undefined, 'normal');
            doc.text('Front-End Web Developer', 105, 30, { align: 'center' });
            
            // Reset text color for body
            doc.setTextColor(50, 50, 50);
            
            // Contact Information
            let yPos = 50;
            doc.setFontSize(16);
            doc.setFont(undefined, 'bold');
            doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
            doc.text('CONTACT INFORMATION', 20, yPos);
            
            yPos += 8;
            doc.setFontSize(11);
            doc.setFont(undefined, 'normal');
            doc.setTextColor(50, 50, 50);
            doc.text('Email: pereztomasjr22@gmail.com', 20, yPos);
            yPos += 6;
            doc.text('Location: Hagonoy, Davao del Sur, Philippines', 20, yPos);
            yPos += 6;
            doc.text('Role: Web Developer / Designer', 20, yPos);
            
            // Education
            yPos += 15;
            doc.setFontSize(16);
            doc.setFont(undefined, 'bold');
            doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
            doc.text('EDUCATION', 20, yPos);
            
            yPos += 8;
            doc.setFontSize(12);
            doc.setFont(undefined, 'bold');
            doc.setTextColor(50, 50, 50);
            doc.text('Diploma in Information Technology', 20, yPos);
            yPos += 6;
            doc.setFontSize(11);
            doc.setFont(undefined, 'normal');
            doc.text('Davao del Sur State College', 20, yPos);
            yPos += 5;
            doc.setTextColor(100, 100, 100);
            doc.text('2024 - 2025', 20, yPos);
            
            yPos += 8;
            doc.setFontSize(12);
            doc.setFont(undefined, 'bold');
            doc.setTextColor(50, 50, 50);
            doc.text('Secondary Education', 20, yPos);
            yPos += 6;
            doc.setFontSize(11);
            doc.setFont(undefined, 'normal');
            doc.text('Holy Cross of Hagonoy Inc.', 20, yPos);
            yPos += 5;
            doc.setTextColor(100, 100, 100);
            doc.text('2020 - 2021', 20, yPos);
            
            yPos += 8;
            doc.setFontSize(12);
            doc.setFont(undefined, 'bold');
            doc.setTextColor(50, 50, 50);
            doc.text('Primary Education', 20, yPos);
            yPos += 6;
            doc.setFontSize(11);
            doc.setFont(undefined, 'normal');
            doc.text('Hagonoy Central Elementary School', 20, yPos);
            yPos += 5;
            doc.setTextColor(100, 100, 100);
            doc.text('2013 - 2014', 20, yPos);
            
            // Work Experience
            yPos += 15;
            doc.setFontSize(16);
            doc.setFont(undefined, 'bold');
            doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
            doc.text('WORK EXPERIENCE', 20, yPos);
            
            yPos += 8;
            doc.setFontSize(12);
            doc.setFont(undefined, 'bold');
            doc.setTextColor(50, 50, 50);
            doc.text('Front-End Web Developer', 20, yPos);
            yPos += 6;
            doc.setFontSize(11);
            doc.setFont(undefined, 'normal');
            doc.text('Freelance', 20, yPos);
            yPos += 5;
            doc.setTextColor(100, 100, 100);
            doc.text('2024 - Present', 20, yPos);
            yPos += 6;
            doc.setTextColor(50, 50, 50);
            const exp1 = "Developing responsive web applications using modern technologies.";
            doc.text(exp1, 20, yPos);
            
            yPos += 8;
            doc.setFontSize(12);
            doc.setFont(undefined, 'bold');
            doc.text('Web Development Intern', 20, yPos);
            yPos += 6;
            doc.setFontSize(11);
            doc.setFont(undefined, 'normal');
            doc.text('Various Projects', 20, yPos);
            yPos += 5;
            doc.setTextColor(100, 100, 100);
            doc.text('2023 - 2024', 20, yPos);
            
            // Add new page for remaining content
            doc.addPage();
            yPos = 20;
            
            // Technical Skills on new page
            doc.setFontSize(16);
            doc.setFont(undefined, 'bold');
            doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
            doc.text('TECHNICAL SKILLS', 20, yPos);
            
            yPos += 8;
            doc.setFontSize(11);
            doc.setFont(undefined, 'normal');
            doc.setTextColor(50, 50, 50);
            const skills = [
                'HTML5 (95%)', 'CSS3 (90%)', 'JavaScript (85%)',
                'Bootstrap (98%)', 'Laravel (75%)', 'PHP (80%)',
                'MySQL (92%)', 'Git (78%)', 'Responsive Design (92%)'
            ];
            
            skills.forEach(skill => {
                doc.text('• ' + skill, 20, yPos);
                yPos += 6;
            });
            
            // About Me
            yPos += 10;
            doc.setFontSize(16);
            doc.setFont(undefined, 'bold');
            doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
            doc.text('ABOUT ME', 20, yPos);
            
            yPos += 8;
            doc.setFontSize(11);
            doc.setFont(undefined, 'normal');
            doc.setTextColor(50, 50, 50);
            const aboutText = "I'm a passionate front-end developer who enjoys crafting clean, responsive, and interactive websites. My goal is to create digital experiences that are both visually appealing and user-friendly. With expertise in modern web technologies, I focus on building interfaces that not only look great but also provide seamless user experiences across all devices.";
            const splitText = doc.splitTextToSize(aboutText, 170);
            doc.text(splitText, 20, yPos);
            
            // Add footer
            doc.setFontSize(8);
            doc.setTextColor(100, 100, 100);
            doc.text('Generated from tomasperez.dev', 105, 285, { align: 'center' });
            
            // Save the PDF
            doc.save('Tomas_Perez_CV.pdf');
            
            // Show success message
            const originalText = downloadBtn.innerHTML;
            downloadBtn.innerHTML = '<i class="fas fa-check"></i> Downloaded!';
            downloadBtn.style.pointerEvents = 'none';
            
            setTimeout(() => {
                downloadBtn.innerHTML = originalText;
                downloadBtn.style.pointerEvents = 'auto';
            }, 2000);
        });
    }
});

// ===================================
// TYPING ANIMATION
// ===================================
const typingText = document.querySelector('.typing-text');
const phrases = ['Front-End Developer', 'UI/UX Enthusiast', 'Web Designer'];
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    if (!typingText) return; // Safety check
    
    const currentPhrase = phrases[phraseIndex];
    
    if (isDeleting) {
        typingText.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingText.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
    }
    
    if (!isDeleting && charIndex === currentPhrase.length) {
        setTimeout(() => isDeleting = true, 2000);
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
    }
    
    const typingSpeed = isDeleting ? 50 : 100;
    setTimeout(typeEffect, typingSpeed);
}

// Start typing animation
document.addEventListener('DOMContentLoaded', () => {
    if (typingText) {
        setTimeout(typeEffect, 500);
    }
});

// ===================================
// SCROLL PROGRESS BAR
// ===================================
window.addEventListener('scroll', () => {
    const scrollProgress = document.getElementById('scroll-progress');
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (window.scrollY / scrollHeight) * 100;
    scrollProgress.style.width = scrolled + '%';
});

// ===================================
// NAVBAR SCROLL EFFECT
// ===================================
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ===================================
// MOBILE MENU TOGGLE
// ===================================
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const navLinkItems = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Close menu when clicking on a nav link
navLinkItems.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// ===================================
// ACTIVE NAVIGATION HIGHLIGHT
// ===================================
const sections = document.querySelectorAll('section');

function setActiveNav() {
    let currentSection = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.scrollY >= sectionTop - 200) {
            currentSection = section.getAttribute('id');
        }
    });
    
    navLinkItems.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
}

window.addEventListener('scroll', setActiveNav);

// ===================================
// SMOOTH SCROLL
// ===================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===================================
// ===================================
// BACK TO TOP BUTTON
// ===================================
const backToTop = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        backToTop.classList.add('show');
    } else {
        backToTop.classList.remove('show');
    }
});

backToTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ===================================
// SCROLL ANIMATIONS
// ===================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Add fade-in class to elements
const fadeElements = document.querySelectorAll('.section-header, .about-content, .info-card, .skill-widget, .soft-skill-card, .project-card, .contact-content');
fadeElements.forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
});

// ===================================
// SKILL WIDGETS CIRCULAR ANIMATION
// ===================================
const skillWidgets = document.querySelectorAll('.skill-widget');

// Add SVG gradient definition dynamically
const svgDefs = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
svgDefs.style.width = '0';
svgDefs.style.height = '0';
svgDefs.style.position = 'absolute';
svgDefs.innerHTML = `
    <defs>
        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#00d4ff;stop-opacity:1" />
            <stop offset="100%" style="stop-color:#00ffff;stop-opacity:1" />
        </linearGradient>
    </defs>
`;
document.body.appendChild(svgDefs);

const skillWidgetObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const widget = entry.target;
            const targetSkill = parseInt(widget.getAttribute('data-skill'));
            const circle = widget.querySelector('.circle-progress');
            const percentText = widget.querySelector('.skill-percent');
            
            // Calculate stroke-dashoffset for circular progress
            const radius = 54;
            const circumference = 2 * Math.PI * radius; // 339.292
            const offset = circumference - (targetSkill / 100) * circumference;
            
            // Animate the circle
            setTimeout(() => {
                circle.style.strokeDashoffset = offset;
            }, 100);
            
            // Animate the percentage number
            animateSkillNumber(percentText, 0, targetSkill, 2000);
            
            skillWidgetObserver.unobserve(widget);
        }
    });
}, { threshold: 0.5 });

skillWidgets.forEach(widget => {
    skillWidgetObserver.observe(widget);
});

function animateSkillNumber(element, start, end, duration) {
    let startTime = null;
    
    function animate(currentTime) {
        if (!startTime) startTime = currentTime;
        const progress = Math.min((currentTime - startTime) / duration, 1);
        const value = Math.floor(progress * (end - start) + start);
        element.textContent = value + '%';
        
        if (progress < 1) {
            requestAnimationFrame(animate);
        }
    }
    
    requestAnimationFrame(animate);
}

// Add interactive tooltip on hover
skillWidgets.forEach(widget => {
    widget.addEventListener('mouseenter', () => {
        const skill = widget.getAttribute('data-skill');
        const label = widget.querySelector('.skill-label').textContent;
        
        // Add glow effect
        const circle = widget.querySelector('.circle-progress');
        circle.style.filter = 'drop-shadow(0 0 10px var(--primary-color))';
    });
    
    widget.addEventListener('mouseleave', () => {
        const circle = widget.querySelector('.circle-progress');
        circle.style.filter = 'none';
    });
});

// ===================================
// CONTACT FORM SUBMISSION
// ===================================
const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const name = formData.get('name');
    const email = formData.get('email');
    const subject = formData.get('subject');
    const message = formData.get('message');
    
    const submitButton = contactForm.querySelector('button');
    const originalText = submitButton.innerHTML;
    
    // Disable button and show loading state
    submitButton.innerHTML = '<span>Sending...</span> <i class="fas fa-spinner fa-spin"></i>';
    submitButton.disabled = true;
    
    // Prepare template parameters for EmailJS
    const templateParams = {
        from_name: name,
        from_email: email,
        subject: subject,
        message: message,
        to_email: 'tomasperez@gmail.com'
    };
    
    // Send email using EmailJS
    // Replace 'YOUR_SERVICE_ID' and 'YOUR_TEMPLATE_ID' with your actual EmailJS IDs
    emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', templateParams)
        .then(function(response) {
            console.log('SUCCESS!', response.status, response.text);
            
            // Show success message
            submitButton.innerHTML = '<span>Message Sent!</span> <i class="fas fa-check"></i>';
            submitButton.style.background = 'linear-gradient(135deg, #00ff00, #00cc00)';
            
            // Show success notification
            showNotification('Success! Your message has been sent to tomasperez@gmail.com', 'success');
            
            // Reset form
            contactForm.reset();
            
            // Reset button after 3 seconds
            setTimeout(() => {
                submitButton.innerHTML = originalText;
                submitButton.style.background = '';
                submitButton.disabled = false;
            }, 3000);
            
        }, function(error) {
            console.log('FAILED...', error);
            
            // Show error message
            submitButton.innerHTML = '<span>Failed to Send</span> <i class="fas fa-times"></i>';
            submitButton.style.background = 'linear-gradient(135deg, #ff4d4d, #cc0000)';
            
            // Show error notification
            showNotification('Oops! Failed to send message. Please try again or email directly to tomasperez@gmail.com', 'error');
            
            // Reset button after 3 seconds
            setTimeout(() => {
                submitButton.innerHTML = originalText;
                submitButton.style.background = '';
                submitButton.disabled = false;
            }, 3000);
        });
});

// Notification function
function showNotification(message, type) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        <span>${message}</span>
        <button class="notification-close" onclick="this.parentElement.remove()">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}

// ===================================
// CURSOR TRAIL EFFECT (Optional Enhancement - Desktop Only)
// ===================================
// DISABLED: Cursor trail effect removed
/*
let cursorTrail = [];
const maxTrailLength = 10;

// Only enable cursor trail on non-touch devices
if (!('ontouchstart' in window)) {
    document.addEventListener('mousemove', (e) => {
        // Create trail dot
        const dot = document.createElement('div');
        dot.className = 'cursor-dot';
        dot.style.left = e.pageX + 'px';
        dot.style.top = e.pageY + 'px';
        
        document.body.appendChild(dot);
        cursorTrail.push(dot);
        
        // Remove old dots
        if (cursorTrail.length > maxTrailLength) {
            const oldDot = cursorTrail.shift();
            oldDot.remove();
        }
        
        // Animate fade out
        setTimeout(() => {
            dot.style.opacity = '0';
            setTimeout(() => dot.remove(), 300);
        }, 100);
    });

    // Add cursor dot styles dynamically
    const style = document.createElement('style');
    style.textContent = `
        .cursor-dot {
            position: absolute;
            width: 8px;
            height: 8px;
            background: var(--primary-color);
            border-radius: 50%;
            pointer-events: none;
            opacity: 0.6;
            transition: opacity 0.3s ease;
            z-index: 9998;
        }
    `;
    document.head.appendChild(style);
}
*/

// ===================================
// PROJECT CARD TILT EFFECT (Desktop Only)
// ===================================
const projectCards = document.querySelectorAll('.project-card');

// Only enable tilt effect on non-touch devices
if (!('ontouchstart' in window)) {
    projectCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });
} else {
    // Mobile touch interactions for project cards
    projectCards.forEach(card => {
        let touchStartTime;
        const imageOverlay = card.querySelector('.image-overlay');
        
        card.addEventListener('touchstart', (e) => {
            touchStartTime = Date.now();
        });
        
        card.addEventListener('touchend', (e) => {
            const touchDuration = Date.now() - touchStartTime;
            
            // If it's a tap (not a scroll), toggle overlay
            if (touchDuration < 200 && imageOverlay) {
                e.preventDefault();
                imageOverlay.style.opacity = imageOverlay.style.opacity === '1' ? '0' : '1';
                
                // Auto-hide after 3 seconds
                setTimeout(() => {
                    imageOverlay.style.opacity = '0';
                }, 3000);
            }
        });
    });
}

// ===================================
// PARALLAX EFFECT FOR GEOMETRIC SHAPES
// ===================================
window.addEventListener('scroll', () => {
    const shapes = document.querySelectorAll('.shape');
    const scrolled = window.scrollY;
    
    shapes.forEach((shape, index) => {
        const speed = (index + 1) * 0.2;
        shape.style.transform = `translateY(${scrolled * speed}px) rotate(${scrolled * 0.1}deg)`;
    });
});

// ===================================
// CONSOLE MESSAGE
// ===================================
console.log('%c👋 Welcome to my portfolio!', 'color: #00d4ff; font-size: 20px; font-weight: bold;');
console.log('%cInterested in the code? Check it out on GitHub!', 'color: #00ffff; font-size: 14px;');
console.log('%c© 2025 Tomas B. Perez Jr', 'color: #b0b0b0; font-size: 12px;');

// ===================================
// PERFORMANCE OPTIMIZATION
// ===================================
// Lazy load images when implemented
if ('loading' in HTMLImageElement.prototype) {
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
        img.src = img.dataset.src;
    });
} else {
    // Fallback for browsers that don't support lazy loading
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
    document.body.appendChild(script);
}

// ===================================
// INITIALIZE
// ===================================
document.addEventListener('DOMContentLoaded', () => {
    console.log('Portfolio loaded successfully! ✨');
    
    // Add entrance animation to home section
    const homeText = document.querySelector('.home-text');
    const homeImage = document.querySelector('.home-image');
    
    setTimeout(() => {
        homeText.classList.add('fade-in', 'visible');
        homeImage.classList.add('fade-in', 'visible');
    }, 200);
});

// ===================================
// DEMO MODAL FUNCTIONALITY (DISABLED - Using separate pages instead)
// ===================================
// const demoButtons = document.querySelectorAll('.demo-btn');
// const demoModals = document.querySelectorAll('.demo-modal');
// const closeButtons = document.querySelectorAll('.demo-close');

// // Open demo modal
// demoButtons.forEach(btn => {
//     btn.addEventListener('click', (e) => {
//         e.preventDefault();
//         const demoType = btn.getAttribute('data-demo');
//         const modal = document.getElementById(`${demoType}-modal`);
//         if (modal) {
//             modal.classList.add('active');
//             document.body.style.overflow = 'hidden';
            
//             // Initialize specific demo
//             if (demoType === 'calculator') {
//                 initCalculator();
//             } else if (demoType === 'todo') {
//                 initTodoList();
//             } else if (demoType === 'game') {
//                 initMemoryGame();
//             }
//         }
//     });
// });

// // Close demo modal
// closeButtons.forEach(btn => {
//     btn.addEventListener('click', () => {
//         demoModals.forEach(modal => {
//             modal.classList.remove('active');
//         });
//         document.body.style.overflow = 'auto';
//     });
// });

// // Close modal on outside click
// demoModals.forEach(modal => {
//     modal.addEventListener('click', (e) => {
//         if (e.target === modal) {
//             modal.classList.remove('active');
//             document.body.style.overflow = 'auto';
//         }
//     });
// });

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        demoModals.forEach(modal => {
            modal.classList.remove('active');
        });
        document.body.style.overflow = 'auto';
    }
});

// ===================================
// CALCULATOR FUNCTIONALITY
// ===================================
let calcCurrentValue = '0';
let calcPreviousValue = '';
let calcOperation = null;

function initCalculator() {
    calcCurrentValue = '0';
    calcPreviousValue = '';
    calcOperation = null;
    updateCalcDisplay();
}

function updateCalcDisplay() {
    const currentDisplay = document.querySelector('.calc-current');
    const previousDisplay = document.querySelector('.calc-previous');
    
    currentDisplay.textContent = calcCurrentValue;
    previousDisplay.textContent = calcPreviousValue + (calcOperation ? ' ' + calcOperation : '');
}

// Number buttons
document.querySelectorAll('.calc-number').forEach(btn => {
    btn.addEventListener('click', () => {
        const number = btn.textContent;
        if (calcCurrentValue === '0' && number !== '.') {
            calcCurrentValue = number;
        } else if (!(number === '.' && calcCurrentValue.includes('.'))) {
            calcCurrentValue += number;
        }
        updateCalcDisplay();
    });
});

// Operator buttons
document.querySelectorAll('.calc-operator').forEach(btn => {
    btn.addEventListener('click', () => {
        if (calcCurrentValue === '') return;
        if (calcPreviousValue !== '') {
            calculate();
        }
        calcOperation = btn.textContent;
        calcPreviousValue = calcCurrentValue;
        calcCurrentValue = '';
        updateCalcDisplay();
    });
});

// Equals button
document.querySelector('.calc-equals').addEventListener('click', () => {
    calculate();
    updateCalcDisplay();
});

// Clear button
document.querySelector('.calc-clear').addEventListener('click', () => {
    calcCurrentValue = '0';
    calcPreviousValue = '';
    calcOperation = null;
    updateCalcDisplay();
});

// Delete button
document.querySelector('.calc-delete').addEventListener('click', () => {
    calcCurrentValue = calcCurrentValue.slice(0, -1) || '0';
    updateCalcDisplay();
});

function calculate() {
    let result;
    const prev = parseFloat(calcPreviousValue);
    const current = parseFloat(calcCurrentValue);
    
    if (isNaN(prev) || isNaN(current)) return;
    
    switch (calcOperation) {
        case '+':
            result = prev + current;
            break;
        case '-':
            result = prev - current;
            break;
        case '×':
            result = prev * current;
            break;
        case '÷':
            result = prev / current;
            break;
        default:
            return;
    }
    
    calcCurrentValue = result.toString();
    calcOperation = null;
    calcPreviousValue = '';
}

// ===================================
// TO-DO LIST FUNCTIONALITY
// ===================================
let todos = [];
let currentFilter = 'all';

function initTodoList() {
    // Load todos from localStorage
    const savedTodos = localStorage.getItem('portfolio-todos');
    todos = savedTodos ? JSON.parse(savedTodos) : [];
    renderTodos();
}

function saveTodos() {
    localStorage.setItem('portfolio-todos', JSON.stringify(todos));
}

function renderTodos() {
    const todoList = document.getElementById('todo-list');
    todoList.innerHTML = '';
    
    const filteredTodos = todos.filter(todo => {
        if (currentFilter === 'all') return true;
        if (currentFilter === 'active') return !todo.completed;
        if (currentFilter === 'completed') return todo.completed;
    });
    
    filteredTodos.forEach((todo, index) => {
        const li = document.createElement('li');
        li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
        li.innerHTML = `
            <div class="todo-checkbox" onclick="toggleTodo(${todos.indexOf(todo)})">
                <i class="fas fa-check"></i>
            </div>
            <span class="todo-text">${todo.text}</span>
            <button class="todo-delete" onclick="deleteTodo(${todos.indexOf(todo)})">
                <i class="fas fa-trash"></i>
            </button>
        `;
        todoList.appendChild(li);
    });
    
    updateTodoStats();
}

function addTodo() {
    const input = document.getElementById('todo-input');
    const text = input.value.trim();
    
    if (text) {
        todos.push({
            id: Date.now(),
            text: text,
            completed: false
        });
        input.value = '';
        saveTodos();
        renderTodos();
    }
}

function toggleTodo(index) {
    todos[index].completed = !todos[index].completed;
    saveTodos();
    renderTodos();
}

function deleteTodo(index) {
    todos.splice(index, 1);
    saveTodos();
    renderTodos();
}

function updateTodoStats() {
    const activeCount = todos.filter(t => !t.completed).length;
    document.getElementById('todo-count').textContent = `${activeCount} task${activeCount !== 1 ? 's' : ''} remaining`;
}

// Todo event listeners
document.getElementById('add-todo-btn').addEventListener('click', addTodo);

document.getElementById('todo-input').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTodo();
    }
});

document.querySelectorAll('.todo-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.todo-filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.getAttribute('data-filter');
        renderTodos();
    });
});

document.getElementById('clear-completed').addEventListener('click', () => {
    todos = todos.filter(t => !t.completed);
    saveTodos();
    renderTodos();
});

// Make functions global for inline onclick
window.toggleTodo = toggleTodo;
window.deleteTodo = deleteTodo;

// ===================================
// MEMORY GAME FUNCTIONALITY
// ===================================
let gameCards = [];
let flippedCards = [];
let matchedPairs = 0;
let moves = 0;
let gameTime = 0;
let gameTimer = null;
let score = 0;

const emojis = ['🎮', '🎯', '🎨', '🎭', '🎪', '🎸', '🎹', '🎺'];

function initMemoryGame() {
    gameCards = [...emojis, ...emojis].sort(() => Math.random() - 0.5);
    flippedCards = [];
    matchedPairs = 0;
    moves = 0;
    gameTime = 0;
    score = 0;
    
    clearInterval(gameTimer);
    gameTimer = setInterval(updateGameTime, 1000);
    
    createGameBoard();
    updateGameStats();
}

function createGameBoard() {
    const gameBoard = document.getElementById('game-board');
    gameBoard.innerHTML = '';
    
    gameCards.forEach((emoji, index) => {
        const card = document.createElement('div');
        card.className = 'game-card';
        card.dataset.index = index;
        card.innerHTML = `
            <div class="card-face card-front">
                <i class="fas fa-question"></i>
            </div>
            <div class="card-face card-back">
                ${emoji}
            </div>
        `;
        card.addEventListener('click', () => flipCard(card, index));
        gameBoard.appendChild(card);
    });
}

function flipCard(card, index) {
    if (flippedCards.length >= 2 || card.classList.contains('flipped') || card.classList.contains('matched')) {
        return;
    }
    
    card.classList.add('flipped');
    flippedCards.push({ card, index, emoji: gameCards[index] });
    
    if (flippedCards.length === 2) {
        moves++;
        updateGameStats();
        checkMatch();
    }
}

function checkMatch() {
    const [first, second] = flippedCards;
    
    if (first.emoji === second.emoji) {
        setTimeout(() => {
            first.card.classList.add('matched');
            second.card.classList.add('matched');
            matchedPairs++;
            score += 100;
            updateGameStats();
            flippedCards = [];
            
            if (matchedPairs === emojis.length) {
                setTimeout(() => {
                    clearInterval(gameTimer);
                    alert(`🎉 Congratulations! You won!\n\nMoves: ${moves}\nTime: ${formatTime(gameTime)}\nScore: ${score}`);
                }, 500);
            }
        }, 500);
    } else {
        setTimeout(() => {
            first.card.classList.remove('flipped');
            second.card.classList.remove('flipped');
            flippedCards = [];
        }, 1000);
    }
}

function updateGameTime() {
    gameTime++;
    document.getElementById('time-count').textContent = formatTime(gameTime);
}

function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

function updateGameStats() {
    document.getElementById('moves-count').textContent = moves;
    document.getElementById('score-count').textContent = score;
}

// ===================================
// MOBILE DEVICE OPTIMIZATIONS
// ===================================

// Prevent body scroll when mobile menu is open
hamburger.addEventListener('click', () => {
    if (navLinks.classList.contains('active')) {
        document.body.style.overflow = '';
    } else {
        document.body.style.overflow = 'hidden';
    }
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (navLinks.classList.contains('active') && 
        !e.target.closest('.nav-links') && 
        !e.target.closest('.hamburger')) {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// Restore body scroll on nav link click
navLinkItems.forEach(link => {
    link.addEventListener('click', () => {
        document.body.style.overflow = '';
    });
});

// Handle orientation change
window.addEventListener('orientationchange', () => {
    // Close mobile menu on orientation change
    hamburger.classList.remove('active');
    navLinks.classList.remove('active');
    document.body.style.overflow = '';
    
    // Recalculate heights
    setTimeout(() => {
        window.scrollTo(0, window.scrollY);
    }, 100);
});

// Improve touch scrolling on iOS
if (/iPad|iPhone|iPod/.test(navigator.userAgent)) {
    document.body.style.webkitOverflowScrolling = 'touch';
}

// Prevent zoom on double tap for better UX
let lastTouchEnd = 0;
document.addEventListener('touchend', (e) => {
    const now = Date.now();
    if (now - lastTouchEnd <= 300) {
        e.preventDefault();
    }
    lastTouchEnd = now;
}, { passive: false });

// Smooth scroll polyfill for older mobile browsers
if (!('scrollBehavior' in document.documentElement.style)) {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Optimize images for mobile
if (window.innerWidth <= 768) {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.loading = 'lazy';
    });
}

// Better viewport height handling for mobile browsers
function setVhProperty() {
    const vh = window.innerHeight * 0.01;
    document.documentElement.style.setProperty('--vh', `${vh}px`);
}

setVhProperty();
window.addEventListener('resize', setVhProperty);
window.addEventListener('orientationchange', setVhProperty);

document.getElementById('restart-game').addEventListener('click', initMemoryGame);

