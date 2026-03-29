const escapeHtml = (value) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");

const list = (items, className = "stack-list") =>
  `<ul class="${className}">${items.map((item) => `<li>${item}</li>`).join("")}</ul>`;

const ordered = (items) =>
  `<ol class="numbered-list">${items.map((item) => `<li>${item}</li>`).join("")}</ol>`;

const paragraphs = (items) => items.map((item) => `<p>${item}</p>`).join("");

const chips = (items) =>
  `<div class="topic-meta">${items.map((item) => `<span class="topic-chip">${item}</span>`).join("")}</div>`;

const comparisonTable = (comparison) => {
  if (!comparison) return "";

  return `
    <div class="table-wrap">
      <table class="compare-table">
        <thead>
          <tr>${comparison.headers.map((header) => `<th>${header}</th>`).join("")}</tr>
        </thead>
        <tbody>
          ${comparison.rows
            .map(
              (row) => `
                <tr>
                  ${row.map((cell) => `<td>${cell}</td>`).join("")}
                </tr>
              `
            )
            .join("")}
        </tbody>
      </table>
    </div>
  `;
};

const codeBlock = ({ title, note, code, walkthrough, output }) => `
  <article class="code-block">
    <header>
      <span>${title}</span>
      <span>${note}</span>
    </header>
    <pre><code>${escapeHtml(code)}</code></pre>
    <div class="code-walkthrough">
      ${walkthrough ? list(walkthrough) : ""}
      ${output ? `<p><strong>Expected result:</strong> ${output}</p>` : ""}
    </div>
  </article>
`;

const exampleCard = (example) => `
  <article class="utility-panel">
    <h3>${example.title}</h3>
    ${codeBlock({
      title: example.title,
      note: example.note || "Runnable example",
      code: example.code,
      walkthrough: example.walkthrough,
      output: example.output,
    })}
  </article>
`;

const mistakeCards = (mistakes) =>
  mistakes.length
    ? `
      <section class="mistake-grid">
        ${mistakes
          .map(
            (mistake) => `
              <article class="mistake-card">
                <strong>❌ Mistake:</strong>
                <p>${mistake.wrong}</p>
                <strong>✅ Fix:</strong>
                <p>${mistake.fix}</p>
                <strong>💬 Why:</strong>
                <p>${mistake.why}</p>
              </article>
            `
          )
          .join("")}
      </section>
    `
    : "";

const topicTemplate = (topic) => `
  <details class="topic-accordion searchable" data-search="${[
    topic.label,
    topic.name,
    topic.category,
    ...topic.prerequisites,
  ].join(" ")}">
    <summary>
      <span class="topic-index">${topic.shortLabel}</span>
      <span>
        <span class="topic-title">${topic.label}: ${topic.name}</span>
        <span class="topic-summary">${topic.category} | Prerequisites: ${topic.prerequisites.join(", ")}</span>
      </span>
      <span class="topic-arrow">+</span>
    </summary>
    <div class="topic-body">
      ${chips([
        `Category: ${topic.category}`,
        `Prerequisites: ${topic.prerequisites.join(" • ")}`,
        topic.memoryHook,
      ])}
      <div class="subsection-grid">
        <section class="subsection-card">
          <h4>1. Why This Topic Matters</h4>
          ${list(topic.why)}
        </section>
        <section class="subsection-card">
          <h4>2. Explain Like I&apos;m 5</h4>
          ${paragraphs([topic.eli5])}
        </section>
        <section class="subsection-card">
          <h4>3. Formal Definition</h4>
          ${paragraphs([topic.formal])}
        </section>
        <section class="subsection-card">
          <h4>4. Under the Hood</h4>
          ${ordered(topic.underTheHood)}
        </section>
        <section class="subsection-card">
          <h4>5. Core Terminology</h4>
          ${list(topic.terminology, "term-list")}
        </section>
        <section class="subsection-card">
          <h4>6. In-Depth Foundation</h4>
          ${paragraphs(topic.foundation)}
        </section>
        <section class="subsection-card">
          <h4>7. Syntax and Structure</h4>
          ${topic.syntax ? codeBlock(topic.syntax) : "<p>No special syntax block applies here, so focus on the mental model and usage patterns.</p>"}
        </section>
        <section class="subsection-card">
          <h4>11. Common Mistakes and Gotchas</h4>
          ${mistakeCards(topic.mistakes)}
        </section>
        <section class="subsection-card">
          <h4>12. Debugging Mindset</h4>
          ${ordered(topic.debugging)}
        </section>
        <section class="subsection-card">
          <h4>13. Comparison Table</h4>
          ${comparisonTable(topic.comparison) || "<p>This concept is best understood together with the surrounding CSS systems covered elsewhere in the hub.</p>"}
        </section>
        <section class="subsection-card">
          <h4>14. How This Connects</h4>
          ${list(topic.connections)}
        </section>
        <section class="subsection-card">
          <h4>15. Best Practices and Pro Tips</h4>
          ${list(topic.bestPractices, "check-list")}
        </section>
        <section class="subsection-card">
          <h4>16. Memory Hook</h4>
          ${paragraphs([topic.memoryHook])}
        </section>
        <section class="subsection-card">
          <h4>17. Practical Usage Scenarios</h4>
          ${list(topic.scenarios)}
        </section>
        <section class="subsection-card">
          <h4>18. Mini Summary</h4>
          ${paragraphs(topic.summary)}
        </section>
        <section class="subsection-card">
          <h4>19. Quick Check Questions</h4>
          ${ordered(topic.quickCheck)}
        </section>
      </div>
      <section class="utility-panel">
        <h3>8-10. Worked Examples</h3>
        <div class="project-grid">
          ${topic.examples.map(exampleCard).join("")}
        </div>
      </section>
    </div>
  </details>
`;

const foundationTopic = {
  shortLabel: "F0",
  label: "Topic 0.0",
  name: "The CSS Pipeline, Rule Anatomy, and Stylesheet Linking",
  category: "Fundamental",
  prerequisites: ["HTML structure", "Basic file paths"],
  why: [
    "Every other topic in sections 6-10 depends on knowing what CSS is, how the browser reads it, and how HTML and CSS connect.",
    "If stylesheet linking or rule syntax is fuzzy, later problems with selectors, box model, and Flexbox feel random instead of logical.",
    "Professionals constantly debug missing styles, wrong file paths, and malformed declarations, so this foundation pays off immediately.",
  ],
  eli5:
    "HTML is the skeleton of a toy robot. CSS is the paint, clothes, stickers, and shape adjustments that make the robot actually look cool. If the paint bucket never reaches the robot, nothing changes.",
  formal:
    "CSS is a stylesheet language that describes the presentation of structured documents such as HTML by matching selectors to elements and applying declaration blocks composed of property-value pairs.",
  underTheHood: [
    "The browser parses HTML into a DOM tree.",
    "It requests linked CSS files referenced from the document head.",
    "It parses CSS into rules made of selectors and declarations.",
    "For each element, the browser checks which selectors match it.",
    "Matched declarations are resolved through the cascade, specificity, inheritance, and source order.",
    "The final computed styles are used during layout and paint to draw the page.",
  ],
  terminology: [
    "<strong>Selector</strong> -> The targeting part of a CSS rule.",
    "<strong>Declaration</strong> -> One property-value instruction such as <code>color: tomato;</code>.",
    "<strong>Property</strong> -> The style feature being set, like <code>font-size</code>.",
    "<strong>Value</strong> -> The chosen setting for that property, like <code>32px</code>.",
    "<strong>Stylesheet</strong> -> A CSS file containing many rules.",
    "<strong>Computed style</strong> -> The final style the browser decides an element gets.",
  ],
  foundation: [
    "The first CSS section teaches two things at once: the language itself and the browser workflow for loading it. Beginners often mix those up.",
    "A CSS rule is not magic. It is just an instruction that says, 'when an element matches this selector, apply these declarations.'",
    "Most early CSS bugs come from only three places: the file is not linked, the selector does not match, or the declaration is malformed.",
    "This is also the place to lock in the habit that CSS is separate from HTML structure. HTML says what something is. CSS says how it should look.",
  ],
  syntax: {
    title: "Minimal external stylesheet setup",
    note: "HTML file + linked CSS file",
    code: `<!-- index.html -->
<head>
  <link rel="stylesheet" href="styles.css">
</head>

<!-- styles.css -->
h1 {
  color: teal;
  font-size: 48px;
}`,
    walkthrough: [
      "The <code>link</code> element tells the browser where the stylesheet lives.",
      "The selector <code>h1</code> targets every heading one element on the page.",
      "The declaration block opens with <code>{</code> and closes with <code>}</code>.",
      "Each declaration ends with a semicolon so the browser can separate one instruction from the next.",
    ],
    output: "Any <code>h1</code> on the page becomes teal and larger.",
  },
  examples: [
    {
      title: "Example 1 — Inline style block for a tiny demo",
      code: `<!doctype html>
<html lang="en">
  <head>
    <style>
      p {
        color: purple;
      }
    </style>
  </head>
  <body>
    <p>Hello CSS</p>
  </body>
</html>`,
      walkthrough: [
        "This works because the browser reads the style block in the head before painting the paragraph.",
        "Inline style blocks are useful for tiny experiments, but external files scale much better.",
      ],
      output: "The paragraph renders in purple.",
    },
    {
      title: "Example 2 — External stylesheet",
      code: `<!-- index.html -->
<h1>Studio Log</h1>
<p>Design notes go here.</p>

<!-- styles.css -->
body {
  background-color: #10131a;
  color: #f4f0e8;
}`,
      walkthrough: [
        "The HTML stays clean and structural.",
        "The CSS file controls the page surface and text color.",
        "This separation is what you want in real projects.",
      ],
      output: "The page gets a dark background and light text.",
    },
    {
      title: "Example 3 — Broken stylesheet path",
      code: `<!-- index.html -->
<link rel="stylesheet" href="style.css">

<!-- actual file on disk -->
styles.css`,
      walkthrough: [
        "The browser looks for <code>style.css</code> because that is what the link says.",
        "If the actual file is named <code>styles.css</code>, nothing loads.",
        "This creates the classic 'my CSS is not working' beginner bug.",
      ],
      output: "No styles apply until the file path is corrected.",
    },
  ],
  mistakes: [
    {
      wrong: "Forgetting to link the stylesheet at all.",
      fix: "Add a correct <code>&lt;link rel=\"stylesheet\" href=\"...\"&gt;</code> in the head.",
      why: "The browser cannot apply CSS it never received.",
    },
    {
      wrong: "Leaving out semicolons in a multi-declaration block and then wondering why later rules misbehave.",
      fix: "End each declaration with a semicolon, even when a browser could technically recover.",
      why: "It keeps parsing predictable and avoids silent mistakes.",
    },
  ],
  debugging: [
    "Open DevTools and confirm the stylesheet request succeeds in the Network panel.",
    "Inspect the element and see whether the rule appears at all in the Styles panel.",
    "If the rule appears but is crossed out, the problem is no longer linking; it is cascade or selector logic.",
    "If the rule never appears, check the file path and selector match first.",
  ],
  comparison: {
    headers: ["Approach", "Best use", "Tradeoff"],
    rows: [
      ["Inline styles", "One-off quick tests", "Hard to maintain and easy to overuse"],
      ["Style blocks", "Tiny pages or demos", "Less reusable across files"],
      ["External stylesheets", "Real projects and multi-page sites", "Requires correct file linking"],
    ],
  },
  connections: [
    "Color, text, selectors, and Flexbox are all just later applications of the same rule anatomy.",
    "Specificity and the cascade only make sense once you understand that multiple rules can target one element.",
    "Media queries are also CSS rules; they simply run conditionally.",
  ],
  bestPractices: [
    "Prefer external stylesheets for anything beyond the smallest demo.",
    "Keep selectors honest and declarations neatly formatted.",
    "Use descriptive file names such as <code>layout.css</code> or <code>components.css</code> when a project grows.",
    "Treat DevTools as part of your CSS workflow, not as a last resort.",
  ],
  memoryHook: "Match, then paint.",
  scenarios: [
    "A new project starts with HTML and one linked stylesheet.",
    "A teammate says the page looks unstyled; you verify whether the CSS file actually loaded.",
    "You split a large stylesheet into smaller files and need clean linking discipline.",
  ],
  summary: [
    "CSS works by matching selectors to HTML elements and applying property-value declarations.",
    "The browser must successfully load the stylesheet before any of those rules matter.",
    "If you can diagnose linking, matching, and parsing, you can solve most beginner CSS failures quickly.",
  ],
  quickCheck: [
    "What are the two main pieces of a CSS rule?",
    "Why is an external stylesheet usually better than lots of inline styles?",
    "If your CSS seems ignored, what should you verify first?",
  ],
};

