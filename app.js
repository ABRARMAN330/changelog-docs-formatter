const versionInput = document.getElementById("versionInput");
const addedInput = document.getElementById("addedInput");
const fixedInput = document.getElementById("fixedInput");
const changelogOutput = document.getElementById("changelogOutput");

const docTitleInput = document.getElementById("docTitleInput");
const docSummaryInput = document.getElementById("docSummaryInput");
const docExampleInput = document.getElementById("docExampleInput");
const docOutput = document.getElementById("docOutput");

const sampleBtn = document.getElementById("sampleBtn");
const modeButtons = document.querySelectorAll(".mode-btn");
const panels = {
  changelog: document.getElementById("changelogPanel"),
  docblock: document.getElementById("docblockPanel"),
};

function toBullets(rawText) {
  return rawText
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => `- ${line}`)
    .join("\n");
}

function renderChangelog() {
  const heading = versionInput.value.trim() || "Unreleased";
  const addedBullets = toBullets(addedInput.value);
  const fixedBullets = toBullets(fixedInput.value);

  const sections = [`## ${heading}`];

  if (addedBullets) {
    sections.push(`### Added\n${addedBullets}`);
  }
  if (fixedBullets) {
    sections.push(`### Fixed\n${fixedBullets}`);
  }
  if (!addedBullets && !fixedBullets) {
    sections.push("_Enter items on the left to generate release notes._");
  }

  changelogOutput.textContent = sections.join("\n\n");
}

function renderDocBlock() {
  const title = docTitleInput.value.trim() || "Untitled Section";
  const summary = docSummaryInput.value.trim() || "Add a clear summary of how this works.";
  const example = docExampleInput.value.trim();

  const parts = [`## ${title}`, summary];

  if (example) {
    parts.push(`### Example\n\`\`\`json\n${example}\n\`\`\``);
  }

  docOutput.textContent = parts.join("\n\n");
}

modeButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const mode = btn.dataset.mode;
    modeButtons.forEach((b) => b.classList.toggle("active", b === btn));
    Object.entries(panels).forEach(([key, el]) => {
      el.classList.toggle("active", key === mode);
    });
  });
});

sampleBtn.addEventListener("click", () => {
  versionInput.value = "v1.1.0 — 2026-12-03";
  addedInput.value = "One-click Markdown copy button\nResponsive two-column layout";
  fixedInput.value = "Empty lines creating blank bullets";

  docTitleInput.value = "POST /v1/notes/format";
  docSummaryInput.value = "Converts raw notes into clean Markdown sections ready for docs.";
  docExampleInput.value = '{\n  "format": "markdown",\n  "include_examples": true\n}';

  renderChangelog();
  renderDocBlock();
});

[versionInput, addedInput, fixedInput].forEach((el) => {
  el.addEventListener("input", renderChangelog);
});

[docTitleInput, docSummaryInput, docExampleInput].forEach((el) => {
  el.addEventListener("input", renderDocBlock);
});

document.querySelectorAll(".copy-btn").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const target = document.getElementById(btn.dataset.target);
    if (!target) return;
    await navigator.clipboard.writeText(target.textContent);
    const original = btn.textContent;
    btn.textContent = "Copied!";
    setTimeout(() => {
      btn.textContent = original;
    }, 1200);
  });
});

renderChangelog();
renderDocBlock();
