let myForm = document.getElementById("my-form");
let message = document.getElementById("message");

myForm.onsubmit = function (event) {
  event.preventDefault(); // STOP page refresh

  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;
  let role = document.getElementById("role").value;

  // VALIDATION
  if (name === "") {
    message.innerHTML = "Full name is required";
    return;
  }

  if (email === "") {
    message.innerHTML = "Email is required";
    return;
  }

  if (password === "") {
    message.innerHTML = "Password is required";
    return;
  }

  if (role === "") {
    message.innerHTML = "Please select a role";
    return;
  }

  // CREATE USER OBJECT
  let user = {
    name,
    email,
    password,
    role,
    isLoggedIn: false
  };

  localStorage.setItem("quikmekUser", JSON.stringify(user));

  message.innerHTML = "Signup successful!";
  myForm.reset(); 
};





/** 
  alert("Signup successful! Please login.");
  window.location.href = "login.html";*/

//Constructor Function//
function User (username, userage){

    this.username = username;
    this.userage = userage;
    this.isLoggedIn = false;

}

//Constructor Function// 
let user1 = new User("Edoja", 27);
let user2 = new User("Gideon", 30);

let content = document.getElementById("content");
let button = document.getElementById("show-more");

function setUpEvents () {
    button.onclick = function () {

    if (content.className == "open") {
        content.className = "";
        button.innerHTML = "Show More";
    } else {
        content.className = "open";
        button.innerHTML = "Show Less";
    }
};

}

window.onload = function (){
    setUpEvents();
}; 




/** 
var myAge=25;

if (myAge >=16 && myAge <=25) {

    document.write("You are eligible for the event!");
}
else{

    document.write("Don't bother showing up nigga!");  
}

function getAverage(a,b,c,d,e){
    var average = (a+b+c+d+e)/5;
    console.log(average);
    return average;
}

var myresult = getAverage(10,20,30,40,50);
console.log("the average is " + myresult);

let myString = "Why you need these services";

console.log(myString);
*/


