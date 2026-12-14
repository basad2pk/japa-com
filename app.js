/* ==========================================================================
   SHADOW — Interactive Storefront Logic
   ========================================================================== */

(() => {
  'use strict';

  const PRODUCTS = {
    'sake-set': {
      id: 'sake-set',
      title: 'MANEKI NEKO SAKE SET',
      category: 'Ceramics & Barware',
      price: 52.88,
      image: 'assets/images/product-sake.jpg',
      description: 'Complete artisanal ceramic sake set featuring a hand-glazed crackle tokkuri carafe and matching ochoko cups painted in Kyoto kiln style.'
    },
    'kyusu-teapot': {
      id: 'kyusu-teapot',
      title: 'YOKODE KYUSU TEAPOT',
      category: 'Tea Ceremony',
      price: 52.88,
      image: 'assets/images/product-kyusu.jpg',
      description: 'Side-handled Tokoname terracotta kyusu teapot with built-in fine ceramic mesh strainer, engineered to sweeten sencha and gyokuro infusions.'
    },
    'calligraphy-fan': {
      id: 'calligraphy-fan',
      title: 'SHODO CALLIGRAPHY FAN',
      category: 'Traditional Crafts',
      price: 52.88,
      image: 'assets/images/product-fan.jpg',
      description: 'Hand-brushed sumi-ink Japanese calligraphy on durable washi paper pleated onto cured bamboo ribs.'
    },
    'koinobori-blue': {
      id: 'koinobori-blue',
      title: 'KOINOBORI BLUE',
      category: 'Outdoor & Seasonal',
      price: 45.90,
      image: 'assets/images/koinobori-blue.png',
      description: 'Classic 150 cm indigo-blue Magoi windsock celebrating strength and perseverance for Children’s Day and Japanese garden displays.'
    },
    'koinobori-pink': {
      id: 'koinobori-pink',
      title: 'KOINOBORI PINK',
      category: 'Outdoor & Seasonal',
      price: 45.90,
      image: 'assets/images/koinobori-pink.png',
      description: "This Large Pink Koinobori Is A True Symbol Of Children's Celebrations In Japan And Instantly Changes The Mood Of Any Room."
    },
    'koinobori-green': {
      id: 'koinobori-green',
      title: 'KOINOBORI GREEN',
      category: 'Outdoor & Seasonal',
      price: 45.90,
      image: 'assets/images/koinobori-green.png',
      description: 'Vibrant 150 cm emerald-green carp streamer weather-resistant in woven satin nylon with hand-stitched ring mouth.'
    },
    'wagasa-parasol': {
      id: 'wagasa-parasol',
      title: 'WAGASA UMBRELLA',
      category: 'Kimono Accessories',
      price: 68.00,
      image: 'assets/images/acc-wagasa.jpg',
      description: 'Traditional oiled washi-paper bamboo parasol in Kyoto vermilion crimson, finished with hand-wrapped lacquer ferrule.'
    },
    'kanzaishi-pin': {
      id: 'kanzaishi-pin',
      title: 'KANZASHI FLORAL PIN',
      category: 'Kimono Accessories',
      price: 26.50,
      image: 'assets/images/acc-kanzashi.jpg',
      description: 'Hand-folded crimson silk tsumami-zaiku blossoms mounted on a polished black lacquer twin-prong hairpin.'
    },
    'tobi-socks': {
      id: 'tobi-socks',
      title: 'WHITE COTTON TABI',
      category: 'Kimono Accessories',
      price: 18.50,
      image: 'assets/images/acc-tabi.jpg',
      description: 'Breathable brushed-cotton split-toe tabi socks with four brass kohaze ankle clasps for traditional footwear comfort.'
    },
    'wooden-geta': {
      id: 'wooden-geta',
      title: 'WOODEN GETA SANDALS',
      category: 'Kimono Accessories',
      price: 30.58,
      image: 'assets/images/acc-zori.jpg',
      description: 'Lightweight paulownia wood geta clogs with cushioned velvet hanao straps and grippy rubber sole pads.'
    },
    'zori-sandals': {
      id: 'zori-sandals',
      title: 'BRAIDED ZORI SANDALS',
      category: 'Kimono Accessories',
      price: 38.00,
      image: 'assets/images/acc-zori.jpg',
      description: 'Add a touch of Japanese sophistication to your daily routine with these braided grass zori known for durability and cool texture.'
    },
    'tachi-gold': {
      id: 'tachi-gold',
      title: 'TACHI — GOLD TSUBA',
      category: 'Hand Forged Swords',
      price: 918.00,
      image: 'assets/images/sword-tachi-real.jpg',
      description: 'Hand-forged folded carbon steel tachi with engraved brass tsuba guard, genuine ray-skin tsuka wrap, and matching silk sageo.'
    },
    'uchigatana': {
      id: 'uchigatana',
      title: 'UCHIGATANA — SHITAN',
      category: 'Hand Forged Swords',
      price: 945.00,
      image: 'assets/images/sword-uchigatana-real.jpg',
      description: 'Classic curved uchigatana tempered in clay for an authentic wave hamon temper line, balanced for iaido forms and display.'
    },
    'odachi-imperial': {
      id: 'odachi-imperial',
      title: 'ODACHI — IMPERIAL',
      category: 'Hand Forged Swords',
      price: 1180.00,
      image: 'assets/images/sword-odachi-real.jpg',
      description: 'Extended curved single-edged ceremonial odachi forged from charcoal-smelted iron sand steel with sculpted bronze kashira fittings.'
    },
    'japanese-mask': {
      id: 'japanese-mask',
      title: 'ARTISAN KITSUNE & TENGU MASK',
      category: 'Masks & Folklore',
      price: 44.00,
      image: 'assets/images/cat-mask.jpg',
      description: 'Hand-molded papier-mâché Japanese festival mask painted with mineral pigments and sealed in satin lacquer.'
    },
    'daruma-doll': {
      id: 'daruma-doll',
      title: 'TAKASAKI VICTORY DARUMA',
      category: 'Lucky Charms',
      price: 34.00,
      image: 'assets/images/cat-daruma.jpg',
      description: 'Traditional weighted red Daruma talisman inscribed with hand-painted victory calligraphy. Paint one eye when setting a wish and the second upon achievement.'
    },
    'kokeshi-doll': {
      id: 'kokeshi-doll',
      title: 'HAND-TURNED KOKESHI PAIR',
      category: 'Decorations',
      price: 48.00,
      image: 'assets/images/cat-kokeshi.jpg',
      description: 'Lathe-turned northern Japanese wooden folk dolls finished in warm beeswax and delicate floral kimono brushwork.'
    },
    'samurai-helmet': {
      id: 'samurai-helmet',
      title: 'SAMURAI HELMET (KABUTO)',
      category: 'Samurai Armor',
      price: 524.95,
      image: 'assets/images/collector-kabuto.jpg',
      description: 'Handcrafted suji-bachi ridged bowl samurai kabuto helmet forged at Iron Mountain Armory, complete with custom wooden presentation box.'
    },
    'shamisen': {
      id: 'shamisen',
      title: 'TSUGARU SHAMISEN',
      category: 'Japanese Instruments',
      price: 685.00,
      image: 'assets/images/inst-shamisen.jpg',
      description: 'Three-stringed karin rosewood lute handcrafted in Aomori with taut dou body, braided silk strings, and sculpted bachi plectrum.'
    },
    'koto': {
      id: 'koto',
      title: '13-STRING KOTO',
      category: 'Japanese Instruments',
      price: 1240.00,
      image: 'assets/images/inst-koto.jpg',
      description: 'Carved paulownia kiri concert koto featuring thirteen silk-wound strings, movable ji bridges, and crimson woven silk tassels.'
    },
    'shakuhachi': {
      id: 'shakuhachi',
      title: 'MADAKE SHAKUHACHI',
      category: 'Japanese Instruments',
      price: 340.00,
      image: 'assets/images/inst-shakuhachi.jpg',
      description: '1.8-shaku root-end madake bamboo flute with urushi-lacquered bore and razor-honed utaguchi blowing edge tuned in D.'
    },
    'nagado-daiko': {
      id: 'nagado-daiko',
      title: 'NAGADO-DAIKO DRUM',
      category: 'Japanese Instruments',
      price: 890.00,
      image: 'assets/images/inst-taiko.jpg',
      description: 'Kiln-aged keyaki zelkova wood barrel studded with hand-hammered brass tacks, taut cowhide drumhead, wooden stand, and hinoki bachi sticks.'
    },
    'furisode-crimson': {
      id: 'furisode-crimson',
      title: 'CRIMSON CRANE FURISODE',
      category: 'Kimono Couture',
      price: 480.00,
      image: 'assets/images/kimono-furisode.jpg',
      description: 'Ceremonial crimson chirimen silk kimono richly embroidered with gold-thread cranes and peonies, accompanied by a Nishijin brocade obi.'
    },
    'homongi-sakura': {
      id: 'homongi-sakura',
      title: 'SAKURA GOLD HOMONGI',
      category: 'Kimono Couture',
      price: 395.00,
      image: 'assets/images/kimono-homongi.jpg',
      description: 'Pale-cream and blush silk Homongi formal kimono painted with gold-leaf cherry blossoms and matched with a champagne-gold woven obi.'
    },
    'yukata-indigo': {
      id: 'yukata-indigo',
      title: 'INDIGO SHIBORI YUKATA',
      category: 'Kimono Couture',
      price: 185.00,
      image: 'assets/images/kimono-yukata.jpg',
      description: 'Hand-tied Arimatsu indigo shibori cotton yukata dress paired with a textured mustard-gold woven hanhaba obi sash.'
    },
    'mens-montsuki': {
      id: 'mens-montsuki',
      title: 'BLACK MONTSUKI & HAKAMA SET',
      category: "Men's Kimono",
      price: 540.00,
      image: 'assets/images/mens-montsuki.jpg',
      description: 'Ceremonial jet-black habutae silk montsuki haori jacket with clan crests paired with silver-striped Sendhira pleated hakama trousers.'
    },
    'mens-burgundy-haori': {
      id: 'mens-burgundy-haori',
      title: 'BURGUNDY KENDO HAORI SET',
      category: "Men's Kimono",
      price: 410.00,
      image: 'assets/images/mens-burgundy-haori.jpg',
      description: 'Textured oxblood burgundy cotton haori layered over a charcoal kimono collar, woven silk braided clasp, and crisp pleated hakama trousers.'
    },
    'mens-olive-kimono': {
      id: 'mens-olive-kimono',
      title: 'RONIN OLIVE KIMONO SET',
      category: "Men's Kimono",
      price: 365.00,
      image: 'assets/images/mens-olive-kimono.jpg',
      description: 'Heavyweight 420 gsm moss-olive brushed cotton kimono fastened with an indigo honeycomb kaku-obi sash and hakama drape.'
    },
    'kyudo-yumi': {
      id: 'kyudo-yumi',
      title: 'SMOKED BAMBOO KYUDO YUMI',
      category: 'Kyudo Archery',
      price: 740.00,
      image: 'assets/images/kyudo-yumi-main.jpg',
      description: 'Authentic 221 cm asymmetric split madake bamboo Japanese Yumi bow with deerskin nigiri grip, rattan bindings, hempen tsuru string, and two feather-fletched bamboo Ya arrows.'
    }
  };

  const KOINOBORI_SLIDES = [
    {
      id: 'koinobori-blue',
      name: 'KOINOBORI BLUE',
      desc: 'This Classic Indigo Blue Koinobori Honors Traditional Magoi Heritage And Adds Bold Maritime Serenity To Any Space.',
      price: 45.90,
      img: 'assets/images/koinobori-blue.png',
      tint: 'rgba(134, 166, 198, 0.56)'
    },
    {
      id: 'koinobori-pink',
      name: 'KOINOBORI PINK',
      desc: "This Large Pink Koinobori Is A True Symbol Of Children's Celebrations In Japan And Instantly Changes The Mood Of Any Room.",
      price: 45.90,
      img: 'assets/images/koinobori-pink.png',
      tint: 'rgba(231, 179, 183, 0.62)'
    },
    {
      id: 'koinobori-green',
      name: 'KOINOBORI GREEN',
      desc: 'Inspired By Spring Bamboo Groves, This Vivid Emerald Koinobori Brings Fresh Harmony To Balconies, Studios, And Living Rooms.',
      price: 45.90,
      img: 'assets/images/koinobori-green.png',
      tint: 'rgba(148, 188, 152, 0.58)'
    }
  ];

  const ARMOR_PARTS = {
    1: {
      title: '01 / MAEDATE CREST',
      text: 'Hand-formed crimson lacquered crescent ornament mounted over solid iron plates.',
      step: 'PART 01 OF 08 • CRANIAL ARMORY',
      mat: 'LACQUERED IRON & GOLD',
      era: 'NANBOKUCHO – EDO',
      hud: 'PIN 01 • MAEDATE CREST — CLICK ANY PIN 01–08'
    },
    2: {
      title: '02 / MENPO FACE MASK',
      text: 'Articulated forged-iron half mask embossed with fierce warrior expression and chin drain.',
      step: 'PART 02 OF 08 • FACE DEFENSE',
      mat: 'HAMMERED BLACK IRON',
      era: 'MUROMACHI LINEAGE',
      hud: 'PIN 02 • MENPO FACE MASK — FORGED IRON'
    },
    3: {
      title: '03 / DO CUIRASS',
      text: 'Lacquered horizontal iron lamellae laced tightly with crimson silk odoshi cord.',
      step: 'PART 03 OF 08 • TORSO DEFENSE',
      mat: '18-GAUGE IRON & SILK',
      era: 'SENGOKU FIELD ARMOR',
      hud: 'PIN 03 • DO CUIRASS — CRIMSON ODOSHI'
    },
    4: {
      title: '04 / KATANA TSUKA',
      text: 'Braided silk hilt grip paired with forged iron tsuba guard at the warrior’s waist.',
      step: 'PART 04 OF 08 • PRIMARY BLADE',
      mat: 'SAMEGAWA & SILK CORD',
      era: 'SEKI BLADE MOUNTING',
      hud: 'PIN 04 • KATANA TSUKA — HILT ASSEMBLY'
    },
    5: {
      title: '05 / SUJI-BACHI BOWL',
      text: 'Multi-plate riveted helmet dome engineered to deflect downward blade strikes.',
      step: 'PART 05 OF 08 • HELMET DOME',
      mat: 'RIVETED IRON PLATES',
      era: 'KAMAKURA – EDO',
      hud: 'PIN 05 • SUJI-BACHI BOWL — RIDGED DOME'
    },
    6: {
      title: '06 / SHIKORO GUARD',
      text: 'Swept tiered iron collar plates protecting the nape and shoulders.',
      step: 'PART 06 OF 08 • NAPE DEFENSE',
      mat: 'TIERED URUSHI LAMELLAE',
      era: 'EDO CEREMONIAL SUITE',
      hud: 'PIN 06 • SHIKORO GUARD — NECK PLATES'
    },
    7: {
      title: '07 / SODE GUARDS',
      text: 'Tiered rectangular shoulder armor suspended for fluid sword-drawing mobility.',
      step: 'PART 07 OF 08 • SHOULDER SUITE',
      mat: 'LACQUERED PLATES & SILK',
      era: 'CLASSICAL SAMURAI',
      hud: 'PIN 07 • SODE GUARDS — SHOULDER PLATES'
    },
    8: {
      title: '08 / KUSAZURI PLATES',
      text: 'Hanging lacquered skirt panels shielding the hips while seated or mounted.',
      step: 'PART 08 OF 08 • HIP TASSETS',
      mat: 'SILK-LACED IRON PANELS',
      era: 'MOUNTED BATTLE ARMOR',
      hud: 'PIN 08 • KUSAZURI PLATES — SKIRT TASSETS'
    }
  };

  const CATEGORY_TO_PRODUCT = {
    masks: 'japanese-mask',
    daruma: 'daruma-doll',
    kokeshi: 'kokeshi-doll'
  };

  const INFO_TOPICS = {
    shipping: {
      title: 'DELIVERY, SHIPPING & RETURNS',
      body: 'Orders dispatch from Kyoto & Osaka workshops within 48 hours. Enjoy complimentary tracked worldwide shipping throughout November on all orders. Returns are accepted within 30 days in original packaging.'
    },
    track: {
      title: 'TRACK MY ORDER',
      body: 'Enter your SHADOW order reference (e.g. SHW-2026-8841) and email address to check live international carrier status.'
    },
    returns: {
      title: 'MAKE A RETURN',
      body: 'Every SHADOW craft piece includes a 30-day satisfaction guarantee. Contact our support atelier to generate a prepaid return label.'
    },
    privacy: {
      title: 'PRIVACY POLICY',
      body: 'SHADOW respects your privacy. Personal details collected during checkout or showroom booking are used strictly for order fulfillment and requested studio appointments.'
    },
    terms: {
      title: 'TERMS & CONDITIONS',
      body: 'Handcrafted artisan goods carry subtle natural variations in glaze, wood grain, and lacquer sheen. All display blades are sold solely to collectors aged 18+ in compliance with local regulations.'
    },
    cookies: {
      title: 'COOKIE NOTICE',
      body: 'We use lightweight browser storage solely to remember your shopping bag items between visits — zero third-party ad tracking.'
    }
  };

  const PILLAR_MESSAGES = [
    'Kyoto Ceramic Kilns — centuries-old stoneware & tea ware craftsmanship.',
    'Seki & Bizen Forges — traditional charcoal-fired swordsmith workshops.',
    'Nishijin Looms — hand-woven silk brocades, obi, and kimono textiles.',
    'Wagakki Luthiers — handmade shamisen, koto, shakuhachi, and taiko drums.'
  ];

  /* ------------------------------------------------------------------------
     State & Persistence
     ------------------------------------------------------------------------ */
  let bag = [];
  try {
    const saved = localStorage.getItem('shadow_bag_v1');
    if (saved) bag = JSON.parse(saved);
  } catch (_) {
    bag = [];
  }

  let koinoboriIndex = 1; // Starts on Pink matching design
  let koinoboriSize = 150;
  let koinoboriPrice = 45.90;
  let selectedHelmetVariant = {
    variant: 'Kabuto Helmet',
    price: 524.95,
    image: 'assets/images/collector-kabuto.jpg'
  };

  /* ------------------------------------------------------------------------
     DOM Helpers
     ------------------------------------------------------------------------ */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  const formatMoney = (n) => `$${Number(n).toFixed(2)}`;

  let toastTimer;
  function showToast(msg) {
    const toast = $('#toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2600);
  }

  function saveBag() {
    try {
      localStorage.setItem('shadow_bag_v1', JSON.stringify(bag));
    } catch (_) {
      // Ignore private browsing storage restriction
    }
  }

  /* ------------------------------------------------------------------------
     Header & Mobile Nav
     ------------------------------------------------------------------------ */
  const siteHeader = $('#siteHeader');
  const mobileMenuBtn = $('#mobileMenuBtn');
  const mobileNav = $('#mobileNav');

  function syncHeaderScroll() {
    if (!siteHeader) return;
    siteHeader.classList.toggle('is-scrolled', window.scrollY > 40);
  }
  window.addEventListener('scroll', syncHeaderScroll, { passive: true });
  syncHeaderScroll();

  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener('click', () => {
      const expanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
      mobileMenuBtn.setAttribute('aria-expanded', String(!expanded));
      mobileNav.hidden = expanded;
    });

    $$('a', mobileNav).forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
        mobileNav.hidden = true;
      });
    });
  }

  /* ------------------------------------------------------------------------
     Shopping Bag Drawer
     ------------------------------------------------------------------------ */
  const bagBackdrop = $('#bagDrawerBackdrop');
  const bagItemsList = $('#bagItemsList');
  const bagCountEl = $('#bagCount');
  const bagDrawerCountEl = $('#bagDrawerCount');
  const bagSubtotalEl = $('#bagSubtotal');

  function renderBag() {
    const totalCount = bag.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = bag.reduce((sum, item) => sum + item.price * item.qty, 0);

    if (bagCountEl) {
      bagCountEl.textContent = String(totalCount);
      bagCountEl.classList.toggle('is-empty', totalCount === 0);
    }
    if (bagDrawerCountEl) bagDrawerCountEl.textContent = String(totalCount);
    if (bagSubtotalEl) bagSubtotalEl.textContent = formatMoney(subtotal);

    if (!bagItemsList) return;
    if (bag.length === 0) {
      bagItemsList.innerHTML = '<div class="bag-empty">Your SHADOW bag is currently empty. Explore our Kyoto ceramics, kimonos, koinobori, or samurai armor.</div>';
      return;
    }

    bagItemsList.innerHTML = bag.map((item, idx) => `
      <div class="bag-item">
        <img src="${item.image}" alt="${item.title}">
        <div class="bag-item-meta">
          <h4>${item.title}</h4>
          <p>${item.variant ? `${item.variant} &bull; ` : ''}${formatMoney(item.price)}</p>
          <div class="bag-item-controls">
            <div class="qty-stepper">
              <button type="button" data-bag-dec="${idx}" aria-label="Decrease quantity">&minus;</button>
              <span>${item.qty}</span>
              <button type="button" data-bag-inc="${idx}" aria-label="Increase quantity">+</button>
            </div>
            <button type="button" class="remove-item-btn" data-bag-rem="${idx}">Remove</button>
          </div>
        </div>
      </div>
    `).join('');
  }

  function openBag() {
    renderBag();
    if (bagBackdrop) bagBackdrop.hidden = false;
  }

  function closeBag() {
    if (bagBackdrop) bagBackdrop.hidden = true;
  }

  function addToBag(productId, qty = 1, variantOverride = null, priceOverride = null, imageOverride = null) {
    const product = PRODUCTS[productId];
    if (!product) return;
    const price = priceOverride !== null ? Number(priceOverride) : product.price;
    const keyVariant = variantOverride || '';
    const itemImage = imageOverride || product.image;
    const existing = bag.find((i) => i.id === productId && (i.variant || '') === keyVariant);

    if (existing) {
      existing.qty += qty;
    } else {
      bag.push({
        id: productId,
        title: product.title,
        variant: keyVariant,
        price,
        image: itemImage,
        qty
      });
    }
    saveBag();
    renderBag();
    showToast(`Added ${product.title} to your bag`);
  }

  if (bagItemsList) {
    bagItemsList.addEventListener('click', (e) => {
      const dec = e.target.closest('[data-bag-dec]');
      const inc = e.target.closest('[data-bag-inc]');
      const rem = e.target.closest('[data-bag-rem]');
      if (dec) {
        const idx = Number(dec.dataset.bagDec);
        if (bag[idx].qty > 1) bag[idx].qty -= 1;
        else bag.splice(idx, 1);
      } else if (inc) {
        const idx = Number(inc.dataset.bagInc);
        bag[idx].qty += 1;
      } else if (rem) {
        const idx = Number(rem.dataset.bagRem);
        bag.splice(idx, 1);
      } else {
        return;
      }
      saveBag();
      renderBag();
    });
  }

  $('#openBagBtn')?.addEventListener('click', openBag);
  $('#closeBagBtn')?.addEventListener('click', closeBag);
  bagBackdrop?.addEventListener('click', (e) => {
    if (e.target === bagBackdrop) closeBag();
  });

  $('#checkoutBtn')?.addEventListener('click', () => {
    if (bag.length === 0) {
      showToast('Add an item to your bag first.');
      return;
    }
    closeBag();
    openCustomModal(`
      <div class="quick-view-meta">
        <h2>ORDER CONFIRMATION</h2>
        <p>Thank you for choosing SHADOW. Your curated Japanese pieces qualify for complimentary November worldwide shipping.</p>
        <form class="form-stack" id="checkoutForm">
          <input type="text" required placeholder="Full Name">
          <input type="email" required placeholder="Email for shipping updates">
          <input type="text" required placeholder="Shipping Address">
          <button type="submit" class="btn btn-dark btn-full">COMPLETE ORDER (${bagSubtotalEl.textContent})</button>
        </form>
      </div>
    `);
    $('#checkoutForm')?.addEventListener('submit', (ev) => {
      ev.preventDefault();
      bag = [];
      saveBag();
      renderBag();
      closeModal();
      showToast('Thank you! Your SHADOW order has been placed.');
    });
  });

  /* ------------------------------------------------------------------------
     Generic Modal & Quick View
     ------------------------------------------------------------------------ */
  const modalBackdrop = $('#modalBackdrop');
  const modalBody = $('#modalBody');

  function openCustomModal(html) {
    if (!modalBackdrop || !modalBody) return;
    modalBody.innerHTML = html;
    modalBackdrop.hidden = false;
  }

  function closeModal() {
    if (modalBackdrop) modalBackdrop.hidden = true;
  }

  function openQuickView(productId) {
    const p = PRODUCTS[productId];
    if (!p) return;
    openCustomModal(`
      <div class="quick-view-grid">
        <img src="${p.image}" alt="${p.title}">
        <div class="quick-view-meta">
          <small style="text-transform:uppercase;letter-spacing:.08em;color:#5C5850;">${p.category}</small>
          <h2 id="modalTitle">${p.title}</h2>
          <p class="qv-price">${formatMoney(p.price)}</p>
          <p>${p.description}</p>
          <div class="btn-row">
            <button type="button" class="btn btn-dark" id="qvAddBtn">ADD TO BAG</button>
            <button type="button" class="btn btn-outline" id="qvCloseBtn">CONTINUE</button>
          </div>
        </div>
      </div>
    `);
    $('#qvAddBtn')?.addEventListener('click', () => {
      addToBag(p.id, 1);
      closeModal();
      openBag();
    });
    $('#qvCloseBtn')?.addEventListener('click', closeModal);
  }

  $('#closeModalBtn')?.addEventListener('click', closeModal);
  modalBackdrop?.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeModal();
  });

  document.addEventListener('click', (e) => {
    const qv = e.target.closest('.quick-view-trigger');
    if (qv) {
      openQuickView(qv.dataset.productId);
      return;
    }

    const addBtn = e.target.closest('.add-cart-trigger');
    if (addBtn) {
      addToBag(addBtn.dataset.productId, 1);
      return;
    }

    const cat = e.target.closest('.category-card');
    if (cat && CATEGORY_TO_PRODUCT[cat.dataset.category]) {
      openQuickView(CATEGORY_TO_PRODUCT[cat.dataset.category]);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const cat = e.target.closest('.category-card');
    if (cat && CATEGORY_TO_PRODUCT[cat.dataset.category]) {
      e.preventDefault();
      openQuickView(CATEGORY_TO_PRODUCT[cat.dataset.category]);
    }
  });

  /* ------------------------------------------------------------------------
     Section 5: Shop by Category Filter Tabs
     ------------------------------------------------------------------------ */
  const catFilterBtns = $$('.cat-filter-btn');
  const catFilterNodes = $$('[data-cat-group]');

  catFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.catFilter;
      catFilterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      catFilterNodes.forEach((node) => {
        const match = target === 'all' || node.dataset.catGroup === target;
        node.classList.toggle('is-filtered-out', !match);
      });
      if (window.ScrollTrigger) window.ScrollTrigger.refresh();
    });
  });

  /* ------------------------------------------------------------------------
     Section 9: Kyoto Kimono Atelier Interactive Controls
     ------------------------------------------------------------------------ */
  const kimonoStageCard = $('#kimonoStageCard');
  const kimonoOccasionBtns = $$('.kimono-occasion-btn');
  const kimonoOccasionNote = $('#kimonoOccasionNote');
  const kimonoHotspotGroups = $$('#kimono-accessories .hotspot-group');
  const kimonoAccessoryRows = $$('#kimono-accessories .accessory-row');
  const addKimonoSetBtn = $('#addKimonoSetBtn');
  const turnaroundFrame = $('.turnaround-stage-frame');
  const turnaroundAngleBtns = $$('.turnaround-angle-btn');
  const turnaroundSteps = $$('.turnaround-step');
  const turnaroundDetailNote = $('#turnaroundDetailNote');

  const KIMONO_OCCASIONS = {
    festival: {
      pieces: ['wagasa', 'geta'],
      note: 'Recommended: Red Wagasa Parasol & Wooden Geta for lantern-lit temple promenades.'
    },
    blossom: {
      pieces: ['kanzashi', 'geta'],
      note: 'Recommended: Kanzashi Silk Pin & Braided Zori / Geta for cherry blossom pathways.'
    },
    tea: {
      pieces: ['tabi', 'kanzashi'],
      note: 'Recommended: Four-Clasp Cotton Tabi & Kanzashi Pin for indoor tatami tea rooms.'
    }
  };

  const TURNAROUND_NOTES = {
    all: 'Full 360-degree editorial drape study showing hand-tied obi geometry, parasol balance, and folding fan posture.',
    back: '01 Back Obi Knot — Hand-tied double taiko obi drape framing the nape line and cascading botanical hem.',
    side: '02 Wagasa Profile — Balanced sleeve length and red oiled-washi parasol proportion in motion.',
    front: '03 Sensu Fan Front — Layered pastel collar wrap finished with an ivory-ribbed ceremonial folding fan.'
  };

  function applyKimonoOccasion(modeKey) {
    const preset = KIMONO_OCCASIONS[modeKey];
    if (!preset) return;
    if (kimonoStageCard) kimonoStageCard.dataset.activeOccasion = modeKey;
    if (kimonoOccasionNote) kimonoOccasionNote.textContent = preset.note;
    kimonoOccasionBtns.forEach((btn) => {
      const active = btn.dataset.occasion === modeKey;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    kimonoHotspotGroups.forEach((group) => {
      group.classList.toggle('is-recommended', preset.pieces.includes(group.dataset.pieceKey));
    });
    kimonoAccessoryRows.forEach((row) => {
      row.classList.toggle('is-recommended', preset.pieces.includes(row.dataset.syncPiece));
    });
  }

  kimonoOccasionBtns.forEach((btn) => {
    btn.addEventListener('click', () => applyKimonoOccasion(btn.dataset.occasion));
  });

  function setKimonoPieceHighlight(pieceKey) {
    kimonoHotspotGroups.forEach((group) => {
      group.classList.toggle('is-highlighted', Boolean(pieceKey) && group.dataset.pieceKey === pieceKey);
    });
    kimonoAccessoryRows.forEach((row) => {
      row.classList.toggle('is-highlighted', Boolean(pieceKey) && row.dataset.syncPiece === pieceKey);
    });
  }

  $$('#kimono-accessories [data-sync-piece]').forEach((el) => {
    el.addEventListener('mouseenter', () => setKimonoPieceHighlight(el.dataset.syncPiece));
    el.addEventListener('mouseleave', () => setKimonoPieceHighlight(null));
    el.addEventListener('focus', () => setKimonoPieceHighlight(el.dataset.syncPiece));
    el.addEventListener('blur', () => setKimonoPieceHighlight(null));
  });

  if (addKimonoSetBtn) {
    addKimonoSetBtn.addEventListener('click', () => {
      const setIds = ['wagasa-parasol', 'kanzaishi-pin', 'tobi-socks', 'wooden-geta'];
      setIds.forEach((id) => {
        const product = PRODUCTS[id];
        if (!product) return;
        const existing = bag.find((item) => item.id === id && !item.variant);
        if (existing) existing.qty += 1;
        else {
          bag.push({
            id,
            title: product.title,
            variant: '',
            price: product.price,
            image: product.image,
            qty: 1
          });
        }
      });
      saveBag();
      renderBag();
      showToast('Added 4-piece Kimono Styling Set to your bag');
      addKimonoSetBtn.textContent = 'SET ADDED ✓';
      setTimeout(() => {
        addKimonoSetBtn.textContent = 'ADD FULL SET';
      }, 1800);
    });
  }

  function applyTurnaroundView(viewKey) {
    const key = TURNAROUND_NOTES[viewKey] ? viewKey : 'all';
    if (turnaroundFrame) turnaroundFrame.dataset.activeView = key;
    turnaroundAngleBtns.forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.turnView === key);
    });
    turnaroundSteps.forEach((step) => {
      step.classList.toggle('is-highlighted', key === 'all' || step.dataset.turnTrigger === key);
    });
    if (turnaroundDetailNote) turnaroundDetailNote.textContent = TURNAROUND_NOTES[key];
  }

  turnaroundAngleBtns.forEach((btn) => {
    btn.addEventListener('click', () => applyTurnaroundView(btn.dataset.turnView));
  });

  $$('[data-turn-trigger]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const target = trigger.dataset.turnTrigger;
      const current = turnaroundFrame ? turnaroundFrame.dataset.activeView : 'all';
      applyTurnaroundView(current === target ? 'all' : target);
    });
  });

  /* ------------------------------------------------------------------------
     Section 10: Unleash Your Samurai Spirit Craft Pillars
     ------------------------------------------------------------------------ */
  const samuraiPillarBtns = $$('.samurai-pillar-btn');
  const samuraiCallouts = $$('.samurai-callout');
  const samuraiBriefTitle = $('#samuraiBriefTitle');
  const samuraiBriefDesc = $('#samuraiBriefDesc');

  const SAMURAI_PILLARS = {
    kasa: {
      title: 'WOVEN SUGEGASA & HEAVY-WEAVE KIMONO',
      desc: 'Shaded circular reed weaving paired with structured cotton-linen robes designed for fluid posture and travel poise.'
    },
    blade: {
      title: 'CLAY-TEMPERED TAMAHAGANE STEEL',
      desc: 'Hand-forged carbon blades quenched in mountain water and wrapped with ray-skin tsuka grips for balanced draw geometry.'
    },
    armor: {
      title: 'LACQUERED CLAN ARMOR & KABUTO CREST',
      desc: 'Artisanal iron lamellar chestplates laced in crimson silk cords to preserve Edo martial ceremony and lineage.'
    }
  };

  function applySamuraiPillar(pillarKey) {
    const data = SAMURAI_PILLARS[pillarKey];
    if (!data) return;
    samuraiPillarBtns.forEach((btn) => {
      const active = btn.dataset.samuraiPillar === pillarKey;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    samuraiCallouts.forEach((callout) => {
      callout.classList.toggle('is-active', callout.dataset.samuraiCallout === pillarKey);
    });
    if (samuraiBriefTitle) samuraiBriefTitle.textContent = data.title;
    if (samuraiBriefDesc) samuraiBriefDesc.textContent = data.desc;
  }

  samuraiPillarBtns.forEach((btn) => {
    btn.addEventListener('click', () => applySamuraiPillar(btn.dataset.samuraiPillar));
  });

  samuraiCallouts.forEach((callout) => {
    callout.addEventListener('mouseenter', () => applySamuraiPillar(callout.dataset.samuraiCallout));
    callout.addEventListener('focus', () => applySamuraiPillar(callout.dataset.samuraiCallout));
  });

  /* ------------------------------------------------------------------------
     Section 11: Hand Forged Japanese Swords Forge Dossier & Blade Filter
     ------------------------------------------------------------------------ */
  const swordCraftBtns = $$('.sword-craft-btn');
  const swordCraftTitle = $('#swordCraftTitle');
  const swordCraftDesc = $('#swordCraftDesc');
  const swordFilterBtns = $$('.sword-filter-btn');
  const swordCards = $$('[data-sword-tier]');
  const swordsTopPair = $('.swords-top-pair');

  const SWORD_CRAFTS = {
    steel: {
      title: '13-FOLD CHARCOAL TAMAHAGANE SMELT',
      desc: 'Coastal iron sand smelted over pine charcoal at 1,400\u00B0C and folded up to 12,000 layers to disperse impurities and amplify shock resilience.'
    },
    hamon: {
      title: 'DIFFERENTIAL CLAY WAVE TEMPERING',
      desc: 'Insulating clay painted along the spine slows cooling while the bare ha edge quenches at 60 HRC for a crystalline wavy hamon.'
    },
    tsuka: {
      title: 'SAMEGAWA RAY-SKIN & KYOTO SILK ITO',
      desc: 'Genuine diamond-nodule stingray hide tightly braided in navy-black silk tsuka-ito cord and dual-pinned with seasoned bamboo mekugi.'
    }
  };

  function applySwordCraft(craftKey) {
    const info = SWORD_CRAFTS[craftKey];
    if (!info) return;
    swordCraftBtns.forEach((btn) => {
      const active = btn.dataset.swordCraft === craftKey;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    if (swordCraftTitle) swordCraftTitle.textContent = info.title;
    if (swordCraftDesc) swordCraftDesc.textContent = info.desc;
  }

  swordCraftBtns.forEach((btn) => {
    btn.addEventListener('click', () => applySwordCraft(btn.dataset.swordCraft));
  });

  swordFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.swordFilter;
      swordFilterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      swordCards.forEach((card) => {
        const match = target === 'all' || card.dataset.swordTier === target;
        card.classList.toggle('is-filtered-out', !match);
      });
      if (swordsTopPair) {
        swordsTopPair.classList.toggle('is-filtered-out', target === 'imperial');
      }
      if (window.ScrollTrigger) window.ScrollTrigger.refresh();
    });
  });

  /* ------------------------------------------------------------------------
     Koinobori Interactive Carousel, Length Picker & Color Swatches
     ------------------------------------------------------------------------ */
  const koinoboriPanel = $('#koinoboriPanel');
  const koinoboriSwatches = $$('.koinobori-swatch-btn');
  const koinoboriSizeBtns = $$('.koinobori-size-btn');

  function renderKoinoboriCarousel() {
    const len = KOINOBORI_SLIDES.length;
    const prevIdx = (koinoboriIndex - 1 + len) % len;
    const nextIdx = (koinoboriIndex + 1) % len;

    const curr = KOINOBORI_SLIDES[koinoboriIndex];
    const prev = KOINOBORI_SLIDES[prevIdx];
    const next = KOINOBORI_SLIDES[nextIdx];

    const leftImg = $('#koinoboriLeftImg');
    const centerImg = $('#koinoboriCenterImg');
    const rightImg = $('#koinoboriRightImg');
    const leftMeasure = $('#koinoboriLeftMeasure');
    const measureEl = $('#koinoboriCenterMeasure');
    const rightMeasure = $('#koinoboriRightMeasure');
    const editionEl = $('#koinoboriEdition');
    const titleEl = $('#koinoboriTitle');
    const descEl = $('#koinoboriDesc');
    const priceEl = $('#koinoboriPrice');

    if (leftImg) leftImg.src = prev.img;
    if (centerImg) {
      centerImg.src = curr.img;
      centerImg.alt = `${curr.name} ${koinoboriSize}cm carp windsock`;
    }
    if (rightImg) rightImg.src = next.img;

    const measureHtml = `${koinoboriSize} <em>cm</em>`;
    if (leftMeasure) leftMeasure.innerHTML = measureHtml;
    if (rightMeasure) rightMeasure.innerHTML = measureHtml;
    if (measureEl) {
      measureEl.innerHTML = measureHtml;
      measureEl.style.color = curr.tint;
    }

    if (koinoboriPanel) {
      const glows = [
        'rgba(134, 166, 198, 0.24)',
        'rgba(231, 179, 183, 0.24)',
        'rgba(148, 188, 152, 0.24)'
      ];
      koinoboriPanel.style.setProperty('--k-glow', glows[koinoboriIndex] || glows[1]);
    }

    koinoboriSwatches.forEach((btn) => {
      const active = Number(btn.dataset.kIndex) === koinoboriIndex;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    if (editionEl) editionEl.textContent = `EDITION 0${koinoboriIndex + 1} / 0${len} • ${koinoboriSize} CM`;
    if (titleEl) titleEl.textContent = curr.name;
    if (descEl) descEl.textContent = curr.desc;
    if (priceEl) priceEl.textContent = formatMoney(koinoboriPrice);
  }

  function stepKoinobori(delta) {
    koinoboriIndex = (koinoboriIndex + delta + KOINOBORI_SLIDES.length) % KOINOBORI_SLIDES.length;
    renderKoinoboriCarousel();
  }

  $('#koinoboriPrevBtn')?.addEventListener('click', () => stepKoinobori(-1));
  $('#koinoboriNextBtn')?.addEventListener('click', () => stepKoinobori(1));
  $('.slot-left')?.addEventListener('click', () => stepKoinobori(-1));
  $('.slot-right')?.addEventListener('click', () => stepKoinobori(1));

  koinoboriSwatches.forEach((btn) => {
    btn.addEventListener('click', () => {
      koinoboriIndex = Number(btn.dataset.kIndex);
      renderKoinoboriCarousel();
    });
  });

  koinoboriSizeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      koinoboriSizeBtns.forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      koinoboriSize = Number(btn.dataset.kSize);
      koinoboriPrice = Number(btn.dataset.kPrice);
      renderKoinoboriCarousel();
    });
  });

  $('#koinoboriViewBtn')?.addEventListener('click', () => {
    const curr = KOINOBORI_SLIDES[koinoboriIndex];
    openQuickView(curr.id);
  });

  $('#koinoboriBuyBtn')?.addEventListener('click', () => {
    const curr = KOINOBORI_SLIDES[koinoboriIndex];
    addToBag(curr.id, 1, `${koinoboriSize} CM`, koinoboriPrice);
    openBag();
  });

  /* ------------------------------------------------------------------------
     Samurai Armor Interactive Breakdown (Section 12 + Pin Hover Card)
     ------------------------------------------------------------------------ */
  const armorStage = $('#armorStage');
  const armorButtons = $$('.armor-badge-btn');
  const armorPins = $$('.armor-pin');
  const armorZoneBtns = $$('.battle-zone-btn');
  const armorDetailStep = $('#armorDetailStep');
  const armorDetailTitle = $('#armorDetailTitle');
  const armorDetailText = $('#armorDetailText');
  const armorDetailMat = $('#armorDetailMat');
  const armorDetailEra = $('#armorDetailEra');
  const armorStageHudText = $('#armorStageHudText');
  const armorPinCard = $('#armorPinCard');
  const armorPopStep = $('#armorPopStep');
  const armorPopMat = $('#armorPopMat');
  const armorPopTitle = $('#armorPopTitle');
  const armorPopDesc = $('#armorPopDesc');
  let activeArmorIndex = 1;

  function positionPinPopover(pinEl) {
    if (!armorPinCard || !pinEl) return;
    const px = parseFloat(pinEl.style.left) || 50;
    const py = parseFloat(pinEl.style.top) || 50;
    const clampedTop = Math.max(14, Math.min(78, py));
    armorPinCard.style.left = `${px}%`;
    armorPinCard.style.top = `${clampedTop}%`;
    armorPinCard.dataset.align = px > 54 ? 'left' : 'right';
    armorPinCard.dataset.valign = py < 18 ? 'down' : 'center';
  }

  function showArmorPopover(index) {
    const pinEl = armorPins.find((p) => Number(p.dataset.armorIndex) === index);
    if (!armorPinCard || !pinEl) return;
    positionPinPopover(pinEl);
    armorPinCard.classList.add('is-visible');
    armorPinCard.setAttribute('aria-hidden', 'false');
  }

  function hideArmorPopover() {
    if (!armorPinCard) return;
    armorPinCard.classList.remove('is-visible');
    armorPinCard.setAttribute('aria-hidden', 'true');
  }

  function activateArmorPart(index, revealPopover = false) {
    const part = ARMOR_PARTS[index];
    if (!part) return;
    activeArmorIndex = index;
    armorButtons.forEach((btn) => btn.classList.toggle('is-active', Number(btn.dataset.armorIndex) === index));
    armorPins.forEach((pin) => pin.classList.toggle('is-active', Number(pin.dataset.armorIndex) === index));
    if (armorDetailStep) armorDetailStep.textContent = part.step;
    if (armorDetailTitle) armorDetailTitle.textContent = part.title;
    if (armorDetailText) armorDetailText.textContent = part.text;
    if (armorDetailMat) armorDetailMat.textContent = part.mat;
    if (armorDetailEra) armorDetailEra.textContent = part.era;
    if (armorStageHudText) armorStageHudText.textContent = part.hud;
    if (armorPopStep) armorPopStep.textContent = part.step;
    if (armorPopMat) armorPopMat.textContent = part.mat;
    if (armorPopTitle) armorPopTitle.textContent = part.title.replace(/^\d+\s*\/\s*/, '');
    if (armorPopDesc) armorPopDesc.textContent = part.text;
    if (revealPopover) showArmorPopover(index);
  }

  armorButtons.forEach((el) => {
    const idx = Number(el.dataset.armorIndex);
    el.addEventListener('click', () => activateArmorPart(idx, true));
    el.addEventListener('mouseenter', () => activateArmorPart(idx, false));
  });

  armorPins.forEach((pin) => {
    const idx = Number(pin.dataset.armorIndex);
    pin.addEventListener('mouseenter', () => activateArmorPart(idx, true));
    pin.addEventListener('focus', () => activateArmorPart(idx, true));
    pin.addEventListener('click', () => activateArmorPart(idx, true));
  });

  if (armorStage) {
    armorStage.addEventListener('mouseleave', hideArmorPopover);
  }

  $('#armorPrevBtn')?.addEventListener('click', () => {
    const prev = activeArmorIndex <= 1 ? 8 : activeArmorIndex - 1;
    activateArmorPart(prev, true);
  });

  $('#armorNextBtn')?.addEventListener('click', () => {
    const next = activeArmorIndex >= 8 ? 1 : activeArmorIndex + 1;
    activateArmorPart(next, true);
  });

  armorZoneBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const zone = btn.dataset.armorZone;
      armorZoneBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      [...armorButtons, ...armorPins].forEach((el) => {
        const match = zone === 'all' || el.dataset.zoneGroup === zone;
        el.classList.toggle('is-dimmed', !match);
      });
      if (zone === 'head' && ![1, 2, 5, 6].includes(activeArmorIndex)) activateArmorPart(1, false);
      if (zone === 'body' && ![3, 4, 7, 8].includes(activeArmorIndex)) activateArmorPart(3, false);
    });
  });

  $('#battleAddKabutoBtn')?.addEventListener('click', () => {
    addToBag('samurai-helmet', 1, 'Kabuto Helmet', 524.95, 'assets/images/collector-kabuto.jpg');
    openBag();
  });

  activateArmorPart(1, false);

  /* ------------------------------------------------------------------------
     Samurai Helmet PDP Controls (Section 13 — 5 Distinct Variant Images)
     ------------------------------------------------------------------------ */
  const kabutoButtons = $$('.kabuto-thumb-btn');
  const helmetPriceEl = $('.helmet-price-row .price-current');
  const helmetEditionTag = $('#helmetEditionTag');
  const helmetSpotlightTitle = $('#helmetSpotlightTitle');
  const helmetQtyVal = $('#helmetQtyVal');
  const helmetBtnTotal = $('#helmetBtnTotal');
  const helmetStageImg = $('#helmetStageImg');
  const helmetSpecConst = $('#helmetSpecConst');
  const helmetSpecFinish = $('#helmetSpecFinish');
  const helmetSpecPack = $('#helmetSpecPack');
  let helmetQty = 1;

  function syncHelmetTotals() {
    if (helmetQtyVal) helmetQtyVal.textContent = String(helmetQty);
    if (helmetBtnTotal) {
      helmetBtnTotal.textContent = formatMoney(selectedHelmetVariant.price * helmetQty);
    }
  }

  kabutoButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      kabutoButtons.forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      const nextImg = btn.dataset.stageImg || 'assets/images/collector-kabuto.jpg';
      selectedHelmetVariant = {
        variant: btn.dataset.variant,
        price: Number(btn.dataset.price),
        image: nextImg
      };
      if (helmetPriceEl) {
        helmetPriceEl.textContent = formatMoney(selectedHelmetVariant.price);
      }
      if (helmetEditionTag) {
        helmetEditionTag.textContent = `EDITION: ${selectedHelmetVariant.variant.toUpperCase()}`;
      }
      if (helmetSpotlightTitle) {
        helmetSpotlightTitle.textContent = `${selectedHelmetVariant.variant.toUpperCase()} — ${formatMoney(selectedHelmetVariant.price)}`;
      }
      if (helmetSpecConst && btn.dataset.construction) helmetSpecConst.textContent = btn.dataset.construction;
      if (helmetSpecFinish && btn.dataset.finish) helmetSpecFinish.textContent = btn.dataset.finish;
      if (helmetSpecPack && btn.dataset.packaging) helmetSpecPack.textContent = btn.dataset.packaging;
      if (helmetStageImg) {
        helmetStageImg.classList.add('is-switching');
        setTimeout(() => {
          helmetStageImg.src = nextImg;
          helmetStageImg.alt = `${selectedHelmetVariant.variant} Japanese collector armor piece`;
          helmetStageImg.classList.remove('is-switching');
        }, 120);
      }
      syncHelmetTotals();
    });
  });

  $('#helmetQtyMinus')?.addEventListener('click', () => {
    if (helmetQty > 1) {
      helmetQty -= 1;
      syncHelmetTotals();
    }
  });

  $('#helmetQtyPlus')?.addEventListener('click', () => {
    if (helmetQty < 10) {
      helmetQty += 1;
      syncHelmetTotals();
    }
  });

  $('#helmetAddToBagBtn')?.addEventListener('click', () => {
    addToBag('samurai-helmet', helmetQty, selectedHelmetVariant.variant, selectedHelmetVariant.price, selectedHelmetVariant.image);
    openBag();
  });

  syncHelmetTotals();

  $$('.accordion-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const expanded = trigger.getAttribute('aria-expanded') === 'true';
      const panel = trigger.nextElementSibling;
      trigger.setAttribute('aria-expanded', String(!expanded));
      if (panel) panel.hidden = expanded;
    });
  });

  /* ------------------------------------------------------------------------
     Search Overlay
     ------------------------------------------------------------------------ */
  const searchBackdrop = $('#searchBackdrop');
  const searchInput = $('#searchInput');
  const searchResults = $('#searchResults');

  function renderSearchResults(query = '') {
    if (!searchResults) return;
    const q = query.trim().toLowerCase();
    const list = Object.values(PRODUCTS).filter((p) => {
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    }).slice(0, 6);

    if (list.length === 0) {
      searchResults.innerHTML = '<p style="font-size:.85rem;color:#5C5850;">No pieces found matching that term.</p>';
      return;
    }

    searchResults.innerHTML = list.map((p) => `
      <button type="button" class="search-result-row" data-search-id="${p.id}">
        <img src="${p.image}" alt="${p.title}">
        <div>
          <strong>${p.title}</strong>
          <small style="color:#5C5850;">${p.category} &bull; ${formatMoney(p.price)}</small>
        </div>
      </button>
    `).join('');
  }

  $('#openSearchBtn')?.addEventListener('click', () => {
    if (!searchBackdrop) return;
    searchBackdrop.hidden = false;
    renderSearchResults('');
    setTimeout(() => searchInput?.focus(), 40);
  });

  $('#closeSearchBtn')?.addEventListener('click', () => {
    if (searchBackdrop) searchBackdrop.hidden = true;
  });

  searchBackdrop?.addEventListener('click', (e) => {
    if (e.target === searchBackdrop) searchBackdrop.hidden = true;
  });

  searchInput?.addEventListener('input', (e) => renderSearchResults(e.target.value));

  searchResults?.addEventListener('click', (e) => {
    const row = e.target.closest('[data-search-id]');
    if (!row) return;
    searchBackdrop.hidden = true;
    openQuickView(row.dataset.searchId);
  });

  /* ------------------------------------------------------------------------
     Secondary Action Modals (Visit, About, Contact, Subscriptions, Account)
     ------------------------------------------------------------------------ */
  $('#bookVisitBtn')?.addEventListener('click', () => {
    openCustomModal(`
      <div class="quick-view-meta">
        <h2 id="modalTitle">BOOK A SHOWROOM VISIT</h2>
        <p>Experience SHADOW craftsmanship in person at our Kyoto Atelier or Tokyo Showroom.</p>
        <form class="form-stack" id="visitForm">
          <input type="text" required placeholder="Your Name">
          <input type="email" required placeholder="Email Address">
          <input type="date" required>
          <button type="submit" class="btn btn-dark btn-full">CONFIRM APPOINTMENT</button>
        </form>
      </div>
    `);
    $('#visitForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      closeModal();
      showToast('Your showroom appointment request has been confirmed.');
    });
  });

  $('#aboutStoryBtn')?.addEventListener('click', () => {
    openCustomModal(`
      <div class="quick-view-meta">
        <h2 id="modalTitle">THE SHADOW ATELIER</h2>
        <p>Founded to bridge historic Japanese workshops with contemporary living spaces, SHADOW partners directly with ceramicists in Tokoname, swordsmiths in Seki, and kimono tailors in Kyoto.</p>
        <p>Every vessel, textile, and blade is vetted for material authenticity and shipped directly to collectors worldwide.</p>
        <button type="button" class="btn btn-dark" id="storyClose">EXPLORE COLLECTION</button>
      </div>
    `);
    $('#storyClose')?.addEventListener('click', closeModal);
  });

  $('#getInTouchBtn')?.addEventListener('click', () => {
    openCustomModal(`
      <div class="quick-view-meta">
        <h2 id="modalTitle">GET IN TOUCH</h2>
        <p>Looking for custom Koinobori sizing, architectural display advice, or bulk cultural event orders?</p>
        <form class="form-stack" id="contactForm">
          <input type="text" required placeholder="Your Name">
          <input type="email" required placeholder="Email Address">
          <textarea rows="3" required placeholder="Tell us about your project or inquiry..."></textarea>
          <button type="submit" class="btn btn-dark btn-full">SEND MESSAGE</button>
        </form>
      </div>
    `);
    $('#contactForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      closeModal();
      showToast('Message sent! Our Kyoto curation team will reply within 24 hours.');
    });
  });

  $('#subscriptionsBtn')?.addEventListener('click', () => {
    openCustomModal(`
      <div class="quick-view-meta">
        <h2 id="modalTitle">COLLECTOR SWORD SUBSCRIPTIONS</h2>
        <p>Receive quarterly hand-forged blade care kits, collector certificates, early access to tamahagane releases, and private virtual smithing sessions.</p>
        <button type="button" class="btn btn-dark" id="subJoinBtn">JOIN WAITLIST ($29/MO)</button>
      </div>
    `);
    $('#subJoinBtn')?.addEventListener('click', () => {
      closeModal();
      showToast('Subscribed to SHADOW Collector Waitlist.');
    });
  });

  $('#openAccountBtn')?.addEventListener('click', () => {
    openCustomModal(`
      <div class="quick-view-meta">
        <h2 id="modalTitle">MEMBER ACCOUNT</h2>
        <p>Sign in to view your saved pieces, armor certification numbers, and worldwide shipment tracking.</p>
        <form class="form-stack" id="accountForm">
          <input type="email" required placeholder="Email Address">
          <input type="password" required placeholder="Password">
          <button type="submit" class="btn btn-dark btn-full">SIGN IN</button>
        </form>
      </div>
    `);
    $('#accountForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      closeModal();
      showToast('Welcome back to SHADOW.');
    });
  });

  $$('.info-modal-link').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const topic = INFO_TOPICS[link.dataset.topic];
      if (!topic) return;
      openCustomModal(`
        <div class="quick-view-meta">
          <h2 id="modalTitle">${topic.title}</h2>
          <p>${topic.body}</p>
          <button type="button" class="btn btn-dark" id="infoClose">CLOSE</button>
        </div>
      `);
      $('#infoClose')?.addEventListener('click', closeModal);
    });
  });

  /* Footer Heritage Pillar Dots & Enhanced Footer Actions */
  const footerDots = $$('.footer-dot');
  const footerPillarCaption = $('#footerPillarCaption');
  footerDots.forEach((dot) => {
    dot.addEventListener('click', () => {
      footerDots.forEach((d) => d.classList.remove('is-active'));
      dot.classList.add('is-active');
      const msg = PILLAR_MESSAGES[Number(dot.dataset.pillar)] || PILLAR_MESSAGES[0];
      if (footerPillarCaption) footerPillarCaption.textContent = msg;
      showToast(msg);
    });
  });

  $('#footerVisitBtn')?.addEventListener('click', () => {
    $('#bookVisitBtn')?.click();
  });

  $('#bannerVisitBtn')?.addEventListener('click', () => {
    $('#bookVisitBtn')?.click();
  });

  /* ------------------------------------------------------------------------
     Kimono Dress Couture Collection (Section 9B)
     ------------------------------------------------------------------------ */
  const dressFilterBtns = $$('.dress-filter-btn');
  const dressCards = $$('.dress-card');
  const kimonoPairGrid = $('#kimonoPairGrid');

  dressFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.dressFilter;
      dressFilterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      dressCards.forEach((card) => {
        const match = target === 'all' || card.dataset.dressType === target;
        card.classList.toggle('is-filtered-out', !match);
      });
      if (kimonoPairGrid) {
        const visiblePairCount = $$('.dress-card:not(.is-filtered-out)', kimonoPairGrid).length;
        kimonoPairGrid.classList.toggle('is-single-visible', visiblePairCount === 1);
      }
      if (window.ScrollTrigger) window.ScrollTrigger.refresh();
    });
  });

  $$('.dress-size-row').forEach((row) => {
    const pills = $$('.size-pill', row);
    pills.forEach((pill) => {
      pill.addEventListener('click', () => {
        pills.forEach((p) => p.classList.remove('is-selected'));
        pill.classList.add('is-selected');
      });
    });
  });

  $$('.dress-obi-row').forEach((row) => {
    const pills = $$('.obi-pill', row);
    pills.forEach((pill) => {
      pill.addEventListener('click', () => {
        pills.forEach((p) => p.classList.remove('is-selected'));
        pill.classList.add('is-selected');
      });
    });
  });

  $$('.dress-add-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.dress-card');
      const selectedSize = card ? ($('.size-pill.is-selected', card)?.dataset.size || 'M') : 'M';
      const selectedObi = card ? $('.obi-pill.is-selected', card)?.dataset.obi : '';
      const variant = selectedObi ? `Size ${selectedSize} • ${selectedObi}` : `Size ${selectedSize}`;
      addToBag(btn.dataset.productId, 1, variant);
    });
  });

  $('#kimonoSizeGuideBtn')?.addEventListener('click', () => {
    openCustomModal(`
      <div class="quick-view-meta">
        <h2 id="modalTitle">KYOTO TAILORING &amp; SIZE GUIDE</h2>
        <p>Traditional kimono silhouettes drape smoothly across varied frames via adjustable koshihimo waist tying and complimentary Nishijin obi sashes.</p>
        <dl class="sword-specs" style="background:#EAE5DA;border-color:rgba(36,36,36,0.14);color:#242424;margin-bottom:16px;">
          <div><dt style="color:#9A5518;">SIZE S (150–160 CM)</dt><dd style="color:#242424;">Sleeve Span 65 cm &bull; Length 158 cm</dd></div>
          <div><dt style="color:#9A5518;">SIZE M (158–168 CM)</dt><dd style="color:#242424;">Sleeve Span 68 cm &bull; Length 164 cm</dd></div>
          <div><dt style="color:#9A5518;">SIZE L (166–176 CM)</dt><dd style="color:#242424;">Sleeve Span 71 cm &bull; Length 170 cm</dd></div>
          <div><dt style="color:#9A5518;">INCLUDED OBI FIT</dt><dd style="color:#242424;">Pre-shaped &amp; classic 420 cm tie included</dd></div>
        </dl>
        <button type="button" class="btn btn-dark" id="kimonoGuideClose">CLOSE GUIDE</button>
      </div>
    `);
    $('#kimonoGuideClose')?.addEventListener('click', closeModal);
  });

  /* ------------------------------------------------------------------------
     Men's Kimono & Hakama Collection (Section 9C)
     ------------------------------------------------------------------------ */
  const mensFilterBtns = $$('.mens-filter-btn');
  const mensCards = $$('.mens-card');
  const mensPairGrid = $('#mensPairGrid');

  mensFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.mensFilter;
      mensFilterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      mensCards.forEach((card) => {
        const match = target === 'all' || card.dataset.mensType === target;
        card.classList.toggle('is-filtered-out', !match);
      });
      if (mensPairGrid) {
        const visibleMensPair = $$('.mens-card:not(.is-filtered-out)', mensPairGrid).length;
        mensPairGrid.classList.toggle('is-single-visible', visibleMensPair === 1);
      }
      if (window.ScrollTrigger) window.ScrollTrigger.refresh();
    });
  });

  $$('.mens-add-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.mens-card');
      const selectedSize = card ? ($('.size-pill.is-selected', card)?.dataset.size || 'L') : 'L';
      const selectedFinish = card ? $('.obi-pill.is-selected', card)?.dataset.obi : '';
      const variant = selectedFinish ? `Size ${selectedSize} • ${selectedFinish}` : `Size ${selectedSize}`;
      addToBag(btn.dataset.productId, 1, variant);
    });
  });

  /* ------------------------------------------------------------------------
     Kyoto Craft Sanctuary Guild Switcher (Section 15)
     ------------------------------------------------------------------------ */
  const KYOTO_GUILDS = {
    kilns: {
      index: '01 / 04',
      region: 'UJI & TOKONAME',
      discipline: 'CERAMIC & TEA VESSELS',
      title: 'ANAGAMA KILN MASTERS',
      desc: 'Mineral-rich Shigaraki and Tokoname clays thrown by hand and wood-fired for seventy-two hours to seal warm natural ash glaze.',
      spec: '1,260°C REDUCTION FIRING',
      href: '#bestsellers',
      linkText: 'VIEW LIVINGWARE \u2192',
      image: 'assets/images/product-kyusu.jpg',
      alt: 'Hand-thrown Tokoname reduction-fired clay kyusu teapot'
    },
    silks: {
      index: '02 / 04',
      region: 'NISHIJIN • KYOTO',
      discipline: 'WOVEN SILK & TAILORING',
      title: 'NISHIJIN TEXTILE LOOMS',
      desc: 'Shuttle-woven chirimen silk crepe and plant-vat dyed ceremonial hakama crafted with yarn-dyed brocade obi motifs.',
      spec: 'JACQUARD SHUTTLE SILK',
      href: '#kimono-dresses',
      linkText: 'EXPLORE SILK DRESSES \u2192',
      image: 'assets/images/kimono-furisode.jpg',
      alt: 'Crimson woven Kyoto silk kimono with floral embroidery'
    },
    forges: {
      index: '03 / 04',
      region: 'SEKI • GIFU GUILD',
      discipline: 'FOLDED STEEL & ARMOR',
      title: 'TAMAHAGANE FORGE HEARTH',
      desc: 'Twelve-fold river-sand steel differentially hardened in pine charcoal and clay-tempered for razor hamon balance.',
      spec: '12-FOLD CLAD BLADE STEEL',
      href: '#swords',
      linkText: 'INSPECT FORGED BLADES \u2192',
      image: 'assets/images/sword-tachi-real.jpg',
      alt: 'Hand-forged folded steel tachi katana blade'
    },
    sound: {
      index: '04 / 04',
      region: 'ASAKUSA • KYOTO',
      discipline: 'ACOUSTIC LUTHIERY',
      title: 'KEYAKI DRUM & WIND ATELIER',
      desc: 'Seasoned zelkova timber shells, tensioned rawhide heads, and harvest-cured bamboo pitched for concert hall resonance.',
      spec: 'AGE-CURED KEYAKI HEARTWOOD',
      href: '#instruments',
      linkText: 'AUDITION INSTRUMENTS \u2192',
      image: 'assets/images/inst-taiko.jpg',
      alt: 'Hand-carved keyaki wood Nagado-daiko taiko drum'
    }
  };

  const kyotoGuildBtns = $$('.kyoto-guild-btn');
  const kyotoGuildStage = $('#kyotoGuildStage');
  let kyotoSwitchTimer = null;

  function selectKyotoGuild(guildKey) {
    const data = KYOTO_GUILDS[guildKey];
    if (!data) return;

    kyotoGuildBtns.forEach((btn) => {
      const active = btn.dataset.guild === guildKey;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    const applyUpdate = () => {
      if ($('#kyotoGuildIndex')) $('#kyotoGuildIndex').textContent = data.index;
      if ($('#kyotoGuildRegion')) $('#kyotoGuildRegion').textContent = data.region;
      if ($('#kyotoGuildDiscipline')) $('#kyotoGuildDiscipline').textContent = data.discipline;
      if ($('#kyotoGuildTitle')) $('#kyotoGuildTitle').textContent = data.title;
      if ($('#kyotoGuildDesc')) $('#kyotoGuildDesc').textContent = data.desc;
      if ($('#kyotoGuildSpec')) $('#kyotoGuildSpec').textContent = data.spec;

      const link = $('#kyotoGuildLink');
      if (link) {
        link.href = data.href;
        link.textContent = data.linkText;
      }

      const img = $('#kyotoGuildImg');
      if (img) {
        img.src = data.image;
        img.alt = data.alt;
      }
      kyotoGuildStage?.classList.remove('is-switching');
    };

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !kyotoGuildStage) {
      applyUpdate();
      return;
    }

    kyotoGuildStage.classList.add('is-switching');
    clearTimeout(kyotoSwitchTimer);
    kyotoSwitchTimer = setTimeout(applyUpdate, 140);
  }

  kyotoGuildBtns.forEach((btn) => {
    btn.addEventListener('click', () => selectKyotoGuild(btn.dataset.guild));
  });

  /* ------------------------------------------------------------------------
     Traditional Japanese Archery Bow Used in Kyudo (Section 14B)
     ------------------------------------------------------------------------ */
  const KYUDO_VIEWS = {
    full: {
      hint: 'FULL BOW PROFILE',
      img: 'assets/images/kyudo-yumi-main.jpg',
      alt: 'Braced asymmetric Japanese smoked bamboo Kyudo Yumi longbow with indigo deerskin grip and two goose-feather bamboo Ya arrows',
      hud: '01 UPPER LIMB — Longer 2/3 smoked bamboo arc stores smooth draw tension without hand shock.',
      pin: '1'
    },
    limb: {
      hint: 'UPPER RECURVE LIMB (URA-HAZU)',
      img: 'assets/images/kyudo-detail-limb.jpg',
      alt: 'Close-up of upper caramelized split-bamboo Yumi limb tip wrapped in rattan over charred cedar planks',
      hud: 'UPPER LIMB — Seven-strip laminated madake bamboo reinforced with double cane rattan node bindings.',
      pin: '1'
    },
    grip: {
      hint: 'ASYMMETRIC NIGIRI GRIP (1/3 OFFSET)',
      img: 'assets/images/kyudo-detail-grip.jpg',
      alt: 'Close-up of indigo deerskin leather Nigiri grip set at the lower third of the Japanese Yumi bow',
      hud: '02 NIGIRI GRIP — Offset one-third up from the bottom tip to guide natural yugaeri rotational release.',
      pin: '2'
    },
    arrows: {
      hint: 'FEATHER FLETCHED TAKE-YA ARROWS',
      img: 'assets/images/kyudo-detail-arrows.jpg',
      alt: 'Pair of natural barred goose-feather fletched bamboo Kyudo Ya arrows on dark stone plinth',
      hud: '03 FLETCHED YA — Matched pair of balanced bamboo shafts fletched in opposing Haya & Otoya feathers.',
      pin: '3'
    }
  };

  const KYUDO_PIN_NOTES = {
    '1': '01 UPPER LIMB — Longer 2/3 smoked bamboo arc stores smooth draw tension without hand shock.',
    '2': '02 NIGIRI GRIP — Offset one-third up from the bottom tip to guide natural yugaeri rotational release.',
    '3': '03 FLETCHED YA — Matched pair of balanced bamboo shafts fletched in opposing Haya & Otoya feathers.'
  };

  const kyudoStageImg = $('#kyudoStageImg');
  const kyudoPinsLayer = $('#kyudoPinsLayer');
  const kyudoStageHudText = $('#kyudoStageHudText');
  const kyudoViewHint = $('#kyudoViewHint');
  const kyudoViewBtns = $$('.kyudo-view-btn');
  const kyudoPins = $$('.kyudo-pin');
  const kyudoWeightBtns = $$('.kyudo-weight-btn');
  const kyudoGripBtns = $$('.kyudo-grip-btn');
  const kyudoPriceDisplay = $('#kyudoPriceDisplay');
  const kyudoAddBagBtn = $('#kyudoAddBagBtn');
  let kyudoWeight = '15 KG';
  let kyudoGrip = 'Indigo Deerskin';
  let kyudoPrice = 740.00;
  let kyudoSwitchTimer = null;

  function setActiveKyudoPin(pinId) {
    kyudoPins.forEach((pin) => pin.classList.toggle('is-active', pin.dataset.kyudoPin === pinId));
    if (kyudoStageHudText && KYUDO_PIN_NOTES[pinId]) {
      kyudoStageHudText.textContent = KYUDO_PIN_NOTES[pinId];
    }
  }

  kyudoPins.forEach((pin) => {
    const activate = () => setActiveKyudoPin(pin.dataset.kyudoPin);
    pin.addEventListener('mouseenter', activate);
    pin.addEventListener('focus', activate);
    pin.addEventListener('click', activate);
  });

  kyudoViewBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const view = KYUDO_VIEWS[btn.dataset.kyudoView];
      if (!view) return;
      kyudoViewBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      if (kyudoViewHint) kyudoViewHint.textContent = view.hint;
      if (kyudoStageHudText) kyudoStageHudText.textContent = view.hud;
      kyudoPins.forEach((p) => p.classList.toggle('is-active', p.dataset.kyudoPin === view.pin));
      kyudoPinsLayer?.classList.toggle('is-macro-view', btn.dataset.kyudoView !== 'full');

      if (kyudoStageImg) {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          kyudoStageImg.src = view.img;
          kyudoStageImg.alt = view.alt;
        } else {
          kyudoStageImg.classList.add('is-switching');
          clearTimeout(kyudoSwitchTimer);
          kyudoSwitchTimer = setTimeout(() => {
            kyudoStageImg.src = view.img;
            kyudoStageImg.alt = view.alt;
            kyudoStageImg.classList.remove('is-switching');
          }, 120);
        }
      }
    });
  });

  kyudoWeightBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      kyudoWeightBtns.forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      kyudoWeight = btn.dataset.weight || '15 KG';
      kyudoPrice = Number(btn.dataset.price || 740);
      if (kyudoPriceDisplay) kyudoPriceDisplay.textContent = formatMoney(kyudoPrice);
      if (kyudoAddBagBtn) kyudoAddBagBtn.textContent = `ADD YUMI BOW TO BAG \u2022 ${formatMoney(kyudoPrice)}`;
    });
  });

  kyudoGripBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      kyudoGripBtns.forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      kyudoGrip = btn.dataset.grip || 'Indigo Deerskin';
    });
  });

  kyudoAddBagBtn?.addEventListener('click', () => {
    addToBag('kyudo-yumi', 1, `${kyudoWeight} Draw \u2022 ${kyudoGrip}`, kyudoPrice, 'assets/images/kyudo-yumi-main.jpg');
  });

  $('#newsletterForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = $('#newsletterEmail');
    if (!input || !input.value.trim()) return;
    input.value = '';
    showToast('Welcome to the SHADOW Atelier Dispatch.');
  });

  /* ------------------------------------------------------------------------
     Section 14: Japanese Musical Instruments (Filtering & Web Audio)
     ------------------------------------------------------------------------ */
  const filterBtns = $$('.inst-filter-btn');
  const instrumentNodes = $$('[data-inst-family]');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const family = btn.dataset.instFilter;
      filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      instrumentNodes.forEach((node) => {
        const match = family === 'all' || node.dataset.instFamily === family;
        node.classList.toggle('is-filtered-out', !match);
      });
      if (window.ScrollTrigger) window.ScrollTrigger.refresh();
    });
  });

  let audioCtx = null;
  let clearAudioTimer = null;

  function ensureAudioContext() {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return null;
    if (!audioCtx) audioCtx = new AudioCtor();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    return audioCtx;
  }

  function playPluck(ctx, freq, startOffset, duration, gainPeak = 0.16, type = 'triangle') {
    const t = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const harmonic = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    harmonic.type = 'sine';
    harmonic.frequency.setValueAtTime(freq * 2, t);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2400, t);
    filter.frequency.exponentialRampToValueAtTime(420, t + duration);

    gain.gain.setValueAtTime(0.001, t);
    gain.gain.linearRampToValueAtTime(gainPeak, t + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0008, t + duration);

    osc.connect(filter);
    harmonic.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(t);
    harmonic.start(t);
    osc.stop(t + duration + 0.02);
    harmonic.stop(t + duration + 0.02);
  }

  function playJapaneseInstrument(kind, triggerBtn) {
    const statusPill = $('#soundStatusPill');
    const statusText = $('#soundStatusText');
    $$('.listen-btn').forEach((b) => b.classList.remove('is-playing'));
    triggerBtn?.classList.add('is-playing');
    statusPill?.classList.add('is-playing');

    const labels = {
      shamisen: 'NOW PLAYING: TSUGARU SHAMISEN (IN-SEN TUNING)',
      koto: 'NOW PLAYING: 13-STRING KOTO (HIRAJOSHI ARPEGGIO)',
      shakuhachi: 'NOW PLAYING: MADAKE SHAKUHACHI (MEDITATIVE D)',
      taiko: 'NOW PLAYING: NAGADO-DAIKO RESONANT STRIKE'
    };
    if (statusText) statusText.textContent = labels[kind] || 'PLAYING INSTRUMENT PREVIEW';

    const ctx = ensureAudioContext();
    let totalMs = 1500;

    if (ctx) {
      if (kind === 'shamisen') {
        [329.63, 349.23, 440, 493.88, 659.25].forEach((f, i) => {
          playPluck(ctx, f, i * 0.19, 0.55, 0.14, 'sawtooth');
        });
        totalMs = 1450;
      } else if (kind === 'koto') {
        [293.66, 311.13, 392, 440, 466.16, 587.33, 622.25].forEach((f, i) => {
          playPluck(ctx, f, i * 0.16, 1.15, 0.13, 'triangle');
        });
        totalMs = 1950;
      } else if (kind === 'shakuhachi') {
        const notes = [293.66, 349.23, 392.0];
        notes.forEach((f, i) => {
          const t = ctx.currentTime + i * 0.65;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(f * 0.96, t);
          osc.frequency.linearRampToValueAtTime(f, t + 0.14);
          gain.gain.setValueAtTime(0.001, t);
          gain.gain.linearRampToValueAtTime(0.14, t + 0.18);
          gain.gain.exponentialRampToValueAtTime(0.001, t + 0.62);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(t);
          osc.stop(t + 0.65);
        });
        totalMs = 2050;
      } else if (kind === 'taiko') {
        const taikoCard = $('.taiko-spotlight');
        taikoCard?.classList.add('is-striking');
        setTimeout(() => taikoCard?.classList.remove('is-striking'), 360);

        [0, 0.38].forEach((offset) => {
          const t = ctx.currentTime + offset;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(124, t);
          osc.frequency.exponentialRampToValueAtTime(44, t + 0.42);
          gain.gain.setValueAtTime(0.001, t);
          gain.gain.linearRampToValueAtTime(0.36, t + 0.015);
          gain.gain.exponentialRampToValueAtTime(0.001, t + 0.68);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(t);
          osc.stop(t + 0.72);
        });
        totalMs = 1150;
      }
    }

    clearTimeout(clearAudioTimer);
    clearAudioTimer = setTimeout(() => {
      $$('.listen-btn').forEach((b) => b.classList.remove('is-playing'));
      statusPill?.classList.remove('is-playing');
      if (statusText) statusText.textContent = 'TAP LISTEN TO AUDITION WAGAKKI RESONANCE';
    }, totalMs);
  }

  $$('.listen-btn').forEach((btn) => {
    btn.addEventListener('click', () => playJapaneseInstrument(btn.dataset.sound, btn));
  });

  /* ------------------------------------------------------------------------
     GSAP + ScrollTrigger Motion Choreography (guarded by matchMedia)
     ------------------------------------------------------------------------ */
  function initMotion() {
    if (!window.gsap || !window.ScrollTrigger) return;
    const { gsap, ScrollTrigger } = window;
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // Hero entrance choreography
      gsap.from('.hero-title span', {
        y: 36,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity'
      });

      gsap.from('.hero-eyebrow, .hero-copy, .hero-cta-row, .hero-pillar-chip', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        delay: 0.2,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity'
      });

      // Subtle scrubbed depth parallax
      gsap.to('.hero-media img', {
        yPercent: 8,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 1
        }
      });

      gsap.from('.samurai-spirit-figure img', {
        yPercent: 2.5,
        ease: 'none',
        scrollTrigger: {
          trigger: '.samurai-spirit-section',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1
        }
      });

      gsap.fromTo(
        '#kyoto-banner .pre-footer-img',
        { yPercent: -5, scale: 1.09 },
        {
          yPercent: 5,
          scale: 1.09,
          ease: 'none',
          scrollTrigger: {
            trigger: '#kyoto-banner',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1
          }
        }
      );

      // Staggered editorial card groups
      const staggerGroups = [
        '.cards-grid-3 .product-card',
        '.cards-grid-3 .category-card',
        '.kimono-dress-grid .dress-card',
        '.mens-couture-grid .mens-card',
        '.instruments-grid .instrument-card',
        '.kyudo-view-grid .kyudo-view-btn',
        '.kyudo-spec-grid .kyudo-spec-tile',
        '.kyoto-metrics-row .kyoto-metric',
        '.kimono-top-row .kimono-stage-card',
        '.kimono-top-row .kimono-atelier-box',
        '.samurai-specs-row .samurai-spec-tile',
        '.swords-cards-column .glass-sword-card'
      ];

      staggerGroups.forEach((selector) => {
        const els = $$(selector);
        if (!els.length) return;
        gsap.from(els, {
          y: 28,
          opacity: 0,
          duration: 0.68,
          stagger: 0.09,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: els[0].parentElement,
            start: 'top 92%',
            fastScrollEnd: true,
            once: true
          }
        });
      });

      // Spotlight & Footer cards
      ['.split-feature', '.taiko-spotlight', '.turnaround-wide-card', '.battle-shell', '.helmet-studio-shell', '.kyudo-studio-shell', '.pre-footer-card', '.kyoto-guild-dock', '.footer-newsletter-card'].forEach((sel) => {
        $$(sel).forEach((el) => {
          gsap.from(el, {
            y: 26,
            opacity: 0,
            duration: 0.72,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 92%',
              fastScrollEnd: true,
              once: true
            }
          });
        });
      });
    });
  }

  /* Escape key closes overlays */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeBag();
      closeModal();
      if (searchBackdrop) searchBackdrop.hidden = true;
    }
  });

  renderBag();
  renderKoinoboriCarousel();
  initMotion();
})();
