const main = document.querySelector('#main');
const navigation = document.querySelector('#nav');
const menu = document.querySelector('.menu');
const sourcingEmail = 'akshat@tradesmenglobal.com';
const salesEmail = 'sales@tradesmenglobal.com';
const officePhone = '+91 99268 66177';
const profileLink = '/assets/tradesmen-company-profile.pdf';
const production = document.documentElement.hasAttribute('data-production');
const mapsLink = 'https://www.google.com/maps/search/?api=1&query=Tradesmen%2C+Gajanan+Bhawan%2C+EC-63%2C+Indore';
const imageAssets = {};
const heroVideo = '/assets/homepage-video.mp4';
const previewRoot = document.getElementById('tradesmen-preview');
let previewPath = '/';
const productsRoute = pageHref('/products');

function pageHref(route) {
  if (!production) return '#' + route;
  const [path, query] = route.split('?');
  return (path.endsWith('/') ? path : path + '/') + (query ? '?' + query : '');
}

function asset(name) {
  return imageAssets[name] || '/assets/' + name + '.webp';
}

const cottonseedOffer = [
  'Share your latest certificate of analysis with moisture, crude protein, crude fibre, oil or fat, ash and any available contaminant results.',
  'Confirm origin, packing, available quantity, minimum order, lead time and price per metric tonne. For international offers, include the loading port and FOB terms.'
];
const cottonseedTrial = 'We’ll review the analysis and availability with you before agreeing on a trial quantity, inspection terms or a destination port.';
const sourcing = {
  'cottonseed-hulls': {
    name: 'Cottonseed hulls', category: 'Cotton', image: 'hulls', alt: 'Cottonseed products',
    summary: 'We’re seeking offers for cottonseed hulls for shipment to India.',
    requirements: ['Tell us how the hulls are processed and packed.', ...cottonseedOffer],
    trial: cottonseedTrial
  },
  'cottonseed-oil-cake': {
    name: 'Cottonseed oil cake', category: 'Animal feed',
    summary: 'We’re seeking offers for cottonseed oil cake for shipment to India.',
    requirements: ['Specify whether the material is expeller-pressed or solvent-extracted.', ...cottonseedOffer],
    trial: cottonseedTrial
  },
  'copper-scrap': {
    name: 'Copper scrap', category: 'Metals',
    image: 'copper', alt: 'Illustrative close-up of bare copper wire',
    summary: 'We’re seeking bare bright copper wire, stripped copper cable conductors and clean copper pipe or tube scrap for India.',
    requirements: [
      'Offer bare bright copper wire (Millberry), stripped copper cable conductors or clean copper pipe or tube scrap. State the grade for each lot.',
      'Minimum 99% copper by weight as shipped. Material should be free of insulation, solder and mixed-metal attachments.',
      'Share recent lot photos, a lot-specific purity report, net weight, minimum order, price per metric tonne, lead time and offer validity. For international offers, include the loading port and FOB terms.'
    ],
    trial: 'We plan to start with a trial shipment subject to material and offer review. Confirm whether you can allow independent inspection before shipping.',
    illustration: 'Illustrative photo'
  }
};

const categories = ['All', 'Rice', 'Coffee', 'Seeds', 'Spices', 'Pulses', 'Grains & sugar', 'Fruit', 'Vegetables', 'Animal feed', 'Cotton', 'Dairy', 'Specialty produce', 'Agricultural Residues', 'Metals', 'Rubber Scrap'];
const products = new Map();
function productSlug(name) {
  return name.toLowerCase().replace(/%/g, ' percent ').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}
for (const entry of catalogue) {
  const slug = productSlug(entry.name);
  products.set(slug, { ...entry, slug, forSale: entry.forSale ?? true, source: sourcing[slug] });
}
for (const [slug, source] of Object.entries(sourcing)) {
  if (!products.has(slug)) products.set(slug, { slug, name: source.name, category: source.category, fields: [], forSale: false, source });
}
const illustrativePhotos = {
  coffee: 'Whole roasted coffee beans',
  'sesame-seeds': 'Ivory sesame seeds',
  'cottonseed-oil-cake': 'Pieces of pressed cottonseed oil cake',
  'urad-daal': 'Split, dehusked urad daal',
  'cottonseed-hulls': 'Loose cottonseed hulls with attached fibres',
  'corn-ddgs': 'Coarse golden-brown corn distillers grains',
  'tyre-scrap': 'Cut sections of worn rubber tyres',
  'rice-husk': 'Dry golden rice husks in a metal scoop',
  'wheat-husk': 'Dry wheat husks and chaff in a metal scoop',
  'maize-cobs': 'Dry shelled maize cobs'
};
for (const [slug, alt] of Object.entries(illustrativePhotos)) {
  Object.assign(products.get(slug), {image: 'products/' + slug, alt, illustration: 'Illustrative product image'});
}

function productRoute(slug) {
  return pageHref('/products/' + slug);
}

function enquiryRoute(product, type) {
  return pageHref('/contact?type=' + type + '&product=' + encodeURIComponent(product.name));
}

function buyAction(product, variant) {
  return button(product.forSale ? 'Request a quote' : 'Check availability', enquiryRoute(product, 'export'), variant);
}

function supplyAction(product, variant) {
  return button(product.source ? 'Submit a supply offer' : 'Ask if we’re buying', enquiryRoute(product, 'supply'), variant);
}

function arrow() {
  return '<span aria-hidden="true">↗︎</span>';
}

function button(label, href, variant = '') {
  return `<a class="button ${variant}" href="${href}">${label} ${arrow()}</a>`;
}

