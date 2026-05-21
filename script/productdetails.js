const params = new URLSearchParams(window.location.search);
const productId = params.get("id");
const productDetails = document.getElementById("product-details");
fetch('/json/product.json')
  .then(response => response.json())
  .then(products => {
    console.log(products);
      const product = products.find(p => p.id === productId);
      if (product) {
          productDetails.innerHTML += `
          <div class=" navgitorlink">
          <a href="/pages/home.html">Home</a>
          <i class="fa-solid fa-chevron-right"></i>
          <span>${product.title}</span>
           </div>
           <div class="row">
          <div class="col-lg-1">
           <img src="${product.imgUrl}" alt="${product.title}" width="90%" class="mt-3">
           <img src="${product.imgUrl3}" alt="${product.title}" width="90%" class="mt-3">
          </div>
           <div class="col-lg-4">
           <img src="${product.imgUrl}" alt="${product.title}" width="100%">
           </div>
           <div class="col-lg-5">
           <h4 class="fw-bold">${product.title}</h4>
           <p>Price: &#8364;${product.price}</p>
           <div class="linehr"></div>
           <p>${product.des || 'No description available.'}</p>
           </div>
           </div>
           <div class="col-lg-2"></div>
           </div>
          `;
      } else {
          productDetails.innerHTML = '<p>Product not found.</p>';
      }
  });