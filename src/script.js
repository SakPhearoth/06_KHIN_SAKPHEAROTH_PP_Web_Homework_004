const taskList = document.getElementById("taskList");
const taskDialog = document.getElementById("taskDialog");
const deleteDialog = document.getElementById("deleteDialog");

const addBtn = document.getElementById("addBtn");
const saveBtn = document.getElementById("saveBtn");

const taskInput = document.getElementById("taskInput");

let priority = "Medium";
let status = "To Do";

let editRow = null;
let deleteRow = null;

// open add modal
addBtn.onclick = () => {
  taskInput.value = "";

  priority = "Medium";
  status = "To Do";

  editRow = null;

  document.querySelectorAll(".priority").forEach((b) => {
    b.classList.remove(
      "bg-red-500",
      "bg-yellow-500",
      "bg-green-500",
      "text-white",
    );
    if (b.innerText === "Medium") {
      b.classList.add("bg-yellow-500", "text-white");
    }
  });

  document.querySelectorAll(".status").forEach((b) => {
    b.classList.remove("bg-cyan-500", "text-white");
    if (b.innerText === "To Do") {
      b.classList.add("bg-cyan-500", "text-white");
    }
  });

  taskDialog.showModal();
};

// select priority
document.querySelectorAll(".priority").forEach((btn) => {
  btn.onclick = () => {
    priority = btn.innerText;

    document.querySelectorAll(".priority").forEach((b) => {
      b.classList.remove(
        "bg-red-500",
        "bg-yellow-500",
        "bg-green-500",
        "text-white",
      );
    });

    if (priority === "High") {
      btn.classList.add("bg-red-500", "text-white");
    }

    if (priority === "Medium") {
      btn.classList.add("bg-yellow-500", "text-white");
    }

    if (priority === "Low") {
      btn.classList.add("bg-green-500", "text-white");
    }
  };
});

// select status
document.querySelectorAll(".status").forEach((btn) => {
  btn.onclick = () => {
    status = btn.innerText;

    document.querySelectorAll(".status").forEach((b) => {
      b.classList.remove("bg-cyan-500", "text-white");
    });

    btn.classList.add("bg-cyan-500", "text-white");
  };
});

// save task
saveBtn.onclick = () => {
  const taskName = taskInput.value.trim();

  if (taskName === "") {
    alert("Please fill all fields");
    return;
  }

  if (editRow) {
    editRow.children[0].innerText = taskName;
    editRow.children[1].innerText = priority;
    editRow.children[2].innerText = status;
  } else {
    const li = document.createElement("li");
    li.className = "bg-white flex justify-around items-center h-16 rounded-xl";

    // task
    const taskDiv = document.createElement("div");
    taskDiv.innerText = taskName;
    taskDiv.className = "font-bold"

    // priority
    const priorityDiv = document.createElement("div");
    priorityDiv.innerText = priority;

    if (priority === "High") {
      priorityDiv.className = "text-red-500 font-bold";
    }

    if (priority === "Medium") {
      priorityDiv.className = "text-yellow-500 font-bold";
    }

    if (priority === "Low") {
      priorityDiv.className = "text-green-500 font-bold";
    }

    //status
    const statusDiv = document.createElement("div");
    statusDiv.innerText = status;
    statusDiv.className = "font-bold"

    //action
    const actionDiv = document.createElement("div");

    // action edit
    const editBtn = document.createElement("button");
    editBtn.innerHTML = '<i class="fa-solid fa-pen-to-square"></i>';
    editBtn.className = "text-blue-600 mr-3 text-lg";
    editBtn.onclick = () => editTask(li);

    // action delete
    const deleteBtn = document.createElement("button");
    deleteBtn.innerHTML = '<i class="fa-solid fa-trash"></i>';
    deleteBtn.className = "text-red-600 text-lg";
    deleteBtn.onclick = () => deleteTask(li);

    actionDiv.appendChild(editBtn);
    actionDiv.appendChild(deleteBtn);

    li.appendChild(taskDiv);
    li.appendChild(priorityDiv);
    li.appendChild(statusDiv);
    li.appendChild(actionDiv);

    // set latest task to top
    taskList.prepend(li);
  }
  taskDialog.close();
};

// edit task
function editTask(row) {
  editRow = row;

  taskInput.value = row.children[0].innerText;
  priority = row.children[1].innerText;
  status = row.children[2].innerText;

  taskDialog.showModal();
}

function deleteTask(row) {
  deleteRow = row;
  deleteDialog.showModal();
}

// delete confirm
document.getElementById("confirmDelete").onclick = () => {
  deleteRow.remove();
  deleteDialog.close();
};
