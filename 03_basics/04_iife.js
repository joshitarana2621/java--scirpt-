//immediately  invoked function expresstion (iife)
//normal ->function fun_name(){ }
//iife  -> (funtion fun_name(){})()
//why-> Avoid polluting the global namespace.,

(function greetings(){
    console.log(`hello`);

})(); //always us semi coloun to end invoked function otherwise sometimeit can show error

((name)=>{
    console.log(`Good morning ${name}`);

})("tarana");