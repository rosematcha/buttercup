/* eslint-env jest */
import { formatPrice } from './format-price';

describe( 'formatPrice', () => {
	it( 'adds a dollar sign and thousands separators', () => {
		expect( formatPrice( 1000 ) ).toBe( '$1,000' );
		expect( formatPrice( 25 ) ).toBe( '$25' );
	} );

	it( 'returns an empty string when there is no price', () => {
		expect( formatPrice( 0 ) ).toBe( '' );
		expect( formatPrice( undefined ) ).toBe( '' );
	} );
} );
