const employees = [
  {
    id: 101,
    name: "Sarah Johnson",
    department: "Engineering",
    position: "Senior Developer",
    primarySkill: "JavaScript",
    salary: 95000,
    yearsOfExperience: 6,
    isRemote: true,
    email: "sarah.johnson@company.com",
  },

  {
    id: 102,
    name: "Michael Chen",
    department: "Engineering",
    position: "Junior Developer",
    primarySkill: "Python",
    salary: 65000,
    yearsOfExperience: 2,
    isRemote: false,
    email: "michael.chen@company.com",
  },

  {
    id: 103,
    name: "Emily Rodriguez",
    department: "Marketing",
    position: "Marketing Manager",
    primarySkill: "SEO",
    salary: 78000,
    yearsOfExperience: 5,
    isRemote: true,
    email: "emily.rodriguez@company.com",
  },

  {
    id: 104,
    name: "David Kim",
    department: "Engineering",
    position: "DevOps Engineer",
    primarySkill: "Docker",
    salary: 92000,
    yearsOfExperience: 7,
    isRemote: true,
    email: "david.kim@company.com",
  },

  {
    id: 105,
    name: "Lisa Anderson",
    department: "Sales",
    position: "Sales Representative",
    primarySkill: "Negotiation",
    salary: 72000,
    yearsOfExperience: 4,
    isRemote: false,
    email: "lisa.anderson@company.com",
  },

  {
    id: 106,
    name: "James Wilson",
    department: "Engineering",
    position: "Senior Developer",
    primarySkill: "Java",
    salary: 98000,
    yearsOfExperience: 8,
    isRemote: true,
    email: "james.wilson@company.com",
  },

  {
    id: 107,
    name: "Rachel Green",
    department: "Engineering",
    position: "Frontend Developer",
    primarySkill: "JavaScript",
    salary: 88000,
    yearsOfExperience: 5,
    isRemote: true,
    email: "rachel.green@company.com",
  },
];

// Grabs the grid once
let content = document.getElementById("employeesGrid");

//small helper functions

// Clears the grid area
function clearGrid() {
  content.innerHTML = "";
}

// Updates the "Showing:" text
function updateFilterInfo(text) {
  document.getElementById("filterInfo").innerHTML =
    `<strong>Showing:</strong> ${text}`;
}

// Builds ONE employee card (reused)
function buildEmployeeCard(em) {
  return `
    <div class="employee-card">
      <h3>${em.name}</h3>
      <p>📧 ${em.email}</p>
      <p>🏢 ${em.department}</p>
      <p>💼 ${em.position}</p>
      <p>🛠️ ${em.primarySkill}</p>
      <p>💰 $${em.salary.toLocaleString()}</p>
      <p>📅 ${em.yearsOfExperience} years experience</p>

    <div class="badge">
        ${em.isRemote ? "🏠 Remote" : "🏢 Office"}
    </div>

    </div>

  `;

}

// Q1: includes()
function question1() {
  clearGrid();
  // Makes a list of departments
  const departments = employees.map((emp) => emp.department);

  // Checks if Marketing is inside the list
  const hasMarketing = departments.includes("Marketing");

  // Updates header text
  updateFilterInfo(`Q1: includes() - Marketing exists: ${hasMarketing}`);

  // Shows results
  content.innerHTML = `
    <div class="result-box">
      <h2>Q1: includes()</h2>
      <p>Does "Marketing" department exist? <strong>${hasMarketing}</strong></p>
      <p style="color:#ddd; margin-top:10px;">Department list: ${departments.join(", ")}</p>
    </div>

  `;
}

// Q2: indexOf()
function question2() {
  clearGrid();

  // Makes a list of names
  const employeeNames = employees.map((emp) => emp.name);

  // Finds the index of David
  const davidIndex = employeeNames.indexOf("David Kim");

  // Updates header text
  updateFilterInfo(`Q2: indexOf() - David Kim index: ${davidIndex}`);

  // Builds output
  let html = `
    <div class="result-box">
      <h2>Q2: indexOf()</h2>
      <p>David Kim found at index: <strong>${davidIndex}</strong></p>
    </div>

  `;

  // Adds David card
  html += buildEmployeeCard(employees[davidIndex]);

  // Renders to page
  content.innerHTML = html;
}

// Q3: find()
function question3() {
  clearGrid();

  // Finds the first marketing employee
  const firstMarketingEmployee = employees.find(
    (emp) => emp.department === "Marketing",
  );

  // Updates header text
  updateFilterInfo(
    `Q3: find() - First Marketing employee: ${firstMarketingEmployee.name}`,
  );

  // Builds output
  let html = `
    <div class="result-box">
      <h2>Q3: find()</h2>
      <p>First Marketing employee found: <strong>${firstMarketingEmployee.name}</strong></p>
    </div>

  `;

  // Adds employee card
  html += buildEmployeeCard(firstMarketingEmployee);

  // Renders to page
  content.innerHTML = html;
}

