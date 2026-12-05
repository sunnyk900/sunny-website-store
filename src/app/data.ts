export type Site = {
  id: number;
  name: string;
  url: string;
  category: string;
  desc: string;
  price: number;
  oldPrice: number;
  light?: boolean;
};

export const WA = "919005010049";
export const TG = "https://t.me/sunnyk900sk";
export const IG = "https://www.instagram.com/sunnyk900._/";

export const sites: Site[] = [
  {
    id: 1,
    name: "Modern Trendy Website Design",
    url: "https://modern-trendy-website-design.vercel.app/",
    category: "E-commerce",
    desc: "Luxury black and gold fashion store website for men's and women's collections.",
    price: 5999,
    oldPrice: 11999,
  },
  {
    id: 2,
    name: "Sunny Web Services",
    url: "https://sunny-web-services.vercel.app/",
    category: "Business",
    desc: "Premium black and gold website for a web design and development business.",
    price: 4999,
    oldPrice: 9999,
  },
  {
    id: 3,
    name: "Sunny Social Growth",
    url: "https://sunny-social-growth.vercel.app/",
    category: "Agency",
    desc: "Luxury website for a social media growth and promotion agency.",
    price: 3999,
    oldPrice: 7999,
  },
  {
    id: 4,
    name: "Sunny Enterprises Website Help",
    url: "https://sunny-enterprises-website-help.vercel.app/",
    category: "Business",
    desc: "Clean and professional website that helps a business get online fast.",
    price: 8099,
    oldPrice: 20099,
    light: true,
  },
  {
    id: 5,
    name: "Sunny K",
    url: "https://sunnykcom.netlify.app/",
    category: "Portfolio",
    desc: "Modern personal website with a clean layout and strong first impression.",
    price: 7009,
    oldPrice: 15900,
    light: true,
  },
  {
    id: 6,
    name: "Raj Chem Coffee",
    url: "https://raj-chem-coffee.preview.emergentagent.com/",
    category: "Restaurant",
    desc: "Warm and modern website for a coffee shop and cafe.",
    price: 2500,
    oldPrice: 6699,
    light: true,
  },
  {
    id: 7,
    name: "Magic Light Cafe",
    url: "https://magic-light-cafe.preview.emergentagent.com/",
    category: "Restaurant",
    desc: "Elegant cafe website with menu, gallery and contact details.",
    price: 3919,
    oldPrice: 8799,
  },
  {
    id: 8,
    name: "Shine Soft Wear",
    url: "https://shine-soft-wear.preview.emergentagent.com/",
    category: "E-commerce",
    desc: "Stylish fashion website for a clothing and apparel brand.",
    price: 3019,
    oldPrice: 6099,
    light: true,
  },
  {
    id: 9,
    name: "GoDaddy Website",
    url: "https://site-hjyqmkwiy.godaddysites.com/",
    category: "Business",
    desc: "Simple and affordable business website, ready to launch.",
    price: 2099,
    oldPrice: 4599,
    light: true,
  },
];

export const categories = [
  "Business",
  "E-commerce",
  "Portfolio",
  "Restaurant",
  "Agency",
  "Blog",
  "Education",
];

export const initialFilters = { q: "", cat: "All", sort: "featured", min: "", max: "" };

export const inr = (n: number) => "₹" + n.toLocaleString("en-IN");
export const off = (s: Site) => Math.round((1 - s.price / s.oldPrice) * 100);

export const field =
  "h-14 w-full rounded-full border border-yellow-700/40 bg-black/40 px-5 text-zinc-100 outline-none placeholder:text-zinc-500 focus:border-yellow-400";
export const menuItem =
  "block w-full rounded-xl px-4 py-3 text-left text-zinc-200 hover:bg-yellow-500/10 hover:text-yellow-300";
export const ring =
  "flex h-12 w-12 items-center justify-center rounded-full border border-yellow-700/40 bg-zinc-900/60 text-yellow-300 transition hover:border-yellow-400 hover:text-yellow-200";
export const footHead =
  "font-display sc text-2xl font-bold tracking-wider text-yellow-400";
export const footLink =
  "text-left text-lg text-zinc-400 transition hover:text-yellow-300";
