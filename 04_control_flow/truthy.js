//falsy values => false , 0 , -0, BigInt 0n,"", NULL,undefined , NaN
//Truthy values => "0",'false'," ",[],{},funtion(){}

//const userEmail = [];
//if (userEmail) {
//    console.log("Got user email");
//}
//else {
//    console.log("please write email!");
//}
// if(userEmail.length == 0)
// {
//     console.log("Array is Empty");
// }

//const emptyObj = {}
//if(Object.keys(emptyObj).length === 0){
//    console.log("Object is empty");
//}

// false == 0 true
// false == ' ' true
// 0 == ' ' true

//Nullish Colescing Operater (??) => The nullish coalescing operator (??) is a logical operator in JavaScript  that returns its right-hand side value when its left-hand side is null or undefined, 
// and otherwise returns its left-hand side value 

//let val1;
//val1 = null; here in output it will show null
//val1 = 20 ?? 10 ; here in gets value 20
//val1 = null ?? 10 ; here in gets value 10
//val1 = undefined ?? 10 ; here in gets value 10
//val1 = null ?? 10 ?? 15; here in gets value 10 
//console.log(val1);

//Terniary operaters => condition ? if true then this get implement : else this

(5>10)?console.log(" 5 is greater than 10"):console.log("5 is less than 10");