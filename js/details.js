
document.addEventListener("DOMContentLoaded", () => {

    // Get vehicle ID from URL
    const id = Number(
        new URLSearchParams(location.search).get("id")
    );

    // Find selected vehicle
    const car = cars.find(vehicle => vehicle.id === id) || cars[0];

    // Get HTML container
    const root = document.getElementById("car-detail");

    // Stop if the container is missing
    if (!root) return;

    // Update browser tab title
    document.title = `${car.brand} ${car.model} | AutoWorld`;

    // Display vehicle details
    root.innerHTML = `

        <p class="eyebrow">
            VEHICLE DETAILS · ${car.year}
        </p>

        <div class="detail-layout">

            <!-- Vehicle Image -->
            <img
                class="detail-photo"
                src="${car.image}"
                alt="${car.brand} ${car.model}"
            >

            <div>

                <!-- Vehicle Information -->
                <p class="car-brand">
                    ${car.brand}
                </p>

                <h1>
                    ${car.model}
                </h1>

                <p class="price detail-price">
                    ${pkr(car.price)}
                </p>

                <p>
                    ${car.description}
                </p>

                <!-- Vehicle Specifications -->
                <div class="spec-grid">

                    ${
                        [
                            ["Year", car.year],
                            ["Fuel", car.fuel],
                            ["Transmission", car.transmission],
                            ["Economy", car.economy],
                            ["Power", car.power],
                            ["Dealer", car.dealer + " · " + car.city]
                        ].map(specification => `
                            <div>
                                <small>${specification[0]}</small>
                                <b>${specification[1]}</b>
                            </div>
                        `).join("")
                    }

                </div>

                <!-- Vehicle Features -->
                <h3>
                    Key Features
                </h3>

                <ul class="feature-list">

                    ${
                        car.features.map(feature => `
                            <li>${feature}</li>
                        `).join("")
                    }

                </ul>

                <!-- Enquiry Button -->
                <a class="btn" href="contact.html">
                    Enquire about this vehicle ↗
                </a>

            </div>

        </div>
    `;
});
