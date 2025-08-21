let scene, camera, renderer, glbModel, pointLight1, pointLight2;

function init() {
  scene = new THREE.Scene();

  camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
  );
  camera.position.z = 5;

  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = true;
  renderer.setClearColor(0x000000, 0);
  document.getElementById("glb-model").appendChild(renderer.domElement);

  pointLight1 = new THREE.PointLight(0xffffff, 1, 30);
  pointLight1.position.set(0, 0, 7);
  scene.add(pointLight1);

  pointLight2 = new THREE.PointLight(0xffffff, 5, 30);
  scene.add(pointLight2);

  const loader = new THREE.GLTFLoader();
  loader.load(
    "https://cdn.glitch.global/38a0e0de-af93-406f-9fda-ac7f86f43880/UBI_0527195401_texture.glb?v=1748375669706",
    function (gltf) {
      glbModel = gltf.scene;
      glbModel.scale.set(1.2, 1.2, 1.2);
      glbModel.position.set(-4, -0.1, 1.5);
      scene.add(glbModel);
    },
    undefined,
    function (error) {
      console.error("Error al cargar el modelo:", error);
    }
  );

  window.addEventListener("resize", onWindowResize, false);
  window.addEventListener("mousemove", onMouseMove, false);

  animate();
}

function animate() {
  requestAnimationFrame(animate);
  if (glbModel) {
    glbModel.rotation.y += 0.010;
  }
  renderer.render(scene, camera);
}

function onWindowResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}

function onMouseMove(event) {
  const mouseX = (event.clientX / window.innerWidth) * 2 - 1;
  const mouseY = -(event.clientY / window.innerHeight) * 2 + 1;

  const vector = new THREE.Vector3(mouseX, mouseY, 0.4);
  vector.unproject(camera);

  const dir = vector.sub(camera.position).normalize();
  const distance = -camera.position.z / dir.z;
  const pos = camera.position.clone().add(dir.multiplyScalar(distance));

  pointLight2.position.copy(pos);
}

init();
