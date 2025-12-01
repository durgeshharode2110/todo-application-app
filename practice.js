
function displayGreeting(dispalyName){
    console.log('hello')
    dispalyName();
    console.log("good");

}
displayGreeting(function(){console.log('Rahul')})