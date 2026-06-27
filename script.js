const input = prompt("Enter test scores separated by commas:");

if (input === null || input.trim() === "") {
    alert("No scores were entered.");
} 
else {
    // Convert the input into an array of numbers
    const scores = getScores(input);

    // Display the results in an alert
    alert(
        "Scores: " + scores.join(", ") +
        "\nLow Score: " + getLowScore(scores) +
        "\nHigh Score: " + getHighScore(scores) +
        "\nAverage Score: " + getAverage(scores)
    );
}

function getScores(input) {
    return input.split(",").map(Number);
}

// Returns the lowest score
function getLowScore(scores) {
    return Math.min(...scores);
}

// Returns the highest score
function getHighScore(scores) {
    return Math.max(...scores);
}

function getAverage(scores) {
    let total = 0;

    for (let score of scores) {
        total += score;
    }

    return (total / scores.length).toFixed(1);
}