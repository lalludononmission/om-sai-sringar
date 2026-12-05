/* ==========================================================================
   OM SAI SRINGAR — Store Configuration & Demonstration Catalogue Data
   ========================================================================== */

/**
 * IMPORTANT CONFIGURATION VARIABLE
 * Replace "REPLACE_WITH_BUSINESS_NUMBER" with the real WhatsApp number
 * in international format WITHOUT spaces or "+" (Example for India: "919876543210").
 * Until replaced, WhatsApp buttons display a configuration reminder instead
 * of opening a broken link.
 */
const WHATSAPP_NUMBER = "REPLACE_WITH_BUSINESS_NUMBER";

const BUSINESS_INFO = {
  name: "OM SAI SRINGAR",
  tagline: "RETAILER & WHOLESALER",
  locations: [
    "Danapur Bazar, Danapur, Bihar, India.",
    "Petia Bazar, Danapur Cantt, Patna, Bihar, India."
  ]
};

const SAMPLE_PRODUCT_DESCRIPTION =
  "Sample catalogue item. Exact product details, variants, availability, and final pricing will be confirmed by OM SAI SRINGAR on WhatsApp.";

/**
 * DEMONSTRATION CATALOGUE DATA
 * --------------------------------------------------------------------------
 * - All entries below are sample catalogue data for development and demonstration.
 * - No unverified prices, discounts, sizes, specifications, or availability are assumed.
 * - Leave `price: null` to display "Price on inquiry". When real prices are ready,
 *   replace `null` with a number (e.g., `price: 399`) and cart totals will compute automatically.
 * - Stock photos below are representative placeholders from Unsplash and can be
 *   replaced anytime with real product photos stored in `assets/images/`.
 */
