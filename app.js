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
          text: "Every day, billions of people sit down to eat breakfast, lunch, and dinner. Food is one of our most basic needs. We all need it to stay alive and healthy. Today, there are more than 8.3 billion people living on Earth, and that number is still growing. By the year 2050, scientists believe there could be almost 10 billion people on our planet.\n\nThis brings us to a very big question: how will we feed everyone? Traditional farming has helped humans for thousands of years. However, our planet is not getting any bigger. If we want to have enough food for the future, we may need to think about new and creative ways to grow what we eat."
        },
        {
          section: "The Problem with Farming Today",
          text: "To understand why we need new ideas, we first need to look at how we make food now. Growing crops and raising animals takes a huge amount of land and fresh water. Raising animals like cows for meat also uses a lot of energy and creates gases that can harm the environment.\n\nUnfortunately, the weather is also changing. Hotter temperatures, floods, and dry land make it harder for farmers to grow food outdoors. Because of these problems, scientists and farmers around the world are looking for smarter ways to produce food using less land and less water."
        },
        {
          section: "Farming Up, Not Out – Vertical Farming",
          text: "One exciting idea is called “vertical farming.” Normally, farms spread out across wide, flat fields. In a vertical farm, plants are grown indoors in tall layers, stacked up like shelves in a big building.\n\nBecause vertical farms are inside, farmers can control the light, temperature, and water. They do not have to worry about typhoons, insects, or bad weather. Even better, vertical farms can use much less water than normal farms, and they can be built right inside big cities. That means fresh vegetables do not have to travel far on trucks to reach your local supermarket."
        },
        {
          section: "Meat Without Animals “Lab-Grown Protein”",
          text: "Many people love eating burgers, steak, and fried chicken. But what if we could eat real meat without raising and killing animals? This is the idea behind “lab-grown meat,” which is also called lab-grown protein.\n\nHow does it work? Scientists take a small group of cells from a healthy animal, like a cow or a chicken. Cells are the tiny building blocks that make up all living things. Scientists place these cells in a warm, clean tank and give them the nutrients they need to grow. Over time, the cells multiply and turn into real meat.\n\nThis might sound like something from a science-fiction movie, but it is already real! Countries such as Singapore, the United States, Israel, and Australia have already approved some lab-grown meat products. Right now, lab-grown meat is still expensive and hard to find in normal stores. However, as technology improves, it could become cheaper and more common in the future."
        },
        {
          section: "Bugs on the Menu – Entomophagy",
          text: "Another surprising food of the future is insects. The scientific word for eating insects is “entomophagy.” If that sounds strange to you, you might be surprised to learn that it is actually very common around the world. People in many parts of Asia, Africa, and Latin America already eat more than 1,900 different kinds of insects.\n\nWhy do scientists think insects are a great food? First, insects like crickets and mealworms are full of protein, vitamins, and healthy fats. Second, raising insects is much better for the environment. Insects need far less food, water, and space than cows or pigs.\n\nOf course, many people do not want to see a whole bug on their dinner plate. To solve this problem, some food companies grind dried insects into a fine powder. This powder can be mixed into pasta, bread, cookies, or energy bars. You might not even notice you are eating insects!"
        },
        {
          section: "Would You Eat It?",
          text: "Even if these foods are healthy and good for the Earth, getting people to try them is not always easy. For many of us, the idea of eating a cricket or meat from a lab feels strange. We are used to eating the same foods our families have always eaten.\n\nHowever, people’s tastes can change over time. Many years ago, people in some Western countries thought eating raw fish was strange. Today, sushi is one of the most popular foods in the world! Maybe one day, a cricket protein bar or a lab-grown chicken nugget will feel just as normal."
        },
        {
          section: "Our Future Plate",
          text: "We will not stop eating traditional fruits, vegetables, and meat anytime soon. Still, as the world’s population grows, we will need more than one way to feed everyone. Vertical farming, lab-grown protein, and entomophagy are all possible pieces of the puzzle.\n\nNext time you sit down for dinner, take a look at your plate and think about where your food came from. The food of the future might look a little different from what we eat today, and staying curious is the first step to discovering it. Would you be brave enough to take the first bite?"
        }
      ],
      vocabulary: [
        { word: "vertical farming", pos: "n.", definition: "Growing plants indoors in tall stacked layers instead of wide fields.", chinese: "垂直農業", icon: "🏢", example_en: "Vertical farming allows cities to grow fresh vegetables indoors.", example_zh: "垂直農業讓城市能在室內種植新鮮蔬菜。" },
        { word: "entomophagy", pos: "n.", definition: "The practice of eating insects as food.", chinese: "食蟲(昆蟲食用)", icon: "🦗", example_en: "Entomophagy is already common in many parts of Asia and Africa.", example_zh: "食蟲習俗在亞洲與非洲許多地區已經很常見。" },
        { word: "lab-grown meat", pos: "n.", definition: "Real meat made from animal cells grown in a laboratory.", chinese: "培養肉", icon: "🧪", example_en: "Lab-grown meat could become cheaper as technology improves.", example_zh: "隨著科技進步，培養肉可能會變得更便宜。" },
        { word: "protein", pos: "n.", definition: "A nutrient in food that helps the body grow and stay strong.", chinese: "蛋白質", icon: "💪", example_en: "Insects like crickets are full of protein and vitamins.", example_zh: "像蟋蟀這樣的昆蟲富含蛋白質與維生素。" },
        { word: "cell", pos: "n.", definition: "A tiny building block that makes up all living things.", chinese: "細胞", icon: "🔬", example_en: "Scientists take a small group of cells from a healthy animal.", example_zh: "科學家從健康的動物身上取出一小群細胞。" },
        { word: "nutrient", pos: "n.", definition: "A substance that living things need to grow and stay healthy.", chinese: "營養素", icon: "🥗", example_en: "Scientists give the cells the nutrients they need to grow.", example_zh: "科學家提供細胞生長所需的營養素。" },
        { word: "multiply", pos: "v.", definition: "To increase in number by producing more of the same thing.", chinese: "繁殖；增加", icon: "✖️", example_en: "Over time, the cells multiply and turn into real meat.", example_zh: "隨著時間推移，這些細胞會繁殖並變成真正的肉。" },
        { word: "traditional", pos: "adj.", definition: "Done in the same way for a long time.", chinese: "傳統的", icon: "🏮", example_en: "Traditional farming has helped humans for thousands of years.", example_zh: "傳統農業已經幫助人類數千年了。" },
        { word: "crop", pos: "n.", definition: "A plant grown on a farm for food.", chinese: "農作物", icon: "🌾", example_en: "Growing crops takes a huge amount of land and fresh water.", example_zh: "種植農作物需要大量的土地與淡水。" },
        { word: "environment", pos: "n.", definition: "The natural world, including air, water, land, and living things.", chinese: "環境", icon: "🌿", example_en: "Raising insects is much better for the environment than raising cows.", example_zh: "飼養昆蟲比飼養牛隻對環境友善得多。" },
        { word: "typhoon", pos: "n.", definition: "A very strong storm with heavy rain and wind.", chinese: "颱風", icon: "🌀", example_en: "Indoor farmers do not have to worry about typhoons or bad weather.", example_zh: "室內農夫不必擔心颱風或惡劣天氣。" },
        { word: "approve", pos: "v.", definition: "To officially say that something is acceptable or allowed.", chinese: "批准", icon: "✅", example_en: "Several countries have already approved lab-grown meat products.", example_zh: "已有數個國家批准了培養肉產品。" },
        { word: "grind", pos: "v.", definition: "To crush something into very small pieces or powder.", chinese: "磨碎", icon: "🥣", example_en: "Some food companies grind dried insects into a fine powder.", example_zh: "一些食品公司將乾燥的昆蟲磨碎成細粉。" },
        { word: "population", pos: "n.", definition: "The total number of people living in a place.", chinese: "人口", icon: "🌍", example_en: "As the world's population grows, we need new ways to feed everyone.", example_zh: "隨著世界人口成長，我們需要新方法來養活所有人。" },
        { word: "curious", pos: "adj.", definition: "Wanting to learn or know more about something.", chinese: "好奇的", icon: "🔍", example_en: "Staying curious is the first step to discovering future foods.", example_zh: "保持好奇心是探索未來食物的第一步。" },
        { word: "stack", pos: "v.", definition: "To put things on top of each other in layers.", chinese: "堆疊", icon: "📚", example_en: "In a vertical farm, plants are stacked up like shelves in a building.", example_zh: "在垂直農場中，植物像大樓裡的架子一樣層層堆疊。" }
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
          cols: 16,
          across: [
            { num: 5, row: 2, col: 0, answer: "CATERPILLARS", clue: "Soft, worm-like insects that turn into butterflies" },
            { num: 6, row: 4, col: 6, answer: "BUGS", clue: "A common word for small insects" },
            { num: 7, row: 6, col: 5, answer: "DRAGONFLIES", clue: "Fast-flying insects with long bodies and four clear wings" },
            { num: 8, row: 9, col: 4, answer: "CRICKETS", clue: "Jumping insects often ground into protein powder" },
            { num: 9, row: 11, col: 0, answer: "TARANTULAS", clue: "Large, hairy spiders eaten as a crispy snack in some countries" }
          ],
          down: [
            { num: 1, row: 0, col: 9, answer: "GRASSHOPPERS", clue: "Green or brown insects with strong back legs for leaping" },
            { num: 2, row: 0, col: 15, answer: "BEETLES", clue: "Insects with hard shells over their wings" },
            { num: 3, row: 1, col: 3, answer: "TERMITES", clue: "Small insects that live in large groups and eat wood" },
            { num: 4, row: 1, col: 13, answer: "SCORPIONS", clue: "Desert creatures with pincers and a curved tail" },
            { num: 5, row: 2, col: 0, answer: "CICADAS", clue: "Loud summer insects that sing in the trees" }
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
        ],
        secretMessages: [
          {
            title: "Lab-Grown Meat Secret",
            topic: "Lab-Grown Meat",
            prompt: "A secret message about lab-grown meat is hidden below using animal emojis. Can you crack the code?",
            code: "🦎🐯 / 🐯🐜🐍🐯🐘🐍 / 🦁🦎🐨🐘 / 🐰🐘🐜🦁 / 🐵🐘🐜🐯 / 🐻🦄🐯 / 🦎🐯 / 🦎🐍 / 🦁🐜🐻➖🦒🐰🐙🐺🐦",
            answer: "IT TASTES LIKE REAL MEAT BUT IT IS LAB-GROWN",
            hints: ["🦎 = Iguana", "🐦 = Nightingale"],
            animalKey: [{"letter": "A", "emoji": "🐜", "animal": "Ant"}, {"letter": "B", "emoji": "🐻", "animal": "Bear"}, {"letter": "E", "emoji": "🐘", "animal": "Elephant"}, {"letter": "G", "emoji": "🦒", "animal": "Giraffe"}, {"letter": "I", "emoji": "🦎", "animal": "Iguana"}, {"letter": "K", "emoji": "🐨", "animal": "Koala"}, {"letter": "L", "emoji": "🦁", "animal": "Lion"}, {"letter": "M", "emoji": "🐵", "animal": "Monkey"}, {"letter": "N", "emoji": "🐦", "animal": "Nightingale"}, {"letter": "O", "emoji": "🐙", "animal": "Octopus"}, {"letter": "R", "emoji": "🐰", "animal": "Rabbit"}, {"letter": "S", "emoji": "🐍", "animal": "Snake"}, {"letter": "T", "emoji": "🐯", "animal": "Tiger"}, {"letter": "U", "emoji": "🦄", "animal": "Unicorn"}, {"letter": "W", "emoji": "🐺", "animal": "Wolf"}]
          },
          {
            title: "Vertical Farming Secret",
            topic: "Vertical Farming",
            prompt: "Crack this animal-emoji code to uncover how vertical farms grow fresh vegetables inside cities!",
            code: "🐼🦁🐜🐦🐯🐍 / 🦒🐰🐙🐺 / 🦎🐦🐶🐙🐙🐰🐍 / 🦎🐦 / 🐯🐜🦁🦁 / 🐍🐯🐜🐱🐨🐍",
            answer: "PLANTS GROW INDOORS IN TALL STACKS",
            hints: ["🦎 = Iguana", "🐦 = Nightingale", "🐼 = Panda"],
            animalKey: [{"letter": "A", "emoji": "🐜", "animal": "Ant"}, {"letter": "C", "emoji": "🐱", "animal": "Cat"}, {"letter": "D", "emoji": "🐶", "animal": "Dog"}, {"letter": "G", "emoji": "🦒", "animal": "Giraffe"}, {"letter": "I", "emoji": "🦎", "animal": "Iguana"}, {"letter": "K", "emoji": "🐨", "animal": "Koala"}, {"letter": "L", "emoji": "🦁", "animal": "Lion"}, {"letter": "N", "emoji": "🐦", "animal": "Nightingale"}, {"letter": "O", "emoji": "🐙", "animal": "Octopus"}, {"letter": "P", "emoji": "🐼", "animal": "Panda"}, {"letter": "R", "emoji": "🐰", "animal": "Rabbit"}, {"letter": "S", "emoji": "🐍", "animal": "Snake"}, {"letter": "T", "emoji": "🐯", "animal": "Tiger"}, {"letter": "W", "emoji": "🐺", "animal": "Wolf"}]
          },
          {
            title: "Entomophagy Secret",
            topic: "Eating Insects",
            prompt: "Decode this secret message to discover why scientists think edible insects are a smart food!",
            code: "🐻🦄🦒🐍 / 🐜🐰🐘 / 🐸🦄🦁🦁 / 🐙🐸 / 🐼🐰🐙🐯🐘🦎🐦",
            answer: "BUGS ARE FULL OF PROTEIN",
            hints: ["🦎 = Iguana", "🐦 = Nightingale", "🐸 = Frog"],
            animalKey: [{"letter": "A", "emoji": "🐜", "animal": "Ant"}, {"letter": "B", "emoji": "🐻", "animal": "Bear"}, {"letter": "E", "emoji": "🐘", "animal": "Elephant"}, {"letter": "F", "emoji": "🐸", "animal": "Frog"}, {"letter": "G", "emoji": "🦒", "animal": "Giraffe"}, {"letter": "I", "emoji": "🦎", "animal": "Iguana"}, {"letter": "L", "emoji": "🦁", "animal": "Lion"}, {"letter": "N", "emoji": "🐦", "animal": "Nightingale"}, {"letter": "O", "emoji": "🐙", "animal": "Octopus"}, {"letter": "P", "emoji": "🐼", "animal": "Panda"}, {"letter": "R", "emoji": "🐰", "animal": "Rabbit"}, {"letter": "S", "emoji": "🐍", "animal": "Snake"}, {"letter": "T", "emoji": "🐯", "animal": "Tiger"}, {"letter": "U", "emoji": "🦄", "animal": "Unicorn"}]
          },
          {
            title: "Future Plate Secret",
            topic: "Future Farming",
            prompt: "Crack this final animal-emoji cipher to reveal a big benefit of future farming!",
            code: "🐍🐵🐜🐰🐯 / 🐸🐜🐰🐵🐍 / 🐦🐘🐘🐶 / 🦁🐘🐍🐍 / 🐺🐜🐯🐘🐰",
            answer: "SMART FARMS NEED LESS WATER",
            hints: ["🐦 = Nightingale", "🐸 = Frog", "🐺 = Wolf"],
            animalKey: [{"letter": "A", "emoji": "🐜", "animal": "Ant"}, {"letter": "D", "emoji": "🐶", "animal": "Dog"}, {"letter": "E", "emoji": "🐘", "animal": "Elephant"}, {"letter": "F", "emoji": "🐸", "animal": "Frog"}, {"letter": "L", "emoji": "🦁", "animal": "Lion"}, {"letter": "M", "emoji": "🐵", "animal": "Monkey"}, {"letter": "N", "emoji": "🐦", "animal": "Nightingale"}, {"letter": "R", "emoji": "🐰", "animal": "Rabbit"}, {"letter": "S", "emoji": "🐍", "animal": "Snake"}, {"letter": "T", "emoji": "🐯", "animal": "Tiger"}, {"letter": "W", "emoji": "🐺", "animal": "Wolf"}]
          }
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
          section: "A Growing World",
          text: "Every day, billions of people around the globe sit down to eat breakfast, lunch, and dinner. Food is one of our most essential needs, providing the energy we require to survive and stay healthy. Today, there are more than 8.3 billion people living on Earth, and the global population continues to rise rapidly. By the year 2050, scientists estimate that our planet could be home to nearly 10 billion people.\n\nThis rapid growth raises an urgent question: how will we feed everyone? Traditional agriculture has supported human civilization for thousands of years. However, the amount of available land on Earth is not increasing. If we want to guarantee enough food for future generations, we will need to develop more sustainable and innovative ways to produce what we eat."
        },
        {
          section: "The Problem with Farming Today",
          text: "To understand why new solutions are necessary, we must first examine how our food is currently produced. Growing crops and raising livestock such as cows, pigs, and chickens—require massive amounts of land and fresh water. In addition, raising cattle for beef consumes a great deal of energy and releases greenhouse gases that contribute to climate change.\n\nUnfortunately, extreme weather is also making traditional farming more difficult. Rising temperatures, severe floods, and long droughts can easily destroy outdoor crops. Because of these growing challenges, scientists and farmers worldwide are searching for smarter methods to produce nutritious food while using fewer natural resources."
        },
        {
          section: "Farming Up, Not Out ‘Vertical Farming’",
          text: "One promising solution is known as “vertical farming.” While conventional farms spread out across wide, flat fields, vertical farms grow plants indoors in tall, stacked layers much like books on a giant shelf inside a warehouse or skyscraper.\n\nBecause these farms operate in a controlled environment, farmers can carefully adjust the light, temperature, and water to help plants grow faster. They do not have to worry about typhoons, droughts, or harmful insects, which also means they rarely need chemical pesticides. Even better, vertical farms use significantly less water than outdoor farms and can be built right inside major cities. As a result, fresh vegetables do not need to travel long distances by truck, reducing pollution and keeping food fresher."
        },
        {
          section: "Meat Without Animals ‘Lab-Grown Protein’",
          text: "Many people enjoy eating burgers, steak, and fried chicken. But what if we could eat real meat without raising and slaughtering animals? This is the concept behind “lab-grown meat,” also referred to as cultured meat or lab-grown protein.\n\nHow does the process work? Scientists begin by taking a tiny sample of cells from a healthy animal, such as a cow or a chicken. Cells are the microscopic building blocks that form all living organisms. Researchers place these cells in a warm, sterile tank and feed them the nutrients they need to survive. Over time, the cells multiply and develop into real muscle tissue just like traditional meat.\n\nAlthough this may sound like something from a science-fiction film, it is already becoming a reality. Countries including Singapore, the United States, Israel, and Australia have already approved certain lab-grown meat products for sale. At the moment, lab-grown meat remains expensive and difficult to find in everyday supermarkets. However, as technology advances, it could become much more affordable and widely available."
        },
        {
          section: "Bugs on the Menu ‘Entomophagy’",
          text: "Another surprising alternative for the future is insects. The scientific term for eating insects is “entomophagy.” While this idea might seem unusual to some people, it is actually a common practice worldwide. In many parts of Asia, Africa, and Latin America, people already consume more than 1,900 different species of edible insects.\n\nWhy do experts consider insects a smart food choice? First, insects such as crickets and mealworms are packed with protein, vitamins, and healthy fats. Second, farming insects is far more eco-friendly than raising traditional livestock. Insects require much less feed, water, and space to produce the same amount of protein as cows or pigs.\n\nOf course, many consumers are still hesitant to see a whole bug on their dinner plate. To overcome this challenge, food companies often grind dried insects into a fine powder. This protein-rich flour can be blended into pasta, bread, cookies, or energy bars, allowing people to enjoy the nutritional benefits without even noticing the insects."
        },
        {
          section: "Would You Eat It?",
          text: "Even when new foods are nutritious and good for the planet, convincing people to try them is not always easy. For many of us, the thought of eating crickets or meat grown in a laboratory feels uncomfortable. Our food choices are deeply connected to our culture, habits, and the meals we grew up eating.\n\nStill, people’s attitudes toward food can change gradually over time. Decades ago, many people in Western countries were hesitant to try raw fish. Today, sushi is one of the most popular dishes around the world! Perhaps in the near future, a cricket protein bar or a lab-grown chicken nugget will seem completely ordinary."
        },
        {
          section: "Our Future Plate",
          text: "We are not going to replace traditional fruits, vegetables, and meat overnight. However, as the global population expands, relying on only one method of food production will not be enough. Vertical farming, lab-grown protein, and entomophagy each offer valuable pieces of the solution.\n\nNext time you sit down for a meal, take a moment to think about where your food came from and what resources were used to produce it. The food of the future may look quite different from what is on our plates today, and staying open-minded is the first step toward exploring it. Would you be willing to take the first bite?"
        }
      ],
      vocabulary: [
        { word: "sustainable", pos: "adj.", definition: "Able to continue for a long time without harming the environment.", chinese: "可持續的；永續的", icon: "♻️", example_en: "We need to develop more sustainable ways to produce what we eat.", example_zh: "我們需要開發更具永續性的食物生產方式。" },
        { word: "livestock", pos: "n.", definition: "Farm animals such as cows, pigs, and chickens.", chinese: "家畜；牲畜", icon: "🐄", example_en: "Raising livestock requires massive amounts of land and fresh water.", example_zh: "飼養家畜需要大量的土地與淡水。" },
        { word: "greenhouse gas", pos: "n.", definition: "A gas in the air that traps heat and warms the Earth.", chinese: "溫室氣體", icon: "☁️", example_en: "Raising cattle releases greenhouse gases that contribute to climate change.", example_zh: "飼養牛隻會排放導致氣候變遷的溫室氣體。" },
        { word: "drought", pos: "n.", definition: "A long period of time with very little or no rain.", chinese: "乾旱", icon: "🏜️", example_en: "Long droughts can easily destroy outdoor crops.", example_zh: "長期的乾旱很容易摧毀戶外農作物。" },
        { word: "vertical farming", pos: "n.", definition: "Growing plants indoors in tall, stacked layers.", chinese: "垂直農業", icon: "🏢", example_en: "Vertical farming can be built right inside major cities.", example_zh: "垂直農業可以直接建在大城市裡面。" },
        { word: "controlled environment", pos: "n.", definition: "A place where light, temperature, and water are carefully managed.", chinese: "受控環境", icon: "🎛️", example_en: "Vertical farms operate in a controlled environment to help plants grow faster.", example_zh: "垂直農場在受控環境中運作，幫助植物生長得更快。" },
        { word: "pesticide", pos: "n.", definition: "A chemical used to kill insects that harm crops.", chinese: "殺蟲劑；農藥", icon: "🚫", example_en: "Indoor vertical farms rarely need chemical pesticides.", example_zh: "室內垂直農場很少需要使用化學農藥。" },
        { word: "cultured meat", pos: "n.", definition: "Real meat grown from animal cells in a laboratory.", chinese: "培養肉；人造肉", icon: "🧫", example_en: "Lab-grown meat is also referred to as cultured meat.", example_zh: "實驗室培育肉也被稱為培養肉。" },
        { word: "sterile", pos: "adj.", definition: "Completely clean and free from germs.", chinese: "無菌的", icon: "🧼", example_en: "Researchers place animal cells in a warm, sterile tank.", example_zh: "研究人員將動物細胞放入溫暖且無菌的槽中。" },
        { word: "nutrient", pos: "n.", definition: "A substance that living things need to grow and stay healthy.", chinese: "營養素", icon: "🥗", example_en: "Scientists feed the cells the nutrients they need to survive.", example_zh: "科學家提供細胞生存所需的營養素。" },
        { word: "tissue", pos: "n.", definition: "A group of cells that form a part of a living thing, such as muscle.", chinese: "組織", icon: "🧬", example_en: "The cells multiply and develop into real muscle tissue.", example_zh: "這些細胞會繁殖並發育成真正的肌肉組織。" },
        { word: "entomophagy", pos: "n.", definition: "The practice of eating insects.", chinese: "食蟲；昆蟲食用", icon: "🦗", example_en: "Entomophagy is a common practice in many parts of the world.", example_zh: "食蟲在世界許多地區都是常見的習俗。" },
        { word: "species", pos: "n.", definition: "A group of living things of the same kind.", chinese: "物種", icon: "🦋", example_en: "People already consume more than 1,900 species of edible insects.", example_zh: "人們已經食用超過一千九百種可食用的昆蟲物種。" },
        { word: "eco-friendly", pos: "adj.", definition: "Not harmful to the environment.", chinese: "環保的", icon: "🌱", example_en: "Farming insects is far more eco-friendly than raising traditional livestock.", example_zh: "飼養昆蟲比飼養傳統家畜環保得多。" },
        { word: "hesitant", pos: "adj.", definition: "Unsure or slow to do something because you are not certain about it.", chinese: "猶豫的", icon: "🤔", example_en: "Many consumers are still hesitant to see a whole bug on their plate.", example_zh: "許多消費者對於在盤子上看到整隻昆蟲仍感到猶豫。" },
        { word: "alternative", pos: "n.", definition: "Another choice that can be used instead of something.", chinese: "替代選擇", icon: "🔀", example_en: "Insects offer a surprising alternative for the future of food.", example_zh: "昆蟲為未來的食物提供了一個令人驚訝的替代選擇。" }
      ],
      questions: [
        { type: "mc", q: "1. Why are vertical farms especially useful for cities like Taipei, Tokyo, and Singapore?", options: ["They require large amounts of chemical pesticides.", "They can grow typhoon-proof fresh produce in densely populated urban areas year-round.", "They are the cheapest way to raise cattle and pigs.", "They rely entirely on natural sunlight and rainwater."], answer: 1 },
        { type: "mc", q: "2. How is cultivated meat different from plant-based veggie burgers?", options: ["Cultivated meat is made from soy and peas.", "Cultivated meat is real animal meat grown from animal cells.", "Cultivated meat contains no protein.", "Cultivated meat uses more farmland than cattle ranching."], answer: 1 },
        { type: "mc", q: "3. Which of the following is NOT mentioned as a benefit of eating insects?", options: ["They are rich in protein, iron, and vitamin B12.", "They need far less water, feed, and space than cows.", "They produce almost no methane gas.", "They automatically taste exactly like beef steak."], answer: 3 },
        { type: "fill", q: "4. Producing cultivated meat helps lower __________ __________, which trap heat in Earth's atmosphere.", answer: "greenhouse gases" }
      ],
      activities: {
        crossword: {
          rows: 12,
          cols: 16,
          across: [
            { num: 5, row: 2, col: 0, answer: "CATERPILLARS", clue: "Soft, worm-like insects that turn into butterflies" },
            { num: 6, row: 4, col: 6, answer: "BUGS", clue: "A common word for small insects" },
            { num: 7, row: 6, col: 5, answer: "DRAGONFLIES", clue: "Fast-flying insects with long bodies and four clear wings" },
            { num: 8, row: 9, col: 4, answer: "CRICKETS", clue: "Jumping insects often ground into protein powder" },
            { num: 9, row: 11, col: 0, answer: "TARANTULAS", clue: "Large, hairy spiders eaten as a crispy snack in some countries" }
          ],
          down: [
            { num: 1, row: 0, col: 9, answer: "GRASSHOPPERS", clue: "Green or brown insects with strong back legs for leaping" },
            { num: 2, row: 0, col: 15, answer: "BEETLES", clue: "Insects with hard shells over their wings" },
            { num: 3, row: 1, col: 3, answer: "TERMITES", clue: "Small insects that live in large groups and eat wood" },
            { num: 4, row: 1, col: 13, answer: "SCORPIONS", clue: "Desert creatures with pincers and a curved tail" },
            { num: 5, row: 2, col: 0, answer: "CICADAS", clue: "Loud summer insects that sing in the trees" }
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
        ],
        secretMessages: [
          {
            title: "Lab-Grown Meat Secret",
            topic: "Lab-Grown Meat",
            prompt: "A secret message about lab-grown meat is hidden below using animal emojis. Can you crack the code?",
            code: "🦎🐯 / 🐯🐜🐍🐯🐘🐍 / 🦁🦎🐨🐘 / 🐰🐘🐜🦁 / 🐵🐘🐜🐯 / 🐻🦄🐯 / 🦎🐯 / 🦎🐍 / 🦁🐜🐻➖🦒🐰🐙🐺🐦",
            answer: "IT TASTES LIKE REAL MEAT BUT IT IS LAB-GROWN",
            hints: ["🦎 = Iguana", "🐦 = Nightingale"],
            animalKey: [{"letter": "A", "emoji": "🐜", "animal": "Ant"}, {"letter": "B", "emoji": "🐻", "animal": "Bear"}, {"letter": "E", "emoji": "🐘", "animal": "Elephant"}, {"letter": "G", "emoji": "🦒", "animal": "Giraffe"}, {"letter": "I", "emoji": "🦎", "animal": "Iguana"}, {"letter": "K", "emoji": "🐨", "animal": "Koala"}, {"letter": "L", "emoji": "🦁", "animal": "Lion"}, {"letter": "M", "emoji": "🐵", "animal": "Monkey"}, {"letter": "N", "emoji": "🐦", "animal": "Nightingale"}, {"letter": "O", "emoji": "🐙", "animal": "Octopus"}, {"letter": "R", "emoji": "🐰", "animal": "Rabbit"}, {"letter": "S", "emoji": "🐍", "animal": "Snake"}, {"letter": "T", "emoji": "🐯", "animal": "Tiger"}, {"letter": "U", "emoji": "🦄", "animal": "Unicorn"}, {"letter": "W", "emoji": "🐺", "animal": "Wolf"}]
          },
          {
            title: "Vertical Farming Secret",
            topic: "Vertical Farming",
            prompt: "Crack this animal-emoji code to uncover how vertical farms grow fresh vegetables inside cities!",
            code: "🐼🦁🐜🐦🐯🐍 / 🦒🐰🐙🐺 / 🦎🐦🐶🐙🐙🐰🐍 / 🦎🐦 / 🐯🐜🦁🦁 / 🐍🐯🐜🐱🐨🐍",
            answer: "PLANTS GROW INDOORS IN TALL STACKS",
            hints: ["🦎 = Iguana", "🐦 = Nightingale", "🐼 = Panda"],
            animalKey: [{"letter": "A", "emoji": "🐜", "animal": "Ant"}, {"letter": "C", "emoji": "🐱", "animal": "Cat"}, {"letter": "D", "emoji": "🐶", "animal": "Dog"}, {"letter": "G", "emoji": "🦒", "animal": "Giraffe"}, {"letter": "I", "emoji": "🦎", "animal": "Iguana"}, {"letter": "K", "emoji": "🐨", "animal": "Koala"}, {"letter": "L", "emoji": "🦁", "animal": "Lion"}, {"letter": "N", "emoji": "🐦", "animal": "Nightingale"}, {"letter": "O", "emoji": "🐙", "animal": "Octopus"}, {"letter": "P", "emoji": "🐼", "animal": "Panda"}, {"letter": "R", "emoji": "🐰", "animal": "Rabbit"}, {"letter": "S", "emoji": "🐍", "animal": "Snake"}, {"letter": "T", "emoji": "🐯", "animal": "Tiger"}, {"letter": "W", "emoji": "🐺", "animal": "Wolf"}]
          },
          {
            title: "Entomophagy Secret",
            topic: "Eating Insects",
            prompt: "Decode this secret message to discover why scientists think edible insects are a smart food!",
            code: "🐻🦄🦒🐍 / 🐜🐰🐘 / 🐸🦄🦁🦁 / 🐙🐸 / 🐼🐰🐙🐯🐘🦎🐦",
            answer: "BUGS ARE FULL OF PROTEIN",
            hints: ["🦎 = Iguana", "🐦 = Nightingale", "🐸 = Frog"],
            animalKey: [{"letter": "A", "emoji": "🐜", "animal": "Ant"}, {"letter": "B", "emoji": "🐻", "animal": "Bear"}, {"letter": "E", "emoji": "🐘", "animal": "Elephant"}, {"letter": "F", "emoji": "🐸", "animal": "Frog"}, {"letter": "G", "emoji": "🦒", "animal": "Giraffe"}, {"letter": "I", "emoji": "🦎", "animal": "Iguana"}, {"letter": "L", "emoji": "🦁", "animal": "Lion"}, {"letter": "N", "emoji": "🐦", "animal": "Nightingale"}, {"letter": "O", "emoji": "🐙", "animal": "Octopus"}, {"letter": "P", "emoji": "🐼", "animal": "Panda"}, {"letter": "R", "emoji": "🐰", "animal": "Rabbit"}, {"letter": "S", "emoji": "🐍", "animal": "Snake"}, {"letter": "T", "emoji": "🐯", "animal": "Tiger"}, {"letter": "U", "emoji": "🦄", "animal": "Unicorn"}]
          },
          {
            title: "Future Plate Secret",
            topic: "Future Farming",
            prompt: "Crack this final animal-emoji cipher to reveal a big benefit of future farming!",
            code: "🐍🐵🐜🐰🐯 / 🐸🐜🐰🐵🐍 / 🐦🐘🐘🐶 / 🦁🐘🐍🐍 / 🐺🐜🐯🐘🐰",
            answer: "SMART FARMS NEED LESS WATER",
            hints: ["🐦 = Nightingale", "🐸 = Frog", "🐺 = Wolf"],
            animalKey: [{"letter": "A", "emoji": "🐜", "animal": "Ant"}, {"letter": "D", "emoji": "🐶", "animal": "Dog"}, {"letter": "E", "emoji": "🐘", "animal": "Elephant"}, {"letter": "F", "emoji": "🐸", "animal": "Frog"}, {"letter": "L", "emoji": "🦁", "animal": "Lion"}, {"letter": "M", "emoji": "🐵", "animal": "Monkey"}, {"letter": "N", "emoji": "🐦", "animal": "Nightingale"}, {"letter": "R", "emoji": "🐰", "animal": "Rabbit"}, {"letter": "S", "emoji": "🐍", "animal": "Snake"}, {"letter": "T", "emoji": "🐯", "animal": "Tiger"}, {"letter": "W", "emoji": "🐺", "animal": "Wolf"}]
          }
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

// Secret Message Challenge state
let smState = null;

// Bugs vs. Arachnids Lab state
let bugLabState = null;

// World Bug Cuisine state
let worldBugState = null;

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
    { id: "reading", icon: "📖", title: "Interactive Reading", desc: `${currentLevel.reading.length} sections · Find & highlight vocab`, tag: "Core Lesson" },
    { id: "quiz", icon: "❓", title: "Knowledge Check", desc: "Comprehension MC & fill-in quiz", tag: "Core Lesson" },
    { id: "flashcards", icon: "🎴", title: "Vocab Flashcards", desc: `${currentLevel.vocabulary.length} 3D flip cards w/ definitions`, tag: "Core Lesson" },
    { id: "crossword", icon: "🔠", title: "Edible Insects Crossword", desc: "Solve the 10-clue edible insects grid", tag: "Game 1" },
    { id: "wordsearch", icon: "🔎", title: "Word Search", desc: "Find 10 hidden future-food terms", tag: "Game 2" },
    { id: "synonyms", icon: "🔗", title: "Synonym Match", desc: "Fast-paced 4-choice vocab match", tag: "Game 3" },
    { id: "teamquiz", icon: "🏆", title: "Team Quiz Showdown", desc: "Classroom scoreboard & trivia", tag: "Game 4" },
    { id: "secretmessage", icon: "🕵️", title: "Secret Message Challenge", desc: "Crack 4 animal-emoji future food codes", tag: "Game 5" },
    { id: "buglab", icon: "🪲", title: "Bugs vs. Arachnids Lab", desc: "Compare anatomy & guess 15 vector creatures", tag: "Game 6" },
    { id: "worldbugs", icon: "🌍", title: "World Bug Cuisine", desc: "Guess which country eats 12 edible insects", tag: "Game 7" }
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
      else if (act === "secretmessage") startSecretMessage();
      else if (act === "buglab") startBugLab();
      else if (act === "worldbugs") startWorldBugs();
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
  const interactiveParagraphs = passage.text
    .split(/\n\n+/)
    .map(para => {
      const html = para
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
      return `<p class="passage-text">${html}</p>`;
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
      ${interactiveParagraphs}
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
      <h2 style="margin-bottom:0.4rem;">Edible Insects Crossword</h2>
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
   Game 5: Secret Message Challenge (Animal Emoji Cipher)
   ========================================================================= */

function startSecretMessage() {
  const puzzles = currentLevel.activities.secretMessages || [];
  smState = {
    puzzles,
    index: 0,
    solvedSet: new Set(),
    bonusAwarded: false,
    showFullKey: false,
    inputs: puzzles.map(p =>
      Array.from(p.answer).map(ch => (ch === " " || ch === "-" ? ch : ""))
    )
  };
  renderSecretMessage();
}

function renderSecretMessage() {
  cleanupListeners();
  const s = smState;
  const puzzle = s.puzzles[s.index];
  const userChars = s.inputs[s.index];
  const isSolved = s.solvedSet.has(s.index);
  const isFirst = s.index === 0;
  const isLast = s.index === s.puzzles.length - 1;

  // Build emoji tiles grouped by word with "/" separators
  const emojiWords = puzzle.code.split(" / ");
  const answerWords = puzzle.answer.split(" ");
  let charCursor = 0;

  const wordsHTML = answerWords.map((word, wIdx) => {
    const emojis = Array.from(emojiWords[wIdx] || "");
    const tilesHTML = Array.from(word).map((ch, cIdx) => {
      const globalIdx = charCursor++;
      const emoji = emojis[cIdx] || "";
      if (ch === "-") {
        return `
          <div style="display:flex; flex-direction:column; align-items:center; gap:5px; width:34px;">
            <span style="font-size:1.45rem; line-height:1;">${emoji}</span>
            <div style="width:32px; height:36px; display:flex; align-items:center; justify-content:center; font-weight:800; color:var(--neon-cyan); font-size:1.1rem;">-</div>
          </div>
        `;
      }
      const val = userChars[globalIdx] || "";
      return `
        <div style="display:flex; flex-direction:column; align-items:center; gap:5px; width:40px;">
          <span style="font-size:1.6rem; line-height:1; filter:drop-shadow(0 2px 4px rgba(0,0,0,0.45));">${emoji}</span>
          <input
            class="sm-char-input"
            type="text"
            maxlength="1"
            autocomplete="off"
            data-gidx="${globalIdx}"
            value="${escHtml(val)}"
            ${isSolved ? "disabled" : ""}
            style="
              width:36px; height:38px; text-align:center; font-size:1.1rem; font-weight:800;
              text-transform:uppercase; border-radius:8px; padding:0;
              background:${isSolved ? "rgba(74,222,128,0.18)" : "rgba(15,23,42,0.85)"};
              border:2px solid ${isSolved ? "var(--neon-green)" : "rgba(56,189,248,0.45)"};
              color:${isSolved ? "var(--neon-green)" : "#fff"};
              outline:none; transition:border-color 0.2s, background 0.2s;
            "
          >
        </div>
      `;
    }).join("");

    // Advance cursor past the space separating words
    if (wIdx < answerWords.length - 1) charCursor++;

    const separator = wIdx < answerWords.length - 1
      ? `<div style="display:flex; align-items:center; padding:0 4px; font-size:1.5rem; font-weight:800; color:var(--neon-amber); opacity:0.85; user-select:none;">/</div>`
      : "";

    return `
      <div style="display:flex; flex-wrap:nowrap; gap:5px; padding:8px 10px; border-radius:12px; background:rgba(30,41,59,0.55); border:1px solid rgba(148,163,184,0.18);">
        ${tilesHTML}
      </div>
      ${separator}
    `;
  }).join("");

  const hintsBarHTML = puzzle.hints
    .map(h => `<span style="padding:4px 10px; border-radius:999px; background:rgba(250,204,21,0.14); border:1px solid rgba(250,204,21,0.45); color:var(--neon-amber); font-weight:700; font-size:0.9rem;">${escHtml(h)}</span>`)
    .join("");

  const fullKeyHTML = s.showFullKey
    ? `
      <div style="margin-top:0.85rem; padding:0.85rem 1rem; border-radius:12px; background:rgba(15,23,42,0.75); border:1px solid rgba(56,189,248,0.3); display:flex; flex-wrap:wrap; gap:8px; justify-content:center;">
        ${puzzle.animalKey.map(k => `
          <span style="padding:4px 10px; border-radius:8px; background:rgba(56,189,248,0.12); color:#e2e8f0; font-size:0.88rem; font-weight:600;">
            ${k.emoji} = <strong style="color:var(--neon-cyan);">${escHtml(k.animal)}</strong>
          </span>
        `).join("")}
      </div>
    `
    : "";

  appContainer.innerHTML = `
    <div class="top-bar-row">
      <button class="action-btn btn-inline" id="btn-back-hub">← Back to Hub</button>
      <span class="meta-strip" style="margin:0; color:var(--neon-green);">CRACKED: ${s.solvedSet.size} / ${s.puzzles.length}</span>
    </div>
    <div class="reading-container animate-pop">
      <div class="meta-strip">
        <span>🕵️ SECRET MESSAGE ${s.index + 1} OF ${s.puzzles.length}</span>
        <span style="color:var(--neon-cyan);">${escHtml(puzzle.topic.toUpperCase())}</span>
      </div>

      <h2 style="margin-bottom:0.35rem;">${escHtml(puzzle.title)}</h2>
      <p style="color:#e2e8f0; margin-top:0; font-size:0.98rem; line-height:1.55;">
        ${escHtml(puzzle.prompt)}<br>
        <span style="color:var(--text-muted); font-size:0.9rem;">Clue: Look at each animal’s name. What letter does it start with? Words are separated by “/”.</span>
      </p>

      <div style="display:flex; flex-wrap:wrap; align-items:center; gap:8px; margin:0.9rem 0 1.1rem 0;">
        <span style="color:var(--text-muted); font-size:0.86rem; font-weight:700; text-transform:uppercase; letter-spacing:0.04em;">Hint:</span>
        ${hintsBarHTML}
        <button class="mini-btn" id="btn-sm-toggle-key" style="margin-left:auto;">
          ${s.showFullKey ? "Hide Animal Chart" : "🐾 Show Animal Chart"}
        </button>
      </div>
      ${fullKeyHTML}

      <div style="margin:1.1rem 0; padding:0.75rem 1rem; border-radius:12px; background:rgba(15,23,42,0.55); border:1px dashed rgba(148,163,184,0.28); text-align:center; font-size:1.35rem; letter-spacing:0.06em; line-height:1.7;">
        ${escHtml(puzzle.code)}
      </div>

      <div id="sm-tiles-wrap" style="display:flex; flex-wrap:wrap; align-items:center; justify-content:center; gap:10px 6px; margin:1.25rem 0;">
        ${wordsHTML}
      </div>

      <div id="sm-feedback">
        ${isSolved ? `<div class="inline-feedback ok">🎉 Code Cracked! "${escHtml(puzzle.answer)}"</div>` : ""}
      </div>

      <div class="toolbar-row" style="justify-content:center;">
        <button class="action-btn btn-inline btn-correct" id="btn-sm-check" ${isSolved ? "disabled" : ""}>✓ Check Code</button>
        <button class="action-btn btn-inline btn-accent" id="btn-sm-hint" ${isSolved ? "disabled" : ""}>💡 Reveal 1 Letter</button>
        <button class="action-btn btn-inline" id="btn-sm-clear" ${isSolved ? "disabled" : ""}>↺ Clear</button>
      </div>

      <div class="nav-buttons">
        <button class="action-btn" id="btn-sm-prev" style="width:48%;" ${isFirst ? "disabled" : ""}>← Previous Message</button>
        <button class="action-btn" id="btn-sm-next" style="width:48%;">${isLast ? "Back to Hub →" : "Next Message →"}</button>
      </div>
    </div>
  `;

  document.getElementById("btn-back-hub").addEventListener("click", renderMenu);
  document.getElementById("btn-sm-toggle-key").addEventListener("click", () => {
    s.showFullKey = !s.showFullKey;
    renderSecretMessage();
  });
  document.getElementById("btn-sm-check").addEventListener("click", checkSecretMessage);
  document.getElementById("btn-sm-hint").addEventListener("click", revealSecretMessageLetter);
  document.getElementById("btn-sm-clear").addEventListener("click", () => {
    s.inputs[s.index] = Array.from(puzzle.answer).map(ch => (ch === " " || ch === "-" ? ch : ""));
    renderSecretMessage();
  });
  document.getElementById("btn-sm-prev").addEventListener("click", () => {
    if (s.index > 0) {
      s.index--;
      s.showFullKey = false;
      renderSecretMessage();
    }
  });
  document.getElementById("btn-sm-next").addEventListener("click", () => {
    if (isLast) {
      renderMenu();
    } else {
      s.index++;
      s.showFullKey = false;
      renderSecretMessage();
    }
  });

  // Wire up interactive letter boxes with auto-advance and backspace navigation
  const inputs = Array.from(appContainer.querySelectorAll(".sm-char-input"));
  inputs.forEach((inp, pos) => {
    const gidx = parseInt(inp.dataset.gidx, 10);

    inp.addEventListener("input", () => {
      const clean = inp.value.replace(/[^a-zA-Z]/g, "").toUpperCase().slice(-1);
      inp.value = clean;
      s.inputs[s.index][gidx] = clean;
      inp.style.borderColor = "rgba(56,189,248,0.45)";
      inp.style.color = "#fff";
      if (clean && pos + 1 < inputs.length) {
        inputs[pos + 1].focus();
      }
    });

    inp.addEventListener("keydown", (e) => {
      if (e.key === "Backspace" && !inp.value && pos > 0) {
        inputs[pos - 1].focus();
      } else if (e.key === "ArrowLeft" && pos > 0) {
        e.preventDefault();
        inputs[pos - 1].focus();
      } else if (e.key === "ArrowRight" && pos + 1 < inputs.length) {
        e.preventDefault();
        inputs[pos + 1].focus();
      } else if (e.key === "Enter") {
        checkSecretMessage();
      }
    });
  });
}

function checkSecretMessage() {
  const s = smState;
  const puzzle = s.puzzles[s.index];
  const expected = puzzle.answer.toUpperCase();
  const userChars = s.inputs[s.index];
  const inputs = appContainer.querySelectorAll(".sm-char-input");

  let totalLetters = 0;
  let correctLetters = 0;

  inputs.forEach(inp => {
    const gidx = parseInt(inp.dataset.gidx, 10);
    const actual = (userChars[gidx] || "").toUpperCase();
    const target = expected[gidx];
    totalLetters++;
    if (actual === target) {
      correctLetters++;
      inp.style.borderColor = "var(--neon-green)";
      inp.style.color = "var(--neon-green)";
      inp.style.background = "rgba(74,222,128,0.16)";
    } else if (actual) {
      inp.style.borderColor = "var(--neon-red)";
      inp.style.color = "var(--neon-red)";
      inp.style.background = "rgba(248,113,113,0.14)";
    } else {
      inp.style.borderColor = "rgba(250,204,21,0.55)";
    }
  });

  const fb = document.getElementById("sm-feedback");
  if (correctLetters === totalLetters) {
    if (!s.solvedSet.has(s.index)) {
      s.solvedSet.add(s.index);
      updateXP(25);
      if (s.solvedSet.size === s.puzzles.length && !s.bonusAwarded) {
        s.bonusAwarded = true;
        updateXP(40);
        showToast("All 4 Secret Messages Cracked! +40 Bio Points Bonus!", "success");
      } else {
        showToast("Secret Message Cracked! +25 Bio Points", "success");
      }
    }
    renderSecretMessage();
  } else {
    if (fb) {
      fb.innerHTML = `<div class="inline-feedback bad">✗ ${correctLetters} / ${totalLetters} letters correct — green letters are right, red letters need another look!</div>`;
    }
    showToast(`${correctLetters} / ${totalLetters} letters correct.`, "error");
  }
}

function revealSecretMessageLetter() {
  const s = smState;
  const puzzle = s.puzzles[s.index];
  const expected = puzzle.answer.toUpperCase();
  const userChars = s.inputs[s.index];

  let targetIdx = -1;
  for (let i = 0; i < expected.length; i++) {
    if (expected[i] !== " " && expected[i] !== "-" && (userChars[i] || "").toUpperCase() !== expected[i]) {
      targetIdx = i;
      break;
    }
  }

  if (targetIdx === -1) {
    checkSecretMessage();
    return;
  }

  userChars[targetIdx] = expected[targetIdx];
  const inp = appContainer.querySelector(`.sm-char-input[data-gidx="${targetIdx}"]`);
  if (inp) {
    inp.value = expected[targetIdx];
    inp.style.borderColor = "var(--neon-green)";
    inp.style.color = "var(--neon-green)";
    inp.style.background = "rgba(74,222,128,0.16)";
  }
  showToast(`Revealed letter "${expected[targetIdx]}"!`, "info");
}

/* =========================================================================
   Game 6: Bugs vs. Arachnids Lab (Comparison + 15 Vector Art Guess & Guide)
   ========================================================================= */

const CREATURE_LAB_DATA = [
  {
    id: "dragonflies",
    name: "Dragonflies",
    singular: "Dragonfly",
    group: "Insect",
    legs: "6 legs",
    bodyParts: "3 (Head, Thorax, Abdomen)",
    trait: "4 long, clear wings & huge compound eyes",
    fact: "Fast-flying predators that catch mosquitoes in mid-air; eaten fried in parts of Southeast Asia.",
    svg: `<svg viewBox="0 0 220 150" xmlns="http://www.w3.org/2000/svg">
      <rect width="220" height="150" rx="12" fill="#0b1726"/>
      <ellipse cx="70" cy="52" rx="54" ry="12" transform="rotate(-14 70 52)" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" stroke-width="1.8"/>
      <ellipse cx="150" cy="52" rx="54" ry="12" transform="rotate(14 150 52)" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" stroke-width="1.8"/>
      <ellipse cx="74" cy="72" rx="48" ry="10" transform="rotate(10 74 72)" fill="rgba(74,222,128,0.18)" stroke="#4ade80" stroke-width="1.6"/>
      <ellipse cx="146" cy="72" rx="48" ry="10" transform="rotate(-10 146 72)" fill="rgba(74,222,128,0.18)" stroke="#4ade80" stroke-width="1.6"/>
      <line x1="110" y1="62" x2="110" y2="136" stroke="#38bdf8" stroke-width="6" stroke-linecap="round"/>
      <line x1="110" y1="76" x2="110" y2="132" stroke="#0f172a" stroke-width="2" stroke-dasharray="4 5"/>
      <ellipse cx="110" cy="56" rx="10" ry="13" fill="#0ea5e9" stroke="#7dd3fc" stroke-width="1.5"/>
      <circle cx="104" cy="38" r="7" fill="#4ade80" stroke="#bbf7d0" stroke-width="1.5"/>
      <circle cx="116" cy="38" r="7" fill="#4ade80" stroke="#bbf7d0" stroke-width="1.5"/>
      <path d="M106 32 L101 24 M114 32 L119 24" stroke="#94a3b8" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M102 52 L92 60 M102 58 L92 68 M103 64 L94 74 M118 52 L128 60 M118 58 L128 68 M117 64 L126 74" stroke="#7dd3fc" stroke-width="1.5" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: "tarantulas",
    name: "Tarantulas",
    singular: "Tarantula",
    group: "Arachnid",
    legs: "8 hairy legs",
    bodyParts: "2 (Cephalothorax & Abdomen)",
    trait: "No antennae, no wings, 8 jointed legs & fangs",
    fact: "Large, hairy spiders cooked as a crispy street snack in Cambodia and parts of South America.",
    svg: `<svg viewBox="0 0 220 150" xmlns="http://www.w3.org/2000/svg">
      <rect width="220" height="150" rx="12" fill="#171124"/>
      <g stroke="#d97706" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path d="M96 62 L64 34 L38 46"/>
        <path d="M94 70 L56 60 L30 76"/>
        <path d="M94 78 L58 88 L36 108"/>
        <path d="M96 86 L68 112 L52 132"/>
        <path d="M124 62 L156 34 L182 46"/>
        <path d="M126 70 L164 60 L190 76"/>
        <path d="M126 78 L162 88 L184 108"/>
        <path d="M124 86 L152 112 L168 132"/>
      </g>
      <path d="M101 52 L94 36 M119 52 L126 36" stroke="#f59e0b" stroke-width="3.5" stroke-linecap="round"/>
      <ellipse cx="110" cy="102" rx="22" ry="26" fill="#451a03" stroke="#f59e0b" stroke-width="2.2"/>
      <ellipse cx="110" cy="64" rx="17" ry="15" fill="#78350f" stroke="#fbbf24" stroke-width="2"/>
      <circle cx="104" cy="56" r="2.2" fill="#facc15"/><circle cx="110" cy="54" r="2.5" fill="#facc15"/><circle cx="116" cy="56" r="2.2" fill="#facc15"/>
      <circle cx="107" cy="59" r="1.6" fill="#facc15"/><circle cx="113" cy="59" r="1.6" fill="#facc15"/>
    </svg>`
  },
  {
    id: "caterpillars",
    name: "Caterpillars",
    singular: "Caterpillar",
    group: "Insect",
    legs: "6 true legs (+ prolegs)",
    bodyParts: "Segmented larva of a butterfly/moth",
    trait: "Soft, worm-like body that transforms into a butterfly",
    fact: "Mopane caterpillars are a popular protein-rich food in southern Africa.",
    svg: `<svg viewBox="0 0 220 150" xmlns="http://www.w3.org/2000/svg">
      <rect width="220" height="150" rx="12" fill="#0d1e18"/>
      <path d="M24 114 Q110 124 196 108" stroke="#15803d" stroke-width="5" fill="none" stroke-linecap="round"/>
      <g fill="#4ade80" stroke="#bbf7d0" stroke-width="1.8">
        <circle cx="172" cy="90" r="13"/>
        <circle cx="150" cy="84" r="14"/>
        <circle cx="127" cy="76" r="15"/>
        <circle cx="103" cy="80" r="15"/>
        <circle cx="79" cy="88" r="15"/>
        <circle cx="56" cy="82" r="16" fill="#22c55e"/>
      </g>
      <circle cx="50" cy="79" r="3.2" fill="#0f172a"/><circle cx="49" cy="78" r="1.1" fill="#fff"/>
      <path d="M48 67 L40 52 M56 66 L54 50" stroke="#facc15" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M62 97 L60 107 M74 102 L72 111 M86 102 L85 111" stroke="#facc15" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M118 92 L118 103 M138 97 L138 106 M158 98 L158 107" stroke="#86efac" stroke-width="3" stroke-linecap="round"/>
      <circle cx="103" cy="76" r="3" fill="#facc15"/><circle cx="127" cy="72" r="3" fill="#facc15"/><circle cx="150" cy="80" r="3" fill="#facc15"/>
    </svg>`
  },
  {
    id: "cicadas",
    name: "Cicadas",
    singular: "Cicada",
    group: "Insect",
    legs: "6 legs",
    bodyParts: "3 (Head, Thorax, Abdomen)",
    trait: "Wide head, bulging eyes & large veined clear wings",
    fact: "Famous for their loud summer buzzing song in trees; some species emerge every 13 or 17 years!",
    svg: `<svg viewBox="0 0 220 150" xmlns="http://www.w3.org/2000/svg">
      <rect width="220" height="150" rx="12" fill="#101c16"/>
      <path d="M94 56 Q52 78 66 132 Q96 116 104 82 Z" fill="rgba(167,243,208,0.22)" stroke="#6ee7b7" stroke-width="1.8"/>
      <path d="M126 56 Q168 78 154 132 Q124 116 116 82 Z" fill="rgba(167,243,208,0.22)" stroke="#6ee7b7" stroke-width="1.8"/>
      <line x1="88" y1="68" x2="72" y2="118" stroke="#34d399" stroke-width="1"/>
      <line x1="132" y1="68" x2="148" y2="118" stroke="#34d399" stroke-width="1"/>
      <ellipse cx="110" cy="96" rx="16" ry="28" fill="#14532d" stroke="#4ade80" stroke-width="2"/>
      <ellipse cx="110" cy="58" rx="19" ry="15" fill="#166534" stroke="#86efac" stroke-width="2"/>
      <rect x="92" y="34" width="36" height="16" rx="8" fill="#15803d" stroke="#86efac" stroke-width="1.8"/>
      <circle cx="92" cy="40" r="6" fill="#ef4444" stroke="#fca5a5" stroke-width="1.5"/>
      <circle cx="128" cy="40" r="6" fill="#ef4444" stroke="#fca5a5" stroke-width="1.5"/>
      <path d="M103 34 L98 22 M117 34 L122 22" stroke="#facc15" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M92 52 L74 44 M90 62 L72 64 M94 74 L78 86 M128 52 L146 44 M130 62 L148 64 M126 74 L142 86" stroke="#86efac" stroke-width="2" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: "termites",
    name: "Termites",
    singular: "Termite",
    group: "Insect",
    legs: "6 legs",
    bodyParts: "3 (Broad waist, straight beaded antennae)",
    trait: "Pale soft body, wood-eating jaws & straight antennae",
    fact: "Live in huge colonies that build giant mounds and recycle dead wood; eaten roasted in Africa.",
    svg: `<svg viewBox="0 0 220 150" xmlns="http://www.w3.org/2000/svg">
      <rect width="220" height="150" rx="12" fill="#1c150e"/>
      <g stroke="#d97706" stroke-width="2.2" fill="none" stroke-linecap="round">
        <path d="M92 64 L72 44 L56 48"/>
        <path d="M92 74 L74 74 L58 84"/>
        <path d="M94 84 L78 104 L64 118"/>
        <path d="M128 64 L148 44 L164 48"/>
        <path d="M128 74 L146 74 L162 84"/>
        <path d="M126 84 L142 104 L156 118"/>
      </g>
      <ellipse cx="110" cy="102" rx="18" ry="26" fill="#fef3c7" stroke="#f59e0b" stroke-width="2"/>
      <line x1="94" y1="92" x2="126" y2="92" stroke="#d97706" stroke-width="1.4"/>
      <line x1="92" y1="104" x2="128" y2="104" stroke="#d97706" stroke-width="1.4"/>
      <line x1="95" y1="115" x2="125" y2="115" stroke="#d97706" stroke-width="1.4"/>
      <ellipse cx="110" cy="68" rx="14" ry="12" fill="#fde68a" stroke="#f59e0b" stroke-width="2"/>
      <ellipse cx="110" cy="44" rx="13" ry="14" fill="#d97706" stroke="#fbbf24" stroke-width="2"/>
      <path d="M103 31 L98 20 L106 28 M117 31 L122 20 L114 28" fill="#92400e" stroke="#fbbf24" stroke-width="1.5"/>
      <path d="M102 36 L86 22 M118 36 L134 22" stroke="#fcd34d" stroke-width="2" stroke-dasharray="2 3" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: "crickets",
    name: "Crickets",
    singular: "Cricket",
    group: "Insect",
    legs: "6 legs (2 strong jumping hind legs)",
    bodyParts: "3 (Head, Thorax, Abdomen)",
    trait: "Very long thread-like antennae & chirping wings",
    fact: "One of the most sustainable future foods—packed with protein and often ground into cricket flour!",
    svg: `<svg viewBox="0 0 220 150" xmlns="http://www.w3.org/2000/svg">
      <rect width="220" height="150" rx="12" fill="#181510"/>
      <path d="M56 64 Q30 28 16 20 M60 60 Q44 22 32 14" stroke="#facc15" stroke-width="1.6" fill="none" stroke-linecap="round"/>
      <path d="M124 84 L154 44 L176 116 L192 122" stroke="#d97706" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M84 92 L72 118 M104 94 L100 120" stroke="#b45309" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="122" cy="84" rx="34" ry="15" fill="#78350f" stroke="#f59e0b" stroke-width="2"/>
      <ellipse cx="86" cy="78" rx="16" ry="13" fill="#92400e" stroke="#fbbf24" stroke-width="2"/>
      <circle cx="64" cy="74" r="12" fill="#b45309" stroke="#fbbf24" stroke-width="2"/>
      <circle cx="60" cy="70" r="3.2" fill="#0f172a"/>
      <path d="M155 86 L174 78 M155 90 L172 98" stroke="#f59e0b" stroke-width="2" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: "scorpions",
    name: "Scorpions",
    singular: "Scorpion",
    group: "Arachnid",
    legs: "8 legs (+ 2 front pincers)",
    bodyParts: "2 (Cephalothorax & Segmented Tail)",
    trait: "No antennae, 2 large front pincers & curved stinging tail",
    fact: "Desert arachnids that glow bright blue-green under UV light! Sometimes eaten fried on skewers.",
    svg: `<svg viewBox="0 0 220 150" xmlns="http://www.w3.org/2000/svg">
      <rect width="220" height="150" rx="12" fill="#1a121d"/>
      <g stroke="#c084fc" stroke-width="2.6" fill="none" stroke-linecap="round">
        <path d="M98 76 L72 68 L58 80"/>
        <path d="M98 84 L70 86 L58 100"/>
        <path d="M100 92 L74 104 L64 120"/>
        <path d="M102 100 L82 118 L74 134"/>
        <path d="M122 76 L148 68 L162 80"/>
        <path d="M122 84 L150 86 L162 100"/>
        <path d="M120 92 L146 104 L156 120"/>
        <path d="M118 100 L138 118 L146 134"/>
      </g>
      <path d="M98 62 L76 44 Q64 30 78 24 Q84 34 78 40 M122 62 L144 44 Q156 30 142 24 Q136 34 142 40" stroke="#f59e0b" stroke-width="5" fill="none" stroke-linecap="round"/>
      <ellipse cx="110" cy="86" rx="16" ry="26" fill="#581c87" stroke="#d8b4fe" stroke-width="2"/>
      <path d="M110 112 Q112 138 144 132 Q178 124 176 86 Q174 58 156 54" stroke="#a855f7" stroke-width="7" fill="none" stroke-linecap="round"/>
      <path d="M156 54 L144 58 L152 46 Z" fill="#ef4444" stroke="#fca5a5" stroke-width="1.2"/>
    </svg>`
  },
  {
    id: "beetles",
    name: "Beetles",
    singular: "Beetle",
    group: "Insect",
    legs: "6 legs",
    bodyParts: "3 (Head, Thorax, Abdomen)",
    trait: "Hard, shiny outer wing shells (elytra) split down the middle",
    fact: "Beetles are the largest insect group on Earth—and mealworms are actually beetle larvae!",
    svg: `<svg viewBox="0 0 220 150" xmlns="http://www.w3.org/2000/svg">
      <rect width="220" height="150" rx="12" fill="#0d1726"/>
      <g stroke="#38bdf8" stroke-width="3" fill="none" stroke-linecap="round">
        <path d="M88 64 L62 48 L50 56"/>
        <path d="M84 82 L54 84 L46 98"/>
        <path d="M88 102 L60 118 L52 132"/>
        <path d="M132 64 L158 48 L170 56"/>
        <path d="M136 82 L166 84 L174 98"/>
        <path d="M132 102 L160 118 L168 132"/>
      </g>
      <ellipse cx="110" cy="92" rx="28" ry="34" fill="#1d4ed8" stroke="#60a5fa" stroke-width="2.5"/>
      <line x1="110" y1="58" x2="110" y2="126" stroke="#0f172a" stroke-width="2.5"/>
      <ellipse cx="98" cy="82" rx="6" ry="14" fill="rgba(147,197,253,0.3)"/>
      <path d="M88 62 Q110 44 132 62 Z" fill="#1e3a8a" stroke="#93c5fd" stroke-width="2"/>
      <circle cx="110" cy="44" r="11" fill="#1e40af" stroke="#93c5fd" stroke-width="2"/>
      <path d="M104 34 L94 18 M116 34 L126 18" stroke="#facc15" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: "grasshoppers",
    name: "Grasshoppers",
    singular: "Grasshopper",
    group: "Insect",
    legs: "6 legs (giant leaping hind legs)",
    bodyParts: "3 (Head, Thorax, Abdomen)",
    trait: "Short antennae & powerful folded back legs for leaping",
    fact: "Roasted grasshoppers (chapulines) have been a tasty, crunchy snack in Mexico for centuries.",
    svg: `<svg viewBox="0 0 220 150" xmlns="http://www.w3.org/2000/svg">
      <rect width="220" height="150" rx="12" fill="#0c1f14"/>
      <path d="M114 78 L148 34 L178 114 L196 120" stroke="#4ade80" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M74 88 L62 118 M94 90 L90 118" stroke="#22c55e" stroke-width="3.2" stroke-linecap="round"/>
      <ellipse cx="120" cy="80" rx="38" ry="14" fill="#15803d" stroke="#86efac" stroke-width="2"/>
      <ellipse cx="82" cy="74" rx="18" ry="14" fill="#16a34a" stroke="#86efac" stroke-width="2"/>
      <ellipse cx="58" cy="68" rx="12" ry="14" fill="#22c55e" stroke="#bbf7d0" stroke-width="2"/>
      <circle cx="54" cy="62" r="4" fill="#facc15" stroke="#0f172a" stroke-width="1.2"/>
      <path d="M52 54 L40 40 M58 53 L52 38" stroke="#bef264" stroke-width="2" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: "centipedes",
    name: "Centipedes",
    singular: "Centipede",
    group: "Myriapod",
    legs: "30+ legs (1 pair per segment)",
    bodyParts: "Head + many flat repeating body segments",
    trait: "NEITHER insect nor arachnid! Long flat body with 2 antennae & many legs",
    fact: "Fast nocturnal hunters—their name means 'hundred feet', though most have between 30 and 382 legs!",
    svg: `<svg viewBox="0 0 220 150" xmlns="http://www.w3.org/2000/svg">
      <rect width="220" height="150" rx="12" fill="#201014"/>
      <g stroke="#fb923c" stroke-width="2.2" stroke-linecap="round">
        <line x1="60" y1="68" x2="54" y2="50"/><line x1="60" y1="88" x2="54" y2="106"/>
        <line x1="78" y1="64" x2="74" y2="46"/><line x1="78" y1="84" x2="74" y2="102"/>
        <line x1="96" y1="66" x2="94" y2="48"/><line x1="96" y1="86" x2="94" y2="104"/>
        <line x1="114" y1="72" x2="114" y2="54"/><line x1="114" y1="92" x2="114" y2="110"/>
        <line x1="132" y1="76" x2="134" y2="58"/><line x1="132" y1="96" x2="134" y2="114"/>
        <line x1="150" y1="74" x2="154" y2="56"/><line x1="150" y1="94" x2="154" y2="112"/>
        <line x1="168" y1="68" x2="174" y2="50"/><line x1="168" y1="88" x2="174" y2="106"/>
      </g>
      <g fill="#dc2626" stroke="#fca5a5" stroke-width="1.6">
        <ellipse cx="44" cy="78" rx="11" ry="10" fill="#991b1b"/>
        <ellipse cx="60" cy="78" rx="11" ry="10"/>
        <ellipse cx="78" cy="74" rx="11" ry="10"/>
        <ellipse cx="96" cy="76" rx="11" ry="10"/>
        <ellipse cx="114" cy="82" rx="11" ry="10"/>
        <ellipse cx="132" cy="86" rx="11" ry="10"/>
        <ellipse cx="150" cy="84" rx="11" ry="10"/>
        <ellipse cx="168" cy="78" rx="11" ry="10"/>
      </g>
      <path d="M34 74 L16 62 M34 82 L16 94" stroke="#facc15" stroke-width="2" stroke-linecap="round"/>
      <path d="M178 75 L196 64 M178 81 L196 92" stroke="#fb923c" stroke-width="2.2" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: "flies",
    name: "Flies",
    singular: "Fly",
    group: "Insect",
    legs: "6 legs",
    bodyParts: "3 (Head, Thorax, Abdomen)",
    trait: "Only 2 wings (1 pair) & giant red compound eyes",
    fact: "Black soldier fly larvae can turn food waste into high-protein animal feed in just two weeks!",
    svg: `<svg viewBox="0 0 220 150" xmlns="http://www.w3.org/2000/svg">
      <rect width="220" height="150" rx="12" fill="#111827"/>
      <ellipse cx="72" cy="84" rx="34" ry="16" transform="rotate(-28 72 84)" fill="rgba(226,232,240,0.2)" stroke="#cbd5e1" stroke-width="1.8"/>
      <ellipse cx="148" cy="84" rx="34" ry="16" transform="rotate(28 148 84)" fill="rgba(226,232,240,0.2)" stroke="#cbd5e1" stroke-width="1.8"/>
      <g stroke="#94a3b8" stroke-width="2.2" fill="none" stroke-linecap="round">
        <path d="M96 66 L76 48 M94 78 L72 84 M96 90 L78 112"/>
        <path d="M124 66 L144 48 M126 78 L148 84 M124 90 L142 112"/>
      </g>
      <ellipse cx="110" cy="100" rx="18" ry="22" fill="#334155" stroke="#94a3b8" stroke-width="2"/>
      <ellipse cx="110" cy="68" rx="16" ry="15" fill="#475569" stroke="#cbd5e1" stroke-width="2"/>
      <circle cx="101" cy="46" r="9" fill="#ef4444" stroke="#fca5a5" stroke-width="1.6"/>
      <circle cx="119" cy="46" r="9" fill="#ef4444" stroke="#fca5a5" stroke-width="1.6"/>
      <path d="M107 38 L104 30 M113 38 L116 30" stroke="#cbd5e1" stroke-width="1.8" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: "ants",
    name: "Ants",
    singular: "Ant",
    group: "Insect",
    legs: "6 legs",
    bodyParts: "3 (Narrow pinched waist)",
    trait: "Elbowed (bent) antennae & super-strong jaws",
    fact: "Ants can lift 20–50 times their own body weight! Weaver ants are prized for their citrusy flavor.",
    svg: `<svg viewBox="0 0 220 150" xmlns="http://www.w3.org/2000/svg">
      <rect width="220" height="150" rx="12" fill="#1c1210"/>
      <g stroke="#f87171" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path d="M100 66 L76 48 L62 56"/>
        <path d="M98 76 L72 78 L60 92"/>
        <path d="M100 84 L76 106 L66 124"/>
        <path d="M120 66 L144 48 L158 56"/>
        <path d="M122 76 L148 78 L160 92"/>
        <path d="M120 84 L144 106 L154 124"/>
      </g>
      <ellipse cx="110" cy="110" rx="17" ry="22" fill="#991b1b" stroke="#fca5a5" stroke-width="2"/>
      <ellipse cx="110" cy="74" rx="11" ry="14" fill="#b91c1c" stroke="#fca5a5" stroke-width="2"/>
      <circle cx="110" cy="44" r="13" fill="#dc2626" stroke="#fca5a5" stroke-width="2"/>
      <circle cx="104" cy="42" r="2.2" fill="#0f172a"/><circle cx="116" cy="42" r="2.2" fill="#0f172a"/>
      <path d="M102 33 L90 22 L80 28 M118 33 L130 22 L140 28" stroke="#fca5a5" stroke-width="2" fill="none" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: "cockroaches",
    name: "Cockroaches",
    singular: "Cockroach",
    group: "Insect",
    legs: "6 spiny fast-running legs",
    bodyParts: "3 (Oval flattened shield body)",
    trait: "Long whip-like antennae & flat oval body",
    fact: "Have existed for over 300 million years—older than dinosaurs! Farmed in parts of Asia for protein.",
    svg: `<svg viewBox="0 0 220 150" xmlns="http://www.w3.org/2000/svg">
      <rect width="220" height="150" rx="12" fill="#1a1410"/>
      <path d="M104 34 Q78 14 48 20 M116 34 Q142 14 172 20" stroke="#fbbf24" stroke-width="1.8" fill="none" stroke-linecap="round"/>
      <g stroke="#d97706" stroke-width="2.6" fill="none" stroke-linecap="round">
        <path d="M88 58 L62 46 L52 58"/>
        <path d="M84 78 L56 82 L48 98"/>
        <path d="M88 100 L62 118 L54 134"/>
        <path d="M132 58 L158 46 L168 58"/>
        <path d="M136 78 L164 82 L172 98"/>
        <path d="M132 100 L158 118 L166 134"/>
      </g>
      <ellipse cx="110" cy="88" rx="25" ry="38" fill="#7c2d12" stroke="#fb923c" stroke-width="2.2"/>
      <line x1="110" y1="54" x2="110" y2="124" stroke="#431407" stroke-width="1.8"/>
      <ellipse cx="110" cy="48" rx="18" ry="12" fill="#9a3412" stroke="#fdba74" stroke-width="2"/>
      <path d="M102 124 L96 136 M118 124 L124 136" stroke="#fb923c" stroke-width="2.2" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: "butterflies",
    name: "Butterflies",
    singular: "Butterfly",
    group: "Insect",
    legs: "6 legs",
    bodyParts: "3 (Slender body)",
    trait: "Bright colorful wings held upright & thin club-tipped antennae",
    fact: "Active during the daytime! They taste flowers with sensors on their feet and pollinate crops.",
    svg: `<svg viewBox="0 0 220 150" xmlns="http://www.w3.org/2000/svg">
      <rect width="220" height="150" rx="12" fill="#11152b"/>
      <path d="M106 66 Q44 16 32 58 Q30 92 104 82 Z" fill="#f97316" stroke="#fed7aa" stroke-width="2"/>
      <path d="M114 66 Q176 16 188 58 Q190 92 116 82 Z" fill="#f97316" stroke="#fed7aa" stroke-width="2"/>
      <path d="M106 82 Q52 88 56 120 Q82 134 106 98 Z" fill="#fb923c" stroke="#fed7aa" stroke-width="2"/>
      <path d="M114 82 Q168 88 164 120 Q138 134 114 98 Z" fill="#fb923c" stroke="#fed7aa" stroke-width="2"/>
      <circle cx="62" cy="56" r="8" fill="#fef08a"/><circle cx="158" cy="56" r="8" fill="#fef08a"/>
      <circle cx="76" cy="106" r="5" fill="#38bdf8"/><circle cx="144" cy="106" r="5" fill="#38bdf8"/>
      <ellipse cx="110" cy="82" rx="5" ry="30" fill="#1e293b" stroke="#f8fafc" stroke-width="1.5"/>
      <circle cx="110" cy="48" r="6" fill="#0f172a" stroke="#f8fafc" stroke-width="1.5"/>
      <path d="M107 43 Q96 24 88 22 M113 43 Q124 24 132 22" stroke="#facc15" stroke-width="1.8" fill="none" stroke-linecap="round"/>
      <circle cx="88" cy="22" r="2.8" fill="#facc15"/><circle cx="132" cy="22" r="2.8" fill="#facc15"/>
    </svg>`
  },
  {
    id: "moths",
    name: "Moths",
    singular: "Moth",
    group: "Insect",
    legs: "6 legs",
    bodyParts: "3 (Fuzzy plump body)",
    trait: "Feathery antennae, fuzzy body & wings spread flat at rest",
    fact: "Mostly active at night! Silkworm moths produce silk—and their pupae are eaten as a snack in East Asia.",
    svg: `<svg viewBox="0 0 220 150" xmlns="http://www.w3.org/2000/svg">
      <rect width="220" height="150" rx="12" fill="#161426"/>
      <path d="M104 62 Q40 34 26 74 Q42 108 104 92 Z" fill="#a78bfa" stroke="#ddd6fe" stroke-width="2"/>
      <path d="M116 62 Q180 34 194 74 Q178 108 116 92 Z" fill="#a78bfa" stroke="#ddd6fe" stroke-width="2"/>
      <path d="M104 90 Q58 102 68 128 Q94 130 106 106 Z" fill="#7c3aed" stroke="#ddd6fe" stroke-width="1.8"/>
      <path d="M116 90 Q162 102 152 128 Q126 130 114 106 Z" fill="#7c3aed" stroke="#ddd6fe" stroke-width="1.8"/>
      <circle cx="64" cy="74" r="9" fill="#1e1b4b" stroke="#facc15" stroke-width="2.2"/>
      <circle cx="156" cy="74" r="9" fill="#1e1b4b" stroke="#facc15" stroke-width="2.2"/>
      <ellipse cx="110" cy="84" rx="10" ry="28" fill="#fef3c7" stroke="#f59e0b" stroke-width="2"/>
      <circle cx="110" cy="52" r="8" fill="#fde68a" stroke="#f59e0b" stroke-width="1.8"/>
      <path d="M105 45 L88 26 M98 37 L92 37 M94 33 L88 33 M91 29 L85 29" stroke="#facc15" stroke-width="2" stroke-linecap="round"/>
      <path d="M115 45 L132 26 M122 37 L128 37 M126 33 L132 33 M129 29 L135 29" stroke="#facc15" stroke-width="2" stroke-linecap="round"/>
    </svg>`
  }
];

function startBugLab() {
  const deck = [...CREATURE_LAB_DATA].sort(() => Math.random() - 0.5);
  bugLabState = {
    tab: "guide", // "guide" | "guess" | "gallery"
    galleryFilter: "ALL",
    deck,
    index: 0,
    score: 0,
    step: "name", // "name" -> "group" -> "done"
    nameCorrect: false,
    groupCorrect: false,
    nameOptions: [],
    completed: false
  };
  prepareBugLabRound();
  renderBugLab();
}

function prepareBugLabRound() {
  const s = bugLabState;
  const current = s.deck[s.index];
  if (!current) return;
  const distractors = CREATURE_LAB_DATA
    .filter(c => c.id !== current.id)
    .sort(() => Math.random() - 0.5)
    .slice(0, 3)
    .map(c => c.name);
  s.nameOptions = [current.name, ...distractors].sort(() => Math.random() - 0.5);
  s.step = "name";
  s.nameCorrect = false;
  s.groupCorrect = false;
}

function renderBugLab() {
  cleanupListeners();
  const s = bugLabState;

  let bodyHTML = "";
  if (s.tab === "guide") {
    bodyHTML = renderBugLabGuideHTML();
  } else if (s.tab === "guess") {
    bodyHTML = renderBugLabGuessHTML();
  } else {
    bodyHTML = renderBugLabGalleryHTML();
  }

  appContainer.innerHTML = `
    <div class="top-bar-row">
      <button class="action-btn btn-inline" id="btn-back-hub">← Back to Hub</button>
      <span class="meta-strip" style="margin:0; color:var(--neon-green);">CREATURE SCORE: ${s.score} / ${s.deck.length * 2}</span>
    </div>
    <div class="reading-container animate-pop">
      <h2 style="margin-bottom:0.35rem;">🪲 Bugs (Insects) vs. Arachnids Lab</h2>
      <p style="color:var(--text-muted); margin-top:0; font-size:0.95rem;">Learn how to tell insects and arachnids apart, test your eye on 15 custom vector creatures, and explore the full field guide.</p>

      <div class="toolbar-row" style="margin-bottom:1.2rem;">
        <button class="action-btn btn-inline ${s.tab === "guide" ? "btn-accent" : ""}" data-bl-tab="guide">📚 1. Insects vs. Arachnids</button>
        <button class="action-btn btn-inline ${s.tab === "guess" ? "btn-accent" : ""}" data-bl-tab="guess">🎯 2. Guess the Creature (${s.index + 1}/${s.deck.length})</button>
        <button class="action-btn btn-inline ${s.tab === "gallery" ? "btn-accent" : ""}" data-bl-tab="gallery">🖼️ 3. Vector Field Guide (15)</button>
      </div>

      ${bodyHTML}
    </div>
  `;

  document.getElementById("btn-back-hub").addEventListener("click", renderMenu);
  appContainer.querySelectorAll("[data-bl-tab]").forEach(btn => {
    btn.addEventListener("click", () => {
      s.tab = btn.dataset.blTab;
      renderBugLab();
    });
  });

  if (s.tab === "guide") {
    document.getElementById("btn-bl-start-guess")?.addEventListener("click", () => {
      s.tab = "guess";
      renderBugLab();
    });
  } else if (s.tab === "guess") {
    bindBugLabGuessEvents();
  } else if (s.tab === "gallery") {
    appContainer.querySelectorAll("[data-bl-filter]").forEach(btn => {
      btn.addEventListener("click", () => {
        s.galleryFilter = btn.dataset.blFilter;
        renderBugLab();
      });
    });
  }
}

function renderBugLabGuideHTML() {
  return `
    <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(260px, 1fr)); gap:16px; margin-bottom:1.1rem;">
      <div style="padding:1.15rem; border-radius:14px; background:rgba(74,222,128,0.08); border:1px solid rgba(74,222,128,0.4);">
        <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:0.65rem;">
          <h3 style="margin:0; color:var(--neon-green); font-size:1.2rem;">🐞 Insects (Bugs)</h3>
          <span style="padding:3px 10px; border-radius:999px; background:rgba(74,222,128,0.2); color:var(--neon-green); font-weight:800; font-size:0.82rem;">6 LEGS</span>
        </div>
        <ul style="margin:0; padding-left:1.2rem; color:#e2e8f0; line-height:1.75; font-size:0.95rem;">
          <li><strong>Body Parts:</strong> <strong>3</strong> sections (Head, Thorax, Abdomen)</li>
          <li><strong>Legs:</strong> <strong>6</strong> legs (3 pairs attached to the thorax)</li>
          <li><strong>Antennae:</strong> <strong>Yes</strong> — 1 pair of feelers on the head</li>
          <li><strong>Wings:</strong> <strong>Often</strong> (2 or 4 wings, like dragonflies &amp; butterflies)</li>
          <li><strong>Examples:</strong> Crickets, Grasshoppers, Beetles, Ants, Flies, Cicadas, Termites, Cockroaches, Dragonflies, Butterflies, Moths, Caterpillars (larvae)</li>
        </ul>
      </div>

      <div style="padding:1.15rem; border-radius:14px; background:rgba(167,139,250,0.09); border:1px solid rgba(167,139,250,0.45);">
        <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:0.65rem;">
          <h3 style="margin:0; color:#c4b5fd; font-size:1.2rem;">🕷️ Arachnids</h3>
          <span style="padding:3px 10px; border-radius:999px; background:rgba(167,139,250,0.22); color:#ddd6fe; font-weight:800; font-size:0.82rem;">8 LEGS</span>
        </div>
        <ul style="margin:0; padding-left:1.2rem; color:#e2e8f0; line-height:1.75; font-size:0.95rem;">
          <li><strong>Body Parts:</strong> <strong>2</strong> sections (Cephalothorax + Abdomen)</li>
          <li><strong>Legs:</strong> <strong>8</strong> jointed legs (4 pairs)</li>
          <li><strong>Antennae:</strong> <strong>No</strong> antennae</li>
          <li><strong>Wings:</strong> <strong>Never</strong> have wings</li>
          <li><strong>Examples:</strong> Tarantulas (spiders) and Scorpions (which also have 2 front pincers and a curved tail)</li>
        </ul>
      </div>
    </div>

    <div style="padding:0.95rem 1.15rem; border-radius:12px; background:rgba(250,204,21,0.09); border:1px solid rgba(250,204,21,0.4); margin-bottom:1.2rem; color:#fef9c3; font-size:0.95rem; line-height:1.6;">
      <strong style="color:var(--neon-amber);">⚡ Trick Question Alert — What about Centipedes?</strong><br>
      Centipedes are <strong>NEITHER</strong> insects nor arachnids! They belong to a third group called <strong>Myriapods</strong> ("many-footed"). They have <strong>30+ legs</strong> (1 pair per body segment) and 2 antennae.
    </div>

    <div style="text-align:center;">
      <button class="action-btn btn-correct" id="btn-bl-start-guess" style="max-width:340px;">Start Guessing Game (15 Creatures) →</button>
    </div>
  `;
}

function renderBugLabGuessHTML() {
  const s = bugLabState;
  if (s.completed) {
    return `
      <div style="text-align:center; padding:1.5rem 0;">
        <div style="font-size:3.6rem; margin-bottom:0.4rem;">🏆</div>
        <h2>Creature Lab Complete!</h2>
        <p style="font-size:1.15rem; color:#e2e8f0;">You scored <strong style="color:var(--neon-green);">${s.score} / ${s.deck.length * 2}</strong> across all 15 creatures!</p>
        <div class="nav-buttons" style="max-width:460px; margin:1.4rem auto 0 auto;">
          <button class="action-btn" id="btn-bl-replay">Play Again</button>
          <button class="action-btn btn-correct" id="btn-bl-view-gallery">View All 15 Vectors</button>
        </div>
      </div>
    `;
  }

  const c = s.deck[s.index];
  const groupColors = {
    Insect: "var(--neon-green)",
    Arachnid: "#c4b5fd",
    Myriapod: "var(--neon-amber)"
  };

  let stepHTML = "";
  if (s.step === "name") {
    stepHTML = `
      <p style="font-weight:700; color:#fff; font-size:1.08rem; margin:0.6rem 0;">Step 1 of 2: Which creature is shown in the vector art?</p>
      <div class="card-grid" style="grid-template-columns:repeat(auto-fit, minmax(180px, 1fr)); gap:12px;">
        ${s.nameOptions.map(opt => `
          <button class="action-btn bl-name-opt" style="margin-top:0; padding:0.9rem;" data-opt="${escHtml(opt)}">${escHtml(opt)}</button>
        `).join("")}
      </div>
    `;
  } else if (s.step === "group") {
    stepHTML = `
      <div class="inline-feedback ${s.nameCorrect ? "ok" : "bad"}" style="margin-bottom:0.9rem;">
        ${s.nameCorrect ? `✓ Correct! These are <strong>${escHtml(c.name)}</strong> (+10 BP).` : `✗ These are <strong>${escHtml(c.name)}</strong>!`}
      </div>
      <p style="font-weight:700; color:#fff; font-size:1.08rem; margin:0.4rem 0 0.7rem 0;">Step 2 of 2: Is a ${escHtml(c.singular)} an Insect, an Arachnid, or a Myriapod?</p>
      <div class="card-grid" style="grid-template-columns:repeat(auto-fit, minmax(170px, 1fr)); gap:12px;">
        <button class="action-btn bl-group-opt" style="margin-top:0; padding:0.95rem;" data-grp="Insect">🐞 Insect (6 legs)</button>
        <button class="action-btn bl-group-opt" style="margin-top:0; padding:0.95rem;" data-grp="Arachnid">🕷️ Arachnid (8 legs)</button>
        <button class="action-btn bl-group-opt" style="margin-top:0; padding:0.95rem;" data-grp="Myriapod">🐛 Myriapod (30+ legs)</button>
      </div>
    `;
  } else {
    stepHTML = `
      <div class="inline-feedback ${s.groupCorrect ? "ok" : "bad"}" style="margin-bottom:0.9rem;">
        ${s.groupCorrect
          ? `✓ Spot on! <strong>${escHtml(c.name)}</strong> are <strong style="color:${groupColors[c.group]};">${escHtml(c.group)}s</strong> (+10 BP).`
          : `✗ Good try! <strong>${escHtml(c.name)}</strong> are <strong style="color:${groupColors[c.group]};">${escHtml(c.group)}s</strong> (${escHtml(c.legs)}).`
        }
      </div>
      <div style="padding:0.95rem 1.1rem; border-radius:12px; background:rgba(15,23,42,0.7); border:1px solid rgba(56,189,248,0.3); text-align:left; margin-bottom:1rem; font-size:0.94rem; line-height:1.6;">
        <div><strong style="color:var(--neon-cyan);">Anatomy:</strong> ${escHtml(c.legs)} · ${escHtml(c.bodyParts)}</div>
        <div><strong style="color:var(--neon-amber);">Key Clue:</strong> ${escHtml(c.trait)}</div>
        <div style="color:#cbd5e1; margin-top:4px;">${escHtml(c.fact)}</div>
      </div>
      <button class="action-btn btn-correct" id="btn-bl-next" style="max-width:300px;">
        ${s.index === s.deck.length - 1 ? "Finish Creature Lab 🏆" : "Next Creature →"}
      </button>
    `;
  }

  return `
    <div style="text-align:center;">
      <div class="meta-strip">
        <span>CREATURE ${s.index + 1} OF ${s.deck.length}</span>
        <span style="color:var(--neon-cyan);">COUNT THE LEGS &amp; BODY PARTS</span>
      </div>
      <div style="max-width:340px; margin:0.6rem auto 1rem auto; border-radius:16px; overflow:hidden; border:2px solid rgba(56,189,248,0.45); box-shadow:0 10px 28px rgba(0,0,0,0.45);">
        ${c.svg}
      </div>
      ${stepHTML}
    </div>
  `;
}

function bindBugLabGuessEvents() {
  const s = bugLabState;
  const c = s.deck[s.index];

  document.getElementById("btn-bl-replay")?.addEventListener("click", () => {
    startBugLab();
    bugLabState.tab = "guess";
    renderBugLab();
  });
  document.getElementById("btn-bl-view-gallery")?.addEventListener("click", () => {
    s.tab = "gallery";
    renderBugLab();
  });

  appContainer.querySelectorAll(".bl-name-opt").forEach(btn => {
    btn.addEventListener("click", () => {
      const chosen = btn.dataset.opt;
      s.nameCorrect = chosen === c.name;
      if (s.nameCorrect) {
        s.score++;
        updateXP(10);
      }
      s.step = "group";
      renderBugLab();
    });
  });

  appContainer.querySelectorAll(".bl-group-opt").forEach(btn => {
    btn.addEventListener("click", () => {
      const chosen = btn.dataset.grp;
      s.groupCorrect = chosen === c.group;
      if (s.groupCorrect) {
        s.score++;
        updateXP(10);
      }
      s.step = "done";
      renderBugLab();
    });
  });

  document.getElementById("btn-bl-next")?.addEventListener("click", () => {
    if (s.index < s.deck.length - 1) {
      s.index++;
      prepareBugLabRound();
    } else {
      s.completed = true;
      updateXP(35);
      showToast("Creature Lab Complete! +35 Bio Points Bonus!", "success");
    }
    renderBugLab();
  });
}

function renderBugLabGalleryHTML() {
  const s = bugLabState;
  const items = s.galleryFilter === "ALL"
    ? CREATURE_LAB_DATA
    : CREATURE_LAB_DATA.filter(c => c.group === s.galleryFilter);

  const badgeStyle = (group) => {
    if (group === "Insect") return "background:rgba(74,222,128,0.18); color:var(--neon-green); border:1px solid rgba(74,222,128,0.45);";
    if (group === "Arachnid") return "background:rgba(167,139,250,0.2); color:#ddd6fe; border:1px solid rgba(167,139,250,0.45);";
    return "background:rgba(250,204,21,0.18); color:var(--neon-amber); border:1px solid rgba(250,204,21,0.45);";
  };

  return `
    <div class="toolbar-row" style="margin-bottom:1rem;">
      <button class="mini-btn ${s.galleryFilter === "ALL" ? "btn-accent" : ""}" data-bl-filter="ALL">All (15)</button>
      <button class="mini-btn ${s.galleryFilter === "Insect" ? "btn-accent" : ""}" data-bl-filter="Insect">🐞 Insects (12)</button>
      <button class="mini-btn ${s.galleryFilter === "Arachnid" ? "btn-accent" : ""}" data-bl-filter="Arachnid">🕷️ Arachnids (2)</button>
      <button class="mini-btn ${s.galleryFilter === "Myriapod" ? "btn-accent" : ""}" data-bl-filter="Myriapod">🐛 Myriapods (1)</button>
    </div>
    <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(220px, 1fr)); gap:14px;">
      ${items.map(c => `
        <div style="border-radius:14px; overflow:hidden; background:rgba(15,23,42,0.78); border:1px solid rgba(148,163,184,0.22); display:flex; flex-direction:column;">
          <div style="width:100%; aspect-ratio:220/150; overflow:hidden;">${c.svg}</div>
          <div style="padding:0.85rem; flex:1; display:flex; flex-direction:column; gap:6px;">
            <div style="display:flex; align-items:center; justify-content:space-between; gap:6px;">
              <strong style="color:#fff; font-size:1.05rem;">${escHtml(c.name)}</strong>
              <span style="font-size:0.74rem; font-weight:800; padding:2px 8px; border-radius:999px; ${badgeStyle(c.group)}">${escHtml(c.group.toUpperCase())}</span>
            </div>
            <div style="font-size:0.82rem; color:var(--neon-cyan); font-weight:600;">${escHtml(c.legs)}</div>
            <div style="font-size:0.82rem; color:#cbd5e1; line-height:1.45;">${escHtml(c.fact)}</div>
          </div>
        </div>
      `).join("")}
    </div>
  `;
}

/* =========================================================================
   Game 7: World Bug Cuisine (Guess the Country + Vector Art Atlas)
   ========================================================================= */

const WORLD_BUG_COUNTRIES = [
  { name: "Thailand", flag: "🇹🇭" },
  { name: "Mexico", flag: "🇲🇽" },
  { name: "Cambodia", flag: "🇰🇭" },
  { name: "Cameroon", flag: "🇨🇲" },
  { name: "Nigeria", flag: "🇳🇬" },
  { name: "China", flag: "🇨🇳" },
  { name: "Philippines", flag: "🇵🇭" },
  { name: "Colombia", flag: "🇨🇴" },
  { name: "Australia", flag: "🇦🇺" },
  { name: "United Kingdom", flag: "🇬🇧" },
  { name: "Japan", flag: "🇯🇵" }
];

const WORLD_BUG_CUISINE = [
  {
    id: "thailand_scorpions",
    dish: "Fried Scorpions",
    country: "Thailand",
    flag: "🇹🇭",
    clue: "Served crispy on wooden skewers at famous Bangkok night markets like Khao San Road.",
    fact: "Street vendors deep-fry scorpions with soy sauce and pepper—heat neutralizes their venom, leaving a crunchy, nutty snack.",
    svg: `<svg viewBox="0 0 220 150" xmlns="http://www.w3.org/2000/svg">
      <rect width="220" height="150" rx="12" fill="#1a121d"/>
      <line x1="22" y1="132" x2="194" y2="24" stroke="#d97706" stroke-width="3.5" stroke-linecap="round"/>
      <g stroke="#c084fc" stroke-width="2.5" fill="none" stroke-linecap="round">
        <path d="M98 76 L72 68 L58 80"/><path d="M98 84 L70 86 L58 100"/>
        <path d="M100 92 L74 104 L64 120"/><path d="M102 100 L82 118 L74 134"/>
        <path d="M122 76 L148 68 L162 80"/><path d="M122 84 L150 86 L162 100"/>
        <path d="M120 92 L146 104 L156 120"/><path d="M118 100 L138 118 L146 134"/>
      </g>
      <path d="M98 62 L76 44 Q64 30 78 24 Q84 34 78 40 M122 62 L144 44 Q156 30 142 24 Q136 34 142 40" stroke="#f59e0b" stroke-width="4.5" fill="none" stroke-linecap="round"/>
      <ellipse cx="110" cy="86" rx="16" ry="26" fill="#581c87" stroke="#d8b4fe" stroke-width="2"/>
      <path d="M110 112 Q112 138 144 132 Q178 124 176 86 Q174 58 156 54" stroke="#a855f7" stroke-width="6.5" fill="none" stroke-linecap="round"/>
      <path d="M156 54 L144 58 L152 46 Z" fill="#ef4444" stroke="#fca5a5" stroke-width="1.2"/>
    </svg>`
  },
  {
    id: "mexico_cricket_tacos",
    dish: "Cricket Tacos",
    country: "Mexico",
    flag: "🇲🇽",
    clue: "Toasted crickets seasoned with lime, garlic, and chili folded inside warm corn tortillas.",
    fact: "Edible insects have been part of traditional cuisine here since Aztec times, especially in Oaxaca.",
    svg: `<svg viewBox="0 0 220 150" xmlns="http://www.w3.org/2000/svg">
      <rect width="220" height="150" rx="12" fill="#1b140d"/>
      <path d="M34 114 Q110 18 186 114 Z" fill="#facc15" stroke="#fde047" stroke-width="2.5"/>
      <path d="M46 112 Q110 56 174 112" fill="#15803d" stroke="#4ade80" stroke-width="2"/>
      <circle cx="82" cy="96" r="5" fill="#ef4444"/><circle cx="136" cy="96" r="5" fill="#ef4444"/>
      <circle cx="110" cy="86" r="5" fill="#4ade80"/>
      <g transform="translate(64,54) scale(0.45)">
        <path d="M124 84 L154 44 L176 116" stroke="#b45309" stroke-width="8" fill="none" stroke-linecap="round"/>
        <ellipse cx="115" cy="84" rx="34" ry="15" fill="#78350f" stroke="#f59e0b" stroke-width="3"/>
        <circle cx="70" cy="76" r="12" fill="#92400e" stroke="#fbbf24" stroke-width="3"/>
        <path d="M64 68 Q34 32 18 22" stroke="#facc15" stroke-width="3" fill="none"/>
      </g>
      <path d="M32 114 Q110 132 188 114" fill="#eab308" stroke="#fef08a" stroke-width="2"/>
    </svg>`
  },
  {
    id: "cambodia_spiders",
    dish: "Crispy Spiders (Tarantulas)",
    country: "Cambodia",
    flag: "🇰🇭",
    clue: "Deep-fried hairy tarantulas seasoned with garlic and salt—famous in the town of Skuon.",
    fact: "Known locally as 'a-ping', these crunchy spiders are said to taste like a mix of crispy chicken and crab!",
    svg: `<svg viewBox="0 0 220 150" xmlns="http://www.w3.org/2000/svg">
      <rect width="220" height="150" rx="12" fill="#171124"/>
      <g stroke="#d97706" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path d="M96 62 L64 34 L38 46"/><path d="M94 70 L56 60 L30 76"/>
        <path d="M94 78 L58 88 L36 108"/><path d="M96 86 L68 112 L52 132"/>
        <path d="M124 62 L156 34 L182 46"/><path d="M126 70 L164 60 L190 76"/>
        <path d="M126 78 L162 88 L184 108"/><path d="M124 86 L152 112 L168 132"/>
      </g>
      <path d="M101 52 L94 36 M119 52 L126 36" stroke="#f59e0b" stroke-width="3.5" stroke-linecap="round"/>
      <ellipse cx="110" cy="102" rx="22" ry="26" fill="#451a03" stroke="#f59e0b" stroke-width="2.2"/>
      <ellipse cx="110" cy="64" rx="17" ry="15" fill="#78350f" stroke="#fbbf24" stroke-width="2"/>
      <circle cx="104" cy="56" r="2.2" fill="#facc15"/><circle cx="110" cy="54" r="2.5" fill="#facc15"/><circle cx="116" cy="56" r="2.2" fill="#facc15"/>
    </svg>`
  },
  {
    id: "cameroon_beetles",
    dish: "Roasted Beetles",
    country: "Cameroon",
    flag: "🇨🇲",
    clue: "Palm weevil beetles and grubs roasted with spices or grilled on skewers in Central Africa.",
    fact: "Rich in healthy fats and iron, beetles and their larvae are a prized delicacy across Central African markets.",
    svg: `<svg viewBox="0 0 220 150" xmlns="http://www.w3.org/2000/svg">
      <rect width="220" height="150" rx="12" fill="#0d1726"/>
      <g stroke="#38bdf8" stroke-width="3" fill="none" stroke-linecap="round">
        <path d="M88 64 L62 48 L50 56"/><path d="M84 82 L54 84 L46 98"/><path d="M88 102 L60 118 L52 132"/>
        <path d="M132 64 L158 48 L170 56"/><path d="M136 82 L166 84 L174 98"/><path d="M132 102 L160 118 L168 132"/>
      </g>
      <ellipse cx="110" cy="92" rx="28" ry="34" fill="#1d4ed8" stroke="#60a5fa" stroke-width="2.5"/>
      <line x1="110" y1="58" x2="110" y2="126" stroke="#0f172a" stroke-width="2.5"/>
      <ellipse cx="98" cy="82" rx="6" ry="14" fill="rgba(147,197,253,0.3)"/>
      <path d="M88 62 Q110 44 132 62 Z" fill="#1e3a8a" stroke="#93c5fd" stroke-width="2"/>
      <circle cx="110" cy="44" r="11" fill="#1e40af" stroke="#93c5fd" stroke-width="2"/>
      <path d="M104 34 L94 18 M116 34 L126 18" stroke="#facc15" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: "nigeria_grasshoppers",
    dish: "Spiced Grasshoppers",
    country: "Nigeria",
    flag: "🇳🇬",
    clue: "Crunchy fried grasshoppers spiced with pepper and ginger, sold in bags at bustling West African markets.",
    fact: "Harvested during the dry season, grasshoppers are a popular, affordable protein snack in northern regions.",
    svg: `<svg viewBox="0 0 220 150" xmlns="http://www.w3.org/2000/svg">
      <rect width="220" height="150" rx="12" fill="#0c1f14"/>
      <path d="M114 78 L148 34 L178 114 L196 120" stroke="#4ade80" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M74 88 L62 118 M94 90 L90 118" stroke="#22c55e" stroke-width="3.2" stroke-linecap="round"/>
      <ellipse cx="120" cy="80" rx="38" ry="14" fill="#15803d" stroke="#86efac" stroke-width="2"/>
      <ellipse cx="82" cy="74" rx="18" ry="14" fill="#16a34a" stroke="#86efac" stroke-width="2"/>
      <ellipse cx="58" cy="68" rx="12" ry="14" fill="#22c55e" stroke="#bbf7d0" stroke-width="2"/>
      <circle cx="54" cy="62" r="4" fill="#facc15" stroke="#0f172a" stroke-width="1.2"/>
      <path d="M52 54 L40 40 M58 53 L52 38" stroke="#bef264" stroke-width="2" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: "china_silkworms",
    dish: "Silkworm Pupae",
    country: "China",
    flag: "🇨🇳",
    clue: "Stir-fried or skewered silkworm pupae—a traditional byproduct of the ancient silk industry.",
    fact: "After silk threads are unwound from cocoons, the protein-packed pupae are roasted with cumin and chili.",
    svg: `<svg viewBox="0 0 220 150" xmlns="http://www.w3.org/2000/svg">
      <rect width="220" height="150" rx="12" fill="#1f150f"/>
      <ellipse cx="110" cy="78" rx="64" ry="30" fill="#fef3c7" stroke="#f59e0b" stroke-width="2.5"/>
      <path d="M76 52 Q84 78 76 104 M98 48 Q106 78 98 108 M120 48 Q128 78 120 108 M142 52 Q150 78 142 104" stroke="#d97706" stroke-width="2.5" fill="none"/>
      <circle cx="62" cy="74" r="3.5" fill="#78350f"/>
      <path d="M52 78 Q38 72 32 80" stroke="#fbbf24" stroke-width="2" fill="none" stroke-linecap="round"/>
      <text x="110" y="132" text-anchor="middle" fill="#fde68a" font-size="11" font-weight="700" font-family="sans-serif">SILKWORM PUPA</text>
    </svg>`
  },
  {
    id: "philippines_bee_larvae",
    dish: "Bee Larvae (Adobo)",
    country: "Philippines",
    flag: "🇵🇭",
    clue: "Soft, creamy bee larvae cooked with soy sauce, vinegar, and garlic in a traditional adobo style.",
    fact: "Harvested from wild honeycombs in rural provinces, bee larvae are rich in amino acids and B vitamins.",
    svg: `<svg viewBox="0 0 220 150" xmlns="http://www.w3.org/2000/svg">
      <rect width="220" height="150" rx="12" fill="#1f1708"/>
      <g fill="rgba(250,204,21,0.18)" stroke="#f59e0b" stroke-width="2">
        <polygon points="75,38 97,50 97,76 75,88 53,76 53,50"/>
        <polygon points="119,38 141,50 141,76 119,88 97,76 97,50"/>
        <polygon points="163,38 185,50 185,76 163,88 141,76 141,50"/>
        <polygon points="97,76 119,88 119,114 97,126 75,114 75,88"/>
        <polygon points="141,76 163,88 163,114 141,126 119,114 119,88"/>
      </g>
      <path d="M68 62 Q75 52 82 64 Q80 76 70 72" fill="#fef9c3" stroke="#eab308" stroke-width="2"/>
      <path d="M112 62 Q119 52 126 64 Q124 76 114 72" fill="#fef9c3" stroke="#eab308" stroke-width="2"/>
      <path d="M90 100 Q97 90 104 102 Q102 114 92 110" fill="#fef9c3" stroke="#eab308" stroke-width="2"/>
      <path d="M134 100 Q141 90 148 102 Q146 114 136 110" fill="#fef9c3" stroke="#eab308" stroke-width="2"/>
    </svg>`
  },
  {
    id: "colombia_hormigas_culonas",
    dish: "Hormigas Culonas (Giant Ants)",
    country: "Colombia",
    flag: "🇨🇴",
    clue: "Roasted 'big-bottomed' leafcutter queen ants—a famous crunchy specialty from the Santander region.",
    fact: "Collected once a year during the spring rainy season, they are toasted in clay pans with salt and taste like roasted peanuts!",
    svg: `<svg viewBox="0 0 220 150" xmlns="http://www.w3.org/2000/svg">
      <rect width="220" height="150" rx="12" fill="#1c1210"/>
      <g stroke="#f87171" stroke-width="2.4" fill="none" stroke-linecap="round">
        <path d="M100 62 L76 44 L62 52"/><path d="M98 72 L72 74 L60 88"/><path d="M100 82 L76 104 L66 122"/>
        <path d="M120 62 L144 44 L158 52"/><path d="M122 72 L148 74 L160 88"/><path d="M120 82 L144 104 L154 122"/>
      </g>
      <ellipse cx="110" cy="108" rx="25" ry="26" fill="#991b1b" stroke="#fca5a5" stroke-width="2.2"/>
      <ellipse cx="110" cy="70" rx="11" ry="13" fill="#b91c1c" stroke="#fca5a5" stroke-width="2"/>
      <circle cx="110" cy="42" r="12" fill="#dc2626" stroke="#fca5a5" stroke-width="2"/>
      <path d="M102 32 L90 20 L80 26 M118 32 L130 20 L140 26" stroke="#fca5a5" stroke-width="2" fill="none" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: "australia_honeypot_ants",
    dish: "Honeypot Ants",
    country: "Australia",
    flag: "🇦🇺",
    clue: "Desert ants whose swollen golden abdomens store sweet nectar—a traditional Indigenous bush tucker treat.",
    fact: "Biting the translucent golden abdomen gives a burst of sweet honey-like nectar in the middle of the Outback!",
    svg: `<svg viewBox="0 0 220 150" xmlns="http://www.w3.org/2000/svg">
      <rect width="220" height="150" rx="12" fill="#1e150a"/>
      <g stroke="#fbbf24" stroke-width="2.4" fill="none" stroke-linecap="round">
        <path d="M90 74 L74 52 M86 82 L68 88 M92 90 L78 114"/>
        <path d="M114 74 L126 52 M118 82 L134 88"/>
      </g>
      <circle cx="144" cy="84" r="34" fill="rgba(250,204,21,0.82)" stroke="#fef08a" stroke-width="2.5"/>
      <ellipse cx="134" cy="70" rx="10" ry="6" transform="rotate(-25 134 70)" fill="rgba(255,255,255,0.45)"/>
      <ellipse cx="96" cy="80" rx="14" ry="10" fill="#92400e" stroke="#fbbf24" stroke-width="2"/>
      <circle cx="68" cy="76" r="11" fill="#b45309" stroke="#fbbf24" stroke-width="2"/>
      <path d="M60 68 L44 54 M60 72 L40 72" stroke="#fde68a" stroke-width="2" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: "uk_protein_bars",
    dish: "Insect Protein Bars",
    country: "United Kingdom",
    flag: "🇬🇧",
    clue: "Modern chocolate and berry energy bars baked with finely ground cricket flour—no whole bugs visible!",
    fact: "Sold in eco-friendly supermarkets and gyms across Europe and Britain as a sustainable alternative to whey protein.",
    svg: `<svg viewBox="0 0 220 150" xmlns="http://www.w3.org/2000/svg">
      <rect width="220" height="150" rx="12" fill="#0f172a"/>
      <rect x="34" y="42" width="152" height="66" rx="10" fill="#78350f" stroke="#fbbf24" stroke-width="2.5"/>
      <rect x="34" y="42" width="100" height="66" rx="10" fill="#1e3a8a" stroke="#38bdf8" stroke-width="2.5"/>
      <text x="84" y="72" text-anchor="middle" fill="#4ade80" font-size="13" font-weight="800" font-family="sans-serif">CRICKET</text>
      <text x="84" y="89" text-anchor="middle" fill="#f8fafc" font-size="11" font-weight="700" font-family="sans-serif">PROTEIN BAR</text>
      <circle cx="152" cy="64" r="4" fill="#fcd34d"/><circle cx="168" cy="78" r="4" fill="#fcd34d"/><circle cx="150" cy="88" r="3.5" fill="#fcd34d"/>
      <path d="M134 42 L142 54 L134 68 L142 82 L134 96 L142 108" stroke="#38bdf8" stroke-width="2" fill="none"/>
    </svg>`
  },
  {
    id: "japan_inago",
    dish: "Inago (Glazed Rice Grasshoppers)",
    country: "Japan",
    flag: "🇯🇵",
    clue: "Rice-field grasshoppers simmered in sweet soy sauce and sugar (tsukudani) and served over warm rice.",
    fact: "A classic countryside dish in Nagano and Yamagata prefectures—sweet, savory, and wonderfully crispy.",
    svg: `<svg viewBox="0 0 220 150" xmlns="http://www.w3.org/2000/svg">
      <rect width="220" height="150" rx="12" fill="#16111c"/>
      <path d="M48 92 Q110 144 172 92 Z" fill="#dc2626" stroke="#fca5a5" stroke-width="2.2"/>
      <ellipse cx="110" cy="92" rx="62" ry="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.8"/>
      <g transform="translate(54,30) scale(0.5)">
        <path d="M114 78 L148 34 L178 114" stroke="#b45309" stroke-width="8" fill="none" stroke-linecap="round"/>
        <ellipse cx="120" cy="80" rx="38" ry="14" fill="#78350f" stroke="#f59e0b" stroke-width="3"/>
        <ellipse cx="76" cy="74" rx="18" ry="14" fill="#92400e" stroke="#fbbf24" stroke-width="3"/>
      </g>
      <line x1="146" y1="24" x2="188" y2="66" stroke="#fde68a" stroke-width="3" stroke-linecap="round"/>
      <line x1="158" y1="20" x2="196" y2="58" stroke="#fde68a" stroke-width="3" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: "china_cockroaches",
    dish: "Crispy Cockroaches",
    country: "China",
    flag: "🇨🇳",
    clue: "Farm-raised cockroaches double-fried until crispy and served as a specialty dish or used in traditional medicine.",
    fact: "Modern indoor farms raise millions of clean, grain-fed cockroaches for both protein food and pharmaceuticals.",
    svg: `<svg viewBox="0 0 220 150" xmlns="http://www.w3.org/2000/svg">
      <rect width="220" height="150" rx="12" fill="#1a1410"/>
      <path d="M104 34 Q78 14 48 20 M116 34 Q142 14 172 20" stroke="#fbbf24" stroke-width="1.8" fill="none" stroke-linecap="round"/>
      <g stroke="#d97706" stroke-width="2.6" fill="none" stroke-linecap="round">
        <path d="M88 58 L62 46 L52 58"/><path d="M84 78 L56 82 L48 98"/><path d="M88 100 L62 118 L54 134"/>
        <path d="M132 58 L158 46 L168 58"/><path d="M136 78 L164 82 L172 98"/><path d="M132 100 L158 118 L166 134"/>
      </g>
      <ellipse cx="110" cy="88" rx="25" ry="38" fill="#7c2d12" stroke="#fb923c" stroke-width="2.2"/>
      <line x1="110" y1="54" x2="110" y2="124" stroke="#431407" stroke-width="1.8"/>
      <ellipse cx="110" cy="48" rx="18" ry="12" fill="#9a3412" stroke="#fdba74" stroke-width="2"/>
      <path d="M102 124 L96 136 M118 124 L124 136" stroke="#fb923c" stroke-width="2.2" stroke-linecap="round"/>
    </svg>`
  }
];

function startWorldBugs() {
  const deck = [...WORLD_BUG_CUISINE].sort(() => Math.random() - 0.5);
  worldBugState = {
    tab: "quiz", // "quiz" | "atlas"
    deck,
    index: 0,
    score: 0,
    answered: false,
    chosenCountry: null,
    options: [],
    completed: false
  };
  prepareWorldBugRound();
  renderWorldBugs();
}

function prepareWorldBugRound() {
  const s = worldBugState;
  const item = s.deck[s.index];
  if (!item) return;
  const distractors = WORLD_BUG_COUNTRIES
    .filter(c => c.name !== item.country)
    .sort(() => Math.random() - 0.5)
    .slice(0, 3);
  const correctObj = { name: item.country, flag: item.flag };
  s.options = [correctObj, ...distractors].sort(() => Math.random() - 0.5);
  s.answered = false;
  s.chosenCountry = null;
}

function renderWorldBugs() {
  cleanupListeners();
  const s = worldBugState;

  const bodyHTML = s.tab === "quiz" ? renderWorldBugsQuizHTML() : renderWorldBugsAtlasHTML();

  appContainer.innerHTML = `
    <div class="top-bar-row">
      <button class="action-btn btn-inline" id="btn-back-hub">← Back to Hub</button>
      <span class="meta-strip" style="margin:0; color:var(--neon-green);">WORLD SCORE: ${s.score} / ${s.deck.length}</span>
    </div>
    <div class="reading-container animate-pop">
      <h2 style="margin-bottom:0.35rem;">🌍 World Bug Cuisine — Where Are They Eaten?</h2>
      <p style="color:var(--text-muted); margin-top:0; font-size:0.95rem;">People around the globe eat over 1,900 insect species. Match each edible insect dish to its country!</p>

      <div class="toolbar-row" style="margin-bottom:1.2rem;">
        <button class="action-btn btn-inline ${s.tab === "quiz" ? "btn-accent" : ""}" data-wb-tab="quiz">🎯 Guess the Country (${s.index + 1}/${s.deck.length})</button>
        <button class="action-btn btn-inline ${s.tab === "atlas" ? "btn-accent" : ""}" data-wb-tab="atlas">🗺️ World Bug Atlas (12)</button>
      </div>

      ${bodyHTML}
    </div>
  `;

  document.getElementById("btn-back-hub").addEventListener("click", renderMenu);
  appContainer.querySelectorAll("[data-wb-tab]").forEach(btn => {
    btn.addEventListener("click", () => {
      s.tab = btn.dataset.wbTab;
      renderWorldBugs();
    });
  });

  if (s.tab === "quiz") {
    bindWorldBugsQuizEvents();
  }
}

function renderWorldBugsQuizHTML() {
  const s = worldBugState;
  if (s.completed) {
    return `
      <div style="text-align:center; padding:1.5rem 0;">
        <div style="font-size:3.6rem; margin-bottom:0.4rem;">🌍</div>
        <h2>World Bug Tour Complete!</h2>
        <p style="font-size:1.15rem; color:#e2e8f0;">You matched <strong style="color:var(--neon-green);">${s.score} / ${s.deck.length}</strong> edible insect dishes to their home countries!</p>
        <div class="nav-buttons" style="max-width:460px; margin:1.4rem auto 0 auto;">
          <button class="action-btn" id="btn-wb-replay">Play Again</button>
          <button class="action-btn btn-correct" id="btn-wb-atlas">Explore World Atlas</button>
        </div>
      </div>
    `;
  }

  const item = s.deck[s.index];
  const isCorrect = s.chosenCountry === item.country;

  return `
    <div style="text-align:center;">
      <div class="meta-strip">
        <span>DISH ${s.index + 1} OF ${s.deck.length}</span>
        <span style="color:var(--neon-amber);">WHICH COUNTRY EATS THIS?</span>
      </div>

      <div style="max-width:320px; margin:0.6rem auto 0.85rem auto; border-radius:16px; overflow:hidden; border:2px solid rgba(56,189,248,0.45); box-shadow:0 10px 28px rgba(0,0,0,0.45);">
        ${item.svg}
      </div>

      <h3 style="margin:0.35rem 0; color:#fff; font-size:1.35rem;">${escHtml(item.dish)}</h3>
      <p style="color:#cbd5e1; max-width:560px; margin:0 auto 1.1rem auto; font-size:0.95rem; line-height:1.5;">
        💡 <em>${escHtml(item.clue)}</em>
      </p>

      <div class="card-grid" style="grid-template-columns:repeat(auto-fit, minmax(210px, 1fr)); gap:12px;">
        ${s.options.map(opt => {
          let extraClass = "";
          if (s.answered) {
            if (opt.name === item.country) extraClass = "btn-correct";
            else if (opt.name === s.chosenCountry) extraClass = "btn-wrong";
          }
          return `
            <button class="action-btn wb-country-opt ${extraClass}" data-country="${escHtml(opt.name)}" ${s.answered ? "disabled" : ""} style="margin-top:0; padding:0.95rem 1rem; font-size:1.05rem; display:flex; align-items:center; justify-content:center; gap:10px;">
              <span style="font-size:1.55rem; line-height:1;">${opt.flag}</span>
              <span>${escHtml(opt.name)}</span>
            </button>
          `;
        }).join("")}
      </div>

      ${s.answered ? `
        <div class="inline-feedback ${isCorrect ? "ok" : "bad"}" style="margin-top:1rem;">
          ${isCorrect
            ? `✓ Correct! ${item.flag} <strong>${escHtml(item.country)}</strong> is famous for ${escHtml(item.dish)} (+15 BP).`
            : `✗ Good guess! The answer is ${item.flag} <strong>${escHtml(item.country)}</strong>.`
          }
        </div>
        <div style="margin:0.85rem auto 1rem auto; max-width:600px; padding:0.85rem 1rem; border-radius:12px; background:rgba(15,23,42,0.7); border:1px solid rgba(56,189,248,0.28); color:#e2e8f0; font-size:0.93rem; line-height:1.55;">
          ${escHtml(item.fact)}
        </div>
        <button class="action-btn btn-correct" id="btn-wb-next" style="max-width:300px;">
          ${s.index === s.deck.length - 1 ? "Finish World Tour 🏆" : "Next Dish →"}
        </button>
      ` : ""}
    </div>
  `;
}

function bindWorldBugsQuizEvents() {
  const s = worldBugState;
  const item = s.deck[s.index];

  document.getElementById("btn-wb-replay")?.addEventListener("click", startWorldBugs);
  document.getElementById("btn-wb-atlas")?.addEventListener("click", () => {
    s.tab = "atlas";
    renderWorldBugs();
  });

  appContainer.querySelectorAll(".wb-country-opt").forEach(btn => {
    btn.addEventListener("click", () => {
      if (s.answered) return;
      s.answered = true;
      s.chosenCountry = btn.dataset.country;
      if (s.chosenCountry === item.country) {
        s.score++;
        updateXP(15);
        showToast(`Correct! ${item.flag} ${item.country} (+15 BP)`, "success");
      } else {
        showToast(`Answer: ${item.flag} ${item.country}`, "error");
      }
      renderWorldBugs();
    });
  });

  document.getElementById("btn-wb-next")?.addEventListener("click", () => {
    if (s.index < s.deck.length - 1) {
      s.index++;
      prepareWorldBugRound();
    } else {
      s.completed = true;
      updateXP(35);
      showToast("World Bug Tour Complete! +35 Bio Points Bonus!", "success");
    }
    renderWorldBugs();
  });
}

function renderWorldBugsAtlasHTML() {
  return `
    <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(230px, 1fr)); gap:14px;">
      ${WORLD_BUG_CUISINE.map(item => `
        <div style="border-radius:14px; overflow:hidden; background:rgba(15,23,42,0.8); border:1px solid rgba(148,163,184,0.22); display:flex; flex-direction:column;">
          <div style="width:100%; aspect-ratio:220/150; overflow:hidden;">${item.svg}</div>
          <div style="padding:0.85rem; flex:1; display:flex; flex-direction:column; gap:6px;">
            <div style="display:flex; align-items:center; justify-content:space-between; gap:6px;">
              <span style="display:inline-flex; align-items:center; gap:6px; padding:3px 10px; border-radius:999px; background:rgba(56,189,248,0.16); border:1px solid rgba(56,189,248,0.4); color:#7dd3fc; font-weight:800; font-size:0.8rem;">
                <span style="font-size:1.1rem; line-height:1;">${item.flag}</span> ${escHtml(item.country)}
              </span>
            </div>
            <strong style="color:#fff; font-size:1.05rem; margin-top:2px;">${escHtml(item.dish)}</strong>
            <div style="font-size:0.82rem; color:#cbd5e1; line-height:1.45;">${escHtml(item.fact)}</div>
          </div>
        </div>
      `).join("")}
    </div>
  `;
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
