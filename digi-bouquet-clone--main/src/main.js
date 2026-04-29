const FLOWERS = [
  { id: 1, name: 'orchid', meaning: 'Beauty', birthMonth: 'October', size: 'medium' },
  { id: 2, name: 'tulip', meaning: 'Perfect love', birthMonth: 'April', size: 'medium' },
  { id: 3, name: 'dahlia', meaning: 'Elegance', birthMonth: 'August', size: 'small' },
  { id: 4, name: 'anemone', meaning: 'Anticipation', birthMonth: 'September', size: 'medium' },
  { id: 5, name: 'carnation', meaning: 'Fascination', birthMonth: 'January', size: 'large' },
  { id: 6, name: 'zinnia', meaning: 'Lasting Affection', birthMonth: 'July', size: 'medium' },
  { id: 7, name: 'ranunculus', meaning: 'Radiant Charm', birthMonth: 'March', size: 'medium' },
  { id: 8, name: 'sunflower', meaning: 'Adoration', birthMonth: 'August', size: 'large' },
  { id: 9, name: 'lily', meaning: 'Purity', birthMonth: 'May', size: 'large' },
  { id: 10, name: 'daisy', meaning: 'Innocence', birthMonth: 'April', size: 'small' },
  { id: 11, name: 'peony', meaning: 'Romance', birthMonth: 'May', size: 'medium' },
  { id: 12, name: 'rose', meaning: 'Love and passion', birthMonth: 'June', size: 'medium' }
];

// Utility to decode shared bouquet
const getSharedBouquet = () => {
  const params = new URLSearchParams(window.location.search);
  const data = params.get('b');
  if (data) {
    try {
      return JSON.parse(decodeURIComponent(atob(data)));
    } catch (e) {
      console.error('Failed to parse shared bouquet:', e);
    }
  }
  return null;
};

const shared = getSharedBouquet();

let state = {
  view: shared ? 'result' : 'home',
  mode: shared ? shared.mode : 'color',
  selectedFlowers: shared ? shared.flowers : [],
  message: shared ? shared.message : '',
  greenery: shared ? shared.greenery : 0,
  arrangement: shared ? shared.arrangement : 0,
  sharedBouquet: shared,
  garden: JSON.parse(localStorage.getItem('digibouquet_garden') || '[]')
};

const app = document.getElementById('app');

function render() {
  app.innerHTML = '';

  if (state.view === 'home') {
    renderHome();
  } else if (state.view === 'selection') {
    renderSelection();
  } else if (state.view === 'message') {
    renderMessage();
  } else if (state.view === 'result') {
    renderResult();
  } else if (state.view === 'garden') {
    renderGarden();
  }
}

