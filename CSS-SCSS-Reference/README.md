# CSS and SCSS reference for the Nucamp projects

Use the project map to find the stylesheet a page actually loads, the recipe tables to choose a technique, and the [source index](SOURCE-INDEX.md) to look up declaration values, HTML classes, embedded styles, stylesheet links, JavaScript style changes, and package settings.

The survey covers workspace web source files and source members in 12 ZIP archives, including older project copies and JavaScript lesson demos. The manual treats installed libraries, generated bundles, cache files, and the saved course webpage as supporting assets. The PDF lessons and other binary course materials were inventoried by filename.

## Project map

Paths in this table are relative to the workspace. The two Nucampsite projects have separate styles and build settings.

| Project | Entry and styling |
| --- | --- |
| Fundamentals Week 2, CSS Corner Cafe | [CSSCornerCafe.html](../WebDev/1-Web-Dev-Fundamentals/WebDev/Week%202/CSSCornerCafe.html) links a local CSS file. It demonstrates body fonts, a heading font shorthand, table width, and block labels and buttons. |
| Fundamentals Week 3, Bootstrap practice | [bootstrap-practice.html](../WebDev/1-Web-Dev-Fundamentals/WebDev/Week%203%20-%20Lessons/bootstrap-practice.html) demonstrates the responsive Bootstrap grid, cards, buttons, and utilities. |
| Fundamentals Week 3, Nucampsite custom | [index.html](../WebDev/1-Web-Dev-Fundamentals/WebDev/Week%203/Nucampsite%20custom/index.html) loads CDN libraries and local CSS for the base styles, hero, main content, and footer. About and contact omit the main-content sheet. The Code Challenge ZIP contains a version of this project. |
| Fundamentals Week 3, Nucampsite | [index.html](../WebDev/1-Web-Dev-Fundamentals/WebDev/Week%203/Nucampsite/index.html) loads Bootstrap, Font Awesome 4, Bootstrap Social, Google Fonts, three SCSS entry sheets, and plain main-content CSS. The base SCSS imports modal and review partials. CSS versions and copy pages preserve alternate layouts and palettes. |
| Fundamentals Week 4, Coffee Shop | [index.html](../WebDev/1-Web-Dev-Fundamentals/WebDev/Week%204/coffeeshop/index.html) loads Bootstrap, Bootstrap Social, Font Awesome 4, Google Fonts, and `css/styles.scss`. Study the card Flexbox layout, footer Grid, mobile breakpoint, and shared button placeholder. |
| Fundamentals Profile | [profile.html](../WebDev/1-Web-Dev-Fundamentals/WebDev/Profile/profile.html) and `hobbies.html` link base, header, and footer SCSS. Study the hero gradient, tabs, carousel, and footer grid. The separate `public/index.html` contains embedded styling and has a different purpose from the Parcel entry. |
| JavaScript Week 4, Nucampsite | [index.html](../WebDev/2-Javascript/Week%204/nucampsite/nucampsite/index.html) loads Bootstrap, Font Awesome 6 styles, Google Fonts, and `css/styles.scss`. The base imports modal, review, and weather partials. The ZIP snapshot has a different source set, including a version without the weather partial. |
| JavaScript Week 5, News App | [index.html](../WebDev/2-Javascript/Week%205/news-app/index.html) links Bootstrap and `styles.scss`. Study the compact image/text layout, shrinkable text column, wrapping for long strings, and modal heading colors. |
| Standalone JavaScript exercises | Dating Form, Shopping List, Random Color, Matching Game, and Cats use embedded CSS. Color Guessing, Random Color, Matching Game, Cats, and Trivia change styling from JavaScript. `DiceGame.css` is empty. The ZIP demos add more DOM and event-driven styling examples. |

## Choose how to apply a style

