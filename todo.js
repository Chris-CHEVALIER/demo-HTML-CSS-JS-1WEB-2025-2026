const todo = document.getElementById("todo")
const addTodoBtn = document.getElementById("add-todo-btn")
const list = document.getElementById("list")

addTodoBtn.addEventListener("click", () => {
    const text = todo.value
    if (text) {
        const li = document.createElement("li")
        li.textContent = text
        list.appendChild(li)
        todo.value = ""
    }    
})