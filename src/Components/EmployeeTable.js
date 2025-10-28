import React from 'react'

const EmployeeTable = ({employees,handleDelete,handleEdit}) => {
  return (
    <div className='overflow-x-auto mt-6'>
      <table className='min-w-full border border-gray-300'>
        <thead className='bg-gray-200'>
          <tr className='bg-gray-200'>
            <th className='border p-2'>Name</th>
            <th className='border p-2'>Department</th>
            <th className='border p-2'>Mobile</th>
            <th className='border p-2'>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.length > 0 ? (
            employees.map((emp) => (
              <tr key={emp.id} className='text-center hover:bg-gray-50'>
                <td className='border p-2'>{emp.name}</td>
                <td className='border p-2'>{emp.department}</td>
                <td className='border p-2'>{emp.mobile}</td>
                <td className='border p-2 space-x-2'>
                  <button 
                      onClick={() => handleEdit(emp)}
                  > 
                    Edit
                  </button>
                  <button onClick={() => handleDelete(emp.id)} >Delete</button>
                </td>
              </tr>
            ))
          ) : (
            <tr colSpan="5" className='p-4 text-gray-500'>
              <td>No Employees Found...!</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}

export default EmployeeTable