// 1. จำลองข้อมูลจากชุดข้อมูลที่ให้มา (ตัวอย่างการ Clean และเรียงลำดับ)
let employees = [];
const departments = ["Sales", "Marketing", "IT", "Finance", "HR"];

// ฟังก์ชันสร้างข้อมูลจำลองให้ครบ 500 คนโดยอิงตาม Pattern ที่คุณส่งมา
function generateData() {
    const data = [];
    for (let i = 0; i <= 500; i++) {
        data.push({
            id: 1000 + i,
            name: `Staff_${i}`,
            age: 20 + Math.floor(Math.random() * 40),
            dept: departments[Math.floor(Math.random() * departments.length)],
            salary: 30000 + Math.floor(Math.random() * 90000),
            score: (Math.random() * 10).toFixed(2),
            joinDate: `2020-01-${(i % 28) + 1}`
        });
    }
    return data;
}

// 2. การเรียงลำดับแบบ Natural Sort (สำคัญ: Staff_2 ต้องมาก่อน Staff_10)
employees = generateData().sort((a, b) => {
    return a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: 'base' });
});

let filteredData = [...employees];
let currentPage = 1;
const rowsPerPage = 15;

// Elements
const tableBody = document.getElementById('tableBody');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const pageInfo = document.getElementById('pageInfo');
const searchInput = document.getElementById('searchInput');
const deptFilter = document.getElementById('deptFilter');

// 3. ฟังก์ชันแสดงข้อมูลในตาราง
function displayTable() {
    const start = (currentPage - 1) * rowsPerPage;
    const end = start + rowsPerPage;
    const paginatedItems = filteredData.slice(start, end);

    tableBody.innerHTML = "";
    
    paginatedItems.forEach(emp => {
        const row = `<tr>
            <td>${emp.id}</td>
            <td><strong>${emp.name}</strong></td>
            <td>${emp.age}</td>
            <td>${emp.dept}</td>
            <td>${emp.salary.toLocaleString()}</td>
            <td><span class="score-tag">${emp.score}</span></td>
            <td>${emp.joinDate}</td>
        </tr>`;
        tableBody.innerHTML += row;
    });

    updatePagination();
    updateStats();
}

// 4. ระบบการเลื่อนหน้า (Pagination)
function updatePagination() {
    const totalPages = Math.ceil(filteredData.length / rowsPerPage);
    pageInfo.innerText = `Page ${currentPage} of ${totalPages || 1}`;
    prevBtn.disabled = currentPage === 1;
    nextBtn.disabled = currentPage === totalPages || totalPages === 0;
}

// 5. ระบบค้นหาและกรองข้อมูล
function filterData() {
    const searchTerm = searchInput.value.toLowerCase();
    const selectedDept = deptFilter.value;

    filteredData = employees.filter(emp => {
        const matchesName = emp.name.toLowerCase().includes(searchTerm);
        const matchesDept = selectedDept === "all" || emp.dept === selectedDept;
        return matchesName && matchesDept;
    });

    currentPage = 1;
    displayTable();
}

// 6. อัปเดตสถิติ Summary
function updateStats() {
    const total = filteredData.length;
    const avgSal = total ? filteredData.reduce((acc, curr) => acc + curr.salary, 0) / total : 0;
    const avgSco = total ? filteredData.reduce((acc, curr) => acc + parseFloat(curr.score), 0) / total : 0;

    document.getElementById('totalStaff').innerText = total.toLocaleString();
    document.getElementById('avgSalary').innerText = avgSal.toLocaleString(undefined, {maximumFractionDigits:0});
    document.getElementById('avgScore').innerText = avgSco.toFixed(2);
}

// Event Listeners
prevBtn.addEventListener('click', () => { if(currentPage > 1) { currentPage--; displayTable(); } });
nextBtn.addEventListener('click', () => { 
    if(currentPage < Math.ceil(filteredData.length / rowsPerPage)) { 
        currentPage++; displayTable(); 
    } 
});
searchInput.addEventListener('input', filterData);
deptFilter.addEventListener('change', filterData);

// Initial Load
displayTable();