let users = [
];


function store(){
 localStorage.setItem("todoUsers", JSON.stringify(users));

}


function get(){
  const data=localStorage.getItem("todoUsers");

  if(data){
    users=JSON.parse(data);
  }
}








function TodoUsers() {
  const tableBody = document.getElementById("todoList");
  tableBody.innerHTML = "";

  users.forEach(user => {
    const isEditing = user.isEditing;

    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${user.id}</td>
      <td>
        ${isEditing
          ? `<input id="editName${user.id}" type="text" value="${user.name}">`
          : user.name}
      </td>
      <td>
  ${isEditing
    ? `<select id="editResult${user.id}">
        <option value="Pass" ${user.result === "Pass" ? "selected" : ""}>Pass</option>
        <option value="Fail" ${user.result === "Fail" ? "selected" : ""}>Fail</option>
      </select>`
    : `<span class="${user.result === "Fail" ? "fail" : "pass"}">${user.result}</span>`}
</td>

     <td>
  ${isEditing
    ? `<button class="save" onclick="saveUser(${user.id})">Save</button>`
    : `<button class="edit" onclick="editUser(${user.id})">Edit</button>`}
  <button class="delete" onclick="deleteUser(${user.id})">Delete</button>
</td>

    `;

    tableBody.appendChild(row);
  });
}


function addUser() {
  const nameInput = document.getElementById("name");
  const resultInput = document.getElementById("result");

  const name = nameInput.value;
  const result = resultInput.value;

  if (name === "" || result === "") {
    alert("Please fill both fields!");
    return;
  }

  const newUser = {
    id: users.length+1,
    name,
    result
  };

  users.push(newUser);
  store();

  nameInput.value = "";
  resultInput.value = "";

  TodoUsers();
}

function editUser(userId) {
  users = users.map(user =>
    user.id === userId ? { ...user, isEditing: true } : user
  );
  store();
  TodoUsers();
}

function saveUser(userId) {
  const newName = document.getElementById(`editName${userId}`).value;
  const newResult = document.getElementById(`editResult${userId}`).value;

  if (newName === "" || newResult === "") {
    alert("Please fill both field");
    return;
  }

  users = users.map(user =>
    user.id === userId
      ? { ...user, name: newName, result: newResult, isEditing: false }
      : user
  );

   store();
  TodoUsers();
}

function deleteUser(userId) {
  users = users.filter(user => user.id !== userId);
   store();
  TodoUsers();
}

get();
TodoUsers();

