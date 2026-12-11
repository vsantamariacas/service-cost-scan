
// Connect to the HTML questionnaire

const form = document.getElementById("scan-form");

form.addEventListener("submit", function (event) {

    // Prevent the page from reloading

    event.preventDefault();


    // 1. Read user inputs

    const area = Number(document.getElementById("area").value);

    const households = Number(document.getElementById("households").value);

    const frequency = Number(document.getElementById("frequency").value);

    const charge = Number(document.getElementById("charge").value);


    // 2. Define illustrative model assumptions

    const cleaningRate = 0.25;
    const weeksPerMonth = 52 / 12;
    const margin = 0.20;


    // 3. Calculate the estimated monthly cost

    const estimate = (
        area * cleaningRate * frequency * weeksPerMonth
    ) / households;


    // 4. Calculate the illustrative cost range

    const lowerBound = estimate * (1 - margin);
    const upperBound = estimate * (1 + margin);


    // 5. Compare the current charge with the estimate

    let assessment;
    let recommendation;

    if (charge > upperBound) {

        assessment = "Your charge is above the illustrative benchmark.";

        recommendation = "Review the service cost statement and supporting invoices. Discuss any differences with the other party.";

    } else if (charge < lowerBound) {

        assessment = "Your charge is below the illustrative benchmark.";

        recommendation = "Review the services provided and check whether the costs have been allocated correctly.";

    } else {

        assessment = "Your charge is within the illustrative benchmark.";

        recommendation = "Your charge is consistent with this fictional example. Actual expenses and applicable rules should still be checked.";

    }


    // 6. Display the results

    document.getElementById("current-charge").textContent =
        "€" + charge.toFixed(2);

    document.getElementById("estimated-cost").textContent =
        "€" + estimate.toFixed(2);

    document.getElementById("estimated-range").textContent =
        "€" + lowerBound.toFixed(2) +
        " - €" + upperBound.toFixed(2);

    document.getElementById("assessment").textContent =
        assessment;

    document.getElementById("recommendation").textContent =
        recommendation;

    
// Visualise the cost comparison

const scaleMax = Math.ceil(
    Math.max(charge, upperBound) * 1.25 / 10
) * 10;

const rangeStart = (lowerBound / scaleMax) * 100;

const rangeWidth =
    ((upperBound - lowerBound) / scaleMax) * 100;

const chargePosition = (charge / scaleMax) * 100;


// Update the comparison chart

document.getElementById("benchmark-range").style.left =
    rangeStart + "%";

document.getElementById("benchmark-range").style.width =
    rangeWidth + "%";

document.getElementById("charge-marker").style.left =
    chargePosition + "%";

document.getElementById("scale-max").textContent =
    "€" + scaleMax;


// Change the assessment colour

const assessmentBox = document.getElementById("assessment");

assessmentBox.classList.remove("above", "within", "below");

if (charge > upperBound) {
    assessmentBox.classList.add("above");
} else if (charge < lowerBound) {
    assessmentBox.classList.add("below");
} else {
    assessmentBox.classList.add("within");
}


    // 7. Make the results section visible

    const results = document.getElementById("results");

    results.hidden = false;

    results.scrollIntoView({ behavior: "smooth" });

});


// Hide outdated results when the user changes an answer

form.addEventListener("input", function () {

    document.getElementById("results").hidden = true;

});
