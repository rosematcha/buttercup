import { __ } from '@wordpress/i18n';
import {
	useBlockProps,
	useInnerBlocksProps,
	InspectorControls,
} from '@wordpress/block-editor';
import { PanelBody, TextControl } from '@wordpress/components';

const ALLOWED_BLOCKS = [ 'buttercup/resolution-studio' ];
const TEMPLATE = [
	[ 'buttercup/resolution-studio' ],
	[ 'buttercup/resolution-studio' ],
	[ 'buttercup/resolution-studio' ],
];

export default function Edit( { attributes, setAttributes } ) {
	const blockProps = useBlockProps( { className: 'buttercup-resolutions' } );
	const innerBlocksProps = useInnerBlocksProps( blockProps, {
		allowedBlocks: ALLOWED_BLOCKS,
		template: TEMPLATE,
		orientation: 'horizontal',
	} );

	return (
		<>
			<InspectorControls>
				<PanelBody title={ __( 'Giving', 'buttercup' ) }>
					<TextControl
						__nextHasNoMarginBottom
						__next40pxDefaultSize
						type="url"
						label={ __( 'Donation page URL', 'buttercup' ) }
						help={ __(
							'Every card’s give button links here. Leave empty to hide the buttons.',
							'buttercup'
						) }
						value={ attributes.giveUrl }
						onChange={ ( giveUrl ) => setAttributes( { giveUrl } ) }
					/>
				</PanelBody>
			</InspectorControls>
			<div { ...innerBlocksProps } />
		</>
	);
}
