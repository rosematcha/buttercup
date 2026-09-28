import { __ } from '@wordpress/i18n';
import {
	useBlockProps,
	RichText,
	InnerBlocks,
	InspectorControls,
	BlockControls,
	MediaUpload,
	MediaUploadCheck,
	store as blockEditorStore,
} from '@wordpress/block-editor';
import {
	PanelBody,
	SelectControl,
	ToggleControl,
	Button,
	ToolbarGroup,
	ToolbarButton,
} from '@wordpress/components';
import { useDispatch, useSelect } from '@wordpress/data';
import { createBlock } from '@wordpress/blocks';

const BODY_TEMPLATE = [ [ 'core/paragraph', {} ] ];

export default function Edit( {
	attributes,
	setAttributes,
	context,
	clientId,
} ) {
	const {
		dateLabel,
		title,
		images,
		imageId,
		imageUrl,
		imageAlt,
		imageWidth,
		imageHeight,
		marker,
		isCurrent,
	} = attributes;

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

	// Write to the array AND keep the legacy single fields in sync with the
	// first image, so themes/integrations that still read the old fields
	// don't break.
	const writeImages = ( next ) => {
		const first = next[ 0 ] || {};
		setAttributes( {
			images: next,
			imageId: first.id || 0,
			imageUrl: first.url || '',
			imageAlt: first.alt || '',
			imageWidth: first.width || 0,
			imageHeight: first.height || 0,
		} );
	};

	const mediaToImage = ( m ) => ( {
		id: m.id || 0,
		url: m.url || m.source_url || '',
		alt: m.alt || m.alt_text || '',
		width: m.width || 0,
		height: m.height || 0,
	} );

	const onSelectImages = ( media ) => {
		const arr = Array.isArray( media ) ? media : [ media ];
		writeImages( arr.filter( Boolean ).map( mediaToImage ) );
	};

	const onReplaceImageAt = ( idx, media ) => {
		if ( ! media ) {
			return;
		}
		const next = [ ...effectiveImages ];
		next[ idx ] = mediaToImage( media );
		writeImages( next );
	};

	const onRemoveImageAt = ( idx ) => {
		const next = [ ...effectiveImages ];
		next.splice( idx, 1 );
		writeImages( next );
	};

	const onAddMoreImages = ( media ) => {
		const arr = Array.isArray( media ) ? media : [ media ];
		const additions = arr.filter( Boolean ).map( mediaToImage );
		// Dedupe by id so reopening the gallery doesn't duplicate existing.
		const existingIds = new Set(
			effectiveImages.map( ( i ) => i.id ).filter( Boolean )
		);
		const fresh = additions.filter(
			( a ) => ! a.id || ! existingIds.has( a.id )
		);
		writeImages( [ ...effectiveImages, ...fresh ] );
	};

	const { insertBlock } = useDispatch( blockEditorStore );
	const { rootClientId, blockIndex } = useSelect(
		( select ) => {
			const root =
				select( blockEditorStore ).getBlockRootClientId( clientId );
			const idx = select( blockEditorStore ).getBlockIndex( clientId );
			return { rootClientId: root, blockIndex: idx };
		},
		[ clientId ]
	);

	const onAddBelow = () => {
		insertBlock(
			createBlock( 'buttercup/timeline-entry' ),
			blockIndex + 1,
			rootClientId
		);
	};

	const side = context[ 'buttercup/timelineSide' ] || 'left';
	const timelineStyle = context[ 'buttercup/timelineStyle' ] || 'card';
	const datePosition =
		context[ 'buttercup/timelineDatePosition' ] || 'outside';
	const headingLevel = context[ 'buttercup/timelineHeadingLevel' ] || 3;
	const TitleTag = `h${ headingLevel }`;
	const dateOutside = datePosition === 'outside';

	const blockProps = useBlockProps( {
		className: [
			'buttercup-timeline-entry',
			`buttercup-timeline-entry--style-${ timelineStyle }`,
			`buttercup-timeline-entry--date-${ datePosition }`,
			isCurrent && 'buttercup-timeline-entry--current',
		]
			.filter( Boolean )
			.join( ' ' ),
	} );

	const dateField = (
		<RichText
			tagName="span"
			className="buttercup-timeline-entry__date"
			value={ dateLabel }
			onChange={ ( v ) => setAttributes( { dateLabel: v } ) }
			placeholder={ __( 'Date or label', 'buttercup' ) }
			allowedFormats={ [] }
		/>
	);

	const galleryIds = effectiveImages
		.map( ( img ) => img.id )
		.filter( Boolean );

	const imageBlock = (
		<MediaUploadCheck>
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
					/>
					<div className="buttercup-timeline-entry__image-actions">
						<MediaUpload
							onSelect={ ( m ) => onReplaceImageAt( idx, m ) }
							allowedTypes={ [ 'image' ] }
							value={ img.id || 0 }
							render={ ( { open } ) => (
								<Button
									variant="secondary"
									size="small"
									onClick={ open }
								>
									{ __( 'Replace', 'buttercup' ) }
								</Button>
							) }
						/>
						<Button
							variant="secondary"
							size="small"
							isDestructive
							onClick={ () => onRemoveImageAt( idx ) }
						>
							{ __( 'Remove', 'buttercup' ) }
						</Button>
					</div>
				</div>
			) ) }
			{ effectiveImages.length === 0 ? (
				<MediaUpload
					onSelect={ onSelectImages }
					allowedTypes={ [ 'image' ] }
					multiple={ true }
					gallery={ true }
					value={ galleryIds }
					render={ ( { open } ) => (
						<button
							type="button"
							className="buttercup-timeline-entry__image-picker"
							onClick={ open }
						>
							<span aria-hidden="true">+</span>
							{ __( 'Add image(s) (optional)', 'buttercup' ) }
						</button>
					) }
				/>
			) : (
				<MediaUpload
					onSelect={ onAddMoreImages }
					allowedTypes={ [ 'image' ] }
					multiple={ true }
					value={ galleryIds }
					render={ ( { open } ) => (
						<button
							type="button"
							className="buttercup-timeline-entry__image-picker buttercup-timeline-entry__image-picker--add-more"
							onClick={ open }
						>
							<span aria-hidden="true">+</span>
							{ __( 'Add more images', 'buttercup' ) }
						</button>
					) }
				/>
			) }
		</MediaUploadCheck>
	);

	// Always render image first so the card's bleed-to-edges styling can
	// reliably target it via :first-child. Date (when inside) sits between
	// the image and title for hierarchy: image → date → title → body.
	const cardInner = (
		<>
			{ imageBlock }
			{ ! dateOutside && dateField }
			<RichText
				tagName={ TitleTag }
				className="buttercup-timeline-entry__title"
				value={ title }
				onChange={ ( v ) => setAttributes( { title: v } ) }
				placeholder={ __( 'Entry title', 'buttercup' ) }
				allowedFormats={ [ 'core/bold', 'core/italic' ] }
			/>
			<div className="buttercup-timeline-entry__body">
				<InnerBlocks template={ BODY_TEMPLATE } />
			</div>
		</>
	);

	return (
		<>
			<BlockControls>
				<ToolbarGroup>
					<ToolbarButton
						icon="plus-alt2"
						label={ __( 'Add Entry Below', 'buttercup' ) }
						onClick={ onAddBelow }
					/>
				</ToolbarGroup>
			</BlockControls>
			<InspectorControls>
				<PanelBody title={ __( 'Entry', 'buttercup' ) }>
					<SelectControl
						label={ __( 'Marker Style', 'buttercup' ) }
						value={ marker }
						options={ [
							{ label: __( 'Dot', 'buttercup' ), value: 'dot' },
							{
								label: __( 'Ring', 'buttercup' ),
								value: 'ring',
							},
							{
								label: __( 'Filled (with halo)', 'buttercup' ),
								value: 'filled',
							},
						] }
						onChange={ ( v ) => setAttributes( { marker: v } ) }
						__nextHasNoMarginBottom
					/>
					<ToggleControl
						label={ __( 'Mark as current/ongoing', 'buttercup' ) }
						checked={ isCurrent }
						onChange={ ( v ) => setAttributes( { isCurrent: v } ) }
						help={ __(
							'Adds a pulsing marker for in-progress entries.',
							'buttercup'
						) }
						__nextHasNoMarginBottom
					/>
				</PanelBody>
			</InspectorControls>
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
		</>
	);
}
