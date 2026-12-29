# Font editor

Use the Font editor to customize the 8×8 character glyphs used by GameCanvas
text output. It includes a glyph sheet and a live preview of sample text.

![GameCanvas Font editor](../images/font-1920x1080.png)

*Glyph canvas, 96-character sheet, and live text preview.*

## Edit and preview a glyph

1. Select a character from the glyph sheet or use the previous/next controls.
2. Draw pixels with Pen (**B**) or remove them with Eraser (**E**).
3. Change the zoom or toggle the grid to inspect individual pixels.
4. Edit the sample text in Font Preview to see the current glyph in context.
5. Use undo or clear if you want to restore the previous drawing or start over.

The editor covers 96 glyphs, character codes 32–127. The sample text is
remembered with the project. Font changes are used by text output in the next
build.

## Use the font from code

The standard text functions use the project font:

```gamecanvas
uint score = 0

func draw()
  print_at(2, 2, "SCORE ", score)
end
```

`print_at` positions text by character column and row. It prints strings and
integer values in order without separators; add spaces or punctuation in
string literals where needed.

## Tips

- Check the live preview after changing a glyph; a glyph can look different
  next to other characters than it does on the editing canvas.
- Text output is character-cell based, not pixel-positioned. Use sprites or
  bitmap drawing for pixel-precise labels.

See the [API reference](../api-reference.md) for text output functions and their
cursor positions.
