/* =========================================================
 *  SỬA NỘI DUNG Ở ĐÂY (không cần đụng phần code bên dưới)
 * ========================================================= */
const CONFIG = {
  title: 'Chúc Mừng Sinh Nhật Mẹ!',

  message:
    'Chúc Mẹ luôn luôn có nhiều sức khỏe và luôn luôn vui vẻ\n' +
    'và mãi xinh đẹp như những bông hoa.\n' +
    'Cảm ơn Mẹ vì đã luôn yêu thương con.\n' +
    'Con yêu Mẹ nhiều lắm!',

  // Ảnh đặt trong thư mục images/. Chú thích hiện dưới mỗi ảnh.
  photos: [
    { src: 'images/anh1.jpg', caption: 'Mẹ đẹp rạng rỡ bên hoa' },
    { src: 'images/anh2.jpg', caption: 'Ngày vui của con, có Mẹ bên cạnh' },
    { src: 'images/anh3.jpg', caption: 'Nụ cười hiền của Mẹ' },
  ],

  ending:
    'Mẹ là món quà tuyệt vời nhất\n' +
    'mà con có được trong đời.\n' +
    'Sinh nhật thật hạnh phúc nhé Mẹ!',

  signature: '— Con của Mẹ ♥',

  typeSpeed: 105, // mili-giây cho mỗi chữ (lớn hơn = chậm hơn)
};

/* ========================================================= */

const $ = (id) => document.getElementById(id);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Viết chữ ra dần dần. Dùng Array.from + NFC để chữ tiếng Việt có dấu không bị vỡ.
async function typeText(el, text, speed) {
  const chars = Array.from(text.normalize('NFC'));
  el.textContent = '';
  el.classList.add('typing');
  for (const ch of chars) {
    el.textContent += ch;
    let delay = speed;
    if (ch === '\n' || ch === '.' || ch === '!' || ch === ',') delay = speed * 5;
    await sleep(delay);
  }
  el.classList.remove('typing');
}

// Tim rơi
function dropHearts(count, spread = 4000) {
  const box = $('hearts');
  const symbols = ['♥', '❤', '✿', '♥'];
  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      const h = document.createElement('span');
      h.className = 'heart';
      h.textContent = symbols[Math.floor(Math.random() * symbols.length)];
      h.style.left = Math.random() * 100 + 'vw';
      h.style.fontSize = 16 + Math.random() * 22 + 'px';
      h.style.animationDuration = 4 + Math.random() * 4 + 's';
      h.style.color = Math.random() > 0.5 ? '#ff6b8b' : '#ffb3c6';
      box.appendChild(h);
      h.addEventListener('animationend', () => h.remove());
    }, Math.random() * spread);
  }
}

function buildGallery() {
  const gallery = $('gallery');
  gallery.innerHTML = '';
  CONFIG.photos.forEach((p) => {
    const fig = document.createElement('figure');
    fig.className = 'photo-card reveal';
    const img = document.createElement('img');
    img.src = p.src;
    img.alt = p.caption;
    img.loading = 'lazy';
    img.onerror = () => fig.remove(); // ảnh thiếu thì tự ẩn
    const cap = document.createElement('figcaption');
    cap.textContent = p.caption;
    fig.append(img, cap);
    gallery.appendChild(fig);
  });
}

// Ảnh/đoạn kết hiện dần khi mẹ cuộn tới
let observer;
function setupReveal() {
  if (observer) observer.disconnect();
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          dropHearts(6, 1500);
          observer.unobserve(e.target);
        }
      });
    },
    { threshold: 0.25 }
  );
  document.querySelectorAll('.reveal').forEach((el) => {
    el.classList.remove('visible');
    observer.observe(el);
  });
}

// Nhạc nền
function playMusic() {
  const music = $('bgMusic');
  music.play()
    .then(() => { $('musicBtn').textContent = '🔊'; $('musicBtn').classList.add('playing'); })
    .catch(() => { $('musicBtn').textContent = '🔇'; });
}
function toggleMusic() {
  const music = $('bgMusic');
  if (music.paused) {
    playMusic();
  } else {
    music.pause();
    $('musicBtn').textContent = '🔇';
    $('musicBtn').classList.remove('playing');
  }
}

async function start() {
  const intro = $('intro');
  const music = $('bgMusic');

  // Nhạc chỉ phát được sau khi người dùng chạm (quy định của điện thoại)
  music.volume = 0.7;
  playMusic();
  $('musicBtn').classList.remove('hidden');

  intro.classList.add('fade-out');
  await sleep(600);
  intro.classList.add('hidden');
  $('main').classList.remove('hidden');
  window.scrollTo(0, 0);

  buildGallery();
  $('endingText').textContent = CONFIG.ending;
  $('signature').textContent = CONFIG.signature;
  setupReveal();

  dropHearts(40);
  await typeText($('typeTitle'), CONFIG.title, CONFIG.typeSpeed);
  await sleep(400);
  await typeText($('typeMessage'), CONFIG.message, CONFIG.typeSpeed * 0.7);
  $('scrollHint').classList.add('show');
  dropHearts(25);
}

function replay() {
  $('scrollHint').classList.remove('show');
  $('typeTitle').textContent = '';
  $('typeMessage').textContent = '';
  $('bgMusic').currentTime = 0;
  playMusic();
  window.scrollTo({ top: 0, behavior: 'smooth' });
  setTimeout(async () => {
    setupReveal();
    dropHearts(40);
    await typeText($('typeTitle'), CONFIG.title, CONFIG.typeSpeed);
    await sleep(400);
    await typeText($('typeMessage'), CONFIG.message, CONFIG.typeSpeed * 0.7);
    $('scrollHint').classList.add('show');
  }, 700);
}

let started = false;
$('openBtn').addEventListener('click', () => {
  if (started) return;
  started = true;
  start();
});
$('replayBtn').addEventListener('click', replay);
$('musicBtn').addEventListener('click', toggleMusic);
