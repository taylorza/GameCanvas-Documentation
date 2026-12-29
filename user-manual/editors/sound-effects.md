# Sound effects (SFX) editor

The SFX editor creates short programmable sounds rather than sampled
recordings. Each effect uses a waveform and editable volume and pitch
envelopes.

![GameCanvas SFX editor](../images/sfx-1920x1080.png)

*Effect bank, waveform and note settings, preview meter, and envelope graphs.*

## Create and preview an effect

1. Select one of the 64 numbered effect slots.
2. Set its name, waveform, base note, speed, and length.
3. Draw or adjust the 32-step volume and pitch envelopes. Hover over a graph
   to read a step's value.
4. Select **Preview** and listen. Use Stop to end the preview.
5. Use Ctrl+C and Ctrl+V to copy an effect to another slot.

New projects include 51 named presets for musical parts, gameplay cues, and
interface feedback; the remaining slots start empty. Hover over a numbered
effect to see its preset name.

## Play an effect from code

Use the project-generated `Sfx` enum member when you want a named effect.
Numeric slot IDs are also accepted:

```gamecanvas
func update()
  if key_pressed(Key.space)
    sfx(0)
  end
end
```

The optional note and volume arguments override the saved effect values:
`sfx(effect, note, volume)`. Notes use MIDI values 0–127 and volume values
0–15. Sound effects play on the AY voices.

## Tips

- Make sure the selected slot is not empty.
- Use `key_pressed` for a single sound on a button press; `key` can retrigger
  the call every frame while held.
- Listen to the effect in the editor and again in a complete song; sound
  effects can interrupt music voices.

See the [API reference](../api-reference.md) for `sfx` and `music`.