function renderHome() {
  const container = document.createElement('div');
  container.className = 'home-container';

  // Random selection of flowers for the home hero
  const heroFlowers = [1, 2, 8, 11, 12, 5, 9];

  container.innerHTML = `
    <div class="hero-bouquet" style="height: 300px; width: 400px; position: relative; margin-bottom: 3rem; display: flex; align-items: center; justify-content: center;">
      <!-- Greenery -->
      <img src="/color/bush/bush-1.png" style="position: absolute; width: 100%; height: auto; z-index: 1;">
      
      <!-- Flowers -->
      <div id="hero-flowers" style="position: relative; z-index: 2; display: flex; justify-content: center; align-items: center; width: 250px; height: 250px;">
        ${heroFlowers.map((fid, i) => {
    const f = FLOWERS.find(fl => fl.id === fid);
    const size = f.size === 'small' ? 70 : f.size === 'large' ? 120 : 90;
    const angle = (i - heroFlowers.length / 2) * 15;
    const x = Math.sin(angle * Math.PI / 180) * 40;
    const y = -Math.cos(angle * Math.PI / 180) * 20;
    return `<img src="/color/flowers/${f.name}.png" style="position: absolute; width: ${size}px; height: ${size}px; transform: translate(${x}px, ${y}px) rotate(${angle}deg); transition: transform 0.5s;">`;
  }).join('')}
      </div>

      <!-- Top Greenery -->
      <img src="/color/bush/bush-1-top.png" style="position: absolute; width: 100%; height: auto; z-index: 3; pointer-events: none;">
    </div>

    <h1>digibouquet</h1>
    <p class="subtitle">beautiful flowers delivered digitally</p>
    
    <div class="button-group">
      <button class="btn btn-primary" id="start-color">BUILD A BOUQUET</button>
      <button class="btn" id="start-mono">BUILD IT IN BLACK AND WHITE</button>
      <button class="btn" id="view-garden">VIEW GARDEN</button>
    </div>
    
    <footer>
      made with ♡ by Antigravity • powered by Vercel
    </footer>
  `;

  app.appendChild(container);

  const hero = document.getElementById('hero-flowers');
  if (hero) {
    container.onmousemove = (e) => {
      const x = (e.clientX - window.innerWidth / 2) / 50;
      const y = (e.clientY - window.innerHeight / 2) / 50;
      hero.style.transform = `translate(${x}px, ${y}px)`;
    };
  }

  document.getElementById('start-color').onclick = () => {
    state.view = 'selection';
    state.mode = 'color';
    render();
  };

  document.getElementById('start-mono').onclick = () => {
    state.view = 'selection';
    state.mode = 'mono';
    render();
  };

  document.getElementById('view-garden').onclick = () => {
    state.view = 'garden';
    render();
  };
}

function renderSelection() {
  const container = document.createElement('div');
  container.className = 'selection-container';

  const count = state.selectedFlowers.length;
  const isReady = count >= 6 && count <= 10;

  // Calculate counts for badges and summary
  const counts = {};
  state.selectedFlowers.forEach(id => {
    counts[id] = (counts[id] || 0) + 1;
  });

  container.innerHTML = `
    <div class="selection-header">
      <h2 style="font-family: var(--font-serif); text-transform: lowercase; font-size: 2.5rem; margin-bottom: 0.5rem; letter-spacing: -0.02em; font-style: italic;">pick 6 to 10 BLOOMS</h2>
      <p style="color: #888; text-transform: uppercase; letter-spacing: 0.1em; font-size: 0.8rem;">${count} / 10 selected</p>
    </div>
    <div class="flower-grid">
      ${FLOWERS.map(f => {
    const flowerCount = counts[f.id] || 0;
    return `
          <div class="flower-card ${flowerCount > 0 ? 'selected' : ''}" data-id="${f.id}">
            ${flowerCount > 0 ? `<div class="count-badge">${flowerCount}</div>` : ''}
            <div class="flower-icon">
              <img src="/${state.mode}/flowers/${f.name}.png" alt="${f.name}" style="width: 100%; height: 100%; object-fit: contain;">
            </div>
            <div class="flower-name">${f.name}</div>
            <div class="flower-meaning">${f.meaning}</div>
          </div>
        `;
  }).join('')}
    </div>

    <div style="margin-top: 3rem; text-align: center; width: 100%;">
      <p style="text-transform: uppercase; letter-spacing: 0.15em; font-size: 0.75rem; color: #888; margin-bottom: 1rem;">BLOOM TRAY</p>
      <div class="selection-summary">
        ${Object.entries(counts).map(([id, c]) => {
    const flower = FLOWERS.find(f => f.id == id);
    return `<div class="summary-item" data-id="${id}">${flower.name} × ${c}</div>`;
  }).join('')}
      </div>
    </div>

    <div class="selection-footer" style="margin-top: 2rem;">
      <button class="btn" id="back-home">BACK</button>
      ${isReady ? `<button class="btn btn-primary" id="finish-bouquet">CREATE BOUQUET</button>` : ''}
    </div>
  `;

  app.appendChild(container);

  // Add flower when clicking card
  document.querySelectorAll('.flower-card').forEach(card => {
    card.onclick = () => {
      const id = parseInt(card.getAttribute('data-id'));
      if (state.selectedFlowers.length < 10) {
        state.selectedFlowers.push(id);
        render();
      }
    };
  });

  // Remove one instance when clicking summary item
  document.querySelectorAll('.summary-item').forEach(item => {
    item.onclick = () => {
      const id = parseInt(item.getAttribute('data-id'));
      const index = state.selectedFlowers.indexOf(id);
      if (index > -1) {
        state.selectedFlowers.splice(index, 1);
        render();
      }
    };
  });

  document.getElementById('back-home').onclick = () => {
    state.view = 'home';
    state.selectedFlowers = [];
    render();
  };

  if (isReady) {
    document.getElementById('finish-bouquet').onclick = () => {
      state.view = 'message';
      render();
    };
  }
}

