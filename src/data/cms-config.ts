export const cmsOrigin = process.env.CMS_URL?.replace(/\/$/, "") ||
  (process.env.NODE_ENV === "development" ? "http://127.0.0.1:8000" : undefined);
