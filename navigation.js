// Navigation functionality for Vrindavan SEZ DST Playbook
// Adds Previous/Next buttons, keyboard navigation, and slide counter

document.addEventListener('DOMContentLoaded', function() {
    // Get current slide number from URL
    const currentPage = window.location.pathname.split('/').pop();
    const slideMatch = currentPage.match(/slide(\d+)\.html/);
    const currentSlide = slideMatch ? parseInt(slideMatch[1]) : 0;
    const totalSlides = 9;

    // Create navigation container
    const navContainer = document.createElement('div');
    navContainer.className = 'slide-navigation';
    navContainer.innerHTML = `
        <div class="nav-controls">
            <button id="homeBtn" class="nav-btn home-btn" title="Back to Home">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                    <polyline points="9 22 9 12 15 12 15 22"></polyline>
                </svg>
                Home
            </button>

            <div class="nav-center">
                <button id="prevBtn" class="nav-btn prev-btn" ${currentSlide <= 1 ? 'disabled' : ''}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="15 18 9 12 15 6"></polyline>
                    </svg>
                    Previous
                </button>

                <span class="slide-counter">Slide ${currentSlide} of ${totalSlides}</span>

                <button id="nextBtn" class="nav-btn next-btn" ${currentSlide >= totalSlides ? 'disabled' : ''}>
                    Next
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="9 18 15 12 9 6"></polyline>
                    </svg>
                </button>
            </div>
        </div>
    `;

    // Append to body
    document.body.appendChild(navContainer);

    // Navigation functions
    function goToHome() {
        window.location.href = 'index.html';
    }

    function goToPrevSlide() {
        if (currentSlide > 1) {
            window.location.href = `slide${currentSlide - 1}.html`;
        }
    }

    function goToNextSlide() {
        if (currentSlide < totalSlides) {
            window.location.href = `slide${currentSlide + 1}.html`;
        }
    }

    // Button event listeners
    document.getElementById('homeBtn').addEventListener('click', goToHome);
    document.getElementById('prevBtn').addEventListener('click', goToPrevSlide);
    document.getElementById('nextBtn').addEventListener('click', goToNextSlide);

    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowLeft') {
            goToPrevSlide();
        } else if (e.key === 'ArrowRight') {
            goToNextSlide();
        } else if (e.key === 'Home' || e.key === 'Escape') {
            goToHome();
        }
    });

    // Add CSS for navigation
    const style = document.createElement('style');
    style.textContent = `
        .slide-navigation {
            position: fixed;
            bottom: 0;
            left: 0;
            right: 0;
            background: white;
            box-shadow: 0 -5px 20px rgba(0,0,0,0.1);
            padding: 20px;
            z-index: 9999;
        }

        .nav-controls {
            max-width: 1200px;
            margin: 0 auto;
            display: flex;
            align-items: center;
            justify-content: space-between;
        }

        .nav-center {
            display: flex;
            align-items: center;
            gap: 20px;
        }

        .nav-btn {
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 12px 24px;
            border: 2px solid #C5A059;
            background: white;
            color: #C5A059;
            font-family: 'Montserrat', sans-serif;
            font-size: 14px;
            font-weight: 600;
            border-radius: 8px;
            cursor: pointer;
            transition: all 0.3s ease;
        }

        .nav-btn:hover:not(:disabled) {
            background: linear-gradient(135deg, #C5A059 0%, #D4AF37 100%);
            color: white;
            transform: translateY(-2px);
            box-shadow: 0 5px 15px rgba(197, 160, 89, 0.3);
        }

        .nav-btn:disabled {
            opacity: 0.3;
            cursor: not-allowed;
        }

        .nav-btn svg {
            width: 20px;
            height: 20px;
        }

        .home-btn {
            background: linear-gradient(135deg, #C5A059 0%, #D4AF37 100%);
            color: white;
        }

        .home-btn:hover {
            background: linear-gradient(135deg, #D4AF37 0%, #C5A059 100%);
        }

        .slide-counter {
            font-family: 'Montserrat', sans-serif;
            font-size: 14px;
            font-weight: 600;
            color: #666;
            padding: 0 15px;
        }

        @media (max-width: 768px) {
            .nav-controls {
                flex-direction: column;
                gap: 15px;
            }

            .nav-center {
                width: 100%;
                justify-content: space-between;
            }

            .nav-btn {
                padding: 10px 16px;
                font-size: 12px;
            }

            .slide-counter {
                font-size: 12px;
            }
        }

        /* Add padding to body to prevent content being hidden behind nav */
        body {
            padding-bottom: 100px;
        }
    `;
    document.head.appendChild(style);
});