# 7. Complete language and API reference
Built-ins are functions that GameCanvas provides to every program. You call
them from the Code editor, for example `sprite(0, 16, 100, 80)`. The Code
editor's completions and signature help show the same signatures listed here.
Parameters marked with a type such as `Key` or `Palette` are enums: use their
named members rather than plain numbers.

## How to read this reference

- Parameters in square brackets `[ ]` are optional. For example,
  `sfx(Sfx sound[, note[, volume]])` accepts `sfx(Sfx.jump)`.
- `int` values are signed and can be negative. `uint` values are unsigned.
  `byte` and `char` values are 8-bit.
- A return type after the parameter list, such as `: uint`, tells you the
  value the function gives back. Functions without a return type give back
  nothing.
- A **slot** is a sprite number from 0 to 127. Each sprite you show uses one slot.
- A **pattern** is one 16×16 picture from the Sprites editor, numbered 0 to 63.

## Keywords

The following words are reserved. You cannot use them as names for your own
variables, constants, functions, or enums.

| Keyword | Keyword | Keyword | Keyword |
| --- | --- | --- | --- |
| `and` | `or` | `not` | `ref` |
| `if` | `elseif` | `else` | `while` |
| `for` | `to` | `break` | `continue` |
| `return` | `func` | `type` | `enum` |
| `end` | `import` | `const` | `int` |
| `uint` | `char` | `byte` | `string` |
| `inherits` | `override` | `base` | `me` |
| `module` | | | |

`true` and `false` are literals, not keywords. They are also reserved.
`in` is contextual only for `for item in array`; `step` is contextual only for
counted `for` loops. `use` is contextual for module lookup statements and
remains available as a function name. `as` is contextual only inside
`use moduleName as alias`.

## Enumerations

Enums are named lists of values. Each member is written as `EnumName.member`.

### Key

Keyboard keys. Use `Key` members with `key()` and `key_pressed()`. Values are
row × 8 + bit positions in the Spectrum keyboard matrix.

| Member | Value | Member | Value |
| --- | ---: | --- | ---: |
| `Key.caps` | 0 | `Key.space` | 56 |
| `Key.z` | 1 | `Key.sym` | 57 |
| `Key.x` | 2 | `Key.m` | 58 |
| `Key.c` | 3 | `Key.n` | 59 |
| `Key.v` | 4 | `Key.b` | 60 |
| `Key.a` | 8 | `Key.enter` | 48 |
| `Key.s` | 9 | `Key.l` | 49 |
| `Key.d` | 10 | `Key.k` | 50 |
| `Key.f` | 11 | `Key.j` | 51 |
| `Key.g` | 12 | `Key.h` | 52 |
| `Key.q` | 16 | `Key.p` | 40 |
| `Key.w` | 17 | `Key.o` | 41 |
| `Key.e` | 18 | `Key.i` | 42 |
| `Key.r` | 19 | `Key.u` | 43 |
| `Key.t` | 20 | `Key.y` | 44 |
| `Key.digit_1` | 24 | `Key.digit_0` | 32 |
| `Key.digit_2` | 25 | `Key.digit_9` | 33 |
| `Key.digit_3` | 26 | `Key.digit_8` | 34 |
| `Key.digit_4` | 27 | `Key.digit_7` | 35 |
| `Key.digit_5` | 28 | `Key.digit_6` | 36 |

### Joystick

Joystick buttons. Each member is a bit value. Add members together, or use
`|`, to test several buttons at once. `joy()` returns 1 if any of them is held.

| Member | Value | Meaning |
| --- | ---: | --- |
| `Joystick.right` | 1 | Right |
| `Joystick.left` | 2 | Left |
| `Joystick.down` | 4 | Down |
| `Joystick.up` | 8 | Up |
| `Joystick.fire`, `Joystick.fire1`, `Joystick.b` | 16 | Fire button (same button) |
| `Joystick.fire2`, `Joystick.c` | 32 | Second fire button (Mega Drive pad) |
| `Joystick.fire3`, `Joystick.a` | 64 | Third fire button (Mega Drive pad) |
| `Joystick.start` | 128 | Start (Mega Drive pad) |
| `Joystick.x` | 256 | X (Mega Drive pad) |
| `Joystick.y` | 512 | Y (Mega Drive pad) |
| `Joystick.z` | 1024 | Z (Mega Drive pad) |

### MouseButton

Mouse buttons, used with `mouse_btn()` and `mouse_pressed()`. Combine them
with `|` to test several buttons at once.

| Member | Value |
| --- | ---: |
| `MouseButton.right` | 1 |
| `MouseButton.left` | 2 |
| `MouseButton.middle` | 4 |

### PrintTarget

The text destination used by `print_target()`.

| Member | Value | Meaning |
| --- | ---: | --- |
| `PrintTarget.ula` | 0 | Print to the ULA text screen (the default). |
| `PrintTarget.layer2` | 1 | Print to the active Layer 2 screen. |

### SpriteGroupType

The type argument of `sprite_group()`.

| Member | Value | Meaning |
| --- | ---: | --- |
| `SpriteGroupType.composite` | 0 | Each part keeps its own flip, rotation, and scale. |
| `SpriteGroupType.unified` | 1 | Parts flip, rotate, and scale together, like one large sprite. |

### LayerOrder

The display priority used by `layer_order()`. Each name lists the layers from
highest priority to lowest.

| Member | Value | Order, highest first |
| --- | ---: | --- |
| `LayerOrder.slu` | 0 | Sprites, Layer 2, ULA (default) |
| `LayerOrder.lsu` | 1 | Layer 2, Sprites, ULA |
| `LayerOrder.sul` | 2 | Sprites, ULA, Layer 2 |
| `LayerOrder.lus` | 3 | Layer 2, ULA, Sprites |
| `LayerOrder.usl` | 4 | ULA, Sprites, Layer 2 |
| `LayerOrder.uls` | 5 | ULA, Layer 2, Sprites |
| `LayerOrder.blend` | 6 | Hardware blend of ULA and Layer 2, with sprites above |
| `LayerOrder.blend_dark` | 7 | Darker hardware blend of ULA and Layer 2, with sprites above |

### Direction

The 32 directions of a circle, numbered clockwise with up at 0. Compass names are
four steps apart. Use `Direction` members with the path direction functions.

| Member | Value |
| --- | ---: |
| `Direction.up` | 0 |
| `Direction.up_right` | 4 |
| `Direction.right` | 8 |
| `Direction.down_right` | 12 |
| `Direction.down` | 16 |
| `Direction.down_left` | 20 |
| `Direction.left` | 24 |
| `Direction.up_left` | 28 |

### PathStatus

Returned by `path_start()` and `path_dir()` when a path cannot start or has no
direction.

| Member | Value | Meaning |
| --- | ---: | --- |
| `PathStatus.none` | 255 | No path was started, or no direction is available. |

### PathMirror

Mirroring options for `path_start(..., PathMirror mirror)`.

| Member | Value | Meaning |
| --- | ---: | --- |
| `PathMirror.none` | 0 | No mirroring. |
| `PathMirror.x` | 1 | Mirror horizontally about the path anchor. |
| `PathMirror.y` | 2 | Mirror vertically about the path anchor. |
| `PathMirror.both` | 3 | Mirror in both directions. |

### PathEvent

The event types sent to `on_path()`.

