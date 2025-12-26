/* ===== PROFESSIONAL LOGGING SYSTEM ===== */
class Logger {
    constructor() {
        this.logs = JSON.parse(localStorage.getItem('systemLogs')) || [];
        this.maxLogs = 1000; // Keep last 1000 logs
        this.enableConsole = true;
        this.enableStorage = true;
    }

    _formatLog(level, message, data = {}) {
        return {
            timestamp: new Date().toISOString(),
            level,
            message,
            data,
            userAgent: navigator.userAgent,
            url: window.location.href,
            user: localStorage.getItem('currentUser') || 'Anonymous'
        };
    }

    _persist(logEntry) {
        if (!this.enableStorage) return;
        
        this.logs.push(logEntry);
        
        // Keep only last maxLogs entries
        if (this.logs.length > this.maxLogs) {
            this.logs = this.logs.slice(-this.maxLogs);
        }
        
        try {
            localStorage.setItem('systemLogs', JSON.stringify(this.logs));
        } catch (e) {
            console.error('Failed to persist logs:', e);
        }
    }

    _output(level, logEntry) {
        if (!this.enableConsole) return;
        
        const style = {
            INFO: 'color: #2196F3',
            WARN: 'color: #FF9800',
            ERROR: 'color: #F44336',
            SUCCESS: 'color: #4CAF50',
            DEBUG: 'color: #9E9E9E'
        };

        console.log(
            `%c[${level}] ${logEntry.timestamp} - ${logEntry.message}`,
            style[level],
            logEntry.data
        );
    }

    info(message, data = {}) {
        const log = this._formatLog('INFO', message, data);
        this._output('INFO', log);
        this._persist(log);
    }

    warn(message, data = {}) {
        const log = this._formatLog('WARN', message, data);
        this._output('WARN', log);
        this._persist(log);
    }

    error(message, data = {}) {
        const log = this._formatLog('ERROR', message, data);
        this._output('ERROR', log);
        this._persist(log);
    }

    success(message, data = {}) {
        const log = this._formatLog('SUCCESS', message, data);
        this._output('SUCCESS', log);
        this._persist(log);
    }

    debug(message, data = {}) {
        const log = this._formatLog('DEBUG', message, data);
        this._output('DEBUG', log);
        this._persist(log);
    }

    // Get logs by level
    getLogsByLevel(level) {
        return this.logs.filter(log => log.level === level);
    }

    // Get recent logs
    getRecentLogs(count = 50) {
        return this.logs.slice(-count);
    }

    // Export logs as JSON
    exportLogs() {
        const dataStr = JSON.stringify(this.logs, null, 2);
        const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
        const exportName = `logs_${new Date().toISOString()}.json`;
        
        const linkElement = document.createElement('a');
        linkElement.setAttribute('href', dataUri);
        linkElement.setAttribute('download', exportName);
        linkElement.click();
    }

    // Clear all logs
    clearLogs() {
        this.logs = [];
        localStorage.removeItem('systemLogs');
        this.info('Logs cleared');
    }
}

// Initialize logger
const logger = new Logger();

/* ===== ERROR HANDLING WRAPPER ===== */
function safeExecute(fn, context = 'Unknown') {
    try {
        return fn();
    } catch (error) {
        logger.error(`Error in ${context}`, {
            error: error.message,
            stack: error.stack
        });
        return null;
    }
}

/* ===== GLOBAL ERROR HANDLER ===== */
window.addEventListener('error', (event) => {
    logger.error('Uncaught error', {
        message: event.message,
        filename: event.filename,
        lineno: event.lineno,
        colno: event.colno
    });
});

window.addEventListener('unhandledrejection', (event) => {
    logger.error('Unhandled promise rejection', {
        reason: event.reason
    });
});

/* ===== DOM ELEMENTS ===== */
const jobList = document.getElementById("jobList");
const categoryFilter = document.getElementById("categoryFilter");
const priceSort = document.getElementById("priceSort");
const form = document.getElementById("jobForm");
const brand = document.querySelector(".brand");
const authArea = document.getElementById("authArea");
const loginBtn = document.getElementById("loginBtn");

logger.info('Application initialized', {
    page: 'services',
    elements: {
        jobList: !!jobList,
        categoryFilter: !!categoryFilter,
        priceSort: !!priceSort,
        form: !!form
    }
});

/* ===== BRAND CLICK ===== */
if (brand) {
    brand.onclick = () => {
        logger.info('Navigation: Brand clicked', { destination: 'index.html' });
        window.location.href = "index.html";
    };
}

/* ===== HEADER AUTH ===== */
if (loginBtn && localStorage.getItem("isLoggedIn") === "true") {
    loginBtn.style.display = "none";
    logger.debug('Login button hidden for authenticated user');
}

