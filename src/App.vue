<script setup>
import { ref } from "vue";
import EmployeeController from "./controllers/EmployeeController";
import EmployeeTable from "./views/EmployeeTable.vue";
import EmployeeModal from "./views/EmployeeModal.vue";

const controller = ref(new EmployeeController());
const employees = ref(controller.value.getAll());

const showModal = ref(false);
const isEdit = ref(false);
const currentEmployee = ref(null);

function openAddModal() {
  isEdit.value = false;
  currentEmployee.value = null;
  showModal.value = true;
}

function openEditModal(id) {
  const emp = controller.value.getById(id);
  if (emp) {
    isEdit.value = true;
    currentEmployee.value = { ...emp };
    showModal.value = true;
  }
}

function saveEmployee(data) {
  if (isEdit.value && currentEmployee.value) {
    controller.value.update(currentEmployee.value.id, data);
  } else {
    controller.value.add(data);
  }
  employees.value = controller.value.getAll();
  showModal.value = false;
}
</script>

<template>
  <header>
    <img
      alt="Vue logo"
      class="logo"
      src="./assets/logo.svg"
      width="125"
      height="125" />
    <h1>Список сотрудников</h1>
  </header>
  <main>
    <EmployeeTable
      :employees="employees"
      @add="openAddModal"
      @edit="openEditModal" />
    <EmployeeModal
      :visible="showModal"
      :employee="currentEmployee"
      :isEdit="isEdit"
      @save="saveEmployee"
      @close="showModal = false" />
  </main>
</template>

<style scoped>
header {
  line-height: 1.5;
  margin-bottom: 1.5rem;
  text-align: center;
}
.logo {
  display: block;
  margin: 0 auto 1rem;
}
main {
  max-width: 700px;
  margin: 0 auto;
}
h1 {
  margin: 0.5rem 0 0 0;
  font-size: 2rem;
  color: #222;
}
</style>
