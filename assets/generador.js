const SECTORES = {
  estetica: { etiqueta: 'estética', servicio: 'tu tratamiento' },
  fisioterapia: { etiqueta: 'fisioterapia', servicio: 'tu sesión' },
  peluqueria: { etiqueta: 'peluquería', servicio: 'tu cita' },
  clinica: { etiqueta: 'clínica', servicio: 'tu cita' },
  otro: { etiqueta: 'negocio con cita', servicio: 'tu cita' }
};

export function generarMensajes(opciones = {}) {
  const sector = SECTORES[opciones.sector] || SECTORES.otro;
  const nombre = (opciones.nombre || '').trim() || 'tu negocio';
  const horario = (opciones.horario || '').trim() || 'nuestro horario habitual';
  const telefono = (opciones.telefono || '').trim();
  const formal = opciones.tono === 'formal';
  const hola = formal ? 'Hola, gracias por contactar con' : '¡Hola! Gracias por escribir a';
  const contacto = telefono ? ` Si es urgente, puedes llamarnos al ${telefono}.` : '';
  const servicio = sector.servicio;

  return [
    {
      id: 'bienvenida',
      titulo: 'Bienvenida',
      texto: `${hola} ${nombre}. Para pedir cita, dinos tu nombre, el servicio que necesitas y qué días y horas te vienen bien. Te confirmamos en cuanto comprobemos el hueco.`
    },
    {
      id: 'fuera-de-horario',
      titulo: 'Fuera de horario',
      texto: `${hola} ${nombre}. Ahora estamos cerrados. Nuestro horario es ${horario}. Déjanos tu nombre, el servicio que necesitas y tu disponibilidad, y te responderemos al abrir para confirmar la cita.${contacto}`
    },
    {
      id: 'solicitud',
      titulo: 'Solicitud de cita',
      texto: `Perfecto, tomamos nota de tu solicitud para ${servicio}. Antes de confirmarla comprobamos la agenda. ¿Te viene bien que te propongamos la primera hora disponible si la que pides está ocupada?`
    },
    {
      id: 'confirmacion',
      titulo: 'Confirmación',
      texto: `Tu cita en ${nombre} queda confirmada. Te esperamos el día y a la hora acordados. Si necesitas cambiarla o cancelarla, avísanos por aquí cuanto antes. ¡Gracias!`
    },
    {
      id: 'recordatorio',
      titulo: 'Recordatorio 24 h',
      texto: `Hola, te recordamos tu cita mañana en ${nombre}. Responde SÍ para confirmar que vienes o CAMBIAR si necesitas otro horario. Gracias.`
    },
    {
      id: 'cancelacion',
      titulo: 'Cancelación / reprogramación',
      texto: `Sin problema, cancelamos tu cita en ${nombre}. Si quieres, dinos qué días te vienen bien y buscamos un nuevo hueco para ${servicio}.`
    },
    {
      id: 'humano',
      titulo: 'Derivación a humano',
      texto: `Gracias por tu mensaje. Esto lo revisa una persona del equipo de ${nombre} en horario de apertura (${horario}) y te responde por aquí. Por favor, no envíes datos de salud por este chat.${contacto}`
    }
  ];
}

export { SECTORES };
