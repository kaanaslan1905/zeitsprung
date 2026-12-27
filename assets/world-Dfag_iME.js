import{S as _n,_ as fr,g as cl,h as xu,m as i,v as a,w as o}from"./index-B1YUjoVB.js";var s={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},c={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},l=1e3,u=1001,d=1002,f=1003,p=1004,m=1005,h=1006,g=1007,_=1008,v=1009,y=1010,b=1011,x=1012,S=1013,C=1014,w=1015,T=1016,E=1017,D=1018,O=1020,ee=35902,k=35899,A=1021,j=1022,M=1023,N=1026,P=1027,te=1028,ne=1029,re=1030,ie=1031,ae=1033,F=33776,oe=33777,se=33778,ce=33779,le=35840,ue=35841,de=35842,fe=35843,pe=36196,me=37492,he=37496,ge=37488,_e=37489,ve=37490,ye=37491,be=37808,xe=37809,Se=37810,Ce=37811,we=37812,Te=37813,Ee=37814,et=37815,tt=37816,nt=37817,rt=37818,it=37819,at=37820,ot=37821,st=36492,ct=36494,lt=36495,I=36283,ut=36284,dt=36285,ft=36286,L=2300,pt=2301,R=2302,z=2303,mt=2400,ht=2401,gt=2402,_t=3200,vt=`srgb`,yt=`srgb-linear`,bt=`linear`,xt=`srgb`,St=7680,Ct=35044,wt=2e3;function Tt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var Et={};function en(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function tn(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function B(...e){e=tn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function V(...e){e=tn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function nn(...e){let t=e.join(` `);t in Et||(Et[t]=!0,B(...e))}var rn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},an=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},on=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),sn=1234567,cn=Math.PI/180,ln=180/Math.PI;function un(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(on[e&255]+on[e>>8&255]+on[e>>16&255]+on[e>>24&255]+`-`+on[t&255]+on[t>>8&255]+`-`+on[t>>16&15|64]+on[t>>24&255]+`-`+on[n&63|128]+on[n>>8&255]+`-`+on[n>>16&255]+on[n>>24&255]+on[r&255]+on[r>>8&255]+on[r>>16&255]+on[r>>24&255]).toLowerCase()}function H(e,t,n){return Math.max(t,Math.min(n,e))}function dn(e,t){return(e%t+t)%t}function fn(e,t,n){return(1-n)*e+n*t}function pn(e){return 2**Math.floor(Math.log2(e))}function mn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function hn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=mn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function gn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=mn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var e={DEG2RAD:cn,RAD2DEG:ln,generateUUID:un,clamp:H,euclideanModulo:dn,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:fn,damp:function(e,t,n,r){return fn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(dn(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(sn=e);let t=sn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*cn},radToDeg:function(e){return e*ln},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:pn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:B(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:gn,denormalize:hn},U=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(H(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},vn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:B(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(H(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this.z=H(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this.z=H(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return yn.copy(this).projectOnVector(e),this.sub(yn)}reflect(e){return this.sub(yn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(H(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yn=new W,bn=new vn,G=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return nn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(xn.makeScale(e,t)),this}rotate(e){return nn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(xn.makeRotation(-e)),this}translate(e,t){return nn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(xn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},xn=new G,Sn=new G().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cn=new G().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),K=function(){let e={enabled:!0,workingColorSpace:yt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=wn(e.r),e.g=wn(e.g),e.b=wn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Tn(e.r),e.g=Tn(e.g),e.b=Tn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?bt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[yt]:{primaries:t,whitePoint:r,transfer:bt,toXYZ:Sn,fromXYZ:Cn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:vt},outputColorSpaceConfig:{drawingBufferColorSpace:vt}},[vt]:{primaries:t,whitePoint:r,transfer:xt,toXYZ:Sn,fromXYZ:Cn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:vt}}}),e}();function wn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Tn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var En,er=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{En===void 0&&(En=Tt(`canvas`)),En.width=e.width,En.height=e.height;let t=En.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=En}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Tt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=wn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(wn(t[e]/255)*255):t[e]=wn(t[e]);return{data:t,width:e.width,height:e.height}}return B(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},tr=0,nr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:tr++}),this.uuid=un(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(rr(r[t].image)):e.push(rr(r[t]))}else e=rr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function rr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?er.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(B(`Texture: Unable to serialize Texture.`),{})}var ir=0,ar=new W,or=class e extends an{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=u,i=u,a=h,o=_,s=M,c=v,l=e.DEFAULT_ANISOTROPY,d=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ir++}),this.uuid=un(),this.name=``,this.source=new nr(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new U(0,0),this.repeat=new U(1,1),this.center=new U(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new G,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ar).x}get height(){return this.source.getSize(ar).y}get depth(){return this.source.getSize(ar).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){B(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case l:e.x-=Math.floor(e.x);break;case u:e.x=e.x<0?0:1;break;case d:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case l:e.y-=Math.floor(e.y);break;case u:e.y=e.y<0?0:1;break;case d:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};or.DEFAULT_IMAGE=null,or.DEFAULT_MAPPING=300,or.DEFAULT_ANISOTROPY=1;var sr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=H(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this.z=H(this.z,e.z,t.z),this.w=H(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this.z=H(this.z,e,t),this.w=H(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},cr=class extends an{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:h,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new sr(0,0,e,t),this.scissorTest=!1,this.viewport=new sr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new or({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:h,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new nr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},lr=class extends cr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ur=class extends or{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=f,this.minFilter=f,this.wrapR=u,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},dr=class extends lr{constructor(e=1,t=1,n=1,r={}){super(e,t,r),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new ur(null,e,t,n),this._setTextureOptions(r),this.texture.isRenderTargetTexture=!0}},t=class extends or{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=f,this.minFilter=f,this.wrapR=u,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},q=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/pr.setFromMatrixColumn(e,0).length(),i=1/pr.setFromMatrixColumn(e,1).length(),a=1/pr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hr,e,gr)}lookAt(e,t,n){let r=this.elements;return yr.subVectors(e,t),yr.lengthSq()===0&&(yr.z=1),yr.normalize(),_r.crossVectors(n,yr),_r.lengthSq()===0&&(Math.abs(n.z)===1?yr.x+=1e-4:yr.z+=1e-4,yr.normalize(),_r.crossVectors(n,yr)),_r.normalize(),vr.crossVectors(yr,_r),r[0]=_r.x,r[4]=vr.x,r[8]=yr.x,r[1]=_r.y,r[5]=vr.y,r[9]=yr.y,r[2]=_r.z,r[6]=vr.z,r[10]=yr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],ee=r[2],k=r[6],A=r[10],j=r[14],M=r[3],N=r[7],P=r[11],te=r[15];return i[0]=a*x+o*T+s*ee+c*M,i[4]=a*S+o*E+s*k+c*N,i[8]=a*C+o*D+s*A+c*P,i[12]=a*w+o*O+s*j+c*te,i[1]=l*x+u*T+d*ee+f*M,i[5]=l*S+u*E+d*k+f*N,i[9]=l*C+u*D+d*A+f*P,i[13]=l*w+u*O+d*j+f*te,i[2]=p*x+m*T+h*ee+g*M,i[6]=p*S+m*E+h*k+g*N,i[10]=p*C+m*D+h*A+g*P,i[14]=p*w+m*O+h*j+g*te,i[3]=_*x+v*T+y*ee+b*M,i[7]=_*S+v*E+y*k+b*N,i[11]=_*C+v*D+y*A+b*P,i[15]=_*w+v*O+y*j+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,ee=_*O-v*D+y*E+b*T-x*w+S*C;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/ee;return e[0]=(o*O-s*D+c*E)*k,e[1]=(r*D-n*O-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*O-c*w)*k,e[5]=(t*O-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=pr.set(r[0],r[1],r[2]).length(),o=pr.set(r[4],r[5],r[6]).length(),s=pr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),mr.copy(this);let c=1/a,l=1/o,u=1/s;return mr.elements[0]*=c,mr.elements[1]*=c,mr.elements[2]*=c,mr.elements[4]*=l,mr.elements[5]*=l,mr.elements[6]*=l,mr.elements[8]*=u,mr.elements[9]*=u,mr.elements[10]*=u,t.setFromRotationMatrix(mr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=wt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=wt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},pr=new W,mr=new q,hr=new W(0,0,0),gr=new W(1,1,1),_r=new W,vr=new W,yr=new W,br=new q,xr=new vn,Sr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(H(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-H(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(H(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-H(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(H(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-H(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:B(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return br.makeRotationFromQuaternion(e),this.setFromRotationMatrix(br,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xr.setFromEuler(this),this.setFromQuaternion(xr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sr.DEFAULT_ORDER=`XYZ`;var Cr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},wr=0,Tr=new W,Er=new vn,ei=new q,ti=new W,ni=new W,ri=new W,ii=new vn,ai=new W(1,0,0),oi=new W(0,1,0),si=new W(0,0,1),ci={type:`added`},li={type:`removed`},ui={type:`childadded`,child:null},di={type:`childremoved`,child:null},fi=!0,pi=!0,mi=class e extends an{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wr++}),this.uuid=un(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new W,n=new Sr,r=new vn,i=new W(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new q},normalMatrix:{value:new G}}),this.matrix=new q,this.matrixWorld=new q,this.matrixAutoUpdate=fi,this.matrixWorldAutoUpdate=pi,this.matrixWorldNeedsUpdate=!1,this.layers=new Cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.multiply(Er),this}rotateOnWorldAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.premultiply(Er),this}rotateX(e){return this.rotateOnAxis(ai,e)}rotateY(e){return this.rotateOnAxis(oi,e)}rotateZ(e){return this.rotateOnAxis(si,e)}translateOnAxis(e,t){return Tr.copy(e).applyQuaternion(this.quaternion),this.position.add(Tr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ai,e)}translateY(e){return this.translateOnAxis(oi,e)}translateZ(e){return this.translateOnAxis(si,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ti.copy(e):ti.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ni.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(ni,ti,this.up):ei.lookAt(ti,ni,this.up),this.quaternion.setFromRotationMatrix(ei),r&&(ei.extractRotation(r.matrixWorld),Er.setFromRotationMatrix(ei),this.quaternion.premultiply(Er.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?V(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ci),ui.child=e,this.dispatchEvent(ui),ui.child=null):V(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(li),di.child=e,this.dispatchEvent(di),di.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ci),ui.child=e,this.dispatchEvent(ui),ui.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ni,e,ri),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ni,ii,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return nn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),fi}static set DEFAULT_MATRIX_AUTO_UPDATE(e){nn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),fi=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return nn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),pi}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){nn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),pi=e}};mi.DEFAULT_UP=new W(0,1,0);var hi=class extends mi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},gi={type:`move`},_i=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(gi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new hi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},vi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},yi={h:0,s:0,l:0},bi={h:0,s:0,l:0};function xi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var J=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,K.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=K.workingColorSpace){return this.r=e,this.g=t,this.b=n,K.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=K.workingColorSpace){if(e=dn(e,1),t=H(t,0,1),n=H(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=xi(i,r,e+1/3),this.g=xi(i,r,e),this.b=xi(i,r,e-1/3)}return K.colorSpaceToWorking(this,r),this}setStyle(e,t=vt){function n(t){t!==void 0&&parseFloat(t)<1&&B(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:B(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);B(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vt){let n=vi[e.toLowerCase()];return n===void 0?B(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wn(e.r),this.g=wn(e.g),this.b=wn(e.b),this}copyLinearToSRGB(e){return this.r=Tn(e.r),this.g=Tn(e.g),this.b=Tn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vt){return K.workingToColorSpace(Si.copy(this),e),Math.round(H(Si.r*255,0,255))*65536+Math.round(H(Si.g*255,0,255))*256+Math.round(H(Si.b*255,0,255))}getHexString(e=vt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=K.workingColorSpace){K.workingToColorSpace(Si.copy(this),t);let n=Si.r,r=Si.g,i=Si.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=K.workingColorSpace){return K.workingToColorSpace(Si.copy(this),t),e.r=Si.r,e.g=Si.g,e.b=Si.b,e}getStyle(e=vt){K.workingToColorSpace(Si.copy(this),e);let t=Si.r,n=Si.g,r=Si.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(yi),this.setHSL(yi.h+e,yi.s+t,yi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(yi),e.getHSL(bi),yi.s===0&&(yi.h=bi.h),bi.s===0&&(bi.h=yi.h);let n=fn(yi.h,bi.h,t),r=fn(yi.s,bi.s,t),i=fn(yi.l,bi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Si=new J;J.NAMES=vi;var Ci=class extends mi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sr,this.environmentIntensity=1,this.environmentRotation=new Sr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},wi=new W,Ti=new W,Ei=new W,ea=new W,ta=new W,na=new W,ra=new W,ia=new W,aa=new W,oa=new W,sa=new sr,ca=new sr,la=new sr,ua=class e{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),wi.subVectors(e,t),r.cross(wi);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){wi.subVectors(r,t),Ti.subVectors(n,t),Ei.subVectors(e,t);let a=wi.dot(wi),o=wi.dot(Ti),s=wi.dot(Ei),c=Ti.dot(Ti),l=Ti.dot(Ei),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ea)!==null&&ea.x>=0&&ea.y>=0&&ea.x+ea.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ea)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ea.x),s.addScaledVector(a,ea.y),s.addScaledVector(o,ea.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return sa.setScalar(0),ca.setScalar(0),la.setScalar(0),sa.fromBufferAttribute(e,t),ca.fromBufferAttribute(e,n),la.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(sa,i.x),a.addScaledVector(ca,i.y),a.addScaledVector(la,i.z),a}static isFrontFacing(e,t,n,r){return wi.subVectors(n,t),Ti.subVectors(e,t),wi.cross(Ti).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wi.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),wi.cross(Ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ta.subVectors(r,n),na.subVectors(i,n),ia.subVectors(e,n);let s=ta.dot(ia),c=na.dot(ia);if(s<=0&&c<=0)return t.copy(n);aa.subVectors(e,r);let l=ta.dot(aa),u=na.dot(aa);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ta,a);oa.subVectors(e,i);let f=ta.dot(oa),p=na.dot(oa);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(na,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ra.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ra,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ta,a).addScaledVector(na,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},da=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(pa.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(pa.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=pa.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,pa):pa.fromBufferAttribute(r,t),pa.applyMatrix4(e.matrixWorld),this.expandByPoint(pa);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ma.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ma.copy(e.boundingBox)),ma.applyMatrix4(e.matrixWorld),this.union(ma)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,pa),pa.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(xa),Sa.subVectors(this.max,xa),ha.subVectors(e.a,xa),ga.subVectors(e.b,xa),_a.subVectors(e.c,xa),!Ea(Ta,ha,ga,_a,Sa)))return!1;va.subVectors(ga,ha),ya.subVectors(_a,ga),ba.subVectors(ha,_a);let t=[0,-va.z,va.y,0,-ya.z,ya.y,0,-ba.z,ba.y,va.z,0,-va.x,ya.z,0,-ya.x,ba.z,0,-ba.x,-va.y,va.x,0,-ya.y,ya.x,0,-ba.y,ba.x,0];return Ea(t,ha,ga,_a,Sa)?(Ca.crossVectors(va,ya),t=[Ca.x,Ca.y,Ca.z],Ea(t,ha,ga,_a,Sa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pa).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pa).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(fa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fa)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},fa=[new W,new W,new W,new W,new W,new W,new W,new W],pa=new W,ma=new da,ha=new W,ga=new W,_a=new W,va=new W,ya=new W,ba=new W,xa=new W,Sa=new W,Ca=new W,wa=new W,Ta=[1,0,0,0,1,0,0,0,1];function Ea(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){wa.fromArray(e,a);let o=i.x*Math.abs(wa.x)+i.y*Math.abs(wa.y)+i.z*Math.abs(wa.z),s=t.dot(wa),c=n.dot(wa),l=r.dot(wa);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var eo=new W,to=new U,no=0,ro=class extends an{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:no++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Ct,this.updateRanges=[],this.gpuType=w,this.version=0,this._normalizationScale=e===void 0?void 0:mn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)to.fromBufferAttribute(this,t),to.applyMatrix3(e),this.setXY(t,to.x,to.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)eo.fromBufferAttribute(this,t),eo.applyMatrix3(e),this.setXYZ(t,eo.x,eo.y,eo.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)eo.fromBufferAttribute(this,t),eo.applyMatrix4(e),this.setXYZ(t,eo.x,eo.y,eo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)eo.fromBufferAttribute(this,t),eo.applyNormalMatrix(e),this.setXYZ(t,eo.x,eo.y,eo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)eo.fromBufferAttribute(this,t),eo.transformDirection(e),this.setXYZ(t,eo.x,eo.y,eo.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?hn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?gn(e,this.array):Math.round(e*t)}},io=class extends ro{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ao=class extends ro{constructor(e,t,n){super(new Uint32Array(e),t,n)}},oo=class extends ro{constructor(e,t,n){super(new Float32Array(e),t,n)}},so=new da,co=new W,lo=new W,uo=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?so.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;co.subVectors(e,this.center);let t=co.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(co,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(co.copy(e.center).add(lo)),this.expandByPoint(co.copy(e.center).sub(lo)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},fo=0,po=new q,mo=new mi,ho=new W,go=new da,_o=new da,vo=new W,yo=new W,bo=new W,xo=class e extends an{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fo++}),this.uuid=un(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?ao:io)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new G().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return po.makeRotationFromQuaternion(e),this.applyMatrix4(po),this}rotateX(e){return po.makeRotationX(e),this.applyMatrix4(po),this}rotateY(e){return po.makeRotationY(e),this.applyMatrix4(po),this}rotateZ(e){return po.makeRotationZ(e),this.applyMatrix4(po),this}translate(e,t,n){return po.makeTranslation(e,t,n),this.applyMatrix4(po),this}scale(e,t,n){return po.makeScale(e,t,n),this.applyMatrix4(po),this}lookAt(e){return mo.lookAt(e),mo.updateMatrix(),this.applyMatrix4(mo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ho).negate(),this.translate(ho.x,ho.y,ho.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new oo(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&B(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new da);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];go.setFromBufferAttribute(n),this.morphTargetsRelative?(yo.addVectors(this.boundingBox.min,go.min),bo.addVectors(this.boundingBox.max,go.max),this.boundingBox.expandByPoint(yo),this.boundingBox.expandByPoint(bo)):(this.boundingBox.expandByPoint(go.min),this.boundingBox.expandByPoint(go.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&V(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new uo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new W,1/0);else if(e){let n=this.boundingSphere.center;if(go.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];_o.setFromBufferAttribute(n),this.morphTargetsRelative?(yo.addVectors(go.min,_o.min),bo.addVectors(go.max,_o.max),go.expandByPoint(yo),go.expandByPoint(bo)):(go.expandByPoint(_o.min),go.expandByPoint(_o.max))}go.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)vo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(vo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)vo.fromBufferAttribute(a,t),o&&(ho.fromBufferAttribute(e,t),vo.add(ho)),r=Math.max(r,n.distanceToSquared(vo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&V(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){V(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new ro(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new W,s[e]=new W;let l=new W,u=new W,d=new W,f=new U,p=new U,m=new U,h=new W,g=new W;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new W,b=new W,x=new W,S=new W;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new ro(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new W,i=new W,a=new W,o=new W,s=new W,c=new W,l=new W,u=new W;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)vo.fromBufferAttribute(e,t),vo.normalize(),e.setXYZ(t,vo.x,vo.y,vo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ro(a,r,i)}if(this.index===null)return B(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},So=new W,Co=new W,wo=new G,To=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=So.subVectors(n,t).cross(Co.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(So),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||wo.getNormalMatrix(e),r=this.coplanarPoint(So).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Eo=0,es=class extends an{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Eo++}),this.uuid=un(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new J(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=St,this.stencilZFail=St,this.stencilZPass=St,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){B(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new J().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new To().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new U().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new U().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ts=new W,ns=new W,rs=new W,is=new W,as=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ts)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ts.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ts.copy(this.origin).addScaledVector(this.direction,t),ts.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ns.copy(e).add(t).multiplyScalar(.5),rs.copy(t).sub(e).normalize(),is.copy(this.origin).sub(ns);let i=e.distanceTo(t)*.5,a=-this.direction.dot(rs),o=is.dot(this.direction),s=-is.dot(rs),c=is.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ns).addScaledVector(rs,d),f}intersectSphere(e,t){if(e.radius<0)return null;ts.subVectors(e.center,this.origin);let n=ts.dot(this.direction),r=ts.dot(ts)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ts)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,ee,k,A,j,M;if(y>=b&&y>=x?(w=s,D=u,k=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,ee=h,A=_,j=v):(S=l,C=c,T=f,E=d,O=h,ee=m,A=v,j=_)):b>=x?(w=c,D=d,k=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,ee=p,A=v,j=g):(S=s,C=l,T=u,E=f,O=p,ee=h,A=g,j=v)):(w=l,D=f,k=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,ee=m,A=g,j=_):(S=c,C=s,T=d,E=u,O=m,ee=p,A=_,j=g)),w===0)return null;let N=S/w,P=C/w,te=1/w,ne=T-N*D,re=E-P*D,ie=O-N*k,ae=ee-P*k,F=A-N*M,oe=j-P*M,se=F*ae-oe*ie,ce=ne*oe-re*F,le=ie*re-ae*ne;if(r){if(se<0||ce<0||le<0)return null}else if((se<0||ce<0||le<0)&&(se>0||ce>0||le>0))return null;let ue=se+ce+le;if(ue===0)return null;let de=te*(se*D+ce*k+le*M);return(ue>0?de<0:de>0)?null:this.at(de/ue,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},os=class extends es{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new J(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ss=new q,cs=new as,ls=new uo,us=new W,ds=new W,fs=new W,ps=new W,ms=new W,hs=new W,gs=new W,_s=new U,vs=new U,ys=new U,bs=new sr,xs=new sr,Ss=new W,Cs=new W,ws=class extends mi{constructor(e=new xo,t=new os){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){xs.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(bs.fromBufferAttribute(a[e],t),o?xs.addScaledVector(bs,r):xs.addScaledVector(bs.sub(n),r))}n.add(xs)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ls.copy(n.boundingSphere),ls.applyMatrix4(i),cs.copy(e.ray).recast(e.near),ls.containsPoint(cs.origin)===!1&&(cs.intersectSphere(ls,us)===null||cs.origin.distanceToSquared(us)>(e.far-e.near)**2)||(ss.copy(i).invert(),cs.copy(e.ray).applyMatrix4(ss),(n.boundingBox===null||cs.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,cs)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=Ts(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=Ts(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=Ts(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=Ts(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Ts(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,ds),e.getVertexAttribute(`position`,c,fs),e.getVertexAttribute(`position`,l,ps);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;Cs.copy(s),Cs.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Cs);return c<n.near||c>n.far?null:{distance:c,point:Cs.clone(),object:e}}(e,t,n,r,ds,fs,ps,Ss);if(u){let t=new W;ua.getBarycoord(Ss,ds,fs,ps,t),i&&(e.getVertexAttribute(`uv`,s,_s),e.getVertexAttribute(`uv`,c,vs),e.getVertexAttribute(`uv`,l,ys),u.uv=new U().addScaledVector(_s,t.x).addScaledVector(vs,t.y).addScaledVector(ys,t.z)),a&&(e.getVertexAttribute(`uv1`,s,_s),e.getVertexAttribute(`uv1`,c,vs),e.getVertexAttribute(`uv1`,l,ys),u.uv1=new U().addScaledVector(_s,t.x).addScaledVector(vs,t.y).addScaledVector(ys,t.z)),o&&(e.getVertexAttribute(`normal`,s,ms),e.getVertexAttribute(`normal`,c,hs),e.getVertexAttribute(`normal`,l,gs),u.normal=new W().addScaledVector(ms,t.x).addScaledVector(hs,t.y).addScaledVector(gs,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new W,materialIndex:0};ua.getNormal(ds,fs,ps,n.normal),u.face=n,u.barycoord=t}return u}var Es=class extends or{constructor(e=null,t=1,n=1,r,i,a,o,s,c=f,l=f,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ec=class extends ro{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},tc=new q,nc=new q,rc=[],ic=new da,ac=new q,oc=new ws,sc=new uo,cc=class extends ws{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ec(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,ac)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new da),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,tc),ic.copy(e.boundingBox).applyMatrix4(tc),this.boundingBox.union(ic)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new uo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,tc),sc.copy(e.boundingSphere).applyMatrix4(tc),this.boundingSphere.union(sc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(oc.geometry=this.geometry,oc.material=this.material,oc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sc.copy(this.boundingSphere),sc.applyMatrix4(n),e.ray.intersectsSphere(sc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,tc),nc.multiplyMatrices(n,tc),oc.matrixWorld=nc,oc.raycast(e,rc);for(let e=0,n=rc.length;e<n;e++){let n=rc[e];n.instanceId=i,n.object=this,t.push(n)}rc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ec(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Es(new Float32Array(r*this.count),r,this.count,te,w));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},lc=new uo,uc=new U(.5,.5),dc=new W,fc=class{constructor(e=new To,t=new To,n=new To,r=new To,i=new To,a=new To){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=wt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),lc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),lc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(lc)}intersectsSprite(e){return lc.center.set(0,0,0),lc.radius=.7071067811865476+uc.distanceTo(e.center),lc.applyMatrix4(e.matrixWorld),this.intersectsSphere(lc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(dc.x=r.normal.x>0?e.max.x:e.min.x,dc.y=r.normal.y>0?e.max.y:e.min.y,dc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(dc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},pc=new q,mc=class e{constructor(){this.coordinateSystem=wt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];pc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new fc),n[e].setFromProjectionMatrix(pc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new fc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},hc=class extends es{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new J(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},gc=new W,_c=new W,vc=new q,yc=new as,bc=new uo,xc=new W,Sc=new W,Cc=class extends mi{constructor(e=new xo,t=new hc){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)gc.fromBufferAttribute(t,e-1),_c.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=gc.distanceTo(_c);e.setAttribute(`lineDistance`,new oo(n,1))}else B(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bc.copy(n.boundingSphere),bc.applyMatrix4(r),bc.radius+=i,e.ray.intersectsSphere(bc)===!1)return;vc.copy(r).invert(),yc.copy(e.ray).applyMatrix4(vc);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=wc(this,e,yc,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=wc(this,e,yc,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=wc(this,e,yc,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=wc(this,e,yc,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function wc(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(gc.fromBufferAttribute(s,i),_c.fromBufferAttribute(s,a),n.distanceSqToSegment(gc,_c,xc,Sc)>r)return;xc.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(xc);if(!(c<t.near||c>t.far))return{distance:c,point:Sc.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Tc=new W,Ec=new W,el=class extends Cc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)Tc.fromBufferAttribute(t,e),Ec.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+Tc.distanceTo(Ec);e.setAttribute(`lineDistance`,new oo(n,1))}else B(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},tl=class extends or{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},nl=class extends or{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},rl=class extends or{constructor(e,t,n=C,r,i,a,o=f,s=f,c,l=N,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new nr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},il=class extends rl{constructor(e,t=C,n=301,r,i,a=f,o=f,s,c=N){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},al=class extends or{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ol=class e extends xo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new oo(c,3)),this.setAttribute(`normal`,new oo(l,3)),this.setAttribute(`uv`,new oo(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new W;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},sl=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){B(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new U:new W);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new W,r=[],i=[],a=[],o=new W,s=new q;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new W)}i[0]=new W,a[0]=new W;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(H(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(H(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function n(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var ll=new W,ul=new W,dl=new n,fl=new n,pl=new n,ml=class extends sl{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new W){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(ul.subVectors(n[0],n[1]).add(n[0]),s=ul);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(ll.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=ll),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),dl.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),fl.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),pl.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(dl.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),fl.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),pl.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(dl.calc(o),fl.calc(o),pl.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new W().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function hl(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=gl(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=gl(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(eu(o))}i.sort(Cl);for(let e=0;e<i.length;e++)n=wl(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return vl(a,o,n,s,c,l,0),o}function gl(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=du(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=du(i/r|0,e[i],e[i+1],a);return a&&au(a,a.next)&&(fu(a),a=a.next),a}function _l(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(au(n,n.next)||iu(n.prev,n,n.next)===0)){if(fu(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function vl(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=El(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?bl(e,r,i,a):yl(e))t.push(c.i,e.i,l.i),fu(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=xl(_l(e),t),vl(e,t,n,r,i,a,2)):o===2&&Sl(e,t,n,r,i,a):vl(_l(e),t,n,r,i,a,1);break}}}function yl(e){let t=e.prev,n=e.next;if(iu(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&nu(r,o,i,s,a,c,p.x,p.y)&&iu(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function bl(e,t,n,r){let i=e.prev,a=e.next;if(iu(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=El(f,p,t,n,r),_=El(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&nu(o,l,s,u,c,d,v.x,v.y)&&iu(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&nu(o,l,s,u,c,d,y.x,y.y)&&iu(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&nu(o,l,s,u,c,d,v.x,v.y)&&iu(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&nu(o,l,s,u,c,d,y.x,y.y)&&iu(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function xl(e,t){let n=e;do{let r=n.prev,i=n.next.next;!au(r,i)&&ou(r,n,n.next,i)&&lu(r,i)&&lu(i,r)&&(t.push(r.i,n.i,i.i),fu(n),fu(n.next),n=e=i),n=n.next}while(n!==e);return _l(n)}function Sl(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&ru(o,e)){let s=uu(o,e);o=_l(o,o.next),s=_l(s,s.next),vl(o,t,n,r,i,a,0),vl(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Cl(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function wl(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(au(e,n))return n;do{if(au(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&tu(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);lu(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&Tl(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=uu(n,e);return _l(r,r.next),_l(n,n.next)}function Tl(e,t){return iu(e.prev,e,t.prev)<0&&iu(t.next,e,e.next)<0}function El(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function eu(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function tu(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function nu(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&tu(e,t,n,r,i,a,o,s)}function ru(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&ou(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(lu(e,t)&&lu(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(iu(e.prev,e,t.prev)||iu(e,t.prev,t))||au(e,t)&&iu(e.prev,e,e.next)>0&&iu(t.prev,t,t.next)>0)}function iu(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function au(e,t){return e.x===t.x&&e.y===t.y}function ou(e,t,n,r){let i=cu(iu(e,t,n)),a=cu(iu(e,t,r)),o=cu(iu(n,r,e)),s=cu(iu(n,r,t));return!!(i!==a&&o!==s||i===0&&su(e,n,t)||a===0&&su(e,r,t)||o===0&&su(n,e,r)||s===0&&su(n,t,r))}function su(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function cu(e){return e>0?1:e<0?-1:0}function lu(e,t){return iu(e.prev,e,e.next)<0?iu(e,t,e.next)>=0&&iu(e,e.prev,t)>=0:iu(e,t,e.prev)<0||iu(e,e.next,t)<0}function uu(e,t){let n=pu(e.i,e.x,e.y),r=pu(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function du(e,t,n,r){let i=pu(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function fu(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function pu(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var mu=class{static triangulate(e,t,n=2){return hl(e,t,n)}},hu=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];gu(e),_u(n,e);let a=e.length;t.forEach(gu);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,_u(n,t[e]);let o=mu.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function gu(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function _u(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var vu=class e extends xo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new oo(p,3)),this.setAttribute(`normal`,new oo(m,3)),this.setAttribute(`uv`,new oo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},yu=class e extends xo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new W,d=new W,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new oo(p,3)),this.setAttribute(`normal`,new oo(m,3)),this.setAttribute(`uv`,new oo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function bu(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Su(i))i.isRenderTargetTexture?(B(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Su(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function r(e){let t={};for(let n=0;n<e.length;n++){let r=bu(e[n]);for(let e in r)t[e]=r[e]}return t}function Su(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Cu(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:K.workingColorSpace}var wu={clone:bu,merge:r},Tu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Eu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ed=class extends es{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tu,this.fragmentShader=Eu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bu(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new J().setHex(r.value);break;case`v2`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new sr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new q().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},td=class extends ed{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},nd=class extends es{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new J(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new J(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},rd=class extends es{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=_t,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},id=class extends es{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ad(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function od(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var sd=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},cd=class extends sd{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mt,endingEnd:mt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ht:i=e,o=2*t-n;break;case gt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ht:a=e,s=2*n-t;break;case gt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},ld=class extends sd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ud=class extends sd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},dd=class extends sd{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=md(n,t,g,y,r);i[p]=fd(x,o,_,b,m)}return i}};function fd(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function pd(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function md(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=fd(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=pd(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var hd=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ad(t,this.TimeBufferType),this.values=ad(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ad(e.times,Array),values:ad(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),od(e.settings)&&(n.settings={inTangents:ad(e.settings.inTangents,Array),outTangents:ad(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ud(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ld(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new cd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new dd(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case L:t=this.InterpolantFactoryMethodDiscrete;break;case pt:t=this.InterpolantFactoryMethodLinear;break;case R:t=this.InterpolantFactoryMethodSmooth;break;case z:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return B(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return L;case this.InterpolantFactoryMethodLinear:return pt;case this.InterpolantFactoryMethodSmooth:return R;case this.InterpolantFactoryMethodBezier:return z}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;od(this.settings)&&(gd(this.settings.inTangents,e),gd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;od(this.settings)&&(_d(this.settings.inTangents,e),_d(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(V(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(V(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){V(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){V(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){V(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===R,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,od(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function gd(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function _d(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}hd.prototype.ValueTypeName=``,hd.prototype.TimeBufferType=Float32Array,hd.prototype.ValueBufferType=Float32Array,hd.prototype.DefaultInterpolation=pt;var vd=class extends hd{constructor(e,t,n){super(e,t,n)}};vd.prototype.ValueTypeName=`bool`,vd.prototype.ValueBufferType=Array,vd.prototype.DefaultInterpolation=L,vd.prototype.InterpolantFactoryMethodLinear=void 0,vd.prototype.InterpolantFactoryMethodSmooth=void 0;var yd=class extends hd{constructor(e,t,n,r){super(e,t,n,r)}};yd.prototype.ValueTypeName=`color`;var bd=class extends hd{constructor(e,t,n,r){super(e,t,n,r)}};bd.prototype.ValueTypeName=`number`;var xd=class extends sd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)vn.slerpFlat(i,0,a,c-o,a,c,s);return i}},Sd=class extends hd{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new xd(this.times,this.values,this.getValueSize(),e)}};Sd.prototype.ValueTypeName=`quaternion`,Sd.prototype.InterpolantFactoryMethodSmooth=void 0;var Cd=class extends hd{constructor(e,t,n){super(e,t,n)}};Cd.prototype.ValueTypeName=`string`,Cd.prototype.ValueBufferType=Array,Cd.prototype.DefaultInterpolation=L,Cd.prototype.InterpolantFactoryMethodLinear=void 0,Cd.prototype.InterpolantFactoryMethodSmooth=void 0;var wd=class extends hd{constructor(e,t,n,r){super(e,t,n,r)}};wd.prototype.ValueTypeName=`vector`;var Td={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(Ed(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!Ed(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Ed(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var ef=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},tf=class{constructor(e){this.manager=e===void 0?ef:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};tf.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var nf=new WeakMap,rf=class extends tf{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Td.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=nf.get(a);e===void 0&&(e=[],nf.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=Tt(`img`);function s(){l(),t&&t(this);let n=nf.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}nf.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),Td.remove(`image:${e}`);let n=nf.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}nf.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Td.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},af=class extends tf{constructor(e){super(e)}load(e,t,n,r){let i=new or,a=new rf(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},of=class extends mi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new J(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},sf=class extends of{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(mi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new J(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},cf=new q,lf=new W,uf=new W,df=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new U(512,512),this.mapType=v,this.map=null,this.mapPass=null,this.matrix=new q,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fc,this._frameExtents=new U(1,1),this._viewportCount=1,this._viewports=[new sr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;lf.setFromMatrixPosition(e.matrixWorld),t.position.copy(lf),uf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(uf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){cf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(cf,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(cf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ff=new W,pf=new vn,mf=new W,hf=class extends mi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new q,this.projectionMatrix=new q,this.projectionMatrixInverse=new q,this.coordinateSystem=wt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ff,pf,mf),mf.x===1&&mf.y===1&&mf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ff,pf,mf.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ff,pf,mf),mf.x===1&&mf.y===1&&mf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ff,pf,mf.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},gf=new W,_f=new U,vf=new U,yf=class extends hf{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ln*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(cn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ln*2*Math.atan(Math.tan(cn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){gf.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gf.x,gf.y).multiplyScalar(-e/gf.z),gf.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gf.x,gf.y).multiplyScalar(-e/gf.z)}getViewSize(e,t){return this.getViewBounds(e,_f,vf),t.subVectors(vf,_f)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(cn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},bf=class extends hf{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},xf=class extends df{constructor(){super(new bf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Sf=class extends of{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(mi.DEFAULT_UP),this.updateMatrix(),this.target=new mi,this.shadow=new xf}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Cf=-90,wf=1,Tf=class extends mi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new yf(Cf,wf,e,t);r.layers=this.layers,this.add(r);let i=new yf(Cf,wf,e,t);i.layers=this.layers,this.add(i);let a=new yf(Cf,wf,e,t);a.layers=this.layers,this.add(a);let o=new yf(Cf,wf,e,t);o.layers=this.layers,this.add(o);let s=new yf(Cf,wf,e,t);s.layers=this.layers,this.add(s);let c=new yf(Cf,wf,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ef=class extends yf{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ep=RegExp(`[\\[\\]\\.:\\/]`,`g`),tp=`[^\\[\\]\\.:\\/]`,np=`((?:WC+[\\/:])*)`.replace(`WC`,tp),rp=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,tp),ip=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,tp),ap=RegExp(`^`+np+`([^\\[\\]:\\/]+)?`+rp+ip+`$`),op=[`material`,`materials`,`bones`,`map`],sp=[`__proto__`,`constructor`,`prototype`],cp=class{constructor(e,t,n){let r=n||lp.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},lp=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(ep,``)}static parseTrackName(e){let t=ap.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);op.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){B(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(sp.includes(r)||sp.includes(n.objectIndex)||sp.includes(i)||sp.includes(a)){V(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){V(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){V(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){V(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){V(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){V(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){V(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){V(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};lp.Composite=cp,lp.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},lp.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},lp.prototype.GetterByBindingType=[lp.prototype._getValue_direct,lp.prototype._getValue_array,lp.prototype._getValue_arrayElement,lp.prototype._getValue_toArray],lp.prototype.SetterByBindingTypeAndVersioning=[[lp.prototype._setValue_direct,lp.prototype._setValue_direct_setNeedsUpdate,lp.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[lp.prototype._setValue_array,lp.prototype._setValue_array_setNeedsUpdate,lp.prototype._setValue_array_setMatrixWorldNeedsUpdate],[lp.prototype._setValue_arrayElement,lp.prototype._setValue_arrayElement_setNeedsUpdate,lp.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[lp.prototype._setValue_fromArray,lp.prototype._setValue_fromArray_setNeedsUpdate,lp.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var up=new q,dp=class{constructor(e,t,n=0,r=1/0){this.ray=new as(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Cr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):V(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return up.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(up),this}intersectObject(e,t=!0,n=[]){return pp(e,this,n,t),n.sort(fp),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)pp(e[r],this,n,t);return n.sort(fp),n}};function fp(e,t){return e.distance-t.distance}function pp(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)pp(r[e],t,n,!0)}}var mp=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=H(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(H(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var hp=class extends an{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function gp(e,t,n,r){let i=function(e){switch(e){case v:case y:return{byteLength:1,components:1};case x:case b:case T:return{byteLength:2,components:1};case E:case D:return{byteLength:2,components:4};case C:case S:case w:return{byteLength:4,components:1};case ee:case k:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case A:return e*t;case te:case ne:return e*t/i.components*i.byteLength;case re:case ie:return e*t*2/i.components*i.byteLength;case j:return e*t*3/i.components*i.byteLength;case M:case ae:return e*t*4/i.components*i.byteLength;case F:case oe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case se:case ce:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ue:case fe:return Math.max(e,16)*Math.max(t,8)/4;case le:case de:return Math.max(e,8)*Math.max(t,8)/2;case pe:case me:case ge:case _e:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case he:case ve:case ye:case be:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case xe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Se:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Ce:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case we:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Te:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Ee:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case et:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case tt:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case nt:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case rt:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case it:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case at:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case ot:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case st:case ct:case lt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case I:case ut:return Math.ceil(e/4)*Math.ceil(t/4)*8;case dt:case ft:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?B(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function _p(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function vp(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var Y={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},yp=class extends lr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new tl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new ol(5,5,5),i=new ed({name:`CubemapFromEquirect`,uniforms:bu(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ws(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=h),new Tf(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},bp=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Tf(1,10,null),this._boxMesh=new ws(new ol(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=wp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Cp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function xp(e,t,n){return new yp(e,{minFilter:_,generateMipmaps:t,type:T,colorSpace:yt,depthBuffer:n})}function Sp(e,t,n){return new ed({name:e,uniforms:t,vertexShader:Y.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Cp(e){return Sp(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function wp(e){return Sp(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Tp=256,Ep=256,em=512,tm=class{constructor(e){this._cubeMapGenerator=new bp(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(pn(6/i),16),Tp),o=Math.min(2*a,Ep),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=xp(a,!1,!1),n.texture.minFilter=h);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Sp(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(pn(n),Ep),em);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=xp(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},X={common:{diffuse:{value:new J(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new G}},envmap:{envMap:{value:null},envMapRotation:{value:new G},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new G}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new G}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new G},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new G},normalScale:{value:new U(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new G},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new G}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new G}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new G}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new J(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new J(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0},uvTransform:{value:new G}},sprite:{diffuse:{value:new J(0xffffff)},opacity:{value:1},center:{value:new U(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}}},nm={basic:{uniforms:r([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:Y.meshbasic_vert,fragmentShader:Y.meshbasic_frag},lambert:{uniforms:r([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new J(0)},envMapIntensity:{value:1}}]),vertexShader:Y.meshlambert_vert,fragmentShader:Y.meshlambert_frag},phong:{uniforms:r([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new J(0)},specular:{value:new J(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Y.meshphong_vert,fragmentShader:Y.meshphong_frag},standard:{uniforms:r([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new J(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag},toon:{uniforms:r([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new J(0)}}]),vertexShader:Y.meshtoon_vert,fragmentShader:Y.meshtoon_frag},matcap:{uniforms:r([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:Y.meshmatcap_vert,fragmentShader:Y.meshmatcap_frag},points:{uniforms:r([X.points,X.fog]),vertexShader:Y.points_vert,fragmentShader:Y.points_frag},dashed:{uniforms:r([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Y.linedashed_vert,fragmentShader:Y.linedashed_frag},depth:{uniforms:r([X.common,X.displacementmap]),vertexShader:Y.depth_vert,fragmentShader:Y.depth_frag},normal:{uniforms:r([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:Y.meshnormal_vert,fragmentShader:Y.meshnormal_frag},sprite:{uniforms:r([X.sprite,X.fog]),vertexShader:Y.sprite_vert,fragmentShader:Y.sprite_frag},background:{uniforms:{uvTransform:{value:new G},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Y.background_vert,fragmentShader:Y.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new G}},vertexShader:Y.backgroundCube_vert,fragmentShader:Y.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Y.cube_vert,fragmentShader:Y.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Y.equirect_vert,fragmentShader:Y.equirect_frag},distance:{uniforms:r([X.common,X.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Y.distance_vert,fragmentShader:Y.distance_frag},shadow:{uniforms:r([X.lights,X.fog,{color:{value:new J(0)},opacity:{value:1}}]),vertexShader:Y.shadow_vert,fragmentShader:Y.shadow_frag}};nm.physical={uniforms:r([nm.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new G},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new G},clearcoatNormalScale:{value:new U(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new G},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new G},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new G},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new G},sheen:{value:0},sheenColor:{value:new J(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new G},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new G},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new G},transmissionSamplerSize:{value:new U},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new G},attenuationDistance:{value:0},attenuationColor:{value:new J(0)},specularColor:{value:new J(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new G},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new G},anisotropyVector:{value:new U},anisotropyMap:{value:null},anisotropyMapTransform:{value:new G}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag};var rm={r:0,b:0,g:0},im=new q,am=new G;am.set(-1,0,0,0,1,0,0,0,1);function om(e,t,n,r,i,a){let o=new J(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new tm(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(rm,Cu(e)),n.buffers.color.setClear(rm.r,rm.g,rm.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new ws(new ol(1,1,1),new ed({name:`BackgroundCubeMaterial`,uniforms:bu(nm.backgroundCube.uniforms),vertexShader:nm.backgroundCube.vertexShader,fragmentShader:nm.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(im.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(am),l.material.toneMapped=K.getTransfer(i.colorSpace)!==xt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new ws(new vu(2,2),new ed({name:`BackgroundMaterial`,uniforms:bu(nm.background.uniforms),vertexShader:nm.background.vertexShader,fragmentShader:nm.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=K.getTransfer(i.colorSpace)!==xt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function sm(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function cm(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function lm(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(B(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&B(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&B(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function um(e){let t=this,n=null,r=0,i=!1,a=!1,o=new To,s=new G,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var dm=256,fm=3,pm=20,mm=256,hm=16,gm=3,_m=new W,vm=new J,ym=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new bp(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=_m}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(vm));let h=new Tf(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(dm,pn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?dm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=xp(e,!1,!1),n=Math.log2(e)-fm;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=xp(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Sp(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${mm}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=Sp(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hm}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/hm);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-gm)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(mm*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Sp(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${pm}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function bm(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new ym(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new ym(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new yp(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function xm(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&nn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Sm(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?ao:io)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function Cm(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function wm(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:V(`WebGLInfo: Unknown draw mode:`,r)}}}}function Tm(e,t,n){let r=new WeakMap,i=new sr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new ur(h,p,m,u);g.type=w,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new U(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function Em(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var eh={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function th(e,t,n,r,i,a){let o=new lr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new xo;u.setAttribute(`position`,new oo([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new oo([0,2,0,0,2,0],2));let d=new td({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new ws(u,d),p=new bf(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new lr(t,n,{type:T,depthBuffer:!1,stencilBuffer:!1}),c=new lr(t,n,{type:T,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new rl(t,n),a===!0&&(l.format=P,l.type=O)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},K.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=eh[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var nh=new or,rh=new rl(1,1),ih=new il(1),ah=new ur,oh=new t,sh=new tl,ch=[],lh=[],uh=new Float32Array(16),dh=new Float32Array(9),fh=new Float32Array(4);function ph(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=ch[i];if(a===void 0&&(a=new Float32Array(i),ch[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function mh(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function hh(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function gh(e,t){let n=lh[t];n===void 0&&(n=new Int32Array(t),lh[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function _h(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function vh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(mh(n,t))return;e.uniform2fv(this.addr,t),hh(n,t)}}function yh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(mh(n,t))return;e.uniform3fv(this.addr,t),hh(n,t)}}function bh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(mh(n,t))return;e.uniform4fv(this.addr,t),hh(n,t)}}function xh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(mh(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),hh(n,t)}else{if(mh(n,r))return;fh.set(r),e.uniformMatrix2fv(this.addr,!1,fh),hh(n,r)}}function Sh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(mh(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),hh(n,t)}else{if(mh(n,r))return;dh.set(r),e.uniformMatrix3fv(this.addr,!1,dh),hh(n,r)}}function Ch(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(mh(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),hh(n,t)}else{if(mh(n,r))return;uh.set(r),e.uniformMatrix4fv(this.addr,!1,uh),hh(n,r)}}function wh(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Th(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(mh(n,t))return;e.uniform2iv(this.addr,t),hh(n,t)}}function Eh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(mh(n,t))return;e.uniform3iv(this.addr,t),hh(n,t)}}function eg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(mh(n,t))return;e.uniform4iv(this.addr,t),hh(n,t)}}function tg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function ng(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(mh(n,t))return;e.uniform2uiv(this.addr,t),hh(n,t)}}function rg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(mh(n,t))return;e.uniform3uiv(this.addr,t),hh(n,t)}}function ig(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(mh(n,t))return;e.uniform4uiv(this.addr,t),hh(n,t)}}function ag(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function og(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?ag(rh):nh,n.setTexture2D(t||a,i)}function sg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||oh,i)}function cg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?ag(ih):sh,n.setTextureCube(t||a,i)}function lg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||ah,i)}function ug(e,t){e.uniform1fv(this.addr,t)}function dg(e,t){let n=ph(t,this.size,2);e.uniform2fv(this.addr,n)}function fg(e,t){let n=ph(t,this.size,3);e.uniform3fv(this.addr,n)}function pg(e,t){let n=ph(t,this.size,4);e.uniform4fv(this.addr,n)}function mg(e,t){let n=ph(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function hg(e,t){let n=ph(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function gg(e,t){let n=ph(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function _g(e,t){e.uniform1iv(this.addr,t)}function vg(e,t){e.uniform2iv(this.addr,t)}function yg(e,t){e.uniform3iv(this.addr,t)}function bg(e,t){e.uniform4iv(this.addr,t)}function xg(e,t){e.uniform1uiv(this.addr,t)}function Sg(e,t){e.uniform2uiv(this.addr,t)}function Cg(e,t){e.uniform3uiv(this.addr,t)}function wg(e,t){e.uniform4uiv(this.addr,t)}function Tg(e,t,n){let r=this.cache,i=t.length,a=gh(n,i),o;mh(r,a)||(e.uniform1iv(this.addr,a),hh(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?ag(rh):nh;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Eg(e,t,n){let r=this.cache,i=t.length,a=gh(n,i);mh(r,a)||(e.uniform1iv(this.addr,a),hh(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||oh,a[e])}function e_(e,t,n){let r=this.cache,i=t.length,a=gh(n,i),o;mh(r,a)||(e.uniform1iv(this.addr,a),hh(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?ag(ih):sh;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function t_(e,t,n){let r=this.cache,i=t.length,a=gh(n,i);mh(r,a)||(e.uniform1iv(this.addr,a),hh(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||ah,a[e])}var n_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return _h;case 35664:return vh;case 35665:return yh;case 35666:return bh;case 35674:return xh;case 35675:return Sh;case 35676:return Ch;case 5124:case 35670:return wh;case 35667:case 35671:return Th;case 35668:case 35672:return Eh;case 35669:case 35673:return eg;case 5125:return tg;case 36294:return ng;case 36295:return rg;case 36296:return ig;case 35678:case 36198:case 36298:case 36306:case 35682:return og;case 35679:case 36299:case 36307:return sg;case 35680:case 36300:case 36308:case 36293:return cg;case 36289:case 36303:case 36311:case 36292:return lg}}(t.type)}},r_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return ug;case 35664:return dg;case 35665:return fg;case 35666:return pg;case 35674:return mg;case 35675:return hg;case 35676:return gg;case 5124:case 35670:return _g;case 35667:case 35671:return vg;case 35668:case 35672:return yg;case 35669:case 35673:return bg;case 5125:return xg;case 36294:return Sg;case 36295:return Cg;case 36296:return wg;case 35678:case 36198:case 36298:case 36306:case 35682:return Tg;case 35679:case 36299:case 36307:return Eg;case 35680:case 36300:case 36308:case 36293:return e_;case 36289:case 36303:case 36311:case 36292:return t_}}(t.type)}},i_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},a_=/(\w+)(\])?(\[|\.)?/g;function o_(e,t){e.seq.push(t),e.map[t.id]=t}function s_(e,t,n){let r=e.name,i=r.length;for(a_.lastIndex=0;;){let a=a_.exec(r),o=a_.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){o_(n,l===void 0?new n_(s,e,t):new r_(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new i_(s),o_(n,e)),n=e}}}var c_=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);s_(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function l_(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var u_=37297,d_=0,f_=new G;function p_(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var m_={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},h_=new W;function g_(e){return e!==``}function __(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function v_(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var y_=/^[ \t]*#include +<([\w\d./]+)>/gm;function b_(e){return e.replace(y_,x_)}function x_(e,t){let n=Y[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return b_(n)}var S_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function C_(e){return e.replace(S_,w_)}function w_(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function T_(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var E_={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},e1={302:`ENVMAP_MODE_REFRACTION`},t1={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function n1(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return E_[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:e1[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:t1[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(g_).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(g_).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(g_).join(`
`)).length>0&&(g+=`
`)):(h=[T_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(g_).join(`
`),g=[T_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Y.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=m_[t];return n===void 0?(B(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Y.colorspace_pars_fragment,function(e,t){let n=function(e){K._getMatrix(f_,K.workingColorSpace,e);let t=`mat3( ${f_.elements.map(e=>e.toFixed(4))} )`;switch(K.getTransfer(e)){case bt:return[t,`LinearTransferOETF`];case xt:return[t,`sRGBTransferOETF`];default:return B(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(K.getLuminanceCoefficients(h_),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${h_.x.toFixed(4)}, ${h_.y.toFixed(4)}, ${h_.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(g_).join(`
`)),o=b_(o),o=__(o,n),o=v_(o,n),s=b_(s),s=__(s,n),s=v_(s,n),o=C_(o),s=C_(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=l_(i,i.VERTEX_SHADER,v),x=l_(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=p_(i,b,`vertex`),n=p_(i,x,`fragment`);V(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):B(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new c_(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,u_)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=d_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var r1=0,i1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new a1(e),t.set(e,n)),n}},a1=class{constructor(e){this.id=r1++,this.code=e,this.usedTimes=0}};function o1(e,t,n,r,i,a){let o=new Cr,s=new i1,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&B(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,ee,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=nm[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ee=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,te=!!i.matcap,ne=!!x,re=ne&&x.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,F=!!i.bumpMap&&i.wireframe===!1,oe=!!i.normalMap,se=!!i.displacementMap,ce=!!i.emissiveMap,le=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=de&&!!i.anisotropyMap,be=fe&&!!i.clearcoatMap,xe=fe&&!!i.clearcoatNormalMap,Se=fe&&!!i.clearcoatRoughnessMap,Ce=pe&&!!i.diffuseRoughnessMap,we=ge&&!!i.iridescenceMap,Te=ge&&!!i.iridescenceThicknessMap,Ee=_e&&!!i.sheenColorMap,et=_e&&!!i.sheenRoughnessMap,tt=!!i.specularMap,nt=!!i.specularColorMap,rt=!!i.specularIntensityMap,it=ve&&!!i.transmissionMap,at=ve&&!!i.thicknessMap,ot=!!i.gradientMap,st=!!i.alphaMap,ct=i.alphaTest>0,lt=!!i.alphaHash,I=!!i.extensions,ut=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ut=e.toneMapping);let dt=re?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ft={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:ee,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:K.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:te,envMap:ne,envMapMode:ne&&x.mapping,envMapPMREM:re,envMapMaxLod:re?dt.length-1:null,envMapSize:re?dt[0].width:null,aoMap:ie,lightMap:ae,bumpMap:F,normalMap:oe,displacementMap:se,emissiveMap:ce,normalMapObjectSpace:oe&&i.normalMapType===1,normalMapTangentSpace:oe&&i.normalMapType===0,packedNormalMap:oe&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:le,roughnessMap:ue,anisotropy:de,anisotropyMap:ye,clearcoat:fe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:pe,diffuseRoughnessMap:Ce,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:we,iridescenceThicknessMap:Te,sheen:_e,sheenColorMap:Ee,sheenRoughnessMap:et,specularMap:tt,specularColorMap:nt,specularIntensityMap:rt,transmission:ve,transmissionMap:it,thicknessMap:at,gradientMap:ot,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:st,alphaTest:ct,alphaHash:lt,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:F&&p(i.bumpMap.channel),normalMapUv:oe&&p(i.normalMap.channel),displacementMapUv:se&&p(i.displacementMap.channel),emissiveMapUv:ce&&p(i.emissiveMap.channel),metalnessMapUv:le&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ce&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:we&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:et&&p(i.sheenRoughnessMap.channel),specularMapUv:tt&&p(i.specularMap.channel),specularColorMapUv:nt&&p(i.specularColorMap.channel),specularIntensityMapUv:rt&&p(i.specularIntensityMap.channel),transmissionMapUv:it&&p(i.transmissionMap.channel),thicknessMapUv:at&&p(i.thicknessMap.channel),alphaMapUv:st&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(oe||de),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(P||st),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&oe===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ut,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&K.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&K.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:I&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(I&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ft.vertexUv1s=c.has(1),ft.vertexUv2s=c.has(2),ft.vertexUv3s=c.has(3),c.clear(),ft},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=nm[t];n=wu.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new n1(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function s1(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function c1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function l1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function u1(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||c1),r.length>1&&r.sort(t||l1),i.length>1&&i.sort(t||l1)}}}function d1(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new u1,e.set(t,[i])):n>=r.length?(i=new u1,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function f1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new W,color:new J};break;case`SpotLight`:n={position:new W,direction:new W,color:new J,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new W,color:new J,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new W,skyColor:new J,groundColor:new J};break;case`RectAreaLight`:n={color:new J,position:new W,halfWidth:new W,halfHeight:new W}}return e[t.id]=n,n}}}var p1=0;function m1(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function h1(e){let t=new f1,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new W,a=new q,o=new q;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(m1);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=X.LTC_FLOAT_1,r.rectAreaLTC2=X.LTC_FLOAT_2):(r.rectAreaLTC1=X.LTC_HALF_1,r.rectAreaLTC2=X.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=p1++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function g1(e){let t=new h1(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function _1(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new g1(e),t.set(n,[a])):r>=i.length?(a=new g1(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var v1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,y1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,b1=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],x1=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],S1=new q,C1=new W,w1=new W;function T1(e,t,n){let r=new fc,i=new U,a=new U,o=new sr,s=new rd,c=new id,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},p=new ed({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new U},radius:{value:4}},vertexShader:v1,fragmentShader:y1}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let g=new xo;g.setAttribute(`position`,new ro(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ws(g,p),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(t,n,s){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||t.length===0)return;this.type===2&&(B(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let m=y!==this.type;m&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){B(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let g=d.getFrameExtents();i.multiply(g),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/g.x),i.x=a.x*g.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/g.y),i.y=a.y*g.y,d.mapSize.y=a.y));let _=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=_,d.map===null||m===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){B(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new lr(i.x,i.y,{format:re,type:T,minFilter:h,magFilter:h,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new rl(i.x,i.y,w),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=N,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=f,d.map.depthTexture.magFilter=f}else l.isPointLight?(d.map=new yp(i.x),d.map.depthTexture=new il(i.x,C)):(d.map=new lr(i.x,i.y),d.map.depthTexture=new rl(i.x,i.y,C)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=N,this.type===1?(d.map.depthTexture.compareFunction=_?518:515,d.map.depthTexture.minFilter=h,d.map.depthTexture.magFilter=h):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=f,d.map.depthTexture.magFilter=f);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let v=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let y=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<v;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),C1.setFromMatrixPosition(l.matrixWorld),e.position.copy(C1),w1.copy(e.position),w1.add(b1[t]),e.up.copy(x1[t]),e.lookAt(w1),e.updateMatrixWorld(),n.makeTranslation(-C1.x,-C1.y,-C1.z),S1.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(S1,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(o)}r=d.getFrustum(t),S(n,s,i,l,y,this.type)}d.isPointLightShadow!==!0&&this.type===3&&b(d,s),d.needsUpdate=!1}y=this.type,v.needsUpdate=!1,e.setRenderTarget(c,l,d)};function b(n,r){let a=t.update(_);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null?n.mapPass=new lr(i.x,i.y,{format:re,type:T}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,_,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,m,_,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function S(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=x(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)S(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function E1(e,t){let n=new function(){let t=!1,n=new sr,r=null,i=new sr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?F(e.DEPTH_TEST):oe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=rn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?F(e.STENCIL_TEST):oe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new J(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,A=0,j=e.getParameter(e.VERSION);j.indexOf(`WebGL`)===-1?j.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),k=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(j)[1]),k=A>=1);let M=null,N={},P=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),ne=new sr().fromArray(P),re=new sr().fromArray(te);function ie(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ae={};ae[e.TEXTURE_2D]=ie(e.TEXTURE_2D,e.TEXTURE_2D,1),ae[e.TEXTURE_CUBE_MAP]=ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[e.TEXTURE_2D_ARRAY]=ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ae[e.TEXTURE_3D]=ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),F(e.DEPTH_TEST),r.setFunc(3),ue(!1),de(1),F(e.CULL_FACE),le(0);function F(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function oe(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let se={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};se[103]=e.MIN,se[104]=e.MAX;let ce={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function le(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(oe(e.BLEND),p=!1);else if(p===!1&&(F(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:V(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:V(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:V(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:V(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(se[n],se[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ce[r],ce[i],ce[o],ce[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ue(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function de(t){t===0?oe(e.CULL_FACE):(F(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function fe(t,n,i){t?(F(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):oe(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:F,disable:oe,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:le,setMaterial:function(t,a){t.side===2?oe(e.CULL_FACE):F(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ue(o),t.blending===1&&t.transparent===!1?le(0):le(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),fe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?F(e.SAMPLE_ALPHA_TO_COVERAGE):oe(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ue,setCullFace:de,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:fe,setScissorTest:function(t){t?F(e.SCISSOR_TEST):oe(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+ee-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+ee-1:M);let i=N[r];i===void 0&&(i={type:void 0,texture:void 0},N[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||ae[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=N[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},scissor:function(t){ne.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ne.copy(t))},viewport:function(t){re.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),re.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,N={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new J(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ne.set(0,0,e.canvas.width,e.canvas.height),re.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function e0(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new U,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):Tt(`canvas`)}function D(e,t,n){let r=1,i=we(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),B(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&B(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function ee(t){e.generateMipmap(t)}function k(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function A(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];B(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||B(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?bt:K.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function j(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,B(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function M(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function N(e){let t=new WeakRef(e);r.get(e).__ref=t,C.add(t),w.register(e,t,t)}function te(e){let t=r.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function ne(e){ie(e.target)}function re(e){ae(e.target)}function ie(e){e.removeEventListener(`dispose`,ne),te(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=S.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&F(e),Object.keys(i).length===0&&S.delete(n)}r.remove(e)}(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function ae(t){t.removeEventListener(`dispose`,re),te(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ie(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function F(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=S.get(i);delete a[n.__cacheKey],o.memory.textures--}let oe=0;function se(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)B(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)B(`WebGLRenderer: Texture marked for update but image is incomplete`);else{he(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ce(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=pe(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=K.getPrimaries(K.workingColorSpace),r=o.colorSpace===``?null:K.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=D(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=Ce(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=A(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=M(o,h),C;if(fe(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(v=j(o.format===P,o.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=o.mipmaps,y&&b){C.length>0&&S++;let t=we(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(o)&&o.mipmapsAutoUpdate===!0&&ee(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let le={[l]:e.REPEAT,[u]:e.CLAMP_TO_EDGE,[d]:e.MIRRORED_REPEAT},ue={[f]:e.NEAREST,[p]:e.NEAREST_MIPMAP_NEAREST,[m]:e.NEAREST_MIPMAP_LINEAR,[h]:e.LINEAR,[g]:e.LINEAR_MIPMAP_NEAREST,[_]:e.LINEAR_MIPMAP_LINEAR},de={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function fe(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&nn(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=f,s=s!==1003&&s!==1006&&a.mipmaps.length>0?p:f),e.texParameteri(n,e.TEXTURE_WRAP_S,le[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,le[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,le[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ue[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ue[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,de[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function pe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ne),N(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&F(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function me(e,t,n){return Math.floor(Math.floor(e/n)/t)}function he(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=pe(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=K.getPrimaries(K.workingColorSpace),r=o.colorSpace===``?null:K.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=D(o.image,!1,i.maxTextureSize);r=Ce(o,r);let f=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=A(o.internalFormat,f,p,o.normalized,o.colorSpace,o.isVideoTexture);fe(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,v=d.__version===void 0||l===!0,y=u.dataReady,x=M(o,r);if(o.isDepthTexture)m=j(o.format===P,o.type),v&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(o.isDataTexture){if(g.length>0){_&&v&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);o.generateMipmaps=!1}else _?(v&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),y&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=me(n.start,r.width,4),c=me(t.start,r.width,4);n.start<=i+1&&a===c&&me(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,g[0].width,g[0].height,r.depth);for(let t=0,i=g.length;t<i;t++)if(h=g[t],o.format!==1023){if(f!==null){if(_){if(y){if(o.layerUpdates.size>0){let r=gp(h.width,h.height,o.format,o.type);for(let i of o.layerUpdates){let a=h.data.subarray(i*r/h.data.BYTES_PER_ELEMENT,(i+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,h.width,h.height,1,f,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&v&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],o.format===1023?_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),y){if(o.layerUpdates.size>0){let t=gp(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,f,p,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(o.isData3DTexture)_?(v&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(o.isFramebufferTexture){if(v){if(_)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),b.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(v||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=we(g[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);o.generateMipmaps=!1}else if(_){if(v){let t=we(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);O(o)&&o.mipmapsAutoUpdate===!0&&ee(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ge(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=A(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Se(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,xe(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function _e(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=j(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Se(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,xe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=A(o.internalFormat,c,l,o.normalized,o.colorSpace);Se(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xe(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,xe(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ve(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ce(i.depthTexture,0):se(i.depthTexture,0);let u=c.__webglTexture,d=xe(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Se(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Se(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ye(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ve(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ve(i.__webglFramebuffer[0],t,0):ve(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),_e(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),_e(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let be=[];function xe(e){return Math.min(i.maxSamples,e.samples)}function Se(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Ce(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(K.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&B(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):V(`WebGLTextures: Unsupported texture color space:`,n)),t}function we(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=oe;return e>=i.maxTextures&&B(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),oe+=1,e},this.resetTextureUnits=function(){oe=0},this.getTextureUnits=function(){return oe},this.setTextureUnits=function(e){oe=e},this.setTexture2D=se,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?he(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?he(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ce,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ge(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ye(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,re),N(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Se(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=A(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=xe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),_e(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),fe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ge(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ge(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?ee(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),fe(c,a),ge(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),O(a)&&ee(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),fe(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ge(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ge(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?ee(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ye(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=k(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),ee(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Se(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(be.length=0,be.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&be.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,be))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=Se,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ae(t):ie(t))}C.clear(),b.clear()}}function t0(e,t){return{convert:function(n,r=``){let i,a=K.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var n0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,r0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,i0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new al(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ed({vertexShader:n0,fragmentShader:r0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ws(new vu(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},a0=class extends an{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new i0,g={},_=t.getContextAttributes(),y=null,b=null,x=[],S=[],w=new U,T=null,E=null,D=new yf;D.viewport=new sr;let ee=new yf;ee.viewport=new sr;let k=[D,ee],A=new Ef,j=null,te=null;function ne(e){let t=S.indexOf(e.inputSource);if(t===-1)return;let n=x[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function re(){r.removeEventListener(`select`,ne),r.removeEventListener(`selectstart`,ne),r.removeEventListener(`selectend`,ne),r.removeEventListener(`squeeze`,ne),r.removeEventListener(`squeezestart`,ne),r.removeEventListener(`squeezeend`,ne),r.removeEventListener(`end`,re),r.removeEventListener(`inputsourceschange`,ie);for(let e=0;e<x.length;e++){let t=S[e];t!==null&&(S[e]=null,x[e].disconnect(t))}j=null,te=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(y),f=null,d=null,u=null,r=null,b=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(w.width,w.height,!1),E!==null){let e=E.camera;e.fov=E.fov,e.zoom=E.zoom,e.updateProjectionMatrix(),E=null}n.dispatchEvent({type:`sessionend`})}function ie(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=S.indexOf(n);r>=0&&(S[r]=null,x[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=S.indexOf(n);if(r===-1){for(let e=0;e<x.length;e++)if(e>=S.length){S.push(n),r=e;break}else if(S[e]===null){S[e]=n,r=e;break}if(r===-1)break}let i=x[r];i&&i.connect(n)}}function ae(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=x[e];return t===void 0&&(t=new _i,x[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=x[e];return t===void 0&&(t=new _i,x[e]=t),t.getGripSpace()},this.getHand=function(e){let t=x[e];return t===void 0&&(t=new _i,x[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(y=e.getRenderTarget(),r.addEventListener(`select`,ne),r.addEventListener(`selectstart`,ne),r.addEventListener(`selectend`,ne),r.addEventListener(`squeeze`,ne),r.addEventListener(`squeezestart`,ne),r.addEventListener(`squeezeend`,ne),r.addEventListener(`end`,re),r.addEventListener(`inputsourceschange`,ie),_.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(w),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?P:N,a=_.stencil?O:C);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new lr(d.textureWidth,d.textureHeight,{format:M,type:v,depthTexture:new rl(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new lr(f.framebufferWidth,f.framebufferHeight,{format:M,type:v,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),oe.setContext(r),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),A.near=ee.near=D.near=t,A.far=ee.far=D.far=n,(j!==A.near||te!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),j=A.near,te=A.far),A.layers.mask=e.layers.mask|6,D.layers.mask=A.layers.mask&-5,ee.layers.mask=A.layers.mask&-3;let i=e.parent,a=A.cameras;ae(A,i);for(let e=0;e<a.length;e++)ae(a[e],i);A.projectionMatrix.copy(D.projectionMatrix),A.projectionMatrixInverse.copy(D.projectionMatrixInverse),E===null&&e.isPerspectiveCamera&&(E={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ln*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,A,i)},this.getCamera=function(){return A},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(A)},this.getCameraTexture=function(e){return g[e]};let F=null,oe=new _p;oe.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let i=!1;t.length!==A.cameras.length&&(A.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(b,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(b))}let o=k[n];o===void 0&&(o=new yf,o.layers.enable(n),o.viewport=new sr,k[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(A.matrix.copy(o.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),i===!0&&A.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new al,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<x.length;e++){let t=S[e],n=x[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}F&&F(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){F=e},this.dispose=function(){}}},o0=new q,s0=new G;s0.set(-1,0,0,0,1,0,0,0,1);function c0(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(o0.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(s0),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,Cu(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function l0(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?B(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):B(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var u0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),d0=null,f0=class{constructor(e={}){let{canvas:t=function(){let e=Tt(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:p=v}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);m=n.getContextAttributes().alpha}else m=a;let g=p,y=new Set([ae,ie,ne]),b=new Set([v,C,x,O,E,D]),S=new Uint32Array(4),w=new Int32Array(4),ee={textures:[],min:[],max:[],resolution:[],intensity:[]},k=null,A=null,j=[],M=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,te=!1,F=null,oe=null,se=null,ce=null;this._outputColorSpace=vt;let le=0,ue=0,de=null,fe=-1,pe=null,me=new sr,he=new sr,ge=null,_e=new J(0),ve=0,ye=t.width,be=t.height,xe=1,Se=null,Ce=null,we=new sr(0,0,ye,be),Te=new sr(0,0,ye,be),Ee=!1,et=new fc,tt=new mc,nt=!1,rt=!1,it=new q,at=new W,ot=new sr,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function lt(){return de===null?xe:1}let I=n;function ut(e,n){return t.getContext(e,n)}let dt,ft,L,pt,R,z,mt,ht,gt,_t,yt,bt,xt,St,Ct,Et,tn,nn,rn,an,on,sn,cn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:d};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,H,!1),t.addEventListener(`webglcontextrestored`,dn,!1),t.addEventListener(`webglcontextcreationerror`,fn,!1),I===null){let t=`webgl2`;if((I=ut(t,e))===null)throw ut(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ln()}catch(e){throw t.removeEventListener(`webglcontextlost`,H,!1),t.removeEventListener(`webglcontextrestored`,dn,!1),t.removeEventListener(`webglcontextcreationerror`,fn,!1),V(`WebGLRenderer: `+e.message),e}function ln(){dt=new xm(I),dt.init(),on=new t0(I,dt),ft=new lm(I,dt,e,on),L=new E1(I,dt),ft.reversedDepthBuffer&&f&&L.buffers.depth.setReversed(!0),oe=I.createFramebuffer(),se=I.createFramebuffer(),ce=I.createFramebuffer(),pt=new wm(I),R=new s1,z=new e0(I,dt,L,R,ft,on,pt),mt=new bm(P),ht=new vp(I),sn=new sm(I,ht),gt=new Sm(I,ht,pt,sn),_t=new Em(I,gt,ht,sn,pt),nn=new Tm(I,ft,z),Ct=new um(R),yt=new o1(P,mt,dt,ft,sn,Ct),bt=new c0(P,R),xt=new d1,St=new _1(dt),tn=new om(P,mt,L,_t,m,s),Et=new T1(P,_t,ft),cn=new l0(I,pt,ft,L),rn=new cm(I,dt,pt),an=new Cm(I,dt,pt),pt.programs=yt.programs,P.capabilities=ft,P.extensions=dt,P.properties=R,P.renderLists=xt,P.shadowMap=Et,P.state=L,P.info=pt}g!==1009&&(N=new th(g,t.width,t.height,o,r,i));let un=new a0(P,I);function H(e){e.preventDefault(),en(`WebGLRenderer: Context Lost.`),te=!0}function dn(){en(`WebGLRenderer: Context Restored.`),te=!1;let e=pt.autoReset,t=Et.enabled,n=Et.autoUpdate,r=Et.needsUpdate,i=Et.type;ln(),pt.autoReset=e,Et.enabled=t,Et.autoUpdate=n,Et.needsUpdate=r,Et.type=i}function fn(e){V(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function pn(e){let t=e.target;t.removeEventListener(`dispose`,pn),function(e){(function(e){let t=R.get(e).programs;t!==void 0&&(t.forEach(function(e){yt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&yt.releaseShaderCache(e)})(e),R.remove(e)}(t)}function mn(e,t,n,r){F!==null&&e.isNodeMaterial&&F.setObject(r,e),nt===!0&&Ct.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Cn(e,t,r),e.side=0,e.needsUpdate=!0,Cn(e,t,r),e.side=2):Cn(e,t,r)}this.xr=un,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=dt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=dt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(e){e!==void 0&&e!==xe&&(xe=e,this.setSize(ye,be,!1))},this.getSize=function(e){return e.set(ye,be)},this.setSize=function(e,n,r=!0){un.isPresenting?B(`WebGLRenderer: Can't change size while VR device is presenting.`):(ye=e,be=n,t.width=Math.floor(e*xe),t.height=Math.floor(n*xe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ye*xe,be*xe).floor()},this.setDrawingBufferSize=function(e,n,r){ye=e,be=n,xe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(g===1009)V(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){B(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}N.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(me)},this.getViewport=function(e){return e.copy(we)},this.setViewport=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),L.viewport(me.copy(we).multiplyScalar(lt()).round())},this.getScissor=function(e){return e.copy(Te)},this.setScissor=function(e,t,n,r){e.isVector4?Te.set(e.x,e.y,e.z,e.w):Te.set(e,t,n,r),L.scissor(he.copy(Te).multiplyScalar(lt()).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(e){L.setScissorTest(Ee=e)},this.setOpaqueSort=function(e){Se=e},this.setTransparentSort=function(e){Ce=e},this.getClearColor=function(e){return e.copy(tn.getClearColor())},this.setClearColor=function(){tn.setClearColor(...arguments)},this.getClearAlpha=function(){return tn.getClearAlpha()},this.setClearAlpha=function(){tn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(de!==null){let t=de.texture.format;e=y.has(t)}if(e){let e=de.texture.type,t=b.has(e),n=tn.getClearColor(),r=tn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(S[0]=i,S[1]=a,S[2]=o,S[3]=r,I.clearBufferuiv(I.COLOR,0,S)):(w[0]=i,w[1]=a,w[2]=o,w[3]=r,I.clearBufferiv(I.COLOR,0,w))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),F=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,H,!1),t.removeEventListener(`webglcontextrestored`,dn,!1),t.removeEventListener(`webglcontextcreationerror`,fn,!1),N!==null&&N.dispose(),tn.dispose(),xt.dispose(),St.dispose(),z.dispose(),R.dispose(),mt.dispose(),_t.dispose(),gt.dispose(),sn.dispose(),cn.dispose(),yt.dispose(),un.dispose(),un.removeEventListener(`sessionstart`,gn),un.removeEventListener(`sessionend`,_n),U.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=st);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=st),z.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=de===null?P.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:K.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=mt.get(r.envMap||o,c),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,g=!!n.morphAttributes.color,_=0;r.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(_=P.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=R.get(r),x=A.state.lights;if(nt===!0&&(rt===!0||e!==pe)){let t=e===pe&&r.id===fe;Ct.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===l?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==Ct.numPlanes||b.numIntersection!==Ct.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===g&&b.morphTargetsCount===y&&b.numLightProbeGrids===Sn(A.state.lightProbeGridArray)?(b.outputColorSpace!==s||b.toneMapping!==_)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=R.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Cn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,_):Cn(r,t,i),F&&r.isNodeMaterial&&F.onUpdateProgram(r,w,b));let E=!1,D=!1,O=!1,k=w.getUniforms(),j=b.uniforms;if(L.useProgram(w.program)&&(O=D=E=!0),r.id!==fe&&(fe=r.id,D=!0),E||pe!==e){L.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(I,`projectionMatrix`,e.projectionMatrix),k.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(I,at.setFromMatrixPosition(e.matrixWorld)),ft.logarithmicDepthBuffer&&k.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),pe!==e&&(pe=e,O=D=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&k.setValue(I,`sunShadowMap`,x.state.sunShadowMap,z),x.state.directionalShadowMap.length>0&&k.setValue(I,`directionalShadowMap`,x.state.directionalShadowMap,z),x.state.spotShadowMap.length>0&&k.setValue(I,`spotShadowMap`,x.state.spotShadowMap,z),x.state.pointShadowMap.length>0&&k.setValue(I,`pointShadowMap`,x.state.pointShadowMap,z)),i.isSkinnedMesh){k.setOptional(I,i,`bindMatrix`),k.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(I,`boneTexture`,e.boneTexture,z))}i.isBatchedMesh&&(k.setOptional(I,i,`batchingTexture`),k.setValue(I,`batchingTexture`,i._matricesTexture,z),k.setOptional(I,i,`batchingIdTexture`),k.setValue(I,`batchingIdTexture`,i._indirectTexture,z),k.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(I,`batchingColorTexture`,i._colorsTexture,z));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&nn.update(i,n,w),(D||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,k.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(d0===null&&(d0=new Es(u0,16,16,re,T),d0.name=`DFG_LUT`,d0.minFilter=h,d0.magFilter=h,d0.wrapS=u,d0.wrapT=u,d0.generateMipmaps=!1,d0.needsUpdate=!0),d0)),D){if(k.setValue(I,`toneMappingExposure`,P.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,O),a&&r.fog===!0&&bt.refreshFogUniforms(j,a),bt.refreshMaterialUniforms(j,r,xe,be,A.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=ee,t=0;for(let n of A.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}c_.upload(I,wn(b),j,z)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(c_.upload(I,wn(b),j,z),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(I,`center`,i.center),k.setValue(I,`modelViewMatrix`,i.modelViewMatrix),k.setValue(I,`normalMatrix`,i.normalMatrix),k.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];cn.update(n,w),cn.bind(n,w)}}return w}(e,t,n,r,i);L.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=gt.getWireframeAttribute(n))===void 0)return;l=2}let d=n.drawRange,f=n.attributes.position,p=d.start*l,m=(d.start+d.count)*l;a!==null&&(p=Math.max(p,a.start*l),m=Math.min(m,(a.start+a.count)*l)),c===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,c.count));let g=m-p;if(g<0||g===1/0)return;sn.setup(i,r,s,n,c);let _,v=rn;if(c!==null&&(_=ht.get(c),(v=an).setIndex(_)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*lt()),v.setMode(I.LINES)):v.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*lt()),i.isLineSegments?v.setMode(I.LINES):i.isLineLoop?v.setMode(I.LINE_LOOP):v.setMode(I.LINE_STRIP)}else i.isPoints?v.setMode(I.POINTS):i.isSprite&&v.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(dt.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?ht.get(c).bytesPerElement:1,o=R.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,g,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,g,t)}else v.render(p,g)},this.compile=function(e,t,n=null){n===null&&(n=e),F!==null&&F.renderStart(e,t,n),A=St.get(n),A.init(t),M.push(A),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),A.setupLights(),F!==null&&F.updateLights(A.state.lightsArray),rt=this.localClippingEnabled,(nt=Ct.init(this.clippingPlanes,rt))===!0&&Ct.setGlobalState(this.clippingPlanes,t),F!==null&&Et.render(A.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];mn(o,n,t,e),r.add(o)}else mn(i,n,t,e),r.add(i)}}),A=M.pop(),F!==null&&F.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=R.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}dt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let hn=null;function gn(){U.stop()}function _n(){U.start()}let U=new _p;function vn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)A.pushLight(e),e.castShadow&&A.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?tt:et;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ot.setFromMatrixPosition(e.matrixWorld).applyMatrix4(it);let i=_t.update(e),a=e.material;a.visible&&k.push(e,i,a,n,ot.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?tt:et;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=_t.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ot.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ot.copy(e.boundingSphere.center)),ot.applyMatrix4(e.matrixWorld).applyMatrix4(it)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,ot.z,s,t)}}else a.visible&&k.push(e,i,a,n,ot.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)vn(i[e],t,n,r)}function yn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;A.setupLightsView(n),nt===!0&&Ct.setGlobalState(P.clippingPlanes,n),r&&L.viewport(me.copy(r)),i.length>0&&G(i,t,n),a.length>0&&G(a,t,n),o.length>0&&G(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function bn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[r.id]===void 0){let e=dt.has(`EXT_color_buffer_half_float`)||dt.has(`EXT_color_buffer_float`);A.state.transmissionRenderTarget[r.id]=new lr(1,1,{generateMipmaps:!0,type:e?T:v,minFilter:_,samples:Math.max(4,ft.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:K.workingColorSpace})}let a=A.state.transmissionRenderTarget[r.id],o=r.viewport||me;a.setSize(o.z*P.transmissionResolutionScale,o.w*P.transmissionResolutionScale);let s=P.getRenderTarget(),c=P.getActiveCubeFace(),l=P.getActiveMipmapLevel();P.setRenderTarget(a),P.getClearColor(_e),(ve=P.getClearAlpha())<1&&P.setClearColor(0xffffff,.5),P.clear(),ct&&tn.render(n);let u=P.toneMapping;P.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),A.setupLightsView(r),nt===!0&&Ct.setGlobalState(P.clippingPlanes,r),G(e,n,r),z.updateMultisampleRenderTarget(a),z.updateRenderTargetMipmap(a),dt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,xn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(z.updateMultisampleRenderTarget(a),z.updateRenderTargetMipmap(a))}P.setRenderTarget(s,c,l),P.setClearColor(_e,ve),d!==void 0&&(r.viewport=d),P.toneMapping=u}function G(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&xn(o,t,n,s,l,c)}}function xn(e,t,n,r,i,a){F!==null&&i.isNodeMaterial&&F.setObject(e,i),e.onBeforeRender(P,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(P,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=2):P.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(P,t,n,r,i,a)}function Sn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Cn(e,t,n){t.isScene!==!0&&(t=st);let r=R.get(e),i=A.state.lights,a=A.state.shadowsArray,o=i.state.version,s=yt.getParameters(e,i.state,a,t,n,A.state.lightProbeGridArray),c=yt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=mt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,pn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Tn(e,s),d}else s.uniforms=yt.getUniforms(e),F!==null&&e.isNodeMaterial&&F.build(e,n,s),e.onBeforeCompile(s,P),d=yt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ct.uniform),Tn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Sn(A.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function wn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=c_.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Tn(e,t){let n=R.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function En(e){let t=R.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ft.textureFormatReadable(e.format),t.__typeReadable=ft.textureTypeReadable(e.type)),t}U.setAnimationLoop(function(e){hn&&hn(e)}),typeof self<`u`&&U.setContext(self),this.setAnimationLoop=function(e){hn=e,un.setAnimationLoop(e),e===null?U.stop():U.start()},un.addEventListener(`sessionstart`,gn),un.addEventListener(`sessionend`,_n),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){V(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(te===!0)return;F!==null&&F.renderStart(e,t);let n=un.enabled===!0&&un.isPresenting===!0,r=N!==null&&(de===null||n)&&N.begin(P,de);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),un.enabled===!0&&un.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(un.cameraAutoUpdate===!0&&un.updateCamera(t),t=un.getCamera()),e.isScene===!0&&e.onBeforeRender(P,e,t,de),A=St.get(e,M.length),A.init(t),A.state.textureUnits=z.getTextureUnits(),M.push(A),it.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?tt.setFromArrayCamera(t):et.setFromProjectionMatrix(it,wt,t.reversedDepth),rt=this.localClippingEnabled,nt=Ct.init(this.clippingPlanes,rt),k=xt.get(e,j.length),k.init(),j.push(k),this.info.render.frame++,un.enabled===!0&&un.isPresenting===!0){let e=P.xr.getDepthSensingMesh();e!==null&&vn(e,t,-1/0,P.sortObjects)}vn(e,t,0,P.sortObjects),k.finish(),F!==null&&F.updateLights(A.state.lightsArray),P.sortObjects===!0&&k.sort(Se,Ce),(ct=un.enabled===!1||un.isPresenting===!1||un.hasDepthSensing()===!1)&&tn.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),nt===!0&&Ct.beginShadows();let i=A.state.shadowsArray;if(Et.render(i,e,t),nt===!0&&Ct.endShadows(),(r&&N.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(A.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)bn(n,r,e,i[t]);ct&&tn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];yn(k,e,n,n.viewport)}}else r.length>0&&bn(n,r,e,t),ct&&tn.render(e),yn(k,e,t)}de!==null&&ue===0&&(z.updateMultisampleRenderTarget(de),z.updateRenderTargetMipmap(de)),r&&N.end(P),e.isScene===!0&&e.onAfterRender(P,e,t),sn.resetDefaultState(),fe=-1,pe=null,M.pop(),M.length>0?(A=M[M.length-1],z.setTextureUnits(A.state.textureUnits),nt===!0&&Ct.setGlobalState(P.clippingPlanes,A.state.camera)):A=null,j.pop(),k=j.length>0?j[j.length-1]:null,F!==null&&F.renderEnd()},this.getActiveCubeFace=function(){return le},this.getActiveMipmapLevel=function(){return ue},this.getRenderTarget=function(){return de},this.setRenderTargetTextures=function(e,t,n){let r=R.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),R.get(e.texture).__webglTexture=t,R.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=R.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){de=e,le=t,ue=n;let r=null,i=!1,a=!1;if(e){let o=R.get(e);if(o.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),me.copy(e.viewport),he.copy(e.scissor),ge=e.scissorTest,L.viewport(me),L.scissor(he),L.setScissorTest(ge),fe=-1;return}if(o.__webglFramebuffer===void 0)z.setupRenderTarget(e);else if(o.__hasExternalTextures)z.rebindTextures(e,R.get(e.texture).__webglTexture,R.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&R.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);z.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=R.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&z.useMultisampledRTT(e)===!1?R.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,me.copy(e.viewport),he.copy(e.scissor),ge=e.scissorTest}else me.copy(we).multiplyScalar(xe).round(),he.copy(Te).multiplyScalar(xe).round(),ge=Ee;if(n!==0&&(r=oe),L.bindFramebuffer(I.FRAMEBUFFER,r)&&L.drawBuffers(e,r),L.viewport(me),L.scissor(he),L.setScissorTest(ge),i){let r=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=R.get(e.textures[r]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}fe=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=En(o);if(u.__formatReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,on.convert(c),on.convert(l),a)}finally{L.bindFramebuffer(I.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let f=En(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,on.convert(u),on.convert(d),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),L.bindFramebuffer(I.READ_FRAMEBUFFER,o);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(p),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;z.setTexture2D(e,0),L.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),L.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=on.convert(t.format),_=on.convert(t.type),v;t.isData3DTexture?(z.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(z.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(z.setTexture2D(t,0),v=I.TEXTURE_2D),L.activeTexture(I.TEXTURE0),L.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=L.getParameter(I.UNPACK_ROW_LENGTH),b=L.getParameter(I.UNPACK_IMAGE_HEIGHT),x=L.getParameter(I.UNPACK_SKIP_PIXELS),S=L.getParameter(I.UNPACK_SKIP_ROWS),C=L.getParameter(I.UNPACK_SKIP_IMAGES);L.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),L.pixelStorei(I.UNPACK_SKIP_PIXELS,l),L.pixelStorei(I.UNPACK_SKIP_ROWS,u),L.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=R.get(e),r=R.get(t),h=R.get(n.__renderTarget),g=R.get(r.__renderTarget);L.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||R.has(e)){let n=R.get(e),r=R.get(t);L.bindFramebuffer(I.READ_FRAMEBUFFER,se),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,ce);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);L.pixelStorei(I.UNPACK_ROW_LENGTH,y),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),L.pixelStorei(I.UNPACK_SKIP_PIXELS,x),L.pixelStorei(I.UNPACK_SKIP_ROWS,S),L.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),L.unbindTexture()},this.initRenderTarget=function(e){R.get(e).__webglFramebuffer===void 0&&z.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?z.setTextureCube(e,0):e.isData3DTexture?z.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?z.setTexture2DArray(e,0):z.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){le=0,ue=0,de=null,L.reset(),sn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return wt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=K._getDrawingBufferColorSpace(e),t.unpackColorSpace=K._getUnpackColorSpace()}},p0={type:`change`},m0={type:`start`},h0={type:`end`},g0=new as,_0=new To,v0=Math.cos(70*e.DEG2RAD),y0=new W,b0=2*Math.PI,x0={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},S0=1e-6,C0=class extends hp{constructor(e,t=null){super(e,t),this.state=x0.NONE,this.target=new W,this.cursor=new W,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`},this.mouseButtons={LEFT:s.ROTATE,MIDDLE:s.DOLLY,RIGHT:s.PAN},this.touches={ONE:c.ROTATE,TWO:c.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle=``,this._domElementKeyEvents=null,this._lastPosition=new W,this._lastQuaternion=new vn,this._lastTargetPosition=new W,this._quat=new vn().setFromUnitVectors(e.up,new W(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new mp,this._sphericalDelta=new mp,this._scale=1,this._panOffset=new W,this._rotateStart=new U,this._rotateEnd=new U,this._rotateDelta=new U,this._panStart=new U,this._panEnd=new U,this._panDelta=new U,this._dollyStart=new U,this._dollyEnd=new U,this._dollyDelta=new U,this._dollyDirection=new W,this._mouse=new U,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=T0.bind(this),this._onPointerDown=w0.bind(this),this._onPointerUp=E0.bind(this),this._onContextMenu=ov.bind(this),this._onMouseWheel=nv.bind(this),this._onKeyDown=rv.bind(this),this._onTouchStart=iv.bind(this),this._onTouchMove=av.bind(this),this._onMouseDown=ev.bind(this),this._onMouseMove=tv.bind(this),this._interceptControlDown=sv.bind(this),this._interceptControlUp=cv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e===`grab`?this.domElement.style.cursor=`grab`:this.domElement.style.cursor=``}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener(`pointerdown`,this._onPointerDown),this.domElement.addEventListener(`pointercancel`,this._onPointerUp),this.domElement.addEventListener(`contextmenu`,this._onContextMenu),this.domElement.addEventListener(`wheel`,this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener(`keydown`,this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction=`none`}disconnect(){this.state=x0.NONE,this.domElement.removeEventListener(`pointerdown`,this._onPointerDown),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.domElement.removeEventListener(`pointercancel`,this._onPointerUp),this.domElement.removeEventListener(`wheel`,this._onMouseWheel),this.domElement.removeEventListener(`contextmenu`,this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener(`keydown`,this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction=``,this._cursorStyle===`grab`&&(this.domElement.style.cursor=``)}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(p0),this.update(),this.state=x0.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;y0.copy(t).sub(this.target),y0.applyQuaternion(this._quat),this._spherical.setFromVector3(y0),this.autoRotate&&this.state===x0.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=b0:n>Math.PI&&(n-=b0),r<-Math.PI?r+=b0:r>Math.PI&&(r-=b0),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let e=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=e!=this._spherical.radius}if(y0.setFromSpherical(this._spherical),y0.applyQuaternion(this._quatInverse),t.copy(this.target).add(y0),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let e=null;if(this.object.isPerspectiveCamera){let t=y0.length();e=this._clampDistance(t*this._scale);let n=t-e;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),i=!!n}else if(this.object.isOrthographicCamera){let t=new W(this._mouse.x,this._mouse.y,0);t.unproject(this.object);let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=n!==this.object.zoom;let r=new W(this._mouse.x,this._mouse.y,0);r.unproject(this.object),this.object.position.sub(r).add(t),this.object.updateMatrixWorld(),e=y0.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),this.zoomToCursor=!1;e!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position):(g0.origin.copy(this.object.position),g0.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(g0.direction))<v0?this.object.lookAt(this.target):(_0.setFromNormalAndCoplanarPoint(this.object.up,this.target),g0.intersectPlane(_0,this.target))))}else if(this.object.isOrthographicCamera){let e=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),e!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>S0||8*(1-this._lastQuaternion.dot(this.object.quaternion))>S0||this._lastTargetPosition.distanceToSquared(this.target)>S0?(this.dispatchEvent(p0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e===null?b0/60/60*this.autoRotateSpeed:b0/60*this.autoRotateSpeed*e}_getZoomScale(e){let t=Math.abs(e*.01);return .95**(this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){y0.setFromMatrixColumn(t,0),y0.multiplyScalar(-e),this._panOffset.add(y0)}_panUp(e,t){this.screenSpacePanning===!0?y0.setFromMatrixColumn(t,1):(y0.setFromMatrixColumn(t,0),y0.crossVectors(this.object.up,y0)),y0.multiplyScalar(e),this._panOffset.add(y0)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;y0.copy(r).sub(this.target);let i=y0.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*i/n.clientHeight,this.object.matrix),this._panUp(2*t*i/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(i/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(b0*this._rotateDelta.x/t.clientHeight),this._rotateUp(b0*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(b0*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-b0*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(b0*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-b0*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(b0*this._rotateDelta.x/t.clientHeight),this._rotateUp(b0*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,i),this._dollyDelta.set(0,(this._dollyEnd.y/this._dollyStart.y)**+this.zoomSpeed),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new U,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function w0(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.addEventListener(`pointerup`,this._onPointerUp)),this._isTrackingPointer(e)||(this._addPointer(e),e.pointerType===`touch`?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grabbing`)))}function T0(e){this.enabled!==!1&&(e.pointerType===`touch`?this._onTouchMove(e):this._onMouseMove(e))}function E0(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.dispatchEvent(h0),this.state=x0.NONE,this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grab`);break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y})}}function ev(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case s.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=x0.DOLLY;break;case s.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=x0.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=x0.ROTATE}break;case s.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=x0.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=x0.PAN}break;default:this.state=x0.NONE}this.state!==x0.NONE&&this.dispatchEvent(m0)}function tv(e){switch(this.state){case x0.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case x0.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case x0.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e)}}function nv(e){this.enabled!==!1&&this.enableZoom!==!1&&this.state===x0.NONE&&(e.preventDefault(),this.dispatchEvent(m0),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(h0))}function rv(e){this.enabled!==!1&&this._handleKeyDown(e)}function iv(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case c.ROTATE:if(this.enableRotate===!1){this.state=x0.NONE;break}this._handleTouchStartRotate(e),this.state=x0.TOUCH_ROTATE;break;case c.PAN:if(this.enablePan===!1){this.state=x0.NONE;break}this._handleTouchStartPan(e),this.state=x0.TOUCH_PAN;break;default:this.state=x0.NONE}break;case 2:switch(this.touches.TWO){case c.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=x0.TOUCH_DOLLY_PAN;break;case c.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=x0.TOUCH_DOLLY_ROTATE;break;default:this.state=x0.NONE}break;default:this.state=x0.NONE}this.state!==x0.NONE&&this.dispatchEvent(m0)}function av(e){switch(this._trackPointer(e),this.state){case x0.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case x0.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case x0.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case x0.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=x0.NONE}}function ov(e){this.enabled!==!1&&e.preventDefault()}function sv(e){e.key===`Control`&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function cv(e){e.key===`Control`&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}var lv=new To,uv=new dp,dv=new U,fv=new W,pv=class extends C0{constructor(e,t){super(e,t),this.screenSpacePanning=!1,this.mouseButtons={LEFT:s.PAN,MIDDLE:s.DOLLY,RIGHT:s.ROTATE},this.touches={ONE:c.PAN,TWO:c.DOLLY_ROTATE},this._panWorldStart=new W}_handleMouseDownPan(e){if(super._handleMouseDownPan(e),this._panOffset.set(0,0,0),this.screenSpacePanning===!0)return;lv.setFromNormalAndCoplanarPoint(this.object.up,this.target);let t=this.domElement.getBoundingClientRect();dv.x=(e.clientX-t.left)/t.width*2-1,dv.y=-((e.clientY-t.top)/t.height)*2+1,uv.setFromCamera(dv,this.object),uv.ray.intersectPlane(lv,this._panWorldStart)}_handleMouseMovePan(e){if(this.screenSpacePanning===!0){super._handleMouseMovePan(e);return}let t=this.domElement.getBoundingClientRect();dv.x=(e.clientX-t.left)/t.width*2-1,dv.y=-((e.clientY-t.top)/t.height)*2+1,uv.setFromCamera(dv,this.object),uv.ray.intersectPlane(lv,fv)&&(fv.sub(this._panWorldStart),this._panOffset.copy(fv).negate(),this.update())}},mv=new bf(-1,1,1,-1,0,1),hv=new class extends xo{constructor(){super(),this.setAttribute(`position`,new oo([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new oo([0,2,0,0,2,0],2))}},gv=class{constructor(e){this._mesh=new ws(hv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,mv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},_v=`/zeitsprung/assets/himmel-Bccfx21d.webp`,vv={glatt:0,ziegel:1,quader:2,putz:3,schiefer:4,pfanne:5,asphalt:6,platten:7,beton:8,holz:9,gras:10,pflaster:11,blech:12,rinde:13,fels:14,fenster:15,sand:16,hecke:17,kies:18,wasser:19,schuppen:20},yv=21,bv=512,xv=[4,2.25,3.2,4,2.4,2.4,5,3,5,1.6,5,2,3,1.2,7,1,5,2.2,2,3,1.4],Sv=`
  uniform int L; uniform float NOR; varying vec2 u;
  float H(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
  float N(vec2 p,float n){ vec2 i=floor(p),f=fract(p); f=f*f*f*(f*(f*6.-15.)+10.); return mix(mix(H(mod(i,n)),H(mod(i+vec2(1,0),n)),f.x),mix(H(mod(i+vec2(0,1),n)),H(mod(i+vec2(1,1),n)),f.x),f.y); }
  float N2(vec2 p,vec2 n){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(H(mod(i,n)),H(mod(i+vec2(1,0),n)),f.x),mix(H(mod(i+vec2(0,1),n)),H(mod(i+vec2(1,1),n)),f.x),f.y); }
  float F(vec2 v,float n){ float s=0.,a=.5; for(int i=0;i<5;i++){ s+=a*N(v*n,n); n*=2.; a*=.5; } return s; }
  vec3 W(vec2 v,vec2 n){ vec2 p=v*n,i=floor(p),f=fract(p); float a=9.,b=9.,id=0.; for(int y=-1;y<2;y++) for(int x=-1;x<2;x++){ vec2 g=vec2(x,y),k=mod(i+g,n),o=vec2(H(k+.7),H(k+57.3)); float d=length(g+o-f); if(d<a){ b=a; a=d; id=H(k+13.1); } else if(d<b) b=d; } return vec3(a,b,id); }
  /* x: 0 in der Fuge, 1 im Stein. y: Zufall je Stein. zw: Ort im Stein */
  vec4 M(vec2 v,vec2 n,vec2 j){ vec2 p=v*n; float r=floor(p.y); p.x+=.5*mod(r,2.); vec2 i=vec2(mod(floor(p.x),n.x),mod(r,n.y)),f=fract(p),e=min(f,1.-f)/j; return vec4(smoothstep(.3,1.,min(e.x,e.y)),H(i*1.7+3.1),f); }
  /* c Farbe, m Anteil der Tönung, h Höhe, r Rauheit */
  void S(vec2 v,out vec3 c,out float m,out float h,out float r){
    float g=F(v,8.),f=N(v*256.,256.); c=vec3(1.); m=1.; h=.5; r=.5;
    if(L==0){ c=vec3(.95+.05*g); h=.5+.04*f; r=.55; }
    else if(L==1){ vec4 b=M(v,vec2(10.,30.),vec2(.035,.11)); float k=.58+.36*b.y+.30*(g-.5)+.10*(f-.5); if(b.y>.88) k*=.62; c=mix(vec3(.60,.55,.48)*(.75+.4*g),vec3(k)*vec3(1.,.985-.05*b.y,.97-.08*b.y),b.x); m=b.x; h=b.x*.75+.25*g+.08*f; r=.93; }
    else if(L==2){ vec4 b=M(v,vec2(4.,8.),vec2(.016,.030)); float k=.80+.15*b.y-.26*(g-.45)+.06*(f-.5); c=vec3(k)*mix(.62,1.,b.x); h=b.x*.7+.3*g+.06*f; r=.88; }
    else if(L==3){ c=vec3(.90+.12*(g-.5)+.03*(f-.5)); h=.5+.22*g+.10*f; r=.9; }
    else if(L==4){ vec4 b=M(v,vec2(9.,14.),vec2(.05,.03)); float k=.52+.44*b.y+.22*(g-.5); c=vec3(k)*vec3(1.,1.,1.02)*mix(.35,1.,b.x)*(.86+.14*b.w); h=(1.-b.w)*.75*b.x+.1*g+.1*b.y; r=.58+.2*b.y; }
    else if(L==5){ vec2 p=v*vec2(12.,8.); float x=fract(p.x),y=fract(p.y),id=H(vec2(mod(floor(p.x),12.),mod(floor(p.y),8.))); float w=.5+.5*cos(6.2832*(x-.35)); c=vec3(.66+.32*id+.3*(g-.5))*(.55+.45*w)*mix(.5,1.,smoothstep(0.,.10,y)); h=w*.6+(1.-y)*.4; r=.85; }
    else if(L==6){ float s=N(v*256.,256.),t=N(v*128.+7.,128.); vec3 q=W(v,vec2(3.)); float crack=1.-smoothstep(.0,.018,q.y-q.x+.02*(g-.5)); crack*=step(.55,F(v+.3,4.)*1.15); c=vec3(.80+.34*(s-.5)+.25*(t-.5)+.34*(g-.5))*(1.-.45*crack); h=.5*s+.3*t-.5*crack; r=.93; }
    else if(L==7){ vec4 b=M(v,vec2(4.,4.),vec2(.012,.012)); float k=.80+.17*b.y+.22*(g-.5)+.10*(f-.5); c=vec3(k)*mix(.52,1.,b.x); h=b.x*.7+.15*g+.12*f; r=.9; }
    else if(L==8){ vec2 p=fract(v*vec2(2.,4.)); float e=min(min(p.x,1.-p.x)*2.5,min(p.y,1.-p.y)*1.25); float s=N2(v*vec2(48.,3.),vec2(48.,3.)); c=vec3(.84+.30*(g-.5)+.08*(f-.5)-.10*s)*mix(.72,1.,smoothstep(.0,.02,e)); h=smoothstep(0.,.02,e)*.5+.2*g+.1*f; r=.88; }
    else if(L==9){ float p=v.x*8.,x=fract(p),id=H(vec2(mod(floor(p),8.),4.)); float s=N2(vec2(v.x*128.,v.y*5.+id*9.),vec2(128.,5.)),t=N2(vec2(v.x*48.,v.y*2.),vec2(48.,2.)); float e=smoothstep(0.,.05,min(x,1.-x)); c=vec3(.66+.24*id+.22*(s-.5)+.18*(t-.5))*mix(.35,1.,e); h=e*.6+.3*s; r=.72; }
    else if(L==10){ float s=N(v*256.,256.),t=N2(v*vec2(200.,90.)+3.,vec2(200.,90.)),q=F(v+.13,6.); vec3 a=vec3(.105,.165,.040),b=vec3(.27,.35,.095),d=vec3(.40,.38,.17); c=mix(a,b,clamp(.15+.9*(.5*s+.5*t),0.,1.)); c=mix(c,d,smoothstep(.56,.80,q)*.45); c*=.78+.5*g; c=sqrt(c)*sqrt(c); h=.6*s+.4*t; r=.95; }
    else if(L==11){ vec4 b=M(v,vec2(10.,16.),vec2(.10,.13)); vec2 o=b.zw-.5; float dome=1.-dot(o,o)*1.4; c=mix(vec3(.42,.38,.33),vec3(.62+.36*b.y+.2*(g-.5)),b.x); h=b.x*dome; r=.86; }
    else if(L==12){ float x=fract(v.x*6.),e=smoothstep(.03,.0,abs(x-.5)-.02); float s=N2(v*vec2(40.,4.),vec2(40.,4.)); c=vec3(.80+.26*(g-.5)+.16*(s-.5))+.12*e; h=.3+.7*e; r=.55+.25*g; }
    else if(L==13){ float s=N2(v*vec2(22.,5.),vec2(22.,5.)),t=N2(v*vec2(60.,14.),vec2(60.,14.)); float k=.55*abs(2.*s-1.)+.3*t+.15*f; c=vec3(.48+.62*k); h=k; r=.95; }
    else if(L==14){ float s=F(v,5.),t=F(v+.4,16.); vec3 q=W(v,vec2(5.,7.)); float k=.45*s+.25*t+.4*smoothstep(0.,.25,q.y-q.x); c=vec3(.50+.55*k)*vec3(1.,.985,.96); h=k; r=.92; }
    else if(L==16){ float s=.5+.5*sin(6.2832*(v.y*14.+1.6*F(v,4.)*2.)); c=vec3(.88+.12*(f-.5)+.16*(g-.5)+.05*s); h=.35*s+.15*f; r=.95; }
    else if(L==17){ vec3 a=W(v,vec2(26.)),b=W(v+.31,vec2(17.)); float k=max(1.-a.x*1.3,(1.-b.x*1.5)*.8); c=mix(vec3(.030,.055,.015),mix(vec3(.13,.24,.055),vec3(.24,.34,.09),a.z),clamp(k,0.,1.)); h=k; r=.8; }
    else if(L==18){ vec3 a=W(v,vec2(22.)); float k=smoothstep(.0,.35,a.y-a.x); c=vec3(.42+.56*a.z)*mix(.35,1.,k); h=k*(1.-a.x*.6); r=.93; }
    else if(L==20){ vec2 p=v*vec2(9.,12.); float y=floor(p.y); p.x+=.5*mod(y,2.); vec2 q=fract(p)-vec2(.5,1.); float d=length(q*vec2(1.,.92)),id=H(vec2(mod(floor(p.x),9.),y)); float e=smoothstep(1.02,.86,d); c=vec3(.55+.45*id)*mix(.4,1.,e)*(.7+.4*smoothstep(1.,.3,d)); h=e*(1.-.4*d); r=.42+.2*id; }
  }
  void main(){ vec3 c; float m,h,r; S(u,c,m,h,r);
    if(NOR<.5){ gl_FragColor=vec4(sqrt(clamp(c,0.,1.)),m); return; }
    float e=1./512.,hx,hy,a,b; vec3 k; S(u+vec2(e,0.),k,a,hx,b); S(u+vec2(0.,e),k,a,hy,b);
    vec2 n=vec2(h-hx,h-hy)*(L==1||L==11||L==18||L==2?1.5:L==10||L==17?1.1:L==3||L==8||L==0?.7:1.2); vec3 nn=normalize(vec3(n,1.)); gl_FragColor=vec4(nn.xy*.5+.5,r,mix(.62,1.,clamp(h*1.4,0.,1.))); }`,Cv=null,wv={uFarbe:{value:null},uForm:{value:null},uOcc:{value:null},uZeit:{value:0},uSonne:{value:new W},uSpan:{value:192},uLicht:{value:.3}};function Tv(e){let t=function(e){if(Cv?.r===e)return Cv;let t=()=>new dr(bv,bv,yv,{depthBuffer:!1,wrapS:l,wrapT:l,minFilter:_,magFilter:h,generateMipmaps:!1,anisotropy:Math.min(8,e.capabilities.getMaxAnisotropy())}),n=t(),r=t(),i=new ed({uniforms:{L:{value:0},NOR:{value:0}},vertexShader:`varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }`,fragmentShader:Sv,depthTest:!1,depthWrite:!1}),a=new gv(i);for(let[t,o]of[[n,0],[r,1]]){i.uniforms.NOR.value=o;for(let n=0;n<yv;n++)i.uniforms.L.value=n,n===20&&(t.texture.generateMipmaps=!0),e.setRenderTarget(t,n),a.render(e)}return e.setRenderTarget(null),i.dispose(),a.dispose(),Cv={farbe:n,form:r,r:e}}(e);wv.uFarbe.value=t.farbe.texture,wv.uForm.value=t.form.texture}var Ev=`
  uniform vec3 uSonne;
  vec3 dunst(vec3 c, vec3 von, vec3 nach){ vec3 d=nach-von; float l=length(d); d/=max(l,.001); float s=pow(max(dot(d,uSonne),0.),6.);
    float f=1.-exp(-max(l-80.,0.)*.0006*exp(-max(nach.y,0.)*.007)); return mix(c,mix(vec3(.50,.66,.86),vec3(1.12,.84,.60),.16+.84*s),f*.9); }`;{let e=`shadowmap_pars_fragment`,t=Y[e],n=t.indexOf(`float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;`),r=t.indexOf(`#endif`,n);n<0||r<0?console.warn(`three.js hat sich geändert: Die Sonnenschatten bleiben hart.`):Y[e]=`${t.slice(0,n)}vec2 sp=shadowCoord.xy*shadowMapSize,sb=floor(sp),sf=sp-sb; float sum=0.; for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){ vec2 g=vec2(i<0?1.-sf.x:i>0?sf.x:1.,j<0?1.-sf.y:j>0?sf.y:1.); sum+=g.x*g.y*step(shadowCoord.z,textureLod(shadowMap,(sb+vec2(i,j)+.5)/shadowMapSize,0.).r); } shadow=sum*.25;${t.slice(r+6)}`}var ey=`#include <common>
  varying vec4 vMat; varying vec4 vTint; varying vec2 vU; varying vec3 vWelt; varying float vHoch; varying float vWer;
  uniform highp sampler2DArray uFarbe, uForm; uniform sampler2D uOcc; uniform float uZeit, uSpan, uLicht; uniform vec4 uTon;
  const float KACHEL[${yv}]=float[${yv}](${xv.map(e=>(1/e).toFixed(5)).join(`,`)});
  ${Ev}
  float hs(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
  float ns(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y); }
  mat3 rahmen(vec3 p,vec3 N,vec2 t){ vec3 a=dFdx(p),b=dFdy(p); vec2 s=dFdx(t),w=dFdy(t); vec3 bp=cross(b,N),ap=cross(N,a); vec3 T=bp*s.x+ap*w.x,B=bp*s.y+ap*w.y; float d=max(dot(T,T),dot(B,B)); d=d==0.?0.:inversesqrt(d); return mat3(T*d,B*d,N); }
  /* Raum hinter der Scheibe: Strahl gegen Wände, Boden und Decke, davor Vorhänge. */
  vec3 raum(vec2 p,vec3 v,float id,float an){
    vec3 d=vec3(v.x*.7,v.y*.7,-1.)/vec3(1.,1.,1.6); vec2 t2=(step(0.,d.xy)-p)/(abs(d.xy)+1e-4)*sign(d.xy+1e-6); float t=min(min(t2.x,t2.y),1.); vec3 h=vec3(p,0.)+d*t*vec3(1.,1.,-1.);
    vec3 wand=mix(vec3(.62,.50,.38),mix(vec3(.42,.50,.52),vec3(.66,.60,.50),hs(vec2(id,2.))),hs(vec2(id,5.)));
    vec3 c=t>=.999?wand*.9:(t2.x<t2.y?wand*.6:(d.y<0.?vec3(.26,.16,.09):vec3(.8,.76,.68))); if(t>=.999){ vec2 q=h.xy-vec2(.3+.4*hs(vec2(id,8.)),.55); c=mix(c,vec3(.24,.17,.12),step(abs(q.x),.14)*step(abs(q.y),.16)); c=mix(c,vec3(.20,.13,.10),step(h.y,.28)*step(abs(h.x-.5),.34)); }
    float hell=mix(.10+.16*(1.-t),1.25*(1.15-.5*t),an); c*=hell; if(an>.5) c*=vec3(1.25,.86,.50);
    float z=.10+.16*hs(vec2(id,3.)); float x=min(p.x,1.-p.x); float falte=.75+.25*sin(p.x*90.); vec3 stoff=mix(vec3(.72,.68,.60),mix(vec3(.45,.20,.18),vec3(.30,.36,.42),hs(vec2(id,6.))),step(.6,hs(vec2(id,7.))));
    c=mix(c,stoff*falte*mix(.30,1.0,an),step(x,z)*step(.25,hs(vec2(id,4.)))); float ro=.55*step(.72,hs(vec2(id,9.))); c=mix(c,vec3(.74,.70,.62)*mix(.34,1.1,an),step(1.-ro*hs(vec2(id,1.)),p.y)); return c; }
  vec3 gInnen; float gGlas; float gAO; mat3 gT; vec3 gForm;`,ty=`
  int La=int(vMat.x+.5); vec3 ton=pow(vTint.rgb,vec3(2.2)); gInnen=vec3(0.); gGlas=0.; gForm=vec3(0.,0.,1.); vec4 oA,oB; vec3 gN=normalize(vNormal); gT=rahmen(-vViewPosition,gN,vU);
  float rauh=vMat.y/255.,metall=vMat.z/255.,glut=vMat.w/255.; gAO=1.;
  if(La==${vv.fenster}){
    float zz=floor(vMat.y+.5); vec2 z=vec2(mod(zz,16.),floor(zz/16.)),p=vU,f=fract(p),b=min(f,1.-f),w=fwidth(p)+1e-4; vec2 br=vec2(.045,.045)*clamp(z*.6,.7,2.2)*(1.+.0*z); vec2 e=smoothstep(br-w*.7,br+w*.7,b); float glas=e.x*e.y; float far=clamp(max(w.x,w.y)*2.2-.35,0.,1.); glas=mix(glas,.86,far);
    vec2 nr=floor(p); float id=vTint.a*255.+floor(vWer*97.)*3.; float an=step(1.-uLicht,hs(vec2(id,11.3)))*(1.-metall)+glut*step(.5,glut);
    vec3 vv=normalize(vViewPosition)*gT; vec3 inn=raum(clamp(p/max(z,1.),0.,1.),vec3(-vv.x,-vv.y,vv.z)/max(vv.z,.12),id,clamp(an,0.,1.)); if(metall>.5) inn=mix(inn*.3,ton*(.35+.4*ns(p*3.+id)),.8);
    vec2 wob=(vec2(hs(nr+id),hs(nr+id+7.))-.5)*.035; gForm=normalize(vec3(wob*glas,1.)); gInnen=inn*glas; gGlas=glas;
    diffuseColor.rgb=mix(metall>.5?vec3(.78):ton,vec3(.20,.22,.24),glas); rauh=mix(.55,.035,glas); metall=glas;
  } else if(La==${vv.wasser}){
    vec2 q=vWelt.xz; float t=uZeit; vec2 g=vec2(ns(q*2.1+t*.9)-ns(q*2.1+vec2(.4,0.)+t*.9),ns(q*2.1-t*.7)-ns(q*2.1+vec2(0.,.4)-t*.7))*.35+vec2(ns(q*6.+t*1.7)-.5,ns(q*6.-t*1.4)-.5)*.10; gForm=normalize(vec3(g,1.)); diffuseColor.rgb=ton*vec3(.10,.22,.22); rauh=.05; metall=0.;
  } else {
    vec2 q=vU*KACHEL[La]; oA=texture(uFarbe,vec3(q,float(La))); oB=texture(uForm,vec3(q,float(La))); vec3 c=oA.rgb*oA.rgb;
    /* Rasen in zwei gedrehten Maßstäben, damit sich das Muster nicht wiederholt */
    if(La==${vv.gras}){ vec3 z=texture(uFarbe,vec3(mat2(.79,-.61,.61,.79)*q*.37+.31,float(La))).rgb,y=texture(uFarbe,vec3(mat2(-.34,.94,-.94,-.34)*q*.71+.77,float(La))).rgb; float m=ns(vWelt.xz*.13+3.); c=mix(mix(c,z*z,.5),y*y,smoothstep(.25,.75,m)*.7); }
    float spiel=vTint.a; if(spiel>.02){ float k=fract(vWer*7.13); vec3 an=k<.2?vec3(1.,.97,.90):k<.36?vec3(.96,.86,.72):k<.52?vec3(.84,.92,.96):k<.66?vec3(1.,.84,.78):k<.8?vec3(.82,.90,.80):vec3(1.); ton*=mix(vec3(1.),an*(.86+.28*fract(vWer*3.7)),spiel); }
    c*=mix(vec3(1.),ton,oA.a);
    /* Witterung: große Flecken, Schmutz am Sockel, Schlieren an Wänden */
    float hor=1.-abs((vec4(gN,0.)*viewMatrix).y); float fl=ns(vWelt.xz*.21+vWelt.y*.17+vWer*40.)*.6+ns(vWelt.xz*.9+vWelt.y*.7)*.4; float schl=ns(vec2(dot(vWelt.xz,vec2(1.,1.))*2.6,vWelt.y*.22)); float alt=metall>.3?.04:La==0?.04:.30;
    c*=1.+alt*(fl-.5)-alt*.32*hor*smoothstep(.55,.95,schl); c*=mix(1.,mix(.72,1.,smoothstep(0.,1.6,vHoch)),hor*step(.05,alt));
    if(La==${vv.gras}){ float a=ns(vWelt.xz*.055),b=ns(vWelt.xz*.33+9.); c*=mix(vec3(.80,.86,.72),vec3(1.22,1.10,.98),a)*(.86+.3*b); }
    diffuseColor.rgb=c; rauh=clamp(oB.b*rauh*2.,.05,1.); gForm=vec3((oB.xy*2.-1.),0.); gForm.z=sqrt(max(0.,1.-dot(gForm.xy,gForm.xy))); gAO=oB.a;
  }
  diffuseColor.rgb=mix(diffuseColor.rgb,uTon.rgb,uTon.a);
  /* Enge Gassen und Hausecken sind dunkler: gerechnet aus einer Karte der bebauten Flächen */
  float eng=texture2D(uOcc,vWelt.xz/uSpan+.5).r; gAO*=1.-.62*eng*exp(-max(vHoch,0.)*.16);`;function ny(e=!1,t=!1){let n=new nd({roughness:1,metalness:0,transparent:e,opacity:e?.86:1}),r={value:new sr(1,1,1,0)};return n.onBeforeCompile=e=>{Object.assign(e.uniforms,wv,{uTon:r}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 mat; attribute vec4 tint; varying vec4 vMat; varying vec4 vTint; varying vec2 vU; varying vec3 vWelt; varying float vHoch; varying float vWer;`).replace(`#include <project_vertex>`,`#include <project_vertex>
  vec4 wPos=vec4(transformed,1.); vWer=0.;
  #ifdef USE_INSTANCING
  wPos=instanceMatrix*wPos; vWer=fract(sin(dot(floor(instanceMatrix[3].xz+.5),vec2(12.9898,78.233)))*43758.5453);
  #endif
  wPos=modelMatrix*wPos; vWelt=wPos.xyz; vHoch=wPos.y; vMat=mat; vTint=tint; vU=uv;`),t&&(e.vertexShader=e.vertexShader.replace(`varying float vWer;`,`varying float vWer;
  attribute vec2 gang;
  vec3 dreh(vec3 p,float h,float w){ float s=sin(w),c=cos(w); p.y-=h; return vec3(p.x,p.y*c-p.z*s+h,p.y*s+p.z*c); }
  vec3 glied(vec3 p,float n){ float g=floor(tint.a*255.+.5); if(g<.5||g>4.5) return p; float s=mod(g,2.)*2.-1.; bool bein=g<2.5; float w=sin(gang.x)*gang.y*s;
    if(bein){ if(position.y<.5) p=dreh(p,.49*n,max(0.,-cos(gang.x)*s)*gang.y*.95); return dreh(p,.93*n,w*.52); }
    if(position.y<1.14) p=dreh(p,1.12*n,-.35-.25*max(0.,-w)); return dreh(p,1.41*n,-w*.45); }`).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
 objectNormal=glied(objectNormal,0.);`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
 transformed=glied(transformed,1.);`)),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,ey).replace(`#include <color_fragment>`,ty).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor=rauh;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor=metall;`).replace(`#include <normal_fragment_maps>`,`normal=normalize(gT*gForm);`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance+=gInnen*(1.-.75*pow(1.-abs(dot(normal,normalize(vViewPosition))),3.)); if(La!=${vv.fenster}) totalEmissiveRadiance+=ton*glut*glut*7.; totalEmissiveRadiance+=uTon.rgb*uTon.a*.25;`).replace(`#include <aomap_fragment>`,`reflectedLight.indirectDiffuse*=gAO; reflectedLight.indirectSpecular*=mix(gAO,1.,metall*.6);`).replace(`#include <fog_fragment>`,`gl_FragColor.rgb=dunst(gl_FragColor.rgb,cameraPosition,vWelt);`)},n.customProgramCacheKey=()=>t?`geht`:`fest`,Object.assign(n,{ton:r})}function ry(){let e=1024,t=document.createElement(`canvas`);t.width=t.height=e;let n=t.getContext(`2d`),r=7,i=()=>(r=r*16807%0x7fffffff)/0x7fffffff,a=(e,t,r,i,a,o)=>{n.save(),n.translate(e,t),n.rotate(r),n.fillStyle=o,n.beginPath(),n.moveTo(0,0),n.quadraticCurveTo(a,i*.42,0,i),n.quadraticCurveTo(-a,i*.42,0,0),n.fill(),n.strokeStyle=`rgba(255,255,220,.22)`,n.lineWidth=1.4,n.beginPath(),n.moveTo(0,2),n.lineTo(0,i*.92),n.stroke(),n.restore()};for(let e of[0,1]){for(let t=0;t<9;t++){let r=t/9*6.283+i(),a=512*(.24+i()*.17);n.strokeStyle=`#4a3a26`,n.lineWidth=3,n.beginPath(),n.moveTo(512*(e+.5),256),n.lineTo(512*(e+.5)+Math.cos(r)*a,256+Math.sin(r)*a),n.stroke()}for(let t=0;t<230;t++){let n=Math.sqrt(t/230),r=i()*6.283,o=(1-n)*.05+n*.4*(.6+.4*i()),s=512*(e+.5)+Math.cos(r)*o*512,c=256+Math.sin(r)*o*512,l=120+i()*100+n*20;a(s,c,r-1.57+(i()-.5)*1.6,(e?34:44)*(.8+i()*.5),e?14:13,`rgb(${l*(.76+i()*.14)},${l},${l*.42})`)}}n.save(),n.beginPath(),n.rect(0,512,512,512),n.clip();for(let e=0;e<74;e++){let t=e/74,n=t*512,r=250.88*Math.sin(Math.PI*(.12+.86*t))**.6;for(let e of[-1,1]){let t=140+i()*90;a(n,768,e>0?-.55-i()*.14:-2.6+i()*.14,r*(.88+i()*.14),6.5,`rgb(${t*.92},${t},${t*.62})`)}}n.fillStyle=`#c9c08a`,n.fillRect(0,765,512,6),n.restore();for(let e=0;e<150;e++){let t=768+(i()-.5)*512*.8,r=768+(i()-.5)*512*.8;if(e<60)a(t,r,i()*6.28,46,12,`rgb(96,${140+i()*60},58)`);else{let e=18+i()*12;n.fillStyle=`rgb(255,${225+i()*30},${225+i()*30})`;for(let i=0;i<5;i++)n.beginPath(),n.ellipse(t+Math.cos(i*1.257)*e*.6,r+Math.sin(i*1.257)*e*.6,e*.55,e*.4,i*1.257,0,7),n.fill();n.fillStyle=`#e8b93c`,n.beginPath(),n.arc(t,r,e*.28,0,7),n.fill()}}let o=n.getImageData(0,0,e,e),s=o.data;for(let e=0;e<s.length;e+=4)s[e+3]<30&&(s[e]=120,s[e+1]=140,s[e+2]=80);n.putImageData(o,0,0);let c=new Uint8Array(e*e*4);for(let e=0;e<c.length;e++)c[e]=s[e];let l=new Es(c,e,e,M);return l.flipY=!1,l.colorSpace=vt,l.generateMipmaps=!0,l.minFilter=_,l.magFilter=h,l.anisotropy=4,l.needsUpdate=!0,l}var iy=null;function ay(){Cv&&=(Cv.farbe.dispose(),Cv.form.dispose(),null),iy?.dispose(),iy=null}var oy=192,sy=-2.585,cy=e=>{let t=e*Math.PI/180;return new W(Math.sin(sy)*Math.cos(t),Math.sin(t),-Math.cos(sy)*Math.cos(t))},ly=cy(11),uy=cy(34);wv.uSonne.value.copy(ly);var dy=oy/2+7,fy=(e,t)=>Math.hypot(Math.max(0,Math.abs(e)-dy),Math.max(0,Math.abs(t)-dy))+2.6*Math.sin(e*.07+t*.045)+1.7*Math.sin(t*.11-e*.05),py=`
  float h1(vec2 q){ vec3 p=fract(vec3(q.xyx)*.1031); p+=dot(p,p.yzx+33.33); return fract((p.x+p.y)*p.z); }
  float ns(vec2 q){ vec2 i=floor(q),f=fract(q); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y); }`,my={value:null},hy=`
  uniform sampler2D uHimmel;
  vec3 himmel(vec3 d,float l){ float e=asin(clamp(d.y,0.,1.))/1.5707963; vec2 q=vec2(atan(d.x,-d.z)/6.2831853+.5,sqrt(max(e,.0006))); return pow(textureLod(uHimmel,q,l).rgb,vec3(2.2))*2.4; }`;async function gy(e,t){let n=await new af().loadAsync(_v);n.colorSpace=``,n.wrapS=l,n.minFilter=_,n.anisotropy=4,my.value=n;let r=new lr(512,256,{type:T,depthBuffer:!1}),i=new ed({uniforms:{uHimmel:my},vertexShader:`varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }`,fragmentShader:`varying vec2 u; ${hy}
    void main(){ float a=(u.x-.5)*6.2831853,e=(u.y-.5)*3.14159265; vec3 d=vec3(cos(a)*cos(e),sin(e),sin(a)*cos(e)); vec3 c=himmel(vec3(d.x,abs(d.y),d.z),2.5); vec3 boden=vec3(.20,.17,.13)*1.15; c=mix(c,mix(boden,c*.35,.25),smoothstep(.02,-.10,d.y)); gl_FragColor=vec4(c,1.); }`,depthTest:!1}),a=new gv(i);r.texture.mapping=303,e.setRenderTarget(r),a.render(e),e.setRenderTarget(null);let o=new ym(e),s=o.fromEquirectangular(r.texture);return t.environment=s.texture,o.dispose(),r.dispose(),i.dispose(),a.dispose(),()=>{s.dispose(),n.dispose(),my.value=null}}var _y=`varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }`,vy=(e,t)=>new gv(new ed({uniforms:t,vertexShader:_y,fragmentShader:e,depthTest:!1,depthWrite:!1,toneMapped:!1})),yy=5,by=`uniform highp sampler2D tiefe; uniform vec4 pr; uniform vec2 nf; float z(vec2 q){ float d=texture2D(tiefe,q).x*2.-1.; return 2.*nf.x*nf.y/(nf.y+nf.x-d*(nf.y-nf.x)); } vec3 ort(vec2 q){ vec2 g=vec2(textureSize(tiefe,0)); q=(floor(q*g)+.5)/g; float t=z(q); return vec3((q*2.-1.+pr.zw)/pr.xy*t,-t); }`,xy=class{glow=!0;ao=!0;belichtung=1;klar=!1;r;main;chain;ecken;down;up;out;eck;weich;constructor(e){this.r=e;let t={type:T,depthBuffer:!1,minFilter:h,magFilter:h};this.main=new lr(1,1,{...t,depthBuffer:!0,samples:4}),this.main.depthTexture=new rl(1,1,C),this.chain=Array.from({length:yy},()=>new lr(1,1,t)),this.ecken=[0,1].map(()=>new lr(1,1,{...t,type:v})),this.down=vy(`varying vec2 u; uniform sampler2D map; uniform vec2 px; uniform float first; void main(){ vec3 c=texture2D(map,u).rgb*.5; c+=(texture2D(map,u+px).rgb+texture2D(map,u-px).rgb+texture2D(map,u+vec2(px.x,-px.y)).rgb+texture2D(map,u+vec2(-px.x,px.y)).rgb)*.125;
      if(first>.5){ c=min(c,vec3(8.)); float l=max(c.r,max(c.g,c.b)); c*=smoothstep(1.1,2.6,l); } gl_FragColor=vec4(c,1.); }`,{map:{value:null},px:{value:new U},first:{value:0}}),this.up=vy(`varying vec2 u; uniform sampler2D map; uniform vec2 px; void main(){ vec3 c=texture2D(map,u).rgb*.25; c+=(texture2D(map,u+vec2(px.x,0.)).rgb+texture2D(map,u-vec2(px.x,0.)).rgb+texture2D(map,u+vec2(0.,px.y)).rgb+texture2D(map,u-vec2(0.,px.y)).rgb)*.125; c+=(texture2D(map,u+px).rgb+texture2D(map,u-px).rgb+texture2D(map,u+vec2(px.x,-px.y)).rgb+texture2D(map,u+vec2(-px.x,px.y)).rgb)*.0625; gl_FragColor=vec4(c,1.); }`,{map:{value:null},px:{value:new U}}),this.up.material.blending=5,Object.assign(this.up.material,{blendSrc:201,blendDst:201,transparent:!0});let n={tiefe:{value:this.main.depthTexture},pr:{value:new sr},nf:{value:new U}};this.eck=vy(`varying vec2 u; uniform vec2 px; ${by}
      void main(){ vec3 p=ort(u); if(-p.z>420.){ gl_FragColor=vec4(1.); return; } vec3 a=ort(u+vec2(px.x,0.))-p,b=p-ort(u-vec2(px.x,0.)),c=ort(u+vec2(0.,px.y))-p,d=p-ort(u-vec2(0.,px.y)); vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d));
        float w=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2832,R=2.6,s=0.; vec2 k=pr.xy*.5*R/-p.z; k=min(k,vec2(.12)); for(int i=0;i<10;i++){ float t=(float(i)+.5)/10.; float an=w+float(i)*2.399963; vec3 q=ort(u+vec2(cos(an),sin(an))*k*t)-p; float l=dot(q,q); s+=max(0.,dot(q,n)-.03+p.z*.0006)/(l+.12)*smoothstep(R*R*1.6,0.,l); }
        gl_FragColor=vec4(vec3(clamp(1.-s*.62,0.,1.)),1.); }`,{...n,px:{value:new U}}),this.weich=vy(`varying vec2 u; uniform sampler2D map; uniform vec2 px; ${by} void main(){ float m=z(u),s=0.,g=0.; for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ vec2 q=u+vec2(x,y)*px*1.5; float w=1./(1.+8.*abs(z(q)-m)/(1.+m*.02)); s+=texture2D(map,q).r*w; g+=w; } gl_FragColor=vec4(vec3(s/g),1.); }`,{...n,map:{value:null},px:{value:new U}}),this.out=vy(`varying vec2 u; uniform sampler2D map, glow, ecken; uniform float amount, t, ao, ev, klar; uniform vec2 px;
      float h(vec2 q){ vec3 p=fract(vec3(q.xyx)*.1031); p+=dot(p,p.yzx+33.33); return fract((p.x+p.y)*p.z); }
      /* ACES nach Stephen Hill: weiche Lichter, satte Schatten */
      vec3 film(vec3 c){ c=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*c; c=(c*(c+.0245786)-.000090537)/(c*(.983729*c+.4329510)+.238081); return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*c,0.,1.); }
      void main(){ vec4 m=texture2D(map,u); vec3 c=m.rgb; vec3 w=(texture2D(map,u+vec2(px.x,0.)).rgb+texture2D(map,u-vec2(px.x,0.)).rgb+texture2D(map,u+vec2(0.,px.y)).rgb+texture2D(map,u-vec2(0.,px.y)).rgb)*.25; c=max(c+(c-w)*.28,c*.5);
        float a=mix(1.,texture2D(ecken,u).r,ao); c*=mix(vec3(a),vec3(1.),vec3(.10,.05,.0)); c+=texture2D(glow,u).rgb*amount; c*=ev; 
        vec2 q=u-.5; if(klar<.5) c*=1.-.22*smoothstep(.35,.95,length(q*vec2(1.,1.12))*1.25); c=film(c*1.18); float l=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(l),c,1.16); c=mix(c,c*vec3(1.03,1.,.965),smoothstep(.2,.8,l)); c=pow(c,vec3(1./2.2));
        gl_FragColor=vec4(c+(h(gl_FragCoord.xy+floor(t*60.)*7.)-.5)*(klar>.5?0.:.014),klar>.5?m.a:1.); }`,{map:{value:null},glow:{value:null},ecken:{value:null},amount:{value:0},t:{value:0},ao:{value:1},ev:{value:1},klar:{value:0},px:{value:new U}})}size(e,t){this.main.setSize(e,t),this.chain.forEach((n,r)=>n.setSize(Math.max(2,e>>r+1),Math.max(2,t>>r+1)));for(let n of this.ecken)n.setSize(Math.max(2,e>>1),Math.max(2,t>>1))}pass(e,t,n,r=0){let i=e.material.uniforms;i.map&&(i.map.value=t.texture),i.px?.value.set(1/t.width,1/t.height),i.first&&(i.first.value=r),this.r.setRenderTarget(n),e.render(this.r)}render(e,t,n){let r=this.r,i=r.autoClear,a=t.projectionMatrix.elements;if(r.info.autoReset=!1,r.info.reset(),r.setRenderTarget(this.main),r.render(e,t),r.autoClear=!1,this.ao){for(let e of[this.eck,this.weich]){let n=e.material.uniforms;n.pr.value.set(a[0],a[5],a[8],a[9]),n.nf.value.set(t.near,t.far)}let[e,n]=this.ecken;this.pass(this.eck,e,n),this.pass(this.weich,n,e)}if(this.glow){this.chain.forEach((e,t)=>this.pass(this.down,t?this.chain[t-1]:this.main,e,+!t));for(let e=4;e>0;e--)this.pass(this.up,this.chain[e],this.chain[e-1])}let o=this.out.material.uniforms;o.glow.value=this.chain[0].texture,o.ecken.value=this.ecken[0].texture,o.ao.value=+!!this.ao,o.ev.value=this.belichtung,o.klar.value=+!!this.klar,o.amount.value=this.glow?.1:0,o.t.value=n%10,this.pass(this.out,this.main,null),r.autoClear=i}dispose(){this.main.depthTexture?.dispose(),this.main.dispose();for(let e of[...this.chain,...this.ecken])e.dispose();for(let e of[this.down,this.up,this.out,this.eck,this.weich])e.material.dispose(),e.dispose()}},Z=(e,t,n=.5,r=0,i=0,a=0)=>({l:vv[e],c:t,r:n,m:r,g:i,v:a}),Sy={ziegel:Z(`ziegel`,`#b9795c`,.5,0,0,.35),ziegelGelb:Z(`ziegel`,`#cdb084`,.5,0,0,.3),ziegelDunkel:Z(`ziegel`,`#8f5a48`,.5,0,0,.3),ziegelRot:Z(`ziegel`,`#b05a41`),quader:Z(`quader`,`#d9cbb0`),glatt:Z(`glatt`,`#d8d4cc`),putz:Z(`putz`,`#eee5d4`,.5,0,0,.9),weiss:Z(`putz`,`#f1ede4`),creme:Z(`putz`,`#e9dcc0`),grau:Z(`putz`,`#b9b4aa`),lack:Z(`glatt`,`#f4f1ea`,.4),rahmen:Z(`glatt`,`#ece8de`,.45),stein:Z(`quader`,`#d9cbb0`),steinHell:Z(`quader`,`#e9e0cd`),steinGrau:Z(`quader`,`#a9a59c`),steinDunkel:Z(`quader`,`#77736d`),glattstein:Z(`beton`,`#ddd2bc`),sockel:Z(`beton`,`#a8a297`),schiefer:Z(`schiefer`,`#6d7480`),schieferBlau:Z(`schiefer`,`#56647c`),pfanne:Z(`pfanne`,`#b8674a`),pfanneRot:Z(`pfanne`,`#a94f3a`),blei:Z(`blech`,`#8d949b`,.55,.45),kupfer:Z(`blech`,`#6fa596`,.75),zink:Z(`blech`,`#a9b0b5`,.5,.6),asphalt:Z(`asphalt`,`#5b5b5e`),platten:Z(`platten`,`#c3bcae`),plattenHell:Z(`platten`,`#ddd5c4`),pflaster:Z(`pflaster`,`#a39c92`),bord:Z(`beton`,`#b5b0a5`),beton:Z(`beton`,`#b9b5ac`),strich:Z(`asphalt`,`#ece9df`),gelb:Z(`asphalt`,`#d6b23c`),holz:Z(`holz`,`#a87c50`),holzDunkel:Z(`holz`,`#5d422c`),holzGrau:Z(`holz`,`#8d857a`),balken:Z(`holz`,`#40312a`),rinde:Z(`rinde`,`#8a7560`),palmrinde:Z(`rinde`,`#b09a80`),schwelle:Z(`holz`,`#6b5844`),gras:Z(`gras`,`#ffffff`),wiese:Z(`gras`,`#eef2d8`),erde:Z(`kies`,`#5e4634`),kies:Z(`kies`,`#c4b79e`),schotter:Z(`kies`,`#9a938a`),sand:Z(`sand`,`#e6d0a4`),hecke:Z(`hecke`,`#ffffff`),fels:Z(`fels`,`#9a9187`),felsDunkel:Z(`fels`,`#6a645f`),felsWarm:Z(`fels`,`#a98f74`),eisen:Z(`glatt`,`#1d1f22`,.42,.35),stahl:Z(`glatt`,`#aab0b6`,.3,.85),chrom:Z(`glatt`,`#e4e8ec`,.08,1),gold:Z(`glatt`,`#d8a840`,.22,1),messing:Z(`glatt`,`#b98f45`,.34,.9),bronze:Z(`glatt`,`#7a5a38`,.42,.75),gummi:Z(`glatt`,`#17181a`,.85),schwarz:Z(`glatt`,`#141518`,.5),glas:Z(`glatt`,`#2c3840`,.05,.7),glasHell:Z(`glatt`,`#a9bfc6`,.06,.72),wasser:Z(`wasser`,`#ffffff`),rot:Z(`glatt`,`#b3171c`,.28),blau:Z(`glatt`,`#1c3a6e`,.35),gruen:Z(`glatt`,`#1f4a34`,.4),tuerlack:Z(`glatt`,`#29455c`,.25,0,0,0),licht:Z(`glatt`,`#ffd9a0`,.5,0,.62),lichtKalt:Z(`glatt`,`#a8e0ff`,.5,0,.62),glimm:Z(`glatt`,`#b48cff`,.4,0,.72),schuppen:Z(`schuppen`,`#3f7f6a`,.5),schuppenHell:Z(`schuppen`,`#c9a86a`,.6),pilz:Z(`putz`,`#a5251f`,.24),stoff:Z(`holz`,`#c9bfa8`,.9)},Q=(e,t,n={})=>({...Sy[e],c:t,v:0,...n}),Cy=W,wy=Math.PI*2,Ty=()=>({p:[],n:[],uv:[],m:[],t:[],i:[]}),Ey=new Map,e2=e=>{let t=Ey.get(e);if(!t){let n=parseInt(e.slice(1),16);t=[n>>16,n>>8&255,n&255],Ey.set(e,t)}return t},t2=class{fest=Ty();laub=Ty();M=new q;N=new G;flip=!1;saat;glied=0;grob;constructor(e=5,t=!1){this.saat=e,this.grob=t}rnd=()=>(this.saat=this.saat*16807%0x7fffffff,this.saat/0x7fffffff);at(e,t,n,r=1){let i=this.M.clone(),a=this.flip,o=new vn().setFromEuler(typeof t==`number`?new Sr(0,t,0):new Sr(...t)),s=typeof r==`number`?new Cy(r,r,r):new Cy(...r);this.M.multiply(new q().compose(new Cy(...e),o,s)),this.N.getNormalMatrix(this.M),this.flip=this.M.determinant()<0,n(),this.M.copy(i),this.N.getNormalMatrix(this.M),this.flip=a}a=new Cy;b=new Cy;punkt(e,t,n,r,i,a,o){this.a.set(...t).applyMatrix4(this.M),this.b.set(...n).applyMatrix3(this.N).normalize(),e.p.push(this.a.x,this.a.y,this.a.z),e.n.push(this.b.x,this.b.y,this.b.z),e.uv.push(r,i),e.m.push(a[0],a[1],a[2],a[3]),e.t.push(o[0],o[1],o[2],o[3])}art(e){let t=typeof e==`string`?Sy[e]:e,n=e2(t.c);return[[t.l,(t.r??.5)*255,(t.m??0)*255,(t.g??0)*255],[n[0],n[1],n[2],this.glied||(t.v??0)*255]]}tri(e,t,n,r){let[i,a]=this.art(e),o=new Cy,s=new Cy,c=new Cy;for(let e=0;e<t.length;e+=3){let l=t[e],u=t[e+1],d=t[e+2];if(o.set(u[0]-l[0],u[1]-l[1],u[2]-l[2]),s.set(d[0]-l[0],d[1]-l[1],d[2]-l[2]),c.crossVectors(o,s),c.lengthSq()<1e-12)continue;c.normalize();let f=this.fest,p=f.p.length/3,m=!1;if(e%6==0&&t[e+3]===l&&t[e+4]===d){let n=t[e+5];o.set(n[0]-l[0],n[1]-l[1],n[2]-l[2]),m=s.cross(o).lengthSq()>1e-12}let h=Math.abs(c.y)>.92,g=Math.hypot(c.x,c.z)||1,_=c.z/g,v=-c.x/g,y=e=>h?[e[0],e[2]]:[e[0]*_+e[2]*v,e[1]/Math.max(.35,g)];for(let o of m?[0,1,2,5]:[0,1,2]){let s=t[e+o],l=r?r[e+o]:y(s);this.punkt(f,s,n?n[e+o]:[c.x,c.y,c.z],l[0],l[1],i,a)}this.flip?f.i.push(p,p+2,p+1):f.i.push(p,p+1,p+2),m&&(this.flip?f.i.push(p,p+3,p+2):f.i.push(p,p+2,p+3),e+=3)}}quad(e,t,n,r,i,a){this.tri(e,[t,n,r,t,r,i],null,a?[a[0],a[1],a[2],a[0],a[2],a[3]]:null)}box(e,t,n,r,i,a,o,s=n>1.2){let c=t-i/2,l=t+i/2,u=r-o/2,d=r+o/2,f=n+a;this.quad(e,[c,n,d],[l,n,d],[l,f,d],[c,f,d]),this.quad(e,[l,n,u],[c,n,u],[c,f,u],[l,f,u]),this.quad(e,[l,n,d],[l,n,u],[l,f,u],[l,f,d]),this.quad(e,[c,n,u],[c,n,d],[c,f,d],[c,f,u]),this.quad(e,[c,f,d],[l,f,d],[l,f,u],[c,f,u]),s&&this.quad(e,[c,n,u],[l,n,u],[l,n,d],[c,n,d])}prisma(e,t,n,r,i={}){let a=(t,a)=>t.forEach((o,s)=>{let c=t[(s+1)%t.length],[l,u]=a?[c,o]:[o,c];this.quad(i.seite??e,[l[0],l[1],r],[l[0],l[1],n],[u[0],u[1],n],[u[0],u[1],r])});if(i.mantel!==!1&&(a(t,!1),i.loch&&a(i.loch,!0)),i.deckel===!1)return;let o=t.map(e=>new U(...e)),s=i.loch?.map(e=>new U(...e)).reverse(),c=[...o,...s??[]];for(let t of hu.triangulateShape(o,s?[s]:[])){let[i,a,o]=t,s=(e,t)=>[c[e].x,c[e].y,t];this.tri(e,[s(i,r),s(a,r),s(o,r)],null,null),this.tri(e,[s(i,n),s(o,n),s(a,n)],null,null)}}dreh(e,t,n,r,i=16,a={}){this.grob&&i>8&&(i=Math.max(8,Math.round(i*.6)));let o=a.von??0,s=a.bis??wy,c=[],l=[],u=[],d=Math.max(...r.map(e=>e[0])),f=0,p=r.slice(1).map((e,t)=>{let n=r[t],i=e[0]-n[0],a=e[1]-n[1],o=Math.hypot(i,a)||1;return[a/o,-i/o,o]});for(let e=0;e<p.length;e++){let m=r[e],h=r[e+1],g=p[e];if(g[2]<1e-6)continue;let _=e=>{let t=p[e];if(a.hart||!t||t[0]*g[0]+t[1]*g[1]<.85)return[g[0],g[1]];let n=t[0]+g[0],r=t[1]+g[1],i=Math.hypot(n,r);return[n/i,r/i]},v=_(e-1),y=_(e+1);for(let e=0;e<i;e++){let r=o+(s-o)*e/i,p=o+(s-o)*(e+1)/i,_=(r+p)/2,b=(e,r)=>[t+Math.sin(r)*e[0],e[1],n+Math.cos(r)*e[0]],x=(e,t)=>{let n=i<=8&&a.hart?_:t;return[Math.sin(n)*e[0],e[1],Math.cos(n)*e[0]]},S=r*d,C=p*d;c.push(b(m,r),b(m,p),b(h,p),b(m,r),b(h,p),b(h,r)),l.push(x(v,r),x(v,p),x(y,p),x(v,r),x(y,p),x(y,r)),u.push([S,f],[C,f],[C,f+g[2]],[S,f],[C,f+g[2]],[S,f+g[2]])}f+=g[2]}this.tri(e,c,l,u)}zyl(e,t,n,r,i,a,o,s=12){this.dreh(e,t,r,a>.001?[[i,n],[a,n+o],[0,n+o]]:[[i,n],[0,n+o]],s)}kugel(e,t,n,r,i,a=1,o=1,s=1,c=14,l=-1){let u=Math.max(4,Math.round(c*.6)),d=Math.asin(l),f=Array.from({length:u+1},(e,t)=>{let n=d+(Math.PI/2-d)*t/u;return[Math.max(0,Math.cos(n))*i,Math.sin(n)*i]});this.at([t,n,r],0,()=>this.dreh(e,0,0,f,c),[a,o,s])}haut(e,t,n={}){let r=n.zu!==!1,i=t[0].length,a=r?i:i-1,o=Math.cos(n.hart??.7),s=[],c=(e,t,n,r)=>{let i=new Cy(n[0]-e[0],n[1]-e[1],n[2]-e[2]),a=new Cy(r[0]-t[0],r[1]-t[1],r[2]-t[2]);return i.cross(a),i.lengthSq()<1e-14?[0,0,0]:(i.normalize(),[i.x,i.y,i.z])};for(let e=0;e<t.length-1;e++){s.push([]);for(let n=0;n<a;n++)s[e].push(c(t[e][n],t[e][(n+1)%i],t[e+1][(n+1)%i],t[e+1][n]))}let l=(e,t,n)=>{let a=0,c=0,l=0;for(let[u,d]of[[0,0],[-1,0],[0,-1],[-1,-1]]){let f=r?(t+d+i)%i:t+d,p=s[e+u]?.[f];p&&p[0]*n[0]+p[1]*n[1]+p[2]*n[2]>o&&(a+=p[0],c+=p[1],l+=p[2])}let u=Math.hypot(a,c,l);return u?[a/u,c/u,l/u]:n},u=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]),d=[0],f=t[Math.floor(t.length/2)];for(let e=0;e<a;e++)d.push(d[e]+u(f[e],f[(e+1)%i]));let p=0;for(let n=0;n<t.length-1;n++){let o=u(t[n][0],t[n+1][0])||.01;for(let c=0;c<a;c++){let a=(c+1)%i,u=t[n][c],f=t[n][a],m=t[n+1][a],h=t[n+1][c],g=s[n][c],_=l(n,c,g),v=l(n,c+1===i&&r?0:c+1,g),y=l(n+1,c+1===i&&r?0:c+1,g),b=l(n+1,c,g),x=d[c],S=d[c+1];this.tri(typeof e==`function`?e(n,c):e,[u,f,m,u,m,h],[_,v,y,_,y,b],[[x,p],[S,p],[S,p+o],[x,p],[S,p+o],[x,p+o]])}p+=o}if(n.kappen!==!1&&r)for(let[n,r]of[[t[0],!0],[t[t.length-1],!1]]){let a=n.reduce((e,t)=>[e[0]+t[0]/i,e[1]+t[1]/i,e[2]+t[2]/i],[0,0,0]);for(let o=0;o<i;o++){let s=n[o],c=n[(o+1)%i];this.tri(typeof e==`function`?e(r?0:t.length-2,o):e,r?[a,c,s]:[a,s,c],null,null)}}}rohr(e,t,n,r=8,i=Math.max(2,t.length*3),a=1){let o=new ml(t.map(e=>new Cy(...e))),s=o.computeFrenetFrames(i,!1),c=[];for(let e=0;e<=i;e++){let t=e/i,l=o.getPointAt(t),u=typeof n==`number`?n:n(t),d=s.normals[e],f=s.binormals[e];c.push(Array.from({length:r},(e,t)=>{let n=t/r*wy,i=Math.cos(n)*u,o=Math.sin(n)*u*a;return[l.x+d.x*i+f.x*o,l.y+d.y*i+f.y*o,l.z+d.z*i+f.z*o]}))}this.haut(e,c,{hart:1.2})}pfad(e,t,n,r,i=t.length*6){let a=new ml(t.map(([e,t])=>new Cy(e,0,t))),o=[];for(let e=0;e<=i;e++){let t=e/i,s=a.getPoint(t),c=a.getTangent(t),l=Math.hypot(c.x,c.z)||1,u=n*(1+.06*Math.sin(e*2.3));o.push([[s.x-c.z/l*u,r,s.z+c.x/l*u],[s.x+c.z/l*u,r,s.z-c.x/l*u]])}for(let t=0;t<i;t++)this.quad(e,o[t][0],o[t+1][0],o[t+1][1],o[t][1])}ring(e,t,n,r,i,a,o=[0,0,0],s=wy,c=40,l=7){this.at([t,n,r],o,()=>{let t=Math.max(6,Math.round(c*s/wy)),n=s>wy-.01,r=Array.from({length:t+1},(e,n)=>{let r=n/t*s;return Array.from({length:l},(e,t)=>{let n=-t/l*wy,o=i+Math.cos(n)*a;return[Math.cos(r)*o,Math.sin(r)*o,Math.sin(n)*a]})});this.haut(e,r,{hart:1.2,kappen:!n})})}blatt(e,t,n,r,i,a=.2,o){let s=new Cy(this.rnd()-.5,this.rnd()-.5,this.rnd()-.5).normalize(),c=new Cy(this.rnd()-.5,this.rnd()-.5,this.rnd()-.5).cross(s).normalize();o&&(s.set(...o).normalize(),c.crossVectors(s,new Cy(.2,1,.1)).normalize());let l=e2(i),u=[l[0],l[1],l[2],a*255],d=r%2*.5,f=Math.floor(r/2)*.5,p=.004,m=(n,r)=>[e[0]+(s.x*n+c.x*r)*t,e[1]+(s.y*n+c.y*r)*t,e[2]+(s.z*n+c.z*r)*t],h=[[m(-.5,-.5),d+p,f+p],[m(.5,-.5),d+.5-p,f+p],[m(.5,.5),d+.5-p,f+.5-p],[m(-.5,.5),d+p,f+.5-p]],g=this.laub.p.length/3;for(let e of h)this.punkt(this.laub,e[0],n,e[1],e[2],[0,0,0,0],u);this.laub.i.push(g,g+1,g+2,g,g+2,g+3)}wedel(e,t,n,r,i,a,o=1.15){let s=e2(a),c=Math.sin(t),l=Math.cos(t),u=t=>{let a=n*t*(1-.18*t*t);return[e[0]+c*a,e[1]+r*n*t-i*n*t*t*(.6+.4*t),e[2]+l*a]};for(let e=0;e<6;e++){let t=e/6,n=(e+1)/6,r=u(t),i=u(n);for(let e of[-1,1]){let a=(t,n)=>{let r=o*(.55+.45*Math.sin(Math.PI*Math.min(1,n+.15)))*e;return[t[0]+l*r,t[1]-Math.abs(r)*(.36+.5*n),t[2]-c*r]},u=a(r,t),d=a(i,n),f=e>0?.996:.504,p=e=>.004+e*.49,m=[s[0],s[1],s[2],t*t*150],h=[s[0],s[1],s[2],n*n*150],g=[c*.3*t+l*e*.3,.9,l*.3*t-c*e*.3],_=[[r,p(t),.75,m],[i,p(n),.75,h],[d,p(n),f,h],[u,p(t),f,m]],v=this.laub.p.length/3;for(let e of _)this.punkt(this.laub,e[0],g,e[1],e[2],[0,0,0,0],e[3]);this.laub.i.push(v,v+1,v+2,v,v+2,v+3)}}}scheibe(e,t,n,r,i,a,o){let s=e2(o.innen??(typeof o.rahmen==`object`?o.rahmen.c:Sy[o.rahmen??`rahmen`].c)),c=o.cols??2,l=o.rows??2,u=[vv.fenster,c+l*16,o.innen?255:0,o.licht?255:0],d=[s[0],s[1],s[2],Math.floor(this.rnd()*255)],f=e.map(e=>new U(...e)),p=this.fest.p.length/3;for(let e of f)this.punkt(this.fest,[e.x,e.y,a],[0,0,1],(e.x-t)/r*c,(e.y-n)/i*l,u,d);for(let e of hu.triangulateShape(f,[]))for(let t of this.flip?[e[0],e[2],e[1]]:e)this.fest.i.push(p+t)}umriss(e,t,n=0,r=0){let i=e/2+r,a=-r;if(!n)return[[-i,a],[i,a],[i,t+r],[-i,t+r]];let o=t-e/2*n,s=[[-i,a],[i,a],[i,o]];if(n>1.2){let e=(i*i+(t+r-o)**2)/(2*i);for(let n=1;n<=5;n++){let a=(t+r-o)*n/5;s.push([i-e+Math.sqrt(Math.max(0,e*e-a*a)),o+a])}for(let n=4;n>0;n--){let a=(t+r-o)*n/5;s.push([-(i-e+Math.sqrt(Math.max(0,e*e-a*a))),o+a])}}else for(let e=1;e<10;e++){let t=e/10*Math.PI;s.push([Math.cos(t)*i,o+Math.sin(t)*i*n])}return s.push([-i,o]),s}fenster(e,t,n,r,i={}){this.at([e,t,0],0,()=>{let e=this.umriss(n,r,i.bogen),t=i.rahmen??`rahmen`,a=i.sturz===void 0?`glattstein`:i.sturz,o=i.bank===void 0?`glattstein`:i.bank,s=i.tief??.1;this.scheibe(e,-n/2,0,n,r,.02,i);let c=this.umriss(n,r,i.bogen,.09);this.grob?(this.prisma(t,c,0,.012,{mantel:!1}),o&&this.box(o,0,-.2,.09,n+.36,.13,.24)):(this.prisma(t,c,0,.07,{loch:e}),a&&(i.bogen?this.prisma(a,this.umriss(n,r,i.bogen,.26),0,s,{loch:c}):this.box(a,0,r+.09,s/2,n+.5,.26,s,!0)),o&&this.box(o,0,-.2,.09,n+.36,.13,.24,!0))})}reihe(e,t,n,r,i={}){for(let a of t)for(let t of e)this.fenster(t,a,n,r,i)}tuer(e,t=1.1,n=2.3,r=`tuerlack`,i={}){let a=i.stufen??2,o=a*.16,s=i.rahmen??`weiss`;this.at([e,0,0],0,()=>{for(let e=0;e<a;e++)this.box(`glattstein`,0,0,.18+(a-e)*.15,t+.7,(e+1)*.16,.36+(a-e)*.3);this.box(r,0,o,.03,t,n,.06);for(let e of[-1,1])for(let[n,i]of[[.25,.75],[1.25,.85]])this.box(r,e*t*.23,o+n,.075,t*.34,i,.03);this.kugel(`messing`,t*.36,o+1.05,.12,.05,1,1,1,6);let e=i.oberlicht===!1?n:n+.55;i.oberlicht!==!1&&this.at([0,o+n+.08,0],0,()=>this.scheibe(this.umriss(t,.42),-t/2,0,t,.42,.03,{cols:3,rows:1,licht:!0}));for(let n of[-1,1])this.box(s,n*(t/2+.14),o,.08,.26,e,.16);if(this.box(s,0,o+e,.1,t+.62,.24,.22,!0),i.dach){this.box(s,0,o+e+.24,.35,t+1,.12,.8,!0);for(let n of[-1,1])this.box(s,n*(t/2+.22),o+e-.25,.3,.14,.5,.45,!0)}})}gesims(e,t,n,r,i,a,o=.3,s=.25){this.box(e,t,n,r,i+s,o*.45,a+s,!0),this.box(e,t,n+o*.45,r,i+s*2,o*.55,a+s*2,!0)}seite(e,t,n,r){let i=t%2?e.w/2:e.d/2,a=t*Math.PI/2;this.at([e.x+Math.sin(a)*i,n,e.z+Math.cos(a)*i],a,r)}sattel(e,t,n,r,i,a,o,s,c=.3){let l=i/2+c,u=a/2+c,d=c*o/(a/2);for(let c of[1,-1]){let f=(e,n,i)=>[t+e*c,i,r+n*c];this.quad(e,f(-l,u,n-d),f(l,u,n-d),f(l,0,n+o),f(-l,0,n+o)),this.quad(`rahmen`,f(-l,u,n-d-.16),f(l,u,n-d-.16),f(l,u,n-d),f(-l,u,n-d)),this.quad(`rahmen`,f(l,u,n-d-.16),f(l,0,n+o-.16),f(l,0,n+o),f(l,u,n-d)),this.quad(`rahmen`,f(-l,0,n+o-.16),f(-l,u,n-d-.16),f(-l,u,n-d),f(-l,0,n+o)),this.quad(`sockel`,f(-l,0,n+o-.16),f(l,0,n+o-.16),f(l,u,n-d-.16),f(-l,u,n-d-.16)),s&&this.tri(s,[f(i/2,a/2,n),f(i/2,-a/2,n),f(i/2,0,n+o)],null,null)}this.rohr(`sockel`,[[t-l,n+o,r],[t+l,n+o,r]],.1,5,2)}walm(e,t,n,r,i,a,o,s,c,l=`blei`){let u=i/2,d=a/2,f=s/2,p=c/2,m=n+o,h=[[[t-u,n,r+d],[t+u,n,r+d],[t+f,m,r+p],[t-f,m,r+p]],[[t+u,n,r-d],[t-u,n,r-d],[t-f,m,r-p],[t+f,m,r-p]],[[t+u,n,r+d],[t+u,n,r-d],[t+f,m,r-p],[t+f,m,r+p]],[[t-u,n,r-d],[t-u,n,r+d],[t-f,m,r+p],[t-f,m,r-p]]];for(let t of h)this.quad(e,...t);l&&s>.02&&c>.02&&this.quad(l,[t-f,m,r+p],[t+f,m,r+p],[t+f,m,r-p],[t-f,m,r-p])}schornstein(e,t,n,r,i=1.3,a=.6,o=3,s=`ziegel`){this.box(s,e,t,n,i,r,a),this.box(`sockel`,e,t+r-.35,n,i+.16,.12,a+.16,!0),this.box(`sockel`,e,t+r,n,i+.2,.14,a+.2,!0);for(let a=0;a<o;a++)this.zyl(`pfanne`,e+(a-(o-1)/2)*(i/o),t+r+.14,n,.15,.11,.5,8)}saeule(e,t,n,r,i,a,o=12){this.box(e,t,n,r,i*2.7,i*.5,i*2.7),this.dreh(e,t,r,[[i*1.25,n+i*.5],[i*1.28,n+i*.8],[i,n+i*1.1],[i*1.02,n+a*.35],[i*.84,n+a-i*1.3],[i*.95,n+a-i*1.2],[i*1.25,n+a-i*.5]],o),this.box(e,t,n+a-i*.5,r,i*2.7,i*.5,i*2.7,!0)}balustrade(e,t,n,r,i=.9,a=.28){let o=Math.hypot(n[0]-t[0],n[1]-t[1]),s=Math.atan2(-(n[1]-t[1]),n[0]-t[0]);this.at([(t[0]+n[0])/2,r,(t[1]+n[1])/2],s,()=>{this.box(e,0,0,0,o,i*.16,a,!0),this.box(e,0,i*.84,0,o,i*.16,a*1.2,!0);let t=this.grob?0:Math.max(2,Math.round(o/.42));this.grob&&this.box(`sockel`,0,i*.16,0,o,i*.7,.04);for(let n=0;n<t;n++)this.dreh(e,-o/2+(n+.5)*o/t,0,[[.06,i*.16],[.11,i*.36],[.05,i*.68],[.08,i*.84]],6);for(let t of[-1,1])this.box(e,t*o/2,0,0,a*1.25,i*1.1,a*1.25)})}gelaender(e,t,n,r=1,i=`eisen`,a=.24){let o=Math.hypot(t[0]-e[0],t[1]-e[1]),s=Math.atan2(-(t[1]-e[1]),t[0]-e[0]);this.at([(e[0]+t[0])/2,n,(e[1]+t[1])/2],s,()=>{for(let e of[.12,.92])this.box(i,0,r*e,0,o,.045,.05,!0);let e=Math.max(1,Math.round(o/(this.grob?a*4:a)));for(let t=0;t<=e;t++){let n=-o/2+t*o/e;this.box(i,n,0,0,t%6?.028:.06,r*(t%6?1.03:1.12),t%6?.028:.06)}})}zinnen(e,t,n,r,i,a,o=.55,s=.7,c=.4){let l=(t,r,i)=>{let a=Math.max(2,Math.round(t/(o*2)));for(let l=0;l<a;l++){let u=r(-t/2+(l+.5)*t/a);this.box(e,u[0],n,u[2],i?o:c,s,i?c:o)}};for(let e of[-1,1])l(i,n=>[t+n,0,r+e*(a-c)/2],!0),l(a-c*2,n=>[t+e*(i-c)/2,0,r+n],!1)}zinnenRund(e,t,n,r,i,a=10,o=.7,s=.35){for(let c=0;c<a;c++){let l=c/a*wy;this.at([t+Math.sin(l)*(i-s/2),n,r+Math.cos(l)*(i-s/2)],l,()=>this.box(e,0,0,0,wy*i/a*.55,o,s))}}uhr(e,t={}){if(this.at([0,0,0],[Math.PI/2,0,0],()=>{this.dreh(t.rand??`gold`,0,0,[[e*1.12,0],[e*1.12,.16],[e*.98,.2],[e*.96,.1]],32),this.dreh(t.blatt??{l:vv.glatt,c:`#fff3da`,r:.4,g:.22},0,0,[[e,.1],[0,.1]],32)}),!this.grob)for(let t=0;t<12;t++)this.at([0,0,.11],[0,0,t/12*wy],()=>this.box(`schwarz`,0,e*(t%3?.8:.72),.01,e*(t%3?.035:.06),e*(t%3?.12:.2),.02,!0));for(let[t,n,r]of[[-1.05,.52,.09],[.62,.8,.06]])this.at([0,0,.14],[0,0,t],()=>this.box(`schwarz`,0,-e*.12,.01,e*r,e*(n+.12),.03,!0))}fahne(e,t,n,r,i){this.zyl(`stahl`,e,t,n,.06,.03,r,6),this.kugel(`gold`,e,t+r,n,.09,1,1,1,6);let a=[],o=[];for(let i=0;i<=6;i++){let s=i/6;a.push([e+.05+s*1.7,t+r-.15-s*.12,n+Math.sin(s*6)*.16*s]),o.push([e+.05+s*1.7,t+r-1.1-s*.16,n+Math.sin(s*6+.5)*.18*s])}for(let e of[0,1])this.haut(i,e?[a,o]:[o,a],{zu:!1,hart:1.5})}fertig(){let e=e=>{let t=new xo,n=e.p.length/3;t.setAttribute(`position`,new oo(e.p,3));let r=new Int8Array(n*4);for(let t=0;t<n;t++)for(let n=0;n<3;n++)r[t*4+n]=Math.round(e.n[t*3+n]*127);return t.setAttribute(`normal`,new ro(r,4,!0)),t.setAttribute(`uv`,new oo(e.uv,2)),t.setAttribute(`mat`,new ro(new Uint8Array(e.m),4)),t.setAttribute(`tint`,new ro(new Uint8Array(e.t),4,!0)),t.setIndex(n>65535?new ao(e.i,1):new io(e.i,1)),t};return{fest:e(this.fest),laub:this.laub.p.length?e(this.laub):null}}},n2=Math.PI*2,r2=(e,t)=>{let n=parseInt(e.slice(1),16),r=e=>Math.max(0,Math.min(255,Math.round(e*t))).toString(16).padStart(2,`0`);return`#${r(n>>16)}${r(n>>8&255)}${r(n&255)}`},i2=[`#9cb84a`,`#b2c052`,`#84a646`,`#c4bf52`];function a2(e,t,n,r,i=8,a=i2[0],o=1,s=1){let c=i*.33*o,l=n+i*.64,u=[[0,i*.12,0]];for(let t=0;t<6;t++){let n=t/6*n2+e.rnd()*.9,r=c*(.5+e.rnd()*.22);u.push([Math.sin(n)*r,(e.rnd()-.55)*i*.2,Math.cos(n)*r])}let d=i*.028;e.rohr(`rinde`,[[t,n-.1,r],[t+d*1.5,n+i*.2,r],[t,n+i*.42,r+d],[t,l,r]],e=>d*(1.5-1.15*e)+(e<.08?d*.6:0),7,6),u.slice(1).forEach((a,o)=>{o%2==0&&e.rohr(`rinde`,[[t,n+i*(.32+.03*o),r],[t+a[0]*.5,l+a[1]*.5-i*.05,r+a[2]*.5],[t+a[0],l+a[1],r+a[2]]],e=>d*(.62-.45*e),5,4)});let f=Math.round(26*s);for(let[n,o]of u.entries()){let s=c*(n?.56:.68);for(let n=0;n<f;n++){let u=e.rnd()*2-1,d=e.rnd()*n2,f=Math.sqrt(1-u*u),p=s*(.62+.38*e.rnd()),m=[t+o[0]+Math.sin(d)*f*p,l+o[1]+u*p*.86,r+o[2]+Math.cos(d)*f*p],h=m[0]-t,g=m[1]-l+c*.35,_=m[2]-r,v=Math.hypot(h,g,_)||1,y=(m[1]-(l-c))/(2*c),b=Math.min(1,Math.hypot(h,_)/(c*1.2));e.blatt(m,i*(.155+.05*e.rnd()),[h/v,g/v,_/v],n%2,r2(a,.62+.42*Math.max(0,Math.min(1,y))+.14*b+(e.rnd()-.5)*.16),.1+.18*Math.max(0,y))}}}function o2(e,t,n,r,i=10,a=1,o=`#a6b45c`){let s=e.rnd()*n2,c=[t+Math.sin(s)*a,n+i,r+Math.cos(s)*a];e.rohr(`palmrinde`,[[t,n-.1,r],[t+Math.sin(s)*a*.15,n+i*.35,r+Math.cos(s)*a*.15],[t+Math.sin(s)*a*.55,n+i*.75,r+Math.cos(s)*a*.55],c],e=>.17+.16*Math.max(0,.14-e)*7+(e>.93?.05:0),8,9);for(let t=0;t<5;t++){let n=t/5*n2;e.kugel(Q(`holz`,`#6d5a2c`),c[0]+Math.sin(n)*.26,c[1]-.16,c[2]+Math.cos(n)*.26,.15,1,1.15,1,7)}for(let t=0;t<19;t++){let n=t/19,r=t*2.399963+e.rnd()*.3;e.wedel([c[0],c[1]+.05,c[2]],r,3.1+e.rnd()*.8,.95-1.35*n,.62+.22*n+e.rnd()*.1,r2(o,1.08-.42*n+(e.rnd()-.5)*.12),.8)}for(let t=0;t<4;t++)e.wedel([c[0],c[1]-.2,c[2]],e.rnd()*n2,2.2,-.75,.5,`#a58b56`,.5)}function s2(e,t,n,r,i=6,a=.75){e.zyl(`rinde`,t,n-.1,r,.12,.08,i*.5,6);let o=Math.round(i*13);for(let s=0;s<o;s++){let c=s/o,l=s*2.4,u=a*Math.sin(Math.PI*(.16+.82*c))**.8;e.blatt([t+Math.sin(l)*u*.72,n+.3+c*(i-.4),r+Math.cos(l)*u*.72],.95,[Math.sin(l)*.9,.35,Math.cos(l)*.9],1,r2(`#5f7a45`,.8+.35*c+(e.rnd()-.5)*.2),.06+.1*c)}}function c2(e,t,n,r,i=.7,a=`#86a052`,o=0){let s=Math.round(14+i*12);for(let c=0;c<s;c++){let s=c*2.4,l=.05+.9*e.rnd(),u=Math.sqrt(1-l*l*.8),d=i*(.55+.35*e.rnd()),f=[t+Math.sin(s)*u*d,n+l*d*1.05,r+Math.cos(s)*u*d];e.blatt(f,i*.95,[Math.sin(s)*u*.8,.55,Math.cos(s)*u*.8],o&&e.rnd()<o?3:c%2,o&&c%3==0?`#ffffff`:r2(a,.65+.5*l),.04)}}function l2(e,t,n,r,i,a,o,s=3.2){let c=Math.round(i*a*s);for(let s=0;s<c;s++){let c=[t+(e.rnd()-.5)*i,n+.2+e.rnd()*.18,r+(e.rnd()-.5)*a],l=s%3>0;e.blatt(c,l?.74:.7,[.1,.98,.1],l?3:0,l?o[Math.floor(e.rnd()*o.length)]:`#7f9a4e`,.02,[1,(e.rnd()-.5)*.6,e.rnd()-.5])}}function u2(e,t,n,r,i,a,o,s=!0){if(e.box(`hecke`,t,n,r,i,a,o),!s)return;let c=Math.round(Math.max(i,o)*1.7);for(let s=0;s<c;s++){let l=(s+.5)/c-.5,u=s%2?1:-1;e.blatt([t+(i>=o?l*i:u*i/2.3),n+a-.05,r+(i>=o?u*o/2.3:l*o)],.62,[0,1,0],1,`#74903f`,.02)}}function d2(e,t,n,r,i=`pfanne`,a=1){e.dreh(i,t,r,[[.24*a,n],[.38*a,n+.55*a],[.42*a,n+.55*a],[.42*a,n+.66*a],[.36*a,n+.66*a],[.34*a,n+.58*a],[0,n+.58*a]],12),c2(e,t,n+.55*a,r,.5*a,`#7d9a4d`,.3)}var f2=.05,$=.17,p2=2.7,m2=[[0,-1],[1,0],[0,1],[-1,0]];function h2(e,t,n,r=`platten`,i=$){e.box(r,0,-.25,0,t*8-.02,i+.25,n*8-.02)}function g2(e,t,n,r=`gras`){e.box(`bord`,0,-.25,0,t*8-.02,.37,n*8-.02),e.box(r,0,0,0,t*8-.36,.19,n*8-.36)}function _2(e,t,n,r,i=4.6,a=1){e.dreh(`eisen`,t,r,[[.24*a,n],[.24*a,n+.3],[.15*a,n+.42],[.13*a,n+.95],[.075*a,n+1.1],[.055*a,n+i-.5],[.11*a,n+i-.44],[.05*a,n+i-.3],[.09*a,n+i]],10),e.box(`eisen`,t,n+i-.62,r,.8*a,.05,.05,!0),e.dreh(Q(`licht`,`#ffe2b4`,{g:.46}),t,r,[[.13*a,n+i+.02],[.24*a,n+i+.55*a]],4,{hart:!0}),e.dreh(`eisen`,t,r,[[.3*a,n+i+.55*a],[.3*a,n+i+.6*a],[.12*a,n+i+.82*a],[.05*a,n+i+.95*a],[0,n+i+1.05*a]],8)}function v2(e,t,n,r,i=0){e.at([t,n,r],i,()=>{for(let t of[-.75,.75])e.box(`eisen`,t,0,0,.06,.44,.46),e.box(`eisen`,t,.44,-.22,.06,.5,.06);for(let t=0;t<4;t++)e.box(`holz`,0,.44,-.18+t*.13,1.8,.04,.1,!0);for(let t=0;t<3;t++)e.box(`holz`,0,.58+t*.14,-.24,1.8,.1,.035,!0)})}var y2=(e,t,n,r=$)=>e.dreh(`eisen`,t,n,[[.12,r],[.1,r+.12],[.08,r+.75],[.12,r+.8],[.09,r+.95],[0,r+1]],8);function b2(e,t,n,r,i){let a=[[-8,i]],o=16/r;a.push([-8,-2.6]);for(let e=0;e<r;e++){let t=-8+(e+.5)*o,n=o/2-.55;a.push([t-n,-2.6]);for(let e=0;e<=8;e++){let r=Math.PI-e/8*Math.PI;a.push([t+Math.cos(r)*n,-1.75+Math.sin(r)*1.35])}a.push([t+n,-2.6])}a.push([8,-2.6],[8,i]),e.at([0,0,0],-Math.PI/2,()=>e.prisma(t,a,-n,n));for(let t=1;t<r;t++){let r=-8+t*o;for(let t of[-1,1])e.dreh(`steinGrau`,t*n,r,[[.75,-2.6],[.75,-.9],[.1,-.35]],8)}}var x2={bridge:function(e){b2(e,`stein`,3.98,3,0),e.box(`asphalt`,0,0,0,p2*2,f2,16);for(let t of[-1,1]){e.box(`platten`,t*3.3,0,0,1.1,$,16),e.box(`bord`,t*2.7600000000000002,0,0,.14,.18000000000000002,16),e.balustrade(`steinHell`,[t*3.86,-7.7],[t*3.86,7.7],$,.95,.24);for(let n of[-7.7,0,7.7])e.box(`steinHell`,t*3.86,0,n,.5,1.35,.5),_2(e,t*3.86,1.35,n,2.2,.9)}for(let t=0;t<6;t++)e.box(`strich`,0,f2,-6.7+t*2.7,.12,.006,1.4)},viaduct:function(e){b2(e,`ziegel`,2.6,4,0);for(let t of[-1,1])e.box(`ziegel`,t*2.5,0,0,.36,.95,16),e.box(`stein`,t*2.5,.95,0,.5,.14,16,!0);e.box(`schotter`,0,0,0,4.7,.08,16);for(let t=0;t<24;t++)e.box(`schwelle`,0,.06,-7.67+t*.667,2.7,.13,.26);for(let t of[-.76,.76])e.box(Q(`glatt`,`#6b4a35`,{r:.8}),t,.19,0,.09,.07,16),e.box(`chrom`,t,.25,0,.075,.03,16)},plaza(e){h2(e,1,1,`plattenHell`),e.box(`pflaster`,0,$,0,4.4,.012,4.4),e.at([0,.18200000000000002,0],Math.PI/4,()=>e.box(`plattenHell`,0,0,0,2.2,.01,2.2));for(let[t,n]of[[-3.3,-3.3],[3.3,3.3]])d2(e,t,$,n,`beton`,1.2);v2(e,-3.2,$,1.2,Math.PI/2),v2(e,3.2,$,-1.2,-Math.PI/2);for(let[t,n]of[[-3.5,3.5],[3.5,-3.5]])y2(e,t,n)},lamp(e){h2(e,1,1),e.box(`bord`,0,$,0,4.4,.24,4.4),e.box(`erde`,0,$,0,4.1,.26,4.1),l2(e,0,.43000000000000005,0,3.7,3.7,[`#ffffff`,`#ffd9e6`,`#f7c6d6`],3),_2(e,0,.37,0,5.2,1.35),e.box(`eisen`,0,5,0,1.6,.06,.06,!0);for(let t of[-1,1])e.dreh(Q(`licht`,`#ffe2b4`,{g:.46}),t*.8,0,[[.12,4.35],[.22,4.9]],4,{hart:!0}),e.dreh(`eisen`,t*.8,0,[[.27,4.9],[.1,5.1],[0,5.25]],8);v2(e,0,$,3.2,0),v2(e,0,$,-3.2,Math.PI)},phone(e){h2(e,1,1);let t=(t,n,r)=>e.at([t,$,n],r,()=>{e.box(`beton`,0,0,0,1.12,.1,1.12);for(let t of[-1,1])for(let n of[-1,1])e.box(`rot`,t*.44,.1,n*.44,.13,2.25,.13);e.box(`rot`,0,.1,0,.86,.32,.86),e.box(`rot`,0,2.3,0,1.06,.34,1.06),e.dreh(`rot`,0,0,[[.76,2.64],[.72,2.7],[.4,2.86],[0,2.92]],4,{hart:!0,von:Math.PI/4,bis:Math.PI/4+Math.PI*2});for(let t=0;t<4;t++)e.at([0,0,0],t*Math.PI/2,()=>{e.box(`licht`,0,2.38,.535,.7,.16,.02),e.at([0,.44,.42],0,()=>e.scheibe([[-.38,0],[.38,0],[.38,1.84],[-.38,1.84]],-.38,0,.76,1.84,.02,{cols:3,rows:8,rahmen:`rot`,licht:t===0}))})});e.at([0,0,0],0,()=>{t(-1.5,1.3,0),t(.2,1.3,0)}),v2(e,2.7,$,.9,0),a2(e,2.4,$,-2,6.6,i2[0],.95,.9),e.box(`eisen`,2.4,$,-2,1.5,.03,1.5),e.at([-2.6,$,-2.2],0,()=>{e.dreh(`rot`,0,0,[[.3,0],[.3,.14],[.25,.18],[.25,1.3],[.31,1.34],[.31,1.44],[.1,1.6],[0,1.62]],16),e.box(`schwarz`,0,1.12,.25,.26,.05,.03)}),_2(e,-3.3,$,3.2,4.4),c2(e,-.6,$,-3.1,.75),c2(e,.4,$,-3.2,.6),y2(e,3.4,3.4)},tree(e,t){g2(e,1,1,t===2?`wiese`:`gras`),t===0?(a2(e,0,$,0,9.6,i2[0],1.05,1.15),v2(e,0,$,2.8,0)):t===1?(o2(e,-1,$,.4,10.5,1.4),o2(e,1.7,$,-1.5,7.6,-1),c2(e,.4,$,1.4,.7,`#86a052`,.35)):(a2(e,-1.5,$,-1.1,8,i2[1],.95),a2(e,1.9,$,1.5,6.4,i2[2],.9,.9)),c2(e,-2.9,$,2.7,.7,`#7d9a4d`,.4),c2(e,2.9,$,-2.8,.6)},flowers(e){g2(e,1,1);for(let t of[-1,1])u2(e,t*3.1,$,0,.45,.6,6.6),u2(e,0,$,t*3.1,5.7,.6,.45);e.box(`kies`,0,$,0,5.7,.03,5.7);let t=[[`#ff5a4e`,`#ff8a5c`],[`#ffd24a`,`#ffe58a`],[`#d9478f`,`#ff9cc4`],[`#ffffff`,`#cdb9ff`]];[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([n,r],i)=>{e.box(`erde`,n*1.45,$,r*1.45,2.1,.12,2.1),l2(e,n*1.45,.27,r*1.45,1.95,1.95,t[i],6)}),e.dreh(`steinHell`,0,0,[[.5,$],[.42,.4],[.2,.5],[.16,1],[.5,1.25],[.6,1.5],[.5,1.5],[0,1.4]],14),c2(e,0,1.4,0,.5,`#7d9a4d`,.6)},park(e){g2(e,2,2);let t=Array.from({length:22},(e,t)=>{let n=-t/22*Math.PI*2,r=3.7+.8*Math.sin(n*2+.6)+.35*Math.sin(n*5);return[1.6+Math.cos(n)*r*1.1,-.8-Math.sin(n)*r*.86]});e.at([0,0,0],[-Math.PI/2,0,0],()=>{e.prisma(`wasser`,t.map(([e,t])=>[e,-t]).reverse(),.05,.215)}),t.forEach(([t,n],r)=>{if(r%2==0&&e.kugel(r%4?`fels`:`felsWarm`,t,$,n,.42+e.rnd()*.3,1.2,.6,1,7),r%4==1)for(let r=0;r<5;r++)e.blatt([t+e.rnd()*.6,.55,n+e.rnd()*.6],.9,[0,1,0],0,`#8da04a`,.1,[.1,1,0])}),e.pfad(`kies`,[[-7.8,6],[-3.6,5.4],[-3.4,0],[-4.6,-5],[-1,-7.8]],.8,.21500000000000002),e.pfad(`kies`,[[-3.4,4.6],[1,5.6],[7.8,4.4]],.75,.21000000000000002),a2(e,-6,$,1.4,10.4,i2[0],1.05,1.15),a2(e,6,$,-6,9,i2[1]),a2(e,-6.4,$,-6,7.6,i2[2]),a2(e,6.3,$,6.6,7,i2[3]),v2(e,-1.4,$,4.2,Math.PI),v2(e,2.4,$,6.9,Math.PI),_2(e,-2.2,$,6.8,4.2),c2(e,6.9,$,1.5,.8,`#86a052`,.3),c2(e,-2.4,$,-3.6,.9);for(let[t,n,r]of[[1,.4,.5],[2.4,-1.8,2]])e.at([t,.2,n],r,()=>{e.kugel(`weiss`,0,.12,0,.3,.75,.55,1.2,9),e.rohr(`weiss`,[[0,.18,.3],[0,.42,.42],[0,.62,.34],[0,.62,.48]],.05,5,6)})},fountain(e){h2(e,1,1,`pflaster`),e.dreh(`stein`,0,0,[[3.3,$],[3.3,.35],[3.1,.42],[3.1,.75],[3.28,.82],[3.28,.95],[2.85,.95],[2.85,.4]],28),e.dreh(`wasser`,0,0,[[2.86,.72],[0,.72]],28),e.dreh(`steinHell`,0,0,[[.62,.4],[.62,.9],[.36,1.05],[.3,1.7],[.5,1.9],[1.45,2.2],[1.5,2.36],[1.35,2.36],[.3,2.2]],20),e.dreh(`wasser`,0,0,[[1.4,2.32],[0,2.32]],20),e.dreh(`steinHell`,0,0,[[.24,2.2],[.17,3],[.7,3.25],[.72,3.36],[.1,3.3],[.14,3.7],[.2,3.86],[0,4]],16);let t=Q(`wasser`,`#ffffff`);for(let n=0;n<10;n++){let r=n/10*Math.PI*2,i=Math.sin(r),a=Math.cos(r);e.rohr(t,[[i*.7,3.34,a*.7],[i*.95,3.2,a*.95],[i*1.1,2.3,a*1.1]],.035,4,5),e.rohr(t,[[i*1.48,2.34,a*1.48],[i*1.9,2.15,a*1.9],[i*2.15,.7,a*2.15]],.04,4,6)}for(let[t,n]of[[-3.5,-3.5],[3.5,3.5],[-3.5,3.5],[3.5,-3.5]])y2(e,t,n)},playground(e){g2(e,2,1),e.box(Q(`sand`,`#d9b98a`),0,$,0,13.4,.05,6.2);for(let t of[-1,1])e.box(`holz`,0,$,t*3.2,13.6,.16,.16),e.box(`holz`,t*6.8,$,0,.16,.16,6.5);e.at([-3.9,$,0],0,()=>{for(let t of[-.95,.95])for(let n of[-.95,.95])e.zyl(`holz`,t,0,n,.09,.09,3.7,8);e.box(`holz`,0,1.6,0,2.1,.12,2.1,!0);for(let t of[-1,1])for(let n=0;n<5;n++)e.box(`holz`,-.8+n*.4,1.72,t*.95,.12,.75,.05);e.dreh(Q(`holz`,`#8e4a34`),0,0,[[1.75,3.5],[0,4.7]],4,{hart:!0,von:Math.PI/4,bis:Math.PI/4+6.2832}),e.at([.95,0,0],Math.PI/2,()=>{let t=Array.from({length:9},(e,t)=>{let n=t/8,r=n*3.4,i=1.72*(1-n)**1.25+.22;return[[-.36,i+.24,r],[-.33,i,r],[.33,i,r],[.36,i+.24,r],[.4,i+.24,r],[.36,i-.05,r],[-.36,i-.05,r],[-.4,i+.24,r]].reverse()});e.haut(`stahl`,t,{hart:.6})});for(let t=0;t<6;t++)e.box(`holz`,-1.3+t*.05,.25+t*.26,0,.05,.05,.9,!0);for(let t of[-.45,.45])e.rohr(`holz`,[[-1.4,0,t],[-1,2.3,t]],.05,6,1)}),e.at([3.4,$,0],0,()=>{for(let t of[-2,2])for(let n of[-1,1])e.rohr(Q(`glatt`,`#2e6f8e`,{r:.35}),[[t,0,n*1.1],[t,2.7,0]],.06,7,1);e.rohr(Q(`glatt`,`#2e6f8e`,{r:.35}),[[-2.1,2.7,0],[2.1,2.7,0]],.06,7,1);for(let[t,n]of[[-.9,.35],[.9,-.2]]){for(let r of[-.22,.22])e.rohr(`stahl`,[[t+r,2.7,0],[t+r,.55,n]],.014,4,1);e.box(`gummi`,t,.5,n,.5,.05,.2,!0)}}),a2(e,6.9,$,-3,6.2,i2[1],.9,.8),v2(e,0,$,3.5,Math.PI)},maze(e){h2(e,2,2,`kies`);let t=[`#########`,`#...#...#`,`#.#.#.#.#`,`#.#...#.#`,`#.##*##.#`,`#.#...#.#`,`#.#.#.#.#`,`#...#...#`,`####.####`],n=1.72;t.forEach((r,i)=>{let a=0;for(;a<9;){if(r[a]!==`#`){a++;continue}let o=a;for(;r[o+1]===`#`;)o++;(o>a||t[i-1]?.[a]!==`#`&&t[i+1]?.[a]!==`#`)&&u2(e,((a+o)/2-4)*n,$,(i-4)*n,(o-a)*n+.8,2.1,.8),a=o+1}});for(let r=0;r<9;r++){let i=0;for(;i<9;){if(t[i][r]!==`#`){i++;continue}let a=i;for(;t[a+1]?.[r]===`#`;)a++;a>i&&u2(e,(r-4)*n,$,((i+a)/2-4)*n,.8,2.08,(a-i)*n+.7),i=a+1}}e.dreh(`steinHell`,0,0,[[.55,$],[.55,.5],[.3,.6],[.26,1.5],[.45,1.7],[.45,1.85],[0,1.85]],12),e.kugel(`glimm`,0,2.3,0,.42);for(let t of[-1,1])c2(e,t*n,2.2,6.9,.75)}},S2=Math.PI*2;function C2(e,t,n,r,i=1.3){e.box(`blei`,t,n,r-.7,i,1.35,1.5),e.at([t,n,r+.05],0,()=>e.fenster(0,.12,i-.36,1.05,{cols:2,rows:2,sturz:null,bank:null})),e.prisma(`schiefer`,[[t-i/2-.12,n+1.35],[t+i/2+.12,n+1.35],[t,n+1.85]],r-1.6,r+.2)}function w2(e,t){let n=t.x??0,r=t.w,i=t.d??6.2,a=t.z??-.75,o=t.stock??2,s=t.h0??3.5,c=t.h??3.05,l=t.achsen??3,u={x:n,z:a,w:r,d:i},d=Array.from({length:l},(e,t)=>((t+.5)/l-.5)*(r-.5)),f=t.schmuck??`glattstein`,p=$,m=Math.min(1.15,r/l*.52);e.box(t.eg,n,p,a,r,s,i),e.box(`sockel`,n,p,a,r+.06,.5,i+.1),t.laden||e.seite(u,0,p,()=>{d.forEach((n,i)=>{i===(t.tuerBei??0)?e.tuer(n,1.08,2.25,t.tuer??`tuerlack`,{dach:r>5}):e.fenster(n,.95,m,1.95,{cols:2,rows:4})})}),e.seite(u,2,p,()=>{d.forEach((t,n)=>{n===1?e.box(`tuerlack`,t,0,.03,.95,2.1,.06):e.fenster(t,1,m,1.6,{cols:2,rows:3,sturz:null})})}),p+=s,e.box(f,n,p-.12,a,r+.04,.26,i+.24,!0);let h=p;e.box(t.og,n,p,a,r,o*c,i);for(let t=0;t<o;t++){let n=[1.95,1.65,1.35][Math.min(2,t)];if(e.seite(u,0,h+t*c,()=>d.forEach(i=>{e.fenster(i,.62,m,n,{cols:2,rows:4,sturz:f}),t===0&&r>5&&(e.box(`eisen`,i,.42,.24,m+.5,.05,.42,!0),e.gelaender([i-m/2-.22,.44],[i+m/2+.22,.44],.46,.55))})),e.seite(u,2,h+t*c,()=>d.forEach(t=>e.fenster(t,.7,m*.94,1.5,{cols:2,rows:3,sturz:null}))),r>5)for(let n of[1,3])e.seite(u,n,h+t*c,()=>e.fenster(-.9,.7,.9,1.5,{cols:2,rows:3,sturz:null}))}p=h+o*c,e.gesims(f,n,p,a,r-.25,i,.4,.28),p+=.4;let g=t.dachS??`schiefer`;if(t.dach===`bruestung`){e.box(t.og,n,p,a+i/2-.12,r,.75,.24),e.box(t.og,n,p,a-i/2+.12,r,.75,.24);for(let o of[-1,1])e.box(t.og,n+o*(r/2-.12),p,a,.24,.75,i);e.box(f,n,p+.75,a+i/2-.12,r+.02,.1,.36,!0),e.box(`blei`,n,p,a,r-.4,.12,i-.4),e.box(`zink`,n+r*.2,p+.1,a-1,1.2,.6,.9)}else if(t.dach===`sattel`)e.sattel(g,n,p,a,r-.6,i,2.5,t.og,.3);else{e.walm(g,n,p,a,r-.5,i-.1,2.35,r-.55,i-2.5);let t=r>5?[-r*.24,r*.24]:[0];for(let r of t)C2(e,n+r,p+.35,a+i/2-.55),e.at([0,0,2*a],[0,Math.PI,0],()=>C2(e,-(n+r),p+.35,i/2-.55+a))}for(let o of[-1,1])t.dach!==`bruestung`&&(e.prisma(t.og,t.dach===`sattel`?[[-i/2-.1,0],[i/2+.1,0],[.4,2.85],[-.4,2.85]]:[[-i/2,0],[i/2,0],[i/2-1.1,2.6],[-i/2+1.1,2.6]],0,.001,{deckel:!1,mantel:!1}),e.at([n+o*(r/2-.16),p,a],Math.PI/2,()=>e.prisma(t.og,t.dach===`sattel`?[[-i/2-.1,0],[i/2+.1,0],[.4,2.85],[-.4,2.85]]:[[-i/2,0],[i/2,0],[i/2-1.1,2.6],[-i/2+1.1,2.6]],-.16,.16)));if(t.gitter!==!1){let o=a+i/2,s=d[t.tuerBei??0],c=3.72;e.gelaender([n-r/2+.08,c],[n+s-.95,c],$,1.05),e.gelaender([n+s+.95,c],[n+r/2-.08,c],$,1.05),e.box(Q(`beton`,`#4a4744`),n-(s<0?-1:1)*.9,$,(o+c)/2,r-2.6,.015,c-o-.2)}return p}function T2(e,t,n,r,i){let a=i.h??3.3,o=i.tuer??0;e.at([0,$,t],0,()=>{e.box(r,0,0,.1,n,.62,.22),e.box(r,0,a-.72,.16,n+.1,.62,.34,!0),e.box(i.schild??`gold`,0,a-.5,.34,n*.62,.2,.03,!0),e.box(r,0,a-.1,.26,n+.24,.14,.62,!0);for(let t of[-n/2+.16,n/2-.16,o-.72,o+.72])e.box(r,t,0,.16,.26,a-.72,.3),e.box(r,t,a-1.05,.22,.32,.2,.42,!0);let t=[[-n/2+.3,o-.85],[o+.85,n/2-.3]];for(let[n,o]of t)if(o-n>.5){e.scheibe([[n,.62],[o,.62],[o,a-.72],[n,a-.72]],n,.62,o-n,a-1.34,.08,{cols:Math.max(1,Math.round((o-n)/.95)),rows:1,rahmen:r,licht:!0});let t=Math.floor((o-n)/.34);for(let r=0;r<t;r++)e.box({l:0,c:i.innen,r:.6},n+.25+r*.34,.64,.14,.2,.12+e.rnd()*.3,.1)}e.box(r,o,0,.05,1.16,a-.72,.08),e.scheibe([[o-.42,.75],[o+.42,.75],[o+.42,a-.95],[o-.42,a-.95]],o-.42,.75,.84,a-1.7,.1,{cols:1,rows:1,rahmen:r,licht:!0}),e.box(`messing`,o+.48,.95,.14,.05,.4,.06)})}function E2(e,t,n,r,i,a){e.box(`eisen`,t,n+.98,r+.55,.05,.05,1.1,!0),e.at([t,n,r+.62],Math.PI/2,()=>{e.box(i,0,0,0,.8,.92,.06,!0);for(let t of[0,Math.PI])e.at([0,.46,0],t,()=>e.at([0,0,.05],0,a))})}var e4={house(e,t){h2(e,1,1);let n=w2(e,[{w:7.98,eg:`weiss`,og:`ziegelGelb`,tuer:`tuerlack`},{w:7.98,eg:`ziegel`,og:`ziegel`,tuer:`rot`,dach:`bruestung`,stock:3,h0:3.2,h:2.85},{w:7.98,eg:`putz`,og:`putz`,tuer:`schwarz`,stock:2,tuerBei:2}][t]);t!==1&&(e.schornstein(-3.5,n+1.6,-.9,1.9,.75,1.7,1),e.schornstein(3.5,n+1.6,-.9,1.9,.75,1.7,1)),d2(e,[.4,.4,-.4][t],$,2.9,`pfanne`,.9),c2(e,t===2?-3:3,$,3,.55)},row(e,t){h2(e,2,1),(t?[[`weiss`,`ziegel`,`schwarz`],[`weiss`,`ziegel`,`blau`],[`weiss`,`ziegel`,`gruen`],[`weiss`,`ziegel`,`rot`]]:[[Q(`putz`,`#d8c9a8`),Q(`putz`,`#d8c9a8`),`gruen`],[Q(`putz`,`#cf9f8c`),Q(`putz`,`#cf9f8c`),`weiss`],[Q(`putz`,`#e6ddcb`),Q(`putz`,`#e6ddcb`),`blau`],[Q(`putz`,`#a9bcc0`),Q(`putz`,`#a9bcc0`),`rot`]]).forEach(([n,r,i],a)=>{let o=-6+a*4,s=w2(e,{x:o,w:3.99,eg:n,og:r,tuer:i,achsen:2,tuerBei:a%2,h:2.9,dach:t?`sattel`:`mansarde`});a%2&&e.schornstein(o-2,s+1.5,-.9,2,.8,1.8,1,t?`ziegel`:`ziegelGelb`)})},cottage(e,t){g2(e,1,1);let n={x:0,z:-.8,w:6.6,d:4.8},r=t?`ziegelRot`:Q(`quader`,`#d6c092`),i=$+2.9;e.box(r,0,$,-.8,6.6,2.9,4.8),e.seite(n,0,$,()=>{e.tuer(0,1,2.05,t?`blau`:`gruen`,{oberlicht:!1,stufen:1,dach:!0}),e.reihe([-2.1,2.1],[.85],1.15,1.25,{cols:3,rows:2,sturz:`holzDunkel`})}),e.seite(n,2,$,()=>e.reihe([-2,0,2],[.9],1,1.2,{cols:2,rows:2}));for(let t of[1,3])e.seite(n,t,$,()=>{e.fenster(.6,.9,1,1.25,{cols:2,rows:2}),e.fenster(0,3.25,.9,1,{cols:2,rows:2})});e.sattel(t?`pfanne`:Q(`schiefer`,`#8d7d68`),0,i,-.8,6.6,4.8,3,r,.42);for(let n of[-1.7,1.7])e.box(r,n,i-.1,.95,1.35,1.15,1.5),e.at([n,i-.05,1.7],0,()=>e.fenster(0,.2,.85,.8,{cols:2,rows:2,sturz:null})),e.prisma(t?`pfanne`:Q(`schiefer`,`#8d7d68`),[[n-.95,i+1],[n+.95,i+1],[n,i+1.85]],-.6,1.95);e.schornstein(2.5,i+1.9,-.8,1.9,.8,.8,2,r),e.box(`platten`,0,$,2.8,1.1,.04,2.2);for(let[t,n]of[[-3.8,-.75],[.75,3.8]]){let r=Math.round((n-t)/.22);for(let i=0;i<=r;i++)e.box(`lack`,t+(n-t)*i/r,$,3.75,.1,.85,.035);for(let r of[.2,.6])e.box(`lack`,(t+n)/2,$+r,3.72,n-t,.08,.04,!0)}l2(e,-2.1,$,2.1,2.4,.7,[`#ff9cc4`,`#ffffff`,`#ff6f8a`]),l2(e,2.1,$,2.1,2.4,.7,[`#ffd24a`,`#ffffff`,`#cdb9ff`]);for(let t=0;t<26;t++)e.blatt([-3.1+e.rnd()*1.1,$+.4+e.rnd()*2.6,1.68],.7,[0,.3,1],t%4?0:3,t%4?`#7d9a4d`:`#ffd7e2`,.03,[1,e.rnd()-.5,.15]);a2(e,3,$,-3,5,i2[1],.85,.7),u2(e,-3.65,$,.2,.4,.95,6.6)},bakery(e){h2(e,1,1);let t=w2(e,{w:7.98,eg:Q(`putz`,`#e9d3b4`),og:`ziegelRot`,laden:!0,stock:2,h0:3.6,h:2.85,gitter:!1});T2(e,2.36,7.7,Q(`glatt`,`#6d3b22`,{r:.35}),{innen:`#c98b46`,tuer:1.9,schild:Q(`glatt`,`#f3e2bd`)}),e.at([-1,0,0],0,()=>function(e,t,n,r,i,a,o){for(let i=0;i<12;i++){let s=-2.6+i*r/12,c=s+r/12,l=Q(`holz`,i%2?a:o,{r:.9});e.quad({...l,l:3},[s,2.4299999999999997,3.97],[c,2.4299999999999997,3.97],[c,t,n],[s,t,n]),e.quad({...l,l:3},[c,2.4099999999999997,3.97],[s,2.4099999999999997,3.97],[s,3.03,n],[c,3.03,n]),e.quad({...l,l:3},[s,2.19,3.97],[c,2.19,3.97],[c,2.4299999999999997,3.97],[s,2.4299999999999997,3.97])}for(let t of[-1,1])e.rohr(`eisen`,[[t*r/2,2.4499999999999997,3.95],[t*r/2,2.3,n]],.02,5,1)}(e,3.05,2.72,5.2,1.25,`#f3ecdf`,`#a8432f`)),E2(e,3.75,2.9,2.5,Q(`holz`,`#5d3a22`),()=>{e.ring(Q(`glatt`,`#c98a45`,{r:.6}),-.13,.03,0,.14,.045,[0,0,0],S2,14,5),e.ring(Q(`glatt`,`#c98a45`,{r:.6}),.13,.03,0,.14,.045,[0,0,0],S2,14,5)}),e.schornstein(3.2,t+1.4,-1.6,2.4,1.2,.7,2);for(let t of[-2.7,-1])e.at([t,$,3.35],0,()=>{e.zyl(`eisen`,0,0,0,.22,.03,.05,8),e.zyl(`eisen`,0,0,0,.03,.03,.7,6),e.zyl(`lack`,0,.7,0,.36,.36,.03,14);for(let t of[-1,1]){e.box(`holz`,t*.62,.42,0,.36,.04,.36,!0),e.box(`holz`,t*.8,.44,0,.04,.42,.34);for(let n of[-1,1])e.box(`eisen`,t*.62+n*.14,0,0,.03,.42,.3)}});d2(e,.55,$,3.2,`pfanne`,.8)},pub(e){h2(e,1,1,`pflaster`);let t={x:0,z:-.6,w:7.5,d:6},n=Q(`glatt`,`#143a2b`,{r:.28});e.box(`ziegelDunkel`,0,$,-.6,7.5,3.2,6),T2(e,2.42,7.4,n,{innen:`#7a4a22`,tuer:0,h:3.2}),e.seite(t,1,$,()=>e.reihe([-1.5,1.2],[.9],1.2,1.6,{cols:2,rows:3})),e.seite(t,3,$,()=>e.reihe([-1.2,1.5],[.9],1.2,1.6,{cols:2,rows:3})),e.seite(t,2,$,()=>e.reihe([-2.2,2.2],[.9],1.1,1.5));let r={x:0,z:-.45,w:7.96,d:6.7},i=$+3.2;e.box(`creme`,0,i,-.45,7.96,3,6.7,!0);for(let t=0;t<4;t++)e.seite(r,t,i,()=>{let n=t%2?6.7:7.96;for(let t of[0,1.3,2.5])e.box(`balken`,0,t,.03,n,.22,.1,!0);for(let t=0;t<=6;t++)e.box(`balken`,-n/2+.11+t*(n-.22)/6,0,.035,.2,3,.1);if(t%2==0){e.reihe([-2.55,0,2.55],[1.52],1.3,1.15,{cols:4,rows:3,rahmen:`balken`,sturz:null,bank:null});for(let t of[-1,1])e.rohr(`balken`,[[t*3.8,.2,.05],[t*3.3,.8,.05],[t*2.7,1.3,.05]],.08,4,4)}});e.sattel(`pfanneRot`,0,i+3,-.45,7.96,6.7,3.5,`creme`,.4);for(let t of[-1,1])e.at([t*4,i+3,-.45],t*Math.PI/2,()=>{e.box(`balken`,0,0,.02,.2,3.2,.08);for(let t of[-1,1])e.box(`balken`,t*1.5,0,.02,.18,1.7,.08);e.box(`balken`,0,1.1,.02,4.4,.18,.08,!0),e.fenster(0,1.3,.01,.01,{sturz:null,bank:null})});e.schornstein(-2.6,i+3+1.9,-.9,2.8,1.4,.8,3,`ziegelDunkel`),E2(e,-3.6,2.75,2.7,Q(`glatt`,`#7a1d1a`,{r:.4}),()=>{e.at([0,-.05,0],[0,0,0],()=>{e.kugel(`gold`,0,0,0,.2,1,1,.3,8),e.prisma(`gold`,[[-.22,.12],[.22,.12],[.26,.36],[.1,.2],[0,.4],[-.1,.2],[-.26,.36]],-.02,.02)})});for(let t of[-1,1]){e.box(Q(`holz`,`#4f3522`),t*2.2,3.55,2.98,1.6,.26,.28,!0);for(let n=0;n<9;n++)e.blatt([t*2.2-.7+n*.17,3.92,3.02],.5,[0,.7,.7],n%2?3:0,n%2?`#ff7a8f`:`#7d9a4d`,.04);e.dreh(`holz`,t*3.1,3.4,[[.3,$],[.37,$+.42],[.3,$+.85],[0,$+.85]],12)}},school(e){h2(e,2,1);let t={x:0,z:-1,w:14.6,d:5.4},n=`ziegelRot`;e.box(n,0,$,-1,14.6,7.2,5.4),e.box(`sockel`,0,$,-1,14.7,.7,5.5),e.box(`stein`,0,$+3.55,-1,14.66,.26,5.46,!0),e.gesims(`stein`,0,$+7.2,-1,14.6,5.4,.35),e.seite(t,0,$,()=>{e.reihe([-6,-3.9,3.9,6],[1,4.4],1.35,2.1,{cols:3,rows:4})}),e.seite(t,2,$,()=>e.reihe([-6,-4,-2,0,2,4,6],[1,4.4],1.2,2.1,{cols:3,rows:4}));for(let n of[1,3])e.seite(t,n,$,()=>e.reihe([-1.2,1.2],[1,4.4],1.2,2.1,{cols:3,rows:4}));e.sattel(`schiefer`,0,$+7.55,-1,14.6,5.4,2.7,n,.3),e.box(n,0,$,-.6,4.6,9,6),e.at([0,$,2.4],0,()=>{e.tuer(0,1.8,2.6,`blau`,{stufen:3}),e.reihe([-1.2,1.2],[4.5],1.15,2.2,{cols:2,rows:4,bogen:1}),e.at([0,8.1,0],0,()=>e.uhr(.72,{rand:`stein`}))}),e.at([0,$+9,-.6],Math.PI/2,()=>e.sattel(`schiefer`,0,0,0,6,4.6,2.4,n,.25)),e.box(`stein`,0,$+8.95,2.42,4.7,.16,.2,!0),e.at([0,$+11,-1],0,()=>{e.box(`lack`,0,0,0,1.5,.7,1.5);for(let t of[-.6,.6])for(let n of[-.6,.6])e.box(`lack`,t,.7,n,.14,1.2,.14);e.kugel(`bronze`,0,1.3,0,.36,1,1.1,1,10),e.dreh(`kupfer`,0,0,[[1.2,1.9],[.9,2.1],[.55,2.6],[.1,3.4],[0,3.9]],8,{hart:!0})}),e.gelaender([-7.8,3.75],[-1.6,3.75],$,1.2),e.gelaender([1.6,3.75],[7.8,3.75],$,1.2),a2(e,-6.4,$,2.9,5.4,i2[0],.8,.7),a2(e,6.4,$,2.9,5.6,i2[1],.8,.7),e.fahne(3.2,$,3,7,`blau`)},library(e){h2(e,2,2,`plattenHell`);let t={x:0,z:-1,w:13.6,d:10};e.box(`sockel`,0,$,-.4,14.6,1.1,12.2);for(let t=0;t<7;t++)e.box(`glattstein`,0,$,5.9+t*.28,9.4,1.1-t*.155,.3);let n=$+1.1;e.box(`steinHell`,0,n,-1,13.6,7.4,10);for(let r of[1,3])e.seite(t,r,n,()=>{e.reihe([-3.4,0,3.4],[1.2],1.5,4.2,{cols:3,rows:6,bogen:1,sturz:`steinHell`});for(let t of[-4.7,-1.7,1.7,4.7])e.box(`steinHell`,t,0,.1,.6,7.4,.24)});e.seite(t,2,n,()=>e.reihe([-5,-2.5,0,2.5,5],[1.2],1.4,4.2,{cols:3,rows:6,bogen:1})),e.seite(t,0,n,()=>{e.reihe([-5.3,5.3],[1.2],1.5,4.2,{cols:3,rows:6,bogen:1}),e.box(`holzDunkel`,0,0,.05,2.3,4.4,.1);for(let t of[-.56,.56])for(let n of[.4,1.7,3])e.box(`bronze`,t,n,.11,.8,1.05,.04);for(let t of[-1.4,1.4])e.box(`steinHell`,t,0,.12,.42,4.9,.3);e.box(`steinHell`,0,4.6,.16,3.6,.5,.46,!0)});for(let t of[-4.2,-2.5,-.85,.85,2.5,4.2])e.saeule(`steinHell`,t,n,5.05,.42,6.5,14);e.box(`steinHell`,0,n+7.4-.9,4.55,9.8,.9,1.7,!0),e.gesims(`steinHell`,0,n+7.4,-1,13.6,10,.5,.3),e.box(`steinHell`,0,n+7.4,4.55,10.1,.5,2,!0),e.prisma(`steinHell`,[[-5.2,n+7.4+.5],[5.2,n+7.4+.5],[0,n+7.4+2.7]],3.6,5.6),e.prisma(`glattstein`,[[-3.9,n+7.4+.72],[3.9,n+7.4+.72],[0,n+7.4+2.35]],5.55,5.63),e.kugel(`gold`,0,n+7.4+1.25,5.66,.36,1,1,.3,10),e.balustrade(`steinHell`,[-6.8,4.1],[-5.3,4.1],n+7.4+.5),e.balustrade(`steinHell`,[5.3,4.1],[6.8,4.1],n+7.4+.5);for(let t of[-1,1])e.balustrade(`steinHell`,[t*6.8,-5.9],[t*6.8,4.1],n+7.4+.5);e.balustrade(`steinHell`,[-6.8,-5.9],[6.8,-5.9],n+7.4+.5);let r=n+7.4+.5;e.dreh(`steinHell`,0,-1,[[3.7,r],[3.7,r+.4],[3.4,r+.5],[3.4,r+2.4],[3.75,r+2.5],[3.75,r+2.8],[3.5,r+2.85]],32);for(let t=0;t<12;t++)e.at([0,r+.7,-1],t/12*S2,()=>e.at([0,0,3.38],0,()=>e.fenster(0,0,.8,1.4,{cols:2,rows:3,sturz:null,bank:null})));e.dreh(`kupfer`,0,-1,Array.from({length:9},(e,t)=>[3.5*Math.cos(t/8*1.42),r+2.85+3*Math.sin(t/8*1.42)]),32),e.dreh(`steinHell`,0,-1,[[.62,r+5.75],[.62,r+6.6],[.75,r+6.7],[0,r+7.6]],12);for(let t of[-1,1])_2(e,t*5.5,$,7.2,4.4),e.at([t*5.2,n,6],0,()=>{e.box(`steinHell`,0,0,0,1.1,.8,1.5),t4(e,0,.8,0,`bronze`)}),a2(e,t*7,$,6.6,4.4,i2[2],.8,.6)}};function t4(e,t,n,r,i,a=1){e.at([t,n,r],0,()=>{e.kugel(i,0,.3,-.25,.32,.9,.95,1.9,10),e.kugel(i,0,.62,.38,.33,1,1.1,.95,10),e.kugel(i,0,.72,.6,.2,.9,.95,1,9),e.kugel(i,0,.66,.78,.1,1,.8,1,7);for(let t of[-1,1])e.rohr(i,[[t*.18,.26,.2],[t*.2,.09,.5],[t*.2,.08,.95]],.09,6,4),e.kugel(i,t*.28,.24,-.6,.22,.6,1,1.2,8);e.rohr(i,[[0,.3,-.8],[.3,.12,-.9],[.42,.08,-.5]],.045,5,5)},a)}var n4=(e,t,n,r,i,a,o,s=18)=>{e.dreh(`steinGrau`,n,i,[[a*.9,r-.35],[a*1.02,r-.05],[a*1.02,r]],s),e.dreh(t,n,i,[[a*1.16,r-.05],[a*.93,r+o*.13],[.05,r+o]],s),e.dreh(`gold`,n,i,[[.05,r+o-.15],[.1,r+o],[.16,r+o+.14],[.05,r+o+.3],[.03,r+o+.9],[0,r+o+1.1]],8)},r4=(e,t,n,r=0)=>{for(let i=0;i<e;i++){let a=r+i/e*S2;n(Math.sin(a)*t,Math.cos(a)*t,a,i)}},i4=Math.PI*2,a4=(e,t,n,r=12,i=1.1)=>e.haut(t,n.map(([e,t,n,i=0,a=0])=>Array.from({length:r},(o,s)=>{let c=s/r*i4;return[i+Math.sin(c)*t,e,a+Math.cos(c)*n]})),{hart:i}),o4={navy:`#27344f`,turq:`#2f8f8c`,coral:`#c9604a`,red:`#a5302c`,redDark:`#6e2024`,blue:`#35548c`,sky:`#7fa9c9`,green:`#4f7a4a`,greenDark:`#2c4a34`,grass:`#5d8a45`,teal:`#25686b`,purple:`#6a4a86`,purpleDark:`#3f2c57`,plum:`#6b2f52`,lilac:`#a892c4`,pink:`#d58fa2`,magenta:`#a53a76`,amber:`#c98a2e`,gold:`#b8923e`,orange:`#c56a2c`,sand:`#c9b189`,sandDark:`#9c825a`,cream:`#e8dec8`,brown:`#6b4a32`,black:`#26262b`,white:`#ece9e2`,grey:`#8d8f94`,greyDark:`#4b4d54`,steel:`#7f8a96`,rust:`#8a4a2c`,spark:`#e8cf7a`,rock:`#7d7870`,dusk:`#4d4468`,ghost:`#dfe6ee`},s4={...o4,black:`#1b1715`,brown:`#4a2f1e`,sand:`#c79a5c`,grey:`#9c9a96`,white:`#e4e0d8`,red:`#8e3a1e`,orange:`#a8562a`,gold:`#c89b4a`},c4={s1:`#efc7a6`,s2:`#dfaa82`,s3:`#bd8359`,s4:`#8f5c3a`,s5:`#633d27`,p1:`#e2cbb8`,p2:`#d0ad97`},l4={...o4,cream:`#e2d2b4`,brown:`#6e4a2e`,orange:`#b8652a`,green:`#5f8a48`,coral:`#a84a3a`,teal:`#2f6f68`,grey:`#8f8a84`,sky:`#7f9bb4`},u4=(e,t=.44)=>Q(`glatt`,o4[e]??`#777777`,{r:t}),d4=Q(`messing`,`#b98f45`);function f4(e,t,n){let r=u4(n),i=1.755,a=(t,n=r)=>e.dreh(n,0,0,[[.1,1.7489999999999999],[t,1.7429999999999999],[t,1.757],[.09,1.769]],18);({wizard:()=>{a(.23),e.rohr(r,[[0,i,0],[0,1.9049999999999998,-.01],[-.02,2.035,-.03],[-.08,2.125,-.07]],e=>.118*(1-e)**.85+.008,12,8),e.dreh(`messing`,0,0,[[.119,1.767],[.113,1.7999999999999998]],14)},bowler:()=>{a(.17),e.kugel(r,0,i,0,.118,1,.95,1.05,12,0)},top:()=>{a(.17),e.dreh(r,0,0,[[.113,i],[.108,1.855],[.118,1.9549999999999998],[0,1.958]],16),e.dreh(`schwarz`,0,0,[[.1145,1.765],[.1125,1.7999999999999998]],16)},cap:()=>{e.kugel(r,0,1.7249999999999999,-.005,.126,1,.78,1.08,12,0),e.at([0,1.7249999999999999,.12],[.15,0,0],()=>e.dreh(r,0,0,[[.085,0],[.08,.012],[0,.014]],12))},captain:()=>{e.dreh(`schwarz`,0,0,[[.12,1.7149999999999999],[.122,1.775]],16),e.dreh(r,0,0,[[.122,1.775],[.155,1.815],[.14,1.8399999999999999],[0,1.845]],16),e.at([0,1.72,.115],[.25,0,0],()=>e.dreh(`schwarz`,0,0,[[.08,0],[0,.012]],12)),e.kugel(`gold`,0,1.765,.125,.018,1,1,.5,6)},beanie:()=>{e.kugel(r,0,1.7049999999999998,-.01,.13,1,1.05,1.08,12,0),e.dreh(r,0,-.01,[[.134,1.6949999999999998],[.138,1.7249999999999999],[.13,1.75]],14)},beret:()=>e.at([.02,0,0],[0,0,-.12],()=>e.kugel(r,.02,1.785,-.01,.15,1,.36,1,14)),straw:()=>{a(.24,Q(`holz`,`#d8bd84`)),e.kugel(Q(`holz`,`#d8bd84`),0,i,0,.118,1,.9,1.05,12,0),e.dreh(`rot`,0,0,[[.119,1.7599999999999998],[.117,1.7899999999999998]],14)},chef:()=>{e.dreh(`weiss`,0,0,[[.112,1.7249999999999999],[.112,1.815],[.15,1.865],[.14,1.9349999999999998],[0,1.9549999999999998]],14)},helmet:()=>{e.kugel(r,0,1.71,-.01,.138,1,.98,1.1,14,0),e.dreh(r,0,0,[[.14,1.7049999999999998],[.165,1.71],[.138,1.7249999999999999]],14)},bearskin:()=>e.dreh(Q(`hecke`,`#3a3a3c`),0,0,[[.125,1.6749999999999998],[.145,1.835],[.125,1.9549999999999998],[0,2.005]],14),crown:()=>{e.dreh(`gold`,0,0,[[.108,1.7349999999999999],[.116,1.7999999999999998],[.11,1.7999999999999998],[.103,1.7349999999999999]],16);for(let t=0;t<7;t++){let n=t/7*i4;e.zyl(`gold`,Math.sin(n)*.112,1.795,Math.cos(n)*.112,.016,.002,.05,5)}},goggles:()=>{e.dreh(Q(`holz`,`#4a3020`),0,0,[[.127,1.7],[.126,1.7249999999999999]],14);for(let t of[-1,1])e.kugel(`glas`,t*.042,1.7149999999999999,.125,.03,1,1,.5,8)},starband:()=>{e.dreh(`gold`,0,0,[[.127,1.7049999999999998],[.125,1.7209999999999999]],16),e.kugel(`gold`,0,1.7249999999999999,.128,.02,1,1,.4,5)},leaves:()=>{for(let t=0;t<14;t++){let n=t/14*i4;e.blatt([Math.sin(n)*.12,1.7449999999999999,Math.cos(n)*.12],.1,[Math.sin(n),.6,Math.cos(n)],t%2,`#7d9a4d`,0)}},flower:()=>{for(let t=0;t<12;t++){let n=t/12*i4;e.blatt([Math.sin(n)*.122,1.7449999999999999,Math.cos(n)*.122],.09,[Math.sin(n),.6,Math.cos(n)],3,`#ffffff`,0)}},headscarf:()=>{e.kugel(r,0,1.69,-.022,.13,1,1.1,1.05,14,-.55),a4(e,r,[[1.36,.17,.12],[1.46,.12,.1],[1.56,.1,.085,0,-.01],[1.62,.112,.07,0,-.05]],14)}})[t]?.()}var p4={cat:[`spitz`,.05],fox:[`spitz`,.11],bear:[`rund`,.075],mouse:[`gross`,.08],rabbit:[`lang`,.045]};function m4(e,t,n){let r=Q(`rinde`,s4[t.hairColor]??`#4a2f1e`),i=t=>{e.glied=4,e.at([.27,.86,.06],0,t),e.glied=0};({scarf:()=>{a4(e,`rot`,[[1.43,.1,.095],[1.47,.115,.105],[1.52,.095,.09]],12),e.box(`rot`,.06,1.12,.125,.075,.34,.025,!0)},cape:()=>a4(e,Q(`glatt`,n?`#2a1a20`:`#5a2f4e`,{r:.5}),[[.18,.27,.1,0,-.2],[.8,.24,.08,0,-.14],[1.35,.2,.07,0,-.07],[1.47,.12,.08,0,-.02]],14),wand:()=>i(()=>e.rohr(`holzDunkel`,[[0,0,0],[.01,.1,.26]],.009,5,1)),umbrella:()=>e.at([.26,.9,.08],0,()=>{e.zyl(`holzDunkel`,0,0,0,.01,.01,1.35,5),e.dreh(u4(t.legs),0,0,[[.55,1.08],[.42,1.22],[.2,1.32],[0,1.36]],10),e.dreh(u4(t.legs),0,0,[[.55,1.075],[.42,1.19],[.2,1.29],[0,1.33]],10)}),book:()=>e.at([.15,1.1,.2],[.4,-.3,0],()=>{e.box(`rot`,0,0,0,.17,.24,.045,!0),e.box(`creme`,.006,.01,0,.17,.22,.032,!0)}),basket:()=>i(()=>{e.dreh(`holz`,0,0,[[.09,-.26],[.13,-.12],[.11,-.12],[0,-.2]],10),e.ring(`holz`,0,-.13,0,.115,.01,[0,0,0],Math.PI,12,5);for(let t=0;t<4;t++)e.kugel(t%2?`rot`:`gelb`,Math.sin(t*1.6)*.05,-.12,Math.cos(t*1.6)*.05,.035,1,1,1,6)}),lantern:()=>i(()=>{e.zyl(d4,0,-.07,0,.012,.012,.07,5),e.zyl(d4,0,-.1,0,.06,.02,.04,8),e.zyl(`licht`,0,-.23,0,.045,.045,.13,8),e.zyl(d4,0,-.25,0,.06,.06,.02,8)}),beard:()=>{a4(e,r,[[1.42,.02,.02,0,.09],[1.5,.062,.045,0,.075],[1.58,.088,.06,0,.045],[1.63,.092,.05,0,.02]],10)},moustache:()=>{for(let t of[-1,1])e.rohr(r,[[0,1.612,.108],[t*.03,1.605,.106],[t*.055,1.62,.085]],e=>.012*(1-e)+.003,5,3)},glasses:()=>{for(let t of[-1,1])e.ring(`schwarz`,t*.037,1.677,.108,.024,.0035,[0,0,0],i4,12,4),e.box(`schwarz`,t*.08,1.678,.055,.004,.005,.1,!0)},headphones:()=>{e.ring(`schwarz`,0,1.7,-.01,.118,.01,[0,0,0],Math.PI,16,5);for(let t of[-1,1])e.kugel(`rot`,t*.112,1.66,-.005,.035,.6,1,1,8)},apron:()=>a4(e,Q(`putz`,`#ece6da`),[[.55,.16,.04,0,.115],[.95,.15,.045,0,.1],[1.3,.1,.03,0,.095]],10),bag:()=>{e.box(Q(`holz`,`#7a4f2e`),-.22,.85,.02,.1,.22,.26,!0),e.rohr(Q(`holz`,`#7a4f2e`),[[-.2,1.05,.03],[-.02,1.3,.125],[.12,1.46,.02]],.012,5,5)},brush:()=>i(()=>{e.rohr(`holz`,[[0,-.75,.05],[0,.6,-.02]],.014,5,1),e.box(`rinde`,0,-.84,.05,.24,.12,.07)}),cup:()=>i(()=>e.dreh(`weiss`,0,.05,[[.025,0],[.045,.06],[.04,.06],[0,.03]],8)),balloon:()=>{e.rohr(`weiss`,[[.27,.9,.06],[.3,1.6,0],[.3,2.1,-.05]],.004,4,3),e.kugel(`rot`,.3,2.3,-.05,.2,1,1.18,1,14)},plant:()=>e.at([0,1.05,.2],0,()=>{e.dreh(`pfanne`,0,0,[[.05,0],[.075,.12],[0,.11]],9);for(let t=0;t<7;t++)e.blatt([Math.sin(t*2.4)*.04,.17+t*.012,Math.cos(t*2.4)*.04],.16,[0,.8,.4],t%3?0:3,t%3?`#7d9a4d`:`#ffffff`,0)}),quill:()=>i(()=>e.rohr(`weiss`,[[0,0,0],[.02,.12,.1],[.06,.26,.12]],e=>.004+.018*Math.sin(e*3),5,5)),crystal:()=>i(()=>e.at([0,.04,.05],0,()=>{e.dreh(`lichtKalt`,0,0,[[.001,-.04],[.035,.03],[.001,.14]],6,{hart:!0})})),orb:()=>i(()=>e.kugel(`glimm`,0,.09,.06,.055,1,1,1,12)),potion:()=>i(()=>{e.dreh(Q(`licht`,`#ff8a5a`,{g:.4}),0,.05,[[.02,-.04],[.045,0],[.02,.05],[.016,.09]],10)}),cloud:()=>{for(let t=0;t<6;t++)e.kugel(`weiss`,Math.sin(t*1.05)*.14,2.12+t%2*.05,Math.cos(t*1.05)*.1,.1,1.2,.8,1,9)},ride:()=>{for(let t=0;t<9;t++)e.kugel(`weiss`,Math.sin(t*.7)*.26,.05,Math.cos(t*.7)*.26,.15,1.2,.6,1.2,9)},wings:()=>{}})[t.extra]?.()}var h4=(e,t,n,r,i,a=0)=>[[e-r,n],[e-r*.3,n-r*.3],[e,n-r],[e,t+r],[e-r*.3,t+r*.3],[e-r,t],[-(e-r),t],[-(e-r*.3),t+r*.3],[-e,t+r],[-e,n-r],[-(e-r*.3),n-r*.3],[-(e-r),n]].map(([e,t])=>[a+e,i,t]);function g4(e,t,n,r,i=.2,a=`stahl`){let o=Math.sign(t);e.at([t,r,n],[0,0,-o*Math.PI/2],()=>{e.dreh(`gummi`,0,0,[[r*.62,-i/2],[r*.94,-i/2],[r,-i*.3],[r,i*.3],[r*.94,i/2],[r*.68,i/2],[r*.64,i*.3]],18),e.dreh(a,0,0,[[r*.66,i*.42],[r*.6,i*.28],[r*.2,i*.36],[r*.16,i*.46],[0,i*.48]],18);for(let t=0;t<5;t++)e.at([0,i*.31,0],t/5*i4,()=>e.box(`schwarz`,0,0,r*.42,r*.17,.006,r*.26))})}function _4(e,t,n){let r=n.L/2,i=n.W/2,a=n.r??.33,o=(e,t,n,r,i)=>[[t*.86,n],[t*.98,n+.1],[t,(n+r)/2],[t*.985,r-.05],[t*.93,r+(i-r)*.5],[t*.72,i],[0,i+.015],[-t*.72,i],[-t*.93,r+(i-r)*.5],[-t*.985,r-.05],[-t,(n+r)/2],[-t*.98,n+.1],[-t*.86,n]].map(([t,n])=>[t,n,e]),s=n.guert,c=n.haube;if(e.haut(t,[o(-r,i*.8,.42,s-.22,s-.16),o(-r+.07,i*.92,.32,s-.1,s-.02),o(-r+.3,i*.98,.2,s-.02,s+.04),o(-n.L*.25,i,.2,s,s+.05),o(0,i,.2,s,s+.05),o(n.vorn,i,.2,s-.01,s+.04),o(n.vorn+(r-n.vorn)*.5,i*.99,.2,c-.03,c+.05),o(r-.3,i*.96,.2,c-.12,c-.03),o(r-.08,i*.88,.3,c-.24,c-.14),o(r,i*.76,.4,c-.34,c-.28)],{hart:.85}),n.offen){e.at([0,s+.052,0],0,()=>{e.haut(Q(`glatt`,`#2a1c18`,{r:.6}),[h4(i*.8,n.hinten,n.vorn-.1,.15,0),h4(i*.78,n.hinten+.02,n.vorn-.12,.15,.012)],{hart:.3});for(let t of[-1,1])for(let r of[n.hinten+.32,(n.vorn+n.hinten)/2+.12])e.kugel(Q(`holz`,`#c9a27a`,{r:.6}),t*i*.4,.12,r,.24,.9,1.1,.42,9);e.at([-i*.4,0,(n.vorn+n.hinten)/2+.3],0,()=>{e.kugel(u4(`white`),0,.1,0,.19,1.1,1.5,.75,9),e.kugel(Q(`glatt`,`#c48a60`,{r:.4}),0,.5,.02,.1,1,1.2,1.05,9),e.kugel(Q(`rinde`,`#3a241a`),0,.54,-.015,.11,1,1.05,1.05,9,-.1)})});let t=[[-i*.84,s+.03,n.vorn],[i*.84,s+.03,n.vorn],[i*.72,s+.47,n.vorn-.38],[-i*.72,s+.47,n.vorn-.38]];e.quad(`glas`,t[0],t[1],t[2],t[3]),e.quad(`glas`,t[1],t[0],t[3],t[2]),e.rohr(`chrom`,[t[0],t[3]],.02,5,1),e.rohr(`chrom`,[t[1],t[2]],.02,5,1),e.rohr(`chrom`,[t[3],t[2]],.02,5,1)}else{let r=n.H-.07,a=i*(n.kasten?.86:.74),o=h4(i*.91,n.hinten,n.vorn,.16,s+.03),c=h4(a,n.dachH,n.dachV,.14,r);e.haut(`glas`,[o,o.map((e,t)=>e.map((e,n)=>e+(c[t][n]-e)*.5)),c],{hart:.5,kappen:!1}),e.haut(t,[c.map(([e,t,r])=>[e*1.02,t-.015,r+Math.sign(r-(n.dachH+n.dachV)/2)*.02]),h4(a*.97,n.dachH+.05,n.dachV-.08,.14,r+.045),h4(a*.7,n.dachH+.3,n.dachV-.35,.14,n.H)],{hart:.9});for(let o of[-1,1]){let c=(n,c,l)=>e.rohr(t,[[o*i*.915,s+.02,n],[o*(i*.915+a)/2+o*.012,(s+r)/2,(n+c)/2],[o*a*1.005,r,c]],l,5,2);c(n.vorn-.08,n.dachV-.06,.035),c(n.hinten+.1,n.dachH+.08,.06),c((n.vorn+n.hinten)/2-.05,(n.dachV+n.dachH)/2-.02,.035),n.kasten&&c(n.hinten+(n.vorn-n.hinten)*.24,n.dachH+(n.dachV-n.dachH)*.24,.05),e.box(t,o*i*1.05,s+.02,n.vorn-.22,.17,.12,.09,!0)}}let l=n.L*.295;for(let t of[-1,1])for(let n of[-l,l])e.at([t*(i+.004),a+.03,n],[0,0,-t*Math.PI/2],()=>e.dreh(`schwarz`,0,0,[[a*1.17,-.06],[a*1.17,0],[0,0]],20)),g4(e,t*(i-.055),n,a);for(let t of[-1,1])e.kugel(Q(`licht`,`#fff3dc`,{g:.5}),t*i*.68,c-.17,r-.07,.1,1.5,.75,.6,9),e.box(Q(`licht`,`#ff2a1c`,{g:.4}),t*i*.68,s-.24,-r+.02,.3,.11,.1,!0);e.box(`schwarz`,0,c-.32,r-.03,i*.95,.15,.06,!0);for(let[t,n]of[[r+.012,`#f2f0e6`],[-r-.012,`#e8c33c`]])e.box(Q(`glatt`,n),0,.42,t,.5,.11,.02,!0);e.box(`schwarz`,0,.2,0,n.W*.97,.06,n.L*.45,!0)}var v4={L:4.6,W:1.84,H:1.44,guert:.86,haube:.8,vorn:1.12,hinten:-1.62,dachV:.32,dachH:-1},y4={auto0:e=>_4(e,Q(`stahl`,`#c3c8cd`,{r:.2,m:.6}),v4),auto1:e=>_4(e,Q(`glatt`,`#8e1519`,{r:.12}),{...v4,L:4.3,H:1.2,guert:.78,haube:.74,vorn:.75,hinten:-1.25,offen:!0}),auto2:e=>_4(e,Q(`glatt`,`#1a2b45`,{r:.12,m:.25}),{L:4.7,W:1.95,H:1.72,guert:1,haube:.98,vorn:1.12,hinten:-2.1,dachV:.42,dachH:-1.9,r:.38,kasten:!0}),auto3:e=>_4(e,Q(`glatt`,`#ece9e2`,{r:.14}),{L:3.9,W:1.75,H:1.48,guert:.88,haube:.82,vorn:1,hinten:-1.75,dachV:.3,dachH:-1.35}),auto4:e=>_4(e,Q(`glatt`,`#d59a1e`,{r:.1}),{L:4.4,W:1.94,H:1.18,guert:.74,haube:.7,vorn:.85,hinten:-1.7,dachV:.05,dachH:-.75,r:.35}),auto5:e=>_4(e,Q(`glatt`,`#3d6a63`,{r:.14}),{...v4,H:1.47}),taxi:e=>{_4(e,Q(`glatt`,`#101114`,{r:.08}),{L:4.6,W:1.86,H:1.82,guert:1.06,haube:1.04,vorn:.95,hinten:-1.95,dachV:.5,dachH:-1.6,r:.36,kasten:!0}),e.box(Q(`licht`,`#ffb52e`,{g:.6}),0,1.8,.2,.62,.16,.2,!0)},bus:e=>{let t=Q(`glatt`,`#b0151a`,{r:.16}),n=1.24;e.haut(t,[h4(n*.97,-4.2,4.15,.22,.34),h4(n,-4.2,4.2,.24,.6),h4(n,-4.2,4.2,.24,3.75),h4(n*.96,-4.140000000000001,4.1000000000000005,.24,4.05),h4(n*.8,-3.9000000000000004,3.85,.24,4.24),h4(n*.4,-3.4000000000000004,3.3000000000000003,.2,4.3)],{hart:.7}),e.haut(`creme`,[h4(1.252,-4.212,4.212,.24,2.36),h4(1.252,-4.212,4.212,.24,2.5)],{hart:.5,kappen:!1});for(let n of[0,1])e.at([n?1.252:-1.252,0,0],n?Math.PI/2:-Math.PI/2,()=>{for(let n of[1.28,2.72])e.scheibe([[-3.75,n],[3.75,n],[3.75,n+.88],[-3.75,n+.88]],-3.75,n,7.5,.88,0,{cols:7,rows:1,rahmen:t,licht:!1});e.box(`messing`,0,2.05,.01,2.6,.16,.01,!0)});e.at([0,0,4.212],0,()=>{for(let[n,r]of[[1.35,.95],[2.72,.88]])e.scheibe([[-.98,n],[.98,n],[.98,n+r],[-.98,n+r]],-.98,n,1.96,r,0,{cols:2,rows:1,rahmen:t});e.box(`licht`,0,2.42,.005,1.25,.24,.02,!0),e.box(`schwarz`,0,.55,.01,.9,.5,.04,!0);for(let t of[-1,1])e.kugel(Q(`licht`,`#fff3dc`),t*.85,.82,0,.12,1,1,.5,10);e.box(Q(`glatt`,`#e8e6de`),0,.4,.03,.5,.11,.02,!0)}),e.at([0,0,-4.212],Math.PI,()=>{for(let n of[1.35,2.72])e.scheibe([[-.8,n],[.8,n],[.8,n+.85],[-.8,n+.85]],-.8,n,1.6,.85,0,{cols:2,rows:1,rahmen:t});for(let t of[-1,1])e.box(Q(`licht`,`#ff2a1c`,{g:.4}),+t,.8,0,.14,.28,.03,!0)});for(let t of[-1,1])for(let n of[-2.5,2.6])e.at([t*1.246,.53,n],[0,0,-t*Math.PI/2],()=>e.dreh(`schwarz`,0,0,[[.6,-.05],[.6,0],[0,0]],20)),g4(e,t*1.14,n,.5,.3,`rot`)},engine:e=>{let t=Q(`glatt`,`#16294a`,{r:.14}),n=Q(`glatt`,`#8e1d1c`,{r:.3}),r=[0,1.95,0];e.box(`schwarz`,0,.72,-.1,1.5,.28,6.9,!0),e.box(t,0,1.12,-.1,2.35,.1,6.7,!0);for(let t of[-1,1])e.box(`messing`,t*1.18,1.1,-.1,.03,.05,6.7,!0);e.at(r,[Math.PI/2,0,0],()=>{e.dreh(t,0,0,[[.78,-1.2],[.78,2],[.74,2.02]],26),e.dreh(`schwarz`,0,0,[[.8,2],[.8,2.95],[.72,3.06],[.3,3.12],[.12,3.18],[0,3.18]],26);for(let t of[-1.1,-.2,.7,1.6])e.dreh(`messing`,0,0,[[.79,t],[.8,t+.02],[.79,t+.07]],26)}),e.dreh(`schwarz`,0,2.5,[[.24,2.65],[.18,2.8],[.17,3.25],[.24,3.32],[.24,3.4],[.16,3.4]],16),e.dreh(`messing`,0,1,[[.3,2.6],[.27,2.85],[.2,3],[0,3.06]],16),e.dreh(`messing`,0,-.3,[[.2,2.65],[.12,2.8],[.14,3],[0,3.02]],12),e.box(t,0,1.2,-1.9,2.2,1.05,1.6,!0);for(let n of[-1,1])e.box(t,n*1.06,2.25,-2.55,.08,.85,.3,!0),e.box(t,n*1.06,2.25,-1.3,.08,.85,.36,!0),e.at([n*.68,2.3,-1.11],0,()=>e.scheibe([[-.24,0],[.24,0],[.24,.6],[-.24,.6]],-.24,0,.48,.6,0,{cols:1,rows:1,rahmen:`messing`,licht:!0}));e.box(t,0,2.25,-1.15,2.2,.85,.06,!0);let i=Array.from({length:9},(e,t)=>{let n=t/8*Math.PI;return[Math.cos(n)*1.24,3.08+Math.sin(n)*.3]});e.prisma(`schwarz`,i,-2.95,-.95),e.box(t,0,1.2,-3.1,2.1,.9,.8,!0),e.box(`schwarz`,0,2.05,-3.1,1.9,.12,.65);for(let r of[-1,1]){for(let t of[-1.5,0,1.5])e.at([r*.82,.72,t],[0,0,-r*Math.PI/2],()=>{e.ring(n,0,0,0,.62,.07,[Math.PI/2,0,0],i4,26,6),e.dreh(`stahl`,0,0,[[.7,-.05],[.71,.05]],26);for(let t=0;t<6;t++)e.at([0,0,0],t/12*i4,()=>e.box(n,0,-.03,0,.06,.06,1.2,!0));e.zyl(`stahl`,0,-.05,0,.13,.1,.16,10)});e.at([r*.96,.62,0],0,()=>e.box(`chrom`,0,0,0,.05,.1,3.3,!0));for(let t of[2.45,-2.9])e.at([r*.8,.42,t],[0,0,-r*Math.PI/2],()=>{e.dreh(`stahl`,0,0,[[.42,-.05],[.42,.06],[.3,.07],[0,.08]],16)});e.at([r*.98,.85,2.3],[Math.PI/2,0,0],()=>e.zyl(t,0,-.45,0,.24,.24,.9,12)),e.at([r*.72,.98,3.35],[Math.PI/2,0,0],()=>{e.zyl(`stahl`,0,0,0,.07,.07,.25,8),e.zyl(`stahl`,0,.25,0,.19,.19,.05,12)}),e.kugel(`licht`,r*.75,1.42,3.22,.13,1,1,.8,10)}e.box(n,0,.82,3.3,2.3,.34,.1,!0),e.kugel(`gold`,0,1.95,3.2,.13,1,1,.4,5)},wagon:e=>{let t=Q(`glatt`,`#16294a`,{r:.16}),n=Q(`glatt`,`#e6d7b4`,{r:.2}),r=1.22;e.box(`schwarz`,0,.62,0,1.7,.34,6.2,!0),e.haut(t,[h4(r*.96,-3.15,3.15,.08,.95),h4(r,-3.2,3.2,.08,1.2),h4(r,-3.2,3.2,.08,1.95)],{hart:.5}),e.haut(n,[h4(r,-3.2,3.2,.08,1.95),h4(r,-3.2,3.2,.08,3)],{hart:.5}),e.haut(`messing`,[h4(1.232,-3.21,3.21,.08,1.92),h4(1.232,-3.21,3.21,.08,1.98)],{kappen:!1,hart:.5});let i=Array.from({length:11},(e,t)=>{let n=t/10*Math.PI;return[Math.cos(n)*1.32,2.98+Math.sin(n)*.46]});e.prisma(Q(`zink`,`#7a7f86`),i,-3.3,3.3),e.box(n,0,3.4,0,.9,.2,5.6),e.box(Q(`zink`,`#7a7f86`),0,3.6,0,1.05,.06,5.8,!0);for(let t of[-1,1]){e.at([t*1.228,0,0],t*Math.PI/2,()=>{for(let t of[-2.4,-1.2,0,1.2,2.4])e.scheibe([[t-.42,2.12],[t+.42,2.12],[t+.42,2.86],[t-.42,2.86]],t-.42,2.12,.84,.74,0,{cols:1,rows:1,rahmen:`messing`,licht:!0});for(let t of[-1.8,1.8])e.box(`messing`,t,1.65,.01,.04,.2,.05,!0)});for(let n of[-2.5,-1.6,1.6,2.5])e.at([t*.8,.42,n],[0,0,-t*Math.PI/2],()=>e.dreh(`stahl`,0,0,[[.42,-.05],[.42,.06],[.32,.03],[.1,.07],[0,.08]],16))}},rotor:e=>{for(let t of[-.95,.95])e.ring(`weiss`,0,0,t,11.6,.17,[0,0,0],i4,96,7),e.ring(`weiss`,0,0,t*.8,10.4,.09,[0,0,0],i4,72,5);for(let t=0;t<48;t++){let n=t/48*i4,r=(t+.5)/48*i4,i=(e,t,n)=>[Math.cos(e)*t,Math.sin(e)*t,n];if(e.rohr(`weiss`,[i(n,11.6,-.95),i(r,10.4,.76)],.05,4,1),e.rohr(`weiss`,[i(n,11.6,.95),i(r,10.4,-.76)],.05,4,1),t%2==0&&e.rohr(`weiss`,[i(n,11.6,-.95),i(n,11.6,.95)],.07,5,1),t%2==0)for(let t of[-.9,.9])e.rohr(`stahl`,[i(n,.5,t),i(n,10.4,t*.84)],.025,3,1)}e.at([0,0,0],[Math.PI/2,0,0],()=>e.dreh(`weiss`,0,0,[[.3,-1.6],[.62,-1.4],[.62,1.4],[.3,1.6],[0,1.62]],18))},cabin:e=>{e.kugel(`glasHell`,0,0,1.75,.62,1.05,.92,1.5,16);for(let t of[1.2,1.75,2.3])e.ring(`weiss`,0,0,t,t===1.75?.62:.55,.04,[0,0,0],i4,22,5);e.box(`weiss`,0,-.62,1.75,.9,.12,1.5,!0),e.box(`stahl`,0,-.1,1,.3,.2,.5,!0)},yacht:e=>{let t=(e,t,n)=>Array.from({length:16},(r,i)=>{let a=i/16*i4,o=Math.cos(a),s=Math.sin(a),c=o>0?1-.55*o*o:1;return[s*t*c,e+(o>0?o*o*.7:0),o*n]});e.haut(Q(`glatt`,`#f4f2ec`,{r:.12}),[t(-.6,1.2,6.8),t(.3,2.1,8),t(1.5,2.5,8.8),t(1.9,2.45,8.9)],{hart:.9}),e.haut(`holz`,[t(1.86,2.3,8.6),t(1.92,2.28,8.55)],{hart:.3});let n=Q(`glatt`,`#f7f5ef`,{r:.15}),r=(e,t,n,r)=>h4(e,t,n,.6,r);e.haut(`glas`,[r(1.85,-5,3.4,1.95),r(1.7,-4.8,2.4,3.3)],{hart:.5}),e.haut(n,[r(1.95,-5.8,2.5,3.3),r(1.95,-5.8,2.4,3.45)],{hart:.4}),e.haut(`glas`,[r(1.4,-3.4,1.1,3.45),r(1.25,-3.2,.3,4.6)],{hart:.5}),e.haut(n,[r(1.5,-3.9,.5,4.6),r(1.45,-3.9,.4,4.75)],{hart:.4}),e.rohr(`stahl`,[[0,4.7,-2.2],[0,6.4,-2.7]],.05,6,1)},boot:e=>{let t=(e,t,n)=>Array.from({length:14},(r,i)=>{let a=i/14*i4,o=Math.cos(a),s=Math.sin(a),c=o>0?1-.75*o*o:1;return[s*t*c,e+(o>0?o*o*.35:0),o*n]});e.haut(Q(`glatt`,`#f1efe8`,{r:.12}),[t(-.4,.5,2.6),t(.2,.95,3.1),t(.75,1.1,3.4)],{hart:.9}),e.haut(Q(`holz`,`#8a5a34`,{r:.25}),[t(.74,1.02,3.2),t(.8,1,3.15)],{hart:.3}),e.haut(`glas`,[h4(.75,-.1,.9,.2,.8),h4(.6,-.1,.4,.15,1.3)],{hart:.5}),e.box(`schwarz`,0,.6,-3.1,.4,.75,.4);for(let t of[-1,1])e.kugel(`weiss`,t*.4,.95,-.9,.25,1,1,.5,8)},segel:e=>{y4.boot(e),e.zyl(`weiss`,0,.7,.4,.06,.03,8.6,6);let t=(t,n)=>{let r=Q(`putz`,`#f6f1e4`);e.quad(r,...n,n[0]),e.quad(r,n[0],n[2],n[1],n[0])};t(0,[[0,1.4,.3],[.5,1.3,-3],[0,9,.35]]),t(0,[[0,1.2,3.1],[.35,1.3,.7],[0,7.8,.5]]),e.rohr(`holz`,[[0,1.35,.35],[.5,1.25,-3.05]],.05,6,1)}};function b4(e,t,n){e.zyl(`holz`,0,0,0,.035,.03,2.5,6);for(let r=0;r<8;r++)e.dreh(Q(`glatt`,r%2?t:n,{r:.45}),0,0,[[1.45,2.05],[.75,2.36],[0,2.52]],1,{von:r/8*i4,bis:(r+1)/8*i4});e.dreh(Q(`glatt`,`#b9ae9a`,{r:.5}),0,0,[[1.45,2.03],[.75,2.34],[0,2.5]],8);for(let n of[-1,1])e.at([n*.85,0,.5],n*.06,()=>{e.box(`holz`,0,.24,0,.62,.05,1.3,!0),e.at([0,.29,-.62],[.7,0,0],()=>e.box(`holz`,0,0,-.34,.62,.05,.68,!0)),e.box(Q(`glatt`,t,{r:.5}),0,.29,.05,.54,.04,1.2);for(let t of[-.26,.26])for(let n of[-.5,.55])e.box(`holz`,t,0,n,.05,.24,.05)})}var x4=Math.PI*2;function S4(e,t){let{x:n,z:r,y:i,r:a,h:o}=t,s=Math.max(12,Math.round(12+a*4));e.dreh(t.s,n,r,[[a*1.14,i],[a*1.1,i+.5],[a,i+.9],[a,i+o-.9],[a*1.02,i+o-.85],[a*1.16,i+o-.35],[a*1.16,i+o],[a*.8,i+o]],s),e.dreh(`glattstein`,n,r,[[a*1.02,i+o*.5],[a*1.05,i+o*.5+.06],[a*1.05,i+o*.5+.2],[+a,i+o*.5+.26]],s);for(let o of t.reihen??[])r4(t.n??4,a-.03,(a,s,c)=>e.at([n+a,i+o,r+s],c,()=>e.fenster(0,0,t.fw??.6,t.fh??1.5,{cols:1,rows:3,bogen:t.bogen??1,sturz:`glattstein`,bank:`glattstein`,licht:t.licht})),t.von??0);t.dach?n4(e,t.dach,n,i+o,r,a*1.12,t.dh??a*3.2,s):t.dach!==null&&(e.zinnenRund(t.s,n,i+o,r,a*1.16,Math.round(a*4+4),.75,.3),e.dreh(`platten`,n,r,[[a,i+o+.05],[0,i+o+.05]],s))}var C4=(e,t,n,r,i,a,o,s=`gold`)=>{e.box(t,n,r,i,a*1.7,o*.42,a*1.7,!0),e.box(t,n,r+o*.42,i,a*2.1,o*.06,a*2.1,!0),e.dreh(t,n,i,[[a*1.15,r+o*.48],[a*.08,r+o*.96]],4,{hart:!0,von:Math.PI/4,bis:Math.PI/4+x4}),e.kugel(s,n,r+o*.98,i,a*.24,1,1.4,1,6)},w4=(e,t,n,r,i=.08)=>e.rohr(t,[n,r],i,5,1),T4={clock(e){h2(e,1,1,`plattenHell`);let t=Q(`quader`,`#dcc391`),n=Q(`beton`,`#e4d2a8`),r=$,i={x:0,z:0,w:5.2,d:5.2};e.box(`steinGrau`,0,r,0,6.5,.5,6.5),e.box(t,0,r+.5,0,5.9,1.2,5.9),e.box(t,0,r+1.7,0,5.2,20.3,5.2);for(let a=0;a<4;a++)e.seite(i,a,r+1.7,()=>{for(let t of[-1.55,-.52,.52,1.55])e.box(n,t,.6,.1,.16,18.9,.24);for(let n of[-2.38,2.38])e.box(t,n,0,.12,.62,20.3,.3);for(let t of[0,4.7,9.4,14.1,18.8])e.box(n,0,t+.3,.13,5.3,.3,.32,!0);for(let t of[1.6,6.3,11,15.7])for(let r of[-1.03,0,1.03])e.fenster(r,t,.5,2.3,{cols:1,rows:4,bogen:1.6,sturz:n,bank:null});a===0&&e.tuer(0,1.1,2.1,`holzDunkel`,{stufen:0,oberlicht:!1,rahmen:n})});let a=r+22;e.gesims(n,0,a,0,5.2,5.2,.5,.35),e.box(t,0,a+.5,0,6,5.6,6,!0);let o={x:0,z:0,w:6,d:6};for(let t=0;t<4;t++)e.seite(o,t,a+.5,()=>{e.box(`gold`,0,.42,.06,5,4.76,.1,!0),e.box(Q(`glatt`,`#1a2c4a`,{r:.3}),0,.55,.12,4.72,4.5,.06,!0),e.at([0,2.8,.13],0,()=>e.uhr(2.05));for(let t of[-2.66,2.66])e.box(n,t,0,.16,.5,5.6,.4,!0);for(let[t,n]of[[-2,.95],[2,.95],[-2,4.6],[2,4.6]])e.kugel(`gold`,t,n,.18,.2,1,1,.4,8)});e.gesims(n,0,a+6.1,0,6,6,.55,.3);let s=a+6.65;for(let[t,r]of[[-1,-1],[1,-1],[-1,1],[1,1]])C4(e,n,t*2.85,s,r*2.85,.4,3.6);for(let t=0;t<4;t++)e.seite({x:0,z:0,w:5,d:5},t,s,()=>{e.box(`schwarz`,0,0,-.12,4.6,2.6,.06);for(let t=0;t<=6;t++)e.box(n,-2.25+t*.75,0,0,.2,2.6,.3);for(let t=0;t<6;t++)e.prisma(n,e.umriss(.75,.9).map(([e,n])=>[e-1.875+t*.75,n+1.7]),0,.12,{loch:e.umriss(.5,.72,1.6).map(([e,n])=>[e-1.875+t*.75,n+1.7])})});e.gesims(n,0,s+2.6,0,4.9,4.9,.4,.3);let c=Q(`schiefer`,`#525b63`);e.walm(c,0,s+3,0,5.2,5.2,3.6,2.6,2.6,null);for(let t=0;t<4;t++)e.seite({x:0,z:0,w:4,d:4},t,s+3.4,()=>{for(let t of[-.75,.75])e.box(`gold`,t,0,0,.7,.9,.9),e.prisma(c,[[t-.45,.9],[t+.45,.9],[t,1.7]],-.9,.5)});e.box(`gold`,0,s+6.55,0,2.9,.2,2.9,!0);for(let t of[-1,1])for(let r of[-1,1])e.box(n,t*1.15,s+6.7,r*1.15,.25,1.5,.25);e.box(`licht`,0,s+6.8,0,1.4,1.2,1.4),e.box(`gold`,0,s+8.15,0,2.8,.2,2.8,!0),e.dreh(c,0,0,[[1.9,s+8.35],[.9,s+10],[.06,s+14.4]],4,{hart:!0,von:Math.PI/4,bis:Math.PI/4+x4}),e.dreh(`gold`,0,0,[[.07,s+14.2],[.22,s+14.6],[.05,s+14.9],[.03,s+16.2],[0,s+16.4]],8);for(let[t,n]of[[-3.6,3.6],[3.6,3.6],[3.6,-3.6],[-3.6,-3.6]])y2(e,t,n)},dome(e){h2(e,2,2,`plattenHell`);let t=`steinHell`,n=$;e.box(`steinGrau`,0,n,-.4,14.6,.7,14.6);let r=n+.7;e.box(t,0,r,-.6,7.6,8.8,13.6),e.box(t,0,r,-1.4,14,7.2,6.6);for(let n of[1,3])e.seite({x:0,z:-1.4,w:14,d:6.6},n,r,()=>{e.reihe([-2,0,2],[.9],.95,2.1,{cols:2,rows:4,bogen:1,sturz:t}),e.reihe([-2,0,2],[4.3],.95,1.7,{cols:2,rows:3,sturz:t});for(let t of[-3.05,-1,1,3.05])e.box(`glattstein`,t,0,.08,.42,7.2,.2)});for(let n of[-1,1])e.at([n*5.4,r,0],0,()=>e.seite({x:0,z:-1.4,w:3.2,d:6.6},0,0,()=>{e.fenster(0,.9,.95,2.1,{cols:2,rows:4,bogen:1,sturz:t}),e.fenster(0,4.3,.95,1.7,{cols:2,rows:3,sturz:t})}));e.gesims(`glattstein`,0,r+7.2,-1.4,14,6.6,.5,.3),e.balustrade(t,[-6.9,1.8],[-3.9,1.8],r+7.2+.5),e.balustrade(t,[3.9,1.8],[6.9,1.8],r+7.2+.5);for(let n of[-1,1])e.balustrade(t,[n*6.9,-4.6],[n*6.9,1.8],r+7.2+.5);e.gesims(`glattstein`,0,r+7.2+1.6,-.6,7.6,13.6,.4,.2);for(let n of[-1,1]){let i=n*4.9;e.box(t,i,r,5,2.6,9.4,2.6);for(let n=0;n<4;n++)e.seite({x:i,z:5,w:2.6,d:2.6},n,r,()=>{e.fenster(0,1.4,.8,2,{cols:2,rows:3,bogen:1,sturz:t}),e.fenster(0,5.2,.8,1.7,{cols:2,rows:3,sturz:t})});e.gesims(`glattstein`,i,r+9.4,5,2.6,2.6,.4,.22);let a=r+9.8;if(n<0)for(let t=0;t<4;t++)e.seite({x:i,z:5,w:2.1,d:2.1},t,a+1.2,()=>e.uhr(.62));e.box(t,i,a,5,2.1,2.4,2.1),r4(8,.95,(n,r)=>e.saeule(t,i+n,a+2.4,5+r,.13,2,8)),e.zyl(`steinGrau`,i,a+2.4,5,.6,.6,2,12),e.dreh(t,i,5,[[1.2,a+4.4],[1.2,a+4.7],[.95,a+4.75],[.8,a+5.6],[.4,a+6.4],[.25,a+7],[0,a+7.3]],16),e.kugel(`gold`,i,a+7.4,5,.2,1,1.2,1,8)}for(let t=0;t<5;t++)e.box(`glattstein`,0,n,7.9-t*.3,8-t*.2,.14*(t+1),.32);for(let n of[-2.9,-1.75,-.6,.6,1.75,2.9])e.saeule(t,n,r,6.55,.27,4.4,12),e.saeule(t,n,r+5,6.55,.22,3.2,12);e.box(t,0,r+4.4,6.35,6.8,.6,1.3,!0),e.box(t,0,r+8.2,6.35,6.8,.6,1.3,!0),e.prisma(t,[[-3.6,r+8.8],[3.6,r+8.8],[0,r+10.5]],5,7.1),e.prisma(`glattstein`,[[-2.7,r+8.95],[2.7,r+8.95],[0,r+10.2]],7.05,7.14),e.box(`holzDunkel`,0,r,6.22,1.5,3.2,.06);for(let t of[-1.75,1.75])e.box(`holzDunkel`,t,r,6.22,.9,2.3,.06);let i=-1.4,a=r+7.2+1.4;e.dreh(t,0,i,[[4.3,a],[4.3,a+1.2],[4.05,a+1.3]],40),e.dreh(`steinGrau`,0,i,[[3.15,a+1.3],[3.15,a+4.6]],32),r4(24,3.75,(n,r,o,s)=>{e.saeule(t,n,a+1.3,i+r,.17,3.3,8),s%2==0&&e.at([Math.sin(o+.13)*3.15,a+1.9,i+Math.cos(o+.13)*3.15],o+.13,()=>e.fenster(0,0,.5,1.7,{cols:1,rows:3,sturz:null,bank:null}))}),e.dreh(t,0,i,[[3.2,a+4.6],[4.15,a+4.6],[4.2,a+5.05],[3.5,a+5.1],[3.5,a+6.3],[3.62,a+6.35],[3.62,a+6.55]],40),r4(16,3.5,(t,n,r)=>e.at([t,a+5.3,i+n],r,()=>e.fenster(0,0,.5,.75,{cols:1,rows:1,sturz:null,bank:null}))),e.dreh(`blei`,0,i,Array.from({length:13},(e,t)=>[3.55*Math.cos(t/12*1.36),a+6.55+4.2*Math.sin(t/12*1.36)]),40),r4(16,1,(t,n,r)=>e.rohr(`blei`,Array.from({length:6},(e,t)=>{let n=t/5*1.36,o=3.58*Math.cos(n);return[Math.sin(r)*o,a+6.55+4.23*Math.sin(n),i+Math.cos(r)*o]}),.055,4,7));let o=a+10.6;e.dreh(t,0,i,[[.95,o],[.95,o+.4],[.7,o+.5],[.7,o+2],[.9,o+2.1],[.9,o+2.3],[.55,o+2.4],[.4,o+3],[0,o+3.3]],14),e.kugel(`gold`,0,o+3.5,i,.32,1,1,1,12),e.box(`gold`,0,o+3.7,i,.1,1.2,.1),e.box(`gold`,0,o+4.35,i,.62,.1,.1,!0);for(let t of[-1,1])_2(e,t*6.9,n,7.3,4.2),c2(e,t*6.9,n,5,.8)},tower(e){let t=`stein`,n=Q(`glatt`,`#5b8fae`,{r:.4});e.box(t,0,-.9,0,7.9,.9,16,!0),e.box(`asphalt`,0,0,0,5.4,f2,16);for(let t of[-1,1])e.box(`platten`,t*3.32,0,0,1.2,$,16),e.box(n,t*3.98,-.75,0,.12,.85,15.9,!0),e.gelaender([t*3.9,-7.95],[t*3.9,-5.4],$,1.05,n),e.gelaender([t*3.9,-2.4],[t*3.9,2.4],$,1.05,n),e.gelaender([t*3.9,5.4],[t*3.9,7.95],$,1.05,n);for(let n of[-3.9,3.9]){e.dreh(`steinGrau`,0,n,[[4.4,-3],[4.4,-1.1],[3.9,-.9]],8,{hart:!0,von:Math.PI/8,bis:Math.PI/8+x4});let r=e.umriss(7.6,12.6).map(([e,t])=>[e,t]),i=[[-2.75,.02],[2.75,.02],...e.umriss(5.5,5.4,1).slice(2)];e.at([0,0,n],0,()=>{e.prisma(t,r,-1.4,1.4,{loch:i}),e.prisma(`glattstein`,[[-3.05,0],[3.05,0],...e.umriss(6.1,5.75,1).slice(2)],-1.5,1.5,{loch:i})});for(let t of[0,2])e.seite({x:0,z:n,w:7.6,d:2.8},t,0,()=>{e.reihe([-1.5,0,1.5],[6.6],.85,1.9,{cols:2,rows:3,bogen:1.6,sturz:`glattstein`}),e.reihe([-1.5,0,1.5],[9.7],.85,1.9,{cols:2,rows:3,bogen:1.6,sturz:`glattstein`});for(let t of[6,9.1,12.2])e.box(`glattstein`,0,t,.06,7.7,.22,.24,!0);e.prisma(`glattstein`,[[-1.6,12.6],[1.6,12.6],[0,14.9]],-.5,.1),e.fenster(0,12.8,.6,1.1,{cols:1,rows:2,bogen:1.6,sturz:null,bank:null})});for(let t of[1,3])e.seite({x:0,z:n,w:7.6,d:2.8},t,0,()=>e.reihe([0],[1.2,4,6.8,9.7],.7,1.7,{cols:1,rows:3,bogen:1.6,sturz:`glattstein`}));for(let r of[-1,1])for(let i of[-1,1]){let a=r*3.55,o=n+i*1.2;e.dreh(t,a,o,[[.62,-.2],[.62,13.2],[.78,13.5],[.78,13.9],[.6,13.95],[.6,15]],8,{hart:!0}),e.dreh(`schiefer`,a,o,[[.74,15],[.5,15.7],[.04,17.9]],8,{hart:!0}),e.dreh(`gold`,a,o,[[.05,17.8],[.12,18],[.02,18.6]],6);for(let t of[4,7,10])e.dreh(`glattstein`,a,o,[[.62,t],[.7,t+.06],[.7,t+.2],[.62,t+.26]],8)}e.walm(`schiefer`,0,12.6,n,6.4,2.7,4.6,2.2,.35);for(let t of[-1,0,1])e.zyl(`gold`,t,17.2,n,.05,.02,.7,5)}for(let t of[-1,1]){let r=t*2.5;e.box(n,r,9.6,0,1.1,.24,5.2,!0),e.box(n,r,11.3,0,1.1,.2,5.2,!0);for(let t of[-.5,.5])for(let i=0;i<5;i++){let a=-2.5+i;w4(e,i%2?`weiss`:n,[r+t,9.8,a],[r+t,11.3,a+1],.045),w4(e,i%2?n:`weiss`,[r+t,11.3,a],[r+t,9.8,a+1],.045)}e.box(`glas`,r,9.85,0,.9,1.4,5.1,!0);for(let r of[-1,1]){let i=[[t*3.6,8.6,r*5.2],[t*3.65,4.4,r*6.3],[t*3.7,2.2,r*7.95]];e.rohr(n,i,.16,6,8),e.rohr(n,i.map(([e,t,n])=>[e,t-.75,n]),.1,6,8);for(let i=0;i<4;i++){let a=r*(5.6+i*.6);e.box(n,t*3.68,.2,a,.05,6.4-i*1.55,.05)}}}},wheel(e){h2(e,3,1,`plattenHell`);let t=`weiss`;for(let n of[-1,1]){for(let r of[-6.2,6.2])e.rohr(t,[[r,$,n*3.4],[r*.48,7,n*2.6],[0,13.4,n*1.75]],e=>.42-.12*e,12,8),e.box(`beton`,r,$,n*3.3,1.5,.5,1.2);w4(e,t,[-3.5,6,n*2.7],[3.5,6,n*2.7],.16),e.kugel(t,0,13.4,n*1.75,.72,1,1,.8,14)}e.box(`beton`,0,$,0,9,.7,3.4),e.box(`stahl`,0,$+.7,0,9,.06,3.4);for(let t of[-1,1])e.gelaender([-4.4,t*1.65],[4.4,t*1.65],$+.76,1,`stahl`);for(let t=0;t<5;t++)for(let n of[-1,1])e.box(`beton`,n*(4.7+t*.32),$,0,.34,.7-t*.14,2.4);e.at([-9.6,$,1],0,()=>{e.haut(`glasHell`,[0,3].map(e=>[[1.6,1.4],[1.6,-1.4],[-1.6,-1.4],[-1.6,1.4]].map(([t,n])=>[t,e,n])),{hart:.3,kappen:!1});for(let n of[-1.6,0,1.6])for(let r of[-1.4,1.4])e.box(t,n,0,r,.12,3,.12);e.box(t,0,3,0,3.9,.22,3.5,!0),e.box(`licht`,0,2.4,1.45,2.4,.4,.04,!0)}),a2(e,9.4,$,-1.6,6.8,i2[1],.9,.9),v2(e,8,$,2.8,Math.PI),_2(e,10.8,$,2.8),_2(e,-7.2,$,3);for(let t=0;t<4;t++)u2(e,8+t*.01,$,-3.4,5,.7,.5,t===0)},palace(e){h2(e,3,2,`kies`);let t=Q(`quader`,`#e6dcc6`),n=`glattstein`,r=$,i={x:0,z:-3,w:22.6,d:7.6};e.box(`steinGrau`,0,r,-3,22.900000000000002,.8,7.8999999999999995),e.box(t,0,r,-3,22.6,9.8,7.6);let a=[-10,-8.3,-5.9,-4.6,4.6,5.9,8.3,10];e.seite(i,0,r,()=>{e.reihe(a,[1.1],.95,1.7,{cols:2,rows:4}),e.reihe(a,[4],.95,2.4,{cols:2,rows:5}),e.reihe(a,[7.6],.95,1.25,{cols:2,rows:2})}),e.seite(i,2,r,()=>{e.reihe([-9.6,-7.2,-4.8,-2.4,0,2.4,4.8,7.2,9.6],[1.1,4,7.4],.95,1.9,{cols:2,rows:4})});for(let t of[1,3])e.seite(i,t,r,()=>e.reihe([-2.4,0,2.4],[1.1,4,7.4],.95,1.8,{cols:2,rows:4}));e.box(n,0,r+3.35,-3,22.76,.3,7.76,!0),e.gesims(n,0,r+9.8,-3,22.6,7.6,.6,.35);for(let i of[-9.15,0,9.15]){let a=i?4.3:6.6;e.box(t,i,r,-2.6,a,10.3,9.1),e.box(`steinGrau`,i,r,-2.6,a+.2,.8,9.299999999999999),e.at([i,r,1.9499999999999997],0,()=>{let t=i?[-1,1]:[-2.2,0,2.2];if(e.reihe(t,[4],1,2.4,{cols:2,rows:5,bogen:+!i,licht:!i}),e.reihe(t,[7.6],.95,1.25,{cols:2,rows:2}),i)e.reihe(t,[1.1],.95,1.7,{cols:2,rows:4});else{for(let t of[-2.2,0,2.2])e.at([t,0,.02],0,()=>{e.prisma(n,e.umriss(1.7,3.2,1),0,.12,{loch:e.umriss(1.3,2.9,1)}),e.box(`schwarz`,0,0,.01,1.3,2.4,.02),e.box(`gold`,0,1.9,.05,1.2,.06,.04,!0)});e.box(n,0,3.4,.6,6.6,.2,1.3,!0)}for(let t of i?[-1.9,0,1.9]:[-3,-1.15,1.15,3])e.saeule(n,t,3.6,.3,.26,6.300000000000001,12)}),i||e.balustrade(n,[-3.3,3.1499999999999995],[3.3,3.1499999999999995],r+3.6,.8),e.gesims(n,i,r+9.8+.5,-2.6,a,9.1,.5,.3),e.prisma(n,[[i-a/2-.2,r+9.8+1],[i+a/2+.2,r+9.8+1],[i,r+9.8+2.6]],.7499999999999998,2.1999999999999997),e.sattel(`blei`,i,r+9.8+1,-3.1,.01,.01,.01,null,0)}for(let[t,i]of[[-6.9,-3.4],[3.4,6.9]])e.balustrade(n,[t,.6999999999999998],[i,.6999999999999998],r+9.8+.6,.8);e.walm(`blei`,0,r+9.8+.6,-3.4,21,6,1.1,18.6,3.5999999999999996);for(let n of[-7,-3.6,3.6,7])e.schornstein(n,r+9.8+.6,-4.4,1.9,1.3,.6,3,t);e.fahne(0,r+9.8+1.4,-3.4,5,`rot`);for(let[t,n]of[[-11.8,-8.4],[-7.6,-2],[2,7.6],[8.4,11.8]])e.box(`stein`,(t+n)/2,r,7.3,n-t,.45,.4),e.gelaender([t,7.3],[n,7.3],r+.45,1.8,`eisen`,.2);for(let t of[-11.8,-8,-1.7,1.7,8,11.8])e.box(`stein`,t,r,7.3,.72,2.7,.72),e.box(`glattstein`,t,r+2.7,7.3,.95,.2,.95,!0),Math.abs(t)<9?(e.zyl(`eisen`,t,r+2.9,7.3,.05,.05,.4,6),e.kugel(Q(`licht`,`#ffe6bd`,{g:.42}),t,r+3.5,7.3,.25)):e.kugel(`glattstein`,t,r+3.15,7.3,.32);for(let t of[-1,1])e.at([t*.8,r,7.3],t*0,()=>{e.gelaender([-.68,0],[.68,0],.1,2.3,`eisen`,.16);for(let t=0;t<4;t++)e.kugel(`gold`,-.5+t*.33,2.5,0,.06,1,1.6,1,5);e.kugel(`gold`,0,1.4,.03,.24,1,1,.3,10)});e.box(`asphalt`,0,r-.02,4.4,3.2,.04,5.4);for(let t of[-1,1]){e.box(`gras`,t*6.6,r,4.2,7.4,.06,3.6),e.box(`bord`,t*6.6,r-.02,4.2,7.7,.06,3.9),l2(e,t*6.6,r,5.5,6.6,.8,[`#d8322c`,`#e8584a`,`#ffffff`],6);for(let n of[3.6,9.4])e.dreh(`hecke`,t*n,3.4,[[.6,r],[.55,r+.9],[.05,r+2.4]],10);e.at([t*2.4,r,3.4],0,()=>{e.box(`blau`,0,0,0,.9,2.2,.9),e.prisma(`blau`,[[-.55,2.2],[.55,2.2],[0,2.8]],-.55,.55),e.box(`schwarz`,0,.1,.46,.6,1.8,.02)})}},fort(e){h2(e,2,2,`gras`);let t=Q(`quader`,`#cfc3ab`),n=$;for(let t=0;t<4;t++)e.seite({x:0,z:0,w:14.4,d:14.4},t,n,()=>{if(t===0)for(let t of[-1,1])e.box(`steinGrau`,t*4.6,0,-.5,5.2,3.9,1);else e.box(`steinGrau`,0,0,-.5,14.4,3.9,1);let n=t?15:0;for(let t=0;t<n;t++)e.box(`steinGrau`,-7.2+.6+t*(14.4-1.2)/(n-1),3.9,-.18,.5,.65,.36);if(!t)for(let t of[-1,1])for(let n=0;n<5;n++)e.box(`steinGrau`,t*(2.6+n*.95),3.9,-.18,.5,.65,.36);for(let n of t?[-3.5,0,3.5]:[-4.6,4.6])e.box(`schwarz`,n,1.4,.01,.14,1.2,.02)});for(let t of[-7.2,7.2])for(let r of[-7.2,7.2])S4(e,{x:t*.985,z:r*.985,y:n,r:1.15,h:5.4,s:`steinGrau`,reihen:[2.4],n:4,von:Math.PI/4,fw:.28,fh:1.1});for(let t of[-1,1])S4(e,{x:t*1.75,z:7.1000000000000005,y:n,r:.95,h:6,s:`steinGrau`,reihen:[2.6],n:1,fw:.28,fh:1.1});e.at([0,n,6.8],0,()=>{e.prisma(`steinGrau`,[[-1.2,0],[1.2,0],[1.2,4.9],[-1.2,4.9]],-.8,.5,{loch:[[-.85,.01],[.85,.01],...e.umriss(1.7,2.9,1).slice(2)]});for(let t=0;t<6;t++)e.box(`eisen`,-.7+t*.28,1.5,0,.06,1.4,.06,!0);e.zinnen(`steinGrau`,0,4.9,-.15,2.4,1.3,.35,.5,.25)});let r={x:0,z:-.7,w:8.6,d:8.6};e.box(`steinGrau`,0,n,-.7,9.299999999999999,1.1,9.299999999999999),e.box(t,0,n,-.7,8.6,9.4,8.6);for(let i=0;i<4;i++)e.seite(r,i,n,()=>{for(let n of[-2.1,0,2.1])e.box(t,n+0,0,.1,.5,9.4,.3);if(e.reihe([-3.05,-1.05,1.05,3.05],[2,5.8],.7,1.7,{cols:2,rows:3,bogen:1,sturz:`glattstein`}),e.box(`glattstein`,0,4.8,.05,8.6,.2,.16,!0),i===0){for(let t=0;t<6;t++)e.box(`holz`,0,0,.5+t*.32,1.5,1.9-t*.3,.33);e.box(`holzDunkel`,0,1.9,.27,1,1.9,.06)}});e.zinnen(t,0,n+9.4,-.7,8.6,8.6,.5,.75,.36),e.box(`blei`,0,n+9.4,-.7,7.8999999999999995,.14,7.8999999999999995);for(let r of[-1,1])for(let i of[-1,1]){let a=r*8.6/2,o=-.7+i*8.6/2;e.box(t,a,n,o,1.75,12,1.75);for(let t=0;t<4;t++)e.seite({x:a,z:o,w:1.75,d:1.75},t,n+9.4,()=>e.fenster(0,.9,.45,1,{cols:1,rows:2,bogen:1,sturz:`glattstein`,bank:null}));e.gesims(`glattstein`,a,n+9.4+2.6,o,1.75,1.75,.25,.12),e.dreh(`blei`,a,o,[[.92,n+9.4+2.85],[1,n+9.4+3.2],[.85,n+9.4+3.8],[.4,n+9.4+4.3],[.1,n+9.4+4.7],[.05,n+9.4+5]],14),e.kugel(`gold`,a,n+9.4+5.05,o,.13,1,1,1,7),e.box(`gold`,a+.22,n+9.4+5.4,o,.5,.26,.03,!0),e.zyl(`eisen`,a,n+9.4+5,o,.02,.02,.8,4)}e.fahne(0,n+9.4,-.7,4.6,`rot`),e.box(`kies`,0,n,5.2,2,.05,5),e.box(`kies`,0,n,4.4,12.6,.045,1.4);for(let[t,r]of[[-5.6,-5.6],[5.6,-5.6],[-5.6,5.8]])a2(e,t,n,r,4.6,i2[0],.8,.6);for(let[t,r]of[[4.2,5.7],[5,5.4]])e.at([t,n+.45,r],[.35,.5,0],()=>{e.at([0,0,0],[Math.PI/2,0,0],()=>e.dreh(`bronze`,0,0,[[.16,-.7],[.13,.6],[.17,.7],[.1,.7]],10));for(let t of[-1,1])e.at([t*.25,-.1,-.2],[0,0,Math.PI/2],()=>e.zyl(`holzDunkel`,0,-.03,0,.32,.32,.06,12))})},halt(e){h2(e,2,1,`plattenHell`);let t=Q(`glatt`,`#1f4a3a`,{r:.35});e.box(`ziegel`,0,0,.4,15.9,.83,6.6),e.box(`platten`,0,.83,.4,16,.12,6.8,!0);for(let t of[3.5,-2.7])e.box(`gelb`,0,.95,t,15.8,.008,.16);for(let t=0;t<4;t++)e.box(`glattstein`,0,0,-3.2-t*.26,3,.83-t*.2,.28);for(let n of[-6,-2,2,6]){e.dreh(t,n,.4,[[.26,.95],[.24,1.35],[.1,1.5],[.085,4.05],[.17,4.15],[.17,4.25]],12);for(let r of[-1,1])e.rohr(t,[[n,3.25,.4],[n,3.8499999999999996,.4+r*.55],[n,4.4,.4+r*1.9]],.05,6,6),e.ring(t,n,3.9000000000000004,.4+r*.42,.22,.03,[0,Math.PI/2,0],x4,16,5)}for(let n of[-1,1]){e.box(t,0,4.3,.4+n*2.55,15,.14,.1,!0);for(let t=0;t<38;t++)e.prisma(`creme`,[[-7.4+t*.4-.18,4.3],[-7.4+t*.4,4],[-7.4+t*.4+.18,4.3]],.4+n*2.55-.02,.4+n*2.55+.02)}e.box(t,0,4.25,.4,15,.16,.16,!0),e.sattel(`glasHell`,0,4.45,.4,14.6,5,1.05,null,.1);for(let n=0;n<=12;n++)for(let r of[-1,1])w4(e,t,[-7.3+n*1.217,4.45,.4+r*2.55],[-7.3+n*1.217,5.55,.4],.035);for(let t of[-4,4])v2(e,t,.95,.75,0),v2(e,t,.95,.05,Math.PI);e.box(Q(`glatt`,`#5a3a24`,{r:.4}),0,.95,.4,2.2,2.5,1.6),e.at([0,.95,1.21],0,()=>{e.fenster(.4,.9,.9,1.1,{cols:2,rows:2,licht:!0,sturz:null}),e.box(`tuerlack`,-.6,0,.03,.75,2,.06)}),e.at([0,3.7,1.3],0,()=>e.uhr(.36,{rand:`eisen`}));for(let t of[-6.6,6.6])e.at([t,.95,2.4],0,()=>{for(let t of[-.9,.9])e.box(`eisen`,t,0,0,.07,1.9,.07);e.box(`blau`,0,1.25,0,1.9,.5,.05,!0),e.box(`weiss`,0,1.42,.03,1.4,.14,.01,!0)});for(let[t,n]of[[-1.7,`#7a4a2c`],[-1.35,`#2f4a5c`]])e.box(Q(`holz`,n),t,.95,1.4,.32,.46,.7);_2(e,-7.4,.95,-1.6,3.2,.9),_2(e,7.4,.95,-1.6,3.2,.9)},station(e){h2(e,3,2,`pflaster`);let t=Q(`ziegel`,`#a8543c`),n=Q(`beton`,`#dccba6`),r=$,i=Q(`schiefer`,`#5a626e`),a={x:0,z:1.8,w:23,d:5.6};e.box(`steinGrau`,0,r,1.8,23.3,.7,5.8999999999999995),e.box(t,0,r,1.8,23,9.6,5.6);for(let t of[3.4,6.7,9.4])e.box(n,0,r+t,1.8,23.14,.24,5.739999999999999,!0);let o={cols:2,rows:4,bogen:1.6,sturz:n};e.seite(a,0,r,()=>{for(let t of[-10.2,-8.2,-6.2,-4.2,4.2,6.2])e.prisma(n,e.umriss(1.6,3,1.6).map(([e,n])=>[e+t,n+.1]),0,.12,{loch:e.umriss(1.2,2.7,1.6).map(([e,n])=>[e+t,n+.1])}),e.at([t,.1,0],0,()=>e.scheibe(e.umriss(1.2,2.7,1.6),-.6,0,1.2,2.7,.04,{cols:2,rows:3,licht:!0})),e.fenster(t,4.1,1,2,o),e.fenster(t,7.3,.85,1.6,o)}),e.seite(a,3,r,()=>e.reihe([-1.4,1.4],[.9,4.1,7.3],.9,1.8,o)),e.walm(i,0,r+9.6,1.8,23,5.6,3,20.6,.6);for(let n of[-10.2,-8.2,-6.2,-4.2,4.2,6.2])e.box(t,n,r+9.6,4.05,1.5,1.4,1.1),e.at([n,r+9.6,4.6],0,()=>e.fenster(0,.25,.7,1,{cols:2,rows:2,sturz:null,bank:null})),e.at([n,r+9.6+1.4,3.6999999999999997],Math.PI/2,()=>e.sattel(i,0,0,0,2,1.5,1.5,t,.12));for(let n of[-7.2,-2.9,2.9])e.schornstein(n,r+9.6+1.4,.9,3,1.3,.7,3,t);e.box(t,0,r,2.4,5.6,12,6.3999999999999995),e.at([0,r,5.6],0,()=>{e.prisma(n,e.umriss(3.6,5,1.6),0,.3,{loch:e.umriss(2.9,4.5,1.6)}),e.scheibe(e.umriss(2.9,4.5,1.6),-1.45,0,2.9,4.5,.06,{cols:4,rows:6,licht:!0}),e.reihe([-1.5,0,1.5],[6],.95,2.4,o),e.reihe([-.9,.9],[9.6],.8,1.7,o),e.box(n,0,5.4,.05,5.7,.24,.24,!0),e.box(n,0,9.1,.05,5.7,.24,.24,!0),e.box(`eisen`,0,3.4,1.1,5.4,.16,2.2,!0),e.box(`glas`,0,3.56,1.1,5.2,.05,2.1,!0);for(let t of[-2.5,2.5])e.zyl(`eisen`,t,0,2.05,.09,.07,3.4,8)}),e.at([0,r+9.6+2.4,2.4],Math.PI/2,()=>e.sattel(i,0,0,0,6.3999999999999995,5.6,3.4,t,.15));for(let n of[-1,1])e.dreh(t,n*2.8,5.6,[[.6,r],[.6,r+12.4],[.75,r+12.7],[.75,r+13]],8,{hart:!0}),e.dreh(i,n*2.8,5.6,[[.85,r+13],[.04,r+16]],8,{hart:!0}),e.kugel(`gold`,n*2.8,r+16.1,5.6,.12,1,1.6,1,6);e.box(t,9.4,r,2.3,4,16,6),e.box(t,9.4,r+16,2.3,4,5.4,4);for(let t=0;t<4;t++)e.seite({x:9.4,z:2.3,w:4,d:t%2?4:6},t,r,()=>{for(let t of[1,4.4,7.8,11.4])e.reihe([-.85,.85],[t],.7,1.9,o)}),e.seite({x:9.4,z:2.3,w:4,d:4},t,r+16,()=>{e.box(n,0,.05,.05,4.1,.24,.2,!0),e.at([0,2.6,.03],0,()=>e.uhr(1.35,{rand:n})),e.prisma(n,[[-1.6,5.4],[1.6,5.4],[0,7.6]],-.4,.12);for(let t of[-1.85,1.85])e.box(n,t,0,.08,.36,5.4,.24)});e.gesims(n,9.4,r+21.4,2.3,4,4,.4,.25);for(let t of[-1,1])for(let i of[-1,1])C4(e,n,9.4+t*1.95,r+21.8,2.3+i*1.95,.32,3.4);e.dreh(i,9.4,2.3,[[2.7,r+21.8],[1.3,r+24.2],[.06,r+30]],4,{hart:!0,von:Math.PI/4,bis:Math.PI/4+x4}),e.dreh(`gold`,9.4,2.3,[[.08,r+29.7],[.2,r+30.1],[.03,r+30.5],[.02,r+31.4]],6);let s=Array.from({length:15},(e,t)=>{let n=t/14*Math.PI;return[Math.cos(n)*9.6,1.8+Math.sin(n)*8.2]});for(let n of[-1,1])e.box(t,n*9.85,r,-4.35,.6,2,6.7);e.at([-1,r,0],0,()=>{e.haut(`glasHell`,[-7.7,-1].map(e=>s.map(([t,n])=>[t,n,e])),{zu:!1,hart:1.2}),e.haut(`glasHell`,[-1,-7.7].map(e=>s.map(([t,n])=>[t,n-.03,e])),{zu:!1,hart:1.2});for(let t=0;t<=9;t++){let n=-7.7+6.7*t/9;e.rohr(Q(`glatt`,`#d8dde0`,{r:.4}),s.map(([e,t])=>[e,t+.03,n]),t%3?.06:.13,5,18)}for(let[t,n]of s)e.box(Q(`glatt`,`#d8dde0`),t,n,-4.35,.07,.07,6.7,!0)});for(let t of[-6,-1,4])e.box(`platten`,t-.5,r,-4.4,2.6,.8,6.4);for(let t of[-3.6,1.4]){e.box(`schotter`,t-.4,r,-4.4,2.1,.06,6.6);for(let n of[-.76,.76])e.box(`stahl`,t-.4+n,r+.06,-4.4,.08,.14,6.6)}for(let t of[-11,-6.5,6.5])_2(e,t,r,7.2,4.4);v2(e,-8.8,r,7,0),e.at([-3.4,r,7],0,()=>{e.zyl(`eisen`,0,0,0,.07,.06,3.2,8),e.at([0,3.5,0],0,()=>{e.uhr(.42,{rand:`eisen`}),e.at([0,0,0],Math.PI,()=>e.uhr(.42,{rand:`eisen`}))})})}},E4=Math.PI*2,e3=`schieferBlau`,t3=(e,t,n,r,i,a=`gold`)=>e.at([t,n,r],0,()=>e.prisma(a,Array.from({length:10},(e,t)=>{let n=Math.PI/2+t/10*E4,r=t%2?i*.42:i;return[Math.cos(n)*r,Math.sin(n)*r]}),-i*.12,i*.12)),n3=(e,t,n,r=`#6f8f45`)=>{for(let i=0;i<t;i++){let[t,a]=n();e.blatt(t,.55+e.rnd()*.3,a,i%2,r,.03)}};function r3(e,t,n,r,i,a,o,s,c=14){let l=e.rnd()*90,u=Array.from({length:8},(e,t)=>{let u=-.25+t/7*(Math.PI/2+.22);return Array.from({length:c},(e,d)=>{let f=d/c*E4,p=1+.13*Math.sin(f*3+l+t)+.1*Math.sin(f*7+l*2-t*1.7)+.06*Math.sin(t*2.6+f*2+l),m=Math.cos(u)**.7;return[n+Math.sin(f)*a*m*p,r+Math.sin(u)*o*(.9+.1*p),i+Math.cos(f)*s*m*p]})});e.haut(t,u,{hart:.75})}var i3=(e,t,n,r,i,a,o=.2)=>e.at([t,n,r],[o*Math.sin(t*7),t*3,o*Math.cos(r*5)],()=>e.dreh(a,0,0,[[i*.13,-.1],[i*.17,i*.62],[0,i]],6,{hart:!0})),a3=(e,t=.5)=>Q(`licht`,e,{g:t});function o3(e,t,n,r,i,a,o,s=Q(`putz`,`#e6dcc4`),c=!0,l=.3){let u=a*l;if(e.dreh(s,t,r,[[u*1.35,n-.05],[u*1.15,n+i*.18],[u*.92,n+i*.55],[u*.98,n+i*.82]],18),e.dreh(Q(`putz`,`#d9ccb0`),t,r,[[u*.9,n+i*.78],[a*.62,n+i*.74],[a*.97,n+i*.7]].map(([e,t])=>[e,t]),26),e.dreh(o,t,r,[[a*.98,n+i*.69],[a*1.03,n+i*.72],[a*.97,n+i*.82],[a*.8,n+i*.98],[a*.52,n+i*1.12],[a*.24,n+i*1.18],[0,n+i*1.2]],28),c)for(let o=0;o<26;o++){let s=.12+.84*Math.sqrt((o+.5)/26),c=o*2.4,l=a*s,u=n+i*(s<.24?1.19:s<.52?1.18-(s-.24)/.28*.06:s<.8?1.12-(s-.52)/.28*.14:.98-(s-.8)/.17*.16);e.kugel(Q(`putz`,`#f2ebdc`),t+Math.sin(c)*l,u,r+Math.cos(c)*l,a*(.05+.045*e.rnd()),1,.55,1,7)}}var s3={startower(e){g2(e,1,1);let t=Q(`quader`,`#cdc4b2`),n=$;e.dreh(`steinGrau`,0,0,[[3,n],[3,n+.3],[2.6,n+.35],[2.6,n+.65]],24),S4(e,{x:0,z:0,y:n+.6,r:1.75,h:12.2,s:t,dach:null,reihen:[2.6,6,9.2],n:4,von:0,fw:.62,fh:1.4,licht:!0});let r=n+12.8;e.dreh(`holzDunkel`,0,0,[[2,r-.1],[2.9,r+.15],[2.9,r+.32],[0,r+.32]],20),r4(12,1.9,(t,n,i)=>e.rohr(`balken`,[[Math.sin(i)*1.75,r-1.3,Math.cos(i)*1.75],[t*1.45,r+.12,n*1.45]],.08,5,1)),r4(20,2.78,(t,n)=>e.box(`eisen`,t,r+.32,n,.05,.9,.05)),e.ring(`eisen`,0,r+1.22,0,2.78,.045,[Math.PI/2,0,0],E4,32,5),e.dreh(t,0,0,[[1.85,r+.32],[1.85,r+3.4],[2.15,r+3.7]],24),r4(6,1.83,(t,n,i)=>e.at([t,r+.9,n],i,()=>e.fenster(0,0,.8,1.9,{cols:2,rows:4,bogen:1.6,licht:!0,sturz:`glattstein`}))),n4(e,e3,0,r+3.7,0,2.15,6.4,24),t3(e,0,r+11.6,0,.62),r4(5,1.55,(n,i,a)=>e.at([n,r+5.2,i],a,()=>{e.box(t,0,0,0,.6,.8,.8),e.fenster(0,.1,.01,.01,{sturz:null,bank:null}),e.prisma(e3,[[-.42,.8],[.42,.8],[0,1.5]],-.6,.5),e.box(a3(`#ffcf87`,.45),0,.15,.41,.3,.5,.02)}),.6),e.at([0,n+.6,2.02],0,()=>e.tuer(0,1,2,Q(`holz`,`#4a3a6a`),{stufen:2,oberlicht:!1,rahmen:`glattstein`})),n3(e,60,()=>{let t=2.2+e.rnd()*2,r=e.rnd()**1.4*7;return[[Math.sin(t)*1.85,n+.6+r,Math.cos(t)*1.85],[Math.sin(t),.3,Math.cos(t)]]}),i3(e,-2.9,n,2.6,1.5,a3(`#8fd8ff`,.4)),i3(e,-2.4,n,2.9,.9,a3(`#b7a2ff`,.4)),c2(e,2.9,n,2.8,.7,`#86a052`,.4),c2(e,2.7,n,-2.8,.8)},gate(e){h2(e,1,1,`pflaster`);let t=`fels`,n=$;e.dreh(`steinGrau`,0,0,[[3.7,n],[3.7,n+.22],[3.3,n+.22],[3.3,n+.44],[2.9,n+.44],[2.9,n+.66],[0,n+.66]],32);let r=n+3.7;for(let n=0;n<18;n++){let i=n/18*E4;e.at([Math.cos(i)*2.65,r+Math.sin(i)*2.65,0],[0,0,i],()=>{if(e.prisma(n%2?t:`felsWarm`,[[-.38,-.44],[.38,-.49],[.38,.49],[-.38,.44]],-.46-n%3*.05,.46+n%2*.06),n%3==0)for(let t of[-1,1])e.box(a3(`#7fd4ff`,.55),.02,-.14,t*.57,.12,.28,.04,!0)})}e.at([0,r,0],[Math.PI/2,0,0],()=>{let t=[a3(`#dff2ff`,.5),a3(`#8fd2ff`,.42),a3(`#4e9be0`,.36),a3(`#2f63b8`,.3)],n=[0,.55,1.15,1.75,2.32];for(let r of[0,Math.PI])e.at([0,0,0],[r,0,0],()=>t.forEach((t,r)=>e.dreh(t,0,0,[[n[r+1],.03+r*.012],[Math.max(.001,n[r]),.018+r*.012]],40)))});for(let t=0;t<3;t++)e.rohr(a3(`#e8f6ff`,.6),Array.from({length:12},(e,n)=>{let i=n/11,a=t*2.1+i*4.2,o=.2+i*2;return[Math.cos(a)*o,r+Math.sin(a)*o,.1]}),e=>.05*(1-e)+.012,5,22);for(let r of[-1,1]){r3(e,t,r*2.5,n+.4,.2,.75,.9,.7,10);for(let t of[-2.9,2.9])e.at([r*2.9,n,t],[0,r*.5,r*.05],()=>{e.prisma(`felsWarm`,[[-.38,0],[.38,0],[.28,1.9],[-.05,2.15],[-.33,1.7]],-.25,.25),e.box(a3(`#7fd4ff`,.5),0,.9,.26,.1,.5,.03,!0)})}for(let t=0;t<4;t++)e.box(`steinGrau`,0,n,3.45+t*.12,2.6-t*.1,.44-t*.12,.3);c2(e,-3.4,n,.4,.55),c2(e,3.4,n,-.6,.6),n3(e,14,()=>{let t=2+e.rnd()*.9;return[[Math.cos(t)*3.1,r+Math.sin(t)*3.05,(e.rnd()-.5)*.9],[Math.cos(t),Math.sin(t),.3]]})},greenhouse(e){g2(e,2,1);let t=Q(`glatt`,`#eef0ea`,{r:.35}),n=$,r=`#5c7f45`;e.box(`ziegel`,0,n,-.4,14.4,.85,5.6),e.box(`glattstein`,0,n+.85,-.4,14.6,.14,5.8,!0);let i=n+.99,a=(n,a,o,s,c)=>{for(let c=0;c<4;c++)e.seite({x:n,z:-.4,w:a,d:o},c,i,()=>{let n=c%2?o:a,i=Math.round(n/.9);e.scheibe([[-n/2,0],[n/2,0],[n/2,s],[-n/2,s]],-n/2,0,n,s,0,{cols:Math.min(15,i),rows:2,rahmen:t,innen:r});for(let r=0;r<=i;r+=2)e.box(t,-n/2+r*n/i,0,.03,.1,s,.1);e.box(t,0,s,0,n+.2,.16,.2,!0)});let l=Array.from({length:8},(e,t)=>{let n=t/7*Math.PI*.5;return[Math.cos(n),Math.sin(n)]});e.haut(`glasHell`,l.map(([e,t])=>[[1,1],[1,-1],[-1,-1],[-1,1]].map(([r,l])=>[n+r*(a/2-(1-e)*(o/2-.35)),i+s+.16+t*c,-.4+l*(.35+e*(o/2-.35))])),{hart:.5});let u=Math.round(a/.9);for(let r=0;r<=u;r++)for(let d of[-1,1]){let f=-1+2*r/u;e.rohr(t,l.map(([e,t])=>[n+f*(a/2-(1-e)*(o/2-.35)),i+s+.17+t*c,-.4+d*(.35+e*(o/2-.35))]),.035,4,7)}for(let r of[-1,1])for(let u=1;u<5;u++){let d=-1+2*u/5;e.rohr(t,l.map(([e,t])=>[n+r*(a/2-(1-e)*(o/2-.35)),i+s+.17+t*c,-.4+d*(.35+e*(o/2-.35))]),.035,4,7)}e.box(t,n,i+s+.14+c,-.4,a-o+.9,.14,.8,!0);for(let r=0;r<a-o+1;r++)e.zyl(t,n-(a-o)/2+r,i+s+.28+c,-.4,.05,.01,.42,5)};a(-4.6,5.2,5.2,2.3,1.8),a(4.6,5.2,5.2,2.3,1.8),a(0,5,6.2,4,2.7),e.at([0,i-.99,2.72],0,()=>{e.box(t,0,0,.1,1.7,2.6,.2),e.scheibe([[-.68,.1],[.68,.1],[.68,2.4],[-.68,2.4]],-.68,.1,1.36,2.3,.21,{cols:2,rows:4,rahmen:t,innen:r})}),e.kugel(a3(`#ffcf87`,.4),0,i+2.3+5,-.4,.28),l2(e,-4.4,n,3.1,5,.8,[`#ff9cc4`,`#ffffff`,`#cdb9ff`],6),l2(e,4.4,n,3.1,5,.8,[`#ffd24a`,`#ffffff`,`#ff8a5c`],6),o2(e,-7.3,n,-3.2,5.5,.4),e.box(`kies`,0,n,3.4,1.8,.05,1.2),c2(e,7.2,n,2.8,.7,`#86a052`,.4)},brewery(e){h2(e,1,1,`pflaster`);let t=Q(`ziegel`,`#8f5f4c`),n=$,r=Q(`zink`,`#b87345`,{r:.4,m:.85});S4(e,{x:0,z:-.4,y:n,r:2.35,h:9.4,s:t,dach:null,reihen:[4.4,7],n:5,von:0,fw:.7,fh:1.3,licht:!0});let i=n+9.4;e.dreh(r,0,-.4,[[2.8,i],[2.85,i+.2],[2.7,i+1.1],[2.2,i+2.2],[1.3,i+3],[.62,i+3.5],[.5,i+4.6],[.7,i+4.8],[.7,i+5],[.4,i+5.05],[0,i+5.1]],28),r4(16,2.79,(t,n)=>e.kugel(`messing`,t,i+.35,n-.4,.06,1,1,1,5)),e.dreh(`messing`,0,-.4,[[2.82,i+.1],[2.9,i+.16],[2.86,i+.26]],28),e.rohr(r,[[.35,i+4.4,-.4],[1.6,i+5.2,-.2],[2.9,i+3.6,.5],[3.1,i,.8],[3.05,n+4,.9],[2.6,n+2.9,1.4]],.2,9,22),e.rohr(r,[[-.3,i+4.2,-.6],[-1.9,i+4.4,-1.4],[-3,i+2,-1.7],[-3.05,n+3,-1.7],[-3,n+1.9,-1.6]],.16,8,20);for(let[t,r,i,a]of[[-3,-1.6,`#6fe0a8`,1],[2.7,1.9,`#ff9a5a`,.95]])e.zyl(`eisen`,t,n,r,.5,.42,.5,10),e.at([t,n+.5,r],0,()=>{e.dreh(a3(i,.42),0,0,[[.3,0],[.62*a,.4],[.64*a,.7],[.4,1.1],[.18,1.3]],18),e.dreh(`messing`,0,0,[[.2,1.28],[.24,1.36],[.2,1.5]],12)});e.at([0,n,1.92],0,()=>e.tuer(0,1.1,2.1,`holzDunkel`,{stufen:1,oberlicht:!0,rahmen:`glattstein`}));for(let[t,r]of[[-1.7,2.9],[-2.4,2.7],[-2,3.3]])e.dreh(`holz`,t,r,[[.28,n],[.36,n+.42],[.28,n+.85],[0,n+.85]],12);e.at([1.2,n+2.7,2.15],.4,()=>{e.box(`eisen`,0,.8,.4,.05,.05,.9,!0),e.at([0,.35,.7],Math.PI/2,()=>{e.kugel(a3(`#6fe0a8`,.38),0,0,0,.26),e.zyl(`messing`,0,.2,0,.08,.08,.22,8)})}),e.schornstein(-1.2,i+1.6,-1.6,3,.8,.8,1,t),c2(e,3.3,n,-3,.65),_2(e,3.3,n,3.3,3.6,.9)},dorm(e){g2(e,2,1);let t=$,n=(n,r,i,a,o,s,c)=>{e.dreh(`steinGrau`,n,r,[[i*1.07,t],[i*1.07,t+.5],[i,t+.55]],30),e.dreh(s,n,r,[[i,t+.5],[i,t+a],[i*1.1,t+a+.15],[i*1.1,t+a+.4]],30),e.dreh(o,n,r,Array.from({length:11},(e,n)=>[i*1.12*Math.cos(n/10*1.42),t+a+.4+i*1*Math.sin(n/10*1.42)]),30),r4(12,1,(o,s,c)=>e.rohr(`messing`,Array.from({length:6},(e,o)=>{let s=o/5*1.42,l=i*1.13*Math.cos(s);return[n+Math.sin(c)*l,t+a+.41+i*1.01*Math.sin(s),r+Math.cos(c)*l]}),.035,4,7));let l=t+a+.4+i;e.dreh(s,n,r,[[i*.24,l-.1],[i*.24,l+.7]],12),e.dreh(a3(`#ffcf87`,.4),n,r,[[i*.25,l+.12],[i*.25,l+.55]],12),n4(e,o,n,l+.7,r,i*.26,1.2,12),r4(c,i-.02,(i,a,o,s)=>{s&&e.at([n+i,t+1.1,r+a],o,()=>e.fenster(0,0,.95,1.35,{cols:2,rows:3,bogen:1,licht:s%2==0,sturz:`glattstein`}))}),r4(5,i*.86,(o,s,c)=>e.at([n+o,t+a+.4+i*.38,r+s],c,()=>{e.ring(`messing`,0,0,.12,.36,.06,[0,0,0],E4,18,5),e.at([0,0,.1],[Math.PI/2,0,0],()=>e.dreh(a3(`#ffd9a0`,.38),0,0,[[.34,0],[0,.03]],16))}),.3),e.at([n,t,r+i-.02],0,()=>{e.prisma(`glattstein`,e.umriss(1.35,2.35,1),0,.16,{loch:e.umriss(1.05,2.1,1)}),e.prisma(Q(`holz`,`#3f5f6e`),e.umriss(1.05,2.1,1),0,.06,{mantel:!1}),e.kugel(`messing`,.34,1,.1,.05,1,1,1,6),e.box(`glattstein`,0,-.02,.4,1.7,.16,.8)})};n(-5,-.4,2.4,2.9,`kupfer`,Q(`putz`,`#e9dcc0`),7),n(5,-.4,2.4,2.9,`kupfer`,Q(`putz`,`#e9dcc0`),7),n(0,-.8,2.75,4.2,e3,`stein`,7),t3(e,0,t+10.6,-.8,.4);for(let n of[-1,1])e.box(`stein`,n*2.7,t,-1.2,1.6,2.4,1.6),e.box(`blei`,n*2.7,t+2.4,-1.2,1.7,.14,1.8,!0),u2(e,n*4.9,t,3.5,4.6,.7,.45),s2(e,n*7.4,t,2.6,4.6,.55);e.box(`kies`,0,t,2.9,1.4,.05,2.1),l2(e,-2.4,t,2.9,1.8,.9,[`#cdb9ff`,`#ffffff`],6),l2(e,2.4,t,2.9,1.8,.9,[`#ff9cc4`,`#ffffff`],6)},clouds(e){g2(e,3,2);let t=$,n=Q(`glatt`,`#3f5560`,{r:.35,m:.4}),r=e=>[Math.sin(e)*9.2,6.6+Math.sin(e*2)*.9,Math.cos(e)*5.2],i=Array.from({length:33},(e,t)=>r(t/32*E4));for(let t of[-.28,.28])e.rohr(n,i.map(([e,n,r],i)=>{let a=i/32*E4;return[e+Math.sin(a)*t,n,r+Math.cos(a)*t]}),.09,6,90);for(let t=0;t<60;t++){let i=t/60*E4,[a,o,s]=r(i);e.at([a,o-.05,s],i,()=>e.box(n,0,0,0,.09,.08,.7,!0))}for(let i=0;i<10;i++){let a=(i+.5)/10*E4,[o,s,c]=r(a);e.box(`beton`,o,t,c,.9,.35,.9),e.dreh(n,o,c,[[.24,t+.35],[.14,t+1],[.11,s-.9]],10);for(let t of[-1,1])e.rohr(n,[[o,s-1.2,c],[o+Math.sin(a)*t*.28,s-.05,c+Math.cos(a)*t*.28]],.06,5,1)}let a=[`#e9e4d6`,`#c9583f`,`#e9e4d6`,`#d8a94a`,`#e9e4d6`,`#4f7f9c`];for(let t=0;t<6;t++){let i=t/6*E4+.3,[o,s,c]=r(i);e.at([o,s,c],i+Math.PI/2,()=>{let r=Q(`putz`,a[t]);e.rohr(n,[[0,0,0],[0,.6,0]],.07,5,1),e.haut((e,t)=>Math.floor(t/2)%2?r:Q(`putz`,`#f4efe4`),Array.from({length:11},(e,t)=>{let n=t/10,r=1.05*Math.sin(Math.PI*Math.min(.985,Math.max(.03,n)))**.62;return Array.from({length:16},(e,t)=>{let i=t/16*E4;return[Math.cos(i)*r,2.5+Math.sin(i)*r,-2.1+n*4.2]})}),{hart:1});for(let t of[0,Math.PI/2,Math.PI,-Math.PI/2])e.at([0,2.5,-1.75],[0,0,t],()=>e.prisma(r,[[.2,-.03],[1.05,-.03],[1.05,.03],[.2,.03]],-.5,.2));e.haut(Q(`holz`,`#6a432a`),[[.62,-1.1,1.1,.5],[.72,-1.25,1.3,.75],[.72,-1.25,1.3,1.05]].map(([e,t,n,r])=>[[e,n],[e,t],[-e,t],[-e,n]].map(([e,t])=>[e,r,t])),{hart:.4});for(let t of[-.6,.6])for(let n of[-1,1.05])e.rohr(`messing`,[[t,1.05,n],[t*.8,1.8,n*.8]],.025,4,1);e.at([0,.75,-1.4],[Math.PI/2,0,0],()=>{e.zyl(`messing`,0,-.1,0,.12,.08,.25,8),e.box(`messing`,0,-.12,0,1,.03,.12,!0)}),e.kugel(a3(`#ffcf87`,.45),0,.95,1.4,.13)})}e.dreh(`stein`,0,0,[[2.6,t],[2.6,t+.5],[2.2,t+.6],[2.2,t+4]],24),r4(8,2.2,(n,r,i,a)=>e.at([n,t+.6,r],i,()=>a?e.fenster(0,.7,.85,1.7,{cols:2,rows:4,bogen:1,licht:!0}):e.tuer(0,1.1,2.1,`blau`,{stufen:1,oberlicht:!1}))),e.dreh(`holzDunkel`,0,0,[[2.3,t+3.9],[3.2,t+4.1],[3.2,t+4.3],[0,t+4.3]],24),r4(20,3.1,(n,r)=>e.box(`eisen`,n,t+4.3,r,.05,.9,.05)),e.ring(`eisen`,0,t+5.2,0,3.1,.045,[Math.PI/2,0,0],E4,32,5),e.dreh(`stein`,0,0,[[1.5,t+4.3],[1.5,t+6.8]],20),n4(e,`kupfer`,0,t+6.8,0,1.75,3.2,24);for(let n of[-1,1])a2(e,n*10.4,t,-6.4,6,i2[1],.85,.8),a2(e,n*5.4,t,.4,4.4,i2[0],.9,.7),l2(e,n*4.4,t,6.9,4,1,[`#ffffff`,`#cdb9ff`,`#ff9cc4`],5),v2(e,n*7.6,t,6.9,Math.PI),_2(e,n*10.9,t,6.9);e.box(`kies`,0,t,5.2,1.7,.04,5)},academy(e){g2(e,3,3);let t=`steinHell`,n=`glattstein`,r=$;e.dreh(`steinGrau`,0,-3,[[9.2,r],[9.2,r+.5],[8.6,r+.55],[8.6,r+1]],40);let i=r+1;for(let a of[-1,1])e.at([a*6.8,0,-1.8],a*.32,()=>{let o={x:0,z:0,w:8.2,d:5};e.box(`steinGrau`,0,r,0,8.4,1,5.2),e.box(t,0,i,0,8.2,7,5);for(let t of[0,2])e.seite(o,t,i,()=>{e.reihe([-3,-1,1,3],[.6],1,2.3,{cols:2,rows:4,bogen:1,licht:!0}),e.reihe([-3,-1,1,3],[4],.9,1.9,{cols:2,rows:4,bogen:1});for(let t of[-4,-2,0,2,4])e.box(n,t,0,.08,.3,7,.2)});e.seite(o,a>0?1:3,i,()=>e.reihe([-1.2,1.2],[.6,4],.9,2,{cols:2,rows:4,bogen:1})),e.gesims(n,0,i+7,0,8.2,5,.45,.3),e.balustrade(n,[-4,2.4],[4,2.4],i+7.45,.8),e.walm(e3,0,i+7.45,0,7.6,4.4,2.4,5,.5)}),S4(e,{x:a*10.1,z:.3999999999999999,y:r,r:1.55,h:13,s:t,dach:e3,dh:5.6,reihen:[2,5.4,9],n:4,von:.2,fw:.6,fh:1.6,licht:!0}),S4(e,{x:a*6.2,z:-8.6,y:r,r:1.25,h:16,s:t,dach:e3,dh:5,reihen:[4,8,12],n:4,fw:.5,fh:1.5,licht:!0});e.dreh(t,0,-3,[[5.4,i],[5.4,i+8.4]],44),r4(20,5.4,(t,n,r,a)=>{Math.cos(r)>-.35&&e.at([t,i,-3+n],r,()=>{a&&a!==1&&a!==19&&e.fenster(0,.7,1,2.4,{cols:2,rows:4,bogen:1,licht:a%3==0}),e.fenster(0,4.6,1,2.3,{cols:2,rows:4,bogen:1,licht:a%2==0})})}),r4(20,5.55,(t,r)=>e.saeule(n,t,i,-3+r,.2,8.4,10),Math.PI/20),e.dreh(n,0,-3,[[5.4,i+8.4],[6.1,i+8.5],[6.1,i+9.1],[5.3,i+9.15],[4.7,i+9.2],[4.7,i+12.2],[5.1,i+12.3],[5.1,i+12.7]],44),r4(16,4.7,(t,r,a)=>e.at([t,i+9.7,-3+r],a,()=>e.fenster(0,0,.8,1.9,{cols:2,rows:3,bogen:1,licht:!0,sturz:n})));let a=i+12.7;e.dreh(e3,0,-3,Array.from({length:13},(e,t)=>[5*Math.cos(t/12*1.4),a+5.4*Math.sin(t/12*1.4)]),44),r4(16,1,(t,n,r)=>e.rohr(`gold`,Array.from({length:7},(e,t)=>{let n=t/6*1.4,i=5.03*Math.cos(n);return[Math.sin(r)*i,a+5.43*Math.sin(n),-3+Math.cos(r)*i]}),.06,4,8));let o=a+5.2;e.dreh(n,0,-3,[[1.1,o],[1.1,o+.5],[.8,o+.6]],16),r4(8,.75,(t,r)=>e.saeule(n,t,o+.6,-3+r,.09,1.7,8)),e.zyl(a3(`#ffcf87`,.45),0,o+.6,-3,.4,.4,1.7,12),e.dreh(n,0,-3,[[1,o+2.3],[1,o+2.5],[.5,o+2.9],[.2,o+3.4]],16);let s=o+5.4;for(let[t,n]of[[0,0],[Math.PI/2,0],[.45,.3],[1.1,-.6]])e.ring(`gold`,0,s,-3,1.9,.07,[t,0,n],E4,44,6);e.kugel(a3(`#ffe0a8`,.5),0,s,-3,.5),e.rohr(`gold`,[[0,o+3.2,-3],[0,s+2.8,-3]],.05,6,1),t3(e,0,s+3.2,-3,.55);for(let t=0;t<7;t++)e.box(n,0,r,4.6+t*.32,6.4,1-t*.142,.34);e.box(n,0,r,3.2,6.4,1,2.6);for(let t of[-2.6,-1.3,1.3,2.6])e.saeule(n,t,i,4,.3,5.2,14);e.box(n,0,i+5.2,3.4000000000000004,6.4,.7,2.2,!0),e.prisma(n,[[-3.5,i+5.9],[3.5,i+5.9],[0,i+7.8]],2.6,4.6),t3(e,0,i+6.7,4.66,.5),e.at([0,i,2.45],0,()=>{e.prisma(n,e.umriss(2.6,4.4,1),0,.2,{loch:e.umriss(2,4,1)}),e.prisma(Q(`holz`,`#3b4a72`),e.umriss(2,4,1),0,.08,{mantel:!1});for(let t of[-.2,.2])e.ring(`gold`,t,1.6,.14,.14,.025,[0,0,0],E4,12,5)}),e.box(`kies`,0,r,7.6,3,.05,7.6),e.box(`kies`,0,r,6.4,20,.045,1.8);for(let i of[-1,1]){e.dreh(t,i*6,9.2,[[1.7,r],[1.7,r+.6],[1.5,r+.6],[1.5,r+.4]],24),e.dreh(`wasser`,i*6,9.2,[[1.5,r+.5],[0,r+.5]],24),e.dreh(n,i*6,9.2,[[.25,r+.4],[.16,r+1.5],[.7,r+1.8],[.05,r+1.75]],12),i3(e,i*6,r+1.7,9.2,.9,a3(`#8fd8ff`,.42),0),u2(e,i*6.2,r,11.4,8.6,.8,.5),u2(e,i*2.2,r,9.2,.45,.6,4);for(let t of[7.9,10.4])l2(e,i*9.6,r,t,2,1.2,i>0?[`#cdb9ff`,`#ffffff`]:[`#ff9cc4`,`#ffffff`],6);s2(e,i*3.3,r,7.8,5,.6),s2(e,i*11,r,6,5.4,.6),_2(e,i*2.1,r,11.5,4),a2(e,i*10.4,r,-9.6,7,i2[0],.95,.9)}},shop(e){h2(e,1,1,`pflaster`);let t=$,n=Q(`putz`,`#ddcfb4`),r=Q(`glatt`,`#43285e`,{r:.28});e.box(`steinGrau`,0,t,-.8,6.4,3.1,5.2),e.at([-.6,t,1.82],0,()=>{e.box(r,0,0,.35,3.9,.6,.8),e.haut(r,[2.5,2.75,2.95].map((e,t)=>[[1.95+t*.08,0],[1.4,.8+t*.1],[-1.4,.8+t*.1],[-1.95-t*.08,0]].map(([t,n])=>[t,e,n])).map(e=>[...e].reverse()),{hart:.3});let t=(t,n,i)=>{let a=Math.hypot(n[0]-t[0],n[1]-t[1]);e.at([(t[0]+n[0])/2,.6,(t[1]+n[1])/2],Math.atan2(-(n[1]-t[1]),n[0]-t[0]),()=>e.scheibe([[-a/2,0],[a/2,0],[a/2,1.9],[-a/2,1.9]],-a/2,0,a,1.9,0,{cols:i,rows:4,rahmen:r,licht:!0}))};t([-1.4,.78],[1.4,.78],5),t([1.4,.78],[1.95,0],1),t([-1.95,0],[-1.4,.78],1)}),e.at([2.2,t,1.82],0,()=>e.tuer(0,1,2.1,r,{stufen:1,oberlicht:!0,rahmen:`balken`}));let i=t+3.1,a=(t,r,i,a,o)=>{e.box(n,0,t,-.7,r,a,i,!0);for(let n=0;n<4;n++)e.seite({x:0,z:-.7,w:r,d:i},n,t,()=>{let t=n%2?i:r;e.box(`balken`,0,0,.04,t+.1,.26,.14,!0),e.box(`balken`,0,a-.2,.04,t,.2,.12,!0);for(let n=0;n<=o;n++)e.box(`balken`,-t/2+.1+n*(t-.2)/o,0,.035,.18,a,.1);n%2==0&&e.reihe([-t*.27,t*.27],[.75],1.2,1.35,{cols:4,rows:4,rahmen:`balken`,sturz:null,licht:!0});for(let n of[-1,1])e.rohr(`balken`,[[n*(t/2-.2),.3,.05],[n*(t/2-.7),a*.5,.05],[n*(t/2-.2),a-.3,.05]],.07,4,5)})};a(i,6.9,5.8,2.7,6),a(i+2.7,7.3,6.2,2.6,6);let o=i+5.3;e.at([0,o,-.7],Math.PI/2,()=>e.sattel(Q(`schiefer`,`#5c4f6e`),0,0,0,6.2,7.3,4.6,n,.35)),e.at([0,o,2.42],0,()=>{e.fenster(0,.9,1.1,1.5,{cols:3,rows:4,bogen:1.6,rahmen:`balken`,sturz:null,licht:!0});for(let t of[-1,1])e.rohr(`balken`,[[t*3.5,.05,.05],[0,4.45,.05]],.12,4,1)}),S4(e,{x:3,z:1.9,y:i-.2,r:.95,h:6.8,s:n,dach:Q(`schiefer`,`#5c4f6e`),dh:4.6,reihen:[1,4],n:4,von:.4,fw:.45,fh:1.2,licht:!0}),e.dreh(`balken`,3,1.9,[[.1,i-1.4],[.98,i-.2]],14),e.schornstein(-2.4,o+1.4,-1.8,3.4,.9,.8,2,`ziegelDunkel`),e.box(`eisen`,-3.2,t+3.2,2.7,.05,.05,1.3,!0),e.at([-3.2,t+2.7,3.05],Math.PI/2,()=>{e.dreh(r,0,0,[[0,0]],4),e.at([0,0,0],[Math.PI/2,0,0],()=>e.dreh(r,0,0,[[0,-.04],[.46,-.04],[.46,.04],[0,.04]],20)),t3(e,0,0,0,.36)}),i3(e,-3.2,t,3.3,.9,a3(`#b48cff`,.42)),e.dreh(`eisen`,3.4,3.3,[[.2,t],[.42,t+.25],[.4,t+.5],[.46,t+.55]],14),e.dreh(a3(`#7de0a0`,.42),3.4,3.3,[[.4,t+.48],[0,t+.5]],14)},mushroom(e){g2(e,1,1);let t=$;o3(e,0,t,-.4,5.4,3.2,`pilz`,Q(`putz`,`#e6dcc4`),!0,.52),e.at([0,t,1.65],[-.06,0,0],()=>{e.prisma(`holzDunkel`,e.umriss(1.2,2.05,1),-.2,.22,{loch:e.umriss(.9,1.85,1)}),e.prisma(Q(`holz`,`#6a7f4a`),e.umriss(.9,1.85,1),0,.1,{mantel:!1}),e.kugel(`messing`,.3,.9,.14,.05,1,1,1,6)});for(let[n,r]of[[.95,1.9],[-1,2],[2.5,1.7]])e.at([Math.sin(n)*1.6,t+r,-.4+Math.cos(n)*1.6],n,()=>{e.ring(`holzDunkel`,0,0,.05,.36,.07,[0,0,0],E4,18,5),e.at([0,0,.04],[Math.PI/2,0,0],()=>e.dreh(a3(`#ffcf87`,.42),0,0,[[.34,0],[0,.02]],16)),e.box(`holzDunkel`,0,-.34,.07,.05,.68,.05,!0),e.box(`holzDunkel`,0,-.025,.07,.68,.05,.05,!0)});e.rohr(`ziegelDunkel`,[[1.3,t+5.6,-1.2],[1.35,t+6.8,-1.2],[1.7,t+7.5,-1.2]],.26,8,7),e.dreh(`pfanne`,1.72,-1.2,[[.32,t+7.4],[.36,t+7.7],[.2,t+7.72]],10),o3(e,-2.7,t,2.2,1.5,.85,`pilz`,void 0,!0,.26),o3(e,-3.2,t,1.2,.9,.5,`pilz`,void 0,!1,.26),o3(e,2.9,t,2.4,1.1,.7,Q(`putz`,`#b5763c`),void 0,!1,.28);for(let n=0;n<5;n++)e.dreh(`fels`,Math.sin(n)*.22,1.9+n*.52,[[.36,t],[.36,t+.05],[0,t+.06]],9);for(let n=0;n<9;n++){let r=.8+n*.62;e.kugel(`hecke`,Math.sin(r)*1.9,t+.05,-.4+Math.cos(r)*1.9,.42,1.3,.6,1,8)}c2(e,3.1,t,-2.8,.9),c2(e,-3,t,-2.9,.75,`#86a052`,.4),l2(e,1.9,t,3.1,1.6,.8,[`#ffffff`,`#ffd24a`],6),_2(e,-1.4,t,3.3,1.5,.7)},mailtower(e){h2(e,1,1);let t=$,n=Q(`ziegel`,`#b0745a`);e.dreh(`steinGrau`,0,0,[[3,t],[3,t+.9],[2.7,t+1]],8,{hart:!0,von:Math.PI/8,bis:Math.PI/8+E4}),e.dreh(n,0,0,[[2.7,t+.9],[2.35,t+17]],8,{hart:!0,von:Math.PI/8,bis:Math.PI/8+E4});for(let n=0;n<8;n++){let r=n*E4/8;for(let i=0;i<5;i++){let a=3.4+i*2.7,o=(2.7-.35*(a-.9)/16.1)*Math.cos(Math.PI/8);e.at([Math.sin(r)*o,t+a,Math.cos(r)*o],r,()=>{if((n+i)%2){e.prisma(`glattstein`,e.umriss(.9,1.15,1),-.05,.1,{loch:e.umriss(.62,.95,1)}),e.prisma(`schwarz`,e.umriss(.62,.95,1),0,.02,{mantel:!1}),e.box(`holz`,0,-.12,.35,.95,.08,.75,!0);for(let t of[-1,1])e.rohr(`holz`,[[t*.35,-.6,0],[t*.35,-.1,.55]],.04,4,1);if((n*3+i)%4==1){e.kugel(Q(`rinde`,i%2?`#e9dfcf`:`#9a7a58`),0,.22,.42,.2,.85,1.35,.85,9),e.kugel(Q(`rinde`,i%2?`#f2eadc`:`#a98a66`),0,.55,.46,.15,1,.95,.9,9);for(let t of[-1,1])e.kugel(`gelb`,t*.055,.58,.585,.035,1,1,.5,6)}}else e.fenster(0,0,.7,1.25,{cols:2,rows:3,bogen:1,licht:i%2==0})})}}for(let n of[6,11.4])e.dreh(`glattstein`,0,0,[[2.62,t+n],[2.78,t+n+.08],[2.78,t+n+.26],[2.5,t+n+.34]],8,{hart:!0,von:Math.PI/8,bis:Math.PI/8+E4});let r=t+17;e.dreh(`holzDunkel`,0,0,[[2.3,r-.4],[3.3,r],[3.3,r+.22],[0,r+.22]],8,{hart:!0,von:Math.PI/8,bis:Math.PI/8+E4});for(let t=0;t<8;t++){let n=t*E4/8+Math.PI/8;e.box(`balken`,Math.sin(n)*2.3,r+.22,Math.cos(n)*2.3,.24,3.1,.24),e.at([Math.sin(n-Math.PI/8)*3.02,r+.22,Math.cos(n-Math.PI/8)*3.02],n-Math.PI/8,()=>e.gelaender([-1.22,0],[1.22,0],0,.9))}e.zyl(`holz`,0,r+.22,0,.5,.5,1,10),e.dreh(`bronze`,0,0,[[.85,r+1.5],[.72,r+1.9],[.45,r+2.5],[.15,r+2.8],[0,r+2.82]],16),e.dreh(`kupfer`,0,0,[[3.1,r+3.2],[3.1,r+3.4],[2.2,r+4.4],[1,r+6.2],[.1,r+9]],8,{hart:!0,von:Math.PI/8,bis:Math.PI/8+E4}),e.at([0,r+9,0],.5,()=>{e.zyl(`gold`,0,0,0,.05,.03,1.6,6),e.box(`gold`,0,.9,0,1.1,.7,.05,!0),e.prisma(`messing`,[[-.55,1.6],[0,1.15],[.55,1.6]],-.05,.05)}),e.at([0,t+.4,2.55],0,()=>e.tuer(0,1.1,2.1,`rot`,{stufen:2,oberlicht:!1,rahmen:`glattstein`})),e.at([-2.9,t,2.9],0,()=>{e.dreh(`rot`,0,0,[[.3,0],[.3,.14],[.25,.18],[.25,1.3],[.31,1.34],[.31,1.44],[.1,1.6],[0,1.62]],16),e.box(`schwarz`,0,1.12,.25,.26,.05,.03)});for(let[n,r]of[[2.7,2.9],[3.2,2.5]])e.box(`holz`,n,t,r,.6,.45,.5);c2(e,3.2,t,-3.1,.6)},garden(e){g2(e,2,1,`wiese`);let t=$,n=[`#7fd8ff`,`#b79aff`,`#7df0c0`,`#ffb3e0`];e.pfad(`kies`,[[-7.8,1.4],[-3.4,2.4],[0,.2],[3.6,-1.4],[7.8,.6]],.75,t+.045);let r=Array.from({length:18},(e,t)=>{let n=t/18*E4,r=1.5+.25*Math.sin(n*3);return[3.4+Math.cos(n)*r*1.25,1.9+Math.sin(n)*r*.8]});e.at([0,0,0],[-Math.PI/2,0,0],()=>e.prisma(`wasser`,r.map(([e,t])=>[e,-t]).reverse(),.05,t+.04)),r.forEach(([n,r],i)=>{i%2&&e.kugel(`fels`,n,t,r,.26+e.rnd()*.16,1.2,.7,1,7)});for(let[r,i,a,o]of[[-6.2,-1.7,2.9,1],[-5.2,-2.5,1.7,0],[-6.8,-.3,1.1,3],[1,-2.5,2.3,0],[2,-3,1.3,2],[6.6,-2.4,2.6,1],[5.6,-3,1.4,3],[-1.8,2.9,1,2],[6.9,3,1.4,0]]){let s=n[o];e.dreh(Q(`putz`,`#d8e4e6`,{g:.1}),r,i,[[a*.07,t],[a*.045,t+a*.6],[a*.06,t+a*.8]],10),e.dreh(a3(s,.34),r,i,[[a*.3,t+a*.78],[a*.31,t+a*.84],[a*.22,t+a*1.02],[a*.1,t+a*1.1],[0,t+a*1.12]],18),e.dreh(a3(s,.5),r,i,[[a*.06,t+a*.8],[a*.29,t+a*.775]],18)}for(let[r,i,a]of[[-3.6,-2.8,1.5],[-3.1,-3.1,.9],[4.9,.1,.8],[.4,3.2,1.1],[-7.2,3,1.2]])i3(e,r,t,i,a,a3(n[Math.floor(e.rnd()*4)],.36));a2(e,-1.2,t,-2.2,5.4,`#8f86a8`,1.05,1);for(let n=0;n<9;n++){let r=n*.7,i=.8+n%3*.45,a=2.1+n%4*.25;e.rohr(`eisen`,[[-1.2+Math.sin(r)*i,t+a+.2,-2.2+Math.cos(r)*i],[-1.2+Math.sin(r)*i,t+a+.9,-2.2+Math.cos(r)*i]],.008,3,1),e.kugel(a3(`#ffd48a`,.55),-1.2+Math.sin(r)*i,t+a+.1,-2.2+Math.cos(r)*i,.12,1,1.25,1,8)}l2(e,-4.6,t,3.1,3,1,[`#b9e6ff`,`#d8c8ff`],6),l2(e,7,t,.9,1.4,1.6,[`#ffc6ec`,`#d8c8ff`],6),c2(e,-7.2,t,-3,.8,`#7a9a78`),c2(e,3.4,t,-3.2,.8,`#7a9a78`),v2(e,-3.4,t,.6,.3)},dragon(e){g2(e,2,2,`wiese`);let t=$,n=`fels`,r=`felsDunkel`;r3(e,n,-1.6,t,-2.4,5.6,5,4.6,26),r3(e,r,3.6,t,-3.6,3.4,3.4,3,20),r3(e,`felsWarm`,-5.2,t,1.2,2.2,1.9,2.1,16),r3(e,n,5.8,t,1.2,1.6,1.3,1.5,14);for(let r=0;r<16;r++){let i=e.rnd()*E4,a=5.4+e.rnd()*1.8;e.kugel(r%2?n:`felsWarm`,Math.sin(i)*a,t,Math.cos(i)*a,.2+e.rnd()*.35,1.2,.8,1,7)}e.at([3.3,t,-.95],.35,()=>{e.prisma(r,e.umriss(3,2.8,1),-.8,.35,{loch:e.umriss(2.2,2.3,1)}),e.prisma(`schwarz`,e.umriss(2.2,2.3,1),0,.02,{mantel:!1}),e.box(a3(`#ff9a4a`,.32),0,.02,.06,1.6,.12,.06,!0)});let i=`schuppen`,a=`schuppenHell`,o=t+4.75,s=Q(`schuppen`,`#a5553a`,{r:.62}),c=Q(`holz`,`#d9cba6`,{r:.35});e.at([-1.6,o,-2.2],.25,()=>{e.rohr(i,[[0,.75,-2.2],[0,1,-.9],[0,1.15,.6],[0,1.1,1.7]],e=>.55+.62*Math.sin(Math.PI*(.12+.78*e)),18,14,.94),e.rohr(a,[[0,.45,-1.6],[0,.45,0],[0,.6,1.6]],e=>.4+.42*Math.sin(Math.PI*(.15+.7*e)),12,9,.9);let t=[[0,1.2,1.2],[0,1.9,2.4],[.15,3.3,2.75],[.3,4.5,2.5],[.35,5.2,2.9]];e.rohr(i,t,e=>.8-.46*e,14,18),e.rohr(a,t.map(([e,t,n],r)=>[e,t-.1,n+(r<4?.16:.05)]),e=>.62-.36*e,10,16),e.at([.35,5.35,3.05],[.12,.25,0],()=>{e.kugel(i,0,0,0,.5,.85,.82,1.15,16),e.rohr(i,[[0,.02,.2],[0,-.05,.85],[0,-.1,1.35]],e=>.36-.13*e,12,7,.78),e.rohr(a,[[0,-.26,.1],[0,-.38,.7],[0,-.4,1.2]],e=>.25-.1*e,10,6,.5);for(let t of[-1,1]){e.kugel(a3(`#ffc23a`,.42),t*.33,.16,.34,.1,.7,1,1.1,10),e.box(`schwarz`,t*.395,.1,.36,.03,.14,.03,!0),e.rohr(i,[[t*.22,.33,.05],[t*.34,.31,.35],[t*.28,.2,.62]],.07,6,5),e.rohr(c,[[t*.24,.3,-.25],[t*.4,.72,-.75],[t*.42,.85,-1.35]],e=>.12*(1-e)+.012,8,9),e.rohr(c,[[t*.4,0,-.2],[t*.62,.05,-.55],[t*.68,.18,-.85]],e=>.07*(1-e)+.01,6,6),e.kugel(`schwarz`,t*.12,.08,1.52,.04,1,.7,1,6);for(let n=0;n<5;n++)e.at([t*(.2-n*.008),-.24,.5+n*.18],[Math.PI,0,0],()=>e.zyl(`weiss`,0,0,0,.03,.002,.1,5))}}),e.rohr(i,[[0,.8,-1.9],[.5,.5,-3.3],[2,-.2,-4],[3.7,-.9,-3.2],[4.7,-1.3,-1.6],[4.6,-1.5,-.2]],e=>.62*(1-e)**.9+.05,12,26),e.at([4.55,-1.5,.1],[0,.2,0],()=>e.prisma(s,[[-.4,0],[0,-.12],[.4,0],[0,.12]],-.5,.4));for(let t=0;t<24;t++){let n=t/23,r=-2.2+n*4;e.at([0,1.55+.62*Math.sin(Math.PI*(.12+.76*n)),r],[-.35,0,0],()=>e.prisma(c,[[-.05,-.1],[.05,-.1],[0,.34]],-.13,.13))}for(let t=0;t<12;t++){let n=t/11;e.at([.3*n,1.9+3.5*n,1.75+.32*Math.sin(n*5)+(n>.8?.5*(n-.8)*5:0)],[-.9-.4*n,0,0],()=>e.prisma(c,[[-.04,-.1],[.04,-.1],[0,.34-.12*n]],-.1,.1))}for(let t of[-1,1]){e.rohr(i,[[t*.75,1,1.15],[t*1.3,.55,1.5],[t*1.25,0,1.5],[t*1.3,-.1,2.15]],e=>.38-.18*e,10,9),e.rohr(i,[[t*.7,.8,-1.2],[t*1.45,1.05,-.7],[t*1.5,.2,-1.4],[t*1.55,-.1,-.6]],e=>.52-.3*e,10,10);for(let n of[2.2,-.5])for(let r of[-.18,0,.18])e.rohr(c,[[t*1.35+r,-.05,n],[t*1.38+r*1.3,-.02,n+.25],[t*1.38+r*1.4,-.16,n+.42]],e=>.07*(1-e)+.012,5,4);let n=[t*.6,1.9,.9],r=[t*2.3,4.6,.3],a=[[t*5.6,5.4,-.9],[t*5.7,3.4,-2.2],[t*4.4,2.1,-3],[t*2.6,1.6,-3.1]],o=[t*.55,1.6,-1.5];e.rohr(i,[n,[t*1.3,3.4,.9],r],e=>.26-.1*e,8,8);for(let t of a)e.rohr(i,[r,[(r[0]+t[0])/2,(r[1]+t[1])/2+.35,(r[2]+t[2])/2],t],e=>.13*(1-e)+.02,6,7);let l=[r,...a,o],u=(t,n,r)=>{let i=(e,i)=>{let a=1-e-i,o=.55*Math.sin(Math.PI*Math.min(1,e+i))*4*(e*i)/Math.max(.05,(e+i)**2);return[t[0]*a+n[0]*e+r[0]*i,t[1]*a+n[1]*e+r[1]*i-o*.5,t[2]*a+n[2]*e+r[2]*i+o*.5]};for(let t=0;t<5;t++)for(let n=0;n<5-t;n++){let r=i(t/5,n/5),a=i((t+1)/5,n/5),o=i(t/5,(n+1)/5);if(e.quad(s,r,a,o,r),e.quad(s,r,o,a,r),t+n<4){let r=i((t+1)/5,(n+1)/5);e.quad(s,a,r,o,a),e.quad(s,a,o,r,a)}}};for(let e=1;e<l.length-1;e++)u(r,l[e],l[e+1]);u(r,o,n),e.kugel(c,r[0],r[1]+.1,r[2]+.1,.14,1,2,1,7)}});for(let[n,r,i]of[[5.6,4.4,`#d8a840`],[6.2,5.2,`#c9583f`],[5,5.4,`#4f8fb0`]])e.kugel(Q(`schuppen`,i),n,t+.42,r,.42,.85,1.2,.85,14);e.dreh(`kies`,5.6,5,[[1.5,t],[1.35,t+.2],[.9,t+.14],[0,t+.1]],16);for(let n=0;n<60;n++)e.kugel(`gold`,1.9+(e.rnd()-.5)*2,t+e.rnd()*.22,1.6+(e.rnd()-.5)*1.2,.09,1.3,.4,1.3,6);a2(e,-6.4,t,-5.8,7,i2[2],.85,.9),s2(e,6.6,t,-6.4,6,.7),c2(e,-3.4,t,5.2,.9),c2(e,.4,t,6.4,.7,`#9aa650`,.4),c2(e,-6.6,t,5.6,.8);for(let n=0;n<16;n++){let r=n*2.4;e.blatt([-1.6+Math.sin(r)*4.4,t+1.7+n%3*.6,-2.4+Math.cos(r)*3.7],.7,[Math.sin(r),.7,Math.cos(r)],n%2,`#7f9048`,.02)}},observatory(e){g2(e,2,2);let t=$,n=`glattstein`;e.dreh(`steinGrau`,0,-.6,[[6.6,t],[6.6,t+.4],[6.2,t+.45],[6.2,t+.9]],40);let r=t+.9;e.dreh(`steinHell`,0,-.6,[[4.7,r],[4.7,r+5.6],[5.1,r+5.8],[5.1,r+6.2],[4.3,r+6.2],[4.3,r+8]],44),r4(14,4.7,(t,n,i,a)=>e.at([t,r,-.6+n],i,()=>{a&&e.fenster(0,1.1,1.05,2.8,{cols:2,rows:5,bogen:1,licht:a%3==0})})),r4(14,4.86,(t,i)=>e.saeule(n,t,r,-.6+i,.24,5.6,12),Math.PI/14),e.dreh(`messing`,0,-.6,[[4.32,r+7.6],[4.5,r+7.7],[4.5,r+8],[4.2,r+8.1]],44);let i=r+8,a=Q(`zink`,`#7f9aa0`,{r:.45,m:.5});e.at([0,0,-.6],.55,()=>{let t=Array.from({length:13},(e,t)=>[4.35*Math.cos(t/12*(Math.PI/2)),i+4.35*Math.sin(t/12*(Math.PI/2))]);e.dreh(a,0,0,t,38,{von:.19,bis:E4-.19}),e.dreh(`schwarz`,0,0,t.map(([e,t])=>[e*.93,i+(t-i)*.93]),24);for(let t of[-1,1])e.rohr(`messing`,Array.from({length:9},(e,n)=>{let r=n/8*1.5,a=4.3999999999999995*Math.cos(r);return[Math.sin(t*.19)*a+t*.04,i+4.3999999999999995*Math.sin(r),Math.cos(.19)*a]}),.09,6,14);r4(14,1,(t,n,r)=>{r>.3&&r<E4-.3&&e.rohr(a,Array.from({length:7},(e,t)=>{let n=t/6*1.45,a=4.369999999999999*Math.cos(n);return[Math.sin(r)*a,i+4.369999999999999*Math.sin(n),Math.cos(r)*a]}),.05,4,8)}),e.at([0,i+1.4,.6],[Math.PI/2-.75,0,0],()=>{e.dreh(`messing`,0,0,[[.38,-.5],[.4,1.8],[.46,1.85],[.46,2.1],[.5,2.1],[.5,4.1],[.58,4.2],[.58,4.5],[.5,4.5]],20),e.dreh(`glas`,0,0,[[.5,4.42],[0,4.46]],20)})});for(let r=0;r<6;r++)e.box(n,0,t,5.700000000000001+r*.3,4.4,.9-r*.15,.32);e.box(n,0,t,4.700000000000001,4.4,.9,2.1);for(let t of[-1.75,-.75,.75,1.75])e.saeule(n,t,r,5.4,.21,3.9,12);e.box(n,0,r+3.9,4.800000000000001,4.5,.55,2,!0),e.prisma(n,[[-2.45,r+4.45],[2.45,r+4.45],[0,r+5.8]],3.900000000000001,5.9),t3(e,0,r+4.98,5.94,.34),e.at([0,r,4.12],0,()=>{e.box(`holzDunkel`,0,0,.05,1.6,3,.12);for(let t of[-.4,.4])e.box(`messing`,t,.3,.12,.6,2.3,.03)});for(let r of[-1,1])e.at([r*6,0,5.6],0,()=>{e.dreh(n,0,0,[[.8,t],[.8,t+.3],[.35,t+.4],[.28,t+1.4],[.5,t+1.5]],14);for(let[n,r]of[[Math.PI/2,0],[.4,.3],[1.1,.7]])e.ring(`messing`,0,t+2.2,0,.72,.035,[n,0,r],E4,28,5);e.kugel(`gold`,0,t+2.2,0,.18)}),a2(e,r*6.4,t,-6,6.4,i2[0],.85,.8),u2(e,r*5.4,t,7.4,4,.7,.45),s2(e,r*7,t,1.4,4.8,.55);e.box(`kies`,0,t,7.1,2,.05,1.6)},castle(e){g2(e,3,3);let t=`stein`,n=$,r=`fels`;r3(e,r,0,n-.6,-2,11,3.6,9.4,40),r3(e,`felsWarm`,-7.4,n-.3,4.4,3.4,2,2.8,16),r3(e,r,7.4,n-.3,4.8,3.2,1.8,2.7,16);let i=n+2.6,a=[[-8.4,2.8],[-9,-4],[-6,-9.2],[6,-9.2],[9,-4],[8.4,2.8]],o=(t,n)=>{let r=Math.hypot(n[0]-t[0],n[1]-t[1]);e.at([(t[0]+n[0])/2,i-2.6,(t[1]+n[1])/2],Math.atan2(-(n[1]-t[1]),n[0]-t[0]),()=>{e.box(`steinGrau`,0,0,0,r,7,1.1);let t=Math.round(+r);for(let n of[-1,1])for(let i=0;i<t;i++)e.box(`steinGrau`,-r/2+(i+.5)*r/t,7,n*.4,.52,.65,.3)})};for(let e=0;e<5;e++)o(a[e],a[e+1]);o([-8.4,2.8],[-2.4,5]),o([2.4,5],[8.4,2.8]),a.forEach(([n,r],a)=>S4(e,{x:n,z:r,y:i-2.8,r:1.5,h:10+a%3*1.6,s:t,dach:e3,dh:5,reihen:[4.4,7],n:4,von:a,fw:.45,fh:1.3,licht:a%2==0}));for(let r of[-1,1])S4(e,{x:r*2.3,z:5.4,y:n-.3,r:1.3,h:11,s:t,dach:e3,dh:4.6,reihen:[5,8],n:3,von:0,fw:.45,fh:1.3,licht:!0});e.at([0,n,5.2],0,()=>{e.prisma(t,[[-1.6,0],[1.6,0],[1.6,9],[-1.6,9]],-1,.6,{loch:[[-1.1,1.61],[1.1,1.61],...e.umriss(2.2,5,1).slice(2)]});for(let t=0;t<7;t++)e.box(`eisen`,-.93+t*.31,3.2,.1,.07,1.9,.07,!0);e.fenster(0,6.2,.9,1.7,{cols:2,rows:4,bogen:1.6,licht:!0}),e.zinnen(t,0,9,-.2,3,1.6,.4,.6,.3)}),e.at([0,0,0],0,()=>{for(let t=0;t<10;t++){let r=5.8+6.1000000000000005*t/10,i=1.6*(1-t/10)**1.2;e.box(`pflaster`,0,n,r+.32,2.6,i+.04,.64)}for(let t of[-1,1])e.haut(`steinGrau`,[[5.8,2.5],[8,1.9],[11.9,.75]].map(([e,r])=>[[1.65,-.2],[1.65,r],[1.3,r],[1.3,-.2]].map(([r,i])=>[t*r,n+i,e])).map(e=>t>0?e:[...e].reverse()),{hart:.4})});let s={x:0,z:-2.6,w:9.4,d:6};e.box(t,0,i-1,-2.6,9.4,10,6);for(let t=0;t<4;t++)e.seite(s,t,i,()=>{let n=t%2?[-1.7,0,1.7]:[-3.4,-1.7,0,1.7,3.4];e.reihe(n,[1],.85,2.7,{cols:2,rows:5,bogen:1.6,licht:!0}),e.reihe(n,[5.2],.75,1.9,{cols:2,rows:4,bogen:1.6});for(let n of t%2?[-2.55,-.85,.85,2.55]:[-4.3,-2.55,-.85,.85,2.55,4.3])e.box(`glattstein`,n,-1,.2,.3,7.4,.5),e.box(`glattstein`,n,6.4,.12,.22,2.4,.3)});e.gesims(`glattstein`,0,i+9,-2.6,9.4,6,.4,.3),e.sattel(e3,0,i+9.4,-2.6,9.4,6,4.4,t,.2);for(let n of[-3,0,3])e.box(t,n,i+9.4,0,1.3,1.9,1.2),e.at([n,i+9.5,.62],0,()=>e.fenster(0,.3,.6,1.1,{cols:2,rows:2,bogen:1.6,licht:!0,sturz:null})),e.at([n,i+11.3,-.3],Math.PI/2,()=>e.sattel(e3,0,0,0,2,1.3,1.4,t,.12));let c=(n,r,a,o,s,c=5)=>S4(e,{x:n,z:r,y:i-1,r:a,h:o,s:t,dach:e3,dh:s,reihen:Array.from({length:Math.floor((o-4)/4)},(e,t)=>3+t*4),n:c,von:n,fw:.5,fh:1.6,licht:!0});c(-4.7,.4,1.35,15,6),c(4.7,.4,1.35,17.5,6.4),c(-4.8,-5.6,1.6,21,7),c(4.9,-5.6,1.45,19,6.6);let l=i-1;e.box(t,0,l,-6.4,4.8,26,4.8);for(let t=0;t<4;t++)e.seite({x:0,z:-6.4,w:4.8,d:4.8},t,l,()=>{for(let t of[12,16.4,20.8])e.reihe([-1.1,1.1],[t],.75,2.4,{cols:2,rows:5,bogen:1.6,licht:t>16});for(let t of[-2.2,2.2])e.box(`glattstein`,t,0,.12,.45,26,.3);for(let t of[11,15.4,19.8])e.box(`glattstein`,0,t,.06,4.9,.22,.2,!0)});e.gesims(`glattstein`,0,l+26,-6.4,4.8,4.8,.5,.4),e.zinnen(t,0,l+26.5,-6.4,5.6,5.6,.5,.8,.35);for(let t of[-1,1])for(let n of[-1,1])e.dreh(`glattstein`,t*2.5,-6.4+n*2.5,[[.1,l+22.4],[.75,l+24],[.75,l+28.4],[.9,l+28.7]],12),n4(e,e3,t*2.5,l+28.7,-6.4+n*2.5,.85,3.8,12);e.dreh(t,0,-6.4,[[1.9,l+26.5],[1.9,l+31],[2.2,l+31.4]],20),r4(6,1.88,(t,n,r)=>e.at([t,l+27.6,-6.4+n],r,()=>e.fenster(0,0,.7,2,{cols:2,rows:4,bogen:1.6,licht:!0}))),n4(e,e3,0,l+31.4,-6.4,2.15,9,24),e.fahne(0,l+40.4,-6.4,3,`blau`);for(let[t,r,i]of[[-10,9.6,7],[10,9.8,7.6],[-10.4,-10.2,8],[10.4,-10.4,7.4]])a2(e,t,n,r,i,i2[+(t>0)],.9,.9);for(let[t,r]of[[-4.4,9.2],[4.4,9.4],[-6.6,8],[6.6,8.4]])s2(e,t,n,r,5,.6);for(let t of[-1,1])_2(e,t*2.2,n,11.4,3.8),c2(e,t*3.6,n,7.2,.9),l2(e,t*5,n,11,4,.9,[`#ffffff`,`#cdb9ff`],5)}},c3=Math.PI*2,l3=e=>e<2?0:Math.ceil((e-1)/2);function u3(e,t,n,r){let i=Math.hypot(n[0]-t[0],n[2]-t[2]),a=Math.max(6,Math.round(i/.75)),o=e=>[t[0]+(n[0]-t[0])*e,t[1]+(n[1]-t[1])*e-r*4*e*(1-e),t[2]+(n[2]-t[2])*e];e.rohr(`eisen`,Array.from({length:7},(e,t)=>o(t/6)),.025,4,12);for(let t=1;t<a;t++){let[n,r,i]=o(t/a);e.kugel(`licht`,n,r-.13,i,.1,1,1.15,1,6)}}var d3={...x2,...e4,...T4,...s3},f3={house:3,row:2,cottage:2,tree:3},p3=new Map;function m3(e,t,n=!1){let r=n?`${e}~`:e,i=p3.get(r);if(!i){let e=new t2(5,n);t(e),(i=e.fertig()).fest.computeBoundingSphere(),i.laub?.computeBoundingSphere(),p3.set(r,i)}return i}var h3=(e,t=0,n=!1)=>m3(`${e}#${t}`,e===`road`?e=>function(e,t){e.box(`asphalt`,0,-.2,0,8,.25,8);let n=[1,2,4,8].filter(e=>t&e).length;for(let t of[-1,1])for(let n of[-1,1])e.box(`platten`,t*3.43,0,n*3.43,1.14,$,1.14),e.box(`bord`,t*2.7800000000000002,0,n*3.35,.16,.18200000000000002,1.3),e.box(`bord`,t*3.35,0,n*2.7800000000000002,1.3,.18200000000000002,.16);m2.forEach(([r,i],a)=>e.at([0,0,0],(e=>[Math.PI,Math.PI/2,0,-Math.PI/2][e])(a),()=>{if(!(t&1<<a))e.box(`platten`,0,0,3.43,p2*2,$,1.14),e.box(`bord`,0,0,2.7800000000000002,p2*2,.18200000000000002,.16);else{if(n>2)for(let t=0;t<7;t++)e.box(`strich`,-2.2+t*.73,f2,3.35,.4,.006,1.15);else e.box(`strich`,0,f2,2.9,.12,.006,1.5);if(n<=2)for(let t of[-1,1])e.box(`gelb`,t*2.4400000000000004,f2,3.35,.07,.006,1.3)}})),(t===5||t===10)&&e.at([0,0,0],t===10?Math.PI/2:0,()=>{e.box(`strich`,0,f2,0,.12,.006,1.6);for(let t of[-1,1])e.box(`gelb`,t*2.4400000000000004,f2,0,.07,.006,5.4);e.at([1.1,f2,1.4],0,()=>e.dreh(Q(`beton`,`#55534f`),0,0,[[.34,0],[.34,.012],[0,.012]],14)),e.box(Q(`glatt`,`#2a2a2b`),2.58,f2,-1.6,.24,.01,.5)})}(e,t):e===`rail`?e=>function(e,t){e.box(`schotter`,0,-.2,0,8,.28,8);let n=[[0,-4],[4,0],[0,4],[-4,0]].filter((e,n)=>t&1<<n),r=n.length>1?n:n.length?[n[0],[-n[0][0],-n[0][1]]]:[[-4,0],[4,0]],i=r.length===2?[r]:r.length===3?[[r[0],r[1]],[r[1],r[2]],[r[0],r[2]]]:[[r[0],r[2]],[r[1],r[3]]];for(let[t,n]of i){let r=e=>[(1-e)**2*t[0]+e*e*n[0],(1-e)**2*t[1]+e*e*n[1]];for(let t=0;t<12;t++){let[n,i]=r((t+.5)/12),[a,o]=r(t/12),[s,c]=r((t+1)/12),l=Math.hypot(s-a,c-o);e.at([n,.06,i],Math.atan2(s-a,c-o),()=>{e.box(`schwelle`,0,0,0,2.7,.13,.26);for(let t of[-.76,.76])e.box(`stahl`,t,.13,0,.13,.03,l+.06),e.box(Q(`glatt`,`#6b4a35`,{r:.8}),t,.16,0,.05,.07,l+.06),e.box(`chrom`,t,.22,0,.075,.03,l+.06)})}}}(e,t):e[0]===`+`?n=>{let[r,i]=e.slice(1).split(`x`).map(Number);(function(e,t,n,r){let i=t*4-.5,a=n*4-.42,o=r>=4,s=r>=3?5.6:4.3,c=o?`gold`:`eisen`;for(let t of[-1,1])d2(e,t*(i-.75),.12,a,`pfanne`,.95),e.grob||l2(e,t*(i-.75),.72,a,.75,.75,[`#ff8fb4`,`#ffffff`,`#ffd24a`],11);if(r<2)return;let l=t=>{for(let n of[-1,1])e.zyl(c,n*i,.12,t,.17,.13,.4,8),e.zyl(c,n*i,.52,t,.07,.055,s-.4,8),e.kugel(`gold`,n*i,.12+s,t,.13,1,1,1,8)};if(l(a),u3(e,[-i,.12+s-.35,a],[i,.12+s-.35,a],.75),r>=3)for(let t of[-1,1])e.fahne(t*i,.12+s,a,2.1,t<0?`rot`:`blau`);if(r>=4){l(-a);for(let t of[-1,1])u3(e,[t*i,.12+s-.35,a],[t*i,.12+s-.35,-a],.9)}r>=5&&(e.rohr(`gold`,[[-i,.12+s,a],[-i*.5,.12+s+1.5,a],[0,.12+s+2,a],[i*.5,.12+s+1.5,a],[i,.12+s,a]],.075,6,18),function(e,t,n,r,i){e.prisma(`gold`,Array.from({length:10},(e,r)=>{let a=r/10*c3,o=r%2?i*.44:i;return[t+Math.sin(a)*o,n+Math.cos(a)*o]}).reverse(),r-.12,r+.12)}(e,0,.12+s+2.9,a,1.05))})(n,r,i,t)}:e===`train`?y4.engine:y4[e]??(n=>(d3[e]??(e=>e.box(`putz`,0,0,0,7,6,7)))(n,t)),n),g3=(e,t)=>`+${e}x${t}`,_3=e=>m3(`w:${e}`,y4[e]).fest,v3=e=>m3(`p:${e}`,t=>function(e,t){let n=o.get(t),r=n.look,i=!n.good,a=r.kind;if(a===`owl`){(function(e,t,n){let r=Q(`rinde`,l4[t.skin]??`#c9b08c`,{r:.5}),i=Q(`putz`,`#e9dfca`);a4(e,r,[[.12,.12,.13],[.3,.24,.22],[.65,.27,.24],[.95,.22,.2],[1.08,.2,.19],[1.25,.22,.2],[1.38,.17,.16],[1.44,.06,.06]],16),e.kugel(i,0,.62,.09,.2,.9,1.7,.85,12);for(let t of[-1,1]){e.kugel(r,t*.25,.68,-.03,.13,.4,2.6,1.2,10),e.kugel(i,t*.085,1.22,.14,.09,1,1,.5,12),e.kugel(n?`rot`:`gelb`,t*.085,1.22,.175,.045,1,1,.5,10),e.kugel(`schwarz`,t*.085,1.22,.195,.025,1,1,.4,8),e.at([t*.13,1.38,.02],[0,0,-t*.5],()=>e.zyl(r,0,0,0,.045,.003,.14,6));for(let n of[-.05,0,.05])e.rohr(`gelb`,[[t*.1,.1,.02],[t*.1+n,.02,.1],[t*.1+n*1.4,.015,.17]],.014,5,3)}e.at([0,1.15,.19],[1.9,0,0],()=>e.zyl(`gelb`,0,0,0,.03,.002,.08,6)),a4(e,u4(t.top),[[1,.232,.212],[1.08,.225,.212]],16)})(e,r,i),m4(e,{...r,extra:``},i),e.at([0,-.36,0],0,()=>f4(e,r.hat,r.hatColor));return}if(a===`dragon`){{let t=Q(`schuppen`,l4[r.skin]??`#3f7f6a`);a4(e,t,[[.35,.12,.14],[.55,.22,.22],[.85,.2,.2,0,.02],[1.1,.13,.13,0,.05],[1.3,.09,.09,0,.08],[1.42,.09,.1,0,.12]],12),e.kugel(Q(`schuppen`,`#d9c48e`),0,.75,.13,.15,.9,1.8,.75,10),e.kugel(t,0,1.47,.16,.11,.9,.8,1.2,12),e.kugel(t,0,1.44,.3,.07,.9,.7,1.5,10),e.rohr(t,[[0,.5,-.15],[0,.25,-.5],[.15,.1,-.85],[.4,.14,-1]],e=>.13*(1-e)+.012,8,9);for(let n of[-1,1]){e.glied=n<0?1:2,e.rohr(t,[[n*.15,.55,0],[n*.18,.3,.08],[n*.17,.06,.02],[n*.17,.04,.17]],e=>.1-.05*e,7,6),e.glied=0,e.rohr(t,[[n*.16,1,.08],[n*.24,.85,.2],[n*.17,.8,.32]],.035,6,4),e.kugel(`gelb`,n*.07,1.51,.23,.02,1,1,.8,7),e.rohr(Q(`holz`,`#d8c8a0`),[[n*.05,1.54,.1],[n*.08,1.64,.02],[n*.09,1.7,-.08]],e=>.02*(1-e)+.003,6,4);let r=[[n*.14,1.05,-.1],[n*.45,1.45,-.25],[n*.85,1.35,-.4],[n*.7,1,-.35],[n*.5,.85,-.3],[n*.2,.75,-.15]],i=Q(`schuppen`,`#c98a5a`,{r:.7});for(let t=1;t<5;t++)e.quad(i,r[0],r[t],r[t+1],r[0]),e.quad(i,r[0],r[t+1],r[t],r[0]);e.rohr(t,[r[0],r[1],r[2]],.02,5,4)}}return}if(a===`ghost`){let t=Q(`putz`,i?`#6f6a86`:`#f2f5fa`,{g:.12});a4(e,t,[[.12,.3,.26],[.2,.26,.22],[.7,.2,.17],[1.15,.21,.16],[1.4,.2,.13],[1.5,.09,.09],[1.56,.09,.095],[1.68,.115,.12],[1.79,.08,.085],[1.82,.02,.02]],18);for(let n of[-1,1])e.kugel(`schwarz`,n*.042,1.68,.108,.02,1,1.4,.5,8),e.rohr(t,[[n*.18,1.38,0],[n*.3,1.15,.12],[n*.26,.95,.26]],e=>.06-.02*e,8,5);f4(e,r.hat,r.hatColor);return}let s=a===`human`,c=a===`robot`,l=a===`golem`,u=s?Q(`glatt`,c4[r.skin]??`#dfaa82`,{r:.34}):c?Q(`stahl`,l4[r.skin]??`#9aa2aa`,{r:.36}):l?Q(`fels`,l4[r.skin]??`#8a857c`):Q(a===`frog`?`putz`:`rinde`,l4[r.skin]??`#8a7560`,{r:a===`frog`?.2:.5}),d=a===`bear`||l?1.3:1,f=l?u:u4(r.top),p=l?u:u4(r.legs,.48),m=Q(`glatt`,`#2b211b`,{r:.3});for(let t of[-1,1])e.glied=t<0?1:2,a4(e,p,[[.07,.046,.052,t*.095],[.3,.058,.066,t*.095,-.006],[.48,.06,.066,t*.093],[.72,.078,.086,t*.088],[.9,.08,.092,t*.08]],9),e.kugel(c||l?u:m,t*.1,.045,.045,.055,.9,.85,2.1,9);for(let t of[-1,1])e.glied=t<0?3:4,e.rohr(f,[[t*.165*d,1.41,0],[t*.225*d,1.28,-.005],[t*.245*d,1.12,0],[t*.255*d,.93,.045]],e=>(.062-.024*e)*d,8,6),e.kugel(f,t*.168*d,1.392,0,.066*d,1,1,1,9),e.kugel(u,t*.257*d,.875,.06,.04,.75,1.25,1,7);if(e.glied=0,a4(e,f,[[.84,.172,.118],[.86,.176,.124],[.98,.166,.12],[1.09,.15,.108],[1.24,.174,.122],[1.35,.186,.112],[1.42,.17,.094],[1.465,.1,.08],[1.5,.066,.064]].map(([e,t,n])=>[e,t*d,n*d]),14),!r.robe&&!l&&!c&&![`apron`,`scarf`].includes(r.extra)&&r.top!==`white`&&r.top!==`cream`){let t=Q(`glatt`,r.top===`black`||i?`#8c2a2a`:`#eee9de`,{r:.44});e.haut(t,[[.99,.03,.128],[1.1,.035,.12],[1.24,.05,.131],[1.36,.06,.12],[1.455,.05,.09]].map(([e,t,n])=>[[-t*d,e,n*d-.012],[0,e,n*d+.004],[t*d,e,n*d-.012]]),{zu:!1});for(let t of[-1,1])e.at([t*.055,1.44,.085],[-.5,t*.35,t*.5],()=>e.box(f,0,-.06,0,.05,.12,.012,!0))}if(r.robe){let t=Q(`glatt`,`#232c44`,{r:.52}),n=u4(r.robe);a4(e,n,[[.1,.262,.222],[.17,.252,.21]],18),a4(e,t,[[.17,.25,.208],[.55,.215,.165],[.95,.185,.138],[1.25,.19,.134],[1.38,.2,.122],[1.46,.145,.095],[1.5,.08,.075]],18),e.box(n,0,.3,.17,.05,1.05,.05,!0)}if(s){let t=e;a4(t,u,[[1.525,.03,.035,0,.022],[1.545,.058,.066,0,.012],[1.6,.083,.094],[1.68,.096,.108],[1.75,.092,.105,0,-.005],[1.8,.055,.065,0,-.01]],14),a4(t,u,[[1.42,.062,.06],[1.56,.052,.054]],8),t.kugel(u,0,1.643,.105,.017,.85,1.5,1.1,6);for(let e of[-1,1])t.kugel(u,e*.096,1.655,-.005,.022,.4,1.3,.9,6),t.kugel(`weiss`,e*.036,1.678,.092,.014,1.2,.75,.6,6),t.kugel(`schwarz`,e*.036,1.678,.1,.0075,1,1,.5,5),t.at([e*.037,1.704,.098],[0,0,e*(i?.42:-.08)],()=>t.box(`rinde`,0,0,0,.034,.006,.01,!0));t.box(Q(`glatt`,`#9c5148`),0,1.592,.09,.042,.009,.012,!0)}else if(c){a4(e,u,[[1.48,.05,.05],[1.54,.05,.05],[1.55,.11,.1],[1.74,.115,.105],[1.79,.08,.07]],12,.5);for(let t of[-1,1])e.kugel(Q(`licht`,i?`#ff5a3a`:`#8fe0ff`),t*.045,1.67,.1,.022,1,1,.5,8);e.zyl(`stahl`,0,1.79,0,.008,.008,.1,5)}else if(l){e.kugel(u,0,1.64,.02,.15,1,.92,.95,8);for(let t of[-1,1])e.kugel(Q(`licht`,`#ffd27a`),t*.055,1.67,.145,.018,1,1,.5,6)}else if(a===`frog`){e.kugel(u,0,1.62,.02,.13,1.15,.75,1.05,14);for(let t of[-1,1])e.kugel(u,t*.075,1.72,.05,.045,1,1,1,9),e.kugel(`gelb`,t*.08,1.73,.08,.028,1,1,.8,8),e.kugel(`schwarz`,t*.082,1.73,.102,.014,1.5,.7,.6,6)}else{let t=e,n=u,[r,i]=p4[a]??[``,.05];t.kugel(n,0,1.66,0,.125,1.02,.98,1,14),a4(t,n,[[1.4,.075,.07],[1.58,.07,.07]],8),t.kugel(Q(`putz`,a===`bear`?`#c9b08c`:`#ece4d6`),0,1.625,.09+i*.4,.052,1,.8,1+i*7,9),t.kugel(`schwarz`,0,1.645,.105+i*1.35,.017,1.2,.8,.8,6);for(let e of[-1,1])t.kugel(`schwarz`,e*.05,1.69,.108,.015,1,1.1,.6,7),r===`spitz`&&t.at([e*.075,1.745,-.01],[0,0,-e*.3],()=>t.zyl(n,0,0,0,.045,.003,.12,6)),r===`rund`&&t.kugel(n,e*.095,1.765,-.01,.042,1,1,.6,8),r===`gross`&&t.kugel(n,e*.12,1.77,-.02,.075,1,1,.25,10),r===`lang`&&t.at([e*.05,1.76,-.03],[-.1,0,-e*.14],()=>t.kugel(n,0,.14,0,.036,1,4.2,.6,9))}s&&function(e,t,n,r){let i=(t=1)=>e.kugel(n,0,1.685,-.014,.121*t,1,1.12,1.12,12,-.25),a=(t,r=.1)=>a4(e,n,[[1.68-t,r*.72,.03,0,-.09],[1.6,r,.045,0,-.085],[1.7,r*1.05,.06,0,-.06]],8);if(t!==`none`){if(t!==`afro`&&i(r?.98:1.02),t===`short`&&a(.12,.085),t===`long`){a(.48,.13);for(let t of[-1,1])e.rohr(n,[[t*.09,1.74,.03],[t*.118,1.6,.02],[t*.125,1.4,.03],[t*.115,1.27,.05]],e=>.036-.014*e,6,5)}if(t===`bob`){a(.2,.118);for(let t of[-1,1])e.kugel(n,t*.1,1.61,-.01,.05,.7,1.7,1.3,8)}if(t===`bun`&&(a(.1,.085),e.kugel(n,0,r?1.62:1.83,r?-.15:-.05,.058,1,.9,1,9)),t===`braids`){a(.1,.09);for(let t of[-1,1])for(let r=0;r<6;r++)e.kugel(n,t*(.11+r*.006),1.56-r*.052,.01+r*.008,.031-r*.002,1,1.1,1,6)}if(t===`spiky`&&!r)for(let t=0;t<14;t++){let r=t*2.4,i=.03+.07*Math.sqrt(t/14);e.at([Math.sin(r)*i,1.79-i*.45,Math.cos(r)*i-.02],[Math.cos(r)*i*7,0,-Math.sin(r)*i*7],()=>e.zyl(n,0,0,0,.026,.001,.085,5))}if(t===`tuft`){for(let t of[-1,1])e.kugel(n,t*.108,1.67,-.03,.04,.8,1.2,1.2,7);r||e.kugel(n,0,1.83,.01,.04,1.4,.9,1.2,7)}if(t===`curls`||t===`afro`){let r=t===`afro`?.155:.12;t===`afro`&&e.kugel(n,0,1.73,-.03,.145,1.05,1,1,12);for(let i=0;i<34;i++){let a=1-i/34*(t===`afro`?1.35:1.7),o=i*2.4,s=Math.sqrt(Math.max(0,1-a*a)),c=Math.cos(o)*s;c>.45&&a<.45||e.kugel(n,Math.sin(o)*s*r,1.695+a*r*1.05,c*r-.02,t===`afro`?.045:.034,1,1,1,6)}}}}(e,r.hat===`headscarf`?`none`:r.hair,Q(`rinde`,s4[r.hairColor]??`#4a2f1e`,{r:.32}),![`none`,`goggles`,`starband`,`leaves`,`flower`].includes(r.hat)),r.hair===`none`&&s&&r.hat===`none`&&e.kugel(u,0,1.7,-.01,.1,1,1,1.05,10),f4(e,r.hat,r.hatColor),m4(e,r,i),[`cat`,`fox`,`mouse`].includes(a)&&e.rohr(u,[[0,.95,-.1],[.05,.7,-.32],[.12,.75,-.5],[.1,1,-.58]],e=>a===`fox`?.03+.07*Math.sin(e*3):.022,7,8)}(t,e)),y3=e=>(e-12+.5)*8,b3=e=>Math.floor(e/8+12),x3=e=>{let t=e;return()=>(t=t*16807%0x7fffffff)/0x7fffffff};function S3(e){let t=oy+150,n=oy/2-8+76,r=new vu(t,n,150,76);r.rotateX(-Math.PI/2),r.translate(0,0,e*(8+n/2));let i=r.attributes.position,a=r.attributes.uv,o=i.count,s=new Uint8Array(o*4),c=new Uint8Array(o*4);for(let e=0;e<o;e++){let t=i.getX(e),n=i.getZ(e),r=fy(t,n),o=Math.abs(t)>oy/2+1?Math.min(0,(Math.abs(n)-8)*.4-2.6):0,l=Math.min(1,Math.max(0,(r-2)/15)),u=Math.min(-.3-1.4*l**1.4-Math.max(0,r-17)*.11,o-.1)+.05*Math.sin(t*.9)*Math.sin(n*.8);i.setY(e,u),a.setXY(e,t,n);let d=Math.min(1,Math.max(0,(-u-1.35)/.35));s.set([vv.sand,128-d*74,0,0],e*4),c.set([232-d*74,210-d*76,168-d*66,0],e*4)}return r.setAttribute(`mat`,new ro(s,4)),r.setAttribute(`tint`,new ro(c,4,!0)),r.computeVertexNormals(),r}var C3=()=>{let e=document.createElement(`canvas`);e.width=64,e.height=128;let t=e.getContext(`2d`),n=t.createImageData(64,128),r=x3(3);for(let e=0;e<128;e++)for(let t=0;t<64;t++){let i=e/127,a=Math.abs(t/63-.5)*2,o=Math.exp(-(((a-.12-.72*i)/.1)**2))*.8+Math.exp(-((a/.16)**2))*(1-i);n.data.set([255,255,255,Math.min(255,o*(1-i)**1.2*(.55+.45*r())*255)],(e*64+t)*4)}return t.putImageData(n,0,0),new nl(e)},w3=[[0,-1],[1,0],[0,1],[-1,0]],T3=4,E3=(e,t)=>t*24+e;function e6(e,t){let n=new Set;for(let r of e)if(t(r.item))for(let[e,t]of i(r))n.add(E3(e,t));let r=new Map;for(let e of n){let t=e%24,i=Math.floor(e/24),a=0;w3.forEach(([e,r],o)=>{let s=t+e,c=i+r;s>=0&&c>=0&&s<24&&c<24&&n.has(E3(s,c))&&!(e&&fr(i))&&(a|=1<<o)}),r.set(e,a)}return r}var t6=(e,t,n=!1)=>{let r=[0,1,2,3].filter(r=>e&1<<r&&(n||r!==t));return r.length?r[Math.floor(Math.random()*r.length)]:t};function n6(e,t,n,r,i,a,o){let s=y3(e),c=y3(t),[l,u]=w3[n],[d,f]=w3[r],p=s-l*T3+u*a,m=c-u*T3-l*a,h=s+d*T3+f*a,g=c+f*T3-d*a,_=n!==r,v=(n+2)%4===r,y=_?v?s+l*T3:s+u*a+f*a:(p+h)/2,b=_?v?c+u*T3:c-l*a-d*a:(m+g)/2,x=1-i;return o.x=x*x*p+2*x*i*y+i*i*h,o.z=x*x*m+2*x*i*b+i*i*g,o.a=Math.atan2(2*x*(y-p)+2*i*(h-y),2*x*(b-m)+2*i*(g-b)),_?(Math.hypot(y-p,b-m)+Math.hypot(h-y,g-b))*.86:8}var r6=class{spot={x:0,z:0,a:0};c=0;i=1;o=1;t=0;len=8;wait=0;obj;id;speed;lane;rests;constructor(e,t,n,r,i){this.obj=e,this.id=t,this.speed=n,this.lane=r,this.rests=i}place(e,t){let n=[...e.keys()];this.c=t!==void 0&&e.has(t)?t:n[Math.floor(Math.random()*n.length)];let r=e.get(this.c);this.o=t6(r,1,!0),this.i=this.o,this.t=this.rests?Math.random():.5,this.step(e,0)}on(e){return e.has(this.c)}get walking(){return this.wait<=0}step(e,t){if(this.wait>0?this.wait-=t:e.get(this.c)&&(this.t+=t*this.speed/this.len),this.t>=1){let[t,n]=w3[this.o],r=this.c%24+t,i=Math.floor(this.c/24)+n;e.has(E3(r,i))&&e.get(this.c)&1<<this.o?this.c=E3(r,i):this.o=(this.o+2)%4,this.t=0,this.i=this.o;let a=(this.i+2)%4,o=t6(e.get(this.c)&~(1<<a),-1);this.o=o<0?a:o,this.rests&&Math.random()<.14&&(this.wait=1.5+Math.random()*3.5)}this.len=n6(this.c%24,Math.floor(this.c/24),this.i,this.o,Math.min(1,this.t),this.lane,this.spot)}},i6=class{pts=[];head;tail;s=0;dir=1;pause=0;cars;gaps;constructor(e,t,n,r){let i=n.get(r)??0,a=t6(i,1,!0),o=t6(i&~(1<<a),(a+2)%4,!0);this.cars=e,this.gaps=t,this.pts=this.arc(r,(o+2)%4,a),this.head={c:r,d:a},this.tail={c:r,d:o};let s=(t[t.length-1]+2)*2,c=!0;for(;this.pts.length<s&&c;)c=this.grow(n,!1)||this.grow(n,!0);this.cars.forEach((e,n)=>{e.visible=n===0||(t[n]+3)*2<this.pts.length}),this.s=this.pts.length-6,this.pose()}arc(e,t,n){let r=t===n?16:12;return Array.from({length:r},(i,a)=>{let o={x:0,z:0,a:0};return n6(e%24,Math.floor(e/24),t,n,(a+.5)/r,0,o),o})}grow(e,t){let n=t?this.head:this.tail,[r,i]=w3[n.d],a=E3(n.c%24+r,Math.floor(n.c/24)+i);if(!e.has(a)||!(e.get(n.c)&1<<n.d))return!1;let o=(n.d+2)%4,s=t6(e.get(a)&~(1<<o),-1),c=s<0?n.d:s;if(t)this.pts.push(...this.arc(a,n.d,c)),this.head={c:a,d:c};else{let e=this.arc(a,(c+2)%4,o);this.pts.unshift(...e),this.s+=e.length,this.tail={c:a,d:c}}return!0}step(e,t){if(this.pause>0){this.pause-=t;return}let n=this.cars.filter(e=>e.visible).length,r=(this.gaps[n-1]+3)*2;this.s+=this.dir*t*18,this.dir>0&&this.s>this.pts.length-7&&!this.grow(e,!0)&&(this.s=this.pts.length-7,this.dir=-1,this.pause=2.2),this.dir<0&&this.s-r<1&&!this.grow(e,!1)&&(this.s=r+1,this.dir=1,this.pause=2.2),this.pts.length>900&&this.trim(r),this.pose()}trim(e){let t=Math.floor(this.s-e-40);t>200&&this.dir>0&&(this.pts.splice(0,t),this.s-=t,this.tail={c:-1,d:0})}pose(){this.cars.forEach((e,t)=>{let n=this.pts[Math.max(0,Math.min(this.pts.length-1,Math.round(this.s-this.gaps[t]*2)))],r=this.pts[Math.max(0,Math.min(this.pts.length-1,Math.floor(this.s-this.gaps[t]*2)))],i=this.pts[Math.max(0,Math.min(this.pts.length-1,Math.ceil(this.s-this.gaps[t]*2)))],a=this.s-Math.floor(this.s);e.position.set(r.x+(i.x-r.x)*a,.02,r.z+(i.z-r.z)*a),e.rotation.y=n.a})}},a6=13.4,o6=11.6,s6=12,c6=1.12,l6=24,u6=105,d6=e=>e===`bus`||e===`taxi`||e===`train`,f6=class{onTap=()=>{};onGhost=()=>{};onPlace=()=>{};placeNow=-1;labels=new Map;tags=new Map;r;scene=new Ci;cam=new yf(40,1,2,3e3);ctl;kino;fest=ny();geht=ny(!1,!0);laub=function(){iy??=ry();let e=new nd({map:iy,roughness:.62,metalness:0,side:2,alphaTest:.3,alphaToCoverage:!0,envMapIntensity:.8});return e.onBeforeCompile=e=>{Object.assign(e.uniforms,wv),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 tint; varying vec3 vTon; varying vec3 vWelt; uniform float uZeit;`).replace(`#include <begin_vertex>`,`vec3 transformed=position; vTon=pow(tint.rgb,vec3(2.2)); { vec3 o=vec3(0.);
        #ifdef USE_INSTANCING
        o=instanceMatrix[3].xyz;
        #endif
        float w=tint.a,ph=o.x*.23+o.z*.19; transformed.x+=w*(.34*sin(uZeit*1.1+ph)+.10*sin(uZeit*3.1+position.y*2.+position.x*3.)); transformed.z+=w*(.24*cos(uZeit*.9+ph)+.10*sin(uZeit*2.7+position.z*3.)); transformed.y+=w*.08*sin(uZeit*2.3+position.x*2.+ph); }`).replace(`#include <project_vertex>`,`#include <project_vertex>
        vec4 wPos=vec4(transformed,1.);
        #ifdef USE_INSTANCING
        wPos=instanceMatrix*wPos;
        #endif
        vWelt=(modelMatrix*wPos).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vTon; varying vec3 vWelt; uniform sampler2D uOcc; uniform float uSpan; ${Ev}`).replace(`#include <map_fragment>`,`#include <map_fragment>
 diffuseColor.rgb*=vTon*1.25; diffuseColor.a=(diffuseColor.a-.42)/max(fwidth(diffuseColor.a),.0001)*.8+.5;`).replace(`#include <alphatest_fragment>`,`diffuseColor.a=clamp(diffuseColor.a,0.,1.); if(diffuseColor.a<.12) discard;`).replace(`#include <normal_fragment_begin>`,`vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
        { vec3 ls=normalize((viewMatrix*vec4(uSonne,0.)).xyz); float back=pow(max(dot(normalize(vViewPosition),-ls),0.),3.)*.8+.22; reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.1,1.15,.35)*back*max(0.,.35+.65*dot(normal,ls))*.9; }`).replace(`#include <aomap_fragment>`,`reflectedLight.indirectDiffuse*=1.-.4*texture2D(uOcc,vWelt.xz/uSpan+.5).r*exp(-max(vWelt.y,0.)*.16);`).replace(`#include <fog_fragment>`,`gl_FragColor.rgb=dunst(gl_FragColor.rgb,cameraPosition,vWelt);`)},e.customProgramCacheKey=()=>`laub`,e}();laubTiefe=(iy??=ry(),new rd({map:iy,alphaTest:.45,side:2,depthPacking:3201}));env;himmelWeg=null;bereit=!1;solid=new hi;life=new hi;marks=new hi;grid;schatten=new hi;schwaerme=[];schattenNeu=!0;fuss;unter;ghost=null;ghostMesh=new hi;ghostMat=ny(!0);pads=[];pick;city=null;born=new Map;roads=new Map;rails=new Map;walks=new Map;cars=new Map;walkers=new Map;trains=new Map;wheels=[];raf=0;last=0;clock=0;busyUntil=0;slow=0;ratio;goal=null;tilt=null;viewTilt=1.23;shift=.17;shiftGoal=.17;abort=new AbortController;ro;calm;dead=!1;selected=null;canvas;constructor(e,t){this.canvas=e,this.calm=t,this.ratio=Math.min(window.devicePixelRatio||1,2);let n=this.r=new f0({canvas:e,antialias:!1,powerPreference:`high-performance`});n.toneMapping=0,this.kino=new xy(n),n.shadowMap.enabled=!0,n.shadowMap.type=0,n.shadowMap.autoUpdate=!1,Tv(n);let r=this.scene;this.env=function(e,t,n,r){let i=function(){let e=new ed({side:1,depthWrite:!1,uniforms:{uHimmel:my},vertexShader:`varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec3 d; ${hy} void main(){ gl_FragColor=vec4(himmel(normalize(d),0.),1.); }`}),t=new ws(new yu(2400,48,24),e);return t.renderOrder=-3,t.frustumCulled=!1,t}(),a=function(){let e=new ed({uniforms:{t:wv.uZeit,uHimmel:my,uSonne:wv.uSonne,uOcc:wv.uOcc,S:{value:ly}},vertexShader:`varying vec3 p; void main(){ vec4 w=modelMatrix*vec4(position,1.); p=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`
    varying vec3 p; uniform float t; uniform vec3 S; uniform sampler2D uOcc; ${py} ${hy} ${Ev}
    float w(vec2 q,float k){ mat2 m=mat2(.8,.6,-.6,.8); float s=0.,a=.5; q.x+=t*.8; for(int i=0;i<5;i++){ s+=a*(1.-abs(2.*ns(q*.22)-1.)); q=m*q*1.9+vec2(t*(.5+.25*float(i)),-t*.3); a*=k; } return s; }
    void main(){ vec2 q=p.xz; vec3 vv=cameraPosition-p; float dist=length(vv); vec3 v=vv/dist; float far=smoothstep(40.,420.,dist);
      vec2 e=max(abs(q)-${dy.toFixed(1)},0.); float s=length(e)+2.6*sin(q.x*.07+q.y*.045)+1.7*sin(q.y*.11-q.x*.05); float river=step(length(e),.01);
      float k=mix(.46,.36,river),ep=.22+dist*.0016; float a=w(q,k),dx=w(q+vec2(ep,0.),k)-a,dz=w(q+vec2(0.,ep),k)-a; vec3 n=normalize(vec3(-dx/ep*.42,1.,-dz/ep*.42)*vec3(mix(1.,.13,far),1.,mix(1.,.13,far))); vec3 r=reflect(-v,n); r.y=abs(r.y)+.01; r=normalize(r);
      float tief=mix(smoothstep(${16 .toFixed(1)},${77 .toFixed(1)},s),1.,river);
      vec3 base=mix(vec3(.145,.36,.33),vec3(.010,.080,.125),pow(tief,.55)); base=mix(base,vec3(.045,.075,.055),river); base*=.80+.45*a;
      float fr=.02+.98*pow(1.-max(dot(v,n),0.),5.); vec3 sp=himmel(r,2.+2.*far);
      /* Im Fluss spiegeln sich Ufermauer und Häuser, nicht nur Himmel */
      if(river>.5){ vec2 h=normalize(r.xz); float D=(sign(h.y)*8.2-q.y)/(abs(h.y)<.02?.02*sign(h.y+1e-5):h.y); float y=clamp(D,0.,60.)*r.y/max(length(r.xz),.05); vec2 o=q+h*min(D+3.,60.); float hoch=1.8+13.*texture2D(uOcc,o/${oy.toFixed(1)}+.5).r; sp=mix(mix(vec3(.24,.20,.16),vec3(.33,.27,.21),ns(o*.6)),sp,smoothstep(hoch*.75,hoch*1.25,y)); }
      vec3 c=mix(base,sp,fr); float gl=pow(max(dot(r,S),0.),420.)*6.+pow(max(dot(r,S),0.),60.)*.30; c+=vec3(1.,.70,.38)*gl;
      float well=1.6*sin(t*.55+q.x*.04+q.y*.03),f=s-${17 .toFixed(1)}-well-1.2*a; float sch=ns(q*.9+t*.2)*.6+ns(q*2.7-t*.3)*.4; float foam=(1.-river)*(smoothstep(-2.2,-.2,f)*(1.-smoothstep(.2,2.4+2.*sch,f))*smoothstep(.25,.6,sch+.2)+.8*smoothstep(6.5,7.4,f)*(1.-smoothstep(7.6,9.8,f))*smoothstep(.45,.65,sch)); c=mix(c,vec3(.92,.90,.86),clamp(foam,0.,1.)*.9);
      gl_FragColor=vec4(mix(dunst(c,cameraPosition,p),himmel(normalize(vec3(-v.x,.012,-v.z)),2.),smoothstep(1300.,2350.,dist)),1.); }`}),t=new vu(4800,4800);t.rotateX(-Math.PI/2);let n=new ws(t,e);return n.position.y=-1.7,n.frustumCulled=!1,n}(),o=x3(77);e.add(i,a,function(e){let t=new ol(1,1,1);t.translate(0,.5,0);let n=[],r=(t,r,i,a,o)=>{let s=Math.sin(t)*r,c=-Math.cos(t)*r,l=.06+e()*.94,u=t+(e()-.5)*.9;n.push([s,c,i,o,a,u,l]),o>60&&l>.35&&n.push([s,c,i*.72,o*1.12,a*.72,u,l]),o>90&&l>.6&&n.push([s,c,i*.4,o*1.24,a*.4,u,l]),o>26&&n.push([s+(e()-.5)*i*.4,c,i*.3,o+3,a*.3,u,.05])};for(let t=0;t<150;t++){let n=-Math.PI*.72+t/150*Math.PI*1.05+e()*.02,i=Math.exp(-(((n+.62)/.3)**2))+.7*Math.exp(-(((n+1.5)/.16)**2))+.6*Math.exp(-(((n-.25)/.2)**2));r(n,1120+e()*420,20+e()*22,18+e()*16,14+e()*20+i*(26+e()*105))}for(let t=0;t<130;t++){let r=-Math.PI*.75+t/130*Math.PI*1.1;n.push([Math.sin(r)*1180,-Math.cos(r)*1180,92,2.6,420,r,.01],[Math.sin(r)*982,-Math.cos(r)*982,32,5+e()*5,8,r,.02])}let i=new Float32Array(n.length),a=new cc(t,new ed({uniforms:{uHimmel:my,uSonne:wv.uSonne,S:{value:uy}},vertexShader:`attribute float seed; varying float k; varying vec3 q,n,w; varying vec3 sz; void main(){ k=seed; q=position; sz=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz)); n=normalize(mat3(instanceMatrix)*(normal/sz)); vec4 a=modelMatrix*instanceMatrix*vec4(position,1.); w=a.xyz; gl_Position=projectionMatrix*viewMatrix*a; }`,fragmentShader:`
    varying float k; varying vec3 q,n,w,sz; uniform vec3 S; ${py} ${hy} ${Ev}
    void main(){ float y=q.y*sz.y; bool top=n.y>.5; float x=(abs(abs(q.x)-.5)<.001?q.z*sz.z:q.x*sz.x); vec3 c; vec3 v=normalize(w-cameraPosition);
      if(k<.015) c=vec3(.10,.13,.06); else if(k<.03) c=mix(vec3(.05,.09,.03),vec3(.12,.16,.06),ns(vec2(x*.3,y)));
      else { vec3 wand=k<.35?vec3(.52,.44,.36):k<.55?vec3(.60,.56,.50):k<.72?vec3(.40,.30,.25):vec3(.16,.20,.25); vec2 g=vec2(x/(k<.72?3.4:1.7),y/3.5),f=fract(g); vec2 a=fwidth(g); float fern=clamp(max(a.x,a.y)*1.2-.2,0.,1.); float gl=k<.72?smoothstep(.12,.2,f.x)*smoothstep(.95,.86,f.x)*smoothstep(.28,.36,f.y)*smoothstep(.95,.88,f.y):smoothstep(.03,.09,f.x)*smoothstep(.05,.12,f.y); gl=mix(gl,k<.72?.40:.86,fern); if(top) gl=0.;
        vec3 ref=himmel(normalize(vec3(reflect(v,n).x,max(reflect(v,n).y,.05),reflect(v,n).z)),3.); float an=step(.90,h1(floor(g)+k*91.))*(1.-fern); vec3 glas=ref*(.34+.26*h1(floor(vec2(g.x*.5,g.y))+k*37.)*(1.-fern)+.13*fern)+vec3(.012,.018,.026)+an*vec3(.9,.6,.3)*.5; c=wand*(max(dot(n,S),0.)*vec3(1.55,1.22,.86)+vec3(.24,.30,.40)); c=mix(c,glas,gl); gl_FragColor=vec4(dunst(c,cameraPosition,w),1.); return; }
      c*=max(dot(n,S),0.)*vec3(2.6,2.1,1.5)+vec3(.5,.6,.75); gl_FragColor=vec4(dunst(c,cameraPosition,w),1.); }`}),n.length),o=new q,s=new vn,c=new W(0,1,0);return n.forEach(([e,t,n,r,l,u,d],f)=>{a.setMatrixAt(f,o.compose(new W(e,-2,t),s.setFromAxisAngle(c,-u),new W(n,r,l))),i[f]=d}),t.setAttribute(`seed`,new ec(i,1)),a.frustumCulled=!1,a}(o));let s=oy/2,c=s+6,l=new q,u=new vn,d=new W(0,1,0),f=(n,r=!0)=>{let i=new ws(n,t);return i.receiveShadow=!0,i.castShadow=r,e.add(i),i},p=(i,a,o,s=e)=>{let c=m3(i,a);for(let[e,i]of[[c.fest,t],[c.laub,n]]){if(!e||!o.length)continue;let t=new cc(e,i,o.length);o.forEach(([e,n,r,i,a=1],o)=>t.setMatrixAt(o,l.compose(new W(e,n,r),u.setFromAxisAngle(d,i),new W(a,a,a)))),t.castShadow=t.receiveShadow=!0,i===n&&(t.customDepthMaterial=r),s.add(t)}},m=[],h=(e,t,n,r)=>{let i=i=>m3(`boden${i}${e}/${t}`,a=>a.quad(i?`gras`:`wiese`,[e,0,t+r],[e+n,0,t+r],[e+n,0,t],[e,0,t])).fest,a=i(!1);return{mesh:f(a,!1),eigen:i(!0),wild:a}};for(let e=0;e<9;e++){let t=-s+e%3*64,n=-s+Math.floor(e/3)*64;m.push(Math.floor(e/3)===1?[h(t,n,64,24),h(t,8,64,24)]:[h(t,n,64,64)])}f(m3(`rand`,e=>{for(let t of[-1,1]){e.box(`stein`,0,-3,t*8.45,2*c,3.02,.9),e.box(`steinHell`,0,-.22,t*7.97,2*c,.27,.12,!0);for(let n=0;n<=26;n++)e.box(`steinGrau`,-c+n*2*c/26,-3,t*7.88,.7,2.75,.3);for(let n of[-1,1])e.box(`plattenHell`,t*(s+3),-.8,n*(c+8)/2,6,.86,c-8),e.box(`steinHell`,t*c,-1.4,n*(c+8)/2,.4,2.3,c-8),e.box(`glattstein`,t*c,.9,n*(c+8)/2,.56,.12,c-8,!0),e.box(`bord`,t*(s+.08),-.2,n*(s+8)/2,.16,.3,s-8);e.box(`plattenHell`,0,-.8,t*(s+3),2*s,.86,6),e.box(`steinHell`,0,-1.4,t*c,2*c,2.3,.4),e.box(`glattstein`,0,.9,t*c,2*c,.12,.56,!0),e.box(`bord`,0,-.2,t*(s+.08),2*s,.3,.16);for(let n=0;n<=24;n++){let r=-c+n*2*c/24;e.box(`steinHell`,r,-1.4,t*c,.62,2.62,.62),Math.abs(r)>9&&e.box(`steinHell`,t*c,-1.4,r,.62,2.62,.62)}}}).fest,!1);for(let e of[-1,1])f(S3(e),!1);let g=[],_=[],v=[];for(let e=0;e<=16;e++){let t=-s+e*oy/16;for(let n of[-1,1]){let r=e%2?_:g;Math.abs(t)>11&&(r.push([n*(s+3.4),.05,t,o()*6,e%2?1:.95+o()*.3]),e%2&&v.push([n*(s+4.9),.06,t+3.5,-n*Math.PI/2])),r.push([t,.05,n*(s+3.4),o()*6,e%2?1:.95+o()*.3]),e%2&&v.push([t+3.5,.06,n*(s+4.9),n>0?Math.PI:0])}}for(let e=0;e<110;e++){let e=o()*Math.PI*2,t=1+.3*Math.abs(Math.sin(2*e)),n=Math.sin(e)*(s+9+o()*9)*t,r=Math.cos(e)*(s+9+o()*9)*t;(Math.abs(n)>s+8||Math.abs(r)>s+8)&&fy(n,r)<10&&Math.abs(r)>16&&g.push([n,-.55,r,o()*6,.75+o()*.5])}p(`palmeA`,e=>o2(e,0,0,0,11,1.5),g.filter((e,t)=>t%2==0)),p(`palmeB`,e=>{o2(e,0,0,0,8.5,-1.2),c2(e,.3,0,.2,.55)},g.filter((e,t)=>t%2)),p(`laterne`,e=>_2(e,0,0,0,4.6),_),p(`bank`,e=>v2(e,0,0,0),v);let y=Array.from({length:9},(t,n)=>{let r=new hi,i=[[],[],[],[]],a=0;for(;a<26;){let e=-s+n%3*64+4+o()*56,t=-s+Math.floor(n/3)*64+4+o()*56;Math.abs(t)>12&&i[a++%4].push([e,-.05,t,o()*6,.75+o()*.6])}return p(`wald0`,e=>a2(e,0,0,0,9.5,i2[0],1.05,1),i[0],r),p(`wald1`,e=>{a2(e,0,0,0,7.6,i2[1],1),c2(e,1.6,0,.8,.9)},i[1],r),p(`wald2`,e=>a2(e,0,0,0,11.5,i2[2],.95,1.2),i[2],r),p(`wald3`,e=>{for(let[t,n,r]of[[0,0,1.2],[1.2,.5,.7],[-.8,.9,.5]])e.kugel(`fels`,t,r*.25,n,r,1.2,.75,1,9);c2(e,-1.3,0,-.4,.9),c2(e,.8,0,1.6,.6,`#9aa650`,.3)},i[3],r),e.add(r),r}),b=[];for(;b.length<40;){let e=o()*Math.PI*2,t=Math.max(-c-11,Math.min(c+11,Math.sin(e)*160))+o()*3,n=Math.max(-c-11,Math.min(c+11,Math.cos(e)*160))+o()*3;Math.abs(n)>22&&fy(t,n)<11&&(Math.abs(t)>c+3||Math.abs(n)>c+3)&&b.push([t,-.95,n,o()*6])}p(`schirmA`,e=>b4(e,`#c23b32`,`#f3ede0`),b.filter((e,t)=>t%2)),p(`schirmB`,e=>b4(e,`#2e6f8e`,`#f3ede0`),b.filter((e,t)=>!(t%2)));let x=[[-c-44,34,.5],[-c-60,-30,2.3],[c+50,40,-.4],[40,-c-46,1.4],[-38,-c-58,2],[c+54,-52,.8]].map(([e,t,n],r)=>{let i=f(_3(r%3==2?`segel`:`yacht`),!1);return i.position.set(e,-1.6,t),i.rotation.y=n,i}),S=new os({map:C3(),transparent:!0,opacity:.75,depthWrite:!1,color:`#e8ecec`}),C=[0,1,2,3].map(n=>{let r=new hi,i=new ws(_3(n%2?`segel`:`boot`),t);if(r.add(i),!(n%2)){let e=new ws(new vu(9,34),S);e.rotation.x=-Math.PI/2,e.position.set(0,-.02,-16),r.add(e)}return e.add(r),{g:r,rumpf:i,a:n*1.7,R:c+50+n*16,v:n%2?-.014:.06-n*.008}}),w=new xo;w.setAttribute(`position`,new oo(function(){let e=[],t=(...t)=>{for(let n of t)e.push(...n)};for(let e of[1,-1])t([.03*e,0,.12],[.03*e,0,-.08],[.36*e,0,.02],[.03*e,0,.12],[.36*e,0,.02],[.36*e,0,.14]),t([.36*e,0,.14],[.36*e,0,.02],[.92*e,0,-.16]),t([0,.045,.06],[.055*e,0,.05],[0,.01,.34],[0,.045,.06],[.055*e,0,.05],[0,.01,-.24],[0,.01,-.2],[.07*e,.01,-.34],[0,.01,-.32]);return e}(),3));let T=new cc(w,new ed({side:2,uniforms:{t:wv.uZeit},vertexShader:`uniform float t; varying vec2 w; void main(){ vec3 p=position; w=vec2(abs(p.x),p.y); float k=instanceMatrix[3].y*3.,gleit=smoothstep(-.2,.5,sin(t*.7+k)),x=abs(p.x); p.y+=min(x,.36)*(.18+.55*gleit*sin(t*7.+k))+max(x-.36,0.)*(-.12+.7*gleit*sin(t*7.+k-.9)); gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(p,1.); }`,fragmentShader:`varying vec2 w; void main(){ vec3 c=mix(vec3(.72,.70,.66),vec3(.34,.37,.42),smoothstep(.10,.22,w.x)); c=mix(c,vec3(.03,.03,.035),smoothstep(.72,.80,w.x)); gl_FragColor=vec4(c*(gl_FrontFacing?1.:.8),1.); }`}),14);T.frustumCulled=!1,e.add(T);let E=e=>{wv.uZeit.value=e,x.forEach((t,n)=>{t.position.y=-1.6+Math.sin(e*.8+n)*.1,t.rotation.z=Math.sin(e*.6+n*2)*.02});for(let t of C){let n=t.a+e*t.v,r=1+.12*Math.sin(n*2),i=Math.sin(n)*t.R*1.12*r,a=Math.cos(n)*t.R*r,o=n+.01*Math.sign(t.v),s=1+.12*Math.sin(o*2);t.g.position.set(i,-1.6,a),t.g.rotation.y=Math.atan2(Math.sin(o)*t.R*1.12*s-i,Math.cos(o)*t.R*s-a),t.rumpf.rotation.x=(Math.abs(t.v)>.03?-.07:0)+Math.sin(e*2+t.a)*.02,t.rumpf.rotation.z=Math.abs(t.v)<.03?.1+Math.sin(e*.7)*.03:0}for(let t=0;t<T.count;t++){let n=e*(.16+t%3*.03)+t*1.9,r=16+t%4*7,i=t<7?-62:70,a=t<7?-100:96;T.setMatrixAt(t,l.compose(new W(i+Math.sin(n)*r,16+t%5*3+Math.sin(n*2)*2,a+Math.cos(n)*r),u.setFromAxisAngle(d,n+Math.PI/2),new W(1.2,1.2,1.2)))}T.instanceMatrix.needsUpdate=!0};return E(0),{tick:E,licht:uy,setLand(e){m.forEach((t,n)=>{let r=e.includes(n);for(let e of t)e.mesh.geometry=r?e.eigen:e.wild;y[n].visible=!r})}}}(r,this.fest,this.laub,this.laubTiefe),r.environmentIntensity=1.05;let i=new Sf(`#ffd2a0`,5.2);i.position.copy(uy).multiplyScalar(220),i.castShadow=!0;let a=Math.min(4096,n.capabilities.maxTextureSize);i.shadow.mapSize.set(a,a),Object.assign(i.shadow.camera,{left:-140,right:140,top:118,bottom:-118,near:10,far:440}),i.shadow.bias=-6e-4,i.shadow.normalBias=.09,r.add(i),r.add(this.solid,this.life,this.marks,this.schatten,this.ghostMesh),this.schatten.visible=!1,this.ghostMesh.visible=!1,this.himmel();let o=new vu(1,1);o.rotateX(-Math.PI/2);let s=o.clone().translate(0,0,.5),c=(e,t,n)=>{let i=new cc(n,new os({map:function(e){let t=document.createElement(`canvas`);t.width=64,t.height=128;let n=t.getContext(`2d`),r=n.createImageData(64,128),i=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)};for(let t=0;t<128;t++)for(let n=0;n<64;n++){let a=Math.abs(n/63-.5)*2,o=t/127,s=e?i(1,.62,a)*i(1,.78,Math.abs(o-.5)*2):i(.5+.35*o,.12+.1*o,a)*i(0,.06,o)*(1-o)**.55;r.data.set([0,0,0,s*255],(t*64+n)*4)}n.putImageData(r,0,0);let a=new nl(t);return a.flipY=!1,a}(e),transparent:!0,opacity:e?.62:.55,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),t);return i.frustumCulled=!1,i.count=0,r.add(i),i};this.fuss=c(!1,130,s),this.unter=c(!0,l6,o);let l=new vu(9,9);l.rotateX(-Math.PI/2);for(let e=0;e<9;e++){let e=new ws(l,new os({transparent:!0,opacity:.62,depthWrite:!1}));e.visible=!1,e.renderOrder=2,this.pads.push(e),this.marks.add(e)}this.pick=new ws(o,new os({color:`#ffd34d`,transparent:!0,opacity:.55,depthWrite:!1})),this.pick.visible=!1,this.pick.renderOrder=1,this.marks.add(this.pick);let u=[];for(let e=0;e<=24;e++){let t=e*8-oy/2;u.push(t,0,-oy/2,t,0,oy/2,-oy/2,0,t,oy/2,0,t)}this.grid=new el(new xo().setAttribute(`position`,new oo(u,3)),new hc({color:`#ffffff`,transparent:!0,opacity:.34,depthWrite:!1})),this.grid.position.y=.12,this.grid.visible=!1,r.add(this.grid);let d=this.ctl=new pv(this.cam,e);d.enableDamping=!t,d.dampingFactor=.09,d.minDistance=18,d.maxDistance=430,d.minPolarAngle=.25,d.maxPolarAngle=1.47,d.screenSpacePanning=!1,d.zoomToCursor=!1,d.rotateSpeed=.7,d.addEventListener(`change`,()=>this.wake()),d.addEventListener(`start`,()=>{this.goal=null,this.tilt=null}),this.input(),this.ro=new ResizeObserver(()=>this.resize()),this.ro.observe(e.parentElement),this.resize();let f=Math.tan(this.cam.fov*Math.PI/360),p=Math.min(230,Math.max(92,28/(f*Math.min(1,this.cam.aspect)))),m=this.viewTilt;d.target.set(0,0,13),this.cam.position.set(Math.sin(.64)*Math.sin(m)*p,Math.cos(m)*p,13+Math.cos(.64)*Math.sin(m)*p),d.update(),this.last=performance.now(),this.raf=requestAnimationFrame(this.frame)}async himmel(){try{let e=await gy(this.r,this.scene);if(this.dead){e();return}this.himmelWeg?.(),this.himmelWeg=e}catch{this.scene.add(new sf(`#bcd0ea`,`#8a7a66`,2.2))}this.bereit=!0,this.wake(1500)}wake(e=900){this.busyUntil=performance.now()+e}resize(){let e=this.canvas.parentElement.getBoundingClientRect();e.width&&e.height&&(this.r.setPixelRatio(this.ratio),this.r.setSize(e.width,e.height,!1),this.kino.size(Math.round(e.width*this.ratio),Math.round(e.height*this.ratio)),this.cam.aspect=e.width/e.height,this.frameUp(e.width,e.height),this.wake())}frameUp(e=this.canvas.clientWidth,t=this.canvas.clientHeight){this.cam.setViewOffset(e,t,0,Math.round(-this.shift*t),e,t)}setTilt(e){let t=this.cam.position.clone().sub(this.ctl.target),n=t.length(),r=Math.atan2(t.x,t.z);this.cam.position.copy(this.ctl.target).add(t.setFromSphericalCoords(n,e,r))}setCity(e){let t=this.city;if(this.city=e,this.env.setLand(e.land),!t&&e.land.length===1&&this.zoom(.8),t&&!this.calm){let n=new Map(t.builds.map(e=>[e.id,e]));for(let t of e.builds){let e=n.get(t.id);e&&e.x===t.x&&e.y===t.y&&e.rot===t.rot||this.born.set(t.id,{t:0,mesh:new hi})}}this.roads=(e=>e6(e,e=>a.get(e)?.acts===`road`))(e.builds),this.rails=(e=>e6(e,e=>a.get(e)?.acts===`rail`))(e.builds),this.walks=(e=>e6(e,e=>a.get(e)?.acts===`road`&&e!==`tower`||e===`plaza`))(e.builds),this.rebuild(),this.traffic(),this.crowd(),this.select(this.selected),this.wake(1500)}fassung(e){return e.item===`road`?this.roads.get(E3(e.x,e.y))??0:e.item===`rail`?this.rails.get(E3(e.x,e.y))??0:(e.x*5+e.y*3)%(f3[e.item]??1)}seat(e,t){let[n,r]=cl(a.get(e.item),e.rot);t.position.set(y3(e.x)+(n-1)*8/2,d6(e.item)?f2:.005,y3(e.y)+(r-1)*8/2),t.rotation.set(0,e.item===`road`||e.item===`rail`?0:e.rot*Math.PI/2,0),t.scale.setScalar(1)}paar(e){return[[e.fest,this.fest],[e.laub,this.laub]].filter(e=>!!e[0])}rebuild(){let e=this.city;for(let e of[this.solid,this.schatten])e.traverse(e=>{e instanceof cc&&e.dispose()}),e.clear();this.wheels=[],this.schwaerme=[];let t=new Map,n=new mi;for(let r of e.builds){if(d6(r.item))continue;let e=this.born.get(r.id),i=this.fassung(r);if(e){e.mesh.clear();for(let[t,n]of this.paar(h3(r.item,i))){let r=new ws(t,n);r.receiveShadow=!0,e.mesh.add(r)}this.seat(r,e.mesh),this.solid.add(e.mesh)}let o=l3(r.level??1),s=a.get(r.item);for(let[n,a]of[...e?[]:[[r.item,i]],...o?[[g3(s.w,s.d),o]]:[]]){let e=`${n}|${a}`,i=t.get(e);i?i.push(r):t.set(e,[r])}r.item===`wheel`&&(this.seat(r,n),this.wheel(n,r.id))}for(let[e,r]of t){let[t,i]=e.split(`|`),a=h3(t,+i),o=h3(t,+i,!0),s=r.length,c=r.map(e=>(this.seat(e,n),n.updateMatrix(),n.matrix.clone())),l=a.fest.boundingSphere,u=e=>this.paar(e).map(([e,t])=>{let n=new cc(e,t,s);return n.receiveShadow=!0,n.frustumCulled=!1,this.solid.add(n),n});this.schwaerme.push({orte:c,mitte:c.map(e=>l.center.clone().applyMatrix4(e)),r:l.radius+1,nah:u(a),fern:u(o)});for(let[e,t]of this.paar(o)){let n=new cc(e,t,s);c.forEach((e,t)=>n.setMatrixAt(t,e)),n.castShadow=!0,t===this.laub&&(n.customDepthMaterial=this.laubTiefe),n.userData.ids=r.map(e=>e.id),this.schatten.add(n)}}this.hoehe.fill(0);for(let t of e.builds){if(d6(t.item))continue;let e=h3(t.item,this.fassung(t)).fest;e.boundingBox||e.computeBoundingBox();let n=t.item===`wheel`?26:e.boundingBox.max.y;for(let[e,r]of i(t))this.hoehe[E3(e,r)]=n}this.enge(),this.schattenNeu=!0}enge(){let e=new Float32Array(9216);for(let t of this.city.builds){if(d6(t.item))continue;let n=a.get(t.item).acts===`road`||t.item===`rail`||t.item===`plaza`||t.item===`flowers`||t.item===`lamp`?0:t.item===`tree`||t.item===`park`||t.item===`playground`?.3:1;if(n)for(let[r,a]of i(t))for(let t=0;t<4;t++)for(let i=0;i<4;i++)e[(a*4+t)*96+r*4+i]=n}for(let t=0;t<2;t++)for(let[t,n]of[[1,96],[96,1]])for(let r=0;r<96;r++){let i=Array.from({length:96},(i,a)=>e[r*n+a*t]);for(let a=0;a<96;a++){let o=0;for(let e=-2;e<=2;e++)o+=i[Math.max(0,Math.min(95,a+e))];e[r*n+a*t]=o/5}}wv.uOcc.value?.dispose();let t=new Es(new Uint8Array(e.map(e=>e*255)),96,96,te);t.minFilter=t.magFilter=h,t.needsUpdate=!0,wv.uOcc.value=t}hoehe=new Float32Array(576);frei(e){for(let[t,n]of[[0,0],[2.5,0],[-2.5,0],[0,2.5],[0,-2.5]]){let r=b3(e.x+t),i=b3(e.z+n);if(r>=0&&i>=0&&r<24&&i<24&&e.y<this.hoehe[E3(r,i)]+1.5)return!1}return!0}ausweichen(e){let t=this.ctl,n=t.getPolarAngle(),r=this.cam.position.clone().sub(t.target),i=r.length(),a=Math.atan2(r.x,r.z),o=new W,s=n;for(;s>.3&&!this.frei(o.setFromSphericalCoords(i,s,a).add(t.target));)s-=.03;s<n&&(this.setTilt(n+(s-n)*(this.calm?1:Math.min(1,e*14))),t.update(),this.wake(300))}blick=new fc;kugel=new uo;pv=new q;waehle(){this.cam.updateMatrixWorld(),this.blick.setFromProjectionMatrix(this.pv.multiplyMatrices(this.cam.projectionMatrix,this.cam.matrixWorldInverse));let e=this.cam.position;for(let t of this.schwaerme){let n=0,r=0;this.kugel.radius=t.r;for(let i=0;i<t.orte.length;i++){let a=t.mitte[i];if(this.kugel.center.copy(a),this.blick.intersectsSphere(this.kugel)){if(a.distanceTo(e)-t.r*.5<u6){for(let e of t.nah)e.setMatrixAt(n,t.orte[i]);n++}else{for(let e of t.fern)e.setMatrixAt(r,t.orte[i]);r++}}}for(let[e,i]of[[t.nah,n],[t.fern,r]])for(let t of e)t.count=i,t.visible=i>0,t.instanceMatrix.needsUpdate=!0}}schattenWurf(){this.schattenNeu=!1;let e=new lr(1,1),t=new yf(1,1,.1,.2);this.schatten.visible=!0,this.solid.visible=!1,this.r.shadowMap.needsUpdate=!0,this.r.setRenderTarget(e),this.r.render(this.scene,t),this.r.setRenderTarget(null),e.dispose(),this.schatten.visible=!1,this.solid.visible=!0}wheel(e,t){let n=new hi;n.position.copy(e.position),n.rotation.copy(e.rotation);let r=new ws(_3(`rotor`),this.fest);r.position.copy(e.position).setY(a6),r.rotation.copy(e.rotation),r.castShadow=!0,r.userData.ids=[t],this.schatten.add(r);let i=new ws(_3(`rotor`),this.fest),a=new cc(_3(`cabin`),this.fest,s6);i.position.y=a6,i.receiveShadow=!0,a.frustumCulled=!1,n.add(i,a),this.solid.add(n),this.wheels.push({group:n,rotor:i,cabins:a}),this.spin(0)}spin(e){let t=new q;for(let n of this.wheels){n.rotor.rotation.z=e;for(let r=0;r<s6;r++){let i=e+r/s6*Math.PI*2;n.cabins.setMatrixAt(r,t.makeTranslation(Math.cos(i)*o6,a6+Math.sin(i)*o6,0))}n.cabins.instanceMatrix.needsUpdate=!0}}traffic(){let e=this.city,t=new Set,n=new Set;for(let r of e.builds){if(r.item===`train`){n.add(r.id);continue}if(r.item!==`bus`&&r.item!==`taxi`)continue;let e=`v${r.id}`;t.add(e);let i=this.cars.get(e),a=this.born.has(r.id);if(this.born.delete(r.id),i)(a||!i.on(this.roads))&&i.place(this.roads,E3(r.x,r.y));else{let t=new ws(_3(r.item),this.fest);t.userData.ids=[r.id],t.receiveShadow=!0,this.life.add(t),i=new r6(t,e,r.item===`bus`?5.5:8,1.38,!1),this.cars.set(e,i),i.place(this.roads,E3(r.x,r.y))}this.settle(i,0)}let r=Math.min(12,Math.floor(this.roads.size/5));for(let e=0;e<r;e++){let n=`gast${e}`;t.add(n);let r=this.cars.get(n);if(r)r.on(this.roads)||r.place(this.roads);else{let t=new ws(_3(`auto${e%6}`),this.fest);t.receiveShadow=!0,this.life.add(t),r=new r6(t,n,8+e%3*1.5,1.38,!1),this.cars.set(n,r),r.place(this.roads)}this.settle(r,0)}for(let[e,n]of this.cars)t.has(e)||(this.life.remove(n.obj),this.cars.delete(e));for(let e of this.trains.values())for(let t of e.cars)this.life.remove(t);this.trains.clear();for(let t of e.builds)if(n.has(t.id)){this.born.delete(t.id);let e=[`engine`,`wagon`,`wagon`].map(e=>{let n=new ws(_3(e),this.fest);return n.receiveShadow=!0,n.userData.ids=[t.id],this.life.add(n),n});this.trains.set(t.id,new i6(e,[0,7.1,13.9],this.rails,E3(t.x,t.y)))}}crowd(){let{people:e}=this.city,t=Math.max(6,Math.round(this.walks.size*1.4)),n=_n.slice(0,e.friends).map(e=>e.id),r=[...e.active.map(e=>e.id),n[0],...n.slice(1).reverse()].slice(0,t+e.active.length);for(let[e,t]of this.walkers)r.includes(e)||(this.life.remove(t.obj),this.walkers.delete(e));let i=0;for(let e of r){let t=this.walkers.get(e);if(t){this.walks.size&&!t.on(this.walks)&&t.place(this.walks);continue}let n=new hi,r=new r6(n,e,o.get(e)?.good===!1?2.4:1.25+Math.random()*.5,3.42,!0);if(this.walkers.set(e,r),this.life.add(n),this.walks.size)r.place(this.walks,e===`f1`?E3(11,14):void 0);else{let e=this.walkers.size;r.spot={x:(e%7-3)*2.6,z:22+Math.floor(e/7)*2.6,a:.6}}let a=()=>{if(this.dead||!this.walkers.has(e))return;let t=v3(e),r=t.fest.clone(),i=new cc(r,this.geht,1);r.setAttribute(`gang`,new ec(new Float32Array(2),2)),i.setMatrixAt(0,new q),i.receiveShadow=!0,n.add(i),t.laub&&n.add(new ws(t.laub,this.laub)),n.scale.setScalar(c6),n.userData.gang=r.attributes.gang,this.wake(400)};i<4?a():setTimeout(a,i*25),i++}this.place()}settle(e,t){e.obj.position.set(e.spot.x,t,e.spot.z),e.obj.rotation.y=e.spot.a}place(){let e=new q,t=new W,n=new W,r=new W(0,1,0),i=new vn().setFromAxisAngle(r,Math.atan2(-uy.x,-uy.z)),a=new vn,s=0,c=0,l=this.walks.size?$:.005;for(let r of this.walkers.values()){let a=r.walking&&!this.calm&&this.walks.size>0,c=r.obj.userData.gang,u=o.get(r.id).good?1:1.6;if(c){let e=c.getY(0)+(+!!a-c.getY(0))*.12;c.setXY(0,(this.clock*5.6*u+r.obj.id)%6.2832,e),c.needsUpdate=!0,this.settle(r,l+Math.abs(Math.cos(c.getX(0)))*.03*e)}else this.settle(r,l);s<130&&this.fuss.setMatrixAt(s++,e.compose(n.set(r.spot.x,l+.015,r.spot.z),i,t.set(1.15,1,2.9)))}for(let i of this.cars.values())if(this.settle(i,f2),c<l6){let o=i.obj.userData.ids&&i.obj.geometry===_3(`bus`),s=o?1.5:.55;this.unter.setMatrixAt(c++,e.compose(n.set(i.spot.x-uy.x*s,f2+.02,i.spot.z-uy.z*s),a.setFromAxisAngle(r,i.spot.a),t.set(o?4.6:2.7,1,o?10.6:5.7)))}this.fuss.count=s,this.fuss.instanceMatrix.needsUpdate=!0,this.unter.count=c,this.unter.instanceMatrix.needsUpdate=!0}setGhost(e){!!e!=!!this.ghost&&(e?(this.viewTilt=this.ctl.getPolarAngle(),this.tilt=Math.min(this.viewTilt,.8),this.shiftGoal=-.04):(this.tilt=this.viewTilt,this.shiftGoal=.17)),this.ghost=e,this.ghostMesh.visible=!!e,this.grid.visible=!!e;for(let e of this.pads)e.visible=!1;if(this.wake(),!e)return;let t=h3(e.item,e.item===`road`||e.item===`rail`?10:(e.x*5+e.y*3)%(f3[e.item]??1));if(this.ghostMesh.clear(),this.ghostMesh.add(new ws(t.fest,this.ghostMat)),t.laub&&this.ghostMesh.add(new ws(t.laub,this.laub)),e.item===`wheel`){let e=new ws(_3(`rotor`),this.ghostMat);e.position.y=a6,this.ghostMesh.add(e)}this.seat(e,this.ghostMesh),this.ghostMesh.position.y+=.4,e.ok?this.ghostMat.ton.value.set(.3,.9,.45,.1):this.ghostMat.ton.value.set(1,.12,.1,.5),i(e).forEach(([t,n],r)=>{let i=this.pads[r];i.visible=!0,i.position.set(y3(t),.55,y3(n)),i.material.color.set(e.ok?`#4dffa0`:`#ff4a4a`)})}select(e){this.selected=e;let t=e===null?void 0:this.city?.builds.find(t=>t.id===e);if(this.pick.visible=!!t&&![`bus`,`taxi`,`train`].includes(t.item),this.wake(),!t||!this.pick.visible)return;let[n,r]=cl(a.get(t.item),t.rot);this.pick.position.set(y3(t.x)+(n-1)*8/2,.6,y3(t.y)+(r-1)*8/2),this.pick.scale.set(n*8+2.4,1,r*8+2.4)}center(){return[b3(this.ctl.target.x),b3(this.ctl.target.z)]}look(e,t){this.goal=new W(y3(e),0,y3(t)),this.wake(1600)}keepInView(e,t){let n=new W(y3(e),0,y3(t)).project(this.cam);(Math.abs(n.x)>.78||n.y<-.42||n.y>.72)&&this.look(e,t)}zoom(e){let t=this.cam.position.clone().sub(this.ctl.target);t.setLength(Math.min(this.ctl.maxDistance,Math.max(this.ctl.minDistance,t.length()*e))),this.cam.position.copy(this.ctl.target).add(t),this.wake()}turn(e){let t=this.cam.position.clone().sub(this.ctl.target).applyAxisAngle(new W(0,1,0),e);this.cam.position.copy(this.ctl.target).add(t),this.wake()}ground(e){let t=this.canvas.getBoundingClientRect(),n=new dp;n.setFromCamera(new U((e.clientX-t.left)/t.width*2-1,1-(e.clientY-t.top)/t.height*2),this.cam);let r=n.ray.intersectPlane(new To(new W(0,1,0),0),new W);return{ray:n,x:r?b3(r.x):-1,y:r?b3(r.z):-1}}input(){let e=this.canvas,t={signal:this.abort.signal},n=null,r=0;e.addEventListener(`pointerdown`,e=>{if(r++,this.wake(),r>1){n=null,this.ctl.enabled=!0;return}let t=this.ghost,a=t&&this.ground(e),o=!!(t&&a&&i(t).some(([e,t])=>Math.abs(e-a.x)<=0&&Math.abs(t-a.y)<=0));n={x:e.clientX,y:e.clientY,t:performance.now(),id:e.pointerId,drag:o},o&&(this.ctl.enabled=!1)},{...t,capture:!0}),e.addEventListener(`pointermove`,e=>{if(!n?.drag||e.pointerId!==n.id||!this.ghost)return;let t=this.ground(e);t&&(t.x!==this.ghost.x||t.y!==this.ghost.y)&&this.onGhost(t.x,t.y)},t);let a=e=>{r=Math.max(0,r-1);let t=n;if(n=null,this.ctl.enabled=!0,!t||e.type===`pointercancel`||t.id!==e.pointerId||Math.hypot(e.clientX-t.x,e.clientY-t.y)>9||performance.now()-t.t>600)return;let i=this.ground(e);if(!i)return;if(this.ghost){this.onGhost(i.x,i.y);return}let a=this.near(e);if(a){this.onTap({kind:`person`,id:a});return}let o=i.ray.intersectObjects([...this.schatten.children,...this.life.children.filter(e=>e.userData.ids)],!0).find(e=>e.object.userData.ids),s=o?o.object.userData.ids[o.instanceId??0]:void 0;this.onTap(s===void 0?{kind:`cell`,x:i.x,y:i.y}:{kind:`build`,id:s})};e.addEventListener(`pointerup`,a,t),e.addEventListener(`pointercancel`,a,t),e.addEventListener(`webglcontextrestored`,()=>{ay(),Tv(this.r),this.schattenNeu=!0,this.himmel()},t)}near(e){let t=this.canvas.getBoundingClientRect(),n=new W,r=20,i=null;for(let a of this.walkers.values()){if(n.set(a.spot.x,1.2,a.spot.z).project(this.cam),n.z>1)continue;let o=Math.hypot(t.left+(n.x+1)/2*t.width-e.clientX,t.top+(1-n.y)/2*t.height-e.clientY);o<r&&(r=o,i=a.id)}return i}find(e){let t=this.walkers.get(e);if(!t)return!1;this.goal=new W(t.spot.x,0,t.spot.z);let n=this.cam.position.clone().sub(this.ctl.target);return n.length()>42&&(n.setLength(42),this.cam.position.copy(this.ctl.target).add(n)),this.wake(1600),!0}frame=e=>{if(this.dead)return;this.raf=requestAnimationFrame(this.frame);let t=e<this.busyUntil||this.goal!==null||this.tilt!==null||this.born.size>0,n=e-this.last;if(!t&&(this.calm||n<30))return;this.last=e;let r=Math.min(.06,n/1e3);if(this.clock+=r,t&&n>42&&n<400?this.slow++:this.slow>0&&(this.slow-=.5),this.slow>45&&(this.slow=0,this.ratio>1.3?(this.ratio=Math.max(1.3,this.ratio-.35),this.resize()):this.kino.ao?this.kino.ao=!1:this.kino.glow?this.kino.glow=!1:this.ratio>1&&(this.ratio=1,this.resize())),this.goal){let e=this.goal.clone().sub(this.ctl.target).multiplyScalar(this.calm?1:Math.min(1,r*5));this.ctl.target.add(e),this.cam.position.add(e),this.goal.distanceTo(this.ctl.target)<.3&&(this.goal=null)}if(this.tilt!==null){let e=this.ctl.getPolarAngle(),t=this.calm?1:Math.min(1,r*4.5),n=e+(this.tilt-e)*t;this.setTilt(n),this.shift+=(this.shiftGoal-this.shift)*t,Math.abs(this.tilt-n)<.004&&(this.tilt=null,this.shift=this.shiftGoal),this.frameUp()}let i=this.ctl.target,a=oy/2,o=Math.max(-a,Math.min(a,i.x))-i.x,s=Math.max(-a,Math.min(a,i.z))-i.z;(o||s)&&(i.x+=o,i.z+=s,this.cam.position.x+=o,this.cam.position.z+=s),this.ctl.update(),this.ausweichen(r);let[c,l]=this.center();if(c>=0&&l>=0&&c<24&&l<24){let e=xu(c,l);e!==this.placeNow&&(this.placeNow=e,this.onPlace(e))}if(this.bereit&&this.city){if(!this.calm){if(this.walks.size)for(let e of this.walkers.values())e.step(this.walks,r);if(this.roads.size)for(let e of this.cars.values())e.step(this.roads,r);for(let e of this.trains.values())e.step(this.rails,r);this.spin(this.clock*.12),this.place(),this.env.tick(this.clock),this.ghost&&(this.ghostMesh.position.y=.6+Math.sin(this.clock*4)*.35),this.pick.visible&&(this.pick.material.opacity=.5+Math.sin(this.clock*4)*.16)}if(this.born.size){let e=!1;for(let[t,n]of this.born){n.t+=r/.6;let i=Math.min(1,n.t),a=1+2.2*(i-1)**3+1.2*(i-1)**2;n.mesh.scale.set(.7+.3*a,Math.max(.02,a),.7+.3*a),i>=1&&(this.born.delete(t),e=!0)}e&&(this.rebuild(),this.wake(200))}this.schattenNeu&&this.schattenWurf(),this.waehle(),this.kino.render(this.scene,this.cam,this.clock),this.sign()}};cheer(e){!this.calm&&this.city?.builds.some(t=>t.id===e&&!d6(t.item))&&(this.born.set(e,{t:.35,mesh:new hi}),this.rebuild(),this.wake(1200))}sign(){if(this.tags.size&&this.city){let e=new W,t=this.canvas.clientWidth,n=this.canvas.clientHeight;for(let[r,i]of this.tags){let o=this.city.builds.find(e=>e.id===r);if(!o){i.style.visibility=`hidden`;continue}let[s,c]=cl(a.get(o.item),o.rot);e.set(y3(o.x)+(s-1)*8/2,this.hoehe[E3(o.x,o.y)]+2,y3(o.y)+(c-1)*8/2).project(this.cam),i.style.visibility=e.z<1&&Math.abs(e.x)<1&&Math.abs(e.y)<1?`visible`:`hidden`,i.style.transform=`translate(-50%, -100%) translate(${((e.x+1)/2*t).toFixed(1)}px, ${((1-e.y)/2*n).toFixed(1)}px)`}}if(!this.labels.size)return;let e=new W,t=this.canvas.clientWidth,n=this.canvas.clientHeight;for(let[r,i]of this.labels){e.set((r%3-1)*50,6,(Math.floor(r/3)-1)*48).project(this.cam);let a=e.z<1&&Math.abs(e.x)<1.15&&Math.abs(e.y)<1.1;if(i.style.visibility=a?`visible`:`hidden`,!a)continue;let o=(1-e.y)/2*n,s=i.offsetWidth/2+8,c=Math.max(s,Math.min(t-s-(o<240?54:0),(e.x+1)/2*t));i.style.transform=`translate(-50%, -50%) translate(${c.toFixed(1)}px, ${o.toFixed(1)}px)`}}stats(){return{tris:this.r.info.render.triangles,calls:this.r.info.render.calls,ratio:this.ratio,walkers:this.walkers.size}}dispose(){this.dead=!0,this.kino.dispose(),cancelAnimationFrame(this.raf),this.abort.abort(),this.ro.disconnect(),this.ctl.dispose(),this.scene.traverse(e=>{e instanceof cc&&e.dispose()}),this.himmelWeg?.(),ay(),this.r.dispose(),this.r.forceContextLoss()}};export{f6 as World};