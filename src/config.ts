import dotenv from "dotenv";
dotenv.config();

const config = {
    awsRegion: process.env.AWS_REGION || "us-east-1",
    s3BucketName: process.env.AWS_S3_BUCKET_NAME || "my-default-bucket",
    awsAccessKeyId: process.env.AWS_ACCESS_KEY_ID || "",
    awsSecretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || ""
}

export default config;