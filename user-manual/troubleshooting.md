# 9. Troubleshooting

Build problems are listed in the **Errors** tab of the Code editor's **Output**
panel. The **Console** tab shows output from the local preview, including
`debug_log` values.

## Build and syntax problems

| Symptom | What to check |
| --- | --- |
| The build reports an error at a source line | Read the full message in **Errors**, open the reported file, and check the line and nearby block endings. |
| A function or enum member is not recognized | Check spelling and capitalization; use Code completions with **Ctrl+Space**. Resource enums are generated from the current project assets. |
| The parser reports an unexpected end or token | GameCanvas blocks close with `end`. Check that every `if`, loop, function, `type`, and `enum` is closed and that declarations end at a new line. |
| An import cannot be found | Confirm the imported file exists as a `.gc` file in the project or shared library, and use its name without the extension. |
| The build reports an edition limit | Remove or reduce the resource count, or use the PRO edition for a feature or limit that requires it. |

## Graphics and sprites

- If a sprite is invisible, check that its slot has not been hidden with
  `sprite_hide(slot)`, and check the position and pattern you passed to
  `sprite_def` and `sprite_pos`.
- If an animation does not play as expected, check that `anim_play` uses the
  intended Animation from the Anims editor.
- If map tiles appear blank or wrong, check that the tile IDs in the map are
  the ones you expect and that the `map()` arguments select the intended
  region of the map.
- Layer 2 image IDs come from the current project. A rename or deletion can
  make a code reference invalid; use the generated `L2Image` completion.

## Input and collision

- Use `key()` for an action that continues while a key is held. Use
  `key_pressed()` for an action that should happen on a press.
- `joy()` takes a port (0 or 1) and a `Joystick` button mask.
- If a collision check never reports a hit, check the rectangle positions and
  sizes passed to `overlap()`.
- `map_collide()` tests tile flag bits. Set the flags on tiles in the Tiles
  editor and pass the matching bits as the `flags` argument. Positions for
  `map_collide()` are world pixels; add `map_view_x()` and `map_view_y()` to
  a screen-pixel position when the map is scrolled.

## Sound and music

- If you hear no sound in the local preview, check the **Mute preview audio**
  button in the preview controls.
- Confirm that the sound effect or song you are playing has content in its
  editor.
- Check sound on the Next after deploying. The local preview is not a
  substitute for hardware testing.

## Preview and debugging

- **F6** runs the local preview or continues it when paused. **F8** pauses it,
  and **Shift+F6** stops it. **Ctrl+Shift+F6** restarts it.
- The local preview can differ from the Next. Test
  hardware-dependent behavior by using [Deploy to a Spectrum Next](building-games.md#deploy-to-a-spectrum-next).
- Use `debug_log(...)` to print values to the **Console** tab. Native builds
  do not output `debug_log` values.