function textLink(label, href) {
  return `<a class="text-link" href="${href}">${label} ${arrow()}</a>`;
}

function pageHead(section, title, description, back = '', actions = '', photo = '') {
  return `<section class="page-head"><div class="wrap${photo ? ' product-head' : ''}">
    <div>${back ? `<a class="crumb" href="${back}">← Products</a>` : ''}
      <p class="eyebrow">${section}</p><h1>${title}</h1><p>${description}</p>
      ${actions ? `<div class="actions page-actions">${actions}</div>` : ''}</div>
    ${photo}
  </div></section>`;
}

function sourcingCards() {
  const cottonseed = sourcing['cottonseed-hulls'];
  const copper = sourcing['copper-scrap'];
  return `<div class="grid-2">
    <article class="story"><img class="story-photo" src="${asset(cottonseed.image)}" alt="${cottonseed.alt}" loading="lazy" width="960" height="350">
      <div class="story-body"><h3>Cottonseed products</h3><p>We’re seeking cottonseed hulls and cottonseed oil cake for shipment to India.</p>
        <div class="actions">${textLink('Cottonseed hulls', productRoute('cottonseed-hulls'))}${textLink('Cottonseed oil cake', productRoute('cottonseed-oil-cake'))}</div></div></article>
    <article class="story"><img class="story-photo" src="${asset(copper.image)}" alt="${copper.alt}" loading="lazy" width="960" height="350">
      <div class="story-body"><h3>${copper.name}</h3><p>${copper.summary}</p>
        ${textLink('View copper buying requirements', productRoute('copper-scrap'))}</div></article>
  </div>`;
}

function featuredProducts() {
  const featured = ['1121-steam-basmati-rice', 'coffee', 'sesame-seeds', 'black-pepper',
    'cottonseed-hulls', 'copper-scrap'];
  return `<section class="section featured-products" aria-labelledby="featured-title"><div class="wrap">
    <div class="heading-row">
      <h2 id="featured-title">Featured products</h2>
      <div class="featured-tools">
        ${textLink('View all products', productsRoute)}
        <div class="featured-controls" role="group" aria-label="Featured product controls">
          <button type="button" data-rotation aria-controls="featured-track" aria-label="Pause rotation"></button>
          <button type="button" data-step="-1" aria-label="Previous product" aria-controls="featured-track">←</button>
          <button type="button" data-step="1" aria-label="Next product" aria-controls="featured-track">→</button>
        </div>
      </div>
    </div>
    <ul class="featured-track" id="featured-track">
      ${featured.map(slug => {
        const product = products.get(slug);
        return `<li class="featured-card"><a href="${productRoute(slug)}">
          <div class="featured-photo"><img src="${asset(product.image || product.source?.image)}" alt="" loading="lazy" decoding="async" width="480" height="360"></div>
          <span>${product.name} ${arrow()}</span>
        </a></li>`;
      }).join('')}
    </ul>
  </div></section>`;
}

function findProducts(term, category = 'All') {
  const words = term.toLowerCase().trim().split(/\s+/);
  return [...products.values()].filter(product => {
    const searchable = [product.name, product.category, product.searchTerms].join(' ').toLowerCase();
    return (category === 'All' || product.category === category) && words.every(word => searchable.includes(word));
  }).sort((a, b) => categories.indexOf(a.category) - categories.indexOf(b.category)
    || a.name.localeCompare(b.name, 'en', { numeric: true }));
}

function productFinder() {
  const shortcuts = ['Rice', 'Coffee', 'Spices', 'Metals'];
  return `<section class="wrap finder" aria-label="Find a product">
    <div class="finder-row">
      <div class="finder-field">
        <span class="magnifier" aria-hidden="true"></span>
        <input id="find-product" type="search" autocomplete="off" aria-label="Search products" placeholder="Search all ${products.size} products" aria-controls="finder-results">
        <a class="finder-go" href="${productsRoute}" aria-label="View search results">→</a>
      </div>
      <div class="shortcuts">${shortcuts.map(group => `<a href="${productsRoute}?group=${encodeURIComponent(group)}">${group}</a>`).join('')}</div>
    </div>
    <div class="finder-results" id="finder-results" hidden>
      <p role="status"></p>
      <div class="matches"></div>
      <a class="text-link" href="${productsRoute}">See all results ${arrow()}</a>
    </div>
  </section>`;
}

function setUpFinder() {
  const input = main.querySelector('#find-product');
  const results = main.querySelector('#finder-results');
  const destination = main.querySelector('.finder-go');
  const allResults = results.querySelector('.text-link');
  function update() {
    const term = input.value.trim();
    destination.href = term ? productsRoute + '?q=' + encodeURIComponent(term) : productsRoute;
    results.hidden = !term;
    if (!term) return;
    const matches = findProducts(term);
    results.querySelector('p').textContent = matches.length
      ? `${matches.length} ${matches.length === 1 ? 'product' : 'products'} found`
      : 'No matching products. Try a different name or ask our trade desk.';
    results.querySelector('.matches').innerHTML = matches.slice(0, 4).map(product =>
      `<a href="${productRoute(product.slug)}">${catalogueThumbnail(product)}<span>${product.name}</span>${arrow()}</a>`
    ).join('');
    allResults.href = matches.length ? destination.getAttribute('href') : pageHref('/contact');
    allResults.innerHTML = (matches.length ? 'See all results ' : 'Ask the trade desk ') + arrow();
  }
  input.addEventListener('input', update);
  input.addEventListener('keydown', event => {
    if (event.key === 'Enter') {
      event.preventDefault();
      destination.click();
    }
    if (event.key === 'Escape') {
      input.value = '';
      update();
    }
  });
}

