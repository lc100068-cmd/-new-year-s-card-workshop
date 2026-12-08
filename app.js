const catalogAssetFolder = new URL('assets/', document.currentScript.src);
const categories = ['すべて', '和風', 'かわいい', 'シンプル', '写真入り', '仕事向け', '個性派'];

const designs = [
  {
    id: 'plum-portrait', category: '写真入り', tags: ['和風'], title: '梅と金の丸窓ポートレート',
    description: '自分の写真を丸く飾る、梅とひつじの華やかな一枚。',
    greeting: '謹賀新年', size: '大', tone: 'light', formal: true,
    alt: '梅とひつじを描いた生成りの年賀状に、金の丸窓で人物写真を配置した見本',
    prompt: '生成りの和紙に、細い金縁の丸い写真窓を中央に大きく作り、添付された素材を入れてください。赤い梅の枝で左右を飾り、下部の片隅に小さな白い羊と松竹を添えます。上部には濃い茶の明朝体で賀詞を置いてください。',
  },
  {
    id: 'first-sun', category: '和風', tags: ['仕事向け'], title: '初日の出と藍の波',
    description: '朱と藍を使った、きちんとした新年のご挨拶。',
    greeting: '謹賀新年', size: '大', tone: 'light', formal: true,
    alt: '和紙に朱色の太陽、藍色の波、白い羊',
    prompt: '生成りの和紙に朱色の大きな初日の出と、藍色の幾何学的な波を描いてください。画面の下半分に、小さな白い羊を一匹だけ添えます。図案は木版のようにすっきりと面で構成し、上部に墨色の明朝体で賀詞を配置してください。',
  },
  {
    id: 'fuji', category: '和風', tags: ['かわいい'], title: '水彩の富士と白い羊',
    description: '朝焼けのにじみがやさしい、水彩画の一枚。',
    greeting: '迎春', size: '大', tone: 'light',
    alt: '桃色の朝焼け、青い富士山、雪の丘の小さな羊',
    prompt: '透明水彩で、桃色の朝焼けと青い富士山を描いてください。手前の雪の丘には小さな白い羊を一匹。紙の白さを残し、山や空の境目をにじませ、上部の淡い空に賀詞を入れてください。',
  },
  {
    id: 'felt', category: 'かわいい', tags: [], title: 'もこもこ羊のフェルト',
    description: '羊毛フェルトの手ざわりを、ふんわりピンクで。',
    greeting: 'あけましておめでとう', tone: 'light',
    alt: 'くすみピンクの背景に、羊毛フェルトで作った丸い羊',
    prompt: 'くすみピンクのフェルト背景に、羊毛フェルトで作ったような丸い白い羊を一匹。小さな黒い目と淡い桃色のほっぺ、短い足にして、やわらかな光で繊維の質感を見せてください。上部の賀詞は丸みのある字で、必要なら二行に分けてください。',
  },
  {
    id: 'line', category: 'シンプル', tags: ['仕事向け'], title: '一筆描きのひつじ',
    description: 'すっきりした線と余白。ひと言を添えたいときに。',
    greeting: 'HAPPY NEW YEAR', tone: 'light',
    alt: '生成りにオリーブ色の一筆描きで描かれた羊',
    prompt: '生成り色の背景に、オリーブ色の細い一筆描きで羊の輪郭を中央より下に描いてください。そばに小さな金色の丸を一つ置きます。英字の賀詞は上部に小さめのセリフ体で配置し、広い余白を残してください。',
  },
  {
    id: 'mizuhiki', category: '仕事向け', tags: ['和風', 'シンプル'], title: '深い紺と金の水引',
    description: '紺に細い金の線が映える、上品な仕事向けの一枚。',
    greeting: '謹賀新年', size: '大', tone: 'dark', formal: true,
    alt: '濃紺の地に金の水引と小さな羊の意匠',
    prompt: '深い紺色を全面に敷き、下半分に細い金色の水引と小さな羊の意匠を組み合わせてください。金は落ち着いた箔押しの質感で、背景にごく薄い松葉を添えます。上部に淡い金色の明朝体で賀詞を入れ、挨拶文も読みやすく配置してください。',
  },
  {
    id: 'sumi', category: 'シンプル', tags: ['和風', '仕事向け'], title: '墨絵のひつじ',
    description: '墨の濃淡と朱の差し色で、静かな趣を。',
    greeting: '謹賀新年', size: '大', tone: 'light', formal: true,
    alt: '白い紙に墨の濃淡で描いた羊と山、朱色のアクセント',
    prompt: '白い和紙に、淡墨の遠山と、筆のかすれを生かした羊を中央より下に描いてください。色は墨の濃淡を基本に、余白の一角に朱色の小さな四角を一つ。上部に品のある筆文字で賀詞を入れてください。',
  },
  {
    id: 'family', category: '写真入り', tags: [], title: '家族のスナップ写真',
    description: 'お気に入りの一枚を、インスタント写真風に。',
    greeting: 'あけましておめでとう', tone: 'light',
    alt: '笑顔の家族写真を白ふちのフォトフレームに収めた見本',
    prompt: '添付した素材を、白ふちのインスタント写真のように中央に配置してください。生成りの背景に、セージグリーンの小さな松の落書きを添え、上部に親しみやすい字で賀詞を入れてください。',
  },
  {
    id: 'pet', category: '写真入り', tags: ['かわいい'], title: 'うちの子が小さな羊に',
    description: 'ペットの表情をそのままに、羊の帽子でおめかし。',
    greeting: 'HAPPY NEW YEAR', tone: 'light',
    alt: '羊の帽子をかぶった柴犬を水色のアーチ窓に収めた見本',
    prompt: '添付した素材の主役に、クリーム色の小さな羊の帽子を自然に合成してください。帽子で顔が隠れないようにし、主役をアーチ形の枠に入れ、くすみブルーの背景と深緑の小枝を添えます。上部に英字の賀詞を置いてください。',
  },
  {
    id: 'pop', category: '個性派', tags: ['かわいい'], title: 'ジャンプするレトロポップ羊',
    description: '元気な色づかいで、友だちへの新年の挨拶に。',
    greeting: 'HAPPY NEW YEAR', tone: 'light',
    alt: 'マスタード色の地に跳ねる羊と赤や青の星',
    prompt: 'マスタードイエローの背景に、元気よくジャンプするクリーム色の羊を大きく描いてください。赤とコバルトブルーの星を散らし、リソグラフ印刷の粒やかすれを再現します。上部に太めの英字で賀詞を入れてください。',
  },
  {
    id: 'waves', category: '個性派', tags: ['和風'], title: '木版画の海と初日の出',
    description: '力強い波と朱色の太陽。干支なしでもお正月らしく。',
    greeting: '迎春', size: '大', tone: 'light',
    alt: '朱色の日の出と青緑の波を描いた木版画風の海',
    prompt: '青緑の荒波と水平線に浮かぶ朱色の初日の出を、昔の多色木版画を思わせる太い輪郭と素朴な刷りムラで描いてください。遠くに小島を置き、羊は描かず、空の上部に墨色で賀詞を配置してください。',
  },
  {
    id: 'paper', category: 'かわいい', tags: ['個性派'], title: '切り絵の丘と二匹の羊',
    description: '紙を重ねた影も楽しめる、セージグリーンの見本。',
    greeting: 'HAPPY NEW YEAR', tone: 'light',
    alt: 'セージグリーンの切り紙の丘にいる二匹の白い羊',
    prompt: '手で切った厚紙を重ねるペーパークラフト風に、セージグリーンの丘と白い羊二匹を作ってください。紙の断面と重なりに小さな影を落とし、金色の小さな星を添えます。賀詞は上部に濃い緑の英字でシンプルに配置してください。',
  },
  {
    id: 'clay', category: '個性派', tags: ['かわいい'], title: '粘土のひつじ親子',
    description: '小さな松や梅まで、粘土で作ったような立体感。',
    greeting: 'あけましておめでとう', tone: 'light',
    alt: '淡いラベンダー色の背景に、粘土で作った三匹の羊と松や梅',
    prompt: '淡いラベンダー色の背景に、手作りの粘土でできた羊の親子三匹を並べ、左右に小さな松と梅を添えてください。丸い造形と指でならしたような質感が伝わる、やわらかいスタジオ照明にします。上部に丸みのある字で賀詞を入れてください。',
  },
];

