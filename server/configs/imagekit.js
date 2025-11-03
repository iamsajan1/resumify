import dotenv from "dotenv";
import ImageKit from "@imagekit/nodejs";

dotenv.config();

const imagekit = new ImageKit({
  publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
});

export default imagekit;
