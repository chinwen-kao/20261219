// 國小生校園情境題庫（可自由在陣列中新增更多題目）
const questions = [
  {
    tag: "情境 1：借文具",
    scenario: "下課時，同學沒有先問過你，就直接拿走你桌上的彩虹筆來畫畫……",
    facts: [
      { text: "彩虹筆沒經過同意被拿走", isGood: true },
      { text: "你每次都愛亂搶別人東西", isGood: false }
    ],
    feelings: [
      { text: "有點嚇一跳，而且不被尊重", isGood: true },
      { text: "超生氣想打人", isGood: false }
    ],
    requests: [
      { text: "下次借用前可以先問過我", isGood: true },
      { text: "你以後永遠不准靠近我", isGood: false }
    ]
  },
  {
    tag: "情境 2：排隊與遊戲",
    scenario: "體育課排隊準備玩躲避球時，後面的同學一直用力推你的肩膀……",
    facts: [
      { text: "排隊時肩膀一直被推擠", isGood: true },
      { text: "你故意要害我跌倒", isGood: false }
    ],
    feelings: [
      { text: "有點緊張，怕會跌倒受傷", isGood: true },
      { text: "覺得你很討厭", isGood: false }
    ],
    requests: [
      { text: "排隊時大家可以保持一點距離", isGood: true },
      { text: "你滾去最後面排隊", isGood: false }
    ]
  },
  {
    tag: "情境 3：分組做海報",
    scenario: "美勞課分組做海報時，組員都沒聽你的想法，就自己決定要把海報塗成黑色……",
    facts: [
      { text: "大家還沒討論就開始塗顏色", isGood: true },
      { text: "你們都不管別人死活", isGood: false }
    ],
    feelings: [
      { text: "有點失落，因為我也想一起幫忙", isGood: true },
      { text: "氣到不想做了", isGood: false }
    ],
    requests: [
      { text: "我們可以一起討論後再決定顏色", isGood: true },
      { text: "全部擦掉重畫", isGood: false }
    ]
  },
  {
    tag: "情境 4：被取綽號",
    scenario: "同學在走廊上一直叫你不喜歡的綽號，旁邊的人都在笑……",
    facts: [
      { text: "大家在走廊上叫我不喜歡的綽號", isGood: true },
      { text: "你們全都在欺負我", isGood: false }
    ],
    feelings: [
      { text: "覺得很尷尬也很難過", isGood: true },
      { text: "想罵髒話", isGood: false }
    ],
    requests: [
      { text: "大家可以叫我的名字就好", isGood: true },
      { text: "你們全部給我閉嘴", isGood: false }
    ]
  },
  {
    tag: "情境 5：秘密被說出去",
    scenario: "你偷偷告訴好朋友的小秘密，隔天卻發現全班都知道了……",
    facts: [
      { text: "原本只有我們知道的事被傳開了", isGood: true },
      { text: "你是一個大嘴巴", isGood: false }
    ],
    feelings: [
      { text: "覺得很傷心，也很失望", isGood: true },
      { text: "再也不相信任何人了", isGood: false }
    ],
    requests: [
      { text: "下次我說的秘密可以幫我保密", isGood: true },
      { text: "我們從今天起絕交", isGood: false }
    ]
  }
];

const placeholders = [
  "（選一個發生的事）",
  "（選一個心裡感覺）",
  "（選一個具體希望）"
];

let currentIndex = 0;
let selections = [
  { text: "", isGood: false },
  { text: "", isGood: false },
  { text: "", isGood: false }
];

const slots = [
  document.getElementById("slot-0"),
  document.getElementById("slot-1"),
  document.getElementById("slot-2")
];
const feedbackBox = document.getElementById("feedback-box");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const progressText = document.getElementById("progress-text");

