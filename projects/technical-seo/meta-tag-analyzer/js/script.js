
const htmlInput = document.getElementById("htmlInput");
const analyzeBtn = document.getElementById("analyzeBtn");
const exportBtn = document.getElementById("exportBtn");
const titleResult = document.getElementById("titleResult");
const descriptionResult = document.getElementById("descriptionResult");
const h1Result = document.getElementById("h1Result");
const h2Result = document.getElementById("h2Result");
const canonicalResult = document.getElementById("canonicalResult");
const robotsResult = document.getElementById("robotsResult");

const auditResults = document.getElementById("auditResults");
const auditSummary = document.getElementById("auditSummary");


// =====================================
// 2. ANALYZE BUTTON EVENT
// =====================================

analyzeBtn.addEventListener("click", analyzeHTML);


// =====================================
// 3. ANALYZE HTML FUNCTION
// =====================================

function analyzeHTML() {


const html = htmlInput.value.trim();

// Check empty input
if (html === "") {
  alert("Please paste HTML source code first.");
  return;
}

// Check whether input contains recognizable HTML tags
const hasHTMLTags = /<(?:!doctype|html|head|body|title|meta|h[1-6]|link)\b/i.test(html);

if (!hasHTMLTags) {
  alert("Invalid input. Please paste valid HTML source code.");
  return;
}


  // Parse pasted HTML
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, "text/html");


  // Extract title
  const titles = doc.querySelectorAll("title");
  const title = titles[0]?.textContent.trim();

  titleResult.textContent = title
    ? `${title} (${title.length} characters)`
    : "Missing title tag";


  // Extract meta description
  const descriptions = doc.querySelectorAll(
    'meta[name="description" i]'
  );

  const description = descriptions[0]
    ?.getAttribute("content")?.trim();

  descriptionResult.textContent = description
    ? `${description} (${description.length} characters)`
    : "Missing meta description";


  // Extract H1
  const h1Headings = doc.querySelectorAll("h1");

  h1Result.textContent = h1Headings.length
    ? [...h1Headings]
        .map(h => h.textContent.trim())
        .join(" | ") + ` (${h1Headings.length} found)`
    : "No H1 heading found";


  // Extract H2
  const h2Headings = doc.querySelectorAll("h2");

  h2Result.textContent = h2Headings.length
    ? [...h2Headings]
        .map(h => h.textContent.trim())
        .join(" | ") + ` (${h2Headings.length} found)`
    : "No H2 headings found";


  // Extract canonical URL
  const canonicals = doc.querySelectorAll(
    'link[rel~="canonical" i]'
  );

  canonicalResult.textContent =
    canonicals[0]?.getAttribute("href") || "Missing canonical URL";


  // Extract robots meta tag
  const robotsTags = doc.querySelectorAll(
    'meta[name="robots" i]'
  );

  robotsResult.textContent =
    robotsTags[0]?.getAttribute("content") || "No robots meta tag found";


  // Run SEO audit
runSEOAudit({
  titles,
  title,
  descriptions,
  description,
  h1Headings,
  canonicals,
  robotsTags
});
exportBtn.disabled = false;

}


// =====================================
// 4. SEO AUDIT FUNCTION
// =====================================

function runSEOAudit(data) {

  const issues = [];
  let passedCount = 0;
  let totalChecks = 0;

  // Helper function to record audit results
  function check(condition, type, message) {

    totalChecks++;

    if (condition) {
      passedCount++;
    } else {
      issues.push({
        type,
        message
      });
    }
  }

  // 1. Title exists
  check(
    Boolean(data.title),
    "error",
    "Missing page title."
  );

// 2. Title length
if (data.title) {
  check(
    data.title.length >= 50 && data.title.length <= 60,
    "warning",
    `Title length needs review (${data.title.length} characters).`
  );
}
  // 3. Only one title tag
  check(
    data.titles.length === 1,
    "error",
    `Expected one title tag. Found ${data.titles.length}.`
  );

  // 4. Description exists
  check(
    Boolean(data.description),
    "error",
    "Missing meta description."
  );

// 5. Description length
if (data.description) {
  check(
    data.description.length >= 140 &&
    data.description.length <= 160,
    "warning",
    `Meta description length needs review (${data.description.length} characters).`
  );
}
  // 6. Only one description tag
  check(
    data.descriptions.length === 1,
    "error",
    `Expected one meta description tag. Found ${data.descriptions.length}.`
  );
// 7. H1 heading check
if (data.h1Headings.length === 0) {

  issues.push({
    type: "warning",
    message: "No H1 heading found."
  });

} else if (data.h1Headings.length === 1) {

  passedCount++;

} else {

  issues.push({
    type: "info",
    message: `Multiple H1 headings found (${data.h1Headings.length}). Review heading structure.`
  });

}

totalChecks++;

  // 9. Canonical URL exists
  const canonical = data.canonicals[0]?.getAttribute("href");

  check(
    Boolean(canonical),
    "warning",
    "Missing canonical URL."
  );

  // 10. Robots meta tag is not blocking indexing
  const robotsContent = data.robotsTags[0]
    ?.getAttribute("content") || "";

  const blocksIndexing = robotsContent
    .split(",")
    .some(directive => directive.trim().toLowerCase() === "noindex");

  check(
    !blocksIndexing,
    "warning",
    "Robots meta tag contains noindex."
  );

  // Count errors and warnings
  const errorCount = issues.filter(
    issue => issue.type === "error"
  ).length;

  const warningCount = issues.filter(
    issue => issue.type === "warning"
  ).length;

  // Display four summary cards
  auditSummary.innerHTML = `
    <div class="audit-summary">
      <div class="summary-card total">
        <h3>${totalChecks}</h3>
        <p>Total Checks</p>
      </div>

      <div class="summary-card error">
        <h3>${errorCount}</h3>
        <p>Errors</p>
      </div>

      <div class="summary-card warning">
        <h3>${warningCount}</h3>
        <p>Warnings</p>
      </div>

      <div class="summary-card success">
        <h3>${passedCount}</h3>
        <p>Passed</p>
      </div>
    </div>
  `;

  // Display detailed audit results
auditResults.innerHTML = "";

if (issues.length === 0) {
  issues.push({
    type: "success",
    message: "All SEO checks passed!"
  });
}

issues.forEach(issue => {
  const item = document.createElement("div");

  item.className = `audit-item ${issue.type}`;

  const message = document.createElement("p");
  message.textContent = issue.message;

  item.appendChild(message);
  auditResults.appendChild(item);
});
}


// =====================================
// 5. EXPORT CSV FUNCTION
// =====================================

function exportCSV() {

  const rows = [
    ["SEO Audit Item", "Status", "Details"]
  ];

  document.querySelectorAll("#auditResults .audit-item").forEach(item => {

    const status = item.classList.contains("error")
      ? "Error"
      : item.classList.contains("warning")
      ? "Warning"
      : "Passed";

    const message = item.querySelector("p")?.textContent || "";

    rows.push([
      "SEO Audit",
      status,
      message
    ]);

  });

  const csvContent = rows.map(row =>
    row.map(value =>
      `"${String(value).replace(/"/g, '""')}"`
    ).join(",")
  ).join("\n");

  const blob = new Blob(
    [csvContent],
    { type: "text/csv;charset=utf-8;" }
  );

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = "seo-audit-report.csv";

  link.click();

  URL.revokeObjectURL(url);
}

exportBtn.addEventListener("click", exportCSV);