const coreTopics = [
  {
    shortLabel: "1.1",
    label: "Topic 1.1",
    name: "CSS Syntax, Declaration Blocks, and File Inclusion",
    category: "Fundamental",
    prerequisites: ["HTML head", "The CSS pipeline"],
    why: [
      "This is the actual grammar of CSS. If the grammar is shaky, every later property feels harder than it should.",
      "File inclusion is how projects move from toy pages to real maintainable structure.",
      "Without syntax confidence, beginners misdiagnose simple typos as mysterious browser bugs.",
    ],
    eli5:
      "A CSS rule is like writing a mailing label and a list of instructions. First you say who the package is for, then you write what should happen to it.",
    formal:
      "A CSS rule consists of a selector followed by a declaration block enclosed in braces, where each declaration is a property followed by a colon, a value, and usually a terminating semicolon.",
    underTheHood: [
      "The browser tokenizes the CSS text into selectors, properties, values, and punctuation.",
      "Selectors are stored as match patterns.",
      "Declarations are stored as style instructions attached to those patterns.",
      "Malformed declarations may be skipped, but valid declarations later in the file can still survive.",
      "This is why one typo does not always destroy the entire stylesheet.",
    ],
    terminology: [
      "<strong>Rule set</strong> -> Another name for a selector plus its declarations.",
      "<strong>Colon</strong> -> Separates property from value.",
      "<strong>Semicolon</strong> -> Separates declarations from one another.",
      "<strong>Brace</strong> -> Marks the start or end of a declaration block.",
      "<strong>href</strong> -> The file path used by the HTML link element.",
    ],
    foundation: [
      "The course explicitly pauses for semicolons because CSS is forgiving enough to confuse people. A missing semicolon may appear harmless until it swallows the next declaration.",
      "It also emphasizes correct inclusion because CSS that is not loaded is effectively nonexistent.",
      "A beginner-friendly debugging order is: did the CSS file load, did the selector match, did the declaration parse, and then did the cascade choose something else?",
    ],
    syntax: {
      title: "Rule anatomy labeled",
      note: "Selector → declarations",
      code: `h2 {
  color: #1d3557;
  margin-bottom: 16px;
}`,
      walkthrough: [
        "<code>h2</code> is the selector.",
        "The braces wrap the declaration block.",
        "<code>color</code> and <code>margin-bottom</code> are properties.",
        "<code>#1d3557</code> and <code>16px</code> are the chosen values.",
      ],
      output: "All <code>h2</code> elements get the configured color and margin.",
    },
    examples: [
      {
        title: "Example 1 — One rule, one property",
        code: `button {
  background-color: tomato;
}`,
        walkthrough: [
          "This targets every button element.",
          "Only the background changes because there is only one declaration.",
        ],
        output: "Every button gets a tomato background.",
      },
      {
        title: "Example 2 — Multiple declarations in one block",
        code: `body {
  background-color: #0f172a;
  color: #f8fafc;
  font-family: Arial, sans-serif;
}`,
        walkthrough: [
          "The same selector can apply many declarations at once.",
          "This is common for large foundation rules such as <code>body</code>.",
        ],
        output: "The page gets a dark surface, light text, and a fallback font stack.",
      },
      {
        title: "Example 3 — Missing semicolon gotcha",
        code: `p {
  color: coral
  font-size: 20px;
}`,
        walkthrough: [
          "The missing semicolon after <code>coral</code> can confuse the parser.",
          "Browsers recover differently depending on the exact text, so this is a needless risk.",
        ],
        output: "Behavior becomes unpredictable enough that the safer answer is: add the semicolon.",
      },
    ],
    mistakes: [
      {
        wrong: "Putting CSS declarations directly in HTML without a <code>style</code> attribute or stylesheet.",
        fix: "Place declarations in a style block, external stylesheet, or proper inline style attribute.",
        why: "CSS syntax only works in CSS contexts.",
      },
      {
        wrong: "Treating file paths casually.",
        fix: "Check exact spelling, capitalization, nesting, and relative path depth.",
        why: "The browser cannot guess the intended file.",
      },
    ],
    debugging: [
      "Validate the file path first.",
      "Then check for obvious punctuation mistakes like missing braces or semicolons.",
      "Inspect whether the rule appears in DevTools.",
      "If it does appear, move on to selector matching and cascade logic.",
    ],
    comparison: {
      headers: ["Problem", "Likely cause", "First fix"],
      rows: [
        ["No styles anywhere", "Missing or broken stylesheet link", "Check the <code>href</code> path"],
        ["Only one declaration fails", "Syntax error in that block", "Check punctuation around the property"],
        ["Rule appears but is ignored", "Cascade or specificity issue", "Inspect competing selectors"],
      ],
    },
    connections: [
      "Selectors become the star of the next section, but syntax is the stage they stand on.",
      "Text properties, colors, and box model all reuse this exact declaration structure.",
    ],
    bestPractices: [
      "Format one declaration per line in teaching projects.",
      "Keep stylesheet links near the end of the head for readability.",
      "Use consistent indentation so braces are easy to scan.",
    ],
    memoryHook: "Select, declare, terminate.",
    scenarios: [
      "You start a new landing page and need the first base rules quickly.",
      "You inherit a messy file and need to spot malformed CSS blocks.",
      "You split styles across files and check whether the browser is loading the right one.",
    ],
    summary: [
      "CSS syntax is simple, but it rewards precision.",
      "Once you understand selector + declaration block + punctuation, new properties stop feeling intimidating.",
    ],
    quickCheck: [
      "What is the job of the selector in a CSS rule?",
      "Why is a missing semicolon especially risky in multi-declaration blocks?",
      "What does the <code>href</code> on a stylesheet link actually control?",
    ],
  },
  {
    shortLabel: "1.2",
    label: "Topic 1.2",
    name: "Colors, Backgrounds, RGB, Hex, and Alpha Channels",
    category: "Fundamental",
    prerequisites: ["CSS syntax"],
    why: [
      "Color is one of the first visible powers CSS gives you, and it shows up in text, borders, fills, overlays, and backgrounds.",
      "Modern interfaces rely on multiple color systems, not just named colors.",
      "Without alpha channels and background thinking, designs often feel flat or visually heavy.",
    ],
    eli5:
      "Color systems are just different ways of telling the browser which paint bucket to use. Some use names, some use numbers, and some also tell the browser how see-through the paint should be.",
    formal:
      "CSS color values can be expressed using keywords, hexadecimal notation, functional notations such as rgb(), rgba(), or hsl(), and can be applied to properties like color, background-color, border-color, and shadows.",
    underTheHood: [
      "The browser parses the supplied color value into numeric color channels.",
      "Those channels are stored in a normalized internal color model.",
      "When the page paints, those values are blended into the final pixels.",
      "If alpha transparency is used, the browser composites the color with what is visually behind it.",
    ],
    terminology: [
      "<strong>Named color</strong> -> A predefined keyword like <code>tomato</code>.",
      "<strong>Hex color</strong> -> A compact representation like <code>#1d3557</code>.",
      "<strong>RGB</strong> -> Red, green, blue channel values.",
      "<strong>Alpha channel</strong> -> The opacity portion of a color, from fully transparent to fully opaque.",
      "<strong>background-color</strong> -> Fills the background painting area of an element.",
    ],
    foundation: [
      "The transcript introduces named colors and RGB before hex because names are easy to recognize and RGB explains the channel model.",
      "Hexadecimal looks scary at first, but in daily work it becomes a very common shorthand.",
      "Alpha channels are extremely practical. They let you soften panels, overlays, and interactive states without inventing entirely new solid colors.",
    ],
    syntax: {
      title: "Common color formats",
      note: "Same visual intent, different notation",
      code: `.title {
  color: tomato;
}

.panel {
  background-color: rgb(29, 53, 87);
}

.button {
  border-color: #e63946;
}

.overlay {
  background-color: rgba(15, 23, 42, 0.72);
}`,
      walkthrough: [
        "Named colors are readable but limited.",
        "RGB uses decimal channel values.",
        "Hex is compact and common in design handoff.",
        "RGBA adds transparency directly to the color value.",
      ],
      output: "The elements receive different visible color treatments using different formats.",
    },
    examples: [
      {
        title: "Example 1 — Text and background",
        code: `body {
  background-color: #10131a;
  color: #f5efe6;
}`,
        walkthrough: [
          "The whole page gets a dark surface and light default text.",
          "This is one of the fastest ways to change the mood of a page.",
        ],
        output: "A dark page with light readable text.",
      },
      {
        title: "Example 2 — Semi-transparent panel",
        code: `.card {
  background-color: rgba(255, 255, 255, 0.72);
  border: 1px solid rgba(255, 255, 255, 0.24);
}`,
        walkthrough: [
          "The panel lets some background show through because the alpha is below 1.",
          "The border is also softened using transparency.",
        ],
        output: "A frosted, lighter-looking panel effect.",
      },
      {
        title: "Example 3 — Invalid hex",
        code: `h1 {
  color: #12abz9;
}`,
        walkthrough: [
          "Hex values cannot contain arbitrary letters.",
          "The browser will reject the invalid value and the property will not apply.",
        ],
        output: "The heading keeps its previous color because the invalid value is ignored.",
      },
    ],
    mistakes: [
      {
        wrong: "Using very light text on a light background or vice versa without checking contrast.",
        fix: "Compare foreground and background together, not separately.",
        why: "Readable contrast is a usability and accessibility requirement, not just a design preference.",
      },
      {
        wrong: "Confusing opacity on the whole element with alpha on just the color.",
        fix: "Use rgba() or similar color transparency when only the fill should soften.",
        why: "Element opacity fades children too, including text.",
      },
    ],
    debugging: [
      "Inspect the computed value in DevTools to confirm the browser accepted the color.",
      "If the property is crossed out, another rule likely won the cascade.",
      "If the color applies but still looks wrong, inspect the background behind it and any transparency involved.",
    ],
    comparison: {
      headers: ["Format", "Best for", "Tradeoff"],
      rows: [
        ["Named colors", "Quick demos and memorable basics", "Limited range"],
        ["RGB/RGBA", "Direct channel control and transparency", "More verbose"],
        ["Hex", "Common design handoff and concise notation", "Less immediately readable to beginners"],
      ],
    },
    connections: [
      "Box model borders, hover states, and backgrounds all rely on color.",
      "Opacity and alpha channels connect directly to the next group of visual-effect properties.",
    ],
    bestPractices: [
      "Choose one notation style consistently in a small project unless a special case needs another.",
      "Use alpha for overlays and subtle surfaces instead of reducing whole-element opacity.",
      "Check text contrast early, not after the rest of the design is finished.",
    ],
    memoryHook: "Color tells mood; alpha tells softness.",
    scenarios: [
      "Building brand buttons and card surfaces.",
      "Adding a dark overlay on top of a background image so text stays readable.",
      "Matching design values handed off as hex codes.",
    ],
    summary: [
      "CSS gives you multiple valid ways to express the same color idea.",
      "Hex, RGB, and alpha channels are practical tools, not separate worlds.",
      "Good color use is not just about prettiness; it is also about clarity and readability.",
    ],
    quickCheck: [
      "What extra control does an alpha channel give you?",
      "Why might you prefer color transparency over whole-element opacity?",
      "What happens when a color value is invalid?",
    ],
  },
  {
    shortLabel: "1.3",
    label: "Topic 1.3",
    name: "Text Properties, Font Sizing, and Font Families",
    category: "Fundamental",
    prerequisites: ["CSS syntax", "Color basics"],
    why: [
      "Typography is the fastest way to change tone, hierarchy, and readability.",
      "Most web pages are primarily text, so text styling is not optional polish; it is core interface work.",
      "Without control over font size, weight, spacing, and family, pages feel accidental instead of intentional.",
    ],
    eli5:
      "If HTML gives you words, CSS decides whether those words whisper, shout, look fancy, or feel calm and readable.",
    formal:
      "Text-related CSS properties control the presentation of written content, including color, alignment, decoration, spacing, size, line height, weight, and font family fallback behavior.",
    underTheHood: [
      "The browser matches text-related declarations to text-containing elements.",
      "It resolves font family choices against available system fonts or loaded web fonts.",
      "It computes font metrics such as size and line height before layout.",
      "It paints the glyphs after layout decides where the text sits.",
    ],
    terminology: [
      "<strong>font-size</strong> -> The size of the text.",
      "<strong>line-height</strong> -> The vertical spacing of lines in a block of text.",
      "<strong>font-family</strong> -> A prioritized list of preferred fonts and fallbacks.",
      "<strong>text-align</strong> -> Horizontal alignment of inline content inside a block.",
      "<strong>text-decoration</strong> -> Decorative marks such as underlines.",
    ],
    foundation: [
      "The course includes several text properties in one lesson, which can feel like a pile of unrelated knobs. The deeper pattern is: typography manages hierarchy, readability, and mood.",
      "Pixels are introduced early so you can see immediate results. Later, the box-model section revisits units more deeply.",
      "Font family is especially important because real websites cannot assume one font exists on every device. That is why fallback stacks matter.",
    ],
    syntax: {
      title: "Typography starter rule",
      note: "Readable default body style",
      code: `body {
  color: #24324a;
  font-family: Georgia, "Times New Roman", serif;
  font-size: 18px;
  line-height: 1.6;
}

h1 {
  text-align: center;
  letter-spacing: 2px;
}`,
      walkthrough: [
        "<code>font-family</code> lists fallbacks in order.",
        "<code>line-height</code> improves paragraph readability.",
        "<code>letter-spacing</code> is more decorative and should be used intentionally.",
      ],
      output: "Body text becomes readable and the heading becomes more stylized.",
    },
    examples: [
      {
        title: "Example 1 — Clean paragraph styling",
        code: `p {
  font-size: 20px;
  line-height: 1.7;
}`,
        walkthrough: [
          "This makes the paragraph larger and more breathable.",
          "The value <code>1.7</code> is unitless, so it scales with the font size.",
        ],
        output: "Paragraphs become easier to read.",
      },
      {
        title: "Example 2 — Font family fallback",
        code: `h2 {
  font-family: "Raleway", Arial, sans-serif;
}`,
        walkthrough: [
          "If Raleway loads, the browser uses it first.",
          "If not, Arial is tried next.",
          "If Arial is unavailable, the browser chooses a generic sans-serif font.",
        ],
        output: "The heading uses the best available font from the stack.",
      },
      {
        title: "Example 3 — Overdone letter spacing",
        code: `nav {
  letter-spacing: 12px;
  text-transform: uppercase;
}`,
        walkthrough: [
          "This may work for a decorative logo, but it hurts readability for ordinary navigation text.",
          "Stylized typography still needs to be usable.",
        ],
        output: "The nav looks dramatic but is harder to scan.",
      },
    ],
    mistakes: [
      {
        wrong: "Treating every text property as equally important.",
        fix: "Prioritize font size, line height, weight, and family first; use spacing and decoration more sparingly.",
        why: "Some properties affect readability much more than others.",
      },
      {
        wrong: "Using only one font name with no fallback.",
        fix: "Provide a full stack ending in a generic family like <code>serif</code> or <code>sans-serif</code>.",
        why: "Users may not have the first font available.",
      },
    ],
    debugging: [
      "Inspect the computed font family to see which font actually won.",
      "If text still looks cramped, check both font size and line height together.",
      "If alignment or decoration is not appearing, confirm the rule matches the right element.",
    ],
    comparison: {
      headers: ["Property", "Main job", "Typical overuse risk"],
      rows: [
        ["font-size", "Hierarchy and readability", "Huge text that breaks layout"],
        ["line-height", "Reading comfort", "Too tight or too loose text blocks"],
        ["letter-spacing", "Visual style", "Artificial-looking text when overdone"],
      ],
    },
    connections: [
      "Google Fonts later extends font-family by letting you load web fonts instead of only system fonts.",
      "Selectors determine which pieces of content get special typography.",
      "Units like <code>em</code> and <code>rem</code> later deepen font sizing strategy.",
    ],
    bestPractices: [
      "Set a readable default body size and line height early.",
      "Use font stacks with fallbacks, not single-font wishful thinking.",
      "Reserve decorative text tricks for small areas such as badges, nav labels, or display headings.",
    ],
    memoryHook: "Readability first, decoration second.",
    scenarios: [
      "Styling an article page or blog post.",
      "Creating a logo-style heading with a distinctive font family.",
      "Cleaning up text hierarchy on a landing page.",
    ],
    summary: [
      "Text properties are foundational because most interfaces are made of text and spacing.",
      "Font family, size, and line height do the heavy lifting for readable pages.",
      "Typography is both a design tool and an accessibility tool.",
    ],
    quickCheck: [
      "Why does a font-family list usually include multiple fonts?",
      "Which text properties most directly affect readability?",
      "When might heavy letter spacing be a bad idea?",
    ],
  },
  {
    shortLabel: "1.4",
    label: "Topic 1.4",
    name: "Selector Vocabulary: Universal, Element, ID, Class, and Combinators",
    category: "Intermediate",
    prerequisites: ["DOM tree basics", "CSS syntax"],
    why: [
      "Selectors are how CSS decides who receives a style.",
      "Real layouts depend on targeting the right elements without accidentally styling everything else.",
      "Without selector fluency, CSS becomes repetition, guesswork, or overreliance on inline styles.",
    ],
    eli5:
      "Selectors are like different ways of calling people in a room: everybody, all chairs, the person with one exact name tag, or everyone wearing the same team shirt.",
    formal:
      "CSS selectors are patterns used to match elements in the document tree, including simple selectors such as type, class, and ID selectors, as well as combinators that express structural relationships between elements.",
    underTheHood: [
      "The browser walks the DOM tree and tests selectors against elements.",
      "Simple selectors check properties such as tag name, class list, or ID.",
      "Combinators add relationship constraints such as ancestor, direct child, or adjacent sibling.",
      "More specific or complex selectors may cost more mental overhead, so clarity matters as much as power.",
    ],
    terminology: [
      "<strong>Universal selector</strong> -> <code>*</code>, which targets every element.",
      "<strong>Type selector</strong> -> A tag name such as <code>button</code> or <code>p</code>.",
      "<strong>ID selector</strong> -> <code>#signup</code>, intended for one unique element.",
      "<strong>Class selector</strong> -> <code>.post</code>, reusable across many elements.",
      "<strong>Descendant selector</strong> -> Targets nested elements anywhere inside an ancestor.",
      "<strong>Child selector</strong> -> Targets only direct children.",
      "<strong>Adjacent sibling selector</strong> -> Targets the immediate next sibling.",
      "<strong>Attribute selector</strong> -> Targets elements based on attributes or attribute values.",
    ],
    foundation: [
      "The selector section is not just about memorizing symbols. It is about seeing the page as a tree of relationships.",
      "Element, class, and ID selectors are the most common building blocks. Combinators let you be more precise when structure matters.",
      "In real work, classes usually do most of the heavy lifting because they are reusable and less brittle than deep structural selectors.",
    ],
    syntax: {
      title: "Selector patterns at a glance",
      note: "Different ways to target",
      code: `* { box-sizing: border-box; }
button { font-size: 1rem; }
#signup { background-color: #1d3557; }
.post { padding: 16px; }
.post a { color: #457b9d; }
nav > a { text-transform: uppercase; }
h2 + button { font-size: 0.875rem; }
input[type="password"] { color: green; }`,
      walkthrough: [
        "Each selector pattern expresses a different targeting strategy.",
        "The browser does not care whether a selector feels easy or hard to remember; it only checks whether the pattern matches.",
      ],
      output: "Different subsets of the page receive different styles based on structure and attributes.",
    },
    examples: [
      {
        title: "Example 1 — Reusable class styling",
        code: `.tag {
  background-color: #e63946;
  color: white;
}`,
        walkthrough: [
          "Any element with class <code>tag</code> gets the same styling.",
          "This is a scalable pattern for pills, badges, and states.",
        ],
        output: "Every tag-like label shares a consistent visual treatment.",
      },
      {
        title: "Example 2 — Descendant selector",
        code: `.post a {
  text-decoration: none;
}`,
        walkthrough: [
          "This targets only links inside elements with class <code>post</code>.",
          "Links elsewhere on the page are left alone.",
        ],
        output: "Post links lose underlines while other links keep their defaults.",
      },
      {
        title: "Example 3 — Child vs descendant",
        code: `footer > a {
  color: steelblue;
}`,
        walkthrough: [
          "This affects only anchors that are direct children of the footer.",
          "Anchors deeper inside nested lists or navs are not matched.",
        ],
        output: "Only the direct footer link changes color.",
      },
    ],
    mistakes: [
      {
        wrong: "Using IDs for everything.",
        fix: "Reserve IDs for unique anchors or one-off hooks; use classes for reusable styling.",
        why: "IDs are overly specific and hard to scale across a project.",
      },
      {
        wrong: "Writing selectors so deep that tiny HTML changes break them.",
        fix: "Prefer meaningful classes and simpler selector paths.",
        why: "CSS should be resilient, not fragile.",
      },
    ],
    debugging: [
      "Inspect the element and read the actual DOM nesting before guessing which combinator applies.",
      "If a selector seems not to work, ask whether the relationship is direct child, any descendant, or adjacent sibling.",
      "Temporarily simplify the selector to verify matching, then add precision back only if needed.",
    ],
    comparison: {
      headers: ["Selector type", "Best use", "Risk"],
      rows: [
        ["Class", "Reusable styling", "Can get vague if named poorly"],
        ["ID", "One unique target", "Too specific for repeated design patterns"],
        ["Descendant/child", "Context-aware styling", "Brittle if structure changes"],
      ],
    },
    connections: [
      "Pseudo-classes and pseudo-elements extend selector power even further.",
      "Specificity depends heavily on which selectors you choose.",
      "Responsive nav and hover effects later in the module rely on good targeting discipline.",
    ],
    bestPractices: [
      "Reach for classes first in most UI styling work.",
      "Use structural selectors when the document relationship is the real meaning you want to express.",
      "Keep selector intent readable to your future self.",
    ],
    memoryHook: "Class for teams, ID for a single badge, combinators for family relationships.",
    scenarios: [
      "Styling links differently inside cards than in the footer.",
      "Targeting only password fields or external links.",
      "Designing reusable badges, posts, and buttons with class-based styling.",
    ],
    summary: [
      "Selectors are CSS targeting language.",
      "The right selector is precise enough to be useful but simple enough to survive future HTML changes.",
      "Class selectors do most day-to-day work, while combinators add context when structure matters.",
    ],
    quickCheck: [
      "When would you choose a class instead of an ID?",
      "What is the difference between a child selector and a descendant selector?",
      "What does an attribute selector let you do?",
    ],
  },
  {
    shortLabel: "1.5",
    label: "Topic 1.5",
    name: "Pseudo-Classes, Pseudo-Elements, Cascade, Specificity, and Inheritance",
    category: "Intermediate",
    prerequisites: ["Selector basics", "Text and color properties"],
    why: [
      "These ideas explain why styles win, lose, change on interaction, and sometimes appear without being explicitly written everywhere.",
      "Pseudo-classes and pseudo-elements make CSS feel dynamic even without JavaScript.",
      "Without cascade and specificity knowledge, debugging CSS becomes pure frustration.",
    ],
    eli5:
      "Imagine several people trying to dress the same character. The cascade is the order they try. Specificity decides whose opinion carries more weight. Pseudo-classes say 'dress them differently when they are hovered or active.'",
    formal:
      "The cascade is the algorithm by which CSS resolves competing declarations. Specificity measures selector weight. Pseudo-classes select elements in a particular state, while pseudo-elements target conceptual subparts of elements. Inheritance passes certain property values from parent elements to descendants.",
    underTheHood: [
      "The browser collects every matched declaration for an element.",
      "It groups them by origin and importance.",
      "It compares specificity among competing declarations.",
      "If specificity ties, later source order wins.",
      "Some properties, such as text color and font family, may inherit from parents if not otherwise set.",
      "Pseudo-classes are reevaluated as user state changes, such as hover or active.",
    ],
    terminology: [
      "<strong>Pseudo-class</strong> -> A selector state such as <code>:hover</code> or <code>:active</code>.",
      "<strong>Pseudo-element</strong> -> A conceptual subpart such as <code>::first-letter</code>.",
      "<strong>Cascade</strong> -> The rule-resolution system for competing styles.",
      "<strong>Specificity</strong> -> The relative weight of a selector.",
      "<strong>Inheritance</strong> -> When a child receives certain values from its parent.",
      "<strong>!important</strong> -> A forceful override that should be used very sparingly.",
    ],
    foundation: [
      "This cluster is where CSS stops feeling like a list of properties and starts feeling like a system.",
      "Pseudo-classes power interaction states without JavaScript. Hover buttons, focus styles, and checked states all live here.",
      "Specificity matters because CSS is allowed to have multiple valid opinions about the same element. The browser needs a tie-break process.",
      "Inheritance is a gift when used well, especially for typography, because one body rule can flow into many descendants.",
    ],
    syntax: {
      title: "Interactive and resolution patterns",
      note: "States, pseudo-elements, and conflicting rules",
      code: `.post button:hover {
  background-color: #e63946;
}

h2::first-letter {
  font-size: 2.5rem;
}

button {
  background-color: steelblue;
}

#signup {
  background-color: midnightblue;
}`,
      walkthrough: [
        "<code>:hover</code> styles the button only during pointer hover.",
        "<code>::first-letter</code> styles the first rendered letter of the heading.",
        "<code>#signup</code> is more specific than <code>button</code>, so it wins for that element.",
      ],
      output: "Interactive buttons and decorated headings become possible, and one button can override a generic button rule.",
    },
    examples: [
      {
        title: "Example 1 — Hover state",
        code: `a:hover {
  text-decoration: underline;
}`,
        walkthrough: [
          "Links are styled differently only while hovered.",
          "This improves affordance by showing interactivity.",
        ],
        output: "The link underlines when hovered.",
      },
      {
        title: "Example 2 — First line and selection styling",
        code: `p::first-line {
  color: rebeccapurple;
}

p::selection {
  background-color: #fcbf49;
}`,
        walkthrough: [
          "Pseudo-elements can target conceptual regions of rendered text.",
          "These are presentation effects, not DOM changes.",
        ],
        output: "The first line and text-selection appearance change visually.",
      },
      {
        title: "Example 3 — Specificity conflict",
        code: `button {
  background-color: olive;
}

.toolbar button {
  background-color: coral;
}

#signup {
  background-color: #1d3557;
}`,
        walkthrough: [
          "Generic buttons start olive.",
          "Buttons inside .toolbar become coral because that selector is more specific.",
          "The unique signup button becomes dark blue because the ID selector is more specific still.",
        ],
        output: "Different button contexts resolve according to specificity.",
      },
    ],
    mistakes: [
      {
        wrong: "Reaching for <code>!important</code> before understanding why a rule lost.",
        fix: "Inspect the competing rules, specificity, and source order first.",
        why: "Most CSS conflicts are explainable without brute force.",
      },
      {
        wrong: "Assuming every property inherits.",
        fix: "Remember typography-related properties often inherit, while layout properties usually do not.",
        why: "Inheritance is selective, not universal.",
      },
    ],
    debugging: [
      "Inspect the element and look for crossed-out rules in DevTools.",
      "Compare specificity of the losing and winning selectors.",
      "Check whether the property is inherited from an ancestor.",
      "Ask whether a pseudo-class state is actually active before blaming the CSS.",
    ],
    comparison: {
      headers: ["Concept", "What it answers", "Example"],
      rows: [
        ["Pseudo-class", "When is the element in a special state?", "<code>:hover</code>"],
        ["Pseudo-element", "Which conceptual part of the element is styled?", "<code>::first-letter</code>"],
        ["Specificity", "Which matched rule wins?", "ID beats class beats element"],
      ],
    },
    connections: [
      "Hover buttons, responsive nav toggles, and image cards all rely on pseudo-classes.",
      "The box model and Flexbox still obey cascade and specificity like any other CSS rules.",
      "Attribute selectors plus pseudo-classes create powerful pure-CSS interactions.",
    ],
    bestPractices: [
      "Design interaction states deliberately, especially hover and focus-visible.",
      "Keep specificity moderate so styles remain easy to override intentionally.",
      "Let typography inheritance save repetition where it makes sense.",
    ],
    memoryHook: "Match, compare, inherit, then react.",
    scenarios: [
      "A hover button looks wrong because a more specific selector overrides it.",
      "A page-wide text color works because it inherits from the body.",
      "A one-off ID rule accidentally becomes impossible to override cleanly later.",
    ],
    summary: [
      "Pseudo-classes and pseudo-elements make CSS stateful and expressive.",
      "The cascade and specificity explain why one style wins over another.",
      "Inheritance reduces repetition but must be understood, not assumed blindly.",
    ],
    quickCheck: [
      "What is the difference between <code>:hover</code> and <code>::first-letter</code>?",
      "If two rules match the same element, what decides the winner?",
      "Which kinds of properties are more likely to inherit?",
    ],
  },
  {
    shortLabel: "1.6",
    label: "Topic 1.6",
    name: "The Box Model: Width, Height, Border, Padding, and Margin",
    category: "Fundamental",
    prerequisites: ["Selectors", "Background and border colors"],
    why: [
      "Every visible element on a webpage occupies rectangular space governed by the box model.",
      "Spacing bugs, overflow bugs, and alignment frustrations almost always reduce to box-model reasoning.",
      "Without this model, layout changes feel like random nudges instead of measurable geometry.",
    ],
    eli5:
      "Picture a framed photo. The picture itself is the content. The mat around it is padding. The frame is the border. The space on the wall around the frame is the margin.",
    formal:
      "The CSS box model describes each element as a rectangular box consisting of content, optional padding, optional border, and outer margin, with width and height applying to the content box by default in the classic content-box model.",
    underTheHood: [
      "The browser computes an element's content box size from width, height, and content.",
      "Padding is added around that content box.",
      "Border sits around the padding.",
      "Margin lives outside the border and affects separation from neighboring boxes.",
      "These measurements feed into layout and determine how much room the element actually consumes.",
    ],
    terminology: [
      "<strong>Content box</strong> -> The area where text or child content sits.",
      "<strong>Padding</strong> -> Inner breathing room between content and border.",
      "<strong>Border</strong> -> The visible edge surrounding the element.",
      "<strong>Margin</strong> -> Outer space between one element and surrounding content.",
      "<strong>border-radius</strong> -> Rounds the corners of the border box.",
    ],
    foundation: [
      "The box model section is one of the biggest conceptual upgrades in CSS learning. It teaches that layout is not just about color or typography; it is about geometry.",
      "A width of 200px does not always mean the total visual footprint is 200px. Padding and borders can grow it in the default model.",
      "Padding changes the space inside the box. Margin changes the space outside it. That distinction is one of the most important beginner mental models in CSS.",
    ],
    syntax: {
      title: "Box model example",
      note: "Content size plus surrounding layers",
      code: `.card {
  width: 280px;
  height: 180px;
  border: 4px solid #1d3557;
  padding: 24px;
  margin: 32px;
  border-radius: 18px;
}`,
      walkthrough: [
        "Width and height start by sizing the content box.",
        "Padding expands the interior breathing room.",
        "Border adds visual edge thickness.",
        "Margin pushes the card away from surrounding elements.",
      ],
      output: "The card takes up more visual space than just 280 by 180 because of padding and border.",
    },
    examples: [
      {
        title: "Example 1 — Visible padding",
        code: `.badge {
  border: 2px solid coral;
  padding: 12px 18px;
}`,
        walkthrough: [
          "The text no longer hugs the border.",
          "Horizontal and vertical padding can be different.",
        ],
        output: "The badge feels roomier and more intentional.",
      },
      {
        title: "Example 2 — Margin separates siblings",
        code: `.card {
  margin-bottom: 24px;
}`,
        walkthrough: [
          "Each card gets outside space beneath it.",
          "This is common in vertical article or card stacks.",
        ],
        output: "Cards stop touching one another vertically.",
      },
      {
        title: "Example 3 — Border radius mood shift",
        code: `.panel {
  border: 1px solid #d9e0ea;
  border-radius: 999px;
}`,
        walkthrough: [
          "A huge radius creates a pill shape if the box height is small enough.",
          "Rounded corners immediately change the character of a component.",
        ],
        output: "The panel becomes pill-shaped.",
      },
    ],
    mistakes: [
      {
        wrong: "Using margin when the actual problem is that content feels cramped inside the box.",
        fix: "Use padding for internal space and margin for external separation.",
        why: "They solve different layout problems.",
      },
      {
        wrong: "Assuming width includes padding and border in the default model.",
        fix: "Remember the classic model starts from the content box unless you change box-sizing.",
        why: "This causes lots of early overflow surprises.",
      },
    ],
    debugging: [
      "Use DevTools box-model view to see content, padding, border, and margin as separate layers.",
      "If something feels too large, ask whether padding, border, or margin is adding unexpected size.",
      "If two elements are too close, check margins first. If text is too close to the edge, check padding first.",
    ],
    comparison: {
      headers: ["Layer", "Location", "Primary job"],
      rows: [
        ["Padding", "Inside the border", "Create breathing room"],
        ["Border", "Around the padding", "Define or decorate the edge"],
        ["Margin", "Outside the border", "Separate from neighbors"],
      ],
    },
    connections: [
      "Display modes change how boxes participate in layout.",
      "Units such as px, em, and rem can be used for width, padding, or margin.",
      "Flexbox later arranges these boxes in rows and columns.",
    ],
    bestPractices: [
      "Think in inside space versus outside space every time you touch padding or margin.",
      "Use border-radius intentionally to support the design language, not by reflex.",
      "Inspect the actual box in DevTools instead of eyeballing difficult spacing bugs.",
    ],
    memoryHook: "Padding protects the inside; margin protects the outside.",
    scenarios: [
      "Building cards, badges, buttons, and framed content blocks.",
      "Fixing cramped text inside a button.",
      "Separating repeated article previews in a list.",
    ],
    summary: [
      "The box model is the geometry engine behind most CSS layout decisions.",
      "Padding, border, and margin are not interchangeable.",
      "Once you can visualize the layers, spacing bugs become much easier to reason about.",
    ],
    quickCheck: [
      "Which part of the box model creates inner breathing room?",
      "Why can an element look larger than its declared width?",
      "When would you use margin instead of padding?",
    ],
  },
  {
    shortLabel: "1.7",
    label: "Topic 1.7",
    name: "Display Modes and CSS Units: Block, Inline, Inline-Block, px, %, em, and rem",
    category: "Intermediate",
    prerequisites: ["Box model", "Typography basics"],
    why: [
      "Display determines how boxes participate in flow, while units determine how big they are.",
      "This topic directly affects buttons, pills, navigation items, cards, and scalable typography.",
      "Without unit and display intuition, responsive design becomes much harder to control.",
    ],
    eli5:
      "Some elements want their own full row, some want to sit side by side like words in a sentence, and some can do a little of both. Units are just the rulers you choose while arranging them.",
    formal:
      "The display property controls the formatting context and flow behavior of an element, while CSS units define lengths relative to fixed values, parents, roots, or other reference systems.",
    underTheHood: [
      "The browser assigns default display roles to HTML elements such as block or inline.",
      "Changing <code>display</code> changes how the box participates in layout and which width or height behaviors apply cleanly.",
      "Fixed units like pixels map to consistent CSS length units.",
      "Relative units such as percentages, ems, and rems are resolved against another reference value before final layout.",
    ],
    terminology: [
      "<strong>Block</strong> -> Starts on a new line and tends to stretch across available width.",
      "<strong>Inline</strong> -> Flows within text and does not naturally respect width and height the same way.",
      "<strong>Inline-block</strong> -> Sits inline but still behaves more like a box.",
      "<strong>px</strong> -> A fixed CSS pixel unit.",
      "<strong>%</strong> -> Relative to another measurement, often a parent's size.",
      "<strong>em</strong> -> Relative to the current element's font size.",
      "<strong>rem</strong> -> Relative to the root element's font size.",
    ],
    foundation: [
      "The display lesson explains why width and height feel obvious on divs but weird on spans. The answer is not random browser behavior; it is display mode.",
      "Pixels are simple and direct, which is why the course starts there. Relative units become more important as layouts scale.",
      "Ems can multiply unexpectedly because they inherit local font size context. Rems are often easier to reason about because they anchor to the root.",
    ],
    syntax: {
      title: "Display and unit mix",
      note: "Common responsive building blocks",
      code: `span.badge {
  display: inline-block;
  padding: 0.5rem 0.75rem;
}

.gallery {
  width: 90%;
}

h1 {
  font-size: 3rem;
}`,
      walkthrough: [
        "<code>inline-block</code> lets the badge sit inline while respecting padding more like a box.",
        "<code>90%</code> makes the gallery scale with its container.",
        "<code>3rem</code> ties the heading to the root font size.",
      ],
      output: "The interface scales more cleanly than if every value were hard-coded in pixels.",
    },
    examples: [
      {
        title: "Example 1 — Span becomes box-like",
        code: `span {
  display: inline-block;
  width: 120px;
  height: 48px;
}`,
        walkthrough: [
          "A plain inline span would not handle width and height as predictably.",
          "Inline-block keeps it flow-friendly but box-capable.",
        ],
        output: "The span behaves more like a small card or pill.",
      },
      {
        title: "Example 2 — Em compounding",
        code: `article {
  font-size: 20px;
}

article button {
  font-size: 1.5em;
}`,
        walkthrough: [
          "The button's size is relative to the article's font size, not some global constant.",
          "That makes the button 30px here.",
        ],
        output: "The button text becomes 30px because 1.5 times 20 equals 30.",
      },
      {
        title: "Example 3 — Rem stability",
        code: `html {
  font-size: 16px;
}

h2 {
  font-size: 2rem;
}`,
        walkthrough: [
          "The heading size is anchored to the root size.",
          "That makes the heading 32px regardless of nearby local font sizing.",
        ],
        output: "The heading becomes 32px.",
      },
    ],
    mistakes: [
      {
        wrong: "Expecting inline elements to behave like full boxes without changing display.",
        fix: "Use <code>inline-block</code>, <code>block</code>, or another suitable display mode.",
        why: "Display mode changes how width, height, and flow behave.",
      },
      {
        wrong: "Using em everywhere and then feeling lost when sizes compound.",
        fix: "Use rem for many spacing and typography systems unless local scaling is specifically desired.",
        why: "Rem is often easier to reason about globally.",
      },
    ],
    debugging: [
      "Check the element's computed display value first when box behavior feels strange.",
      "If a size is not what you expected, trace what the chosen unit is relative to.",
      "For em issues, inspect parent font sizes. For rem issues, inspect the root size.",
    ],
    comparison: {
      headers: ["Choice", "Good for", "Risk"],
      rows: [
        ["px", "Exact fixed sizing", "Can feel rigid if overused everywhere"],
        ["em", "Local scaling tied to context", "Can compound unexpectedly"],
        ["rem", "Consistent scale tied to root", "Less contextual by design"],
      ],
    },
    connections: [
      "Box model spacing uses the same units.",
      "Flexbox and media queries later control whole layouts, but units still shape the pieces inside them.",
      "Google Fonts and typography decisions feel better when unit strategy is consistent.",
    ],
    bestPractices: [
      "Use inline-block deliberately for pills, badges, and small UI tokens.",
      "Adopt a simple unit strategy instead of mixing units randomly.",
      "Reserve percentage widths for fluid containers and rems for scalable typography and spacing.",
    ],
    memoryHook: "Display decides behavior; units decide measurement.",
    scenarios: [
      "Turning a text link into a padded pill.",
      "Creating a scalable card width or heading system.",
      "Debugging why a span ignores width and height expectations.",
    ],
    summary: [
      "Display and units are two of the most practical CSS levers you have.",
      "Inline, block, and inline-block change box behavior.",
      "Px, percentages, ems, and rems change sizing logic.",
    ],
    quickCheck: [
      "Why might you choose inline-block for a badge?",
      "What is the difference between em and rem?",
      "When does percentage sizing become useful?",
    ],
  },
  {
    shortLabel: "1.8",
    label: "Topic 1.8",
    name: "Opacity, Position, Transitions, and Transforms",
    category: "Intermediate",
    prerequisites: ["Box model", "Units", "Pseudo-classes"],
    why: [
      "These properties add layering, movement, and interface polish without JavaScript.",
      "Modern interfaces use them constantly for navbars, hero overlays, buttons, cards, and floating accents.",
      "Without them, pages often feel static, flat, or visually clumsy.",
    ],
    eli5:
      "Opacity is how see-through something is. Position is where it sits. Transitions are the smooth way it changes. Transforms are how it bends, moves, or scales without redrawing the whole layout idea.",
    formal:
      "Opacity controls an element's transparency, the position property controls participation in normal flow and offset behavior, transitions animate interpolable property changes over time, and transforms visually alter an element's rendered coordinate system using translation, scaling, rotation, or skewing.",
    underTheHood: [
      "Opacity affects the final composited appearance of the entire element, including its children.",
      "Position values such as relative, absolute, and fixed change how the browser calculates offsets and reference boxes.",
      "Transitions watch for property changes and interpolate between old and new values over a duration.",
      "Transforms alter the rendered appearance without changing normal document measurements in the same way as layout properties.",
    ],
    terminology: [
      "<strong>relative</strong> -> Keeps the element in normal flow but allows offset nudges.",
      "<strong>absolute</strong> -> Removes the element from normal flow and positions it against a positioned ancestor.",
      "<strong>fixed</strong> -> Pins the element relative to the viewport.",
      "<strong>transition</strong> -> Smooth interpolation between states.",
      "<strong>transform</strong> -> Visual move, rotate, scale, or skew.",
    ],
    foundation: [
      "The position lesson is really about normal flow. Static flow is the default. Relative nudges from it. Absolute and fixed opt out of it more aggressively.",
      "Transitions only animate when a property actually changes, which is why pseudo-classes like hover pair so naturally with them.",
      "Transforms are powerful because they feel dramatic while often remaining cheaper and cleaner than animating layout-heavy properties.",
    ],
    syntax: {
      title: "Classic hover-button pattern",
      note: "State + transition + transform",
      code: `button {
  color: #ffa260;
  border: 2px solid currentColor;
  transition: color 0.25s, border-color 0.25s, box-shadow 0.25s, transform 0.25s;
}

button:hover {
  color: white;
  border-color: #f1ff5c;
  box-shadow: 0 0.5em 0.5em -0.4em #f1ff5c;
  transform: translateY(-0.25em);
}`,
      walkthrough: [
        "The base state defines transition rules ahead of time.",
        "The hover state changes properties the transition is allowed to animate.",
        "TranslateY lifts the button without changing surrounding layout flow.",
      ],
      output: "The button rises and brightens smoothly on hover.",
    },
    examples: [
      {
        title: "Example 1 — Relative positioning nudge",
        code: `.label {
  position: relative;
  top: -6px;
}`,
        walkthrough: [
          "The element keeps its original space in flow.",
          "It is then nudged visually upward.",
        ],
        output: "The label appears slightly lifted while still reserving its original spot.",
      },
      {
        title: "Example 2 — Overlay tint",
        code: `.hero::before {
  content: "";
  position: absolute;
  inset: 0;
  background-color: rgba(11, 15, 24, 0.55);
}`,
        walkthrough: [
          "The pseudo-element becomes a full overlay.",
          "The alpha background darkens the image underneath for better text contrast.",
        ],
        output: "The hero image stays visible but is easier to place text over.",
      },
      {
        title: "Example 3 — No transition defined",
        code: `.chip:hover {
  transform: scale(1.08);
}`,
        walkthrough: [
          "The chip still scales on hover.",
          "But it snaps instantly because there is no transition definition on the base state.",
        ],
        output: "The motion feels abrupt instead of smooth.",
      },
    ],
    mistakes: [
      {
        wrong: "Using <code>opacity</code> when only the background should fade.",
        fix: "Use a color with alpha or a separate overlay element.",
        why: "Opacity affects all children too, including text and icons.",
      },
      {
        wrong: "Animating layout-heavy properties when a transform would achieve the same feel.",
        fix: "Prefer transform-based motion for small lifts, shifts, and scales.",
        why: "Transforms are often smoother and easier to control.",
      },
    ],
    debugging: [
      "If position offsets do nothing, confirm the element is not still static-positioned.",
      "If an absolute element appears in the wrong place, look for the nearest positioned ancestor.",
      "If a hover effect is jumpy, check whether the transition is defined on the base rule.",
    ],
    comparison: {
      headers: ["Property group", "Main job", "Common pairing"],
      rows: [
        ["Position", "Control layout context and offsets", "Hero badges, fixed navs"],
        ["Transition", "Smooth state changes", "Hover and focus states"],
        ["Transform", "Visual motion and scale", "Lift, rotate, slide"],
      ],
    },
    connections: [
      "Hover button codealongs combine pseudo-classes, transitions, transforms, and color.",
      "Background overlays and fixed navbars often depend on positioning plus alpha colors.",
      "Responsive layouts still use these effects, but media queries may tune them for smaller screens.",
    ],
    bestPractices: [
      "Keep transitions short and purposeful.",
      "Use transforms for motion accents instead of randomly shifting margins or top values.",
      "Make sure motion still feels comfortable on smaller screens and reduced-motion contexts.",
    ],
    memoryHook: "Position places, transition smooths, transform moves.",
    scenarios: [
      "A CTA button that lifts on hover.",
      "A fixed header that stays visible while scrolling.",
      "A hero image that needs a readable dark overlay.",
    ],
    summary: [
      "These properties are core polish tools in CSS.",
      "Used together, they create depth, responsiveness, and interaction feedback without JavaScript.",
      "The key is restraint: small deliberate changes feel professional.",
    ],
    quickCheck: [
      "What is the difference between opacity and alpha transparency on a color?",
      "Why does transform-based motion often feel better than shifting layout properties?",
      "What must be true before <code>top</code> and <code>left</code> offsets matter?",
    ],
  },
  {
    shortLabel: "1.9",
    label: "Topic 1.9",
    name: "Background Images, Google Fonts, and Photo Blog Layout Patterns",
    category: "Intermediate",
    prerequisites: ["Typography", "Box model", "Units"],
    why: [
      "These lessons show how CSS starts feeling like real design work, not just isolated property drills.",
      "Background images, web fonts, and gallery rhythms are common in marketing pages, portfolios, and editorial layouts.",
      "Without these skills, projects stay functional but visually plain.",
    ],
    eli5:
      "This is where the page stops looking like homework and starts looking like something people might actually want to visit.",
    formal:
      "Background properties control decorative and structural imagery, external font services such as Google Fonts provide web-hosted typography resources, and repeated gallery layout patterns use spacing and sizing rules to create visual rhythm across many images.",
    underTheHood: [
      "The browser requests remote font files and image assets referenced by CSS or HTML.",
      "Fonts are matched to text once the resources load or fall back if they do not.",
      "Background images paint behind an element's content according to repeat, size, and position rules.",
      "Gallery layouts use repeated sizing and spacing rules to create consistent rhythm across many boxes.",
    ],
    terminology: [
      "<strong>background-image</strong> -> Paints an image behind an element.",
      "<strong>background-size</strong> -> Controls how the image scales inside the box.",
      "<strong>cover</strong> -> Fills the box while preserving aspect ratio, even if cropping occurs.",
      "<strong>Font embed</strong> -> Loading a typeface from a remote provider.",
      "<strong>Fallback font</strong> -> The backup if the custom font does not load.",
    ],
    foundation: [
      "The photo blog codealong is simple, but the deeper lesson is rhythm. Repetition plus consistent spacing can make a page feel designed even with minimal code.",
      "Google Fonts teaches that typography on the web is not limited to system fonts, but loading fonts also adds another dependency to manage.",
      "Background images are powerful when they support the content. They become messy when they compete with it.",
    ],
    syntax: {
      title: "Hero image and web font setup",
      note: "Two common editorial tools",
      code: `body {
  font-family: "Raleway", Arial, sans-serif;
}

.hero {
  background-image: linear-gradient(rgba(10, 13, 20, 0.45), rgba(10, 13, 20, 0.7)),
    url("hero-photo.jpg");
  background-size: cover;
  background-position: center;
}`,
      walkthrough: [
        "The font family uses the loaded web font first and fallbacks second.",
        "The hero background stacks a gradient overlay on top of an image.",
        "<code>cover</code> preserves mood and fills the whole area, accepting some crop when needed.",
      ],
      output: "The page gets a custom typeface and a readable, cinematic hero image.",
    },
    examples: [
      {
        title: "Example 1 — Photo grid rhythm",
        code: `img {
  width: 30%;
  margin: calc(10% / 6);
}`,
        walkthrough: [
          "This is the core pattern from the photo blog solution.",
          "Three images fit across with shared spacing calculated mathematically.",
        ],
        output: "A three-column image rhythm emerges with balanced gaps.",
      },
      {
        title: "Example 2 — Google Fonts link",
        code: `<link href="https://fonts.googleapis.com/css2?family=Raleway:wght@800&display=swap" rel="stylesheet">`,
        note: "HTML resource setup",
        walkthrough: [
          "The browser receives instructions to load the font files.",
          "Once loaded, your CSS can reference the family name.",
        ],
        output: "Raleway becomes available for use in CSS.",
      },
      {
        title: "Example 3 — Background repeat surprise",
        code: `.banner {
  background-image: url("pattern.png");
}`,
        walkthrough: [
          "If you do not specify size or repeat behavior, small images often tile by default.",
          "That may be useful for patterns and terrible for hero photos.",
        ],
        output: "The image may repeat across the background unexpectedly.",
      },
    ],
    mistakes: [
      {
        wrong: "Choosing beautiful fonts or photos without checking readability and performance impact.",
        fix: "Use them intentionally, pair them with good contrast, and avoid loading more than necessary.",
        why: "Design assets should help the content, not slow it down or bury it.",
      },
      {
        wrong: "Treating photo grids as pure image dumps with no spacing rhythm.",
        fix: "Use consistent margins, widths, and headline treatment to create editorial structure.",
        why: "Rhythm is what makes repeated visuals feel curated.",
      },
    ],
    debugging: [
      "If the font does not appear, inspect the Network panel for font requests and confirm the family name matches exactly.",
      "If the background image looks awkward, check repeat, size, and position before changing the image itself.",
      "If gallery spacing feels off, measure the actual widths plus margins mathematically.",
    ],
    comparison: {
      headers: ["Tool", "Strength", "Watch out for"],
      rows: [
        ["Google Fonts", "Fast access to web typography", "Extra network requests and loading behavior"],
        ["Background images", "Atmosphere and framing", "Readability problems if overused"],
        ["Photo grid repetition", "Strong visual rhythm", "Can feel messy without consistent spacing"],
      ],
    },
    connections: [
      "Opacity and positioning often support image overlays and hero treatments.",
      "Flexbox later gives you another way to arrange repeated visual blocks.",
      "Media queries help photo layouts adapt gracefully on smaller screens.",
    ],
    bestPractices: [
      "Use one or two type families with a clear role split.",
      "Layer hero images with contrast-safe overlays when text sits on top.",
      "Treat repeated image widths and margins as a deliberate system.",
    ],
    memoryHook: "Rhythm turns assets into design.",
    scenarios: [
      "Building a photography portfolio or editorial landing page.",
      "Adding a distinctive web font to a hero and heading system.",
      "Creating a simple gallery with balanced spacing.",
    ],
    summary: [
      "These lessons move CSS from property practice into recognizable visual design.",
      "Fonts, backgrounds, and repeated image rhythm are powerful when used deliberately.",
      "The goal is not decoration for its own sake, but stronger hierarchy and atmosphere.",
    ],
    quickCheck: [
      "Why is <code>background-size: cover</code> common for hero sections?",
      "What role do fallback fonts still play when using Google Fonts?",
      "What makes a simple photo grid feel intentionally designed?",
    ],
  },
  {
    shortLabel: "1.10",
    label: "Topic 1.10",
    name: "Flexbox Fundamentals: Axes, Direction, Wrapping, Alignment, and Flexible Sizing",
    category: "Fundamental",
    prerequisites: ["Display modes", "Box model", "Units"],
    why: [
      "Flexbox solves one-dimensional layout problems elegantly and appears everywhere in modern UI.",
      "Navigation bars, button rows, feature strips, cards, and galleries often become much simpler with Flexbox.",
      "Without axis thinking, alignment properties feel random and responsive layout work gets frustrating fast.",
    ],
    eli5:
      "Flexbox is like a smart row-or-column organizer that decides how children line up, how they share spare room, and whether they wrap onto new lines.",
    formal:
      "Flexbox is a one-dimensional layout model where a container establishes a flex formatting context and its direct children become flex items arranged along a main axis and cross axis with controllable alignment, distribution, and growth behavior.",
    underTheHood: [
      "The browser sees <code>display: flex</code> and creates a flex formatting context for that element.",
      "Direct children become flex items.",
      "The main axis is set by <code>flex-direction</code>.",
      "Properties like <code>justify-content</code> and <code>align-items</code> resolve along different axes.",
      "If wrapping is enabled, items can move to new lines while alignment rules continue to apply.",
      "Flex-basis, grow, shrink, and shorthand values influence how free space is distributed.",
    ],
    terminology: [
      "<strong>Main axis</strong> -> The primary direction of flex item flow.",
      "<strong>Cross axis</strong> -> The perpendicular direction.",
      "<strong>justify-content</strong> -> Distribution along the main axis.",
      "<strong>align-items</strong> -> Alignment along the cross axis.",
      "<strong>flex-wrap</strong> -> Whether items can move to new lines.",
      "<strong>flex-basis</strong> -> The initial sizing basis before grow and shrink rules apply.",
      "<strong>flex-grow</strong> -> How much an item expands when extra space exists.",
      "<strong>flex-shrink</strong> -> How much an item compresses when space is tight.",
    ],
    foundation: [
      "Flexbox often clicks once you stop memorizing property names and instead ask one question first: what is the main axis right now?",
      "The module teaches direction, justify-content, wrap, align-items, align-content, align-self, and flex sizing as separate lessons, but they are all parts of the same system.",
      "A powerful beginner habit is to sketch the axis first, then choose the property second.",
    ],
    syntax: {
      title: "Responsive flex group skeleton",
      note: "Container decides the layout",
      code: `.nav-list {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
}

.card-row {
  display: flex;
  flex-wrap: wrap;
}

.card {
  flex: 1 1 260px;
}`,
      walkthrough: [
        "The container owns the flex rules.",
        "<code>gap</code> helps sibling spacing without extra margin juggling.",
        "<code>flex: 1 1 260px</code> combines grow, shrink, and basis in one shorthand.",
      ],
      output: "Items align, wrap, and share space more intelligently.",
    },
    examples: [
      {
        title: "Example 1 — Direction switch",
        code: `.stack {
  display: flex;
  flex-direction: column;
}`,
        walkthrough: [
          "The main axis becomes vertical.",
          "That means justify-content now works vertically, not horizontally.",
        ],
        output: "Children stack top to bottom.",
      },
      {
        title: "Example 2 — Wrapping card line",
        code: `.gallery {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}`,
        walkthrough: [
          "Items can move to new rows when needed.",
          "This is essential for many responsive card systems.",
        ],
        output: "Cards wrap instead of overflowing in one endless row.",
      },
      {
        title: "Example 3 — Flexible sidebar layout",
        code: `main {
  display: flex;
}

.sidebar {
  flex: 1 2 300px;
}

.maincontent {
  flex: 2 1 800px;
}`,
        walkthrough: [
          "These shorthand values come directly from the course demo.",
          "The main content is allowed to take proportionally more room than the sidebar.",
        ],
        output: "A two-column layout with flexible weighting.",
      },
    ],
    mistakes: [
      {
        wrong: "Using <code>justify-content</code> when you really mean cross-axis alignment.",
        fix: "Identify the main axis first, then pick justify-content or align-items intentionally.",
        why: "The meaning of each property depends on axis orientation.",
      },
      {
        wrong: "Forgetting that only direct children become flex items.",
        fix: "Apply <code>display: flex</code> to the actual parent of the elements you want aligned.",
        why: "Grandchildren do not automatically join the flex context.",
      },
    ],
    debugging: [
      "Inspect which element actually has <code>display: flex</code>.",
      "Read <code>flex-direction</code> before interpreting alignment rules.",
      "If wrapping seems broken, check whether <code>flex-wrap</code> is still the default <code>nowrap</code>.",
      "If sizing feels odd, inspect the computed flex shorthand parts individually.",
    ],
    comparison: {
      headers: ["Property", "Axis awareness needed?", "Typical use"],
      rows: [
        ["justify-content", "Yes", "Distribute items along main axis"],
        ["align-items", "Yes", "Align items along cross axis"],
        ["flex", "Less about axis, more about sizing", "Responsive card or layout weighting"],
      ],
    },
    connections: [
      "Media queries later change flex direction or wrapping across breakpoints.",
      "Box model spacing and units still matter inside flex items.",
      "Responsive navigation is one of the best capstone uses of these ideas.",
    ],
    bestPractices: [
      "Sketch the main axis before choosing alignment properties.",
      "Use flex shorthand to keep related grow, shrink, and basis values together.",
      "Prefer gap for sibling spacing when the browser support target allows it.",
    ],
    memoryHook: "Axis first, alignment second, sizing third.",
    scenarios: [
      "Building responsive navbars.",
      "Laying out feature cards or pricing rows.",
      "Creating a gallery or dashboard strip that wraps gracefully.",
    ],
    summary: [
      "Flexbox is one system, not a pile of unrelated properties.",
      "Once you understand axes and flexible sizing, many everyday layouts become much simpler.",
      "Flexbox is one of the most useful tools in modern CSS.",
    ],
    quickCheck: [
      "What question should you ask before using justify-content or align-items?",
      "What does flex-wrap solve?",
      "What does the flex shorthand bundle together?",
    ],
  },
  {
    shortLabel: "1.11",
    label: "Topic 1.11",
    name: "Media Queries, Responsive Strategy, and Building a Responsive Navigation",
    category: "Intermediate",
    prerequisites: ["Flexbox fundamentals", "Units", "Display modes"],
    why: [
      "Responsive design is what lets the same page stay usable on phones, tablets, laptops, and large monitors.",
      "Media queries turn CSS from static styling into context-aware styling.",
      "A responsive navigation bar is a compact real-world test of layout, spacing, typography, and breakpoint thinking.",
    ],
    eli5:
      "Media queries let your CSS ask the browser, 'how big is the screen right now?' and then behave differently based on the answer.",
    formal:
      "A media query is a conditional block of CSS that applies only when the current output environment matches specified media features such as viewport width, orientation, or user preferences.",
    underTheHood: [
      "The browser evaluates the media condition against the current environment.",
      "If the condition matches, the nested rules join the cascade.",
      "If the condition stops matching later, those rules stop applying.",
      "This reevaluation happens as the viewport changes, such as during browser resizing or device rotation.",
    ],
    terminology: [
      "<strong>Breakpoint</strong> -> A chosen viewport width where layout behavior changes.",
      "<strong>min-width</strong> -> Applies at or above a threshold.",
      "<strong>max-width</strong> -> Applies at or below a threshold.",
      "<strong>Responsive design</strong> -> Designing layouts that adapt across contexts.",
      "<strong>Orientation query</strong> -> A condition based on portrait or landscape layout.",
    ],
    foundation: [
      "The course uses both conceptual media query examples and a responsive nav build. The deeper lesson is not just syntax. It is strategy.",
      "A responsive strategy should start from the simplest usable layout and then enhance or rearrange it at larger or smaller sizes.",
      "For navigation specifically, Flexbox and media queries pair perfectly: one controls arrangement, the other decides when that arrangement should change.",
    ],
    syntax: {
      title: "Common responsive patterns",
      note: "Viewport-based adaptation",
      code: `h1 {
  font-size: 6rem;
}

@media (max-width: 768px) {
  h1 {
    font-size: 4rem;
  }

  nav,
  nav ul {
    flex-direction: column;
    align-items: center;
  }
}`,
      walkthrough: [
        "The base state defines the default layout.",
        "The media query overrides only the pieces that need to change at narrower widths.",
        "This mirrors the responsive nav demo from the course archive.",
      ],
      output: "The headline shrinks and the nav stacks on smaller screens.",
    },
    examples: [
      {
        title: "Example 1 — Headline scaling",
        code: `h1 {
  font-size: 3rem;
}

@media (min-width: 1000px) {
  h1 {
    font-size: 5rem;
  }
}`,
        walkthrough: [
          "The larger font size only appears when the viewport is wide enough.",
          "This is useful when large display text would overwhelm smaller screens.",
        ],
        output: "Desktop gets a bigger headline; smaller screens stay more compact.",
      },
      {
        title: "Example 2 — Simple responsive nav",
        code: `nav {
  display: flex;
  justify-content: space-between;
}

nav ul {
  display: flex;
  gap: 1rem;
}

@media (max-width: 700px) {
  nav,
  nav ul {
    flex-direction: column;
  }
}`,
        walkthrough: [
          "Desktop starts in a row.",
          "Mobile stacks the nav pieces so they stay readable and tappable.",
        ],
        output: "One nav adapts cleanly across widths.",
      },
      {
        title: "Example 3 — Breakpoint overload",
        code: `@media (max-width: 1500px) { ... }
@media (max-width: 1200px) { ... }
@media (max-width: 1000px) { ... }
@media (max-width: 900px) { ... }
@media (max-width: 850px) { ... }`,
        walkthrough: [
          "This may be necessary sometimes, but often it signals reactive styling instead of a cleaner system.",
          "Too many breakpoints can make CSS hard to maintain.",
        ],
        output: "The CSS becomes harder to reason about.",
      },
    ],
    mistakes: [
      {
        wrong: "Adding media queries before defining a stable default layout.",
        fix: "Start with a coherent base design first, then layer breakpoints intentionally.",
        why: "Responsive rules are overrides, not a substitute for a good default state.",
      },
      {
        wrong: "Choosing breakpoints based on specific devices instead of the design actually breaking.",
        fix: "Set breakpoints where the layout needs them.",
        why: "Responsive design should follow content needs, not device trivia.",
      },
    ],
    debugging: [
      "Open DevTools responsive mode and test the exact breakpoint boundaries.",
      "Check whether the media query is written with min-width or max-width as intended.",
      "Inspect whether the nested rule is losing to a more specific selector outside the query.",
      "If the nav still feels cramped, the issue may be spacing or font size, not only layout direction.",
    ],
    comparison: {
      headers: ["Approach", "Strength", "Tradeoff"],
      rows: [
        ["Base + max-width overrides", "Natural when shrinking layouts", "Can accumulate overrides quickly"],
        ["Base + min-width enhancements", "Clean progressive enhancement mindset", "Requires planning from the smallest state"],
        ["Too many narrow breakpoints", "Fine-grained control", "Harder maintenance"],
      ],
    },
    connections: [
      "Responsive nav is a capstone for selectors, display, units, Flexbox, and transitions.",
      "Background images and typography often need breakpoint tuning too.",
      "The companion project uses this exact concept set as its main implementation spine.",
    ],
    bestPractices: [
      "Keep breakpoint logic intentional and content-driven.",
      "Test both layout and tap-target comfort on smaller screens.",
      "Simpler nav structures usually respond more gracefully than overcomplicated ones.",
    ],
    memoryHook: "Default first, adapt second.",
    scenarios: [
      "Stacking a nav and shrinking display typography on phones.",
      "Switching a gallery from three columns to two or one.",
      "Tuning paddings and spacing so layouts breathe across sizes.",
    ],
    summary: [
      "Media queries make CSS responsive to context.",
      "Good responsive strategy begins with a solid default state and changes only what must change.",
      "A responsive nav is a perfect capstone because it exercises many earlier CSS lessons at once.",
    ],
    quickCheck: [
      "What does a media query actually do?",
      "Why should breakpoints be chosen by layout needs instead of device names?",
      "What earlier topics does a responsive nav combine?",
    ],
  },
];

