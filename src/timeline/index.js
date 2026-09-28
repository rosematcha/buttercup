import { registerBlockType } from '@wordpress/blocks';
import { __ } from '@wordpress/i18n';
import './style.scss';
import './editor.scss';

import Edit from './edit';
import save from './save';
import metadata from './block.json';

registerBlockType( metadata.name, {
	edit: Edit,
	save,
	variations: [
		{
			name: 'timeline-card',
			title: __( 'Timeline — Cards', 'buttercup' ),
			description: __(
				'Polished cards with an arrow connector to the rail. Best default.',
				'buttercup'
			),
			attributes: {
				style: 'card',
				datePosition: 'outside',
				connector: 'arrow',
				cardShadow: 'soft',
				cardBorderRadius: 12,
				cardPadding: 20,
				imageEdgeToEdge: true,
				imageRadius: 8,
			},
			scope: [ 'inserter', 'transform' ],
			isDefault: true,
			icon: 'list-view',
		},
		{
			name: 'timeline-plain',
			title: __( 'Timeline — Plain', 'buttercup' ),
			description: __(
				'Minimal rail with text entries. No cards.',
				'buttercup'
			),
			attributes: {
				style: 'plain',
				datePosition: 'inside',
				connector: 'none',
				cardShadow: 'none',
				cardBorderRadius: 0,
				cardPadding: 0,
				imageEdgeToEdge: false,
				imageRadius: 4,
			},
			scope: [ 'inserter', 'transform' ],
			icon: 'editor-alignleft',
		},
		{
			name: 'timeline-minimal',
			title: __( 'Timeline — Minimal', 'buttercup' ),
			description: __(
				'Tight spacing, dates in the gutter, no card.',
				'buttercup'
			),
			attributes: {
				style: 'plain',
				datePosition: 'outside',
				connector: 'none',
				cardShadow: 'none',
				cardBorderRadius: 0,
				cardPadding: 0,
				imageEdgeToEdge: false,
				imageRadius: 4,
				entryGap: 28,
			},
			scope: [ 'inserter', 'transform' ],
			icon: 'minus',
		},
	],
} );
