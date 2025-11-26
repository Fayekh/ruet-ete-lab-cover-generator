// utils/fuzzyMatch.ts

export function fuzzyMatch(text: string, query: string): boolean {
  // 1. Clean up inputs (remove spaces, lowercase)
  const t = text.toLowerCase().replace(/[^a-z0-9]/g, "");
  const q = query.toLowerCase().replace(/[^a-z0-9]/g, "");

  // 2. If query is empty, don't match
  if (!q) return false;

  // 3. Check if characters of query exist in text in correct order
  let i = 0; // query index
  let j = 0; // text index

  while (i < q.length && j < t.length) {
    if (q[i] === t[j]) {
      i++;
    }
    j++;
  }

  // If we reached the end of the query, it's a match
  return i === q.length;
}