if (localStorage.getItem("isLoggedIn") === "true") {
    const user = localStorage.getItem("currentUser");
    logger.info('User authenticated', { username: user });

    authArea.innerHTML = `
        <div class="profile" id="profile">
            <div class="avatar">${user.charAt(0).toUpperCase()}</div>
            <span>${user}</span>
        </div>
    `;

    document.getElementById("profile").onclick = () => {
        logger.info('Logout initiated', { username: user });
        if (confirm("Logout from TalentSolutions?")) {
            localStorage.removeItem("isLoggedIn");
            localStorage.removeItem("currentUser");
            logger.success('User logged out', { username: user });
            window.location.href = "index.html";
        } else {
            logger.info('Logout cancelled', { username: user });
        }
    };
}

/* ===== USERS DATA ===== */
const users = JSON.parse(localStorage.getItem("users")) || [];
logger.debug('Users loaded from storage', { userCount: users.length });

function randomUser() {
    if (users.length === 0) {
        logger.warn('No users available, returning guest user');
        return { username: "Guest" };
    }
    const selectedUser = users[Math.floor(Math.random() * users.length)];
    logger.debug('Random user selected', { username: selectedUser.username });
    return selectedUser;
}

function getJobPoster() {
    if (localStorage.getItem("isLoggedIn") === "true") {
        const username = localStorage.getItem("currentUser");
        logger.debug('Job poster retrieved from logged-in user', { username });
        return { username };
    }
    return randomUser();
}

/* ===== DATE ===== */
function randomDate() {
    return new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000);
}

/* ===== JOB DATA ===== */
let jobs = [
    { title: "Corporate Website Development", category: "Development & IT", description: "Build a modern corporate website", price: 3500, user: randomUser(), date: randomDate() },
    { title: "E-commerce Platform Setup", category: "Development & IT", description: "Online store with payment integration", price: 5000, user: randomUser(), date: randomDate() },
    { title: "Mobile App UI Design", category: "Design & Creative", description: "Design UI for mobile application", price: 1800, user: randomUser(), date: randomDate() },
    { title: "Brand Identity Design", category: "Design & Creative", description: "Logo and brand assets", price: 2500, user: randomUser(), date: randomDate() },
    { title: "SEO Marketing Campaign", category: "Sales & Marketing", description: "Improve search engine ranking", price: 2200, user: randomUser(), date: randomDate() },
    { title: "Technical Content Writing", category: "Writing & Translation", description: "Write technical articles", price: 1400, user: randomUser(), date: randomDate() },
    { title: "Virtual Assistant Support", category: "Admin & Support", description: "Administrative support tasks", price: 1000, user: randomUser(), date: randomDate() },
    { title: "Accounting & Bookkeeping", category: "Finance & Accounting", description: "Monthly bookkeeping service", price: 3000, user: randomUser(), date: randomDate() },
    { title: "Landing Page Development", category: "Development & IT", description: "Create a responsive business landing page", price: 2000, user: randomUser(), date: randomDate() },
    { title: "WordPress Website Customization", category: "Development & IT", description: "Customize WordPress theme and plugins", price: 2800, user: randomUser(), date: randomDate() },
    { title: "Mobile App Wireframe Design", category: "Design & Creative", description: "Create wireframes for mobile application", price: 1600, user: randomUser(), date: randomDate() },
    { title: "Social Media Post Design", category: "Design & Creative", description: "Design posts for social media platforms", price: 1200, user: randomUser(), date: randomDate() },
    { title: "Google Ads Campaign Setup", category: "Sales & Marketing", description: "Set up and optimize Google Ads campaign", price: 2600, user: randomUser(), date: randomDate() },
    { title: "Email Marketing Strategy", category: "Sales & Marketing", description: "Plan and execute email marketing campaigns", price: 1900, user: randomUser(), date: randomDate() },
    { title: "Blog Article Writing", category: "Writing & Translation", description: "Write engaging blog articles", price: 1100, user: randomUser(), date: randomDate() },
    { title: "Product Description Copywriting", category: "Writing & Translation", description: "Write product descriptions for e-commerce", price: 1300, user: randomUser(), date: randomDate() },
    { title: "Data Entry Assistance", category: "Admin & Support", description: "Handle data entry and documentation", price: 900, user: randomUser(), date: randomDate() },
    { title: "Customer Support Management", category: "Admin & Support", description: "Manage customer inquiries and support tickets", price: 1500, user: randomUser(), date: randomDate() },
    { title: "Invoice Processing Service", category: "Finance & Accounting", description: "Process and organize invoices", price: 1700, user: randomUser(), date: randomDate() },
    { title: "Payroll Management", category: "Finance & Accounting", description: "Manage payroll and employee payments", price: 3200, user: randomUser(), date: randomDate() },
    { title: "CRM System Setup", category: "Development & IT", description: "Set up CRM system for sales teams", price: 4500, user: randomUser(), date: randomDate() },
    { title: "Website UI Redesign", category: "Design & Creative", description: "Redesign user interface for website", price: 2300, user: randomUser(), date: randomDate() },
    { title: "SEO Content Optimization", category: "Sales & Marketing", description: "Optimize website content for SEO", price: 2100, user: randomUser(), date: randomDate() },
    { title: "Technical Documentation Writing", category: "Writing & Translation", description: "Write technical manuals and guides", price: 1800, user: randomUser(), date: randomDate() },
    { title: "Virtual Office Assistance", category: "Admin & Support", description: "Provide remote office administrative support", price: 1400, user: randomUser(), date: randomDate() },
    { title: "Financial Statement Analysis", category: "Finance & Accounting", description: "Analyze company financial statements", price: 3500, user: randomUser(), date: randomDate() }
];

