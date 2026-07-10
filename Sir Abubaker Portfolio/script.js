document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 0. PRE-LOADER SCREEN SIMULATOR
    // ==========================================
    const loaderScreen = document.getElementById('loader-screen');
    const loaderBarFill = document.getElementById('loader-bar-fill');
    const loaderBarGlow = document.getElementById('loader-bar-glow');
    const loaderPercent = document.getElementById('loader-percent');
    const loaderStatus = document.getElementById('loader-status');

    if (loaderScreen && loaderBarFill && loaderPercent && loaderStatus) {
        let progress = 0;
        const totalDuration = 1800; // 1.8 seconds to showcase premium status steps
        const intervalTime = 20; 
        const step = 100 / (totalDuration / intervalTime);

        const statusMessages = [
            { limit: 20, message: "Loading dependencies..." },
            { limit: 45, message: "Initializing Flutter environment..." },
            { limit: 70, message: "Assembling Clean Architecture modules..." },
            { limit: 90, message: "Optimizing render tree state..." },
            { limit: 100, message: "System ready." }
        ];

        const getStatusMessage = (percent) => {
            for (let i = 0; i < statusMessages.length; i++) {
                if (percent <= statusMessages[i].limit) {
                    return statusMessages[i].message;
                }
            }
            return "Ready.";
        };

        const updateLoader = () => {
            progress += step;
            if (progress >= 100) {
                progress = 100;
                clearInterval(loaderInterval);
                
                loaderBarFill.style.width = '100%';
                if (loaderBarGlow) loaderBarGlow.style.width = '100%';
                loaderPercent.textContent = '100%';
                loaderStatus.textContent = 'System ready.';

                // Trigger Page Reveal Transitions
                setTimeout(() => {
                    loaderScreen.classList.add('loaded');
                    document.body.classList.remove('loading-active');
                    document.body.classList.add('loaded-reveal');
                }, 400);
            } else {
                const currentPercent = Math.floor(progress);
                loaderPercent.textContent = `${currentPercent}%`;
                loaderBarFill.style.width = `${currentPercent}%`;
                if (loaderBarGlow) loaderBarGlow.style.width = `${currentPercent}%`;
                loaderStatus.textContent = getStatusMessage(currentPercent);
            }
        };

        const loaderInterval = setInterval(updateLoader, intervalTime);
    }

    // ==========================================
    // 1. MINIMALIST DYNAMIC BACKGROUND CANVAS
    // ==========================================
    const canvas = document.getElementById('ambient-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particles = [];
        let mouse = { x: null, y: null, radius: 100 };

        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        window.addEventListener('mousemove', (e) => {
            mouse.x = e.x;
            mouse.y = e.y;
        });

        window.addEventListener('mouseleave', () => {
            mouse.x = null;
            mouse.y = null;
        });

        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.vx = (Math.random() - 0.5) * 0.3; // Much slower
                this.vy = (Math.random() - 0.5) * 0.3;
                this.size = Math.random() * 1.5 + 0.5; // Smaller
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;

                // Bounce off boundaries
                if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
                if (this.y < 0 || this.y > canvas.height) this.vy *= -1;

                // Subtle attraction to mouse
                if (mouse.x !== null) {
                    const dx = mouse.x - this.x;
                    const dy = mouse.y - this.y;
                    const distance = Math.hypot(dx, dy);
                    if (distance < mouse.radius) {
                        const force = (mouse.radius - distance) / mouse.radius;
                        this.x -= (dx / distance) * force * 0.2;
                        this.y -= (dy / distance) * force * 0.2;
                    }
                }
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(18, 18, 18, 0.15)'; // Soft gray nodes
                ctx.fill();
            }
        }

        const initParticles = () => {
            particles = [];
            const count = Math.min(Math.floor((canvas.width * canvas.height) / 15000), 80);
            for (let i = 0; i < count; i++) {
                particles.push(new Particle());
            }
        };
        initParticles();
        window.addEventListener('resize', initParticles);

        const animateParticles = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach((p) => {
                p.update();
                p.draw();
            });

            // Draw line connections
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const distance = Math.hypot(dx, dy);

                    if (distance < 90) {
                        const alpha = (90 - distance) / 90 * 0.08;
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.strokeStyle = `rgba(18, 18, 18, ${alpha})`;
                        ctx.lineWidth = 0.5;
                        ctx.stroke();
                    }
                }
            }
            requestAnimationFrame(animateParticles);
        };
        animateParticles();
    }

    // ==========================================
    // 2. TYPING CAROUSEL
    // ==========================================
    const textElement = document.getElementById('typewriter-text');
    if (textElement) {
        const words = [
            "Senior Flutter Architect",
            "Cross-Platform Specialist",
            "Mobile Product Designer",
            "Clean Code Enthusiast"
        ];
        let wordIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typeSpeed = 100;

        const type = () => {
            const currentWord = words[wordIndex];
            if (isDeleting) {
                textElement.textContent = currentWord.substring(0, charIndex - 1);
                charIndex--;
                typeSpeed = 30;
            } else {
                textElement.textContent = currentWord.substring(0, charIndex + 1);
                charIndex++;
                typeSpeed = 100;
            }

            if (!isDeleting && charIndex === currentWord.length) {
                isDeleting = true;
                typeSpeed = 2500; // Pause when complete
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                wordIndex = (wordIndex + 1) % words.length;
                typeSpeed = 500; // Pause before starting new word
            }

            setTimeout(type, typeSpeed);
        };
        setTimeout(type, 1000);
    }

    // ==========================================
    // 3. COLLAPSIBLE MOBILE MENU
    // ==========================================
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            const isActive = menuToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
            if (isActive) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });

        // Close menu when links are clicked
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // ==========================================
    // 4. ACTIVE MENU HIGHLIGHT & FIXED NAVBAR
    // ==========================================
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-item');

    window.addEventListener('scroll', () => {
        // Sticky Header scroll styling
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active link highlighting
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            const linkHref = item.querySelector('a').getAttribute('href');
            if (linkHref === `#${currentSectionId}`) {
                item.classList.add('active');
            }
        });
    });

    // ==========================================
    // 5. ANIMATING SKILL PROGRESS BARS ON SCROLL
    // ==========================================
    const skillBars = document.querySelectorAll('.skill-progress-bar');
    if (skillBars.length > 0) {
        const skillsSection = document.getElementById('skills');

        const animateSkills = (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    skillBars.forEach(bar => {
                        const targetWidth = bar.getAttribute('data-width');
                        bar.style.width = targetWidth;
                    });
                    observer.unobserve(entry.target);
                }
            });
        };

        const observer = new IntersectionObserver(animateSkills, {
            root: null,
            threshold: 0.15
        });
        if (skillsSection) {
            observer.observe(skillsSection);
        }
    }

    // ==========================================
    // 6. PORTFOLIO FILTER MECHANISM
    // ==========================================
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active status
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'flex';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.96)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // ==========================================
    // 7. DETAILED PROJECT MODAL INJECTION
    // ==========================================
    const modalData = {
        // Original 4
        'e-commerce': {
            title: 'E-Commerce Storefront',
            image: 'images/e commerce.png',
            tags: ['Flutter', 'Stripe Integration', 'GetX', 'Local Cache', 'REST API'],
            description: 'A premium cross-platform retail app. Features integrated payment gateways, instant cart valuation algorithms, stateful product grids, and offline caching structures for continuous shopping access.',
            extraDescription: 'We optimized JSON serialization and database lookups to ensure the application loads dynamic store assets in less than 300 milliseconds. Secure transactions are managed through full Stripe SDK configurations with zero client-side credit card exposure.',
            framework: 'Flutter 3.22.x SDK',
            language: 'Dart (Sound Null Safety)',
            state: 'GetX Pattern Controller',
            security: 'Stripe Tokenization System'
        },
        'social-connect': {
            title: 'Social Connect Node',
            image: 'images/social connect.png',
            tags: ['WebSockets', 'Dart Streams', 'NodeJS', 'MongoDB'],
            description: 'Real-time chatting platform utilizing customized WebSocket client logic. Renders animated bubbles, typing micro-indicators, and image attachments synchronously.',
            extraDescription: 'Developed an internal queue manager to route offline messages directly to local Hive instances, syncing with the Node backend when connection resumes. Renders media uploads dynamically using customized image compressions.',
            framework: 'Flutter 3.22.x SDK',
            language: 'Dart / Node.js Engine',
            state: 'BLoC Event-Driven Logic',
            security: 'SSL Encrypted Channels'
        },
        'health-tracker': {
            title: 'Vitality Health Tracker',
            image: 'images/health tracking.png',
            tags: ['HealthKit SDK', 'Google Fit SDK', 'BLoC Pattern', 'Sensors'],
            description: 'Interactive tracker dashboard collecting active biometric statistics. Synchronizes step inputs, heart telemetry, and sleep diagnostics in background threads.',
            extraDescription: 'Configured platform channel APIs to communicate securely with iOS HealthKit and Android Google Fit. Utilized local database encryption for storing and graphing step count telemetry on canvas layers.',
            framework: 'Flutter 3.19.x SDK',
            language: 'Dart / Swift / Kotlin',
            state: 'BLoC Custom Event Sink',
            security: 'OAuth 2.0 Credentials'
        },
        'finance-manager': {
            title: 'Capital Ledger Manager',
            image: 'images/finance manager.png',
            tags: ['Hive Encrypted', 'Custom Painting', 'Provider', 'Charts'],
            description: 'Personal ledger app displaying financial logs and dynamic diagrams. Formulates clean ledger balances, monthly histories, and transactional charts.',
            extraDescription: 'Designed a completely custom analytical charts suite using CustomPainter class. The database storage is secured with AES-256 equivalent box encryptions via Hive, preventing unauthorized device file access.',
            framework: 'Flutter 3.22.x SDK',
            language: 'Dart Language System',
            state: 'Provider Framework Core',
            security: 'Hive Encrypted Key Box'
        },
        // 19 New Apps
        'rapidit': {
            title: 'Rapidit – House Help in 10 Mins',
            image: 'images/rapidit.png',
            tags: ['Flutter', 'Laravel API', 'Firebase', 'Google Maps API', 'On-Demand'],
            description: 'On-demand service booking mobile application designed to connect users with verified household assistants (cleaning, dishwashing, laundry, basic cooking) in Bengaluru within 10 minutes.',
            extraDescription: 'Configured live socket notifications and geographical distance query algorithms to route booking requests to nearby providers instantly. Uses Firebase messaging for instantaneous booking tracking.',
            framework: 'Flutter 3.22.x SDK',
            language: 'Dart / PHP (Laravel)',
            state: 'BLoC / Cubit States',
            security: 'Firebase IAM / HTTPS',
            playStore: 'https://play.google.com/store/apps/details?id=com.rapidit.app',
            appStore: 'https://apps.apple.com/in/app/rapidit-house-help-in-10-mins/id6755232554'
        },
        'hpulse': {
            title: 'H Pulse',
            image: 'images/hpulse.png',
            tags: ['Flutter', 'Telemedicine', 'Ambulance Booking', 'Firebase', 'Laravel'],
            description: 'Emergency healthcare application enabling clients to coordinate quick ambulance bookings, store medical profiles, and participate in remote doctor consultations.',
            extraDescription: 'Configured secure background geolocation tracking to route ambulance drivers dynamically. Implemented clean offline-first local database caching for patient profile records.',
            framework: 'Flutter 3.22.x SDK',
            language: 'Dart / PHP (Laravel)',
            state: 'BLoC State Management',
            security: 'Firebase Admin SDK / AES',
            playStore: 'https://play.google.com/store/apps/details?id=com.mtaii.hpulse'
        },
        'consultx': {
            title: 'ConsultX (User & Professional)',
            image: 'images/consultx.png',
            tags: ['Flutter', 'WebRTC Video', 'PayU Gateway', 'Timers', 'Consultation'],
            description: 'On-demand expert advisory platform featuring user and professional apps for real-time video sessions, in-app messaging, automated scheduler matching, and integrated payment timers.',
            extraDescription: 'Developed a custom in-call payment timer that bills clients based on precise call duration. Integrated PayU SDK for immediate credit routing to professionals\' balances.',
            framework: 'Flutter 3.22.x SDK',
            language: 'Dart / Laravel API',
            state: 'BLoC Event-Driven Logic',
            security: 'Agora Token auth / SSL',
            playStore: 'https://play.google.com/store/apps/details?id=com.consultx.user',
            appStore: 'https://apps.apple.com/in/app/rapidit-house-help-in-10-mins/id6755232554', // fallback matching similar store assets
            status: 'in-review'
        },
        'chickenvalley': {
            title: 'Chicken Valley Horsham',
            image: 'images/chickenvalley.png',
            tags: ['Flutter', 'Food Ordering', 'Stripe SDK', 'Push Alerts', 'Retail'],
            description: 'Sleek takeaway ordering app for Chicken Valley takeaway in Horsham, UK, featuring custom meal configurations, card payments, and live order preparation statuses.',
            extraDescription: 'Optimized local SQLite storage for cart caching and configured Stripe tokenized checkouts. Set up Firebase Cloud Messaging for instant order status alerts.',
            framework: 'Flutter 3.22.x SDK',
            language: 'Dart / Laravel REST API',
            state: 'Provider State Core',
            security: 'Stripe Gateway Tokenization',
            appStore: 'https://apps.apple.com/us/app/chicken-valley-horsham/id6751991376'
        },
        'myproplayer': {
            title: 'My Pro Player',
            image: 'images/general_app.png',
            tags: ['Flutter', 'Social Networking', 'Video Feeds', 'Athlete Interaction'],
            description: 'Sleek interactive community app where sports fans can connect, chat, and check training uploads or video streams directly from professional athletes.',
            extraDescription: 'Utilized AWS CloudFront CDN for lag-free video streaming and configured custom social feeds using high-fidelity rendering widgets and responsive chat overlays.',
            framework: 'Flutter 3.22.x SDK',
            language: 'Dart / Node.js Engine',
            state: 'Riverpod Controllers',
            security: 'AWS IAM / SSL Channels',
            appStore: 'https://apps.apple.com/us/app/myproplayer/id6446700681'
        },
        'poniq': {
            title: 'Poniq Music App',
            image: 'images/poniq.png',
            tags: ['Flutter', 'Audio Streaming', 'Background Tasks', 'Custom Equalizer'],
            description: 'Audio streaming mobile app offering seamless playlist organization, local offline downloads, equalizer settings, and lock-screen background playback controls.',
            extraDescription: 'Configured native platform service layers via just_audio packages to keep audio playback smooth in low memory states. Implemented local storage caching for offline lists.',
            framework: 'Flutter 3.22.x SDK',
            language: 'Dart (Sound Null Safety)',
            state: 'Riverpod State Core',
            security: 'OAuth 2.0 Credentials'
        },
        'unibuddi': {
            title: 'Unibuddi Mobile App',
            image: 'images/general_app.png',
            tags: ['Peer Mentoring', 'Student Connect', 'University Guides', 'WebSockets'],
            description: 'Educational peer matching network that pairs university applicants with current student ambassadors for real-time guidance, chat, and event coordination.',
            extraDescription: 'Designed a real-time instant messaging engine using custom WebSockets client queues. Includes automated event alert queues and campus walkthrough dashboards.',
            framework: 'Flutter 3.22.x SDK',
            language: 'Dart / Node.js',
            state: 'GetX Controller Framework',
            security: 'JWT Token Authentications'
        },
        'amaanproperty': {
            title: 'Amaan Property Mobile App',
            image: 'images/general_app.png',
            tags: ['Real Estate', 'Mapbox SDK', 'Mortgage Calculator', 'In-App Chat'],
            description: 'A comprehensive real estate finder app showing nearby property listings on Mapbox overlays, mortgage calculators, and direct agent booking channels.',
            extraDescription: 'Customized Mapbox style layers to display custom property clusters with high performance. Built a secure real-time chatting interface for agent correspondence.',
            framework: 'Flutter 3.22.x SDK',
            language: 'Dart / PHP Laravel',
            state: 'BLoC / Cubit States',
            security: 'HTTPS / TLS Encryption'
        },
        'adabzaar': {
            title: 'Adabzaar (User & Admin)',
            image: 'images/general_app.png',
            tags: ['Urdu Literature', 'Poetry Hub', 'Community Forum', 'Admin Panel'],
            description: 'A cultural social hub matching readers with literature, poetry, and stories, combined with a detailed admin dashboard for post approval and content management.',
            extraDescription: 'Configured Firebase Firestore databases to support real-time user posts and nested comment chains. Built custom UI typography parameters specifically for Urdu text formatting.',
            framework: 'Flutter 3.22.x SDK',
            language: 'Dart / Firebase DB',
            state: 'Riverpod Controller Core',
            security: 'Firestore Security Rules'
        },
        'ludosafari': {
            title: 'Ludo Safari Mobile App',
            image: 'images/general_app.png',
            tags: ['Multiplayer Game', 'WebSockets Sync', 'Flame Engine', 'Ludo Board'],
            description: 'Online board game featuring multiplayer turn-matching, interactive animations, sound profiles, and player emoji chat widgets.',
            extraDescription: 'Configured Flame physics engine for responsive dice rolls and token moves. Managed multiplayer session sync via customized WebSocket client connections.',
            framework: 'Flutter 3.22.x SDK',
            language: 'Dart / Flame Engine',
            state: 'BLoC Custom Event Sink',
            security: 'SSL / Encrypted Sockets'
        },
        'eltalk': {
            title: 'El-Talk',
            image: 'images/general_app.png',
            tags: ['VoIP Audio', 'Voice Rooms', 'Language Exchange', 'Agora RTC'],
            description: 'Language learning exchange application supporting public voice rooms, peer calls, offline user notifications, and text translations.',
            extraDescription: 'Integrated Agora RTC SDK for low-latency group audio channels. Developed clean user matching algorithms that pair users based on target languages.',
            framework: 'Flutter 3.22.x SDK',
            language: 'Dart / Agora VoIP',
            state: 'BLoC Event-Driven Logic',
            security: 'Agora Token Authentication'
        },
        'yowifi': {
            title: 'YoWiFi (Guru + User)',
            image: 'images/general_app.png',
            tags: ['WiFi Sharing', 'Micro-payments', 'Hotspot Maps', 'Router Config'],
            description: 'P2P network sharing platform enabling local owners to share open router nodes and users to connect and pay per megabyte of usage.',
            extraDescription: 'Built router integration channels to control IP allocations on hotspot logons. Integrated automated credit card payments through secure Stripe Connect links.',
            framework: 'Flutter 3.22.x SDK',
            language: 'Dart / PHP Laravel',
            state: 'Riverpod State System',
            security: 'Stripe Payment Gateways'
        },
        'nextwidgher': {
            title: 'Next Widgher Mobile App',
            image: 'images/general_app.png',
            tags: ['Lockscreen Widgets', 'Custom Themes', 'Platform Channels', 'Utilities'],
            description: 'A customizable system widget application allowing users to build calendar, system info, and clock widgets on Android and iOS.',
            extraDescription: 'Developed native platform channels to pass custom user themes to iOS WidgetKit and Android AppWidgetManager APIs.',
            framework: 'Flutter 3.22.x SDK',
            language: 'Dart / Swift / Kotlin',
            state: 'Provider Framework Core',
            security: 'Local Sandbox Storage'
        },
        'swyfty': {
            title: 'Swyfty (User & Driver)',
            image: 'images/swyfty.png',
            tags: ['Ride Hailing', 'Google Maps SDK', 'Fare Estimation', 'Driver Dispatch'],
            description: 'Ride-sharing app ecosystem featuring passenger booking routes and driver route guidance, live GPS coordinate feeds, and automatic fare calculation.',
            extraDescription: 'Developed passenger routing overlays using Google Directions API and handled real-time driver availability queries with Firestore Geofire.',
            framework: 'Flutter 3.22.x SDK',
            language: 'Dart / Laravel API',
            state: 'BLoC Event-Driven Logic',
            security: 'OAuth 2.0 Credentials / SSL',
            status: 'in-review'
        },
        'centerplate': {
            title: 'Center Plate',
            image: 'images/general_app.png',
            tags: ['Table Booking', 'Pre-ordering', 'Restaurant Booking', 'Laravel'],
            description: 'Food pre-ordering and table reservation application allowing users to book dining slots and pre-select menus with in-app checkouts.',
            extraDescription: 'Configured database slot booking rules to prevent double bookings. Built clean digital menu grids with real-time price calculations.',
            framework: 'Flutter 3.22.x SDK',
            language: 'Dart / Laravel REST API',
            state: 'Provider Framework Core',
            security: 'HTTPS / SHA-256 Logs',
            playStore: 'https://play.google.com/store/apps/details?id=com.app.center_plate'
        },
        'deliv': {
            title: 'Deliv User App',
            image: 'images/general_app.png',
            tags: ['Food Delivery', 'Morocco Delivery', 'Google Maps API', 'Stripe'],
            description: 'A Moroccan grocery and meal delivery application offering local store indexing, courier booking, and order status updates.',
            extraDescription: 'Developed location-based search algorithms that filter open storefronts by geographic proximity. Integrated Stripe Moroccan gateways.',
            framework: 'Flutter 3.22.x SDK',
            language: 'Dart / Laravel API',
            state: 'BLoC State Management',
            security: 'Stripe Gateway Integration',
            playStore: 'https://play.google.com/store/apps/details?id=deliv.user.app'
        },
        'audfam': {
            title: 'AudFam App',
            image: 'images/general_app.png',
            tags: ['AI Audio Hub', 'Voice Clips', 'Audio Archive', 'ElevenLabs API'],
            description: 'AI-driven audio sharing platform where family groups record, convert text summaries, and comment on voice notes.',
            extraDescription: 'Integrated ElevenLabs voice cloning API channels to convert text guides to high-fidelity audio assets. Securely uploads audio files to Firebase Cloud Storage.',
            framework: 'Flutter 3.22.x SDK',
            language: 'Dart / ElevenLabs API',
            state: 'Riverpod State Core',
            security: 'Firebase Storage Rules',
            playStore: 'https://play.google.com/store/apps/details?id=com.audfam.app'
        },
        'helpout': {
            title: 'Helpout User',
            image: 'images/general_app.png',
            tags: ['One-Tap Help', 'SOS Dispatch', 'CodeMiners', 'Emergency Services'],
            description: 'Business and emergency assistance app matching clients with local services or emergency dispatchers with a single SOS tap.',
            extraDescription: 'Configured high-priority background notification notifications that override system settings. Sends real-time GPS coordinate pings to operators.',
            framework: 'Flutter 3.22.x SDK',
            language: 'Dart / CodeMiners API',
            state: 'BLoC Event-Driven Logic',
            security: 'Secure GPS Encryptions',
            playStore: 'https://play.google.com/store/apps/details?id=co.codeminer.helpoutuser'
        },
        'thefingo': {
            title: 'The Fingo',
            image: 'images/thefingo.png',
            tags: ['Web Dashboard', 'ReactJS', 'Budget Planner', 'Financial Charts'],
            description: 'Web-based financial portfolio budget planner offering detailed savings tracking, investment charts, and budget goals.',
            extraDescription: 'Designed a fully interactive financial metrics dashboard with React and ChartJS, supporting live multi-currency conversions and offline secure CSV downloads.',
            framework: 'Vite / ReactJS / Tailwind',
            language: 'JavaScript / PHP Laravel',
            state: 'React Context API State',
            security: 'SHA-256 User Database',
            webLink: 'https://thefingo.com/'
        }
    };

    const projectModal = document.getElementById('project-modal');
    const modalCloseBtn = document.getElementById('modal-close-btn');

    if (projectModal && modalCloseBtn) {
        const modalImg = document.getElementById('modal-image');
        const modalTitle = document.getElementById('modal-title');
        const modalTagsContainer = document.getElementById('modal-tags');
        const modalDesc = document.getElementById('modal-description');
        const modalExtraDesc = document.getElementById('modal-extra-description');
        const metaFramework = document.getElementById('meta-framework');
        const metaLanguage = document.getElementById('meta-language');
        const metaState = document.getElementById('meta-state');
        const metaSecurity = document.getElementById('meta-security');
        const modalLinks = document.getElementById('modal-links');

        projectCards.forEach(card => {
            card.addEventListener('click', () => {
                const projectId = card.getAttribute('data-id');
                const data = modalData[projectId];

                if (data) {
                    modalImg.src = data.image;
                    modalTitle.textContent = data.title;
                    modalDesc.textContent = data.description;
                    modalExtraDesc.textContent = data.extraDescription;
                    metaFramework.textContent = data.framework;
                    metaLanguage.textContent = data.language;
                    metaState.textContent = data.state;
                    metaSecurity.textContent = data.security;

                    // Clean and populate tags
                    modalTagsContainer.innerHTML = '';
                    data.tags.forEach(tag => {
                        const span = document.createElement('span');
                        span.className = 'project-tag';
                        span.textContent = tag;
                        modalTagsContainer.appendChild(span);
                    });

                    // Dynamic links rendering
                    if (modalLinks) {
                        modalLinks.innerHTML = '';
                        if (data.playStore) {
                            const btn = document.createElement('a');
                            btn.className = 'store-btn play-store';
                            btn.href = data.playStore;
                            btn.target = '_blank';
                            btn.innerHTML = '<i class="fa-brands fa-google-play"></i> Get on Play Store';
                            modalLinks.appendChild(btn);
                        }
                        if (data.appStore) {
                            const btn = document.createElement('a');
                            btn.className = 'store-btn app-store';
                            btn.href = data.appStore;
                            btn.target = '_blank';
                            btn.innerHTML = '<i class="fa-brands fa-apple"></i> Download on App Store';
                            modalLinks.appendChild(btn);
                        }
                        if (data.webLink) {
                            const btn = document.createElement('a');
                            btn.className = 'store-btn web-link';
                            btn.href = data.webLink;
                            btn.target = '_blank';
                            btn.innerHTML = '<i class="fa-solid fa-globe"></i> Visit Website';
                            modalLinks.appendChild(btn);
                        }
                        if (data.status) {
                            const badge = document.createElement('div');
                            if (data.status === 'in-review') {
                                badge.className = 'badge-status in-review';
                                badge.innerHTML = '<i class="fa-solid fa-hourglass-half"></i> App in Review';
                            } else if (data.status === 'coming-soon') {
                                badge.className = 'badge-status coming-soon';
                                badge.innerHTML = '<i class="fa-solid fa-circle-info"></i> Coming Soon';
                            }
                            modalLinks.appendChild(badge);
                        }
                    }

                    // Display Modal
                    projectModal.classList.add('active');
                    document.body.style.overflow = 'hidden'; // Lock scrolling
                }
            });
        });

        const closeModal = () => {
            projectModal.classList.remove('active');
            document.body.style.overflow = 'auto'; // Restore scroll
        };

        modalCloseBtn.addEventListener('click', closeModal);
        projectModal.addEventListener('click', (e) => {
            if (e.target === projectModal) {
                closeModal();
            }
        });
    }

    // ==========================================
    // 8. INTERACTIVE TIMELINE ANIMATION OBSERVER
    // ==========================================
    const timelineItems = document.querySelectorAll('.timeline-item');
    if (timelineItems.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                }
            });
        }, {
            root: null,
            threshold: 0.25
        });

        timelineItems.forEach(item => observer.observe(item));
    }

    // ==========================================
    // 9. DRAGGABLE REVIEWS CAROUSEL & INDICATORS
    // ==========================================
    const track = document.getElementById('reviews-track');
    const container = document.getElementById('reviews-carousel');
    const indicatorDots = document.querySelectorAll('.indicator-dot');

    if (track && container) {
        let isDragging = false;
        let startX = 0;
        let scrollLeft = 0;
        let currentTranslate = 0;
        let prevTranslate = 0;
        let animationID = 0;
        let currentIndex = 0;

        const cards = Array.from(track.children);
        const cardWidth = cards[0].offsetWidth + 30; // Card width + gap

        // Indicator dot selection
        const updateIndicators = (index) => {
            indicatorDots.forEach((dot, idx) => {
                if (idx === index) {
                    dot.classList.add('active');
                } else {
                    dot.classList.remove('active');
                }
            });
        };

        const snapToSlide = () => {
            // Find closest index
            const moveBy = currentTranslate - prevTranslate;
            
            // Adjust threshold
            if (moveBy < -60 && currentIndex < cards.length - 1) {
                currentIndex++;
            } else if (moveBy > 60 && currentIndex > 0) {
                currentIndex--;
            }

            currentTranslate = currentIndex * -cardWidth;
            prevTranslate = currentTranslate;
            track.style.transform = `translateX(${currentTranslate}px)`;
            updateIndicators(currentIndex);
        };

        // Pointer event implementations
        container.addEventListener('pointerdown', (e) => {
            isDragging = true;
            startX = e.pageX - track.offsetLeft;
            prevTranslate = currentTranslate;
            container.style.cursor = 'grabbing';
            track.style.transition = 'none';
        });

        window.addEventListener('pointermove', (e) => {
            if (!isDragging) return;
            const x = e.pageX - track.offsetLeft;
            const walk = x - startX;
            currentTranslate = prevTranslate + walk;

            // Boundary drag damping
            const maxDrag = 0;
            const minDrag = -(cards.length - 1) * cardWidth;
            if (currentTranslate > maxDrag) {
                currentTranslate = maxDrag + (currentTranslate - maxDrag) * 0.3;
            } else if (currentTranslate < minDrag) {
                currentTranslate = minDrag + (currentTranslate - minDrag) * 0.3;
            }

            track.style.transform = `translateX(${currentTranslate}px)`;
        });

        window.addEventListener('pointerup', () => {
            if (!isDragging) return;
            isDragging = false;
            container.style.cursor = 'grab';
            track.style.transition = 'transform 0.4s cubic-bezier(0.25, 1, 0.5, 1)';
            snapToSlide();
        });

        // Add Indicator click triggers
        indicatorDots.forEach(dot => {
            dot.addEventListener('click', () => {
                const targetIndex = parseInt(dot.getAttribute('data-slide'));
                currentIndex = targetIndex;
                currentTranslate = currentIndex * -cardWidth;
                prevTranslate = currentTranslate;
                track.style.transition = 'transform 0.4s cubic-bezier(0.25, 1, 0.5, 1)';
                track.style.transform = `translateX(${currentTranslate}px)`;
                updateIndicators(currentIndex);
            });
        });
    }

    // ==========================================
    // 10. RESUME DOWNLOAD CONFETTI CELEBRATION (GOLDEN & SILVER)
    // ==========================================
    const resumeBtn = document.getElementById('resume-download-btn');
    const confettiCanvas = document.getElementById('confetti-canvas');

    if (resumeBtn && confettiCanvas) {
        const cCtx = confettiCanvas.getContext('2d');
        let confettis = [];
        let confettiAnimationId = null;

        const resizeConfettiCanvas = () => {
            confettiCanvas.width = window.innerWidth;
            confettiCanvas.height = window.innerHeight;
        };
        resizeConfettiCanvas();
        window.addEventListener('resize', resizeConfettiCanvas);

        class Confetti {
            constructor() {
                this.x = window.innerWidth / 2;
                this.y = window.innerHeight + 10;
                this.size = Math.random() * 6 + 4; // Slightly smaller
                // Elegant champagne gold, silver, metallic copper, and dark charcoal
                this.color = ['#c5a880', '#e5e5e7', '#8e8e93', '#121212', '#a88958'][Math.floor(Math.random() * 5)];
                
                // Explode velocity
                const angle = Math.PI + (Math.random() - 0.5) * (Math.PI / 3); // shoot upwards
                const speed = Math.random() * 10 + 8;
                this.vx = Math.cos(angle) * speed;
                this.vy = Math.sin(angle) * speed;
                
                this.gravity = 0.25;
                this.rotation = Math.random() * 360;
                this.rotationSpeed = (Math.random() - 0.5) * 6;
                this.opacity = 1;
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;
                this.vy += this.gravity;
                this.rotation += this.rotationSpeed;
                
                if (this.vy > 0) {
                    this.opacity -= 0.02;
                }
            }

            draw() {
                cCtx.save();
                cCtx.translate(this.x, this.y);
                cCtx.rotate(this.rotation * Math.PI / 180);
                cCtx.fillStyle = this.color;
                cCtx.globalAlpha = Math.max(this.opacity, 0);
                cCtx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
                cCtx.restore();
            }
        }

        const animateConfetti = () => {
            cCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
            
            confettis = confettis.filter(c => c.opacity > 0 && c.x >= 0 && c.x <= confettiCanvas.width);
            
            confettis.forEach(c => {
                c.update();
                c.draw();
            });

            if (confettis.length > 0) {
                confettiAnimationId = requestAnimationFrame(animateConfetti);
            } else {
                cancelAnimationFrame(confettiAnimationId);
                confettiAnimationId = null;
            }
        };

        const triggerConfetti = () => {
            confettis = [];
            // Spawn 80 confetti pieces (more subtle)
            for (let i = 0; i < 80; i++) {
                confettis.push(new Confetti());
            }
            if (!confettiAnimationId) {
                animateConfetti();
            }
        };

        resumeBtn.addEventListener('click', () => {
            if (resumeBtn.classList.contains('active')) return;

            resumeBtn.classList.add('active');
            const btnText = resumeBtn.querySelector('.btn-text');
            const originalHtml = resumeBtn.innerHTML;
            btnText.textContent = 'Generating PDF...';

            // Simulate file preparation and downloading sequence
            setTimeout(() => {
                btnText.textContent = 'Downloading...';
                
                setTimeout(() => {
                    resumeBtn.classList.remove('active');
                    btnText.textContent = 'Resume Downloaded!';
                    const icon = resumeBtn.querySelector('i');
                    if (icon) {
                        icon.className = 'fa-solid fa-circle-check';
                        icon.style.color = '#121212';
                    }

                    // Trigger the confetti splash
                    triggerConfetti();

                    // Restore initial text after 3s
                    setTimeout(() => {
                        resumeBtn.innerHTML = originalHtml;
                    }, 3000);

                }, 1000);
            }, 1000);
        });
    }

    // ==========================================
    // 11. INQUIRY FORM INTERACTIVE FEEDBACK
    // ==========================================
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const nameInput = document.getElementById('form-name');
            const emailInput = document.getElementById('form-email');
            const subjectInput = document.getElementById('form-subject');
            const msgInput = document.getElementById('form-message');

            const originalText = submitBtn.textContent;

            // Visual feedback loop
            submitBtn.textContent = 'Sending...';
            submitBtn.style.pointerEvents = 'none';

            setTimeout(() => {
                submitBtn.textContent = 'Message Submitted!';
                submitBtn.style.background = '#0066cc';
                submitBtn.style.borderColor = '#0066cc';
                submitBtn.style.color = '#ffffff';

                // Reset inputs
                nameInput.value = '';
                emailInput.value = '';
                subjectInput.value = '';
                msgInput.value = '';

                setTimeout(() => {
                    submitBtn.textContent = originalText;
                    submitBtn.style.pointerEvents = 'auto';
                    submitBtn.style.background = '';
                    submitBtn.style.borderColor = '';
                    submitBtn.style.color = '';
                }, 3000);

            }, 1500);
        });
    }
    // ==========================================
    // 12. 3D DEVICE SIMULATOR TILT & PARALLAX
    // ==========================================
    const heroRight = document.querySelector('.hero-right');
    const phoneMockup = document.getElementById('phone-mockup');
    const widgetNodes = document.querySelectorAll('.widget-node');

    if (heroRight && phoneMockup) {
        heroRight.addEventListener('mousemove', (e) => {
            const rect = heroRight.getBoundingClientRect();
            // Get normalized coordinates (-1 to 1) relative to center of container
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;

            // Maximum tilt angle (e.g. 15 degrees)
            const maxTilt = 15;
            const tiltX = -y * maxTilt;
            const tiltY = x * maxTilt;

            // Apply tilt transform to phone mockup
            phoneMockup.style.transform = `rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;

            // Move widget nodes based on their configured depth factors
            widgetNodes.forEach(node => {
                const depth = parseFloat(node.getAttribute('data-depth')) || 0.5;
                const moveX = x * depth * 50; // Move up to 25px
                const moveY = y * depth * 50;
                node.style.transform = `translate(${moveX}px, ${moveY}px)`;
            });
        });

        // Reset transforms when mouse leaves
        heroRight.addEventListener('mouseleave', () => {
            phoneMockup.style.transform = 'rotateX(0deg) rotateY(0deg)';
            widgetNodes.forEach(node => {
                node.style.transform = 'translate(0px, 0px)';
            });
        });
    }

    // ==========================================
    // 13. ABOUT TAB SWITCHER
    // ==========================================
    const tabButtons = document.querySelectorAll('.panel-tab-btn');
    const tabContents = document.querySelectorAll('.panel-content');

    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const target = btn.getAttribute('data-target');
            
            tabButtons.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            
            btn.classList.add('active');
            const targetPanel = document.getElementById(`tab-${target}`);
            if (targetPanel) {
                targetPanel.classList.add('active');
            }
        });
    });

    // ==========================================
    // 14. PHONE SCREEN NAVIGATOR (LIVE MINI PORTFOLIO APP)
    // ==========================================
    const phoneBtn = document.getElementById('phone-framework-btn');
    const phoneBackBtn = document.getElementById('phone-back-btn');
    const panelProfile = document.getElementById('panel-profile');
    const panelDemo = document.getElementById('panel-demo');

    if (phoneBtn && phoneBackBtn && panelProfile && panelDemo) {
        phoneBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            panelProfile.classList.add('slide-out');
            panelDemo.classList.add('slide-in');
        });

        phoneBackBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            panelProfile.classList.remove('slide-out');
            panelDemo.classList.remove('slide-in');
        });
    }

    // Mini App Bottom Navigation Tabs switching logic
    const appNavBtns = document.querySelectorAll('.app-nav-btn');
    const appTabContents = document.querySelectorAll('.app-tab-content');

    appNavBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const targetTab = btn.getAttribute('data-app-tab');
            
            appNavBtns.forEach(b => b.classList.remove('active'));
            appTabContents.forEach(c => c.classList.remove('active'));
            
            btn.classList.add('active');
            const targetPanel = document.getElementById(`app-tab-${targetTab}`);
            if (targetPanel) {
                targetPanel.classList.add('active');
            }
        });
    });
});

