const students = ['Arjun','Bhanu','Geetha','Durga']
const studentObj = {name:'Bhanu', age:22, skills:['HTML','CSS','JS'], address:{city:'Anantapur', pin:515001}}

const mainHeading = document.getElementById('main-heading')
const changeHeadingBtn = document.getElementById('change-heading-btn')
const showStudentsBtn = document.getElementById('show-students-btn')
const studentsList = document.getElementById('students-list')
const showStudentObjectBtn = document.getElementById('show-student-object-btn')
const studentObjectOutput = document.getElementById('student-object-output')
const toggleImageBtn = document.getElementById('toggle-image-btn')
const toggleImg = document.getElementById('toggle-img')
const itemInput = document.getElementById('item-input')
const addItemBtn = document.getElementById('add-item-btn')
const itemsList = document.getElementById('items-list')
const hoverBox = document.getElementById('hover-box')
const contactForm = document.getElementById('contact-form')
const todoForm = document.getElementById('todo-form')
const todoInput = document.getElementById('todo-input')
const todoList = document.getElementById('todo-list')
const filterButtons = document.querySelectorAll('.filter-btn')

changeHeadingBtn.addEventListener('click', () => {
  mainHeading.innerText = 'Heading changed at ' + new Date().toLocaleTimeString()
})

showStudentsBtn.addEventListener('click', () => {
  studentsList.innerHTML = ''
  for (let i = 0; i < students.length; i++) {
    const li = document.createElement('li')
    li.innerText = 'for loop: ' + students[i]
    studentsList.appendChild(li)
  }
  for (const s of students) {
    const li = document.createElement('li')
    li.innerText = 'for...of: ' + s
    studentsList.appendChild(li)
  }
  students.forEach((s, idx) => {
    const li = document.createElement('li')
    li.innerText = 'forEach ' + idx + ': ' + s
    studentsList.appendChild(li)
  })
})

showStudentObjectBtn.addEventListener('click', () => {
  studentObjectOutput.innerHTML = ''
  const ul = document.createElement('ul')
  for (const key in studentObj) {
    const li = document.createElement('li')
    const value = studentObj[key]
    if (Array.isArray(value)) {
      li.innerText = key + ': ' + value.join(', ')
    } else if (typeof value === 'object') {
      li.innerText = key + ': ' + JSON.stringify(value)
    } else {
      li.innerText = key + ': ' + value
    }
    ul.appendChild(li)
  }
  studentObjectOutput.appendChild(ul)
})

toggleImageBtn.addEventListener('click', () => {
  toggleImg.style.display = (toggleImg.style.display === 'none') ? 'block' : 'none'
})

addItemBtn.addEventListener('click', () => {
  const val = itemInput.value.trim()
  if (!val) return
  const li = document.createElement('li')
  li.innerText = val
  itemsList.appendChild(li)
  itemInput.value = ''
})

hoverBox.addEventListener('mouseover', () => {
  hoverBox.style.color = 'white'
  hoverBox.style.backgroundColor = 'teal'
})
hoverBox.addEventListener('mouseout', () => {
  hoverBox.style.color = 'black'
  hoverBox.style.backgroundColor = 'lightyellow'
})
hoverBox.addEventListener('focus', () => {
  hoverBox.style.backgroundColor = 'lightgreen'
})
hoverBox.addEventListener('blur', () => {
  hoverBox.style.backgroundColor = 'lightyellow'
})

contactForm.addEventListener('submit', (e) => {
  e.preventDefault()
  const name = document.getElementById('name').value.trim()
  const email = document.getElementById('email').value.trim()
  if (!name || !email) {
    alert('Please fill all fields')
    return
  }
  alert('Submitted')
  contactForm.reset()
})

let tasks = []
const saved = localStorage.getItem('tasks')
if (saved) tasks = JSON.parse(saved)

function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks))
}

function renderTasks(filter = 'all') {
  todoList.innerHTML = ''
  const filtered = tasks.filter(t => {
    if (filter === 'all') return true
    if (filter === 'completed') return t.completed
    if (filter === 'pending') return !t.completed
  })
  filtered.forEach(t => {
    const li = document.createElement('li')
    li.setAttribute('data-id', t.id)

    const checkbox = document.createElement('input')
    checkbox.type = 'checkbox'
    checkbox.checked = t.completed
    checkbox.addEventListener('change', () => {
      t.completed = checkbox.checked
      saveTasks()
      renderTasks(currentFilter)
    })

    const span = document.createElement('span')
    span.innerText = t.text
    if (t.completed) span.classList.add('completed')

    const del = document.createElement('button')
    del.innerHTML = '❌'
    del.classList.add('delete-btn')
    del.addEventListener('click', () => {
      tasks = tasks.filter(x => x.id !== t.id)
      saveTasks()
      renderTasks(currentFilter)
    })

    li.appendChild(checkbox)
    li.appendChild(span)
    li.appendChild(del)
    todoList.appendChild(li)
  })
}

let currentFilter = 'all'
filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    currentFilter = btn.getAttribute('data-filter')
    renderTasks(currentFilter)
  })
})

todoForm.addEventListener('submit', (e) => {
  e.preventDefault()
  const text = todoInput.value.trim()
  if (!text) {
    alert('Task cannot be empty')
    return
  }
  const newTask = { id: Date.now(), text, completed: false }
  tasks.push(newTask)
  saveTasks()
  renderTasks(currentFilter)
  todoInput.value = ''
})

renderTasks(currentFilter)