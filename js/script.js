//typing

var typed = new Typed('.typing',{
    strings:['','Web Designer?' , 'Web Developer?','Mobile Developer?','Database Developer','Problem Solver and Creative Thinker'],
    typeSpeed:90,
    BackSpeed:50,
    loop:true

})

//aside
const nav = document.querySelector('.nav'),
    navList = nav.querySelectorAll('li'),
    totalNavList = navList.length,
    allSection = document.querySelectorAll('.section'),
    totalSection = allSection.length;
    for(let i=0; i<totalNavList; i++)
    {
        const a = navList[i].querySelector('a');
        a.addEventListener('click', function ()
        {
            removeBackSection();
            for(let j=0; j<totalNavList; j++)
            
            {   
                if(navList[j].querySelector('a').classList.contains('active'))
                {
                    addBackSection(j);
                    //allSection[j].classList.add('back-section');
                }
                navList[j].querySelector('a').classList.remove('active');
            }
            this.classList.add('active')
            showSection(this);
            if(window.innerWidth < 1200)
            {
                asideSectionTogglerBtn();
            }
        })
    }        
    function removeBackSection()
    {
        for(let i=0; i<totalSection; i++)
        {
            allSection[i].classList.remove('back-section');
        }
    }
    function addBackSection(num)
    {
        allSection[num].classList.add('back-section');
    }
    function showSection(element)
    {
        for(let i=0; i<totalSection; i++)
        {
            allSection[i].classList.remove('active');
        }
        const target = element.getAttribute('href').split('#')[1];
        const targetSection = document.querySelector('#' + target);
        targetSection.classList.add('active');
        
        // Smooth scroll to the target section
        targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    function updateNav(element)
    {
        for(let i=0; i<totalNavList; i++)
        {
            navList[i].querySelector('a').classList.remove('active');
            const target = element.getAttribute('href').split('#')[1];
            if(target === navList[i].querySelector('a').getAttribute('href').split('#')[1])
            {
                navList[i].querySelector('a').classList.add('active');
            }
        }
    }
    document.querySelector('.hire-me').addEventListener('click', function ()
    {
        const sectionIndex = this.getAttribute('data-section-index');
        //console.log(sectionIndex);
        showSection(this);
        updateNav(this);
        removeBackSection();
        addBackSection(sectionIndex);
    })
    const navTogglerBtn = document.querySelector('.nav-toggler'),
        aside = document.querySelector('.aside');
        navTogglerBtn.addEventListener('click',() =>
        {
            asideSectionTogglerBtn();
        })
    function asideSectionTogglerBtn()
    {
        aside.classList.toggle('open');
        navTogglerBtn.classList.toggle('open');
        for(let i=0; i<totalSection; i++ )
        {
            allSection[i].classList.toggle('open');
        }
    }

// Scroll Spy - Update active nav on scroll
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('.section');
    const mainContent = document.querySelector('.main-content');
    
    if (!mainContent) return;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (mainContent.scrollTop >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navList.forEach(li => {
        const link = li.querySelector('a');
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });
}, true);

// "See More" button navigation
const seeMoreBtn = document.querySelector('.home-info a.btn[href="#about"]');
if(seeMoreBtn) {
    seeMoreBtn.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Use the existing showSection and updateNav functions
        removeBackSection();
        
        // Remove active from all nav links
        for(let i=0; i<totalNavList; i++) {
            navList[i].querySelector('a').classList.remove('active');
        }
        
        // Add active to About nav link
        const aboutNavLink = document.querySelector('.nav a[href="#about"]');
        if(aboutNavLink) {
            aboutNavLink.classList.add('active');
        }
        
        // Show About section
        showSection(this);
        
        // Close mobile sidebar if it's open (check if aside has 'open' class)
        if(window.innerWidth < 1200) {
            const aside = document.querySelector('.aside');
            if(aside && aside.classList.contains('open')) {
                asideSectionTogglerBtn();
            }
        }
    });
}

// EmailJS Configuration
// Initialize EmailJS with your public key
// Get your keys from: https://dashboard.emailjs.com/
(function() {
    emailjs.init("wA5Ru7PTsdE3_VGmY");
})();

