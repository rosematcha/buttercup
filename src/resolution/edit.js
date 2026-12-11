import { __ } from '@wordpress/i18n';
import {
	useBlockProps,
	RichText,
	InspectorControls,
	BlockControls,
	MediaUpload,
	MediaUploadCheck,
} from '@wordpress/block-editor';
import {
	PanelBody,
	TextControl,
	ToggleControl,
	ToolbarGroup,
	ToolbarButton,
} from '@wordpress/components';
import { useSelect } from '@wordpress/data';
import { store as coreStore } from '@wordpress/core-data';
import { formatPrice } from '../shared/format-price';

function useImageUrl( imageId ) {
	return useSelect(
		( select ) => {
			if ( ! imageId ) {
				return '';
			}
			const media = select( coreStore ).getEntityRecord(
				'postType',
				'attachment',
				imageId
			);
			return (
				media?.media_details?.sizes?.large?.source_url ||
				media?.source_url ||
				''
			);
		},
		[ imageId ]
	);
}

function PhotoToolbar( { imageId, setAttributes } ) {
	return (
		<BlockControls>
			<ToolbarGroup>
				<MediaUploadCheck>
					<MediaUpload
						allowedTypes={ [ 'image' ] }
						value={ imageId }
						onSelect={ ( media ) =>
							setAttributes( { imageId: media.id } )
						}
						render={ ( { open } ) => (
							<ToolbarButton onClick={ open }>
								{ imageId
									? __( 'Replace photo', 'buttercup' )
									: __( 'Add photo', 'buttercup' ) }
							</ToolbarButton>
						) }
					/>
				</MediaUploadCheck>
				{ !! imageId && (
					<ToolbarButton
						onClick={ () => setAttributes( { imageId: 0 } ) }
					>
						{ __( 'Remove photo', 'buttercup' ) }
					</ToolbarButton>
				) }
			</ToolbarGroup>
		</BlockControls>
	);
}

function CardFront( { item, price, funded, imageUrl } ) {
	return (
		<div className="buttercup-resolution__face buttercup-resolution__front">
			{ imageUrl ? (
				<img
					className="buttercup-resolution__photo"
					src={ imageUrl }
					alt=""
				/>
			) : (
				<span className="buttercup-resolution__photo is-sign">
					<RichText.Content
						tagName="span"
						className="buttercup-resolution__sign"
						value={ item }
					/>
				</span>
			) }
			{ funded && (
				<span className="buttercup-resolution__stamp">
					{ __( 'Resolved!', 'buttercup' ) }
				</span>
			) }
			<span className="buttercup-resolution__price">
				{ formatPrice( price ) }
			</span>
		</div>
	);
}

export default function Edit( { attributes, setAttributes } ) {
	const { item, price, note, funded, imageId } = attributes;
	const imageUrl = useImageUrl( imageId );
	const blockProps = useBlockProps( {
		className: `buttercup-resolution is-editing${
			funded ? ' is-funded' : ''
		}`,
	} );

	return (
		<div { ...blockProps }>
			<PhotoToolbar imageId={ imageId } setAttributes={ setAttributes } />
			<InspectorControls>
				<PanelBody title={ __( 'Resolution', 'buttercup' ) }>
					<TextControl
						__nextHasNoMarginBottom
						__next40pxDefaultSize
						type="number"
						min={ 0 }
						label={ __( 'Price in dollars', 'buttercup' ) }
						value={ price || '' }
						onChange={ ( value ) =>
							setAttributes( { price: Number( value ) || 0 } )
						}
					/>
					<ToggleControl
						__nextHasNoMarginBottom
						label={ __( 'Funded', 'buttercup' ) }
						checked={ funded }
						onChange={ ( value ) =>
							setAttributes( { funded: value } )
						}
					/>
				</PanelBody>
			</InspectorControls>
			<CardFront
				item={ item }
				price={ price }
				funded={ funded }
				imageUrl={ imageUrl }
			/>
			<div className="buttercup-resolution__face buttercup-resolution__back">
				<RichText
					tagName="h4"
					className="buttercup-resolution__item"
					value={ item }
					onChange={ ( value ) => setAttributes( { item: value } ) }
					placeholder={ __( 'Item', 'buttercup' ) }
					allowedFormats={ [] }
					disableLineBreaks
				/>
				<RichText
					tagName="p"
					className="buttercup-resolution__note"
					value={ note }
					onChange={ ( value ) => setAttributes( { note: value } ) }
					placeholder={ __( 'Text shown on the back', 'buttercup' ) }
					allowedFormats={ [ 'core/bold', 'core/italic' ] }
				/>
			</div>
		</div>
	);
}
