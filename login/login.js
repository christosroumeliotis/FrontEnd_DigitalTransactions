import { callBackend } from "../utils.js";

document.querySelector("button").addEventListener("click", login);

async function login() {
    let form = document.querySelector("form");
    let formData = new FormData(form);
    let jsonObject = Object.fromEntries(formData.entries());
    console.log("Tries to login with: ", jsonObject);

    let jsonRequest = JSON.stringify(jsonObject);
    const response = await callBackend("http://localhost:8080/login", jsonRequest);

    if (response.ok) {
        const data = response.text(); 
        console.log("Login returned JWT: ",response.data);
        localStorage.setItem("token", data);
        window.location.href = "../home/home.html";
    } else {
        console.error("Login failed with status", response.status);
    }

}