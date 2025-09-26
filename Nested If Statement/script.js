let score;

score = window.prompt("Enter Score:");
    if (score >= 90) {
        console.log("Excellent");
    } else if (score >= 80) {
        console.log("Good");
    } else if (score >= 70) {
        console.log("Fair");
    } else {
        console.log("Failed");
    }