const reinforcementTopics = [
  {
    shortLabel: "R1",
    label: "Missing Foundation",
    name: "DOM Tree and Ancestry for Selector Thinking",
    category: "Fundamental",
    prerequisites: ["HTML nesting"],
    why: [
      "Selectors only make sense if you can see the page as a tree, not as a flat wall of tags.",
      "Descendant, child, adjacent sibling, and inheritance all depend on DOM relationships.",
      "Without this mental model, selector bugs feel arbitrary.",
    ],
    eli5: "A webpage is like a family tree of boxes living inside bigger boxes.",
    formal:
      "The DOM is a hierarchical representation of an HTML document in which elements exist as parent, child, sibling, and ancestor/descendant nodes.",
    underTheHood: [
      "HTML nesting determines the DOM hierarchy.",
      "Selectors test those relationships structurally.",
      "Inheritance often follows the same tree downward for eligible properties.",
    ],
    terminology: [
      "<strong>Parent</strong> -> The element directly containing another element.",
      "<strong>Child</strong> -> An element directly inside a parent.",
      "<strong>Sibling</strong> -> Elements sharing the same parent.",
      "<strong>Ancestor</strong> -> Any parent higher up the tree.",
      "<strong>Descendant</strong> -> Any child nested anywhere below an ancestor.",
    ],
    foundation: [
      "When you see <code>.post a</code>, read it as 'links anywhere inside a post.'",
      "When you see <code>footer > a</code>, read it as 'only anchors that are direct children of footer.'",
      "This linguistic reading habit dramatically improves selector confidence.",
    ],
    syntax: {
      title: "Mini tree",
      note: "Relationships in markup",
      code: `<footer>
  <nav>
    <a href="#home">Home</a>
  </nav>
  <a href="#license">License</a>
</footer>`,
      walkthrough: [
        "The nav and the license link are children of footer.",
        "The Home link is a descendant of footer but not a direct child.",
      ],
      output: "<code>footer &gt; a</code> matches only the License link.",
    },
    examples: [
      {
        title: "Example 1 — Parent and child",
        code: `nav > a { color: coral; }`,
        walkthrough: ["Only direct child anchors of nav are matched."],
        output: "Nested anchors deeper inside lists would not match.",
      },
      {
        title: "Example 2 — Descendant",
        code: `nav a { color: coral; }`,
        walkthrough: ["Any anchor anywhere inside nav is matched."],
        output: "Direct children and deeply nested anchors both match.",
      },
      {
        title: "Example 3 — Adjacent sibling",
        code: `h2 + button { margin-top: 8px; }`,
        walkthrough: ["Only a button immediately after an h2 is matched."],
        output: "A paragraph between them would break the match.",
      },
    ],
    mistakes: [
      {
        wrong: "Reading child and descendant selectors as the same thing.",
        fix: "Ask whether the relationship must be direct or can be anywhere inside.",
        why: "That is the entire difference between <code>&gt;</code> and a space.",
      },
      {
        wrong: "Ignoring actual HTML nesting while debugging CSS.",
        fix: "Inspect the Elements panel and trace the real tree.",
        why: "The browser matches the real DOM, not your memory of it.",
      },
    ],
    debugging: [
      "Expand the DOM tree in DevTools.",
      "Trace parent, child, and sibling relationships explicitly.",
      "Test a simpler selector first, then tighten it.",
    ],
    comparison: {
      headers: ["Selector pattern", "Relationship", "Example meaning"],
      rows: [
        ["<code>nav a</code>", "Any descendant", "Any link inside nav"],
        ["<code>nav > a</code>", "Direct child", "Only links one level down"],
        ["<code>h2 + button</code>", "Adjacent sibling", "Immediate next button after h2"],
      ],
    },
    connections: [
      "Selector logic, inheritance, and even Flexbox parent-child participation all depend on the DOM tree.",
    ],
    bestPractices: [
      "Think in relationships, not symbols alone.",
      "Use DevTools to confirm structure before changing CSS blindly.",
    ],
    memoryHook: "Tree first, selector second.",
    scenarios: [
      "Targeting only links in a card body.",
      "Styling only the first action after a heading.",
    ],
    summary: [
      "CSS selectors speak the language of DOM relationships.",
      "Once you see the tree, selectors become much easier to reason about.",
    ],
    quickCheck: [
      "What is the difference between a child and a descendant?",
      "Why might a selector fail even if the element exists on the page?",
    ],
  },
  {
    shortLabel: "R2",
    label: "Missing Foundation",
    name: "Normal Flow, box-sizing, and Overflow Intuition",
    category: "Fundamental",
    prerequisites: ["Box model"],
    why: [
      "The course teaches classic box model behavior but many modern bugs become easier when you also understand normal flow and box-sizing.",
      "Professionals almost always think about overflow and sizing models together when debugging layout.",
    ],
    eli5:
      "Normal flow is the browser's default way of stacking and placing boxes before you start giving special instructions.",
    formal:
      "Normal flow is the default layout algorithm for documents, while box-sizing controls whether width and height apply to the content box alone or to the border box including padding and border.",
    underTheHood: [
      "Without special layout rules, block elements stack and inline content flows like text.",
      "Content-box sizing starts measurements from the content area only.",
      "Border-box sizing includes padding and border in the declared width and height.",
      "Overflow happens when content or sizing exceeds available space.",
    ],
    terminology: [
      "<strong>Normal flow</strong> -> Default layout placement before special positioning or flex layouts.",
      "<strong>content-box</strong> -> Width excludes padding and border.",
      "<strong>border-box</strong> -> Width includes padding and border.",
      "<strong>overflow</strong> -> Content spilling beyond an element's box.",
    ],
    foundation: [
      "The transcript does not foreground box-sizing, but professional CSS nearly always does.",
      "Border-box makes width math friendlier in many real projects, especially for card systems and responsive layouts.",
      "Overflow is often the hidden reason a component feels broken even when the declarations look reasonable.",
    ],
    syntax: {
      title: "Global border-box reset",
      note: "Common professional enhancement",
      code: `*,
*::before,
*::after {
  box-sizing: border-box;
}`,
      walkthrough: [
        "This change makes declared widths easier to reason about in many modern layouts.",
      ],
      output: "Padding and border stop unexpectedly increasing total width math.",
    },
    examples: [
      {
        title: "Example 1 — Content-box surprise",
        code: `.card {
  width: 300px;
  padding: 24px;
  border: 4px solid black;
}`,
        walkthrough: [
          "The total visual width becomes larger than 300px in content-box.",
        ],
        output: "The box consumes more horizontal room than beginners often expect.",
      },
      {
        title: "Example 2 — Border-box clarity",
        code: `.card {
  box-sizing: border-box;
  width: 300px;
  padding: 24px;
  border: 4px solid black;
}`,
        walkthrough: [
          "Now the full box stays within 300px total width.",
        ],
        output: "The declared width feels more literal.",
      },
      {
        title: "Example 3 — Hidden overflow",
        code: `.pill-row {
  width: 200px;
}

.pill {
  display: inline-block;
  width: 180px;
  margin: 20px;
}`,
        walkthrough: [
          "The combined outside size now exceeds the row width.",
        ],
        output: "The pills may wrap or overflow unexpectedly.",
      },
    ],
    mistakes: [
      {
        wrong: "Debugging only colors or selectors when the real issue is box math.",
        fix: "Measure actual total size, including padding, border, and margin.",
        why: "Layout bugs are often geometry bugs.",
      },
      {
        wrong: "Ignoring overflow symptoms such as clipped content or horizontal scroll.",
        fix: "Treat overflow as a clue about sizing, spacing, or content assumptions.",
        why: "Overflow is diagnostic, not merely visual annoyance.",
      },
    ],
    debugging: [
      "Inspect the box model and computed width together.",
      "Check whether overflow is visible, hidden, or implied by wrapping.",
      "Try border-box if the sizing math keeps surprising you.",
    ],
    comparison: {
      headers: ["Sizing model", "Width applies to", "Typical feel"],
      rows: [
        ["content-box", "Content only", "Classic CSS behavior"],
        ["border-box", "Content + padding + border", "Friendlier sizing math"],
      ],
    },
    connections: [
      "Flexbox and responsive layouts become easier to size when box math is predictable.",
    ],
    bestPractices: [
      "Use border-box globally in many modern projects.",
      "Treat overflow as a clue to investigate, not just hide.",
    ],
    memoryHook: "Flow first, then special rules.",
    scenarios: [
      "A card row overflows even though widths looked safe on paper.",
      "A button feels too small because internal padding was never counted clearly.",
    ],
    summary: [
      "Normal flow is the baseline the browser starts from.",
      "Box-sizing changes how width math feels in practice.",
      "Overflow often reveals the real bug.",
    ],
    quickCheck: [
      "What changes when box-sizing becomes border-box?",
      "Why is overflow a useful debugging clue?",
    ],
  },
  {
    shortLabel: "R3",
    label: "Missing Foundation",
    name: "Color Contrast and Web Font Loading Discipline",
    category: "Fundamental",
    prerequisites: ["Color basics", "Typography basics"],
    why: [
      "Good-looking CSS still fails if text is unreadable or fonts load poorly.",
      "These are professional quality gates the course gestures toward but does not fully unpack.",
    ],
    eli5:
      "A fancy font is not helpful if the words become hard to read, and a pretty color is not helpful if it disappears into the background.",
    formal:
      "Color contrast measures perceptual difference between foreground and background, while font loading discipline concerns fallback behavior, request cost, and readable typography before and after font assets arrive.",
    underTheHood: [
      "The browser may paint fallback fonts before custom fonts finish loading.",
      "Color contrast determines whether the human eye can separate text from the surface behind it.",
    ],
    terminology: [
      "<strong>Contrast</strong> -> Difference in luminance and color that supports readability.",
      "<strong>Fallback font</strong> -> A backup font shown if the custom one is unavailable or delayed.",
      "<strong>Display swap</strong> -> A font-loading strategy that allows fallback text first.",
    ],
    foundation: [
      "Design choices are interface choices. Readability is part of engineering quality.",
      "Loaded fonts and layered backgrounds should always be checked with real content, not only empty mockups.",
    ],
    syntax: {
      title: "Readable overlay pattern",
      note: "Font + contrast mindset",
      code: `.hero-copy {
  color: #f8fafc;
}

.hero {
  background-image: linear-gradient(rgba(12, 16, 24, 0.62), rgba(12, 16, 24, 0.78)),
    url("hero.jpg");
}`,
      walkthrough: [
        "The overlay protects contrast for the text.",
      ],
      output: "The text stays readable on top of imagery.",
    },
    examples: [
      {
        title: "Example 1 — Good fallback stack",
        code: `font-family: "Instrument Serif", Georgia, serif;`,
        walkthrough: ["The custom font is preferred, but readable serif fallbacks remain."],
        output: "Typography stays graceful even if the first font fails.",
      },
      {
        title: "Example 2 — Poor contrast",
        code: `.note {
  color: #d9e2ec;
  background-color: #edf2f7;
}`,
        walkthrough: ["These values are too close for comfortable reading."],
        output: "The text becomes tiring or hard to read.",
      },
      {
        title: "Example 3 — Safer contrast",
        code: `.note {
  color: #1f2937;
  background-color: #f8fafc;
}`,
        walkthrough: ["Foreground and background separate more clearly."],
        output: "The note reads much more comfortably.",
      },
    ],
    mistakes: [
      {
        wrong: "Selecting fonts only by mood.",
        fix: "Check legibility, fallback, and weight range too.",
        why: "A font must perform, not only decorate.",
      },
      {
        wrong: "Testing contrast only against blank mockups.",
        fix: "Test real text lengths on real backgrounds.",
        why: "Actual reading conditions reveal the truth.",
      },
    ],
    debugging: [
      "Compare foreground and background together.",
      "Temporarily disable custom fonts in DevTools to see the fallback experience.",
    ],
    comparison: {
      headers: ["Choice", "Looks stylish?", "Actually usable?"],
      rows: [
        ["Low-contrast text", "Sometimes", "Often no"],
        ["Strong fallback stack", "Yes", "Yes"],
      ],
    },
    connections: [
      "Photo blog layouts, hero images, and Google Fonts all intersect here.",
    ],
    bestPractices: [
      "Treat readability as a core quality metric.",
      "Load only the font families and weights you truly need.",
    ],
    memoryHook: "Readable beats merely pretty.",
    scenarios: [
      "Text over photography.",
      "Custom brand fonts in a landing page hero.",
    ],
    summary: [
      "Good CSS is readable CSS.",
      "Color and typography decisions must survive real-world loading and viewing conditions.",
    ],
    quickCheck: [
      "Why are fallback fonts still important when using Google Fonts?",
      "What makes a stylish color choice fail in practice?",
    ],
  },
  {
    shortLabel: "R4",
    label: "Missing Foundation",
    name: "Mobile-First Breakpoint Thinking",
    category: "Fundamental",
    prerequisites: ["Media query basics"],
    why: [
      "Responsive work gets easier when you think in layers of enhancement instead of desktop-first patching.",
      "Even when a course example uses max-width rules, mobile-first thinking helps organize the system more clearly.",
    ],
    eli5:
      "Start with the smallest backpack that must fit everything. Then add pockets only when you have more room.",
    formal:
      "Mobile-first styling defines the smallest or simplest layout as the base state, then progressively enhances the interface at larger viewport widths using layered media queries.",
    underTheHood: [
      "Base rules always apply.",
      "Min-width queries add enhancements once thresholds are crossed.",
      "The browser reevaluates those conditions as viewport size changes.",
    ],
    terminology: [
      "<strong>Base styles</strong> -> The rules that apply everywhere unless overridden.",
      "<strong>Enhancement</strong> -> Additional styling introduced when more space exists.",
      "<strong>Progressive layering</strong> -> Building complexity upward instead of trimming downward.",
    ],
    foundation: [
      "A smaller default state forces clearer priority decisions.",
      "This often produces cleaner CSS than constantly shrinking a big desktop design after the fact.",
    ],
    syntax: {
      title: "Layered enhancement pattern",
      note: "Base first, then larger screens",
      code: `.grid {
  display: flex;
  flex-direction: column;
}

@media (min-width: 800px) {
  .grid {
    flex-direction: row;
  }
}`,
      walkthrough: [
        "The column layout is the default everywhere.",
        "The row layout activates only when there is enough width.",
      ],
      output: "The layout grows more complex as space allows.",
    },
    examples: [
      {
        title: "Example 1 — Base spacing",
        code: `.section {
  padding: 1rem;
}

@media (min-width: 960px) {
  .section {
    padding: 3rem;
  }
}`,
        walkthrough: ["Space grows as larger screens can support it."],
        output: "Small screens stay tighter, large screens breathe more.",
      },
      {
        title: "Example 2 — Nav stack to row",
        code: `nav ul {
  display: flex;
  flex-direction: column;
}

@media (min-width: 700px) {
  nav ul {
    flex-direction: row;
  }
}`,
        walkthrough: ["Small screens stack; larger screens spread out."],
        output: "The nav adapts progressively.",
      },
      {
        title: "Example 3 — Desktop-first override pile",
        code: `.hero { padding: 5rem 6rem; }
@media (max-width: 1200px) { .hero { padding: 4rem; } }
@media (max-width: 900px) { .hero { padding: 3rem; } }
@media (max-width: 600px) { .hero { padding: 1rem; } }`,
        walkthrough: ["This can work, but it often creates a longer override chain."],
        output: "The CSS may become more reactive and harder to maintain.",
      },
    ],
    mistakes: [
      {
        wrong: "Treating mobile-first as a religion instead of a useful organizing principle.",
        fix: "Use it where it clarifies the system, but always stay pragmatic.",
        why: "The goal is maintainable CSS, not ideology.",
      },
      {
        wrong: "Jumping straight into breakpoint overrides without deciding the smallest stable layout first.",
        fix: "Design the base experience deliberately before layering conditions.",
        why: "A stable default reduces later chaos.",
      },
    ],
    debugging: [
      "Test the base state with media queries mentally removed.",
      "Then layer each query one at a time and verify what changed.",
    ],
    comparison: {
      headers: ["Strategy", "Starting point", "Typical feel"],
      rows: [
        ["Mobile-first", "Smallest usable state", "Progressive enhancement"],
        ["Desktop-first", "Largest designed state", "Progressive trimming"],
      ],
    },
    connections: [
      "Responsive nav and Flexbox direction changes are clearer when layered this way.",
    ],
    bestPractices: [
      "Keep the base state readable and functional on its own.",
      "Add breakpoints only when the design truly needs them.",
    ],
    memoryHook: "Build the small backpack first.",
    scenarios: [
      "Stacking cards on mobile and spreading them on desktop.",
      "Scaling typography and spacing across breakpoints.",
    ],
    summary: [
      "Mobile-first is a useful mental model for cleaner responsive CSS.",
      "Base rules define the foundation; queries add enhancements where needed.",
    ],
    quickCheck: [
      "What is the benefit of a strong base state before breakpoints?",
      "How does mobile-first usually organize media queries?",
    ],
  },
];

