const productGrid = document.getElementById('productGrid');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const dynamicCategories = document.getElementById('dynamicCategories');

let products = [];
let availableCategories = new Set();

async function fetchProducts() {
  try {
    const response = await fetch('https://prime-rig.vercel.app/api/products');
    const data = await response.json();
    products = data.products || [];
    
    // Extract unique categories
    products.forEach(p => {
      if (p.categories && p.categories.name) {
        availableCategories.add(p.categories.name);
      }
    });

    renderCategoryFilters();
    renderProducts(products);
  } catch (error) {
    console.error('Error fetching products:', error);
    if (productGrid) {
        productGrid.innerHTML = '<div class="no-results" style="display:block;">Error loading equipment catalog. Please try again later.</div>';
    }
  }
}

function renderCategoryFilters() {
  if (!dynamicCategories) return;
  dynamicCategories.innerHTML = '';
  
  Array.from(availableCategories).sort().forEach(category => {
    const label = document.createElement('label');
    label.className = 'filter-option';
    label.innerHTML = `<input type="checkbox" class="category-filter" value="${category}"> ${category}`;
    dynamicCategories.appendChild(label);
  });

  // Re-attach event listeners to new checkboxes
  const categoryFilters = document.querySelectorAll('.category-filter');
  categoryFilters.forEach(cb => cb.addEventListener('change', filterProducts));
}

function formatPrice(amount) {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    minimumFractionDigits: 0
  }).format(amount);
}

function renderProducts(filteredProducts) {
  if (!productGrid) return;
  productGrid.innerHTML = '';

  if (filteredProducts.length === 0) {
    productGrid.innerHTML = '<div class="no-results" style="display:block;">No equipment found matching your criteria.</div>';
    return;
  }

  filteredProducts.forEach((product, index) => {
    const card = document.createElement('div');
    card.className = 'product-card fade-up is-visible';
    card.style.animationDelay = `${(index % 10) * 0.1}s`;

    const categoryName = product.categories && product.categories.name ? product.categories.name : 'General';
    const imageUrl = product.image_url || 'https://images.unsplash.com/photo-1581092335397-9583eb92d232?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80';
    const priceText = product.price ? formatPrice(product.price) : 'Price on request';

    card.innerHTML = `
      <div class="product-img" style="background-image: url('${imageUrl}')">
        <!-- Optional compliance badge could go here -->
      </div>
      <div class="product-content">
        <div class="product-category">${categoryName}</div>
        <h3 class="product-title">${product.name}</h3>
        <p class="product-spec">${product.description || ''}</p>
        <p class="product-spec" style="font-weight: bold; color: var(--color-primary);">${priceText}</p>
        <div class="product-actions">
          <button class="btn btn-primary" onclick="window.location.href='quote.html?ref=${encodeURIComponent(product.name)}'">Request Quote</button>
        </div>
      </div>
    `;
    productGrid.appendChild(card);
  });
}

function filterProducts() {
  const searchTerm = searchInput ? searchInput.value.toLowerCase() : '';
  
  const categoryFilters = document.querySelectorAll('.category-filter');
  const activeCategories = Array.from(categoryFilters)
    .filter(cb => cb.checked)
    .map(cb => cb.value);

  const filtered = products.filter(product => {
    const titleMatch = product.name ? product.name.toLowerCase().includes(searchTerm) : false;
    const descMatch = product.description ? product.description.toLowerCase().includes(searchTerm) : false;
    const matchesSearch = titleMatch || descMatch;
    
    const catName = product.categories && product.categories.name ? product.categories.name : 'General';
    const matchesCategory = activeCategories.length === 0 || activeCategories.includes(catName);

    return matchesSearch && matchesCategory;
  });

  renderProducts(filtered);
}

// Event Listeners
if (searchInput) {
  searchInput.addEventListener('keyup', filterProducts);
}
if (searchBtn) {
  searchBtn.addEventListener('click', filterProducts);
}

// Initial fetch
document.addEventListener("DOMContentLoaded", () => {
  fetchProducts();
});
