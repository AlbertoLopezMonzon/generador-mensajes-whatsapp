import test from 'node:test';
import assert from 'node:assert/strict';
import { generarMensajes } from '../assets/generador.js';

test('genera los siete mensajes esenciales', () => {
  const mensajes = generarMensajes({ sector: 'estetica', nombre: 'Estudio Alba', horario: 'L-V 10:00-19:00' });
  assert.equal(mensajes.length, 7);
  assert.deepEqual(mensajes.map((m) => m.id), ['bienvenida', 'fuera-de-horario', 'solicitud', 'confirmacion', 'recordatorio', 'cancelacion', 'humano']);
  assert.match(mensajes[0].texto, /Estudio Alba/);
  assert.match(mensajes[1].texto, /L-V 10:00-19:00/);
});

test('usa valores seguros por defecto sin datos personales', () => {
  const mensajes = generarMensajes();
  assert.ok(mensajes.every((m) => m.texto.length > 40));
  assert.match(mensajes[6].texto, /no envíes datos de salud/i);
});

test('incluye teléfono solo si el usuario lo escribe', () => {
  const sin = generarMensajes({ nombre: 'Clínica Ejemplo' });
  const con = generarMensajes({ nombre: 'Clínica Ejemplo', telefono: '600 000 000' });
  assert.doesNotMatch(sin[1].texto, /600 000 000/);
  assert.match(con[1].texto, /600 000 000/);
});

test('adapta sector y tono formal', () => {
  const mensajes = generarMensajes({ sector: 'fisioterapia', nombre: 'Fisio Ejemplo', tono: 'formal' });
  assert.match(mensajes[0].texto, /^Hola, gracias por contactar con Fisio Ejemplo/);
  assert.match(mensajes[2].texto, /tu sesión/);
});

test('sector desconocido cae en otro', () => {
  const mensajes = generarMensajes({ sector: 'inventado', nombre: 'Taller Ejemplo' });
  assert.match(mensajes[2].texto, /tu cita/);
});
