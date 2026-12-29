# Sprites editor

The Sprites editor creates 16×16 pixel sprite patterns and assembles them into
larger compositions. It also includes a palette editor and a simple frame
strip for quick sprite animation.

![GameCanvas Sprites editor](../images/sprites-1920x1080.png)

*Sprite canvas, palette, pattern sheet, composition grid, and frame strip.*

## Workspace and tools

- **Canvas:** edit the selected 16×16 pattern at the current zoom.
- **Palette:** choose among 256 RGB333 colors and adjust the selected color's
  red, green, and blue channels.
- **Sprite sheet:** select patterns. FREE has one set of 64; PRO has four sets
  of 64.
- **Composer:** arrange patterns in a grid up to 8×8. Use the frame strip and
  preview beside it for simple frame-based movement.

The drawing tools include Pen (**B**), Eraser (**E**), Line (**L**), Rectangle
(**R**), Filled rectangle (**Shift+R**), Fill (**G**), and color picker
(**I**). The toolbar also contains transforms, undo/redo, zoom, and grid
controls. Hover over a control for its tooltip.

## Draw and manage patterns

1. Select a pattern in the sheet or use the previous/next pattern controls.
2. Choose a palette color and draw on the canvas.
3. Use Fill for a contiguous area, Line/Rectangle for shapes, and the picker
   to sample an existing color.
4. Use transform tools to flip or rotate the selected artwork.
5. Save is automatic; undo and redo are available from the tool palette.

Shift-click selects multiple sheet patterns. Drag a pattern to swap it with a
destination; Alt-drag copies the selection. Ctrl+C and Ctrl+V copy a selected
pattern or paste an image from the system clipboard. Larger clipboard images
are divided into 16×16 cells in row-major order.

The shared palette controls include ramp and swap operations and palette
copy/paste between Sprites and Tiles. **Game** and **Default** load the
corresponding palette presets. Supported `.spr` sprite data and `.pal` palette
files can be imported.

## Author hitboxes

The **Hitboxes** preview layer shows the collision area used by the sprite
collision APIs. A pattern starts with a 16×16 hitbox. Select the hitbox in
the pattern tools to set an optional custom rectangle for that pattern.

The custom hitbox is relative to the sprite origin and moves with sprite
position, animation composition, flipping, rotation and scale. Turning
hitboxes off for a pattern makes that pattern unable to hit other sprites.
Use `sprite_hitbox(slot, x, y, w, h)` to override a running sprite at code
time, or `sprite_hitbox(slot)` to restore the editor-authored hitbox.

## Compose a character and use it in code

1. Draw a player pose in pattern 0.
2. In the Composer, set the width and height in cells and place the selected
   pattern in the grid.
3. Add frames in the animation strip to compare poses; select Loop, Ping-pong,
   or Once and adjust FPS.
4. Use the pattern as a screen sprite:

```gamecanvas
func init()
  sprite_def(0, 0)
  sprite_pos(0, 100, 100)
end
```

`sprite_def(slot, pattern)` uses a hardware pattern number. Sprite set 0 is
loaded into slots 0–63 at startup. For artwork from another set, load the
needed source patterns before showing them with `pattern_load(set, first,
count, target)`. Pattern IDs and sprite slots are separate values.

For multi-piece, marker-enabled animation playback, use the [Anims
editor](animations.md). The [sprite API](../api-reference.md#full-function-reference)
covers slot, pattern, visibility, and transformation calls.

## Tips and common mistakes

- Check the active set before editing; pattern numbers repeat between sets.
- A transparent pixel is not the same as a dark palette color.
- A pattern drawn in a non-default set is not automatically resident in the
  corresponding hardware slots.
- A sprite outside the visible screen can still be active; check its position
  and whether another display layer covers it.
