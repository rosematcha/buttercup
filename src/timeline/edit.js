import { __ } from '@wordpress/i18n';
import {
	useBlockProps,
	InnerBlocks,
	InspectorControls,
	BlockControls,
	store as blockEditorStore,
} from '@wordpress/block-editor';
import {
	PanelBody,
	RangeControl,
	SelectControl,
	ToggleControl,
	ColorPalette,
	ToolbarGroup,
	ToolbarButton,
} from '@wordpress/components';
import { useDispatch } from '@wordpress/data';
import { createBlock } from '@wordpress/blocks';

const ALLOWED_BLOCKS = [ 'buttercup/timeline-entry' ];

const TEMPLATE = [
	[ 'buttercup/timeline-entry' ],
	[ 'buttercup/timeline-entry' ],
	[ 'buttercup/timeline-entry' ],
];

function AddEntryButton( { clientId } ) {
	const { insertBlock } = useDispatch( blockEditorStore );
	return (
		<button
			type="button"
			className="buttercup-timeline__add-entry"
			onClick={ () => {
				insertBlock(
					createBlock( 'buttercup/timeline-entry' ),
					undefined,
					clientId
				);
			} }
		>
			<span
				className="buttercup-timeline__add-entry-icon"
				aria-hidden="true"
			>
				+
			</span>
			<span className="buttercup-timeline__add-entry-label">
				{ __( 'Add Timeline Entry', 'buttercup' ) }
			</span>
		</button>
	);
}

