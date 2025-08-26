const titleInput = document.getElementById("title");
const passwordInput = document.getElementById("password");
const addBtn = document.getElementById("addBtn");
const passwordList = document.getElementById("passwordList");
const totalCount = document.getElementById("totalCount");
const searchInput = document.getElementById("search");

let editId = null; 


addBtn.addEventListener("click", () => {
  const title = titleInput.value.trim();
  const password = passwordInput.value.trim();

  if (!title || !password) {
    alert("Please enter both Title and Password!");
    return;
  }

  let passwords = JSON.parse(localStorage.getItem("passwords")) || [];

  if (editId !== null) {
  
    passwords[editId] = { title, password };
    editId = null;
    addBtn.textContent = "Add";
  } else {
    
    passwords.push({ title, password });
  }

  localStorage.setItem("passwords", JSON.stringify(passwords));
  fetchPasswords();

  titleInput.value = "";
  passwordInput.value = "";
});


function fetchPasswords() {
  let passwords = JSON.parse(localStorage.getItem("passwords")) || [];
  displayPasswords(passwords);
}


function displayPasswords(passwords) {
  passwordList.innerHTML = "";
  totalCount.textContent = passwords.length;

  passwords.forEach((item, index) => {
    const li = document.createElement("li");
    li.textContent = `${item.title} - ${item.password} `;

    
    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.onclick = () => {
      let passwords = JSON.parse(localStorage.getItem("passwords")) || [];
      passwords.splice(index, 1);
      localStorage.setItem("passwords", JSON.stringify(passwords));
      fetchPasswords();
    };

  
    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.onclick = () => {
      titleInput.value = item.title;
      passwordInput.value = item.password;
      editId = index;
      addBtn.textContent = "Update";
    };

    li.appendChild(delBtn);
    li.appendChild(editBtn);
    passwordList.appendChild(li);
  });
}


searchInput.addEventListener("input", () => {
  const query = searchInput.value.toLowerCase();
  let passwords = JSON.parse(localStorage.getItem("passwords")) || [];
  const filtered = passwords.filter(item =>
    item.title.toLowerCase().includes(query)
  );
  displayPasswords(filtered);
});


document.addEventListener("DOMContentLoaded", fetchPasswords);
