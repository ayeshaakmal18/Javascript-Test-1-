                               /// Q:no:1 ///

// var num1=+prompt("enter no 1",2)
// var num2=+prompt("enter no 2",2)

// var sum= num1+num2
// var sub=num1-num2
// var mul=num1*num2
// var div=num1/num2

// document.writeln(`The sum of ${num1} and ${num2} is ${sum} <br>`)
// document.writeln(`The sub of ${num1} and ${num2} is ${sub} <br>`)
// document.writeln(`The mul of ${num1} and ${num2} is ${mul} <br>`)
// document.writeln(`The div of ${num1} and ${num2} is ${div}`)


                        //////////////////////////////////////////

                             /// Q:no:2 ///


// var num=+prompt("enter a number")
// if(num%2==0){
//     document.writeln("The given no is an even no")
// }
// else{
//     document.writeln("The given no is an odd no")
// }


                        //////////////////////////////////////////

                              /// Q:no:3 ///
                        
// var age=+prompt("enter your age")
// if(age>=18){
//     document.writeln("you are eligible to vote")
// }
// else{
//     document.writeln("you are not eligible to vote")
// }


                        //////////////////////////////////////////

                              /// Q:no:4 ///

// var numbers = [10, 20, 30, 40, 50];
// var sum = 0;
// for (var i = 0; i < numbers.length; i++) {
//     sum = sum + numbers[i];
// }
// document.writeln("Total Sum is:", sum);


                        //////////////////////////////////////////

                              /// Q:no:5 ///

// var word=prompt("enter any word to check palindrome")
// var cleanword=word.toLowerCase()
// var reversed=cleanword.split('').reverse().join('')
// if(cleanword==reversed){
//     document.writeln(`${reversed} the enter word is palindrome`)
// }
// else{
//     document.writeln(`${reversed} the enter word is not a palindrome`)
// }


                        //////////////////////////////////////////

                              /// Q:no:6 ///

// function largestno(a,b,c){
//    if(a>b&&b>c){
//     return a;
//    }
//    else if(b>a&&b>c){
//     return b;
//    }
//    else if(c>a&&c>b){
//     return c;
//    }
// }
// document.writeln(`the largest no is ${largestno(10,20,30)}`)

                        //////////////////////////////////////////

                              /// Q:no:7 ///
// for(var i=0;i<=20;i+=2){
//     document.writeln(`${i} <br>`)
// }

                        //////////////////////////////////////////

                              /// Q:no:8 ///
                              
// var num=+prompt("enter a no for factorial");
// var fact=1;
// for(var i=1;i<=num;i++){
//     fact=fact*i
// }
// document.writeln(`the factorial of the ${num} is ${fact}`)

                        //////////////////////////////////////////

                              /// Q:no:9 ///

// var names = ["Ali", "Sara", "Ahmed", "Zain", "Sana"];
// for (var i = names.length - 1; i >= 0; i--) {
//     document.writeln(names[i]);
// }

                        //////////////////////////////////////////

                              /// Q:no:10 ///

// var password = prompt("Enter your password:");

// if (password.length < 8) {
//     document.writeln("Weak Password");
// } else {
//     document.writeln("Strong Password");
// }