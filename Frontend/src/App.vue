<template>
  <div class="app-container">
    <!-- Header -->
    <header class="app-header">
      <h1 class="header-title">{{ header }}</h1>
      <div class="header-subtitle">Student Management System</div>
    </header>

    <!-- Main Content -->
    <div class="main-content">
      <!-- Form Section -->
      <div class="form-section">
        <div class="form-card">
          <h2 class="form-title">
            {{ isUpdateMode ? 'Update Student' : 'Add New Student' }}
          </h2>
          
          <form @submit="validateAndSubmit" class="student-form">
            <div class="form-group">
              <label for="sname" class="form-label">Full Name</label>
              <input 
                id="sname" 
                v-model="formData.sname" 
                placeholder="Enter student name" 
                required 
                class="form-input"
              />
            </div>

            <div class="form-group">
              <label for="age" class="form-label">Age</label>
              <input 
                id="age" 
                v-model="formData.age" 
                type="number" 
                min="16" 
                max="100"
                required 
                class="form-input"
              />
            </div>

            <div class="form-group">
              <label class="form-label">Gender</label>
              <div class="radio-group">
                <label class="radio-label">
                  <input type="radio" id="male" value="male" v-model="formData.gender" />
                  <span class="radio-custom"></span>
                  Male
                </label>
                <label class="radio-label">
                  <input type="radio" id="female" value="female" v-model="formData.gender" />
                  <span class="radio-custom"></span>
                  Female
                </label>
              </div>
            </div>

            <div class="form-group">
              <label class="form-label">Courses</label>
              <div class="checkbox-group">
                <label class="checkbox-label">
                  <input type="checkbox" id="dsa" value="DSA" v-model="formData.courses" />
                  <span class="checkbox-custom"></span>
                  Data Structures & Algorithms
                </label>
                <label class="checkbox-label">
                  <input type="checkbox" id="pf" value="PF" v-model="formData.courses" />
                  <span class="checkbox-custom"></span>
                  Programming Fundamentals
                </label>
                <label class="checkbox-label">
                  <input type="checkbox" id="oop" value="OOP" v-model="formData.courses" />
                  <span class="checkbox-custom"></span>
                  Object Oriented Programming
                </label>
                <label class="checkbox-label">
                  <input type="checkbox" id="aoa" value="AOA" v-model="formData.courses" />
                  <span class="checkbox-custom"></span>
                  Analysis of Algorithms
                </label>
              </div>
            </div>

            <div class="form-group">
              <label for="date" class="form-label">Admission Date</label>
              <input 
                type="date" 
                id="date" 
                v-model="formData.admissionDate" 
                required 
                class="form-input"
              />
            </div>

            <div class="form-actions">
              <button type="submit" class="btn btn-primary">
                {{ isUpdateMode ? 'Update Student' : 'Add Student' }}
              </button>
              <button 
                type="button" 
                @click="cancelUpdate" 
                v-if="isUpdateMode" 
                class="btn btn-secondary"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>

      <!-- Table Section -->
      <div class="table-section">
        <div class="table-card">
          <div class="table-header">
            <h2 class="table-title">Students List</h2>
            <div class="table-count">{{ tableData.length }} students registered</div>
          </div>
          
          <div class="table-container">
            <table class="students-table">
              <thead>
                <tr>
                  <th v-for="header in tableHeaders" :key="header">{{ header }}</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="row in tableData" :key="row.rollno" class="table-row">
                  <td class="roll-no">BSDSF22M{{ row.rollno }}</td>
                  <td class="student-name">{{ row.sname }}</td>
                  <td>{{ row.age }}</td>
                  <td>
                    <span class="gender-badge" :class="row.gender">
                      {{ row.gender }}
                    </span>
                  </td>
                  <td>
                    <div class="courses-list">
                      <span 
                        v-for="course in row.courses" 
                        :key="course" 
                        class="course-tag"
                      >
                        {{ course }}
                      </span>
                    </div>
                  </td>
                  <td>{{ formatDate(row.admissionDate) }}</td>
                  <td class="actions-cell">
                    <button 
                      @click="updateRow(row.rollno)" 
                      class="btn btn-edit"
                      title="Edit student"
                    >
                      ✏️
                    </button>
                    <button 
                      @click="deleteRow(row.rollno)" 
                      class="btn btn-delete"
                      title="Delete student"
                    >
                      🗑️
                    </button>
                  </td>
                </tr>
                <tr v-if="tableData.length === 0">
                  <td colspan="7" class="empty-state">
                    <div class="empty-message">
                      <div class="empty-icon">📚</div>
                      <div>No students registered yet</div>
                      <div class="empty-subtitle">Add your first student using the form</div>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'

