// =====================
// CONFIGURATION
// =====================

const CONFIG = {
    imageFolder: './assets/images/',
    imagePrefix: 'ezgif-frame-',
    imageExtension: '.jpg',
    startFrame: 1,
    endFrame: 168,
    scrollDistance: 4000, // Scroll distance in pixels for premium feel
};

// =====================
// STATE MANAGEMENT
// =====================

const state = {
    images: [],
    imagesLoaded: 0,
    canvas: null,
    context: null,
    currentFrame: CONFIG.startFrame,
};

// =====================
// UTILITY FUNCTIONS
// =====================

// Generate frame path with zero-padding
function getFramePath(frameNumber) {
    const paddedNumber = String(frameNumber).padStart(3, '0');
    return `${CONFIG.imageFolder}${CONFIG.imagePrefix}${paddedNumber}${CONFIG.imageExtension}`;
}

// Get total frame count
function getFrameCount() {
    return CONFIG.endFrame - CONFIG.startFrame + 1;
}

// Update loading progress
function updateLoadingProgress(progress) {
    const progressBar = document.querySelector('.loader-progress');
    const loaderText = document.querySelector('.loader-text');

    if (progressBar) {
        progressBar.style.width = `${progress}%`;
    }

    if (loaderText && progress < 100) {
        loaderText.textContent = `Loading ${Math.round(progress)}%`;
    } else if (loaderText) {
        loaderText.textContent = 'Ready';
    }
}

// Hide loading screen
function hideLoadingScreen() {
    const loadingScreen = document.querySelector('.loading-screen');
    if (loadingScreen) {
        setTimeout(() => {
            loadingScreen.classList.add('hidden');
            setTimeout(() => {
                loadingScreen.style.display = 'none';
            }, 600);
        }, 500);
    }
}

// =====================
// IMAGE PRELOADER
// =====================

function preloadImages() {
    return new Promise((resolve, reject) => {
        const frameCount = getFrameCount();

        for (let i = CONFIG.startFrame; i <= CONFIG.endFrame; i++) {
            const img = new Image();
            const framePath = getFramePath(i);

            img.onload = () => {
                state.imagesLoaded++;
                const progress = (state.imagesLoaded / frameCount) * 100;
                updateLoadingProgress(progress);

                // All images loaded
                if (state.imagesLoaded === frameCount) {
                    console.log('All images preloaded successfully');
                    resolve();
                }
            };

            img.onerror = () => {
                console.error(`Failed to load image: ${framePath}`);
                // Continue even if some images fail
                state.imagesLoaded++;
                const progress = (state.imagesLoaded / frameCount) * 100;
                updateLoadingProgress(progress);

                if (state.imagesLoaded === frameCount) {
                    resolve();
                }
            };

            img.src = framePath;
            state.images[i - CONFIG.startFrame] = img;
        }

        // Fallback timeout
        setTimeout(() => {
            if (state.imagesLoaded < frameCount) {
                console.warn('Loading timeout - continuing with loaded images');
                resolve();
            }
        }, 15000); // 15 second timeout
    });
}

// =====================
// CANVAS SETUP
// =====================

function setupCanvas() {
    state.canvas = document.getElementById('hero-canvas');
    state.context = state.canvas.getContext('2d');

    // Set canvas size based on first image
    const firstImage = state.images[0];
    if (firstImage && firstImage.complete) {
        resizeCanvas(firstImage);
    }

    // Handle window resize
    window.addEventListener('resize', () => {
        if (state.images[0] && state.images[0].complete) {
            resizeCanvas(state.images[0]);
            renderFrame(state.currentFrame);
        }
    });
}

