import { mountViewer } from './viewer';

function init() {
	document.querySelectorAll( '.buttercup-pdf' ).forEach( mountViewer );
}

if ( document.readyState === 'loading' ) {
	document.addEventListener( 'DOMContentLoaded', init );
} else {
	init();
}