| Member | Value | Meaning |
| --- | ---: | --- |
| `PathEvent.dir` | 1 | The path changed direction. `value` is the new direction. |
| `PathEvent.event` | 2 | The path reached a marker point. `value` is the marker number. |
| `PathEvent.loop` | 3 | A loop finished. `value` is the number of completed loops. |
| `PathEvent.end` | 4 | A once-only path finished. `value` is 0. |

### AnimEvent

The event types sent to `on_anim()`.

| Member | Value | Meaning |
| --- | ---: | --- |
| `AnimEvent.marker` | 1 | The frame has a marker. `value` is the marker number, 1 to 7. |
| `AnimEvent.loop` | 2 | A loop finished. `value` is the number of completed loops. |
| `AnimEvent.end` | 3 | A once-only animation finished. `value` is 0. |

### Palette

The palette banks. Each layer has a primary and an alternate palette.

| Member | Value | Palette |
| --- | ---: | --- |
| `Palette.ula` | 0 | ULA primary |
| `Palette.ula_alt` | 1 | ULA alternate |
| `Palette.layer2` | 2 | Layer 2 primary |
| `Palette.layer2_alt` | 3 | Layer 2 alternate |
| `Palette.sprites` | 4 | Sprites primary |
| `Palette.sprites_alt` | 5 | Sprites alternate |
| `Palette.tilemap` | 6 | Tilemap primary |
| `Palette.tilemap_alt` | 7 | Tilemap alternate |

### L2Mode

The Layer 2 screen size, used with `l2_mode()`.

| Member | Value | Meaning |
| --- | ---: | --- |
| `L2Mode.MODE_256x192` | 0 | 256×192 pixels (default, available in FREE and PRO) |
| `L2Mode.MODE_320x256` | 1 | 320×256 pixels (available in FREE and PRO) |

### L2LoadFlags

Choose what a Layer 2 image load copies. Combine flags with `|`.

| Member | Value | Meaning |
| --- | ---: | --- |
| `L2LoadFlags.PIXELS` | 1 | Copy the image pixels. |
| `L2LoadFlags.PALETTE` | 2 | Copy the image's main palette. |
| `L2LoadFlags.ALT_PALETTE` | 4 | Copy the image's alternate palette. |
| `L2LoadFlags.SKIP_TRANSPARENT` | 8 | Leave destination pixels alone where the source is transparent. Used by `l2_load_rect()`. |

### L2Error

The result codes from the Layer 2 image functions. Read the last result with
`l2_error()`.

| Member | Value | Meaning |
| --- | ---: | --- |
| `L2Error.OK` | 0 | No error. |
| `L2Error.BAD_IMAGE` | 1 | The image ID is not in the project. |
| `L2Error.BAD_MODE` | 2 | The image's screen size does not match the active Layer 2 mode. |
| `L2Error.BAD_RECT` | 3 | The rectangle size is not valid. |
| `L2Error.BAD_ARGUMENT` | 4 | A flag or palette value is not valid. |

### FileError

The result codes from the file functions. Read the last result with
`file_error()`.

| Member | Value | Meaning |
| --- | ---: | --- |
| `FileError.OK` | 0 | No error. |
| `FileError.NOT_FOUND` | 1 | The file does not exist. |
| `FileError.DENIED` | 2 | The file or card does not allow it. |
| `FileError.DISK_FULL` | 3 | There is no space left. |
| `FileError.BAD_HANDLE` | 4 | The handle is not open, or was opened for the other direction. |
| `FileError.BAD_ARGUMENT` | 5 | A file name, mode or count is not valid. |
| `FileError.IO` | 6 | Any other error. |

### FileMode

| Member | Value | Meaning |
| --- | ---: | --- |
| `FileMode.read` | 0 | Read an existing file. |
| `FileMode.write` | 1 | Create or empty a file, then write. |
| `FileMode.update` | 2 | Read and write, creating the file if needed. |

### Project-generated enums

Some enums come from your project rather than from GameCanvas. Their members
follow the names you give your assets, and their numbers can change when you
reorder them.

- `Sfx` lists your sound effects, such as `Sfx.jump`.
- `Path` lists your paths, such as `Path.Circle`.
- `Animation` lists your animations, such as `Animation.Walk_Cycle`.
- `L2Image` lists your Layer 2 images, such as `L2Image.title`.
- `TileFlag` lists the labels you give the eight tile flag bits.

Names that contain spaces or symbols are changed to valid identifiers. For
example, `Intro Path` becomes `Path.Intro_Path`.

## Full function reference

Each built-in is listed below, grouped by what it does. Each entry shows the
signature, what the function does, and its parameters and return value.

## Text and display

### `print`

```text
print(...values)
```

Prints integers and strings one after another, with no separators. Uses the
current text cursor.

- Parameters: `values`, any number of integers or strings.

### `println`

```text
println(...values)
```

Prints the values like `print()`, then moves to a new line. Works with no
values, which moves to a new line on its own.

- Parameters: `values`, any number of integers or strings.

### `print_at`

```text
print_at(x, y, ...values)
```

Moves to a text position and prints the values. Nothing is printed if the
position is off the text area.

- Parameters:
  - `x`: column, 0 to 31.
  - `y`: row, 0 to 21.
  - `values`: integers or strings.

Example:

```text
print_at(10, 4, "SCORE ", score)
```

### `print_target`

```text
print_target(PrintTarget target)
```

Chooses whether subsequent text is rendered on the ULA screen or on Layer 2.
Both targets share the same text cursor. The default is
`PrintTarget.ula`.

- Parameters:
  - `target`: `PrintTarget.ula` or `PrintTarget.layer2`.

The ULA target uses 32 columns by 24 rows. Layer 2 text uses 32 columns by 24
rows in 256×192 mode and 40 columns by 32 rows in 320×256 mode. Switching to
Layer 2 reserves the Layer 2 pages and enables Layer 2.

### `debug_log`

```text
debug_log(...values)
```

Writes a line to the Console in the local preview. Use it for temporary
checks. It does not print on the game screen, and native builds ignore it.

- Parameters: `values`, integers or strings.

## ULA attributes

These settings apply to text printed with `print`, `println`, and `print_at`,
and to `ula_cls()`. The defaults are ink 0 (black), paper 7 (white), flash off,
and bright off.

### `ula_ink`

```text
ula_ink(color)
```

Sets the ink color for text and for `ula_cls()`.

- Parameters:
  - `color`: Spectrum color 0 to 7. Invalid values are ignored.

### `ula_paper`

```text
ula_paper(color)
```

Sets the paper color for text and for `ula_cls()`.

- Parameters:
  - `color`: Spectrum color 0 to 7. Invalid values are ignored.

### `ula_flash`

```text
ula_flash(enabled)
```

Turns flashing text and cells on or off. Changes only the flash setting.

- Parameters:
  - `enabled`: 1 for on, 0 for off.

### `ula_bright`

```text
ula_bright(enabled)
```

Turns bright text and cells on or off. Changes only the bright setting.

- Parameters:
  - `enabled`: 1 for on, 0 for off.

### `ula_border`

```text
ula_border(color)
```

Sets the border color. It does not change the current attribute.

- Parameters:
  - `color`: Spectrum color 0 to 7. Invalid values are ignored.

### `l2_ink`

```text
l2_ink(color)
```

Sets the glyph color for text printed after `print_target(PrintTarget.layer2)`.
The value is a Layer 2 palette index from 0 to 255.

