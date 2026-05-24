// const array = [1, 2, 3, 4, 5];
// let result = 0;
// for (let i = 0; i < array.length; i++) {
//     result += array[i];
//   console.log(result);
// }

// const array = [1, 2, 3, 4, 5];
// let result = 0;
// let i = 0;
// do{
//     result += array[i];
//     i++
//     console.log(result);
// }
// while (result < 15);

const array = [1, 2, 3, 4, 5];
sum = 0;
moyenne = 0;

for(let i = 0; i < array.length; i++){
    sum += array[i];
}
moyenne = sum / array.length;
console.log( moyenne);
