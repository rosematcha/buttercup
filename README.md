# Buttercup

A WordPress plugin: a block library and events system, built for small organizations and personal sites that want extra editor primitives and an event archive without a full calendar plugin.

## Blocks

| Block | Description |
|---|---|
| Row Layout / Row Column | Multi-column rows with per-breakpoint ordering and visibility |
| Homepage Feed | Feed driven by mast and home tags, with auto-expand mode |
| Tag Showcase | Responsive grid of posts and pages filtered by tag |
| Team / Team Member | Team-member grid with optional routed sub-pages |
| Timeline / Timeline Entry | Vertical timeline with marker styles and per-entry imagery |
| Events | Archive block for upcoming and past events |

## Events system

- Custom post type with start/end times, all-day flags, location, and external URL
- Editor sidebar panel for event metadata
- Archive and single-event templates
- Schema.org `Event` JSON-LD on single event pages
- iCal feed import (file or URL)
- Facebook Page event import: saved-HTML upload or Graph API sync via WP-Cron
- Settings page covering cache duration, events-per-page, archive slug, feed and showcase defaults, team image options, and Facebook credentials

## Development

Requires [Node.js](https://nodejs.org/) and [Composer](https://getcomposer.org/).

```sh
npm install
composer install
```

| Command | Purpose |
|---|---|
| `npm start` | Watch mode for block JS/CSS |
| `npm run build` | Production build |
| `npm run lint:js` | Lint JavaScript |
| `npm run lint:css` | Lint CSS |
| `composer lint:php` | Lint PHP (WordPress Coding Standards) |
| `composer test:php` | Run PHPUnit integration tests |
| `npm run plugin-zip` | Create `buttercup.zip` for distribution |

## Requirements

- WordPress 5.3+
- PHP 7.2+

## License

[Unlicense](LICENSE) -- public domain.
