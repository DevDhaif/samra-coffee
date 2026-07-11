

export type Product = {
  id: string;
  roast: number;
  price: number;
  color: string;
};

export const products: Product[] = [
  { id: "khawlani-reserve", roast: 4, price: 89, color: "var(--color-terracotta)" },
  { id: "faifa-peaks", roast: 3, price: 79, color: "var(--color-leaf)" },
  { id: "morning-cloud", roast: 2, price: 84, color: "var(--color-sun)" },
  { id: "samra-dark", roast: 5, price: 75, color: "var(--color-espresso)" },
];