const phase0Html = `
  <article class="utility-panel searchable" data-search="module overview syllabus extraction css selectors box model flexbox">
    <h3>A. Module Overview</h3>
    ${paragraphs([
      "This transcript bundle covers the full early CSS ramp of the course: <strong>06 - CSS The Very Basics</strong>, <strong>07 - The World of CSS Selectors</strong>, <strong>08 - The CSS Box Model</strong>, <strong>09 - Other Assorted Useful CSS Properties</strong>, and <strong>10 - Responsive CSS / Flexbox</strong>.",
      "Taken together, these sections teach the jump from plain HTML structure into visual authorship: styling text, targeting elements precisely, understanding box geometry, adding motion and imagery, and finally building responsive layouts with Flexbox and media queries.",
      "The practical skill outcome is not just 'knowing CSS properties.' It is being able to reason about a layout, debug a selector conflict, compose a coherent design system, and ship a responsive static site confidently.",
    ])}
  </article>

  <article class="utility-panel searchable" data-search="structured topic extraction syllabus tags difficulty mastery time">
    <h3>B. Structured Topic Extraction</h3>
    <div class="diagram-box">
      <pre class="ascii-diagram">📚 MODULE SYLLABUS: CSS Foundations to Responsive Layouts
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. CSS The Very Basics
   1.1 What CSS is and why it matters
   1.2 Rule anatomy: selectors, declarations, properties, values
   1.3 Including styles correctly
   1.4 Color and background-color
   1.5 RGB, named colors, hexadecimal notation
   1.6 Text properties, font size, font family
   1.7 🔧 Missing foundation: browser styling pipeline
2. The World of CSS Selectors
   2.1 Universal and element selectors
   2.2 ID and class selectors
   2.3 Descendant, child, and adjacent sibling selectors
   2.4 Attribute selectors
   2.5 Pseudo-classes and pseudo-elements
   2.6 Cascade, specificity, inline styles, !important, inheritance
   2.7 🔧 Missing foundation: DOM ancestry and selector matching
3. The CSS Box Model
   3.1 Width and height
   3.2 Border and border-radius
   3.3 Padding and margin
   3.4 Display property
   3.5 CSS units: px, %, em, rem
   3.6 🔧 Missing foundation: normal flow, box-sizing, overflow
4. Other Assorted Useful CSS Properties
   4.1 Opacity and alpha channels
   4.2 Position
   4.3 Transitions
   4.4 Transforms
   4.5 Background imagery
   4.6 Google Fonts
   4.7 Fancy button and photo blog codealongs
5. Responsive CSS / Flexbox
   5.1 Flex container and flex item mental model
   5.2 Main axis and cross axis
   5.3 flex-direction, justify-content, flex-wrap
   5.4 align-items, align-content, align-self
   5.5 flex-basis, grow, shrink, shorthand
   5.6 Media queries
   5.7 Responsive navigation capstone

🏷️ Tags: HTML, CSS, selectors, specificity, inheritance, box model, display, units, opacity, position, transitions, transforms, background images, Google Fonts, Flexbox, media queries, responsive design
📊 Difficulty Progression: Beginner → Solid beginner → Early intermediate
⏱️ Estimated Mastery Time: 38-48 focused hours</pre>
    </div>
  </article>

  <div class="two-col">
    <article class="utility-panel searchable" data-search="dependency map concepts relationships">
      <h3>C. Dependency Map</h3>
      <div class="diagram-box">
        <pre class="ascii-diagram">[HTML Structure]
      ↓
[CSS Syntax + Linking]
      ↓
[Colors + Text Properties] ──→ [Selectors]
      ↓                            ↓
[Box Model] ────────────────→ [Cascade + Specificity]
      ↓                            ↓
[Display + Units] ──────────→ [Position + Motion]
      ↓                            ↓
      └──────────────→ [Backgrounds + Fonts + Photo Rhythm]
                                 ↓
                        [Flexbox Fundamentals]
                                 ↓
                         [Media Queries]
                                 ↓
                     [Responsive Navigation Capstone]</pre>
      </div>
    </article>

    <article class="utility-panel searchable" data-search="knowledge gap detection beginner confusion points">
      <h3>D. Knowledge Gap Detection</h3>
      ${list([
        "The transcript teaches selectors quickly but assumes you can already picture the DOM as a tree of parents, children, and siblings.",
        "The box model section explains classic content-box behavior, but beginners usually also need an explicit explanation of <code>box-sizing</code> and overflow.",
        "Transitions and transforms are shown as cool tricks, but learners often need the deeper difference between layout changes and transform-based visual changes.",
        "Media queries are introduced through demos, but many beginners still need a stronger mental model for breakpoint strategy and why responsive design is content-driven.",
        "Google Fonts and background images are shown as practical tools, but the transcript does not dwell on readability, fallback fonts, and contrast discipline as much as a professional workflow would.",
      ])}
    </article>
  </div>

  <article class="utility-panel searchable" data-search="mastery roadmap learning order real world development">
    <h3>E. Mastery Roadmap</h3>
    ${ordered([
      "Lock in CSS rule anatomy and stylesheet linking first so every later property has a stable home.",
      "Learn colors, text properties, and selectors together because those are the first daily styling tools you will actually use.",
      "Move into the box model, display, and units so you can reason about geometry instead of just decoration.",
      "Add motion, positioning, backgrounds, and fonts once you can already control space and targeting.",
      "Finish with Flexbox and media queries so layout becomes adaptive, not static.",
      "Apply the whole stack in one CSS-first project where responsive navigation, editorial typography, hover states, photo rhythm, and Flexbox all work together.",
    ])}
    <p><strong>Learning plan note:</strong> this transcript is large, but it is one coherent module cluster. It is best treated as five linked mini-courses rather than one giant undifferentiated blob.</p>
  </article>
`;

