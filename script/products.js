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

fetch('/json/product.json')
  .then(response => response.json())
  .then(list => {
    const pro = document.getElementById("products");
    pro.innerHTML += list.map(i => `
      <div class="col-lg-3 col-md-6">
        ${product(i)}
      </div>
    `)
    .join("");
  });