{
  const slides = [
    {
      image: 'cover.webp',
      title: '親子で動く年賀状を作ろう',
      alt: 'AIで動く年賀状を作ろう。MetaのパーソナルAIエージェント Museを使って。',
      note: 'おうちの人といっしょに、写真1枚から動く年賀状を作ろう。',
    },
    {
      image: 'muse-create.webp',
      title: 'Museに話しかけて作ろう',
      alt: 'Museに作りたいものを伝えると、文章、画像、短い動画、サイト、アプリ、資料のたたき台を作れます。',
      note: 'チャットに作りたいものを伝えてみよう。できあがった画像は、顔や文字を親子で確認します。',
    },
    {
      image: 'muse-setup.webp',
      title: 'おうちの人とMuseを準備',
      alt: 'Museを準備する3ステップ。アプリを入れるかWebブラウザで開き、Metaのアカウントでログインして、最初のお願いを送ります。',
      note: 'おうちの人の端末でMuseを準備します。開けたら「何ができるか教えて」と送ってみよう。',
      links: [['Museのダウンロード手順', '#muse-download']],
    },
    {
      image: 'make-a-card.webp',
      title: '年賀状を作って動かそう',
      alt: '動く年賀状を作る3ステップ。年賀状に使う写真を選び、チャットに添付して年賀状を作り、できた画像を動かします。',
      note: '写っている人に使っていいか聞いて、写真を選ぼう。Museに写真を添付し、見本帳で選んだプロンプトを貼り付けます。',
      links: [['年賀状のデザインを選ぶ', '#gallery'], ['動画用プロンプトを開く', '#motion']],
    },
    {
      image: 'more-with-muse.webp',
      title: 'Museでほかにできること',
      alt: 'Museの活用例。文章や資料づくり、メールや予定の整理、SNSの発信、調べもの、ミニアプリやサイト作成、決まった時間の実行。',
      note: '調べものをまとめたり、お知らせの文章を作ったり。ほかに何をお願いしたいか、親子で考えてみよう。',
    },
  ];

  const deck = document.querySelector('#deck');
  const track = document.querySelector('#slide-track');
  const slideTitle = document.querySelector('#slide-title');
  const slideNote = document.querySelector('#slide-note');
  const slideLinks = document.querySelector('#slide-links');
  const previous = document.querySelector('#previous');
  const next = document.querySelector('#next');
  const pageCount = document.querySelector('#page-count');
  const picker = document.querySelector('#slide-picker');
  const fullscreen = document.querySelector('#fullscreen');
  const fullscreenStatus = document.querySelector('#fullscreen-status');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let position = 0;
  let slideWidth = track.clientWidth;

  function showSlide(index) {
    position = index;
    const slide = slides[index];
    slideTitle.textContent = slide.title;
    slideNote.textContent = slide.note;
    const links = (slide.links ?? []).map(([label, href]) => {
      const link = document.createElement('a');
      link.className = 'text-link';
      link.href = href;
      link.textContent = label;
      return link;
    });
    slideLinks.replaceChildren(...links);
    slideLinks.hidden = links.length === 0;
    previous.disabled = index === 0;
    next.disabled = index === slides.length - 1;
    pageCount.textContent = (index + 1) + ' / ' + slides.length;
    picker.value = String(index);
    for (const [i, image] of Array.from(track.children).entries()) {
      image.setAttribute('aria-hidden', String(i !== index));
    }
  }

  function scrollToSlide(index, animate = true) {
    if (index < 0 || index >= slides.length) return;
    track.scrollTo({
      left: index * track.clientWidth,
      behavior: animate && !reduceMotion.matches ? 'smooth' : 'auto',
    });
  }

  for (const [index, slide] of slides.entries()) {
    const option = document.createElement('option');
    option.value = String(index);
    option.textContent = (index + 1) + '. ' + slide.title;
    picker.append(option);
    if (index > 0) {
      const image = document.createElement('img');
      image.className = 'slide';
      image.src = slide.image;
      image.alt = slide.alt;
      image.width = 1280;
      image.height = 720;
      image.draggable = false;
      image.loading = 'lazy';
      image.decoding = 'async';
      track.append(image);
    }
  }

  previous.addEventListener('click', () => scrollToSlide(position - 1));
  next.addEventListener('click', () => scrollToSlide(position + 1));
  picker.addEventListener('change', () => scrollToSlide(Number(picker.value), false));
  track.addEventListener('scroll', () => {
    if (!track.clientWidth) return;
    const index = Math.max(0, Math.min(slides.length - 1, Math.round(track.scrollLeft / track.clientWidth)));
    if (index !== position) showSlide(index);
  }, {passive: true});

  new ResizeObserver(() => {
    const width = track.clientWidth;
    if (width && width !== slideWidth) {
      slideWidth = width;
      scrollToSlide(position, false);
    }
  }).observe(track);

  deck.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.target.closest('select, input, textarea, [contenteditable]')) return;
    switch (event.key) {
      case 'ArrowLeft':
        event.preventDefault();
        scrollToSlide(position - 1);
        break;
      case 'ArrowRight':
        event.preventDefault();
        scrollToSlide(position + 1);
        break;
      case 'Home':
        event.preventDefault();
        scrollToSlide(0, false);
        break;
      case 'End':
        event.preventDefault();
        scrollToSlide(slides.length - 1, false);
        break;
    }
  });

  if (document.fullscreenEnabled && deck.requestFullscreen) {
    fullscreen.hidden = false;
    fullscreen.addEventListener('click', async () => {
      try {
        if (document.fullscreenElement) await document.exitFullscreen();
        else await deck.requestFullscreen();
        fullscreenStatus.textContent = '';
      } catch {
        fullscreenStatus.textContent = 'このブラウザでは全画面表示を切り替えられませんでした。';
      }
    });
    document.addEventListener('fullscreenchange', () => {
      const isFullscreen = document.fullscreenElement === deck;
      fullscreen.setAttribute('aria-label', isFullscreen ? '全画面表示を終了' : '全画面で表示');
      fullscreen.querySelector('span').textContent = isFullscreen ? '終了' : '全画面';
    });
  }

  showSlide(0);
  document.querySelector('#deck-controls').hidden = false;
}
