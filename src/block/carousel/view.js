
/**
 * Frontend JavaScript for Carousel de Imagens 2025
 * Handles carousel navigation and autoplay on the frontend
 */

( function () {
	'use strict';

	function initCarousel( carouselElement ) {
		const track = carouselElement.querySelector( '.carousel-track' );
		const prevButton = carouselElement.querySelector( '.carousel-nav-prev' );
		const nextButton = carouselElement.querySelector( '.carousel-nav-next' );
		const dots = carouselElement.querySelectorAll( '.carousel-dot' );
		
		const autoplay = carouselElement.dataset.autoplay === 'true';
		const autoplaySpeed = parseInt( carouselElement.dataset.autoplaySpeed, 10 ) || 3000;
		const totalSlides = dots.length;
		
		let currentIndex = 0;
		let autoplayInterval = null;

		function goToSlide( index ) {
			if ( index < 0 ) {
				currentIndex = totalSlides - 1;
			} else if ( index >= totalSlides ) {
				currentIndex = 0;
			} else {
				currentIndex = index;
			}

			track.style.transform = `translateX(-${ currentIndex * 100 }%)`;

			// Update dots
			dots.forEach( ( dot, i ) => {
				if ( i === currentIndex ) {
					dot.classList.add( 'active' );
					dot.setAttribute( 'aria-current', 'true' );
				} else {
					dot.classList.remove( 'active' );
					dot.removeAttribute( 'aria-current' );
				}
			} );

			// Reset autoplay timer
			if ( autoplay ) {
				resetAutoplay();
			}
		}

		function goToNext() {
			goToSlide( currentIndex + 1 );
		}

		function goToPrevious() {
			goToSlide( currentIndex - 1 );
		}

		function startAutoplay() {
			if ( autoplay && totalSlides > 1 ) {
				autoplayInterval = setInterval( goToNext, autoplaySpeed );
			}
		}

		function stopAutoplay() {
			if ( autoplayInterval ) {
				clearInterval( autoplayInterval );
				autoplayInterval = null;
			}
		}

		function resetAutoplay() {
			stopAutoplay();
			startAutoplay();
		}

		// Event listeners
		if ( prevButton ) {
			prevButton.addEventListener( 'click', goToPrevious );
		}

		if ( nextButton ) {
			nextButton.addEventListener( 'click', goToNext );
		}

		dots.forEach( ( dot, index ) => {
			dot.addEventListener( 'click', () => goToSlide( index ) );
		} );

		// Keyboard navigation
		carouselElement.addEventListener( 'keydown', ( e ) => {
			if ( e.key === 'ArrowLeft' ) {
				e.preventDefault();
				goToPrevious();
			} else if ( e.key === 'ArrowRight' ) {
				e.preventDefault();
				goToNext();
			}
		} );

		// Pause autoplay on hover
		carouselElement.addEventListener( 'mouseenter', stopAutoplay );
		carouselElement.addEventListener( 'mouseleave', () => {
			if ( autoplay ) {
				startAutoplay();
			}
		} );

		// Pause autoplay when tab is not visible
		document.addEventListener( 'visibilitychange', () => {
			if ( document.hidden ) {
				stopAutoplay();
			} else if ( autoplay ) {
				startAutoplay();
			}
		} );

		// Touch/swipe support
		let touchStartX = 0;
		let touchEndX = 0;

		carouselElement.addEventListener( 'touchstart', ( e ) => {
			touchStartX = e.changedTouches[ 0 ].screenX;
		}, { passive: true } );

		carouselElement.addEventListener( 'touchend', ( e ) => {
			touchEndX = e.changedTouches[ 0 ].screenX;
			handleSwipe();
		}, { passive: true } );

		function handleSwipe() {
			const swipeThreshold = 50;
			const diff = touchStartX - touchEndX;

			if ( Math.abs( diff ) > swipeThreshold ) {
				if ( diff > 0 ) {
					goToNext();
				} else {
					goToPrevious();
				}
			}
		}

		// Initialize
		goToSlide( 0 );
		startAutoplay();

		// Cleanup on unload
		window.addEventListener( 'beforeunload', stopAutoplay );
	}

	// Initialize all carousels on the page
	function initAllCarousels() {
		const carousels = document.querySelectorAll( '.carousel-de-imagens-2025 .carousel-container' );
		carousels.forEach( initCarousel );
	}

	// Run on DOM ready
	if ( document.readyState === 'loading' ) {
		document.addEventListener( 'DOMContentLoaded', initAllCarousels );
	} else {
		initAllCarousels();
	}

	// Re-initialize on dynamic content load (for block themes)
	if ( window.MutationObserver ) {
		const observer = new MutationObserver( ( mutations ) => {
			mutations.forEach( ( mutation ) => {
				mutation.addedNodes.forEach( ( node ) => {
					if ( node.nodeType === 1 && node.querySelector ) {
						const newCarousels = node.querySelectorAll( '.carousel-de-imagens-2025 .carousel-container' );
						newCarousels.forEach( initCarousel );
					}
				} );
			} );
		} );

		observer.observe( document.body, {
			childList: true,
			subtree: true,
		} );
	}
}() );
