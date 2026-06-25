import watchOne from "../assets/products/watch-1.png";
import watchTwo from "../assets/products/watch-2.png";
import watchThree from "../assets/products/watch-3.png";

export const productsData = [
  {
    id: 1,
    name: "Aurum Celestia",
    brand: "Lux Atelier",
    category: "Montre habillee",
    movement: "Automatique",
    description: "Une montre elegante avec une finition premium.",
    details: "Aurum Celestia est pensee pour les clients qui cherchent une montre sobre, raffinee et durable.",
    price: 12400,
    rating: 4.9,
    available: true,
    image: watchOne,
    caseSize: "40mm",
    specs: [
      ["Boitier", "Acier poli finition or rose"],
      ["Verre", "Saphir bombe"],
      ["Etancheite", "50m"]
    ]
  },
  {
    id: 2,
    name: "Noir Regatta",
    brand: "Lux Atelier",
    category: "Chronographe sport",
    movement: "Chronographe automatique",
    description: "Un modele sombre et sportif pour les amateurs de precision.",
    details: "Noir Regatta combine presence visuelle, esprit sport et finition haut de gamme.",
    price: 15800,
    rating: 4.8,
    available: true,
    image: watchTwo,
    caseSize: "42mm",
    specs: [
      ["Boitier", "Titane brosse"],
      ["Verre", "Saphir antireflet"],
      ["Etancheite", "100m"]
    ]
  },
  {
    id: 3,
    name: "Glacier Prime",
    brand: "Maison Horlogere",
    category: "Montre de plongee",
    movement: "Automatique suisse",
    description: "Une montre claire, moderne et raffinee.",
    details: "Glacier Prime apporte une lecture claire, une bonne robustesse et un style contemporain.",
    price: 13200,
    rating: 4.7,
    available: false,
    image: watchThree,
    caseSize: "41mm",
    specs: [
      ["Boitier", "Acier inoxydable"],
      ["Verre", "Saphir"],
      ["Etancheite", "100m"]
    ]
  }
];
