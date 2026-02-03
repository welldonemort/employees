<template>
  <div v-if="visible" class="modal-overlay">
    <div class="modal">
      <h2>{{ isEdit ? "Редактировать сотрудника" : "Добавить сотрудника" }}</h2>
      <form @submit.prevent="onSubmit">
        <label>
          Имя:
          <input v-model="form.firstName" required />
        </label>
        <label>
          Фамилия:
          <input v-model="form.lastName" required />
        </label>
        <label>
          Стаж (лет):
          <input
            v-model.number="form.experience"
            type="number"
            min="0"
            required />
        </label>
        <label>
          Возраст:
          <input v-model.number="form.age" type="number" min="16" required />
        </label>
        <label>
          Адрес:
          <input v-model="form.address" required />
        </label>
        <div class="modal-actions">
          <button type="submit">Сохранить</button>
          <button type="button" @click="$emit('close')">Отмена</button>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
export default {
  name: "EmployeeModal",
  props: {
    visible: Boolean,
    employee: Object,
    isEdit: Boolean,
  },
  emits: ["save", "close"],
  data() {
    return {
      form: this.employee
        ? { ...this.employee }
        : {
            firstName: "",
            lastName: "",
            experience: 0,
            age: 18,
            address: "",
          },
    };
  },
  watch: {
    employee: {
      handler(newVal) {
        this.form = newVal
          ? { ...newVal }
          : {
              firstName: "",
              lastName: "",
              experience: 0,
              age: 18,
              address: "",
            };
      },
      immediate: true,
    },
  },
  methods: {
    onSubmit() {
      this.$emit("save", { ...this.form });
    },
  },
};
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}
.modal {
  background: #fff;
  padding: 2rem;
  border-radius: 8px;
  min-width: 320px;
  box-shadow: 0 2px 16px rgba(0, 0, 0, 0.2);
}
.modal-actions {
  margin-top: 1rem;
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
}
label {
  display: block;
  margin-bottom: 0.5rem;
}
input {
  width: 100%;
  margin-top: 0.2rem;
  margin-bottom: 0.8rem;
  padding: 0.4rem;
  border: 1px solid #ccc;
  border-radius: 4px;
}
</style>
