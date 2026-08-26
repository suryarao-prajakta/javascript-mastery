//Q6. check leap year

function isLeapYear(year){
    if (year % 400 === 0) {
        // Divisible by 400 -> Always a leap year
        return true;
    }else if (year % 100 === 0){
        // Divisible by 100 (and not 400) -> Not a leap year
        return false;
    }else if (year % 4 === 0) {
        // Divisible by 4 (and not 100) -> Leap year
        return true;
    }else {
        // All other years -> Not a leap year
        return false;
    }
}

console.log(isLeapYear(2024));
console.log(isLeapYear(1900));
console.log(isLeapYear(2000));
console.log(isLeapYear(2026));