function resizeCanvas(image) {
    const windowWidth = window.innerWidth;
    const windowHeight = window.innerHeight;
    const imageAspect = image.width / image.height;
    const windowAspect = windowWidth / windowHeight;

    let canvasWidth, canvasHeight;

    // Contain logic - fit image within viewport
    if (imageAspect > windowAspect) {
        // Image is wider than window
        canvasWidth = windowWidth * 0.9; // 90% of viewport width
        canvasHeight = canvasWidth / imageAspect;
    } else {
        // Image is taller than window
        canvasHeight = windowHeight * 0.9; // 90% of viewport height
        canvasWidth = canvasHeight * imageAspect;
    }

    // Set canvas dimensions
    state.canvas.width = canvasWidth;
    state.canvas.height = canvasHeight;
}

// =====================
// RENDER FUNCTION
// =====================

function renderFrame(frameIndex) {
    const imageIndex = Math.floor(frameIndex) - CONFIG.startFrame;
    const image = state.images[imageIndex];

    if (image && image.complete && state.context) {
        state.context.clearRect(0, 0, state.canvas.width, state.canvas.height);
        state.context.drawImage(image, 0, 0, state.canvas.width, state.canvas.height);
        state.currentFrame = frameIndex;
    }
}

// =====================
// GSAP SCROLLTRIGGER ANIMATION
// =====================

function initScrollAnimation() {
    gsap.registerPlugin(ScrollTrigger);

    const frameCount = getFrameCount();

    // Create a proxy object to animate
    const frameAnimation = {
        frame: CONFIG.startFrame
    };

    // Main scroll animation
    gsap.to(frameAnimation, {
        frame: CONFIG.endFrame,
        snap: "frame",
        ease: "none",
        scrollTrigger: {
            trigger: ".hero-section",
            start: "top top",
            end: `+=${CONFIG.scrollDistance}`,
            scrub: 0.5, // Smooth scrubbing
            pin: true,
            anticipatePin: 1,
            onUpdate: (self) => {
                const targetFrame = CONFIG.startFrame + Math.floor(self.progress * (frameCount - 1));
                renderFrame(targetFrame);
            }
        },
        onUpdate: function () {
            renderFrame(this.targets()[0].frame);
        }
    });

    // Fade out scroll indicator
    gsap.to(".scroll-indicator", {
        opacity: 0,
        scrollTrigger: {
            trigger: ".hero-section",
            start: "top top",
            end: "+=500",
            scrub: true
        }
    });

    // Fade out hero text during scroll
    gsap.to(".hero-title", {
        opacity: 0,
        y: -50,
        scrollTrigger: {
            trigger: ".hero-section",
            start: "top top",
            end: "+=1000",
            scrub: true
        }
    });

    // Animate product section entrance
    gsap.from(".product-header", {
        opacity: 0,
        y: 100,
        scrollTrigger: {
            trigger: ".product-section",
            start: "top 80%",
            end: "top 50%",
            scrub: true
        }
    });

    // Stagger product cards
    gsap.from(".product-card", {
        opacity: 0,
        y: 80,
        stagger: 0.2,
        scrollTrigger: {
            trigger: ".product-grid",
            start: "top 80%",
            end: "top 40%",
            scrub: true
        }
    });

    // CTA button entrance
    gsap.from(".product-cta", {
        opacity: 0,
        scale: 0.8,
        scrollTrigger: {
            trigger: ".product-cta",
            start: "top 90%",
            end: "top 60%",
            scrub: true
        }
    });

    // Benefits section animations
    gsap.from(".benefits-section .product-header", {
        opacity: 0,
        y: 80,
        scrollTrigger: {
            trigger: ".benefits-section",
            start: "top 80%",
            end: "top 50%",
            scrub: true
        }
    });

    gsap.from(".benefit-card", {
        opacity: 0,
        y: 60,
        stagger: 0.15,
        scrollTrigger: {
            trigger: ".benefits-grid",
            start: "top 80%",
            end: "top 40%",
            scrub: true
        }
    });

    // Testimonials section animations
    gsap.from(".testimonials-section .product-header", {
        opacity: 0,
        y: 80,
        scrollTrigger: {
            trigger: ".testimonials-section",
            start: "top 80%",
            end: "top 50%",
            scrub: true
        }
    });

    gsap.from(".testimonial-card", {
        opacity: 0,
        y: 60,
        stagger: 0.2,
        scrollTrigger: {
            trigger: ".testimonials-grid",
            start: "top 80%",
            end: "top 40%",
            scrub: true
        }
    });

    // Newsletter section animation
    gsap.from(".newsletter-content", {
        opacity: 0,
        scale: 0.9,
        scrollTrigger: {
            trigger: ".newsletter-section",
            start: "top 80%",
            end: "top 50%",
            scrub: true
        }
    });

    console.log('ScrollTrigger animation initialized');
}

