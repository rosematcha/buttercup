/* global IntersectionObserver, ResizeObserver, Worker */
import { __, sprintf } from '@wordpress/i18n';

import { createBook } from './book';
import { createSheet } from './sheet';
import { toViews } from './views';

const NARROW = 600;

async function openPdf( url, signal ) {
	const { getDocument, PDFWorker } = await import(
		'pdfjs-dist/legacy/build/pdf.mjs'
	);
	if ( signal.aborted ) {
		throw signal.reason;
	}
	// Each viewer gets its own worker, so closing one never disturbs another.
	const port = new Worker(
		new URL( 'pdfjs-dist/legacy/build/pdf.worker.mjs', import.meta.url )
	);
	// Fetch only the pages being read; reports can be tens of megabytes.
	const task = getDocument( {
		url,
		worker: new PDFWorker( { port } ),
		disableAutoFetch: true,
		disableStream: true,
	} );
	signal.addEventListener( 'abort', () =>
		task.destroy().finally( () => port.terminate() )
	);
	const pdf = await task.promise;
	const sizes = await Promise.all(
		Array.from( { length: pdf.numPages }, async ( _, index ) =>
			( await pdf.getPage( index + 1 ) ).getViewport( { scale: 1 } )
		)
	);
	return { pdf, sizes };
}

function viewLabel( { first, last }, total ) {
	return first === last
		? /* translators: 1: page number, 2: number of pages. */
		  sprintf( __( 'Page %1$d of %2$d', 'buttercup' ), first, total )
		: sprintf(
				/* translators: 1: first page number, 2: last page number, 3: number of pages. */
				__( 'Pages %1$d–%2$d of %3$d', 'buttercup' ),
				first,
				last,
				total
		  );
}

/**
 * Build the elements for each view. Sheets share one scale, so a single page
 * takes up half the width of a spread.
 *
 * @param {Object}   pdf      Open pdf.js document.
 * @param {Array}    views    Views from toViews().
 * @param {Document} document Document that will hold the views.
 * @return {Array<Object>} Views with an element, a label, and paint and clear functions.
 */
function buildViews( pdf, views, document ) {
	const viewRatio = ( { sheets } ) =>
		sheets.reduce( ( sum, { ratio } ) => sum + ratio, 0 );
	const widest = Math.max( ...views.map( viewRatio ) );
	const total = views[ views.length - 1 ].last;

	return views.map( ( view ) => {
		const element = document.createElement( 'div' );
		element.className = 'buttercup-pdf__view';
		element.classList.toggle( 'is-spread', view.last > view.first );
		const sheets = view.sheets.map( ( data ) => {
			const sheet = createSheet( pdf, data, document );
			sheet.element.style.width = `${ ( 100 * data.ratio ) / widest }%`;
			element.append( sheet.element );
			return sheet;
		} );
		return {
			...view,
			element,
			label: viewLabel( view, total ),
			paint: () =>
				Promise.all( sheets.map( ( sheet ) => sheet.paint() ) ),
			clear: () => sheets.forEach( ( sheet ) => sheet.clear() ),
		};
	} );
}

function createScroll( stage, views ) {
	const near = new Set();
	const byElement = new Map( views.map( ( v ) => [ v.element, v ] ) );
	const observer = new IntersectionObserver(
		( entries ) =>
			entries.forEach( ( { target, isIntersecting } ) => {
				const view = byElement.get( target );
				near[ isIntersecting ? 'add' : 'delete' ]( view );
				view[ isIntersecting ? 'paint' : 'clear' ]();
			} ),
		{ rootMargin: '100% 0px' }
	);
	views.forEach( ( view ) => observer.observe( view.element ) );

	return {
		getPage: () => 1,
		repaint: () => near.forEach( ( view ) => view.paint() ),
		destroy: () => observer.disconnect(),
	};
}

/**
 * Turn a PDF Viewer block's download link into a viewer. If the PDF can't be
 * opened, the link is all that stays.
 *
 * @param {HTMLElement} root Block element holding the download link.
 * @return {Function} Removes the viewer.
 */
export function mountViewer( root ) {
	const document = root.ownerDocument;
	const stage = document.createElement( 'div' );
	stage.className = 'buttercup-pdf__stage is-loading';
	stage.textContent = __( 'Loading…', 'buttercup' );
	root.prepend( stage );

	const isNarrow = () => root.clientWidth < NARROW;
	let narrow = isNarrow();
	root.classList.toggle( 'is-narrow', narrow );
	let file, reader, observer;
	const controller = new AbortController();

	const build = () => {
		const page = reader?.getPage() ?? 1;
		reader?.destroy();
		narrow = isNarrow();
		root.classList.toggle( 'is-narrow', narrow );
		const views = buildViews(
			file.pdf,
			toViews( file.sizes, narrow ),
			document
		);
		stage.classList.remove( 'is-loading' );
		stage.replaceChildren( ...views.map( ( { element } ) => element ) );
		reader =
			root.dataset.layout === 'scroll'
				? createScroll( stage, views )
				: createBook( root, stage, views, page );
	};

	const destroy = () => {
		controller.abort();
		observer?.disconnect();
		reader?.destroy();
		stage.remove();
	};

	const start = async () => {
		if ( root.dataset.buildUrl ) {
			// eslint-disable-next-line camelcase, no-undef -- webpack's own name.
			__webpack_public_path__ = root.dataset.buildUrl;
		}
		file = await openPdf(
			root.querySelector( 'a' ).href,
			controller.signal
		);
		if ( controller.signal.aborted ) {
			return;
		}
		build();
		observer = new ResizeObserver( () =>
			isNarrow() === narrow ? reader.repaint() : build()
		);
		observer.observe( root );
	};
	start().catch( destroy );

	return destroy;
}
