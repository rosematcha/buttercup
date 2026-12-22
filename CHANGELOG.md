# Changelog

All notable changes to this project will be documented in this file.

## [Unreleased]

### Added
- PDF Viewer block: shows a PDF as an open book with facing pages, or as one long scroll. Narrow screens get one page at a time, and a File block holding a PDF can be converted to it. Works with caching plugins that move scripts.
- Resolutions Wall block: named columns of photo cards that flip on hover or tap to show the item, its price, a note, and a give button linking to one donation URL set on the wall. Cards without a photo show the postcard's empty bokeh backdrop, and on phones each studio is a swipeable row that runs to the screen edges.
- Resolutions Header block: a navy banner with gold dust, a gold script title, and a line of text.

### Security
- Added `sanitize_callback => absint` to the `id` argument on the `buttercup/v1/square-image` REST route so all REST arguments declare an explicit sanitizer.
- Added `JSON_HEX_TAG` to the Schema.org JSON-LD output on single event pages so `<` / `>` in event titles or locations cannot break out of the inline `<script>` block.
- Added a per-post `current_user_can( 'edit_post', $post_id )` check to the event edit wizard render so users who can't edit a specific event are blocked at the form display, not just on submit.

### Fixed
- Suppressed Plugin Checker warnings for intentional `meta_query`/`meta_key`/`tax_query`/`post__not_in` usage in events and tag-showcase queries with inline `phpcs:ignore` annotations explaining the rationale.
- Events archive, events block, and single event pages now use the theme font instead of a hard-coded system font stack.
- Single event previous/next links now truncate within their own half of the row instead of overlapping on narrow screens, and have a larger tap area.
- Homepage feed hero images now offer the resized versions WordPress generates (`srcset`/`sizes`) instead of always loading the full-size original; the desktop image keeps its own proportions when it differs from the mobile image.
- Team block now shows members in a grid in the editor, matching the front end, instead of a single narrow column.

### Changed
- Homepage image picker messages and the feed/showcase "Read More" placeholders are now translatable.
- `readme.txt` "Tested up to" raised to WordPress 7.2.

## [1.0.0]

### Added
- Blocks: Row Layout, Row Column, Homepage Feed, Tag Showcase, Team, Team Member, Timeline, Timeline Entry, Events.
- Events custom post type (`buttercup_event`) with start/end times, all-day flags, location, and optional external URL.
- Events archive and single-event templates.
- Events settings page with display defaults, archive slug configuration, and Facebook sync credentials.
- Events creation wizard in wp-admin.
- Editor sidebar panel for entering event metadata on the post edit screen.
- Schema.org `Event` JSON-LD output on single event pages.
- iCal feed import (file upload and URL).
- Facebook Page event import via saved-HTML upload and Graph API sync on a WP-Cron schedule.
- Virtual member-page routing for team-member blocks.
- REST endpoints under `buttercup/v1`: square-image generation, homepage-feed status, tag-showcase status, events status, and manual events sync.
- Versioned-transient cache layer invalidated on post save, term change, and event sync.
- Homepage-feed image meta box on `post`, `page`, and `buttercup_event` post types.
- `enableMemberPage` attribute on the team-member block (replaces the legacy `disableMemberPage`).
- `home-all` render mode in the homepage feed for displaying every home-tagged post.
- `uninstall.php` for clean removal of plugin options, transients, scheduled cron events, posts, and post meta.
- Plugin metadata: minimum WP/PHP versions, license, text domain.
- `readme.txt` for WordPress.org plugin directory.
- PHPCS configuration (`phpcs.xml`) with WordPress Coding Standards and PHPCompatibilityWP.
- CI jobs for ESLint, stylelint, PHPCS, PHP unit tests, and the WordPress Plugin Checker.
