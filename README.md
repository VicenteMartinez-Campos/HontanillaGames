## 📁 Estructura del Proyecto

El proyecto está organizado mediante un flujo de trabajo modular utilizando **Sass (SCSS)** y un conjunto de páginas HTML estáticas:

```text
/
|--- index.html           # Página de bienvenida
|--- apodo.html           # Formulario de registro de apodo
|--- lobby.html           # Menú principal con perfil, bonus y minijuegos
|--- tienda.html          # Tienda de equipamiento
|--- personaje.html       # Vista de gestión del personaje e inventario
|--- configuracion.html   # Ajustes de usuario y cierre de sesión
|--- diseno/
│---|--- scss/            # Archivos parciales de Sass (_variables, _botones, etc.)
│---|--- css/             # CSS compilado (estilos.css)
│---|--- img/             # Capturas de validación, Logo y foto de perfil
|--- CREDITOS.md          # Autoría y recursos utilizados

## Comparativa de Enfoques de Diseño (CSS vs Tailwind)
### ¿Qué ha sido más rápido?
- Tailwind, por permitir maquetar directamente en el HTML sin escribir estilos adicionales.
### ¿Qué HTML se lee mejor?
- El CSS, gracias al uso de clases semánticas limpias frente a las largas cadenas de clases utilitarias de Tailwind.
### ¿Qué haríais si hubiera que cambiar el color principal en todas las pantallas?
- Bastaría con modificar el :root para actualizar toda la aplicación de forma automática.

## 🔍 Validación W3C

![Validación CSS W3C](diseno/img/validacion.png)
