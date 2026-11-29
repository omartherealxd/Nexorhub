# NexoR — Official Website (Nexorhub.xyz)

The official website of **NexoR**, an independent creative brand.
"Beyond the ordinary."

---

## Previewing locally

The site is built with Vite + React. Two ways to view it:

**Option A — live preview (recommended):**

```bash
npm install
npm run dev
```

Then open the local address shown in the terminal (usually http://localhost:5173).

**Option B — production build:**

```bash
npm install
npm run build
npm run preview
```

No domain, hosting, backend or API keys are needed to preview.

---

## Editing content (one file)

Everything you may want to change lives in **`src/content.ts`**:

| What | Where in `src/content.ts` |
| --- | --- |
| Brand name, tagline, description, Discord link, copyright | `site` |
| Hero stats | `heroStats` |
| Projects (name, category, description, status, images, features, technologies, credits) | `projects` |
| Project statuses | `projectStatuses` |
| Developers (name, position, description, image, projects, social links) | `developers` |
| Gallery images + captions | `galleryImages` |
| FAQ questions/answers | `faqs` |
| Footer social links | `socialLinks` |

After editing, save and the local preview updates automatically.

---

## Replacing images

Placeholder paths point into the `public/assets/` folder:

```
public/
└── assets/
    ├── logo/
    ├── profile/        <- developer portraits (e.g. omartf14.jpg)
    ├── developers/
    ├── projects/       <- nexor-ui/main.jpg, nexor-ui/shot-01.jpg, ...
    ├── gallery/        <- interface-01.jpg, concept-01.jpg, ...
    └── placeholders/
```

To replace an image: drop your file in the matching folder and keep the same
name — or change the path in `src/content.ts`. Paths start with `/` and are
relative to the site, e.g. `/assets/projects/nexor-ui/main.jpg`.

**Missing images never break the page.** If a file doesn't exist, a styled
"NexoR — image coming soon" placeholder is shown instead. No redesign needed.

---

## Adding a project

In `src/content.ts`, add a new entry to the `projects` array:

```ts
{
  id: 'my-project',
  index: '03',
  name: 'Project Name',
  category: 'Category',
  description: 'What the project is.',
  status: 'Planned',            // In Development | Prototype | Available | Planned
  image: '/assets/projects/my-project/main.jpg',
  gallery: ['/assets/projects/my-project/shot-01.jpg'],
  features: ['Feature one', 'Feature two'],
  highlights: ['Why it matters.'],
  technologies: ['Roblox', 'Luau'],
  credits: 'Designed & developed by Omartf14',
  link: 'https://...',          // optional external link
}
```

It automatically appears in the Projects section with its own case-study page.

---

## Adding a developer

Add an entry to the `developers` array:

```ts
{
  id: 'username',
  name: 'Username',
  position: 'Developer',
  description: 'Short, truthful biography.',
  image: '/assets/developers/username.jpg',
  selectedProjects: ['NexoR UI'],
  socials: [{ label: 'Discord', url: 'https://discord.gg/wEwvf45DXH' }],
}
```

---

## Editing descriptions & social links

All text (about copy, FAQ answers, developer bios, project descriptions) and
all links (Discord invitation, developer socials, footer links) are plain
strings in `src/content.ts`. Edit the text, save, done.

---

## Notes

- All animations respect the visitor's reduced-motion system preference.
- Fully responsive: phones, tablets, laptops, desktops and large displays.
- No backend, no paid dependencies, no fake functionality — every button works.
