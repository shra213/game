exports.handler = async (event) => {
  console.log("Event:", JSON.stringify(event));
  if (event.Records) {
      const bucket = event.Records[0].s3.bucket.name;
      const file = event.Records[0].s3.object.key;
      console.log("Uploaded:", file);
  }
  if (event.requestContext) {
      return {
          statusCode: 200,
          body: JSON.stringify({ message: "Hello from Lambda 🚀" })
      };
  }
  return {
      statusCode: 200,
      body: "Executed"
  };
};