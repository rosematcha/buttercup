<?php

declare(strict_types=1);

class Buttercup_Pdf_Viewer_Test extends WP_UnitTestCase
{
	public function test_markup_carries_the_build_url_for_moved_scripts(): void
	{
		$html = buttercup_render_pdf_viewer([], '<div class="buttercup-pdf" data-layout="book"></div>');

		$this->assertStringContainsString('data-build-url="' . plugins_url('build/', BUTTERCUP_PLUGIN_FILE) . '"', $html);
	}
}
