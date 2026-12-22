import { createBlock, registerBlockType } from '@wordpress/blocks';
import './style.scss';

import Edit from './edit';
import save from './save';
import metadata from './block.json';

registerBlockType( metadata.name, {
	edit: Edit,
	save,
	transforms: {
		from: [
			{
				type: 'block',
				blocks: [ 'core/file' ],
				isMatch: ( { href } ) => /\.pdf$/i.test( href ),
				transform: ( { id, href } ) =>
					createBlock( metadata.name, { id, url: href } ),
			},
		],
	},
} );
