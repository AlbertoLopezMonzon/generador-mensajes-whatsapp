# Generador de mensajes de WhatsApp para negocios con cita

![Portada del proyecto](assets/portada.svg)

Herramienta web gratuita para generar mensajes claros de WhatsApp para negocios que trabajan con cita previa: estética, fisioterapia, peluquería, clínicas y otros servicios con agenda.

**Demo prevista:** https://albertolopezmonzon.github.io/generador-mensajes-whatsapp/

## Qué genera

- Bienvenida
- Fuera de horario
- Solicitud de cita
- Confirmación
- Recordatorio 24 h
- Cancelación / reprogramación
- Derivación a una persona

Puedes elegir tipo de negocio, nombre, horario, teléfono opcional y tono cercano o formal. Cada mensaje se puede copiar por separado o todos juntos.

## Privacidad y uso responsable

- Sin backend, sin registro, sin analítica y sin almacenamiento.
- Los datos que escribes se usan solo en tu navegador para componer los textos.
- Pide datos mínimos para reservar: nombre, servicio, día y hora.
- No pidas datos de salud por chat.
- Para recordatorios y mensajes fuera de la ventana de 24 h, usa consentimiento previo (opt-in) y plantillas aprobadas por Meta mediante la plataforma oficial o un proveedor aprobado.

Es una herramienta educativa con ejemplos ficticios. No está conectada a WhatsApp, no envía mensajes reales y no garantiza más citas ni menos ausencias.

## Proyectos relacionados

- [Mini-guía gratuita](https://albertolopezmonzon.github.io/reservas-whatsapp/guia.html)
- [Kit Reservas WhatsApp](https://albertolopezmonzon.github.io/reservas-whatsapp/kit.html)
- [Calculadora de citas perdidas](https://albertolopezmonzon.github.io/calculadora-citas-perdidas/)
- [Demo de reservas](https://albertolopezmonzon.github.io/reservas-whatsapp/)

## Ejecutar en local

Abre `index.html` en el navegador o sirve la carpeta con cualquier servidor estático. No necesita instalación.

## Pruebas

```sh
node --test tests/generador.test.mjs
```

## Tecnologías

HTML · CSS · JavaScript

## Licencia

MIT. Consulta [LICENSE](LICENSE).
