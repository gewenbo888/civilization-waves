// ============ i18n + theme ============
const root = document.documentElement;
const LANG_KEY = "cw-lang";
const THEME_KEY = "cw-theme";

function applyLang(lang) {
  root.setAttribute("data-lang", lang);
  document.querySelectorAll(".lang-toggle button").forEach(b => {
    b.classList.toggle("active", b.dataset.langSet === lang);
  });
  document.querySelectorAll("[data-en-placeholder]").forEach(el => {
    el.placeholder = el.getAttribute(`data-${lang}-placeholder`) || el.placeholder;
  });
  try { localStorage.setItem(LANG_KEY, lang); } catch (_) {}
}
function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  document.querySelectorAll(".theme-toggle button").forEach(b => {
    b.classList.toggle("active", b.dataset.themeSet === theme);
  });
  try { localStorage.setItem(THEME_KEY, theme); } catch (_) {}
}
const initLang = (() => {
  try { const s = localStorage.getItem(LANG_KEY); if (s) return s; } catch (_) {}
  return (navigator.language || "en").toLowerCase().startsWith("zh") ? "zh" : "en";
})();
applyLang(initLang);
applyTheme(localStorage.getItem(THEME_KEY) || "light");

document.querySelectorAll(".lang-toggle button").forEach(btn =>
  btn.addEventListener("click", () => applyLang(btn.dataset.langSet)));
document.querySelectorAll(".theme-toggle button").forEach(btn =>
  btn.addEventListener("click", () => applyTheme(btn.dataset.themeSet)));

