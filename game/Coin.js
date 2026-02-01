import * as THREE from 'three'

export function createCoin() {
  // Crear una moneda cilíndrica dorada
  const geometry = new THREE.CylinderGeometry(0.3, 0.3, 0.1, 8)
  const material = new THREE.MeshStandardMaterial({ 
    color: 0xffd700,
    metalness: 0.8, 
    roughness: 0.2,
    emissive: 0x664400,
    emissiveIntensity: 0.1
  })
  const mesh = new THREE.Mesh(geometry, material)

  mesh.position.y = 1.2 // Flotando en el aire
  mesh.userData = { 
    type: 'coin',
    rotationSpeed: 3,
    bobSpeed: 4,
    bobAmplitude: 0.2,
    baseY: 1.2
  }
  
  return mesh
}