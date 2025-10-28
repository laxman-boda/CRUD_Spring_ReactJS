import { useEffect, useState } from 'react';
import EmployeeForm from './Components/EmployeeForm';
import EmployeeTable from './Components/EmployeeTable';
import API from './api';
function App() {
  const [employees, SetEmployees] = useState([]);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const fetchEmployees = async () => {
    try{
      const res = await API.get();
      console.log("======res=====",res.data)
      SetEmployees(res.data);
    }catch(err){
      console.log("Error Fetching Employees", err);
    }
  }
  useEffect(() => {
    fetchEmployees();
  },[])
  
  const handleSave = async (employee) => {
    try {
      if (editingEmployee) {
        // Update existing employee
        await API.put(`/${editingEmployee.id}`, employee);
      } else {
        // Create new employee ✅ add '/' as first param
        await API.post("/", employee);
      }
      setEditingEmployee(null);
      fetchEmployees();
    } catch (err) {
      console.error("Error saving employee", err);
    }
  };
  const handleEdit = (emp) => {
    setEditingEmployee(emp);
  }
  const handleDelete = async(id) => {
    if(window.confirm("Are you sure you want to delete this employee?")){
      try{
        await API.delete(`/${id}`);
        fetchEmployees()
      }catch(err){
        console.log("Error deleting employee",err);
        
      }
    }
  }
  return (
    <div className="p-8 bg-gray-100 min-h-screen">
        <h1 className="text-2xl font-bold text-center mb-6">
          Employee Management system
        </h1>
        <EmployeeForm onSave={handleSave} editingEmployee={editingEmployee}/>
        <EmployeeTable employees={employees} handleDelete={handleDelete} handleEdit={handleEdit}/>
    </div>
  );
}

export default App;
 