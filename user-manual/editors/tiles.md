# Tiles editor

The Tiles editor creates the 8×8 artwork used by the Maps editor. A project
has 256 tile IDs. Each tile selects a 16-color block in the shared tile
palette and can carry eight user-defined flag bits for game logic.

![GameCanvas Tiles editor](../images/tiles-1920x1080.png)

*Tile canvas, shared palette, selected tile palette block, tile sheet, and flags.*

## Draw a tile

1. Select a tile from the 16×16 sheet or search by tile ID.
2. Choose a 16-color block with the palette offset control.
3. Draw on the 8×8 canvas with Pen (**B**), Eraser (**E**), Line (**L**),
   Rectangle (**R**), Filled rectangle (**Shift+R**), Fill (**G**), or picker
   (**I**).
4. Use the eight flag checkboxes to assign gameplay properties such as
   `Solid` or `Hazard`. Edit a flag label to create a project-generated
   `TileFlag` enum member.

Each tile uses a palette block of 16 colors. Index 0 within a block is
transparent. Tile flags are project metadata and are not part of the pixel
art. Palette copy/paste is shared with the Sprites editor. Import tile data
from supported `.til` files and palettes from `.pal` files. Clipboard images
larger than 8×8 are split into tiles.
Drag a tile on the 16×16 sheet to swap it with another tile; its pixels,
palette offset, and flags move with it. Hold **Alt** while dragging to copy
the tile to the destination instead. Press **Escape** to clear the selected tile.

## Use tile art and flags in code

Tile IDs are placed in the world by the Maps editor. In code, display a
40×32-tile map and test a tile flag:

```gamecanvas
int player_x = 40
int player_y = 40

func init()
  tile_set_flags(1, 1)
  map(0, 0, 40, 32, 0, 0)
end

func update()
  int next_y = player_y + 1
  if map_collide(player_x, next_y, 16, 16, 1)
    player_y = next_y
  end
end
```

The example uses flag bit `1`, which is the first tile flag. If that flag is
labeled `Solid` in the Tiles editor, you can write `TileFlag.Solid` instead.
A real movement routine calculates the next position and applies it only when
the collision test passes. See the [API reference](../api-reference.md) for
the collision function arguments.

## Tips

- Check the selected tile's palette offset when its colors look unexpected.
- A flag name becomes code-facing enum text. If labels are renamed, update
  code references using the new completion.

See the [Maps editor](maps.md) to paint the tile set into a level.
