import os
from PIL import Image

def extract_sprites(image_path, output_dir, cols=10, rows=7):
    if not os.path.exists(output_dir):
        os.makedirs(output_dir)
    
    img = Image.open(image_path)
    img_width, img_height = img.size
    
    tile_width = img_width // cols
    tile_height = img_height // rows
    
    count = 0
    for r in range(rows):
        for c in range(cols):
            left = c * tile_width
            top = r * tile_height
            right = left + tile_width
            bottom = top + tile_height
            
            # Crop the tile
            tile = img.crop((left, top, right, bottom))
            
            # Save
            tile.save(os.path.join(output_dir, f"sprite_{count}.png"))
            count += 1
            if count >= 70: break
        if count >= 70: break

# Extract from transparent version
extract_sprites(
    "Screenshot 2026-04-28 162321-Picsart-BackgroundRemover.png", 
    "images/sprites",
    cols=10, rows=7
)

# Also copy the specific ones to images/
mapping = {
    21: "cat_san.png",
    22: "bunny.png",
    23: "bear.png",
    24: "duck.png",
    25: "penguin.png",
    26: "frog.png"
}

import shutil
for idx, name in mapping.items():
    src = f"images/sprites/sprite_{idx}.png"
    if os.path.exists(src):
        shutil.copy(src, f"images/{name}")
