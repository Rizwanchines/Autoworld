document.addEventListener("DOMContentLoaded", () => {
    const grid = document.getElementById("catalogue-cars");
    const search = document.getElementById("search-input");
    const brand = document.getElementById("brand-filter");
    const price = document.getElementById("price-filter");
    const sort = document.getElementById("sort-filter");
    const count = document.getElementById("result-count");

    // Load unique car brands into the dropdown
    [...new Set(cars.map(car => car.brand))]
        .sort()
        .forEach(brandName => {
            brand.add(new Option(brandName, brandName));
        });

    // Filter and display cars
    function render() {
        let list = cars.filter(car => {
            const matchesSearch =
                `${car.brand} ${car.model}`
                    .toLowerCase()
                    .includes(search.value.toLowerCase());

            const matchesBrand =
                !brand.value || car.brand === brand.value;

            const matchesPrice =
                !price.value || car.price <= Number(price.value);

            return matchesSearch && matchesBrand && matchesPrice;
        });

        // Sort cars by price
        if (sort.value === "low") {
            list.sort((a, b) => a.price - b.price);
        }

        if (sort.value === "high") {
            list.sort((a, b) => b.price - a.price);
        }

        // Update vehicle count
        count.textContent =
            `Showing ${list.length} of ${cars.length} vehicles`;

        // Display car cards
        grid.innerHTML = list.length
            ? list.map(carCard).join("")
            : '<p class="empty">No vehicles match your search.</p>';
    }

    // Listen for filter changes
    [search, brand, price, sort].forEach(element => {
        element.addEventListener("input", render);
        element.addEventListener("change", render);
    });

    // Initial display
    render();
});