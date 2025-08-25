const axios = require('axios');

// Configure axios to point to the local backend
axios.defaults.baseURL = 'http://localhost:3000';

const scanButton = document.getElementById('scan-btn');
const registerButton = document.getElementById('register-btn'); // New button
const staffPhoto = document.getElementById('staff-photo');
const staffName = document.getElementById('staff-name');
const staffDetails = document.getElementById('staff-details');
const messageDiv = document.getElementById('message');


// In a real scenario, the fingerprint scanner would provide a template.
// For simulation, we'll use a known PSN number of a registered staff.
const TEST_PSN_NUMBER = 'PSN_TEST_001';

async function simulateScan() {
    console.log(`Simulating scan for PSN: ${TEST_PSN_NUMBER}`);
    messageDiv.textContent = 'Scanning...';
    try {
        const response = await axios.post('/api/attendance', {
            staff_psn_number: TEST_PSN_NUMBER
        });
        const staff = response.data;
        updateStaffInfo(staff, 'Attendance Recorded!');
    } catch (error) {
        console.error('Error recording attendance:', error.response ? error.response.data : error.message);
        const errorMessage = error.response ? error.response.data.message : 'Error. Is the backend running?';
        updateStaffInfo(null, errorMessage);
    }
}

async function registerTestStaff() {
    messageDiv.textContent = 'Registering test staff...';
    try {
        // First, delete if exists to ensure a clean state
        try {
            const staffList = await axios.get('/api/staff');
            const existing = staffList.data.find(s => s.psn_number === TEST_PSN_NUMBER);
            if (existing) {
                await axios.delete(`/api/staff/${existing.id}`);
                console.log('Deleted existing test staff.');
            }
        } catch (e) {
            // Ignore errors here, as the user might not exist
        }

        // Now, register the new test staff
        const testStaff = {
            psn_number: TEST_PSN_NUMBER,
            name: 'Test User',
            rank: 'Tester',
            designation: 'System Tester',
            photo_path: 'https://i.pravatar.cc/200'
        };
        await axios.post('/api/staff', testStaff);
        messageDiv.textContent = `Staff ${testStaff.name} registered. Ready to simulate scan.`;
    } catch (error) {
        console.error('Error registering test staff:', error.response ? error.response.data : error.message);
        messageDiv.textContent = 'Failed to register test staff. Is the backend running?';
    }
}


function updateStaffInfo(staff, message = '') {
    messageDiv.textContent = message;
    if (staff) {
        staffPhoto.src = staff.photo_path || 'placeholder.png';
        staffName.textContent = staff.name;
        staffDetails.innerHTML = `
            <strong>PSN:</strong> ${staff.psn_number}<br>
            <strong>Rank:</strong> ${staff.rank}<br>
            <strong>Designation:</strong> ${staff.designation}
        `;
    } else {
        staffPhoto.src = 'placeholder.png';
        staffName.textContent = 'Unknown Staff';
        staffDetails.innerHTML = '';
    }
}

scanButton.addEventListener('click', simulateScan);
registerButton.addEventListener('click', registerTestStaff);

console.log('Renderer process loaded.');
