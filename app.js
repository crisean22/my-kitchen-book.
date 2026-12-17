const STORAGE_KEY = 'my-kitchen-book-v1';

const initialItems = [
  ['asparagus', 'Asparagus', 'Fresh produce', '🥬'],
  ['mini-carrots', 'Mini carrots', 'Fresh produce', '🥕'],
  ['cilantro', 'Cilantro', 'Fresh produce', '🌿'],
  ['italian-parsley', 'Italian parsley', 'Fresh produce', '🌿'],
  ['cucumbers', 'Cucumbers', 'Fresh produce', '🥒'],
  ['broccoli', 'Broccoli', 'Fresh produce', '🥦'],
  ['mushrooms', 'Mushrooms', 'Fresh produce', '🍄'],
  ['brussels-sprouts', 'Brussels sprouts', 'Fresh produce', '🥬'],
  ['sweet-potatoes', 'Sweet potatoes', 'Fresh produce', '🍠'],
  ['potatoes', 'Potatoes', 'Fresh produce', '🥔'],
  ['balsamic-dressing', 'Real Green balsamic dressing/marinade', 'Sauces and extras', '🫙'],
  ['chili-ponzu', 'Kame chili-ponzu sauce', 'Sauces and extras', '🫙'],
  ['chili-lemongrass', 'Kame chili-lemongrass sauce', 'Sauces and extras', '🫙'],
  ['jalapenos', 'Sliced jalapeños', 'Sauces and extras', '🌶️'],
  ['hot-jam', 'Smash Hot Jam', 'Sauces and extras', '🫙'],
  ['tahini', 'Tahini', 'Sauces and extras', '🫙'],
  ['parmesan', 'Parmesan', 'Sauces and extras', '🧀'],
  ['protein-milk', 'Protein milk', 'Sauces and extras', '🥛'],
  ['regular-milk', 'Regular milk', 'Sauces and extras', '🥛'],
  ['chai', 'Chai', 'Sauces and extras', '☕'],
  ['corn', 'Corn', 'Canned goods', '🌽'],
  ['canned-salmon', 'Canned salmon', 'Canned goods', '🐟'],
  ['canned-tuna', 'Canned tuna', 'Canned goods', '🐟'],
  ['peeled-tomatoes', 'Peeled tomatoes', 'Canned goods', '🍅'],
  ['tomato-paste', 'Tomato paste', 'Canned goods', '🍅'],
  ['green-beans', 'Green beans', 'Canned goods', '🫛'],
  ['chopped-spinach', 'Chopped spinach', 'Canned goods', '🥬'],
  ['canned-chicken', 'Canned chicken', 'Canned goods', '🍗'],
  ['pinto-beans', 'Pinto beans', 'Canned goods', '🫘'],
  ['cranberry-sauce', 'Cranberry sauce', 'Canned goods', '🍒'],
  ['cream-mushroom-soup', 'Cream of mushroom soup', 'Canned goods', '🥣'],
  ['canned-sweet-potatoes', 'Canned sweet potatoes', 'Canned goods', '🍠'],
  ['brown-rice', 'Brown rice', 'Pantry', '🍚'],
  ['rice-beans-mix', 'Rice and beans mix', 'Pantry', '🍚'],
  ['spaghetti', 'Spaghetti', 'Pantry', '🍝'],
  ['elbow-macaroni', 'Elbow macaroni', 'Pantry', '🍝'],
  ['rigatoni', 'Rigatoni', 'Pantry', '🍝'],
  ['spiral-pasta', 'Spiral pasta', 'Pantry', '🍝'],
  ['mac-and-cheese', 'Mac and cheese', 'Pantry', '🧀'],
  ['cranberry-stuffing', 'Cranberry stuffing', 'Pantry', '🍞'],
  ['cornbread-stuffing', 'Cornbread stuffing', 'Pantry', '🍞'],
  ['crispy-onions', 'Crispy fried onions', 'Pantry', '🧅'],
  ['chicken-drumsticks', 'Chicken drumsticks', 'Proteins', '🍗'],
  ['chicken-breast', 'Chicken breast', 'Proteins', '🍗'],
  ['onion-powder', 'Onion powder', 'Seasonings', '🧂'],
  ['garlic-powder', 'Garlic powder', 'Seasonings', '🧄'],
  ['garlic-pepper', 'Garlic pepper', 'Seasonings', '🧂'],
  ['salt', 'Salt', 'Seasonings', '🧂'],
  ['black-pepper', 'Black pepper', 'Seasonings', '🧂'],
  ['cinnamon', 'Cinnamon', 'Seasonings', '🧂']
].map(([id, name, category, emoji]) => ({
  id, name, category, emoji, quantity: '', expiration: '',
  freshness: id === 'brussels-sprouts' ? 'check' : 'ok'
}));

