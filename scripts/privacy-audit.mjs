import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const SCAN_TARGETS = ["src", "public", "docs", "README.md"];
if (fs.existsSync(path.join(ROOT, "out"))) {
  SCAN_TARGETS.push("out");
}

const FORBIDDEN_PATTERNS = [
  { label: "Google Drive URL", regex: /drive\.google\.com/i },
  { label: "Google Docs URL", regex: /docs\.google\.com/i },
  { label: "Gmail Address", regex: /[a-zA-Z0-9._%+-]+@gmail\.com/i },
  { label: "Corporate Email", regex: /insight-lab\.co\.jp/i },
  { label: "Employer Name (INSIGHT LAB)", regex: /INSIGHT\s*LAB/i },
  { label: "Employer Abbreviation (ISL)", regex: /\bISL\b/ },
  { label: "Next Employer Name", regex: /俄|にわか|NIWAKA/i },
  {
    label: "Exact Transition Date",
    regex: /1\/31退職|2\/1入社|1月31日退職|2月1日入社/,
  },
  {
    label: "Live Workplace Sensitive Phrase",
    regex: /退職の連絡がまだ現場に届いていない/,
  },
  { label: "Personal Community Name", regex: /リベの人|リベシティ/ },
  { label: "Internal Tool/Client Context (Qlik)", regex: /\bQlik\b/i },
  { label: "Internal Tool Context (oVice)", regex: /\boVice\b/i },
  { label: "Internal Tool Context (Snowflake)", regex: /\bSnowflake\b/i },
  { label: "Person Name (遠山)", regex: /遠山/ },
];

const TEXT_EXTENSIONS = new Set([
  ".ts",
  ".tsx",
  ".js",
  ".jsx",
  ".mjs",
  ".json",
  ".css",
  ".html",
  ".md",
  ".txt",
]);

function walk(targetPath, results = []) {
  if (!fs.existsSync(targetPath)) return results;
  const stat = fs.statSync(targetPath);
  if (stat.isFile()) {
    if (TEXT_EXTENSIONS.has(path.extname(targetPath))) {
      results.push(targetPath);
    }
    return results;
  }
  for (const entry of fs.readdirSync(targetPath, { withFileTypes: true })) {
    const fullPath = path.join(targetPath, entry.name);
    if (entry.isDirectory()) {
      walk(fullPath, results);
    } else if (TEXT_EXTENSIONS.has(path.extname(entry.name))) {
      results.push(fullPath);
    }
  }
  return results;
}

let findings = 0;

for (const target of SCAN_TARGETS) {
  const files = walk(path.join(ROOT, target));
  for (const file of files) {
    const content = fs.readFileSync(file, "utf8");
    for (const rule of FORBIDDEN_PATTERNS) {
      if (rule.regex.test(content)) {
        findings++;
        console.error(
          `[PRIVACY FAIL] ${rule.label} matched in ${path.relative(ROOT, file)}`
        );
      }
    }
  }
}

if (findings > 0) {
  console.error(`\nPrivacy audit failed with ${findings} match(es).`);
  process.exit(1);
} else {
  console.log(
    `Privacy audit passed across ${SCAN_TARGETS.join(", ")} (0 forbidden matches).`
  );
}
