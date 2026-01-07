/* script.js - Complete Logic */

// --- 1. REGISTRATION ---
function registerUser() {
    const nameInput = document.getElementById("username");
    if (!nameInput) return;
    const name = nameInput.value;
    if (name.trim() === "") {
        alert("Please enter your name.");
        return;
    }
    localStorage.setItem("userName", name);
    window.location.href = "quiz.html";
}

// --- 2. TOGGLE UI ---
function toggleQuestions() {
    const level = document.getElementById("knowledgeLevel").value;
    const beg = document.getElementById("beginner-section");
    const adv = document.getElementById("advanced-section");

    if (!beg || !adv) return;

    beg.classList.add("hidden");
    adv.classList.add("hidden");
    beg.classList.remove("fade-in");
    adv.classList.remove("fade-in");

    if (level === "beginner") {
        beg.classList.remove("hidden");
        beg.classList.add("fade-in");
    } else if (level === "advanced") {
        adv.classList.remove("hidden");
        adv.classList.add("fade-in");
    }
}

// --- 3. ANALYSIS ENGINE (Fix for Button) ---
function runAnalysis() {
    // 1. Check if Knowledge Level is selected
    const levelEl = document.getElementById("knowledgeLevel");
    const vibeEl = document.getElementById("vibe");

    if (!levelEl || levelEl.value === "") {
        alert("Please select your Tech Knowledge Level (Step 2) to continue.");
        return;
    }

    // 2. Prepare Tags & Weights
    const level = levelEl.value;
    const vibe = vibeEl.value;
    let userTags = [{ tag: vibe, weight: 5 }]; // Vibe has low weight

    // 3. Get values based on path (Beginner vs Advanced)
    if (level === "beginner") {
        const solve = document.getElementById("solveStyle").value;
        const project = document.getElementById("projectInterest").value;
        userTags.push({ tag: solve, weight: 15 });
        userTags.push({ tag: project, weight: 15 });
    } else {
        const domain = document.getElementById("domain").value;
        const skill = document.getElementById("coreSkill").value;
        userTags.push({ tag: domain, weight: 15 });
        userTags.push({ tag: skill, weight: 25 }); // Skill has high weight
    }

    // 4. Calculate Scores
    // (Check if database is loaded)
    if (typeof careerDatabase === 'undefined') {
        alert("Error: Database not loaded. Ensure data.js is linked in quiz.html");
        return;
    }

    let results = careerDatabase.map(career => {
        let score = 0;
        userTags.forEach(item => {
            if (career.tags.includes(item.tag)) {
                score += item.weight;
            }
        });
        return { ...career, score: score };
    });

    // 5. Sort & Save
    results.sort((a, b) => b.score - a.score);
    localStorage.setItem("analysisResults", JSON.stringify(results));
    
    // 6. Go to Results
    window.location.href = "results.html";
}

/* script.js - Updated loadResults function */

// ... (Keep registerUser, toggleQuestions, and runAnalysis exactly as they are) ...

/* script.js - Restored Roadmap + Added Courses */

// ... (Keep registerUser, toggleQuestions, and runAnalysis exactly the same) ...
// ... Only replacing loadResults below ...

function loadResults() {
    const data = JSON.parse(localStorage.getItem("analysisResults"));
    const container = document.getElementById("results-list");
    const name = localStorage.getItem("userName") || "Friend";

    if (!container) return; 
    container.innerHTML = ""; 

    if (!data || data.length === 0) {
        container.innerHTML = "<p>No results found.</p>";
        return;
    }

    container.innerHTML = `<h3 style="color:#666;">Analysis for ${name}</h3><br>`;

    // --- WINNER CARD ---
    const winner = data[0];
    const linkedInUrl = `https://www.linkedin.com/jobs/search?keywords=${encodeURIComponent(winner.searchQuery)}`;

    // Generate Courses List
    const coursesHtml = winner.courses.map(c => 
        `<li><a href="${c.link}" target="_blank" style="color:#007bff;">${c.name}</a></li>`
    ).join("");

    const certsHtml = winner.certs.join(" • ");

    const winnerDiv = document.createElement("div");
    winnerDiv.className = "career-card winner-card"; 
    winnerDiv.innerHTML = `
        <div class="badge">🏆 Top Match (${winner.score} pts)</div>
        <h2 style="font-size: 2rem; margin: 10px 0; color: #333;">${winner.title}</h2>
        <p style="font-size: 1.1rem; color: #555;">${winner.desc}</p>
        
        <div class="stats-grid">
            <div><strong>💰 Salary</strong><br><span style="color: green;">${winner.salary}</span></div>
            <div><strong>🔥 Difficulty</strong><br><span>${winner.difficulty}</span></div>
            <div style="grid-column: span 2; padding-top:10px;">
                <strong>🛠️ Core Skills</strong><br><span>${winner.skills.join(" • ")}</span>
            </div>
        </div>

        <div style="background:#fff3cd; padding:15px; border-radius:8px; margin-top:15px; border:1px solid #ffeeba;">
            <h4 style="margin-top:0; color:#856404;">🎓 Recommended Learning</h4>
            <ul style="margin:5px 0 10px 20px;">${coursesHtml}</ul>
            <p style="font-size:0.9em; margin-bottom:0;"><strong>🏅 Key Certifications:</strong> ${certsHtml}</p>
        </div>

        <p style="margin-top:15px;"><strong>💡 Why:</strong> ${winner.matchReason}</p>

        <div class="action-buttons">
            <a href="${winner.roadmap}" target="_blank" class="btn-roadmap">🗺️ View Roadmap</a>
            <a href="${linkedInUrl}" target="_blank" class="btn-job">💼 Find Jobs</a>
        </div>
    `;
    container.appendChild(winnerDiv);

    // --- OTHER OPTIONS ---
    const subHeader = document.createElement("h3");
    subHeader.style.marginTop = "40px";
    subHeader.innerText = "Other Strong Contenders";
    container.appendChild(subHeader);

    data.slice(1).forEach((career, index) => {
        const div = document.createElement("div");
        div.className = "career-card";
        const matchPercent = Math.min(100, (career.score / 45) * 100); 

        div.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center;">
                <h3>${index + 2}. ${career.title}</h3>
                <small style="color:green;">${career.salary}</small>
            </div>
            <div style="background:#eee; height:8px; border-radius:4px; margin: 10px 0; width: 100%;">
                <div style="background:#4caf50; height:8px; border-radius:4px; width: ${matchPercent}%;"></div>
            </div>
            <p>${career.desc}</p>
            <div style="margin-top:10px;">
                 <a href="${career.roadmap}" target="_blank" style="color: #333; font-weight:bold; margin-right:15px; text-decoration:none;">🗺️ Roadmap</a>
                 <a href="${career.courses[0].link}" target="_blank" style="color: #007bff; text-decoration:none;">🎓 Top Course ↗</a>
            </div>
        `;
        container.appendChild(div);
    });
}

// Auto-run if on results page
if (document.getElementById("results-list")) {
    loadResults();
}

if (document.getElementById("results-list")) loadResults();