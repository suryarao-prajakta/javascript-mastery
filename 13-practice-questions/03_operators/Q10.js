//Q10. Convert total seconds into minutes and remaining seconds 
let totalSeconds = 135; // 135 seconds
let minutes = Math.floor(totalSeconds/60); //Find total full minutes by dividing by 60 and rounding down
let seconds = totalSeconds % 60;

console.log(totalSeconds + " seconds is " + minutes + " minutes and " + seconds + " seconds.")