/**
 * Flip a resolution card on tap. Hover and keyboard focus flip it with CSS.
 *
 * @param {HTMLElement} card  The card element.
 * @param {Event}       event The click event.
 */
function toggleCard( card, event ) {
	if ( ! event.target.closest( 'a' ) ) {
		card.classList.toggle( 'is-flipped' );
	}
}

function init() {
	// Devices that can hover flip on hover; a click there would leave the card stuck.
	if ( window.matchMedia( '(hover: hover)' ).matches ) {
		return;
	}
	document.querySelectorAll( '.buttercup-resolution' ).forEach( ( card ) => {
		card.addEventListener( 'click', ( event ) =>
			toggleCard( card, event )
		);
	} );
}

if ( document.readyState === 'loading' ) {
	document.addEventListener( 'DOMContentLoaded', init );
} else {
	init();
}
