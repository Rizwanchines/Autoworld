
document.addEventListener("DOMContentLoaded", () => {
    const one = document.getElementById("compare-one");
    const two = document.getElementById("compare-two");
    const out = document.getElementById("compare-output");
    const compareBtn = document.getElementById("compare-btn");

    // Add cars to both dropdowns
    cars.forEach(car => {
        const name = `${car.brand} ${car.model}`;

        one.add(new Option(name, car.id));
        two.add(new Option(name, car.id));
    });

    // Select the second car by default
    if (cars.length > 1) {
        two.selectedIndex = 1;
    }

    // Compare selected vehicles
    compareBtn.addEventListener("click", () => {
        const a = cars.find(car => car.id === Number(one.value));
        const b = cars.find(car => car.id === Number(two.value));

        if (!a || !b) {
            out.innerHTML =
                '<p class="notice">Please select two vehicles.</p>';
            return;
        }

        if (a.id === b.id) {
            out.innerHTML =
                '<p class="notice">Choose two different vehicles to compare.</p>';
            return;
        }

        // Comparison specifications
        const rows = [
            ["Price", pkr(a.price), pkr(b.price)],
            ["Year", a.year, b.year],
            ["Fuel", a.fuel, b.fuel],
            ["Transmission", a.transmission, b.transmission],
            ["Fuel Economy", a.economy, b.economy],
            ["Power", a.power, b.power],
            ["Dealer", a.dealer, b.dealer]
        ];

        // Display comparison table
        out.innerHTML = `
            <div class="compare-title">
                <h2>
                    ${a.brand} ${a.model}
                    <span>VS</span>
                    ${b.brand} ${b.model}
                </h2>
            </div>

            <div class="table-wrap">
                <table class="compare-table">
                    <thead>
                        <tr>
                            <th>Specification</th>
                            <th>${a.brand} ${a.model}</th>
                            <th>${b.brand} ${b.model}</th>
                        </tr>
                    </thead>

                    <tbody>
                        ${rows.map(row => `
                            <tr>
                                ${row.map(value => `
                                    <td>${value}</td>
                                `).join("")}
                            </tr>
                        `).join("")}
                    </tbody>
                </table>
            </div>
        `;
    });
});
