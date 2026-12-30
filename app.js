// Five-step journey
const ICONS = {
  listen: '<path d="M10 30v-5a14 14 0 0 1 28 0v5"/><rect x="7" y="28" width="7" height="11" rx="3.5"/><rect x="34" y="28" width="7" height="11" rx="3.5"/>',
  book: '<path d="M24 13c-4-3-9-4-15-4v25c6 0 11 1 15 4 4-3 9-4 15-4V9c-6 0-11 1-15 4z"/><path d="M24 13v25"/>',
  think: '<circle cx="24" cy="20" r="9"/><path d="M20 33h8"/><path d="M21.5 37h5"/><path d="M24 7V3"/><path d="M11 10L8 7"/><path d="M37 10l3-3"/>',
  speak: '<rect x="19" y="5" width="10" height="19" rx="5"/><path d="M13 21a11 11 0 0 0 22 0"/><path d="M24 32v7"/><path d="M17 39h14"/>',
  discuss: '<rect x="6" y="8" width="21" height="13" rx="6.5"/><path d="M13 21l-3 6 7-4"/><rect x="21" y="26" width="21" height="13" rx="6.5"/><path d="M35 39l3 6-7-4"/>'
};
const CHIP = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="#b08d3f" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v4"/><path d="M12 17v4"/><path d="M3 12h4"/><path d="M17 12h4"/><path d="M5.6 5.6l2.8 2.8"/><path d="M15.6 15.6l2.8 2.8"/><path d="M18.4 5.6l-2.8 2.8"/><path d="M8.4 15.6l-2.8 2.8"/></svg>';

const STAGES = {
  '01': { zh: '聽懂', en: 'Listen', icon: 'listen',
    line: '接觸真實英文，抓住重點，提升理解能力。',
    lineEn: 'Engage with real English, identify key ideas, and build comprehension.',
    points: [['新聞／Podcast', 'News & podcasts'], ['人物訪談', 'Interviews'], ['生活情境對話', 'Everyday conversations'], ['YouTube 短影音', 'Short videos']] },
  '02': { zh: '學習', en: 'Learn', icon: 'book',
    line: '在情境中學習實用單字、片語與句型，理解語言的實際用法。',
    lineEn: 'Learn practical vocabulary, expressions, and sentence patterns in context.',
    points: [['核心單字', 'Core vocabulary'], ['自然表達', 'Natural expressions'], ['常用句型', 'Common patterns'], ['實際運用', 'Practical use']] },
  '03': { zh: '思考', en: 'Think', icon: 'think',
    line: '理解內容、分析觀點，透過提問探索不同角度並發展自己的想法。',
    lineEn: 'Analyze ideas, explore different perspectives, and develop your own thoughts.',
    points: [['為什麼會這樣？', 'Why is it so?'], ['你認同嗎？', 'Do you agree?'], ['你會怎麼做？', 'What would you do?'], ['還可能發生什麼？', 'What might happen next?']] },
  '04': { zh: '表達', en: 'Speak', icon: 'speak',
    line: '將學過的語言轉化為自己的表達，從完整句子到自然流暢地說出想法。',
    lineEn: "Put what you've learned into practice and express yourself more naturally and fluently.",
    points: [['運用新學的單字', 'Use new vocabulary'], ['練習完整句子', 'Practice full sentences'], ['情境口說練習', 'Situational speaking practice'], ['提升流暢度', 'Build fluency']] },
  '05': { zh: '討論與論述', en: 'Discuss', icon: 'discuss',
    line: '有條理地表達觀點，運用理由與例子支持想法，並思考不同觀點。',
    lineEn: 'Express opinions clearly, support ideas with reasons and examples, and consider different perspectives.',
    points: [['清楚表達觀點', 'State opinions clearly'], ['提供理由與支持', 'Give reasons & support'], ['舉例說明', 'Give examples'], ['考量不同角度', 'Consider different angles']] }
};

const PHASES = { INPUT: ['01', '02'], PROCESS: ['03'], OUTPUT: ['04', '05'] };

function stepHTML(n) {
  const s = STAGES[n];
  const tags = s.points.map(([z, e]) => `<li>${CHIP}<span class="rc-jtag-text"><span class="rc-jtag-zh">${z}</span><span class="rc-jtag-en">${e}</span></span></li>`).join('');
  return `<div class="rc-jstep">
    <div class="rc-jico"><svg viewBox="0 0 48 48" fill="none" stroke="#b08d3f" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${ICONS[s.icon]}</svg></div>
    <div class="rc-jhead"><div class="rc-jhead-top"><span class="rc-jnum">${n}</span><span class="rc-jzh">${s.zh}</span></div><span class="rc-jen">${s.en}</span></div>
    <p class="rc-jdesc"><span class="rc-jdesc-zh">${s.line}</span><span class="bi-en">${s.lineEn}</span></p>
    <ul class="rc-jtags">${tags}</ul>
  </div>`;
}

document.querySelectorAll('.rc-jphase').forEach((phase) => {
  const name = phase.dataset.phase;
  const box = phase.querySelector('.rc-jphase-box');
  const steps = phase.querySelector('.rc-jphase-steps');
  const tog = phase.querySelector('.rc-jphase-tog');
  steps.innerHTML = PHASES[name].map(stepHTML).join('');
  steps.hidden = true;
  box.addEventListener('click', () => {
    const open = phase.classList.toggle('rc-jphase-open');
    phase.classList.toggle('rc-jphase-closed', !open);
    steps.hidden = !open;
    box.setAttribute('aria-expanded', String(open));
    tog.textContent = open ? '收合 ▲' : '點開看內容 ▼';
  });
});

