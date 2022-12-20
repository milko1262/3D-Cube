import {
  Mesh,
  BoxBufferGeometry,
  ShaderMaterial,
  Vector2,
  Color,
  sRGBEncoding,
  DoubleSide,
  FrontSide,
  MeshBasicMaterial,
  BackSide,
  Group,
  WebGLCubeRenderTarget,
  RGBFormat,
  LinearMipmapLinearFilter,
  WebGLRenderTarget,
  PerspectiveCamera,
  CameraHelper,
  Vector3,
} from "three";
import CubeFrontMaterial from "./frontMaterial";
import CubeBackMaterial from "./backMaterial";
import Borders from "./Borders";

export default class Cube extends Group {
  constructor(logoImage, titleImage, textureScale, reflectionOpacity) {
    super();
    this.logoImage = logoImage;
    this.logoImage.encoding = sRGBEncoding;
    this.titleImage = titleImage;
    this.titleImage.encoding = sRGBEncoding;
    this.textureScale = textureScale || 0.4;
    this.reflectionOpacity = reflectionOpacity ?? 1;
    this.renderTarget = new WebGLRenderTarget(1024, 1024, {
      encoding: sRGBEncoding,
    });

    this.geometry = new BoxBufferGeometry(1, 1, 1);

    this.backMaterial = new CubeBackMaterial(
      this.renderTarget.texture,
      this.reflectionOpacity
    );

    this.frontMaterialA = new CubeFrontMaterial(
      this.titleImage,
      this.textureScale,
      FrontSide
    );
    this.frontMaterialB = new CubeFrontMaterial(
      this.logoImage,
      this.textureScale,
      FrontSide
    );

    this.backCube = new Mesh(this.geometry, this.backMaterial);
    this.add(this.backCube);

    this.borders = new Borders(this.geometry);
    this.add(this.borders);

    this.frontCube = new Mesh(this.geometry, [
      this.frontMaterialB,
      this.frontMaterialB,
      this.frontMaterialA,
      this.frontMaterialA,
      this.frontMaterialB,
      this.frontMaterialB,
    ]);
    this.add(this.frontCube);
  }

  update(deltaTime, renderer, scene, camera) {
    this.rotation.z += (deltaTime * Math.PI) / 10;
    this.rotation.y += (deltaTime * Math.PI) / 5;

    this.borders.visible = false;
    this.backCube.visible = false;
    this.frontMaterialA.uniforms.borderWidth.value = 0.02;
    this.frontMaterialB.uniforms.borderWidth.value = 0.02;
    renderer.setRenderTarget(this.renderTarget);
    renderer.render(scene, camera);
    renderer.setRenderTarget(null);

    this.borders.visible = true;
    this.backCube.visible = true;
    this.frontMaterialA.uniforms.borderWidth.value = 0.35;
    this.frontMaterialB.uniforms.borderWidth.value = 0.35;
  }

  handleResize(width, height) {
    this.borders.material.uniforms.resolution.value.set(width, height);
    this.backMaterial.uniforms.resolution.value.set(width, height);
    this.frontMaterialA.uniforms.resolution.value.set(width, height);
    this.frontMaterialB.uniforms.resolution.value.set(width, height);
  }
}
