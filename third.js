exports.handler = async (event) => {

    console.log("Received Event:", JSON.stringify(event, null, 2));

    // ==================================================
    // S3 Trigger
    // ==================================================
    if (event.Records && event.Records[0].s3) {

        for (const record of event.Records) {

            const bucketName = record.s3.bucket.name;
            const fileName = record.s3.object.key;

            console.log(`File Uploaded: ${fileName}`);
            console.log(`Bucket: ${bucketName}`);
        }

        return {
            statusCode: 200,
            body: JSON.stringify({
                message: "S3 Upload Trigger Worked"
            })
        };
    }

    // ==================================================
    // HTTP/API Gateway Trigger
    // ==================================================
    if (event.requestContext && event.requestContext.http) {

        const path = event.rawPath;
        const method = event.requestContext.http.method;

        console.log("Path:", path);
        console.log("Method:", method);

        // ----------------------------------------------
        // GET /users
        // ----------------------------------------------
        if (method === "GET" && path === "/users") {

            return {
                statusCode: 200,
                body: JSON.stringify({
                    users: ["Mannan", "Rahul"]
                })
            };
        }

        // ----------------------------------------------
        // POST /login
        // ----------------------------------------------
        if (method === "POST" && path === "/login") {

            return {
                statusCode: 200,
                body: JSON.stringify({
                    message: "Login Successful"
                })
            };
        }

        // ----------------------------------------------
        // Route Not Found
        // ----------------------------------------------
        return {
            statusCode: 404,
            body: JSON.stringify({
                message: "Route Not Found"
            })
        };
    }

    // ==================================================
    // Unknown Trigger
    // ==================================================
    return {
        statusCode: 400,
        body: JSON.stringify({
            message: "Unknown Event Source"
        })
    };
};