const recipes = [
  {
    id: 'ponzu-pasta', name: 'Chili-Ponzu Mushroom & Broccoli Pasta', category: 'Dinner', art: '🍄🥦🍝', color: 'sage', time: 25, servings: 3,
    description: 'A savory, bright noodle bowl with a little kick.',
    ingredients: [
      ['spaghetti', '8 oz spaghetti'], ['mushrooms', '8 oz mushrooms, sliced'], ['broccoli', '2 cups broccoli florets'],
      ['chili-ponzu', '2 tbsp chili-ponzu sauce'], ['garlic-powder', '½ tsp garlic powder'], ['jalapenos', 'Sliced jalapeños, to taste']
    ],
    steps: [
      'Bring a pot of water to a boil. Cook spaghetti until tender, then reserve ½ cup pasta water before draining.',
      'In the same pot, simmer mushrooms and broccoli with ¼ cup pasta water for 5–7 minutes, until tender.',
      'Stir in chili-ponzu and garlic powder. Add noodles and toss, loosening with a splash of reserved pasta water.',
      'Finish with sliced jalapeños to taste. Add a little more ponzu if you like it tangier.'
    ],
    substitutions: 'Use rigatoni or spiral pasta instead of spaghetti. If broccoli is out, asparagus works well.',
    tip: 'Chili-ponzu can be salty; taste before adding any salt.'
  },
  {
    id: 'balsamic-chicken', name: 'Balsamic Drumsticks & Roasted Vegetables', category: 'Dinner', art: '🍗🥕🥔', color: 'peach', time: 55, servings: 3,
    description: 'One-pan chicken with sweet carrots and tender potatoes.',
    ingredients: [
      ['chicken-drumsticks', '6 chicken drumsticks'], ['potatoes', '1 lb potatoes, cut into small chunks'],
      ['mini-carrots', '1 cup mini carrots'], ['balsamic-dressing', '⅓ cup Real Green balsamic dressing/marinade'],
      ['garlic-pepper', '1 tsp garlic pepper']
    ],
    steps: [
      'Heat oven to 425°F (220°C). Cut potatoes into bite-size chunks so they cook through with the chicken.',
      'Arrange drumsticks, potatoes, and carrots in a baking dish. Coat everything with the balsamic dressing and garlic pepper.',
      'Roast for 40–50 minutes, turning the vegetables once, until vegetables are tender and chicken reaches 165°F (74°C) at the thickest part.',
      'Rest the chicken for 5 minutes. Spoon the pan juices over everything before serving.'
    ],
    substitutions: 'Use sweet potatoes or green beans in place of some of the potatoes or carrots.',
    tip: 'Check the thickest drumstick with a food thermometer; cooking time varies with size.'
  },
  {
    id: 'lemongrass-bowls', name: 'Chili-Lemongrass Chicken Rice Bowls', category: 'Dinner', art: '🍚🍗🥒', color: 'blue', time: 35, servings: 2,
    description: 'A fresh, gently spicy bowl with crunchy cucumber.',
    ingredients: [
      ['chicken-breast', '1 chicken breast (about 8 oz), sliced'], ['brown-rice', '¾ cup brown rice'],
      ['chili-lemongrass', '2 tbsp chili-lemongrass sauce'], ['cucumbers', '½ cucumber, sliced'],
      ['cilantro', '2 tbsp chopped cilantro'], ['jalapenos', 'Sliced jalapeños, optional']
    ],
    steps: [
      'Cook brown rice in water according to its package directions.',
      'Simmer sliced chicken in a covered pan with 2 tbsp water for 6–8 minutes, stirring once, until cooked through.',
      'Stir in chili-lemongrass sauce and cook for 1 more minute. Check the thickest piece reaches 165°F (74°C).',
      'Serve over rice with cucumber, cilantro, and jalapeños if wanted.'
    ],
    substitutions: 'Use canned chicken for a no-cook shortcut: warm it with the sauce and serve over the rice.',
    tip: 'Keep cucumber and herbs cool for contrast with the warm, savory chicken.'
  },
  {
    id: 'salmon-cakes', name: 'Salmon Cakes & Sweet Potato Mash', category: 'Lunch', art: '🐟🍠🧅', color: 'lilac', time: 30, servings: 2,
    description: 'Crisp-edged salmon cakes held together with pantry staples.',
    ingredients: [
      ['canned-salmon', '1 can salmon, drained'], ['canned-sweet-potatoes', '½ cup canned sweet potatoes, drained and mashed'],
      ['crispy-onions', '½ cup crispy fried onions, crushed'], ['parmesan', '2 tbsp Parmesan'],
      ['onion-powder', '¼ tsp onion powder'], ['canned-sweet-potatoes', 'Remaining canned sweet potatoes, for the mash']
    ],
    steps: [
      'Heat oven to 425°F (220°C). Drain salmon and sweet potatoes well.',
      'Mix salmon, ½ cup mashed sweet potatoes, crushed crispy onions, Parmesan, and onion powder. Shape into 4 small patties.',
      'Place patties on a lined baking tray and bake for 12–15 minutes, turning once, until hot and golden at the edges.',
      'Warm the remaining sweet potatoes and mash until smooth. Serve alongside the cakes.'
    ],
    substitutions: 'Canned chicken can replace salmon. Add a spoonful more crushed onions if the mixture feels too soft.',
    tip: 'Drain the canned ingredients thoroughly so the patties hold their shape.'
  },
  {
    id: 'tomato-tuna-rigatoni', name: 'Creamy Tomato-Spinach Tuna Rigatoni', category: 'Dinner', art: '🍝🍅🥬', color: 'pink', time: 30, servings: 3,
    description: 'Comforting, creamy pasta with tomato, spinach, and tuna.',
    ingredients: [
      ['rigatoni', '8 oz rigatoni'], ['canned-tuna', '1 can tuna, drained'], ['peeled-tomatoes', '1 cup peeled tomatoes, crushed'],
      ['chopped-spinach', '½ cup chopped spinach, drained'], ['cream-mushroom-soup', '½ can cream of mushroom soup'],
      ['regular-milk', '½ cup milk'], ['garlic-powder', '½ tsp garlic powder']
    ],
    steps: [
      'Cook rigatoni in a pot of water until tender. Drain, reserving ½ cup pasta water.',
      'In the pot over low heat, stir together mushroom soup, milk, tomatoes, spinach, and garlic powder.',
      'Fold in tuna and warm gently for 4–5 minutes. Do not let the creamy sauce boil.',
      'Add rigatoni and toss. Loosen with reserved pasta water if needed.'
    ],
    substitutions: 'Use spiral pasta or elbow macaroni. Canned chicken works instead of tuna.',
    tip: 'For a less creamy sauce, use less mushroom soup and more pasta water.'
  },
  {
    id: 'tahini-veg-bowl', name: 'Tahini Roasted Vegetable Bowls', category: 'Dinner', art: '🍠🥦🍚', color: 'yellow', time: 40, servings: 2,
    description: 'Roasty vegetables and rice with a quick tahini dressing.',
    ingredients: [
      ['sweet-potatoes', '1 medium sweet potato, cubed'], ['broccoli', '2 cups broccoli florets'],
      ['mini-carrots', '1 cup mini carrots'], ['balsamic-dressing', '2 tbsp balsamic dressing/marinade'],
      ['brown-rice', '¾ cup brown rice'], ['tahini', '2 tbsp tahini']
    ],
    steps: [
      'Heat oven to 425°F (220°C). Toss sweet potato, broccoli, and carrots with balsamic dressing in a baking dish.',
      'Roast for 25–30 minutes, turning once, until the sweet potato is tender and the edges are browned.',
      'Meanwhile, cook brown rice in water according to the package directions.',
      'Stir 2 tbsp water into tahini a little at a time until pourable. Serve vegetables over rice with tahini.'
    ],
    substitutions: 'Use regular potatoes or asparagus for any of the vegetables. Add cilantro or parsley if you like.',
    tip: 'Tahini thickens as you stir in water; keep adding a teaspoon at a time until it pours easily.'
  },
  {
    id: 'chicken-casserole', name: 'Chicken & Stuffing Casserole', category: 'Dinner', art: '🍗🍞🫛', color: 'peach', time: 50, servings: 4,
    description: 'A cozy bake with creamy chicken, green beans, and crisp topping.',
    ingredients: [
      ['chicken-breast', '1 lb chicken breast, cut into small pieces'], ['cream-mushroom-soup', '1 can cream of mushroom soup'],
      ['green-beans', '1 can green beans, drained'], ['regular-milk', '½ cup milk'],
      ['cranberry-stuffing', '1½ cups cranberry stuffing'], ['garlic-pepper', '½ tsp garlic pepper']
    ],
    steps: [
      'Heat oven to 375°F (190°C). Place chicken pieces and drained green beans in a baking dish.',
      'Stir mushroom soup, milk, and garlic pepper together; pour over the chicken and beans.',
      'Cover with stuffing. Bake uncovered for 35–40 minutes, until bubbling and the chicken reaches 165°F (74°C).',
      'Rest for 5 minutes before serving.'
    ],
    substitutions: 'Use cornbread stuffing or canned chicken. If using canned chicken, bake for 25 minutes, until hot throughout.',
    tip: 'Cut fresh chicken into evenly sized pieces so it cooks at the same rate.'
  },
  {
    id: 'sweet-potato-beans', name: 'Sweet Potato & Pinto Bean Bowls', category: 'Lunch', art: '🍠🫘🌽', color: 'yellow', time: 20, servings: 2,
    description: 'A filling, low-cost bowl with a creamy tahini finish.',
    ingredients: [
      ['canned-sweet-potatoes', '1 can sweet potatoes, drained'], ['pinto-beans', '1 can pinto beans, drained'],
      ['corn', '½ can corn, drained'], ['tahini', '2 tbsp tahini'], ['jalapenos', 'Sliced jalapeños, to taste'],
      ['cilantro', '2 tbsp chopped cilantro']
    ],
    steps: [
      'Warm sweet potatoes, pinto beans, and corn together in a covered pan with 2 tbsp water for 6–8 minutes.',
      'Stir tahini with 2–3 tbsp water until creamy and spoonable.',
      'Divide the warm mixture into bowls. Top with tahini, cilantro, and jalapeños to taste.'
    ],
    substitutions: 'Use brown rice or the rice-and-beans mix as a base if you want a larger meal.',
    tip: 'Keep extra portions refrigerated and use within 3–4 days.'
  },
  {
    id: 'spicy-tuna-spaghetti', name: 'Spicy Tuna Spaghetti', category: 'Dinner', art: '🍝🐟🌶️', color: 'pink', time: 20, servings: 2,
    description: 'A punchy pantry pasta with tuna, tomato, and jalapeño.',
    ingredients: [
      ['spaghetti', '8 oz spaghetti'], ['canned-tuna', '1 can tuna, drained'], ['tomato-paste', '2 tbsp tomato paste'],
      ['jalapenos', 'Sliced jalapeños, to taste'], ['garlic-powder', '½ tsp garlic powder'], ['parmesan', '2 tbsp Parmesan']
    ],
    steps: [
      'Cook spaghetti in a pot of water until tender. Reserve ½ cup pasta water, then drain.',
      'Stir tomato paste, garlic powder, and ⅓ cup pasta water together in the warm pot until smooth.',
      'Fold in tuna and spaghetti. Add pasta water a splash at a time until the sauce coats the noodles.',
      'Top with Parmesan and sliced jalapeños to taste.'
    ],
    substitutions: 'Use rigatoni or spiral pasta. For less heat, leave out the jalapeños.',
    tip: 'Tomato paste is concentrated; pasta water turns it into a quick, glossy sauce.'
  },
  {
    id: 'spinach-mac', name: 'Creamy Spinach Mac & Cheese', category: 'Lunch', art: '🧀🥬🍝', color: 'sage', time: 20, servings: 2,
    description: 'An easy way to make boxed mac a little more substantial.',
    ingredients: [
      ['mac-and-cheese', '1 box mac and cheese'], ['chopped-spinach', '½ cup chopped spinach, drained'],
      ['regular-milk', 'Milk amount called for on the box'],       ['canned-chicken', '½ can canned chicken, optional', true]
    ],
    steps: [
      'Prepare the mac and cheese following its package directions, using the listed milk from your pantry.',
      'Stir in drained spinach during the last minute of cooking to warm it through.',
      'Fold in canned chicken, if using, and heat until steaming.'
    ],
    substitutions: 'Skip the chicken for a meat-free bowl, or use canned tuna instead.',
    tip: 'The box provides its own pasta and cheese ingredients; no other unlisted items are needed.'
  }
];

