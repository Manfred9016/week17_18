/* =========================================================================
   Food of the Future — Interactive Bio-Lab (HTML / CSS / JS)
   Matches the @interactive dark-neon ESL classroom design system.
   ========================================================================= */

const courseData = {
  slug: "food_of_the_future",
  title: "Food of the Future: Lab-Grown Meat & Insects",
  levels: [
    {
      id: "basic",
      badge: "BASIC · CEFR A2",
      title: "Food of the Future — Basic",
      description: "Discover how vertical farms, lab-grown meat, and crunchy insects could help feed 10 billion people.",
      reading: [
        {
          section: "A Growing World",
          text: "What did you eat for lunch today? Maybe you had a bowl of rice with pork, a chicken bento box, or a plate of noodles. Food is a big part of our daily lives. However, the world's population—the total number of people living on Earth—is growing fast. By the year 2050, there could be almost 10 billion people on our planet. Feeding everyone will not be easy. Traditional farming needs huge amounts of water, energy, and farmland. In crowded places like Taiwan, flat land for farming is already limited. Raising millions of cows and pigs also hurts the environment. Because of this, scientists and farmers are asking an important question: what will we eat in the future?"
        },
        {
          section: "Farming Up, Not Out — Vertical Farming",
          text: "One exciting answer is vertical farming. Instead of planting crops across wide open fields, farmers grow food upward in tall, stacked shelves—almost like a skyscraper for plants! These farms are built indoors, sometimes inside old warehouses or even near city MRT stations. Special LED lights replace the sun, and computers control the water and temperature. Vertical farms use up to 90 percent less water and fewer resources than outdoor farms. Because the plants grow right inside the city, vegetables like lettuce and strawberries arrive at supermarkets fresh, clean, and safe from typhoons."
        },
        {
          section: "Meat Without the Farm — Lab-Grown Protein",
          text: "Many people love eating beef, pork, and chicken because meat is full of protein, which helps our muscles grow strong. What if we could eat real meat without raising or hurting any animals? That is the idea behind lab-grown meat. Scientists take a few tiny cells from a healthy animal and place them in a clean laboratory. They feed the cells warm water, vitamins, and minerals until the cells multiply and grow into real meat! This new method uses much less land and creates far less pollution than regular cattle farms. Today, lab-grown chicken is already served in a few restaurants in Singapore and the United States."
        },
        {
          section: "Crunchy Snacks? Eating Insects",
          text: "Another surprising food of the future has actually been eaten for thousands of years: insects! The practice of eating insects is called entomophagy (\"en-tuh-MOF-uh-jee\"). Around two billion people worldwide already eat bugs such as crickets, grasshoppers, and mealworms—you may even have seen fried insects at night markets in Thailand or Southeast Asia. Insects are packed with protein, iron, and healthy nutrients. Raising crickets needs only a tiny fraction of the food, water, and space that cows need. Today, some companies even grind crickets into powder to make protein bars, chips, and pasta!"
        },
        {
          section: "Would You Try It?",
          text: "Even if future foods are healthy and good for the planet, getting people to try them is a big challenge. Many people feel nervous about the texture—how a food feels in your mouth—or simply think eating bugs sounds strange. Yet food tastes change over time. Long ago, raw fish like sushi seemed unusual to many Westerners, and now it is famous around the world! Being curious and open-minded helps us discover new foods. When insects are baked into crispy snacks or lab-grown burgers are grilled with tasty sauces, many people say they taste surprisingly delicious."
        },
        {
          section: "Our Future Plate",
          text: "In the future, our dinner plates will probably look a little different. We will not suddenly stop eating our favorite traditional dishes, but we will add smarter, more sustainable foods that protect Earth for the next generation. From skyscraper lettuce and lab-grown chicken nuggets to cricket-flour cookies, science is giving us creative new ways to feed the world. The next time you sit down for a meal, think about where your food came from—and ask yourself which future food you would be brave enough to try first!"
        }
      ],
      vocabulary: [
        { word: "population", pos: "n.", definition: "The total number of people living in a place or on Earth.", chinese: "人口", icon: "🌍", example_en: "The world's population is growing fast.", example_zh: "世界的人口正在快速成長。" },
        { word: "traditional", pos: "adj.", definition: "Following old or usual ways of doing things.", chinese: "傳統的", icon: "🏮", example_en: "Traditional farming needs huge amounts of water and land.", example_zh: "傳統農業需要大量的水和土地。" },
        { word: "farmland", pos: "n.", definition: "Land used for growing crops or raising animals.", chinese: "農地", icon: "🌾", example_en: "In Taiwan, flat farmland is limited.", example_zh: "在台灣，平坦的農地十分有限。" },
        { word: "environment", pos: "n.", definition: "The natural world around us, including air, water, and land.", chinese: "環境", icon: "🌿", example_en: "Raising millions of cows can hurt the environment.", example_zh: "飼養數百萬頭牛可能會傷害環境。" },
        { word: "vertical", pos: "adj.", definition: "Going straight up and down, like a tall building.", chinese: "垂直的", icon: "🏢", example_en: "Vertical farming grows crops on tall, stacked shelves.", example_zh: "垂直農業在層層堆疊的高架上種植作物。" },
        { word: "indoors", pos: "adv.", definition: "Inside a building rather than outside.", chinese: "在室內", icon: "🏠", example_en: "Vertical farms are built indoors under LED lights.", example_zh: "垂直農場建在室內的LED燈光下。" },
        { word: "resources", pos: "n. pl.", definition: "Useful supplies such as water, land, and energy.", chinese: "資源", icon: "💧", example_en: "Vertical farms use fewer resources than outdoor farms.", example_zh: "垂直農場比戶外農場使用更少的資源。" },
        { word: "fresh", pos: "adj.", definition: "Newly picked or made; not old or stale.", chinese: "新鮮的", icon: "🍓", example_en: "Vegetables from city farms arrive fresh at supermarkets.", example_zh: "來自城市農場的蔬菜送達超市時依然新鮮。" },
        { word: "protein", pos: "n.", definition: "A substance in food that helps build strong muscles.", chinese: "蛋白質", icon: "💪", example_en: "Meat, beans, and insects are all rich in protein.", example_zh: "肉類、豆類和昆蟲都富含蛋白質。" },
        { word: "cells", pos: "n. pl.", definition: "The tiny building blocks that make up all living things.", chinese: "細胞", icon: "🔬", example_en: "Scientists grow real meat from a few animal cells.", example_zh: "科學家利用少量動物細胞培育出真正的肉。" },
        { word: "laboratory", pos: "n.", definition: "A clean room equipped for scientific research and experiments.", chinese: "實驗室", icon: "🧪", example_en: "Lab-grown meat is developed inside a clean laboratory.", example_zh: "實驗室培育肉是在乾淨的實驗室中研發的。" },
        { word: "pollution", pos: "n.", definition: "Harmful waste or gases that make air, water, or land dirty.", chinese: "汙染", icon: "🏭", example_en: "New food methods create far less pollution.", example_zh: "新的食物生產方式造成的汙染少得多。" },
        { word: "insects", pos: "n. pl.", definition: "Small six-legged creatures such as crickets and grasshoppers.", chinese: "昆蟲", icon: "🦗", example_en: "Around two billion people already eat insects.", example_zh: "全球約有二十億人已經在吃昆蟲。" },
        { word: "entomophagy", pos: "n.", definition: "The practice of eating insects as food.", chinese: "食蟲習俗", icon: "🍽️", example_en: "Entomophagy has been practiced for thousands of years.", example_zh: "食蟲習俗已經流傳了數千年。" },
        { word: "nutrients", pos: "n. pl.", definition: "Healthy substances in food that your body needs to grow.", chinese: "營養素", icon: "🥗", example_en: "Insects are packed with iron and healthy nutrients.", example_zh: "昆蟲富含鐵質與健康的營養素。" },
        { word: "texture", pos: "n.", definition: "The way food or an object feels when you touch or chew it.", chinese: "口感／質地", icon: "😋", example_en: "Some people worry about the crunchy texture of bugs.", example_zh: "有些人會擔心昆蟲酥脆的口感。" },
        { word: "curious", pos: "adj.", definition: "Eager to learn about or try something new.", chinese: "好奇的", icon: "🔍", example_en: "Being curious helps us discover new foods.", example_zh: "保持好奇心能幫助我們發掘新食物。" },
        { word: "sustainable", pos: "adj.", definition: "Able to continue for a long time without harming nature.", chinese: "永續的", icon: "♻️", example_en: "Future diets will include more sustainable foods.", example_zh: "未來的飲食將會包含更多永續食物。" }
      ],
      questions: [
        { type: "mc", q: "1. By the year 2050, about how many people could be living on Earth?", options: ["2 billion", "5 billion", "10 billion", "20 billion"], answer: 2 },
        { type: "mc", q: "2. Which of the following is an advantage of vertical farming?", options: ["It needs huge open fields in the countryside.", "It uses up to 90% less water and protects crops from typhoons.", "It only works during the summer.", "It raises cows inside tall buildings."], answer: 1 },
        { type: "mc", q: "3. How do scientists make lab-grown meat?", options: ["By mixing vegetables with food coloring", "By growing real animal cells in a clean laboratory", "By grinding crickets into powder", "By freezing regular meat for a long time"], answer: 1 },
        { type: "fill", q: "4. The practice of eating insects is called __________.", answer: "entomophagy" }
      ],
      activities: {
        crossword: {
          rows: 12,
          cols: 15,
          across: [
            { num: 4, row: 1, col: 0, answer: "PROTEIN", clue: "Nutrient in meat, beans, and insects that builds muscle" },
            { num: 5, row: 3, col: 1, answer: "SUSTAINABLE", clue: "Able to continue without harming nature" },
            { num: 7, row: 6, col: 3, answer: "FARMLAND", clue: "Land used for growing crops or raising animals" },
            { num: 8, row: 8, col: 8, answer: "TEXTURE", clue: "How a food feels in your mouth" },
            { num: 9, row: 11, col: 3, answer: "INDOORS", clue: "Inside a building rather than outside" }
          ],
          down: [
            { num: 1, row: 0, col: 1, answer: "FRESH", clue: "Newly picked; not old or stale" },
            { num: 2, row: 0, col: 4, answer: "VERTICAL", clue: "Growing upward in tall stacked shelves" },
            { num: 3, row: 0, col: 10, answer: "CELLS", clue: "Tiny building blocks of all living things" },
            { num: 6, row: 5, col: 9, answer: "INSECTS", clue: "Six-legged creatures like crickets and mealworms" }
          ]
        },
        wordsearchWords: ["VERTICAL", "PROTEIN", "INSECTS", "TEXTURE", "CURIOUS", "FARMLAND", "INDOORS", "CELLS", "FRESH", "NUTRIENTS"],
        synonyms: [
          { word: "sustainable", synonym: "eco-friendly" },
          { word: "traditional", synonym: "classic" },
          { word: "fresh", synonym: "newly picked" },
          { word: "curious", synonym: "inquisitive" },
          { word: "insects", synonym: "bugs" },
          { word: "indoors", synonym: "inside" },
          { word: "resources", synonym: "supplies" },
          { word: "pollution", synonym: "contamination" },
          { word: "environment", synonym: "nature" },
          { word: "huge", synonym: "enormous" }
        ],
        teamquiz: [
          { category: "Global Facts", points: 10, q: "About how many people might live on Earth by the year 2050?", answer: "Almost 10 billion people!" },
          { category: "Vertical Farming", points: 15, q: "What replaces sunlight inside an indoor vertical farm?", answer: "Special LED lights." },
          { category: "Vertical Farming", points: 15, q: "Up to how much LESS water can vertical farms use compared to outdoor farms?", answer: "Up to 90% less water!" },
          { category: "Lab-Grown Meat", points: 20, q: "What tiny living building blocks do scientists use to grow lab-grown meat?", answer: "Animal cells (fed with warm water, vitamins, and minerals)." },
          { category: "Lab-Grown Meat", points: 15, q: "Name ONE country mentioned in the reading where lab-grown chicken is already served.", answer: "Singapore or the United States." },
          { category: "Entomophagy", points: 20, q: "What is the scientific word for eating insects—and how many people worldwide already eat them?", answer: "Entomophagy — about 2 billion people worldwide!" },
          { category: "Food Culture", points: 15, q: "What famous Japanese raw-fish dish once seemed unusual to Westerners before becoming popular?", answer: "Sushi!" },
          { category: "Bonus Debate", points: 25, q: "TEAM CHALLENGE: Pitch cricket-flour cookies to your classmates in 2 English sentences!", answer: "Teacher awards points for creative, persuasive English!" }
        ]
      }
    },
    {
      id: "intermediate",
      badge: "INTERMEDIATE · CEFR B1",
      title: "Food of the Future — Intermediate",
      description: "Examine how vertical agriculture, cultivated meat, and edible insects address climate change and global food security.",
      reading: [
        {
          section: "Feeding Billions in a Changing World",
          text: "Think about your favorite meal—perhaps beef noodle soup, crispy fried chicken, or a juicy burger. Now imagine trying to serve meals like that to nearly 10 billion people every single day. As the global population continues to rise, our current food system is under serious pressure. Raising livestock such as cattle, pigs, and chickens already uses most of the world's agricultural land and enormous amounts of fresh water. At the same time, climate change is bringing hotter summers, stronger typhoons, and unpredictable droughts that make outdoor farming harder. To feed humanity without damaging our planet, scientists and chefs are searching for alternative ways to produce food."
        },
        {
          section: "Skyscraper Farms — Vertical Farming",
          text: "One promising solution is vertical farming—growing crops in stacked indoor layers inside high-tech buildings. Rather than relying on sunshine and soil, vertical farms use energy-saving LED lights and nutrient-rich water mist to feed plant roots directly. This system is remarkably efficient, using up to 95 percent less water than conventional fields while producing food 365 days a year. Because crops grow in sealed, climate-controlled rooms, farmers do not need chemical pesticides to fight off pests or diseases. For densely populated urban areas like Taipei, Tokyo, and Singapore, vertical farms turn empty city spaces into reliable, typhoon-proof sources of fresh produce right next door to consumers."
        },
        {
          section: "Growing Meat in a Lab",
          text: "For people who do not want to give up meat, researchers are developing lab-grown meat—also known as cultivated meat. Unlike plant-based veggie burgers made from soy or peas, cultivated meat is genuine animal meat grown directly from real animal cells inside stainless-steel bioreactors. Scientists feed the cells amino acids, sugars, and vitamins so they naturally develop into muscle tissue rich in protein. Producing meat this way could dramatically cut land use, reduce animal suffering, and lower the greenhouse gases that trap heat in Earth's atmosphere. Although cultivated meat is still expensive to make at large scale, prices are steadily falling as technology improves."
        },
        {
          section: "Entomophagy — Insects on the Menu",
          text: "While lab-grown meat sounds futuristic, another eco-friendly protein source is ancient: entomophagy, the practice of eating insects. More than 2,000 edible insect species—including crickets, mealworms, and bamboo worms—are already part of traditional diets for roughly two billion people across Asia, Africa, and Latin America. Gram for gram, crickets offer as much protein as beef along with essential nutrients like iron, zinc, and vitamin B12, while requiring a tiny fraction of the feed, water, and space. Because insects multiply rapidly and produce almost no methane, experts view them as one of the most sustainable foods on Earth."
        },
        {
          section: "The Challenge of Taste and Culture",
          text: "If vertical greens, lab-grown burgers, and cricket protein bars are so smart for the planet, why aren't they already at every convenience store? The biggest barrier is often psychology, not science. People have strong cultural habits around food, and unfamiliar ingredients can trigger hesitation about flavor or texture. However, food culture is constantly evolving—foods once considered unusual or \"poor people's food,\" like lobster and sushi, eventually became mainstream favorites worldwide. Today, food innovation focuses on making future foods familiar and delicious, such as blending cricket powder into chocolate cookies or crafting lab-grown dumplings that taste just like home."
        },
        {
          section: "Rethinking What Is on Our Plate",
          text: "The food of the future is not about erasing beloved local dishes or forcing everyone to eat bugs overnight. Instead, it is about expanding our menu so that human diets and nature can thrive together. Vertical farms can bring ultra-fresh greens into crowded cities, cultivated meat can satisfy meat lovers with a smaller environmental footprint, and edible insects can offer high-efficiency nutrition. As young global citizens, staying curious and informed allows us to shape a healthier planet—one meal at a time."
        }
      ],
      vocabulary: [
        { word: "population", pos: "n.", definition: "The total number of people living in a region or the world.", chinese: "人口", icon: "🌍", example_en: "The global population is expected to reach nearly 10 billion.", example_zh: "全球人口預計將達到近一百億。" },
        { word: "livestock", pos: "n.", definition: "Farm animals such as cows, pigs, and chickens raised for food.", chinese: "牲畜／家畜", icon: "🐄", example_en: "Raising livestock uses most of the world's agricultural land.", example_zh: "飼養牲畜占用了全球大部分的農業用地。" },
        { word: "climate change", pos: "n.", definition: "Long-term shifts in global temperatures and weather patterns.", chinese: "氣候變遷", icon: "🌡️", example_en: "Climate change brings hotter summers and stronger typhoons.", example_zh: "氣候變遷帶來更炎熱的夏天與更強烈的颱風。" },
        { word: "alternative", pos: "adj.", definition: "Offering a different choice or substitute for the usual option.", chinese: "替代的", icon: "🔀", example_en: "Scientists are developing alternative ways to produce food.", example_zh: "科學家正在開發替代的食物生產方式。" },
        { word: "vertical", pos: "adj.", definition: "Arranged upward in stacked levels rather than spread horizontally.", chinese: "垂直的", icon: "🏢", example_en: "Vertical farming grows crops in stacked indoor layers.", example_zh: "垂直農業在室內的堆疊層架中種植作物。" },
        { word: "efficient", pos: "adj.", definition: "Producing good results without wasting time, water, or energy.", chinese: "高效率的", icon: "⚡", example_en: "Indoor farms are remarkably efficient with water.", example_zh: "室內農場的用水效率非常高。" },
        { word: "pesticides", pos: "n. pl.", definition: "Chemicals sprayed on crops to kill harmful insects or plant diseases.", chinese: "農藥／殺蟲劑", icon: "🚫", example_en: "Sealed vertical farms do not need chemical pesticides.", example_zh: "密閉的垂直農場不需要化學農藥。" },
        { word: "urban", pos: "adj.", definition: "Relating to a city or densely populated town.", chinese: "都市的", icon: "🏙️", example_en: "Urban areas like Taipei benefit from indoor city farms.", example_zh: "像台北這樣的都市地區能受惠於室內城市農場。" },
        { word: "cultivated", pos: "adj.", definition: "Grown or developed carefully in a controlled setting (such as a lab).", chinese: "培育的", icon: "🧫", example_en: "Cultivated meat is real animal meat grown from cells.", example_zh: "培育肉是利用細胞生長而成的真正動物肉。" },
        { word: "protein", pos: "n.", definition: "An essential nutrient needed for repairing and building body tissues.", chinese: "蛋白質", icon: "💪", example_en: "Crickets offer as much protein per gram as beef.", example_zh: "每克蟋蟀所含的蛋白質與牛肉相當。" },
        { word: "greenhouse gases", pos: "n. pl.", definition: "Gases like carbon dioxide and methane that trap heat in the atmosphere.", chinese: "溫室氣體", icon: "☁️", example_en: "Cultivated meat could greatly reduce greenhouse gases.", example_zh: "培育肉有望大幅減少溫室氣體排放。" },
        { word: "entomophagy", pos: "n.", definition: "The human practice of consuming insects as part of a diet.", chinese: "食蟲習俗", icon: "🦗", example_en: "Entomophagy is already common across parts of Asia and Africa.", example_zh: "食蟲習俗在亞洲與非洲部分地區已十分常見。" },
        { word: "edible", pos: "adj.", definition: "Safe and suitable to be eaten.", chinese: "可食用的", icon: "🍴", example_en: "More than 2,000 edible insect species exist worldwide.", example_zh: "全球有超過兩千種可食用的昆蟲。" },
        { word: "nutrients", pos: "n. pl.", definition: "Vital substances in food that support growth and health.", chinese: "營養素", icon: "🥗", example_en: "Insects contain key nutrients such as iron and vitamin B12.", example_zh: "昆蟲含有鐵與維生素B12等關鍵營養素。" },
        { word: "sustainable", pos: "adj.", definition: "Environmentally responsible and able to last without depleting Earth.", chinese: "永續的", icon: "♻️", example_en: "Experts consider insects one of the most sustainable foods.", example_zh: "專家認為昆蟲是最具永續性的食物之一。" },
        { word: "texture", pos: "n.", definition: "The physical feel or consistency of food in the mouth.", chinese: "口感／質地", icon: "😋", example_en: "Unfamiliar flavors or texture can make diners hesitate.", example_zh: "不熟悉的味道或口感可能會讓食客卻步。" },
        { word: "mainstream", pos: "adj.", definition: "Widely accepted and popular among most people.", chinese: "主流的", icon: "⭐", example_en: "Sushi eventually became a mainstream favorite worldwide.", example_zh: "壽司最終成為全球廣受歡迎的主流美食。" },
        { word: "innovation", pos: "n.", definition: "A creative new idea, method, or product.", chinese: "創新", icon: "💡", example_en: "Food innovation helps make sustainable meals delicious.", example_zh: "食品創新有助於讓永續餐點變得美味可口。" }
      ],
      questions: [
        { type: "mc", q: "1. Why are vertical farms especially useful for cities like Taipei, Tokyo, and Singapore?", options: ["They require large amounts of chemical pesticides.", "They can grow typhoon-proof fresh produce in densely populated urban areas year-round.", "They are the cheapest way to raise cattle and pigs.", "They rely entirely on natural sunlight and rainwater."], answer: 1 },
        { type: "mc", q: "2. How is cultivated meat different from plant-based veggie burgers?", options: ["Cultivated meat is made from soy and peas.", "Cultivated meat is real animal meat grown from animal cells.", "Cultivated meat contains no protein.", "Cultivated meat uses more farmland than cattle ranching."], answer: 1 },
        { type: "mc", q: "3. Which of the following is NOT mentioned as a benefit of eating insects?", options: ["They are rich in protein, iron, and vitamin B12.", "They need far less water, feed, and space than cows.", "They produce almost no methane gas.", "They automatically taste exactly like beef steak."], answer: 3 },
        { type: "fill", q: "4. Producing cultivated meat helps lower __________ __________, which trap heat in Earth's atmosphere.", answer: "greenhouse gases" }
      ],
      activities: {
        crossword: {
          rows: 11,
          cols: 14,
          across: [
            { num: 5, row: 1, col: 4, answer: "CULTIVATED", clue: "Real animal meat grown from cells in a lab" },
            { num: 6, row: 3, col: 2, answer: "TEXTURE", clue: "Physical feel of food when chewed" },
            { num: 7, row: 5, col: 0, answer: "EFFICIENT", clue: "Producing strong results without wasting water or energy" },
            { num: 8, row: 7, col: 2, answer: "URBAN", clue: "Relating to a city or densely populated area" },
            { num: 9, row: 10, col: 0, answer: "NUTRIENTS", clue: "Vital substances like iron and vitamin B12 in food" }
          ],
          down: [
            { num: 1, row: 0, col: 0, answer: "EDIBLE", clue: "Safe and suitable to eat" },
            { num: 2, row: 0, col: 5, answer: "SUSTAINABLE", clue: "Eco-friendly and able to last long-term" },
            { num: 3, row: 0, col: 8, answer: "LIVESTOCK", clue: "Farm animals such as cows, pigs, and chickens" },
            { num: 4, row: 0, col: 12, answer: "PESTICIDES", clue: "Chemicals sprayed to kill crop pests" }
          ]
        },
        wordsearchWords: ["CULTIVATED", "LIVESTOCK", "EFFICIENT", "PESTICIDES", "EDIBLE", "URBAN", "MAINSTREAM", "INNOVATION", "PROTEIN", "TEXTURE"],
        synonyms: [
          { word: "sustainable", synonym: "eco-friendly" },
          { word: "edible", synonym: "safe to eat" },
          { word: "efficient", synonym: "productive" },
          { word: "urban", synonym: "city" },
          { word: "alternative", synonym: "substitute" },
          { word: "mainstream", synonym: "widespread" },
          { word: "innovation", synonym: "invention" },
          { word: "cultivated", synonym: "lab-grown" },
          { word: "livestock", synonym: "farm animals" },
          { word: "enormous", synonym: "massive" }
        ],
        teamquiz: [
          { category: "Vertical Farming", points: 15, q: "Why don't sealed indoor vertical farms need chemical pesticides?", answer: "Because crops grow in sealed, climate-controlled rooms where pests and diseases cannot enter." },
          { category: "Vertical Farming", points: 15, q: "Up to what percentage LESS water do vertical farms use compared to conventional fields?", answer: "Up to 95% less water!" },
          { category: "Cultivated Meat", points: 20, q: "What is the key difference between cultivated meat and plant-based veggie burgers?", answer: "Cultivated meat is genuine animal meat grown from real animal cells, not soy or peas." },
          { category: "Cultivated Meat", points: 20, q: "Inside what kind of lab equipment do scientists grow cultivated meat cells?", answer: "Stainless-steel bioreactors." },
          { category: "Entomophagy", points: 20, q: "Roughly how many edible insect species exist worldwide?", answer: "More than 2,000 edible insect species!" },
          { category: "Entomophagy", points: 15, q: "Name TWO essential nutrients found in crickets besides protein.", answer: "Iron, zinc, or vitamin B12." },
          { category: "Food Psychology", points: 15, q: "Which TWO now-popular foods were once considered unusual or 'poor people's food'?", answer: "Lobster and sushi!" },
          { category: "Bonus Debate", points: 25, q: "TEAM CHALLENGE: Your city has one empty skyscraper—should it become a vertical farm or a cultivated-meat lab? Defend your choice in 20 seconds!", answer: "Teacher awards points for strongest English argument & teamwork!" }
        ]
      }
    }
  ]
};

