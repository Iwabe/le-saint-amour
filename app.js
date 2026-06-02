/**
 * Le Saint Amour - Website Interactive Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. Navigation & Scroll Effects
    // ==========================================
    const header = document.querySelector('.main-header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // ==========================================
    // 2. Mobile Menu Toggle
    // ==========================================
    const mobileToggle = document.querySelector('.mobile-nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link, .btn-nav-reserve');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            mobileToggle.classList.toggle('open');
            navMenu.classList.toggle('open');
        });

        // Close menu when clicking a link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileToggle.classList.remove('open');
                navMenu.classList.remove('open');
            });
        });
    }

    // ==========================================
    // 3. Interactive Menu Tabs (La Carte)
    // ==========================================
    const tabBtns = document.querySelectorAll('.tab-btn');
    const menuGrids = document.querySelectorAll('.menu-grid');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetCategory = btn.getAttribute('data-tab');

            // Remove active states
            tabBtns.forEach(b => b.classList.remove('active'));
            menuGrids.forEach(grid => grid.classList.remove('active'));

            // Add active state to clicked button
            btn.classList.add('active');

            // Show matching grid
            const matchingGrid = document.getElementById(`grid-${targetCategory}`);
            if (matchingGrid) {
                matchingGrid.classList.add('active');
            }
        });
    });

    // ==========================================
    // 4. Interactive Gallery Lightbox
    // ==========================================
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.innerHTML = `
        <div class="lightbox-content">
            <span class="lightbox-close">&times;</span>
            <img class="lightbox-img" src="" alt="Aperçu">
            <div class="lightbox-caption"></div>
        </div>
    `;
    document.body.appendChild(lightbox);

    const lightboxImg = lightbox.querySelector('.lightbox-img');
    const lightboxCaption = lightbox.querySelector('.lightbox-caption');
    const lightboxClose = lightbox.querySelector('.lightbox-close');

    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            const subText = item.querySelector('.gallery-overlay-sub').textContent;
            const titleText = item.querySelector('.gallery-overlay-title').textContent;
            
            lightboxImg.src = img.src;
            lightboxCaption.textContent = `${subText} — ${titleText}`;
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden'; // Stop page scrolling
        });
    });

    const closeLightbox = () => {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    };

    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) {
            closeLightbox();
        }
    });

    // ==========================================
    // 5. Booking Form Handling
    // ==========================================
    const bookingForm = document.getElementById('reservation-form');
    const bookingCard = document.querySelector('.booking-card');
    
    if (bookingForm && bookingCard) {
        // Set minimum date to today
        const dateInput = document.getElementById('date');
        if (dateInput) {
            const today = new Date().toISOString().split('T')[0];
            dateInput.min = today;
        }

        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Gather form data
            const name = document.getElementById('name').value;
            const dateVal = document.getElementById('date').value;
            const timeVal = document.getElementById('time').value;
            const guestsVal = document.getElementById('guests').value;
            
            // Format French date
            let formattedDate = dateVal;
            try {
                const parts = dateVal.split('-');
                if (parts.length === 3) {
                    formattedDate = `${parts[2]}/${parts[1]}/${parts[0]}`;
                }
            } catch (err) {}

            // Disable submit button and show loading state
            const submitBtn = bookingForm.querySelector('.btn-submit');
            const originalBtnText = submitBtn.textContent;
            submitBtn.disabled = true;
            submitBtn.textContent = 'Vérification des disponibilités...';

            // Simulate API request (1.5s delay)
            setTimeout(() => {
                // Generate a random 6-character reservation code
                const resCode = Math.random().toString(36).substring(2, 8).toUpperCase();
                
                // Construct beautiful success HTML
                const successHTML = `
                    <div class="success-message" style="display: block;">
                        <div class="success-icon">✓</div>
                        <h3 class="success-title">Demande Reçue, ${name} !</h3>
                        <p class="success-text">
                            Votre demande de réservation pour <strong>${guestsVal} personnes</strong> le <strong>${formattedDate}</strong> à <strong>${timeVal}</strong> a bien été enregistrée.
                        </p>
                        <div class="booking-rules-notice" style="text-align: left; margin: 1.5rem 0;">
                            <div>Code de demande : <strong>#${resCode}</strong></div>
                            <div>Un e-mail de confirmation vient de vous être envoyé.</div>
                            <div style="margin-top: 0.5rem; font-size: 0.78rem;">
                                * Rappel : La salle étant intime (26 couverts), notre équipe validera définitivement votre réservation par téléphone ou e-mail d'ici quelques minutes.
                            </div>
                        </div>
                        <button class="btn-submit" id="btn-back-to-form" style="width: auto; padding: 0.75rem 2rem;">Faire une autre demande</button>
                    </div>
                `;
                
                // Cache the form elements to recover later if needed
                const originalFormHTML = bookingForm.outerHTML;
                const formHeader = bookingCard.querySelector('.booking-card > h3');
                const formDesc = bookingCard.querySelector('.booking-card > p');
                
                // Hide header and original form
                if (formHeader) formHeader.style.display = 'none';
                if (formDesc) formDesc.style.display = 'none';
                bookingForm.style.display = 'none';
                
                // Append success content to card
                const successContainer = document.createElement('div');
                successContainer.id = 'success-container';
                successContainer.innerHTML = successHTML;
                bookingCard.appendChild(successContainer);
                
                // Setup back button
                document.getElementById('btn-back-to-form').addEventListener('click', () => {
                    successContainer.remove();
                    if (formHeader) formHeader.style.display = '';
                    if (formDesc) formDesc.style.display = '';
                    bookingForm.style.display = '';
                    bookingForm.reset();
                    submitBtn.disabled = false;
                    submitBtn.textContent = originalBtnText;
                });
                
            }, 1500);
        });
    }

    // ==========================================
    // 6. Scroll Reveal Animation
    // ==========================================
    const revealElements = document.querySelectorAll('.reveal');
    
    const checkReveal = () => {
        const triggerBottom = window.innerHeight * 0.85;
        
        revealElements.forEach(el => {
            const elTop = el.getBoundingClientRect().top;
            
            if (elTop < triggerBottom) {
                el.classList.add('active');
            }
        });
    };
    
    // Initial check and register scroll listener
    checkReveal();
    window.addEventListener('scroll', checkReveal);
});
