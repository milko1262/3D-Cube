import {
  DoubleSide,
  ShaderMaterial,
  Vector2,
  Color,
  FrontSide,
  BackSide,
} from "three";

export default class CubeBackMaterial extends ShaderMaterial {
  constructor(renderTarget, reflectionOpacity) {
    super();
    this.uniforms = {
      resolution: { value: new Vector2() },
      renderTarget: { value: renderTarget },
      reflectionOpacity: { value: reflectionOpacity },
    };

    console.log(reflectionOpacity);

    this.vertexShader = `

                varying vec2 vUv; 
                varying float vZDepth;
                
                float map(float value, float min1, float max1, float min2, float max2) {
                  return min2 + (value - min1) * (max2 - min2) / (max1 - min1);
                }
    
                void main(){
                    vUv = uv;
                    vec4 mPosition = modelMatrix * vec4( position, 1.0 ); 
                    vZDepth =   map(mPosition.z, -${Math.SQRT2 * 0.5},${
      Math.SQRT2 * 0.5
    } , 0.3, 1.);
                    gl_Position = projectionMatrix * viewMatrix * mPosition;
                }
                `;

    this.fragmentShader = `
                varying vec2 vUv; 
                varying float vZDepth; 

                uniform float reflectionOpacity;
                uniform sampler2D renderTarget;
    
                float borders(vec2 uv, float strokeWidth) {
                    vec2 borderBottomLeft = smoothstep(vec2(0.0), vec2(strokeWidth), uv);
                  
                    vec2 borderTopRight = smoothstep(vec2(0.0), vec2(strokeWidth), 1.0 - uv);
                  
                    return 1.0 - borderBottomLeft.x * borderBottomLeft.y * borderTopRight.x * borderTopRight.y;
                }
     
    
                void main(){
                    vec4 refImage =  texture2D(renderTarget,vUv);

                    gl_FragColor = vec4(refImage.rgb,refImage.a *vZDepth * reflectionOpacity) ; 
                 }`;

    this.side = BackSide;
    this.transparent = true;
  }
}
