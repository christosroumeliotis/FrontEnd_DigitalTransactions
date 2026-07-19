import { callBackendWithCreds } from "../utils.js";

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

async function createUser() {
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

    try {
        const response = await callBackendWithCreds("http://localhost:8080/register", jsonRequest, "POST", false)
        if (response.ok) {
            console.log("Successful Registration");
            window.location.href = "../login/login.html";
        }

    } catch (error) {
        console.error("Error during registration:", error);
        alert("Error during registration: " + error.message);
    }

}
