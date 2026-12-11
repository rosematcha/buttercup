import { useBlockProps, useInnerBlocksProps } from '@wordpress/block-editor';

export default function save() {
	const blockProps = useBlockProps.save( {
		className: 'buttercup-resolutions',
	} );
	return <div { ...useInnerBlocksProps.save( blockProps ) } />;
}
