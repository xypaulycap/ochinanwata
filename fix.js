const fs = require('fs');
let c = fs.readFileSync('c:\\Users\\HP\\Desktop\\Eze\\ochinanwata\\catalog.html', 'utf8');

const marker = '<!-- Inline CTA Section -->';
const layout = `  <!-- Catalog Layout -->
  <section class="container">
    <div class="catalog-layout">
      <!-- Sidebar Filters -->
      <aside class="sidebar fade-up">
        <div class="filter-group" id="categoryFiltersContainer">
          <h3>Filter by Category</h3>
          <div id="dynamicCategories">
            <!-- Categories will be injected by JavaScript -->
          </div>
        </div>
      </aside>

      <!-- Products Grid -->
      <main class="product-grid" id="productGrid">
        <!-- Products will be injected by JavaScript -->
      </main>
    </div>
  </section>

  `;

if (!c.includes('id="productGrid"')) {
  // Insert the layout right before the CTA section
  c = c.replace(marker, layout + marker);
  
  // There is an extra closing div in catalog-header section right now:
  //     </div>
  //     </div>
  //   </section>
  // Let's fix that too
  c = c.replace(/    <\/div>\s*<\/div>\s*<\/section>/, '    </div>\n  </section>');
  
  fs.writeFileSync('c:\\Users\\HP\\Desktop\\Eze\\ochinanwata\\catalog.html', c);
  console.log('Fixed catalog.html');
} else {
  console.log('Already fixed');
}
