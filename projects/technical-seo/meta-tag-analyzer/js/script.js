
// Get HTML input and Analyze button
const htmlInput = document.getElementById("htmlInput");
const analyzeBtn = document.getElementById("analyzeBtn");

// Get result elements
const titleResult = document.getElementById("titleResult");
const descriptionResult = document.getElementById("descriptionResult");
const h1Result = document.getElementById("h1Result");
const h2Result = document.getElementById("h2Result");
const canonicalResult = document.getElementById("canonicalResult");
const robotsResult = document.getElementById("robotsResult");

// Analyze button click event
analyzeBtn.addEventListener("click", analyzeHTML);

function analyzeHTML() {

  const html = htmlInput.value.trim();

  // Check whether input is empty
  if (html === "") {
    alert("Please paste HTML source code first.");
    return;
  }

  // Parse pasted HTML
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, "text/html");

  // Extract page title
  const title = doc.querySelector("title")?.textContent.trim();

  titleResult.textContent = title
    ? `${title} (${title.length} characters)`
    : "Missing title tag";

  // Extract meta description
  const description = doc.querySelector(
    'meta[name="description"]'
  )?.getAttribute("content")?.trim();

  descriptionResult.textContent = description
    ? `${description} (${description.length} characters)`
    : "Missing meta description";

  // Extract H1 headings
  const h1Headings = [...doc.querySelectorAll("h1")];

  h1Result.textContent = h1Headings.length
    ? h1Headings.map(h => h.textContent.trim()).join(" | ")
      + ` (${h1Headings.length} found)`
    : "No H1 heading found";

  // Extract H2 headings
  const h2Headings = [...doc.querySelectorAll("h2")];

  h2Result.textContent = h2Headings.length
    ? h2Headings.map(h => h.textContent.trim()).join(" | ")
      + ` (${h2Headings.length} found)`
    : "No H2 headings found";

  // Extract canonical URL
  const canonical = doc.querySelector(
    'link[rel~="canonical"]'
  )?.getAttribute("href")?.trim();

  canonicalResult.textContent = canonical || "Missing canonical URL";

  // Extract robots meta tag
  const robots = doc.querySelector(
    'meta[name="robots"]'
  )?.getAttribute("content")?.trim();

  robotsResult.textContent = robots || "No robots meta tag found";

}
