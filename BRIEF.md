# Portfolio Website Brief: Rohit Pal

## 1. Goal and audience
A personal portfolio for campus placements and internships, targeting LLM / AI-agent backend roles. Recruiters and hiring managers skim fast, so the main message ("builds reliable LLM agents and backends") must land in the first screen, and projects must be reachable in one click.

## 2. Reference (layout and feel only)
Sample: https://christendijoux.com/ (screenshots attached).

Take from it:
- Dark, near-monochrome, editorial look.
- Hero with a huge name set in a wide heavy typeface, a condensed tall headline, and tiny monospace labels around it.
- Thin 1px frame lines, corner brackets, a dotted grid background, numbered items (01, 02, 03).
- A top nav with ABOUT / PROJECTS / CONTACT, a small EN toggle area, and a live local-time readout.
- A project index as a table: number, project name in large condensed type, tech, year, arrow.
- Mono footer captions such as "PROJECT INDEX - 3 CASE STUDIES".

Do NOT copy: any text, code, images, the globe or Réunion story, the name, or the "Negative Mode" and "Signal Hunt" game features. Everything must be original and about Rohit.

## 3. Stack
- Next.js (App Router) + TypeScript + Tailwind CSS, static export.
- Deploy on Vercel (or GitHub Pages).
- Framer Motion or plain CSS for animation. No WebGL in version 1.

## 4. Design tokens (palette 8, "Ink wash")
These hex values are a proposal built from the palette's description (charcoal, cool gray, soft ivory); adjust if you prefer.

| Token | Hex | Use |
|---|---|---|
| bg | #141618 | page background (not pure black) |
| surface | #1B1E21 | cards, table rows on hover |
| border | #2A2E32 | 1px lines, frames, dividers |
| text | #F2EFE6 | headings and primary text (ivory) |
| muted | #8A9097 | body secondary text, labels (cool gray) |
| accent | #5B8DEF | links, active nav, buttons, focus ring (single accent, from palette 53) |

Rules:
- Body text and labels must keep a contrast ratio of at least 4.5:1 against bg; verify.
- Use the accent sparingly: one primary CTA per screen plus links and focus states.
- Optional light theme: bg #F2EFE6, text #141618, same accent. Dark is the default.

## 5. Typography
- Display (name, big headings): a wide heavy sans such as "Unbounded" or "Syncopate" bold, uppercase.
- Headlines and project names: a tall condensed sans such as "Bebas Neue" or "Oswald", uppercase.
- Body: "Inter".
- Labels and captions: "JetBrains Mono", small, uppercase, wide letter-spacing.
- All via Google Fonts with `display=swap`.

## 6. Sections, in order
1. **Nav (sticky):** ROHIT.PAL on the left; ABOUT, PROJECTS, CONTACT; a "Resume" button. A small clock showing local time in Delhi.
2. **Hero:** a mono tag line "OPEN TO INTERNSHIPS", the headline "BUILDING RELIABLE LLM AGENTS" in condensed type, a short 2-line intro, and the buttons SEE PROJECTS and GET IN TOUCH. The name ROHIT PAL in giant wide type across the bottom. Subtle dotted-grid background; optional slow animated noise or dither texture on the right in the same grays.
3. **About:** short paragraph and a 4-card numbered row (see content below).
4. **Skills:** grouped lists (Languages, Web and Databases, AI and Backend, CS Core), shown as small bordered chips with mono text.
5. **Projects (index table):** Fintrix first and featured, then QuickKart, then Attendance Management System. Each row links to a case-study page or modal.
6. **Experience and education:** a numbered timeline with the freelance role, MSIT, and DSEU.
7. **Activities:** UBA and E-CELL as two small cards.
8. **Contact:** large email link, GitHub, LinkedIn, and a mono footer caption.

## 7. Content (from resume; do not invent anything beyond this)

