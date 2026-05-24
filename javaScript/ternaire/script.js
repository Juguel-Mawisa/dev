// let age = 18;
// let texte = (age >= 18) ? "You are eligible to vote." : "You are not eligible to vote.";
// let price = 100;
// let isMember = true;
// let discount = isMember ? 0.1 : 0;
// let finalPrice = price * (1 - discount);
// console.log(finalPrice);


const responseTimes = [100, 200, 150, 300];

// function countResponseTimeRegressions(responseTimes) {
//     // Write your code here
//     let result = 0
//     for(let i = 0; i < responseTimes.length; i++){
//         if(i != 0 && responseTimes[i-1] < responseTimes[i]){
//             result = i++
//         }
    
//     }
//     console.log(result);
    
//     return result
// }

function countResponseTimeRegressions(responseTimes){
    if (responseTimes.length <= 1) return 0;

  let compteur = 0;
  let somme = responseTimes[0]; 

  for (let i = 1; i < responseTimes.length; i++) {
    const moyennePrecedents = somme/ i;

    if (responseTimes[i] > moyennePrecedents) {
      compteur++;
    }

    somme += responseTimes[i];
  }

  return compteur;
}
 
   const ar = [120, 150, 130, 160, 140];
   function sum(arr) {
    let total = 0;
    for (let i = 0; i < arr.length; i++) {
      total += arr[i];
    }  
      return total;
   }

   const a = [5, 6, 7];
   const b = [3, 6, 10];

   function compareTriplets(a, b) {
   let scoreAlice = 0;
   let scoreBob = 0;
   for(let i=0; i < a.length; i++){
    if( a[i] > b[i]){
        scoreAlice++
    }else if (a[i] < b[i]){
        scoreBob++
    }
   }
   return[scoreAlice, scoreBob]
}