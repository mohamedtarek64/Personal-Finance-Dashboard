<template>
  <section class="categories-page">
    <header class="categories-hero">
      <div>
        <h1>Shape the pillars of your budgeting strategy</h1>
        <p>Group every transaction under intuitive categories to monitor spending patterns with clarity.</p>
      </div>
      <BaseButton @click="openModal">Add category</BaseButton>
    </header>

    <BaseAlert v-if="error" variant="danger" title="Categories error">
      {{ error }}
    </BaseAlert>

    <div class="categories-layout">
      <aside class="categories-panel">
        <section>
          <h2>Category mix</h2>
          <p>{{ incomeCategories.length }} income · {{ expenseCategories.length }} expense</p>
        </section>
        <section>
          <h3>Income categories</h3>
          <ul>
            <li v-for="category in incomeCategories" :key="category.id">
              <span>{{ category.name }}</span>
              <span class="categories-panel__chip">IN</span>
            </li>
          </ul>
        </section>
        <section>
          <h3>Expense categories</h3>
          <ul>
            <li v-for="category in expenseCategories" :key="category.id">
              <span>{{ category.name }}</span>
              <span class="categories-panel__chip categories-panel__chip--expense">OUT</span>
            </li>
          </ul>
        </section>
      </aside>

      <section class="categories-table">
        <header>
          <h2>Ledger categories</h2>
          <p>Maintain a clean taxonomy so every transaction falls into the right bucket.</p>
        </header>
        <div v-if="loading" class="categories-table__loading">
          <BaseSpinner />
        </div>
        <table v-else>
          <thead>
            <tr>
              <th>Name</th>
              <th>Type</th>
              <th>Color</th>
              <th>Icon</th>
              <th aria-label="Category actions" />
            </tr>
          </thead>
          <tbody>
            <tr v-for="category in categories" :key="category.id">
              <td>{{ category.name }}</td>
              <td>{{ category.type }}</td>
              <td>
                <span class="categories-table__swatch" :style="{ background: category.color }" aria-hidden="true" />
                {{ category.color || '—' }}
              </td>
              <td>{{ category.icon || '—' }}</td>
              <td class="categories-table__actions">
                <BaseButton size="sm" variant="ghost" @click="editCategory(category)">Edit</BaseButton>
                <BaseButton size="sm" variant="danger" @click="removeCategory(category.id)">Delete</BaseButton>
              </td>
            </tr>
            <tr v-if="!categories.length">
              <td colspan="5" class="categories-table__empty">No categories defined yet.</td>
            </tr>
          </tbody>
        </table>
      </section>
    </div>

    <BaseModal :open="modalOpen" :title="modalTitle" @close="closeModal">
      <form class="categories-modal" @submit.prevent="handleSubmit">
        <label>
          <span>Category name</span>
          <input v-model="form.name" type="text" required />
        </label>

        <label>
          <span>Type</span>
          <select v-model="form.type" required>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </label>

        <label>
          <span>Color</span>
          <input v-model="form.color" type="text" placeholder="#2563EB" />
        </label>

        <label>
          <span>Icon</span>
          <input v-model="form.icon" type="text" placeholder="Icon name or keyword" />
        </label>

        <footer class="categories-modal__actions">
          <BaseButton type="button" variant="ghost" @click="closeModal">Cancel</BaseButton>
          <BaseButton type="submit" :loading="submitting">{{ submitLabel }}</BaseButton>
        </footer>
      </form>
    </BaseModal>
  </section>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from 'vue';
import BaseAlert from '../../components/ui/BaseAlert.vue';
import BaseButton from '../../components/ui/BaseButton.vue';
import BaseModal from '../../components/ui/BaseModal.vue';
import BaseSpinner from '../../components/ui/BaseSpinner.vue';
import { useCategories } from '../../composables/useCategories';
import '../../assets/styles/views/categories.css';

const { items: categories, loading, error, loadCategories, createCategory, updateCategory, deleteCategory, incomeCategories, expenseCategories } =
  useCategories({ immediate: false });

const modalOpen = ref(false);
const editingId = ref(null);
const submitting = ref(false);

const form = reactive({
  name: '',
  type: 'expense',
  color: '',
  icon: '',
});

const modalTitle = computed(() => (editingId.value ? 'Update category' : 'Create category'));
const submitLabel = computed(() => (editingId.value ? 'Save changes' : 'Create category'));

const resetForm = () => {
  form.name = '';
  form.type = 'expense';
  form.color = '';
  form.icon = '';
  editingId.value = null;
};

const openModal = () => {
  resetForm();
  modalOpen.value = true;
};

const editCategory = (category) => {
  editingId.value = category.id;
  form.name = category.name;
  form.type = category.type;
  form.color = category.color ?? '';
  form.icon = category.icon ?? '';
  modalOpen.value = true;
};

const closeModal = () => {
  modalOpen.value = false;
  resetForm();
};

const handleSubmit = async () => {
  submitting.value = true;
  try {
    if (editingId.value) {
      await updateCategory(editingId.value, form);
    } else {
      await createCategory(form);
    }
    closeModal();
  } finally {
    submitting.value = false;
  }
};

const removeCategory = async (id) => {
  if (!window.confirm('Delete this category?')) return;
  await deleteCategory(id);
};

onMounted(loadCategories);
</script>