/* =========================================================================
   Inline SVG Hero Artwork (Zero External Image Dependencies)
   ========================================================================= */

const LEVEL_ARTWORKS = {
  basic: `
    <svg viewBox="0 0 400 180" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bgBasic" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#0b1d2a"/>
          <stop offset="100%" stop-color="#132a24"/>
        </linearGradient>
        <linearGradient id="glowGreen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#4ade80"/>
          <stop offset="100%" stop-color="#38bdf8"/>
        </linearGradient>
      </defs>
      <rect width="400" height="180" fill="url(#bgBasic)"/>
      <circle cx="320" cy="40" r="65" fill="rgba(74,222,128,0.10)"/>
      <circle cx="80" cy="145" r="55" fill="rgba(56,189,248,0.09)"/>
      <!-- Vertical Farm Tower -->
      <rect x="65" y="34" width="90" height="118" rx="6" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
      <line x1="75" y1="62" x2="145" y2="62" stroke="#4ade80" stroke-width="3" stroke-linecap="round"/>
      <line x1="75" y1="92" x2="145" y2="92" stroke="#4ade80" stroke-width="3" stroke-linecap="round"/>
      <line x1="75" y1="122" x2="145" y2="122" stroke="#4ade80" stroke-width="3" stroke-linecap="round"/>
      <circle cx="92" cy="54" r="5" fill="#4ade80"/><circle cx="110" cy="54" r="5" fill="#86efac"/><circle cx="128" cy="54" r="5" fill="#4ade80"/>
      <circle cx="92" cy="84" r="5" fill="#4ade80"/><circle cx="110" cy="84" r="5" fill="#86efac"/><circle cx="128" cy="84" r="5" fill="#4ade80"/>
      <circle cx="92" cy="114" r="5" fill="#4ade80"/><circle cx="110" cy="114" r="5" fill="#86efac"/><circle cx="128" cy="114" r="5" fill="#4ade80"/>
      <!-- Bio Flask -->
      <path d="M235 42 L265 42 L265 72 L292 128 Q298 142 282 142 L218 142 Q202 142 208 128 L235 72 Z" fill="#0f172a" stroke="url(#glowGreen)" stroke-width="2.5"/>
      <path d="M222 115 L278 115 L286 132 Q289 138 280 138 L220 138 Q211 138 214 132 Z" fill="rgba(74,222,128,0.35)"/>
      <circle cx="244" cy="105" r="4" fill="#4ade80"/>
      <circle cx="258" cy="96" r="3" fill="#38bdf8"/>
      <circle cx="248" cy="84" r="2.5" fill="#facc15"/>
      <!-- Leaf Accent -->
      <path d="M322 135 Q325 82 365 72 Q360 120 322 135 Z" fill="rgba(74,222,128,0.28)" stroke="#4ade80" stroke-width="2"/>
      <line x1="322" y1="135" x2="356" y2="85" stroke="#4ade80" stroke-width="1.5"/>
    </svg>`,
  intermediate: `
    <svg viewBox="0 0 400 180" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bgInter" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#111833"/>
          <stop offset="100%" stop-color="#0f2537"/>
        </linearGradient>
      </defs>
      <rect width="400" height="180" fill="url(#bgInter)"/>
      <circle cx="200" cy="90" r="76" fill="rgba(56,189,248,0.08)"/>
      <!-- Hexagonal Bio Grid -->
      <polygon points="95,48 122,63 122,93 95,108 68,93 68,63" fill="none" stroke="#38bdf8" stroke-width="2"/>
      <polygon points="122,93 149,108 149,138 122,153 95,138 95,108" fill="rgba(74,222,128,0.12)" stroke="#4ade80" stroke-width="2"/>
      <polygon points="68,93 95,108 95,138 68,153 41,138 41,108" fill="none" stroke="#a78bfa" stroke-width="1.8"/>
      <!-- Stylized DNA / Protein Helix -->
      <path d="M190 30 Q240 60 190 90 Q140 120 190 150" fill="none" stroke="#38bdf8" stroke-width="3"/>
      <path d="M230 30 Q180 60 230 90 Q280 120 230 150" fill="none" stroke="#4ade80" stroke-width="3"/>
      <line x1="198" y1="45" x2="222" y2="45" stroke="#facc15" stroke-width="2"/>
      <line x1="196" y1="90" x2="224" y2="90" stroke="#a78bfa" stroke-width="2"/>
      <line x1="198" y1="135" x2="222" y2="135" stroke="#facc15" stroke-width="2"/>
      <!-- Globe Orbit -->
      <circle cx="318" cy="92" r="40" fill="rgba(56,189,248,0.12)" stroke="#38bdf8" stroke-width="2"/>
      <ellipse cx="318" cy="92" rx="40" ry="15" fill="none" stroke="#4ade80" stroke-width="1.6"/>
      <ellipse cx="318" cy="92" rx="16" ry="40" fill="none" stroke="#a78bfa" stroke-width="1.6"/>
    </svg>`
};

