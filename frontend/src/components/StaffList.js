import React from 'react';

const StaffList = ({ staffList, onEdit, onDelete }) => {
  return (
    <table className="table table-striped">
      <thead>
        <tr>
          <th>PSN Number</th>
          <th>Name</th>
          <th>Rank</th>
          <th>Designation</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {staffList.length > 0 ? (
          staffList.map((staff) => (
            <tr key={staff.id}>
              <td>{staff.psn_number}</td>
              <td>{staff.name}</td>
              <td>{staff.rank}</td>
              <td>{staff.designation}</td>
              <td>
                <button className="btn btn-sm btn-secondary mr-2" onClick={() => onEdit(staff)}>Edit</button>
                <button className="btn btn-sm btn-danger" onClick={() => onDelete(staff.id)}>Delete</button>
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan="5" className="text-center">No staff registered yet.</td>
          </tr>
        )}
      </tbody>
    </table>
  );
};

export default StaffList;
