// Uploads one image to Cloudinary and returns its https link.
// The error message says what is wrong, so setup mistakes are easy to find.
export async function uploadImage(file: File) {
  const cloud = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
  const preset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;
  if (!cloud || !preset) throw new Error("Image upload is not set up. Add the two Cloudinary values to the client environment.");
  if (file.size > 2 * 1024 * 1024) throw new Error("Choose an image smaller than 2 MB.");

  const data = new FormData();
  data.append("file", file);
  data.append("upload_preset", preset);
  let res: Response;
  try {
    res = await fetch(`https://api.cloudinary.com/v1_1/${cloud}/image/upload`, { method: "POST", body: data });
  } catch {
    throw new Error("Could not reach the image service. Check your connection.");
  }
  if (!res.ok) {
    const reason = (await res.json().catch(() => null))?.error?.message;
    throw new Error(`Image upload failed${reason ? `: ${reason}` : "."}`);
  }
  return (await res.json()).secure_url as string;
}
