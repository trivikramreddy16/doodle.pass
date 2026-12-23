import crypto from "crypto";
import sharp from "sharp";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import r2Client from "../config/r2.js";

function buildDoodleKey() {
  const now = new Date();
  const year = now.getUTCFullYear();
  const month = String(now.getUTCMonth() + 1).padStart(2, "0");
  const id = crypto.randomUUID();
  return `doodles/${year}/${month}/${id}.webp`;
}

async function uploadDoodleImage(fileBuffer) {
  const webBuffer = await sharp(fileBuffer)
    .resize(1024, 1024, {
      withoutEnlargement: true,
      fit: "inside",
    })
    .webp({ quality: 82 })
    .toBuffer();

  const imageKey = buildDoodleKey();

  await r2Client.send(
    new PutObjectCommand({
      Bucket: process.env.R2_BUCKET_NAME,
      Key: imageKey,
      Body: webBuffer,
      ContentType: "image/webp",
      CacheControl: "public, max-age=31536000, immutable"
    }),
  );

  return imageKey;
}

export default uploadDoodleImage;
