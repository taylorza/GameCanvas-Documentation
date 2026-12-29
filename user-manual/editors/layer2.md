# Layer 2 image editor

Layer 2 is the image editor for full-screen indexed-color backgrounds and
other large bitmap artwork. Each Layer 2 image has its own dimensions,
palette, and optional transparent color.

![GameCanvas Layer 2 editor](../images/layer-2-1920x1080.png)

*Layer 2 image list and properties, drawing tools, palette, and image import.*

## Create and edit an image

1. Open **Layer 2** and select **+** to add an image.
2. Give it a name and choose 256×192 or 320×256 mode. FREE supports up to two
   images; PRO supports up to 64.
3. Choose a palette index and draw with Pencil, Eraser, Line, Rectangle,
   Ellipse, Flood fill, Color picker, Rectangle select, or Pan.
4. Use the selection tools to move, copy, cut, paste, flip, or rotate image
   areas. Undo and redo are available.
5. Mark a palette color as transparent when you need see-through pixels.
6. Import an image file and choose palette and color-matching options, or
   export the current image as PNG.

Changing image mode can crop or pad image data; review the confirmation before
accepting. The palette has 256 RGB333 colors. The editor also provides ramps,
swaps, palette copy/paste, and Game/Default presets.

## Load an image from code

Image names produce project-generated `L2Image` enum members. A new image is
named `image0` by default. The example below needs at least one image in the
project; it loads the image at index 0:

```gamecanvas
func init()
  l2_load(0)
end

func draw()
  print_at(0, 0, "LEVEL 1")
end
```

The one-argument `l2_load` loads the image's pixels and palette by default. You
can also pass `L2LoadFlags` to choose what to load (`PIXELS`, `PALETTE`,
`ALT_PALETTE`, or `SKIP_TRANSPARENT`), use `l2_load_palette` to load a palette,
or use `l2_load_rect` to copy part of an image. Check the returned error code or
`l2_error()` when you need to handle a failed load.

Use `layer_order` to choose how sprites, Layer 2, and ULA are layered. See the
[API reference](../api-reference.md) for the layer functions.

## Tips

- Use the `L2Image` completion after renaming or reordering images.
- `l2_load_palette` and `l2_load_rect` require the image mode to match the
  currently active Layer 2 mode.
- Transparency is based on the configured color, not only on pixel index.
