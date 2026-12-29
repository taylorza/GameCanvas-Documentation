# 3. Working with projects

A GameCanvas project keeps together the source files, editor resources,
project settings, and debugger preferences for one game. The **Project** menu
is the starting point for creating, opening, renaming, duplicating, and
exporting projects.

## Project storage and saving

The first time you use GameCanvas, choose a root folder and grant read and
write access. Each project is kept in its own folder under that root. Shared
library files are kept in a `shared` folder inside the root, and every project
in that root can use them. Projects are stored in folders on your computer.

Changes save automatically about half a second after you make them. The save
indicator shows **Saving…** while a change is being written, **Saved** when it
is complete, and **Not saved** if a write fails. Press **Ctrl+S** to save
immediately.

If a project file or shared library file is changed outside GameCanvas while
the project is open, GameCanvas refuses to overwrite it and shows an error.
Reopen the folder before continuing so that you work from the current files.

## Manage projects

Open the **Project** menu to:

- **Open project…** to switch to another project in the current root.
- **Create project…** to make a new project in the current root.
- **Choose a different folder…** to select another root folder.
- **Rename project** to change the name shown in GameCanvas.
- **Duplicate project** to create a copy. GameCanvas asks for a name for the
  copy. The original project is not changed.
- **Path capacity...**, **Animation capacity...**, and **Target RAM...** to
  change the project settings described below.
- **Default Layer 2 mode...** to choose the starting 256×192 or 320×256
  Layer 2 resolution.

## Code files and imports

Every project must contain `main.gc`. This is the entry point, so it cannot be
renamed or deleted.

To add more source files, use the **+** button in the Code sidebar, or use
**Import** to add `.gc` files from your computer. You can import into the
project or into the shared library. File names must be unique and must end in
`.gc`. Importing never replaces an existing file, so an import that clashes with
an existing name is rejected.

Use `import helpers` in your code to include `helpers.gc`. The rules are:

- A file can come from the project or from the shared library. If the same name
  exists in both, the **project** file is used.
- Each file is included only once, even if several files import it.
- Imported files can import other files.
- If the named file is not in the project or the shared library, the build
  fails with an error.

Put code that you want in every project in the root into the shared library.
Changes to a shared file affect every project that imports it.

## Project settings

| Setting | What it changes |
| --- | --- |
| Path capacity | Maximum number of paths that can be active at once. The default is 16. Choose a value from 1 to 32. |
| Animation capacity | Maximum number of animations that can be active at once. The default is 16. Choose a value from 1 to 128. |
| Target RAM | Memory the build may use: 768 KB (default) or 1792 KB. |
| Default Layer 2 mode | The starting Layer 2 resolution, 256×192 or 320×256. Your code can change it at run time with `l2_mode`. |

Both editions support 256×192 and 320×256 Layer 2 modes. See
[Editions and limits](quick-reference.md#editions-and-limits) for asset limits.

## Download, backup, and import

The **Download** section of the **Project** menu contains these actions:

| Menu item | What it does |
| --- | --- |
| **Download project (.zip)** | Builds the project and creates a ZIP with the source, assets, shared library files, editor metadata, and successful build output. The project must compile before the ZIP can be created. |
| **Download NEX only (.nex)** | Builds the project and downloads a `.nex` file that you can copy to a Spectrum Next. |
| **Export web game...** | Creates a single HTML file, or a ZIP file for a static web host. The export dialog sets the title, background color, scaling, touch controls, the control help, and whether to show the "Made with GameCanvas" credit. |
| **Backup (.json, GameCanvas only)** | Saves the project as a JSON file. Use this to keep a copy of the project that you can import later. |
| **Import project JSON** | Replaces the current project with the contents of a JSON backup. |

> **Warning:** **Import project JSON** replaces everything in the current
> project with the contents of the file, including its source code and
> assets. The current project's changes are lost, and the page reloads. The
> backup file must contain `main.gc`. Make a **Backup** of the current project
> first if you want to keep it.

## Editions and asset limits

FREE is the default edition. PRO allows larger projects. The following table
shows the limits:

| Resource | FREE | PRO |
| --- | ---: | ---: |
| Sprite sets | 1 | 4 |
| Maps per world | 16 | 256 |
| Layer 2 images | 2 | 64 |
| Layer 2 modes | 256×192 and 320×256 | 256×192 and 320×256 |
| Music song-order slots | 10 | 32 |
| Path definitions | 8 | 64 |
| Animation definitions | 16 | 64 |

Assets beyond these limits cannot be used in the active edition. For the same
information in the quick reference, see
[Editions and limits](quick-reference.md#editions-and-limits).
Worlds are additionally limited to 32,768 pixels per side (up to 102 maps
wide and 128 maps high); both the total map count and side limits apply.
