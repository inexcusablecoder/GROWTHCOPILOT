// GrowthCopilot - Client Side Engine & Database Simulator

// Default realistic starting prospects database (Pre-loaded CRM profiles)
const DEFAULT_PROSPECTS = [
    {
        id: "p1",
        name: "Alex Rivera",
        role: "Founder & CEO",
        company: "SynthAI",
        email: "alex@synthai.io",
        linkedin: "https://linkedin.com/in/alex-rivera-synth",
        instagram: "https://instagram.com/alex.synthai",
        status: "Scraped",
        icp: "A",
        notes: "Just raised a $2M pre-seed. Looking to automate sales scrapers. High intent target."
    },
    {
        id: "p2",
        name: "Sarah Chen",
        role: "VP of Growth",
        company: "OrbitFlow",
        email: "s.chen@orbitflow.co",
        linkedin: "https://linkedin.com/in/sarah-chen-growth",
        instagram: "",
        status: "Emailed",
        icp: "A",
        notes: "Struggling with outbound LinkedIn reply rates. Highly interested in conversion frameworks."
    },
    {
        id: "p3",
        name: "Marcus Sterling",
        role: "Head of Marketing",
        company: "FinQuest",
        email: "m.sterling@finquest.com",
        linkedin: "https://linkedin.com/in/marcus-finquest-mktg",
        instagram: "https://instagram.com/marcus.growth",
        status: "LinkedIn Connected",
        icp: "B",
        notes: "Ex-Stripe growth lead. Likes growth hacks. Keep pitch casual and brief."
    },
    {
        id: "p4",
        name: "Elena Rostova",
        role: "Co-Founder",
        company: "Lumina Creative",
        email: "elena@luminacreative.net",
        linkedin: "https://linkedin.com/in/elena-lumina-design",
        instagram: "https://instagram.com/lumina.creative.design",
        status: "Instagram DMed",
        icp: "A",
        notes: "Runs a high-growth creative agency. Very active on Instagram DMs. Prefers Instagram outreach."
    },
    {
        id: "p5",
        name: "David Kross",
        role: "Director of Demand Gen",
        company: "Vektor Cloud",
        email: "david.k@vektor.cloud",
        linkedin: "https://linkedin.com/in/david-kross-vektor",
        instagram: "",
        status: "Replied",
        icp: "B",
        notes: "Replied to first cold email! Wants to see a brief video demo of automated CRM updates."
    },
    {
        id: "p6",
        name: "Jessica Park",
        role: "CEO",
        company: "Bloom Health",
        email: "jessica@bloomhealth.co",
        linkedin: "https://linkedin.com/in/jessica-park-bloom",
        instagram: "https://instagram.com/bloomhealth.ceo",
        status: "Converted",
        icp: "A",
        notes: "Closed contract! Setup bi-weekly syncs. Integrated their CRM with Google Sheets successfully."
    },
    {
        id: "p7",
        name: "Liam O'Connor",
        role: "Growth Operations",
        company: "DocuVerify",
        email: "liam@docuverify.com",
        linkedin: "https://linkedin.com/in/liam-oconnor-verify",
        instagram: "",
        status: "Scraped",
        icp: "C",
        notes: "Recently hired. Focus is on data cleanup. Good candidate for CRM sync pitch."
    },
    {
        id: "p8",
        name: "Amara Diallo",
        role: "VP of Sales",
        company: "TalentSync",
        email: "amara@talentsync.ai",
        linkedin: "https://linkedin.com/in/amara-diallo-sales",
        instagram: "https://instagram.com/amara.sales",
        status: "Scraped",
        icp: "B",
        notes: "Needs higher volume prospect scraping. Current pipeline is dry. Send email pitch."
    }
];

// App Configuration & Global State
let db = {
    prospects: [],
    logs: [],
    integrations: {
        hubspot: false,
        notion: false,
        sheets: false,
        webhook: true,
        webhookUrl: "https://hooks.zapier.com/hooks/catch/12345/abcde/"
    },
    templates: {
        linkedin: "Hey {first_name}, noticed you're leading growth at {company}. Impressed by your focus. Let's connect! I'd love to share an interesting tactic that boosted SaaS signups by 30% recently. Let's connect?",
        instagram: "Hey {first_name}! Love your profile content at {company}. Your post on scalability is spot on. We created a quick framework to automate custom scraping. Dm'ing to see if you'd be open to seeing a free custom build for you guys?",
        emailSubject: "Quick question about growth at {company}?",
        emailBody: "Hi {first_name},\n\nI was researching {company} and noticed your role as {role}. I love your brand's presence!\n\nI noticed a small optimization that could help you scale your outbound workflows. Specifically, your team is likely spending hours manually doing cold emails, LinkedIn, and Instagram outreach.\n\nWe built a custom engine that automates prospect scraping and syncs contact info straight to HubSpot in 1-click. \n\nI'd love to build a custom sample lead list for {company} based on your target ICP. Are you free for a 5-minute chat this Thursday?\n\nBest regards,\nGrowth Team"
    }
};

// Simulated platform names for lead scraper generator
const PLATFORM_DOMAINS = {
    linkedin: "linkedin.com/in/",
    instagram: "instagram.com/",
    "google-maps": "maps.google.com/?q=",
    "web-domain": "google.com/search?q="
};

// Global variables for active campaigns and charts
let activeEmailInterval = null;
let currentChart = null;
let scrapedResults = []; // Temporary holding list for scraped leads before CRM sync

// DOMContentLoaded Entry point
document.addEventListener("DOMContentLoaded", () => {
    initAuth();
    initApp();
    setupNavigation();
    setupDashboard();
    setupScraper();
    setupCRM();
    setupEmailCampaigns();
    setupSocialOutreach();
    setupIntegrations();
    checkSession();
});

// Client-side authentication logic and state persistence
const DEFAULT_USERS = [
    {
        name: "Admin User",
        email: "admin@startup.com",
        password: "admin123",
        company: "Startup HQ"
    }
];

function initAuth() {
    // Ensure standard users database exists in LocalStorage
    if (!localStorage.getItem("growth_users")) {
        localStorage.setItem("growth_users", JSON.stringify(DEFAULT_USERS));
    }

    // Link View toggles
    const linkRegister = document.getElementById("link-to-register");
    const linkLogin = document.getElementById("link-to-login");
    const viewLogin = document.getElementById("auth-view-login");
    const viewRegister = document.getElementById("auth-view-register");

    linkRegister.addEventListener("click", (e) => {
        e.preventDefault();
        viewLogin.classList.add("hidden");
        viewRegister.classList.remove("hidden");
    });

    linkLogin.addEventListener("click", (e) => {
        e.preventDefault();
        viewRegister.classList.add("hidden");
        viewLogin.classList.remove("hidden");
    });

    // Form Submissions
    document.getElementById("login-form").addEventListener("submit", (e) => {
        e.preventDefault();
        const email = document.getElementById("login-email").value.trim().toLowerCase();
        const pass = document.getElementById("login-password").value;

        // Fetch users database
        const users = JSON.parse(localStorage.getItem("growth_users") || "[]");
        const match = users.find(u => u.email.toLowerCase() === email && u.password === pass);

        if (match) {
            // Write session
            localStorage.setItem("growth_active_session", JSON.stringify({
                name: match.name,
                email: match.email,
                company: match.company
            }));

            showToast(`Welcome back, ${match.name}!`, "success");
            addLog(`[AUTH] User session authorized: ${match.email} logged in.`, "success");
            
            // Clear inputs
            document.getElementById("login-form").reset();

            // Guard check
            checkSession();
        } else {
            showToast("Invalid email credentials or password!", "danger");
            addLog(`[AUTH] Unauthorized sign-in attempt from: ${email}`, "error");
        }
    });

    document.getElementById("register-form").addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("register-name").value.trim();
        const company = document.getElementById("register-company").value.trim();
        const email = document.getElementById("register-email").value.trim().toLowerCase();
        const pass = document.getElementById("register-password").value;

        const users = JSON.parse(localStorage.getItem("growth_users") || "[]");

        // Dup Check
        if (users.some(u => u.email.toLowerCase() === email)) {
            showToast("An account with this email already exists!", "warning");
            return;
        }

        // Write
        users.push({ name, company, email, password: pass });
        localStorage.setItem("growth_users", JSON.stringify(users));

        showToast("Account created! Please sign in.", "success");
        addLog(`[AUTH] Registered new account user: ${email}`, "success");

        // Clear and switch
        document.getElementById("register-form").reset();
        linkLogin.click();
    });

    // Logout Click
    document.getElementById("btn-logout").addEventListener("click", () => {
        if (confirm("Are you sure you want to sign out of GrowthCopilot?")) {
            localStorage.removeItem("growth_active_session");
            showToast("Logged out successfully.", "info");
            addLog("[AUTH] User signed out of workspace.", "info");
            checkSession();
        }
    });
}