// Contact Form Handler
const contactForm = document.getElementById('contact-form');
if(contactForm) {
    contactForm.addEventListener('submit', function(event) {
        event.preventDefault();
        
        const statusElement = document.getElementById('form-status');
        const submitButton = this.querySelector('button[type="submit"]');
        
        // Check if EmailJS is configured
        if(typeof emailjs === 'undefined') {
            statusElement.textContent = '✗ EmailJS library not loaded. Please refresh the page.';
            statusElement.style.color = '#ff0000';
            submitButton.disabled = false;
            submitButton.textContent = 'Send message';
            return;
        }
        
        // Disable button and show loading
        submitButton.disabled = true;
        submitButton.textContent = 'Sending...';
        statusElement.textContent = '';
        
        // Send email using EmailJS
        // Replace YOUR_SERVICE_ID and YOUR_TEMPLATE_ID with your actual IDs
        emailjs.sendForm('service_1leho87', 'template_3t49xp8', this)
            .then(function(response) {
                console.log('SUCCESS!', response.status, response.text);
                statusElement.textContent = '✓ Message sent successfully!';
                statusElement.style.color = '#00ff00';
                contactForm.reset();
                
                // Trigger analytics update by dispatching a custom event
                window.dispatchEvent(new CustomEvent('messageSubmitted'));
                
                // Re-enable button
                submitButton.disabled = false;
                submitButton.textContent = 'Send message';
                
                // Clear status after 5 seconds
                setTimeout(() => {
                    statusElement.textContent = '';
                }, 5000);
            }, function(error) {
                console.log('FAILED...', error);
                statusElement.textContent = '✗ Error: ' + (error.text || 'Please check your EmailJS settings');
                statusElement.style.color = '#ff0000';
                
                // Re-enable button
                submitButton.disabled = false;
                submitButton.textContent = 'Send message';
                
                // Show detailed error in console
                console.error('EmailJS Error Details:', error);
            });
    });
}


// ============================================
// SKILLS SECTION ANIMATION (About Us)
// ============================================
function animateSkillsProgress() {
    const skillsSection = document.querySelector('.skills');
    if (!skillsSection) return;
    
    const progressBars = skillsSection.querySelectorAll('.circular-progress');
    
    progressBars.forEach(progress => {
        const percent = parseInt(progress.getAttribute('data-percent'));
        const circle = progress.querySelector('.progress-ring-circle');
        const percentText = progress.querySelector('.skill-percent');
        
        // Get the actual radius from the circle element (check CSS computed value for responsive)
        let radius = parseFloat(circle.getAttribute('r'));
        
        // Check if CSS has overridden the radius (for responsive design)
        const computedRadius = window.getComputedStyle(circle).r;
        if (computedRadius && computedRadius !== 'auto') {
            radius = parseFloat(computedRadius);
        }
        
        const circumference = 2 * Math.PI * radius;
        
        // Reset to initial state - full offset means nothing is drawn
        circle.style.strokeDasharray = `${circumference} ${circumference}`;
        circle.style.strokeDashoffset = circumference;
        percentText.textContent = '0%';
        
        // Start animation after a short delay
        setTimeout(() => {
            // Calculate target offset based on percentage
            const targetOffset = circumference - (percent / 100) * circumference;
            
            // Animate using requestAnimationFrame for smooth animation
            const duration = 2000; // 2 seconds
            const startTime = performance.now();
            
            function animate(currentTime) {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                
                // Ease-in-out function for smooth animation
                const easeProgress = progress < 0.5 
                    ? 2 * progress * progress 
                    : 1 - Math.pow(-2 * progress + 2, 2) / 2;
                
                // Update circle stroke - as offset decreases, more of the circle is drawn
                const currentOffset = circumference - (easeProgress * (circumference - targetOffset));
                circle.style.strokeDashoffset = currentOffset;
                
                // Update percentage text
                const currentPercent = Math.round(easeProgress * percent);
                percentText.textContent = currentPercent + '%';
                
                // Continue animation if not complete
                if (progress < 1) {
                    requestAnimationFrame(animate);
                } else {
                    // Ensure final values are exact
                    circle.style.strokeDashoffset = targetOffset;
                    percentText.textContent = percent + '%';
                }
            }
            
            requestAnimationFrame(animate);
        }, 200);
    });
}

