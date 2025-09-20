function login() {
  const user = document.getElementById('username').value;
  const pass = document.getElementById('password').value;

  const validUser = "thomas";
  const validPass = "1234";

  if (user === validUser && pass === validPass) {
    document.getElementById('loginModal').style.display = 'none';
    document.getElementById('fondoNegro').style.display = 'none';

    document.getElementById('contenidoPagina').style.display = 'block';
  } else {
    alert("Usuario o contraseña incorrectos");
  }
}




