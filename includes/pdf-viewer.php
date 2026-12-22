<?php
/**
 * Server rendering for the PDF Viewer block.
 *
 * @package Buttercup
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Tell the viewer where the build folder is. The script can't rely on its own
 * address, because caching plugins copy it elsewhere without its other files.
 *
 * @param array  $attributes Unused; the saved markup holds everything.
 * @param string $content    Saved block markup.
 * @return string Block markup with the build folder's URL.
 */
function buttercup_render_pdf_viewer( $attributes, $content ) {
	unset( $attributes );
	$url = plugins_url( 'build/', BUTTERCUP_PLUGIN_FILE );
	return str_replace( ' data-layout="', ' data-build-url="' . esc_url( $url ) . '" data-layout="', $content );
}
