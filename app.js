const BASE_URL = "https://phi-lab-server.vercel.app/api/v1/lab";
let allIssues = [];

function handleLogin() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;

  if (user === "admin" && pass === "admin123") {
    document.getElementById("loginPage").classList.add("hidden");
    document.getElementById("mainDashboard").classList.remove("hidden");
    loadIssues();
  } else {
    alert("ভুল ইউজারনেম বা পাসওয়ার্ড! দয়া করে admin এবং admin123 ব্যবহার করুন।");
  }
}

function logout() {
  document.getElementById("loginPage").classList.remove("hidden");
  document.getElementById("mainDashboard").classList.add("hidden");
}

async function loadIssues() {
  try {
    const res = await fetch(`${BASE_URL}/issues`);
    const data = await res.json();
    allIssues = data.data || data;
    displayIssues(allIssues);
  } catch (error) {
    console.error("ডেটা লোড করতে সমস্যা হয়েছে:", error);
  }
}

function displayIssues(issues) {
  const container = document.getElementById("issuesContainer");
  container.innerHTML = "";

  issues.forEach(issue => {
    const priorityColor = issue.priority === 'High' ? 'border-t-red-500' : 
                         issue.priority === 'Medium' ? 'border-t-yellow-500' : 'border-t-purple-400';

    const card = `
      <div class="card bg-white border border-gray-200 border-t-4 ${priorityColor} shadow-sm hover:shadow-md transition-all cursor-pointer" onclick="viewIssue(${issue.id})">
        <div class="p-4">
          <div class="flex justify-between items-start mb-3">
            <span class="text-[9px] font-black uppercase py-0.5 px-1.5 bg-gray-100 rounded text-gray-500 border border-gray-200">
              ${issue.priority || 'LOW'}
            </span>
            <div class="w-3 h-3 rounded-full ${issue.status === 'open' ? 'bg-green-500' : 'bg-blue-600'} shadow-inner"></div>
          </div>

          <h2 class="font-bold text-[13px] text-gray-800 mb-1 leading-tight h-9 overflow-hidden">
            ${issue.title}
          </h2>
          <p class="text-[11px] text-gray-500 mb-4 line-clamp-2">
            ${issue.description || "No description provided."}
          </p>
          
          <div class="flex flex-wrap gap-1 mb-4">
            <span class="badge badge-outline border-red-200 text-red-500 text-[9px] h-4 font-bold px-1 italic">● BUG</span>
            <span class="badge badge-outline border-yellow-200 text-yellow-600 text-[9px] h-4 font-bold px-1 uppercase">HELP WANTED</span>
          </div>
          
          <div class="text-[10px] text-gray-400 border-t border-dashed pt-2 mt-auto">
            #${issue.id} by ${issue.assignee || 'john_doe'} <br/>
            ${new Date().toLocaleDateString('en-US')}
          </div>
        </div>
      </div>
    `;
    container.innerHTML += card;
  });
}

async function searchIssues() {
  const q = document.getElementById("searchInput").value;
  if (!q) return loadIssues();

  const res = await fetch(`${BASE_URL}/issues/search?q=${q}`);
  const data = await res.json();
  displayIssues(data.data || data);
}

function filterIssues(status) {
  if (status === 'all') {
    displayIssues(allIssues);
  } else {
    const filtered = allIssues.filter(i => i.status.toLowerCase() === status);
    displayIssues(filtered);
  }
}

async function viewIssue(id) {
  const res = await fetch(`${BASE_URL}/issue/${id}`);
  const data = await res.json();
  const issue = data.data || data;

  document.getElementById("modalTitle").innerText = issue.title;
  document.getElementById("modalBody").innerText = issue.description;
  document.getElementById("modalAssignee").innerText = "Assignee: " + (issue.assignee || "Unassigned");
  document.getElementById("modalPriority").innerText = "Priority: " + (issue.priority || "Low");
  
  document.getElementById("issueModal").showModal();
}