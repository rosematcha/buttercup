/* eslint-env jest */
import { toViews } from './views';

const PAGE = { width: 612, height: 792 };
const SPREAD = { width: 1224, height: 792 };
const SLIDE = { width: 960, height: 540 };

const numbers = ( sizes, narrow ) =>
	toViews( sizes, narrow ).map( ( { first, last } ) => [ first, last ] );

describe( 'toViews', () => {
	it( 'pairs single pages after the cover', () => {
		expect( numbers( Array( 6 ).fill( PAGE ), false ) ).toEqual( [
			[ 1, 1 ],
			[ 2, 3 ],
			[ 4, 5 ],
			[ 6, 6 ],
		] );
	} );

	it( 'counts a ready-made spread as two pages and halves it when narrow', () => {
		const sizes = [ PAGE, SPREAD, PAGE ];
		expect( numbers( sizes, false ) ).toEqual( [
			[ 1, 1 ],
			[ 2, 3 ],
			[ 4, 4 ],
		] );
		expect(
			toViews( sizes, true ).map( ( { sheets } ) => [
				sheets[ 0 ].page,
				sheets[ 0 ].side,
			] )
		).toEqual( [
			[ 1, 'whole' ],
			[ 2, 'left' ],
			[ 2, 'right' ],
			[ 3, 'whole' ],
		] );
	} );

	it( 'shows landscape slides one at a time', () => {
		expect( numbers( [ SLIDE, SLIDE, SLIDE ], false ) ).toEqual( [
			[ 1, 1 ],
			[ 2, 2 ],
			[ 3, 3 ],
		] );
	} );
} );
