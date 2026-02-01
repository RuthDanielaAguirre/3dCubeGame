import * as THREE from 'three'

export function createSpeedBoost() {
  // Crear un power-up de velocidad con forma de rayo
  const group = new THREE.Group()
  
  const material = new THREE.MeshStandardMaterial({ 
    color: 0x00ffff,
    metalness: 0.5, 
    roughness: 0.2,
    emissive: 0x004455,
    emissiveIntensity: 0.3
  })
  
  // Cuerpo principal del rayo
  const mainBody = new THREE.Mesh(
    new THREE.BoxGeometry(0.1, 0.6, 0.1),
    material
  )
  mainBody.position.y = 0.1
  
  // Puntas del rayo
  const topSpike = new THREE.Mesh(
    new THREE.ConeGeometry(0.15, 0.3, 4),
    material
  )
  topSpike.position.y = 0.5
  
  const bottomSpike = new THREE.Mesh(
    new THREE.ConeGeometry(0.15, 0.3, 4),
    material
  )
  bottomSpike.position.y = -0.2
  bottomSpike.rotation.z = Math.PI
  
  group.add(mainBody, topSpike, bottomSpike)
  group.position.y = 1.2
  
  group.userData = {
    type: 'speedBoost',
    rotationSpeed: 4,
    bobSpeed: 5,
    bobAmplitude: 0.2,
    baseY: 1.2,
    effect: 'speed',
    duration: 5000 // 5 segundos
  }
  
  return group
}

export function createSlowTrap() {
  // Crear una trampa que reduce la velocidad
  const group = new THREE.Group()
  
  const material = new THREE.MeshStandardMaterial({ 
    color: 0x800080,
    metalness: 0.3, 
    roughness: 0.7,
    emissive: 0x220022,
    emissiveIntensity: 0.2
  })
  
  // Base de la trampa
  const base = new THREE.Mesh(
    new THREE.CylinderGeometry(0.3, 0.4, 0.1, 8),
    material
  )
  
  // Espinas
  for (let i = 0; i < 6; i++) {
    const spike = new THREE.Mesh(
      new THREE.ConeGeometry(0.05, 0.3, 4),
      material
    )
    const angle = (i / 6) * Math.PI * 2
    spike.position.x = Math.cos(angle) * 0.25
    spike.position.z = Math.sin(angle) * 0.25
    spike.position.y = 0.15
    group.add(spike)
  }
  
  group.add(base)
  group.position.y = 1.0
  
  group.userData = {
    type: 'slowTrap',
    rotationSpeed: -2,
    bobSpeed: 3,
    bobAmplitude: 0.1,
    baseY: 1.0,
    effect: 'slow',
    duration: 3000 // 3 segundos
  }
  
  return group
}

export function createSizeBoost() {
  // Crear un power-up que hace más grande al jugador
  const group = new THREE.Group()
  
  const material = new THREE.MeshStandardMaterial({ 
    color: 0xff6600,
    metalness: 0.4, 
    roughness: 0.3,
    emissive: 0x442200,
    emissiveIntensity: 0.2
  })
  
  // Estrella de múltiples puntas
  const starPoints = 8
  for (let i = 0; i < starPoints; i++) {
    const spike = new THREE.Mesh(
      new THREE.ConeGeometry(0.08, 0.4, 4),
      material
    )
    const angle = (i / starPoints) * Math.PI * 2
    spike.position.x = Math.cos(angle) * 0.2
    spike.position.z = Math.sin(angle) * 0.2
    spike.rotation.z = angle + Math.PI/2
    group.add(spike)
  }
  
  group.position.y = 1.1
  
  group.userData = {
    type: 'sizeBoost',
    rotationSpeed: 3,
    bobSpeed: 4,
    bobAmplitude: 0.15,
    baseY: 1.1,
    effect: 'size',
    duration: 4000 // 4 segundos
  }
  
  return group
}