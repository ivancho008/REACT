# Proyecto: Navbar Responsiva con React y Tailwind


##  ¿De qué se trata?
La idea fue crear una aplicación sencilla en **React** donde la parte principal es una **barra de navegación (Navbar)**.  
Lo que quería lograr es que esta barra funcionara bien tanto en pantallas grandes como en celulares.  

En pantallas grandes se ven los enlaces normales (Inicio, Servicios, Contacto), pero en pantallas pequeñas aparece un **botón hamburguesa (☰)** que al tocarlo se convierte en una **X (✕)** y despliega el menú.  


##  ¿Qué hice paso a paso?
1. **Empecé con React y Vite** para tener la estructura básica de la app.  
2. **Agregué TailwindCSS**, que es la librería que uso para dar estilo con clases rápidas en el mismo HTML/JSX.  
3. Creé un archivo `Navbar.jsx` donde puse todo lo relacionado con la barra de navegación.  
   - Coloqué el logo a la izquierda con el texto **"Mi App"**.  
   - Agregué los enlaces principales.  
   - Usé un estado con `useState` para poder abrir/cerrar el menú en móviles.  
4. En `App.jsx` importé el Navbar y agregué un título de bienvenida y un párrafo, para simular el contenido principal.  
5. En `main.jsx` monté todo dentro del `root` de React, que es la base de la app.  
6. Configuré Tailwind (`tailwind.config.js`) para que revise mis archivos `.jsx` y genere las clases que realmente uso.  
7. Dejé algunos estilos extra en `app.css` (que vienen de la plantilla inicial) y el `index.css` que solo importa Tailwind.  

---

## Estilos y diseño
- El Navbar tiene un fondo **azul indigo (`bg-indigo-600`)**.  
- El texto es **blanco** y los enlaces tienen un efecto **hover** que los subraya o cambia de color.  
- El menú se acomoda con las clases **responsivas de Tailwind** (`sm:flex`, `sm:hidden`, etc.).  

---

##  Archivos principales
- `main.jsx` → punto de entrada de la app.  
- `App.jsx` → componente principal donde llamo al Navbar y pongo el contenido base.  
- `Navbar.jsx` → aquí está toda la lógica del menú responsivo.  
- `index.css` → importa las utilidades de Tailwind.  
- `app.css` → estilos adicionales.  
- `tailwind.config.js` → configuración de Tailwind.  
- `package.json` → dependencias y scripts para correr el proyecto.  

---

## Que aprendí?
Con este proyecto entendí mejor cómo:  
- Hacer que un menú se adapte a diferentes tamaños de pantalla.  
- Usar `useState` en React para manejar cosas dinámicas (abrir y cerrar un menú).  
- Aplicar estilos rápidos y responsivos con Tailwind.  

---

## ¿Cómo correrlo?
1. Clonar el repo.  
2. entrar al proyecto cd mi-navbar-app
2. Instalar dependencias:  
   npm install
3. correr: npm run dev