const motionPrompt = 'このチャットで直前に作った年賀状の画像（完成した年賀状を添付した場合はその画像）を、元の縦横比のまま10秒の動画にしてください。カメラは固定して、梅の花びらがゆっくり舞う、背景の光がふわっときらめくなど、絵柄に合う小さな動きを一つか二つ加えてください。人物やペットの顔立ち、配色、レイアウトは元のまま保ち、賀詞や「2027」の文字は動かさず、読みやすくしてください。完成画像を確認できない場合は、年賀状の画像を添付するよう先に案内してください。';

function makePrompt(design) {
  const greeting = design.formal
    ? '「旧年中は大変お世話になりました。本年もよろしくお願い申し上げます。」を賀詞に添えてください。'
    : '短い挨拶や名前を後から書ける余白を下部に残してください。';
  const layout = design.category === '写真入り'
    ? design.prompt
    : design.prompt + ' 添付素材の主役が見やすい位置に収まるよう、絵柄の大きさや配置を調整してください。羊や縁起物の絵は、主役を引き立てる飾りとして使ってください。';
  return [
    '添付した写真やイラストを主役にして、2027年（令和9年・未年）の年賀状を1枚作ってください。縦はがき比率（100×148mm）の通信面デザインです。素材が添付されていなければ、作り始める前に添付をお願いしてください。',
    '人物やペットの写真は、本人と分かる顔立ち・表情・毛色や模様を保ち、写っている人数や匹数を変えないでください。主役が隠れないように配置してください。',
    layout,
    '画像内の賀詞は「' + design.greeting + '」、年号は「2027」と正確に入れてください。' + greeting,
    '文字や顔は端から離し、画像いっぱいに平面のデザインを出力してください。宛名欄、透かし、ロゴ、机や手が写る完成見本風の演出は入れないでください。',
  ].join('\n\n');
}

