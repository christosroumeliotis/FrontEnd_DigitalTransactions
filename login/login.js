import { callBackendWithCreds } from "../utils.js";

document.querySelector("button").addEventListener("click", login);

async function login() {
    let form = document.querySelector("form");
    let formData = new FormData(form);
    let jsonObject = Object.fromEntries(formData.entries());
    console.log("Tries to login with: ", jsonObject);

    let jsonRequest = JSON.stringify(jsonObject);

    try {
        const response = await callBackendWithCreds("http://localhost:8080/login", jsonRequest, "POST", false);
        if (response.ok) {
            const data = await response.text();
            console.log("Login returned JWT: ", data);
            localStorage.setItem("token", data);
            localStorage.setItem("username", jsonObject.username);
            localStorage.setItem("password", jsonObject.password);
            window.location.href = "../home/home.html";
        } else {
            console.error("Login failed with status", response.status);
            alert("Login failed with status", response.status);
        }
    } catch (error) {
        console.error("Error during login:", error);
        alert("Error during login: " + error.message);
    }
}