# Solar System Explorer / सौरमंडल 3D एक्सप्लोरर

## Run on Android / मोबाइल पर चलाएँ
1. ZIP extract करें.
2. `index.html`, `style.css`, और `script.js` एक ही folder में रखें.
3. सबसे आसान तरीका: इस folder को किसी static hosting service पर upload करें (जैसे GitHub Pages/Netlify), फिर Chrome में URL खोलें.
4. Local file से ES modules/CDN कुछ browsers में block हो सकते हैं. इसलिए hosting या local HTTP server recommended है.
5. इंटरनेट कनेक्शन चाहिए क्योंकि Three.js और Google Fonts CDN से load होते हैं.

## Controls
- Drag: rotate camera
- Pinch / wheel: zoom
- Tap a planet: information
- Speed slider: change orbital speed
- Orbits / Labels: show or hide
- हिंदी / EN: language toggle

## Notes
- Planet sizes and orbital distances are intentionally compressed for visibility; they are not to scale.
- Orbital speeds are illustrative, not a time-accurate ephemeris.
- Moon counts are approximate and can change as discoveries are confirmed.
- This is an educational visualization, not a scientific navigation tool.

## Phase 2 additions
- Pluto and Ceres dwarf-planet entries with bilingual facts.
- A decorative asteroid belt particle field.
- A stylised animated comet.
- Space mission highlights: Voyager 1, Juno, Perseverance and New Horizons.
