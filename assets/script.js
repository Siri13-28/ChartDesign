async function fetchProducts() {
  const res = await fetch("https://dummyjson.com/products");
  const data = await res.json();
  return data.products;
}

// PIE: Category
function renderCategoryChart(products) {
  const categoryCount = {};
  products.forEach(p => {
    categoryCount[p.category] = (categoryCount[p.category] || 0) + 1;
  });

  new Chart(categoryChart, {
    type: "pie",
    data: {
      labels: Object.keys(categoryCount),
      datasets: [{
        data: Object.values(categoryCount)
      }]
    },
    options: {
      plugins: {
        title: {
          display: true,
          text: "Category Count"
        }
      }
    }
  });
}

// LINE: Discount Percentage
function renderPriceDiscountChart(products) {
  new Chart(priceDiscountChart, {
    type: "line",
    data: {
      labels: products.map(p => p.title),
      datasets: [{
        label: "Discount Percentage (%)",
        data: products.map(p => p.discountPercentage),
        tension: 0.4,
        borderColor: "#2feb25",
        backgroundColor: "#fbff00",
        pointBackgroundColor: "#fbff00",
        pointBorderColor: "#59f551",
        pointRadius: 4,
        borderWidth: 1
      }]
    },
    options: {
      scales: {
        x: {
          title: {
            display: true,
            text: "Product Name"
          }
        },
        y: {
          title: {
            display: true,
            text: "Discount Percentage (%)"
          }
        }
      }
    }
  });
}

// LINE: Rating
function renderRatingChart(products) {
  new Chart(ratingChart, {
    type: "line",
    data: {
      labels: products.map(p => p.title),
      datasets: [{
        label: "Rating",
        data: products.map(p => p.rating),
        tension: 0.4,
        borderColor: "#25dbeb",
        backgroundColor: "#fbff00",
        pointBackgroundColor: "#fbff00",
        pointBorderColor: "#14a8d4",
        pointRadius: 4,
        borderWidth: 1
      }]
    },
    options: {
      scales: {
        x: {
          title: {
            display: true,
            text: "Product Name"
          }
        },
        y: {
          title: {
            display: true,
            text: "Rating Score"
          }
        }
      }
    }
  });
}

// BAR: Stock
function renderStockChart(products) {
  const stockValues = products.map(p => p.stock);

  const barColors = stockValues.map(stock => {
    if (stock < 20) return "#ef4444";
    if (stock < 40) return "#f97316";
    if (stock < 60) return "#eab308";
    if (stock < 80) return "#22c55e";
    return "#3b82f6";
  });

  new Chart(stockChart, {
    type: "bar",
    data: {
      labels: products.map(p => p.title),
      datasets: [{
        label: "Stock Quantity",
        data: stockValues,
        backgroundColor: barColors,
        borderRadius: 6
      }]
    },
    options: {
      scales: {
        x: {
          title: {
            display: true,
            text: "Product Name"
          }
        },
        y: {
          title: {
            display: true,
            text: "Stock Quantity"
          }
        }
      },
      plugins: {
        legend: {
          labels: {
            generateLabels: () => ([
              {
                text: "lower than 20",
                fillStyle: "#ef4444"
              },
              {
                text: "lower than 40",
                fillStyle: "#f97316"
              },
              {
                text: "lower than 60",
                fillStyle: "#eab308"
              },
              {
                text: "lower than 80",
                fillStyle: "#22c55e"
              },
              {
                text: "upper 80",
                fillStyle: "#3b82f6"
              }
            ])
          }
        }
      }
    }
  });
}

// TABLE
function renderTable(products) {
  const tbody = document.getElementById("productTableBody");

  products.forEach(p => {
    tbody.innerHTML += `
      <tr class="odd:bg-gray-100 hover:bg-gray-200">
        <td class="border px-4 py-2">${p.id}</td>
        <td class="border px-4 py-2">${p.title}</td>
        <td class="border px-4 py-2">${p.category}</td>
        <td class="border px-4 py-2">${p.price}</td>
        <td class="border px-4 py-2">${p.discountPercentage}</td>
        <td class="border px-4 py-2">${p.rating}</td>
        <td class="border px-4 py-2">${p.stock}</td>
      </tr>
    `;
  });
}

// INIT
(async () => {
  const products = await fetchProducts();

  renderCategoryChart(products);
  renderPriceDiscountChart(products);
  renderRatingChart(products);
  renderStockChart(products);
  renderTable(products);
})();