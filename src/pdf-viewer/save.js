import { useBlockProps } from '@wordpress/block-editor';

export default function save( { attributes } ) {
	const { url, layout } = attributes;
	if ( ! url ) {
		return null;
	}

	return (
		<div
			{ ...useBlockProps.save( { className: 'buttercup-pdf' } ) }
			data-layout={ layout }
		>
			<a
				className="buttercup-pdf__download wp-element-button"
				href={ url }
				download
			>
				Download
			</a>
		</div>
	);
}
