// ==== Asistente IA ====
window.onload = () => {
  const assistant = document.getElementById('assistant-text');
  const message = "👋 Hola, bienvenido al portafolio de LINNOS. Espero que disfrutes tu experiencia visual.";
  let index = 0;

  function type() {
    if (index < message.length) {
      assistant.innerHTML += message.charAt(index);
      index++;
      setTimeout(type, 50);
    }
  }
  type();
};
