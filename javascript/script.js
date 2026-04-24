function validateForm(){

    // let name = document.getElementById("name");
    let email = document.getElementById("email");
    let password = document.getElementById("password");

    // let nameError = document.getElementById("nameError");
    let emailError = document.getElementById("emailError");
    let passError = document.getElementById("passError");

    let valid = true;

    // Name
    // if(name.value === ""){
    //     nameError.innerText = "Enter your name . . .!";
    //     nameError.classList.add("show");

    //     name.classList.add("input-error");
    //     name.classList.remove("input-success");

    //     valid = false;
    // }else{
    //     nameError.innerText = "";
    //     name.classList.remove("input-error");
    //     name.classList.add("input-success");
    // }

    // Email
    if(!email.value.includes("@")){
        emailError.innerText = "Invalid email . . . . .!";
        emailError.classList.add("show");

        email.classList.add("input-error");
        email.classList.remove("input-success");

        valid = false;
    }else{
        emailError.innerText = "";
        email.classList.remove("input-error");
        email.classList.add("input-success");
    }

    // Password
    if(password.value.length < 6){
        passError.innerText = " Min 6 characters . . . . .!";
        passError.classList.add("show");

        password.classList.add("input-error");
        password.classList.remove("input-success");

        valid = false;
    }else{
        passError.innerText = "";
        password.classList.remove("input-error");
        password.classList.add("input-success");
    }

    if(valid){
        alert("✅ Success!");
    }
}


function registerValidation(){

    let name = document.getElementById("name");
    let email = document.getElementById("email");
    let number = document.getElementById("number");
    let password = document.getElementById("password");
    let confirmPassword = document.getElementById("confirmPassword");

    let nameError = document.getElementById("nameError");
    let emailError = document.getElementById("emailError");
    let numberError = document.getElementById("numberError");
    let passError = document.getElementById("passError");
    let confirmPasswordError = document.getElementById("confirmPasswordError");

    let valid = true;

    // Name
    if(name.value === ""){
        nameError.innerText = "Enter your name . . .!";
        nameError.classList.add("show");

        name.classList.add("input-error");
        name.classList.remove("input-success");

        valid = false;
    }else{
        nameError.innerText = "";
        name.classList.remove("input-error");
        name.classList.add("input-success");
    }

    // Email
    if(email.value ==""){
        emailError.innerHTML="Enter Your Email . . . .! ";
        emailError.classList.add("show");
    }
    else if(!email.value.includes("@")){
        emailError.innerText = "Invalid email . . . . .!";
        emailError.classList.add("show");

        email.classList.add("input-error");
        email.classList.remove("input-success");

        valid = false;
    }else{
        emailError.innerText = "";
        email.classList.remove("input-error");
        email.classList.add("input-success");
    }

    // Password
    if(password.value.length < 6){
        passError.innerText = " Min 6 characters . . . . .!";
        passError.classList.add("show");

        password.classList.add("input-error");
        password.classList.remove("input-success");

        valid = false;
    }else{
        passError.innerText = "";
        password.classList.remove("input-error");
        password.classList.add("input-success");
    }
     // Number
    if(number.value === ""){
        numberError.innerText = "Enter Phone name . . .!";
        numberError.classList.add("show");

        number.classList.add("input-error");
        number.classList.remove("input-success");

        valid = false;
    }else{
        numberError.innerText = "";
        number.classList.remove("input-error");
        number.classList.add("input-success");
    }
      // confirmPassword
    if(confirmPassword.value == ""){
        confirmPasswordError.innerText = "Enter confirm Password . . .!";
        confirmPasswordError.classList.add("show");

        confirmPassword.classList.add("input-error");
        confirmPassword.classList.remove("input-success");

        valid = false;
    }else{
        confirmPasswordError.innerText = "";
        confirmPassword.classList.remove("input-error");
        confirmPassword.classList.add("input-success");
    }
    if(valid){
        alert("✅ Success!");
    }
}