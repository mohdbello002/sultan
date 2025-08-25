import React, { useState, useEffect } from 'react';
import axios from 'axios';
import StaffForm from './StaffForm';
import StaffList from './StaffList';

const App = () => {
  const [staffList, setStaffList] = useState([]);
  const [selectedStaff, setSelectedStaff] = useState(null);

  const fetchStaff = async () => {
    try {
      const response = await axios.get('/api/staff');
      setStaffList(response.data);
    } catch (error) {
      console.error('Error fetching staff:', error);
    }
  };

  useEffect(() => {
    fetchStaff();
  }, []);

  const handleFormSubmit = () => {
    fetchStaff(); // Refetch staff list after a new staff is added or updated
    setSelectedStaff(null); // Reset selected staff
  };

  const handleEdit = (staff) => {
    setSelectedStaff(staff);
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`/api/staff/${id}`);
      fetchStaff(); // Refetch staff list after deleting
    } catch (error) {
      console.error('Error deleting staff:', error);
    }
  };


  return (
    <div className="container mt-4">
      <header className="text-center mb-4">
        <h1>Lafia LGEA - Staff Attendance Management</h1>
      </header>
      <main>
        <div className="row">
          <div className="col-md-4">
            <h2>{selectedStaff ? 'Edit Staff' : 'Register Staff'}</h2>
            <StaffForm
              onFormSubmit={handleFormSubmit}
              selectedStaff={selectedStaff}
            />
          </div>
          <div className="col-md-8">
            <h2>Staff List</h2>
            <StaffList
              staffList={staffList}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
