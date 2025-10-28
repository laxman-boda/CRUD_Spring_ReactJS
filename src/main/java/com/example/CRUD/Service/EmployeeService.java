package com.example.CRUD.Service;

import com.example.CRUD.Entity.Employee;
import org.springframework.stereotype.Service;

import java.util.List;
public interface EmployeeService {
    //Create new Employee
    Employee addEmployee(Employee employee);

    //GetAll Employees
    List<Employee> getAllEmployees();

    Employee getEmployeeById(String id);

    Employee updateEmployees(String id, Employee employee);

    void deleteEmployee(String id);

}
