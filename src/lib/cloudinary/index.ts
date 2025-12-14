import { v2 as cloudinary } from "cloudinary";

if (!process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_SECRET) {
  console.warn("Cloudinary credentials not configured");
}

cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.NEXT_PUBLIC_CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Upload image to Cloudinary
export async function uploadImage(
  file: File,
  folder: string = "portfolio",
  options?: {
    transformation?: any[];
    public_id?: string;
  }
): Promise<{
  secure_url: string;
  public_id: string;
  width: number;
  height: number;
}> {
  try {
    // Convert File to Buffer
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const uploadResult = await new Promise((resolve, reject) => {
      cloudinary.uploader
        .upload_stream(
          {
            folder,
            public_id: options?.public_id,
            transformation: options?.transformation || [
              { width: 1000, height: 1000, crop: "limit" },
              { quality: "auto" },
              { fetch_format: "auto" },
            ],
          },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        )
        .end(buffer);
    });

    const result = uploadResult as any;
    return {
      secure_url: result.secure_url,
      public_id: result.public_id,
      width: result.width,
      height: result.height,
    };
  } catch (error) {
    console.error("Error uploading image:", error);
    throw error;
  }
}

// Upload video to Cloudinary
export async function uploadVideo(
  file: File,
  folder: string = "portfolio/videos"
): Promise<{
  secure_url: string;
  public_id: string;
  duration: number;
  thumbnail_url: string;
}> {
  try {
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const uploadResult = await new Promise((resolve, reject) => {
      cloudinary.uploader
        .upload_stream(
          {
            resource_type: "video",
            folder,
            chunk_size: 6000000, // 6MB chunks
          },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        )
        .end(buffer);
    });

    const result = uploadResult as any;
    return {
      secure_url: result.secure_url,
      public_id: result.public_id,
      duration: result.duration,
      thumbnail_url: result.secure_url.replace(".mp4", ".jpg"),
    };
  } catch (error) {
    console.error("Error uploading video:", error);
    throw error;
  }
}

// Delete resource from Cloudinary
export async function deleteResource(public_id: string): Promise<void> {
  try {
    await cloudinary.uploader.destroy(public_id);
  } catch (error) {
    console.error("Error deleting resource:", error);
    throw error;
  }
}

// Generate image URL with transformations
export function getCloudinaryUrl(
  public_id: string,
  transformations: string[] = []
): string {
  const transformationsString = transformations.join(",");
  return `https://res.cloudinary.com/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload/${transformationsString}/${public_id}`;
}

// Extract video ID from Cloudinary URL
export function extractVideoId(url: string): string | null {
  const match = url.match(/\/v\d+\/(.+)\/(.+)$/);
  return match ? `${match[1]}/${match[2]}` : null;
}

export default cloudinary;