const header = "Student Form"
const formData = reactive({
  rollno: '',
  sname: '',
  age: '',
  gender: 'male',
  courses: [],
  admissionDate: ''
})

const tableHeaders = ['Roll No', 'Name', 'Age', 'Gender', 'Courses', 'Admission Date']
const tableData = ref([])
const isUpdateMode = ref(false)

onMounted(fetchStudents)

async function fetchStudents() {
  const res = await fetch('http://localhost:3000/students')
  tableData.value = await res.json()
}

async function validateAndSubmit(e) {
  e.preventDefault()

  const payload = {
    sname: formData.sname,
    age: Number(formData.age),
    gender: formData.gender,
    courses: [...formData.courses],
    admissionDate: formData.admissionDate
  }

  if (isUpdateMode.value) {
    await fetch(`http://localhost:3000/form/${formData.rollno}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })
    isUpdateMode.value = false
  } else {
    const res = await fetch('http://localhost:3000/form', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })
    const newStudent = await res.json()
    formData.rollno = newStudent.rollno
  }

  resetForm()
  await fetchStudents()
}

function resetForm() {
  Object.assign(formData, {
    rollno: '',
    sname: '',
    age: '',
    gender: 'male',
    courses: [],
    admissionDate: ''
  })
  isUpdateMode.value = false
}

function cancelUpdate() {
  resetForm()
}

async function deleteRow(rollno) {
  await fetch(`http://localhost:3000/form/${rollno}`, { method: 'DELETE' })
  await fetchStudents()
}

function updateRow(rollno) {
  const row = tableData.value.find(r => r.rollno === rollno)
  if (!row) return
  Object.assign(formData, {
    rollno: row.rollno,
    sname: row.sname,
    age: row.age,
    gender: row.gender,
    courses: [...row.courses],
    admissionDate: row.admissionDate.slice(0, 10) 
  })
  isUpdateMode.value = true
}

function formatDate(dateString) {
  const d = new Date(dateString)
  return d.toLocaleDateString('en-GB')
}
</script>

<style scoped>
* {
  box-sizing: border-box;
}

.app-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  padding: 20px;
}

.app-header {
  text-align: center;
  margin-bottom: 30px;
  color: white;
}

.header-title {
  font-size: 2.5rem;
  font-weight: 700;
  margin: 0;
  text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
}

.header-subtitle {
  font-size: 1.1rem;
  opacity: 0.9;
  margin-top: 5px;
}

.main-content {
  display: grid;
  grid-template-columns: 400px 1fr;
  gap: 30px;
  max-width: 1400px;
  margin: 0 auto;
}

@media (max-width: 1024px) {
  .main-content {
    grid-template-columns: 1fr;
    gap: 20px;
  }
}

.form-section, .table-section {
  display: flex;
  flex-direction: column;
}

.form-card, .table-card {
  background: white;
  border-radius: 16px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.2);
  overflow: hidden;
}

.form-card {
  padding: 30px;
}

.form-title, .table-title {
  font-size: 1.5rem;
  font-weight: 600;
  color: #2d3748;
  margin: 0 0 25px 0;
}