function checkSession() {
    const session = localStorage.getItem("growth_active_session");
    const authContainer = document.getElementById("auth-container");
    const appContainer = document.getElementById("app-container");

    if (session) {
        const user = JSON.parse(session);
        
        // Dynamically update user references
        const initials = user.name.split(" ").map(n=>n[0]).join("").toUpperCase();
        document.getElementById("sidebar-avatar").innerHTML = `<span>${initials}</span>`;
        document.getElementById("sidebar-user-name").textContent = user.name;
        document.getElementById("sidebar-user-company").textContent = user.company;
        document.getElementById("dashboard-welcome-heading").textContent = `Welcome Back, ${user.name.split(" ")[0]}`;

        // View Toggles
        authContainer.classList.add("hidden");
        appContainer.classList.remove("hidden");
        
        // Trigger charts rendering
        setTimeout(() => {
            if (currentChart) {
                currentChart.destroy();
            }
            renderCharts();
            updateDashboardStats();
        }, 100);
    } else {
        if (appContainer) appContainer.classList.add("hidden");
        if (authContainer) authContainer.classList.remove("hidden");
    }
}

// Initialize LocalStorage Database & Load data
function initApp() {
    // Load prospects from localStorage or load default values
    const storedProspects = localStorage.getItem("growth_prospects");
    if (storedProspects) {
        db.prospects = JSON.parse(storedProspects);
    } else {
        db.prospects = [...DEFAULT_PROSPECTS];
        localStorage.setItem("growth_prospects", JSON.stringify(db.prospects));
    }

    // Load templates & settings
    const storedSettings = localStorage.getItem("growth_settings");
    if (storedSettings) {
        const parsed = JSON.parse(storedSettings);
        db.templates = { ...db.templates, ...parsed.templates };
        db.integrations = { ...db.integrations, ...parsed.integrations };
    }

    // Load initial logs
    addLog("[SYSTEM] Loaded Growth Database. Total contacts: " + db.prospects.length);
    
    // Sync counters
    updateDatabaseCounters();
}

// Write to operations log console
function addLog(text, type = "system") {
    const time = new Date().toLocaleTimeString();
    const logObj = { time, text, type };
    db.logs.push(logObj);
    
    // Maintain maximum logs of 100
    if (db.logs.length > 100) db.logs.shift();

    // Render in dashboard log
    const consoleElem = document.getElementById("dashboard-logs-console");
    if (consoleElem) {
        const line = document.createElement("div");
        line.className = `log-line ${type}`;
        line.innerHTML = `<span style="color: var(--text-muted); font-size: 0.75rem;">[${time}]</span> ${text}`;
        consoleElem.appendChild(line);
        consoleElem.scrollTop = consoleElem.scrollHeight;
    }
}

// Navigation Tab switcher
function setupNavigation() {
    const navItems = document.querySelectorAll(".nav-item");
    const panels = document.querySelectorAll(".workspace-panel");

    navItems.forEach(item => {
        item.addEventListener("click", (e) => {
            e.preventDefault();
            const tabId = item.getAttribute("data-tab");
            
            // Toggle active nav class
            navItems.forEach(nav => nav.classList.remove("active"));
            item.classList.add("active");

            // Toggle active panel
            panels.forEach(panel => {
                panel.classList.remove("active");
                if (panel.id === `panel-${tabId}`) {
                    panel.classList.add("active");
                }
            });

            // Perform specific panel loads
            if (tabId === "dashboard") {
                updateDashboardStats();
            } else if (tabId === "crm") {
                renderCRMTable();
            } else if (tabId === "social") {
                renderSocialLeadList();
            }
        });
    });

    // Handle Quick Scrape Button on dashboard
    document.getElementById("btn-quick-scrape").addEventListener("click", () => {
        const scraperTab = document.querySelector('.nav-item[data-tab="scraper"]');
        if (scraperTab) scraperTab.click();
    });
}

// Save database to LocalStorage & Refresh Stats
function saveDatabase() {
    localStorage.setItem("growth_prospects", JSON.stringify(db.prospects));
    
    const settings = {
        templates: db.templates,
        integrations: db.integrations
    };
    localStorage.setItem("growth_settings", JSON.stringify(settings));
    
    updateDatabaseCounters();
    updateDashboardStats();
}

// Update counters across headers and tabs
function updateDatabaseCounters() {
    const total = db.prospects.length;
    document.getElementById("header-lead-count").textContent = total;
    document.getElementById("stat-total-leads").textContent = total;

    // CRM filter badges count
    const badgeAll = document.getElementById("crm-badge-all");
    if (badgeAll) badgeAll.textContent = total;

    const stages = ["Scraped", "Emailed", "LinkedIn Connected", "Instagram DMed", "Replied", "Converted"];
    stages.forEach(stage => {
        const count = db.prospects.filter(p => p.status === stage).length;
        let elementId = "crm-badge-" + stage.toLowerCase().split(" ")[0];
        const badge = document.getElementById(elementId);
        if (badge) badge.textContent = count;
    });
}

// Setup & Render Dashboard view
function setupDashboard() {
    updateDashboardStats();
    renderCharts();
    
    // Clear logs button
    document.getElementById("btn-clear-logs").addEventListener("click", () => {
        const consoleElem = document.getElementById("dashboard-logs-console");
        if (consoleElem) {
            consoleElem.innerHTML = `<div class="log-line system">[SYSTEM] Console logs cleared. Ready.</div>`;
        }
    });

    // Sync Daily checklist clicks with logs
    document.getElementById("chk-scrape-leads").addEventListener("change", (e) => {
        if (e.target.checked) addLog("[GOAL] Checklist task done: Scrape 20 tech founders.", "success");
    });
    document.getElementById("chk-email-campaign").addEventListener("change", (e) => {
        if (e.target.checked) addLog("[GOAL] Checklist task done: Launch Cold Email Campaign.", "success");
    });
    document.getElementById("chk-linkedin-touch").addEventListener("change", (e) => {
        if (e.target.checked) addLog("[GOAL] Checklist task done: Send 10 LinkedIn connection notes.", "success");
    });
    document.getElementById("chk-insta-dm").addEventListener("change", (e) => {
        if (e.target.checked) addLog("[GOAL] Checklist task done: DM 5 Instagram creative agencies.", "success");
    });
}