### `l2_paper`

```text
l2_paper(color)
```

Sets the cell background for text printed on Layer 2. The value is a Layer 2
palette index from 0 to 255. The default paper index is 0 and is transparent;
the default ink index is 255.

## Palette

### `rgb`

```text
rgb(r, g, b): int
```

Builds a 9-bit color from red, green, and blue channels. Pass the result to
the `palette_` functions.

- Parameters:
  - `r`, `g`, `b`: channel values, 0 to 7.
- Returns: the packed color, `(r << 6) | (g << 3) | b`.

### `palette_set`

```text
palette_set(Palette palette, index, color)
```

Sets one color in a palette.

- Parameters:
  - `palette`: a `Palette` member.
  - `index`: entry number, 0 to 255.
  - `color`: a 9-bit color, 0 to 511. Use `rgb()` to build one.

Invalid values are ignored.

### `palette_get`

```text
palette_get(Palette palette, index): int
```

Reads one color from a palette.

- Parameters:
  - `palette`: a `Palette` member.
  - `index`: entry number, 0 to 255.
- Returns: the 9-bit color. An invalid palette or index returns 0.

### `palette_fill`

```text
palette_fill(Palette palette, first, count, color)
```

Sets a range of entries to one color.

- Parameters:
  - `palette`: a `Palette` member.
  - `first`: first entry number.
  - `count`: number of entries, 1 to 256. The range must end at entry 255 or earlier.
  - `color`: a 9-bit color, 0 to 511.

### `palette_ramp`

```text
palette_ramp(Palette palette, first, count, from, to)
```

Fills a range with a smooth blend from one color to another. The first entry
gets `from` and the last entry gets `to`.

- Parameters:
  - `palette`: a `Palette` member.
  - `first`: first entry number.
  - `count`: number of entries, at least 2.
  - `from`: color at the first entry.
  - `to`: color at the last entry.

### `palette_rotate`

```text
palette_rotate(Palette palette, first, count, steps)
```

Shifts the colors in a range along the range. Colors that move past the end
wrap around to the start.

- Parameters:
  - `palette`: a `Palette` member.
  - `first`: first entry number.
  - `count`: number of entries in the range.
  - `steps`: how far to shift. Positive values move colors to higher
    entries, negative values to lower entries. Larger values wrap around `count`.

### `palette_copy`

```text
palette_copy(Palette dst, Palette src)
```

Copies all 256 entries from one palette to another.

- Parameters:
  - `dst`: palette to change.
  - `src`: palette to copy from.

### `palette_show`

```text
palette_show(Palette palette)
```

Makes a palette the active one for its layer. The other palette for that
layer is not changed.

- Parameters:
  - `palette`: a `Palette` member.

### `palette_reset`

```text
palette_reset(Palette palette)
```

Restores the default colors for a palette. Sprite and tile palettes return to
your project's colors. ULA and Layer 2 return to the standard system palette.

- Parameters:
  - `palette`: a `Palette` member.

### `palette_save`

```text
palette_save(Palette palette)
```

Saves the current colors of a palette. Each palette keeps one saved copy, and
saving again replaces it. The saved copy is used by `palette_blend()` and
`palette_restore()`.

- Parameters:
  - `palette`: a `Palette` member.

### `palette_blend`

```text
palette_blend(Palette palette, first, count, color, amount)
```

Moves a range of colors from their saved values towards a target color. Does
nothing until the palette has been saved with `palette_save()`.

- Parameters:
  - `palette`: a `Palette` member.
  - `first`: first entry number.
  - `count`: number of entries in the range.
  - `color`: the target color, 0 to 511.
  - `amount`: how far to move, from 0 (no change) to 255 (the target color).

Example that fades sprite colors to black, then restores them:

```text
palette_save(Palette.sprites)
palette_blend(Palette.sprites, 0, 256, 0, 128)
palette_restore(Palette.sprites)
```

### `palette_restore`

```text
palette_restore(Palette palette)
```

Restores a palette to the colors saved with `palette_save()`. Does nothing if
the palette was never saved.

- Parameters:
  - `palette`: a `Palette` member.

## Sprites and patterns

### `sprite`

```text
sprite(slot, pattern, x, y)
```

Sets a sprite's picture and position, then shows it. This is the simplest way
to draw a moving sprite.

- Parameters:
  - `slot`: sprite slot, 0 to 127.
  - `pattern`: pattern number, 0 to 63.
  - `x`, `y`: screen position. Independent sprites use 0 to 511 for `x`
    and `y`.

Example:

```text
const uint PLAYER = 0
sprite(PLAYER, 16, player_x, player_y)
```

### `sprite_def`

```text
sprite_def(slot, pattern)
```

Sets up a slot as an independent sprite with a pattern. The sprite starts at
(0, 0) and is hidden. Use this in setup code to reserve a slot.

- Parameters:
  - `slot`: sprite slot, 0 to 127.
  - `pattern`: pattern number, 0 to 63.

### `sprite_group`

```text
sprite_group(slot, pattern, w, h, SpriteGroupType type)
```

Creates a group of sprites that move together. The group starts hidden at
(0, 0). Its parts use the slot numbers and patterns that follow `slot`.

- Parameters:
  - `slot`: slot for the group's first part, which controls the whole group.
  - `pattern`: pattern for the first part.
  - `w`, `h`: width and height in parts, 1 to 8 each.
  - `type`: a `SpriteGroupType` member.

Parts that come after the first use the next slots and the patterns that
follow. The whole group must fit in slots 0 to 127 and patterns 0 to 63.

### `sprite_pos`

```text
sprite_pos(slot, x, y)
```

Moves a sprite and shows it. For a group, moving its first part moves the whole group.

- Parameters:
  - `slot`: sprite slot, 0 to 127.
  - `x`, `y`: screen position. Independent sprites use 0 to 511. Parts of a
    group use offsets from the group's first part, -128 to 127.

### `sprite_frame`

```text
sprite_frame(slot, pattern)
```

Changes only the picture of a sprite. The position does not change.

- Parameters:
  - `slot`: sprite slot, 0 to 127.
  - `pattern`: pattern number, 0 to 63.

### `sprite_hide`

```text
sprite_hide(slot)
```

Hides a sprite. Its position and picture are kept. Use `sprite()` or
`sprite_pos()` to show it again.

- Parameters:
  - `slot`: sprite slot, 0 to 127.

### `sprite_reset`

```text
sprite_reset(slot)
```

Hides a sprite and resets its position, picture, and transforms. The slot
becomes an independent sprite. Parts of a group that follow it are released too.

- Parameters:
  - `slot`: sprite slot, 0 to 127.

### `sprite_flip`

```text
sprite_flip(slot, flip_x, flip_y)
sprite_flip(slot, flip_x)  # flip_y defaults to 0
```

Mirrors a sprite horizontally and vertically. Other settings are kept.

- Parameters:
  - `slot`: sprite slot, 0 to 127.
  - `flip_x`: 1 to mirror left to right, 0 for normal.
  - `flip_y`: 1 to mirror top to bottom, 0 for normal.

### `sprite_rotate`

```text
sprite_rotate(slot, on)
```

Turns 90-degree clockwise rotation on or off for one sprite.

- Parameters:
  - `slot`: sprite slot, 0 to 127.
  - `on`: 1 to rotate, 0 to turn rotation off.

