import { callBackend } from "../utils.js";

document.querySelector("button").addEventListener("click", login);

function login() {
    let form = document.querySelector("form");
    let formData = new FormData(form);
    let jsonObject = Object.fromEntries(formData.entries());
    console.log("Tries to login with: ", jsonObject);

    let jsonRequest = JSON.stringify(jsonObject);
    const response = callBackend("http://localhost:8080/login", jsonRequest).then(data => {
        localStorage.setItem("token", data);
        console.log("Login returned JWT: ", data);
    });
    
}