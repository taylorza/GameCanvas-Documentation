# 5. Building games

Most games follow a repeating pattern: set up once, read input and update
gameplay, then draw the current state. GameCanvas calls your lifecycle
functions for you; you do not need to write an outer loop.

## The game lifecycle

| Function | When to use it |
| --- | --- |
| `init()` | Initialize display settings, sprite slots, and starting game state once. |
| `update()` | Read input, move objects, test collisions, update timers, and change game state once per frame. |
| `draw()` | Draw the current screen once per frame. |

Top-level statements run once, then `init()` runs once. Each frame calls
`update()` and then `draw()`. Keep the roles separate: update state in
`update()` and render it in `draw()`. Your game does not need its own loop.

## Drawing a screen

Use text output for menus and status, ULA pixel functions for simple
two-color art, Layer 2 for indexed-color bitmap graphics, and the tilemap and
hardware sprites for game scenes. A common pattern is to clear the active
layer and redraw the current view:

```gamecanvas
uint score = 0

func draw()
  ula_cls()
  print_at(0, 0, "SCORE ", score)
end
```

Use the coordinate system for the feature you are drawing. For example,
`print_at` positions text in character cells; `ula_setpixel` uses the ULA
bitmap; `sprite_pos` uses screen pixels; and `map` uses tile coordinates for
its source and destination.

## Display sprites

Sprite editor patterns are 16×16. A simple sprite uses a hardware slot and a
pattern number:

```gamecanvas
const uint PLAYER = 0

func init()
  sprite_def(PLAYER, 0)
end

func update()
  if key(Key.a)
    sprite_pos(PLAYER, sprite_x(PLAYER) - 1, sprite_y(PLAYER))
  end
end
```

This example uses `Key.a` for keyboard input; use `Joystick.left` with `joy()`
when you want joystick input. `sprite_pos` updates position and shows the
sprite. Before you use patterns from another sprite set, load them with
`pattern_load`. See [Sprites](editors/sprites.md) and
[Input and collision](#input-and-collision).

## Animate characters

Use the Anims editor to create named poses and frame timing. Start and stop
playback from code with `anim_play`, `anim_stop`, and related calls. The
animation ID is separate from the sprite pattern ID. If an animation uses
patterns from a non-default set or a shifted hardware range, load those
patterns first with `pattern_load`.

For code-driven frame changes, set the current pattern with `sprite_frame`.
For an editor-authored animation, see [Anims](editors/animations.md).

## Build a tile-based level

Draw tiles in the Tiles editor, mark collision categories with tile flags, and
paint the world in Maps. The example below draws a 40×32-tile area of the world,
starting at the top-left corner, to the top-left corner of the screen:

```gamecanvas
func init()
  map(0, 0, 40, 32, 0, 0)
end
```

The first four arguments select a rectangle of tiles in the world. The last
two set the tile position on the screen where that rectangle is drawn.
`map_collide` tests a pixel rectangle against tiles whose flags match a supplied
mask. `map_scroll` scrolls the map by a number of pixels. See
[Tiles](editors/tiles.md) and [Maps](editors/maps.md).

## Input and collision

`key()` and `joy()` are useful for continuous movement. `key_pressed()` and
`joy_pressed()` report a new press and are better for one-time actions such as
starting a game.

Use `overlap()` for rectangle-to-rectangle collisions and `map_collide()` for
collision with flagged tiles. A typical update checks the result before
committing movement:

```gamecanvas
func can_move_right(int next_x, int player_y) : uint
  return not map_collide(next_x, player_y, 16, 16, 1)
end
```

The last argument of `map_collide` is a mask of tile flags. Set the flags for
each tile in the Tiles editor, and choose the mask bits that match the tiles
you want to block movement.

`map_collide` uses world-pixel coordinates, not screen-pixel coordinates. If
the map is scrolled, convert a sprite's screen position with `map_view_x()` and
`map_view_y()`:

```gamecanvas
func can_stay(int player_x, int player_y) : uint
  int world_x = map_view_x() + player_x
  int world_y = map_view_y() + player_y
  return not map_collide(world_x, world_y, 16, 16, TileFlag.Solid)
end
```

Use `map_sprite(slot, world_x, world_y)` to place a sprite directly at a
world-pixel position. GameCanvas converts the position to the visible screen
and hides the sprite if it is fully outside the view.

For sprite-to-sprite collision, `sprite_hit(a, b)` tests two visible slots,
`sprite_hit_any(slot, first, count)` scans a range, and `sprite_hit_rect`
tests a sprite against a screen rectangle. Patterns and animations can include
authored hitboxes in the Sprites and Anims editors. `sprite_hitbox` overrides
or restores a slot's hitbox at runtime.

## Sound, music, and movement

Call `sfx(sound)` to play a sound effect, where `sound` is a sound from the SFX
editor. Start music with `music(order, row)` and stop it with `music(-1)`.

Use `path_start(path, slot, x, y)` to move a sprite along a route you drew in
the Paths editor. Then query or control it with `path_active`, `path_pause`,
`path_speed`, and `path_stop`. A path is a reusable resource; the sprite slot
is chosen when you start it. Use the optional `PathMirror` argument to mirror
a route horizontally, vertically, or in both directions around its anchor.
See [SFX](editors/sound-effects.md),
[Music](editors/music.md), and [Paths](editors/paths.md).

## Deploy to a Spectrum Next

You can run your game on a real ZX Spectrum Next. Direct deployment requires
the latest Spectrum Next core and **AlpineNext** running on the Raspberry Pi
Zero connected to the Next. Update these before you try to deploy.

First prepare the Next:

1. Copy the GameCanvas dot command file to the Next SD card's **DOT** folder.
   The file is named `GameCanvas`.
2. On the Next, run `.GameCanvas` to start the deploy agent.
3. The command prints a 4-digit code and its network address. Keep the Next,
   Pi, and computer on the same network.
4. Return to GameCanvas and press **F5** or select **Deploy**. The first time,
   GameCanvas asks for a deploy target.
5. Choose the discovered Next, or enter its IP address if it does not appear.
6. Enter the 4-digit code and save the target.

After the target is saved, a single Deploy action builds and sends the current
game. To change it, select the settings button next to **Deploy**. The status
shows the build, send, and start progress.

To save a copy that you can run without GameCanvas, select **Download NEX only
(.nex)** from the **Project** menu. See [Working with projects](projects.md)
for the other download options.

## Manage screens and levels

Represent screens with an enum or integer state, then make `update()` and
`draw()` branch on that state. A title screen, active level, and game-over
screen can share one game loop while using different input and drawing rules.
For larger projects, split helpers into additional `.gc` files and import
them from `main.gc`. See [Working with projects](projects.md#code-files-and-imports).
