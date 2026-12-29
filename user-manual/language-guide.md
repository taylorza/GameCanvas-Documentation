# 6. Programming language guide

GameCanvas uses its own line-oriented language. It has typed variables,
functions, structs, enums, arrays, and familiar control flow, but blocks close
with `end` rather than braces. This chapter introduces the language; the
built-in functions are listed in the [API reference](api-reference.md).

## Program structure

`main.gc` is the required program entry file. Define optional lifecycle
functions to set up and run the game:

```gamecanvas
func init()
  ula_cls()
end

func update()
end

func draw()
  print_at(10, 10, "HELLO")
end
```

Top-level declarations and statements are allowed. `init()` runs once;
`update()` and `draw()` run once per frame, in that order. See
[Building games](building-games.md).

## Comments and names

Use `#` for a line comment. Block comments use `/* ... */` and can span lines
and nest. Identifiers start with a letter or underscore and then use letters,
digits, or underscores. Language keywords are reserved regardless of case.

```gamecanvas
# Set the starting position
int player_x = 100

/*
  Block comments can span lines.
  /* Nested comments are supported. */
*/
```

## Variables, constants, and types

Variables are declared with a type followed by a name. Constants are declared
at the top level of a file with `const` and require an initializer. The integer types are 16-bit: `int` is signed and
`uint` is unsigned. `char` and `byte` are aliases for 8-bit unsigned values.
Strings and arrays have fixed compile-time capacity.

| Type | Use |
| --- | --- |
| `int` | Signed integer, -32768 through 32767 |
| `uint` | Unsigned integer, 0 through 65535 |
| `char`, `byte` | Unsigned byte, 0 through 255 |
| `string` | Fixed-width text; width includes the zero terminator |
| `EnumName` | Named integer values declared with `enum` |
| `TypeName` | User-defined structure declared with `type` |

```gamecanvas
const uint SCREEN_WIDTH = 320
int player_x = 24
byte lives = 3
string title = "NEXT GAME"
```

Arrays have fixed dimensions. An initializer can infer an array's length;
short explicit initializers are padded with zero values. Structures declare
fields in order and use brace-delimited initializers. Initializer lists may
span several lines, contain comments, and end with a trailing comma.

```gamecanvas
type Point
  int x
  int y
end

func move(ref Point point, int dx, int dy)
  point.x += dx
  point.y += dy
end

func distance_from_origin(Point point) : int
  return abs(point.x) + abs(point.y)
end

Point player = { 24, 40 }
int[3] scores = [10, 20, 30]
byte[] inferred = [10, 20, 30]

type Enemy
  Point position
  byte health
end

Enemy[2] enemies = [
  {{30, 40}, 100},
  {{80, 50}, 75},
]
```

Functions may be declared with parameters, an optional return type, and local
variables. In the example above, `move` uses `ref` so that changes to `point`
are visible to the caller. Functions do not support default argument values,
and a function cannot call itself: recursive calls are rejected by the
compiler.

A string declaration can infer its width from an initializer. The width includes
room for the zero terminator:

```gamecanvas
string title = "NEXT GAME"
string[16] name = "PLAYER"
```

Array lengths and string widths must be fixed by the declaration or inferred
from an initializer. Short arrays are filled with zero values. Struct
initializers must provide every field in declaration order, and nested structs
need nested braces.

Global declarations are visible to functions. Local declarations are scoped
to their function and nested blocks; a nested block may shadow an outer name.

Types can also contain member functions. Call them with `instance.function(...)`.
Inside a member function, `me` refers to the instance and fields can be read or
written by name:

```gamecanvas
type Actor
  int x
  int y

  func move(int dx, int dy)
    me.x += dx
    me.y += dy
  end
end

Actor player
player.move(2, 0)
```

One type can inherit another with `inherits`. Base fields come first, and
derived types can override a member function and call the base implementation
with `base`:

```gamecanvas
type Enemy
  int health

  func describe()
    print("enemy")
  end
end

type Boss inherits Enemy
  int phase

  override func describe()
    base.describe()
    print(" boss")
  end
end
```

Initialize a derived type in effective memory order: inherited fields first,
followed by fields declared by the derived type.

## Enums

Enum members are named integer constants. The first member defaults to zero;
each following member defaults to the previous value plus one. You can assign
an explicit value:

```gamecanvas
enum Screen
  Title, Playing, GameOver = 5
end

Screen current_screen = Screen.Title
```

Built-in enums name input buttons and other API values. Asset editors also
provide generated enums such as `Sfx`, `Path`, `Animation`, and `TileFlag`
when the project contains the corresponding named resources.
For example, a `Solid` label on a tile flag creates `TileFlag.Solid`.

