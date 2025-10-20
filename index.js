const btn = document.getElementById('pressMe');
const beep = document.getElementById('beep');

const images = [
  "https://i.pinimg.com/736x/cc/af/28/ccaf287456e2dc49a77c41d4a293621f.jpg",
  "https://i.pinimg.com/736x/de/c4/fa/dec4fa296c0e540b86b8760c31863f7e.jpg",
  "https://i.pinimg.com/1200x/18/3b/fd/183bfde6c7746fd63c5da56cb2a14d85.jpg",
  "https://i.pinimg.com/736x/d7/12/30/d71230d58b0890f264f92d2b3a8c1a17.jpg"
];

btn.onclick = () => {
  beep.time = 0;
  beep.play();


  for (let i = 0; i < 20; i++) {
    const img = document.createElement('img');
    img.src = images[Math.floor(Math.random() * images.length)];
    img.className = 'anime1fixatnou';
    img.style.position = 'fixed';
    img.style.left = Math.random() * window.innerWidth + 'px';
    img.style.top = Math.random() * window.innerHeight + 'px';
    img.style.width = 100 + Math.random() * 150 + 'px';
    img.style.transform = `rotate(${(Math.random() - 0.5) * 60}deg)`;
    img.style.filter = `hue-rotate(${Math.random() * 360}deg)`;
    img.style.transition = 'all 0.3s ease';
    document.body.appendChild(img);

   
    setTimeout(() => {
      img.style.top = window.innerHeight + 'px';
      img.style.opacity = '0';
    }, 500 + Math.random() * 1000);

    setTimeout(() => img.remove(), 3000);
  }

  // aici e un fel de screen shake pentru classicness
  document.body.style.transform = `rotate(${(Math.random() - 0.5) * 4}deg) scale(${1 + Math.random() * 0.1})`;
  setTimeout(() => document.body.style.transform = 'none', 200);
};
