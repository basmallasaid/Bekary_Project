const product = (i) => `
  <div class="cardproduct">
    <div class="cardimg">
      <img src="${i.imgUrl}" alt="${i.title}" onclick="window.location.href='/pages/productdetails.html?id=${i.id}'">
    </div>
    <div class="text-start mt-3 cotentlistbest">
      <p>${i.title}</p>
      <p class="price">&#8364;${i.price}</p>
    </div>
    <div class="divbar">
      <div class="top-bar">
        <i class="fa-regular fa-heart"></i>
        <span class="divider"></span>
        <i class="fa-solid fa-magnifying-glass" onclick="window.location.href='/pages/productdetails.html?id=${i.id}'"></i>
      </div>
    </div>
  </div>
`;
const item = document.getElementById("carditem");
const slider = document.getElementById("slider");
fetch('/json/product.json')
  .then(response => response.json())
  .then(list => {
    item.innerHTML += list
      .filter(i => i.type === "best")
      .map(i => `
        <div class="col-lg-3 col-md-6">
          ${product(i)}
        </div>
      `)
      .join("");

    slider.innerHTML += list.map(i => product(i)).join("");
  });

const prev = document.getElementById("prev");
const next = document.getElementById("next");
let index = 0;
function moveSlider() {
  slider.style.transform = `translateX(-${index * 25}%)`;
}
prev.onclick = () => {
  if (index > 0) {
    index--;
    moveSlider();
  }
};
next.onclick = () => {
  if (index < slider.children.length - 4) {
    index++;
    moveSlider();
  }
};
let autoSlide = setInterval(() => {
  index++;
  if (index >= slider.children.length - 4) {
    index = 0;
  }
  moveSlider();
}, 4000);