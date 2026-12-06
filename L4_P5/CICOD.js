
document.addEventListener('DOMContentLoaded', function () {

    const track = document.getElementById('programmeTrack');
    const viewport = document.getElementById('programmeViewport');

    const nextBtn = document.getElementById('programmeNext');
    const prevBtn = document.getElementById('programmePrev');

    // Check whether the carousel exists in the current HTML pagea
    if (!track || !viewport || !nextBtn || !prevBtn) {
        return;
    }

    // Keep the original four cards
    const originalCards = Array.from(track.children);

    let visibleCards = 3;
    let currentIndex = 3;
    let autoSlide;

    // Determine how many cards fit on the screen
    function getVisibleCards() {

        if (window.innerWidth <= 575.98) {
            return 1;
        }

        if (window.innerWidth <= 991.98) {
            return 2;
        }

        return 3;
    }

    // Position the moving track
    function updatePosition(animate = true) {

        const card = track.children[currentIndex];

        if (!card) return;

        const cardWidth = card.getBoundingClientRect().width;

        const gap = parseFloat(
            getComputedStyle(track).gap
        ) || 0;

        track.style.transition = animate
            ? 'transform 0.6s ease'
            : 'none';

        const distance = currentIndex * (cardWidth + gap);

        track.style.transform =
            `translateX(-${distance}px)`;

        if (!animate) {
            track.offsetHeight;
            track.style.transition = 'transform 0.6s ease';
        }
    }


    // Create the looping carousel
    function buildCarousel() {

        visibleCards = Math.min(
            getVisibleCards(),
            originalCards.length
        );

        track.innerHTML = '';

        // Copy the last cards to the beginning
        const beforeCards = originalCards
            .slice(-visibleCards)
            .map(card => card.cloneNode(true));

        // Copy the first cards to the end
        const afterCards = originalCards
            .slice(0, visibleCards)
            .map(card => card.cloneNode(true));

        // Arrange cloned and original cards
        track.append(
            ...beforeCards,
            ...originalCards,
            ...afterCards
        );

        currentIndex = visibleCards;

        track.dataset.moving = 'false';

        updatePosition(false);
    }


    // Move one card at a time
    function moveCarousel(direction) {

        if (track.dataset.moving === 'true') {
            return;
        }

        track.dataset.moving = 'true';

        currentIndex += direction;

        updatePosition(true);
    }


    // Reset position when the carousel loops
    track.addEventListener('transitionend', function (event) {

        if (event.propertyName !== 'transform') {
            return;
        }

        const totalCards = originalCards.length;

        if (currentIndex >= totalCards + visibleCards) {

            currentIndex = visibleCards;

            updatePosition(false);

        } else if (currentIndex < visibleCards) {

            currentIndex += totalCards;

            updatePosition(false);
        }

        track.dataset.moving = 'false';

    });


    // Next and Previous buttons
    nextBtn.addEventListener('click', function () {

        moveCarousel(1);
        restartAutoSlide();

    });

    prevBtn.addEventListener('click', function () {

        moveCarousel(-1);
        restartAutoSlide();

    });


    // Automatic sliding
    function startAutoSlide() {

        clearInterval(autoSlide);

        autoSlide = setInterval(function () {

            moveCarousel(1);

        }, 4500);

    }


    function stopAutoSlide() {

        clearInterval(autoSlide);

    }


    function restartAutoSlide() {

        stopAutoSlide();
        startAutoSlide();

    }


    // Pause when the mouse is over the carousel
    viewport.addEventListener('mouseenter', stopAutoSlide);

    viewport.addEventListener('mouseleave', startAutoSlide);

    viewport.addEventListener('focusin', stopAutoSlide);

    viewport.addEventListener('focusout', startAutoSlide);


    // Recalculate card positions when screen resizes
    let resizeTimer;

    window.addEventListener('resize', function () {

        clearTimeout(resizeTimer);

        resizeTimer = setTimeout(function () {

            stopAutoSlide();

            buildCarousel();

            startAutoSlide();

        }, 150);

    });


    // Start the carousel
    buildCarousel();

    startAutoSlide();0

});
