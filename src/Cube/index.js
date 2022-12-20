import {
  Scene,
  PerspectiveCamera,
  WebGLRenderer,
  Clock,
  LoadingManager,
  TextureLoader,
  sRGBEncoding,
  MathUtils,
} from "three";
import Cube from "./cube";

export default class CubeScene {
  constructor({ canvas, paths, textureScale, reflectionOpacity }) {
    this.canvas = canvas;
    this.paths = paths;
    this.textureScale = textureScale;
    this.reflectionOpacity = reflectionOpacity;

    /**
     * Create Basic s stuff
     */
    this.scene = new Scene();
    this.camera = new PerspectiveCamera(
      45,
      this.canvas.offsetWidth / this.canvas.offsetHeight,
      0.001,
      100
    );
    this.camera.position.z = 3;

    this.renderer = new WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
    });
    this.renderer.outputEncoding = sRGBEncoding;
    this.renderer.setSize(this.canvas.offsetWidth, this.canvas.offsetHeight);
    this.renderer.setPixelRatio(Math.min(2, window.devicePixelRatio));

    this.clock = new Clock();

    this.loadingManager = new LoadingManager();

    this.textureLoader = new TextureLoader(this.loadingManager);

    this.camera.position.z = 5;

    /**
     * Add on Resize
     */
    window.addEventListener("resize", this.handleResize);
    window.addEventListener("scroll", this.handleScroll);

    /**
     * Load
     */
    this.load();
  }

  load() {
    const logoImage = this.textureLoader.load(this.paths.logo);
    const titleImage = this.textureLoader.load(this.paths.title);

    this.loadingManager.onLoad = () => {
      this.cube = new Cube(
        logoImage,
        titleImage,
        this.textureScale,
        this.reflectionOpacity
      );
      this.scene.add(this.cube);
      this.handleResize();
      this.render();
    };
  }

  render = () => {
    if (this.cube)
      this.cube.update(
        this.clock.getDelta(),
        this.renderer,
        this.scene,
        this.camera
      );
    this.renderer.render(this.scene, this.camera);
    this.animationFrame = requestAnimationFrame(this.render);
  };

  handleResize = () => {
    this.camera.aspect = this.canvas.offsetWidth / this.canvas.offsetHeight;
    this.camera.updateProjectionMatrix();

    this.camera.position.z =
      Math.hypot(1, 1) / 2 / Math.tan(MathUtils.degToRad(this.camera.fov / 2)) +
      Math.hypot(1, 1) / 2;

    const pixelRatio = Math.min(2, window.devicePixelRatio);

    if (this.cube)
      this.cube.handleResize(
        this.canvas.offsetWidth * pixelRatio,
        this.canvas.offsetHeight * pixelRatio
      );

    this.renderer.setSize(this.canvas.offsetWidth, this.canvas.offsetHeight);
    this.renderer.setPixelRatio(pixelRatio);
  };

  handleScroll = () => {
    const scrollTop = window.scrollY;
    const windowHeight = window.innerHeight;
    const canvasOffsetTop = this.canvas.offsetTop;
    const canvasHeight = this.canvas.offsetHeight;

    if (
      scrollTop > canvasOffsetTop + canvasHeight ||
      scrollTop + windowHeight < canvasOffsetTop
    ) {
      cancelAnimationFrame(this.animationFrame);
      this.animationFrame = null;
    } else {
      if (!this.animationFrame) {
        this.render();
      }
    }
  };

  dispose() {
    window.removeEventListener("resize", this.handleResize);
    window.removeEventListener("scroll", this.handleScroll);
    cancelAnimationFrame(this.animationFrame);
  }
}
