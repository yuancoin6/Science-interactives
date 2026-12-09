// 问题与答案数据
const questionsList = [
  {
    question: {
      zh: "这只鸟的喙粗且厚，像一把有力的钳子，请问下列食物中它最擅长获取哪种？",
      en: "This bird has a thick, strong beak like a pair of pliers. Which food can it get most easily?",
    },
    answers: [
      { zh: "厚壳坚果", en: "Hard-shelled nuts" },
      { zh: "小种子", en: "Small seeds" },
      { zh: "树叶、嫩芽", en: "Leaves and buds" },
      { zh: "小虫子", en: "Small insects" },
    ],
    correct: 0,
    img: "./img/w1.png",
    aimgs: ["./img/a1.png", "./img/a2.png", "./img/a9.png", "./img/a4.png"],
  },
  {
    question: {
      zh: "这只鸟的鸟喙短且小巧，像一个灵巧的尖嘴钳，请问下列食物中它最擅长获取哪种？",
      en: "This bird has a short, small beak like a pair of needle-nose pliers. Which food can it get most easily?",
    },
    answers: [
      { zh: "小且软壳种子", en: "Small, soft-shelled seeds" },
      { zh: "带壳核桃", en: "Walnuts in shells" },
      { zh: "小虫子", en: "Small insects" },
      { zh: "带壳开心果", en: "Pistachios in shells" },
    ],
    correct: 0,
    img: "./img/w2.png",
    aimgs: ["./img/a5.png", "./img/a6.png", "./img/a4.png", "./img/a7.png"],
  },
  {
    question: {
      zh: "这只鸟的喙长弯且尖，像一把弯头镊子，请问下列食物中它最擅长获取哪种？",
      en: "This bird has a long, curved, pointed beak like a pair of curved tweezers. Which food can it get most easily?",
    },
    answers: [
      { zh: "树叶", en: "Leaves" },
      { zh: "仙人掌花和果实", en: "Cactus flowers and fruit" },
      { zh: "带壳核桃", en: "Walnuts in shells" },
      { zh: "带壳开心果", en: "Pistachios in shells" },
    ],
    correct: 1,
    img: "./img/w3.png",
    aimgs: ["./img/a3.png", "./img/a8.png", "./img/a6.png", "./img/a7.png"],
  },
  {
    question: {
      zh: "这只鸟的喙长直且尖，像一把细长的镊子，请问下列食物中它最擅长获取哪种？",
      en: "This bird has a long, straight, pointed beak like a pair of thin tweezers. Which food can it get most easily?",
    },
    answers: [
      { zh: "小种子", en: "Small seeds" },
      { zh: "树叶", en: "Leaves" },
      { zh: "小虫子", en: "Small insects" },
      { zh: "带壳开心果", en: "Pistachios in shells" },
    ],
    correct: 2,
    img: "./img/w4.png",
    aimgs: ["./img/a2.png", "./img/a3.png", "./img/a4.png", "./img/a7.png"],
  },
];
function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}
/**
 * 获取问题
 * @param {如：[1,3,5,7,9]} list
 * @returns
 */
function getQuestions(list) {
  const arr = [];
  list.forEach((item) => {
    arr.push(questionsList[item - 1]);
  });
  return shuffleArray(arr);
}