/* =========================================================================
   Application State & Utilities
   ========================================================================= */

const appContainer = document.getElementById("app-container");
const XP_STORAGE_KEY = "futureFoodLabXP";
let userXP = parseInt(localStorage.getItem(XP_STORAGE_KEY), 10) || 0;
let currentLevel = null;

// Reading state
let currentReadingIndex = 0;
let foundVocabSet = new Set();

// Quiz state
let currentQuestionIndex = 0;
let quizScore = 0;

// Flashcard state
let currentFlashcardIndex = 0;
let flashcardDeck = [];
let flashcardKeyHandler = null;

// Crossword state
let cwState = null;

// Word Search state
let wsState = null;

// Synonym Match state
let activeSynonyms = [];
let synonymIndex = 0;
let synonymScore = 0;

// Team Quiz state
let tqState = null;
let tqTimerInterval = null;

function escHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function updateXP(amount) {
  userXP += amount;
  localStorage.setItem(XP_STORAGE_KEY, String(userXP));
  const counter = document.getElementById("xp-counter");
  if (counter) {
    counter.textContent = `🌱 ${userXP} Bio Points`;
  }
}

function showToast(message, type = "info") {
  const container = document.getElementById("toast-container");
  if (!container) return;
  const el = document.createElement("div");
  el.className = `toast ${type}`;
  el.textContent = message;
  container.appendChild(el);
  setTimeout(() => {
    el.style.opacity = "0";
    el.style.transition = "opacity 0.25s";
    setTimeout(() => el.remove(), 260);
  }, 2100);
}

