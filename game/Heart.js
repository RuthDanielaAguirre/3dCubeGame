import * as THREE from 'three'

export function createHeart() {
  // Crear un corazón usando geometrías básicas
  const heartGroup = new THREE.Group()
  
  // Crear la forma del corazón usando esferas y un cubo
  const heartMaterial = new THREE.MeshStandardMaterial({ 
    color: 0xff69b4,
    metalness: 0.2, 
    roughness: 0.3,
    emissive: 0x440022,
    emissiveIntensity: 0.1
  })
  
  // Parte superior izquierda del corazón
  const leftSphere = new THREE.Mesh(
    new THREE.SphereGeometry(0.2, 8, 8),
    heartMaterial
  )
  leftSphere.position.set(-0.15, 0.1, 0)
  
  // Parte superior derecha del corazón  
  const rightSphere = new THREE.Mesh(
    new THREE.SphereGeometry(0.2, 8, 8),
    heartMaterial
  )
  rightSphere.position.set(0.15, 0.1, 0)
  
  // Parte inferior del corazón
  const bottomBox = new THREE.Mesh(
    new THREE.BoxGeometry(0.3, 0.3, 0.2),
    heartMaterial
  )
  bottomBox.position.set(0, -0.05, 0)
  bottomBox.rotation.z = Math.PI / 4
  
  heartGroup.add(leftSphere, rightSphere, bottomBox)
  heartGroup.position.y = 1.0
  
  heartGroup.userData = {
    type: 'heart',
    rotationSpeed: 2,
    bobSpeed: 3,
    bobAmplitude: 0.15,
    baseY: 1.0
  }
  
  return heartGroup
}