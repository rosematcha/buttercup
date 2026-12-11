/**
 * Flip a resolution card on tap or click. Hover flips it with CSS alone.
 *
 * @param {HTMLElement} card  The card element.
 * @param {Event}       event The click event.
 */
function toggleCard( card, event ) {
	if ( event.target.closest( 'a' ) ) {
		return;
	}
	const flipped = card.classList.toggle( 'is-flipped' );
	card.querySelector( '.buttercup-resolution__front' )?.setAttribute(
		'aria-expanded',
		String( flipped )
	);
}

document.addEventListener( 'DOMContentLoaded', () => {
	document.querySelectorAll( '.buttercup-resolution' ).forEach( ( card ) => {
		card.addEventListener( 'click', ( event ) =>
			toggleCard( card, event )
		);
	} );
} );