// =====================
// INITIALIZATION
// =====================

async function init() {
    console.log('Initializing Solara experience...');

    try {
        // Preload all images
        await preloadImages();

        // Setup canvas
        setupCanvas();

        // Render first frame
        renderFrame(CONFIG.startFrame);

        // Hide loading screen
        hideLoadingScreen();

        // Initialize scroll animation after a short delay
        setTimeout(() => {
            initScrollAnimation();
            initMobileNavigation();
            initNewsletterForm();
        }, 800);

    } catch (error) {
        console.error('Initialization error:', error);
        hideLoadingScreen(); // Hide loading screen even on error
    }
}

// =====================
// START APPLICATION
// =====================

// Wait for DOM to be fully loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// =====================
// MOBILE NAVIGATION
// =====================

function initMobileNavigation() {
    const mobileToggle = document.querySelector('.mobile-toggle');
    const mobileMenu = document.querySelector('.mobile-menu');
    const navLinks = document.querySelectorAll('.nav-link, .nav-cta');
    const navbar = document.querySelector('.navbar');

    // Toggle mobile menu
    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            mobileToggle.classList.toggle('active');
            mobileMenu.classList.toggle('active');
            document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
        });
    }

    // Close mobile menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            // Only prevent default for internal links
            if (link.getAttribute('href').startsWith('#')) {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetSection = document.querySelector(targetId);

                if (targetSection) {
                    // Close mobile menu
                    if (mobileToggle) {
                        mobileToggle.classList.remove('active');
                        mobileMenu.classList.remove('active');
                        document.body.style.overflow = '';
                    }

                    // Smooth scroll to section
                    const navHeight = navbar.offsetHeight;
                    const targetPosition = targetSection.offsetTop - navHeight;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // Add scroll effect to navbar
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });
}

// =====================
// NEWSLETTER FORM VALIDATION
// =====================

function initNewsletterForm() {
    const form = document.getElementById('newsletterForm');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const emailInput = form.querySelector('.newsletter-input');
            const email = emailInput.value.trim();

            // Simple email validation
            const emailPattern = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i;

            if (emailPattern.test(email)) {
                // Success - show message
                const button = form.querySelector('.newsletter-button');
                const originalText = button.textContent;

                button.textContent = '✓ Subscribed!';
                button.style.background = 'linear-gradient(135deg, #4CAF50 0%, #45a049 100%)';

                // Reset form
                emailInput.value = '';

                // Reset button after 3 seconds
                setTimeout(() => {
                    button.textContent = originalText;
                    button.style.background = '';
                }, 3000);

                console.log('Newsletter subscription:', email);
            } else {
                // Error - shake animation
                emailInput.style.animation = 'shake 0.5s';
                setTimeout(() => {
                    emailInput.style.animation = '';
                }, 500);
            }
        });
    }
}

// Add shake animation to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-10px); }
        75% { transform: translateX(10px); }
    }
`;
document.head.appendChild(style);

// =====================
// SMOOTH SCROLL POLYFILL
// =====================

// Ensure smooth scrolling works across browsers
document.addEventListener('DOMContentLoaded', () => {
    // Remove hash from URL on page load to prevent jump
    if (window.location.hash) {
        history.replaceState(null, null, ' ');
    }
});