function cleanupListeners() {
  if (flashcardKeyHandler) {
    window.removeEventListener("keydown", flashcardKeyHandler);
    flashcardKeyHandler = null;
  }
  if (tqTimerInterval) {
    clearInterval(tqTimerInterval);
    tqTimerInterval = null;
  }
}

/* =========================================================================
   Particle Canvas Background
   ========================================================================= */

function initParticles() {
  const canvas = document.getElementById("particles");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const resize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };
  resize();
  window.addEventListener("resize", resize);

  const colors = ["#4ade80", "#38bdf8", "#a78bfa", "#facc15"];
  const particles = Array.from({ length: 42 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    size: Math.random() * 1.8 + 0.6,
    vx: Math.random() * 0.45 - 0.225,
    vy: Math.random() * 0.45 - 0.225,
    color: colors[Math.floor(Math.random() * colors.length)]
  }));

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const p of particles) {
      ctx.fillStyle = p.color;
      ctx.globalAlpha = 0.6;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
      p.x = (p.x + p.vx + canvas.width) % canvas.width;
      p.y = (p.y + p.vy + canvas.height) % canvas.height;
    }
    requestAnimationFrame(animate);
  }
  animate();
}

/* =========================================================================
   Home Screen & Activity Hub
   ========================================================================= */

function renderHome() {
  cleanupListeners();
  currentLevel = null;
  appContainer.innerHTML = `
    <section class="hero-intro animate-pop">
      <span class="hero-kicker">Interactive ESL Bio-Lab</span>
      <h2>Food of the Future: Lab-Grown Meat &amp; Insects</h2>
      <p>As Earth's population climbs toward 10 billion, explore vertical farming, cultivated protein, and entomophagy. Choose your level to begin.</p>
    </section>
    <div class="card-grid home-grid animate-pop">
      ${courseData.levels.map(level => `
        <div class="level-card" data-level="${level.id}">
          <div class="level-art">${LEVEL_ARTWORKS[level.id] || ""}</div>
          <span class="level-badge ${level.id === "intermediate" ? "inter" : ""}">${escHtml(level.badge)}</span>
          <h2>${escHtml(level.title)}</h2>
          <p>${escHtml(level.description)}</p>
        </div>
      `).join("")}
    </div>
  `;

  appContainer.querySelectorAll(".level-card[data-level]").forEach(card => {
    card.addEventListener("click", () => startLevel(card.dataset.level));
  });
}

function startLevel(levelId) {
  currentLevel = courseData.levels.find(l => l.id === levelId) || courseData.levels[0];
  foundVocabSet = new Set();
  renderMenu();
}

function renderMenu() {
  cleanupListeners();
  const hubs = [
    { id: "reading", icon: "📖", title: "Interactive Reading", desc: "6 sections · Find & highlight vocab", tag: "Core Lesson" },
    { id: "quiz", icon: "❓", title: "Knowledge Check", desc: "Comprehension MC & fill-in quiz", tag: "Core Lesson" },
    { id: "flashcards", icon: "🎴", title: "Vocab Flashcards", desc: `${currentLevel.vocabulary.length} 3D flip cards w/ definitions`, tag: "Core Lesson" },
    { id: "crossword", icon: "🔠", title: "Future Food Crossword", desc: "Interactive clue-based vocab grid", tag: "Game 1" },
    { id: "wordsearch", icon: "🔎", title: "Word Search", desc: "Find 10 hidden future-food terms", tag: "Game 2" },
    { id: "synonyms", icon: "🔗", title: "Synonym Match", desc: "Fast-paced 4-choice vocab match", tag: "Game 3" },
    { id: "teamquiz", icon: "🏆", title: "Team Quiz Showdown", desc: "Classroom scoreboard & trivia", tag: "Game 4" }
  ];

  appContainer.innerHTML = `
    <div class="top-bar-row">
      <button class="action-btn btn-inline" id="btn-switch-level">← Switch Level</button>
      <span class="level-badge ${currentLevel.id === "intermediate" ? "inter" : ""}" style="margin:0;">${escHtml(currentLevel.badge)}</span>
    </div>
    <h1 class="hub-title">${escHtml(currentLevel.title.toUpperCase())}</h1>
    <div class="card-grid animate-pop">
      ${hubs.map(h => `
        <div class="level-card" data-activity="${h.id}">
          <div class="hub-icon">${h.icon}</div>
          <h3>${escHtml(h.title)}</h3>
          <p>${escHtml(h.desc)}</p>
          <span class="hub-tag">${escHtml(h.tag)}</span>
        </div>
      `).join("")}
    </div>
  `;

  document.getElementById("btn-switch-level").addEventListener("click", renderHome);
  appContainer.querySelectorAll(".level-card[data-activity]").forEach(card => {
    card.addEventListener("click", () => {
      const act = card.dataset.activity;
      if (act === "reading") startReading();
      else if (act === "quiz") startQuiz();
      else if (act === "flashcards") startFlashcards();
      else if (act === "crossword") startCrossword();
      else if (act === "wordsearch") startWordSearch();
      else if (act === "synonyms") startSynonymMatch();
      else if (act === "teamquiz") startTeamQuiz();
    });
  });
}

/* =========================================================================
   Core Module 1: Interactive Reading + Find & Highlight Vocab
   ========================================================================= */

function startReading() {
  currentReadingIndex = 0;
  renderReading();
}

function renderReading() {
  cleanupListeners();
  const vocab = currentLevel.vocabulary;
  const passage = currentLevel.reading[currentReadingIndex];
  const isFirst = currentReadingIndex === 0;
  const isLast = currentReadingIndex === currentLevel.reading.length - 1;

  const cloudHTML = vocab.map((v, idx) => {
    const isFound = foundVocabSet.has(v.word.toLowerCase());
    return `<span class="cloud-word ${isFound ? "found" : ""}" data-vidx="${idx}">${escHtml(v.word)}</span>`;
  }).join("");

  // Tokenize raw passage text BEFORE escaping so HTML entities like apostrophes are never split
  const interactiveText = passage.text
    .split(/([A-Za-z0-9]+(?:-[A-Za-z0-9]+)*)/)
    .map((part, i) => {
      if (i % 2 === 0) return escHtml(part);
      const low = part.toLowerCase();
      const matched = vocab.find(v => {
        const vw = v.word.toLowerCase();
        return vw === low || vw.split(" ").includes(low);
      });
      const already = matched && foundVocabSet.has(matched.word.toLowerCase());
      return `<span class="interactive-word ${already ? "revealed" : ""}" data-word="${low}">${escHtml(part)}</span>`;
    })
    .join("");

  appContainer.innerHTML = `
    <div class="top-bar-row">
      <button class="action-btn btn-inline" id="btn-back-hub">← Back to Hub</button>
    </div>
    <div class="reading-container animate-pop">
      <div class="meta-strip">
        <span>SECTION ${currentReadingIndex + 1} OF ${currentLevel.reading.length}</span>
        <span style="color: var(--neon-green);">VOCAB FOUND: ${foundVocabSet.size} / ${vocab.length}</span>
      </div>

      <h2 style="color:#fff; font-size:1.15rem; margin-bottom:0.65rem;">Find &amp; Highlight Key Vocabulary</h2>
      <div class="word-cloud">${cloudHTML}</div>

      <div id="vocab-spotlight" class="vocab-spotlight empty">
        <span>💡 Click any key vocabulary word inside the passage below to highlight it and reveal its definition (+5 BP).</span>
      </div>

      <h2 style="color: var(--neon-cyan); margin-bottom:0.65rem;">❖ ${escHtml(passage.section)}</h2>
      <p class="passage-text">${interactiveText}</p>
      <hr>

      <div class="nav-buttons">
        <button class="action-btn" id="btn-prev-sec" style="width:48%;" ${isFirst ? "disabled" : ""}>← Previous</button>
        ${isLast
          ? `<button class="action-btn btn-correct" id="btn-finish-read" style="width:48%;">Complete Reading (+25 BP) →</button>`
          : `<button class="action-btn" id="btn-next-sec" style="width:48%;">Next Section →</button>`
        }
      </div>
    </div>
  `;

  document.getElementById("btn-back-hub").addEventListener("click", renderMenu);
  document.getElementById("btn-prev-sec").addEventListener("click", () => {
    if (currentReadingIndex > 0) {
      currentReadingIndex--;
      renderReading();
    }
  });
  if (isLast) {
    document.getElementById("btn-finish-read").addEventListener("click", () => {
      updateXP(25);
      showToast("Reading Complete! +25 Bio Points", "success");
      startQuiz();
    });
  } else {
    document.getElementById("btn-next-sec").addEventListener("click", () => {
      currentReadingIndex++;
      renderReading();
    });
  }

  appContainer.querySelectorAll(".interactive-word").forEach(el => {
    el.addEventListener("click", () => handleWordClick(el));
  });
}