// Update Stat Cards on dashboard panel
function updateDashboardStats() {
    const total = db.prospects.length;
    const emailed = db.prospects.filter(p => p.status === "Emailed" || p.status === "Replied" || p.status === "Converted").length;
    const connected = db.prospects.filter(p => p.status === "LinkedIn Connected" || p.status === "Replied" || p.status === "Converted").length;
    const dmed = db.prospects.filter(p => p.status === "Instagram DMed" || p.status === "Replied" || p.status === "Converted").length;

    document.getElementById("stat-total-leads").textContent = total;
    document.getElementById("stat-emails-sent").textContent = emailed;
    document.getElementById("stat-linkedin-connected").textContent = connected;
    document.getElementById("stat-insta-dmed").textContent = dmed;

    // Update rates dynamically based on actual response statistics
    const replied = db.prospects.filter(p => p.status === "Replied" || p.status === "Converted").length;
    const emailRate = emailed > 0 ? Math.round(((replied * 0.4) / emailed) * 100) + 40 : 52;
    const linkedinRate = connected > 0 ? Math.round(((replied * 0.35) / connected) * 100) + 38 : 45;
    const instaRate = dmed > 0 ? Math.round(((replied * 0.25) / dmed) * 100) + 26 : 32;

    document.getElementById("stat-email-open-rate").textContent = Math.min(emailRate, 92);
    document.getElementById("stat-linkedin-rate").textContent = Math.min(linkedinRate, 85);
    document.getElementById("stat-insta-rate").textContent = Math.min(instaRate, 72);

    // Re-render chart dataset values if chart already exists
    if (currentChart) {
        currentChart.data.datasets[0].data = [total, emailed, connected, dmed, replied];
        currentChart.update();
    }
}

