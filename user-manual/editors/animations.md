# Anims editor

Use Anims to create named, multi-frame sprite animations. Unlike the basic
frame strip in Sprites, an animation can combine several patterns into a
composition, use a shared origin, and mark frames for code callbacks.

![GameCanvas Anims editor](../images/anims-1920x1080.png)

*Animation bank, composition canvas, piece properties, sequence, and preview.*

## Create an animation

1. Open **Anims** and add an animation in the bank.
2. Choose its name, playback mode (Loop, Once, or Ping-pong), frame time, pattern
   set, and slot offset in the **Animation** tab. The read-only **ID** is the
   animation bank position. The range chip and **Copy pattern_load call** action
   help keep hardware patterns loaded.
3. Drag patterns from the sheet into the composition canvas. The first piece
   is the anchor; later pieces occupy consecutive relative sprite slots.
4. Position pieces by dragging or by editing their X/Y properties. Use Snap to
   align to a chosen grid.
5. Add frames in the Sequence area, duplicate a pose, or delete an unneeded
   frame.
6. Use the **Origin** tab to choose a preset or edit Origin X/Y. Dragging the
   canvas origin also updates these fields; it does not change the active tab.
   Flips, rotation, and scale act around this origin.
7. Use the **Hitbox** tab for an optional custom hitbox. The tab keeps a small
   **On** indicator while custom hitboxing is enabled.
8. Press **Play** in Preview and adjust the sequence until it looks right.

The editor also offers per-frame time multipliers and markers, a preview
transform, piece ordering, and a **Needs N slots** indicator. Keep enough
consecutive sprite slots free for the largest frame. Frame markers are
available to `on_anim`.

The Animation, Origin, and Hitbox tabs share one fixed-size panel below the
animation list. The active tab remains selected when switching animations or
leaving Anims. Arrow keys move between tabs; they do not nudge pieces or the
origin. A tab with a validation problem shows a `!` marker and names the
problem in its tooltip.

## Use an animation from code

Animation IDs are independent of sprite pattern IDs. If the project has an
animation at bank position 0, start it on slot 0:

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

Use the project-generated `Animation` enum when available instead of a numeric
ID. `anim_play` leaves an animation running if it is already playing on that
slot; `anim_restart` starts it over. `anim_pause`, `anim_resume`, and
`anim_stop` control playback. `anim_speed` changes playback from 10% to 400%
of its authored speed. `anim_frame` and `anim_playing` report the current
frame and animation. For an animation authored from another sprite set or
pattern range, load the corresponding patterns with `pattern_load` before
playback.

To react to frame markers or completion events, define the callback with this
exact signature:

```gamecanvas
func on_anim(uint slot, AnimEvent what, int value)
  if what == AnimEvent.marker
    print_at(0, 0, "MARKER ", value)
  end
end
```

## Important options and limits

Animations can contain up to 64 frames, with up to 16 pieces per frame. FREE
supports 16 animation definitions; PRO supports 64. Pattern sets and slot
offsets determine which hardware patterns are used. The editor reports invalid
pattern ranges and pieces that cannot fit in signed sprite offsets.

The origin controls compound transforms, not the artwork's untransformed
position. If a character flips around an unexpected point, move the origin
toward its center or feet.

For how to play animations from code, see [Building games](../building-games.md)
and the [API reference](../api-reference.md).