// Q4: findIndex()
function question4() {
  clearGrid();

  // Finds the index of employee with id 104
  const indexOf104 = employees.findIndex((emp) => emp.id === 104);

  // Grabs employee using that index
  const em = employees[indexOf104];

  // Updates header text
  updateFilterInfo(`Q4: findIndex() - Employee ID 104 index: ${indexOf104}`);

  // Builds output
  let html = `

    <div class="result-box">
      <h2>Q4: findIndex()</h2>
      <p>Employee ID 104 index: <strong>${indexOf104}</strong></p>
    </div>

  `;
  // Adds employee card
  html += buildEmployeeCard(em);

  // Renders to page
  content.innerHTML = html;
}

// Q5: some()

function question5() {
  clearGrid();

  // Checks if ANY employee has > 7 years experience
  const answer = employees.some((emp) => emp.yearsOfExperience > 7);

  // Gets employees that match the condition
  const matches = employees.filter((emp) => emp.yearsOfExperience > 7);

  // Updates header text
  updateFilterInfo(`Q5: some() - Any > 7 years experience: ${answer}`);

  // Builds output
  let html = `

    <div class="result-box">
      <h2>Q5: some()</h2>
      <p>Any employees with > 7 years experience? <strong>${answer}</strong></p>
      <p>Found <strong>${matches.length}</strong> employee(s)</p>
    </div>
  `;

  // Adds cards for matches
  matches.forEach((em) => {
    html += buildEmployeeCard(em);
  });

  // Renders to page
  content.innerHTML = html;
}

// Q6: every()
function question6() {
  clearGrid();

  // Filters only engineering employees
  const engineering = employees.filter(
    (emp) => emp.department === "Engineering",
  );

  // Checks if ALL engineering employees are remote
  const result = engineering.every((emp) => emp.isRemote === true);

  // Updates header text
  updateFilterInfo(`Q6: every() - All Engineering remote: ${result}`);

  // Shows result box
  content.innerHTML = `

    <div class="result-box">
      <h2>Q6: every()</h2>
      <p>Are all Engineering employees remote? <strong>${result}</strong></p>
    </div>

  `;
}

// Q7: filter()

function question7() {
  clearGrid();

  // Filters remote employees with salary > 80000
  const result = employees.filter(
    (emp) => emp.isRemote === true && emp.salary > 80000,
  );

  // Updates header text
  updateFilterInfo(`Q7: filter() - Remote & >80k: ${result.length} found`);

  // Builds output
  let html = `

    <div class="result-box">
      <h2>Q7: filter()</h2>
      <p>Remote employees earning > $80,000: <strong>${result.length}</strong></p>
    </div>

  `;

  // Adds result cards
  result.forEach((em) => {
    html += buildEmployeeCard(em);
  });

  // Renders to page
  content.innerHTML = html;
}

// Q8: map()

function question8() {
  clearGrid();

  // Maps to only name + email

  const result = employees.map((emp) => ({ name: emp.name, email: emp.email }));

  // Updates header text

  updateFilterInfo(`Q8: map() - Name & Email list`);

  // Builds output

  let html = `

    <div class="result-box">

      <h2>Q8: map()</h2>

      <p>Mapped to Name & Email only: <strong>${result.length}</strong> employees</p>

    </div>

  `;

  // Adds simple cards

  result.forEach((em) => {
    html += `

      <div class="employee-card minimal">

        <h3>${em.name}</h3>

        <p>📧 ${em.email}</p>

      </div>

    `;
  });

  // Renders to page

  content.innerHTML = html;
}

// Q9: join()

function question9() {
  clearGrid();

  // Makes a list of departments

  const departments = employees.map((emp) => emp.department);

  // Removes duplicates

  const uniqueDepartments = departments.filter(
    (dep, index) => departments.indexOf(dep) === index,
  );

  // Joins into a string

  const result = uniqueDepartments.join(", ");

  // Updates header text

  updateFilterInfo(`Q9: join() - Unique departments`);

  // Shows result box

  content.innerHTML = `

    <div class="result-box">

      <h2>Q9: join()</h2>

      <p>Unique departments joined: <strong>${result}</strong></p>

    </div>

  `;
}

// Q10: concat()

