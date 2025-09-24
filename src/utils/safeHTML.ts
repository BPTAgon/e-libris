import DOMPurify from "isomorphic-dompurify";
import parse from "html-react-parser";

export function sanitizeAndParse(html: string) {
  const safeHTML = DOMPurify.sanitize(html);
  return parse(safeHTML);
}
