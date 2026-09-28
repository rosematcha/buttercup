import { useBlockProps, RichText, InnerBlocks } from '@wordpress/block-editor';

export default function save( { attributes, context } ) {
	const {
		dateLabel,
		title,
		images,
		imageUrl,
		imageAlt,
		imageWidth,
		imageHeight,
		imageId,
		marker,
		isCurrent,
	} = attributes;

	const ctx = context || {};
	const side = ctx[ 'buttercup/timelineSide' ] || 'left';
	const timelineStyle = ctx[ 'buttercup/timelineStyle' ] || 'card';
	const datePosition = ctx[ 'buttercup/timelineDatePosition' ] || 'outside';
	const headingLevel = ctx[ 'buttercup/timelineHeadingLevel' ] || 3;
	const TitleTag = `h${ headingLevel }`;
	const dateOutside = datePosition === 'outside';

	// Effective images list — prefer the new array, fall back to the legacy
	// single-image fields so old saved entries keep working.
	let effectiveImages = [];
	if ( Array.isArray( images ) && images.length > 0 ) {
		effectiveImages = images;
	} else if ( imageUrl ) {
		effectiveImages = [
			{
				id: imageId || 0,
				url: imageUrl,
				alt: imageAlt || '',
				width: imageWidth || 0,
				height: imageHeight || 0,
			},
		];
	}

	const blockProps = useBlockProps.save( {
		className: [
			'buttercup-timeline-entry',
			`buttercup-timeline-entry--style-${ timelineStyle }`,
			`buttercup-timeline-entry--date-${ datePosition }`,
			isCurrent && 'buttercup-timeline-entry--current',
		]
			.filter( Boolean )
			.join( ' ' ),
	} );

	const dateField = dateLabel ? (
		<RichText.Content
			tagName="span"
			className="buttercup-timeline-entry__date"
			value={ dateLabel }
		/>
	) : null;

	// Image first so the card's bleed-to-edges styling can reliably target
	// it via :first-child. Order: image(s) → date (if inside) → title → body.
	const cardInner = (
		<>
			{ effectiveImages.map( ( img, idx ) => (
				<div
					key={ img.id || `local-${ idx }` }
					className={ [
						'buttercup-timeline-entry__image-wrap',
						idx > 0 &&
							'buttercup-timeline-entry__image-wrap--secondary',
					]
						.filter( Boolean )
						.join( ' ' ) }
				>
					<img
						className="buttercup-timeline-entry__image"
						src={ img.url }
						alt={ img.alt || '' }
						width={ img.width || undefined }
						height={ img.height || undefined }
						loading="lazy"
					/>
				</div>
			) ) }
			{ ! dateOutside && dateField }
			{ title && (
				<RichText.Content
					tagName={ TitleTag }
					className="buttercup-timeline-entry__title"
					value={ title }
				/>
			) }
			<div className="buttercup-timeline-entry__body">
				<InnerBlocks.Content />
			</div>
		</>
	);

	return (
		<div { ...blockProps }>
			{ dateOutside && (
				<div className="buttercup-timeline-entry__date-col">
					{ dateField }
				</div>
			) }
			<span
				className={ [
					'buttercup-timeline-entry__marker',
					`buttercup-timeline-entry__marker--${ marker }`,
				].join( ' ' ) }
				aria-hidden="true"
			/>
			<div
				className={ [
					'buttercup-timeline-entry__content',
					`buttercup-timeline-entry__content--${ side }`,
				].join( ' ' ) }
			>
				{ timelineStyle === 'card' ? (
					<div className="buttercup-timeline-entry__card">
						{ cardInner }
					</div>
				) : (
					cardInner
				) }
			</div>
		</div>
	);
}
