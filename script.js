const STORAGE_KEY = 'college_attendance_v1'

const defaults = [
  'A. Kumar', 'B. Singh', 'C. Patel', 'D. Sharma', 'E. Rao'
]

function qs(sel){return document.querySelector(sel)}

const studentList = qs('#studentList')
const presentCount = qs('#presentCount')
const absentCount = qs('#absentCount')
const addForm = qs('#addForm')
const studentName = qs('#studentName')
const toggleAllBtn = qs('#toggleAll')
const resetBtn = qs('#reset')

let students = load() || defaults.map(n=>({name:n,present:false}))

function save(){localStorage.setItem(STORAGE_KEY, JSON.stringify(students))}
function load(){try{return JSON.parse(localStorage.getItem(STORAGE_KEY))}catch(e){return null}}

function render(){
  studentList.innerHTML = ''
  students.forEach((s, i)=>{
    const li = document.createElement('li')
    li.className = 'student'
    li.innerHTML = `
      <div class="name">${escapeHtml(s.name)}</div>
      <div class="actions">
        <button class="btn ${s.present? 'present' : 'absent'}" data-i="${i}">${s.present? 'Present' : 'Absent'}</button>
      </div>`
    studentList.appendChild(li)
  })
  updateCounts()
}

function updateCounts(){
  const present = students.filter(s=>s.present).length
  presentCount.textContent = present
  absentCount.textContent = students.length - present
}

studentList.addEventListener('click', e=>{
  const btn = e.target.closest('button')
  if(!btn) return
  const i = Number(btn.dataset.i)
  students[i].present = !students[i].present
  save(); render()
})

addForm.addEventListener('submit', e=>{
  e.preventDefault()
  const name = studentName.value.trim()
  if(!name) return
  students.push({name, present:false})
  studentName.value=''
  save(); render()
})

toggleAllBtn.addEventListener('click', ()=>{
  const anyAbsent = students.some(s=>!s.present)
  students = students.map(s=>({...s, present:anyAbsent}))
  save(); render()
})

resetBtn.addEventListener('click', ()=>{
  if(confirm('Reset attendance and restore sample list?')){
    localStorage.removeItem(STORAGE_KEY)
    students = defaults.map(n=>({name:n,present:false}))
    render()
  }
})

function escapeHtml(s){return s.replace(/[&<>"]/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}

render()
