import * as THREE from 'three'
import { ref } from 'vue'
import { createPlayer } from '../game/Player'
import { createObstacle } from '../game/Obstacle'
import { createCoin } from '../game/Coin'
import { createHeart } from '../game/Heart'
import { createSpeedBoost, createSlowTrap, createSizeBoost } from '../game/PowerUps'

export function useThreeGame(canvasRef) {
  // Estado para Vue (HUD)
  const score = ref(0)
  const best = ref(getBestScore())
  const speed = ref(7) // unidades/segundo
  const lives = ref(3)
  const isGameOver = ref(false)

  // Sistema de invencibilidad
  let isInvincible = false
  let invincibilityTimer = 0
  const INVINCIBILITY_DURATION = 2 // 2 segundos de invencibilidad

  // Three.js
  let scene, camera, renderer
  let animationId = null
  let clock = null

  // Entidades
  let player = null
  const obstacles = []
  const coins = []
  const hearts = []
  const powerUps = []

  // Suelo/pista
  let ground = null

  // Input
  const keys = new Set()

  // Timers de spawn
  let obstacleTimer = 0
  let coinTimer = 0
  let heartTimer = 0
  let powerUpTimer = 0

  // Efectos activos
  const activeEffects = new Map()

  // Config juego
  const LANES = [-2, 0, 2]
  const SPAWN_Z = -35
  const DESPAWN_Z = 10
  const PLAYER_Z = 0

  // Física simple salto
  const GRAVITY = -20
  const JUMP_V = 9.5

  // Colisiones
  const playerBox = new THREE.Box3()
  const tempBox = new THREE.Box3()

  // Sistema de puntuaciones
  function getBestScore() {
    const scores = JSON.parse(localStorage.getItem('highScores') || '[]')
    return scores.length > 0 ? scores[0] : 0
  }

  function saveScore(newScore) {
    const scores = JSON.parse(localStorage.getItem('highScores') || '[]')
    scores.push(newScore)
    scores.sort((a, b) => b - a) // Ordenar descendente
    scores.splice(5) // Mantener solo top 5
    localStorage.setItem('highScores', JSON.stringify(scores))
    return scores[0] // Devolver la nueva mejor puntuación
  }

  function initThree() {
    scene = new THREE.Scene()
    scene.background = new THREE.Color(0x101018)
    scene.fog = new THREE.Fog(0x101018, 12, 55)

    const w = window.innerWidth
    const h = window.innerHeight

    camera = new THREE.PerspectiveCamera(70, w / h, 0.1, 200)
    camera.position.set(0, 4.2, 8)
    camera.lookAt(0, 1, -6)

    renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.value,
      antialias: true
    })
    renderer.setSize(w, h)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.shadowMap.enabled = true

    // Luces
    scene.add(new THREE.AmbientLight(0xffffff, 0.55))

    const dir = new THREE.DirectionalLight(0xffffff, 1.1)
    dir.position.set(6, 10, 6)
    dir.castShadow = true
    dir.shadow.mapSize.width = 1024
    dir.shadow.mapSize.height = 1024
    scene.add(dir)

    // Suelo / pista
    const groundGeo = new THREE.BoxGeometry(8, 0.3, 80)
    const groundMat = new THREE.MeshStandardMaterial({ color: 0x2a2a3a, roughness: 0.9 })
    ground = new THREE.Mesh(groundGeo, groundMat)
    ground.position.set(0, -0.15, -20)
    ground.receiveShadow = true
    scene.add(ground)

    // Líneas laterales (visual)
    const railGeo = new THREE.BoxGeometry(0.15, 0.4, 80)
    const railMat = new THREE.MeshStandardMaterial({ color: 0x5a5aff, roughness: 0.6 })
    const leftRail = new THREE.Mesh(railGeo, railMat)
    const rightRail = new THREE.Mesh(railGeo, railMat)
    leftRail.position.set(-4, 0.1, -20)
    rightRail.position.set(4, 0.1, -20)
    leftRail.receiveShadow = true
    rightRail.receiveShadow = true
    scene.add(leftRail, rightRail)

    // Jugador
    player = createPlayer()
    player.castShadow = true
    player.position.z = PLAYER_Z
    scene.add(player)

    clock = new THREE.Clock()

    // Eventos
    window.addEventListener('resize', onResize)
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)
  }

  function onResize() {
    if (!renderer || !camera) return
    const w = window.innerWidth
    const h = window.innerHeight
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    renderer.setSize(w, h)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  }

  function onKeyDown(e) {
    keys.add(e.code)

    if (e.code === 'ArrowLeft' || e.code === 'KeyA') moveLane(-1)
    if (e.code === 'ArrowRight' || e.code === 'KeyD') moveLane(1)
    if (e.code === 'Space') jump()
  }

  function onKeyUp(e) {
    keys.delete(e.code)
  }

  function moveLane(dir) {
    if (!player || isGameOver.value) return
    const currentX = player.userData.targetX
    const laneIndex = LANES.indexOf(currentX)
    const nextIndex = THREE.MathUtils.clamp(laneIndex + dir, 0, LANES.length - 1)
    player.userData.targetX = LANES[nextIndex]
  }

  function jump() {
    if (!player || isGameOver.value) return
    if (player.userData.isJumping) return
    player.userData.isJumping = true
    player.userData.vy = JUMP_V
  }

  function spawnObstacle() {
    const o = createObstacle()
    o.castShadow = true
    o.position.z = SPAWN_Z
    o.position.x = LANES[Math.floor(Math.random() * LANES.length)]
    o.position.y = 0.45
    obstacles.push(o)
    scene.add(o)
  }

  function spawnCoin() {
    const c = createCoin()
    c.castShadow = true
    c.position.z = SPAWN_Z
    c.position.x = LANES[Math.floor(Math.random() * LANES.length)]
    coins.push(c)
    scene.add(c)
  }

  function spawnHeart() {
    const h = createHeart()
    h.castShadow = true
    h.position.z = SPAWN_Z
    h.position.x = LANES[Math.floor(Math.random() * LANES.length)]
    hearts.push(h)
    scene.add(h)
  }

  function spawnPowerUp() {
    const powerUpTypes = [createSpeedBoost, createSlowTrap, createSizeBoost]
    const randomType = powerUpTypes[Math.floor(Math.random() * powerUpTypes.length)]
    
    const p = randomType()
    p.castShadow = true
    p.position.z = SPAWN_Z
    p.position.x = LANES[Math.floor(Math.random() * LANES.length)]
    powerUps.push(p)
    scene.add(p)
  }

  function applyPowerUpEffect(powerUp) {
    const effect = powerUp.userData.effect
    const duration = powerUp.userData.duration
    
    switch (effect) {
      case 'speed':
        speed.value *= 1.5
        activeEffects.set('speed', Date.now() + duration)
        break
      case 'slow':
        speed.value *= 0.5
        activeEffects.set('slow', Date.now() + duration)
        break
      case 'size':
        player.scale.setScalar(0.6) // Más pequeño para esquivar mejor
        activeEffects.set('size', Date.now() + duration)
        break
    }
  }

  function updatePowerUpEffects() {
    const now = Date.now()
    
    for (const [effect, endTime] of activeEffects) {
      if (now >= endTime) {
        // Restaurar efecto
        switch (effect) {
          case 'speed':
          case 'slow':
            // El speed se ajusta automáticamente en updateWorld
            break
          case 'size':
            player.scale.setScalar(1)
            break
        }
        activeEffects.delete(effect)
      }
    }
  }


  function updatePlayer(dt) {
    // Suavizado lateral hacia el carril objetivo
    const targetX = player.userData.targetX
    player.position.x = THREE.MathUtils.damp(player.position.x, targetX, 12, dt)

    // Salto simple
    if (player.userData.isJumping) {
      player.userData.vy += GRAVITY * dt
      player.position.y += player.userData.vy * dt

      if (player.position.y <= player.userData.groundY) {
        player.position.y = player.userData.groundY
        player.userData.isJumping = false
        player.userData.vy = 0
      }
    }

    // Manejar invencibilidad
    if (isInvincible) {
      invincibilityTimer -= dt
      if (invincibilityTimer <= 0) {
        isInvincible = false
        // Restaurar opacidad del jugador
        if (player.material) {
          player.material.opacity = 1.0
        }
      } else {
        // Efecto de parpadeo
        const flickerSpeed = 10
        player.material.opacity = Math.abs(Math.sin(Date.now() * 0.01 * flickerSpeed)) * 0.5 + 0.3
      }
    }
  }

  function updateWorld(dt) {
    // Aumenta dificultad progresiva
    speed.value = Math.min(50, speed.value + dt * 0.25)

    // Spawn con timers proporcional a la velocidad
    obstacleTimer += dt
    coinTimer += dt
    heartTimer += dt
    powerUpTimer += dt

    // Frecuencia más alta con mayor velocidad
    const spawnFrequency = Math.max(0.4, 1.2 - (speed.value / 35))
    
    if (obstacleTimer >= spawnFrequency) {
      obstacleTimer = 0
      spawnObstacle()
    }

    // Spawn monedas menos frecuente
    if (coinTimer >= spawnFrequency * 1.5) {
      coinTimer = 0
      spawnCoin()
    }

    // Spawn corazones muy raro
    if (heartTimer >= spawnFrequency * 8 && lives.value < 3) {
      heartTimer = 0
      spawnHeart()
    }

    // Spawn PowerUps ocasionalmente
    if (powerUpTimer >= spawnFrequency * 6) {
      powerUpTimer = 0
      spawnPowerUp()
    }

    // Mover obstáculos/monedas hacia el jugador
    const dz = speed.value * dt

    for (let i = obstacles.length - 1; i >= 0; i--) {
      const o = obstacles[i]
      o.position.z += dz
      if (o.position.z > DESPAWN_Z) {
        scene.remove(o)
        obstacles.splice(i, 1)
      }
    }

    // Actualizar monedas
    for (let i = coins.length - 1; i >= 0; i--) {
      const c = coins[i]
      c.position.z += dz
      
      // Animación de rotación y bobbing
      c.rotation.y += c.userData.rotationSpeed * dt
      c.position.y = c.userData.baseY + Math.sin(Date.now() * 0.005 * c.userData.bobSpeed) * c.userData.bobAmplitude
      
      if (c.position.z > DESPAWN_Z) {
        scene.remove(c)
        coins.splice(i, 1)
      }
    }

    // Actualizar corazones
    for (let i = hearts.length - 1; i >= 0; i--) {
      const h = hearts[i]
      h.position.z += dz
      
      // Animación de rotación y bobbing
      h.rotation.y += h.userData.rotationSpeed * dt
      h.position.y = h.userData.baseY + Math.sin(Date.now() * 0.005 * h.userData.bobSpeed) * h.userData.bobAmplitude
      
      if (h.position.z > DESPAWN_Z) {
        scene.remove(h)
        hearts.splice(i, 1)
      }
    }

    // Actualizar PowerUps
    for (let i = powerUps.length - 1; i >= 0; i--) {
      const p = powerUps[i]
      p.position.z += dz
      
      // Animación de rotación y bobbing
      p.rotation.y += p.userData.rotationSpeed * dt
      p.position.y = p.userData.baseY + Math.sin(Date.now() * 0.005 * p.userData.bobSpeed) * p.userData.bobAmplitude
      
      if (p.position.z > DESPAWN_Z) {
        scene.remove(p)
        powerUps.splice(i, 1)
      }
    }

    // “Efecto movimiento” del suelo (opcional sencillo): moverlo y reciclar
    ground.position.z += dz
    if (ground.position.z > 0) ground.position.z = -20
  }

  function checkCollisions() {
    // Caja del jugador
    playerBox.setFromObject(player)

    // Obstáculos - solo verificar si no es invencible
    if (!isInvincible) {
      for (let i = 0; i < obstacles.length; i++) {
        tempBox.setFromObject(obstacles[i])
        if (playerBox.intersectsBox(tempBox)) {
          loseLife()
          return
        }
      }
    }

    // Monedas
    for (let i = coins.length - 1; i >= 0; i--) {
      tempBox.setFromObject(coins[i])
      if (playerBox.intersectsBox(tempBox)) {
        // Recoger moneda
        scene.remove(coins[i])
        coins.splice(i, 1)
        score.value += 100 // Bonus por moneda
      }
    }

    // Corazones
    for (let i = hearts.length - 1; i >= 0; i--) {
      tempBox.setFromObject(hearts[i])
      if (playerBox.intersectsBox(tempBox)) {
        // Recoger corazón
        scene.remove(hearts[i])
        hearts.splice(i, 1)
        lives.value = Math.min(3, lives.value + 1) // Máximo 3 vidas
      }
    }

    // PowerUps
    for (let i = powerUps.length - 1; i >= 0; i--) {
      tempBox.setFromObject(powerUps[i])
      if (playerBox.intersectsBox(tempBox)) {
        // Aplicar efecto del PowerUp
        applyPowerUpEffect(powerUps[i])
        scene.remove(powerUps[i])
        powerUps.splice(i, 1)
      }
    }
  }

  function loseLife() {
    lives.value--
    
    if (lives.value <= 0) {
      gameOver()
    } else {
      // Activar invencibilidad temporal
      isInvincible = true
      invincibilityTimer = INVINCIBILITY_DURATION
      
      // Efecto visual de parpadeo
      if (player.material) {
        player.material.transparent = true
        player.material.opacity = 0.5
      }
      
      // Resetear posición del jugador
      player.position.set(0, 0.45, PLAYER_Z)
      player.userData.targetX = 0
      player.userData.isJumping = false
      player.userData.vy = 0
    }
  }

  function loseLife() {
    lives.value--
    
    if (lives.value <= 0) {
      gameOver()
    } else {
      // Activar invencibilidad temporal
      isInvincible = true
      invincibilityTimer = INVINCIBILITY_DURATION
      
      // Efecto visual de parpadeo
      if (player.material) {
        player.material.transparent = true
        player.material.opacity = 0.5
      }
      
      // Resetear posición del jugador
      player.position.set(0, 0.45, PLAYER_Z)
      player.userData.targetX = 0
      player.userData.isJumping = false
      player.userData.vy = 0
    }
  }

  function gameOver() {
    isGameOver.value = true
    const newBest = saveScore(score.value)
    best.value = newBest
  }

  function updateScore(dt) {
    // Score por tiempo (además de monedas)
    score.value += Math.floor(dt * 10)
  }

  function animate() {
    animationId = requestAnimationFrame(animate)

    const dt = clock.getDelta()

    if (!isGameOver.value) {
      updatePlayer(dt)
      updateWorld(dt)
      checkCollisions()
      updateScore(dt)
      updatePowerUpEffects()
    }

    renderer.render(scene, camera)
  }

  function clearEntities() {
    for (const o of obstacles) scene.remove(o)
    obstacles.length = 0
    for (const c of coins) scene.remove(c)
    coins.length = 0
    for (const h of hearts) scene.remove(h)
    hearts.length = 0
    for (const p of powerUps) scene.remove(p)
    powerUps.length = 0
  }

  function resetGame() {
    score.value = 0
    speed.value = 7
    lives.value = 3
    isGameOver.value = false

    // Reset invencibilidad
    isInvincible = false
    invincibilityTimer = 0

    clearEntities()

    // Limpiar efectos activos
    activeEffects.clear()

    // Reset jugador
    player.position.set(0, 0.45, PLAYER_Z)
    player.userData.targetX = 0
    player.userData.isJumping = false
    player.userData.vy = 0
    player.scale.setScalar(1) // Resetear tamaño
    
    // Restaurar opacidad del jugador
    if (player.material) {
      player.material.opacity = 1.0
      player.material.transparent = false
    }

    // Reset suelo
    ground.position.z = -20

    obstacleTimer = 0
    coinTimer = 0
    heartTimer = 0
    powerUpTimer = 0
  }

  function start() {
    initThree()
    resetGame()
    animate()
  }

  function stop() {
    if (animationId) cancelAnimationFrame(animationId)
    animationId = null

    window.removeEventListener('resize', onResize)
    window.removeEventListener('keydown', onKeyDown)
    window.removeEventListener('keyup', onKeyUp)

    // Limpieza básica
    if (renderer) {
      renderer.dispose()
      renderer = null
    }
    scene = null
    camera = null
  }

  function restart() {
    resetGame()
  }

  return {
    start,
    stop,
    restart,
    score,
    best,
    speed,
    lives,
    isGameOver
  }
}