## Expressions and operators

Integer literals can be decimal, `$`-prefixed hexadecimal, or `%`-prefixed
binary. Expressions support:

- Arithmetic: `+`, `-`, `*`, `/`, `%`
- Comparisons: `=`, `==`, `!=`, `<>`, `<`, `<=`, `>`, `>=`
- Logical operators: `and`, `or`, `not`, `!`
- Bitwise operators: `&`, `|`, `^`, `~`
- Shifts: `<<`, `>>`

Use `=` for assignment in a statement and either `=` or `==` for equality in
an expression. `!=` and `<>` are both inequality. `++` and `--` are statements,
not expressions. Compound assignments include `+=`, `-=`, `*=`, `/=`, `%=`,
`&=`, `|=`, `^=`, `<<=`, and `>>=`.

`/` divides integers and truncates toward zero. `%` uses the same sign behavior
as the dividend. Constant division by a power of two is compiled efficiently.
A constant zero divisor produces a build warning.

`int` is signed and `uint` is unsigned. Mixing those types in arithmetic or
comparisons uses unsigned semantics; use two `int` values for signed
operations. `char` and `byte` hold 0 through 255. Arithmetic promotes them to
16-bit integers; assigning the result back wraps the value to its 8-bit range.
Left shifts discard overflow, `int >>` is arithmetic, and `uint >>` is logical.
Shift counts use the low five bits.

Precedence, from lower to higher, is `or`, `and`, bitwise `|`, `^`, `&`,
comparisons, shifts, addition/subtraction, then multiplication/division/
remainder. Parentheses make grouping explicit.

## Conditions and loops

An `if` statement can have `elseif` and `else` branches. `while` repeats while
its condition is nonzero. A counted `for` loop visits both endpoints. A
`for item in array` loop visits the fixed-size array in index order.
`break` exits the innermost loop; `continue` advances to its next iteration.

```gamecanvas
for i = 0 to 3
  if i == 2
    continue
  end
  print_at(i, 0, i)
end
```

Use `step` for a different counted increment, including a negative increment:

```gamecanvas
for i = 10 to 1 step -1
  print_at(i, 0, i)
end
```

The start, finish, and step must be integers; a zero step is rejected.

Use `for index,item in array` when the loop also needs the current array index:

```gamecanvas
int[4] values = [10, 20, 30, 40]
for index, value in values
  print_at(index, 0, value)
end
```

The loop variable is scoped to the loop and the array is fixed-size. The array
expression is evaluated once, so adding or removing array elements is not
supported.

## Modules and name resolution

Use modules to group declarations and reduce naming conflicts. A module can
contain functions, variables, constants, types, and enums:

```gamecanvas
module geometry
  type Point
    int x
    int y
  end

  func distance(Point point) : int
    return abs(point.x) + abs(point.y)
  end
end
```

Repeat `module name` blocks across files to merge declarations into one module.
Duplicate declaration names inside a merged module are errors.

Qualify a declaration with `module:name`:

```gamecanvas
func make_point() : geometry:Point
  geometry:Point point = {10, 20}
  return point
end
```

Use a module in the file or module scope to enable unqualified lookups:

```gamecanvas
use geometry

Point local_point
distance(local_point)
```

An alias gives the module a shorter qualification name:

```gamecanvas
use geometry as geo
geo:Point local_point
geo:distance(local_point)
```

The full module name remains available even when an alias is declared. `use`
is contextual: it is a module statement only at file level or inside a module
body. It does not reserve the name for ordinary functions, variables, or
member calls. `as` is similarly contextual and special only in a `use`
statement.

Name lookup uses this order:

1. Local variables and parameters, from the innermost block outward
2. The current module
3. Globals and built-ins
4. Modules named by `use`

Global declarations take priority over names introduced by `use`. If two used
modules declare the same unqualified name, the reference is ambiguous and the
compiler reports both module names. Qualify the name to remove the ambiguity.
Use `:name` to explicitly select a global declaration. For example,
`:test()` always calls the global `test()` rather than a module's `test()`.

`use` does not include source files. Use `import helpers` separately to include
a file named `helpers.gc`. A file-level `use` applies only to that file;
module-level `use` applies only to that module body. Neither kind of `use`
crosses an import boundary.

## Scope, imports, and build

Declare helper functions and types in project `.gc` files. Add them from the
Code sidebar and use `import helpers` to include `helpers.gc`. `main.gc` is
compiled first; project and shared-library files can be imported. See
[Working with projects](projects.md).

For all language constructs, built-in enums, and the complete function list,
continue to the [Complete language and API reference](api-reference.md).