logger.info('Jobs data initialized', { jobCount: jobs.length });

/* ===== RENDER JOBS ===== */
function renderJobs(data) {
    return safeExecute(() => {
        const startTime = performance.now();
        jobList.innerHTML = "";

        logger.info('Rendering jobs', { count: data.length });

        data.forEach((job, index) => {
            const card = document.createElement("div");
            card.className = "job-card";

            card.innerHTML = `
                <div class="poster-info">
                    <div class="avatar">${job.user.username.charAt(0).toUpperCase()}</div>
                    <div>
                        <strong>${job.user.username}</strong><br>
                        <small>${job.date.toLocaleDateString()} ${job.date.toLocaleTimeString()}</small>
                    </div>
                </div>
                <h3>${job.title}</h3>
                <small>${job.category}</small>
                <p>${job.description}</p>
                <div class="job-footer">
                    <span>RM ${job.price}</span>
                    <button onclick="applyJob(${index})">Apply Job</button>
                </div>
            `;

            jobList.appendChild(card);
        });

        const endTime = performance.now();
        logger.success('Jobs rendered successfully', {
            count: data.length,
            renderTime: `${(endTime - startTime).toFixed(2)}ms`
        });
    }, 'renderJobs');
}

/* ===== FILTERS ===== */
function applyFilters() {
    return safeExecute(() => {
        let filtered = [...jobs];
        const filters = {
            category: categoryFilter.value,
            priceSort: priceSort.value
        };

        logger.info('Applying filters', filters);

        if (categoryFilter.value !== "All") {
            filtered = filtered.filter(job => job.category === categoryFilter.value);
            logger.debug('Category filter applied', {
                category: categoryFilter.value,
                resultCount: filtered.length
            });
        }

        if (priceSort.value === "low") {
            filtered.sort((a, b) => a.price - b.price);
            logger.debug('Price sort applied: low to high');
        }

        if (priceSort.value === "high") {
            filtered.sort((a, b) => b.price - a.price);
            logger.debug('Price sort applied: high to low');
        }

        renderJobs(filtered);
    }, 'applyFilters');
}

if (categoryFilter) {
    categoryFilter.onchange = () => {
        logger.info('Category filter changed', { value: categoryFilter.value });
        applyFilters();
    };
}

if (priceSort) {
    priceSort.onchange = () => {
        logger.info('Price sort changed', { value: priceSort.value });
        applyFilters();
    };
}

/* ===== POST JOB ===== */
if (form) {
    form.onsubmit = e => {
        e.preventDefault();
        
        return safeExecute(() => {
            const title = document.getElementById("title").value;
            const category = document.getElementById("category").value;
            const description = document.getElementById("description").value;
            const price = document.getElementById("price").value;

            logger.info('Job submission attempt', {
                title,
                category,
                hasDescription: !!description,
                price
            });

            if (!title || !category || !description || !price) {
                logger.warn('Job submission failed: Missing fields', {
                    title: !!title,
                    category: !!category,
                    description: !!description,
                    price: !!price
                });
                alert("Please fill in all fields");
                return;
            }

            const newJob = {
                title,
                category,
                description,
                price: Number(price),
                user: getJobPoster(),
                date: new Date()
            };

            jobs.unshift(newJob);

            logger.success('Job posted successfully', {
                title,
                category,
                price,
                poster: newJob.user.username,
                totalJobs: jobs.length
            });

            form.reset();
            applyFilters();
            alert("Job posted successfully");
        }, 'postJob');
    };
}

/* ===== APPLY JOB (CONNECTED) ===== */
function applyJob(index) {
    return safeExecute(() => {
        const job = jobs[index];
        
        logger.info('Job application initiated', {
            jobTitle: job.title,
            jobCategory: job.category,
            jobPrice: job.price,
            jobIndex: index
        });

        localStorage.setItem("selectedJob", JSON.stringify(job));
        window.location.href = "applications.html";
    }, 'applyJob');
}

/* ===== PERFORMANCE MONITORING ===== */
window.addEventListener('load', () => {
    if (performance.timing) {
        const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
        logger.info('Page loaded', {
            loadTime: `${loadTime}ms`,
            domContentLoadedTime: `${performance.timing.domContentLoadedEventEnd - performance.timing.navigationStart}ms`
        });
    }
});

/* ===== INIT ===== */
logger.info('Initializing application');
applyFilters();

/* ===== EXPOSE LOGGER FOR CONSOLE ACCESS ===== */
window.logger = logger;
logger.info('Logger exposed globally. Use logger.exportLogs() to download logs or logger.clearLogs() to clear them.');