### `sprite_scale`

```text
sprite_scale(slot, sx, sy)
```

Makes a sprite larger. Position, picture, and visibility are kept.

- Parameters:
  - `slot`: sprite slot, 0 to 127.
  - `sx`: horizontal scale, 1, 2, 4, or 8.
  - `sy`: vertical scale, 1, 2, 4, or 8.

### `sprite_x`

```text
sprite_x(slot): int
```

Reads a sprite's stored x position, whether it is shown or hidden. The value
is the absolute position for an independent sprite, or the offset for a part of
a group. It does not include group transforms.

- Parameters:
  - `slot`: sprite slot, 0 to 127.
- Returns: the stored x position. An invalid slot returns 0.

### `sprite_y`

```text
sprite_y(slot): int
```

Reads a sprite's stored y position. Works like `sprite_x()`.

- Parameters:
  - `slot`: sprite slot, 0 to 127.
- Returns: the stored y position. An invalid slot returns 0.

### `pattern_load`

```text
pattern_load(set, first, count, target?)
```

Copies patterns from a pattern set into the hardware pattern slots 0 to 63.
Use it before showing sprites that need patterns from another set. The copy is
finished when the call returns.

- Parameters:
  - `set`: source set. FREE has set 0 only. PRO has sets 0 to 3.
  - `first`: first source pattern, 0 to 63.
  - `count`: number of patterns to copy, at least 1.
  - `target`: first hardware slot to copy into, 0 to 63. If omitted, the
    patterns go to the same numbers they came from (`first`).

Example that copies patterns 30 to 39 of set 1 into slots 5 to 14:

```text
pattern_load(1, 30, 10, 5)
```

Notes: call this during setup or a level change. Do not call it from an
animation, a path, or a sprite update.

### `sprite_clip`

```text
sprite_clip(x1, y1, x2, y2)
```

Sets the area where sprites are drawn. Sprites outside it are hidden. Use
`sprite_clip(0, 0, 319, 255)` to restore the full screen.

- Parameters:
  - `x1`, `y1`: top-left corner, 0 to 319 and 0 to 255.
  - `x2`, `y2`: bottom-right corner, inclusive, 0 to 319 and 0 to 255.

The horizontal edges are rounded to pairs of pixels. An invalid rectangle
leaves the old area in place.

## Tiles and maps

### `map`

```text
map(x, y, w, h, at_x, at_y)
```

Copies a rectangle of world tiles onto the screen tilemap. Use
`map(x, y, 40, 32, 0, 0)` to fill the whole screen, which also enables
`map_scroll()`. A valid call turns the tilemap on.

- Parameters:
  - `x`, `y`: top-left tile in the world.
  - `w`, `h`: width and height in tiles.
  - `at_x`, `at_y`: top-left screen tile, 0 to 39 and 0 to 31.

The destination is clipped to the screen; the call does nothing if the source
rectangle does not fit the world or the destination is outside the tilemap.

### `map_scroll`

```text
map_scroll(dx, dy)
```

Scrolls the tilemap by a number of world pixels. Works after a full-screen `map()`
call. The map moves through the whole world and wraps only at the world's edges.
A new full-screen `map()` call resets the view. A single scroll larger than one
screen is not supported; call `map()` again for a large reposition.

- Parameters:
  - `dx`, `dy`: pixels to scroll. Negative values scroll the other way.

### `map_hide`

```text
map_hide()
```

Hides the tilemap. Its tiles and scroll position are kept.

### `map_show`

```text
map_show()
```

Shows the tilemap again.

### `map_width`

```text
map_width(): uint
```

Returns the world width in maps.

### `map_height`

```text
map_height(): uint
```

Returns the world height in maps.

### `map_view_x`

```text
map_view_x()
```

Returns the world-pixel X coordinate of the screen's top-left corner. Returns
0 when no map view is active.

### `map_view_y`

```text
map_view_y()
```

Returns the world-pixel Y coordinate of the screen's top-left corner. Returns
0 when no map view is active.

### `map_sprite`

```text
map_sprite(slot, wx, wy)
```

Places sprite `slot` at a world-pixel position. It computes the screen position
from `map_view_x()` and `map_view_y()`, shows the sprite when visible, and hides
it if it is fully outside the 320×256 screen.

### `tile_get`

```text
tile_get(tx, ty)
```

Reads a tile from the world.

- Parameters:
  - `tx`, `ty`: tile position in the world.
- Returns: the tile number. Positions outside the world return 0.

### `tile_set`

```text
tile_set(tx, ty, id)
```

Changes a tile in the world. The change also shows on screen.

- Parameters:
  - `tx`, `ty`: tile position in the world.
  - `id`: tile number, 0 to 255.

### `tile_flags`

```text
tile_flags(id)
```

Reads the eight flag bits for a tile type. You define what the bits mean, for
example bit 0 for solid. The `TileFlag` enum names them.

- Parameters:
  - `id`: tile number, 0 to 255.
- Returns: the flag bits, 0 to 255. An invalid tile number returns 0.

### `tile_set_flags`

```text
tile_set_flags(id, flags)
```

Sets the eight flag bits for a tile type.

- Parameters:
  - `id`: tile number, 0 to 255.
  - `flags`: flag bits, 0 to 255.

### `map_clip`

```text
map_clip(x1, y1, x2, y2)
```

Sets the area where the tilemap is drawn. Use `map_clip(0, 0, 319, 255)` to
restore the full screen.

- Parameters:
  - `x1`, `y1`: top-left corner, 0 to 319 and 0 to 255.
  - `x2`, `y2`: bottom-right corner, inclusive, 0 to 319 and 0 to 255.

The horizontal edges are rounded to pairs of pixels. An invalid rectangle
leaves the old area in place.

## Layer order

### `layer_order`

```text
layer_order(LayerOrder order)
```

Chooses which layer is drawn on top: sprites, Layer 2, or the ULA. The default
is `LayerOrder.slu`, with sprites on top.

- Parameters:
  - `order`: a `LayerOrder` member.

Example that draws sprites behind everything:

```text
layer_order(LayerOrder.uls)
```

## Layer 2

Layer 2 is a bitmap layer with its own 8-bit colors. Color 0 is transparent
at startup. It is drawn above the ULA and below sprites by default. The screen
is 256×192 or 320×256 pixels in both editions.

Pixel and line functions ignore points outside the screen. Reads outside the
screen return 0.

### `l2_cls`

```text
l2_cls(color)
```

Fills the whole Layer 2 screen with one color. The clip rectangle does not limit it.

- Parameters:
  - `color`: 8-bit color index, 0 to 255.

### `l2_setpixel`

```text
l2_setpixel(x, y, color)
```

Sets one Layer 2 pixel.

- Parameters:
  - `x`, `y`: pixel position.
  - `color`: 8-bit color index, 0 to 255.

### `l2_getpixel`

```text
l2_getpixel(x, y)
```

Reads one Layer 2 pixel.

- Parameters:
  - `x`, `y`: pixel position.
- Returns: the color index, or 0 when the position is off the screen.

### `l2_line`

```text
l2_line(x1, y1, x2, y2, color)
```

Draws a line from one point to another, including both end points. Parts of
the line that are off the screen are not drawn.

- Parameters:
  - `x1`, `y1`: start point.
  - `x2`, `y2`: end point.
  - `color`: 8-bit color index, 0 to 255.