function renderMessage() {
  const container = document.createElement('div');
  container.className = 'selection-container';
  container.style.textAlign = 'center';
  container.innerHTML = `
    <div class="selection-header">
      <h2 style="font-family: var(--font-serif); text-transform: lowercase; font-size: 2.5rem; margin-bottom: 0.5rem; letter-spacing: -0.02em; font-style: italic;">add a personal note</h2>
      <p style="color: #888; text-transform: uppercase; letter-spacing: 0.1em; font-size: 0.8rem;">a gift from your heart to theirs</p>
    </div>
    <div style="display: flex; flex-direction: column; align-items: center; gap: 2.5rem; width: 100%;">
      <textarea id="bouquet-message" placeholder="Write something sweet..." 
        style="width: 100%; max-width: 450px; height: 180px; padding: 2rem; border-radius: 25px; border: 1px solid #eee; font-family: var(--font-main); font-size: 1.1rem; resize: none; outline: none; transition: all 0.4s; box-shadow: 0 10px 30px rgba(0,0,0,0.03); background: white;"></textarea>
      
      <div style="display: flex; gap: 1rem; width: 100%; justify-content: center;">
        <button class="btn" id="back-selection">BACK</button>
        <button class="btn btn-primary" id="finalize">FINISH BOUQUET</button>
      </div>
    </div>
  `;

  app.appendChild(container);

  const textarea = document.getElementById('bouquet-message');
  textarea.value = state.message;
  textarea.onfocus = () => textarea.style.borderColor = 'var(--accent-color)';
  textarea.onblur = () => textarea.style.borderColor = '#ddd';

  document.getElementById('back-selection').onclick = () => {
    state.message = textarea.value;
    state.view = 'selection';
    render();
  };

  document.getElementById('finalize').onclick = () => {
    state.message = textarea.value;

    // Save to garden
    const newEntry = {
      id: Date.now(),
      flowers: [...state.selectedFlowers],
      message: state.message,
      mode: state.mode,
      greenery: state.greenery,
      arrangement: state.arrangement,
      date: new Date().toLocaleDateString()
    };
    state.garden.unshift(newEntry);
    localStorage.setItem('digibouquet_garden', JSON.stringify(state.garden));

    state.view = 'result';
    render();
  };
}

