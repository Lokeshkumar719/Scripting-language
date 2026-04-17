function isValidEmail(email){
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isStrongPassword(password){
  return password.length >= 6;
}

const loginForm = document.getElementById("loginForm");

if(loginForm){
  loginForm.addEventListener("submit", function(e){
    e.preventDefault();

    let email = document.getElementById("loginEmail").value;
    let password = document.getElementById("loginPassword").value;

    let valid = true;

    if(!isValidEmail(email)){
      document.getElementById("loginEmailError").innerText = "Invalid email";
      valid = false;
    } else {
      document.getElementById("loginEmailError").innerText = "";
    }

    if(password === ""){
      document.getElementById("loginPasswordError").innerText = "Password required";
      valid = false;
    } else {
      document.getElementById("loginPasswordError").innerText = "";
    }

    if(valid){
      alert("Login Successful!");
    }
  });
}


const signupForm = document.getElementById("signupForm");
if(signupForm){
  signupForm.addEventListener("submit", function(e){
    e.preventDefault();

    let email = document.getElementById("signupEmail").value;
    let password = document.getElementById("signupPassword").value;
    let confirm = document.getElementById("confirmPassword").value;

    let valid = true;

    if(!isValidEmail(email)){
      document.getElementById("signupEmailError").innerText = "Invalid email";
      valid = false;
    } else {
      document.getElementById("signupEmailError").innerText = "";
    }

    if(!isStrongPassword(password)){
      document.getElementById("signupPasswordError").innerText = "Min 6 characters required";
      valid = false;
    } else {
      document.getElementById("signupPasswordError").innerText = "";
    }

    if(password !== confirm){
      document.getElementById("confirmPasswordError").innerText = "Passwords do not match";
      valid = false;
    } else {
      document.getElementById("confirmPasswordError").innerText = "";
    }

    if(valid){
      alert("Signup Successful!");
    }
  });
}