// ============================================
// ANALYTICS SECTION ANIMATION (Separate but same code)
// ============================================
function animateAnalyticsProgress() {
    const analyticsSection = document.querySelector('.analytics');
    if (!analyticsSection) return;
    
    const progressBars = analyticsSection.querySelectorAll('.circular-progress');
    
    progressBars.forEach(progress => {
        const percent = parseInt(progress.getAttribute('data-percent'));
        const circle = progress.querySelector('.progress-ring-circle');
        const percentText = progress.querySelector('.skill-percent');
        
        // Get the actual radius from the circle element (check CSS computed value for responsive)
        let radius = parseFloat(circle.getAttribute('r'));
        
        // Check if CSS has overridden the radius (for responsive design)
        const computedRadius = window.getComputedStyle(circle).r;
        if (computedRadius && computedRadius !== 'auto') {
            radius = parseFloat(computedRadius);
        }
        
        const circumference = 2 * Math.PI * radius;
        
        // Reset to initial state - full offset means nothing is drawn
        circle.style.strokeDasharray = `${circumference} ${circumference}`;
        circle.style.strokeDashoffset = circumference;
        percentText.textContent = '0%';
        
        // Start animation after a short delay
        setTimeout(() => {
            // Calculate target offset based on percentage
            const targetOffset = circumference - (percent / 100) * circumference;
            
            // Animate using requestAnimationFrame for smooth animation
            const duration = 2000; // 2 seconds
            const startTime = performance.now();
            
            function animate(currentTime) {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                
                // Ease-in-out function for smooth animation
                const easeProgress = progress < 0.5 
                    ? 2 * progress * progress 
                    : 1 - Math.pow(-2 * progress + 2, 2) / 2;
                
                // Update circle stroke - as offset decreases, more of the circle is drawn
                const currentOffset = circumference - (easeProgress * (circumference - targetOffset));
                circle.style.strokeDashoffset = currentOffset;
                
                // Update percentage text
                const currentPercent = Math.round(easeProgress * percent);
                percentText.textContent = currentPercent + '%';
                
                // Continue animation if not complete
                if (progress < 1) {
                    requestAnimationFrame(animate);
                } else {
                    // Ensure final values are exact
                    circle.style.strokeDashoffset = targetOffset;
                    percentText.textContent = percent + '%';
                }
            }
            
            requestAnimationFrame(animate);
        }, 200);
    });
}

// ============================================
// OBSERVERS FOR TRIGGERING ANIMATIONS
// ============================================

// Detect if device is mobile/tablet for optimized animation timing
const isMobileDevice = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

// Use Intersection Observer to trigger animation when skills section is visible
const skillsSection = document.querySelector('.skills');
if (skillsSection) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Trigger animation every time skills section comes into view
                // Small delay for mobile to ensure rendering is complete
                const delay = isMobileDevice ? 100 : 0;
                setTimeout(() => {
                    // Reset animated flag to allow re-animation
                    skillsSection.dataset.animated = 'false';
                    animateSkillsProgress();
                }, delay);
            }
        });
    }, {
        threshold: 0.2 // Trigger when 20% of the section is visible
    });
    
    observer.observe(skillsSection);
}

// Use Intersection Observer to trigger animation when analytics section is visible
const analyticsSection = document.querySelector('.analytics');
if (analyticsSection) {
    const analyticsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Trigger animation every time analytics section comes into view
                // Small delay for mobile to ensure rendering is complete
                const delay = isMobileDevice ? 100 : 0;
                setTimeout(() => {
                    // Reset animated flag to allow re-animation
                    analyticsSection.dataset.animated = 'false';
                    animateAnalyticsProgress();
                }, delay);
            }
        });
    }, {
        threshold: 0.2 // Trigger when 20% of the section is visible
    });
    
    analyticsObserver.observe(analyticsSection);
}

// Also trigger when About section becomes active (for initial load)
const aboutSection = document.querySelector('#about');
if (aboutSection) {
    const sectionObserver = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            if (mutation.target.classList.contains('active')) {
                // Wait a bit for the section to fully display
                setTimeout(() => {
                    // Reset animated flag to allow re-animation
                    if (skillsSection) {
                        skillsSection.dataset.animated = 'false';
                    }
                    animateSkillsProgress();
                }, 300);
            }
        });
    });
    
    sectionObserver.observe(aboutSection, {
        attributes: true,
        attributeFilter: ['class']
    });
}

