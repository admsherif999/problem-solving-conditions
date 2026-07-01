/* 1- Check if a given number is less than or equal to 100
If number is less than or equal to 100
Console.log number is less than or equal to 100
Else number is greater than 100 */

// var num = +prompt("Enter the Number to check : ");

// if(num <= 100){
//     console.log(" Number is less than or equal to 100 ");
// }else {
//     console.log(" Number is greater than 100 ")
// }

// /* 2- Check the number of characters in text
// If number of characters greater than 100
// Console log the string is long
// Else console log string is short */

// var text = prompt("Enter text to check : ");

// if(text.length > 100){
//     console.log("The string is long !")
// }else{
//     console.log("The string is short !")
// }

/* 3- Password validation
If password equal confirm password
Password is validation else no valied */

// var password = +prompt("Enter the password : ");
// var confirmPassword = +prompt("confirm password : ");

// if (password === confirmPassword) {
//     console.log("Password is valid");
// } else {
//     console.log("Password is not valid");
// }

/* 4- Check the day of the week if saterday
It's weekend else work day */

// var day = prompt("Enter the day : ");

// if(day === "saterday")
// {
//     console.log("It's Weekend")
// }else {
//     console.log("Work day")
// }

/* 5- Check number positive or negative */

// var num = +prompt("Enter the number : ");

// if(num >= 0)
// {
//     console.log("The Number Is Positive")
// }else {
//     console.log("The Number Is negative")
// }

/* 6- Verifying academic grade less than 50 F
Greater 60 it's D 70 C 80 B greater than it A */

// var academicGrade = +prompt("Enter the grade : ");

// if(academicGrade < 0 || academicGrade > 100){
//     console.log("Not allowed! the grade must between 0 to 100")
// }else if (academicGrade >= 80){
//     console.log("A");
// } else if (academicGrade >=70 ){
//     console.log("B");
// }else if (academicGrade >= 60){
//     console.log("C");
// }else if (academicGrade >= 50){
//     console.log("D");
// }else {
//     console.log("F")
// }

/* 7- Check temperature temp greater than 30 it's hot else it's cold */

// var temp = +prompt("Enter the temperature : ");

// if(temp > 30) {
//     console.log("it's hot")
// }else {
//     console.log("it's cold")
// }

/* 8- Checking an odd or even number */

// var evenOddnum = +prompt("Enter the number : ");

// if(evenOddnum %2 === 0){
//     console.log("The Number is even ")
// }else {
//     console.log("The Number is odd ")
// }

var enterUniversity = +prompt("Enter the Age :");

if (enterUniversity > 20) {
    if (enterUniversity % 2 === 0) {
        console.log("Even");
    } else {
        console.log("Odd");
    }

    console.log("You can enter the university");
} else {
    console.log("You can't enter");
}