const phase1Html = `
  <article class="utility-panel searchable" data-search="deep teaching mode css foundations">
    <h3>Deep Teaching Mode</h3>
    <p class="section-copy">Each topic below follows the same expanded teaching pattern so you can move from intuitive understanding to formal reasoning, syntax fluency, examples, debugging, and real-world usage.</p>
  </article>
  ${topicTemplate(foundationTopic)}
  ${coreTopics.map(topicTemplate).join("")}
`;

const phase2Html = `
  <article class="utility-panel searchable" data-search="interactive learning concept checks guided practice">
    <h3>Interactive Learning Mode</h3>
    <p>Work through these clusters right after the deep-teaching topics. They are arranged to mirror the module's natural learning sequence.</p>
  </article>

  <div class="project-grid">
    <article class="task-card searchable" data-search="css basics colors text syntax practice">
      <h3>Cluster 1: CSS Basics, Colors, and Typography</h3>
      ${ordered([
        "Explain in your own words what a selector and a declaration do.",
        "Why does a font-family usually include multiple fonts instead of only one?",
        "What is the difference between alpha transparency and opacity?",
      ])}
      <div class="quiz-block">
        <h3>Quick quiz</h3>
        <p>Which property changes the inside breathing room of a box?</p>
        <div class="quiz-options">
          <button class="quiz-option" type="button" data-feedback="Margin adds space outside the border, not inside it.">margin</button>
          <button class="quiz-option" type="button" data-correct="true" data-feedback="Correct. Padding adds internal breathing room between content and border.">padding</button>
          <button class="quiz-option" type="button" data-feedback="Border draws the edge but does not create inner spacing by itself.">border</button>
        </div>
        <div class="quiz-feedback"></div>
      </div>
      ${list([
        "Easy: Create one heading rule and one paragraph rule in an external stylesheet.",
        "Medium: Style a quote card with a dark background, light text, and a fallback font stack.",
        "Harder: Build a small hero copy block with readable line-height and a semi-transparent surface.",
        "Debugging drill: A custom font seems missing. Find whether the issue is the link, the family name, or the fallback.",
        "What-if drill: What changes visually if you reduce alpha on a panel background but leave the text color the same?",
      ])}
      <p><strong>Mastery means:</strong> you can link a stylesheet, write valid rules, and make typography and color decisions that actually improve readability.</p>
    </article>

    <article class="task-card searchable" data-search="selectors pseudo classes specificity practice">
      <h3>Cluster 2: Selectors, Cascade, and Specificity</h3>
      ${ordered([
        "When would you prefer a class selector over an ID selector?",
        "What is the structural difference between a child selector and a descendant selector?",
        "Why does <code>!important</code> usually signal the wrong debugging instinct first?",
      ])}
      <div class="quiz-block">
        <h3>Quick quiz</h3>
        <p>Which selector targets only direct child anchors of a footer?</p>
        <div class="quiz-options">
          <button class="quiz-option" type="button" data-feedback="This matches any descendant anchor inside the footer, not only direct children.">footer a</button>
          <button class="quiz-option" type="button" data-correct="true" data-feedback="Correct. The child combinator targets only direct children.">footer &gt; a</button>
          <button class="quiz-option" type="button" data-feedback="This matches only the immediate next sibling footer after an anchor, which is a different relationship.">a + footer</button>
        </div>
        <div class="quiz-feedback"></div>
      </div>
      ${list([
        "Easy: Style all buttons, then style only one reusable class of buttons differently.",
        "Medium: Use an attribute selector to target password inputs or special links.",
        "Harder: Recreate a hover and active state system for post cards or nav links.",
        "Debugging drill: A rule appears in DevTools but is crossed out. Explain the winning selector.",
        "What-if drill: What happens to your override strategy if you switch a class selector to an ID selector?",
      ])}
      <p><strong>Mastery means:</strong> you can target the right elements intentionally and explain why one rule wins over another.</p>
    </article>

    <article class="task-card searchable" data-search="box model display units practice">
      <h3>Cluster 3: Box Model, Display, and Units</h3>
      ${ordered([
        "Explain padding vs margin without using the words inside or outside.",
        "Why do spans often surprise beginners when width and height are applied?",
        "How do em and rem differ?",
      ])}
      <div class="quiz-block">
        <h3>Quick quiz</h3>
        <p>Which unit is anchored to the root font size?</p>
        <div class="quiz-options">
          <button class="quiz-option" type="button" data-feedback="Ems are relative to the current font context, which can compound.">em</button>
          <button class="quiz-option" type="button" data-correct="true" data-feedback="Correct. Rem is relative to the root font size.">rem</button>
          <button class="quiz-option" type="button" data-feedback="Percentages are relative to another measurement, often a parent box.">%</button>
        </div>
        <div class="quiz-feedback"></div>
      </div>
      ${list([
        "Easy: Build a pill badge using inline-block and padding.",
        "Medium: Create three cards with visible content, padding, border, and margin differences.",
        "Harder: Rewrite a pixel-based spacing system using rem values.",
        "Debugging drill: A card is wider than expected. Trace the total size math.",
        "What-if drill: What changes if you apply border-box sizing globally?",
      ])}
      <p><strong>Mastery means:</strong> you can predict how big an element will actually feel on the page and why.</p>
    </article>

    <article class="task-card searchable" data-search="motion backgrounds fonts flexbox media queries responsive nav">
      <h3>Cluster 4: Motion, Editorial Styling, Flexbox, and Responsiveness</h3>
      ${ordered([
        "Why is transform often a better hover-motion choice than nudging margin values?",
        "What problem does <code>background-size: cover</code> solve in hero sections?",
        "What is the first question to ask before choosing justify-content or align-items?",
        "Why should breakpoint decisions be driven by layout strain instead of device names?",
      ])}
      <div class="quiz-block">
        <h3>Quick quiz</h3>
        <p>Which property changes how flex items distribute along the main axis?</p>
        <div class="quiz-options">
          <button class="quiz-option" type="button" data-correct="true" data-feedback="Correct. Justify-content distributes items along the current main axis.">justify-content</button>
          <button class="quiz-option" type="button" data-feedback="Align-items works on the cross axis, not the main axis.">align-items</button>
          <button class="quiz-option" type="button" data-feedback="Flex-wrap decides line wrapping, not the actual spacing distribution.">flex-wrap</button>
        </div>
        <div class="quiz-feedback"></div>
      </div>
      ${list([
        "Easy: Recreate the classic hover button with transition and translateY.",
        "Medium: Build a simple three-across photo rhythm using repeated image widths and margins.",
        "Harder: Build a nav that becomes vertical at a chosen breakpoint.",
        "Debugging drill: A fixed or absolute element appears in the wrong spot. Find the positioning context issue.",
        "What-if drill: What changes if a flex row becomes a column at 700px?",
      ])}
      <p><strong>Mastery means:</strong> you can design and debug a polished responsive static page using CSS alone.</p>
    </article>
  </div>

  <article class="utility-panel searchable" data-search="active recall reflection flashcards">
    <h3>Reflection and Active Recall Prompts</h3>
    ${list([
      "Without looking, write the anatomy of a CSS rule from memory.",
      "Without looking, sketch the box model and label each layer.",
      "Without looking, write one example each of a class selector, a child selector, a pseudo-class, and a pseudo-element.",
      "Without looking, explain Flexbox axes to yourself before you touch any property names.",
      "Ask yourself what still feels like symbol memorization instead of actual reasoning. That is the exact topic to revisit in Phase 1.",
    ])}
  </article>
`;

