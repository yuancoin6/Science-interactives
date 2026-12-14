const ECO = {
  "version": 2,
  "default": "meadow",
  "rolesInOrder": [
    {
      "en": "Producer",
      "zh": "生产者"
    },
    {
      "en": "Primary consumer",
      "zh": "初级消费者"
    },
    {
      "en": "Secondary consumer",
      "zh": "次级消费者"
    },
    {
      "en": "Tertiary consumer",
      "zh": "三级消费者"
    },
    {
      "en": "Quaternary consumer",
      "zh": "四级消费者"
    }
  ],
  "organisms": {
    "grass": {
      "name": {
        "en": "Grass",
        "zh": "草"
      },
      "diet": {
        "en": "Makes sugars using light, water and carbon dioxide.",
        "zh": "利用光、水和二氧化碳制造糖。"
      },
      "clue": {
        "en": "Start with a plant. A grasshopper or a zebra can eat its leaves.",
        "zh": "从植物开始。蚱蜢或斑马能吃它的叶片。"
      },
      "asset": "grass0"
    },
    "hopper": {
      "name": {
        "en": "Grasshopper",
        "zh": "蚱蜢"
      },
      "diet": {
        "en": "This grasshopper eats grass.",
        "zh": "这只蚱蜢吃草。"
      },
      "clue": {
        "en": "Which plant supplies the energy this insect uses to jump?",
        "zh": "哪种植物为这只昆虫跳跃提供能量？"
      },
      "asset": "hopper0"
    },
    "frog": {
      "name": {
        "en": "Frog",
        "zh": "蛙"
      },
      "diet": {
        "en": "This frog catches grasshoppers and other insects.",
        "zh": "这种蛙捕捉蚱蜢等昆虫。"
      },
      "clue": {
        "en": "Look for an insect in the chain.",
        "zh": "在链中找一种昆虫。"
      },
      "asset": "leopard0"
    },
    "snake": {
      "name": {
        "en": "Snake",
        "zh": "蛇"
      },
      "diet": {
        "en": "This snake can eat frogs.",
        "zh": "这种蛇能吃蛙。"
      },
      "clue": {
        "en": "Look for an amphibian as its food.",
        "zh": "在链中找一种两栖动物作为它的食物。"
      },
      "asset": "garter0"
    },
    "hawk": {
      "name": {
        "en": "Hawk",
        "zh": "鹰"
      },
      "diet": {
        "en": "Some hawks catch snakes.",
        "zh": "有些鹰会捕食蛇。"
      },
      "clue": {
        "en": "Find the reptile in this chain.",
        "zh": "找出这条链中的爬行动物。"
      },
      "asset": "hawk0"
    },
    "zebra": {
      "name": {
        "en": "Zebra",
        "zh": "斑马"
      },
      "diet": {
        "en": "Zebras graze on grass.",
        "zh": "斑马吃草。"
      },
      "clue": {
        "en": "Which producer does this grazer eat?",
        "zh": "这只食草动物吃哪种生产者？"
      },
      "asset": "zebra0"
    },
    "lion": {
      "name": {
        "en": "Lion",
        "zh": "狮子"
      },
      "diet": {
        "en": "Lions can hunt zebras.",
        "zh": "狮子能捕食斑马。"
      },
      "clue": {
        "en": "Look for a large plant-eating mammal.",
        "zh": "找一种大型食草哺乳动物。"
      },
      "asset": "lion0"
    },
    "oak": {
      "name": {
        "en": "Oak tree",
        "zh": "橡树"
      },
      "diet": {
        "en": "Green leaves use sunlight to make sugars.",
        "zh": "绿叶利用阳光制造糖。"
      },
      "clue": {
        "en": "Tiny caterpillars can chew its leaves.",
        "zh": "小毛虫可以吃它的叶子。"
      },
      "asset": "oak0"
    },
    "caterpillar": {
      "name": {
        "en": "Caterpillar",
        "zh": "毛虫"
      },
      "diet": {
        "en": "This caterpillar feeds on young oak leaves.",
        "zh": "这种毛虫吃橡树的嫩叶。"
      },
      "clue": {
        "en": "Find the tree that supplies its food.",
        "zh": "找出为它提供食物的树。"
      },
      "asset": "cat3"
    },
    "tit": {
      "name": {
        "en": "Blue tit",
        "zh": "蓝山雀"
      },
      "diet": {
        "en": "Blue tits collect caterpillars, especially for their chicks.",
        "zh": "蓝山雀会捕捉毛虫，尤其是在育雏时。"
      },
      "clue": {
        "en": "Which insect larva could this small bird catch?",
        "zh": "这只小鸟能捕到哪种昆虫幼虫？"
      },
      "asset": "blue1"
    },
    "sparrowhawk": {
      "name": {
        "en": "Sparrowhawk",
        "zh": "雀鹰"
      },
      "diet": {
        "en": "Sparrowhawks can catch small birds such as tits.",
        "zh": "雀鹰能捕捉山雀等小鸟。"
      },
      "clue": {
        "en": "Look for a smaller bird.",
        "zh": "找一只体型更小的鸟。"
      },
      "asset": "sparrow0"
    },
    "phyto": {
      "name": {
        "en": "Phytoplankton",
        "zh": "浮游植物"
      },
      "diet": {
        "en": "These tiny organisms use sunlight to make food.",
        "zh": "这些微小生物利用阳光制造食物。"
      },
      "clue": {
        "en": "The diatoms shown are examples of microscopic producers.",
        "zh": "图中的硅藻是微小生产者的例子。"
      },
      "asset": "phy0"
    },
    "zoo": {
      "name": {
        "en": "Zooplankton",
        "zh": "浮游动物"
      },
      "diet": {
        "en": "The grazers in our model eat phytoplankton.",
        "zh": "模型里选取的植食性浮游动物摄食浮游植物。"
      },
      "clue": {
        "en": "Look for tiny producers in the water.",
        "zh": "找出水中的微小生产者。"
      },
      "asset": "copep3"
    },
    "anchovy": {
      "name": {
        "en": "Anchovy",
        "zh": "鳀鱼"
      },
      "diet": {
        "en": "These small fish eat zooplankton as part of their diet.",
        "zh": "这些小鱼的食物包括浮游动物。"
      },
      "clue": {
        "en": "Which tiny animals drift in the water?",
        "zh": "哪些小动物随水漂流？"
      },
      "asset": "fish0"
    },
    "tuna": {
      "name": {
        "en": "Tuna",
        "zh": "金枪鱼"
      },
      "diet": {
        "en": "Some tuna feed on small schooling fish such as anchovies.",
        "zh": "有些金枪鱼捕食鳀鱼等小型群游鱼类。"
      },
      "clue": {
        "en": "Look for a smaller fish in the ocean chain.",
        "zh": "找出海洋食物链里体型较小的鱼。"
      },
      "asset": "pac0"
    },
    "small_fish": {
      "name": {
        "en": "Small fish",
        "zh": "小型鱼类"
      },
      "diet": {
        "en": "These small fish feed on zooplankton. The photo illustrates a group of small fish.",
        "zh": "模型中的小鱼摄食浮游动物。照片仅示意小型鱼群。"
      },
      "clue": {
        "en": "In this chain, a bird catches these fish.",
        "zh": "在本链中，有一种鸟会捕食这些鱼。"
      },
      "asset": "fish0"
    },
    "egret": {
      "name": {
        "en": "Little egret",
        "zh": "小白鹭"
      },
      "diet": {
        "en": "Little egrets can catch small fish in shallow water.",
        "zh": "小白鹭能在浅水中捕捉小鱼。"
      },
      "clue": {
        "en": "Which swimmer could this bird catch?",
        "zh": "这只鸟能捕捉哪种游动的动物？"
      },
      "asset": "little_egret"
    }
  },
  "chains": [
    {
      "id": "meadow",
      "ecosystem": "grassland",
      "label": {
        "en": "Grassland",
        "zh": "草地"
      },
      "order": [
        "grass",
        "hopper",
        "frog",
        "snake",
        "hawk"
      ],
      "feedingEdges": [
        [
          "grass",
          "hopper"
        ],
        [
          "hopper",
          "frog"
        ],
        [
          "frog",
          "snake"
        ],
        [
          "snake",
          "hawk"
        ]
      ],
      "apexExample": []
    },
    {
      "id": "savanna",
      "ecosystem": "grassland",
      "label": {
        "en": "Savanna",
        "zh": "稀树草原"
      },
      "order": [
        "grass",
        "zebra",
        "lion"
      ],
      "feedingEdges": [
        [
          "grass",
          "zebra"
        ],
        [
          "zebra",
          "lion"
        ]
      ],
      "apexExample": [
        "lion"
      ]
    },
    {
      "id": "woodland",
      "ecosystem": "forest",
      "label": {
        "en": "Forest",
        "zh": "森林"
      },
      "order": [
        "oak",
        "caterpillar",
        "tit",
        "sparrowhawk"
      ],
      "feedingEdges": [
        [
          "oak",
          "caterpillar"
        ],
        [
          "caterpillar",
          "tit"
        ],
        [
          "tit",
          "sparrowhawk"
        ]
      ],
      "apexExample": []
    },
    {
      "id": "pelagic",
      "ecosystem": "ocean",
      "label": {
        "en": "Ocean",
        "zh": "海洋"
      },
      "order": [
        "phyto",
        "zoo",
        "anchovy",
        "tuna"
      ],
      "feedingEdges": [
        [
          "phyto",
          "zoo"
        ],
        [
          "zoo",
          "anchovy"
        ],
        [
          "anchovy",
          "tuna"
        ]
      ],
      "apexExample": []
    },
    {
      "id": "estuary",
      "ecosystem": "mangrove",
      "label": {
        "en": "Mangrove",
        "zh": "红树林"
      },
      "order": [
        "phyto",
        "zoo",
        "small_fish",
        "egret"
      ],
      "feedingEdges": [
        [
          "phyto",
          "zoo"
        ],
        [
          "zoo",
          "small_fish"
        ],
        [
          "small_fish",
          "egret"
        ]
      ],
      "apexExample": []
    }
  ]
};
const FORMS = {
  "A": [
    {
      "id": "A1-1",
      "level": 1,
      "type": "role",
      "points": 5,
      "prompt": {
        "en": "What role does the grass play here?",
        "zh": "草在本链中扮演什么角色？"
      },
      "answer": 0,
      "explanation": {
        "en": "It makes sugars using sunlight.",
        "zh": "它利用阳光制造糖。"
      },
      "chain": "meadow",
      "organism": "grass",
      "options": [
        0,
        1,
        2,
        3
      ]
    },
    {
      "id": "A1-2",
      "level": 1,
      "type": "role",
      "points": 5,
      "prompt": {
        "en": "What role does the grasshopper play here?",
        "zh": "蚱蜢在本链中扮演什么角色？"
      },
      "answer": 1,
      "explanation": {
        "en": "It eats grass in this chain. Count from the producer.",
        "zh": "它在这条链上取食草。从生产者开始数。"
      },
      "chain": "meadow",
      "organism": "hopper",
      "options": [
        0,
        1,
        2,
        3
      ]
    },
    {
      "id": "A1-3",
      "level": 1,
      "type": "role",
      "points": 5,
      "prompt": {
        "en": "What role does the frog play here?",
        "zh": "蛙在本链中扮演什么角色？"
      },
      "answer": 2,
      "explanation": {
        "en": "It eats a grasshopper in this chain. Count from the producer.",
        "zh": "它在这条链上取食蚱蜢。从生产者开始数。"
      },
      "chain": "meadow",
      "organism": "frog",
      "options": [
        0,
        1,
        2,
        3
      ]
    },
    {
      "id": "A1-4",
      "level": 1,
      "type": "role",
      "points": 5,
      "prompt": {
        "en": "What role does the snake play here?",
        "zh": "蛇在本链中扮演什么角色？"
      },
      "answer": 3,
      "explanation": {
        "en": "It eats a frog in this chain. Count from the producer.",
        "zh": "它在这条链上取食蛙。从生产者开始数。"
      },
      "chain": "meadow",
      "organism": "snake",
      "options": [
        0,
        1,
        2,
        3
      ]
    },
    {
      "id": "A2-1",
      "level": 2,
      "type": "order",
      "points": 25,
      "prompt": {
        "en": "Start with the producer. Arrange all four cards.",
        "zh": "从生产者开始，排列这四张卡片。"
      },
      "answer": [
        "grass",
        "hopper",
        "frog",
        "snake"
      ],
      "explanation": {
        "en": "Read each link as “energy goes to”. The last animal receives energy through the food it eats.",
        "zh": "把每支箭头读成“能量传给……”。末端的动物通过取食获得能量。"
      },
      "chain": "meadow",
      "bank": [
        "frog",
        "grass",
        "hopper",
        "snake"
      ]
    },
    {
      "id": "A3-1",
      "level": 3,
      "type": "direction",
      "points": 5,
      "prompt": {
        "en": "Which way does energy move? Choose the correct arrow.",
        "zh": "能量向哪里传递？选出正确的箭头。"
      },
      "answer": [
        "hopper",
        "frog"
      ],
      "explanation": {
        "en": "The frog gets energy by eating a grasshopper.",
        "zh": "蛙通过取食蚱蜢获得能量。"
      },
      "chain": "meadow",
      "leftRight": [
        "frog",
        "hopper"
      ]
    },
    {
      "id": "A3-2",
      "level": 3,
      "type": "direction",
      "points": 5,
      "prompt": {
        "en": "Which way does energy move? Choose the correct arrow.",
        "zh": "能量向哪里传递？选出正确的箭头。"
      },
      "answer": [
        "frog",
        "snake"
      ],
      "explanation": {
        "en": "The snake gets energy by eating a frog.",
        "zh": "蛇通过取食蛙获得能量。"
      },
      "chain": "meadow",
      "leftRight": [
        "frog",
        "snake"
      ]
    },
    {
      "id": "A3-3",
      "level": 3,
      "type": "direction",
      "points": 5,
      "prompt": {
        "en": "Which way does energy move? Choose the correct arrow.",
        "zh": "能量向哪里传递？选出正确的箭头。"
      },
      "answer": [
        "zebra",
        "lion"
      ],
      "explanation": {
        "en": "The lion gets energy by eating a zebra.",
        "zh": "狮子通过取食斑马获得能量。"
      },
      "chain": "savanna",
      "leftRight": [
        "lion",
        "zebra"
      ]
    },
    {
      "id": "A3-4",
      "level": 3,
      "type": "direction",
      "points": 5,
      "prompt": {
        "en": "Which way does energy move? Choose the correct arrow.",
        "zh": "能量向哪里传递？选出正确的箭头。"
      },
      "answer": [
        "phyto",
        "zoo"
      ],
      "explanation": {
        "en": "The zooplankton gets energy by eating phytoplankton.",
        "zh": "浮游动物通过取食浮游植物获得能量。"
      },
      "chain": "estuary",
      "leftRight": [
        "phyto",
        "zoo"
      ]
    },
    {
      "id": "A3-5",
      "level": 3,
      "type": "direction",
      "points": 5,
      "prompt": {
        "en": "Which way does energy move? Choose the correct arrow.",
        "zh": "能量向哪里传递？选出正确的箭头。"
      },
      "answer": [
        "small_fish",
        "egret"
      ],
      "explanation": {
        "en": "The little egret gets energy by eating small fish.",
        "zh": "小白鹭通过取食小型鱼类获得能量。"
      },
      "chain": "estuary",
      "leftRight": [
        "egret",
        "small_fish"
      ]
    },
    {
      "id": "A4-1",
      "level": 4,
      "type": "single",
      "points": 10,
      "prompt": {
        "en": "Where did the energy for a lion’s run originally come from in this chain?",
        "zh": "在这条链中，狮子奔跑所需的能量最初来自哪里？"
      },
      "answer": [
        "b"
      ],
      "explanation": {
        "en": "Grass captures light energy. A zebra eats grass, then the lion eats the zebra.",
        "zh": "草获取光能。斑马吃草，狮子再吃斑马。"
      },
      "options": [
        {
          "id": "a",
          "en": "The soil",
          "zh": "土壤"
        },
        {
          "id": "b",
          "en": "Sunlight",
          "zh": "阳光"
        },
        {
          "id": "c",
          "en": "Water",
          "zh": "水"
        },
        {
          "id": "d",
          "en": "Heat from grass",
          "zh": "草散发的热量"
        }
      ]
    },
    {
      "id": "A4-2",
      "level": 4,
      "type": "multi",
      "points": 10,
      "prompt": {
        "en": "Why does only some energy reach a frog? Select two.",
        "zh": "为什么只有部分能量能传给蛙？选择两项。"
      },
      "answer": [
        "a",
        "c"
      ],
      "explanation": {
        "en": "Heat spreads to the surroundings. Droppings carry chemical energy away from this feeding path.",
        "zh": "热量散入环境，粪便中的化学能也没有沿这条取食路径传给蛙。"
      },
      "options": [
        {
          "id": "a",
          "en": "The grasshopper releases heat.",
          "zh": "蚱蜢散热。"
        },
        {
          "id": "b",
          "en": "Energy vanishes.",
          "zh": "能量凭空消失。"
        },
        {
          "id": "c",
          "en": "Droppings still contain energy.",
          "zh": "粪便仍含有能量。"
        },
        {
          "id": "d",
          "en": "The frog receives all energy from sunlight directly.",
          "zh": "蛙直接从阳光获取全部能量。"
        }
      ]
    },
    {
      "id": "A4-3",
      "level": 4,
      "type": "single",
      "points": 10,
      "prompt": {
        "en": "What does the wide base of an energy pyramid show?",
        "zh": "能量金字塔的宽阔底部表示什么？"
      },
      "answer": [
        "d"
      ],
      "explanation": {
        "en": "This pyramid compares energy across levels, not individual size or species counts.",
        "zh": "图中比较的是各层的能量。不能据此判断个体大小或物种数量。"
      },
      "options": [
        {
          "id": "a",
          "en": "Larger bodies",
          "zh": "身体更大"
        },
        {
          "id": "b",
          "en": "More species",
          "zh": "物种更多"
        },
        {
          "id": "c",
          "en": "More predators",
          "zh": "捕食者更多"
        },
        {
          "id": "d",
          "en": "More energy available at the producer level",
          "zh": "生产者层级可利用的总能量更多"
        }
      ]
    }
  ],
  "B": [
    {
      "id": "B1-1",
      "level": 1,
      "type": "role",
      "points": 5,
      "prompt": {
        "en": "What role does the phytoplankton play here?",
        "zh": "浮游植物在本链中扮演什么角色？"
      },
      "answer": 0,
      "explanation": {
        "en": "It makes sugars using sunlight.",
        "zh": "它利用阳光制造糖。"
      },
      "chain": "estuary",
      "organism": "phyto",
      "options": [
        0,
        1,
        2,
        3
      ]
    },
    {
      "id": "B1-2",
      "level": 1,
      "type": "role",
      "points": 5,
      "prompt": {
        "en": "What role does the zooplankton play here?",
        "zh": "浮游动物在本链中扮演什么角色？"
      },
      "answer": 1,
      "explanation": {
        "en": "It eats phytoplankton in this chain. Count from the producer.",
        "zh": "它在这条链上取食浮游植物。从生产者开始数。"
      },
      "chain": "estuary",
      "organism": "zoo",
      "options": [
        0,
        1,
        2,
        3
      ]
    },
    {
      "id": "B1-3",
      "level": 1,
      "type": "role",
      "points": 5,
      "prompt": {
        "en": "What role does the small fish play here?",
        "zh": "小型鱼类在本链中扮演什么角色？"
      },
      "answer": 2,
      "explanation": {
        "en": "It eats zooplankton in this chain. Count from the producer.",
        "zh": "它在这条链上取食浮游动物。从生产者开始数。"
      },
      "chain": "estuary",
      "organism": "small_fish",
      "options": [
        0,
        1,
        2,
        3
      ]
    },
    {
      "id": "B1-4",
      "level": 1,
      "type": "role",
      "points": 5,
      "prompt": {
        "en": "What role does the little egret play here?",
        "zh": "小白鹭在本链中扮演什么角色？"
      },
      "answer": 3,
      "explanation": {
        "en": "It eats small fish in this chain. Count from the producer.",
        "zh": "它在这条链上取食小型鱼类。从生产者开始数。"
      },
      "chain": "estuary",
      "organism": "egret",
      "options": [
        0,
        1,
        2,
        3
      ]
    },
    {
      "id": "B2-1",
      "level": 2,
      "type": "order",
      "points": 25,
      "prompt": {
        "en": "Start with the producer. Arrange all four cards.",
        "zh": "从生产者开始，排列这四张卡片。"
      },
      "answer": [
        "oak",
        "caterpillar",
        "tit",
        "sparrowhawk"
      ],
      "explanation": {
        "en": "Read each link as “energy goes to”. The last animal receives energy through the food it eats.",
        "zh": "把每支箭头读成“能量传给……”。末端的动物通过取食获得能量。"
      },
      "chain": "woodland",
      "bank": [
        "caterpillar",
        "oak",
        "sparrowhawk",
        "tit"
      ]
    },
    {
      "id": "B3-1",
      "level": 3,
      "type": "direction",
      "points": 5,
      "prompt": {
        "en": "Which way does energy move? Choose the correct arrow.",
        "zh": "能量向哪里传递？选出正确的箭头。"
      },
      "answer": [
        "oak",
        "caterpillar"
      ],
      "explanation": {
        "en": "The caterpillar gets energy by eating oak leaves.",
        "zh": "毛虫通过取食橡树获得能量。"
      },
      "chain": "woodland",
      "leftRight": [
        "oak",
        "caterpillar"
      ]
    },
    {
      "id": "B3-2",
      "level": 3,
      "type": "direction",
      "points": 5,
      "prompt": {
        "en": "Which way does energy move? Choose the correct arrow.",
        "zh": "能量向哪里传递？选出正确的箭头。"
      },
      "answer": [
        "tit",
        "sparrowhawk"
      ],
      "explanation": {
        "en": "The sparrowhawk gets energy by eating a blue tit.",
        "zh": "雀鹰通过取食蓝山雀获得能量。"
      },
      "chain": "woodland",
      "leftRight": [
        "sparrowhawk",
        "tit"
      ]
    },
    {
      "id": "B3-3",
      "level": 3,
      "type": "direction",
      "points": 5,
      "prompt": {
        "en": "Which way does energy move? Choose the correct arrow.",
        "zh": "能量向哪里传递？选出正确的箭头。"
      },
      "answer": [
        "zoo",
        "anchovy"
      ],
      "explanation": {
        "en": "The anchovy gets energy by eating zooplankton.",
        "zh": "鳀鱼通过取食浮游动物获得能量。"
      },
      "chain": "pelagic",
      "leftRight": [
        "zoo",
        "anchovy"
      ]
    },
    {
      "id": "B3-4",
      "level": 3,
      "type": "direction",
      "points": 5,
      "prompt": {
        "en": "Which way does energy move? Choose the correct arrow.",
        "zh": "能量向哪里传递？选出正确的箭头。"
      },
      "answer": [
        "snake",
        "hawk"
      ],
      "explanation": {
        "en": "The hawk gets energy by eating a snake.",
        "zh": "鹰通过取食蛇获得能量。"
      },
      "chain": "meadow",
      "leftRight": [
        "hawk",
        "snake"
      ]
    },
    {
      "id": "B3-5",
      "level": 3,
      "type": "direction",
      "points": 5,
      "prompt": {
        "en": "Which way does energy move? Choose the correct arrow.",
        "zh": "能量向哪里传递？选出正确的箭头。"
      },
      "answer": [
        "grass",
        "zebra"
      ],
      "explanation": {
        "en": "The zebra gets energy by eating grass.",
        "zh": "斑马通过取食草获得能量。"
      },
      "chain": "savanna",
      "leftRight": [
        "grass",
        "zebra"
      ]
    },
    {
      "id": "B4-1",
      "level": 4,
      "type": "single",
      "points": 10,
      "prompt": {
        "en": "Which transfer brings energy into the oak tree from outside the food chain?",
        "zh": "什么过程把外部能量带给橡树？"
      },
      "answer": [
        "a"
      ],
      "explanation": {
        "en": "The oak stores energy in sugars it makes using light.",
        "zh": "橡树利用光能制造糖，将能量储存在糖中。"
      },
      "options": [
        {
          "id": "a",
          "en": "Leaves capture sunlight.",
          "zh": "叶片获取光能。"
        },
        {
          "id": "b",
          "en": "A tit eats a caterpillar.",
          "zh": "山雀吃毛虫。"
        },
        {
          "id": "c",
          "en": "A leaf falls.",
          "zh": "树叶落下。"
        },
        {
          "id": "d",
          "en": "Roots absorb heat as food.",
          "zh": "根把热当食物吸收。"
        }
      ]
    },
    {
      "id": "B4-2",
      "level": 4,
      "type": "multi",
      "points": 10,
      "prompt": {
        "en": "Which two statements fit our model?",
        "zh": "哪两句话符合我们的模型？"
      },
      "answer": [
        "b",
        "d"
      ],
      "explanation": {
        "en": "Energy can be stored in tissue or released as heat. Transfer efficiency varies.",
        "zh": "能量可以储存在组织中，也可以热的形式散出。传递效率会变化。"
      },
      "options": [
        {
          "id": "a",
          "en": "All energy returns to the Sun.",
          "zh": "所有能量都回到太阳。"
        },
        {
          "id": "b",
          "en": "Growth stores energy in new tissue.",
          "zh": "新组织中储存能量。"
        },
        {
          "id": "c",
          "en": "Every link always transfers exactly 10%.",
          "zh": "每一环永远恰好传递 10%。"
        },
        {
          "id": "d",
          "en": "Life processes release heat.",
          "zh": "生命活动会散热。"
        }
      ]
    },
    {
      "id": "B4-3",
      "level": 4,
      "type": "single",
      "points": 10,
      "prompt": {
        "en": "Why is less energy available to the egret than at the producer level?",
        "zh": "为什么小白鹭所在层级可利用的总能量比生产者层级少？"
      },
      "answer": [
        "c"
      ],
      "explanation": {
        "en": "At each link some energy follows other paths, including heat and uneaten material.",
        "zh": "每个环节都有部分能量流向其他途径，例如热量和未被摄食的有机物。"
      },
      "options": [
        {
          "id": "a",
          "en": "Birds do not need energy.",
          "zh": "鸟不需要能量。"
        },
        {
          "id": "b",
          "en": "Small fish make sunlight.",
          "zh": "小鱼制造阳光。"
        },
        {
          "id": "c",
          "en": "Only part of the energy moves along each feeding link.",
          "zh": "每个摄食环节只传递部分能量。"
        },
        {
          "id": "d",
          "en": "Energy and nutrients cycle in the same way.",
          "zh": "能量和养分以相同方式循环。"
        }
      ]
    }
  ]
};
const PHOTOS = {
  "grass0": {
    "src": "assets/web/grass0.jpg",
    "original": "assets/originals/grass0.jpg",
    "author": "Ghilarovus",
    "license": "CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:%D0%9A%D1%80%D0%B0%D1%81%D0%BD%D0%BE%D0%BA%D0%BE%D0%B2%D1%8B%D0%BB%D1%8C%D0%BD%D0%B0%D1%8F_%D1%81%D1%82%D0%B5%D0%BF%D1%8C_%D0%B2_%D0%B1%D0%B0%D1%81%D1%81%D0%B5%D0%B9%D0%BD%D0%B5_%D0%9A%D1%83%D0%BA%D1%83%D0%B9%D0%BA%D0%B8_%D0%B2_%D0%9A%D1%83%D1%80%D1%8C%D0%B8%D0%BD%D1%81%D0%BA%D0%BE%D0%BC_%D1%80%D0%B0%D0%B9%D0%BE%D0%BD%D0%B5.JPG",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "notes": "草地生产者"
  },
  "hopper0": {
    "src": "assets/web/hopper0.jpg",
    "original": "assets/originals/hopper0.jpg",
    "author": "http://www.birdphotos.com",
    "license": "CC BY 3.0",
    "source": "https://commons.wikimedia.org/wiki/File:American_Bird_Grasshopper.jpg",
    "licenseUrl": "https://creativecommons.org/licenses/by/3.0/",
    "notes": "草食性蚱蜢，保留足部"
  },
  "leopard0": {
    "src": "assets/web/leopard0.jpg",
    "original": "assets/originals/leopard0.jpg",
    "author": "Brian Gratwicke",
    "license": "CC BY 2.0",
    "source": "https://commons.wikimedia.org/wiki/File:Lithobates_pipiens.jpg",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
    "notes": "代表蛙，保留全身"
  },
  "garter0": {
    "src": "assets/web/garter0.jpg",
    "original": "assets/originals/garter0.jpg",
    "author": "Wilson44691",
    "license": "Public domain",
    "source": "https://commons.wikimedia.org/wiki/File:Thamnophis_sirtalis_sirtalis_Wooster.jpg",
    "licenseUrl": null,
    "notes": "可食蛙的蛇类示例"
  },
  "hawk0": {
    "src": "assets/web/hawk0.jpg",
    "original": "assets/originals/hawk0.jpg",
    "author": "Becky Matsubara from El Sobrante, California",
    "license": "CC BY 2.0",
    "source": "https://commons.wikimedia.org/wiki/File:Red-tailed_Hawk_%2845812546121%29.jpg",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
    "notes": "鹰类全身或半身像"
  },
  "zebra0": {
    "src": "assets/web/zebra0.jpg",
    "original": "assets/originals/zebra0.jpg",
    "author": "Yathin S Krishnappa",
    "license": "CC BY-SA 3.0",
    "source": "https://commons.wikimedia.org/wiki/File:Equus_quagga_burchellii_-_Etosha%2C_2014.jpg",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "notes": "斑马食草类群"
  },
  "lion0": {
    "src": "assets/web/lion0.jpg",
    "original": "assets/originals/lion0.jpg",
    "author": "Giles Laurent",
    "license": "CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:020_The_lion_king_Snyggve_in_the_Serengeti_National_Park_Photo_by_Giles_Laurent.jpg",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "notes": "狮子，可用作首页"
  },
  "oak0": {
    "src": "assets/web/oak0.jpg",
    "original": "assets/originals/oak0.jpg",
    "author": "MPF (English Wikipedia)",
    "license": "CC BY-SA 3.0",
    "source": "https://commons.wikimedia.org/wiki/File:Quercus_robur.jpg",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "notes": "橡树枝叶与果实，叶是植物的一部分"
  },
  "cat3": {
    "src": "assets/web/cat3.jpg",
    "original": "assets/originals/cat3.jpg",
    "author": "Ermell",
    "license": "CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Operophtera_brumata_%28caterpillar%29_focus_stacking-20230508-RM-131624.jpg",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "notes": "食橡叶的冬尺蛾幼虫"
  },
  "blue1": {
    "src": "assets/web/blue1.jpg",
    "original": "assets/originals/blue1.jpg",
    "author": "Francis Franklin",
    "license": "CC BY-SA 3.0",
    "source": "https://commons.wikimedia.org/wiki/File:Eurasian_blue_tit_Lancashire.jpg",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "notes": "蓝山雀"
  },
  "sparrow0": {
    "src": "assets/web/sparrow0.jpg",
    "original": "assets/originals/sparrow0.jpg",
    "author": "Dion Art",
    "license": "CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:%D0%AF%D1%81%D1%82%D1%80%D0%B5%D0%B1-%D0%BF%D0%B5%D1%80%D0%B5%D0%BF%D0%B5%D0%BB%D1%8F%D1%82%D0%BD%D0%B8%D0%BA_%28Accipiter_nisus%2C_m%29%2C_%D0%98%D0%B7%D0%BC%D0%B0%D0%B9%D0%BB%D0%BE%D0%B2%D1%81%D0%BA%D0%B8%D0%B9_%D0%BF%D0%B0%D1%80%D0%BA.jpg",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "notes": "雀鹰，竖图宜 contain"
  },
  "phy0": {
    "src": "assets/web/phy0.jpg",
    "original": "assets/originals/phy0.jpg",
    "author": "Prof. Gordon T. Taylor, Stony Brook University",
    "license": "Public domain",
    "source": "https://commons.wikimedia.org/wiki/File:Diatoms_through_the_microscope.jpg",
    "licenseUrl": null,
    "notes": "硅藻显微照片"
  },
  "copep3": {
    "src": "assets/web/copep3.jpg",
    "original": "assets/originals/copep3.jpg",
    "author": "Janek Lass",
    "license": "CC BY 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Aerjalgne.jpg",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
    "notes": "桡足类形态示例，不声称图示个体食性"
  },
  "fish0": {
    "src": "assets/web/fish0.jpg",
    "original": "assets/originals/fish0.jpg",
    "author": "NOAA / National Undersea Research Program，个人作者未列明",
    "license": "Public domain",
    "source": "https://commons.wikimedia.org/wiki/File:Anchovy_closeup.jpg",
    "licenseUrl": null,
    "notes": "海洋示例为鳀鱼；河口只示意小型鱼群，不能标为深圳记录"
  },
  "pac0": {
    "src": "assets/web/pac0.jpg",
    "original": "assets/originals/pac0.jpg",
    "author": "aes256",
    "license": "CC BY 2.1 jp",
    "source": "https://commons.wikimedia.org/wiki/File:Pacific_bluefin_tuna.jpg",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.1/jp/",
    "notes": "太平洋蓝鳍金枪鱼，水族馆图"
  },
  "little_egret": {
    "src": "assets/web/little_egret.jpg",
    "title": "Day 36 Little Egret (Ardea garzetta) holding a fish",
    "author": "Bernard DUPONT",
    "license": "CC BY-SA 2.0",
    "source": "https://commons.wikimedia.org/wiki/File:Day_36_Little_Egret_(Ardea_garzetta)_holding_a_fish_..._(53287126505).jpg",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/",
    "notes": "小白鹭捕捉小鱼，网页图已缩放"
  },
  "fungi1": {
    "src": "assets/web/fungi1.jpg",
    "original": "assets/originals/fungi1.jpg",
    "author": "Olga Ernst",
    "license": "CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Fomes_fomentarius_%28Zunderschwamm%29.jpg",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "notes": "分解者示例"
  }
};