// Reviews carousel
const REVIEWS = [
  { name: '匿名學生', text: '老師上課會搭配歌曲阿~Netflix影片阿~或是網路新聞文章讓我們累積聽說讀的能力。⋯覺得Minnie老師準備的教材都很棒~，每一次都很期待上課的時候都會想說今天有甚麼好玩的~' },
  { name: '匿名學生', text: '托福聽力跟筆記的進步: 一開始會寫很多文字，後面的聽力就沒聽到，後來用符號來表示，寫關鍵字圈出來後比較進入狀況。今天上課練習三篇聽力，邊聽邊作筆記時，發現自己已經可以找出關鍵字並記下大部分的重點，但在寫題目時因為選項的單字跟聽力的單字不一樣，但其實是同樣意思，所以要好好背單字，增加自己的單字量!加油 ~hard work leads to reward~' },
  { name: 'J.', text: '今天課堂分了兩部分，上半堂學習了自然發音，然後下半堂教師引導學生以親身的經歷用英語表達出來，平常很少講話的我也能在課堂上表達出自己的觀點，不僅增加了口說的機會，還學習了新的idiom（smell sth fishy）。' },
  { name: 'L.R.', text: '最大的困難是聽力。老師幫助我用逐句聽說的方式訓練，反覆練習聽懂句子結構並複述，對提升理解速度很有幫助。閱讀方面正在做進階練習，各大類的單字理解，並釐清我的長難句架構和片語用法解析。2026Q1目標是托福 110 分' },
  { name: 'E.W.', text: '感謝老師耐心又細心的教學，讓我又喚起文法的記憶，對 動詞和助動詞的用法有更清楚的了解。老師用很多簡單的例句來說明，讓英文變得更容易理解。 Your class is clear and easy to understand. I learned a lot today. Thank you for your patience and teaching!' },
  { name: 'E.H.', text: 'She is a patient and reliable teacher. The vibe of the class is so cool and chill. She will customize the class for each student. Her English accent is great, just like a native speaker.' },
  { name: 'Y.', text: '這是我參加老師團班的第三期了！我非常喜歡討論課上的互動。每個人都來自不同的背景，帶來不同的想法和觀點，讓我們的交流變得非常有意思。這種多元化的討論不僅拓展了我的視野，也讓我在不同的觀點中學到了很多。每次課程結束後，我都能感受到自己的成長和進步，非常期待下一期的學習！' },
  { name: 'S.C.', text: '今天教點菜，很生活化的演練到餐廳點菜的過程，即時google找一家吃過的餐廳進行練習。透過菜單來講解每個意思，最後再透過菜單演練一次，在演練的同時也不斷地複習前面所講的句子、單字，這樣演練下來對於點菜更有概念了，而且也被強制要記下來，很棒' },
  { name: 'P.', text: '老師的上課方式很多元，不會太制式化，也會用影片及圖像協助，讓我很容易記住所有內容，而且講解清晰，會用很有邏輯式的方式解釋，這堂課可說是物超所值！我期許能夠在20堂課後，跟我的外國客戶能流利聊天30分鐘，上完老師的課後，讓我覺得離我的目標並不遙遠，我相信我在英文上的對話會很快速的增長，謝謝老師。' }
];

const rv = document.getElementById('reviews');
if (rv) {
  const track = document.getElementById('rvTrack');
  const dots = document.getElementById('rvDots');
  let i = 0, timer = null;

  track.innerHTML = REVIEWS.map((r, k) => `<figure class="rv-slide" aria-hidden="${k !== 0}">
    <span class="rv-mark" aria-hidden="true">&ldquo;</span>
    <blockquote class="rv-text">${r.text}</blockquote>
    <figcaption class="rv-by"><span class="rv-name">${r.name}</span></figcaption>
  </figure>`).join('');

  dots.innerHTML = REVIEWS.map((r, k) => `<button type="button" class="rv-dot${k === 0 ? ' is-on' : ''}" aria-label="第 ${k + 1} 則" data-i="${k}"></button>`).join('');

  const go = (n) => {
    i = (n + REVIEWS.length) % REVIEWS.length;
    track.style.transform = `translateX(-${i * 100}%)`;
    [...track.children].forEach((el, k) => el.setAttribute('aria-hidden', String(k !== i)));
    [...dots.children].forEach((el, k) => el.classList.toggle('is-on', k === i));
  };
  const start = () => { stop(); timer = setInterval(() => go(i + 1), 7000); };
  const stop = () => { if (timer) { clearInterval(timer); timer = null; } };

  rv.querySelector('[data-rv="prev"]').addEventListener('click', () => { go(i - 1); start(); });
  rv.querySelector('[data-rv="next"]').addEventListener('click', () => { go(i + 1); start(); });
  dots.addEventListener('click', (e) => {
    const b = e.target.closest('[data-i]');
    if (b) { go(Number(b.dataset.i)); start(); }
  });
  rv.addEventListener('mouseenter', stop);
  rv.addEventListener('mouseleave', start);
  rv.addEventListener('focusin', stop);
  rv.addEventListener('focusout', start);
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) start();
}

// Copy WeChat ID
document.querySelectorAll('.js-copy').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const label = btn.querySelector('.js-copy-label');
    const original = label.innerHTML;
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      label.textContent = '已複製 WeChat ID ✓';
    } catch (e) {
      label.textContent = 'WeChat ID：' + btn.dataset.copy;
    }
    setTimeout(() => { label.innerHTML = original; }, 2200);
  });
});
