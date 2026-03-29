// company-details.js
const urlParams = new URLSearchParams(window.location.search);
const companyId = urlParams.get('id');

const companies = {
  1: {
    name: "سبا فارما",
    logo: "images/company-logo.png",
    description: "سبا فارما شركة رائدة في مجال الأدوية والمستلزمات الطبية.",
    products: [
      {name: "دواء أ", price: "$50", img: "images/product1.png"},
      {name: "دواء ب", price: "$70", img: "images/product2.png"}
    ]
  },
  2: {
    name: "شركة الجمال",
    logo: "images/company2-logo.png",
    description: "شركة الجمال تقدم منتجات طبيّة عالية الجودة.",
    products: [
      {name: "منتج 1", price: "$30", img: "images/product3.png"},
      {name: "منتج 2", price: "$40", img: "images/product4.png"}
    ]
  }
};

const company = companies[companyId];
if(company){
  document.getElementById("company-logo").src = company.logo;
  document.getElementById("company-name").textContent = company.name;
  document.getElementById("company-description").textContent = company.description;

  const productsContainer = document.getElementById("company-products");
  company.products.forEach(p => {
    const col = document.createElement("div");
    col.className = "col";
    col.innerHTML = `
      <div class="card shadow-sm h-100 text-center">
        <img src="${p.img}" class="card-img-top p-3" alt="${p.name}">
        <div class="card-body">
          <h6>${p.name}</h6>
          <p>${p.price}</p>
          <a href="#" class="btn btn-primary w-100">طلب سريع</a>
        </div>
      </div>
    `;
    productsContainer.appendChild(col);
  });
}