const phase3Html = `
  <article class="utility-panel searchable" data-search="absolute fundamentals reinforcement">
    <h3>Absolute Fundamentals Reinforcement</h3>
    <p>The transcript moves fast once the symbols begin. These reinforcement modules slow down the unstated basics that beginners usually need in order to make the rest of the CSS system feel logical.</p>
  </article>
  ${reinforcementTopics.map(topicTemplate).join("")}
`;

const phase4Html = `
  <div class="project-grid">
    <article class="task-card searchable" data-search="real world use cases css daily work">
      <h3>1. Real-world use cases of each concept</h3>
      ${list([
        "<strong>Selectors + cascade</strong> -> Design systems, theme overrides, component states, form styling, and utility-layer debugging.",
        "<strong>Box model + display + units</strong> -> Cards, badges, buttons, navigation pills, editorial article layouts, and spacing systems.",
        "<strong>Opacity + transitions + transforms</strong> -> Hover buttons, image lifts, floating badges, overlays, and sticky/fixed UI accents.",
        "<strong>Backgrounds + web fonts + photo rhythm</strong> -> Marketing heroes, portfolio sites, galleries, and editorial landing pages.",
        "<strong>Flexbox + media queries</strong> -> Navigation bars, card rows, feature strips, responsive footers, and mobile layout adaptation.",
      ])}
    </article>

    <article class="task-card searchable" data-search="professional patterns implementation architecture">
      <h3>2. How professionals combine these concepts</h3>
      ${ordered([
        "Set typography, colors, and spacing tokens first so the page has a visual system.",
        "Use semantic HTML and class-based selectors to keep CSS maintainable.",
        "Build component shells with box-model clarity before adding motion or polish.",
        "Use Flexbox for one-dimensional layout problems and media queries only where the layout truly needs adaptation.",
        "Add hover, transition, transform, imagery, and web fonts last so polish sits on top of a stable structure.",
      ])}
    </article>

    <article class="task-card searchable" data-search="common bugs issues">
      <h3>3. Common real-world bugs</h3>
      ${list([
        "A selector is correct in your head but wrong in the real DOM structure.",
        "A component is wider than expected because padding and border were not counted clearly.",
        "A hover animation snaps because transition was defined on the wrong rule or not at all.",
        "A fixed or absolute element positions against the wrong ancestor.",
        "A nav works on desktop but becomes cramped because the breakpoint only changed direction, not spacing or font size.",
      ])}
    </article>
  </div>

  <article class="utility-panel searchable" data-search="practical drills code reading refactoring bug fixing">
    <h3>4. Practical drills</h3>
    <div class="level-grid">
      <div class="task-card">
        <h3>Mini exercise</h3>
        <p>Style a pull-quote card using font family, line-height, padding, border-radius, and a subtle background color.</p>
      </div>
      <div class="task-card">
        <h3>Bug-fix drill</h3>
        <p>A rule using <code>footer &gt; a</code> is not affecting the footer links. Inspect the HTML and explain why.</p>
      </div>
      <div class="task-card">
        <h3>Code-reading drill</h3>
        <p>Read a CSS block with <code>position</code>, <code>top</code>, <code>transition</code>, and <code>transform</code>. Predict the visual effect before loading it.</p>
      </div>
      <div class="task-card">
        <h3>Refactor drill</h3>
        <p>Replace a brittle selector chain with a clearer class-based approach while preserving the visual result.</p>
      </div>
      <div class="task-card">
        <h3>Build-this-feature</h3>
        <p>Create a CSS-only image card that lifts on hover, reveals a tinted overlay, and stays readable on mobile.</p>
      </div>
      <div class="task-card">
        <h3>Identify what&apos;s wrong</h3>
        <p>A gallery meant to show three images per row overflows instead. Audit the width, margin math, and box model assumptions.</p>
      </div>
    </div>
  </article>
`;

