/* ETIQUETA: Lógica de autenticación demo y redirección según rol seleccionado. */
const USERS_KEY = 'fetd_users';

const loginForm = document.querySelector('#login-form');
const loginMessage = document.querySelector('#login-message');
const userMessage = document.querySelector('#user-message');
const userList = document.querySelector('#user-list');

const newUsernameInput = document.querySelector('#new-username');
const newPasswordInput = document.querySelector('#new-password');
const newRoleInput = document.querySelector('#new-role');
const saveUserButton = document.querySelector('#save-user');

const defaultUsers = [
  { username: 'admin', password: 'admin123', role: 'admin' },
  { username: 'caja', password: 'caja123', role: 'empleado' },
];

function normalizeUsername(username) {
  return username.trim().toLowerCase();
}

function getUsers() {
  const savedUsers = window.localStorage.getItem(USERS_KEY);

  if (!savedUsers) {
    window.localStorage.setItem(USERS_KEY, JSON.stringify(defaultUsers));
    return [...defaultUsers];
  }

  try {
    const parsed = JSON.parse(savedUsers);
    if (!Array.isArray(parsed) || !parsed.length) {
      window.localStorage.setItem(USERS_KEY, JSON.stringify(defaultUsers));
      return [...defaultUsers];
    }
    return parsed;
  } catch {
    window.localStorage.setItem(USERS_KEY, JSON.stringify(defaultUsers));
    return [...defaultUsers];
  }
}

function setUsers(users) {
  window.localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function renderUsers() {
  const users = getUsers();

  if (!users.length) {
    userList.className = 'user-list empty-state';
    userList.textContent = 'No hay usuarios registrados todavía.';
    return;
  }

  userList.className = 'user-list';
  userList.innerHTML = users
    .map(
      (user) => `
        <div class="user-row">
          <div>
            <strong>${user.username}</strong>
            <p class="small-text">Rol: ${user.role === 'admin' ? 'Administrador' : 'Empleado / Caja'}</p>
          </div>
          <button class="button button-muted delete-user" data-username="${user.username}" type="button">Eliminar</button>
        </div>
      `,
    )
    .join('');
}

function saveUser() {
  const usernameRaw = newUsernameInput.value;
  const username = normalizeUsername(usernameRaw);
  const password = newPasswordInput.value.trim();
  const role = newRoleInput.value;

  if (!username) {
    userMessage.textContent = 'Escribe un nombre de usuario válido.';
    return;
  }

  if (password.length < 4) {
    userMessage.textContent = 'La contraseña debe tener al menos 4 caracteres.';
    return;
  }

  const users = getUsers();
  const exists = users.some((user) => normalizeUsername(user.username) === username);

  if (exists) {
    userMessage.textContent = 'Ese usuario ya existe. Prueba con otro nombre.';
    return;
  }

  const updatedUsers = [...users, { username, password, role }];
  setUsers(updatedUsers);
  userMessage.textContent = `Usuario ${username} guardado correctamente.`;

  newUsernameInput.value = '';
  newPasswordInput.value = '';
  newRoleInput.value = 'admin';

  renderUsers();
}

function deleteUser(usernameToDelete) {
  const normalized = normalizeUsername(usernameToDelete);
  const users = getUsers();
  const filtered = users.filter((user) => normalizeUsername(user.username) !== normalized);

  if (filtered.length === users.length) {
    return;
  }

  setUsers(filtered);
  userMessage.textContent = `Usuario ${usernameToDelete} eliminado.`;
  renderUsers();
}

loginForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const username = normalizeUsername(document.querySelector('#username').value);
  const password = document.querySelector('#password').value.trim();

  const users = getUsers();
  const account = users.find(
    (user) => normalizeUsername(user.username) === username && user.password === password,
  );

  if (!account) {
    loginMessage.textContent = 'Usuario o contraseña incorrectos.';
    return;
  }

  loginMessage.textContent = `Acceso concedido para ${account.username}. Redirigiendo...`;

  setTimeout(() => {
    window.location.href = account.role === 'admin' ? '../admin/dashboard.html' : '../empleado/caja.html';
  }, 600);
});

saveUserButton.addEventListener('click', saveUser);

userList.addEventListener('click', (event) => {
  const button = event.target.closest('.delete-user');
  if (!button) return;
  deleteUser(button.dataset.username);
});

renderUsers();
