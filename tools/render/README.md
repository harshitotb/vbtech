# Render tools

Copy this folder to `/tmp/vb-render`, create `/tmp/vb-render/out`, and use a Python 3.13 environment with `bpy numpy scikit-image pillow`.
Run `wall.py`, then `cards.py 0 1`, `heroes.py`, `frames.py`, `scenes.py`, `glb.py`. Run `assets.py` from the repository root to convert the renders.
Compress models with `gltf-transform optimize in.glb out.glb --compress meshopt`.
