exports.handler = async (event) => {

  console.log("Received Event:", JSON.stringify(event));

  // Check if event is from S3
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
              message: "S3 upload processed successfully"
          })
      };
  }

  // Otherwise assume HTTP request
  if (event.requestContext && event.requestContext.http) {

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

    // POST /upload
    if (method === "POST" && path === "/upload") {

        return {
            statusCode: 200,
            body: JSON.stringify({
                message: "Upload Route Hit"
            })
        };
    }

    // DELETE /file
    if (method === "DELETE" && path === "/file") {

        return {
            statusCode: 200,
            body: JSON.stringify({
                message: "File Deleted"
            })
        };
    }

    // Route not found
    return {
        statusCode: 404,
        body: JSON.stringify({
            message: "Route Not Found"
        })
    };
}

// ---------- Unknown ----------
return {
    statusCode: 400,
    body: JSON.stringify({
        message: "Unknown Event Source"
    })
};
};