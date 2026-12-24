import axios from "axios";
import FormData from "form-data";
import AppError from "../errors/AppError";

export const uploadToCpanel = async (
  file: Express.Multer.File,
): Promise<string> => {
  const uploadUrl = process.env.CPANEL_UPLOAD_URL;
  const secretKey = process.env.CPANEL_UPLOAD_SECRET;

  if (!uploadUrl || !secretKey) {
    throw new AppError(500, "cPanel upload config is missing");
  }

  const formData = new FormData();
  formData.append("image", file.buffer, {
    filename: file.originalname,
    contentType: file.mimetype,
  });

  const response = await axios.post(uploadUrl, formData, {
    headers: {
      ...formData.getHeaders(),
      "X-Upload-Key": secretKey,
    },
  });

  const rawUrl: string | undefined =
    response.data?.url ||
    response.data?.data?.url ||
    (response.data?.filename
      ? `${uploadUrl.replace(/upload\.php.*$/, "uploads/")}${response.data.filename}`
      : undefined);

  if (!response.data?.success || !rawUrl || rawUrl.endsWith("/undefined")) {
    throw new AppError(
      500,
      response.data?.message || "Invalid image URL from cPanel",
    );
  }

  return rawUrl;
};

export const deleteFromCpanel = async (imageUrl?: string) => {
  if (!imageUrl || imageUrl.endsWith("/undefined")) return;
  const uploadUrl = process.env.CPANEL_UPLOAD_URL;
  const secretKey = process.env.CPANEL_UPLOAD_SECRET;
  const filename = imageUrl.split("/").pop();

  if (!uploadUrl || !secretKey || !filename) return;

  try {
    await axios.delete(uploadUrl, {
      data: { filename },
      headers: { "X-Upload-Key": secretKey },
    });
  } catch {
    return;
  }
};
