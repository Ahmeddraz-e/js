




// EXAMPLE 1

// var number = +prompt("enter your number");
// console.log(number);






// example 2

// var number = +prompt("enter your number")
// if (number%3==0 && number%4==0){
//     console.log("yes")
// }else{
//     console.log("no")
// }






// example 3

// var num1 = +prompt("enter your frist number")
// var num2 = +prompt("enter your second number")
// if (num1>num2){
//     console.log(num1)
// }else{
//     console.log(num2)
// }









// example 4

// var num = +prompt("enter your number")
// if (num<0){
//     console.log("negative")
// }else (num>0)
// console.log("positive")







// example 5

// var num1 = +prompt("enter your frist number")
// var num2 = +prompt("enter your second number")
// var num3 = +prompt("enter your third number")
// if (num1>num2 && num1>num3){
//     console.log('max element ='+ num1)
// }else if (num2>num1 && num2>num3){
//     console.log( 'max element ='+num2)
// }else{
//     console.log( 'max element ='+num3)
// }

// if (num1<num2 && num1<num3){
//     console.log('min element ='+ num1)
// }else if (num2<num1 && num2<num3){
//     console.log( 'min element ='+num2)
// }else{
//     console.log( 'min element ='+num3)
// }







// example 6

// var num = +prompt("enter your number")
// if (num%2==0){
//     console.log("even")
// }else{
//     console.log("odd")
// }








// example 7 

// var char = prompt("enter your character")
// if (char=='a' || char=='e' || char=='i' || char=='o' || char=='u'){
//     console.log("vowel")
// }else{
//     console.log("consonant")
// }







// example 8

// var x = +prompt("Enter your number");
// for (var i = 1; i <= x; i++) {
//     console.log(i);
// }








// example 9

// var x = +prompt("Enter your number");
// for (var y = 1; y <= 12; y++) {
//     console.log(x);
//     x += 5;
// }






// example 10

// let num = +prompt("Enter a number:");
// for (let i = 2; i <= num; i += 2) {
//     console.log(i);
// }






// example 11

// let base = +prompt("Enter base:");
// let power = +prompt("Enter exponent:");
// console.log(base ** power);









// example 12

// let total = 0;
// for (let i = 1; i <= 5; i++) {
//     total += +prompt(`Enter mark ${i}:`);
// }
// let avg = total / 5;
// let percentage = (total / 500) * 100;
// console.log("Total marks =", total);
// console.log("Average marks =", avg);
// console.log("Percentage =", percentage);






// example 13

// let month = +prompt("Enter month number (1-12):");

// if (month == 1 || month == 3 || month == 5 || month == 7 || month == 8 || month == 10 || month == 12) {
//     console.log("31 days");
// } else if (month == 4 || month == 6 || month == 9 || month == 11) {
//     console.log("30 days");
// } else if (month == 2) {
//     console.log("29 days");
// } else {
//     console.log("Invalid month");
// }









// example 14

// let marks = 0;
// marks += +prompt("Enter Physics mark:");
// marks += +prompt("Enter Chemistry mark:");
// marks += +prompt("Enter Biology mark:");
// marks += +prompt("Enter Mathematics mark:");
// marks += +prompt("Enter Computer mark:");

// let perc = (marks / 500) * 100;
// let grade = '';

// if (perc >= 90) grade = 'A';
// else if (perc >= 80) grade = 'B';
// else if (perc >= 70) grade = 'C';
// else if (perc >= 60) grade = 'D';
// else if (perc >= 40) grade = 'E';
// else grade = 'F';

// console.log("Percentage =", perc + "%");
// console.log("Grade =", grade);









// example 15 

// let month2 = +prompt("Enter month number (1-12):");

// switch (month2) {
//     case 1: case 3: case 5: case 7: case 8: case 10: case 12:
//         console.log("31 days");
//         break;
//     case 4: case 6: case 9: case 11:
//         console.log("30 days");
//         break;
//     case 2:
//         console.log("29 days");
//         break;
//     default:
//         console.log("Invalid month");
// }







// example 16

// let char = prompt("Enter a character:");

// switch (char) {
//     case 'a':
//     case 'A':
//     case 'e':
//     case 'E':
//     case 'i':
//     case 'I':
//     case 'o':
//     case 'O':
//     case 'u':
//     case 'U':
//         console.log("vowel");
//         break;
//     default:
//         console.log("consonant");
// }







// example 17

// let n1 = +prompt("Enter first number:");
// let n2 = +prompt("Enter second number:");

// switch (true) {
//     case (n1 > n2):
//         console.log(n1);
//         break;
//     case (n2 > n1):
//         console.log(n2);
//         break;
//     default:
//         console.log("Numbers are equal");
// }








// example 18

// let num = +prompt("Enter a number:");

// switch (num % 2) {
//     case 0:
//         console.log("even");
//         break;
//     case 1:
//         console.log("odd");
//         break;
// }





// example 19

// let num = +prompt("Enter a number:");

// switch (true) {
//     case (num > 0):
//         console.log("positive");
//         break;
//     case (num < 0):
//         console.log("negative");
//         break;
//     case (num == 0):
//         console.log("zero");
//         break;
// }






// example 20

// let numA = +prompt("Enter first number:");
// let operator = prompt("Enter operator (+, -, *, /):");
// let numB = +prompt("Enter second number:");

// switch (operator) {
//     case '+':
//         console.log(numA + numB);
//         break;
//     case '-':
//         console.log(numA - numB);
//         break;
//     case '*':
//         console.log(numA * numB);
//         break;
//     case '/':
//         if (numB !== 0) {
//             console.log(numA / numB);
//         } else {
//             console.log("Error: Division by zero");
//         }
//         break;
//     default:
//         console.log("Invalid operator");
// }




