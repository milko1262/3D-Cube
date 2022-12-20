import { DoubleSide, ShaderMaterial, Vector2, Color, FrontSide } from "three";

export default class CubeFrontMaterial extends ShaderMaterial {
  constructor(texture, textureScale, side) {
    super();
    this.uniforms = {
      resolution: { value: new Vector2() },
      textureImage: { value: texture },
      textureScale: { value: textureScale },
      borderWidth: { value: 0.2 },
    };

    this.vertexShader = `

                varying vec2 vUv; 
    
                void main(){
                    vUv = uv;
                    vec4 mPosition = modelMatrix * vec4( position, 1.0 ); 
                    gl_Position = projectionMatrix * viewMatrix * mPosition;
                }
                `;

    this.fragmentShader = `
                varying vec2 vUv; 
    
                uniform vec2 resolution; 
                uniform sampler2D textureImage; 
                uniform float textureScale;
                uniform float borderWidth;
    
                float borders(vec2 uv, float strokeWidth) {
                    vec2 borderBottomLeft = smoothstep(vec2(0.0), vec2(strokeWidth), uv);
                  
                    vec2 borderTopRight = smoothstep(vec2(0.0), vec2(strokeWidth), 1.0 - uv);
                  
                    return 1.0 - borderBottomLeft.x * borderBottomLeft.y * borderTopRight.x * borderTopRight.y;
                } 
    
                void main(){
                    vec2 st = gl_FragCoord.xy / resolution; 
    
                    float borderAlpha = borders(vUv,0.04); 
    
                     
                    float angle = atan(vUv.y - 0.5,vUv.x - 0.5);
                     vec2 direction = normalize(vec2(cos(angle),sin(angle))) ; 
                    vec2 imageUV = st + direction *  ((borderAlpha + borders(vUv, 0.04)  ) )*borderWidth ; 
                     imageUV = clamp(  imageUV - (1. - textureScale )/2., 0.,  textureScale ) / textureScale ;
                     vec4 image = texture2D(textureImage,imageUV); 
    
    
                    gl_FragColor = image ; 
                }`;

    this.side = side;
    this.transparent = true;

    this.depthTest = false;
  }
}
