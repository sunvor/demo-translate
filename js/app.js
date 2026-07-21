// 内置语言列表和模拟翻译数据 — 不需要后端服务器
const LANGUAGES = [
  { code: "zh", name: "Chinese" },
  { code: "es", name: "Spanish" },
  { code: "fr", name: "French" },
  { code: "ja", name: "Japanese" },
  { code: "ko", name: "Korean" },
  { code: "de", name: "German" },
  { code: "pt", name: "Portuguese" },
  { code: "ru", name: "Russian" },
];

// 基础翻译映射（仅做演示用）
const MOCK_TRANSLATIONS = {
  zh: {
    hello: "你好", world: "世界", "hello world": "你好世界",
    good: "好", morning: "早上", night: "晚上", thank: "谢谢",
    you: "你", i: "我", love: "爱", code: "代码", "thank you": "谢谢你",
    ai: "人工智能", friend: "朋友", family: "家庭", food: "食物",
    water: "水", sun: "太阳", moon: "月亮", star: "星星",
    happy: "快乐", sad: "悲伤", big: "大", small: "小",
    "how are you": "你好吗", "good morning": "早上好", "good night": "晚安",
  },
  es: {
    hello: "Hola", world: "Mundo", "hello world": "Hola Mundo",
    thank: "Gracias", "thank you": "Gracias", love: "Amor",
    friend: "Amigo", sun: "Sol", water: "Agua",
    "good morning": "Buenos días", "good night": "Buenas noches",
  },
  fr: {
    hello: "Bonjour", world: "Monde", "hello world": "Bonjour le monde",
    thank: "Merci", love: "Amour", friend: "Ami",
    "good morning": "Bonjour", "good night": "Bonne nuit",
  },
  ja: {
    hello: "こんにちは", world: "世界", "hello world": "こんにちは世界",
    thank: "ありがとう", love: "愛", friend: "友達",
    "good morning": "おはよう", "good night": "おやすみ",
  },
  ko: {
    hello: "안녕하세요", world: "세계", "hello world": "안녕하세요 세계",
    thank: "감사합니다", love: "사랑", friend: "친구",
    "good morning": "좋은 아침", "good night": "좋은 밤",
  },
  de: {
    hello: "Hallo", world: "Welt", "hello world": "Hallo Welt",
    thank: "Danke", love: "Liebe", friend: "Freund",
    "good morning": "Guten Morgen", "good night": "Gute Nacht",
  },
  pt: {
    hello: "Olá", world: "Mundo", "hello world": "Olá Mundo",
    thank: "Obrigado", love: "Amor", friend: "Amigo",
    "good morning": "Bom dia", "good night": "Boa noite",
  },
  ru: {
    hello: "Привет", world: "Мир", "hello world": "Привет мир",
    thank: "Спасибо", love: "Любовь", friend: "Друг",
    "good morning": "Доброе утро", "good night": "Спокойной ночи",
  },
};

document.addEventListener("DOMContentLoaded", () => {
  const sourceText = document.getElementById("sourceText");
  const charCount = document.getElementById("charCount");
  const sourceLang = document.getElementById("sourceLang");
  const targetLang = document.getElementById("targetLang");
  const swapBtn = document.getElementById("swapBtn");
  const translateBtn = document.getElementById("translateBtn");
  const resultArea = document.getElementById("resultArea");
  const resultText = document.getElementById("resultText");
  const errorArea = document.getElementById("errorArea");

  // 填充语言选项
  LANGUAGES.forEach((lang) => {
    sourceLang.appendChild(createOption(lang.code, lang.name));
    targetLang.appendChild(createOption(lang.code, lang.name));
  });
  targetLang.value = "zh";

  function createOption(value, text) {
    const opt = document.createElement("option");
    opt.value = value; opt.textContent = text;
    return opt;
  }

  // 字数统计
  sourceText.addEventListener("input", () => {
    charCount.textContent = sourceText.value.length;
  });

  // 语言互换
  swapBtn.addEventListener("click", () => {
    if (sourceLang.value === "auto") return;
    [sourceLang.value, targetLang.value] = [targetLang.value, sourceLang.value];
  });

  // 翻译
  translateBtn.addEventListener("click", () => {
    const text = sourceText.value.trim();
    if (!text) {
      showError("Please enter some text to translate.");
      return;
    }
    if (text.length > 1000) {
      showError("Maximum text length is 1000 characters.");
      return;
    }

    resultArea.classList.add("hidden");
    errorArea.classList.add("hidden");
    translateBtn.disabled = true;
    translateBtn.textContent = "Translating...";

    // 模拟翻译延迟
    setTimeout(() => {
      const target = targetLang.value;
      const lowerText = text.toLowerCase().trim();

      // 查内置词典
      let translation = MOCK_TRANSLATIONS[target]?.[lowerText];
      
      // 如果没查到，逐个单词翻译
      if (!translation) {
        const words = lowerText.split(/\s+/);
        const translated = words.map((w) => MOCK_TRANSLATIONS[target]?.[w] || w);
        translation = translated.join(" ");
      }

      resultText.textContent = translation || text;
      resultArea.classList.remove("hidden");
      translateBtn.disabled = false;
      translateBtn.textContent = "Translate";
    }, 600);
  });

  // Enter 触发翻译
  sourceText.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      translateBtn.click();
    }
  });

  function showError(msg) {
    errorArea.textContent = msg;
    errorArea.classList.remove("hidden");
  }
});
