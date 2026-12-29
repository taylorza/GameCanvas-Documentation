# Paths editor

The Paths editor creates reusable movement routes for sprites. A path is
drawn as relative points around an anchor; playback can run once, loop, or
ping-pong.

![GameCanvas Paths editor](../images/paths-1920x1080.png)

*Path bank, node canvas, anchor, point properties, and baked playback timeline.*

## Draw and edit a path

1. Add a path in the bank and give it a recognizable name.
2. Choose its mode and default speed.
3. Add points on the canvas. Drag points to shape the route; drag the cyan
   crosshair to move the anchor.
4. Choose whether the anchor is locked to node 1. With the lock enabled,
   node 1 remains at the anchor.
5. Set point speed, easing, hold time, and an event marker where needed.
6. Select a shape preset or transform, then confirm it. Use the preview
   timeline to check motion and seek to a frame.

The Select, Add, Transform, Delete, and Pan tools are in the canvas toolbar.
Use **V** to select, **A** to add a point, **T** to transform, Delete or
Backspace to remove selected points, and Space-drag or middle-drag to pan.
Wheel zooms around the pointer. The canvas and timeline show the route and its
baked motion; the left panel reports bank usage.

FREE supports 8 path definitions and PRO supports 64. A project setting
controls how many can play at once. Path points are relative offsets; the
anchor and point coordinates together determine the sprite's screen position.

## Start a path from code

Create path 0 in the editor, then start it on sprite slot 1:

```gamecanvas
func init()
  sprite_def(1, 0)
  path_start(0, 1, 160, 128)
end

func update()
  if key_pressed(Key.space)
    path_pause(1, 1)
  end
  if key_pressed(Key.enter)
    path_pause(1, 0)
  end
end
```

The first parameter identifies the path; the second is the sprite slot. The
two final values set the anchor. Use the project-generated `Path` enum to
refer to a named path. `path_speed`, `path_stop`, `path_active`, and position
queries provide further control.

Define `on_path(uint slot, PathEvent what, int value)` to respond to direction,
marker, loop, or end events. See the [API reference](../api-reference.md) for
the path functions and callback values.

## Tips

- Check the preview start position: the path anchor is not necessarily the
  first visible point when node 1 has an offset.
- Leave enough active-path capacity in Project settings if many sprites use
  paths at the same time.
- A Once path becomes inactive at its end; use Loop or Ping-pong for repeated
  motion.