| Pattern | Example and when to use it |
| --- | --- |
| External CSS | `<link rel="stylesheet" href="styles.css">` shares style rules across pages or keeps one page's markup readable. Open a plain HTML/CSS page directly or serve its folder locally. |
| Embedded CSS | Put `<style> label { display: block; } </style>` inside the document head for a small exercise contained in one file. |
| Inline CSS | `style="margin-right: 50px"` changes one element. Use a class when the same styling belongs on multiple elements. |
| Sass via Parcel | `<link rel="stylesheet" href="css/styles.scss">` is a Parcel input. Run Parcel so it resolves the Sass dependency graph and writes browser-readable CSS. |
| Selector | `label` matches elements, `.card` matches a class, and `#weather` matches an ID. `header h2` matches descendants and `.content-heading.align-right` requires both classes on one element. |
| Group and state | `h1, h2, h3` shares typography. `.nav-link:hover` targets a pointer state. Add a focus style for keyboard interaction. `:root` provides page-wide custom property defaults. |
| Cascade | Load vendor CSS before project overrides. When origin, importance, layer, and specificity are equal, the later rule wins. In DevTools, inspect the computed style and trace crossed-out declarations to their source. |
| Runtime styling | `element.style.top = randomTop + "px"` works for a value generated by JavaScript. Use `classList.add/remove/contains` for named states like the play/pause icon. |
| Responsive media | Add `<meta name="viewport" content="width=device-width, initial-scale=1">`. Coffee Shop uses `@media (max-width: 768px)` to stack its cards at that width and below. |

## CSS recipes

| Need | Example | When to use it |
| --- | --- | --- |
| Center a page | `width: 100%; max-width: 1140px; margin: 0 auto; padding: 0 15px;` | A content wrapper should fill a narrow viewport and cap its line length on a wide one. Set `box-sizing: border-box` when padding belongs inside the declared width. |
| Set type | `font-family: "Open Sans", sans-serif` or `font: 32px Garamond, Helvetica, serif` | Use a fallback stack. Use `font-size`, `font-weight`, and `font-style` separately when changing one aspect, since the shorthand resets other font longhands. |
| Align and wrap text | `text-align: center; overflow-wrap: anywhere;` | Align text independently of layout. Use wrapping for long words or URLs inside a constrained column. Use `text-transform: capitalize` for display casing, as in weather descriptions. |
| Set spacing | `padding: 50px 0; margin-bottom: 2rem;` | Padding is inside the border. Margin separates boxes. Two-value spacing assigns vertical then horizontal values. |
| Draw edges and depth | `border: 1px solid #ddd; border-radius: 8px; box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);` | Outline a card, round an image, or add subtle depth. Use `border-bottom` for a section divider. |
| Add color and images | `background-image: linear-gradient(to right, #5637dd, #3046c5);` | Use a gradient for a hero or footer, or place a translucent gradient before `url(...)` to tint a photo. `background-size: cover` fills the area and may crop it. `background-position: center` centers the crop. `background-attachment: fixed` ties the image to the viewport. |
| Style a readable caption | `background-color: rgba(0, 0, 0, 0.5); color: white;` | Tint the background behind text. Element-wide `opacity: 0.8` also fades the contents. |
| Align a row or stack | `display: flex; align-items: center; gap: 1rem;` | Flexbox suits hero rows, card groups, and image/text pairs. `justify-content` aligns along the main axis and `align-items` along the cross axis. `flex-direction: column` changes which axis runs vertically. |
| Wrap cards | `display: flex; flex-wrap: wrap; justify-content: center;` | Allow fixed or preferred-width cards to move to subsequent rows. Use `gap` for spacing between them. |
| Divide a row | `flex: 0 0 25%` on a heading and `flex: 1; min-width: 0;` on the body | Reserve space for one item and allow the text column to shrink. `order: 1` changes visual ordering while DOM reading and tab order stay the same. |
| Size images | `max-width: 100%; height: auto;` or `width: min(35%, 300px);` | Keep images in their container and preserve aspect ratio. The News App expression takes the smaller of the relative and fixed width. |
| Align footer columns | `display: grid; grid-template-columns: 1fr 2fr 1fr; align-items: start;` | Give the middle column twice the share of the outer columns. `repeat(3, minmax(200px, 1fr))` appears in a commented experiment. A minimum track width needs room to fit at narrow sizes. |
| Place a control over content | Set `position: relative` on the container and `position: absolute; right: 0; bottom: 0; z-index: 100;` on the control. | Anchor the carousel control to its container. Compare stacking contexts if a larger `z-index` appears ineffective. |
| Style lists and forms | `list-style: none; margin: 0; padding: 0;` for footer links, `display: block` for labels | Remove list markers and browser spacing when designing a navigation list. Block labels occupy their own line. Set `border-collapse: collapse` when adjacent table borders should merge. |
| Hide or show | `visibility: hidden` preserves the layout slot. `display: none` removes the box. | Use visibility when a hidden reset button should keep its place. Use display when the layout should close up. |

