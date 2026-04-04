function login() {
  const correctUsername = "ayokorede072@gmail.com";
  const correctPassword = "Hotecake2@";

  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;

  if (username === correctUsername && password === correctPassword) {
    document.getElementById("message").innerText = "Access Granted";
  } else {
    document.getElementById("message").innerText = "Invalid Credentials ";
  }
  

  if (username === correctP)
}

let age = window.prompt("How old are you ?");
age = Number(age);
age+=1;

console.log(age, typeof age);

