<?php

declare(strict_types=1);

class Buttercup_Resolution_Card_Test extends WP_UnitTestCase
{
	private function render_card(array $attributes): string
	{
		return render_block([
			'blockName' => 'buttercup/resolution',
			'attrs' => $attributes,
			'innerBlocks' => [],
			'innerHTML' => '',
			'innerContent' => [],
		]);
	}

	public function test_card_without_photo_shows_empty_backdrop_without_sign(): void
	{
		$html = $this->render_card(['item' => 'Stage lights', 'price' => 600]);

		$this->assertStringContainsString('<span class="buttercup-resolution__photo is-empty"></span>', $html);
		$this->assertSame(1, substr_count($html, 'Stage lights'));
		$this->assertStringContainsString('buttercup-resolution__inner', $html);
	}
}
