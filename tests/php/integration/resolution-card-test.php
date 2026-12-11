<?php

declare(strict_types=1);

class Buttercup_Resolution_Card_Test extends WP_UnitTestCase
{
	public function test_card_without_photo_shows_empty_backdrop_without_sign(): void
	{
		$html = buttercup_render_resolution_photo(['item' => 'Stage lights']);

		$this->assertSame('<span class="buttercup-resolution__photo is-empty"></span>', $html);
	}

	public function test_card_with_photo_shows_the_photo(): void
	{
		$image_id = self::factory()->attachment->create_upload_object(DIR_TESTDATA . '/images/canola.jpg');

		$html = buttercup_render_resolution_photo(['item' => 'Camera', 'imageId' => $image_id]);

		$this->assertStringStartsWith('<img', $html);
		$this->assertStringContainsString('buttercup-resolution__photo', $html);
	}
}
