# ¿Y mi IP? - Extensión de Chrome

## ☕ Apoya el Proyecto

Si te gusta esta extensión y quieres apoyar su desarrollo, puedes invitarme un café:

[![Buy me a coffee](https://img.shields.io/badge/Buy%20me%20a-coffee-orange?style=for-the-badge&logo=buy-me-a-coffee)](https://buy.stripe.com/cNi00igBN2Ki881b756EU00)

Una extensión moderna con estilo tech/hacker para Chrome que muestra tu dirección IP pública de forma rápida y atractiva.

## 🌟 Características

- **Diseño Tech/Hacker**: Interfaz con estilo cyberpunk, colores neón y efectos futuristas
- **IP Pública**: Obtiene tu dirección IP pública real
- **Información Adicional**: Muestra ubicación e ISP cuando está disponible
- **Copiar al Portapapeles**: Copia tu IP con un solo clic
- **Actualización Rápida**: Botón para refrescar la información
- **Efectos Visuales**: Scanlines animados y transiciones tech
- **Buy me a Coffee**: Botón integrado para apoyar al desarrollador
- **Responsive**: Se adapta perfectamente al popup de Chrome

## 📁 Estructura del Proyecto

```
w-my-ip/
├── manifest.json          # Configuración de la extensión
├── popup.html            # Interfaz del popup
├── popup.js              # Lógica de la aplicación
├── styles.css            # Estilos modernos
├── icons/                # Iconos de la extensión
│   ├── icon16.png
│   ├── icon32.png
│   ├── icon48.png
│   └── icon128.png
└── README.md
```

## 🚀 Instalación

1. **Clonar o descargar** este repositorio
2. **Abrir Chrome** y navegar a `chrome://extensions/`
3. **Activar "Modo de desarrollador"** (toggle en la esquina superior derecha)
4. **Hacer clic en "Cargar extensión sin empaquetar"**
5. **Seleccionar** la carpeta `w-my-ip`
6. ¡La extensión estará lista para usar!

## 🔧 Uso

1. Haz clic en el ícono de la extensión en la barra de herramientas
2. La extensión automáticamente obtendrá tu IP pública
3. Puedes copiar la IP haciendo clic en "Copiar IP"
4. Usa "Actualizar" para obtener la IP más reciente

## 🛠️ Tecnologías Utilizadas

- **HTML5**: Estructura semántica
- **CSS3**: Diseño moderno con gradientes y efectos de cristal
- **JavaScript (ES6+)**: Lógica de la aplicación
- **Chrome Extension API**: Integración con Chrome
- **APIs Externas**: 
  - `ipapi.co` - Para IP y información geográfica
  - `ipify.org` - Como respaldo para obtener IP

## 🎨 Características de Diseño

- **Estilo Cyberpunk**: Colores neón (verde #00ff87 y cyan #00ffff) sobre fondo oscuro
- **Tipografía Monospace**: Fuentes de código como Fira Code para look tech
- **Efectos Scanline**: Líneas animadas que simulan monitores CRT
- **Bordes Neón**: Efectos de brillo característicos del estilo hacker
- **Animaciones Tech**: Transiciones futuristas y efectos visuales
- **Responsive**: Adaptado para el tamaño del popup

## 🔒 Permisos

La extensión requiere los siguientes permisos:
- `activeTab`: Para funcionar como extensión de Chrome
- `tabs`: Para abrir el enlace de "Buy me a coffee" en nueva pestaña
- `https://api.ipify.org/*`: Para obtener la IP pública
- `https://ipapi.co/*`: Para obtener información adicional

## 📝 Notas de Desarrollo

- La extensión usa Manifest V3 (la versión más reciente)
- Compatible con las últimas versiones de Chrome
- No almacena datos personales
- Todas las consultas son realizadas de forma segura via HTTPS

## 🤝 Contribuir

¡Las contribuciones son bienvenidas! Si tienes ideas para mejorar la extensión:

1. Fork el proyecto
2. Crea una rama para tu feature
3. Commit tus cambios
4. Push a la rama
5. Abre un Pull Request

Tu apoyo es muy apreciado y me ayuda a seguir creando herramientas útiles como esta.

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Consulta el archivo LICENSE para más detalles.