function handleWordClick(el) {
  const clicked = (el.dataset.word || "").toLowerCase();
  const vocab = currentLevel.vocabulary;
  const matchedIdx = vocab.findIndex(v => {
    const vw = v.word.toLowerCase();
    return vw === clicked || vw.split(" ").includes(clicked);
  });

  if (matchedIdx !== -1) {
    const item = vocab[matchedIdx];
    const key = item.word.toLowerCase();
    el.classList.add("revealed");

    const spotlight = document.getElementById("vocab-spotlight");
    if (spotlight) {
      spotlight.classList.remove("empty");
      spotlight.innerHTML = `
        <span style="font-size:1.6rem;">${item.icon}</span>
        <div>
          <strong style="color:var(--neon-green); text-transform:uppercase;">${escHtml(item.word)}</strong>
          <span style="color:var(--text-muted); font-size:0.85rem;">(${escHtml(item.pos)})</span>
          <span style="color:var(--neon-amber); margin-left:6px; font-weight:700;">${escHtml(item.chinese)}</span>
          <div style="color:#e2e8f0; margin-top:2px;">${escHtml(item.definition)}</div>
        </div>
      `;
    }

    if (!foundVocabSet.has(key)) {
      foundVocabSet.add(key);
      const chip = appContainer.querySelector(`.cloud-word[data-vidx="${matchedIdx}"]`);
      if (chip) chip.classList.add("found");
      updateXP(5);
      showToast(`Found "${item.word}"! +5 Bio Points`, "success");
      const meta = appContainer.querySelector(".meta-strip span:last-child");
      if (meta) meta.textContent = `VOCAB FOUND: ${foundVocabSet.size} / ${vocab.length}`;
    }
  } else {
    el.classList.add("shake");
    setTimeout(() => el.classList.remove("shake"), 350);
  }
}

/* =========================================================================
   Core Module 2: Knowledge Check Quiz
   ========================================================================= */

function startQuiz() {
  currentQuestionIndex = 0;
  quizScore = 0;
  renderQuiz();
}

function renderQuiz() {
  cleanupListeners();
  const questions = currentLevel.questions;
  if (currentQuestionIndex >= questions.length) {
    appContainer.innerHTML = `
      <div class="reading-container animate-pop" style="text-align:center;">
        <div style="font-size:3.5rem; margin-bottom:0.5rem;">🎉</div>
        <h2>Knowledge Check Complete!</h2>
        <p style="font-size:1.2rem; color:#e2e8f0;">You scored <strong style="color:var(--neon-green);">${quizScore} / ${questions.length}</strong>.</p>
        <div class="nav-buttons" style="max-width:440px; margin:1.8rem auto 0 auto;">
          <button class="action-btn" id="btn-retry-quiz">Retry Quiz</button>
          <button class="action-btn btn-correct" id="btn-hub-quiz">Back to Hub</button>
        </div>
      </div>
    `;
    document.getElementById("btn-retry-quiz").addEventListener("click", startQuiz);
    document.getElementById("btn-hub-quiz").addEventListener("click", renderMenu);
    return;
  }

  const qData = questions[currentQuestionIndex];
  const isFirst = currentQuestionIndex === 0;
  const isLast = currentQuestionIndex === questions.length - 1;

  let interactionHTML = "";
  if (qData.type === "mc") {
    interactionHTML = `
      <div class="mc-options">
        ${qData.options.map((opt, idx) => `
          <button class="action-btn mc-option-btn" data-opt="${idx}">${escHtml(opt)}</button>
        `).join("")}
      </div>
    `;
  } else {
    interactionHTML = `
      <div style="margin-top:1.2rem;">
        <input type="text" id="fill-input" placeholder="Type your answer here..." autocomplete="off">
        <button class="action-btn btn-accent" id="btn-submit-fill">Submit Answer</button>
      </div>
    `;
  }

  appContainer.innerHTML = `
    <div class="top-bar-row">
      <button class="action-btn btn-inline" id="btn-back-hub">← Back to Hub</button>
    </div>
    <div class="reading-container animate-pop">
      <div class="meta-strip">
        <span>QUESTION ${currentQuestionIndex + 1} OF ${questions.length}</span>
        <span>SCORE: ${quizScore}</span>
      </div>
      <p style="font-size:1.22rem; font-weight:700; color:#fff; line-height:1.55;">${escHtml(qData.q)}</p>
      ${interactionHTML}
      <div id="quiz-feedback"></div>
      <div class="nav-buttons">
        <button class="action-btn" id="btn-q-prev" style="width:48%;" ${isFirst ? "disabled" : ""}>← Previous</button>
        <button class="action-btn" id="btn-q-next" style="width:48%;">${isLast ? "Finish Quiz →" : "Next Question →"}</button>
      </div>
    </div>
  `;

  document.getElementById("btn-back-hub").addEventListener("click", renderMenu);
  document.getElementById("btn-q-prev").addEventListener("click", () => {
    if (currentQuestionIndex > 0) {
      currentQuestionIndex--;
      renderQuiz();
    }
  });
  document.getElementById("btn-q-next").addEventListener("click", () => {
    currentQuestionIndex++;
    renderQuiz();
  });

  if (qData.type === "mc") {
    const buttons = appContainer.querySelectorAll(".mc-option-btn");
    buttons.forEach(btn => {
      btn.addEventListener("click", () => {
        const chosen = parseInt(btn.dataset.opt, 10);
        buttons.forEach(b => (b.disabled = true));
        const fb = document.getElementById("quiz-feedback");
        if (chosen === qData.answer) {
          btn.classList.add("btn-correct");
          quizScore++;
          updateXP(15);
          fb.innerHTML = `<div class="inline-feedback ok">✓ Correct! +15 Bio Points</div>`;
        } else {
          btn.classList.add("btn-wrong", "shake");
          buttons[qData.answer].classList.add("btn-correct");
          fb.innerHTML = `<div class="inline-feedback bad">✗ Not quite! The correct answer is highlighted in green.</div>`;
        }
      });
    });
  } else {
    const inputEl = document.getElementById("fill-input");
    const submitBtn = document.getElementById("btn-submit-fill");
    const checkFill = () => {
      const val = inputEl.value.trim().toLowerCase();
      const ans = qData.answer.toLowerCase();
      const fb = document.getElementById("quiz-feedback");
      if (!val) return;
      if (val === ans || val.includes(ans)) {
        inputEl.style.borderColor = "var(--neon-green)";
        inputEl.style.color = "var(--neon-green)";
        inputEl.disabled = true;
        submitBtn.disabled = true;
        quizScore++;
        updateXP(15);
        fb.innerHTML = `<div class="inline-feedback ok">✓ Correct! Answer: "${escHtml(qData.answer)}" (+15 Bio Points)</div>`;
      } else {
        inputEl.style.borderColor = "var(--neon-red)";
        inputEl.classList.add("shake");
        setTimeout(() => inputEl.classList.remove("shake"), 350);
        fb.innerHTML = `<div class="inline-feedback bad">✗ Try again! Hint: starts with "${escHtml(qData.answer.slice(0, 2).toUpperCase())}..."</div>`;
      }
    };
    submitBtn.addEventListener("click", checkFill);
    inputEl.addEventListener("keydown", e => {
      if (e.key === "Enter") checkFill();
    });
  }
}

/* =========================================================================
   Core Module 3: 3D Vocab Flashcards
   ========================================================================= */

function startFlashcards() {
  flashcardDeck = [...currentLevel.vocabulary];
  currentFlashcardIndex = 0;
  renderFlashcardUI();
}

function renderFlashcardUI() {
  cleanupListeners();
  const card = flashcardDeck[currentFlashcardIndex];

  appContainer.innerHTML = `
    <div class="top-bar-row">
      <button class="action-btn btn-inline" id="btn-back-hub">← Back to Hub</button>
      <button class="action-btn btn-inline btn-accent" id="btn-shuffle-fc">🔀 Shuffle Deck</button>
    </div>
    <div class="reading-container animate-pop" style="text-align:center;">
      <div class="meta-strip">
        <span>VOCABULARY FLASHCARDS</span>
        <span>CARD ${currentFlashcardIndex + 1} OF ${flashcardDeck.length}</span>
      </div>

      <div class="flashcard-scene" id="fc-scene">
        <div class="flashcard" id="fc-card">
          <div class="flashcard-face flashcard-front">
            <div class="fc-word">${escHtml(card.word)}</div>
            <span class="fc-pos">${escHtml(card.pos)}</span>
            <span class="fc-hint">Click card or press Space to flip</span>
          </div>
          <div class="flashcard-face flashcard-back">
            <div style="font-size:2.5rem; margin-bottom:4px;">${card.icon}</div>
            <div class="fc-def">${escHtml(card.definition)}</div>
            <div class="fc-zh">${escHtml(card.chinese)}</div>
            <div class="flashcard-examples">
              <div class="example-en">"${escHtml(card.example_en)}"</div>
              <div class="example-zh">${escHtml(card.example_zh)}</div>
            </div>
          </div>
        </div>
      </div>

      <div class="nav-buttons">
        <button class="action-btn" id="btn-fc-prev" style="width:48%;">← Previous</button>
        <button class="action-btn" id="btn-fc-next" style="width:48%;">Next →</button>
      </div>
    </div>
  `;

  document.getElementById("btn-back-hub").addEventListener("click", renderMenu);
  document.getElementById("btn-shuffle-fc").addEventListener("click", () => {
    flashcardDeck.sort(() => Math.random() - 0.5);
    currentFlashcardIndex = 0;
    showToast("Flashcards shuffled!", "info");
    renderFlashcardUI();
  });

  const flip = () => document.getElementById("fc-card")?.classList.toggle("is-flipped");
  const step = (delta) => {
    currentFlashcardIndex = (currentFlashcardIndex + delta + flashcardDeck.length) % flashcardDeck.length;
    renderFlashcardUI();
  };

  document.getElementById("fc-scene").addEventListener("click", flip);
  document.getElementById("btn-fc-prev").addEventListener("click", () => step(-1));
  document.getElementById("btn-fc-next").addEventListener("click", () => step(1));

  flashcardKeyHandler = (e) => {
    if (e.code === "Space") {
      e.preventDefault();
      flip();
    } else if (e.key === "ArrowRight") {
      step(1);
    } else if (e.key === "ArrowLeft") {
      step(-1);
    }
  };
  window.addEventListener("keydown", flashcardKeyHandler);
}

