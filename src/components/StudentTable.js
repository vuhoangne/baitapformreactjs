import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setSearchTerm } from '../store/studentSlice';

const StudentTable = () => {
  const dispatch = useDispatch();
  const { students, searchTerm, filteredStudents } = useSelector(state => state.students);

  useEffect(() => {
    // Initialize filtered students on component mount
    dispatch(setSearchTerm(searchTerm));
  }, [dispatch, searchTerm]);

  const displayStudents = searchTerm ? filteredStudents : students;

  return (
    <div className="table-container">
      <div className="table-header">Danh sách sinh viên</div>
      {displayStudents.length > 0 ? (
        <table>
          <thead>
            <tr>
              <th>Mã SV</th>
              <th>Họ tên</th>
              <th>Số điện thoại</th>
              <th>Email</th>
            </tr>
          </thead>
          <tbody>
            {displayStudents.map((student) => (
              <tr key={student.id}>
                <td>{student.maSV}</td>
                <td>{student.hoTen}</td>
                <td>{student.soDienThoai}</td>
                <td>{student.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div className="no-data">
          {searchTerm ? 'Không tìm thấy sinh viên nào' : 'Chưa có sinh viên nào'}
        </div>
      )}
    </div>
  );
};

export default StudentTable;