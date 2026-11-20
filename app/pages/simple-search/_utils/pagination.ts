function inclusiveRange(start: number, end: number) {
  const ret = [];

  for (let i = start; i <= end; i += 1) {
    ret.push(i);
  }

  return ret;
}

/**
 * Generates the page numbers and ellipses displayed by a pagination control.
 *
 * @param currentPage - The 1-based page currently being displayed.
 * @param lastPage - The highest available page number.
 * @param maxButtons - Maximum number of pagination buttons, including ellipses.
 * @returns An array containing page numbers and `"..."` ellipsis entries.
 */
export function getPaginationPages(currentPage: number, lastPage: number, maxButtons: number) {
  if (maxButtons < 5) {
    throw new Error("At least 5 pagination buttons are required");
  }

  if (lastPage <= maxButtons) {
    return inclusiveRange(1, lastPage);
  }

  const extraButtons = maxButtons - 5;
  const leftSiblingCount = Math.floor(extraButtons / 2);
  const rightSiblingCount = Math.ceil(extraButtons / 2);

  const siblingsStart = Math.max(
    Math.min(
      currentPage - leftSiblingCount,
      lastPage - leftSiblingCount - rightSiblingCount - 2,
    ),
    3,
  );

  const siblingsEnd = Math.min(
    Math.max(
      currentPage + rightSiblingCount,
      leftSiblingCount + rightSiblingCount + 3,
    ),
    lastPage - 2,
  );

  const pages: (string | number)[] = [1];

  pages.push(siblingsStart === 3 ? 2 : "...");
  pages.push(...inclusiveRange(siblingsStart, siblingsEnd));
  pages.push(siblingsEnd === lastPage - 2 ? lastPage - 1 : "...");
  pages.push(lastPage);

  return pages;
};
