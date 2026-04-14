import fetch from "node-fetch";

export async function handler(event) {
  try {
    const { imageBase64 } = JSON.parse(event.body);

    if (!imageBase64) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: "No image data provided" }),
      };
    }

    // Send to ImgBB
    const res = await fetch("https://api.imgbb.com/1/upload", {
      method: "POST",
      body: new URLSearchParams({
        key: process.env.IMGBB_API_KEY,
        image: imageBase64,
      }),
    });

    const data = await res.json();

    return {
      statusCode: 200,
      body: JSON.stringify(data),
    };
  } catch (err) {
    console.error(err);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "Upload failed" }),
    };
  }
}