### `l2_clip`

```text
l2_clip(x1, y1, x2, y2)
```

Sets the area of Layer 2 that is shown. Use
`l2_clip(0, 0, l2_width() - 1, l2_height() - 1)` to show the whole screen.

- Parameters:
  - `x1`, `y1`: top-left corner, inside the screen.
  - `x2`, `y2`: bottom-right corner, inclusive, inside the screen.

An invalid rectangle leaves the old area in place.

### `l2_scroll`

```text
l2_scroll(dx, dy)
```

Moves the displayed Layer 2 picture by a number of pixels. The pixels wrap at the
edges of the screen. The stored picture does not change.

- Parameters:
  - `dx`, `dy`: pixels to scroll. Positive values move the picture left and up.

### `l2_mode`

```text
l2_mode(L2Mode mode)
```

Selects the Layer 2 screen size. Changing the mode resets scroll and clip to
the full screen. It does not change the pixels.

- Parameters:
  - `mode`: an `L2Mode` member.

### `l2_width`

```text
l2_width(): int
```

Gives the width of the Layer 2 screen in the current mode.

- Returns: 256, or 320 in the 320×256 mode.

### `l2_height`

```text
l2_height(): int
```

Gives the height of the Layer 2 screen in the current mode.

- Returns: 192, or 256 in the 320×256 mode.

## Layer 2 images

These functions copy images from the Layer 2 image editor onto the Layer 2
screen. Each image was made for either the 256×192 or the 320×256 screen.
`l2_load()` switches Layer 2 to the image's screen. `l2_load_palette()` and
`l2_load_rect()` need the image to match the current mode.

Example:

```text
if l2_load(L2Image.title) != 0
  debug_log("title failed: ", l2_error())
end
```

### `l2_load`

```text
l2_load(L2Image image[, L2LoadFlags flags]): int
```

Loads a whole image. It switches Layer 2 to the image's screen mode first, so
you do not need to call `l2_mode()`. By default it copies the pixels and the
image's main palette.

- Parameters:
  - `image`: an `L2Image` member.
  - `flags`: optional `L2LoadFlags` values, combined with `|`. Use this to
    choose what is copied.
- Returns: an error code. `0` means success. See `L2Error`.

### `l2_load_palette`

```text
l2_load_palette(L2Image image[, Palette palette]): int
```

Copies only the palette of an image into a Layer 2 palette. The image must
match the current Layer 2 mode.

- Parameters:
  - `image`: an `L2Image` member.
  - `palette`: `Palette.layer2` (default) or `Palette.layer2_alt`.
- Returns: an error code. `0` means success. See `L2Error`.

### `l2_load_rect`

```text
l2_load_rect(L2Image image, sx, sy, w, h, dx, dy[, L2LoadFlags flags]): int
```

Copies a rectangle of an image onto the Layer 2 screen. The image must match the
current Layer 2 mode.

- Parameters:
  - `image`: an `L2Image` member.
  - `sx`, `sy`: top-left corner of the rectangle in the image.
  - `w`, `h`: width and height of the rectangle. Both must be above 0.
  - `dx`, `dy`: where the rectangle goes on the Layer 2 screen. Parts that are
    off the screen are not copied.
  - `flags`: optional. Use `L2LoadFlags.SKIP_TRANSPARENT` to leave the screen
    unchanged where the image is transparent.
- Returns: an error code. `0` means success. See `L2Error`.

### `l2_image_count`

```text
l2_image_count(): int
```

Gives the number of images in the project.

- Returns: the number of Layer 2 images.

### `l2_image_mode`

```text
l2_image_mode(L2Image image): int
```

Gives the screen mode of an image.

- Parameters:
  - `image`: an `L2Image` member.
- Returns: `0` for 256×192 or `1` for 320×256. An invalid image returns 0 and
  sets the error to `L2Error.BAD_IMAGE`.

### `l2_error`

```text
l2_error(): L2Error
```

Gives the result of the last Layer 2 image call.

- Returns: an `L2Error` member. `L2Error.OK` means the last call succeeded.

## ULA graphics

The ULA is the Spectrum's main bitmap screen. Its pixels are 0 (paper) or 1
(ink). Each 8×8 cell also has an attribute that sets its colors.

### `ula_cls`

```text
ula_cls()
```

Clears the ULA screen to paper. Every cell gets the current attribute (see
`ula_ink()`, `ula_paper()`, `ula_flash()`, and `ula_bright()`).

### `ula_setpixel`

```text
ula_setpixel(x, y, bit)
```

Sets one ULA pixel.

- Parameters:
  - `x`, `y`: pixel position.
  - `bit`: 0 for paper, 1 for ink.

### `ula_getpixel`

```text
ula_getpixel(x, y)
```

Reads one ULA pixel.

- Parameters:
  - `x`, `y`: pixel position.
- Returns: 0 or 1. Positions off the screen return 0.

### `ula_line`

```text
ula_line(x1, y1, x2, y2, bit)
```

Draws a line on the ULA screen, including both end points.

- Parameters:
  - `x1`, `y1`: start point.
  - `x2`, `y2`: end point.
  - `bit`: 0 for paper, 1 for ink.

### `ula_clip`

```text
ula_clip(x1, y1, x2, y2)
```

Sets the area of the ULA screen that is shown. Use `ula_clip(0, 0, 255, 191)`
to show the whole screen.

- Parameters:
  - `x1`, `y1`: top-left corner, inside the screen.
  - `x2`, `y2`: bottom-right corner, inclusive, inside the screen.

An invalid rectangle leaves the old area in place.

### `ula_scroll`

```text
ula_scroll(dx, dy)
```

Moves the displayed ULA picture by a number of pixels. The pixels wrap at the
edges of the screen. The stored picture does not change.

- Parameters:
  - `dx`, `dy`: pixels to scroll. Positive values move the picture left and up.

### `ula_setattr`

```text
ula_setattr(x, y, attribute)
```

Sets the attribute for the 8×8 cell that contains a pixel. The attribute
byte is made of these bits:

- Bit 7: flash.
- Bit 6: bright.
- Bits 5 to 3: paper color.
- Bits 2 to 0: ink color.

- Parameters:
  - `x`, `y`: any pixel inside the cell.
  - `attribute`: attribute byte, 0 to 255. Pixels are not changed.

### `ula_getattr`

```text
ula_getattr(x, y)
```

Reads the attribute byte of the 8×8 cell that contains a pixel.

- Parameters:
  - `x`, `y`: any pixel inside the cell.
- Returns: the attribute byte. Positions off the screen return 0.

## Sound

### `sfx`

```text
sfx(Sfx sound[, note[, volume]])
```

Plays a sound effect on one of the three AY sound channels.

- Parameters:
  - `sound`: an `Sfx` member from your project.
  - `note`: optional MIDI note, 0 to 127. Overrides the base note saved with the effect.
  - `volume`: optional volume, 0 to 15. Overrides the volume saved with the effect.

Invalid values are ignored. If you leave out `note` or `volume`, the
values saved in the Sound Effects editor are used.

Example:

```text
sfx(Sfx.jump)
sfx(Sfx.jump, 60, 12)
```

### `music`

```text
music(orderIndex, row)
music(startOrder, endOrder, row)
music(-1)
```

Starts playing a song. `music(-1)` stops it.

