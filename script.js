// login form handling & demo buttons
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('loginForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const username = document.getElementById('username').value.trim();
      const password = document.getElementById('password').value.trim();
      const role = document.getElementById('role').value;

      if (!username || !password || !role) {
        alert('Please fill in all fields and select a role.');
        return;
      }

      // simple demo validation — in real app replace with API call
      localStorage.setItem('username', username);
      localStorage.setItem('role', role);

      if (role === 'admin') window.location.href = 'admin.html';
      else if (role === 'teacher') window.location.href = 'teacher.html';
      else window.location.href = 'student.html';
    });

    // password toggle
    const toggle = document.getElementById('togglePw');
    if (toggle) {
      const pw = document.getElementById('password');
      toggle.addEventListener('click', () => {
        if (pw.type === 'password') pw.type = 'text';
        else pw.type = 'password';
      });
    }
  }
});

// demo login function exposed globally
function demoLogin(role) {
  // demo username assigned by role
  const demoUser = role + '_demo';
  localStorage.setItem('username', demoUser);
  localStorage.setItem('role', role);

  if (role === 'admin') window.location.href = 'admin.html';
  else if (role === 'teacher') window.location.href = 'teacher.html';
  else window.location.href = 'student.html';
}
