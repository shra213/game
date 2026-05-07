exports.handler = async (event) => {

    const path = event.rawPath;
    const method = event.requestContext.http.method;

    // GET /users
    if (method === "GET" && path === "/users") {

        return {
            statusCode: 200,
            body: JSON.stringify({
                users: ["Mannan", "Rahul"]
            })
        };
    }

    // POST /login
    if (method === "POST" && path === "/login") {

        return {
            statusCode: 200,
            body: JSON.stringify({
                message: "Login Successful"
            })
        };
    }

    return {
        statusCode: 404,
        body: JSON.stringify({
            message: "Route Not Found"
        })
    };
};