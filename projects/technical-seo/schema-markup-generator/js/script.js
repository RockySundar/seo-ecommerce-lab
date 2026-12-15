
const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");
const downloadBtn = document.getElementById("downloadBtn");
const schemaOutput = document.getElementById("schemaOutput");

const schemaType = document.getElementById("schemaType");
const dynamicFields = document.getElementById("dynamicFields");

let generatedSchema = null;

// 1. Define fields for each schema type
const schemaFields = {
  Organization: [
    { id: "name", label: "Organization Name" },
    { id: "url", label: "Website URL" },
    { id: "logo", label: "Logo URL" },
    { id: "description", label: "Organization Description" }
  ],

  Person: [
    { id: "name", label: "Full Name" },
    { id: "jobTitle", label: "Job Title" },
    { id: "url", label: "Website URL" }
  ],

  Product: [
    { id: "name", label: "Product Name" },
    { id: "brand", label: "Brand" },
    { id: "description", label: "Product Description" }
  ],

  Article: [
    { id: "headline", label: "Article Headline" },
    { id: "author", label: "Author Name" },
    { id: "publisher", label: "Publisher Name" }
  ]
};

// 2. Generate dynamic form fields
function renderFields() {
  const selectedType = schemaType.value;

  dynamicFields.innerHTML = "";

  const fields = schemaFields[selectedType];

  fields.forEach(field => {
    const formGroup = document.createElement("div");
    formGroup.className = "form-group";

    const label = document.createElement("label");
    label.textContent = field.label;
    label.setAttribute("for", field.id);

    const input = document.createElement("input");
    input.type = "text";
    input.id = field.id;
    input.placeholder = `Enter ${field.label}`;

    formGroup.appendChild(label);
    formGroup.appendChild(input);

    dynamicFields.appendChild(formGroup);
  });

  // Reset previous results when type changes
  generatedSchema = null;
  schemaOutput.textContent = "Your generated schema will appear here.";
  copyBtn.disabled = true;
  downloadBtn.disabled = true;
}

// 3. Read values from dynamic fields
function getFieldValue(id) {
  const field = document.getElementById(id);
  return field ? field.value.trim() : "";
}

// 4. Validate URLs
function isValidUrl(value) {
  try {
    const parsedUrl = new URL(value);
    return ["http:", "https:"].includes(parsedUrl.protocol);
  } catch {
    return false;
  }
}

// 5. Generate schema
function generateSchema() {
  const selectedType = schemaType.value;

  const name = getFieldValue("name");
  const url = getFieldValue("url");
  const logo = getFieldValue("logo");
  const description = getFieldValue("description");
  const jobTitle = getFieldValue("jobTitle");
  const brand = getFieldValue("brand");
  const headline = getFieldValue("headline");
  const author = getFieldValue("author");
  const publisher = getFieldValue("publisher");

  // Build schema based on selected type
  if (selectedType === "Organization") {

    if (!name || !url) {
      alert("Please enter organization name and website URL.");
      return;
    }

    if (!isValidUrl(url) || (logo && !isValidUrl(logo))) {
      alert("Please enter valid HTTP or HTTPS URLs.");
      return;
    }

    generatedSchema = {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": name,
      "url": url
    };

    if (logo) generatedSchema.logo = logo;
    if (description) generatedSchema.description = description;

  } else if (selectedType === "Person") {

    if (!name || !jobTitle) {
      alert("Please enter full name and job title.");
      return;
    }

    if (url && !isValidUrl(url)) {
      alert("Please enter a valid website URL.");
      return;
    }

    generatedSchema = {
      "@context": "https://schema.org",
      "@type": "Person",
      "name": name,
      "jobTitle": jobTitle
    };

    if (url) generatedSchema.url = url;

  } else if (selectedType === "Product") {

    if (!name || !brand) {
      alert("Please enter product name and brand.");
      return;
    }

    generatedSchema = {
      "@context": "https://schema.org",
      "@type": "Product",
      "name": name,
      "brand": {
        "@type": "Brand",
        "name": brand
      }
    };

    if (description) generatedSchema.description = description;

  } else if (selectedType === "Article") {

    if (!headline || !author || !publisher) {
      alert("Please enter headline, author and publisher.");
      return;
    }

    generatedSchema = {
      "@context": "https://schema.org",
      "@type": "Article",
      "headline": headline,
      "author": {
        "@type": "Person",
        "name": author
      },
      "publisher": {
        "@type": "Organization",
        "name": publisher
      }
    };
  }

  // Display formatted JSON-LD
  const jsonLD = JSON.stringify(generatedSchema, null, 2);

  schemaOutput.textContent = jsonLD;

  copyBtn.disabled = false;
  downloadBtn.disabled = false;
}

// 6. Copy schema
function copySchema() {
  if (!generatedSchema) return;

  const jsonLD = JSON.stringify(generatedSchema, null, 2);

  navigator.clipboard.writeText(jsonLD)
    .then(() => alert("Schema copied successfully!"))
    .catch(() => alert("Unable to copy. Please copy manually."));
}

// 7. Download schema
function downloadSchema() {
  if (!generatedSchema) return;

  const jsonLD = JSON.stringify(generatedSchema, null, 2);

  const blob = new Blob(
    [jsonLD],
    { type: "application/ld+json" }
  );

  const fileUrl = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = fileUrl;
  link.download = `${schemaType.value.toLowerCase()}-schema.json`;

  link.click();

  URL.revokeObjectURL(fileUrl);
}

// 8. Event listeners
schemaType.addEventListener("change", renderFields);
generateBtn.addEventListener("click", generateSchema);
copyBtn.addEventListener("click", copySchema);
downloadBtn.addEventListener("click", downloadSchema);

// 9. Display initial form
renderFields();
