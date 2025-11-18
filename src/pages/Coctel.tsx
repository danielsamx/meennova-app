import { SimpleGrid } from "@mantine/core";
import type { cocktailType } from "../components/cocktail/cocktail-type";
import CockTailCard from "../components/cocktail/cocktail-card";

export const cocktails: cocktailType[] = [
  {
    id: 1,
    title: "Sunset Breeze",
    img: "https://static.vecteezy.com/system/resources/previews/057/446/168/non_2x/refreshing-bay-breeze-cocktail-with-citrus-and-mint-on-a-bright-transparent-background-bay-breeze-cocktail-isolated-on-transparent-background-free-png.png",
    description:
      "Una mezcla refrescante de jugo de naranja, vodka y un toque de granadina.",
    price: "8.50",
    tag: ["frutal", "dulce", "refrescante"],
  },
  {
    id: 2,
    title: "Emerald Splash",
    img: "https://images.squarespace-cdn.com/content/v1/6011ad2229b1ee6b6c841223/1630468741193-COBUF615PLGMQOGW7JSV/Alize%2BThe%2BEmerald%2BIsle%2BCentered.png?format=1500w",
    description: "Cóctel verde vibrante con kiwi, ron blanco y hierbabuena.",
    price: "9.00",
    tag: ["tropical", "verde", "suave"],
  },
  {
    id: 3,
    title: "Night Velvet",
    img: "https://images.cocktailflow.com/v1/cocktail/w_300,h_540/cocktail_blackand_tan-1.png",
    description:
      "Un trago oscuro y elegante con whisky, café frío y crema ligera.",
    price: "11.00",
    tag: ["fuerte", "amargo", "nocturno"],
  },
  {
    id: 4,
    title: "Blue Horizon",
    img: "https://divasbeverages.com.au/wp-content/uploads/elementor/thumbs/blue_horizon-r87arv40s5ntizap2t45sk0h2eylg9hlypqrb9e70g.webp",
    description: "Coctel azul brillante con curaçao, limón y ginebra.",
    price: "10.50",
    tag: ["cítrico", "colorido", "exótico"],
  },
  {
    id: 5,
    title: "Tropical Kiss",
    img: "data:image/jpeg;base64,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",
    description: "Mezcla cremosa de piña, coco y ron estilo piña colada.",
    price: "7.99",
    tag: ["cremoso", "caribeño", "dulce"],
  },
  {
    id: 6,
    title: "Berry Storm",
    img: "https://gardenandgun.com/wp-content/uploads/2021/07/cocktails-dark-n-stormy-mobile.png",
    description: "Explosión de frutos rojos con vodka y un toque de limón.",
    price: "9.75",
    tag: ["frutal", "intenso", "rojo"],
  },
];

export default function CoctelPage() {
  return (
    <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="lg">
      {cocktails.map((cocktail) => (
        <CockTailCard key={cocktail.id} {...cocktail} />
      ))}
    </SimpleGrid>
  );
}
