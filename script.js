const taskInput = document.getElementById("taskInput");

const addTaskBtn = document.getElementById("addTaskBtn");

const taskList = document.getElementById("taskList");

const title = document.getElementById("title");

const ptBtn = document.getElementById("ptBtn");

const enBtn = document.getElementById("enBtn");

let currentLanguage = "pt";

let tasks = [];

function saveTasks() {

    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {

    taskList.innerHTML = "";

    tasks.forEach((task, index) => {

        const li = document.createElement("li");

        const span = document.createElement("span");

        span.textContent = task;

        const deleteBtn =
            document.createElement("button");

        deleteBtn.textContent =
            translations[currentLanguage]
            .deleteButton;

        deleteBtn.addEventListener("click", () => {

            tasks.splice(index, 1);

            saveTasks();

            renderTasks();
        });

        li.appendChild(span);

        li.appendChild(deleteBtn);

        taskList.appendChild(li);
    });
}

const translations = {

    pt: {
        title: "Lista de Tarefas",
        placeholder: "Digite uma tarefa",
        addButton: "Adicionar",
        deleteButton: "Excluir"
    },

    en: {
        title: "To-Do List",
        placeholder: "Type a task",
        addButton: "Add",
        deleteButton: "Delete"
    }
};

function updateLanguage(language) {

    currentLanguage = language;

    title.textContent =
        translations[language].title;

    taskInput.placeholder =
        translations[language].placeholder;

    addTaskBtn.textContent =
        translations[language].addButton;
}

ptBtn.addEventListener("click", () => {

    updateLanguage("pt");

});

enBtn.addEventListener("click", () => {

    updateLanguage("en");

});

function addTask() {

    const taskText = taskInput.value;

    if(taskText === "") {
        return;
    }

    const li = document.createElement("li");

    const span = document.createElement("span");

    span.textContent = taskText;

    const deleteBtn =
        document.createElement("button");

    deleteBtn.textContent =
        translations[currentLanguage].deleteButton;

    deleteBtn.addEventListener("click", () => {

        li.remove();

    });

    li.appendChild(span);

    li.appendChild(deleteBtn);

    taskList.appendChild(li);

    taskInput.value = "";
}

addTaskBtn.addEventListener("click", addTask);