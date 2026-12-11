import {
	useBlockProps,
	useInnerBlocksProps,
	RichText,
} from '@wordpress/block-editor';

export default function save( { attributes } ) {
	const blockProps = useBlockProps.save( {
		className: 'buttercup-resolution-studio',
	} );
	const innerBlocksProps = useInnerBlocksProps.save( {
		className: 'buttercup-resolution-studio__cards',
	} );

	return (
		<div { ...blockProps }>
			{ attributes.name && (
				<RichText.Content
					tagName="h3"
					className="buttercup-resolution-studio__name"
					value={ attributes.name }
				/>
			) }
			<div { ...innerBlocksProps } />
		</div>
	);
}
