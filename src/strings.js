export function capitalize(str) {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export function reverse(str) {
  return str.split("").reverse().join("");
}


// some other changes to genenrate an old report due to old commits
export function truncate(str, maxLength) {
  if (str.length <= maxLength) return str;
  return str.slice(0, maxLength) + "...";
}

export function slugify(str) {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// some other changes to genenrate an old report due to old commits
export function countWords(str) {
  return str.trim().split(/\s+/).filter(Boolean).length;
}

export function minify(str) {
  if (!str) return "";
  return str.trim().toLowerCase();
}
