import { __ } from '@wordpress/i18n';

const SWIPE = 40;
const CHEVRONS = { previous: 'M11 3 5 9l6 6', next: 'm7 3 6 6-6 6' };

function createButton( document, direction, label ) {
	const button = document.createElement( 'button' );
	button.type = 'button';
	button.className = `buttercup-pdf__turn is-${ direction }`;
	button.innerHTML = `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="${ CHEVRONS[ direction ] }"/></svg><span></span>`;
	button.lastChild.textContent = label;
	return button;
}

/**
 * Turn pages by swiping. The page follows the finger. When the reader has
 * pinched in, dragging moves around the page instead.
 *
 * @param {HTMLElement} stage  Element holding the views.
 * @param {Function}    turn   Called with 1 for next or -1 for previous.
 * @param {AbortSignal} signal Removes the listeners when aborted.
 */
function listenForSwipes( stage, turn, signal ) {
	let start = null;
	const isZoomed = () => window.visualViewport?.scale > 1.01;
	const end = () => {
		start = null;
		stage.style.removeProperty( '--drag' );
	};

	stage.addEventListener(
		'pointerdown',
		( event ) => {
			end();
			const canSwipe =
				event.isPrimary &&
				event.pointerType === 'touch' &&
				! isZoomed();
			start = canSwipe ? event.clientX : null;
		},
		{ signal }
	);
	stage.addEventListener(
		'pointermove',
		( event ) => {
			if ( start !== null && event.isPrimary ) {
				const drag = event.clientX - start;
				stage.style.setProperty( '--drag', `${ drag }px` );
			}
		},
		{ signal }
	);
	stage.addEventListener(
		'pointerup',
		( event ) => {
			if ( ! event.isPrimary ) {
				return;
			}
			const drag = start === null ? 0 : event.clientX - start;
			end();
			if ( Math.abs( drag ) > SWIPE ) {
				turn( drag < 0 ? 1 : -1 );
			}
		},
		{ signal }
	);
	stage.addEventListener( 'pointercancel', end, { signal } );
	window.visualViewport?.addEventListener(
		'resize',
		() => stage.classList.toggle( 'is-zoomed', isZoomed() ),
		{ signal }
	);
}

/**
 * Show one view at a time. The views on either side are painted ahead, so a
 * turn swaps them at once.
 *
 * @param {HTMLElement} root  Block element.
 * @param {HTMLElement} stage Element holding the views.
 * @param {Array}       views Built views.
 * @param {number}      page  Printed page to open at, kept until the reader turns.
 * @return {{getPage: Function, repaint: Function, destroy: Function}} The book.
 */
export function createBook( root, stage, views, page ) {
	const document = root.ownerDocument;
	const controller = new AbortController();
	const { signal } = controller;
	const previous = createButton(
		document,
		'previous',
		__( 'Previous', 'buttercup' )
	);
	const next = createButton( document, 'next', __( 'Next', 'buttercup' ) );
	const label = document.createElement( 'span' );
	label.className = 'buttercup-pdf__pages';
	label.setAttribute( 'aria-live', 'polite' );
	stage.after( previous, label, next );

	let current = views.findIndex( ( { last } ) => last >= page );

	const repaint = async () => {
		const shown = current;
		await views[ shown ].paint();
		if ( shown === current ) {
			views[ shown + 1 ]?.paint();
			views[ shown - 1 ]?.paint();
		}
	};

	const show = () => {
		views.forEach( ( view, index ) => {
			view.element.classList.toggle( 'is-current', index === current );
			if ( Math.abs( index - current ) > 1 ) {
				view.clear();
			}
		} );
		label.textContent = views[ current ].label;
		// Not `disabled`, which would drop keyboard focus at the last page.
		previous.setAttribute( 'aria-disabled', current === 0 );
		next.setAttribute( 'aria-disabled', current === views.length - 1 );
		repaint();
	};

	const turn = ( step ) => {
		if ( ! views[ current + step ] ) {
			return;
		}
		current += step;
		page = views[ current ].first;
		stage.dataset.turn = step > 0 ? 'next' : 'previous';
		show();
	};

	previous.addEventListener( 'click', () => turn( -1 ), { signal } );
	next.addEventListener( 'click', () => turn( 1 ), { signal } );
	root.addEventListener(
		'keydown',
		( { key } ) => {
			const step = { ArrowLeft: -1, ArrowRight: 1 }[ key ];
			if ( step ) {
				turn( step );
			}
		},
		{ signal }
	);
	listenForSwipes( stage, turn, signal );
	show();

	return {
		getPage: () => page,
		repaint,
		destroy() {
			controller.abort();
			[ previous, label, next ].forEach( ( el ) => el.remove() );
		},
	};
}
