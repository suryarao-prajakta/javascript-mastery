//Q7. Check vowel or consonant

let word = "P";
let vowel = ["a", "e", "i", "o", "u"];

// Convert to lowercase to handle uppercase inputs like "A" or "E"
if (vowel.includes(word.toLocaleLowerCase())) {
    console.log(`${word} is vowel`);
}else {
    console.log(`${word} is consonant`)
}