function renderResult() {
  const container = document.createElement('div');
  container.className = 'home-container';
  container.style.width = '100%';
  container.style.display = 'flex';
  container.style.flexDirection = 'column';
  container.style.alignItems = 'center';

  const currentBouquet = state.view === 'result' ? {
    flowers: state.selectedFlowers,
    message: state.message,
    mode: state.mode,
    greenery: state.greenery,
    arrangement: state.arrangement
  } : state.activeGardenItem;

  const mode = currentBouquet.mode || 'color';
  const flowersToRender = currentBouquet.flowers;
  const bushIndex = (currentBouquet.greenery % 3) + 1;

  container.innerHTML = `
    <h2 style="font-family: var(--font-serif); text-transform: lowercase; font-size: 2.5rem; margin-bottom: 2rem; letter-spacing: -0.02em; font-style: italic;">your bouquet</h2>
    <div class="bouquet-result" style="background: transparent; box-shadow: none; height: 500px; width: 600px; max-width: 100%; position: relative; overflow: visible;">
      <!-- Bottom bush layer -->
      <img id="bush-bg" src="/${mode}/bush/bush-${bushIndex}.png" alt="bush" style="position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); width: 100%; height: auto; z-index: 0;">
      
      <!-- Flowers container -->
      <div id="bouquet-area" style="position: absolute; left: 50%; top: 45%; transform: translate(-50%, -50%); width: 350px; height: 350px; display: flex; flex-wrap: wrap-reverse; justify-content: center; align-items: center; z-index: 5; overflow: visible;">
      </div>

      <!-- Top bush layer -->
      <img id="bush-top" src="/${mode}/bush/bush-${bushIndex}-top.png" alt="bush top" style="position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); width: 100%; height: auto; z-index: 10; pointer-events: none;">
    </div>
    ${currentBouquet.message ? `<div class="bouquet-card">${currentBouquet.message}</div>` : ''}
    <div class="button-group" style="margin-top: 3rem; flex-direction: row; justify-content: center; gap: 1rem; flex-wrap: wrap; max-width: none;">
      <button class="btn" id="rearrange">TRY NEW ARRANGEMENT</button>
      <button class="btn" id="restart">CREATE NEW</button>
      <button class="btn btn-primary" id="copy-link">SHARE BOUQUET</button>
      <button class="btn" id="go-garden">GARDEN</button>
    </div>
  `;

  app.appendChild(container);

  const area = document.getElementById('bouquet-area');

  const renderFlowers = (list) => {
    area.innerHTML = '';
    const arrangement = currentBouquet.arrangement % 3; // 0: cluster, 1: fan, 2: tall

    list.forEach((fid, index) => {
      const flower = FLOWERS.find(f => f.id == fid);
      if (!flower) return;

      const el = document.createElement('div');
      el.className = 'bouquet-flower';
      el.style.position = 'relative';
      el.style.display = 'flex';
      el.style.alignItems = 'center';
      el.style.justifyContent = 'center';

      // Dynamic Arrangement Styles
      if (arrangement === 0) {
        el.style.margin = '-45px -15px';
      } else if (arrangement === 1) {
        el.style.margin = '-20px -30px';
        el.style.transform = `rotate(${(index - list.length / 2) * 10}deg)`;
      } else {
        el.style.margin = '-60px 0px';
        el.style.zIndex = index;
      }

      const size = flower.size === 'small' ? 90 : flower.size === 'large' ? 150 : 120;
      const rotation = Math.random() * 20 - 10;

      el.innerHTML = `<img src="/${mode}/flowers/${flower.name}.png" alt="${flower.name}" style="width: ${size}px; height: ${size}px; object-fit: contain; transform: rotate(${rotation}deg); transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);">`;

      el.style.opacity = '0';
      const initialTransform = el.style.transform || '';
      el.style.transform = initialTransform + ' translateY(20px) scale(0.8)';
      el.style.transition = 'all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
      el.style.transitionDelay = `${index * 0.05}s`;

      area.appendChild(el);

      setTimeout(() => {
        el.style.opacity = '1';
        el.style.transform = initialTransform + ' translateY(0) scale(1)';
      }, 50);
    });
  };

  renderFlowers(flowersToRender);

  document.getElementById('rearrange').onclick = () => {
    // Cycle through 3 greenery types and 3 arrangement styles
    state.greenery = (state.greenery + 1) % 3;
    state.arrangement = (state.arrangement + 1) % 3;

    // Re-render the results view to apply new state
    render();
  };

  document.getElementById('restart').onclick = () => {
    state.view = 'home';
    state.selectedFlowers = [];
    state.message = '';
    // Reset sharing state if any
    if (window.location.search) {
      window.history.replaceState({}, '', window.location.pathname);
    }
    render();
  };

  document.getElementById('copy-link').onclick = () => {
    const data = btoa(encodeURIComponent(JSON.stringify({
      flowers: currentBouquet.flowers,
      message: currentBouquet.message,
      mode: currentBouquet.mode,
      greenery: currentBouquet.greenery,
      arrangement: currentBouquet.arrangement
    })));
    const url = `${window.location.origin}${window.location.pathname}?b=${data}`;

    if (navigator.share) {
      navigator.share({
        title: 'A DigiBouquet for you!',
        text: 'I created a digital flower bouquet for you. Check it out here:',
        url: url
      }).catch(err => {
        console.error('Share failed:', err);
      });
    } else {
      navigator.clipboard.writeText(url).then(() => {
        const originalText = document.getElementById('copy-link').innerText;
        document.getElementById('copy-link').innerText = 'LINK COPIED!';
        setTimeout(() => {
          document.getElementById('copy-link').innerText = originalText;
        }, 2000);
      });
    }
  };

  document.getElementById('go-garden').onclick = () => {
    state.view = 'garden';
    render();
  };
}

