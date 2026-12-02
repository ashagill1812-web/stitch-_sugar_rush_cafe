import { hashPassword } from '../utils/password.js';
import { db, initializeSchema } from './database.js';

const IMAGES = {
  heroSpread:
    'https://lh3.googleusercontent.com/aida/ALJJyrAnEgRNmq195h4Uy9t178IjFfd0EX_uBG03OKtXOwmWWWHGPW2AFvl4znxVUaIZHPj3M-OAL4Ri9zn9c0me41NqQbQEn0guCrAyyhLsO-PytoiBRcoBphrxWTXqbFInO6R9rW2dJjDZ5sxTtgitHxJg7zBK6mpajuHl8Ui705BynEpd9EAdXGejmwhbVSIw0NcOlD2eUTD6aUQufBse9J9xZENlBUpqiE3TBUn39TGDymYZFrpv9hvs',
  shortcake:
    'https://lh3.googleusercontent.com/aida/ALJJyrACS4a08okxTuIvJhWR7pLyCGg6MgOWXIbyGwEx0-jc4aB0YXeHMTZXFRu9ryNfxpwQc6fUoLhj30bDB18Iecc9yx4RxpuMSDvkv2rJn01kqNz6RugKnfYmPTePWniUO5c7tmY3AK67TrDT_-5raJ0j9boyiF3O88sX89JehNPdy68dloKoUzJaS0KRuQT879L-4NrU66QoCeQ23PbCAmYivyMKP_Y5e3nUlUf0KHFJLaco2g',
  cupcake:
    'https://lh3.googleusercontent.com/aida/ALJJyrD2EW2-0dKJaXnbJ0LJpYkvxX43CvCgkMDBCfVNnlbzP-ZkRvCUed4-hVmh4L8K5HcHHd0K9Zrquimvi32fs66MXO7T394XOUB9WyjgaQv0ngpMrKkABoTc9picxZFpA7GXTjXUMw-yf0DmtS8sIkObsOXNgYcj0a2yUwp0MjtstPOl-XSssgBql36mLHZNptGHCFGRaJMydiAgGcqIClUqz1qKbWLlK2BqfwEfVJqbShTJItW9Jw',
  waffle:
    'https://lh3.googleusercontent.com/aida/ALJJyrD2oB1mYGh0shY5ibR352Rk5poJ9pE-oRPUCred0CkKghmte8RAU0N2UAEYrCchudNEqkgK80knfKFjR71Q3VvLdgLXBRJ49vreGF8kLJfckfzLqkldMdlfb5l3zspBreIZCp4yZPKuilb3-YqesTaD3eVYiO_uvkVu0zVWdL4NBsvf4KCl622enW1QayMF22ylU91mpSiTHFdDHiKnnGYvMAzoVaXZbBLQRDLL-Yc7eAGVwiS1',
  pancake:
    'https://lh3.googleusercontent.com/aida/ALJJyrBjy7miPoJQgVwj7TWHoXRTQceMXEcDyCXNz21chFu7Cy6pExTz8r0oxEbTlDEhE2yNrP2EDHxNheJeAxkm8ocMsN2hfXLBsgxeKF3QfXPWSjJ74KuYouZX28UugXWQvfNFDU5voKDvDcBNOKGfo2zj-6rEsVSnjkUWuiNpIwYp_qP8zdwcIJVrDY09F3UUx-fuD1-C32l6No1iaDT188TOaLaljTE_1V2Y3DJ7jPvnGEdBaffY2Q',
  milkshake:
    'https://lh3.googleusercontent.com/aida/ALJJyrBKMhobsDdGD3vE-LVu3T-AjObssqgW6tyqE0scDuinrljrd2CaUrDYPjwMQ9x2NHdWf5j5ln55CeJokimNQMzUJeLvxofPv_IAK7AXvwn8Yxwr74CQlHqdNE-3vmiSePqcCc4h0oA6Fn0LKeao_dEDF-QdLvvud5DyRh3vHx5bRWDiz16ecXHq_PymaMavhh_g5O7qMZx8s4TTkJWYPFG5-dJ0AS6YndMDgPVDnBfYiEgl-CReMewJ',
  coffee:
    'https://lh3.googleusercontent.com/aida/ALJJyrDsvtGomwDZbVrYE88SWFQ7zFIr0tAw6vOZeuLSpQLO95NysdsrGInhdWgVykm2W_2d0hKal4bzpCCHDn31eoHrwVoK2nTfK5_Vdtzp-qIGfubAG6xH8YI7ZJ8W38mxo6IkIowF3QAzZu9NyMBAC3sgBTXRHJ1c67AxwDJ-GUbXP26TNPjquz6Hg8O59pK32uceJVALahrsDNaEG70TCPEIIXYliFegMADYmdvyozx_moL33Us',
  donut:
    'https://lh3.googleusercontent.com/aida/ALJJyrDC7S0_KU7MtXLU-LrKlF0U9LBjMVaVLLjixa11ovvpDHqvlTFNLx7QRWzIANfm_ROcsN3dnSH9QiwxSo4PHtVPWntQby4fDsrxIZnilMQn6XM5jU2ehtkTu2SdqTz06_40Rzw1dcA1ru7IAFOk8YSo2qJBmL1OBiSCMceKjINnHXc0qI1h-ZuUBkiXAc6Dpz4QPcyf0SnV0kAuyFVfEVqhG09dk8DyWieBE6leLDoIxI_Z6w',
  gelato:
    'https://lh3.googleusercontent.com/aida/ALJJyrBbEf34O8gTRBrBZdNlBBf2lLBeKYxM97C3R9zUMe-vV37y9dr4CB_shtX_8SXxOry0ehf9P4x4miDBAd8S4H6jR3elJ2zE-jcNW_ZMNnmn2X204-19X1W3hz2hdwZYWm9Q6JjGeoGxVegcOJmqZeu97G4p5e0POJ14FCupRgmJSEsge_B4I-vxvA1gy1mTNDJ6hXPtLU_MqQfdXHBm39jHRmqjghqW_R3Y9mBumcLeJhemeOWNLQ',
  danish:
    'https://lh3.googleusercontent.com/aida/ALJJyrAaqbeQh2c-IlSCqxVKhKsmROFFZqtt_0sJBW_I1ntGg3RxGjyAlGSxObvBzTnQjbsssGwzNSySjs9qAq8nbEKGBxgqY2DmBNjmP1na-oyX2mAGTRn66LFUkaONvC0kM3RuDVcBpewvvYro4BTKTXoFmww03l7P7UBbgWTXVmUXXpSrmKMnnMD2ZDFY86GwIIv1RrKtAorfy469IUis7rqBpeTSSBbgD5KhE7Nw6zxk33s4FlalNQ',
  meeraAvatar:
    'https://lh3.googleusercontent.com/aida/ALJJyrBH3AHoIfD89EjApmeQr595AW0Lwm0mLNY0kRSgsM-wnaz0mjOQA60IBdVwjUOSI8tpmcgWGrOSPgO0G2b3DJW2Ivkdo6Er3UKabatTDdavz5XwQUXLRQQERTEA2KHokVH63E1zFEEf6p3ELF8wW9KmjMwyBINsdeTmKgUJ4cMvKrApfkV1e-IsYuu9sQG40zdQISI5USozZC4swzc0HEMkVkHlI1Z74vsZpE-mZ9mD_3VKGs9-Wm_nnQ',
  piping:
    'https://lh3.googleusercontent.com/aida/ALJJyrB3-rzXKs4dP7HFKvON09MtuYI0ZHAgYTKBbVwltj_a380xGYRwFhwEf92t4Z-OraIC_Ez-CEOjUsu5KD0EtMVEo8VoU_CvuEdC9ZQCny2p_-Di7cdk-en_ru7TelbqFaHSMAChrjTp3rdI-OpueDBd7y9v57p4kolnVAbP6lEJVWRh03KCDingRxEakKBOIHCfcrXNZT0BumBKb9eeyeWUwVVNL6YZZgAbOACy5_hcOkGuJ0Q',
  celebrationTable:
    'https://lh3.googleusercontent.com/aida/ALJJyrAV1q4z8FDxsCnQ2ZQA0kX_hukPOLOhSmT9cBveaMROy1vHW42PNYmOoogBJIiODSM5Z5ZFbrNJadRxbgc2AYMOB1_RxijIT6JcFY4XxW2RwfPyQ_mcgZkVHSICCV8fV5RAmemSL926rtw5TSobG0TaLFM_x4qtrf3fiUVd8REO7YBMfI5povjSimK0jk_uXqib7kBFEdZXwiKqSUfcQ1_H0Kb_6VIxJuPqXMk4oeLikd6qeReXwqRHo6gBNg',
  interior:
    'https://lh3.googleusercontent.com/aida/ALJJyrBU9mSWXjtuRCyrs_L_6vMAAvPHR7iapTJVigGEkTBNuy_n-nFhYN8NdR-nv_U9N5-NQ2xCHypp-GlxxastiTIMPfcJjfBRZsnnB2kezWayONYnNfUVHgqLam5DtEME1pk96mWF1Mz_5gAh0IVotn9aexcNFqAOmSTzsq3saMbDd0-iesF8kmffQ56HlnHFvMz2MfncNO8XVfiJOfqRqpin6_y2Nz3egvW2be2qr0spwDoEjm2OJlMT',
};

