# GrowthCopilot - Technical Architecture

This document details the software design patterns, layout schemas, data structures, and lifecycle sequences that power the **GrowthCopilot** platform.

---

## 🏗️ Core Architectural Layout

GrowthCopilot is designed as a high-performance **Single Page Application (SPA)** utilizing a modular three-tier client architecture:

```mermaid
graph TD
    UI[Viewport Interface: index.html] -->|DOM Handlers| CTRL[Controller Layer: app.js]
    STYLE[Design System: styles.css] -->|Theme Variables & Glassmorphism| UI
    CTRL -->|Reactive Sync| DB[LocalStorage Database State]
    CTRL -->|Async Loops| EM[Cold Email Dispatcher]
    CTRL -->|Console Sim| SC[Animated Lead Scraper]
    CTRL -->|API Handshakes| INT[Zapier Webhook integrations]
    CTRL -->|Double Datasets| CHART[Chart.js Funnel Analytics]
```

### 1. Viewport Interface Layer (`index.html`)
* **Responsive Sidebar Shell**: Fixed sidebar containing application brand badges and interactive tab buttons mapping directly to structural workspace viewport sections.
* **Workspace Viewports**: Custom tabbed frames designed to hide/reveal dynamically (`active` class selectors managed by JavaScript).
* **Modals & Overlays**: Isolated viewport overlays designed to present manual forms without redirecting the user.
* **Dynamic Content Nodes**: DOM binders mapping directly to CRM tables, logging consoles, progress sliders, and social lead selectors.

### 2. Design System & Styling Layer (`styles.css`)
* **Global Design Tokens**: Managed entirely via CSS custom variables (`:root`) containing curated hex keys (Deep Slate backgrounds, high-contrast neon accents for platforms, clean text secondary hierarchies).
* **Premium Glassmorphic Layouts**: Uses `backdrop-filter: blur(16px)` coupled with transluscent border borders (`rgba(255, 255, 255, 0.05)`) and offset box shadows to create high-end visual cards.
* **Micro-Animations Frame**: Defines CSS keyframes for pulsing indicators, bounce hover actions, sliding notifications, and system logs text generation.

### 3. Logic & Database State Controller Layer (`app.js`)
* **State Manager**: Reactive JSON database structure synced automatically to client-side `localStorage`. Every insertion, update, or deletion triggers a database save sequence.
* **Platform Lead Scraper**: Asynchronous iteration logic that mimics internet proxy rotation, search indices lookup, and profile structures extraction before generating realistic contact cards.
* **Email Queue Dispatcher**: Synchronous batch runner executing an `async/await` loop over target pipelines, resolving dynamic email templates using regex, firing simulated SMTP relays, and updating lead states.
* **Social Copilot Engine**: Resolves custom templates per selected prospect, writes final copy payloads directly to system clipboard, and launches deep web redirects to target accounts.
* **Webhook Sync Relay**: Async POST network requests emulator that serializes contact objects and posts them to API endpoints (e.g., Zapier) inside a simulated network loop.

---

## 📊 CRM Data Model Schema

Every prospect inside the global database is represented by the following JSON structure:

```json
{
  "id": "String (uuid / manual_ / scraped_ prefix)",
  "name": "String (Full name)",
  "role": "String (Job title / target niche)",
  "company": "String (Company name)",
  "email": "String (Verified company email)",
  "linkedin": "String (LinkedIn profile link)",
  "instagram": "String (Instagram handle link)",
  "status": "String (Scraped | Emailed | LinkedIn Connected | Instagram DMed | Replied | Converted)",
  "icp": "String (A | B | C rating)",
  "notes": "String (Custom prospect context details)"
}
```

---

## 🔄 Sequence Lifecycle Operations

### A. Lead Scraping Workflow Lifecycle
1. User inputs query keywords, locations, and limit. Click "Launch Scraper".
2. Scraper form trigger is captured; sets UI status to "Running", opens console log, starts progress bar.
3. JavaScript steps through log arrays sequentially, generating visual console updates.
4. On step 10, generator creates realistic mock leads list, populates temporary review grid, and unlocks "Sync to CRM".
5. Clicking Sync merges list into active storage database, fires custom Webhooks, updates KPIs, and updates Chart.js datasets.

### B. Social Copilot Outreach Workflow Lifecycle
1. User selects target lead from the social workstations pane.
2. JavaScript captures click, fetches lead object from database, and updates header banner details.
3. Outreach script builder reads active template (LinkedIn vs. Instagram text inputs), replaces `{first_name}`, `{company}`, `{role}`, and `{pain_point}` merge tags, and populates the editor text box.
4. User clicks **Copy outreach text** -> writes contents to `navigator.clipboard`.
5. User clicks **Open profile** -> opens social profile target handle in a new tab.
6. User connects/messages -> click **Mark outreach done** -> updates lead pipeline status in CRM and re-renders lists.