function renderGarden() {
  const container = document.createElement('div');
  container.className = 'home-container'; // Use home-container for broader layout
  container.style.maxWidth = '1000px';
  container.innerHTML = `
    <div class="selection-header">
      <h2 style="font-family: var(--font-serif); text-transform: lowercase; font-size: 3rem; margin-bottom: 0.5rem; letter-spacing: -0.02em; font-style: italic;">the garden</h2>
      <p style="color: #666; font-family: var(--font-main); text-transform: uppercase; letter-spacing: 0.15em; font-size: 0.85rem;">previously created bouquets</p>
    </div>
    <div class="garden-grid" style="width: 100%;">
      ${state.garden.length === 0 ? '<p style="text-align: center; grid-column: 1/-1; padding: 5rem; opacity: 0.5; font-family: var(--font-main);">Your garden is empty.</p>' :
      state.garden.map(item => {
        const bushIndex = (item.greenery % 3) + 1;
        const mode = item.mode || 'color';
        return `
          <div class="garden-card" data-id="${item.id}">
            <div class="garden-preview">
              <!-- Mini Bush Background -->
              <img src="/${mode}/bush/bush-${bushIndex}.png" style="position: absolute; width: 140%; height: auto; z-index: 1;">
              
              <div style="position: relative; z-index: 2; display: flex; flex-wrap: wrap-reverse; justify-content: center; align-items: center; width: 100px; height: 100px;">
                ${(item.flowers || []).slice(0, 5).map((fid, i) => {
          const f = FLOWERS.find(fl => fl.id == fid);
          if (!f) return '';
          const rotation = (i * 30) - 30;
          return `<img src="/${mode}/flowers/${f.name}.png" alt="${f.name}" style="width: 50px; height: 50px; object-fit: contain; margin: -15px -8px; transform: rotate(${rotation}deg);">`;
        }).join('')}
              </div>

              <!-- Mini Bush Top -->
              <img src="/${mode}/bush/bush-${bushIndex}-top.png" style="position: absolute; width: 140%; height: auto; z-index: 3;">
            </div>
            <div style="padding: 1.5rem; text-align: left;">
              <div style="font-family: var(--font-main); font-weight: 600; font-size: 0.8rem; letter-spacing: 0.1em; color: #111; text-transform: uppercase;">Bouquet #${item.id.toString().slice(-4)}</div>
              <div style="font-family: var(--font-main); font-size: 0.75rem; color: #888; margin-top: 0.4rem; font-style: italic;">${item.date || 'Unknown Date'}</div>
            </div>
          </div>
        `;
      }).join('')}
    </div>
    <div style="margin-top: 4rem;">
      <button class="btn" id="garden-back">BACK TO HOME</button>
    </div>
  `;

  app.appendChild(container);

  document.querySelectorAll('.garden-card').forEach(card => {
    card.onclick = () => {
      const id = parseInt(card.getAttribute('data-id'));
      state.activeGardenItem = state.garden.find(i => i.id === id);
      state.view = 'result';
      render();
    };
  });

  document.getElementById('garden-back').onclick = () => {
    state.view = 'home';
    render();
  };
}

// End of file

render();
