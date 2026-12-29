# Music editor

The Music editor is a tracker for composing patterns and arranging them into
a song. A song contains up to 32 patterns, each with 32 rows across nine
voices.

![GameCanvas Music editor](../images/music-1920x1080.png)

*Song order, pattern tracker, tempo and follow controls, and note-entry piano.*

## Compose a song

1. Select a song-order slot. New projects begin with one empty pattern at
   112 BPM.
2. Select the pattern assigned to the slot, then select a tracker cell.
3. Enter notes with the on-screen piano or computer keyboard. The four-octave
   piano and typing range are shown beneath the tracker.
4. Set the effect and volume for note entries. Adjust octave and entry step
   with the controls.
5. Use the voice mute/solo controls to isolate parts while previewing.
6. Adjust BPM and select **Preview** to listen. Arrange the pattern order for
   the full song.

The tracker has nine voices. The song order may contain 10 slots in FREE or
32 in PRO. Pattern and order positions are separate: a slot selects which
pattern plays at that point in the song.

## Play music from code

Start at order slot 0, row 0, and stop playback when changing to a silent
screen:

```gamecanvas
func init()
  music(0, 0)
end

func update()
  if key_pressed(Key.m)
    music(-1)
  end
end
```

`music(orderIndex, row)` starts from the requested position and plays the
whole order. The three-argument form selects an inclusive order range.
`music(-1)` stops playback.

## Tips

- Confirm the selected song slot points to the pattern you edited.
- Check that notes reference an effect slot containing a sound.
- Use mute/solo and Preview to debug one voice at a time.
- The local preview sound is functional but not cycle-accurate AY audio;
  test the final balance on a Next.
