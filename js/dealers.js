
// AutoWorld - Dealer Information
// Sample dealer records for the academic project

const dealerData = [

    // Honda Dealers
    [
        "Honda",
        "AutoWorld Clifton",
        "Clifton Block 5, Karachi",
        "+92 3323005903"
    ],
    [
        "Honda",
        "AutoWorld PECHS",
        "Shahrah-e-Faisal, Karachi",
        "+92 3323005903"
    ],

    // Toyota Dealer
    [
        "Toyota",
        "AutoWorld Gulberg",
        "Main Boulevard, Lahore",
        "+92 3323005903"
    ],

    // Suzuki Dealer
    [
        "Suzuki",
        "AutoWorld Saddar",
        "Preedy Street, Karachi",
        "+92 3323005903"
    ],

    // Ford Dealer
    [
        "Ford",
        "AutoWorld DHA",
        "Khayaban-e-Ittehad, Karachi",
        "+92 3323005903"
    ],

    // BMW Dealer
    [
        "BMW",
        "AutoWorld Gulberg",
        "MM Alam Road, Lahore",
        "+92 3323005903"
    ],

    // Audi Dealer
    [
        "Audi",
        "AutoWorld Clifton",
        "Clifton, Karachi",
        "+92 3323005903"
    ],

    // Mercedes-Benz Dealer
    [
        "Mercedes-Benz",
        "AutoWorld Clifton",
        "Clifton, Karachi",
        "+92 3323005903"
    ],

    // Kia Dealer
    [
        "Kia",
        "AutoWorld DHA",
        "DHA Phase 6, Karachi",
        "+92 3323005903"
    ],

    // Hyundai Dealer
    [
        "Hyundai",
        "AutoWorld Gulberg",
        "Gulberg, Lahore",
        "+92 3323005903"
    ],

    // MG Dealer
    [
        "MG",
        "AutoWorld Clifton",
        "Clifton, Karachi",
        "+92 3323005903"
    ]

];



// Display and Filter Dealer Information

document.addEventListener("DOMContentLoaded", () => {

    const filter = document.getElementById("dealer-filter");
    const list = document.getElementById("dealer-list");

    // Stop if required HTML elements are missing
    if (!filter || !list) return;

    // Display dealer cards
    function draw() {

        const rows = dealerData.filter(dealer => {
            return !filter.value || dealer[0] === filter.value;
        });

        list.innerHTML = rows.map(dealer => `

            <article class="info-card dealer-card">

                <p class="eyebrow">
                    ${dealer[0]} AUTHORISED BRAND DESK
                </p>

                <h2>
                    ${dealer[1]}
                </h2>

                <p>
                    ⌖ ${dealer[2]}
                </p>

                <p>
                    ☎ ${dealer[3]}
                </p>

                <a class="text-link" href="contact.html">
                    Contact showroom ↗
                </a>

            </article>

        `).join("");

    }

    // Listen for brand filter changes
    filter.addEventListener("change", draw);

    // Display all dealers initially
    draw();

});
