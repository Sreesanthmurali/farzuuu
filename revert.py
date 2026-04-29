import re

with open('index.html', 'r', encoding='utf-8') as f:
    c = f.read()

c = re.sub(r'src="images/[^"]+" alt="Cute bunny"', 'src="images/bunny.png" alt="Cute bunny"', c)
c = re.sub(r'src="images/[^"]+" alt="Cute bear"', 'src="images/bear.png" alt="Cute bear"', c)
c = re.sub(r'src="images/[^"]+" alt="San the cat"', 'src="images/cat_san.png" alt="San the cat"', c)
c = re.sub(r'src="images/[^"]+" alt="Bunny" class="cake-animal animal-left-1', 'src="images/bunny.png" alt="Bunny" class="cake-animal animal-left-1', c)
c = re.sub(r'src="images/[^"]+" alt="Duck" class="cake-animal animal-left-2', 'src="images/duck.png" alt="Duck" class="cake-animal animal-left-2', c)
c = re.sub(r'src="images/[^"]+" alt="Frog" class="cake-animal animal-left-3', 'src="images/frog.png" alt="Frog" class="cake-animal animal-left-3', c)
c = re.sub(r'src="images/[^"]+" alt="Bear" class="cake-animal animal-right-1', 'src="images/bear.png" alt="Bear" class="cake-animal animal-right-1', c)
c = re.sub(r'src="images/[^"]+" alt="Penguin" class="cake-animal animal-right-2', 'src="images/penguin.png" alt="Penguin" class="cake-animal animal-right-2', c)
c = re.sub(r'src="images/[^"]+" alt="San" class="cake-animal animal-right-3', 'src="images/cat_san.png" alt="San" class="cake-animal animal-right-3', c)

c = re.sub(r'src="images/[^"]+" alt="Duck" class="parade-img"', 'src="images/duck.png" alt="Duck" class="parade-img"', c)
c = re.sub(r'src="images/[^"]+" alt="Penguin" class="parade-img"', 'src="images/penguin.png" alt="Penguin" class="parade-img"', c)
c = re.sub(r'src="images/[^"]+" alt="Frog" class="parade-img"', 'src="images/frog.png" alt="Frog" class="parade-img"', c)
c = re.sub(r'src="images/[^"]+" alt="San" class="parade-img"', 'src="images/cat_san.png" alt="San" class="parade-img"', c)
c = re.sub(r'src="images/[^"]+" alt="Bunny" class="parade-img"', 'src="images/bunny.png" alt="Bunny" class="parade-img"', c)
c = re.sub(r'src="images/[^"]+" alt="Bear" class="parade-img"', 'src="images/bear.png" alt="Bear" class="parade-img"', c)

c = re.sub(r'(<div class="final-animals-row">\s*)<img src="images/[^"]+"( alt="" class="final-animal-img anime-float-delay1">\s*)<img src="images/[^"]+"( alt="" class="final-animal-img anime-float-delay2">\s*)<img src="images/[^"]+"( alt="" class="final-animal-img anime-float-delay3">\s*</div>)', r'\g<1><img src="images/bunny.png"\g<2><img src="images/cat_san.png"\g<3><img src="images/bear.png"\g<4>', c)
c = re.sub(r'(<div class="final-animals-row bottom-row">\s*)<img src="images/[^"]+"( alt="" class="final-animal-img anime-float-delay2">\s*)<img src="images/[^"]+"( alt="" class="final-animal-img anime-float-delay1">\s*)<img src="images/[^"]+"( alt="" class="final-animal-img anime-float-delay3">\s*</div>)', r'\g<1><img src="images/duck.png"\g<2><img src="images/penguin.png"\g<3><img src="images/frog.png"\g<4>', c)

with open('index.html', 'w', encoding='utf-8') as f:
    f.write(c)
