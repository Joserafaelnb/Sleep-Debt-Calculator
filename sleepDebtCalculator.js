
function getActualSleepHours() {
    return 8 + 8 + 8 + 8 + 8 + 8 + 8;
}

function getIdealSleepHours(idealPerNight = 8) {
    return idealPerNight * 7;
}

function calculateSleepDebt() {
    const actualSleepHours = getActualSleepHours();
    const idealSleepHours = getIdealSleepHours(8);

    if (actualSleepHours === idealSleepHours) {
        console.log("The user got the perfect amount of sleep.");
    } else if (actualSleepHours > idealSleepHours) {
        console.log("The user got more sleep than needed.");
        console.log(`You slept ${actualSleepHours - idealSleepHours} hours extra this week.`);
    } else {
        console.log("The user should get some rest.");
        console.log(`You slept ${idealSleepHours - actualSleepHours} hours less this week.`);
    }
}

calculateSleepDebt();