const PRODUCTS = [
  /* =======================
     1. COSMETICS & MAKEUP (PRIMARY)
     Brands: Lakmé, Maybelline, Swiss Beauty, RENÉ, Hilary Rhoda, Huda Beauty
     ======================= */
  {
    id: "cm-01",
    name: "Lakmé Lipstick",
    brand: "Lakmé",
    category: "Cosmetics & Makeup",
    price: null,
    isDemo: true,
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=700&q=80",
    description: SAMPLE_PRODUCT_DESCRIPTION
  },
  {
    id: "cm-02",
    name: "Maybelline Foundation",
    brand: "Maybelline",
    category: "Cosmetics & Makeup",
    price: null,
    isDemo: true,
    image: "https://images.unsplash.com/photo-1512207576147-99bc3066b621?auto=format&fit=crop&w=700&q=80",
    description: SAMPLE_PRODUCT_DESCRIPTION
  },
  {
    id: "cm-03",
    name: "Lakmé Kajal",
    brand: "Lakmé",
    category: "Cosmetics & Makeup",
    price: null,
    isDemo: true,
    image: "https://images.unsplash.com/photo-1487412912498-0447578fcca8?auto=format&fit=crop&w=700&q=80",
    description: SAMPLE_PRODUCT_DESCRIPTION
  },
  {
    id: "cm-04",
    name: "Maybelline Mascara",
    brand: "Maybelline",
    category: "Cosmetics & Makeup",
    price: null,
    isDemo: true,
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=700&q=80",
    description: SAMPLE_PRODUCT_DESCRIPTION
  },
  {
    id: "cm-05",
    name: "Swiss Beauty Eyeliner",
    brand: "Swiss Beauty",
    category: "Cosmetics & Makeup",
    price: null,
    isDemo: true,
    image: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=700&q=80",
    description: SAMPLE_PRODUCT_DESCRIPTION
  },
  {
    id: "cm-06",
    name: "Huda Beauty Eyeshadow Palette",
    brand: "Huda Beauty",
    category: "Cosmetics & Makeup",
    price: null,
    isDemo: true,
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=700&q=80",
    description: SAMPLE_PRODUCT_DESCRIPTION
  },
  {
    id: "cm-07",
    name: "Swiss Beauty Highlighter",
    brand: "Swiss Beauty",
    category: "Cosmetics & Makeup",
    price: null,
    isDemo: true,
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=700&q=80",
    description: SAMPLE_PRODUCT_DESCRIPTION
  },
  {
    id: "cm-08",
    name: "RENÉ Blush",
    brand: "RENÉ",
    category: "Cosmetics & Makeup",
    price: null,
    isDemo: true,
    image: "https://images.unsplash.com/photo-1487412912498-0447578fcca8?auto=format&fit=crop&w=700&q=80",
    description: SAMPLE_PRODUCT_DESCRIPTION
  },
  {
    id: "cm-09",
    name: "Hilary Rhoda Makeup Brush Set",
    brand: "Hilary Rhoda",
    category: "Cosmetics & Makeup",
    price: null,
    isDemo: true,
    image: "https://images.unsplash.com/photo-1512207576147-99bc3066b621?auto=format&fit=crop&w=700&q=80",
    description: SAMPLE_PRODUCT_DESCRIPTION
  },

  /* =======================
     2. JEWELLERY (NO EARRINGS)
     ======================= */
  {
    id: "jw-01",
    name: "Imitation Necklace Set",
    brand: "Jewellery",
    category: "Jewellery",
    price: null,
    isDemo: true,
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=700&q=80",
    description: SAMPLE_PRODUCT_DESCRIPTION
  },
  {
    id: "jw-02",
    name: "One-Gram Gold Necklace",
    brand: "One-Gram Gold",
    category: "Jewellery",
    price: null,
    isDemo: true,
    image: "https://images.unsplash.com/photo-1566977744263-79e677f4e7cf?auto=format&fit=crop&w=700&q=80",
    description: SAMPLE_PRODUCT_DESCRIPTION
  },
  {
    id: "jw-03",
    name: "Bangles Set",
    brand: "Jewellery",
    category: "Jewellery",
    price: null,
    isDemo: true,
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=700&q=80",
    description: SAMPLE_PRODUCT_DESCRIPTION
  },
  {
    id: "jw-04",
    name: "Gold Jewellery Necklace",
    brand: "Gold Jewellery",
    category: "Jewellery",
    price: null,
    isDemo: true,
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=700&q=80",
    description: SAMPLE_PRODUCT_DESCRIPTION
  },

  /* =======================
     3. BRIDAL ACCESSORIES (NO CLOTHING / LEHENGAS / EARRINGS)
     ======================= */
  {
    id: "br-01",
    name: "Bridal Chura Set",
    brand: "Bridal Accessories",
    category: "Bridal Accessories",
    price: null,
    isDemo: true,
    image: "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=700&q=80",
    description: SAMPLE_PRODUCT_DESCRIPTION
  },
  {
    id: "br-02",
    name: "Bridal Maangtika",
    brand: "Bridal Accessories",
    category: "Bridal Accessories",
    price: null,
    isDemo: true,
    image: "https://images.unsplash.com/photo-1566977744263-79e677f4e7cf?auto=format&fit=crop&w=700&q=80",
    description: SAMPLE_PRODUCT_DESCRIPTION
  },
  {
    id: "br-03",
    name: "Bridal Kamarband",
    brand: "Bridal Accessories",
    category: "Bridal Accessories",
    price: null,
    isDemo: true,
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=700&q=80",
    description: SAMPLE_PRODUCT_DESCRIPTION
  },

  /* =======================
     4. PERSONAL CARE & ESSENTIALS
     ======================= */
  {
    id: "pc-01",
    name: "Perfume",
    brand: "Personal Care",
    category: "Personal Care",
    price: null,
    isDemo: true,
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=700&q=80",
    description: SAMPLE_PRODUCT_DESCRIPTION
  },
  {
    id: "pc-02",
    name: "Body Lotion & Body Wash",
    brand: "Personal Care",
    category: "Personal Care",
    price: null,
    isDemo: true,
    image: "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?auto=format&fit=crop&w=700&q=80",
    description: SAMPLE_PRODUCT_DESCRIPTION
  },
  {
    id: "pc-03",
    name: "Hair Wax, Body Wax & Wax Strips",
    brand: "Personal Care",
    category: "Personal Care",
    price: null,
    isDemo: true,
    image: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=700&q=80",
    description: SAMPLE_PRODUCT_DESCRIPTION
  },
  {
    id: "pc-04",
    name: "Soap, Powder & V-Wash",
    brand: "Personal Care",
    category: "Personal Care",
    price: null,
    isDemo: true,
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=700&q=80",
    description: SAMPLE_PRODUCT_DESCRIPTION
  },
  {
    id: "pc-05",
    name: "Toothpaste & Toothbrush",
    brand: "Personal Care",
    category: "Personal Care",
    price: null,
    isDemo: true,
    image: "https://images.unsplash.com/photo-1608721279136-cd41b752fa41?auto=format&fit=crop&w=700&q=80",
    description: SAMPLE_PRODUCT_DESCRIPTION
  }
];