/* =========================================================================
   Game 1: Future Food Crossword Puzzle
   ========================================================================= */

function startCrossword() {
  const cw = currentLevel.activities.crossword;
  const solution = Array.from({ length: cw.rows }, () => Array(cw.cols).fill(""));
  const userGrid = Array.from({ length: cw.rows }, () => Array(cw.cols).fill(""));
  const numbers = {};
  const entries = [];

  for (const item of cw.across) {
    numbers[`${item.row},${item.col}`] = item.num;
    const cells = [];
    for (let i = 0; i < item.answer.length; i++) {
      solution[item.row][item.col + i] = item.answer[i].toUpperCase();
      cells.push([item.row, item.col + i]);
    }
    entries.push({ ...item, dir: "across", key: `A-${item.num}`, cells });
  }
  for (const item of cw.down) {
    numbers[`${item.row},${item.col}`] = item.num;
    const cells = [];
    for (let i = 0; i < item.answer.length; i++) {
      solution[item.row + i][item.col] = item.answer[i].toUpperCase();
      cells.push([item.row + i, item.col]);
    }
    entries.push({ ...item, dir: "down", key: `D-${item.num}`, cells });
  }

  cwState = {
    rows: cw.rows,
    cols: cw.cols,
    solution,
    userGrid,
    numbers,
    entries,
    activeEntryKey: entries[0]?.key || null,
    solvedKeys: new Set(),
    completed: false
  };
  renderCrossword();
}

function renderCrossword() {
  cleanupListeners();
  const s = cwState;
  const activeEntry = s.entries.find(e => e.key === s.activeEntryKey) || s.entries[0];
  const activeCells = new Set((activeEntry?.cells || []).map(([r, c]) => `${r},${c}`));

  let cellsHTML = "";
  for (let r = 0; r < s.rows; r++) {
    for (let c = 0; c < s.cols; c++) {
      const expected = s.solution[r][c];
      if (!expected) {
        cellsHTML += `<div class="cw-block"></div>`;
      } else {
        const num = s.numbers[`${r},${c}`];
        const isAct = activeCells.has(`${r},${c}`);
        cellsHTML += `
          <div class="cw-cell ${isAct ? "active-word" : ""}" data-r="${r}" data-c="${c}">
            ${num ? `<span class="cw-num">${num}</span>` : ""}
            <input class="cw-input" type="text" maxlength="1" autocomplete="off"
              data-r="${r}" data-c="${c}" value="${escHtml(s.userGrid[r][c])}">
          </div>
        `;
      }
    }
  }

  const acrossList = s.entries.filter(e => e.dir === "across");
  const downList = s.entries.filter(e => e.dir === "down");

  appContainer.innerHTML = `
    <div class="top-bar-row">
      <button class="action-btn btn-inline" id="btn-back-hub">← Back to Hub</button>
      <span class="meta-strip" style="margin:0; color:var(--neon-green);">SOLVED: ${s.solvedKeys.size} / ${s.entries.length}</span>
    </div>
    <div class="reading-container animate-pop">
      <h2 style="margin-bottom:0.4rem;">Future Food Crossword</h2>
      <p style="color:var(--text-muted); margin-top:0; font-size:0.94rem;">Click a clue or cell and type the vocabulary word. Use Check Grid to verify your answers!</p>

      <div class="cw-layout">
        <div class="cw-board-scroll">
          <div class="cw-board" style="grid-template-columns: repeat(${s.cols}, auto);">${cellsHTML}</div>
        </div>
        <div class="cw-clues-panel">
          <h3>Across</h3>
          <ul class="cw-clue-list">
            ${acrossList.map(e => `
              <li class="cw-clue-item ${e.key === s.activeEntryKey ? "active" : ""} ${s.solvedKeys.has(e.key) ? "solved" : ""}" data-key="${e.key}">
                <strong>${e.num}.</strong> ${escHtml(e.clue)} <span style="color:var(--text-muted);">(${e.answer.length})</span>
              </li>
            `).join("")}
          </ul>
          <h3>Down</h3>
          <ul class="cw-clue-list">
            ${downList.map(e => `
              <li class="cw-clue-item ${e.key === s.activeEntryKey ? "active" : ""} ${s.solvedKeys.has(e.key) ? "solved" : ""}" data-key="${e.key}">
                <strong>${e.num}.</strong> ${escHtml(e.clue)} <span style="color:var(--text-muted);">(${e.answer.length})</span>
              </li>
            `).join("")}
          </ul>
        </div>
      </div>

      <div class="toolbar-row">
        <button class="action-btn btn-inline btn-correct" id="btn-cw-check">✓ Check Grid</button>
        <button class="action-btn btn-inline btn-accent" id="btn-cw-hint">💡 Reveal 1 Letter</button>
        <button class="action-btn btn-inline" id="btn-cw-clear">↺ Clear Grid</button>
      </div>
    </div>
  `;

  document.getElementById("btn-back-hub").addEventListener("click", renderMenu);
  document.getElementById("btn-cw-check").addEventListener("click", checkCrossword);
  document.getElementById("btn-cw-hint").addEventListener("click", revealCrosswordHint);
  document.getElementById("btn-cw-clear").addEventListener("click", () => {
    startCrossword();
    showToast("Crossword cleared.", "info");
  });

  // Clue click selects & focuses first empty cell
  appContainer.querySelectorAll(".cw-clue-item").forEach(li => {
    li.addEventListener("click", () => {
      s.activeEntryKey = li.dataset.key;
      highlightActiveCrosswordWord();
      const entry = s.entries.find(e => e.key === s.activeEntryKey);
      if (entry) {
        const target = entry.cells.find(([r, c]) => !s.userGrid[r][c]) || entry.cells[0];
        focusCrosswordCell(target[0], target[1]);
      }
    });
  });

  // Cell input events
  appContainer.querySelectorAll(".cw-input").forEach(inp => {
    const r = parseInt(inp.dataset.r, 10);
    const c = parseInt(inp.dataset.c, 10);

    inp.addEventListener("focus", () => {
      const matching = s.entries.filter(e => e.cells.some(([er, ec]) => er === r && ec === c));
      if (matching.length > 0 && !matching.some(e => e.key === s.activeEntryKey)) {
        s.activeEntryKey = matching[0].key;
      }
      highlightActiveCrosswordWord();
    });

    inp.addEventListener("input", () => {
      const clean = inp.value.replace(/[^a-zA-Z]/g, "").toUpperCase().slice(-1);
      inp.value = clean;
      s.userGrid[r][c] = clean;
      inp.parentElement.classList.remove("cell-wrong", "cell-correct");
      if (clean) {
        const entry = s.entries.find(e => e.key === s.activeEntryKey);
        if (entry) {
          const idx = entry.cells.findIndex(([er, ec]) => er === r && ec === c);
          if (idx !== -1 && idx + 1 < entry.cells.length) {
            const [nr, nc] = entry.cells[idx + 1];
            focusCrosswordCell(nr, nc);
          }
        }
      }
    });

    inp.addEventListener("keydown", (e) => {
      if (e.key === "Backspace" && !inp.value) {
        const entry = s.entries.find(en => en.key === s.activeEntryKey);
        if (entry) {
          const idx = entry.cells.findIndex(([er, ec]) => er === r && ec === c);
          if (idx > 0) {
            const [pr, pc] = entry.cells[idx - 1];
            focusCrosswordCell(pr, pc);
          }
        }
      }
    });
  });
}

function focusCrosswordCell(r, c) {
  const inp = appContainer.querySelector(`.cw-input[data-r="${r}"][data-c="${c}"]`);
  if (inp) inp.focus();
}

function highlightActiveCrosswordWord() {
  const s = cwState;
  const entry = s.entries.find(e => e.key === s.activeEntryKey);
  const activeSet = new Set((entry?.cells || []).map(([r, c]) => `${r},${c}`));
  appContainer.querySelectorAll(".cw-cell").forEach(cell => {
    cell.classList.toggle("active-word", activeSet.has(`${cell.dataset.r},${cell.dataset.c}`));
  });
  appContainer.querySelectorAll(".cw-clue-item").forEach(li => {
    li.classList.toggle("active", li.dataset.key === s.activeEntryKey);
  });
}

function checkCrossword() {
  const s = cwState;
  let totalLetters = 0;
  let correctLetters = 0;

  appContainer.querySelectorAll(".cw-cell").forEach(cell => {
    const r = parseInt(cell.dataset.r, 10);
    const c = parseInt(cell.dataset.c, 10);
    const expected = s.solution[r][c];
    const actual = (s.userGrid[r][c] || "").toUpperCase();
    totalLetters++;
    cell.classList.remove("cell-correct", "cell-wrong");
    if (actual === expected) {
      cell.classList.add("cell-correct");
      correctLetters++;
    } else if (actual) {
      cell.classList.add("cell-wrong");
    }
  });

  let newlySolved = 0;
  for (const entry of s.entries) {
    const ok = entry.cells.every(([r, c]) => (s.userGrid[r][c] || "").toUpperCase() === s.solution[r][c]);
    if (ok && !s.solvedKeys.has(entry.key)) {
      s.solvedKeys.add(entry.key);
      newlySolved++;
    }
    const li = appContainer.querySelector(`.cw-clue-item[data-key="${entry.key}"]`);
    if (li) li.classList.toggle("solved", s.solvedKeys.has(entry.key));
  }

  const counter = appContainer.querySelector(".top-bar-row .meta-strip");
  if (counter) counter.textContent = `SOLVED: ${s.solvedKeys.size} / ${s.entries.length}`;

  if (newlySolved > 0) {
    updateXP(newlySolved * 10);
  }
  if (correctLetters === totalLetters && !s.completed) {
    s.completed = true;
    updateXP(40);
    showToast("Crossword Solved! +40 Bio Points Bonus!", "success");
  } else {
    showToast(`${correctLetters} / ${totalLetters} letters correct.`, correctLetters > 0 ? "info" : "error");
  }
}

