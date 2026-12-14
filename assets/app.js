import { generarMensajes } from './generador.js';

const form = document.querySelector('#formulario');
const resultados = document.querySelector('#resultados');
const estado = document.querySelector('#estado');

function leerOpciones() {
  return {
    sector: document.querySelector('#sector').value,
    nombre: document.querySelector('#nombre').value,
    horario: document.querySelector('#horario').value,
    telefono: document.querySelector('#telefono').value,
    tono: document.querySelector('#tono').value
  };
}

async function copiar(texto, boton) {
  try {
    await navigator.clipboard.writeText(texto);
    estado.textContent = 'Mensaje copiado.';
    if (boton) { const antes = boton.textContent; boton.textContent = 'Copiado ✓'; setTimeout(() => { boton.textContent = antes; }, 1600); }
  } catch {
    estado.textContent = 'No se pudo copiar automáticamente; selecciona el texto y cópialo manualmente.';
  }
}

function renderizar() {
  const mensajes = generarMensajes(leerOpciones());
  resultados.innerHTML = '';
  for (const mensaje of mensajes) {
    const tarjeta = document.createElement('article');
    tarjeta.className = 'mensaje';
    const titulo = document.createElement('h3');
    titulo.textContent = mensaje.titulo;
    const texto = document.createElement('p');
    texto.textContent = mensaje.texto;
    const boton = document.createElement('button');
    boton.type = 'button';
    boton.textContent = 'Copiar mensaje';
    boton.addEventListener('click', () => copiar(mensaje.texto, boton));
    tarjeta.append(titulo, texto, boton);
    resultados.append(tarjeta);
  }
  const todos = document.createElement('button');
  todos.type = 'button';
  todos.className = 'primario';
  todos.textContent = 'Copiar todos los mensajes';
  todos.addEventListener('click', () => copiar(mensajes.map((m) => `${m.titulo}:\n${m.texto}`).join('\n\n'), todos));
  resultados.append(todos);
}

form.addEventListener('submit', (evento) => { evento.preventDefault(); renderizar(); estado.textContent = 'Mensajes generados.'; });
form.addEventListener('input', renderizar);
renderizar();
