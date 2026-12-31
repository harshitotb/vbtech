# Render tools

Copy this folder to `/tmp/vb-render`, create `/tmp/vb-render/out`, and use a Python 3.13 environment with `bpy numpy scipy scikit-image pillow` and the Inter font installed.

1. `wall2.py` makes the wallpapers for device screens.
2. `film.py pd` renders a quick preview of the landing film. `film.py d` and `film.py m 2` render the desktop and phone cuts. Both resume where they stopped.
3. `set2.py cards`, `set2.py heroes` and `scenes2.py` render every other image.
4. From the repository root, `assets.py film` and `assets.py stills` convert the results.

Devices are built in `models.py` and `m2.py`.