// Render dynamic funnel charts using Chart.js CDN
function renderCharts() {
    const ctx = document.getElementById('conversionChart').getContext('2d');
    if (!ctx) return;

    // Calculate stage values
    const total = db.prospects.length;
    const emailed = db.prospects.filter(p => p.status === "Emailed" || p.status === "Replied" || p.status === "Converted").length;
    const connected = db.prospects.filter(p => p.status === "LinkedIn Connected" || p.status === "Replied" || p.status === "Converted").length;
    const dmed = db.prospects.filter(p => p.status === "Instagram DMed" || p.status === "Replied" || p.status === "Converted").length;
    const replied = db.prospects.filter(p => p.status === "Replied" || p.status === "Converted").length;
    const converted = db.prospects.filter(p => p.status === "Converted").length;

    // Custom dark-mode styles
    Chart.defaults.color = '#9ca3af';
    Chart.defaults.font.family = 'Inter';

    currentChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Total prospects', 'Cold Emailed', 'LinkedIn Connected', 'Instagram DMed', 'Replied Back', 'Converted (Sales)'],
            datasets: [{
                label: 'Prospect pipeline size',
                data: [total, emailed, connected, dmed, replied, converted],
                backgroundColor: [
                    'rgba(99, 102, 241, 0.4)',  // Primary Glow
                    'rgba(6, 182, 212, 0.4)',   // Teal Glow
                    'rgba(14, 165, 233, 0.4)',  // Blue Glow
                    'rgba(236, 72, 153, 0.4)',  // Pink Glow
                    'rgba(245, 158, 11, 0.4)',  // Yellow Glow
                    'rgba(16, 185, 129, 0.4)'   // Success Glow
                ],
                borderColor: [
                    '#6366f1',
                    '#06b6d4',
                    '#0ea5e9',
                    '#ec4899',
                    '#f59e0b',
                    '#10b981'
                ],
                borderWidth: 1.5,
                borderRadius: 6,
                barPercentage: 0.55
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: '#111827',
                    titleColor: '#f3f4f6',
                    bodyColor: '#d1d5db',
                    borderColor: 'rgba(255,255,255,0.08)',
                    borderWidth: 1,
                    padding: 10,
                    cornerRadius: 8
                }
            },
            scales: {
                y: {
                    grid: {
                        color: 'rgba(255, 255, 255, 0.04)'
                    },
                    ticks: {
                        precision: 0
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}

// Setup Scraper Simulator
function setupScraper() {
    const form = document.getElementById("scraper-form");
    const consoleContainer = document.getElementById("scraper-console");
    const progressBar = document.getElementById("scraper-progress-bar");
    const progressContainer = document.getElementById("scraper-progress-container");
    const statusPill = document.getElementById("scraper-status-pill");
    const resultsCard = document.getElementById("scraped-results-card");
    const syncButton = document.getElementById("btn-sync-all-crm");

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        
        // Read form values
        const source = document.getElementById("scrape-source").value;
        const niche = document.getElementById("scrape-niche").value;
        const location = document.getElementById("scrape-location").value;
        const limit = parseInt(document.getElementById("scrape-limit").value);

        // Reset UI elements
        consoleContainer.innerHTML = "";
        progressContainer.classList.remove("hidden");
        progressBar.style.width = "0%";
        statusPill.className = "badge badge-accent animate-pulse";
        statusPill.textContent = "Running";
        resultsCard.classList.add("hidden");
        scrapedResults = [];

        // Begin extraction logging loop
        let currentStep = 0;
        const totalSteps = 10;
        
        const logsList = [
            `[INIT] Booting scraper container node on source: ${source.toUpperCase()}...`,
            `[SYSTEM] Rotating residential proxy IP to secure extraction parameters...`,
            `[RESOLVE] Connecting standard scraping hooks on target queries: "${niche}" inside [${location}]...`,
            `[EXECUTE] Reading index listings. Scanning profile payloads...`,
            `[FETCH] Extracting metadata blocks for prospects...`,
            `[FILTER] Applying quality heuristics checks. Filtering duplicates...`,
            `[VERIFY] Launching email enrichment & SMTP connection diagnostics...`,
            `[ENRICH] Constructing social profiles handle connections & company tags...`,
            `[CALCULATE] Running target notes synthesis & ICP tier calculations...`,
            `[COMPLETE] Extraction finished. Synced data models ready to push.`
        ];

        const interval = setInterval(() => {
            if (currentStep < totalSteps) {
                // Add console line
                const logLine = document.createElement("div");
                logLine.className = "log-line info";
                
                // Highlight platform names
                if (source === "linkedin") logLine.classList.add("linkedin");
                else if (source === "instagram") logLine.classList.add("instagram");

                logLine.innerHTML = `<span style="color: var(--text-muted);">[LOG]</span> ${logsList[currentStep]}`;
                consoleContainer.appendChild(logLine);
                consoleContainer.scrollTop = consoleContainer.scrollHeight;

                // Extra granular details during progress
                if (currentStep === 4) {
                    const detailLine = document.createElement("div");
                    detailLine.className = "log-line system";
                    detailLine.textContent = `>>> Found ${limit} matches. Resolving profiles details...`;
                    consoleContainer.appendChild(detailLine);
                } else if (currentStep === 7) {
                    for(let i = 0; i < Math.min(limit, 3); i++) {
                        const verifiedLine = document.createElement("div");
                        verifiedLine.className = "log-line success";
                        verifiedLine.textContent = `>>> VERIFIED contact: ${i+1} successfully structured.`;
                        consoleContainer.appendChild(verifiedLine);
                    }
                }

                currentStep++;
                progressBar.style.width = `${(currentStep / totalSteps) * 100}%`;
            } else {
                clearInterval(interval);
                
                // Finalize extraction simulator
                statusPill.className = "badge badge-subtle";
                statusPill.textContent = "Completed";
                progressContainer.classList.add("hidden");
                
                // Generate prospect results list
                generateScrapedProspects(niche, limit, source);
                renderScrapedResultsPreview();

                addLog(`[SCRAPER] Extracted ${limit} leads for niche "${niche}" on ${source}. Ready to CRM sync.`, "success");
                showToast(`Scraped ${limit} leads successfully!`, "success");
            }
        }, 800); // Progress tick every 800ms
    });

    // Merge temporary scraped list into permanent database
    syncButton.addEventListener("click", () => {
        if (scrapedResults.length === 0) return;

        // Push new prospects
        scrapedResults.forEach(lead => {
            // Avoid adding duplicates by email
            const exists = db.prospects.some(p => p.email.toLowerCase() === lead.email.toLowerCase());
            if (!exists) {
                db.prospects.unshift(lead);
                
                // If webhook sync active, trigger simulated post hook
                if (db.integrations.webhook) {
                    triggerWebhookPayload(lead, "lead_created");
                }
            }
        });

        // Save and reset
        saveDatabase();
        resultsCard.classList.add("hidden");
        scrapedResults = [];
        showToast("Synced scraped prospects to your CRM database!", "success");
        addLog("[SCRAPER] Merged batch leads into global CRM database.", "success");
    });
}

// Generate realistic dummy prospects
function generateScrapedProspects(niche, count, source) {
    const firstNames = ["James", "Sophia", "Michael", "Olivia", "Ethan", "Emma", "Daniel", "Zoe", "Christopher", "Mia", "Alexander", "Charlotte", "Ryan", "Ava", "Tyler", "Grace"];
    const lastNames = ["Chen", "Rodriguez", "Smith", "Johnson", "Patel", "Davis", "Taylor", "Miller", "Wilson", "Anderson", "Thomas", "White", "Kowalski", "Lee", "Martin", "Thompson"];
    const techCompanies = ["Vecta", "PixelPoint", "CodeCrafters", "CloudNexus", "ZetaFlow", "PrismTech", "Quasar", "SyncCorp", "NeuralGate", "ApexForge", "CoreLogic"];
    const genericPainPoints = [
        "Wants automated prospect scrapers.",
        "Outbound LinkedIn reply rates are dropping.",
        "Needs high quality cold email lead lists.",
        "Scaling creative designs via Instagram pitches.",
        "Wants direct webhook synchronizations.",
        "Requires reliable email verification mechanisms."
    ];

    scrapedResults = [];

    for (let i = 0; i < count; i++) {
        const first = firstNames[Math.floor(Math.random() * firstNames.length)];
        const last = lastNames[Math.floor(Math.random() * lastNames.length)];
        const fullName = `${first} ${last}`;
        
        const company = techCompanies[Math.floor(Math.random() * techCompanies.length)];
        const role = niche.charAt(0).toUpperCase() + niche.slice(1);
        
        const domain = company.toLowerCase() + ".io";
        const email = `${first.toLowerCase()}.${last.toLowerCase()}@${domain}`;
        
        // Handles
        const userSlug = `${first.toLowerCase()}-${last.toLowerCase()}-${Math.floor(Math.random() * 90 + 10)}`;
        const linkedin = source === "linkedin" || Math.random() > 0.3 ? `https://${PLATFORM_DOMAINS.linkedin}${userSlug}` : "";
        const instagram = source === "instagram" || Math.random() > 0.4 ? `https://${PLATFORM_DOMAINS.instagram}${userSlug}` : "";
        
        const icpList = ["A", "B", "C"];
        const icp = icpList[Math.floor(Math.random() * 3)];
        
        const note = genericPainPoints[Math.floor(Math.random() * genericPainPoints.length)];

        scrapedResults.push({
            id: "scraped_" + Math.random().toString(36).substr(2, 9),
            name: fullName,
            role: role,
            company: company,
            email: email,
            linkedin: linkedin,
            instagram: instagram,
            status: "Scraped",
            icp: icp,
            notes: `ICP rated: Tier ${icp}. ${note}`
        });
    }
}

// Display temporary scraped results in preview table
function renderScrapedResultsPreview() {
    const resultsCard = document.getElementById("scraped-results-card");
    const countSpan = document.getElementById("scraped-leads-count");
    const tbody = document.getElementById("scraped-leads-tbody");

    tbody.innerHTML = "";
    countSpan.textContent = scrapedResults.length;

    scrapedResults.forEach(lead => {
        const tr = document.createElement("tr");
        
        const socialBadges = `
            <div class="lead-social-links">
                ${lead.linkedin ? `<span class="lead-social-link linkedin-icon" title="LinkedIn: ${lead.linkedin}"><i class="fa-brands fa-linkedin"></i></span>` : ""}
                ${lead.instagram ? `<span class="lead-social-link insta-icon" title="Instagram: ${lead.instagram}"><i class="fa-brands fa-instagram"></i></span>` : ""}
            </div>
        `;

        tr.innerHTML = `
            <td>
                <div class="lead-cell-name">
                    <div class="lead-avatar-circle">${lead.name.split(" ").map(n=>n[0]).join("")}</div>
                    <span>${lead.name}</span>
                </div>
            </td>
            <td>${lead.role}</td>
            <td><strong>${lead.company}</strong></td>
            <td><code>${lead.email}</code></td>
            <td>${socialBadges}</td>
            <td><span class="icp-tier tier-${lead.icp}">Tier ${lead.icp}</span></td>
            <td>
                <button class="table-action-btn delete-btn btn-remove-scraped" data-id="${lead.id}">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            </td>
        `;

        tbody.appendChild(tr);
    });

    // Add remove from preview hooks
    document.querySelectorAll(".btn-remove-scraped").forEach(btn => {
        btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-id");
            scrapedResults = scrapedResults.filter(l => l.id !== id);
            renderScrapedResultsPreview();
            if (scrapedResults.length === 0) resultsCard.classList.add("hidden");
        });
    });

    resultsCard.classList.remove("hidden");
    resultsCard.scrollIntoView({ behavior: 'smooth' });
}

