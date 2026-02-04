function register() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const confirm_password = document.getElementById("confirmpassword").value;

    if ((username == "geraldpalcon") && (password == "102704") && (confirm_password == "102704")) {
        alert("Register successful");
    }
    
    else {
    alert(" Your username or password is Incorrect");
    }
}