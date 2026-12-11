<?php
/**
 * Server rendering for the Resolution Card block.
 *
 * @package Buttercup
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Format a whole-dollar amount, e.g. 1000 becomes "$1,000".
 *
 * @param mixed $amount Price in dollars.
 * @return string Formatted price, or an empty string when there is none.
 */
function buttercup_format_resolution_price( $amount ) {
	$value = (int) round( (float) $amount );
	if ( $value <= 0 ) {
		return '';
	}
	return '$' . number_format( $value );
}

/**
 * Get a card's item name as plain text, keeping line breaks as spaces.
 *
 * @param array $attributes Block attributes.
 * @return string Item text with entities intact and no tags.
 */
function buttercup_resolution_item_text( $attributes ) {
	$item = isset( $attributes['item'] ) ? $attributes['item'] : '';
	return wp_kses( preg_replace( '/<br\s*\/?>/i', ' ', $item ), array() );
}

/**
 * Render the front of a card: the photo, or the item written on a sign.
 *
 * @param array $attributes Block attributes.
 * @return string Front-face inner HTML.
 */
function buttercup_render_resolution_photo( $attributes ) {
	$image_id = isset( $attributes['imageId'] ) ? (int) $attributes['imageId'] : 0;
	if ( $image_id ) {
		$image = wp_get_attachment_image(
			$image_id,
			'large',
			false,
			array(
				'class'   => 'buttercup-resolution__photo',
				'loading' => 'lazy',
				'sizes'   => '(max-width: 760px) 78vw, 33vw',
			)
		);
		if ( $image ) {
			return $image;
		}
	}
	return '<span class="buttercup-resolution__photo is-sign"><span class="buttercup-resolution__sign">' . buttercup_resolution_item_text( $attributes ) . '</span></span>';
}

/**
 * Render the give link, or nothing when the card is funded or has no URL.
 *
 * @param array    $attributes Block attributes.
 * @param WP_Block $block      Block instance, for the wall's donation URL.
 * @param string   $price      Formatted price.
 * @return string Link HTML.
 */
function buttercup_render_resolution_give( $attributes, $block, $price ) {
	$give_url = isset( $block->context['buttercup/giveUrl'] ) ? $block->context['buttercup/giveUrl'] : '';
	if ( ! empty( $attributes['funded'] ) || '' === $give_url ) {
		return '';
	}
	$label = '' === $price
		? __( 'Give', 'buttercup' )
		/* translators: %s: formatted price, e.g. $1,000 */
		: sprintf( __( 'Give %s', 'buttercup' ), $price );
	return '<a class="buttercup-resolution__give" href="' . esc_url( $give_url ) . '">' . esc_html( $label ) . '</a>';
}

/**
 * Render callback for the Resolution Card block.
 *
 * @param array    $attributes Block attributes.
 * @param string   $content    Unused; the block has no saved markup.
 * @param WP_Block $block      Block instance.
 * @return string Card HTML.
 */
function buttercup_render_resolution( $attributes, $content, $block ) {
	unset( $content );
	$funded = ! empty( $attributes['funded'] );
	$price  = buttercup_format_resolution_price( isset( $attributes['price'] ) ? $attributes['price'] : 0 );
	$item   = buttercup_resolution_item_text( $attributes );
	$note   = isset( $attributes['note'] ) ? $attributes['note'] : '';
	$stamp  = $funded ? '<span class="buttercup-resolution__stamp">' . esc_html__( 'Resolved!', 'buttercup' ) . '</span>' : '';

	$wrapper = get_block_wrapper_attributes(
		array( 'class' => 'buttercup-resolution' . ( $funded ? ' is-funded' : '' ) )
	);

	$front = '<div class="buttercup-resolution__face buttercup-resolution__front">'
		. buttercup_render_resolution_photo( $attributes )
		. $stamp
		. '<span class="buttercup-resolution__price">' . esc_html( $price ) . '</span>'
		. '</div>';

	$back = '<div class="buttercup-resolution__face buttercup-resolution__back">'
		. '<h4 class="buttercup-resolution__item">' . $item . '</h4>'
		. '<p class="buttercup-resolution__amount">' . esc_html( $price ) . '</p>'
		. ( '' !== $note ? '<p class="buttercup-resolution__note">' . wp_kses_post( $note ) . '</p>' : '' )
		. buttercup_render_resolution_give( $attributes, $block, $price )
		. '</div>';

	return '<div ' . $wrapper . '><div class="buttercup-resolution__inner">' . $front . $back . '</div></div>';
}
