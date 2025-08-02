/***

// Free Drinks
//     - Burger more than 500tk: free Coke
//     - Else Coke: 30tk
// **/

const burgerPrice = 600; 
if (burgerPrice > 500) {
    console.log("give him free coke")
}
else {
    console.log("you can buy coke at taka 30")
}

// ternary operators
burgerPrice > 500 ? console.log("give him free coke") : console.log("you can buy coke at taka 30");

/*** 

BMI Calculator and Health Category

Create a JavaScript program that calculates the Body Mass Index (BMI) and assigns a health category based on the BMI value. Use nested if-else statements to determine the health category.

    - Calculate BMI using the formula: BMI = weight (kg) / (height (m))^2
    - BMI < 18.5, you are underweight.
    - BMI >= 18.5 and BMI <=24.9, you are normal.
    - BMI >=25 and BMI <= 29.9, you are overweight.
    - Otherwise, you are obese.

*/
// let weight, height, BMI
//  weight= 60 ;
// weight=70;
// height= 1.75;
//  BMI= weight  / (height )^2
//  console.log(BMI);
BMI = 22;
if (BMI < 18.5) {
    console.log("you are underweight")
}
else if (BMI >= 18.5 && BMI <= 24.9) {
    console.log("you are normal")

}
else if (BMI >= 24.9 && BMI <= 29.9) {
    console.log("you are overweight")

}
else {
    console.log("you are obese")
}

/***

Grade Calculator

Create a simple JavaScript program that takes a student's score as input and returns their corresponding grade based on the following grading scale:

   A: 90-100
   B: 80-89
   C: 70-79
   D: 60-69
   F: 0-59

***/

// const num=75;
const num = 87;

if (num >= 90 && num <= 100) {
    console.log("Grade A")
}
else if (num >= 80 && num <= 89) {
    console.log("Grade B")

}
else if (num >= 70 && num <= 79) {
    console.log("Grade C")

}
else if (num >= 60 && num <= 69) {
    console.log("Grade D")

}
else{ 
    console.log("Grade F")

}


/***

if you get more then 80 then inside your friend score. 
    If your friend get more than 80. then go for a lunch. 
    if your friend get below 80 but greater than or equal 60 then tell your friend, good luck next time. 
    if your friend get less than 60 but more than or equal to 40 then, keep your friend's message unseen.
    if your friend get less than 40, block your friend
if you get less than 80 go to home and sleep and act sad

Note: 
use nested if-else-if-else
*/
const num3=89
number=45;
if(num3>80){
    if(number>80){
        console.log("go for a lunch")
    }
    else{
        if (number<80 || number>=60){
        console.log("tell your friend, good luck next time")
         }
         else{
             if(number<60 || number>=40){
            console.log("keep your friend's message unseen")
              }
              else{
                if(number<40){
                console.log("block your friend")
                }

              }

         }

    }
}
else{
    console.log("go to home and sleep and act sad")
}


/***

you have two numbers in two variables, called: num1, num2

now declare a variable called result. 
if num1 is bigger than num2 then result will be double of num1. if not, then the value of the variable result will be the sum of num1 and num2.

write a simple if-else. 

also, write it using ternary operator.

 */

let num1, num2,result
// num1=12
// num2=10
num1=9
num2=10


if(num1>num2){
    result=num1*2
    console.log(result);
}
else{
    result=num1+num2;
    console.log(result)
}


// ternary
result = num1>num2 ? num1*2 : num1+num2;


// ternary
   num1>num2 ? result=num1*2
    (console.log(result)):
           result=num1+num2;
    (console.log(result))




    /***

Ticket fare Calculator
    - Children (age < 10): free
    - Students get a 50% discount
    - Senior citizens (age >= 60) gets a 15% Discount
    - Otherwise Regular ticket fare 800 tk
*/

const age=61;
const ticketPrice= 800;
if(age<10){
    console.log("ticket free")
}
else if (age>10 && age<25){
    const discount= ticketPrice *.5
    const cost=ticketPrice-discount
    console.log(cost)

}
else if (age>=60){
    const discount= ticketPrice *.15
    const cost=ticketPrice-discount
    console.log(cost)

}
else{
    console.log("Regular ticket fare 800 tk")
}


