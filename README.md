# 🚀 GrowthCopilot - Startup Outreach & CRM Automation Hub

**GrowthCopilot** is a premium, high-fidelity, single-page web dashboard designed for startup growth heads, sales development representatives (SDRs), and founders to speed up their outbound workflows by **10x**. 

It consolidates manual lead scraping, cold emailing, LinkedIn connection campaigns, Instagram outreach, and CRM pipeline tracking into a single, cohesive, glassmorphic UI.

---

## ✨ Key Features & Capabilities

### 1. 📊 Command Center (Real-Time Analytics)
* **Outreach KPIs**: Tracks Total Leads, Cold Emails Sent, LinkedIn Connections, and Instagram active DMs.
* **Conversion Funnel**: Real-time interactive double-dataset bar graph powered by **Chart.js** detailing pipeline metrics (Scraped -> Emailed -> Connected/DMed -> Replied -> Converted).
* **Daily Growth Checklist**: Pre-configured checklists linked directly to operations log outputs.
* **Live System Logs Console**: Custom black-box console outputting SMTP, scraper, and webhook callbacks.

### 2. 🕷️ Interactive Lead Scraper Simulator
* **Multi-Platform Targeting**: Configure extraction niches for LinkedIn Sales Navigator, Instagram Hashtags, Google Maps, or custom Web Domains.
* **Extraction Console**: Live-simulated scraping logs showing IP rotations, profile scanning, email verification steps, and ICP ratings calculations.
* **Lead Preview Grid**: Intermediary storage to audit scraped matches and batch-sync them straight into the CRM.

### 3. 🗃️ Advanced CRM Spreadsheet
* **Lifecycle Filtering**: Custom-styled filter chips categorizing prospects by active stage in the pipeline.
* **Inline Notes & Statuses**: Modify a contact's context details or pipeline stage on the fly; updates are saved instantly.
* **CSV Export & Import**:
  * **Export CSV**: Instantly converts your CRM table into a standardized `.csv` file.
  * **Import CSV**: Drag, drop, and parse external contact spreadsheets to append leads to your local database (includes duplicate checks).

### 4. ✉️ Cold Email Campaigner
* **Dynamic Tag Templater**: Custom editor with click-to-insert merge tags (`{first_name}`, `{company}`, `{role}`, `{pain_point}`).
* **Task Queue Dispatcher**: Trigger simulated SMTP outbound campaigns at customized safe intervals, logging responses and updating CRM statuses in real time.

### 5. 💬 Social Outreach Copilot (LinkedIn & Instagram 10x Speed)
* **Custom Personalization Pane**: Automatically compiles targeted messaging copy incorporating notes and templates.
* **1-Click Outreach Workflow**:
  1. Click **Copy outreach text** to copy script.
  2. Click **Open target profile** to load their live social profile in a new browser tab.
  3. Connect, paste the message, send, and click **Mark outreach done** to advance their CRM stage.

### 6. 🔗 Zapier & HubSpot Integrations Simulator
* **Handshake Handlers**: Toggles for Notion sync, HubSpot contact generation, Google Sheets row appending, and Webhook dispatching.
* **Webhook Handshake Handlers**: Enter standard endpoints and run simulated HTTP POST requests, printing response payloads.

---

## 🛠️ Technology Stack & Design System

* **Core Structure**: HTML5 Semantic markup.
* **Logic Layer**: Vanilla ES6+ JavaScript.
* **Styling Layer**: Vanilla CSS3 featuring:
  * Sleek glassmorphism (`backdrop-filter: blur(16px)`).
  * Frosted transparent borders and rich carbon overlay gradients.
  * Curated neon color accents mapping specialized channel tags.
  * Micro-animations (pulsing indicators, bounce alerts, smooth slide-ins).
* **Analytics**: **Chart.js** (loaded securely via CDN).
* **Typography**: Google Fonts Inter and Outfit; FontAwesome icon libraries.

---

## 🚀 Local Quickstart Guide

To run **GrowthCopilot** locally on your machine:

### Option A: Using Python (Built-in)
1. Open your terminal or Command Prompt.
2. Navigate to your project directory:
   ```bash
   H:
   cd \GrowthCopilot
   ```
3. Boot up the local server:
   ```bash
   python -m http.server 8000
   ```
4. Access the web dashboard at: [http://localhost:8000](http://localhost:8000)

### Option B: Using Node.js
1. Navigate to the project directory:
   ```bash
   H:
   cd \GrowthCopilot
   ```
2. Start the HTTP static server directly:
   ```bash
   npx http-server -p 8000
   ```
3. Open your browser and go to: [http://localhost:8000](http://localhost:8000)

---

## 📐 Software Architecture
For an in-depth breakdown of the project layout, sequences logic, and CRM data structures, please refer to our technical architecture guide:
👉 **[arch.md](arch.md)**
