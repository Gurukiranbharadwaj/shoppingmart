const baseURL = 'http://localhost:8000';

function login() {
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;

  fetch(`http://localhost:8000/employee/auth`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  })
    .then(async res => {
      const text = await res.text();
      console.log("Login response:", text);

      if (res.ok && text.startsWith("ey")) { 
        localStorage.setItem('jwtToken', text); 
        window.location.href = 'dashboard.html';
      } else {
        document.getElementById('msg').innerText = 'Invalid credentials!';
      }
    })
    .catch(err => {
      document.getElementById('msg').innerText = 'Login failed!';
      console.error(err);
    });
}




function register() {
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;

  fetch(`http://localhost:8000/employee/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, password })
  })
    .then(res => {
      if (res.ok) {
        alert('Registered successfully! Please login.');
        window.location.href = 'login.html';
      } else {
        document.getElementById('msg').innerText = 'Registration failed!';
      }
    })
    .catch(err => {
      document.getElementById('msg').innerText = 'Error occurred!';
      console.error(err);
    });
}



function logout() {
  localStorage.removeItem('jwtToken');
  window.location.href = 'index.html';
}