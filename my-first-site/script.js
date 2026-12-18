
console.log("Hello, world!");
let name = "Dereje";
let age = 20;
console.log(name);
console.log(age);

let greeting = document.querySelector("#greeting");
greeting.textContent = "Hello, I am " + name + "!";
let button = document.querySelector("#greet-btn");
console.log(button);
button.addEventListener("click", function(){
    greeting.textContent = "You clicked the button!";     
});