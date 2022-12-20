import CubeScene from "./Cube";

const scene = new CubeScene({
  canvas: document.getElementById("cubeCanvas"),
  paths: { logo: "./sinsong3.png", title: "./sinsong4.png" },
  textureScale: 0.5,
  reflectionOpacity: 0.2,
});
