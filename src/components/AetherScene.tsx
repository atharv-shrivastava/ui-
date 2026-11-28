import { useEffect, useRef } from "react";
import * as THREE from "three";

export type SceneMode = "aether" | "solar" | "moss";

type AetherSceneProps = {
  mode: SceneMode;
};

const modeValues: Record<SceneMode, number> = {
  aether: 0,
  solar: 1,
  moss: 2,
};

const vertexShader = `
  uniform float uTime;
  uniform float uHover;
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying vec3 vPosition;
  varying vec2 vUv;

  void main() {
    vec3 p = position;
    float slowWave = sin(p.x * 3.1 + uTime * 0.42) * cos(p.y * 3.4 - uTime * 0.31);
    float fineWave = sin(p.z * 6.2 - uTime * 0.55 + p.x * 2.0);
    float displacement = (slowWave * 0.075 + fineWave * 0.022) * (1.0 + uHover * 0.52);
    p += normal * displacement;

    vec4 viewPosition = modelViewMatrix * vec4(p, 1.0);
    vViewPosition = -viewPosition.xyz;
    vNormal = normalize(normalMatrix * normal);
    vPosition = p;
    vUv = uv;
    gl_Position = projectionMatrix * viewPosition;
  }
`;

const fragmentShader = `
  uniform float uTime;
  uniform float uMode;
  uniform float uHover;
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying vec3 vPosition;
  varying vec2 vUv;

  void main() {
    vec3 deep = vec3(0.018, 0.025, 0.095);
    vec3 primary = vec3(0.10, 0.78, 0.91);
    vec3 secondary = vec3(0.43, 0.25, 0.95);
    vec3 edge = vec3(0.78, 0.94, 1.0);

    if (uMode > 0.5 && uMode < 1.5) {
      deep = vec3(0.10, 0.018, 0.055);
      primary = vec3(1.0, 0.36, 0.16);
      secondary = vec3(0.83, 0.16, 0.40);
      edge = vec3(1.0, 0.83, 0.57);
    } else if (uMode > 1.5) {
      deep = vec3(0.015, 0.065, 0.055);
      primary = vec3(0.49, 0.84, 0.37);
      secondary = vec3(0.06, 0.56, 0.47);
      edge = vec3(0.82, 1.0, 0.68);
    }

    vec3 normal = normalize(vNormal);
    vec3 viewDirection = normalize(vViewPosition);
    vec3 lightDirection = normalize(vec3(-0.55, 0.75, 1.2));
    float diffuse = max(dot(normal, lightDirection), 0.0);
    float fresnel = pow(1.0 - max(dot(normal, viewDirection), 0.0), 2.15);
    float bands = sin(vPosition.y * 5.4 + vPosition.x * 2.6 + uTime * 0.48);
    float flow = smoothstep(-0.5, 0.9, bands);
    float light = 0.48 + diffuse * 0.42;

    vec3 colour = mix(deep, primary, flow * 0.88);
    colour = mix(colour, secondary, smoothstep(0.1, 1.0, vPosition.z + bands * 0.35) * 0.72);
    colour *= light;
    colour += edge * fresnel * (0.48 + uHover * 0.24);
    colour += primary * pow(max(dot(reflect(-lightDirection, normal), viewDirection), 0.0), 20.0) * 0.24;

    gl_FragColor = vec4(colour, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

export function AetherScene({ mode }: AetherSceneProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const materialRef = useRef<THREE.ShaderMaterial | null>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer;

    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch (error) {
      console.warn("WebGL is not available in this browser.", error);
      host.dataset.webgl = "unavailable";
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(37, 1, 0.1, 100);
    camera.position.set(0, 0, 7.7);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.8));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    renderer.domElement.className = "aether-canvas";
    renderer.domElement.setAttribute("aria-hidden", "true");
    host.appendChild(renderer.domElement);

    const root = new THREE.Group();
    root.position.set(0.05, 0.02, 0);
    scene.add(root);

    const uniforms = {
      uTime: { value: 0 },
      uMode: { value: modeValues[mode] },
      uHover: { value: 0 },
    };

    const coreMaterial = new THREE.ShaderMaterial({
      uniforms,
      vertexShader,
      fragmentShader,
      roughness: 0.25,
    } as THREE.ShaderMaterialParameters);
    const coreGeometry = new THREE.IcosahedronGeometry(1.52, 7);
    const core = new THREE.Mesh(coreGeometry, coreMaterial);
    root.add(core);
    materialRef.current = coreMaterial;

    const shell = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.64, 2),
      new THREE.MeshBasicMaterial({
        color: 0x9ebaff,
        wireframe: true,
        transparent: true,
        opacity: 0.075,
      }),
    );
    root.add(shell);

    const orbitGroup = new THREE.Group();
    root.add(orbitGroup);

    const ringOne = new THREE.Mesh(
      new THREE.TorusGeometry(2.05, 0.009, 8, 220),
      new THREE.MeshBasicMaterial({ color: 0x91b6ff, transparent: true, opacity: 0.58 }),
    );
    ringOne.rotation.set(0.92, 0.18, -0.38);
    orbitGroup.add(ringOne);

    const ringTwo = new THREE.Mesh(
      new THREE.TorusGeometry(2.28, 0.006, 8, 220),
      new THREE.MeshBasicMaterial({ color: 0xb8a3ff, transparent: true, opacity: 0.35 }),
    );
    ringTwo.rotation.set(1.2, -0.45, 0.72);
    orbitGroup.add(ringTwo);

    const ringThree = new THREE.Mesh(
      new THREE.TorusGeometry(1.84, 0.004, 6, 180),
      new THREE.MeshBasicMaterial({ color: 0xd8e7ff, transparent: true, opacity: 0.25 }),
    );
    ringThree.rotation.set(0.18, 1.12, 0.54);
    orbitGroup.add(ringThree);

    const particleCount = 480;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let index = 0; index < particleCount; index += 1) {
      const radius = 2.45 + Math.random() * 2.25;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      particlePositions[index * 3] = radius * Math.sin(phi) * Math.cos(theta);
      particlePositions[index * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      particlePositions[index * 3 + 2] = radius * Math.cos(phi);
    }

    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    const particles = new THREE.Points(
      particleGeometry,
      new THREE.PointsMaterial({
        color: 0xc2d0ff,
        size: 0.018,
        transparent: true,
        opacity: 0.56,
        sizeAttenuation: true,
        depthWrite: false,
      }),
    );
    scene.add(particles);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const clock = new THREE.Clock();
    const pointer = new THREE.Vector2();
    let pointerDown = false;
    let previousPointerX = 0;
    let previousPointerY = 0;
    let targetRotationX = -0.08;
    let targetRotationY = 0.12;
    let frameId = 0;

    const resize = () => {
      const width = Math.max(host.clientWidth, 1);
      const height = Math.max(host.clientHeight, 1);
      camera.aspect = width / height;
      camera.position.z = width < 560 ? 8.65 : 7.7;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };

    const onPointerDown = (event: PointerEvent) => {
      pointerDown = true;
      previousPointerX = event.clientX;
      previousPointerY = event.clientY;
      renderer.domElement.setPointerCapture(event.pointerId);
      host.classList.add("is-dragging");
    };

    const onPointerMove = (event: PointerEvent) => {
      const bounds = host.getBoundingClientRect();
      pointer.set(
        ((event.clientX - bounds.left) / Math.max(bounds.width, 1)) * 2 - 1,
        -(((event.clientY - bounds.top) / Math.max(bounds.height, 1)) * 2 - 1),
      );

      if (pointerDown) {
        const deltaX = event.clientX - previousPointerX;
        const deltaY = event.clientY - previousPointerY;
        targetRotationY += deltaX * 0.006;
        targetRotationX += deltaY * 0.0045;
        previousPointerX = event.clientX;
        previousPointerY = event.clientY;
      }
    };

    const onPointerUp = (event: PointerEvent) => {
      pointerDown = false;
      host.classList.remove("is-dragging");
      if (renderer.domElement.hasPointerCapture(event.pointerId)) {
        renderer.domElement.releasePointerCapture(event.pointerId);
      }
    };

    const onPointerLeave = () => {
      if (!pointerDown) pointer.set(0, 0);
    };

    renderer.domElement.addEventListener("pointerdown", onPointerDown);
    renderer.domElement.addEventListener("pointermove", onPointerMove);
    renderer.domElement.addEventListener("pointerup", onPointerUp);
    renderer.domElement.addEventListener("pointercancel", onPointerUp);
    renderer.domElement.addEventListener("pointerleave", onPointerLeave);

    const animate = () => {
      frameId = window.requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();
      uniforms.uTime.value = elapsed;
      uniforms.uHover.value += ((pointer.length() > 0.08 ? 1 : 0) - uniforms.uHover.value) * 0.045;

      if (!reducedMotion) {
        targetRotationY += 0.0008;
        root.rotation.x += (targetRotationX + pointer.y * 0.12 - root.rotation.x) * 0.035;
        root.rotation.y += (targetRotationY + pointer.x * 0.08 - root.rotation.y) * 0.035;
        orbitGroup.rotation.z = Math.sin(elapsed * 0.14) * 0.07;
        orbitGroup.rotation.y += 0.00065;
        particles.rotation.y -= 0.00016;
        particles.rotation.x = Math.sin(elapsed * 0.09) * 0.035;
        shell.rotation.y -= 0.0002;
      } else {
        root.rotation.x = targetRotationX;
        root.rotation.y = targetRotationY;
      }

      renderer.render(scene, camera);
    };

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);
    animate();

    return () => {
      window.cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener("pointerdown", onPointerDown);
      renderer.domElement.removeEventListener("pointermove", onPointerMove);
      renderer.domElement.removeEventListener("pointerup", onPointerUp);
      renderer.domElement.removeEventListener("pointercancel", onPointerUp);
      renderer.domElement.removeEventListener("pointerleave", onPointerLeave);
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Points) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => material.dispose());
        }
      });
      materialRef.current = null;
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  useEffect(() => {
    if (materialRef.current) {
      materialRef.current.uniforms.uMode.value = modeValues[mode];
    }
  }, [mode]);

  return (
    <div className="scene-host" ref={hostRef} role="img" aria-label="Animated, draggable 3D orb with orbiting rings and particles">
      <div className="webgl-fallback" aria-hidden="true">
        <span />
      </div>
    </div>
  );
}
