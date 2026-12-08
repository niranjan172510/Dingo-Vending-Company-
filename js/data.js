/* ==========================================================================
   Fruits of Life — Shared Catalogue & Editorial Data (Vanilla JS)
   All facts, specs, and imagery sourced from Fruits of life proposal.pdf
   ========================================================================== */

(function () {
  window.FOL_DATA = {
    items: [
      {
        id: 'berry-mango-parfait',
        title: 'Berry & Mango Parfait Can',
        category: 'desserts',
        categoryLabel: 'Fruit Desserts',
        layout: 'square',
        image: 'assets/images/can-parfait-b3.jpg',
        alt: 'Airtight clear PET can filled with layered berries, mango, kiwi, yogurt cream, and toasted granola in slot B3',
        specs: ['Slot B3', '7+ Days Fresh', 'No Preservatives'],
        footprint: '330 ml PET Can',
        shelfLife: '7+ Days Airtight',
        refill: 'Daily Stock Rotation',
        summary:
          'Hand-layered fresh strawberries, kiwis, mango cubes, whipped fruit cream, and roasted oats sealed in a food-grade recyclable PET can.',
        highlights: [
          'Zero added preservatives or artificial stabilizers',
          'Airtight pull-tab food-grade recyclable PET can',
          'Automated expiry lock disables slot immediately at shelf-life cutoff',
          'Curated daily by our central culinary team in Bengaluru'
        ]
      },
      {
        id: 'orchard-apple-medley',
        title: 'Orchard Apple & Grape Medley',
        category: 'desserts',
        categoryLabel: 'Fruit Desserts',
        layout: 'horizontal',
        image: 'assets/images/can-medley-b4.jpg',
        alt: 'Freshly sliced red and green apples with black grapes and seasonal berries in a clear recyclable PET can',
        specs: ['Slot B4', '7+ Days Fresh', 'Recyclable PET'],
        footprint: '330 ml PET Can',
        shelfLife: '7+ Days Airtight',
        refill: 'Daily Stock Rotation',
        summary:
          'Crisp orchard apples, seedless black grapes, and seasonal berries prepped fresh every morning and chilled inside our 24/7 stations.',
        highlights: [
          'Cold-chain sealed right after preparation',
          'Includes wooden fork tucked cleanly inside every tray',
          'Zero-contact chilled dispensing at 2°C–4°C',
          'Custom seasonal fruit pairings rotated weekly'
        ]
      },
      {
        id: 'artisan-chef-parfait',
        title: 'Chef-Curated Fruit Creams & Cakes',
        category: 'desserts',
        categoryLabel: 'Fruit Desserts',
        layout: 'horizontal',
        image: 'assets/images/chef-packing.jpg',
        alt: 'Chef in black gloves spooning granola atop layered mango, kiwi, and strawberry PET cans',
        specs: ['Small-Batch Prep', 'Daily Refill', '100% Real Fruit'],
        footprint: 'Dessert Range',
        shelfLife: '7+ Days Airtight',
        refill: 'Central Kitchen Prep',
        summary:
          'From fruit creams in fresh fruit and seasonal strawberries with melted chocolate to artisanal puddings, cakes with fresh fruit, and oatmeal yogurt.',
        highlights: [
          'Fruit creams in fresh seasonal fruit',
          'Strawberries with melted chocolate (in season)',
          'Artisanal puddings and cakes with fresh fruit',
          'Oatmeal yogurt parfaits crafted for offices and gyms'
        ]
      },
      {
        id: 'street-transit-station',
        title: '24/7 Street & Transit Station',
        category: 'stations',
        categoryLabel: 'Vending Stations',
        layout: 'square',
        image: 'assets/images/station-street.jpg',
        alt: 'Bright yellow Fruits of Life 24/7 Vending Station installed outdoors beside a modern facade',
        specs: ['7ft × 5ft × 3.5ft', '12–15 Sq. Ft.', '16A Power'],
        footprint: '12–15 Sq. Ft.',
        shelfLife: '24/7 Automated',
        refill: 'Zero-Cost Setup',
        summary:
          'Weather-ready exterior vending station bringing fresh fruit desserts, coolers, and meals to residential gates, high streets, and transit corridors.',
        highlights: [
          'Zero-cost installation and complete remote operation',
          'Requires just 12–15 sq. ft. (7ft H × 5ft W × 3.5ft D)',
          'Standard 16A power connection',
          'Interactive touchscreen display with cashless UPI & card tap'
        ]
      },
      {
        id: 'workplace-lounge-station',
        title: 'Workplace & Lounge Station',
        category: 'stations',
        categoryLabel: 'Vending Stations',
        layout: 'square',
        image: 'assets/images/station-cafe.jpg',
        alt: 'Fruits of Life 24/7 vending machine placed inside a sunlit wooden cafe and office lounge',
        specs: ['Zero-Cost Install', 'Cloud Monitored', 'Daily Refill'],
        footprint: '12–15 Sq. Ft.',
        shelfLife: 'Cloud Telemetry',
        refill: 'Sales-Based Refill',
        summary:
          'Designed to sit effortlessly inside corporate breakrooms, co-working spaces, residential clubhouses, and fitness studios.',
        highlights: [
          'Monitored remotely from our centralised command centre',
          'Quiet refrigeration engineered for lobbies and lounges',
          'Tailored menu mix for workplace snacks or post-workout fuel',
          'Zero maintenance burden on your facility team'
        ]
      },
      {
        id: 'timber-storefront-station',
        title: 'Commercial & Campus Station',
        category: 'stations',
        categoryLabel: 'Vending Stations',
        layout: 'horizontal',
        image: 'assets/images/station-storefront.jpg',
        alt: 'Fruits of Life vending station positioned seamlessly alongside a warm timber-framed storefront',
        specs: ['30+ Active Slots', 'Expiry Locked', 'UPI / Tap'],
        footprint: '7ft × 5ft × 3.5ft',
        shelfLife: 'Auto Expiry Guard',
        refill: 'Managed Fleet',
        summary:
          'High-capacity chilled station ideal for university campuses, tech parks, and mixed-use retail promenades with heavy 24/7 footfall.',
        highlights: [
          'Every product earmarked with stipulated expiry date & shelf life',
          'Slot automatically locks upon reading expiry — zero error risk',
          'Backed by on-site recce, product sampling, and custom curation',
          'Powered by Dingo Vending Company'
        ]
      },
      {
        id: 'chilled-carousel-rack',
        title: 'Chilled Coolers, Shakes & Rose Milk',
        category: 'beverages',
        categoryLabel: 'Beverages',
        layout: 'horizontal',
        image: 'assets/images/station-interior-full.jpg',
        alt: 'Open interior view of Fruits of Life vending station showing six illuminated shelves of colorful cans',
        specs: ['Slots A1–F5', 'Fruit Coolers', 'Rose Milk & Shakes'],
        footprint: '30 Chilled Facings',
        shelfLife: '7+ Days Airtight',
        refill: 'Daily Replenishment',
        summary:
          'Illuminated multi-shelf chilled interior stocking cold-pressed fruit coolers, creamy fruit shakes, and signature chilled rose milk.',
        highlights: [
          'Refreshing cold fruit coolers sealed airtight',
          'Rich blended shakes with zero synthetic preservatives',
          'Signature chilled rose milk in recyclable PET cans',
          'Real-time inventory tracking per slot (A1 through F5)'
        ]
      },
      {
        id: 'custom-meals-range',
        title: 'Customised Meals & Cold Sandwiches',
        category: 'custom',
        categoryLabel: 'Customised Range',
        layout: 'square',
        image: 'assets/images/fruit-crates.jpg',
        alt: 'Wooden harvest crates brimming with fresh strawberries, oranges, apples, and avocados',
        specs: ['Mediterranean', 'Japanese Sandwiches', 'Pasta Salads'],
        footprint: 'Custom Menu',
        shelfLife: 'Curated Daily',
        refill: 'Client-Tailored',
        summary:
          'Our menu is infinite to curate as per your community needs — from Mediterranean cold sandwiches and cold Italian pastas to pasta salad meals and Japanese sandwiches.',
        highlights: [
          'Mediterranean cold sandwiches',
          'Cold Italian pastas & chilled pasta salad meals',
          'Japanese-style crustless fresh sandwiches',
          'Menu calibrated during site recce and tasting sessions'
        ]
      },
      {
        id: 'courtyard-residential-station',
        title: 'Residential & Gym Courtyard Unit',
        category: 'stations',
        categoryLabel: 'Vending Stations',
        layout: 'square',
        image: 'assets/images/station-courtyard.jpg',
        alt: 'Outdoor courtyard installation of a Fruits of Life yellow vending station',
        specs: ['24/7 Access', '12–15 Sq. Ft.', 'Zero CapEx'],
        footprint: '12–15 Sq. Ft.',
        shelfLife: '24/7 Remote Ops',
        refill: 'Full Service',
        summary:
          'Installed wherever your management approves — apartment lobbies, podium gardens, or fitness decks — turning 12–15 sq. ft. into a 24/7 fresh food amenity.',
        highlights: [
          'Zero hardware purchase or operational cost to the property',
          'Dedicated HSR Layout Bengaluru operations & refill team',
          'Flexible placement approved by society or facility management',
          'Immediate launch following location recce and sampling'
        ]
      }
    ],

    reviews: [
      {
        rating: '5.00 / 5',
        quote:
          '“Installing the Fruits of Life station in our HSR tech park lobby transformed late-evening snacking. Fresh mango parfaits and rose milk at 10 PM with zero effort from our admin team.”',
        author: 'Ananya Deshmukh',
        role: 'Workplace Experience Lead · Bengaluru'
      },
      {
        rating: '5.00 / 5',
        quote:
          '“Residents love grabbing oatmeal yogurt cans and fresh cut fruit right after morning walks. Daily refills keep every shelf stocked and crisp without preservatives.”',
        author: 'Rajesh Nair',
        role: 'MC Secretary · Koramangala Residences'
      },
      {
        rating: '5.00 / 5',
        quote:
          '“Our gym members reach for the chilled berry parfaits and fruit coolers straight after training. Zero installation cost and takes barely 14 square feet by reception.”',
        author: 'Vikram Kulkarni',
        role: 'Founder · Ironwood Fitness Studio'
      },
      {
        rating: '5.00 / 5',
        quote:
          '“The automated expiry lock gives our facility committee total peace of mind. Every PET can is airtight, recyclable, and feels freshly packed from a boutique patisserie.”',
        author: 'Meera Sundaram',
        role: 'Campus Operations · Indiranagar'
      },
      {
        rating: '5.00 / 5',
        quote:
          '“Adding Japanese sandwiches and cold pasta salads alongside the fruit desserts made the station our busiest corner on campus. The sampling session sealed the decision.”',
        author: 'Karthik Rao',
        role: 'Facilities Manager · Bellandur'
      },
      {
        rating: '5.00 / 5',
        quote:
          '“From recce to live launch took days, and the cloud monitoring means Dingo Vending knows when to replenish before a favorite flavour ever runs out.”',
        author: 'Priya Menon',
        role: 'Community Director · Whitefield'
      }
    ]
  };
})();
