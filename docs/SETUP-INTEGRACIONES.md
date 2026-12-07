# Configuración de integraciones (citas en línea)

Guía para activar en producción: **Supabase** (guarda las citas), **Google Calendar** (agenda de la doctora) y **WhatsApp Cloud API** (avisos). Se puede hacer en este orden; cada pieza funciona de forma independiente. Mientras una pieza no esté configurada, el sitio la **simula** (modo mock) y la cita se muestra como exitosa, pero no se guarda/envía nada real.

> **Importante:** en producción (Vercel `Production`) sin Supabase configurado, el sitio **rechaza** las reservas con error 503 ("unavailable") en lugar de aceptarlas y perderlas; la consulta de horarios sigue funcionando. Configura Supabase **antes** de publicar. Los entornos Preview y local conservan el modo simulado. (Variable opcional `MOCK_MODE_ALLOWED=true` solo para ejecutar `next start` en una computadora local.)

## Costos y tiempos (honestos)

| Pieza | Costo | Tiempo |
|---|---|---|
| Vercel | Plan Hobby gratis (uso personal); Pro ~US$20/mes si el sitio es comercial (los términos del plan gratis lo restringen) | minutos |
| Supabase | Gratis (el proyecto gratuito se pausa tras 1 semana sin uso; Pro US$25/mes evita pausas) | 15 min |
| Google Calendar / Cloud | Gratis | 20 min |
| Meta / WhatsApp Cloud API | Registrar la app y enviar es gratis; Meta cobra por conversación/mensaje de plantilla (en México, un mensaje de utilidad cuesta centavos de dólar; consulta la tarifa vigente en Meta) | Verificación del negocio: de 1 a varios días hábiles. Aprobación de cada plantilla: de minutos a 24 h |

Los precios cambian; confírmalos en las páginas oficiales antes de contratar.

---

## 1. Supabase

1. Entra a https://supabase.com y crea una cuenta. Clic en **New project**. Nombre: `vannia-citas`. Región: la más cercana (por ejemplo East US). Guarda la contraseña de base de datos.
2. Cuando termine de crearse, ve a **SQL Editor > New query**.
3. Abre en el repositorio el archivo `supabase/migrations/20261206000000_bookings.sql`, copia **todo** su contenido, pégalo y presiona **Run**. Debe decir "Success".
4. Ve a **Project Settings > API**. Copia:
   - **Project URL** → variable `SUPABASE_URL`
   - **service_role** (clave secreta, no la `anon`) → variable `SUPABASE_SERVICE_ROLE_KEY`
5. La tabla queda con seguridad activada y sin acceso público; solo el servidor del sitio (con la clave `service_role`) puede leerla. **Nunca compartas esa clave ni la pongas en el navegador.**

La tabla guarda además la fecha de aceptación del aviso de privacidad y su versión.

## 2. Google Calendar

1. Entra a https://console.cloud.google.com con la cuenta de Google de la doctora (o una de administración).
2. Arriba, selector de proyecto > **Proyecto nuevo** > nombre `vannia-citas` > Crear.
3. Menú **APIs y servicios > Biblioteca** > busca **Google Calendar API** > **Habilitar**.
4. **APIs y servicios > Credenciales > Crear credenciales > Cuenta de servicio**. Nombre `agenda-web`. Crear y continuar > (sin roles) > Listo.
5. Abre la cuenta de servicio creada > pestaña **Claves > Agregar clave > Crear clave nueva > JSON**. Se descarga un archivo `.json`. **Es secreto.**
6. Del JSON necesitas dos datos:
   - `client_email` → variable `GOOGLE_SERVICE_ACCOUNT_EMAIL`
   - `private_key` → variable `GOOGLE_PRIVATE_KEY` (cópiala tal cual, entre comillas; los `\n` se quedan escritos como `\n`).
7. Abre https://calendar.google.com como la doctora. En la lista de calendarios (izquierda) pasa el cursor sobre el calendario que usará para citas > **⋮ > Configuración y uso compartido**.
8. En **Compartir con personas o grupos específicos > Agregar personas**, pega el `client_email` y elige el permiso **Hacer cambios en eventos**. Enviar.
9. En la misma pantalla, sección **Integrar el calendario**, copia el **ID del calendario** (normalmente el correo de Gmail) → variable `GOOGLE_CALENDAR_ID`.

