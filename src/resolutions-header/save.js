import { useBlockProps, RichText } from '@wordpress/block-editor';

export default function save( { attributes } ) {
	const blockProps = useBlockProps.save( {
		className: 'buttercup-resolutions-header',
	} );

	return (
		<div { ...blockProps }>
			<RichText.Content
				tagName="h2"
				className="buttercup-resolutions-header__title"
				value={ attributes.title }
			/>
			{ attributes.text && (
				<RichText.Content
					tagName="p"
					className="buttercup-resolutions-header__text"
					value={ attributes.text }
				/>
			) }
		</div>
	);
}
