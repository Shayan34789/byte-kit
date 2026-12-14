export type ToolCategory =
  | "Color"
  | "Encoding"
  | "Formatter"
  | "Converter"
  | "Text"
  | "CSS"
  | "Security"
  | "Debugging"
  | "Generator"
  | "AI"
  | "Image";

export type ToolDefinition = {
  slug: string;
  title: string;
  description: string;
  category: ToolCategory;
  iconName: string;
  implemented?: boolean;
  usage?: string[];
};

export const categories = [
  "All",
  "Formatter",
  "CSS",
  "Converter",
  "Encoding",
  "Security",
  "Generator",
  "AI",
  "Text",
  "Color",
  "Image",
  "Debugging",
] as const;

export const tools: ToolDefinition[] = [
  {
    slug: "json-formatter",
    title: "JSON Formatter & Validator",
    description: "Format, validate, beautify and minify JSON online. Get readable output and precise error locations for broken JSON — free, private, and entirely in your browser.",
    category: "Formatter",
    iconName: "BracketsCurly",
    implemented: true,
    usage: [
      "Paste your JSON into the left input panel.",
      "The tool validates it instantly — a green badge means valid, red means malformed.",
      "Click Beautify for readable 2-space formatting, or Minify for compact output.",
      "Use the copy button to grab the result.",
    ],
  },
  {
    slug: "px-to-rem",
    title: "PX to REM Converter",
    description: "Convert CSS pixels to rem units with a custom root font size. Get exact rem values for responsive, accessible layouts in one click — free, instant, no sign-up.",
    category: "CSS",
    iconName: "TextT",
    implemented: true,
    usage: [
      "Enter a pixel value in the Source Pixels field.",
      "Adjust the root base size if your project doesn't use the 16px default.",
      "Read the converted rem value in the result panel.",
      "Copy it straight into your CSS.",
    ],
  },
  {
    slug: "json-yaml-csv",
    title: "JSON / YAML / CSV",
    description: "Convert JSON to YAML or CSV — and arrays of objects to clean tables — directly in your browser. Paste your data, pick the format, copy or download the result free.",
    category: "Converter",
    iconName: "FileJs",
    implemented: true,
    usage: [
      "Paste a JSON array or object into the input panel.",
      "Choose Emit YAML or Emit CSV.",
      "Copy the converted output — note CSV needs an array of objects.",
    ],
  },
  {
    slug: "glassmorphism-generator",
    title: "Glassmorphism Generator",
    description: "Generate frosted-glass CSS with a live preview. Tune blur, opacity and tint, watch the glass panel update in real time, then copy production-ready CSS for your site.",
    category: "CSS",
    iconName: "Drop",
    implemented: true,
    usage: [
      "Drag the Blur Radius and Alpha Opacity sliders.",
      "Pick a surface tint with the color picker.",
      "Preview the frosted-glass effect live on the sample surface.",
      "Copy the generated CSS ruleset.",
    ],
  },
  {
    slug: "box-shadow-generator",
    title: "Box Shadow Generator",
    description: "Create soft, realistic CSS box shadows with a live preview. Adjust blur, opacity and color, then copy the exact box-shadow declaration for cards, modals and menus.",
    category: "CSS",
    iconName: "StackSimple",
    implemented: true,
    usage: [
      "Drag the Blur Radius and Alpha Opacity sliders.",
      "Preview the shadow live on the sample surface.",
      "Copy the generated box-shadow CSS into your stylesheet.",
    ],
  },
  {
    slug: "llm-token-counter",
    title: "LLM Token Counter",
    description: "Estimate how many tokens your text uses in large language models. Paste a prompt to see token, character and word counts before you send it to an AI API — free.",
    category: "AI",
    iconName: "BracketsAngle",
    implemented: true,
    usage: [
      "Paste your prompt or text into the input area.",
      "Read the estimated token count, character count, word count, and byte size.",
      "The token estimate uses a ~3.8 characters-per-token ratio.",
    ],
  },
  {
    slug: "invisible-character-cleaner",
    title: "Invisible Character Cleaner",
    description: "Detect and remove zero-width spaces and other hidden Unicode characters from copied text. See exactly what was stripped and copy clean text — free in your browser.",
    category: "AI",
    iconName: "MagnifyingGlass",
    implemented: true,
    usage: [
      "Paste text that may contain hidden or zero-width characters.",
      "Invisible characters are stripped automatically as you type.",
      "The badge shows how many characters were removed.",
      "Copy the cleaned output.",
    ],
  },
  {
    slug: "jwt-decoder",
    title: "JWT Decoder Online",
    description: "Decode JWT headers and payloads instantly, entirely on your device. Inspect claims, expiry and algorithm details without sending your token to any server — free.",
    category: "Security",
    iconName: "Key",
    implemented: true,
    usage: [
      "Paste a JWT — three Base64 segments separated by dots.",
      "The header and payload claims decode instantly in the panels below.",
      "Everything stays in your browser; tokens are never sent anywhere.",
    ],
  },
  {
    slug: "password-uuid-generator",
    title: "Password & UUID Generator",
    description: "Generate strong random passwords and RFC 4122 UUID v4 identifiers using browser cryptography. Set the length, generate, and copy — nothing ever leaves your device.",
    category: "Generator",
    iconName: "LockSimple",
    implemented: true,
    usage: [
      "Set the password length you want (8–128 characters).",
      "Click Sample Entropy Key to generate a cryptographically random password.",
      "Click Generate UUID for a random UUID v4.",
      "Use the copy buttons to grab either value.",
    ],
  },
  {
    slug: "image-svg-converter",
    title: "Image & SVG Converter",
    description: "Convert images between PNG, JPG and WebP — and rasterize SVG artwork — locally with Canvas. No uploads and no server file-size limits. Completely free and private.",
    category: "Image",
    iconName: "Image",
    implemented: true,
    usage: [
      "Drop a PNG, JPG, WebP, or SVG file onto the upload area — or click Browse files.",
      "Pick a target format: PNG, JPEG, or WebP.",
      "Adjust the quality slider for JPEG or WebP output.",
      "Click Convert, preview the result, then download it.",
    ],
  },
  {
    slug: "url-base64",
    title: "URL & Base64 Encoder",
    description: "Encode and decode URL percent-encoding and Base64 text in both directions. Paste a string or an encoded value and convert it locally — free, fast, and private.",
    category: "Encoding",
    iconName: "Link",
    implemented: true,
    usage: [
      "Paste your raw text into the input panel.",
      "Switch between URL percent-encoding and Base64.",
      "Copy the encoded output.",
    ],
  },
  {
    slug: "regex-tester",
    title: "Regex Tester",
    description: "Test regular expressions with live match highlighting, capture groups and a plain-English explanation of your pattern. Debug regex safely in your browser — free.",
    category: "Debugging",
    iconName: "Terminal",
    implemented: true,
    usage: [
      "Type your regular expression and flags (e.g. gi).",
      "Paste the text you want to test into the corpus box.",
      "Matches are listed instantly with a live match count.",
    ],
  },
  {
    slug: "case-converter",
    title: "Case Converter",
    description: "Convert text between camelCase, PascalCase, snake_case, kebab-case, Title Case, sentence case, UPPERCASE and lowercase — each variant in its own row, ready to copy.",
    category: "Text",
    iconName: "TextAa",
    implemented: true,
    usage: [
      "Type or paste text in any casing.",
      "All five casings — camelCase, kebab-case, snake_case, SCREAMING, and PascalCase — generate instantly.",
      "Copy the transformed output.",
    ],
  },
  {
    slug: "color-converter",
    title: "Color Converter",
    description: "Convert colors between HEX, RGB and HSL by typing in any field or picking a swatch. Get matching values and a ready-to-paste CSS declaration — free in your browser.",
    category: "Color",
    iconName: "Palette",
    implemented: true,
    usage: [
      "Pick a color with the swatch picker.",
      "Read the HEX, RGB, and HSL values in the output panel.",
      "Copy them straight into your CSS.",
    ],
  },
  {
    slug: "html-entity-encoder",
    title: "HTML Entity Encode Online",
    description: "Encode special characters as HTML entities — or decode them back — for safer markup, emails and templates. Paste your text and copy the escaped result instantly.",
    category: "Encoding",
    iconName: "Code",
    implemented: true,
    usage: [
      "Paste HTML or text containing special characters.",
      "Characters like <, >, &, and quotes are escaped automatically.",
      "Copy the safe escaped markup.",
    ],
  },
  {
    slug: "prompt-template-generator",
    title: "Prompt Template Generator",
    description: "Build reusable structured prompts for AI workflows. Pick a role, set the task and constraints, and copy a ready-to-use prompt template for ChatGPT, Claude and more.",
    category: "AI",
    iconName: "Sparkle",
    implemented: true,
    usage: [
      "Enter an agent role, the task, and your constraints.",
      "The structured prompt assembles live in the preview below.",
      "Copy it into your AI workflow.",
    ],
  },
  {
    slug: "batch-image-converter",
    title: "Batch Image Converter",
    description: "Convert many images at once to PNG, JPG or WebP with a quality slider, then download everything as one ZIP. Files are processed locally and never uploaded — free.",
    category: "Image",
    iconName: "Images",
    implemented: true,
    usage: [
      "Drop multiple images onto the upload area.",
      "Pick a target format and quality.",
      "Click Convert to process every file.",
      "Download all converted images as a single ZIP.",
    ],
  },
  {
    slug: "image-compressor",
    title: "Image Compressor",
    description: "Compress images with quality and maximum-size controls and see the savings before you download. Shrink JPG, PNG and WebP files locally in your browser — free.",
    category: "Image",
    iconName: "FileImage",
    implemented: true,
    usage: [
      "Drop an image onto the upload area.",
      "Choose an output format, quality, and max dimension.",
      "Click Compress and compare before/after file sizes.",
      "Download the compressed image.",
    ],
  },
  {
    slug: "heic-converter",
    title: "HEIC Converter",
    description: "Convert iPhone HEIC and HEIF photos to JPG, PNG or WebP right in your browser. No uploads and no apps to install — your photos stay on your device, always private.",
    category: "Image",
    iconName: "FileImage",
    implemented: true,
    usage: [
      "Drop a .heic or .heif photo onto the upload area.",
      "Pick a target format and quality.",
      "Click Convert — decoding can take a few seconds for large photos.",
      "Download the converted image.",
    ],
  },
  {
    slug: "avif-converter",
    title: "AVIF Converter",
    description: "Convert images to and from the modern AVIF format for smaller files at the same quality. Pick a quality level and download — processed locally in your browser.",
    category: "Image",
    iconName: "Image",
    implemented: true,
    usage: [
      "Drop a PNG, JPG, WebP, or AVIF image onto the upload area.",
      "Pick AVIF or a classic format as the target.",
      "Adjust quality, then click Convert.",
      "Download the result.",
    ],
  },
  {
    slug: "image-to-base64",
    title: "Image to Base64",
    description: "Encode any image as a Base64 data URI you can paste straight into CSS, HTML or JSON. See the character count and copy the full string — free and fully client-side.",
    category: "Encoding",
    iconName: "Code",
    implemented: true,
    usage: [
      "Drop an image onto the upload area.",
      "The Base64 data URI is generated instantly.",
      "Copy the full string or download it as a .txt file.",
    ],
  },
  {
    slug: "exif-remover",
    title: "EXIF Remover",
    description: "Strip GPS location, camera and device metadata from photos before you share them. Drop a photo, clean it, and download a private copy — nothing is uploaded, ever.",
    category: "Security",
    iconName: "ShieldCheck",
    implemented: true,
    usage: [
      "Drop a photo onto the upload area.",
      "Choose JPG or PNG output.",
      "Click Strip metadata to re-encode the image without EXIF data.",
      "Download the clean image.",
    ],
  },
  {
    slug: "svg-optimizer",
    title: "SVG Optimizer",
    description: "Minify SVG files by removing comments, metadata, editor namespaces and excess whitespace. See the byte savings and download a leaner SVG — free and client-side.",
    category: "Image",
    iconName: "Code",
    implemented: true,
    usage: [
      "Paste SVG markup or load an .svg file.",
      "Click Optimize to minify it.",
      "See exactly how many bytes were saved.",
      "Copy or download the optimized SVG.",
    ],
  },
  {
    slug: "favicon-generator",
    title: "Favicon Generator",
    description: "Turn one image into a complete favicon set: a multi-size favicon.ico plus 16, 32 and 48px PNG icons. Generate and download everything in seconds, free in browser.",
    category: "Generator",
    iconName: "Star",
    implemented: true,
    usage: [
      "Drop a square logo or image onto the upload area.",
      "Click Generate favicon.",
      "Preview the 16, 32, and 48px icons.",
      "Download favicon.ico or the individual PNGs.",
    ],
  },
  {
    slug: "sql-formatter",
    title: "SQL Formatter & Minifier",
    description: "Format and minify SQL for PostgreSQL, MySQL, SQLite and BigQuery with dialect-aware keyword casing. Paste a messy query and get clean, readable SQL in one click.",
    category: "Formatter",
    iconName: "Database",
    implemented: true,
    usage: [
      "Paste your SQL into the input panel.",
      "Pick a dialect: PostgreSQL, MySQL, SQLite, or BigQuery.",
      "Switch between Format for readable output and Minify for compact output.",
      "Copy the result into your editor or query tool.",
    ],
  },
  {
    slug: "curl-converter",
    title: "cURL to Code Generator",
    description: "Convert cURL commands into JavaScript fetch, Python requests, Go or PHP code. Paste a cURL from your browser dev tools and get runnable code instantly — free.",
    category: "Converter",
    iconName: "Terminal",
    implemented: true,
    usage: [
      "Paste a curl command copied from DevTools or a terminal.",
      "Pick a target language: fetch, axios, Python requests, Go, or PHP.",
      "The generated code appears instantly — unsupported flags are reported, not guessed.",
      "Copy the code into your project.",
    ],
  },
  {
    slug: "git-command-builder",
    title: "Git Command Builder",
    description: "Build exact Git commands without memorizing flags. Choose an operation — undo, rebase, stash, cherry-pick — add the details, and copy the finished command free.",
    category: "Debugging",
    iconName: "GitBranch",
    implemented: true,
    usage: [
      "Pick the scenario you need: undo a commit, rebase, stash, cherry-pick, and more.",
      "Fill in the options, like how many commits back or which file.",
      "Read the plain-English explanation and any destructive-command warning.",
      "Copy the exact command and run it in your terminal.",
    ],
  },
  {
    slug: "hash-generator",
    title: "HMAC & Hash Generator",
    description: "Generate MD5, SHA-256 and SHA-512 hashes plus HMAC signatures with hex or Base64 output, computed locally with WebCrypto. Your text never leaves the browser.",
    category: "Security",
    iconName: "Hash",
    implemented: true,
    usage: [
      "Type or paste the text you want to hash.",
      "Switch to HMAC mode and enter a secret key for keyed hashes.",
      "Choose hex or base64 output.",
      "Copy the hash — everything is computed in your browser.",
    ],
  },
  {
    slug: "bcrypt-tester",
    title: "Bcrypt Hash Tester",
    description: "Hash passwords with bcrypt or Argon2id and verify a password against an existing hash, all client-side. Tune the cost and see generation time before you ship.",
    category: "Security",
    iconName: "ShieldCheck",
    implemented: true,
    usage: [
      "Choose Bcrypt or Argon2id mode.",
      "Enter a password and click Generate hash to create a hash.",
      "To verify, paste a password and its hash, then click Verify.",
      "A match or no-match result appears instantly — nothing leaves your browser.",
    ],
  },
  {
    slug: "tailwind-css-converter",
    title: "Tailwind ↔ CSS Converter",
    description: "Convert plain CSS declarations to Tailwind utility classes — and Tailwind classes back to CSS. Paste spacing, color or layout code and translate it instantly.",
    category: "CSS",
    iconName: "ArrowsLeftRight",
    implemented: true,
    usage: [
      "Pick a direction: CSS to Tailwind or Tailwind to CSS.",
      "Paste your declarations or utility classes.",
      "The conversion appears instantly; anything outside the common-property coverage is listed, not dropped silently.",
      "Copy the result.",
    ],
  },
  {
    slug: "svg-to-component",
    title: "SVG to React Component",
    description: "Turn raw SVG markup into a typed TypeScript React component or a Vue single-file component. Set the component name, strip fixed sizes, and copy production code.",
    category: "Converter",
    iconName: "Code",
    implemented: true,
    usage: [
      "Paste SVG markup or load an .svg file.",
      "Pick React (TSX) or Vue SFC output and set a component name.",
      "Toggle stripping width and height so the component sizes via props.",
      "Copy the generated component into your project.",
    ],
  },
  {
    slug: "gradient-generator",
    title: "CSS Gradient Generator",
    description: "Design multi-stop linear and radial CSS gradients with a live preview. Add stops, drag positions, switch direction, then copy the finished background CSS free.",
    category: "CSS",
    iconName: "Palette",
    implemented: true,
    usage: [
      "Pick linear, radial, or mesh-style mode.",
      "Add color stops and drag their positions.",
      "Tune the angle (linear) or position (radial) and watch the live preview.",
      "Copy the pure CSS output.",
    ],
  },
  {
    slug: "cron-expression-generator",
    title: "Cron Expression Generator & Explainer",
    description: "Build and explain cron expressions with a visual editor, plain-English translation and the next five run times in your timezone — free, private, in your browser.",
    category: "Generator",
    iconName: "Clock",
    implemented: true,
    usage: [
      "Pick a preset, or edit the five fields — minute, hour, day of month, month, day of week.",
      "Or type a full cron expression and read the plain-English explanation below it.",
      "Check the next 5 run times in your timezone before you deploy the schedule.",
      "Copy the expression into your crontab, CI config, or scheduler.",
    ],
  },
  {
    slug: "unix-timestamp-converter",
    title: "Unix Timestamp Converter",
    description: "Convert Unix timestamps to human dates and back — seconds, milliseconds, microseconds and nanoseconds auto-detected, with local time, UTC, ISO 8601 and relative time. Free, in your browser.",
    category: "Converter",
    iconName: "Timer",
    implemented: true,
    usage: [
      "Watch the current Unix time tick at the top, or pause it to copy an exact value.",
      "Paste a timestamp — seconds, milliseconds, microseconds, or nanoseconds are detected automatically.",
      "Read the date in your timezone, UTC, and ISO 8601, plus how long ago it was.",
      "Or pick a date and time below to get its timestamp in seconds and milliseconds.",
    ],
  },
  {
    slug: "json-to-typescript",
    title: "JSON to TypeScript",
    description: "Generate clean TypeScript interfaces or type aliases from JSON data or JSON Schema. Paste a sample payload and get typed definitions with optional fields marked.",
    category: "Converter",
    iconName: "BracketsCurly",
    implemented: true,
    usage: [
      "Paste a JSON object, array, or JSON Schema.",
      "Choose interface or type-alias output style.",
      "Nested objects become named interfaces; keys missing from some array items become optional.",
      "Copy the generated types into your project.",
    ],
  },
];

