let listContainer = document.querySelector('#list-container')
let inputBox = document.querySelector('#input-box')

function addTask(){
  if(inputBox.value === ''){
    alert('Please enter some tasks')
  }else{
    const task = document.createElement('li')
    task.textContent = inputBox.value
    listContainer.append(task)
    let span = document.createElement('span')
    span.textContent = "\u00d7"
    task.appendChild(span)
    span.style.right = 0
  }
  inputBox.value = ''
}
listContainer.addEventListener('click', (e) => {
  console.log(e)
  if(e.target.tagName === 'LI'){
    e.target.classList.toggle('checked')
  }else if(e.target.tagName === 'SPAN'){
    e.target.parentElement.remove()
  }
})

function saveData(){
  localStorage.setItem('tasks', listContainer.innerHTML)
}

function showData(){
  listContainer.innerHTML = localStorage.setItem('tasks')
}

showData()