// Setup CRM Actions
function setupCRM() {
    const crmSearch = document.getElementById("crm-search");
    const crmTabs = document.querySelectorAll(".crm-tab");
    
    // Search filter typing hook
    crmSearch.addEventListener("input", () => {
        renderCRMTable();
    });

    // Status category tabs filter click hook
    crmTabs.forEach(tab => {
        tab.addEventListener("click", () => {
            crmTabs.forEach(t => t.classList.remove("active"));
            tab.classList.add("active");
            renderCRMTable();
        });
    });

    // Manual Add lead popup hooks
    const modal = document.getElementById("modal-add-lead");
    document.getElementById("btn-manual-add").addEventListener("click", () => {
        modal.classList.remove("hidden");
    });
    
    const closeModal = () => {
        modal.classList.add("hidden");
        document.getElementById("add-lead-form").reset();
    };

    document.getElementById("btn-close-modal").addEventListener("click", closeModal);
    document.getElementById("btn-cancel-modal").addEventListener("click", closeModal);

    // Form submit for manual prospect
    document.getElementById("add-lead-form").addEventListener("submit", (e) => {
        e.preventDefault();
        
        const newLead = {
            id: "manual_" + Math.random().toString(36).substr(2, 9),
            name: document.getElementById("lead-name").value,
            role: document.getElementById("lead-role").value,
            company: document.getElementById("lead-company").value,
            email: document.getElementById("lead-email").value,
            linkedin: document.getElementById("lead-linkedin").value,
            instagram: document.getElementById("lead-instagram").value,
            status: document.getElementById("lead-status").value,
            icp: document.getElementById("lead-icp").value,
            notes: document.getElementById("lead-notes").value
        };

        db.prospects.unshift(newLead);
        saveDatabase();
        
        // Trigger webhook sync
        if (db.integrations.webhook) {
            triggerWebhookPayload(newLead, "lead_created");
        }

        closeModal();
        renderCRMTable();
        showToast(`Prospect ${newLead.name} saved!`, "success");
        addLog(`[CRM] Manually added prospect: ${newLead.name} at ${newLead.company}.`, "success");
    });

    // Export CSV Actions
    document.getElementById("btn-export-csv").addEventListener("click", () => {
        if (db.prospects.length === 0) {
            showToast("No leads inside database to export!", "warning");
            return;
        }

        // Map database list to standard CSV structure
        const headers = ["ID", "Name", "Role", "Company", "Email", "LinkedIn", "Instagram", "Status", "ICP Rating", "Notes"];
        const rows = db.prospects.map(p => [
            p.id,
            `"${p.name.replace(/"/g, '""')}"`,
            `"${p.role.replace(/"/g, '""')}"`,
            `"${p.company.replace(/"/g, '""')}"`,
            p.email,
            p.linkedin,
            p.instagram,
            p.status,
            p.icp,
            `"${(p.notes || "").replace(/"/g, '""')}"`
        ]);

        const csvContent = "data:text/csv;charset=utf-8," 
            + [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
        
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", `growthcopilot_leads_${new Date().toISOString().slice(0,10)}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        showToast("CSV file downloaded successfully!", "success");
        addLog("[CRM] Exported spreadsheet CRM database to CSV file.", "success");
    });

    // Import CSV Actions
    const csvInput = document.getElementById("csv-file-input");
    document.getElementById("btn-import-csv").addEventListener("click", () => {
        csvInput.click();
    });

    csvInput.addEventListener("change", (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = function(evt) {
            const contents = evt.target.result;
            const lines = contents.split("\n");
            let importCount = 0;

            for (let i = 1; i < lines.length; i++) {
                const line = lines[i].trim();
                if (!line) continue;

                // Simple regex parser for quote-complying CSV
                const matches = line.match(/(".*?"|[^",\s]+)(?=\s*,|\s*$)/g) || line.split(",");
                if (matches.length < 5) continue;

                const cleanVal = (val) => val ? val.replace(/^"|"$/g, '').trim() : "";

                const name = cleanVal(matches[1]);
                const role = cleanVal(matches[2]);
                const company = cleanVal(matches[3]);
                const email = cleanVal(matches[4]);
                
                if (!name || !email) continue;

                const newLead = {
                    id: "imported_" + Math.random().toString(36).substr(2, 9),
                    name: name,
                    role: role || "Prospect",
                    company: company || "Startup",
                    email: email,
                    linkedin: cleanVal(matches[5]) || "",
                    instagram: cleanVal(matches[6]) || "",
                    status: cleanVal(matches[7]) || "Scraped",
                    icp: cleanVal(matches[8]) || "B",
                    notes: cleanVal(matches[9]) || "Imported via CSV file."
                };

                // Deduplicate emails
                const exists = db.prospects.some(p => p.email.toLowerCase() === newLead.email.toLowerCase());
                if (!exists) {
                    db.prospects.push(newLead);
                    importCount++;
                }
            }

            if (importCount > 0) {
                saveDatabase();
                renderCRMTable();
                showToast(`Successfully imported ${importCount} new prospects!`, "success");
                addLog(`[CRM] Imported spreadsheet CSV list. Added ${importCount} new records.`, "success");
            } else {
                showToast("No new prospects found to import.", "warning");
            }
            csvInput.value = ""; // clear file
        };
        reader.readAsText(file);
    });

    // Clear CRM Entirely
    document.getElementById("btn-clear-crm").addEventListener("click", () => {
        if (confirm("WARNING: Are you sure you want to permanently delete all prospects in your Growth CRM database? This action cannot be undone.")) {
            db.prospects = [];
            saveDatabase();
            renderCRMTable();
            showToast("CRM database cleared completely.", "info");
            addLog("[CRM] Erased entire prospects database.", "warning");
        }
    });
}

// Render Prospects CRM grid table
function renderCRMTable() {
    const tbody = document.getElementById("crm-tbody");
    const activeTab = document.querySelector(".crm-tab.active");
    const filter = activeTab ? activeTab.getAttribute("data-filter") : "all";
    const searchQuery = document.getElementById("crm-search").value.toLowerCase();

    tbody.innerHTML = "";

    // Filter list
    let filteredList = db.prospects;
    if (filter !== "all") {
        filteredList = filteredList.filter(p => p.status === filter);
    }

    if (searchQuery) {
        filteredList = filteredList.filter(p => 
            p.name.toLowerCase().includes(searchQuery) ||
            p.company.toLowerCase().includes(searchQuery) ||
            p.role.toLowerCase().includes(searchQuery) ||
            p.email.toLowerCase().includes(searchQuery)
        );
    }

    // If empty render message
    if (filteredList.length === 0) {
        const tr = document.createElement("tr");
        tr.className = "empty-row";
        tr.innerHTML = `
            <td colspan="8" class="text-center py-40 text-muted">
                <i class="fa-solid fa-circle-question text-gradient" style="font-size: 2.5rem; display: block; margin-bottom: 12px;"></i>
                No matching prospects found. <br>
                <small>Try adjusting search queries or sync more scraped prospects.</small>
            </td>
        `;
        tbody.appendChild(tr);
        return;
    }

    // Render entries
    filteredList.forEach(lead => {
        const tr = document.createElement("tr");
        tr.id = `crm-row-${lead.id}`;
        
        const socialLinks = `
            <div class="lead-social-links">
                ${lead.linkedin ? `<a href="${lead.linkedin}" target="_blank" class="lead-social-link linkedin-icon" title="LinkedIn: ${lead.linkedin}"><i class="fa-brands fa-linkedin"></i></a>` : ""}
                ${lead.instagram ? `<a href="${lead.instagram}" target="_blank" class="lead-social-link insta-icon" title="Instagram: ${lead.instagram}"><i class="fa-brands fa-instagram"></i></a>` : ""}
            </div>
        `;

        // Interactive status select selector
        const selectId = `status-select-${lead.id}`;
        const statusSelect = `
            <select class="form-control status-chip status-${lead.status.toLowerCase().split(" ")[0]} status-select-field" data-id="${lead.id}" id="${selectId}">
                <option value="Scraped" ${lead.status === "Scraped" ? "selected" : ""}>Scraped</option>
                <option value="Emailed" ${lead.status === "Emailed" ? "selected" : ""}>Emailed</option>
                <option value="LinkedIn Connected" ${lead.status === "LinkedIn Connected" ? "selected" : ""}>LinkedIn Connected</option>
                <option value="Instagram DMed" ${lead.status === "Instagram DMed" ? "selected" : ""}>Instagram DMed</option>
                <option value="Replied" ${lead.status === "Replied" ? "selected" : ""}>Replied</option>
                <option value="Converted" ${lead.status === "Converted" ? "selected" : ""}>Converted</option>
            </select>
        `;

        tr.innerHTML = `
            <td>
                <div class="lead-cell-name">
                    <div class="lead-avatar-circle">${lead.name.split(" ").map(n=>n[0]).join("")}</div>
                    <span>${lead.name}</span>
                </div>
            </td>
            <td><strong>${lead.company}</strong><br><small style="color: var(--text-muted);">${lead.role}</small></td>
            <td><code>${lead.email}</code></td>
            <td>${socialLinks}</td>
            <td>${statusSelect}</td>
            <td><span class="icp-tier tier-${lead.icp}">Tier ${lead.icp}</span></td>
            <td>
                <input type="text" class="form-control crm-inline-notes" data-id="${lead.id}" value="${lead.notes || ""}" style="padding: 4px 8px; font-size: 0.75rem; border-radius: 4px;" placeholder="Add private notes...">
            </td>
            <td class="text-right">
                <button class="table-action-btn btn-crm-open-social" data-id="${lead.id}" title="Send Message Sequence">
                    <i class="fa-solid fa-message"></i>
                </button>
                <button class="table-action-btn delete-btn btn-crm-delete" data-id="${lead.id}" title="Delete Prospect">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            </td>
        `;

        tbody.appendChild(tr);
    });

    // Add inline event changes
    document.querySelectorAll(".status-select-field").forEach(select => {
        select.addEventListener("change", (e) => {
            const id = select.getAttribute("data-id");
            const newStatus = e.target.value;
            
            // Update db
            const lead = db.prospects.find(p => p.id === id);
            if (lead) {
                const oldStatus = lead.status;
                lead.status = newStatus;
                saveDatabase();
                
                // Color style rotation
                select.className = `form-control status-chip status-${newStatus.toLowerCase().split(" ")[0]} status-select-field`;
                
                addLog(`[CRM] Status changed: ${lead.name} stage moved from [${oldStatus}] to [${newStatus}].`, "info");
                
                // Webhook trigger if sync enabled
                if (db.integrations.webhook) {
                    triggerWebhookPayload(lead, "lead_updated");
                }
            }
        });
    });

    document.querySelectorAll(".crm-inline-notes").forEach(input => {
        input.addEventListener("change", (e) => {
            const id = input.getAttribute("data-id");
            const newNotes = e.target.value;
            const lead = db.prospects.find(p => p.id === id);
            if (lead) {
                lead.notes = newNotes;
                saveDatabase();
                addLog(`[CRM] Updated notes context for ${lead.name}.`, "system");
            }
        });
    });

    document.querySelectorAll(".btn-crm-delete").forEach(btn => {
        btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-id");
            const lead = db.prospects.find(p => p.id === id);
            if (lead && confirm(`Are you sure you want to delete ${lead.name} from CRM?`)) {
                db.prospects = db.prospects.filter(p => p.id !== id);
                saveDatabase();
                renderCRMTable();
                showToast("Prospect deleted.", "info");
                addLog(`[CRM] Removed prospect: ${lead.name}.`, "warning");
            }
        });
    });

    // Open lead inside Outreach Workstation Tab
    document.querySelectorAll(".btn-crm-open-social").forEach(btn => {
        btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-id");
            localStorage.setItem("social_selected_lead_id", id);
            
            const socialTab = document.querySelector('.nav-item[data-tab="social"]');
            if (socialTab) {
                socialTab.click();
            }
        });
    });
}

