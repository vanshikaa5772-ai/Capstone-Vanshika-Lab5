# EduSphere – Online Learning Platform

**Web Development Lab · Assignment 5 · BCA**

A complete responsive educational website, written with semantic HTML5 and CSS3. Separate `enquiry.js` and `checkout.js` files power WhatsApp enquiries and the dedicated student checkout. JavaScript was explicitly approved after the original HTML/CSS-only assignment was completed. There is no framework, installation step, or external font dependency.

Live website: [EduSphere](https://edusphere-learning-lab-5.sparsecormorant8.chatgpt.site)

## Open and run

1. Keep the `EduSphere` folder and its contents together.
2. Double-click `index.html` to open it in Chrome, Edge, Firefox, or Safari.
3. Resize the browser to see the responsive layouts. All images and scripts are included, so browsing works offline. WhatsApp enquiries and external social links require an internet connection.

An optional local server can be used if Python is already installed. Open a terminal **inside the EduSphere folder**, run the following command, and visit [the local preview](http://localhost:8000):

```text
python -m http.server 8000
```

Press `Ctrl+C` in that terminal to stop the optional server. A server is not required for opening the assignment.

## Folder structure

```text
EduSphere/
├── index.html
├── web-development.html
├── data-analytics.html
├── graphic-design.html
├── digital-marketing.html
├── ui-ux-design.html
├── full-stack-development.html
├── cyber-security.html
├── css.html
├── basic-plan.html
├── standard-plan.html
├── premium-plan.html
├── thank-you.html
├── checkout.html
├── style.css
├── checkout.css
├── enquiry.js
├── checkout.js
├── README.md
└── images/
    ├── favicon.png
    ├── hero-learning.jpg
    ├── web-development.jpg
    ├── data-analytics.jpg
    ├── graphic-design.jpg
    ├── digital-marketing.jpg
    ├── ui-ux-design.jpg
    ├── full-stack-development.jpg
    ├── cyber-security.jpg
    ├── css.jpg
    ├── student-aisha.jpg
    ├── student-rahul.jpg
    └── student-priya.jpg
```

## Features and assignment checklist

- [x] Navigation with EduSphere branding, Home, Courses, About, Pricing, Contact, and Get Started.
- [x] Hero with the requested headline, description, Explore Courses link, and educational photo.
- [x] Eight courses: Web Development, Data Analytics, Graphic Design, Digital Marketing, UI/UX Design, Full Stack Development, Cyber Security, and CSS.
- [x] Every course has a local image, title, description, duration, price, and Enroll Now link.
- [x] Why Choose EduSphere: Expert Instructors, Flexible Learning, Affordable Courses, and Career Support.
- [x] Three student review cards with names, portraits, and feedback.
- [x] Basic, Standard, and Premium plans; Standard is highlighted.
- [x] Contact form with Full Name, Email Address, Subject, Message, and Continue on WhatsApp.
- [x] Footer with branding, navigation, social links, and copyright.
- [x] Navy, white, warm neutral, and orange palette; consistent spacing and typography.
- [x] Rounded cards, subtle shadows, CSS hover effects, and keyboard focus styles.
- [x] Semantic `header`, `nav`, `main`, `section`, `article`, `form`, and `footer` elements.
- [x] One main `h1`, section `h2` headings, descriptive `h3` headings, and image alt text.
- [x] Associated form labels, required fields, email input type, and browser validation.
- [x] Working internal section links, clickable course cards, and course-specific enrollment enquiries.
- [x] Eight course detail pages with syllabus, portfolio project, prerequisites, duration and price.
- [x] Three plan detail pages with the selected plan already included in the enquiry form.
- [x] All twelve forms prepare a WhatsApp draft with entered details and the selected course/plan.
- [x] Visible draft link for retrying if the browser blocks the new WhatsApp tab.
- [x] Dedicated checkout with buyer details, 1–10 students, per-student course/plan selection, grouped quantities and live totals.
- [x] Enrollment and pricing buttons open checkout with the relevant selection already filled.
- [x] One-time course fees and monthly plan prices are shown separately; the estimate includes the first month of plans.
- [x] Separate HTML/CSS files, readable indentation, useful comments, and meaningful classes.
- [x] CSS Flexbox, CSS Grid and media queries; no external CSS framework. The approved WhatsApp extension uses a small JavaScript file.
- [x] All twelve photos and the favicon are local and verified.

## How the CSS works

`style.css` is divided into numbered sections. Color variables at the top make the palette easy to change. The `.container` class sets the content width and consistent page margins.

- **Flexbox** aligns navigation, buttons, course details, and student profiles.
- **Grid** creates the hero, course, benefit, testimonial, pricing, contact, and footer layouts.
- **Media queries** adjust the layout at 1100px, 800px, and 480px. A separate rule adds breathing room on screens wider than 1450px.
- On smaller laptops and tablets, courses use two columns. On phones, they use one column.
- Below 800px, the navigation moves to its own row; pricing, testimonials, hero, and contact use one column. No hamburger script is necessary.
- Below 480px, name and email inputs stack vertically and form text is enlarged for mobile input.
- A reduced-motion query turns off hover movement for visitors who request less motion.

Navigation scrolls instantly, and form controls have scroll margins to keep focused fields and buttons clear of the sticky header. Course cards use a title link whose CSS pseudo-element covers the card. The Enroll Now link is placed above that area, so both the card and enrollment button work without nested links or JavaScript.

## WhatsApp enquiry behavior

All twelve forms use native browser validation: name, email, subject and message are required. Email must have a valid email format, the name needs at least two characters, the subject needs at least three characters, and the message needs at least ten characters. JavaScript also checks the trimmed name, subject and message to reject whitespace-only or padded short entries. Subject is editable.

After valid submission, `enquiry.js` prevents navigation to the old demo confirmation page and opens a new WhatsApp tab with a draft addressed to **+91 8586861324**. The draft includes name, email, subject, message and the selected course/plan when applicable. The visitor reviews the draft and presses **Send inside WhatsApp**. Opening WhatsApp does not automatically send anything, and the website cannot confirm delivery.

The original tab keeps the completed form and shows an **Open WhatsApp draft** link. This link also works if a popup blocker prevented the first tab from opening. Editing the form clears the previous draft link, so the visitor must prepare a fresh draft with the updated details.

Form details are encoded into WhatsApp's `text` URL parameter. They are not submitted to this website's URL, stored in local/session storage, or written to a database. The draft is shared with WhatsApp when it is opened; the form notice explains the destination and visitor's Send step.

JavaScript enables each submit button after its handler is attached. If JavaScript is disabled, the form remains disabled and a `noscript` link offers a direct WhatsApp chat where visitors can type their enquiry. `thank-you.html` now serves as an enquiry help page, with no claim that a message was sent.

The recipient number must have an active WhatsApp account. Visitors need WhatsApp on their device or access to WhatsApp Web. No Business API token, paid integration, or backend is used. Link format follows the [official WhatsApp click-to-chat documentation](https://faq.whatsapp.com/5913398998672934/).

Clicking a course card opens its detail page. Enroll Now and pricing selection buttons open `checkout.html?item=...` with the course or plan selected for the first student. The course/plan detail pages also retain their original question/enquiry forms. These forms do not create accounts, confirm enrollment, or process payments. Testimonials, student names, prices, and platform offerings are illustrative academic content. Stock portraits do not represent the fictional reviewers. Social links point to the platforms' homepages, not claimed EduSphere accounts.

## Dedicated checkout

Open `checkout.html`, use the Checkout link in the navigation/footer, or choose Enroll Now on a course. Get Started also opens checkout.

1. Enter the buyer/contact person's name and email; phone is optional.
2. Enter each student's name and choose one of the eight courses or three plans.
3. Use Add another student or Remove to set the group size (1–10 students).
4. Review the student list, grouped course/plan quantities, unit prices and estimated total.
5. Choose Send order request, review the prepared WhatsApp draft, and press Send inside WhatsApp.

Students can choose different courses/plans in the same request. Repeated selections are grouped in the price breakdown while each student's name and selection remain visible separately. For example, two Web Development students and one CSS student total **₹2,499 × 2 + ₹1,499 = ₹6,497**.

Courses have one-time fees. Plans are priced per student per month. An order containing Web Development and Standard therefore shows ₹2,499 in course fees, ₹999 for the first month of the plan, and ₹3,498 as the initial estimate. No subscription or recurring payment is set up.

The checkout is an order-review/request frontend. It does **not** collect payment, reserve seats, confirm enrollment, or maintain a central database of historical orders/students. It keeps entries only in the current page; reloading or leaving the page may clear them. Buyer and student details are included in the WhatsApp draft only when the visitor chooses Send order request. Editing the order clears the old draft link. Unknown item IDs are rejected, and the visitor is asked to select from the catalog.

`checkout.js` contains the 11-item catalog, price calculations, dynamic student rows, live summary and WhatsApp order formatting. `checkout.css` contains the page layout. Long desktop summaries scroll within the sidebar; mobile summaries stack below the student fields. With JavaScript disabled, the page offers a direct WhatsApp contact link.

To change the recipient later, update `whatsappNumber` in `enquiry.js` and the visible/direct-chat number in the HTML files. International link numbers must contain digits only, including the country code.

## Verification

The site contains **14 pages, 8 courses, 12 enquiry forms and a dedicated checkout**. The original nine pages were inspected in a Chromium-based browser at 1440, 768, 390, and 320 pixels wide. Checks for the expanded catalog cover:

The updated homepage and all four new course pages passed desktop/mobile browser checks at 1440, 768, 390 and 320 pixels wide (20 page/viewport combinations), with no horizontal overflow. Each new card, Enroll Now link and course-specific WhatsApp draft was exercised using fictional details; no WhatsApp message was sent.

- No page-level horizontal overflow at those widths.
- Four, two, and one-column course layouts at the intended sizes.
- Stacked mobile pricing cards and contact fields.
- Navigation links reach the matching sections with space for the sticky header.
- Local images load, and every image has alt text and explicit dimensions.
- Empty form submission focuses the first required field.
- An invalid email is rejected by the browser.
- Blank-only names are rejected.
- Short subjects and messages typed with keystrokes are rejected by native minimum-length validation.
- WhatsApp script tests cover all twelve forms, the correct recipient and course/plan, Unicode, reserved URL characters, trimmed input validation and retry-link behavior. No WhatsApp messages are sent by those tests.
- All eight full-card course links and Enroll Now links point to the correct page/section. The four new course flows are also exercised in the browser.
- Course and plan selection values stay associated with the corresponding enquiry.
- Static checks verify HTML tag nesting, unique IDs, labels and all local references, including page links, section links, form actions, stylesheets, scripts, photos and favicons.

Checkout verification additionally covers:

- All 11 course/plan entry links preselect the correct item and price.
- Three-student orders, grouped quantities, per-student names, mixed monthly/one-time totals and the complete WhatsApp order draft.
- Add/remove behavior, preservation of remaining student names, minimum one student and maximum ten.
- Invalid query IDs, required-field validation, stale-draft clearing and safe text rendering.
- Checkout, homepage and a representative course page at 1440, 1024, 768, 390 and 320 pixels: 15 page/viewport combinations, with no page or navigation overflow.
- Ten Full Stack Development selections total ₹49,990; the long desktop summary remains scrollable.
- Pure calculation/message tests cover all 11 catalog prices and Unicode/reserved-character encoding. No WhatsApp test messages were sent.

Desktop and mobile screenshots were inspected for alignment, card presentation, typography, and form layout. Testing used browser viewport simulation, not separate physical devices.

## Image sources

Photographs were downloaded from Unsplash's image CDN and included as JPEG files. The page makes no external image requests. See the [Unsplash License](https://unsplash.com/license) for source usage terms.

`favicon.png` is an original simple book mark matching the CSS EduSphere logo.

| Local file | Original image source |
| --- | --- |
| `hero-learning.jpg` | [Study notes](https://images.unsplash.com/photo-1434030216411-0b793f4b4173) |
| `web-development.jpg` | [Developer workspace](https://images.unsplash.com/photo-1498050108023-c5249f4df085) |
| `data-analytics.jpg` | [Analytics dashboard](https://images.unsplash.com/photo-1551288049-bebda4e38f71) |
| `graphic-design.jpg` | [Creative workspace](https://images.unsplash.com/photo-1626785774573-4b799315345d) |
| `digital-marketing.jpg` | [Marketing dashboard](https://images.unsplash.com/photo-1460925895917-afdab827c52f) |
| `ui-ux-design.jpg` | [Wireframes on a tablet](https://images.unsplash.com/photo-1586717791821-3f44a563fa4c) |
| `full-stack-development.jpg` | [Software development workspace](https://images.unsplash.com/photo-1555066931-4365d14bab8c) |
| `cyber-security.jpg` | [Computer circuit board](https://images.unsplash.com/photo-1550751827-4bd374c3f58b) |
| `css.jpg` | [CSS and web programming books](https://images.unsplash.com/photo-1507721999472-8ed4421c4af2) |
| `student-aisha.jpg` | [Stock portrait](https://images.unsplash.com/photo-1494790108377-be9c29b29330) |
| `student-rahul.jpg` | [Stock portrait](https://images.unsplash.com/photo-1500648767791-00dcc994a43e) |
| `student-priya.jpg` | [Stock portrait](https://images.unsplash.com/photo-1534528741775-53994a69daeb) |

## Simple customization

Edit text, prices, course descriptions, and links in `index.html`. Change colors in the `:root` block of `style.css`. To replace a photo, place the new file in `images/`, update its `src` if necessary, and write an accurate `alt` description.