const phase5Html = `
  <article class="utility-panel searchable" data-search="mastery task system levels">
    <h3>Mastery Task System</h3>
    <p>These tasks climb from raw concept clarity to applied layout work and finally to a full CSS-only capstone. Move in order. If one level feels shaky, loop back instead of pushing ahead mechanically.</p>
  </article>

  <div class="project-grid">
    <article class="task-card searchable" data-search="level 1 foundation tasks">
      <h3>Level 1 — Foundation Tasks</h3>
      ${list([
        "Write one valid CSS rule with two declarations.",
        "Create a class selector and an ID selector and explain when each is appropriate.",
        "Draw the box model from memory and label the layers.",
        "Name one fixed unit and two relative units.",
      ])}
    </article>

    <article class="task-card searchable" data-search="level 2 applied tasks">
      <h3>Level 2 — Applied Tasks</h3>
      ${list([
        "Style a call-to-action button with hover, transition, and transform.",
        "Build a two-font typography system with a heading font and a body font.",
        "Create a flex row of three cards that wrap gracefully.",
      ])}
    </article>

    <article class="task-card searchable" data-search="level 3 combined tasks">
      <h3>Level 3 — Combined Tasks</h3>
      ${list([
        "Build an article card using class selectors, pseudo-classes, padding, border, and rem spacing.",
        "Create a hero section with a background image, readable overlay, and Flexbox action row.",
      ])}
    </article>

    <article class="task-card searchable" data-search="level 4 debugging repair tasks">
      <h3>Level 4 — Debugging & Repair</h3>
      ${codeBlock({
        title: "Find the bug — Selector mismatch",
        note: "Two logic issues",
        code: `footer > a {
  color: steelblue;
}

footer nav a {
  color: coral;
}`,
        walkthrough: [
          "If you expected all footer links to become steelblue, the child selector is too narrow.",
          "Only direct child anchors of footer get steelblue. Nested nav links match the second rule instead.",
          "Fix by deciding which relationship you actually want and writing the selector honestly.",
        ],
      })}
      ${codeBlock({
        title: "Find the bug — Flex alignment confusion",
        note: "Axis mistake",
        code: `.nav {
  display: flex;
  flex-direction: column;
  justify-content: center;
}`,
        walkthrough: [
          "With a column direction, justify-content operates vertically.",
          "If the goal was horizontal centering, align-items was probably the missing property.",
        ],
      })}
    </article>

    <article class="task-card searchable" data-search="level 5 predict output tasks">
      <h3>Level 5 — Predict the Output</h3>
      ${codeBlock({
        title: "Predict this layout behavior",
        note: "Think before rendering",
        code: `.badge {
  display: inline;
  width: 200px;
  padding: 16px;
}`,
        walkthrough: [
          "Inline elements do not treat width like a block box would.",
          "Padding will still affect the rendered space, but width will not behave as a normal block width here.",
        ],
        output: "The badge does not behave like a 200px-wide block box until display changes.",
      })}
    </article>

    <article class="task-card searchable" data-search="level 6 feature tasks">
      <h3>Level 6 — Practical Feature Tasks</h3>
      ${list([
        "Build a CSS-only responsive nav that changes from row to stacked mobile layout.",
        "Create a photo gallery with consistent margins and a branded heading strip.",
      ])}
    </article>

    <article class="task-card searchable" data-search="level 7 mini projects">
      <h3>Level 7 — Mini Projects</h3>
      ${list([
        "A hover-button style playground with multiple motion states.",
        "A one-page photo journal inspired by the course photo blog, but with stronger editorial hierarchy.",
      ])}
    </article>

    <article class="task-card searchable" data-search="level 8 teach it back">
      <h3>Level 8 — Teach It Back</h3>
      <p><strong>Prompt:</strong> Explain the box model to a 10-year-old without using the words <code>padding</code>, <code>margin</code>, <code>border</code>, or <code>content</code>.</p>
      <div class="hint-box">
        <summary>Model answer</summary>
        <p>Imagine a framed picture hanging on a wall. There is the picture itself, some breathing room around it, the frame around that, and empty wall space around the whole thing before the next picture starts.</p>
      </div>
    </article>

    <article class="task-card searchable" data-search="level 9 mastery challenge">
      <h3>Level 9 — Mastery Challenge</h3>
      <p>Build a polished CSS-only studio landing page with a responsive navigation bar, editorial typography, a photo rhythm section, selector-driven component states, hover motion, and a Flexbox-based feature grid. That is exactly what the companion project demonstrates.</p>
    </article>
  </div>
`;

const projectFileTree = `📁 module-06-10-mastery-hub/
├── 📄 index.html
├── 📄 README.md
├── 📁 assets/
│   ├── 📁 css/
│   │   ├── 📄 reset.css
│   │   ├── 📄 variables.css
│   │   ├── 📄 layout.css
│   │   ├── 📄 components.css
│   │   └── 📄 responsive.css
│   └── 📁 js/
│       ├── 📄 app.js
│       └── 📁 content/
│           └── 📄 mastery-data.js
└── 📁 projects/
    └── 📁 marathon-mastery-site/
        ├── 📄 index.html
        └── 📁 assets/
            ├── 📁 css/
            └── 📁 js/`;

const phase6Html = `
  <article class="utility-panel searchable" data-search="project recommendation concept mapping">
    <h3>A. Project Recommendation</h3>
    <div class="project-grid">
      <div class="task-card">
        <h3>Idea 1 — Selector Social Feed</h3>
        <p>A stylized post feed inspired by the selector section, with badges, link states, hover actions, and hierarchy-driven typography.</p>
      </div>
      <div class="task-card">
        <h3>Idea 2 — Editorial Photo Journal</h3>
        <p>A photo blog-inspired site using background imagery, Google Fonts, balanced margins, and responsive gallery rhythm.</p>
      </div>
      <div class="task-card">
        <h3>Idea 3 — Cascade Atelier</h3>
        <p>A CSS-first creative studio microsite that combines editorial hero design, selector-driven cards, box-model demos, hover motion, Flexbox sections, and responsive navigation.</p>
      </div>
    </div>
    <div class="callout is-accent">
      <strong>Recommended pick: Cascade Atelier</strong>
      <p>It uses the widest meaningful spread of the module: core CSS syntax, selectors, cascade, box model, transitions, transforms, backgrounds, Google Fonts, Flexbox, and media queries, all without needing JavaScript.</p>
    </div>
    ${comparisonTable({
      headers: ["Concept from transcript", "How it appears in the website"],
      rows: [
        ["Selectors and specificity", "Stateful cards, nav links, attribute-based accents, nested layout rules"],
        ["Text properties and font family", "Editorial heading system and readable body rhythm"],
        ["Box model and display", "Framed specimen cards, pills, spacing system, inline-block labels"],
        ["Transitions and transforms", "Hover buttons and gallery card lift effects"],
        ["Backgrounds and Google Fonts", "Hero art direction and typography identity"],
        ["Flexbox", "Nav layout, feature band, gallery rhythm, CTA rows"],
        ["Media queries", "Mobile nav behavior and responsive section adaptation"],
      ],
    })}
  </article>

  <div class="two-col">
    <article class="utility-panel searchable" data-search="planning target users features mvp">
      <h3>B. Project Planning</h3>
      ${list([
        "<strong>Project concept</strong> -> A CSS-only creative studio launch page called Cascade Atelier.",
        "<strong>Target users</strong> -> Beginners learning CSS who want one polished example showing how design fundamentals combine into a real landing page.",
        "<strong>MVP features</strong> -> responsive nav, editorial hero, selector-driven feature cards, box-model specimen section, motion buttons, photo rhythm gallery, final CTA.",
        "<strong>Advanced features</strong> -> layered background treatment, attribute-based card variants, CSS-only selector lab filters, subtle hover choreography.",
        "<strong>Stretch goals</strong> -> theme variants, print stylesheet, alternate gallery mode, motion-reduced variant notes.",
      ])}
    </article>

    <article class="utility-panel searchable" data-search="design system palette typography spacing breakpoints">
      <h3>C. Design System</h3>
      ${list([
        "<strong>Primary</strong> -> #ff7a59",
        "<strong>Secondary</strong> -> #55d2c9",
        "<strong>Accent</strong> -> #d9f06e",
        "<strong>Background</strong> -> #0c1417",
        "<strong>Text</strong> -> #f2f7f4",
        "<strong>Headings</strong> -> Syne, 500-800",
        "<strong>Body</strong> -> Plus Jakarta Sans, 400-800",
        "<strong>Code</strong> -> IBM Plex Mono",
        "<strong>Spacing scale</strong> -> 4, 8, 12, 16, 24, 32, 48, 72",
        "<strong>Breakpoints</strong> -> 460px, 640px, 860px, 1100px",
      ])}
    </article>
  </div>

  <article class="utility-panel searchable" data-search="visual planning sitemap component tree user flow">
    <h3>D-E. Visual Planning and File Structure</h3>
    <div class="diagram-box">
      <pre class="ascii-diagram">Sitemap
┌─ Hero / Studio intro
├─ Concept stripe
├─ Selector stories
├─ Box model specimens
├─ Motion lab buttons
├─ Photo journal
└─ Final CTA

User flow
[Land on hero] → [Scan studio promise] → [See CSS concepts in sections]
      ↓                        ↓
[Explore selector cards]   [Jump to photo journal]
      ↓                        ↓
[Inspect responsive nav + hover polish] → [Open mastery hub / keep studying]</pre>
    </div>
    <div class="diagram-box">
      <pre class="ascii-diagram">${projectFileTree}</pre>
    </div>
  </article>

  <article class="utility-panel searchable" data-search="implementation plan professionalization resume">
    <h3>F-I. Implementation, Professionalization, and Portfolio Framing</h3>
    ${ordered([
      "Start with semantic HTML sections and a CSS-only responsive nav so structure and accessibility are stable first.",
      "Define the type system, color palette, and spacing rhythm before styling any fancy sections.",
      "Build the box-model and selector-driven components next so the course concepts stay visible instead of hidden behind generic UI patterns.",
      "Add motion, transforms, background layering, and gallery polish after the layout is already working responsively.",
      "Professionalize with clear file separation, readable selectors, restrained hover motion, and contrast-safe typography.",
      "Frame the finished project on a resume as a CSS-first responsive microsite demonstrating advanced selector usage, layout reasoning, and pure-CSS interaction design.",
    ])}
  </article>
`;