// Trigger analytics animation when Analytics section becomes active
if (analyticsSection) {
    const analyticsSectionObserver = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            if (mutation.target.classList.contains('active')) {
                // Wait a bit for the section to fully display
                setTimeout(() => {
                    // Reset animated flag to allow re-animation
                    analyticsSection.dataset.animated = 'false';
                    animateAnalyticsProgress();
                }, 300);
            }
        });
    });
    
    analyticsSectionObserver.observe(analyticsSection, {
        attributes: true,
        attributeFilter: ['class']
    });
}

// Prevent re-animation on orientation change (mobile rotation)
window.addEventListener('orientationchange', () => {
    console.log('Orientation changed - animations preserved');
    // Animations stay intact, no re-triggering
});

// Handle window resize - trigger re-animation for accurate data
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        console.log('Window resized - re-animating for accurate display');
        
        // Re-animate Skills section if visible
        const skillsSection = document.querySelector('.skills');
        if (skillsSection) {
            const skillsRect = skillsSection.getBoundingClientRect();
            const isVisible = skillsRect.top < window.innerHeight && skillsRect.bottom > 0;
            
            if (isVisible) {
                skillsSection.dataset.animated = 'false';
                animateSkillsProgress();
            }
        }
        
        // Re-animate Analytics section if visible
        const analyticsSection = document.querySelector('.analytics');
        if (analyticsSection) {
            const analyticsRect = analyticsSection.getBoundingClientRect();
            const isVisible = analyticsRect.top < window.innerHeight && analyticsRect.bottom > 0;
            
            if (isVisible) {
                analyticsSection.dataset.animated = 'false';
                animateAnalyticsProgress();
            }
        }
    }, 250);
});

// Timeline Animation - Trigger on scroll for each item
const timelineItems = document.querySelectorAll('.timeline-item');
if (timelineItems.length > 0) {
    const timelineObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Trigger animation when timeline item comes into view
                const item = entry.target;
                
                // Reset and trigger animation
                item.style.animation = 'none';
                item.offsetHeight; // Trigger reflow
                item.style.animation = 'fadeInTimeline 0.6s ease forwards';
                
                const date = item.querySelector('.timeline-date');
                const title = item.querySelector('.timeline-title');
                const text = item.querySelector('.timeline-text');
                
                if (date) {
                    date.style.animation = 'none';
                    date.offsetHeight;
                    date.style.animation = 'slideInLeft 0.5s ease forwards';
                }
                if (title) {
                    title.style.animation = 'none';
                    title.offsetHeight;
                    title.style.animation = 'slideInLeft 0.5s ease forwards';
                }
                if (text) {
                    text.style.animation = 'none';
                    text.offsetHeight;
                    text.style.animation = 'slideInRight 0.8s ease forwards 1s';
                }
            } else {
                // Reset when out of view
                const item = entry.target;
                item.style.opacity = '0';
                item.style.animation = 'none';
                
                const date = item.querySelector('.timeline-date');
                const title = item.querySelector('.timeline-title');
                const text = item.querySelector('.timeline-text');
                
                if (date) {
                    date.style.opacity = '0';
                    date.style.transform = 'translateX(-20px)';
                    date.style.animation = 'none';
                }
                if (title) {
                    title.style.opacity = '0';
                    title.style.transform = 'translateX(-20px)';
                    title.style.animation = 'none';
                }
                if (text) {
                    text.style.opacity = '0';
                    text.style.transform = 'translateX(100%)';
                    text.style.animation = 'none';
                }
            }
        });
    }, {
        threshold: 0.5, // Trigger when 50% of the item is visible (middle of screen)
        rootMargin: '0px' // No margin, triggers at exact middle
    });
    
    timelineItems.forEach(item => {
        timelineObserver.observe(item);
    });
}


