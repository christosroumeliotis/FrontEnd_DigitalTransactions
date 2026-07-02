const content = document.querySelector("main");

document.getElementById("createBtn").addEventListener("click", showCreateForm);
document.getElementById("depositBtn").addEventListener("click", showDepositForm);
document.getElementById("withdrawBtn").addEventListener("click", showWithdrawForm);
document.getElementById("sendBtn").addEventListener("click", showSendMoneyForm);
document.getElementById("getUserAccounts").addEventListener("click", getUserAccounts);


function showCreateForm() {
    content.innerHTML = `
        <h1>Create Account</h1>
        <form>
            <div class="labels">
               <label>Customer Number CRS:</label>
               <input type="text" name="customerNumberCrs">

               <label>Account Number:</label>
               <input type="text" name="accountNumber">
            </div>
            <div class="buttons">
               <button type="button">Create</button>
               <button type="button">Reset</button>
            </div>
        </form>
    `;

    const form = content.querySelector("form");
    const button = form.querySelector(".buttons button");

    button.addEventListener("click", () => {
        const backendUrl = "http://localhost:8080/account/create";
        console.log(button.textContent, ": ", backendUrl);
        callBackend(backendUrl, form);
    });
}

function showDepositForm() {
    content.innerHTML = `
        <h1>Deposit</h1>
        <form>
            <div class="labels">
               <label>Amount:</label>
               <input type="number" name="amount" required />

               <label>Account Number:</label>
               <input type="text" name="accountNumber" required />
            </div>
            <div class="buttons">
               <button type="button">Deposit</button>
               <button type="button">Reset</button>
            </div>
        </form>
    `;
}

function showWithdrawForm() {
    content.innerHTML = `
        <h1>Withdraw</h1>
        <form>
            <div class="labels">
               <label>Amount:</label>
               <input type="number">

               <label>Account Number:</label>
               <input type="text">
            </div>
            <div class="buttons">
               <button type="button">Withdraw</button>
               <button type="button">Reset</button>
            </div>
        </form>
    `;
}

function showSendMoneyForm() {
    content.innerHTML = `
        <h1>Send Money</h1>
        <form>
            <div class="labels">
               <label>Amount:</label>
               <input type="number">

               <label>Recipient:</label>
               <input type="text">

               <label>Recipient's Account Number:</label>
               <input type="text">

               <label>Sender's Account Number:</label>
               <input type="text">
            </div>
            <div class="buttons">
               <button type="button">Send</button>
               <button type="button">Reset</button>
            </div>
        </form>
    `;
}

function getUserAccounts() {
    content.innerHTML = `
        <h1>NOT CREATED YET</h1>
    `;
}

async function callBackend(backendUrl, form) {
    let formData = new FormData(form);
    let jsonObject = Object.fromEntries(formData.entries());
    let jsonRequest = JSON.stringify(jsonObject);
    console.log("jsonRequest:", jsonRequest);
    const response = await callBackend(backendUrl, jsonRequest);
    return response;
}