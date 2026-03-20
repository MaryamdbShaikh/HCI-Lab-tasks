const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.z = 7;
const renderer = new THREE.WebGLRenderer({ alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);
const light = new THREE.PointLight(0xffd700, 2);
light.position.set(3, 4, 5);
scene.add(light);
scene.add(new THREE.AmbientLight(0xffe8a3, 0.6));
const boxW = 2;
const boxH = 2;
const boxD = 2;
const thickness = 0.3;
const boxMaterial = new THREE.MeshStandardMaterial({ color: 0xfff3a6 });
const bottom = new THREE.Mesh(new THREE.BoxGeometry(boxW, thickness, boxD), boxMaterial);
bottom.position.y = -boxH / 2;
scene.add(bottom);
const front = new THREE.Mesh(new THREE.BoxGeometry(boxW, boxH, thickness), boxMaterial);
front.position.z = boxD / 2;
scene.add(front);
const back = new THREE.Mesh(new THREE.BoxGeometry(boxW, boxH, thickness), boxMaterial);
back.position.z = -boxD / 2;
scene.add(back);
const left = new THREE.Mesh(new THREE.BoxGeometry(thickness, boxH, boxD), boxMaterial);
left.position.x = -boxW / 2;
scene.add(left);
const right = new THREE.Mesh(new THREE.BoxGeometry(thickness, boxH, boxD), boxMaterial);
right.position.x = boxW / 2;
scene.add(right);
const lid = new THREE.Mesh(new THREE.BoxGeometry(boxW + 0.05, thickness, boxD + 0.05), boxMaterial);
lid.position.y = boxH / 2 + thickness / 2;
scene.add(lid);
const ribbonMat = new THREE.MeshStandardMaterial({ color: 0xff0000 });
// Vertical ribbon
const ribbon = new THREE.Mesh(new THREE.BoxGeometry(0.3, boxH + 0.2, boxD + 0.05), ribbonMat);
scene.add(ribbon);
// Horizontal ribbon
const ribbon2 = new THREE.Mesh(new THREE.BoxGeometry(boxW + 0.05, boxH + 0.2, 0.3), ribbonMat);
scene.add(ribbon2);
const starGeometry = new THREE.SphereGeometry(0.05, 8, 8);
const starMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff });
let stars = [];
for (let i = 0; i < 50; i++) {
  let star = new THREE.Mesh(starGeometry, starMaterial);
  star.position.set((Math.random() - 0.5) * 10, Math.random() * 5, (Math.random() - 0.5) * 10);
  scene.add(star);
  stars.push(star);
}
const particleGeometry = new THREE.BufferGeometry();
const particleCount = 200;
const positions = new Float32Array(particleCount * 3);
for (let i = 0; i < particleCount; i++) {
  positions[i * 3] = (Math.random() - 0.5) * 2;
  positions[i * 3 + 1] = Math.random() * 2;
  positions[i * 3 + 2] = (Math.random() - 0.5) * 2;
}
particleGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
const particleMaterial = new THREE.PointsMaterial({ color: 0xffd700, size: 0.05 });
const particles = new THREE.Points(particleGeometry, particleMaterial);
particles.visible = false;
scene.add(particles);
let open = false;
setTimeout(() => {
  open = true;
  particles.visible = true;
  const text = document.getElementById("eidText");
  text.style.opacity = 1;
  text.style.transform = "scale(2)";
}, 3000);
function animate() {
  requestAnimationFrame(animate);
  lid.rotation.y += 0.01;
  bottom.rotation.y += 0.01;
  front.rotation.y += 0.01;
  back.rotation.y += 0.01;
  left.rotation.y += 0.01;
  right.rotation.y += 0.01;
  ribbon.rotation.y += 0.01;
  ribbon2.rotation.y += 0.01;
  stars.forEach(star => {
    star.position.y += 0.005;
    if (star.position.y > 3) star.position.y = 0;
  });
  if (open) {
    if (lid.rotation.x > -Math.PI / 2) lid.rotation.x -= 0.02;
    lid.position.y += 0.01;
    if (bottom.rotation.x < Math.PI / 2) bottom.rotation.x += 0.02;
    bottom.position.y -= 0.01;
    if (front.rotation.x < Math.PI / 2) front.rotation.x += 0.02;
    front.position.y -= 0.01;
    if (back.rotation.x > -Math.PI / 2) back.rotation.x -= 0.02;
    back.position.y -= 0.01;
    if (left.rotation.z < Math.PI / 2) left.rotation.z += 0.02;
    left.position.x -= 0.01;
    if (right.rotation.z > -Math.PI / 2) right.rotation.z -= 0.02;
    right.position.x += 0.01;
    particles.rotation.y += 0.01;
  }
  renderer.render(scene, camera);
}
animate();