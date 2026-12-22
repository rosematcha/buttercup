/**
 * Draw one sheet of a PDF, keeping its text inside the canvas for screen readers.
 *
 * @param {Object}      pdf      Open pdf.js document.
 * @param {Object}      sheet    Sheet from toViews().
 * @param {number}      width    Canvas width in device pixels.
 * @param {Document}    document Document that will hold the canvas.
 * @param {AbortSignal} signal   Stops the drawing when aborted.
 * @return {Promise<HTMLCanvasElement>} The finished canvas.
 */
async function drawSheet( pdf, sheet, width, document, signal ) {
	const page = await pdf.getPage( sheet.page );
	if ( signal.aborted ) {
		throw signal.reason;
	}
	const size = page.getViewport( { scale: 1 } );
	const isHalf = sheet.side !== 'whole';
	const viewport = page.getViewport( {
		scale: ( width * ( isHalf ? 2 : 1 ) ) / size.width,
		offsetX: sheet.side === 'right' ? -width : 0,
	} );

	const canvas = document.createElement( 'canvas' );
	canvas.width = width;
	canvas.height = Math.round( viewport.height );
	const task = page.render( {
		canvasContext: canvas.getContext( '2d' ),
		viewport,
	} );
	signal.addEventListener( 'abort', () => task.cancel() );
	await task.promise;

	const middle = size.width / 2;
	canvas.textContent = ( await page.getTextContent() ).items
		.filter(
			( { transform } ) =>
				! isHalf ||
				transform[ 4 ] >= middle === ( sheet.side === 'right' )
		)
		.map( ( { str } ) => str )
		.join( ' ' );
	return canvas;
}

/**
 * Create a blank sheet that can be painted when needed and cleared to free memory.
 *
 * @param {Object}   pdf      Open pdf.js document.
 * @param {Object}   sheet    Sheet from toViews().
 * @param {Document} document Document that will hold the sheet.
 * @return {{element: HTMLElement, paint: Function, clear: Function}} The sheet.
 */
export function createSheet( pdf, sheet, document ) {
	const element = document.createElement( 'div' );
	element.className = 'buttercup-pdf__sheet';
	element.style.aspectRatio = sheet.ratio;
	let painted = 0;
	let drawing = new AbortController();

	return {
		element,
		async paint() {
			const pixels = Math.min( window.devicePixelRatio, 3 );
			const width = Math.round( element.clientWidth * pixels );
			if ( ! width || width === painted ) {
				return;
			}
			painted = width;
			drawing.abort();
			drawing = new AbortController();
			const { signal } = drawing;
			try {
				const canvas = await drawSheet(
					pdf,
					sheet,
					width,
					document,
					signal
				);
				if ( ! signal.aborted ) {
					element.replaceChildren( canvas );
				}
			} catch {
				// Stopped, or a damaged page: the sheet stays as it is.
			}
		},
		clear() {
			painted = 0;
			drawing.abort();
			element.replaceChildren();
		},
	};
}
