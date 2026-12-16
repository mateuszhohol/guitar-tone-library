# Hohol Guitar Tone Library

Wybierz styl lub zespół, a następnie wariant Przester (domyślny) lub Czyste. Aplikacja zapamiętuje język PL / ANG. Wszystkie nastawy są propozycjami.

Select a style or band, then Drive (default) or Clean. Tap a pedal name in the chain or an active pedal card to see its front panel. Bypassed pedals have no suggested knob positions. All values are suggested starting points.

## Development


Run `python3 validate.py` with jsonschema installed. Serve the folder with `python3 -m http.server 8000 --bind 127.0.0.1`. Increment the cache version in sw.js when changing assets. GitHub Pages serves the main branch.
