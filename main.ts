import { readFileSync } from "node:fs";

const posts = JSON.parse(readFileSync(new URL("./POSTS.json", import.meta.url), "utf8"));
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  throw new Error("POSTS.json must contain 1-4 URLs");
}
if (new Set(posts).size !== posts.length) {
  throw new Error("POSTS.json URLs must be unique");
}
for (const post of posts) {
  const url = new URL(post);
  if (url.protocol !== "https:" || url.hostname !== "x.com") {
    throw new Error(`Invalid post URL: ${post}`);
  }
}
console.log("OK");
