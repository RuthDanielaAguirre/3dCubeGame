# 🏃‍♂️ Runner 3D Game

¡Un emocionante juego de corredor infinito en 3D construido con Vue.js y Three.js!

![Runner 3D](https://img.shields.io/badge/Game-Runner%203D-blue)
![Vue.js](https://img.shields.io/badge/Vue.js-3.4.0-green)
![Three.js](https://img.shields.io/badge/Three.js-0.160.0-orange)
![License](https://img.shields.io/badge/License-MIT-yellow)

## 🎮 Descripción del Juego

Runner 3D es un juego de corredor infinito donde controlas a un personaje que debe esquivar obstáculos, recolectar monedas y power-ups mientras corre por una pista en constante movimiento. ¡La velocidad aumenta progresivamente para incrementar la dificultad!

## ✨ Características

### 🎯 Mecánicas Básicas
- **Movimiento fluido** entre 3 carriles
- **Sistema de salto** para esquivar obstáculos
- **Velocidad progresiva** que aumenta la dificultad
- **Sistema de colisiones** preciso

### 💎 Sistema de Recolectables
- **🪙 Monedas doradas** - Otorgan 100 puntos cada una
- **❤️ Corazones** - Restauran vida (máximo 3 vidas)
- **⚡ Power-ups** con diferentes efectos:
  - 🚀 **Speed Boost**: Aumenta velocidad temporalmente
  - 🐌 **Slow Trap**: Reduce velocidad (perjudicial)
  - 📏 **Size Boost**: Reduce el tamaño del jugador para esquivar mejor

### 🏆 Sistema de Puntuación
- **Puntuación en tiempo real** basada en distancia recorrida
- **Sistema de monedas** para bonificaciones
- **Top 5 mejores puntuaciones** guardadas en localStorage
- **Sistema de récords personales**

### ❤️ Sistema de Vidas
- **3 vidas** por partida
- **Respawn automático** al perder una vida
- **Invencibilidad temporal** después del respawn
- **Corazones** para recuperar vidas perdidas

## 🛠️ Tecnologías Utilizadas

- **Vue.js 3** - Framework reactivo para la interfaz
- **Three.js** - Motor de gráficos 3D
- **Vite** - Herramienta de desarrollo rápida
- **JavaScript ES6+** - Lógica del juego
- **HTML5 & CSS3** - Estructura y estilos

## 🚀 Instalación y Ejecución

### Prerrequisitos
- Node.js (versión 16 o superior)
- npm o yarn

### Pasos de Instalación

1. **Clonar el repositorio**
   ```bash
   git clone https://github.com/RuthDanielaAguirre/3dCubeGame.git
   cd 3dCubeGame
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Ejecutar en modo desarrollo**
   ```bash
   npm run dev
   ```

4. **Abrir en el navegador**
   ```
   http://localhost:5173
   ```

### Scripts Disponibles

```bash
npm run dev     # Servidor de desarrollo
npm run build   # Construir para producción
npm run preview # Previsualizar build de producción
```

## 🎮 Controles

| Acción | Controles |
|--------|-----------|
| **Mover Izquierda** | ← o A |
| **Mover Derecha** | → o D |
| **Saltar** | Espacio |
| **Reiniciar** | Botón en pantalla |

## 📁 Estructura del Proyecto

```
Runner3D/
├── 📁 components/          # Componentes Vue
│   └── GameHUD.vue        # Interfaz de usuario del juego
├── 📁 composables/         # Lógica reutilizable
│   └── useThreeGame.js    # Motor principal del juego
├── 📁 game/               # Entidades del juego
│   ├── Player.js          # Jugador
│   ├── Obstacle.js        # Obstáculos
│   ├── Coin.js           # Monedas
│   ├── Heart.js          # Corazones de vida
│   └── PowerUps.js       # Power-ups y trampas
├── App.vue               # Componente principal
├── main.js              # Punto de entrada
├── index.html           # HTML base
├── package.json         # Dependencias y scripts
└── vite.config.js       # Configuración de Vite
```

## 🎨 Características Visuales

- **🌃 Entorno nocturno** con niebla atmosférica
- **💡 Iluminación dinámica** con sombras en tiempo real
- **✨ Animaciones fluidas** para todos los objetos
- **🎯 Efectos visuales** de rotación y flotación
- **📱 Diseño responsivo** para diferentes pantallas

## 🏗️ Mejoras Implementadas

1. **✅ Lógica corregida** - Generación proporcional de obstáculos
2. **🪙 Sistema de monedas** - Recolectables con animaciones
3. **💾 Almacenamiento mejorado** - Top 5 puntuaciones en localStorage
4. **❤️ Sistema de vidas** - 3 vidas con recuperación posible
5. **⚡ Power-ups** - Efectos temporales beneficiosos y perjudiciales

## 🎯 Características del Gameplay

- **🏃 Velocidad progresiva**: La dificultad aumenta con el tiempo
- **🎲 Generación aleatoria**: Obstáculos y recolectables aparecen aleatoriamente
- **⏱️ Sistema de tiempo**: Puntuación basada en supervivencia
- **🔄 Reinicio rápido**: Fácil reinicio para volver a jugar

## 🤝 Contribución

¡Las contribuciones son bienvenidas! Si quieres mejorar el juego:

1. Haz fork del proyecto
2. Crea una rama para tu característica (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 🚧 Próximas Mejoras

- [ ] 🎵 Sistema de audio y efectos de sonido
- [ ] 🕺 Personaje 3D animado
- [ ] 🌍 Múltiples entornos/temas
- [ ] 🏅 Sistema de logros
- [ ] 📊 Estadísticas detalladas
- [ ] 🎨 Efectos de partículas

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para más detalles.

## 👨‍💻 Desarrollado por

**Ruth Daniela Aguirre**

---

¡Diviértete jugando Runner 3D! 🎮✨

*Si te gusta el proyecto, no olvides darle una ⭐ en GitHub*