const SEED_PRODUCTS = [
  {
    id: 'strawberry-cream-shortcake',
    name: 'Strawberry Cream Shortcake',
    category: 'Cakes',
    price: 380,
    originalPrice: null,
    rating: 4.9,
    reviewCount: 184,
    shortDescription: 'Fluffy sponge, Mahabaleshwar berries & whipped cream.',
    fullDescription:
      'Three pillowy layers of Madagascar vanilla bean sponge soaked in rosewater syrup, generously frosted with lightly sweetened Chantilly cream and crowned with hand-picked Mahabaleshwar strawberries.',
    image: IMAGES.shortcake,
    alt: 'Strawberry Cream Shortcake',
    badge: 'Bestseller',
    badgeVariant: 'primary',
    isVeg: 1,
    isEggless: 1,
    isBestSeller: 1,
    isChefSpecial: 0,
    ingredients:
      'Unbleached pastry flour, organic fresh strawberries, dairy whipping cream, Madagascar vanilla extract, cane sugar, rosewater.',
    allergens: 'Contains dairy and wheat gluten. Prepared in a kitchen that handles tree nuts.',
    portionOptions: [
      { label: 'Single Slice', price: 380 },
      { label: '500g Cake', price: 950 },
      { label: '1kg Celebration', price: 1750 },
    ],
    addons: [
      { id: 'berry-compote', label: 'Extra Berry Compote', price: 60 },
      { id: 'white-choc', label: 'White Chocolate Drizzle', price: 45 },
    ],
  },
  {
    id: 'raspberry-swirl-cupcake',
    name: 'Raspberry Swirl Cupcake',
    category: 'Cupcakes',
    price: 190,
    originalPrice: null,
    rating: 4.9,
    reviewCount: 142,
    shortDescription: 'Vanilla bean sponge crowned with raspberry buttercream.',
    fullDescription:
      'Light vanilla crumb baked with real raspberry puree and piped high with silky Swiss meringue buttercream and freeze-dried berry dust.',
    image: IMAGES.cupcake,
    alt: 'Raspberry Swirl Cupcake',
    badge: '20% Off Box of 6',
    badgeVariant: 'tertiary',
    isVeg: 1,
    isEggless: 1,
    isBestSeller: 1,
    isChefSpecial: 0,
    ingredients: 'Pastry flour, cultured butter, fresh raspberries, vanilla bean paste, icing sugar, farm milk.',
    allergens: 'Contains dairy and wheat gluten.',
    portionOptions: [
      { label: 'Single Cupcake', price: 190 },
      { label: 'Box of 4', price: 720 },
      { label: 'Box of 6 (20% Off)', price: 920 },
    ],
    addons: [
      { id: 'berry-compote', label: 'Extra Berry Compote', price: 60 },
      { id: 'sprinkles', label: 'Edible Rose Petals & Pearls', price: 35 },
    ],
  },
  {
    id: 'berry-bliss-belgian-waffle',
    name: 'Berry Bliss Belgian Waffle',
    category: 'Waffles',
    price: 320,
    originalPrice: null,
    rating: 4.8,
    reviewCount: 129,
    shortDescription: 'Golden waffle with vanilla gelato & Belgian chocolate.',
    fullDescription:
      'Crisp-edged Liege-style Belgian waffle served warm off the iron with house-churned vanilla bean gelato, fresh strawberries, and molten Belgian chocolate.',
    image: IMAGES.waffle,
    alt: 'Berry Bliss Belgian Waffle',
    badge: 'Hot & Crisp',
    badgeVariant: 'peach',
    isVeg: 1,
    isEggless: 1,
    isBestSeller: 1,
    isChefSpecial: 0,
    ingredients:
      'Belgian pearl sugar, pastry flour, cultured butter, vanilla gelato, dark couverture chocolate, fresh berries.',
    allergens: 'Contains dairy, wheat gluten, and soy lecithin.',
    portionOptions: [
      { label: 'Classic Single', price: 320 },
      { label: 'Double Stack', price: 540 },
    ],
    addons: [
      { id: 'berry-compote', label: 'Extra Berry Compote', price: 60 },
      { id: 'white-choc', label: 'White Chocolate Drizzle', price: 45 },
    ],
  },
  {
    id: 'cloud-berry-souffle-pancakes',
    name: 'Cloud Berry Soufflé Pancakes',
    category: 'Pancakes',
    price: 360,
    originalPrice: 440,
    rating: 4.9,
    reviewCount: 210,
    shortDescription: 'Fluffy Japanese pancakes with berry compote & maple.',
    fullDescription:
      'Airy, melt-in-your-mouth Japanese-style soufflé pancakes served warm with house-made raspberry compote, Madagascar vanilla mascarpone, and toasted almond flakes.',
    image: IMAGES.pancake,
    alt: "Chef's Special Cloud Berry Soufflé Pancakes",
    badge: "Chef's Special",
    badgeVariant: 'peach',
    isVeg: 1,
    isEggless: 0,
    isBestSeller: 0,
    isChefSpecial: 1,
    ingredients:
      'Cake flour, whipped meringue, mascarpone cream, raspberry compote, pure maple syrup, toasted almonds.',
    allergens: 'Contains dairy, eggs, wheat gluten, and tree nuts.',
    portionOptions: [
      { label: '2-Stack Signature', price: 360 },
      { label: '3-Stack Sharing', price: 520 },
    ],
    addons: [
      { id: 'berry-compote', label: 'Extra Berry Compote', price: 60 },
      { id: 'mascarpone', label: 'Extra Vanilla Mascarpone', price: 55 },
    ],
  },
  {
    id: 'strawberry-glaze-donut',
    name: 'Strawberry Glaze Donut',
    category: 'Donuts',
    price: 160,
    originalPrice: null,
    rating: 4.7,
    reviewCount: 95,
    shortDescription: 'Pillow-soft brioche ring dipped in pink berry glaze.',
    fullDescription:
      '24-hour fermented brioche dough fried golden and dipped in a naturally tinted strawberry vanilla bean glaze with pastel sprinkles.',
    image: IMAGES.donut,
    alt: 'Strawberry Glazed Brioche Donut',
    badge: null,
    badgeVariant: null,
    isVeg: 1,
    isEggless: 1,
    isBestSeller: 0,
    isChefSpecial: 0,
    ingredients: 'Brioche flour, cultured butter, organic strawberry puree, confectioners sugar, Madagascar vanilla.',
    allergens: 'Contains dairy and wheat gluten.',
    portionOptions: [
      { label: 'Single Donut', price: 160 },
      { label: 'Box of 4', price: 590 },
    ],
    addons: [{ id: 'white-choc', label: 'White Chocolate Drizzle', price: 45 }],
  },
  {
    id: 'berry-vanilla-gelato',
    name: 'Berry Vanilla Gelato',
    category: 'Ice Cream',
    price: 220,
    originalPrice: null,
    rating: 4.8,
    reviewCount: 118,
    shortDescription: 'Two artisan scoops in a crisp hand-rolled waffle bowl.',
    fullDescription:
      'Slow-churned Italian-style strawberry swirl and Madagascar vanilla bean gelato served in a freshly baked cinnamon waffle bowl.',
    image: IMAGES.gelato,
    alt: 'Berry Vanilla Gelato Bowl',
    badge: null,
    badgeVariant: null,
    isVeg: 1,
    isEggless: 1,
    isBestSeller: 0,
    isChefSpecial: 0,
    ingredients: 'Whole farm milk, heavy cream, fresh strawberries, vanilla beans, cane sugar, waffle cone batter.',
    allergens: 'Contains dairy and wheat gluten.',
    portionOptions: [
      { label: 'Double Scoop Bowl', price: 220 },
      { label: '500ml Tub', price: 490 },
    ],
    addons: [
      { id: 'berry-compote', label: 'Extra Berry Compote', price: 60 },
      { id: 'white-choc', label: 'White Chocolate Drizzle', price: 45 },
    ],
  },
  {
    id: 'strawberry-rose-milkshake',
    name: 'Strawberry Rose Milkshake',
    category: 'Milkshakes',
    price: 260,
    originalPrice: null,
    rating: 4.8,
    reviewCount: 163,
    shortDescription: 'Velvety strawberry gelato spun with rose & cream.',
    fullDescription:
      'Creamy strawberry gelato blended with chilled A2 milk, Damask rosewater, and topped with pillowy whipped cream and dried rose petals.',
    image: IMAGES.milkshake,
    alt: 'Strawberry Rose Milkshake',
    badge: null,
    badgeVariant: null,
    isVeg: 1,
    isEggless: 1,
    isBestSeller: 1,
    isChefSpecial: 0,
    ingredients: 'Strawberry gelato, chilled farm milk, Damask rose syrup, whipped cream, edible rose petals.',
    allergens: 'Contains dairy.',
    portionOptions: [
      { label: 'Regular (350ml)', price: 260 },
      { label: 'Grande Mason Jar (500ml)', price: 340 },
    ],
    addons: [{ id: 'whipped-cream', label: 'Extra Whipped Cream & Berries', price: 45 }],
  },
  {
    id: 'iced-rose-vanilla-latte',
    name: 'Iced Rose Vanilla Latte',
    category: 'Coffee & Beverages',
    price: 240,
    originalPrice: null,
    rating: 4.9,
    reviewCount: 176,
    shortDescription: 'Single-origin espresso over cold milk & rose syrup.',
    fullDescription:
      'Double ristretto of Chikmagalur Arabica espresso layered over velvety chilled milk, house-infused rose vanilla syrup, and delicate microfoam.',
    image: IMAGES.coffee,
    alt: 'Iced Rose Latte',
    badge: 'Signature Brew',
    badgeVariant: 'primary',
    isVeg: 1,
    isEggless: 1,
    isBestSeller: 0,
    isChefSpecial: 0,
    ingredients: 'Single-origin Arabica espresso, chilled milk (oat milk option), house rose-vanilla syrup.',
    allergens: 'Contains dairy (oat milk swap available).',
    portionOptions: [
      { label: 'Regular Iced', price: 240 },
      { label: 'Large Iced', price: 290 },
    ],
    addons: [
      { id: 'oat-milk', label: 'Oat Milk Upgrade', price: 40 },
      { id: 'extra-shot', label: 'Extra Espresso Shot', price: 50 },
    ],
  },
  {
    id: 'raspberry-butter-danish',
    name: 'Raspberry Butter Danish',
    category: 'Pastries',
    price: 210,
    originalPrice: null,
    rating: 4.8,
    reviewCount: 88,
    shortDescription: 'Flaky French pastry filled with raspberry compote.',
    fullDescription:
      '27-layer laminated French butter pastry baked crisp and golden, filled with vanilla crème pâtissière and tangy raspberry compote.',
    image: IMAGES.danish,
    alt: 'Raspberry Butter Croissant',
    badge: null,
    badgeVariant: null,
    isVeg: 1,
    isEggless: 1,
    isBestSeller: 0,
    isChefSpecial: 0,
    ingredients: 'French Normandy butter, pastry flour, raspberry compote, vanilla custard, sugar glaze.',
    allergens: 'Contains dairy and wheat gluten.',
    portionOptions: [
      { label: 'Single Pastry', price: 210 },
      { label: 'Box of 3', price: 580 },
    ],
    addons: [{ id: 'white-choc', label: 'White Chocolate Drizzle', price: 45 }],
  },
];