// ============ Historian Q&A ============
// All multi-paragraph responses use template literals to avoid quote-conflict bugs.
const HISTORIAN = {
  buddhism: {
    q: { en: `Why did Buddhism succeed where other religions didn't?`, zh: `为什么佛教成功了，其他宗教没有？` },
    a: {
      en: [
        `<strong>The honest answer is multi-causal.</strong> Buddhism succeeded in China across roughly six centuries because four conditions held simultaneously — most other religious imports met only one or two of them.`,
        `<div class="quoted">First: a metaphysical gap. Han Confucianism was strong on ethics-of-relation but weak on cosmology and questions of suffering and afterlife. Buddhism arrived with a mature answer.</div>`,
        `<div class="quoted">Second: a translatable vocabulary. Early translators (especially Kumārajīva, c. 401 CE) found viable Chinese terms — sometimes by Daoist analogy ("ge yi") — that allowed rapid adoption without requiring users to learn Sanskrit.</div>`,
        `<div class="quoted">Third: a sustainable institution. Monasteries solved real economic problems (sanctuary, credit, land trust) and offered a tax-favorable structure that emperors found useful — until they didn't.</div>`,
        `<div class="quoted">Fourth: time. Six hundred years of state alternation gave the religion many windows. Religions that had only a single window — Manichaeism's a hundred-year peak under the Tang, Christianity's compressed Yuan and Ming windows — could not reach institutional escape velocity.</div>`,
        `<strong>What this is not:</strong> a story about Buddhism being "true" or "better." It is a story about <em>fit</em> — and about windows of opportunity that other religions did not get to repeat.`
      ],
      zh: [
        `<strong>诚实的回答是多因果的。</strong>佛教在大约六个世纪里在中国扎根，是因为四个条件同时成立 —— 多数其他外来宗教只满足其中一两个。`,
        `<div class="quoted">第一：形而上学的空白。汉代儒学长于关系伦理，弱于宇宙论与"苦"和"身后"的解答。佛教带着成熟的答案到来。</div>`,
        `<div class="quoted">第二：可翻译的语汇。早期译者（尤其是约 401 年抵长安的鸠摩罗什）找到了可用的中文术语 —— 有时借助"格义"以道家概念为桥 —— 使吸收无需让信众学梵文。</div>`,
        `<div class="quoted">第三：可持续的制度。寺院解决了真实的经济问题（庇护、信贷、土地信托），并提供对君主有用的税收—豁免结构 —— 直到不再有用为止（如会昌灭佛）。</div>`,
        `<div class="quoted">第四：时间。六百年的王朝更替给了佛教多个窗口。只拥有单一窗口的宗教 —— 摩尼教在唐代的百年峰值、基督教在元与明被压缩的窗口 —— 都未能达到"制度逃逸速度"。</div>`,
        `<strong>它不是什么：</strong>这不是一个关于佛教"更真"或"更优"的故事，而是关于<em>适配</em> —— 以及关于其他宗教没能反复拿到的"机会窗口"。`
      ]
    }
  },
  needham: {
    q: { en: `Why did the Industrial Revolution not begin in China?`, zh: `为什么工业革命没有发生在中国？` },
    a: {
      en: [
        `<strong>This is the Needham Question.</strong> It has been argued for seventy years and there is no single answer. The wave framework offers a partial reading: by the 18th century, several conditions that enabled European industrialization were absent <em>in combination</em> — even when individual ingredients existed in China.`,
        `<div class="quoted">Coal–water geography: British coal sat near water transport and near population. Chinese coal (Shanxi, Shaanxi) sat far from the major commercial centers. Geography is not destiny — but it is a heavy thumb on the scale.</div>`,
        `<div class="quoted">Wage structure: high English wages relative to capital made labor-saving machinery profitable to install. Lower wages in China made the same investments uneconomic, even when the technical know-how was available.</div>`,
        `<div class="quoted">Patent regime &amp; competing states: European fragmentation produced both inter-state competition and a property-rights race that rewarded invention. Late-Ming and Qing China had a single coherent state with different priorities.</div>`,
        `<div class="quoted">Wave V's truncation: the Jesuit transmission delivered geometry and astronomy but was capped before deeper integration of European mechanical philosophy. Wave V's recession is part of the explanation — not its sum.</div>`,
        `<strong>What to avoid:</strong> a single-factor story (Confucian conservatism, the imperial examination, etc.) is almost always wrong. The honest answer is <em>compound</em>, and the compound has to include both internal structure and external timing.`
      ],
      zh: [
        `<strong>这就是著名的"李约瑟之问"。</strong>七十年来一直在争论，没有单一答案。"波"框架给出一个局部解读：到了 18 世纪，使欧洲工业化得以发生的若干条件在中国<em>未能同时成立</em> —— 即使单个要素是存在的。`,
        `<div class="quoted">煤—水地理：英国的煤田紧邻水运与人口。中国的煤田（晋陕）距主要商业中心很远。地理不是宿命 —— 但它是天平上一根重重的拇指。</div>`,
        `<div class="quoted">工资结构：英国相对于资本的高工资，使节省劳动的机器具有盈利安装条件。中国相对低的工资，让同样的投资在经济上不划算 —— 即使技术诀窍存在。</div>`,
        `<div class="quoted">专利制度与竞争国家：欧洲分裂的政治格局，制造出国家间竞争与产权赛跑，奖赏发明。晚明—清的中国是统一连贯国家，优先项不同。</div>`,
        `<div class="quoted">第五波的过早封顶：耶稣会带入了几何与天文，但在更深层的欧洲机械哲学被吸收前就被切断。第五波的退潮是部分解释 —— 不是全部。</div>`,
        `<strong>需要避免的：</strong>单一原因叙事（儒家保守、科举体制等等）几乎总是错的。诚实的答案是<em>复合的</em>，而这个复合必须同时包含内部结构与外部时机。`
      ]
    }
  },
  marx: {
    q: { en: `Why was Marxism selected over liberalism in 1920s China?`, zh: `为什么 1920 年代中国选了马克思主义，而不是自由主义？` },
    a: {
      en: [
        `<strong>It was a selection — not a passive reception.</strong> By 1919, multiple Western ideologies were available in Chinese translation: liberal constitutionalism, anarchism, social democracy, pragmatism, and Marxism-Leninism. Marxism-Leninism won out for reasons of <em>fit</em>, not because it was the loudest signal.`,
        `<div class="quoted">It explained the immediate problem. The post-Versailles humiliation (1919) made the great-power liberal model look hypocritical. Marxism-Leninism explained imperialism as a structural product of capitalism — which fit the lived experience of post-Opium-War China far better than a story of "China hasn't liberalized enough yet."</div>`,
        `<div class="quoted">It offered an organizational form. Liberalism arrives as a bundle of values; Leninism arrives as a method — democratic-centralist party organization. China in 1921 needed not a value system but a way to coordinate millions across a fragmented territory. The party-form fit.</div>`,
        `<div class="quoted">It had a sponsor. The Soviet Union actively trained, advised, and funded both the early CCP and (initially) the KMT. Liberalism had admirers but no organized exporter.</div>`,
        `<div class="quoted">It absorbed instead of replacing. Marxism-Leninism could be rhetorically grafted onto certain older ideas — collective welfare, "the people," anti-luxury ethics — that resonated with surviving Confucian-Legalist intuitions. Liberalism's individualism had a harder graft.</div>`,
        `<strong>One last point:</strong> the question is often posed as "why did China make this choice?" — but China was not one agent. Multiple streams (Chen Duxiu, Li Dazhao, returnees from France, Soviet advisors) converged. The selection was contingent on which network won out, and that contingency is part of the answer.`
      ],
      zh: [
        `<strong>这是一次选择 —— 不是被动接收。</strong>到 1919 年，多种西方思潮在中国都有译本可读：自由主义宪政、无政府主义、社会民主、实用主义、马克思列宁主义。马列胜出的原因是<em>适配</em>，不是"声音最大"。`,
        `<div class="quoted">它解释了眼前的问题。一战后《凡尔赛和约》的羞辱（1919）让"大国—自由"模型显得伪善。马列把帝国主义解释为资本主义的结构性产物 —— 这与鸦片战争后中国的切身经验远比"中国还不够自由化"更契合。</div>`,
        `<div class="quoted">它提供了组织形式。自由主义带来的是一组价值；列宁主义带来的是一种方法 —— 民主集中制的政党组织。1921 年的中国需要的不是价值体系，而是在分裂领土上协调千万人的方式。这个"党—形式"很合身。</div>`,
        `<div class="quoted">它有一位赞助者。苏联主动训练、顾问、资助早期中共，并（最初）也资助国民党。自由主义有仰慕者，却没有有组织的"出口者"。</div>`,
        `<div class="quoted">它吸收而非替代。马列在修辞上能嫁接到某些更老的观念之上 —— 集体福利、"人民"、反奢侈伦理 —— 这些与残留的儒法直觉相呼应。自由主义的个人主义则更难嫁接。</div>`,
        `<strong>最后一点：</strong>问题常常被表述为"中国为什么做出了这个选择？" —— 但"中国"并不是单一行动者。多条支流（陈独秀、李大钊、留法归来者、苏联顾问）汇合。选择取决于哪一支网络胜出 —— 这一偶然性本身，也是答案的一部分。`
      ]
    }
  },
  iranian: {
    q: { en: `How real is the "Iranian influence" claim in Chinese cultural history?`, zh: `"伊朗影响"在中国文化史里到底有多真实？` },
    a: {
      en: [
        `<strong>It depends on which version of the claim.</strong> Three different versions are in circulation; they have very different evidentiary support.`,
        `<div class="quoted">Strong version: "Tang aristocratic culture, music, art, and even imperial style were fundamentally shaped by Iranian (Sasanian / Sogdian) influence." This is overstated. Sogdian merchants and Iranian refugees were demonstrably present in Tang Chang'an, but the influence was concentrated in trade, music, religious minorities, and luxury culture — not in core institutions.</div>`,
        `<div class="quoted">Moderate version: "Three Iranian-rooted religions (Zoroastrianism, Manichaeism, Nestorian Christianity) had recognized communities in Tang China, with state-issued temples, until 845." This is well-documented. The Daqin Pagoda Stele is physical evidence; Tang state records confirm it.</div>`,
        `<div class="quoted">Specific version: "Sogdian merchants were the dominant brokers of Inner Asian trade between roughly the 5th and 9th centuries." This is the consensus view in current scholarship — Étienne de la Vaissière's <em>Sogdian Traders</em> (2005) is the standard reference.</div>`,
        `<strong>What changed:</strong> the strong version flourished in mid-20th-century scholarship and popular sinology, then was narrowed by archaeology and tighter source criticism over the past three decades. The moderate and specific versions remain robust.`,
        `<strong>This wave card</strong> on the platform reflects the moderate version, with specific claims sourced. The strong version is mentioned as a historical interpretation, not endorsed as fact.`
      ],
      zh: [
        `<strong>取决于哪一种版本。</strong>市面上流传的有三种版本，它们的证据强度差别很大。`,
        `<div class="quoted">强版本："唐代贵族文化、音乐、艺术、甚至帝王气派，根本上由伊朗（萨珊／粟特）影响所塑造。"这个版本被过度夸大了。粟特商人与伊朗流亡者确实在长安存在，但影响集中于贸易、音乐、宗教少数派与奢侈品文化 —— 而不是核心制度。</div>`,
        `<div class="quoted">中等版本："三种伊朗源宗教（祆、摩尼、景）在唐代有被官方承认的社区与寺院，直至 845 年。"这个版本有充分文献支持。"大秦景教流行中国碑"是物证；《唐会要》亦有记载。</div>`,
        `<div class="quoted">具体版本："约 5 至 9 世纪，粟特商人是内亚贸易的主导中介。"这是当前学界的主流观点 —— Étienne de la Vaissière 的《粟特商人》（2005）是标准参考。</div>`,
        `<strong>发生了什么变化：</strong>强版本在 20 世纪中叶学界与通俗汉学里盛行，过去三十年被考古与更严格的史料批判逐步收窄。中等与具体版本仍然稳健。`,
        `<strong>本平台的</strong>"伊朗"波卡，采用的是中等版本，并对具体论断标明出处。强版本作为一种历史解释被提及，但不被本平台作为事实背书。`
      ]
    }
  },
  seven: {
    q: { en: `What is unique about the seventh wave (Digital / AI)?`, zh: `第七波（数字／AI）有什么不一样？` },
    a: {
      en: [
        `<strong>Three structural differences from the prior six.</strong> Worth being explicit about, because they imply that some lessons from earlier waves transfer poorly.`,
        `<div class="quoted">No single carrier civilization. Waves I–VI had a recognizable source: Central Asia, India, Iran, Persian-Arab world, Catholic Europe, Industrial Atlantic. Wave VII is multipolar from the start — US dominant, EU regulatory, Chinese indigenous labs, open-source as a fourth pole. The "wave" metaphor is therefore distorted; "field" is closer.</div>`,
        `<div class="quoted">The medium is the message. Earlier waves transmitted content (sutras, treatises, manuals). Wave VII transmits infrastructure that itself produces content. The interior is shaped not only by what comes through the pipe but by the shape of the pipe.</div>`,
        `<div class="quoted">Speed mismatch with assimilation. The four-stage assimilation cycle (contact → translation → adaptation → institutionalization) has historically taken decades to centuries. The current wave moves through "contact" and "translation" in months. The interior's institutional digestion organs have not been updated for that throughput. This is true for every interior — not specific to China.</div>`,
        `<strong>What this implies:</strong> any pattern claimed for Wave VII before 2030 is necessarily speculative. The platform marks Wave VII as <em>open</em> — not because we are ducking the question, but because the assimilation has not happened yet, in any civilization.`
      ],
      zh: [
        `<strong>与前六波相比，有三处结构性的不同。</strong>值得明示出来 —— 因为这意味着早期几波的某些教训不能平移过来。`,
        `<div class="quoted">没有单一"承载文明"。第一至六波都有可识别的源头：中亚、印度、伊朗、波斯—阿拉伯、天主教欧洲、工业大西洋。第七波从一开始就是多极的 —— 美国主导、欧盟监管、中国本土实验室、开源作为第四极。"波"这个比喻因此变形；"场"更接近。</div>`,
        `<div class="quoted">媒介本身就是讯息。前几波传递的是内容（经典、论著、手册）；第七波传递的是<em>会自己生产内容</em>的基础设施。内部不仅被管道里流过的东西塑造，也被管道的形状塑造。</div>`,
        `<div class="quoted">速度与同化的不匹配。"接触 → 翻译 → 适应 → 制度化"四阶段历史上耗时数十年至数世纪。当下这道波在"接触"与"翻译"两阶段以"月"为单位推进。内部的制度消化器官尚未为这种吞吐量升级 —— 这对每一个"内部"都成立，并非中国独有。</div>`,
        `<strong>这意味着：</strong>2030 年之前对第七波的任何模式判断都必然带有推测性质。本平台把第七波标记为<em>未结案</em> —— 不是回避问题，而是因为同化在<em>任何</em>文明里都还没发生。`
      ]
    }
  }
};

