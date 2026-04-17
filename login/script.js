const username = document.getElementById("username");
const password = document.getElementById("password");
const submitBtn = document.getElementById("sub");
const clearBtn = document.getElementById("cls");


submitBtn.addEventListener("click", function () {
    let user = username.value;
    let pass = password.value;

    if (user === "" || pass === "") {
        alert("Please fill all fields");
    } else {
        alert("Login successful");
        console.log("Username:", user);
        console.log("Password:", pass);
    }
});


clearBtn.addEventListener("click", function () {
    username.value = "";
    password.value = "";
});