const SEED_GALLERY = [
  {
    id: 'gal-1',
    category: 'cakes',
    title: 'Weekend Dessert Spread',
    subtitle: 'Cakes, cupcakes & shakes',
    image: IMAGES.heroSpread,
    alt: 'Signature dessert spread',
    heightClass: 'h-72',
  },
  {
    id: 'gal-2',
    category: 'interiors',
    title: 'Morning Light in Bandra',
    subtitle: 'Café Interiors',
    image: IMAGES.interior,
    alt: 'Sugar Rush Café sunlit seating',
    heightClass: 'h-56',
  },
  {
    id: 'gal-3',
    category: 'waffles',
    title: 'Berry Bliss Belgian Waffle',
    subtitle: 'Waffles & Pancakes',
    image: IMAGES.waffle,
    alt: 'Berry Bliss Belgian Waffle',
    heightClass: 'h-80',
  },
  {
    id: 'gal-4',
    category: 'bts',
    title: '6:00 AM Buttercream Swirls',
    subtitle: 'Behind-the-Scenes Baking',
    image: IMAGES.piping,
    alt: 'Pastry chef piping buttercream',
    heightClass: 'h-64',
  },
  {
    id: 'gal-5',
    category: 'drinks',
    title: 'Strawberry Rose Shake',
    subtitle: 'Milkshakes & Coffees',
    image: IMAGES.milkshake,
    alt: 'Strawberry Rose Milkshake',
    heightClass: 'h-72',
  },
  {
    id: 'gal-6',
    category: 'cakes',
    title: 'Special Celebrations',
    subtitle: 'Custom tiered cakes & parties',
    image: IMAGES.celebrationTable,
    alt: 'Birthday celebration table',
    heightClass: 'h-60',
  },
  {
    id: 'gal-7',
    category: 'waffles',
    title: 'Cloud Soufflé Pancakes',
    subtitle: 'Waffles & Pancakes',
    image: IMAGES.pancake,
    alt: 'Cloud Berry Soufflé Pancakes',
    heightClass: 'h-64',
  },
  {
    id: 'gal-8',
    category: 'drinks',
    title: 'Latte Art & Iced Rose',
    subtitle: 'Milkshakes & Coffees',
    image: IMAGES.coffee,
    alt: 'Iced Rose Latte & Cappuccino',
    heightClass: 'h-64',
  },
  {
    id: 'gal-9',
    category: 'cakes',
    title: 'Pastel Cupcake Box',
    subtitle: 'Cakes & Cupcakes',
    image: IMAGES.cupcake,
    alt: 'Pastel buttercream cupcakes',
    heightClass: 'h-56',
  },
];

