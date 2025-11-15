
onload = () => {
  const c = setTimeout(() => {
    document.body.classList.remove("not-loaded");

    const titles = ('I LOVE U').split('')
    const titleElement = document.getElementById('title');
    let index = 0;

    function appendTitle() {
      if (index < titles.length) {
        titleElement.innerHTML += titles[index];
        index++;
        setTimeout(appendTitle, 300); // 1000ms delay
      }
    }

    appendTitle();

    clearTimeout(c);
  }, 1000);
};

function createShootingStar() {
    const container = document.getElementById("shooting-stars-container");
    const star = document.createElement("div");
    star.classList.add("shooting-star");

    // ukuran normal
    let size = Math.random() * 5 + 10; // 10–15px

    // 1 dari 6 muncul super besar (30–45px)
    if (Math.random() < 0.16) {
        size = Math.random() * 15 + 30;
    }

    star.style.width = size + "px";
    star.style.height = size + "px";

    // posisi random di atas layar
    const startX = Math.random() * window.innerWidth;
    const startY = Math.random() * (window.innerHeight * 0.3);

    star.style.left = startX + "px";
    star.style.top = startY + "px";

    // durasi random (lebih cepat kalau kecil, lebih lambat kalau besar)
    const duration = size > 25 ? (Math.random() * 0.6 + 1.2) : (Math.random() * 0.6 + 0.6);

    star.style.animation = `shooting ${duration}s linear forwards`;

    container.appendChild(star);

    // hapus setelah animasi selesai
    setTimeout(() => star.remove(), duration * 1000);
}

// banyak bintang (tiap 60ms)
setInterval(createShootingStar, 60);