const photos = [
  {
    number: '01',
    caption: '个人照片占位：后续替换为你的真实照片',
  },
  {
    number: '02',
    caption: '学习、项目、生活照片都可以放在这里',
  },
  {
    number: '03',
    caption: '也可以换成家教场景或技术项目截图',
  },
];

let currentPhoto = 0;

const initial = document.querySelector('[data-photo-initial]');
const caption = document.querySelector('[data-photo-caption]');
const buttons = document.querySelectorAll('[data-carousel]');

function renderPhoto() {
  const photo = photos[currentPhoto];
  initial.textContent = photo.number;
  caption.textContent = photo.caption;
}

buttons.forEach((button) => {
  button.addEventListener('click', () => {
    const direction = button.dataset.carousel === 'next' ? 1 : -1;
    currentPhoto = (currentPhoto + direction + photos.length) % photos.length;
    renderPhoto();
  });
});

renderPhoto();