export const getTool = (slug: string) => tools.find((tool) => tool.slug === slug);

// Curated internal links: 3 related tools per page, chosen by workflow
// adjacency (e.g. JWT Decoder <-> Base64), not just same-category. Every
// tool page gets exactly 3 related links, including tools that are alone
// in their category and would otherwise show none.
export const relatedToolsMap: Record<string, string[]> = {
  "json-formatter": ["json-yaml-csv", "json-to-typescript", "url-base64"],
  "px-to-rem": ["glassmorphism-generator", "box-shadow-generator", "tailwind-css-converter"],
  "json-yaml-csv": ["json-formatter", "case-converter", "sql-formatter"],
  "glassmorphism-generator": ["box-shadow-generator", "px-to-rem", "tailwind-css-converter"],
  "box-shadow-generator": ["glassmorphism-generator", "gradient-generator", "color-converter"],
  "llm-token-counter": ["prompt-template-generator", "invisible-character-cleaner", "case-converter"],
  "invisible-character-cleaner": ["llm-token-counter", "case-converter", "regex-tester"],
  "jwt-decoder": ["unix-timestamp-converter", "url-base64", "password-uuid-generator"],
  "password-uuid-generator": ["jwt-decoder", "exif-remover", "invisible-character-cleaner"],
  "image-svg-converter": ["batch-image-converter", "image-compressor", "svg-to-component"],
  "url-base64": ["jwt-decoder", "html-entity-encoder", "image-to-base64"],
  "regex-tester": ["json-formatter", "case-converter", "invisible-character-cleaner"],
  "case-converter": ["regex-tester", "json-formatter", "git-command-builder"],
  "color-converter": ["glassmorphism-generator", "box-shadow-generator", "gradient-generator"],
  "html-entity-encoder": ["url-base64", "image-to-base64", "regex-tester"],
  "prompt-template-generator": ["llm-token-counter", "invisible-character-cleaner", "git-command-builder"],
  "batch-image-converter": ["image-svg-converter", "image-compressor", "heic-converter"],
  "image-compressor": ["batch-image-converter", "image-svg-converter", "avif-converter"],
  "heic-converter": ["batch-image-converter", "image-compressor", "avif-converter"],
  "avif-converter": ["image-svg-converter", "image-compressor", "heic-converter"],
  "image-to-base64": ["url-base64", "html-entity-encoder", "svg-optimizer"],
  "exif-remover": ["image-compressor", "heic-converter", "password-uuid-generator"],
  "svg-optimizer": ["image-svg-converter", "favicon-generator", "image-to-base64"],
  "favicon-generator": ["svg-optimizer", "image-svg-converter", "svg-to-component"],
  "sql-formatter": ["json-formatter", "json-yaml-csv", "regex-tester"],
  "curl-converter": ["cron-expression-generator", "json-formatter", "json-to-typescript"],
  "git-command-builder": ["cron-expression-generator", "regex-tester", "case-converter"],
  "hash-generator": ["jwt-decoder", "password-uuid-generator", "bcrypt-tester"],
  "bcrypt-tester": ["password-uuid-generator", "hash-generator", "jwt-decoder"],
  "tailwind-css-converter": ["glassmorphism-generator", "box-shadow-generator", "px-to-rem"],
  "svg-to-component": ["svg-optimizer", "image-svg-converter", "favicon-generator"],
  "gradient-generator": ["glassmorphism-generator", "box-shadow-generator", "color-converter"],
  "json-to-typescript": ["json-formatter", "json-yaml-csv", "curl-converter"],
  "cron-expression-generator": ["unix-timestamp-converter", "git-command-builder", "curl-converter"],
  "unix-timestamp-converter": ["cron-expression-generator", "jwt-decoder", "curl-converter"],
};

export const getRelatedTools = (slug: string): ToolDefinition[] =>
  (relatedToolsMap[slug] ?? [])
    .map((relatedSlug) => getTool(relatedSlug))
    .filter((tool): tool is ToolDefinition => tool !== undefined)
    .slice(0, 3);
