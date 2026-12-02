import {
  CustomerRecord,
  GalleryItem,
  MenuCategory,
  OrderRecord,
  Product,
  ReservationRecord,
} from '../types';

export const IMAGES = {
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

export const POPULAR_CATEGORIES: {
  name: string;
  filterCategory: MenuCategory;
  subtitle: string;
  image: string;
  alt: string;
}[] = [
  {
    name: 'Cakes',
    filterCategory: 'Cakes',
    subtitle: '12 Varieties',
    image: IMAGES.shortcake,
    alt: 'Artisan Cakes',
  },
  {
    name: 'Cupcakes',
    filterCategory: 'Cupcakes',
    subtitle: '10 Flavors',
    image: IMAGES.cupcake,
    alt: 'Frosted Cupcakes',
  },
  {
    name: 'Waffles',
    filterCategory: 'Waffles',
    subtitle: '8 Combos',
    image: IMAGES.waffle,
    alt: 'Belgian Waffles',
  },
  {
    name: 'Pancakes',
    filterCategory: 'Pancakes',
    subtitle: '6 Stacks',
    image: IMAGES.pancake,
    alt: 'Soufflé Pancakes',
  },
  {
    name: 'Milkshakes',
    filterCategory: 'Milkshakes',
    subtitle: '9 Shakes',
    image: IMAGES.milkshake,
    alt: 'Thick Milkshakes',
  },
  {
    name: 'Coffee',
    filterCategory: 'Coffee & Beverages',
    subtitle: '11 Brews',
    image: IMAGES.coffee,
    alt: 'Specialty Coffee',
  },
];

export const MENU_CATEGORIES: ('All' | MenuCategory)[] = [
  'All',
  'Cakes',
  'Cupcakes',
  'Waffles',
  'Pancakes',
  'Donuts',
  'Ice Cream',
  'Milkshakes',
  'Coffee & Beverages',
  'Pastries',
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'strawberry-cream-shortcake',
    name: 'Strawberry Cream Shortcake',
    category: 'Cakes',
    price: 380,
    rating: 4.9,
    reviewCount: 184,
    shortDescription: 'Fluffy sponge, Mahabaleshwar berries & whipped cream.',
    fullDescription:
      'Three pillowy layers of Madagascar vanilla bean sponge soaked in rosewater syrup, generously frosted with lightly sweetened Chantilly cream and crowned with hand-picked Mahabaleshwar strawberries.',
    image: IMAGES.shortcake,
    alt: 'Strawberry Cream Shortcake',
    badge: 'Bestseller',
    badgeVariant: 'primary',
    isVeg: true,
    isEggless: true,
    isBestSeller: true,
    ingredients:
      'Unbleached pastry flour, organic fresh strawberries, dairy whipping cream, Madagascar vanilla extract, cane sugar, rosewater.',
    allergens:
      'Contains dairy and wheat gluten. Prepared in a kitchen that handles tree nuts.',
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
    rating: 4.9,
    reviewCount: 142,
    shortDescription: 'Vanilla bean sponge crowned with raspberry buttercream.',
    fullDescription:
      'Light vanilla crumb baked with real raspberry puree and piped high with silky Swiss meringue buttercream and freeze-dried berry dust.',
    image: IMAGES.cupcake,
    alt: 'Raspberry Swirl Cupcake',
    badge: '20% Off Box of 6',
    badgeVariant: 'tertiary',
    isVeg: true,
    isEggless: true,
    isBestSeller: true,
    ingredients:
      'Pastry flour, cultured butter, fresh raspberries, vanilla bean paste, icing sugar, farm milk.',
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
    rating: 4.8,
    reviewCount: 129,
    shortDescription: 'Golden waffle with vanilla gelato & Belgian chocolate.',
    fullDescription:
      'Crisp-edged Liege-style Belgian waffle served warm off the iron with house-churned vanilla bean gelato, fresh strawberries, and molten Belgian chocolate.',
    image: IMAGES.waffle,
    alt: 'Berry Bliss Belgian Waffle',
    badge: 'Hot & Crisp',
    badgeVariant: 'peach',
    isVeg: true,
    isEggless: true,
    isBestSeller: true,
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
    isVeg: true,
    isEggless: false,
    isChefSpecial: true,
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
    rating: 4.7,
    reviewCount: 95,
    shortDescription: 'Pillow-soft brioche ring dipped in pink berry glaze.',
    fullDescription:
      '24-hour fermented brioche dough fried golden and dipped in a naturally tinted strawberry vanilla bean glaze with pastel sprinkles.',
    image: IMAGES.donut,
    alt: 'Strawberry Glazed Brioche Donut',
    isVeg: true,
    isEggless: true,
    ingredients:
      'Brioche flour, cultured butter, organic strawberry puree, confectioners sugar, Madagascar vanilla.',
    allergens: 'Contains dairy and wheat gluten.',
    portionOptions: [
      { label: 'Single Donut', price: 160 },
      { label: 'Box of 4', price: 590 },
    ],
    addons: [
      { id: 'white-choc', label: 'White Chocolate Drizzle', price: 45 },
    ],
  },
  {
    id: 'berry-vanilla-gelato',
    name: 'Berry Vanilla Gelato',
    category: 'Ice Cream',
    price: 220,
    rating: 4.8,
    reviewCount: 118,
    shortDescription: 'Two artisan scoops in a crisp hand-rolled waffle bowl.',
    fullDescription:
      'Slow-churned Italian-style strawberry swirl and Madagascar vanilla bean gelato served in a freshly baked cinnamon waffle bowl.',
    image: IMAGES.gelato,
    alt: 'Berry Vanilla Gelato Bowl',
    isVeg: true,
    isEggless: true,
    ingredients:
      'Whole farm milk, heavy cream, fresh strawberries, vanilla beans, cane sugar, waffle cone batter.',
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
    rating: 4.8,
    reviewCount: 163,
    shortDescription: 'Velvety strawberry gelato spun with rose & cream.',
    fullDescription:
      'Creamy strawberry gelato blended with chilled A2 milk, Damask rosewater, and topped with pillowy whipped cream and dried rose petals.',
    image: IMAGES.milkshake,
    alt: 'Strawberry Rose Milkshake',
    isVeg: true,
    isEggless: true,
    isBestSeller: true,
    ingredients:
      'Strawberry gelato, chilled farm milk, Damask rose syrup, whipped cream, edible rose petals.',
    allergens: 'Contains dairy.',
    portionOptions: [
      { label: 'Regular (350ml)', price: 260 },
      { label: 'Grande Mason Jar (500ml)', price: 340 },
    ],
    addons: [
      { id: 'whipped-cream', label: 'Extra Whipped Cream & Berries', price: 45 },
    ],
  },
  {
    id: 'iced-rose-vanilla-latte',
    name: 'Iced Rose Vanilla Latte',
    category: 'Coffee & Beverages',
    price: 240,
    rating: 4.9,
    reviewCount: 176,
    shortDescription: 'Single-origin espresso over cold milk & rose syrup.',
    fullDescription:
      'Double ristretto of Chikmagalur Arabica espresso layered over velvety chilled milk, house-infused rose vanilla syrup, and delicate microfoam.',
    image: IMAGES.coffee,
    alt: 'Iced Rose Latte',
    badge: 'Signature Brew',
    badgeVariant: 'primary',
    isVeg: true,
    isEggless: true,
    ingredients:
      'Single-origin Arabica espresso, chilled milk (oat milk option), house rose-vanilla syrup.',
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
    rating: 4.8,
    reviewCount: 88,
    shortDescription: 'Flaky French pastry filled with raspberry compote.',
    fullDescription:
      '27-layer laminated French butter pastry baked crisp and golden, filled with vanilla crème pâtissière and tangy raspberry compote.',
    image: IMAGES.danish,
    alt: 'Raspberry Butter Croissant',
    isVeg: true,
    isEggless: true,
    ingredients:
      'French Normandy butter, pastry flour, raspberry compote, vanilla custard, sugar glaze.',
    allergens: 'Contains dairy and wheat gluten.',
    portionOptions: [
      { label: 'Single Pastry', price: 210 },
      { label: 'Box of 3', price: 580 },
    ],
    addons: [
      { id: 'white-choc', label: 'White Chocolate Drizzle', price: 45 },
    ],
  },
];