function revealCrosswordHint() {
  const s = cwState;
  const activeEntry = s.entries.find(e => e.key === s.activeEntryKey);
  let target = activeEntry?.cells.find(([r, c]) => (s.userGrid[r][c] || "").toUpperCase() !== s.solution[r][c]);
  if (!target) {
    for (const entry of s.entries) {
      const found = entry.cells.find(([r, c]) => (s.userGrid[r][c] || "").toUpperCase() !== s.solution[r][c]);
      if (found) {
        target = found;
        break;
      }
    }
  }
  if (!target) {
    showToast("All letters are already filled correctly!", "success");
    return;
  }
  const [r, c] = target;
  s.userGrid[r][c] = s.solution[r][c];
  const inp = appContainer.querySelector(`.cw-input[data-r="${r}"][data-c="${c}"]`);
  if (inp) {
    inp.value = s.solution[r][c];
    inp.parentElement.classList.remove("cell-wrong");
    inp.parentElement.classList.add("cell-correct");
  }
  showToast(`Revealed letter "${s.solution[r][c]}"`, "info");
}

/* =========================================================================
   Game 2: Word Search (Find-the-Word)
   ========================================================================= */

function seededRandom(seedStr) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < seedStr.length; i++) {
    h ^= seedStr.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return () => {
    h += 0x6d2b79f5;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function generateWordSearch(words, seedKey, size = 12) {
  const rng = seededRandom(seedKey);
  const grid = Array.from({ length: size }, () => Array(size).fill(""));
  const placements = {};
  const dirs = [
    [0, 1], [1, 0], [1, 1], [1, -1]
  ];

  const sorted = [...words].map(w => w.toUpperCase()).sort((a, b) => b.length - a.length);
  const placedWords = [];

  for (const word of sorted) {
    let placed = false;
    for (let tries = 0; tries < 300; tries++) {
      const [dr, dc] = dirs[Math.floor(rng() * dirs.length)];
      const r0 = Math.floor(rng() * size);
      const c0 = Math.floor(rng() * size);
      const rEnd = r0 + dr * (word.length - 1);
      const cEnd = c0 + dc * (word.length - 1);
      if (rEnd < 0 || rEnd >= size || cEnd < 0 || cEnd >= size) continue;

      let fits = true;
      for (let i = 0; i < word.length; i++) {
        const ch = grid[r0 + dr * i][c0 + dc * i];
        if (ch && ch !== word[i]) {
          fits = false;
          break;
        }
      }
      if (fits) {
        const coords = [];
        for (let i = 0; i < word.length; i++) {
          const rr = r0 + dr * i;
          const cc = c0 + dc * i;
          grid[rr][cc] = word[i];
          coords.push([rr, cc]);
        }
        placements[word] = coords;
        placedWords.push(word);
        placed = true;
        break;
      }
    }
    if (!placed) continue;
  }

  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (!grid[r][c]) {
        grid[r][c] = letters[Math.floor(rng() * letters.length)];
      }
    }
  }
  return { size, grid, placements, words: placedWords };
}

function startWordSearch(nonce = 0) {
  const words = currentLevel.activities.wordsearchWords;
  const built = generateWordSearch(words, `${currentLevel.id}-ws-${nonce}`, 12);
  wsState = {
    ...built,
    nonce,
    startCell: null,
    foundWords: new Set(),
    foundCells: new Set()
  };
  renderWordSearch();
}

function renderWordSearch() {
  cleanupListeners();
  const s = wsState;

  let gridHTML = "";
  for (let r = 0; r < s.size; r++) {
    for (let c = 0; c < s.size; c++) {
      const key = `${r},${c}`;
      const isFound = s.foundCells.has(key);
      const isStart = s.startCell && s.startCell[0] === r && s.startCell[1] === c;
      gridHTML += `
        <div class="ws-cell ${isFound ? "found" : ""} ${isStart ? "selected" : ""}" data-r="${r}" data-c="${c}">
          ${s.grid[r][c]}
        </div>
      `;
    }
  }

  appContainer.innerHTML = `
    <div class="top-bar-row">
      <button class="action-btn btn-inline" id="btn-back-hub">← Back to Hub</button>
      <span class="meta-strip" style="margin:0; color:var(--neon-green);">FOUND: ${s.foundWords.size} / ${s.words.length}</span>
    </div>
    <div class="reading-container animate-pop">
      <h2 style="margin-bottom:0.4rem;">Word Search: Find the Future Food</h2>
      <p style="color:var(--text-muted); margin-top:0; font-size:0.94rem;">Click the <strong>first letter</strong> and then the <strong>last letter</strong> of any hidden word (across, down, or diagonal).</p>

      <div class="ws-layout">
        <div class="ws-grid-wrap">
          <div class="ws-grid" style="grid-template-columns: repeat(${s.size}, auto);">${gridHTML}</div>
        </div>
        <div>
          <h3 style="margin-top:0; color:var(--neon-cyan); text-transform:uppercase; font-size:0.95rem;">Word Bank</h3>
          <div class="word-cloud">
            ${s.words.map(w => `<span class="cloud-word ${s.foundWords.has(w) ? "found" : ""}">${w}</span>`).join("")}
          </div>
          <div class="toolbar-row">
            <button class="action-btn btn-inline btn-accent" id="btn-ws-hint">💡 Hint</button>
            <button class="action-btn btn-inline" id="btn-ws-new">🔀 New Grid</button>
          </div>
        </div>
      </div>
    </div>
  `;

  document.getElementById("btn-back-hub").addEventListener("click", renderMenu);
  document.getElementById("btn-ws-hint").addEventListener("click", () => {
    const remaining = s.words.find(w => !s.foundWords.has(w));
    if (!remaining) return;
    const [r, c] = s.placements[remaining][0];
    const cell = appContainer.querySelector(`.ws-cell[data-r="${r}"][data-c="${c}"]`);
    if (cell) {
      cell.classList.add("hint-pulse");
      setTimeout(() => cell.classList.remove("hint-pulse"), 1800);
    }
    showToast(`Hint: Look at the highlighted yellow letter for "${remaining}"!`, "info");
  });
  document.getElementById("btn-ws-new").addEventListener("click", () => startWordSearch(s.nonce + 1));

  appContainer.querySelectorAll(".ws-cell").forEach(cell => {
    cell.addEventListener("click", () => {
      const r = parseInt(cell.dataset.r, 10);
      const c = parseInt(cell.dataset.c, 10);
      handleWordSearchClick(r, c);
    });
  });
}

function handleWordSearchClick(r, c) {
  const s = wsState;
  if (!s.startCell) {
    s.startCell = [r, c];
    renderWordSearch();
    return;
  }

  const [r0, c0] = s.startCell;
  if (r0 === r && c0 === c) {
    s.startCell = null;
    renderWordSearch();
    return;
  }

  const dr = r - r0;
  const dc = c - c0;
  const steps = Math.max(Math.abs(dr), Math.abs(dc));
  const isStraight = dr === 0 || dc === 0 || Math.abs(dr) === Math.abs(dc);

  if (!isStraight) {
    s.startCell = [r, c];
    renderWordSearch();
    return;
  }

  const stepR = dr === 0 ? 0 : dr / Math.abs(dr);
  const stepC = dc === 0 ? 0 : dc / Math.abs(dc);
  const coords = [];
  let forward = "";
  for (let i = 0; i <= steps; i++) {
    const rr = r0 + stepR * i;
    const cc = c0 + stepC * i;
    coords.push([rr, cc]);
    forward += s.grid[rr][cc];
  }
  const backward = forward.split("").reverse().join("");
  const matched = s.words.find(w => !s.foundWords.has(w) && (w === forward || w === backward));

  s.startCell = null;
  if (matched) {
    s.foundWords.add(matched);
    for (const [rr, cc] of coords) s.foundCells.add(`${rr},${cc}`);
    updateXP(10);
    if (s.foundWords.size === s.words.length) {
      updateXP(40);
      showToast(`All words found! +40 Bio Points Bonus!`, "success");
    } else {
      showToast(`Found "${matched}"! +10 Bio Points`, "success");
    }
  } else {
    showToast("Not a word in the bank — try again!", "error");
  }
  renderWordSearch();
}

/* =========================================================================
   Game 3: Synonym Match Challenge
   ========================================================================= */

function startSynonymMatch() {
  activeSynonyms = [...currentLevel.activities.synonyms].sort(() => Math.random() - 0.5);
  synonymIndex = 0;
  synonymScore = 0;
  renderSynonymMatch();
}

