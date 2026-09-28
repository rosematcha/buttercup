=== Buttercup ===
Contributors: developreese
Tags: blocks, events, team, timeline, ical
Requires at least: 5.3
Tested up to: 6.9
Requires PHP: 7.2
Stable tag: 1.0.0
License: Unlicense
License URI: https://unlicense.org/

Gutenberg blocks (rows, team, timeline, tag showcase, homepage feed) plus an events post type with iCal and Facebook Page import.

== Description ==

Buttercup is a block library and events system for WordPress. It fits small organizations and personal sites that want extra editor primitives and an event archive without installing a full calendar plugin.

The block library covers responsive layouts, a tag-driven homepage feed, a tag-filtered post grid, a team-member grid with optional routed sub-pages, and a vertical timeline. The events system adds a custom post type, an editor sidebar panel for event metadata, schema.org `Event` JSON-LD on single event pages, archive and single templates, and importers for iCal feeds and Facebook Page events.

**Blocks**

* **Row Layout / Row Column**: Responsive multi-column rows with per-breakpoint ordering and visibility controls. Adds flexbox-style layouts to the block editor without nesting groups inside columns.
* **Homepage Feed**: A homepage feed driven by two tags (mast and home), with per-item rendering and an auto-expand mode that shows every home-tagged post.
* **Tag Showcase**: A responsive grid that filters posts and pages by tag, with configurable aspect ratios, max items, and post-type scope.
* **Team / Team Member**: Container and child blocks for a team-member grid. Each member can generate a routed sub-page (e.g. `/team/jane-doe/`).
* **Timeline / Timeline Entry**: A vertical timeline with single-sided entries, configurable marker styles (dot, ring, filled), an optional "ongoing" pulsing marker, and per-entry imagery. Uses CSS Grid to avoid the line-spacing bugs common in float-based timeline plugins.
* **Events**: An archive block for upcoming or past events from the events post type.

**Events system**

* Custom post type (`buttercup_event`) with start date, end date, all-day flags, location, and optional external URL.
* Editor sidebar panel for entering event metadata directly on the post edit screen.
* A creation wizard in wp-admin that walks through common fields.
* Bundled archive and single-event templates.
* Schema.org `Event` JSON-LD output on single event pages.
* iCal feed import (file upload or URL).
* Facebook Page event import: paste in saved-page HTML, or configure App ID + Page Access Token to sync via the Graph API on a WP-Cron schedule.
* Settings page for cache duration, events-per-page count, archive slug, homepage feed and tag showcase defaults, team image options, and Facebook sync credentials.

**Caching**

Buttercup caches front-end output for the homepage feed, tag showcase, and events list with a versioned-transient strategy. Post saves, term changes, and event syncs bump a single version key, invalidating every cached view at once.

== Installation ==

1. Upload the plugin files to the `/wp-content/plugins/buttercup` directory, or install through the WordPress plugins screen.
2. Activate the plugin through the **Plugins** screen in WordPress.
3. Insert blocks from the block editor under the **Buttercup** category.
4. (Optional) Configure event defaults under **Events → Settings**, and Facebook Graph API credentials under **Events → Settings → Facebook Sync** if you want automatic Facebook Page event sync.

== Frequently Asked Questions ==

= Do I have to use the events system? =

No. Each piece is independent. You can use the layout, team, timeline, and feed blocks without activating the events post type, and use the events post type without inserting any blocks on a page.

= Does this work without Facebook? =

Yes. The Facebook sync stays off until you enter an App ID, Page ID, and Page Access Token under settings. The iCal importer handles most calendar sources (Google Calendar, Apple Calendar, Outlook, etc.).

= Where do member sub-pages get rendered? =

When you enable the "Enable member page" attribute on a team member, Buttercup adds a virtual route under your member slug base (default `/team/{slug}/`) and renders the member's profile there. It creates no post; the route serves the content directly.

= Will it conflict with another events plugin? =

Buttercup uses its own `buttercup_event` post type and a `buttercup/` REST namespace, so it does not collide with The Events Calendar, Events Manager, or other event plugins. You can run them side-by-side, though they won't share data.

= How do I uninstall cleanly? =

Deleting the plugin (not just deactivating it) runs `uninstall.php`, which removes every plugin option, plugin transient, scheduled cron event, `buttercup_event` post, and homepage-feed image meta key. The uninstall leaves other media library attachments and posts alone.

== External services ==

Buttercup connects to two external services. Both are optional; the plugin contacts them only when you configure or invoke them.

**Facebook Graph API** (`https://graph.facebook.com/`)

* **What it does:** Imports Facebook Page events into the `buttercup_event` post type.
* **When it runs:** Only after you set a Facebook App ID, Page ID, and Page Access Token under **Events → Settings**. Then it runs on a WP-Cron schedule at the interval you choose (minimum hourly).
* **What is sent:** The configured Page Access Token in an `Authorization` header, and the configured Page ID in the request URL. The plugin sends no site visitor data.
* **What is received:** Event title, description, start/end times, place name, and cover image URL for events on the configured Page.
* **Service:** Provided by Meta Platforms, Inc. ([Terms](https://www.facebook.com/legal/terms) | [Privacy Policy](https://www.facebook.com/policy.php))

**iCal feed URLs** (any URL you paste in)

* **What it does:** Fetches an iCalendar (`.ics`) feed and imports its `VEVENT` entries.
* **When it runs:** Only when an administrator submits the **Events → Import** form with a URL. There is no scheduled fetch.
* **What is sent:** A standard `wp_remote_get` request to the URL you provide. The plugin sends no site or visitor data.
* **What is received:** The raw iCalendar body, parsed locally.
* **Service:** Whichever calendar provider the URL points to (Google Calendar, Apple iCloud, Outlook, etc.). You are responsible for that service's terms and privacy policy.

Buttercup contacts no other external services. It does not collect analytics, send telemetry, check licenses, or check for updates.

== Screenshots ==

1. The block inserter showing the Buttercup category.
2. A row layout with three responsive columns in the editor.
3. The team-member grid on the front end.
4. The events archive listing upcoming events grouped by month.
5. The events settings page.
6. The events import wizard with iCal and Facebook tabs.

== Changelog ==

= 1.0.0 =

* Initial public release.
* Blocks: Row Layout, Row Column, Homepage Feed, Tag Showcase, Team, Team Member, Timeline, Timeline Entry, Events.
* Events post type with archive and single templates, editor sidebar panel, schema.org JSON-LD output, settings page, creation wizard, iCal import, Facebook HTML import, and Graph API sync.
* Versioned-transient cache invalidated on post save, term change, and event sync.
* Virtual member-page routing for team-member blocks.
* REST endpoints for editor sidebars (square-image generation, feed/showcase/events status, manual event sync).

== Upgrade Notice ==

= 1.0.0 =
Initial release.
