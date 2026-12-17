/* 共享文章数据 —— blog.html 与 post.html 共用
   图片全部复用狂三站 images/ 目录，配色沿用狂三主题
   定位：纯兴趣爱好向（动漫 / 手办 / 插画 / 游戏），不写学习类内容 */
const POSTS = [
  {
    id: 1,
    slug: "kurumi-time",
    title: "时崎狂三：时间、镜像与不被定义的自由",
    excerpt: "她是《约会大作战》里最特别的存在——不是单纯的“反派”或“女主”，而是把“时间”写成一种性格的人。我想聊聊为什么她的魅力能穿过十几年依然锋利。",
    tags: ["狂三", "人物"],
    cover: "./images/kurumi-vs-scene.jpg",
    views: 1820,
    hoursAgo: 2,
    content: `
## 一个把“时间”穿在身上的角色

时崎狂三最迷人的地方，是她的能力（操纵时间）和她的性格完全长在一起。别的角色是“拥有某种能力”，而狂三是**她本身就是时间**——永远在倒数，永远在轮回，永远留着一手。

## 三个让我反复回味的细节

- **时钟之眼**：右眼的时钟不只是战斗工具，更像一种“我看见了所有可能”的冷静。
- **镜像与分身**：她把自己拆成不同的“自我”，像人在不同时间点做的不同选择。
- **不解释的温柔**：她做过很多极端的事，但对特定的对象又异常坦荡，这种矛盾感很真实。

## 为什么她经久不衰

> 一个真正立体的角色，不是“好人”或“坏人”，而是你能理解她为什么成为现在的样子。

狂三的魅力在于她拒绝被定义。她不追求被原谅，也不解释自己的善意。这种“不被定义”的姿态，恰恰是很多年轻人心里向往的自由。

如果你也想做角色解析，我建议从**“能力和性格是否同构”**这个角度切入，比单纯复述剧情有意思得多。
`
  },
  {
    id: 3,
    slug: "figure-shelf",
    title: "我的手办柜：从“买回来”到“摆出来”的收藏进化",
    excerpt: "分享我这几年的摆柜心得。",
    tags: ["收藏", "手办"],
    cover: "./images/shelf-kurumi-a.jpg",
    views: 1130,
    hoursAgo: 36,
    content: `
## 收集的乐趣

从小到大我就喜欢把物件收集起来然后反复按顺序或者按照逻辑摆放的感觉，这种兴趣自然延伸到了手办收藏上，将期待几个月的手办开箱摆放到属于他的那个分区上带来了相当大的成就感，在辛苦学习一个月后回家打开灯的那一刻就可以把血回满。

## 我的三条摆柜原则

- **按系列分区**：同一作品的角色放在一起，视觉上更有故事感。
- **高低错落**：用亚克力展示架制造层次，避免一排“平铺直叙”。
- **留白**：柜子塞太满反而失焦，适当空出位置给“呼吸感”。

## 最有成就感的一角

> 一个被认真布置的柜子，是把自己喜欢的东西变成每天都能看到的风景。

![收藏架](./images/shelf-kurumi-a.jpg)

现在我每天路过柜子都会多看两眼，这大概就是兴趣最好的样子——它不产出什么，但让日子亮一点。
`
  },
  {
    id: 5,
    slug: "zzz-art",
    title: "二次元游戏美术赏析：动作与渲染为什么让人上头",
    excerpt: "玩《绝区零》时我总忍不住盯着角色的动作和特效看。一个好的打击感，背后是动画节奏、镜头抖动和粒子渲染的精密配合。",
    tags: ["游戏", "动漫"],
    cover: "./images/miyabi.png",
    views: 1430,
    hoursAgo: 140,
    content: `
## 打击感是怎么“做”出来的

- **动作节奏**：起手慢、命中快、收招稳，形成清晰的“预兆—爆发—余韵”。
- **镜头语言**：命中瞬间的轻微镜头抖动，让力量感“看得见”。
- **粒子与音效**：火花、残影配合音效，放大每一次攻击的反馈。

## 给我启发的地方

这些细节让我意识到，游戏是一门口服务于体验的综合艺术。我不一定要会画画，但把这些细节看懂之后，欣赏本身就变得更有趣了。

![角色配图](./images/miyabi.png)

现在每次打副本，我都会不自觉地观察动作设计——这大概就是兴趣带来的额外乐趣。
`
  },
  {
    id: 6,
    slug: "music-playlist",
    title: "聊聊听歌品味",
    excerpt: "音乐占据了我人生中大部分的碎片时间",
    tags: ["音乐", "动漫"],
    cover: "./images/netease-profile.jpg",
    views: 870,
    hoursAgo: 185,
    content: `
![网易云听歌报告](./images/netease-report.jpg)

![我的网易云主页](./images/netease-profile.jpg)

## 碎片时间的利用

生活中的时间除了需要大量时间经历的主干时间外还有很多碎片的时间，而我偏爱将碎片时间用于听音乐，我觉得我是一个情绪很丰富的人在那一瞬间我可以很快进入音乐的情绪中，脑子里搭建好一个舞台。所以在路上看到我低头看手机那大概率是神在挑选自己心仪的音乐（
## 我喜欢的几类歌

- **动漫 OP / ED**：好的主题曲本身就是角色的第二张名片，旋律里藏着人物的性格和故事的温度，我第一时间能想到的例子就是k-on的op《don’t say lazy》。
- **游戏 OST**：音乐可以烘托游戏的主基调甚至蕴含游戏的世界观，往往一段旋律就可以让你回忆起那段剧情那段战斗场景，比如p5的life will change和p3的color your night就是非常优秀的游戏ost。
- **中文说唱**：这个音乐喜好来源于初中时期中文说唱刚刚起步时我和朋友短暂的混了一会圈子，后面虽然一定程度上脱圈了但是对中文说唱的热情不减，网易云播放最多的依旧是中文说唱。
- **k-pop j-pop**：我的歌单里j-pop的占比显著要高于k-pop，在初中时期有幸刷到了zutomayo、yorushika的作品，之后想起来了就会听一听买点实体专辑
## 音乐对我意味着什么

> 有些话说不出口，但一首歌可以替我把情绪说完。

我不追求把乐理搞懂，也不执着于设备，能安静听完一首喜欢的歌，就已经是很好的休息。听得多听久了，慢慢也有了自己的偏好和歌单——这些歌单像一本本私人日记，记录着我不同阶段的心情。

如果你也有循环很久的歌，那大概就是它真的走进你心里了。
`
  },

];