const categories = ['All', 'Dinner', 'Lunch'];
const mealTypes = ['Breakfast', 'Lunch', 'Dinner'];
const categoryOrder = ['Fresh produce', 'Sauces and extras', 'Canned goods', 'Pantry', 'Proteins', 'Seasonings', 'Other'];
let state = loadState();
let activeView = 'today';
let activeCategory = 'All';
let activeRecipeId = null;
let toastTimer;

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    return {
      inventory: Array.isArray(saved.inventory) ? saved.inventory : initialItems.map(item => ({ ...item })),
      mealPlan: saved.mealPlan && typeof saved.mealPlan === 'object' ? saved.mealPlan : {},
      theme: saved.theme === 'dark' ? 'dark' : 'light',
      cooking: saved.cooking && typeof saved.cooking === 'object' ? saved.cooking : {}
    };
  } catch (error) {
    console.error('Could not read saved kitchen data:', error);
    return { inventory: initialItems.map(item => ({ ...item })), mealPlan: {}, theme: 'light', cooking: {} };
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.error('Could not save kitchen data:', error);
    showToast('Could not save changes on this device.');
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
}

function inventoryItem(id) {
  return state.inventory.find(item => item.id === id);
}

function hasIngredient(id) {
  const item = inventoryItem(id);
  return Boolean(item && !(item.id === 'brussels-sprouts' && item.freshness === 'check'));
}

