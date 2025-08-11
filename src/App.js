import React from 'react';
import StudentForm from './components/StudentForm';
import StudentTable from './components/StudentTable';
import SearchBar from './components/SearchBar';

function App() {
  return (
    <div className="container">
      <StudentForm />
      <SearchBar />
      <StudentTable />
    </div>
  );
}

export default App;