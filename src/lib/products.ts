
export type WebsiteProduct = {
  id: number;
  slug: string;
  name: string;
  category: string;
  demoUrl: string;
  price: number;
  originalPrice: number;
  description: string;
};

export const products: WebsiteProduct[] = [
  {
    id: 1,
    slug: "sunny-web-services",
    name: "Sunny Web Services",
    category: "Business",
    demoUrl: "https://sunny-web-services.vercel.app/",
    price: 499,
    originalPrice: 999,
    description: "Professional website design and development showcase."
  },
  {
    id: 2,
    slug: "sunny-social-growth",
    name: "Sunny Social Growth",
    category: "Digital Marketing",
    demoUrl: "https://sunny-social-growth.vercel.app/",
    price: 399,
    originalPrice: 799,
    description: "Social media growth and digital marketing website."
  },
  {
    id: 3,
    slug: "modern-trendy-website-design",
    name: "Modern Trendy Website Design",
    category: "Creative",
    demoUrl: "https://modern-trendy-website-design.vercel.app/",
    price: 299,
    originalPrice: 599,
    description: "Modern and trendy website design showcase."
  },
  {
    id: 4,
    slug: "sunny-enterprises-website-help",
    name: "Sunny Enterprises Website Help",
    category: "Business",
    demoUrl: "https://sunny-enterprises-website-help.vercel.app/",
    price: 399,
    originalPrice: 799,
    description: "Website assistance and business services."
  },
  {
    id: 5,
    slug: "sunny-k",
    name: "Sunny K",
    category: "Portfolio",
    demoUrl: "https://sunnykcom.netlify.app",
    price: 299,
    originalPrice: 599,
    description: "Sunny K website showcase."
  },
  {
    id: 6,
    slug: "raj-chem-coffee",
    name: "Raj Chem Coffee",
    category: "Restaurant",
    demoUrl: "https://raj-chem-coffee.preview.emergentagent.com/",
    price: 399,
    originalPrice: 799,
    description: "Coffee brand website showcase."
  },
  {
    id: 7,
    slug: "magic-light-cafe",
    name: "Magic Light Cafe",
    category: "Restaurant",
    demoUrl: "https://magic-light-cafe.preview.emergentagent.com/",
    price: 399,
    originalPrice: 799,
    description: "Cafe website showcase."
  },
  {
    id: 8,
    slug: "shine-soft-wear",
    name: "Shine Soft Wear",
    category: "Fashion",
    demoUrl: "https://shine-soft-wear.preview.emergentagent.com/",
    price: 399,
    originalPrice: 799,
    description: "Fashion and clothing website showcase."
  },
  {
    id: 9,
    slug: "godaddy-website",
    name: "GoDaddy Website",
    category: "Business",
    demoUrl: "https://site-hjyqmkwiy.godaddysites.com/",
    price: 299,
    originalPrice: 599,
    description: "Website demo showcase."
  }
];