function tradeQuestions() {
  const questions = [
    ['What should I include in a quote request?', 'Tell us the product, grade, quantity and packing you need. For delivery in India, include the city. For international shipments, include the country and destination port.', 'Request a quote', pageHref('/contact?type=export')],
    ['How do I offer a product to Tradesmen?', 'Share the origin, specifications, available quantity, price and dispatch location. Mention any test reports you can provide.', 'Send a supply offer', pageHref('/contact?type=supply')],
    ['Can I ask about a product outside the catalogue?', 'Yes. Enter the product name in your enquiry and describe the grade and quantity. Our trade desk will check whether we can help.', 'Ask the trade desk', pageHref('/contact')],
    ['How can I verify company credentials?', 'Request the registration documents your team needs. Our credentials page also links to the issuing organisations.', 'View credentials', pageHref('/credentials')]
  ];
  return `<section class="section wrap questions" aria-labelledby="questions-title">
    <div class="copy"><p class="eyebrow">Trade enquiries</p><h2 id="questions-title">Before you enquire</h2></div>
    <div>${questions.map(([question, answer, label, href]) =>
      `<details><summary>${question}</summary><p>${answer}</p>${textLink(label, href)}</details>`
    ).join('')}</div>
  </section>`;
}

function home() {
  return `<section class="hero" aria-label="Tradesmen Global">
    <div class="wrap hero-inner">
      <div class="hero-copy">
        <p class="eyebrow">International commodity trading</p>
        <h1>We source for India.<br><span>We export from India.</span></h1>
        <p class="intro">Based in Indore, we source commodities for the Indian market and supply Indian agricultural products to buyers overseas.</p>
        <div class="actions">${button('Browse products', productsRoute)}${textLink('Contact the trade desk', pageHref('/contact'))}</div>
      </div>
      <figure class="hero-visual">
        <video class="hero-video" muted loop playsinline preload="none" aria-hidden="true" data-source="${heroVideo}"></video>
        <figcaption class="hero-media">
          <span class="photo-note">Illustrative port photograph</span>
          <button class="motion-control" type="button">Play video</button>
        </figcaption>
      </figure>
    </div>
  </section>
  ${productFinder()}
  ${featuredProducts()}
  <section class="section"><div class="wrap">
    <div class="heading-row"><div><p class="eyebrow">For suppliers</p><h2>What we’re looking to buy</h2></div>${textLink('Browse products', productsRoute)}</div>
    ${sourcingCards()}
  </div></section>
  <section class="section white"><div class="wrap split">
    <figure><img class="feature-photo" src="${asset('rice')}" alt="Indian Basmati rice" loading="lazy" width="900" height="600"></figure>
    <div class="copy"><p class="eyebrow">For buyers</p><h2>Indian agricultural exports</h2>
      <p>Explore Basmati and non-Basmati rice, sesame seeds, spices, pulses, feed ingredients and more. Share the grade, packing and destination you need for an FOB or CIF quotation.</p>
      <div class="actions">${button('Browse products', productsRoute, 'dark')}${textLink('Request a quote', pageHref('/contact?type=export'))}</div>
    </div>
  </div></section>
  <section class="section"><div class="wrap split">
    <div class="copy"><p class="eyebrow">Our office in Indore</p><h2>Meet the trade desk</h2>
      <p>Tradesmen was established in 2010 as part of the Ganeshwari group. Our Indore office is your point of contact for supplier offers, export enquiries and company documentation.</p>
      <div class="actions">${textLink('Our operations', pageHref('/operations'))}${textLink('Company credentials', pageHref('/credentials'))}</div>
    </div>
    <figure><img class="feature-photo" src="${asset('office')}" alt="Tradesmen head office building in Indore" loading="lazy" width="900" height="600"><figcaption class="caption">Tradesmen head office in Indore, Madhya Pradesh</figcaption></figure>
  </div></section>
  ${tradeQuestions()}
  ${contactBand()}`;
}

function setUpHero() {
  const video = main.querySelector('.hero-video');
  const button = main.querySelector('.motion-control');
  const note = main.querySelector('.photo-note');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  function showPicture() {
    video.classList.remove('is-visible');
    note.textContent = 'Illustrative port photograph';
  }
  async function play() {
    if (!video.getAttribute('src')) video.src = video.dataset.source;
    try {
      await video.play();
    } catch {
      showPicture();
    }
  }
  video.addEventListener('playing', () => {
    video.classList.add('is-visible');
    note.textContent = 'Trade and logistics footage';
    button.textContent = 'Pause video';
  });
  video.addEventListener('pause', () => {
    button.textContent = 'Play video';
  });
  video.addEventListener('error', () => {
    showPicture();
    button.hidden = true;
  });
  button.addEventListener('click', () => {
    if (video.paused) play();
    else video.pause();
  });
  if (!motion.matches) play();
}

