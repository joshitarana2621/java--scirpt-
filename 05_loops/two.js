//while
let index = 0;
while (index<10) {
    console.log(index);
    index = index+2;    
}

let myarr = ["one","two", "three"]
let i =0;
while (i<myarr.length) {
    console.log(myarr[i]);
    i = i+1;   
}

//do-while -> when you want that loop executes at least once condition get checked in last
let score = 0;
do {
    console.log(score);
    score++;
    
} while (score <10);