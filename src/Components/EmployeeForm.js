import React, { useEffect, useState } from 'react'

const EmployeeForm = ({ onSave, editingEmployee }) => {
  const [formData, setFormData] = useState({
    name: '',
    department: '',
    mobile: ''
  })
  useEffect(() => {
    if (editingEmployee) setFormData(editingEmployee);
  }, [editingEmployee])
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }))
  }
  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
    setFormData({ name: "", department: "", mobile: "" })
  }
  return (
    <form onSubmit={handleSubmit}
      className='flex flex-col gap-3 p-5 border rounded-md shadow-sm bg-white max-w-md mx-auto'>
      <h2 className='text-xl font-semibold text-center'>
        {editingEmployee ? "Edit Employee" : "Add Employee"}
      </h2>
      <input
        type='text'
        name='name'
        placeholder='Employee Name'
        value={formData.name}
        onChange={handleChange}
        required
        className='border p-2 rounded'
      />
      <input
        type="text"
        name="department"
        placeholder="Department"
        value={formData.department}
        onChange={handleChange}
        required
        className="border p-2 rounded"
      />
      <input
        type='text'
        name='mobile'
        handleChange={handleChange}
        placeholder='Mobile'
        className='border p-2 rounded'
      />
      <button type='submit' >
        {editingEmployee ? "Update" : "Add"}
      </button>
    </form>
  )
}

export default EmployeeForm