// 載入指定題號的題目與詞卡
function loadQuestion(index) {
  const q = questions[index];
  document.getElementById("scenario-tag").textContent = q.tag;
  document.getElementById("scenario-text").textContent = q.scenario;
  progressText.textContent = `第 ${index + 1} / ${questions.length} 題`;

  prevBtn.disabled = index === 0;
  nextBtn.disabled = index === questions.length - 1;

  // 重設三個格子與回饋區
  selections = [
    { text: "", isGood: false },
    { text: "", isGood: false },
    { text: "", isGood: false }
  ];
  feedbackBox.classList.add("hidden");
  renderSlots();

  // 渲染三組詞卡（隨機打亂順序，避免答案永遠在第一個）
  renderChips("chips-0", 0, q.facts);
  renderChips("chips-1", 1, q.feelings);
  renderChips("chips-2", 2, q.requests);
}

function renderChips(containerId, slotIndex, items) {
  const container = document.getElementById(containerId);
  container.innerHTML = "";

  // 複製並打亂選項順序
  const shuffled = [...items].sort(() => Math.random() - 0.5);

  shuffled.forEach(item => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "chip";
    btn.textContent = item.text;
    btn.addEventListener("click", () => {
      selections[slotIndex] = { text: item.text, isGood: item.isGood };
      feedbackBox.classList.add("hidden");
      renderSlots();
    });
    container.appendChild(btn);
  });
}

function renderSlots() {
  let nextEmptyIndex = selections.findIndex(item => item.text === "");

  slots.forEach((slot, idx) => {
    slot.classList.remove("active", "filled");
    if (selections[idx].text) {
      slot.textContent = selections[idx].text;
      slot.classList.add("filled");
    } else {
      slot.textContent = placeholders[idx];
      if (idx === nextEmptyIndex) {
        slot.classList.add("active");
      }
    }
  });
}

// 點擊已填入的空格可單獨清除
slots.forEach((slot, idx) => {
  slot.addEventListener("click", () => {
    selections[idx] = { text: "", isGood: false };
    feedbackBox.classList.add("hidden");
    renderSlots();
  });
});

// 上一題 / 下一題按鈕
prevBtn.addEventListener("click", () => {
  if (currentIndex > 0) {
    currentIndex--;
    loadQuestion(currentIndex);
  }
});

nextBtn.addEventListener("click", () => {
  if (currentIndex < questions.length - 1) {
    currentIndex++;
    loadQuestion(currentIndex);
  }
});

// 全部重填
document.getElementById("reset-btn").addEventListener("click", () => {
  selections = [
    { text: "", isGood: false },
    { text: "", isGood: false },
    { text: "", isGood: false }
  ];
  feedbackBox.classList.add("hidden");
  renderSlots();
});

// 完成並檢查句子
document.getElementById("submit-btn").addEventListener("click", () => {
  const isComplete = selections.every(item => item.text !== "");
  if (!isComplete) {
    alert("還有格子沒填完喔！請把三個格子都選好再按完成。");
    return;
  }

  const fullSentence = `「當我看到${selections[0].text}時，我覺得${selections[1].text}，我希望${selections[2].text}。」`;
  const allGood = selections.every(item => item.isGood);

  feedbackBox.classList.remove("hidden", "good", "warn");

  if (allGood) {
    feedbackBox.classList.add("good");
    feedbackBox.innerHTML = `
      <strong>🌟 太厲害了！你說出了一句超棒的「我訊息」：</strong><br>
      ${fullSentence}<br><br>
      這樣說話沒有罵人，又把自己的感覺說得很清楚，同學一定會更願意聽你說喔！<br>
      👉 試著大聲唸出來一次，然後按右上角的<strong>「下一題 ▶」</strong>挑戰看看吧！
    `;
  } else {
    feedbackBox.classList.add("warn");
    feedbackBox.innerHTML = `
      <strong>你拼出來的句子是：</strong><br>
      ${fullSentence}<br><br>
      💡 <strong>溝通小偵探提醒：</strong>這句話裡面有一點點「生氣指責」或「命令」的感覺，同學聽了可能會嚇到或想吵架喔！<br>
      試著點一點上面的<strong>紫色格子</strong>把它清掉，換成更溫柔、說出心裡感受的詞卡看看！
    `;
  }
});

// 網頁開啟時載入第 1 題
loadQuestion(currentIndex);