//for

 for (let i= 0; i < 10; i++) {
     const element = i;
     if(element == 5)
     {
         console.log("5 is good number");
     }
     console.log(i);
 }

//table print
//nested for loops
 for (let i = 1; i <= 10; i++) {
      console.log(`outer loop value: ${i}`)
     for (let j = 1; j <= 10; j++) {
        
         console.log(i + '*' + j + '=' + i*j)
     }    
 }

 let arr = [1,2,3];
 for (let i = 0; i < arr.length; i++) {
     const element = arr[i];
     console.log(element);
     if(i+1 == arr.length)
     {
          console.log(arr.length);
     }
 }

 //break and continue 

//when loop reaches to break condition it will exit loop
for (let i = 0; i <10; i++) {
    if(i == 5)
    {
        console.log("5 detected");
        break;
    }
    console.log(`value of i is ${i}`);    
}

 //when loop reaches to continue it will skip current iteration and continue the loop
for (let i = 0; i <10; i++) {
    if(i == 5)
    {
        console.log("5 detected");
        continue;
    }
    console.log(`value of i is ${i}`);    
}