function renderSynonymMatch() {
  cleanupListeners();
  if (synonymIndex >= activeSynonyms.length) {
    updateXP(50);
    appContainer.innerHTML = `
      <div class="reading-container animate-pop" style="text-align:center;">
        <div style="font-size:3.5rem; margin-bottom:0.5rem;">🔗</div>
        <h2>Synonym Challenge Complete!</h2>
        <p style="font-size:1.18rem; color:#e2e8f0;">Score: <strong style="color:var(--neon-green);">${synonymScore} / ${activeSynonyms.length}</strong> (+50 BP Bonus)</p>
        <div class="nav-buttons" style="max-width:440px; margin:1.8rem auto 0 auto;">
          <button class="action-btn" id="btn-syn-retry">Play Again</button>
          <button class="action-btn btn-correct" id="btn-syn-hub">Back to Hub</button>
        </div>
      </div>
    `;
    document.getElementById("btn-syn-retry").addEventListener("click", startSynonymMatch);
    document.getElementById("btn-syn-hub").addEventListener("click", renderMenu);
    return;
  }

  const pair = activeSynonyms[synonymIndex];
  const distractors = currentLevel.activities.synonyms
    .map(s => s.synonym)
    .filter(syn => syn !== pair.synonym)
    .sort(() => Math.random() - 0.5)
    .slice(0, 3);
  const options = [pair.synonym, ...distractors].sort(() => Math.random() - 0.5);

  appContainer.innerHTML = `
    <div class="top-bar-row">
      <button class="action-btn btn-inline" id="btn-back-hub">← Back to Hub</button>
    </div>
    <div class="reading-container animate-pop" style="text-align:center;">
      <div class="meta-strip">
        <span>SYNONYM ${synonymIndex + 1} OF ${activeSynonyms.length}</span>
        <span>CORRECT: ${synonymScore}</span>
      </div>
      <h2 style="color:#fff; margin-bottom:0.35rem;">Find the closest synonym for:</h2>
      <div class="showcase-word-box">
        <strong>${escHtml(pair.word)}</strong>
      </div>
      <div class="card-grid" style="grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap:14px;">
        ${options.map((opt, idx) => `
          <button class="action-btn syn-opt-btn" style="margin-top:0; padding:1.1rem;" data-idx="${idx}">${escHtml(opt)}</button>
        `).join("")}
      </div>
    </div>
  `;

  document.getElementById("btn-back-hub").addEventListener("click", renderMenu);
  const buttons = appContainer.querySelectorAll(".syn-opt-btn");
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      const selected = options[parseInt(btn.dataset.idx, 10)];
      buttons.forEach(b => (b.disabled = true));
      if (selected === pair.synonym) {
        btn.classList.add("btn-correct");
        synonymScore++;
        updateXP(15);
        setTimeout(() => {
          synonymIndex++;
          renderSynonymMatch();
        }, 950);
      } else {
        btn.classList.add("btn-wrong", "shake");
        buttons.forEach((b, idx) => {
          if (options[idx] === pair.synonym) b.classList.add("btn-correct");
        });
        setTimeout(() => {
          synonymIndex++;
          renderSynonymMatch();
        }, 1700);
      }
    });
  });
}

/* =========================================================================
   Game 4: Classroom Team Quiz Showdown (Projector Mode)
   ========================================================================= */

function startTeamQuiz() {
  tqState = {
    teams: [
      { name: "Team Alpha", score: 0 },
      { name: "Team Beta", score: 0 },
      { name: "Team Gamma", score: 0 }
    ],
    qIndex: 0,
    revealed: false,
    timeLeft: 20,
    timerRunning: false,
    finished: false
  };
  renderTeamQuiz();
}

function setTeamCount(count) {
  const defaults = ["Team Alpha", "Team Beta", "Team Gamma", "Team Delta"];
  const next = [];
  for (let i = 0; i < count; i++) {
    next.push(tqState.teams[i] || { name: defaults[i], score: 0 });
  }
  tqState.teams = next;
  renderTeamQuiz();
}

function renderTeamQuiz() {
  cleanupListeners();
  const s = tqState;
  const questions = currentLevel.activities.teamquiz;

  const scoreboardHTML = `
    <div class="scoreboard-grid">
      ${s.teams.map((t, idx) => `
        <div class="team-card">
          <input class="team-name-input" type="text" data-tidx="${idx}" value="${escHtml(t.name)}" aria-label="Team ${idx + 1} name">
          <div class="team-score">${t.score}</div>
          <div class="team-adj-row">
            <button class="mini-btn" data-adj-team="${idx}" data-delta="-5">-5</button>
            <button class="mini-btn" data-adj-team="${idx}" data-delta="5">+5</button>
          </div>
        </div>
      `).join("")}
    </div>
  `;

  if (s.finished) {
    const sorted = [...s.teams].sort((a, b) => b.score - a.score);
    const topScore = sorted[0]?.score ?? 0;
    const winners = sorted.filter(t => t.score === topScore).map(t => t.name).join(" & ");
    appContainer.innerHTML = `
      <div class="top-bar-row">
        <button class="action-btn btn-inline" id="btn-back-hub">← Back to Hub</button>
      </div>
      <div class="reading-container animate-pop" style="text-align:center;">
        <div style="font-size:4rem;">🏆</div>
        <h2>Showdown Complete!</h2>
        <p style="font-size:1.3rem; color:var(--neon-amber); font-weight:700;">Winner: ${escHtml(winners)} (${topScore} pts)</p>
        ${scoreboardHTML}
        <button class="action-btn btn-correct" id="btn-tq-restart" style="max-width:300px;">Play Again</button>
      </div>
    `;
    document.getElementById("btn-back-hub").addEventListener("click", renderMenu);
    document.getElementById("btn-tq-restart").addEventListener("click", startTeamQuiz);
    bindScoreboardEvents();
    return;
  }

  const q = questions[s.qIndex];
  const isLast = s.qIndex === questions.length - 1;

  appContainer.innerHTML = `
    <div class="top-bar-row">
      <button class="action-btn btn-inline" id="btn-back-hub">← Back to Hub</button>
      <div class="team-count-group">
        ${[2, 3, 4].map(n => `
          <button class="action-btn btn-inline ${s.teams.length === n ? "btn-accent" : ""}" data-team-count="${n}">${n} Teams</button>
        `).join("")}
      </div>
    </div>

    <div class="reading-container animate-pop">
      <h2 style="margin-bottom:0.8rem;">Classroom Team Quiz Showdown</h2>
      ${scoreboardHTML}

      <div class="tq-stage">
        <div class="tq-header">
          <span class="tq-cat-pill">${escHtml(q.category)} · +${q.points} PTS</span>
          <span class="meta-strip" style="margin:0;">ROUND ${s.qIndex + 1} OF ${questions.length}</span>
          <div class="tq-timer">
            <span id="tq-clock">⏱️ ${s.timeLeft}s</span>
            <button class="mini-btn" id="btn-tq-timer">${s.timerRunning ? "Pause" : "Start 20s"}</button>
          </div>
        </div>

        <div class="tq-question">${escHtml(q.q)}</div>

        ${s.revealed ? `<div class="tq-answer-box">Answer: ${escHtml(q.answer)}</div>` : ""}

        <div class="toolbar-row" style="justify-content:center;">
          <button class="action-btn btn-inline btn-accent" id="btn-tq-reveal">
            ${s.revealed ? "Hide Answer" : "👁️ Reveal Answer"}
          </button>
        </div>

        <div class="award-row">
          ${s.teams.map((t, idx) => `
            <button class="action-btn btn-inline btn-correct" data-award="${idx}">
              +${q.points} → ${escHtml(t.name)}
            </button>
          `).join("")}
        </div>
      </div>

      <div class="nav-buttons">
        <button class="action-btn" id="btn-tq-prev" style="width:48%;" ${s.qIndex === 0 ? "disabled" : ""}>← Previous Round</button>
        <button class="action-btn" id="btn-tq-next" style="width:48%;">${isLast ? "Show Winner Podium 🏆" : "Next Round →"}</button>
      </div>
    </div>
  `;

  document.getElementById("btn-back-hub").addEventListener("click", renderMenu);
  appContainer.querySelectorAll("[data-team-count]").forEach(btn => {
    btn.addEventListener("click", () => setTeamCount(parseInt(btn.dataset.teamCount, 10)));
  });
  bindScoreboardEvents();

  document.getElementById("btn-tq-reveal").addEventListener("click", () => {
    s.revealed = !s.revealed;
    renderTeamQuiz();
  });

  document.getElementById("btn-tq-timer").addEventListener("click", () => {
    if (s.timerRunning) {
      s.timerRunning = false;
      renderTeamQuiz();
    } else {
      if (s.timeLeft <= 0) s.timeLeft = 20;
      s.timerRunning = true;
      const clockBtn = document.getElementById("btn-tq-timer");
      if (clockBtn) clockBtn.textContent = "Pause";
      tqTimerInterval = setInterval(() => {
        s.timeLeft--;
        const clockEl = document.getElementById("tq-clock");
        if (clockEl) clockEl.textContent = `⏱️ ${s.timeLeft}s`;
        if (s.timeLeft <= 0) {
          clearInterval(tqTimerInterval);
          tqTimerInterval = null;
          s.timerRunning = false;
          showToast("Time's up!", "error");
          if (clockBtn) clockBtn.textContent = "Restart 20s";
        }
      }, 1000);
    }
  });

  appContainer.querySelectorAll("[data-award]").forEach(btn => {
    btn.addEventListener("click", () => {
      const idx = parseInt(btn.dataset.award, 10);
      s.teams[idx].score += q.points;
      updateXP(10);
      showToast(`Awarded +${q.points} pts to ${s.teams[idx].name}!`, "success");
      renderTeamQuiz();
    });
  });

  document.getElementById("btn-tq-prev").addEventListener("click", () => {
    if (s.qIndex > 0) {
      s.qIndex--;
      s.revealed = false;
      s.timeLeft = 20;
      s.timerRunning = false;
      renderTeamQuiz();
    }
  });

  document.getElementById("btn-tq-next").addEventListener("click", () => {
    s.revealed = false;
    s.timeLeft = 20;
    s.timerRunning = false;
    if (isLast) {
      s.finished = true;
    } else {
      s.qIndex++;
    }
    renderTeamQuiz();
  });
}

function bindScoreboardEvents() {
  const s = tqState;
  appContainer.querySelectorAll(".team-name-input").forEach(inp => {
    inp.addEventListener("change", () => {
      const idx = parseInt(inp.dataset.tidx, 10);
      s.teams[idx].name = inp.value.trim() || `Team ${idx + 1}`;
      renderTeamQuiz();
    });
  });
  appContainer.querySelectorAll("[data-adj-team]").forEach(btn => {
    btn.addEventListener("click", () => {
      const idx = parseInt(btn.dataset.adjTeam, 10);
      const delta = parseInt(btn.dataset.delta, 10);
      s.teams[idx].score = Math.max(0, s.teams[idx].score + delta);
      renderTeamQuiz();
    });
  });
}

/* =========================================================================
   Init
   ========================================================================= */

function init() {
  initParticles();
  updateXP(0);
  renderHome();
}

init();
