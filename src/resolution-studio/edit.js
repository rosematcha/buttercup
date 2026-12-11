import { __ } from '@wordpress/i18n';
import {
	useBlockProps,
	useInnerBlocksProps,
	RichText,
} from '@wordpress/block-editor';

const ALLOWED_BLOCKS = [ 'buttercup/resolution' ];
const TEMPLATE = [ [ 'buttercup/resolution' ] ];

export default function Edit( { attributes, setAttributes } ) {
	const blockProps = useBlockProps( {
		className: 'buttercup-resolution-studio',
	} );
	const innerBlocksProps = useInnerBlocksProps(
		{ className: 'buttercup-resolution-studio__cards' },
		{ allowedBlocks: ALLOWED_BLOCKS, template: TEMPLATE }
	);

	return (
		<div { ...blockProps }>
			<RichText
				tagName="h3"
				className="buttercup-resolution-studio__name"
				value={ attributes.name }
				onChange={ ( name ) => setAttributes( { name } ) }
				placeholder={ __( 'Studio name', 'buttercup' ) }
				allowedFormats={ [] }
			/>
			<div { ...innerBlocksProps } />
		</div>
	);
}