function setUpFeaturedProducts() {
  const track = main.querySelector('.featured-track');
  const controls = main.querySelector('.featured-controls');
  const toggle = controls.querySelector('[data-rotation]');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const originals = [...track.children];
  // Keep enough copies on both ends to fill the widest row during a wrap.
  const buffer = 4;
  const copy = card => {
    const duplicate = card.cloneNode(true);
    duplicate.setAttribute('aria-hidden', 'true');
    duplicate.querySelector('a').tabIndex = -1;
    return duplicate;
  };
  track.prepend(...originals.slice(-buffer).map(copy));
  track.append(...originals.slice(0, buffer).map(copy));
  const cards = [...track.children];
  const positionOf = index => cards[index].getBoundingClientRect().left - cards[0].getBoundingClientRect().left;
  const currentIndex = () => Math.round(track.scrollLeft / positionOf(1));
  let tween;
  let scrollTimer;
  let rotating = !motion.matches;
  let inView = false;
  let mouseOverTrack = false;

  function normalize() {
    const index = currentIndex();
    if (index < buffer) track.scrollLeft = positionOf(index + originals.length);
    if (index >= buffer + originals.length) track.scrollLeft = positionOf(index - originals.length);
  }

  function stopTween() {
    tween?.kill();
    tween = undefined;
    track.classList.remove('is-animating');
  }

  function setRotation(enabled) {
    rotating = enabled;
    toggle.setAttribute('aria-label', enabled ? 'Pause rotation' : 'Play rotation');
    toggle.classList.toggle('playing', enabled);
    if (!enabled) stopTween();
  }

  function move(direction) {
    window.clearTimeout(scrollTimer);
    stopTween();
    normalize();
    const destination = positionOf(currentIndex() + direction);
    if (motion.matches || !window.gsap) {
      track.scrollLeft = destination;
      normalize();
      return;
    }
    track.classList.add('is-animating');
    const playhead = { offset: track.scrollLeft };
    tween = window.gsap.to(playhead, {
      offset: destination,
      duration: 0.65,
      ease: 'power2.inOut',
      onUpdate: () => { track.scrollLeft = playhead.offset; },
      onComplete: () => {
        // The matching original cards are at the same visual position.
        normalize();
        stopTween();
      }
    });
  }

  track.scrollLeft = positionOf(buffer);
  setRotation(rotating);
  toggle.addEventListener('click', () => setRotation(!rotating));
  controls.querySelectorAll('[data-step]').forEach(control => control.addEventListener('click', () => {
    setRotation(false);
    move(Number(control.dataset.step));
  }));
  track.addEventListener('pointerdown', () => setRotation(false));
  track.addEventListener('focusin', () => setRotation(false));
  track.addEventListener('wheel', event => {
    if (event.deltaX || event.shiftKey) setRotation(false);
  }, { passive: true });
  track.addEventListener('scroll', () => {
    if (tween) return;
    window.clearTimeout(scrollTimer);
    scrollTimer = window.setTimeout(normalize, 150);
  }, { passive: true });
  track.addEventListener('pointerenter', event => { mouseOverTrack = event.pointerType === 'mouse'; });
  track.addEventListener('pointerleave', () => { mouseOverTrack = false; });
  const onMotionChange = () => { if (motion.matches) setRotation(false); };
  motion.addEventListener('change', onMotionChange);
  const observer = new IntersectionObserver(([entry]) => { inView = entry.intersectionRatio >= 0.55; }, { threshold: 0.55 });
  observer.observe(track);
  const timer = window.setInterval(() => {
    if (rotating && inView && !mouseOverTrack && !document.hidden) move(1);
  }, 5500);

  return () => {
    window.clearInterval(timer);
    window.clearTimeout(scrollTimer);
    stopTween();
    observer.disconnect();
    motion.removeEventListener('change', onMotionChange);
  };
}

function setUpHome() {
  setUpHero();
  setUpFinder();
  return setUpFeaturedProducts();
}

function contactBand() {
  return `<section class="section compact dark-panel"><div class="wrap"><div><p class="eyebrow">Contact</p><h2>Talk to the Indore team</h2>
    <p>Share a supply offer, request an export quotation or ask for company documents.</p></div>${button('Contact the trade desk', pageHref('/contact'))}</div></section>`;
}

function quotePanel(product) {
  const description = product.forSale
    ? 'Share your target grade, quantity, packing and delivery location. For international shipments, include your destination port and preferred trade terms if known.'
    : 'Tell us the grade, quantity and delivery location you need. We’ll review your request and confirm whether we can help.';
  return `<section class="panel product-panel"><p class="eyebrow">For buyers</p><h2>Buy from Tradesmen</h2>
    <p>${description}</p>
    ${product.fields.length ? `<h3>Specifications to confirm</h3><ul class="spec-list">${product.fields.map(field => `<li>${field}</li>`).join('')}</ul>` : ''}
    <div class="actions">${textLink(salesEmail, 'mailto:' + salesEmail)}</div>
  </section>`;
}

function supplierPanel(product) {
  const source = product.source;
  return `<section class="panel product-panel"><p class="eyebrow">For suppliers</p><h2>Supply to Tradesmen</h2>
    ${source
      ? `<ul>${source.requirements.map(text => `<li>${text}</li>`).join('')}</ul><h3>Trial shipment</h3><p>${source.trial}</p>`
      : '<p>Share the grade, available quantity, dispatch location and price. Our trade desk will let you know if it matches a current requirement.</p>'}
    <p class="supplier-name"><strong>Akshat Sharma</strong> · Indore trade desk</p>
    <div class="actions">${textLink(sourcingEmail, 'mailto:' + sourcingEmail)}</div>
  </section>`;
}

