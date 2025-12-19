// login-test.js
fetch("http://localhost:5000/api/login", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    email: "admin@comunidad.com",
    password: "admin123"
  })
})
  .then(res => res.text()) // usamos .text() por si no es JSON
  .then(console.log)
  .catch(console.error);