// Animated Fireball Cursor
(function() {
    // Create fireball cursor element
    const fireball = document.createElement('div');
    fireball.className = 'fireball-cursor';
    document.body.appendChild(fireball);
    
    // Create freeze cursor element
    const freeze = document.createElement('div');
    freeze.className = 'freeze-cursor';
    document.body.appendChild(freeze);
    
    // Create ghost cursor element
    const ghost = document.createElement('div');
    ghost.className = 'ghost-cursor';
    document.body.appendChild(ghost);
    
    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;
    
    // Track mouse movement
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        // Create trail based on cursor type
        if (document.body.classList.contains('cursor-fire')) {
            createFireTrail(e.clientX, e.clientY);
        } else if (document.body.classList.contains('cursor-freeze')) {
            createFreezeTrail(e.clientX, e.clientY);
        } else if (document.body.classList.contains('cursor-ghost')) {
            createGhostTrail(e.clientX, e.clientY);
        }
    });
    
    // Smooth animation for cursor following
    function animateCursor() {
        // Smooth follow effect
        cursorX += (mouseX - cursorX) * 0.2;
        cursorY += (mouseY - cursorY) * 0.2;
        
        fireball.style.left = cursorX + 'px';
        fireball.style.top = cursorY + 'px';
        freeze.style.left = cursorX + 'px';
        freeze.style.top = cursorY + 'px';
        ghost.style.left = cursorX + 'px';
        ghost.style.top = cursorY + 'px';
        
        requestAnimationFrame(animateCursor);
    }
    
    animateCursor();
    
    // Create fire trail particles
    let lastFireTrailTime = 0;
    function createFireTrail(x, y) {
        const now = Date.now();
        if (now - lastFireTrailTime < 30) return;
        lastFireTrailTime = now;
        
        const trail = document.createElement('div');
        trail.className = 'fire-trail';
        trail.style.left = x + 'px';
        trail.style.top = y + 'px';
        document.body.appendChild(trail);
        
        setTimeout(() => trail.remove(), 400);
    }
    
    // Create freeze trail particles
    let lastFreezeTrailTime = 0;
    function createFreezeTrail(x, y) {
        const now = Date.now();
        if (now - lastFreezeTrailTime < 40) return;
        lastFreezeTrailTime = now;
        
        const trail = document.createElement('div');
        trail.className = 'freeze-trail';
        trail.style.left = x + 'px';
        trail.style.top = y + 'px';
        document.body.appendChild(trail);
        
        setTimeout(() => trail.remove(), 500);
    }
    
    // Create ghost trail particles
    let lastGhostTrailTime = 0;
    function createGhostTrail(x, y) {
        const now = Date.now();
        if (now - lastGhostTrailTime < 50) return;
        lastGhostTrailTime = now;
        
        const trail = document.createElement('div');
        trail.className = 'ghost-trail';
        trail.style.left = x + 'px';
        trail.style.top = y + 'px';
        document.body.appendChild(trail);
        
        setTimeout(() => trail.remove(), 600);
    }
    
    // Touch fire effect for mobile/tablet
    document.addEventListener('touchstart', (e) => {
        for (let i = 0; i < e.touches.length; i++) {
            const touch = e.touches[i];
            if (document.body.classList.contains('cursor-fire')) {
                createTouchFire(touch.clientX, touch.clientY);
            }
        }
    });
    
    document.addEventListener('touchmove', (e) => {
        for (let i = 0; i < e.touches.length; i++) {
            const touch = e.touches[i];
            if (document.body.classList.contains('cursor-fire')) {
                createTouchFire(touch.clientX, touch.clientY);
            }
        }
    });
    
    let lastTouchTime = 0;
    function createTouchFire(x, y) {
        const now = Date.now();
        if (now - lastTouchTime < 50) return;
        lastTouchTime = now;
        
        const touchFire = document.createElement('div');
        touchFire.className = 'touch-fire';
        touchFire.style.left = x + 'px';
        touchFire.style.top = y + 'px';
        document.body.appendChild(touchFire);
        
        setTimeout(() => touchFire.remove(), 500);
    }
    
    // Hide custom cursors on touch devices when not moving mouse
    let isTouchDevice = false;
    document.addEventListener('touchstart', () => {
        isTouchDevice = true;
        fireball.style.display = 'none';
        freeze.style.display = 'none';
        ghost.style.display = 'none';
    }, { once: true });
    
    document.addEventListener('mousemove', () => {
        if (isTouchDevice) {
            fireball.style.display = 'block';
            freeze.style.display = 'block';
            ghost.style.display = 'block';
            isTouchDevice = false;
        }
    }, { once: true });
})();

// Initialize with normal cursor (set by style-switcher.js)