function productPage(product, query) {
  const { source, name, category, forSale } = product;
  const context = query.get('trade');
  const enquiryFirst = source && (context === 'supply' || !forSale);
  const summary = productDescription(product);
  const image = product.image || source?.image;
  const caption = product.illustration || source?.illustration;
  const photo = image ? `<figure class="product-photo"><img src="${asset(image)}" alt="${product.alt || source?.alt || name}" width="480" height="360">
    ${caption ? `<figcaption class="caption">${caption}</figcaption>` : ''}</figure>` : '';
  const panels = enquiryFirst ? [supplierPanel(product), quotePanel(product)] : [quotePanel(product), supplierPanel(product)];
  const buyButton = buyAction(product, forSale ? 'dark' : 'outline');
  const supplyButton = supplyAction(product, source ? '' : 'outline');
  const actions = enquiryFirst ? supplyButton + buyButton : buyButton + supplyButton;
  const catalogueLink = catalogueRoute(query.get('q'), query.get('group'), query.get('view'));
  return pageHead(category, name, summary, catalogueLink, actions, photo) +
    `<section class="section compact"><div class="wrap">
      <div class="product-panels grid-2">${panels.join('')}</div>
    </div></section>`;
}

function catalogueRoute(term, group, view) {
  const filters = new URLSearchParams();
  if (term) filters.set('q', term);
  if (group && group !== 'All' && categories.includes(group)) filters.set('group', group);
  if (view === 'grid') filters.set('view', 'grid');
  return productsRoute + (filters.size ? '?' + filters : '');
}

function productDescription(product) {
  if (product.summary || product.source?.summary) return product.summary || product.source.summary;
  const details = (product.fields.length ? product.fields.slice(0, 2) : ['Grade', 'Packing'])
    .map(field => field.toLowerCase()).join(' and ');
  return `Enquire about ${product.name} for domestic or international trade. Share the ${details} you need, plus your quantity and destination.`;
}

function cataloguePage() {
  return pageHead('Commodity catalogue', 'Products', 'Browse the catalogue and enquire about buying or supplying any product in India or internationally.') +
    `<section class="section compact"><div class="wrap">
      <div class="catalogue-toolbar">
        <label class="search" for="search"><span>Search products</span><input id="search" type="search" placeholder="e.g. Basmati, cottonseed, copper"></label>
        <label class="category-select">Category<select id="category-filter">${categories.map(group =>
          `<option value="${group}">${group === 'All' ? 'All categories' : group}</option>`
        ).join('')}</select></label>
        <div class="view-choice" role="group" aria-label="Catalogue layout">
          <button type="button" data-view="list" aria-label="List view" aria-pressed="true"></button>
          <button type="button" data-view="grid" aria-label="Grid view" aria-pressed="false"></button>
        </div>
      </div>
      <div class="catalogue-summary">
        <p class="count" id="result-count" aria-live="polite"></p>
        <button type="button" id="reset-products" hidden>Clear filters</button>
      </div>
      <div class="results" id="results"></div>
    </div></section>${contactBand()}`;
}

function catalogueThumbnail(product) {
  const image = product.image || product.source?.image;
  if (image) {
    return `<img class="product-thumb" src="${asset(image)}" width="76" height="64" alt="" loading="lazy" decoding="async">`;
  }
  return '<span class="product-thumb missing-photo" aria-hidden="true">No photo</span>';
}

function setUpCatalogue(query) {
  const search = document.querySelector('#search');
  const category = main.querySelector('#category-filter');
  const layouts = main.querySelectorAll('[data-view]');
  const reset = main.querySelector('#reset-products');
  const results = document.querySelector('#results');
  const count = document.querySelector('#result-count');
  let layout = query.get('view') === 'grid' ? 'grid' : 'list';
  category.value = categories.find(item => item.toLowerCase() === query.get('group')?.toLowerCase()) || 'All';
  search.value = query.get('q') || '';

  function filter() {
    const matches = findProducts(search.value, category.value);
    const url = catalogueRoute(search.value.trim(), category.value, layout);
    const suffix = url.slice(productsRoute.length);
    reset.hidden = !search.value && category.value === 'All';
    results.classList.toggle('gallery', layout === 'grid');
    layouts.forEach(item => item.setAttribute('aria-pressed', String(item.dataset.view === layout)));
    count.textContent = `${matches.length} ${matches.length === 1 ? 'product' : 'products'}`;
    results.innerHTML = matches.map(product => `<article class="result">
      <a class="product-label" href="${productRoute(product.slug)}${suffix}">
        ${catalogueThumbnail(product)}
        <div><h2>${product.name}</h2><p class="category" aria-hidden="true">${product.category}</p></div>
      </a>
      <div class="actions">
        ${buyAction(product, product.forSale ? 'small dark' : 'small outline')}
        ${supplyAction(product, product.source ? 'small' : 'small outline')}
      </div>
    </article>`).join('') || '<p class="note">No products match. Try a different name or clear a filter.</p>';
  }

  function updateCatalogue() {
    const url = catalogueRoute(search.value.trim(), category.value, layout);
    if (!previewRoot) history.replaceState(null, '', url);
    filter();
  }
  search.addEventListener('input', updateCatalogue);
  category.addEventListener('change', updateCatalogue);
  reset.addEventListener('click', () => {
    search.value = '';
    category.value = 'All';
    updateCatalogue();
    search.focus();
  });
  layouts.forEach(item => item.addEventListener('click', () => {
    layout = item.dataset.view;
    updateCatalogue();
  }));
  filter();
}

function operations() {
  const photos = [
    ['office', 'Head office, Indore', 'The team handles supplier enquiries, quotations and trade coordination from our Indore office.'],
    ['desk', 'Trade desk', 'Discuss grades, documentation and shipment terms directly with the team.'],
    ['warehouse', 'Warehousing', 'Ask the trade desk about packing, storage and loading arrangements for your consignment.'],
    ['greenocean', 'GreenOcean hydroponics', 'The Ganeshwari group’s hydroponic growing operation.']
  ];
  return pageHead('Our Operations', 'How we handle trade', 'From the Indore trade desk to warehousing and container shipment coordination.') +
    `<section class="section compact"><div class="wrap grid-2">${photos.map(([image, title, description]) =>
      `<article class="story"><img class="story-photo" src="${asset(image)}" alt="${title}" width="900" height="360" loading="lazy"><div class="story-body"><h3>${title}</h3><p>${description}</p></div></article>`
    ).join('')}</div></section>${contactBand()}`;
}

