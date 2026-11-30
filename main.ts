// Donut Duel entry — writes one complete donut recipe for 1 kg of
// high-protein flour to /output/entry.txt. Node 22+, standard library only.

import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `THE 1 KG HIGH-PROTEIN DONUT
Ingredients: 1000 g high-protein flour, 15 g instant yeast, 100 g sugar, 2 eggs (100 g), 450 g warm milk (40°C), 80 g soft butter, 20 g salt. Baker's %: milk 45, eggs 10, sugar 10, butter 8, salt 2, yeast 1.5.
1. Mix flour, yeast and sugar. Add eggs and milk; knead 8 min until smooth. Add butter and salt; knead 7 min more until elastic, dough 26°C. Rest 20 min so the strong flour relaxes.
2. Proof covered 60-75 min at 28°C until doubled. Punch down gently, roll to 1.5 cm, cut rings; rest 30 min until puffy.
3. Fry in oil at 175°C, 60-75 sec per side, until deep golden and crisp. Drain on a rack.
Glazes: (a) Vanilla: 200 g icing sugar + 3 tbsp milk + 1 tsp vanilla. (b) Cinnamon sugar: toss warm donuts in 150 g sugar + 2 tsp cinnamon.
Tips: keep oil at 175°C — cooler oil soaks in, hotter browns before the centre cooks. Proof fully; under-proofed donuts stay dense. Fry 4-5 at a time so the oil stays hot, and glaze while warm so it sets thin.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