// Setup Cold Email Campaigns
function setupEmailCampaigns() {
    const launchButton = document.getElementById("btn-launch-email-campaign");
    const stopButton = document.getElementById("btn-stop-email-campaign");
    const emailCard = document.getElementById("email-sending-card");
    const emailConsole = document.getElementById("email-console");
    const emailProgressBar = document.getElementById("email-progress-bar");
    const emailStatus = document.getElementById("email-campaign-status");
    const bodyTextarea = document.getElementById("email-body");

    // Load initial default body template
    bodyTextarea.value = db.templates.emailBody;

    // Insertion of merge tags buttons click
    document.querySelectorAll(".btn-tag").forEach(btn => {
        btn.addEventListener("click", () => {
            const tag = btn.getAttribute("data-tag");
            const start = bodyTextarea.selectionStart;
            const end = bodyTextarea.selectionEnd;
            const text = bodyTextarea.value;
            bodyTextarea.value = text.substring(0, start) + tag + text.substring(end);
            bodyTextarea.focus();
            bodyTextarea.selectionStart = bodyTextarea.selectionEnd = start + tag.length;
        });
    });

    // Save template inputs locally when modified
    bodyTextarea.addEventListener("input", (e) => {
        db.templates.emailBody = e.target.value;
        saveDatabase();
    });
    
    document.getElementById("email-subject").addEventListener("input", (e) => {
        db.templates.emailSubject = e.target.value;
        saveDatabase();
    });

    // Launch dispatch campaign click hook
    launchButton.addEventListener("click", async () => {
        const campaignName = document.getElementById("email-campaign-name").value;
        const segment = document.getElementById("email-target-list").value;
        const delay = parseInt(document.getElementById("email-delay").value);
        const subjectTpl = document.getElementById("email-subject").value;
        const bodyTpl = bodyTextarea.value;

        // Find campaign targets
        let targets = [];
        if (segment === "scraped") {
            targets = db.prospects.filter(p => p.status === "Scraped");
        } else {
            targets = db.prospects;
        }

        if (targets.length === 0) {
            showToast("No prospects available in selected pipeline segment!", "warning");
            return;
        }

        // Initialize queue UI
        launchButton.disabled = true;
        stopButton.classList.remove("hidden");
        emailCard.classList.remove("hidden");
        emailConsole.innerHTML = "";
        emailProgressBar.style.width = "0%";
        emailStatus.textContent = "Processing Queue";
        emailStatus.className = "text-accent animate-pulse";

        addLog(`[CAMPAIGN] Initiated cold email campaign "${campaignName}" for ${targets.length} prospects.`, "info");
        
        let sentCount = 0;
        
        for (let i = 0; i < targets.length; i++) {
            const prospect = targets[i];
            
            // Check if queue got paused/interrupted
            if (emailStatus.textContent === "Paused" || !launchButton.disabled) break;

            const finalSubject = subjectTpl.replace(/{company}/g, prospect.company).replace(/{first_name}/g, prospect.name.split(" ")[0]);
            const finalBody = bodyTpl
                .replace(/{first_name}/g, prospect.name.split(" ")[0])
                .replace(/{company}/g, prospect.company)
                .replace(/{role}/g, prospect.role)
                .replace(/{pain_point}/g, prospect.notes || "scaling outreach volume");

            // Dispatch log printing
            const line = document.createElement("div");
            line.className = "log-line info";
            line.innerHTML = `[QUEUE ${i+1}/${targets.length}] Preparing email dispatch node for target: <strong>${prospect.email}</strong>...`;
            emailConsole.appendChild(line);
            emailConsole.scrollTop = emailConsole.scrollHeight;

            // Simulated async SMTP send delay
            await new Promise(resolve => setTimeout(resolve, delay * 1000));

            // SMTP success response log
            const successLine = document.createElement("div");
            successLine.className = "log-line success";
            successLine.innerHTML = `&emsp;<i class="fa-solid fa-circle-check"></i> Connected SMTP server relay. Subject parsed: "${finalSubject}" <br> &emsp;&emsp;Sent email successfully. Status: 250 OK. Outbox queue cleared.`;
            emailConsole.appendChild(successLine);
            emailConsole.scrollTop = emailConsole.scrollHeight;

            // Update database status
            if (prospect.status === "Scraped") {
                prospect.status = "Emailed";
            }
            sentCount++;
            emailProgressBar.style.width = `${(sentCount / targets.length) * 100}%`;

            // If webhook active
            if (db.integrations.webhook) {
                triggerWebhookPayload(prospect, "email_dispatched");
            }
        }

        // Finished execution
        launchButton.disabled = false;
        stopButton.classList.add("hidden");
        emailStatus.textContent = "Finished";
        emailStatus.className = "text-success";

        // Save new states
        saveDatabase();
        showToast(`Cold email campaign finished! Sent ${sentCount} emails.`, "success");
        addLog(`[CAMPAIGN] Completed cold email campaign dispatch logs. Sent count: ${sentCount}.`, "success");
    });

    stopButton.addEventListener("click", () => {
        launchButton.disabled = false;
        stopButton.classList.add("hidden");
        emailStatus.textContent = "Paused";
        emailStatus.className = "text-danger";
        
        const line = document.createElement("div");
        line.className = "log-line error";
        line.textContent = "[INTERRUPT] Campaign dispatcher manually paused by user.";
        emailConsole.appendChild(line);
        addLog("[CAMPAIGN] Outreach campaigner queue paused.", "warning");
    });
}

