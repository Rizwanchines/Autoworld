
document.addEventListener("DOMContentLoaded", () => {

    // Get calculator button
    const calculateBtn = document.getElementById("calculate");

    calculateBtn.addEventListener("click", () => {

        // Get user input values
        const price = Number(
            document.getElementById("vehicle-price").value
        );

        const annual = Number(
            document.getElementById("interest-rate").value
        );

        const years = Number(
            document.getElementById("duration").value
        );

        const result = document.getElementById("finance-result");

        // Validate input values
        if (
            price <= 0 ||
            annual < 0 ||
            years <= 0 ||
            !Number.isFinite(price) ||
            !Number.isFinite(annual) ||
            !Number.isFinite(years)
        ) {
            result.textContent =
                "Enter a valid vehicle price, interest rate and duration.";

            return;
        }




//         Car price = Rs. 5,000,000
//         \[
//             5,000,000 \times 0.60 = 3,000,000
//             \]

// Bank finance karega Rs. 3,000,000.

        // Calculate 60% financing
        const principal = price * 0.60;

        // Convert years into months
        const n = years * 12;

        // Calculate monthly interest rate
        const r = annual / 1200;

        // Calculate monthly installment
        const payment = r === 0
            ? principal / n
            : principal * r / (1 - Math.pow(1 + r, -n));

        // Display finance calculation
        result.innerHTML = `

            <b>
                Estimated monthly installment:
                ${pkr(payment)}
            </b>

            <br>

            Finance amount (60%):
            ${pkr(principal)}

            <br>

            Down payment (40%):
            ${pkr(price * 0.40)}

            <br>

            Duration:
            ${years} years

            <br>

            <small>
                Illustrative estimate only; excludes fees,
                insurance and provider charges.
            </small>

        `;

    });

});
