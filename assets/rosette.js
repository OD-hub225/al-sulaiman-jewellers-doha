/* © 2026 CLICK. The rosette: eight mirrored wedges of one real product photo, on velvet. */
const VS='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
const FS=`precision highp float;uniform vec2 res,ctr;uniform float rad,t,rot,open,glow,lx;uniform sampler2D tex;uniform vec4 win;
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*45758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
vec4 key(vec2 uv){vec3 c=texture2D(tex,uv).rgb;float m=min(c.r,min(c.g,c.b));float a=smoothstep(.035,.30,1.-m)*(1.-smoothstep(win.w-.012,win.w,uv.y));return vec4(c,a);}
vec2 tri(vec2 x){return abs(mod(x+1.,4.)-2.)-1.;}
void main(){vec2 f=vec2(gl_FragCoord.x,res.y-gl_FragCoord.y);vec2 p=(f-ctr)/rad;float r=length(p);
 float w=n(f*vec2(.006,.0045)+vec2(t*.03,0.))*.6+n(f*vec2(.017,.012))*.3;float grain=h(floor(f))*.03;
 vec3 v=mix(vec3(.004,.105,.075),vec3(.012,.29,.205),w*w*1.35);v*=.72+.75*exp(-r*r*.42);v+=grain*vec3(.2,.6,.45);
 float a=atan(p.y,p.x)+rot,seg=6.2831853/16.;a=abs(mod(a,seg*2.)-seg);
 float e=smoothstep(0.,1.,open);
 vec2 q=r*vec2(cos(a),sin(a));
 vec2 d=vec2(sin(t*.11)*.35,cos(t*.083)*.35);
 vec2 k1=win.xy+win.z*tri(q*1.9+d);vec2 k2=win.xy+win.z*tri(q.yx*3.2-d*1.4+.3);
 vec2 s=p*.5/.94+.5;
 vec4 A=key(k1),B=key(k2),C=key(clamp(s,0.,1.));
 float edge=1.-smoothstep(.985,1.,r);
 float star=.5+.5*cos(a*16.);
 vec3 kc=v*.35;kc=mix(kc,B.rgb*.42,B.a);kc=mix(kc,A.rgb*1.02,A.a);
 float g=pow(max(0.,1.-abs(dot(normalize(p+1e-4),vec2(cos(t*.5+lx*3.),sin(t*.5+lx*3.)))-.2-r*.3)*2.6),3.);
 kc+=A.a*A.rgb*g*.55;kc*=.86+.22*star*(1.-r)+.12;
 kc*=1.-.28*smoothstep(.6,1.,r);
 float inb=step(0.,s.x)*step(s.x,1.)*step(0.,s.y)*step(s.y,1.);
 float sh=key(clamp(s-vec2(.012,.022),0.,1.)).a*.45;
 vec3 pc=v*(1.15-sh*inb);pc=mix(pc,C.rgb*1.04,C.a*inb);pc+=C.a*inb*C.rgb*pow(max(0.,1.-abs(p.x+p.y*.4-mod(t*1.1,5.)+2.5)*2.2),2.)*.5;
 float wipe=smoothstep(e*1.45-.32,e*1.45,r+.001);
 if(open<.001)wipe=1.;
 vec3 inside=mix(pc,kc,wipe);
 float ring=smoothstep(.012,.0,abs(r-.992))*(1.-e);
 vec3 col=mix(v,inside,edge*glow);col+=ring*vec3(.95,.72,.34)*.8*glow;
 float halo=exp(-max(0.,r-1.)*7.)*step(1.,r)*.10*glow;col+=halo*vec3(.9,.7,.3)*(1.-e);
 gl_FragColor=vec4(col,1.);}`;
export function start(cv,items,o){const gl=cv.getContext('webgl',{antialias:false,alpha:false,preserveDrawingBuffer:!!o.keep});if(!gl)throw 0;
 const mk=(T,s)=>{const x=gl.createShader(T);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(x);return x;};
 const P=gl.createProgram();gl.attachShader(P,mk(gl.VERTEX_SHADER,VS));gl.attachShader(P,mk(gl.FRAGMENT_SHADER,FS));gl.linkProgram(P);gl.useProgram(P);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(P,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
 const U=n=>gl.getUniformLocation(P,n),u={};['res','ctr','rad','t','rot','open','glow','lx','win'].forEach(n=>u[n]=U(n));
 const tx=items.map(()=>null);
 const load=i=>tx[i]||(tx[i]=new Promise((ok,no)=>{const m=new Image();m.onload=()=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,m);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);ok(t);};m.onerror=no;m.src=items[i].src;}));
 const S={i:-1,rot:0,open:0,glow:0,t:2,lx:0,cur:null};
 const size=()=>{const b=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,b.width<700?1.75:1.35);cv.width=Math.round(b.width*d);cv.height=Math.round(b.height*d);const g=o.place(b.width,b.height);S.c=[g[0]*d,g[1]*d];S.r=g[2]*d;gl.viewport(0,0,cv.width,cv.height);};
 const draw=()=>{if(!S.cur)return;gl.bindTexture(gl.TEXTURE_2D,S.cur);gl.uniform2f(u.res,cv.width,cv.height);gl.uniform2f(u.ctr,...S.c);gl.uniform1f(u.rad,S.r*(.82+.18*S.glow));gl.uniform1f(u.t,S.t);gl.uniform1f(u.rot,S.rot);gl.uniform1f(u.open,S.open);gl.uniform1f(u.glow,S.glow);gl.uniform1f(u.lx,S.lx);gl.uniform4f(u.win,...items[S.i].win);gl.drawArrays(gl.TRIANGLES,0,3);};
 return{S,size,draw,load,async use(i){const t=await load(i);S.cur=t;S.i=i;}};}