- Parameters:
  - `orderIndex`: the position in the song order to start from, 0 to 31.
  - `startOrder`: first order position to play in the range.
  - `endOrder`: last order position to play in the range, inclusive. Use `-1`
    to play to the end of the song order.
  - `row`: the row to start from in each order position, 0 to 31.

The two-argument form starts at `orderIndex` and loops through the whole song
order. The three-argument form loops through the range from `startOrder` to
`endOrder`. Both ends are included.

For example:

```text
music(0, 0)          # play the whole song from the start
music(2, 6, 0)       # loop order positions 2 to 6
music(-1)            # stop the music
```

## Timing and random numbers

### `frame`

```text
frame()
```

Counts frames since startup. The counter goes back to 0 after 65535.

- Returns: the frame count, 0 to 65535.

### `wait`

```text
wait(framecount)
```

Pauses the program for a number of frames. Music and sound keep playing
during the pause.

- Parameters:
  - `framecount`: number of frames, 0 to 65535. Zero returns at once.

### `rnd`

```text
rnd()
```

Gives a random number. Each value from 1 to 65535 comes up once before the
sequence repeats. It never returns 0.

- Returns: a random number from 1 to 65535.

Example that rolls a six-sided die:

```text
uint roll = rnd() % 6 + 1
```

### `rnd_range`

```text
rnd_range(a, b)
```

Gives a random number between two values. Both values are included. If `a` is
greater than `b`, they are swapped.

- Parameters:
  - `a`, `b`: lowest and highest values. If either is `uint`, the comparison
    is unsigned. Otherwise it is signed.
- Returns: a random number from the range.

### `randomize`

```text
randomize(seed)
```

Sets the starting point of the random sequence. A non-zero seed gives the same
sequence each time. A seed of 0 mixes the frame counter, the current scanline,
and the Z80 `R` register.

- Parameters:
  - `seed`: number from 0 to 65535.

For a less predictable sequence, call `randomize(0)` after startup, for example
in `update()` after the player presses a key.

## Math

### `abs`

```text
abs(value)
```

Gives the absolute value (the value without its sign).

- Parameters:
  - `value`: a number.
- Returns: the absolute value.

### `min`

```text
min(a, b)
```

Gives the smaller of two values.

- Parameters:
  - `a`, `b`: numbers. If either is `uint`, both are compared as unsigned.
- Returns: the smaller value.

### `max`

```text
max(a, b)
```

Gives the larger of two values.

- Parameters:
  - `a`, `b`: numbers. If either is `uint`, both are compared as unsigned.
- Returns: the larger value.

### `clamp`

```text
clamp(value, lower, upper)
```

Keeps a value inside a range. If `lower` is greater than `upper`, the two are swapped.

- Parameters:
  - `value`: the value to limit.
  - `lower`, `upper`: the smallest and largest allowed values, both included.
- Returns: `value`, or the nearest limit if it is outside the range.

### `sign`

```text
sign(value)
```

Gives the sign of a number.

- Parameters:
  - `value`: a number.
- Returns: `-1` if negative, `0` if zero, or `1` if positive.

## Collision

### `overlap`

```text
overlap(x1, y1, w1, h1, x2, y2, w2, h2)
```

Positions are signed, so rectangles that are partly off-screen work. Rectangles
that only touch along an edge do not overlap. A rectangle with zero width or
height never overlaps.

- Parameters:
  - `x1`, `y1`, `w1`, `h1`: position and size of the first rectangle.
  - `x2`, `y2`, `w2`, `h2`: position and size of the second rectangle.
- Returns: 1 if they overlap, otherwise 0.

Example:

```text
if overlap(player_x, player_y, 16, 16, enemy_x, enemy_y, 16, 16)
  lives = lives - 1
end
```

### `sprite_hit`

```text
sprite_hit(a, b): byte
```

Tests whether two visible sprites overlap. Hitboxes follow the selected
sprite pattern, animation origin and piece offsets, and sprite flips,
rotation and scale. Invisible or slot-out-of-range sprites do not hit.

- Parameters:
  - `a`, `b`: sprite slots, 0 to 127.
- Returns: 1 when the visible hitboxes overlap, otherwise 0.

### `sprite_hit_any`

```text
sprite_hit_any(slot, first, count): int
```

Checks a range of sprite slots against `slot` and returns the first hit.

- Parameters:
  - `slot`: the sprite to test.
  - `first`: first slot in the range.
  - `count`: number of slots to check, 0 to 128.
- Returns: the first overlapping slot, or -1 when none overlaps.

### `sprite_hit_rect`

```text
sprite_hit_rect(slot, x, y, w, h): byte
```

Tests a sprite's hitbox against a screen-pixel rectangle.

- Parameters:
  - `slot`: sprite slot, 0 to 127.
  - `x`, `y`: top-left of the rectangle.
  - `w`, `h`: rectangle size.
- Returns: 1 when the hitboxes overlap the rectangle, otherwise 0.

### `sprite_hitbox`

```text
sprite_hitbox(slot, x, y, w, h)
sprite_hitbox(slot)
```

Overrides or restores the hitbox for one sprite. The five-argument form
defines a hitbox relative to the sprite's origin. Set `w` or `h` to zero to
disable hit testing for that slot. The one-argument form restores the normal
pattern or animation hitbox.

- Parameters:
  - `slot`: sprite slot, 0 to 127.
  - `x`, `y`: hitbox offset, -128 to 127.
  - `w`, `h`: hitbox size, 0 to 255.

### `map_collide`

```text
map_collide(x, y, w, h, flags)
```

Checks whether a world-pixel rectangle touches a tile that has any of the
given flag bits set. Off-screen area inside the world is tested normally; only
area outside the world is empty. Use `tile_set_flags()` to set the bits for
each tile.

- Parameters:
  - `x`, `y`: top-left corner of the rectangle, in world pixels.
  - `w`, `h`: width and height in pixels. `w` is 0 to 320 and `h` is 0 to 256.
  - `flags`: flag bits to look for, 0 to 255.
- Returns: 1 if a matching tile is touched, otherwise 0. A zero size or zero
  `flags` returns 0.

Example:

```text
const uint SOLID = 1

if map_collide(player_x, player_y, 16, 16, SOLID)
  player_x = player_x - 1
end
```

## Input

Input functions read the keyboard, joysticks, and mouse. The `key_pressed()`,
`joy_pressed()`, and `mouse_pressed()` functions return 1 only in the frame where a button
goes down.

### `key`

```text
key(Key key): uint
```

Checks whether a key is held down.

- Parameters:
  - `key`: a `Key` member.
- Returns: 1 while the key is held, otherwise 0.

### `key_pressed`

```text
key_pressed(Key key): uint
```

Checks whether a key was pressed in this frame.

- Parameters:
  - `key`: a `Key` member.
- Returns: 1 in the frame the key goes down, otherwise 0.

### `joy`

```text
joy(port, Joystick buttons): uint
```

Checks whether any of the given joystick buttons is held.

- Parameters:
  - `port`: 0 for the left joystick, 1 for the right.
  - `buttons`: one or more `Joystick` members, combined with `|`.
- Returns: 1 if any of the buttons is held, otherwise 0.

Using a joystick function switches a joystick that is not already in Kempston
or Mega Drive mode to Kempston mode at startup. The fire2, fire3, start, x, y,
and z buttons need a Mega Drive pad.

Example:

```text
if joy(0, Joystick.left)
  player_x = player_x - 1
end
```

