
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
let themeButton = document.querySelector("#theme-btn");
themeButton.addEventListener("click", function(){
    document.body.classList.toggle("dark");

       if (document.body.classList.contains("dark")) {
          themeButton.textContent = "Light mode";
          localStorage.setItem("theme", "dark");
       } else {
        themeButton.textContent = "Dark mode";
        localStorage.setItem("theme", "light");
       };
    });
let savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark"){
   document.body.classList.add("dark");
   themeButton.textContent = "Light mode"
}
let nameInput = document.querySelector("#name-input");
let helloButton = document.querySelector("#hello-btn");
let helloMessage = document.querySelector("#hello-message");

console.log(nameInput);
console.log(helloButton);
console.log(helloMessage);

helloButton.addEventListener("click", function(){
   let typedName = nameInput.value;
   if (typedName === ""){
      helloMessage.textContent = "Please type your name first.";
   }  else {
   helloMessage.textContent = "Hello," + typedName + "!";}
});

let skills = ["HTML", "CSS", "JavaScript", "Python", "C++", "Git"];
let skillsList = document.querySelector("#skills-list");
for (let skill of skills){
   let item = document.createElement("li");
   item.textContent = skill;
   skillsList.appendChild(item);
}