export default function Edit( { attributes, setAttributes, clientId } ) {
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
		headingLevel,
		entryGap,
		imageMaxWidth,
	} = attributes;

	const isCard = timelineStyle === 'card';
	const aspectClass =
		bleedAspect && bleedAspect !== 'natural'
			? `buttercup-timeline--bleed-${ bleedAspect }`
			: '';

	const blockProps = useBlockProps( {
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
		<>
			<BlockControls>
				<ToolbarGroup>
					<ToolbarButton
						icon="align-pull-left"
						label={ __( 'Rail on left', 'buttercup' ) }
						isPressed={ side === 'left' }
						onClick={ () => setAttributes( { side: 'left' } ) }
					/>
					<ToolbarButton
						icon="align-pull-right"
						label={ __( 'Rail on right', 'buttercup' ) }
						isPressed={ side === 'right' }
						onClick={ () => setAttributes( { side: 'right' } ) }
					/>
				</ToolbarGroup>
			</BlockControls>
			<InspectorControls>
				<PanelBody title={ __( 'Layout', 'buttercup' ) }>
					<SelectControl
						label={ __( 'Style', 'buttercup' ) }
						value={ timelineStyle }
						options={ [
							{
								label: __( 'Card', 'buttercup' ),
								value: 'card',
							},
							{
								label: __( 'Plain', 'buttercup' ),
								value: 'plain',
							},
						] }
						onChange={ ( v ) => setAttributes( { style: v } ) }
						__nextHasNoMarginBottom
					/>
					<SelectControl
						label={ __( 'Rail Side', 'buttercup' ) }
						value={ side }
						options={ [
							{ label: __( 'Left', 'buttercup' ), value: 'left' },
							{
								label: __( 'Right', 'buttercup' ),
								value: 'right',
							},
						] }
						onChange={ ( v ) => setAttributes( { side: v } ) }
						__nextHasNoMarginBottom
					/>
					<SelectControl
						label={ __( 'Date Position', 'buttercup' ) }
						value={ datePosition }
						options={ [
							{
								label: __(
									'In the gutter (outside)',
									'buttercup'
								),
								value: 'outside',
							},
							{
								label: __(
									'Above title (inside)',
									'buttercup'
								),
								value: 'inside',
							},
						] }
						onChange={ ( v ) =>
							setAttributes( { datePosition: v } )
						}
						help={ __(
							'Outside puts the date in its own column on the opposite side of the rail.',
							'buttercup'
						) }
						__nextHasNoMarginBottom
					/>
					{ datePosition === 'outside' && (
						<RangeControl
							label={ __(
								'Date Column Width (px)',
								'buttercup'
							) }
							value={ dateColumnWidth }
							onChange={ ( v ) =>
								setAttributes( { dateColumnWidth: v } )
							}
							min={ 56 }
							max={ 200 }
							step={ 2 }
							__nextHasNoMarginBottom
						/>
					) }
					<RangeControl
						label={ __(
							'Space Between Entries (px)',
							'buttercup'
						) }
						value={ entryGap }
						onChange={ ( v ) => setAttributes( { entryGap: v } ) }
						min={ 8 }
						max={ 96 }
						step={ 2 }
						__nextHasNoMarginBottom
					/>
					<RangeControl
						label={ __( 'Timeline Max Width (px)', 'buttercup' ) }
						value={ maxWidth }
						onChange={ ( v ) =>
							setAttributes( { maxWidth: v || 0 } )
						}
						min={ 0 }
						max={ 1400 }
						step={ 20 }
						help={
							maxWidth > 0
								? __(
										'Centers the whole timeline at this maximum width.',
										'buttercup'
								  )
								: __(
										'0 = fill the page container.',
										'buttercup'
								  )
						}
						__nextHasNoMarginBottom
					/>
					<SelectControl
						label={ __( 'Title Heading Level', 'buttercup' ) }
						value={ headingLevel }
						options={ [
							{ label: 'H2', value: 2 },
							{ label: 'H3', value: 3 },
							{ label: 'H4', value: 4 },
							{ label: 'H5', value: 5 },
						] }
						onChange={ ( v ) =>
							setAttributes( { headingLevel: Number( v ) } )
						}
						__nextHasNoMarginBottom
					/>
				</PanelBody>
				{ isCard && (
					<PanelBody
						title={ __( 'Card Style', 'buttercup' ) }
						initialOpen={ true }
					>
						<div style={ { marginBottom: 12 } }>
							<div style={ { fontSize: 12, marginBottom: 6 } }>
								{ __( 'Card Background', 'buttercup' ) }
							</div>
							<ColorPalette
								value={ cardBackground }
								onChange={ ( v ) =>
									setAttributes( {
										cardBackground: v || '',
									} )
								}
							/>
						</div>
						<RangeControl
							label={ __( 'Border Radius (px)', 'buttercup' ) }
							value={ cardBorderRadius }
							onChange={ ( v ) =>
								setAttributes( { cardBorderRadius: v } )
							}
							min={ 0 }
							max={ 32 }
							step={ 1 }
							__nextHasNoMarginBottom
						/>
						<RangeControl
							label={ __( 'Padding (px)', 'buttercup' ) }
							value={ cardPadding }
							onChange={ ( v ) =>
								setAttributes( { cardPadding: v } )
							}
							min={ 0 }
							max={ 48 }
							step={ 2 }
							__nextHasNoMarginBottom
						/>
						<SelectControl
							label={ __( 'Shadow', 'buttercup' ) }
							value={ cardShadow }
							options={ [
								{
									label: __( 'None', 'buttercup' ),
									value: 'none',
								},
								{
									label: __( 'Soft', 'buttercup' ),
									value: 'soft',
								},
								{
									label: __( 'Medium', 'buttercup' ),
									value: 'medium',
								},
								{
									label: __( 'Strong', 'buttercup' ),
									value: 'strong',
								},
							] }
							onChange={ ( v ) =>
								setAttributes( { cardShadow: v } )
							}
							__nextHasNoMarginBottom
						/>
						<SelectControl
							label={ __( 'Connector', 'buttercup' ) }
							value={ connector }
							options={ [
								{
									label: __( 'Arrow', 'buttercup' ),
									value: 'arrow',
								},
								{
									label: __( 'None', 'buttercup' ),
									value: 'none',
								},
							] }
							onChange={ ( v ) =>
								setAttributes( { connector: v } )
							}
							help={ __(
								'A small arrow points from the rail into each card.',
								'buttercup'
							) }
							__nextHasNoMarginBottom
						/>
					</PanelBody>
				) }
				<PanelBody
					title={ __( 'Images', 'buttercup' ) }
					initialOpen={ false }
				>
					<RangeControl
						label={ __( 'Max Image Width (px)', 'buttercup' ) }
						value={ imageMaxWidth }
						onChange={ ( v ) =>
							setAttributes( { imageMaxWidth: v } )
						}
						min={ 160 }
						max={ 960 }
						step={ 20 }
						help={ __(
							'Caps how big entry images render so different photos look consistent.',
							'buttercup'
						) }
						__nextHasNoMarginBottom
					/>
					<RangeControl
						label={ __( 'Image Corner Radius (px)', 'buttercup' ) }
						value={ imageRadius }
						onChange={ ( v ) =>
							setAttributes( { imageRadius: v } )
						}
						min={ 0 }
						max={ 32 }
						step={ 1 }
						__nextHasNoMarginBottom
					/>
					{ isCard && (
						<>
							<ToggleControl
								label={ __(
									'Image bleeds to card edges',
									'buttercup'
								) }
								checked={ imageEdgeToEdge }
								onChange={ ( v ) =>
									setAttributes( { imageEdgeToEdge: v } )
								}
								help={ __(
									'Stretches the image to the card edges with rounded top corners.',
									'buttercup'
								) }
								__nextHasNoMarginBottom
							/>
							{ imageEdgeToEdge && (
								<>
									<SelectControl
										label={ __(
											'Bleed Image Frame',
											'buttercup'
										) }
										value={ bleedAspect }
										options={ [
											{
												label: __(
													'Natural (no frame)',
													'buttercup'
												),
												value: 'natural',
											},
											{
												label: __(
													'Banner (16:9)',
													'buttercup'
												),
												value: '16-9',
											},
											{
												label: __(
													'Photo (4:3)',
													'buttercup'
												),
												value: '4-3',
											},
											{
												label: __(
													'Square (1:1)',
													'buttercup'
												),
												value: '1-1',
											},
										] }
										onChange={ ( v ) =>
											setAttributes( {
												bleedAspect: v,
											} )
										}
										help={ __(
											'Natural shows the full image at its own proportions. The other frames give every card the same image shape.',
											'buttercup'
										) }
										__nextHasNoMarginBottom
									/>
									{ bleedAspect &&
										bleedAspect !== 'natural' && (
											<SelectControl
												label={ __(
													'Image Fit',
													'buttercup'
												) }
												value={ bleedFit }
												options={ [
													{
														label: __(
															'Fill frame (crop edges)',
															'buttercup'
														),
														value: 'cover',
													},
													{
														label: __(
															'Fit inside (letterbox)',
															'buttercup'
														),
														value: 'contain',
													},
													{
														label: __(
															'Stretch to fill',
															'buttercup'
														),
														value: 'fill',
													},
												] }
												onChange={ ( v ) =>
													setAttributes( {
														bleedFit: v,
													} )
												}
												help={ __(
													'How the image sits inside the frame. Letterbox keeps the whole photo visible with bars on the sides.',
													'buttercup'
												) }
												__nextHasNoMarginBottom
											/>
										) }
								</>
							) }
						</>
					) }
				</PanelBody>
				<PanelBody
					title={ __( 'Colors', 'buttercup' ) }
					initialOpen={ false }
				>
					<div style={ { marginBottom: 12 } }>
						<div style={ { fontSize: 12, marginBottom: 6 } }>
							{ __( 'Accent (rail + marker)', 'buttercup' ) }
						</div>
						<ColorPalette
							value={ accentColor }
							onChange={ ( v ) =>
								setAttributes( { accentColor: v || '' } )
							}
						/>
					</div>
					<div style={ { marginBottom: 12 } }>
						<div style={ { fontSize: 12, marginBottom: 6 } }>
							{ __( 'Rail Override', 'buttercup' ) }
						</div>
						<ColorPalette
							value={ railColor }
							onChange={ ( v ) =>
								setAttributes( { railColor: v || '' } )
							}
						/>
					</div>
					<div>
						<div style={ { fontSize: 12, marginBottom: 6 } }>
							{ __( 'Marker Override', 'buttercup' ) }
						</div>
						<ColorPalette
							value={ markerColor }
							onChange={ ( v ) =>
								setAttributes( { markerColor: v || '' } )
							}
						/>
					</div>
				</PanelBody>
			</InspectorControls>
			<div { ...blockProps }>
				<InnerBlocks
					allowedBlocks={ ALLOWED_BLOCKS }
					template={ TEMPLATE }
					renderAppender={ () => (
						<AddEntryButton clientId={ clientId } />
					) }
				/>
			</div>
		</>
	);
}