const phase7Html = `
  <article class="utility-panel searchable" data-search="build execution summary walkthrough">
    <h3>Build Execution Mode Summary</h3>
    <p>The companion project is fully built in <strong>./projects/marathon-mastery-site/</strong>. It stays intentionally CSS-first so the module concepts remain front and center.</p>
  </article>

  <div class="project-grid">
    <article class="task-card searchable" data-search="companion html file">
      <h3>📄 index.html</h3>
      ${list([
        "Concepts demonstrated: semantic HTML, navigational structure, class-based component hooks, attribute-based styling hooks, gallery and CTA sections.",
        "Why it matters: good CSS starts with clean structure and predictable hooks.",
        "How to test: resize from mobile to desktop, tab through navigation, inspect section hierarchy in DevTools.",
      ])}
    </article>
    <article class="task-card searchable" data-search="companion css files">
      <h3>📄 companion CSS files</h3>
      ${list([
        "Concepts demonstrated: cascade layers by file purpose, selectors, box model, motion, background images, fonts, Flexbox, and media queries.",
        "Why it matters: the CSS is the product here, not just decoration on top.",
        "How to test: verify hover states, gallery rhythm, nav breakpoint behavior, and spacing consistency.",
      ])}
    </article>
    <article class="task-card searchable" data-search="companion js file">
      <h3>📄 main.js</h3>
      ${list([
        "Concept demonstrated: restraint. The companion build intentionally needs no JavaScript to prove how much polish CSS alone can deliver in this module.",
        "Why it matters: scope discipline is part of professional architecture too.",
        "How to test: confirm the page works and remains understandable without any script dependency.",
      ])}
    </article>
  </div>

  <article class="utility-panel searchable" data-search="testing likely bugs">
    <h3>Testing and likely bugs</h3>
    ${list([
      "If the nav feels crowded on mobile, inspect flex wrapping, link widths, and the breakpoint where the CTA drops below the links.",
      "If hover motion feels abrupt, confirm the transition lives on the base state rather than only on the hover state.",
      "If the photo rhythm breaks, inspect the image widths, gap math, and wrapping behavior together.",
      "If text becomes unreadable on the hero, inspect background overlay contrast before changing the type size.",
    ])}
  </article>
`;

const phase8Html = `
  <article class="utility-panel searchable" data-search="recap cheat sheet">
    <h3>Ultra Recap and Cheat Sheets</h3>
  </article>

  <div class="two-col">
    <article class="utility-panel searchable" data-search="fundamentals cheat sheet">
      <h3>Fundamentals Cheat Sheet</h3>
      ${list([
        "CSS rule = selector + declaration block.",
        "Classes scale better for repeated styling; IDs are for unique hooks.",
        "Padding is internal space, margin is external space.",
        "Display changes box behavior; units change measurement logic.",
        "Flexbox is one-dimensional layout; media queries make that layout conditional.",
      ])}
    </article>
    <article class="utility-panel searchable" data-search="syntax cheat sheet">
      <h3>Syntax Cheat Sheet</h3>
      ${codeBlock({
        title: "Core patterns",
        note: "Fast reference",
        code: `h1 { color: #1d3557; }
.card { padding: 1rem; margin: 1rem; }
.post a:hover { text-decoration: underline; }
footer > a { color: steelblue; }
.pill { display: inline-block; }
.hero { background-size: cover; }
.row { display: flex; gap: 1rem; }
@media (max-width: 768px) { .row { flex-direction: column; } }`,
        walkthrough: [
          "Base rule syntax.",
          "Box model spacing.",
          "Pseudo-class state.",
          "Child combinator.",
          "Display mode shift.",
          "Background handling.",
          "Flexbox layout.",
          "Responsive override.",
        ],
      })}
    </article>
  </div>

  <article class="utility-panel searchable" data-search="common mistakes debugging developer thinking">
    <h3>Debugging and common mistakes cheat sheet</h3>
    ${list([
      "If a rule does not show in DevTools, suspect file linking or selector mismatch first.",
      "If a rule is crossed out, suspect cascade or specificity next.",
      "If a box is too large, inspect padding, border, margin, and box-sizing together.",
      "If hover motion snaps, define transition on the base state.",
      "Think like a developer: inspect the DOM, inspect the matched styles, inspect the box model, then change the smallest thing that proves the theory.",
    ])}
  </article>
`;

const phase9Html = `
  <article class="utility-panel searchable" data-search="mastery assessment rubric checklist">
    <h3>Final Mastery Assessment</h3>
    <p>The question bank below matches the required categories and is tuned to CSS reasoning, implementation, debugging, and design decisions.</p>
  </article>

  <div class="project-grid">
    <article class="question-card searchable" data-search="conceptual questions">
      <h3>Conceptual questions (20)</h3>
      ${ordered([
        "What is CSS and what problem does it solve?",
        "What are the two parts of a CSS rule?",
        "Why is external stylesheet linking important?",
        "What is the difference between a class and an ID selector?",
        "How does a descendant selector differ from a child selector?",
        "What is a pseudo-class?",
        "What is a pseudo-element?",
        "What is the cascade?",
        "What is specificity?",
        "Why is <code>!important</code> risky?",
        "What does inheritance mean in CSS?",
        "What is the box model?",
        "What is the difference between padding and margin?",
        "Why can a box appear larger than its declared width?",
        "What is the difference between block and inline display?",
        "How do em and rem differ?",
        "What problem do transitions solve?",
        "Why are transforms powerful for motion work?",
        "What problem does Flexbox solve especially well?",
        "What does a media query let you do?",
      ])}
    </article>

    <article class="question-card searchable" data-search="practical coding questions">
      <h3>Practical coding questions (10)</h3>
      ${ordered([
        "Write a rule that styles all <code>h2</code> elements with a hex color.",
        "Write a class selector for a card with padding and border-radius.",
        "Write a child selector that targets only direct footer links.",
        "Write a hover rule that underlines links.",
        "Write a border-box reset.",
        "Write a rule that makes a span behave like an inline-block pill.",
        "Write a hero background rule using <code>background-size: cover</code>.",
        "Write a Flexbox row with a gap between items.",
        "Write a flex shorthand value that allows cards to grow and shrink from a 260px basis.",
        "Write a media query that stacks a row into a column below 768px.",
      ])}
    </article>

    <article class="question-card searchable" data-search="debugging challenges">
      <h3>Debugging challenges (5)</h3>
      ${ordered([
        "A stylesheet is linked but no styles apply anywhere.",
        "A child selector is not styling the nested anchors you expected.",
        "A card is wider than its declared width.",
        "A hover effect jumps instead of animating smoothly.",
        "A flex nav stays horizontal on mobile even though a media query exists.",
      ])}
    </article>

    <article class="question-card searchable" data-search="architecture questions">
      <h3>Architecture / design questions (5)</h3>
      ${ordered([
        "When should you prefer class-based styling over deep structural selectors?",
        "How would you split CSS across files for a small but growing static site?",
        "How would you choose breakpoints for a landing page?",
        "What makes a typography system readable and maintainable?",
        "What part of a CSS-only page should you verify before adding motion polish?",
      ])}
    </article>

    <article class="question-card searchable" data-search="difference questions">
      <h3>Explain the difference (5)</h3>
      ${ordered([
        "Padding vs margin",
        "Child selector vs descendant selector",
        "Opacity vs alpha channel",
        "em vs rem",
        "justify-content vs align-items",
      ])}
    </article>

    <article class="question-card searchable" data-search="scenario questions">
      <h3>Scenario questions (5)</h3>
      ${ordered([
        "A page looks generic after basic CSS. What would you strengthen first: typography, spacing, or motion, and why?",
        "A hero image is beautiful but the text is unreadable. What CSS moves do you try first?",
        "A nav works on desktop but crowds on mobile. Which properties do you inspect first?",
        "A hover button feels cheap. What small CSS improvements usually help?",
        "A photo gallery wraps awkwardly. What measurements do you inspect together?",
      ])}
    </article>

    <article class="question-card searchable" data-search="optimization performance questions">
      <h3>Optimization and performance challenges (3)</h3>
      ${ordered([
        "Why is it often smarter to animate transform than margin or top for small hover motion?",
        "How can you keep font loading from becoming unnecessarily heavy?",
        "What is a simple way to avoid overly complex breakpoint sprawl?",
      ])}
    </article>

    <article class="question-card searchable" data-search="final project challenge">
      <h3>Final comprehensive challenge</h3>
      <p>Build a CSS-only creative microsite with a responsive nav, editorial hero, card system, hover motion, background imagery, and a Flexbox photo rhythm section that adapts cleanly on mobile.</p>
    </article>
  </div>

  <article class="utility-panel searchable" data-search="answer expectations rubric">
    <h3>Answer expectations and rubric</h3>
    ${list([
      "<strong>Beginner-level answer</strong> -> knows the basic names but may still confuse relationships, axis logic, or spacing roles.",
      "<strong>Intermediate-level answer</strong> -> explains the why, writes clean examples, and can diagnose common CSS bugs with DevTools.",
      "<strong>Master-level answer</strong> -> connects design, layout, cascade, responsiveness, and maintainability into one coherent explanation.",
      "<strong>Grading rubric</strong> -> 1 = vague, 3 = mostly usable, 5 = accurate, connected, and independently applicable.",
    ])}
  </article>

  <article class="utility-panel searchable" data-search="self assessment checklist">
    <h3>Self-assessment checklist</h3>
    ${list([
      "Rate 1-5: I can explain CSS rule anatomy to a non-programmer.",
      "Rate 1-5: I can choose selectors intentionally instead of guessing.",
      "Rate 1-5: I can debug spacing and box-model issues confidently.",
      "Rate 1-5: I can use transitions, transforms, and backgrounds tastefully.",
      "Rate 1-5: I can build a responsive Flexbox layout without copying blindly.",
      "Target: score 4+ before moving on.",
    ])}
  </article>
`;

const phase10Html = `
  <article class="utility-panel searchable" data-search="expert insights next steps">
    <h3>Expert Insights and Next Steps</h3>
    <div class="two-col">
      <div class="task-card">
        <h3>Professional insights</h3>
        ${list([
          "Performance: prefer transform-based hover motion and load only the font weights you truly need.",
          "Accessibility: readable line-height, contrast, focus states, and touch-friendly nav spacing matter as much as visual style.",
          "SEO: semantic headings, image alt text, and meaningful content structure still matter even in CSS-heavy projects.",
          "Design systems: professionals eventually turn repeated color, spacing, and type decisions into reusable tokens and utilities.",
          "Testing: responsive mode, keyboard navigation, and DevTools box-model inspection should become standard habits, not special events.",
        ])}
      </div>
      <div class="task-card">
        <h3>Where to go next</h3>
        ${ordered([
          "Deeper layout with CSS Grid",
          "Animation timing, easing, and motion accessibility",
          "Component-level state once you start adding JavaScript to your styled pages",
          "A second responsive project where you design the layout system from scratch",
          "Component-based thinking in a larger frontend stack once your CSS mental model is solid",
        ])}
      </div>
    </div>
  </article>
`;

export const masteryData = {
  heroLede:
    "This deliverable transforms 56 lessons from sections 6 to 10 into a structured CSS learning system: transcript analysis, deep teaching, drills, mastery tasks, project architecture, a finished CSS-only companion build, and assessment loops that turn isolated property knowledge into real layout confidence.",
  highlights: [
    { label: "Sections", value: "5 linked CSS sections" },
    { label: "Lessons", value: "56 lessons" },
    { label: "Topics", value: "30+ extracted concepts" },
    { label: "Deliverables", value: "Hub + CSS-only project" },
  ],
  phases: [
    {
      id: "phase-0",
      navTitle: "Phase 0",
      navHint: "Analysis and extraction",
      eyebrow: "Phase 0 — Transcript analysis",
      title: "Map the CSS curriculum before teaching it",
      lede:
        "Before we teach, we extract the real topic structure, hidden prerequisites, likely confusion points, and the easiest learning order for sections 6-10.",
      summary: [
        { label: "Focus", value: "Syllabus, dependencies, gaps" },
        { label: "Transcript scope", value: "Sections 6-10" },
        { label: "Difficulty", value: "Beginner to early intermediate" },
      ],
      html: phase0Html,
    },
    {
      id: "phase-1",
      navTitle: "Phase 1",
      navHint: "Deep teaching mode",
      eyebrow: "Phase 1 — Expanded teaching",
      title: "Teach CSS better than the course did",
      lede:
        "These topic modules slow the transcript down, backfill missing foundations, and connect each CSS idea to real-world reasoning and implementation.",
      summary: [
        { label: "Deep dives", value: "12 major topics" },
        { label: "Pattern", value: "Why, syntax, examples, debugging" },
        { label: "Goal", value: "Conceptual + practical fluency" },
      ],
      html: phase1Html,
    },
    {
      id: "phase-2",
      navTitle: "Phase 2",
      navHint: "Checks and guided practice",
      eyebrow: "Phase 2 — Interactive learning",
      title: "Turn passive reading into active recall",
      lede:
        "These clusters ask you to explain, predict, practice, and debug right after each concept family, which is how real retention forms.",
      summary: [
        { label: "Includes", value: "Concept checks + drills" },
        { label: "Best use", value: "After each topic cluster" },
        { label: "Outcome", value: "Faster recall and stronger debugging" },
      ],
      html: phase2Html,
    },
    {
      id: "phase-3",
      navTitle: "Phase 3",
      navHint: "Fundamentals reinforcement",
      eyebrow: "Phase 3 — Reinforcement",
      title: "Backfill the hidden basics the transcript assumed",
      lede:
        "These reinforcement topics pause the advanced flow and teach the foundations that many CSS sections quietly depend on.",
      summary: [
        { label: "Includes", value: "DOM, flow, sizing, contrast" },
        { label: "Why", value: "Remove hidden beginner gaps" },
        { label: "Payoff", value: "Cleaner mental models" },
      ],
      html: phase3Html,
    },
    {
      id: "phase-4",
      navTitle: "Phase 4",
      navHint: "Practical application",
      eyebrow: "Phase 4 — Practical usage",
      title: "See how professionals actually use these CSS ideas",
      lede:
        "This phase connects the transcript concepts to everyday frontend work, common implementation patterns, and realistic bug types.",
      summary: [
        { label: "Focus", value: "Use cases + patterns" },
        { label: "Includes", value: "Bug drills + feature drills" },
        { label: "Lens", value: "Think like a developer" },
      ],
      html: phase4Html,
    },
    {
      id: "phase-5",
      navTitle: "Phase 5",
      navHint: "Task ladder",
      eyebrow: "Phase 5 — Mastery tasks",
      title: "Climb from syntax familiarity to real capability",
      lede:
        "These tasks deliberately progress from small syntax wins to debugging, prediction, and full CSS capstone work.",
      summary: [
        { label: "Levels", value: "9 mastery levels" },
        { label: "Starts at", value: "Rule clarity and box reasoning" },
        { label: "Ends at", value: "Responsive capstone confidence" },
      ],
      html: phase5Html,
    },
    {
      id: "phase-6",
      navTitle: "Phase 6",
      navHint: "Project architecture",
      eyebrow: "Phase 6 — Project planning",
      title: "Design a real project around the module",
      lede:
        "This project-planning phase turns the module concepts into one coherent, portfolio-worthy CSS-first build.",
      summary: [
        { label: "Recommended project", value: "Cascade Atelier" },
        { label: "Stack", value: "HTML + CSS only" },
        { label: "Why", value: "Maximum concept coverage" },
      ],
      html: phase6Html,
    },
    {
      id: "phase-7",
      navTitle: "Phase 7",
      navHint: "Build execution",
      eyebrow: "Phase 7 — AI agent build mode",
      title: "Connect the teaching plan to the finished build",
      lede:
        "This walkthrough explains how the actual companion project implements the planned CSS concepts and how to test it.",
      summary: [
        { label: "Companion path", value: "./projects/marathon-mastery-site/" },
        { label: "Implementation style", value: "CSS-first responsive site" },
        { label: "Testing lens", value: "Responsiveness, readability, polish" },
      ],
      html: phase7Html,
    },
    {
      id: "phase-8",
      navTitle: "Phase 8",
      navHint: "Cheat sheets",
      eyebrow: "Phase 8 — Ultra recap",
      title: "Compress the module into high-signal references",
      lede:
        "When you need the fast review version, this phase gives you the memory hooks, syntax patterns, and debugging cues.",
      summary: [
        { label: "Mode", value: "High-density reference" },
        { label: "Best for", value: "Review before practice" },
        { label: "Includes", value: "Syntax + debugging sheets" },
      ],
      html: phase8Html,
    },
    {
      id: "phase-9",
      navTitle: "Phase 9",
      navHint: "Assessment",
      eyebrow: "Phase 9 — Final mastery assessment",
      title: "Stress-test what you actually know about CSS",
      lede:
        "This assessment checks explanation ability, coding fluency, debugging logic, and design judgment instead of surface memorization.",
      summary: [
        { label: "Question groups", value: "8 categories" },
        { label: "Rubric", value: "Beginner to master" },
        { label: "Goal", value: "Honest self-evaluation" },
      ],
      html: phase9Html,
    },
    {
      id: "phase-10",
      navTitle: "Phase 10",
      navHint: "Expert insights",
      eyebrow: "Phase 10 — Professional next steps",
      title: "Finish with professional CSS perspective",
      lede:
        "This phase zooms out to performance, accessibility, responsive discipline, and the next topics that naturally build on these CSS foundations.",
      summary: [
        { label: "Angle", value: "Professional practice" },
        { label: "Topics", value: "Perf, a11y, testing, design systems" },
        { label: "Next move", value: "Grid, JS, and larger frontend systems" },
      ],
      html: phase10Html,
    },
  ],
};
