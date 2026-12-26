# HalfTone

Learn piano pieces one bar at a time, in one web page: **https://javridl.github.io/halftone-piano-learning/**

On iPhone, open the site in Safari, then Share and *Add to Home Screen*.

- Opens your own scores as MusicXML, MXL or MIDI, the formats that notation apps such as MuseScore export
- Splits the piece into bars and lights the keys to press: orange for the right hand, blue for the left
- The keyboard is cut to the keys of four bars at a time, and stays still within them
- Goes note by note or bar by bar, repeats 1, 2 or 4 bars, or plays the whole piece
- Each hand on its own, speed from 25% to 125%, note names as C D E or Do Re Mi
- Press the lit keys on the screen and the piece waits for you
- Marks the bars you have learnt and remembers where you were
- Three pieces included: Ode to Joy, Gymnopédie No. 1, Prelude in C
- Works offline after the first visit. Scores stay on your device and are never uploaded

## Run it locally

No build step. Serve the folder with any web server, for example `python3 -m http.server`, then open the address it prints.

## Credits

| Part | Licence |
|---|---|
| Piano sounds in `sounds/`: Steinway B from the [Versilian Community Sample Library](https://github.com/sgossner/VCSL) | CC0 |
| `pieces/gymnopedie-1.mid` (Satie) and `pieces/prelude-in-c.mid` (Bach): from [Mutopia Project](https://www.mutopiaproject.org) editions, hands separated for this app | CC0 |
| `pieces/ode-to-joy.mid` (Beethoven): easy arrangement made for this app | GPL 3.0, like the code |
| Departure Mono and Redaction 50 fonts | OFL 1.1, see `fonts/` |

The rest of the code is released under the GNU GPL 3.0, see `LICENSE`.
