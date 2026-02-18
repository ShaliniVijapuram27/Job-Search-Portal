let jobs = [];
const jobList = document.getElementById("jobList");

/* Fetch jobs from API */
async function loadJobs() {
    jobList.innerHTML = "Loading jobs...";

    try {
        const res = await fetch("https://remotive.com/api/remote-jobs");
        const data = await res.json();

        jobs = data.jobs || [];
        displayJobs(jobs);

    } catch (error) {
        jobList.innerHTML = "Failed to load jobs.";
        console.error(error);
    }
}

/* Display jobs */
function displayJobs(filteredJobs) {
    jobList.innerHTML = "";

    if (filteredJobs.length === 0) {
        jobList.innerHTML = "<p>No jobs found.</p>";
        return;
    }

    filteredJobs.slice(0, 20).forEach(job => {
        const card = document.createElement("div");
        card.className = "job-card";

        card.innerHTML = `
            <h3>${job.title}</h3>
            <p><strong>Company:</strong> ${job.company_name}</p>
            <p><strong>Location:</strong> ${job.candidate_required_location}</p>
            <p><strong>Category:</strong> ${job.category}</p>
            <button class="apply-btn" onclick="applyJob('${job.title}')">
                Apply
            </button>
        `;

        jobList.appendChild(card);
    });
}

/* Search and filter */
function searchJobs() {
    const searchValue =
        document.getElementById("searchInput").value.toLowerCase();

    const categoryValue =
        document.getElementById("categoryFilter").value;

    const filtered = jobs.filter(job => {
        const matchesSearch =
            job.title.toLowerCase().includes(searchValue);

        const matchesCategory =
            categoryValue === "all" ||
            job.category.toLowerCase().includes(categoryValue.toLowerCase());

        return matchesSearch && matchesCategory;
    });

    displayJobs(filtered);
}

/* Apply job */
function applyJob(title) {
    alert("Application submitted for " + title + " 🎉");
}

/* Initial load */
loadJobs();
