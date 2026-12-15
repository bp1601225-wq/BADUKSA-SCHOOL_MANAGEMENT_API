import { randomBytes } from "crypto";


export const generateSlug = (name: string) => {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
};


export const generateApplicationNumber = (): string => {
  const year = new Date().getFullYear();
  const uniqueCode = randomBytes(4).toString("hex").toUpperCase();

  return `BAD-${year}-${uniqueCode}`;
};