/* ===== 共用工具函数 ===== */

/* 相对时间：基于 hoursAgo 映射为“刚刚 / N小时前 / N天前”，稳定不受刷新影响 */
function relativeTime(hoursAgo) {
  if (hoursAgo < 1) return '刚刚';
  if (hoursAgo < 24) return Math.floor(hoursAgo) + '小时前';
  const d = Math.floor(hoursAgo / 24);
  if (d === 1) return '昨天';
  if (d < 30) return d + '天前';
  if (d < 365) return Math.floor(d / 30) + '个月前';
  return Math.floor(d / 365) + '年前';
}

/* 简易 Markdown 渲染：标题 / 无序列表 / 有序列表 / 引用 / 代码块 / 行内代码 / 链接 / 图片 / 粗体 / 段落
   注意：先转义 HTML，再逐条替换，避免 XSS；保留原始语义结构 */
function renderMarkdown(md) {
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const lines = md.split('\n');
  let out = '', inCode = false, listType = null;
  const closeList = () => { if (listType) { out += '</' + listType + '>'; listType = null; } };
  const inline = t => esc(t)
    .replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img src="$2" alt="$1" loading="lazy">')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i];
    const line = raw.trim();
    if (line.startsWith('```')) {
      if (inCode) { out += '</code></pre>'; inCode = false; }
      else { closeList(); out += '<pre><code>'; inCode = true; }
      continue;
    }
    if (inCode) { out += esc(raw) + '\n'; continue; }
    if (line === '') { closeList(); continue; }
    const h = line.match(/^(#{1,6})\s+(.*)$/);
    if (h) { closeList(); const n = h[1].length; out += '<h' + n + '>' + inline(h[2]) + '</h' + n + '>'; continue; }
    if (line.startsWith('> ')) { closeList(); out += '<blockquote>' + inline(line.slice(2)) + '</blockquote>'; continue; }
    const ol = line.match(/^\d+\.\s+(.*)$/);
    if (ol) { if (listType !== 'ol') { closeList(); out += '<ol>'; listType = 'ol'; } out += '<li>' + inline(ol[1]) + '</li>'; continue; }
    const ul = line.match(/^[-*]\s+(.*)$/);
    if (ul) { if (listType !== 'ul') { closeList(); out += '<ul>'; listType = 'ul'; } out += '<li>' + inline(ul[1]) + '</li>'; continue; }
    closeList();
    out += '<p>' + inline(line) + '</p>';
  }
  closeList();
  if (inCode) out += '</code></pre>';
  return out;
}

/* 搜索关键词高亮：只处理文本节点，保留 DOM 结构 */
function highlightTextNodes(root, keyword) {
  if (!keyword) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(node => {
    const idx = node.nodeValue.toLowerCase().indexOf(keyword.toLowerCase());
    if (idx === -1) return;
    const frag = document.createDocumentFragment();
    let rest = node.nodeValue, pos = 0;
    while (true) {
      const i = rest.toLowerCase().indexOf(keyword.toLowerCase());
      if (i === -1) { frag.appendChild(document.createTextNode(rest)); break; }
      frag.appendChild(document.createTextNode(rest.slice(0, i)));
      const mark = document.createElement('mark');
      mark.textContent = rest.slice(i, i + keyword.length);
      frag.appendChild(mark);
      rest = rest.slice(i + keyword.length);
      pos++;
      if (pos > 100) { frag.appendChild(document.createTextNode(rest)); break; }
    }
    node.parentNode.replaceChild(frag, node);
  });
}

/* 主题：读写 localStorage，两个页面保持一致 */
function getTheme() { return localStorage.getItem('kurumi_theme') || 'dark'; }
function setTheme(t) { localStorage.setItem('kurumi_theme', t); document.documentElement.setAttribute('data-theme', t); }

if (typeof module !== 'undefined') { module.exports = { POSTS, relativeTime, renderMarkdown }; }
