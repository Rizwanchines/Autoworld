
// ==========================================
// AutoWorld - Vehicle Data
// Ten sample vehicles for the academic project
// Prices, specifications and dealer data are illustrative.
// Verify all information before real-world use.
// ==========================================

const cars = [

    // 1. Honda Accord
    {
        id: 1,
        brand: "Honda",
        model: "Accord 1.5 Turbo",
        year: 2023,
        price: 11500000,
        fuel: "Petrol",
        transmission: "CVT",
        economy: "12–14 km/l",
        power: "192 hp",
        dealer: "AutoWorld Clifton",
        city: "Karachi",
          image: "./images/Civic Oriel.jpeg",
        features: [
            "Turbocharged engine",
            "Leather interior",
            "Honda Sensing-style safety features"
        ],
        description: "A refined executive sedan with a spacious cabin, smooth performance and modern comfort."
    },

    // 2. Toyota Corolla
    {
        id: 2,
        brand: "Toyota",
        model: "Corolla Altis Grande",
        year: 2024,
        price: 8500000,
        fuel: "Petrol",
        transmission: "CVT",
        economy: "12–14 km/l",
        power: "138 hp",
        dealer: "AutoWorld Gulberg",
        city: "Lahore",
        image: "./images/CorollaAltisGrande.jpeg",
        features: [
            "Smart entry",
            "Cruise control",
            "Spacious cabin"
        ],
        description: "A dependable sedan with practical comfort, easy ownership and a strong everyday character."
    },

    // 3. Suzuki Wagon R
    {
        id: 3,
        brand: "Suzuki",
        model: "Wagon R VXL",
        year: 2023,
        price: 3200000,
        fuel: "Petrol",
        transmission: "Manual",
        economy: "14–16 km/l",
        power: "67 hp",
        dealer: "AutoWorld Saddar",
        city: "Karachi",
  image: "./images/Wagon R VXL.avif",     
     features: [
            "Tall cabin design",
            "Compact city footprint",
            "Practical boot space"
        ],
        description: "A compact city car with an upright cabin and practical everyday usability."
    },

    // 4. Honda Civic
    {
        id: 4,
        brand: "Honda",
        model: "Civic Oriel",
        year: 2024,
        price: 9200000,
        fuel: "Petrol",
        transmission: "CVT",
        economy: "11–14 km/l",
        power: "127 hp",
        dealer: "AutoWorld PECHS",
        city: "Karachi",
         image: "./images/Civic Oriel.avif",    
        features: [
            "Modern infotainment",
            "Rear camera",
            "Comfortable seating"
        ],
        description: "A stylish sedan offering a balanced mix of comfort, technology and responsive driving."
    },

    // 5. Kia Sportage
    {
        id: 5,
        brand: "Kia",
        model: "Sportage AWD",
        year: 2023,
        price: 9800000,
        fuel: "Petrol",
        transmission: "Automatic",
        economy: "9–12 km/l",
        power: "155 hp",
        dealer: "AutoWorld DHA",
        city: "Karachi",
 image: "./images/Sportage AWD.jpeg ",  
         features: [
            "All-wheel drive",
            "Panoramic roof",
            "Multiple drive modes"
        ],
        description: "A versatile SUV with a confident stance, generous cabin space and useful technology."
    },

    // 6. Hyundai Tucson
    {
        id: 6,
        brand: "Hyundai",
        model: "Tucson GLS",
        year: 2024,
        price: 10300000,
        fuel: "Petrol",
        transmission: "Automatic",
        economy: "10–12 km/l",
        power: "155 hp",
        dealer: "AutoWorld Gulberg",
        city: "Lahore",
 image: "./images/Tucson GLS.jpeg",  
         features: [
            "Dual-zone climate control",
            "Smart safety systems",
            "Spacious luggage area"
        ],
        description: "A modern family SUV with comfort-focused features and a practical interior."
    },

    // 7. MG HS
    {
        id: 7,
        brand: "MG",
        model: "HS Essence",
        year: 2023,
        price: 8900000,
        fuel: "Petrol",
        transmission: "DCT",
        economy: "10–12 km/l",
        power: "160 hp",
        dealer: "AutoWorld Clifton",
        city: "Karachi",
image: "./images/HS Essence.jpeg",  
        features: [
            "Panoramic sunroof",
            "Digital display",
            "Premium cabin"
        ],
        description: "A feature-rich crossover with a premium feel and an expressive exterior design."
    },

    // 8. Ford Mustang
    {
        id: 8,
        brand: "Ford",
        model: "Mustang EcoBoost",
        year: 2022,
        price: 16500000,
        fuel: "Petrol",
        transmission: "Automatic",
        economy: "8–11 km/l",
        power: "310 hp",
        dealer: "AutoWorld DHA",
        city: "Karachi",
image: "./images/Mustang EcoBoost.avif",        
  features: [
            "Turbocharged performance",
            "Sport seats",
            "Selectable drive modes"
        ],
        description: "An iconic performance coupe with bold styling and an engaging driving character."
    },

    // 9. BMW 3 Series
    {
        id: 9,
        brand: "BMW",
        model: "3 Series 330i",
        year: 2022,
        price: 18500000,
        fuel: "Petrol",
        transmission: "Automatic",
        economy: "11–14 km/l",
        power: "255 hp",
        dealer: "AutoWorld Gulberg",
        city: "Lahore",
image: "./images/3 Series 330i.avif",
            features: [
            "Sport automatic transmission",
            "Driver assistance",
            "Premium interior"
        ],
        description: "A premium sports sedan combining performance, comfort and sophisticated technology."
    },

    // 10. Mercedes-Benz C-Class
    {
        id: 10,
        brand: "Mercedes-Benz",
        model: "C-Class C200",
        year: 2022,
        price: 19500000,
        fuel: "Petrol",
        transmission: "Automatic",
        economy: "12–15 km/l",
        power: "204 hp",
        dealer: "AutoWorld Clifton",
        city: "Karachi",
image: "./images/C-Class C200.avif",        features: [
            "Luxury interior",
            "Advanced infotainment",
            "Driver assistance"
        ],
        description: "An elegant luxury sedan with a refined cabin, modern technology and smooth road manners."
    }

];


// ==========================================
// Format vehicle prices in Pakistani Rupees
// ==========================================

function pkr(amount) {
    return "PKR " + Number(amount).toLocaleString("en-PK");
}


// ==========================================
// Generate reusable vehicle card HTML
// ==========================================

function carCard(car) {

    return `
        <article class="car-card">

            <a class="car-image"
               href="car-details.html?id=${car.id}">

                <img
                    src="${car.image}"
                    alt="${car.brand} ${car.model}"
                    loading="lazy"
                >

                <span class="image-tag">
                    ${car.year}
                </span>

            </a>

            <div class="car-card-content">

                <p class="car-brand">
                    ${car.brand}
                </p>

                <h3>
                    ${car.model}
                </h3>

                <p class="price">
                    ${pkr(car.price)}
                </p>

                <div class="car-card-foot">

                    <span>
                        ${car.transmission} · ${car.fuel}
                    </span>

                    <a
                        href="car-details.html?id=${car.id}"
                        aria-label="View ${car.model} details"
                    >
                        Details ↗
                    </a>

                </div>

            </div>

        </article>
    `;
}
