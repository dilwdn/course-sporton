export type Product = {
  id: string;
  slug: string;
  name: string;
  category: string;
  price: number;
  imgUrl: string;
  description: string;
  features: string[];
  legacySlugs?: string[];
};

export const productList: Product[] = [
  {
    id: "sportson-sprint-pro",
    slug: "sportson-sprint-pro",
    name: "SportsOn Sprint Pro",
    category: "Running",
    price: 450000,
    imgUrl: "product-1.png",
    description:
      "Sepatu lari ringan dengan teknologi cushioning responsif untuk kenyamanan maksimal saat latihan maupun race day.",
    features: ["Ringan dan responsif", "Cushioning premium", "Grip stabil di berbagai permukaan"],
    legacySlugs: ["SportsOn Product 1"],
  },
  {
    id: "sportson-aero-run",
    slug: "sportson-aero-run",
    name: "SportsOn Aero Run",
    category: "Running",
    price: 250000,
    imgUrl: "product-2.png",
    description:
      "Pilihan ideal untuk pelari yang mengutamakan kecepatan, kenyamanan, dan desain modern yang stylish.",
    features: ["Tekstur breathable", "Dukungan arch yang baik", "Sesuai untuk daily run"],
    legacySlugs: ["SportsOn Product 2"],
  },
  {
    id: "sportson-pace-x",
    slug: "sportson-pace-x",
    name: "SportsOn Pace X",
    category: "Running",
    price: 230000,
    imgUrl: "product-3.png",
    description:
      "Dirancang untuk performa konsisten selama latihan harian dengan bobot yang lebih ringan.",
    features: ["Berat lebih ringan", "Kaki terasa stabil", "Tahan lama untuk pemakaian rutin"],
    legacySlugs: ["SportsOn Product 3"],
  },
  {
    id: "sportson-hypersoccer-v2",
    slug: "sportson-hypersoccer-v2",
    name: "SportsOn HyperSoccer v2",
    category: "Football",
    price: 458000,
    imgUrl: "product-4.png",
    description:
      "Sepatu sepak bola dengan desain agresif, traksi tajam, dan fit yang presisi untuk kontrol maksimal di lapangan.",
    features: ["Traksi superior", "Fit presisi", "Desain premium dengan aksen merah"],
    legacySlugs: ["SportsOn Product 4"],
  },
  {
    id: "sportson-elite-court",
    slug: "sportson-elite-court",
    name: "SportsOn Elite Court",
    category: "Basketball",
    price: 550000,
    imgUrl: "product-5.png",
    description:
      "Performa tinggi untuk permainan cepat dengan dukungan ankle dan responsivitas optimal.",
    features: ["Dukungan lateral kuat", "Cushioning responsif", "Cocok untuk court indoor"],
  },
  {
    id: "sportson-trail-x",
    slug: "sportson-trail-x",
    name: "SportsOn Trail X",
    category: "Outdoor",
    price: 650000,
    imgUrl: "product-6.png",
    description:
      "Tahan pada medan outdoor dengan sol yang kokoh dan perlindungan ekstra untuk aktivitas aktif.",
    features: ["Sol kuat untuk trail", "Perlindungan kaki", "Ideal untuk outdoor"],
  },
];

export const getProductById = (id: string) => {
  const normalizedId = id.toLowerCase();

  return productList.find((product) => {
    const matchesId = product.id.toLowerCase() === normalizedId;
    const matchesSlug = product.slug.toLowerCase() === normalizedId;
    const matchesLegacySlug = product.legacySlugs?.some(
      (legacySlug) => legacySlug.toLowerCase() === normalizedId
    );

    return matchesId || matchesSlug || matchesLegacySlug;
  });
};
