export type ToolFaq = { question: string; answer: string };

export type ToolExample = {
  intro: string;
  inputLabel: string;
  input: string;
  outputLabel: string;
  output: string;
  note: string;
};

export type ToolContent = {
  details: string[];
  example?: ToolExample;
  faqs: ToolFaq[];
};

export const toolContent: Record<string, ToolContent> = {
  "avif-converter": {
    details: [
      "The AVIF Converter converts images to AVIF — the AV1 Image File Format — and converts AVIF files back to PNG, JPEG, or WebP when something cannot open them. AVIF is the newest of the mainstream web image formats and the most efficient: photographs typically come out 30–50% smaller than the same image as JPEG. The converter is for developers and site owners chasing smaller page weights, and for anyone who has been handed an .avif file their tools refuse to read.",
      "AVIF wraps a still frame of the AV1 video codec in a HEIF container. AV1's intra-frame prediction and larger transform blocks squeeze photographic detail harder than JPEG's decades-old DCT scheme, and the format also supports transparency, 10- and 12-bit color, and HDR. In this tool the work is done by your browser: the image is drawn to a canvas and encoded with the Canvas API, and AVIF inputs are decoded by the browser's built-in AV1 decoder. A quality slider sets how aggressively the encoder trades detail for bytes.",
      "The natural home for AVIF output is the web: hero images, product photography, and galleries where hundreds of kilobytes per image decide whether a page feels instant. Served with a JPEG fallback through the picture element, AVIF lets supporting browsers — now the large majority — download the small file while older ones still work. The reverse direction matters too: screenshots and downloads increasingly arrive as AVIF, and converting them to PNG makes them usable in editors, documents, and issue trackers.",
      "Support has one rough edge: not every browser can encode AVIF through the canvas. Chrome and Edge can; if yours cannot, the tool reports the problem rather than substituting another format, and switching browser is the workaround. AVIF encoding is also slower than JPEG — the codec does more analysis per pixel — and some content management systems, social platforms, and older apps still reject AVIF uploads entirely. At very low quality settings AVIF tends to smooth fine texture and text rather than block, so check edges in the preview. Conversion happens locally; your images are never sent to a server.",
    ],
    example: {
      intro: "A store owner wants the product photography on a category page to load faster without visibly softer images.",
      inputLabel: "Input",
      input: "product-shot.jpg — 2400 × 1800, 890 KB\nSettings: target format AVIF, quality 80%",
      outputLabel: "Output",
      output: "product-shot.avif — 2400 × 1800, 342 KB",
      note: "Roughly 62% smaller at a setting where edges and gradients hold up; on a live site, serve it with a JPEG fallback for older browsers.",
    },
    faqs: [
      {
        question: "Is AVIF better than WebP?",
        answer: "For photographic content, generally yes — AVIF typically produces files 20–30% smaller than WebP at equivalent visual quality, and it handles gradients and dark scenes more gracefully. WebP still encodes faster and is accepted in more places, so it remains a reasonable choice when turnaround or compatibility matters more than size.",
      },
      {
        question: "Which browsers support AVIF?",
        answer: "For viewing, all current major browsers: Chrome, Edge, Firefox, and Safari from version 16.4 onward. Encoding through the canvas is narrower — Chrome and Edge support it, and other browsers may refuse, in which case this tool tells you instead of silently producing a different format.",
      },
      {
        question: "Why did the conversion fail in my browser?",
        answer: "Producing an AVIF file depends on the browser's built-in AV1 encoder being available to the Canvas API. If yours does not expose one, the encode cannot happen and the tool reports an error. Converting in a current version of Chrome or Edge is the practical workaround.",
      },
      {
        question: "Can I convert an AVIF file back to JPEG or PNG?",
        answer: "Yes — the converter accepts AVIF as an input as well as an output. That is mainly useful when a screenshot, download, or asset arrives as AVIF and the editor, document, or system you need it in cannot open the format.",
      },
      {
        question: "Does AVIF support transparency?",
        answer: "Yes. AVIF stores an alpha channel alongside the color data, so a transparent PNG can be converted to AVIF without losing its see-through areas — something JPEG cannot do at all. Note that converting a transparent image to JPEG output here flattens it onto a white background.",
      },
    ],
  },
  "batch-image-converter": {
    details: [
      "The Batch Image Converter applies one format change to a whole set of images at once and returns them as a single ZIP download. Instead of opening files one by one, you drop in a folder's worth of PNG, JPEG, WebP, SVG, AVIF, or BMP images, choose PNG, JPEG, or WebP as the target, and every file is converted with the same settings. It suits anyone normalizing a mixed asset folder — design exports, screenshot sets, or product photos — into one consistent format.",
      "Files are processed sequentially in your browser. Each image is decoded, drawn to a canvas at its native size, and re-encoded with the Canvas API at the quality you set; for JPEG output the canvas is first filled white so transparency flattens cleanly. Converted files keep their original names with the extension swapped, and when the run finishes they are bundled into a ZIP archive generated locally with JSZip. A file that fails to decode is marked with an error and skipped rather than stopping the rest of the batch.",
      "The typical use is asset preparation at the start of a project: turning a designer's mixed export folder into uniform WebP files for a website, converting a set of AVIF or WebP screenshots back to PNG for documentation, or producing JPEG versions of an entire photo set for a client whose systems reject newer formats. Applying one quality setting across the set also keeps compression consistent, so images that appear side by side on a page age at the same rate instead of some looking noticeably softer than others.",
      "Because everything happens in browser memory, very large batches of high-resolution photos can slow the tab down; splitting a huge job into groups of a few dozen files is more reliable. The converter also applies a single target format and quality to every file — it is a normalization tool, not a per-image editor — and converting up to PNG from a lossy source increases size without adding detail. No image is sent to a server at any stage: reading, encoding, and zipping all happen on your device, which matters when the batch contains screenshots or unreleased work.",
    ],
    example: {
      intro: "A documentation writer has a folder of app screenshots in PNG and needs them all as WebP for the docs site.",
      inputLabel: "Input",
      input: "14 PNG screenshots — 1440 × 900 each, 1.1–1.9 MB each, 21 MB total\nSettings: target format WebP, quality 85%",
      outputLabel: "Output",
      output: "byte-kit-batch-webp.zip — 14 WebP files with their original names, 90–160 KB each, 1.8 MB total",
      note: "One format and quality applied across the set keeps the folder consistent, and the ZIP arrives as a single download.",
    },
    faqs: [
      {
        question: "Which output format should I choose?",
        answer: "WebP is the usual pick for the web — typically 25–35% smaller than JPEG or PNG at comparable quality, and supported by all modern browsers. Choose PNG when you need lossless output or transparency, and JPEG when the files are headed for older software or systems with strict format requirements.",
      },
      {
        question: "Is there a limit on how many images I can convert?",
        answer: "There is no fixed cap, but every file is held in your browser's memory while it is processed and zipped. A few dozen images is comfortable; hundreds of high-resolution photos can slow the tab or exhaust memory, so split very large jobs into smaller groups.",
      },
      {
        question: "What happens if one file in the batch is corrupt or unsupported?",
        answer: "That file is marked with an error and skipped, and the rest of the batch continues. The ZIP you download contains only the files that converted successfully, so check the per-file status list before assuming a file is missing by accident.",
      },
      {
        question: "Do the converted files keep their original names?",
        answer: "Yes. Each output keeps the source file's name with only the extension changed — hero.png becomes hero.webp, for example. Files are delivered inside one ZIP archive rather than as individual downloads.",
      },
      {
        question: "Can I give different files different formats or quality settings?",
        answer: "Not in one run — the point of the tool is one target format and one quality applied uniformly. If a few images need individual treatment, run them separately or use the single-image converter and compressor for those.",
      },
    ],
  },
  "bcrypt-tester": {
    details: [
      "This tester generates password hashes with bcrypt or Argon2id and verifies a password against an existing hash of either type, entirely on the client side. It is built for developers wiring up authentication who need to know what a hash should look like, seed a test database with a user whose password they know, or work out whether a login failure lives in the hashing step or elsewhere. Because the inputs are real passwords and real hashes, nothing being sent to a server is a feature, not a footnote.",
      "Bcrypt's output encodes everything verification needs in 60 characters: the $2b$ prefix names the algorithm version, the next field is the cost, and the remaining 53 characters are a 22-character random salt followed by the 31-character hash, both in bcrypt's own base64 alphabet. The cost is exponential — the key schedule runs 2^cost iterations — so each step up doubles the work for attacker and server alike. Here bcrypt runs through a JavaScript implementation, with the cost adjustable from its default of 10. Argon2id mode loads a WebAssembly build of the reference implementation with fixed, browser-friendly parameters: 3 iterations, 4096 KiB of memory, single-threaded parallelism, 32-byte output, returned in the standard PHC format beginning $argon2id$v=19$. In both modes the salt is generated fresh for every hash.",
      "In practice the tester answers questions that come up mid-debugging. When a staging login rejects a password you are certain is correct, verifying it here isolates whether the stored hash or the application logic is at fault. Choosing a production cost factor, you can feel the difference between 10 and 12 before committing to it. Pasting in an unrecognized hash from an older project's database shows whether it is bcrypt or Argon2id, and at what parameters. Instructors use it too: hash the same password twice, and the class sees two different strings that both verify.",
      "A hash generated here protects a password only as well as the password deserves: a dictionary word at cost 12 still falls almost immediately, because attackers try likely passwords first. The Argon2id memory setting of 4 MiB is deliberately light for a browser tab; production guidance recommends considerably more, so treat these parameters as illustrative, not a configuration to copy. Generate throwaway hashes freely, but verify real users' hashes inside your own stack, where your credential-handling rules apply.",
    ],
    example: {
      intro: "Hashing a familiar passphrase with bcrypt at the default cost produces a string in the standard format below.",
      inputLabel: "Settings",
      input: "Password: correct horse battery staple\nMode: Bcrypt\nCost: 10",
      outputLabel: "Output",
      output: "$2b$10$5R1Hp/YyA7PnxUqy7A4aaO1T7wc.kTFg57T/JiH858MhEfEMGml56",
      note: "The 22 characters after the cost are the salt, and they are random — hashing the same password again gives a completely different string that still verifies as correct.",
    },
    faqs: [
      {
        question: "What's the difference between bcrypt and Argon2id?",
        answer: "Both are salted, deliberately slow password hashes, but they tax hardware differently. Bcrypt's cost scales CPU time through its key schedule. Argon2id, the winner of the Password Hashing Competition, additionally fills a configurable block of memory, which blunts the advantage of GPU and ASIC crackers. New systems generally prefer Argon2id; bcrypt remains everywhere and is still considered safe at sensible costs.",
      },
      {
        question: "What does the cost factor do?",
        answer: "It sets how many iterations of bcrypt's key schedule run: 2 raised to the cost. Moving from cost 10 to 11 doubles the hashing time, and 12 quadruples it relative to 10. The right value is the highest your login latency budget tolerates — commonly 10 to 12 — and it should be re-benchmarked as hardware improves, because yesterday's expensive hash gets cheaper every year.",
      },
      {
        question: "Why does verifying take a moment?",
        answer: "Verification is generation in disguise: the tool reads the salt and cost stored inside the hash string, hashes the candidate password with those exact parameters, and compares the results. The delay you feel is the same cost the original hashing paid, which is precisely the friction that makes bulk guessing against a leaked database impractical.",
      },
      {
        question: "Why do two hashes of the same password look completely different?",
        answer: "Each hash embeds a freshly generated random salt, so the computation starts from a different point every time and the outputs share nothing but their format. This is intentional: identical passwords in a leaked database do not reveal themselves by having identical hashes, and precomputed rainbow tables become useless. Verification still works because the salt travels inside the stored string.",
      },
      {
        question: "Can I recover a password from its hash?",
        answer: "There is no inverse operation to run. The only route is guessing — dictionary words, known breaches, then brute force — and testing each guess against the hash. Strong hashing makes each guess expensive, but a weak password is among the first guesses tried, so the strength of the original password matters more than any other factor.",
      },
    ],
  },
  "box-shadow-generator": {
    details: [
      "A soft drop shadow is the piece of CSS developers re-derive most often, and this generator reduces it to three controls: a blur radius slider, an alpha opacity slider, and a shadow color picker, with a live preview on a sample surface and the declaration one click away. The shadow drops straight down from the element, the way a card hovers over a page under overhead light. It suits developers who want a believable elevation shadow without memorising the four-value syntax, and anyone prototyping card, dropdown, or modal styling who would rather drag a slider than guess numbers.",
      "The box-shadow property takes its values in a fixed order: horizontal offset, vertical offset, blur radius, spread radius, then color. This generator fixes the horizontal offset at 0 and the vertical offset at 12px, leaves spread at 0, and lets you control the two values that change the character of the shadow most. Blur is a Gaussian blur applied to the shadow's silhouette — the shadow is drawn as the element's shape, then softened, so a 24px blur makes the shadow appear to grow by roughly that amount. Color is black with its alpha set by the opacity slider, expressed as rgba(0, 0, 0, 0.35) at the default, letting the page color show through instead of stamping a flat grey patch.",
      "Reach for it when a pricing card needs to lift off a white page, a dropdown menu must separate from the content it covers, a modal should cast depth over a dimmed backdrop, or a floating action button needs to read as raised. Because the offset and blur are fixed in proportion, the result behaves like the middle rung of an elevation scale: present but not dramatic. Teams often generate the base value here, then derive hover and pressed variants by editing the blur and alpha numbers in the pasted CSS.",
      "The trade-off for that simplicity is scope. There is one shadow, not a stack, and no controls for spread or inset shadows — designs that need a contact shadow plus an ambient one, or an inner shadow for a pressed input, require hand-editing once pasted. The declaration is plain CSS with universal browser support, so nothing about the output can break. Your adjustments are self-contained: values live in the page's local state, are never sent anywhere, and vanish when you navigate away.",
    ],
    example: {
      intro: "With the blur and opacity sliders at their starting positions, the generator emits a single declaration:",
      inputLabel: "Settings",
      input: "Blur radius: 24px\nAlpha opacity: 0.35",
      outputLabel: "Generated CSS",
      output: "/* Layered Tactile Shadow */\nbox-shadow: 0 12px 24px rgba(0, 0, 0, 0.35);",
      note: "The example shows the fixed 12px vertical drop with the slider-controlled blur and alpha filled in.",
    },
    faqs: [
      {
        question: "What's the difference between blur and spread?",
        answer: "Blur softens the shadow's silhouette and makes it appear larger and lighter; spread expands or shrinks the shadow's shape itself before any blurring, keeping edges comparatively firm. This generator leaves spread at 0, so if you need a denser shadow you can add a fourth length by hand, for example box-shadow: 0 12px 24px 4px rgba(0, 0, 0, 0.35).",
      },
      {
        question: "How do I make shadows look natural?",
        answer: "Keep them softer and lighter than your first instinct — a large blur with modest opacity reads as ambient light, while a small blur at high opacity looks like a printed outline. On colored backgrounds, tint the shadow toward the background hue instead of pure black; edit the rgba values in the pasted declaration to do this.",
      },
      {
        question: "Why is the offset fixed at 0 12px?",
        answer: "A straight-down shadow with a moderate drop matches the common case of an element lit from above, like a card on a desk. Fixing it keeps the tool to the two controls that matter most; once pasted, the second value is yours to change if your design's light comes from an angle.",
      },
      {
        question: "How do I build a layered shadow from this output?",
        answer: "box-shadow accepts several shadows separated by commas, applied front to back. Take this declaration as the ambient layer, then add a shorter, darker contact layer before it, such as 0 2px 6px rgba(0, 0, 0, 0.25), and the element gains the two-part depth that design systems use for elevation.",
      },
      {
        question: "Can this make an inset shadow?",
        answer: "Not through the sliders, but the edit is one word: add the inset keyword to the pasted value, for example box-shadow: inset 0 2px 6px rgba(0, 0, 0, 0.2). Inset shadows render inside the border, which suits pressed buttons and recessed input fields.",
      },
    ],
  },
  "case-converter": {
    details: [
      "The Case Converter rewrites text in every common casing convention at once. Paste an identifier, a database column name, a heading, or a full sentence, and the tool produces camelCase, PascalCase, snake_case, kebab-case, and SCREAMING_SNAKE_CASE versions for code, plus Title Case, sentence case, UPPERCASE, and lowercase renderings for prose. Each variant appears in its own row with a copy button, so the one you need is a click away. It is built for developers moving names between languages and systems, and for writers normalizing headings and titles.",
      "Conversion happens in two stages. First the input is split into words: boundaries are taken from separators such as spaces, underscores, and hyphens, and from case transitions inside a run of characters, where a lowercase letter followed by a capital starts a new word. Runs of consecutive capitals are kept together as a single acronym-like word, so an identifier containing HTTP or API does not shatter into individual letters. Then the word list is rebuilt according to the target convention: camelCase lowercases the first word and capitalizes the rest, snake_case joins lowercase words with underscores, kebab-case uses hyphens, and SCREAMING_SNAKE_CASE uppercases everything. Because every style derives from the same word list, the variants are consistent with each other.",
      "The everyday use case is porting names across a stack: a PostgreSQL column called created_at becomes createdAt in a TypeScript model and CreatedAt in a C# class; a page heading becomes a kebab-case URL slug or a CSS class name; an environment variable in SCREAMING_SNAKE_CASE becomes a camelCase property in a configuration object. Writers use the prose styles to fix headings typed in all caps, apply Title Case to article headlines, or normalize a pasted paragraph to sentence case before editing it.",
      "A converter applies rules mechanically, and a few things fall outside the rules. It cannot know that a brand name has internal capitals by design, or whether your team's convention writes an identifier as userId or userID; acronyms in particular deserve a glance after conversion, because a splitter must guess where an acronym ends and the next word begins. Numbers stay attached to the word they follow, and punctuation in prose input may need tidying before the output is final. None of this involves a server: the text is split and rebuilt in your browser as you type, and nothing you paste is transmitted or retained.",
    ],
    example: {
      intro: "A snake_case database-style name converted into the five code conventions, all generated from the same three words: user, profile, image.",
      inputLabel: "Input",
      input: "user_profile_image",
      outputLabel: "Output",
      output: "camelCase: userProfileImage\nPascalCase: UserProfileImage\nsnake_case: user_profile_image\nkebab-case: user-profile-image\nSCREAMING_SNAKE_CASE: USER_PROFILE_IMAGE",
      note: "Only the joining character and the capitalization pattern change between variants; the underlying words stay identical.",
    },
    faqs: [
      {
        question: "Which case should I use for variable names?",
        answer: "Match the convention of the language you are writing: camelCase for variables and functions in JavaScript and TypeScript, snake_case in Python, Ruby, and Rust, PascalCase for classes in most languages and for components in React, and kebab-case for CSS properties, class names in many style guides, and URLs. Consistency inside a project matters more than the particular choice, and linters in most ecosystems enforce one style.",
      },
      {
        question: "How does the converter split words?",
        answer: "It looks for boundaries in three places: explicit separators (spaces, underscores, hyphens), transitions from a lowercase letter to an uppercase letter, and the point where a run of capitals gives way to a normally capitalized word. The resulting word list is then lowercased and rebuilt in the target style. This is why input in any one convention converts cleanly to all the others: they all reduce to the same words.",
      },
      {
        question: "What is the difference between camelCase and PascalCase?",
        answer: "Both join words without separators and capitalize each word except, in camelCase, the first one. userProfile is camelCase; UserProfile is PascalCase. The convention in most languages is camelCase for variables and methods and PascalCase for types, classes, and React components, so the two are often produced side by side from the same source name.",
      },
      {
        question: "Why did my acronym change, turning ID into Id?",
        answer: "When the converter rebuilds words in camelCase or PascalCase it capitalizes only the first letter of each word, so an all-caps acronym like ID comes out as Id unless it lands at the end of a camelCase name, where capitals are preserved by position. Teams differ on whether they prefer userId or userID; check your style guide and adjust the acronym after converting if your convention keeps it in capitals.",
      },
      {
        question: "Can I use kebab-case output as a URL slug?",
        answer: "For plain words, yes: kebab-case is exactly the slug format, lowercase words joined by hyphens. Before using it as a slug, make sure the source text contains no punctuation, apostrophes, or accented characters, because those characters are not valid or not desirable in URLs. Strip them first, convert, and the result is ready to paste into a route or a file name.",
      },
    ],
  },
  "color-converter": {
    details: [
      "The Color Converter translates a color between the HEX, RGB, and HSL formats used across CSS and design tools, with a swatch picker for choosing visually and fields for pasting exact values. Enter a color in any one format and the others update immediately, along with a ready-to-paste CSS declaration. It is aimed at developers and designers who receive colors in one notation, typically a hex value from a design file, and need another notation for the task at hand, such as adjusting a shade programmatically in HSL.",
      "The three formats describe the same sRGB color space with different coordinates, and the conversions are arithmetic. A hex value is simply the red, green, and blue channels written in base 16, two digits per channel, so #3B82F6 is red 0x3B (59), green 0x82 (130), and blue 0xF6 (246). Moving from RGB to HSL is geometric: the channels are normalized to the range 0 to 1, lightness is the midpoint between the largest and smallest channel, saturation is the size of that spread relative to lightness, and hue is an angle from 0 to 360 degrees determined by which channel dominates and how the other two are balanced. Because hue and the two percentages are usually rounded to whole numbers for display, converting a rounded HSL value back can land one unit away from the original channel value.",
      "Day-to-day uses include translating a palette from a design tool into a stylesheet, deriving hover and disabled states by raising or lowering the lightness of a base color in HSL rather than guessing new hex digits, documenting brand colors in every format a style guide needs.",
      "The formats share real limits. HEX, RGB, and HSL all describe the sRGB gamut, so colors from a wide-gamut display or a print workflow cannot be represented exactly and will be clipped to the nearest available color. The converter focuses on the three core opaque formats; transparency requires an alpha channel, expressed as an eight-digit hex value or with rgba() and hsla() in CSS. And while HEX to RGB is perfectly lossless, HSL's rounded percentages make it a working format rather than an archival one. The conversion itself is a handful of arithmetic operations performed in the page: no color you enter is sent anywhere or saved.",
    ],
    example: {
      intro: "A blue taken from a typical UI palette, shown in all three formats. The values below are exact conversions of one another.",
      inputLabel: "Input (HEX)",
      input: "#3B82F6",
      outputLabel: "Output (RGB and HSL)",
      output: "RGB: rgb(59, 130, 246)\nHSL: hsl(217, 91%, 60%)",
      note: "The hex pairs convert directly (3B = 59, 82 = 130, F6 = 246), and the HSL form shows why this format is handy: raising the 60% lightness produces a tint of the same blue.",
    },
    faqs: [
      {
        question: "When should I use HSL over HEX?",
        answer: "Use HSL when you need systematic variations of a color: hover states, gradient stops, or a full theme scale. Holding hue and saturation steady and stepping lightness up or down produces shades that clearly belong to the same family, which is nearly impossible to do reliably by editing hex digits. Use HEX for storing and communicating final, fixed color values, where compactness and exactness matter more than adjustability.",
      },
      {
        question: "Does this support alpha transparency?",
        answer: "The converter covers the three core opaque formats. For transparency in CSS, append an alpha channel: an eight-digit hex value such as #3B82F680 (the final pair is opacity, roughly 50 percent here), or the functional forms rgba(59, 130, 246, 0.5) and hsla(217, 91%, 60%, 0.5). Convert the base color here first, then add the alpha component in your stylesheet.",
      },
      {
        question: "Why does converting HSL back to HEX give a slightly different value?",
        answer: "Rounding. HSL is displayed with a whole-number hue and whole-percent saturation and lightness, but the underlying RGB channels have 256 steps each, so the rounded HSL numbers describe a small neighborhood of colors rather than one exact color. Converting back picks the center of that neighborhood, which can shift a channel by one. For exact work, treat HEX or RGB as the source of truth and HSL as the adjustment tool.",
      },
      {
        question: "How do I get a darker or lighter shade of a color?",
        answer: "Convert the color to HSL and change only the lightness value: lower it toward 0 percent for a darker shade, raise it toward 100 percent for a lighter tint, keeping hue and saturation untouched. Steps of 8 to 12 percentage points usually produce clearly distinct but harmonious states for buttons and backgrounds. Convert back to HEX for the final value to use in your stylesheet.",
      },
      {
        question: "What does the hue number actually represent?",
        answer: "Hue is an angle on the color wheel: 0 degrees is red, 60 is yellow, 120 is green, 180 is cyan, 240 is blue, and 300 is magenta, wrapping back to red at 360. It is the property that makes a color the kind of color it is, independent of how vivid (saturation) or bright (lightness) it appears. Knowing the landmarks makes HSL values readable at a glance: a hue of 217, as in the example on this page, sits in blue territory between cyan and pure blue.",
      },
    ],
  },
  "cron-expression-generator": {
    details: [
      "The Cron Expression Generator builds and explains standard five-field cron schedules — the format used by Linux crontab, GitHub Actions, Kubernetes CronJobs, Vercel Cron, and most job schedulers. Pick a preset, edit the five fields visually, or paste an existing expression to get a plain-English translation and the next five run times in your own timezone. It is for anyone who has ever stared at 0 9 * * 1-5 and had to count fields on their fingers to be sure it means 9am on weekdays, and for anyone about to deploy a schedule they cannot afford to get wrong — a backup that runs every minute instead of every day, or a report that fires on Sunday instead of Monday.",
      "A cron expression is five fields in a fixed order: minute (0–59), hour (0–23), day of month (1–31), month (1–12), and day of week (0–7, where both 0 and 7 mean Sunday). Each field accepts an asterisk for every value, a single number, a comma list like 1,15, a range like 9-17, and a step like */15 for every fifteen minutes. Month and day fields also accept three-letter names — JAN through DEC and SUN through SAT — so 0 9 * * MON-FRI and 0 9 * * 1-5 are the same schedule. The generator validates every field as you type and explains exactly which field is wrong and why, instead of leaving you to decode a scheduler error log after deployment. The common aliases @hourly, @daily, @weekly, @monthly, and @yearly are understood too.",
      "One rule catches almost everyone: when both day of month and day of week are restricted, cron runs the job when either field matches, not when both do. The expression 0 0 13 * 5 does not mean Friday the 13th — it means midnight on the 13th of every month and midnight every Friday. This tool follows that standard rule in both its explanation and its next-run calculation, and calls it out in the translation so the behavior is never a surprise. The next five run times are computed from the current moment in your browser's timezone, which makes month boundaries, leap days, and weekday skips easy to verify at a glance: a February 29 schedule correctly jumps to the next leap year, and an impossible date like April 31 is reported as never running rather than silently rolling into May.",
      "Schedules are usually written in server time, and that is where the second classic mistake happens: a job set for 0 9 * * * on a UTC server fires at 2pm in Karachi and 4am in New York. Checking the next run times here, in your timezone, before pasting the expression into a crontab or CI workflow catches that offset while it is still free to fix. Note the limits of the format itself: standard cron has no seconds field and no year field, so if your scheduler uses six fields — Quartz, Spring, and some cloud schedulers put seconds first — remove the leading field to check the rest of the schedule here. Everything runs locally in your browser; expressions you paste are never sent anywhere.",
    ],
    example: {
      intro: "Six schedules developers reach for constantly, translated. Paste any of them into the tool to see the next five run times from now.",
      inputLabel: "Expressions",
      input: "*/15 * * * *\n0 * * * *\n0 0 * * *\n0 9 * * 1-5\n0 0 1 * *\n30 2 * * 0",
      outputLabel: "Meaning",
      output: "Every 15 minutes\nAt minute 0 past every hour\nAt 00:00 (daily at midnight)\nAt 09:00, Monday through Friday\nAt 00:00, on day-of-month 1 (monthly)\nAt 02:30, Sunday (weekly)",
      note: "The pattern to remember: minute first, then hour. 30 2 is 02:30, not 30 past the second hour of anything — and the weekday field counts Sunday as 0.",
    },
    faqs: [
      {
        question: "What do the five fields in a cron expression mean?",
        answer: "In order: minute (0–59), hour (0–23), day of month (1–31), month (1–12), and day of week (0–7, with 0 and 7 both meaning Sunday). An asterisk means every value, so 0 9 * * * is 9:00am every day — minute 0, hour 9, and every day, month, and weekday. Month and weekday fields also accept names like JAN and MON.",
      },
      {
        question: "How do I run a job every 5 minutes, or every 15 minutes?",
        answer: "Use a step in the minute field: */5 * * * * runs every five minutes and */15 * * * * every fifteen. Steps work in any field — 0 */6 * * * runs at minute 0 every six hours, and 0 9-17/2 * * * runs every two hours across the working day. The step always starts counting from the beginning of the field's range.",
      },
      {
        question: "Why does 0 0 13 * 5 not mean Friday the 13th?",
        answer: "Because of cron's oldest rule: when both day of month and day of week are restricted, the job runs when either one matches. That expression fires at midnight on the 13th of every month and at midnight every Friday. To get a true Friday-the-13th job you need a wrapper check inside the script itself — plain cron cannot express it.",
      },
      {
        question: "Which timezone do cron schedules use?",
        answer: "The timezone of the machine or service running the scheduler — often UTC on cloud servers and in GitHub Actions, whatever you set in Kubernetes, and the system timezone for a local crontab. This tool shows next run times in your browser's timezone, so compare carefully: if your server is on UTC and you are in Karachi (UTC+5), a 9am job there is 0 4 * * * in the expression.",
      },
      {
        question: "What is the difference between 5-field and 6-field cron?",
        answer: "Standard Unix cron has five fields and minute precision. Some schedulers — Quartz, Spring, AWS EventBridge in its own way, and several JavaScript libraries — add a sixth field, usually seconds at the front, so 0 0 9 * * * means 9:00:00am. If you paste a six-field expression here, the tool flags it; dropping the first field gives you the equivalent five-field schedule to verify.",
      },
    ],
  },
  "unix-timestamp-converter": {
    details: [
      "The Unix Timestamp Converter turns the bare numbers that fill logs, databases, and API responses into dates a human can read — and turns a date you pick back into the number your code expects. A Unix timestamp (also called epoch time or POSIX time) is simply a count of seconds since midnight UTC on 1 January 1970, ignoring leap seconds. That single definition is why the format is everywhere: it is one integer, it sorts chronologically, it has no timezone or daylight-saving ambiguity, and every language can produce it. The current time is ticking at the top of the tool in both seconds and milliseconds, ready to pause and copy when you need an exact value for a test fixture, a cache key, or an expiry claim.",
      "The catch is units. JavaScript's Date.now(), Java's System.currentTimeMillis(), and most browser and mobile APIs count milliseconds, so a current value has 13 digits. Unix tools, JWT iat and exp claims, and most databases count seconds — 10 digits today. Go's UnixNano(), Rust's duration_since(UNIX_EPOCH), and high-resolution timers go further to microseconds (16 digits) or nanoseconds (19 digits). Paste any of them and this converter detects the unit from the size of the number, then shows the instant in your local timezone, in UTC, as an ISO 8601 string, and as relative time such as \"3 days ago\". If a value is genuinely ambiguous — a millisecond timestamp from early 1973 is the same size as a seconds timestamp from the year 5138 — the unit buttons force the interpretation you mean. Thousands separators (1,700,000,000), fractional seconds (1700000000.5), surrounding whitespace, and a leading plus sign are all accepted; anything that is not a number gets a plain explanation instead of a wrong date.",
      "Two boundaries are worth knowing. Negative timestamps are perfectly valid and mean moments before 1970: -1 is 31 December 1969 at 23:59:59 UTC, and historical dates convert the same way, so a birth date in 1960 or an event in 1900 is just a larger negative number. At the other end, 2147483647 — 19 January 2038 at 03:14:07 UTC — is the largest value a signed 32-bit integer can hold, the famous Year 2038 problem for old systems that stored time in 32 bits. This converter uses 64-bit arithmetic throughout, so 2147483648 and far-future dates like the year 2100 (4102444800) convert without drama, as do leap days: 29 February 2024 exists, 29 February 2023 does not, and the date picker tells you rather than silently rolling into March.",
      "Converting in the other direction, pick a date and time and choose whether you are entering it in your local timezone or in UTC; the tool returns seconds and milliseconds plus the same instant rendered both ways, so the offset is never a guess. This is the step that catches the classic bug: a timestamp itself has no timezone — 1700000000 is the same instant in Karachi, London, and New York — but the wall-clock reading of it differs by hours, and entering \"9am\" while thinking UTC on a machine set to local time shifts a scheduled job, a token expiry, or a report window by exactly your offset. Checking both renderings here, before the value goes into code or a database, makes that shift visible while it is still free to fix. Everything runs locally in your browser; timestamps you paste, including ones from private logs, are never sent anywhere.",
    ],
    example: {
      intro: "Five timestamps worth recognising on sight, shown in UTC. Paste any of them into the tool to see the same instant in your timezone.",
      inputLabel: "Timestamps (seconds)",
      input: "0\n-1\n1000000000\n1700000000\n2147483647",
      outputLabel: "UTC date",
      output: "Thu, 1 Jan 1970, 00:00:00 — the epoch\nWed, 31 Dec 1969, 23:59:59 — one second before it\nSun, 9 Sep 2001, 01:46:40 — the billion-second mark\nTue, 14 Nov 2023, 22:13:20\nTue, 19 Jan 2038, 03:14:07 — the 32-bit limit",
      note: "Add three zeros to any of these and you have the millisecond form JavaScript uses: 1700000000000 is the same instant as 1700000000, and the converter tells them apart by size.",
    },
    faqs: [
      {
        question: "How do I tell if a timestamp is in seconds or milliseconds?",
        answer: "Count the digits. A current timestamp in seconds has 10 digits (1700000000), in milliseconds 13 (1700000000000), in microseconds 16, and in nanoseconds 19. Each extra group of three digits is a factor of a thousand. This converter detects the unit from the size automatically and tells you which one it chose; if you know better — for example a 13-digit value that really is seconds in a far-future schedule — the unit buttons override the guess.",
      },
      {
        question: "What timezone is a Unix timestamp in?",
        answer: "None — and that is the point. A timestamp counts seconds since 1 January 1970 at midnight UTC, so it names one instant worldwide. Timezones only enter when that instant is displayed: 1700000000 reads as 22:13 in London, 03:13 the next morning in Karachi, and 17:13 in New York, all the same moment. Bugs happen when a local wall-clock time is converted as if it were UTC or the reverse, which is why this tool always shows both renderings side by side.",
      },
      {
        question: "What is the Year 2038 problem?",
        answer: "Systems that stored Unix time in a signed 32-bit integer run out of room at 2147483647, which is 19 January 2038 at 03:14:07 UTC; the next second wraps around to a date in 1901. It is the same class of bug as Y2K, and the fix — 64-bit timestamps, which reach hundreds of billions of years — is already standard in modern languages, databases, and filesystems. Try the 2038 limit preset above, then add one second: this converter handles it, and so does any current platform.",
      },
      {
        question: "Can a timestamp be negative, or before 1970?",
        answer: "Yes. Negative values count backwards from the epoch, so -1 is the last second of 1969 and -2208988800 is 1 January 1900. Dates before 1970 — birth dates, historical records, expiry dates set in the past — are ordinary negative timestamps. The only limit is the range of representable dates, roughly 271821 BCE to 275760 CE, which no real log file is going to exceed.",
      },
      {
        question: "Why does JavaScript give a longer timestamp than Python or my database?",
        answer: "They count different units. JavaScript's Date.now() and Java's System.currentTimeMillis() return milliseconds, so their values are a thousand times larger than the seconds returned by Python's time.time(), PHP's time(), SQL epoch extraction, and JWT iat/exp claims. Dividing a millisecond value by 1000 (or using Math.floor(Date.now() / 1000)) gives the seconds form. Mixing the two up is a classic bug: a token expiry written in milliseconds and read as seconds lands in the year 55,000, and this converter's auto-detection is built to spot exactly that.",
      },
    ],
  },
  "curl-converter": {
    details: [
      "Every API workflow eventually produces a curl command — copied from a browser's Network tab, lifted from documentation, or shared by a teammate — and then someone has to rewrite it by hand in real code. This converter does that translation into five targets: JavaScript fetch, JavaScript axios, Python requests, Go, and PHP. Paste the command, pick the target, and the URL, method, headers, body, and authentication arrive in idiomatic form for that language. It is meant for developers integrating an API they have only seen demonstrated in curl, and for anyone debugging why a request behaves differently in code than in the terminal.",
      "The converter tokenises the command the way a shell would, honouring quotes, backslash line continuations, and combined short flags such as -sSL or -XPOST. It recognises -X/--request for the method, -H/--header (split on the first colon), the -d family — --data, --data-raw, --data-binary, --data-ascii, and --json, which also sets the JSON content-type header — plus -u/--user for basic auth and -A/--user-agent. A body with no explicit method implies POST, matching curl's own behaviour. Display-only flags like -s and -v are ignored, and anything the parser does not understand stops the conversion with the offending flag named, rather than producing code that silently omits part of your request. Basic auth is rendered natively per target: a btoa call in fetch, a Buffer encoding in axios, and the auth tuple in Python.",
      "The classic scenario is the Network tab: reproduce a failing request, copy it as curl, and convert it to the Python script or fetch call you need to ship. Documentation that only shows curl examples becomes usable in a Go or PHP codebase without manual transcription errors. Support teams use it in reverse as a diagnostic — if the converted code and the original command disagree, the transcription was the bug.",
      "What you get is a faithful translation, not a finished client: timeouts, retries, and error handling are yours to add, and stateful features such as cookie jars and multipart form uploads are outside the supported flag set, so commands using them are flagged rather than converted. Because curl commands routinely carry live Authorization headers and API tokens, the locality matters here more than most tools — parsing and code generation run entirely in the page, and the pasted command is never sent to a server.",
    ],
    example: {
      intro: "A JSON POST with an authorization header, converted to Python requests:",
      inputLabel: "cURL command",
      input: "curl -X POST https://api.example.com/v1/users -H \"Content-Type: application/json\" -H \"Authorization: Bearer abc123\" --data '{\"name\": \"Ada\", \"role\": \"admin\"}'",
      outputLabel: "Python requests",
      output: "import requests\n\nresponse = requests.post(\"https://api.example.com/v1/users\", headers={\n    \"Content-Type\": \"application/json\",\n    \"Authorization\": \"Bearer abc123\",\n}, data=\"{\\\"name\\\": \\\"Ada\\\", \\\"role\\\": \\\"admin\\\"}\")\nprint(response.text)",
      note: "The example shows headers becoming a Python dict and the JSON body carried over as an escaped string, exactly as sent.",
    },
    faqs: [
      {
        question: "Which curl flags are supported?",
        answer: "The URL, -X/--request, -H/--header, -d/--data and its variants (--data-raw, --data-binary, --data-ascii, --json), -u/--user, -A/--user-agent, --compressed, and -L/--location. Purely cosmetic flags such as -s, -S, -i, and -v are ignored because they change terminal output, not the request.",
      },
      {
        question: "Why did my conversion fail?",
        answer: "Almost always an unsupported flag, and the error message names it. Remove that flag — or replace it with an explicit equivalent, such as turning a custom auth option into a plain -H \"Authorization: …\" header — and convert again; the tool stops rather than guessing because a silently incomplete request is worse than no output.",
      },
      {
        question: "What method is used if I don't pass -X?",
        answer: "The converter follows curl's own rule: a command carrying a body with -d is a POST, and a command without one is a GET. If your API expects something else, such as PUT or PATCH, add -X with the method to the original command.",
      },
      {
        question: "How is basic auth (-u) handled in the output?",
        answer: "Each target gets its idiomatic form: Python receives auth=(\"user\", \"password\"), fetch builds an Authorization header with btoa, axios uses Buffer, and Go and PHP set the credentials in their standard request setup. The password appears in the generated code, so treat the output as a secret.",
      },
      {
        question: "Is the generated code production-ready?",
        answer: "It is a correct and complete translation of the request — method, URL, headers, and body all carried over — but production code needs more: timeouts, error handling, and usually environment variables in place of the pasted credentials. Review the output before committing it, especially anywhere a token is embedded.",
      },
    ],
  },
  "exif-remover": {
    details: [
      "The EXIF Remover produces a clean copy of a photo with its embedded metadata stripped out, ready to share. Phone and camera photos quietly carry a block of data alongside the picture — where it was taken, when, and on what device — and that block follows the file wherever it is posted. You choose JPEG or PNG output, and the tool returns the same image with the metadata gone. It is aimed at anyone who publishes or sends photos: sellers, forum posters, journalists, and people who simply do not want their location history attached to a picture.",
      "EXIF is a standard for storing shooting information inside the image file itself, in segments separate from the compressed pixels. A typical phone photo records GPS coordinates precise to a few metres, the date and time, the phone or camera model, lens and exposure settings such as aperture, shutter speed, and ISO, and sometimes a small thumbnail of the image. This tool removes it by re-encoding: the photo is decoded to pixels, drawn onto a canvas, and written out fresh through the Canvas API. Since the new file is built from pixels alone, no EXIF, XMP, or location segment is carried across.",
      "The usual reason is location. A photo of an item for sale, taken at home, can tell a stranger exactly where you live; pictures posted from a trip announce that the house is empty, and images shared in support forums or group chats routinely expose more than the sender realizes. Stripping is also routine before submitting photos with job applications, insurance claims, or marketplace listings, where the picture is needed but its history is not.",
      "Be clear about what re-encoding means: the output is a newly compressed file at high quality, so a JPEG result is recompressed once — visually indistinguishable, but not bit-for-bit the original — and a PNG result may be considerably larger. Metadata removal also only hides what is in the data; landmarks, street signs, and reflections in the picture itself remain. Orientation is preserved because the decoded pixels already include it. The whole process runs in your browser and the photo is never uploaded, which for a privacy tool is not a bonus but the basic requirement.",
    ],
    example: {
      intro: "Before listing a bike for sale, its owner strips the location data from a photo taken at home.",
      inputLabel: "Input",
      input: "IMG_5520.jpg — 4032 × 3024, 3.1 MB\nMetadata in the original: GPS 33.7294° N, 73.0931° E; iPhone 15; taken 2026-11-12 14:03",
      outputLabel: "Output",
      output: "IMG_5520-clean.jpg — 4032 × 3024, 2.9 MB, no EXIF segment",
      note: "Same pixels and dimensions — the location, device, and timestamp are gone because the file was rewritten from pixel data alone.",
    },
    faqs: [
      {
        question: "What is EXIF data?",
        answer: "It is the metadata your camera or phone writes into every photo file: GPS coordinates of where it was taken, the date and time, the device model, and exposure settings like aperture, shutter speed, and ISO. It is invisible when you view the picture, but anyone with the file can read it in seconds with a metadata viewer or an operating system's properties panel.",
      },
      {
        question: "Does removing EXIF change the picture itself?",
        answer: "The image content is preserved at the same dimensions, but the output is a fresh encode from the decoded pixels at high quality rather than the original byte stream. For JPEG output that means one extra, visually negligible compression pass; the metadata segments are simply never written into the new file.",
      },
      {
        question: "Which metadata is removed — and what is not?",
        answer: "Everything stored in the file's metadata segments goes: EXIF, GPS, XMP, camera settings, timestamps, and embedded thumbnails. What cannot be removed is information inside the picture itself — a visible house number, a landmark, or a reflection still says what it says.",
      },
      {
        question: "Why is the clean file a different size from the original?",
        answer: "Two reasons. The metadata block itself takes space, and the image has been re-encoded at a fixed high-quality setting that will not match your camera's own compression choices exactly. A somewhat smaller or larger file is normal; choosing PNG output removes the quality question but usually produces a much larger file.",
      },
      {
        question: "Are my photos uploaded anywhere?",
        answer: "No — stripping happens entirely in your browser, and the download is generated on your device. Uploading photos to a server in order to protect their privacy would defeat the purpose of the tool, so the file never leaves your machine.",
      },
    ],
  },
  "favicon-generator": {
    details: [
      "Drop in one image and this generator produces the classic favicon set: PNG icons at 16, 32, and 48 pixels, plus a single favicon.ico that bundles all three, with a live preview of each size before you download. It exists for the final hour of a site launch, when the product works, the domain resolves, and the browser tab is still showing the framework's default icon. Site owners, indie developers, and anyone configuring an internal tool are the typical users, usually exactly once per project and glad of it.",
      "Under the hood, your image is drawn onto a canvas at each target size, letting the browser's image scaling do the downsampling, and each rendering is exported as a PNG. The ICO file is then assembled directly in the binary format browsers expect: a six-byte header announcing an icon with three entries, a sixteen-byte directory record per size pointing at its image data, and the PNG files themselves stored end to end — PNG-compressed entries being the form every browser since the Windows Vista era accepts. Three sizes are included because the browser chooses per context: 16 pixels for the tab, 32 for high-density displays and the taskbar, 48 for desktop shortcuts. A square, high-resolution source, ideally 512 pixels or larger, gives the downscaler the most to work with.",
      "The previews earn their place in the workflow. Most logos are designed at sizes where detail reads clearly, and most favicons are judged at 16 pixels, where that same detail turns to mush; seeing the actual-size rendering before downloading tells you whether to simplify the mark, thicken a stroke, or drop a wordmark for a monogram. Beyond launches, it covers rebrands, staging environments that need a distinct icon so tabs stop impersonating production, and internal dashboards.",
      "The set produced here is the classic core, not the entire modern checklist. A complete setup today often adds a 180×180 apple-touch-icon for iOS home screens and 192 and 512 pixel PNGs referenced by a web app manifest, which you would prepare separately. No generator can rescue detail that does not survive downscaling, so if the 16-pixel preview is unrecognizable, the fix is simpler artwork rather than a different tool. Your image is processed locally on a canvas and never uploaded, so unreleased branding stays on your machine.",
    ],
    example: {
      intro: "One upload of a square source logo produces the full classic set. The downloads are named by size so they can be dropped straight into a project.",
      inputLabel: "Source image",
      input: "logo.png — 512×512 PNG, blue letter B on a transparent background",
      outputLabel: "Downloads",
      output: "favicon.ico (bundles 16×16, 32×32, 48×48)\nfavicon-16x16.png\nfavicon-32x32.png\nfavicon-48x48.png",
      note: "Check the 16×16 preview before anything ships — that is the size nearly every visitor will actually judge your icon at.",
    },
    faqs: [
      {
        question: "Which favicon files do I actually need?",
        answer: "The favicon.ico generated here, containing 16, 32, and 48 pixel versions, covers tabs, bookmarks, history, and shortcuts in every mainstream browser, and the matching standalone PNGs are handy for <link> tags. For a fully modern setup, add a 180×180 apple-touch-icon and 192 and 512 pixel PNGs for the web app manifest on top of this set.",
      },
      {
        question: "Why does my favicon not show up after uploading?",
        answer: "Almost always caching: browsers hold onto favicons more stubbornly than any other asset. Hard-refresh with Ctrl+Shift+R, open the icon's URL directly to confirm the new file is served, or append a version query such as favicon.ico?v=2 and update your link tag to match. Also confirm the file sits at the path your markup references — the site root is the default location browsers check.",
      },
      {
        question: "What makes a good favicon design?",
        answer: "One bold shape, high contrast, and nothing that depends on fine detail. Text below a few characters rarely survives 16 pixels, thin strokes vanish, and subtle gradients flatten. Design for the tab, not the brand board: if the mark is not recognizable at the smallest preview here, simplify it until it is.",
      },
      {
        question: "What image should I upload?",
        answer: "A square PNG at the largest resolution you have — 512×512 is ideal, and anything under 48×48 will upscale poorly into the larger sizes. Logos with transparent backgrounds work well, as do solid-color tiles. Avoid photographs and detailed illustrations; they downscale into indistinguishable smudges at tab size.",
      },
      {
        question: "Where do I put favicon.ico once I have it?",
        answer: "In your site's root directory, where browsers request it automatically even without any markup. Adding an explicit <link rel=\"icon\"> tag in your page head is still worthwhile, since it lets you point at the PNG versions and control exactly which file each browser picks. Redeploy, hard-refresh, and the new icon should appear.",
      },
    ],
  },
  "git-command-builder": {
    details: [
      "Most Git anxiety comes from knowing what you want — take back that commit, set this work aside, move that one fix to another branch — without knowing the incantation or its blast radius. This builder covers ten such scenarios: undoing a commit with or without keeping the changes, interactive rebasing, stashing and restoring work, cherry-picking, amending, discarding one file's changes, and recovering a deleted branch. You pick the scenario, fill in the few details it needs, and receive the exact command with a plain-English explanation. Scenarios that destroy work carry an explicit warning before you copy anything.",
      "Undoing while keeping changes is git reset --soft HEAD~1: the branch pointer steps back, but your index and working tree are untouched, so the commit's changes sit staged, ready to recommit. The discard variant swaps --soft for --hard, which also resets the working tree and throws the changes away. HEAD~n means n commits back from the current one; the same notation drives the interactive rebase, git rebase -i HEAD~3, which opens your editor with the last three commits listed for squashing or reordering. Stash scenarios distinguish apply, which restores changes and keeps the stash, from pop, which restores and deletes it; recovering a deleted branch runs through git reflog to find the lost commit, then git branch to point a new branch at it.",
      "In practice it answers the questions developers type into search engines mid-incident: I committed to the wrong branch, I need to switch tasks with a half-finished change in the tree, the release branch needs one fix from main, I deleted the branch I still needed. It is also useful before the fact: reading how amend rewrites the last commit helps you decide whether a typo fix deserves an amend or a fresh commit.",
      "The boundary is the scenario list: if your situation is not one of the ten, the builder has nothing honest to offer you, and it does not improvise commands. It also cannot see your repository — it does not know whether the commit you are about to reset has been pushed, which is exactly what makes reset and rebase safe or dangerous, so the warnings deserve reading rather than skimming. Nothing is executed or transmitted: hashes and file paths stay in the page, and the command runs only when you paste it into your own terminal.",
    ],
    example: {
      intro: "The most requested scenario — taking back the last commit without losing its work:",
      inputLabel: "Scenario",
      input: "Undo last commit, keep changes\nCommits back: 1",
      outputLabel: "Command",
      output: "git reset --soft HEAD~1",
      note: "The example shows the branch pointer moving back one commit while the undone commit's changes remain staged for a fresh commit.",
    },
    faqs: [
      {
        question: "What's the difference between reset --soft and --hard?",
        answer: "--soft moves the branch pointer back and leaves both your working tree and your staging area alone, so the undone commits' changes reappear as staged work. --hard moves the pointer and resets the working tree to match, discarding those changes along with any uncommitted edits. The builder marks the --hard scenario as destructive for exactly this reason.",
      },
      {
        question: "Can I recover a commit I undid with --hard?",
        answer: "Usually, yes. Git's reflog records every position HEAD has occupied, so run git reflog, find the hash of the commit you discarded, and create a branch or reset back to it. The window is not permanent — reflog entries expire and garbage collection eventually removes unreferenced commits — so recover promptly rather than next week.",
      },
      {
        question: "What's the difference between stash apply and stash pop?",
        answer: "Both restore the most recent stash onto your working tree. Pop then deletes that stash from the list, while apply keeps it, which is what you want if the same changes need to go onto two branches. If pop hits a conflict, Git keeps the stash anyway so you can resolve and retry.",
      },
      {
        question: "What does HEAD~3 mean?",
        answer: "It means the commit three steps behind the current one, following first parents. HEAD~1 is your last commit's parent, so commands like git rebase -i HEAD~3 operate on the three most recent commits, and git reset --soft HEAD~1 undoes exactly one.",
      },
      {
        question: "Can I cherry-pick several commits at once?",
        answer: "The builder generates one git cherry-pick per hash, so run the command once for each commit, oldest first, to keep the order clean. Git itself also accepts a range such as git cherry-pick A..B, but resolving conflicts across a range is easier to manage one commit at a time.",
      },
    ],
  },
  "glassmorphism-generator": {
    details: [
      "This generator builds the frosted-glass effect used on sticky headers, pricing cards, and media overlays: a translucent panel that blurs whatever sits behind it. Two sliders and a tint picker drive it — blur radius, alpha opacity, and the surface tint color — while a live preview renders your settings over a gradient surface so you can judge the result before copying. It is aimed at developers who know the look they want but not the values that produce it, and at designers who need code, not a screenshot. Every slider movement rewrites the ruleset immediately, ready to paste into a stylesheet.",
      "The effect rests on backdrop-filter: blur(), which samples and blurs the content painted behind the element rather than the element's own contents — so a glass panel needs something varied behind it to read as glass at all. The background is a semi-transparent white, rgba(255, 255, 255, 0.2) at the default setting, and the opacity slider rewrites that alpha channel between 0 and 1. A 1px solid border at rgba(255, 255, 255, 0.12) gives the panel a defined edge where blur alone would bleed into the backdrop. The generated CSS emits backdrop-filter twice, once in standard form and once with the -webkit- prefix Safari expects; the blur slider runs from 0 to 64px.",
      "Common jobs include a navigation bar that stays legible over scrolling content, cards layered over a product screenshot, cookie notices and modal sheets that should feel light, and dashboard widgets floating above a photograph or map. The opacity slider earns its keep here: text on glass over a busy photo needs the alpha raised toward 0.35 or 0.45 before contrast is comfortable, while a quiet gradient behind the panel tolerates a lower value. Because the preview surface here is dark, also test the copied CSS against your lightest real background — glass tuned on dark artwork often washes out on pale pages.",
      "The recipe is narrow: a single tint color, a fixed border alpha, and no saturation boost or corner-radius control, so treat the output as a starting point and hand-tune from there. backdrop-filter also costs GPU time over large areas, and browsers without support show the flat translucent background — still legible, just not frosted. Nothing you do here leaves the tab: the page computes the preview and CSS itself, with no account, saved history, or upload, so closing the tab discards your settings.",
    ],
    example: {
      intro: "The tool's starting settings — a moderate blur with a light tint — produce this ruleset:",
      inputLabel: "Settings",
      input: "Blur radius: 16px\nAlpha opacity: 0.2",
      outputLabel: "Generated CSS",
      output: "/* Frosted Glass Refraction */\nbackground: rgba(255, 255, 255, 0.2);\nbackdrop-filter: blur(16px);\n-webkit-backdrop-filter: blur(16px);\nborder: 1px solid rgba(255, 255, 255, 0.12);",
      note: "The example shows how the two sliders map directly onto the blur value and the background's alpha channel.",
    },
    faqs: [
      {
        question: "Does backdrop-filter work in all browsers?",
        answer: "It works in all current browsers, including Chrome, Edge, Firefox, and Safari. Safari has historically required the -webkit-backdrop-filter prefix, so the generated CSS includes both declarations; the prefixed line is harmless in browsers that do not need it.",
      },
      {
        question: "Why does my glass card look wrong on some backgrounds?",
        answer: "Backdrop blur needs something behind the element to blur. Over a flat, solid color there is no variation to sample, so the panel reads as a plain translucent rectangle; place it over a gradient, image, or patterned section and the frosted effect appears.",
      },
      {
        question: "What blur radius should I start with?",
        answer: "Somewhere between 12px and 20px suits most cards and headers. Busy photographs behind the panel call for the higher end so details stop competing with your text, while subtle gradients look better with less, since heavy blur over a smooth backdrop just flattens it.",
      },
      {
        question: "Can I make dark or colored glass instead of white?",
        answer: "Yes — after pasting the CSS, change the background's RGB triplet, for example rgba(15, 23, 42, 0.45) for a dark slate panel, and lighten the border to match. Keep the alpha moderate and check text contrast again, because dark glass over a dark page can swallow the panel's edge entirely.",
      },
      {
        question: "How do I keep text readable on a glass panel?",
        answer: "Raise the alpha opacity until the background behind the text is muted enough, and prefer bold or larger text for anything important. If contrast still fails over photographs, add a faint solid overlay behind the text or move the panel over a calmer part of the image.",
      },
    ],
  },
  "gradient-generator": {
    details: [
      "This generator assembles CSS gradients from color stops you control directly: add stops, set each one's color and position as a percentage, then choose how the blend is drawn — along a line at an angle you set, outward from a point, or as a layered mesh-style backdrop. A live preview updates as you work, and the finished background declaration is ready to copy. It is built for developers and designers who find gradient syntax easy to mistype and tedious to tune by trial and error in a stylesheet.",
      "In linear mode the output is a linear-gradient() whose first argument is your angle in degrees — 0deg points upward, 90deg runs left to right, and the default 135deg falls diagonally toward the bottom-right — followed by each stop as a color and position pair. Radial mode emits radial-gradient(circle at …) with the origin chosen from position presets such as center or top left. The browser interpolates smoothly between adjacent stops, and stops are sorted by position before the CSS is written, so the declaration stays valid even if you built the list out of order. Mesh mode works differently: it writes one radial-gradient per stop, each anchored at a preset point and fading to transparent at 70%, stacked as comma-separated background layers over a dark base.",
      "The everyday uses are hero-section backgrounds, button and card fills that need more life than a flat color, overlay tints that darken a photograph toward one edge so headline text stays readable, and full-page mesh backdrops behind landing-page copy. Working visually helps most with the middle stops: a three-stop gradient where the center color sits at 50% behaves very differently from one where it is pulled to 30%, and that difference is obvious in the preview but hard to judge from numbers alone.",
      "Two limits are worth knowing. The mesh mode is an approximation built from radial gradients — genuine mesh gradients, where color flows between free-floating points, are not expressible in CSS, and design tools that offer them export images instead. And while any number of stops is allowed, a declaration with a dozen stops usually signals that an image or SVG would serve the design better. The tool asks nothing of you: colors and positions are held in the page, the CSS is generated locally, and no history of your palettes is kept.",
    ],
    example: {
      intro: "The default three-stop palette in linear mode, angled diagonally, generates this declaration:",
      inputLabel: "Settings",
      input: "Mode: Linear\nAngle: 135°\nStops: #2563eb at 0%, #7c3aed at 50%, #db2777 at 100%",
      outputLabel: "Generated CSS",
      output: "background: linear-gradient(135deg, #2563eb 0%, #7c3aed 50%, #db2777 100%);",
      note: "The example shows how the angle and the sorted stop list become a single background declaration.",
    },
    faqs: [
      {
        question: "What's the difference between linear and radial gradients?",
        answer: "A linear gradient blends colors along a straight axis whose direction you set with the angle, which suits backgrounds, banners, and dividers. A radial gradient blends outward from an origin point, which suits glows, spotlights, and vignettes. The same stop list produces a completely different mood in each mode, so it is worth flipping between them before settling.",
      },
      {
        question: "Are mesh gradients real CSS?",
        answer: "Not in the design-tool sense — CSS has no mesh primitive. This mode approximates the look by layering one soft radial gradient per stop over a dark base, each fading to transparent, which reads as a mesh backdrop in practice and works in every modern browser.",
      },
      {
        question: "What does the angle actually control?",
        answer: "It sets the direction the gradient travels: 0deg blends bottom to top, 90deg left to right, 180deg top to bottom, and values in between run diagonally. The colors start at the opposite side from where the angle points and finish at the side it points to.",
      },
      {
        question: "How do I get a hard edge instead of a smooth blend?",
        answer: "Give two adjacent stops the same position — for example, red at 50% followed by blue at 50%. With no distance between them, the browser has no room to interpolate and draws a crisp split, which is the standard trick behind striped and two-tone backgrounds.",
      },
      {
        question: "Why does my gradient look banded on screen?",
        answer: "Banding appears when a slow blend crosses a wide area and the display runs out of intermediate shades, showing visible steps. Shortening the distance between stops, adding an intermediate stop, or choosing slightly closer colors reduces it; gradients exported as images suffer the same issue, so CSS is no worse here.",
      },
    ],
  },
  "hash-generator": {
    details: [
      "Type or paste text and this tool computes its SHA-256, SHA-512, and MD5 digests side by side, in either hexadecimal or base64. Switch to HMAC mode and add a secret key, and it produces HMAC-SHA-256 and HMAC-SHA-512 instead. It serves developers verifying downloads against published checksums, debugging webhook signatures that will not validate, or checking whether two pieces of text that look identical actually are. Because hashing is deterministic, it doubles as a precise difference detector: if the digests differ, the inputs differ.",
      "SHA-256 and SHA-512 run on the WebCrypto API, the browser's built-in cryptographic library, which computes the FIPS 180-4 algorithms directly. MD5 is the exception: WebCrypto omits it by design, because its collision resistance has been broken for years, so a small pure-JavaScript implementation computes it here for legacy cases. HMAC follows the standard construction — the key is normalized to the hash function's block size and combined with two padding constants, inner and outer, around the message — and runs through WebCrypto's key import and signing operations. Every digest shows the avalanche effect: flip one input character and roughly half the output bits change, which is why a trailing newline produces a completely unrelated hash.",
      "The recurring jobs are unglamorous and essential. You compare a downloaded release archive's SHA-256 against the value on the project site before trusting it. A payment or code-hosting webhook starts failing signature checks after a refactor, and you reproduce the expected HMAC locally with a test secret to find whether the body, key, or encoding changed. A build system needs a content fingerprint to name a cache-busting file. A bug report claims two configuration strings are identical, and hashing both settles the argument in seconds.",
      "Know what a hash is not. It is not encryption — there is no key and no way back — and a fast hash like SHA-256 is not password storage, because its speed lets attackers test billions of guesses per second; use the bcrypt tester on this site for that job. MD5 in particular should be confined to checksums and legacy compatibility, never to anything an attacker might profitably forge. HMAC's security rests entirely on the key, so while this page computes locally and sends nothing anywhere, test with dummy secrets rather than pasting live production keys into any web page.",
    ],
    example: {
      intro: "Hashing the word \"hello\" produces the digests below. They are worth recognizing: because hashing is deterministic, every correct implementation in the world returns these same values for this input.",
      inputLabel: "Input",
      input: "hello",
      outputLabel: "Output (hex)",
      output: "MD5: 5d41402abc4b2a76b9719d911017c592\nSHA-256: 2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824",
      note: "Add a single trailing space to the input and both digests change completely — the most common cause of a checksum that refuses to match.",
    },
    faqs: [
      {
        question: "Why is there no MD5 in WebCrypto?",
        answer: "The WebCrypto standard only includes algorithms considered safe to expose, and MD5 failed that bar long ago: researchers can construct two different inputs with the same MD5 digest, so it cannot be trusted where forgery matters. This tool ships a small local MD5 implementation anyway, because MD5 remains common in legacy checksums and older systems you may need to interoperate with.",
      },
      {
        question: "When should I use HMAC instead of a plain hash?",
        answer: "Use a plain hash to verify integrity — that data arrived unchanged. Use HMAC when you also need authenticity: proof that whoever produced the digest knew a shared secret. That is why webhook providers and API gateways sign payloads with HMAC; anyone can recompute a plain hash, but only a key holder can reproduce the keyed one.",
      },
      {
        question: "Can I decrypt a hash back to the original text?",
        answer: "No. A hash function is one-way by construction, and there is no reversal operation. What attackers do instead is guess: hash candidate inputs and compare. That works quickly against short or common inputs — a hash of a single word is effectively a lookup — which is exactly why passwords need salted, deliberately slow hashing instead.",
      },
      {
        question: "Hex or base64 — which output should I use?",
        answer: "They encode the same bytes; only the representation differs. Hex uses two characters per byte and is what most checksum files and documentation publish. Base64 is roughly a third shorter and is common inside JSON payloads and signatures. Match whatever the system you are comparing against uses, since the comparison will fail on format alone otherwise.",
      },
      {
        question: "Why does my hash not match the expected checksum?",
        answer: "Work through the usual suspects in order: a trailing newline or space added by your editor, the wrong algorithm, text encoding differences, or the file having been read as text rather than bytes somewhere along the way. Hash the exact bytes the other side hashed. If a one-character input like the example above matches, your method is right and the difference is in the input.",
      },
    ],
  },
  "heic-converter": {
    details: [
      "The HEIC Converter turns HEIC and HEIF photos — the format iPhones and iPads save by default — into JPEG, PNG, or WebP files that open anywhere. It exists for the familiar moment when a photo will not attach, upload, or open: a web form rejects the .heic extension, a Windows app shows a blank thumbnail, or a colleague cannot view what you sent. Resolution is preserved, and you pick the target format and quality.",
      "Most browsers cannot decode HEIC on their own, so the converter bundles a software decoder: the libheif library, compiled to WebAssembly, running through heic2any. HEIC stores image data compressed with the HEVC (H.265) codec inside a HEIF container, which is why iPhone photos take roughly half the space of equivalent JPEGs and can hold 10-bit color. The decoder reconstructs the pixels, after which the image is re-encoded through the Canvas API in your chosen format at the quality you set.",
      "People reach for it when sharing iPhone photos with Windows users, uploading identification or receipts to services that only accept JPEG and PNG, adding photos to documents and presentations, or sending pictures to print services. Photographers also convert a single frame to PNG when they need a lossless working copy for editing. Converting a set of shots to JPEG is likewise a common first step before importing them into older photo editors that never added HEIF support.",
      "A few trade-offs apply. Decoding HEVC in software is real work, so a 48-megapixel photo can take several seconds and a noticeable amount of memory; very large files may struggle on low-end phones. A HEIC file that contains several images, such as a burst or the still from a Live Photo, yields its primary image. Converting to JPEG adds one more lossy step, and PNG output from a phone photo is often several times larger than the original. Your photos are decoded entirely on your device — nothing is uploaded — which is the point when the files are personal pictures.",
    ],
    example: {
      intro: "An iPhone photo needs to go into a report being prepared on a Windows PC that cannot open HEIC files.",
      inputLabel: "Input",
      input: "IMG_2041.heic — 4032 × 3024, 2.8 MB, iPhone photo\nSettings: target format JPEG, quality 92%",
      outputLabel: "Output",
      output: "IMG_2041.jpg — 4032 × 3024, 3.4 MB",
      note: "The JPEG is slightly larger than the HEIC original — expected, since HEVC compresses more efficiently than JPEG — but it opens in every app.",
    },
    faqs: [
      {
        question: "What is HEIC and why can't I open it?",
        answer: "HEIC is the image format Apple devices have saved photos in since iOS 11. It uses HEVC compression to store a photo at roughly half the size of an equivalent JPEG, but support outside the Apple ecosystem is uneven — many Windows apps, web services, and older programs still cannot decode it, which is what conversion fixes.",
      },
      {
        question: "Will I lose quality converting HEIC to JPEG?",
        answer: "A small amount, because JPEG encoding is lossy and this is a second compression pass over the HEIC original. At the default quality setting the difference is not visible in normal use. If you need a working copy with no further loss, convert to PNG instead and accept the much larger file.",
      },
      {
        question: "Why does conversion take a few seconds?",
        answer: "Your browser has no built-in HEIC decoder, so the file is decoded by a software decoder (libheif) running as WebAssembly on your device. HEVC decompression of a full-resolution photo is genuinely heavy work — a short pause is normal, especially on older phones.",
      },
      {
        question: "What happens with Live Photos or burst shots?",
        answer: "A single HEIC file can contain several images — the still from a Live Photo, burst frames, or a depth map. The converter extracts the primary image, which is the photo you see in your gallery. The video portion of a Live Photo is not part of the image file and is not converted.",
      },
      {
        question: "Are my photos uploaded to a server?",
        answer: "No. Decoding and re-encoding both run inside your browser on your own device, using the bundled WebAssembly decoder and the Canvas API. Your photos never leave the machine, which is why the tool is safe for personal pictures.",
      },
    ],
  },
  "html-entity-encoder": {
    details: [
      "The HTML Entity Encoder converts characters that have special meaning in HTML into their entity equivalents, turning a less-than sign into &lt;, an ampersand into &amp;, and quotes into &quot;, so a browser displays them as literal text instead of interpreting them as markup. Paste a code sample, a fragment of markup, or any text containing angle brackets, choose encode, and copy the result into your page, template, or feed. It is aimed at developers publishing code examples, building email templates, and rendering user-supplied text without breaking the surrounding document.",
      "The encoder works from the replacement rules at the heart of HTML parsing. Five characters matter in almost every context: ampersand, which introduces entities and must be replaced first, before any other substitution, or the entities produced by later steps would themselves be re-encoded; less-than and greater-than, which delimit tags; and the double and single quotes that delimit attribute values. Beyond those, characters can be written as named entities where HTML defines one, such as &copy; for the copyright sign and &nbsp; for a non-breaking space, or as numeric character references in decimal (&#169;) or hexadecimal (&#xA9;) form, which exist for every Unicode code point including those with no name.",
      "The classic use is showing code on a web page: an article about HTML cannot contain raw example tags, because the browser would render them instead of displaying them, so the examples are entity-encoded. The same technique appears when a comment system prints user text, when a template inserts a product name containing an ampersand into a page title, and when preparing HTML email, where several clients are stricter about stray angle brackets than browsers are.",
      "Encoding has boundaries that are worth respecting. It protects the HTML body and quoted attribute contexts; it does not make a value safe inside a JavaScript string, a URL parameter, or an event handler attribute, each of which needs its own escaping, so entity encoding alone is not a complete cross-site scripting defense. Encoding every non-ASCII character is also unnecessary on a page served as UTF-8, where accented letters and symbols can appear literally, and running the encoder over text that is already encoded produces double-encoded output that displays the entity text itself. The conversion is a local string operation in your browser: the snippets you paste, including fragments of private code, never leave the page.",
    ],
    example: {
      intro: "A line of markup containing an attribute, an ampersand, and a comparison, encoded so it can be displayed as text inside a web page.",
      inputLabel: "Input",
      input: "<p class=\"note\">Tom & Jerry > Spike</p>",
      outputLabel: "Output (encoded)",
      output: "&lt;p class=&quot;note&quot;&gt;Tom &amp; Jerry &gt; Spike&lt;/p&gt;",
      note: "A browser rendering this output shows the original line character for character, including the tags, instead of treating it as a paragraph element.",
    },
    faqs: [
      {
        question: "Why do I need to encode HTML entities?",
        answer: "Several characters are structural in HTML: the less-than sign opens a tag, the ampersand introduces an entity, and quotes delimit attribute values. When those characters appear in text you want displayed, the browser cannot tell them apart from real markup and will act on them, swallowing text or breaking the layout. Encoding replaces them with entity references that the parser resolves back to literal characters at display time, so the reader sees exactly what you wrote.",
      },
      {
        question: "Should I encode everything or just special characters?",
        answer: "Just the reserved characters: ampersand, less-than, greater-than, and quotes when the text sits inside an attribute value. Encoding ordinary letters and digits is legal but makes the source unreadable and inflates its size for no benefit. Non-ASCII characters such as accented letters also need no encoding on a UTF-8 page, though numeric references remain a safe fallback when the encoding of the final document is outside your control.",
      },
      {
        question: "What is the difference between named and numeric entities?",
        answer: "Named entities use a memorable keyword defined by HTML, such as &copy;, &hellip;, or &nbsp;. Numeric references use the character's Unicode code point instead, in decimal (&#169;) or hex (&#xA9;), and exist for every character, including symbols that have no name. Browsers render both forms identically; names are easier to read in source, while numbers are the universal fallback and the only option for obscure characters.",
      },
      {
        question: "What is double encoding, and how do I avoid it?",
        answer: "Double encoding happens when text that already contains entities is encoded again: &lt; becomes &amp;lt;, and the browser displays the literal text &lt; instead of a less-than sign. It occurs when data passes through two encoding layers, for example a database that stored encoded text and a template that encodes on output. Avoid it by encoding exactly once, as late as possible, ideally at the point where text is inserted into the page.",
      },
      {
        question: "When should I use &nbsp; instead of a regular space?",
        answer: "A non-breaking space glues the words around it together so the browser cannot wrap the line between them, which is useful for keeping a number with its unit, or a name with its title, on one line. It is a layout tool, not a spacing tool: using runs of &nbsp; to indent text or create gaps is fragile and inaccessible, and CSS margins and padding do that job properly. Ordinary spaces need no entity at all.",
      },
    ],
  },
  "image-compressor": {
    details: [
      "The Image Compressor reduces the file size of a single image using two controls: an output format with a quality setting, and a maximum dimension that caps how large the picture can be. A before-and-after readout shows the original and compressed sizes side by side, so you can judge whether the saving is worth the quality cost before downloading. It is meant for anyone preparing images for the web — page heroes, article images, thumbnails — where load time is part of the product.",
      "The image is decoded in the browser, scaled down so its longest side fits the maximum dimension you set (it is never enlarged), drawn to a canvas, and re-encoded. With JPEG or WebP output, the quality slider governs lossy compression: the encoder discards fine detail the eye is least likely to miss, and lower settings discard more. PNG output is lossless, so for PNG the savings come almost entirely from resizing — shrinking the pixel count — rather than from the encoder. Re-encoding also drops embedded metadata such as EXIF as a side effect, since the new file is written from pixels alone.",
      "Everyday uses include bringing a multi-megabyte phone photo under a CMS upload limit, shrinking a hero image so a landing page loads quickly on mobile connections, and producing right-sized versions of images for email, documentation, or app listings. The dimension cap is often the bigger win: a 4000-pixel photo displayed in a 1200-pixel slot carries millions of pixels nobody sees, and removing them costs nothing visually.",
      "Compression here is a one-way trade. Lossy encoding cannot be undone, and re-compressing an already compressed JPEG stacks a second round of artifacts on the first, so always start from the best original you have. There is also a floor: push quality low enough and skies band, text fringes, and faces smear, which the preview is there to catch. Everything runs locally in your browser — the original stays on your device, is never uploaded, and you can retry with different settings as often as you like.",
    ],
    example: {
      intro: "A blogger's camera photo is far too heavy for the article it is meant to illustrate.",
      inputLabel: "Input",
      input: "hero-photo.jpg — 4000 × 3000, 4.6 MB\nSettings: output WebP, quality 80%, max dimension 1920 px",
      outputLabel: "Output",
      output: "hero-photo-compressed.webp — 1920 × 1440, 286 KB",
      note: "About 94% smaller: most of the saving came from removing pixels the page would never display, the rest from WebP's lossy encoding.",
    },
    faqs: [
      {
        question: "How much can I compress before quality suffers?",
        answer: "For photographic JPEG or WebP output, a quality setting of 70–80 usually removes 60–80% of the file size with no visible difference at normal viewing size. Go lower and artifacts appear first in gradients, fine texture, and around text — zoom into those areas in the preview before deciding.",
      },
      {
        question: "Should I compress PNG or convert to WebP instead?",
        answer: "For photographs, WebP or JPEG will almost always beat PNG on size, because PNG is lossless and keeps every pixel. PNG makes sense for graphics with flat colors, sharp edges, or transparency. If a PNG barely shrinks here, it is usually because the only saving available was resizing.",
      },
      {
        question: "Will compressing change the dimensions of my image?",
        answer: "Only if the image is larger than the maximum dimension you set. The longest side is scaled down to that cap and the other side follows proportionally, so the aspect ratio never changes. Images already under the cap keep their original size, and nothing is ever enlarged.",
      },
      {
        question: "Why did my PNG come out almost the same size?",
        answer: "PNG output from this tool is lossless, so the encoder has nothing to discard — if the dimensions also stayed the same, there is simply nothing left to save. Either lower the maximum dimension, or switch the output to WebP or JPEG and accept lossy compression.",
      },
      {
        question: "Does compression remove metadata like EXIF?",
        answer: "Yes, as a side effect. The compressed file is written from decoded pixels through a canvas, so EXIF data, GPS coordinates, and camera details from the original are not carried over. If keeping that metadata matters, keep your original file as the archive copy.",
      },
    ],
  },
  "image-svg-converter": {
    details: [
      "The Image & SVG Converter moves a picture between the common web formats: PNG, JPEG, and WebP files convert in any direction, and an SVG file can be rendered out to a PNG, JPEG, or WebP raster. It is built for developers and designers who receive an asset in the wrong format — a WebP export that an older app refuses to open, a transparent PNG that needs to become a JPEG, or an SVG logo that a CMS or social platform will only accept as a flat image file.",
      "Everything runs through the browser's Canvas API. The file is decoded, drawn onto a canvas at its original pixel dimensions, and re-encoded with canvas.toBlob in the target format. PNG output is lossless and preserves the alpha channel. JPEG has no transparency, so the canvas is painted white before the image is drawn — transparent areas come out white instead of black — and a quality slider controls its lossy compression. WebP sits between the two, keeping alpha while usually beating JPEG on size. An SVG input is different in kind: the browser's vector renderer draws it once at the size declared in the file, and that rendering is captured as fixed pixels.",
      "Common jobs include rasterizing an SVG icon or logo to PNG for an app build or document, converting WebP screenshots back to JPEG for a client on older software, and flattening transparent PNG artwork onto white for marketplaces and print services that reject alpha channels. Because dimensions are never changed, it also works as a safe preview of how an asset survives a format swap before the swap is baked into a project.",
      "Two limits are worth knowing. A format change cannot invent detail: saving a JPEG as PNG only makes the file larger, and an SVG saved without explicit width and height attributes is rasterized at the browser's default size, which may be smaller than expected. Encoding support also depends on the browser — one that cannot encode WebP will report that instead of producing a substitute. Your files are never uploaded; decoding and re-encoding happen in the tab's own memory, so unreleased artwork can be converted without it leaving the machine.",
    ],
    example: {
      intro: "A design team has its logo as an SVG, but the newsletter tool it uses only accepts PNG uploads.",
      inputLabel: "Input",
      input: "logo.svg — SVG declaring width and height of 960 × 960, 18 KB\nSettings: target format PNG",
      outputLabel: "Output",
      output: "logo.png — 960 × 960, 96 KB, transparency preserved",
      note: "The vector file is rendered once at its declared size; a larger declared size in the SVG would produce a larger, sharper PNG.",
    },
    faqs: [
      {
        question: "Does this tool turn a PNG or JPEG into a real vector SVG?",
        answer: "No. It converts between the raster formats PNG, JPEG, and WebP, and renders SVG files out to those raster formats. It does not trace bitmaps into editable vector paths — that requires a tracing tool or a vector editor such as Illustrator or Inkscape.",
      },
      {
        question: "Why did my transparent image get a white background?",
        answer: "JPEG cannot store an alpha channel, so something has to replace the transparent pixels. This tool paints the canvas white before drawing, which suits documents and product shots; if you need the transparency kept, choose PNG or WebP output instead.",
      },
      {
        question: "Why is the PNG version larger than my JPEG?",
        answer: "PNG compression is lossless, so it stores every pixel faithfully, including noise and gradients that JPEG throws away. Converting a JPEG to PNG cannot restore detail the JPEG already discarded — it only repackages what is there, usually in a bigger file.",
      },
      {
        question: "What size will my SVG be when it is converted to PNG?",
        answer: "Whatever width and height the SVG file itself declares. If the file has no explicit dimensions, the browser falls back to a default size, which is often small. For a large raster, set explicit width and height attributes in the SVG before converting.",
      },
      {
        question: "Is my image uploaded to a server?",
        answer: "No. The file is decoded, drawn, and re-encoded entirely in your browser using the Canvas API, and the download is generated from the tab's memory. Nothing is transmitted, stored, or logged by the tool.",
      },
    ],
  },
  "image-to-base64": {
    details: [
      "Image to Base64 converts an image file into a Base64 data URI: one long text string that contains the entire image. Paste the string into HTML, CSS, or JSON and the picture travels with the document instead of living in a separate file. It is a developer utility, used mostly for small graphics — icons, logos, and placeholders — where embedding is more convenient than hosting the file. Drop in a file and the encoded string is produced immediately, ready to copy or download as a text file.",
      "A data URI has two parts: a prefix such as data:image/png;base64, that declares the media type, and the Base64 payload. Base64 works by taking the file's bytes three at a time and representing each group as four characters from a 64-character alphabet, with = padding at the end when the last group is short. That is why the output is always about a third longer than the file it came from — the encoding buys text safety, not size. This tool reads the file with the browser's FileReader API, which produces exactly this string.",
      "Embedding earns its overhead in a few niches: a favicon or icon inlined in CSS so it loads with the stylesheet, images inside single-file HTML reports and demos that must work when emailed or archived, assets in email templates where some clients block remote images, and small pictures carried inside JSON payloads, configuration files, or test fixtures. In each case the win is the same — one file to move, nothing to host, no path to break.",
      "The limits are the flip side of the convenience. An embedded image cannot be cached separately from the document, so a large picture inlined into a page is re-downloaded with every visit, and a multi-megabyte string will bloat HTML and slow down editing tools. Some email clients strip data URIs entirely, so test before relying on them in a campaign. Treat the string as a copy of the image itself: anyone who has it has the picture. The encoding runs entirely in your browser — the file is read locally and never transmitted anywhere by this tool.",
    ],
    example: {
      intro: "A developer wants a small site logo inlined into a CSS file so it needs no separate request.",
      inputLabel: "Input",
      input: "logo.png — 128 × 128 PNG icon, 3.1 KB",
      outputLabel: "Output",
      output: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAA…",
      note: "Only the opening characters are shown — the full string runs to about 4,200 characters for this 3.1 KB file, and the tool copies the complete string.",
    },
    faqs: [
      {
        question: "When should I use a data URI instead of an image file?",
        answer: "When the image is small — a few kilobytes — and the cost of a separate file outweighs the encoding overhead: icons in CSS, images inside single-file HTML, and assets in configuration or JSON. For anything large, a linked file is better because it can be cached, compressed, and loaded independently.",
      },
      {
        question: "Why is the output larger than my image?",
        answer: "Base64 represents every 3 bytes of the file as 4 ASCII characters, so the encoded text is roughly 33% bigger than the binary original before the data URI prefix is even added. That inflation is the price of carrying binary data safely inside text formats.",
      },
      {
        question: "What image formats can I encode?",
        answer: "Any image file you can drop in — PNG, JPEG, WebP, GIF, SVG, AVIF, and others. The tool does not decode or convert the picture; it reads the raw bytes and labels the string with the file's media type, so the output is a faithful copy of the file you gave it.",
      },
      {
        question: "Can I decode a data URI back into an image file?",
        answer: "Yes. The payload after the comma is ordinary Base64: decode it and save the bytes with the file extension matching the media type in the prefix. Browsers can also open a data URI directly in a tab and save the rendered image.",
      },
      {
        question: "Is the Base64 string safe to paste into JSON or HTML?",
        answer: "Yes. The Base64 alphabet contains no quotes, angle brackets, or other characters that need escaping in JSON or HTML attributes, which is precisely why the format is used for embedding. Just keep the data: prefix intact — without it, the string is meaningless to a browser.",
      },
    ],
  },
  "invisible-character-cleaner": {
    details: [
      "Text copied out of PDFs, Word documents, web pages, and chat apps often carries passengers: characters that occupy space in the string but render as nothing. Paste such text here and the cleaner strips them automatically as you type, shows how many were removed, and leaves a cleaned version to copy. It is used by developers debugging string comparisons that fail for no visible reason, by data workers rescuing imports, and by anyone whose pasted password, coupon code, or search term mysteriously does not match.",
      "The removal set is specific. It covers the zero-width space (U+200B), zero-width non-joiner and joiner (U+200C, U+200D), the left-to-right and right-to-left marks (U+200E, U+200F), the byte-order mark (U+FEFF), the word joiner (U+2060), the bidirectional embedding and override controls (U+202A–U+202E) and isolate controls (U+2066–U+2069), plus stray C0 control characters and DEL. Tabs, newlines, and carriage returns are deliberately kept, because they are meaningful formatting. These code points cause outsized trouble for their size: a zero-width space inside a username makes it a different string from the one in the database, a byte-order mark at the start of a file can break a JSON parser, and bidi overrides can make displayed text disagree with the underlying content, a trick used in source-code attacks.",
      "The failure modes show up in predictable places. A login rejects credentials copied from a PDF even though they look identical on screen. A CSV import gains a phantom empty column or fails to match keys that appear equal. A test asserts two strings are equal and fails, and the diff shows nothing. Content pasted from an AI chat or a rich-text editor into a codebase introduces lint errors and broken builds. Cleaning text before it enters code, a database, or a configuration file removes the whole category of bug in one step.",
      "Two cautions are worth knowing. First, removal is blind to intent: the same characters are sometimes inserted deliberately as watermarks in leaked documents, and stripping them erases that signal. Second, a few scripts use the zero-width non-joiner to shape words correctly, notably Persian and other Arabic-script text, and emoji sequences use the zero-width joiner to form combined glyphs, so text in those contexts can change appearance when cleaned. Keep your original if either might apply. Processing happens entirely in your browser; nothing you paste is uploaded or stored.",
    ],
    example: {
      intro: "This fragment looks clean on screen, but it hides a zero-width space after \"Hello\" and a byte-order mark at the end — the kind of thing that arrives when text is copied from a PDF.",
      inputLabel: "Input",
      input: "Hello​, world!﻿",
      outputLabel: "Output",
      output: "Hello, world!",
      note: "Two invisible characters were removed and reported in the badge; the visible text is unchanged, but the string is now two characters shorter and will compare equal to a typed copy.",
    },
    faqs: [
      {
        question: "What are invisible Unicode characters?",
        answer: "They are valid Unicode code points with no visible glyph, such as the zero-width space (U+200B) or the byte-order mark (U+FEFF). They survive copy-paste, cannot be spotted by eye, and are treated by software as real characters, so a string containing one is different from the same-looking string without it.",
      },
      {
        question: "Where do invisible characters come from?",
        answer: "Most arrive by accident: PDF text extraction, Word and Google Docs formatting, website content management systems, and chat apps all insert them during conversion or line wrapping. AI chat output is another common source. A minority are inserted deliberately, as document watermarks or to disguise copied text.",
      },
      {
        question: "Will this damage my text?",
        answer: "Visible letters, digits, punctuation, and ordinary spaces are untouched, and tabs and line breaks are preserved. The honest exceptions are emoji built from joined sequences and words in scripts such as Persian that rely on the zero-width non-joiner for correct shaping; cleaning those can alter how they render.",
      },
      {
        question: "Why did a password or username look right but still fail?",
        answer: "Because the pasted value probably contains a zero-width character, making it longer than the stored credential and different at the byte level even though it displays identically. Clean it here, paste the result, and the match usually succeeds. If it still fails, retype the value by hand to rule out other hidden differences.",
      },
      {
        question: "Which characters does it remove, and which does it keep?",
        answer: "It removes zero-width characters (U+200B–U+200F), the byte-order mark (U+FEFF), the word joiner (U+2060), bidirectional controls (U+202A–U+202E, U+2066–U+2069), and stray control characters. It keeps everything printable plus tabs, newlines, and carriage returns, so paragraph structure survives cleaning intact.",
      },
    ],
  },
  "json-formatter": {
    details: [
      "The JSON Formatter takes raw JSON text and returns it in one of two shapes: beautified, with consistent indentation and line breaks that make the structure visible, or minified, compressed onto a single line with every unnecessary space removed. Along the way it checks the input against the JSON grammar and reports whether it is valid. It is built for developers, testers, and support engineers who regularly face API responses, webhook payloads, configuration files, and log output that arrive as dense, unreadable strings and need to be inspected, compared, or cleaned up before they can be used.",
      "Under the hood, the input is run through the browser's native JSON parser, which implements the ECMA-404 grammar strictly: object keys and strings must be double-quoted, trailing commas are rejected, and control characters inside strings must be escaped. When parsing fails, the parser identifies the position of the first character it could not accept, and the tool translates that offset into a line and column so you can jump directly to the mistake instead of scanning the whole document. Beautifying and minifying then re-serialize the parsed value rather than rearranging the original text, which guarantees the output is itself valid JSON. Re-serialization also normalizes details such as spacing around colons and escaped unicode sequences.",
      "Everyday jobs include pretty-printing a cramped REST API response while debugging an integration, validating a hand-edited configuration file before it is deployed, and shrinking a payload before pasting it into a test fixture, a database field, or an environment variable. The tool is also useful for checking output produced by code that assembles JSON through string concatenation, a frequent source of subtle syntax errors that only surface at runtime.",
      "A few limitations are worth knowing. JavaScript represents all numbers as double-precision floats, so integers larger than 2^53 lose exactness when parsed, and if an object contains the same key twice, only the last value survives; the formatter cannot detect either problem because both are legal JSON. Very large documents, in the tens of megabytes, may also feel slow since parsing happens in the page. As for privacy, formatting runs entirely inside your browser tab using built-in JavaScript APIs: nothing is uploaded, logged, or stored anywhere. That makes it reasonable to use with payloads containing tokens or personal data, although your organization's own rules for handling production secrets still apply.",
    ],
    example: {
      intro: "A minified object, typical of an API response, expanded with two-space indentation so its structure can be read at a glance.",
      inputLabel: "Input (minified)",
      input: "{\"name\":\"Ada Lovelace\",\"skills\":[\"math\",\"poetry\"],\"active\":true,\"score\":36}",
      outputLabel: "Output (beautified)",
      output: "{\n  \"name\": \"Ada Lovelace\",\n  \"skills\": [\n    \"math\",\n    \"poetry\"\n  ],\n  \"active\": true,\n  \"score\": 36\n}",
      note: "The data is identical in both versions; only whitespace and line breaks change, which is why minified JSON is preferred for transport and beautified JSON for reading.",
    },
    faqs: [
      {
        question: "Is my JSON data sent to a server?",
        answer: "No. Parsing and formatting happen locally in your browser using JavaScript's built-in JSON functions, and the page makes no network request with your input. Your data never leaves your device, so the tool is safe to use with payloads that contain API keys, tokens, or personal information.",
      },
      {
        question: "What's the difference between beautify and minify?",
        answer: "Beautify adds indentation and line breaks so nested objects and arrays are easy to scan, which is what you want while reading or debugging. Minify strips all optional whitespace to produce the smallest possible representation, which reduces payload size before storing or transmitting the JSON. The underlying data is unchanged in both directions.",
      },
      {
        question: "Why does the formatter say my JSON is invalid when it looks fine?",
        answer: "The most common causes are trailing commas after the last item in an object or array, single quotes instead of double quotes, unquoted object keys, and comments written into the file. All four are legal in JavaScript object literals but not in JSON. The error position the tool reports points at the first character where parsing broke down, which is usually within a line or two of the actual mistake.",
      },
      {
        question: "Does formatting change my data in any way?",
        answer: "The structure, key order, strings, booleans, and null values are preserved. Two edge cases exist because of how JavaScript handles numbers: very large integers beyond 2^53 lose precision, and decimal values may be rewritten in a shorter equivalent form, such as 1.50 becoming 1.5. If an object repeats a key, only the last occurrence is kept, matching standard JSON parser behavior.",
      },
      {
        question: "Can I format JSON that contains comments (JSONC or JSON5)?",
        answer: "No. The parser follows the strict JSON specification, which does not allow comments, trailing commas, or unquoted keys, so files written for JSONC-aware tools such as VS Code settings will be rejected. Remove the comments and trailing commas first, or extract the pure JSON portion, and it will format normally.",
      },
    ],
  },
  "json-to-typescript": {
    details: [
      "Typing an API response by hand means reading the payload, guessing at a structure, and discovering your mistakes at runtime. This tool infers the structure for you: paste a JSON sample — an object, an array, or a full JSON Schema — and it produces TypeScript interfaces, or type aliases if you prefer, with nested objects extracted as named definitions. Developers use it when adopting a new API, when a backend team shares an example response instead of a spec, and when test fixtures need types that match the data they contain.",
      "The inference follows explicit rules. Primitives map to their typeof names, a null becomes the null type, and arrays of primitives become element types such as string[]. An array of objects is handled more carefully: the key sets of every item are merged, a key missing from some items is marked optional with ?, and a key that appears with different types becomes a union of those types. Nested objects are lifted out and named from the root plus the key, so an address object inside the root becomes RootAddress and the parent references it. When the input is a JSON Schema, presence is not the signal — the schema's required array decides which fields stay required, and enum definitions become literal unions.",
      "A realistic workflow is pasting a staging API's response and copying the generated interfaces into a client package, so the compiler starts flagging shape mismatches the moment the API drifts. The array-merging behaviour matters: real endpoints return items with inconsistent fields, and types generated from a single item would claim fields are always present when they are not. Schema mode suits published APIs — many providers ship an OpenAPI or JSON Schema description long before they ship a typed SDK.",
      "Inference has an inherent ceiling: the types describe the sample you provided, not the API's true contract. A field that is a string nine times out of ten will be typed from the one numeric example in your paste, a two-item array is weak evidence for what is optional, and an empty array can only become unknown[]. Review the output against what you know of the API before treating it as authoritative. The conversion is a local computation — your payload, which may contain real customer-shaped data, is parsed in the browser and never sent anywhere.",
    ],
    example: {
      intro: "A small user object with a nested address and one null field:",
      inputLabel: "Input JSON",
      input: "{\n  \"id\": 42,\n  \"name\": \"Ada Lovelace\",\n  \"email\": null,\n  \"tags\": [\"admin\", \"editor\"],\n  \"address\": { \"city\": \"London\", \"postcode\": \"E1 6AN\" }\n}",
      outputLabel: "TypeScript",
      output: "export interface RootAddress {\n  city: string;\n  postcode: string;\n}\n\nexport interface Root {\n  id: number;\n  name: string;\n  email: null;\n  tags: string[];\n  address: RootAddress;\n}",
      note: "The example shows the nested object extracted as RootAddress and the null field typed honestly as null rather than guessed as a string.",
    },
    faqs: [
      {
        question: "Does it accept JSON Schema as well as JSON samples?",
        answer: "Yes. Input that looks like a schema — it carries properties, a type field, or a $schema marker — is converted using the schema's own rules, so fields in its required list stay required and everything else becomes optional. Plain samples are inferred from the data itself instead.",
      },
      {
        question: "Why are some fields marked optional?",
        answer: "When the input is an array of objects, a key that appears in only some items is marked with ?, because the data itself shows the field can be absent. In a single object every key is present by definition, so nothing is marked optional unless a schema's required list says otherwise.",
      },
      {
        question: "How are nested interfaces named?",
        answer: "From the parent name plus the PascalCase key: the root is Root, an object under its address key becomes RootAddress, and deeper nesting keeps extending the chain. The names are predictable rather than clever, so rename them after pasting if your codebase has its own conventions.",
      },
      {
        question: "What happens with mixed types in one field?",
        answer: "They become a union. If one array item has \"total\": 59.99 and another has \"total\": \"59.99\", the generated field is number | string, which reflects the inconsistency in the data instead of silently picking a winner — often a sign the API itself needs attention.",
      },
      {
        question: "Can I get type aliases instead of interfaces?",
        answer: "Yes, there is an output-style toggle: interface mode emits export interface Root { … }, while type mode emits export type Root = { … }. The inferred fields are identical either way; choose whichever your project's lint rules and habits prefer.",
      },
    ],
  },
  "json-yaml-csv": {
    details: [
      "The JSON / YAML / CSV converter moves structured data between the three formats developers encounter most often. Paste JSON and emit YAML for a configuration file, flatten an array of records into CSV for a spreadsheet, or go the other way and rebuild JSON from a CSV export or a YAML document. Conversions run in both directions and complete as soon as you choose the target format. It is aimed at developers and analysts who constantly shuttle data between APIs, config files, and spreadsheet tools that each insist on a different representation of the same information.",
      "Each direction has its own mechanics. JSON is parsed into native values first, so malformed input is rejected before any conversion happens. YAML output is generated with two-space indentation, and strings that YAML would misread, such as the bare words yes or no, or a value that looks like a number, are quoted so they survive as strings. CSV is inherently flat, so nested objects are flattened into dot-notation column names: a field at address.city becomes a column headed address.city. Cells containing commas, quotes, or line breaks are wrapped in double quotes with internal quotes doubled, following RFC 4180, so spreadsheet applications read them correctly. Converting back, the header row supplies the keys and dot notation is expanded into nested objects again.",
      "Common jobs include exporting an API response to CSV so a colleague can analyze it in Excel, turning a spreadsheet of seed data into JSON for a test fixture or a database import, and rewriting a JSON configuration as YAML for tools like Docker Compose or Kubernetes that expect it.",
      "Round trips are not always lossless, and it helps to know where the edges are. CSV has no concept of arrays or nested types, so a field whose value is an array does not map to a single cell in any standard way, and every value that comes back from CSV starts as text; a column of ages returns as strings until your code casts them. YAML features such as anchors, comments, and multi-line strings have no JSON equivalent and are dropped or expanded during conversion. Large inputs are handled in memory, so multi-megabyte files may take a moment. All conversion happens in your browser with client-side libraries: the dataset you paste is never uploaded, which matters when it contains customer records or internal figures.",
    ],
    example: {
      intro: "An array of two records with a nested object, flattened into CSV. The nested team fields become dot-notation columns.",
      inputLabel: "Input (JSON)",
      input: "[{\"name\":\"Ada Lovelace\",\"role\":\"Engineer\",\"team\":{\"name\":\"Core\",\"floor\":3}},{\"name\":\"Alan Turing\",\"role\":\"Researcher\",\"team\":{\"name\":\"Core\",\"floor\":3}}]",
      outputLabel: "Output (CSV)",
      output: "name,role,team.name,team.floor\nAda Lovelace,Engineer,Core,3\nAlan Turing,Researcher,Core,3",
      note: "Flattening keeps the hierarchy recoverable: converting this CSV back to JSON expands team.name and team.floor into the original nested object.",
    },
    faqs: [
      {
        question: "How are nested objects handled in CSV output?",
        answer: "Nested keys are flattened with dot notation, so a value stored at address.city becomes a column headed address.city and each record becomes one row. This preserves the structure in a two-dimensional table instead of discarding it. When you convert the CSV back, the dotted headers are expanded into nested objects again, so a JSON to CSV to JSON round trip keeps its shape.",
      },
      {
        question: "Can I convert CSV back to JSON?",
        answer: "Yes. The first row is treated as the header and supplies the keys for every object, and each subsequent row becomes one object in the resulting array. Dotted headers are re-nested, so team.name in the header produces a team object with a name property. One caveat: all values arrive as strings, because CSV itself carries no type information.",
      },
      {
        question: "Why does CSV conversion need an array of objects?",
        answer: "A CSV file is a table, so it needs rows and columns: each object in the array becomes a row, and the union of their keys becomes the columns. A single object has no rows to speak of, and an array of scalars has no keys to use as headers. Wrap a single object in an array, or restructure the data so it is a list of records, and it will convert cleanly.",
      },
      {
        question: "Why did my numbers come back as strings after converting CSV to JSON?",
        answer: "CSV is a text-only format: a cell containing 42 is just two characters, indistinguishable from a product code or a label. Rather than guess, the converter keeps values as strings and leaves typing to your code, where you know which columns should be numbers, booleans, or dates. A quick cast or a schema-aware importer on your side finishes the job reliably.",
      },
      {
        question: "What happens to records that are missing a field present in others?",
        answer: "The column still appears, because the header is built from the keys of all records combined, and the cell for a record lacking that field is simply left empty. That mirrors how spreadsheets handle ragged data and keeps every row aligned to the same columns, so nothing shifts into the wrong field when the file is opened elsewhere.",
      },
    ],
  },
  "jwt-decoder": {
    details: [
      "The JWT Decoder takes a JSON Web Token, the compact string used to carry identity and authorization claims between services, and breaks it into its three parts so you can read what is inside. The header and payload are rendered as formatted JSON, showing claims such as the subject, issuer, expiry, and any custom fields your application added. It is built for developers debugging authentication: when an API returns 401 and the documentation offers no explanation, the token itself usually contains the answer.",
      "A JWT is three Base64URL-encoded segments joined by dots. The first segment is a small JSON header naming the signing algorithm (alg) and token type (typ). The second is the payload: a JSON object of claims, including the registered claims defined by RFC 7519, namely iss (issuer), sub (subject), aud (audience), exp (expiration), nbf (not before), iat (issued at), and jti (unique token ID), where the time-based claims are Unix timestamps counting seconds. The third segment is the signature, produced by applying the algorithm to the first two segments and a secret or private key. Decoding is nothing more than Base64URL-decoding the first two segments and parsing the JSON, which is exactly why decoding requires no key and proves nothing about authenticity.",
      "In practice, developers paste tokens here to check whether the expiry explains a sudden logout, confirm that the roles or scopes an authorization server granted are the ones the API expects, verify which user or tenant a token was issued for, and inspect tokens produced during an OAuth or OpenID Connect flow while an integration is being built. It is equally useful for reading tokens found in bug reports, where the payload often reveals a staging token accidentally used against production.",
      "The central limitation bears repeating: this tool decodes, it does not verify. A token with a forged payload or an expired exp decodes just as cleanly as a genuine one, because signature checking needs the issuer's secret or public key, which never belongs in a browser tool. Treat decoded output accordingly and never make a security decision from it. On privacy, a JWT is a live credential even though its contents are readable, so handle it like a password. Decoding here happens entirely in your browser and the token is never transmitted, but avoid sharing screenshots of decoded tokens and revoke any token you suspect has leaked.",
    ],
    example: {
      intro: "The widely used demonstration token from jwt.io, decoded into its header and payload. The signature segment is shown truncated in the token itself.",
      inputLabel: "Input (JWT)",
      input: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c",
      outputLabel: "Output (header and payload)",
      output: "Header:\n{\n  \"alg\": \"HS256\",\n  \"typ\": \"JWT\"\n}\nPayload:\n{\n  \"sub\": \"1234567890\",\n  \"name\": \"John Doe\",\n  \"iat\": 1516239022\n}",
      note: "The payload identifies the subject and issue time; note there is no exp claim, so by itself this demo token carries no expiry.",
    },
    faqs: [
      {
        question: "Does decoding verify the signature?",
        answer: "No. Decoding only Base64URL-decodes the header and payload so you can read them; it performs no cryptographic check. Verification requires the issuer's secret key (for HS256) or public key (for RS256 and similar), and it must happen on your server. A token can decode perfectly and still be forged, tampered with, or expired, so always check the exp claim and never trust decoded contents alone.",
      },
      {
        question: "Why does my token show as invalid?",
        answer: "The usual cause is an incomplete copy: a JWT must have exactly three dot-separated segments, and long tokens are easily truncated when copied from a terminal, a log line, or a wrapped header value. Line breaks or spaces introduced during copying also break decoding, as does pasting the word Bearer along with the token. Copy the raw token on its own and make sure both dots are present.",
      },
      {
        question: "If the token is signed, why can anyone read the payload?",
        answer: "Signing provides integrity, not confidentiality. The payload is only Base64URL-encoded, which is a transport encoding anyone can reverse, and the signature exists to prove the contents were not altered after issuance. Never put secrets, passwords, or sensitive personal data in a JWT payload, because every holder of the token, and anyone who intercepts it, can read it.",
      },
      {
        question: "What do exp, iat, and iss mean?",
        answer: "They are registered claims from the JWT specification. exp is the expiration time and iat the issued-at time, both expressed as Unix timestamps in seconds; iss names the issuer that created the token. Related claims include sub (the subject, usually a user ID), aud (the intended recipient), and nbf (the time before which the token must not be accepted).",
      },
      {
        question: "What is the difference between HS256 and RS256?",
        answer: "HS256 uses HMAC with a single shared secret: the same key signs and verifies, so every service that can verify tokens can also mint them. RS256 uses RSA public-key cryptography, where the issuer signs with a private key and anyone holding the public key can verify. RS256 is the safer choice when multiple independent services need to validate tokens issued by one authority.",
      },
    ],
  },
  "llm-token-counter": {
    details: [
      "Paste any text and this counter reports an estimated token count alongside the character count, word count, and UTF-8 byte size. A second mode, Prompt breakdown, splits a pasted chat transcript into its system, user, and assistant sections and counts each part separately, so you can see which part of a conversation is eating your budget. It is aimed at developers building on LLM APIs, prompt engineers tuning a system prompt, and anyone tired of truncated requests and surprise API bills.",
      "Real tokenizers do not count characters. Models such as GPT and Claude use byte-pair encoding, a learned vocabulary of subword pieces: a common word like \"the\" is a single token, while a rare word, a URL, or a line of code fragments into many. An exact count therefore requires the model's own tokenizer, which differs between providers. This tool instead applies a calibrated heuristic, tokens ≈ characters ÷ 3.8 for typical English prose, because production tokenizers average close to four characters per token on such text. The estimate drifts where text tokenizes less efficiently: dense code, JSON, mathematics, and many non-English languages produce more tokens per character, and chat APIs add per-message overhead for role wrappers that plain-text counting cannot see.",
      "Typical uses are practical rather than theoretical. Before wiring a retrieval pipeline into an app, you check that the retrieved context plus your instructions still leave room in the context window for an answer. When a system prompt keeps growing, the breakdown view shows whether the system section or the conversation history is responsible. Cost planning is another: multiply an average prompt's token count by expected request volume and the provider's per-token price for a defensible estimate instead of a guess. It is also a quick way to discover that a pasted JSON blob or a base64 string costs far more tokens than the prose around it.",
      "Treat the result as a planning estimate, not a billing meter. For a final figure before a large run, confirm with the provider's own tokenizer or token-counting endpoint, since a few percent of error across millions of requests is real money. Everything you paste is processed locally in your browser and never transmitted, which matters because prompts routinely contain proprietary code and internal documents that should not be sent to a third-party service just to learn their length.",
    ],
    example: {
      intro: "A single short sentence shows all four counters at once. The estimate comes from the character ratio, so it lands close to — but not exactly on — what a model's own tokenizer reports.",
      inputLabel: "Input text",
      input: "The quick brown fox jumps over the lazy dog.",
      outputLabel: "Estimate",
      output: "Estimated tokens: 12\nCharacters: 44\nWords: 9\nBytes (UTF-8): 44",
      note: "GPT's own tokenizer counts this sentence as 10 tokens; the estimator's 12 is the kind of small, safe-side margin you should expect on short inputs.",
    },
    faqs: [
      {
        question: "How accurate is the token estimate?",
        answer: "For ordinary English prose it is usually within a few percent of a provider tokenizer's count, which is close enough for context-window planning and cost estimates. Accuracy drops on code, JSON, URLs, and non-English text, all of which fragment into more tokens per character. When an exact figure decides a budget, verify with the provider's own tokenizer before the run.",
      },
      {
        question: "Why do some words cost more tokens than others?",
        answer: "Tokenizers split text into pieces drawn from a fixed vocabulary learned from training data. Frequent words survive as single pieces, while rare words, misspellings, names, and most non-English words are assembled from several smaller pieces. Code is especially expensive because brackets, indentation, and uncommon identifiers rarely form single tokens.",
      },
      {
        question: "Does whitespace count toward tokens?",
        answer: "Yes. Spaces, newlines, and indentation are characters like any other, and runs of them can form their own tokens. This is why minifying JSON, collapsing blank lines, and trimming indented code blocks before sending a prompt produces a real saving rather than a cosmetic one.",
      },
      {
        question: "What is Prompt breakdown mode for?",
        answer: "It separates a chat transcript into system, user, and assistant sections — label lines with system:, user:, or assistant:, or use --- system --- separators — and counts each section on its own. That tells you whether a long conversation is dominated by an overgrown system prompt or by accumulated history, which are fixed in different ways.",
      },
      {
        question: "Why is the byte size different from the character count?",
        answer: "The character count measures UTF-16 code units, while the byte size is the UTF-8 encoding actually sent over the wire. Plain ASCII matches one byte per character, but accented letters take two bytes and emoji take four, so text heavy in either shows a byte size well above its character count.",
      },
    ],
  },
  "password-uuid-generator": {
    details: [
      "This page holds two related generators. The first produces random passwords of any length from 8 to 128 characters, defaulting to 24. The second produces a version 4 UUID, the 128-bit identifier format used for database keys and request IDs. Developers reach for it for service credentials, test-account seed values, and collision-resistant IDs; everyone else when a signup form demands a password they will store in a manager and never memorize.",
      "Both outputs come from the browser's cryptographic random source rather than an ordinary pseudo-random function. For passwords, crypto.getRandomValues() fills an array of 32-bit values drawn from the operating system's entropy pool, and each value selects a character from a 71-symbol alphabet. That alphabet is deliberately missing its look-alikes — there is no capital I, capital O, lowercase l, or the digits 0 and 1 — so a password survives being read aloud or typed from a screenshot. At roughly 6.15 bits of entropy per character, the default 24-character password carries about 148 bits. UUIDs come from crypto.randomUUID(), which fixes the version and variant bits required by RFC 4122 and leaves 122 bits random. Math.random() is used for neither, because its output is predictable.",
      "The everyday uses split along the same line as the two buttons. Passwords end up in .env files as API secrets, in password managers as one-off account credentials, and in provisioning scripts, where a human-chosen value would be weak or reused. UUIDs end up as primary keys in distributed databases that cannot coordinate a sequence, as idempotency keys that make retried API calls safe, as session and correlation IDs in logs, and as unguessable filenames for uploads.",
      "A generator cannot fix what happens after generation. A strong password pasted into three accounts is still one breach away from all three, so generate a fresh one per account and keep them in a password manager. The clipboard is also part of the threat model: other software on the device can read it, so paste promptly. Nothing generated here is transmitted or stored by the page, which cuts both ways — close the tab without saving a value and it is gone for good. And while a UUID is practically impossible to guess, it is an identifier, not a credential; a system should never grant access merely because someone presents one.",
    ],
    example: {
      intro: "With the length left at the default 24, one click on each button produces a pair like the one below. Every click draws fresh randomness, so your values will differ.",
      inputLabel: "Settings",
      input: "Length: 24\nClick: Sample Entropy Key, then Generate UUID",
      outputLabel: "Output",
      output: "Password: Tr7$kM9!xQ2#vD8&sF4@wZ6=\nUUID v4: 3f6c9a2e-7b41-4d5e-9a03-1c8f2e6b5d47",
      note: "In the UUID, the 4 starting the third group marks version 4, and the 9 starting the fourth group is the RFC 4122 variant — those fixed bits are how other software recognizes the format.",
    },
    faqs: [
      {
        question: "Are these passwords truly random?",
        answer: "Yes. They are built from crypto.getRandomValues(), the browser's cryptographically secure random generator backed by operating-system entropy. That is a different class of randomness from Math.random(), whose sequence can be predicted from observed outputs and which should never be used for anything secret.",
      },
      {
        question: "What is a UUID v4 used for?",
        answer: "It is a 128-bit identifier used wherever a unique ID is needed without asking a central authority: database primary keys, idempotency keys for safe API retries, session and request IDs, and generated filenames. With 122 random bits, the chance of two independently generated UUIDs colliding is negligible in practice.",
      },
      {
        question: "Why are characters like 0, O, and l missing from passwords?",
        answer: "They are excluded on purpose because they are routinely confused with each other when read, typed, or printed. Removing five ambiguous characters shrinks the alphabet slightly, but length more than compensates: a 24-character password from this set still carries about 148 bits of entropy.",
      },
      {
        question: "How long should a generated password be?",
        answer: "Length matters more than exotic symbols. Sixteen characters is a reasonable floor for an account you care about, and the default 24 here costs nothing extra when a password manager does the remembering. Reserve shorter lengths for systems that impose a maximum, and raise the length instead whenever a site allows it.",
      },
      {
        question: "Should I use the generated password directly?",
        answer: "Yes — that is what it is for, provided it goes straight into a password manager and is used for one account only. What you should not do is shorten it, make it more memorable, or reuse it elsewhere; each of those edits spends the entropy the generator just gave you.",
      },
    ],
  },
  "prompt-template-generator": {
    details: [
      "Three short fields — the agent's role, the task it should perform, and the constraints it must respect — are assembled live into a single structured prompt with labeled sections, ready to copy into any AI tool. The generator is for people who run similar requests repeatedly: developers standardizing a code-review prompt, support staff drafting replies, analysts extracting the same fields from document after document. Instead of re-deriving a good prompt from memory each time, you fill in the parts that change and keep the scaffolding that works.",
      "The assembled text follows a fixed layout. A [ROLE] section opens with \"You are a senior …\" followed by your role, because framing the model's persona sets its register, vocabulary, and the standard it aims at. Your task lands under [OBJECTIVE], stated as an outcome rather than a topic. Your constraints follow under their own heading, kept separate so they read as binding conditions, not part of the request. A short fixed [INSTRUCTIONS] block closes the prompt, asking for production-ready work with reasoning and no pleasantries or filler summary. The preview rebuilds on every keystroke, so the effect of rewording a constraint is visible before you copy anything.",
      "The pattern earns its keep in repetitive work. A reviewer who audits pull requests with the same criteria gets consistent findings instead of a different review style each session. A marketer generating product descriptions can hold the role and constraints constant while swapping the objective per product, which makes outputs comparable. A shared template doubles as documentation: it records what was asked, in what role, under which limits, so a result can be reproduced or challenged later. Holding two sections fixed while varying one is also the practical way to test which wording actually improves answers.",
      "A template improves consistency, not correctness. The model can still produce confident errors inside a beautifully structured prompt, so verify anything that matters. The built-in instruction block leans toward coding work — it asks for production-ready code — so for writing, research, or support tasks, treat the copied text as a draft and adjust that section to fit. Finally, the generator itself sends nothing anywhere: it only assembles text on the page. Your fields reach a model provider only when you paste the finished prompt into one, so leave real secrets out of shared templates.",
    ],
    example: {
      intro: "Filling the three fields for a documentation task produces the prompt below. Note how the constraints stay in their own section instead of being buried inside the request.",
      inputLabel: "Fields",
      input: "Role: Technical Writer\nTask: Document the password reset API endpoint for a developer portal\nConstraints: Under 300 words, include one curl example, no marketing language",
      outputLabel: "Assembled prompt",
      output: "[ROLE]\nYou are a senior Technical Writer.\n\n[OBJECTIVE]\nDocument the password reset API endpoint for a developer portal\n\n[CONSTRAINTS]\nUnder 300 words, include one curl example, no marketing language\n\n[INSTRUCTIONS]\n- Deliver production-ready code with reasoning.\n- Omit generic pleasantries and filler summary.",
      note: "The role, objective, and constraints are yours; the section labels and the closing instructions block are the fixed scaffolding the generator adds.",
    },
    faqs: [
      {
        question: "Why structure a prompt instead of just asking?",
        answer: "An unstructured request leaves the model to guess the expected depth, format, and limits, and it guesses differently each time. Labeled sections remove that ambiguity: the role sets the standard, the objective states the outcome, and the constraints fence the result in. The payoff is not one better answer but repeatable answers across many runs.",
      },
      {
        question: "What makes a good role?",
        answer: "Specificity about expertise and audience. \"Senior backend engineer reviewing for race conditions\" steers the model far better than \"expert\". Name the seniority, the specialty, and if relevant who the output is for. Avoid stacking contradictory personas, which dilute the framing instead of sharpening it.",
      },
      {
        question: "What should I put in the constraints field?",
        answer: "Anything checkable: a word or length limit, an output format, a tone, material that must be included, and material that must be avoided. Constraints phrased so you could verify them afterward — \"under 300 words\", \"one example\" — work better than vague ones like \"keep it short\", because both you and the model can tell whether they were met.",
      },
      {
        question: "Can I reuse these templates?",
        answer: "That is the point of the tool. Keep the role and constraints fixed as your standard scaffolding and swap the objective per task, or parameterize the changing details within the objective itself. Saving the pattern means a workflow that worked once keeps working, and teammates can run the identical prompt instead of their own approximations.",
      },
      {
        question: "Does the tool send my prompt to an AI model?",
        answer: "No. The generator only assembles text in your browser and copies it to your clipboard; no model is called and nothing is transmitted. The prompt reaches a provider only when you paste it into the AI tool of your choice, under that tool's own privacy terms.",
      },
    ],
  },
  "px-to-rem": {
    details: [
      "The PX to REM Converter translates pixel measurements from design files and legacy stylesheets into rem units, the relative length unit used for scalable CSS layouts. You enter a pixel value, set the root font size your project uses, and get the rem equivalent immediately, together with a reference table of common sizes. It is aimed at front-end developers who receive mockups specified in pixels, usually from tools such as Figma, but need to write stylesheets that respond gracefully when visitors change their browser's text size.",
      "The calculation itself is a single division: rem equals pixels divided by the root font size, where the root is the font size set on the html element. Browsers default that root to 16px, so 24px becomes 1.5rem unless your project overrides it. Some codebases set the root to 62.5 percent, which works out to 10px and makes mental arithmetic easier; the converter lets you enter whatever base your project actually uses, including that convention. Results are rounded to a practical number of decimal places so the output can be pasted into a stylesheet without carrying a long repeating fraction, and the conversion works in reverse when you need to sanity-check what an existing rem value means in pixels.",
      "Typical uses include converting an entire px-based design system to relative units during a refactor, translating individual values from a design handoff while writing component styles, and building fluid spacing scales where padding, margins, and font sizes all derive from the same root. It is also useful when auditing an older stylesheet for accessibility: fixed pixel font sizes ignore the visitor's browser preference, while the same sizes expressed in rem scale proportionally, which is the behavior the Web Content Accessibility Guidelines expect for text resizing up to 200 percent.",
      "The converter's accuracy depends entirely on the root size you tell it. If your stylesheet changes the html font size inside media queries, or a visitor overrides it in their browser settings, the rendered pixel size of a rem value changes with it; that flexibility is the point of the unit, but it means a conversion is a statement about ratio, not a guaranteed physical size. The tool also cannot guess a project's root size automatically, so check your global CSS before converting in bulk. Everything is computed locally in the page with simple arithmetic: the values you type are never transmitted or stored.",
    ],
    example: {
      intro: "Two declarations from a px-based design, converted at the standard 16px root size.",
      inputLabel: "Input (px, 16px root)",
      input: "font-size: 24px;\nmargin: 18px 12px;",
      outputLabel: "Output (rem)",
      output: "font-size: 1.5rem;\nmargin: 1.125rem 0.75rem;",
      note: "Each value is divided by 16: 24 / 16 = 1.5, 18 / 16 = 1.125, and 12 / 16 = 0.75.",
    },
    faqs: [
      {
        question: "Why use rem instead of px?",
        answer: "A rem is relative to the root font size, so text and spacing expressed in rem grow or shrink when a visitor changes their browser's default text size. Pixel values ignore that preference entirely, which can leave low-vision users with text they cannot enlarge. Using rem for font sizes and layout spacing is a straightforward accessibility win with no downside for other visitors.",
      },
      {
        question: "What root font size should I use?",
        answer: "Use whatever your project sets on the html element; if it sets nothing, the browser default of 16px applies and is the safest assumption. Projects that use the 62.5 percent technique have an effective root of 10px, so enter 10 for those. Converting with the wrong root is the most common reason converted values look too large or too small in the browser.",
      },
      {
        question: "What is the 62.5% root font size trick?",
        answer: "It means setting html { font-size: 62.5% }, which makes the root 10px instead of 16px, so conversions become decimal shifts: 14px is 1.4rem, 22px is 2.2rem. It makes hand calculation easy, but it can confuse collaborators who assume 16px and it interacts badly with some user settings, which is why many teams now keep the 16px default and let tools do the division.",
      },
      {
        question: "What's the difference between rem and em?",
        answer: "Both are relative units, but rem always refers to the root (html) font size, while em refers to the font size of the element's parent. Nested elements using em compound: two levels of 1.2em produce 1.44 times the root size. Rem avoids that compounding, which is why it is preferred for global spacing and typography scales.",
      },
      {
        question: "How do I convert rem back to pixels?",
        answer: "Multiply the rem value by the root font size: at a 16px root, 0.875rem is 14px and 2.25rem is 36px. The rendered pixel result still depends on the visitor's settings, but for checking a design at default settings the multiplication gives you the exact figure the designer specified.",
      },
    ],
  },
  "regex-tester": {
    details: [
      "The Regex Tester gives you a place to build and debug regular expressions against sample text before the pattern is committed to code. You type a pattern and flags, and matches in the test text highlight as you work, with the match list and capture group breakdown shown alongside. A Pattern explained panel translates the expression piece by piece into plain English, naming each group, character class, quantifier, and anchor. It is aimed at developers who know roughly what they want to match but need to see exactly where a pattern succeeds, where it overreaches, and where it silently fails.",
      "The tester runs on JavaScript's built-in RegExp engine, the implementation specified by ECMAScript and shared by browsers and Node.js. That engine works by backtracking: it tries to match the pattern, and when a path fails it backs up and tries alternatives. Capture groups are numbered by the order of their opening parentheses, and the engine also supports named groups written as (?<name>...), lazy quantifiers that match as little as possible, and lookahead assertions. Flags change the search globally: g continues past the first match, i folds case, m makes the caret and dollar match at line boundaries, s lets the dot match newlines, and u enables full Unicode handling.",
      "Typical work includes drafting a validation pattern for a form field and testing it against valid, invalid, and borderline inputs; checking a log-parsing expression against real log lines before adding it to a monitoring rule; preparing a search-and-replace for a large refactor. Testing against awkward cases, empty strings, missing optional parts, and text where the target appears twice, catches the failures that otherwise show up in production.",
      "Results are authoritative for JavaScript only. Other engines differ in ways that matter: Python, PCRE, and .NET vary in named-group syntax, lookbehind support, and Unicode semantics, so a pattern that passes here should still be re-tested in its target language. The tester also cannot protect you from catastrophic backtracking: a pattern with nested quantifiers, such as (a+)+ against a long non-matching string, can make the engine try an exponential number of paths and freeze the tab, which is a genuine denial-of-service risk if the same pattern runs on a server. Finally, your test text is processed entirely in the browser and never leaves the page, so it is safe to paste log excerpts and sample records, subject to your own data-handling rules.",
    ],
    example: {
      intro: "A date pattern with three capture groups, run with the global flag over a sentence containing two dates.",
      inputLabel: "Pattern and test text",
      input: "Pattern: (\\d{4})-(\\d{2})-(\\d{2})   Flags: g\nText: Deployed on 2026-11-29 and rolled back on 2026-11-30.",
      outputLabel: "Matches",
      output: "Match 1: 2026-11-29  (group 1: 2026, group 2: 11, group 3: 29)\nMatch 2: 2026-11-30  (group 1: 2026, group 2: 11, group 3: 30)",
      note: "The groups isolate year, month, and day so calling code can rebuild or reformat the date without splitting the string by hand.",
    },
    faqs: [
      {
        question: "Why doesn't my pattern match?",
        answer: "Start with the usual suspects: a special character such as a dot, star, or question mark that was meant literally and needs a backslash; a missing global flag when you expected several matches; or a greedy quantifier swallowing the text a later part of the pattern needed. The live highlighting shows precisely what did match, which usually reveals the problem faster than re-reading the pattern. Anchoring with ^ and $ during debugging also helps isolate whether the issue is at the edges.",
      },
      {
        question: "What do the flags do?",
        answer: "The g flag finds every match instead of stopping after the first. i makes the pattern case-insensitive. m changes ^ and $ to match at line boundaries as well as the start and end of the whole string. s allows the dot to match newline characters, which it normally skips, and u enables Unicode-aware matching so character classes and quantifiers handle characters outside the basic Latin range correctly.",
      },
      {
        question: "What is the difference between greedy and lazy quantifiers?",
        answer: "A greedy quantifier such as .* consumes as much text as possible and then gives characters back only if the rest of the pattern fails to match. A lazy quantifier, written with a trailing question mark such as .*?, consumes as little as possible and expands only as needed. On the text <b>one</b><b>two</b>, a greedy pattern wrapped in tags captures one</b><b>two, while the lazy version captures one, which is why laziness matters when extracting repeated elements.",
      },
      {
        question: "How do capture groups work?",
        answer: "Parentheses group part of a pattern and store the substring it matched, numbered from one in order of the opening parenthesis. Groups let you extract pieces, such as the year, month, and day from a date, and reference them in replacements as $1, $2, and so on. If you need grouping without capturing, for alternation or quantifiers, use a non-capturing group (?:...) so the numbering of the groups you care about stays stable.",
      },
      {
        question: "Why does my regex freeze or run extremely slowly?",
        answer: "The likely cause is catastrophic backtracking: nested quantifiers, such as (\\w+\\s?)* over a long string, let the engine retry an exponential number of combinations when the overall match ultimately fails. Simplify the pattern by making quantified groups mutually exclusive, replacing nested repetition with a single character class, or anchoring the match. If a pattern like this runs against untrusted input on a server, the freeze becomes a denial-of-service vulnerability, not just an inconvenience.",
      },
    ],
  },
  "sql-formatter": {
    details: [
      "Queries that come out of ORMs, application logs, and string concatenation usually arrive as one unreadable line. This formatter parses that line properly and lays it out clause by clause with consistent indentation, or runs the other way and minifies formatted SQL down to a single line. Four dialects are supported — PostgreSQL, MySQL, SQLite, and BigQuery — and choosing the right one matters, because each database quotes identifiers and writes placeholders differently. The audience is anyone who debugs, reviews, or optimises SQL written by someone else, or generated by something else.",
      "Under the surface this is a real parser, not a text substitution: the query is tokenised according to the selected dialect's rules, then re-emitted with each major clause — SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY, LIMIT — starting on its own line and the select list and conditions indented beneath it. Keyword casing is preserved from your input, so lowercase SQL stays lowercase and uppercase stays uppercase. Dialect awareness shows up in the details: PostgreSQL's dollar-quoted function bodies, MySQL's backtick-quoted identifiers, and BigQuery's backticked project and dataset names all survive the round trip. Minify mode takes a different route, stripping line and block comments and collapsing whitespace so the query fits cleanly inside application code or a JSON payload.",
      "The most common job is forensic: a slow query copied out of a monitoring dashboard becomes something you can actually reason about, join by join, once it is formatted. Reviewers use it to give pasted SQL a uniform shape before judging it, and developers minify when embedding a query in source code, where a twelve-line statement would sprawl. Formatting also exposes structure that a wall of text hides — a missing parenthesis or a misplaced AND usually becomes obvious once each condition sits on its own line.",
      "Two honest limits. The formatter understands syntax, not your database: it will happily format a query that references a column that does not exist, and it cannot warn you about a join that produces wrong results. And while parsing happens locally in your browser — significant, since real queries contain table names, schema details, and literal values you would not paste into a stranger's server — the formatted output is only as safe as where you paste it next. Nothing you enter is uploaded, stored, or logged by the page.",
    ],
    example: {
      intro: "A one-line aggregate query, formatted with the PostgreSQL dialect selected:",
      inputLabel: "Input SQL",
      input: "select u.name, count(o.id) as orders from users u left join orders o on o.user_id = u.id group by u.name having count(o.id) > 1;",
      outputLabel: "Formatted SQL",
      output: "select\n  u.name,\n  count(o.id) as orders\nfrom\n  users u\n  left join orders o on o.user_id = u.id\ngroup by\n  u.name\nhaving\n  count(o.id) > 1;",
      note: "The example shows the join, grouping, and having clause each moved onto their own lines, with the original lowercase keyword style preserved.",
    },
    faqs: [
      {
        question: "Which SQL dialects are supported?",
        answer: "PostgreSQL, MySQL, SQLite, and BigQuery. Pick the one your database actually runs: the parser applies that dialect's quoting and syntax rules, so a query formatted as MySQL may be laid out slightly differently — and occasionally rejected — when parsed as PostgreSQL.",
      },
      {
        question: "What's the difference between Format and Minify?",
        answer: "Format expands the query across lines with indentation so a human can follow its structure. Minify removes comments and collapses the query to one line with minimal whitespace, which is what you want when embedding SQL in code, config, or an API payload.",
      },
      {
        question: "Will formatting change what my query does?",
        answer: "No. Formatting alters only whitespace and line breaks, which SQL ignores, and minifying additionally removes comments. The tokens, their order, and your keyword casing all pass through unchanged, so the formatted query returns exactly what the original returned.",
      },
      {
        question: "Does it check my query for errors?",
        answer: "It catches syntax errors — if the parser cannot make sense of the statement, formatting fails rather than producing mangled output. It cannot catch semantic errors such as misspelled column names or wrong join logic, because it never sees your schema.",
      },
      {
        question: "Why did my keywords stay lowercase?",
        answer: "The formatter preserves the casing you typed instead of imposing a house style. If you want uppercase keywords in the output, write them uppercase in the input; many teams keep a lowercase convention deliberately, and the tool respects whichever you use.",
      },
    ],
  },
  "svg-optimizer": {
    details: [
      "Paste SVG markup, or load an .svg file, and this optimizer strips the material that design tools leave behind: comments, metadata blocks, editor-specific namespaces and attributes, and redundant whitespace. It reports the byte counts before and after so the saving is a number rather than a promise, and the result can be copied or downloaded. The users are front-end developers shipping icons and illustrations exported from Figma, Illustrator, or Inkscape, where a simple logo routinely arrives wrapped in several times its weight in editor bookkeeping.",
      "The cleanup runs as a series of conservative text passes rather than a re-drawing of the image. XML comments are deleted. Whole <metadata> elements — where editors stash RDF descriptions and edit history — are removed. Namespace declarations for Inkscape, Sodipodi, Dublin Core, Creative Commons, and RDF are dropped, along with the inkscape: and sodipodi: attributes they qualify, which record layer names, guides, and window state no browser renders. Finally, whitespace between tags is collapsed and repeated spaces inside tags are squeezed to one. Everything that determines the rendered image — path data, shapes, fills, transforms, the viewBox — passes through byte for byte. The output is your file minus its scaffolding, never a reinterpretation of your artwork.",
      "The jobs it suits are the ones that recur weekly. An icon set exported from Inkscape gets cleaned once before being committed, instead of carrying metadata into the repository forever. An SVG destined to be inlined into HTML benefits doubly, because its bytes are then shipped inside every page that uses it. A traced logo headed for a sprite sheet or the favicon generator starts from a leaner source. When a page-weight audit flags images, running the worst offenders through here separates artwork weight from export bloat in a minute.",
      "Be clear about what this pass cannot do. It does not rewrite path data, merge shapes, shorten IDs, or round coordinate precision, the heavier optimizations a full build-time tool such as SVGO performs, so an SVG whose weight lives in thousands of path nodes — a traced photograph, typically — will stay heavy here. Files using animation, scripting, or editor-specific features deserve a visual check afterward, as with any optimizer. Your artwork is processed locally in the browser and never uploaded, which matters when the file is an unreleased logo or a client's brand asset.",
    ],
    example: {
      intro: "A small check-mark icon as exported from Inkscape, carrying a comment, a metadata block, an editor namespace, and a layer label. The geometry is three attributes' worth of path; everything else is export residue.",
      inputLabel: "Original SVG",
      input: "<svg xmlns=\"http://www.w3.org/2000/svg\" xmlns:inkscape=\"http://www.inkscape.org/namespaces/inkscape\" viewBox=\"0 0 24 24\">\n  <!-- Exported from Inkscape -->\n  <metadata>Created with Inkscape</metadata>\n  <path inkscape:label=\"check\" d=\"M4 12l5 5L20 6\" fill=\"none\" stroke=\"green\" stroke-width=\"2\"/>\n</svg>",
      outputLabel: "Optimized SVG",
      output: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><path d=\"M4 12l5 5L20 6\" fill=\"none\" stroke=\"green\" stroke-width=\"2\"/></svg>",
      note: "The rendered icon is identical — only the comment, metadata, editor namespace, layer attribute, and indentation were removed.",
    },
    faqs: [
      {
        question: "Why are my exported SVGs so large?",
        answer: "Design tools write files for editing, not for shipping. They embed metadata blocks describing the document, namespace declarations and attributes recording layers and guides, comments, and generous indentation, all of which browsers ignore but faithfully download. On a small icon that overhead can exceed the artwork itself; on larger exports it commonly accounts for a third or more of the file.",
      },
      {
        question: "Will optimization change how my SVG looks?",
        answer: "It should not: the passes remove only data that plays no part in rendering, and the drawing instructions are left untouched. The sensible habit is still to eyeball the result before shipping, particularly for files with animation, interactivity, or unusual editor features, since those sit closest to the material being stripped.",
      },
      {
        question: "How is this different from SVGO?",
        answer: "SVGO is a plugin pipeline that can also rewrite path data, convert shapes to paths, minify IDs, and round coordinates, achieving deeper compression at the cost of more settings and more ways to alter a file. This optimizer performs one safe pass aimed at editor cruft and whitespace. Use SVGO in your build for maximum reduction; use this for a quick, predictable cleanup of a single file.",
      },
      {
        question: "Should I still gzip SVGs after optimizing?",
        answer: "Yes — the two techniques stack rather than overlap. Optimization deletes redundant content outright; gzip then compresses the text that remains, and SVG markup compresses well because tags and attributes repeat. An optimized and gzipped SVG typically weighs a small fraction of the raw export it started as.",
      },
      {
        question: "Can it shrink an SVG with an embedded image?",
        answer: "Only at the margins. An SVG that embeds a raster image carries that image as base64 text inside the markup, and this optimizer leaves the encoded data alone, so the bulk of such a file is untouchable here. Compress or resize the embedded image itself, or keep it as an external file, to make a real difference.",
      },
    ],
  },
  "svg-to-component": {
    details: [
      "Icons delivered as SVG files become far more useful once they live in a codebase as components: they inherit the text color around them, resize from props, and ship inside the JavaScript bundle instead of as separate requests. This tool performs that conversion, taking raw SVG markup — pasted directly or loaded from an .svg file — and emitting either a typed TypeScript React component or a Vue single-file component with a name you choose. It is aimed at front-end developers turning design exports into an icon set, and at design-system maintainers who convert the same artwork repeatedly and want it done identically.",
      "The conversion is a careful rewrite, not a wrapper: the XML prolog and comments are stripped first. Then every attribute is passed through a mapping table: class becomes className, stroke-width becomes strokeWidth, fill-rule becomes fillRule, xlink:href becomes xlinkHref, and any other hyphenated attribute is camelCased by rule, because JSX rejects hyphenated names outside data- and aria- attributes. With the size option enabled — it is on by default — width and height are removed from the root element, and the React output wraps the markup in a function component typed with SVGProps<SVGSVGElement>, spreading {...props} onto the svg element so callers can pass className, size, or event handlers. The Vue target instead places the cleaned markup in a template block with a script setup stub.",
      "The standard use is an afternoon with a Figma export: paste each icon, name it, and drop the components into an icons folder, after which <SearchIcon className=\"h-5 w-5\" /> just works and recolors with the surrounding text through currentColor. Teams also use it to rescue one-off SVGs buried in old markup, converting them into components that match the rest of the system. For artwork with many paths, running the markup through an SVG optimizer first keeps the generated component lean.",
      "Conversion is not optimisation, nor magic about semantics: path data passes through untouched, an embedded <style> block is not translated into anything a component can use, and titles or aria labels remain your job to add. The component also inherits whatever the source file contained, including editor cruft the mapping does not recognise. What it does guarantee is process privacy — markup is rewritten by script in your browser, so unreleased brand artwork or client logos are never uploaded.",
    ],
    example: {
      intro: "A typical 24px search icon exported from a design tool, converted with the default strip-size option on:",
      inputLabel: "Input SVG",
      input: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"m21 21-4.3-4.3\"/></svg>",
      outputLabel: "React component",
      output: "import type { SVGProps } from \"react\";\n\nexport function Icon(props: SVGProps<SVGSVGElement>) {\n  return (\n    <svg {...props} xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" strokeWidth=\"2\"><circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"m21 21-4.3-4.3\"/></svg>\n  );\n}",
      note: "The example shows width and height stripped, stroke-width camelCased to strokeWidth, and props spread onto the svg element so the icon sizes and recolors from its parent.",
    },
    faqs: [
      {
        question: "Why do attribute names change?",
        answer: "JSX does not accept hyphenated attribute names, so stroke-width must become strokeWidth and class must become className or the component will not compile. The converter applies the standard SVG-to-JSX mapping automatically, including the xlink attributes older exports still carry.",
      },
      {
        question: "Should I strip width and height?",
        answer: "Usually, yes. Without fixed dimensions, the component takes its size from props or CSS at each call site, so one icon serves a toolbar at 16px and an empty state at 48px. Keep them only when the artwork must always render at one exact size.",
      },
      {
        question: "Does it work with SVGs from Figma or Illustrator?",
        answer: "Yes — paste the exported markup straight in. The XML prolog and editor comments are removed during conversion; if the export is heavy with groups and decimal-heavy paths, run it through the SVG Optimizer first so the component you commit stays small.",
      },
      {
        question: "How does the Vue output differ?",
        answer: "Vue templates use ordinary HTML-style attributes, so the markup needs far less rewriting: it is placed inside a <template> block with a script setup section, and you pass class, width, or style where you use it. The React output is the one that needs the full JSX attribute mapping and the SVGProps typing.",
      },
      {
        question: "Can the component change color with my theme?",
        answer: "If the source SVG uses stroke=\"currentColor\" or fill=\"currentColor\" — as most icon sets do — the converted component inherits the CSS color of wherever it is placed, with no extra work. Hard-coded hex colors in the source stay hard-coded; change them to currentColor in the markup before converting if you want theming.",
      },
    ],
  },
  "tailwind-css-converter": {
    details: [
      "Moving between plain CSS and Tailwind usually means looking up utility names one declaration at a time. This converter takes a block of common CSS declarations — display, spacing, typography, color, border radius — and returns the equivalent Tailwind classes, or runs it in reverse, expanding a string of utilities back into the CSS they produce. It serves developers migrating components into a Tailwind project, developers reading compiled output who think in CSS rather than class names, and anyone learning the framework by seeing the two vocabularies side by side.",
      "The spacing properties are handled by table: Tailwind's scale is built on 4px steps, so padding: 16px becomes p-4 and margin-top: 8px becomes mt-2, and rem values are first converted at a 16px root size. A value that falls between steps, such as 13px, cannot be rounded without changing the design, so it is emitted as an arbitrary value, mt-[13px], which Tailwind accepts natively. Font sizes resolve to the named scale (20px is text-xl) with the same arbitrary-value fallback, and hex colors become text-[#2563eb] or bg-[#2563eb] — a hex value records nothing about which named palette color its author intended, so the converter preserves the exact color rather than guessing a near match. Anything it cannot translate is collected and listed as unconverted instead of being dropped.",
      "The migration workflow is where it earns its place: paste a legacy component's declarations, copy the converted classes, then work through the short unconverted list by hand, knowing precisely which properties still need attention. In reverse, it helps when a teammate's class string — flex items-center gap-3 p-4 — needs to become CSS for an email template, a CMS field, or a non-Tailwind codebase. It doubles as a study aid: converting CSS you already understand teaches utility names faster than reading the documentation cover to cover.",
      "Coverage is a deliberate boundary, not an oversight. Gradients, transforms, animations, custom properties, pseudo-classes such as :hover, and shorthand properties with mixed values sit outside it, and your project's custom theme — extended colors, fonts, or spacing — is invisible to the converter, which works from Tailwind's default theme. Treat the output as an accurate first pass, not a finished migration. And since pasted stylesheets can contain internal design tokens or unreleased styling, it matters that conversion happens entirely in your browser; what you paste is never transmitted or retained.",
    ],
    example: {
      intro: "A small card style written in plain CSS converts to a single line of utilities:",
      inputLabel: "Input CSS",
      input: "display: flex;\nalign-items: center;\ngap: 12px;\npadding: 16px;\nmargin-top: 8px;\nfont-size: 20px;\nfont-weight: 700;\nborder-radius: 8px;\ncolor: #2563eb;",
      outputLabel: "Tailwind classes",
      output: "flex items-center gap-3 p-4 mt-2 text-xl font-bold rounded-lg text-[#2563eb]",
      note: "The example shows spacing landing on the 4px scale, the font size resolving to a named step, and the hex color preserved as an arbitrary value.",
    },
    faqs: [
      {
        question: "Why isn't my whole stylesheet converted?",
        answer: "The converter covers the common properties — layout, spacing, typography, color, and radius — and reports everything else as unconverted rather than guessing. Selectors, media queries, and pseudo-classes have no direct class equivalent, so a full stylesheet needs this pass plus manual work on the listed remainder.",
      },
      {
        question: "How are pixel values mapped to the spacing scale?",
        answer: "Tailwind's spacing scale advances in 4px units, so 16px becomes 4, 8px becomes 2, and 12px becomes 3. Values that fall between steps are emitted as arbitrary values like mt-[13px], preserving your exact measurement instead of rounding it to a neighbour.",
      },
      {
        question: "Why did my color become text-[#2563eb] instead of text-blue-600?",
        answer: "A hex code does not record which named color its author had in mind, and the nearest palette entry is rarely an exact match — #2563eb happens to be blue-600's value, but most hexes sit between palette steps. The arbitrary value guarantees the rendered color is identical to your CSS.",
      },
      {
        question: "Does it understand rem values?",
        answer: "Yes. Spacing written in rem is converted to pixels at the standard 16px root size and then mapped onto the scale, so padding: 1rem becomes p-4. If your project sets a non-standard root font size, check rem-based results against your own base.",
      },
      {
        question: "Does the Tailwind-to-CSS output match what Tailwind compiles?",
        answer: "For the covered utilities, yes — the values come from Tailwind's default theme, so p-4 expands to padding: 1rem exactly as the framework emits it. Utilities from plugins or your custom theme cannot be expanded, and those are listed as unconverted.",
      },
    ],
  },
  "url-base64": {
    details: [
      "The URL & Base64 tool works in both directions on the two encodings web developers reach for daily. In URL mode it percent-encodes text for safe use inside links and query strings, and decodes it back. In Base64 mode it encodes text into Base64 and decodes Base64 strings back to the original. It suits anyone who has copied an opaque parameter out of a URL or wondered what a Base64 blob in a config file actually says.",
      "The two modes follow different specifications. Percent-encoding, defined by RFC 3986, replaces reserved characters such as ampersand, equals, question mark, and hash, plus any non-ASCII bytes, with a percent sign followed by two hexadecimal digits taken from the character's UTF-8 bytes; a space becomes %20. Base64, from RFC 4648, works on bytes directly: it groups the input into three-byte blocks and represents each block as four characters from a 64-character alphabet, padding the final block with equals signs. A URL-safe variant of Base64 swaps the plus and slash characters for hyphen and underscore so the result can travel in URLs and filenames; JWTs use that variant. Before text is Base64-encoded it is converted to its UTF-8 bytes, so accented characters and emoji survive the round trip intact.",
      "Concrete uses include encoding a search phrase or a redirect target before appending it to a URL, decoding the parameters of a link pasted from an email or a log to see where it really points, preparing a Basic authentication value, which is simply Base64 of username:password, and inspecting Base64 strings found in environment variables, data URIs, and API responses. The decoder direction earns its keep during debugging, when values that were encoded two or three layers deep need to be unwound one step at a time.",
      "Keep the security model straight: neither encoding is encryption. Base64 output can be decoded by anyone in milliseconds, so it must never be used to hide passwords or secrets, and percent-encoding a value does not make an untrusted URL safe to visit. Base64 also inflates size by roughly a third, which matters for large payloads. A subtler pitfall is double encoding, where an already-encoded value is encoded again and percent signs multiply; decode once and check whether the result still contains % sequences before decoding further. The conversions themselves run locally in your browser tab, and the strings you paste are never sent anywhere.",
    ],
    example: {
      intro: "A short greeting encoded as standard Base64, the form used in data URIs, email (MIME), and configuration values.",
      inputLabel: "Input (plain text)",
      input: "Hello, Byte-Kit!",
      outputLabel: "Output (Base64)",
      output: "SGVsbG8sIEJ5dGUtS2l0IQ==",
      note: "The trailing == is padding that brings the output length to a multiple of four characters; the same text percent-encoded for a URL would read Hello%2C%20Byte-Kit%21.",
    },
    faqs: [
      {
        question: "When do I need URL encoding?",
        answer: "Whenever a value containing reserved characters is placed inside a URL, most often in the query string. An unencoded ampersand splits parameters, a question mark starts a new query, and a hash truncates the URL at the fragment. Encoding turns those characters into percent sequences so the receiving server reads the value as data rather than structure. Form submissions and URL-building code do this automatically; you need it manually when constructing links by hand.",
      },
      {
        question: "Why did my Base64 decode fail?",
        answer: "Decoding usually fails for one of three reasons: the padding was stripped, so the length is no longer a multiple of four; the string uses the URL-safe alphabet, with hyphens and underscores where standard Base64 expects plus and slash; or stray whitespace and line breaks crept in during copying. Re-adding equals signs to restore the length, converting from the URL-safe variant, or trimming whitespace fixes most cases.",
      },
      {
        question: "Is Base64 a form of encryption?",
        answer: "No. Base64 is a reversible encoding with a published alphabet and no key; anyone can decode it instantly with free tools, including this one. It exists to carry binary data through text-only channels such as email and JSON, not to protect it. If a value must stay secret in transit or storage, use TLS for transport and a real encryption algorithm for storage.",
      },
      {
        question: "What is URL-safe Base64 and where is it used?",
        answer: "Standard Base64 output can contain plus and slash characters, both of which have special meaning in URLs. The URL-safe variant replaces them with hyphen and underscore and often omits padding. It is used in JSON Web Tokens, in URL parameters carrying encoded state, and in generated file names and IDs that need to survive being pasted into links.",
      },
      {
        question: "Why is Base64 output about a third longer than the input?",
        answer: "Base64 encodes three bytes of input as four characters, because each character carries only six bits of information instead of eight. Four thirds is the fixed ratio, so a 300 KB image becomes roughly 400 KB as Base64, before any line breaks a MIME encoder adds. That overhead is the price of representing arbitrary bytes using only printable ASCII characters.",
      },
    ],
  },
};