function about() {
  return pageHead('About Tradesmen', 'A family trading business in Indore', 'Established in 2010, Tradesmen is part of the Ganeshwari group. We export Indian agricultural products and source commodities from overseas suppliers for India.') +
    `<section class="section compact"><div class="wrap split">
      <div class="copy"><p class="eyebrow">The Ganeshwari group</p><h2>From Indore to international trade</h2>
        <p>The group grew from a homeware shop into a family business with interests in construction, distribution, trade and hydroponics.</p>
      <div class="actions">${previewRoot ? button('View company profile', pageHref('/company-profile'), 'dark') : `<a class="button dark" href="${profileLink}" download="tradesmen-company-profile.pdf">Download company profile ↓</a>`}${textLink('View credentials', pageHref('/credentials'))}</div>
      </div>
      <ol class="timeline"><li><strong>1980</strong> Ganeshwari begins in Indore</li><li><strong>1992</strong> The group enters infrastructure</li><li><strong>2004</strong> The group expands into distribution</li><li><strong>2010</strong> Tradesmen is established</li><li><strong>2019</strong> GreenOcean hydroponics begins</li></ol>
    </div></section>
    <section class="section white"><div class="wrap split">
      <figure><img class="feature-photo" src="${asset('desk')}" alt="Tradesmen Global office and trade desk" width="900" height="600" loading="lazy"><figcaption class="caption">The Tradesmen office and trade desk</figcaption></figure>
      <div class="copy"><p class="eyebrow">Supplier contact</p><h2>Akshat Sharma</h2><p>Contact Akshat about buying requirements and supplier offers. For exports, contact the sales team.</p>
      <div class="actions">${textLink(sourcingEmail, 'mailto:' + sourcingEmail)}</div></div>
    </div></section>`;
}

function companyProfile() {
  return pageHead('Company profile', 'Tradesmen Global', 'International commodity trade from Indore, India. Established in 2010 as part of the Ganeshwari group.') +
    `<section class="section compact"><div class="wrap split">
      <figure><img class="feature-photo" src="${asset('office')}" alt="Tradesmen head office building in Indore" width="900" height="600"><figcaption class="caption">Tradesmen head office in Indore, Madhya Pradesh</figcaption></figure>
      <div class="copy"><h2>Imports and exports</h2><p>We source cottonseed products and selected copper scrap grades for the Indian market and supply Indian agricultural products to overseas buyers.</p>
      <div class="actions">${textLink('Browse products', productsRoute)}</div></div>
    </div></section>${contactBand()}`;
}

function credentials() {
  const issuers = [
    ['DGFT', 'Importer Exporter Code (IEC)', 'Request the firm name and IEC from our team, then use “View Any IEC” on the DGFT portal.', 'https://www.dgft.gov.in/CP/'],
    ['APEDA', 'Agricultural export registration', 'Ask for a copy of the applicable registration for your agricultural product.', 'https://apeda.gov.in/'],
    ['FIEO', 'Export organisation membership', 'Ask the team for current membership or registration documents for your records.', 'https://fieo.org/en/']
  ];
  return pageHead('Company credentials', 'Verify who you’re trading with', 'Ask the Indore trade desk for the full legal entity name and documents relevant to your enquiry.') +
    `<section class="section compact"><div class="wrap"><div class="grid-3">
      ${issuers.map(([issuer, title, description, href]) => `<article class="story"><div class="story-body"><p class="eyebrow">${issuer}</p><h3>${title}</h3><p>${description}</p>${textLink('Visit ' + issuer, href)}</div></article>`).join('')}
    </div>${production ? '' : '<p class="note">Private preview. Confirm the registered entity and supporting documents before publishing details here.</p>'}</div></section>
    <section class="section compact dark-panel"><div class="wrap"><div><p class="eyebrow">Trade desk</p><h2>Request company documents</h2><p>Tell us which documents your onboarding team needs.</p></div>${button('Prepare a document request', pageHref('/contact?type=documents'))}</div></section>`;
}

const enquiryTypes = {
  supply: 'I want to supply',
  export: 'I want to buy',
  documents: 'I need company documents',
  general: 'General enquiry'
};
const markets = {
  domestic: 'Domestic (within India)',
  international: 'International (cross-border)'
};

const jotformRoutes = {
  sales: '263493125897470',
  sourcing: '263493852453061'
};
// Both Jotform forms use these names in their published HTML.
const jotformFields = {
  type: 'q2_q2_dropdown0',
  name: 'q3_q3_textbox1',
  company: 'q4_q4_textbox2',
  email: 'q5_q5_email3',
  phone: 'q6_q6_textbox4',
  product: 'q7_q7_textbox5',
  market: 'q8_q8_dropdown6',
  country: 'q9_q9_textbox7',
  city: 'q10_q10_textbox8',
  message: 'q11_q11_textarea9'
};