.table-header {
  padding: 20px 30px;
  background: linear-gradient(135deg, #4f46e5, #7c3aed);
  color: white;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.table-title {
  color: white;
  margin: 0;
}

.table-count {
  font-size: 0.9rem;
  opacity: 0.9;
}

.student-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-label {
  font-weight: 600;
  color: #374151;
  font-size: 0.9rem;
}

.form-input {
  padding: 12px 16px;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  font-size: 1rem;
  transition: all 0.2s ease;
}

.form-input:focus {
  outline: none;
  border-color: #4f46e5;
  box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.1);
}

.radio-group, .checkbox-group {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.radio-label, .checkbox-label {
  display: flex;
  align-items: center;
  cursor: pointer;
  font-size: 0.95rem;
  color: #374151;
}

.radio-label input, .checkbox-label input {
  display: none;
}

.radio-custom, .checkbox-custom {
  width: 20px;
  height: 20px;
  border: 2px solid #d1d5db;
  margin-right: 10px;
  transition: all 0.2s ease;
}

.radio-custom {
  border-radius: 50%;
}

.checkbox-custom {
  border-radius: 4px;
}

.radio-label input:checked + .radio-custom {
  background: #4f46e5;
  border-color: #4f46e5;
  box-shadow: inset 0 0 0 4px white;
}

.checkbox-label input:checked + .checkbox-custom {
  background: #4f46e5;
  border-color: #4f46e5;
  background-image: url("data:image/svg+xml,%3csvg viewBox='0 0 16 16' fill='white' xmlns='http://www.w3.org/2000/svg'%3e%3cpath d='m13.854 3.646-7.5 7.5a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6 10.293l7.146-7.147a.5.5 0 0 1 .708.708z'/%3e%3c/svg%3e");
}

.form-actions {
  display: flex;
  gap: 12px;
  margin-top: 10px;
}

.btn {
  padding: 12px 24px;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  font-size: 0.95rem;
}

.btn-primary {
  background: linear-gradient(135deg, #4f46e5, #7c3aed);
  color: white;
}

.btn-primary:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(79, 70, 229, 0.4);
}

.btn-secondary {
  background: #6b7280;
  color: white;
}

.btn-secondary:hover {
  background: #4b5563;
}

.table-container {
  overflow-x: auto;
  max-height: 600px;
  overflow-y: auto;
}

.students-table {
  width: 100%;
  border-collapse: collapse;
}

.students-table th {
  background: #f8fafc;
  padding: 16px 20px;
  text-align: left;
  font-weight: 600;
  color: #374151;
  border-bottom: 2px solid #e5e7eb;
  position: sticky;
  top: 0;
  z-index: 1;
}

.students-table td {
  padding: 16px 20px;
  border-bottom: 1px solid #f1f5f9;
}

.table-row:hover {
  background: #f8fafc;
}

.roll-no {
  font-family: 'Courier New', monospace;
  font-weight: 600;
  color: #4f46e5;
}

.student-name {
  font-weight: 600;
  color: #1f2937;
}

.gender-badge {
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
  text-transform: uppercase;
}

.gender-badge.male {
  background: #dbeafe;
  color: #1d4ed8;
}

.gender-badge.female {
  background: #fce7f3;
  color: #be185d;
}

.courses-list {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.course-tag {
  background: #f0f9ff;
  color: #0369a1;
  padding: 3px 8px;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 500;
}

.actions-cell {
  display: flex;
  gap: 8px;
}

.btn-edit, .btn-delete {
  padding: 8px 12px;
  border-radius: 6px;
  font-size: 0.9rem;
  border: none;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-edit {
  background: #fef3c7;
  color: #92400e;
}

.btn-edit:hover {
  background: #fde68a;
}

.btn-delete {
  background: #fee2e2;
  color: #dc2626;
}

.btn-delete:hover {
  background: #fecaca;
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
  color: #6b7280;
}

.empty-icon {
  font-size: 3rem;
  margin-bottom: 16px;
}

.empty-message {
  font-size: 1.1rem;
  font-weight: 500;
}

.empty-subtitle {
  font-size: 0.9rem;
  margin-top: 8px;
  opacity: 0.8;
}

@media (max-width: 768px) {
  .app-container {
    padding: 10px;
  }
  
  .form-card {
    padding: 20px;
  }
  
  .table-header {
    padding: 15px 20px;
    flex-direction: column;
    gap: 10px;
    text-align: center;
  }
  
  .students-table th,
  .students-table td {
    padding: 12px 16px;
  }
  
  .form-actions {
    flex-direction: column;
  }
  
  .actions-cell {
    flex-direction: column;
  }
}
</style>