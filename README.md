# Hohol Guitar Tone Library

[Open the library](https://mateuszhohol.github.io/guitar-tone-library/)

Domyślnie działa polska wersja. Przełącznik ANG / PL zapamiętuje wybór. Sekcja AMP pokazuje proponowaną pozycję Tone, niezależną od pokrętła gitary.

Choose **Pedals + Amp** for the full signal chain, **Individual Pedals** for standalone settings or **Soran + Amp** for factory program suggestions. Search for a song, artist or style. The six genre filters include playing tips, pickup choices and suggested adjustments.

The songs are listening references. These practice settings are suggestions unless a specific source is given. Soran numbers and names follow the factory program list. Favorites and ratings stay in browser storage. No file import or comments.

## Development

Run `python3 validate.py` with jsonschema installed. Serve the folder with `python3 -m http.server 8000 --bind 127.0.0.1`. Increment the cache version in sw.js when changing assets. GitHub Pages serves the main branch.
