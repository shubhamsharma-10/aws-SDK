import { S3Client, PutObjectCommand, GetObjectAclCommand, GetObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import fs from "fs";
import config from "./config.js";

const s3Client = new S3Client({
    region: config.awsRegion,
    credentials: {
        accessKeyId: config.awsAccessKeyId,
        secretAccessKey: config.awsSecretAccessKey,
    },
}); 

// get the signed url
async function getUrl(key:string) {
    const command = new GetObjectCommand({
        Bucket: config.s3BucketName,
        Key: key,
    });
    const url =  await getSignedUrl(s3Client, command, { expiresIn: 3600 });    
    console.log("Signed URL:", url);
    return url;
}

// first upload the object
async function putObject(key:string) {
    const fileContent = fs.readFileSync("./assets/image.png")
    const command = new PutObjectCommand({
        Bucket: process.env.AWS_S3_BUCKET_NAME!,
        Key: key,
        Body: fileContent,
        ContentType: "image/jpeg",
    });

    const response = await s3Client.send(command);
    console.log("Put Object Response:", response);
}



// first get the signed url then put the object
async function putObjectandGetUrl(key:string) {
    const fileContent = fs.readFileSync("./assets/image.png");
    const command = new PutObjectCommand({
        Bucket: process.env.AWS_S3_BUCKET_NAME!,
        Key: key,
        ContentType: "image/jpeg",
    });
    const url =  await getSignedUrl(s3Client, command, { expiresIn: 3600 });    
    console.log("Signed URL:", url);
    const putContent = await fetch(url, {
        method: "PUT",
        headers:{
            "Content-Type" : "image/jpeg"
        },
        body: fileContent
    });
    return url;
}

getUrl("uploaded.jpg")
putObject("uploaded.jpg");
putObjectandGetUrl("uploaded-via-signed-url.jpg");
