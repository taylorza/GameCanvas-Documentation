# 10. Quick reference

## Common workflow

| Action | Shortcut |
| --- | --- |
| Save project | **Ctrl+S** |
| Build project | **Ctrl+Enter** |
| Run locally / continue paused preview | **F6** |
| Deploy and run on Next | **F5** |
| Open keyboard-shortcuts help | **F1** or **?** |
| Rename project | **F2** |

To deploy to a Spectrum Next, follow [Deploy to a Spectrum Next](building-games.md#deploy-to-a-spectrum-next).

## Code editor and debugger

| Action | Shortcut |
| --- | --- |
| Find / replace in current file | **Ctrl+F** / **Ctrl+H** |
| Search in project files | **Ctrl+Shift+F** |
| Next / previous search result | **F3** / **Shift+F3** |
| Go to next / previous match | **Ctrl+G** / **Ctrl+Shift+G** |
| Show completions or signature help | **Ctrl+Space** |
| Toggle breakpoint | **F9** |
| Pause preview | **F8** |
| Continue preview | **F6** |
| Step one source line over / into / out | **F10** / **F11** / **Shift+F11** |
| Step through the rest of the frame | **F7** |
| Run to cursor | **Ctrl+F10** |
| Restart / stop preview | **Ctrl+Shift+F6** / **Shift+F6** |
| Duplicate line | **Ctrl+D** |
| Delete line | **Ctrl+Shift+K** |
| Toggle comment | **Ctrl+/** |
| Move line up / down | **Alt+Up** / **Alt+Down** |
| Undo / redo | **Ctrl+Z** / **Ctrl+Y** |
| Copy / paste | **Ctrl+C** / **Ctrl+V** |

In the search box, **Alt+C** toggles match case, **Alt+W** toggles whole word,
and **Alt+R** toggles regular expressions.

## Common drawing and map tools

| Editor | Shortcut | Tool |
| --- | --- | --- |
| Sprites, Tiles | **B** | Pen |
| Sprites, Tiles | **E** | Eraser |
| Sprites, Tiles | **L** | Line |
| Sprites, Tiles | **R** | Rectangle |
| Sprites, Tiles | **Shift+R** | Filled rectangle |
| Sprites, Tiles | **G** | Fill |
| Sprites, Tiles | **I** | Colour picker |
| Font | **B** / **E** | Pen / Eraser |
| Maps | **B** | Pen |
| Maps | **G** | Fill |
| Maps | **I** | Pick tile |
| Maps | **S** | Select |
| Paths | **V** / **A** / **T** | Select nodes / Add point / Transform |
| Paths | **Ctrl+D** | Duplicate path |
| Paths | **Ctrl+A** | Select all nodes |
| Paths | **Delete** or **Backspace** | Delete selected nodes |
| Paths | **Space** (hold) / **0** | Pan / Fit canvas |
| Anims | **Ctrl+D** | Duplicate selected piece |
| Anims | **Delete** | Delete selected piece or frame |
| Anims | **Space** | Play or pause preview |
| Anims | **Arrow keys** / **Shift+Arrow** | Nudge selected piece by 1 px / 8 px |

Press **F1** at any time to see the keyboard-shortcuts help. See each
[editor chapter](editors/index.md) for its mouse and keyboard workflow.


## Editions and limits

| Resource | FREE | PRO |
| --- | ---: | ---: |
| Sprite sets | 1 | 4 |
| Maps per world | 16 | 256 |
| Layer 2 images | 2 | 64 |
| Layer 2 resolution | 256×192 and 320×256 | 256×192 and 320×256 |
| Music song-order slots | 10 | 32 |
| Path definitions | 8 | 64 |
| Animation definitions | 16 | 64 |

The Tiles editor provides 256 tiles in both editions. Path and animation
capacity (the number active at once) is a project setting; see
[Working with projects](projects.md#project-settings).
The default capacity is 16 for both paths and animations. Paths can be set
from 1 to 32 active instances; animations can be set from 1 to 128.
Each world side is also limited to 32,768 pixels (102 maps wide and 128 maps
high); both the total map count and these side limits apply.

## Language patterns

```text
func update() ... end
if condition ... elseif other ... else ... end
while condition ... end
for i = first to last ... end
for item in array ... end
```

Blocks end with `end`. Use `#` for a line comment. `init()` runs once;
`update()` and `draw()` run once per frame. The [Programming language
guide](language-guide.md) and [API reference](api-reference.md) explain the
full syntax and function set.
