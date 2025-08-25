import React, { useState, useEffect } from 'react';
import axios from 'axios';

const StaffForm = ({ onFormSubmit, selectedStaff }) => {
  const [formData, setFormData] = useState({
    psn_number: '',
    name: '',
    rank: '',
    designation: ''
  });
  const [photo, setPhoto] = useState(null);

  useEffect(() => {
    if (selectedStaff) {
      setFormData({
        psn_number: selectedStaff.psn_number,
        name: selectedStaff.name,
        rank: selectedStaff.rank,
        designation: selectedStaff.designation
      });
    } else {
      setFormData({ psn_number: '', name: '', rank: '', designation: '' });
    }
  }, [selectedStaff]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePhotoChange = (e) => {
    setPhoto(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Note: Photo upload logic is not implemented yet.
    // This will require a backend endpoint that handles multipart/form-data.
    try {
      if (selectedStaff) {
        await axios.put(`/api/staff/${selectedStaff.id}`, formData);
      } else {
        await axios.post('/api/staff', formData);
      }
      onFormSubmit();
    } catch (error) {
      console.error('Error submitting form:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-group">
        <label>PSN Number</label>
        <input type="text" className="form-control" name="psn_number" value={formData.psn_number} onChange={handleChange} required />
      </div>
      <div className="form-group">
        <label>Name</label>
        <input type="text" className="form-control" name="name" value={formData.name} onChange={handleChange} required />
      </div>
      <div className="form-group">
        <label>Rank</label>
        <input type="text" className="form-control" name="rank" value={formData.rank} onChange={handleChange} />
      </div>
      <div className="form-group">
        <label>Designation</label>
        <input type="text" className="form-control" name="designation" value={formData.designation} onChange={handleChange} />
      </div>
      <div className="form-group">
        <label>Photo</label>
        <input type="file" className="form-control-file" name="photo" onChange={handlePhotoChange} />
      </div>
      <button type="submit" className="btn btn-primary">{selectedStaff ? 'Update' : 'Register'}</button>
    </form>
  );
};

export default StaffForm;