export function seedIfEmpty(): void {
  initializeSchema();

  const existingProducts = db.prepare('SELECT COUNT(*) AS count FROM products').get() as { count: number };
  if (existingProducts.count === 0) {
    const insertProduct = db.prepare(`
      INSERT INTO products (
        id, name, category, price, original_price, rating, review_count,
        short_description, full_description, image, alt, badge, badge_variant,
        is_veg, is_eggless, is_best_seller, is_chef_special,
        ingredients, allergens, portion_options, addons
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    for (const p of SEED_PRODUCTS) {
      insertProduct.run(
        p.id,
        p.name,
        p.category,
        p.price,
        p.originalPrice,
        p.rating,
        p.reviewCount,
        p.shortDescription,
        p.fullDescription,
        p.image,
        p.alt,
        p.badge,
        p.badgeVariant,
        p.isVeg,
        p.isEggless,
        p.isBestSeller,
        p.isChefSpecial,
        p.ingredients,
        p.allergens,
        JSON.stringify(p.portionOptions),
        JSON.stringify(p.addons)
      );
    }
  }

  const existingCustomers = db.prepare('SELECT COUNT(*) AS count FROM customers').get() as { count: number };
  if (existingCustomers.count === 0) {
    const defaultPass = hashPassword('password123');
    const insertCustomer = db.prepare(`
      INSERT INTO customers (id, name, email, password_hash, phone, tier, addresses, avatar, role)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    insertCustomer.run(
      'cust-1',
      'Meera Nair',
      'meera@example.com',
      defaultPass,
      '+91 98201 44512',
      'Sweet Club Gold',
      JSON.stringify([
        'Home: Flat 402, Magnolia Heights, Bandra West, Mumbai',
        'Studio: 18th Road, Khar West, Mumbai',
      ]),
      IMAGES.meeraAvatar,
      'customer'
    );
    insertCustomer.run(
      'cust-2',
      'Arjun Rao',
      'arjun.rao@example.com',
      defaultPass,
      '+91 98330 22194',
      'Sweet Club Silver',
      JSON.stringify(['12 Chapel Road, Bandra West, Mumbai']),
      null,
      'customer'
    );
    insertCustomer.run(
      'cust-3',
      'Riya Kapoor',
      'riya.kapoor@example.com',
      defaultPass,
      '+91 98209 77812',
      'Sweet Club Gold',
      JSON.stringify(['804 Sea Breeze, Carter Road, Bandra, Mumbai']),
      null,
      'customer'
    );
  }

  const existingOrders = db.prepare('SELECT COUNT(*) AS count FROM orders').get() as { count: number };
  if (existingOrders.count === 0) {
    const insertOrder = db.prepare(`
      INSERT INTO orders (
        id, customer_id, customer_name, phone, delivery_address,
        items_json, items_summary, subtotal, delivery_charge, tax_amount,
        discount_amount, coupon_code, total, payment_method, status, display_date
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    insertOrder.run(
      '#SRC-1048',
      'cust-1',
      'Meera Nair',
      '+91 98201 44512',
      'Flat 402, Magnolia Heights, Pali Hill, Bandra West, Mumbai 400050',
      '[]',
      'Strawberry Shortcake, Belgian Waffle, Rose Shake',
      960,
      40,
      48,
      0,
      null,
      1048,
      'upi',
      'Baking',
      'Dec 2, 2026'
    );
    insertOrder.run(
      '#SRC-1047',
      'cust-2',
      'Rohan Verma',
      '+91 98202 11223',
      'Bandra West, Mumbai',
      '[]',
      'Cloud Soufflé Pancakes, Iced Rose Latte',
      480,
      40,
      20,
      0,
      null,
      540,
      'card',
      'Out for Delivery',
      'Dec 2, 2026'
    );
    insertOrder.run(
      '#SRC-1046',
      'cust-3',
      'Riya Kapoor',
      '+91 98209 77812',
      '804 Sea Breeze, Carter Road, Bandra, Mumbai',
      '[]',
      'Box of 6 Pastel Cupcakes, Berry Gelato',
      1180,
      40,
      60,
      0,
      null,
      1280,
      'upi',
      'Delivered',
      'Dec 1, 2026'
    );
    insertOrder.run(
      '#SRC-1042',
      'cust-1',
      'Meera Nair',
      '+91 98201 44512',
      'Flat 402, Magnolia Heights, Bandra West, Mumbai',
      '[]',
      'Strawberry Shortcake, Rose Latte',
      550,
      40,
      30,
      0,
      null,
      620,
      'upi',
      'Delivered',
      'Nov 28, 2026'
    );
    insertOrder.run(
      '#SRC-1019',
      'cust-1',
      'Meera Nair',
      '+91 98201 44512',
      'Flat 402, Magnolia Heights, Bandra West, Mumbai',
      '[]',
      'Box of 6 Pastel Cupcakes',
      840,
      40,
      40,
      0,
      null,
      920,
      'card',
      'Delivered',
      'Nov 19, 2026'
    );
  }

  const existingRes = db.prepare('SELECT COUNT(*) AS count FROM reservations').get() as { count: number };
  if (existingRes.count === 0) {
    const insertRes = db.prepare(`
      INSERT INTO reservations (id, customer_name, email, phone, guests, date, time_slot, special_requests, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    insertRes.run(
      '#RES-884',
      'Meera Nair',
      'meera@example.com',
      '+91 98201 44512',
      '4 Guests',
      'Dec 5, 2026',
      '4:00 PM',
      'Window Booth',
      'Confirmed'
    );
    insertRes.run(
      '#RES-883',
      'Ananya Sharma',
      'ananya@example.com',
      '+91 98112 33409',
      '2 Guests',
      'Dec 6, 2026',
      '7:30 PM',
      'Eggless anniversary slice',
      'Confirmed'
    );
  }

  const existingWish = db.prepare('SELECT COUNT(*) AS count FROM wishlists').get() as { count: number };
  if (existingWish.count === 0) {
    const insertWish = db.prepare('INSERT INTO wishlists (customer_id, product_id) VALUES (?, ?)');
    insertWish.run('cust-1', 'cloud-berry-souffle-pancakes');
    insertWish.run('cust-1', 'berry-bliss-belgian-waffle');
  }

  const existingGallery = db.prepare('SELECT COUNT(*) AS count FROM gallery_items').get() as { count: number };
  if (existingGallery.count === 0) {
    const insertGal = db.prepare(`
      INSERT INTO gallery_items (id, category, title, subtitle, image, alt, height_class)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);
    for (const g of SEED_GALLERY) {
      insertGal.run(g.id, g.category, g.title, g.subtitle, g.image, g.alt, g.heightClass);
    }
  }
}
