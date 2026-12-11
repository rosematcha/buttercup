/**
 * Format a whole-dollar amount for display, e.g. 1000 -> "$1,000".
 *
 * @param {number} amount Price in dollars.
 * @return {string} Formatted price, or an empty string when there is none.
 */
export function formatPrice( amount ) {
	const value = Math.round( Number( amount ) );
	if ( ! Number.isFinite( value ) || value <= 0 ) {
		return '';
	}
	return `$${ value.toLocaleString( 'en-US' ) }`;
}