const stream = document.getElementById("historian-stream");
function pushMsg(role, en, zh) {
  const msg = document.createElement("div");
  msg.className = "msg" + (role === "user" ? " user" : "");
  msg.innerHTML = `
    <div class="role">${role === "user"
      ? `<span lang="en">You</span><span lang="zh">你</span>`
      : `<span lang="en">Historian</span><span lang="zh">史家</span>`}</div>
    <div class="bubble">
      <div lang="en">${en}</div>
      <div lang="zh">${zh}</div>
    </div>
  `;
  stream.appendChild(msg);
  stream.scrollTo({ top: stream.scrollHeight, behavior: "smooth" });
}
function answer(key) {
  const item = HISTORIAN[key];
  if (!item) return;
  pushMsg("user", item.q.en, item.q.zh);
  setTimeout(() => {
    const wrap = arr => arr.map(p => p.startsWith("<div") ? p : `<p>${p}</p>`).join("");
    pushMsg("historian", wrap(item.a.en), wrap(item.a.zh));
  }, 320);
}
document.querySelectorAll(".historian-pill").forEach(p =>
  p.addEventListener("click", () => answer(p.dataset.q)));

document.getElementById("historian-send").addEventListener("click", sendCustom);
document.getElementById("historian-input").addEventListener("keydown", e => {
  if (e.key === "Enter") sendCustom();
});
function sendCustom() {
  const input = document.getElementById("historian-input");
  const text = input.value.trim();
  if (!text) return;
  pushMsg("user", text, text);
  input.value = "";
  const t = text.toLowerCase();
  let key = null;
  if (/(buddhi|sutra|monk|temple|chan|zen)/.test(t) || /佛教|禅|寺|沙门|译经/.test(text)) key = "buddhism";
  else if (/(industrial|needham|why.*not china|industrial revolution|modernization)/.test(t) || /工业革命|李约瑟|为什么.*没/.test(text)) key = "needham";
  else if (/(marx|liberal|leninism|1919|may fourth|communism|ideolog)/.test(t) || /马克思|马列|自由主义|五四|意识形态/.test(text)) key = "marx";
  else if (/(iran|persian|sogdian|zoroastr|manichae|nestorian)/.test(t) || /伊朗|波斯|粟特|祆|摩尼|景教/.test(text)) key = "iranian";
  else if (/(seventh|wave 7|digital|ai|silicon|platform|llm|algorithm)/.test(t) || /第七波|数字|硅谷|AI|平台|算法|大模型/.test(text)) key = "seven";

  if (key) {
    setTimeout(() => {
      const item = HISTORIAN[key];
      const wrap = arr => arr.map(p => p.startsWith("<div") ? p : `<p>${p}</p>`).join("");
      pushMsg("historian", wrap(item.a.en), wrap(item.a.zh));
    }, 320);
  } else {
    setTimeout(() => {
      pushMsg("historian",
        `<p>Let me ask for two things to give a useful answer rather than a generic one. <strong>Which wave</strong> (or which actor / period) are you asking about, and <strong>at what scale</strong> (event, dynasty, civilization)? Civilization-scale claims are useful but require explicit caveats — see the Guardrails section.</p>`,
        `<p>为了给出有用而不是泛泛的回答，我想问两件事：你问的是<strong>哪一道波</strong>（或哪个人物/时段），以及<strong>在什么尺度</strong>（事件、王朝、还是文明）？文明尺度的论断有用，但需要明示边界条款 —— 请参见"边界"一节。</p>`
      );
    }, 320);
  }
}

// ============ Reveal on scroll ============
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("in"); });
}, { rootMargin: "0px 0px -10% 0px" });
document.querySelectorAll(".section-head, .wave, .dyn-cell, .stage-cell, .compare-cell, .phase, .guardrails-list li").forEach(el => {
  el.classList.add("fade-in");
  io.observe(el);
});
