/* three.js r170, MIT License, Copyright 2010-2024 Three.js Authors */
(()=>{var Y0=0,Zf=1,$0=2;var ip=1,Nu=2,ns=3,Oi=0,Cn=1,ke=2,Cs=0,so=1,hi=2,Kf=3,Jf=4,zu=5,ss=100,Z0=101,K0=102,J0=103,j0=104,Q0=200,Fu=201,tm=202,em=203,uh=204,na=205,nm=206,im=207,sm=208,rm=209,om=210,am=211,lm=212,cm=213,hm=214,fh=0,dh=1,ph=2,lo=3,mh=4,gh=5,xh=6,vh=7,sp=0,um=1,fm=2,Fi=0,dm=1,pm=2,mm=3,gm=4,xm=5,vm=6,ym=7;var rp=300,co=301,ho=302,yh=303,_h=304,zl=306,ar=1e3,Ni=1001,Mh=1002,Pn=1003,_m=1004;var Ia=1005;var zn=1006,Pc=1007;var zi=1008;var cs=1009,op=1010,ap=1011,ia=1012,Ou=1013,lr=1014,Kn=1015,ki=1016,Bu=1017,ku=1018,uo=1020,lp=35902,cp=1021,hp=1022,ci=1023,up=1024,fp=1025,ro=1026,fo=1027,ua=1028,Hu=1029,dp=1030,Vu=1031;var Gu=1033,ol=33776,al=33777,ll=33778,cl=33779,bh=35840,Eh=35841,Sh=35842,wh=35843,Th=36196,Ah=37492,Rh=37496,Ch=37808,Ph=37809,Ih=37810,Dh=37811,Lh=37812,Uh=37813,Nh=37814,zh=37815,Fh=37816,Oh=37817,Bh=37818,kh=37819,Hh=37820,Vh=37821,hl=36492,Gh=36494,Wh=36495,pp=36283,Xh=36284,qh=36285,Yh=36286;var ul=2300,$h=2301,Ic=2302,jf=2400,Qf=2401,td=2402;var Mm=3200,bm=3201;var mp=0,Em=1,Li="",dn="srgb",_o="srgb-linear",Fl="linear",Ve="srgb";var Fr=7680;var ed=519,Sm=512,wm=513,Tm=514,gp=515,Am=516,Rm=517,Cm=518,Pm=519,Zh=35044,Mo=35048;var nd="300 es",os=2e3,fl=2001,Ps=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Dc=Math.PI/180,Kh=180/Math.PI;function as(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(kn[n&255]+kn[n>>8&255]+kn[n>>16&255]+kn[n>>24&255]+"-"+kn[t&255]+kn[t>>8&255]+"-"+kn[t>>16&15|64]+kn[t>>24&255]+"-"+kn[e&63|128]+kn[e>>8&255]+"-"+kn[e>>16&255]+kn[e>>24&255]+kn[i&255]+kn[i>>8&255]+kn[i>>16&255]+kn[i>>24&255]).toLowerCase()}function Mn(n,t,e){return Math.max(t,Math.min(e,n))}function Im(n,t){return(n%t+t)%t}function Lc(n,t,e){return(1-e)*n+e*t}function Ui(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ge(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var xt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Mn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ve=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],y=s[0],m=s[3],p=s[6],_=s[1],x=s[4],v=s[7],A=s[2],S=s[5],C=s[8];return r[0]=o*y+a*_+l*A,r[3]=o*m+a*x+l*S,r[6]=o*p+a*v+l*C,r[1]=c*y+h*_+u*A,r[4]=c*m+h*x+u*S,r[7]=c*p+h*v+u*C,r[2]=d*y+f*_+g*A,r[5]=d*m+f*x+g*S,r[8]=d*p+f*v+g*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=e*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=u*y,t[1]=(s*c-h*i)*y,t[2]=(a*i-s*o)*y,t[3]=d*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=f*y,t[7]=(i*l-c*e)*y,t[8]=(o*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Uc.makeScale(t,e)),this}rotate(t){return this.premultiply(Uc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Uc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Uc=new ve;function xp(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function dl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Dm(){let n=dl("canvas");return n.style.display="block",n}var id={};function Ko(n){n in id||(id[n]=!0,console.warn(n))}function Lm(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Um(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Nm(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Ce={enabled:!0,workingColorSpace:_o,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ve&&(n.r=ls(n.r),n.g=ls(n.g),n.b=ls(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ve&&(n.r=oo(n.r),n.g=oo(n.g),n.b=oo(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Li?Fl:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function ls(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function oo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var sd=[.64,.33,.3,.6,.15,.06],rd=[.2126,.7152,.0722],od=[.3127,.329],ad=new ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ld=new ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ce.define({[_o]:{primaries:sd,whitePoint:od,transfer:Fl,toXYZ:ad,fromXYZ:ld,luminanceCoefficients:rd,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:sd,whitePoint:od,transfer:Ve,toXYZ:ad,fromXYZ:ld,luminanceCoefficients:rd,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}});var Or,Jh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Or===void 0&&(Or=dl("canvas")),Or.width=t.width,Or.height=t.height;let i=Or.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Or}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=dl("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ls(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ls(e[i]/255)*255):e[i]=ls(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},zm=0,pl=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=as(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Nc(s[o].image)):r.push(Nc(s[o]))}else r=Nc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Nc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Jh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Fm=0,Vn=class n extends Ps{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ni,s=Ni,r=zn,o=zi,a=ci,l=cs,c=n.DEFAULT_ANISOTROPY,h=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=as(),this.name="",this.source=new pl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==rp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ar:t.x=t.x-Math.floor(t.x);break;case Ni:t.x=t.x<0?0:1;break;case Mh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ar:t.y=t.y-Math.floor(t.y);break;case Ni:t.y=t.y<0?0:1;break;case Mh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=rp;Vn.DEFAULT_ANISOTROPY=1;var We=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],y=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(c+1)/2,v=(f+1)/2,A=(p+1)/2,S=(h+d)/4,C=(u+y)/4,I=(g+m)/4;return x>v&&x>A?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=S/i,r=C/i):v>A?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=S/s,r=I/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=C/r,s=I/r),this.set(i,s,r,e),this}let _=Math.sqrt((m-g)*(m-g)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-y)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},jh=class extends Ps{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new We(0,0,t,e),this.scissorTest=!1,this.viewport=new We(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Vn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new pl(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fn=class extends jh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ml=class extends Vn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qh=class extends Vn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],f=r[o+1],g=r[o+2],y=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=y;return}if(u!==y||l!==d||c!==f||h!==g){let m=1-a,p=l*d+c*f+h*g+u*y,_=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let A=Math.sqrt(x),S=Math.atan2(A,p*_);m=Math.sin(m*S)/A,a=Math.sin(a*S)/A}let v=a*_;if(l=l*m+d*v,c=c*m+f*v,h=h*m+g*v,u=u*m+y*v,m===1-a){let A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Mn(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(cd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(cd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return zc.copy(this).projectOnVector(t),this.sub(zc)}reflect(t){return this.sub(zc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Mn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},zc=new F,cd=new pn,Ei=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(_i.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(_i.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=_i.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,_i):_i.fromBufferAttribute(r,o),_i.applyMatrix4(t.matrixWorld),this.expandByPoint(_i);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Da.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Da.copy(i.boundingBox)),Da.applyMatrix4(t.matrixWorld),this.union(Da)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,_i),_i.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ho),La.subVectors(this.max,Ho),Br.subVectors(t.a,Ho),kr.subVectors(t.b,Ho),Hr.subVectors(t.c,Ho),bs.subVectors(kr,Br),Es.subVectors(Hr,kr),Qs.subVectors(Br,Hr);let e=[0,-bs.z,bs.y,0,-Es.z,Es.y,0,-Qs.z,Qs.y,bs.z,0,-bs.x,Es.z,0,-Es.x,Qs.z,0,-Qs.x,-bs.y,bs.x,0,-Es.y,Es.x,0,-Qs.y,Qs.x,0];return!Fc(e,Br,kr,Hr,La)||(e=[1,0,0,0,1,0,0,0,1],!Fc(e,Br,kr,Hr,La))?!1:(Ua.crossVectors(bs,Es),e=[Ua.x,Ua.y,Ua.z],Fc(e,Br,kr,Hr,La))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_i).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_i).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ji),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ji=[new F,new F,new F,new F,new F,new F,new F,new F],_i=new F,Da=new Ei,Br=new F,kr=new F,Hr=new F,bs=new F,Es=new F,Qs=new F,Ho=new F,La=new F,Ua=new F,tr=new F;function Fc(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){tr.fromArray(n,r);let a=s.x*Math.abs(tr.x)+s.y*Math.abs(tr.y)+s.z*Math.abs(tr.z),l=t.dot(tr),c=e.dot(tr),h=i.dot(tr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Om=new Ei,Vo=new F,Oc=new F,cr=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Om.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Vo.subVectors(t,this.center);let e=Vo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Vo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Oc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Vo.copy(t.center).add(Oc)),this.expandByPoint(Vo.copy(t.center).sub(Oc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ji=new F,Bc=new F,Na=new F,Ss=new F,kc=new F,za=new F,Hc=new F,tu=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ji)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ji.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ji.copy(this.origin).addScaledVector(this.direction,e),ji.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Bc.copy(t).add(e).multiplyScalar(.5),Na.copy(e).sub(t).normalize(),Ss.copy(this.origin).sub(Bc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Na),a=Ss.dot(this.direction),l=-Ss.dot(Na),c=Ss.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let y=1/h;u*=y,d*=y,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Bc).addScaledVector(Na,d),f}intersectSphere(t,e){ji.subVectors(t.center,this.origin);let i=ji.dot(this.direction),s=ji.dot(ji)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ji)!==null}intersectTriangle(t,e,i,s,r){kc.subVectors(e,t),za.subVectors(i,t),Hc.crossVectors(kc,za);let o=this.direction.dot(Hc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ss.subVectors(this.origin,t);let l=a*this.direction.dot(za.crossVectors(Ss,za));if(l<0)return null;let c=a*this.direction.dot(kc.cross(Ss));if(c<0||l+c>o)return null;let h=-a*Ss.dot(Hc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Me=class n{constructor(t,e,i,s,r,o,a,l,c,h,u,d,f,g,y,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,d,f,g,y,m)}set(t,e,i,s,r,o,a,l,c,h,u,d,f,g,y,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Vr.setFromMatrixColumn(t,0).length(),r=1/Vr.setFromMatrixColumn(t,1).length(),o=1/Vr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,y=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-y*c,e[9]=-a*l,e[2]=y-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,y=c*u;e[0]=d+y*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=y+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,y=c*u;e[0]=d-y*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=y-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,y=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+y,e[1]=l*u,e[5]=y*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,g=a*l,y=a*c;e[0]=l*h,e[4]=y-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-y*u}else if(t.order==="XZY"){let d=o*l,f=o*c,g=a*l,y=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+y,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=y*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Bm,t,km)}lookAt(t,e,i){let s=this.elements;return ai.subVectors(t,e),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),ws.crossVectors(i,ai),ws.lengthSq()===0&&(Math.abs(i.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),ws.crossVectors(i,ai)),ws.normalize(),Fa.crossVectors(ai,ws),s[0]=ws.x,s[4]=Fa.x,s[8]=ai.x,s[1]=ws.y,s[5]=Fa.y,s[9]=ai.y,s[2]=ws.z,s[6]=Fa.z,s[10]=ai.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],y=i[6],m=i[10],p=i[14],_=i[3],x=i[7],v=i[11],A=i[15],S=s[0],C=s[4],I=s[8],w=s[12],b=s[1],T=s[5],U=s[9],N=s[13],k=s[2],q=s[6],G=s[10],ut=s[14],K=s[3],_t=s[7],B=s[11],D=s[15];return r[0]=o*S+a*b+l*k+c*K,r[4]=o*C+a*T+l*q+c*_t,r[8]=o*I+a*U+l*G+c*B,r[12]=o*w+a*N+l*ut+c*D,r[1]=h*S+u*b+d*k+f*K,r[5]=h*C+u*T+d*q+f*_t,r[9]=h*I+u*U+d*G+f*B,r[13]=h*w+u*N+d*ut+f*D,r[2]=g*S+y*b+m*k+p*K,r[6]=g*C+y*T+m*q+p*_t,r[10]=g*I+y*U+m*G+p*B,r[14]=g*w+y*N+m*ut+p*D,r[3]=_*S+x*b+v*k+A*K,r[7]=_*C+x*T+v*q+A*_t,r[11]=_*I+x*U+v*G+A*B,r[15]=_*w+x*N+v*ut+A*D,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],y=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*a*d+i*c*d+s*a*f-i*l*f)+y*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+m*(+e*c*u-e*a*f-r*o*u+i*o*f+r*a*h-i*c*h)+p*(-s*a*h-e*l*u+e*a*d+s*o*u-i*o*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],y=t[13],m=t[14],p=t[15],_=u*m*c-y*d*c+y*l*f-a*m*f-u*l*p+a*d*p,x=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,v=h*y*c-g*u*c+g*a*f-o*y*f-h*a*p+o*u*p,A=g*u*l-h*y*l-g*a*d+o*y*d+h*a*m-o*u*m,S=e*_+i*x+s*v+r*A;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/S;return t[0]=_*C,t[1]=(y*d*r-u*m*r-y*s*f+i*m*f+u*s*p-i*d*p)*C,t[2]=(a*m*r-y*l*r+y*s*c-i*m*c-a*s*p+i*l*p)*C,t[3]=(u*l*r-a*d*r-u*s*c+i*d*c+a*s*f-i*l*f)*C,t[4]=x*C,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*C,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*C,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*f+e*l*f)*C,t[8]=v*C,t[9]=(g*u*r-h*y*r-g*i*f+e*y*f+h*i*p-e*u*p)*C,t[10]=(o*y*r-g*a*r+g*i*c-e*y*c-o*i*p+e*a*p)*C,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*f-e*a*f)*C,t[12]=A*C,t[13]=(h*y*s-g*u*s+g*i*d-e*y*d-h*i*m+e*u*m)*C,t[14]=(g*a*s-o*y*s-g*i*l+e*y*l+o*i*m-e*a*m)*C,t[15]=(o*u*s-h*a*s+h*i*l-e*u*l-o*i*d+e*a*d)*C,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,y=o*h,m=o*u,p=a*u,_=l*c,x=l*h,v=l*u,A=i.x,S=i.y,C=i.z;return s[0]=(1-(y+p))*A,s[1]=(f+v)*A,s[2]=(g-x)*A,s[3]=0,s[4]=(f-v)*S,s[5]=(1-(d+p))*S,s[6]=(m+_)*S,s[7]=0,s[8]=(g+x)*C,s[9]=(m-_)*C,s[10]=(1-(d+y))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Vr.set(s[0],s[1],s[2]).length(),o=Vr.set(s[4],s[5],s[6]).length(),a=Vr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Mi.copy(this);let c=1/r,h=1/o,u=1/a;return Mi.elements[0]*=c,Mi.elements[1]*=c,Mi.elements[2]*=c,Mi.elements[4]*=h,Mi.elements[5]*=h,Mi.elements[6]*=h,Mi.elements[8]*=u,Mi.elements[9]*=u,Mi.elements[10]*=u,e.setFromRotationMatrix(Mi),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=os){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),f,g;if(a===os)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===fl)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=os){let l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(o-r),d=(e+t)*c,f=(i+s)*h,g,y;if(a===os)g=(o+r)*u,y=-2*u;else if(a===fl)g=r*u,y=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=y,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Vr=new F,Mi=new Me,Bm=new F(0,0,0),km=new F(1,1,1),ws=new F,Fa=new F,ai=new F,hd=new Me,ud=new pn,Jn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Mn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Mn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Mn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Mn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Mn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Mn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return hd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ud.setFromEuler(this),this.setFromQuaternion(ud,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Jn.DEFAULT_ORDER="XYZ";var gl=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Hm=0,fd=new F,Gr=new pn,Qi=new Me,Oa=new F,Go=new F,Vm=new F,Gm=new pn,dd=new F(1,0,0),pd=new F(0,1,0),md=new F(0,0,1),gd={type:"added"},Wm={type:"removed"},Wr={type:"childadded",child:null},Vc={type:"childremoved",child:null},Le=class n extends Ps{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=as(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new F,e=new Jn,i=new pn,s=new F(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Me},normalMatrix:{value:new ve}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Gr.setFromAxisAngle(t,e),this.quaternion.multiply(Gr),this}rotateOnWorldAxis(t,e){return Gr.setFromAxisAngle(t,e),this.quaternion.premultiply(Gr),this}rotateX(t){return this.rotateOnAxis(dd,t)}rotateY(t){return this.rotateOnAxis(pd,t)}rotateZ(t){return this.rotateOnAxis(md,t)}translateOnAxis(t,e){return fd.copy(t).applyQuaternion(this.quaternion),this.position.add(fd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(dd,t)}translateY(t){return this.translateOnAxis(pd,t)}translateZ(t){return this.translateOnAxis(md,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Oa.copy(t):Oa.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Go.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(Go,Oa,this.up):Qi.lookAt(Oa,Go,this.up),this.quaternion.setFromRotationMatrix(Qi),s&&(Qi.extractRotation(s.matrixWorld),Gr.setFromRotationMatrix(Qi),this.quaternion.premultiply(Gr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(gd),Wr.child=t,this.dispatchEvent(Wr),Wr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wm),Vc.child=t,this.dispatchEvent(Vc),Vc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(gd),Wr.child=t,this.dispatchEvent(Wr),Wr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Go,t,Vm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Go,Gm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Le.DEFAULT_UP=new F(0,1,0);Le.DEFAULT_MATRIX_AUTO_UPDATE=!0;Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var bi=new F,ts=new F,Gc=new F,es=new F,Xr=new F,qr=new F,xd=new F,Wc=new F,Xc=new F,qc=new F,Yc=new We,$c=new We,Zc=new We,Rs=class n{constructor(t=new F,e=new F,i=new F){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),bi.subVectors(t,e),s.cross(bi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){bi.subVectors(s,e),ts.subVectors(i,e),Gc.subVectors(t,e);let o=bi.dot(bi),a=bi.dot(ts),l=bi.dot(Gc),c=ts.dot(ts),h=ts.dot(Gc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,es)===null?!1:es.x>=0&&es.y>=0&&es.x+es.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,es)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,es.x),l.addScaledVector(o,es.y),l.addScaledVector(a,es.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Yc.setScalar(0),$c.setScalar(0),Zc.setScalar(0),Yc.fromBufferAttribute(t,e),$c.fromBufferAttribute(t,i),Zc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Yc,r.x),o.addScaledVector($c,r.y),o.addScaledVector(Zc,r.z),o}static isFrontFacing(t,e,i,s){return bi.subVectors(i,e),ts.subVectors(t,e),bi.cross(ts).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bi.subVectors(this.c,this.b),ts.subVectors(this.a,this.b),bi.cross(ts).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Xr.subVectors(s,i),qr.subVectors(r,i),Wc.subVectors(t,i);let l=Xr.dot(Wc),c=qr.dot(Wc);if(l<=0&&c<=0)return e.copy(i);Xc.subVectors(t,s);let h=Xr.dot(Xc),u=qr.dot(Xc);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Xr,o);qc.subVectors(t,r);let f=Xr.dot(qc),g=qr.dot(qc);if(g>=0&&f<=g)return e.copy(r);let y=f*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(qr,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return xd.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(xd,a);let p=1/(m+y+d);return o=y*p,a=d*p,e.copy(i).addScaledVector(Xr,o).addScaledVector(qr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},vp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ts={h:0,s:0,l:0},Ba={h:0,s:0,l:0};function Kc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Xt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=dn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ce.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Ce.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ce.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Ce.workingColorSpace){if(t=Im(t,1),e=Mn(e,0,1),i=Mn(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Kc(o,r,t+1/3),this.g=Kc(o,r,t),this.b=Kc(o,r,t-1/3)}return Ce.toWorkingColorSpace(this,s),this}setStyle(t,e=dn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=dn){let i=vp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ls(t.r),this.g=ls(t.g),this.b=ls(t.b),this}copyLinearToSRGB(t){return this.r=oo(t.r),this.g=oo(t.g),this.b=oo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=dn){return Ce.fromWorkingColorSpace(Hn.copy(this),t),Math.round(Mn(Hn.r*255,0,255))*65536+Math.round(Mn(Hn.g*255,0,255))*256+Math.round(Mn(Hn.b*255,0,255))}getHexString(t=dn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ce.workingColorSpace){Ce.fromWorkingColorSpace(Hn.copy(this),e);let i=Hn.r,s=Hn.g,r=Hn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ce.workingColorSpace){return Ce.fromWorkingColorSpace(Hn.copy(this),e),t.r=Hn.r,t.g=Hn.g,t.b=Hn.b,t}getStyle(t=dn){Ce.fromWorkingColorSpace(Hn.copy(this),t);let e=Hn.r,i=Hn.g,s=Hn.b;return t!==dn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ts),this.setHSL(Ts.h+t,Ts.s+e,Ts.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ts),t.getHSL(Ba);let i=Lc(Ts.h,Ba.h,e),s=Lc(Ts.s,Ba.s,e),r=Lc(Ts.l,Ba.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Hn=new Xt;Xt.NAMES=vp;var Xm=0,Is=class extends Ps{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=as(),this.name="",this.blending=so,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uh,this.blendDst=na,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=lo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ed,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fr,this.stencilZFail=Fr,this.stencilZPass=Fr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==so&&(i.blending=this.blending),this.side!==Oi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==uh&&(i.blendSrc=this.blendSrc),this.blendDst!==na&&(i.blendDst=this.blendDst),this.blendEquation!==ss&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==lo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ed&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Fr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Fr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Xe=class extends Is{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=sp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},rs=qm();function qm(){let n=new ArrayBuffer(4),t=new Float32Array(n),e=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,s[l]=24,s[l|256]=24):(i[l]=31744,i[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function Ym(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=Mn(n,-65504,65504),rs.floatView[0]=n;let t=rs.uint32View[0],e=t>>23&511;return rs.baseTable[e]+((t&8388607)>>rs.shiftTable[e])}function $m(n){let t=n>>10;return rs.uint32View[0]=rs.mantissaTable[rs.offsetTable[t]+(n&1023)]+rs.exponentTable[t],rs.floatView[0]}var yp={toHalfFloat:Ym,fromHalfFloat:$m},fn=new F,ka=new xt,rn=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Zh,this.updateRanges=[],this.gpuType=Kn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ka.fromBufferAttribute(this,e),ka.applyMatrix3(t),this.setXY(e,ka.x,ka.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix3(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix4(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.applyNormalMatrix(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.transformDirection(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ui(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ge(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ui(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ui(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ui(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ui(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),i=Ge(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),i=Ge(i,this.array),s=Ge(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),i=Ge(i,this.array),s=Ge(s,this.array),r=Ge(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Zh&&(t.usage=this.usage),t}};var xl=class extends rn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var vl=class extends rn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ae=class extends rn{constructor(t,e,i){super(new Float32Array(t),e,i)}},Zm=0,di=new Me,Jc=new Le,Yr=new F,li=new Ei,Wo=new Ei,Rn=new F,He=class n extends Ps{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=as(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(xp(t)?vl:xl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ve().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return di.makeRotationFromQuaternion(t),this.applyMatrix4(di),this}rotateX(t){return di.makeRotationX(t),this.applyMatrix4(di),this}rotateY(t){return di.makeRotationY(t),this.applyMatrix4(di),this}rotateZ(t){return di.makeRotationZ(t),this.applyMatrix4(di),this}translate(t,e,i){return di.makeTranslation(t,e,i),this.applyMatrix4(di),this}scale(t,e,i){return di.makeScale(t,e,i),this.applyMatrix4(di),this}lookAt(t){return Jc.lookAt(t),Jc.updateMatrix(),this.applyMatrix4(Jc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yr).negate(),this.translate(Yr.x,Yr.y,Yr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ae(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];li.setFromBufferAttribute(r),this.morphTargetsRelative?(Rn.addVectors(this.boundingBox.min,li.min),this.boundingBox.expandByPoint(Rn),Rn.addVectors(this.boundingBox.max,li.max),this.boundingBox.expandByPoint(Rn)):(this.boundingBox.expandByPoint(li.min),this.boundingBox.expandByPoint(li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let i=this.boundingSphere.center;if(li.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Wo.setFromBufferAttribute(a),this.morphTargetsRelative?(Rn.addVectors(li.min,Wo.min),li.expandByPoint(Rn),Rn.addVectors(li.max,Wo.max),li.expandByPoint(Rn)):(li.expandByPoint(Wo.min),li.expandByPoint(Wo.max))}li.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Rn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Rn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Rn.fromBufferAttribute(a,c),l&&(Yr.fromBufferAttribute(t,c),Rn.add(Yr)),s=Math.max(s,i.distanceToSquared(Rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new rn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<i.count;I++)a[I]=new F,l[I]=new F;let c=new F,h=new F,u=new F,d=new xt,f=new xt,g=new xt,y=new F,m=new F;function p(I,w,b){c.fromBufferAttribute(i,I),h.fromBufferAttribute(i,w),u.fromBufferAttribute(i,b),d.fromBufferAttribute(r,I),f.fromBufferAttribute(r,w),g.fromBufferAttribute(r,b),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let T=1/(f.x*g.y-g.x*f.y);isFinite(T)&&(y.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(T),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(T),a[I].add(y),a[w].add(y),a[b].add(y),l[I].add(m),l[w].add(m),l[b].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let I=0,w=_.length;I<w;++I){let b=_[I],T=b.start,U=b.count;for(let N=T,k=T+U;N<k;N+=3)p(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let x=new F,v=new F,A=new F,S=new F;function C(I){A.fromBufferAttribute(s,I),S.copy(A);let w=a[I];x.copy(w),x.sub(A.multiplyScalar(A.dot(w))).normalize(),v.crossVectors(S,w);let T=v.dot(l[I])<0?-1:1;o.setXYZW(I,x.x,x.y,x.z,T)}for(let I=0,w=_.length;I<w;++I){let b=_[I],T=b.start,U=b.count;for(let N=T,k=T+U;N<k;N+=3)C(t.getX(N+0)),C(t.getX(N+1)),C(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new rn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new F,r=new F,o=new F,a=new F,l=new F,c=new F,h=new F,u=new F;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),y=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Rn.fromBufferAttribute(t,e),Rn.normalize(),t.setXYZ(e,Rn.x,Rn.y,Rn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?f=l[y]*a.data.stride+a.offset:f=l[y]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new rn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},vd=new Me,er=new tu,Ha=new cr,yd=new F,Va=new F,Ga=new F,Wa=new F,jc=new F,Xa=new F,_d=new F,qa=new F,ft=class extends Le{constructor(t=new He,e=new Xe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Xa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(jc.fromBufferAttribute(u,t),o?Xa.addScaledVector(jc,h):Xa.addScaledVector(jc.sub(e),h))}e.add(Xa)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ha.copy(i.boundingSphere),Ha.applyMatrix4(r),er.copy(t.ray).recast(t.near),!(Ha.containsPoint(er.origin)===!1&&(er.intersectSphere(Ha,yd)===null||er.origin.distanceToSquared(yd)>(t.far-t.near)**2))&&(vd.copy(r).invert(),er.copy(t.ray).applyMatrix4(vd),!(i.boundingBox!==null&&er.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,er)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=d.length;g<y;g++){let m=d[g],p=o[m.materialIndex],_=Math.max(m.start,f.start),x=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=_,A=x;v<A;v+=3){let S=a.getX(v),C=a.getX(v+1),I=a.getX(v+2);s=Ya(this,p,t,i,c,h,u,S,C,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let _=a.getX(m),x=a.getX(m+1),v=a.getX(m+2);s=Ya(this,o,t,i,c,h,u,_,x,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=d.length;g<y;g++){let m=d[g],p=o[m.materialIndex],_=Math.max(m.start,f.start),x=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=_,A=x;v<A;v+=3){let S=v,C=v+1,I=v+2;s=Ya(this,p,t,i,c,h,u,S,C,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let _=m,x=m+1,v=m+2;s=Ya(this,o,t,i,c,h,u,_,x,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Km(n,t,e,i,s,r,o,a){let l;if(t.side===Cn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Oi,a),l===null)return null;qa.copy(a),qa.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(qa);return c<e.near||c>e.far?null:{distance:c,point:qa.clone(),object:n}}function Ya(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Va),n.getVertexPosition(l,Ga),n.getVertexPosition(c,Wa);let h=Km(n,t,e,i,Va,Ga,Wa,_d);if(h){let u=new F;Rs.getBarycoord(_d,Va,Ga,Wa,u),s&&(h.uv=Rs.getInterpolatedAttribute(s,a,l,c,u,new xt)),r&&(h.uv1=Rs.getInterpolatedAttribute(r,a,l,c,u,new xt)),o&&(h.normal=Rs.getInterpolatedAttribute(o,a,l,c,u,new F),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new F,materialIndex:0};Rs.getNormal(Va,Ga,Wa,d.normal),h.face=d,h.barycoord=u}return h}var De=class n extends He{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(u,2));function g(y,m,p,_,x,v,A,S,C,I,w){let b=v/C,T=A/I,U=v/2,N=A/2,k=S/2,q=C+1,G=I+1,ut=0,K=0,_t=new F;for(let B=0;B<G;B++){let D=B*T-N;for(let it=0;it<q;it++){let Ct=it*b-U;_t[y]=Ct*_,_t[m]=D*x,_t[p]=k,c.push(_t.x,_t.y,_t.z),_t[y]=0,_t[m]=0,_t[p]=S>0?1:-1,h.push(_t.x,_t.y,_t.z),u.push(it/C),u.push(1-B/I),ut+=1}}for(let B=0;B<I;B++)for(let D=0;D<C;D++){let it=d+D+q*B,Ct=d+D+q*(B+1),Z=d+(D+1)+q*(B+1),tt=d+(D+1)+q*B;l.push(it,Ct,tt),l.push(Ct,Z,tt),K+=6}a.addGroup(f,K,w),f+=K,d+=ut}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function po(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function $n(n){let t={};for(let e=0;e<n.length;e++){let i=po(n[e]);for(let s in i)t[s]=i[s]}return t}function Jm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function _p(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ce.workingColorSpace}var jm={clone:po,merge:$n},Qm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,je=class extends Is{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qm,this.fragmentShader=tg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=po(t.uniforms),this.uniformsGroups=Jm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},yl=class extends Le{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=os}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},As=new F,Md=new xt,bd=new xt,Zn=class extends yl{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Kh*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Dc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Kh*2*Math.atan(Math.tan(Dc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){As.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(As.x,As.y).multiplyScalar(-t/As.z),As.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(As.x,As.y).multiplyScalar(-t/As.z)}getViewSize(t,e){return this.getViewBounds(t,Md,bd),e.subVectors(bd,Md)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Dc*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},$r=-90,Zr=1,eu=class extends Le{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Zn($r,Zr,t,e);s.layers=this.layers,this.add(s);let r=new Zn($r,Zr,t,e);r.layers=this.layers,this.add(r);let o=new Zn($r,Zr,t,e);o.layers=this.layers,this.add(o);let a=new Zn($r,Zr,t,e);a.layers=this.layers,this.add(a);let l=new Zn($r,Zr,t,e);l.layers=this.layers,this.add(l);let c=new Zn($r,Zr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===os)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===fl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=y,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},_l=class extends Vn{constructor(t,e,i,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:co,super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},nu=class extends Fn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new _l(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:zn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new De(5,5,5),r=new je({name:"CubemapFromEquirect",uniforms:po(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Cn,blending:Cs});r.uniforms.tEquirect.value=e;let o=new ft(s,r),a=e.minFilter;return e.minFilter===zi&&(e.minFilter=zn),new eu(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Qc=new F,eg=new F,ng=new ve,is=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Qc.subVectors(i,e).cross(eg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Qc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||ng.getNormalMatrix(t),s=this.coplanarPoint(Qc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},nr=new cr,$a=new F,hr=class{constructor(t=new is,e=new is,i=new is,s=new is,r=new is,o=new is){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=os){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],y=s[10],m=s[11],p=s[12],_=s[13],x=s[14],v=s[15];if(i[0].setComponents(l-r,d-c,m-f,v-p).normalize(),i[1].setComponents(l+r,d+c,m+f,v+p).normalize(),i[2].setComponents(l+o,d+h,m+g,v+_).normalize(),i[3].setComponents(l-o,d-h,m-g,v-_).normalize(),i[4].setComponents(l-a,d-u,m-y,v-x).normalize(),e===os)i[5].setComponents(l+a,d+u,m+y,v+x).normalize();else if(e===fl)i[5].setComponents(a,u,y,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),nr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),nr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(nr)}intersectsSprite(t){return nr.center.set(0,0,0),nr.radius=.7071067811865476,nr.applyMatrix4(t.matrixWorld),this.intersectsSphere(nr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if($a.x=s.normal.x>0?t.max.x:t.min.x,$a.y=s.normal.y>0?t.max.y:t.min.y,$a.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint($a)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Mp(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function ig(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],y=u[f];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++d,u[d]=y)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let y=u[f];n.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var ui=class n extends He{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],y=[],m=[];for(let p=0;p<h;p++){let _=p*d-o;for(let x=0;x<c;x++){let v=x*u-r;g.push(v,-_,0),y.push(0,0,1),m.push(x/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<a;_++){let x=_+c*p,v=_+c*(p+1),A=_+1+c*(p+1),S=_+1+c*p;f.push(x,v,S),f.push(v,A,S)}this.setIndex(f),this.setAttribute("position",new ae(g,3)),this.setAttribute("normal",new ae(y,3)),this.setAttribute("uv",new ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},sg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rg=`#ifdef USE_ALPHAHASH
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
#endif`,og=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ag=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,ug=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fg=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,dg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xg=`#ifdef USE_IRIDESCENCE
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
#endif`,vg=`#ifdef USE_BUMPMAP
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
#endif`,yg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_g=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Eg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Sg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,wg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Tg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Ag=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Rg=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Cg=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Pg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ig=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ug="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ng=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Fg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Og=`#ifdef USE_ENVMAP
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
#endif`,Bg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Hg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,qg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,Kg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Jg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ex=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,nx=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,ix=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,sx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,rx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ox=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ax=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ux=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dx=`#if defined( USE_POINTS_UV )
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
#endif`,px=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yx=`#ifdef USE_MORPHTARGETS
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
#endif`,_x=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,bx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ex=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Tx=`#ifdef USE_NORMALMAP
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
#endif`,Ax=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Px=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ix=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Lx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ux=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Nx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ox=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,kx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Hx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Vx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Gx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wx=`#ifdef USE_SKINNING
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
#endif`,Xx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qx=`#ifdef USE_SKINNING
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
#endif`,Yx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$x=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jx=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,jx=`#ifdef USE_TRANSMISSION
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
#endif`,Qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ev=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,iv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sv=`uniform sampler2D t2D;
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
}`,rv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ov=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,av=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cv=`#include <common>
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
}`,hv=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,uv=`#define DISTANCE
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
}`,fv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,dv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mv=`uniform float scale;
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
}`,gv=`uniform vec3 diffuse;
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
}`,xv=`#include <common>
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
}`,vv=`uniform vec3 diffuse;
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
}`,yv=`#define LAMBERT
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
}`,_v=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Mv=`#define MATCAP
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
}`,bv=`#define MATCAP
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
}`,Ev=`#define NORMAL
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
}`,Sv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,wv=`#define PHONG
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
}`,Tv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Av=`#define STANDARD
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
}`,Rv=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Cv=`#define TOON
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
}`,Pv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Iv=`uniform float size;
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
}`,Dv=`uniform vec3 diffuse;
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
}`,Lv=`#include <common>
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
}`,Uv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Nv=`uniform float rotation;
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
}`,zv=`uniform vec3 diffuse;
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
}`,_e={alphahash_fragment:sg,alphahash_pars_fragment:rg,alphamap_fragment:og,alphamap_pars_fragment:ag,alphatest_fragment:lg,alphatest_pars_fragment:cg,aomap_fragment:hg,aomap_pars_fragment:ug,batching_pars_vertex:fg,batching_vertex:dg,begin_vertex:pg,beginnormal_vertex:mg,bsdfs:gg,iridescence_fragment:xg,bumpmap_pars_fragment:vg,clipping_planes_fragment:yg,clipping_planes_pars_fragment:_g,clipping_planes_pars_vertex:Mg,clipping_planes_vertex:bg,color_fragment:Eg,color_pars_fragment:Sg,color_pars_vertex:wg,color_vertex:Tg,common:Ag,cube_uv_reflection_fragment:Rg,defaultnormal_vertex:Cg,displacementmap_pars_vertex:Pg,displacementmap_vertex:Ig,emissivemap_fragment:Dg,emissivemap_pars_fragment:Lg,colorspace_fragment:Ug,colorspace_pars_fragment:Ng,envmap_fragment:zg,envmap_common_pars_fragment:Fg,envmap_pars_fragment:Og,envmap_pars_vertex:Bg,envmap_physical_pars_fragment:Kg,envmap_vertex:kg,fog_vertex:Hg,fog_pars_vertex:Vg,fog_fragment:Gg,fog_pars_fragment:Wg,gradientmap_pars_fragment:Xg,lightmap_pars_fragment:qg,lights_lambert_fragment:Yg,lights_lambert_pars_fragment:$g,lights_pars_begin:Zg,lights_toon_fragment:Jg,lights_toon_pars_fragment:jg,lights_phong_fragment:Qg,lights_phong_pars_fragment:tx,lights_physical_fragment:ex,lights_physical_pars_fragment:nx,lights_fragment_begin:ix,lights_fragment_maps:sx,lights_fragment_end:rx,logdepthbuf_fragment:ox,logdepthbuf_pars_fragment:ax,logdepthbuf_pars_vertex:lx,logdepthbuf_vertex:cx,map_fragment:hx,map_pars_fragment:ux,map_particle_fragment:fx,map_particle_pars_fragment:dx,metalnessmap_fragment:px,metalnessmap_pars_fragment:mx,morphinstance_vertex:gx,morphcolor_vertex:xx,morphnormal_vertex:vx,morphtarget_pars_vertex:yx,morphtarget_vertex:_x,normal_fragment_begin:Mx,normal_fragment_maps:bx,normal_pars_fragment:Ex,normal_pars_vertex:Sx,normal_vertex:wx,normalmap_pars_fragment:Tx,clearcoat_normal_fragment_begin:Ax,clearcoat_normal_fragment_maps:Rx,clearcoat_pars_fragment:Cx,iridescence_pars_fragment:Px,opaque_fragment:Ix,packing:Dx,premultiplied_alpha_fragment:Lx,project_vertex:Ux,dithering_fragment:Nx,dithering_pars_fragment:zx,roughnessmap_fragment:Fx,roughnessmap_pars_fragment:Ox,shadowmap_pars_fragment:Bx,shadowmap_pars_vertex:kx,shadowmap_vertex:Hx,shadowmask_pars_fragment:Vx,skinbase_vertex:Gx,skinning_pars_vertex:Wx,skinning_vertex:Xx,skinnormal_vertex:qx,specularmap_fragment:Yx,specularmap_pars_fragment:$x,tonemapping_fragment:Zx,tonemapping_pars_fragment:Kx,transmission_fragment:Jx,transmission_pars_fragment:jx,uv_pars_fragment:Qx,uv_pars_vertex:tv,uv_vertex:ev,worldpos_vertex:nv,background_vert:iv,background_frag:sv,backgroundCube_vert:rv,backgroundCube_frag:ov,cube_vert:av,cube_frag:lv,depth_vert:cv,depth_frag:hv,distanceRGBA_vert:uv,distanceRGBA_frag:fv,equirect_vert:dv,equirect_frag:pv,linedashed_vert:mv,linedashed_frag:gv,meshbasic_vert:xv,meshbasic_frag:vv,meshlambert_vert:yv,meshlambert_frag:_v,meshmatcap_vert:Mv,meshmatcap_frag:bv,meshnormal_vert:Ev,meshnormal_frag:Sv,meshphong_vert:wv,meshphong_frag:Tv,meshphysical_vert:Av,meshphysical_frag:Rv,meshtoon_vert:Cv,meshtoon_frag:Pv,points_vert:Iv,points_frag:Dv,shadow_vert:Lv,shadow_frag:Uv,sprite_vert:Nv,sprite_frag:zv},Lt={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ve}},envmap:{envMap:{value:null},envMapRotation:{value:new ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ve},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0},uvTransform:{value:new ve}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}}},Di={basic:{uniforms:$n([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:$n([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:$n([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:$n([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:$n([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:$n([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:$n([Lt.points,Lt.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:$n([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:$n([Lt.common,Lt.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:$n([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:$n([Lt.sprite,Lt.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ve}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distanceRGBA:{uniforms:$n([Lt.common,Lt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distanceRGBA_vert,fragmentShader:_e.distanceRGBA_frag},shadow:{uniforms:$n([Lt.lights,Lt.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};Di.physical={uniforms:$n([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ve},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ve},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ve},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ve},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ve},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ve}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};var Za={r:0,b:0,g:0},ir=new Jn,Fv=new Me;function Ov(n,t,e,i,s,r,o){let a=new Xt(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(_){let x=_.isScene===!0?_.background:null;return x&&x.isTexture&&(x=(_.backgroundBlurriness>0?e:t).get(x)),x}function y(_){let x=!1,v=g(_);v===null?p(a,l):v&&v.isColor&&(p(v,1),x=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(_,x){let v=g(x);v&&(v.isCubeTexture||v.mapping===zl)?(h===void 0&&(h=new ft(new De(1,1,1),new je({name:"BackgroundCubeMaterial",uniforms:po(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,S,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ir.copy(x.backgroundRotation),ir.x*=-1,ir.y*=-1,ir.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ir.y*=-1,ir.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Fv.makeRotationFromEuler(ir)),h.material.toneMapped=Ce.getTransfer(v.colorSpace)!==Ve,(u!==v||d!==v.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=n.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new ft(new ui(2,2),new je({name:"BackgroundMaterial",uniforms:po(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Ce.getTransfer(v.colorSpace)!==Ve,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,f=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,x){_.getRGB(Za,_p(n)),i.buffers.color.setClear(Za.r,Za.g,Za.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(_,x=1){a.set(_),l=x,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(a,l)},render:y,addToRenderList:m}}function Bv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(b,T,U,N,k){let q=!1,G=u(N,U,T);r!==G&&(r=G,c(r.object)),q=f(b,N,U,k),q&&g(b,N,U,k),k!==null&&t.update(k,n.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,v(b,T,U,N),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return n.createVertexArray()}function c(b){return n.bindVertexArray(b)}function h(b){return n.deleteVertexArray(b)}function u(b,T,U){let N=U.wireframe===!0,k=i[b.id];k===void 0&&(k={},i[b.id]=k);let q=k[T.id];q===void 0&&(q={},k[T.id]=q);let G=q[N];return G===void 0&&(G=d(l()),q[N]=G),G}function d(b){let T=[],U=[],N=[];for(let k=0;k<e;k++)T[k]=0,U[k]=0,N[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:U,attributeDivisors:N,object:b,attributes:{},index:null}}function f(b,T,U,N){let k=r.attributes,q=T.attributes,G=0,ut=U.getAttributes();for(let K in ut)if(ut[K].location>=0){let B=k[K],D=q[K];if(D===void 0&&(K==="instanceMatrix"&&b.instanceMatrix&&(D=b.instanceMatrix),K==="instanceColor"&&b.instanceColor&&(D=b.instanceColor)),B===void 0||B.attribute!==D||D&&B.data!==D.data)return!0;G++}return r.attributesNum!==G||r.index!==N}function g(b,T,U,N){let k={},q=T.attributes,G=0,ut=U.getAttributes();for(let K in ut)if(ut[K].location>=0){let B=q[K];B===void 0&&(K==="instanceMatrix"&&b.instanceMatrix&&(B=b.instanceMatrix),K==="instanceColor"&&b.instanceColor&&(B=b.instanceColor));let D={};D.attribute=B,B&&B.data&&(D.data=B.data),k[K]=D,G++}r.attributes=k,r.attributesNum=G,r.index=N}function y(){let b=r.newAttributes;for(let T=0,U=b.length;T<U;T++)b[T]=0}function m(b){p(b,0)}function p(b,T){let U=r.newAttributes,N=r.enabledAttributes,k=r.attributeDivisors;U[b]=1,N[b]===0&&(n.enableVertexAttribArray(b),N[b]=1),k[b]!==T&&(n.vertexAttribDivisor(b,T),k[b]=T)}function _(){let b=r.newAttributes,T=r.enabledAttributes;for(let U=0,N=T.length;U<N;U++)T[U]!==b[U]&&(n.disableVertexAttribArray(U),T[U]=0)}function x(b,T,U,N,k,q,G){G===!0?n.vertexAttribIPointer(b,T,U,k,q):n.vertexAttribPointer(b,T,U,N,k,q)}function v(b,T,U,N){y();let k=N.attributes,q=U.getAttributes(),G=T.defaultAttributeValues;for(let ut in q){let K=q[ut];if(K.location>=0){let _t=k[ut];if(_t===void 0&&(ut==="instanceMatrix"&&b.instanceMatrix&&(_t=b.instanceMatrix),ut==="instanceColor"&&b.instanceColor&&(_t=b.instanceColor)),_t!==void 0){let B=_t.normalized,D=_t.itemSize,it=t.get(_t);if(it===void 0)continue;let Ct=it.buffer,Z=it.type,tt=it.bytesPerElement,dt=Z===n.INT||Z===n.UNSIGNED_INT||_t.gpuType===Ou;if(_t.isInterleavedBufferAttribute){let et=_t.data,rt=et.stride,mt=_t.offset;if(et.isInstancedInterleavedBuffer){for(let gt=0;gt<K.locationSize;gt++)p(K.location+gt,et.meshPerAttribute);b.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let gt=0;gt<K.locationSize;gt++)m(K.location+gt);n.bindBuffer(n.ARRAY_BUFFER,Ct);for(let gt=0;gt<K.locationSize;gt++)x(K.location+gt,D/K.locationSize,Z,B,rt*tt,(mt+D/K.locationSize*gt)*tt,dt)}else{if(_t.isInstancedBufferAttribute){for(let et=0;et<K.locationSize;et++)p(K.location+et,_t.meshPerAttribute);b.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let et=0;et<K.locationSize;et++)m(K.location+et);n.bindBuffer(n.ARRAY_BUFFER,Ct);for(let et=0;et<K.locationSize;et++)x(K.location+et,D/K.locationSize,Z,B,D*tt,D/K.locationSize*et*tt,dt)}}else if(G!==void 0){let B=G[ut];if(B!==void 0)switch(B.length){case 2:n.vertexAttrib2fv(K.location,B);break;case 3:n.vertexAttrib3fv(K.location,B);break;case 4:n.vertexAttrib4fv(K.location,B);break;default:n.vertexAttrib1fv(K.location,B)}}}}_()}function A(){I();for(let b in i){let T=i[b];for(let U in T){let N=T[U];for(let k in N)h(N[k].object),delete N[k];delete T[U]}delete i[b]}}function S(b){if(i[b.id]===void 0)return;let T=i[b.id];for(let U in T){let N=T[U];for(let k in N)h(N[k].object),delete N[k];delete T[U]}delete i[b.id]}function C(b){for(let T in i){let U=i[T];if(U[b.id]===void 0)continue;let N=U[b.id];for(let k in N)h(N[k].object),delete N[k];delete U[b.id]}}function I(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:w,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfProgram:C,initAttributes:y,enableAttribute:m,disableUnusedAttributes:_}}function kv(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,i,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let g=0;for(let y=0;y<u;y++)g+=h[y]*d[y];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Hv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==ci&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let I=C===ki&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==cs&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Kn&&!I)}function l(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:A,maxSamples:S}}function Vv(n){let t=this,e=null,i=0,s=!1,r=!1,o=new is,a=new ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let _=r?0:i,x=_*4,v=p.clippingState||null;l.value=v,v=h(g,d,x,f);for(let A=0;A!==x;++A)v[A]=e[A];p.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,g){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let p=f+y*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,v=f;x!==y;++x,v+=4)o.copy(u[x]).applyMatrix4(_,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}function Gv(n){let t=new WeakMap;function e(o,a){return a===yh?o.mapping=co:a===_h&&(o.mapping=ho),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===yh||a===_h)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new nu(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var ur=class extends yl{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},no=4,Ed=[.125,.215,.35,.446,.526,.582],or=20,th=new ur,Sd=new Xt,eh=null,nh=0,ih=0,sh=!1,rr=(1+Math.sqrt(5))/2,Kr=1/rr,wd=[new F(-rr,Kr,0),new F(rr,Kr,0),new F(-Kr,0,rr),new F(Kr,0,rr),new F(0,rr,-Kr),new F(0,rr,Kr),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],mo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){eh=this._renderer.getRenderTarget(),nh=this._renderer.getActiveCubeFace(),ih=this._renderer.getActiveMipmapLevel(),sh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ad(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(eh,nh,ih),this._renderer.xr.enabled=sh,t.scissorTest=!1,Ka(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===co||t.mapping===ho?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),eh=this._renderer.getRenderTarget(),nh=this._renderer.getActiveCubeFace(),ih=this._renderer.getActiveMipmapLevel(),sh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:zn,minFilter:zn,generateMipmaps:!1,type:ki,format:ci,colorSpace:_o,depthBuffer:!1},s=Td(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Td(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Wv(r)),this._blurMaterial=Xv(r,t,e)}return s}_compileMaterial(t){let e=new ft(this._lodPlanes[0],t);this._renderer.compile(e,th)}_sceneToCubeUV(t,e,i,s){let a=new Zn(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Sd),h.toneMapping=Fi,h.autoClear=!1;let f=new Xe({name:"PMREM.Background",side:Cn,depthWrite:!1,depthTest:!1}),g=new ft(new De,f),y=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,y=!0):(f.color.copy(Sd),y=!0);for(let p=0;p<6;p++){let _=p%3;_===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):_===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let x=this._cubeSize;Ka(s,_*x,p>2?x:0,x,x),h.setRenderTarget(s),y&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===co||t.mapping===ho;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ad());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ft(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Ka(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,th)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=wd[(s-r-1)%wd.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ft(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*or-1),y=r/g,m=isFinite(r)?1+Math.floor(h*y):or;m>or&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${or}`);let p=[],_=0;for(let C=0;C<or;++C){let I=C/y,w=Math.exp(-I*I/2);p.push(w),C===0?_+=w:C<m&&(_+=2*w)}for(let C=0;C<p.length;C++)p[C]=p[C]/_;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-i;let v=this._sizeLods[s],A=3*v*(s>x-no?s-x+no:0),S=4*(this._cubeSize-v);Ka(e,A,S,3*v,2*v),l.setRenderTarget(e),l.render(u,th)}};function Wv(n){let t=[],e=[],i=[],s=n,r=n-no+1+Ed.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-no?l=Ed[o-n+no-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,y=3,m=2,p=1,_=new Float32Array(y*g*f),x=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let S=0;S<f;S++){let C=S%3*2/3-1,I=S>2?0:-1,w=[C,I,0,C+2/3,I,0,C+2/3,I+1,0,C,I,0,C+2/3,I+1,0,C,I+1,0];_.set(w,y*g*S),x.set(d,m*g*S);let b=[S,S,S,S,S,S];v.set(b,p*g*S)}let A=new He;A.setAttribute("position",new rn(_,y)),A.setAttribute("uv",new rn(x,m)),A.setAttribute("faceIndex",new rn(v,p)),t.push(A),s>no&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Td(n,t,e){let i=new Fn(n,t,e);return i.texture.mapping=zl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ka(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Xv(n,t,e){let i=new Float32Array(or),s=new F(0,1,0);return new je({name:"SphericalGaussianBlur",defines:{n:or,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Wu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Cs,depthTest:!1,depthWrite:!1})}function Ad(){return new je({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Cs,depthTest:!1,depthWrite:!1})}function Rd(){return new je({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Cs,depthTest:!1,depthWrite:!1})}function Wu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function qv(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===yh||l===_h,h=l===co||l===ho;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new mo(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new mo(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Yv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ko("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function $v(n,t,e,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let y=d.morphAttributes[g];for(let m=0,p=y.length;m<p;m++)t.remove(y[m])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],n.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let y=f[g];for(let m=0,p=y.length;m<p;m++)t.update(y[m],n.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,g=u.attributes.position,y=0;if(f!==null){let _=f.array;y=f.version;for(let x=0,v=_.length;x<v;x+=3){let A=_[x+0],S=_[x+1],C=_[x+2];d.push(A,S,S,C,C,A)}}else if(g!==void 0){let _=g.array;y=g.version;for(let x=0,v=_.length/3-1;x<v;x+=3){let A=x+0,S=x+1,C=x+2;d.push(A,S,S,C,C,A)}}else return;let m=new(xp(d)?vl:xl)(d,1);m.version=y;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Zv(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*o),e.update(f,i,1)}function c(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,d*o,g),e.update(f,i,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,i,1)}function u(d,f,g,y){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],y[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,y,0,g);let p=0;for(let _=0;_<g;_++)p+=f[_]*y[_];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Kv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Jv(n,t,e){let i=new WeakMap,s=new We;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let w=function(){C.dispose(),i.delete(a),a.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],x=0;f===!0&&(x=1),g===!0&&(x=2),y===!0&&(x=3);let v=a.attributes.position.count*x,A=1;v>t.maxTextureSize&&(A=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let S=new Float32Array(v*A*4*u),C=new ml(S,v,A,u);C.type=Kn,C.needsUpdate=!0;let I=x*4;for(let b=0;b<u;b++){let T=m[b],U=p[b],N=_[b],k=v*A*4*b;for(let q=0;q<T.count;q++){let G=q*I;f===!0&&(s.fromBufferAttribute(T,q),S[k+G+0]=s.x,S[k+G+1]=s.y,S[k+G+2]=s.z,S[k+G+3]=0),g===!0&&(s.fromBufferAttribute(U,q),S[k+G+4]=s.x,S[k+G+5]=s.y,S[k+G+6]=s.z,S[k+G+7]=0),y===!0&&(s.fromBufferAttribute(N,q),S[k+G+8]=s.x,S[k+G+9]=s.y,S[k+G+10]=s.z,S[k+G+11]=N.itemSize===4?s.w:1)}}d={count:u,texture:C,size:new xt(v,A)},i.set(a,d),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function jv(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Ml=class extends Vn{constructor(t,e,i,s,r,o,a,l,c,h=ro){if(h!==ro&&h!==fo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===ro&&(i=lr),i===void 0&&h===fo&&(i=uo),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Pn,this.minFilter=l!==void 0?l:Pn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},bp=new Vn,Cd=new Ml(1,1),Ep=new ml,Sp=new Qh,wp=new _l,Pd=[],Id=[],Dd=new Float32Array(16),Ld=new Float32Array(9),Ud=new Float32Array(4);function bo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Pd[s];if(r===void 0&&(r=new Float32Array(s),Pd[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function bn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function En(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ol(n,t){let e=Id[t];e===void 0&&(e=new Int32Array(t),Id[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Qv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function t1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(bn(e,t))return;n.uniform2fv(this.addr,t),En(e,t)}}function e1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(bn(e,t))return;n.uniform3fv(this.addr,t),En(e,t)}}function n1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(bn(e,t))return;n.uniform4fv(this.addr,t),En(e,t)}}function i1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(bn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),En(e,t)}else{if(bn(e,i))return;Ud.set(i),n.uniformMatrix2fv(this.addr,!1,Ud),En(e,i)}}function s1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(bn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),En(e,t)}else{if(bn(e,i))return;Ld.set(i),n.uniformMatrix3fv(this.addr,!1,Ld),En(e,i)}}function r1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(bn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),En(e,t)}else{if(bn(e,i))return;Dd.set(i),n.uniformMatrix4fv(this.addr,!1,Dd),En(e,i)}}function o1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function a1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(bn(e,t))return;n.uniform2iv(this.addr,t),En(e,t)}}function l1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(bn(e,t))return;n.uniform3iv(this.addr,t),En(e,t)}}function c1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(bn(e,t))return;n.uniform4iv(this.addr,t),En(e,t)}}function h1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function u1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(bn(e,t))return;n.uniform2uiv(this.addr,t),En(e,t)}}function f1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(bn(e,t))return;n.uniform3uiv(this.addr,t),En(e,t)}}function d1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(bn(e,t))return;n.uniform4uiv(this.addr,t),En(e,t)}}function p1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Cd.compareFunction=gp,r=Cd):r=bp,e.setTexture2D(t||r,s)}function m1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Sp,s)}function g1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||wp,s)}function x1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Ep,s)}function v1(n){switch(n){case 5126:return Qv;case 35664:return t1;case 35665:return e1;case 35666:return n1;case 35674:return i1;case 35675:return s1;case 35676:return r1;case 5124:case 35670:return o1;case 35667:case 35671:return a1;case 35668:case 35672:return l1;case 35669:case 35673:return c1;case 5125:return h1;case 36294:return u1;case 36295:return f1;case 36296:return d1;case 35678:case 36198:case 36298:case 36306:case 35682:return p1;case 35679:case 36299:case 36307:return m1;case 35680:case 36300:case 36308:case 36293:return g1;case 36289:case 36303:case 36311:case 36292:return x1}}function y1(n,t){n.uniform1fv(this.addr,t)}function _1(n,t){let e=bo(t,this.size,2);n.uniform2fv(this.addr,e)}function M1(n,t){let e=bo(t,this.size,3);n.uniform3fv(this.addr,e)}function b1(n,t){let e=bo(t,this.size,4);n.uniform4fv(this.addr,e)}function E1(n,t){let e=bo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function S1(n,t){let e=bo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function w1(n,t){let e=bo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function T1(n,t){n.uniform1iv(this.addr,t)}function A1(n,t){n.uniform2iv(this.addr,t)}function R1(n,t){n.uniform3iv(this.addr,t)}function C1(n,t){n.uniform4iv(this.addr,t)}function P1(n,t){n.uniform1uiv(this.addr,t)}function I1(n,t){n.uniform2uiv(this.addr,t)}function D1(n,t){n.uniform3uiv(this.addr,t)}function L1(n,t){n.uniform4uiv(this.addr,t)}function U1(n,t,e){let i=this.cache,s=t.length,r=Ol(e,s);bn(i,r)||(n.uniform1iv(this.addr,r),En(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||bp,r[o])}function N1(n,t,e){let i=this.cache,s=t.length,r=Ol(e,s);bn(i,r)||(n.uniform1iv(this.addr,r),En(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Sp,r[o])}function z1(n,t,e){let i=this.cache,s=t.length,r=Ol(e,s);bn(i,r)||(n.uniform1iv(this.addr,r),En(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||wp,r[o])}function F1(n,t,e){let i=this.cache,s=t.length,r=Ol(e,s);bn(i,r)||(n.uniform1iv(this.addr,r),En(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Ep,r[o])}function O1(n){switch(n){case 5126:return y1;case 35664:return _1;case 35665:return M1;case 35666:return b1;case 35674:return E1;case 35675:return S1;case 35676:return w1;case 5124:case 35670:return T1;case 35667:case 35671:return A1;case 35668:case 35672:return R1;case 35669:case 35673:return C1;case 5125:return P1;case 36294:return I1;case 36295:return D1;case 36296:return L1;case 35678:case 36198:case 36298:case 36306:case 35682:return U1;case 35679:case 36299:case 36307:return N1;case 35680:case 36300:case 36308:case 36293:return z1;case 36289:case 36303:case 36311:case 36292:return F1}}var iu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=v1(e.type)}},su=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=O1(e.type)}},ru=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},rh=/(\w+)(\])?(\[|\.)?/g;function Nd(n,t){n.seq.push(t),n.map[t.id]=t}function B1(n,t,e){let i=n.name,s=i.length;for(rh.lastIndex=0;;){let r=rh.exec(i),o=rh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Nd(e,c===void 0?new iu(a,n,t):new su(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new ru(a),Nd(e,u)),e=u}}}var ao=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);B1(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function zd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var k1=37297,H1=0;function V1(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Fd=new ve;function G1(n){Ce._getMatrix(Fd,Ce.workingColorSpace,n);let t=`mat3( ${Fd.elements.map(e=>e.toFixed(4))} )`;switch(Ce.getTransfer(n)){case Fl:return[t,"LinearTransferOETF"];case Ve:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Od(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+V1(n.getShaderSource(t),o)}else return s}function W1(n,t){let e=G1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function X1(n,t){let e;switch(t){case dm:e="Linear";break;case pm:e="Reinhard";break;case mm:e="Cineon";break;case gm:e="ACESFilmic";break;case vm:e="AgX";break;case ym:e="Neutral";break;case xm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ja=new F;function q1(){Ce.getLuminanceCoefficients(Ja);let n=Ja.x.toFixed(4),t=Ja.y.toFixed(4),e=Ja.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Y1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Jo).join(`
`)}function $1(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Z1(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Jo(n){return n!==""}function Bd(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function kd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var K1=/^[ \t]*#include +<([\w\d./]+)>/gm;function ou(n){return n.replace(K1,j1)}var J1=new Map;function j1(n,t){let e=_e[t];if(e===void 0){let i=J1.get(t);if(i!==void 0)e=_e[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return ou(e)}var Q1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hd(n){return n.replace(Q1,ty)}function ty(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Vd(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function ey(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ip?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Nu?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ns&&(t="SHADOWMAP_TYPE_VSM"),t}function ny(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case co:case ho:t="ENVMAP_TYPE_CUBE";break;case zl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function iy(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case ho:t="ENVMAP_MODE_REFRACTION";break}return t}function sy(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case sp:t="ENVMAP_BLENDING_MULTIPLY";break;case um:t="ENVMAP_BLENDING_MIX";break;case fm:t="ENVMAP_BLENDING_ADD";break}return t}function ry(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function oy(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=ey(e),c=ny(e),h=iy(e),u=sy(e),d=ry(e),f=Y1(e),g=$1(r),y=s.createProgram(),m,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Jo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Jo).join(`
`),p.length>0&&(p+=`
`)):(m=[Vd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Jo).join(`
`),p=[Vd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Fi?"#define TONE_MAPPING":"",e.toneMapping!==Fi?_e.tonemapping_pars_fragment:"",e.toneMapping!==Fi?X1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,W1("linearToOutputTexel",e.outputColorSpace),q1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Jo).join(`
`)),o=ou(o),o=Bd(o,e),o=kd(o,e),a=ou(a),a=Bd(a,e),a=kd(a,e),o=Hd(o),a=Hd(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===nd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===nd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=_+m+o,v=_+p+a,A=zd(s,s.VERTEX_SHADER,x),S=zd(s,s.FRAGMENT_SHADER,v);s.attachShader(y,A),s.attachShader(y,S),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function C(T){if(n.debug.checkShaderErrors){let U=s.getProgramInfoLog(y).trim(),N=s.getShaderInfoLog(A).trim(),k=s.getShaderInfoLog(S).trim(),q=!0,G=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,y,A,S);else{let ut=Od(s,A,"vertex"),K=Od(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+U+`
`+ut+`
`+K)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(N===""||k==="")&&(G=!1);G&&(T.diagnostics={runnable:q,programLog:U,vertexShader:{log:N,prefix:m},fragmentShader:{log:k,prefix:p}})}s.deleteShader(A),s.deleteShader(S),I=new ao(s,y),w=Z1(s,y)}let I;this.getUniforms=function(){return I===void 0&&C(this),I};let w;this.getAttributes=function(){return w===void 0&&C(this),w};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(y,k1)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=H1++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=A,this.fragmentShader=S,this}var ay=0,au=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new lu(t),e.set(t,i)),i}},lu=class{constructor(t){this.id=ay++,this.code=t,this.usedTimes=0}};function ly(n,t,e,i,s,r,o){let a=new gl,l=new au,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,b,T,U,N){let k=U.fog,q=N.geometry,G=w.isMeshStandardMaterial?U.environment:null,ut=(w.isMeshStandardMaterial?e:t).get(w.envMap||G),K=ut&&ut.mapping===zl?ut.image.height:null,_t=g[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));let B=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,D=B!==void 0?B.length:0,it=0;q.morphAttributes.position!==void 0&&(it=1),q.morphAttributes.normal!==void 0&&(it=2),q.morphAttributes.color!==void 0&&(it=3);let Ct,Z,tt,dt;if(_t){let Be=Di[_t];Ct=Be.vertexShader,Z=Be.fragmentShader}else Ct=w.vertexShader,Z=w.fragmentShader,l.update(w),tt=l.getVertexShaderID(w),dt=l.getFragmentShaderID(w);let et=n.getRenderTarget(),rt=n.state.buffers.depth.getReversed(),mt=N.isInstancedMesh===!0,gt=N.isBatchedMesh===!0,Ht=!!w.map,st=!!w.matcap,ot=!!ut,z=!!w.aoMap,Ft=!!w.lightMap,pt=!!w.bumpMap,Nt=!!w.normalMap,Rt=!!w.displacementMap,re=!!w.emissiveMap,zt=!!w.metalnessMap,L=!!w.roughnessMap,R=w.anisotropy>0,$=w.clearcoat>0,lt=w.dispersion>0,H=w.iridescence>0,W=w.sheen>0,ct=w.transmission>0,nt=R&&!!w.anisotropyMap,Mt=$&&!!w.clearcoatMap,Qt=$&&!!w.clearcoatNormalMap,bt=$&&!!w.clearcoatRoughnessMap,It=H&&!!w.iridescenceMap,Wt=H&&!!w.iridescenceThicknessMap,te=W&&!!w.sheenColorMap,Ut=W&&!!w.sheenRoughnessMap,Yt=!!w.specularMap,Vt=!!w.specularColorMap,he=!!w.specularIntensityMap,O=ct&&!!w.transmissionMap,Tt=ct&&!!w.thicknessMap,Q=!!w.gradientMap,ht=!!w.alphaMap,Ot=w.alphaTest>0,Bt=!!w.alphaHash,ge=!!w.extensions,ln=Fi;w.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(ln=n.toneMapping);let Bn={shaderID:_t,shaderType:w.type,shaderName:w.name,vertexShader:Ct,fragmentShader:Z,defines:w.defines,customVertexShaderID:tt,customFragmentShaderID:dt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:gt,batchingColor:gt&&N._colorsTexture!==null,instancing:mt,instancingColor:mt&&N.instanceColor!==null,instancingMorph:mt&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:et===null?n.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:_o,alphaToCoverage:!!w.alphaToCoverage,map:Ht,matcap:st,envMap:ot,envMapMode:ot&&ut.mapping,envMapCubeUVHeight:K,aoMap:z,lightMap:Ft,bumpMap:pt,normalMap:Nt,displacementMap:d&&Rt,emissiveMap:re,normalMapObjectSpace:Nt&&w.normalMapType===Em,normalMapTangentSpace:Nt&&w.normalMapType===mp,metalnessMap:zt,roughnessMap:L,anisotropy:R,anisotropyMap:nt,clearcoat:$,clearcoatMap:Mt,clearcoatNormalMap:Qt,clearcoatRoughnessMap:bt,dispersion:lt,iridescence:H,iridescenceMap:It,iridescenceThicknessMap:Wt,sheen:W,sheenColorMap:te,sheenRoughnessMap:Ut,specularMap:Yt,specularColorMap:Vt,specularIntensityMap:he,transmission:ct,transmissionMap:O,thicknessMap:Tt,gradientMap:Q,opaque:w.transparent===!1&&w.blending===so&&w.alphaToCoverage===!1,alphaMap:ht,alphaTest:Ot,alphaHash:Bt,combine:w.combine,mapUv:Ht&&y(w.map.channel),aoMapUv:z&&y(w.aoMap.channel),lightMapUv:Ft&&y(w.lightMap.channel),bumpMapUv:pt&&y(w.bumpMap.channel),normalMapUv:Nt&&y(w.normalMap.channel),displacementMapUv:Rt&&y(w.displacementMap.channel),emissiveMapUv:re&&y(w.emissiveMap.channel),metalnessMapUv:zt&&y(w.metalnessMap.channel),roughnessMapUv:L&&y(w.roughnessMap.channel),anisotropyMapUv:nt&&y(w.anisotropyMap.channel),clearcoatMapUv:Mt&&y(w.clearcoatMap.channel),clearcoatNormalMapUv:Qt&&y(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:bt&&y(w.clearcoatRoughnessMap.channel),iridescenceMapUv:It&&y(w.iridescenceMap.channel),iridescenceThicknessMapUv:Wt&&y(w.iridescenceThicknessMap.channel),sheenColorMapUv:te&&y(w.sheenColorMap.channel),sheenRoughnessMapUv:Ut&&y(w.sheenRoughnessMap.channel),specularMapUv:Yt&&y(w.specularMap.channel),specularColorMapUv:Vt&&y(w.specularColorMap.channel),specularIntensityMapUv:he&&y(w.specularIntensityMap.channel),transmissionMapUv:O&&y(w.transmissionMap.channel),thicknessMapUv:Tt&&y(w.thicknessMap.channel),alphaMapUv:ht&&y(w.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Nt||R),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!q.attributes.uv&&(Ht||ht),fog:!!k,useFog:w.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:rt,skinning:N.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:D,morphTextureStride:it,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:ln,decodeVideoTexture:Ht&&w.map.isVideoTexture===!0&&Ce.getTransfer(w.map.colorSpace)===Ve,decodeVideoTextureEmissive:re&&w.emissiveMap.isVideoTexture===!0&&Ce.getTransfer(w.emissiveMap.colorSpace)===Ve,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===ke,flipSided:w.side===Cn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:ge&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ge&&w.extensions.multiDraw===!0||gt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Bn.vertexUv1s=c.has(1),Bn.vertexUv2s=c.has(2),Bn.vertexUv3s=c.has(3),c.clear(),Bn}function p(w){let b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(let T in w.defines)b.push(T),b.push(w.defines[T]);return w.isRawShaderMaterial===!1&&(_(b,w),x(b,w),b.push(n.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function _(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function x(w,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),w.push(a.mask)}function v(w){let b=g[w.type],T;if(b){let U=Di[b];T=jm.clone(U.uniforms)}else T=w.uniforms;return T}function A(w,b){let T;for(let U=0,N=h.length;U<N;U++){let k=h[U];if(k.cacheKey===b){T=k,++T.usedTimes;break}}return T===void 0&&(T=new oy(n,b,w,r),h.push(T)),T}function S(w){if(--w.usedTimes===0){let b=h.indexOf(w);h[b]=h[h.length-1],h.pop(),w.destroy()}}function C(w){l.remove(w)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:A,releaseProgram:S,releaseShaderCache:C,programs:h,dispose:I}}function cy(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function hy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Gd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Wd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,d,f,g,y,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:y,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=y,p.group=m),t++,p}function a(u,d,f,g,y,m){let p=o(u,d,f,g,y,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,g,y,m){let p=o(u,d,f,g,y,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||hy),i.length>1&&i.sort(d||Gd),s.length>1&&s.sort(d||Gd)}function h(){for(let u=t,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function uy(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Wd,n.set(i,[o])):s>=r.length?(o=new Wd,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function fy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new Xt};break;case"SpotLight":e={position:new F,direction:new F,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new F,halfWidth:new F,halfHeight:new F};break}return n[t.id]=e,e}}}function dy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var py=0;function my(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function gy(n){let t=new fy,e=dy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);let s=new F,r=new Me,o=new Me;function a(c){let h=0,u=0,d=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let f=0,g=0,y=0,m=0,p=0,_=0,x=0,v=0,A=0,S=0,C=0;c.sort(my);for(let w=0,b=c.length;w<b;w++){let T=c[w],U=T.color,N=T.intensity,k=T.distance,q=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=U.r*N,u+=U.g*N,d+=U.b*N;else if(T.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(T.sh.coefficients[G],N);C++}else if(T.isDirectionalLight){let G=t.get(T);if(G.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let ut=T.shadow,K=e.get(T);K.shadowIntensity=ut.intensity,K.shadowBias=ut.bias,K.shadowNormalBias=ut.normalBias,K.shadowRadius=ut.radius,K.shadowMapSize=ut.mapSize,i.directionalShadow[f]=K,i.directionalShadowMap[f]=q,i.directionalShadowMatrix[f]=T.shadow.matrix,_++}i.directional[f]=G,f++}else if(T.isSpotLight){let G=t.get(T);G.position.setFromMatrixPosition(T.matrixWorld),G.color.copy(U).multiplyScalar(N),G.distance=k,G.coneCos=Math.cos(T.angle),G.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),G.decay=T.decay,i.spot[y]=G;let ut=T.shadow;if(T.map&&(i.spotLightMap[A]=T.map,A++,ut.updateMatrices(T),T.castShadow&&S++),i.spotLightMatrix[y]=ut.matrix,T.castShadow){let K=e.get(T);K.shadowIntensity=ut.intensity,K.shadowBias=ut.bias,K.shadowNormalBias=ut.normalBias,K.shadowRadius=ut.radius,K.shadowMapSize=ut.mapSize,i.spotShadow[y]=K,i.spotShadowMap[y]=q,v++}y++}else if(T.isRectAreaLight){let G=t.get(T);G.color.copy(U).multiplyScalar(N),G.halfWidth.set(T.width*.5,0,0),G.halfHeight.set(0,T.height*.5,0),i.rectArea[m]=G,m++}else if(T.isPointLight){let G=t.get(T);if(G.color.copy(T.color).multiplyScalar(T.intensity),G.distance=T.distance,G.decay=T.decay,T.castShadow){let ut=T.shadow,K=e.get(T);K.shadowIntensity=ut.intensity,K.shadowBias=ut.bias,K.shadowNormalBias=ut.normalBias,K.shadowRadius=ut.radius,K.shadowMapSize=ut.mapSize,K.shadowCameraNear=ut.camera.near,K.shadowCameraFar=ut.camera.far,i.pointShadow[g]=K,i.pointShadowMap[g]=q,i.pointShadowMatrix[g]=T.shadow.matrix,x++}i.point[g]=G,g++}else if(T.isHemisphereLight){let G=t.get(T);G.skyColor.copy(T.color).multiplyScalar(N),G.groundColor.copy(T.groundColor).multiplyScalar(N),i.hemi[p]=G,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Lt.LTC_FLOAT_1,i.rectAreaLTC2=Lt.LTC_FLOAT_2):(i.rectAreaLTC1=Lt.LTC_HALF_1,i.rectAreaLTC2=Lt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let I=i.hash;(I.directionalLength!==f||I.pointLength!==g||I.spotLength!==y||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==_||I.numPointShadows!==x||I.numSpotShadows!==v||I.numSpotMaps!==A||I.numLightProbes!==C)&&(i.directional.length=f,i.spot.length=y,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=v+A-S,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=C,I.directionalLength=f,I.pointLength=g,I.spotLength=y,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=_,I.numPointShadows=x,I.numSpotShadows=v,I.numSpotMaps=A,I.numLightProbes=C,i.version=py++)}function l(c,h){let u=0,d=0,f=0,g=0,y=0,m=h.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){let x=c[p];if(x.isDirectionalLight){let v=i.directional[u];v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(x.isSpotLight){let v=i.spot[f];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(x.isRectAreaLight){let v=i.rectArea[g];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){let v=i.point[d];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){let v=i.hemi[y];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(m),y++}}}return{setup:a,setupView:l,state:i}}function Xd(n){let t=new gy(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function xy(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Xd(n),t.set(s,[a])):r>=o.length?(a=new Xd(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var cu=class extends Is{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Mm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},hu=class extends Is{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},vy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function _y(n,t,e){let i=new hr,s=new xt,r=new xt,o=new We,a=new cu({depthPacking:bm}),l=new hu,c={},h=e.maxTextureSize,u={[Oi]:Cn,[Cn]:Oi,[ke]:ke},d=new je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:vy,fragmentShader:yy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new He;g.setAttribute("position",new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ft(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ip;let p=this.type;this.render=function(S,C,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let w=n.getRenderTarget(),b=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Cs),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let N=p!==ns&&this.type===ns,k=p===ns&&this.type!==ns;for(let q=0,G=S.length;q<G;q++){let ut=S[q],K=ut.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",ut,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let _t=K.getFrameExtents();if(s.multiply(_t),r.copy(K.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/_t.x),s.x=r.x*_t.x,K.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/_t.y),s.y=r.y*_t.y,K.mapSize.y=r.y)),K.map===null||N===!0||k===!0){let D=this.type!==ns?{minFilter:Pn,magFilter:Pn}:{};K.map!==null&&K.map.dispose(),K.map=new Fn(s.x,s.y,D),K.map.texture.name=ut.name+".shadowMap",K.camera.updateProjectionMatrix()}n.setRenderTarget(K.map),n.clear();let B=K.getViewportCount();for(let D=0;D<B;D++){let it=K.getViewport(D);o.set(r.x*it.x,r.y*it.y,r.x*it.z,r.y*it.w),U.viewport(o),K.updateMatrices(ut,D),i=K.getFrustum(),v(C,I,K.camera,ut,this.type)}K.isPointLightShadow!==!0&&this.type===ns&&_(K,I),K.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(w,b,T)};function _(S,C){let I=t.update(y);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Fn(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(C,null,I,d,y,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(C,null,I,f,y,null)}function x(S,C,I,w){let b=null,T=I.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(T!==void 0)b=T;else if(b=I.isPointLight===!0?l:a,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let U=b.uuid,N=C.uuid,k=c[U];k===void 0&&(k={},c[U]=k);let q=k[N];q===void 0&&(q=b.clone(),k[N]=q,C.addEventListener("dispose",A)),b=q}if(b.visible=C.visible,b.wireframe=C.wireframe,w===ns?b.side=C.shadowSide!==null?C.shadowSide:C.side:b.side=C.shadowSide!==null?C.shadowSide:u[C.side],b.alphaMap=C.alphaMap,b.alphaTest=C.alphaTest,b.map=C.map,b.clipShadows=C.clipShadows,b.clippingPlanes=C.clippingPlanes,b.clipIntersection=C.clipIntersection,b.displacementMap=C.displacementMap,b.displacementScale=C.displacementScale,b.displacementBias=C.displacementBias,b.wireframeLinewidth=C.wireframeLinewidth,b.linewidth=C.linewidth,I.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let U=n.properties.get(b);U.light=I}return b}function v(S,C,I,w,b){if(S.visible===!1)return;if(S.layers.test(C.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&b===ns)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,S.matrixWorld);let N=t.update(S),k=S.material;if(Array.isArray(k)){let q=N.groups;for(let G=0,ut=q.length;G<ut;G++){let K=q[G],_t=k[K.materialIndex];if(_t&&_t.visible){let B=x(S,_t,w,b);S.onBeforeShadow(n,S,C,I,N,B,K),n.renderBufferDirect(I,null,N,B,S,K),S.onAfterShadow(n,S,C,I,N,B,K)}}}else if(k.visible){let q=x(S,k,w,b);S.onBeforeShadow(n,S,C,I,N,q,null),n.renderBufferDirect(I,null,N,q,S,null),S.onAfterShadow(n,S,C,I,N,q,null)}}let U=S.children;for(let N=0,k=U.length;N<k;N++)v(U[N],C,I,w,b)}function A(S){S.target.removeEventListener("dispose",A);for(let I in c){let w=c[I],b=S.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}var My={[fh]:dh,[ph]:xh,[mh]:vh,[lo]:gh,[dh]:fh,[xh]:ph,[vh]:mh,[gh]:lo};function by(n,t){function e(){let O=!1,Tt=new We,Q=null,ht=new We(0,0,0,0);return{setMask:function(Ot){Q!==Ot&&!O&&(n.colorMask(Ot,Ot,Ot,Ot),Q=Ot)},setLocked:function(Ot){O=Ot},setClear:function(Ot,Bt,ge,ln,Bn){Bn===!0&&(Ot*=ln,Bt*=ln,ge*=ln),Tt.set(Ot,Bt,ge,ln),ht.equals(Tt)===!1&&(n.clearColor(Ot,Bt,ge,ln),ht.copy(Tt))},reset:function(){O=!1,Q=null,ht.set(-1,0,0,0)}}}function i(){let O=!1,Tt=!1,Q=null,ht=null,Ot=null;return{setReversed:function(Bt){if(Tt!==Bt){let ge=t.get("EXT_clip_control");Tt?ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.ZERO_TO_ONE_EXT):ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.NEGATIVE_ONE_TO_ONE_EXT);let ln=Ot;Ot=null,this.setClear(ln)}Tt=Bt},getReversed:function(){return Tt},setTest:function(Bt){Bt?et(n.DEPTH_TEST):rt(n.DEPTH_TEST)},setMask:function(Bt){Q!==Bt&&!O&&(n.depthMask(Bt),Q=Bt)},setFunc:function(Bt){if(Tt&&(Bt=My[Bt]),ht!==Bt){switch(Bt){case fh:n.depthFunc(n.NEVER);break;case dh:n.depthFunc(n.ALWAYS);break;case ph:n.depthFunc(n.LESS);break;case lo:n.depthFunc(n.LEQUAL);break;case mh:n.depthFunc(n.EQUAL);break;case gh:n.depthFunc(n.GEQUAL);break;case xh:n.depthFunc(n.GREATER);break;case vh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ht=Bt}},setLocked:function(Bt){O=Bt},setClear:function(Bt){Ot!==Bt&&(Tt&&(Bt=1-Bt),n.clearDepth(Bt),Ot=Bt)},reset:function(){O=!1,Q=null,ht=null,Ot=null,Tt=!1}}}function s(){let O=!1,Tt=null,Q=null,ht=null,Ot=null,Bt=null,ge=null,ln=null,Bn=null;return{setTest:function(Be){O||(Be?et(n.STENCIL_TEST):rt(n.STENCIL_TEST))},setMask:function(Be){Tt!==Be&&!O&&(n.stencilMask(Be),Tt=Be)},setFunc:function(Be,vi,Zi){(Q!==Be||ht!==vi||Ot!==Zi)&&(n.stencilFunc(Be,vi,Zi),Q=Be,ht=vi,Ot=Zi)},setOp:function(Be,vi,Zi){(Bt!==Be||ge!==vi||ln!==Zi)&&(n.stencilOp(Be,vi,Zi),Bt=Be,ge=vi,ln=Zi)},setLocked:function(Be){O=Be},setClear:function(Be){Bn!==Be&&(n.clearStencil(Be),Bn=Be)},reset:function(){O=!1,Tt=null,Q=null,ht=null,Ot=null,Bt=null,ge=null,ln=null,Bn=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,y=!1,m=null,p=null,_=null,x=null,v=null,A=null,S=null,C=new Xt(0,0,0),I=0,w=!1,b=null,T=null,U=null,N=null,k=null,q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,ut=0,K=n.getParameter(n.VERSION);K.indexOf("WebGL")!==-1?(ut=parseFloat(/^WebGL (\d)/.exec(K)[1]),G=ut>=1):K.indexOf("OpenGL ES")!==-1&&(ut=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),G=ut>=2);let _t=null,B={},D=n.getParameter(n.SCISSOR_BOX),it=n.getParameter(n.VIEWPORT),Ct=new We().fromArray(D),Z=new We().fromArray(it);function tt(O,Tt,Q,ht){let Ot=new Uint8Array(4),Bt=n.createTexture();n.bindTexture(O,Bt),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ge=0;ge<Q;ge++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(Tt,0,n.RGBA,1,1,ht,0,n.RGBA,n.UNSIGNED_BYTE,Ot):n.texImage2D(Tt+ge,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ot);return Bt}let dt={};dt[n.TEXTURE_2D]=tt(n.TEXTURE_2D,n.TEXTURE_2D,1),dt[n.TEXTURE_CUBE_MAP]=tt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),dt[n.TEXTURE_2D_ARRAY]=tt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),dt[n.TEXTURE_3D]=tt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),et(n.DEPTH_TEST),o.setFunc(lo),pt(!1),Nt(Zf),et(n.CULL_FACE),z(Cs);function et(O){h[O]!==!0&&(n.enable(O),h[O]=!0)}function rt(O){h[O]!==!1&&(n.disable(O),h[O]=!1)}function mt(O,Tt){return u[O]!==Tt?(n.bindFramebuffer(O,Tt),u[O]=Tt,O===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Tt),O===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Tt),!0):!1}function gt(O,Tt){let Q=f,ht=!1;if(O){Q=d.get(Tt),Q===void 0&&(Q=[],d.set(Tt,Q));let Ot=O.textures;if(Q.length!==Ot.length||Q[0]!==n.COLOR_ATTACHMENT0){for(let Bt=0,ge=Ot.length;Bt<ge;Bt++)Q[Bt]=n.COLOR_ATTACHMENT0+Bt;Q.length=Ot.length,ht=!0}}else Q[0]!==n.BACK&&(Q[0]=n.BACK,ht=!0);ht&&n.drawBuffers(Q)}function Ht(O){return g!==O?(n.useProgram(O),g=O,!0):!1}let st={[ss]:n.FUNC_ADD,[Z0]:n.FUNC_SUBTRACT,[K0]:n.FUNC_REVERSE_SUBTRACT};st[J0]=n.MIN,st[j0]=n.MAX;let ot={[Q0]:n.ZERO,[Fu]:n.ONE,[tm]:n.SRC_COLOR,[uh]:n.SRC_ALPHA,[om]:n.SRC_ALPHA_SATURATE,[sm]:n.DST_COLOR,[nm]:n.DST_ALPHA,[em]:n.ONE_MINUS_SRC_COLOR,[na]:n.ONE_MINUS_SRC_ALPHA,[rm]:n.ONE_MINUS_DST_COLOR,[im]:n.ONE_MINUS_DST_ALPHA,[am]:n.CONSTANT_COLOR,[lm]:n.ONE_MINUS_CONSTANT_COLOR,[cm]:n.CONSTANT_ALPHA,[hm]:n.ONE_MINUS_CONSTANT_ALPHA};function z(O,Tt,Q,ht,Ot,Bt,ge,ln,Bn,Be){if(O===Cs){y===!0&&(rt(n.BLEND),y=!1);return}if(y===!1&&(et(n.BLEND),y=!0),O!==zu){if(O!==m||Be!==w){if((p!==ss||v!==ss)&&(n.blendEquation(n.FUNC_ADD),p=ss,v=ss),Be)switch(O){case so:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case hi:n.blendFunc(n.ONE,n.ONE);break;case Kf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Jf:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case so:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case hi:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Kf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Jf:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}_=null,x=null,A=null,S=null,C.set(0,0,0),I=0,m=O,w=Be}return}Ot=Ot||Tt,Bt=Bt||Q,ge=ge||ht,(Tt!==p||Ot!==v)&&(n.blendEquationSeparate(st[Tt],st[Ot]),p=Tt,v=Ot),(Q!==_||ht!==x||Bt!==A||ge!==S)&&(n.blendFuncSeparate(ot[Q],ot[ht],ot[Bt],ot[ge]),_=Q,x=ht,A=Bt,S=ge),(ln.equals(C)===!1||Bn!==I)&&(n.blendColor(ln.r,ln.g,ln.b,Bn),C.copy(ln),I=Bn),m=O,w=!1}function Ft(O,Tt){O.side===ke?rt(n.CULL_FACE):et(n.CULL_FACE);let Q=O.side===Cn;Tt&&(Q=!Q),pt(Q),O.blending===so&&O.transparent===!1?z(Cs):z(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let ht=O.stencilWrite;a.setTest(ht),ht&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),re(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?et(n.SAMPLE_ALPHA_TO_COVERAGE):rt(n.SAMPLE_ALPHA_TO_COVERAGE)}function pt(O){b!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),b=O)}function Nt(O){O!==Y0?(et(n.CULL_FACE),O!==T&&(O===Zf?n.cullFace(n.BACK):O===$0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):rt(n.CULL_FACE),T=O}function Rt(O){O!==U&&(G&&n.lineWidth(O),U=O)}function re(O,Tt,Q){O?(et(n.POLYGON_OFFSET_FILL),(N!==Tt||k!==Q)&&(n.polygonOffset(Tt,Q),N=Tt,k=Q)):rt(n.POLYGON_OFFSET_FILL)}function zt(O){O?et(n.SCISSOR_TEST):rt(n.SCISSOR_TEST)}function L(O){O===void 0&&(O=n.TEXTURE0+q-1),_t!==O&&(n.activeTexture(O),_t=O)}function R(O,Tt,Q){Q===void 0&&(_t===null?Q=n.TEXTURE0+q-1:Q=_t);let ht=B[Q];ht===void 0&&(ht={type:void 0,texture:void 0},B[Q]=ht),(ht.type!==O||ht.texture!==Tt)&&(_t!==Q&&(n.activeTexture(Q),_t=Q),n.bindTexture(O,Tt||dt[O]),ht.type=O,ht.texture=Tt)}function $(){let O=B[_t];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function lt(){try{n.compressedTexImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function H(){try{n.compressedTexImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function W(){try{n.texSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ct(){try{n.texSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function nt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Mt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Qt(){try{n.texStorage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function bt(){try{n.texStorage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function It(){try{n.texImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Wt(){try{n.texImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function te(O){Ct.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),Ct.copy(O))}function Ut(O){Z.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),Z.copy(O))}function Yt(O,Tt){let Q=c.get(Tt);Q===void 0&&(Q=new WeakMap,c.set(Tt,Q));let ht=Q.get(O);ht===void 0&&(ht=n.getUniformBlockIndex(Tt,O.name),Q.set(O,ht))}function Vt(O,Tt){let ht=c.get(Tt).get(O);l.get(Tt)!==ht&&(n.uniformBlockBinding(Tt,ht,O.__bindingPointIndex),l.set(Tt,ht))}function he(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},_t=null,B={},u={},d=new WeakMap,f=[],g=null,y=!1,m=null,p=null,_=null,x=null,v=null,A=null,S=null,C=new Xt(0,0,0),I=0,w=!1,b=null,T=null,U=null,N=null,k=null,Ct.set(0,0,n.canvas.width,n.canvas.height),Z.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:et,disable:rt,bindFramebuffer:mt,drawBuffers:gt,useProgram:Ht,setBlending:z,setMaterial:Ft,setFlipSided:pt,setCullFace:Nt,setLineWidth:Rt,setPolygonOffset:re,setScissorTest:zt,activeTexture:L,bindTexture:R,unbindTexture:$,compressedTexImage2D:lt,compressedTexImage3D:H,texImage2D:It,texImage3D:Wt,updateUBOMapping:Yt,uniformBlockBinding:Vt,texStorage2D:Qt,texStorage3D:bt,texSubImage2D:W,texSubImage3D:ct,compressedTexSubImage2D:nt,compressedTexSubImage3D:Mt,scissor:te,viewport:Ut,reset:he}}function qd(n,t,e,i){let s=Ey(i);switch(e){case cp:return n*t;case up:return n*t;case fp:return n*t*2;case ua:return n*t/s.components*s.byteLength;case Hu:return n*t/s.components*s.byteLength;case dp:return n*t*2/s.components*s.byteLength;case Vu:return n*t*2/s.components*s.byteLength;case hp:return n*t*3/s.components*s.byteLength;case ci:return n*t*4/s.components*s.byteLength;case Gu:return n*t*4/s.components*s.byteLength;case ol:case al:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ll:case cl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Eh:case wh:return Math.max(n,16)*Math.max(t,8)/4;case bh:case Sh:return Math.max(n,8)*Math.max(t,8)/2;case Th:case Ah:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Rh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ch:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ph:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ih:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Dh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Lh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Uh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Nh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case zh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Fh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Oh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Bh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case kh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Hh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Vh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case hl:case Gh:case Wh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case pp:case Xh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case qh:case Yh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ey(n){switch(n){case cs:case op:return{byteLength:1,components:1};case ia:case ap:case ki:return{byteLength:2,components:1};case Bu:case ku:return{byteLength:2,components:4};case lr:case Ou:case Kn:return{byteLength:4,components:1};case lp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Sy(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new xt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,R){return f?new OffscreenCanvas(L,R):dl("canvas")}function y(L,R,$){let lt=1,H=zt(L);if((H.width>$||H.height>$)&&(lt=$/Math.max(H.width,H.height)),lt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let W=Math.floor(lt*H.width),ct=Math.floor(lt*H.height);u===void 0&&(u=g(W,ct));let nt=R?g(W,ct):u;return nt.width=W,nt.height=ct,nt.getContext("2d").drawImage(L,0,0,W,ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+H.width+"x"+H.height+") to ("+W+"x"+ct+")."),nt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+H.width+"x"+H.height+")."),L;return L}function m(L){return L.generateMipmaps}function p(L){n.generateMipmap(L)}function _(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(L,R,$,lt,H=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let W=R;if(R===n.RED&&($===n.FLOAT&&(W=n.R32F),$===n.HALF_FLOAT&&(W=n.R16F),$===n.UNSIGNED_BYTE&&(W=n.R8)),R===n.RED_INTEGER&&($===n.UNSIGNED_BYTE&&(W=n.R8UI),$===n.UNSIGNED_SHORT&&(W=n.R16UI),$===n.UNSIGNED_INT&&(W=n.R32UI),$===n.BYTE&&(W=n.R8I),$===n.SHORT&&(W=n.R16I),$===n.INT&&(W=n.R32I)),R===n.RG&&($===n.FLOAT&&(W=n.RG32F),$===n.HALF_FLOAT&&(W=n.RG16F),$===n.UNSIGNED_BYTE&&(W=n.RG8)),R===n.RG_INTEGER&&($===n.UNSIGNED_BYTE&&(W=n.RG8UI),$===n.UNSIGNED_SHORT&&(W=n.RG16UI),$===n.UNSIGNED_INT&&(W=n.RG32UI),$===n.BYTE&&(W=n.RG8I),$===n.SHORT&&(W=n.RG16I),$===n.INT&&(W=n.RG32I)),R===n.RGB_INTEGER&&($===n.UNSIGNED_BYTE&&(W=n.RGB8UI),$===n.UNSIGNED_SHORT&&(W=n.RGB16UI),$===n.UNSIGNED_INT&&(W=n.RGB32UI),$===n.BYTE&&(W=n.RGB8I),$===n.SHORT&&(W=n.RGB16I),$===n.INT&&(W=n.RGB32I)),R===n.RGBA_INTEGER&&($===n.UNSIGNED_BYTE&&(W=n.RGBA8UI),$===n.UNSIGNED_SHORT&&(W=n.RGBA16UI),$===n.UNSIGNED_INT&&(W=n.RGBA32UI),$===n.BYTE&&(W=n.RGBA8I),$===n.SHORT&&(W=n.RGBA16I),$===n.INT&&(W=n.RGBA32I)),R===n.RGB&&$===n.UNSIGNED_INT_5_9_9_9_REV&&(W=n.RGB9_E5),R===n.RGBA){let ct=H?Fl:Ce.getTransfer(lt);$===n.FLOAT&&(W=n.RGBA32F),$===n.HALF_FLOAT&&(W=n.RGBA16F),$===n.UNSIGNED_BYTE&&(W=ct===Ve?n.SRGB8_ALPHA8:n.RGBA8),$===n.UNSIGNED_SHORT_4_4_4_4&&(W=n.RGBA4),$===n.UNSIGNED_SHORT_5_5_5_1&&(W=n.RGB5_A1)}return(W===n.R16F||W===n.R32F||W===n.RG16F||W===n.RG32F||W===n.RGBA16F||W===n.RGBA32F)&&t.get("EXT_color_buffer_float"),W}function v(L,R){let $;return L?R===null||R===lr||R===uo?$=n.DEPTH24_STENCIL8:R===Kn?$=n.DEPTH32F_STENCIL8:R===ia&&($=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===lr||R===uo?$=n.DEPTH_COMPONENT24:R===Kn?$=n.DEPTH_COMPONENT32F:R===ia&&($=n.DEPTH_COMPONENT16),$}function A(L,R){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==Pn&&L.minFilter!==zn?Math.log2(Math.max(R.width,R.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?R.mipmaps.length:1}function S(L){let R=L.target;R.removeEventListener("dispose",S),I(R),R.isVideoTexture&&h.delete(R)}function C(L){let R=L.target;R.removeEventListener("dispose",C),b(R)}function I(L){let R=i.get(L);if(R.__webglInit===void 0)return;let $=L.source,lt=d.get($);if(lt){let H=lt[R.__cacheKey];H.usedTimes--,H.usedTimes===0&&w(L),Object.keys(lt).length===0&&d.delete($)}i.remove(L)}function w(L){let R=i.get(L);n.deleteTexture(R.__webglTexture);let $=L.source,lt=d.get($);delete lt[R.__cacheKey],o.memory.textures--}function b(L){let R=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(R.__webglFramebuffer[lt]))for(let H=0;H<R.__webglFramebuffer[lt].length;H++)n.deleteFramebuffer(R.__webglFramebuffer[lt][H]);else n.deleteFramebuffer(R.__webglFramebuffer[lt]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[lt])}else{if(Array.isArray(R.__webglFramebuffer))for(let lt=0;lt<R.__webglFramebuffer.length;lt++)n.deleteFramebuffer(R.__webglFramebuffer[lt]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let lt=0;lt<R.__webglColorRenderbuffer.length;lt++)R.__webglColorRenderbuffer[lt]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[lt]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let $=L.textures;for(let lt=0,H=$.length;lt<H;lt++){let W=i.get($[lt]);W.__webglTexture&&(n.deleteTexture(W.__webglTexture),o.memory.textures--),i.remove($[lt])}i.remove(L)}let T=0;function U(){T=0}function N(){let L=T;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),T+=1,L}function k(L){let R=[];return R.push(L.wrapS),R.push(L.wrapT),R.push(L.wrapR||0),R.push(L.magFilter),R.push(L.minFilter),R.push(L.anisotropy),R.push(L.internalFormat),R.push(L.format),R.push(L.type),R.push(L.generateMipmaps),R.push(L.premultiplyAlpha),R.push(L.flipY),R.push(L.unpackAlignment),R.push(L.colorSpace),R.join()}function q(L,R){let $=i.get(L);if(L.isVideoTexture&&Rt(L),L.isRenderTargetTexture===!1&&L.version>0&&$.__version!==L.version){let lt=L.image;if(lt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z($,L,R);return}}e.bindTexture(n.TEXTURE_2D,$.__webglTexture,n.TEXTURE0+R)}function G(L,R){let $=i.get(L);if(L.version>0&&$.__version!==L.version){Z($,L,R);return}e.bindTexture(n.TEXTURE_2D_ARRAY,$.__webglTexture,n.TEXTURE0+R)}function ut(L,R){let $=i.get(L);if(L.version>0&&$.__version!==L.version){Z($,L,R);return}e.bindTexture(n.TEXTURE_3D,$.__webglTexture,n.TEXTURE0+R)}function K(L,R){let $=i.get(L);if(L.version>0&&$.__version!==L.version){tt($,L,R);return}e.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture,n.TEXTURE0+R)}let _t={[ar]:n.REPEAT,[Ni]:n.CLAMP_TO_EDGE,[Mh]:n.MIRRORED_REPEAT},B={[Pn]:n.NEAREST,[_m]:n.NEAREST_MIPMAP_NEAREST,[Ia]:n.NEAREST_MIPMAP_LINEAR,[zn]:n.LINEAR,[Pc]:n.LINEAR_MIPMAP_NEAREST,[zi]:n.LINEAR_MIPMAP_LINEAR},D={[Sm]:n.NEVER,[Pm]:n.ALWAYS,[wm]:n.LESS,[gp]:n.LEQUAL,[Tm]:n.EQUAL,[Cm]:n.GEQUAL,[Am]:n.GREATER,[Rm]:n.NOTEQUAL};function it(L,R){if(R.type===Kn&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===zn||R.magFilter===Pc||R.magFilter===Ia||R.magFilter===zi||R.minFilter===zn||R.minFilter===Pc||R.minFilter===Ia||R.minFilter===zi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,_t[R.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,_t[R.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,_t[R.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,B[R.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,B[R.minFilter]),R.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,D[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Pn||R.minFilter!==Ia&&R.minFilter!==zi||R.type===Kn&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");n.texParameterf(L,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function Ct(L,R){let $=!1;L.__webglInit===void 0&&(L.__webglInit=!0,R.addEventListener("dispose",S));let lt=R.source,H=d.get(lt);H===void 0&&(H={},d.set(lt,H));let W=k(R);if(W!==L.__cacheKey){H[W]===void 0&&(H[W]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,$=!0),H[W].usedTimes++;let ct=H[L.__cacheKey];ct!==void 0&&(H[L.__cacheKey].usedTimes--,ct.usedTimes===0&&w(R)),L.__cacheKey=W,L.__webglTexture=H[W].texture}return $}function Z(L,R,$){let lt=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(lt=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(lt=n.TEXTURE_3D);let H=Ct(L,R),W=R.source;e.bindTexture(lt,L.__webglTexture,n.TEXTURE0+$);let ct=i.get(W);if(W.version!==ct.__version||H===!0){e.activeTexture(n.TEXTURE0+$);let nt=Ce.getPrimaries(Ce.workingColorSpace),Mt=R.colorSpace===Li?null:Ce.getPrimaries(R.colorSpace),Qt=R.colorSpace===Li||nt===Mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt);let bt=y(R.image,!1,s.maxTextureSize);bt=re(R,bt);let It=r.convert(R.format,R.colorSpace),Wt=r.convert(R.type),te=x(R.internalFormat,It,Wt,R.colorSpace,R.isVideoTexture);it(lt,R);let Ut,Yt=R.mipmaps,Vt=R.isVideoTexture!==!0,he=ct.__version===void 0||H===!0,O=W.dataReady,Tt=A(R,bt);if(R.isDepthTexture)te=v(R.format===fo,R.type),he&&(Vt?e.texStorage2D(n.TEXTURE_2D,1,te,bt.width,bt.height):e.texImage2D(n.TEXTURE_2D,0,te,bt.width,bt.height,0,It,Wt,null));else if(R.isDataTexture)if(Yt.length>0){Vt&&he&&e.texStorage2D(n.TEXTURE_2D,Tt,te,Yt[0].width,Yt[0].height);for(let Q=0,ht=Yt.length;Q<ht;Q++)Ut=Yt[Q],Vt?O&&e.texSubImage2D(n.TEXTURE_2D,Q,0,0,Ut.width,Ut.height,It,Wt,Ut.data):e.texImage2D(n.TEXTURE_2D,Q,te,Ut.width,Ut.height,0,It,Wt,Ut.data);R.generateMipmaps=!1}else Vt?(he&&e.texStorage2D(n.TEXTURE_2D,Tt,te,bt.width,bt.height),O&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,bt.width,bt.height,It,Wt,bt.data)):e.texImage2D(n.TEXTURE_2D,0,te,bt.width,bt.height,0,It,Wt,bt.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Vt&&he&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Tt,te,Yt[0].width,Yt[0].height,bt.depth);for(let Q=0,ht=Yt.length;Q<ht;Q++)if(Ut=Yt[Q],R.format!==ci)if(It!==null)if(Vt){if(O)if(R.layerUpdates.size>0){let Ot=qd(Ut.width,Ut.height,R.format,R.type);for(let Bt of R.layerUpdates){let ge=Ut.data.subarray(Bt*Ot/Ut.data.BYTES_PER_ELEMENT,(Bt+1)*Ot/Ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,Bt,Ut.width,Ut.height,1,It,ge)}R.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,Ut.width,Ut.height,bt.depth,It,Ut.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Q,te,Ut.width,Ut.height,bt.depth,0,Ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Vt?O&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,Ut.width,Ut.height,bt.depth,It,Wt,Ut.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Q,te,Ut.width,Ut.height,bt.depth,0,It,Wt,Ut.data)}else{Vt&&he&&e.texStorage2D(n.TEXTURE_2D,Tt,te,Yt[0].width,Yt[0].height);for(let Q=0,ht=Yt.length;Q<ht;Q++)Ut=Yt[Q],R.format!==ci?It!==null?Vt?O&&e.compressedTexSubImage2D(n.TEXTURE_2D,Q,0,0,Ut.width,Ut.height,It,Ut.data):e.compressedTexImage2D(n.TEXTURE_2D,Q,te,Ut.width,Ut.height,0,Ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?O&&e.texSubImage2D(n.TEXTURE_2D,Q,0,0,Ut.width,Ut.height,It,Wt,Ut.data):e.texImage2D(n.TEXTURE_2D,Q,te,Ut.width,Ut.height,0,It,Wt,Ut.data)}else if(R.isDataArrayTexture)if(Vt){if(he&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Tt,te,bt.width,bt.height,bt.depth),O)if(R.layerUpdates.size>0){let Q=qd(bt.width,bt.height,R.format,R.type);for(let ht of R.layerUpdates){let Ot=bt.data.subarray(ht*Q/bt.data.BYTES_PER_ELEMENT,(ht+1)*Q/bt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ht,bt.width,bt.height,1,It,Wt,Ot)}R.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,bt.width,bt.height,bt.depth,It,Wt,bt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,te,bt.width,bt.height,bt.depth,0,It,Wt,bt.data);else if(R.isData3DTexture)Vt?(he&&e.texStorage3D(n.TEXTURE_3D,Tt,te,bt.width,bt.height,bt.depth),O&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,bt.width,bt.height,bt.depth,It,Wt,bt.data)):e.texImage3D(n.TEXTURE_3D,0,te,bt.width,bt.height,bt.depth,0,It,Wt,bt.data);else if(R.isFramebufferTexture){if(he)if(Vt)e.texStorage2D(n.TEXTURE_2D,Tt,te,bt.width,bt.height);else{let Q=bt.width,ht=bt.height;for(let Ot=0;Ot<Tt;Ot++)e.texImage2D(n.TEXTURE_2D,Ot,te,Q,ht,0,It,Wt,null),Q>>=1,ht>>=1}}else if(Yt.length>0){if(Vt&&he){let Q=zt(Yt[0]);e.texStorage2D(n.TEXTURE_2D,Tt,te,Q.width,Q.height)}for(let Q=0,ht=Yt.length;Q<ht;Q++)Ut=Yt[Q],Vt?O&&e.texSubImage2D(n.TEXTURE_2D,Q,0,0,It,Wt,Ut):e.texImage2D(n.TEXTURE_2D,Q,te,It,Wt,Ut);R.generateMipmaps=!1}else if(Vt){if(he){let Q=zt(bt);e.texStorage2D(n.TEXTURE_2D,Tt,te,Q.width,Q.height)}O&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,It,Wt,bt)}else e.texImage2D(n.TEXTURE_2D,0,te,It,Wt,bt);m(R)&&p(lt),ct.__version=W.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function tt(L,R,$){if(R.image.length!==6)return;let lt=Ct(L,R),H=R.source;e.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+$);let W=i.get(H);if(H.version!==W.__version||lt===!0){e.activeTexture(n.TEXTURE0+$);let ct=Ce.getPrimaries(Ce.workingColorSpace),nt=R.colorSpace===Li?null:Ce.getPrimaries(R.colorSpace),Mt=R.colorSpace===Li||ct===nt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let Qt=R.isCompressedTexture||R.image[0].isCompressedTexture,bt=R.image[0]&&R.image[0].isDataTexture,It=[];for(let ht=0;ht<6;ht++)!Qt&&!bt?It[ht]=y(R.image[ht],!0,s.maxCubemapSize):It[ht]=bt?R.image[ht].image:R.image[ht],It[ht]=re(R,It[ht]);let Wt=It[0],te=r.convert(R.format,R.colorSpace),Ut=r.convert(R.type),Yt=x(R.internalFormat,te,Ut,R.colorSpace),Vt=R.isVideoTexture!==!0,he=W.__version===void 0||lt===!0,O=H.dataReady,Tt=A(R,Wt);it(n.TEXTURE_CUBE_MAP,R);let Q;if(Qt){Vt&&he&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Tt,Yt,Wt.width,Wt.height);for(let ht=0;ht<6;ht++){Q=It[ht].mipmaps;for(let Ot=0;Ot<Q.length;Ot++){let Bt=Q[Ot];R.format!==ci?te!==null?Vt?O&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ot,0,0,Bt.width,Bt.height,te,Bt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ot,Yt,Bt.width,Bt.height,0,Bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Vt?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ot,0,0,Bt.width,Bt.height,te,Ut,Bt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ot,Yt,Bt.width,Bt.height,0,te,Ut,Bt.data)}}}else{if(Q=R.mipmaps,Vt&&he){Q.length>0&&Tt++;let ht=zt(It[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Tt,Yt,ht.width,ht.height)}for(let ht=0;ht<6;ht++)if(bt){Vt?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,It[ht].width,It[ht].height,te,Ut,It[ht].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,Yt,It[ht].width,It[ht].height,0,te,Ut,It[ht].data);for(let Ot=0;Ot<Q.length;Ot++){let ge=Q[Ot].image[ht].image;Vt?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ot+1,0,0,ge.width,ge.height,te,Ut,ge.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ot+1,Yt,ge.width,ge.height,0,te,Ut,ge.data)}}else{Vt?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,te,Ut,It[ht]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,Yt,te,Ut,It[ht]);for(let Ot=0;Ot<Q.length;Ot++){let Bt=Q[Ot];Vt?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ot+1,0,0,te,Ut,Bt.image[ht]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ot+1,Yt,te,Ut,Bt.image[ht])}}}m(R)&&p(n.TEXTURE_CUBE_MAP),W.__version=H.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function dt(L,R,$,lt,H,W){let ct=r.convert($.format,$.colorSpace),nt=r.convert($.type),Mt=x($.internalFormat,ct,nt,$.colorSpace),Qt=i.get(R),bt=i.get($);if(bt.__renderTarget=R,!Qt.__hasExternalTextures){let It=Math.max(1,R.width>>W),Wt=Math.max(1,R.height>>W);H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?e.texImage3D(H,W,Mt,It,Wt,R.depth,0,ct,nt,null):e.texImage2D(H,W,Mt,It,Wt,0,ct,nt,null)}e.bindFramebuffer(n.FRAMEBUFFER,L),Nt(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,lt,H,bt.__webglTexture,0,pt(R)):(H===n.TEXTURE_2D||H>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&H<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,lt,H,bt.__webglTexture,W),e.bindFramebuffer(n.FRAMEBUFFER,null)}function et(L,R,$){if(n.bindRenderbuffer(n.RENDERBUFFER,L),R.depthBuffer){let lt=R.depthTexture,H=lt&&lt.isDepthTexture?lt.type:null,W=v(R.stencilBuffer,H),ct=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,nt=pt(R);Nt(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,nt,W,R.width,R.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,nt,W,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,W,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ct,n.RENDERBUFFER,L)}else{let lt=R.textures;for(let H=0;H<lt.length;H++){let W=lt[H],ct=r.convert(W.format,W.colorSpace),nt=r.convert(W.type),Mt=x(W.internalFormat,ct,nt,W.colorSpace),Qt=pt(R);$&&Nt(R)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Qt,Mt,R.width,R.height):Nt(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Qt,Mt,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,Mt,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function rt(L,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,L),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let lt=i.get(R.depthTexture);lt.__renderTarget=R,(!lt.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),q(R.depthTexture,0);let H=lt.__webglTexture,W=pt(R);if(R.depthTexture.format===ro)Nt(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,H,0,W):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,H,0);else if(R.depthTexture.format===fo)Nt(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,H,0,W):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,H,0);else throw new Error("Unknown depthTexture format")}function mt(L){let R=i.get(L),$=L.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==L.depthTexture){let lt=L.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),lt){let H=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,lt.removeEventListener("dispose",H)};lt.addEventListener("dispose",H),R.__depthDisposeCallback=H}R.__boundDepthTexture=lt}if(L.depthTexture&&!R.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");rt(R.__webglFramebuffer,L)}else if($){R.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[lt]),R.__webglDepthbuffer[lt]===void 0)R.__webglDepthbuffer[lt]=n.createRenderbuffer(),et(R.__webglDepthbuffer[lt],L,!1);else{let H=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,W=R.__webglDepthbuffer[lt];n.bindRenderbuffer(n.RENDERBUFFER,W),n.framebufferRenderbuffer(n.FRAMEBUFFER,H,n.RENDERBUFFER,W)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),et(R.__webglDepthbuffer,L,!1);else{let lt=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,H=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,H),n.framebufferRenderbuffer(n.FRAMEBUFFER,lt,n.RENDERBUFFER,H)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function gt(L,R,$){let lt=i.get(L);R!==void 0&&dt(lt.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),$!==void 0&&mt(L)}function Ht(L){let R=L.texture,$=i.get(L),lt=i.get(R);L.addEventListener("dispose",C);let H=L.textures,W=L.isWebGLCubeRenderTarget===!0,ct=H.length>1;if(ct||(lt.__webglTexture===void 0&&(lt.__webglTexture=n.createTexture()),lt.__version=R.version,o.memory.textures++),W){$.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(R.mipmaps&&R.mipmaps.length>0){$.__webglFramebuffer[nt]=[];for(let Mt=0;Mt<R.mipmaps.length;Mt++)$.__webglFramebuffer[nt][Mt]=n.createFramebuffer()}else $.__webglFramebuffer[nt]=n.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){$.__webglFramebuffer=[];for(let nt=0;nt<R.mipmaps.length;nt++)$.__webglFramebuffer[nt]=n.createFramebuffer()}else $.__webglFramebuffer=n.createFramebuffer();if(ct)for(let nt=0,Mt=H.length;nt<Mt;nt++){let Qt=i.get(H[nt]);Qt.__webglTexture===void 0&&(Qt.__webglTexture=n.createTexture(),o.memory.textures++)}if(L.samples>0&&Nt(L)===!1){$.__webglMultisampledFramebuffer=n.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let nt=0;nt<H.length;nt++){let Mt=H[nt];$.__webglColorRenderbuffer[nt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,$.__webglColorRenderbuffer[nt]);let Qt=r.convert(Mt.format,Mt.colorSpace),bt=r.convert(Mt.type),It=x(Mt.internalFormat,Qt,bt,Mt.colorSpace,L.isXRRenderTarget===!0),Wt=pt(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,Wt,It,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+nt,n.RENDERBUFFER,$.__webglColorRenderbuffer[nt])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&($.__webglDepthRenderbuffer=n.createRenderbuffer(),et($.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(W){e.bindTexture(n.TEXTURE_CUBE_MAP,lt.__webglTexture),it(n.TEXTURE_CUBE_MAP,R);for(let nt=0;nt<6;nt++)if(R.mipmaps&&R.mipmaps.length>0)for(let Mt=0;Mt<R.mipmaps.length;Mt++)dt($.__webglFramebuffer[nt][Mt],L,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Mt);else dt($.__webglFramebuffer[nt],L,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);m(R)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ct){for(let nt=0,Mt=H.length;nt<Mt;nt++){let Qt=H[nt],bt=i.get(Qt);e.bindTexture(n.TEXTURE_2D,bt.__webglTexture),it(n.TEXTURE_2D,Qt),dt($.__webglFramebuffer,L,Qt,n.COLOR_ATTACHMENT0+nt,n.TEXTURE_2D,0),m(Qt)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let nt=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(nt=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(nt,lt.__webglTexture),it(nt,R),R.mipmaps&&R.mipmaps.length>0)for(let Mt=0;Mt<R.mipmaps.length;Mt++)dt($.__webglFramebuffer[Mt],L,R,n.COLOR_ATTACHMENT0,nt,Mt);else dt($.__webglFramebuffer,L,R,n.COLOR_ATTACHMENT0,nt,0);m(R)&&p(nt),e.unbindTexture()}L.depthBuffer&&mt(L)}function st(L){let R=L.textures;for(let $=0,lt=R.length;$<lt;$++){let H=R[$];if(m(H)){let W=_(L),ct=i.get(H).__webglTexture;e.bindTexture(W,ct),p(W),e.unbindTexture()}}}let ot=[],z=[];function Ft(L){if(L.samples>0){if(Nt(L)===!1){let R=L.textures,$=L.width,lt=L.height,H=n.COLOR_BUFFER_BIT,W=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=i.get(L),nt=R.length>1;if(nt)for(let Mt=0;Mt<R.length;Mt++)e.bindFramebuffer(n.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ct.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ct.__webglFramebuffer);for(let Mt=0;Mt<R.length;Mt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(H|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(H|=n.STENCIL_BUFFER_BIT)),nt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ct.__webglColorRenderbuffer[Mt]);let Qt=i.get(R[Mt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Qt,0)}n.blitFramebuffer(0,0,$,lt,0,0,$,lt,H,n.NEAREST),l===!0&&(ot.length=0,z.length=0,ot.push(n.COLOR_ATTACHMENT0+Mt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(ot.push(W),z.push(W),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,z)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ot))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),nt)for(let Mt=0;Mt<R.length;Mt++){e.bindFramebuffer(n.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.RENDERBUFFER,ct.__webglColorRenderbuffer[Mt]);let Qt=i.get(R[Mt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.TEXTURE_2D,Qt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ct.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let R=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function pt(L){return Math.min(s.maxSamples,L.samples)}function Nt(L){let R=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Rt(L){let R=o.render.frame;h.get(L)!==R&&(h.set(L,R),L.update())}function re(L,R){let $=L.colorSpace,lt=L.format,H=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||$!==_o&&$!==Li&&(Ce.getTransfer($)===Ve?(lt!==ci||H!==cs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),R}function zt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=U,this.setTexture2D=q,this.setTexture2DArray=G,this.setTexture3D=ut,this.setTextureCube=K,this.rebindTextures=gt,this.setupRenderTarget=Ht,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=Ft,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=Nt}function wy(n,t){function e(i,s=Li){let r,o=Ce.getTransfer(s);if(i===cs)return n.UNSIGNED_BYTE;if(i===Bu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ku)return n.UNSIGNED_SHORT_5_5_5_1;if(i===lp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===op)return n.BYTE;if(i===ap)return n.SHORT;if(i===ia)return n.UNSIGNED_SHORT;if(i===Ou)return n.INT;if(i===lr)return n.UNSIGNED_INT;if(i===Kn)return n.FLOAT;if(i===ki)return n.HALF_FLOAT;if(i===cp)return n.ALPHA;if(i===hp)return n.RGB;if(i===ci)return n.RGBA;if(i===up)return n.LUMINANCE;if(i===fp)return n.LUMINANCE_ALPHA;if(i===ro)return n.DEPTH_COMPONENT;if(i===fo)return n.DEPTH_STENCIL;if(i===ua)return n.RED;if(i===Hu)return n.RED_INTEGER;if(i===dp)return n.RG;if(i===Vu)return n.RG_INTEGER;if(i===Gu)return n.RGBA_INTEGER;if(i===ol||i===al||i===ll||i===cl)if(o===Ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ol)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===al)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ll)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===cl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ol)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===al)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ll)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===cl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===bh||i===Eh||i===Sh||i===wh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===bh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Eh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Sh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===wh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Th||i===Ah||i===Rh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Th||i===Ah)return o===Ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Rh)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ch||i===Ph||i===Ih||i===Dh||i===Lh||i===Uh||i===Nh||i===zh||i===Fh||i===Oh||i===Bh||i===kh||i===Hh||i===Vh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ch)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ph)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ih)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Dh)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Lh)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Uh)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Nh)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===zh)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Fh)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Oh)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Bh)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===kh)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Hh)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Vh)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===hl||i===Gh||i===Wh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===hl)return o===Ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Gh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Wh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===pp||i===Xh||i===qh||i===Yh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===hl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Xh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===qh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Yh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===uo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var uu=class extends Zn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ne=class extends Le{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ty={type:"move"},jo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ne,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ne,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ne,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,i),p=this._getHandJoint(c,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ty)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ne;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Ay=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ry=`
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

}`,fu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new Vn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new je({vertexShader:Ay,fragmentShader:Ry,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ft(new ui(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},du=class extends Ps{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,y=new fu,m=e.getContextAttributes(),p=null,_=null,x=[],v=[],A=new xt,S=null,C=new Zn;C.viewport=new We;let I=new Zn;I.viewport=new We;let w=[C,I],b=new uu,T=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let tt=x[Z];return tt===void 0&&(tt=new jo,x[Z]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(Z){let tt=x[Z];return tt===void 0&&(tt=new jo,x[Z]=tt),tt.getGripSpace()},this.getHand=function(Z){let tt=x[Z];return tt===void 0&&(tt=new jo,x[Z]=tt),tt.getHandSpace()};function N(Z){let tt=v.indexOf(Z.inputSource);if(tt===-1)return;let dt=x[tt];dt!==void 0&&(dt.update(Z.inputSource,Z.frame,c||o),dt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function k(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",q);for(let Z=0;Z<x.length;Z++){let tt=v[Z];tt!==null&&(v[Z]=null,x[Z].disconnect(tt))}T=null,U=null,y.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,_=null,Ct.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",k),s.addEventListener("inputsourceschange",q),m.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(A),s.renderState.layers===void 0){let tt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,tt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Fn(f.framebufferWidth,f.framebufferHeight,{format:ci,type:cs,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let tt=null,dt=null,et=null;m.depth&&(et=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=m.stencil?fo:ro,dt=m.stencil?uo:lr);let rt={colorFormat:e.RGBA8,depthFormat:et,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(rt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new Fn(d.textureWidth,d.textureHeight,{format:ci,type:cs,depthTexture:new Ml(d.textureWidth,d.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ct.setContext(s),Ct.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function q(Z){for(let tt=0;tt<Z.removed.length;tt++){let dt=Z.removed[tt],et=v.indexOf(dt);et>=0&&(v[et]=null,x[et].disconnect(dt))}for(let tt=0;tt<Z.added.length;tt++){let dt=Z.added[tt],et=v.indexOf(dt);if(et===-1){for(let mt=0;mt<x.length;mt++)if(mt>=v.length){v.push(dt),et=mt;break}else if(v[mt]===null){v[mt]=dt,et=mt;break}if(et===-1)break}let rt=x[et];rt&&rt.connect(dt)}}let G=new F,ut=new F;function K(Z,tt,dt){G.setFromMatrixPosition(tt.matrixWorld),ut.setFromMatrixPosition(dt.matrixWorld);let et=G.distanceTo(ut),rt=tt.projectionMatrix.elements,mt=dt.projectionMatrix.elements,gt=rt[14]/(rt[10]-1),Ht=rt[14]/(rt[10]+1),st=(rt[9]+1)/rt[5],ot=(rt[9]-1)/rt[5],z=(rt[8]-1)/rt[0],Ft=(mt[8]+1)/mt[0],pt=gt*z,Nt=gt*Ft,Rt=et/(-z+Ft),re=Rt*-z;if(tt.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(re),Z.translateZ(Rt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),rt[10]===-1)Z.projectionMatrix.copy(tt.projectionMatrix),Z.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let zt=gt+Rt,L=Ht+Rt,R=pt-re,$=Nt+(et-re),lt=st*Ht/L*zt,H=ot*Ht/L*zt;Z.projectionMatrix.makePerspective(R,$,lt,H,zt,L),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function _t(Z,tt){tt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(tt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let tt=Z.near,dt=Z.far;y.texture!==null&&(y.depthNear>0&&(tt=y.depthNear),y.depthFar>0&&(dt=y.depthFar)),b.near=I.near=C.near=tt,b.far=I.far=C.far=dt,(T!==b.near||U!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),T=b.near,U=b.far),C.layers.mask=Z.layers.mask|2,I.layers.mask=Z.layers.mask|4,b.layers.mask=C.layers.mask|I.layers.mask;let et=Z.parent,rt=b.cameras;_t(b,et);for(let mt=0;mt<rt.length;mt++)_t(rt[mt],et);rt.length===2?K(b,C,I):b.projectionMatrix.copy(C.projectionMatrix),B(Z,b,et)};function B(Z,tt,dt){dt===null?Z.matrix.copy(tt.matrixWorld):(Z.matrix.copy(dt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(tt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(tt.projectionMatrix),Z.projectionMatrixInverse.copy(tt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Kh*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(b)};let D=null;function it(Z,tt){if(h=tt.getViewerPose(c||o),g=tt,h!==null){let dt=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let et=!1;dt.length!==b.cameras.length&&(b.cameras.length=0,et=!0);for(let mt=0;mt<dt.length;mt++){let gt=dt[mt],Ht=null;if(f!==null)Ht=f.getViewport(gt);else{let ot=u.getViewSubImage(d,gt);Ht=ot.viewport,mt===0&&(t.setRenderTargetTextures(_,ot.colorTexture,d.ignoreDepthValues?void 0:ot.depthStencilTexture),t.setRenderTarget(_))}let st=w[mt];st===void 0&&(st=new Zn,st.layers.enable(mt),st.viewport=new We,w[mt]=st),st.matrix.fromArray(gt.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(gt.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(Ht.x,Ht.y,Ht.width,Ht.height),mt===0&&(b.matrix.copy(st.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),et===!0&&b.cameras.push(st)}let rt=s.enabledFeatures;if(rt&&rt.includes("depth-sensing")){let mt=u.getDepthInformation(dt[0]);mt&&mt.isValid&&mt.texture&&y.init(t,mt,s.renderState)}}for(let dt=0;dt<x.length;dt++){let et=v[dt],rt=x[dt];et!==null&&rt!==void 0&&rt.update(et,tt,c||o)}D&&D(Z,tt),tt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:tt}),g=null}let Ct=new Mp;Ct.setAnimationLoop(it),this.setAnimationLoop=function(Z){D=Z},this.dispose=function(){}}},sr=new Jn,Cy=new Me;function Py(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,_p(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,x,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,_,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Cn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Cn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=t.get(p),x=_.envMap,v=_.envMapRotation;x&&(m.envMap.value=x,sr.copy(v),sr.x*=-1,sr.y*=-1,sr.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(sr.y*=-1,sr.z*=-1),m.envMapRotation.value.setFromMatrix4(Cy.makeRotationFromEuler(sr)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,_,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=x*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Cn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let _=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Iy(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,x){let v=x.program;i.uniformBlockBinding(_,v)}function c(_,x){let v=s[_.id];v===void 0&&(g(_),v=h(_),s[_.id]=v,_.addEventListener("dispose",m));let A=x.program;i.updateUBOMapping(_,A);let S=t.render.frame;r[_.id]!==S&&(d(_),r[_.id]=S)}function h(_){let x=u();_.__bindingPointIndex=x;let v=n.createBuffer(),A=_.__size,S=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,A,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,v),v}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let x=s[_.id],v=_.uniforms,A=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let S=0,C=v.length;S<C;S++){let I=Array.isArray(v[S])?v[S]:[v[S]];for(let w=0,b=I.length;w<b;w++){let T=I[w];if(f(T,S,w,A)===!0){let U=T.__offset,N=Array.isArray(T.value)?T.value:[T.value],k=0;for(let q=0;q<N.length;q++){let G=N[q],ut=y(G);typeof G=="number"||typeof G=="boolean"?(T.__data[0]=G,n.bufferSubData(n.UNIFORM_BUFFER,U+k,T.__data)):G.isMatrix3?(T.__data[0]=G.elements[0],T.__data[1]=G.elements[1],T.__data[2]=G.elements[2],T.__data[3]=0,T.__data[4]=G.elements[3],T.__data[5]=G.elements[4],T.__data[6]=G.elements[5],T.__data[7]=0,T.__data[8]=G.elements[6],T.__data[9]=G.elements[7],T.__data[10]=G.elements[8],T.__data[11]=0):(G.toArray(T.__data,k),k+=ut.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,T.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(_,x,v,A){let S=_.value,C=x+"_"+v;if(A[C]===void 0)return typeof S=="number"||typeof S=="boolean"?A[C]=S:A[C]=S.clone(),!0;{let I=A[C];if(typeof S=="number"||typeof S=="boolean"){if(I!==S)return A[C]=S,!0}else if(I.equals(S)===!1)return I.copy(S),!0}return!1}function g(_){let x=_.uniforms,v=0,A=16;for(let C=0,I=x.length;C<I;C++){let w=Array.isArray(x[C])?x[C]:[x[C]];for(let b=0,T=w.length;b<T;b++){let U=w[b],N=Array.isArray(U.value)?U.value:[U.value];for(let k=0,q=N.length;k<q;k++){let G=N[k],ut=y(G),K=v%A,_t=K%ut.boundary,B=K+_t;v+=_t,B!==0&&A-B<ut.storage&&(v+=A-B),U.__data=new Float32Array(ut.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=v,v+=ut.storage}}}let S=v%A;return S>0&&(v+=A-S),_.__size=v,_.__cache={},this}function y(_){let x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=48,x.storage=48):_.isMatrix4?(x.boundary=64,x.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),x}function m(_){let x=_.target;x.removeEventListener("dispose",m);let v=o.indexOf(x.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var bl=class{constructor(t={}){let{canvas:e=Dm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),y=new Int32Array(4),m=null,p=null,_=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=dn,this.toneMapping=Fi,this.toneMappingExposure=1;let v=this,A=!1,S=0,C=0,I=null,w=-1,b=null,T=new We,U=new We,N=null,k=new Xt(0),q=0,G=e.width,ut=e.height,K=1,_t=null,B=null,D=new We(0,0,G,ut),it=new We(0,0,G,ut),Ct=!1,Z=new hr,tt=!1,dt=!1,et=new Me,rt=new Me,mt=new F,gt=new We,Ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function ot(){return I===null?K:1}let z=i;function Ft(P,V){return e.getContext(P,V)}try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",ht,!1),e.addEventListener("webglcontextrestored",Ot,!1),e.addEventListener("webglcontextcreationerror",Bt,!1),z===null){let V="webgl2";if(z=Ft(V,P),z===null)throw Ft(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let pt,Nt,Rt,re,zt,L,R,$,lt,H,W,ct,nt,Mt,Qt,bt,It,Wt,te,Ut,Yt,Vt,he,O;function Tt(){pt=new Yv(z),pt.init(),Vt=new wy(z,pt),Nt=new Hv(z,pt,t,Vt),Rt=new by(z,pt),Nt.reverseDepthBuffer&&d&&Rt.buffers.depth.setReversed(!0),re=new Kv(z),zt=new cy,L=new Sy(z,pt,Rt,zt,Nt,Vt,re),R=new Gv(v),$=new qv(v),lt=new ig(z),he=new Bv(z,lt),H=new $v(z,lt,re,he),W=new jv(z,H,lt,re),te=new Jv(z,Nt,L),bt=new Vv(zt),ct=new ly(v,R,$,pt,Nt,he,bt),nt=new Py(v,zt),Mt=new uy,Qt=new xy(pt),Wt=new Ov(v,R,$,Rt,W,f,l),It=new _y(v,W,Nt),O=new Iy(z,re,Nt,Rt),Ut=new kv(z,pt,re),Yt=new Zv(z,pt,re),re.programs=ct.programs,v.capabilities=Nt,v.extensions=pt,v.properties=zt,v.renderLists=Mt,v.shadowMap=It,v.state=Rt,v.info=re}Tt();let Q=new du(v,z);this.xr=Q,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let P=pt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=pt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(P){P!==void 0&&(K=P,this.setSize(G,ut,!1))},this.getSize=function(P){return P.set(G,ut)},this.setSize=function(P,V,J=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=P,ut=V,e.width=Math.floor(P*K),e.height=Math.floor(V*K),J===!0&&(e.style.width=P+"px",e.style.height=V+"px"),this.setViewport(0,0,P,V)},this.getDrawingBufferSize=function(P){return P.set(G*K,ut*K).floor()},this.setDrawingBufferSize=function(P,V,J){G=P,ut=V,K=J,e.width=Math.floor(P*J),e.height=Math.floor(V*J),this.setViewport(0,0,P,V)},this.getCurrentViewport=function(P){return P.copy(T)},this.getViewport=function(P){return P.copy(D)},this.setViewport=function(P,V,J,j){P.isVector4?D.set(P.x,P.y,P.z,P.w):D.set(P,V,J,j),Rt.viewport(T.copy(D).multiplyScalar(K).round())},this.getScissor=function(P){return P.copy(it)},this.setScissor=function(P,V,J,j){P.isVector4?it.set(P.x,P.y,P.z,P.w):it.set(P,V,J,j),Rt.scissor(U.copy(it).multiplyScalar(K).round())},this.getScissorTest=function(){return Ct},this.setScissorTest=function(P){Rt.setScissorTest(Ct=P)},this.setOpaqueSort=function(P){_t=P},this.setTransparentSort=function(P){B=P},this.getClearColor=function(P){return P.copy(Wt.getClearColor())},this.setClearColor=function(){Wt.setClearColor.apply(Wt,arguments)},this.getClearAlpha=function(){return Wt.getClearAlpha()},this.setClearAlpha=function(){Wt.setClearAlpha.apply(Wt,arguments)},this.clear=function(P=!0,V=!0,J=!0){let j=0;if(P){let X=!1;if(I!==null){let wt=I.texture.format;X=wt===Gu||wt===Vu||wt===Hu}if(X){let wt=I.texture.type,kt=wt===cs||wt===lr||wt===ia||wt===uo||wt===Bu||wt===ku,Kt=Wt.getClearColor(),Jt=Wt.getClearAlpha(),fe=Kt.r,xe=Kt.g,jt=Kt.b;kt?(g[0]=fe,g[1]=xe,g[2]=jt,g[3]=Jt,z.clearBufferuiv(z.COLOR,0,g)):(y[0]=fe,y[1]=xe,y[2]=jt,y[3]=Jt,z.clearBufferiv(z.COLOR,0,y))}else j|=z.COLOR_BUFFER_BIT}V&&(j|=z.DEPTH_BUFFER_BIT),J&&(j|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ht,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),Mt.dispose(),Qt.dispose(),zt.dispose(),R.dispose(),$.dispose(),W.dispose(),he.dispose(),O.dispose(),ct.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",Hf),Q.removeEventListener("sessionend",Vf),js.stop()};function ht(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Ot(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let P=re.autoReset,V=It.enabled,J=It.autoUpdate,j=It.needsUpdate,X=It.type;Tt(),re.autoReset=P,It.enabled=V,It.autoUpdate=J,It.needsUpdate=j,It.type=X}function Bt(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function ge(P){let V=P.target;V.removeEventListener("dispose",ge),ln(V)}function ln(P){Bn(P),zt.remove(P)}function Bn(P){let V=zt.get(P).programs;V!==void 0&&(V.forEach(function(J){ct.releaseProgram(J)}),P.isShaderMaterial&&ct.releaseShaderCache(P))}this.renderBufferDirect=function(P,V,J,j,X,wt){V===null&&(V=Ht);let kt=X.isMesh&&X.matrixWorld.determinant()<0,Kt=W0(P,V,J,j,X);Rt.setMaterial(j,kt);let Jt=J.index,fe=1;if(j.wireframe===!0){if(Jt=H.getWireframeAttribute(J),Jt===void 0)return;fe=2}let xe=J.drawRange,jt=J.attributes.position,Ie=xe.start*fe,Ye=(xe.start+xe.count)*fe;wt!==null&&(Ie=Math.max(Ie,wt.start*fe),Ye=Math.min(Ye,(wt.start+wt.count)*fe)),Jt!==null?(Ie=Math.max(Ie,0),Ye=Math.min(Ye,Jt.count)):jt!=null&&(Ie=Math.max(Ie,0),Ye=Math.min(Ye,jt.count));let Ke=Ye-Ie;if(Ke<0||Ke===1/0)return;he.setup(X,j,Kt,J,Jt);let Qn,ze=Ut;if(Jt!==null&&(Qn=lt.get(Jt),ze=Yt,ze.setIndex(Qn)),X.isMesh)j.wireframe===!0?(Rt.setLineWidth(j.wireframeLinewidth*ot()),ze.setMode(z.LINES)):ze.setMode(z.TRIANGLES);else if(X.isLine){let ee=j.linewidth;ee===void 0&&(ee=1),Rt.setLineWidth(ee*ot()),X.isLineSegments?ze.setMode(z.LINES):X.isLineLoop?ze.setMode(z.LINE_LOOP):ze.setMode(z.LINE_STRIP)}else X.isPoints?ze.setMode(z.POINTS):X.isSprite&&ze.setMode(z.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)ze.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(pt.get("WEBGL_multi_draw"))ze.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let ee=X._multiDrawStarts,Ki=X._multiDrawCounts,Fe=X._multiDrawCount,yi=Jt?lt.get(Jt).bytesPerElement:1,zr=zt.get(j).currentProgram.getUniforms();for(let oi=0;oi<Fe;oi++)zr.setValue(z,"_gl_DrawID",oi),ze.render(ee[oi]/yi,Ki[oi])}else if(X.isInstancedMesh)ze.renderInstances(Ie,Ke,X.count);else if(J.isInstancedBufferGeometry){let ee=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ki=Math.min(J.instanceCount,ee);ze.renderInstances(Ie,Ke,Ki)}else ze.render(Ie,Ke)};function Be(P,V,J){P.transparent===!0&&P.side===ke&&P.forceSinglePass===!1?(P.side=Cn,P.needsUpdate=!0,Pa(P,V,J),P.side=Oi,P.needsUpdate=!0,Pa(P,V,J),P.side=ke):Pa(P,V,J)}this.compile=function(P,V,J=null){J===null&&(J=P),p=Qt.get(J),p.init(V),x.push(p),J.traverseVisible(function(X){X.isLight&&X.layers.test(V.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),P!==J&&P.traverseVisible(function(X){X.isLight&&X.layers.test(V.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights();let j=new Set;return P.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let wt=X.material;if(wt)if(Array.isArray(wt))for(let kt=0;kt<wt.length;kt++){let Kt=wt[kt];Be(Kt,J,X),j.add(Kt)}else Be(wt,J,X),j.add(wt)}),x.pop(),p=null,j},this.compileAsync=function(P,V,J=null){let j=this.compile(P,V,J);return new Promise(X=>{function wt(){if(j.forEach(function(kt){zt.get(kt).currentProgram.isReady()&&j.delete(kt)}),j.size===0){X(P);return}setTimeout(wt,10)}pt.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let vi=null;function Zi(P){vi&&vi(P)}function Hf(){js.stop()}function Vf(){js.start()}let js=new Mp;js.setAnimationLoop(Zi),typeof self<"u"&&js.setContext(self),this.setAnimationLoop=function(P){vi=P,Q.setAnimationLoop(P),P===null?js.stop():js.start()},Q.addEventListener("sessionstart",Hf),Q.addEventListener("sessionend",Vf),this.render=function(P,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(V),V=Q.getCamera()),P.isScene===!0&&P.onBeforeRender(v,P,V,I),p=Qt.get(P,x.length),p.init(V),x.push(p),rt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),Z.setFromProjectionMatrix(rt),dt=this.localClippingEnabled,tt=bt.init(this.clippingPlanes,dt),m=Mt.get(P,_.length),m.init(),_.push(m),Q.enabled===!0&&Q.isPresenting===!0){let wt=v.xr.getDepthSensingMesh();wt!==null&&Cc(wt,V,-1/0,v.sortObjects)}Cc(P,V,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(_t,B),st=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,st&&Wt.addToRenderList(m,P),this.info.render.frame++,tt===!0&&bt.beginShadows();let J=p.state.shadowsArray;It.render(J,P,V),tt===!0&&bt.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=m.opaque,X=m.transmissive;if(p.setupLights(),V.isArrayCamera){let wt=V.cameras;if(X.length>0)for(let kt=0,Kt=wt.length;kt<Kt;kt++){let Jt=wt[kt];Wf(j,X,P,Jt)}st&&Wt.render(P);for(let kt=0,Kt=wt.length;kt<Kt;kt++){let Jt=wt[kt];Gf(m,P,Jt,Jt.viewport)}}else X.length>0&&Wf(j,X,P,V),st&&Wt.render(P),Gf(m,P,V);I!==null&&(L.updateMultisampleRenderTarget(I),L.updateRenderTargetMipmap(I)),P.isScene===!0&&P.onAfterRender(v,P,V),he.resetDefaultState(),w=-1,b=null,x.pop(),x.length>0?(p=x[x.length-1],tt===!0&&bt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function Cc(P,V,J,j){if(P.visible===!1)return;if(P.layers.test(V.layers)){if(P.isGroup)J=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(V);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||Z.intersectsSprite(P)){j&&gt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(rt);let kt=W.update(P),Kt=P.material;Kt.visible&&m.push(P,kt,Kt,J,gt.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||Z.intersectsObject(P))){let kt=W.update(P),Kt=P.material;if(j&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),gt.copy(P.boundingSphere.center)):(kt.boundingSphere===null&&kt.computeBoundingSphere(),gt.copy(kt.boundingSphere.center)),gt.applyMatrix4(P.matrixWorld).applyMatrix4(rt)),Array.isArray(Kt)){let Jt=kt.groups;for(let fe=0,xe=Jt.length;fe<xe;fe++){let jt=Jt[fe],Ie=Kt[jt.materialIndex];Ie&&Ie.visible&&m.push(P,kt,Ie,J,gt.z,jt)}}else Kt.visible&&m.push(P,kt,Kt,J,gt.z,null)}}let wt=P.children;for(let kt=0,Kt=wt.length;kt<Kt;kt++)Cc(wt[kt],V,J,j)}function Gf(P,V,J,j){let X=P.opaque,wt=P.transmissive,kt=P.transparent;p.setupLightsView(J),tt===!0&&bt.setGlobalState(v.clippingPlanes,J),j&&Rt.viewport(T.copy(j)),X.length>0&&Ca(X,V,J),wt.length>0&&Ca(wt,V,J),kt.length>0&&Ca(kt,V,J),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function Wf(P,V,J,j){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new Fn(1,1,{generateMipmaps:!0,type:pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float")?ki:cs,minFilter:zi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ce.workingColorSpace}));let wt=p.state.transmissionRenderTarget[j.id],kt=j.viewport||T;wt.setSize(kt.z,kt.w);let Kt=v.getRenderTarget();v.setRenderTarget(wt),v.getClearColor(k),q=v.getClearAlpha(),q<1&&v.setClearColor(16777215,.5),v.clear(),st&&Wt.render(J);let Jt=v.toneMapping;v.toneMapping=Fi;let fe=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),tt===!0&&bt.setGlobalState(v.clippingPlanes,j),Ca(P,J,j),L.updateMultisampleRenderTarget(wt),L.updateRenderTargetMipmap(wt),pt.has("WEBGL_multisampled_render_to_texture")===!1){let xe=!1;for(let jt=0,Ie=V.length;jt<Ie;jt++){let Ye=V[jt],Ke=Ye.object,Qn=Ye.geometry,ze=Ye.material,ee=Ye.group;if(ze.side===ke&&Ke.layers.test(j.layers)){let Ki=ze.side;ze.side=Cn,ze.needsUpdate=!0,Xf(Ke,J,j,Qn,ze,ee),ze.side=Ki,ze.needsUpdate=!0,xe=!0}}xe===!0&&(L.updateMultisampleRenderTarget(wt),L.updateRenderTargetMipmap(wt))}v.setRenderTarget(Kt),v.setClearColor(k,q),fe!==void 0&&(j.viewport=fe),v.toneMapping=Jt}function Ca(P,V,J){let j=V.isScene===!0?V.overrideMaterial:null;for(let X=0,wt=P.length;X<wt;X++){let kt=P[X],Kt=kt.object,Jt=kt.geometry,fe=j===null?kt.material:j,xe=kt.group;Kt.layers.test(J.layers)&&Xf(Kt,V,J,Jt,fe,xe)}}function Xf(P,V,J,j,X,wt){P.onBeforeRender(v,V,J,j,X,wt),P.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),X.onBeforeRender(v,V,J,j,P,wt),X.transparent===!0&&X.side===ke&&X.forceSinglePass===!1?(X.side=Cn,X.needsUpdate=!0,v.renderBufferDirect(J,V,j,X,P,wt),X.side=Oi,X.needsUpdate=!0,v.renderBufferDirect(J,V,j,X,P,wt),X.side=ke):v.renderBufferDirect(J,V,j,X,P,wt),P.onAfterRender(v,V,J,j,X,wt)}function Pa(P,V,J){V.isScene!==!0&&(V=Ht);let j=zt.get(P),X=p.state.lights,wt=p.state.shadowsArray,kt=X.state.version,Kt=ct.getParameters(P,X.state,wt,V,J),Jt=ct.getProgramCacheKey(Kt),fe=j.programs;j.environment=P.isMeshStandardMaterial?V.environment:null,j.fog=V.fog,j.envMap=(P.isMeshStandardMaterial?$:R).get(P.envMap||j.environment),j.envMapRotation=j.environment!==null&&P.envMap===null?V.environmentRotation:P.envMapRotation,fe===void 0&&(P.addEventListener("dispose",ge),fe=new Map,j.programs=fe);let xe=fe.get(Jt);if(xe!==void 0){if(j.currentProgram===xe&&j.lightsStateVersion===kt)return Yf(P,Kt),xe}else Kt.uniforms=ct.getUniforms(P),P.onBeforeCompile(Kt,v),xe=ct.acquireProgram(Kt,Jt),fe.set(Jt,xe),j.uniforms=Kt.uniforms;let jt=j.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(jt.clippingPlanes=bt.uniform),Yf(P,Kt),j.needsLights=q0(P),j.lightsStateVersion=kt,j.needsLights&&(jt.ambientLightColor.value=X.state.ambient,jt.lightProbe.value=X.state.probe,jt.directionalLights.value=X.state.directional,jt.directionalLightShadows.value=X.state.directionalShadow,jt.spotLights.value=X.state.spot,jt.spotLightShadows.value=X.state.spotShadow,jt.rectAreaLights.value=X.state.rectArea,jt.ltc_1.value=X.state.rectAreaLTC1,jt.ltc_2.value=X.state.rectAreaLTC2,jt.pointLights.value=X.state.point,jt.pointLightShadows.value=X.state.pointShadow,jt.hemisphereLights.value=X.state.hemi,jt.directionalShadowMap.value=X.state.directionalShadowMap,jt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,jt.spotShadowMap.value=X.state.spotShadowMap,jt.spotLightMatrix.value=X.state.spotLightMatrix,jt.spotLightMap.value=X.state.spotLightMap,jt.pointShadowMap.value=X.state.pointShadowMap,jt.pointShadowMatrix.value=X.state.pointShadowMatrix),j.currentProgram=xe,j.uniformsList=null,xe}function qf(P){if(P.uniformsList===null){let V=P.currentProgram.getUniforms();P.uniformsList=ao.seqWithValue(V.seq,P.uniforms)}return P.uniformsList}function Yf(P,V){let J=zt.get(P);J.outputColorSpace=V.outputColorSpace,J.batching=V.batching,J.batchingColor=V.batchingColor,J.instancing=V.instancing,J.instancingColor=V.instancingColor,J.instancingMorph=V.instancingMorph,J.skinning=V.skinning,J.morphTargets=V.morphTargets,J.morphNormals=V.morphNormals,J.morphColors=V.morphColors,J.morphTargetsCount=V.morphTargetsCount,J.numClippingPlanes=V.numClippingPlanes,J.numIntersection=V.numClipIntersection,J.vertexAlphas=V.vertexAlphas,J.vertexTangents=V.vertexTangents,J.toneMapping=V.toneMapping}function W0(P,V,J,j,X){V.isScene!==!0&&(V=Ht),L.resetTextureUnits();let wt=V.fog,kt=j.isMeshStandardMaterial?V.environment:null,Kt=I===null?v.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:_o,Jt=(j.isMeshStandardMaterial?$:R).get(j.envMap||kt),fe=j.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,xe=!!J.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),jt=!!J.morphAttributes.position,Ie=!!J.morphAttributes.normal,Ye=!!J.morphAttributes.color,Ke=Fi;j.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Ke=v.toneMapping);let Qn=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,ze=Qn!==void 0?Qn.length:0,ee=zt.get(j),Ki=p.state.lights;if(tt===!0&&(dt===!0||P!==b)){let fi=P===b&&j.id===w;bt.setState(j,P,fi)}let Fe=!1;j.version===ee.__version?(ee.needsLights&&ee.lightsStateVersion!==Ki.state.version||ee.outputColorSpace!==Kt||X.isBatchedMesh&&ee.batching===!1||!X.isBatchedMesh&&ee.batching===!0||X.isBatchedMesh&&ee.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&ee.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&ee.instancing===!1||!X.isInstancedMesh&&ee.instancing===!0||X.isSkinnedMesh&&ee.skinning===!1||!X.isSkinnedMesh&&ee.skinning===!0||X.isInstancedMesh&&ee.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&ee.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&ee.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&ee.instancingMorph===!1&&X.morphTexture!==null||ee.envMap!==Jt||j.fog===!0&&ee.fog!==wt||ee.numClippingPlanes!==void 0&&(ee.numClippingPlanes!==bt.numPlanes||ee.numIntersection!==bt.numIntersection)||ee.vertexAlphas!==fe||ee.vertexTangents!==xe||ee.morphTargets!==jt||ee.morphNormals!==Ie||ee.morphColors!==Ye||ee.toneMapping!==Ke||ee.morphTargetsCount!==ze)&&(Fe=!0):(Fe=!0,ee.__version=j.version);let yi=ee.currentProgram;Fe===!0&&(yi=Pa(j,V,X));let zr=!1,oi=!1,Bo=!1,Je=yi.getUniforms(),Ii=ee.uniforms;if(Rt.useProgram(yi.program)&&(zr=!0,oi=!0,Bo=!0),j.id!==w&&(w=j.id,oi=!0),zr||b!==P){Rt.buffers.depth.getReversed()?(et.copy(P.projectionMatrix),Um(et),Nm(et),Je.setValue(z,"projectionMatrix",et)):Je.setValue(z,"projectionMatrix",P.projectionMatrix),Je.setValue(z,"viewMatrix",P.matrixWorldInverse);let _s=Je.map.cameraPosition;_s!==void 0&&_s.setValue(z,mt.setFromMatrixPosition(P.matrixWorld)),Nt.logarithmicDepthBuffer&&Je.setValue(z,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Je.setValue(z,"isOrthographic",P.isOrthographicCamera===!0),b!==P&&(b=P,oi=!0,Bo=!0)}if(X.isSkinnedMesh){Je.setOptional(z,X,"bindMatrix"),Je.setOptional(z,X,"bindMatrixInverse");let fi=X.skeleton;fi&&(fi.boneTexture===null&&fi.computeBoneTexture(),Je.setValue(z,"boneTexture",fi.boneTexture,L))}X.isBatchedMesh&&(Je.setOptional(z,X,"batchingTexture"),Je.setValue(z,"batchingTexture",X._matricesTexture,L),Je.setOptional(z,X,"batchingIdTexture"),Je.setValue(z,"batchingIdTexture",X._indirectTexture,L),Je.setOptional(z,X,"batchingColorTexture"),X._colorsTexture!==null&&Je.setValue(z,"batchingColorTexture",X._colorsTexture,L));let ko=J.morphAttributes;if((ko.position!==void 0||ko.normal!==void 0||ko.color!==void 0)&&te.update(X,J,yi),(oi||ee.receiveShadow!==X.receiveShadow)&&(ee.receiveShadow=X.receiveShadow,Je.setValue(z,"receiveShadow",X.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Ii.envMap.value=Jt,Ii.flipEnvMap.value=Jt.isCubeTexture&&Jt.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&V.environment!==null&&(Ii.envMapIntensity.value=V.environmentIntensity),oi&&(Je.setValue(z,"toneMappingExposure",v.toneMappingExposure),ee.needsLights&&X0(Ii,Bo),wt&&j.fog===!0&&nt.refreshFogUniforms(Ii,wt),nt.refreshMaterialUniforms(Ii,j,K,ut,p.state.transmissionRenderTarget[P.id]),ao.upload(z,qf(ee),Ii,L)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(ao.upload(z,qf(ee),Ii,L),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Je.setValue(z,"center",X.center),Je.setValue(z,"modelViewMatrix",X.modelViewMatrix),Je.setValue(z,"normalMatrix",X.normalMatrix),Je.setValue(z,"modelMatrix",X.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let fi=j.uniformsGroups;for(let _s=0,Ms=fi.length;_s<Ms;_s++){let $f=fi[_s];O.update($f,yi),O.bind($f,yi)}}return yi}function X0(P,V){P.ambientLightColor.needsUpdate=V,P.lightProbe.needsUpdate=V,P.directionalLights.needsUpdate=V,P.directionalLightShadows.needsUpdate=V,P.pointLights.needsUpdate=V,P.pointLightShadows.needsUpdate=V,P.spotLights.needsUpdate=V,P.spotLightShadows.needsUpdate=V,P.rectAreaLights.needsUpdate=V,P.hemisphereLights.needsUpdate=V}function q0(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(P,V,J){zt.get(P.texture).__webglTexture=V,zt.get(P.depthTexture).__webglTexture=J;let j=zt.get(P);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=J===void 0,j.__autoAllocateDepthBuffer||pt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,V){let J=zt.get(P);J.__webglFramebuffer=V,J.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(P,V=0,J=0){I=P,S=V,C=J;let j=!0,X=null,wt=!1,kt=!1;if(P){let Jt=zt.get(P);if(Jt.__useDefaultFramebuffer!==void 0)Rt.bindFramebuffer(z.FRAMEBUFFER,null),j=!1;else if(Jt.__webglFramebuffer===void 0)L.setupRenderTarget(P);else if(Jt.__hasExternalTextures)L.rebindTextures(P,zt.get(P.texture).__webglTexture,zt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let jt=P.depthTexture;if(Jt.__boundDepthTexture!==jt){if(jt!==null&&zt.has(jt)&&(P.width!==jt.image.width||P.height!==jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(P)}}let fe=P.texture;(fe.isData3DTexture||fe.isDataArrayTexture||fe.isCompressedArrayTexture)&&(kt=!0);let xe=zt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(xe[V])?X=xe[V][J]:X=xe[V],wt=!0):P.samples>0&&L.useMultisampledRTT(P)===!1?X=zt.get(P).__webglMultisampledFramebuffer:Array.isArray(xe)?X=xe[J]:X=xe,T.copy(P.viewport),U.copy(P.scissor),N=P.scissorTest}else T.copy(D).multiplyScalar(K).floor(),U.copy(it).multiplyScalar(K).floor(),N=Ct;if(Rt.bindFramebuffer(z.FRAMEBUFFER,X)&&j&&Rt.drawBuffers(P,X),Rt.viewport(T),Rt.scissor(U),Rt.setScissorTest(N),wt){let Jt=zt.get(P.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+V,Jt.__webglTexture,J)}else if(kt){let Jt=zt.get(P.texture),fe=V||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,Jt.__webglTexture,J||0,fe)}w=-1},this.readRenderTargetPixels=function(P,V,J,j,X,wt,kt){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Kt=zt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&kt!==void 0&&(Kt=Kt[kt]),Kt){Rt.bindFramebuffer(z.FRAMEBUFFER,Kt);try{let Jt=P.texture,fe=Jt.format,xe=Jt.type;if(!Nt.textureFormatReadable(fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Nt.textureTypeReadable(xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=P.width-j&&J>=0&&J<=P.height-X&&z.readPixels(V,J,j,X,Vt.convert(fe),Vt.convert(xe),wt)}finally{let Jt=I!==null?zt.get(I).__webglFramebuffer:null;Rt.bindFramebuffer(z.FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(P,V,J,j,X,wt,kt){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Kt=zt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&kt!==void 0&&(Kt=Kt[kt]),Kt){let Jt=P.texture,fe=Jt.format,xe=Jt.type;if(!Nt.textureFormatReadable(fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Nt.textureTypeReadable(xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=P.width-j&&J>=0&&J<=P.height-X){Rt.bindFramebuffer(z.FRAMEBUFFER,Kt);let jt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,jt),z.bufferData(z.PIXEL_PACK_BUFFER,wt.byteLength,z.STREAM_READ),z.readPixels(V,J,j,X,Vt.convert(fe),Vt.convert(xe),0);let Ie=I!==null?zt.get(I).__webglFramebuffer:null;Rt.bindFramebuffer(z.FRAMEBUFFER,Ie);let Ye=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Lm(z,Ye,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,jt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,wt),z.deleteBuffer(jt),z.deleteSync(Ye),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,V=null,J=0){P.isTexture!==!0&&(Ko("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,P=arguments[1]);let j=Math.pow(2,-J),X=Math.floor(P.image.width*j),wt=Math.floor(P.image.height*j),kt=V!==null?V.x:0,Kt=V!==null?V.y:0;L.setTexture2D(P,0),z.copyTexSubImage2D(z.TEXTURE_2D,J,0,0,kt,Kt,X,wt),Rt.unbindTexture()},this.copyTextureToTexture=function(P,V,J=null,j=null,X=0){P.isTexture!==!0&&(Ko("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,P=arguments[1],V=arguments[2],X=arguments[3]||0,J=null);let wt,kt,Kt,Jt,fe,xe,jt,Ie,Ye,Ke=P.isCompressedTexture?P.mipmaps[X]:P.image;J!==null?(wt=J.max.x-J.min.x,kt=J.max.y-J.min.y,Kt=J.isBox3?J.max.z-J.min.z:1,Jt=J.min.x,fe=J.min.y,xe=J.isBox3?J.min.z:0):(wt=Ke.width,kt=Ke.height,Kt=Ke.depth||1,Jt=0,fe=0,xe=0),j!==null?(jt=j.x,Ie=j.y,Ye=j.z):(jt=0,Ie=0,Ye=0);let Qn=Vt.convert(V.format),ze=Vt.convert(V.type),ee;V.isData3DTexture?(L.setTexture3D(V,0),ee=z.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(L.setTexture2DArray(V,0),ee=z.TEXTURE_2D_ARRAY):(L.setTexture2D(V,0),ee=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,V.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,V.unpackAlignment);let Ki=z.getParameter(z.UNPACK_ROW_LENGTH),Fe=z.getParameter(z.UNPACK_IMAGE_HEIGHT),yi=z.getParameter(z.UNPACK_SKIP_PIXELS),zr=z.getParameter(z.UNPACK_SKIP_ROWS),oi=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Ke.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ke.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Jt),z.pixelStorei(z.UNPACK_SKIP_ROWS,fe),z.pixelStorei(z.UNPACK_SKIP_IMAGES,xe);let Bo=P.isDataArrayTexture||P.isData3DTexture,Je=V.isDataArrayTexture||V.isData3DTexture;if(P.isRenderTargetTexture||P.isDepthTexture){let Ii=zt.get(P),ko=zt.get(V),fi=zt.get(Ii.__renderTarget),_s=zt.get(ko.__renderTarget);Rt.bindFramebuffer(z.READ_FRAMEBUFFER,fi.__webglFramebuffer),Rt.bindFramebuffer(z.DRAW_FRAMEBUFFER,_s.__webglFramebuffer);for(let Ms=0;Ms<Kt;Ms++)Bo&&z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,zt.get(P).__webglTexture,X,xe+Ms),P.isDepthTexture?(Je&&z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,zt.get(V).__webglTexture,X,Ye+Ms),z.blitFramebuffer(Jt,fe,wt,kt,jt,Ie,wt,kt,z.DEPTH_BUFFER_BIT,z.NEAREST)):Je?z.copyTexSubImage3D(ee,X,jt,Ie,Ye+Ms,Jt,fe,wt,kt):z.copyTexSubImage2D(ee,X,jt,Ie,Ye+Ms,Jt,fe,wt,kt);Rt.bindFramebuffer(z.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Je?P.isDataTexture||P.isData3DTexture?z.texSubImage3D(ee,X,jt,Ie,Ye,wt,kt,Kt,Qn,ze,Ke.data):V.isCompressedArrayTexture?z.compressedTexSubImage3D(ee,X,jt,Ie,Ye,wt,kt,Kt,Qn,Ke.data):z.texSubImage3D(ee,X,jt,Ie,Ye,wt,kt,Kt,Qn,ze,Ke):P.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,X,jt,Ie,wt,kt,Qn,ze,Ke.data):P.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,X,jt,Ie,Ke.width,Ke.height,Qn,Ke.data):z.texSubImage2D(z.TEXTURE_2D,X,jt,Ie,wt,kt,Qn,ze,Ke);z.pixelStorei(z.UNPACK_ROW_LENGTH,Ki),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Fe),z.pixelStorei(z.UNPACK_SKIP_PIXELS,yi),z.pixelStorei(z.UNPACK_SKIP_ROWS,zr),z.pixelStorei(z.UNPACK_SKIP_IMAGES,oi),X===0&&V.generateMipmaps&&z.generateMipmap(ee),Rt.unbindTexture()},this.copyTextureToTexture3D=function(P,V,J=null,j=null,X=0){return P.isTexture!==!0&&(Ko("WebGLRenderer: copyTextureToTexture3D function signature has changed."),J=arguments[0]||null,j=arguments[1]||null,P=arguments[2],V=arguments[3],X=arguments[4]||0),Ko('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,V,J,j,X)},this.initRenderTarget=function(P){zt.get(P).__webglFramebuffer===void 0&&L.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?L.setTextureCube(P,0):P.isData3DTexture?L.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?L.setTexture2DArray(P,0):L.setTexture2D(P,0),Rt.unbindTexture()},this.resetState=function(){S=0,C=0,I=null,Rt.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return os}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ce._getUnpackColorSpace()}},El=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Xt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var go=class extends Le{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jn,this.environmentIntensity=1,this.environmentRotation=new Jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Sl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Zh,this.updateRanges=[],this.version=0,this.uuid=as()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=as()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=as()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Yn=new F,sa=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Yn.fromBufferAttribute(this,e),Yn.applyMatrix4(t),this.setXYZ(e,Yn.x,Yn.y,Yn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Yn.fromBufferAttribute(this,e),Yn.applyNormalMatrix(t),this.setXYZ(e,Yn.x,Yn.y,Yn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Yn.fromBufferAttribute(this,e),Yn.transformDirection(t),this.setXYZ(e,Yn.x,Yn.y,Yn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Ui(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ge(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Ge(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ui(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ui(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ui(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ui(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ge(e,this.array),i=Ge(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ge(e,this.array),i=Ge(i,this.array),s=Ge(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ge(e,this.array),i=Ge(i,this.array),s=Ge(s,this.array),r=Ge(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new rn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},xo=class extends Is{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Jr,Xo=new F,jr=new F,Qr=new F,to=new xt,qo=new xt,Tp=new Me,ja=new F,Yo=new F,Qa=new F,Yd=new xt,oh=new xt,$d=new xt,ra=class extends Le{constructor(t=new xo){if(super(),this.isSprite=!0,this.type="Sprite",Jr===void 0){Jr=new He;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Sl(e,5);Jr.setIndex([0,1,2,0,2,3]),Jr.setAttribute("position",new sa(i,3,0,!1)),Jr.setAttribute("uv",new sa(i,2,3,!1))}this.geometry=Jr,this.material=t,this.center=new xt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),jr.setFromMatrixScale(this.matrixWorld),Tp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Qr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&jr.multiplyScalar(-Qr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;tl(ja.set(-.5,-.5,0),Qr,o,jr,s,r),tl(Yo.set(.5,-.5,0),Qr,o,jr,s,r),tl(Qa.set(.5,.5,0),Qr,o,jr,s,r),Yd.set(0,0),oh.set(1,0),$d.set(1,1);let a=t.ray.intersectTriangle(ja,Yo,Qa,!1,Xo);if(a===null&&(tl(Yo.set(-.5,.5,0),Qr,o,jr,s,r),oh.set(0,1),a=t.ray.intersectTriangle(ja,Qa,Yo,!1,Xo),a===null))return;let l=t.ray.origin.distanceTo(Xo);l<t.near||l>t.far||e.push({distance:l,point:Xo.clone(),uv:Rs.getInterpolation(Xo,ja,Yo,Qa,Yd,oh,$d,new xt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function tl(n,t,e,i,s,r){to.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(qo.x=r*to.x-s*to.y,qo.y=s*to.x+r*to.y):qo.copy(to),n.copy(t),n.x+=qo.x,n.y+=qo.y,n.applyMatrix4(Tp)}var fr=class extends Vn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Pn,h=Pn,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ti=class extends rn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},eo=new Me,Zd=new Me,el=[],Kd=new Ei,Dy=new Me,$o=new ft,Zo=new cr,wl=class extends ft{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ti(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Dy)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ei),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,eo),Kd.copy(t.boundingBox).applyMatrix4(eo),this.boundingBox.union(Kd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new cr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,eo),Zo.copy(t.boundingSphere).applyMatrix4(eo),this.boundingSphere.union(Zo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if($o.geometry=this.geometry,$o.material=this.material,$o.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zo.copy(this.boundingSphere),Zo.applyMatrix4(i),t.ray.intersectsSphere(Zo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,eo),Zd.multiplyMatrices(i,eo),$o.matrixWorld=Zd,$o.raycast(t,el);for(let o=0,a=el.length;o<a;o++){let l=el[o];l.instanceId=r,l.object=this,e.push(l)}el.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ti(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new fr(new Float32Array(s*this.count),s,this.count,ua,Kn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Bi=class extends Vn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},pi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new xt:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new F,s=[],r=[],o=[],a=new F,l=new Me;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new F)}r[0]=new F,o[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Mn(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Mn(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},oa=class extends pi{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new xt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},pu=class extends oa{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Xu(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var nl=new F,ah=new Xu,lh=new Xu,ch=new Xu,hs=class extends pi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new F){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(nl.subVectors(s[0],s[1]).add(s[0]),c=nl);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(nl.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=nl),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),y=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),ah.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,y,m),lh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,y,m),ch.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,y,m)}else this.curveType==="catmullrom"&&(ah.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),lh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),ch.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(ah.calc(l),lh.calc(l),ch.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Jd(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function Ly(n,t){let e=1-n;return e*e*t}function Uy(n,t){return 2*(1-n)*n*t}function Ny(n,t){return n*n*t}function Qo(n,t,e,i){return Ly(n,t)+Uy(n,e)+Ny(n,i)}function zy(n,t){let e=1-n;return e*e*e*t}function Fy(n,t){let e=1-n;return 3*e*e*n*t}function Oy(n,t){return 3*(1-n)*n*n*t}function By(n,t){return n*n*n*t}function ta(n,t,e,i,s){return zy(n,t)+Fy(n,e)+Oy(n,i)+By(n,s)}var Tl=class extends pi{constructor(t=new xt,e=new xt,i=new xt,s=new xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new xt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ta(t,s.x,r.x,o.x,a.x),ta(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},mu=class extends pi{constructor(t=new F,e=new F,i=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new F){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ta(t,s.x,r.x,o.x,a.x),ta(t,s.y,r.y,o.y,a.y),ta(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Al=class extends pi{constructor(t=new xt,e=new xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new xt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},gu=class extends pi{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Rl=class extends pi{constructor(t=new xt,e=new xt,i=new xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new xt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Qo(t,s.x,r.x,o.x),Qo(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xu=class extends pi{constructor(t=new F,e=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new F){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Qo(t,s.x,r.x,o.x),Qo(t,s.y,r.y,o.y),Qo(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Cl=class extends pi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new xt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Jd(a,l.x,c.x,h.x,u.x),Jd(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new xt().fromArray(s))}return this}},vu=Object.freeze({__proto__:null,ArcCurve:pu,CatmullRomCurve3:hs,CubicBezierCurve:Tl,CubicBezierCurve3:mu,EllipseCurve:oa,LineCurve:Al,LineCurve3:gu,QuadraticBezierCurve:Rl,QuadraticBezierCurve3:xu,SplineCurve:Cl}),yu=class extends pi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vu[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new vu[s.type]().fromJSON(s))}return this}},aa=class extends yu{constructor(t){super(),this.type="Path",this.currentPoint=new xt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Al(this.currentPoint.clone(),new xt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Rl(this.currentPoint.clone(),new xt(t,e),new xt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Tl(this.currentPoint.clone(),new xt(t,e),new xt(i,s),new xt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Cl(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new oa(t,e,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},vo=class n extends He{constructor(t=[new xt(0,-.5),new xt(.5,0),new xt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Mn(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new F,d=new xt,f=new F,g=new F,y=new F,m=0,p=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,f.x=p*1,f.y=-m,f.z=p*0,y.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(y.x,y.y,y.z);break;default:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),l.push(f.x,f.y,f.z),y.copy(g)}for(let _=0;_<=e;_++){let x=i+_*h*s,v=Math.sin(x),A=Math.cos(x);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*v,u.y=t[S].y,u.z=t[S].x*A,o.push(u.x,u.y,u.z),d.x=_/e,d.y=S/(t.length-1),a.push(d.x,d.y);let C=l[3*S+0]*v,I=l[3*S+1],w=l[3*S+0]*A;c.push(C,I,w)}}for(let _=0;_<e;_++)for(let x=0;x<t.length-1;x++){let v=x+_*t.length,A=v,S=v+t.length,C=v+t.length+1,I=v+1;r.push(A,S,I),r.push(C,I,S)}this.setIndex(r),this.setAttribute("position",new ae(o,3)),this.setAttribute("uv",new ae(a,2)),this.setAttribute("normal",new ae(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},Ds=class n extends vo{constructor(t=1,e=1,i=4,s=8){let r=new aa;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:s}}static fromJSON(t){return new n(t.radius,t.length,t.capSegments,t.radialSegments)}},Ls=class n extends He{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new F,h=new xt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ae(o,3)),this.setAttribute("normal",new ae(a,3)),this.setAttribute("uv",new ae(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},on=class n extends He{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,y=[],m=i/2,p=0;_(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new ae(u,3)),this.setAttribute("normal",new ae(d,3)),this.setAttribute("uv",new ae(f,2));function _(){let v=new F,A=new F,S=0,C=(e-t)/i;for(let I=0;I<=r;I++){let w=[],b=I/r,T=b*(e-t)+t;for(let U=0;U<=s;U++){let N=U/s,k=N*l+a,q=Math.sin(k),G=Math.cos(k);A.x=T*q,A.y=-b*i+m,A.z=T*G,u.push(A.x,A.y,A.z),v.set(q,C,G).normalize(),d.push(v.x,v.y,v.z),f.push(N,1-b),w.push(g++)}y.push(w)}for(let I=0;I<s;I++)for(let w=0;w<r;w++){let b=y[w][I],T=y[w+1][I],U=y[w+1][I+1],N=y[w][I+1];(t>0||w!==0)&&(h.push(b,T,N),S+=3),(e>0||w!==r-1)&&(h.push(T,U,N),S+=3)}c.addGroup(p,S,0),p+=S}function x(v){let A=g,S=new xt,C=new F,I=0,w=v===!0?t:e,b=v===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,m*b,0),d.push(0,b,0),f.push(.5,.5),g++;let T=g;for(let U=0;U<=s;U++){let k=U/s*l+a,q=Math.cos(k),G=Math.sin(k);C.x=w*G,C.y=m*b,C.z=w*q,u.push(C.x,C.y,C.z),d.push(0,b,0),S.x=q*.5+.5,S.y=G*.5*b+.5,f.push(S.x,S.y),g++}for(let U=0;U<s;U++){let N=A+U,k=T+U;v===!0?h.push(k,k+1,N):h.push(k+1,k,N),I+=3}c.addGroup(p,I,v===!0?1:2),p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},us=class n extends on{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_u=class n extends He{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new ae(r,3)),this.setAttribute("normal",new ae(r.slice(),3)),this.setAttribute("uv",new ae(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let x=new F,v=new F,A=new F;for(let S=0;S<e.length;S+=3)f(e[S+0],x),f(e[S+1],v),f(e[S+2],A),l(x,v,A,_)}function l(_,x,v,A){let S=A+1,C=[];for(let I=0;I<=S;I++){C[I]=[];let w=_.clone().lerp(v,I/S),b=x.clone().lerp(v,I/S),T=S-I;for(let U=0;U<=T;U++)U===0&&I===S?C[I][U]=w:C[I][U]=w.clone().lerp(b,U/T)}for(let I=0;I<S;I++)for(let w=0;w<2*(S-I)-1;w++){let b=Math.floor(w/2);w%2===0?(d(C[I][b+1]),d(C[I+1][b]),d(C[I][b])):(d(C[I][b+1]),d(C[I+1][b+1]),d(C[I+1][b]))}}function c(_){let x=new F;for(let v=0;v<r.length;v+=3)x.x=r[v+0],x.y=r[v+1],x.z=r[v+2],x.normalize().multiplyScalar(_),r[v+0]=x.x,r[v+1]=x.y,r[v+2]=x.z}function h(){let _=new F;for(let x=0;x<r.length;x+=3){_.x=r[x+0],_.y=r[x+1],_.z=r[x+2];let v=m(_)/2/Math.PI+.5,A=p(_)/Math.PI+.5;o.push(v,1-A)}g(),u()}function u(){for(let _=0;_<o.length;_+=6){let x=o[_+0],v=o[_+2],A=o[_+4],S=Math.max(x,v,A),C=Math.min(x,v,A);S>.9&&C<.1&&(x<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),A<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,x){let v=_*3;x.x=t[v+0],x.y=t[v+1],x.z=t[v+2]}function g(){let _=new F,x=new F,v=new F,A=new F,S=new xt,C=new xt,I=new xt;for(let w=0,b=0;w<r.length;w+=9,b+=6){_.set(r[w+0],r[w+1],r[w+2]),x.set(r[w+3],r[w+4],r[w+5]),v.set(r[w+6],r[w+7],r[w+8]),S.set(o[b+0],o[b+1]),C.set(o[b+2],o[b+3]),I.set(o[b+4],o[b+5]),A.copy(_).add(x).add(v).divideScalar(3);let T=m(A);y(S,b+0,_,T),y(C,b+2,x,T),y(I,b+4,v,T)}}function y(_,x,v,A){A<0&&_.x===1&&(o[x]=_.x-1),v.x===0&&v.z===0&&(o[x]=A/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var Us=class extends aa{constructor(t){super(t),this.uuid=as(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new aa().fromJSON(s))}return this}},ky={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Ap(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,d,f;if(i&&(r=Xy(n,t,r,e)),n.length>80*e){a=c=n[0],l=h=n[1];for(let g=e;g<s;g+=e)u=n[g],d=n[g+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return la(r,o,e,a,l,f,0),o}};function Ap(n,t,e,i,s){let r,o;if(s===n_(n,t,e,i)>0)for(r=t;r<e;r+=i)o=jd(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=jd(r,n[r],n[r+1],o);return o&&Bl(o,o.next)&&(ha(o),o=o.next),o}function dr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Bl(e,e.next)||sn(e.prev,e,e.next)===0)){if(ha(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function la(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Ky(n,i,s,r);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?Vy(n,i,s,r):Hy(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),ha(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Gy(dr(n),t,e),la(n,t,e,i,s,r,2)):o===2&&Wy(n,t,e,i,s,r):la(dr(n),t,e,i,s,r,1);break}}}function Hy(n){let t=n.prev,e=n,i=n.next;if(sn(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c,g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&io(s,a,r,l,o,c,g.x,g.y)&&sn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Vy(n,t,e,i){let s=n.prev,r=n,o=n.next;if(sn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,y=a>l?a>c?a:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=Mu(f,g,t,e,i),_=Mu(y,m,t,e,i),x=n.prevZ,v=n.nextZ;for(;x&&x.z>=p&&v&&v.z<=_;){if(x.x>=f&&x.x<=y&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&io(a,h,l,u,c,d,x.x,x.y)&&sn(x.prev,x,x.next)>=0||(x=x.prevZ,v.x>=f&&v.x<=y&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&io(a,h,l,u,c,d,v.x,v.y)&&sn(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=y&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&io(a,h,l,u,c,d,x.x,x.y)&&sn(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;v&&v.z<=_;){if(v.x>=f&&v.x<=y&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&io(a,h,l,u,c,d,v.x,v.y)&&sn(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Gy(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!Bl(s,r)&&Rp(s,i,i.next,r)&&ca(s,r)&&ca(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),ha(i),ha(i.next),i=n=r),i=i.next}while(i!==n);return dr(i)}function Wy(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Qy(o,a)){let l=Cp(o,a);o=dr(o,o.next),l=dr(l,l.next),la(o,t,e,i,s,r,0),la(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Xy(n,t,e,i){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=Ap(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(jy(c));for(s.sort(qy),r=0;r<s.length;r++)e=Yy(s[r],e);return e}function qy(n,t){return n.x-t.x}function Yy(n,t){let e=$y(n,t);if(!e)return t;let i=Cp(e,n);return dr(i,i.next),dr(e,e.next)}function $y(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>i&&(i=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&io(o<c?r:i,o,l,c,o<c?i:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),ca(e,n)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&Zy(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function Zy(n,t){return sn(n.prev,n,t.prev)<0&&sn(t.next,n,n.next)<0}function Ky(n,t,e,i){let s=n;do s.z===0&&(s.z=Mu(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Jy(s)}function Jy(n){let t,e,i,s,r,o,a,l,c=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,c*=2}while(o>1);return n}function Mu(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function jy(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function io(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Qy(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!t_(n,t)&&(ca(n,t)&&ca(t,n)&&e_(n,t)&&(sn(n.prev,n,t.prev)||sn(n,t.prev,t))||Bl(n,t)&&sn(n.prev,n,n.next)>0&&sn(t.prev,t,t.next)>0)}function sn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Bl(n,t){return n.x===t.x&&n.y===t.y}function Rp(n,t,e,i){let s=sl(sn(n,t,e)),r=sl(sn(n,t,i)),o=sl(sn(e,i,n)),a=sl(sn(e,i,t));return!!(s!==r&&o!==a||s===0&&il(n,e,t)||r===0&&il(n,i,t)||o===0&&il(e,n,i)||a===0&&il(e,t,i))}function il(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function sl(n){return n>0?1:n<0?-1:0}function t_(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Rp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function ca(n,t){return sn(n.prev,n,n.next)<0?sn(n,t,n.next)>=0&&sn(n,n.prev,t)>=0:sn(n,t,n.prev)<0||sn(n,n.next,t)<0}function e_(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Cp(n,t){let e=new bu(n.i,n.x,n.y),i=new bu(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function jd(n,t,e,i){let s=new bu(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ha(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function bu(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function n_(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var ea=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Qd(t),tp(i,t);let o=t.length;e.forEach(Qd);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,tp(i,e[l]);let a=ky.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Qd(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function tp(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var pr=class n extends He{constructor(t=new Us([new xt(.5,.5),new xt(-.5,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ae(s,3)),this.setAttribute("uv",new ae(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:i_,x,v=!1,A,S,C,I;p&&(x=p.getSpacedPoints(h),v=!0,d=!1,A=p.computeFrenetFrames(h,!1),S=new F,C=new F,I=new F),d||(m=0,f=0,g=0,y=0);let w=a.extractPoints(c),b=w.shape,T=w.holes;if(!ea.isClockWise(b)){b=b.reverse();for(let st=0,ot=T.length;st<ot;st++){let z=T[st];ea.isClockWise(z)&&(T[st]=z.reverse())}}let N=ea.triangulateShape(b,T),k=b;for(let st=0,ot=T.length;st<ot;st++){let z=T[st];b=b.concat(z)}function q(st,ot,z){return ot||console.error("THREE.ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(ot,z)}let G=b.length,ut=N.length;function K(st,ot,z){let Ft,pt,Nt,Rt=st.x-ot.x,re=st.y-ot.y,zt=z.x-st.x,L=z.y-st.y,R=Rt*Rt+re*re,$=Rt*L-re*zt;if(Math.abs($)>Number.EPSILON){let lt=Math.sqrt(R),H=Math.sqrt(zt*zt+L*L),W=ot.x-re/lt,ct=ot.y+Rt/lt,nt=z.x-L/H,Mt=z.y+zt/H,Qt=((nt-W)*L-(Mt-ct)*zt)/(Rt*L-re*zt);Ft=W+Rt*Qt-st.x,pt=ct+re*Qt-st.y;let bt=Ft*Ft+pt*pt;if(bt<=2)return new xt(Ft,pt);Nt=Math.sqrt(bt/2)}else{let lt=!1;Rt>Number.EPSILON?zt>Number.EPSILON&&(lt=!0):Rt<-Number.EPSILON?zt<-Number.EPSILON&&(lt=!0):Math.sign(re)===Math.sign(L)&&(lt=!0),lt?(Ft=-re,pt=Rt,Nt=Math.sqrt(R)):(Ft=Rt,pt=re,Nt=Math.sqrt(R/2))}return new xt(Ft/Nt,pt/Nt)}let _t=[];for(let st=0,ot=k.length,z=ot-1,Ft=st+1;st<ot;st++,z++,Ft++)z===ot&&(z=0),Ft===ot&&(Ft=0),_t[st]=K(k[st],k[z],k[Ft]);let B=[],D,it=_t.concat();for(let st=0,ot=T.length;st<ot;st++){let z=T[st];D=[];for(let Ft=0,pt=z.length,Nt=pt-1,Rt=Ft+1;Ft<pt;Ft++,Nt++,Rt++)Nt===pt&&(Nt=0),Rt===pt&&(Rt=0),D[Ft]=K(z[Ft],z[Nt],z[Rt]);B.push(D),it=it.concat(D)}for(let st=0;st<m;st++){let ot=st/m,z=f*Math.cos(ot*Math.PI/2),Ft=g*Math.sin(ot*Math.PI/2)+y;for(let pt=0,Nt=k.length;pt<Nt;pt++){let Rt=q(k[pt],_t[pt],Ft);et(Rt.x,Rt.y,-z)}for(let pt=0,Nt=T.length;pt<Nt;pt++){let Rt=T[pt];D=B[pt];for(let re=0,zt=Rt.length;re<zt;re++){let L=q(Rt[re],D[re],Ft);et(L.x,L.y,-z)}}}let Ct=g+y;for(let st=0;st<G;st++){let ot=d?q(b[st],it[st],Ct):b[st];v?(C.copy(A.normals[0]).multiplyScalar(ot.x),S.copy(A.binormals[0]).multiplyScalar(ot.y),I.copy(x[0]).add(C).add(S),et(I.x,I.y,I.z)):et(ot.x,ot.y,0)}for(let st=1;st<=h;st++)for(let ot=0;ot<G;ot++){let z=d?q(b[ot],it[ot],Ct):b[ot];v?(C.copy(A.normals[st]).multiplyScalar(z.x),S.copy(A.binormals[st]).multiplyScalar(z.y),I.copy(x[st]).add(C).add(S),et(I.x,I.y,I.z)):et(z.x,z.y,u/h*st)}for(let st=m-1;st>=0;st--){let ot=st/m,z=f*Math.cos(ot*Math.PI/2),Ft=g*Math.sin(ot*Math.PI/2)+y;for(let pt=0,Nt=k.length;pt<Nt;pt++){let Rt=q(k[pt],_t[pt],Ft);et(Rt.x,Rt.y,u+z)}for(let pt=0,Nt=T.length;pt<Nt;pt++){let Rt=T[pt];D=B[pt];for(let re=0,zt=Rt.length;re<zt;re++){let L=q(Rt[re],D[re],Ft);v?et(L.x,L.y+x[h-1].y,x[h-1].x+z):et(L.x,L.y,u+z)}}}Z(),tt();function Z(){let st=s.length/3;if(d){let ot=0,z=G*ot;for(let Ft=0;Ft<ut;Ft++){let pt=N[Ft];rt(pt[2]+z,pt[1]+z,pt[0]+z)}ot=h+m*2,z=G*ot;for(let Ft=0;Ft<ut;Ft++){let pt=N[Ft];rt(pt[0]+z,pt[1]+z,pt[2]+z)}}else{for(let ot=0;ot<ut;ot++){let z=N[ot];rt(z[2],z[1],z[0])}for(let ot=0;ot<ut;ot++){let z=N[ot];rt(z[0]+G*h,z[1]+G*h,z[2]+G*h)}}i.addGroup(st,s.length/3-st,0)}function tt(){let st=s.length/3,ot=0;dt(k,ot),ot+=k.length;for(let z=0,Ft=T.length;z<Ft;z++){let pt=T[z];dt(pt,ot),ot+=pt.length}i.addGroup(st,s.length/3-st,1)}function dt(st,ot){let z=st.length;for(;--z>=0;){let Ft=z,pt=z-1;pt<0&&(pt=st.length-1);for(let Nt=0,Rt=h+m*2;Nt<Rt;Nt++){let re=G*Nt,zt=G*(Nt+1),L=ot+Ft+re,R=ot+pt+re,$=ot+pt+zt,lt=ot+Ft+zt;mt(L,R,$,lt)}}}function et(st,ot,z){l.push(st),l.push(ot),l.push(z)}function rt(st,ot,z){gt(st),gt(ot),gt(z);let Ft=s.length/3,pt=_.generateTopUV(i,s,Ft-3,Ft-2,Ft-1);Ht(pt[0]),Ht(pt[1]),Ht(pt[2])}function mt(st,ot,z,Ft){gt(st),gt(ot),gt(Ft),gt(ot),gt(z),gt(Ft);let pt=s.length/3,Nt=_.generateSideWallUV(i,s,pt-6,pt-3,pt-2,pt-1);Ht(Nt[0]),Ht(Nt[1]),Ht(Nt[3]),Ht(Nt[1]),Ht(Nt[2]),Ht(Nt[3])}function gt(st){s.push(l[st*3+0]),s.push(l[st*3+1]),s.push(l[st*3+2])}function Ht(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return s_(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new vu[s.type]().fromJSON(s)),new n(i,t.options)}},i_={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new xt(r,o),new xt(a,l),new xt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],y=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new xt(o,1-l),new xt(c,1-u),new xt(d,1-g),new xt(y,1-p)]:[new xt(a,1-l),new xt(h,1-u),new xt(f,1-g),new xt(m,1-p)]}};function s_(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Pl=class n extends _u{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Il=class n extends He{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new F,g=new xt;for(let y=0;y<=s;y++){for(let m=0;m<=i;m++){let p=r+m/i*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let y=0;y<s;y++){let m=y*(i+1);for(let p=0;p<i;p++){let _=p+m,x=_,v=_+i+1,A=_+i+2,S=_+1;a.push(x,v,S),a.push(v,A,S)}}this.setIndex(a),this.setAttribute("position",new ae(l,3)),this.setAttribute("normal",new ae(c,3)),this.setAttribute("uv",new ae(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Gn=class n extends He{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new F,d=new F,f=[],g=[],y=[],m=[];for(let p=0;p<=i;p++){let _=[],x=p/i,v=0;p===0&&o===0?v=.5/e:p===i&&l===Math.PI&&(v=-.5/e);for(let A=0;A<=e;A++){let S=A/e;u.x=-t*Math.cos(s+S*r)*Math.sin(o+x*a),u.y=t*Math.cos(o+x*a),u.z=t*Math.sin(s+S*r)*Math.sin(o+x*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),m.push(S+v,1-x),_.push(c++)}h.push(_)}for(let p=0;p<i;p++)for(let _=0;_<e;_++){let x=h[p][_+1],v=h[p][_],A=h[p+1][_],S=h[p+1][_+1];(p!==0||o>0)&&f.push(x,v,S),(p!==i-1||l<Math.PI)&&f.push(v,A,S)}this.setIndex(f),this.setAttribute("position",new ae(g,3)),this.setAttribute("normal",new ae(y,3)),this.setAttribute("uv",new ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var mr=class n extends He{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new F,u=new F,d=new F;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){let y=g/s*r,m=f/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(y),u.y=(t+e*Math.cos(m))*Math.sin(y),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(y),h.y=t*Math.sin(y),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){let y=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,_=(s+1)*f+g;o.push(y,m,_),o.push(m,p,_)}this.setIndex(o),this.setAttribute("position",new ae(a,3)),this.setAttribute("normal",new ae(l,3)),this.setAttribute("uv",new ae(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ye=class extends Is{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mp,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ns=class extends ye{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new xt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Mn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Xt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function rl(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function r_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var yo=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Eu=class extends yo{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jf,endingEnd:jf}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Qf:r=t,a=2*e-i;break;case td:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Qf:o=t,l=2*i-e;break;case td:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-e)/(s-e),y=g*g,m=y*g,p=-d*m+2*d*y-d*g,_=(1+d)*m+(-1.5-2*d)*y+(-.5+d)*g+1,x=(-1-f)*m+(1.5+f)*y+.5*g,v=f*m-f*y;for(let A=0;A!==a;++A)r[A]=p*o[h+A]+_*o[c+A]+x*o[l+A]+v*o[u+A];return r}},Su=class extends yo{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},wu=class extends yo{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Si=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=rl(e,this.TimeBufferType),this.values=rl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:rl(t.times,Array),values:rl(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new wu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Su(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Eu(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ul:e=this.InterpolantFactoryMethodDiscrete;break;case $h:e=this.InterpolantFactoryMethodLinear;break;case Ic:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ul;case this.InterpolantFactoryMethodLinear:return $h;case this.InterpolantFactoryMethodSmooth:return Ic}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&r_(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ic,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let y=e[u+g];if(y!==e[d+g]||y!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Si.prototype.TimeBufferType=Float32Array;Si.prototype.ValueBufferType=Float32Array;Si.prototype.DefaultInterpolation=$h;var gr=class extends Si{constructor(t,e,i){super(t,e,i)}};gr.prototype.ValueTypeName="bool";gr.prototype.ValueBufferType=Array;gr.prototype.DefaultInterpolation=ul;gr.prototype.InterpolantFactoryMethodLinear=void 0;gr.prototype.InterpolantFactoryMethodSmooth=void 0;var Tu=class extends Si{};Tu.prototype.ValueTypeName="color";var Au=class extends Si{};Au.prototype.ValueTypeName="number";var Ru=class extends yo{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)pn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Dl=class extends Si{InterpolantFactoryMethodLinear(t){return new Ru(this.times,this.values,this.getValueSize(),t)}};Dl.prototype.ValueTypeName="quaternion";Dl.prototype.InterpolantFactoryMethodSmooth=void 0;var xr=class extends Si{constructor(t,e,i){super(t,e,i)}};xr.prototype.ValueTypeName="string";xr.prototype.ValueBufferType=Array;xr.prototype.DefaultInterpolation=ul;xr.prototype.InterpolantFactoryMethodLinear=void 0;xr.prototype.InterpolantFactoryMethodSmooth=void 0;var Cu=class extends Si{};Cu.prototype.ValueTypeName="vector";var Pu=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},o_=new Pu,Iu=class{constructor(t){this.manager=t!==void 0?t:o_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Iu.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ll=class extends Le{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ul=class extends Ll{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},hh=new Me,ep=new F,np=new F,Du=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.map=null,this.mapPass=null,this.matrix=new Me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hr,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new We(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;ep.setFromMatrixPosition(t.matrixWorld),e.position.copy(ep),np.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(np),e.updateMatrixWorld(),hh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hh),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(hh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Lu=class extends Du{constructor(){super(new ur(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Nl=class extends Ll{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.target=new Le,this.shadow=new Lu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var zs=class extends He{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var qu="\\[\\]\\.:\\/",a_=new RegExp("["+qu+"]","g"),Yu="[^"+qu+"]",l_="[^"+qu.replace("\\.","")+"]",c_=/((?:WC+[\/:])*)/.source.replace("WC",Yu),h_=/(WCOD+)?/.source.replace("WCOD",l_),u_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yu),f_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yu),d_=new RegExp("^"+c_+h_+u_+f_+"$"),p_=["material","materials","bones","map"],Uu=class{constructor(t,e,i){let s=i||Qe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Qe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(a_,"")}static parseTrackName(t){let e=d_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);p_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Qe.Composite=Uu;Qe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Qe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Qe.prototype.GetterByBindingType=[Qe.prototype._getValue_direct,Qe.prototype._getValue_array,Qe.prototype._getValue_arrayElement,Qe.prototype._getValue_toArray];Qe.prototype.SetterByBindingTypeAndVersioning=[[Qe.prototype._setValue_direct,Qe.prototype._setValue_direct_setNeedsUpdate,Qe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_array,Qe.prototype._setValue_array_setNeedsUpdate,Qe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_arrayElement,Qe.prototype._setValue_arrayElement_setNeedsUpdate,Qe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_fromArray,Qe.prototype._setValue_fromArray_setNeedsUpdate,Qe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ab=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function Hi(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new He,c=0;for(let h=0;h<n.length;++h){let u=n[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Pp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let y=0;y<o[h].length;++y)f.push(o[h][y][d]);let g=Pp(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Pp(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new rn(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){let y=h.getComponent(d,g);a.setComponent(d+u,g,y)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var we=n=>document.getElementById(n),yt=(n,t,e)=>n+(t-n)*e,at=(n,t=0,e=1)=>Math.max(t,Math.min(e,n)),Ue=(n,t,e)=>{let i=at((e-n)/(t-n));return i*i*(3-2*i)},Re=(n,t,e,i)=>yt(n,t,1-Math.exp(-e*i)),Oe=Math.PI/180;var Jp=3.28084,jp=1.94384,Et=(n=0,t=0,e=0)=>new F(n,t,e),vc=Et(1,0,0),qs=Et(0,1,0),Qp=Et(0,0,1),Y=(n=1,t)=>t===void 0?Math.random()*n:n+Math.random()*(t-n),yc=n=>()=>((n=n*16807%2147483647)-1)/2147483646,wr=()=>new Promise(n=>{let t=new MessageChannel;t.port1.onmessage=()=>n(),t.port2.postMessage(0)}),xs=new URLSearchParams(location.search),ys=matchMedia("(pointer: coarse)").matches||xs.has("touch"),Tr=(n,t)=>{we("load-msg")&&(we("load-msg").textContent=se(n),we("load-fill").style.transform=`scaleX(${t})`)},_c=(()=>{let n={};try{n=JSON.parse(localStorage.getItem("canyon2")||"{}")}catch{n={}}let t=Object.assign({diff:"normal",quality:"auto",fps:"auto",time:"dusk",sens:1,invert:!1,vol:.5,music:.35,best:{}},n);return{o:t,save(){try{localStorage.setItem("canyon2",JSON.stringify(t))}catch{}}}})(),oe=_c.o,zo=we("c"),Se=new bl({canvas:zo,antialias:!1,powerPreference:"high-performance"});Se.setPixelRatio(1);Se.toneMapping=Fi;Se.shadowMap.enabled=!0;Se.shadowMap.type=Nu;Se.autoClear=!1;var Ri=Se.getContext(),ma=!!Ri.getExtension("OES_texture_float_linear")&&!xs.has("nolin"),g_=!!Ri.getExtension("EXT_color_buffer_float"),me=new go,Dt=new Zn(62,innerWidth/innerHeight,1.2,7e4),Ta={day:{key:"sky_day",u:.59509,elev:47.86,az:2.35,sun:[1,.93,.8],sunI:2.75,amb:[.4,.49,.64],ambI:.95,haze:[.5,.57,.66],hazeSun:[.88,.8,.66],fog:62e-6,skyMul:1.15,exp:.8,warm:.3,bounce:[.36,.2,.12]},dusk:{key:"sky_dusk",u:.59973,elev:15,realElev:7.69,az:2.75,sun:[1,.64,.34],sunI:3.1,amb:[.34,.42,.56],ambI:.85,haze:[.5,.47,.47],hazeSun:[.98,.56,.37],fog:85e-6,skyMul:.95,exp:1.12,warm:.6,bounce:[.34,.17,.09]}},Yi=Et(0,1,0),qn=new Nl(16777215,8);qn.castShadow=!0;qn.shadow.mapSize.set(2048,2048);Object.assign(qn.shadow.camera,{left:-13,right:13,top:13,bottom:-13,near:10,far:90});qn.shadow.bias=-6e-4;qn.shadow.normalBias=.03;me.add(qn,qn.target);var va=new Ul(11125731,9067068,.8);me.add(va);var sf={value:1};me.fog=new El(10465472,5e-5);var yn={uSunDir:{value:Yi},uSunCol:{value:Et(1,1,1)},uAmb:{value:Et(1,1,1)},uBounce:{value:Et()},uHaze:{value:Et()},uHazeSun:{value:Et()},uFog:{value:6e-5},uTime:{value:0},uFlashP:{value:[new We,new We]},uFlashC:{value:[Et(),Et()]},uJetSh:{value:null},uJetShM:{value:new Me}},Fo=`
${ma?"#define texF(t, u) texture2D(t, u)":`vec4 texF(highp sampler2D t, vec2 u){ vec2 s = vec2(textureSize(t, 0)), p = u*s - 0.5, f = fract(p); ivec2 i = ivec2(floor(p)), m = ivec2(s) - 1, z = ivec2(0);
  return mix(mix(texelFetch(t, clamp(i, z, m), 0), texelFetch(t, clamp(i + ivec2(1, 0), z, m), 0), f.x), mix(texelFetch(t, clamp(i + ivec2(0, 1), z, m), 0), texelFetch(t, clamp(i + ivec2(1, 1), z, m), 0), f.x), f.y); }`}
float h21(vec2 p){ vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
vec2 h22(vec2 p){ vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973)); q += dot(q, q.yzx + 33.33); return fract((q.xx + q.yz) * q.zy); }
float gn(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f*f*f*(f*(f*6.0-15.0)+10.0);
  vec2 a = h22(i)*2.0-1.0, b = h22(i+vec2(1,0))*2.0-1.0, c = h22(i+vec2(0,1))*2.0-1.0, d = h22(i+vec2(1,1))*2.0-1.0;
  return 1.35*mix(mix(dot(a,f), dot(b,f-vec2(1,0)), u.x), mix(dot(c,f-vec2(0,1)), dot(d,f-vec2(1,1)), u.x), u.y); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(h21(i), h21(i+vec2(1,0)), f.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), f.x), f.y); }
const mat2 ROT = mat2(1.62, 1.18, -1.18, 1.62);
float fbm(vec2 p, int n){ float s = 0.0, a = 0.5; for (int i = 0; i < n; i++) { s += a*gn(p); p = ROT*p + vec2(17.3, -9.1); a *= 0.5; } return s; }
float ridged(vec2 p, int n){ float s = 0.0, a = 0.5; for (int i = 0; i < n; i++) { s += a*(1.0-abs(gn(p))); p = ROT*p + vec2(5.1, 3.7); a *= 0.5; } return s; }
`,Nr=`
uniform vec3 uSunDir, uSunCol, uAmb, uBounce, uHaze, uHazeSun; uniform float uFog, uTime;
uniform vec4 uFlashP[2]; uniform vec3 uFlashC[2];
vec3 hazeCol(vec3 vd){ float s = max(dot(vd, uSunDir), 0.0); return mix(uHaze, uHazeSun, 0.7*pow(s, 6.0)) ; }
vec3 applyFog(vec3 c, vec3 wp){
  vec3 V = wp - cameraPosition; float L = length(V); vec3 vd = V / max(L, 1e-3);
  float y = max(0.0, 0.5*(wp.y + cameraPosition.y));
  float f = 1.0 - exp(-L * uFog * (0.55 + 0.9*exp(-y/260.0)));
  return mix(c, hazeCol(vd), min(f, 0.97)); }
vec3 flashes(vec3 wp, vec3 n){ vec3 r = vec3(0.0); for (int i = 0; i < 2; i++) { vec3 d = uFlashP[i].xyz - wp; float l2 = dot(d, d); r += uFlashC[i] * (0.35 + 0.65*max(0.0, dot(n, d/sqrt(l2+1.0)))) / (1.0 + l2/(uFlashP[i].w*uFlashP[i].w)); } return r; }
vec3 lit(vec3 alb, vec3 n, float vis, float ao, vec3 wp){
  float nl = max(dot(n, uSunDir), 0.0);
  vec3 sky = uAmb * (0.55 + 0.45*n.y) * ao;
  vec3 bnc = uBounce * (0.65 - 0.35*n.y) * (0.35 + 0.65*ao);       // warm light thrown back by the opposite wall
  return alb * (uSunCol*nl*vis + sky + bnc + flashes(wp, n)); }
`,ei={},x_=["cliff","cliff_nor","face","face_nor","ground","ground_nor","sand"],v_=location.protocol==="file:",y_=null,Ip=()=>y_??=new Promise((n,t)=>{let e=document.createElement("script");e.src="assets/gfx.js",e.onload=()=>{n(window.__GFX),window.__GFX=null},e.onerror=()=>t(new Error(se("assets/gfx.js 를 읽지 못했습니다"))),document.head.appendChild(e)});async function t0(n){if(ei[n])return;let t=n.startsWith("sky"),e=new Image,i=`assets/img/${ys&&!t?"small/":""}${n}.webp`;v_&&(i=(await Ip())[n]),e.src=i;try{await e.decode()}catch{e.src=(await Ip())[n],await e.decode()}let s=new Vn(e);s.wrapS=s.wrapT=ar,s.anisotropy=8,s.colorSpace=n.endsWith("_nor")||t?Li:dn,t&&(s.wrapT=Ni,s.generateMipmaps=!1,s.minFilter=zn),s.needsUpdate=!0,ei[n]=s}var __=n=>Promise.all([...x_,Ta[n].key].map(t0)),M_=(()=>{let n=new He;return n.setAttribute("position",new ae([-1,-1,0,3,-1,0,-1,3,0],3)),n})(),b_=new ur(-1,1,1,-1,0,1),e0=new go,Ef=new ft(M_);Ef.frustumCulled=!1;e0.add(Ef);var Pr=(n,t,e={})=>new je({uniforms:n,vertexShader:"varying vec2 vUv; void main(){ vUv = position.xy*0.5+0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:t,depthTest:!1,depthWrite:!1,...e});function Ar(n,t){Ef.material=n,Se.setRenderTarget(t),Se.render(e0,b_)}var E_=[["붉은 협곡","Red Canyon","赤い峡谷","赤色峡谷"],["불러오는 중","Loading","読み込み中","加载中"],["난이도","Difficulty","難易度","难度"],["쉬움","Easy","かんたん","简单"],["보통","Normal","ふつう","普通"],["어려움","Hard","むずかしい","困难"],["게임 모드","Game mode","ゲームモード","游戏模式"],["언어","Language","言語","语言"],["붉은 요새 작전","Red Fortress","赤い要塞作戦","赤色要塞行动"],["협곡 끝 벙커 파괴","Bomb the bunker","最奥の基地を爆破","炸毁尽头的地堡"],["협곡 레이스","Canyon Race","峡谷レース","峡谷竞速"],["관문 통과 기록 경쟁","Race the gates","ゲートで速さ勝負","穿越关门竞速"],["분지 공중전","Basin Battle","盆地空中戦","盆地空战"],["몰려오는 적기 격추","Hold off waves","迫る敵機を撃墜","击落来袭敌机"],["자유 비행","Free Flight","自由飛行","自由飞行"],["적 없는 협곡 비행","No enemies","敵のいない空","没有敌人的飞行"],["한 번 더 눌러 출격","Tap again to go","再タップで出撃","再点一次出击"],["한 번 더 눌러 출발","Tap again to go","再タップで発進","再点一次出发"],["한 번 더 눌러 교전","Tap again to go","再タップで交戦","再点一次交战"],["한 번 더 눌러 이륙","Tap again to go","再タップで離陸","再点一次起飞"],["출격","Launch","出撃","出击"],["출발","Start","発進","出发"],["교전","Engage","交戦","交战"],["이륙","Take off","離陸","起飞"],["설정","Settings","設定","设置"],["조작법","Controls","操作方法","操作方法"],["모드","Mode","モード","模式"],["시작","Start","スタート","开始"],["능선 위에는 미사일이 기다립니다. 협곡 바닥으로 숨어 60 km를 날아가 요새를 무너뜨리십시오.","Missiles wait above the ridges. Stay low in the canyon for 60 km and bring down the fortress.","尾根の上ではミサイルが待っています。峡谷の底に隠れて60 kmを飛び、要塞を破壊してください。","山脊上方有导弹等着你。贴着谷底飞行60 km，摧毁要塞。"],["관문을 놓치면 2초가 더해집니다. 벽과 바닥에 붙어 날수록 애프터버너가 빨리 찹니다.","Each missed gate adds 2 seconds. Fly close to the walls and floor to refill the afterburner faster.","ゲートを逃すと2秒加算されます。壁や地面の近くを飛ぶほどアフターバーナーが早くたまります。","每漏过一道关门加2秒。越贴近岩壁和地面，加力恢复越快。"],["한 번 추락하면 끝납니다. 공격을 막아낼 때마다 기체를 고치고 무장을 다시 채웁니다.","One crash ends the fight. Each wave you beat repairs the jet and reloads your weapons.","一度墜落すると終わりです。敵の波を退けるたびに機体が修理され、武器が補充されます。","坠毁一次即结束。每击退一波敌机，都会修理机体并补满武器。"],["적도 미사일도 없습니다. 바위 아치와 철교 아래로 마음껏 날아 보십시오.","No enemies and no missiles. Fly under the rock arches and bridges as you please.","敵もミサイルもありません。岩のアーチや鉄橋の下を自由に飛んでみてください。","没有敌人，也没有导弹。尽情从岩石拱门和铁桥下穿过吧。"],["최고 기록 {0}","Best {0}","最高記録 {0}","最佳纪录 {0}"],["최고 점수 {0}","Best {0}","最高得点 {0}","最高分 {0}"],["일시 정지","Paused","一時停止","暂停"],["계속하기","Resume","続ける","继续"],["지도","Map","地図","地图"],["처음부터 다시","Restart","最初からやり直す","重新开始"],["메인 화면","Main menu","メイン画面","主菜单"],["다시 하기","Play again","もう一度","再来一次"],["지도 닫기","Close map","地図を閉じる","关闭地图"],["조작 버튼","Control buttons","操作ボタン","操作按钮"],["시간대","Time of day","時間帯","时段"],["해 질 녘","Dusk","夕暮れ","黄昏"],["한낮","Midday","真昼","正午"],["화질","Graphics","画質","画质"],["자동","Auto","自動","自动"],["최저","Lowest","最低","最低"],["초당 프레임","Frames per second","1秒あたりのフレーム","每秒帧数"],["낮음","Low","低","低"],["중간","Medium","中","中"],["높음","High","高","高"],["조종 감도","Sensitivity","操縦感度","操纵灵敏度"],["상하 반전","Invert pitch","上下反転","上下反转"],["전체 음량","Volume","全体の音量","总音量"],["음악","Music","音楽","音乐"],["닫기","Close","閉じる","关闭"],["기총과 플레어가 저절로 나가고 미사일은 무제한입니다. 애프터버너가 아주 빨리 차고, 기체가 잘 돌며 벽을 알아서 피합니다. 받는 피해도 크게 줄어듭니다. 점수 0.2배.","The gun and flares fire on their own and missiles never run out. The afterburner refills very fast, and the jet turns sharply and avoids walls by itself. You take much less damage. Score ×0.2.","機銃とフレアは自動で作動し、ミサイルは無制限です。アフターバーナーがとても早くたまり、機体はよく曲がって壁も自動で避けます。受けるダメージも大きく減ります。得点0.2倍。","机炮和干扰弹自动发射，导弹无限。加力恢复极快，机体转向灵活并自动避开岩壁，受到的伤害也大幅减少。得分0.2倍。"],["표적이 조준선 가까이 오면 기총이 저절로 나갑니다. 애프터버너와 무기가 빨리 찹니다. 벽을 피하도록 도와주지만 정면으로 부딪치면 추락합니다. 점수 1배.","The gun fires on its own when a target nears the sight. The afterburner and weapons refill quickly. You get help avoiding walls, but a head-on hit is a crash. Score ×1.","目標が照準に近づくと機銃が自動で撃ちます。アフターバーナーと武器が早くたまります。壁を避ける補助がありますが、正面からぶつかると墜落します。得点1倍。","目标接近准星时机炮自动开火。加力和武器恢复较快。系统会帮助避开岩壁，但正面撞上仍会坠毁。得分1倍。"],["보조 없이 직접 조종하고 직접 쏩니다. 작전에서 네 번 추락하면 실패합니다. 점수 5배.","No assists: you do all the flying and shooting. In Red Fortress, the fourth crash fails the mission. Score ×5.","補助なしで、操縦も射撃もすべて自分で行います。作戦では4回墜落すると失敗です。得点5倍。","没有任何辅助，全靠自己驾驶和射击。在要塞行动中坠毁四次即失败。得分5倍。"],["자동 기총과 플레어, 미사일 무제한, 점수 0.2배","Auto gun and flares, endless missiles, score ×0.2","機銃とフレア自動、ミサイル無制限、得点0.2倍","自动机炮和干扰弹，导弹无限，得分0.2倍"],["자동 기총, 빠른 무기 충전, 점수 1배","Auto gun, fast reloads, score ×1","機銃自動、武器の補充が早い、得点1倍","自动机炮，武器恢复快，得分1倍"],["보조 없이 직접 조종, 점수 5배","No assists, score ×5","補助なしで操縦、得点5倍","无辅助驾驶，得分5倍"],["임무 완료","Mission complete","任務完了","任务完成"],["임무 실패","Mission failed","任務失敗","任务失败"],["완주","Finished","完走","完赛"],["전투 종료","Battle over","戦闘終了","战斗结束"],["새로운 최고 기록입니다.","New personal best.","自己ベスト更新です。","刷新了个人最佳。"],["수고하셨습니다.","Well flown.","お疲れさまでした。","辛苦了。"],["세 번 넘게 추락했습니다. 난이도는 메인 화면에서 낮출 수 있습니다.","You crashed more than three times. You can lower the difficulty on the main menu.","4回墜落しました。難易度はメイン画面で下げられます。","坠毁超过三次。可以在主菜单降低难度。"],["점수","Score","得点","得分"],["임무 시간","Mission time","任務時間","任务时间"],["격파","Destroyed","撃破","击毁"],["최고 연쇄","Best chain","最大連鎖","最高连击"],["기총 명중률","Gun accuracy","機銃命中率","机炮命中率"],["추락","Crashes","墜落","坠毁"],["기록","Time","記録","成绩"],["놓친 관문","Missed gates","逃したゲート","漏过的关门"],["최고 속도","Top speed","最高速度","最高速度"],["이전 최고","Previous best","これまでの最高","此前最佳"],["없음","None","なし","无"],["버틴 공격","Waves beaten","退けた波","击退波次"],["격추","Shot down","撃墜","击落"],["생존 시간","Time survived","生存時間","生存时间"],["{0}회","{0}","{0}回","{0}次"],["{0}차","{0}","{0}波","{0}波"],["{0}기","{0}","{0}機","{0}架"],["협곡 경로 계산","Plotting the canyon","峡谷の経路を計算中","正在计算峡谷路线"],["협곡 지형 생성","Shaping the canyon","峡谷の地形を生成中","正在生成峡谷地形"],["먼 산맥 생성","Raising distant mountains","遠くの山脈を生成中","正在生成远山"],["햇빛과 그림자 계산","Working out light and shadow","光と影を計算中","正在计算光影"],["바위 사진을 푸는 중","Unpacking rock photos","岩の写真を展開中","正在解压岩石照片"],["협곡을 깎는 중","Carving the canyon","峡谷を削っています","正在雕刻峡谷"],["햇빛을 계산하는 중","Working out the sunlight","日差しを計算中","正在计算阳光"],["기체를 점검하는 중","Checking the jet","機体を点検中","正在检查战机"],["실행하지 못했습니다. ","Could not start. ","起動できませんでした。","无法启动。"],["WebGL2 를 지원하지 않는 브라우저입니다.","This browser does not support WebGL2.","このブラウザはWebGL2に対応していません。","此浏览器不支持WebGL2。"],["이 기기의 그래픽 칩은 지형 계산을 지원하지 않습니다.","This device’s graphics chip cannot build the terrain.","この端末のグラフィックチップは地形の計算に対応していません。","此设备的图形芯片不支持地形计算。"],["assets/gfx.js 를 읽지 못했습니다","Could not read assets/gfx.js","assets/gfx.jsを読み込めませんでした","无法读取assets/gfx.js"],["진행 방향","This way","進行方向","前进方向"],["초저공  충전 중","Low pass  charging","超低空  充填中","超低空  充能中"],["기체","Hull","機体","机体"],["애프터버너","Afterburner","アフターバーナー","加力"],["무제한","Unlimited","無制限","无限"],["관문 {0} / {1}","Gate {0} / {1}","ゲート {0} / {1}","关门 {0} / {1}"],["최고 {0}","Best {0}","最高 {0}","最佳 {0}"],["연쇄 {0}  ×{1}","Chain {0}  ×{1}","連鎖 {0}  ×{1}","连击 {0}  ×{1}"],["벙커까지 {0} km","{0} km to the bunker","基地まで {0} km","距地堡 {0} km"],["{0}차 공격  남은 적 {1}","Wave {0}  Enemies left {1}","第{0}波  残りの敵 {1}","第{0}波  剩余敌人 {1}"],["미사일 접근","Missile incoming","ミサイル接近","导弹来袭"],["{0} m   플레어","{0} m   Flare","{0} m   フレア","{0} m   干扰弹"],["{0} m   X 플레어","{0} m   X Flare","{0} m   X フレア","{0} m   X 干扰弹"],["상승","Pull up","上昇","拉起"],["작전 구역 이탈","Leaving the area","作戦区域を離脱","偏离作战区域"],["레이더 노출","Seen by radar","レーダーに露出","暴露于雷达"],["지형 충돌","Crashed","地形に衝突","撞上地形"],["격추당함","Shot down","撃墜された","被击落"],["곧 다시 출격합니다","Back in the air shortly","まもなく再出撃します","即将再次出击"],["조이스틱을 밀면 직접 조종합니다","Push the stick to take control","スティックを倒すと操縦できます","推动摇杆即可操纵"],["마우스나 A D 키를 움직이면 직접 조종합니다","Move the mouse or press A or D to take control","マウスかA Dキーで操縦を始めます","移动鼠标或按A D键即可操纵"],["초저공 비행","Low pass","超低空飛行","超低空飞行"],["폭탄 한 발에 {0}개 파괴","{0} kills with one bomb","爆弾1発で{0}個破壊","一枚炸弹击毁{0}个"],["미사일 기만","Missile decoyed","ミサイルを欺いた","诱骗导弹"],["미사일 회피","Missile dodged","ミサイル回避","躲避导弹"],["지형으로 미사일 회피","Missile hit terrain","地形でミサイル回避","借地形躲避导弹"],["{0} 파괴","{0} destroyed","{0}を破壊","击毁{0}"],["{0} 아래 통과","Flew under the {0}","{0}の下を通過","从{0}下穿过"],["{0}차 공격 격퇴","Wave {0} beaten","第{0}波を撃退","击退第{0}波"],["관문 통과","Gate cleared","ゲート通過","通过关门"],["관문 놓침  +2초","Gate missed  +2 s","ゲートを逃した  +2秒","漏过关门  +2秒"],["재출격  -500","Relaunch  -500","再出撃  -500","再次出击  -500"],["소리 끔","Sound off","音オフ","声音关闭"],["소리 켬","Sound on","音オン","声音开启"],["시점: {0}","View: {0}","視点: {0}","视角: {0}"],["추적","Chase","追跡","追尾"],["근접 추적","Close chase","近接追跡","近距追尾"],["조종석","Cockpit","コックピット","座舱"],["바위 아치","rock arch","岩のアーチ","岩石拱门"],["철교","bridge","鉄橋","铁桥"],["보급 트럭","Supply truck","補給トラック","补给卡车"],["대공포","AA gun","対空砲","高射炮"],["지대공 미사일","SAM site","地対空ミサイル","防空导弹"],["레이더","Radar","レーダー","雷达"],["연료 탱크","Fuel tank","燃料タンク","油罐"],["초계정","Patrol boat","哨戒艇","巡逻艇"],["지휘 벙커","Command bunker","指揮所","指挥地堡"],["공격 헬기","Gunship","攻撃ヘリ","武装直升机"],["적 전투기","Enemy fighter","敵戦闘機","敌方战斗机"],["붉은 늑대","Red Wolf","赤い狼","红狼"],["1구역  강의 입구","Sector 1  River Mouth","第1区  川の入口","第1区  河口"],["2구역  좁은 목","Sector 2  The Narrows","第2区  狭い谷","第2区  狭道"],["3구역  기념비 분지","Sector 3  Monument Basin","第3区  石柱の盆地","第3区  石碑盆地"],["4구역  철교 협곡","Sector 4  Bridge Canyon","第4区  鉄橋の峡谷","第4区  铁桥峡谷"],["5구역  연료 기지","Sector 5  Fuel Depot","第5区  燃料基地","第5区  燃料基地"],["6구역  악마의 목구멍","Sector 6  Devil’s Throat","第6区  悪魔の喉","第6区  恶魔之喉"],["7구역  붉은 요새","Sector 7  Red Fortress","第7区  赤い要塞","第7区  赤色要塞"],["지휘 벙커 파괴","Destroy the command bunker","指揮所を破壊せよ","摧毁指挥地堡"],["협곡을 따라 지휘 벙커로 이동","Follow the canyon to the command bunker","峡谷に沿って指揮所へ向かえ","沿峡谷前往指挥地堡"],["적 에이스 격추","Shoot down the enemy ace","敵エースを撃墜せよ","击落敌方王牌"],["적기를 막아내십시오","Hold off the enemy fighters","敵機を食い止めろ","挡住敌机"],["관문을 통과해 최단 시간에 도달","Clear every gate in the shortest time","ゲートを通り最短時間で到達せよ","穿过关门，以最短时间到达"],["관제","Control","管制","指挥"],["윙맨","Wingman","僚機","僚机"],["이글 1, 여기는 관제. 협곡 끝의 지휘 벙커를 파괴하라. 능선 위로 올라가면 지대공 미사일에 노출된다.","Eagle 1, this is Control. Destroy the command bunker at the end of the canyon. Above the ridges, their SAMs can see you.","イーグル1、こちら管制。峡谷の奥の指揮所を破壊せよ。尾根より上に出ると地対空ミサイルに狙われる。","老鹰1号，这里是指挥。摧毁峡谷尽头的指挥地堡。飞到山脊以上会暴露在防空导弹之下。"],["벽과 지면에 붙어 날수록 애프터버너가 빨리 찬다.","Fly close to the walls and ground. It refills your afterburner.","壁や地面の近くを飛ぶほどアフターバーナーが早くたまる。","越贴近岩壁和地面，加力恢复越快。"],["전방에 보급 차량과 연료 탱크. 기총과 미사일 사용을 허가한다.","Supply trucks and fuel tanks ahead. Guns and missiles are cleared.","前方に補給車両と燃料タンク。機銃とミサイルの使用を許可する。","前方有补给车辆和油罐。允许使用机炮和导弹。"],["레이더 진지 확인. 대공포가 지키고 있다.","Radar site in view. AA guns are covering it.","レーダー陣地を確認。対空砲が守っている。","发现雷达阵地，有高射炮守卫。"],["적 헬기 두 대, 협곡 안에서 정지 비행 중.","Two enemy helicopters hovering in the canyon.","敵ヘリ2機、峡谷内でホバリング中。","两架敌方直升机正在峡谷内悬停。"],["여기부터 좁아진다. 벽 간격 120미터. 속도를 조절해.","It gets narrow from here. 120 meters wall to wall. Watch your speed.","ここから狭くなる。壁の間は120メートル。速度を調整しろ。","前面开始变窄，岩壁间距120米。控制速度。"],["적기가 앞에 있다. 꼬리를 물어!","Bandit ahead. Get on its tail!","前方に敵機。後ろを取れ！","敌机在前方，咬住它！"],["분지에 적 전투기 3기. 교전을 허가한다.","Three enemy fighters in the basin. You are cleared to engage.","盆地に敵戦闘機3機。交戦を許可する。","盆地内有三架敌机，允许交战。"],["철교 아래로 통과하라. 강변 도로에 수송대가 이동 중이다.","Fly under the bridge. A convoy is moving on the river road.","鉄橋の下を抜けろ。川沿いの道を輸送隊が移動中だ。","从铁桥下穿过。河边公路上有车队在移动。"],["6시 방향에 적기 2기! 감속해서 앞으로 보내.","Two bandits at your six! Brake and let them overshoot.","6時方向に敵機2機！ 減速して前に出させろ。","六点钟方向两架敌机！减速让它们冲到前面。"],["연료 기지 진입. 탱크는 연쇄 폭발한다. 폭탄(G)이 효과적이다.","Entering the fuel depot. The tanks blow up in chains. Bombs (G) work well.","燃料基地に進入。タンクは誘爆する。爆弾(G)が有効だ。","进入燃料基地。油罐会连环爆炸，炸弹(G)很有效。"],["악마의 목구멍이다. 벽을 조심하고 끝까지 낮게 날아라.","This is Devil’s Throat. Watch the walls and stay low all the way.","悪魔の喉だ。壁に注意し、最後まで低く飛べ。","这里是恶魔之喉。小心岩壁，一直保持低飞。"],["뒤에 붙었다! 플레어(X)를 아끼지 마!","One on your tail! Don’t save your flares (X)!","後ろにつかれた！ フレア(X)を惜しむな！","被咬住了！别舍不得用干扰弹(X)！"],["붉은 요새가 보인다. 벙커는 장갑이 두껍다. 폭탄을 떨어뜨려라.","Red Fortress in sight. The bunker is heavily armored. Drop your bombs.","赤い要塞が見える。指揮所の装甲は厚い。爆弾を落とせ。","看到赤色要塞了。地堡装甲很厚，投下炸弹。"],["벙커 파괴 확인. 잠깐, 고속으로 접근하는 적기가 있다.","Bunker destroyed. Wait, a bandit is closing in fast.","指揮所の破壊を確認。待て、高速で接近する敵機がいる。","确认地堡被毁。等等，有敌机高速接近。"],["붉은 늑대 격추. 임무 완료, 귀환하라.","Red Wolf is down. Mission complete, come home.","赤い狼を撃墜。任務完了、帰還せよ。","红狼被击落。任务完成，返航。"],["내 하늘에서 살아 나갈 생각은 버려라.","You will not leave my sky alive.","俺の空から生きて帰れると思うな。","别想活着离开我的天空。"],["분지 상공을 사수하라. 적기가 물결처럼 몰려온다.","Hold the sky over the basin. They are coming in waves.","盆地の上空を死守せよ。敵機が次々と押し寄せる。","守住盆地上空。敌机正一波波袭来。"],["붉은 늑대가 나타났다!","Red Wolf is here!","赤い狼が現れた！","红狼出现了！"],["{0}차 공격. 전투기 {1}기.","Wave {0}. Fighters: {1}.","第{0}波。戦闘機{1}機。","第{0}波。战斗机{1}架。"],["{0}차 공격. 전투기 {1}기, 헬기 {2}대.","Wave {0}. Fighters: {1}, helicopters: {2}.","第{0}波。戦闘機{1}機、ヘリ{2}機。","第{0}波。战斗机{1}架，直升机{2}架。"],["레이더에 포착됐다. 협곡 안으로 내려가!","Radar has you. Get back down in the canyon!","レーダーに捕捉された。峡谷の中へ降りろ！","被雷达锁定了。快降到峡谷里！"],["비행","Flying","飛行","飞行"],["무기","Weapons","武器","武器"],["시야","View","視界","视野"],["게임","Game","ゲーム","游戏"],["기총","Gun","機銃","机炮"],["가속","Boost","加速","加速"],["미사일","Missile","ミサイル","导弹"],["폭탄","Bomb","爆弾","炸弹"],["플레어","Flare","フレア","干扰弹"],["감속","Brake","減速","减速"],["표적","Target","目標","目标"],["뒤 보기","Rear","後方","后视"],["시점","View","視点","视角"],["정지","Pause","停止","暂停"],["소리","Sound","音","声音"],["왼쪽","Left","左","左"],["오른쪽","Right","右","右"],["기수 ↓","Nose ↓","機首 ↓","机头 ↓"],["기수 ↑","Nose ↑","機首 ↑","机头 ↑"],["기체 방향","Steer","機体の向き","机体方向"],["조종","Steer","操縦","操纵"],["조이스틱","Stick","スティック","摇杆"],["위는 상승, 아래는 하강, 좌우는 선회. 끝까지 밀수록 크게 꺾이고, 손을 떼면 수평으로 돌아옵니다","Up climbs, down dives, left and right turn. Push further to turn harder; let go to level out","上で上昇、下で降下、左右で旋回。大きく倒すほど急に曲がり、離すと水平に戻ります","上为爬升，下为俯冲，左右为转弯。推得越远转得越急，松手后恢复水平"],["애프터버너. 벽과 지면 가까이 날면 빨리 찹니다","Afterburner. Refills faster near walls and the ground","アフターバーナー。壁や地面の近くを飛ぶと早くたまります","加力。贴近岩壁和地面飞行时恢复更快"],["급선회하거나 적을 앞으로 보낼 때","For tight turns, or to make an enemy overshoot","急旋回や敵を前に出させるときに","用于急转弯或让敌机冲到前面"],["누르는 동안 발사. 쉬움과 보통에서는 표적이 조준선 가까이 오면 저절로 나갑니다","Fires while held. On Easy and Normal it fires on its own near a target","押している間発射。かんたんとふつうでは目標が照準に近づくと自動で撃ちます","按住时射击。简单和普通难度下，目标接近准星时自动开火"],["버튼이 붉게 켜지면 유도됩니다","Homes in once the button turns red","ボタンが赤くなると誘導されます","按钮变红后可制导"],["하늘색 원에 떨어집니다","Lands in the light blue circle","水色の円に落ちます","落在浅蓝色圆圈处"],["날아오는 미사일을 속입니다","Fools incoming missiles","飛んでくるミサイルを欺きます","诱骗来袭导弹"],["다음 표적 고르기","Pick the next target","次の目標を選ぶ","选择下一个目标"],["추적, 근접 추적, 조종석","Chase, close chase, cockpit","追跡、近接追跡、コックピット","追尾、近距追尾、座舱"],["누르는 동안 뒤를 봅니다","Look back while held","押している間、後ろを見ます","按住时查看后方"],["작은 지도","Small map","小さい地図","小地图"],["누르면 게임이 멈추고 전체 지도가 열립니다. 다시 누르면 닫힙니다","Tap to pause and open the full map. Tap again to close it","押すとゲームが止まり全体地図が開きます。もう一度押すと閉じます","点击后游戏暂停并打开全图，再点一次关闭"],["마우스","Mouse","マウス","鼠标"],["노란 원을 움직이면 기체가 따라갑니다","Move the yellow circle and the jet follows","黄色い円を動かすと機体がついてきます","移动黄色圆圈，机体会跟随"],["좌우 선회","Turn left, right","左右に旋回","左右转弯"],["기수 내리기, 올리기","Nose down, up","機首を下げる、上げる","压低、抬起机头"],["감속. 급선회하거나 적을 앞으로 보낼 때","Brake. For tight turns, or to make an enemy overshoot","減速。急旋回や敵を前に出させるときに","减速。用于急转弯或让敌机冲到前面"],["방향키","Arrow keys","矢印キー","方向键"],["W A S D와 같음","Same as W A S D","W A S Dと同じ","与W A S D相同"],["왼쪽 버튼","Left button","左ボタン","左键"],["오른쪽 버튼","Right button","右ボタン","右键"],["움직이기","Move","動かす","移动"],["기총. 쉬움과 보통에서는 표적이 조준선 가까이 오면 저절로 나갑니다","Gun. On Easy and Normal it fires on its own near a target","機銃。かんたんとふつうでは目標が照準に近づくと自動で撃ちます","机炮。简单和普通难度下，目标接近准星时自动开火"],["미사일. 표적 테두리가 붉어지면 유도됩니다","Missile. Homes in once the target frame turns red","ミサイル。目標の枠が赤くなると誘導されます","导弹。目标框变红后可制导"],["폭탄. 하늘색 원에 떨어집니다","Bomb. Lands in the light blue circle","爆弾。水色の円に落ちます","炸弹。落在浅蓝色圆圈处"],["플레어. 날아오는 미사일을 속입니다","Flare. Fools incoming missiles","フレア。飛んでくるミサイルを欺きます","干扰弹。诱骗来袭导弹"],["표적 바꾸기","Switch target","目標を切り替える","切换目标"],["시점 바꾸기","Change view","視点を切り替える","切换视角"],["누르는 동안 뒤 보기","Look back while held","押している間、後ろを見る","按住时查看后方"],["전체 지도 열기, 닫기. 보는 동안 게임이 멈춥니다","Open or close the full map. The game pauses meanwhile","全体地図を開く、閉じる。見ている間ゲームは止まります","打开、关闭全图。查看时游戏暂停"],["소리 끄기, 켜기","Sound off, on","音のオフ、オン","关闭、开启声音"],["왼쪽 스틱","Left stick","左スティック","左摇杆"],["게임패드","Gamepad","ゲームパッド","手柄"],["한/영","Lang","英数","中/英"],["버튼 두 개 사이를 누르면 두 개가 함께 눌립니다. 휴대폰을 돌리면 화면 배치가 바뀝니다.","Press between two buttons to press both. Turn the phone to change the layout.","2つのボタンの間を押すと両方が押されます。スマートフォンを回すと配置が変わります。","按在两个按钮之间会同时按下两个。旋转手机会改变布局。"]],Te={id:"ko",names:{ko:"한국어",en:"English",ja:"日本語",zh:"简体中文"},dict:null,nodes:[],seen:new WeakSet,missing:new Set,fn:"",cjk:!1,pace:.085},se=(n,...t)=>{let e=Te.dict?Te.dict.get(n):n;return e===void 0&&(e=n,typeof n=="string"&&/[가-힣]/.test(n)&&Te.missing.add(n)),t.length?e.replace(/\{(\d)\}/g,(i,s)=>t[s]):e};Te.scan=()=>{let n=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),t=(e,i,s)=>{let r=s.trim();/[가-힣]/.test(r)&&Te.nodes.push(()=>i(s.replace(r,()=>se(r))))};for(let e;e=n.nextNode();)if(!Te.seen.has(e)&&!["SCRIPT","NOSCRIPT","OPTION"].includes(e.parentNode.tagName)){Te.seen.add(e);let i=e;t(i,s=>i.data=s,i.data)}for(let e of document.querySelectorAll("[aria-label]"))Te.seen.has(e)||(Te.seen.add(e),t(e,i=>e.setAttribute("aria-label",i),e.getAttribute("aria-label")))};Te.set=n=>{Te.names[n]||(n="en");let t={en:1,ja:2,zh:3}[n];Te.id=n,Te.dict=t?new Map(E_.map(e=>[e[0],e[t]])):null,Te.cjk=n==="ja"||n==="zh",Te.pace={ko:.085,en:.048,ja:.08,zh:.12}[n],Te.fn=`600 {s}px 'Saira Semi Condensed', ${{ja:"'Hiragino Sans', 'Yu Gothic UI', 'Noto Sans JP', Meiryo",zh:"'PingFang SC', 'Microsoft YaHei UI', 'Noto Sans SC'"}[n]||"'Pretendard Variable', Pretendard"}, sans-serif`,document.documentElement.lang=n==="zh"?"zh-Hans":n,document.title=se("붉은 협곡"),Te.nodes.forEach(e=>e())};Te.guess=()=>{for(let n of navigator.languages||[navigator.language||"en"]){let t=n.slice(0,2).toLowerCase();if(Te.names[t])return t}return"en"};for(let n of document.querySelectorAll("select[data-opt=lang]"))for(let t in Te.names)n.add(new Option(Te.names[t],t));oe.lang=Te.names[xs.get("lang")]?xs.get("lang"):oe.lang||Te.guess();Te.scan();Te.set(oe.lang);var Vi=[[-9,-6.2,190,0],[-6.6,-6.9,170,1],[-3.6,-5.9,130,1],[-.6,-6.8,78,1],[2.4,-6,66,1],[5,-6.6,120,.7],[7.3,-4.7,1e3,0],[7.2,-1.7,620,0],[4.8,.1,160,.7],[2,-.6,120,1],[-1,.6,170,1],[-4,-.3,92,1],[-6.5,.5,170,.5],[-8,2.7,950,0],[-6.9,5.2,420,0],[-4.3,6.4,74,.8],[-1.4,5.6,60,1],[1.6,6.8,66,1],[4.4,5.8,90,.7],[7,6.2,1050,0],[8.4,6.5,1e3,0]],Ne=10240,Ai=10,Ee=(()=>{let n=new hs(Vi.map(([p,_])=>Et(p*1e3,0,_*1e3)),!1,"centripetal"),t=6e3,e=[],i=Et(),s=Et(),r=0,o=null,a=[];for(let p=0;p<=t;p++){let _=p/t*(Vi.length-1),x=Math.min(Vi.length-2,Math.floor(_)),v=_-x,A=v*v*(3-2*v);n.getPoint(p/t,i),n.getTangent(p/t,s),o&&(r+=i.distanceTo(o)),o=i.clone();let S=yt(Vi[x][3],Vi[x+1][3],A),C=S*(215*Math.sin(r/2350*Math.PI*2)+120*Math.sin(r/3900*Math.PI*2+1.1));e.push([i.x-s.z*C,i.z+s.x*C,Math.exp(yt(Math.log(Vi[x][2]),Math.log(Vi[x+1][2]),A))])}let l=[],c=[],h=[],u=0;l.push(e[0][0]),c.push(e[0][1]),h.push(e[0][2]);for(let p=1;p<e.length;p++){let _=e[p-1],x=e[p],v=Math.hypot(x[0]-_[0],x[1]-_[1]),A=Ai-u;for(;A<=v;){let S=A/v;l.push(yt(_[0],x[0],S)),c.push(yt(_[1],x[1],S)),h.push(yt(_[2],x[2],S)),A+=Ai}u=v-(A-Ai)}let d=l.length,f=new Float32Array(d),g=new Float32Array(d);for(let p=0;p<d;p++){let _=Math.max(0,p-3),x=Math.min(d-1,p+3);f[p]=Math.atan2(c[x]-c[_],l[x]-l[_])}let y=1e9;for(let p=12;p<d-12;p++){let _=f[p+10]-f[p-10];_=Math.atan2(Math.sin(_),Math.cos(_)),g[p]=_/(20*Ai),y=Math.min(y,1/Math.abs(g[p]))}for(let[p,_]of Vi){let x=1e18,v=0;for(let A=0;A<d;A++){let S=(l[A]-p*1e3)**2+(c[A]-_*1e3)**2;S<x&&(x=S,v=A)}a.push(v*Ai)}let m=(p,_)=>p.reduce((x,v)=>_(x,v));return{X:Float64Array.from(l),Z:Float64Array.from(c),W:Float32Array.from(h),H:f,K:g,n:d,len:(d-1)*Ai,cpS:a,minR:y,minX:m(l,Math.min),maxX:m(l,Math.max),minZ:m(c,Math.min),maxZ:m(c,Math.max)}})(),qe=(n,t={})=>{let e=at(n/Ai,0,Ee.n-1.001),i=Math.floor(e),s=e-i;return t.x=yt(Ee.X[i],Ee.X[i+1],s),t.z=yt(Ee.Z[i],Ee.Z[i+1],s),t.h=Ee.H[i],t.w=yt(Ee.W[i],Ee.W[i+1],s),t.k=Ee.K[i],t};function _a(n,t,e=-1,i=1500){let s=1e18,r=0,o=e<0?0:Math.max(0,Math.floor((e-i)/Ai)),a=e<0?Ee.n-1:Math.min(Ee.n-1,Math.ceil((e+i)/Ai));for(let c=o;c<=a;c+=4){let h=(Ee.X[c]-n)**2+(Ee.Z[c]-t)**2;h<s&&(s=h,r=c)}let l=r;for(let c=Math.max(0,l-4);c<=Math.min(Ee.n-1,l+4);c++){let h=(Ee.X[c]-n)**2+(Ee.Z[c]-t)**2;h<s&&(s=h,r=c)}return{s:r*Ai,d:Math.sqrt(s)}}var $u=(()=>{let n=Math.floor(Ee.n/4),t=new Float32Array(n*3);for(let e=0;e<n;e++)t[e*3]=Ee.X[e*4],t[e*3+2]=Ee.Z[e*4];return{N:n,pos:t}})(),vs=[6,13,19].map(n=>({x:Vi[n][0]*1e3,z:Vi[n][1]*1e3,s:Ee.cpS[n]})),cn={x:vs[2].x+250,z:vs[2].z+120},rf=(()=>{let n=yc(77),t=[];for(let[e,i]of[[vs[0],9],[vs[1],8],[vs[2],7]])for(let s=0,r=0;s<i&&r<400;r++){let o=n()*6.283,a=300+n()*1e3,l=e.x+Math.cos(o)*a,c=e.z+Math.sin(o)*a,h=55+n()*95;_a(l,c).d<h*1.7+95||t.some(u=>Math.hypot(u.x-l,u.z-c)<(u.r+h)*1.7)||Math.hypot(l-cn.x,c-cn.z)<620||(t.push({x:l,z:c,r:h,h:170+n()*230}),s++)}return t})(),jn=ys?3072:4096,ec=Ne*2/jn,Xi=40960,mi=2048,S_=`
uniform sampler2D tField; uniform vec4 uButte[${rf.length}]; uniform vec4 uPad;
vec4 pf(vec2 p){ vec2 c = clamp(p, vec2(-${Ne-20}.0), vec2(${Ne-20}.0)); vec4 f = texF(tField, c/${Ne*2}.0 + 0.5); f.x += length(p - c); return f; }
// hard caprock over soft slopes: each layer is a bench followed by a cliff, at the same elevation everywhere
float strata(float b){
  float L[9]; L[0]=14.0; L[1]=78.0; L[2]=176.0; L[3]=262.0; L[4]=352.0; L[5]=452.0; L[6]=560.0; L[7]=690.0; L[8]=860.0;
  if (b <= L[0]) return b;
  for (int i = 0; i < 8; i++) if (b < L[i+1]) { float w = L[i+1]-L[i], t = (b-L[i])/w; float c = clamp((t-0.52)/0.40, 0.0, 1.0); c = c*c*(3.0-2.0*c); return L[i] + w*(0.24*min(t/0.55, 1.0) + 0.76*c); }
  return b; }
float river(vec4 f){ float nar = 1.0 - smoothstep(60.0, 150.0, f.z); float c = f.z*mix(0.45, 0.15, nar)*sin(f.y/560.0 + 0.6*sin(f.y/1700.0)); return abs(f.w - c) - mix(24.0, 30.0, nar); }
float H(vec2 p){
  vec4 f0 = pf(p);
  float k = smoothstep(0.55, 1.5, f0.x/f0.z);
  vec2 w = vec2(fbm(p*0.0021+3.0, 3), fbm(p*0.0021+17.0, 3))*170.0 + vec2(gn(p*0.012), gn(p*0.012+7.0))*16.0;
  vec4 f = pf(p + w*k);
  float nar = 1.0 - smoothstep(60.0, 150.0, f.z), e = f.x - f.z;
  e += (ridged(p*0.0031 + 2.0, 3) - 0.62)*mix(260.0, 120.0, nar)*smoothstep(-10.0, 90.0, e);
  // plateau with mesas
  float P = 440.0 + 90.0*fbm(p*0.00042, 3);
  float mz = fbm(p*0.00052 + 9.0, 4);
  P += 120.0*smoothstep(0.10, 0.17, mz) + 150.0*smoothstep(0.24, 0.30, mz);
  float far = smoothstep(9000.0, 26000.0, length(p)); P += far*(260.0*ridged(p*0.00017, 4) + 380.0*smoothstep(0.12, 0.3, fbm(p*0.00016 + 4.0, 4)));
  float run = mix(400.0, 215.0, nar);
  float b = 9.0 + 520.0*max(e, 0.0)/run;
  // side canyons cut back into the plateau
  float t = abs(gn(p*0.00062 + 31.0) + 0.16*gn(p*0.0031)), tf = 26.0 + 0.13*max(e, 0.0);
  float tr = tf + max(0.0, t*1500.0 - 34.0)*1.15; b = min(b, max(tr, 9.0));
  float t2 = abs(gn(p*0.0013 + 71.0) + 0.12*gn(p*0.006)); b = min(b, 70.0 + 0.42*max(e, 0.0) + max(0.0, t2*760.0 - 12.0)*1.3);
  // buttes
  for (int i = 0; i < ${rf.length}; i++) { vec4 q = uButte[i]; vec2 dq = p - q.xy; float r0 = length(dq); if (r0 > q.z*3.2) continue; float r = r0*(1.0 + 0.22*gn(p*0.012 + q.x) + 0.12*gn(p*0.035)); b = max(b, 9.0 + q.w*pow(clamp((q.z*2.3 - r)/(q.z*1.5), 0.0, 1.0), 1.25)); }
  float km = 60.0; { float hh = max(km - abs(b - P), 0.0)/km; b = min(b, P) - hh*hh*km*0.25; }
  float wob = 15.0*gn(p*0.0028 + 5.0) + 5.0*gn(p*0.013);
  float h = b > 14.0 ? max(strata(b + wob) - wob*0.6, 9.0) : b;
  float slopeW = smoothstep(14.0, 60.0, b);
  h += slopeW*(15.0*(ridged(p*0.019, 3) - 0.62) + 3.2*fbm(p*0.07, 3)) + (1.0 - slopeW)*(3.2*fbm(p*0.0045, 3) + 0.5*gn(p*0.06));
  { float pd = length(p - uPad.xy); h = mix(h, uPad.w, 1.0 - smoothstep(uPad.z*0.75, uPad.z, pd)); }
  // river: cut bank, bed below the water plane (y = 0)
  float rd = river(f0) + 5.0*gn(p*0.02);
  float inC = 1.0 - smoothstep(2.0, 60.0, f0.x - f0.z);
  h = mix(h, min(h, 1.2 + max(rd, 0.0)*0.42), inC);
  h = mix(h, min(h, -5.0), smoothstep(5.0, -10.0, rd)*inC);
  return h; }
`,vn={h:new Float32Array(jn*jn),far:new Float32Array(mi*mi),tex:null,farTex:null,bake:null,farBake:null,field:null},Hs={tHeight:{value:null},tFar:{value:null},tBake:{value:null},tFarBake:{value:null},tField:{value:null}};function ii(n,t){let e=vn.h,i=jn,s=(n+Ne)/ec-.5,r=(t+Ne)/ec-.5;(s<0||r<0||s>=jn-1||r>=jn-1)&&(e=vn.far,i=mi,s=at((n+Xi)/(Xi*2/mi)-.5,0,mi-1.001),r=at((t+Xi)/(Xi*2/mi)-.5,0,mi-1.001));let o=s|0,a=r|0,l=s-o,c=r-a,h=a*i+o;return(e[h]*(1-l)+e[h+1]*l)*(1-c)+(e[h+i]*(1-l)+e[h+i+1]*l)*c}function Ir(n,t,e=Et()){return e.set(ii(n-5,t)-ii(n+5,t),10,ii(n,t-5)-ii(n,t+5)).normalize()}var Ae=(n,t)=>Math.max(0,ii(n,t));function Dr(n,t,e=2){let i=Math.ceil(at(n.distanceTo(t)/40,6,90));for(let s=1;s<i;s++){let r=s/i;if(ii(yt(n.x,t.x,r),yt(n.z,t.z,r))>yt(n.y,t.y,r)+e)return!1}return!0}function w_(n,t,e){let i=1;for(let s=12;s<2600;s*=1.22){let r=ii(n+Yi.x*s,e+Yi.z*s),o=t+Yi.y*s;if(o>1e3)break;if(i=Math.min(i,14*(o-r)/s),i<=0)return 0}return at(i)}async function T_(){let t=Math.floor((Ee.n-1)/6)+1,e=new Float32Array(t*4);for(let p=0;p<t;p++){let _=Math.min(Ee.n-1,p*6);e.set([Ee.X[_],Ee.Z[_],_*Ai,Ee.W[_]],p*4)}let i=new fr(e,t,1,ci,Kn);i.needsUpdate=!0;let s=1024,r=new Fn(s,s,{type:Kn,magFilter:ma?zn:Pn,minFilter:ma?zn:Pn,depthBuffer:!1}),o=Pr({tSeg:{value:i}},`precision highp float; varying vec2 vUv; uniform sampler2D tSeg;
    void main(){ vec2 p = (vUv - 0.5)*${Ne*2}.0; float best = 1e12; vec4 o = vec4(0.0); vec4 a = texelFetch(tSeg, ivec2(0,0), 0);
      for (int i = 1; i < ${t}; i++) { vec4 b = texelFetch(tSeg, ivec2(i,0), 0); vec2 ab = b.xy - a.xy, ap = p - a.xy; float t = clamp(dot(ap, ab)/dot(ab, ab), 0.0, 1.0); vec2 q = ap - ab*t; float dd = dot(q, q);
        if (dd < best) { best = dd; vec2 u = normalize(ab); o = vec4(0.0, mix(a.z, b.z, t), mix(a.w, b.w, t), -ap.x*u.y + ap.y*u.x); } a = b; }
      o.x = sqrt(best); gl_FragColor = o; }`);await(async(p,_,x,v,A,S,C)=>{_.scissorTest=!0;let I=0,w=(x/v)**2;for(let b=0;b<x;b+=v)for(let T=0;T<x;T+=v)_.scissor.set(T,b,v,v),Ar(p,_),Ri.flush(),++I%4===0&&(Tr(A,yt(S,C,I/w)),await wr());_.scissorTest=!1})(o,r,s,256,"협곡 경로 계산",.05,.15),vn.field=r,Hs.tField.value=r.texture;let l=1024,c=new Fn(l,l,{type:Kn,depthBuffer:!1,magFilter:Pn,minFilter:Pn}),h={tField:{value:r.texture},uButte:{value:rf.map(p=>new We(p.x,p.z,p.r,p.h))},uPad:{value:new We(cn.x,cn.z,420,9)},uOrg:{value:new xt},uC:{value:ec}},u=Pr(h,`precision highp float; uniform vec2 uOrg; uniform float uC; ${Fo} ${S_} void main(){ vec2 p = uOrg + gl_FragCoord.xy*uC; gl_FragColor = vec4(H(p), 0.0, 0.0, 1.0); }`),d=new Float32Array(l*l*4),f=async(p,_,x,v,A,S,C)=>{h.uC.value=x;let I=0,w=(_/l)**2;for(let b=0;b<_;b+=l)for(let T=0;T<_;T+=l){h.uOrg.value.set(-v+T*x,-v+b*x),Ar(u,c),Se.readRenderTargetPixels(c,0,0,l,l,d);for(let U=0;U<l;U++)for(let N=0,k=U*l*4,q=(b+U)*_+T;N<l;N++,k+=4)p[q+N]=d[k];Tr(A,yt(S,C,++I/w)),await wr()}};await f(vn.h,jn,ec,Ne,"협곡 지형 생성",.15,.4),await f(vn.far,mi,Xi*2/mi,Xi,"먼 산맥 생성",.4,.45),c.dispose(),i.dispose();let g=p=>{let _=new Uint16Array(p.length);for(let x=0;x<p.length;x++)_[x]=yp.toHalfFloat(p[x]);return _},y=(p,_)=>{let x=new fr(ma?p:g(p),_,_,ua,ma?Kn:ki);return x.magFilter=x.minFilter=zn,x.needsUpdate=!0,x};vn.tex=Hs.tHeight.value=y(vn.h,jn),vn.farTex=Hs.tFar.value=y(vn.far,mi);let m=p=>new Fn(p,p,{depthBuffer:!1,generateMipmaps:!0,minFilter:zi,magFilter:zn,anisotropy:8});vn.bake=m(jn),vn.farBake=m(mi),Hs.tBake.value=vn.bake.texture,Hs.tFarBake.value=vn.farBake.texture}var Eo=null;async function n0(n=.5,t=.75){Eo||(Eo=Pr({tH:{value:null},tF:{value:vn.farTex},uHalf:{value:0},uC:{value:0},uSunDir:yn.uSunDir},`precision highp float; varying vec2 vUv; uniform sampler2D tH, tF; uniform float uHalf, uC; uniform vec3 uSunDir;
    float hh(vec2 p){ vec2 u = p/(2.0*uHalf)+0.5; if (any(lessThan(u, vec2(0.0))) || any(greaterThan(u, vec2(1.0)))) return texture2D(tF, clamp(p/${Xi*2}.0+0.5, 0.0, 1.0)).r; return texture2D(tH, u).r; }
    void main(){ vec2 p = (vUv-0.5)*2.0*uHalf; float h = hh(p);
      vec3 n = normalize(vec3(hh(p-vec2(uC,0))-hh(p+vec2(uC,0)), 2.0*uC, hh(p-vec2(0,uC))-hh(p+vec2(0,uC))));
      float vis = 1.0, t = uC*1.6; h = max(h, 0.0);
      for (int i = 0; i < 80; i++) { float y = h + 1.5 + uSunDir.y*t; if (y > 1150.0) break; vis = min(vis, 22.0*(y - hh(p + uSunDir.xz*t))/t); if (vis <= 0.0) break; t += uC*0.9 + t*0.045; }
      float ao = 0.0; for (int a = 0; a < 12; a++) { float an = float(a)*0.5236 + 0.2; vec2 dr = vec2(cos(an), sin(an)); float m = 0.0; float r = uC*2.5; for (int k = 0; k < 6; k++) { m = max(m, (hh(p + dr*r) - h)/r); r *= 2.1; } ao += 1.0 - m/sqrt(1.0+m*m); }
      gl_FragColor = vec4(n.xz*0.5+0.5, clamp(vis, 0.0, 1.0), ao/12.0); }`));for(let[e,i,s,r,o]of[[vn.bake,vn.tex,Ne,jn,512],[vn.farBake,vn.farTex,Xi,mi,1024]]){Eo.uniforms.tH.value=i,Eo.uniforms.uHalf.value=s,Eo.uniforms.uC.value=s*2/r,e.scissorTest=!0,e.texture.generateMipmaps=!1;let a=0;for(let l=0;l<r;l+=o)for(let c=0;c<r;c+=o)e.scissor.set(c,l,o,o),c+o>=r&&l+o>=r&&(e.texture.generateMipmaps=!0),Ar(Eo,e),Ri.flush(),++a%4===0&&(Tr("햇빛과 그림자 계산",yt(n,t,a/68)),await wr());e.scissorTest=!1}Se.setRenderTarget(null)}var nc=`
uniform highp sampler2D tHeight, tFar; uniform sampler2D tBake, tFarBake; uniform highp sampler2D tField;
float edgeW(vec2 p){ vec2 a = abs(p); return smoothstep(${Ne-500}.0, ${Ne-40}.0, max(a.x, a.y)); }
float hMap(vec2 p){ float w = edgeW(p); float a = w < 1.0 ? textureLod(tHeight, p/${Ne*2}.0+0.5, 0.0).r : 0.0; return w > 0.0 ? mix(a, textureLod(tFar, p/${Xi*2}.0+0.5, 0.0).r, w) : a; }
`,Mc=`
uniform sampler2D tCliff, tCliffN, tFace, tFaceN, tGround, tGroundN, tSand; uniform float uHQ;
uniform sampler2D uJetSh; uniform mat4 uJetShM;
vec3 lay(float y){ // sandstone column: colour depends only on elevation
  float a = vn(vec2(y*0.021, 3.5)), b = vn(vec2(y*0.075, 9.5)), c = vn(vec2(y*0.33, 1.5));
  vec3 red = vec3(0.42, 0.165, 0.085), org = vec3(0.53, 0.255, 0.125), crm = vec3(0.56, 0.39, 0.255), pur = vec3(0.29, 0.135, 0.105);
  vec3 col = mix(red, org, smoothstep(0.25, 0.75, a)); col = mix(col, crm, smoothstep(0.62, 0.82, b)*0.75); col = mix(col, pur, smoothstep(0.72, 0.9, 1.0-b)*0.6);
  col = mix(col, vec3(0.60, 0.45, 0.31), smoothstep(395.0, 440.0, y)*(1.0-smoothstep(470.0, 520.0, y))*0.55);
  return col*(0.82 + 0.36*c); }
float cloudSh(vec2 p){ return 1.0 - 0.55*smoothstep(0.08, 0.34, fbm(p*0.00033 + vec2(uTime*0.004, uTime*0.0015), 3)); }
float jetShadow(vec3 wp){ vec4 q = uJetShM*vec4(wp, 1.0); vec2 u = q.xy; if (any(lessThan(u, vec2(0.0))) || any(greaterThan(u, vec2(1.0))) || q.z < 0.0) return 1.0;
  float b = 0.004 + min(q.z, 1.0)*0.02, s = 0.0; for (int i = 0; i < 5; i++) for (int j = 0; j < 5; j++) s += texture2D(uJetSh, u + (vec2(float(i), float(j)) - 2.0)*b*0.5).r; return 1.0 - 0.9*s/25.0; }
void rock(vec3 wp, vec3 N, float moist, out vec3 alb, out vec3 n){
  float dist = length(wp - cameraPosition); float slope = 1.0 - N.y;
  float brk = vn(wp.xz*0.05)*0.5 + vn(wp.xz*0.17)*0.5;
  float cl = smoothstep(0.20, 0.42, slope + 0.10*(brk - 0.5));
  float yw = wp.y + 16.0*gn(wp.xz*0.0021) + 3.0*gn(wp.xz*0.017);
  vec3 L = lay(yw); n = N;
  vec3 cliff = vec3(0.0);
  float nearW = 1.0 - smoothstep(250.0, 900.0, dist), midW = 1.0 - smoothstep(1500.0, 5000.0, dist);
  if (cl > 0.01) {
    vec2 bw = pow(abs(N.xz), vec2(4.0)); bw /= bw.x + bw.y + 1e-4;
    vec2 uX = vec2(wp.z, wp.y), uZ = vec2(wp.x, wp.y); vec3 c1 = vec3(0.0), c2 = vec3(0.0); vec2 d1 = vec2(0.0), d2 = vec2(0.0);
    float fm = smoothstep(0.40, 0.62, vn(vec2(wp.x + wp.z, wp.y*0.4)*0.012 + 4.0));     // some walls split into vertical slabs
    vec3 a = texture2D(tCliff, uX/64.0).rgb*bw.x + texture2D(tCliff, uZ/64.0).rgb*bw.y;
    vec3 v = texture2D(tFace, uX/52.0).rgb*bw.x + texture2D(tFace, uZ/52.0).rgb*bw.y;
    float la = dot(a, vec3(0.333))/0.13, lv = dot(v, vec3(0.333))/0.26;
    float lum = mix(la, lv, fm*0.8);
    if (nearW > 0.0) { vec3 q = texture2D(tCliff, uX/13.0 + 0.37).rgb*bw.x + texture2D(tCliff, uZ/13.0 + 0.37).rgb*bw.y; lum *= mix(1.0, dot(q, vec3(0.333))/0.13, 0.6*nearW); }
    vec3 nx = texture2D(tCliffN, uX/64.0).xyz*2.0-1.0, nz = texture2D(tCliffN, uZ/64.0).xyz*2.0-1.0;
    vec3 fx = texture2D(tFaceN, uX/52.0).xyz*2.0-1.0, fz = texture2D(tFaceN, uZ/52.0).xyz*2.0-1.0;
    nx = mix(nx, fx, fm*0.8); nz = mix(nz, fz, fm*0.8);
    if (nearW > 0.0) { nx.xy += (texture2D(tCliffN, uX/13.0 + 0.37).xy*2.0-1.0)*0.8*nearW; nz.xy += (texture2D(tCliffN, uZ/13.0 + 0.37).xy*2.0-1.0)*0.8*nearW; }
    vec3 dn = vec3(0.0, nx.y, nx.x)*bw.x + vec3(nz.x, nz.y, 0.0)*bw.y;
    n = normalize(N + dn*1.15*cl*mix(0.45, 1.0, midW));
    cliff = L*clamp(mix(1.0, lum, 0.85), 0.25, 2.2);
    float along = wp.x*N.z - wp.z*N.x; // horizontal coordinate on the wall
    float streak = vn(vec2(along*0.09, wp.y*0.008))*0.6 + vn(vec2(along*0.31, wp.y*0.02))*0.4;
    cliff *= mix(vec3(1.0), vec3(0.52, 0.44, 0.42), smoothstep(0.55, 0.85, streak)*0.7);
    cliff = mix(cliff, cliff*vec3(1.25, 1.12, 0.98), smoothstep(0.62, 0.9, 1.0 - streak)*0.4);
  }
  vec3 g1 = texture2D(tGround, wp.xz/11.0).rgb, sd = texture2D(tSand, wp.xz/17.0).rgb;
  vec3 gm = texture2D(tGround, wp.xz/97.0 + 0.3).rgb;
  float sandy = smoothstep(0.42, 0.62, vn(wp.xz*0.011) + 0.25*(1.0 - smoothstep(0.02, 0.12, slope)) - 0.1);
  float lg = 0.92*mix(dot(gm, vec3(0.333))/0.16, dot(mix(g1, sd*0.55, sandy), vec3(0.333))/0.16, mix(0.35, 0.8, nearW));
  vec3 soil = mix(vec3(0.36, 0.19, 0.105), vec3(0.45, 0.275, 0.165), sandy); soil = mix(soil, L, 0.35);
  soil *= clamp(mix(1.0, lg, 0.9), 0.35, 1.9)*(0.85 + 0.3*vn(wp.xz*0.0037));
  // sage and dry grass read as mottling from far away
  float veg = smoothstep(0.50, 0.75, vn(wp.xz*0.23)*0.5 + vn(wp.xz*0.055)*0.5)*(1.0 - smoothstep(0.10, 0.30, slope));
  soil = mix(soil, vec3(0.205, 0.205, 0.115)*(0.7+0.6*brk), veg*0.55);
  soil = mix(soil, mix(vec3(0.085, 0.10, 0.038), vec3(0.20, 0.165, 0.075), smoothstep(0.25, 0.75, vn(wp.xz*0.031)*0.6 + brk*0.4))*(0.55 + 0.9*brk)*clamp(lg, 0.5, 1.5), moist*(0.55 + 0.45*smoothstep(0.3, 0.6, vn(wp.xz*0.013))));
  if (nearW > 0.0) { vec3 q = texture2D(tGroundN, wp.xz/11.0).xyz*2.0-1.0; n = normalize(n + vec3(q.x, 0.0, -q.y)*0.8*nearW*(1.0-cl)); }
  alb = mix(soil, cliff, cl);
}
`,Ma={tCliff:{value:null},tCliffN:{value:null},tFace:{value:null},tFaceN:{value:null},tGround:{value:null},tGroundN:{value:null},tSand:{value:null},uHQ:{value:1}},Sn={K:2.3,mesh:null,attr:null,count:0,max:900},vr=64;function A_(){Object.assign(Ma,{tCliff:{value:ei.cliff},tCliffN:{value:ei.cliff_nor},tFace:{value:ei.face},tFaceN:{value:ei.face_nor},tGround:{value:ei.ground},tGroundN:{value:ei.ground_nor},tSand:{value:ei.sand}});let n=new zs,t=[],e=[];for(let i=0;i<=vr;i++)for(let s=0;s<=vr;s++)t.push(s,0,i);for(let i=0;i<vr;i++)for(let s=0;s<vr;s++){let r=i*(vr+1)+s,o=r+1,a=r+vr+1,l=a+1;s+i&1?e.push(r,a,o,o,a,l):e.push(r,a,l,r,l,o)}n.setAttribute("position",new ae(t,3)),n.setIndex(e),Sn.attr=new ti(new Float32Array(Sn.max*3),3),Sn.attr.setUsage(Mo),n.setAttribute("aN",Sn.attr),Sn.mat=new je({uniforms:{...yn,...Hs,...Ma,uK:{value:Sn.K},uEyeXZ:{value:new xt}},vertexShader:`attribute vec3 aN; uniform float uK; uniform vec2 uEyeXZ; varying vec3 vW; ${nc}
      void main(){ float c = aN.z/${vr}.0; vec2 p = aN.xy + position.xz*c; float d = length(p - uEyeXZ);
        float m = clamp((d/(2.0*aN.z*uK) - 0.72)/0.25, 0.0, 1.0); p -= mod(position.xz, 2.0)*c*m;
        vW = vec3(p.x, hMap(p), p.y); gl_Position = projectionMatrix*viewMatrix*vec4(vW, 1.0); }`,fragmentShader:`precision highp float; varying vec3 vW; ${Fo} ${nc} ${Nr} ${Mc}
      void main(){ float w = edgeW(vW.xz); vec4 b = texture2D(tBake, vW.xz/${Ne*2}.0+0.5); if (w > 0.0) b = mix(b, texture2D(tFarBake, vW.xz/${Xi*2}.0+0.5), w);
        vec2 q = b.xy*2.0-1.0; vec3 N = vec3(q.x, sqrt(max(0.0025, 1.0-dot(q, q))), q.y);
        float moist = 0.0; if (vW.y < 34.0) { vec4 f = texF(tField, vW.xz/${Ne*2}.0+0.5); moist = (1.0 - smoothstep(3.0, 15.0 + 9.0*vn(vW.xz*0.02), vW.y))*smoothstep(0.9, 1.6, vW.y)*(1.0-smoothstep(60.0, 200.0, f.x - f.z))*0.85; }
        vec3 alb, n; rock(vW, normalize(N), moist, alb, n);
        if (vW.y < 2.2) alb *= mix(0.42, 1.0, smoothstep(-0.4, 2.2, vW.y));       // wet bank
        float ao = b.w*b.w*0.35 + b.w*0.65; float vis = b.z*cloudSh(vW.xz)*jetShadow(vW);
        gl_FragColor = vec4(applyFog(lit(alb, n, vis, ao, vW), vW), 1.0); }`}),Sn.mesh=new ft(n,Sn.mat),Sn.mesh.frustumCulled=!1,me.add(Sn.mesh)}var of=new hr,Dp=new Me,Uo=new Ei;function R_(n){let t=n.position.x,e=n.position.z,i=Sn.K,s=Sn.attr.array,r=0;n.updateMatrixWorld(),Dp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),of.setFromProjectionMatrix(Dp);let o=(a,l,c)=>{if(Uo.min.set(a,-8,l),Uo.max.set(a+c,c>5e3||Math.abs(a)>Ne-400||Math.abs(l)>Ne-400?1500:760,l+c),!of.intersectsBox(Uo))return;let h=Math.max(a-t,0,t-a-c),u=Math.max(l-e,0,e-l-c),d=Math.hypot(h,u);if(c>320&&d<c*i){let f=c/2;o(a,l,f),o(a+f,l,f),o(a,l+f,f),o(a+f,l+f,f);return}r<Sn.max&&(s[r*3]=a,s[r*3+1]=l,s[r*3+2]=c,r++)};for(let a=-2;a<2;a++)for(let l=-2;l<2;l++)o(a*20480,l*20480,20480);Sn.attr.needsUpdate=!0,Sn.mesh.geometry.instanceCount=r,Sn.count=r,Sn.mat.uniforms.uEyeXZ.value.set(t,e),Sn.mat.uniforms.uK.value=i}var ic,ga,i0=`uniform sampler2D tSky; uniform float uSkyRot, uSkyMul, uSkyTilt;
  vec3 skyTex(vec3 d){ float el = asin(clamp(d.y, -1.0, 1.0)); el = el - uSkyTilt*max(0.0, 1.0 - abs(el)/1.4); float v = (1.5707963 - el)/3.1415927*2048.0/1088.0; float u = atan(d.z, d.x)/6.2831853 + uSkyRot; vec3 c = textureGrad(tSky, vec2(u, 1.0 - v), vec2(0.0), vec2(0.0)).rgb; return pow(c, vec3(2.2))*4.0*uSkyMul; }
`,Ro={tSky:{value:null},uSkyRot:{value:0},uSkyMul:{value:1},uSkyTilt:{value:0}};function C_(){ic=new je({side:Cn,depthWrite:!1,uniforms:{...yn,...Ro,uEnv:{value:0}},vertexShader:"varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix*vec4(mat3(viewMatrix)*position, 1.0); gl_Position = p.xyww; }",fragmentShader:`precision highp float; varying vec3 vD; uniform float uEnv; ${Nr} ${i0}
      void main(){ vec3 d = normalize(vD); vec3 c = skyTex(d); float s = max(dot(d, uSunDir), 0.0);
        c = mix(hazeCol(d), c, smoothstep(-0.015, 0.13, d.y)*0.92 + 0.08*step(0.0, d.y));
        if (uEnv > 0.5) { c = mix(uBounce*1.1, c, smoothstep(-0.05, 0.22, d.y)); c += uSunCol*0.5*pow(s, 60.0); }
        else { c += uSunCol*(0.10*pow(s, 24.0) + 0.55*pow(s, 420.0)) + uSunCol*22.0*smoothstep(0.99996, 0.999985, s); }
        gl_FragColor = vec4(c, 1.0); }`}),ga=new ft(new Gn(1e3,48,24),ic),ga.frustumCulled=!1,ga.renderOrder=-10,me.add(ga)}var P_=new mo(Se),kl=null;function s0(n){let t=Ta[n],e=t.elev*Oe;Yi.set(Math.cos(e)*Math.cos(t.az),Math.sin(e),Math.cos(e)*Math.sin(t.az)),Ro.tSky.value=ei[t.key],Ro.uSkyRot.value=t.u-t.az/(Math.PI*2),Ro.uSkyMul.value=t.skyMul,Ro.uSkyTilt.value=(t.elev-(t.realElev??t.elev))*Oe*1.19,yn.uSunCol.value.set(...t.sun).multiplyScalar(t.sunI),yn.uAmb.value.set(...t.amb).multiplyScalar(t.ambI),yn.uBounce.value.set(...t.bounce).multiplyScalar(t.sunI*.22),yn.uHaze.value.set(...t.haze),yn.uHazeSun.value.set(...t.hazeSun),yn.uFog.value=t.fog,qn.color.setRGB(...t.sun),qn.intensity=t.sunI*Math.PI,va.color.setRGB(...t.amb).lerp(new Xt(.5,.45,.4),.6),va.groundColor.setRGB(...t.bounce),va.intensity=1.1,me.fog.color.setRGB(...t.haze),me.fog.density=t.fog*.9;let i=new go,s=new ft(ga.geometry,ic.clone());s.material.uniforms={...ic.uniforms,uEnv:{value:1}},i.add(s),kl&&kl.dispose();let r=Se.autoClear;Se.autoClear=!0,kl=P_.fromScene(i,0,.1,5e3),Se.autoClear=r,me.environment=kl.texture,me.environmentIntensity=.7,ba.time=n,ba.S=t}var ba={time:null,S:Ta.day},Hl;function I_(){let n=new je({transparent:!0,depthWrite:!1,uniforms:{...yn,...Hs,...Ro,...Ma},vertexShader:"varying vec3 vW; void main(){ vW = vec3(position.x, 0.0, position.z); gl_Position = projectionMatrix*viewMatrix*vec4(vW, 1.0); }",fragmentShader:`precision highp float; varying vec3 vW; ${Fo} ${nc} ${Nr} ${i0} ${Mc}
      void main(){ float h = hMap(vW.xz); if (h > 0.6) discard; float depth = max(0.0, -h); float dist = length(vW - cameraPosition);
        vec4 f = texF(tField, vW.xz/${Ne*2}.0+0.5); vec4 bk = texture2D(tBake, vW.xz/${Ne*2}.0+0.5);
        vec2 p = vW.xz; float t = uTime; float fade = 1.0/(1.0 + dist*0.004);
        vec2 g = vec2(gn(p*0.09 + t*0.35), gn(p*0.09 + 9.0 - t*0.3))*0.045 + vec2(gn(p*0.42 + t*0.9), gn(p*0.42 + 5.0 + t*0.8))*0.07*fade + vec2(gn(p*1.7 - t*1.6), gn(p*1.7 + 3.0 + t*1.7))*0.07*fade*fade;
        vec3 n = normalize(vec3(g.x, 1.0, g.y)); vec3 V = normalize(cameraPosition - vW); vec3 R = reflect(-V, n); R.y = abs(R.y) + 0.004; R = normalize(R);
        float fr = 0.03 + 0.97*pow(1.0 - max(dot(n, V), 0.0), 5.0);
        vec3 rc = skyTex(R); float s = 6.0; vec3 hp; bool hit = false;
        for (int i = 0; i < 26; i++) { hp = vW + R*s; if (hp.y > 760.0) break; if (hMap(hp.xz) > hp.y) { hit = true; break; } s *= 1.24; }
        if (hit) { vec4 hb = texture2D(tBake, hp.xz/${Ne*2}.0+0.5); vec2 q = hb.xy*2.0-1.0; vec3 N = vec3(q.x, sqrt(max(0.0025, 1.0-dot(q,q))), q.y); vec3 a = mix(vec3(0.5,0.31,0.2), lay(hp.y), smoothstep(0.2, 0.45, 1.0-N.y)); rc = applyFog(lit(a, N, hb.z, hb.w, hp), hp); }
        float vis = bk.z*cloudSh(p);
        vec3 body = mix(vec3(0.16, 0.115, 0.06), vec3(0.035, 0.075, 0.06), smoothstep(0.3, 3.5, depth)); body *= uSunCol*0.32*vis*max(uSunDir.y,0.25) + uAmb*0.8*bk.w;
        vec3 c = mix(body, rc, fr) + uSunCol*vis*pow(max(dot(R, uSunDir), 0.0), 700.0)*14.0;
        float nar = 1.0 - smoothstep(60.0, 150.0, f.z); float rap = smoothstep(0.30, 0.62, vn(vec2(f.y*0.004, 2.0)))*nar;
        float foam = smoothstep(0.55, 0.0, depth + 0.35*gn(p*0.5 + t))*0.5 + rap*smoothstep(0.50, 0.85, vn(vec2(f.y*0.05 - t*0.7, f.w*0.22))*0.55 + vn(vec2(f.y*0.33 - t*2.6, f.w*0.9))*0.45)*0.7;
        c = mix(c, vec3(0.80, 0.78, 0.74)*(uSunCol*0.36*vis + uAmb*bk.w), clamp(foam*(0.15 + 0.6*vn(p*1.3 - t) + 0.7*vn(p*4.1 + t*1.3)), 0.0, 0.9)); c *= mix(1.0, jetShadow(vW), 0.6);
        gl_FragColor = vec4(applyFog(c, vW), clamp(smoothstep(0.0, 0.7, depth) + foam*0.6, 0.0, 1.0)); }`}),t=new ui(Ne*2,Ne*2,1,1);t.rotateX(-Math.PI/2),Hl=new ft(t,n),Hl.frustumCulled=!1,Hl.renderOrder=1,me.add(Hl)}var r0=[];function Lp(n){let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d"),i=yc(n==="leaf"?5:9);if(n==="shrub"){for(let r=0;r<420;r++){let o=(i()-.5)*2.5,a=70+i()*150,l=128+(i()-.5)*40,c=95+i()*120;e.strokeStyle=`rgb(${c},${c*.98},${c*.82})`,e.lineWidth=1.4+i()*1.6,e.beginPath(),e.moveTo(l,254),e.quadraticCurveTo(l+Math.sin(o)*a*.4,254-Math.cos(o)*a*.7,l+Math.sin(o)*a,254-Math.cos(o)*a),e.stroke()}for(let r=0;r<900;r++){let o=(i()-.5)*2.7,a=70+i()*150,l=110+i()*145;e.fillStyle=`rgb(${l},${l},${l*.86})`,e.beginPath(),e.ellipse(128+Math.sin(o)*a,254-Math.cos(o)*a,2+i()*4,1.5+i()*2.4,i()*6,0,7),e.fill()}}else for(let r=0;r<2300;r++){let o=i()*6.283,a=Math.pow(i(),.62)*122*(.72+.28*Math.sin(o*5+2*Math.sin(o*3))),l=128+Math.cos(o)*a,c=128+Math.sin(o)*a*.85,h=at(150-(c-128)*.7+(i()-.5)*110,40,255);e.fillStyle=`rgb(${h},${h},${h*.9})`,e.beginPath(),e.ellipse(l,c,2+i()*3.4,1.4+i()*2,i()*6,0,7),e.fill()}let s=new Bi(t);return s.anisotropy=4,s.colorSpace=dn,s}function Zu({geo:n,cell:t,n:e,kind:i,tex:s,size:r}){let o=new zs;o.index=n.index;for(let g in n.attributes)o.setAttribute(g,n.attributes[g]);let a=new Float32Array(e*e*2),l=0;for(let g=0;g<e;g++)for(let y=0;y<e;y++)a[l++]=y-e/2,a[l++]=g-e/2;let c=10,h=[];for(let g=0;g<e;g+=c)for(let y=0;y<e;y+=c){let m=[];for(let p=g;p<Math.min(e,g+c);p++)for(let _=y;_<Math.min(e,y+c);_++)m.push(_-e/2,p-e/2);h.push({a:new Float32Array(m),x0:y-e/2,z0:g-e/2,x1:Math.min(e,y+c)-e/2,z1:Math.min(e,g+c)-e/2})}let u=new ti(a,2);u.setUsage(Mo),o.setAttribute("aId",u),o.instanceCount=e*e;let d=new je({side:i==="rock"?Oi:ke,alphaToCoverage:i!=="rock",uniforms:{...yn,...Hs,...Ma,tCard:{value:s||null},uCell:{value:t},uEye:{value:Et()},uFwd:{value:new xt},uR:{value:t*e/2}},vertexShader:`precision highp float; attribute vec2 aId; ${i==="rock"?"":"attribute float aKind;"} uniform float uCell, uR; uniform vec3 uEye; uniform vec2 uFwd; varying vec3 vW, vN, vTint; varying vec2 vUv; varying float vVis, vAo, vK; ${Fo} ${nc}
      void main(){ vec2 id = floor(uEye.xz/uCell) + aId; vec2 r = h22(id), r2 = h22(id + 71.7); vec2 p = (id + r)*uCell; vec2 dl = p - uEye.xz; float D = length(dl);
        gl_Position = vec4(3.0, 3.0, 3.0, 1.0); vW = vec3(0.0); vN = vec3(0.0,1.0,0.0); vUv = vec2(0.0); vVis = vAo = vK = 0.0; vTint = vec3(1.0);
        if (D > uR*0.98 || (D > 60.0 && dot(dl/D, uFwd) < 0.1*length(uFwd))) return;
        float h = hMap(p); if (h < 1.4) return;
        vec4 b = textureLod(tBake, p/${Ne*2}.0+0.5, 1.0); vec2 q = b.xy*2.0-1.0; float ny = sqrt(max(0.0, 1.0-dot(q,q))); vec4 f = textureLod(tField, p/${Ne*2}.0+0.5, 0.0);
        float edge = 1.0 - smoothstep(0.72, 0.98, D/uR); float S = 0.0;
        ${i==="shrub"?"float wet = 1.0 - smoothstep(5.0, 16.0, h); float cl = smoothstep(0.30, 0.78, 0.6*vn(p*0.016) + 0.4*vn(p*0.055 + 9.0)); float den = (0.10 + 0.95*cl)*(0.55 + 0.45*wet); if (r2.x > den || ny < 0.80) return; S = (0.32 + 0.55*r2.y + 1.5*pow(r2.y, 7.0))*(1.0 + 0.7*wet)*(0.7 + 0.5*cl); vTint = mix(mix(vec3(0.36,0.34,0.21), vec3(0.50,0.36,0.19), r.y), mix(vec3(0.17,0.21,0.075), vec3(0.36,0.31,0.13), r.x), wet*(0.4 + 0.6*r2.y));":""}
        ${i==="tree"?"float wet = (1.0 - smoothstep(6.0, 18.0, h))*smoothstep(2.0, 3.0, h); float rim = smoothstep(330.0, 420.0, h)*0.10 + 0.03; float den = max(wet*0.75*smoothstep(0.35, 0.6, vn(p*0.012)), rim); if (r2.x > den || ny < 0.86) return; if (f.x < 26.0 && wet > 0.1) return; S = mix(0.55 + 0.35*r2.y, 0.9 + 0.75*r2.y, wet); vTint = mix(vec3(0.11,0.13,0.065), mix(vec3(0.13,0.17,0.055), vec3(0.32,0.22,0.05), step(0.84, r.y)), wet)*(0.75 + 0.5*r2.x);":""}
        ${i==="rock"?"float tal = smoothstep(0.97, 0.80, ny)*smoothstep(0.55, 0.72, ny); if (r2.x > 0.10 + 0.6*tal) return; S = 0.5 + 5.5*pow(r2.y, 5.0) + 1.3*tal*r.x;":""}
        S *= edge; if (S < 0.02) return;
        float a = r.x*6.2831; mat2 R = mat2(cos(a), -sin(a), sin(a), cos(a)); vec3 o = position; vec3 nn = normal;
        ${i==="rock"?"o *= vec3(1.0 + 0.5*r.y, 0.65 + 0.35*r.x, 1.0); nn /= vec3(1.0 + 0.5*r.y, 0.65 + 0.35*r.x, 1.0); o.y -= 0.12;":""}
        o.xz = R*o.xz; nn.xz = R*nn.xz; o *= S;
        ${i!=="rock"?"vK = aKind; o.xz += vec2(sin(uTime*1.7 + p.x), cos(uTime*1.4 + p.y))*0.02*o.y;":""}
        vW = vec3(p.x, h - 0.06, p.y) + o; vN = normalize(nn); vUv = uv; vVis = b.z; vAo = b.w; gl_Position = projectionMatrix*viewMatrix*vec4(vW, 1.0); }`.replace("precision highp float;","uniform float uTime;"),fragmentShader:`precision highp float; varying vec3 vW, vN, vTint; varying vec2 vUv; varying float vVis, vAo, vK; uniform sampler2D tCard; ${Fo} ${Nr} ${i==="rock"?Mc:""}
      void main(){ ${i==="rock"?"vec3 alb, n; vec3 N = normalize(vN); rock(vW, normalize(vec3(N.x, N.y*0.35, N.z)), 0.0, alb, n); gl_FragColor = vec4(applyFog(lit(alb, normalize(N + n*0.6), vVis, vAo*(0.6 + 0.4*N.y), vW), vW), 1.0);":`vec4 t = texture2D(tCard, vUv); if (vK > 0.5) t = vec4(0.45, 0.36, 0.28, 1.0); ${i==="shrub"?"t.a *= smoothstep(1.0, 0.62, length((vUv - vec2(0.5, 0.08))*vec2(2.0, 1.12)));":"t.a *= smoothstep(1.02, 0.7, length(vUv - 0.5)*2.0) + step(0.5, vK);"} float a = (t.a - 0.42)/max(fwidth(t.a), 0.001) + 0.5; if (a < 0.05) discard;
        vec3 N = normalize(vN); vec3 alb = (vK > 0.5 ? t.rgb*0.4 : vTint*(0.18 + 1.5*t.r*t.r)); float back = pow(max(dot(normalize(vW - cameraPosition), uSunDir), 0.0), 3.0);
        vec3 c = lit(alb, N, vVis, vAo, vW) + alb*uSunCol*vVis*(0.10 + 0.6*back) + alb*(uAmb*0.5 + uBounce*0.5); gl_FragColor = vec4(applyFog(c, vW), clamp(a, 0.0, 1.0)); `}
      }`}),f=new ft(o,d);return f.frustumCulled=!1,me.add(f),r0.push({mesh:f,m:d,g:o,ids:u,blocks:h,cell:t,R:t*e/2}),f}function D_(){let n=(a,l,c,h,u,d,f=0,g=.75,y=null)=>{let m=new ui(a,l);m.rotateX(f),m.rotateY(d);let p=m.attributes.normal;m.translate(c,h,u);let _=m.attributes.position;for(let x=0;x<4;x++){let v=Et(_.getX(x),(_.getY(x)-h)*.6,_.getZ(x)).normalize();v.y+=g,v.normalize(),p.setXYZ(x,v.x,v.y,v.z)}return m.setAttribute("aKind",new ae([0,0,0,0],1)),m},t=Hi([0,1.05,2.1].map(a=>n(1.7,1.15,0,.5,0,a))),e=yc(31),i=[];for(let a=0;a<26;a++){let l=a*2.4,c=a/25*1.9-.75,h=Math.cos(c*.8)*(1.5+1.1*e());i.push(n(2.5+e()*1.4,2.1+e()*1.1,Math.cos(l)*h,5.3+c*2.5,Math.sin(l)*h,e()*6.28,(e()-.5)*1.4,.35))}let s=new on(.16,.34,5,6,1,!0);s.translate(0,2.4,0),s.setAttribute("aKind",new ae(new Array(s.attributes.position.count).fill(1),1)),i.push(s);let r=Hi(i),o=new Pl(1,2);{let a=o.attributes.position,l=Et(),c=(u,d,f)=>{let g=Math.sin(u*12.7+d*31.1+f*7.3)*43.5;return g-Math.floor(g)},h=[...Array(9)].map((u,d)=>({n:Et(c(d,1,2)-.5,c(d,3,4)-.5,c(d,5,6)-.5).normalize(),d:.62+.22*c(d,7,8)}));for(let u=0;u<a.count;u++){l.fromBufferAttribute(a,u);for(let d of h){let f=l.dot(d.n);f>d.d&&l.addScaledVector(d.n,d.d-f)}a.setXYZ(u,l.x,l.y,l.z)}o.computeVertexNormals()}Zu({geo:t,cell:4.6,n:170,kind:"shrub",tex:Lp("shrub")}),Zu({geo:r,cell:17,n:150,kind:"tree",tex:Lp("leaf")}),Zu({geo:o,cell:13,n:84,kind:"rock"})}var So=Et();function L_(n){n.getWorldDirection(So);let t=Math.hypot(So.x,So.z)||1;for(let e of r0)e.m.uniforms.uEye.value.copy(n.position),e.m.uniforms.uFwd.value.set(So.x/t,So.z/t),Math.abs(So.y)>.75&&e.m.uniforms.uFwd.value.set(0,0),U_(e,n)}function U_(n,t){let e=n.R*Ln.far,i=n.cell,s=t.position.x,r=t.position.z,o=Math.floor(s/i),a=Math.floor(r/i),l=n.ids.array,c=0;n.m.uniforms.uR.value=e;for(let h of n.blocks){let u=(o+h.x0)*i,d=(a+h.z0)*i,f=(o+h.x1)*i,g=(a+h.z1)*i,y=Math.max(u-s,0,s-f),m=Math.max(d-r,0,r-g);y*y+m*m>e*e||(Uo.min.set(u-14,-10,d-14),Uo.max.set(f+14,1e3,g+14),of.intersectsBox(Uo)&&(l.set(h.a,c),c+=h.a.length))}n.g.instanceCount=c/2,n.mesh.visible=c>0,n.ids.clearUpdateRanges(),n.ids.addUpdateRange(0,c),n.ids.needsUpdate=!0}var ce={w:0,h:0,scale:1,mips:[],blur:0,dmg:0,gloc:0,fade:0,haze:new We(0,0,0,0),slow:0,sat:1},Vl=Pr({t:{value:null},px:{value:new xt},uFirst:{value:0}},`varying vec2 vUv; uniform sampler2D t; uniform vec2 px; uniform float uFirst;
  vec3 s(vec2 o){ vec3 c = texture2D(t, vUv + o*px).rgb; if (uFirst > 0.5) { c = min(c, vec3(24.0)); float l = max(c.r, max(c.g, c.b)); c *= 0.05 + smoothstep(1.1, 2.6, l); } return c; }
  void main(){ gl_FragColor = vec4(s(vec2(0.0))*0.25 + (s(vec2(-1,-1)) + s(vec2(1,-1)) + s(vec2(-1,1)) + s(vec2(1,1)))*0.125 + (s(vec2(-2,0)) + s(vec2(2,0)) + s(vec2(0,2)) + s(vec2(0,-2)))*0.0625, 1.0); }`),Gl=Pr({t:{value:null},px:{value:new xt},k:{value:1}},`varying vec2 vUv; uniform sampler2D t; uniform vec2 px; uniform float k;
  void main(){ vec3 c = texture2D(t, vUv).rgb*4.0; c += (texture2D(t, vUv+vec2(px.x,0)).rgb + texture2D(t, vUv-vec2(px.x,0)).rgb + texture2D(t, vUv+vec2(0,px.y)).rgb + texture2D(t, vUv-vec2(0,px.y)).rgb)*2.0;
  c += texture2D(t, vUv+px).rgb + texture2D(t, vUv-px).rgb + texture2D(t, vUv+vec2(px.x,-px.y)).rgb + texture2D(t, vUv+vec2(-px.x,px.y)).rgb; gl_FragColor = vec4(c/16.0*k, 1.0); }`,{blending:hi,transparent:!0}),Ku=Pr({t:{value:null},uSun:{value:new F}},`varying vec2 vUv; uniform sampler2D t; uniform vec3 uSun; float h(vec2 p){ return fract(sin(dot(p, vec2(12.9, 78.2)))*43758.5); }
  void main(){ vec2 d = (uSun.xy - vUv)*0.9/36.0; vec2 p = vUv + d*h(gl_FragCoord.xy); vec3 a = vec3(0.0); float w = 1.0; for (int i = 0; i < 36; i++) { vec2 q = clamp(p, 0.001, 0.999); vec3 c = min(texture2D(t, q).rgb, vec3(6.0)); a += c*smoothstep(0.55, 2.0, max(c.r, c.g))*w*smoothstep(0.55, 0.0, length((q - uSun.xy)*vec2(1.6, 1.0))); w *= 0.955; p += d; } gl_FragColor = vec4(a/36.0*uSun.z, 1.0); }`),Up=Pr({t:{value:null},tB:{value:null},tR:{value:null},uExp:{value:1},uBlur:{value:0},uVP:{value:new xt(.5,.5)},uDmg:{value:0},uG:{value:0},uFade:{value:0},uHz:{value:ce.haze},uTime:yn.uTime,uAsp:{value:1},uWarm:{value:0},uSat:{value:1},uSunS:{value:new F}},`varying vec2 vUv;
  uniform sampler2D t, tB, tR; uniform float uExp, uBlur, uDmg, uG, uFade, uTime, uAsp, uWarm, uSat; uniform vec2 uVP; uniform vec4 uHz; uniform vec3 uSunS;
  float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233)))*43758.5453); }
  float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
  vec3 tone(vec3 x){ // Hable-style shoulder on a per-channel filmic curve, with a little channel crosstalk so bright fire goes white
    float m = max(x.r, max(x.g, x.b)); x = mix(x, vec3(m), smoothstep(1.2, 9.0, m)*0.55);
    x *= 0.92; return clamp((x*(2.51*x + 0.03))/(x*(2.43*x + 0.59) + 0.14), 0.0, 1.0); }
  void main(){
    vec2 uv = vUv; 
    if (uHz.w > 0.0) { vec2 d = (uv - uHz.xy)*vec2(uAsp, 1.0); float k = smoothstep(uHz.z, uHz.z*0.15, length(d))*uHz.w; vec2 q = vUv*vec2(uAsp, 1.0)*95.0; uv += (vec2(n2(q + vec2(0.0, uTime*9.0)), n2(q + vec2(7.0, -uTime*8.0))) - 0.5)*0.007*k; }
    vec2 dir = uv - uVP; float r = length(dir*vec2(uAsp, 1.0)); float amt = uBlur*smoothstep(0.22, 0.95, r); vec3 c;
    if (amt > 0.0005) { float j = h(gl_FragCoord.xy + fract(uTime)*61.0); c = vec3(0.0); for (int i = 0; i < 9; i++) { float f = (float(i) + j)/9.0; c += min(texture2D(t, uv - dir*amt*f).rgb, vec3(30.0)); } c /= 9.0; }
    else c = texture2D(t, uv).rgb;
    float ca = amt > 0.0005 ? 0.0 : 0.0012*smoothstep(0.35, 1.0, r) + uDmg*0.004; if (ca > 0.0) { c.r = mix(c.r, texture2D(t, uv - dir*ca*2.0).r, 0.7); c.b = mix(c.b, texture2D(t, uv + dir*ca*2.0).b, 0.7); }
    c += texture2D(tB, uv).rgb*0.055 + texture2D(tR, uv).rgb*vec3(0.17, 0.145, 0.125);
    if (uSunS.z > 0.0) { vec2 s = uSunS.xy - 0.5, p = vUv - 0.5; vec3 fl = vec3(0.0); // lens ghosts
      for (int i = 0; i < 4; i++) { float f = -0.35 - float(i)*0.38; float d = length((p - s*f)*vec2(uAsp, 1.0)); float R = 0.035 + 0.035*float(i); fl += smoothstep(R, R*0.82, d)*mix(vec3(0.5,0.8,0.6), vec3(0.9,0.5,0.35), float(i)/3.0)*0.012; } c += fl*uSunS.z; }
    c *= uExp; c = tone(c);
    float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
    c = mix(vec3(l), c, 1.10*uSat); c = mix(c, c*c*(3.0-2.0*c), 0.28);
    c *= mix(vec3(0.985, 1.0, 1.03), vec3(1.03, 1.0, 0.955), smoothstep(0.1, 0.75, l)); c = mix(c, c*vec3(1.05, 0.99, 0.93), uWarm*0.5);
    float vg = smoothstep(1.25, 0.35, r); c *= mix(0.74, 1.0, vg);
    c *= 1.0 - uG*smoothstep(0.75 - 0.5*uG, 1.05 - 0.35*uG, r)*0.95; c = mix(c, vec3(dot(c, vec3(0.333))), uG*0.6);
    c = mix(c, vec3(0.55, 0.03, 0.01), uDmg*smoothstep(0.35, 1.05, r)*0.75);
    c = pow(max(c, 0.0), vec3(1.0/2.2)); c += (h(gl_FragCoord.xy + fract(uTime*7.13)*100.0) - 0.5)*0.022; c *= 1.0 - uFade;
    gl_FragColor = vec4(c, 1.0); }`),Ys=null,Bs={w:innerWidth,h:innerHeight};function sc(n){Bs.w=zo.clientWidth||innerWidth,Bs.h=zo.clientHeight||innerHeight;let t=Math.min(window.devicePixelRatio||1,Ln.dpr),e=Math.max(ys?240:320,Math.round(Bs.w*t*ce.scale)),i=Math.max(180,Math.round(Bs.h*t*ce.scale));if(!n&&e===ce.w&&i===ce.h)return;ce.w=e,ce.h=i,Se.setSize(e,i,!1),Dt.aspect=Bs.w/Bs.h,Dt.updateProjectionMatrix(),Ys?.dispose(),ce.mips.forEach(o=>o.dispose()),ce.rays?.dispose(),Ys=new Fn(e,i,{type:ki,samples:Ln.msaa,depthBuffer:!0}),ce.mips=[];let s=e>>1,r=i>>1;for(let o=0;o<(Ln.mips||6)&&r>8;o++)ce.mips.push(new Fn(s,r,{type:ki,depthBuffer:!1})),s>>=1,r>>=1;ce.rays=new Fn(e>>2,i>>2,{type:ki,depthBuffer:!1})}var yr=Et(),Ju=Et();function N_(){let n=ce.mips,t=Ys;n.forEach((o,a)=>{Vl.uniforms.t.value=t.texture,Vl.uniforms.px.value.set(1/t.width,1/t.height),Vl.uniforms.uFirst.value=a?0:1,Ar(Vl,o),t=o});for(let o=n.length-1;o>0;o--)Gl.uniforms.t.value=n[o].texture,Gl.uniforms.px.value.set(1/n[o].width,1/n[o].height),Gl.uniforms.k.value=.95,Ar(Gl,n[o-1]);Dt.getWorldDirection(Ju);let e=Ju.dot(Yi),i=0;e>.1&&Ln.rays!==!1&&(yr.copy(Dt.position).addScaledVector(Yi,5e3).project(Dt),i=Ue(.25,.8,e)*(1-Ue(1.1,1.9,Math.max(Math.abs(yr.x),Math.abs(yr.y))))),Ln.rays===!1&&(ce.blur=0),Ku.uniforms.t.value=Ys.texture,Ku.uniforms.uSun.value.set(yr.x*.5+.5,yr.y*.5+.5,i*2.2),i>.001?Ar(Ku,ce.rays):(Se.setRenderTarget(ce.rays),Se.setClearColor(0,1),Se.clear());let s=i>0&&Dr(Dt.position,Ju.copy(Dt.position).addScaledVector(Yi,1800))?1:0;ce.sunVis=Re(ce.sunVis||0,s,12,.016);let r=Up.uniforms;r.t.value=Ys.texture,r.tB.value=n[0].texture,r.tR.value=ce.rays.texture,r.uExp.value=ba.S.exp,r.uBlur.value=ce.blur,r.uDmg.value=ce.dmg,r.uG.value=ce.gloc,r.uFade.value=ce.fade,r.uAsp.value=Dt.aspect,r.uWarm.value=ba.S.warm,r.uSat.value=ce.sat,r.uSunS.value.set(yr.x*.5+.5,yr.y*.5+.5,i*ce.sunVis),Ar(Up,null)}var o0=new Fn(256,256,{depthBuffer:!1}),_r=new ur(-16,16,16,-16,1,200),a0=new Xe({color:16777215,fog:!1,side:ke});_r.layers.set(4);yn.uJetSh.value=o0.texture;var z_=new Me().set(.5,0,0,.5,0,.5,0,.5,0,0,.001,0,0,0,0,1);function F_(){_r.position.copy(Zt.position).addScaledVector(Yi,60),_r.up.set(0,1,0),_r.lookAt(Zt.position),_r.updateMatrixWorld();let n=_r.matrixWorldInverse,t=new Me().makeScale(1/16,1/16,-1).multiply(n),e=t.elements;e[14]-=60,yn.uJetShM.value.copy(z_).multiply(t),me.overrideMaterial=a0;let i=me.background,s=Se.shadowMap.autoUpdate;Se.shadowMap.autoUpdate=!1,Se.setRenderTarget(o0),Se.setClearColor(0,1),Se.clear(),Zt.visible&&Se.render(me,_r),me.overrideMaterial=null,Se.shadowMap.autoUpdate=s}var Ln={dpr:1.25,msaa:4},Zt=new ne;me.add(Zt);var l0={value:new Me},$t=n=>9.15-n;function fa(n,t,e={}){let i=new Ns({color:16777215,roughness:.6,metalness:.12,clearcoat:.12,clearcoatRoughness:.55,...e});return i.onBeforeCompile=s=>{s.uniforms.uJetInv=l0,s.uniforms.uSunVis=sf,s.uniforms.uTop={value:new Xt(n)},s.uniforms.uBot={value:new Xt(t)},s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 uJetInv; varying vec3 vOP; varying vec3 vON;`).replace("#include <begin_vertex>",`#include <begin_vertex>
mat4 jm = uJetInv * modelMatrix; vOP = (jm * vec4(transformed,1.0)).xyz; vON = normalize(mat3(jm) * objectNormal);`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uTop; uniform vec3 uBot; uniform float uSunVis; varying vec3 vOP; varying vec3 vON;
float jh(vec3 p){ p = fract(p*0.3183099 + 0.1); p *= 17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float jn(vec3 x){ vec3 i = floor(x), f = fract(x); f = f*f*(3.0-2.0*f);
  return mix(mix(mix(jh(i), jh(i+vec3(1,0,0)), f.x), mix(jh(i+vec3(0,1,0)), jh(i+vec3(1,1,0)), f.x), f.y),
             mix(mix(jh(i+vec3(0,0,1)), jh(i+vec3(1,0,1)), f.x), mix(jh(i+vec3(0,1,1)), jh(i+vec3(1,1,1)), f.x), f.y), f.z); }
float pline(float v, float s){ float d = abs(fract(v/s + 0.5) - 0.5)*s; float w = fwidth(v)*0.7 + 0.003; return 1.0 - smoothstep(w*0.5, w*1.5, d); }
float lineAt(float v, float c){ float w = fwidth(v)*0.8 + 0.004; return 1.0 - smoothstep(w*0.5, w*1.5, abs(v - c)); }`).replace("#include <color_fragment>",`#include <color_fragment>
{
  vec3 n = normalize(vON);
  // two-tone low-vis grey: darker on top, lighter underneath, soft countershading on the sides
  vec3 c = mix(uBot, uTop, smoothstep(-0.35, 0.45, n.y));
  float w = jn(vOP*1.7)*0.6 + jn(vOP*6.0)*0.4;
  c *= 0.95 + 0.08*w;
  // touch-up patches in a slightly different grey
  float patchN = jn(vOP*0.8 + 3.0);
  c = mix(c, c*vec3(0.92,0.95,1.0), smoothstep(0.73, 0.76, patchN)*0.7);
  // exhaust staining on the aft fuselage and around the nozzles
  float aft = 1.0 - smoothstep(-7.75, -4.9, vOP.x);
  c *= 1.0 - 0.26*aft*(0.55 + 0.45*jn(vOP*vec3(0.8, 4.0, 4.0)));
  c = mix(c, c*vec3(1.02, 0.98, 0.93), aft*0.4);
  // panel lines: frame stations, longerons, wing fold, gear doors and access panels underneath
  float pl = pline(vOP.x + 0.08*sin(vOP.z*2.0), 1.2) * step(abs(n.x), 0.8) * 0.8;
  pl = max(pl, pline(vOP.z + vOP.y*0.4, 0.9) * step(abs(n.z), 0.75) * 0.45);
  pl = max(pl, lineAt(abs(vOP.z), 4.72) * step(abs(vOP.y), 0.5) * step(2.0, abs(vOP.z)));
  float under = step(n.y, -0.55);
  float doorM = (lineAt(abs(vOP.z), 0.34) + lineAt(abs(vOP.z), 0.12)) * step(-1.6, vOP.x) * step(vOP.x, 0.9) * under * step(abs(vOP.z), 0.9);
  float doorN = (lineAt(abs(vOP.z), 0.18)) * step(5.4, vOP.x) * step(vOP.x, 7.2) * under;
  float doorX = (lineAt(vOP.x, -1.6) + lineAt(vOP.x, 0.9)) * under * step(abs(vOP.z), 0.34) + (lineAt(vOP.x, 5.4) + lineAt(vOP.x, 7.2)) * under * step(abs(vOP.z), 0.18);
  pl = max(pl, max(max(doorM, doorN), doorX));
  // anti-slip walkways on the LEX tops
  float lexTop = step(0.75, n.y) * step(0.62, abs(vOP.z)) * step(abs(vOP.z), 1.55) * step(1.0, vOP.x) * step(vOP.x, 4.4) * step(0.2, vOP.y);
  float walk = lexTop * (1.0 - smoothstep(0.0, 0.03, abs(abs(vOP.z) - 0.95)) ) ;
  float walkPad = lexTop * step(abs(abs(vOP.z) - 1.1), 0.12) * step(1.5, vOP.x) * step(vOP.x, 3.4);
  c = mix(c, c*0.72, walkPad*0.8);
  c = mix(c, vec3(0.7), walk*0.22);
  c *= 1.0 - 0.17*pl;
  diffuseColor.rgb *= c;
}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = clamp(roughnessFactor + (jn(vOP*3.1) - 0.5)*0.22, 0.2, 1.0);`).replace("getDirectionalLightInfo( directionalLight, directLight );","getDirectionalLightInfo( directionalLight, directLight ); directLight.color *= uSunVis;")},i}var ie={paint:fa(6252400,9278619),paintDS:fa(6252400,9278619,{side:ke}),paintDark:fa(5199454,6252141,{roughness:.66}),radome:fa(6910330,8225931,{roughness:.5}),metal:new ye({color:4013891,metalness:.85,roughness:.42}),petal:new ye({color:4867392,metalness:.8,roughness:.48,side:ke}),dark:new ye({color:789775,metalness:.2,roughness:.8}),duct:new ye({color:1382170,roughness:.9,side:Cn}),glass:(()=>{let n=new Ns({color:9407080,metalness:.08,roughness:.03,transparent:!0,opacity:.4,clearcoat:1,clearcoatRoughness:.02,ior:1.5,specularIntensity:1,iridescence:.3,iridescenceIOR:1.4,envMapIntensity:2.2,depthWrite:!1,side:ke});return n.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <opaque_fragment>",`float frz = pow(1.0 - abs(dot(normalize(vNormal), normalize(vViewPosition))), 3.0); diffuseColor.a = mix(diffuseColor.a, 0.93, frz);
#include <opaque_fragment>`)},n})(),frame:new ye({color:3817285,metalness:.3,roughness:.6,side:ke}),combiner:new Ns({color:10479800,metalness:0,roughness:.05,transparent:!0,opacity:.05,depthWrite:!1,side:ke}),helmet:new ye({color:14276300,roughness:.45}),visor:new Ns({color:1118740,metalness:.7,roughness:.08,clearcoat:1}),visorCover:new ye({color:13223354,roughness:.5}),mask:new ye({color:2895408,roughness:.55}),hose:new ye({color:3820094,roughness:.7}),suit:new ye({color:7040850,roughness:.85}),vest:new ye({color:5198912,roughness:.8}),strap:new ye({color:2763557,roughness:.7}),glove:new ye({color:5917240,roughness:.7}),seat:new ye({color:2303530,roughness:.7,metalness:.2}),cushion:new ye({color:4016698,roughness:.9}),yellow:new ye({color:14267690,roughness:.5}),tank:fa(7568259,9278619),bomb:new ye({color:6187598,roughness:.6,metalness:.2}),missile:new ye({color:13158596,roughness:.45,metalness:.2}),slime:new Xe({color:new Xt(.35,1.1,.4)}),navR:new Xe({color:new Xt(2.4,.15,.1)}),navG:new Xe({color:new Xt(.15,2.2,.5)}),navW:new Xe({color:new Xt(2.2,2.2,2)}),strobe:new Xe({color:new Xt(4,4,4)})},O_=n=>n.traverse(t=>{t.isMesh&&!t.userData.fx&&(t.castShadow=!0,t.receiveShadow=!0)});function ni(n,t=!0,e=!1,i=!1,s=null){let r=n[0].length,o=[],a=[];for(let u of n)for(let d of u)o.push(d[0],d[1],d[2]);let l=t?r:r-1;for(let u=0;u<n.length-1;u++)for(let d=0;d<l;d++){if(s&&s(u,d))continue;let f=u*r+d,g=u*r+(d+1)%r,y=(u+1)*r+d,m=(u+1)*r+(d+1)%r;a.push(f,y,g,g,y,m)}let c=(u,d)=>{let f=n[u],g=0,y=0,m=0;for(let _ of f)g+=_[0],y+=_[1],m+=_[2];let p=o.length/3;o.push(g/r,y/r,m/r);for(let _=0;_<l;_++){let x=u*r+_,v=u*r+(_+1)%r;d?a.push(p,x,v):a.push(p,v,x)}};e&&c(0,!1),i&&c(n.length-1,!0);let h=new He;return h.setAttribute("position",new ae(o,3)),h.setIndex(a),h.computeVertexNormals(),h}var bc=(n,t)=>{if(t<=n[0][0])return n[0].slice(1);for(let e=0;e<n.length-1;e++)if(t<=n[e+1][0]){let i=(t-n[e][0])/(n[e+1][0]-n[e][0]),s=i*i*(3-2*i),r=yt(i,s,.55);return n[e].slice(1).map((o,a)=>yt(o,n[e+1][a+1],r))}return n[n.length-1].slice(1)},B_=[[0,0,0,0,0,2,2,0,0],[.12,.085,-.075,.085,.005,2,2,0,0],[.6,.255,-.185,.235,.03,2,2,0,0],[1.1,.4,-.245,.33,.06,2.1,2.1,0,0],[1.65,.505,-.29,.405,.08,2.2,2.2,0,0],[2.3,.6,-.325,.47,.1,2.4,2.4,0,0],[3,.7,-.36,.51,.14,2.7,2.6,0,0],[3.4,.76,-.38,.53,.2,3.2,2.7,0,0],[4.4,.82,-.41,.58,.36,4,2.8,0,0],[5.2,.84,-.43,.61,.4,4,2.9,0,0],[6,.86,-.45,.62,.4,3.6,3,0,0],[6.45,.88,-.45,.63,.38,3.2,3,.02,0],[7.1,.9,-.46,.64,.34,3.2,3,.05,0],[8.1,.94,-.47,.66,.3,3.2,3,.12,0],[9.1,.96,-.48,.74,.25,3.2,3.2,.2,.02],[10.1,.91,-.49,.94,.18,3.3,3.4,.22,.08],[11.1,.81,-.5,1.1,.12,3.4,3.6,.22,.14],[12.1,.63,-.5,1.12,.07,3.4,3.6,.18,.18],[13.1,.36,-.48,1.06,.03,3.4,3.4,.12,.2],[14.1,.16,-.45,.94,0,3.2,3.2,.07,.2],[15.1,.05,-.42,.78,-.04,3,3,.03,.18],[16.2,-.06,-.34,.48,-.12,2.6,2.6,0,.1],[16.9,-.12,-.25,.28,-.17,2.4,2.4,0,.04]],k_=16.9,af=.84,Rr=34,lf=24,H_=[[3.34,.765,9],[3.8,1.1,9],[4.3,1.255,9],[4.74,1.3,9],[5.4,1.275,9],[6,1.17,9],[6.45,1.05,.62],[7.2,1.02,.46],[8.1,.99,.36],[8.8,.95,.3]],Vs=3.34,Co=3.8,Mr=6.45;function Ea(n){let t=bc(B_,n),[e,i,s,r,o,a,l]=t,c=e-l-r;return{P:t,H:c,ySill:r+af*c,zS:s*Math.pow(1-Math.pow(af,o),1/o)}}function xa(n,t,e){let[i,s,r,o,a,l,c]=e.P,h=o+e.H*Math.pow(Math.max(0,1-Math.pow(Math.min(1,Math.abs(t)/Math.max(r,1e-4)),a)),1/a)+c*Math.exp(-((t/.27)**2));if(n>=Vs&&n<=8.8){let[u,d]=bc(H_,n),f=Math.min(e.zS,d);Math.abs(t)<f&&(h=Math.max(h,e.ySill+(u-e.ySill)*Math.pow(1-Math.pow(Math.abs(t)/f,2.3),1/2.3)-Ue(7.9,8.8,n)*.6))}return h}function Zl(n){let t=Ea(n),[e,i,s,r,o,a,l,c]=t.P,h=[],u=Math.asin(Math.pow(af,o/2)),d=Math.PI+2*u;for(let f=0;f<Rr;f++){let g=u-d*f/(Rr-1),y=Math.cos(g),m=Math.sin(g),p=m>=0?o:a,_=s*Math.sign(y)*Math.pow(Math.abs(y),2/p),x=m>=0?r+t.H*Math.pow(m,2/p):r-(r-i)*Math.pow(-m,2/p);m<0&&(x+=c*Math.exp(-((_/.36)**2))*Math.min(1,-m*3)),h.push([$t(n),x,_])}for(let f=1;f<=lf;f++){let g=t.zS*Math.cos(Math.PI-Math.PI*f/(lf+1));h.push([$t(n),xa(n,g,t),g])}return h}function c0(n,t){let e=Ea(n),i=-e.zS*Math.cos(Math.PI*t),s=new F($t(n),xa(n,i,e),i),r=.004,o=Ea(n+r),a=-o.zS*Math.cos(Math.PI*t),l=new F($t(n+r),xa(n+r,a,o),a),c=Math.min(1,t+r),h=-e.zS*Math.cos(Math.PI*c),u=new F($t(n),xa(n,h,e),h),d=Math.max(0,t-r),f=-e.zS*Math.cos(Math.PI*d),g=new F($t(n),xa(n,f,e),f),y=new F().subVectors(u,g).cross(new F().subVectors(l,s)).normalize();return y.y<0&&Math.abs(y.z)<.9&&y.negate(),Math.abs(y.z)>=.9&&Math.sign(y.z)!==Math.sign(i||1)&&y.negate(),{p:s,n:y}}var wo=(()=>{let n=[];for(let t=0;t<=92;t++){let e=t/92;n.push(k_*(e<.12?.12*Math.pow(e/.12,1.6):e))}for(let t=0;t<=34;t++)n.push(yt(Vs,Mr,t/34));return n.push(Co),[...new Set(n.map(t=>+t.toFixed(5)))].sort((t,e)=>t-e).filter((t,e,i)=>e===0||t-i[e-1]>.004||[Vs,Co,Mr].includes(t))})(),ds=new ne;{let n=Rr+lf,t=wo.map(d=>Zl(Math.max(d,5e-4))),e=d=>wo[d]>=Vs-1e-6&&wo[d+1]<=Mr+1e-6,i=ni(t,!0,!1,!0,(d,f)=>e(d)&&f>=Rr-1);Zt.add(new ft(i,ie.paintDS));let s=wo.filter(d=>d<=1.65).map(d=>Zl(Math.max(d,5e-4)).map(([f,g,y])=>[f,g*1.004,y*1.004]));Zt.add(new ft(ni(s,!0),ie.radome));let r=d=>{let f=Zl(d);return[f[Rr-1],...f.slice(Rr,n),f[0]]},o=wo.filter(d=>d>=Vs-1e-6&&d<=Co+1e-6),a=wo.filter(d=>d>=Co-1e-6&&d<=Mr+1e-6),l=new ft(ni(o.map(r),!1),ie.glass);l.renderOrder=3,l.userData.fx=!0;let c=new ft(ni(a.map(r),!1),ie.glass);c.renderOrder=3,c.userData.fx=!0,ds.add(l,c),ds.userData.glass=[c,l];let h=(d,f,g,y,m,p,_)=>{let x=[];for(let A=0;A<=m;A++){let S=yt(d,f,A/m),C=[];for(let I=0;I<=p;I++){let{p:w,n:b}=c0(S,yt(g,y,I/p));w.addScaledVector(b,_),C.push([w.x,w.y,w.z])}x.push(C)}let v=ni(x,!1);return new ft(v,ie.frame)};ds.add(h(Vs-.01,Vs+.035,0,1,1,40,.005)),ds.add(h(Co-.035,Co+.035,0,1,2,40,.008)),ds.add(h(Mr-.1,Mr+.005,0,1,2,40,.007));for(let[d,f]of[[0,.03],[.97,1]])ds.add(h(Vs,Mr,d,f,40,2,.005));let u=new ft(new De(.9,.02,Ea(6).zS*1.9),ie.dark);u.position.set($t(6),Ea(6).ySill-.03,0),ds.add(u),Zt.add(ds)}var V_=[[10.4,-.22,.26,.2],[11.6,-.27,.42,.33],[13.5,-.3,.43,.34],[15.2,-.32,.43,.37],[16.35,-.33,.415,.405]];for(let n of[1,-1]){let t=[];for(let e=0;e<=40;e++){let i=yt(10.4,16.35,e/40),[s,r,o]=bc(V_,i),a=[];for(let l=0;l<40;l++){let c=l/40*Math.PI*2;a.push([$t(i),s+o*Math.sin(c),n*.52+r*Math.cos(c)])}t.push(a)}Zt.add(new ft(ni(t,!0,!1,!0),ie.paintDS))}{let n=new ft(new De(1.5,.07,.09),ie.paintDark);n.position.set($t(15.9),-.43,0),n.rotation.z=.05,Zt.add(n);let t=new ft(new De(.16,.1,.12),ie.metal);t.position.set($t(16.68),-.46,0),Zt.add(t)}var G_=[[4.35,.5,.4,.42,.01],[5,.82,.37,.41,.06],[6,1.23,.33,.4,.1],[7.35,1.66,.27,.37,.14],[8.7,2.05,.18,.33,.17],[9.62,2.7,.1,.28,.18],[10.1,3.6,.03,.22,.12]];function W_(n,t){let[e,i,s,r]=bc(G_,n),o=.36,a=[],l=12;for(let c=0;c<=l;c++){let h=c/l;a.push([$t(n),yt(s,i,h)+r*.55*Math.pow(1-h,.75),t*yt(o,e,Math.pow(h,.9))])}for(let c=l-1;c>=1;c--){let h=c/l;a.push([$t(n),yt(s,i,h)-r*.45*Math.pow(1-h,.9),t*yt(o,e,Math.pow(h,.9))])}return a}for(let n of[1,-1]){let t=[];for(let i=0;i<=44;i++)t.push(W_(yt(4.35,10.1,i/44),n));let e=ni(t,!0,!1,!1);if(n<0){let i=e.index.array;for(let s=0;s<i.length;s+=3){let r=i[s];i[s]=i[s+1],i[s+1]=r}e.computeVertexNormals()}Zt.add(new ft(e,ie.paintDS))}var br={zin:.71,zoT:1.19,zoB:1.08,yT:.27,yB:-.44},X_=(n,t)=>5.4+(br.yT-n)*.55+(t-br.zin)*.35;function Wl(n,t,e=0){let i=yt(br.zin,.56,n)+e,s=yt(br.zoT,1.02,n)-e,r=yt(br.zoB,.98,n)-e,o=yt(br.yT,.12,n)-e,a=yt(br.yB,-.47,n)+e,l=.07,c=[[i,o],[s,o],[r,a],[i,a]],h=[];for(let u=0;u<4;u++){let d=c[u],f=c[(u+1)%4];for(let g=0;g<6;g++){let y=g/6,m=yt(d[0],f[0],y),p=yt(d[1],f[1],y),_=yt(X_(p,m),10.6,n);h.push([$t(_),p,t*m])}}return h.map((u,d)=>{let f=h[(d+h.length-1)%h.length],g=h[(d+1)%h.length];return d%6===0?[u[0],(f[1]+g[1]+u[1]*2)/4,(f[2]+g[2]+u[2]*2)/4]:u})}for(let n of[1,-1]){let t=[],e=[];for(let h=0;h<=30;h++){let u=Math.pow(h/30,1.3);t.push(Wl(u,n))}for(let h=0;h<=8;h++)e.push(Wl(h/8*.22,n,.05));let i=ni(t,!0),s=ni(e,!0,!1,!0);if(n<0)for(let h of[i,s]){let u=h.index.array;for(let d=0;d<u.length;d+=3){let f=u[d];u[d]=u[d+1],u[d+1]=f}h.computeVertexNormals()}Zt.add(new ft(i,ie.paintDS)),Zt.add(new ft(s,new ye({color:1052947,roughness:.95,side:ke})));let r=ni([Wl(0,n,0),Wl(.004,n,.05)],!0);Zt.add(new ft(r,ie.paintDS));let o=[];for(let[h,u]of[[5.2,.28],[6.6,.28],[6.6,-.45],[5.62,-.45]])o.push([$t(h),u]);let a=new Us(o.map(([h,u])=>new xt(h,u))),l=new pr(a,{depth:.025,bevelEnabled:!1});l.translate(0,0,-.0125);let c=new ft(l,ie.paint);c.position.z=n*.69,Zt.add(c);for(let h of[.12,-.2]){let u=new ft(new De(.9,.025,.1),ie.paintDark);u.position.set($t(6.3),h,n*.65),Zt.add(u)}}var Gi=new ne;Zt.add(Gi);var Xl=new ne,cf=(()=>{let n=(H,W,ct)=>new F(H,W,ct),t=Math.PI*2,e=Math.PI/180,i=new ye({vertexColors:!0,roughness:.62,metalness:.05}),s={suit:6054983,gsuit:7498573,vest:4606773,strap:3093032,metal:7632763,shell:14277075,housing:9409165,roll:1842463,visor:1840651,maskC:3882808,skin:12619634,boot:1775637,seat:2895666,pad:4081720,rail:5922145,glove:5587759,board:14473678},r=new Xt,o=(H,W)=>{let ct=H.attributes.position.count,nt=new Float32Array(ct*3);r.setHex(W);for(let Mt=0;Mt<ct;Mt++)r.toArray(nt,Mt*3);return H.setAttribute("color",new rn(nt,3)),H},a=(H,W,ct)=>{let nt=Math.min(1,Math.max(0,(ct-H)/(W-H)));return nt*nt*(3-2*nt)},l=H=>W=>{let ct=0;for(;ct<H.length-2&&W>H[ct+1][0];)ct++;let[nt,...Mt]=H[ct],[Qt,...bt]=H[ct+1],It=a(nt,Qt,W);return Mt.map((Wt,te)=>Wt+(bt[te]-Wt)*It)},c=n(),h=n(),u=n(),d=n();function f(H,W,ct,nt,Mt,Qt=n(0,0,1)){let bt=H.getPointAt?H:new hs(H,!1,"centripetal"),It=[],Wt=[],te=[];for(let Yt=0;Yt<=W;Yt++){let Vt=Yt/W;bt.getPointAt(Vt,c),bt.getTangentAt(Vt,h),u.copy(Qt).addScaledVector(h,-Qt.dot(h)).normalize(),d.crossVectors(h,u).normalize();for(let he=0;he<ct;he++){let O=he/ct*t,Tt=nt(Vt,O),Q=Array.isArray(Tt)?Tt[0]:Tt,ht=Array.isArray(Tt)?Tt[1]:Tt;It.push(c.x+u.x*Q*Math.cos(O)+d.x*ht*Math.sin(O),c.y+u.y*Q*Math.cos(O)+d.y*ht*Math.sin(O),c.z+u.z*Q*Math.cos(O)+d.z*ht*Math.sin(O)),r.setHex(typeof Mt=="function"?Mt(Vt,O):Mt).toArray(Wt,Wt.length)}}for(let Yt=0;Yt<W;Yt++)for(let Vt=0;Vt<ct;Vt++){let he=Yt*ct+Vt,O=Yt*ct+(Vt+1)%ct,Tt=(Yt+1)*ct+Vt,Q=(Yt+1)*ct+(Vt+1)%ct;te.push(he,O,Tt,O,Q,Tt)}let Ut=new He;return Ut.setIndex(te),Ut.setAttribute("position",new ae(It,3)),Ut.setAttribute("color",new ae(Wt,3)),Ut.computeVertexNormals(),Ut}let g=(H,W=.08)=>Math.sqrt(Math.max(.02,Math.min(1,H/W,(1-H)/W))),y=new Me,m=new pn,p=new Jn,_=(H,W,ct,nt,Mt)=>(p.set(...nt||[0,0,0]),m.setFromEuler(p),y.compose(ct||n(),m,n(...Mt||[1,1,1])),H.applyMatrix4(y),W!==void 0&&o(H,W),H),x=(H,W)=>{let ct=new ft(Hi(H.map(nt=>{let Mt=nt.index?nt.toNonIndexed():nt;for(let Qt of Object.keys(Mt.attributes))["position","normal","color"].includes(Qt)||Mt.deleteAttribute(Qt);return Mt})),i);return W.add(ct),ct},v=(H,W,ct,nt,Mt,Qt)=>_(new De(H,W,ct),nt,Mt,Qt),A=[],S=new Me().compose(n(4.24,.24,0),new pn().setFromEuler(new Jn(0,0,.3)),n(1,1,1)),C=(H,W,ct,nt,Mt)=>{H.translate(ct,nt,Mt),H.applyMatrix4(S),A.push(o(H,W))};C(new De(.2,.27,.4),s.seat,-.19,.94,0),C(new De(.07,.2,.25),s.pad,-.075,.89,0),C(new De(.08,.56,.36),s.pad,-.085,.47,0),C(new De(.44,.13,.44),s.seat,.16,.045,0);for(let H of[1,-1])C(new De(.05,1.06,.035),s.rail,-.13,.52,H*.225);for(let H of[1,-1]){let W=[n(4.22,.36,H*.095),n(4.32,.37,H*.1),n(4.55,.46,H*.12),n(4.77,.5,H*.135),n(4.98,.35,H*.14),n(5.17,.19,H*.14)],ct=l([[0,.088,.075],[.22,.09,.08],[.5,.072,.064],[.6,.06,.06],[.78,.058,.058],[1,.044,.044]]);A.push(f(W,14,8,nt=>ct(nt),nt=>nt>.1&&nt<.84?s.gsuit:s.suit)),A.push(f([n(5.13,.23,H*.14),n(5.2,.19,H*.14),n(5.29,.29,H*.14)],4,6,nt=>[.05*g(nt,.25),.046*g(nt,.25)],s.boot))}A.push(v(.24,.016,.16,s.board,n(4.5,.53,.115),[.12,0,.27])),x(A,Gi);let I=n(4.3,.4,0),w=new ne;w.position.copy(I),Gi.add(w);let b=new ne;b.position.copy(I).negate(),w.add(b),w.rotation.z=-.07;let T=new hs([n(4.33,.3,0),n(4.3,.42,0),n(4.255,.58,0),n(4.215,.74,0),n(4.17,.86,0),n(4.14,.94,0),n(4.13,1,0)],!1,"centripetal"),U=l([[0,.15,.11],[.12,.17,.13],[.33,.165,.13],[.55,.18,.14],[.72,.19,.13],[.84,.15,.1],[.9,.08,.075],[1,.082,.078]]),k=[f(T,14,12,(H,W)=>{let[ct,nt]=U(H);return[ct,nt*(Math.sin(W)>0?1.08:.92)]},(H,W)=>{if(H>.88)return s.suit;let ct=Math.cos(W),nt=Math.sin(W)>0;return nt&&H>.25&&H<.86&&(Math.abs(ct-.42)<.1||Math.abs(ct+.42)<.1)||nt&&Math.abs(H-.6)<.025&&Math.abs(ct)<.45||Math.abs(H-.18)<.03?s.strap:H>.3&&H<.86?s.vest:s.suit})];for(let H of[1,-1])k.push(v(.05,.06,.03,s.metal,n(4.27,.78,H*.085),[0,0,-.3]));let q=[];for(let H of[1,-1]){let W=new Le;W.position.set(4.16,.84,H*.152),b.add(W),q.push(W)}x(k,b),Xl.position.set(4.11,.955,0),b.add(Xl);let G=[],ut=n(-.012,.086,0),K=.149,_t=.13,B=.124,D=H=>{let W=Math.abs(H);return(yt(5,-50,a(38*e,66*e,W))+yt(0,4,a(115*e,180*e,W)))*e},it=(H,W,ct=0)=>{let nt=Math.exp(-(((Math.abs(H)-92*e)/(22*e))**2+((W+26*e)/(20*e))**2))*.016,Mt=1+(nt+ct)/.14;return n(ut.x+K*Mt*Math.cos(W)*Math.cos(H),ut.y+_t*Mt*Math.sin(W),ut.z+B*Mt*Math.cos(W)*Math.sin(H))};{let ct=[],nt=[],Mt=[];for(let Yt=0;Yt<22;Yt++){let Vt=-Math.PI+Yt/22*t,he=D(Vt);for(let O=0;O<=8;O++){let Tt=O/8,Q=he+(90*e-he)*Tt,ht=it(Vt,Q);ct.push(ht.x,ht.y,ht.z);let Ot=Math.abs(Vt)<78*e&&Q>4*e&&Q<40*e;r.setHex(O===0?s.roll:Ot?s.housing:Math.abs(Math.abs(Vt)-150*e)<9*e&&O>1&&O<5?8358546:s.shell).toArray(nt,nt.length)}}for(let Yt=0;Yt<22;Yt++)for(let Vt=0;Vt<8;Vt++){let he=Yt*9+Vt,O=(Yt+1)%22*9+Vt;Mt.push(he,he+1,O,O,he+1,O+1)}let Qt=new He;Qt.setIndex(Mt),Qt.setAttribute("position",new ae(ct,3)),Qt.setAttribute("color",new ae(nt,3)),Qt.computeVertexNormals(),G.push(Qt);let bt=[],It=[],Wt=9,te=3;for(let Yt=0;Yt<=Wt;Yt++){let Vt=(-70+140*Yt/Wt)*e;for(let he=0;he<=te;he++){let O=it(Vt,(-27+35*he/te)*e,.013);bt.push(O.x,O.y,O.z)}}for(let Yt=0;Yt<Wt;Yt++)for(let Vt=0;Vt<te;Vt++){let he=Yt*(te+1)+Vt,O=he+te+1;It.push(he,he+1,O,O,he+1,O+1)}let Ut=new He;Ut.setIndex(It),Ut.setAttribute("position",new ae(bt,3)),Ut.computeVertexNormals(),G.push(o(Ut,s.visor))}G.push(_(new Gn(1,10,7),s.skin,n(.012,.03,0),[0,0,-.1],[.1,.115,.076])),G.push(f([n(.03,-.11,0),n(.02,-.02,0)],1,8,()=>[.05,.052],s.skin));let Ct=new hs([n(.084,-.012,0),n(.112,-.024,0),n(.14,-.04,0)]),Z=l([[0,.04,.049],[.5,.032,.035],[1,.016,.017]]);G.push(f(Ct,4,8,(H,W)=>{let[ct,nt]=Z(H);return[ct*(1+.28*Math.min(0,Math.sin(W)))*g(1-H*.5,.1),nt*g(1-H*.5,.1)]},H=>H<.12?s.roll:s.maskC)),G.push(f([n(.145,-.055,0),n(.15,-.12,.01),n(.11,-.2,.03),n(.07,-.25,.04)],8,5,H=>H*8%2<1?.0135:.016,4870208)),x(G,Xl),Gi.userData.head=Xl,Gi.userData.upper=w;let tt=o(new Ds(1,2,2,8),16777215);tt.deleteAttribute("uv");let dt=new wl(tt,i,6);dt.frustumCulled=!1,dt.castShadow=!0,Gi.add(dt),[s.suit,s.suit,s.suit,s.suit,s.glove,s.glove].forEach((H,W)=>dt.setColorAt(W,r.setHex(H)));let et=[];function rt(H,W){let ct=(nt,Mt,Qt,bt)=>{let It=new Le;It.position.copy(Mt),It.rotation.x=Qt,nt.add(It);let Wt=new Le;return Wt.position.copy(bt),nt.add(Wt),{g:It,wr:Wt}};et.push(ct(H,n(-.008,0,.012),0,n(-.056,-.085,.039))),et.push(ct(W,n(-.012,.172,-.022),Math.PI/2,n(-.065,.178,-.022)))}let mt=new Me,gt=n(),Ht=n(),st=n(),ot=n(),z=n(),Ft=n(0,1,0),pt=new pn,Nt=new Me,Rt=n(),re=[n(-.15,-1,.75).normalize(),n(-.15,-1,-.75).normalize()],zt=.315,L=.3,R=(H,W,ct,nt)=>{ot.subVectors(ct,W);let Mt=ot.length();pt.setFromUnitVectors(Ft,ot.normalize()),Nt.compose(z.addVectors(W,ct).multiplyScalar(.5),pt,Rt.set(nt,(Mt+nt)/4,nt)),dt.setMatrixAt(H,Nt)};function $(){if(et.length){mt.copy(Gi.matrixWorld).invert();for(let H=0;H<2;H++){let W=et[H];q[H].getWorldPosition(gt).applyMatrix4(mt),W.wr.getWorldPosition(Ht).applyMatrix4(mt),ot.subVectors(Ht,gt);let ct=Math.min(ot.length(),(zt+L)*.995);ot.normalize();let nt=(zt*zt-L*L+ct*ct)/(2*ct),Mt=Math.sqrt(Math.max(0,zt*zt-nt*nt));z.copy(re[H]).addScaledVector(ot,-re[H].dot(ot)).normalize(),st.copy(gt).addScaledVector(ot,nt).addScaledVector(z,Mt);let Qt=st.clone();R(H*2,gt,Qt,.052),R(H*2+1,Qt,Ht,.042),Nt.multiplyMatrices(mt,W.g.matrixWorld).multiply(y.makeScale(.04,.028,.042)),dt.setMatrixAt(4+H,Nt)}dt.instanceMatrix.needsUpdate=!0}}function lt(H,W){w.rotation.x=Re(w.rotation.x,at(-H.p*.035,-.06,.06),3,W),w.rotation.z=Re(w.rotation.z,-.07-at((H.n-1)*.004,-.01,.03),4,W)}return{attachHands:rt,updateArms:$,lean:lt,MAT:i,upper:w,arms:dt}})();function Sf(n,t,e,i){let s=new Us(n.map(([o,a])=>new xt(o,a))),r=new pr(s,{depth:t,bevelEnabled:e>0,bevelThickness:e,bevelSize:e*.9,bevelSegments:3,curveSegments:8});return r.rotateX(Math.PI/2),r.translate(0,t/2,0),new ft(r,i)}var Ti=4.82,Kl=6.55,rc=1,Po=n=>n<=Ti?9.62+(n-2.74)*.532:10.62+(n-Ti)*.4335,wf=n=>13.65-(n-1.2)*.039,ms=n=>.06-(n-rc)*Math.tan(3.5*Oe),h0=n=>$t(wf(n)),hf=(n,t)=>5*t*(.2969*Math.sqrt(n)-.126*n-.3516*n*n+.2843*n**3-.1036*n**4);function Fs(n,t,e,i,s=10,r=10){let o=[];for(let a=0;a<=s;a++){let l=yt(n,t,a/s),c=Po(l),h=wf(l),u=h-c,d=yt(.05,.034,(l-rc)/(Kl-rc)),f=[],g=[];for(let y=0;y<=r;y++){let m=y/r;g.push(yt(e,i,e===0?m*m:m))}for(let y=r;y>=0;y--){let m=g[y];f.push([$t(c+m*u),ms(l)+hf(Math.max(m,1e-4),d)*u,l])}for(let y=1;y<r;y++){let m=g[y];f.push([$t(c+m*u),ms(l)-hf(Math.max(m,1e-4),d)*u,l])}o.push(f)}return ni(o,!0,!0,!0)}function Jl(n,t,e,i,s){let r=new ne;return r.position.copy(e),t.translate(-e.x,-e.y,-e.z),r.add(new ft(t,s)),n.add(r),r.userData.axis=new F().subVectors(i,e).normalize(),r.userData.set=o=>r.quaternion.setFromAxisAngle(r.userData.axis,o),r}var To=(n,t)=>{let e=Po(n),i=wf(n)-e;return new F($t(e+t*i),ms(n),n)},Xn={},Lr={};for(let n of[1,-1]){let t=new ne;t.scale.z=n,Zt.add(t);let e=(T,U=ie.paint)=>{let N=new ft(T,U);return t.add(N),N},i=.14,s=.75,r=1.35,o=6.4;e(Fs(rc,r,0,1,3)),e(Fs(r,Ti,i,s,12)),e(Fs(Ti,Kl,i,s,8)),e(Fs(o,Kl,s,1,2));let a=new ne;t.add(a);let l=To(r,i),c=To(Ti,i),h=Jl(a,Fs(r,Ti,0,i,12),l,c,ie.paint);h.add(new ft(Fs(Ti,Kl,0,i,8).translate(-l.x,-l.y,-l.z),ie.paint));let u=Jl(t,Fs(r,Ti,s,1,10),To(r,s),To(Ti,s),ie.paint),d=Jl(t,Fs(Ti,o,s,1,8),To(Ti,s),To(o,s),ie.paint),f=ms(6.62),g=new ft(new De(2.75,.13,.11),ie.paintDark);g.position.set($t(12.2),f,6.62),t.add(g);let y=new ne,m=new ft(new on(.064,.064,2.9,14),ie.missile);m.rotation.z=Math.PI/2,y.add(m);let p=new ft(new Gn(.064,14,8,0,Math.PI*2,0,Math.PI/2),ie.glass);p.rotation.z=-Math.PI/2,p.position.x=1.45,y.add(p);for(let T=0;T<4;T++){let U=new ft(new De(.28,.005,.22),ie.missile);U.position.x=-1.25,U.rotation.x=T*Math.PI/2+Math.PI/4,U.geometry.translate(0,0,.11),y.add(U)}for(let T=0;T<4;T++){let U=new ft(new De(.14,.004,.12),ie.missile);U.position.x=1,U.rotation.x=T*Math.PI/2+Math.PI/4,U.geometry.translate(0,0,.06),y.add(U)}y.position.set($t(12),f-.14,6.66),t.add(y);let _=new Le;_.position.set($t(13.5),f,6.6),t.add(_);let x=new ft(new Gn(.05,10,8),n>0?ie.navG:ie.navR);x.position.set($t(11.6),f,6.5),x.userData.fx=!0,t.add(x);let v=new ft(new De(.5,.02,.05),ie.slime);v.position.set($t(12.6),f+.08,6.45),v.userData.fx=!0,t.add(v);let A=(T,U)=>{let N=ms(T),k=Sf([[$t(Po(T)+.5),-.05],[$t(Po(T)+.5+U),-.05],[$t(Po(T)+.4+U),.05],[$t(Po(T)+.7),.05]],.44,.02,ie.paintDark);k.rotation.x=Math.PI/2;let q=new ne;return q.add(k),q.position.set(0,N-.28,T),q.rotation.y=.07,q.rotation.x=-.06,t.add(q),q};A(2.9,2.2),A(4.35,2.1);let S=new ne,C=new ft(new vo([[0,1.9],[.12,1.7],[.2,1.2],[.2,-.6],[.14,-1.3],[0,-1.35]].map(([T,U])=>new xt(T,U)),18),ie.bomb);C.rotation.z=-Math.PI/2,S.add(C);for(let T=0;T<4;T++){let U=new ft(new De(.5,.006,.3),ie.bomb);U.position.x=-1,U.rotation.x=T*Math.PI/2+Math.PI/4,U.geometry.translate(0,0,.2),S.add(U)}S.position.set($t(11),ms(2.9)-.76,2.95),S.rotation.y=.07,t.add(S);let I=new ne,w=new ft(new on(.089,.089,3.4,14),ie.missile);w.rotation.z=Math.PI/2,I.add(w);let b=new ft(new us(.089,.42,14),ie.missile);b.rotation.z=-Math.PI/2,b.position.x=1.9,I.add(b);for(let T=0;T<4;T++){let U=new ft(new De(.3,.005,.2),ie.missile);U.position.x=.55,U.rotation.x=T*Math.PI/2+Math.PI/4,U.geometry.translate(0,0,.13),I.add(U);let N=new ft(new De(.25,.005,.17),ie.missile);N.position.x=-1.55,N.rotation.x=T*Math.PI/2+Math.PI/4,N.geometry.translate(0,0,.12),I.add(N)}I.position.set($t(11),ms(4.35)-.48,4.38),I.rotation.y=.07,t.add(I),Lr[n>0?"R":"L"]={w:t,tip:_,gbu:S},n>0?Object.assign(Xn,{lefR:h,flapR:u,ailR:d}):Object.assign(Xn,{lefL:h,flapL:u,ailL:d})}{let n=new ft(new vo([[0,2.27],[.17,2.22],[.3,2],[.38,1],[.4,0],[.37,-1.2],[.2,-2.05],[0,-2.27]].map(([r,o])=>new xt(r,o)),24),ie.tank);n.rotation.z=-Math.PI/2,n.position.set($t(8.17),-1.14,0),Zt.add(n);let t=new ne;t.position.set($t(8.17)+2.18,-1.14,0),Zt.add(t);let e=new ft(new on(.3,.33,.12,24,1,!0),ie.paintDark);e.rotation.z=Math.PI/2,e.position.x=-.22,t.add(e);let i=new ft(new Gn(.14,20,14,0,Math.PI*2,0,Math.PI/2),new Ns({color:1711394,metalness:.6,roughness:.12,clearcoat:1,flatShading:!0}));i.rotation.z=-Math.PI/2,i.position.x=.04,t.add(i);let s=Sf([[$t(7),-.06],[$t(9.6),-.06],[$t(9.4),.06],[$t(7.2),.06]],.42,.02,ie.paintDark);s.rotation.x=Math.PI/2,s.position.set(0,-.62,0),Zt.add(s)}{let n=new ft(new Ds(.15,.9,6,16),ie.paint);n.rotation.z=Math.PI/2,n.scale.set(.55,1,1.15),n.position.set($t(7.75),.99,0),Zt.add(n)}for(let n of[1,-1]){let t=new ft(new on(.012,.02,.22,6),ie.metal);t.rotation.x=n*Math.PI/2,t.position.set($t(2.1),.05,n*.5),Zt.add(t)}{let n=new ft(new Ds(.07,1.1,4,10),ie.paint);n.rotation.z=Math.PI/2,n.position.set($t(3),.5,.37),n.scale.set(1,1,.8),Zt.add(n)}{let n=new ft(new De(.28,.02,.08),ie.dark);n.position.set($t(1.75),.5,0),Zt.add(n)}for(let[n,t,e]of[[9.3,.94,.2],[7.6,-.6,.18]]){let i=Sf([[0,0],[-.35,0],[-.28,e],[-.2,e]].map(([s,r])=>[s+$t(n),r]),.025,0,ie.paintDark);i.rotation.x=-Math.PI/2,i.position.y=t,t<0&&(i.rotation.x=Math.PI/2),Zt.add(i)}function uf(n,t,e=10){let i=[];for(let s=0;s<=n;s++){let r=t(s/n),o=[],a=[],l=Math.hypot(r.te[0]-r.le[0],r.te[1]-r.le[1],r.te[2]-r.le[2]);for(let h=0;h<=e;h++){let u=h/e;a.push(yt(r.u0,r.u1,r.u0===0?u*u:u))}let c=(h,u)=>{let d=hf(Math.max(h,1e-4),r.tc)*l*u;return[yt(r.le[0],r.te[0],h)+r.n[0]*d,yt(r.le[1],r.te[1],h)+r.n[1]*d,yt(r.le[2],r.te[2],h)+r.n[2]*d]};for(let h=e;h>=0;h--)o.push(c(a[h],1));for(let h=1;h<e;h++)o.push(c(a[h],-1));i.push(o)}return ni(i,!0,!0,!0)}var wn={H:2.5,rootLE:12.41,tipLE:14.46,rootTE:15.35,tipTE:15.89,clip:.16,r0:.28,r1:1.45,rc:.56},Np=n=>wn.rootLE+(wn.tipLE-wn.rootLE)*n/wn.H,zp=n=>wn.rootTE+(wn.tipTE-wn.rootTE)*n/(wn.H-wn.clip),Tf=[];for(let n of[1,-1]){let t=new ne;t.position.set(0,.11,n*.98),t.rotation.x=n*20*Oe,Zt.add(t);let e=f=>{let g=f*wn.H,y=f*(wn.H-wn.clip);return{le:[$t(Np(g)),g,0],te:[$t(zp(y)),y,0],n:[0,0,1],tc:yt(.055,.034,f)}},i=f=>{let g=e(f);return 1-wn.rc/Math.hypot(g.te[0]-g.le[0],g.te[1]-g.le[1])},s=wn.r0/wn.H,r=wn.r1/wn.H,o=(f,g,y,m,p)=>uf(p,_=>{let x=yt(f,g,_);return{...e(x),u0:y(x),u1:m(x)}}),a=()=>0,l=()=>1;for(let f of[o(-.04,s,a,l,2),o(s,r,a,i,6),o(r,1,a,l,10)])t.add(new ft(f,ie.paint));t.add(new ft(uf(5,f=>{let g=yt(-.04,.34,f),y=yt(11.2,Np(.34),Math.pow(f,.55));return{le:[$t(y),g,0],te:[$t(zp(g)-.2),g,0],n:[0,0,1],tc:yt(.06,.05,f),u0:0,u1:1}}),ie.paint));let c=f=>{let g=e(f),y=i(f);return new F(yt(g.le[0],g.te[0],y),yt(g.le[1],g.te[1],y),0)},h=Jl(t,o(s+.004,r-.004,i,l,6),c(s),c(r),ie.paint),u=new ft(new De(.5,.06,.02),ie.slime);u.position.set($t(14.4),1.5,n*.07),u.userData.fx=!0,t.add(u);let d=new Le;if(d.position.set($t(15.4),wn.H,0),t.add(d),n>0){let f=new ft(new Gn(.05,10,8),ie.strobe);f.position.set($t(16),wn.H-.18,0),f.userData.fx=!0,t.add(f)}Tf.push({fin:t,rud:h,tip:d}),n>0?Xn.rudR=h:Xn.rudL=h}var q_=n=>n<=3?yt(17.25,18.31,(n-1.05)/1.95):yt(18.31,17.86,(n-3)/.45);for(let n of[1,-1]){let t=new ne;t.scale.z=n,t.rotation.x=n*.05,Zt.add(t);let e=$t(15.9),i=1.12,s=new ne;s.position.set(e,-.44,i),t.add(s),s.add(new ft(uf(16,r=>{let o=yt(1.05,3.45,r);return{le:[$t(yt(14.6,17.12,r))-e,0,o-i],te:[$t(q_(o))-e,0,o-i],n:[0,1,0],tc:yt(.045,.03,r),u0:0,u1:1}}),ie.paint)),s.userData.set=r=>s.quaternion.setFromAxisAngle(new F(0,0,1),-r),n>0?Xn.stabR=s:Xn.stabL=s}for(let n of[1,-1]){let t=new ft(new De(.55,.06,.02),ie.slime);t.position.set($t(2.6),.15,n*.495),t.rotation.y=n*.1,t.userData.fx=!0,Zt.add(t)}var Af=new ft(new Gn(.06,10,8),ie.strobe);Af.position.set($t(10.6),-.5,0);Af.userData.fx=!0;Zt.add(Af);{let n=new ft(new Gn(.04,8,6),ie.navW);n.position.set($t(16.7),-.12,0),n.userData.fx=!0,Zt.add(n)}var ff=new ye({vertexColors:!0,metalness:.6,roughness:.5,envMapIntensity:.5,side:ke});function Fp(n,t,e,i,s,r,o=6,a=5){let l=[],c=[],h=[],u=new Xt(s),d=new Xt(r),f=new Xt;for(let y=0;y<=a;y++){let m=y/a,p=-t*m,_=e*(1-i*m);for(let x=0;x<=o;x++){let v=(x/o-.5)*_;l.push(p,n*Math.cos(v)-n,n*Math.sin(v)),f.lerpColors(u,d,Math.pow(m,.8)),c.push(f.r,f.g,f.b)}}for(let y=0;y<a;y++)for(let m=0;m<o;m++){let p=y*(o+1)+m,_=p+o+1;h.push(p,_,p+1,p+1,_,_+1)}let g=new He;return g.setAttribute("position",new ae(l,3)),g.setAttribute("color",new ae(c,3)),g.setIndex(h),g.computeVertexNormals(),g}var u0=[];for(let n of[1,-1]){let t=new ne;t.position.set($t(17)+.82,-.33,n*.52),Zt.add(t);let e=new ft(new on(.43,.445,.34,36,1,!0),ff);e.rotation.z=Math.PI/2,e.position.x=-.09,t.add(e);{let d=e.geometry,f=[];for(let g=0;g<d.attributes.position.count;g++){let y=new Xt(5131337);f.push(y.r,y.g,y.b)}d.setAttribute("color",new ae(f,3))}let i=new ft(new on(.38,.38,1.2,28,1,!0),new ye({color:723465,side:Cn,roughness:.9}));i.rotation.z=Math.PI/2,i.position.x=.3,t.add(i);{let d=[new mr(.22,.025,8,28).rotateY(Math.PI/2)];for(let g=0;g<8;g++)d.push(new De(.02,.36,.03).rotateX(g*Math.PI/8));let f=new ft(Hi(d.map(g=>(g.deleteAttribute("uv"),g.index?g.toNonIndexed():g))),ie.metal);f.position.x=.43,t.add(f)}let s=new ft(new Ls(.37,32),new Xe({color:new Xt(.03,.012,.006)}));s.rotation.y=-Math.PI/2,s.position.x=.75,s.userData.fx=!0,t.add(s);let r=new ft(new Ls(.4,32,0,Math.PI*2),new Xe({color:new Xt(.02,.008,.004),transparent:!0,opacity:0}));r.rotation.y=-Math.PI/2,r.position.x=-.2,r.userData.fx=!0,t.add(r);let o=[],a=14,l=Math.PI*2/a*1.16,c=Fp(.43,.6,l,.16,4867649,2762799),h=Fp(.36,.42,l*1.04,-.05,2301983,4863788),u=Hi([c.toNonIndexed(),h.toNonIndexed().applyMatrix4(new Me().compose(new F(-.14,-.07,0),new pn().setFromEuler(new Jn(0,0,-.12)),new F(1,1,1)))]);for(let d=0;d<a;d++){let f=new ne;f.rotation.x=(d+d%2*0)/a*Math.PI*2,f.position.x=-.25,t.add(f);let g=new ne;g.position.y=.43+d%2*.006,f.add(g),g.add(new ft(u,ff)),o.push(g)}t.userData={hot:s,petals:o,liner:i,glowRing:r},u0.push(t)}function Y_(n){let t=new Map;for(let e of[...n.children])e.isMesh&&!e.userData.fx&&e.material!==ie.glass&&e.material!==ff&&(t.has(e.material)||t.set(e.material,[]),t.get(e.material).push(e));for(let[e,i]of t){if(i.length<2)continue;let s=i.map(o=>{o.updateMatrix();let a=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();a.applyMatrix4(o.matrix);for(let l of Object.keys(a.attributes))l!=="position"&&l!=="normal"&&a.deleteAttribute(l);return a.attributes.normal||a.computeVertexNormals(),a}),r=new ft(Hi(s),e);n.add(r),i.forEach(o=>n.remove(o))}}function Rf(n,t=256,e=128){let i=document.createElement("canvas");i.width=t,i.height=e;let s=i.getContext("2d");n(s,t,e);let r=new Bi(i);return r.colorSpace=dn,r.anisotropy=4,r}var df="rgba(58,64,72,0.85)",Cf=Rf((n,t,e)=>{n.strokeStyle=df,n.fillStyle=df,n.lineWidth=5;let i=t/2,s=e/2,r=e*.36;n.beginPath(),n.arc(i,s,r,0,Math.PI*2),n.stroke(),n.beginPath();for(let o=0;o<10;o++){let a=-Math.PI/2+o*Math.PI/5,l=o%2?r*.38:r*.95;n.lineTo(i+Math.cos(a)*l,s+Math.sin(a)*l)}n.closePath(),n.stroke(),n.strokeRect(i+r*.95,s-r*.25,r*1.25,r*.5),n.strokeRect(i-r*2.2,s-r*.25,r*1.25,r*.5)}),f0=(n,t=92,e=256,i=128)=>Rf(s=>{s.fillStyle=df,s.font=`700 ${t}px Inter, Arial, sans-serif`,s.textAlign="center",s.textBaseline="middle",s.fillText(n,e/2,i/2+4)},e,i),Op=f0("106"),$_=f0("NAVY",84,320,128),Z_=Rf((n,t,e)=>{for(let i=0;i<3;i++){n.fillStyle=i%2?"rgba(240,240,236,0.9)":"rgba(176,40,34,0.9)",n.beginPath();let s=i*34;n.moveTo(20+s,10),n.lineTo(70+s,64),n.lineTo(20+s,118),n.lineTo(44+s,118),n.lineTo(94+s,64),n.lineTo(44+s,10),n.closePath(),n.fill()}},160,128);function Er(n,t,e,i,s,r,o,a=0,l=Zt){let c=new ft(new ui(r,o),new ye({map:n,transparent:!0,depthWrite:!1,roughness:.7,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));return c.position.set(t,e,i),c.rotation.set(a,s,0),c.userData.fx=!0,l.add(c),c}var Bp=(n,t)=>{let e=Zl(n).slice(0,Rr);for(let i=0;i<e.length-1;i++){let s=e[i],r=e[i+1];if(s[2]>0&&(s[1]-t)*(r[1]-t)<=0)return yt(s[2],r[2],(t-s[1])/(r[1]-s[1]||1))}return .6};for(let n of[1,-1]){let t=n>0?0:Math.PI;Er(Cf,$t(4.75),-.1,n*(Bp(4.75,-.1)+.03),t,.92,.46),Er(Op,$t(2.8),.36,n*(Bp(2.8,.36)+.012),t,.62,.31),Er($_,$t(13.6),-.32,n*1.02,t,.95,.38),Er(Z_,$t(6.1),-.08,n*1.14,t+n*.08,.3,.24),Er(Op,$t(15.2),2.15,n*.07,t,.44,.22,0,Tf[n>0?0:1].fin)}{let n=Er(Cf,$t(12.2),ms(5.4)+.06,-5.4,0,1.3,.65,-Math.PI/2);n.rotation.z=Math.PI/2}{let n=Er(Cf,$t(12.2),ms(5.4)-.06,5.4,0,1.3,.65,Math.PI/2);n.rotation.z=-Math.PI/2}for(let n of[Zt,Lr.L.w,Lr.R.w,...Tf.map(t=>t.fin)])Y_(n);O_(Zt);var d0=new F(4.27,1.07,0),p0=(()=>{let n=new ne;Zt.add(n);let t={tub:new ye({color:2830132,roughness:.85,metalness:.1,side:ke}),panel:new ye({color:2303787,roughness:.8,metalness:.1}),bezel:new ye({color:1382170,roughness:.6,metalness:.2}),btn:new ye({color:3817028,roughness:.5}),grip:new ye({color:1710620,roughness:.55}),chrome:new ye({color:10133156,roughness:.25,metalness:.9}),mirror:new ye({color:9082790,roughness:.15,metalness:.9,envMapIntensity:.8}),red:new ye({color:11544092,roughness:.5})},e=(B,D,it,Ct,Z,tt,dt,et=n)=>{let rt=new ft(new De(B,D,it),Ct);return rt.position.set(Z,tt,dt),et.add(rt),rt};e(1.8,.02,.98,t.tub,4.45,.04,0);for(let B of[1,-1])e(1.8,.72,.02,t.tub,4.45,.4,B*.5);e(.02,.72,.98,t.tub,3.58,.4,0),e(.02,.32,.98,t.tub,5.42,.18,0),e(.3,.02,.98,t.tub,5.28,.32,0);function i(B){let D=document.createElement("canvas");D.width=512,D.height=96;let it=D.getContext("2d");it.fillStyle="#25292e",it.fillRect(0,0,512,96);let Ct=B,Z=()=>(Ct=Ct*16807%2147483647)/2147483647,tt=4;for(;tt<500;){let et=60+Math.floor(Z()*70);it.fillStyle="#2f343a",it.fillRect(tt,4,et-5,88),it.strokeStyle="#0d0f11",it.lineWidth=2,it.strokeRect(tt,4,et-5,88);for(let rt=0;rt<4;rt++){let mt=tt+10+Z()*(et-26),gt=14+rt*20;Z()<.5?(it.fillStyle="#111",it.beginPath(),it.arc(mt,gt,6,0,7),it.fill(),it.fillStyle="#ddd",it.fillRect(mt-1,gt-6,2,6)):(it.fillStyle="#0c0c0c",it.fillRect(mt-4,gt-5,8,10),it.fillStyle="#bbb",it.fillRect(mt-1.5,gt-8,3,7)),it.fillStyle="rgba(230,230,230,0.6)",it.fillRect(mt+9,gt-1,12,2)}tt+=et}let dt=new Bi(D);return dt.colorSpace=dn,dt}for(let B of[1,-1]){let D=e(1.05,.38,.15,t.panel,4.42,.28,B*.41),it=new ft(new ui(1,.16),new ye({map:i(B>0?7:13),roughness:.7}));it.rotation.x=-Math.PI/2,it.position.set(4.42,.472,B*.41),n.add(it);for(let Ct=0;Ct<8;Ct++){let Z=new ft(new on(.008,.009,.014,10),t.grip);Z.position.set(4+Ct*.1,.48,B*(.37+Ct%3*.025)),n.add(Z)}}let s=new ne;s.position.set(5.12,.58,0),s.rotation.z=14*Oe,n.add(s),e(.03,.46,.58,t.panel,0,-.01,0,s),e(.3,.035,.62,t.panel,5.1,.842,0),e(.12,.05,.58,t.panel,5.17,.812,0);let r={};function o(B,D,it,Ct,Z,tt,dt,et=0){let rt=document.createElement("canvas");rt.width=Ct,rt.height=Z;let mt=rt.getContext("2d"),gt=new Bi(rt);gt.colorSpace=dn;let Ht=e(.012,it+.04,D+.04,t.bezel,-.018,dt,tt,s),st=new ft(new ui(D,it),new Xe({map:gt,toneMapped:!0}));st.rotation.y=-Math.PI/2,st.position.set(-.026,dt,tt),st.userData.fx=!0,s.add(st);for(let z=0;z<et;z++){let Ft=z%5/4-.5,pt=Math.floor(z/5),Nt=[[Ft*D,it/2+.013],[D/2+.013,-Ft*it],[-Ft*D,-it/2-.013],[-D/2-.013,Ft*it]][pt];e(.012,.012,.016,t.btn,-.026,dt+Nt[1],tt+Nt[0],s)}let ot=new Le;ot.position.set(-.03,dt,tt),s.add(ot),r[B]={c:rt,ctx:mt,tex:gt,anchor:ot}}o("lad",.483,.254,2048,1076,0,-.03,0),o("ufcd",.15,.07,256,120,0,.155,0),o("caution",.08,.045,160,88,-.2,.155,0);let a=(B,D,it,Ct,Z)=>{let tt=document.createElement("canvas");tt.width=D*2,tt.height=it*2;let dt=tt.getContext("2d");dt.scale(2,2);let et=new Le;et.position.set(-.03,Ct,Z),s.add(et),r[B]={c:tt,ctx:dt,tex:{},anchor:et}};a("ddiL",256,256,.024,-.18),a("ddiR",256,256,-.095,-.18),a("mpcd",320,256,-.014,0);{let B=new Le;B.position.set(-.03,-.036,.182),s.add(B),r.stores={anchor:B}}for(let B=0;B<3;B++)for(let D=0;D<2;D++)e(.01,.016,.022,t.btn,-.024,.18-B*.022,-.14+D*.026,s);let l=new ne;s.add(l);let c={};{let B=(et,rt,mt)=>{let gt=document.createElement("canvas");gt.width=et,gt.height=rt;let Ht=gt.getContext("2d");mt(Ht,et,rt);let st=new Bi(gt);return st.colorSpace=dn,{c:gt,x:Ht,t:st}},D=(et,rt,mt,gt,Ht,st)=>B(160,160,ot=>{ot.fillStyle="#0b0c0d",ot.beginPath(),ot.arc(80,80,78,0,7),ot.fill(),ot.strokeStyle="#e6e6e0",ot.fillStyle="#e6e6e0",ot.textAlign="center",ot.textBaseline="middle";for(let z=0;z<=gt+1e-6;z+=st){let Ft=-Math.PI/2+z/gt*mt,pt=Math.abs(z/Ht-Math.round(z/Ht))<1e-6;ot.lineWidth=pt?3:1.5,ot.beginPath(),ot.moveTo(80+Math.cos(Ft)*(pt?56:62),80+Math.sin(Ft)*(pt?56:62)),ot.lineTo(80+Math.cos(Ft)*70,80+Math.sin(Ft)*70),ot.stroke()}ot.font="bold 17px monospace",et.forEach(([z,Ft])=>{let pt=-Math.PI/2+z/gt*mt;ot.fillText(Ft,80+Math.cos(pt)*43,80+Math.sin(pt)*43)}),ot.font="12px monospace",ot.fillStyle="#9aa0a0",ot.fillText(rt,80,108)}),it=(et,rt)=>{let mt=new ft(new Ls(.028,28),new Xe({map:et}));mt.rotation.y=-Math.PI/2,mt.position.set(-.024,.155,rt),mt.userData.fx=!0,s.add(mt);let gt=new ft(new mr(.03,.004,6,24),t.bezel);return gt.rotation.y=Math.PI/2,gt.position.set(-.022,.155,rt),s.add(gt),mt},Ct=(et,rt,mt=15921898)=>{let gt=new ne;gt.position.set(-.0262,.155,et),s.add(gt);let Ht=new ft(new De(.0012,rt,.0026),new Xe({color:mt}));Ht.position.y=rt*.42,Ht.userData.fx=!0,gt.add(Ht);let st=new ft(new on(.0035,.0035,.002,10),new Xe({color:2236962}));return st.rotation.z=Math.PI/2,st.userData.fx=!0,gt.add(st),gt};it(D([[0,"0"],[100,"1"],[200,"2"],[300,"3"],[400,"4"],[500,"5"],[600,"6"],[700,"7"]],"KT x100",Math.PI*1.83,800,100,50).t,.11),c.asi=Ct(.11,.024);let Z=B(128,512,et=>{et.fillStyle="#3f86c2",et.fillRect(0,0,128,256),et.fillStyle="#6b4a2a",et.fillRect(0,256,128,256),et.fillStyle="#fff",et.fillRect(0,254,128,4),et.font="bold 14px monospace",et.textAlign="center",et.textBaseline="middle";for(let rt=-80;rt<=80;rt+=10){if(!rt)continue;let mt=256-rt*(256/90);et.fillRect(64-(rt%20?10:22),mt-1,rt%20?20:44,2),rt%20||(et.fillText(Math.abs(rt),18,mt),et.fillText(Math.abs(rt),110,mt))}});Z.t.wrapS=Ni,Z.t.center.set(.5,.5),c.adi=Z.t,it(Z.t,.17);let tt=new ft(new De(.001,.0025,.03),new Xe({color:16763955}));tt.position.set(-.0262,.155,.17),tt.userData.fx=!0,s.add(tt),it(D([[0,"0"],[100,"1"],[200,"2"],[300,"3"],[400,"4"],[500,"5"],[600,"6"],[700,"7"],[800,"8"],[900,"9"]],"AGL FT",Math.PI*2*.999,1e3,100,20).t,.23),c.alt=Ct(.23,.022),c.drum=B(96,32,()=>{}),c.drumV=-1;let dt=new ft(new ui(.022,.0075),new Xe({map:c.drum.t}));dt.rotation.y=-Math.PI/2,dt.position.set(-.0258,.147,.23),dt.userData.fx=!0,s.add(dt),c.v={asi:0,alt:0,p:0,r:0}}let h=new Le;h.position.set(-.03,.155,.17),s.add(h),e(.012,.03,.09,t.bezel,-.02,-.205,.17,s);let u=[];for(let B=0;B<3;B++){let D=e(.006,.016,.018,new Xe({color:2234888}),-.028,-.205,.145+B*.025,s);u.push(D)}let d=new ne;d.position.set(-.02,-.205,-.22),s.add(d),e(.06,.012,.012,t.chrome,-.03,0,0,d);let f=new ft(new on(.022,.022,.016,16),new ye({color:15263976,roughness:.4}));f.rotation.z=Math.PI/2,f.position.x=-.065,d.add(f);let g=new Le;g.position.x=-.065,d.add(g);let y=new ne;y.position.set(5,.868,0),n.add(y),e(.12,.05,.2,t.bezel,.03,0,0,y);let m=[];for(let B of[0,.025]){let D=new ft(new ui(.26,.24),new Xe({color:6265464,transparent:!0,opacity:.045,fog:!1,depthWrite:!1,side:ke}));D.rotation.y=Math.PI/2,D.rotation.x=0,D.position.set(-.02+B,.202,0),D.userData.fx=!0,y.add(D),m.push(D)}for(let B of[.22,.5,.78]){let{p:D,n:it}=c0(3.86,B);D.addScaledVector(it,-.045),e(.075,.032,.008,t.mirror,D.x,D.y,D.z).lookAt(d0)}let p=new ne;p.position.set(4.72,.16,0),n.add(p);let _=new ft(new us(.06,.08,12),t.grip);_.position.y=.02,p.add(_);let x=new ft(new on(.012,.014,.34,10),t.chrome);x.position.y=.2,p.add(x);let v=new ne;v.position.y=.4,v.rotation.z=.15,p.add(v);let A=new ft(new Ds(.022,.09,4,10),t.grip);A.scale.set(1.15,1,.9),v.add(A),e(.02,.012,.016,t.btn,.012,.075,0,v),e(.012,.012,.012,t.red,-.01,.072,.016,v),e(.012,.03,.01,t.btn,.03,.02,0,v),e(.03,.006,.02,t.btn,-.02,-.05,0,v);let S=new Le;S.position.set(-.005,.01,.02),v.add(S);let C=new ne;C.position.set(4.45,.47,-.4),n.add(C);let I=[];for(let B of[-.022,.022]){let D=new ne;D.position.z=B,C.add(D),e(.014,.13,.012,t.chrome,0,.065,0,D);let it=new ft(new Ds(.024,.05,4,10),t.grip);it.rotation.x=Math.PI/2,it.position.set(0,.14,0),it.scale.set(1.1,.9,1),D.add(it),I.push(D)}let w=new Le;w.position.set(0,.16,.01),I[1].add(w),e(.25,.006,.06,t.bezel,.03,0,0,C),e(.004,.02,.07,t.red,.07,.01,0,C);let b=[];for(let B of[1,-1]){let D=e(.03,.12,.08,t.grip,5.32,.16,B*.14);b.push(D)}let T=(()=>{let B=document.createElement("canvas");B.width=64,B.height=8;let D=B.getContext("2d");for(let Ct=0;Ct<8;Ct++)D.fillStyle=Ct%2?"#111":"#e0b828",D.fillRect(Ct*8,0,8,8);let it=new Bi(B);return it.wrapS=ar,it.repeat.set(3,1),it.colorSpace=dn,it})(),U=new ft(new mr(.06,.01,6,24,Math.PI*1.4),new ye({map:T,roughness:.5}));U.position.set(4.28,.36,0),U.rotation.set(0,Math.PI/2,Math.PI*.8),n.add(U),cf.attachHands(v,I[1]),n.traverse(B=>{B.isMesh&&!B.userData.fx&&(B.castShadow=!1,B.receiveShadow=!0)});let N=new F,k=new Me,q={pitch:0,roll:0,thr:.8,yaw:0};function G(B,D){let it=1-Math.exp(-12*D);{let tt=Df(),dt=B.v*jp,et=Math.max(0,eM(B.pos)*Jp),rt=c.v,mt=1-Math.exp(-8*D);rt.asi=yt(rt.asi,dt,mt),rt.alt=yt(rt.alt,et,mt),rt.p=yt(rt.p,tt.pitch,mt),rt.r=rt.r+((tt.bank-rt.r+540)%360-180)*mt,c.asi.rotation.x=at(rt.asi/800,0,1)*Math.PI*1.83,c.alt.rotation.x=rt.alt%1e3/1e3*Math.PI*2,c.adi.repeat.set(1,.36),c.adi.offset.set(0,at(rt.p,-85,85)/180),c.adi.rotation=rt.r*Oe;let gt=Math.round(rt.alt/10)*10;if(gt!==c.drumV){c.drumV=gt;let Ht=c.drum.x;Ht.fillStyle="#050505",Ht.fillRect(0,0,96,32),Ht.fillStyle="#f2f2ea",Ht.font="bold 24px monospace",Ht.textAlign="center",Ht.textBaseline="middle",Ht.fillText(String(Math.min(9999,gt)).padStart(4,"0"),48,17),c.drum.t.needsUpdate=!0}}q.pitch=yt(q.pitch,at(B.q*.9+(B.n-1)*.012,-.25,.32),it),q.roll=yt(q.roll,at(B.p*.07,-.3,.3),it),q.thr=yt(q.thr,B.thr,it),q.yaw=yt(q.yaw,at(-B.r*1.5,-1,1),it),p.rotation.set(q.roll,0,q.pitch,"XZY");let Ct=B.thr,Z=Ct<=.85?yt(-30,12,at((Ct-.3)/.55)):yt(12,26,(Ct-.85)/.15);I.forEach(tt=>tt.rotation.z=-Z*Oe),b[0].position.x=5.32+q.yaw*.04,b[1].position.x=5.32-q.yaw*.04,Zt.updateMatrixWorld(!0),cf.updateArms()}let ut=(()=>{let B=document.createElement("canvas");B.width=320,B.height=256;let D=B.getContext("2d");D.fillStyle="#1c1a14",D.fillRect(0,0,320,256);let it=900,Ct=Ee.maxX-Ee.minX+it*2,Z=Ee.maxZ-Ee.minZ+it*2,tt=Math.min(300/Ct,200/Z),dt=(mt,gt)=>[160+(mt-(Ee.minX+Ee.maxX)/2)*tt,140+(gt-(Ee.minZ+Ee.maxZ)/2)*tt];D.strokeStyle="rgba(200,150,90,0.35)",D.lineWidth=7,D.beginPath();for(let mt=0;mt<Ee.n;mt+=40){let[gt,Ht]=dt(Ee.X[mt],Ee.Z[mt]);mt?D.lineTo(gt,Ht):D.moveTo(gt,Ht)}D.stroke(),D.strokeStyle="#4fd3ff",D.lineWidth=1.6,D.beginPath();for(let mt=0;mt<$u.N;mt+=20){let[gt,Ht]=dt($u.pos[mt*3],$u.pos[mt*3+2]);mt?D.lineTo(gt,Ht):D.moveTo(gt,Ht)}D.stroke();let[et,rt]=dt(cn.x,cn.z);return D.strokeStyle="#ff5e5b",D.lineWidth=2,D.beginPath(),D.arc(et,rt,7,0,7),D.stroke(),{c:B,map:dt}})();function K(B){{let{ctx:D}=r.ddiL,it=256,Ct=256;D.save(),D.fillStyle="#000",D.fillRect(0,0,it,Ct),D.translate(it/2,Ct/2),D.rotate(-B.bank*Oe);let Z=B.pitch*3.2;D.fillStyle="#1f5f9e",D.fillRect(-300,-600+Z,600,600),D.fillStyle="#6b4320",D.fillRect(-300,Z,600,600),D.strokeStyle="#fff",D.lineWidth=2,D.fillStyle="#fff",D.font="12px monospace",D.textAlign="center";for(let tt=-40;tt<=40;tt+=10){let dt=Z-tt*3.2;D.beginPath(),D.moveTo(tt?-36:-120,dt),D.lineTo(tt?36:120,dt),D.stroke(),tt&&D.fillText(Math.abs(tt),52,dt+4)}D.restore(),D.strokeStyle="#ffd24a",D.lineWidth=3,D.beginPath(),D.moveTo(78,128),D.lineTo(112,128),D.lineTo(120,138),D.moveTo(178,128),D.lineTo(144,128),D.lineTo(136,138),D.stroke(),D.fillStyle="#7dff9a",D.font="bold 16px monospace",D.textAlign="left",D.fillText(Math.round(B.kts),8,24),D.textAlign="right",D.fillText(Math.round(B.agl)+"R",248,24),D.textAlign="center",D.fillText(String(Math.round(B.hdg)).padStart(3,"0"),128,24),D.fillText("G "+B.n.toFixed(1),128,246),D.font="11px monospace",D.fillStyle="#9fb",D.fillText("ADI",128,230),r.ddiL.tex.needsUpdate=!0}{let{ctx:D}=r.ddiR;D.fillStyle="#000",D.fillRect(0,0,256,256),D.fillStyle="#7dff9a",D.font="bold 13px monospace",D.textAlign="center";let it=62+38*at((B.thr-.3)/.55),Ct=420+430*at((B.thr-.3)/.55)+70*B.ab,Z=1100+8200*at((B.thr-.3)/.55)+26e3*B.ab,tt=B.ab>.02?30+55*B.ab:8+12*at((B.thr-.6)/.25),dt=[["N2 %",it.toFixed(0)],["EGT C",Ct.toFixed(0)],["FF PPH",(Z/1e3).toFixed(1)+"K"],["NOZ %",tt.toFixed(0)]];D.fillText("ENG",128,22),D.fillText("L",84,46),D.fillText("R",172,46),dt.forEach(([et,rt],mt)=>{let gt=78+mt*38;D.fillStyle="#9fb",D.fillText(et,128,gt),D.fillStyle="#fff",D.fillText(rt,84,gt),D.fillText(rt,172,gt)}),D.fillStyle=B.ab>.02?"#ffb347":"#2b3a2e",D.fillRect(78,222,100,22),D.fillStyle="#000",D.fillText("A/B",128,238),r.ddiR.tex.needsUpdate=!0}{let{ctx:D}=r.mpcd;D.drawImage(ut.c,0,0);let[it,Ct]=ut.map(B.x,B.z);D.save(),D.translate(it,Ct),D.rotate(B.hdgRad),D.fillStyle="#ffd24a",D.beginPath(),D.moveTo(0,-9),D.lineTo(6,7),D.lineTo(0,3),D.lineTo(-6,7),D.closePath(),D.fill(),D.restore(),D.fillStyle="#9fb",D.font="12px monospace",D.textAlign="left",D.fillText("TSD  "+B.phase,8,18),D.textAlign="right",D.fillText("TGT "+B.tgtKm.toFixed(1),312,18),r.mpcd.tex.needsUpdate=!0}{let{ctx:D}=r.lad,it=1024,Ct=538;D.setTransform(2,0,0,2,0,0),D.fillStyle="#04060a",D.fillRect(0,0,it,Ct),D.fillStyle="#0d1520",D.fillRect(0,0,it,24),D.font="bold 14px monospace",D.textBaseline="middle",["SA","TSD","ENG","STORES","FUEL","IRST","D/L"].forEach((et,rt)=>{D.fillStyle=rt===1?"#3a6f94":"#16212d",D.fillRect(8+rt*86,3,80,18),D.fillStyle="#cfe6ff",D.textAlign="center",D.fillText(et,48+rt*86,13)}),D.textAlign="right",D.fillStyle="#7dff9a",D.fillText("BLK III  "+B.time,it-10,13);let Z=(et,rt,mt,gt,Ht,st)=>{et&&D.drawImage(et,rt,mt,gt,Ht),D.strokeStyle="#2b4458",D.lineWidth=2,D.strokeRect(rt,mt,gt,Ht),D.fillStyle="rgba(12,20,28,0.9)",D.fillRect(rt+1,mt+1,76,18),D.fillStyle="#9fd4ff",D.textAlign="left",D.fillText(st,rt+6,mt+10)};Z(r.ddiL.c,8,32,246,246,"ADI"),Z(r.ddiR.c,8,284,246,246,"ENG"),Z(r.mpcd.c,262,32,510,408,"TSD"),Z(null,262,446,510,84,"D/L"),D.fillStyle="#7dff9a",D.font="13px monospace",D.textAlign="left",D.fillText("TTNT  NET OK   TRK 0   SATCOM  LINK",274,486),D.fillText("PHASE "+B.phase+"   TGT "+B.tgtKm.toFixed(1)+" KM",274,510),Z(null,780,32,236,498,"STORES"),D.font="bold 14px monospace",[["AIM-9X","L1 R1",2],["AIM-120","L3 R3",2],["GBU","L4 R4",B.gbu],["TANK","C 480",1],["IRST",B.ab>.02?"STBY":"SRCH",1]].forEach(([et,rt,mt],gt)=>{let Ht=70+gt*34;D.fillStyle=mt?"#e8f4ff":"#4b5866",D.fillText(et,792,Ht),D.textAlign="right",D.fillText(mt?rt:"REL",1006,Ht),D.textAlign="left"});let dt=Math.max(0,14200-B.secs*23-120*B.ab*B.secs*.05);D.fillStyle="#9fd4ff",D.fillText("FUEL",792,270),D.fillStyle="#7dff9a",D.font="bold 26px monospace",D.fillText((dt/1e3).toFixed(1)+"K",792,302),D.font="13px monospace",D.fillStyle="#9fd4ff",D.fillText("INT "+Math.round(dt-3200),792,330),D.fillText("EXT 3200",792,350),D.fillStyle="#16212d",D.fillRect(792,372,212,14),D.fillStyle="#4fd3ff",D.fillRect(792,372,212*at(dt/14200),14),D.fillStyle="#9fd4ff",D.fillText("G "+B.n.toFixed(1)+"   "+Math.round(B.kts)+" KT",792,420),D.fillText(Math.round(B.agl)+" FT AGL",792,444),r.lad.tex.needsUpdate=!0}{let{ctx:D}=r.ufcd;D.fillStyle="#04120a",D.fillRect(0,0,256,144),D.fillStyle="#7dff9a",D.font="bold 26px monospace",D.textAlign="center",D.fillText("HDG "+String(Math.round(B.hdg)).padStart(3,"0"),128,42),D.font="bold 22px monospace",D.fillText("T "+B.time,128,82),D.font="12px monospace",D.fillStyle="#5fbf7a",["ILS","TCN","D/L","BCN","ON"].forEach((it,Ct)=>D.fillText(it,26+Ct*51,114)),r.ufcd.tex.needsUpdate=!0}{let{ctx:D}=r.caution;D.fillStyle="#080808",D.fillRect(0,0,160,88),D.font="bold 15px monospace",D.textAlign="center";let it=(Ct,Z,tt,dt)=>{D.fillStyle=Ct?dt:"#1d1d1d",D.fillRect(8,tt,144,32),D.fillStyle=Ct?"#111":"#3a3a3a",D.fillText(Z,80,tt+22)};it(B.altLow,"ALT LOW",6,"#ffb000"),it(B.overG,"OVER-G",48,"#ff4a3a"),r.caution.tex.needsUpdate=!0}u[0].material.color.setHex(B.ab>.02?16752688:2234888),u[1].material.color.setHex(3211104),u[2].material.color.setHex(B.altLow||B.overG?16724e3:2234888)}let _t={hud:m[0],lad:r.lad.anchor,ddiL:r.ddiL.anchor,ddiR:r.ddiR.anchor,ufcd:r.ufcd.anchor,mpcd:r.mpcd.anchor,stores:r.stores.anchor,stick:v,throttle:I[0],gear:g,standby:h,eject:U,mirrors:n.children.find(B=>B.material===t.mirror)||y,pedals:b[0]};return{G:n,update:G,drawDisplays:K,anchors:_t,comb:m,hud:y}})(),Ec={uTime:{value:0}};function K_(n){return new je({uniforms:{uTime:Ec.uTime,uAB:{value:0},uPow:{value:0},uInner:{value:n?1:0}},vertexShader:`varying vec2 vUv; varying vec3 vN; varying vec3 vV;
      void main(){ vUv = uv; vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }`,fragmentShader:`uniform float uTime, uAB, uPow, uInner; varying vec2 vUv; varying vec3 vN; varying vec3 vV;
      void main(){
        float a = 1.0 - vUv.y;
        float rim = abs(dot(normalize(vN), normalize(vV)));
        float core = pow(rim, uInner > 0.5 ? 2.6 : 1.3);
        float fade = (1.0 - smoothstep(0.25, 1.0, a)) * smoothstep(0.0, 0.04, a);
        float diam = 0.6 + 0.9 * pow(0.5 + 0.5 * cos(a * 6.2832 * 5.2), 5.0) * (1.0 - a);
        float flick = 0.86 + 0.14 * sin(uTime * 63.0 + a * 37.0) * sin(uTime * 23.0 + a * 11.0);
        vec3 hot = uInner > 0.5 ? vec3(1.6, 1.15, 1.6) : vec3(2.4, 0.95, 0.28);
        vec3 tail = uInner > 0.5 ? vec3(2.0, 0.7, 0.4) : vec3(1.2, 0.35, 0.08);
        vec3 c = mix(hot, tail, a);
        float i = core * fade * flick * (uInner > 0.5 ? diam : 1.0) * mix(0.0, 1.0, uAB * uAB) * uPow;
        gl_FragColor = vec4(c * i, 1.0);
      }`,transparent:!0,depthWrite:!1,blending:hi,side:ke})}var ql=null;function m0(){if(ql)return ql;let n=document.createElement("canvas");n.width=n.height=128;let t=n.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.25,"rgba(255,255,255,0.55)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),ql=new Bi(n),ql}var J_=(()=>{let n=new on(.45,1.6,1,24,1,!0);return n.translate(0,-.5,0),n.rotateZ(-Math.PI/2),n})();function j_(){return new je({uniforms:{uAmt:{value:0},uTime:Ec.uTime},vertexShader:"varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main(){ vUv = uv; vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }",fragmentShader:"uniform float uAmt; varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main(){ float a = 1.0 - vUv.y; float rim = pow(abs(dot(normalize(vN), normalize(vV))), 1.5); float f = smoothstep(0.0, 0.08, a) * (1.0 - smoothstep(0.35, 1.0, a)); gl_FragColor = vec4(uAmt * rim * f, 0.0, 0.0, 1.0); }",transparent:!0,depthWrite:!1,blending:hi,side:ke})}var g0=[];for(let n of u0){let t=new ne;t.position.x=-.82,n.add(t);let e=(l,c,h)=>{let u=new on(l,c,1,28,1,!0);u.translate(0,-.5,0),u.rotateZ(-Math.PI/2);let d=new ft(u,K_(h));return d.userData.fx=!0,d.frustumCulled=!1,t.add(d),d},i=e(.42,.16,!1),s=e(.26,.04,!0),r=[];for(let l=0;l<5;l++){let c=new ft(new Gn(.085,12,8),new Xe({color:new Xt(2.6,1.9,2.3),transparent:!0,blending:hi,depthWrite:!1}));c.userData.fx=!0,c.scale.set(1.8,1,1),t.add(c),r.push(c)}let o=new ra(new xo({map:m0(),color:new Xt(2.2,1.25,.5),transparent:!0,blending:hi,depthWrite:!1,opacity:0}));o.userData.fx=!0,o.position.x=-.25,t.add(o);let a=new ft(J_,j_());a.userData.fx=!0,a.layers.set(2),a.frustumCulled=!1,t.add(a),g0.push({g:t,outer:i,core:s,diamonds:r,hot:n.userData.hot,flash:o,haze:a,nozzle:n})}var x0=n=>new je({uniforms:{uTime:Ec.uTime,uAmt:{value:0},uKind:{value:n}},vertexShader:`varying vec3 vP; varying vec3 vN; varying vec3 vV; varying vec2 vUv;
    void main(){ vP = position; vUv = uv; vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }`,fragmentShader:`uniform float uTime, uAmt, uKind; varying vec3 vP; varying vec3 vN; varying vec3 vV; varying vec2 vUv;
    float h(vec3 p){ p = fract(p*0.3183099 + 0.1); p *= 17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
    float n3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f*f*(3.0-2.0*f);
      return mix(mix(mix(h(i), h(i+vec3(1,0,0)), f.x), mix(h(i+vec3(0,1,0)), h(i+vec3(1,1,0)), f.x), f.y),
                 mix(mix(h(i+vec3(0,0,1)), h(i+vec3(1,0,1)), f.x), mix(h(i+vec3(0,1,1)), h(i+vec3(1,1,1)), f.x), f.y), f.z); }
    void main(){
      float a = 0.0;
      vec3 q = vec3(vP.x * 1.3 + uTime * 26.0, vP.y * 3.0, vP.z * 2.4);
      float n = n3(q) * 0.6 + n3(q * 2.7) * 0.4;
      if (uKind < 0.01) { // LEX vortex tube (sheets use uKind 0.32..1)
        float rim = abs(dot(normalize(vN), normalize(vV)));
        float along = 1.0 - vUv.y;
        a = pow(rim, 2.0) * smoothstep(0.0, 0.12, along) * (1.0 - smoothstep(0.55, 1.0, along)) * (0.35 + 0.9 * n);
      } else { // wing upper-surface condensation sheet
        float z = abs(vP.z);
        float le = 0.988 - 0.532 * z, te = -4.547 + 0.039 * z;
        float inW = smoothstep(1.0, 1.6, z) * (1.0 - smoothstep(5.6, 6.3, z));
        float chord = (1.0 - smoothstep(le - 0.5, le + 0.1, vP.x)) * smoothstep(te + 0.6, te + 1.6, vP.x);
        float fus = (1.0 - smoothstep(0.6, 1.4, z)) * (1.0 - smoothstep(0.2, 1.6, vP.x)) * smoothstep(-3.5, -1.0, vP.x) * 0.7;
        a = max(inW * chord, fus) * (0.25 + 1.0 * n) * uKind;
      }
      gl_FragColor = vec4(vec3(1.0, 1.0, 1.02) * 1.15, clamp(a * uAmt, 0.0, 0.85));
    }`,transparent:!0,depthWrite:!1,side:ke}),oc={lex:[],sheet:[]};for(let n of[1,-1]){let t=new on(.12,.9,9,20,1,!0);t.translate(0,-4.5,0),t.rotateZ(-Math.PI/2);let e=new ft(t,x0(0));e.position.set(3.7,.44,n*1),e.rotation.y=n*-.2,e.rotation.x=0,e.userData.fx=!0,e.renderOrder=4,Zt.add(e),oc.lex.push(e)}for(let n=0;n<5;n++){let t=new ui(7,13,1,1);t.rotateX(-Math.PI/2),t.translate(-1.6,0,0);let e=new ft(t,x0(1-n*.17));e.position.y=.2+n*.14,e.userData.fx=!0,e.renderOrder=4,Zt.add(e),oc.sheet.push(e)}var Io=class{constructor(t=60,e=.5){this.n=t,this.w=e,this.pts=[],this.life=.6;let i=new He;this.pos=new Float32Array(t*2*3),this.al=new Float32Array(t*2),i.setAttribute("position",new rn(this.pos,3)),i.setAttribute("aA",new rn(this.al,1));let s=[];for(let r=0;r<t-1;r++){let o=r*2;s.push(o,o+1,o+2,o+1,o+3,o+2)}i.setIndex(s),this.mesh=new ft(i,new je({vertexShader:"attribute float aA; varying float vA; void main(){ vA = aA; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"varying float vA; void main(){ gl_FragColor = vec4(vec3(1.0), vA); }",transparent:!0,depthWrite:!1,side:ke})),this.mesh.frustumCulled=!1,this.mesh.userData.fx=!0,me.add(this.mesh)}reset(){this.pts.length=0}push(t,e,i){this.pts.unshift({p:t.clone(),a:e,t:i}),this.pts.length>this.n&&this.pts.pop()}update(t,e){let i=this.pts,s=new F,r=new F,o=new F;for(let a=0;a<this.n;a++){let l=Math.min(a,i.length-1);if(l<0){this.al[a*2]=this.al[a*2+1]=0;continue}let c=i[l],h=i[Math.min(l+1,i.length-1)],u=i[Math.max(l-1,0)];o.subVectors(u.p,h.p),o.lengthSq()<1e-6&&o.set(1,0,0),s.subVectors(t,c.p),r.crossVectors(o,s).normalize();let d=(e-c.t)/this.life,f=this.w*(1+d*4),g=Ue(6,40,s.length()),y=a<i.length?c.a*Math.pow(at(1-d),1.5)*Math.min(1,a/3)*g:0;this.pos.set([c.p.x+r.x*f,c.p.y+r.y*f,c.p.z+r.z*f,c.p.x-r.x*f,c.p.y-r.y*f,c.p.z-r.z*f],a*6),this.al[a*2]=this.al[a*2+1]=y*.55}this.mesh.geometry.attributes.position.needsUpdate=!0,this.mesh.geometry.attributes.aA.needsUpdate=!0}},pf=[new Io(60,.11),new Io(60,.11),new Io(40,.22),new Io(40,.22)],Pf=new Le;Pf.position.set(h0(4.08),.05,4.08);Lr.L.w.add(Pf);var If=new Le;If.position.set(h0(4.08),.05,4.08);Lr.R.w.add(If);var Q_=[Lr.L.tip,Lr.R.tip,Pf,If],qt={pos:Et(),quat:new pn,vel:Et(250,0,0),v:250,n:1,aoa:2,thr:.8,ab:0,p:0,q:0,r:0},tM={stab:0,dstab:0,ail:0,flap:0,lef:0,rud:0},v0=Et(),Xs=Et(),kp=-1,eM=n=>n.y-Ae(n.x,n.z),Df=()=>{let n=Xs.set(1,0,0).applyQuaternion(qt.quat),t=Et(0,0,1).applyQuaternion(qt.quat),e=v0.set(0,1,0).applyQuaternion(qt.quat);return{pitch:Math.asin(at(n.y,-1,1))/Oe,bank:Math.atan2(-t.y,e.y)/Oe,hdg:(Math.atan2(n.x,-n.z)/Oe+360)%360}};Zt.traverse(n=>{n.isMesh&&!n.userData.fx&&n.layers.enable(4),n.layers.mask!==4&&n.layers.enable(5)});qn.layers.enable(5);va.layers.enable(5);function mf(n,t){Zt.position.copy(qt.pos),Zt.quaternion.copy(qt.quat),Zt.updateMatrixWorld(!0),l0.value.copy(Zt.matrixWorld).invert();let e=1-Math.exp(-10*n),i=tM;i.stab=yt(i.stab,at(1.1*(qt.n-1)+16*qt.q,-12,20),e),i.dstab=yt(i.dstab,at(qt.p*2.4,-9,9),e),i.ail=yt(i.ail,at(qt.p*7.5,-25,25),e),i.flap=yt(i.flap,at((qt.aoa-4)*1.1,0,22),e),i.lef=yt(i.lef,at((qt.aoa-2)*1.25,0,26),e),i.rud=yt(i.rud,at(-qt.r*25+qt.p*1.2,-18,18),e),Xn.stabR.userData.set((i.stab+i.dstab)*Oe),Xn.stabL.userData.set((i.stab-i.dstab)*Oe),Xn.ailR.userData.set((-i.ail+i.flap*.25)*Oe),Xn.ailL.userData.set((i.ail+i.flap*.25)*Oe),Xn.flapR.userData.set((i.flap-i.ail*.35)*Oe),Xn.flapL.userData.set((i.flap+i.ail*.35)*Oe),Xn.lefR.userData.set(-i.lef*Oe),Xn.lefL.userData.set(-i.lef*Oe),Xn.rudR.userData.set(i.rud*Oe),Xn.rudL.userData.set(i.rud*Oe);let s=qt.ab,r=at((qt.thr-.3)/.55),o=yt(yt(7,13,r),-3,Ue(0,.5,s))*Oe;for(let g of g0){let y=.4+7.5*s*(.75+.25*Ue(.3,1,s));g.g.scale.set(1,1+s*.15,1+s*.15),g.outer.scale.x=y,g.core.scale.x=y*.85,g.outer.material.uniforms.uAB.value=g.core.material.uniforms.uAB.value=s,g.outer.material.uniforms.uPow.value=s*2.4,g.core.material.uniforms.uPow.value=s*3,g.outer.visible=g.core.visible=s>.01,g.diamonds.forEach((p,_)=>{p.position.x=-(.55+_*.95)*(y/6.4),p.material.opacity=Ue(.25+_*.1,.7+_*.06,s)*(1-_/5)*(.7+.3*Math.sin(t*40+_)),p.visible=s>.2,p.scale.set(3.2*(1-_*.1),1-_*.12,1-_*.12)});let m=.06+.5*r*r;g.hot.material.color.setRGB(m*1.8+7*s,m*.44+2.8*s,m*.1+.7*s),g.flash.visible=s>.05,g.flash.material.opacity=.35*s*(.85+.15*Math.sin(t*57)),g.flash.scale.setScalar(1.6+s),g.haze.visible=!1,g.nozzle.userData.petals.forEach(p=>p.rotation.z=o)}let a=qt.v/340,l=Ue(6,8.8,Math.abs(qt.n))*Ue(.5,.75,a),c=Ue(8,15,qt.aoa)+Ue(5.5,8.5,qt.n)*.5;oc.sheet.forEach(g=>{g.material.uniforms.uAmt.value=l*.42,g.visible=l>.01}),oc.lex.forEach(g=>{g.material.uniforms.uAmt.value=at(c)*.45,g.visible=c>.01});let h=Ue(4.2,7,Math.abs(qt.n));t-kp>.012&&(Q_.forEach((g,y)=>{g.getWorldPosition(Xs),pf[y].push(Xs,Zt.visible?y<2?h:h*.6*Ue(6,8.5,Math.abs(qt.n)):0,t)}),kp=t),pf.forEach(g=>g.update(Dt.position,t)),ie.strobe.color.setScalar(Math.sin(t*7)>.93?10:.05);let u=Df(),d=Gi.userData.head,f=Math.abs(u.bank)>22&&Math.abs(qt.n)>2?at(u.bank*Oe,-1.2,1.2)*.5:0;d.rotation.y=Re(d.rotation.y,-f,3,n),d.rotation.z=Re(d.rotation.z,at((qt.n-1)*.03,0,.25),4,n),cf.lean(qt,n),p0.update(qt,n),sf.value=Re(sf.value,w_(qt.pos.x,qt.pos.y,qt.pos.z),8,n),qn.position.copy(qt.pos).addScaledVector(Yi,45),qn.target.position.copy(qt.pos)}var y0=()=>{pf.forEach(n=>n.reset())},_0=(()=>{let t=new Uint8Array(65536),e=yc(3),i={},s=(a,l,c,h)=>{let u=a+","+(l%a+a)%a+","+(c%a+a)%a+","+h;return i[u]??=e()},r=(a,l,c,h)=>{let u=l*a,d=c*a,f=Math.floor(u),g=Math.floor(d),y=u-f,m=d-g;return y=y*y*(3-2*y),m=m*m*(3-2*m),yt(yt(s(a,f,g,h),s(a,f+1,g,h),y),yt(s(a,f,g+1,h),s(a,f+1,g+1,h),y),m)};for(let a=0;a<128;a++)for(let l=0;l<128;l++)for(let c=0;c<2;c++){let h=l/128,u=a/128;t[(a*128+l)*4+c]=255*at(r(4,h,u,c)*.5+r(9,h,u,c)*.28+r(19,h,u,c)*.15+r(41,h,u,c)*.09),t[(a*128+l)*4+3]=255}let o=new fr(t,128,128);return o.wrapS=o.wrapT=ar,o.magFilter=zn,o.minFilter=zi,o.generateMipmaps=!0,o.needsUpdate=!0,o})(),un=(()=>{let e=new Float32Array(52e3),i=0,s=new zs;s.setAttribute("position",new ae([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),s.setIndex([0,1,2,0,2,3]);let r=(f,g)=>{let y=new ti(new Float32Array(2600*g),g);return y.setUsage(Mo),s.setAttribute(f,y),y},o=r("aP",4),a=r("aC",4),l=r("aM",4),c=new je({uniforms:{...yn,tN:{value:_0}},transparent:!0,depthWrite:!1,blending:zu,blendSrc:Fu,blendDst:na,blendEquation:ss,vertexShader:`attribute vec4 aP, aC, aM; varying vec2 vQ; varying vec4 vC, vM; varying vec3 vW, vR, vU; void main(){ vQ = position.xy; vC = aC; vM = aM; float a = aM.z; vec2 r = vec2(cos(a)*vQ.x - sin(a)*vQ.y, sin(a)*vQ.x + cos(a)*vQ.y);
      vec4 mv = viewMatrix*vec4(aP.xyz, 1.0); mv.xy += r*aP.w; vC.a *= smoothstep(1.0, 6.0 + aP.w*0.8, -mv.z); vW = aP.xyz; vR = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]); vU = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
      vQ = position.xy; gl_Position = projectionMatrix*mv; }`,fragmentShader:`varying vec2 vQ; varying vec4 vC, vM; varying vec3 vW, vR, vU; uniform sampler2D tN; ${Nr}
      void main(){ float r = length(vQ); if (r > 1.0) discard; vec2 nuv = vQ*0.32 + vM.w*vec2(7.13, 3.7) + vec2(0.0, vM.y*0.12); float a0 = texture2D(tN, nuv).r, a1 = texture2D(tN, nuv*2.3 + 0.3).g; float d = clamp((a0*0.6 + a1*0.4 - 0.5)*2.3 + 0.5, 0.0, 1.0);
        float s = smoothstep(1.0, 0.45, r + (0.5 - d)*0.75); float dens = clamp(s*(0.45 + 1.1*d), 0.0, 1.0);
        float a = vM.z; vec2 q = vec2(cos(a)*vQ.x - sin(a)*vQ.y, sin(a)*vQ.x + cos(a)*vQ.y); vec3 vf = normalize(cross(vR, vU)); vec3 n = normalize(vR*q.x + vU*q.y + vf*(0.7 - 0.5*r) + vec3(d - 0.45)*0.8);
        float w = 0.5 + 0.5*dot(n, uSunDir); vec3 c = vC.rgb*(uSunCol*(0.12 + 0.62*w*w) + uAmb*0.75 + uBounce*0.7)*(0.35 + 1.1*d);
        float heat = vM.x; float h = heat*(0.12 + 1.35*d*d)*smoothstep(1.05, 0.2, r); vec3 fire = vec3(1.0, 0.0, 0.0)*0.0 + vec3(6.5, 1.5, 0.18)*pow(h, 1.5) + vec3(4.0, 3.6, 1.6)*min(pow(h, 4.0), 4.0);
        float al = dens*vC.a; c = applyFog(c, vW); gl_FragColor = vec4(c*al + fire*al*(0.6 + 0.4*heat), al*(1.0 - 0.75*clamp(heat, 0.0, 1.0))); }`}),h=new ft(s,c);h.frustumCulled=!1,h.renderOrder=6,me.add(h);let u=new Float32Array(2600),d=new Uint16Array(2600);return{get n(){return i},add(f,g,y,m,p,_,x,v,A,S,C,I,w,b=0,T=1,U=0,N=0){if(i>=2600){let q=Math.random()*2600|0;i--,e.copyWithin(q*20,i*20,i*20+20)}let k=i++*20;e.set([f,g,y,m,p,_,N,x,v,A,S,C,I,w,b,0,T,U,Math.random(),Math.random()*6.28],k)},step(f){for(let g=0;g<i;g++){let y=g*20;if(e[y+6]+=f,e[y+6]>=e[y+7]){i--,g<i&&e.copyWithin(y,i*20,i*20+20),g--;continue}let m=Math.exp(-e[y+16]*f);e[y+3]*=m,e[y+4]=e[y+4]*m+e[y+17]*f,e[y+5]*=m,e[y]+=e[y+3]*f,e[y+1]+=e[y+4]*f,e[y+2]+=e[y+5]*f}},draw(f){f.getWorldDirection(Xs);let g=f.position.x,y=f.position.y,m=f.position.z;for(let x=0;x<i;x++){let v=x*20;u[x]=(e[v]-g)*Xs.x+(e[v+1]-y)*Xs.y+(e[v+2]-m)*Xs.z,d[x]=x}let p=d.subarray(0,i).sort((x,v)=>u[v]-u[x]),_=0;for(let x=0;x<i;x++){let v=p[x]*20;if(u[p[x]]<-30)continue;let A=e[v+6]/e[v+7],S=1-(1-A)*(1-A),C=yt(e[v+8],e[v+9],S),I=e[v+13]*Math.min(1,A*14)*(1-A)**1.3;o.array.set([e[v],e[v+1],e[v+2],C],_*4),a.array.set([e[v+10],e[v+11],e[v+12],I],_*4),l.array.set([e[v+14]*Math.max(0,1-A*(e[v+14]>.9?1.45:4.5)),e[v+6],e[v+19]+e[v+6]*(e[v+18]-.5)*.9,e[v+18]],_*4),_++}s.instanceCount=_;for(let x of[o,a,l])x.clearUpdateRanges(),x.addUpdateRange(0,_*4),x.needsUpdate=!0;h.visible=_>0},clear(){i=0}}})(),ri=(()=>{let t=new zs;t.setAttribute("position",new ae([0,-1,0,1,-1,0,1,1,0,0,1,0],3)),t.setIndex([0,1,2,0,2,3]);let e=new ti(new Float32Array(900*4),4),i=new ti(new Float32Array(900*3),3),s=new ti(new Float32Array(900*3),3);t.setAttribute("aA",e),t.setAttribute("aB",i),t.setAttribute("aC",s);let r=new je({transparent:!0,depthWrite:!1,blending:hi,uniforms:{},vertexShader:"attribute vec4 aA; attribute vec3 aB, aC; varying vec3 vC; varying vec2 vQ; void main(){ vec4 a = viewMatrix*vec4(aA.xyz,1.0), b = viewMatrix*vec4(aB,1.0); vec4 p = mix(a, b, position.x); vec2 d = normalize((b.xy/max(-b.z,1.0) - a.xy/max(-a.z,1.0)) + vec2(1e-5)); float w = aA.w + 0.0011*max(-p.z, 0.0); p.xy += vec2(-d.y, d.x)*position.y*w; vC = aC*min(1.0, aA.w*3.0/w + 0.25); vQ = position.xy; gl_Position = projectionMatrix*p; }",fragmentShader:"varying vec3 vC; varying vec2 vQ; void main(){ float e = 1.0 - abs(vQ.y); float t = smoothstep(0.0, 0.15, vQ.x)*(1.0 - 0.0*vQ.x); gl_FragColor = vec4(vC*(e*e + 2.0*pow(e, 8.0))*t*vQ.x, 1.0); }"}),o=new ft(t,r);o.frustumCulled=!1,o.renderOrder=7,me.add(o);let a=0,l=[];return{begin(){a=0},line(c,h,u,d,f,g,y,m,p,_){a>=900||(e.array.set([c,h,u,y],a*4),i.array.set([d,f,g],a*3),s.array.set([m,p,_],a*3),a++)},spark(c,h,u,d=.12,f=[9,4.2,1.2]){l.length<360&&l.push({x:c.x,y:c.y,z:c.z,vx:h.x,vy:h.y,vz:h.z,t:0,life:u,w:d,col:f})},step(c){for(let h=l.length-1;h>=0;h--){let u=l[h];if(u.t+=c,u.t>u.life){l[h]=l[l.length-1],l.pop();continue}u.vy-=14*c;let d=Math.exp(-.7*c);u.vx*=d,u.vy*=d,u.vz*=d,u.x+=u.vx*c,u.y+=u.vy*c,u.z+=u.vz*c}},end(){for(let c of l){let h=1-c.t/c.life;this.line(c.x-c.vx*.035,c.y-c.vy*.035,c.z-c.vz*.035,c.x,c.y,c.z,c.w,c.col[0]*h,c.col[1]*h*h,c.col[2]*h*h)}t.instanceCount=a,o.visible=a>0,e.needsUpdate=i.needsUpdate=s.needsUpdate=!0},clear(){l.length=0}}})(),Do=(()=>{let t=new zs;t.setAttribute("position",new ae([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]);let e=new ti(new Float32Array(420*4),4),i=new ti(new Float32Array(420),1);e.setUsage(Mo),i.setUsage(Mo),t.setAttribute("aA",e),t.setAttribute("aB",i);let s=new je({transparent:!0,depthWrite:!1,blending:hi,vertexShader:"attribute vec4 aA; attribute float aB; varying vec2 vQ; varying float vB; void main(){ vec4 p = viewMatrix*vec4(aA.xyz, 1.0); vB = aB*smoothstep(2.0, 11.0, -p.z); p.xy += position.xy*(aA.w + 0.004*max(-p.z, 0.0)); vQ = position.xy; gl_Position = projectionMatrix*p; }",fragmentShader:"varying vec2 vQ; varying float vB; void main(){ float r = length(vQ); if (r > 1.0) discard; float e = 1.0 - r, k = smoothstep(0.24, 0.08, r), s = max(0.0, 1.0 - abs(vQ.y)*16.0)*e*e + max(0.0, 1.0 - abs(vQ.x)*16.0)*e*e*0.6; gl_FragColor = vec4((vec3(16.0, 13.0, 8.5)*k + vec3(5.0, 2.3, 0.7)*pow(e, 4.0) + vec3(3.0, 1.7, 0.8)*s)*vB, 1.0); }"}),r=new ft(t,s);r.frustumCulled=!1,r.renderOrder=8,me.add(r);let o=0;return{begin(){o=0},add(a,l,c){o>=420||(e.array.set([a.x,a.y,a.z,l],o*4),i.array[o++]=c)},end(){t.instanceCount=o,r.visible=o>0,e.needsUpdate=i.needsUpdate=!0}}})(),ac=class n{constructor(t=110){this.n=t;let e=new He;this.pos=new Float32Array(t*6),this.a=new Float32Array(t*4),e.setAttribute("position",new rn(this.pos,3)),e.setAttribute("aA",new rn(this.a,2));let i=[];for(let s=0;s<t-1;s++){let r=s*2;i.push(r,r+1,r+2,r+1,r+3,r+2)}e.setIndex(i),this.m=new je({uniforms:{...yn,tN:{value:_0},uC:{value:Et(1,1,1)}},transparent:!0,depthWrite:!1,side:ke,vertexShader:"attribute vec2 aA; varying vec2 vA; varying vec3 vW; varying float vS; void main(){ vA = aA; vS = float(gl_VertexID % 2)*2.0 - 1.0; vW = position; gl_Position = projectionMatrix*viewMatrix*vec4(position, 1.0); }",fragmentShader:`varying vec2 vA; varying vec3 vW; varying float vS; uniform vec3 uC; uniform sampler2D tN; ${Nr} void main(){ float n = texture2D(tN, vec2(vA.y*0.018, vS*0.22)).r*0.6 + texture2D(tN, vec2(vA.y*0.05, vS*0.4 + 0.5)).g*0.4; float e = smoothstep(1.0, 0.2, abs(vS) + (n - 0.45)*0.9); vec3 c = uC*(uSunCol*(0.28 + 0.12*vS) + uAmb*0.8)*(0.7 + 0.5*n); gl_FragColor = vec4(applyFog(c, vW), e*vA.x*(0.5 + 0.8*n)); }`}),this.mesh=new ft(e,this.m),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,this.mesh.visible=!1,me.add(this.mesh),this.P=[],this.busy=!1,this.live=!1}start(t={}){return this.P.length=0,this.busy=this.live=!0,this.w0=t.w0??.7,this.w1=t.w1??4.5,this.life=t.life??3.2,this.al=t.a??.8,this.len=0,this.tl=-1,this.m.uniforms.uC.value.set(...t.c||[.92,.9,.88]),this}push(t,e){if(e-this.tl<this.life/this.n*1.05)return;this.tl=e;let i=this.P[0];i&&(this.len+=i.p.distanceTo(t)),this.P.unshift({p:t.clone(),t:e,l:this.len,j:Et(Y(-1,1),Y(0,1.2),Y(-1,1))}),this.P.length>this.n&&this.P.pop()}stop(){this.live=!1}update(t,e,i){let s=this.P;for(;s.length&&e-s[s.length-1].t>this.life;)s.pop();if(!s.length){this.live||(this.busy=!1),this.mesh.visible=!1;return}this.mesh.visible=!0;let r=Xs,o=v0,a=n.s,l=0;for(;l<s.length;l++){let h=s[l],u=s[Math.max(0,l-1)].p,d=s[Math.min(s.length-1,l+1)].p,f=at((e-h.t)/this.life);o.subVectors(u,d),o.lengthSq()<1e-6&&o.set(1,0,0),r.subVectors(t,h.p),a.crossVectors(o,r).normalize();let g=yt(this.w0,this.w1,Math.sqrt(f)),y=f*1.6,m=h.p.x+h.j.x*y,p=h.p.y+h.j.y*y,_=h.p.z+h.j.z*y,x=l*6;this.pos[x]=m-a.x*g,this.pos[x+1]=p-a.y*g,this.pos[x+2]=_-a.z*g,this.pos[x+3]=m+a.x*g,this.pos[x+4]=p+a.y*g,this.pos[x+5]=_+a.z*g;let v=this.al*(1-f)**1.4*Ue(3,22,r.length());this.a[l*4]=this.a[l*4+2]=v,this.a[l*4+1]=this.a[l*4+3]=h.l}let c=this.mesh.geometry;c.setDrawRange(0,Math.max(0,(l-1)*6)),c.attributes.position.needsUpdate=c.attributes.aA.needsUpdate=!0}};ac.s=Et();var Sa=[...Array(26)].map(()=>new ac),Lf=n=>{let t=Sa.find(e=>!e.busy);return t||(t=Sa.reduce((e,i)=>(e.P[0]?.t??0)<(i.P[0]?.t??0)?e:i)),t.start(n)},Ao=[{t:9,k:0,c:Et()},{t:9,k:0,c:Et()}];function Uf(n,t,e=[30,15,6]){let i=Ao[0].t>Ao[1].t?0:1;Ao[i].t=0,Ao[i].k=1,Ao[i].c.set(...e),yn.uFlashP.value[i].set(n.x,n.y+t*.3,n.z,t*2.2)}var nM=new Il(.8,1,64),M0=[...Array(5)].map(()=>{let n=new ft(nM,new Xe({color:new Xt(1.3,1.15,1),transparent:!0,depthWrite:!1,side:ke,fog:!1}));return n.visible=!1,n.userData.t=9,n.renderOrder=6,me.add(n),n});function Oo(n,t=1,e={}){let i=e.ground,s=e.v?.x??0,r=e.v?.y??0,o=e.v?.z??0;Uf(n,Math.min(46,18+9*t),[15,7.5,3]);let a=Math.round(at(10+9*t,10,46)),l=Math.round(at(8+9*t,8,44));for(let u=0;u<a;u++){let d=Y(6.283),f=Y(i?.05:-1,1),g=Math.sqrt(1-f*f),y=Y(6,24)*Math.sqrt(t);un.add(n.x,n.y+(i?t*2:0),n.z,Math.cos(d)*g*y+s*.4,f*y+r*.3,Math.sin(d)*g*y+o*.4,Y(.9,2.1)*(.8+.25*t),Y(2.5,4.5)*t,Y(7,13)*t,.05,.043,.038,1,Y(1.1,1.7),2.2,9)}for(let u=0;u<l*1.5;u++){let d=Y(6.283),f=Y(4,17)*Math.sqrt(t),g=Y(.02,.07);un.add(n.x+Y(-2,2)*t,n.y+Y(0,3)*t,n.z+Y(-2,2)*t,Math.cos(d)*f+s*.25,Y(3,i?22:8)*Math.sqrt(t)+r*.2,Math.sin(d)*f+o*.25,Y(2.5,5.5)*(.8+.3*t),Y(3,5)*t,Y(11,19)*t,g,g*.92,g*.86,.9,Y(0,.5),.9,2.2)}if(i)for(let u=0;u<10+3*t;u++){let d=Y(6.283),f=Y(30,62)*Math.sqrt(t);un.add(n.x,n.y+1,n.z,Math.cos(d)*f,Y(1,5),Math.sin(d)*f,Y(1.6,3.2),1.6*t,Y(5,8)*t,.42,.27,.18,.34,0,1.7,0)}let c=Et();for(let u=0;u<at(14*t,10,60);u++)c.set(Y(-1,1),i?Y(.1,1.3):Y(-1,1),Y(-1,1)).normalize().multiplyScalar(Y(25,85)*Math.sqrt(t)),c.x+=s*.5,c.y+=r*.4,c.z+=o*.5,ri.spark(n,c,Y(.5,1.7),.1+.06*t);let h=i&&M0.find(u=>u.userData.t>1);h&&(h.position.copy(n),h.position.y+=i?1.5:0,h.userData.t=0,h.userData.s=t,h.userData.g=i,h.visible=!0)}var iM=Et(),Hp=Et();function sM(n,t){let e=0,i=1;for(let y=0;y<5;y++){let m=(e+i)/2;yt(n.y,t.y,m)<Ae(yt(n.x,t.x,m),yt(n.z,t.z,m))?i=m:e=m}let s=yt(n.x,t.x,e),r=yt(n.z,t.z,e),o=Math.max(yt(n.y,t.y,e),Ae(s,r)),a=Dt.position.distanceTo(Hp.set(s,o,r));if(a>1900)return;let l=at(a/210,.8,3.2),c=ys?.55:1;if(ii(s,r)<.05){for(let y=0;y<3;y++)un.add(s,.4,r,Y(-2,2),Y(12,26),Y(-2,2),Y(.6,1.2),.5*l,Y(1.6,3.2)*l,.78,.79,.78,.75,0,1.4,-14);return}let h=Ir(s,r,iM),u=Y(.8,1.15),d=s+h.x*.6,f=o+h.y*.6,g=r+h.z*.6;for(let y=0;y<2;y++){let m=Y(12,34);un.add(d,f,g,h.x*m+Y(-4,4),h.y*m+Y(0,6),h.z*m+Y(-4,4),Y(.5,1),.6*l,Y(2.4,4.4)*l,.6*u,.42*u,.3*u,.95,0,2,-5)}Math.random()<.5*c&&un.add(d,f,g,h.x*5+Y(-1,2),h.y*5+Y(1,3),h.z*5+Y(-1,1),Y(1.8,3.4),1.2*l,Y(5,8.5)*l,.5*u,.38*u,.3*u,.6,0,1.3,.8);for(let y=0;y<4*c;y++){let m=Y(12,34),p=Y(.07,.2);un.add(d,f,g,h.x*m+Y(-13,13),h.y*m+Y(2,15),h.z*m+Y(-13,13),Y(.7,1.4),Y(.22,.5)*l,.2*l,p,p*.62,p*.45,1,0,.3,-24)}if(Math.random()<.55)for(let y=0;y<2;y++)ri.spark(Hp.set(d,f,g),{x:h.x*24+Y(-24,24),y:h.y*24+Y(0,26),z:h.z*24+Y(-24,24)},Y(.15,.45),.07)}var $s=[],Aa=(n,t,e)=>{$s.length>14&&$s.shift(),$s.push({p:n.clone(),S:t,t:0,life:e,e:0})};function rM(n,t){un.step(n),ri.step(n),Ao.forEach((e,i)=>{e.t+=n,yn.uFlashC.value[i].copy(e.c).multiplyScalar(e.k*Math.exp(-e.t*7)*(e.t<1.2?1:0))});for(let e of M0)if(e.visible){let i=(e.userData.t+=n)/.55;if(i>1){e.visible=!1;continue}e.scale.setScalar(e.userData.s*(6+95*Math.sqrt(i))),e.material.opacity=.3*(1-i)**2,e.userData.g?e.rotation.set(-Math.PI/2,0,0):e.quaternion.copy(Dt.quaternion)}for(let e=$s.length-1;e>=0;e--){let i=$s[e];if(i.t+=n,i.e-=n,i.t>i.life){$s.splice(e,1);continue}if(i.e<0&&Dt.position.distanceToSquared(i.p)<36e6){i.e=.11;let s=i.S*(1-.6*i.t/i.life);un.add(i.p.x+Y(-1,1)*s,i.p.y+1,i.p.z+Y(-1,1)*s,Y(-1,3),Y(7,12),Y(-1,2),Y(3.5,6),1.6*s,Y(7,11)*s,.07,.065,.06,.7,.25,.25,.4),un.add(i.p.x+Y(-1,1)*s,i.p.y+.6,i.p.z+Y(-1,1)*s,0,Y(4,8),0,Y(.4,.9),1.8*s,.8*s,.1,.08,.07,.9,1.1,.5,0)}}}var oM=(()=>{let t=[...Array(260)].map(()=>Et(Y(-60,60),Y(-40,40),Y(-60,60)));return(e,i,s)=>{let r=i.length();if(r<60)return;let o=.01;for(let a of t){for(let c of["x","y","z"]){let h=c==="y"?40:60,u=a[c]-e.position[c];u>h?a[c]-=2*h:u<-h&&(a[c]+=2*h),Math.abs(a[c]-e.position[c])>h*3&&(a[c]=e.position[c]+Y(-h,h))}let l=.1*Ue(150,380,r)*Ue(3,12,a.distanceTo(e.position));l>.004&&ri.line(a.x,a.y,a.z,a.x+i.x*o,a.y+i.y*o,a.z+i.z*o,.012,l,l*.95,l*.85)}}})(),On=(n,t,e=.12)=>{n=n.index?n.toNonIndexed():n;for(let o of Object.keys(n.attributes))["position","normal"].includes(o)||n.deleteAttribute(o);let i=n.attributes.position.count,s=new Float32Array(i*3),r=new Xt(t);for(let o=0;o<i;o+=3){let a=1+(Math.random()-.5)*e;for(let l=0;l<3;l++)s.set([r.r*a,r.g*a,r.b*a],(o+l)*3)}return n.setAttribute("color",new rn(s,3)),n},de=(n,t,e,i,s,r,o,a=0,l=0)=>On(new De(n,t,e).rotateZ(a).rotateY(l).translate(i,s,r),o),mn=(n,t,e,i,s,r,o,a="y",l=12)=>{let c=new on(n,t,e,l);return a==="x"&&c.rotateZ(-Math.PI/2),a==="z"&&c.rotateX(Math.PI/2),On(c.translate(i,s,r),o,.03)},aM=new ye({vertexColors:!0,roughness:.72,metalness:.15}),Vp=new ye({vertexColors:!0,roughness:.5,metalness:.35,side:ke}),In=(n,t=aM)=>new ft(Hi(n),t),Wn={};{let o=(a,l,c)=>{let h=[];for(let u=0;u<c;u++)for(let d of[-1,1])h.push(mn(.55,.55,.4,yt(-a,a,u/(c-1)),.55,d*l,2368543,"z"));return h};Wn.truck=()=>{let a=new ne;return a.add(In([...o(2.7,1.1,3),de(7,.35,2.3,0,1.15,0,2368543),de(1.9,1.7,2.3,2.6,2.1,0,6117948),de(.1,.7,2,3.56,2.4,0,1053720),de(4.4,1.9,2.5,-1.1,2.3,0,4539182),de(4.4,.4,2,-1.1,3.4,0,4539182)])),a},Wn.aaa=()=>{let a=new ne;a.add(In([de(6.4,1.1,3,0,1,0,6117948),de(6.8,.8,.6,0,.6,1.45,2368543),de(6.8,.8,.6,0,.6,-1.45,2368543),de(1.4,.6,2.7,3.4,1.1,0,6117948,-.5)]));let l=new ne;l.position.y=1.6,l.add(In([de(3,1.4,2.7,-.2,.7,0,4539182),mn(.7,.8,.3,-1.4,2.2,0,6974570)]));let c=new ne;return c.position.set(1,.8,0),c.add(In([-.55,-.2,.2,.55].flatMap(h=>[mn(.07,.09,3.6,1.8,0,h,2368543,"x",8),mn(.12,.12,.5,3.4,0,h,2368543,"x",8)]))),l.add(c),a.add(l),a.userData={turret:l,barrel:c},a.scale.setScalar(1.25),a},Wn.sam=()=>{let a=new ne;a.add(In([...o(3.6,1.35,4),de(9.6,.5,2.9,0,1.3,0,4539182),de(2,1.8,2.9,3.9,2.4,0,6117948),de(.1,.8,2.6,4.92,2.7,0,1053720)]));let l=new ne;l.position.set(-1.2,1.9,0);let c=new ne;return c.rotation.z=.6,c.add(In([de(6,.3,2.2,.4,0,0,4539182),...[-.75,0,.75].flatMap(h=>[mn(.26,.26,5.4,.8,.5,h,13223612,"x"),On(new us(.26,.9,12).rotateZ(-Math.PI/2).translate(3.95,.5,h),10697258),de(.8,.05,1.1,-1.4,.5,h,6974570)])])),l.add(c),a.add(l),a.userData={turret:l},a.scale.setScalar(1.25),a},Wn.radar=()=>{let a=new ne;a.add(In([de(6,2.4,4,0,1.4,0,9139536),de(6.3,.2,4.3,0,2.7,0,4539182),mn(.4,.7,5,0,5,0,6974570),de(2,1.4,2,5,.8,1,6117948)]));let l=new ne;l.position.y=7.8;let c=new on(5.2,5.2,3.2,18,1,!0,-.8,1.6);return c.translate(0,0,-4.4),l.add(new ft(On(c,10263176),Vp),In([de(.3,.3,2.8,0,0,-.4,6974570),de(.6,.6,.6,0,0,1.4,2368543)])),a.add(l),a.userData={dish:l},a},Wn.tank=()=>{let a=new ne,l=[mn(6,6,7,0,3.5,0,13223612,"y",28),On(new Gn(8.6,28,6,0,6.3,0,.77).translate(0,.84,0),12104872),mn(6.06,6.06,.5,0,5.2,0,10697258,"y",28)];for(let c=0;c<12;c++)l.push(de(.9,.08,.3,Math.cos(c*.14)*6.4,.6+c*.6,Math.sin(c*.14)*6.4,6974570,0,-c*.14));return a.add(In(l)),a},Wn.bunker=()=>{let a=new ne,l=9405554,c=7300695,h=[],u=new on(30,46,13,4,1);u.rotateY(Math.PI/4),h.push(On(u.translate(0,6.5,0),l));let d=new on(15,21,8,4,1);d.rotateY(Math.PI/4),h.push(On(d.translate(0,17,0),c));for(let f of[-1,1]){h.push(de(9,9,1.5,33,4.5,f*7,c),de(10,1.5,17,33,9.4,0,c));for(let g=0;g<4;g++)h.push(mn(1.6,1.6,5,-16+g*11,14.5,f*17,6974570),mn(1.9,1.9,.6,-16+g*11,17,f*17,2368543))}return h.push(de(.6,8,12,32,4,0,2895667),mn(.4,.9,34,-9,36,0,6974570),mn(.25,.25,9,-9,57,0,10697258),de(.3,.3,9,-9,44,0,6974570),de(.3,.3,7,-9,49,0,6974570)),a.add(In(h)),a},Wn.boat=()=>{let a=new ne,l=new Us([[-6,-1.7],[3,-1.7],[7,0],[3,1.7],[-6,1.7]].map(([h,u])=>new xt(h,u))),c=new pr(l,{depth:1.5,bevelEnabled:!1});return c.rotateX(Math.PI/2),c.translate(0,1.2,0),a.add(In([On(c,5002326),de(3.6,1.8,2.3,-1,2.1,0,7042166),de(.1,.7,2,.85,2.4,0,1053720),mn(.08,.08,3,-2,4.3,0,2368543),mn(.1,.1,1.8,3.4,1.9,0,2368543,"x"),de(.8,.8,.8,2.6,1.6,0,2368543)])),a},Wn.heli=()=>{let a=new ne,l=new Gn(1,20,14);l.scale(3.9,1.35,1.15),a.add(In([On(l,4869432,.05),On(new Gn(1,14,10).scale(1.5,.95,.85).translate(2.5,.45,0),922134,.02),mn(.25,.7,6.4,-5.6,.45,0,4869432,"x"),de(1.3,2.4,.18,-8.8,1.3,0,4869432,-.35),de(.8,.12,2.6,-7.8,.6,0,4014127),de(2.4,.8,1.2,-.6,1.5,0,4014127),de(.9,.16,5.4,-.4,-.2,0,4014127),...[-1,1].flatMap(f=>[mn(.32,.32,1.9,-.3,-.5,f*1.9,2368543,"x"),mn(.14,.14,1.9,-.2,-.5,f*2.6,13223612,"x"),de(3,.1,.12,0,-1.7,f*1,2368543)]),mn(.12,.12,.9,-.2,2.2,0,6974570)]));let c=new Xe({color:1382170,transparent:!0,opacity:.22,side:ke,depthWrite:!1}),h=new ne;h.position.set(-.2,2.6,0);let u=new ft(new Ls(6.6,40).rotateX(-Math.PI/2),c);h.add(u,In([0,1,2,3].map(f=>de(6.4,.06,.36,3.2,0,0,2368543).rotateY(f*Math.PI/2)))),a.add(h);let d=new ne;return d.position.set(-9.1,2.1,.25),d.add(In([de(2.4,.2,.05,0,0,0,2368543),de(.2,2.4,.05,0,0,0,2368543)])),a.add(d),a.userData={rotor:h,tail:d},a.scale.setScalar(1.35),a},Wn.fighter=a=>{let l=new ne,c=a?2366494:4147797,h=a?8264212:5924722,u=[[10.6,.02,.02,.05],[9.2,.42,.36,-.02],[7.4,.78,.62,.02],[5.4,1.02,.86,.12],[3.2,1.6,.86,.12],[.8,2.3,.72,.04],[-2.4,2.4,.66,0],[-5.6,2.1,.55,0],[-8.2,1.7,.3,0],[-9.6,.5,.12,0]],d=[];for(let _=0;_<=50;_++){let x=yt(10.6,-9.6,_/50),v=0;for(;v<u.length-2&&u[v+1][0]>x;)v++;let A=(u[v][0]-x)/(u[v][0]-u[v+1][0]),S=yt(u[v][1],u[v+1][1],A),C=yt(u[v][2],u[v+1][2],A),I=yt(u[v][3],u[v+1][3],A),w=[];for(let b=0;b<28;b++){let T=b/28*6.2832,U=Math.cos(T),N=Math.sin(T),k=Math.sign(U)*Math.pow(Math.abs(U),.8),q=Math.sign(N)*Math.pow(Math.abs(N),1.25);w.push([x,I+q*C,k*S])}d.push(w)}let f=ni(d,!0,!0,!0),g=[On(f,c,.05)],y=new Gn(1,20,12);y.scale(2.1,.62,.55),y.translate(5.2,.98,0),g.push(On(y,1314826,.02));let m=(_,x,v)=>{let A=new pr(new Us(_.map(([S,C])=>new xt(S,C))),{depth:x,bevelEnabled:!0,bevelThickness:x*.45,bevelSize:.12,bevelSegments:1});return On(A.rotateX(Math.PI/2).translate(0,x/2,0),v,.05)};for(let _ of[1,-1]){let x=S=>(S=S.map(([C,I])=>[C,I*_]),_>0?S:S.reverse());g.push(m(x([[3.6,1.2],[-1.6,7.4],[-3.4,7.4],[-4.6,1.2]]),.14,c),m(x([[-1.1,6.6],[-1.6,7.4],[-3.4,7.4],[-3.3,6.6]]),.2,h),m(x([[-5.4,1.6],[-8.6,4.8],[-9.8,4.7],[-8.9,1.6]]),.1,c),m(x([[6.2,.7],[3.4,2.1],[1,2.2],[1,.7]]),.1,c));let v=m([[0,0],[-2.7,3.1],[-4.1,3.1],[-3.8,0]],.12,h);v.rotateX(-Math.PI/2+_*.42).translate(-4.6,.3,_*1.9),g.push(v);let A=new on(.62,.74,5.4,20);A.rotateZ(Math.PI/2),g.push(On(A.translate(-7,-.18,_*1.15),2829358,.03),de(2.6,.9,.9,2.2,-.6,_*1.3,c))}l.add(In(g,Vp));let p=[];for(let _ of[1,-1]){let x=new ft(new Ls(.56,18).rotateY(-Math.PI/2).translate(-9.72,-.18,_*1.15),new Xe({color:new Xt(9,3.4,.9)}));l.add(x);let v=new ft(new us(.5,5,14,1,!0).rotateZ(Math.PI/2).translate(-12.2,-.18,_*1.15),new Xe({color:new Xt(1.6,.7,.3),transparent:!0,opacity:.55,blending:hi,depthWrite:!1}));l.add(v),p.push(v)}return l.userData={flame:p},l},Wn.missile=()=>{let a=new ne;a.add(In([mn(.12,.12,3,0,0,0,14210768,"x"),On(new us(.12,.5,12).rotateZ(-Math.PI/2).translate(1.75,0,0),3816510),de(.5,.03,.9,-1.2,0,0,6974570),de(.5,.9,.03,-1.2,0,0,6974570)]));let l=new ra(new xo({map:m0(),color:new Xt(14,7,2.6),blending:hi,transparent:!0,depthWrite:!1,fog:!1}));return l.position.x=-1.9,l.scale.setScalar(2.4),a.add(l),a.userData={glow:l},a},Wn.bomb=()=>{let a=new ne;return a.add(In([mn(.24,.24,2,0,0,0,6187598,"x"),On(new us(.24,.8,12).rotateZ(-Math.PI/2).translate(1.4,0,0),6187598),de(.6,.03,1.1,-1.1,0,0,4539182),de(.6,1.1,.03,-1.1,0,0,4539182)])),a}}var lc=[],lM=()=>new je({uniforms:{...yn,...Ma},vertexShader:"varying vec3 vW, vN; void main(){ vW = (modelMatrix*vec4(position,1.0)).xyz; vN = normalize(mat3(modelMatrix)*normal); gl_Position = projectionMatrix*viewMatrix*vec4(vW,1.0); }",fragmentShader:`varying vec3 vW, vN; ${Fo} ${Nr} ${Mc} void main(){ vec3 a, n, N = normalize(vN); rock(vW, normalize(vec3(N.x, max(N.y, 0.0)*0.8, N.z)), 0.0, a, n); n = normalize(mix(n, N, 0.55)); gl_FragColor = vec4(applyFog(lit(a, n, cloudSh(vW.xz), 0.55 + 0.35*N.y, vW), vW), 1.0); }`});function Gp(n,t,e){let i=qe(n),s=-Math.sin(i.h)*t,r=Math.cos(i.h)*t;for(let o=10;o<520;o+=4)if(ii(i.x+s*o,i.z+r*o)>e)return o;return-1}function cM(){let n=lM(),t=new ye({vertexColors:!0,roughness:.6,metalness:.45}),e=(s,r,o,a)=>{let l=null;for(let c=-700;c<=700;c+=40){let h=s+c;if(Math.abs(qe(h).k)>.0011)continue;let u=[-36,0,36].map(m=>[Gp(h+m,-1,r),Gp(h+m,1,r)]);if(u.some(m=>m[0]<0||m[1]<0))continue;let d=Math.max(...u.map(m=>m[0])),f=Math.max(...u.map(m=>m[1])),g=d+f,y=Math.abs(g-(o+a)/2)+Math.abs(d-f)*.5+Math.abs(c)*.05;g>o&&g<a*1.4&&(!l||y<l.c)&&(l={s:h,l:d,r:f,c:y})}return l},i=s=>{let r=qe(s.s),o=-Math.sin(r.h),a=Math.cos(r.h);return{p:r,nx:o,nz:a,A:[r.x-o*s.l,r.z-a*s.l],B:[r.x+o*s.r,r.z+a*s.r]}};for(let[s,r]of[[6800,135],[14300,120],[35600,140],[49800,110],[54200,130]]){let o=e(s,r,120,330);if(!o)continue;let a=i(o),l=o.l+o.r,c=70,h=[];for(let S=0;S<=12;S++){let C=S/12,I=yt(-c,l+c,C)-o.l,w=2*C-1;h.push(Et(a.p.x+a.nx*I,r+62*(1-w*w)-60*Math.pow(Math.abs(w),6),a.p.z+a.nz*I))}let u=new hs(h),d=[],f=26,g=90,y=Et(Math.cos(a.p.h),0,Math.sin(a.p.h)),m=Et(),p=Et(),_=(S,C)=>Math.sin(S*12.9+C*78.2+s)*.5+Math.sin(S*31.1-C*17.3)*.3;for(let S=0;S<=g;S++){let C=S/g,I=u.getPoint(C);u.getTangent(C,m),p.crossVectors(y,m).normalize(),p.y<0&&p.negate();let w=Math.abs(2*C-1),b=yt(14,30,Math.pow(w,1.8)),T=[];for(let U=0;U<f;U++){let N=U/f*6.2832,k=1+.16*_(Math.cos(N)*.12+C*.9,Math.sin(N)*.05)+.07*Math.sin(C*70+N*3),q=Math.sign(Math.sin(N))*Math.pow(Math.abs(Math.sin(N)),.7),G=Math.sign(Math.cos(N))*Math.pow(Math.abs(Math.cos(N)),.8);T.push([I.x+p.x*q*b*.78*k+y.x*G*b*k,I.y+p.y*q*b*.78*k,I.z+p.z*q*b*.78*k+y.z*G*b*k])}d.push(T)}let x=ni(d,!0,!0,!0);{let S=x.index.array,C=x.attributes.normal,I=u.getPoint(.5),w=0,b=x.attributes.position;for(let T=0;T<f;T++){let U=(g/2|0)*f+T;w+=(b.getY(U)-I.y)*C.getY(U)}if(w<0){for(let T=0;T<S.length;T+=3){let U=S[T];S[T]=S[T+1],S[T+1]=U}x.computeVertexNormals()}}let v=new ft(x,n);me.add(v);let A=[];for(let S=0;S<=40;S++){let C=S/40,I=Math.abs(2*C-1);A.push({p:u.getPoint(C),r:yt(12,27,Math.pow(I,1.8))})}lc.push({kind:"arch",name:"바위 아치",s:o.s,p:a.p,h:a.p.h,top:r+62,half:l/2+20,col:A,x:a.p.x,z:a.p.z})}for(let[s,r]of[[10800,95],[29200,105],[33800,88],[38600,100]]){let o=e(s,r,130,420);if(!o)continue;let a=i(o),l=o.l+o.r+24,c=[],h=8142120,u=5593178,d=Math.round(l/9),f=l*.17,g=(_,x,v,A,S,C,I,w)=>{let b=Math.hypot(A-_,S-x,C-v),T=new De(b,I,I),U=new pn().setFromUnitVectors(vc,Et(A-_,S-x,C-v).normalize());T.applyQuaternion(U),T.translate((_+A)/2,(x+S)/2,(v+C)/2),c.push(On(T,w,.1))};c.push(de(l,1.3,11,0,0,0,u),de(l,.12,9.4,0,.72,0,2829357));let y=_=>-f*(2*_-1)**2*1-2.4;for(let _ of[-4.6,4.6])for(let x=0;x<d;x++){let v=x/d,A=(x+1)/d,S=(v-.5)*l,C=(A-.5)*l;g(S,y(v),_,C,y(A),_,1.3,h),g(S,y(v)-2.6,_,C,y(A)-2.6,_,1,h),g(S,y(v)-2.6,_,C,y(A),_,.45,h),g(C,y(A),_,C,-.6,_,.6,h),x%2&&g(S,1.9,_*1.12,C,1.9,_*1.12,.12,u),g(C,.6,_*1.12,C,1.9,_*1.12,.14,u)}for(let _=1;_<d;_+=2){let x=_/d,v=(x-.5)*l;g(v,y(x),-4.6,v,y(x),4.6,.6,h),g(v,y(x)-2.6,-4.6,v,y(x)-2.6,4.6,.5,h)}let m=In(c,t),p=(o.r-o.l)/2;m.position.set(a.p.x+a.nx*p,r,a.p.z+a.nz*p),m.rotation.y=-Math.atan2(a.nz,a.nx),me.add(m),lc.push({kind:"bridge",name:"철교",s:o.s,p:a.p,h:a.p.h,top:r,half:l/2,x:m.position.x,z:m.position.z,nx:a.nx,nz:a.nz,w:l,rise:f,y:r})}}function b0(n){for(let t of lc)if(!(Math.abs(n.x-t.x)>330||Math.abs(n.z-t.z)>330))if(t.kind==="arch"){for(let e of t.col)if(n.distanceToSquared(e.p)<(e.r+1.5)**2)return t}else{let e=n.x-t.x,i=n.z-t.z,s=e*t.nx+i*t.nz,r=-e*t.nz+i*t.nx;if(Math.abs(s)<t.w/2&&Math.abs(r)<7.5&&n.y<t.y+3){let o=t.y-t.rise*(2*s/t.w)**2-6.5;if(n.y>o)return t}}return null}var _n=(()=>{let n=["engine_mil","engine_ab","cockpit","wind","glide","fire"],t=["ab_ignite","flyby_fast","flyby_canyon","air_rip","bomb_release","bomb_fall","explosion","explosion_far","crash"],e={flyby_canyon:1.86,flyby_fast:2.22},i={ctx:null,ok:!1,muted:!1,vol:.2,buf:{},status:{},loops:{},last:{},mixLog:[]},s=()=>i.ctx.currentTime,r=(a,l,c=.08)=>{try{a.cancelScheduledValues(s()),a.setTargetAtTime(l,s(),c)}catch{}};function o(a,l){let c=a.numberOfChannels,h=a.length,u=a.sampleRate,d=0;for(let m=0;m<c;m++){let p=a.getChannelData(m);for(let _=0;_<h;_++)d=Math.max(d,Math.abs(p[_]))}let f=d>0?Math.min(1,.89/d):1,g=l?Math.floor(.3*u):0,y=i.ctx.createBuffer(c,h-g,u);for(let m=0;m<c;m++){let p=a.getChannelData(m),_=y.getChannelData(m);for(let x=0;x<h-g;x++)_[x]=p[x]*f;for(let x=0;x<g;x++){let v=x/g;_[x]=(p[x]*Math.sqrt(v)+p[h-g+x]*Math.sqrt(1-v))*f}if(!l){let x=Math.min(h-1,Math.floor(.004*u));for(let v=0;v<x;v++)_[v]*=v/x,_[h-1-v]*=v/x}}return y}return i.init=async()=>{if(i.ctx){try{await i.ctx.resume()}catch{}return}try{let a=window.AudioContext||window.webkitAudioContext;if(!a)return;let l=new a;i.ctx=l,i.master=l.createGain(),i.master.gain.value=i.muted?0:i.vol,i.comp=l.createDynamicsCompressor(),Object.assign(i.comp,{}),i.comp.threshold.value=-16,i.comp.knee.value=8,i.comp.ratio.value=5,i.comp.attack.value=.004,i.comp.release.value=.25,i.lim=l.createDynamicsCompressor(),i.lim.threshold.value=-2,i.lim.knee.value=0,i.lim.ratio.value=20,i.lim.attack.value=.001,i.lim.release.value=.1,i.comp.connect(i.lim),i.lim.connect(i.master),i.master.connect(l.destination),i.extF=l.createBiquadFilter(),i.extF.type="lowpass",i.extF.frequency.value=18e3,i.extF.Q.value=.5,i.ext=l.createGain(),i.ext.connect(i.extF),i.extF.connect(i.comp),i.cab=l.createGain(),i.cab.connect(i.comp),i.fx=l.createGain(),i.fx.connect(i.comp),i.ok=!0}catch{i.ok=!1;return}await Promise.all([...n,...t].map(async a=>{try{let l,c=200;try{if(location.protocol==="file:")throw new Error("file");let d=await fetch(`audio/${a}.mp3`);if(!d.ok)throw new Error(d.status);l=await d.arrayBuffer()}catch(d){i.sfxJs||(i.sfxJs=new Promise(m=>{let p=document.createElement("script");p.src="audio/sounds.js",p.onload=()=>m(!0),p.onerror=()=>m(!1),document.head.appendChild(p)})),await i.sfxJs;let f=window.__SFX&&window.__SFX[a];if(!f)throw d;let g=atob(f),y=new Uint8Array(g.length);for(let m=0;m<g.length;m++)y[m]=g.charCodeAt(m);l=y.buffer,c="js"}let h={status:c},u=await i.ctx.decodeAudioData(l);i.buf[a]=o(u,n.includes(a)),i.status[a]={ok:!0,http:h.status,dur:+u.duration.toFixed(2),ch:u.numberOfChannels}}catch(l){i.status[a]={ok:!1,err:String(l&&l.message||l)}}}));for(let a of n){if(!i.buf[a])continue;let l=i.ctx.createBufferSource();l.buffer=i.buf[a],l.loop=!0;let c=i.ctx.createGain();c.gain.value=0;let h=a==="cockpit"?i.cab:a==="fire"?i.fx:i.ext;if(a==="fire"){let u=i.ctx.createStereoPanner();l.connect(c),c.connect(u),u.connect(h),i.firePan=u}else l.connect(c),c.connect(h);l.start(s()+.05+Math.random()*.1,Math.random()*(l.buffer.duration-.5)),i.loops[a]={s:l,g:c}}},i.play=(a,{gain:l=1,delay:c=0,rate:h=1,bus:u="fx",offset:d=0}={})=>{if(!i.ok||!i.buf[a])return null;let f=s()+Math.max(0,c),g=i.ctx.createBufferSource(),y=i.ctx.createGain();return g.buffer=i.buf[a],g.playbackRate.value=h,y.gain.setValueAtTime(0,f),y.gain.linearRampToValueAtTime(l,f+.012),g.connect(y),y.connect(u==="cab"?i.cab:i.fx),g.start(f,Math.max(0,d)),i.last[a]=performance.now(),{stop:(m=.25)=>{try{let p=s();y.gain.cancelScheduledValues(p),y.gain.setValueAtTime(y.gain.value,p),y.gain.linearRampToValueAtTime(0,p+m),g.stop(p+m+.05)}catch{}}}},i.cooled=(a,l)=>!i.last[a]||performance.now()-i.last[a]>l,i.mix=a=>{let l=1/(1+Math.pow(Math.max(0,a.dist-8)/60,1.25)),c=at((a.thr-.3)/.55),h=a.ab,u=a.interior?1:0,d=at(a.doppler,.6,1.6),f=u?.32:1;return{engine_mil:(.28+.62*c)*(1-.85*h)*l*f,engine_mil_rate:(.82+.3*c)*d,engine_ab:.95*h*l*f,engine_ab_rate:(.94+.08*h)*d,glide:.55*(1-Ue(.45,.72,a.thr))*(u?.5:l),wind:(u?.28:.5)*Math.pow(at(a.mach/.9),2)*(u?1:.4+.6*l)*(1+.9*(a.prox||0)),wind_rate:.85+.3*at(a.mach),cockpit:u*.75,extCut:u?650:at(18e3*Math.pow(l,.45),1200,18e3),fire:a.fireAmt*at(1/(1+a.fireDist/450))}},i.update=a=>{if(!i.ok)return;let l=i.mix(a);i.lastMix=l;let c=i.loops;c.engine_mil&&(r(c.engine_mil.g.gain,l.engine_mil),r(c.engine_mil.s.playbackRate,l.engine_mil_rate,.15)),c.engine_ab&&(r(c.engine_ab.g.gain,l.engine_ab,.12),r(c.engine_ab.s.playbackRate,l.engine_ab_rate,.15)),c.glide&&r(c.glide.g.gain,l.glide,.2),c.wind&&(r(c.wind.g.gain,l.wind,.2),r(c.wind.s.playbackRate,l.wind_rate,.3)),c.cockpit&&r(c.cockpit.g.gain,l.cockpit,.15),c.fire&&(r(c.fire.g.gain,l.fire,.3),i.firePan&&r(i.firePan.pan,at(a.firePan,-.9,.9),.2)),r(i.extF.frequency,l.extCut,.1)},i.setMuted=a=>{i.muted=a,i.ok&&r(i.master.gain,a?0:i.vol,.05)},i.setVol=a=>{i.vol=a,i.ok&&!i.muted&&r(i.master.gain,a,.05)},i.PEAK_AT=e,i.LOOPS=n,i.SHOTS=t,i})(),pe=(()=>{let n={ready:!1,gunOn:0},t,e,i,s,r,o,a,l;n.init=()=>{if(n.ready||!_n.ok)return;t=_n.ctx,e=t.createGain(),e.gain.value=.9,e.connect(_n.comp),i=t.createBuffer(1,t.sampleRate*2,t.sampleRate);{let m=i.getChannelData(0);for(let p=0;p<m.length;p++)m[p]=Math.random()*2-1}let f=t.createBuffer(1,t.sampleRate,t.sampleRate);{let m=f.getChannelData(0),p=62,_=0;for(let x=0;x<m.length;x++){let v=x/t.sampleRate,A=v*p%1,S=Math.exp(-A*5.5);_+=(Math.random()*2-1-_)*.32,m[x]=Math.tanh((_*2.1+Math.sin(A*6.283*1.6)*.9)*S*1.5)*.8}}let g=t.createBufferSource();g.buffer=f,g.loop=!0,s=t.createGain(),s.gain.value=0,g.connect(s),s.connect(e),g.start(),r=t.createOscillator(),r.type="square",r.frequency.value=900,o=t.createGain(),o.gain.value=0;let y=t.createBiquadFilter();y.type="lowpass",y.frequency.value=2400,r.connect(y),y.connect(o),o.connect(e),r.start(),n.ready=!0,n.music.start()};let c=()=>t.currentTime;n.gun=f=>{n.ready&&f!==n.gunOn&&(n.gunOn=f,s.gain.setTargetAtTime(f?.5:0,c(),f?.008:.035))};let h=0;n.lock=f=>{if(!n.ready||f===h)return;h=f;let g=o.gain,y=c();if(g.cancelScheduledValues(y),g.setValueAtTime(0,y),r.frequency.setValueAtTime(f===2?1480:820,y),f===2)g.setValueAtTime(.035,y+.01);else if(f===1)for(let m=0;m<40;m++)g.setValueAtTime(.03,y+m*.16),g.setValueAtTime(0,y+m*.16+.07)},n.beep=(f,g=.07,y=.08,m="square",p=0)=>{if(!n.ready)return;let _=t.createOscillator(),x=t.createGain(),v=c()+p;_.type=m,_.frequency.value=f,x.gain.setValueAtTime(0,v),x.gain.linearRampToValueAtTime(y,v+.004),x.gain.setValueAtTime(y,v+g*.7),x.gain.linearRampToValueAtTime(0,v+g),_.connect(x),x.connect(e),_.start(v),_.stop(v+g+.02)},n.whoosh=(f=.5,g=1.6,y=2600,m=260,p=0)=>{if(!n.ready||f<.01)return;let _=t.createBufferSource(),x=t.createBiquadFilter(),v=t.createGain(),A=t.createStereoPanner(),S=c();_.buffer=i,x.type="bandpass",x.Q.value=.7,x.frequency.setValueAtTime(y,S),x.frequency.exponentialRampToValueAtTime(m,S+g),v.gain.setValueAtTime(0,S),v.gain.linearRampToValueAtTime(f,S+.04),v.gain.exponentialRampToValueAtTime(.001,S+g),A.pan.value=p,_.connect(x),x.connect(v),v.connect(A),A.connect(e),_.start(S,Math.random()),_.stop(S+g+.05)},n.hit=()=>{n.whoosh(.5,.16,3200,900),n.beep(150,.1,.22,"triangle")},n.kill=()=>{n.beep(880,.07,.05,"triangle"),n.beep(1320,.12,.05,"triangle",.07)},n.boom=(f,g=1)=>{let y=Dt.position.distanceTo(f);_n.play(y>900||g<.8?"explosion_far":"explosion",{delay:Math.min(1.6,y/900),gain:at(g*.9/(1+y/520),.05,1),rate:Y(.88,1.12)})};let u={},d=null;return n.say=(f,g=5)=>{let y=performance.now();if(!(_n.muted||y-(u[f]||-1e9)<g*1e3||!("speechSynthesis"in window))){u[f]=y;try{speechSynthesis.speaking&&speechSynthesis.cancel();let m=new SpeechSynthesisUtterance(f);d??=speechSynthesis.getVoices().find(p=>/en[-_]US/i.test(p.lang)&&/zira|aria|jenny|samantha|female/i.test(p.name))||speechSynthesis.getVoices().find(p=>/^en/i.test(p.lang))||null,d&&(m.voice=d),m.lang="en-US",m.rate=1.2,m.pitch=1.05,m.volume=at(oe.vol*1.3),speechSynthesis.speak(m)}catch{}}},n.music=(()=>{let f={level:0,on:!1},g=126,y=60/g/4,m=0,p=0,_,x,v=[38,38,34,36],A=I=>440*2**((I-69)/12);f.start=()=>{_=t.createGain(),_.gain.value=0,x=t.createBiquadFilter(),x.type="lowpass",x.frequency.value=500,x.Q.value=3,_.connect(_n.comp),x.connect(_),m=c()+.1,f.on=!0,setInterval(f.tick,60)};let S=(I,w,b,T,U,N)=>{let k=t.createOscillator(),q=t.createGain();k.type=U,k.frequency.value=I,q.gain.setValueAtTime(1e-4,w),q.gain.linearRampToValueAtTime(T,w+.006),q.gain.exponentialRampToValueAtTime(8e-4,w+b),k.connect(q),q.connect(N),k.start(w),k.stop(w+b+.02)},C=(I,w,b,T)=>{let U=t.createBufferSource(),N=t.createBiquadFilter(),k=t.createGain();U.buffer=i,N.type="highpass",N.frequency.value=T,k.gain.setValueAtTime(w,I),k.gain.exponentialRampToValueAtTime(8e-4,I+b),U.connect(N),N.connect(k),k.connect(_),U.start(I,Math.random()),U.stop(I+b+.02)};return f.tick=()=>{if(t.state!=="running"){m=c()+.1;return}let I=f.level;for(_.gain.setTargetAtTime(oe.music*.55*(E.paused?.25:1),c(),.3),x.frequency.setTargetAtTime(320+2300*I,c(),.6),m<c()-.3&&(m=c()+.05);m<c()+.16;){let w=(p>>4)%8,b=p%16,T=v[w>>1],U=[0,0,12,0,0,7,0,10,0,0,12,0,3,0,10,7][b];if(S(A(T+U),m,y*1.5,.16,"sawtooth",x),b%8===0&&S(A(T-12),m,y*7,.24,"triangle",_),I>.15&&b%4===0){let N=t.createOscillator(),k=t.createGain();N.frequency.setValueAtTime(140,m),N.frequency.exponentialRampToValueAtTime(42,m+.11),k.gain.setValueAtTime(.5,m),k.gain.exponentialRampToValueAtTime(.001,m+.22),N.connect(k),k.connect(_),N.start(m),N.stop(m+.24)}if(I>.3&&b%2===0&&C(m,b%4===2?.09:.035,.05,7500),I>.45&&b%8===4&&(C(m,.2,.16,1500),S(190,m,.1,.14,"triangle",_)),I>.55&&b%16===0)for(let N of[0,3,7])S(A(T+24+N),m,y*14,.045,"sawtooth",x);I>.7&&[0,3,6,10,12].includes(b)&&S(A(T+36+[0,7,10,12,15][(w+b)%5]),m,y*2.4,.05,"square",x),p++,m+=y}},f})(),n})(),Nf={easy:{name:"쉬움",assist:1.3,clr:26,turn:1.4,crash:175,dmg:.3,aim:2,eRate:.55,mult:.2,magnet:2.2,pull:1,auto:!0,autoFlare:!0,fill:4,reload:3,freeMsl:!0},normal:{name:"보통",assist:.85,clr:20,turn:1.2,crash:125,dmg:.6,aim:1.3,eRate:.8,mult:1,magnet:1.5,pull:.92,auto:!0,autoFlare:!1,fill:2.2,reload:1.7,freeMsl:!1},hard:{name:"어려움",assist:0,clr:15,turn:1,crash:62,dmg:1.25,aim:.65,eRate:1.35,mult:5,magnet:.6,pull:.8,auto:!1,autoFlare:!1,fill:1,reload:1,freeMsl:!1}},E={mode:"menu",state:"menu",paused:!1,t:0,time:0,slow:1,score:0,combo:0,comboT:0,best:0,kills:0,shots:0,hits:0,deaths:0,dmgTaken:0,s:0,sMax:0,objective:"",cp:null,feed:[],radio:[],trig:[],D:Nf.normal,over:null,near:0,expo:0,nearScore:0,topV:0,minAgl:999},M={pos:Et(),quat:new pn,fwd:Et(1,0,0),up:Et(0,1,0),right:Et(0,0,1),vel:Et(),v:260,p:0,q:0,r:0,hp:100,boost:100,ab:0,aim:Et(1,0,0),kb:0,hold:null,dead:0,gun:0,heat:0,jam:!1,gunT:0,msl:6,mslT:0,side:1,bomb:2,bombT:0,flare:3,flareT:0,flareOn:0,hitT:9,inv:0,scrape:0},At={pitch:0,roll:0,yaw:0,boost:!1,brake:!1,gun:!1,msl:!1,bomb:!1,flare:!1,next:!1,mouse:!1},nn=[],si=[],Wi=[],Lo=[],Gs=[],Pt=Et(),le=Et(),Pe=Et(),gi=Et(),cc=new pn,hc=new Me,hM=n=>n&&!n.dead,zf=(n,t,e)=>(Pe.crossVectors(n,t).normalize(),gi.crossVectors(Pe,n).normalize(),hc.makeBasis(n,gi,Pe),e.setFromRotationMatrix(hc)),uc=(n,t,e)=>{let i=t.x-n.x,s=t.y-n.y,r=t.z-n.z,o=i*i+s*s+r*r||1,a=at(((e.x-n.x)*i+(e.y-n.y)*s+(e.z-n.z)*r)/o);return Math.hypot(n.x+i*a-e.x,n.y+s*a-e.y,n.z+r*a-e.z)},fc=(n,t,e)=>{let i=at(n.dot(t),-1,1),s=Math.acos(i);return s<1e-4?n:s<=e?n.copy(t):(gi.crossVectors(n,t),gi.lengthSq()<1e-8&&gi.set(0,1,0),gi.normalize(),n.applyAxisAngle(gi,e).normalize())},hn=(n,t,e)=>{E.mode!=="menu"&&(t=se(t),en.on&&(t=t.replace(/\([GX]\)/,"")),E.radio.push({who:se(n),foe:n==="붉은 늑대",txt:t,dur:e||2.2+t.length*Te.pace,t:0}),E.radio.length>4&&E.radio.splice(1,E.radio.length-4))},Ks=(n,t=0,e="#fff")=>{E.feed.unshift({txt:se(n),pts:t,col:e,t:0}),E.feed.length>6&&E.feed.pop()};function Zs(n,t,e=!0,i){if(E.over)return;e&&(E.combo=Math.min(10,E.combo+1),E.comboT=7,E.best=Math.max(E.best,E.combo));let s=e?1+(E.combo-1)*.25:1,r=Math.round(n*s*E.D.mult/10)*10;E.score+=r,Ks(se(t)+(e&&E.combo>1?`  ×${s.toFixed(2).replace(/0$/,"")}`:""),r,i)}var Ws=0,Cr=n=>{Ws=Math.min(1,Ws+n)};function Ra(n,t){let e=qe(n),i=qe(n+60);M.fwd.set(i.x-e.x,0,i.z-e.z).normalize(),M.pos.set(e.x,t??Math.max(70,Ae(e.x,e.z)+60),e.z),zf(M.fwd,qs,M.quat),M.v=260,M.vel.copy(M.fwd).multiplyScalar(M.v),M.p=M.q=M.r=0,M.guide=E.mode!=="survive"&&E.mode!=="menu",M.gm=0,M.g0=performance.now(),M.aim.copy(M.fwd),M.hp=100,M.boost=Math.max(M.boost,60),M.dead=0,M.heat=0,M.jam=!1,M.hold=null,M.inv=2.5,M.msl=6,M.bomb=2,M.flare=3,E.s=n,Gt.init=!1,Zt.visible=!0,y0(),E.expo=0,Tn=null,Dn=0;for(let s of si)s.friendly||(s.life=0)}function uM(n){let t=cc.copy(M.quat).invert(),e=Pt.copy(M.aim).applyQuaternion(t),i=Math.atan2(-M.right.y,M.up.y),s=yt(.72,.46,Ue(200,400,M.v))*(At.brake?1.15:1)*E.D.turn,r=0,o=0,a=0,l=Math.abs(At.pitch)+Math.abs(At.roll)+Math.abs(At.yaw)>.04;l?M.kb=.35:M.kb-=n;let c=Math.abs(M.fwd.y)>.86;if(l||!At.mouse){let d=At.roll*82*Oe-i;d=Math.atan2(Math.sin(d),Math.cos(d)),Math.abs(At.roll)<.04&&(c||At.pitch>.3&&Math.abs(M.fwd.y)>.5)&&(d=0),r=at(d*5,-4.2,4.2),o=At.pitch*s;let f=Math.abs(At.roll)*Math.abs(Math.sin(i));if(Math.sign(At.roll)===Math.sign(i)&&(o+=f*s*.72*(1-Math.max(0,At.pitch)*.4)),o=at(o,-s*.7,s*1.1),a=-At.yaw*.32,Math.abs(At.pitch)<.05&&!c){M.hold??=at(M.fwd.y,-.6,.6);let g=at((M.hold-M.fwd.y)*3,-.5,.5);o+=g*Math.cos(i),a+=g*Math.sin(i),Math.abs(At.roll)<.05&&(M.hold=Re(M.hold,0,.5,n))}else M.hold=null;M.aim.copy(M.fwd)}else{M.hold=null;let u=Math.acos(at(e.x,-1,1)),d;if(c||u>1)d=Math.atan2(e.z,e.y)*Ue(.03,.2,u);else{let f=Math.atan2(M.aim.z,M.aim.x)-Math.atan2(M.fwd.z,M.fwd.x),g=Math.atan2(Math.sin(f),Math.cos(f));d=at(g*5.2,-84*Oe,84*Oe)-i,d=Math.atan2(Math.sin(d),Math.cos(d))}r=at(d*5.5,-4.4,4.4),o=at(Math.atan2(e.y,Math.max(e.x,.05))*5.2,-s*.75,s*1.1),a=at(-Math.atan2(e.z,Math.max(e.x,.05))*1.6,-.3,.3)}let h=E.D.assist*(en.on?1.6:1);if(h>0&&!M.dead)for(let u of[.45,.9,1.4]){le.copy(M.pos).addScaledVector(M.vel,u);let d=le.y-Math.max(0,ii(le.x,le.z));if(d<E.D.clr){Ir(le.x,le.z,Pe),Pe.y=Math.max(Pe.y,.25);let f=gi.crossVectors(M.fwd,Pe).multiplyScalar(h*at((E.D.clr-d)/40,.1,1)*(1.15-u*.45)).applyQuaternion(cc.copy(M.quat).invert());o+=f.z*1.2,a+=f.y*.6,At.mouse&&!l&&M.aim.addScaledVector(Pe,.35*h*n).normalize();break}}M.p=Re(M.p,r,9,n),M.q=Re(M.q,o,7,n),M.r=Re(M.r,a,6,n)}function fM(){if(At.roll||At.pitch||E.over||E.mode==="menu"){M.guide=!1;return}let n=qe(E.s+260);At.mouse=!0,M.aim.set(n.x-M.pos.x,Math.max(75,Ae(n.x,n.z)+55)-M.pos.y,n.z-M.pos.z).normalize()}var ps=new pn,jl=Et();function dM(n){if(M.dead)return;jl.copy(M.pos),M.guide&&fM(),uM(n),ps.setFromAxisAngle(vc,M.p*n),M.quat.multiply(ps),ps.setFromAxisAngle(Qp,M.q*n),M.quat.multiply(ps),ps.setFromAxisAngle(qs,M.r*n),M.quat.multiply(ps).normalize(),M.fwd.set(1,0,0).applyQuaternion(M.quat),M.up.set(0,1,0).applyQuaternion(M.quat),M.right.set(0,0,1).applyQuaternion(M.quat);let t=At.boost&&M.boost>0&&!M.lockout;M.boost<=0&&(M.lockout=!0),(M.boost>18||!At.boost)&&(M.lockout=!1),M.ab=Re(M.ab,t?1:0,t?7:4,n),t&&!M.wasBo&&(_n.play("ab_ignite",{gain:.55}),Cr(.18)),M.wasBo=t;let e=(t?395:At.brake?165:262)-M.fwd.y*55-Math.abs(M.q)*34;M.v=Re(M.v,e,t?1.15:At.brake?1.3:.75,n),M.boost=at(M.boost+(t?-15:3.5*E.D.fill+24*E.near)*n,0,100),Pt.copy(M.vel).normalize().lerp(M.fwd,1-Math.exp(-6.5*n)).normalize(),M.vel.copy(Pt).multiplyScalar(M.v),M.pos.addScaledVector(M.vel,n);let i=M.pos.y-Ae(M.pos.x,M.pos.z),s=99;for(let o of[-1,1])for(let a of[16,30,46])if(le.copy(M.pos).addScaledVector(M.right,o*a),le.y=M.pos.y+M.right.y*o*a,ii(le.x,le.z)>le.y){s=Math.min(s,a);break}let r=Math.max(Ue(34,9,i),s<99?Ue(60,14,s):0)*Ue(170,240,M.v);E.near=Re(E.near,r,6,n),M.agl=i,E.near>.35&&E.mode!=="menu"&&(E.nearScore+=n*E.near*(M.v/260),E.nearScore>3&&(E.nearScore=0,Zs(100,"초저공 비행",!1,"#ffd27a"),E.combo&&(E.comboT=Math.max(E.comboT,5)))),E.topV=Math.max(E.topV,M.v),E.minAgl=Math.min(E.minAgl,i),pM(n),M.inv-=n,M.hitT+=n,M.hitT>7&&M.hp<60&&(M.hp=Math.min(60,M.hp+5*n))}function dc(n,t){M.dead||M.inv>0||E.over||E.mode==="menu"||(n*=t==="rock"?Math.max(.6,E.D.dmg):E.D.dmg,M.hp-=n,E.dmgTaken+=n,M.hitT=0,ce.dmgT=Math.min(1,(ce.dmgT||0)+.25+n*.012),Cr(.2+n*.012),pe.hit(),M.hp<=0?gf(t):M.hp<30&&pe.say("Warning. Damage critical",12))}function gf(n){M.dead||(M.dead=1e-4,M.why=n,Zt.visible=!1,E.combo=0,Oo(M.pos,2.2,{v:Pt.copy(M.vel).multiplyScalar(n==="rock"?-.1:.5),ground:n==="rock"}),Aa(Pt.set(M.pos.x,Math.min(M.pos.y,Ae(M.pos.x,M.pos.z)+1),M.pos.z),3,20),Cr(1),_n.play("crash",{gain:.9}),pe.lock(0),pe.gun(0),E.mode!=="menu"&&(E.deaths++,Ks(n==="rock"?"지형 충돌":"격추당함",0,"#ff6b5a")))}function pM(n){if(b0(M.pos))return gf("rock");let t=0;Pe.set(0,0,0);for(let[r,o,a]of[[8,0,0],[-3,6.4,-.4],[-3,-6.4,-.4],[-8,0,-.6],[0,0,-1.4]]){Pt.copy(M.pos).addScaledVector(M.fwd,r).addScaledVector(M.right,o).addScaledVector(M.up,a);let l=Ae(Pt.x,Pt.z),c=l-Pt.y;if(c>0){l<=.01?le.set(0,1,0):Ir(Pt.x,Pt.z,le);let h=c*Math.max(.2,le.y);h>t&&(t=h,Pe.copy(le))}}if(M.scrape-=n,t<=0)return;let e=-M.vel.dot(Pe),i=E.D.crash;if(e>i||t>14)return gf("rock");M.pos.addScaledVector(Pe,t+.6),Pt.copy(M.vel).addScaledVector(Pe,Math.max(0,e)*1.25).normalize(),M.vel.copy(Pt).multiplyScalar(M.v);let s=le.copy(M.fwd).lerp(Pt,.65).addScaledVector(Pe,.1).normalize();zf(s,M.up,M.quat),M.fwd.copy(s),M.aim.lerp(s,.6).normalize(),M.v*=.94;for(let r=0;r<14;r++)ri.spark(M.pos,le.copy(M.vel).multiplyScalar(Y(.3,.8)).add(gi.set(Y(-25,25),Y(0,30),Y(-25,25))),Y(.3,.8),.1);for(let r=0;r<5;r++)un.add(M.pos.x,M.pos.y,M.pos.z,M.vel.x*.3+Y(-9,9),Y(2,12),M.vel.z*.3+Y(-9,9),Y(.8,1.8),1.5,Y(6,11),.42,.27,.18,.6,0,1.6);M.scrape<=0&&(M.scrape=.35,dc(10+e*.32,"rock"))}var Sc=1150;function E0(n,t,e,i,s,r=1.5,o){Wi.length>420&&Wi.shift(),Wi.push({x:n.x,y:n.y,z:n.z,vx:t.x*e,vy:t.y*e,vz:t.z*e,t:0,life:r,friendly:i,dmg:s,col:o||(i?[9,5.2,1.6]:[9,1.7,.7]),w:i?.13:.17})}var wc=(n,t,e,i)=>{let s=n.pos.distanceTo(t)/e;return i.copy(n.pos).addScaledVector(n.vel,s)};function S0(n,t,e){let i=null,s=.052*E.D.magnet*(en.on?1.7:1);for(let r of nn){if(r.dead||r.noAim)continue;wc(r,n,Sc+M.v,Pe).sub(n);let o=Pe.length();if(o>t)continue;let a=Math.acos(at(Pe.dot(M.fwd)/o,-1,1));a<s&&(s=a,i=r,e.copy(Pe).divideScalar(o))}return i}var xf=Et(),mM=Et();function gM(n){if(!E.D.auto||M.dead||E.over||E.mode==="menu"){M.auto=null;return}if(M.heat>.85?M.rest=!0:M.heat<.4&&(M.rest=!1),M.autoT=(M.autoT||0)-n,M.autoT<=0){M.autoT=.1;let t=S0(M.pos,1400,xf);M.auto=t&&Dr(M.pos,mM.set(t.pos.x,t.pos.y+t.cy+3,t.pos.z),1)?t:null}(M.rest||M.auto?.dead)&&(M.auto=null)}function xM(n){gM(n);let t=At.gun||!!M.auto;M.gunT-=n,M.heat=Math.max(0,M.heat-(t&&!M.jam?0:.42)*n),M.jam&&M.heat<.25&&(M.jam=!1);let e=t&&!M.dead&&!M.jam&&!E.over;if(pe.gun(e?1:0),M.gun=Re(M.gun,e?1:0,25,n),e){for(M.heat+=.2*n,M.heat>=1&&(M.jam=!0,pe.beep(220,.25,.1));M.gunT<=0;){M.gunT+=.026;let s=Pt.copy(M.pos).addScaledVector(M.fwd,8.5).addScaledVector(M.up,.6),r=le.copy(M.fwd);S0(s,1900,xf)&&r.lerp(xf,E.D.pull).normalize(),r.x+=Y(-1,1)*.0035,r.y+=Y(-1,1)*.0035,r.z+=Y(-1,1)*.0035,E0(s,r,Sc+M.v,!0,5.5),E.shots++,Cr(.012),Math.random()<.3&&un.add(s.x,s.y,s.z,M.vel.x*.9,M.vel.y*.9+2,M.vel.z*.9,.25,.4,1.6,.5,.48,.45,.35,.5,.5)}vM=1}else M.gunT=Math.max(M.gunT,0);for(let s=Wi.length-1;s>=0;s--){let r=Wi[s];r.t+=n,Pt.set(r.x,r.y,r.z),r.x+=r.vx*n,r.y+=r.vy*n,r.z+=r.vz*n,le.set(r.x,r.y,r.z);let o=r.t>r.life;if(r.friendly)for(let l of nn){if(l.dead)continue;let c=l.r*(l.air?1.15:1.2);if(!(Math.abs(l.pos.x-r.x)>60+c||Math.abs(l.pos.z-r.z)>60+c)&&(Pe.copy(l.pos),Pe.y+=l.cy,uc(Pt,le,Pe)<c)){o=!0,E.hits++,E.hitMark=1,pc(l,r.dmg,"gun");for(let h=0;h<3;h++)ri.spark(Pe.set(r.x,r.y,r.z).lerp(l.pos,.6),gi.set(Y(-30,30),Y(0,35),Y(-30,30)).add(l.vel),Y(.2,.5),.08);break}}else if(!M.dead){let l=uc(Pt,le,M.pos);l<5.5?(o=!0,dc(r.dmg,"gun")):l<26&&!r.w1&&(r.w1=!0,pe.whoosh(.22*(1-l/30),.12,5200,1600,Y(-.8,.8)))}if(!o&&r.y<Ae(r.x,r.z)&&(o=!0,sM(Pt.set(r.x-r.vx*n,r.y-r.vy*n,r.z-r.vz*n),le)),o){Wi[s]=Wi[Wi.length-1],Wi.pop();continue}let a=.018;r.t>.012&&ri.line(r.x-r.vx*a,r.y-r.vy*a,r.z-r.vz*a,r.x,r.y,r.z,r.w,...r.col)}MM(n);let i=n*E.D.reload;if(M.mslT+=i,M.mslGap=(M.mslGap||0)-n,E.D.freeMsl&&(M.msl=6),M.msl<6&&M.mslT>3.6&&(M.msl++,M.mslT=0,pe.beep(660,.04,.03)),M.msl>=6&&(M.mslT=0),M.bombT+=i,M.bomb<2&&M.bombT>11&&(M.bomb++,M.bombT=0),M.bomb>=2&&(M.bombT=0),M.flareT+=i,M.flare<3&&M.flareT>9&&(M.flare++,M.flareT=0),M.flare>=3&&(M.flareT=0),M.flareOn-=n,E.D.autoFlare&&M.flare>0&&M.flareOn<=0&&si.some(s=>!s.friendly&&!s.lost&&s.pos.distanceTo(M.pos)<750)&&(At.flare=!0),!M.dead&&!E.over){if(At.msl&&M.msl>0&&M.mslGap<=0){let s=Pt.copy(M.pos).addScaledVector(M.right,4.4*M.side).addScaledVector(M.up,-.9);Of(s,M.fwd,!0,Dn>=1&&hM(Tn)?Tn:null,M.v),M.side*=-1,M.mslGap=.18,E.D.freeMsl||M.msl--,M.mslT=0,Cr(.12),pe.whoosh(.7,1.5)}if(At.bomb&&M.bomb>0){M.bomb--,M.bombT=0;let s=Wn.bomb();me.add(s),Lo.push({m:s,pos:M.pos.clone().addScaledVector(M.up,-2),vel:M.vel.clone(),aim:w0(Et()),t:0}),_n.play("bomb_release",{gain:.8}),_n.play("bomb_fall",{gain:.35,delay:.4})}if(At.flare&&M.flare>0){M.flare--,M.flareT=0,M.flareOn=2.2;for(let s=0;s<10;s++)Gs.push({p:M.pos.clone(),t:-(s>>1)*.085,leg:s>>1,side:s%2?1:-1,on:!1});pe.whoosh(.4,.7,4e3,900)}}At.msl=At.bomb=At.flare=!1,yM(n);for(let s=Lo.length-1;s>=0;s--){let r=Lo[s];if(r.t+=n,r.vel.y-=9.81*1.7*n,r.t>.5){Pt.subVectors(r.aim,r.pos);let a=Math.max(.3,Pt.length()/Math.max(120,r.vel.length()));Pt.divideScalar(a),r.vel.x=Re(r.vel.x,Pt.x,1.3,n),r.vel.z=Re(r.vel.z,Pt.z,1.3,n)}r.pos.addScaledVector(r.vel,n),r.m.position.copy(r.pos),r.m.quaternion.setFromUnitVectors(vc,Pt.copy(r.vel).normalize());let o=Ae(r.pos.x,r.pos.z);if(r.pos.y<o+1||nn.some(a=>!a.dead&&a.type==="bunker"&&Math.hypot(a.pos.x-r.pos.x,a.pos.z-r.pos.z)<30&&r.pos.y<o+17)){me.remove(r.m),Lo.splice(s,1),r.pos.y=o+1,Oo(r.pos,4.6,{ground:!0}),Aa(r.pos,4,12),pe.boom(r.pos,1.4),Cr(at(420/r.pos.distanceTo(M.pos),0,.7));let a=0;for(let l of[...nn])if(!l.dead){let c=l.pos.distanceTo(r.pos);c<105&&(pc(l,420*(1-c/150),"bomb"),l.dead&&a++)}a>1&&Zs(200*a,se("폭탄 한 발에 {0}개 파괴",a),!1,"#ffd27a"),!M.dead&&r.pos.distanceTo(M.pos)<50&&dc(35,"blast")}}}var vM=0;function yM(n){Do.begin();for(let t=Gs.length-1;t>=0;t--){let e=Gs[t];if(e.t+=n,e.t<0)continue;if(!e.on){if(M.dead){Gs.splice(t,1);continue}let s=e.leg/4;e.on=!0,e.e=e.em=0,e.life=2.5,e.p.copy(M.pos).addScaledVector(M.fwd,-2).addScaledVector(M.up,-1.7).addScaledVector(M.right,e.side*1.3),e.b=M.vel.clone(),e.r=Et().addScaledVector(M.fwd,30).addScaledVector(M.right,e.side*yt(37,6,s)).addScaledVector(M.up,yt(15,-13,s)),e.side>0&&(e.leg%3===0&&Uf(e.p,12,[9,6.5,4]),pe.whoosh(.16,.16,5200,1500))}if(e.b.multiplyScalar(Math.exp(-(e.ember?.5:.1)*n)),e.r.multiplyScalar(Math.exp(-.6*n)),e.r.y-=(e.ember?16:23)*n,e.p.addScaledVector(e.b,n).addScaledVector(e.r,n),e.t>e.life||e.p.y<Ae(e.p.x,e.p.z)){Gs.splice(t,1);continue}let i=1-e.t/e.life;if(e.ember){Do.add(e.p,.8,.5*i);continue}Do.add(e.p,3.4*Y(.88,1.12),Math.min(1,i*4)*Y(.75,1.1)),e.e-=n,e.e<=0&&(e.e=ys?.035:.022,un.add(e.p.x-e.b.x*n,e.p.y-e.b.y*n,e.p.z-e.b.z*n,e.b.x+e.r.x*.2,e.b.y+e.r.y*.2,e.b.z+e.r.z*.2,Y(1.5,1.9),.4,Y(.75,1.05),.8,.78,.76,.75,.6,.12,0,.12)),e.em-=n,e.em<=0&&(e.em=ys?.12:.06,Gs.push({p:e.p.clone(),b:e.b.clone(),r:Et(e.r.x*.6+Y(-5,5),e.r.y*.6+Y(-5,5),e.r.z*.6+Y(-5,5)),t:0,life:Y(.3,.7),on:!0,ember:!0}))}Do.end()}function w0(n){let t=Pe.copy(M.pos),e=gi.copy(M.vel);for(let r=0;r<160;r++){e.y-=9.81*1.7*.08,t.addScaledVector(e,.08);let o=Ae(t.x,t.z);if(t.y<o){t.y=o;break}}let i=null,s=90;for(let r of nn)if(!r.dead&&!r.air){let o=Math.hypot(r.pos.x-t.x,r.pos.z-t.z);o<s&&(s=o,i=r)}return n.copy(i?i.pos:t)}var Tn=null,Dn=0,_M=n=>{Pt.copy(n.pos),Pt.y+=n.cy,Pt.sub(M.pos);let t=Pt.length();if(t>4200||t<60)return 9;le.copy(M.fwd),At.mouse&&M.kb<=0&&le.lerp(M.aim,.5).normalize();let e=Math.acos(at(Pt.dot(le)/t,-1,1));return e>.42?9:e+t/16e3};function MM(n){if(M.dead||E.over){Tn=null,Dn=0,pe.lock(0);return}if(M.lkT=(M.lkT||0)-n,M.lkT<=0||At.next){M.lkT=.12,gi.copy(M.pos);let t=nn.filter(i=>!i.dead&&!i.noLock).map(i=>[i,_M(i)]).filter(i=>i[1]<9).sort((i,s)=>i[1]-s[1]).filter(([i],s)=>s<6&&Dr(Et().copy(M.pos),Et(i.pos.x,i.pos.y+i.cy+3,i.pos.z),1)),e=t.findIndex(i=>i[0]===Tn);At.next&&t.length?(Tn=t[(e+1)%t.length][0],Dn=0):e<0?(Tn=t[0]?.[0]||null,Dn=0):t[0][1]<t[e][1]-.13&&(Tn=t[0][0],Dn=0),At.next=!1}Tn&&(Dn=Math.min(1,Dn+n/.55)),pe.lock(!Tn||E.mode==="race"?0:Dn>=1?2:1),Dn>=1&&!M.wasLock?M.wasLock=!0:Dn<1&&(M.wasLock=!1)}var Ff=[];function Of(n,t,e,i,s,r={}){let o=Ff.pop()||Wn.missile();o.visible=!0,me.add(o);let a={m:o,pos:n.clone(),dir:t.clone().normalize(),v:Math.max(r.v0??s+40,60),vmax:r.vmax??(e?860:560),turn:r.turn??(e?2.6:1.12),friendly:e,target:i,life:r.life??(e?7:11),t:0,trail:Lf({life:e?2.2:3.6,w0:.5,w1:e?3:4.4,a:.85}),vel:Et(),boost:r.boost||0,from:r.from};return si.push(a),Uf(a.pos,7,[10,6,3]),a}function bM(n){for(let e=si.length-1;e>=0;e--){let i=si[e];i.t+=n,i.life-=n,i.v=Math.min(i.vmax,i.v+(i.friendly?620:380)*n);let s=i.friendly?i.target:M;jl.copy(i.pos);let r=i.life<=0;if(i.friendly&&i.target?.dead&&(i.target=null),!i.friendly&&M.dead&&(i.lost=!0),!i.friendly&&!i.lost&&M.flareOn>0&&i.pos.distanceTo(M.pos)<1500&&(!i.rolled||M.flareOn>i.rolled)&&(i.rolled=M.flareOn+.1,Math.random()<.86)){i.lost=!0;let o=Gs.find(a=>a.on);i.decoy=o?o.p.clone():null,i.life=Math.min(i.life,1.6),Zs(60,"미사일 기만",!1,"#9fe3ff")}if(s&&!i.lost&&i.t>(i.friendly?.18:.35)){let o=i.friendly?s.cy:0;Pt.copy(s.pos),Pt.y+=o;let a=Pt.distanceTo(i.pos);if(Pt.addScaledVector(s.vel,Math.min(a/i.v,2.2)).sub(i.pos).normalize(),!i.friendly&&a>300){let l=Ae(i.pos.x+i.dir.x*140,i.pos.z+i.dir.z*140);i.pos.y+i.dir.y*140<l+18&&(Pt.y+=.55),Pt.normalize()}if(i.friendly&&s.air===!1&&a>450){let l=Ae(i.pos.x+i.dir.x*160,i.pos.z+i.dir.z*160);i.pos.y+i.dir.y*160<l+12&&(Pt.y+=.5),Pt.normalize()}fc(i.dir,Pt,i.turn*n*(i.boost>0?.5:1)),i.dir.dot(le.copy(s.pos).sub(i.pos).normalize())<-.1&&i.t>1&&(i.lost=!0,i.life=Math.min(i.life,1.1),i.friendly||Zs(80,"미사일 회피",!1,"#9fe3ff"))}else i.decoy&&(Pt.subVectors(i.decoy,i.pos).normalize(),fc(i.dir,Pt,1.6*n));if(i.vel.copy(i.dir).multiplyScalar(i.v),i.pos.addScaledVector(i.vel,n),i.m.position.copy(i.pos),i.m.quaternion.setFromUnitVectors(vc,i.dir),i.m.userData.glow.scale.setScalar(Y(1.9,2.9)),i.trail.push(Pt.copy(i.pos).addScaledVector(i.dir,-2),E.time),i.friendly){for(let o of nn)if(!o.dead&&(Pe.copy(o.pos),Pe.y+=o.cy,uc(jl,i.pos,Pe)<o.r+5)){r=!0,pc(o,100,"msl");break}}else!M.dead&&!i.lost&&uc(jl,i.pos,M.pos)<11&&(r=!0,dc(40,"msl"));!r&&(i.pos.y<Ae(i.pos.x,i.pos.z)||b0(i.pos))&&(r=!0,!i.friendly&&!i.lost&&Zs(80,"지형으로 미사일 회피",!1,"#9fe3ff")),r&&(Oo(i.pos,.75,{ground:i.pos.y<Ae(i.pos.x,i.pos.z)+6}),pe.boom(i.pos,.6),i.trail.stop(),me.remove(i.m),Ff.push(i.m),si.splice(e,1))}let t=1e9;for(let e of si)!e.friendly&&!e.lost&&(t=Math.min(t,e.pos.distanceTo(M.pos)));E.threat=t<1e8&&!M.dead?t:0,E.beepT=(E.beepT||0)-n,E.threat&&E.beepT<=0&&(E.beepT=at(t/3800,.07,.5),pe.beep(t<700?1750:1250,.05,.1),t<3e3&&pe.say("Missile. Missile",6))}var EM={truck:{name:"보급 트럭",hp:20,r:6,cy:2,pts:100,S:1},aaa:{name:"대공포",hp:45,r:7,cy:2.5,pts:200,S:1.1},sam:{name:"지대공 미사일",hp:55,r:9,cy:3.5,pts:300,S:1.5},radar:{name:"레이더",hp:60,r:9,cy:6,pts:300,S:1.4},tank:{name:"연료 탱크",hp:40,r:10,cy:4,pts:150,S:2.7},boat:{name:"초계정",hp:45,r:9,cy:2,pts:200,S:1.3},bunker:{name:"지휘 벙커",hp:560,r:36,cy:10,pts:3e3,S:6},heli:{name:"공격 헬기",hp:70,r:9,cy:0,pts:350,air:!0,S:1.5},fighter:{name:"적 전투기",hp:90,r:11,cy:0,pts:500,air:!0,S:1.8},ace:{name:"붉은 늑대",hp:420,r:11,cy:0,pts:2500,air:!0,S:2.4}};function xi(n,t,e={}){let i=EM[n],s=Wn[n==="ace"?"fighter":n](n==="ace");s.position.copy(t),s.traverse(o=>{o.isMesh&&(o.receiveShadow=!1)}),me.add(s);let r={type:n,...i,air:!!i.air,hp:i.hp,max:i.hp,g:s,pos:t.clone(),vel:Et(),dir:Et(1,0,0),up:Et(0,1,0),v:0,dead:!1,t:Y(0,3),cool:Y(.8,2.5),...e};return!r.air&&e.h!==void 0&&(s.rotation.y=-e.h),nn.push(r),r}function SM(n,t,e,i={}){let s=qe(n),r=-Math.sin(s.h)*t,o=Math.cos(s.h)*t;for(let a=0;a<60;a++){let l=Math.max(0,e+(a&1?1:-1)*Math.ceil(a/2)*6),c=s.x+r*l,h=s.z+o*l,u=ii(c,h);if(u>(i.lo??2.2)&&u<(i.hi??60)&&Ir(c,h,Pt).y>(i.flat??.955))return Et(c,u,h)}return null}function wM(n,t){let e=qe(n),i=-Math.sin(e.h)*t,s=Math.cos(e.h)*t;for(let r=e.w+150;r<e.w+1500;r+=20){let o=e.x+i*r,a=e.z+s*r,l=ii(o,a);if(l>330&&Ir(o,a,Pt).y>.96&&Ir(o+15,a,Pt).y>.95)return Et(o,l,a)}return null}function TM(n,t,e,i,s){let r=SM(t,e,i,s);return r&&xi(n,r,{h:qe(t).h+(s?.rot||0),s:t,...s?.e})}function AM(n,t,e){let i=wM(t,e);return i&&xi(n,i,{h:Y(6.28),s:t,rim:!0})}function RM(n,t,e={}){let i=qe(n),s=qe(n+60),r=xi(e.type||"fighter",Et(i.x+Y(-30,30),t,i.z+Y(-30,30)),{ai:"chase",v:270,s:n,cool:Y(2,4),mcool:Y(5,9),jt:Y(6),...e});return r.dir.set(s.x-i.x,0,s.z-i.z).normalize(),e.back&&r.dir.negate(),r.trail=null,r}function pc(n,t,e){if(n.dead||(n.type==="bunker"&&(t*=e==="gun"?.12:e==="msl"?.8:1),n.hp-=t,n.hitT=.12,n.air&&n.hp<n.max*.55&&Math.random()<.6&&un.add(n.pos.x,n.pos.y,n.pos.z,n.vel.x*.4,n.vel.y*.4,n.vel.z*.4,Y(1,2),1.2,5,.08,.075,.07,.7,.5,.8),n.hp>0))return;n.dead=!0,E.kills++,E.killMark=1;let i=Pt.copy(n.pos);i.y+=n.air?0:1;let s=i.clone();if(Oo(s,n.S,{ground:!n.air,v:n.vel}),pe.boom(s,n.S>2?1.25:.85),pe.kill(),Cr(at(170*n.S/s.distanceTo(M.pos),0,.5)),Zs(n.pts,se("{0} 파괴",se(n.name)),!0,"#fff"),n.air||Aa(s,Math.min(5,1.4*n.S+.6),26),n.type==="fighter"||n.type==="heli"||n.type==="ace"?(n.fall=0,n.spin=Y(-5,5),n.ftrail=Lf({life:3,w0:1.2,w1:7,a:.9,c:[.16,.145,.135]})):me.remove(n.g),n.type==="tank")for(let r of nn)!r.dead&&r!==n&&r.pos.distanceTo(n.pos)<46&&setTimeout(()=>!E.paused&&pc(r,90,"chain"),Y(180,520));n.onDead?.(n)}function vf(n){let t=nn[n];me.remove(t.g),t.trail?.stop(),t.ftrail?.stop(),nn.splice(n,1)}function T0(){for(;nn.length;)vf(0);for(;si.length;){let n=si.pop();n.trail.stop(),me.remove(n.m),Ff.push(n.m)}for(Wi.length=0;Lo.length;)me.remove(Lo.pop().m);Gs.length=0,Do.begin(),Do.end(),$s.length=0,un.clear(),ri.clear(),Sa.forEach(n=>{n.P.length=0,n.live=n.busy=!1,n.mesh.visible=!1})}function yf(n,t,e,i,s){wc({pos:M.pos,vel:M.vel},t,e,le).sub(t).normalize();let r=i*E.D.aim;le.x+=Y(-1,1)*r,le.y+=Y(-1,1)*r,le.z+=Y(-1,1)*r,E0(t,le.normalize(),e,!1,s,1.9)}function CM(n){let t=Dt.position;for(let e=nn.length-1;e>=0;e--){let i=nn[e];if(i.t+=n,i.hitT=(i.hitT||0)-n,i.dead){if(i.fall===void 0){nn.splice(e,1);continue}i.fall+=n,i.vel.y-=22*n,i.vel.multiplyScalar(Math.exp(-.12*n)),i.pos.addScaledVector(i.vel,n),i.g.position.copy(i.pos),i.g.rotateX(i.spin*n),i.g.rotateZ(-.8*n),i.ftrail.push(i.pos,E.time),Math.random()<n*45&&un.add(i.pos.x,i.pos.y,i.pos.z,i.vel.x*.7,i.vel.y*.7,i.vel.z*.7,Y(.3,.7),2,3.5,.1,.09,.08,.9,1.1,.5),(i.pos.y<Ae(i.pos.x,i.pos.z)||i.fall>7)&&(Oo(i.pos,2,{ground:!0,v:i.vel}),pe.boom(i.pos,.9),Aa(Pt.set(i.pos.x,Ae(i.pos.x,i.pos.z),i.pos.z),3,18),vf(e));continue}let s=i.pos.distanceTo(M.pos),r=!M.dead&&!E.over&&E.mode!=="menu";if(i.d=s,i.g.visible=s<9e3,i.type==="radar"&&(i.g.userData.dish.rotation.y+=n*1.5),i.path){i.s+=i.spd*n;let o=qe(i.s),a=i.latf?i.latf(i.s):0,l=o.x-Math.sin(o.h)*a,c=o.z+Math.cos(o.h)*a;i.vel.set((l-i.pos.x)/n,0,(c-i.pos.z)/n),i.vel.length()>60&&i.vel.setLength(i.spd),i.pos.set(l,Ae(l,c),c),i.g.position.copy(i.pos),i.g.rotation.y=-Math.atan2(i.vel.z,i.vel.x)}if((i.type==="aaa"||i.type==="boat")&&s<2100&&r){let o=i.g.userData;if(Pt.copy(i.pos),Pt.y+=4,o.turret){let a=Math.atan2(-(M.pos.z-i.pos.z),M.pos.x-i.pos.x)-i.g.rotation.y;o.turret.rotation.y=a,o.barrel.rotation.z=Math.asin(at((M.pos.y-i.pos.y)/s,-.2,.98))}i.cool-=n*E.D.eRate,i.cool<0&&(i.burst>0?(i.bt=(i.bt||0)-n,i.bt<=0&&(i.bt=.075,i.burst--,yf(i,Pt,880,.026,5),s<700&&i.burst%3===0&&pe.whoosh(.12,.09,1500,400))):(i.cool=Y(1,2.3),i.burst=s<1700&&Dr(Et().copy(Pt),M.pos,2)?14:0,i.burst&&(i.cool=-.01),i.fired&&i.burst?(i.fired=!1,i.burst=0,i.cool=Y(1.1,2)):i.fired=!0))}if(i.type==="sam"){let o=i.g.userData;o.turret.rotation.y=Re(o.turret.rotation.y,Math.atan2(-(M.pos.z-i.pos.z),M.pos.x-i.pos.x)-i.g.rotation.y,2,n),i.cool-=n*E.D.eRate,i.cool<0&&r&&(i.cool=.5,s<3600&&s>350&&si.filter(a=>!a.friendly).length<3&&Dr(Et(i.pos.x,i.pos.y+7,i.pos.z),M.pos,2)&&(A0(i.pos),i.cool=Y(6,9)))}if(i.type==="heli"){i.g.userData.rotor.rotation.y+=n*30,i.g.userData.tail.rotation.z+=n*40;let o=i.home??=i.pos.clone();Pt.set(Math.sin(i.t*.5+o.x)*22,Math.sin(i.t*.8)*5,Math.cos(i.t*.43)*22).add(o),i.vel.subVectors(Pt,i.pos).multiplyScalar(.9),i.vel.length()>40&&i.vel.setLength(40),i.pos.addScaledVector(i.vel,n);let a=Math.atan2(-(M.pos.z-i.pos.z),M.pos.x-i.pos.x);i.g.position.copy(i.pos),i.yaw=(i.yaw??a)+at(Math.atan2(Math.sin(a-(i.yaw??a)),Math.cos(a-(i.yaw??a))),-1.4*n,1.4*n),i.g.rotation.set(0,i.yaw,-.08+Math.sin(i.t)*.04,"YXZ"),i.cool-=n*E.D.eRate,s<1500&&r&&i.cool<0&&(i.bt=(i.bt||0)-n,i.bt<0&&(i.bt=.1,i.n=(i.n||0)+1,yf(i,Et().copy(i.pos),820,.022,4.5),i.n>11&&(i.n=0,i.cool=Y(1.4,2.6))))}(i.type==="fighter"||i.type==="ace")&&PM(i,n,s,r),!i.air&&E.mode==="strike"&&i.s!==void 0&&E.s-i.s>5200&&s>3500&&vf(e)}}var A0=(n,t={})=>{let e=Et(n.x,n.y+6,n.z);Pt.subVectors(M.pos,e).normalize(),Pt.y=Math.max(Pt.y,.45),Of(e,Pt.normalize(),!1,M,60,{v0:90,...t});for(let i=0;i<10;i++)un.add(e.x,e.y-3,e.z,Y(-14,14),Y(0,6),Y(-14,14),Y(1.5,3),2,Y(6,10),.6,.52,.45,.7,.2,1.4);pe.whoosh(at(500/e.distanceTo(M.pos),.05,.6),1.8,1600,200)};function PM(n,t,e,i){let s=_a(n.pos.x,n.pos.z,n.s??-1,900);n.s=s.s;let r=qe(n.s),o=r.w<300&&n.pos.y<420&&s.d<r.w+260,a=265,l=n.type==="ace",c=Pt.subVectors(M.pos,n.pos),h=E.s-n.s,u=n.goal??=Et();if(o||n.ai==="canyon"){let y=qe(n.s+(n.rev?-1:1)*240),m=Math.sin(n.t*.9+n.jt)*Math.min(34,r.w*.35),p=at(i?M.pos.y+12*Math.sin(n.t*.7+n.jt):90,40,330);u.set(y.x-Math.sin(y.h)*m-n.pos.x,p-n.pos.y,y.z+Math.cos(y.h)*m-n.pos.z),u.y>90&&(u.y=90),u.normalize(),h>0?(e<900&&Dr(Et().copy(n.pos),M.pos,3)&&u.lerp(le.copy(M.pos).addScaledVector(M.vel,e/1100).sub(n.pos).normalize(),.75).normalize(),a=M.v+at((e-430)*.14,-55,85)):a=M.v*(n.rev?.9:.93)+at((520-e)*.1,-45,45)}else{le.copy(n.pos).sub(M.pos).normalize();let y=le.dot(M.fwd)>.93&&e<1300&&n.dir.dot(M.fwd)>-.2;n.evade=(n.evade||0)-t,y&&n.evade<-2.2&&(n.evade=Y(1.6,3),n.ev=Et(Y(-1,1),Y(-.35,.7),Y(-1,1)).cross(n.dir).normalize()),n.evade>0?u.copy(n.dir).addScaledVector(n.ev,1.3).normalize():e<260&&n.dir.dot(c)>0?u.copy(n.dir).addScaledVector(n.up,.8).normalize():u.copy(M.pos).addScaledVector(M.vel,at(e/1100,0,1.5)).sub(n.pos).normalize(),a=l?310:268;let m=E.arena;if(m){let p=n.pos.x-m.x,_=n.pos.z-m.z,x=Math.hypot(p,_);x>m.r&&u.add(Pe.set(-p/x,0,-_/x).multiplyScalar(at((x-m.r)/500,0,2))).normalize(),n.pos.y>760&&(u.y-=.5)}}for(let y of[.7,1.5,2.6]){le.copy(n.pos).addScaledVector(n.dir,n.v*y);let m=le.y-Ae(le.x,le.z);if(m<38){Ir(le.x,le.z,Pe),u.addScaledVector(Pe,.6+(38-m)/60),u.y+=.7/y,u.normalize();break}}le.copy(n.dir),fc(n.dir,u,(l?.72:.52)*(o?1.5:1)*t),n.v=Re(n.v,a,.9,t),n.vel.copy(n.dir).multiplyScalar(n.v),n.pos.addScaledVector(n.vel,t);let d=Ae(n.pos.x,n.pos.z)+14;n.pos.y<d&&(n.pos.y=Re(n.pos.y,d+6,9,t)),Pe.subVectors(n.dir,le).divideScalar(Math.max(t,.001)).multiplyScalar(n.v*.9),Pe.y+=9.81,Pe.normalize(),n.up.lerp(Pe,1-Math.exp(-3.2*t)).normalize(),zf(n.dir,n.up,n.g.quaternion),n.g.position.copy(n.pos);let f=at((n.v-240)/90,.25,1);for(let y of n.g.userData.flame)y.scale.set(f*Y(.85,1.1),1,1);if(l&&(n.trail??=Lf({life:2.6,w0:.3,w1:1.8,a:.5,c:[1.1,.5,.42]}),n.trail.push(Pt.copy(n.pos).addScaledVector(n.dir,-10),E.time)),!i)return;n.cool-=t*E.D.eRate,n.mcool-=t*E.D.eRate;let g=n.dir.dot(Pt.copy(M.pos).addScaledVector(M.vel,e/1300).sub(n.pos).normalize());n.cool<0&&e<950&&g>.988&&(n.bt=(n.bt||0)-t,n.bt<0&&(n.bt=.06,n.n=(n.n||0)+1,yf(n,Et().copy(n.pos).addScaledVector(n.dir,11),1150+n.v*.5,.013,5),n.n>(l?24:14)&&(n.n=0,n.cool=Y(1.4,3)))),n.mcool<0&&e>550&&e<2800&&g>.93&&si.filter(y=>!y.friendly).length<2&&Dr(Et().copy(n.pos),M.pos,2)&&(n.mcool=l?Y(6,9):Y(10,16),Of(Et().copy(n.pos).addScaledVector(n.up,-2),n.dir,!1,M,n.v,{life:7,vmax:600,turn:1.2}))}var Gt={mode:0,init:!1,q:new pn,dist:17,fov:62,shot:null,shotT:0,look:Et(),kick:Et()},R0=["추적","근접 추적","조종석"],An=Et(),gs=Et(),ya=Et(),Pi=new pn,Tc=(n,t,e)=>(hc.lookAt(ya.set(0,0,0),n,t),e.setFromRotationMatrix(hc));function IM(n){An.copy(M.vel).normalize(),At.mouse&&M.kb<=0&&An.lerp(M.aim,.38).normalize(),At.back&&An.negate();let t=Ue(.7,.97,Math.abs(M.fwd.y));gs.copy(qs).lerp(M.up,.26+.74*t).normalize(),Tc(An,gs,Pi),Gt.init||(Gt.q.copy(Pi),Gt.dist=25,Gt.init=!0),Gt.q.slerp(Pi,At.back?1:1-Math.exp(-7.5*n));let e=Gt.mode===1;Gt.dist=Re(Gt.dist,(e?16.5:25)+M.ab*6-(At.brake?4:0),3.5,n),An.set(0,0,-1).applyQuaternion(Gt.q),gs.set(0,1,0).applyQuaternion(Gt.q),Dt.position.copy(M.pos).addScaledVector(An,-Gt.dist).addScaledVector(gs,e?4.2:7.2);let i=Ae(Dt.position.x,Dt.position.z)+2.6;Dt.position.y<i&&(Dt.position.y=i),Dt.quaternion.copy(Gt.q),Gt.fov=Re(Gt.fov,60+Ue(200,400,M.v)*20,4,n)}function DM(n){An.copy(d0).applyQuaternion(M.quat).add(M.pos),Dt.position.copy(An),Tc(gs.set(1,-.035,0),qs,Pi);let t=ya.copy(M.aim).applyQuaternion(cc.copy(M.quat).invert()),e=At.mouse?at(Math.atan2(t.z,t.x),-.6,.6)*.45:0,i=At.mouse?at(Math.atan2(t.y,t.x),-.3,.6)*.4:0;Gt.hy=Re(Gt.hy||0,e,5,n),Gt.hp=Re(Gt.hp||0,i,5,n),Dt.quaternion.copy(M.quat).multiply(ps.setFromAxisAngle(qs,-Gt.hy)).multiply(ps.setFromAxisAngle(Qp,Gt.hp)).multiply(Pi),At.back&&Dt.quaternion.copy(M.quat).multiply(ps.setFromAxisAngle(qs,2.6)).multiply(Pi),Gt.fov=Re(Gt.fov,70+Ue(200,400,M.v)*10,4,n),Gt.init=!1}function LM(n){M.dead+=n;let t=M.dead*.25+1;An.set(M.pos.x+Math.cos(t)*95,0,M.pos.z+Math.sin(t)*95),An.y=Math.max(M.pos.y+34,Ae(An.x,An.z)+12),Dt.position.lerp(An,1-Math.exp(-1.7*n));let e=Ae(Dt.position.x,Dt.position.z)+4;Dt.position.y<e&&(Dt.position.y=e),Tc(gs.subVectors(M.pos,Dt.position).normalize(),qs,Pi),Dt.quaternion.slerp(Pi,1-Math.exp(-5*n)),Gt.fov=Re(Gt.fov,55,3,n)}var Wp=["flyby","wing","front","low","flyby","chase","over"];function UM(n,t=M){Gt.shotT-=n;let e=Gt.shot;if(!e||Gt.shotT<=0||e.k==="flyby"&&e.p.distanceTo(t.pos)>520&&e.t>2.4){Gt.si=((Gt.si??-1)+1)%Wp.length;let a=E.mode==="menu"?Ci.shot():Wp[Gt.si];if(Gt.shot={k:a,t:0,p:Et(),o:Y()<.5?1:-1},Gt.shotT=a==="flyby"?9:6.5,a==="flyby"){let l=qe(E.s+640),c=Gt.shot.o,h=Math.min(26,l.w*.5),u=l.x-Math.sin(l.h)*c*h,d=l.z+Math.cos(l.h)*c*h;Gt.shot.p.set(u,Math.max(Ae(u,d)+5,t.pos.y-28),d)}}let i=Gt.shot;i.t+=n;let s=M.fwd,r=45;if(i.k==="flyby"){Dt.position.copy(i.p),An.copy(t.pos);let a=An.distanceTo(i.p);r=at(1700/Math.max(a,10),16,62)}else{let a={wing:[3-i.t*.8,1.6,17*i.o],front:[27-i.t,.5,9*i.o],low:[-15,-3.4+i.t*.3,6*i.o],chase:[-25,5.5,0],over:[-8+i.t*1.5,20,7*i.o]}[i.k];ya.set(-M.vel.z,0,M.vel.x).normalize(),gs.copy(M.vel).normalize(),An.crossVectors(ya,gs),Dt.position.copy(M.pos).addScaledVector(gs,a[0]).addScaledVector(An,a[1]).addScaledVector(ya,a[2]),An.copy(M.pos).addScaledVector(s,i.k==="chase"?40:1),r=i.k==="chase"?58:48}let o=Ae(Dt.position.x,Dt.position.z)+2.5;Dt.position.y<o&&(Dt.position.y=o),Tc(An.sub(Dt.position).normalize(),qs,Pi),i.k==="flyby"&&i.t>.05?Dt.quaternion.slerp(Pi,1-Math.exp(-14*n)):Dt.quaternion.copy(Pi),Gt.fov=i.t<.05?r:Re(Gt.fov,r,6,n),Gt.init=!1}function NM(n,t){Ws=Math.max(0,Ws-n*1.25);let e=Ws*Ws+.012*M.ab+.02*E.near*Ue(200,380,M.v)+.012*Ue(5,9,qt.n),i=r=>Math.sin(t*(31+r*7.3)+r*2)*.6+Math.sin(t*(57+r*11.1)+r*5)*.4;(E.mode!=="menu"||Ws>0)&&(Dt.rotateX(i(1)*e*.045),Dt.rotateY(i(2)*e*.045),Dt.rotateZ(i(3)*e*.05));let s=Dt.aspect<1.25?2*Math.atan(Math.tan(Gt.fov*Oe/2)*Math.min(1.3,1.25/Dt.aspect))/Oe:Gt.fov;Math.abs(Dt.fov-s)>.01&&(Dt.fov=s,Dt.updateProjectionMatrix()),Dt.updateMatrixWorld()}function zM(){let n=[];Zt.traverse(x=>{x!==Zt&&n.push(x)});let{pos:t,quat:e,vel:i,...s}=qt,r=qt.quat.clone(),o=new Set([Zt,Gi.userData.head]),a=()=>n.map(x=>(x.updateMatrix(),x.matrix.clone())),l=(x,v)=>x.elements.every((A,S)=>Math.abs(A-v.elements[S])<1e-7),c=()=>{Object.assign(qt,{v:250,n:1,aoa:2,thr:.8,ab:0,p:0,q:0,r:0}),qt.quat.identity();for(let x=0;x<12;x++)mf(.5,x*.5)};c();let h=a(),u=10;for(let x of[{n:7,aoa:16,thr:1,ab:1,p:3,q:1,r:.8,v:390},{n:-3,aoa:0,thr:.3,p:-3,q:-1,r:-.8,v:130}]){Object.assign(qt,x),qt.quat.setFromEuler(new Jn(x.n*.13,.4*x.n,.05*x.n));for(let v=0;v<8;v++)mf(.4,u+=.37),a().forEach((A,S)=>{l(A,h[S])||o.add(n[S])})}c(),Object.assign(qt,s),qt.quat.copy(r),y0(),Zt.position.set(0,0,0),Zt.quaternion.identity(),Zt.updateMatrixWorld(!0);let d=new Map,f=[],g=new Me,y=x=>(x=x.clone(),x.index||x.setIndex([...Array(x.attributes.position.count).keys()]),x),m=x=>{let v=x.index.array;for(let A=0;A<v.length;A+=3){let S=v[A];v[A]=v[A+1],v[A+1]=S}};for(let x of n){if(!x.isMesh||x.isInstancedMesh||x.userData.fx||Array.isArray(x.material)||x.children.length||Object.keys(x.geometry.morphAttributes).length)continue;let v=x,A=!1;for(let I=x;I&&I!==me;I=I.parent)I.visible||(A=!0);if(A)continue;for(;!o.has(v);)v=v.parent;{let I=new He;I.setAttribute("position",x.geometry.attributes.position),x.geometry.index&&I.setIndex(x.geometry.index),f.push(y(I).applyMatrix4(x.matrixWorld))}if(v===x)continue;let S=Object.entries(x.geometry.attributes).map(([I,w])=>`${I}${w.itemSize}${w.normalized}${w.array.constructor.name}`).sort().join(),C=[v.id,x.material.uuid,x.layers.mask,x.castShadow,x.receiveShadow,x.renderOrder,S].join("|");d.has(C)||d.set(C,{r:v,list:[]}),d.get(C).list.push(x)}let p=0;for(let{r:x,list:v}of d.values()){if(v.length<2)continue;let A=x.matrixWorld.clone().invert(),S=Hi(v.map(w=>{let b=y(w.geometry);return g.multiplyMatrices(A,w.matrixWorld),b.applyMatrix4(g),g.determinant()<0&&m(b),b}));if(!S)continue;let C=v[0],I=new ft(S,C.material);I.castShadow=C.castShadow,I.receiveShadow=C.receiveShadow,I.renderOrder=C.renderOrder,I.layers.mask=C.layers.mask,x.add(I);for(let w of v)w.parent.remove(w),p++}let _=Hi(f);if(_){Zt.traverse(v=>{v.isMesh&&v.layers.disable(4)});let x=new ft(_,a0);x.layers.set(4),x.frustumCulled=!1,x.userData.fx=!0,Zt.add(x)}return p}var C0=[{dpr:1,msaa:0,scale:.6,k:1.35,far:.5,sh:512,mips:3,rays:!1,hud:1,skip:2,aniso:2},{dpr:1,msaa:0,scale:.75,k:1.75,far:.7,sh:1024,mips:4,rays:!1,hud:1.25,skip:2,aniso:4},{dpr:1,msaa:2,scale:.85,k:2.3,far:1,sh:2048,mips:6,rays:!0,hud:2,skip:1,aniso:8},{dpr:1.5,msaa:4,scale:1,k:2.3,far:1,sh:2048,mips:6,rays:!0,hud:2,skip:1,aniso:8}];ys&&[[1.25,.72],[1.25,.85],[1.5,1],[2.25,1]].forEach(([n,t],e)=>Object.assign(C0[e],{dpr:n,scale:t}));var FM={min:0,low:1,mid:2,high:3};function mc(n,t){let e=C0[n],i=oe.quality==="auto";Ln.level=n,Ln.dpr=i&&n===3?ys?2:1.25:e.dpr,Ln.msaa=e.msaa,Ln.mips=e.mips,Ln.rays=e.rays,Ln.hud=e.hud,Ln.skip=e.skip,Ln.far=e.far,Sn.K=e.k,ce.scale=t||e.scale,qn.shadow.mapSize.x!==e.sh&&(qn.shadow.mapSize.set(e.sh,e.sh),qn.shadow.map?.dispose(),qn.shadow.map=null);for(let s in ei)if(ei[s].anisotropy!==e.aniso&&!s.startsWith("sky")){ei[s].anisotropy=e.aniso;let r=Se.properties.get(ei[s]).__webglTexture,o=r&&Ri.getExtension("EXT_texture_filter_anisotropic");o&&(Se.state.bindTexture(Ri.TEXTURE_2D,r),Ri.texParameterf(Ri.TEXTURE_2D,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(e.aniso,Ri.getParameter(o.MAX_TEXTURE_MAX_ANISOTROPY_EXT))),Se.state.unbindTexture())}sc(!0),L0()}var xn={acc:0,n:0,hold:0,bad:9,half:!1},OM=()=>{if(oe.auto>=0)return oe.auto;let n="";try{let t=Ri.getExtension("WEBGL_debug_renderer_info");n=t?Ri.getParameter(t.UNMASKED_RENDERER_WEBGL):""}catch{}return/swiftshader|llvmpipe|basic render/i.test(n)||(navigator.deviceMemory||8)<=2||(navigator.hardwareConcurrency||8)<=2?0:ys||(navigator.deviceMemory||8)<=4||(navigator.hardwareConcurrency||8)<=4?2:3};function P0(){if(xn.acc=xn.n=0,xn.hold=0,xn.bad=9,xn.half=!1,oe.quality==="auto"){let n=OM();mc(n,n===3?1:void 0)}else mc(FM[oe.quality]??2)}function BM(n){if(oe.quality!=="auto"||document.hidden||n>.25||xn.half||oe.fps==="30"||(xn.acc+=n,++xn.n<45))return;let t=xn.acc/xn.n*1e3;xn.acc=xn.n=0,xn.ms=t;let e=Ln.level,i=()=>{oe.auto=Ln.level,_c.save()};if(t>21){xn.hold=14;let s=e?.7:.45;ce.scale>s+.01?(ce.scale=Math.max(s,ce.scale*(t>30?.78:.9)),sc(!0)):e>0?(xn.bad=e,mc(t>45?0:e-1),i()):t>24&&(xn.half=!0)}else t<17.4&&--xn.hold<0&&(xn.hold=14,ce.scale<.99?(ce.scale=Math.min(1,ce.scale*1.1),sc(!0)):e<3&&e+1<xn.bad&&(mc(e+1,.8),i()))}var kM=()=>oe.fps==="30"||xn.half?31:0,be=Ee.cpS,Yl=n=>(n/1e3).toFixed(1),gn=(n,t,e)=>E.trig.push({s:n,fn:t,cp:e}),ks=[[0,"1구역  강의 입구"],[be[3]-400,"2구역  좁은 목"],[be[5]+800,"3구역  기념비 분지"],[be[7]+700,"4구역  철교 협곡"],[be[12]+800,"5구역  연료 기지"],[be[14]+700,"6구역  악마의 목구멍"],[be[18]+1400,"7구역  붉은 요새"]],HM=()=>!oe.best.strike;function VM(){let n=0,t=(l,c,h,u,d)=>{let f=TM(l,c,h,u,d);return f&&n++,f},e=(l,c,h)=>{let u=AM(l,c,h);return u&&n++,u},i=(l,c,h,u=14)=>{for(let d=0;d<h;d++){let f=_=>{let x=qe(_);return x.w*yt(.15,.45,Ue(60,150,x.w))*Math.sin(_/560+.6*Math.sin(_/1700))+c*46},g=qe(l+d*34),y=f(l+d*34),m=g.x-Math.sin(g.h)*y,p=g.z+Math.cos(g.h)*y;xi("truck",Et(m,Ae(m,p),p),{path:!0,s:l+d*34,spd:u,latf:f,h:g.h}),n++}};i(2500,1,3),t("tank",3300,-1,90),t("tank",3330,-1,90),t("truck",3360,-1,100),t("radar",5e3,1,95,{hi:90,flat:.93}),t("aaa",4850,1,80),t("aaa",5150,-1,80),t("boat",7600,1,0,{lo:-9,hi:.5,flat:0}),t("aaa",8800,1,55,{flat:.92}),t("aaa",11300,-1,45,{flat:.9}),t("aaa",13e3,1,45,{flat:.9}),t("sam",15600,-1,95),e("sam",9800,1),e("sam",14200,-1),t("radar",be[6]+150,1,330),t("aaa",be[6]+250,1,270),t("aaa",be[6]+60,1,400),t("sam",be[7]-300,-1,260),i(be[8]-600,1,4,17),t("boat",be[8]+1200,1,0,{lo:-9,hi:.5,flat:0}),t("boat",be[8]+1330,1,0,{lo:-9,hi:.5,flat:0}),t("aaa",be[9],1,65),e("sam",be[9]+900,1),t("sam",be[10],-1,110),t("aaa",be[10]+90,-1,140),i(be[10]+900,-1,3,16),e("sam",be[11]-300,-1),t("aaa",be[11]+100,1,50,{flat:.9});for(let l=0;l<9;l++)t("tank",be[13]-120+l%3*34,1,250+Math.floor(l/3)*32);for(let[l,c,h]of[[-330,1,200],[120,1,220],[-60,-1,150],[240,-1,190]])t("aaa",be[13]+l,c,h);t("radar",be[13]+60,1,420),t("sam",be[13]+420,1,260),t("truck",be[13]-200,1,330),t("truck",be[13]-180,1,345),t("aaa",be[15],1,45,{flat:.88}),t("aaa",be[16]-500,-1,40,{flat:.88}),t("sam",be[17],1,48,{flat:.88}),t("aaa",be[17]+1400,-1,45,{flat:.88});let s=xi("bunker",Et(cn.x,Ae(cn.x,cn.z),cn.z),{h:qe(be[19]).h+Math.PI});n++,E.boss=s,s.onDead=GM;for(let l=0;l<6;l++){let c=l*1.047+.4,h=l%2?150:215,u=cn.x+Math.cos(c)*h,d=cn.z+Math.sin(c)*h;xi(l%2?"aaa":l===4?"radar":"sam",Et(u,Ae(u,d),d),{h:c}),n++}for(let l=0;l<4;l++){let c=cn.x-95+l*26,h=cn.z+105;xi("tank",Et(c,Ae(c,h),h)),n++}let r=(l,c,h)=>(n++,()=>RM(E.s+l,c,h)),o=(l,c,h)=>(n++,()=>{let u=qe(E.s+l);xi("heli",Et(u.x-Math.sin(u.h)*h*26,c,u.z+Math.cos(u.h)*h*26),{s:E.s+l})});gn(150,()=>hn("관제","이글 1, 여기는 관제. 협곡 끝의 지휘 벙커를 파괴하라. 능선 위로 올라가면 지대공 미사일에 노출된다.")),HM()&&gn(900,()=>hn("관제","벽과 지면에 붙어 날수록 애프터버너가 빨리 찬다.")),gn(1500,()=>hn("관제","전방에 보급 차량과 연료 탱크. 기총과 미사일 사용을 허가한다.")),gn(4e3,()=>hn("윙맨","레이더 진지 확인. 대공포가 지키고 있다.")),gn(6900,o(1500,95,1)),gn(7e3,o(1900,80,-1)),gn(7100,()=>hn("윙맨","적 헬기 두 대, 협곡 안에서 정지 비행 중.")),gn(ks[1][0],()=>hn("관제","여기부터 좁아진다. 벽 간격 120미터. 속도를 조절해."),!0);let a=r(1300,120,{ai:"canyon"});gn(11800,()=>{a(),hn("윙맨","적기가 앞에 있다. 꼬리를 물어!")});{let l=r(2300,300,{back:!0}),c=r(2500,380,{back:!0}),h=r(2700,330,{back:!0});gn(ks[2][0],()=>{l(),c(),h(),hn("관제","분지에 적 전투기 3기. 교전을 허가한다.")},!0)}gn(ks[3][0],()=>hn("관제","철교 아래로 통과하라. 강변 도로에 수송대가 이동 중이다."),!0);{let l=r(-900,110,{}),c=r(-1200,140,{});gn(be[9]+600,()=>{l(),c(),hn("윙맨","6시 방향에 적기 2기! 감속해서 앞으로 보내.")})}gn(be[11]+500,o(1500,90,1)),gn(be[11]+700,o(1700,70,-1)),gn(ks[4][0],()=>hn("관제","연료 기지 진입. 탱크는 연쇄 폭발한다. 폭탄(G)이 효과적이다."),!0);{let l=r(2600,350,{back:!0}),c=r(2800,300,{back:!0});gn(be[13]-900,()=>{l(),c()})}gn(ks[5][0],()=>hn("관제","악마의 목구멍이다. 벽을 조심하고 끝까지 낮게 날아라."),!0);{let l=r(1200,90,{ai:"canyon"}),c=r(-1e3,110,{});gn(be[15]+700,l),gn(be[16]+900,()=>{c(),hn("윙맨","뒤에 붙었다! 플레어(X)를 아끼지 마!")})}gn(ks[6][0],()=>{hn("관제","붉은 요새가 보인다. 벙커는 장갑이 두껍다. 폭탄을 떨어뜨려라."),E.objective="지휘 벙커 파괴"},!0),E.total=n+3,E.objective="협곡을 따라 지휘 벙커로 이동"}function GM(){E.slowT=1.6;for(let n=0;n<9;n++)setTimeout(()=>{let t=Et(cn.x+Y(-45,45),Ae(cn.x,cn.z)+2,cn.z+Y(-45,45));Oo(t,Y(2.5,5),{ground:!0}),pe.boom(t,1)},200+n*230);Aa(Et(cn.x,9,cn.z),9,90),hn("관제","벙커 파괴 확인. 잠깐, 고속으로 접근하는 적기가 있다."),E.objective="적 에이스 격추",setTimeout(()=>{if(E.over||E.mode!=="strike")return;let n=vs[2],t=(i,s,r)=>{let o=xi(i,Et(n.x+Math.cos(s)*1500,r,n.z+Math.sin(s)*1500),{ai:"dog",v:300,cool:2,mcool:5,jt:1,s:n.s});return o.dir.set(-Math.cos(s),0,-Math.sin(s)),o},e=t("ace",2.6,560);t("fighter",2.4,600),t("fighter",2.8,600),E.boss=e,e.onDead=()=>{hn("관제","붉은 늑대 격추. 임무 완료, 귀환하라."),E.slowT=1.8,setTimeout(()=>gc(!0),2600)},hn("붉은 늑대","내 하늘에서 살아 나갈 생각은 버려라."),pe.beep(110,.7,.18,"sawtooth")},4200)}function WM(){E.wave=0,E.waveT=3,E.total=0,E.objective="적기를 막아내십시오",hn("관제","분지 상공을 사수하라. 적기가 물결처럼 몰려온다.")}function XM(n){if(nn.some(r=>!r.dead)||(E.waveT-=n,E.waveT>0))return;E.waveT=5;let t=++E.wave;t>1&&(M.hp=Math.min(100,M.hp+35),M.msl=6,M.bomb=2,M.flare=3,Zs(300*t,se("{0}차 공격 격퇴",t-1),!1,"#ffd27a"));let e=vs[0],i=Math.min(7,1+Math.ceil(t*.8)),s=t%2===0?Math.min(4,1+(t>>1)):0;for(let r=0;r<i;r++){let o=Y(6.28);xi("fighter",Et(e.x+Math.cos(o)*1900,Y(560,680),e.z+Math.sin(o)*1900),{ai:"dog",v:280,jt:Y(6),cool:Y(2,5),mcool:Y(4,14),s:e.s}).dir.set(-Math.cos(o),0,-Math.sin(o))}for(let r=0;r<s;r++){let o=qe(e.s-500+r*330);xi("heli",Et(o.x+Y(-90,90),Y(80,200),o.z+Y(-90,90)))}t%4===0?(xi("ace",Et(e.x-1700,620,e.z),{ai:"dog",v:300,jt:0,cool:3,mcool:5,s:e.s}).dir.set(1,0,0),hn("관제","붉은 늑대가 나타났다!")):hn("관제",s?se("{0}차 공격. 전투기 {1}기, 헬기 {2}대.",t,i,s):se("{0}차 공격. 전투기 {1}기.",t,i))}var Nn=[],ju=n=>new Xe({color:new Xt(...n),transparent:!0,opacity:.85,blending:hi,depthWrite:!1,fog:!1}),Ql={on:ju([6,3,.7]),next:ju([.9,.95,1]),done:ju([.3,2.2,.9])},Un=null;function qM(){let n=new mr(30,1.3,8,6),t=be[6]-200;for(let i=1100,s=0;i<t;i+=640,s++){let r=qe(i),o=at(62+34*Math.sin(s*1.3),34,105),a=Math.min(24,r.w*.25)*Math.sin(s*2.1),l=new ft(n,Ql.next);l.position.set(r.x-Math.sin(r.h)*a,o,r.z+Math.cos(r.h)*a),l.rotation.y=-r.h+Math.PI/2,me.add(l),Nn.push({m:l,p:l.position,d:Et(Math.cos(r.h),0,Math.sin(r.h)),s:i,st:0})}if(E.gate=0,E.miss=0,E.rec=[],E.recT=0,E.count=3.2,E.total=Nn.length,E.objective="관문을 통과해 최단 시간에 도달",oe.best.raceGhost&&!Un){Un=Wn.fighter();let i=new Xe({color:6539519,transparent:!0,opacity:.28,depthWrite:!1,fog:!1});Un.traverse(s=>{s.isMesh&&(s.material=i)})}Un&&(me.add(Un),Un.visible=!1)}function I0(n){if(E.count>0){let i=Math.ceil(E.count);E.count-=n,Math.ceil(E.count)!==i&&pe.beep(E.count>0?660:1320,E.count>0?.12:.4,.1),E.count<=0&&(E.t=0);return}let t=Nn[E.gate];if(Nn.forEach((i,s)=>{i.m.material=s<E.gate?Ql.done:s===E.gate?Ql.on:Ql.next,i.m.visible=s>=E.gate-1&&s<E.gate+5,i.m.scale.setScalar(s===E.gate?1+.04*Math.sin(E.time*8):1)}),t&&!M.dead){let i=Pt.subVectors(M.pos,t.p).dot(t.d);if(i>0&&(Pt.addScaledVector(t.d,-i).length()<34?(M.boost=Math.min(100,M.boost+30),pe.beep(990,.08,.08,"triangle"),pe.beep(1480,.12,.07,"triangle",.06),Ks("관문 통과",0,"#ffd27a")):(E.miss++,Ks("관문 놓침  +2초",0,"#ff6b5a"),pe.beep(180,.3,.12)),E.gate++,E.gate>=Nn.length))return gc(!0)}if(E.recT-=n,E.recT<=0){E.recT+=.1;let i=(s,r)=>Math.round(s*r)/r;E.rec.push(i(M.pos.x,10),i(M.pos.y,10),i(M.pos.z,10),i(M.quat.x,1e3),i(M.quat.y,1e3),i(M.quat.z,1e3),i(M.quat.w,1e3))}let e=oe.best.raceGhost;if(Un&&e){let i=E.t*10,s=Math.floor(i)*7;s+14<=e.length?(Un.visible=!0,Un.position.set(e[s],e[s+1],e[s+2]).lerp(le.set(e[s+7],e[s+8],e[s+9]),i%1),Un.quaternion.set(e[s+3],e[s+4],e[s+5],e[s+6]).slerp(cc.set(e[s+10],e[s+11],e[s+12],e[s+13]),i%1),Un.position.distanceTo(M.pos)<14&&(Un.visible=!1)):Un.visible=!1}}function D0(){for(;Nn.length;)me.remove(Nn.pop().m);Un&&me.remove(Un),Un=null}var Qu={strike:200,race:200,survive:()=>vs[0].s-1500,free:200,menu:1200};function YM(n){T0(),D0(),Object.assign(E,{mode:n,state:"play",paused:!1,t:0,slow:1,slowT:0,score:0,combo:0,comboT:0,best:0,kills:0,shots:0,hits:0,deaths:0,dmgTaken:0,sMax:0,feed:[],radio:[],trig:[],over:null,near:0,expo:0,total:0,boss:null,arena:null,D:Nf[oe.diff],topV:0,minAgl:999,wave:0,sect:"",sectT:0,objective:"",hint:0}),M.boost=70;let t=typeof Qu[n]=="function"?Qu[n]():Qu[n];E.cp=t,Ra(t,n==="survive"?480:void 0),E.s=E.sMax=t,ce.dmgT=0,Ws=0,Gt.shot=null,n==="strike"?VM():n==="race"?qM():n==="survive"?WM():n==="free"&&(E.objective="자유 비행"),E.trig.sort((e,i)=>e.s-i.s)}function $M(n){if(E.mode==="menu")return Xp(55);if(E.over)return Xp(E.mode==="survive"?300:160);!M.dead&&!(E.count>0)&&(E.t+=n),E.comboT-=n,E.comboT<=0&&(E.combo=0);let t=_a(M.pos.x,M.pos.z,E.s,1600);if(t.d<2400)E.s=t.s;else{let r=_a(M.pos.x,M.pos.z);E.s=r.s}E.off=t.d;let e=null;for(let r of vs)Math.hypot(M.pos.x-r.x,M.pos.z-r.z)<2300&&(e=r);if(E.arena=e?{x:e.x,z:e.z,r:1250}:null,E.mode==="strike"){for(E.s>E.sMax&&E.s-E.sMax<4e3&&(E.sMax=E.s);E.trig.length&&E.trig[0].s<=E.sMax;){let o=E.trig.shift();o.cp&&(E.cp=o.s,M.hp=Math.min(100,M.hp+40),M.msl=6,M.bomb=2),o.fn()}let r=ks[0][1];for(let[o,a]of ks)E.sMax>=o&&(r=a);r!==E.sect&&(E.sect=r,E.sectT=4)}E.sectT-=n,E.mode==="race"&&I0(n),E.mode==="survive"&&XM(n);for(let r of lc){let o=M.pos.x-r.x,a=M.pos.z-r.z,l=o*Math.cos(r.h)+a*Math.sin(r.h);r.pf!==void 0&&r.pf*l<0&&Math.abs(l)<60&&Math.abs(-o*Math.sin(r.h)+a*Math.cos(r.h))<r.half&&M.pos.y<r.top&&!M.dead&&(Zs(r.kind==="arch"?300:400,se("{0} 아래 통과",se(r.name)),E.mode==="strike","#ffd27a"),M.boost=Math.min(100,M.boost+25),pe.beep(990,.08,.05,"triangle")),r.pf=l}let i=E.arena?780:490;if(E.mode==="strike"&&!M.dead){let r=M.pos.y>i;if(E.expo=at(E.expo+(r?n/3:-n/1.5)),r&&E.expo>.3&&pe.say("Altitude",5),E.expo>=1){E.expo=.45;let o=Math.atan2(M.vel.z,M.vel.x)+Y(-.7,.7),a=M.pos.x+Math.cos(o)*2300,l=M.pos.z+Math.sin(o)*2300;A0(Et(a,Ae(a,l),l),{vmax:640,turn:1.35}),hn("관제","레이더에 포착됐다. 협곡 안으로 내려가!",2.5)}}else E.expo=0;let s=9900;if(M.out=Math.abs(M.pos.x)>s||Math.abs(M.pos.z)>s||M.pos.y>2600,M.out&&M.aim.set(-M.pos.x,400-M.pos.y,-M.pos.z).normalize(),M.dead>3){if(E.mode==="survive"||E.mode==="strike"&&oe.diff==="hard"&&E.deaths>3)return gc(!1);let r=E.mode==="strike"?Math.max(E.cp,Math.min(E.sMax-700,E.cp+1e9)):E.mode==="race"?Math.max(200,(Nn[E.gate]?.s??1e3)-520):Math.max(200,E.s-500);E.mode==="strike"&&(E.score=Math.max(0,E.score-500),Ks("재출격  -500",0,"#ff6b5a"));for(let o of nn)o.type==="fighter"&&!o.dead&&o.pos.distanceTo(Pt.set(qe(r).x,80,qe(r).z))<900&&(o.pos.y=600);Ra(r),E.s=r}!M.dead&&E.D.assist<1&&(Pt.copy(M.pos).addScaledVector(M.vel,1.3),Pt.y<Ae(Pt.x,Pt.z)-8&&M.fwd.y<.05&&(E.pull=.4,pe.say("Pull up. Pull up",5))),E.pull=Math.max(0,(E.pull||0)-n)}function Xp(n){let t=_a(M.pos.x,M.pos.z,E.s,1500);E.s=t.s,(E.s>Ee.len-2600||t.d>1500)&&E.mode==="menu"&&(Ra(1200),Gt.shot=null);let e=qe(E.s+300),i=E.time;M.aim.set(e.x-M.pos.x,Math.max(Ae(e.x,e.z),5)+n+18*Math.sin(i*.35)-M.pos.y,e.z-M.pos.z).normalize(),At.mouse=!0,At.pitch=At.roll=At.yaw=0,At.gun=At.brake=!1,At.boost=E.mode==="menu"&&(Ci.sel==="race"||Math.sin(i*.22)>.55)}function gc(n){if(E.over)return;let t=E.shots?E.hits/E.shots:0,e={win:n,mode:E.mode,t:E.t};if(E.over=e,pe.lock(0),pe.gun(0),At.gun=!1,E.mode==="strike"){let i=50*Math.min(1,E.kills/(E.total*.55))+20*at(1-E.dmgTaken/260)+15*at(1-E.deaths/4)+15*at((560-E.t)/260);if(e.rank=n?i>=86?"S":i>=72?"A":i>=55?"B":"C":"F",n){let s=Math.round(Math.max(0,600-E.t)*E.D.mult)*10;E.score+=s}e.rows=[["점수",E.score.toLocaleString()],["임무 시간",qi(E.t)],["격파",`${E.kills} / ${E.total}`],["최고 연쇄",se("{0}회",E.best)],["기총 명중률",`${Math.round(t*100)}%`],["추락",se("{0}회",E.deaths)]],e.val=E.score,e.best=n&&E.score>(oe.best.strike||0),e.best&&(oe.best.strike=E.score)}else if(E.mode==="race"){let i=E.t+E.miss*2;e.rank=i<62?"S":i<70?"A":i<82?"B":"C",e.rows=[["기록",qi(i,2)],["놓친 관문",`${E.miss} / ${Nn.length}`],["추락",se("{0}회",E.deaths)],["최고 속도",`${Math.round(E.topV*3.6)} km/h`],["이전 최고",oe.best.race?qi(oe.best.race,2):se("없음")]],e.best=!oe.best.race||i<oe.best.race,e.best&&(oe.best.race=i,oe.best.raceGhost=E.rec)}else e.rank=E.wave>9?"S":E.wave>6?"A":E.wave>3?"B":"C",e.rows=[["점수",E.score.toLocaleString()],["버틴 공격",se("{0}차",Math.max(0,E.wave-1))],["격추",se("{0}기",E.kills)],["생존 시간",qi(E.t)],["최고 연쇄",se("{0}회",E.best)]],e.best=E.score>(oe.best.survive||0),e.best&&(oe.best.survive=E.score);_c.save(),M.dead&&Ra(E.s,320),setTimeout(()=>eb(e),n?900:300)}var qi=(n,t=0)=>(n=t?n:Math.floor(n))>=0&&`${Math.floor(n/60)}:${(n%60).toFixed(t).padStart(t?3+t:2,"0")}`,_f=we("hud"),St=_f.getContext("2d"),$e=0,an=0,tn=1,vt={w:"#f6f1e7",a:"#ffc45e",r:"#ff5b45",d:"#d8cdbc",c:"#9fe3ff"};function L0(){let n=Math.min(devicePixelRatio||1,Ln.hud||2);$e=Bs.w,an=Bs.h,tn=en.on?at(Math.min($e,an)/400,.84,1.35):at(Math.min($e/1500,an/820),.72,1.5),_f.width=$e*n,_f.height=an*n,St.setTransform(n,0,0,n,0,0)}var ue=(n,t,e,i=16,s=vt.w,r="left",o=1)=>{n=se(n),St.font=Te.fn.replace("{s}",Math.round(i*tn)),St.textAlign=r,St.globalAlpha=o,St.lineWidth=3.2*tn,St.lineJoin="round",St.strokeStyle="rgba(16,8,4,.55)",St.strokeText(n,t,e),St.fillStyle=s,St.fillText(n,t,e),St.globalAlpha=1},wi=(n,t=vt.w,e=1.6,i=1)=>{St.globalAlpha=i,St.lineCap="round";for(let[s,r]of[["rgba(16,8,4,.45)",e+2],[t,e]])St.strokeStyle=s,St.lineWidth=r*tn,St.beginPath(),n.forEach(([o,a],l)=>l?St.lineTo(o,a):St.moveTo(o,a)),St.stroke();St.globalAlpha=1},Sr=(n,t,e,i,s,r=vt.w,o=1.6,a=1)=>{St.globalAlpha=a;for(let[l,c]of[["rgba(16,8,4,.45)",o+2],[r,o]])St.strokeStyle=l,St.lineWidth=c*tn,St.beginPath(),St.arc(n,t,e,i,s),St.stroke();St.globalAlpha=1},fs=(n,t,e,i,s,r,o="rgba(16,8,4,.5)")=>{St.fillStyle=o,St.fillRect(n,t,e,i),St.fillStyle=r,St.fillRect(n,t,e*at(s),i)},Mf=(n,t,e)=>{St.font=Te.fn.replace("{s}",Math.round(t*tn));let i=[""],s=Te.cjk?"":" ";for(let r of Te.cjk?n.match(/[A-Za-z0-9.()]+|\s+|[^\s][、。，！？)」]*/g)||[""]:n.split(" ")){let o=i[i.length-1],a=o?o+s+r:r;o&&St.measureText(a).width>e?i.push(r.trimStart()):i[i.length-1]=a}return i},ZM=(n,t,e)=>{let i=Mf(n,t,e);if(i.length<2)return i;for(let s=.55;s<1;s+=.05){let r=Mf(n,t,e*s);if(r.length===i.length)return r}return i},da=Et(),Os=(n,t=0)=>{da.set(n.x,n.y+t,n.z).applyMatrix4(Dt.matrixWorldInverse);let e=da.z>-.5;return da.applyMatrix4(Dt.projectionMatrix),{x:(da.x*.5+.5)*$e,y:(.5-da.y*.5)*an,b:e}},U0=null,qp=null;function KM(){U0=N0(1024)}function N0(n){let t=document.createElement("canvas");t.width=t.height=n;let e=t.getContext("2d"),i=e.createImageData(n,n),s=jn/n;for(let r=0;r<n;r++)for(let o=0;o<n;o++){let a=(r*s|0)*jn+(o*s|0),l=vn.h[a],c=vn.h[Math.min(a+8,jn*jn-1)],h=at(.5+(l-c)/90,0,1),u=(r*n+o)*4,d,f,g,y=215;if(l<0)d=96,f=168,g=196;else if(l<32)d=226,f=178,g=118,y=200;else{let m=at(l/600);d=yt(74,128,m)*(.5+h),f=yt(38,74,m)*(.5+h),g=yt(26,50,m)*(.5+h)}i.data[u]=d,i.data[u+1]=f,i.data[u+2]=g,i.data[u+3]=y}return e.putImageData(i,0,0),t}function JM(n,t,e){let s=Math.atan2(M.vel.z,M.vel.x),r=e/2600;St.save(),St.beginPath(),St.arc(n,t,e,0,7),St.fillStyle="rgba(24,12,7,.62)",St.fill(),St.clip(),St.translate(n,t),St.rotate(-s-Math.PI/2);let o=r*(Ne*2/1024);St.globalAlpha=.9,St.drawImage(U0,(-Ne-M.pos.x)*r,(-Ne-M.pos.z)*r,1024*o,1024*o),St.globalAlpha=1,St.restore();let a=l=>{let c=l.x-M.pos.x,h=l.z-M.pos.z,u=Math.cos(-s-Math.PI/2),d=Math.sin(-s-Math.PI/2),f=(c*u-h*d)*r,g=(c*d+h*u)*r,y=Math.hypot(f,g),m=y>e-5;return m&&(f*=(e-5)/y,g*=(e-5)/y),[n+f,t+g,m]};for(let l of nn)if(!l.dead&&l.d<5200){let[c,h,u]=a(l.pos);if(u&&!l.air&&l.type!=="bunker")continue;St.fillStyle=l.type==="ace"||l.type==="bunker"?"#ff2f1c":vt.r,St.globalAlpha=u?.6:1,St.beginPath(),l.air?(St.moveTo(c,h-5*tn),St.lineTo(c+4*tn,h+4*tn),St.lineTo(c-4*tn,h+4*tn)):St.rect(c-2.7*tn,h-2.7*tn,5.4*tn,5.4*tn),St.fill(),St.globalAlpha=1}for(let l of si)if(!l.friendly&&!l.lost){let[c,h]=a(l.pos);St.fillStyle=Math.sin(E.time*25)>0?"#fff":vt.r,St.beginPath(),St.arc(c,h,3.4*tn,0,7),St.fill()}if(E.mode==="race"&&Nn[E.gate]){let[l,c]=a(Nn[E.gate].p);Sr(l,c,4*tn,0,7,vt.a,2)}St.fillStyle=vt.w,St.beginPath(),St.moveTo(n,t-8*tn),St.lineTo(n+5.5*tn,t+6*tn),St.lineTo(n,t+3*tn),St.lineTo(n-5.5*tn,t+6*tn),St.fill(),Sr(n,t,e,0,7,vt.w,1.3,.75)}function z0(){let n=we("map-c"),t=innerWidth,e=innerHeight,i=Math.min(devicePixelRatio||1,2),s=en.ins,r=n.getContext("2d");n.width=t*i,n.height=e*i,r.setTransform(i,0,0,i,0,0),qp??=N0(Math.min(2048,jn));let o=t-s.l-s.r,a=e-s.t-s.b,l=Math.min(o,a)/(Ne*2),c=s.l+o/2,h=s.t+a/2,u=_=>[c+_.x*l,h+_.z*l],d=at(Math.min(t,e)/620,.8,1.5);r.fillStyle="#1b0f09",r.fillRect(0,0,t,e),r.imageSmoothingQuality="high",r.drawImage(qp,c-Ne*l,h-Ne*l,Ne*2*l,Ne*2*l);let f=(_,x,v)=>{let[A,S]=u(_);r.beginPath(),r.arc(A,S,x*d,0,7),r.fillStyle=v,r.fill(),r.lineWidth=1.5*d,r.strokeStyle="rgba(16,8,4,.75)",r.stroke()},g=(_,x,v)=>{let[A,S]=u(x);r.font=Te.fn.replace("{s}",Math.round(15*d));let C=r.measureText(_).width/2+6;r.textAlign="center",r.lineJoin="round",r.lineWidth=4*d,r.strokeStyle="rgba(16,8,4,.8)";let I=at(A,s.l+C,t-s.r-C),w=S<h?S+25*d:S-13*d;r.strokeText(_,I,w),r.fillStyle=v,r.fillText(_,I,w)},y=(_,x,v,A)=>{r.beginPath();for(let S=_;S<x;S+=60)r.lineTo(...u(qe(S)));r.lineWidth=A*d,r.strokeStyle=v,r.lineJoin=r.lineCap="round",r.stroke()};if(E.mode==="strike"||E.mode==="race"){let _=E.mode==="race"?Nn[Nn.length-1].s:Ee.cpS[19];y(E.s,_,"rgba(16,8,4,.5)",5),y(E.s,_,vt.a,2.2)}E.mode==="race"&&Nn.forEach((_,x)=>x>=E.gate&&f(_.p,x===E.gate?6:3.2,x===E.gate?vt.a:vt.w));for(let _ of nn)!_.dead&&_!==E.boss&&f(_.pos,_.air?4.5:3,_.air?"#ff2f1c":vt.r);for(let _ of si)!_.friendly&&!_.lost&&f(_.pos,3,"#fff");E.boss&&!E.boss.dead&&(f(E.boss.pos,8,"#ff2f1c"),g(se(E.boss.name),E.boss.pos,vt.w));let[m,p]=u(M.pos);r.save(),r.translate(m,p),r.rotate(Math.atan2(M.vel.z,M.vel.x)+Math.PI/2),r.scale(d,d),r.beginPath(),r.moveTo(0,-15),r.lineTo(10,11),r.lineTo(0,5),r.lineTo(-10,11),r.closePath(),r.lineWidth=4,r.strokeStyle="rgba(16,8,4,.85)",r.lineJoin="round",r.stroke(),r.fillStyle=vt.c,r.fill(),r.restore()}function jM(n){if(St.clearRect(0,0,$e,an),E.mode==="menu"||E.over||E.paused||Ze.hideHud)return;let t=tn,e=$e/2,i=an/2,s=30*t,r=Gt.mode===2;if(!M.dead){let b=Os(Pt.copy(M.pos).addScaledVector(M.fwd,900));if(!b.b){wi([[b.x-15*t,b.y],[b.x-6*t,b.y]]),wi([[b.x+6*t,b.y],[b.x+15*t,b.y]]),wi([[b.x,b.y-13*t],[b.x,b.y-6*t]]),St.fillStyle=vt.w,St.fillRect(b.x-1,b.y-1,2.4,2.4),E.hitMark=Math.max(0,(E.hitMark||0)-n*6),E.killMark=Math.max(0,(E.killMark||0)-n*2);let T=Math.max(E.hitMark,E.killMark);if(T>0)for(let[U,N]of[[1,1],[1,-1],[-1,1],[-1,-1]])wi([[b.x+U*7*t,b.y+N*7*t],[b.x+U*14*t,b.y+N*14*t]],E.killMark>0?vt.r:vt.w,2.2,T);M.heat>.02&&Sr(b.x,b.y,24*t,Math.PI*.75,Math.PI*(.75+1.5*M.heat),M.jam?vt.r:M.heat>.7?vt.a:vt.w,2.4,.85)}if(At.mouse&&M.kb<=0){let T=Os(Pt.copy(M.pos).addScaledVector(M.aim,900));T.b||Sr(T.x,T.y,12*t,0,7,vt.a,1.8,.95)}for(let T of nn){if(T.dead||T.d>4600&&!(T===E.boss&&T.d<7e3))continue;let U=T===E.boss&&T.d<7e3,N=Os(T.pos,T.cy),k=T===Tn;if(N.b||N.x<20||N.x>$e-20||N.y<20||N.y>an-20){if(!T.air&&!U||T.d>2600&&!U)continue;let B=N.x-e,D=N.y-i;N.b&&(B=-B,D=-D);let it=Math.atan2(D,B),Ct=Math.min(an*.36,$e*.36),Z=e+Math.cos(it)*Ct,tt=i+Math.sin(it)*Ct;St.save(),St.translate(Z,tt),St.rotate(it),St.fillStyle=vt.r,St.globalAlpha=at(1.3-T.d/3400,.35,1),St.beginPath(),St.moveTo(11*t,0),St.lineTo(-5*t,7*t),St.lineTo(-1*t,0),St.lineTo(-5*t,-7*t),St.fill(),St.restore(),St.globalAlpha=1;continue}let G=at(T.r*an/T.d*.95,9*t,90*t),ut=k?Dn>=1?vt.r:vt.a:vt.w,K=k||U?1:at(1.15-T.d/4600,.25,.75),_t=G*.42;if(!(T.d<260&&!T.air)){for(let[B,D]of[[1,1],[1,-1],[-1,1],[-1,-1]])wi([[N.x+B*G,N.y+D*(G-_t)],[N.x+B*G,N.y+D*G],[N.x+B*(G-_t),N.y+D*G]],ut,k?2.2:1.4,K);if(k){let B=yt(G*2.6+26*t,G*1.05,Dn),D=Dn>=1?Math.PI/4:Dn*2;St.save(),St.translate(N.x,N.y),St.rotate(D),wi([[-B,-B],[B,-B],[B,B],[-B,B],[-B,-B]],ut,1.8,.95),St.restore(),ue(`${se(T.name)}  ${T.d>995?Yl(T.d)+" km":Math.round(T.d)+" m"}`,N.x,N.y+(Dn>=1?G*1.55:G)+22*t,14,ut,"center")}else(T.air&&T.d<2400||T.d<1100||U)&&ue(U?`${se(T.name)}  ${Yl(T.d)} km`:T.d>995?Yl(T.d):Math.round(T.d),N.x,N.y+G+15*t,12.5,vt.w,"center",K);if(T.hp<T.max||U){let B=Math.max(G*1.6,34*t);fs(N.x-B/2,N.y-G-9*t,B,3.6*t,T.hp/T.max,vt.r)}if(T.air&&T.d<1500){let B=Os(wc(T,M.pos,Sc+M.v,le));B.b||(Sr(B.x,B.y,7*t,0,7,vt.a,1.8),wi([[N.x,N.y],[B.x,B.y]],vt.a,1,.45))}}}if(M.bomb>0&&M.agl>25&&E.mode!=="race"&&nn.some(U=>!U.dead&&!U.air&&U.d<2600&&Pt.subVectors(U.pos,M.pos).dot(M.fwd)>0)){let U=Os(w0(le));!U.b&&U.y<an*1.1&&(Sr(U.x,U.y,19*t,0,7,vt.c,1.6,.9),wi([[U.x-5*t,U.y],[U.x+5*t,U.y]],vt.c,1.6),wi([[U.x,U.y-5*t],[U.x,U.y+5*t]],vt.c,1.6))}if(E.mode==="strike"&&(E.off>260||qe(E.s).w>330)&&!(E.boss&&!E.boss.dead&&E.boss.d<2600)){let T=qe(Math.min(Ee.len-800,E.s+1500)),U=Os(Pt.set(T.x,90,T.z));U.b||(wi([[U.x-9*t,U.y-6*t],[U.x,U.y+3*t],[U.x+9*t,U.y-6*t]],vt.a,2.4),ue("진행 방향",U.x,U.y-13*t,13,vt.a,"center"))}if(E.mode==="race"&&Nn[E.gate]){let T=Os(Nn[E.gate].p);T.b||ue(`${Math.round(Nn[E.gate].p.distanceTo(M.pos))} m`,T.x,T.y+5*t,15,vt.a,"center")}}let o=en.on,a=o&&en.up,l=en.ins,c=o?l.t+12*t:s,h=o?(a?0:l.l)+14*t:s,u=o?(a?0:l.r)+14*t:s,d=a?$e*.5-14*t:o?Math.min($e*.245,e-l.l-142*en.u-75*t):r?$e*.31:$e*.27,f=a?an-34*t:i+(o&&$e<an*1.9?-26:8)*t;if(a&&!M.dead){let b=String(Math.max(0,Math.round(M.agl||0))),T=String(Math.round(M.v*3.6));ue(T,h,f,30),St.font=Te.fn.replace("{s}",Math.round(30*t));let U=St.measureText(T).width;ue("km/h",h+U+5*t,f,13,vt.d),ue(`${qt.n.toFixed(1)} G`,h,f+20*t,14,qt.n>7?vt.a:vt.d),ue("m",$e-u,f,13,vt.d,"right"),ue(b,$e-u-15*t,f,30,+b<30?vt.a:vt.w,"right")}else if(!M.dead){ue(String(Math.round(M.v*3.6)),e-d,f,34,vt.w,"right"),ue("km/h",e-d+6*t,f,13,vt.d);let b=Math.max(0,Math.round(M.agl||0));ue(String(b),e+d,f,34,b<30?vt.a:vt.w,"left"),St.font=Te.fn.replace("{s}",Math.round(34*t)),ue("m",e+d+St.measureText(String(b)).width+5*t,f,13,vt.d),ue(`${qt.n.toFixed(1)} G`,e-d,f+22*t,14,qt.n>7?vt.a:vt.d,"right")}E.near>.25&&ue("초저공  충전 중",e+d,f+21*t,14,vt.a,a?"right":"left",E.near);let g=(o?36:88)*t,y=h+g,m=o?c+g:an-s-g;JM(y,m,g),Ze.mini={x:y,y:m,r:g};let p=y+g+(o?12:20)*t,_=(o?96:188)*t;if(o){let b=(T,U,N,k)=>{ue(T,p,U,12.5,vt.d),fs(p,U+6*t,_,5*t,N,k)};b("기체",m-20*t,M.hp/100,M.hp<30?vt.r:vt.w),b("애프터버너",m+14*t,M.boost/100,M.lockout?vt.r:vt.a)}else ue("기체",p,m+22*t,14,vt.d),ue(`${Math.ceil(at(M.hp,0,100))}`,p+_,m+22*t,19,M.hp<30?vt.r:vt.w,"right"),fs(p,m+29*t,_,7*t,M.hp/100,M.hp<30?vt.r:vt.w),ue("애프터버너",p,m+60*t,14,vt.d),fs(p,m+67*t,_,7*t,M.boost/100,M.lockout?vt.r:vt.a),E.near>.3&&(St.fillStyle="rgba(255,255,255,.8)",St.fillRect(p+_*M.boost/100-3,m+65*t,3,11*t));if(E.mode!=="race"&&!o){let b=$e-s,T=an-s-6*t,U=(N,k,q,G,ut,K)=>{if(ue(k,b-132*t,T,16,q?vt.w:vt.d,"right"),ue(N,b-212*t,T,13,vt.d,"right"),N==="F"&&E.D.freeMsl)ue("무제한",b,T,16,K,"right");else for(let _t=0;_t<G;_t++){let B=(G>3?14:30)*t,D=b-(G-_t)*(B+5*t);fs(D,T-11*t,B,10*t,_t<q?1:_t===q?ut:0,_t<q?K:"rgba(246,241,231,.4)")}T-=29*t};U("X","플레어",M.flare,3,M.flareT/9,vt.c),U("G","폭탄",M.bomb,2,M.bombT/11,vt.w),U("F","미사일",M.msl,6,M.mslT/3.6,Dn>=1&&Tn?vt.r:vt.w)}let x=a?c+2*g+12*t:o?c:s,v=x;if(E.mode==="race"){v+=(oe.best.race?96:76)*t;let b=E.t+E.miss*2;ue(E.count>0?"0:00.00":qi(b,2),e,x+22*t,o?30:38,vt.w,"center"),ue(se("관문 {0} / {1}",E.gate,Nn.length),e,x+46*t,16,vt.a,"center"),oe.best.race&&ue(se("최고 {0}",qi(oe.best.race,2)),e,x+67*t,14,vt.d,"center"),E.count>0&&ue(String(Math.ceil(E.count)),e,an*(o?.6:.34),110,vt.a,"center")}else{if(E.mode!=="free"){if(o){let N=a?$e-u:h,k=a?"right":"left",q=a?c+18*t:c+2*g+26*t;ue(E.score.toLocaleString(),N,q,25,vt.w,k),E.combo>1&&(ue(se("연쇄 {0}  ×{1}",E.combo,(1+(E.combo-1)*.25).toFixed(2)),N,q+20*t,14.5,vt.a,k),fs(a?N-90*t:N,q+26*t,90*t,3*t,E.comboT/7,vt.a))}else if(ue(E.score.toLocaleString(),s,s+22*t,36),E.combo>1){let N=1+(E.combo-1)*.25;ue(se("연쇄 {0}  ×{1}",E.combo,N.toFixed(2)),s,s+47*t,18,vt.a),fs(s,s+55*t,130*t,3.5*t,E.comboT/7,vt.a)}}let b=o&&E.sectT>0&&E.sect,T=b||E.objective?Mf(se(b||E.objective),o?15.5:17,a?$e-28*t:$e*(o?.38:.5)):[];T.forEach((N,k)=>ue(N,e,x+(12+k*20)*t,o?15.5:17,b?vt.a:vt.w,"center")),v=x+(12+T.length*20)*t;let U=v-32*t;if(E.mode==="strike"&&!E.boss?.dead){let N=Math.max(0,be[19]-E.sMax),k=(o?200:260)*t;fs(e-k/2,U+22*t,k,3*t,E.sMax/be[19],vt.a),N>0&&ue(se("벙커까지 {0} km",Yl(N)),e,U+41*t,o?13:14,vt.d,"center"),v=U+62*t}E.mode==="survive"&&E.wave&&ue(se("{0}차 공격  남은 적 {1}",E.wave,nn.filter(N=>!N.dead).length),e,U+36*t,15,vt.a,"center"),E.mode==="survive"&&(v=U+58*t),a?ue(qi(E.t),$e-u,c+66*t,16,vt.d,"right"):ue(qi(E.t),$e-u,c+(o?60:16)*t,o?17:22,vt.w,"right")}let A=E.radio[0];if(A)if(A.t+=n,A.t>A.dur)E.radio.shift();else{let b=o?15:18.5,T=at(A.t*5)*at((A.dur-A.t)*4),U=b*1.32*t,N=v+(o?6:14)*t,k=ZM(`${A.who}  ${A.txt}`,b,a?$e-28*t:o?$e*.42:Math.min($e*.5,760*t));k.forEach((q,G)=>{if(G)return ue(q,e,N+G*U,b,vt.w,"center",T);let ut=St.measureText(q).width,K=St.measureText(A.who).width,_t=e-ut/2;ue(A.who,_t,N,b,A.foe?vt.r:vt.a,"left",T),ue(q.slice(A.who.length).trimStart(),_t+K+St.measureText("  ").width,N,b,vt.w,"left",T)}),v=N+k.length*U}let S=Math.max(an*(o?.36:.3),v+24*t);E.sectT>0&&!o&&ue(E.sect,e,Math.max(an*.24,v+26*t),34,vt.w,"center",at(E.sectT,0,1)*at((4-E.sectT)*2,0,1));let C=o?14:16.5,I=a?an*.7:o?c+86*t:i+92*t;for(let b of[...E.feed].reverse().slice(o?-3:-5)){b.t+=n;let T=at(b.t*8)*at((3.6-b.t)*1.6);T>0&&(ue((b.pts?`+${b.pts}  `:"")+b.txt,(o?$e-u:e+120*t)+(1-at(b.t*6))*24*t,I,C,b.col,o?"right":"left",T),I+=C*1.4*t)}E.feed=E.feed.filter(b=>b.t<3.7);let w=Math.sin(E.time*14)>-.2;if(E.threat){w&&ue("미사일 접근",e,S,26,vt.r,"center"),ue(se(o?"{0} m   플레어":"{0} m   X 플레어",Math.round(E.threat)),e,S+22*t,15,vt.w,"center");for(let b of si)if(!b.friendly&&!b.lost){let T=Os(b.pos),U=T.x-e,N=T.y-i;T.b&&(U=-U,N=-N);let k=Math.atan2(N,U),q=b.pos.distanceTo(M.pos),G=120*t;Sr(e,i,G,k-.16,k+.16,vt.r,3+4*at(1-q/2500)),T.b||wi([[T.x-8*t,T.y],[T.x,T.y-8*t],[T.x+8*t,T.y],[T.x,T.y+8*t],[T.x-8*t,T.y]],vt.r,2)}}else E.pull>0&&w?ue("상승",e,S,30,vt.r,"center"):M.out&&w?ue("작전 구역 이탈",e,S,26,vt.r,"center"):E.expo>.02&&(ue("레이더 노출",e,S,22,vt.a,"center"),fs(e-80*t,S+9*t,160*t,5*t,E.expo,vt.r));M.dead&&(ue(M.why==="rock"?"지형 충돌":"격추당함",e,an*.4,44,vt.r,"center",at(M.dead*2)),ue("곧 다시 출격합니다",e,an*.4+32*t,17,vt.w,"center",at(M.dead*2-1))),M.guide&&!M.dead&&!(E.count>0)&&ue(o?"조이스틱을 밀면 직접 조종합니다":"마우스나 A D 키를 움직이면 직접 조종합니다",e,a?an-66*t:an*(o?.95:.68),o?15:18,vt.a,"center")}var en=(()=>{let n={on:!1,up:!1,ins:{t:0,r:0,b:0,l:0},u:1,x:0,y:0,tx:0,ty:0,held:new Set,specs:[],pad:null,shown:null},t=document.documentElement,e=we("deck"),i=xs.has("touch"),s=()=>matchMedia("(pointer: coarse)").matches,r={gun:["기총","act","hold"],boost:["가속","drive","hold"],msl:["미사일","act","tap"],bomb:["폭탄","act","tap"],flare:["플레어","act","tap"],brake:["감속","drive","hold"],next:["표적","act","tap"],back:["뒤 보기","view","hold"],cam:["시점","view","tap"],pause:["정지","sys","tap"]},o=new Set(["gun","msl","bomb","flare","next"]);n.layout=(m,p,_,x,v,A=!0)=>{let S=[],C=(q,G,ut,K)=>S.push({id:q,x:G,y:ut,r:K}),I=(q,G,ut,K,_t=36)=>S.push({id:q,x:G,y:ut,w:K*x,h:_t*x}),w=72*x,b=_?54*x:0,T=_?b+(p-v.b-b)/2+100*x:p-v.b-12*x,U=m-v.r-(_?8:14)*x-220*x,N=T-200*x,k={x:v.l+(_?12:20)*x+w,y:_?b+(p-v.b-b)/2:p-v.b-16*x-w,r:w};if(A?(C("gun",U+172*x,N+154*x,41*x),C("boost",U+84*x,N+164*x,33*x),C("msl",U+180*x,N+62*x,32*x),C("flare",U+104*x,N+92*x,26*x),C("bomb",U+34*x,N+104*x,26*x)):C("boost",U+164*x,N+140*x,46*x),_){let q=A?[["brake",80],["next",62],["back",68],["cam",62],["pause",62]]:[["brake",80],["back",76],["cam",76],["pause",76]],G=q.reduce((_t,B)=>_t+B[1]*x,0),ut=(m-24*x-G)/(q.length-1),K=12*x;for(let[_t,B]of q)I(_t,K+B*x/2,32*x,B),K+=B*x+ut}else{let q=m-v.r-12*x;for(let[G,ut]of[["pause",56],["cam",56],["back",68]])I(G,q-ut*x/2,v.t+28*x,ut,34),q-=(ut+8)*x;I("brake",k.x,k.y-w-28*x,84,34),A&&I("next",U+112*x,N+38*x,62,32)}return{pad:k,s:S}},n.draw=(m,p)=>{let _={};m.replaceChildren();let x=document.createElement("div");x.className="dpad",x.style.cssText=`left:${p.pad.x-p.pad.r}px;top:${p.pad.y-p.pad.r}px;width:${p.pad.r*2}px;height:${p.pad.r*2}px`,x.innerHTML='<svg viewBox="0 0 144 144"><circle class="base" cx="72" cy="72" r="68"/><circle class="well" cx="72" cy="72" r="47"/><path data-d="u" d="M72 9l10 12H62z"/><path data-d="d" d="M72 135l10-12H62z"/><path data-d="l" d="M9 72l12-10v20z"/><path data-d="r" d="M135 72l-12-10v20z"/><g class="nub"><circle cx="72" cy="72" r="25"/><circle class="cap" cx="72" cy="72" r="16"/></g></svg>',m.append(x),_.pad=x;for(let v of p.s){let A=document.createElement("div"),S=v.r?v.r*2:v.w,C=v.r?v.r*2:v.h;A.className=`tb k-${r[v.id][1]}${v.r?"":" pill"}`,A.style.cssText=`left:${v.x-S/2}px;top:${v.y-C/2}px;width:${S}px;height:${C}px;font-size:${(v.r?at(v.r*.44,12.5,19):13.5*n.u).toFixed(1)}px`;let I=document.createElement("b");if(I.textContent=se(r[v.id][0]),A.append(I),["msl","bomb","flare"].includes(v.id)){let w=document.createElement("i");A.append(w)}m.append(A),_[v.id]=A}return _},n.fit=()=>{let m=getComputedStyle(we("safe")),p=innerWidth,_=innerHeight,x=S=>parseFloat(m[S])||0;n.ins={t:x("paddingTop"),r:x("paddingRight"),b:x("paddingBottom"),l:x("paddingLeft")},n.up=_>p*1.05;let v=n.on&&E.state==="play"&&!E.over;n.shown=v,n.u=n.up?at(Math.min(p/390,_/700),.8,1.45):at(_/390,.78,1.35);let A=n.up?Math.round(at(_*.4,276*n.u,330*n.u)+n.ins.b):0;if(document.body.classList.toggle("touch",n.on),e.hidden=!v,e.className=n.up?"up":"side",t.style.setProperty("--deck",(v?A:0)+"px"),e.style.height=n.up?A+"px":"100%",n.clear(),v){let S=n.layout(p,n.up?A:_,n.up,n.u,n.ins,E.mode!=="race");n.specs=S.s,n.pad=S.pad,n.el=n.draw(e,S),n.txt={}}},n.set=m=>{n.on!==m&&(n.on=m,No())},n.full=()=>{if(!(!n.on||document.fullscreenElement||/iPhone|iPad|Macintosh/.test(navigator.userAgent)))try{t.requestFullscreen?.({navigationUI:"hide"})?.catch?.(()=>{})}catch{}};let a=new Map;n.clear=()=>{a.clear(),n.tx=n.ty=0,n.held.clear(),u()};let l=(m,p,_)=>m.r?Math.hypot(p-m.x,_-m.y)-m.r:Math.max(Math.abs(p-m.x)-m.w/2,Math.abs(_-m.y)-m.h/2),c=(m,p)=>{let _=n.specs.map(x=>[x,l(x,m,p)]).filter(x=>x[1]<13*n.u).sort((x,v)=>x[1]-v[1]);return _.length?_[0][1]<=0||!_[1]||!_[0][0].r||!_[1][0].r?[_[0][0].id]:[_[0][0].id,_[1][0].id]:[]},h=(m,p)=>{let _=(m-n.pad.x)/n.pad.r,x=(p-n.pad.y)/n.pad.r,v=Math.hypot(_,x);if(v<.16){n.tx=n.ty=0;return}let A=at((v-.16)/.62)/v;_*=A,x*=A,Math.abs(x)<Math.abs(_)*.36?x=0:Math.abs(_)<Math.abs(x)*.36&&(_=0),n.tx=at(_*1.12,-1,1),n.ty=at(x*1.12,-1,1)},u=()=>{if(!n.el)return;for(let p of n.specs)n.el[p.id]?.classList.toggle("down",n.held.has(p.id));let m={l:n.tx<-.2,r:n.tx>.2,u:n.ty<-.2,d:n.ty>.2};n.el.pad.querySelectorAll("[data-d]").forEach(p=>p.classList.toggle("lit",m[p.dataset.d])),n.el.pad.querySelector(".nub").setAttribute("transform",`translate(${(n.tx*22).toFixed(1)} ${(n.ty*22).toFixed(1)})`)},d=()=>{n.held.clear();let m=!1;for(let p of a.values())p.pad?m=!0:p.ids.forEach(_=>n.held.add(_));m||(n.tx=n.ty=0),u()},f=m=>{if(m==="pause")return Ur(!0);m==="cam"?(Gt.mode=(Gt.mode+1)%3,Gt.init=!1,Ks(se("시점: {0}",se(R0[Gt.mode])))):At[m]=!0},g=m=>{let p=e.getBoundingClientRect();return[m.clientX-p.left,m.clientY-p.top]};e.addEventListener("pointerdown",m=>{if(m.preventDefault(),!$i())return;let[p,_]=g(m);try{e.setPointerCapture(m.pointerId)}catch{}let x={pad:![...a.values()].some(A=>A.pad)&&Math.hypot(p-n.pad.x,_-n.pad.y)<n.pad.r*1.3,ids:[]};if(!x.pad||y(p,_)){let A=c(p,_);A.length&&(x.pad=!1,x.ids=A)}a.set(m.pointerId,x),x.pad&&h(p,_),d();let v=x.ids.filter(A=>r[A][2]==="tap");x.ids.length&&navigator.vibrate?.(10),v.forEach(f)});let y=(m,p)=>n.specs.some(_=>l(_,m,p)<=0);e.addEventListener("pointermove",m=>{let p=a.get(m.pointerId);if(!p)return;m.preventDefault();let[_,x]=g(m);if(p.pad)h(_,x);else{let v=c(_,x).filter(A=>r[A][2]==="hold"||p.ids.includes(A));p.ids=v}d()});for(let m of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(m,p=>{a.delete(p.pointerId)&&d()});for(let m of["touchstart","touchmove","gesturestart"])e.addEventListener(m,p=>{p.cancelable&&p.preventDefault()},{passive:!1});return addEventListener("pointerdown",m=>{m.pointerType==="touch"?n.set(!0):m.pointerType==="mouse"&&!i&&!s()&&n.set(!1)},!0),document.addEventListener("visibilitychange",()=>{document.hidden&&$i()&&Ur(!0)}),n.read=m=>{if(!n.on)return;let p=1-Math.exp(-(n.tx||n.ty?9*oe.sens:13)*m);if(n.x+=(n.tx-n.x)*p,n.y+=(n.ty-n.y)*p,Math.abs(n.x)<.02&&!n.tx&&(n.x=0),Math.abs(n.y)<.02&&!n.ty&&(n.y=0),(n.x||n.y)&&(M.guide=!1),!M.guide&&!M.out&&!M.dead&&!At.roll&&!At.pitch){At.mouse=!0;let _=Math.max(Math.abs(n.x),Math.abs(n.y)),x=Math.atan2(M.fwd.z,M.fwd.x)+Math.sign(n.x)*Math.abs(n.x)**1.6*.6*E.D.turn,v=Math.asin(at(M.fwd.y,-1,1)),A=at(-n.y*(oe.invert?-1:1)*.85,v-.55,v+.55);if(oe.diff!=="hard")for(let S of[.6,1.1,1.7]){let C=M.pos.y+M.vel.y*S-Ae(M.pos.x+M.vel.x*S,M.pos.z+M.vel.z*S);if(C<16){A=Math.max(A,v+at((16-C)/60,0,.45));break}}M.aim.set(Math.cos(A)*Math.cos(x),Math.sin(A),Math.cos(A)*Math.sin(x)),(n.held.has("gun")||M.auto&&M.auto===Tn&&Tn.air)&&Tn&&!Tn.dead&&Tn.d<1900&&(wc(Tn,M.pos,Sc+M.v,le).sub(M.pos).normalize(),le.dot(M.fwd)>.95&&M.aim.lerp(le,(oe.diff==="hard"?.45:.85)*(1-.65*_)).normalize())}for(let _ of["gun","boost","brake","back"])n.held.has(_)&&(At[_]=!0)},n.sync=()=>{let m=n.on&&E.state==="play"&&!E.over,p=E.mode!=="race";if(document.body.classList.toggle("paused",E.paused),(m!==n.shown||m&&p!==n.arms)&&(n.arms=p,No()),!m)return;let _=(x,v,A,S)=>{let C=n.el[x],I=`${v}|${A}|${S}`;!C||n.txt[x]===I||(n.txt[x]=I,v!==""&&(C.querySelector("i").textContent=v),C.classList.toggle("off",A),C.classList.toggle("hot",S))};_("msl",E.D.freeMsl?"∞":M.msl,!M.msl,Dn>=1&&!!Tn&&M.msl>0),_("bomb",M.bomb,!M.bomb,!1),_("flare",M.flare,!M.flare,!!E.threat&&M.flare>0&&Math.sin(E.time*14)>0),_("gun","",M.jam,!1),_("boost","",M.lockout||M.boost<1,!1)},n.on=i||s(),n})();function No(){en.fit(),sc(!0),L0()}var pa={touch:[["drive","비행",[["조이스틱","위는 상승, 아래는 하강, 좌우는 선회. 끝까지 밀수록 크게 꺾이고, 손을 떼면 수평으로 돌아옵니다"],["가속","애프터버너. 벽과 지면 가까이 날면 빨리 찹니다"],["감속","급선회하거나 적을 앞으로 보낼 때"]]],["act","무기",[["기총","누르는 동안 발사. 쉬움과 보통에서는 표적이 조준선 가까이 오면 저절로 나갑니다"],["미사일","버튼이 붉게 켜지면 유도됩니다"],["폭탄","하늘색 원에 떨어집니다"],["플레어","날아오는 미사일을 속입니다"],["표적","다음 표적 고르기"]]],["view","시야",[["시점","추적, 근접 추적, 조종석"],["뒤 보기","누르는 동안 뒤를 봅니다"],["작은 지도","누르면 게임이 멈추고 전체 지도가 열립니다. 다시 누르면 닫힙니다"]]],["sys","게임",[["정지","일시 정지"]]]],keys:{KeyW:["drive","기수 ↓"],KeyS:["drive","기수 ↑"],KeyA:["drive","왼쪽"],KeyD:["drive","오른쪽"],ArrowUp:["drive","기수 ↓"],ArrowDown:["drive","기수 ↑"],ArrowLeft:["drive","왼쪽"],ArrowRight:["drive","오른쪽"],ShiftLeft:["drive","가속"],ShiftRight:["drive","가속"],KeyQ:["drive","감속"],Space:["act","기총"],KeyF:["act","미사일"],KeyG:["act","폭탄"],KeyX:["act","플레어"],KeyR:["act","표적"],Tab:["act","표적"],KeyC:["view","시점"],KeyB:["view","뒤 보기"],KeyN:["view","지도"],Escape:["sys","정지"],KeyM:["sys","소리"]},mouse:{left:["act","기총"],right:["act","미사일"],move:["drive","기체 방향"]},groups:[["drive","비행",[["마우스","노란 원을 움직이면 기체가 따라갑니다"],["A|D","좌우 선회"],["W|S","기수 내리기, 올리기"],["Shift","애프터버너. 벽과 지면 가까이 날면 빨리 찹니다"],["Q","감속. 급선회하거나 적을 앞으로 보낼 때"],["방향키","W A S D와 같음"]]],["act","무기",[["왼쪽 버튼|Space","기총. 쉬움과 보통에서는 표적이 조준선 가까이 오면 저절로 나갑니다"],["오른쪽 버튼|F","미사일. 표적 테두리가 붉어지면 유도됩니다"],["G","폭탄. 하늘색 원에 떨어집니다"],["X","플레어. 날아오는 미사일을 속입니다"],["R|Tab","표적 바꾸기"]]],["view","시야",[["C","시점 바꾸기"],["B","누르는 동안 뒤 보기"],["N","전체 지도 열기, 닫기. 보는 동안 게임이 멈춥니다"]]],["sys","게임",[["Esc","일시 정지"],["M","소리 끄기, 켜기"]]]],pad:[["drive","왼쪽 스틱","조종"],["drive","RB","애프터버너"],["drive","LB","감속"],["act","RT","기총"],["act","A","미사일"],["act","B","폭탄"],["act","X","플레어"],["act","Y","표적"],["view","LT","뒤 보기"],["view","Back","시점"],["sys","Start","일시 정지"]]},F0={draw:null};(()=>{let n=(v,A,S=1)=>({c:v,l:A,w:S}),t=v=>[...v].map(A=>n("Key"+A,A)),e=[[n("Escape","Esc"),...[..."1234567890"].map(v=>n("Digit"+v,v)),n("","-"),n("","="),n("","←",2)],[n("Tab","Tab",1.5),...t("QWERTYUIOP"),n("","["),n("","]"),n("","\\",1.5)],[n("","Caps",1.75),...t("ASDFGHJKL"),n("",";"),n("","'"),n("","Enter",2.25)],[n("ShiftLeft","Shift",2.25),...t("ZXCVBNM"),n("",","),n("","."),n("","/"),n("ShiftRight","Shift",2.75)],[n("","Ctrl",1.5),n("","Win",1.25),n("","Alt",1.25),n("Space","Space",6.5),n("","한/영",1.5),n("","Alt",1.5),n("","Ctrl",1.5)]],i=(v,A,S)=>{let C=document.createElement(v);return A&&(C.className=A),S!==void 0&&(C.textContent=S),C},s=we("keymap"),r=({c:v,l:A,w:S})=>{let C=pa.keys[v],I=i("div","key"+(C?" on k-"+C[0]:""));return I.style.flexGrow=S,v&&(I.dataset.code=v),I.append(i("b","",A)),C&&I.append(i("span","",C[1])),I},o=i("div","kb");o.setAttribute("aria-hidden","true");for(let v of e){let A=i("div","kr");A.append(...v.map(r)),o.append(A)}let a=i("div","kside");a.setAttribute("aria-hidden","true");let l=pa.mouse,c=i("div","mouse");c.innerHTML='<svg viewBox="0 0 100 132"><path class="k-'+l.left[0]+'" d="M47 4C22 4 8 20 8 44v14h39z"/><path class="k-'+l.right[0]+'" d="M53 4c25 0 39 16 39 40v14H53z"/><path class="body" d="M8 64h84v22c0 26-17 42-42 42S8 112 8 86z"/><rect x="45" y="20" width="10" height="24" rx="5"/><path class="mv k-'+l.move[0]+'" d="M50 76l7 9h-14zM50 116l7-9h-14zM30 96l9-7v14zM70 96l-9-7v14z"/></svg>';for(let v of["left","right","move"]){let A=i("p","m-"+v+" t-"+l[v][0]);A.append(i("small","",{left:"왼쪽 버튼",right:"오른쪽 버튼",move:"움직이기"}[v]),i("b","",l[v][1])),c.append(A)}let h=i("div","arrows"),u=()=>i("i");h.append(u(),r(n("ArrowUp","↑")),u(),r(n("ArrowLeft","←")),r(n("ArrowDown","↓")),r(n("ArrowRight","→"))),a.append(c,h);let d=i("div","kbwrap");d.append(o,a);let f=v=>{let A=i("div","kgroups");for(let[S,C,I]of v){let w=i("section"),b=i("dl");w.append(i("h3","t-"+S,C),b);for(let[T,U]of I){let N=i("dt");T.split("|").forEach(k=>N.append(i("kbd","k-"+S,k))),b.append(N,i("dd","",U))}A.append(w)}return A},g=i("section","pad"),y=i("ul");g.append(i("h3","","게임패드"),y);for(let[v,A,S]of pa.pad){let C=i("li");C.append(i("kbd","k-"+v,A),document.createTextNode(S)),y.append(C)}let m=i("div","for-keys"),p=i("div","for-touch"),_=i("div","demo");_.setAttribute("aria-hidden","true"),m.append(d,f(pa.groups)),p.append(_,i("p","note","버튼 두 개 사이를 누르면 두 개가 함께 눌립니다. 휴대폰을 돌리면 화면 배치가 바뀝니다."),f(pa.touch)),s.append(m,p,g),F0.draw=()=>{_.style.width="";let v=Math.min(_.clientWidth||0,innerHeight<480?300:460);if(!v)return;let A=v/390,S=290*A,C=en.u;_.style.width=v+"px",_.style.height=S+"px",en.u=A,en.draw(_,en.layout(v,S,!0,A,{t:0,r:0,b:0,l:0})),en.u=C};let x=(v,A)=>{if(we("help").hidden)return;let S=s.querySelector(`[data-code="${v.code}"]`);S&&(A&&["Space","ArrowUp","ArrowDown","Tab"].includes(v.code)&&!(v.target.closest?.("button")&&v.code!=="Tab")&&v.code!=="Tab"&&v.preventDefault(),S.classList.toggle("down",A))};addEventListener("keydown",v=>x(v,!0)),addEventListener("keyup",v=>x(v,!1)),addEventListener("blur",()=>s.querySelectorAll(".down").forEach(v=>v.classList.remove("down")))})();var Ci=(()=>{let n={sel:"strike",busy:!1},t=["strike","race","survive","free"],e=we("title"),i=we("cursor"),s=o=>e.querySelector(`[data-mode="${o}"]`),r={strike:{go:"출격",note:330,shots:["low","wing"],text:"능선 위에는 미사일이 기다립니다. 협곡 바닥으로 숨어 60 km를 날아가 요새를 무너뜨리십시오."},race:{go:"출발",note:660,shots:["chase","flyby"],text:"관문을 놓치면 2초가 더해집니다. 벽과 바닥에 붙어 날수록 애프터버너가 빨리 찹니다."},survive:{go:"교전",note:440,shots:["front","wing"],text:"한 번 추락하면 끝납니다. 공격을 막아낼 때마다 기체를 고치고 무장을 다시 채웁니다."},free:{go:"이륙",note:550,shots:["over","flyby"],text:"적도 미사일도 없습니다. 바위 아치와 철교 아래로 마음껏 날아 보십시오."}};return n.list=()=>s("strike").offsetTop!==s("race").offsetTop,n.place=()=>{let o=s(n.sel);if(!o.offsetWidth)return;let a=n.list()?o.offsetLeft+o.offsetWidth-i.offsetWidth-10:o.offsetLeft+(o.offsetWidth-i.offsetWidth)/2,l=n.list()?o.offsetTop+(o.offsetHeight-i.offsetHeight)/2:o.offsetTop-i.offsetHeight-(innerHeight>480?12:4);i.style.transform=`translate(${a}px, ${l}px)`},n.pick=(o,a)=>{let l=o!==n.sel;n.sel=o,e.dataset.sel=o;for(let c of t){let h=s(c),u=c===o;h.setAttribute("aria-current",u),h.tabIndex=u?0:-1}we("brief").textContent=se(r[o].text),we("go-t").textContent=se(r[o].go),n.place(),!a&&(s(o).focus({preventScroll:!0}),l&&(Gt.shot=null,n.i=0,ce.fade=Math.max(ce.fade,.45),bf().then(()=>{pe.beep(r[o].note,.06,.05,"triangle"),pe.beep(r[o].note*1.5,.09,.04,"triangle",.05)}).catch(()=>{})))},n.move=o=>n.pick(t[(t.indexOf(n.sel)+o+t.length)%t.length]),n.level=o=>{let a=["easy","normal","hard"],l=a[at(a.indexOf(oe.diff)+o,0,2)];l!==oe.diff&&(kf("diff",l),pe.ready&&pe.beep(500,.05,.04,"triangle"))},n.start=()=>{n.busy||(n.busy=!0,bf(),e.classList.add("launch"),setTimeout(()=>{n.busy=!1,e.classList.remove("launch"),B0(n.sel)},matchMedia("(prefers-reduced-motion: reduce)").matches?0:380))},n.tap=o=>{n.busy||(o===n.sel?n.start():n.pick(o))},n.shot=()=>{let o=r[n.sel].shots;return n.i=((n.i??-1)+1)%o.length,o[n.i]},n.key=o=>{if(e.hidden||Ze.open||o.target.tagName==="SELECT"||o.ctrlKey||o.altKey||o.metaKey)return!1;if(n.busy)return o.preventDefault(),!0;let a={ArrowRight:1,KeyD:1,ArrowLeft:-1,KeyA:-1}[o.code]||0,l={ArrowDown:1,KeyS:1,ArrowUp:-1,KeyW:-1}[o.code]||0;if(a||l){o.preventDefault();let c=n.list(),h=c?l:a,u=c?a:-l;return h?n.move(h):n.level(u),!0}return["Enter","NumpadEnter","Space"].includes(o.code)&&(document.activeElement===document.body||!document.activeElement)?(o.preventDefault(),n.start(),!0):!1},n.open=()=>{n.pick(n.sel,!0),s(n.sel).focus({preventScroll:!0})},new ResizeObserver(()=>{i.style.transition="none",n.place(),requestAnimationFrame(()=>i.style.transition="")}).observe(we("modes")),n})(),Js=new Set,Ze={open:null,hideHud:!1,busy:!1},$i=()=>E.state==="play"&&!E.paused&&!E.over,Ac=()=>{if(en.on)return en.full();try{zo.requestPointerLock?.({unadjustedMovement:!0})?.catch?.(()=>{try{zo.requestPointerLock()?.catch?.(()=>{})}catch{}})}catch{}};document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&$i()&&Ur(!0)});addEventListener("mousemove",n=>{if(en.on||!$i()||M.dead||Math.abs(n.movementX)>400||Math.abs(n.movementY)>400||M.guide&&(E.count>0||performance.now()-M.g0<700)||M.guide&&(M.gm+=Math.abs(n.movementX)+Math.abs(n.movementY))<40)return;M.guide=!1,At.mouse=!0;let t=.00135*oe.sens*(Dt.fov/65);if(Pt.set(1,0,0).applyQuaternion(Dt.quaternion),le.set(0,1,0).applyQuaternion(Dt.quaternion),At.back)return;M.aim.applyAxisAngle(le,-n.movementX*t).applyAxisAngle(Pt,-n.movementY*t*(oe.invert?-1:1));let e=Math.acos(at(M.aim.dot(M.fwd),-1,1)),i=Gt.mode===2?.5:.62;e>i&&(Pt.copy(M.fwd),M.aim.copy(fc(Pt,M.aim,i))),M.aim.normalize()});addEventListener("mousedown",n=>{en.on||!$i()||n.target!==zo||(document.pointerLockElement||Ac(),n.button===0&&Js.add("LMB"),n.button===2&&(At.msl=!0))});addEventListener("mouseup",n=>{n.button===0&&Js.delete("LMB")});addEventListener("contextmenu",n=>n.preventDefault());addEventListener("keydown",n=>{if(["Space","ArrowUp","ArrowDown","Tab"].includes(n.code)&&$i()&&n.preventDefault(),!n.repeat){if(Ze.map){(n.code==="Escape"||n.code==="KeyN")&&(n.preventDefault(),O0());return}if(n.code==="KeyN"&&$i())return Bf();if(n.code==="Escape"){if(Ze.open)return wa();E.state==="play"&&!E.over&&Ur(!E.paused);return}if(n.code==="KeyM"){_n.setMuted(!_n.muted),Ks(_n.muted?"소리 끔":"소리 켬");return}Ci.key(n)||!$i()||(Js.add(n.code),n.code==="KeyF"&&(At.msl=!0),n.code==="KeyG"&&(At.bomb=!0),n.code==="KeyX"&&(At.flare=!0),(n.code==="KeyR"||n.code==="Tab")&&(At.next=!0),n.code==="KeyC"&&(Gt.mode=(Gt.mode+1)%3,Gt.init=!1,Ks(se("시점: {0}",se(R0[Gt.mode])))))}});addEventListener("keyup",n=>Js.delete(n.code));addEventListener("blur",()=>{Js.clear(),$i()&&!xs.has("dev")&&Ur(!0)});var Yp={};function QM(n){if(E.mode==="menu"||E.over||Ze.bot)return;let t=(...s)=>s.some(r=>Js.has(r))?1:0,e=oe.invert?-1:1;At.pitch=t("KeyS","ArrowDown")-t("KeyW","ArrowUp"),At.roll=t("KeyD","ArrowRight")-t("KeyA","ArrowLeft"),At.yaw=0,At.boost=!!t("ShiftLeft","ShiftRight"),At.brake=!!t("KeyQ"),At.gun=!!t("LMB","Space"),At.back=!!t("KeyB");let i=[...navigator.getGamepads?.()||[]].find(s=>s&&s.connected&&s.mapping==="standard");if(i){let s=c=>Math.abs(c)<.14?0:(c-Math.sign(c)*.14)/.86,r=c=>i.buttons[c]?.value>.4,o=c=>{let h=r(c),u=h&&!Yp[c];return Yp[c]=h,u},a=s(i.axes[0]),l=s(i.axes[1]);(a||l)&&(At.roll=a,At.pitch=l*e,At.mouse=!1),r(7)&&(At.gun=!0),r(5)&&(At.boost=!0),r(4)&&(At.brake=!0),(r(10)||r(6))&&(At.back=!0),o(0)&&(At.msl=!0),o(1)&&(At.bomb=!0),o(2)&&(At.flare=!0),o(3)&&(At.next=!0),o(9)&&Ur(!0),o(8)&&(Gt.mode=(Gt.mode+1)%3,Gt.init=!1)}en.read(n)}var Rc=n=>["title","pause","result"].forEach(t=>we(t).hidden=t!==n);function Ur(n){E.state!=="play"||E.over||n===E.paused||(E.paused=n,Js.clear(),en.clear(),Rc(n?"pause":null),we("pause-obj").textContent=se(E.objective),n?(pe.gun(0),pe.lock(0),document.exitPointerLock?.(),we("resume").focus()):(wa(),Ac(),_n.ctx?.resume?.()))}function Bf(){E.state!=="play"||E.over||Ze.map||(Ze.map={resume:!E.paused,armed:!1},E.paused=!0,Js.clear(),en.clear(),pe.gun(0),pe.lock(0),document.exitPointerLock?.(),we("map").hidden=!1,z0())}function O0(){let n=Ze.map;n&&(Ze.map=null,we("map").hidden=!0,n.resume&&(E.paused=!1,Ac(),_n.ctx?.resume?.()))}addEventListener("pointerdown",n=>{let t=Ze.mini;!en.on||!t||!$i()||Math.hypot(n.clientX-t.x,n.clientY-t.y)>t.r*1.15||(n.preventDefault(),n.stopPropagation(),Bf())},!0);we("map").addEventListener("pointerdown",()=>{Ze.map&&(Ze.map.armed=!0)});we("map").addEventListener("click",n=>{n.stopPropagation(),(Ze.map?.armed||n.detail===0)&&O0()});addEventListener("resize",()=>{Ze.map&&requestAnimationFrame(z0)});function tb(n){Ze.open=n,we(n).hidden=!1,xc(),n==="help"&&F0.draw(),we(n).querySelector(n==="help"?"h2":"button")?.focus()}function wa(){Ze.open&&(we(Ze.open).hidden=!0),Ze.open=null}var bf=async()=>{_n.vol=oe.vol,await _n.init(),pe.init()};function B0(n){bf(),Rc(null),wa(),ce.fade=1,At.mouse=!0,Ze.last=n,YM(n),Ac(),document.activeElement?.blur()}function k0(){E.mode="menu",T0(),D0(),Object.assign(E,{state:"menu",paused:!1,over:null,radio:[],feed:[],trig:[],slowT:0,arena:null,count:0,near:0}),E.s=1200,Ra(1200),Gt.shot=null,ce.fade=1,ce.dmgT=0,document.exitPointerLock?.(),H0(),Rc("title"),Ci.open()}function eb(n){E.over===n&&(document.exitPointerLock?.(),we("r-title").textContent=se(n.mode==="strike"?n.win?"임무 완료":"임무 실패":n.mode==="race"?"완주":"전투 종료"),we("r-sub").textContent=se(n.best?"새로운 최고 기록입니다.":n.win||n.mode!=="strike"?"수고하셨습니다.":"세 번 넘게 추락했습니다. 난이도는 메인 화면에서 낮출 수 있습니다."),we("r-rank").textContent=n.rank,we("r-rank").className=n.rank,we("r-rows").replaceChildren(...n.rows.flatMap(([t,e])=>{let i=document.createElement("dt"),s=document.createElement("dd");return i.textContent=se(t),s.textContent=e,[i,s]})),Rc("result"),we("again").focus())}var nb={easy:"기총과 플레어가 저절로 나가고 미사일은 무제한입니다. 애프터버너가 아주 빨리 차고, 기체가 잘 돌며 벽을 알아서 피합니다. 받는 피해도 크게 줄어듭니다. 점수 0.2배.",normal:"표적이 조준선 가까이 오면 기총이 저절로 나갑니다. 애프터버너와 무기가 빨리 찹니다. 벽을 피하도록 도와주지만 정면으로 부딪치면 추락합니다. 점수 1배.",hard:"보조 없이 직접 조종하고 직접 쏩니다. 작전에서 네 번 추락하면 실패합니다. 점수 5배."},ib={easy:"자동 기총과 플레어, 미사일 무제한, 점수 0.2배",normal:"자동 기총, 빠른 무기 충전, 점수 1배",hard:"보조 없이 직접 조종, 점수 5배"};function xc(){document.querySelectorAll("[data-opt]").forEach(n=>{let t=n.dataset.opt;n.classList.contains("seg")?n.querySelectorAll("button").forEach(e=>e.setAttribute("aria-pressed",e.dataset.v===oe[t])):n.type==="checkbox"?n.checked=oe[t]:n.value=oe[t]}),we("diff-note").textContent=se(nb[oe.diff]),we("level-note").textContent=se(ib[oe.diff])}function H0(){let n=oe.best;for(let t of document.querySelectorAll("[data-best]")){let e=n[t.dataset.best];t.textContent=e?t.dataset.best==="race"?se("최고 기록 {0}",qi(e,2)):se("최고 점수 {0}",e.toLocaleString()):""}}async function kf(n,t){if(oe[n]=t,_c.save(),xc(),n==="lang"&&(Te.set(t),xc(),H0(),Ci.pick(Ci.sel,!0),No(),!we("title").hidden&&!Ze.open&&Ci.open(),E.paused&&(we("pause-obj").textContent=se(E.objective))),n==="vol"&&_n.setVol(t),(n==="quality"||n==="fps")&&(n==="quality"&&delete oe.auto,P0()),n==="diff"&&(E.D=Nf[t]),n==="time"&&ba.time!==t){Ze.busy=!0;try{await t0(Ta[t].key),s0(t),await n0()}finally{Ze.busy=!1}}}document.addEventListener("click",n=>{let t=n.target.closest("button");if(!t){n.target.classList?.contains("sheet")&&wa();return}if(!Ci.busy)if(t.dataset.mode)Ci.tap(t.dataset.mode);else if(t.id==="go")Ci.start();else if(t.id==="show-map")Bf();else if(t.dataset.open)tb(t.dataset.open);else if("close"in t.dataset)wa();else if(t.dataset.v)kf(t.parentNode.dataset.opt,t.dataset.v),n.detail&&t.closest("#title")&&Ci.open();else if(t.id==="resume")Ur(!1);else if(t.id==="restart"||t.id==="again"){let e=Ze.last;E.paused=!1,B0(e)}else(t.id==="quit"||t.id==="home")&&k0()});document.addEventListener("input",n=>{let t=n.target.dataset?.opt;t&&kf(t,n.target.type==="checkbox"?n.target.checked:n.target.type==="range"?+n.target.value:n.target.value)});var $l=Et(),tf=0,$p=0,tc=0,Zp=0,ef=0,nf=1,Kp=0;function sb(n){if(M.dead||(ef-=n,ef>0))return;let t=M.agl;if(t>26||M.v<120)return;ef=.022;let e=1-t/26,i=M.pos.x-M.fwd.x*14,s=M.pos.z-M.fwd.z*14,r=Ae(i,s),o=ii(i,s)<.05;for(let a of[-1,1])un.add(i+M.right.x*a*3+Y(-1,1),r+.6,s+M.right.z*a*3+Y(-1,1),M.vel.x*.12+M.right.x*a*Y(6,16),Y(3,11)*e+1,M.vel.z*.12+M.right.z*a*Y(6,16),Y(.8,o?1.6:3),1.2,Y(5,9)*(.5+e),...o?[.82,.84,.84]:[.48,.31,.21],(o?.5:.42)*e,0,1.5,o?-5:.5)}function rb(n){M.dead||M.hp>45||Math.random()>n*40||un.add(M.pos.x-M.fwd.x*6,M.pos.y-M.fwd.y*6,M.pos.z-M.fwd.z*6,M.vel.x*.35,M.vel.y*.35,M.vel.z*.35,Y(.8,1.6),.7,4.5,.09,.085,.08,.5,M.hp<20?.6:0,.8)}function ob(n){dM(n),xM(n),bM(n),CM(n),$M(n),sb(n),rb(n),rM(n,E.time),E.time+=n}function V0(n){requestAnimationFrame(V0);let t=kM();if(t&&n-tc<t)return;let e=Math.min(1,(n-tc)/1e3);tc=n,!(Ze.busy||Ze.manual)&&(BM(e),G0(Math.min(e,.05),n/1e3))}function G0(n,t){let e=E.paused?0:n;E.slowT>0?(E.slowT-=n,E.slow=Re(E.slow,.3,10,n)):E.slow=Re(E.slow,1,4,n),e*=E.slow,E.count>0&&!E.paused&&(I0(e),E.time+=e),en.sync(),E.paused||QM(n);let i=e>0&&!(E.count>0),s=e>.021?2:1;if(ri.begin(),i)for(let f=0;f<s;f++)f&&ri.begin(),ob(e/s);let r=M.v*M.q/E.D.turn/9.81*.45+M.up.y;qt.pos.copy(M.pos),qt.quat.copy(M.quat),qt.vel.copy(M.vel),qt.v=M.v,qt.n=Re(qt.n,r,8,e),qt.aoa=2+Math.max(0,qt.n-1)*1.7,qt.p=M.p,qt.q=M.q*.5,qt.r=M.r,qt.ab=M.ab,qt.thr=Re(qt.thr,At.brake?.35:At.boost&&M.ab>.1?.85:.72,5,e),mf(e,E.time),e>0&&(E.mode==="menu"||E.over?UM(e):M.dead?LM(e):Gt.mode===2?DM(e):IM(e),NM(e,E.time)),e>0&&oM(Dt,M.vel,e);for(let f of Sa)f.busy&&f.update(Dt.position,E.time);ri.end(),un.draw(Dt),yn.uTime.value=Ec.uTime.value=E.time,ce.dmgT=Re(ce.dmgT||0,0,2.2,n),ce.dmg=at(ce.dmgT+(M.hp<30&&!M.dead&&E.mode!=="menu"?.14+.08*Math.sin(E.time*6):0)),ce.gloc=Gt.mode===2?.35*Ue(7,10,qt.n):.12*Ue(7.5,10,qt.n),ce.fade=Re(ce.fade,0,3,n);let o=E.mode!=="menu"&&!E.over&&!M.dead;ce.blur=o?.022*Ue(250,400,M.v)+.01*M.ab:0,$l.copy(M.pos).addScaledVector(M.fwd,-13).project(Dt);let a=Dt.position.distanceTo(M.pos);if(ce.haze.set($l.x*.5+.5,$l.y*.5+.5,at(3.4/a/Math.tan(Dt.fov*Oe/2),0,.3),$l.z<1&&Zt.visible&&Gt.mode!==2?.35+.5*M.ab:0),e>0){let f=(a-Kp)/e;Kp=a,nf=Re(nf,Math.abs(f)<500&&!o?340/(340+at(f,-190,400)):1,6,e)}let l=9999,c=0;for(let f of $s){let g=f.p.distanceTo(Dt.position);g<l&&(l=g,Pt.copy(f.p).applyMatrix4(Dt.matrixWorldInverse),c=Pt.x/Math.max(g,1))}let h=E.paused?0:1;_n.ok&&_n.update({dist:M.dead?2e3:a,thr:qt.thr*h,ab:M.ab*h,interior:Gt.mode===2&&o,doppler:nf,mach:M.dead?.2:M.v/340*h,prox:E.near,fireAmt:l<2e3?.5*h:0,fireDist:l,firePan:c});{let f=nn.filter(m=>!m.dead&&m.air&&m.d<2600).length,g=nn.filter(m=>!m.dead&&!m.air&&m.d<1500).length,y=E.mode==="menu"?.12:E.over?.3:E.mode==="race"?.68:E.mode==="free"?.2:at(.32+f*.2+g*.05+(E.threat?.25:0));pe.music.level=Re(pe.music.level,y,.8,n)}let u=Gt.mode===2&&o;if(ds.userData.glass.forEach(f=>f.visible=!u),Gi.userData.head.visible=!u,u&&(Zp-=n)<0){Zp=.2;let f=Df();p0.drawDisplays({...f,hdgRad:f.hdg*Oe,kts:M.v*jp,agl:(M.agl||0)*Jp,n:qt.n,thr:qt.thr,ab:M.ab,x:M.pos.x,z:M.pos.z,phase:E.threat?"MISSILE":"LOW LVL",tgtKm:Math.hypot(M.pos.x-cn.x,M.pos.z-cn.z)/1e3,secs:E.t,gbu:M.bomb,time:qi(E.t),altLow:M.agl<25,overG:qt.n>8.5})}let d=Zt.visible;if(E.mode==="race"&&Un?.visible&&(Un.children[0].visible=!0),R_(Dt),L_(Dt),F_(),Se.setRenderTarget(Ys),Se.setClearColor(0,1),Se.clear(),u&&(Zt.visible=!1),Se.render(me,Dt),u){Zt.visible=d;let f=Dt.near,g=Dt.far;Dt.near=.03,Dt.far=60,Dt.updateProjectionMatrix(),Dt.layers.set(5),Se.setRenderTarget(Ys),Se.clearDepth(),Se.render(me,Dt),Dt.layers.set(0),Dt.near=f,Dt.far=g,Dt.updateProjectionMatrix()}N_(),tf+=E.paused?0:n,(++$p>=(Ln.skip||1)||E.paused)&&(jM(tf),tf=$p=0)}(async()=>{if(Te.scan(),Te.nodes.forEach(i=>i()),!Se.capabilities.isWebGL2)throw new Error(se("WebGL2 를 지원하지 않는 브라우저입니다."));if(!g_)throw new Error(se("이 기기의 그래픽 칩은 지형 계산을 지원하지 않습니다."));Tr("바위 사진을 푸는 중",.08),await wr();let n=Ta[xs.get("time")]?xs.get("time"):oe.time;await __(n);let t=()=>{Se.setRenderTarget(Ys),Se.compile(me,Dt),Se.setRenderTarget(null)};C_(),A_(),I_(),D_(),s0(n),P0(),t(),Tr("협곡을 깎는 중",.3),await wr(),await T_(),Tr("햇빛을 계산하는 중",.6),await wr(),cM(),KM(),await n0(.6,.85),Tr("기체를 점검하는 중",.92),await wr(),xs.has("nomerge")||zM();try{await Promise.race([Promise.all([document.fonts.load("600 20px 'Saira Semi Condensed'","0123"),document.fonts.load("600 20px 'Pretendard Variable'","협곡")]),new Promise(i=>setTimeout(i,1500))])}catch{}let e=["truck","fighter","heli","missile","bunker"].map(i=>{let s=Wn[i]();return s.position.copy(M.pos),me.add(s),s});Sa[0].start().push(Et(),0),un.add(0,0,0,0,0,0,.1,1,1,1,1,1,1),ri.begin(),ri.line(0,0,0,1,1,1,1,1,1,1),ri.end(),t(),e.forEach(i=>me.remove(i)),k0(),G0(.016,0),xc(),we("load").classList.add("done"),setTimeout(()=>we("load").remove(),1e3),No(),addEventListener("resize",No),addEventListener("orientationchange",()=>setTimeout(No,250)),requestAnimationFrame(i=>{tc=i,V0(i)}),window.__ready=!0})().catch(n=>{console.error(n.stack||n),we("load-msg").textContent=se("실행하지 못했습니다. ")+(n.message||n),window.__err=String(n)});})();
