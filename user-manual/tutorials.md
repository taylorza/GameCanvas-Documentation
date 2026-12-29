# 8. Tutorials

These tutorials build from simple movement to reusable assets and gameplay
systems. The first complete game is in [Getting started](getting-started.md);
the exercises here extend the same ideas.

## Tutorial 1: Give a sprite keyboard controls

1. In **Sprites**, select a sprite pattern and draw a simple 16×16 character.
   The [Sprites editor](editors/sprites.md) explains the drawing tools.
2. Replace `main.gc` with the code below. Pattern 0 is the first pattern in
   set 0.
3. Build with **Ctrl+Enter**, then run locally with **F6**.
4. Move with **W/A/S/D**.

```gamecanvas
int player_x = 152
int player_y = 120

func init()
  sprite_def(0, 0)
  sprite_pos(0, player_x, player_y)
end

func update()
  if key(Key.a)
    player_x -= 1
  end
  if key(Key.d)
    player_x += 1
  end
  if key(Key.w)
    player_y -= 1
  end
  if key(Key.s)
    player_y += 1
  end
  player_x = clamp(player_x, 0, 304)
  player_y = clamp(player_y, 0, 240)
  sprite_pos(0, player_x, player_y)
end

func draw()
end
```

`sprite_pos` shows the slot as it moves. The empty `draw()` is valid; the
hardware sprite remains visible without redrawing the entire screen.

## Tutorial 2: Add a collectible and score

Continue the previous program by adding a gem coordinate and score, checking
the player and gem rectangles in `update()`, and displaying the score. The
gem is drawn as a small ULA pixel mark here so the example does not need
another sprite pattern.

```gamecanvas
int player_x = 152
int player_y = 120
int gem_x = 80
int gem_y = 80
uint score = 0

func init()
  ula_ink(7)
  ula_paper(0)
  ula_cls()
  sprite_def(0, 0)
  sprite_pos(0, player_x, player_y)
end

func update()
  if key(Key.a)
    player_x -= 1
  end
  if key(Key.d)
    player_x += 1
  end
  if key(Key.w)
    player_y -= 1
  end
  if key(Key.s)
    player_y += 1
  end
  player_x = clamp(player_x, 0, 304)
  player_y = clamp(player_y, 0, 240)
  sprite_pos(0, player_x, player_y)

  if overlap(player_x, player_y, 16, 16, gem_x, gem_y, 2, 2)
    score++
    gem_x = rnd_range(0, 318)
    gem_y = rnd_range(0, 254)
    sfx(0)
  end
end

func draw()
  ula_cls()
  print_at(0, 0, "SCORE ", score)
  ula_setpixel(gem_x, gem_y, 1)
  ula_setpixel(gem_x + 1, gem_y, 1)
  ula_setpixel(gem_x, gem_y + 1, 1)
  ula_setpixel(gem_x + 1, gem_y + 1, 1)
end
```

Create or import a sound effect in SFX if you want to replace the first
effect's sound. A project starts with named effect presets, and the `Sfx`
enum appears in completions. `sfx(0)` is used here to keep the example
independent of a custom name.

## Tutorial 3: Make a tile world solid

1. Draw a ground tile as tile ID 1 in **Tiles** and set one of its flags. Note
   the flag's label; if you name it `Solid`, code can refer to `TileFlag.Solid`.
2. In **Maps**, paint a floor from that tile and ensure the world includes the
   area your code draws.
3. Use a collision mask in `map_collide` when moving the player.

The core collision pattern is:

```gamecanvas
int player_x = 40
int player_y = 40

func init()
  tile_set_flags(1, 1)
  map(0, 0, 40, 32, 0, 0)
end

func update()
  int next_x = player_x + 2
  if not map_collide(next_x, player_y, 16, 16, 1)
    player_x = next_x
  end
end
```

For a complete room, draw it in `init()` with `map(0, 0, 40, 32, 0, 0)`.
The 40×32 source rectangle is one map screen. If the world is larger, use
`map_scroll(dx, dy)` to move the displayed full-screen map.

## Tutorial 4: Animate a sprite

1. Create two or more frames for a character in **Sprites** or create a named
   multi-piece animation in **Anims**.
2. In the Anims editor, keep the animation's pattern set and slot offset
   consistent with the patterns you want to use.
3. Start the animation once from code, rather than calling `anim_restart` on
   every frame.

For animation ID 0 on sprite slot 0:

```gamecanvas
func init()
  anim_play(0, 0)
end

func update()
  if key_pressed(Key.space)
    anim_restart(0, 0)
  end
end
```

Use `anim_playing(0)` to check which animation owns the slot and
`anim_frame(0)` to read its current frame. The project-generated `Animation`
enum is more readable than a number when the animation has a name. If the
animation uses a non-default sprite set or slot offset, load that pattern
range first with `pattern_load`.

## Tutorial 5: Move an enemy along a path

1. In **Paths**, create path 0 with a start point and one or more additional
   points.
2. Reserve a sprite slot and start the path at the desired anchor.
3. Pause and resume the path in response to input.

```gamecanvas
func init()
  sprite_def(1, 0)
  path_start(0, 1, 160, 96)
end

func update()
  if key_pressed(Key.space)
    path_pause(1, 1)
  end
  if key_pressed(Key.enter)
    path_pause(1, 0)
  end
end

func draw()
  print_at(0, 0, "ENEMY ", path_x(1), ",", path_y(1))
end
```

Here `0` is the path definition ID and `1` is the sprite slot. The generated
`Path` enum can replace the numeric path ID. For marker or completion events,
define `on_path(uint slot, PathEvent what, int value)`. The
[API reference](api-reference.md) lists the path functions and callback values.

## Where to go next

- [Quick reference](quick-reference.md) lists keyboard shortcuts, tools, and
  editions.
- [API reference](api-reference.md) documents every built-in function, enum,
  and callback.
- [Troubleshooting](troubleshooting.md) covers common build, graphics, input,
  and sound problems.
