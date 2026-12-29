# Code editor

The Code editor is where you write game behavior and connect it to project
assets. It also contains the build output, local preview, and source debugger.

![GameCanvas Code editor](../images/code-1920x1080.png)

*The Code tab with its source editor, project files, and Output panel.*

## Find your way around

- **Project files** lists the current project's `.gc` files. Use **+** to add
  a file and **Import** to bring in one or more `.gc` files.
- **Shared library** lists `.gc` code shared by projects under the same root.
  Changes there affect every project using that root.
- **File tabs** switch between open source files. `main.gc` is required and is
  compiled first.
- The **source editor** shows line numbers, highlights syntax, and indents
  block keywords.
- The **Output** panel shows Errors, Listing, and Log, as well as Debug,
  Breakpoints, and Console views.

Use the sidebar and output splitters to resize the workspace. The Code page
also has Find, Replace, Go to line, and Search in Files tools. Press **Ctrl+F**
to find text in the current file, use Enter or Shift+Enter to step through
matches, and press Escape to close search and return to a collapsed caret at
the active match.

## Write and build code

1. Select `main.gc` in the sidebar.
2. Type a program using GameCanvas syntax. Use **Ctrl+Space** for completions
   and function signature help.
3. Press **Ctrl+Enter** to build from any editor tab.
4. Read errors in **Output → Build Output → Errors**. Select an error to jump
   to its source location.
5. Press **F6** to run a local preview.

The editor offers completions for built-ins, project functions, constants,
enums, types, and imported library functions. After an enum or aggregate
variable followed by a period, completions can show its members. Use **Tab**
to accept a visible completion; otherwise Tab inserts indentation.

## Run and debug locally

The local preview opens beside the Code workspace and can be resized. Its
toolbar can mute audio, save a screenshot, and toggle the visible ULA, tilemap,
Layer 2, and sprite layers.

The debugger provides Continue (**F6**), Pause (**F8**), Step Over (**F10**),
Step Into (**F11**), Step Out (**Shift+F11**), Step Frame (**F7**), Restart
(**Ctrl+Shift+F6**), and Stop (**Shift+F6**). Set a breakpoint by clicking
the source gutter or pressing **F9**.

In the **Breakpoints** view, each source breakpoint can have a condition and
a hit-count threshold. Data breakpoints pause when a watched value changes.
The **Debug** view shows the variables for the selected frame, expression
watches, and the call stack. A watch can be configured before or during a
preview session. Inline values show the selected frame's local and global
values on the highlighted source line.

Step Over leaves calls to other GameCanvas functions for a later source line.
Step Into enters a GameCanvas function. Step Out finishes the current function.
Step Frame runs to the next frame's first source line. Built-in calls are
stepped as a single operation.

The **Console** shows preview errors and messages written by `debug_log(...)`.

The preview helps test gameplay but does not model Z80 timing or all hardware
behavior. Use Deploy to test a built game on a Next.

## Practical example

This source reserves sprite slot 0, moves it with A/D, and draws a score:

```gamecanvas
int player_x = 120

func init()
  sprite_def(0, 0)
  sprite_pos(0, player_x, 100)
end

func update()
  if key(Key.a)
    player_x -= 1
  end
  if key(Key.d)
    player_x += 1
  end
  player_x = clamp(player_x, 0, 304)
  sprite_pos(0, player_x, 100)
end

func draw()
  print_at(0, 0, "PLAYER")
end
```

Add a custom pattern in Sprites and change the pattern argument in
`sprite_def`. See [Building games](../building-games.md) for maps, collisions,
and the full frame workflow.

## Tips

- Keep `main.gc` as the entry point; helper files can be imported with
  `import helpers`.
- Use `key_pressed()` for a one-time action and `key()` for a held action.
- If code changes while preview is running, restart the preview to apply them.
- Native builds and local preview are different targets; test the NEX on the
  hardware you intend to support.
