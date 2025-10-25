/**
 * Content script to detect and remove grayscale/saturate filters from html/body tags
 */

// Function to remove grayscale and saturate filters from an element's style
function removeFiltersFromElement(element: HTMLElement): boolean {
  const computedStyle = window.getComputedStyle(element);
  const filterValue = computedStyle.filter;

  if (filterValue && filterValue !== "none") {
    // Check if the filter contains grayscale or saturate
    if (filterValue.includes("grayscale") || filterValue.includes("saturate")) {
      console.log(
        `[Colorful] Found filter on ${element.tagName}:`,
        filterValue
      );

      // Get inline style
      const inlineFilter = element.style.filter;

      if (inlineFilter) {
        // Remove grayscale and saturate from inline style
        const newFilter = removeGrayscaleAndSaturate(inlineFilter);
        element.style.filter = newFilter;
        console.log(
          `[Colorful] Removed filter from inline style on ${element.tagName}`
        );
        return true;
      }

      // If it's from a class or external stylesheet, override it
      element.style.setProperty("filter", "none", "important");
      console.log(
        `[Colorful] Overrode filter on ${element.tagName} with 'none'`
      );
      return true;
    }
  }

  return false;
}

// Function to remove grayscale and saturate filters from a filter string
function removeGrayscaleAndSaturate(filterString: string): string {
  // Remove grayscale and saturate functions while keeping other filters
  const filters = filterString.split(/\s+/).filter((filter) => {
    const trimmed = filter.trim();
    return (
      trimmed &&
      !trimmed.startsWith("grayscale") &&
      !trimmed.startsWith("saturate")
    );
  });

  return filters.length > 0 ? filters.join(" ") : "none";
}

// Function to check and remove filters from html and body
function removeGlobalFilters(): void {
  const html = document.documentElement;
  const body = document.body;

  let modified = false;

  if (html) {
    modified = removeFiltersFromElement(html) || modified;
  }

  if (body) {
    modified = removeFiltersFromElement(body) || modified;
  }

  if (modified) {
    console.log(
      "[Colorful] Successfully removed grayscale/saturate filters from global elements"
    );
  } else {
    console.log(
      "[Colorful] No grayscale/saturate filters found on global elements"
    );
  }
}

// Run on page load
removeGlobalFilters();