// Portfolio Modal
(function() {
    const modal = document.querySelector('.portfolio-modal');
    const modalOverlay = document.querySelector('.portfolio-modal-overlay');
    const modalClose = document.querySelector('.portfolio-modal-close');
    const modalImg = document.querySelector('.portfolio-modal-img');
    const modalCaption = document.querySelector('.portfolio-modal-caption p');
    const portfolioItems = document.querySelectorAll('.portfolio-item-inner');
    
    // Open modal when clicking on portfolio item
    portfolioItems.forEach(item => {
        item.addEventListener('click', function() {
            const img = this.querySelector('.portfolio-img img');
            const caption = this.querySelector('.portfolio-caption p');
            
            if (img && caption) {
                modalImg.src = img.src;
                modalImg.alt = img.alt;
                modalCaption.textContent = caption.textContent;
                modal.classList.add('open');
                document.body.style.overflow = 'hidden'; // Prevent background scrolling
            }
        });
    });
    
    // Close modal when clicking close button
    modalClose.addEventListener('click', closeModal);
    
    // Close modal when clicking overlay
    modalOverlay.addEventListener('click', closeModal);
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('open')) {
            closeModal();
        }
    });
    
    function closeModal() {
        modal.classList.remove('open');
        document.body.style.overflow = ''; // Restore scrolling
    }
})();