function recipeAvailability(recipe) {
  const ids = [...new Set(recipe.ingredients.filter(([, , optional]) => !optional).map(([id]) => id))];
  return { available: ids.filter(hasIngredient).length, total: ids.length, missing: ids.filter(id => !hasIngredient(id)) };
}

function expiryInfo(item) {
  if (!item.expiration) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const expiry = new Date(`${item.expiration}T00:00:00`);
  const days = Math.round((expiry - today) / 86400000);
  if (days < 0) return { days, label: 'Date passed — check before using' };
  if (days === 0) return { days, label: 'Use today' };
  if (days <= 3) return { days, label: `Use in ${days} day${days === 1 ? '' : 's'}` };
  return { days, label: `Use by ${formatDate(item.expiration)}` };
}

function formatDate(dateString) {
  return new Date(`${dateString}T12:00:00`).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

function todayKey(offset = 0) {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function showToast(message) {
  const toast = document.querySelector('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}

function showView(view) {
  activeView = view;
  document.querySelectorAll('.view').forEach(section => {
    section.classList.toggle('active', section.id === `${view}-view`);
  });
  document.querySelectorAll('.nav-item').forEach(button => {
    const selected = button.dataset.view === view;
    button.classList.toggle('active', selected);
    if (selected) button.setAttribute('aria-current', 'page');
    else button.removeAttribute('aria-current');
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (view === 'recipes') renderRecipes();
  if (view === 'pantry') renderPantry();
  if (view === 'plan') renderMealPlan();
}

function recipeCard(recipe) {
  const availability = recipeAvailability(recipe);
  const label = availability.missing.length ? `${availability.missing.length} to add` : 'Ready to make';
  return `<article class="recipe-card" role="button" tabindex="0" data-recipe="${recipe.id}" aria-label="Open ${escapeHtml(recipe.name)}">
    <div class="recipe-art art-${recipe.color}"><span>${recipe.art}</span></div>
    <div class="recipe-card-body">
      <span class="recipe-tag">${recipe.category}</span>
      <h3>${escapeHtml(recipe.name)}</h3>
      <div class="card-meta"><span>${recipe.time} min · ${recipe.servings} servings</span><span class="availability ${availability.missing.length ? 'missing' : ''}">${label}</span></div>
    </div>
  </article>`;
}

function renderToday() {
  document.querySelector('#today-date').textContent = new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' }).toUpperCase();
  const urgent = state.inventory
    .map(item => ({ item, expiry: expiryInfo(item) }))
    .filter(({ item, expiry }) => item.freshness === 'check' || (expiry && expiry.days <= 3))
    .sort((a, b) => {
      if (a.item.freshness === 'check') return -1;
      if (b.item.freshness === 'check') return 1;
      return a.expiry.days - b.expiry.days;
    }).slice(0, 4);
  const urgentRoot = document.querySelector('#urgent-inventory');
  if (!urgent.length) {
    urgentRoot.innerHTML = `<div class="urgent-card"><span class="item-emoji">🌱</span><strong>All clear</strong><small>No dated items need attention soon.</small></div>`;
  } else {
    urgentRoot.innerHTML = urgent.map(({ item, expiry }) => {
      const needsCheck = item.freshness === 'check';
      return `<article class="urgent-card ${needsCheck ? 'alert' : ''}"><span class="item-emoji">${item.emoji || '🥬'}</span><strong>${escapeHtml(item.name)}</strong><small>${needsCheck ? 'Freshness check needed' : escapeHtml(expiry.label)}</small></article>`;
    }).join('');
  }
  document.querySelector('#featured-recipes').innerHTML = recipes.slice(0, 3).map(recipeCard).join('');
  document.querySelector('#pantry-badge').hidden = !state.inventory.some(item => item.freshness === 'check');
}

function renderFilters() {
  document.querySelector('#recipe-filters').innerHTML = categories.map(category =>
    `<button class="filter-pill ${activeCategory === category ? 'active' : ''}" data-category="${category}">${category}</button>`
  ).join('');
}

function renderRecipes() {
  renderFilters();
  const query = document.querySelector('#recipe-search').value.trim().toLowerCase();
  const availableOnly = document.querySelector('#available-only').checked;
  const filtered = recipes.filter(recipe => {
    const availability = recipeAvailability(recipe);
    const text = `${recipe.name} ${recipe.category} ${recipe.description} ${recipe.ingredients.map(([, ingredient]) => ingredient).join(' ')}`.toLowerCase();
    return (!query || text.includes(query)) &&
      (activeCategory === 'All' || recipe.category === activeCategory) &&
      (!availableOnly || availability.missing.length === 0);
  });
  document.querySelector('#recipe-list').innerHTML = filtered.map(recipeCard).join('');
  document.querySelector('#recipe-result-count').textContent = `${filtered.length} ${filtered.length === 1 ? 'recipe' : 'recipes'}`;
  document.querySelector('#empty-recipes').hidden = filtered.length !== 0;
  document.querySelector('#recipe-list').hidden = filtered.length === 0;
}

function renderPantry() {
  const alertItem = inventoryItem('brussels-sprouts');
  const alertRoot = document.querySelector('#freshness-alert');
  if (alertItem && alertItem.freshness === 'check') {
    alertRoot.hidden = false;
    alertRoot.innerHTML = `<div><strong>Check your Brussels sprouts before using</strong>If they are slimy, mushy, or smell off, discard them. Do not taste-test questionable produce.</div><button class="button" id="mark-brussels-fresh" type="button">I checked — looks fresh</button>`;
  } else {
    alertRoot.hidden = true;
    alertRoot.innerHTML = '';
  }
  const nearExpiry = state.inventory.filter(item => expiryInfo(item)?.days <= 3).length;
  document.querySelector('#pantry-summary').textContent = `${state.inventory.length} items · ${nearExpiry} ${nearExpiry === 1 ? 'date' : 'dates'} coming up soon · Amounts not provided are left blank`;
  const groups = categoryOrder.map(category => {
    const items = state.inventory.filter(item => item.category === category).sort((a, b) => a.name.localeCompare(b.name));
    if (!items.length) return '';
    return `<section class="pantry-group"><h2>${escapeHtml(category)}</h2>${items.map(item => {
      const expiry = expiryInfo(item);
      const subline = item.freshness === 'check' ? 'Check freshness — excluded from suggestions' : expiry ? expiry.label : '';
      return `<div class="pantry-item" data-item="${escapeHtml(item.id)}">
        <div class="pantry-name">${item.emoji || '•'} ${escapeHtml(item.name)}${subline ? `<small>${escapeHtml(subline)}</small>` : ''}</div>
        <input aria-label="Amount of ${escapeHtml(item.name)}" data-field="quantity" maxlength="30" value="${escapeHtml(item.quantity || '')}" placeholder="Amount">
        <input aria-label="Use by date for ${escapeHtml(item.name)}" data-field="expiration" type="date" value="${escapeHtml(item.expiration || '')}">
        <button class="remove-item" data-remove="${escapeHtml(item.id)}" aria-label="Remove ${escapeHtml(item.name)}" title="Remove item">×</button>
      </div>`;
    }).join('')}</section>`;
  }).join('');
  document.querySelector('#pantry-list').innerHTML = groups || `<div class="empty-state"><span>◫</span><h2>Your pantry is empty</h2><p>Add ingredients to see recipes you can make.</p></div>`;
  document.querySelector('#pantry-badge').hidden = !state.inventory.some(item => item.freshness === 'check');
}

function renderMealPlan() {
  const root = document.querySelector('#meal-plan');
  const sortedRecipes = recipes.map(recipe => ({
    recipe,
    availability: recipeAvailability(recipe)
  })).sort((a, b) =>
    a.availability.missing.length - b.availability.missing.length ||
    b.availability.available - a.availability.available ||
    a.recipe.name.localeCompare(b.recipe.name)
  );
  const readyRecipes = sortedRecipes.filter(({ availability }) => availability.missing.length === 0);
  const otherRecipes = sortedRecipes.filter(({ availability }) => availability.missing.length > 0);
  root.innerHTML = Array.from({ length: 7 }, (_, offset) => {
    const key = todayKey(offset);
    const date = new Date(`${key}T12:00:00`);
    const title = offset === 0 ? 'Today' : offset === 1 ? 'Tomorrow' : date.toLocaleDateString(undefined, { weekday: 'long' });
    const detail = date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
    return `<section class="day-card"><div class="day-heading">${title}<span>${detail}</span></div>${mealTypes.map(meal => {
      const mealKey = `${key}|${meal}`;
      const value = state.mealPlan[mealKey] || '';
      const note = typeof value === 'object' ? value.note || '' : '';
      const selection = typeof value === 'object' ? value.recipe || 'note' : value;
      const optionFor = ({ recipe, availability }) =>
        `<option value="recipe:${recipe.id}" ${selection === `recipe:${recipe.id}` ? 'selected' : ''}>${escapeHtml(recipe.name)} · ${availability.missing.length ? `${availability.available}/${availability.total} on hand` : 'all ingredients on hand'}</option>`;
      const options = `${readyRecipes.length ? `<optgroup label="Ready from your pantry">${readyRecipes.map(optionFor).join('')}</optgroup>` : ''}${otherRecipes.length ? `<optgroup label="Closest pantry matches">${otherRecipes.map(optionFor).join('')}</optgroup>` : ''}`;
      return `<div class="meal-slot"><label for="meal-${key}-${meal}">${meal}</label><select id="meal-${key}-${meal}" data-meal-key="${mealKey}"><option value="">Not planned</option><option value="leftovers" ${selection === 'leftovers' ? 'selected' : ''}>Leftovers / something ready</option><option value="note" ${selection === 'note' ? 'selected' : ''}>Add a note…</option>${options}</select><button class="clear-meal" data-clear-meal="${mealKey}" aria-label="Clear ${meal} plan">×</button></div>${selection === 'note' ? `<div class="meal-note"><input class="plan-note" data-note-key="${mealKey}" value="${escapeHtml(note)}" maxlength="80" placeholder="What are you thinking?" aria-label="${meal} note"></div>` : ''}`;
    }).join('')}</section>`;
  }).join('');
}

function openRecipe(id) {
  const recipe = recipes.find(item => item.id === id);
  if (!recipe) return;
  activeRecipeId = id;
  const checks = state.cooking[id] || { ingredients: [], steps: [] };
  const availability = recipeAvailability(recipe);
  const missingNames = availability.missing.map(itemId => inventoryItem(itemId)?.name || initialItems.find(item => item.id === itemId)?.name || itemId);
  const root = document.querySelector('#recipe-dialog-content');
  root.innerHTML = `<div class="dialog-hero"><span class="recipe-tag">${recipe.category}</span><p class="eyebrow">${recipe.time} MINUTES · ${recipe.servings} SERVINGS</p><h2>${escapeHtml(recipe.name)}</h2><p>${escapeHtml(recipe.description)}</p><div class="dialog-meta"><span>${recipe.time} min</span><span>${recipe.servings} servings</span><span class="availability ${missingNames.length ? 'missing' : ''}">${missingNames.length ? `Missing: ${escapeHtml(missingNames.join(', '))}` : 'Everything in your pantry'}</span></div></div>
    <div class="dialog-recipe-body"><h3>Ingredients</h3><div class="check-list">${recipe.ingredients.map(([id, ingredient], index) => {
        const optional = Boolean(recipe.ingredients[index][2]);
        const inStock = hasIngredient(id);
        return `<label class="check-row"><input type="checkbox" data-check-type="ingredients" data-check-index="${index}" ${checks.ingredients.includes(index) ? 'checked' : ''}><span>${escapeHtml(ingredient)}${!inStock && !optional ? ' <em>(not in pantry)</em>' : ''}</span></label>`;
    }).join('')}</div><h3>Let's cook</h3><div class="check-list">${recipe.steps.map((step, index) =>
      `<label class="check-row step-row"><span class="step-number">${index + 1}</span><input type="checkbox" data-check-type="steps" data-check-index="${index}" ${checks.steps.includes(index) ? 'checked' : ''}><span>${escapeHtml(step)}</span></label>`
    ).join('')}</div><div class="cook-tip"><strong>Substitution:</strong> ${escapeHtml(recipe.substitutions)}<br><br><strong>Kitchen note:</strong> ${escapeHtml(recipe.tip)}</div><button class="text-button" id="reset-checklist" type="button">Reset cooking checklist</button></div>`;
  document.querySelector('#recipe-dialog').showModal();
}

function handlePantryChange(event) {
  const input = event.target.closest('[data-field]');
  if (!input) return;
  const row = input.closest('[data-item]');
  const item = inventoryItem(row.dataset.item);
  if (!item) return;
  item[input.dataset.field] = input.value;
  saveState();
  if (input.dataset.field === 'expiration') renderPantry();
}

function handlePlanChange(event) {
  const select = event.target.closest('[data-meal-key]');
  if (!select) return;
  const val = select.value;
  state.mealPlan[select.dataset.mealKey] = val;
  saveState();
  renderMealPlan();
  if (val === 'note') {
    const note = document.querySelector(`[data-note-key="${select.dataset.mealKey}"]`);
    note?.focus();
  }
}

document.addEventListener('click', event => {
  const viewButton = event.target.closest('[data-view]');
  if (viewButton) {
    event.preventDefault();
    showView(viewButton.dataset.view);
  }
  const card = event.target.closest('[data-recipe]');
  if (card) openRecipe(card.dataset.recipe);
  const filter = event.target.closest('[data-category]');
  if (filter) {
    activeCategory = filter.dataset.category;
    renderRecipes();
  }
  const remove = event.target.closest('[data-remove]');
  if (remove) {
    const item = inventoryItem(remove.dataset.remove);
    if (item && window.confirm(`Remove ${item.name} from your pantry?`)) {
      state.inventory = state.inventory.filter(entry => entry.id !== item.id);
      saveState(); renderPantry(); renderToday(); renderRecipes();
    }
  }
  if (event.target.closest('#show-add-form')) {
    const form = document.querySelector('#add-item-form');
    form.hidden = false; document.querySelector('#new-item-name').focus();
  }
  if (event.target.closest('#cancel-add-form')) document.querySelector('#add-item-form').hidden = true;
  if (event.target.closest('#mark-brussels-fresh')) {
    const item = inventoryItem('brussels-sprouts');
    if (item) item.freshness = 'ok';
    saveState(); renderPantry(); renderToday(); renderRecipes();
    showToast('Brussels sprouts marked as checked.');
  }
  if (event.target.closest('#close-recipe-dialog')) document.querySelector('#recipe-dialog').close();
  if (event.target.closest('#reset-checklist') && activeRecipeId) {
    state.cooking[activeRecipeId] = { ingredients: [], steps: [] };
    saveState(); openRecipe(activeRecipeId);
  }
  const clearMeal = event.target.closest('[data-clear-meal]');
  if (clearMeal) {
    delete state.mealPlan[clearMeal.dataset.clearMeal];
    saveState(); renderMealPlan();
  }
  if (event.target.closest('#theme-toggle')) {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    document.body.classList.toggle('dark', state.theme === 'dark');
    saveState();
  }
});

document.addEventListener('keydown', event => {
  const card = event.target.closest('[data-recipe]');
  if (card && (event.key === 'Enter' || event.key === ' ')) {
    event.preventDefault(); openRecipe(card.dataset.recipe);
  }
  if (event.key === '/' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
    event.preventDefault(); showView('recipes'); document.querySelector('#recipe-search').focus();
  }
});

document.querySelector('#recipe-search').addEventListener('input', renderRecipes);
document.querySelector('#available-only').addEventListener('change', renderRecipes);
document.querySelector('#pantry-list').addEventListener('change', handlePantryChange);
document.querySelector('#pantry-list').addEventListener('click', event => {
  const removeButton = event.target.closest('[data-remove]');
  if (removeButton) {
    const item = inventoryItem(removeButton.dataset.remove);
    if (item && window.confirm(`Remove ${item.name} from your pantry?`)) {
      state.inventory = state.inventory.filter(entry => entry.id !== item.id);
      saveState(); renderPantry(); renderToday(); renderRecipes();
    }
  }
});
document.querySelector('#add-item-form').addEventListener('submit', event => {
  event.preventDefault();
  const nameInput = document.querySelector('#new-item-name');
  const name = nameInput.value.trim();
  if (!name) return;
  const id = `custom-${Date.now()}`;
  state.inventory.push({
    id, name, category: document.querySelector('#new-item-category').value,
    emoji: '🥬', quantity: document.querySelector('#new-item-quantity').value.trim(),
    expiration: document.querySelector('#new-item-expiration').value, freshness: 'ok'
  });
  saveState();
  event.target.reset(); event.target.hidden = true;
  renderPantry(); renderToday(); renderRecipes();
  showToast(`${name} added to your pantry.`);
});
document.querySelector('#recipe-dialog-content').addEventListener('change', event => {
  const checkbox = event.target.closest('[data-check-type]');
  if (!checkbox || !activeRecipeId) return;
  const type = checkbox.dataset.checkType;
  const index = Number(checkbox.dataset.checkIndex);
  const checks = state.cooking[activeRecipeId] || { ingredients: [], steps: [] };
  checks[type] = checkbox.checked
    ? [...new Set([...checks[type], index])]
    : checks[type].filter(value => value !== index);
  state.cooking[activeRecipeId] = checks;
  saveState();
});
document.querySelector('#meal-plan').addEventListener('change', handlePlanChange);
document.querySelector('#meal-plan').addEventListener('input', event => {
  const input = event.target.closest('[data-note-key]');
  if (!input) return;
  const key = input.dataset.noteKey;
  const existing = state.mealPlan[key];
  state.mealPlan[key] = { recipe: 'note', note: input.value };
  saveState();
});
document.querySelector('#recipe-dialog').addEventListener('click', event => {
  if (event.target === event.currentTarget) event.currentTarget.close();
});

document.body.classList.toggle('dark', state.theme === 'dark');
renderToday();
renderRecipes();
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(error => {
    console.error('Service worker registration failed:', error);
  }));
}