Color values in the sources include named colors, hex, `rgb()`, and `rgba()`. The common units are CSS pixels (`px`), root-font-relative lengths (`rem`), percentages (`%`), viewport height (`vh`), and Grid fractions (`fr`). Zero lengths may omit their unit.

## Sass recipes

| Construct | Repository pattern | When to use it |
| --- | --- | --- |
| Variable | `$color-primary: #3046c5; h2 { color: $color-primary; }` | Reuse theme values resolved during compilation. |
| CSS custom property | `:root { --accent: #f59e0b; } .carousel { border-color: var(--accent); }` | Use a browser-resolved value you can override per element or theme. See `styles_Copy1.css`. |
| Nesting | `header { h2 { color: $color-pale; } }` | Group a short component selector. Sass emits `header h2`. Some `.css` hero files also use native CSS nesting. |
| Parent selector | `.nav-link { &:hover { color: white; } }` | Attach a state to the enclosing selector. Sass emits `.nav-link:hover`. |
| Partial | `_modal.scss`, `_review-section.scss`, `_weather.scss` | Break styles into feature files. In Sass load statements, omit the underscore and extension. |
| Legacy import | `@import "modal";` | Read existing Nucampsite code where partials share the importing file's variables. Sass imports are deprecated. For new code, use modules with explicit dependencies. [Sass import documentation](https://sass-lang.com/documentation/breaking-changes/import/) |
| Module | `@use "styles" as *;` in Profile's header and footer | Access members from another stylesheet. For new modules, prefer a namespace such as `@use "theme";` and access `theme.$accent`. Put `@use` above style rules. A module's CSS is emitted once per compilation, so separate browser entries that use a shared stylesheet can each include its rules. [Sass module documentation](https://sass-lang.com/documentation/at-rules/use/) |
| Mixin | `@mixin review-section() { background: beige; }` and `@include review-section;` | Insert reusable declarations where called. Add parameters when each use requires a different value. |
| Placeholder and extend | `%campsite-btn { display: flex; }` and `.campsite-btn { @extend %campsite-btn; }` | Share a selector rule among related classes. A placeholder by itself produces no CSS. Coffee Shop uses this with multiple button selectors, including their hover state. |
| Comments | `// Sass note` and `/* CSS note */` | Use Sass line comments for source-only notes. CSS block comments also work in plain CSS. |

For a new multi-file Sass project, place shared variables in a partial that emits no CSS, put components in their own modules, and compile one entry sheet. The worked example shows this arrangement.

## Bootstrap, icons, and web fonts

| Pattern from the projects | When to use it |
| --- | --- |
| `container`, `container-fluid`, `row`, `col`, `col-12`, `col-sm-6`, `row-cols-*`, `offset-*`, `order-*`, `g-*` | Build a responsive 12-column layout. A breakpoint suffix such as `sm` applies from that breakpoint upward. Put columns inside a row. [Bootstrap grid documentation](https://getbootstrap.com/docs/5.2/layout/grid/) |
| `d-flex`, `align-items-center`, `justify-content-between`, `d-none`, `d-sm-block`, `mx-auto`, `ms-auto`, `mb-3`, `py-5` | Apply common display, alignment, and spacing rules directly in markup. The directions `s` and `e` mean start and end. |
| `text-center`, `text-muted`, `bg-*`, `border-*`, `shadow-sm`, `img-fluid`, `img-thumbnail` | Style text, backgrounds, edges, and responsive images without writing a component rule. |
| `btn btn-primary`, `btn-outline-info`, `card`, `card-body`, `form-control`, `table`, `navbar`, `nav-tabs`, `carousel`, `modal`, `accordion` | Start with the framework component's HTML structure. Load the Bootstrap JavaScript bundle for interactive parts such as modal toggling, collapse, tabs, and carousels. Match `data-bs-target` to an existing ID. |
| `fa fa-*`, `fa-solid fa-*`, `fa-brands fa-*`, `btn-social-icon` | Match the icon class syntax to the loaded Font Awesome family and version. Bootstrap Social supplies social button styles. |
| Google Fonts link for Lobster and Open Sans | Load the web fonts before using those names in a CSS font stack, then provide generic fallbacks. Local names such as Cooper Black depend on the device or a separate font source. |

## Build and configuration

Run commands from the folder containing the relevant `package.json`. The workspace's five live Parcel projects declare the Sass transformer. Four specify `^2.16.4` for both Parcel and the transformer. JavaScript Week 4 Nucampsite specifies `^2.9.3`. These are declared version ranges. The lockfiles pin the resolved packages. Bootstrap is declared as `^5.2.3` in all five.

| Command or key | Purpose |
| --- | --- |
| `npm init -y` | News App lesson setup for a new directory. Creates a default package manifest. |
| `npm install --save-dev parcel` | Recorded in the News App lesson. Installs Parcel as a build-time dependency when setting up a project. The existing manifests already declare it. |
| `npm ci` or `npm install` | Install project dependencies. Use `npm ci` for a clean install from the existing lockfile and `npm install` when setting up or updating dependencies. |
| `"source": "index.html"` | Sets the Parcel entry in four live projects. Profile uses `"source": "profile.html"`. An HTML entry lets Parcel follow stylesheet and script links. |
| `npm start` or `npm run start` | Runs the configured `parcel --open` development server and opens the browser. |
| `npm run build` | Runs `parcel build` in Profile, Coffee Shop, and both live Nucampsites. Produces deployable assets in `dist/` by default. |
| `npx parcel build index.html` | Explicit local Parcel invocation for the News App, whose manifest has a start script and no build script. |
| `npx sass --no-source-map example/styles.scss example/styles.css` | Standalone compilation example from this manual's directory when the Dart Sass CLI is available through npm. Useful for a static HTML page that reads the resulting CSS. |

To include a standalone page explicitly with Parcel, pass its HTML path as an entry. For example, from Profile run `npx parcel build profile.html hobbies.html`. Use the generated HTML and its matching bundled assets together. See the [Parcel Sass documentation](https://parceljs.org/languages/sass/).

## Source details worth checking

| As written | What happens and how to use the pattern |
| --- | --- |
| Custom Nucampsite uses `width: "100%"`. | CSS width needs an unquoted value such as `width: 100%`. |
| Coffee Shop uses `margin: 20px, 10px`, `text-wrap: none`, and `align-content: right`. | Use space-separated margin values, `text-wrap: nowrap` when appropriate, and choose a valid alignment such as `text-align: right` for text or `justify-content: flex-end` on a Flexbox parent. |
| Profile and a Week 3 CSS copy use `border-top: non`. | Use `border-top: none` to remove an edge. |
| Some declarations repeat in a block. | Coffee Shop's `.card-body` sets color twice, so the later valid value wins. Its duplicate `$secondary-color` assignments currently use the same value. |
| The Week 1 extension exercise links `styles.css`, and CSS Corner Cafe's link uses different filename casing. | The first file is absent beside that exercise. For the cafe, match the physical filename exactly for case-sensitive hosting. |
| Nucampsite's `index_Copy1.html` links `styles_Copy.css`; the teal palette is in `styles_Copy1.css`. | Check the actual stylesheet in DevTools before editing the alternate color theme. |
| Profile links `node_modules/font-awesome/...` while its manifest declares `@fortawesome/fontawesome-free`. | On a clean install, align the stylesheet path and markup with the declared icon package before diagnosing missing icons. |

## Worked example

Open [example/index.html](example/index.html) directly in a browser. It uses the included compiled stylesheet and needs no server, fonts, or packages to view.

1. Resize across 768px. The article changes from a Flexbox row to a column, and the footer changes from two Grid tracks to one.
2. Click **Change accent**. JavaScript toggles a class, and a CSS custom property changes the button accent on both buttons.
3. Press Tab to see the focus outline. Compare the shared button styles with the placeholder and the review panel with its mixin in [example/styles.scss](example/styles.scss).
4. Change the Sass palette in [example/_theme.scss](example/_theme.scss), compile with the command above, then reload. The built CSS illustrates which decisions are made during compilation and which the browser resolves when the page is running.
