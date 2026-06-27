import { callBackend } from "../utils.js";

document.getElementById("register").addEventListener("click", createUser);
document.getElementById("reset").addEventListener("click", clearForm);

function clearForm() {
    document.querySelector("form").reset();
    console.log("Form reset.")
}

function validatePswd(password, confirmPassword) {
    if (password != "" && (password !== confirmPassword)) {
        alert("Not same passwords!");
        throw Error("Not same passwords!")
    }
}

function createUser() {
    let form = document.querySelector("form");
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }
    let formData = new FormData(form);
    let jsonObject = Object.fromEntries(formData.entries());
    console.log("Entered with: ", jsonObject);
    validatePswd(jsonObject.password, jsonObject.confirmPassword);

    delete jsonObject.confirmPassword;
    let jsonRequest = JSON.stringify(jsonObject);

    const response = callBackend("http://localhost:8080/register", jsonRequest).then(data => {
        console.log("Successful Registration: ", data);
        window.location.href = "../login/login.html";
    });

}
