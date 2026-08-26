//Q8. check pass/fail based on marks

let marks = 97.98;

if (marks < 0 || marks > 100) {
  console.log("Invalid marks");
}else if(marks >= 80) {
    console.log("A grade") 
}else if (marks >= 70) {
    console.log("B grade")
}else if (marks >= 50){
    console.log("C grade")
}else if (marks >= 35){
    console.log("D grade")
}else{
    console.log("Fail")
}