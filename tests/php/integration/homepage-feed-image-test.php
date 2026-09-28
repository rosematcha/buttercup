<?php

declare(strict_types=1);

class Buttercup_Homepage_Feed_Image_Test extends WP_UnitTestCase
{
	private int $post_id = 0;
	private int $attachment_id = 0;

	public function set_up(): void
	{
		parent::set_up();

		$this->post_id = self::factory()->post->create(['post_title' => 'Facility Rentals']);
		$this->attachment_id = self::factory()->attachment->create_upload_object(
			DIR_TESTDATA . '/images/canola.jpg',
			$this->post_id
		);
		update_post_meta($this->post_id, 'buttercup_home_desktop_image_id', $this->attachment_id);
	}

	private function render_hero(): string
	{
		$pair = buttercup_homepage_feed_get_thumbnail_pair($this->post_id);

		return buttercup_homepage_feed_render_hero_item(get_post($this->post_id), $pair);
	}

	public function test_attachment_data_includes_generated_sizes(): void
	{
		$data = buttercup_homepage_feed_get_attachment_data($this->attachment_id);

		$this->assertStringContainsString('300w', $data['srcset']);
		$this->assertStringContainsString('640w', $data['srcset']);
	}

	public function test_hero_offers_resized_images_to_the_browser(): void
	{
		$html = $this->render_hero();

		$this->assertMatchesRegularExpression('/<source [^>]*srcset="[^"]*300w[^"]*" sizes="100vw"/', $html);
		$this->assertMatchesRegularExpression('/<img [^>]*srcset="[^"]*300w[^"]*" sizes="100vw"/', $html);
	}

	public function test_desktop_source_keeps_its_own_dimensions(): void
	{
		$mobile_id = self::factory()->attachment->create_upload_object(DIR_TESTDATA . '/images/test-image.png', $this->post_id);
		update_post_meta($this->post_id, 'buttercup_home_mobile_image_id', $mobile_id);
		$mobile = wp_get_attachment_image_src($mobile_id, 'full');

		$html = $this->render_hero();

		$this->assertMatchesRegularExpression('/<source [^>]* width="640" height="480"/', $html);
		$this->assertMatchesRegularExpression('/<img [^>]* width="' . $mobile[1] . '" height="' . $mobile[2] . '"/', $html);
	}

	public function test_hero_falls_back_to_single_url_without_generated_sizes(): void
	{
		wp_update_attachment_metadata($this->attachment_id, ['width' => 640, 'height' => 480, 'file' => get_post_meta($this->attachment_id, '_wp_attached_file', true)]);

		$html = $this->render_hero();
		$url = wp_get_attachment_url($this->attachment_id);

		$this->assertStringContainsString('srcset="' . esc_attr($url) . '"', $html);
	}
}