### `joy_pressed`

```text
joy_pressed(port, Joystick buttons): uint
```

Checks whether any of the given joystick buttons was pressed in this frame.

- Parameters:
  - `port`: 0 for the left joystick, 1 for the right.
  - `buttons`: one or more `Joystick` members, combined with `|`.
- Returns: 1 in the frame a button goes down, otherwise 0.

### `mouse_x`

```text
mouse_x()
```

Gives the horizontal position of the mouse pointer.

- Returns: 0 to 319. The pointer starts at 160.

### `mouse_y`

```text
mouse_y()
```

Gives the vertical position of the mouse pointer. Y increases downwards.

- Returns: 0 to 255. The pointer starts at 128.

### `mouse_btn`

```text
mouse_btn(MouseButton buttons): uint
```

Checks whether any of the given mouse buttons is held.

- Parameters:
  - `buttons`: one or more `MouseButton` members, combined with `|`.
- Returns: 1 if any of the buttons is held, otherwise 0.

### `mouse_pressed`

```text
mouse_pressed(MouseButton buttons): uint
```

Checks whether any of the given mouse buttons was pressed in this frame.

- Parameters:
  - `buttons`: one or more `MouseButton` members, combined with `|`.
- Returns: 1 in the frame a button goes down, otherwise 0.

## Paths and directions

Paths move a sprite along a route that you draw in the Paths editor. Each
path is a list of points with speed and timing settings. Path callbacks are
described under [Callbacks](#callbacks).

### `path_start`

```text
path_start(Path path, slot, x, y): uint
path_start(Path path, slot): uint
path_start(Path path, slot, x, y, PathMirror mirror): uint
```

Starts a path on a sprite slot. The path is anchored at `x` and `y`. The
sprite starts at the anchor plus the path's first offset. Starting a path on a slot
that already has one restarts it.

- Parameters:
  - `path`: a `Path` member from your project.
  - `slot`: sprite slot, 0 to 127.
  - `x`, `y`: anchor position. The sprite starts at the anchor plus the
    path's first offset.
  - `mirror`: optional `PathMirror` member. It mirrors the route around the
    anchor for the five-argument form.
- Returns: the starting direction, or `PathStatus.none` if the path could
  not start.

The two-argument form uses the sprite's current position (`sprite_x()` and
`sprite_y()`) as the anchor. It does not move the sprite when the path starts,
so you can chain paths from where the sprite already is. You must give both
`x` and `y`, or neither.

The five-argument form mirrors the path around its anchor. Use
`PathMirror.x`, `PathMirror.y`, or `PathMirror.both` to reverse the route
horizontally, vertically, or in both directions. `PathMirror.none` selects
normal playback.

Paths work in the VM preview and in native Spectrum Next builds. Each path
you create in the Paths editor becomes a member of the `Path` enum. Spaces in
the name become underscores, so a path called `Intro Path` is `Path.Intro_Path`.

Free projects can use up to 8 paths, and PRO projects up to 64. Up to 16
paths can be active at once by default. You can change this from 1 to 32 in
the Project menu. Starting a path when that limit is reached returns
`PathStatus.none`. Restarting a path on a slot that is already active always
works.

Example that starts a path called `Circle` on sprite 0, with its anchor at the
centre of the screen:

```text
sprite_def(0, 0)
path_start(Path.Circle, 0, 160, 128)
```

Example that starts the same path from the sprite's current position:

```text
sprite_def(0, 0)
sprite_pos(0, 160, 128)
path_start(Path.Circle, 0)
```

### `path_stop`

```text
path_stop(slot)
```

Stops the path on a slot. The sprite stays where it is.

- Parameters:
  - `slot`: sprite slot, 0 to 127.

### `path_pause`

```text
path_pause(slot, paused)
```

Pauses or resumes the path on a slot.

- Parameters:
  - `slot`: sprite slot, 0 to 127.
  - `paused`: 1 to pause, 0 to resume.

### `path_speed`

```text
path_speed(slot, percent)
```

Sets the speed of the path on a slot, as a percentage of its normal speed.

- Parameters:
  - `slot`: sprite slot, 0 to 127.
  - `percent`: speed, 10 to 400. 100 is normal speed.

### `path_anchor`

```text
path_anchor(slot, x, y)
```

Moves the anchor of a running path without restarting it. The sprite moves
with the anchor.

- Parameters:
  - `slot`: sprite slot, 0 to 127.
  - `x`, `y`: new anchor position.

### `path_active`

```text
path_active(slot)
```

Checks whether a path is running on a slot.

- Parameters:
  - `slot`: sprite slot, 0 to 127.
- Returns: 1 if a path is running, otherwise 0.

### `path_x`

```text
path_x(slot)
```

Reads the current x position of the path on a slot.

- Parameters:
  - `slot`: sprite slot, 0 to 127.
- Returns: the x position, or 0 if no path is running on the slot.

### `path_y`

```text
path_y(slot)
```

Reads the current y position of the path on a slot.

- Parameters:
  - `slot`: sprite slot, 0 to 127.
- Returns: the y position. Returns 0 if no path is running on the slot.

### `path_dir`

```text
path_dir(slot): uint
```

Reads the direction the path on a slot is moving in.

- Parameters:
  - `slot`: sprite slot, 0 to 127.
- Returns: a `Direction` value, or `PathStatus.none` if no path is running.

### `dir_step`

```text
dir_step(Direction dir, n): uint
```

Converts a direction to the nearest of `n` equal steps, counted clockwise from
up. It is useful for picking a movement direction from a smaller set.

- Parameters:
  - `dir`: a `Direction` value.
  - `n`: number of steps. Must be 4, 8, 16, or 32. Other values are a compile
    error when they are known in advance.
- Returns: the step number from 0 to `n` - 1, where 0 is up. Invalid dynamic
  arguments return 0.

Example:

```text
uint step = dir_step(Direction.right, 4)   # step 1
```

### `dir_dx`

```text
dir_dx(Direction dir, len): int
```

Gives the horizontal part of a movement of length `len` in a direction.

- Parameters:
  - `dir`: a `Direction` value.
  - `len`: length of the movement, -32768 to 32767.
- Returns: the horizontal change.

Notes: this function is currently available only in the VM preview.

### `dir_dy`

```text
dir_dy(Direction dir, len): int
```

Gives the vertical part of a movement of length `len` in a direction. Y
increases downwards.

- Parameters:
  - `dir`: a `Direction` value.
  - `len`: length of the movement, -32768 to 32767.
- Returns: the vertical change.

Notes: this function is currently available only in the VM preview.

## Animations

Animations play a sequence of frames that you build in the Anims editor. Each
animation has a pattern set (0 to 3) and a slot offset (-63 to 63). Load its
patterns into the hardware slots with `pattern_load()` before you play it.
Animations made of several pieces use consecutive sprite slots, starting at
the slot you pass to `anim_play()`.

### `anim_play`

```text
anim_play(slot, Animation anim)
```

Starts an animation on a sprite slot. The slot is the first argument. If the
same animation is already playing on that slot, nothing changes.

- Parameters:
  - `slot`: sprite slot, 0 to 127.
  - `anim`: an `Animation` member from your project.

Example:

```text
anim_play(0, Animation.Walk_Cycle)
```

### `anim_restart`

```text
anim_restart(slot, Animation anim)
```