**Identity:** Rohit Pal, Computer Science Student and Developer, Delhi, India.
**Links:** GitHub github.com/Rohit-pal01, LinkedIn linkedin.com/in/rohit-pal02, email rohitpal98222@gmail.com.
**Phone:** do not show it on the public site; link to the resume PDF instead.

**Numbered about cards (copy can be edited):**
- 01 AGENTS: LLM agents that route between SQL tools and retrieval.
- 02 RAG: hybrid search with pgvector and reranking, with cited answers.
- 03 EVALS: benchmarking SQL accuracy, retrieval quality, citations and tool routing.
- 04 FULL-STACK: MERN and PHP/MySQL web apps with REST APIs and auth.

**Projects**
1. **Fintrix: AI Finance Assistant** (Academic, in progress)
   Stack: Python, FastAPI, LangGraph, PostgreSQL, pgvector, Sentence Transformers, RAGAS, Docker.
   - LLM agent that routes questions to a read-only text-to-SQL tool for exact figures, or to a hybrid-search RAG pipeline (pgvector, reranking) for answers cited from loan and insurance PDFs.
   - Evaluation framework to benchmark SQL accuracy, retrieval quality, citations and tool routing.
   Status must say "in progress" unless Rohit updates it. Add repo and demo links when available.
2. **QuickKart: Quick Commerce Platform** (Academic)
   Stack: MongoDB, Express.js, React.js, Node.js.
   - Full-stack responsive quick commerce app.
   - REST APIs for products, carts and inventory; secure authentication; real-time cart; dynamic inventory tracking.
3. **Attendance Management System** (Academic)
   Stack: PHP, MySQL.
   - Student and teacher modules with database connectivity; attendance reports and record management.

**Experience:** Freelance Web and Software Developer, Self-Employed, Remote, Apr 2025 to present. Builds and deploys responsive web solutions and software tools to client specs; integrates backend frameworks and database architectures.

**Education:** B.Tech CSE, MSIT New Delhi (2025 to 2028). Diploma in Computer Engineering, DSEU New Delhi (2022 to 2025). Senior Secondary, G.B. Pant S.B.V (2021).

**Activities:** UBA, Team Member at MSIT (2025 to present): helped organize technical workshops and events. E-CELL, Coordinator at DSEU Dwarka (2023 to 2025): coordinated entrepreneurship events and campus initiatives.

**Skills**
- Languages: Python, Java, C, JavaScript, SQL, Swift (learning).
- Web and databases: HTML, CSS, PHP, React.js, Node.js, Express.js, MySQL, MongoDB.
- AI and backend: RAG, LLM agents (LangGraph), text-to-SQL, hybrid search, LLM evaluation, FastAPI, PostgreSQL, pgvector.
- CS core: Data Structures, DBMS, Operating Systems, Computer Networks, OOP.

## 8. Motion
- Subtle only: fade/slide-in on scroll, hover states on table rows, cursor-follow highlight on the hero (optional).
- Respect `prefers-reduced-motion`.
- No autoplay audio, no heavy WebGL in v1.

## 9. Quality bar
- Fully responsive (mobile first, 360px up); the nav collapses to a menu.
- Lighthouse 90+ on performance, accessibility and SEO.
- Semantic HTML, visible focus states, alt text.
- Title, description and Open Graph image tags set; favicon included.

## 10. Process
1. Build the full layout with placeholder text and the tokens above. Stop and show it.
2. After approval, insert the real content from section 7.
3. Add polish: animations, hero texture, case-study pages.
4. Final check against the quality bar.

## 11. Done when
- [ ] All eight sections render on desktop and mobile.
- [ ] Colors, fonts and spacing come only from the tokens above.
- [ ] No text, code or assets copied from the reference site.
- [ ] Contrast checks pass; Lighthouse targets met.
- [ ] Resume PDF downloads; email, GitHub and LinkedIn links work.
- [ ] Deployed with a shareable URL.