function contact() {
  const demo = !production || location.protocol !== 'https:';
  return pageHead('Contact', 'Contact the trade desk', 'Tell us what you’re offering, what you’d like to buy, or which documents you need.') +
    `<section class="section compact"><div class="wrap contact-grid">
      <div><h2>Speak with our team</h2>
        <div class="contact-line"><strong>Supplier enquiries · Akshat Sharma</strong>${textLink(sourcingEmail, 'mailto:' + sourcingEmail)}</div>
        <div class="contact-line"><strong>Buyer enquiries</strong>${textLink(salesEmail, 'mailto:' + salesEmail)}</div>
        <div class="contact-line"><strong>Indore office</strong><a class="text-link" href="tel:+919926866177">${officePhone}</a><address>Gajanan Bhawan, EC-63, Sch. No. 94C<br>Opp. Bombay Hospital, Indore, Madhya Pradesh, India</address>${textLink('Get directions', mapsLink)}</div>
      </div>
      <div class="panel"><h2>Send an enquiry</h2>${demo ? '<p class="access-note">Private preview. Use sample details to see the confirmation and destination inbox.</p>' : '<p class="access-note">Jotform processes your enquiry and sends it to the trade desk.</p>'}
        <form id="enquiry">
          <div class="form-grid">
            <label class="form-wide">Enquiry type<select name="type">${Object.entries(enquiryTypes).map(([key, label]) => `<option value="${key}">${label}</option>`).join('')}</select></label>
            <label>Name<input name="name" required maxlength="100" autocomplete="name"></label>
            <label>Company<input name="company" required maxlength="100" autocomplete="organization"></label>
            <label>Work email<input name="email" type="email" required maxlength="160" autocomplete="email"></label>
            <label>Phone (optional)<input name="phone" type="tel" maxlength="40" autocomplete="tel" placeholder="+ country code"></label>
            <label class="form-wide">Product or topic<input name="product" maxlength="120"></label>
            <div class="form-grid form-wide" id="trade-details" hidden>
              <label class="form-wide">Trade type<select name="market">
                <option value="">Choose domestic or international</option>
                ${Object.entries(markets).map(([key, label]) => `<option value="${key}">${label}</option>`).join('')}
              </select></label>
              <label id="country-field" hidden><span id="country-label">Country</span><input name="country" maxlength="85"></label>
              <label id="city-field" hidden><span id="city-label">City or port</span><input name="city" maxlength="120"></label>
            </div>
            <label class="form-wide">Your message<textarea name="message" required maxlength="2500" aria-describedby="message-guide"></textarea><span id="message-guide" class="access-note"></span></label>
          </div>
          <button class="button" type="${previewRoot ? 'button' : 'submit'}">${demo ? 'Test submission' : 'Send enquiry'} ${arrow()}</button>
        </form>
        <div class="enquiry-result" id="enquiry-result" hidden>
          <h3 id="enquiry-result-heading" tabindex="-1">Test submission complete</h3>
          <p id="enquiry-result-summary"></p>
          <p class="access-note">This preview sends no email.</p>
        </div>
      </div>
    </div></section>`;
}

function postEnquiryToJotform(values, formId) {
  const submission = document.createElement('form');
  submission.method = 'post';
  submission.action = 'https://submit.jotform.com/submit/' + formId;
  submission.hidden = true;
  const fields = { formID: formId, simple_spc: formId, website: '' };
  for (const [name, inputName] of Object.entries(jotformFields)) {
    if (values[name] != null) fields[inputName] = values[name];
  }
  for (const [name, value] of Object.entries(fields)) {
    const input = document.createElement('input');
    input.type = 'hidden';
    input.name = name;
    input.value = value;
    submission.append(input);
  }
  document.body.append(submission);
  HTMLFormElement.prototype.submit.call(submission);
}

function setUpContact(query) {
  const form = document.querySelector('#enquiry');
  const result = document.querySelector('#enquiry-result');
  const { type, market, country, city } = form.elements;
  const tradeDetails = form.querySelector('#trade-details');
  const countryField = form.querySelector('#country-field');
  const cityField = form.querySelector('#city-field');
  const countryLabel = form.querySelector('#country-label');
  const cityLabel = form.querySelector('#city-label');
  type.value = Object.hasOwn(enquiryTypes, query.get('type')) ? query.get('type') : 'general';
  const subjectProduct = query.get('product') || '';
  const oldNames = { copper: 'Copper scrap', 'cottonseed-products': 'Cottonseed hulls & oil cake' };
  form.elements.product.value = Object.hasOwn(oldNames, subjectProduct) ? oldNames[subjectProduct] : subjectProduct;
  function updateTradeFields() {
    const isSupply = type.value === 'supply';
    const isTrade = isSupply || type.value === 'export';
    const isDomestic = isTrade && market.value === 'domestic';
    const isInternational = isTrade && market.value === 'international';
    tradeDetails.hidden = !isTrade;
    market.disabled = !isTrade;
    market.required = isTrade;
    countryField.hidden = !isInternational;
    country.disabled = !isInternational;
    country.required = isInternational;
    countryLabel.textContent = isSupply ? 'Dispatch country' : 'Delivery country';
    cityField.hidden = !(isDomestic || isInternational);
    city.disabled = cityField.hidden;
    cityField.classList.toggle('form-wide', isDomestic);
    city.required = isDomestic;
    const location = isSupply ? 'Dispatch' : 'Delivery';
    cityLabel.textContent = isDomestic ? location + ' city in India' : location + ' city or port (optional)';
    form.querySelector('#message-guide').textContent = isSupply
      ? 'Include the grade, available quantity, packing, price and any test reports you can share.'
      : isTrade ? 'Include the grade, quantity, packing and any delivery requirements.' : '';
  }
  type.addEventListener('change', () => {
    country.value = '';
    city.value = '';
    result.hidden = true;
    updateTradeFields();
  });
  market.addEventListener('change', () => {
    city.value = '';
    result.hidden = true;
    updateTradeFields();
  });
  updateTradeFields();
  form.addEventListener('input', () => { result.hidden = true; });
  function submitEnquiry() {
    const values = Object.fromEntries(new FormData(form));
    const isSourcing = values.type === 'supply' || values.type === 'documents';
    const recipient = isSourcing ? sourcingEmail : salesEmail;
    const marketLabel = markets[values.market];
    const country = values.market === 'domestic' ? 'India' : values.country?.trim();
    if (production && location.protocol === 'https:') {
      const formId = isSourcing ? jotformRoutes.sourcing : jotformRoutes.sales;
      postEnquiryToJotform({ ...values, type: enquiryTypes[values.type], market: marketLabel, country }, formId);
      return;
    }
    const place = [values.city?.trim(), country].filter(Boolean).join(', ');
    const details = [values.product.trim(), marketLabel, place].filter(Boolean).join(' · ');
    document.querySelector('#enquiry-result-summary').textContent =
      details ? `Would go to ${recipient}. ${details}.` : `Would go to ${recipient}.`;
    result.hidden = false;
    document.querySelector('#enquiry-result-heading').focus();
  }
  if (previewRoot) {
    form.querySelector('button').addEventListener('click', () => {
      if (form.reportValidity()) submitEnquiry();
    });
  } else {
    form.addEventListener('submit', event => {
      event.preventDefault();
      submitEnquiry();
    });
  }
}

