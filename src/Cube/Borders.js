import { ShaderMaterial, Line, Vector2, Color, DoubleSide, Mesh } from "three";

export default class Borders extends Mesh {
  constructor(geometry) {
    super();

    this.geometry = geometry;

    this.lineWidth = 5;

    this.material = new ShaderMaterial({
      uniforms: {
        resolution: { value: new Vector2() },
        startColor: { value: new Color("#662D91") },
        endColor: { value: new Color("#00AEEF") },
      },
      vertexShader: `

            varying float vZDepth; 
            varying vec2 vUv;

            float map(float value, float min1, float max1, float min2, float max2) {
                return min2 + (value - min1) * (max2 - min2) / (max1 - min1);
              }

            void main(){
                vec4 mPosition = modelMatrix * vec4( position, 1.0 );
                vZDepth =   map(mPosition.z, -${Math.SQRT2 * 0.5},${
        Math.SQRT2 * 0.5
      } , 0.3, 1.);
                vUv = uv;
                gl_Position = projectionMatrix * viewMatrix * mPosition;
            }
            `,
      fragmentShader: `
                
                varying float vZDepth;
                varying vec2 vUv;

                uniform vec3 startColor;
                uniform vec3 endColor;
                uniform vec2 resolution;

                

                  float borders(vec2 uv, float strokeWidth) {
                    vec2 borderBottomLeft = smoothstep(vec2(0.0), vec2(strokeWidth), uv);
                  
                    vec2 borderTopRight = smoothstep(vec2(0.0), vec2(strokeWidth), 1.0 - uv);
                  
                    return 1.0 - borderBottomLeft.x * borderBottomLeft.y * borderTopRight.x * borderTopRight.y;
                }

                void main(){
                    
                    vec2 st = gl_FragCoord.xy / resolution; 

                    
 
      vec4 bordersColor = vec4(mix(startColor,endColor,st.y),borders(vUv,0.01) * vZDepth);


                    gl_FragColor = bordersColor;
                }

            `,

      transparent: true,
      side: DoubleSide,
    });
  }
}
