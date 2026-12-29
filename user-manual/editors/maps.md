# Maps editor

Maps combines tiles into game worlds. Each map is 40×32 tiles; the World panel
arranges maps into a larger area. Use it for rooms, overworlds, and
tile-collision terrain.

![GameCanvas Maps editor](../images/maps-1920x1080.png)

*Map canvas, tile picker, world overview, and stamp panel.*

## Paint and navigate a world

1. Draw the tiles you need in [Tiles](tiles.md).
2. In Maps, choose a tile from the **Tiles** panel.
3. Use Pen (**B**) to paint, Fill (**G**) to fill a region, and Pick (**I**) to
   select a tile already on the map.
4. Click a map in the compact **World** overview to jump to it, or drag the orange
   viewport outline to slide the map view tile by tile. Arrow keys move the
   focused outline by one tile; Shift+arrow moves by one map.
5. Toggle Grid, Neighbours, or Flags to help line up terrain and inspect tile
   metadata.

The World overview always shows a 4×3 map area at normal zoom. Smaller worlds are centred within
that viewport, while larger worlds use pan and zoom to reach other maps. Use the
overview controls or arrow keys to pan. The Tiles
sheet uses 16 columns, keeps 16×16 tile art together, and fills the panel
while preserving the 8×8 pixel tile shape; on short screens it scrolls instead
of shrinking tiles below 16 pixels.

The map tool palette includes selection, copy/cut/paste, delete, flip, undo,
and view controls. Select an area to create a reusable stamp. Stamps can be
renamed and reused as a brush; **Centre anchor** changes placement relative
to the cursor. Shift-drag repeats stamp placement, **R** rotates a stamp, and
Escape returns to tile painting. Middle-drag or Space-drag pans; Ctrl+wheel
zooms around the pointer.

FREE supports up to 16 maps in a world; PRO supports up to 256. The world is
also limited to 32,768 pixels per side: at most 102 maps wide and 128 maps
high. A world contains only tile IDs, so create the tile art first. All tile
IDs, including 0, can be painted.

## Display and scroll a map in code

Use `map` to copy a world region into the screen tilemap. A full-screen draw
prepares the map for scrolling:

```gamecanvas
func init()
  map(0, 0, 40, 32, 0, 0)
end

func update()
  if key(Key.a)
    map_scroll(-1, 0)
  end
  if key(Key.d)
    map_scroll(1, 0)
  end
end
```

For a world larger than one screen, the source rectangle and `map_scroll`
work with the current world's dimensions. Use `tile_set` for
runtime changes. Use `map_collide` with flags assigned in Tiles to test
terrain. See [Building games](../building-games.md) for a collision example.

World editing uses tile coordinates, while `map_collide` and `map_sprite` use
world-pixel coordinates. If you have a screen-pixel position, add the map view
offset:

```gamecanvas
int world_x = map_view_x() + screen_x
int world_y = map_view_y() + screen_y
map_sprite(0, world_x, world_y)
```

## Tips

- A map's source location is in tile coordinates; scroll deltas are in pixels.
- Check world dimensions and the selected map location if a region is blank.
- Select the desired tile or stamp before painting. Right-click paints tile 0.

See the [API reference](../api-reference.md) for the map functions, including
coordinate ranges and scrolling.
