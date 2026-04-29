import p1 from "../assets/products/1.png";
import p10 from "../assets/products/10.png";
import p11 from "../assets/products/11.png";
import p12 from "../assets/products/12.png";
import p13 from "../assets/products/13.png";
import p20 from "../assets/products/20.png";

export const PRODUCTS = [
  { id: 1, name: "BACUBA Bag (with print & w/o handle)", 
    price: 8.00, 
    sizes: ["Small", "Medium", "Large", "XL"],
    category: "Without handle", 
    color: "#43a047", 
    ecoBenefit: "Please read before placing an order!", 
    desc: "Sturdy, breathable bags woven from surplus wheat straw.", 
    badge: "With Print",
    images:[p10, p11, p12, p13, p20],
    main:[p1]

  },
  { id: 2, name: "BACUBA Bag (with print & with handle)", 
    price: 8.50, 
    sizes: ["Small", "Medium", "Large", "XL"],
    category: "With handle", 
    color: "#43a047", 
    ecoBenefit: "Please read before placing an order!", 
    desc: "Crafted from sugarcane bagasse. Fully compostable within 90 days.", 
    badge: "With Print",
    images:[p10, p11, p12, p13, p20],
    main:[p1]
  },
  { id: 3, name: "BACUBA Bag (w/o print & w/o handle)", 
    price: 5.00, 
    sizes: ["Small", "Medium", "Large", "XL"],
    category: "Without handle", 
    color: "#43a047", 
    ecoBenefit: "Please read before placing an order!", 
    desc: "Handcrafted from banana plant stems.", 
    badge: "Without Print",
    images:[p10, p11, p12, p13, p20],
    main:[p1]
  },
  { id: 4, name: "BACUBA Bag (w/o print & with handle)", 
    price: 5.50, 
    sizes: ["Small", "Medium", "Large", "XL"],
    category: "With handle", 
    color: "#43a047", 
    ecoBenefit: "Please read before placing an order!", 
    desc: "Light bags formed from compressed rice husk.", 
    badge: "Without Print",
    images:[p10, p11, p12, p13, p20],
    main:[p1]
  },
  ];


export const STATS = [
  { value: "47,200", label: "Trees Saved", sub: "Through plastic-free packaging" },
  { value: "12.4T", label: "Waste Repurposed", sub: "Agricultural byproducts used" },
  { value: "3,800+", label: "Businesses Switched", sub: "From plastic to eco-bags" },
  { value: "890kg", label: "CO2 Avoided", sub: "Per month, collectively" },
];

export const FEATURES = [
  { title: "Custom Branded Bags", desc: "Your logo, our eco materials. Premium branded packaging that tells your story." }, 
  { title: "Agri-Waste Compostable", desc: "100% from agricultural waste. Fully compostable — returns to earth in 90 days." },
  { title: "No-Bag Option", desc: "At checkout, choose zero packaging. Your items arrive wrapped in recycled newsprint only." },
];