import { __ } from '@wordpress/i18n';
import {
	useBlockProps,
	BlockControls,
	InspectorControls,
	MediaPlaceholder,
	MediaReplaceFlow,
} from '@wordpress/block-editor';
import { PanelBody, SelectControl } from '@wordpress/components';
import { useEffect, useRef } from '@wordpress/element';

import { mountViewer } from './viewer';

const PDF_TYPES = [ 'application/pdf' ];

function Preview( { url, layout } ) {
	const ref = useRef();
	useEffect( () => mountViewer( ref.current ), [] );

	return (
		<div ref={ ref } className="buttercup-pdf" data-layout={ layout }>
			<a
				className="buttercup-pdf__download wp-element-button"
				href={ url }
				onClick={ ( event ) => event.preventDefault() }
			>
				Download
			</a>
		</div>
	);
}

export default function Edit( { attributes, setAttributes } ) {
	const { id, url, layout } = attributes;
	const blockProps = useBlockProps();
	const onSelect = ( media ) =>
		setAttributes( { id: media.id, url: media.url } );

	if ( ! url ) {
		return (
			<div { ...blockProps }>
				<MediaPlaceholder
					icon="book-alt"
					labels={ { title: __( 'PDF Viewer', 'buttercup' ) } }
					accept="application/pdf"
					allowedTypes={ PDF_TYPES }
					onSelect={ onSelect }
				/>
			</div>
		);
	}

	return (
		<div { ...blockProps }>
			<BlockControls group="other">
				<MediaReplaceFlow
					mediaId={ id }
					mediaURL={ url }
					accept="application/pdf"
					allowedTypes={ PDF_TYPES }
					onSelect={ onSelect }
				/>
			</BlockControls>
			<InspectorControls>
				<PanelBody title={ __( 'Settings', 'buttercup' ) }>
					<SelectControl
						__nextHasNoMarginBottom
						__next40pxDefaultSize
						label={ __( 'Layout', 'buttercup' ) }
						value={ layout }
						options={ [
							{ label: __( 'Book', 'buttercup' ), value: 'book' },
							{
								label: __( 'Scroll', 'buttercup' ),
								value: 'scroll',
							},
						] }
						onChange={ ( value ) =>
							setAttributes( { layout: value } )
						}
					/>
				</PanelBody>
			</InspectorControls>
			<Preview key={ layout + url } url={ url } layout={ layout } />
		</div>
	);
}