// Real-Time Analytics Data Fetcher
(function() {
    // AUTOMATIC VISITOR TRACKING - No setup needed!
    // Using CountAPI.xyz for automatic visitor counting
    
    // RESET COUNTERS: Change the namespace to start fresh with 0 counts
    const NAMESPACE = 'portfolio-kenneth-2024'; // Changed to reset counters
    const VISITOR_KEY = 'total-visitors';
    const MESSAGE_KEY = 'contact-messages';
    
    // Track page visit automatically
    async function trackVisitor() {
        try {
            const response = await fetch(`https://api.countapi.xyz/hit/${NAMESPACE}/${VISITOR_KEY}`);
            const data = await response.json();
            return data.value;
        } catch (error) {
            console.error('Error tracking visitor:', error);
            return null;
        }
    }
    
    // Get message count
    async function getMessageCount() {
        try {
            const response = await fetch(`https://api.countapi.xyz/get/${NAMESPACE}/${MESSAGE_KEY}`);
            const data = await response.json();
            return data.value || 0;
        } catch (error) {
            console.error('Error getting message count:', error);
            return 0;
        }
    }
    
    // Increment message count
    async function incrementMessageCount() {
        try {
            const response = await fetch(`https://api.countapi.xyz/hit/${NAMESPACE}/${MESSAGE_KEY}`);
            const data = await response.json();
            return data.value;
        } catch (error) {
            console.error('Error incrementing message count:', error);
            return null;
        }
    }
    
    // Calculate engagement (time on site)
    let startTime = Date.now();
    
    // RESET LOCAL STORAGE: Uncomment the next 2 lines to reset engagement tracking
    // localStorage.removeItem('totalEngagementTime');
    // localStorage.removeItem('visitCount');
    
    let totalTime = parseInt(localStorage.getItem('totalEngagementTime') || '0');
    let visitCount = parseInt(localStorage.getItem('visitCount') || '0') + 1;
    
    function calculateEngagement() {
        const currentSession = Math.floor((Date.now() - startTime) / 1000); // seconds
        const avgTime = (totalTime + currentSession) / visitCount;
        const targetTime = 180; // 3 minutes target
        const percentage = Math.min(Math.round((avgTime / targetTime) * 100), 100);
        return percentage;
    }
    
    // Save engagement on page unload
    window.addEventListener('beforeunload', () => {
        const sessionTime = Math.floor((Date.now() - startTime) / 1000);
        totalTime += sessionTime;
        localStorage.setItem('totalEngagementTime', totalTime.toString());
        localStorage.setItem('visitCount', visitCount.toString());
    });
    
    // Update analytics circles with real data
    async function updateAnalyticsWithRealData() {
        const analyticsSection = document.querySelector('.analytics');
        if (!analyticsSection) return;
        
        // Track visitor and get count
        const visitorCount = await trackVisitor();
        if (visitorCount) {
            // More realistic calculation: Show actual count as percentage of 1000 goal
            const visitorGoal = 1000; // Goal: 1000 visitors
            const visitorPercent = Math.min(Math.round((visitorCount / visitorGoal) * 100), 100);
            updateCircle(analyticsSection, 'Total Visitors', visitorPercent);
            console.log(`Visitors: ${visitorCount} (${visitorPercent}% of ${visitorGoal} goal)`);
        }
        
        // Get message count
        const messageCount = await getMessageCount();
        // More realistic: Show messages as percentage of 50 goal
        const messageGoal = 50; // Goal: 50 messages
        const messagePercent = Math.min(Math.round((messageCount / messageGoal) * 100), 100);
        updateCircle(analyticsSection, 'Messages', messagePercent);
        console.log(`Messages: ${messageCount} (${messagePercent}% of ${messageGoal} goal)`);
        
        // Calculate engagement - more realistic
        const engagementPercent = calculateEngagement();
        updateCircle(analyticsSection, 'Engagement', engagementPercent);
        console.log(`Engagement: ${engagementPercent}% (avg time on site)`);
    }
    
    // Function to update a specific circle with real-time data
    // This updates the data-percent attribute and triggers smooth animation
    function updateCircle(section, name, newPercent) {
        const circles = section.querySelectorAll('.circular-progress');
        
        circles.forEach(circle => {
            const nameElement = circle.querySelector('.skill-name');
            if (nameElement && nameElement.textContent.trim() === name) {
                // Update data attribute
                circle.setAttribute('data-percent', newPercent);
                
                // Get circle element and calculate circumference
                const circleElement = circle.querySelector('.progress-ring-circle');
                const percentElement = circle.querySelector('.skill-percent');
                
                if (circleElement && percentElement) {
                    // Get the actual radius (check for responsive CSS)
                    let radius = parseFloat(circleElement.getAttribute('r'));
                    const computedRadius = window.getComputedStyle(circleElement).r;
                    if (computedRadius && computedRadius !== 'auto') {
                        radius = parseFloat(computedRadius);
                    }
                    
                    const circumference = 2 * Math.PI * radius;
                    const targetOffset = circumference - (newPercent / 100) * circumference;
                    
                    // Smooth animation for circle
                    circleElement.style.transition = 'stroke-dashoffset 1s ease';
                    circleElement.style.strokeDasharray = `${circumference} ${circumference}`;
                    circleElement.style.strokeDashoffset = targetOffset;
                    
                    // Animate percentage text
                    const currentPercent = parseInt(percentElement.textContent) || 0;
                    animateValue(percentElement, currentPercent, newPercent, 1000);
                }
            }
        });
    }
    
    // Animate number counting
    function animateValue(element, start, end, duration) {
        const range = end - start;
        const increment = range / (duration / 16);
        let current = start;
        
        const timer = setInterval(() => {
            current += increment;
            if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
                current = end;
                clearInterval(timer);
            }
            element.textContent = Math.round(current) + '%';
        }, 16);
    }
    
    // Hook into contact form submission
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', async function(e) {
            // Increment message counter
            const newCount = await incrementMessageCount();
            if (newCount) {
                console.log(`Message sent! Total messages: ${newCount}`);
                // Update the analytics display
                setTimeout(() => updateAnalyticsWithRealData(), 1000);
            }
        });
    }
    
    // Initialize on page load
    window.addEventListener('load', () => {
        // Small delay to ensure DOM is fully ready
        setTimeout(() => {
            updateAnalyticsWithRealData();
        }, 500);
    });
    
    // Update every 2 seconds
    setInterval(() => {
        updateAnalyticsWithRealData();
    }, 2000);
    
    // Listen for message submission from EmailJS form
    window.addEventListener('messageSubmitted', async () => {
        console.log('Message submitted event received');
        const newCount = await incrementMessageCount();
        if (newCount) {
            console.log(`Analytics updated! Total messages: ${newCount}`);
            // Force immediate update
            setTimeout(() => updateAnalyticsWithRealData(), 500);
        }
    });
    
    console.log('✅ Automatic analytics tracking enabled!');
    console.log('📊 Visitor count updates automatically');
    console.log('📧 Message count tracks form submissions');
    console.log('⏱️ Engagement tracks time on site');
    console.log('🔄 Updates every 2 seconds');
})();
