# REV-A-THON 3.0

The official website for the third edition of **REV-A-THON**, an offline reverse-engineering hackathon organized by the IEEE Robotics & Automation Society Student Branch Chapter, College of Engineering Chengannur (CEC).

This project aims to deliver an engaging, interactive and functional event website that carries forward the identity of previous editions while introducing an improved visual experience and user journey.

---

## 1. About REV-A-THON

REV-A-THON is a hands-on, reverse-engineering-based technical hackathon focused on understanding, analysing and reconstructing existing systems.

Unlike conventional hackathons, where participants typically develop solutions from scratch, REV-A-THON challenges participants to understand how an existing system works, examine its underlying mechanisms and explore ways to improve or recreate its functionality.

The event follows three fundamental principles:

### Reverse. Rethink. Rebuild.

1. **Reverse** — Observe and analyse an existing system, identify its components, understand their functionality and investigate how they interact.

2. **Rethink** — Question the existing design and logic, identify limitations and explore alternative approaches or improvements.

3. **Rebuild** — Reconstruct, modify or improve the system and validate the resulting solution.

The event promotes practical engineering, critical thinking, collaboration and hands-on learning, particularly across robotics, electronics and embedded systems.

---

## 2. Event Background

REV-A-THON is an annual event with an established history of previous editions.

### REV-A-THON 1.0

The inaugural edition established the foundation and introduced the reverse-engineering hackathon concept.

### REV-A-THON 2.0

The second edition expanded the event, bringing together participants for a practical engineering challenge.

The 2.0 website introduced the event through its reverse-engineering philosophy and highlighted the importance of analysing, documenting, testing and rebuilding existing systems.

### REV-A-THON 3.0

The third edition continues the same core concept and competition format while building upon the experience and identity established by its predecessors.

The website should communicate this continuity while presenting the third edition as the next chapter of the event.

---

## 3. Design References

The previous editions serve as the primary references for the visual identity and design direction of REV-A-THON 3.0.

### REV-A-THON 1.0

Website: https://revathon-black.vercel.app/

Reference for the original event identity and first-edition visual direction.

### REV-A-THON 2.0

Website: https://revathon.cecieee.org/

Reference for the evolved branding, typography, colour palette, robotic mascot, animations and event presentation.

### Design Direction for 3.0

REV-A-THON 3.0 will follow a **hybrid design approach**.

The website should retain recognizable elements of previous editions while improving the overall visual experience, layout and user interface.

**Elements to retain:**
- REV-A-THON wordmark and geometric typography.
- Recognizable event branding.
- Black, cyan and orange visual palette as the starting brand direction.
- Robotics-inspired visual elements.
- Existing robot mascot and associated visual assets, where appropriate.
- Technical and futuristic design language.

**Areas to improve:**
- Section hierarchy and information presentation.
- Navigation and user experience.
- Responsive layouts.
- Visual consistency across components.
- Animations and interactive elements.
- Accessibility and readability.
- Loading performance and optimization.

The goal is not to reproduce either previous website, but to evolve their identity into a more refined and functional experience.

---

## 4. Project Objectives

The REV-A-THON 3.0 website will serve as the central digital platform for the event.

Its primary objectives are:

- Establish a strong and recognizable digital identity for REV-A-THON 3.0.
- Communicate the event concept and competition format clearly.
- Provide prospective participants with essential event information.
- Simplify the participant registration process.
- Showcase previous editions and their highlights.
- Present important dates, schedules and event updates.
- Provide a responsive and accessible experience across devices.

The website should balance visual storytelling with usability and functionality.

---

## 5. Website Scope and Features

The website will combine a promotional landing page with functional event-related features.

### 5.1 Home Page

- REV-A-THON 3.0 branding and introduction.
- Prominent registration call to action.
- Event information and highlights.
- Event countdown or relevant event status.
- Organizing committee information.
- Sponsors and partners.
- Navigation between major website sections.

### 5.2 About the Event

- Introduction to REV-A-THON.
- Explanation of the reverse-engineering concept.
- Reverse → Rethink → Rebuild philosophy.
- Competition overview and relevant participant information.

### 5.3 Registration

- Registration entry point.
- Relevant registration categories and information.
- Registration form or external registration integration, depending on the finalized implementation.
- Clear presentation of registration instructions and requirements.

### 5.4 Event Timeline

- Important event dates and milestones.
- Competition schedule and stages.
- Registration deadlines and announcements.
- Clear presentation of the event's progression.

### 5.5 Previous Editions – Highlights

A dedicated section showcasing the previous two editions.

- REV-A-THON 1.0 highlights.
- REV-A-THON 2.0 highlights.
- Event photographs and videos.
- Previous edition organizers and sponsors.
- Winning teams and achievements.
- Participant experiences and competition highlights.

### 5.6 Guidelines

- Competition rules.
- Participant instructions.
- Eligibility and participation requirements.
- Challenge-related guidelines.
- Other important information for participants.

Final content will be incorporated as it is confirmed by the organizing team.

---

## 6. Technology Stack

The project uses the following technologies:

| Technology | Purpose |
|---|---|
| React | Component-based frontend development |
| Vite | Development server and build tooling |
| Tailwind CSS 4 | Utility-first styling and responsive UI development |

Additional libraries, services and integrations will be documented as the implementation is finalized.

---

## 7. Project Structure

The project follows a component-based React architecture, with a clear separation between assets, event data, UI components and page-level components.

The architecture is designed to support three editions of REV-A-THON:

