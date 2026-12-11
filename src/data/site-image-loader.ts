"use client";

import type { ImageLoaderProps } from "next/image";
import imageVariants from "./site-image-variants.json";

const variantsByUrl: Record<string, { hash: string; sizes: number[] }> = imageVariants;

export default function siteImageLoader({ src, width }: ImageLoaderProps) {
  if (!src.startsWith("/images/")) return src;

  let url: string;
  try {
    url = src.split("/").map((segment) => encodeURIComponent(decodeURIComponent(segment))).join("/");
  } catch {
    return src;
  }
  const variant = variantsByUrl[url];
  if (!variant) return src;

  const { hash, sizes } = variant;
  const targetWidth = sizes.find((size) => size >= width) ?? sizes[sizes.length - 1];
  return `/images/site-webp/${hash}-${targetWidth}.webp`;
}
