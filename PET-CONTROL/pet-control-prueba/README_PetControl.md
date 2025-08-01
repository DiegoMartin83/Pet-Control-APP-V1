
# Pet Control - Sistema de Gestión Veterinaria 🐾

## Objetivo del Proyecto

Pet Control es una plataforma de gestión clínica veterinaria orientada a simplificar el trabajo de profesionales y personal administrativo en clínicas o consultorios veterinarios.

---

## Perfiles de Usuario

### 👨‍⚕️ Veterinarios
- Ver listado de turnos asignados.
- Dar por finalizados turnos.
- Acceso a historia clínica del paciente.
- Subida de archivos clínicos (radiografías, análisis, etc.).
- Registro de diagnósticos, tratamientos y observaciones.

### 🧑‍💼 Administrativos
- Alta de pacientes y dueños.
- Asignación de turnos a profesionales.
- Modificación de datos personales.
- Acceso limitado a historia clínica (solo para ingreso de información técnica administrativa).

### 👑 Owner (Dueño del sistema)
- Panel general con:
  - Estadísticas generales.
  - Visualización de todos los empleados registrados.
  - Gestión de profesionales (alta/baja/modificación).
  - Posibilidad de consultar historia clínica.
  - Acceso a registros de actividad (auditoría interna).
  - Historial de trabajo de empleados.

---

## Funcionalidades en Desarrollo o Planificadas

- 🗓️ Calendario interactivo para turnos (por día, semana y mes).
- 💵 Gestión de pagos y facturación (por consulta, por paciente).
- 🔐 Control de accesos más detallado por perfil.
- 📦 Backups automáticos semanales.
- 🧾 Exportación de historias clínicas a PDF.
- 📧 Envío automático de recordatorios de turno por mail o WhatsApp.

---

## To-Do / Refactor Checklist

- [ ] Separar lógica de cada componente por feature/module.
- [ ] Organizar mejor servicios (`users.service`, `turnos.service`, etc.).
- [ ] Centralizar estilos globales (evitar duplicación).
- [ ] Revisión completa del router y lazy loading.
- [ ] Reemplazar componentes hardcodeados por formularios dinámicos.
- [ ] Usar ReactiveForms en vez de TemplateForms para mejor escalabilidad.
- [ ] Revisar compatibilidad con Angular >= 16.
- [ ] Crear guards por perfil.

---

## Observaciones

Este proyecto fue iniciado con mucho esfuerzo y tuvo que ser ajustado para una presentación final bajo presión. El objetivo actual es **refactorizar**, **documentar** y **escalar** el sistema.

> Como un auto a fricción: ir hacia atrás para cargar impulso y salir con todo 💥

---

## Créditos

- Desarrollo inicial: Diego Ottaviano
- Asistencia técnica: ChatGPT 🤖
