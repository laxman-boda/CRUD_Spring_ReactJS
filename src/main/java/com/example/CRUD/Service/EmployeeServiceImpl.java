package com.example.CRUD.Service;

import com.example.CRUD.Entity.Employee;
import com.example.CRUD.Repository.EmployeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EmployeeServiceImpl implements EmployeeService {
    private final EmployeeRepository employeeRepository;

    public EmployeeServiceImpl(EmployeeRepository employeeRepository) {
        this.employeeRepository = employeeRepository;
    }

    @Override
    public Employee addEmployee(Employee employee){
        return employeeRepository.save(employee);
    }
    @Override
    public List<Employee> getAllEmployees(){
        return employeeRepository.findAll();
    }

    @Override
    public Employee getEmployeeById(String id) {
        return employeeRepository.findById(id).orElseThrow(() -> new RuntimeException("Employee is not found"));
    }
    @Override
    public Employee updateEmployees(String id, Employee employeeDetails){
        Employee existing = getEmployeeById(id);
        existing.setName(employeeDetails.getName());
        existing.setDepartment(employeeDetails.getDepartment());
        existing.setMobile(employeeDetails.getMobile());
        return employeeRepository.save(existing);
    }
    @Override
    public void deleteEmployee(String id){
        employeeRepository.deleteById(id);
    }
}