Qué hace el sistema: antes de ofrecer un horario consulta si la doctora está ocupada en ese calendario (cualquier evento bloquea el horario), y al confirmar crea un evento con los datos del paciente y recordatorios (24 h y 1 h antes). Si Google falla **al crear el evento**, la cita igual se guarda y el sistema lo registra en los logs. En cambio, si Google falla **al verificar disponibilidad** al momento de reservar, el sitio responde 503 "no disponible" y no acepta la reserva (para no arriesgar una doble reserva con Doctoralia); la consulta de horarios sí sigue mostrándose.

> Limitación: la cuenta de servicio no puede invitar al paciente por correo; el aviso al paciente es por WhatsApp.

## 2.1 Sincronizar Doctoralia con Google Calendar

Decisión del cliente: la agenda de este sitio es la principal y Doctoralia se mantiene como canal secundario. Para evitar dobles reservas, las citas de Doctoralia deben aparecer en el Google Calendar que lee el sitio; así esos horarios se bloquean solos.

> **Verificar en su panel:** los nombres exactos de los menús de Doctoralia (Docplanner) cambian y no pudimos comprobarlos; confírmalos en su panel o con soporte de Doctoralia. Normalmente la opción se llama algo como "Sincronización de calendario" / "Integración con Google Calendar" dentro de la configuración de la agenda.

Opción A (preferida): en el panel de Doctoralia, activar la sincronización hacia **el mismo calendario** que se compartió con la cuenta de servicio (paso 2), es decir, el de `GOOGLE_CALENDAR_ID`. No requiere configuración adicional.

Opción B: si Doctoralia solo puede escribir en otro calendario de Google, comparte ese calendario también con el correo de la cuenta de servicio (permiso **Ver todos los detalles del evento** o **Ver solo disponibilidad**) y agrega su ID en la variable opcional `GOOGLE_CALENDAR_BUSY_IDS` (varios IDs separados por coma). El sitio revisa todos esos calendarios; si alguno no se puede consultar, **no acepta reservas** (503) en lugar de arriesgar una doble reserva.

Sentido contrario (pendiente de verificar): las citas reservadas en este sitio crean un evento en el calendario de la doctora. Si la sincronización de Doctoralia es **bidireccional**, ese evento podría bloquear el horario en Doctoralia automáticamente; si es solo de Doctoralia hacia Google, habrá que **bloquear manualmente** en Doctoralia las citas que lleguen por el sitio. Confirma cuál aplica y, si es manual, la doctora debe hacerlo al recibir el aviso de WhatsApp.

Prueba: crea un evento de prueba en Doctoralia (o directamente en el calendario) y confirma que ese horario desaparece del sitio en pocos minutos.

## 3. Meta Business y WhatsApp Cloud API

### 3.1 Cuenta y app
1. Crea (o usa) un **Portafolio comercial** en https://business.facebook.com (Configuración del negocio).
2. En **Configuración del negocio > Centro de seguridad > Verificación del negocio** completa la verificación (documentos del negocio/persona fiscal). **Puede tardar varios días**; empieza ya. Sin verificar hay límites bajos de mensajes.
3. Entra a https://developers.facebook.com > **Mis apps > Crear app** > tipo **Empresa** (Business) > asócialo a tu portafolio. Agrega el producto **WhatsApp**.

### 3.2 Número de teléfono
4. En **WhatsApp > Configuración de la API** puedes usar un número de prueba (solo envía a hasta 5 destinatarios que registres), pero para producción agrega un **número real** (**Agregar número de teléfono**) y verifícalo por SMS/llamada.
   - El número **no puede estar activo en la app normal de WhatsApp/WhatsApp Business** (hay que migrarlo/eliminar la cuenta) y **no puede ser el mismo** que el de la doctora que recibe los avisos (un número no se envía mensajes a sí mismo). Recomendado: un número nuevo dedicado a la clínica; los avisos llegan al WhatsApp personal de la doctora (`529999915653`).
5. Copia el **Identificador de número de teléfono** (Phone number ID, no el número) → `WHATSAPP_PHONE_NUMBER_ID`.

### 3.3 Token permanente
6. El token temporal de la pantalla caduca en 24 h; no lo uses. En **Configuración del negocio > Usuarios > Usuarios del sistema > Agregar**: nombre `citas-web`, rol **Administrador**.
7. Selecciona el usuario > **Agregar activos** > **Apps** > tu app > permiso **Control total**. Luego también agrega la **cuenta de WhatsApp Business** con control total.
8. **Generar token**: elige tu app, caducidad **Nunca**, y marca los permisos `whatsapp_business_messaging` y `whatsapp_business_management`. Copia el token (solo se muestra una vez) → `WHATSAPP_TOKEN`. **Es secreto.**

