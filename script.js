import data from "./data.js"
console.log(1);

console.log(data[0].Skin_type);

document.getElementById("skincare-form").addEventListener("submit", function (event) {
    event.preventDefault();
  
    const skinType = document.getElementById("skin-type").value.toLowerCase();
    const concerns = document.getElementById("concerns").value.toLowerCase();
  
    const resultsDiv = document.getElementById("results");
    resultsDiv.style.display = "block";
    // Filter the products based on skin type and concerns
    const filteredProducts = data.filter((product) => {
      return (
        product.Skin_type?.toLowerCase()?.includes(skinType) &&
        product.Concern?.toLowerCase()?.includes(concerns)
      );
    });
  
    if (filteredProducts.length === 0) {
      resultsDiv.innerHTML = "<p>No products match your preferences. Try different filters.</p>";
      return;
    }
  
    // Display the recommendations
    const productHTML = filteredProducts
      .map((product) => {
        return `
          <div class="product-card">
            <h2>${product.Product}</h2>
            <img src="${product.product_pic}" alt="${product.Product}" width="150">
            <p><b>Concern:</b> ${product.Concern}</p>
            <p><b><a href="${product.product_url}" target="_blank">Buy Now</a></b></p>
          </div>
        `;
      })
      .join("");
  
    resultsDiv.innerHTML = `
      <h2>Recommended Products:</h2>
      ${productHTML}
    `;
  });
  