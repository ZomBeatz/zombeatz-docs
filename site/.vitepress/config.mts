import { defineConfig } from "vitepress";
import { fileURLToPath, URL } from "node:url";

// Served from https://zombeatz.github.io/zombeatz-docs/ until a custom domain is set up; then the
// deploy workflow builds with DOCS_BASE=/ (see .github/workflows/deploy.yml).
const base = process.env.DOCS_BASE ?? "/zombeatz-docs/";
// The site's full address, for the sitemap, canonical links and link previews.
const siteUrl = process.env.DOCS_DOMAIN ? `https://${process.env.DOCS_DOMAIN}/` : `https://zombeatz.github.io${base}`;

export default defineConfig({
  base,
  // Our own copy of the search box: each result says which guide it's in, and the search can
  // stay in one guide (theme/components/ZbLocalSearchBox.vue).
  vite: {
    resolve: {
      alias: [
        {
          find: /^.*\/VPLocalSearchBox\.vue$/,
          replacement: fileURLToPath(new URL("./theme/components/ZbLocalSearchBox.vue", import.meta.url)),
        },
      ],
    },
  },
  lang: "en-US",
  title: "ZomBeatz Docs",
  description: "Guides for Zomello, Zom's HaRM, Zom's MRP, Zom's Modzilla and every ZomBeatz Media tool.",
  cleanUrls: true,
  sitemap: { hostname: siteUrl },
  // Tell search engines which address is the real one, and give link previews a title, text and picture.
  transformHead({ pageData, title, description }) {
    const path = pageData.relativePath.replace(/(^|\/)index\.md$/, "$1").replace(/\.md$/, "");
    const url = siteUrl + path;
    const image = siteUrl + "img/zomello/board.png";
    return [
      ["link", { rel: "canonical", href: url }],
      ["meta", { property: "og:type", content: "website" }],
      ["meta", { property: "og:site_name", content: "ZomBeatz Docs" }],
      ["meta", { property: "og:title", content: title }],
      ["meta", { property: "og:description", content: description }],
      ["meta", { property: "og:url", content: url }],
      ["meta", { property: "og:image", content: image }],
      ["meta", { name: "twitter:card", content: "summary_large_image" }],
    ];
  },
  lastUpdated: true,
  head: [
    ["link", { rel: "icon", type: "image/svg+xml", href: `${base}zombeatz-icon.svg` }],
    ["meta", { name: "theme-color", content: "#2580c3" }],
  ],
  // The design pages are the files in design/ (included), with DESIGN.md as the section's front page.
  rewrites: { "design/DESIGN.md": "design/index.md" },
  markdown: {
    // The design files are written for GitHub: point their DESIGN.md links at the section's front page,
    // and match the site's ids for numbered headings ("#6-writing" on GitHub is "#_6-writing" here).
    config(md) {
      md.core.ruler.push("zb-design-links", (state) => {
        for (const block of state.tokens)
          for (const t of block.children ?? []) {
            if (t.type !== "link_open") continue;
            const href = t.attrGet("href");
            if (!href || /^[a-z]+:/i.test(href)) continue;
            const m = href.match(/^(?:\.\/)?([\w-]+\.md)?(#.*)?$/);
            if (!m || (!m[1] && !m[2])) continue;
            const page = m[1] === "DESIGN.md" ? "./" : m[1] ?? "";
            const hash = (m[2] ?? "").replace(/^#(\d)/, "#_$1");
            t.attrSet("href", page + hash);
          }
      });
    },
  },
  themeConfig: {
    logo: "/zombeatz-icon.svg",
    siteTitle: "ZomBeatz Docs",
    nav: [
      { text: "Zomello", link: "/zomello/", activeMatch: "/zomello/" },
      { text: "Zomello beta", link: "/zomello/help-test" },
      { text: "Zom's HaRM", link: "/harm/", activeMatch: "/harm/" },
      { text: "Zom's MRP", link: "/mrp/", activeMatch: "/mrp/" },
      { text: "Zom's Modzilla", link: "/modzilla/", activeMatch: "/modzilla/" },
      { text: "Design", link: "/design/", activeMatch: "/design/" },
    ],
    sidebar: {
      "/zomello/": [
        {
          text: "Start here",
          items: [
            { text: "Overview", link: "/zomello/" },
            { text: "Live demo", link: "https://zombeatz.github.io/Zomello/" },
            { text: "GitHub", link: "https://github.com/ZomBeatz/Zomello" },
            { text: "Help test Zomello", link: "/zomello/help-test" },
            { text: "Quick start", link: "/zomello/quick-start" },
            { text: "Installing and updating", link: "/zomello/installing" },
            { text: "Questions", link: "/zomello/faq" },
          ],
        },
        {
          text: "The basics",
          items: [
            { text: "Boards and sections", link: "/zomello/boards" },
            { text: "Buckets", link: "/zomello/buckets" },
            { text: "Sprints", link: "/zomello/sprints" },
            { text: "Auto-assign", link: "/zomello/auto-assign" },
            { text: "Cards", link: "/zomello/cards" },
            { text: "Views", link: "/zomello/views" },
            { text: "Filters", link: "/zomello/filters" },
            { text: "Home, My Tasks and search", link: "/zomello/home-and-search" },
          ],
        },
        {
          text: "Advanced features",
          collapsed: false,
          items: [
            { text: "Cards in depth", link: "/zomello/cards-in-depth" },
            { text: "Custom fields", link: "/zomello/custom-fields" },
            { text: "Templates", link: "/zomello/templates" },
            { text: "Customizing a board", link: "/zomello/customize-board" },
            { text: "Calendar feeds", link: "/zomello/calendar-feeds" },
            { text: "Copying and pasting cards", link: "/zomello/copy-paste-cards" },
            { text: "Keyboard shortcuts", link: "/zomello/keyboard" },
            { text: "AI tools (optional)", link: "/zomello/ai-tools" },
            { text: "Settings", link: "/zomello/settings" },
            { text: "Accessibility", link: "/zomello/accessibility" },
            { text: "Languages", link: "/zomello/languages" },
            { text: "The desktop app", link: "/zomello/desktop-app" },
            { text: "Phones and tablets", link: "/zomello/phones-and-tablets" },
            { text: "iPhone and iPad", link: "/zomello/iphone-ipad" },
          ],
        },
        {
          text: "Phones, computers and sharing",
          collapsed: false,
          items: [
            { text: "Your computer's boards on your phone", link: "/zomello/phone-and-computer" },
            { text: "People in your home", link: "/zomello/people-at-home" },
            { text: "Moving boards between devices", link: "/zomello/moving-boards" },
            { text: "Sharing between your devices", link: "/zomello/sharing-between-devices" },
            { text: "Device backups", link: "/zomello/device-backups" },
            { text: "Board files (.zomello)", link: "/zomello/board-files" },
            { text: "Coming from Trello or Planner", link: "/zomello/import" },
          ],
        },
        {
          text: "Zomello Server",
          collapsed: false,
          items: [
            { text: "Setting up a server", link: "/zomello/server" },
            { text: "Turning on https", link: "/zomello/server-https" },
            { text: "People and sharing", link: "/zomello/server-people" },
            { text: "Chat and inbox", link: "/zomello/chat" },
            { text: "Server settings", link: "/zomello/server-settings" },
            { text: "Backups, recovery and security", link: "/zomello/server-backups" },
          ],
        },
        {
          text: "Set-up scenarios",
          collapsed: true,
          items: [
            { text: "All scenarios", link: "/zomello/scenarios/" },
            { text: "Just me, on one computer", link: "/zomello/scenarios/just-me" },
            { text: "Just a phone", link: "/zomello/scenarios/phone-only" },
            { text: "My computer and my phone", link: "/zomello/scenarios/computer-and-phone" },
            { text: "All my devices together", link: "/zomello/scenarios/all-my-devices" },
            { text: "Away from home", link: "/zomello/scenarios/away-from-home" },
            { text: "A family or roommates", link: "/zomello/scenarios/family-server" },
            { text: "A small team", link: "/zomello/scenarios/small-team" },
            { text: "Switching from Trello or Planner", link: "/zomello/scenarios/from-trello" },
            { text: "Sending a board to a friend", link: "/zomello/scenarios/send-a-board" },
            { text: "Household chores", link: "/zomello/scenarios/household-chores" },
            { text: "A project with a deadline", link: "/zomello/scenarios/project" },
            { text: "School or studying", link: "/zomello/scenarios/school" },
          ],
        },
        {
          text: "More",
          items: [
            { text: "What's new", link: "/zomello/whats-new" },
            { text: "Data and backups", link: "/zomello/data-and-backups" },
            { text: "Troubleshooting", link: "/zomello/troubleshooting" },
            { text: "Words used in Zomello", link: "/zomello/glossary" },
            { text: "Contact and feedback", link: "/zomello/contact" },
          ],
        },
      ],
      "/design/": [
        {
          text: "Design system",
          items: [
            { text: "Look and wording", link: "/design/" },
            { text: "Guides", link: "/design/guides" },
            { text: "GitHub page", link: "/design/github-readme" },
            { text: "Installers", link: "/design/installers" },
            { text: "Licenses", link: "/design/licenses" },
          ],
        },
      ],
      "/harm/": [
        {
          text: "Start here",
          items: [
            { text: "Overview", link: "/harm/" },
            { text: "Live demo", link: "https://zombeatz.github.io/Zoms-HaRM/" },
            { text: "GitHub", link: "https://github.com/ZomBeatz/Zoms-HaRM" },
            { text: "Quick start", link: "/harm/quick-start" },
            { text: "Installing and updating", link: "/harm/installing" },
            { text: "Questions", link: "/harm/faq" },
          ],
        },
        {
          text: "The basics",
          items: [
            { text: "Home and search", link: "/harm/home-and-search" },
            { text: "Places and racks", link: "/harm/places-and-racks" },
            { text: "Devices", link: "/harm/devices" },
            { text: "Parts and storage", link: "/harm/parts-and-storage" },
            { text: "Networks and cables", link: "/harm/networks" },
            { text: "Logins", link: "/harm/logins" },
            { text: "Notes and tasks", link: "/harm/notes-and-tasks" },
          ],
        },
        {
          text: "Advanced features",
          collapsed: false,
          items: [
            { text: "Virtual machines and clusters", link: "/harm/virtual-and-clusters" },
            { text: "Export and share", link: "/harm/export-and-share" },
            { text: "PC Builder", link: "/harm/pc-builder" },
            { text: "Keyboard shortcuts", link: "/harm/keyboard" },
            { text: "Settings", link: "/harm/settings" },
            { text: "Security and privacy", link: "/harm/security" },
            { text: "Accessibility", link: "/harm/accessibility" },
            { text: "The desktop app", link: "/harm/desktop-app" },
            { text: "Phones and tablets", link: "/harm/phones-and-tablets" },
            { text: "iPhone and iPad", link: "/harm/iphone-ipad" },
          ],
        },
        {
          text: "Keeping watch",
          collapsed: false,
          items: [
            { text: "Status", link: "/harm/status" },
            { text: "Services", link: "/harm/services" },
            { text: "Alerts", link: "/harm/alerts" },
            { text: "Uptime report", link: "/harm/uptime" },
            { text: "New devices on the network", link: "/harm/new-devices" },
            { text: "Power budget", link: "/harm/power" },
            { text: "Actions", link: "/harm/actions" },
            { text: "Docker containers", link: "/harm/docker" },
            { text: "Maintenance", link: "/harm/maintenance" },
            { text: "Connecting to your machines", link: "/harm/connect" },
          ],
        },
        {
          text: "Filling it in fast",
          collapsed: false,
          items: [
            { text: "Import specs", link: "/harm/import-specs" },
            { text: "Discover", link: "/harm/discover" },
            { text: "AI Assist", link: "/harm/ai-assist" },
            { text: "Scanning and labels", link: "/harm/scanning-and-labels" },
          ],
        },
        {
          text: "Running on a server",
          collapsed: false,
          items: [
            { text: "Setting up a server", link: "/harm/server" },
            { text: "https and certificates", link: "/harm/server-https" },
            { text: "Server settings", link: "/harm/server-settings" },
            { text: "Backups, recovery and security", link: "/harm/server-backups" },
          ],
        },
        {
          text: "Set-up scenarios",
          collapsed: true,
          items: [
            { text: "All scenarios", link: "/harm/scenarios/" },
            { text: "Just my computer", link: "/harm/scenarios/just-my-computer" },
            { text: "My computer and my phone", link: "/harm/scenarios/computer-and-phone" },
            { text: "An always-on home server", link: "/harm/scenarios/home-server" },
            { text: "A Proxmox home lab", link: "/harm/scenarios/proxmox-lab" },
            { text: "A pile of spare parts", link: "/harm/scenarios/spare-parts" },
            { text: "Moving in from a spreadsheet", link: "/harm/scenarios/from-a-spreadsheet" },
            { text: "Selling old gear", link: "/harm/scenarios/selling-gear" },
            { text: "A small office closet", link: "/harm/scenarios/office-closet" },
          ],
        },
        {
          text: "More",
          items: [
            { text: "What's new", link: "/harm/whats-new" },
            { text: "Data and backups", link: "/harm/data-and-backups" },
            { text: "Troubleshooting", link: "/harm/troubleshooting" },
            { text: "Words used in HaRM", link: "/harm/glossary" },
            { text: "Contact and feedback", link: "/harm/contact" },
          ],
        },
      ],
      "/modzilla/": [
        {
          text: "Start here",
          items: [
            { text: "Overview", link: "/modzilla/" },
            { text: "Live demo", link: "https://zombeatz.github.io/zoms-modzilla/" },
            { text: "GitHub", link: "https://github.com/ZomBeatz/zoms-modzilla" },
            { text: "Quick start", link: "/modzilla/quick-start" },
            { text: "Installing and updating", link: "/modzilla/installing" },
            { text: "Connecting Nexus Mods", link: "/modzilla/nexus-account" },
            { text: "Questions", link: "/modzilla/faq" },
          ],
        },
        {
          text: "The basics",
          items: [
            { text: "Downloads", link: "/modzilla/downloads" },
            { text: "The library", link: "/modzilla/library" },
            { text: "Collections", link: "/modzilla/collections" },
            { text: "Browse", link: "/modzilla/browse" },
            { text: "Games", link: "/modzilla/games" },
            { text: "Profiles and Play", link: "/modzilla/profiles-and-play" },
          ],
        },
        {
          text: "Advanced features",
          collapsed: false,
          items: [
            { text: "The conflict check", link: "/modzilla/conflict-check" },
            { text: "Load order and LOOT", link: "/modzilla/load-order" },
            { text: "Mod installers (FOMOD)", link: "/modzilla/installers" },
            { text: "Saves", link: "/modzilla/saves" },
            { text: "Mod settings per profile", link: "/modzilla/mod-settings" },
            { text: "Mod packs and share codes", link: "/modzilla/mod-packs" },
            { text: "Game tools", link: "/modzilla/game-tools" },
            { text: "AI help (optional)", link: "/modzilla/ai-help" },
            { text: "Keyboard and controller", link: "/modzilla/keyboard" },
            { text: "Settings", link: "/modzilla/settings" },
          ],
        },
        {
          text: "Games and other managers",
          collapsed: false,
          items: [
            { text: "Steam Deck", link: "/modzilla/steam-deck" },
            { text: "Skyrim, Fallout and Bethesda games", link: "/modzilla/bethesda" },
            { text: "Baldur's Gate 3", link: "/modzilla/baldurs-gate-3" },
            { text: "Thunderstore and r2modman", link: "/modzilla/thunderstore" },
            { text: "Mod Organizer 2", link: "/modzilla/mod-organizer-2" },
            { text: "Terraria and tModLoader", link: "/modzilla/terraria" },
          ],
        },
        {
          text: "More",
          items: [
            { text: "What's new", link: "/modzilla/whats-new" },
            { text: "When a game won't start", link: "/modzilla/troubleshooting" },
            { text: "Data and backups", link: "/modzilla/data-and-backups" },
            { text: "Words used in Zom's Modzilla", link: "/modzilla/glossary" },
            { text: "Contact and feedback", link: "/modzilla/contact" },
          ],
        },
      ],
      "/mrp/": [
        {
          text: "Start here",
          items: [
            { text: "Overview", link: "/mrp/" },
            { text: "Live demo", link: "https://zombeatz.github.io/Zoms_MRP/" },
            { text: "GitHub", link: "https://github.com/ZomBeatz/Zoms_MRP" },
            { text: "Quick start", link: "/mrp/quick-start" },
            { text: "Installing and updating", link: "/mrp/installing" },
            { text: "Questions", link: "/mrp/faq" },
          ],
        },
        {
          text: "The basics",
          items: [
            { text: "Overview and problems", link: "/mrp/overview" },
            { text: "Fleet", link: "/mrp/fleet" },
            { text: "Missions and seasons", link: "/mrp/missions-and-seasons" },
            { text: "Crew and time off", link: "/mrp/crew" },
            { text: "Schedule", link: "/mrp/schedule" },
            { text: "Training", link: "/mrp/training" },
            { text: "Maintenance and inspections", link: "/mrp/maintenance" },
          ],
        },
        {
          text: "Advanced features",
          collapsed: false,
          items: [
            { text: "Crew planner", link: "/mrp/crew-planner" },
            { text: "Work limits", link: "/mrp/work-limits" },
            { text: "Filling the schedule", link: "/mrp/filling-the-schedule" },
            { text: "Balance", link: "/mrp/balance" },
            { text: "Reports and sharing", link: "/mrp/reports" },
            { text: "Costs", link: "/mrp/costs" },
            { text: "Keyboard shortcuts", link: "/mrp/keyboard" },
            { text: "Settings", link: "/mrp/settings" },
            { text: "The desktop app", link: "/mrp/desktop-app" },
            { text: "Phones and tablets", link: "/mrp/phones-and-tablets" },
          ],
        },
        {
          text: "Zom's MRP Server",
          collapsed: false,
          items: [
            { text: "Setting up a server", link: "/mrp/server" },
            { text: "People and roles", link: "/mrp/server-people" },
            { text: "Backups and security", link: "/mrp/server-backups" },
          ],
        },
        {
          text: "Set-up scenarios",
          collapsed: true,
          items: [
            { text: "All scenarios", link: "/mrp/scenarios/" },
            { text: "Two aircraft on 21-day hitches", link: "/mrp/scenarios/two-aircraft-21-days" },
            { text: "Four aircraft, some on 24-hour duty", link: "/mrp/scenarios/24-hour-duty" },
            { text: "A 100 hours in 30 days limit", link: "/mrp/scenarios/flight-hour-limit" },
            { text: "One scheduler, one computer", link: "/mrp/scenarios/one-computer" },
            { text: "A team on a server", link: "/mrp/scenarios/team-server" },
            { text: "Moving in from a spreadsheet", link: "/mrp/scenarios/from-a-spreadsheet" },
          ],
        },
        {
          text: "More",
          items: [
            { text: "What's new", link: "/mrp/whats-new" },
            { text: "Data and backups", link: "/mrp/data-and-backups" },
            { text: "Troubleshooting", link: "/mrp/troubleshooting" },
            { text: "Words used in Zom's MRP", link: "/mrp/glossary" },
            { text: "Contact and feedback", link: "/mrp/contact" },
          ],
        },
      ],
    },
    search: { provider: "local" },
    outline: { level: [2, 3], label: "On this page" },
    socialLinks: [{ icon: "github", link: "https://github.com/ZomBeatz" }],
    editLink: {
      // The design pages only include files from design/, so suggest changes to those.
      pattern: ({ filePath }) =>
        `https://github.com/ZomBeatz/zombeatz-docs/edit/main/${filePath.startsWith("design/") ? filePath : `site/${filePath}`}`,
      text: "Suggest a change to this page",
    },
    footer: {
      message:
        'Made by ZomBeatz Media · <a href="mailto:info@zombeatzmedia.com">info@zombeatzmedia.com</a> · <a href="https://zombeatz.github.io/Zomello/privacy.html">Privacy policy</a> · Text and pictures <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>',
    },
    docFooter: { prev: "Previous", next: "Next" },
  },
});
