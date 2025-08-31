// config.js
import dotenv from "dotenv";
dotenv.config();
export default {
  bucket_slug: process.env.COSMIC_BUCKET_SLUG,
  read_key: process.env.COSMIC_READ_KEY,
  write_key: process.env.COSMIC_WRITE_KEY,
  sendgrid_function_endpoint: process.env.SENDGRID_FUNCTION_ENDPOINT
}