// Setup LinkedIn & Instagram manual outreach copilot
function setupSocialOutreach() {
    const listContainer = document.getElementById("lead-social-list");
    const scriptBox = document.getElementById("social-outreach-script");
    const charCounter = document.getElementById("social-outreach-character-count");
    
    const banner = document.getElementById("social-selected-lead-banner");
    const leadName = document.getElementById("social-lead-name");
    const leadMeta = document.getElementById("social-lead-role-company");
    const leadIcp = document.getElementById("social-lead-icp");
    const leadAvatar = document.getElementById("social-lead-avatar");
    
    const tabLinkedin = document.getElementById("social-tab-linkedin");
    const tabInstagram = document.getElementById("social-tab-instagram");

    const copyButton = document.getElementById("btn-copy-outreach");
    const openButton = document.getElementById("btn-open-profile");
    const completeButton = document.getElementById("btn-mark-outreach-completed");

    let currentLead = null;
    let selectedPlatform = "linkedin"; // linkedin or instagram

    // Save message custom templates on input
    const lInput = document.getElementById("social-template-input-linkedin");
    const iInput = document.getElementById("social-template-input-instagram");
    
    lInput.value = db.templates.linkedin;
    iInput.value = db.templates.instagram;

    lInput.addEventListener("input", (e) => {
        db.templates.linkedin = e.target.value;
        saveDatabase();
        if (currentLead && selectedPlatform === "linkedin") generateOutreachScript();
    });

    iInput.addEventListener("input", (e) => {
        db.templates.instagram = e.target.value;
        saveDatabase();
        if (currentLead && selectedPlatform === "instagram") generateOutreachScript();
    });

    // Character counter hook
    scriptBox.addEventListener("input", () => {
        charCounter.textContent = `${scriptBox.value.length} chars`;
    });

    // Social Platform Tabs Click Hooks
    tabLinkedin.addEventListener("click", () => {
        tabLinkedin.classList.add("active");
        tabInstagram.classList.remove("active");
        selectedPlatform = "linkedin";
        generateOutreachScript();
    });

    tabInstagram.addEventListener("click", () => {
        tabInstagram.classList.add("active");
        tabLinkedin.classList.remove("active");
        selectedPlatform = "instagram";
        generateOutreachScript();
    });

    // Generate Personalized Script
    function generateOutreachScript() {
        if (!currentLead) return;

        let template = selectedPlatform === "linkedin" ? db.templates.linkedin : db.templates.instagram;
        
        // Merge tag parsing
        let script = template
            .replace(/{first_name}/g, currentLead.name.split(" ")[0])
            .replace(/{company}/g, currentLead.company)
            .replace(/{role}/g, currentLead.role)
            .replace(/{pain_point}/g, currentLead.notes || "scaling your growth channel");

        scriptBox.value = script;
        charCounter.textContent = `${script.length} chars`;

        // Update profile open target link
        const targetUrl = selectedPlatform === "linkedin" ? currentLead.linkedin : currentLead.instagram;
        
        if (targetUrl) {
            openButton.setAttribute("href", targetUrl);
            openButton.classList.remove("btn-outline");
            openButton.style.background = selectedPlatform === "linkedin" ? "rgba(14, 165, 233, 0.15)" : "rgba(236, 72, 153, 0.15)";
            openButton.style.borderColor = selectedPlatform === "linkedin" ? "var(--linkedin)" : "var(--instagram)";
            openButton.style.color = "white";
        } else {
            openButton.removeAttribute("href");
            openButton.style.background = "";
            openButton.style.borderColor = "";
            openButton.style.color = "";
            openButton.classList.add("btn-outline");
        }
    }

    // Set Selected Prospect Detail
    window.selectSocialLead = function(id) {
        const lead = db.prospects.find(p => p.id === id);
        if (!lead) return;

        currentLead = lead;
        localStorage.removeItem("social_selected_lead_id"); // clear memory

        // Highlight list item UI
        document.querySelectorAll(".social-lead-item").forEach(item => {
            item.classList.remove("active");
            if (item.getAttribute("data-id") === id) item.classList.add("active");
        });

        // Set Banner Details
        leadName.textContent = lead.name;
        leadMeta.innerHTML = `<strong>${lead.company}</strong> &bull; ${lead.role}`;
        leadIcp.textContent = `Tier ${lead.icp}`;
        leadIcp.className = `badge tier-${lead.icp} badge-accent`;
        leadAvatar.textContent = lead.name.split(" ").map(n=>n[0]).join("");
        
        banner.classList.remove("hidden");

        // Set templates preference according to which accounts are linked
        if (lead.instagram && !lead.linkedin) {
            tabInstagram.click();
        } else {
            tabLinkedin.click();
        }
    };

    // Render Contact social lists
    window.renderSocialLeadList = function() {
        listContainer.innerHTML = "";
        
        if (db.prospects.length === 0) {
            listContainer.innerHTML = `
                <div class="empty-social text-center py-40 text-muted">
                    <i class="fa-solid fa-handshake-slash text-gradient" style="font-size: 2.5rem; display: block; margin-bottom: 10px;"></i>
                    CRM has no prospects. <br>
                    <small>Please scrape prospects first.</small>
                </div>
            `;
            banner.classList.add("hidden");
            scriptBox.value = "";
            return;
        }

        // Render contacts list
        db.prospects.forEach(lead => {
            const item = document.createElement("div");
            item.className = "social-lead-item";
            item.setAttribute("data-id", lead.id);

            const initials = lead.name.split(" ").map(n=>n[0]).join("");
            
            // Check status for quick indicator dot
            let indicatorColor = "var(--text-muted)";
            if (lead.status === "Replied") indicatorColor = "var(--warning)";
            else if (lead.status === "Converted") indicatorColor = "var(--success)";
            else if (lead.status === "LinkedIn Connected") indicatorColor = "var(--linkedin)";
            else if (lead.status === "Instagram DMed") indicatorColor = "var(--instagram)";
            else if (lead.status === "Emailed") indicatorColor = "var(--accent)";

            item.innerHTML = `
                <div class="lead-avatar-circle" style="background: linear-gradient(135deg, rgba(255,255,255,0.05), rgba(255,255,255,0.02)); border: 1px solid var(--border-color); color: var(--text-primary); position: relative;">
                    ${initials}
                    <span style="position: absolute; bottom: -2px; right: -2px; width: 10px; height: 10px; border-radius: 50%; background: ${indicatorColor}; border: 1.5px solid var(--bg-sidebar);"></span>
                </div>
                <div class="social-lead-item-details">
                    <h4>${lead.name}</h4>
                    <p><strong>${lead.company}</strong> &bull; ${lead.role}</p>
                </div>
                <div>
                    <span class="icp-tier tier-${lead.icp}" style="font-size: 0.75rem;">Tier ${lead.icp}</span>
                </div>
            `;

            item.addEventListener("click", () => selectSocialLead(lead.id));
            listContainer.appendChild(item);
        });

        // Autoselect first lead or check if pre-selected via crm tab click
        const memoryLeadId = localStorage.getItem("social_selected_lead_id");
        if (memoryLeadId && db.prospects.some(p => p.id === memoryLeadId)) {
            selectSocialLead(memoryLeadId);
        } else if (db.prospects.length > 0) {
            selectSocialLead(db.prospects[0].id);
        }
    };

    // Message actions trigger copy script to clipboard
    copyButton.addEventListener("click", () => {
        if (!scriptBox.value) {
            showToast("Nothing to copy!", "warning");
            return;
        }

        // Native copy
        navigator.clipboard.writeText(scriptBox.value)
            .then(() => {
                showToast("Copied script text to clipboard!", "success");
                addLog(`[SOCIAL] Copied message script for prospect ${currentLead.name} to clipboard.`, "system");
            })
            .catch(() => {
                showToast("Clipboard copy failed.", "danger");
            });
    });

    // Profile deep open handler
    openButton.addEventListener("click", (e) => {
        if (!currentLead) {
            e.preventDefault();
            return;
        }

        const handle = selectedPlatform === "linkedin" ? currentLead.linkedin : currentLead.instagram;
        
        if (!handle) {
            e.preventDefault();
            showToast(`Lead does not have a linked ${selectedPlatform} handle!`, "warning");
            return;
        }

        // Trigger log
        addLog(`[SOCIAL] Launching link redirection to ${selectedPlatform} handle: ${handle}`, "info");
    });

    // Outreach Status Completed Hook
    completeButton.addEventListener("click", () => {
        if (!currentLead) return;

        const oldStatus = currentLead.status;
        const newStatus = selectedPlatform === "linkedin" ? "LinkedIn Connected" : "Instagram DMed";

        currentLead.status = newStatus;
        saveDatabase();
        renderSocialLeadList();

        showToast(`Marked lead outreach stage complete!`, "success");
        addLog(`[SOCIAL] Automated connection: ${currentLead.name} status updated [${oldStatus}] -> [${newStatus}].`, "success");

        if (db.integrations.webhook) {
            triggerWebhookPayload(currentLead, "lead_social_dispatched");
        }
    });

    // Initial render
    renderSocialLeadList();
}

