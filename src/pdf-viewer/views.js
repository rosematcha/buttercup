/**
 * Split a PDF into sheets. A page about twice as wide as the cover is a
 * ready-made spread: it holds two printed pages, and is halved for narrow screens.
 *
 * @param {Array<{width: number, height: number}>} sizes  Size of each PDF page.
 * @param {boolean}                                narrow Whether to show one printed page at a time.
 * @return {Array<Object>} Sheets with their PDF page, side, shape, and printed page count.
 */
function toSheets( sizes, narrow ) {
	return sizes.flatMap( ( { width, height }, index ) => {
		const page = index + 1;
		const ratio = width / height;
		const isSpread = Math.abs( width / sizes[ 0 ].width - 2 ) < 0.2;
		if ( isSpread && narrow ) {
			return [ 'left', 'right' ].map( ( side ) => ( {
				page,
				side,
				ratio: ratio / 2,
				count: 1,
			} ) );
		}
		return { page, side: 'whole', ratio, count: isSpread ? 2 : 1 };
	} );
}

function isSinglePortrait( sheet ) {
	return !! sheet && sheet.count === 1 && sheet.ratio < 1;
}

/**
 * Group a PDF's pages into what is shown together. Like a printed book, the
 * cover stands alone and the pages after it face each other.
 *
 * @param {Array<{width: number, height: number}>} sizes  Size of each PDF page.
 * @param {boolean}                                narrow Whether to show one printed page at a time.
 * @return {Array<{first: number, last: number, sheets: Array}>} Views, with printed page numbers.
 */
export function toViews( sizes, narrow ) {
	const sheets = toSheets( sizes, narrow );
	const views = [];
	let first = 1;

	for ( let i = 0; i < sheets.length;  ) {
		const isPair =
			! narrow &&
			i > 0 &&
			isSinglePortrait( sheets[ i ] ) &&
			isSinglePortrait( sheets[ i + 1 ] );
		const group = sheets.slice( i, i + ( isPair ? 2 : 1 ) );
		const count = group.reduce( ( sum, sheet ) => sum + sheet.count, 0 );
		views.push( { first, last: first + count - 1, sheets: group } );
		first += count;
		i += group.length;
	}
	return views;
}
