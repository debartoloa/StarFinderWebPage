# Changelog

All notable changes to this project will be documented in this file.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.4.2] - 2026-12-17
### Changed
- Standardized all video filenames in `assets/` (`spot-9-16.mp4`, `spot-16-9.mp4`, `spot-social-it.mp4`, `spot-social-en.mp4`) and updated all HTML/JS/README links.
- Added a `9:16` / `16:9` aspect-ratio format switcher inside `#demo-modal` (defaulting to `9:16`).

## [0.4.1] - 2026-12-15
### Fixed
- Replaced `assets/spot-916.mp4` with the true 9:16 vertical spot video and applied `object-fit: cover` framing in `#demo-modal` to eliminate black letterboxing bars.

## [0.4.0] - 2026-12-15
### Added
- Integrated all 5 official StarFinder media assets in `assets/`: `exploded.jpg`, `spot-916.mp4`, `app-night-vision.jpg`, `dobson-mounted.jpg`, and `orion-nebula.jpg`.
- Added Orion Nebula optical backdrop to the Hero and live Plate-Solving simulator viewport.
- Added real photos and aerospace blueprint rendering to the 4 Sticky Horizontal Scroll slides, Bento Grid (9:16 spot preview + CAD exploded architecture + Night-Vision field photo), and `149,00 €` Launch Offer card.
- Replaced the demo modal simulation with the real 9:16 HTML5 `<video>` player (`assets/spot-916.mp4`) with play/pause lifecycle management.
- Added 7-language i18n keys for the spot preview and CAD exploded Bento cards.

## [0.3.0] - 2026-12-15
### Added
- Sticky Horizontal Scroll, Count-Up/Odometer stats (`14.000+`, `< 2s`, `0`, `100%`), Masked Text & Clip-Path staggered reveals, Reading Progress Bar, Hero Scrubbing, and classic `defer` script compatibility for `file://`.

## [0.2.0] - 2026-12-14
### Added
- 3D 3-layer parallax starfield, interactive Hero Plate-Solving Simulator (`M42`, `M31`, `M13`), 7-language i18n (`IT/EN/DE/FR/ES/PL/PT`), and `199,00 € → 149,00 €` Launch Offer.

## [0.1.0] - 2026-12-14
### Added
- Initial **StarFinder** landing page in Astro Dark Mode with IT/EN i18n, interactive mockup, and FSM preorder modal.
