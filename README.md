# No Sheet Sherlock

Learn piano pieces one bar at a time, in one web page: **https://javridl.github.io/no-sheet-sherlock/**

On iPhone, open the site in Safari, then Share and *Add to Home Screen*.

- Opens your own scores as MusicXML, MXL or MIDI, the formats that notation apps such as MuseScore export
- Splits the piece into bars and lights the keys to press: orange for the right hand, blue for the left
- The keyboard is cut to the keys of four bars at a time, and stays still within them
- Goes note by note or bar by bar, repeats 1, 2 or 4 bars, or plays the whole piece
- Each hand on its own, speed from 25% to 125%, note names as C D E or Do Re Mi
- Press the lit keys on the screen and the piece waits for you
- Marks the bars you have learnt and remembers where you were
- Eighty pieces included, in three levels, from Ode to Joy and the Minuet in G to Für Elise, Clair de Lune, The Entertainer and the Revolutionary Étude. Ornaments such as grace notes are left out
- Works offline after the first visit. Scores stay on your device and are never uploaded

## Run it locally

No build step. Serve the folder with any web server, for example `python3 -m http.server`, then open the address it prints.

## Credits

| Part | Licence |
|---|---|
| Piano sounds in `sounds/`: Steinway B from the [Versilian Community Sample Library](https://github.com/sgossner/VCSL) | CC0 |
| Pieces in `pieces/`: public-domain music, made for this app from [Mutopia Project](https://www.mutopiaproject.org) editions. The typesetters are named in `credits.txt` | CC0, except the ones below |
| `pieces/moonlight-sonata.mid`, typeset by Stewart Holmes | CC BY-SA 2.5 |
| `pieces/sonata-in-c.mid` and `pieces/sonata-in-c-2.mid`, typeset by Alejandro Sierra, and `pieces/nocturne-op9-2.mid`, by Renato Biolcati Rinaldi | CC BY-SA 4.0 |
| `pieces/consolation-3.mid`, typeset by Ryan Prince | CC BY 4.0 |
| `melody.mid`, `soldiers-march.mid`, `the-happy-farmer.mid` and `the-wild-horseman.mid`, typeset by Philippe Hézaine; `the-blue-danube.mid`, by Nikos Kouremenos; `gnossienne-1.mid` and `arabesque-2.mid`, by Knute Snortum; `gnossienne-3.mid`, by Frédéric Duperray; `little-prelude-in-c.mid`, by Hajo Dezelski; `nocturne-op27-2.mid`, by Keith OHara; `invention-1.mid`, by Jeff Covey; `goldberg-aria.mid`, by JD Erickson; `nocturne-op72-1.mid` and `nocturne-op9-1.mid`, by Benjamin D. Esham; `prelude-in-c-sharp-minor.mid`, by Petro Kostandy | CC BY-SA 4.0 |
| `pieces/ode-to-joy.mid` (Beethoven): easy arrangement made for this app | GPL 3.0, like the code |
| Departure Mono and Redaction 50 fonts | OFL 1.1, see `fonts/` |

The rest of the code is released under the GNU GPL 3.0, see `LICENSE`.
