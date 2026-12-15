// control flow-> which code should execute, when it should execute, and how many times it should execute.
//why we need -> - If the username and password are correct → Login successful.
// - If the password is incorrect → Show an error.
// - If the user is not registered → Ask them to register.
// Mainly it divides into 3 -> 1. sequential statement , 2. conditional , 3. loop

// =====================================if and else====================================

// < , >,<=,>=,==,===,!==
//const temp = 43;
//if (temp > 50) {
//    console.log("temp greater than 50")
//}
//else {
//    console.log("temp less than 50")
//}

//const score = 100;
//if (score > 50) {
//    let power = "fly"
//    console.log(`user power: ${power}`)
//}
// console.log(`user power: ${power}`) here if is block scope therefor power cant be used outside if block

//======================== nested if ==============================================================================

//const balance = 1000;
//if (balance < 500) {
//    console.log("less than 500")
//} else if (balance < 750) {
//    console.log("less than 750")
//} else if (balance < 900) {
//    console.log("less than 900")
//} else {
//    console.log("less than 1200")
//}

//=============================practice problem =======================================

const productStock = 10;
const isLoggedIn = true;
const paymentSelected = true;
const isPremium = true;
const orderAmount = 2000;
const hasCoupon = true;
if (productStock > 0) {
    console.log("Product is available");
}
if (isLoggedIn) {
    console.log("User is logged in");

    if (paymentSelected) {
    console.log("Payment succesful");
    }
}  

if (isPremium) {
    console.log("Premium discount applied");
} 
 if (orderAmount > 1000) {
    console.log("Free delivery available");
} 
 if (hasCoupon) {
    console.log("Coupon discount applied");
}

console.log("Order placed successfully");