function question10() {
  clearGrid();

  // New hires array

  const newHires = [
    {
      id: 108,

      name: "Anna Taylor",

      department: "HR",

      position: "HR Specialist",

      primarySkill: "Recruitment",

      salary: 68000,

      yearsOfExperience: 3,

      isRemote: false,

      email: "anna.taylor@company.com",
    },

    {
      id: 109,

      name: "Tom Brooks",

      department: "Engineering",

      position: "Backend Developer",

      primarySkill: "Node.js",

      salary: 85000,

      yearsOfExperience: 4,

      isRemote: true,

      email: "tom.brooks@company.com",
    },
  ];

  // Combines old + new arrays

  const combined = employees.concat(newHires);

  // Updates header text

  updateFilterInfo(`Q10: concat() - Total employees: ${combined.length}`);

  // Builds output

  let html = `

    <div class="result-box">

      <h2>Q10: concat()</h2>

      <p>Total employees after adding new hires: <strong>${combined.length}</strong></p>

      <p>Original: ${employees.length} + New hires: ${newHires.length}</p>

    </div>

  `;

  // Adds all combined cards

  combined.forEach((em) => {
    html += buildEmployeeCard(em);
  });

  // Renders to page

  content.innerHTML = html;
}

//bonus questions

//bonus1

function bonus1() {
  clearGrid();

  // Filters only JavaScript skill employees

  const filtered = employees.filter((emp) => emp.primarySkill === "JavaScript");

  // Turns names into one string

  const result = filtered.map((emp) => emp.name).join(", ");

  // Updates header text

  updateFilterInfo(`Bonus 1 - JavaScript developers (${filtered.length})`);

  // Result box

  let html = `

    <div class="result-box">

      <h2>Bonus 1</h2>

      <p>JavaScript developers: <strong>${result}</strong></p>

    </div>

  `;

  // Employee cards

  filtered.forEach((em) => {
    html += buildEmployeeCard(em);
  });

  // Renders to page

  content.innerHTML = html;
}

//bonus2

function bonus2() {
  clearGrid();

  // Gets only remote employees

  const remoteEmployees = employees.filter((emp) => emp.isRemote === true);

  // Checks if all remote employees have 4+ years experience

  const result = remoteEmployees.every((emp) => emp.yearsOfExperience >= 4);

  // Updates header text

  updateFilterInfo(`Bonus 2 - All remote have 4+ years: ${result}`);

  // Result box

  let html = `

    <div class="result-box">

      <h2>Bonus 2</h2>

      <p>Do all remote employees have 4+ years experience? <strong>${result}</strong></p>

    </div>

  `;

  // Employee cards

  remoteEmployees.forEach((em) => {
    html += buildEmployeeCard(em);
  });

  // Renders to page

  content.innerHTML = html;
}

//bonus3

function bonus3() {
  clearGrid();

  // Gets all skills

  const allSkills = employees.map((emp) => emp.primarySkill);

  // Removes duplicates

  const uniqueSkills = allSkills.filter(
    (skill, index) => allSkills.indexOf(skill) === index,
  );

  // Updates header text

  updateFilterInfo(`Bonus 3 - Unique skills (${uniqueSkills.length})`);

  // Result box

  content.innerHTML = `

    <div class="result-box">

      <h2>Bonus 3</h2>

      <p>Unique skills: <strong>${uniqueSkills.join(", ")}</strong></p>

    </div>

  `;
}

//bonus4

function bonus4() {
  clearGrid();

  // Filters only engineering employees

  const engineeringEmps = employees.filter(
    (emp) => emp.department === "Engineering",
  );

  // Adds up salaries

  let totalSalary = 0;

  for (let i = 0; i < engineeringEmps.length; i++) {
    totalSalary += engineeringEmps[i].salary;
  }

  // Calculates average salary

  const avgSalary = Math.round(totalSalary / engineeringEmps.length);

  // Updates header text

  updateFilterInfo(`Bonus 4 - Engineering salary total`);

  // Result box

  let html = `

    <div class="result-box">

      <h2>Bonus 4</h2>

      <h3>$${totalSalary.toLocaleString()}</h3>

      <p>Engineering Department Total Salary</p>

      <p>${engineeringEmps.length} employees | Average: $${avgSalary.toLocaleString()}</p>

    </div>

  `;

  // Employee cards

  engineeringEmps.forEach((em) => {
    html += buildEmployeeCard(em);
  });

  // Renders to page

  content.innerHTML = html;
}

// SHOW ALL EMPLOYEES

function showAllEmployees() {
  clearGrid();

  // Updates header text

  updateFilterInfo(`All Employees (${employees.length})`);

  // Builds all cards

  let html = "";

  for (let i = 0; i < employees.length; i++) {
    html += buildEmployeeCard(employees[i]);
  }

  // Renders to page

  content.innerHTML = html;
}

// .toLocaleString()
// Converts a number into a formatted string using commas.
// Example: 100000 -> "100,000"
// Math.round()
// Rounds a decimal number to the nearest whole number.
// Example: Math.round(4.6) -> 5
// Example: Math.round(4.2) -> 4