Starts an animation on a sprite slot from its first frame, even if it is
already playing.

- Parameters:
  - `slot`: sprite slot, 0 to 127.
  - `anim`: an `Animation` member from your project.

### `anim_stop`

```text
anim_stop(slot)
```

Stops the animation on a slot. The sprite stays on its current frame.

- Parameters:
  - `slot`: sprite slot, 0 to 127.

### `anim_pause`

```text
anim_pause(slot)
```

Pauses the animation on a slot.

- Parameters:
  - `slot`: sprite slot, 0 to 127.

### `anim_resume`

```text
anim_resume(slot)
```

Resumes a paused animation on a slot.

- Parameters:
  - `slot`: sprite slot, 0 to 127.

### `anim_speed`

```text
anim_speed(slot, speed)
```

Sets the speed of the animation on a slot, as a percentage of its normal speed.

- Parameters:
  - `slot`: sprite slot, 0 to 127.
  - `speed`: speed, 10 to 400. 100 is normal speed.

### `anim_frame`

```text
anim_frame(slot): int
```

Reads the current frame of the animation on a slot.

- Parameters:
  - `slot`: sprite slot, 0 to 127.
- Returns: the frame number, starting at 0. Returns -1 if no animation is playing.

### `anim_playing`

```text
anim_playing(slot): int
```

Reads which animation is playing on a slot.

- Parameters:
  - `slot`: sprite slot, 0 to 127.
- Returns: the animation number, or -1 if no animation is playing.

## Callbacks

Callbacks are functions that you define. GameCanvas calls them when an event
happens. They are queued during the frame and run in that same frame, after
the path and animation updates and before `update()`, drawing, and sprite
updates. This means they can change sprites and state safely.

### `on_path`

```text
on_path(uint slot, PathEvent what, int value)
```

Called when a path on a sprite slot has an event. Define it as a function in
your program.

- Parameters:
  - `slot`: the sprite slot that the path is running on.
  - `what`: a `PathEvent` member: `dir`, `event`, `loop`, or `end`.
  - `value`: depends on `what`. For `dir` it is the new direction. For `event`
    it is the marker number. For `loop` it is the number of completed loops.
    For `end` it is 0.

Example that hides the sprite when its path finishes:

```text
func on_path(uint slot, PathEvent what, int value)
  if what == PathEvent.end
    sprite_hide(slot)
  end
end
```

### `on_anim`

```text
on_anim(uint slot, AnimEvent what, int value)
```

Called when an animation has an event. It runs only when a frame has a marker,
when a loop finishes, or when a once-only animation ends. It is not called on
each frame.

- Parameters:
  - `slot`: the sprite slot that the animation is playing on.
  - `what`: an `AnimEvent` member: `marker`, `loop`, or `end`.
  - `value`: for `marker`, the marker number from 1 to 7. For `loop`, the
    number of completed loops. For `end`, it is 0.

Example that prints the marker number:

```text
func on_anim(uint slot, AnimEvent what, int value)
  if what == AnimEvent.marker
    print("marker ", value)
  end
end
```

## Files

Files are on the SD card, in the folder the game was started from. Names are
plain file names of up to 63 characters, with no drive or folder. A `buffer` is
an array, struct or string variable, and `count` is in bytes.

Names ignore case. Names cannot contain a drive or folder separator, and the
characters `\ / : * ? " < > |` are rejected. `int` and `uint` values use two
bytes in the file, low byte first; `byte` and `char` use one. Struct layouts
are packed in declaration order. Strings are written with their text only,
without fixed-width padding.

Example save and load:

```text
uint[5] scores = [500, 400, 300, 200, 100]

func save_scores()
  if file_save("scores.dat", scores) != FileError.OK
    print_at(0, 0, "Could not save")
  end
end

func init()
  file_load("scores.dat", scores)
end
```

If `file_load` cannot open or read the file, it leaves the buffer unchanged.
The high-level calls keep file handling in one operation: `file_save` creates
or replaces a file, and `file_load` fills as much of a variable as the file
and variable sizes allow.

### `file_load`

```text
file_load(string name, buffer): FileError
```

Reads a file into a variable, up to the size of the variable.
The buffer must be a variable, not a literal. Unread bytes in an array or
struct remain unchanged.

### `file_save`

```text
file_save(string name, buffer): FileError
```

Creates or replaces a file with a variable's bytes. The buffer must be an
array, struct or string variable.

### `file_open`

```text
file_open(string name, FileMode mode): int
```

- Returns: a file handle, or `-1` on failure.
- `FileMode.read` opens an existing file for reading.
- `FileMode.write` creates or empties a file for writing.
- `FileMode.update` creates the file if needed and opens it for both directions.

Only files opened by the program are valid handles. Close open files before
finishing a section of the game so that writes are saved.

### `file_read`

```text
file_read(int handle, buffer[, uint count]): uint
```

- Returns: the number of bytes read; fewer than asked at the end of the file.
- `count` defaults to the buffer size.
- Reading a string leaves room for its zero terminator.
- Reading fewer bytes than the buffer leaves the remaining bytes unchanged.
- For a write-only file, the call returns `FileError.BAD_HANDLE`.
- Counts larger than the buffer return `0` and `FileError.BAD_ARGUMENT`.

### `file_write`

```text
file_write(int handle, buffer[, uint count]): uint
```

- Returns: the number of bytes written.
- `count` defaults to the buffer size.
- Counts larger than the buffer return `0` and `FileError.BAD_ARGUMENT`.
- Writing a string writes the text through its zero terminator but omits fixed
  string padding.
- For a read-only file, the call returns `FileError.BAD_HANDLE`.

### `file_seek`

```text
file_seek(int handle, uint position): FileError
```

Moves to a position from the start of the file. Positions range from 0 to
65535. Seeking past the end moves to the end.

### `file_close`

```text
file_close(int handle): FileError
```

Closes a file. For a file opened for writing or updating, close it to save
the changes.

### `file_error`

```text
file_error(): FileError
```

Returns the result of the last file function. File errors do not stop the
game. The possible values are `FileError.OK`, `NOT_FOUND`, `DENIED`,
`DISK_FULL`, `BAD_HANDLE`, `BAD_ARGUMENT`, and `IO`.

## Hardware I/O

These functions give direct access to Next hardware registers and ports. Use
them only if you know what the register or port does. Read the ZX Spectrum
Next hardware documentation first.

### `nextreg`

```text
nextreg(reg, value)
```

Writes a value to a NextReg register.

- Parameters:
  - `reg`: register number, 0 to 255.
  - `value`: value to write. Only the low 8 bits are used.

Notes: GameCanvas tracks writes to memory slots 5 to 7 (NextReg `$55` to
`$57`) so that it can save and restore them safely. Use `nextreg()` for these
registers. `out()` bypasses that tracking. Do not remap slots 0 to 4: they hold
your program and the runtime.

### `readreg`

```text
readreg(reg)
```

Reads a NextReg register.

- Parameters:
  - `reg`: register number, 0 to 255.
- Returns: the register value, 0 to 255.

### `out`

```text
out(port, value)
```

Writes a byte to an I/O port.

- Parameters:
  - `port`: 16-bit port number.
  - `value`: value to write. Only the low 8 bits are used.

### `in`

```text
in(port)
```

Reads a byte from an I/O port.

- Parameters:
  - `port`: 16-bit port number.
- Returns: the byte value, 0 to 255.
