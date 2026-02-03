<template>
  <div>
    <button @click="$emit('add')">Добавить сотрудника</button>
    <table class="employee-table">
      <thead>
        <tr>
          <th>Имя</th>
          <th>Фамилия</th>
          <th>Стаж</th>
          <th>Возраст</th>
          <th>Адрес</th>
          <th>Действия</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="emp in employees" :key="emp.id">
          <td>{{ emp.firstName }}</td>
          <td>{{ emp.lastName }}</td>
          <td>{{ emp.experience }}</td>
          <td>{{ emp.age }}</td>
          <td>{{ emp.address }}</td>
          <td>
            <button @click="$emit('edit', emp.id)">Редактировать</button>
          </td>
        </tr>
        <tr v-if="!employees.length">
          <td colspan="6" style="text-align: center">Нет сотрудников</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
export default {
  name: "EmployeeTable",
  props: {
    employees: Array,
  },
  emits: ["add", "edit"],
};
</script>

<style scoped>
.employee-table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 1rem;
}
.employee-table th,
.employee-table td {
  border: 1px solid #ddd;
  padding: 0.5rem 0.8rem;
}
.employee-table th {
  background: #f5f5f5;
}
button {
  padding: 0.3rem 0.8rem;
  border: none;
  background: #42b983;
  color: #fff;
  border-radius: 4px;
  cursor: pointer;
}
button:hover {
  background: #369870;
}
</style>
