
export async function callBackendWithCreds(path, requestBody, typeOfCall, hasAuthentication) {
    try {
        console.log(path, "RequestBody: ", requestBody)

        const token = localStorage.getItem("token");

        const headers = {
            "Content-Type": "application/json",
        };

        if (hasAuthentication === true && token) {
            headers["Authorization"] = `Bearer ${token}`;
        }

        const options = {
            method: typeOfCall,
            headers
        };

        if (requestBody !== null && requestBody !== undefined) {
            options.body = requestBody;
        }

        const response = await fetch(path, options);

        if (response.ok) {
            console.log("Request succeeded!");
            return response;
        } else {
            const errorMessage = await response.text();
            throw new Error(errorMessage || `Request failed with status ${response.status}`);
        }
    } catch (error) {
        console.error(error.message);
        throw error;
    }
}

export function showModalToShowTheResponse(response) {
    showModal(response);
}

function showModal(content) {
    const modal = document.createElement("div");
    Object.assign(modal.style, {
        position: "fixed",
        top: "0",
        left: "0",
        width: "100%",
        height: "100%",
        background: "rgba(0,0,0,0.5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
    });

    const dialog = document.createElement("div");
    Object.assign(dialog.style, {
        background: "white",
        padding: "20px",
        width: "50%",
        maxWidth: "600px",
        borderRadius: "8px",
        position: "relative",
        display: "flex",
        justifyContent: "space-between"
    });

    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.textContent = "X";
    Object.assign(closeBtn.style, {
        width: "30px",
        height: "30px"
    });
    closeBtn.addEventListener("click", () => modal.remove());

    const pre = document.createElement("pre");
    Object.assign(pre.style, {
        fontSize: "14px",
    });
    pre.textContent = JSON.stringify(content, null, 2);

    dialog.appendChild(pre);
    dialog.appendChild(closeBtn);
    modal.appendChild(dialog);
    document.body.appendChild(modal);

    setTimeout(() => {
        document.body.removeChild(modal);
    }, 3000);
}

