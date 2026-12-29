# 2. Getting started

This chapter shows you how to open GameCanvas, create a project, and build a
small playable game. You do not need any game-development experience.

## Open GameCanvas and choose a project folder

Run the GameCanvas desktop application. Projects are saved in a folder that you
choose on your computer.

### Downloaded desktop application on macOS

The macOS desktop application is not currently Apple signed or notarized. macOS
may therefore warn that the app cannot be opened because it is from an
unidentified developer.

1. Download the GameCanvas `.app` or ZIP file.
2. In Finder, right-click or Control-click **GameCanvas.app** and choose
   **Open**.
3. Confirm the prompt, or open **System Settings → Privacy & Security** and
   choose **Open Anyway** beside the GameCanvas message.
4. Use **Open** in the confirmation prompt.

You normally only need to approve the app once. macOS may still remove an app
downloaded from the internet on the first launch; keep the app in
**Applications** after approving it.

The first time you use GameCanvas, choose a root folder. GameCanvas remembers
it for later sessions. Projects and shared code are kept inside that folder.

When no project is open, the project picker appears. Select an existing
project, or choose **Create project**.

## Understand the workspace

- **Top bar:** the project menu, the save indicator, and the build and run
  buttons. Editor tabs are beside them.
- **Editor area:** shows the editor you selected.
- **Status bar:** at the bottom of the window. It shows common shortcuts and
  status messages.

The **Code** tab has a file sidebar, a source editor, and a build panel. The
other tabs open the Sprites, Anims, Tiles, Maps, Paths, Layer 2, Font, SFX,
and Music editors. See [Editors and tools](editors/index.md) for a tour of
each one.

## Create a project

1. Open the **Project** menu and choose **Create project…**.
2. Enter a project name and confirm.
3. Open the **Code** tab. A new project contains `main.gc`. Select it in the
   file sidebar to edit it.

Changes save automatically a short time after you make them. The save
indicator shows **Saving…** or **Saved**. To save immediately, press **Ctrl+S**.

## Write and run your first program

Replace the contents of `main.gc` with this small program:

```gamecanvas
int player_x = 120
int player_y = 90
int gem_x = 180
int gem_y = 100
uint score = 0

func init()
  ula_border(0)
  ula_ink(7)
  ula_paper(0)
  ula_cls()
end

func update()
  if key(Key.a)
    player_x -= 2
  end
  if key(Key.d)
    player_x += 2
  end
  if key(Key.w)
    player_y -= 2
  end
  if key(Key.s)
    player_y += 2
  end

  player_x = clamp(player_x, 0, 248)
  player_y = clamp(player_y, 0, 184)

  if overlap(player_x, player_y, 8, 8, gem_x, gem_y, 2, 2)
    score++
    gem_x = rnd_range(0, 254)
    gem_y = rnd_range(0, 190)
  end
end

func draw()
  ula_cls()
  print_at(0, 0, "SCORE ", score)

  ula_setpixel(gem_x, gem_y, 1)
  for y = 0 to 7
    for x = 0 to 7
      ula_setpixel(player_x + x, player_y + y, 1)
    end
  end
end
```

In this game, move the 8×8 player square with **W**, **A**, **S**, and **D**.
Collect the single-pixel gem to increase your score. `update()` reads input and
changes the game state. `draw()` clears the screen and redraws it. `overlap()`
checks whether two rectangles touch, and `rnd_range()` chooses a new gem
position.

### Build the game

1. Press **Ctrl+Enter** or select **Build project**. Any errors are listed
   with the file and line where they occur.
2. Press **F6** or select **Run locally** to open the local preview.
3. Click the preview to give it focus, then press W, A, S, and D to move.
   The preview has buttons to mute audio, save a screenshot, and close the
   preview. Press **Escape** to return to the editor.
4. Change a value, build again, and run again to see the result.

To run the game on a ZX Spectrum Next, press **F5** or select **Deploy and run
on Next**. The first deploy asks you to run the GameCanvas dot command on the
Next, enter the 4-digit code it shows, and save the target. Later deploys use
the saved target. See [Deploy to a Spectrum Next](building-games.md#deploy-to-a-spectrum-next)
for the full steps.

To debug while the preview is running, use the debugger toolbar. It can pause,
continue, step over, step into, and step out. See [Code editor](editors/code.md)
for the debugging tools and [Troubleshooting](troubleshooting.md) if the build
or preview does not behave as expected.

## Save, close, and reopen

Your project is saved in the root folder you selected. To return to a project
later, use **Open project…** in the **Project** menu. You can also change the
root folder, rename or duplicate a project, or download a backup. See
[Working with projects](projects.md) for all project actions.

## Next steps

- [Building games](building-games.md) explains the `init`, `update`, and `draw`
  cycle, and how to use sprites, tiles, maps, input, and sound.
- [Tutorials](tutorials.md) walks through complete small projects.
