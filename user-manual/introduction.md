# 1. Introduction

GameCanvas is a desktop environment for creating games for the ZX Spectrum
Next. You write game logic in the Code editor and create artwork
and audio in the built-in editors. Then you build and test the game in the
local preview, or on a connected Next.

GameCanvas suits first-time game makers and experienced programmers alike.
Start with text and simple shapes, then add sprites, tile-based worlds,
animations, and music as you learn.

## What you can make

GameCanvas is designed for 2D games such as arcade games, platformers, puzzle
games, and scrolling adventures. A project can combine:

- Code written in the GameCanvas language.
- Pixel-art sprites and sprite compositions.
- Tile artwork and tile-based maps.
- Layer 2 background images.
- Custom character glyphs.
- Sound effects and tracker-style music.
- Sprite animations and reusable movement paths.

Every editor is part of the project. Your changes are saved with the project
and are available to your game code.

## Main features

- **Code editor:** write, search, build, and debug your game code.
- **Asset editors:** draw sprites, tiles, and Layer 2 images. Build maps,
  animations, and motion paths. Edit the font, sound effects, and music.
- **Sprite collision:** test slot-to-slot collisions, groups and hitboxes
  against rectangles, or scan a range of sprite slots.
- **Authored animation:** combine several sprite pieces, control timing and
  playback, and react to frame markers and animation events.
- **Movement paths:** play reusable routes, mirror a path, move the anchor,
  and receive direction, loop, marker, and completion callbacks.
- **Project assets and backup:** keep source, assets, shared libraries, and
  successful build output together in a downloadable project archive.
- **Local preview:** run your game in the desktop app and step through the source
  code with breakpoints, watches, expression evaluation, and the source debugger.
- **Build and deploy:** build a NEX file in the desktop app. When a supported
  GameCanvas host and Next deploy target are available, you can send the game
  to the Next.
- **Project portability:** download a project as a ZIP or JSON backup, download
  a built NEX file, or export a web-playable game.

The local preview is useful for checking game logic and graphics. It is not a
hardware-accurate emulator, so test the final build on a ZX Spectrum Next.

To deploy directly from GameCanvas to a Next, the Next must have the latest
core and the Raspberry Pi Zero must run AlpineNext. Install the GameCanvas dot
command in the Next's **DOT** folder, start it with `.GameCanvas`, and enter
the code it displays when you save the deploy target. The complete steps are
in [Deploy to a Spectrum Next](building-games.md#deploy-to-a-spectrum-next).

## A typical workflow

1. Create a project and give it a name.
2. Write a small program and build it.
3. Draw or import the assets your game needs.
4. Refer to those assets from your code by their IDs or generated names.
5. Run the game in the local preview and make changes.
6. Build a NEX file and test it on a connected Next.
7. Download a ZIP backup or export the finished game.

You can work on code and assets in any order. For example, you might draw a
tile set, build a map from those tiles, and then display and query the map
from your program. See [Building games](building-games.md) to learn how the
parts fit together.

## Basic concepts

| Term | Meaning in GameCanvas |
| --- | --- |
| Project | A named game containing code files, settings, and editor resources. |
| Code file | A `.gc` source file. `main.gc` is required and is the entry file. |
| Sprite pattern | A 16×16 pixel image in a sprite set. A set holds 64 patterns. |
| Tile | An 8×8 pixel image selected by a map cell. A project has 256 tile IDs. |
| Map | A 40×32 grid of tile IDs. Several maps can be arranged into a world. |
| Animation | A named sequence of sprite compositions and frame timings. |
| Path | A reusable sequence of relative points used to move a sprite. |
| Frame | One update and draw cycle of the game. |
| Built-in | A function or enum supplied by the language, such as `key` or `LayerOrder`. |

The ULA screen is 256×192 pixels. The Spectrum Next display, including the
border, is 320×256 pixels. Layer 2 uses 256×192 in its default mode. Tile maps
are 40×32 tiles of 8×8 pixels. The [API reference](api-reference.md) explains
the coordinate system for each feature.

## Editions and resource limits

The FREE edition is complete enough to make full games. PRO raises several
project limits and enables the 320×256 Layer 2 mode. The
[Quick reference](quick-reference.md#editions-and-limits) lists the exact
limits for each edition.