const filters = document.querySelector('#filters');
const gallery = document.querySelector('#cards');
const count = document.querySelector('#count');
const toast = document.querySelector('#toast');
const dialog = document.querySelector('#prompt-dialog');
const promptText = document.querySelector('#prompt-text');
const manual = document.querySelector('#manual-guide');
let toastTimer;

function makeCard(design, index) {
  const card = document.createElement('article');
  card.className = 'card';
  card.innerHTML = `
    <div class="preview">
      <div class="postcard ${design.tone}">
        <img src="${new URL(design.id + '.webp', catalogAssetFolder).href}" alt="${design.alt}" width="384" height="512" ${index > 3 ? 'loading="lazy"' : ''} decoding="async">
        <div class="postcard-type ${design.size ? 'large' : ''}" aria-hidden="true">
          <span>${design.greeting}</span><small>2027</small>
        </div>
      </div>
    </div>
    <div class="card-body">
      <p class="tag">${design.category}</p>
      <h3>${design.title}</h3>
      <p class="description">${design.description}</p>
      <div class="card-actions">
        <button class="button secondary copy" type="button"><span class="copy-icon" aria-hidden="true"></span>プロンプトをコピー</button>
        <button class="view-prompt" type="button">内容を見る</button>
      </div>
    </div>`;
  const prompt = makePrompt(design);
  card.querySelector('.copy').addEventListener('click', () => copyPrompt(prompt, design.title));
  card.querySelector('.view-prompt').addEventListener('click', () => showPrompt(prompt, design.title));
  return card;
}

function showCategory(category) {
  for (const button of filters.children) {
    button.setAttribute('aria-pressed', String(button.textContent === category));
  }
  const visible = category === 'すべて'
    ? designs
    : designs.filter(design => design.category === category || design.tags.includes(category));
  gallery.replaceChildren(...visible.map(makeCard));
  count.textContent = visible.length + '件';
}

function showPrompt(prompt, title, select = false) {
  document.querySelector('#prompt-title').textContent = title;
  promptText.value = prompt;
  manual.hidden = !select;
  if (!dialog.open) dialog.showModal();
  if (select) {
    promptText.focus();
    promptText.select();
    promptText.setSelectionRange(0, promptText.value.length);
  }
}

async function copyPrompt(prompt, title) {
  try {
    await navigator.clipboard.writeText(prompt);
    manual.hidden = true;
    toast.textContent = 'コピーしました。AIのチャットに貼り付けてください。';
    if (dialog.open) dialog.close();
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toast.textContent = ''; }, 3500);
  } catch {
    showPrompt(prompt, title, true);
  }
}

for (const category of categories) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = category;
  button.addEventListener('click', () => showCategory(category));
  filters.append(button);
}

document.querySelector('#motion-copy').addEventListener('click', () => copyPrompt(motionPrompt, '動画用プロンプト'));
document.querySelector('#dialog-copy').addEventListener('click', () => copyPrompt(promptText.value, document.querySelector('#prompt-title').textContent));
document.querySelector('#close-dialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) {
    dialog.close();
  }
});

showCategory('すべて');
