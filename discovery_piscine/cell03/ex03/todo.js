/* get elements from the page */
const list = document.getElementById("ft_list");
const newBtn = document.getElementById("newBtn");

/* saves all current tasks into cookies */
function saveTodos() {
    const todos = []; /* empty array */
    // finds all elements with class todo
    document.querySelectorAll(".todo").forEach(todo => {
        todos.push(todo.textContent); // Add Task Text to Array
    });
    document.cookie = "todos=" + JSON.stringify(todos) + "; path=/";
    // "todos=" → cookie name
    // JSON.stringify(todos) → converts the array to a string
    // "; path=/" → cookie works across the whole website
}

function loadTodos() {
    const cookie = document.cookie.split('; ').find(row => row.startsWith('todos=')); // look for todo cookies, and get it as 1 str, and split into an array
    if (!cookie) return;

    const todos = JSON.parse(cookie.split('=')[1]);

    // use reverse bc new todos are added to the top of the list
    todos.reverse().forEach(text => {
        createTodo(text);
    });
}

function createTodo(text) {
    const div = document.createElement("div");
    div.className = "todo";
    div.textContent = text;

    div.addEventListener("click", function() {
        if (confirm("Do you want to delete this TO DO?")) {
            div.remove();
            saveTodos();
        }
    });

    list.prepend(div);
}

newBtn.addEventListener("click", function() {
    const task = prompt("Enter a new TO DO:");

    if (task && task.trim() !== "") {
        createTodo(task.trim());
        saveTodos();
    }
});

loadTodos();