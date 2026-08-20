let jobs = [];

function addJob() {
    const company = document.getElementById("company").value;
    const role = document.getElementById("role").value;
    const status = document.getElementById("status").value;

    if (company === "" || role === "") {
        alert("Please enter company name and job role.");
        return;
    }

    jobs.push({
        company: company,
        role: role,
        status: status
    });

    document.getElementById("company").value = "";
    document.getElementById("role").value = "";

    displayJobs();
}

function displayJobs() {
    const jobList = document.getElementById("jobList");

    jobList.innerHTML = "";

    jobs.forEach((job, index) => {
        jobList.innerHTML += `
            <div class="job-card">
                <h3>${job.company}</h3>
                <p><strong>Role:</strong> ${job.role}</p>
                <p><strong>Status:</strong> ${job.status}</p>

                <button class="delete-btn"
                    onclick="deleteJob(${index})">
                    Delete
                </button>
            </div>
        `;
    });
}

function deleteJob(index) {
    jobs.splice(index, 1);
    displayJobs();
}