const pages = {
  '/': { title: 'Commodity Sourcing and Agricultural Exports from India', render: home, setUp: setUpHome },
  '/products': { title: 'Commodity Products and Trade Enquiries', render: cataloguePage, setUp: setUpCatalogue },
  '/operations': { title: 'Trade Operations', render: operations },
  '/about': { title: 'About Tradesmen', render: about },
  '/company-profile': { title: 'Company Profile', render: companyProfile },
  '/credentials': { title: 'Company Credentials', render: credentials },
  '/contact': { title: 'Contact the Trade Desk', render: contact, setUp: setUpContact }
};
for (const product of products.values()) {
  pages['/products/' + product.slug] = {
    title: product.name,
    description: productDescription(product),
    photo: product.image || product.source?.image,
    photoAlt: product.alt || product.source?.alt || product.name,
    render: query => productPage(product, query)
  };
}

const priorRoutes = {
  '/exports': ['/products', {}],
  '/imports': ['/products', {}],
  '/imports/copper': ['/products/copper-scrap', { trade: 'supply' }],
  '/imports/cottonseed-products': ['/products', { q: 'cottonseed' }]
};

function closeMenu() {
  navigation.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
}

let cleanUpPage;
const clockDisplay = document.querySelector('#indore-time');
const indoreClock = new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit' });
function updateClock() {
  clockDisplay.textContent = indoreClock.format(new Date()) + ' IST';
}
updateClock();
window.setInterval(updateClock, 30000);

function renderPage(focus = false) {
  const browserPath = production ? location.pathname.replace(/\/$/, '') + location.search : location.hash.slice(1);
  let [path, search] = (previewRoot ? previewPath : browserPath || '/').split('?');
  path ||= '/';
  if (path === 'main') return;
  cleanUpPage?.();
  const query = new URLSearchParams(search);
  if (production && path === '/products' && !query.has('group')) {
    const legacyCategories = { fruits: 'Fruit', grains: 'Grains & sugar', feed: 'Animal feed', superfood: 'Specialty produce' };
    const anchor = location.hash.slice(1).toLowerCase();
    query.set('group', legacyCategories[anchor] || anchor);
  }
  if (Object.hasOwn(priorRoutes, path)) {
    const [replacement, defaults] = priorRoutes[path];
    path = replacement;
    for (const [key, value] of Object.entries(defaults)) {
      if (!query.has(key)) query.set(key, value);
    }
  }
  const page = Object.hasOwn(pages, path) ? pages[path] : null;
  closeMenu();
  if (!previewRoot) document.title = `${page?.title || 'Page not found'} | Tradesmen Global`;
  main.innerHTML = page ? page.render(query) : pageHead('Tradesmen Global', 'Page not found', 'Use the navigation above or return to the homepage.') +
    `<section class="section compact"><div class="wrap">${button('Back to homepage', pageHref('/'))}</div></section>`;
  navigation.querySelectorAll('a').forEach(anchor => {
    const linkPath = anchor.getAttribute('href').replace(/^#/, '').replace(/\/$/, '');
    if (path === linkPath || path.startsWith(linkPath + '/')) anchor.setAttribute('aria-current', 'page');
    else anchor.removeAttribute('aria-current');
  });
  cleanUpPage = page?.setUp?.(query);
  if (focus) {
    main.focus({ preventScroll: true });
    if (previewRoot) previewRoot.scrollIntoView({ block: 'start' });
    else window.scrollTo(0, 0);
  }
}

menu.addEventListener('click', () => {
  const opened = navigation.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(opened));
});
navigation.addEventListener('click', event => {
  if (event.target.closest('a')) closeMenu();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    closeMenu();
    menu.focus();
  }
});
document.querySelector('.skip').addEventListener('click', event => {
  event.preventDefault();
  main.focus();
});
if (previewRoot) {
  previewRoot.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#/"]');
    if (!link) return;
    event.preventDefault();
    previewPath = link.getAttribute('href').slice(1);
    renderPage(true);
  });
} else if (!production) {
  window.addEventListener('hashchange', () => renderPage(true));
}
if (production && location.pathname === '/' && location.hash === '#certificates') {
  location.replace(pageHref('/credentials'));
} else {
  renderPage();
}