- **REV-A-THON 1.0 and 2.0:** Use a shared archive component structure with edition-specific content and assets.
- **REV-A-THON 3.0:** Uses its own independent components and design, allowing the current edition to evolve without affecting the previous editions.

### 7.1 Directory Structure

```text
src/
│
├── assets/
│   ├── revathon1/
│   ├── revathon2/
│   └── revathon3/
│
├── data/
│   ├── revathon1.js
│   ├── revathon2.js
│   └── revathon3.js
│
├── components/
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── Button.jsx
│   ├── LoadingScreen.jsx
│   │
│   ├── current/                # REV-A-THON 3.0 (independent design)
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── EventDetails.jsx
│   │   ├── Countdown.jsx
│   │   ├── Register.jsx
│   │   ├── Organizers.jsx
│   │   ├── Gallery.jsx
│   │   └── Sponsors.jsx
│   │
│   └── archive/                # Shared template for REV-A-THON 1.0 and 2.0
│       ├── Hero.jsx
│       ├── About.jsx
│       ├── Organizers.jsx
│       ├── Winners.jsx
│       ├── Gallery.jsx
│       └── Sponsors.jsx
│
├── pages/
│   ├── Home.jsx                # REV-A-THON 3.0
│   ├── Guidelines.jsx
│   └── Highlights.jsx          # REV-A-THON 1.0 and 2.0
│
├── App.jsx
├── index.css
└── main.jsx
```

### 7.2 Folder Responsibilities

| Directory | Responsibility |
|---|---|
| `assets/revathon1/` | Images and media for REV-A-THON 1.0 |
| `assets/revathon2/` | Images and media for REV-A-THON 2.0 |
| `assets/revathon3/` | Images and media for REV-A-THON 3.0 |
| `data/` | Edition-specific content and configuration |
| `components/` | Shared UI components and edition-specific components |
| `components/current/` | Components exclusive to the REV-A-THON 3.0 design |
| `components/archive/` | Reusable components for displaying previous editions |
| `pages/` | Complete page-level components |

### 7.3 Component Architecture

**Current – REV-A-THON 3.0**

The `components/current/` directory contains the components for the third edition.

These components have their own visual design and implementation, independent of the archived editions.

**Archive – REV-A-THON 1.0 and 2.0**

The `components/archive/` directory contains a shared component template for both previous editions.

The same components are reused with different data and assets depending on the selected edition.

This avoids duplicating the same page structure while preserving edition-specific content and presentation.

### 7.4 Page Composition

| Page | Implementation |
|---|---|
| `Home.jsx` | Uses `components/current/` for REV-A-THON 3.0 |
| `Highlights.jsx` | Uses `components/archive/` for REV-A-THON 1.0 and 2.0 |
| `Guidelines.jsx` | Displays competition guidelines and participant instructions |

### 7.5 Data and Asset Management

Each edition maintains its own data file and asset directory.

- `data/revathon1.js` – Content for the first edition.
- `data/revathon2.js` – Content for the second edition.
- `data/revathon3.js` – Content for the third edition.

Components should obtain edition-specific content from the corresponding data file rather than hardcoding historical information into shared archive components.

All edition-specific images and media should be stored in their respective asset directories.

**Important:** The archive components should remain independent of the current edition's design. Changes to REV-A-THON 3.0 should not unintentionally affect the presentation of REV-A-THON 1.0 or 2.0.

---

## 8. Development Setup

### Prerequisites

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone <repository-url>
```

Navigate to the project directory:

```bash
cd <project-directory>
```

Install dependencies:

```bash
npm install
```

### Development Server

```bash
npm run dev
```

### Production Build

```bash
npm run build
```

### Linting

```bash
npm run lint
```

### Preview Production Build

```bash
npm run preview
```

---

## 9. Team Development Guidelines

To maintain consistency across the development team:

- Follow the established project folder structure.
- Keep REV-A-THON 3.0 components inside `components/current/`.
- Use `components/archive/` for the previous editions.
- Avoid duplicating archive components for each edition.
- Keep event content separated using the corresponding data files.
- Store media in the appropriate edition-specific asset directory.
- Keep shared UI elements such as navigation, footer and buttons inside `components/`.
- Use reusable components wherever practical.
- Maintain consistent naming conventions.
- Keep components focused and maintainable.
- Avoid unnecessary duplication of code.
- Ensure responsive behaviour across desktop, tablet and mobile.
- Optimize images, 3D assets and animations.
- Test changes before merging them into the main branch.
- Keep dependencies and project documentation updated.

Git branching strategy, component ownership and contribution conventions will be finalized by the development team.

---

## 10. Information Pending Confirmation

The following event details must be confirmed by the organizing committee before they are published on the website.

| Detail | Status |
|---|---|
| Event date | To be confirmed |
| Venue and duration | To be confirmed |
| Registration fees and categories | To be confirmed |
| Eligibility and team size | To be confirmed |
| Technical challenge | To be confirmed |
| Competition rules | To be confirmed |
| Prizes | To be confirmed |
| Event schedule | To be confirmed |
| Sponsors and partners | To be confirmed |
| Organizer contacts | To be confirmed |

**Important:** Details from REV-A-THON 2.0 must not automatically be treated as confirmed information for REV-A-THON 3.0.

Historical information should only be used when explicitly presented as part of the previous editions.

---

## 11. Project Vision

REV-A-THON 3.0 is the continuation of an established engineering event.

The website should reflect the spirit of reverse engineering: understanding existing systems, questioning conventional approaches and building something better.

**REV-A-THON 3.0 — Reverse. Rethink. Rebuild.**