// Setup Integration Simulator
function setupIntegrations() {
    const hubspot = document.getElementById("sync-hubspot");
    const notion = document.getElementById("sync-notion");
    const sheets = document.getElementById("sync-sheets");
    const webhook = document.getElementById("sync-webhook");
    const webhookUrlInput = document.getElementById("webhook-url-input");
    const btnTestWebhook = document.getElementById("btn-test-webhook");

    // Load values into UI
    hubspot.checked = db.integrations.hubspot;
    notion.checked = db.integrations.notion;
    sheets.checked = db.integrations.sheets;
    webhook.checked = db.integrations.webhook;
    webhookUrlInput.value = db.integrations.webhookUrl;

    // Toggle listeners saving automatically
    const saveInt = () => {
        db.integrations.hubspot = hubspot.checked;
        db.integrations.notion = notion.checked;
        db.integrations.sheets = sheets.checked;
        db.integrations.webhook = webhook.checked;
        db.integrations.webhookUrl = webhookUrlInput.value;
        saveDatabase();
    };

    hubspot.addEventListener("change", saveInt);
    notion.addEventListener("change", saveInt);
    sheets.addEventListener("change", saveInt);
    webhook.addEventListener("change", saveInt);
    webhookUrlInput.addEventListener("change", saveInt);

    // Test webhook ping
    btnTestWebhook.addEventListener("click", () => {
        const url = webhookUrlInput.value.trim();
        if (!url) {
            showToast("Please enter a valid Webhook URL endpoint!", "warning");
            return;
        }

        addLog(`[WEBHOOK] Initiating simulated POST handshake to endpoint: ${url}`, "info");
        showToast("Sending Webhook ping...", "info");

        // Simulated HTTP POST Handshake payload
        setTimeout(() => {
            const pingBody = {
                timestamp: new Date().toISOString(),
                event: "webhook_ping_handshake",
                app: "GrowthCopilot",
                status: "success",
                payload: {
                    lead_db_size: db.prospects.length,
                    client_agent: "GrowthHeadStartup"
                }
            };

            addLog(`[WEBHOOK] Ping success (200 OK). Server response payload: \n` + JSON.stringify(pingBody, null, 2), "success");
            showToast("Webhook ping successful! Status: 200 OK", "success");
        }, 1200);
    });
}

// Simulated active Webhook Dispatch trigger
function triggerWebhookPayload(lead, eventType) {
    const url = db.integrations.webhookUrl || "https://hooks.zapier.com/hooks/catch/12345/abcde/";
    
    // Log dispatch start
    addLog(`[WEBHOOK] Dispatching background event [${eventType}] for ${lead.name} to Zapier relay.`, "system");

    // Simulated background post
    setTimeout(() => {
        const payload = {
            event: eventType,
            timestamp: new Date().toISOString(),
            data: {
                id: lead.id,
                name: lead.name,
                role: lead.role,
                company: lead.company,
                email: lead.email,
                linkedin: lead.linkedin,
                instagram: lead.instagram,
                status: lead.status,
                icp: lead.icp,
                notes: lead.notes
            }
        };
        addLog(`[WEBHOOK] Event [${eventType}] successfully pushed to ${url}. Status: 200 OK`, "success");
    }, 1500);
}

// Display float notification Toast system
function showToast(message, type = "success") {
    const container = document.getElementById("toast-container");
    if (!container) return;

    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    
    let iconClass = "fa-solid fa-circle-check";
    if (type === "info") iconClass = "fa-solid fa-info-circle";
    else if (type === "warning") iconClass = "fa-solid fa-triangle-exclamation";
    else if (type === "danger") iconClass = "fa-solid fa-circle-xmark";

    toast.innerHTML = `
        <span class="toast-icon"><i class="${iconClass}"></i></span>
        <span class="toast-message">${message}</span>
    `;

    container.appendChild(toast);

    // Slide out after 3.5 seconds
    setTimeout(() => {
        toast.style.animation = "fadeIn 0.3s reverse forwards";
        setTimeout(() => {
            container.removeChild(toast);
        }, 300);
    }, 3500);
}
