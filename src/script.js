import CubeScene from "./Cube";

const scene = new CubeScene({
  canvas: document.getElementById("cubeCanvas"),
  paths: { logo: "./12.png", title: "./nico.png" },
  textureScale: 0.5,
  reflectionOpacity: 0.2,
});
