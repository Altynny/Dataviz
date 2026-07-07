import { marked } from "marked";
import DOMPurify from "dompurify";

const ALLOWED_IFRAME_ATTR = [
  "allow",
  "allowfullscreen",
  "frameborder",
  "height",
  "loading",
  "referrerpolicy",
  "sandbox",
  "src",
  "title",
  "width",
];

export function renderMarkdownToHtml(markdown: string): string {
  const rawHtml = marked.parse(markdown, { async: false }) as string;
  return DOMPurify.sanitize(rawHtml);
}

export function sanitizeIframeHtml(iframeHtml: string): string {
  return DOMPurify.sanitize(iframeHtml, { ADD_TAGS: ["iframe"], ADD_ATTR: ALLOWED_IFRAME_ATTR });
}
