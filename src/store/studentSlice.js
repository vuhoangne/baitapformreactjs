import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  students: [
    {
      id: 1,
      maSV: '1',
      hoTen: 'Nguyễn Văn A',
      soDienThoai: '0981111111',
      email: 'nguyenvana@gmail.com'
    },
    {
      id: 2,
      maSV: '2', 
      hoTen: 'Nguyễn Văn B',
      soDienThoai: '0982222222',
      email: 'nguyenvanb@gmail.com'
    }
  ],
  searchTerm: '',
  filteredStudents: []
};

const studentSlice = createSlice({
  name: 'students',
  initialState,
  reducers: {
    addStudent: (state, action) => {
      const newStudent = {
        id: Date.now(),
        ...action.payload
      };
      state.students.push(newStudent);
      studentSlice.caseReducers.filterStudents(state);
    },
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
      studentSlice.caseReducers.filterStudents(state);
    },
    filterStudents: (state) => {
      if (!state.searchTerm) {
        state.filteredStudents = state.students;
      } else {
        state.filteredStudents = state.students.filter(student =>
          student.hoTen.toLowerCase().includes(state.searchTerm.toLowerCase()) ||
          student.maSV.includes(state.searchTerm) ||
          student.soDienThoai.includes(state.searchTerm) ||
          student.email.toLowerCase().includes(state.searchTerm.toLowerCase())
        );
      }
    }
  }
});

export const { addStudent, setSearchTerm } = studentSlice.actions;
export default studentSlice.reducer;