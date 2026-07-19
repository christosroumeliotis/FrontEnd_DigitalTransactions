import { callBackendWithCreds } from "../utils.js";
import { showModalToShowTheResponse } from "../utils.js";

const content = document.querySelector("main");

document.getElementById("createBtn").addEventListener("click", showCreateForm);
document.getElementById("depositBtn").addEventListener("click", showDepositForm);
document.getElementById("withdrawBtn").addEventListener("click", showWithdrawForm);
document.getElementById("sendBtn").addEventListener("click", showSendMoneyForm);
document.getElementById("getUserAccounts").addEventListener("click", getUserAccounts);
document.getElementById("logout").addEventListener("click", () =>{
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    localStorage.removeItem("password");

    window.location.href = "../login/login.html";
});


function showCreateForm() {
    content.innerHTML = `
        <h1>Create Account</h1>
        <form>
            <div class="labels">
               <label>Customer Number CRS:</label>
               <input type="text" name="customerNumber">

               <label>Account Number:</label>
               <input type="text" name="accountNumber">
            </div>
            <div class="buttonsAdded">
               <button type="button">Create</button>
               <button type="button">Reset</button>
            </div>
        </form>
    `;

    const form = content.querySelector("form");
    const button = form.querySelector(".buttons button");

    button.addEventListener("click", async () => {
        const form = content.querySelector("form");
        let backendUrl = "http://localhost:8080/account/user";
        console.log(button.textContent, ": ", backendUrl);

        let formData = new FormData(form);
        let jsonObject = Object.fromEntries(formData.entries());
        const response = await sendCallToBackend(backendUrl, jsonObject, true, false, "POST", true);

        if (response.ok) {
            const data = await response.json();
            console.log(data.response);
            showModalToShowTheResponse(data.response);
        }
    });
}

function showDepositForm() {
    content.innerHTML = `
        <h1>Deposit</h1>
        <form>
            <div class="labels">
               <label>Amount:</label>
               <input type="number" name="amount" required />

               <label>Customer CRS:</label>
               <input type="text" name="senderCustomerNumber" required />

               <label>Account Number:</label>
               <input type="text" name="senderAccountNumber" required />
            </div>
            <div class="buttonsAdded">
               <button type="button">Deposit</button>
               <button type="button">Reset</button>
            </div>
        </form>
    `;

    const form = content.querySelector("form");
    const button = form.querySelector(".buttons button");

    button.addEventListener("click", async () => {
        const form = content.querySelector("form");
        let backendUrl = "http://localhost:8080/transaction";
        console.log(button.textContent, ": ", backendUrl);

        let formData = new FormData(form);
        let jsonObject = Object.fromEntries(formData.entries());
        Object.assign(jsonObject, {
            type: "DEPOSIT",
        });
        const response = await sendCallToBackend(backendUrl, jsonObject, false, true, "POST", true);
        if (response.ok) {
            const data = await response.json();
            console.log(data.response);
            showModalToShowTheResponse(data.response);
        }
    });
}

function showWithdrawForm() {
    content.innerHTML = `
        <h1>Withdraw</h1>
        <form>
            <div class="labels">
               <label>Amount:</label>
               <input type="number" name="amount" required />

               <label>Customer CRS:</label>
               <input type="text" name="senderCustomerNumber" required />

               <label>Account Number:</label>
               <input type="text" name="senderAccountNumber" required />
            </div>
            <div class="buttonsAdded">
               <button type="button">Withdraw</button>
               <button type="button">Reset</button>
            </div>
        </form>
    `;

    const form = content.querySelector("form");
    const button = form.querySelector(".buttons button");

    button.addEventListener("click", async () => {
        const form = content.querySelector("form");
        let backendUrl = "http://localhost:8080/transaction";
        console.log(button.textContent, ": ", backendUrl);

        let formData = new FormData(form);
        let jsonObject = Object.fromEntries(formData.entries());
        Object.assign(jsonObject, {
            type: "WITHDRAW",
        });
        const response = await sendCallToBackend(backendUrl, jsonObject, false, true, "POST", true);
        if (response.ok) {
            const data = await response.json();
            console.log(data.response);
            showModalToShowTheResponse(data.response);
        }
    });
}

function showSendMoneyForm() {
    content.innerHTML = `
        <h1>Send Money</h1>
        <form>
            <div class="labels">
               <label>Amount:</label>
               <input type="number" name="amount" required />

               <label>Sender CRS:</label>
               <input type="text" name="senderCustomerNumber" required />
               
               <label>Sender's Account Number:</label>
               <input type="text" name="senderAccountNumber" required />

               <label>Recipient CRS:</label>
               <input type="text" name="receiverCustomerNumber" required />

               <label>Recipient's Account Number:</label>
               <input type="text" name="receiverAccountNumber" required />

            </div>
            <div class="buttonsAdded">
               <button type="button">Send</button>
               <button type="button">Reset</button>
            </div>
        </form>
    `;

    const form = content.querySelector("form");
    const button = form.querySelector(".buttons button");

    button.addEventListener("click", async () => {
        const form = content.querySelector("form");
        let backendUrl = "http://localhost:8080/transaction";
        console.log(button.textContent, ": ", backendUrl);

        let formData = new FormData(form);
        let jsonObject = Object.fromEntries(formData.entries());
        Object.assign(jsonObject, {
            type: "SENDMONEY",
        });
        const response = await sendCallToBackend(backendUrl, jsonObject, false, true, "POST", true);
        if (response.ok) {
            const data = await response.json();
            console.log(data.response);
            showModalToShowTheResponse(data.response);
        }
    });
}

function getUserAccounts() {
    content.innerHTML = `
        <h1>NOT CREATED YET</h1>
    `;
}

async function sendCallToBackend(backendUrl, jsonObject, hasQueryParams, hasRequestBody, typeOfCall, hasAuthentication) {
    try {
        let params = "";
        let jsonRequest = null;
        if (hasQueryParams) {
            params = new URLSearchParams(jsonObject);
            console.log("query params:", params.toString());
        }
        if (hasRequestBody) {
            jsonRequest = JSON.stringify(jsonObject);
            console.log("jsonRequest:", jsonRequest);
        }
        const response = await callBackendWithCreds(backendUrl + `?${params.toString()}`, jsonRequest, typeOfCall, hasAuthentication);
        return response;
    } catch (error) {
        alert("Error occurred while sending the request: " + error.message);
    }
}



//TIMER JAVASCRIPT
let timeLeft = 5 * 60; // 5 minutes in seconds

const timer = document.getElementById("timer");

const interval = setInterval(() => {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    timer.textContent =
        `🕒 Session Timer: ${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

    if (timeLeft === 0) {
        window.location.href = "../login/login.html";
    }

    timeLeft--;
}, 1000);