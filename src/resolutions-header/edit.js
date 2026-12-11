import { __ } from '@wordpress/i18n';
import { useBlockProps, RichText } from '@wordpress/block-editor';

export default function Edit( { attributes, setAttributes } ) {
	const blockProps = useBlockProps( {
		className: 'buttercup-resolutions-header',
	} );

	return (
		<div { ...blockProps }>
			<RichText
				tagName="h2"
				className="buttercup-resolutions-header__title"
				value={ attributes.title }
				onChange={ ( title ) => setAttributes( { title } ) }
				placeholder={ __( 'Title', 'buttercup' ) }
				allowedFormats={ [] }
			/>
			<RichText
				tagName="p"
				className="buttercup-resolutions-header__text"
				value={ attributes.text }
				onChange={ ( text ) => setAttributes( { text } ) }
				placeholder={ __( 'Text', 'buttercup' ) }
				allowedFormats={ [ 'core/bold', 'core/italic' ] }
			/>
		</div>
	);
}
