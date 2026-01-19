fetch("https://fakestoreapi.com/products")
  .then(res => res.json())
  .then(products => {
    const grid = document.getElementById("productGrid");

    products.forEach(product => {
      const originalPrice = Math.round(product.price * 1.6);
      const discount = Math.round(
        ((originalPrice - product.price) / originalPrice) * 100
      );

      const card = document.createElement("div");
      card.className = "product-card";

      card.innerHTML = `
        <img src="${product.image}" alt="${product.title}">
        <div class="product-title">${product.title}</div>
        <div>
          <span class="price">₹${product.price}</span>
          <span class="original-price">₹${originalPrice}</span>
          <span class="discount">${discount}% off</span>
        </div>
        <div class="rating">
          ${product.rating.rate} ★
        </div>
        
      `;

      grid.appendChild(card);
    });
  })
  .catch(err => console.error(err));
