const main = document.getElementById("main");
const crsr = document.getElementById("cursor");

const arr = [
    "https://i.pinimg.com/736x/a0/14/17/a01417ddd23c220cc46a40cf0de5a219.jpg",
    "https://i.pinimg.com/1200x/9f/08/88/9f08887cf7012ee4d9e703b81835992f.jpg",
    "https://i.pinimg.com/1200x/39/bb/41/39bb4178b8463f239a5ed9835e3bd2c4.jpg",
    "https://i.pinimg.com/736x/66/83/f2/6683f222bbd4cc772b4ef95e63e6f049.jpg",
    "https://i.pinimg.com/736x/c6/a5/ec/c6a5eca3841eb03f281e938e153f766f.jpg",
    "https://i.pinimg.com/736x/ee/6c/7f/ee6c7f2c5e1f461d6eca6edb21e94119.jpg",
    "https://i.pinimg.com/736x/e2/4d/87/e24d87fb81d697ca940698f8dd89e326.jpg"
];

let s = "";

for (let i = 0; i < 65; i++) {
    let r = Math.floor(Math.random() * arr.length);
    s += `<div class="card"><img src="${arr[r]}" loading="lazy"></div>`;
}

main.innerHTML = s;

main.addEventListener("mousemove", function (dets) {
    crsr.style.left = dets.clientX + "px";
    crsr.style.top = dets.clientY + "px";
});