export const INITIAL_CART_ITEMS = [
  {
    cartKey: 'strawberry-cream-shortcake::Single Slice',
    productId: 'strawberry-cream-shortcake',
    name: 'Strawberry Cream Shortcake',
    subtitle: 'Single Slice · Pure Veg',
    price: 380,
    quantity: 1,
    image: IMAGES.shortcake,
    alt: 'Strawberry Cream Shortcake',
  },
  {
    cartKey: 'berry-bliss-belgian-waffle::Classic Single',
    productId: 'berry-bliss-belgian-waffle',
    name: 'Berry Bliss Belgian Waffle',
    subtitle: 'With Vanilla Gelato',
    price: 320,
    quantity: 1,
    image: IMAGES.waffle,
    alt: 'Berry Bliss Belgian Waffle',
  },
  {
    cartKey: 'strawberry-rose-milkshake::Regular (350ml)',
    productId: 'strawberry-rose-milkshake',
    name: 'Strawberry Rose Milkshake',
    subtitle: 'Regular · Chilled',
    price: 260,
    quantity: 1,
    image: IMAGES.milkshake,
    alt: 'Strawberry Rose Milkshake',
  },
];

export const TESTIMONIALS = [
  {
    name: 'Meera Nair',
    role: 'Regular Guest',
    quote:
      '"The Strawberry Shortcake tastes like a cloud! The pastel café ambiance and iced rose latte make it my favorite weekend spot in town."',
    avatar: IMAGES.meeraAvatar,
    initials: 'MN',
    bgClass: 'bg-primary-container text-on-primary-container',
  },
  {
    name: 'Arjun Rao',
    role: 'Verified Buyer',
    quote:
      '"Ordered a custom cupcake box for my sister\'s birthday—it arrived in 30 minutes, beautifully ribboned, and every single flavor was heavenly."',
    initials: 'AR',
    bgClass: 'bg-tertiary text-on-tertiary',
  },
  {
    name: 'Sana Kapoor',
    role: 'Food Blogger',
    quote:
      '"Their Belgian waffles and soufflé pancakes are unmatched. Warm, crispy, not overly sweet, and the staff always greets you with a smile."',
    initials: 'SK',
    bgClass: 'bg-peach-container text-on-peach-container',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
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

export const INITIAL_ORDERS: OrderRecord[] = [
  {
    id: '#SRC-1048',
    customerName: 'Meera Nair',
    itemsSummary: 'Strawberry Shortcake, Belgian Waffle, Rose Shake',
    total: 1048,
    status: 'Baking',
    date: 'Dec 2, 2026',
  },
  {
    id: '#SRC-1047',
    customerName: 'Rohan Verma',
    itemsSummary: 'Cloud Soufflé Pancakes, Iced Rose Latte',
    total: 540,
    status: 'Out for Delivery',
    date: 'Dec 2, 2026',
  },
  {
    id: '#SRC-1046',
    customerName: 'Riya Kapoor',
    itemsSummary: 'Box of 6 Pastel Cupcakes, Berry Gelato',
    total: 1280,
    status: 'Delivered',
    date: 'Dec 1, 2026',
  },
  {
    id: '#SRC-1042',
    customerName: 'Meera Nair',
    itemsSummary: 'Strawberry Shortcake, Rose Latte',
    total: 620,
    status: 'Delivered',
    date: 'Nov 28, 2026',
  },
  {
    id: '#SRC-1019',
    customerName: 'Meera Nair',
    itemsSummary: 'Box of 6 Pastel Cupcakes',
    total: 920,
    status: 'Delivered',
    date: 'Nov 19, 2026',
  },
];

export const INITIAL_RESERVATIONS: ReservationRecord[] = [
  {
    id: '#RES-884',
    customerName: 'Meera Nair',
    email: 'meera@example.com',
    phone: '+91 98201 44512',
    guests: '4 Guests',
    date: 'Dec 5, 2026',
    timeSlot: '4:00 PM',
    specialRequests: 'Window Booth',
    status: 'Confirmed',
  },
  {
    id: '#RES-883',
    customerName: 'Ananya Sharma',
    email: 'ananya@example.com',
    phone: '+91 98112 33409',
    guests: '2 Guests',
    date: 'Dec 6, 2026',
    timeSlot: '7:30 PM',
    specialRequests: 'Eggless anniversary slice',
    status: 'Confirmed',
  },
];

export const INITIAL_CUSTOMERS: CustomerRecord[] = [
  {
    id: 'cust-1',
    name: 'Meera Nair',
    email: 'meera@example.com',
    phone: '+91 98201 44512',
    tier: 'Sweet Club Gold',
    totalOrders: 12,
    totalSpent: 8420,
    addresses: [
      'Home: Flat 402, Magnolia Heights, Bandra West, Mumbai',
      'Studio: 18th Road, Khar West, Mumbai',
    ],
    avatar: IMAGES.meeraAvatar,
  },
  {
    id: 'cust-2',
    name: 'Arjun Rao',
    email: 'arjun.rao@example.com',
    phone: '+91 98330 22194',
    tier: 'Sweet Club Silver',
    totalOrders: 6,
    totalSpent: 4150,
    addresses: ['12 Chapel Road, Bandra West, Mumbai'],
  },
  {
    id: 'cust-3',
    name: 'Riya Kapoor',
    email: 'riya.kapoor@example.com',
    phone: '+91 98209 77812',
    tier: 'Sweet Club Gold',
    totalOrders: 9,
    totalSpent: 6890,
    addresses: ['804 Sea Breeze, Carter Road, Bandra, Mumbai'],
  },
];
