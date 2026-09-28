import { useBlockProps, InnerBlocks } from '@wordpress/block-editor';

export default function save( { attributes } ) {
	const {
		style: timelineStyle,
		side,
		datePosition,
		dateColumnWidth,
		bleedAspect,
		bleedFit,
		maxWidth,
		connector,
		railColor,
		markerColor,
		accentColor,
		cardBackground,
		cardBorderRadius,
		cardPadding,
		cardShadow,
		imageEdgeToEdge,
		imageRadius,
		entryGap,
		imageMaxWidth,
	} = attributes;

	const isCard = timelineStyle === 'card';
	const aspectClass =
		bleedAspect && bleedAspect !== 'natural'
			? `buttercup-timeline--bleed-${ bleedAspect }`
			: '';

	const blockProps = useBlockProps.save( {
		className: [
			'buttercup-timeline',
			`buttercup-timeline--${ side }`,
			`buttercup-timeline--style-${ timelineStyle }`,
			`buttercup-timeline--date-${ datePosition }`,
			`buttercup-timeline--connector-${ connector }`,
			isCard &&
				cardShadow !== 'none' &&
				`buttercup-timeline--shadow-${ cardShadow }`,
			imageEdgeToEdge && 'buttercup-timeline--image-bleed',
			aspectClass,
			maxWidth > 0 && 'buttercup-timeline--has-max-width',
		]
			.filter( Boolean )
			.join( ' ' ),
		style: {
			'--buttercup-timeline-gap': `${ entryGap }px`,
			'--buttercup-timeline-image-max-width': `${ imageMaxWidth }px`,
			'--buttercup-timeline-date-col': `${ dateColumnWidth }px`,
			'--buttercup-timeline-bleed-fit': bleedFit || 'cover',
			...( maxWidth > 0
				? { '--buttercup-timeline-max-width': `${ maxWidth }px` }
				: {} ),
			'--buttercup-timeline-card-radius': `${ cardBorderRadius }px`,
			'--buttercup-timeline-card-padding': `${ cardPadding }px`,
			'--buttercup-timeline-image-radius': `${ imageRadius }px`,
			'--buttercup-timeline-card-bg':
				cardBackground || 'var(--wp--preset--color--base, #ffffff)',
			'--buttercup-timeline-rail-color':
				railColor ||
				accentColor ||
				'var(--wp--preset--color--contrast, currentColor)',
			'--buttercup-timeline-marker-color':
				markerColor ||
				accentColor ||
				railColor ||
				'var(--wp--preset--color--contrast, currentColor)',
			'--buttercup-timeline-accent-color':
				accentColor ||
				railColor ||
				'var(--wp--preset--color--contrast, currentColor)',
		},
	} );

	return (
		<div { ...blockProps }>
			<InnerBlocks.Content />
		</div>
	);
}
