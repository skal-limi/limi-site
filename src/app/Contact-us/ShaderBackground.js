import React, { useEffect, useRef } from 'react';

const ShaderBackground = () => {
  const canvasRef = useRef(null);

  // Vertex Shader (same)
  const vsSource = `
    attribute vec4 aVertexPosition;
    void main() {
      gl_Position = aVertexPosition;
    }
  `;

  // Fragment Shader (color tone updated to match #98CCA5 palette)
  const fsSource = `
    precision highp float;
    uniform vec2 iResolution;
    uniform float iTime;

    const float overallSpeed = 0.2;
    const float gridSmoothWidth = 0.015;
    const float axisWidth = 0.05;
    const float majorLineWidth = 0.025;
    const float minorLineWidth = 0.0125;
    const float majorLineFrequency = 5.0;
    const float minorLineFrequency = 1.0;

    // BASE COLOR = #98CCA5 palette tuned for shader
    const vec4 bgColor1 = vec4(0.10, 0.15, 0.12, 1.0);   // deep green shadow
    const vec4 bgColor2 = vec4(0.40, 0.78, 0.65, 1.0);   // #98CCA5-inspired
    const vec4 lineColor = vec4(0.60, 0.95, 0.80, 1.0);  // bright mint-green lines

    const float minLineWidth = 0.01;
    const float maxLineWidth = 0.2;
    const float lineSpeed = 1.0 * overallSpeed;
    const float lineAmplitude = 1.0;
    const float lineFrequency = 0.2;
    const float warpSpeed = 0.2 * overallSpeed;
    const float warpFrequency = 0.5;
    const float warpAmplitude = 1.0;
    const float offsetFrequency = 0.5;
    const float offsetSpeed = 1.33 * overallSpeed;
    const float minOffsetSpread = 0.6;
    const float maxOffsetSpread = 2.0;
    const int linesPerGroup = 16;

    #define drawCircle(pos, radius, coord) smoothstep(radius + gridSmoothWidth, radius, length(coord - (pos)))
    #define drawSmoothLine(pos, halfWidth, t) smoothstep(halfWidth, 0.0, abs(pos - (t)))
    #define drawCrispLine(pos, halfWidth, t) smoothstep(halfWidth + gridSmoothWidth, halfWidth, abs(pos - (t)))
    #define drawPeriodicLine(freq, width, t) drawCrispLine(freq / 2.0, width, abs(mod(t, freq) - (freq) / 2.0))

    float drawGridLines(float axis) {
      return drawCrispLine(0.0, axisWidth, axis)
            + drawPeriodicLine(majorLineFrequency, majorLineWidth, axis)
            + drawPeriodicLine(minorLineFrequency, minorLineWidth, axis);
    }

    float random(float t) {
      return (cos(t) + cos(t * 1.3 + 1.3) + cos(t * 1.4 + 1.4)) / 3.0;
    }

    float getPlasmaY(float x, float horizontalFade, float offset) {
      return random(x * lineFrequency + iTime * lineSpeed) * horizontalFade * lineAmplitude + offset;
    }

    void main() {
      vec2 fragCoord = gl_FragCoord.xy;
      vec2 uv = fragCoord / iResolution;

      vec2 space = (fragCoord - iResolution.xy/2.0) / iResolution.x * 2.0 * 5.0;

      float horizontalFade = 1.0 - (cos(uv.x * 6.28) * 0.5 + 0.5);
      float verticalFade   = 1.0 - (cos(uv.y * 6.28) * 0.5 + 0.5);

      space.y += random(space.x * warpFrequency + iTime * warpSpeed) * warpAmplitude;
      space.x += random(space.y * warpFrequency + iTime * warpSpeed + 2.0) * warpAmplitude;

      vec4 lines = vec4(0.0);

      for(int l=0; l<linesPerGroup; l++){
        float n = float(l)/float(linesPerGroup);
        float timeOffset = iTime * offsetSpeed;
        float pos = float(l) + space.x * offsetFrequency;
        float rand = random(pos + timeOffset) * 0.5 + 0.5;
        float halfWidth = mix(minLineWidth, maxLineWidth, rand*horizontalFade)/2.0;
        float offset = random(pos+timeOffset*(1.0+n)) * mix(minOffsetSpread,maxOffsetSpread,horizontalFade);
        float y = getPlasmaY(space.x,horizontalFade,offset);

        float line = drawSmoothLine(y,halfWidth,space.y)/2.0 + drawCrispLine(y,halfWidth*0.15,space.y);
        float cx = mod(float(l)+iTime,25.0)-12.0;
        float circ = drawCircle(vec2(cx,getPlasmaY(cx,horizontalFade,offset)),0.015,space) * 3.0;

        lines += (line+circ) * lineColor * rand * 0.1;   // 90% glow reduced
      }

      vec4 col = mix(bgColor1,bgColor2,uv.x);
      col *= verticalFade;
      col += lines;
      gl_FragColor = col;
    }
  `;

  // === WebGL RTL logic stays unchanged ===
  const loadShader = (gl, type, source) => {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    return gl.getShaderParameter(shader, gl.COMPILE_STATUS)
      ? shader
      : (console.error(gl.getShaderInfoLog(shader)), null);
  };

  const initShaderProgram = (gl, vsSource, fsSource) => {
    const program = gl.createProgram();
    gl.attachShader(program, loadShader(gl,gl.VERTEX_SHADER,vsSource));
    gl.attachShader(program, loadShader(gl,gl.FRAGMENT_SHADER,fsSource));
    gl.linkProgram(program);
    return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const gl = canvas.getContext("webgl");
    if (!gl) return console.error("WebGL not supported");

    const shaderProgram = initShaderProgram(gl, vsSource, fsSource);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,1,-1,-1,1,1,1]), gl.STATIC_DRAW);

    const aPos = gl.getAttribLocation(shaderProgram,"aVertexPosition");
    const uRes = gl.getUniformLocation(shaderProgram,"iResolution");
    const uTime = gl.getUniformLocation(shaderProgram,"iTime");

    const size = () => {
      canvas.width=window.innerWidth;
      canvas.height=window.innerHeight;
      gl.viewport(0,0,canvas.width,canvas.height);
    };
    size(); window.addEventListener("resize",size);

    let start=performance.now();
    const draw = () => {
      let t=(performance.now()-start)/1000;
      gl.clearColor(0.0,0.0,0.0,1.0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      gl.useProgram(shaderProgram);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, t);

      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.vertexAttribPointer(aPos,2,gl.FLOAT,false,0,0);
      gl.enableVertexAttribArray(aPos);
      gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
      requestAnimationFrame(draw);
    };
    draw();
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 -z-10" />;
};

export default ShaderBackground;
