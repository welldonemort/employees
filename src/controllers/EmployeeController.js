import Employee from "../models/Employee";

export default class EmployeeController {
  constructor() {
    this.employees = [];
    this.nextId = 1;
  }

  getAll() {
    return this.employees;
  }

  add(employeeData) {
    const employee = new Employee({ ...employeeData, id: this.nextId++ });
    this.employees.push(employee);
    return employee;
  }

  update(id, updatedData) {
    const idx = this.employees.findIndex((e) => e.id === id);
    if (idx !== -1) {
      this.employees[idx] = { ...this.employees[idx], ...updatedData };
      return this.employees[idx];
    }
    return null;
  }

  getById(id) {
    return this.employees.find((e) => e.id === id) || null;
  }
}
