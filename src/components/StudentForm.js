import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addStudent } from '../store/studentSlice';

const StudentForm = () => {
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({
    maSV: '',
    hoTen: '',
    soDienThoai: '',
    email: ''
  });
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};

    if (!formData.maSV.trim()) {
      newErrors.maSV = 'Mã SV không được để trống';
    }

    if (!formData.hoTen.trim()) {
      newErrors.hoTen = 'Họ tên không được để trống';
    }

    if (!formData.soDienThoai.trim()) {
      newErrors.soDienThoai = 'Số điện thoại không được để trống';
    } else if (!/^[0-9]{10,11}$/.test(formData.soDienThoai)) {
      newErrors.soDienThoai = 'Số điện thoại phải có 10-11 chữ số';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email không được để trống';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Email không đúng định dạng';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      dispatch(addStudent(formData));
      setFormData({
        maSV: '',
        hoTen: '',
        soDienThoai: '',
        email: ''
      });
      setErrors({});
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  return (
    <div className="form-container">
      <div className="form-title">Thông tin sinh viên</div>
      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label>Mã SV</label>
            <input
              type="text"
              name="maSV"
              value={formData.maSV}
              onChange={handleChange}
              className={errors.maSV ? 'input-error' : ''}
            />
            {errors.maSV && <div className="error">{errors.maSV}</div>}
          </div>
          <div className="form-group">
            <label>Họ tên</label>
            <input
              type="text"
              name="hoTen"
              value={formData.hoTen}
              onChange={handleChange}
              className={errors.hoTen ? 'input-error' : ''}
            />
            {errors.hoTen && <div className="error">{errors.hoTen}</div>}
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>Số điện thoại</label>
            <input
              type="text"
              name="soDienThoai"
              value={formData.soDienThoai}
              onChange={handleChange}
              className={errors.soDienThoai ? 'input-error' : ''}
            />
            {errors.soDienThoai && <div className="error">{errors.soDienThoai}</div>}
          </div>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={errors.email ? 'input-error' : ''}
            />
            {errors.email && <div className="error">{errors.email}</div>}
          </div>
        </div>
        <button type="submit" className="btn btn-primary">
          Thêm sinh viên
        </button>
      </form>
    </div>
  );
};

export default StudentForm;