### 3.4 Plantillas (texto exacto)
Los avisos fuera de una conversación activa **solo pueden enviarse con plantillas aprobadas**. En **WhatsApp Manager > Plantillas de mensajes > Crear plantilla**:

Plantilla 1
- Categoría: **Utilidad**
- Nombre: `nueva_cita_doctora`
- Idioma: **Español (MEX)** (`es_MX`)
- Cuerpo (exacto):

```
Nueva cita agendada desde el sitio web.

Paciente: {{1}}
Fecha y hora: {{2}}
Motivo: {{3}}
Teléfono: {{4}}
Notas: {{5}}
```
- Ejemplos de variables: {{1}} Ana Pérez · {{2}} martes 8 de diciembre de 2026, 10:00 · {{3}} Valoración · {{4}} +529991234567 · {{5}} Primera consulta

Plantilla 2
- Categoría: **Utilidad**
- Nombre: `confirmacion_cita`
- Idioma: **Español (MEX)** (`es_MX`)
- Cuerpo (exacto):

```
Hola {{1}}, tu cita con la Dra. Vannia Maldonado quedó confirmada para el {{2}} a las {{3}}.

Motivo: {{4}}

Si necesitas cambiar o cancelar tu cita, responde a este mensaje.
```
- Ejemplos: {{1}} Ana · {{2}} martes 8 de diciembre de 2026 · {{3}} 10:00 · {{4}} Valoración

Envía a revisión. Normalmente se aprueban en minutos u horas (hasta 24 h). Si Meta la reclasifica como "Marketing", cuesta más: no agregues promociones al texto. Si cambias el texto o el idioma, actualiza `src/lib/server/whatsapp.ts` (y `WHATSAPP_TEMPLATE_LANG`).

### 3.5 Webhook (opcional por ahora)
Permite recibir estados de entrega y respuestas del paciente (por ejemplo "CANCELAR"; hoy solo se registran en logs).
9. Inventa un texto secreto → `WHATSAPP_VERIFY_TOKEN`.
10. Despliega el sitio (paso 4) y en **WhatsApp > Configuración > Webhook > Editar**: URL `https://TU-DOMINIO/api/whatsapp/webhook`, token de verificación = el texto anterior > Verificar y guardar. Suscríbete al campo `messages`.
11. En **Configuración de la app > Básica** copia la **Clave secreta de la app** → `WHATSAPP_APP_SECRET` (valida que los eventos vienen de Meta).

## 4. Vercel

1. En https://vercel.com importa el repositorio de GitHub (rama de producción).
2. **Settings > Environment Variables**: agrega, para **Production** (y Preview si quieres probar), las variables de `.env.example`:
   `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `GOOGLE_SERVICE_ACCOUNT_EMAIL`, `GOOGLE_PRIVATE_KEY`, `GOOGLE_CALENDAR_ID`, `WHATSAPP_TOKEN`, `WHATSAPP_PHONE_NUMBER_ID`, `WHATSAPP_VERIFY_TOKEN`, `WHATSAPP_APP_SECRET` (y opcionales `DOCTOR_WHATSAPP`, `WHATSAPP_TEMPLATE_LANG`).
3. Pega `GOOGLE_PRIVATE_KEY` completa, incluyendo `-----BEGIN PRIVATE KEY-----` y el final; los `\n` literales son válidos.
4. **Redeploy** (las variables aplican a nuevos despliegues).

## 5. Probar
1. Agenda una cita de prueba en el sitio.
2. Verifica: fila en Supabase (**Table editor > bookings**), evento en Google Calendar, WhatsApp a la doctora y al paciente.
3. Si algo falla, la cita **sí se guarda** y la respuesta indica `calendarAdded` / `whatsappNotified` en `false`. Revisa **Vercel > Logs** buscando `[booking]`. Errores comunes:
   - Calendar `404/403`: el calendario no está compartido con la cuenta de servicio, o el ID es incorrecto.
   - WhatsApp `132001`: plantilla inexistente, no aprobada o idioma distinto.
   - WhatsApp `131030`: con número de prueba, el destinatario no está en la lista permitida.
   - WhatsApp `190`: token vencido/incorrecto.

## 6. Ajustar horarios
Edita `src/lib/server/schedule-config.ts` (los horarios actuales son provisionales, por confirmar con la doctora): horario por día, duración de la consulta (45 min), descanso (15 min), anticipación mínima (12 h), días hacia adelante (60) y fechas bloqueadas. Para bloquear horarios puntuales, basta crear un evento en el Google Calendar de la doctora.
