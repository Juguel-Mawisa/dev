let age = 18;
let country = "RDC";
let texte;
// if (age >= 18 && country === "RDC") {
//     texte = "You are eligible to vote.";
// } else {
//     texte = "You are not eligible to vote.";
// }
// console.log(texte);
if(age >= 18) {
    if(country === "RDC") {
        texte = "You are eligible to vote.";
    }else{
        texte = "You are not eligible to vote.";
    }
}
console.log(texte);
