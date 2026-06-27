export async function callBackend(path, request) {
    try {
        console.log(path, "RequestBody: ", request)
        const response = await fetch(path, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: request
        });
        if (response.ok) {
            console.log("Request succeeded!");
        } else {
            const errorMessage = await response.text();
            throw Error("Error: ", errorMessage);
        }
        const contentType = response.headers.get("content-type");
        let backendResponse;
        if (contentType && contentType.includes("application/json")) {
            backendResponse = await response.json();
        } else {
            backendResponse = await response.text();
        }
        return backendResponse;
    } catch (error) {
        throw Error("Error: ", errorMessage);
    }
}