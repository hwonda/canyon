/* three.js r170, MIT License, Copyright 2010-2024 Three.js Authors */
(()=>{var $0=0,Kd=1,K0=2;var rp=1,Fh=2,ns=3,Bi=0,Cn=1,Ot=2,Rs=0,sa=1,ui=2,Jd=3,jd=4,Bh=5,ss=100,J0=101,j0=102,Q0=103,em=104,tm=200,kh=201,nm=202,im=203,fu=204,to=205,sm=206,rm=207,am=208,om=209,lm=210,cm=211,um=212,hm=213,dm=214,pu=0,mu=1,gu=2,la=3,vu=4,xu=5,yu=6,_u=7,ap=0,fm=1,pm=2,Fi=0,mm=1,gm=2,vm=3,xm=4,ym=5,_m=6,Mm=7;var op=300,ca=301,ua=302,Mu=303,bu=304,Ul=306,or=1e3,Ni=1001,Eu=1002,Pn=1003,bm=1004;var Io=1005;var Un=1006,Dc=1007;var Ui=1008;var cs=1009,lp=1010,cp=1011,no=1012,Oh=1013,lr=1014,Kn=1015,Oi=1016,Hh=1017,Vh=1018,ha=1020,up=35902,hp=1021,dp=1022,ci=1023,fp=1024,pp=1025,ra=1026,da=1027,uo=1028,Gh=1029,mp=1030,Wh=1031;var qh=1033,al=33776,ol=33777,ll=33778,cl=33779,Su=35840,wu=35841,Tu=35842,Au=35843,Ru=36196,Cu=37492,Pu=37496,Iu=37808,Du=37809,Lu=37810,zu=37811,Nu=37812,Uu=37813,Fu=37814,Bu=37815,ku=37816,Ou=37817,Hu=37818,Vu=37819,Gu=37820,Wu=37821,ul=36492,qu=36494,Xu=36495,gp=36283,Yu=36284,Zu=36285,$u=36286;var hl=2300,Ku=2301,Lc=2302,Qd=2400,ef=2401,tf=2402;var Em=3200,Sm=3201;var vp=0,wm=1,Li="",fn="srgb",ya="srgb-linear",Fl="linear",Vt="srgb";var Fr=7680;var nf=519,Tm=512,Am=513,Rm=514,xp=515,Cm=516,Pm=517,Im=518,Dm=519,Ju=35044,_a=35048;var sf="300 es",as=2e3,dl=2001,Cs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},On=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var zc=Math.PI/180,ju=180/Math.PI;function os(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(On[n&255]+On[n>>8&255]+On[n>>16&255]+On[n>>24&255]+"-"+On[e&255]+On[e>>8&255]+"-"+On[e>>16&15|64]+On[e>>24&255]+"-"+On[t&63|128]+On[t>>8&255]+"-"+On[t>>16&255]+On[t>>24&255]+On[i&255]+On[i>>8&255]+On[i>>16&255]+On[i>>24&255]).toLowerCase()}function Mn(n,e,t){return Math.max(e,Math.min(t,n))}function Lm(n,e){return(n%e+e)%e}function Nc(n,e,t){return(1-t)*n+t*e}function zi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Gt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var xe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Mn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},yt=class n{constructor(e,t,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],d=i[5],g=i[8],y=s[0],m=s[3],p=s[6],_=s[1],v=s[4],x=s[7],A=s[2],S=s[5],C=s[8];return r[0]=a*y+o*_+l*A,r[3]=a*m+o*v+l*S,r[6]=a*p+o*x+l*C,r[1]=c*y+u*_+h*A,r[4]=c*m+u*v+h*S,r[7]=c*p+u*x+h*C,r[2]=f*y+d*_+g*A,r[5]=f*m+d*v+g*S,r[8]=f*p+d*x+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,f=o*l-u*r,d=c*r-a*l,g=t*h+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=h*y,e[1]=(s*c-u*i)*y,e[2]=(o*i-s*a)*y,e[3]=f*y,e[4]=(u*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=d*y,e[7]=(i*l-c*t)*y,e[8]=(a*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Uc.makeScale(e,t)),this}rotate(e){return this.premultiply(Uc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Uc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Uc=new yt;function yp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function fl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function zm(){let n=fl("canvas");return n.style.display="block",n}var rf={};function $a(n){n in rf||(rf[n]=!0,console.warn(n))}function Nm(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function Um(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Fm(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Ct={enabled:!0,workingColorSpace:ya,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Vt&&(n.r=ls(n.r),n.g=ls(n.g),n.b=ls(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Vt&&(n.r=aa(n.r),n.g=aa(n.g),n.b=aa(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Li?Fl:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function ls(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function aa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var af=[.64,.33,.3,.6,.15,.06],of=[.2126,.7152,.0722],lf=[.3127,.329],cf=new yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uf=new yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ct.define({[ya]:{primaries:af,whitePoint:lf,transfer:Fl,toXYZ:cf,fromXYZ:uf,luminanceCoefficients:of,workingColorSpaceConfig:{unpackColorSpace:fn},outputColorSpaceConfig:{drawingBufferColorSpace:fn}},[fn]:{primaries:af,whitePoint:lf,transfer:Vt,toXYZ:cf,fromXYZ:uf,luminanceCoefficients:of,outputColorSpaceConfig:{drawingBufferColorSpace:fn}}});var Br,Qu=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Br===void 0&&(Br=fl("canvas")),Br.width=e.width,Br.height=e.height;let i=Br.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Br}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=fl("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ls(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ls(t[i]/255)*255):t[i]=ls(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Bm=0,pl=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=os(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Fc(s[a].image)):r.push(Fc(s[a]))}else r=Fc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Fc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Qu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var km=0,Vn=class n extends Cs{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ni,s=Ni,r=Un,a=Ui,o=ci,l=cs,c=n.DEFAULT_ANISOTROPY,u=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:km++}),this.uuid=os(),this.name="",this.source=new pl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==op)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case or:e.x=e.x-Math.floor(e.x);break;case Ni:e.x=e.x<0?0:1;break;case Eu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case or:e.y=e.y-Math.floor(e.y);break;case Ni:e.y=e.y<0?0:1;break;case Eu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=op;Vn.DEFAULT_ANISOTROPY=1;var Wt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],g=l[9],y=l[2],m=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,x=(d+1)/2,A=(p+1)/2,S=(u+f)/4,C=(h+y)/4,I=(g+m)/4;return v>x&&v>A?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=S/i,r=C/i):x>A?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=S/s,r=I/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=C/r,s=I/r),this.set(i,s,r,t),this}let _=Math.sqrt((m-g)*(m-g)+(h-y)*(h-y)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(h-y)/_,this.z=(f-u)/_,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},eh=class extends Cs{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Wt(0,0,e,t),this.scissorTest=!1,this.viewport=new Wt(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Vn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new pl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fn=class extends eh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ml=class extends Vn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var th=class extends Vn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],f=r[a+0],d=r[a+1],g=r[a+2],y=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=y;return}if(h!==y||l!==f||c!==d||u!==g){let m=1-o,p=l*f+c*d+u*g+h*y,_=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let A=Math.sqrt(v),S=Math.atan2(A,p*_);m=Math.sin(m*S)/A,o=Math.sin(o*S)/A}let x=o*_;if(l=l*m+f*x,c=c*m+d*x,u=u*m+g*x,h=h*m+y*x,m===1-o){let A=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=A,c*=A,u*=A,h*=A}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return e[t]=o*g+u*h+l*d-c*f,e[t+1]=l*g+u*f+c*h-o*d,e[t+2]=c*g+u*d+o*f-l*h,e[t+3]=u*g-o*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),h=o(r/2),f=l(i/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"YZX":this._x=f*u*h+c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h-f*d*g;break;case"XZY":this._x=f*u*h-c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=i+o+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>h){let d=2*Math.sqrt(1+i-o-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>h){let d=2*Math.sqrt(1+o-i-h);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Mn(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=a*h+this._w*f,this._x=i*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),h=2*(r*i-a*t);return this.x=t+l*c+a*h-o*u,this.y=i+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Bc.copy(this).projectOnVector(e),this.sub(Bc)}reflect(e){return this.sub(Bc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Mn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bc=new F,hf=new pn,Ei=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(_i.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(_i.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=_i.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,_i):_i.fromBufferAttribute(r,a),_i.applyMatrix4(e.matrixWorld),this.expandByPoint(_i);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Do.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Do.copy(i.boundingBox)),Do.applyMatrix4(e.matrixWorld),this.union(Do)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,_i),_i.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Oa),Lo.subVectors(this.max,Oa),kr.subVectors(e.a,Oa),Or.subVectors(e.b,Oa),Hr.subVectors(e.c,Oa),Ms.subVectors(Or,kr),bs.subVectors(Hr,Or),Qs.subVectors(kr,Hr);let t=[0,-Ms.z,Ms.y,0,-bs.z,bs.y,0,-Qs.z,Qs.y,Ms.z,0,-Ms.x,bs.z,0,-bs.x,Qs.z,0,-Qs.x,-Ms.y,Ms.x,0,-bs.y,bs.x,0,-Qs.y,Qs.x,0];return!kc(t,kr,Or,Hr,Lo)||(t=[1,0,0,0,1,0,0,0,1],!kc(t,kr,Or,Hr,Lo))?!1:(zo.crossVectors(Ms,bs),t=[zo.x,zo.y,zo.z],kc(t,kr,Or,Hr,Lo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_i).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_i).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ji=[new F,new F,new F,new F,new F,new F,new F,new F],_i=new F,Do=new Ei,kr=new F,Or=new F,Hr=new F,Ms=new F,bs=new F,Qs=new F,Oa=new F,Lo=new F,zo=new F,er=new F;function kc(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){er.fromArray(n,r);let o=s.x*Math.abs(er.x)+s.y*Math.abs(er.y)+s.z*Math.abs(er.z),l=e.dot(er),c=t.dot(er),u=i.dot(er);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Om=new Ei,Ha=new F,Oc=new F,cr=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Om.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ha.subVectors(e,this.center);let t=Ha.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ha,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Oc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ha.copy(e.center).add(Oc)),this.expandByPoint(Ha.copy(e.center).sub(Oc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ji=new F,Hc=new F,No=new F,Es=new F,Vc=new F,Uo=new F,Gc=new F,nh=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ji)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ji.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ji.copy(this.origin).addScaledVector(this.direction,t),ji.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Hc.copy(e).add(t).multiplyScalar(.5),No.copy(t).sub(e).normalize(),Es.copy(this.origin).sub(Hc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(No),o=Es.dot(this.direction),l=-Es.dot(No),c=Es.lengthSq(),u=Math.abs(1-a*a),h,f,d,g;if(u>0)if(h=a*l-o,f=a*o-l,g=r*u,h>=0)if(f>=-g)if(f<=g){let y=1/u;h*=y,f*=y,d=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Hc).addScaledVector(No,f),d}intersectSphere(e,t){ji.subVectors(e.center,this.origin);let i=ji.dot(this.direction),s=ji.dot(ji)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ji)!==null}intersectTriangle(e,t,i,s,r){Vc.subVectors(t,e),Uo.subVectors(i,e),Gc.crossVectors(Vc,Uo);let a=this.direction.dot(Gc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Es.subVectors(this.origin,e);let l=o*this.direction.dot(Uo.crossVectors(Es,Uo));if(l<0)return null;let c=o*this.direction.dot(Vc.cross(Es));if(c<0||l+c>a)return null;let u=-o*Es.dot(Gc);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bt=class n{constructor(e,t,i,s,r,a,o,l,c,u,h,f,d,g,y,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,h,f,d,g,y,m)}set(e,t,i,s,r,a,o,l,c,u,h,f,d,g,y,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Vr.setFromMatrixColumn(e,0).length(),r=1/Vr.setFromMatrixColumn(e,1).length(),a=1/Vr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=a*u,d=a*h,g=o*u,y=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+g*c,t[5]=f-y*c,t[9]=-o*l,t[2]=y-f*c,t[6]=g+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,g=c*u,y=c*h;t[0]=f+y*o,t[4]=g*o-d,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=d*o-g,t[6]=y+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,g=c*u,y=c*h;t[0]=f-y*o,t[4]=-a*h,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*u,t[9]=y-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*u,d=a*h,g=o*u,y=o*h;t[0]=l*u,t[4]=g*c-d,t[8]=f*c+y,t[1]=l*h,t[5]=y*c+f,t[9]=d*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,g=o*l,y=o*c;t[0]=l*u,t[4]=y-f*h,t[8]=g*h+d,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=d*h+g,t[10]=f-y*h}else if(e.order==="XZY"){let f=a*l,d=a*c,g=o*l,y=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+y,t[5]=a*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=o*u,t[10]=y*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Hm,e,Vm)}lookAt(e,t,i){let s=this.elements;return oi.subVectors(e,t),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),Ss.crossVectors(i,oi),Ss.lengthSq()===0&&(Math.abs(i.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),Ss.crossVectors(i,oi)),Ss.normalize(),Fo.crossVectors(oi,Ss),s[0]=Ss.x,s[4]=Fo.x,s[8]=oi.x,s[1]=Ss.y,s[5]=Fo.y,s[9]=oi.y,s[2]=Ss.z,s[6]=Fo.z,s[10]=oi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],d=i[13],g=i[2],y=i[6],m=i[10],p=i[14],_=i[3],v=i[7],x=i[11],A=i[15],S=s[0],C=s[4],I=s[8],w=s[12],b=s[1],T=s[5],z=s[9],N=s[13],O=s[2],X=s[6],G=s[10],ue=s[14],K=s[3],ye=s[7],k=s[11],D=s[15];return r[0]=a*S+o*b+l*O+c*K,r[4]=a*C+o*T+l*X+c*ye,r[8]=a*I+o*z+l*G+c*k,r[12]=a*w+o*N+l*ue+c*D,r[1]=u*S+h*b+f*O+d*K,r[5]=u*C+h*T+f*X+d*ye,r[9]=u*I+h*z+f*G+d*k,r[13]=u*w+h*N+f*ue+d*D,r[2]=g*S+y*b+m*O+p*K,r[6]=g*C+y*T+m*X+p*ye,r[10]=g*I+y*z+m*G+p*k,r[14]=g*w+y*N+m*ue+p*D,r[3]=_*S+v*b+x*O+A*K,r[7]=_*C+v*T+x*X+A*ye,r[11]=_*I+v*z+x*G+A*k,r[15]=_*w+v*N+x*ue+A*D,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],g=e[3],y=e[7],m=e[11],p=e[15];return g*(+r*l*h-s*c*h-r*o*f+i*c*f+s*o*d-i*l*d)+y*(+t*l*d-t*c*f+r*a*f-s*a*d+s*c*u-r*l*u)+m*(+t*c*h-t*o*d-r*a*h+i*a*d+r*o*u-i*c*u)+p*(-s*o*u-t*l*h+t*o*f+s*a*h-i*a*f+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],g=e[12],y=e[13],m=e[14],p=e[15],_=h*m*c-y*f*c+y*l*d-o*m*d-h*l*p+o*f*p,v=g*f*c-u*m*c-g*l*d+a*m*d+u*l*p-a*f*p,x=u*y*c-g*h*c+g*o*d-a*y*d-u*o*p+a*h*p,A=g*h*l-u*y*l-g*o*f+a*y*f+u*o*m-a*h*m,S=t*_+i*v+s*x+r*A;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/S;return e[0]=_*C,e[1]=(y*f*r-h*m*r-y*s*d+i*m*d+h*s*p-i*f*p)*C,e[2]=(o*m*r-y*l*r+y*s*c-i*m*c-o*s*p+i*l*p)*C,e[3]=(h*l*r-o*f*r-h*s*c+i*f*c+o*s*d-i*l*d)*C,e[4]=v*C,e[5]=(u*m*r-g*f*r+g*s*d-t*m*d-u*s*p+t*f*p)*C,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*p-t*l*p)*C,e[7]=(a*f*r-u*l*r+u*s*c-t*f*c-a*s*d+t*l*d)*C,e[8]=x*C,e[9]=(g*h*r-u*y*r-g*i*d+t*y*d+u*i*p-t*h*p)*C,e[10]=(a*y*r-g*o*r+g*i*c-t*y*c-a*i*p+t*o*p)*C,e[11]=(u*o*r-a*h*r-u*i*c+t*h*c+a*i*d-t*o*d)*C,e[12]=A*C,e[13]=(u*y*s-g*h*s+g*i*f-t*y*f-u*i*m+t*h*m)*C,e[14]=(g*o*s-a*y*s-g*i*l+t*y*l+a*i*m-t*o*m)*C,e[15]=(a*h*s-u*o*s+u*i*l-t*h*l-a*i*f+t*o*f)*C,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,f=r*c,d=r*u,g=r*h,y=a*u,m=a*h,p=o*h,_=l*c,v=l*u,x=l*h,A=i.x,S=i.y,C=i.z;return s[0]=(1-(y+p))*A,s[1]=(d+x)*A,s[2]=(g-v)*A,s[3]=0,s[4]=(d-x)*S,s[5]=(1-(f+p))*S,s[6]=(m+_)*S,s[7]=0,s[8]=(g+v)*C,s[9]=(m-_)*C,s[10]=(1-(f+y))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Vr.set(s[0],s[1],s[2]).length(),a=Vr.set(s[4],s[5],s[6]).length(),o=Vr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Mi.copy(this);let c=1/r,u=1/a,h=1/o;return Mi.elements[0]*=c,Mi.elements[1]*=c,Mi.elements[2]*=c,Mi.elements[4]*=u,Mi.elements[5]*=u,Mi.elements[6]*=u,Mi.elements[8]*=h,Mi.elements[9]*=h,Mi.elements[10]*=h,t.setFromRotationMatrix(Mi),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=as){let l=this.elements,c=2*r/(t-e),u=2*r/(i-s),h=(t+e)/(t-e),f=(i+s)/(i-s),d,g;if(o===as)d=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===dl)d=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=as){let l=this.elements,c=1/(t-e),u=1/(i-s),h=1/(a-r),f=(t+e)*c,d=(i+s)*u,g,y;if(o===as)g=(a+r)*h,y=-2*h;else if(o===dl)g=r*h,y=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=y,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Vr=new F,Mi=new bt,Hm=new F(0,0,0),Vm=new F(1,1,1),Ss=new F,Fo=new F,oi=new F,df=new bt,ff=new pn,Jn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Mn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Mn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Mn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Mn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Mn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Mn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return df.makeRotationFromQuaternion(e),this.setFromRotationMatrix(df,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ff.setFromEuler(this),this.setFromQuaternion(ff,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Jn.DEFAULT_ORDER="XYZ";var gl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Gm=0,pf=new F,Gr=new pn,Qi=new bt,Bo=new F,Va=new F,Wm=new F,qm=new pn,mf=new F(1,0,0),gf=new F(0,1,0),vf=new F(0,0,1),xf={type:"added"},Xm={type:"removed"},Wr={type:"childadded",child:null},Wc={type:"childremoved",child:null},Lt=class n extends Cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=os(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new F,t=new Jn,i=new pn,s=new F(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new bt},normalMatrix:{value:new yt}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gr.setFromAxisAngle(e,t),this.quaternion.multiply(Gr),this}rotateOnWorldAxis(e,t){return Gr.setFromAxisAngle(e,t),this.quaternion.premultiply(Gr),this}rotateX(e){return this.rotateOnAxis(mf,e)}rotateY(e){return this.rotateOnAxis(gf,e)}rotateZ(e){return this.rotateOnAxis(vf,e)}translateOnAxis(e,t){return pf.copy(e).applyQuaternion(this.quaternion),this.position.add(pf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(mf,e)}translateY(e){return this.translateOnAxis(gf,e)}translateZ(e){return this.translateOnAxis(vf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Bo.copy(e):Bo.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Va.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(Va,Bo,this.up):Qi.lookAt(Bo,Va,this.up),this.quaternion.setFromRotationMatrix(Qi),s&&(Qi.extractRotation(s.matrixWorld),Gr.setFromRotationMatrix(Qi),this.quaternion.premultiply(Gr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xf),Wr.child=e,this.dispatchEvent(Wr),Wr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Xm),Wc.child=e,this.dispatchEvent(Wc),Wc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xf),Wr.child=e,this.dispatchEvent(Wr),Wr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Va,e,Wm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Va,qm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Lt.DEFAULT_UP=new F(0,1,0);Lt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var bi=new F,es=new F,qc=new F,ts=new F,qr=new F,Xr=new F,yf=new F,Xc=new F,Yc=new F,Zc=new F,$c=new Wt,Kc=new Wt,Jc=new Wt,As=class n{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),bi.subVectors(e,t),s.cross(bi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){bi.subVectors(s,t),es.subVectors(i,t),qc.subVectors(e,t);let a=bi.dot(bi),o=bi.dot(es),l=bi.dot(qc),c=es.dot(es),u=es.dot(qc),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-o*u)*f,g=(a*u-o*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ts)===null?!1:ts.x>=0&&ts.y>=0&&ts.x+ts.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,ts)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ts.x),l.addScaledVector(a,ts.y),l.addScaledVector(o,ts.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return $c.setScalar(0),Kc.setScalar(0),Jc.setScalar(0),$c.fromBufferAttribute(e,t),Kc.fromBufferAttribute(e,i),Jc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector($c,r.x),a.addScaledVector(Kc,r.y),a.addScaledVector(Jc,r.z),a}static isFrontFacing(e,t,i,s){return bi.subVectors(i,t),es.subVectors(e,t),bi.cross(es).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bi.subVectors(this.c,this.b),es.subVectors(this.a,this.b),bi.cross(es).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;qr.subVectors(s,i),Xr.subVectors(r,i),Xc.subVectors(e,i);let l=qr.dot(Xc),c=Xr.dot(Xc);if(l<=0&&c<=0)return t.copy(i);Yc.subVectors(e,s);let u=qr.dot(Yc),h=Xr.dot(Yc);if(u>=0&&h<=u)return t.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(i).addScaledVector(qr,a);Zc.subVectors(e,r);let d=qr.dot(Zc),g=Xr.dot(Zc);if(g>=0&&d<=g)return t.copy(r);let y=d*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Xr,o);let m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return yf.subVectors(r,s),o=(h-u)/(h-u+(d-g)),t.copy(s).addScaledVector(yf,o);let p=1/(m+y+f);return a=y*p,o=f*p,t.copy(i).addScaledVector(qr,a).addScaledVector(Xr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},_p={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ws={h:0,s:0,l:0},ko={h:0,s:0,l:0};function jc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var qe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=fn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ct.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=Ct.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ct.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=Ct.workingColorSpace){if(e=Lm(e,1),t=Mn(t,0,1),i=Mn(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=jc(a,r,e+1/3),this.g=jc(a,r,e),this.b=jc(a,r,e-1/3)}return Ct.toWorkingColorSpace(this,s),this}setStyle(e,t=fn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=fn){let i=_p[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ls(e.r),this.g=ls(e.g),this.b=ls(e.b),this}copyLinearToSRGB(e){return this.r=aa(e.r),this.g=aa(e.g),this.b=aa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=fn){return Ct.fromWorkingColorSpace(Hn.copy(this),e),Math.round(Mn(Hn.r*255,0,255))*65536+Math.round(Mn(Hn.g*255,0,255))*256+Math.round(Mn(Hn.b*255,0,255))}getHexString(e=fn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ct.workingColorSpace){Ct.fromWorkingColorSpace(Hn.copy(this),t);let i=Hn.r,s=Hn.g,r=Hn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Ct.workingColorSpace){return Ct.fromWorkingColorSpace(Hn.copy(this),t),e.r=Hn.r,e.g=Hn.g,e.b=Hn.b,e}getStyle(e=fn){Ct.fromWorkingColorSpace(Hn.copy(this),e);let t=Hn.r,i=Hn.g,s=Hn.b;return e!==fn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ws),this.setHSL(ws.h+e,ws.s+t,ws.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ws),e.getHSL(ko);let i=Nc(ws.h,ko.h,t),s=Nc(ws.s,ko.s,t),r=Nc(ws.l,ko.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Hn=new qe;qe.NAMES=_p;var Ym=0,Ps=class extends Cs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=os(),this.name="",this.blending=sa,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fu,this.blendDst=to,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=la,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fr,this.stencilZFail=Fr,this.stencilZPass=Fr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==sa&&(i.blending=this.blending),this.side!==Bi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==fu&&(i.blendSrc=this.blendSrc),this.blendDst!==to&&(i.blendDst=this.blendDst),this.blendEquation!==ss&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==la&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Fr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Fr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},qt=class extends Ps{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=ap,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},rs=Zm();function Zm(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,s[l]=24,s[l|256]=24):(i[l]=31744,i[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function $m(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=Mn(n,-65504,65504),rs.floatView[0]=n;let e=rs.uint32View[0],t=e>>23&511;return rs.baseTable[t]+((e&8388607)>>rs.shiftTable[t])}function Km(n){let e=n>>10;return rs.uint32View[0]=rs.mantissaTable[rs.offsetTable[e]+(n&1023)]+rs.exponentTable[e],rs.floatView[0]}var Mp={toHalfFloat:$m,fromHalfFloat:Km},dn=new F,Oo=new xe,rn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ju,this.updateRanges=[],this.gpuType=Kn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Oo.fromBufferAttribute(this,t),Oo.applyMatrix3(e),this.setXY(t,Oo.x,Oo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix3(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix4(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.applyNormalMatrix(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.transformDirection(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=zi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Gt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=zi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=zi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=zi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=zi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),i=Gt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),i=Gt(i,this.array),s=Gt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),i=Gt(i,this.array),s=Gt(s,this.array),r=Gt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ju&&(e.usage=this.usage),e}};var vl=class extends rn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var xl=class extends rn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var lt=class extends rn{constructor(e,t,i){super(new Float32Array(e),t,i)}},Jm=0,fi=new bt,Qc=new Lt,Yr=new F,li=new Ei,Ga=new Ei,Rn=new F,Ht=class n extends Cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=os(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(yp(e)?xl:vl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new yt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return fi.makeRotationFromQuaternion(e),this.applyMatrix4(fi),this}rotateX(e){return fi.makeRotationX(e),this.applyMatrix4(fi),this}rotateY(e){return fi.makeRotationY(e),this.applyMatrix4(fi),this}rotateZ(e){return fi.makeRotationZ(e),this.applyMatrix4(fi),this}translate(e,t,i){return fi.makeTranslation(e,t,i),this.applyMatrix4(fi),this}scale(e,t,i){return fi.makeScale(e,t,i),this.applyMatrix4(fi),this}lookAt(e){return Qc.lookAt(e),Qc.updateMatrix(),this.applyMatrix4(Qc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yr).negate(),this.translate(Yr.x,Yr.y,Yr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new lt(i,3))}else{for(let i=0,s=t.count;i<s;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];li.setFromBufferAttribute(r),this.morphTargetsRelative?(Rn.addVectors(this.boundingBox.min,li.min),this.boundingBox.expandByPoint(Rn),Rn.addVectors(this.boundingBox.max,li.max),this.boundingBox.expandByPoint(Rn)):(this.boundingBox.expandByPoint(li.min),this.boundingBox.expandByPoint(li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let i=this.boundingSphere.center;if(li.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ga.setFromBufferAttribute(o),this.morphTargetsRelative?(Rn.addVectors(li.min,Ga.min),li.expandByPoint(Rn),Rn.addVectors(li.max,Ga.max),li.expandByPoint(Rn)):(li.expandByPoint(Ga.min),li.expandByPoint(Ga.max))}li.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Rn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Rn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Rn.fromBufferAttribute(o,c),l&&(Yr.fromBufferAttribute(e,c),Rn.add(Yr)),s=Math.max(s,i.distanceToSquared(Rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new rn(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let I=0;I<i.count;I++)o[I]=new F,l[I]=new F;let c=new F,u=new F,h=new F,f=new xe,d=new xe,g=new xe,y=new F,m=new F;function p(I,w,b){c.fromBufferAttribute(i,I),u.fromBufferAttribute(i,w),h.fromBufferAttribute(i,b),f.fromBufferAttribute(r,I),d.fromBufferAttribute(r,w),g.fromBufferAttribute(r,b),u.sub(c),h.sub(c),d.sub(f),g.sub(f);let T=1/(d.x*g.y-g.x*d.y);isFinite(T)&&(y.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(T),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(T),o[I].add(y),o[w].add(y),o[b].add(y),l[I].add(m),l[w].add(m),l[b].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let I=0,w=_.length;I<w;++I){let b=_[I],T=b.start,z=b.count;for(let N=T,O=T+z;N<O;N+=3)p(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let v=new F,x=new F,A=new F,S=new F;function C(I){A.fromBufferAttribute(s,I),S.copy(A);let w=o[I];v.copy(w),v.sub(A.multiplyScalar(A.dot(w))).normalize(),x.crossVectors(S,w);let T=x.dot(l[I])<0?-1:1;a.setXYZW(I,v.x,v.y,v.z,T)}for(let I=0,w=_.length;I<w;++I){let b=_[I],T=b.start,z=b.count;for(let N=T,O=T+z;N<O;N+=3)C(e.getX(N+0)),C(e.getX(N+1)),C(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new rn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,u=new F,h=new F;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),y=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Rn.fromBufferAttribute(e,t),Rn.normalize(),e.setXYZ(t,Rn.x,Rn.y,Rn.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u),d=0,g=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?d=l[y]*o.data.stride+o.offset:d=l[y]*u;for(let p=0;p<u;p++)f[g++]=c[d++]}return new rn(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},_f=new bt,tr=new nh,Ho=new cr,Mf=new F,Vo=new F,Go=new F,Wo=new F,eu=new F,qo=new F,bf=new F,Xo=new F,de=class extends Lt{constructor(e=new Ht,t=new qt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){qo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],h=r[l];u!==0&&(eu.fromBufferAttribute(h,e),a?qo.addScaledVector(eu,u):qo.addScaledVector(eu.sub(t),u))}t.add(qo)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ho.copy(i.boundingSphere),Ho.applyMatrix4(r),tr.copy(e.ray).recast(e.near),!(Ho.containsPoint(tr.origin)===!1&&(tr.intersectSphere(Ho,Mf)===null||tr.origin.distanceToSquared(Mf)>(e.far-e.near)**2))&&(_f.copy(r).invert(),tr.copy(e.ray).applyMatrix4(_f),!(i.boundingBox!==null&&tr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,tr)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=f.length;g<y;g++){let m=f[g],p=a[m.materialIndex],_=Math.max(m.start,d.start),v=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let x=_,A=v;x<A;x+=3){let S=o.getX(x),C=o.getX(x+1),I=o.getX(x+2);s=Yo(this,p,e,i,c,u,h,S,C,I),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(o.count,d.start+d.count);for(let m=g,p=y;m<p;m+=3){let _=o.getX(m),v=o.getX(m+1),x=o.getX(m+2);s=Yo(this,a,e,i,c,u,h,_,v,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=f.length;g<y;g++){let m=f[g],p=a[m.materialIndex],_=Math.max(m.start,d.start),v=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let x=_,A=v;x<A;x+=3){let S=x,C=x+1,I=x+2;s=Yo(this,p,e,i,c,u,h,S,C,I),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let m=g,p=y;m<p;m+=3){let _=m,v=m+1,x=m+2;s=Yo(this,a,e,i,c,u,h,_,v,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function jm(n,e,t,i,s,r,a,o){let l;if(e.side===Cn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Bi,o),l===null)return null;Xo.copy(o),Xo.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Xo);return c<t.near||c>t.far?null:{distance:c,point:Xo.clone(),object:n}}function Yo(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,Vo),n.getVertexPosition(l,Go),n.getVertexPosition(c,Wo);let u=jm(n,e,t,i,Vo,Go,Wo,bf);if(u){let h=new F;As.getBarycoord(bf,Vo,Go,Wo,h),s&&(u.uv=As.getInterpolatedAttribute(s,o,l,c,h,new xe)),r&&(u.uv1=As.getInterpolatedAttribute(r,o,l,c,h,new xe)),a&&(u.normal=As.getInterpolatedAttribute(a,o,l,c,h,new F),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new F,materialIndex:0};As.getNormal(Vo,Go,Wo,f.normal),u.face=f,u.barycoord=h}return u}var Dt=class n extends Ht{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(u,3)),this.setAttribute("uv",new lt(h,2));function g(y,m,p,_,v,x,A,S,C,I,w){let b=x/C,T=A/I,z=x/2,N=A/2,O=S/2,X=C+1,G=I+1,ue=0,K=0,ye=new F;for(let k=0;k<G;k++){let D=k*T-N;for(let ie=0;ie<X;ie++){let Ce=ie*b-z;ye[y]=Ce*_,ye[m]=D*v,ye[p]=O,c.push(ye.x,ye.y,ye.z),ye[y]=0,ye[m]=0,ye[p]=S>0?1:-1,u.push(ye.x,ye.y,ye.z),h.push(ie/C),h.push(1-k/I),ue+=1}}for(let k=0;k<I;k++)for(let D=0;D<C;D++){let ie=f+D+X*k,Ce=f+D+X*(k+1),$=f+(D+1)+X*(k+1),ee=f+(D+1)+X*k;l.push(ie,Ce,ee),l.push(Ce,$,ee),K+=6}o.addGroup(d,K,w),d+=K,f+=ue}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function fa(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Zn(n){let e={};for(let t=0;t<n.length;t++){let i=fa(n[t]);for(let s in i)e[s]=i[s]}return e}function Qm(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function bp(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ct.workingColorSpace}var eg={clone:fa,merge:Zn},tg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ng=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,jt=class extends Ps{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tg,this.fragmentShader=ng,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fa(e.uniforms),this.uniformsGroups=Qm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},yl=class extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=as}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ts=new F,Ef=new xe,Sf=new xe,$n=class extends yl{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ju*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(zc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ju*2*Math.atan(Math.tan(zc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ts.x,Ts.y).multiplyScalar(-e/Ts.z),Ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ts.x,Ts.y).multiplyScalar(-e/Ts.z)}getViewSize(e,t){return this.getViewBounds(e,Ef,Sf),t.subVectors(Sf,Ef)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(zc*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Zr=-90,$r=1,ih=class extends Lt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $n(Zr,$r,e,t);s.layers=this.layers,this.add(s);let r=new $n(Zr,$r,e,t);r.layers=this.layers,this.add(r);let a=new $n(Zr,$r,e,t);a.layers=this.layers,this.add(a);let o=new $n(Zr,$r,e,t);o.layers=this.layers,this.add(o);let l=new $n(Zr,$r,e,t);l.layers=this.layers,this.add(l);let c=new $n(Zr,$r,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===as)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===dl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},_l=class extends Vn{constructor(e,t,i,s,r,a,o,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:ca,super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},sh=class extends Fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new _l(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Un}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Dt(5,5,5),r=new jt({name:"CubemapFromEquirect",uniforms:fa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Cn,blending:Rs});r.uniforms.tEquirect.value=t;let a=new de(s,r),o=t.minFilter;return t.minFilter===Ui&&(t.minFilter=Un),new ih(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},tu=new F,ig=new F,sg=new yt,is=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=tu.subVectors(i,t).cross(ig.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(tu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||sg.getNormalMatrix(e),s=this.coplanarPoint(tu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},nr=new cr,Zo=new F,ur=class{constructor(e=new is,t=new is,i=new is,s=new is,r=new is,a=new is){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=as){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],u=s[5],h=s[6],f=s[7],d=s[8],g=s[9],y=s[10],m=s[11],p=s[12],_=s[13],v=s[14],x=s[15];if(i[0].setComponents(l-r,f-c,m-d,x-p).normalize(),i[1].setComponents(l+r,f+c,m+d,x+p).normalize(),i[2].setComponents(l+a,f+u,m+g,x+_).normalize(),i[3].setComponents(l-a,f-u,m-g,x-_).normalize(),i[4].setComponents(l-o,f-h,m-y,x-v).normalize(),t===as)i[5].setComponents(l+o,f+h,m+y,x+v).normalize();else if(t===dl)i[5].setComponents(o,h,y,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),nr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),nr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(nr)}intersectsSprite(e){return nr.center.set(0,0,0),nr.radius=.7071067811865476,nr.applyMatrix4(e.matrixWorld),this.intersectsSphere(nr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Zo.x=s.normal.x>0?e.max.x:e.min.x,Zo.y=s.normal.y>0?e.max.y:e.min.y,Zo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Zo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Ep(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function rg(n){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,h=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),o.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){let u=l.array,h=l.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){let g=h[f],y=h[d];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++f,h[f]=y)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){let y=h[d];n.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var hi=class n extends Ht{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,h=e/o,f=t/l,d=[],g=[],y=[],m=[];for(let p=0;p<u;p++){let _=p*f-a;for(let v=0;v<c;v++){let x=v*h-r;g.push(x,-_,0),y.push(0,0,1),m.push(v/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<o;_++){let v=_+c*p,x=_+c*(p+1),A=_+1+c*(p+1),S=_+1+c*p;d.push(v,x,S),d.push(x,A,S)}this.setIndex(d),this.setAttribute("position",new lt(g,3)),this.setAttribute("normal",new lt(y,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},ag=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,og=`#ifdef USE_ALPHAHASH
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
#endif`,lg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ug=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dg=`#ifdef USE_AOMAP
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
#endif`,fg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pg=`#ifdef USE_BATCHING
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
#endif`,mg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yg=`#ifdef USE_IRIDESCENCE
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
#endif`,_g=`#ifdef USE_BUMPMAP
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
#endif`,Mg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Eg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Tg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ag=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Rg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Cg=`#define PI 3.141592653589793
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
} // validated`,Pg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ig=`vec3 transformedNormal = objectNormal;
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
#endif`,Dg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ng=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ug="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bg=`#ifdef USE_ENVMAP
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
#endif`,kg=`#ifdef USE_ENVMAP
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
#endif`,Hg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vg=`#ifdef USE_ENVMAP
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
#endif`,Gg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yg=`#ifdef USE_GRADIENTMAP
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
}`,Zg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$g=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jg=`uniform bool receiveShadow;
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
#endif`,jg=`#ifdef USE_ENVMAP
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
#endif`,Qg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ev=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,nv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,iv=`PhysicalMaterial material;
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
#endif`,sv=`struct PhysicalMaterial {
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
}`,rv=`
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
#endif`,av=`#if defined( RE_IndirectDiffuse )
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
#endif`,ov=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mv=`#if defined( USE_POINTS_UV )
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
#endif`,gv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_v=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mv=`#ifdef USE_MORPHTARGETS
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
#endif`,bv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ev=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Av=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Rv=`#ifdef USE_NORMALMAP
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
#endif`,Cv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Iv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Nv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Uv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ov=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wv=`float getShadowMask() {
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
}`,qv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xv=`#ifdef USE_SKINNING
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
#endif`,Yv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zv=`#ifdef USE_SKINNING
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
#endif`,$v=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Kv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qv=`#ifdef USE_TRANSMISSION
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
#endif`,ex=`#ifdef USE_TRANSMISSION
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
#endif`,tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ax=`uniform sampler2D t2D;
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
}`,ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ux=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hx=`#include <common>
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
}`,dx=`#if DEPTH_PACKING == 3200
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
}`,fx=`#define DISTANCE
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
}`,px=`#define DISTANCE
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
}`,mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vx=`uniform float scale;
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
}`,xx=`uniform vec3 diffuse;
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
}`,yx=`#include <common>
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
}`,_x=`uniform vec3 diffuse;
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
}`,Mx=`#define LAMBERT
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
}`,bx=`#define LAMBERT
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
}`,Ex=`#define MATCAP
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
}`,Sx=`#define MATCAP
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
}`,wx=`#define NORMAL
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
}`,Tx=`#define NORMAL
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
}`,Ax=`#define PHONG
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
}`,Rx=`#define PHONG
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
}`,Cx=`#define STANDARD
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
}`,Px=`#define STANDARD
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
}`,Ix=`#define TOON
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
}`,Dx=`#define TOON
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
}`,Lx=`uniform float size;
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
}`,zx=`uniform vec3 diffuse;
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
}`,Nx=`#include <common>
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
}`,Ux=`uniform vec3 color;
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
}`,Fx=`uniform float rotation;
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
}`,Bx=`uniform vec3 diffuse;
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
}`,Mt={alphahash_fragment:ag,alphahash_pars_fragment:og,alphamap_fragment:lg,alphamap_pars_fragment:cg,alphatest_fragment:ug,alphatest_pars_fragment:hg,aomap_fragment:dg,aomap_pars_fragment:fg,batching_pars_vertex:pg,batching_vertex:mg,begin_vertex:gg,beginnormal_vertex:vg,bsdfs:xg,iridescence_fragment:yg,bumpmap_pars_fragment:_g,clipping_planes_fragment:Mg,clipping_planes_pars_fragment:bg,clipping_planes_pars_vertex:Eg,clipping_planes_vertex:Sg,color_fragment:wg,color_pars_fragment:Tg,color_pars_vertex:Ag,color_vertex:Rg,common:Cg,cube_uv_reflection_fragment:Pg,defaultnormal_vertex:Ig,displacementmap_pars_vertex:Dg,displacementmap_vertex:Lg,emissivemap_fragment:zg,emissivemap_pars_fragment:Ng,colorspace_fragment:Ug,colorspace_pars_fragment:Fg,envmap_fragment:Bg,envmap_common_pars_fragment:kg,envmap_pars_fragment:Og,envmap_pars_vertex:Hg,envmap_physical_pars_fragment:jg,envmap_vertex:Vg,fog_vertex:Gg,fog_pars_vertex:Wg,fog_fragment:qg,fog_pars_fragment:Xg,gradientmap_pars_fragment:Yg,lightmap_pars_fragment:Zg,lights_lambert_fragment:$g,lights_lambert_pars_fragment:Kg,lights_pars_begin:Jg,lights_toon_fragment:Qg,lights_toon_pars_fragment:ev,lights_phong_fragment:tv,lights_phong_pars_fragment:nv,lights_physical_fragment:iv,lights_physical_pars_fragment:sv,lights_fragment_begin:rv,lights_fragment_maps:av,lights_fragment_end:ov,logdepthbuf_fragment:lv,logdepthbuf_pars_fragment:cv,logdepthbuf_pars_vertex:uv,logdepthbuf_vertex:hv,map_fragment:dv,map_pars_fragment:fv,map_particle_fragment:pv,map_particle_pars_fragment:mv,metalnessmap_fragment:gv,metalnessmap_pars_fragment:vv,morphinstance_vertex:xv,morphcolor_vertex:yv,morphnormal_vertex:_v,morphtarget_pars_vertex:Mv,morphtarget_vertex:bv,normal_fragment_begin:Ev,normal_fragment_maps:Sv,normal_pars_fragment:wv,normal_pars_vertex:Tv,normal_vertex:Av,normalmap_pars_fragment:Rv,clearcoat_normal_fragment_begin:Cv,clearcoat_normal_fragment_maps:Pv,clearcoat_pars_fragment:Iv,iridescence_pars_fragment:Dv,opaque_fragment:Lv,packing:zv,premultiplied_alpha_fragment:Nv,project_vertex:Uv,dithering_fragment:Fv,dithering_pars_fragment:Bv,roughnessmap_fragment:kv,roughnessmap_pars_fragment:Ov,shadowmap_pars_fragment:Hv,shadowmap_pars_vertex:Vv,shadowmap_vertex:Gv,shadowmask_pars_fragment:Wv,skinbase_vertex:qv,skinning_pars_vertex:Xv,skinning_vertex:Yv,skinnormal_vertex:Zv,specularmap_fragment:$v,specularmap_pars_fragment:Kv,tonemapping_fragment:Jv,tonemapping_pars_fragment:jv,transmission_fragment:Qv,transmission_pars_fragment:ex,uv_pars_fragment:tx,uv_pars_vertex:nx,uv_vertex:ix,worldpos_vertex:sx,background_vert:rx,background_frag:ax,backgroundCube_vert:ox,backgroundCube_frag:lx,cube_vert:cx,cube_frag:ux,depth_vert:hx,depth_frag:dx,distanceRGBA_vert:fx,distanceRGBA_frag:px,equirect_vert:mx,equirect_frag:gx,linedashed_vert:vx,linedashed_frag:xx,meshbasic_vert:yx,meshbasic_frag:_x,meshlambert_vert:Mx,meshlambert_frag:bx,meshmatcap_vert:Ex,meshmatcap_frag:Sx,meshnormal_vert:wx,meshnormal_frag:Tx,meshphong_vert:Ax,meshphong_frag:Rx,meshphysical_vert:Cx,meshphysical_frag:Px,meshtoon_vert:Ix,meshtoon_frag:Dx,points_vert:Lx,points_frag:zx,shadow_vert:Nx,shadow_frag:Ux,sprite_vert:Fx,sprite_frag:Bx},Le={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new yt}},envmap:{envMap:{value:null},envMapRotation:{value:new yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new yt},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0},uvTransform:{value:new yt}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}}},Di={basic:{uniforms:Zn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:Mt.meshbasic_vert,fragmentShader:Mt.meshbasic_frag},lambert:{uniforms:Zn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new qe(0)}}]),vertexShader:Mt.meshlambert_vert,fragmentShader:Mt.meshlambert_frag},phong:{uniforms:Zn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:Mt.meshphong_vert,fragmentShader:Mt.meshphong_frag},standard:{uniforms:Zn([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag},toon:{uniforms:Zn([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new qe(0)}}]),vertexShader:Mt.meshtoon_vert,fragmentShader:Mt.meshtoon_frag},matcap:{uniforms:Zn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:Mt.meshmatcap_vert,fragmentShader:Mt.meshmatcap_frag},points:{uniforms:Zn([Le.points,Le.fog]),vertexShader:Mt.points_vert,fragmentShader:Mt.points_frag},dashed:{uniforms:Zn([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Mt.linedashed_vert,fragmentShader:Mt.linedashed_frag},depth:{uniforms:Zn([Le.common,Le.displacementmap]),vertexShader:Mt.depth_vert,fragmentShader:Mt.depth_frag},normal:{uniforms:Zn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:Mt.meshnormal_vert,fragmentShader:Mt.meshnormal_frag},sprite:{uniforms:Zn([Le.sprite,Le.fog]),vertexShader:Mt.sprite_vert,fragmentShader:Mt.sprite_frag},background:{uniforms:{uvTransform:{value:new yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Mt.background_vert,fragmentShader:Mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new yt}},vertexShader:Mt.backgroundCube_vert,fragmentShader:Mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Mt.cube_vert,fragmentShader:Mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Mt.equirect_vert,fragmentShader:Mt.equirect_frag},distanceRGBA:{uniforms:Zn([Le.common,Le.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Mt.distanceRGBA_vert,fragmentShader:Mt.distanceRGBA_frag},shadow:{uniforms:Zn([Le.lights,Le.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:Mt.shadow_vert,fragmentShader:Mt.shadow_frag}};Di.physical={uniforms:Zn([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new yt},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new yt},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new yt},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new yt},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new yt},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new yt}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag};var $o={r:0,b:0,g:0},ir=new Jn,kx=new bt;function Ox(n,e,t,i,s,r,a){let o=new qe(0),l=r===!0?0:1,c,u,h=null,f=0,d=null;function g(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?t:e).get(v)),v}function y(_){let v=!1,x=g(_);x===null?p(o,l):x&&x.isColor&&(p(x,1),v=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(_,v){let x=g(v);x&&(x.isCubeTexture||x.mapping===Ul)?(u===void 0&&(u=new de(new Dt(1,1,1),new jt({name:"BackgroundCubeMaterial",uniforms:fa(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,S,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),ir.copy(v.backgroundRotation),ir.x*=-1,ir.y*=-1,ir.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ir.y*=-1,ir.z*=-1),u.material.uniforms.envMap.value=x,u.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(kx.makeRotationFromEuler(ir)),u.material.toneMapped=Ct.getTransfer(x.colorSpace)!==Vt,(h!==x||f!==x.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,h=x,f=x.version,d=n.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new de(new hi(2,2),new jt({name:"BackgroundMaterial",uniforms:fa(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Ct.getTransfer(x.colorSpace)!==Vt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,d=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,v){_.getRGB($o,bp(n)),i.buffers.color.setClear($o.r,$o.g,$o.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(_,v=1){o.set(_),l=v,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(o,l)},render:y,addToRenderList:m}}function Hx(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(b,T,z,N,O){let X=!1,G=h(N,z,T);r!==G&&(r=G,c(r.object)),X=d(b,N,z,O),X&&g(b,N,z,O),O!==null&&e.update(O,n.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,x(b,T,z,N),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return n.createVertexArray()}function c(b){return n.bindVertexArray(b)}function u(b){return n.deleteVertexArray(b)}function h(b,T,z){let N=z.wireframe===!0,O=i[b.id];O===void 0&&(O={},i[b.id]=O);let X=O[T.id];X===void 0&&(X={},O[T.id]=X);let G=X[N];return G===void 0&&(G=f(l()),X[N]=G),G}function f(b){let T=[],z=[],N=[];for(let O=0;O<t;O++)T[O]=0,z[O]=0,N[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:z,attributeDivisors:N,object:b,attributes:{},index:null}}function d(b,T,z,N){let O=r.attributes,X=T.attributes,G=0,ue=z.getAttributes();for(let K in ue)if(ue[K].location>=0){let k=O[K],D=X[K];if(D===void 0&&(K==="instanceMatrix"&&b.instanceMatrix&&(D=b.instanceMatrix),K==="instanceColor"&&b.instanceColor&&(D=b.instanceColor)),k===void 0||k.attribute!==D||D&&k.data!==D.data)return!0;G++}return r.attributesNum!==G||r.index!==N}function g(b,T,z,N){let O={},X=T.attributes,G=0,ue=z.getAttributes();for(let K in ue)if(ue[K].location>=0){let k=X[K];k===void 0&&(K==="instanceMatrix"&&b.instanceMatrix&&(k=b.instanceMatrix),K==="instanceColor"&&b.instanceColor&&(k=b.instanceColor));let D={};D.attribute=k,k&&k.data&&(D.data=k.data),O[K]=D,G++}r.attributes=O,r.attributesNum=G,r.index=N}function y(){let b=r.newAttributes;for(let T=0,z=b.length;T<z;T++)b[T]=0}function m(b){p(b,0)}function p(b,T){let z=r.newAttributes,N=r.enabledAttributes,O=r.attributeDivisors;z[b]=1,N[b]===0&&(n.enableVertexAttribArray(b),N[b]=1),O[b]!==T&&(n.vertexAttribDivisor(b,T),O[b]=T)}function _(){let b=r.newAttributes,T=r.enabledAttributes;for(let z=0,N=T.length;z<N;z++)T[z]!==b[z]&&(n.disableVertexAttribArray(z),T[z]=0)}function v(b,T,z,N,O,X,G){G===!0?n.vertexAttribIPointer(b,T,z,O,X):n.vertexAttribPointer(b,T,z,N,O,X)}function x(b,T,z,N){y();let O=N.attributes,X=z.getAttributes(),G=T.defaultAttributeValues;for(let ue in X){let K=X[ue];if(K.location>=0){let ye=O[ue];if(ye===void 0&&(ue==="instanceMatrix"&&b.instanceMatrix&&(ye=b.instanceMatrix),ue==="instanceColor"&&b.instanceColor&&(ye=b.instanceColor)),ye!==void 0){let k=ye.normalized,D=ye.itemSize,ie=e.get(ye);if(ie===void 0)continue;let Ce=ie.buffer,$=ie.type,ee=ie.bytesPerElement,fe=$===n.INT||$===n.UNSIGNED_INT||ye.gpuType===Oh;if(ye.isInterleavedBufferAttribute){let te=ye.data,re=te.stride,ge=ye.offset;if(te.isInstancedInterleavedBuffer){for(let ve=0;ve<K.locationSize;ve++)p(K.location+ve,te.meshPerAttribute);b.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let ve=0;ve<K.locationSize;ve++)m(K.location+ve);n.bindBuffer(n.ARRAY_BUFFER,Ce);for(let ve=0;ve<K.locationSize;ve++)v(K.location+ve,D/K.locationSize,$,k,re*ee,(ge+D/K.locationSize*ve)*ee,fe)}else{if(ye.isInstancedBufferAttribute){for(let te=0;te<K.locationSize;te++)p(K.location+te,ye.meshPerAttribute);b.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let te=0;te<K.locationSize;te++)m(K.location+te);n.bindBuffer(n.ARRAY_BUFFER,Ce);for(let te=0;te<K.locationSize;te++)v(K.location+te,D/K.locationSize,$,k,D*ee,D/K.locationSize*te*ee,fe)}}else if(G!==void 0){let k=G[ue];if(k!==void 0)switch(k.length){case 2:n.vertexAttrib2fv(K.location,k);break;case 3:n.vertexAttrib3fv(K.location,k);break;case 4:n.vertexAttrib4fv(K.location,k);break;default:n.vertexAttrib1fv(K.location,k)}}}}_()}function A(){I();for(let b in i){let T=i[b];for(let z in T){let N=T[z];for(let O in N)u(N[O].object),delete N[O];delete T[z]}delete i[b]}}function S(b){if(i[b.id]===void 0)return;let T=i[b.id];for(let z in T){let N=T[z];for(let O in N)u(N[O].object),delete N[O];delete T[z]}delete i[b.id]}function C(b){for(let T in i){let z=i[T];if(z[b.id]===void 0)continue;let N=z[b.id];for(let O in N)u(N[O].object),delete N[O];delete z[b.id]}}function I(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:w,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfProgram:C,initAttributes:y,enableAttribute:m,disableUnusedAttributes:_}}function Vx(n,e,t){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function a(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),t.update(u,i,h))}function o(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];t.update(d,i,1)}function l(c,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)a(c[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,u,0,f,0,h);let g=0;for(let y=0;y<h;y++)g+=u[y]*f[y];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Gx(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==ci&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let I=C===Oi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==cs&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Kn&&!I)}function l(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:A,maxSamples:S}}function Wx(n){let e=this,t=null,i=0,s=!1,r=!1,a=new is,o=new yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||i!==0||s;return s=f,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,y=h.clipIntersection,m=h.clipShadows,p=n.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let _=r?0:i,v=_*4,x=p.clippingState||null;l.value=x,x=u(g,f,v,d);for(let A=0;A!==v;++A)x[A]=t[A];p.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,d,g){let y=h!==null?h.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let p=d+y*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,x=d;v!==y;++v,x+=4)a.copy(h[v]).applyMatrix4(_,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function qx(n){let e=new WeakMap;function t(a,o){return o===Mu?a.mapping=ca:o===bu&&(a.mapping=ua),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Mu||o===bu)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new sh(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var hr=class extends yl{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},na=4,wf=[.125,.215,.35,.446,.526,.582],ar=20,nu=new hr,Tf=new qe,iu=null,su=0,ru=0,au=!1,rr=(1+Math.sqrt(5))/2,Kr=1/rr,Af=[new F(-rr,Kr,0),new F(rr,Kr,0),new F(-Kr,0,rr),new F(Kr,0,rr),new F(0,rr,-Kr),new F(0,rr,Kr),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],pa=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){iu=this._renderer.getRenderTarget(),su=this._renderer.getActiveCubeFace(),ru=this._renderer.getActiveMipmapLevel(),au=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(iu,su,ru),this._renderer.xr.enabled=au,e.scissorTest=!1,Ko(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ca||e.mapping===ua?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),iu=this._renderer.getRenderTarget(),su=this._renderer.getActiveCubeFace(),ru=this._renderer.getActiveMipmapLevel(),au=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Un,minFilter:Un,generateMipmaps:!1,type:Oi,format:ci,colorSpace:ya,depthBuffer:!1},s=Rf(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Rf(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Xx(r)),this._blurMaterial=Yx(r,e,t)}return s}_compileMaterial(e){let t=new de(this._lodPlanes[0],e);this._renderer.compile(t,nu)}_sceneToCubeUV(e,t,i,s){let o=new $n(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(Tf),u.toneMapping=Fi,u.autoClear=!1;let d=new qt({name:"PMREM.Background",side:Cn,depthWrite:!1,depthTest:!1}),g=new de(new Dt,d),y=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,y=!0):(d.color.copy(Tf),y=!0);for(let p=0;p<6;p++){let _=p%3;_===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):_===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let v=this._cubeSize;Ko(s,_*v,p>2?v:0,v,v),u.setRenderTarget(s),y&&u.render(g,o),u.render(e,o)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===ca||e.mapping===ua;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Cf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new de(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Ko(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,nu)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Af[(s-r-1)%Af.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new de(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ar-1),y=r/g,m=isFinite(r)?1+Math.floor(u*y):ar;m>ar&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ar}`);let p=[],_=0;for(let C=0;C<ar;++C){let I=C/y,w=Math.exp(-I*I/2);p.push(w),C===0?_+=w:C<m&&(_+=2*w)}for(let C=0;C<p.length;C++)p[C]=p[C]/_;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-i;let x=this._sizeLods[s],A=3*x*(s>v-na?s-v+na:0),S=4*(this._cubeSize-x);Ko(t,A,S,3*x,2*x),l.setRenderTarget(t),l.render(h,nu)}};function Xx(n){let e=[],t=[],i=[],s=n,r=n-na+1+wf.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>n-na?l=wf[a-n+na-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,y=3,m=2,p=1,_=new Float32Array(y*g*d),v=new Float32Array(m*g*d),x=new Float32Array(p*g*d);for(let S=0;S<d;S++){let C=S%3*2/3-1,I=S>2?0:-1,w=[C,I,0,C+2/3,I,0,C+2/3,I+1,0,C,I,0,C+2/3,I+1,0,C,I+1,0];_.set(w,y*g*S),v.set(f,m*g*S);let b=[S,S,S,S,S,S];x.set(b,p*g*S)}let A=new Ht;A.setAttribute("position",new rn(_,y)),A.setAttribute("uv",new rn(v,m)),A.setAttribute("faceIndex",new rn(x,p)),e.push(A),s>na&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Rf(n,e,t){let i=new Fn(n,e,t);return i.texture.mapping=Ul,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ko(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Yx(n,e,t){let i=new Float32Array(ar),s=new F(0,1,0);return new jt({name:"SphericalGaussianBlur",defines:{n:ar,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Xh(),fragmentShader:`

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
		`,blending:Rs,depthTest:!1,depthWrite:!1})}function Cf(){return new jt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xh(),fragmentShader:`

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
		`,blending:Rs,depthTest:!1,depthWrite:!1})}function Pf(){return new jt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Rs,depthTest:!1,depthWrite:!1})}function Xh(){return`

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
	`}function Zx(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===Mu||l===bu,u=l===ca||l===ua;if(c||u){let h=e.get(o),f=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new pa(n)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let d=o.image;return c&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new pa(n)),h=c?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function $x(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&$a("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Kx(n,e,t,i){let s={},r=new WeakMap;function a(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let y=f.morphAttributes[g];for(let m=0,p=y.length;m<p;m++)e.remove(y[m])}f.removeEventListener("dispose",a),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(h,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(h){let f=h.attributes;for(let g in f)e.update(f[g],n.ARRAY_BUFFER);let d=h.morphAttributes;for(let g in d){let y=d[g];for(let m=0,p=y.length;m<p;m++)e.update(y[m],n.ARRAY_BUFFER)}}function c(h){let f=[],d=h.index,g=h.attributes.position,y=0;if(d!==null){let _=d.array;y=d.version;for(let v=0,x=_.length;v<x;v+=3){let A=_[v+0],S=_[v+1],C=_[v+2];f.push(A,S,S,C,C,A)}}else if(g!==void 0){let _=g.array;y=g.version;for(let v=0,x=_.length/3-1;v<x;v+=3){let A=v+0,S=v+1,C=v+2;f.push(A,S,S,C,C,A)}}else return;let m=new(yp(f)?xl:vl)(f,1);m.version=y;let p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function Jx(n,e,t){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*a),t.update(d,i,1)}function c(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,f*a,g),t.update(d,i,g))}function u(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,i,1)}function h(f,d,g,y){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/a,d[p],y[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,y,0,g);let p=0;for(let _=0;_<g;_++)p+=d[_]*y[_];t.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function jx(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Qx(n,e,t){let i=new WeakMap,s=new Wt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(o);if(f===void 0||f.count!==h){let w=function(){C.dispose(),i.delete(o),o.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],v=0;d===!0&&(v=1),g===!0&&(v=2),y===!0&&(v=3);let x=o.attributes.position.count*v,A=1;x>e.maxTextureSize&&(A=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let S=new Float32Array(x*A*4*h),C=new ml(S,x,A,h);C.type=Kn,C.needsUpdate=!0;let I=v*4;for(let b=0;b<h;b++){let T=m[b],z=p[b],N=_[b],O=x*A*4*b;for(let X=0;X<T.count;X++){let G=X*I;d===!0&&(s.fromBufferAttribute(T,X),S[O+G+0]=s.x,S[O+G+1]=s.y,S[O+G+2]=s.z,S[O+G+3]=0),g===!0&&(s.fromBufferAttribute(z,X),S[O+G+4]=s.x,S[O+G+5]=s.y,S[O+G+6]=s.z,S[O+G+7]=0),y===!0&&(s.fromBufferAttribute(N,X),S[O+G+8]=s.x,S[O+G+9]=s.y,S[O+G+10]=s.z,S[O+G+11]=N.itemSize===4?s.w:1)}}f={count:h,texture:C,size:new xe(x,A)},i.set(o,f),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function e1(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var Ml=class extends Vn{constructor(e,t,i,s,r,a,o,l,c,u=ra){if(u!==ra&&u!==da)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===ra&&(i=lr),i===void 0&&u===da&&(i=ha),super(null,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Pn,this.minFilter=l!==void 0?l:Pn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Sp=new Vn,If=new Ml(1,1),wp=new ml,Tp=new th,Ap=new _l,Df=[],Lf=[],zf=new Float32Array(16),Nf=new Float32Array(9),Uf=new Float32Array(4);function Ma(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Df[s];if(r===void 0&&(r=new Float32Array(s),Df[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function bn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function En(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Bl(n,e){let t=Lf[e];t===void 0&&(t=new Int32Array(e),Lf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function t1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function n1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;n.uniform2fv(this.addr,e),En(t,e)}}function i1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(bn(t,e))return;n.uniform3fv(this.addr,e),En(t,e)}}function s1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;n.uniform4fv(this.addr,e),En(t,e)}}function r1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(bn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),En(t,e)}else{if(bn(t,i))return;Uf.set(i),n.uniformMatrix2fv(this.addr,!1,Uf),En(t,i)}}function a1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(bn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),En(t,e)}else{if(bn(t,i))return;Nf.set(i),n.uniformMatrix3fv(this.addr,!1,Nf),En(t,i)}}function o1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(bn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),En(t,e)}else{if(bn(t,i))return;zf.set(i),n.uniformMatrix4fv(this.addr,!1,zf),En(t,i)}}function l1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function c1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;n.uniform2iv(this.addr,e),En(t,e)}}function u1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bn(t,e))return;n.uniform3iv(this.addr,e),En(t,e)}}function h1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;n.uniform4iv(this.addr,e),En(t,e)}}function d1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function f1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;n.uniform2uiv(this.addr,e),En(t,e)}}function p1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bn(t,e))return;n.uniform3uiv(this.addr,e),En(t,e)}}function m1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;n.uniform4uiv(this.addr,e),En(t,e)}}function g1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(If.compareFunction=xp,r=If):r=Sp,t.setTexture2D(e||r,s)}function v1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Tp,s)}function x1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Ap,s)}function y1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||wp,s)}function _1(n){switch(n){case 5126:return t1;case 35664:return n1;case 35665:return i1;case 35666:return s1;case 35674:return r1;case 35675:return a1;case 35676:return o1;case 5124:case 35670:return l1;case 35667:case 35671:return c1;case 35668:case 35672:return u1;case 35669:case 35673:return h1;case 5125:return d1;case 36294:return f1;case 36295:return p1;case 36296:return m1;case 35678:case 36198:case 36298:case 36306:case 35682:return g1;case 35679:case 36299:case 36307:return v1;case 35680:case 36300:case 36308:case 36293:return x1;case 36289:case 36303:case 36311:case 36292:return y1}}function M1(n,e){n.uniform1fv(this.addr,e)}function b1(n,e){let t=Ma(e,this.size,2);n.uniform2fv(this.addr,t)}function E1(n,e){let t=Ma(e,this.size,3);n.uniform3fv(this.addr,t)}function S1(n,e){let t=Ma(e,this.size,4);n.uniform4fv(this.addr,t)}function w1(n,e){let t=Ma(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function T1(n,e){let t=Ma(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function A1(n,e){let t=Ma(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function R1(n,e){n.uniform1iv(this.addr,e)}function C1(n,e){n.uniform2iv(this.addr,e)}function P1(n,e){n.uniform3iv(this.addr,e)}function I1(n,e){n.uniform4iv(this.addr,e)}function D1(n,e){n.uniform1uiv(this.addr,e)}function L1(n,e){n.uniform2uiv(this.addr,e)}function z1(n,e){n.uniform3uiv(this.addr,e)}function N1(n,e){n.uniform4uiv(this.addr,e)}function U1(n,e,t){let i=this.cache,s=e.length,r=Bl(t,s);bn(i,r)||(n.uniform1iv(this.addr,r),En(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Sp,r[a])}function F1(n,e,t){let i=this.cache,s=e.length,r=Bl(t,s);bn(i,r)||(n.uniform1iv(this.addr,r),En(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Tp,r[a])}function B1(n,e,t){let i=this.cache,s=e.length,r=Bl(t,s);bn(i,r)||(n.uniform1iv(this.addr,r),En(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Ap,r[a])}function k1(n,e,t){let i=this.cache,s=e.length,r=Bl(t,s);bn(i,r)||(n.uniform1iv(this.addr,r),En(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||wp,r[a])}function O1(n){switch(n){case 5126:return M1;case 35664:return b1;case 35665:return E1;case 35666:return S1;case 35674:return w1;case 35675:return T1;case 35676:return A1;case 5124:case 35670:return R1;case 35667:case 35671:return C1;case 35668:case 35672:return P1;case 35669:case 35673:return I1;case 5125:return D1;case 36294:return L1;case 36295:return z1;case 36296:return N1;case 35678:case 36198:case 36298:case 36306:case 35682:return U1;case 35679:case 36299:case 36307:return F1;case 35680:case 36300:case 36308:case 36293:return B1;case 36289:case 36303:case 36311:case 36292:return k1}}var rh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=_1(t.type)}},ah=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=O1(t.type)}},oh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},ou=/(\w+)(\])?(\[|\.)?/g;function Ff(n,e){n.seq.push(e),n.map[e.id]=e}function H1(n,e,t){let i=n.name,s=i.length;for(ou.lastIndex=0;;){let r=ou.exec(i),a=ou.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ff(t,c===void 0?new rh(o,n,e):new ah(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new oh(o),Ff(t,h)),t=h}}}var oa=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);H1(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Bf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var V1=37297,G1=0;function W1(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var kf=new yt;function q1(n){Ct._getMatrix(kf,Ct.workingColorSpace,n);let e=`mat3( ${kf.elements.map(t=>t.toFixed(4))} )`;switch(Ct.getTransfer(n)){case Fl:return[e,"LinearTransferOETF"];case Vt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Of(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+W1(n.getShaderSource(e),a)}else return s}function X1(n,e){let t=q1(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Y1(n,e){let t;switch(e){case mm:t="Linear";break;case gm:t="Reinhard";break;case vm:t="Cineon";break;case xm:t="ACESFilmic";break;case _m:t="AgX";break;case Mm:t="Neutral";break;case ym:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Jo=new F;function Z1(){Ct.getLuminanceCoefficients(Jo);let n=Jo.x.toFixed(4),e=Jo.y.toFixed(4),t=Jo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ka).join(`
`)}function K1(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function J1(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Ka(n){return n!==""}function Hf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Vf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var j1=/^[ \t]*#include +<([\w\d./]+)>/gm;function lh(n){return n.replace(j1,ey)}var Q1=new Map;function ey(n,e){let t=Mt[e];if(t===void 0){let i=Q1.get(e);if(i!==void 0)t=Mt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return lh(t)}var ty=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gf(n){return n.replace(ty,ny)}function ny(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wf(n){let e=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function iy(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===rp?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Fh?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ns&&(e="SHADOWMAP_TYPE_VSM"),e}function sy(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ca:case ua:e="ENVMAP_TYPE_CUBE";break;case Ul:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ry(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case ua:e="ENVMAP_MODE_REFRACTION";break}return e}function ay(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ap:e="ENVMAP_BLENDING_MULTIPLY";break;case fm:e="ENVMAP_BLENDING_MIX";break;case pm:e="ENVMAP_BLENDING_ADD";break}return e}function oy(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function ly(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=iy(t),c=sy(t),u=ry(t),h=ay(t),f=oy(t),d=$1(t),g=K1(r),y=s.createProgram(),m,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ka).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ka).join(`
`),p.length>0&&(p+=`
`)):(m=[Wf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ka).join(`
`),p=[Wf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fi?"#define TONE_MAPPING":"",t.toneMapping!==Fi?Mt.tonemapping_pars_fragment:"",t.toneMapping!==Fi?Y1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Mt.colorspace_pars_fragment,X1("linearToOutputTexel",t.outputColorSpace),Z1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ka).join(`
`)),a=lh(a),a=Hf(a,t),a=Vf(a,t),o=lh(o),o=Hf(o,t),o=Vf(o,t),a=Gf(a),o=Gf(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===sf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===sf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=_+m+a,x=_+p+o,A=Bf(s,s.VERTEX_SHADER,v),S=Bf(s,s.FRAGMENT_SHADER,x);s.attachShader(y,A),s.attachShader(y,S),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function C(T){if(n.debug.checkShaderErrors){let z=s.getProgramInfoLog(y).trim(),N=s.getShaderInfoLog(A).trim(),O=s.getShaderInfoLog(S).trim(),X=!0,G=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,y,A,S);else{let ue=Of(s,A,"vertex"),K=Of(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+z+`
`+ue+`
`+K)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(N===""||O==="")&&(G=!1);G&&(T.diagnostics={runnable:X,programLog:z,vertexShader:{log:N,prefix:m},fragmentShader:{log:O,prefix:p}})}s.deleteShader(A),s.deleteShader(S),I=new oa(s,y),w=J1(s,y)}let I;this.getUniforms=function(){return I===void 0&&C(this),I};let w;this.getAttributes=function(){return w===void 0&&C(this),w};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(y,V1)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=G1++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=A,this.fragmentShader=S,this}var cy=0,ch=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new uh(e),t.set(e,i)),i}},uh=class{constructor(e){this.id=cy++,this.code=e,this.usedTimes=0}};function uy(n,e,t,i,s,r,a){let o=new gl,l=new ch,c=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,b,T,z,N){let O=z.fog,X=N.geometry,G=w.isMeshStandardMaterial?z.environment:null,ue=(w.isMeshStandardMaterial?t:e).get(w.envMap||G),K=ue&&ue.mapping===Ul?ue.image.height:null,ye=g[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let k=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,D=k!==void 0?k.length:0,ie=0;X.morphAttributes.position!==void 0&&(ie=1),X.morphAttributes.normal!==void 0&&(ie=2),X.morphAttributes.color!==void 0&&(ie=3);let Ce,$,ee,fe;if(ye){let kt=Di[ye];Ce=kt.vertexShader,$=kt.fragmentShader}else Ce=w.vertexShader,$=w.fragmentShader,l.update(w),ee=l.getVertexShaderID(w),fe=l.getFragmentShaderID(w);let te=n.getRenderTarget(),re=n.state.buffers.depth.getReversed(),ge=N.isInstancedMesh===!0,ve=N.isBatchedMesh===!0,He=!!w.map,se=!!w.matcap,ae=!!ue,U=!!w.aoMap,Fe=!!w.lightMap,pe=!!w.bumpMap,Ne=!!w.normalMap,Re=!!w.displacementMap,at=!!w.emissiveMap,Ue=!!w.metalnessMap,L=!!w.roughnessMap,R=w.anisotropy>0,Z=w.clearcoat>0,le=w.dispersion>0,H=w.iridescence>0,W=w.sheen>0,ce=w.transmission>0,ne=R&&!!w.anisotropyMap,Me=Z&&!!w.clearcoatMap,Qe=Z&&!!w.clearcoatNormalMap,be=Z&&!!w.clearcoatRoughnessMap,Ie=H&&!!w.iridescenceMap,We=H&&!!w.iridescenceThicknessMap,tt=W&&!!w.sheenColorMap,ze=W&&!!w.sheenRoughnessMap,Ye=!!w.specularMap,Ve=!!w.specularColorMap,dt=!!w.specularIntensityMap,B=ce&&!!w.transmissionMap,Te=ce&&!!w.thicknessMap,Q=!!w.gradientMap,he=!!w.alphaMap,Be=w.alphaTest>0,ke=!!w.alphaHash,vt=!!w.extensions,ln=Fi;w.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(ln=n.toneMapping);let kn={shaderID:ye,shaderType:w.type,shaderName:w.name,vertexShader:Ce,fragmentShader:$,defines:w.defines,customVertexShaderID:ee,customFragmentShaderID:fe,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:ve,batchingColor:ve&&N._colorsTexture!==null,instancing:ge,instancingColor:ge&&N.instanceColor!==null,instancingMorph:ge&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:te===null?n.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:ya,alphaToCoverage:!!w.alphaToCoverage,map:He,matcap:se,envMap:ae,envMapMode:ae&&ue.mapping,envMapCubeUVHeight:K,aoMap:U,lightMap:Fe,bumpMap:pe,normalMap:Ne,displacementMap:f&&Re,emissiveMap:at,normalMapObjectSpace:Ne&&w.normalMapType===wm,normalMapTangentSpace:Ne&&w.normalMapType===vp,metalnessMap:Ue,roughnessMap:L,anisotropy:R,anisotropyMap:ne,clearcoat:Z,clearcoatMap:Me,clearcoatNormalMap:Qe,clearcoatRoughnessMap:be,dispersion:le,iridescence:H,iridescenceMap:Ie,iridescenceThicknessMap:We,sheen:W,sheenColorMap:tt,sheenRoughnessMap:ze,specularMap:Ye,specularColorMap:Ve,specularIntensityMap:dt,transmission:ce,transmissionMap:B,thicknessMap:Te,gradientMap:Q,opaque:w.transparent===!1&&w.blending===sa&&w.alphaToCoverage===!1,alphaMap:he,alphaTest:Be,alphaHash:ke,combine:w.combine,mapUv:He&&y(w.map.channel),aoMapUv:U&&y(w.aoMap.channel),lightMapUv:Fe&&y(w.lightMap.channel),bumpMapUv:pe&&y(w.bumpMap.channel),normalMapUv:Ne&&y(w.normalMap.channel),displacementMapUv:Re&&y(w.displacementMap.channel),emissiveMapUv:at&&y(w.emissiveMap.channel),metalnessMapUv:Ue&&y(w.metalnessMap.channel),roughnessMapUv:L&&y(w.roughnessMap.channel),anisotropyMapUv:ne&&y(w.anisotropyMap.channel),clearcoatMapUv:Me&&y(w.clearcoatMap.channel),clearcoatNormalMapUv:Qe&&y(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&y(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Ie&&y(w.iridescenceMap.channel),iridescenceThicknessMapUv:We&&y(w.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&y(w.sheenColorMap.channel),sheenRoughnessMapUv:ze&&y(w.sheenRoughnessMap.channel),specularMapUv:Ye&&y(w.specularMap.channel),specularColorMapUv:Ve&&y(w.specularColorMap.channel),specularIntensityMapUv:dt&&y(w.specularIntensityMap.channel),transmissionMapUv:B&&y(w.transmissionMap.channel),thicknessMapUv:Te&&y(w.thicknessMap.channel),alphaMapUv:he&&y(w.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Ne||R),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!X.attributes.uv&&(He||he),fog:!!O,useFog:w.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:re,skinning:N.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:D,morphTextureStride:ie,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:ln,decodeVideoTexture:He&&w.map.isVideoTexture===!0&&Ct.getTransfer(w.map.colorSpace)===Vt,decodeVideoTextureEmissive:at&&w.emissiveMap.isVideoTexture===!0&&Ct.getTransfer(w.emissiveMap.colorSpace)===Vt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ot,flipSided:w.side===Cn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:vt&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(vt&&w.extensions.multiDraw===!0||ve)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return kn.vertexUv1s=c.has(1),kn.vertexUv2s=c.has(2),kn.vertexUv3s=c.has(3),c.clear(),kn}function p(w){let b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(let T in w.defines)b.push(T),b.push(w.defines[T]);return w.isRawShaderMaterial===!1&&(_(b,w),v(b,w),b.push(n.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function _(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function v(w,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),w.push(o.mask)}function x(w){let b=g[w.type],T;if(b){let z=Di[b];T=eg.clone(z.uniforms)}else T=w.uniforms;return T}function A(w,b){let T;for(let z=0,N=u.length;z<N;z++){let O=u[z];if(O.cacheKey===b){T=O,++T.usedTimes;break}}return T===void 0&&(T=new ly(n,b,w,r),u.push(T)),T}function S(w){if(--w.usedTimes===0){let b=u.indexOf(w);u[b]=u[u.length-1],u.pop(),w.destroy()}}function C(w){l.remove(w)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:A,releaseProgram:S,releaseShaderCache:C,programs:u,dispose:I}}function hy(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function dy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function qf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Xf(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h,f,d,g,y,m){let p=n[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:y,group:m},n[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=y,p.group=m),e++,p}function o(h,f,d,g,y,m){let p=a(h,f,d,g,y,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(h,f,d,g,y,m){let p=a(h,f,d,g,y,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(h,f){t.length>1&&t.sort(h||dy),i.length>1&&i.sort(f||qf),s.length>1&&s.sort(f||qf)}function u(){for(let h=e,f=n.length;h<f;h++){let d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function fy(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Xf,n.set(i,[a])):s>=r.length?(a=new Xf,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function py(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new qe};break;case"SpotLight":t={position:new F,direction:new F,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function my(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var gy=0;function vy(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function xy(n){let e=new py,t=my(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);let s=new F,r=new bt,a=new bt;function o(c){let u=0,h=0,f=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let d=0,g=0,y=0,m=0,p=0,_=0,v=0,x=0,A=0,S=0,C=0;c.sort(vy);for(let w=0,b=c.length;w<b;w++){let T=c[w],z=T.color,N=T.intensity,O=T.distance,X=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)u+=z.r*N,h+=z.g*N,f+=z.b*N;else if(T.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(T.sh.coefficients[G],N);C++}else if(T.isDirectionalLight){let G=e.get(T);if(G.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let ue=T.shadow,K=t.get(T);K.shadowIntensity=ue.intensity,K.shadowBias=ue.bias,K.shadowNormalBias=ue.normalBias,K.shadowRadius=ue.radius,K.shadowMapSize=ue.mapSize,i.directionalShadow[d]=K,i.directionalShadowMap[d]=X,i.directionalShadowMatrix[d]=T.shadow.matrix,_++}i.directional[d]=G,d++}else if(T.isSpotLight){let G=e.get(T);G.position.setFromMatrixPosition(T.matrixWorld),G.color.copy(z).multiplyScalar(N),G.distance=O,G.coneCos=Math.cos(T.angle),G.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),G.decay=T.decay,i.spot[y]=G;let ue=T.shadow;if(T.map&&(i.spotLightMap[A]=T.map,A++,ue.updateMatrices(T),T.castShadow&&S++),i.spotLightMatrix[y]=ue.matrix,T.castShadow){let K=t.get(T);K.shadowIntensity=ue.intensity,K.shadowBias=ue.bias,K.shadowNormalBias=ue.normalBias,K.shadowRadius=ue.radius,K.shadowMapSize=ue.mapSize,i.spotShadow[y]=K,i.spotShadowMap[y]=X,x++}y++}else if(T.isRectAreaLight){let G=e.get(T);G.color.copy(z).multiplyScalar(N),G.halfWidth.set(T.width*.5,0,0),G.halfHeight.set(0,T.height*.5,0),i.rectArea[m]=G,m++}else if(T.isPointLight){let G=e.get(T);if(G.color.copy(T.color).multiplyScalar(T.intensity),G.distance=T.distance,G.decay=T.decay,T.castShadow){let ue=T.shadow,K=t.get(T);K.shadowIntensity=ue.intensity,K.shadowBias=ue.bias,K.shadowNormalBias=ue.normalBias,K.shadowRadius=ue.radius,K.shadowMapSize=ue.mapSize,K.shadowCameraNear=ue.camera.near,K.shadowCameraFar=ue.camera.far,i.pointShadow[g]=K,i.pointShadowMap[g]=X,i.pointShadowMatrix[g]=T.shadow.matrix,v++}i.point[g]=G,g++}else if(T.isHemisphereLight){let G=e.get(T);G.skyColor.copy(T.color).multiplyScalar(N),G.groundColor.copy(T.groundColor).multiplyScalar(N),i.hemi[p]=G,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Le.LTC_FLOAT_1,i.rectAreaLTC2=Le.LTC_FLOAT_2):(i.rectAreaLTC1=Le.LTC_HALF_1,i.rectAreaLTC2=Le.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let I=i.hash;(I.directionalLength!==d||I.pointLength!==g||I.spotLength!==y||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==_||I.numPointShadows!==v||I.numSpotShadows!==x||I.numSpotMaps!==A||I.numLightProbes!==C)&&(i.directional.length=d,i.spot.length=y,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=x+A-S,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=C,I.directionalLength=d,I.pointLength=g,I.spotLength=y,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=_,I.numPointShadows=v,I.numSpotShadows=x,I.numSpotMaps=A,I.numLightProbes=C,i.version=gy++)}function l(c,u){let h=0,f=0,d=0,g=0,y=0,m=u.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){let v=c[p];if(v.isDirectionalLight){let x=i.directional[h];x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),h++}else if(v.isSpotLight){let x=i.spot[d];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(v.isRectAreaLight){let x=i.rectArea[g];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(v.isPointLight){let x=i.point[f];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let x=i.hemi[y];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(m),y++}}}return{setup:o,setupView:l,state:i}}function Yf(n){let e=new xy(n),t=[],i=[];function s(u){c.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function a(u){i.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function yy(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Yf(n),e.set(s,[o])):r>=a.length?(o=new Yf(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var hh=class extends Ps{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Em,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},dh=class extends Ps{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},_y=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,My=`uniform sampler2D shadow_pass;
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
}`;function by(n,e,t){let i=new ur,s=new xe,r=new xe,a=new Wt,o=new hh({depthPacking:Sm}),l=new dh,c={},u=t.maxTextureSize,h={[Bi]:Cn,[Cn]:Bi,[Ot]:Ot},f=new jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:_y,fragmentShader:My}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Ht;g.setAttribute("position",new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new de(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rp;let p=this.type;this.render=function(S,C,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let w=n.getRenderTarget(),b=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),z=n.state;z.setBlending(Rs),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let N=p!==ns&&this.type===ns,O=p===ns&&this.type!==ns;for(let X=0,G=S.length;X<G;X++){let ue=S[X],K=ue.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",ue,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let ye=K.getFrameExtents();if(s.multiply(ye),r.copy(K.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ye.x),s.x=r.x*ye.x,K.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ye.y),s.y=r.y*ye.y,K.mapSize.y=r.y)),K.map===null||N===!0||O===!0){let D=this.type!==ns?{minFilter:Pn,magFilter:Pn}:{};K.map!==null&&K.map.dispose(),K.map=new Fn(s.x,s.y,D),K.map.texture.name=ue.name+".shadowMap",K.camera.updateProjectionMatrix()}n.setRenderTarget(K.map),n.clear();let k=K.getViewportCount();for(let D=0;D<k;D++){let ie=K.getViewport(D);a.set(r.x*ie.x,r.y*ie.y,r.x*ie.z,r.y*ie.w),z.viewport(a),K.updateMatrices(ue,D),i=K.getFrustum(),x(C,I,K.camera,ue,this.type)}K.isPointLightShadow!==!0&&this.type===ns&&_(K,I),K.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(w,b,T)};function _(S,C){let I=e.update(y);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Fn(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(C,null,I,f,y,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(C,null,I,d,y,null)}function v(S,C,I,w){let b=null,T=I.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(T!==void 0)b=T;else if(b=I.isPointLight===!0?l:o,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let z=b.uuid,N=C.uuid,O=c[z];O===void 0&&(O={},c[z]=O);let X=O[N];X===void 0&&(X=b.clone(),O[N]=X,C.addEventListener("dispose",A)),b=X}if(b.visible=C.visible,b.wireframe=C.wireframe,w===ns?b.side=C.shadowSide!==null?C.shadowSide:C.side:b.side=C.shadowSide!==null?C.shadowSide:h[C.side],b.alphaMap=C.alphaMap,b.alphaTest=C.alphaTest,b.map=C.map,b.clipShadows=C.clipShadows,b.clippingPlanes=C.clippingPlanes,b.clipIntersection=C.clipIntersection,b.displacementMap=C.displacementMap,b.displacementScale=C.displacementScale,b.displacementBias=C.displacementBias,b.wireframeLinewidth=C.wireframeLinewidth,b.linewidth=C.linewidth,I.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let z=n.properties.get(b);z.light=I}return b}function x(S,C,I,w,b){if(S.visible===!1)return;if(S.layers.test(C.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&b===ns)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,S.matrixWorld);let N=e.update(S),O=S.material;if(Array.isArray(O)){let X=N.groups;for(let G=0,ue=X.length;G<ue;G++){let K=X[G],ye=O[K.materialIndex];if(ye&&ye.visible){let k=v(S,ye,w,b);S.onBeforeShadow(n,S,C,I,N,k,K),n.renderBufferDirect(I,null,N,k,S,K),S.onAfterShadow(n,S,C,I,N,k,K)}}}else if(O.visible){let X=v(S,O,w,b);S.onBeforeShadow(n,S,C,I,N,X,null),n.renderBufferDirect(I,null,N,X,S,null),S.onAfterShadow(n,S,C,I,N,X,null)}}let z=S.children;for(let N=0,O=z.length;N<O;N++)x(z[N],C,I,w,b)}function A(S){S.target.removeEventListener("dispose",A);for(let I in c){let w=c[I],b=S.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}var Ey={[pu]:mu,[gu]:yu,[vu]:_u,[la]:xu,[mu]:pu,[yu]:gu,[_u]:vu,[xu]:la};function Sy(n,e){function t(){let B=!1,Te=new Wt,Q=null,he=new Wt(0,0,0,0);return{setMask:function(Be){Q!==Be&&!B&&(n.colorMask(Be,Be,Be,Be),Q=Be)},setLocked:function(Be){B=Be},setClear:function(Be,ke,vt,ln,kn){kn===!0&&(Be*=ln,ke*=ln,vt*=ln),Te.set(Be,ke,vt,ln),he.equals(Te)===!1&&(n.clearColor(Be,ke,vt,ln),he.copy(Te))},reset:function(){B=!1,Q=null,he.set(-1,0,0,0)}}}function i(){let B=!1,Te=!1,Q=null,he=null,Be=null;return{setReversed:function(ke){if(Te!==ke){let vt=e.get("EXT_clip_control");Te?vt.clipControlEXT(vt.LOWER_LEFT_EXT,vt.ZERO_TO_ONE_EXT):vt.clipControlEXT(vt.LOWER_LEFT_EXT,vt.NEGATIVE_ONE_TO_ONE_EXT);let ln=Be;Be=null,this.setClear(ln)}Te=ke},getReversed:function(){return Te},setTest:function(ke){ke?te(n.DEPTH_TEST):re(n.DEPTH_TEST)},setMask:function(ke){Q!==ke&&!B&&(n.depthMask(ke),Q=ke)},setFunc:function(ke){if(Te&&(ke=Ey[ke]),he!==ke){switch(ke){case pu:n.depthFunc(n.NEVER);break;case mu:n.depthFunc(n.ALWAYS);break;case gu:n.depthFunc(n.LESS);break;case la:n.depthFunc(n.LEQUAL);break;case vu:n.depthFunc(n.EQUAL);break;case xu:n.depthFunc(n.GEQUAL);break;case yu:n.depthFunc(n.GREATER);break;case _u:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}he=ke}},setLocked:function(ke){B=ke},setClear:function(ke){Be!==ke&&(Te&&(ke=1-ke),n.clearDepth(ke),Be=ke)},reset:function(){B=!1,Q=null,he=null,Be=null,Te=!1}}}function s(){let B=!1,Te=null,Q=null,he=null,Be=null,ke=null,vt=null,ln=null,kn=null;return{setTest:function(kt){B||(kt?te(n.STENCIL_TEST):re(n.STENCIL_TEST))},setMask:function(kt){Te!==kt&&!B&&(n.stencilMask(kt),Te=kt)},setFunc:function(kt,xi,$i){(Q!==kt||he!==xi||Be!==$i)&&(n.stencilFunc(kt,xi,$i),Q=kt,he=xi,Be=$i)},setOp:function(kt,xi,$i){(ke!==kt||vt!==xi||ln!==$i)&&(n.stencilOp(kt,xi,$i),ke=kt,vt=xi,ln=$i)},setLocked:function(kt){B=kt},setClear:function(kt){kn!==kt&&(n.clearStencil(kt),kn=kt)},reset:function(){B=!1,Te=null,Q=null,he=null,Be=null,ke=null,vt=null,ln=null,kn=null}}}let r=new t,a=new i,o=new s,l=new WeakMap,c=new WeakMap,u={},h={},f=new WeakMap,d=[],g=null,y=!1,m=null,p=null,_=null,v=null,x=null,A=null,S=null,C=new qe(0,0,0),I=0,w=!1,b=null,T=null,z=null,N=null,O=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,ue=0,K=n.getParameter(n.VERSION);K.indexOf("WebGL")!==-1?(ue=parseFloat(/^WebGL (\d)/.exec(K)[1]),G=ue>=1):K.indexOf("OpenGL ES")!==-1&&(ue=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),G=ue>=2);let ye=null,k={},D=n.getParameter(n.SCISSOR_BOX),ie=n.getParameter(n.VIEWPORT),Ce=new Wt().fromArray(D),$=new Wt().fromArray(ie);function ee(B,Te,Q,he){let Be=new Uint8Array(4),ke=n.createTexture();n.bindTexture(B,ke),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let vt=0;vt<Q;vt++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(Te,0,n.RGBA,1,1,he,0,n.RGBA,n.UNSIGNED_BYTE,Be):n.texImage2D(Te+vt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Be);return ke}let fe={};fe[n.TEXTURE_2D]=ee(n.TEXTURE_2D,n.TEXTURE_2D,1),fe[n.TEXTURE_CUBE_MAP]=ee(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[n.TEXTURE_2D_ARRAY]=ee(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),fe[n.TEXTURE_3D]=ee(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),te(n.DEPTH_TEST),a.setFunc(la),pe(!1),Ne(Kd),te(n.CULL_FACE),U(Rs);function te(B){u[B]!==!0&&(n.enable(B),u[B]=!0)}function re(B){u[B]!==!1&&(n.disable(B),u[B]=!1)}function ge(B,Te){return h[B]!==Te?(n.bindFramebuffer(B,Te),h[B]=Te,B===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=Te),B===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=Te),!0):!1}function ve(B,Te){let Q=d,he=!1;if(B){Q=f.get(Te),Q===void 0&&(Q=[],f.set(Te,Q));let Be=B.textures;if(Q.length!==Be.length||Q[0]!==n.COLOR_ATTACHMENT0){for(let ke=0,vt=Be.length;ke<vt;ke++)Q[ke]=n.COLOR_ATTACHMENT0+ke;Q.length=Be.length,he=!0}}else Q[0]!==n.BACK&&(Q[0]=n.BACK,he=!0);he&&n.drawBuffers(Q)}function He(B){return g!==B?(n.useProgram(B),g=B,!0):!1}let se={[ss]:n.FUNC_ADD,[J0]:n.FUNC_SUBTRACT,[j0]:n.FUNC_REVERSE_SUBTRACT};se[Q0]=n.MIN,se[em]=n.MAX;let ae={[tm]:n.ZERO,[kh]:n.ONE,[nm]:n.SRC_COLOR,[fu]:n.SRC_ALPHA,[lm]:n.SRC_ALPHA_SATURATE,[am]:n.DST_COLOR,[sm]:n.DST_ALPHA,[im]:n.ONE_MINUS_SRC_COLOR,[to]:n.ONE_MINUS_SRC_ALPHA,[om]:n.ONE_MINUS_DST_COLOR,[rm]:n.ONE_MINUS_DST_ALPHA,[cm]:n.CONSTANT_COLOR,[um]:n.ONE_MINUS_CONSTANT_COLOR,[hm]:n.CONSTANT_ALPHA,[dm]:n.ONE_MINUS_CONSTANT_ALPHA};function U(B,Te,Q,he,Be,ke,vt,ln,kn,kt){if(B===Rs){y===!0&&(re(n.BLEND),y=!1);return}if(y===!1&&(te(n.BLEND),y=!0),B!==Bh){if(B!==m||kt!==w){if((p!==ss||x!==ss)&&(n.blendEquation(n.FUNC_ADD),p=ss,x=ss),kt)switch(B){case sa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ui:n.blendFunc(n.ONE,n.ONE);break;case Jd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case jd:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case sa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ui:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Jd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case jd:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}_=null,v=null,A=null,S=null,C.set(0,0,0),I=0,m=B,w=kt}return}Be=Be||Te,ke=ke||Q,vt=vt||he,(Te!==p||Be!==x)&&(n.blendEquationSeparate(se[Te],se[Be]),p=Te,x=Be),(Q!==_||he!==v||ke!==A||vt!==S)&&(n.blendFuncSeparate(ae[Q],ae[he],ae[ke],ae[vt]),_=Q,v=he,A=ke,S=vt),(ln.equals(C)===!1||kn!==I)&&(n.blendColor(ln.r,ln.g,ln.b,kn),C.copy(ln),I=kn),m=B,w=!1}function Fe(B,Te){B.side===Ot?re(n.CULL_FACE):te(n.CULL_FACE);let Q=B.side===Cn;Te&&(Q=!Q),pe(Q),B.blending===sa&&B.transparent===!1?U(Rs):U(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let he=B.stencilWrite;o.setTest(he),he&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),at(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?te(n.SAMPLE_ALPHA_TO_COVERAGE):re(n.SAMPLE_ALPHA_TO_COVERAGE)}function pe(B){b!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),b=B)}function Ne(B){B!==$0?(te(n.CULL_FACE),B!==T&&(B===Kd?n.cullFace(n.BACK):B===K0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):re(n.CULL_FACE),T=B}function Re(B){B!==z&&(G&&n.lineWidth(B),z=B)}function at(B,Te,Q){B?(te(n.POLYGON_OFFSET_FILL),(N!==Te||O!==Q)&&(n.polygonOffset(Te,Q),N=Te,O=Q)):re(n.POLYGON_OFFSET_FILL)}function Ue(B){B?te(n.SCISSOR_TEST):re(n.SCISSOR_TEST)}function L(B){B===void 0&&(B=n.TEXTURE0+X-1),ye!==B&&(n.activeTexture(B),ye=B)}function R(B,Te,Q){Q===void 0&&(ye===null?Q=n.TEXTURE0+X-1:Q=ye);let he=k[Q];he===void 0&&(he={type:void 0,texture:void 0},k[Q]=he),(he.type!==B||he.texture!==Te)&&(ye!==Q&&(n.activeTexture(Q),ye=Q),n.bindTexture(B,Te||fe[B]),he.type=B,he.texture=Te)}function Z(){let B=k[ye];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function le(){try{n.compressedTexImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function H(){try{n.compressedTexImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function W(){try{n.texSubImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ce(){try{n.texSubImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ne(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Me(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Qe(){try{n.texStorage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function be(){try{n.texStorage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ie(){try{n.texImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function We(){try{n.texImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function tt(B){Ce.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),Ce.copy(B))}function ze(B){$.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),$.copy(B))}function Ye(B,Te){let Q=c.get(Te);Q===void 0&&(Q=new WeakMap,c.set(Te,Q));let he=Q.get(B);he===void 0&&(he=n.getUniformBlockIndex(Te,B.name),Q.set(B,he))}function Ve(B,Te){let he=c.get(Te).get(B);l.get(Te)!==he&&(n.uniformBlockBinding(Te,he,B.__bindingPointIndex),l.set(Te,he))}function dt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},ye=null,k={},h={},f=new WeakMap,d=[],g=null,y=!1,m=null,p=null,_=null,v=null,x=null,A=null,S=null,C=new qe(0,0,0),I=0,w=!1,b=null,T=null,z=null,N=null,O=null,Ce.set(0,0,n.canvas.width,n.canvas.height),$.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:te,disable:re,bindFramebuffer:ge,drawBuffers:ve,useProgram:He,setBlending:U,setMaterial:Fe,setFlipSided:pe,setCullFace:Ne,setLineWidth:Re,setPolygonOffset:at,setScissorTest:Ue,activeTexture:L,bindTexture:R,unbindTexture:Z,compressedTexImage2D:le,compressedTexImage3D:H,texImage2D:Ie,texImage3D:We,updateUBOMapping:Ye,uniformBlockBinding:Ve,texStorage2D:Qe,texStorage3D:be,texSubImage2D:W,texSubImage3D:ce,compressedTexSubImage2D:ne,compressedTexSubImage3D:Me,scissor:tt,viewport:ze,reset:dt}}function Zf(n,e,t,i){let s=wy(i);switch(t){case hp:return n*e;case fp:return n*e;case pp:return n*e*2;case uo:return n*e/s.components*s.byteLength;case Gh:return n*e/s.components*s.byteLength;case mp:return n*e*2/s.components*s.byteLength;case Wh:return n*e*2/s.components*s.byteLength;case dp:return n*e*3/s.components*s.byteLength;case ci:return n*e*4/s.components*s.byteLength;case qh:return n*e*4/s.components*s.byteLength;case al:case ol:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ll:case cl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case wu:case Au:return Math.max(n,16)*Math.max(e,8)/4;case Su:case Tu:return Math.max(n,8)*Math.max(e,8)/2;case Ru:case Cu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Pu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Iu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Du:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Lu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case zu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Nu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Uu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Fu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Bu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ku:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ou:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Hu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Vu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Gu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Wu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ul:case qu:case Xu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case gp:case Yu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Zu:case $u:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function wy(n){switch(n){case cs:case lp:return{byteLength:1,components:1};case no:case cp:case Oi:return{byteLength:2,components:1};case Hh:case Vh:return{byteLength:2,components:4};case lr:case Oh:case Kn:return{byteLength:4,components:1};case up:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Ty(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new xe,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,R){return d?new OffscreenCanvas(L,R):fl("canvas")}function y(L,R,Z){let le=1,H=Ue(L);if((H.width>Z||H.height>Z)&&(le=Z/Math.max(H.width,H.height)),le<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let W=Math.floor(le*H.width),ce=Math.floor(le*H.height);h===void 0&&(h=g(W,ce));let ne=R?g(W,ce):h;return ne.width=W,ne.height=ce,ne.getContext("2d").drawImage(L,0,0,W,ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+H.width+"x"+H.height+") to ("+W+"x"+ce+")."),ne}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+H.width+"x"+H.height+")."),L;return L}function m(L){return L.generateMipmaps}function p(L){n.generateMipmap(L)}function _(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(L,R,Z,le,H=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let W=R;if(R===n.RED&&(Z===n.FLOAT&&(W=n.R32F),Z===n.HALF_FLOAT&&(W=n.R16F),Z===n.UNSIGNED_BYTE&&(W=n.R8)),R===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(W=n.R8UI),Z===n.UNSIGNED_SHORT&&(W=n.R16UI),Z===n.UNSIGNED_INT&&(W=n.R32UI),Z===n.BYTE&&(W=n.R8I),Z===n.SHORT&&(W=n.R16I),Z===n.INT&&(W=n.R32I)),R===n.RG&&(Z===n.FLOAT&&(W=n.RG32F),Z===n.HALF_FLOAT&&(W=n.RG16F),Z===n.UNSIGNED_BYTE&&(W=n.RG8)),R===n.RG_INTEGER&&(Z===n.UNSIGNED_BYTE&&(W=n.RG8UI),Z===n.UNSIGNED_SHORT&&(W=n.RG16UI),Z===n.UNSIGNED_INT&&(W=n.RG32UI),Z===n.BYTE&&(W=n.RG8I),Z===n.SHORT&&(W=n.RG16I),Z===n.INT&&(W=n.RG32I)),R===n.RGB_INTEGER&&(Z===n.UNSIGNED_BYTE&&(W=n.RGB8UI),Z===n.UNSIGNED_SHORT&&(W=n.RGB16UI),Z===n.UNSIGNED_INT&&(W=n.RGB32UI),Z===n.BYTE&&(W=n.RGB8I),Z===n.SHORT&&(W=n.RGB16I),Z===n.INT&&(W=n.RGB32I)),R===n.RGBA_INTEGER&&(Z===n.UNSIGNED_BYTE&&(W=n.RGBA8UI),Z===n.UNSIGNED_SHORT&&(W=n.RGBA16UI),Z===n.UNSIGNED_INT&&(W=n.RGBA32UI),Z===n.BYTE&&(W=n.RGBA8I),Z===n.SHORT&&(W=n.RGBA16I),Z===n.INT&&(W=n.RGBA32I)),R===n.RGB&&Z===n.UNSIGNED_INT_5_9_9_9_REV&&(W=n.RGB9_E5),R===n.RGBA){let ce=H?Fl:Ct.getTransfer(le);Z===n.FLOAT&&(W=n.RGBA32F),Z===n.HALF_FLOAT&&(W=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(W=ce===Vt?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT_4_4_4_4&&(W=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(W=n.RGB5_A1)}return(W===n.R16F||W===n.R32F||W===n.RG16F||W===n.RG32F||W===n.RGBA16F||W===n.RGBA32F)&&e.get("EXT_color_buffer_float"),W}function x(L,R){let Z;return L?R===null||R===lr||R===ha?Z=n.DEPTH24_STENCIL8:R===Kn?Z=n.DEPTH32F_STENCIL8:R===no&&(Z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===lr||R===ha?Z=n.DEPTH_COMPONENT24:R===Kn?Z=n.DEPTH_COMPONENT32F:R===no&&(Z=n.DEPTH_COMPONENT16),Z}function A(L,R){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==Pn&&L.minFilter!==Un?Math.log2(Math.max(R.width,R.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?R.mipmaps.length:1}function S(L){let R=L.target;R.removeEventListener("dispose",S),I(R),R.isVideoTexture&&u.delete(R)}function C(L){let R=L.target;R.removeEventListener("dispose",C),b(R)}function I(L){let R=i.get(L);if(R.__webglInit===void 0)return;let Z=L.source,le=f.get(Z);if(le){let H=le[R.__cacheKey];H.usedTimes--,H.usedTimes===0&&w(L),Object.keys(le).length===0&&f.delete(Z)}i.remove(L)}function w(L){let R=i.get(L);n.deleteTexture(R.__webglTexture);let Z=L.source,le=f.get(Z);delete le[R.__cacheKey],a.memory.textures--}function b(L){let R=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(R.__webglFramebuffer[le]))for(let H=0;H<R.__webglFramebuffer[le].length;H++)n.deleteFramebuffer(R.__webglFramebuffer[le][H]);else n.deleteFramebuffer(R.__webglFramebuffer[le]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[le])}else{if(Array.isArray(R.__webglFramebuffer))for(let le=0;le<R.__webglFramebuffer.length;le++)n.deleteFramebuffer(R.__webglFramebuffer[le]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let le=0;le<R.__webglColorRenderbuffer.length;le++)R.__webglColorRenderbuffer[le]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[le]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let Z=L.textures;for(let le=0,H=Z.length;le<H;le++){let W=i.get(Z[le]);W.__webglTexture&&(n.deleteTexture(W.__webglTexture),a.memory.textures--),i.remove(Z[le])}i.remove(L)}let T=0;function z(){T=0}function N(){let L=T;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),T+=1,L}function O(L){let R=[];return R.push(L.wrapS),R.push(L.wrapT),R.push(L.wrapR||0),R.push(L.magFilter),R.push(L.minFilter),R.push(L.anisotropy),R.push(L.internalFormat),R.push(L.format),R.push(L.type),R.push(L.generateMipmaps),R.push(L.premultiplyAlpha),R.push(L.flipY),R.push(L.unpackAlignment),R.push(L.colorSpace),R.join()}function X(L,R){let Z=i.get(L);if(L.isVideoTexture&&Re(L),L.isRenderTargetTexture===!1&&L.version>0&&Z.__version!==L.version){let le=L.image;if(le===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(Z,L,R);return}}t.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+R)}function G(L,R){let Z=i.get(L);if(L.version>0&&Z.__version!==L.version){$(Z,L,R);return}t.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+R)}function ue(L,R){let Z=i.get(L);if(L.version>0&&Z.__version!==L.version){$(Z,L,R);return}t.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+R)}function K(L,R){let Z=i.get(L);if(L.version>0&&Z.__version!==L.version){ee(Z,L,R);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+R)}let ye={[or]:n.REPEAT,[Ni]:n.CLAMP_TO_EDGE,[Eu]:n.MIRRORED_REPEAT},k={[Pn]:n.NEAREST,[bm]:n.NEAREST_MIPMAP_NEAREST,[Io]:n.NEAREST_MIPMAP_LINEAR,[Un]:n.LINEAR,[Dc]:n.LINEAR_MIPMAP_NEAREST,[Ui]:n.LINEAR_MIPMAP_LINEAR},D={[Tm]:n.NEVER,[Dm]:n.ALWAYS,[Am]:n.LESS,[xp]:n.LEQUAL,[Rm]:n.EQUAL,[Im]:n.GEQUAL,[Cm]:n.GREATER,[Pm]:n.NOTEQUAL};function ie(L,R){if(R.type===Kn&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===Un||R.magFilter===Dc||R.magFilter===Io||R.magFilter===Ui||R.minFilter===Un||R.minFilter===Dc||R.minFilter===Io||R.minFilter===Ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,ye[R.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,ye[R.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,ye[R.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,k[R.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,k[R.minFilter]),R.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,D[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Pn||R.minFilter!==Io&&R.minFilter!==Ui||R.type===Kn&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let Z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function Ce(L,R){let Z=!1;L.__webglInit===void 0&&(L.__webglInit=!0,R.addEventListener("dispose",S));let le=R.source,H=f.get(le);H===void 0&&(H={},f.set(le,H));let W=O(R);if(W!==L.__cacheKey){H[W]===void 0&&(H[W]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),H[W].usedTimes++;let ce=H[L.__cacheKey];ce!==void 0&&(H[L.__cacheKey].usedTimes--,ce.usedTimes===0&&w(R)),L.__cacheKey=W,L.__webglTexture=H[W].texture}return Z}function $(L,R,Z){let le=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(le=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(le=n.TEXTURE_3D);let H=Ce(L,R),W=R.source;t.bindTexture(le,L.__webglTexture,n.TEXTURE0+Z);let ce=i.get(W);if(W.version!==ce.__version||H===!0){t.activeTexture(n.TEXTURE0+Z);let ne=Ct.getPrimaries(Ct.workingColorSpace),Me=R.colorSpace===Li?null:Ct.getPrimaries(R.colorSpace),Qe=R.colorSpace===Li||ne===Me?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe);let be=y(R.image,!1,s.maxTextureSize);be=at(R,be);let Ie=r.convert(R.format,R.colorSpace),We=r.convert(R.type),tt=v(R.internalFormat,Ie,We,R.colorSpace,R.isVideoTexture);ie(le,R);let ze,Ye=R.mipmaps,Ve=R.isVideoTexture!==!0,dt=ce.__version===void 0||H===!0,B=W.dataReady,Te=A(R,be);if(R.isDepthTexture)tt=x(R.format===da,R.type),dt&&(Ve?t.texStorage2D(n.TEXTURE_2D,1,tt,be.width,be.height):t.texImage2D(n.TEXTURE_2D,0,tt,be.width,be.height,0,Ie,We,null));else if(R.isDataTexture)if(Ye.length>0){Ve&&dt&&t.texStorage2D(n.TEXTURE_2D,Te,tt,Ye[0].width,Ye[0].height);for(let Q=0,he=Ye.length;Q<he;Q++)ze=Ye[Q],Ve?B&&t.texSubImage2D(n.TEXTURE_2D,Q,0,0,ze.width,ze.height,Ie,We,ze.data):t.texImage2D(n.TEXTURE_2D,Q,tt,ze.width,ze.height,0,Ie,We,ze.data);R.generateMipmaps=!1}else Ve?(dt&&t.texStorage2D(n.TEXTURE_2D,Te,tt,be.width,be.height),B&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,be.width,be.height,Ie,We,be.data)):t.texImage2D(n.TEXTURE_2D,0,tt,be.width,be.height,0,Ie,We,be.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Ve&&dt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Te,tt,Ye[0].width,Ye[0].height,be.depth);for(let Q=0,he=Ye.length;Q<he;Q++)if(ze=Ye[Q],R.format!==ci)if(Ie!==null)if(Ve){if(B)if(R.layerUpdates.size>0){let Be=Zf(ze.width,ze.height,R.format,R.type);for(let ke of R.layerUpdates){let vt=ze.data.subarray(ke*Be/ze.data.BYTES_PER_ELEMENT,(ke+1)*Be/ze.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,ke,ze.width,ze.height,1,Ie,vt)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,ze.width,ze.height,be.depth,Ie,ze.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Q,tt,ze.width,ze.height,be.depth,0,ze.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ve?B&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,ze.width,ze.height,be.depth,Ie,We,ze.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Q,tt,ze.width,ze.height,be.depth,0,Ie,We,ze.data)}else{Ve&&dt&&t.texStorage2D(n.TEXTURE_2D,Te,tt,Ye[0].width,Ye[0].height);for(let Q=0,he=Ye.length;Q<he;Q++)ze=Ye[Q],R.format!==ci?Ie!==null?Ve?B&&t.compressedTexSubImage2D(n.TEXTURE_2D,Q,0,0,ze.width,ze.height,Ie,ze.data):t.compressedTexImage2D(n.TEXTURE_2D,Q,tt,ze.width,ze.height,0,ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ve?B&&t.texSubImage2D(n.TEXTURE_2D,Q,0,0,ze.width,ze.height,Ie,We,ze.data):t.texImage2D(n.TEXTURE_2D,Q,tt,ze.width,ze.height,0,Ie,We,ze.data)}else if(R.isDataArrayTexture)if(Ve){if(dt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Te,tt,be.width,be.height,be.depth),B)if(R.layerUpdates.size>0){let Q=Zf(be.width,be.height,R.format,R.type);for(let he of R.layerUpdates){let Be=be.data.subarray(he*Q/be.data.BYTES_PER_ELEMENT,(he+1)*Q/be.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,he,be.width,be.height,1,Ie,We,Be)}R.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,be.width,be.height,be.depth,Ie,We,be.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,tt,be.width,be.height,be.depth,0,Ie,We,be.data);else if(R.isData3DTexture)Ve?(dt&&t.texStorage3D(n.TEXTURE_3D,Te,tt,be.width,be.height,be.depth),B&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,be.width,be.height,be.depth,Ie,We,be.data)):t.texImage3D(n.TEXTURE_3D,0,tt,be.width,be.height,be.depth,0,Ie,We,be.data);else if(R.isFramebufferTexture){if(dt)if(Ve)t.texStorage2D(n.TEXTURE_2D,Te,tt,be.width,be.height);else{let Q=be.width,he=be.height;for(let Be=0;Be<Te;Be++)t.texImage2D(n.TEXTURE_2D,Be,tt,Q,he,0,Ie,We,null),Q>>=1,he>>=1}}else if(Ye.length>0){if(Ve&&dt){let Q=Ue(Ye[0]);t.texStorage2D(n.TEXTURE_2D,Te,tt,Q.width,Q.height)}for(let Q=0,he=Ye.length;Q<he;Q++)ze=Ye[Q],Ve?B&&t.texSubImage2D(n.TEXTURE_2D,Q,0,0,Ie,We,ze):t.texImage2D(n.TEXTURE_2D,Q,tt,Ie,We,ze);R.generateMipmaps=!1}else if(Ve){if(dt){let Q=Ue(be);t.texStorage2D(n.TEXTURE_2D,Te,tt,Q.width,Q.height)}B&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ie,We,be)}else t.texImage2D(n.TEXTURE_2D,0,tt,Ie,We,be);m(R)&&p(le),ce.__version=W.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function ee(L,R,Z){if(R.image.length!==6)return;let le=Ce(L,R),H=R.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+Z);let W=i.get(H);if(H.version!==W.__version||le===!0){t.activeTexture(n.TEXTURE0+Z);let ce=Ct.getPrimaries(Ct.workingColorSpace),ne=R.colorSpace===Li?null:Ct.getPrimaries(R.colorSpace),Me=R.colorSpace===Li||ce===ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let Qe=R.isCompressedTexture||R.image[0].isCompressedTexture,be=R.image[0]&&R.image[0].isDataTexture,Ie=[];for(let he=0;he<6;he++)!Qe&&!be?Ie[he]=y(R.image[he],!0,s.maxCubemapSize):Ie[he]=be?R.image[he].image:R.image[he],Ie[he]=at(R,Ie[he]);let We=Ie[0],tt=r.convert(R.format,R.colorSpace),ze=r.convert(R.type),Ye=v(R.internalFormat,tt,ze,R.colorSpace),Ve=R.isVideoTexture!==!0,dt=W.__version===void 0||le===!0,B=H.dataReady,Te=A(R,We);ie(n.TEXTURE_CUBE_MAP,R);let Q;if(Qe){Ve&&dt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Te,Ye,We.width,We.height);for(let he=0;he<6;he++){Q=Ie[he].mipmaps;for(let Be=0;Be<Q.length;Be++){let ke=Q[Be];R.format!==ci?tt!==null?Ve?B&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Be,0,0,ke.width,ke.height,tt,ke.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Be,Ye,ke.width,ke.height,0,ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ve?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Be,0,0,ke.width,ke.height,tt,ze,ke.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Be,Ye,ke.width,ke.height,0,tt,ze,ke.data)}}}else{if(Q=R.mipmaps,Ve&&dt){Q.length>0&&Te++;let he=Ue(Ie[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Te,Ye,he.width,he.height)}for(let he=0;he<6;he++)if(be){Ve?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Ie[he].width,Ie[he].height,tt,ze,Ie[he].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,Ye,Ie[he].width,Ie[he].height,0,tt,ze,Ie[he].data);for(let Be=0;Be<Q.length;Be++){let vt=Q[Be].image[he].image;Ve?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Be+1,0,0,vt.width,vt.height,tt,ze,vt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Be+1,Ye,vt.width,vt.height,0,tt,ze,vt.data)}}else{Ve?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,tt,ze,Ie[he]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,Ye,tt,ze,Ie[he]);for(let Be=0;Be<Q.length;Be++){let ke=Q[Be];Ve?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Be+1,0,0,tt,ze,ke.image[he]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Be+1,Ye,tt,ze,ke.image[he])}}}m(R)&&p(n.TEXTURE_CUBE_MAP),W.__version=H.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function fe(L,R,Z,le,H,W){let ce=r.convert(Z.format,Z.colorSpace),ne=r.convert(Z.type),Me=v(Z.internalFormat,ce,ne,Z.colorSpace),Qe=i.get(R),be=i.get(Z);if(be.__renderTarget=R,!Qe.__hasExternalTextures){let Ie=Math.max(1,R.width>>W),We=Math.max(1,R.height>>W);H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?t.texImage3D(H,W,Me,Ie,We,R.depth,0,ce,ne,null):t.texImage2D(H,W,Me,Ie,We,0,ce,ne,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),Ne(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,H,be.__webglTexture,0,pe(R)):(H===n.TEXTURE_2D||H>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&H<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,le,H,be.__webglTexture,W),t.bindFramebuffer(n.FRAMEBUFFER,null)}function te(L,R,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,L),R.depthBuffer){let le=R.depthTexture,H=le&&le.isDepthTexture?le.type:null,W=x(R.stencilBuffer,H),ce=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ne=pe(R);Ne(R)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ne,W,R.width,R.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,ne,W,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,W,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,L)}else{let le=R.textures;for(let H=0;H<le.length;H++){let W=le[H],ce=r.convert(W.format,W.colorSpace),ne=r.convert(W.type),Me=v(W.internalFormat,ce,ne,W.colorSpace),Qe=pe(R);Z&&Ne(R)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Qe,Me,R.width,R.height):Ne(R)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Qe,Me,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,Me,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function re(L,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let le=i.get(R.depthTexture);le.__renderTarget=R,(!le.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),X(R.depthTexture,0);let H=le.__webglTexture,W=pe(R);if(R.depthTexture.format===ra)Ne(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,H,0,W):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,H,0);else if(R.depthTexture.format===da)Ne(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,H,0,W):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,H,0);else throw new Error("Unknown depthTexture format")}function ge(L){let R=i.get(L),Z=L.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==L.depthTexture){let le=L.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),le){let H=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,le.removeEventListener("dispose",H)};le.addEventListener("dispose",H),R.__depthDisposeCallback=H}R.__boundDepthTexture=le}if(L.depthTexture&&!R.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");re(R.__webglFramebuffer,L)}else if(Z){R.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[le]),R.__webglDepthbuffer[le]===void 0)R.__webglDepthbuffer[le]=n.createRenderbuffer(),te(R.__webglDepthbuffer[le],L,!1);else{let H=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,W=R.__webglDepthbuffer[le];n.bindRenderbuffer(n.RENDERBUFFER,W),n.framebufferRenderbuffer(n.FRAMEBUFFER,H,n.RENDERBUFFER,W)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),te(R.__webglDepthbuffer,L,!1);else{let le=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,H=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,H),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,H)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ve(L,R,Z){let le=i.get(L);R!==void 0&&fe(le.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&ge(L)}function He(L){let R=L.texture,Z=i.get(L),le=i.get(R);L.addEventListener("dispose",C);let H=L.textures,W=L.isWebGLCubeRenderTarget===!0,ce=H.length>1;if(ce||(le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture()),le.__version=R.version,a.memory.textures++),W){Z.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(R.mipmaps&&R.mipmaps.length>0){Z.__webglFramebuffer[ne]=[];for(let Me=0;Me<R.mipmaps.length;Me++)Z.__webglFramebuffer[ne][Me]=n.createFramebuffer()}else Z.__webglFramebuffer[ne]=n.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){Z.__webglFramebuffer=[];for(let ne=0;ne<R.mipmaps.length;ne++)Z.__webglFramebuffer[ne]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(ce)for(let ne=0,Me=H.length;ne<Me;ne++){let Qe=i.get(H[ne]);Qe.__webglTexture===void 0&&(Qe.__webglTexture=n.createTexture(),a.memory.textures++)}if(L.samples>0&&Ne(L)===!1){Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let ne=0;ne<H.length;ne++){let Me=H[ne];Z.__webglColorRenderbuffer[ne]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[ne]);let Qe=r.convert(Me.format,Me.colorSpace),be=r.convert(Me.type),Ie=v(Me.internalFormat,Qe,be,Me.colorSpace,L.isXRRenderTarget===!0),We=pe(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,We,Ie,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ne,n.RENDERBUFFER,Z.__webglColorRenderbuffer[ne])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),te(Z.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(W){t.bindTexture(n.TEXTURE_CUBE_MAP,le.__webglTexture),ie(n.TEXTURE_CUBE_MAP,R);for(let ne=0;ne<6;ne++)if(R.mipmaps&&R.mipmaps.length>0)for(let Me=0;Me<R.mipmaps.length;Me++)fe(Z.__webglFramebuffer[ne][Me],L,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Me);else fe(Z.__webglFramebuffer[ne],L,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);m(R)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ce){for(let ne=0,Me=H.length;ne<Me;ne++){let Qe=H[ne],be=i.get(Qe);t.bindTexture(n.TEXTURE_2D,be.__webglTexture),ie(n.TEXTURE_2D,Qe),fe(Z.__webglFramebuffer,L,Qe,n.COLOR_ATTACHMENT0+ne,n.TEXTURE_2D,0),m(Qe)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let ne=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ne=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ne,le.__webglTexture),ie(ne,R),R.mipmaps&&R.mipmaps.length>0)for(let Me=0;Me<R.mipmaps.length;Me++)fe(Z.__webglFramebuffer[Me],L,R,n.COLOR_ATTACHMENT0,ne,Me);else fe(Z.__webglFramebuffer,L,R,n.COLOR_ATTACHMENT0,ne,0);m(R)&&p(ne),t.unbindTexture()}L.depthBuffer&&ge(L)}function se(L){let R=L.textures;for(let Z=0,le=R.length;Z<le;Z++){let H=R[Z];if(m(H)){let W=_(L),ce=i.get(H).__webglTexture;t.bindTexture(W,ce),p(W),t.unbindTexture()}}}let ae=[],U=[];function Fe(L){if(L.samples>0){if(Ne(L)===!1){let R=L.textures,Z=L.width,le=L.height,H=n.COLOR_BUFFER_BIT,W=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=i.get(L),ne=R.length>1;if(ne)for(let Me=0;Me<R.length;Me++)t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let Me=0;Me<R.length;Me++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(H|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(H|=n.STENCIL_BUFFER_BIT)),ne){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ce.__webglColorRenderbuffer[Me]);let Qe=i.get(R[Me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Qe,0)}n.blitFramebuffer(0,0,Z,le,0,0,Z,le,H,n.NEAREST),l===!0&&(ae.length=0,U.length=0,ae.push(n.COLOR_ATTACHMENT0+Me),L.depthBuffer&&L.resolveDepthBuffer===!1&&(ae.push(W),U.push(W),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,U)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ae))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ne)for(let Me=0;Me<R.length;Me++){t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,ce.__webglColorRenderbuffer[Me]);let Qe=i.get(R[Me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,Qe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let R=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function pe(L){return Math.min(s.maxSamples,L.samples)}function Ne(L){let R=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Re(L){let R=a.render.frame;u.get(L)!==R&&(u.set(L,R),L.update())}function at(L,R){let Z=L.colorSpace,le=L.format,H=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Z!==ya&&Z!==Li&&(Ct.getTransfer(Z)===Vt?(le!==ci||H!==cs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),R}function Ue(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=z,this.setTexture2D=X,this.setTexture2DArray=G,this.setTexture3D=ue,this.setTextureCube=K,this.rebindTextures=ve,this.setupRenderTarget=He,this.updateRenderTargetMipmap=se,this.updateMultisampleRenderTarget=Fe,this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=Ne}function Ay(n,e){function t(i,s=Li){let r,a=Ct.getTransfer(s);if(i===cs)return n.UNSIGNED_BYTE;if(i===Hh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Vh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===up)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===lp)return n.BYTE;if(i===cp)return n.SHORT;if(i===no)return n.UNSIGNED_SHORT;if(i===Oh)return n.INT;if(i===lr)return n.UNSIGNED_INT;if(i===Kn)return n.FLOAT;if(i===Oi)return n.HALF_FLOAT;if(i===hp)return n.ALPHA;if(i===dp)return n.RGB;if(i===ci)return n.RGBA;if(i===fp)return n.LUMINANCE;if(i===pp)return n.LUMINANCE_ALPHA;if(i===ra)return n.DEPTH_COMPONENT;if(i===da)return n.DEPTH_STENCIL;if(i===uo)return n.RED;if(i===Gh)return n.RED_INTEGER;if(i===mp)return n.RG;if(i===Wh)return n.RG_INTEGER;if(i===qh)return n.RGBA_INTEGER;if(i===al||i===ol||i===ll||i===cl)if(a===Vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===al)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ol)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ll)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===cl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===al)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ol)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ll)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===cl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Su||i===wu||i===Tu||i===Au)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Su)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===wu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Tu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Au)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ru||i===Cu||i===Pu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ru||i===Cu)return a===Vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Pu)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Iu||i===Du||i===Lu||i===zu||i===Nu||i===Uu||i===Fu||i===Bu||i===ku||i===Ou||i===Hu||i===Vu||i===Gu||i===Wu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Iu)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Du)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Lu)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===zu)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Nu)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Uu)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Fu)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Bu)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ku)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ou)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Hu)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Vu)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Gu)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Wu)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ul||i===qu||i===Xu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===ul)return a===Vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===qu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Xu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===gp||i===Yu||i===Zu||i===$u)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===ul)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Yu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Zu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===$u)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ha?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var fh=class extends $n{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},it=class extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ry={type:"move"},Ja=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new it,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new it,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new it,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,i),p=this._getHandJoint(c,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ry)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new it;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Cy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Py=`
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

}`,ph=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new Vn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new jt({vertexShader:Cy,fragmentShader:Py,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new de(new hi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mh=class extends Cs{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,g=null,y=new ph,m=t.getContextAttributes(),p=null,_=null,v=[],x=[],A=new xe,S=null,C=new $n;C.viewport=new Wt;let I=new $n;I.viewport=new Wt;let w=[C,I],b=new fh,T=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ee=v[$];return ee===void 0&&(ee=new Ja,v[$]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function($){let ee=v[$];return ee===void 0&&(ee=new Ja,v[$]=ee),ee.getGripSpace()},this.getHand=function($){let ee=v[$];return ee===void 0&&(ee=new Ja,v[$]=ee),ee.getHandSpace()};function N($){let ee=x.indexOf($.inputSource);if(ee===-1)return;let fe=v[ee];fe!==void 0&&(fe.update($.inputSource,$.frame,c||a),fe.dispatchEvent({type:$.type,data:$.inputSource}))}function O(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",X);for(let $=0;$<v.length;$++){let ee=x[$];ee!==null&&(x[$]=null,v[$].disconnect(ee))}T=null,z=null,y.reset(),e.setRenderTarget(p),d=null,f=null,h=null,s=null,_=null,Ce.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",O),s.addEventListener("inputsourceschange",X),m.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(A),s.renderState.layers===void 0){let ee={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ee),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Fn(d.framebufferWidth,d.framebufferHeight,{format:ci,type:cs,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ee=null,fe=null,te=null;m.depth&&(te=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=m.stencil?da:ra,fe=m.stencil?ha:lr);let re={colorFormat:t.RGBA8,depthFormat:te,scaleFactor:r};h=new XRWebGLBinding(s,t),f=h.createProjectionLayer(re),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new Fn(f.textureWidth,f.textureHeight,{format:ci,type:cs,depthTexture:new Ml(f.textureWidth,f.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ce.setContext(s),Ce.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function X($){for(let ee=0;ee<$.removed.length;ee++){let fe=$.removed[ee],te=x.indexOf(fe);te>=0&&(x[te]=null,v[te].disconnect(fe))}for(let ee=0;ee<$.added.length;ee++){let fe=$.added[ee],te=x.indexOf(fe);if(te===-1){for(let ge=0;ge<v.length;ge++)if(ge>=x.length){x.push(fe),te=ge;break}else if(x[ge]===null){x[ge]=fe,te=ge;break}if(te===-1)break}let re=v[te];re&&re.connect(fe)}}let G=new F,ue=new F;function K($,ee,fe){G.setFromMatrixPosition(ee.matrixWorld),ue.setFromMatrixPosition(fe.matrixWorld);let te=G.distanceTo(ue),re=ee.projectionMatrix.elements,ge=fe.projectionMatrix.elements,ve=re[14]/(re[10]-1),He=re[14]/(re[10]+1),se=(re[9]+1)/re[5],ae=(re[9]-1)/re[5],U=(re[8]-1)/re[0],Fe=(ge[8]+1)/ge[0],pe=ve*U,Ne=ve*Fe,Re=te/(-U+Fe),at=Re*-U;if(ee.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(at),$.translateZ(Re),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),re[10]===-1)$.projectionMatrix.copy(ee.projectionMatrix),$.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{let Ue=ve+Re,L=He+Re,R=pe-at,Z=Ne+(te-at),le=se*He/L*Ue,H=ae*He/L*Ue;$.projectionMatrix.makePerspective(R,Z,le,H,Ue,L),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function ye($,ee){ee===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ee.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let ee=$.near,fe=$.far;y.texture!==null&&(y.depthNear>0&&(ee=y.depthNear),y.depthFar>0&&(fe=y.depthFar)),b.near=I.near=C.near=ee,b.far=I.far=C.far=fe,(T!==b.near||z!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),T=b.near,z=b.far),C.layers.mask=$.layers.mask|2,I.layers.mask=$.layers.mask|4,b.layers.mask=C.layers.mask|I.layers.mask;let te=$.parent,re=b.cameras;ye(b,te);for(let ge=0;ge<re.length;ge++)ye(re[ge],te);re.length===2?K(b,C,I):b.projectionMatrix.copy(C.projectionMatrix),k($,b,te)};function k($,ee,fe){fe===null?$.matrix.copy(ee.matrixWorld):($.matrix.copy(fe.matrixWorld),$.matrix.invert(),$.matrix.multiply(ee.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ee.projectionMatrix),$.projectionMatrixInverse.copy(ee.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=ju*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(b)};let D=null;function ie($,ee){if(u=ee.getViewerPose(c||a),g=ee,u!==null){let fe=u.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let te=!1;fe.length!==b.cameras.length&&(b.cameras.length=0,te=!0);for(let ge=0;ge<fe.length;ge++){let ve=fe[ge],He=null;if(d!==null)He=d.getViewport(ve);else{let ae=h.getViewSubImage(f,ve);He=ae.viewport,ge===0&&(e.setRenderTargetTextures(_,ae.colorTexture,f.ignoreDepthValues?void 0:ae.depthStencilTexture),e.setRenderTarget(_))}let se=w[ge];se===void 0&&(se=new $n,se.layers.enable(ge),se.viewport=new Wt,w[ge]=se),se.matrix.fromArray(ve.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(ve.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(He.x,He.y,He.width,He.height),ge===0&&(b.matrix.copy(se.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),te===!0&&b.cameras.push(se)}let re=s.enabledFeatures;if(re&&re.includes("depth-sensing")){let ge=h.getDepthInformation(fe[0]);ge&&ge.isValid&&ge.texture&&y.init(e,ge,s.renderState)}}for(let fe=0;fe<v.length;fe++){let te=x[fe],re=v[fe];te!==null&&re!==void 0&&re.update(te,ee,c||a)}D&&D($,ee),ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ee}),g=null}let Ce=new Ep;Ce.setAnimationLoop(ie),this.setAnimationLoop=function($){D=$},this.dispose=function(){}}},sr=new Jn,Iy=new bt;function Dy(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,bp(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,v,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,_,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Cn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Cn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=e.get(p),v=_.envMap,x=_.envMapRotation;v&&(m.envMap.value=v,sr.copy(x),sr.x*=-1,sr.y*=-1,sr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(sr.y*=-1,sr.z*=-1),m.envMapRotation.value.setFromMatrix4(Iy.makeRotationFromEuler(sr)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,_,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Cn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let _=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Ly(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,v){let x=v.program;i.uniformBlockBinding(_,x)}function c(_,v){let x=s[_.id];x===void 0&&(g(_),x=u(_),s[_.id]=x,_.addEventListener("dispose",m));let A=v.program;i.updateUBOMapping(_,A);let S=e.render.frame;r[_.id]!==S&&(f(_),r[_.id]=S)}function u(_){let v=h();_.__bindingPointIndex=v;let x=n.createBuffer(),A=_.__size,S=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,A,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,x),x}function h(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let v=s[_.id],x=_.uniforms,A=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let S=0,C=x.length;S<C;S++){let I=Array.isArray(x[S])?x[S]:[x[S]];for(let w=0,b=I.length;w<b;w++){let T=I[w];if(d(T,S,w,A)===!0){let z=T.__offset,N=Array.isArray(T.value)?T.value:[T.value],O=0;for(let X=0;X<N.length;X++){let G=N[X],ue=y(G);typeof G=="number"||typeof G=="boolean"?(T.__data[0]=G,n.bufferSubData(n.UNIFORM_BUFFER,z+O,T.__data)):G.isMatrix3?(T.__data[0]=G.elements[0],T.__data[1]=G.elements[1],T.__data[2]=G.elements[2],T.__data[3]=0,T.__data[4]=G.elements[3],T.__data[5]=G.elements[4],T.__data[6]=G.elements[5],T.__data[7]=0,T.__data[8]=G.elements[6],T.__data[9]=G.elements[7],T.__data[10]=G.elements[8],T.__data[11]=0):(G.toArray(T.__data,O),O+=ue.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,z,T.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(_,v,x,A){let S=_.value,C=v+"_"+x;if(A[C]===void 0)return typeof S=="number"||typeof S=="boolean"?A[C]=S:A[C]=S.clone(),!0;{let I=A[C];if(typeof S=="number"||typeof S=="boolean"){if(I!==S)return A[C]=S,!0}else if(I.equals(S)===!1)return I.copy(S),!0}return!1}function g(_){let v=_.uniforms,x=0,A=16;for(let C=0,I=v.length;C<I;C++){let w=Array.isArray(v[C])?v[C]:[v[C]];for(let b=0,T=w.length;b<T;b++){let z=w[b],N=Array.isArray(z.value)?z.value:[z.value];for(let O=0,X=N.length;O<X;O++){let G=N[O],ue=y(G),K=x%A,ye=K%ue.boundary,k=K+ye;x+=ye,k!==0&&A-k<ue.storage&&(x+=A-k),z.__data=new Float32Array(ue.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=x,x+=ue.storage}}}let S=x%A;return S>0&&(x+=A-S),_.__size=x,_.__cache={},this}function y(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function m(_){let v=_.target;v.removeEventListener("dispose",m);let x=a.indexOf(v.__bindingPointIndex);a.splice(x,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let _ in s)n.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var bl=class{constructor(e={}){let{canvas:t=zm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;let g=new Uint32Array(4),y=new Int32Array(4),m=null,p=null,_=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=fn,this.toneMapping=Fi,this.toneMappingExposure=1;let x=this,A=!1,S=0,C=0,I=null,w=-1,b=null,T=new Wt,z=new Wt,N=null,O=new qe(0),X=0,G=t.width,ue=t.height,K=1,ye=null,k=null,D=new Wt(0,0,G,ue),ie=new Wt(0,0,G,ue),Ce=!1,$=new ur,ee=!1,fe=!1,te=new bt,re=new bt,ge=new F,ve=new Wt,He={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},se=!1;function ae(){return I===null?K:1}let U=i;function Fe(P,V){return t.getContext(P,V)}try{let P={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",ke,!1),U===null){let V="webgl2";if(U=Fe(V,P),U===null)throw Fe(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let pe,Ne,Re,at,Ue,L,R,Z,le,H,W,ce,ne,Me,Qe,be,Ie,We,tt,ze,Ye,Ve,dt,B;function Te(){pe=new $x(U),pe.init(),Ve=new Ay(U,pe),Ne=new Gx(U,pe,e,Ve),Re=new Sy(U,pe),Ne.reverseDepthBuffer&&f&&Re.buffers.depth.setReversed(!0),at=new jx(U),Ue=new hy,L=new Ty(U,pe,Re,Ue,Ne,Ve,at),R=new qx(x),Z=new Zx(x),le=new rg(U),dt=new Hx(U,le),H=new Kx(U,le,at,dt),W=new e1(U,H,le,at),tt=new Qx(U,Ne,L),be=new Wx(Ue),ce=new uy(x,R,Z,pe,Ne,dt,be),ne=new Dy(x,Ue),Me=new fy,Qe=new yy(pe),We=new Ox(x,R,Z,Re,W,d,l),Ie=new by(x,W,Ne),B=new Ly(U,at,Ne,Re),ze=new Vx(U,pe,at),Ye=new Jx(U,pe,at),at.programs=ce.programs,x.capabilities=Ne,x.extensions=pe,x.properties=Ue,x.renderLists=Me,x.shadowMap=Ie,x.state=Re,x.info=at}Te();let Q=new mh(x,U);this.xr=Q,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let P=pe.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=pe.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(P){P!==void 0&&(K=P,this.setSize(G,ue,!1))},this.getSize=function(P){return P.set(G,ue)},this.setSize=function(P,V,J=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=P,ue=V,t.width=Math.floor(P*K),t.height=Math.floor(V*K),J===!0&&(t.style.width=P+"px",t.style.height=V+"px"),this.setViewport(0,0,P,V)},this.getDrawingBufferSize=function(P){return P.set(G*K,ue*K).floor()},this.setDrawingBufferSize=function(P,V,J){G=P,ue=V,K=J,t.width=Math.floor(P*J),t.height=Math.floor(V*J),this.setViewport(0,0,P,V)},this.getCurrentViewport=function(P){return P.copy(T)},this.getViewport=function(P){return P.copy(D)},this.setViewport=function(P,V,J,j){P.isVector4?D.set(P.x,P.y,P.z,P.w):D.set(P,V,J,j),Re.viewport(T.copy(D).multiplyScalar(K).round())},this.getScissor=function(P){return P.copy(ie)},this.setScissor=function(P,V,J,j){P.isVector4?ie.set(P.x,P.y,P.z,P.w):ie.set(P,V,J,j),Re.scissor(z.copy(ie).multiplyScalar(K).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(P){Re.setScissorTest(Ce=P)},this.setOpaqueSort=function(P){ye=P},this.setTransparentSort=function(P){k=P},this.getClearColor=function(P){return P.copy(We.getClearColor())},this.setClearColor=function(){We.setClearColor.apply(We,arguments)},this.getClearAlpha=function(){return We.getClearAlpha()},this.setClearAlpha=function(){We.setClearAlpha.apply(We,arguments)},this.clear=function(P=!0,V=!0,J=!0){let j=0;if(P){let q=!1;if(I!==null){let we=I.texture.format;q=we===qh||we===Wh||we===Gh}if(q){let we=I.texture.type,Oe=we===cs||we===lr||we===no||we===ha||we===Hh||we===Vh,Ke=We.getClearColor(),Je=We.getClearAlpha(),ft=Ke.r,xt=Ke.g,je=Ke.b;Oe?(g[0]=ft,g[1]=xt,g[2]=je,g[3]=Je,U.clearBufferuiv(U.COLOR,0,g)):(y[0]=ft,y[1]=xt,y[2]=je,y[3]=Je,U.clearBufferiv(U.COLOR,0,y))}else j|=U.COLOR_BUFFER_BIT}V&&(j|=U.DEPTH_BUFFER_BIT),J&&(j|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),Me.dispose(),Qe.dispose(),Ue.dispose(),R.dispose(),Z.dispose(),W.dispose(),dt.dispose(),B.dispose(),ce.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",Vd),Q.removeEventListener("sessionend",Gd),js.stop()};function he(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Be(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let P=at.autoReset,V=Ie.enabled,J=Ie.autoUpdate,j=Ie.needsUpdate,q=Ie.type;Te(),at.autoReset=P,Ie.enabled=V,Ie.autoUpdate=J,Ie.needsUpdate=j,Ie.type=q}function ke(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function vt(P){let V=P.target;V.removeEventListener("dispose",vt),ln(V)}function ln(P){kn(P),Ue.remove(P)}function kn(P){let V=Ue.get(P).programs;V!==void 0&&(V.forEach(function(J){ce.releaseProgram(J)}),P.isShaderMaterial&&ce.releaseShaderCache(P))}this.renderBufferDirect=function(P,V,J,j,q,we){V===null&&(V=He);let Oe=q.isMesh&&q.matrixWorld.determinant()<0,Ke=X0(P,V,J,j,q);Re.setMaterial(j,Oe);let Je=J.index,ft=1;if(j.wireframe===!0){if(Je=H.getWireframeAttribute(J),Je===void 0)return;ft=2}let xt=J.drawRange,je=J.attributes.position,It=xt.start*ft,Yt=(xt.start+xt.count)*ft;we!==null&&(It=Math.max(It,we.start*ft),Yt=Math.min(Yt,(we.start+we.count)*ft)),Je!==null?(It=Math.max(It,0),Yt=Math.min(Yt,Je.count)):je!=null&&(It=Math.max(It,0),Yt=Math.min(Yt,je.count));let Kt=Yt-It;if(Kt<0||Kt===1/0)return;dt.setup(q,j,Ke,J,Je);let Qn,Ut=ze;if(Je!==null&&(Qn=le.get(Je),Ut=Ye,Ut.setIndex(Qn)),q.isMesh)j.wireframe===!0?(Re.setLineWidth(j.wireframeLinewidth*ae()),Ut.setMode(U.LINES)):Ut.setMode(U.TRIANGLES);else if(q.isLine){let nt=j.linewidth;nt===void 0&&(nt=1),Re.setLineWidth(nt*ae()),q.isLineSegments?Ut.setMode(U.LINES):q.isLineLoop?Ut.setMode(U.LINE_LOOP):Ut.setMode(U.LINE_STRIP)}else q.isPoints?Ut.setMode(U.POINTS):q.isSprite&&Ut.setMode(U.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)Ut.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(pe.get("WEBGL_multi_draw"))Ut.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let nt=q._multiDrawStarts,Ki=q._multiDrawCounts,Ft=q._multiDrawCount,yi=Je?le.get(Je).bytesPerElement:1,Ur=Ue.get(j).currentProgram.getUniforms();for(let ai=0;ai<Ft;ai++)Ur.setValue(U,"_gl_DrawID",ai),Ut.render(nt[ai]/yi,Ki[ai])}else if(q.isInstancedMesh)Ut.renderInstances(It,Kt,q.count);else if(J.isInstancedBufferGeometry){let nt=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ki=Math.min(J.instanceCount,nt);Ut.renderInstances(It,Kt,Ki)}else Ut.render(It,Kt)};function kt(P,V,J){P.transparent===!0&&P.side===Ot&&P.forceSinglePass===!1?(P.side=Cn,P.needsUpdate=!0,Po(P,V,J),P.side=Bi,P.needsUpdate=!0,Po(P,V,J),P.side=Ot):Po(P,V,J)}this.compile=function(P,V,J=null){J===null&&(J=P),p=Qe.get(J),p.init(V),v.push(p),J.traverseVisible(function(q){q.isLight&&q.layers.test(V.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),P!==J&&P.traverseVisible(function(q){q.isLight&&q.layers.test(V.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),p.setupLights();let j=new Set;return P.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let we=q.material;if(we)if(Array.isArray(we))for(let Oe=0;Oe<we.length;Oe++){let Ke=we[Oe];kt(Ke,J,q),j.add(Ke)}else kt(we,J,q),j.add(we)}),v.pop(),p=null,j},this.compileAsync=function(P,V,J=null){let j=this.compile(P,V,J);return new Promise(q=>{function we(){if(j.forEach(function(Oe){Ue.get(Oe).currentProgram.isReady()&&j.delete(Oe)}),j.size===0){q(P);return}setTimeout(we,10)}pe.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let xi=null;function $i(P){xi&&xi(P)}function Vd(){js.stop()}function Gd(){js.start()}let js=new Ep;js.setAnimationLoop($i),typeof self<"u"&&js.setContext(self),this.setAnimationLoop=function(P){xi=P,Q.setAnimationLoop(P),P===null?js.stop():js.start()},Q.addEventListener("sessionstart",Vd),Q.addEventListener("sessionend",Gd),this.render=function(P,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(V),V=Q.getCamera()),P.isScene===!0&&P.onBeforeRender(x,P,V,I),p=Qe.get(P,v.length),p.init(V),v.push(p),re.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),$.setFromProjectionMatrix(re),fe=this.localClippingEnabled,ee=be.init(this.clippingPlanes,fe),m=Me.get(P,_.length),m.init(),_.push(m),Q.enabled===!0&&Q.isPresenting===!0){let we=x.xr.getDepthSensingMesh();we!==null&&Ic(we,V,-1/0,x.sortObjects)}Ic(P,V,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(ye,k),se=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,se&&We.addToRenderList(m,P),this.info.render.frame++,ee===!0&&be.beginShadows();let J=p.state.shadowsArray;Ie.render(J,P,V),ee===!0&&be.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=m.opaque,q=m.transmissive;if(p.setupLights(),V.isArrayCamera){let we=V.cameras;if(q.length>0)for(let Oe=0,Ke=we.length;Oe<Ke;Oe++){let Je=we[Oe];qd(j,q,P,Je)}se&&We.render(P);for(let Oe=0,Ke=we.length;Oe<Ke;Oe++){let Je=we[Oe];Wd(m,P,Je,Je.viewport)}}else q.length>0&&qd(j,q,P,V),se&&We.render(P),Wd(m,P,V);I!==null&&(L.updateMultisampleRenderTarget(I),L.updateRenderTargetMipmap(I)),P.isScene===!0&&P.onAfterRender(x,P,V),dt.resetDefaultState(),w=-1,b=null,v.pop(),v.length>0?(p=v[v.length-1],ee===!0&&be.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function Ic(P,V,J,j){if(P.visible===!1)return;if(P.layers.test(V.layers)){if(P.isGroup)J=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(V);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||$.intersectsSprite(P)){j&&ve.setFromMatrixPosition(P.matrixWorld).applyMatrix4(re);let Oe=W.update(P),Ke=P.material;Ke.visible&&m.push(P,Oe,Ke,J,ve.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||$.intersectsObject(P))){let Oe=W.update(P),Ke=P.material;if(j&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),ve.copy(P.boundingSphere.center)):(Oe.boundingSphere===null&&Oe.computeBoundingSphere(),ve.copy(Oe.boundingSphere.center)),ve.applyMatrix4(P.matrixWorld).applyMatrix4(re)),Array.isArray(Ke)){let Je=Oe.groups;for(let ft=0,xt=Je.length;ft<xt;ft++){let je=Je[ft],It=Ke[je.materialIndex];It&&It.visible&&m.push(P,Oe,It,J,ve.z,je)}}else Ke.visible&&m.push(P,Oe,Ke,J,ve.z,null)}}let we=P.children;for(let Oe=0,Ke=we.length;Oe<Ke;Oe++)Ic(we[Oe],V,J,j)}function Wd(P,V,J,j){let q=P.opaque,we=P.transmissive,Oe=P.transparent;p.setupLightsView(J),ee===!0&&be.setGlobalState(x.clippingPlanes,J),j&&Re.viewport(T.copy(j)),q.length>0&&Co(q,V,J),we.length>0&&Co(we,V,J),Oe.length>0&&Co(Oe,V,J),Re.buffers.depth.setTest(!0),Re.buffers.depth.setMask(!0),Re.buffers.color.setMask(!0),Re.setPolygonOffset(!1)}function qd(P,V,J,j){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new Fn(1,1,{generateMipmaps:!0,type:pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float")?Oi:cs,minFilter:Ui,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ct.workingColorSpace}));let we=p.state.transmissionRenderTarget[j.id],Oe=j.viewport||T;we.setSize(Oe.z,Oe.w);let Ke=x.getRenderTarget();x.setRenderTarget(we),x.getClearColor(O),X=x.getClearAlpha(),X<1&&x.setClearColor(16777215,.5),x.clear(),se&&We.render(J);let Je=x.toneMapping;x.toneMapping=Fi;let ft=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),ee===!0&&be.setGlobalState(x.clippingPlanes,j),Co(P,J,j),L.updateMultisampleRenderTarget(we),L.updateRenderTargetMipmap(we),pe.has("WEBGL_multisampled_render_to_texture")===!1){let xt=!1;for(let je=0,It=V.length;je<It;je++){let Yt=V[je],Kt=Yt.object,Qn=Yt.geometry,Ut=Yt.material,nt=Yt.group;if(Ut.side===Ot&&Kt.layers.test(j.layers)){let Ki=Ut.side;Ut.side=Cn,Ut.needsUpdate=!0,Xd(Kt,J,j,Qn,Ut,nt),Ut.side=Ki,Ut.needsUpdate=!0,xt=!0}}xt===!0&&(L.updateMultisampleRenderTarget(we),L.updateRenderTargetMipmap(we))}x.setRenderTarget(Ke),x.setClearColor(O,X),ft!==void 0&&(j.viewport=ft),x.toneMapping=Je}function Co(P,V,J){let j=V.isScene===!0?V.overrideMaterial:null;for(let q=0,we=P.length;q<we;q++){let Oe=P[q],Ke=Oe.object,Je=Oe.geometry,ft=j===null?Oe.material:j,xt=Oe.group;Ke.layers.test(J.layers)&&Xd(Ke,V,J,Je,ft,xt)}}function Xd(P,V,J,j,q,we){P.onBeforeRender(x,V,J,j,q,we),P.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),q.onBeforeRender(x,V,J,j,P,we),q.transparent===!0&&q.side===Ot&&q.forceSinglePass===!1?(q.side=Cn,q.needsUpdate=!0,x.renderBufferDirect(J,V,j,q,P,we),q.side=Bi,q.needsUpdate=!0,x.renderBufferDirect(J,V,j,q,P,we),q.side=Ot):x.renderBufferDirect(J,V,j,q,P,we),P.onAfterRender(x,V,J,j,q,we)}function Po(P,V,J){V.isScene!==!0&&(V=He);let j=Ue.get(P),q=p.state.lights,we=p.state.shadowsArray,Oe=q.state.version,Ke=ce.getParameters(P,q.state,we,V,J),Je=ce.getProgramCacheKey(Ke),ft=j.programs;j.environment=P.isMeshStandardMaterial?V.environment:null,j.fog=V.fog,j.envMap=(P.isMeshStandardMaterial?Z:R).get(P.envMap||j.environment),j.envMapRotation=j.environment!==null&&P.envMap===null?V.environmentRotation:P.envMapRotation,ft===void 0&&(P.addEventListener("dispose",vt),ft=new Map,j.programs=ft);let xt=ft.get(Je);if(xt!==void 0){if(j.currentProgram===xt&&j.lightsStateVersion===Oe)return Zd(P,Ke),xt}else Ke.uniforms=ce.getUniforms(P),P.onBeforeCompile(Ke,x),xt=ce.acquireProgram(Ke,Je),ft.set(Je,xt),j.uniforms=Ke.uniforms;let je=j.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(je.clippingPlanes=be.uniform),Zd(P,Ke),j.needsLights=Z0(P),j.lightsStateVersion=Oe,j.needsLights&&(je.ambientLightColor.value=q.state.ambient,je.lightProbe.value=q.state.probe,je.directionalLights.value=q.state.directional,je.directionalLightShadows.value=q.state.directionalShadow,je.spotLights.value=q.state.spot,je.spotLightShadows.value=q.state.spotShadow,je.rectAreaLights.value=q.state.rectArea,je.ltc_1.value=q.state.rectAreaLTC1,je.ltc_2.value=q.state.rectAreaLTC2,je.pointLights.value=q.state.point,je.pointLightShadows.value=q.state.pointShadow,je.hemisphereLights.value=q.state.hemi,je.directionalShadowMap.value=q.state.directionalShadowMap,je.directionalShadowMatrix.value=q.state.directionalShadowMatrix,je.spotShadowMap.value=q.state.spotShadowMap,je.spotLightMatrix.value=q.state.spotLightMatrix,je.spotLightMap.value=q.state.spotLightMap,je.pointShadowMap.value=q.state.pointShadowMap,je.pointShadowMatrix.value=q.state.pointShadowMatrix),j.currentProgram=xt,j.uniformsList=null,xt}function Yd(P){if(P.uniformsList===null){let V=P.currentProgram.getUniforms();P.uniformsList=oa.seqWithValue(V.seq,P.uniforms)}return P.uniformsList}function Zd(P,V){let J=Ue.get(P);J.outputColorSpace=V.outputColorSpace,J.batching=V.batching,J.batchingColor=V.batchingColor,J.instancing=V.instancing,J.instancingColor=V.instancingColor,J.instancingMorph=V.instancingMorph,J.skinning=V.skinning,J.morphTargets=V.morphTargets,J.morphNormals=V.morphNormals,J.morphColors=V.morphColors,J.morphTargetsCount=V.morphTargetsCount,J.numClippingPlanes=V.numClippingPlanes,J.numIntersection=V.numClipIntersection,J.vertexAlphas=V.vertexAlphas,J.vertexTangents=V.vertexTangents,J.toneMapping=V.toneMapping}function X0(P,V,J,j,q){V.isScene!==!0&&(V=He),L.resetTextureUnits();let we=V.fog,Oe=j.isMeshStandardMaterial?V.environment:null,Ke=I===null?x.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:ya,Je=(j.isMeshStandardMaterial?Z:R).get(j.envMap||Oe),ft=j.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,xt=!!J.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),je=!!J.morphAttributes.position,It=!!J.morphAttributes.normal,Yt=!!J.morphAttributes.color,Kt=Fi;j.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Kt=x.toneMapping);let Qn=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Ut=Qn!==void 0?Qn.length:0,nt=Ue.get(j),Ki=p.state.lights;if(ee===!0&&(fe===!0||P!==b)){let di=P===b&&j.id===w;be.setState(j,P,di)}let Ft=!1;j.version===nt.__version?(nt.needsLights&&nt.lightsStateVersion!==Ki.state.version||nt.outputColorSpace!==Ke||q.isBatchedMesh&&nt.batching===!1||!q.isBatchedMesh&&nt.batching===!0||q.isBatchedMesh&&nt.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&nt.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&nt.instancing===!1||!q.isInstancedMesh&&nt.instancing===!0||q.isSkinnedMesh&&nt.skinning===!1||!q.isSkinnedMesh&&nt.skinning===!0||q.isInstancedMesh&&nt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&nt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&nt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&nt.instancingMorph===!1&&q.morphTexture!==null||nt.envMap!==Je||j.fog===!0&&nt.fog!==we||nt.numClippingPlanes!==void 0&&(nt.numClippingPlanes!==be.numPlanes||nt.numIntersection!==be.numIntersection)||nt.vertexAlphas!==ft||nt.vertexTangents!==xt||nt.morphTargets!==je||nt.morphNormals!==It||nt.morphColors!==Yt||nt.toneMapping!==Kt||nt.morphTargetsCount!==Ut)&&(Ft=!0):(Ft=!0,nt.__version=j.version);let yi=nt.currentProgram;Ft===!0&&(yi=Po(j,V,q));let Ur=!1,ai=!1,Ba=!1,Jt=yi.getUniforms(),Ii=nt.uniforms;if(Re.useProgram(yi.program)&&(Ur=!0,ai=!0,Ba=!0),j.id!==w&&(w=j.id,ai=!0),Ur||b!==P){Re.buffers.depth.getReversed()?(te.copy(P.projectionMatrix),Um(te),Fm(te),Jt.setValue(U,"projectionMatrix",te)):Jt.setValue(U,"projectionMatrix",P.projectionMatrix),Jt.setValue(U,"viewMatrix",P.matrixWorldInverse);let ys=Jt.map.cameraPosition;ys!==void 0&&ys.setValue(U,ge.setFromMatrixPosition(P.matrixWorld)),Ne.logarithmicDepthBuffer&&Jt.setValue(U,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Jt.setValue(U,"isOrthographic",P.isOrthographicCamera===!0),b!==P&&(b=P,ai=!0,Ba=!0)}if(q.isSkinnedMesh){Jt.setOptional(U,q,"bindMatrix"),Jt.setOptional(U,q,"bindMatrixInverse");let di=q.skeleton;di&&(di.boneTexture===null&&di.computeBoneTexture(),Jt.setValue(U,"boneTexture",di.boneTexture,L))}q.isBatchedMesh&&(Jt.setOptional(U,q,"batchingTexture"),Jt.setValue(U,"batchingTexture",q._matricesTexture,L),Jt.setOptional(U,q,"batchingIdTexture"),Jt.setValue(U,"batchingIdTexture",q._indirectTexture,L),Jt.setOptional(U,q,"batchingColorTexture"),q._colorsTexture!==null&&Jt.setValue(U,"batchingColorTexture",q._colorsTexture,L));let ka=J.morphAttributes;if((ka.position!==void 0||ka.normal!==void 0||ka.color!==void 0)&&tt.update(q,J,yi),(ai||nt.receiveShadow!==q.receiveShadow)&&(nt.receiveShadow=q.receiveShadow,Jt.setValue(U,"receiveShadow",q.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Ii.envMap.value=Je,Ii.flipEnvMap.value=Je.isCubeTexture&&Je.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&V.environment!==null&&(Ii.envMapIntensity.value=V.environmentIntensity),ai&&(Jt.setValue(U,"toneMappingExposure",x.toneMappingExposure),nt.needsLights&&Y0(Ii,Ba),we&&j.fog===!0&&ne.refreshFogUniforms(Ii,we),ne.refreshMaterialUniforms(Ii,j,K,ue,p.state.transmissionRenderTarget[P.id]),oa.upload(U,Yd(nt),Ii,L)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(oa.upload(U,Yd(nt),Ii,L),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Jt.setValue(U,"center",q.center),Jt.setValue(U,"modelViewMatrix",q.modelViewMatrix),Jt.setValue(U,"normalMatrix",q.normalMatrix),Jt.setValue(U,"modelMatrix",q.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let di=j.uniformsGroups;for(let ys=0,_s=di.length;ys<_s;ys++){let $d=di[ys];B.update($d,yi),B.bind($d,yi)}}return yi}function Y0(P,V){P.ambientLightColor.needsUpdate=V,P.lightProbe.needsUpdate=V,P.directionalLights.needsUpdate=V,P.directionalLightShadows.needsUpdate=V,P.pointLights.needsUpdate=V,P.pointLightShadows.needsUpdate=V,P.spotLights.needsUpdate=V,P.spotLightShadows.needsUpdate=V,P.rectAreaLights.needsUpdate=V,P.hemisphereLights.needsUpdate=V}function Z0(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(P,V,J){Ue.get(P.texture).__webglTexture=V,Ue.get(P.depthTexture).__webglTexture=J;let j=Ue.get(P);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=J===void 0,j.__autoAllocateDepthBuffer||pe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,V){let J=Ue.get(P);J.__webglFramebuffer=V,J.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(P,V=0,J=0){I=P,S=V,C=J;let j=!0,q=null,we=!1,Oe=!1;if(P){let Je=Ue.get(P);if(Je.__useDefaultFramebuffer!==void 0)Re.bindFramebuffer(U.FRAMEBUFFER,null),j=!1;else if(Je.__webglFramebuffer===void 0)L.setupRenderTarget(P);else if(Je.__hasExternalTextures)L.rebindTextures(P,Ue.get(P.texture).__webglTexture,Ue.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let je=P.depthTexture;if(Je.__boundDepthTexture!==je){if(je!==null&&Ue.has(je)&&(P.width!==je.image.width||P.height!==je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(P)}}let ft=P.texture;(ft.isData3DTexture||ft.isDataArrayTexture||ft.isCompressedArrayTexture)&&(Oe=!0);let xt=Ue.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(xt[V])?q=xt[V][J]:q=xt[V],we=!0):P.samples>0&&L.useMultisampledRTT(P)===!1?q=Ue.get(P).__webglMultisampledFramebuffer:Array.isArray(xt)?q=xt[J]:q=xt,T.copy(P.viewport),z.copy(P.scissor),N=P.scissorTest}else T.copy(D).multiplyScalar(K).floor(),z.copy(ie).multiplyScalar(K).floor(),N=Ce;if(Re.bindFramebuffer(U.FRAMEBUFFER,q)&&j&&Re.drawBuffers(P,q),Re.viewport(T),Re.scissor(z),Re.setScissorTest(N),we){let Je=Ue.get(P.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+V,Je.__webglTexture,J)}else if(Oe){let Je=Ue.get(P.texture),ft=V||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Je.__webglTexture,J||0,ft)}w=-1},this.readRenderTargetPixels=function(P,V,J,j,q,we,Oe){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ke=Ue.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ke=Ke[Oe]),Ke){Re.bindFramebuffer(U.FRAMEBUFFER,Ke);try{let Je=P.texture,ft=Je.format,xt=Je.type;if(!Ne.textureFormatReadable(ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ne.textureTypeReadable(xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=P.width-j&&J>=0&&J<=P.height-q&&U.readPixels(V,J,j,q,Ve.convert(ft),Ve.convert(xt),we)}finally{let Je=I!==null?Ue.get(I).__webglFramebuffer:null;Re.bindFramebuffer(U.FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(P,V,J,j,q,we,Oe){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ke=Ue.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ke=Ke[Oe]),Ke){let Je=P.texture,ft=Je.format,xt=Je.type;if(!Ne.textureFormatReadable(ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ne.textureTypeReadable(xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=P.width-j&&J>=0&&J<=P.height-q){Re.bindFramebuffer(U.FRAMEBUFFER,Ke);let je=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,je),U.bufferData(U.PIXEL_PACK_BUFFER,we.byteLength,U.STREAM_READ),U.readPixels(V,J,j,q,Ve.convert(ft),Ve.convert(xt),0);let It=I!==null?Ue.get(I).__webglFramebuffer:null;Re.bindFramebuffer(U.FRAMEBUFFER,It);let Yt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Nm(U,Yt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,je),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,we),U.deleteBuffer(je),U.deleteSync(Yt),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,V=null,J=0){P.isTexture!==!0&&($a("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,P=arguments[1]);let j=Math.pow(2,-J),q=Math.floor(P.image.width*j),we=Math.floor(P.image.height*j),Oe=V!==null?V.x:0,Ke=V!==null?V.y:0;L.setTexture2D(P,0),U.copyTexSubImage2D(U.TEXTURE_2D,J,0,0,Oe,Ke,q,we),Re.unbindTexture()},this.copyTextureToTexture=function(P,V,J=null,j=null,q=0){P.isTexture!==!0&&($a("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,P=arguments[1],V=arguments[2],q=arguments[3]||0,J=null);let we,Oe,Ke,Je,ft,xt,je,It,Yt,Kt=P.isCompressedTexture?P.mipmaps[q]:P.image;J!==null?(we=J.max.x-J.min.x,Oe=J.max.y-J.min.y,Ke=J.isBox3?J.max.z-J.min.z:1,Je=J.min.x,ft=J.min.y,xt=J.isBox3?J.min.z:0):(we=Kt.width,Oe=Kt.height,Ke=Kt.depth||1,Je=0,ft=0,xt=0),j!==null?(je=j.x,It=j.y,Yt=j.z):(je=0,It=0,Yt=0);let Qn=Ve.convert(V.format),Ut=Ve.convert(V.type),nt;V.isData3DTexture?(L.setTexture3D(V,0),nt=U.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(L.setTexture2DArray(V,0),nt=U.TEXTURE_2D_ARRAY):(L.setTexture2D(V,0),nt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,V.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,V.unpackAlignment);let Ki=U.getParameter(U.UNPACK_ROW_LENGTH),Ft=U.getParameter(U.UNPACK_IMAGE_HEIGHT),yi=U.getParameter(U.UNPACK_SKIP_PIXELS),Ur=U.getParameter(U.UNPACK_SKIP_ROWS),ai=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Kt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Kt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Je),U.pixelStorei(U.UNPACK_SKIP_ROWS,ft),U.pixelStorei(U.UNPACK_SKIP_IMAGES,xt);let Ba=P.isDataArrayTexture||P.isData3DTexture,Jt=V.isDataArrayTexture||V.isData3DTexture;if(P.isRenderTargetTexture||P.isDepthTexture){let Ii=Ue.get(P),ka=Ue.get(V),di=Ue.get(Ii.__renderTarget),ys=Ue.get(ka.__renderTarget);Re.bindFramebuffer(U.READ_FRAMEBUFFER,di.__webglFramebuffer),Re.bindFramebuffer(U.DRAW_FRAMEBUFFER,ys.__webglFramebuffer);for(let _s=0;_s<Ke;_s++)Ba&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ue.get(P).__webglTexture,q,xt+_s),P.isDepthTexture?(Jt&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ue.get(V).__webglTexture,q,Yt+_s),U.blitFramebuffer(Je,ft,we,Oe,je,It,we,Oe,U.DEPTH_BUFFER_BIT,U.NEAREST)):Jt?U.copyTexSubImage3D(nt,q,je,It,Yt+_s,Je,ft,we,Oe):U.copyTexSubImage2D(nt,q,je,It,Yt+_s,Je,ft,we,Oe);Re.bindFramebuffer(U.READ_FRAMEBUFFER,null),Re.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Jt?P.isDataTexture||P.isData3DTexture?U.texSubImage3D(nt,q,je,It,Yt,we,Oe,Ke,Qn,Ut,Kt.data):V.isCompressedArrayTexture?U.compressedTexSubImage3D(nt,q,je,It,Yt,we,Oe,Ke,Qn,Kt.data):U.texSubImage3D(nt,q,je,It,Yt,we,Oe,Ke,Qn,Ut,Kt):P.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,q,je,It,we,Oe,Qn,Ut,Kt.data):P.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,q,je,It,Kt.width,Kt.height,Qn,Kt.data):U.texSubImage2D(U.TEXTURE_2D,q,je,It,we,Oe,Qn,Ut,Kt);U.pixelStorei(U.UNPACK_ROW_LENGTH,Ki),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ft),U.pixelStorei(U.UNPACK_SKIP_PIXELS,yi),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ur),U.pixelStorei(U.UNPACK_SKIP_IMAGES,ai),q===0&&V.generateMipmaps&&U.generateMipmap(nt),Re.unbindTexture()},this.copyTextureToTexture3D=function(P,V,J=null,j=null,q=0){return P.isTexture!==!0&&($a("WebGLRenderer: copyTextureToTexture3D function signature has changed."),J=arguments[0]||null,j=arguments[1]||null,P=arguments[2],V=arguments[3],q=arguments[4]||0),$a('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,V,J,j,q)},this.initRenderTarget=function(P){Ue.get(P).__webglFramebuffer===void 0&&L.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?L.setTextureCube(P,0):P.isData3DTexture?L.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?L.setTexture2DArray(P,0):L.setTexture2D(P,0),Re.unbindTexture()},this.resetState=function(){S=0,C=0,I=null,Re.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return as}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ct._getUnpackColorSpace()}},El=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new qe(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ma=class extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jn,this.environmentIntensity=1,this.environmentRotation=new Jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Sl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ju,this.updateRanges=[],this.version=0,this.uuid=os()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=os()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=os()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Yn=new F,io=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Yn.fromBufferAttribute(this,t),Yn.applyMatrix4(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Yn.fromBufferAttribute(this,t),Yn.applyNormalMatrix(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Yn.fromBufferAttribute(this,t),Yn.transformDirection(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=zi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Gt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Gt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=zi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=zi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=zi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=zi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Gt(t,this.array),i=Gt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Gt(t,this.array),i=Gt(i,this.array),s=Gt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Gt(t,this.array),i=Gt(i,this.array),s=Gt(s,this.array),r=Gt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new rn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ga=class extends Ps{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Jr,Wa=new F,jr=new F,Qr=new F,ea=new xe,qa=new xe,Rp=new bt,jo=new F,Xa=new F,Qo=new F,$f=new xe,lu=new xe,Kf=new xe,so=class extends Lt{constructor(e=new ga){if(super(),this.isSprite=!0,this.type="Sprite",Jr===void 0){Jr=new Ht;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Sl(t,5);Jr.setIndex([0,1,2,0,2,3]),Jr.setAttribute("position",new io(i,3,0,!1)),Jr.setAttribute("uv",new io(i,2,3,!1))}this.geometry=Jr,this.material=e,this.center=new xe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),jr.setFromMatrixScale(this.matrixWorld),Rp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Qr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&jr.multiplyScalar(-Qr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;el(jo.set(-.5,-.5,0),Qr,a,jr,s,r),el(Xa.set(.5,-.5,0),Qr,a,jr,s,r),el(Qo.set(.5,.5,0),Qr,a,jr,s,r),$f.set(0,0),lu.set(1,0),Kf.set(1,1);let o=e.ray.intersectTriangle(jo,Xa,Qo,!1,Wa);if(o===null&&(el(Xa.set(-.5,.5,0),Qr,a,jr,s,r),lu.set(0,1),o=e.ray.intersectTriangle(jo,Qo,Xa,!1,Wa),o===null))return;let l=e.ray.origin.distanceTo(Wa);l<e.near||l>e.far||t.push({distance:l,point:Wa.clone(),uv:As.getInterpolation(Wa,jo,Xa,Qo,$f,lu,Kf,new xe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function el(n,e,t,i,s,r){ea.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(qa.x=r*ea.x-s*ea.y,qa.y=s*ea.x+r*ea.y):qa.copy(ea),n.copy(e),n.x+=qa.x,n.y+=qa.y,n.applyMatrix4(Rp)}var dr=class extends Vn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Pn,u=Pn,h,f){super(null,a,o,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ei=class extends rn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ta=new bt,Jf=new bt,tl=[],jf=new Ei,zy=new bt,Ya=new de,Za=new cr,wl=class extends de{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ei(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,zy)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ei),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ta),jf.copy(e.boundingBox).applyMatrix4(ta),this.boundingBox.union(jf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new cr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ta),Za.copy(e.boundingSphere).applyMatrix4(ta),this.boundingSphere.union(Za)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Ya.geometry=this.geometry,Ya.material=this.material,Ya.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Za.copy(this.boundingSphere),Za.applyMatrix4(i),e.ray.intersectsSphere(Za)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ta),Jf.multiplyMatrices(i,ta),Ya.matrixWorld=Jf,Ya.raycast(e,tl);for(let a=0,o=tl.length;a<o;a++){let l=tl[a];l.instanceId=r,l.object=this,t.push(l)}tl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ei(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new dr(new Float32Array(s*this.count),s,this.count,uo,Kn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ki=class extends Vn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},pi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let u=i[s],f=i[s+1]-u,d=(a-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new xe:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new F,s=[],r=[],a=[],o=new F,l=new bt;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Mn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Mn(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ro=class extends pi{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new xe){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},gh=class extends ro{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Yh(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let f=(a-r)/c-(o-r)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+h)+(l-o)/h;f*=u,d*=u,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var nl=new F,cu=new Yh,uu=new Yh,hu=new Yh,us=class extends pi{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new F){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(nl.subVectors(s[0],s[1]).add(s[0]),c=nl);let h=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(nl.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=nl),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),d),y=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),cu.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,g,y,m),uu.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,g,y,m),hu.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,g,y,m)}else this.curveType==="catmullrom"&&(cu.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),uu.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),hu.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return i.set(cu.calc(l),uu.calc(l),hu.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Qf(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function Ny(n,e){let t=1-n;return t*t*e}function Uy(n,e){return 2*(1-n)*n*e}function Fy(n,e){return n*n*e}function ja(n,e,t,i){return Ny(n,e)+Uy(n,t)+Fy(n,i)}function By(n,e){let t=1-n;return t*t*t*e}function ky(n,e){let t=1-n;return 3*t*t*n*e}function Oy(n,e){return 3*(1-n)*n*n*e}function Hy(n,e){return n*n*n*e}function Qa(n,e,t,i,s){return By(n,e)+ky(n,t)+Oy(n,i)+Hy(n,s)}var Tl=class extends pi{constructor(e=new xe,t=new xe,i=new xe,s=new xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new xe){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Qa(e,s.x,r.x,a.x,o.x),Qa(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},vh=class extends pi{constructor(e=new F,t=new F,i=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new F){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Qa(e,s.x,r.x,a.x,o.x),Qa(e,s.y,r.y,a.y,o.y),Qa(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Al=class extends pi{constructor(e=new xe,t=new xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new xe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xh=class extends pi{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Rl=class extends pi{constructor(e=new xe,t=new xe,i=new xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new xe){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(ja(e,s.x,r.x,a.x),ja(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yh=class extends pi{constructor(e=new F,t=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new F){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(ja(e,s.x,r.x,a.x),ja(e,s.y,r.y,a.y),ja(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cl=class extends pi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new xe){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return i.set(Qf(o,l.x,c.x,u.x,h.x),Qf(o,l.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new xe().fromArray(s))}return this}},_h=Object.freeze({__proto__:null,ArcCurve:gh,CatmullRomCurve3:us,CubicBezierCurve:Tl,CubicBezierCurve3:vh,EllipseCurve:ro,LineCurve:Al,LineCurve3:xh,QuadraticBezierCurve:Rl,QuadraticBezierCurve3:yh,SplineCurve:Cl}),Mh=class extends pi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _h[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new _h[s.type]().fromJSON(s))}return this}},ao=class extends Mh{constructor(e){super(),this.type="Path",this.currentPoint=new xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Al(this.currentPoint.clone(),new xe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Rl(this.currentPoint.clone(),new xe(e,t),new xe(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new Tl(this.currentPoint.clone(),new xe(e,t),new xe(i,s),new xe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Cl(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new ro(e,t,i,s,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},va=class n extends Ht{constructor(e=[new xe(0,-.5),new xe(.5,0),new xe(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Mn(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/t,h=new F,f=new xe,d=new F,g=new F,y=new F,m=0,p=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,d.x=p*1,d.y=-m,d.z=p*0,y.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(y.x,y.y,y.z);break;default:m=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),l.push(d.x,d.y,d.z),y.copy(g)}for(let _=0;_<=t;_++){let v=i+_*u*s,x=Math.sin(v),A=Math.cos(v);for(let S=0;S<=e.length-1;S++){h.x=e[S].x*x,h.y=e[S].y,h.z=e[S].x*A,a.push(h.x,h.y,h.z),f.x=_/t,f.y=S/(e.length-1),o.push(f.x,f.y);let C=l[3*S+0]*x,I=l[3*S+1],w=l[3*S+0]*A;c.push(C,I,w)}}for(let _=0;_<t;_++)for(let v=0;v<e.length-1;v++){let x=v+_*e.length,A=x,S=x+e.length,C=x+e.length+1,I=x+1;r.push(A,S,I),r.push(C,I,S)}this.setIndex(r),this.setAttribute("position",new lt(a,3)),this.setAttribute("uv",new lt(o,2)),this.setAttribute("normal",new lt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Is=class n extends va{constructor(e=1,t=1,i=4,s=8){let r=new ao;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},Ds=class n extends Ht{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new F,u=new xe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=i+h/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[f]/e+1)/2,u.y=(a[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new lt(a,3)),this.setAttribute("normal",new lt(o,3)),this.setAttribute("uv",new lt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},an=class n extends Ht{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],g=0,y=[],m=i/2,p=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new lt(h,3)),this.setAttribute("normal",new lt(f,3)),this.setAttribute("uv",new lt(d,2));function _(){let x=new F,A=new F,S=0,C=(t-e)/i;for(let I=0;I<=r;I++){let w=[],b=I/r,T=b*(t-e)+e;for(let z=0;z<=s;z++){let N=z/s,O=N*l+o,X=Math.sin(O),G=Math.cos(O);A.x=T*X,A.y=-b*i+m,A.z=T*G,h.push(A.x,A.y,A.z),x.set(X,C,G).normalize(),f.push(x.x,x.y,x.z),d.push(N,1-b),w.push(g++)}y.push(w)}for(let I=0;I<s;I++)for(let w=0;w<r;w++){let b=y[w][I],T=y[w+1][I],z=y[w+1][I+1],N=y[w][I+1];(e>0||w!==0)&&(u.push(b,T,N),S+=3),(t>0||w!==r-1)&&(u.push(T,z,N),S+=3)}c.addGroup(p,S,0),p+=S}function v(x){let A=g,S=new xe,C=new F,I=0,w=x===!0?e:t,b=x===!0?1:-1;for(let z=1;z<=s;z++)h.push(0,m*b,0),f.push(0,b,0),d.push(.5,.5),g++;let T=g;for(let z=0;z<=s;z++){let O=z/s*l+o,X=Math.cos(O),G=Math.sin(O);C.x=w*G,C.y=m*b,C.z=w*X,h.push(C.x,C.y,C.z),f.push(0,b,0),S.x=X*.5+.5,S.y=G*.5*b+.5,d.push(S.x,S.y),g++}for(let z=0;z<s;z++){let N=A+z,O=T+z;x===!0?u.push(O,O+1,N):u.push(O+1,O,N),I+=3}c.addGroup(p,I,x===!0?1:2),p+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},hs=class n extends an{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},bh=class n extends Ht{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new lt(r,3)),this.setAttribute("normal",new lt(r.slice(),3)),this.setAttribute("uv",new lt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let v=new F,x=new F,A=new F;for(let S=0;S<t.length;S+=3)d(t[S+0],v),d(t[S+1],x),d(t[S+2],A),l(v,x,A,_)}function l(_,v,x,A){let S=A+1,C=[];for(let I=0;I<=S;I++){C[I]=[];let w=_.clone().lerp(x,I/S),b=v.clone().lerp(x,I/S),T=S-I;for(let z=0;z<=T;z++)z===0&&I===S?C[I][z]=w:C[I][z]=w.clone().lerp(b,z/T)}for(let I=0;I<S;I++)for(let w=0;w<2*(S-I)-1;w++){let b=Math.floor(w/2);w%2===0?(f(C[I][b+1]),f(C[I+1][b]),f(C[I][b])):(f(C[I][b+1]),f(C[I+1][b+1]),f(C[I+1][b]))}}function c(_){let v=new F;for(let x=0;x<r.length;x+=3)v.x=r[x+0],v.y=r[x+1],v.z=r[x+2],v.normalize().multiplyScalar(_),r[x+0]=v.x,r[x+1]=v.y,r[x+2]=v.z}function u(){let _=new F;for(let v=0;v<r.length;v+=3){_.x=r[v+0],_.y=r[v+1],_.z=r[v+2];let x=m(_)/2/Math.PI+.5,A=p(_)/Math.PI+.5;a.push(x,1-A)}g(),h()}function h(){for(let _=0;_<a.length;_+=6){let v=a[_+0],x=a[_+2],A=a[_+4],S=Math.max(v,x,A),C=Math.min(v,x,A);S>.9&&C<.1&&(v<.2&&(a[_+0]+=1),x<.2&&(a[_+2]+=1),A<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,v){let x=_*3;v.x=e[x+0],v.y=e[x+1],v.z=e[x+2]}function g(){let _=new F,v=new F,x=new F,A=new F,S=new xe,C=new xe,I=new xe;for(let w=0,b=0;w<r.length;w+=9,b+=6){_.set(r[w+0],r[w+1],r[w+2]),v.set(r[w+3],r[w+4],r[w+5]),x.set(r[w+6],r[w+7],r[w+8]),S.set(a[b+0],a[b+1]),C.set(a[b+2],a[b+3]),I.set(a[b+4],a[b+5]),A.copy(_).add(v).add(x).divideScalar(3);let T=m(A);y(S,b+0,_,T),y(C,b+2,v,T),y(I,b+4,x,T)}}function y(_,v,x,A){A<0&&_.x===1&&(a[v]=_.x-1),x.x===0&&x.z===0&&(a[v]=A/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var Ls=class extends ao{constructor(e){super(e),this.uuid=os(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new ao().fromJSON(s))}return this}},Vy={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Cp(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,u,h,f,d;if(i&&(r=Yy(n,e,r,t)),n.length>80*t){o=c=n[0],l=u=n[1];for(let g=t;g<s;g+=t)h=n[g],f=n[g+1],h<o&&(o=h),f<l&&(l=f),h>c&&(c=h),f>u&&(u=f);d=Math.max(c-o,u-l),d=d!==0?32767/d:0}return oo(r,a,t,o,l,d,0),a}};function Cp(n,e,t,i,s){let r,a;if(s===s_(n,e,t,i)>0)for(r=e;r<t;r+=i)a=ep(r,n[r],n[r+1],a);else for(r=t-i;r>=e;r-=i)a=ep(r,n[r],n[r+1],a);return a&&kl(a,a.next)&&(co(a),a=a.next),a}function fr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(kl(t,t.next)||sn(t.prev,t,t.next)===0)){if(co(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function oo(n,e,t,i,s,r,a){if(!n)return;!a&&r&&jy(n,i,s,r);let o=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?Wy(n,i,s,r):Gy(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),co(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=qy(fr(n),e,t),oo(n,e,t,i,s,r,2)):a===2&&Xy(n,e,t,i,s,r):oo(fr(n),e,t,i,s,r,1);break}}}function Gy(n){let e=n.prev,t=n,i=n.next;if(sn(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,u=s<r?s<a?s:a:r<a?r:a,h=o<l?o<c?o:c:l<c?l:c,f=s>r?s>a?s:a:r>a?r:a,d=o>l?o>c?o:c:l>c?l:c,g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=d&&ia(s,o,r,l,a,c,g.x,g.y)&&sn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Wy(n,e,t,i){let s=n.prev,r=n,a=n.next;if(sn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,h=r.y,f=a.y,d=o<l?o<c?o:c:l<c?l:c,g=u<h?u<f?u:f:h<f?h:f,y=o>l?o>c?o:c:l>c?l:c,m=u>h?u>f?u:f:h>f?h:f,p=Eh(d,g,e,t,i),_=Eh(y,m,e,t,i),v=n.prevZ,x=n.nextZ;for(;v&&v.z>=p&&x&&x.z<=_;){if(v.x>=d&&v.x<=y&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&ia(o,u,l,h,c,f,v.x,v.y)&&sn(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=d&&x.x<=y&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&ia(o,u,l,h,c,f,x.x,x.y)&&sn(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=p;){if(v.x>=d&&v.x<=y&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&ia(o,u,l,h,c,f,v.x,v.y)&&sn(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=_;){if(x.x>=d&&x.x<=y&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&ia(o,u,l,h,c,f,x.x,x.y)&&sn(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function qy(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!kl(s,r)&&Pp(s,i,i.next,r)&&lo(s,r)&&lo(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),co(i),co(i.next),i=n=r),i=i.next}while(i!==n);return fr(i)}function Xy(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&t_(a,o)){let l=Ip(a,o);a=fr(a,a.next),l=fr(l,l.next),oo(a,e,t,i,s,r,0),oo(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Yy(n,e,t,i){let s=[],r,a,o,l,c;for(r=0,a=e.length;r<a;r++)o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=Cp(n,o,l,i,!1),c===c.next&&(c.steiner=!0),s.push(e_(c));for(s.sort(Zy),r=0;r<s.length;r++)t=$y(s[r],t);return t}function Zy(n,e){return n.x-e.x}function $y(n,e){let t=Ky(n,e);if(!t)return e;let i=Ip(t,n);return fr(i,i.next),fr(t,t.next)}function Ky(n,e){let t=e,i=-1/0,s,r=n.x,a=n.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let f=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>i&&(i=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,c=s.y,u=1/0,h;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&ia(a<c?r:i,a,l,c,a<c?i:r,a,t.x,t.y)&&(h=Math.abs(a-t.y)/(r-t.x),lo(t,n)&&(h<u||h===u&&(t.x>s.x||t.x===s.x&&Jy(s,t)))&&(s=t,u=h)),t=t.next;while(t!==o);return s}function Jy(n,e){return sn(n.prev,n,e.prev)<0&&sn(e.next,n,n.next)<0}function jy(n,e,t,i){let s=n;do s.z===0&&(s.z=Eh(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Qy(s)}function Qy(n){let e,t,i,s,r,a,o,l,c=1;do{for(t=n,n=null,r=null,a=0;t;){for(a++,i=t,o=0,e=0;e<c&&(o++,i=i.nextZ,!!i);e++);for(l=c;o>0||l>0&&i;)o!==0&&(l===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,o--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,c*=2}while(a>1);return n}function Eh(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function e_(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function ia(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function t_(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!n_(n,e)&&(lo(n,e)&&lo(e,n)&&i_(n,e)&&(sn(n.prev,n,e.prev)||sn(n,e.prev,e))||kl(n,e)&&sn(n.prev,n,n.next)>0&&sn(e.prev,e,e.next)>0)}function sn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function kl(n,e){return n.x===e.x&&n.y===e.y}function Pp(n,e,t,i){let s=sl(sn(n,e,t)),r=sl(sn(n,e,i)),a=sl(sn(t,i,n)),o=sl(sn(t,i,e));return!!(s!==r&&a!==o||s===0&&il(n,t,e)||r===0&&il(n,i,e)||a===0&&il(t,n,i)||o===0&&il(t,e,i))}function il(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function sl(n){return n>0?1:n<0?-1:0}function n_(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Pp(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function lo(n,e){return sn(n.prev,n,n.next)<0?sn(n,e,n.next)>=0&&sn(n,n.prev,e)>=0:sn(n,e,n.prev)<0||sn(n,n.next,e)<0}function i_(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Ip(n,e){let t=new Sh(n.i,n.x,n.y),i=new Sh(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function ep(n,e,t,i){let s=new Sh(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function co(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Sh(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function s_(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var eo=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];tp(e),np(i,e);let a=e.length;t.forEach(tp);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,np(i,t[l]);let o=Vy.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function tp(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function np(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var pr=class n extends Ht{constructor(e=new Ls([new xe(.5,.5),new xe(-.5,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new lt(s,3)),this.setAttribute("uv",new lt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:r_,v,x=!1,A,S,C,I;p&&(v=p.getSpacedPoints(u),x=!0,f=!1,A=p.computeFrenetFrames(u,!1),S=new F,C=new F,I=new F),f||(m=0,d=0,g=0,y=0);let w=o.extractPoints(c),b=w.shape,T=w.holes;if(!eo.isClockWise(b)){b=b.reverse();for(let se=0,ae=T.length;se<ae;se++){let U=T[se];eo.isClockWise(U)&&(T[se]=U.reverse())}}let N=eo.triangulateShape(b,T),O=b;for(let se=0,ae=T.length;se<ae;se++){let U=T[se];b=b.concat(U)}function X(se,ae,U){return ae||console.error("THREE.ExtrudeGeometry: vec does not exist"),se.clone().addScaledVector(ae,U)}let G=b.length,ue=N.length;function K(se,ae,U){let Fe,pe,Ne,Re=se.x-ae.x,at=se.y-ae.y,Ue=U.x-se.x,L=U.y-se.y,R=Re*Re+at*at,Z=Re*L-at*Ue;if(Math.abs(Z)>Number.EPSILON){let le=Math.sqrt(R),H=Math.sqrt(Ue*Ue+L*L),W=ae.x-at/le,ce=ae.y+Re/le,ne=U.x-L/H,Me=U.y+Ue/H,Qe=((ne-W)*L-(Me-ce)*Ue)/(Re*L-at*Ue);Fe=W+Re*Qe-se.x,pe=ce+at*Qe-se.y;let be=Fe*Fe+pe*pe;if(be<=2)return new xe(Fe,pe);Ne=Math.sqrt(be/2)}else{let le=!1;Re>Number.EPSILON?Ue>Number.EPSILON&&(le=!0):Re<-Number.EPSILON?Ue<-Number.EPSILON&&(le=!0):Math.sign(at)===Math.sign(L)&&(le=!0),le?(Fe=-at,pe=Re,Ne=Math.sqrt(R)):(Fe=Re,pe=at,Ne=Math.sqrt(R/2))}return new xe(Fe/Ne,pe/Ne)}let ye=[];for(let se=0,ae=O.length,U=ae-1,Fe=se+1;se<ae;se++,U++,Fe++)U===ae&&(U=0),Fe===ae&&(Fe=0),ye[se]=K(O[se],O[U],O[Fe]);let k=[],D,ie=ye.concat();for(let se=0,ae=T.length;se<ae;se++){let U=T[se];D=[];for(let Fe=0,pe=U.length,Ne=pe-1,Re=Fe+1;Fe<pe;Fe++,Ne++,Re++)Ne===pe&&(Ne=0),Re===pe&&(Re=0),D[Fe]=K(U[Fe],U[Ne],U[Re]);k.push(D),ie=ie.concat(D)}for(let se=0;se<m;se++){let ae=se/m,U=d*Math.cos(ae*Math.PI/2),Fe=g*Math.sin(ae*Math.PI/2)+y;for(let pe=0,Ne=O.length;pe<Ne;pe++){let Re=X(O[pe],ye[pe],Fe);te(Re.x,Re.y,-U)}for(let pe=0,Ne=T.length;pe<Ne;pe++){let Re=T[pe];D=k[pe];for(let at=0,Ue=Re.length;at<Ue;at++){let L=X(Re[at],D[at],Fe);te(L.x,L.y,-U)}}}let Ce=g+y;for(let se=0;se<G;se++){let ae=f?X(b[se],ie[se],Ce):b[se];x?(C.copy(A.normals[0]).multiplyScalar(ae.x),S.copy(A.binormals[0]).multiplyScalar(ae.y),I.copy(v[0]).add(C).add(S),te(I.x,I.y,I.z)):te(ae.x,ae.y,0)}for(let se=1;se<=u;se++)for(let ae=0;ae<G;ae++){let U=f?X(b[ae],ie[ae],Ce):b[ae];x?(C.copy(A.normals[se]).multiplyScalar(U.x),S.copy(A.binormals[se]).multiplyScalar(U.y),I.copy(v[se]).add(C).add(S),te(I.x,I.y,I.z)):te(U.x,U.y,h/u*se)}for(let se=m-1;se>=0;se--){let ae=se/m,U=d*Math.cos(ae*Math.PI/2),Fe=g*Math.sin(ae*Math.PI/2)+y;for(let pe=0,Ne=O.length;pe<Ne;pe++){let Re=X(O[pe],ye[pe],Fe);te(Re.x,Re.y,h+U)}for(let pe=0,Ne=T.length;pe<Ne;pe++){let Re=T[pe];D=k[pe];for(let at=0,Ue=Re.length;at<Ue;at++){let L=X(Re[at],D[at],Fe);x?te(L.x,L.y+v[u-1].y,v[u-1].x+U):te(L.x,L.y,h+U)}}}$(),ee();function $(){let se=s.length/3;if(f){let ae=0,U=G*ae;for(let Fe=0;Fe<ue;Fe++){let pe=N[Fe];re(pe[2]+U,pe[1]+U,pe[0]+U)}ae=u+m*2,U=G*ae;for(let Fe=0;Fe<ue;Fe++){let pe=N[Fe];re(pe[0]+U,pe[1]+U,pe[2]+U)}}else{for(let ae=0;ae<ue;ae++){let U=N[ae];re(U[2],U[1],U[0])}for(let ae=0;ae<ue;ae++){let U=N[ae];re(U[0]+G*u,U[1]+G*u,U[2]+G*u)}}i.addGroup(se,s.length/3-se,0)}function ee(){let se=s.length/3,ae=0;fe(O,ae),ae+=O.length;for(let U=0,Fe=T.length;U<Fe;U++){let pe=T[U];fe(pe,ae),ae+=pe.length}i.addGroup(se,s.length/3-se,1)}function fe(se,ae){let U=se.length;for(;--U>=0;){let Fe=U,pe=U-1;pe<0&&(pe=se.length-1);for(let Ne=0,Re=u+m*2;Ne<Re;Ne++){let at=G*Ne,Ue=G*(Ne+1),L=ae+Fe+at,R=ae+pe+at,Z=ae+pe+Ue,le=ae+Fe+Ue;ge(L,R,Z,le)}}}function te(se,ae,U){l.push(se),l.push(ae),l.push(U)}function re(se,ae,U){ve(se),ve(ae),ve(U);let Fe=s.length/3,pe=_.generateTopUV(i,s,Fe-3,Fe-2,Fe-1);He(pe[0]),He(pe[1]),He(pe[2])}function ge(se,ae,U,Fe){ve(se),ve(ae),ve(Fe),ve(ae),ve(U),ve(Fe);let pe=s.length/3,Ne=_.generateSideWallUV(i,s,pe-6,pe-3,pe-2,pe-1);He(Ne[0]),He(Ne[1]),He(Ne[3]),He(Ne[1]),He(Ne[2]),He(Ne[3])}function ve(se){s.push(l[se*3+0]),s.push(l[se*3+1]),s.push(l[se*3+2])}function He(se){r.push(se.x),r.push(se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return a_(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new _h[s.type]().fromJSON(s)),new n(i,e.options)}},r_={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],u=e[s*3+1];return[new xe(r,a),new xe(o,l),new xe(c,u)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],h=e[i*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],y=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new xe(a,1-l),new xe(c,1-h),new xe(f,1-g),new xe(y,1-p)]:[new xe(o,1-l),new xe(u,1-h),new xe(d,1-g),new xe(m,1-p)]}};function a_(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Pl=class n extends bh{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Il=class n extends Ht{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],u=[],h=e,f=(t-e)/s,d=new F,g=new xe;for(let y=0;y<=s;y++){for(let m=0;m<=i;m++){let p=r+m/i*a;d.x=h*Math.cos(p),d.y=h*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,u.push(g.x,g.y)}h+=f}for(let y=0;y<s;y++){let m=y*(i+1);for(let p=0;p<i;p++){let _=p+m,v=_,x=_+i+1,A=_+i+2,S=_+1;o.push(v,x,S),o.push(x,A,S)}}this.setIndex(o),this.setAttribute("position",new lt(l,3)),this.setAttribute("normal",new lt(c,3)),this.setAttribute("uv",new lt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Gn=class n extends Ht{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new F,f=new F,d=[],g=[],y=[],m=[];for(let p=0;p<=i;p++){let _=[],v=p/i,x=0;p===0&&a===0?x=.5/t:p===i&&l===Math.PI&&(x=-.5/t);for(let A=0;A<=t;A++){let S=A/t;h.x=-e*Math.cos(s+S*r)*Math.sin(a+v*o),h.y=e*Math.cos(a+v*o),h.z=e*Math.sin(s+S*r)*Math.sin(a+v*o),g.push(h.x,h.y,h.z),f.copy(h).normalize(),y.push(f.x,f.y,f.z),m.push(S+x,1-v),_.push(c++)}u.push(_)}for(let p=0;p<i;p++)for(let _=0;_<t;_++){let v=u[p][_+1],x=u[p][_],A=u[p+1][_],S=u[p+1][_+1];(p!==0||a>0)&&d.push(v,x,S),(p!==i-1||l<Math.PI)&&d.push(x,A,S)}this.setIndex(d),this.setAttribute("position",new lt(g,3)),this.setAttribute("normal",new lt(y,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var mr=class n extends Ht{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],c=[],u=new F,h=new F,f=new F;for(let d=0;d<=i;d++)for(let g=0;g<=s;g++){let y=g/s*r,m=d/i*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(y),h.y=(e+t*Math.cos(m))*Math.sin(y),h.z=t*Math.sin(m),o.push(h.x,h.y,h.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=s;g++){let y=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,_=(s+1)*d+g;a.push(y,m,_),a.push(m,p,_)}this.setIndex(a),this.setAttribute("position",new lt(o,3)),this.setAttribute("normal",new lt(l,3)),this.setAttribute("uv",new lt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var _t=class extends Ps{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vp,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},zs=class extends _t{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new xe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Mn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new qe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new qe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new qe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function rl(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function o_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var xa=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},wh=class extends xa{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qd,endingEnd:Qd}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ef:r=e,o=2*t-i;break;case tf:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ef:a=e,l=2*i-t;break;case tf:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-t)/(s-t),y=g*g,m=y*g,p=-f*m+2*f*y-f*g,_=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*g+1,v=(-1-d)*m+(1.5+d)*y+.5*g,x=d*m-d*y;for(let A=0;A!==o;++A)r[A]=p*a[u+A]+_*a[c+A]+v*a[l+A]+x*a[h+A];return r}},Th=class extends xa{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(s-t),h=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*h+a[l+f]*u;return r}},Ah=class extends xa{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Si=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=rl(t,this.TimeBufferType),this.values=rl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:rl(e.times,Array),values:rl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ah(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Th(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new wh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case hl:t=this.InterpolantFactoryMethodDiscrete;break;case Ku:t=this.InterpolantFactoryMethodLinear;break;case Lc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return hl;case this.InterpolantFactoryMethodLinear:return Ku;case this.InterpolantFactoryMethodSmooth:return Lc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&o_(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Lc,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let h=o*i,f=h-i,d=h+i;for(let g=0;g!==i;++g){let y=t[h+g];if(y!==t[f+g]||y!==t[d+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*i,f=a*i;for(let d=0;d!==i;++d)t[f+d]=t[h+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Si.prototype.TimeBufferType=Float32Array;Si.prototype.ValueBufferType=Float32Array;Si.prototype.DefaultInterpolation=Ku;var gr=class extends Si{constructor(e,t,i){super(e,t,i)}};gr.prototype.ValueTypeName="bool";gr.prototype.ValueBufferType=Array;gr.prototype.DefaultInterpolation=hl;gr.prototype.InterpolantFactoryMethodLinear=void 0;gr.prototype.InterpolantFactoryMethodSmooth=void 0;var Rh=class extends Si{};Rh.prototype.ValueTypeName="color";var Ch=class extends Si{};Ch.prototype.ValueTypeName="number";var Ph=class extends xa{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)pn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Dl=class extends Si{InterpolantFactoryMethodLinear(e){return new Ph(this.times,this.values,this.getValueSize(),e)}};Dl.prototype.ValueTypeName="quaternion";Dl.prototype.InterpolantFactoryMethodSmooth=void 0;var vr=class extends Si{constructor(e,t,i){super(e,t,i)}};vr.prototype.ValueTypeName="string";vr.prototype.ValueBufferType=Array;vr.prototype.DefaultInterpolation=hl;vr.prototype.InterpolantFactoryMethodLinear=void 0;vr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ih=class extends Si{};Ih.prototype.ValueTypeName="vector";var Dh=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],g=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null}}},l_=new Dh,Lh=class{constructor(e){this.manager=e!==void 0?e:l_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Lh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ll=class extends Lt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},zl=class extends Ll{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},du=new bt,ip=new F,sp=new F,zh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.map=null,this.mapPass=null,this.matrix=new bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ur,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new Wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;ip.setFromMatrixPosition(e.matrixWorld),t.position.copy(ip),sp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(sp),t.updateMatrixWorld(),du.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(du),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(du)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Nh=class extends zh{constructor(){super(new hr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Nl=class extends Ll{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new Nh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ns=class extends Ht{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Zh="\\[\\]\\.:\\/",c_=new RegExp("["+Zh+"]","g"),$h="[^"+Zh+"]",u_="[^"+Zh.replace("\\.","")+"]",h_=/((?:WC+[\/:])*)/.source.replace("WC",$h),d_=/(WCOD+)?/.source.replace("WCOD",u_),f_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$h),p_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$h),m_=new RegExp("^"+h_+d_+f_+p_+"$"),g_=["material","materials","bones","map"],Uh=class{constructor(e,t,i){let s=i||Qt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Qt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(c_,"")}static parseTrackName(e){let t=m_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);g_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Qt.Composite=Uh;Qt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Qt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Qt.prototype.GetterByBindingType=[Qt.prototype._getValue_direct,Qt.prototype._getValue_array,Qt.prototype._getValue_arrayElement,Qt.prototype._getValue_toArray];Qt.prototype.SetterByBindingTypeAndVersioning=[[Qt.prototype._setValue_direct,Qt.prototype._setValue_direct_setNeedsUpdate,Qt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_array,Qt.prototype._setValue_array_setNeedsUpdate,Qt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_arrayElement,Qt.prototype._setValue_arrayElement_setNeedsUpdate,Qt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_fromArray,Qt.prototype._setValue_fromArray_setNeedsUpdate,Qt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cb=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function Hi(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new Ht,c=0;for(let u=0;u<n.length;++u){let h=n[u],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(t){let u=0,h=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+u);u+=n[f].attributes.position.count}l.setIndex(h)}for(let u in r){let h=Dp(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in a){let h=a[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let y=0;y<a[u].length;++y)d.push(a[u][y][f]);let g=Dp(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function Dp(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),o=new rn(a,t,i),l=0;for(let c=0;c<n.length;++c){let u=n[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let f=0,d=u.count;f<d;f++)for(let g=0;g<t;g++){let y=u.getComponent(f,g);o.setComponent(f+h,g,y)}}else a.set(u.array,l);l+=u.count*t}return s!==void 0&&(o.gpuType=s),o}var Tt=n=>document.getElementById(n),_e=(n,e,t)=>n+(e-n)*t,oe=(n,e=0,t=1)=>Math.max(e,Math.min(t,n)),zt=(n,e,t)=>{let i=oe((t-n)/(e-n));return i*i*(3-2*i)},Rt=(n,e,t,i)=>_e(n,e,1-Math.exp(-t*i)),Bt=Math.PI/180;var Qp=3.28084,e0=1.94384,Ee=(n=0,e=0,t=0)=>new F(n,e,t),_c=Ee(1,0,0),qs=Ee(0,1,0),t0=Ee(0,0,1),Y=(n=1,e)=>e===void 0?Math.random()*n:n+Math.random()*(e-n),Mc=n=>()=>((n=n*16807%2147483647)-1)/2147483646,wr=()=>new Promise(n=>{let e=new MessageChannel;e.port1.onmessage=()=>n(),e.port2.postMessage(0)}),Xs=new URLSearchParams(location.search),xs=matchMedia("(pointer: coarse)").matches||Xs.has("touch"),Tr=(n,e)=>{Tt("load-msg")&&(Tt("load-msg").textContent=rt(n),Tt("load-fill").style.transform=`scaleX(${e})`)},bc=(()=>{let n={};try{n=JSON.parse(localStorage.getItem("canyon2")||"{}")}catch{n={}}let e=Object.assign({diff:"normal",quality:"auto",fps:"auto",time:"dusk",sens:1,invert:!1,vol:.5,music:.35,best:{}},n);return{o:e,save(){try{localStorage.setItem("canyon2",JSON.stringify(e))}catch{}}}})(),ot=bc.o,Na=Tt("c"),wt=new bl({canvas:Na,antialias:!1,powerPreference:"high-performance"});wt.setPixelRatio(1);wt.toneMapping=Fi;wt.shadowMap.enabled=!0;wt.shadowMap.type=Fh;wt.autoClear=!1;var Ri=wt.getContext(),mo=!!Ri.getExtension("OES_texture_float_linear")&&!Xs.has("nolin"),x_=!!Ri.getExtension("EXT_color_buffer_float"),gt=new ma,De=new $n(62,innerWidth/innerHeight,1.2,7e4),To={day:{key:"sky_day",u:.59509,elev:47.86,az:2.35,sun:[1,.93,.8],sunI:2.75,amb:[.4,.49,.64],ambI:.95,haze:[.5,.57,.66],hazeSun:[.88,.8,.66],fog:62e-6,skyMul:1.15,exp:.8,warm:.3,bounce:[.36,.2,.12]},dusk:{key:"sky_dusk",u:.59973,elev:15,realElev:7.69,az:2.75,sun:[1,.64,.34],sunI:3.1,amb:[.34,.42,.56],ambI:.85,haze:[.5,.47,.47],hazeSun:[.98,.56,.37],fog:85e-6,skyMul:.95,exp:1.12,warm:.6,bounce:[.34,.17,.09]}},Yi=Ee(0,1,0),Xn=new Nl(16777215,8);Xn.castShadow=!0;Xn.shadow.mapSize.set(2048,2048);Object.assign(Xn.shadow.camera,{left:-13,right:13,top:13,bottom:-13,near:10,far:90});Xn.shadow.bias=-6e-4;Xn.shadow.normalBias=.03;gt.add(Xn,Xn.target);var xo=new zl(11125731,9067068,.8);gt.add(xo);var rd={value:1};gt.fog=new El(10465472,5e-5);var yn={uSunDir:{value:Yi},uSunCol:{value:Ee(1,1,1)},uAmb:{value:Ee(1,1,1)},uBounce:{value:Ee()},uHaze:{value:Ee()},uHazeSun:{value:Ee()},uFog:{value:6e-5},uTime:{value:0},uFlashP:{value:[new Wt,new Wt]},uFlashC:{value:[Ee(),Ee()]},uJetSh:{value:null},uJetShM:{value:new bt}},Ua=`
${mo?"#define texF(t, u) texture2D(t, u)":`vec4 texF(highp sampler2D t, vec2 u){ vec2 s = vec2(textureSize(t, 0)), p = u*s - 0.5, f = fract(p); ivec2 i = ivec2(floor(p)), m = ivec2(s) - 1, z = ivec2(0);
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
`,ti={},y_=["cliff","cliff_nor","face","face_nor","ground","ground_nor","sand"],__=location.protocol==="file:",M_=null,Lp=()=>M_??=new Promise((n,e)=>{let t=document.createElement("script");t.src="assets/gfx.js",t.onload=()=>{n(window.__GFX),window.__GFX=null},t.onerror=()=>e(new Error(rt("assets/gfx.js 를 읽지 못했습니다"))),document.head.appendChild(t)});async function n0(n){if(ti[n])return;let e=n.startsWith("sky"),t=new Image,i=`assets/img/${xs&&!e?"small/":""}${n}.webp`;__&&(i=(await Lp())[n]),t.src=i;try{await t.decode()}catch{t.src=(await Lp())[n],await t.decode()}let s=new Vn(t);s.wrapS=s.wrapT=or,s.anisotropy=8,s.colorSpace=n.endsWith("_nor")||e?Li:fn,e&&(s.wrapT=Ni,s.generateMipmaps=!1,s.minFilter=Un),s.needsUpdate=!0,ti[n]=s}var b_=n=>Promise.all([...y_,To[n].key].map(n0)),E_=(()=>{let n=new Ht;return n.setAttribute("position",new lt([-1,-1,0,3,-1,0,-1,3,0],3)),n})(),S_=new hr(-1,1,1,-1,0,1),i0=new ma,Sd=new de(E_);Sd.frustumCulled=!1;i0.add(Sd);var Pr=(n,e,t={})=>new jt({uniforms:n,vertexShader:"varying vec2 vUv; void main(){ vUv = position.xy*0.5+0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:e,depthTest:!1,depthWrite:!1,...t});function Ar(n,e){Sd.material=n,wt.setRenderTarget(e),wt.render(i0,S_)}var Ol={keys:["붉은 협곡","불러오는 중","난이도","쉬움","보통","어려움","게임 모드","언어","붉은 요새 작전","협곡 끝 벙커 파괴","협곡 레이스","관문 통과 기록 경쟁","분지 공중전","몰려오는 적기 격추","자유 비행","적 없는 협곡 비행","한 번 더 눌러 출격","한 번 더 눌러 출발","한 번 더 눌러 교전","한 번 더 눌러 이륙","출격","출발","교전","이륙","설정","조작법","모드","시작","능선 위에는 미사일이 기다립니다. 협곡 바닥으로 숨어 60 km를 날아가 요새를 무너뜨리십시오.","관문을 놓치면 2초가 더해집니다. 벽과 바닥에 붙어 날수록 애프터버너가 빨리 찹니다.","한 번 추락하면 끝납니다. 공격을 막아낼 때마다 기체를 고치고 무장을 다시 채웁니다.","적도 미사일도 없습니다. 바위 아치와 철교 아래로 마음껏 날아 보십시오.","최고 기록 {0}","최고 점수 {0}","일시 정지","계속하기","지도","처음부터 다시","메인 화면","다시 하기","지도 닫기","조작 버튼","시간대","해 질 녘","한낮","화질","자동","최저","초당 프레임","낮음","중간","높음","조종 감도","상하 반전","전체 음량","음악","닫기","기총과 플레어가 저절로 나가고 미사일은 무제한입니다. 애프터버너가 아주 빨리 차고, 기체가 잘 돌며 벽을 알아서 피합니다. 받는 피해도 크게 줄어듭니다. 점수 0.2배.","표적이 조준선 가까이 오면 기총이 저절로 나갑니다. 애프터버너와 무기가 빨리 찹니다. 벽을 피하도록 도와주지만 정면으로 부딪치면 추락합니다. 점수 1배.","보조 없이 직접 조종하고 직접 쏩니다. 작전에서 네 번 추락하면 실패합니다. 점수 5배.","자동 기총과 플레어, 미사일 무제한, 점수 0.2배","자동 기총, 빠른 무기 충전, 점수 1배","보조 없이 직접 조종, 점수 5배","임무 완료","임무 실패","완주","전투 종료","새로운 최고 기록입니다.","수고하셨습니다.","세 번 넘게 추락했습니다. 난이도는 메인 화면에서 낮출 수 있습니다.","점수","임무 시간","격파","최고 연쇄","기총 명중률","추락","기록","놓친 관문","최고 속도","이전 최고","없음","버틴 공격","격추","생존 시간","{0}회","{0}차","{0}기","협곡 경로 계산","협곡 지형 생성","먼 산맥 생성","햇빛과 그림자 계산","바위 사진을 푸는 중","협곡을 깎는 중","햇빛을 계산하는 중","기체를 점검하는 중","실행하지 못했습니다. ","WebGL2 를 지원하지 않는 브라우저입니다.","이 기기의 그래픽 칩은 지형 계산을 지원하지 않습니다.","assets/gfx.js 를 읽지 못했습니다","진행 방향","초저공  충전 중","기체","애프터버너","무제한","관문 {0} / {1}","최고 {0}","연쇄 {0}  ×{1}","벙커까지 {0} km","{0}차 공격  남은 적 {1}","미사일 접근","{0} m   플레어","{0} m   X 플레어","상승","작전 구역 이탈","레이더 노출","지형 충돌","격추당함","곧 다시 출격합니다","조이스틱을 밀면 직접 조종합니다","마우스나 A D 키를 움직이면 직접 조종합니다","초저공 비행","폭탄 한 발에 {0}개 파괴","미사일 기만","미사일 회피","지형으로 미사일 회피","{0} 파괴","{0} 아래 통과","{0}차 공격 격퇴","관문 통과","관문 놓침  +2초","재출격  -500","소리 끔","소리 켬","시점: {0}","추적","근접 추적","조종석","바위 아치","철교","보급 트럭","대공포","지대공 미사일","레이더","연료 탱크","초계정","지휘 벙커","공격 헬기","적 전투기","붉은 늑대","1구역  강의 입구","2구역  좁은 목","3구역  기념비 분지","4구역  철교 협곡","5구역  연료 기지","6구역  악마의 목구멍","7구역  붉은 요새","지휘 벙커 파괴","협곡을 따라 지휘 벙커로 이동","적 에이스 격추","적기를 막아내십시오","관문을 통과해 최단 시간에 도달","관제","윙맨","이글 1, 여기는 관제. 협곡 끝의 지휘 벙커를 파괴하라. 능선 위로 올라가면 지대공 미사일에 노출된다.","벽과 지면에 붙어 날수록 애프터버너가 빨리 찬다.","전방에 보급 차량과 연료 탱크. 기총과 미사일 사용을 허가한다.","레이더 진지 확인. 대공포가 지키고 있다.","적 헬기 두 대, 협곡 안에서 정지 비행 중.","여기부터 좁아진다. 벽 간격 120미터. 속도를 조절해.","적기가 앞에 있다. 꼬리를 물어!","분지에 적 전투기 3기. 교전을 허가한다.","철교 아래로 통과하라. 강변 도로에 수송대가 이동 중이다.","6시 방향에 적기 2기! 감속해서 앞으로 보내.","연료 기지 진입. 탱크는 연쇄 폭발한다. 폭탄(G)이 효과적이다.","악마의 목구멍이다. 벽을 조심하고 끝까지 낮게 날아라.","뒤에 붙었다! 플레어(X)를 아끼지 마!","붉은 요새가 보인다. 벙커는 장갑이 두껍다. 폭탄을 떨어뜨려라.","벙커 파괴 확인. 잠깐, 고속으로 접근하는 적기가 있다.","붉은 늑대 격추. 임무 완료, 귀환하라.","내 하늘에서 살아 나갈 생각은 버려라.","분지 상공을 사수하라. 적기가 물결처럼 몰려온다.","붉은 늑대가 나타났다!","{0}차 공격. 전투기 {1}기.","{0}차 공격. 전투기 {1}기, 헬기 {2}대.","레이더에 포착됐다. 협곡 안으로 내려가!","비행","무기","시야","게임","기총","가속","미사일","폭탄","플레어","감속","표적","뒤 보기","시점","정지","소리","왼쪽","오른쪽","기수 ↓","기수 ↑","기체 방향","조종","조이스틱","위는 상승, 아래는 하강, 좌우는 선회. 끝까지 밀수록 크게 꺾이고, 손을 떼면 수평으로 돌아옵니다","애프터버너. 벽과 지면 가까이 날면 빨리 찹니다","급선회하거나 적을 앞으로 보낼 때","누르는 동안 발사. 쉬움과 보통에서는 표적이 조준선 가까이 오면 저절로 나갑니다","버튼이 붉게 켜지면 유도됩니다","하늘색 원에 떨어집니다","날아오는 미사일을 속입니다","다음 표적 고르기","추적, 근접 추적, 조종석","누르는 동안 뒤를 봅니다","작은 지도","누르면 게임이 멈추고 전체 지도가 열립니다. 다시 누르면 닫힙니다","마우스","노란 원을 움직이면 기체가 따라갑니다","좌우 선회","기수 내리기, 올리기","감속. 급선회하거나 적을 앞으로 보낼 때","방향키","W A S D와 같음","왼쪽 버튼","오른쪽 버튼","움직이기","기총. 쉬움과 보통에서는 표적이 조준선 가까이 오면 저절로 나갑니다","미사일. 표적 테두리가 붉어지면 유도됩니다","폭탄. 하늘색 원에 떨어집니다","플레어. 날아오는 미사일을 속입니다","표적 바꾸기","시점 바꾸기","누르는 동안 뒤 보기","전체 지도 열기, 닫기. 보는 동안 게임이 멈춥니다","소리 끄기, 켜기","왼쪽 스틱","게임패드","한/영","버튼 두 개 사이를 누르면 두 개가 함께 눌립니다. 휴대폰을 돌리면 화면 배치가 바뀝니다."],ar:["الوادي الأحمر","جارٍ التحميل","الصعوبة","سهل","عادي","صعب","طور اللعب","اللغة","القلعة الحمراء","دمّر المخبأ","سباق الوادي","اعبر البوابات","معركة جوية","اصمد أمام الموجات","طيران حر","بلا أعداء","اضغط مرة أخرى","اضغط مرة أخرى","اضغط مرة أخرى","اضغط مرة أخرى","إقلاع","انطلاق","اشتباك","تحليق","الإعدادات","التحكم","الطور","ابدأ","الصواريخ تترصد فوق القمم. ابقَ منخفضًا داخل الوادي مسافة 60 كم وأسقط القلعة.","كل بوابة تفوتك تضيف ثانيتين. حلّق قرب الجدران والأرض ليمتلئ الحارق اللاحق أسرع.","تحطم واحد ينهي المعركة. كل موجة تهزمها تصلح الطائرة وتعيد تعبئة أسلحتك.","لا أعداء ولا صواريخ. حلّق كما تشاء تحت الأقواس الصخرية والجسور.","الأفضل {0}","الأفضل {0}","إيقاف مؤقت","متابعة","الخريطة","إعادة من البداية","القائمة الرئيسية","العب مجددًا","إغلاق الخريطة","أزرار التحكم","وقت اليوم","الغروب","الظهيرة","الرسوم","تلقائي","الأدنى","الإطارات في الثانية","منخفض","متوسط","عالٍ","الحساسية","عكس الأعلى والأسفل","مستوى الصوت","الموسيقى","إغلاق","المدفع والشعلات تنطلق تلقائيًا والصواريخ لا تنفد. يمتلئ الحارق اللاحق بسرعة كبيرة، وتنعطف الطائرة بحدة وتتجنب الجدران بنفسها. تتلقى ضررًا أقل بكثير. النقاط ×0.2.","يطلق المدفع تلقائيًا عندما يقترب هدف من المنظار. يمتلئ الحارق اللاحق والأسلحة بسرعة. تحصل على مساعدة لتجنب الجدران، لكن الاصطدام المباشر يعني التحطم. النقاط ×1.","بلا مساعدة: أنت من يقود ويطلق. في «القلعة الحمراء» تفشل المهمة عند التحطم الرابع. النقاط ×5.","مدفع وشعلات تلقائية، صواريخ بلا حد، النقاط ×0.2","مدفع تلقائي، تعبئة سريعة، النقاط ×1","بلا مساعدة، النقاط ×5","اكتملت المهمة","فشلت المهمة","وصلت إلى النهاية","انتهت المعركة","رقم شخصي جديد.","طيران رائع.","تحطمت أكثر من ثلاث مرات. يمكنك خفض الصعوبة من القائمة الرئيسية.","النقاط","زمن المهمة","الأهداف المدمرة","أفضل سلسلة","دقة المدفع","مرات التحطم","الزمن","البوابات الفائتة","السرعة القصوى","الرقم السابق","لا يوجد","الموجات المهزومة","الطائرات المسقطة","زمن الصمود","{0}","{0}","{0}","رسم مسار الوادي","تشكيل التضاريس","رفع الجبال البعيدة","حساب الضوء والظل","فك صور الصخور","نحت الوادي","حساب ضوء الشمس","فحص الطائرة","تعذر التشغيل. ","هذا المتصفح لا يدعم WebGL2.","شريحة الرسوم في هذا الجهاز لا تستطيع إنشاء التضاريس.","تعذرت قراءة assets/gfx.js","من هنا","طيران منخفض  جارٍ الشحن","الهيكل","الحارق اللاحق","بلا حد","البوابة {0} من {1}","الأفضل {0}","سلسلة {0}  ×{1}","{0} كم إلى المخبأ","الموجة {0}  الأعداء الباقون {1}","صاروخ قادم","{0} م   شعلة","{0} م   شعلة X","ارتفع!","أنت تغادر المنطقة","رصدك الرادار","تحطمت الطائرة","أُسقطت طائرتك","ستعود إلى الجو بعد لحظات","حرّك العصا لتتولى القيادة","حرّك الفأرة أو اضغط A أو D لتتولى القيادة","طيران منخفض","{0} أهداف بقنبلة واحدة","خُدع الصاروخ","تفاديت الصاروخ","اصطدم الصاروخ بالتضاريس","تم تدمير: {0}","عبرت تحت: {0}","هُزمت الموجة {0}","عبرت البوابة","فاتتك البوابة  +2 ث","إقلاع جديد  -500","الصوت متوقف","الصوت يعمل","المنظور: {0}","مطاردة","مطاردة قريبة","قمرة القيادة","قوس صخري","جسر","شاحنة إمداد","مدفع مضاد للطائرات","منصة صواريخ","رادار","خزان وقود","زورق دورية","مخبأ القيادة","مروحية هجومية","مقاتلة معادية","الذئب الأحمر","القطاع 1  مصب النهر","القطاع 2  المضايق","القطاع 3  حوض النُّصُب","القطاع 4  وادي الجسور","القطاع 5  مستودع الوقود","القطاع 6  حلق الشيطان","القطاع 7  القلعة الحمراء","دمّر مخبأ القيادة","اتبع الوادي إلى مخبأ القيادة","أسقط الطيار المعادي الأبرع","اصمد أمام المقاتلات المعادية","اعبر كل البوابات في أقصر وقت","المراقبة","المرافق","نسر 1، هنا المراقبة. دمّر مخبأ القيادة في نهاية الوادي. إذا صعدت فوق القمم كشفتك صواريخهم.","حلّق قرب الجدران والأرض. هذا يشحن الحارق اللاحق.","شاحنات إمداد وخزانات وقود أمامك. المدفع والصواريخ مسموح بها.","موقع رادار في مرمى البصر. تحميه مدافع مضادة للطائرات.","مروحيتان معاديتان تحومان في الوادي.","يضيق الوادي من هنا. 120 مترًا بين الجدارين. انتبه لسرعتك.","عدو أمامك. الحق بذيله!","ثلاث مقاتلات معادية في الحوض. الاشتباك مسموح.","مُرّ من تحت الجسر. هناك قافلة على طريق النهر.","عدوان خلفك! اكبح ودعهما يتجاوزانك.","ندخل مستودع الوقود. الخزانات تنفجر تباعًا. القنابل (G) فعالة هنا.","هذا حلق الشيطان. انتبه للجدران وابقَ منخفضًا طوال الطريق.","عدو على ذيلك! لا تبخل بالشعلات (X)!","القلعة الحمراء أمامك. المخبأ شديد التحصين. ألقِ قنابلك.","دُمّر المخبأ. انتظر، عدو يقترب بسرعة.","سقط الذئب الأحمر. اكتملت المهمة، عد إلى القاعدة.","لن تغادر سمائي حيًا.","احمِ سماء الحوض. إنهم قادمون على موجات.","وصل الذئب الأحمر!","الموجة {0}. المقاتلات: {1}.","الموجة {0}. المقاتلات: {1}، المروحيات: {2}.","رصدك الرادار. انزل إلى الوادي!","الطيران","الأسلحة","الرؤية","اللعبة","مدفع","تسارع","صاروخ","قنبلة","شعلة","كبح","هدف","خلف","منظور","إيقاف","صوت","يسار","يمين","الأنف ↓","الأنف ↑","توجيه","توجيه","العصا","للأعلى تصعد، للأسفل تهبط، وللجانبين تنعطف. ادفع أكثر لانعطاف أشد، واتركها لتستوي الطائرة","الحارق اللاحق. يمتلئ أسرع قرب الجدران والأرض","للانعطاف الحاد أو لجعل العدو يتجاوزك","يطلق ما دمت تضغط. في السهل والعادي يطلق تلقائيًا قرب الهدف","يلاحق الهدف عندما يصبح الزر أحمر","تسقط داخل الدائرة الزرقاء الفاتحة","تخدع الصواريخ القادمة","اختيار الهدف التالي","مطاردة، مطاردة قريبة، قمرة القيادة","النظر إلى الخلف ما دمت تضغط","الخريطة الصغيرة","اضغط لإيقاف اللعبة وفتح الخريطة الكاملة. اضغط مرة أخرى لإغلاقها","الفأرة","حرّك الدائرة الصفراء فتتبعها الطائرة","الانعطاف يسارًا، يمينًا","الأنف للأسفل، للأعلى","كبح. للانعطاف الحاد أو لجعل العدو يتجاوزك","مفاتيح الأسهم","مثل W A S D","الزر الأيسر","الزر الأيمن","تحريك","المدفع. في السهل والعادي يطلق تلقائيًا قرب الهدف","صاروخ. يلاحق الهدف عندما يصبح الإطار أحمر","قنبلة. تسقط داخل الدائرة الزرقاء الفاتحة","شعلة. تخدع الصواريخ القادمة","تبديل الهدف","تبديل المنظور","النظر إلى الخلف ما دمت تضغط","فتح الخريطة الكاملة أو إغلاقها. تتوقف اللعبة أثناء ذلك","إيقاف الصوت، تشغيله","العصا اليسرى","يد التحكم","اللغة","اضغط بين زرين لتشغيلهما معًا. أدِر الهاتف لتغيير ترتيب الأزرار."],de:["Roter Canyon","Wird geladen","Schwierigkeit","Leicht","Normal","Schwer","Spielmodus","Sprache","Rote Festung","Bunker zerstören","Canyon-Rennen","Tore durchfliegen","Luftkampf","Wellen abwehren","Freiflug","Keine Gegner","Nochmal tippen","Nochmal tippen","Nochmal tippen","Nochmal tippen","Abheben","Los","Angreifen","Fliegen","Einstellungen","Steuerung","Modus","Start","Über den Graten lauern Raketen. Bleib 60 km lang tief im Canyon und bring die Festung zu Fall.","Jedes verfehlte Tor kostet 2 Sekunden. Flieg dicht an Wänden und Boden, dann lädt der Nachbrenner schneller.","Ein Absturz beendet den Kampf. Jede besiegte Welle repariert den Jet und lädt deine Waffen nach.","Keine Gegner, keine Raketen. Flieg nach Lust und Laune unter Felsbögen und Brücken hindurch.","Rekord {0}","Rekord {0}","Pause","Weiter","Karte","Neu starten","Hauptmenü","Nochmal spielen","Karte schließen","Steuertasten","Tageszeit","Abend","Mittag","Grafik","Auto","Minimal","Bilder pro Sekunde","Niedrig","Mittel","Hoch","Empfindlichkeit","Höhenruder umkehren","Lautstärke","Musik","Schließen","Kanone und Täuschkörper feuern von selbst, Raketen gehen nie aus. Der Nachbrenner lädt sehr schnell, der Jet dreht eng und weicht Wänden selbst aus. Du nimmst viel weniger Schaden. Punkte ×0,2.","Die Kanone feuert von selbst, wenn ein Ziel nahe am Visier ist. Nachbrenner und Waffen laden schnell nach. Eine Hilfe hält dich von Wänden fern, aber ein Frontalaufprall ist ein Absturz. Punkte ×1.","Keine Hilfen: Du fliegst und schießt selbst. In „Rote Festung“ scheitert der Einsatz beim vierten Absturz. Punkte ×5.","Auto-Kanone, endlos Raketen, Punkte ×0,2","Auto-Kanone, schnelles Laden, Punkte ×1","Keine Hilfen, Punkte ×5","Einsatz erfüllt","Einsatz gescheitert","Im Ziel","Kampf vorbei","Neuer persönlicher Rekord.","Gut geflogen.","Du bist mehr als dreimal abgestürzt. Im Hauptmenü kannst du die Schwierigkeit senken.","Punkte","Einsatzzeit","Zerstört","Beste Serie","Trefferquote","Abstürze","Zeit","Verfehlte Tore","Höchsttempo","Bisheriger Rekord","Keiner","Besiegte Wellen","Abschüsse","Überlebte Zeit","{0}","{0}","{0}","Canyon wird geplant","Gelände wird geformt","Ferne Berge entstehen","Licht und Schatten werden berechnet","Felsfotos werden entpackt","Canyon wird gegraben","Sonnenlicht wird berechnet","Jet wird überprüft","Start fehlgeschlagen. ","Dieser Browser unterstützt WebGL2 nicht.","Der Grafikchip dieses Geräts kann das Gelände nicht erzeugen.","assets/gfx.js konnte nicht gelesen werden","Hier entlang","Tiefflug  lädt","Rumpf","Nachbrenner","Unbegrenzt","Tor {0} / {1}","Rekord {0}","Serie {0}  ×{1}","{0} km bis zum Bunker","Welle {0}  Gegner übrig {1}","Rakete im Anflug","{0} m   Täuschkörper","{0} m   X Täuschkörper","Hochziehen!","Du verlässt das Gebiet","Vom Radar erfasst","Abgestürzt","Abgeschossen","Gleich wieder in der Luft","Bewege den Stick, um selbst zu steuern","Bewege die Maus oder drücke A oder D, um selbst zu steuern","Tiefflug","{0} Treffer mit einer Bombe","Rakete getäuscht","Rakete ausgewichen","Rakete ins Gelände gelenkt","{0} zerstört","Durchflogen: {0}","Welle {0} besiegt","Tor geschafft","Tor verfehlt  +2 s","Neustart  -500","Ton aus","Ton an","Ansicht: {0}","Verfolger","Verfolger nah","Cockpit","Felsbogen","Brücke","Versorgungslaster","Flugabwehrkanone","Raketenstellung","Radar","Treibstofftank","Patrouillenboot","Kommandobunker","Kampfhubschrauber","Feindlicher Jäger","Roter Wolf","Abschnitt 1  Flussmündung","Abschnitt 2  Die Engen","Abschnitt 3  Becken der Monumente","Abschnitt 4  Brückencanyon","Abschnitt 5  Treibstofflager","Abschnitt 6  Teufelsschlund","Abschnitt 7  Rote Festung","Zerstöre den Kommandobunker","Folge dem Canyon zum Kommandobunker","Schieß das feindliche Ass ab","Wehre die feindlichen Jäger ab","Durchflieg alle Tore so schnell wie möglich","Leitstelle","Flügelmann","Adler 1, hier Leitstelle. Zerstöre den Kommandobunker am Ende des Canyons. Über den Graten erfassen dich ihre Raketen.","Flieg dicht an Wänden und Boden. Das lädt den Nachbrenner auf.","Laster und Treibstofftanks voraus. Kanone und Raketen sind frei.","Radarstellung in Sicht. Flugabwehrkanonen decken sie.","Zwei feindliche Hubschrauber schweben im Canyon.","Ab hier wird es eng. 120 Meter von Wand zu Wand. Achte auf dein Tempo.","Gegner voraus. Häng dich an sein Heck!","Drei feindliche Jäger im Becken. Angriff frei.","Flieg unter der Brücke durch. Auf der Uferstraße fährt ein Konvoi.","Zwei Gegner hinter dir! Bremsen und vorbeiziehen lassen.","Wir erreichen das Treibstofflager. Die Tanks explodieren in Ketten. Bomben (G) wirken gut.","Das ist der Teufelsschlund. Achte auf die Wände und bleib durchweg tief.","Einer hängt an deinem Heck! Spar nicht an Täuschkörpern (X)!","Rote Festung in Sicht. Der Bunker ist schwer gepanzert. Wirf deine Bomben ab.","Bunker zerstört. Warte, ein Gegner nähert sich schnell.","Roter Wolf ist abgeschossen. Einsatz erfüllt, komm nach Hause.","Du verlässt meinen Himmel nicht lebend.","Halte den Himmel über dem Becken. Sie kommen in Wellen.","Roter Wolf ist da!","Welle {0}. Jäger: {1}.","Welle {0}. Jäger: {1}, Hubschrauber: {2}.","Das Radar hat dich. Zurück runter in den Canyon!","Fliegen","Waffen","Ansicht","Spiel","Kanone","Schub","Rakete","Bombe","Flare","Bremse","Ziel","Zurück","Ansicht","Pause","Ton","Links","Rechts","Nase ↓","Nase ↑","Lenken","Lenken","Stick","Oben steigt, unten sinkt, seitlich lenkt. Weiter drücken lenkt stärker; loslassen richtet den Jet aus","Nachbrenner. Lädt nahe an Wänden und Boden schneller","Für enge Kurven oder um einen Gegner vorbeizulassen","Feuert, solange du drückst. Bei Leicht und Normal nahe am Ziel von selbst","Verfolgt das Ziel, sobald die Taste rot ist","Schlägt im hellblauen Kreis ein","Täuscht anfliegende Raketen","Nächstes Ziel wählen","Verfolger, nah, Cockpit","Blick nach hinten, solange du drückst","Kleine Karte","Tippen pausiert und öffnet die große Karte. Nochmal tippen schließt sie","Maus","Bewege den gelben Kreis, der Jet folgt","Nach links, rechts drehen","Nase runter, hoch","Bremse. Für enge Kurven oder um einen Gegner vorbeizulassen","Pfeiltasten","Wie W A S D","Linke Taste","Rechte Taste","Bewegen","Kanone. Bei Leicht und Normal feuert sie nahe am Ziel von selbst","Rakete. Verfolgt das Ziel, sobald der Rahmen rot ist","Bombe. Schlägt im hellblauen Kreis ein","Täuschkörper. Lenkt anfliegende Raketen ab","Ziel wechseln","Ansicht wechseln","Blick nach hinten, solange du drückst","Große Karte öffnen oder schließen. Das Spiel pausiert dabei","Ton aus, an","Linker Stick","Gamepad","Sprache","Drücke zwischen zwei Tasten, um beide auszulösen. Dreh das Handy, um die Anordnung zu ändern."],en:["Red Canyon","Loading","Difficulty","Easy","Normal","Hard","Game mode","Language","Red Fortress","Bomb the bunker","Canyon Race","Race the gates","Basin Battle","Hold off waves","Free Flight","No enemies","Tap again to go","Tap again to go","Tap again to go","Tap again to go","Launch","Start","Engage","Take off","Settings","Controls","Mode","Start","Missiles wait above the ridges. Stay low in the canyon for 60 km and bring down the fortress.","Each missed gate adds 2 seconds. Fly close to the walls and floor to refill the afterburner faster.","One crash ends the fight. Each wave you beat repairs the jet and reloads your weapons.","No enemies and no missiles. Fly under the rock arches and bridges as you please.","Best {0}","Best {0}","Paused","Resume","Map","Restart","Main menu","Play again","Close map","Control buttons","Time of day","Dusk","Midday","Graphics","Auto","Lowest","Frames per second","Low","Medium","High","Sensitivity","Invert pitch","Volume","Music","Close","The gun and flares fire on their own and missiles never run out. The afterburner refills very fast, and the jet turns sharply and avoids walls by itself. You take much less damage. Score ×0.2.","The gun fires on its own when a target nears the sight. The afterburner and weapons refill quickly. You get help avoiding walls, but a head-on hit is a crash. Score ×1.","No assists: you do all the flying and shooting. In Red Fortress, the fourth crash fails the mission. Score ×5.","Auto gun and flares, endless missiles, score ×0.2","Auto gun, fast reloads, score ×1","No assists, score ×5","Mission complete","Mission failed","Finished","Battle over","New personal best.","Well flown.","You crashed more than three times. You can lower the difficulty on the main menu.","Score","Mission time","Destroyed","Best chain","Gun accuracy","Crashes","Time","Missed gates","Top speed","Previous best","None","Waves beaten","Shot down","Time survived","{0}","{0}","{0}","Plotting the canyon","Shaping the canyon","Raising distant mountains","Working out light and shadow","Unpacking rock photos","Carving the canyon","Working out the sunlight","Checking the jet","Could not start. ","This browser does not support WebGL2.","This device’s graphics chip cannot build the terrain.","Could not read assets/gfx.js","This way","Low pass  charging","Hull","Afterburner","Unlimited","Gate {0} / {1}","Best {0}","Chain {0}  ×{1}","{0} km to the bunker","Wave {0}  Enemies left {1}","Missile incoming","{0} m   Flare","{0} m   X Flare","Pull up","Leaving the area","Seen by radar","Crashed","Shot down","Back in the air shortly","Push the stick to take control","Move the mouse or press A or D to take control","Low pass","{0} kills with one bomb","Missile decoyed","Missile dodged","Missile hit terrain","{0} destroyed","Flew under the {0}","Wave {0} beaten","Gate cleared","Gate missed  +2 s","Relaunch  -500","Sound off","Sound on","View: {0}","Chase","Close chase","Cockpit","rock arch","bridge","Supply truck","AA gun","SAM site","Radar","Fuel tank","Patrol boat","Command bunker","Gunship","Enemy fighter","Red Wolf","Sector 1  River Mouth","Sector 2  The Narrows","Sector 3  Monument Basin","Sector 4  Bridge Canyon","Sector 5  Fuel Depot","Sector 6  Devil’s Throat","Sector 7  Red Fortress","Destroy the command bunker","Follow the canyon to the command bunker","Shoot down the enemy ace","Hold off the enemy fighters","Clear every gate in the shortest time","Control","Wingman","Eagle 1, this is Control. Destroy the command bunker at the end of the canyon. Above the ridges, their SAMs can see you.","Fly close to the walls and ground. It refills your afterburner.","Supply trucks and fuel tanks ahead. Guns and missiles are cleared.","Radar site in view. AA guns are covering it.","Two enemy helicopters hovering in the canyon.","It gets narrow from here. 120 meters wall to wall. Watch your speed.","Bandit ahead. Get on its tail!","Three enemy fighters in the basin. You are cleared to engage.","Fly under the bridge. A convoy is moving on the river road.","Two bandits at your six! Brake and let them overshoot.","Entering the fuel depot. The tanks blow up in chains. Bombs (G) work well.","This is Devil’s Throat. Watch the walls and stay low all the way.","One on your tail! Don’t save your flares (X)!","Red Fortress in sight. The bunker is heavily armored. Drop your bombs.","Bunker destroyed. Wait, a bandit is closing in fast.","Red Wolf is down. Mission complete, come home.","You will not leave my sky alive.","Hold the sky over the basin. They are coming in waves.","Red Wolf is here!","Wave {0}. Fighters: {1}.","Wave {0}. Fighters: {1}, helicopters: {2}.","Radar has you. Get back down in the canyon!","Flying","Weapons","View","Game","Gun","Boost","Missile","Bomb","Flare","Brake","Target","Rear","View","Pause","Sound","Left","Right","Nose ↓","Nose ↑","Steer","Steer","Stick","Up climbs, down dives, left and right turn. Push further to turn harder; let go to level out","Afterburner. Refills faster near walls and the ground","For tight turns, or to make an enemy overshoot","Fires while held. On Easy and Normal it fires on its own near a target","Homes in once the button turns red","Lands in the light blue circle","Fools incoming missiles","Pick the next target","Chase, close chase, cockpit","Look back while held","Small map","Tap to pause and open the full map. Tap again to close it","Mouse","Move the yellow circle and the jet follows","Turn left, right","Nose down, up","Brake. For tight turns, or to make an enemy overshoot","Arrow keys","Same as W A S D","Left button","Right button","Move","Gun. On Easy and Normal it fires on its own near a target","Missile. Homes in once the target frame turns red","Bomb. Lands in the light blue circle","Flare. Fools incoming missiles","Switch target","Change view","Look back while held","Open or close the full map. The game pauses meanwhile","Sound off, on","Left stick","Gamepad","Lang","Press between two buttons to press both. Turn the phone to change the layout."],es:["Cañón Rojo","Cargando","Dificultad","Fácil","Normal","Difícil","Modo de juego","Idioma","Fortaleza Roja","Destruye el búnker","Carrera del Cañón","Cruza las puertas","Combate aéreo","Resiste las oleadas","Vuelo libre","Sin enemigos","Toca otra vez","Toca otra vez","Toca otra vez","Toca otra vez","Despegar","Salir","Combatir","Volar","Ajustes","Controles","Modo","Empezar","Los misiles esperan sobre las crestas. Vuela bajo por el cañón durante 60 km y derriba la fortaleza.","Cada puerta fallada suma 2 segundos. Vuela pegado a las paredes y al suelo para recargar antes la poscombustión.","Si te estrellas, se acaba. Cada oleada superada repara el avión y recarga tus armas.","Sin enemigos ni misiles. Vuela a tu aire bajo los arcos de roca y los puentes.","Récord {0}","Récord {0}","En pausa","Continuar","Mapa","Reiniciar","Menú principal","Jugar otra vez","Cerrar el mapa","Botones de control","Hora del día","Atardecer","Mediodía","Gráficos","Auto","Mínimo","Fotogramas por segundo","Bajo","Medio","Alto","Sensibilidad","Invertir cabeceo","Volumen","Música","Cerrar","El cañón y las bengalas se disparan solos y los misiles no se acaban. La poscombustión se recarga muy rápido, y el avión gira con fuerza y esquiva las paredes por sí mismo. Recibes mucho menos daño. Puntos ×0,2.","El cañón dispara solo cuando un objetivo se acerca a la mira. La poscombustión y las armas se recargan rápido. Tienes ayuda para evitar las paredes, pero un choque frontal te derriba. Puntos ×1.","Sin ayudas: tú pilotas y disparas. En Fortaleza Roja, la cuarta caída hace fracasar la misión. Puntos ×5.","Cañón y bengalas automáticos, misiles sin fin, puntos ×0,2","Cañón automático, recarga rápida, puntos ×1","Sin ayudas, puntos ×5","Misión cumplida","Misión fallida","Meta alcanzada","Fin del combate","Nuevo récord personal.","Buen vuelo.","Te has estrellado más de tres veces. Puedes bajar la dificultad en el menú principal.","Puntos","Tiempo de misión","Destruidos","Mejor cadena","Puntería del cañón","Caídas","Tiempo","Puertas falladas","Velocidad máxima","Récord anterior","Ninguno","Oleadas superadas","Derribos","Tiempo resistido","{0}","{0}","{0}","Trazando el cañón","Formando el terreno","Levantando montañas lejanas","Calculando luces y sombras","Desempaquetando las fotos de roca","Excavando el cañón","Calculando la luz del sol","Revisando el avión","No se pudo iniciar. ","Este navegador no es compatible con WebGL2.","El chip gráfico de este dispositivo no puede generar el terreno.","No se pudo leer assets/gfx.js","Por aquí","Vuelo rasante  recargando","Fuselaje","Poscombustión","Sin límite","Puerta {0} / {1}","Récord {0}","Cadena {0}  ×{1}","{0} km hasta el búnker","Oleada {0}  Enemigos {1}","Misil en camino","{0} m   Bengala","{0} m   X Bengala","¡Sube!","Saliendo de la zona","Detectado por el radar","Te has estrellado","Derribado","Vuelves al aire enseguida","Mueve la palanca para tomar el control","Mueve el ratón o pulsa A o D para tomar el control","Vuelo rasante","{0} bajas con una bomba","Misil desviado","Misil esquivado","El misil dio en el terreno","{0}: destruido","Pasaste bajo el {0}","Oleada {0} superada","Puerta superada","Puerta fallada  +2 s","Nuevo despegue  -500","Sonido desactivado","Sonido activado","Vista: {0}","Persecución","Persecución cercana","Cabina","arco de roca","puente","Camión de suministros","Cañón antiaéreo","Lanzamisiles","Radar","Depósito de combustible","Patrullera","Búnker de mando","Helicóptero de ataque","Caza enemigo","Lobo Rojo","Sector 1  Boca del río","Sector 2  Los Estrechos","Sector 3  Cuenca de los Monumentos","Sector 4  Cañón de los Puentes","Sector 5  Depósito de combustible","Sector 6  Garganta del Diablo","Sector 7  Fortaleza Roja","Destruye el búnker de mando","Sigue el cañón hasta el búnker de mando","Derriba al as enemigo","Resiste a los cazas enemigos","Cruza todas las puertas en el menor tiempo","Control","Escolta","Águila 1, aquí Control. Destruye el búnker de mando al final del cañón. Por encima de las crestas te verán sus misiles.","Vuela pegado a las paredes y al suelo. Recarga la poscombustión.","Camiones y depósitos de combustible delante. Cañón y misiles autorizados.","Radar a la vista. Lo protegen cañones antiaéreos.","Dos helicópteros enemigos en vuelo estacionario en el cañón.","Aquí se estrecha. 120 metros de pared a pared. Cuidado con la velocidad.","Enemigo delante. ¡Ponte a su cola!","Tres cazas enemigos en la cuenca. Puedes atacar.","Pasa por debajo del puente. Un convoy avanza por la carretera del río.","¡Dos enemigos a tus seis! Frena y deja que te pasen.","Entrando en el depósito de combustible. Los tanques estallan en cadena. Las bombas (G) van bien.","Esta es la Garganta del Diablo. Ojo con las paredes y no subas en ningún momento.","¡Tienes uno a la cola! ¡No te guardes las bengalas (X)!","Fortaleza Roja a la vista. El búnker tiene mucho blindaje. Suelta las bombas.","Búnker destruido. Espera, un enemigo se acerca muy rápido.","Lobo Rojo ha caído. Misión cumplida, vuelve a casa.","No saldrás vivo de mi cielo.","Defiende el cielo de la cuenca. Vienen en oleadas.","¡Ha llegado Lobo Rojo!","Oleada {0}. Cazas: {1}.","Oleada {0}. Cazas: {1}, helicópteros: {2}.","El radar te ve. ¡Vuelve a bajar al cañón!","Vuelo","Armas","Vista","Juego","Cañón","Turbo","Misil","Bomba","Bengala","Freno","Blanco","Atrás","Vista","Pausa","Sonido","Izq.","Der.","Bajar","Subir","Dirigir","Dirigir","Palanca","Arriba sube, abajo baja, a los lados gira. Empuja más para girar más; suelta para nivelar","Poscombustión. Se recarga antes cerca de las paredes y del suelo","Para giros cerrados o para que un enemigo te adelante","Dispara mientras lo mantienes. En Fácil y Normal dispara solo cerca de un objetivo","Persigue al objetivo cuando el botón se pone rojo","Cae en el círculo celeste","Engaña a los misiles que vienen","Elige el siguiente objetivo","Persecución, cercana, cabina","Mira atrás mientras lo mantienes","Mapa pequeño","Tócalo para pausar y abrir el mapa completo. Tócalo otra vez para cerrarlo","Ratón","Mueve el círculo amarillo y el avión lo sigue","Girar a la izquierda, derecha","Morro abajo, arriba","Freno. Para giros cerrados o para que un enemigo te adelante","Flechas","Igual que W A S D","Botón izquierdo","Botón derecho","Mover","Cañón. En Fácil y Normal dispara solo cerca de un objetivo","Misil. Persigue al objetivo cuando el marco se pone rojo","Bomba. Cae en el círculo celeste","Bengala. Engaña a los misiles que vienen","Cambiar de objetivo","Cambiar de vista","Mirar atrás mientras lo mantienes","Abrir o cerrar el mapa completo. El juego se pausa mientras tanto","Sonido sí, no","Palanca izquierda","Mando","Idioma","Pulsa entre dos botones para usar los dos. Gira el teléfono para cambiar la disposición."],fr:["Canyon Rouge","Chargement","Difficulté","Facile","Normal","Difficile","Mode de jeu","Langue","Forteresse Rouge","Détruisez le bunker","Course du Canyon","Franchissez les portes","Combat aérien","Repoussez les vagues","Vol libre","Aucun ennemi","Touchez encore","Touchez encore","Touchez encore","Touchez encore","Décoller","Partir","Engager","S’envoler","Réglages","Commandes","Mode","Démarrer","Des missiles guettent au-dessus des crêtes. Restez au fond du canyon sur 60 km et abattez la forteresse.","Chaque porte manquée ajoute 2 secondes. Rasez les parois et le sol pour recharger plus vite la postcombustion.","Un seul crash et c’est fini. Chaque vague repoussée répare l’avion et recharge vos armes.","Ni ennemis ni missiles. Volez à votre guise sous les arches et les ponts.","Record {0}","Record {0}","Pause","Reprendre","Carte","Recommencer","Menu principal","Rejouer","Fermer la carte","Boutons de commande","Heure du jour","Crépuscule","Midi","Graphismes","Auto","Minimal","Images par seconde","Bas","Moyen","Élevé","Sensibilité","Inverser le tangage","Volume","Musique","Fermer","Le canon et les leurres partent tout seuls et les missiles sont illimités. La postcombustion se recharge très vite, l’avion vire serré et évite les parois de lui-même. Vous subissez beaucoup moins de dégâts. Score ×0,2.","Le canon tire seul quand une cible approche du viseur. La postcombustion et les armes se rechargent vite. Une aide vous écarte des parois, mais un choc frontal est fatal. Score ×1.","Aucune aide : vous pilotez et tirez seul. Dans Forteresse Rouge, le quatrième crash fait échouer la mission. Score ×5.","Canon et leurres auto, missiles illimités, score ×0,2","Canon auto, recharge rapide, score ×1","Aucune aide, score ×5","Mission accomplie","Mission échouée","Arrivée","Fin du combat","Nouveau record personnel.","Beau vol.","Vous vous êtes écrasé plus de trois fois. Vous pouvez baisser la difficulté dans le menu principal.","Score","Durée de la mission","Détruits","Meilleure série","Précision du canon","Crashs","Temps","Portes manquées","Vitesse maximale","Ancien record","Aucun","Vagues repoussées","Abattus","Temps tenu","{0}","{0}","{0}","Tracé du canyon","Formation du terrain","Élévation des montagnes lointaines","Calcul des lumières et des ombres","Extraction des photos de roche","Creusement du canyon","Calcul de la lumière du soleil","Inspection de l’avion","Démarrage impossible. ","Ce navigateur ne prend pas en charge WebGL2.","La puce graphique de cet appareil ne peut pas générer le terrain.","Impossible de lire assets/gfx.js","Par ici","Vol rasant  recharge","Fuselage","Postcombustion","Illimité","Porte {0} / {1}","Record {0}","Série {0}  ×{1}","Bunker à {0} km","Vague {0}  Ennemis restants {1}","Missile en approche","{0} m   Leurre","{0} m   X Leurre","Redressez !","Vous quittez la zone","Repéré par le radar","Crash","Abattu","De retour en vol dans un instant","Poussez le stick pour prendre les commandes","Bougez la souris ou appuyez sur A ou D pour prendre les commandes","Vol rasant","{0} cibles en une bombe","Missile leurré","Missile esquivé","Missile dans le décor","{0} : détruit","Passage sous : {0}","Vague {0} repoussée","Porte franchie","Porte manquée  +2 s","Nouveau départ  -500","Son coupé","Son activé","Vue : {0}","Poursuite","Poursuite rapprochée","Cockpit","arche rocheuse","pont","Camion de ravitaillement","Canon antiaérien","Site de missiles","Radar","Réservoir de carburant","Patrouilleur","Bunker de commandement","Hélicoptère d’attaque","Chasseur ennemi","Loup Rouge","Secteur 1  Embouchure","Secteur 2  Les Étroits","Secteur 3  Bassin des Monuments","Secteur 4  Canyon des Ponts","Secteur 5  Dépôt de carburant","Secteur 6  Gorge du Diable","Secteur 7  Forteresse Rouge","Détruisez le bunker de commandement","Suivez le canyon jusqu’au bunker de commandement","Abattez l’as ennemi","Repoussez les chasseurs ennemis","Franchissez toutes les portes le plus vite possible","Contrôle","Ailier","Aigle 1, ici Contrôle. Détruisez le bunker de commandement au bout du canyon. Au-dessus des crêtes, leurs missiles vous voient.","Rasez les parois et le sol. Ça recharge la postcombustion.","Camions et réservoirs droit devant. Canon et missiles autorisés.","Site radar en vue. Des canons antiaériens le protègent.","Deux hélicoptères ennemis en vol stationnaire dans le canyon.","Ça se resserre ici. 120 mètres entre les parois. Attention à la vitesse.","Ennemi droit devant. Collez-lui au train !","Trois chasseurs ennemis dans le bassin. Feu à volonté.","Passez sous le pont. Un convoi roule sur la route du fleuve.","Deux ennemis dans vos six heures ! Freinez et laissez-les passer devant.","Entrée dans le dépôt de carburant. Les réservoirs sautent en chaîne. Les bombes (G) sont efficaces.","Voici la Gorge du Diable. Attention aux parois et restez bas jusqu’au bout.","Un ennemi derrière vous ! N’économisez pas vos leurres (X) !","Forteresse Rouge en vue. Le bunker est très blindé. Larguez vos bombes.","Bunker détruit. Attendez, un ennemi arrive très vite.","Loup Rouge est abattu. Mission accomplie, rentrez à la base.","Tu ne quitteras pas mon ciel vivant.","Tenez le ciel au-dessus du bassin. Ils arrivent par vagues.","Loup Rouge est là !","Vague {0}. Chasseurs : {1}.","Vague {0}. Chasseurs : {1}, hélicoptères : {2}.","Le radar vous voit. Redescendez dans le canyon !","Pilotage","Armes","Vue","Jeu","Canon","Boost","Missile","Bombe","Leurre","Frein","Cible","Arrière","Vue","Pause","Son","Gauche","Droite","Nez ↓","Nez ↑","Diriger","Diriger","Stick","Haut pour monter, bas pour plonger, côtés pour virer. Poussez plus pour virer plus serré ; relâchez pour vous stabiliser","Postcombustion. Se recharge plus vite près des parois et du sol","Pour virer serré ou laisser un ennemi vous dépasser","Tire tant que vous appuyez. En Facile et Normal, tire seul près d’une cible","Suit la cible une fois le bouton rouge","Tombe dans le cercle bleu clair","Trompe les missiles en approche","Choisit la cible suivante","Poursuite, rapprochée, cockpit","Regarde derrière tant que vous appuyez","Petite carte","Touchez pour mettre en pause et ouvrir la carte entière. Touchez encore pour la fermer","Souris","Déplacez le cercle jaune, l’avion le suit","Virer à gauche, à droite","Nez vers le bas, le haut","Frein. Pour virer serré ou laisser un ennemi vous dépasser","Flèches","Comme W A S D","Bouton gauche","Bouton droit","Déplacer","Canon. En Facile et Normal, tire seul près d’une cible","Missile. Suit la cible une fois le cadre rouge","Bombe. Tombe dans le cercle bleu clair","Leurre. Trompe les missiles en approche","Changer de cible","Changer de vue","Regarder derrière tant que vous appuyez","Ouvrir ou fermer la carte entière. Le jeu se met en pause","Couper ou remettre le son","Stick gauche","Manette","Langue","Appuyez entre deux boutons pour utiliser les deux. Tournez le téléphone pour changer la disposition."],ja:["赤い峡谷","読み込み中","難易度","かんたん","ふつう","むずかしい","ゲームモード","言語","赤い要塞作戦","最奥の基地を爆破","峡谷レース","ゲートで速さ勝負","盆地空中戦","迫る敵機を撃墜","自由飛行","敵のいない空","再タップで出撃","再タップで発進","再タップで交戦","再タップで離陸","出撃","発進","交戦","離陸","設定","操作方法","モード","スタート","尾根の上ではミサイルが待っています。峡谷の底に隠れて60 kmを飛び、要塞を破壊してください。","ゲートを逃すと2秒加算されます。壁や地面の近くを飛ぶほどアフターバーナーが早くたまります。","一度墜落すると終わりです。敵の波を退けるたびに機体が修理され、武器が補充されます。","敵もミサイルもありません。岩のアーチや鉄橋の下を自由に飛んでみてください。","最高記録 {0}","最高得点 {0}","一時停止","続ける","地図","最初からやり直す","メイン画面","もう一度","地図を閉じる","操作ボタン","時間帯","夕暮れ","真昼","画質","自動","最低","1秒あたりのフレーム","低","中","高","操縦感度","上下反転","全体の音量","音楽","閉じる","機銃とフレアは自動で作動し、ミサイルは無制限です。アフターバーナーがとても早くたまり、機体はよく曲がって壁も自動で避けます。受けるダメージも大きく減ります。得点0.2倍。","目標が照準に近づくと機銃が自動で撃ちます。アフターバーナーと武器が早くたまります。壁を避ける補助がありますが、正面からぶつかると墜落します。得点1倍。","補助なしで、操縦も射撃もすべて自分で行います。作戦では4回墜落すると失敗です。得点5倍。","機銃とフレア自動、ミサイル無制限、得点0.2倍","機銃自動、武器の補充が早い、得点1倍","補助なしで操縦、得点5倍","任務完了","任務失敗","完走","戦闘終了","自己ベスト更新です。","お疲れさまでした。","4回墜落しました。難易度はメイン画面で下げられます。","得点","任務時間","撃破","最大連鎖","機銃命中率","墜落","記録","逃したゲート","最高速度","これまでの最高","なし","退けた波","撃墜","生存時間","{0}回","{0}波","{0}機","峡谷の経路を計算中","峡谷の地形を生成中","遠くの山脈を生成中","光と影を計算中","岩の写真を展開中","峡谷を削っています","日差しを計算中","機体を点検中","起動できませんでした。 ","このブラウザはWebGL2に対応していません。","この端末のグラフィックチップは地形の計算に対応していません。","assets/gfx.jsを読み込めませんでした","進行方向","超低空  充填中","機体","アフターバーナー","無制限","ゲート {0} / {1}","最高 {0}","連鎖 {0}  ×{1}","基地まで {0} km","第{0}波  残りの敵 {1}","ミサイル接近","{0} m   フレア","{0} m   X フレア","上昇","作戦区域を離脱","レーダーに露出","地形に衝突","撃墜された","まもなく再出撃します","スティックを倒すと操縦できます","マウスかA Dキーで操縦を始めます","超低空飛行","爆弾1発で{0}個破壊","ミサイルを欺いた","ミサイル回避","地形でミサイル回避","{0}を破壊","{0}の下を通過","第{0}波を撃退","ゲート通過","ゲートを逃した  +2秒","再出撃  -500","音オフ","音オン","視点: {0}","追跡","近接追跡","コックピット","岩のアーチ","鉄橋","補給トラック","対空砲","地対空ミサイル","レーダー","燃料タンク","哨戒艇","指揮所","攻撃ヘリ","敵戦闘機","赤い狼","第1区  川の入口","第2区  狭い谷","第3区  石柱の盆地","第4区  鉄橋の峡谷","第5区  燃料基地","第6区  悪魔の喉","第7区  赤い要塞","指揮所を破壊せよ","峡谷に沿って指揮所へ向かえ","敵エースを撃墜せよ","敵機を食い止めろ","ゲートを通り最短時間で到達せよ","管制","僚機","イーグル1、こちら管制。峡谷の奥の指揮所を破壊せよ。尾根より上に出ると地対空ミサイルに狙われる。","壁や地面の近くを飛ぶほどアフターバーナーが早くたまる。","前方に補給車両と燃料タンク。機銃とミサイルの使用を許可する。","レーダー陣地を確認。対空砲が守っている。","敵ヘリ2機、峡谷内でホバリング中。","ここから狭くなる。壁の間は120メートル。速度を調整しろ。","前方に敵機。後ろを取れ！","盆地に敵戦闘機3機。交戦を許可する。","鉄橋の下を抜けろ。川沿いの道を輸送隊が移動中だ。","6時方向に敵機2機！ 減速して前に出させろ。","燃料基地に進入。タンクは誘爆する。爆弾(G)が有効だ。","悪魔の喉だ。壁に注意し、最後まで低く飛べ。","後ろにつかれた！ フレア(X)を惜しむな！","赤い要塞が見える。指揮所の装甲は厚い。爆弾を落とせ。","指揮所の破壊を確認。待て、高速で接近する敵機がいる。","赤い狼を撃墜。任務完了、帰還せよ。","俺の空から生きて帰れると思うな。","盆地の上空を死守せよ。敵機が次々と押し寄せる。","赤い狼が現れた！","第{0}波。戦闘機{1}機。","第{0}波。戦闘機{1}機、ヘリ{2}機。","レーダーに捕捉された。峡谷の中へ降りろ！","飛行","武器","視界","ゲーム","機銃","加速","ミサイル","爆弾","フレア","減速","目標","後方","視点","停止","音","左","右","機首 ↓","機首 ↑","機体の向き","操縦","スティック","上で上昇、下で降下、左右で旋回。大きく倒すほど急に曲がり、離すと水平に戻ります","アフターバーナー。壁や地面の近くを飛ぶと早くたまります","急旋回や敵を前に出させるときに","押している間発射。かんたんとふつうでは目標が照準に近づくと自動で撃ちます","ボタンが赤くなると誘導されます","水色の円に落ちます","飛んでくるミサイルを欺きます","次の目標を選ぶ","追跡、近接追跡、コックピット","押している間、後ろを見ます","小さい地図","押すとゲームが止まり全体地図が開きます。もう一度押すと閉じます","マウス","黄色い円を動かすと機体がついてきます","左右に旋回","機首を下げる、上げる","減速。急旋回や敵を前に出させるときに","矢印キー","W A S Dと同じ","左ボタン","右ボタン","動かす","機銃。かんたんとふつうでは目標が照準に近づくと自動で撃ちます","ミサイル。目標の枠が赤くなると誘導されます","爆弾。水色の円に落ちます","フレア。飛んでくるミサイルを欺きます","目標を切り替える","視点を切り替える","押している間、後ろを見る","全体地図を開く、閉じる。見ている間ゲームは止まります","音のオフ、オン","左スティック","ゲームパッド","英数","2つのボタンの間を押すと両方が押されます。スマートフォンを回すと配置が変わります。"],"pt-BR":["Cânion Vermelho","Carregando","Dificuldade","Fácil","Normal","Difícil","Modo de jogo","Idioma","Fortaleza Vermelha","Destrua o bunker","Corrida do Cânion","Cruze os portões","Combate aéreo","Resista às ondas","Voo livre","Sem inimigos","Toque de novo","Toque de novo","Toque de novo","Toque de novo","Decolar","Largar","Combater","Voar","Ajustes","Controles","Modo","Começar","Há mísseis à espera acima das cristas. Voe baixo pelo cânion por 60 km e derrube a fortaleza.","Cada portão perdido soma 2 segundos. Voe rente às paredes e ao chão para recarregar mais rápido o pós-combustor.","Uma queda encerra o combate. Cada onda vencida conserta o caça e recarrega suas armas.","Sem inimigos e sem mísseis. Voe à vontade sob os arcos de pedra e as pontes.","Recorde {0}","Recorde {0}","Pausado","Continuar","Mapa","Recomeçar","Menu principal","Jogar de novo","Fechar o mapa","Botões de controle","Hora do dia","Entardecer","Meio-dia","Gráficos","Auto","Mínimo","Quadros por segundo","Baixo","Médio","Alto","Sensibilidade","Inverter o nariz","Volume","Música","Fechar","O canhão e os flares disparam sozinhos e os mísseis nunca acabam. O pós-combustor recarrega muito rápido, e o caça faz curvas fechadas e desvia das paredes sozinho. Você sofre bem menos dano. Pontos ×0,2.","O canhão dispara sozinho quando um alvo chega perto da mira. O pós-combustor e as armas recarregam rápido. Você tem ajuda para evitar as paredes, mas bater de frente é queda. Pontos ×1.","Sem ajudas: você pilota e atira. Em Fortaleza Vermelha, a quarta queda faz a missão falhar. Pontos ×5.","Canhão e flares automáticos, mísseis sem fim, pontos ×0,2","Canhão automático, recarga rápida, pontos ×1","Sem ajudas, pontos ×5","Missão cumprida","Missão fracassada","Chegada","Fim do combate","Novo recorde pessoal.","Belo voo.","Você caiu mais de três vezes. Dá para baixar a dificuldade no menu principal.","Pontos","Tempo de missão","Destruídos","Melhor sequência","Precisão do canhão","Quedas","Tempo","Portões perdidos","Velocidade máxima","Recorde anterior","Nenhum","Ondas vencidas","Abatidos","Tempo de resistência","{0}","{0}","{0}","Traçando o cânion","Formando o terreno","Erguendo montanhas distantes","Calculando luz e sombra","Descompactando as fotos de rocha","Escavando o cânion","Calculando a luz do sol","Revisando o caça","Não foi possível iniciar. ","Este navegador não é compatível com WebGL2.","O chip gráfico deste aparelho não consegue gerar o terreno.","Não foi possível ler assets/gfx.js","Por aqui","Voo rasante  recarregando","Fuselagem","Pós-combustor","Ilimitado","Portão {0} / {1}","Recorde {0}","Sequência {0}  ×{1}","{0} km até o bunker","Onda {0}  Inimigos {1}","Míssil a caminho","{0} m   Flare","{0} m   X Flare","Suba!","Saindo da área","Visto pelo radar","Você bateu","Abatido","De volta ao ar em instantes","Mova o direcional para assumir o controle","Mova o mouse ou aperte A ou D para assumir o controle","Voo rasante","{0} alvos com uma bomba","Míssil enganado","Míssil evitado","O míssil bateu no terreno","{0}: destruído","Passou por baixo: {0}","Onda {0} vencida","Portão cruzado","Portão perdido  +2 s","Nova decolagem  -500","Som desligado","Som ligado","Visão: {0}","Perseguição","Perseguição próxima","Cabine","arco de pedra","ponte","Caminhão de suprimentos","Canhão antiaéreo","Lança-mísseis","Radar","Tanque de combustível","Barco-patrulha","Bunker de comando","Helicóptero de ataque","Caça inimigo","Lobo Vermelho","Setor 1  Foz do Rio","Setor 2  Os Estreitos","Setor 3  Bacia dos Monumentos","Setor 4  Cânion das Pontes","Setor 5  Depósito de Combustível","Setor 6  Garganta do Diabo","Setor 7  Fortaleza Vermelha","Destrua o bunker de comando","Siga o cânion até o bunker de comando","Abata o ás inimigo","Resista aos caças inimigos","Cruze todos os portões no menor tempo","Controle","Ala","Águia 1, aqui é o Controle. Destrua o bunker de comando no fim do cânion. Acima das cristas, os mísseis deles veem você.","Voe rente às paredes e ao chão. Isso recarrega o pós-combustor.","Caminhões e tanques de combustível à frente. Canhão e mísseis liberados.","Radar à vista. Canhões antiaéreos dão cobertura.","Dois helicópteros inimigos pairando no cânion.","Aqui começa a estreitar. 120 metros de parede a parede. Cuidado com a velocidade.","Inimigo à frente. Cole na cauda dele!","Três caças inimigos na bacia. Ataque liberado.","Passe por baixo da ponte. Há um comboio na estrada do rio.","Dois inimigos às suas seis horas! Freie e deixe que passem.","Entrando no depósito de combustível. Os tanques explodem em cadeia. Bombas (G) funcionam bem.","Esta é a Garganta do Diabo. Cuidado com as paredes e fique baixo o tempo todo.","Tem um na sua cauda! Não economize flares (X)!","Fortaleza Vermelha à vista. O bunker tem blindagem pesada. Solte as bombas.","Bunker destruído. Espere, um inimigo se aproxima rápido.","Lobo Vermelho foi abatido. Missão cumprida, volte para casa.","Você não sai vivo do meu céu.","Defenda o céu da bacia. Eles vêm em ondas.","Lobo Vermelho chegou!","Onda {0}. Caças: {1}.","Onda {0}. Caças: {1}, helicópteros: {2}.","O radar pegou você. Desça de volta para o cânion!","Voo","Armas","Visão","Jogo","Canhão","Turbo","Míssil","Bomba","Flare","Freio","Alvo","Atrás","Visão","Pausa","Som","Esq.","Dir.","Nariz ↓","Nariz ↑","Guiar","Guiar","Direcional","Para cima sobe, para baixo desce, para os lados vira. Empurre mais para virar mais; solte para nivelar","Pós-combustor. Recarrega mais rápido perto das paredes e do chão","Para curvas fechadas ou para deixar um inimigo passar","Dispara enquanto você segura. No Fácil e no Normal, dispara sozinho perto de um alvo","Persegue o alvo quando o botão fica vermelho","Cai no círculo azul-claro","Engana os mísseis que se aproximam","Escolhe o próximo alvo","Perseguição, próxima, cabine","Olha para trás enquanto você segura","Mapa pequeno","Toque para pausar e abrir o mapa completo. Toque de novo para fechar","Mouse","Mova o círculo amarelo e o caça segue","Virar à esquerda, à direita","Nariz para baixo, para cima","Freio. Para curvas fechadas ou para deixar um inimigo passar","Setas","Igual a W A S D","Botão esquerdo","Botão direito","Mover","Canhão. No Fácil e no Normal, dispara sozinho perto de um alvo","Míssil. Persegue o alvo quando a moldura fica vermelha","Bomba. Cai no círculo azul-claro","Flare. Engana os mísseis que se aproximam","Trocar de alvo","Trocar de visão","Olhar para trás enquanto você segura","Abrir ou fechar o mapa completo. O jogo pausa enquanto isso","Desligar, ligar o som","Direcional esquerdo","Controle","Idioma","Aperte entre dois botões para usar os dois. Gire o celular para mudar a disposição."],"zh-CN":["赤色峡谷","加载中","难度","简单","普通","困难","游戏模式","语言","赤色要塞行动","炸毁尽头的地堡","峡谷竞速","穿越检查点竞速","盆地空战","击落来袭敌机","自由飞行","没有敌人的飞行","再点一次出击","再点一次出发","再点一次交战","再点一次起飞","出击","出发","交战","起飞","设置","操作方法","模式","开始","山脊上方有导弹等着你。贴着谷底飞行60 km，摧毁要塞。","每漏过一个检查点加2秒。越贴近岩壁和地面，加力恢复越快。","坠毁一次即结束。每击退一波敌机，都会修理机体并补满武器。","没有敌人，也没有导弹。尽情从岩石拱门和铁桥下穿过吧。","最佳纪录 {0}","最高分 {0}","暂停","继续","地图","重新开始","主菜单","再来一次","关闭地图","操作按钮","时段","黄昏","正午","画质","自动","最低","每秒帧数","低","中","高","操纵灵敏度","上下反转","总音量","音乐","关闭","机炮和干扰弹自动发射，导弹无限。加力恢复极快，机体转向灵活并自动避开岩壁，受到的伤害也大幅减少。得分0.2倍。","目标接近准星时机炮自动开火。加力和武器恢复较快。系统会帮助避开岩壁，但正面撞上仍会坠毁。得分1倍。","没有任何辅助，全靠自己驾驶和射击。在要塞行动中坠毁四次即失败。得分5倍。","自动机炮和干扰弹，导弹无限，得分0.2倍","自动机炮，武器恢复快，得分1倍","无辅助驾驶，得分5倍","任务完成","任务失败","完赛","战斗结束","刷新了个人最佳。","辛苦了。","坠毁超过三次。可以在主菜单降低难度。","得分","任务时间","击毁","最高连击","机炮命中率","坠毁","成绩","漏过的检查点","最高速度","此前最佳","无","击退波次","击落","生存时间","{0}次","{0}波","{0}架","正在计算峡谷路线","正在生成峡谷地形","正在生成远山","正在计算光影","正在解压岩石照片","正在雕刻峡谷","正在计算阳光","正在检查战机","无法启动。 ","此浏览器不支持WebGL2。","此设备的图形芯片不支持地形计算。","无法读取assets/gfx.js","前进方向","超低空  充能中","机体","加力","无限","检查点 {0} / {1}","最佳 {0}","连击 {0}  ×{1}","距地堡 {0} km","第{0}波  剩余敌人 {1}","导弹来袭","{0} m   干扰弹","{0} m   X 干扰弹","拉起","偏离作战区域","暴露于雷达","撞上地形","被击落","即将再次出击","推动摇杆即可操纵","移动鼠标或按A D键即可操纵","超低空飞行","一枚炸弹击毁{0}个","诱骗导弹","躲避导弹","借地形躲避导弹","击毁{0}","从{0}下穿过","击退第{0}波","通过检查点","漏过检查点  +2秒","再次出击  -500","声音关闭","声音开启","视角: {0}","追尾","近距追尾","座舱","岩石拱门","铁桥","补给卡车","高射炮","防空导弹","雷达","油罐","巡逻艇","指挥地堡","武装直升机","敌方战斗机","红狼","第1区  河口","第2区  狭道","第3区  石碑盆地","第4区  铁桥峡谷","第5区  燃料基地","第6区  恶魔之喉","第7区  赤色要塞","摧毁指挥地堡","沿峡谷前往指挥地堡","击落敌方王牌","挡住敌机","穿过检查点，以最短时间到达","指挥","僚机","老鹰1号，这里是指挥。摧毁峡谷尽头的指挥地堡。飞到山脊以上会暴露在防空导弹之下。","越贴近岩壁和地面，加力恢复越快。","前方有补给车辆和油罐。允许使用机炮和导弹。","发现雷达阵地，有高射炮守卫。","两架敌方直升机正在峡谷内悬停。","前面开始变窄，岩壁间距120米。控制速度。","敌机在前方，咬住它！","盆地内有三架敌机，允许交战。","从铁桥下穿过。河边公路上有车队在移动。","六点钟方向两架敌机！减速让它们冲到前面。","进入燃料基地。油罐会连环爆炸，炸弹(G)很有效。","这里是恶魔之喉。小心岩壁，一直保持低飞。","被咬住了！别舍不得用干扰弹(X)！","看到赤色要塞了。地堡装甲很厚，投下炸弹。","确认地堡被毁。等等，有敌机高速接近。","红狼被击落。任务完成，返航。","别想活着离开我的天空。","守住盆地上空。敌机正一波波袭来。","红狼出现了！","第{0}波。战斗机{1}架。","第{0}波。战斗机{1}架，直升机{2}架。","被雷达锁定了。快降到峡谷里！","飞行","武器","视野","游戏","机炮","加速","导弹","炸弹","干扰弹","减速","目标","后视","视角","暂停","声音","左","右","机头 ↓","机头 ↑","机体方向","操纵","摇杆","上为爬升，下为俯冲，左右为转弯。推得越远转得越急，松手后恢复水平","加力。贴近岩壁和地面飞行时恢复更快","用于急转弯或让敌机冲到前面","按住时射击。简单和普通难度下，目标接近准星时自动开火","按钮变红后可制导","落在浅蓝色圆圈处","诱骗来袭导弹","选择下一个目标","追尾、近距追尾、座舱","按住时查看后方","小地图","点击后游戏暂停并打开全图，再点一次关闭","鼠标","移动黄色圆圈，机体会跟随","左右转弯","压低、抬起机头","减速。用于急转弯或让敌机冲到前面","方向键","与W A S D相同","左键","右键","移动","机炮。简单和普通难度下，目标接近准星时自动开火","导弹。目标框变红后可制导","炸弹。落在浅蓝色圆圈处","干扰弹。诱骗来袭导弹","切换目标","切换视角","按住时查看后方","打开、关闭全图。查看时游戏暂停","关闭、开启声音","左摇杆","手柄","中/英","按在两个按钮之间会同时按下两个。旋转手机会改变布局。"],"zh-TW":["赤色峽谷","載入中","難度","簡單","普通","困難","遊戲模式","語言","赤色要塞行動","炸毀盡頭的碉堡","峽谷競速","穿越檢查點競速","盆地空戰","擊落來襲敵機","自由飛行","沒有敵人的飛行","再點一次出擊","再點一次出發","再點一次交戰","再點一次起飛","出擊","出發","交戰","起飛","設定","操作方法","模式","開始","山脊上方有飛彈等著你。貼著谷底飛行60 km，摧毀要塞。","每漏過一個檢查點加2秒。越貼近岩壁和地面，後燃器恢復越快。","墜毀一次即結束。每擊退一波敵機，都會修理機體並補滿武器。","沒有敵人，也沒有飛彈。盡情從岩石拱門和鐵橋下穿過吧。","最佳紀錄 {0}","最高分 {0}","暫停","繼續","地圖","重新開始","主選單","再來一次","關閉地圖","操作按鈕","時段","黃昏","正午","畫質","自動","最低","每秒影格數","低","中","高","操縱靈敏度","上下反轉","總音量","音樂","關閉","機砲和干擾彈自動發射，飛彈無限。後燃器恢復極快，機體轉向靈活並自動避開岩壁，受到的傷害也大幅減少。得分0.2倍。","目標接近準星時機砲自動開火。後燃器和武器恢復較快。系統會幫助避開岩壁，但正面撞上仍會墜毀。得分1倍。","沒有任何輔助，全靠自己駕駛和射擊。在要塞行動中墜毀四次即失敗。得分5倍。","自動機砲和干擾彈，飛彈無限，得分0.2倍","自動機砲，武器恢復快，得分1倍","無輔助駕駛，得分5倍","任務完成","任務失敗","完賽","戰鬥結束","刷新了個人最佳紀錄。","辛苦了。","墜毀超過三次。可以在主選單降低難度。","得分","任務時間","擊毀","最高連擊","機砲命中率","墜毀","成績","漏過的檢查點","最高速度","此前最佳","無","擊退波次","擊落","生存時間","{0}次","{0}波","{0}架","正在計算峽谷路線","正在生成峽谷地形","正在生成遠山","正在計算光影","正在解壓縮岩石照片","正在雕刻峽谷","正在計算陽光","正在檢查戰機","無法啟動。 ","此瀏覽器不支援WebGL2。","此裝置的圖形晶片不支援地形計算。","無法讀取assets/gfx.js","前進方向","超低空  充能中","機體","後燃器","無限","檢查點 {0} / {1}","最佳 {0}","連擊 {0}  ×{1}","距碉堡 {0} km","第{0}波  剩餘敵人 {1}","飛彈來襲","{0} m   干擾彈","{0} m   X 干擾彈","拉起","偏離作戰區域","暴露於雷達","撞上地形","被擊落","即將再次出擊","推動搖桿即可操縱","移動滑鼠或按A D鍵即可操縱","超低空飛行","一枚炸彈擊毀{0}個","誘騙飛彈","躲避飛彈","借地形躲避飛彈","擊毀{0}","從{0}下穿過","擊退第{0}波","通過檢查點","漏過檢查點  +2秒","再次出擊  -500","聲音關閉","聲音開啟","視角: {0}","跟隨","近距跟隨","座艙","岩石拱門","鐵橋","補給卡車","高射砲","防空飛彈","雷達","油罐","巡邏艇","指揮碉堡","武裝直升機","敵方戰鬥機","紅狼","第1區  河口","第2區  狹道","第3區  石碑盆地","第4區  鐵橋峽谷","第5區  燃料基地","第6區  惡魔之喉","第7區  赤色要塞","摧毀指揮碉堡","沿峽谷前往指揮碉堡","擊落敵方王牌","擋住敵機","穿過檢查點，以最短時間到達","指揮","僚機","老鷹1號，這裡是指揮。摧毀峽谷盡頭的指揮碉堡。飛到山脊以上會暴露在防空飛彈之下。","越貼近岩壁和地面，後燃器恢復越快。","前方有補給車輛和油罐。允許使用機砲和飛彈。","發現雷達陣地，有高射砲守衛。","兩架敵方直升機正在峽谷內懸停。","前面開始變窄，岩壁間距120米。控制速度。","敵機在前方，咬住它！","盆地內有三架敵機，允許交戰。","從鐵橋下穿過。河邊公路上有車隊在移動。","六點鐘方向兩架敵機！減速讓它們衝到前面。","進入燃料基地。油罐會連環爆炸，炸彈(G)很有效。","這裡是惡魔之喉。小心岩壁，一直保持低飛。","被咬住了！別捨不得用干擾彈(X)！","看到赤色要塞了。碉堡裝甲很厚，投下炸彈。","確認碉堡被毀。等等，有敵機高速接近。","紅狼被擊落。任務完成，返航。","別想活著離開我的天空。","守住盆地上空。敵機正一波波襲來。","紅狼出現了！","第{0}波。戰鬥機{1}架。","第{0}波。戰鬥機{1}架，直升機{2}架。","被雷達鎖定了。快降到峽谷裡！","飛行","武器","視野","遊戲","機砲","加速","飛彈","炸彈","干擾彈","減速","目標","後視","視角","暫停","聲音","左","右","機頭 ↓","機頭 ↑","機體方向","操縱","搖桿","上為爬升，下為俯衝，左右為轉彎。推得越遠轉得越急，鬆手後恢復水平","後燃器。貼近岩壁和地面飛行時恢復更快","用於急轉彎或讓敵機衝到前面","按住時射擊。簡單和普通難度下，目標接近準星時自動開火","按鈕變紅後可制導","落在淺藍色圓圈處","誘騙來襲飛彈","選擇下一個目標","跟隨、近距跟隨、座艙","按住時查看後方","小地圖","點一下後遊戲暫停並開啟全圖，再點一次關閉","滑鼠","移動黃色圓圈，機體會跟隨","左右轉彎","壓低、抬起機頭","減速。用於急轉彎或讓敵機衝到前面","方向鍵","與W A S D相同","左鍵","右鍵","移動","機砲。簡單和普通難度下，目標接近準星時自動開火","飛彈。目標框變紅後可制導","炸彈。落在淺藍色圓圈處","干擾彈。誘騙來襲飛彈","切換目標","切換視角","按住時查看後方","開啟、關閉全圖。查看時遊戲暫停","關閉、開啟聲音","左搖桿","手把","中/英","按在兩個按鈕之間會同時按下兩個。旋轉手機會改變按鈕配置。"]},et={id:"ko",rtl:!1,num:"ko",dict:null,nodes:[],seen:new WeakSet,missing:new Set,fn:"",cjk:!1,pace:.085,names:{ko:"한국어",en:"English","zh-CN":"简体中文","zh-TW":"繁體中文",ja:"日本語",es:"Español",fr:"Français",de:"Deutsch","pt-BR":"Português (Brasil)",ar:"العربية"}},rt=(n,...e)=>{let t=et.dict?et.dict.get(n):n;return t===void 0&&(t=n,typeof n=="string"&&/[가-힣]/.test(n)&&et.missing.add(n)),e.length?t.replace(/\{(\d)\}/g,(i,s)=>e[s]):t},Kl=n=>et.rtl?`⁦${n}⁩`:n;et.scan=()=>{let n=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),e=(t,i,s)=>{let r=s.trim();/[가-힣]/.test(r)&&et.nodes.push(()=>i(s.replace(r,()=>rt(r))))};for(let t;t=n.nextNode();)if(!et.seen.has(t)&&!["SCRIPT","NOSCRIPT","OPTION"].includes(t.parentNode.tagName)){et.seen.add(t);let i=t;e(i,s=>i.data=s,i.data)}for(let t of document.querySelectorAll("[aria-label]"))et.seen.has(t)||(et.seen.add(t),e(t,i=>t.setAttribute("aria-label",i),t.getAttribute("aria-label")))};var w_={ja:"'Hiragino Sans', 'Yu Gothic UI', 'Noto Sans JP', Meiryo","zh-CN":"'PingFang SC', 'Microsoft YaHei UI', 'Noto Sans SC'","zh-TW":"'PingFang TC', 'Microsoft JhengHei UI', 'Noto Sans TC'",ar:"'Segoe UI', 'Geeza Pro', 'Noto Sans Arabic', Tahoma"};et.set=n=>{et.names[n]||(n="en"),et.id=n,et.rtl=n==="ar",et.num=et.rtl?"ar-u-nu-latn":n,et.cjk=/^(ja|zh)/.test(n),et.pace={ko:.085,ja:.08,"zh-CN":.12,"zh-TW":.12,ar:.058}[n]||.048,et.dict=Ol[n]?new Map(Ol.keys.map((e,t)=>[e,et.rtl?Ol[n][t].replace(/[+×-](\{\d\}|[\d.]*\d)/g,Kl):Ol[n][t]])):null,et.fn=`600 {s}px 'Saira Semi Condensed', ${w_[n]||"'Pretendard Variable', Pretendard"}, sans-serif`,document.documentElement.lang=n,document.documentElement.dir=et.rtl?"rtl":"ltr",document.title=rt("붉은 협곡"),et.nodes.forEach(e=>e())};et.match=n=>{let e=String(n||"").toLowerCase(),t=Object.keys(et.names);return/^zh\b/.test(e)?/hant|tw|hk|mo/.test(e)?"zh-TW":"zh-CN":t.find(i=>i.toLowerCase()===e)||t.find(i=>i.slice(0,2)===e.split("-")[0])};et.guess=()=>{for(let n of navigator.languages||[navigator.language]){let e=et.match(n);if(e)return e}return"en"};for(let n of document.querySelectorAll("select[data-opt=lang]"))for(let e in et.names)n.add(new Option(et.names[e],e));addEventListener("keydown",n=>et.keys=n.target.tagName==="SELECT",!0);addEventListener("pointerdown",()=>et.keys=!1,!0);ot.lang=et.match(Xs.get("lang"))||et.match(ot.lang)||et.guess();et.scan();et.set(ot.lang);var Vi=[[-9,-6.2,190,0],[-6.6,-6.9,170,1],[-3.6,-5.9,130,1],[-.6,-6.8,78,1],[2.4,-6,66,1],[5,-6.6,120,.7],[7.3,-4.7,1e3,0],[7.2,-1.7,620,0],[4.8,.1,160,.7],[2,-.6,120,1],[-1,.6,170,1],[-4,-.3,92,1],[-6.5,.5,170,.5],[-8,2.7,950,0],[-6.9,5.2,420,0],[-4.3,6.4,74,.8],[-1.4,5.6,60,1],[1.6,6.8,66,1],[4.4,5.8,90,.7],[7,6.2,1050,0],[8.4,6.5,1e3,0]],Nt=10240,Ai=10,St=(()=>{let n=new us(Vi.map(([p,_])=>Ee(p*1e3,0,_*1e3)),!1,"centripetal"),e=6e3,t=[],i=Ee(),s=Ee(),r=0,a=null,o=[];for(let p=0;p<=e;p++){let _=p/e*(Vi.length-1),v=Math.min(Vi.length-2,Math.floor(_)),x=_-v,A=x*x*(3-2*x);n.getPoint(p/e,i),n.getTangent(p/e,s),a&&(r+=i.distanceTo(a)),a=i.clone();let S=_e(Vi[v][3],Vi[v+1][3],A),C=S*(215*Math.sin(r/2350*Math.PI*2)+120*Math.sin(r/3900*Math.PI*2+1.1));t.push([i.x-s.z*C,i.z+s.x*C,Math.exp(_e(Math.log(Vi[v][2]),Math.log(Vi[v+1][2]),A))])}let l=[],c=[],u=[],h=0;l.push(t[0][0]),c.push(t[0][1]),u.push(t[0][2]);for(let p=1;p<t.length;p++){let _=t[p-1],v=t[p],x=Math.hypot(v[0]-_[0],v[1]-_[1]),A=Ai-h;for(;A<=x;){let S=A/x;l.push(_e(_[0],v[0],S)),c.push(_e(_[1],v[1],S)),u.push(_e(_[2],v[2],S)),A+=Ai}h=x-(A-Ai)}let f=l.length,d=new Float32Array(f),g=new Float32Array(f);for(let p=0;p<f;p++){let _=Math.max(0,p-3),v=Math.min(f-1,p+3);d[p]=Math.atan2(c[v]-c[_],l[v]-l[_])}let y=1e9;for(let p=12;p<f-12;p++){let _=d[p+10]-d[p-10];_=Math.atan2(Math.sin(_),Math.cos(_)),g[p]=_/(20*Ai),y=Math.min(y,1/Math.abs(g[p]))}for(let[p,_]of Vi){let v=1e18,x=0;for(let A=0;A<f;A++){let S=(l[A]-p*1e3)**2+(c[A]-_*1e3)**2;S<v&&(v=S,x=A)}o.push(x*Ai)}let m=(p,_)=>p.reduce((v,x)=>_(v,x));return{X:Float64Array.from(l),Z:Float64Array.from(c),W:Float32Array.from(u),H:d,K:g,n:f,len:(f-1)*Ai,cpS:o,minR:y,minX:m(l,Math.min),maxX:m(l,Math.max),minZ:m(c,Math.min),maxZ:m(c,Math.max)}})(),Xt=(n,e={})=>{let t=oe(n/Ai,0,St.n-1.001),i=Math.floor(t),s=t-i;return e.x=_e(St.X[i],St.X[i+1],s),e.z=_e(St.Z[i],St.Z[i+1],s),e.h=St.H[i],e.w=_e(St.W[i],St.W[i+1],s),e.k=St.K[i],e};function _o(n,e,t=-1,i=1500){let s=1e18,r=0,a=t<0?0:Math.max(0,Math.floor((t-i)/Ai)),o=t<0?St.n-1:Math.min(St.n-1,Math.ceil((t+i)/Ai));for(let c=a;c<=o;c+=4){let u=(St.X[c]-n)**2+(St.Z[c]-e)**2;u<s&&(s=u,r=c)}let l=r;for(let c=Math.max(0,l-4);c<=Math.min(St.n-1,l+4);c++){let u=(St.X[c]-n)**2+(St.Z[c]-e)**2;u<s&&(s=u,r=c)}return{s:r*Ai,d:Math.sqrt(s)}}var Kh=(()=>{let n=Math.floor(St.n/4),e=new Float32Array(n*3);for(let t=0;t<n;t++)e[t*3]=St.X[t*4],e[t*3+2]=St.Z[t*4];return{N:n,pos:e}})(),vs=[6,13,19].map(n=>({x:Vi[n][0]*1e3,z:Vi[n][1]*1e3,s:St.cpS[n]})),cn={x:vs[2].x+250,z:vs[2].z+120},ad=(()=>{let n=Mc(77),e=[];for(let[t,i]of[[vs[0],9],[vs[1],8],[vs[2],7]])for(let s=0,r=0;s<i&&r<400;r++){let a=n()*6.283,o=300+n()*1e3,l=t.x+Math.cos(a)*o,c=t.z+Math.sin(a)*o,u=55+n()*95;_o(l,c).d<u*1.7+95||e.some(h=>Math.hypot(h.x-l,h.z-c)<(h.r+u)*1.7)||Math.hypot(l-cn.x,c-cn.z)<620||(e.push({x:l,z:c,r:u,h:170+n()*230}),s++)}return e})(),jn=xs?3072:4096,ic=Nt*2/jn,qi=40960,mi=2048,T_=`
uniform sampler2D tField; uniform vec4 uButte[${ad.length}]; uniform vec4 uPad;
vec4 pf(vec2 p){ vec2 c = clamp(p, vec2(-${Nt-20}.0), vec2(${Nt-20}.0)); vec4 f = texF(tField, c/${Nt*2}.0 + 0.5); f.x += length(p - c); return f; }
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
  for (int i = 0; i < ${ad.length}; i++) { vec4 q = uButte[i]; vec2 dq = p - q.xy; float r0 = length(dq); if (r0 > q.z*3.2) continue; float r = r0*(1.0 + 0.22*gn(p*0.012 + q.x) + 0.12*gn(p*0.035)); b = max(b, 9.0 + q.w*pow(clamp((q.z*2.3 - r)/(q.z*1.5), 0.0, 1.0), 1.25)); }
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
`,xn={h:new Float32Array(jn*jn),far:new Float32Array(mi*mi),tex:null,farTex:null,bake:null,farBake:null,field:null},Os={tHeight:{value:null},tFar:{value:null},tBake:{value:null},tFarBake:{value:null},tField:{value:null}};function ii(n,e){let t=xn.h,i=jn,s=(n+Nt)/ic-.5,r=(e+Nt)/ic-.5;(s<0||r<0||s>=jn-1||r>=jn-1)&&(t=xn.far,i=mi,s=oe((n+qi)/(qi*2/mi)-.5,0,mi-1.001),r=oe((e+qi)/(qi*2/mi)-.5,0,mi-1.001));let a=s|0,o=r|0,l=s-a,c=r-o,u=o*i+a;return(t[u]*(1-l)+t[u+1]*l)*(1-c)+(t[u+i]*(1-l)+t[u+i+1]*l)*c}function Ir(n,e,t=Ee()){return t.set(ii(n-5,e)-ii(n+5,e),10,ii(n,e-5)-ii(n,e+5)).normalize()}var At=(n,e)=>Math.max(0,ii(n,e));function Dr(n,e,t=2){let i=Math.ceil(oe(n.distanceTo(e)/40,6,90));for(let s=1;s<i;s++){let r=s/i;if(ii(_e(n.x,e.x,r),_e(n.z,e.z,r))>_e(n.y,e.y,r)+t)return!1}return!0}function A_(n,e,t){let i=1;for(let s=12;s<2600;s*=1.22){let r=ii(n+Yi.x*s,t+Yi.z*s),a=e+Yi.y*s;if(a>1e3)break;if(i=Math.min(i,14*(a-r)/s),i<=0)return 0}return oe(i)}async function R_(){let e=Math.floor((St.n-1)/6)+1,t=new Float32Array(e*4);for(let p=0;p<e;p++){let _=Math.min(St.n-1,p*6);t.set([St.X[_],St.Z[_],_*Ai,St.W[_]],p*4)}let i=new dr(t,e,1,ci,Kn);i.needsUpdate=!0;let s=1024,r=new Fn(s,s,{type:Kn,magFilter:mo?Un:Pn,minFilter:mo?Un:Pn,depthBuffer:!1}),a=Pr({tSeg:{value:i}},`precision highp float; varying vec2 vUv; uniform sampler2D tSeg;
    void main(){ vec2 p = (vUv - 0.5)*${Nt*2}.0; float best = 1e12; vec4 o = vec4(0.0); vec4 a = texelFetch(tSeg, ivec2(0,0), 0);
      for (int i = 1; i < ${e}; i++) { vec4 b = texelFetch(tSeg, ivec2(i,0), 0); vec2 ab = b.xy - a.xy, ap = p - a.xy; float t = clamp(dot(ap, ab)/dot(ab, ab), 0.0, 1.0); vec2 q = ap - ab*t; float dd = dot(q, q);
        if (dd < best) { best = dd; vec2 u = normalize(ab); o = vec4(0.0, mix(a.z, b.z, t), mix(a.w, b.w, t), -ap.x*u.y + ap.y*u.x); } a = b; }
      o.x = sqrt(best); gl_FragColor = o; }`);await(async(p,_,v,x,A,S,C)=>{_.scissorTest=!0;let I=0,w=(v/x)**2;for(let b=0;b<v;b+=x)for(let T=0;T<v;T+=x)_.scissor.set(T,b,x,x),Ar(p,_),Ri.flush(),++I%4===0&&(Tr(A,_e(S,C,I/w)),await wr());_.scissorTest=!1})(a,r,s,256,"협곡 경로 계산",.05,.15),xn.field=r,Os.tField.value=r.texture;let l=1024,c=new Fn(l,l,{type:Kn,depthBuffer:!1,magFilter:Pn,minFilter:Pn}),u={tField:{value:r.texture},uButte:{value:ad.map(p=>new Wt(p.x,p.z,p.r,p.h))},uPad:{value:new Wt(cn.x,cn.z,420,9)},uOrg:{value:new xe},uC:{value:ic}},h=Pr(u,`precision highp float; uniform vec2 uOrg; uniform float uC; ${Ua} ${T_} void main(){ vec2 p = uOrg + gl_FragCoord.xy*uC; gl_FragColor = vec4(H(p), 0.0, 0.0, 1.0); }`),f=new Float32Array(l*l*4),d=async(p,_,v,x,A,S,C)=>{u.uC.value=v;let I=0,w=(_/l)**2;for(let b=0;b<_;b+=l)for(let T=0;T<_;T+=l){u.uOrg.value.set(-x+T*v,-x+b*v),Ar(h,c),wt.readRenderTargetPixels(c,0,0,l,l,f);for(let z=0;z<l;z++)for(let N=0,O=z*l*4,X=(b+z)*_+T;N<l;N++,O+=4)p[X+N]=f[O];Tr(A,_e(S,C,++I/w)),await wr()}};await d(xn.h,jn,ic,Nt,"협곡 지형 생성",.15,.4),await d(xn.far,mi,qi*2/mi,qi,"먼 산맥 생성",.4,.45),c.dispose(),i.dispose();let g=p=>{let _=new Uint16Array(p.length);for(let v=0;v<p.length;v++)_[v]=Mp.toHalfFloat(p[v]);return _},y=(p,_)=>{let v=new dr(mo?p:g(p),_,_,uo,mo?Kn:Oi);return v.magFilter=v.minFilter=Un,v.needsUpdate=!0,v};xn.tex=Os.tHeight.value=y(xn.h,jn),xn.farTex=Os.tFar.value=y(xn.far,mi);let m=p=>new Fn(p,p,{depthBuffer:!1,generateMipmaps:!0,minFilter:Ui,magFilter:Un,anisotropy:8});xn.bake=m(jn),xn.farBake=m(mi),Os.tBake.value=xn.bake.texture,Os.tFarBake.value=xn.farBake.texture}var ba=null;async function s0(n=.5,e=.75){ba||(ba=Pr({tH:{value:null},tF:{value:xn.farTex},uHalf:{value:0},uC:{value:0},uSunDir:yn.uSunDir},`precision highp float; varying vec2 vUv; uniform sampler2D tH, tF; uniform float uHalf, uC; uniform vec3 uSunDir;
    float hh(vec2 p){ vec2 u = p/(2.0*uHalf)+0.5; if (any(lessThan(u, vec2(0.0))) || any(greaterThan(u, vec2(1.0)))) return texture2D(tF, clamp(p/${qi*2}.0+0.5, 0.0, 1.0)).r; return texture2D(tH, u).r; }
    void main(){ vec2 p = (vUv-0.5)*2.0*uHalf; float h = hh(p);
      vec3 n = normalize(vec3(hh(p-vec2(uC,0))-hh(p+vec2(uC,0)), 2.0*uC, hh(p-vec2(0,uC))-hh(p+vec2(0,uC))));
      float vis = 1.0, t = uC*1.6; h = max(h, 0.0);
      for (int i = 0; i < 80; i++) { float y = h + 1.5 + uSunDir.y*t; if (y > 1150.0) break; vis = min(vis, 22.0*(y - hh(p + uSunDir.xz*t))/t); if (vis <= 0.0) break; t += uC*0.9 + t*0.045; }
      float ao = 0.0; for (int a = 0; a < 12; a++) { float an = float(a)*0.5236 + 0.2; vec2 dr = vec2(cos(an), sin(an)); float m = 0.0; float r = uC*2.5; for (int k = 0; k < 6; k++) { m = max(m, (hh(p + dr*r) - h)/r); r *= 2.1; } ao += 1.0 - m/sqrt(1.0+m*m); }
      gl_FragColor = vec4(n.xz*0.5+0.5, clamp(vis, 0.0, 1.0), ao/12.0); }`));for(let[t,i,s,r,a]of[[xn.bake,xn.tex,Nt,jn,512],[xn.farBake,xn.farTex,qi,mi,1024]]){ba.uniforms.tH.value=i,ba.uniforms.uHalf.value=s,ba.uniforms.uC.value=s*2/r,t.scissorTest=!0,t.texture.generateMipmaps=!1;let o=0;for(let l=0;l<r;l+=a)for(let c=0;c<r;c+=a)t.scissor.set(c,l,a,a),c+a>=r&&l+a>=r&&(t.texture.generateMipmaps=!0),Ar(ba,t),Ri.flush(),++o%4===0&&(Tr("햇빛과 그림자 계산",_e(n,e,o/68)),await wr());t.scissorTest=!1}wt.setRenderTarget(null)}var sc=`
uniform highp sampler2D tHeight, tFar; uniform sampler2D tBake, tFarBake; uniform highp sampler2D tField;
float edgeW(vec2 p){ vec2 a = abs(p); return smoothstep(${Nt-500}.0, ${Nt-40}.0, max(a.x, a.y)); }
float hMap(vec2 p){ float w = edgeW(p); float a = w < 1.0 ? textureLod(tHeight, p/${Nt*2}.0+0.5, 0.0).r : 0.0; return w > 0.0 ? mix(a, textureLod(tFar, p/${qi*2}.0+0.5, 0.0).r, w) : a; }
`,Ec=`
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
`,Mo={tCliff:{value:null},tCliffN:{value:null},tFace:{value:null},tFaceN:{value:null},tGround:{value:null},tGroundN:{value:null},tSand:{value:null},uHQ:{value:1}},Sn={K:2.3,mesh:null,attr:null,count:0,max:900},xr=64;function C_(){Object.assign(Mo,{tCliff:{value:ti.cliff},tCliffN:{value:ti.cliff_nor},tFace:{value:ti.face},tFaceN:{value:ti.face_nor},tGround:{value:ti.ground},tGroundN:{value:ti.ground_nor},tSand:{value:ti.sand}});let n=new Ns,e=[],t=[];for(let i=0;i<=xr;i++)for(let s=0;s<=xr;s++)e.push(s,0,i);for(let i=0;i<xr;i++)for(let s=0;s<xr;s++){let r=i*(xr+1)+s,a=r+1,o=r+xr+1,l=o+1;s+i&1?t.push(r,o,a,a,o,l):t.push(r,o,l,r,l,a)}n.setAttribute("position",new lt(e,3)),n.setIndex(t),Sn.attr=new ei(new Float32Array(Sn.max*3),3),Sn.attr.setUsage(_a),n.setAttribute("aN",Sn.attr),Sn.mat=new jt({uniforms:{...yn,...Os,...Mo,uK:{value:Sn.K},uEyeXZ:{value:new xe}},vertexShader:`attribute vec3 aN; uniform float uK; uniform vec2 uEyeXZ; varying vec3 vW; ${sc}
      void main(){ float c = aN.z/${xr}.0; vec2 p = aN.xy + position.xz*c; float d = length(p - uEyeXZ);
        float m = clamp((d/(2.0*aN.z*uK) - 0.72)/0.25, 0.0, 1.0); p -= mod(position.xz, 2.0)*c*m;
        vW = vec3(p.x, hMap(p), p.y); gl_Position = projectionMatrix*viewMatrix*vec4(vW, 1.0); }`,fragmentShader:`precision highp float; varying vec3 vW; ${Ua} ${sc} ${Nr} ${Ec}
      void main(){ float w = edgeW(vW.xz); vec4 b = texture2D(tBake, vW.xz/${Nt*2}.0+0.5); if (w > 0.0) b = mix(b, texture2D(tFarBake, vW.xz/${qi*2}.0+0.5), w);
        vec2 q = b.xy*2.0-1.0; vec3 N = vec3(q.x, sqrt(max(0.0025, 1.0-dot(q, q))), q.y);
        float moist = 0.0; if (vW.y < 34.0) { vec4 f = texF(tField, vW.xz/${Nt*2}.0+0.5); moist = (1.0 - smoothstep(3.0, 15.0 + 9.0*vn(vW.xz*0.02), vW.y))*smoothstep(0.9, 1.6, vW.y)*(1.0-smoothstep(60.0, 200.0, f.x - f.z))*0.85; }
        vec3 alb, n; rock(vW, normalize(N), moist, alb, n);
        if (vW.y < 2.2) alb *= mix(0.42, 1.0, smoothstep(-0.4, 2.2, vW.y));       // wet bank
        float ao = b.w*b.w*0.35 + b.w*0.65; float vis = b.z*cloudSh(vW.xz)*jetShadow(vW);
        gl_FragColor = vec4(applyFog(lit(alb, n, vis, ao, vW), vW), 1.0); }`}),Sn.mesh=new de(n,Sn.mat),Sn.mesh.frustumCulled=!1,gt.add(Sn.mesh)}var od=new ur,zp=new bt,La=new Ei;function P_(n){let e=n.position.x,t=n.position.z,i=Sn.K,s=Sn.attr.array,r=0;n.updateMatrixWorld(),zp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),od.setFromProjectionMatrix(zp);let a=(o,l,c)=>{if(La.min.set(o,-8,l),La.max.set(o+c,c>5e3||Math.abs(o)>Nt-400||Math.abs(l)>Nt-400?1500:760,l+c),!od.intersectsBox(La))return;let u=Math.max(o-e,0,e-o-c),h=Math.max(l-t,0,t-l-c),f=Math.hypot(u,h);if(c>320&&f<c*i){let d=c/2;a(o,l,d),a(o+d,l,d),a(o,l+d,d),a(o+d,l+d,d);return}r<Sn.max&&(s[r*3]=o,s[r*3+1]=l,s[r*3+2]=c,r++)};for(let o=-2;o<2;o++)for(let l=-2;l<2;l++)a(o*20480,l*20480,20480);Sn.attr.needsUpdate=!0,Sn.mesh.geometry.instanceCount=r,Sn.count=r,Sn.mat.uniforms.uEyeXZ.value.set(e,t),Sn.mat.uniforms.uK.value=i}var rc,go,r0=`uniform sampler2D tSky; uniform float uSkyRot, uSkyMul, uSkyTilt;
  vec3 skyTex(vec3 d){ float el = asin(clamp(d.y, -1.0, 1.0)); el = el - uSkyTilt*max(0.0, 1.0 - abs(el)/1.4); float v = (1.5707963 - el)/3.1415927*2048.0/1088.0; float u = atan(d.z, d.x)/6.2831853 + uSkyRot; vec3 c = textureGrad(tSky, vec2(u, 1.0 - v), vec2(0.0), vec2(0.0)).rgb; return pow(c, vec3(2.2))*4.0*uSkyMul; }
`,Aa={tSky:{value:null},uSkyRot:{value:0},uSkyMul:{value:1},uSkyTilt:{value:0}};function I_(){rc=new jt({side:Cn,depthWrite:!1,uniforms:{...yn,...Aa,uEnv:{value:0}},vertexShader:"varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix*vec4(mat3(viewMatrix)*position, 1.0); gl_Position = p.xyww; }",fragmentShader:`precision highp float; varying vec3 vD; uniform float uEnv; ${Nr} ${r0}
      void main(){ vec3 d = normalize(vD); vec3 c = skyTex(d); float s = max(dot(d, uSunDir), 0.0);
        c = mix(hazeCol(d), c, smoothstep(-0.015, 0.13, d.y)*0.92 + 0.08*step(0.0, d.y));
        if (uEnv > 0.5) { c = mix(uBounce*1.1, c, smoothstep(-0.05, 0.22, d.y)); c += uSunCol*0.5*pow(s, 60.0); }
        else { c += uSunCol*(0.10*pow(s, 24.0) + 0.55*pow(s, 420.0)) + uSunCol*22.0*smoothstep(0.99996, 0.999985, s); }
        gl_FragColor = vec4(c, 1.0); }`}),go=new de(new Gn(1e3,48,24),rc),go.frustumCulled=!1,go.renderOrder=-10,gt.add(go)}var D_=new pa(wt),Hl=null;function a0(n){let e=To[n],t=e.elev*Bt;Yi.set(Math.cos(t)*Math.cos(e.az),Math.sin(t),Math.cos(t)*Math.sin(e.az)),Aa.tSky.value=ti[e.key],Aa.uSkyRot.value=e.u-e.az/(Math.PI*2),Aa.uSkyMul.value=e.skyMul,Aa.uSkyTilt.value=(e.elev-(e.realElev??e.elev))*Bt*1.19,yn.uSunCol.value.set(...e.sun).multiplyScalar(e.sunI),yn.uAmb.value.set(...e.amb).multiplyScalar(e.ambI),yn.uBounce.value.set(...e.bounce).multiplyScalar(e.sunI*.22),yn.uHaze.value.set(...e.haze),yn.uHazeSun.value.set(...e.hazeSun),yn.uFog.value=e.fog,Xn.color.setRGB(...e.sun),Xn.intensity=e.sunI*Math.PI,xo.color.setRGB(...e.amb).lerp(new qe(.5,.45,.4),.6),xo.groundColor.setRGB(...e.bounce),xo.intensity=1.1,gt.fog.color.setRGB(...e.haze),gt.fog.density=e.fog*.9;let i=new ma,s=new de(go.geometry,rc.clone());s.material.uniforms={...rc.uniforms,uEnv:{value:1}},i.add(s),Hl&&Hl.dispose();let r=wt.autoClear;wt.autoClear=!0,Hl=D_.fromScene(i,0,.1,5e3),wt.autoClear=r,gt.environment=Hl.texture,gt.environmentIntensity=.7,bo.time=n,bo.S=e}var bo={time:null,S:To.day},Vl;function L_(){let n=new jt({transparent:!0,depthWrite:!1,uniforms:{...yn,...Os,...Aa,...Mo},vertexShader:"varying vec3 vW; void main(){ vW = vec3(position.x, 0.0, position.z); gl_Position = projectionMatrix*viewMatrix*vec4(vW, 1.0); }",fragmentShader:`precision highp float; varying vec3 vW; ${Ua} ${sc} ${Nr} ${r0} ${Ec}
      void main(){ float h = hMap(vW.xz); if (h > 0.6) discard; float depth = max(0.0, -h); float dist = length(vW - cameraPosition);
        vec4 f = texF(tField, vW.xz/${Nt*2}.0+0.5); vec4 bk = texture2D(tBake, vW.xz/${Nt*2}.0+0.5);
        vec2 p = vW.xz; float t = uTime; float fade = 1.0/(1.0 + dist*0.004);
        vec2 g = vec2(gn(p*0.09 + t*0.35), gn(p*0.09 + 9.0 - t*0.3))*0.045 + vec2(gn(p*0.42 + t*0.9), gn(p*0.42 + 5.0 + t*0.8))*0.07*fade + vec2(gn(p*1.7 - t*1.6), gn(p*1.7 + 3.0 + t*1.7))*0.07*fade*fade;
        vec3 n = normalize(vec3(g.x, 1.0, g.y)); vec3 V = normalize(cameraPosition - vW); vec3 R = reflect(-V, n); R.y = abs(R.y) + 0.004; R = normalize(R);
        float fr = 0.03 + 0.97*pow(1.0 - max(dot(n, V), 0.0), 5.0);
        vec3 rc = skyTex(R); float s = 6.0; vec3 hp; bool hit = false;
        for (int i = 0; i < 26; i++) { hp = vW + R*s; if (hp.y > 760.0) break; if (hMap(hp.xz) > hp.y) { hit = true; break; } s *= 1.24; }
        if (hit) { vec4 hb = texture2D(tBake, hp.xz/${Nt*2}.0+0.5); vec2 q = hb.xy*2.0-1.0; vec3 N = vec3(q.x, sqrt(max(0.0025, 1.0-dot(q,q))), q.y); vec3 a = mix(vec3(0.5,0.31,0.2), lay(hp.y), smoothstep(0.2, 0.45, 1.0-N.y)); rc = applyFog(lit(a, N, hb.z, hb.w, hp), hp); }
        float vis = bk.z*cloudSh(p);
        vec3 body = mix(vec3(0.16, 0.115, 0.06), vec3(0.035, 0.075, 0.06), smoothstep(0.3, 3.5, depth)); body *= uSunCol*0.32*vis*max(uSunDir.y,0.25) + uAmb*0.8*bk.w;
        vec3 c = mix(body, rc, fr) + uSunCol*vis*pow(max(dot(R, uSunDir), 0.0), 700.0)*14.0;
        float nar = 1.0 - smoothstep(60.0, 150.0, f.z); float rap = smoothstep(0.30, 0.62, vn(vec2(f.y*0.004, 2.0)))*nar;
        float foam = smoothstep(0.55, 0.0, depth + 0.35*gn(p*0.5 + t))*0.5 + rap*smoothstep(0.50, 0.85, vn(vec2(f.y*0.05 - t*0.7, f.w*0.22))*0.55 + vn(vec2(f.y*0.33 - t*2.6, f.w*0.9))*0.45)*0.7;
        c = mix(c, vec3(0.80, 0.78, 0.74)*(uSunCol*0.36*vis + uAmb*bk.w), clamp(foam*(0.15 + 0.6*vn(p*1.3 - t) + 0.7*vn(p*4.1 + t*1.3)), 0.0, 0.9)); c *= mix(1.0, jetShadow(vW), 0.6);
        gl_FragColor = vec4(applyFog(c, vW), clamp(smoothstep(0.0, 0.7, depth) + foam*0.6, 0.0, 1.0)); }`}),e=new hi(Nt*2,Nt*2,1,1);e.rotateX(-Math.PI/2),Vl=new de(e,n),Vl.frustumCulled=!1,Vl.renderOrder=1,gt.add(Vl)}var o0=[];function Np(n){let e=document.createElement("canvas");e.width=e.height=256;let t=e.getContext("2d"),i=Mc(n==="leaf"?5:9);if(n==="shrub"){for(let r=0;r<420;r++){let a=(i()-.5)*2.5,o=70+i()*150,l=128+(i()-.5)*40,c=95+i()*120;t.strokeStyle=`rgb(${c},${c*.98},${c*.82})`,t.lineWidth=1.4+i()*1.6,t.beginPath(),t.moveTo(l,254),t.quadraticCurveTo(l+Math.sin(a)*o*.4,254-Math.cos(a)*o*.7,l+Math.sin(a)*o,254-Math.cos(a)*o),t.stroke()}for(let r=0;r<900;r++){let a=(i()-.5)*2.7,o=70+i()*150,l=110+i()*145;t.fillStyle=`rgb(${l},${l},${l*.86})`,t.beginPath(),t.ellipse(128+Math.sin(a)*o,254-Math.cos(a)*o,2+i()*4,1.5+i()*2.4,i()*6,0,7),t.fill()}}else for(let r=0;r<2300;r++){let a=i()*6.283,o=Math.pow(i(),.62)*122*(.72+.28*Math.sin(a*5+2*Math.sin(a*3))),l=128+Math.cos(a)*o,c=128+Math.sin(a)*o*.85,u=oe(150-(c-128)*.7+(i()-.5)*110,40,255);t.fillStyle=`rgb(${u},${u},${u*.9})`,t.beginPath(),t.ellipse(l,c,2+i()*3.4,1.4+i()*2,i()*6,0,7),t.fill()}let s=new ki(e);return s.anisotropy=4,s.colorSpace=fn,s}function Jh({geo:n,cell:e,n:t,kind:i,tex:s,size:r}){let a=new Ns;a.index=n.index;for(let g in n.attributes)a.setAttribute(g,n.attributes[g]);let o=new Float32Array(t*t*2),l=0;for(let g=0;g<t;g++)for(let y=0;y<t;y++)o[l++]=y-t/2,o[l++]=g-t/2;let c=10,u=[];for(let g=0;g<t;g+=c)for(let y=0;y<t;y+=c){let m=[];for(let p=g;p<Math.min(t,g+c);p++)for(let _=y;_<Math.min(t,y+c);_++)m.push(_-t/2,p-t/2);u.push({a:new Float32Array(m),x0:y-t/2,z0:g-t/2,x1:Math.min(t,y+c)-t/2,z1:Math.min(t,g+c)-t/2})}let h=new ei(o,2);h.setUsage(_a),a.setAttribute("aId",h),a.instanceCount=t*t;let f=new jt({side:i==="rock"?Bi:Ot,alphaToCoverage:i!=="rock",uniforms:{...yn,...Os,...Mo,tCard:{value:s||null},uCell:{value:e},uEye:{value:Ee()},uFwd:{value:new xe},uR:{value:e*t/2}},vertexShader:`precision highp float; attribute vec2 aId; ${i==="rock"?"":"attribute float aKind;"} uniform float uCell, uR; uniform vec3 uEye; uniform vec2 uFwd; varying vec3 vW, vN, vTint; varying vec2 vUv; varying float vVis, vAo, vK; ${Ua} ${sc}
      void main(){ vec2 id = floor(uEye.xz/uCell) + aId; vec2 r = h22(id), r2 = h22(id + 71.7); vec2 p = (id + r)*uCell; vec2 dl = p - uEye.xz; float D = length(dl);
        gl_Position = vec4(3.0, 3.0, 3.0, 1.0); vW = vec3(0.0); vN = vec3(0.0,1.0,0.0); vUv = vec2(0.0); vVis = vAo = vK = 0.0; vTint = vec3(1.0);
        if (D > uR*0.98 || (D > 60.0 && dot(dl/D, uFwd) < 0.1*length(uFwd))) return;
        float h = hMap(p); if (h < 1.4) return;
        vec4 b = textureLod(tBake, p/${Nt*2}.0+0.5, 1.0); vec2 q = b.xy*2.0-1.0; float ny = sqrt(max(0.0, 1.0-dot(q,q))); vec4 f = textureLod(tField, p/${Nt*2}.0+0.5, 0.0);
        float edge = 1.0 - smoothstep(0.72, 0.98, D/uR); float S = 0.0;
        ${i==="shrub"?"float wet = 1.0 - smoothstep(5.0, 16.0, h); float cl = smoothstep(0.30, 0.78, 0.6*vn(p*0.016) + 0.4*vn(p*0.055 + 9.0)); float den = (0.10 + 0.95*cl)*(0.55 + 0.45*wet); if (r2.x > den || ny < 0.80) return; S = (0.32 + 0.55*r2.y + 1.5*pow(r2.y, 7.0))*(1.0 + 0.7*wet)*(0.7 + 0.5*cl); vTint = mix(mix(vec3(0.36,0.34,0.21), vec3(0.50,0.36,0.19), r.y), mix(vec3(0.17,0.21,0.075), vec3(0.36,0.31,0.13), r.x), wet*(0.4 + 0.6*r2.y));":""}
        ${i==="tree"?"float wet = (1.0 - smoothstep(6.0, 18.0, h))*smoothstep(2.0, 3.0, h); float rim = smoothstep(330.0, 420.0, h)*0.10 + 0.03; float den = max(wet*0.75*smoothstep(0.35, 0.6, vn(p*0.012)), rim); if (r2.x > den || ny < 0.86) return; if (f.x < 26.0 && wet > 0.1) return; S = mix(0.55 + 0.35*r2.y, 0.9 + 0.75*r2.y, wet); vTint = mix(vec3(0.11,0.13,0.065), mix(vec3(0.13,0.17,0.055), vec3(0.32,0.22,0.05), step(0.84, r.y)), wet)*(0.75 + 0.5*r2.x);":""}
        ${i==="rock"?"float tal = smoothstep(0.97, 0.80, ny)*smoothstep(0.55, 0.72, ny); if (r2.x > 0.10 + 0.6*tal) return; S = 0.5 + 5.5*pow(r2.y, 5.0) + 1.3*tal*r.x;":""}
        S *= edge; if (S < 0.02) return;
        float a = r.x*6.2831; mat2 R = mat2(cos(a), -sin(a), sin(a), cos(a)); vec3 o = position; vec3 nn = normal;
        ${i==="rock"?"o *= vec3(1.0 + 0.5*r.y, 0.65 + 0.35*r.x, 1.0); nn /= vec3(1.0 + 0.5*r.y, 0.65 + 0.35*r.x, 1.0); o.y -= 0.12;":""}
        o.xz = R*o.xz; nn.xz = R*nn.xz; o *= S;
        ${i!=="rock"?"vK = aKind; o.xz += vec2(sin(uTime*1.7 + p.x), cos(uTime*1.4 + p.y))*0.02*o.y;":""}
        vW = vec3(p.x, h - 0.06, p.y) + o; vN = normalize(nn); vUv = uv; vVis = b.z; vAo = b.w; gl_Position = projectionMatrix*viewMatrix*vec4(vW, 1.0); }`.replace("precision highp float;","uniform float uTime;"),fragmentShader:`precision highp float; varying vec3 vW, vN, vTint; varying vec2 vUv; varying float vVis, vAo, vK; uniform sampler2D tCard; ${Ua} ${Nr} ${i==="rock"?Ec:""}
      void main(){ ${i==="rock"?"vec3 alb, n; vec3 N = normalize(vN); rock(vW, normalize(vec3(N.x, N.y*0.35, N.z)), 0.0, alb, n); gl_FragColor = vec4(applyFog(lit(alb, normalize(N + n*0.6), vVis, vAo*(0.6 + 0.4*N.y), vW), vW), 1.0);":`vec4 t = texture2D(tCard, vUv); if (vK > 0.5) t = vec4(0.45, 0.36, 0.28, 1.0); ${i==="shrub"?"t.a *= smoothstep(1.0, 0.62, length((vUv - vec2(0.5, 0.08))*vec2(2.0, 1.12)));":"t.a *= smoothstep(1.02, 0.7, length(vUv - 0.5)*2.0) + step(0.5, vK);"} float a = (t.a - 0.42)/max(fwidth(t.a), 0.001) + 0.5; if (a < 0.05) discard;
        vec3 N = normalize(vN); vec3 alb = (vK > 0.5 ? t.rgb*0.4 : vTint*(0.18 + 1.5*t.r*t.r)); float back = pow(max(dot(normalize(vW - cameraPosition), uSunDir), 0.0), 3.0);
        vec3 c = lit(alb, N, vVis, vAo, vW) + alb*uSunCol*vVis*(0.10 + 0.6*back) + alb*(uAmb*0.5 + uBounce*0.5); gl_FragColor = vec4(applyFog(c, vW), clamp(a, 0.0, 1.0)); `}
      }`}),d=new de(a,f);return d.frustumCulled=!1,gt.add(d),o0.push({mesh:d,m:f,g:a,ids:h,blocks:u,cell:e,R:e*t/2}),d}function z_(){let n=(o,l,c,u,h,f,d=0,g=.75,y=null)=>{let m=new hi(o,l);m.rotateX(d),m.rotateY(f);let p=m.attributes.normal;m.translate(c,u,h);let _=m.attributes.position;for(let v=0;v<4;v++){let x=Ee(_.getX(v),(_.getY(v)-u)*.6,_.getZ(v)).normalize();x.y+=g,x.normalize(),p.setXYZ(v,x.x,x.y,x.z)}return m.setAttribute("aKind",new lt([0,0,0,0],1)),m},e=Hi([0,1.05,2.1].map(o=>n(1.7,1.15,0,.5,0,o))),t=Mc(31),i=[];for(let o=0;o<26;o++){let l=o*2.4,c=o/25*1.9-.75,u=Math.cos(c*.8)*(1.5+1.1*t());i.push(n(2.5+t()*1.4,2.1+t()*1.1,Math.cos(l)*u,5.3+c*2.5,Math.sin(l)*u,t()*6.28,(t()-.5)*1.4,.35))}let s=new an(.16,.34,5,6,1,!0);s.translate(0,2.4,0),s.setAttribute("aKind",new lt(new Array(s.attributes.position.count).fill(1),1)),i.push(s);let r=Hi(i),a=new Pl(1,2);{let o=a.attributes.position,l=Ee(),c=(h,f,d)=>{let g=Math.sin(h*12.7+f*31.1+d*7.3)*43.5;return g-Math.floor(g)},u=[...Array(9)].map((h,f)=>({n:Ee(c(f,1,2)-.5,c(f,3,4)-.5,c(f,5,6)-.5).normalize(),d:.62+.22*c(f,7,8)}));for(let h=0;h<o.count;h++){l.fromBufferAttribute(o,h);for(let f of u){let d=l.dot(f.n);d>f.d&&l.addScaledVector(f.n,f.d-d)}o.setXYZ(h,l.x,l.y,l.z)}a.computeVertexNormals()}Jh({geo:e,cell:4.6,n:170,kind:"shrub",tex:Np("shrub")}),Jh({geo:r,cell:17,n:150,kind:"tree",tex:Np("leaf")}),Jh({geo:a,cell:13,n:84,kind:"rock"})}var Ea=Ee();function N_(n){n.getWorldDirection(Ea);let e=Math.hypot(Ea.x,Ea.z)||1;for(let t of o0)t.m.uniforms.uEye.value.copy(n.position),t.m.uniforms.uFwd.value.set(Ea.x/e,Ea.z/e),Math.abs(Ea.y)>.75&&t.m.uniforms.uFwd.value.set(0,0),U_(t,n)}function U_(n,e){let t=n.R*Ln.far,i=n.cell,s=e.position.x,r=e.position.z,a=Math.floor(s/i),o=Math.floor(r/i),l=n.ids.array,c=0;n.m.uniforms.uR.value=t;for(let u of n.blocks){let h=(a+u.x0)*i,f=(o+u.z0)*i,d=(a+u.x1)*i,g=(o+u.z1)*i,y=Math.max(h-s,0,s-d),m=Math.max(f-r,0,r-g);y*y+m*m>t*t||(La.min.set(h-14,-10,f-14),La.max.set(d+14,1e3,g+14),od.intersectsBox(La)&&(l.set(u.a,c),c+=u.a.length))}n.g.instanceCount=c/2,n.mesh.visible=c>0,n.ids.clearUpdateRanges(),n.ids.addUpdateRange(0,c),n.ids.needsUpdate=!0}var ht={w:0,h:0,scale:1,mips:[],blur:0,dmg:0,gloc:0,fade:0,haze:new Wt(0,0,0,0),slow:0,sat:1},Gl=Pr({t:{value:null},px:{value:new xe},uFirst:{value:0}},`varying vec2 vUv; uniform sampler2D t; uniform vec2 px; uniform float uFirst;
  vec3 s(vec2 o){ vec3 c = texture2D(t, vUv + o*px).rgb; if (uFirst > 0.5) { c = min(c, vec3(24.0)); float l = max(c.r, max(c.g, c.b)); c *= 0.05 + smoothstep(1.1, 2.6, l); } return c; }
  void main(){ gl_FragColor = vec4(s(vec2(0.0))*0.25 + (s(vec2(-1,-1)) + s(vec2(1,-1)) + s(vec2(-1,1)) + s(vec2(1,1)))*0.125 + (s(vec2(-2,0)) + s(vec2(2,0)) + s(vec2(0,2)) + s(vec2(0,-2)))*0.0625, 1.0); }`),Wl=Pr({t:{value:null},px:{value:new xe},k:{value:1}},`varying vec2 vUv; uniform sampler2D t; uniform vec2 px; uniform float k;
  void main(){ vec3 c = texture2D(t, vUv).rgb*4.0; c += (texture2D(t, vUv+vec2(px.x,0)).rgb + texture2D(t, vUv-vec2(px.x,0)).rgb + texture2D(t, vUv+vec2(0,px.y)).rgb + texture2D(t, vUv-vec2(0,px.y)).rgb)*2.0;
  c += texture2D(t, vUv+px).rgb + texture2D(t, vUv-px).rgb + texture2D(t, vUv+vec2(px.x,-px.y)).rgb + texture2D(t, vUv+vec2(-px.x,px.y)).rgb; gl_FragColor = vec4(c/16.0*k, 1.0); }`,{blending:ui,transparent:!0}),jh=Pr({t:{value:null},uSun:{value:new F}},`varying vec2 vUv; uniform sampler2D t; uniform vec3 uSun; float h(vec2 p){ return fract(sin(dot(p, vec2(12.9, 78.2)))*43758.5); }
  void main(){ vec2 d = (uSun.xy - vUv)*0.9/36.0; vec2 p = vUv + d*h(gl_FragCoord.xy); vec3 a = vec3(0.0); float w = 1.0; for (int i = 0; i < 36; i++) { vec2 q = clamp(p, 0.001, 0.999); vec3 c = min(texture2D(t, q).rgb, vec3(6.0)); a += c*smoothstep(0.55, 2.0, max(c.r, c.g))*w*smoothstep(0.55, 0.0, length((q - uSun.xy)*vec2(1.6, 1.0))); w *= 0.955; p += d; } gl_FragColor = vec4(a/36.0*uSun.z, 1.0); }`),Up=Pr({t:{value:null},tB:{value:null},tR:{value:null},uExp:{value:1},uBlur:{value:0},uVP:{value:new xe(.5,.5)},uDmg:{value:0},uG:{value:0},uFade:{value:0},uHz:{value:ht.haze},uTime:yn.uTime,uAsp:{value:1},uWarm:{value:0},uSat:{value:1},uSunS:{value:new F}},`varying vec2 vUv;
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
    gl_FragColor = vec4(c, 1.0); }`),Ys=null,Bs={w:innerWidth,h:innerHeight};function ac(n){Bs.w=Na.clientWidth||innerWidth,Bs.h=Na.clientHeight||innerHeight;let e=Math.min(window.devicePixelRatio||1,Ln.dpr),t=Math.max(xs?240:320,Math.round(Bs.w*e*ht.scale)),i=Math.max(180,Math.round(Bs.h*e*ht.scale));if(!n&&t===ht.w&&i===ht.h)return;ht.w=t,ht.h=i,wt.setSize(t,i,!1),De.aspect=Bs.w/Bs.h,De.updateProjectionMatrix(),Ys?.dispose(),ht.mips.forEach(a=>a.dispose()),ht.rays?.dispose(),Ys=new Fn(t,i,{type:Oi,samples:Ln.msaa,depthBuffer:!0}),ht.mips=[];let s=t>>1,r=i>>1;for(let a=0;a<(Ln.mips||6)&&r>8;a++)ht.mips.push(new Fn(s,r,{type:Oi,depthBuffer:!1})),s>>=1,r>>=1;ht.rays=new Fn(t>>2,i>>2,{type:Oi,depthBuffer:!1})}var yr=Ee(),Qh=Ee();function F_(){let n=ht.mips,e=Ys;n.forEach((a,o)=>{Gl.uniforms.t.value=e.texture,Gl.uniforms.px.value.set(1/e.width,1/e.height),Gl.uniforms.uFirst.value=o?0:1,Ar(Gl,a),e=a});for(let a=n.length-1;a>0;a--)Wl.uniforms.t.value=n[a].texture,Wl.uniforms.px.value.set(1/n[a].width,1/n[a].height),Wl.uniforms.k.value=.95,Ar(Wl,n[a-1]);De.getWorldDirection(Qh);let t=Qh.dot(Yi),i=0;t>.1&&Ln.rays!==!1&&(yr.copy(De.position).addScaledVector(Yi,5e3).project(De),i=zt(.25,.8,t)*(1-zt(1.1,1.9,Math.max(Math.abs(yr.x),Math.abs(yr.y))))),Ln.rays===!1&&(ht.blur=0),jh.uniforms.t.value=Ys.texture,jh.uniforms.uSun.value.set(yr.x*.5+.5,yr.y*.5+.5,i*2.2),i>.001?Ar(jh,ht.rays):(wt.setRenderTarget(ht.rays),wt.setClearColor(0,1),wt.clear());let s=i>0&&Dr(De.position,Qh.copy(De.position).addScaledVector(Yi,1800))?1:0;ht.sunVis=Rt(ht.sunVis||0,s,12,.016);let r=Up.uniforms;r.t.value=Ys.texture,r.tB.value=n[0].texture,r.tR.value=ht.rays.texture,r.uExp.value=bo.S.exp,r.uBlur.value=ht.blur,r.uDmg.value=ht.dmg,r.uG.value=ht.gloc,r.uFade.value=ht.fade,r.uAsp.value=De.aspect,r.uWarm.value=bo.S.warm,r.uSat.value=ht.sat,r.uSunS.value.set(yr.x*.5+.5,yr.y*.5+.5,i*ht.sunVis),Ar(Up,null)}var l0=new Fn(256,256,{depthBuffer:!1}),_r=new hr(-16,16,16,-16,1,200),c0=new qt({color:16777215,fog:!1,side:Ot});_r.layers.set(4);yn.uJetSh.value=l0.texture;var B_=new bt().set(.5,0,0,.5,0,.5,0,.5,0,0,.001,0,0,0,0,1);function k_(){_r.position.copy($e.position).addScaledVector(Yi,60),_r.up.set(0,1,0),_r.lookAt($e.position),_r.updateMatrixWorld();let n=_r.matrixWorldInverse,e=new bt().makeScale(1/16,1/16,-1).multiply(n),t=e.elements;t[14]-=60,yn.uJetShM.value.copy(B_).multiply(e),gt.overrideMaterial=c0;let i=gt.background,s=wt.shadowMap.autoUpdate;wt.shadowMap.autoUpdate=!1,wt.setRenderTarget(l0),wt.setClearColor(0,1),wt.clear(),$e.visible&&wt.render(gt,_r),gt.overrideMaterial=null,wt.shadowMap.autoUpdate=s}var Ln={dpr:1.25,msaa:4},$e=new it;gt.add($e);var u0={value:new bt},Ze=n=>9.15-n;function ho(n,e,t={}){let i=new zs({color:16777215,roughness:.6,metalness:.12,clearcoat:.12,clearcoatRoughness:.55,...t});return i.onBeforeCompile=s=>{s.uniforms.uJetInv=u0,s.uniforms.uSunVis=rd,s.uniforms.uTop={value:new qe(n)},s.uniforms.uBot={value:new qe(e)},s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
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
roughnessFactor = clamp(roughnessFactor + (jn(vOP*3.1) - 0.5)*0.22, 0.2, 1.0);`).replace("getDirectionalLightInfo( directionalLight, directLight );","getDirectionalLightInfo( directionalLight, directLight ); directLight.color *= uSunVis;")},i}var st={paint:ho(6252400,9278619),paintDS:ho(6252400,9278619,{side:Ot}),paintDark:ho(5199454,6252141,{roughness:.66}),radome:ho(6910330,8225931,{roughness:.5}),metal:new _t({color:4013891,metalness:.85,roughness:.42}),petal:new _t({color:4867392,metalness:.8,roughness:.48,side:Ot}),dark:new _t({color:789775,metalness:.2,roughness:.8}),duct:new _t({color:1382170,roughness:.9,side:Cn}),glass:(()=>{let n=new zs({color:9407080,metalness:.08,roughness:.03,transparent:!0,opacity:.4,clearcoat:1,clearcoatRoughness:.02,ior:1.5,specularIntensity:1,iridescence:.3,iridescenceIOR:1.4,envMapIntensity:2.2,depthWrite:!1,side:Ot});return n.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`float frz = pow(1.0 - abs(dot(normalize(vNormal), normalize(vViewPosition))), 3.0); diffuseColor.a = mix(diffuseColor.a, 0.93, frz);
#include <opaque_fragment>`)},n})(),frame:new _t({color:3817285,metalness:.3,roughness:.6,side:Ot}),combiner:new zs({color:10479800,metalness:0,roughness:.05,transparent:!0,opacity:.05,depthWrite:!1,side:Ot}),helmet:new _t({color:14276300,roughness:.45}),visor:new zs({color:1118740,metalness:.7,roughness:.08,clearcoat:1}),visorCover:new _t({color:13223354,roughness:.5}),mask:new _t({color:2895408,roughness:.55}),hose:new _t({color:3820094,roughness:.7}),suit:new _t({color:7040850,roughness:.85}),vest:new _t({color:5198912,roughness:.8}),strap:new _t({color:2763557,roughness:.7}),glove:new _t({color:5917240,roughness:.7}),seat:new _t({color:2303530,roughness:.7,metalness:.2}),cushion:new _t({color:4016698,roughness:.9}),yellow:new _t({color:14267690,roughness:.5}),tank:ho(7568259,9278619),bomb:new _t({color:6187598,roughness:.6,metalness:.2}),missile:new _t({color:13158596,roughness:.45,metalness:.2}),slime:new qt({color:new qe(.35,1.1,.4)}),navR:new qt({color:new qe(2.4,.15,.1)}),navG:new qt({color:new qe(.15,2.2,.5)}),navW:new qt({color:new qe(2.2,2.2,2)}),strobe:new qt({color:new qe(4,4,4)})},O_=n=>n.traverse(e=>{e.isMesh&&!e.userData.fx&&(e.castShadow=!0,e.receiveShadow=!0)});function ni(n,e=!0,t=!1,i=!1,s=null){let r=n[0].length,a=[],o=[];for(let h of n)for(let f of h)a.push(f[0],f[1],f[2]);let l=e?r:r-1;for(let h=0;h<n.length-1;h++)for(let f=0;f<l;f++){if(s&&s(h,f))continue;let d=h*r+f,g=h*r+(f+1)%r,y=(h+1)*r+f,m=(h+1)*r+(f+1)%r;o.push(d,y,g,g,y,m)}let c=(h,f)=>{let d=n[h],g=0,y=0,m=0;for(let _ of d)g+=_[0],y+=_[1],m+=_[2];let p=a.length/3;a.push(g/r,y/r,m/r);for(let _=0;_<l;_++){let v=h*r+_,x=h*r+(_+1)%r;f?o.push(p,v,x):o.push(p,x,v)}};t&&c(0,!1),i&&c(n.length-1,!0);let u=new Ht;return u.setAttribute("position",new lt(a,3)),u.setIndex(o),u.computeVertexNormals(),u}var Sc=(n,e)=>{if(e<=n[0][0])return n[0].slice(1);for(let t=0;t<n.length-1;t++)if(e<=n[t+1][0]){let i=(e-n[t][0])/(n[t+1][0]-n[t][0]),s=i*i*(3-2*i),r=_e(i,s,.55);return n[t].slice(1).map((a,o)=>_e(a,n[t+1][o+1],r))}return n[n.length-1].slice(1)},H_=[[0,0,0,0,0,2,2,0,0],[.12,.085,-.075,.085,.005,2,2,0,0],[.6,.255,-.185,.235,.03,2,2,0,0],[1.1,.4,-.245,.33,.06,2.1,2.1,0,0],[1.65,.505,-.29,.405,.08,2.2,2.2,0,0],[2.3,.6,-.325,.47,.1,2.4,2.4,0,0],[3,.7,-.36,.51,.14,2.7,2.6,0,0],[3.4,.76,-.38,.53,.2,3.2,2.7,0,0],[4.4,.82,-.41,.58,.36,4,2.8,0,0],[5.2,.84,-.43,.61,.4,4,2.9,0,0],[6,.86,-.45,.62,.4,3.6,3,0,0],[6.45,.88,-.45,.63,.38,3.2,3,.02,0],[7.1,.9,-.46,.64,.34,3.2,3,.05,0],[8.1,.94,-.47,.66,.3,3.2,3,.12,0],[9.1,.96,-.48,.74,.25,3.2,3.2,.2,.02],[10.1,.91,-.49,.94,.18,3.3,3.4,.22,.08],[11.1,.81,-.5,1.1,.12,3.4,3.6,.22,.14],[12.1,.63,-.5,1.12,.07,3.4,3.6,.18,.18],[13.1,.36,-.48,1.06,.03,3.4,3.4,.12,.2],[14.1,.16,-.45,.94,0,3.2,3.2,.07,.2],[15.1,.05,-.42,.78,-.04,3,3,.03,.18],[16.2,-.06,-.34,.48,-.12,2.6,2.6,0,.1],[16.9,-.12,-.25,.28,-.17,2.4,2.4,0,.04]],V_=16.9,ld=.84,Rr=34,cd=24,G_=[[3.34,.765,9],[3.8,1.1,9],[4.3,1.255,9],[4.74,1.3,9],[5.4,1.275,9],[6,1.17,9],[6.45,1.05,.62],[7.2,1.02,.46],[8.1,.99,.36],[8.8,.95,.3]],Hs=3.34,Ra=3.8,Mr=6.45;function Eo(n){let e=Sc(H_,n),[t,i,s,r,a,o,l]=e,c=t-l-r;return{P:e,H:c,ySill:r+ld*c,zS:s*Math.pow(1-Math.pow(ld,a),1/a)}}function vo(n,e,t){let[i,s,r,a,o,l,c]=t.P,u=a+t.H*Math.pow(Math.max(0,1-Math.pow(Math.min(1,Math.abs(e)/Math.max(r,1e-4)),o)),1/o)+c*Math.exp(-((e/.27)**2));if(n>=Hs&&n<=8.8){let[h,f]=Sc(G_,n),d=Math.min(t.zS,f);Math.abs(e)<d&&(u=Math.max(u,t.ySill+(h-t.ySill)*Math.pow(1-Math.pow(Math.abs(e)/d,2.3),1/2.3)-zt(7.9,8.8,n)*.6))}return u}function Jl(n){let e=Eo(n),[t,i,s,r,a,o,l,c]=e.P,u=[],h=Math.asin(Math.pow(ld,a/2)),f=Math.PI+2*h;for(let d=0;d<Rr;d++){let g=h-f*d/(Rr-1),y=Math.cos(g),m=Math.sin(g),p=m>=0?a:o,_=s*Math.sign(y)*Math.pow(Math.abs(y),2/p),v=m>=0?r+e.H*Math.pow(m,2/p):r-(r-i)*Math.pow(-m,2/p);m<0&&(v+=c*Math.exp(-((_/.36)**2))*Math.min(1,-m*3)),u.push([Ze(n),v,_])}for(let d=1;d<=cd;d++){let g=e.zS*Math.cos(Math.PI-Math.PI*d/(cd+1));u.push([Ze(n),vo(n,g,e),g])}return u}function h0(n,e){let t=Eo(n),i=-t.zS*Math.cos(Math.PI*e),s=new F(Ze(n),vo(n,i,t),i),r=.004,a=Eo(n+r),o=-a.zS*Math.cos(Math.PI*e),l=new F(Ze(n+r),vo(n+r,o,a),o),c=Math.min(1,e+r),u=-t.zS*Math.cos(Math.PI*c),h=new F(Ze(n),vo(n,u,t),u),f=Math.max(0,e-r),d=-t.zS*Math.cos(Math.PI*f),g=new F(Ze(n),vo(n,d,t),d),y=new F().subVectors(h,g).cross(new F().subVectors(l,s)).normalize();return y.y<0&&Math.abs(y.z)<.9&&y.negate(),Math.abs(y.z)>=.9&&Math.sign(y.z)!==Math.sign(i||1)&&y.negate(),{p:s,n:y}}var Sa=(()=>{let n=[];for(let e=0;e<=92;e++){let t=e/92;n.push(V_*(t<.12?.12*Math.pow(t/.12,1.6):t))}for(let e=0;e<=34;e++)n.push(_e(Hs,Mr,e/34));return n.push(Ra),[...new Set(n.map(e=>+e.toFixed(5)))].sort((e,t)=>e-t).filter((e,t,i)=>t===0||e-i[t-1]>.004||[Hs,Ra,Mr].includes(e))})(),fs=new it;{let n=Rr+cd,e=Sa.map(f=>Jl(Math.max(f,5e-4))),t=f=>Sa[f]>=Hs-1e-6&&Sa[f+1]<=Mr+1e-6,i=ni(e,!0,!1,!0,(f,d)=>t(f)&&d>=Rr-1);$e.add(new de(i,st.paintDS));let s=Sa.filter(f=>f<=1.65).map(f=>Jl(Math.max(f,5e-4)).map(([d,g,y])=>[d,g*1.004,y*1.004]));$e.add(new de(ni(s,!0),st.radome));let r=f=>{let d=Jl(f);return[d[Rr-1],...d.slice(Rr,n),d[0]]},a=Sa.filter(f=>f>=Hs-1e-6&&f<=Ra+1e-6),o=Sa.filter(f=>f>=Ra-1e-6&&f<=Mr+1e-6),l=new de(ni(a.map(r),!1),st.glass);l.renderOrder=3,l.userData.fx=!0;let c=new de(ni(o.map(r),!1),st.glass);c.renderOrder=3,c.userData.fx=!0,fs.add(l,c),fs.userData.glass=[c,l];let u=(f,d,g,y,m,p,_)=>{let v=[];for(let A=0;A<=m;A++){let S=_e(f,d,A/m),C=[];for(let I=0;I<=p;I++){let{p:w,n:b}=h0(S,_e(g,y,I/p));w.addScaledVector(b,_),C.push([w.x,w.y,w.z])}v.push(C)}let x=ni(v,!1);return new de(x,st.frame)};fs.add(u(Hs-.01,Hs+.035,0,1,1,40,.005)),fs.add(u(Ra-.035,Ra+.035,0,1,2,40,.008)),fs.add(u(Mr-.1,Mr+.005,0,1,2,40,.007));for(let[f,d]of[[0,.03],[.97,1]])fs.add(u(Hs,Mr,f,d,40,2,.005));let h=new de(new Dt(.9,.02,Eo(6).zS*1.9),st.dark);h.position.set(Ze(6),Eo(6).ySill-.03,0),fs.add(h),$e.add(fs)}var W_=[[10.4,-.22,.26,.2],[11.6,-.27,.42,.33],[13.5,-.3,.43,.34],[15.2,-.32,.43,.37],[16.35,-.33,.415,.405]];for(let n of[1,-1]){let e=[];for(let t=0;t<=40;t++){let i=_e(10.4,16.35,t/40),[s,r,a]=Sc(W_,i),o=[];for(let l=0;l<40;l++){let c=l/40*Math.PI*2;o.push([Ze(i),s+a*Math.sin(c),n*.52+r*Math.cos(c)])}e.push(o)}$e.add(new de(ni(e,!0,!1,!0),st.paintDS))}{let n=new de(new Dt(1.5,.07,.09),st.paintDark);n.position.set(Ze(15.9),-.43,0),n.rotation.z=.05,$e.add(n);let e=new de(new Dt(.16,.1,.12),st.metal);e.position.set(Ze(16.68),-.46,0),$e.add(e)}var q_=[[4.35,.5,.4,.42,.01],[5,.82,.37,.41,.06],[6,1.23,.33,.4,.1],[7.35,1.66,.27,.37,.14],[8.7,2.05,.18,.33,.17],[9.62,2.7,.1,.28,.18],[10.1,3.6,.03,.22,.12]];function X_(n,e){let[t,i,s,r]=Sc(q_,n),a=.36,o=[],l=12;for(let c=0;c<=l;c++){let u=c/l;o.push([Ze(n),_e(s,i,u)+r*.55*Math.pow(1-u,.75),e*_e(a,t,Math.pow(u,.9))])}for(let c=l-1;c>=1;c--){let u=c/l;o.push([Ze(n),_e(s,i,u)-r*.45*Math.pow(1-u,.9),e*_e(a,t,Math.pow(u,.9))])}return o}for(let n of[1,-1]){let e=[];for(let i=0;i<=44;i++)e.push(X_(_e(4.35,10.1,i/44),n));let t=ni(e,!0,!1,!1);if(n<0){let i=t.index.array;for(let s=0;s<i.length;s+=3){let r=i[s];i[s]=i[s+1],i[s+1]=r}t.computeVertexNormals()}$e.add(new de(t,st.paintDS))}var br={zin:.71,zoT:1.19,zoB:1.08,yT:.27,yB:-.44},Y_=(n,e)=>5.4+(br.yT-n)*.55+(e-br.zin)*.35;function ql(n,e,t=0){let i=_e(br.zin,.56,n)+t,s=_e(br.zoT,1.02,n)-t,r=_e(br.zoB,.98,n)-t,a=_e(br.yT,.12,n)-t,o=_e(br.yB,-.47,n)+t,l=.07,c=[[i,a],[s,a],[r,o],[i,o]],u=[];for(let h=0;h<4;h++){let f=c[h],d=c[(h+1)%4];for(let g=0;g<6;g++){let y=g/6,m=_e(f[0],d[0],y),p=_e(f[1],d[1],y),_=_e(Y_(p,m),10.6,n);u.push([Ze(_),p,e*m])}}return u.map((h,f)=>{let d=u[(f+u.length-1)%u.length],g=u[(f+1)%u.length];return f%6===0?[h[0],(d[1]+g[1]+h[1]*2)/4,(d[2]+g[2]+h[2]*2)/4]:h})}for(let n of[1,-1]){let e=[],t=[];for(let u=0;u<=30;u++){let h=Math.pow(u/30,1.3);e.push(ql(h,n))}for(let u=0;u<=8;u++)t.push(ql(u/8*.22,n,.05));let i=ni(e,!0),s=ni(t,!0,!1,!0);if(n<0)for(let u of[i,s]){let h=u.index.array;for(let f=0;f<h.length;f+=3){let d=h[f];h[f]=h[f+1],h[f+1]=d}u.computeVertexNormals()}$e.add(new de(i,st.paintDS)),$e.add(new de(s,new _t({color:1052947,roughness:.95,side:Ot})));let r=ni([ql(0,n,0),ql(.004,n,.05)],!0);$e.add(new de(r,st.paintDS));let a=[];for(let[u,h]of[[5.2,.28],[6.6,.28],[6.6,-.45],[5.62,-.45]])a.push([Ze(u),h]);let o=new Ls(a.map(([u,h])=>new xe(u,h))),l=new pr(o,{depth:.025,bevelEnabled:!1});l.translate(0,0,-.0125);let c=new de(l,st.paint);c.position.z=n*.69,$e.add(c);for(let u of[.12,-.2]){let h=new de(new Dt(.9,.025,.1),st.paintDark);h.position.set(Ze(6.3),u,n*.65),$e.add(h)}}var Gi=new it;$e.add(Gi);var Xl=new it,ud=(()=>{let n=(H,W,ce)=>new F(H,W,ce),e=Math.PI*2,t=Math.PI/180,i=new _t({vertexColors:!0,roughness:.62,metalness:.05}),s={suit:6054983,gsuit:7498573,vest:4606773,strap:3093032,metal:7632763,shell:14277075,housing:9409165,roll:1842463,visor:1840651,maskC:3882808,skin:12619634,boot:1775637,seat:2895666,pad:4081720,rail:5922145,glove:5587759,board:14473678},r=new qe,a=(H,W)=>{let ce=H.attributes.position.count,ne=new Float32Array(ce*3);r.setHex(W);for(let Me=0;Me<ce;Me++)r.toArray(ne,Me*3);return H.setAttribute("color",new rn(ne,3)),H},o=(H,W,ce)=>{let ne=Math.min(1,Math.max(0,(ce-H)/(W-H)));return ne*ne*(3-2*ne)},l=H=>W=>{let ce=0;for(;ce<H.length-2&&W>H[ce+1][0];)ce++;let[ne,...Me]=H[ce],[Qe,...be]=H[ce+1],Ie=o(ne,Qe,W);return Me.map((We,tt)=>We+(be[tt]-We)*Ie)},c=n(),u=n(),h=n(),f=n();function d(H,W,ce,ne,Me,Qe=n(0,0,1)){let be=H.getPointAt?H:new us(H,!1,"centripetal"),Ie=[],We=[],tt=[];for(let Ye=0;Ye<=W;Ye++){let Ve=Ye/W;be.getPointAt(Ve,c),be.getTangentAt(Ve,u),h.copy(Qe).addScaledVector(u,-Qe.dot(u)).normalize(),f.crossVectors(u,h).normalize();for(let dt=0;dt<ce;dt++){let B=dt/ce*e,Te=ne(Ve,B),Q=Array.isArray(Te)?Te[0]:Te,he=Array.isArray(Te)?Te[1]:Te;Ie.push(c.x+h.x*Q*Math.cos(B)+f.x*he*Math.sin(B),c.y+h.y*Q*Math.cos(B)+f.y*he*Math.sin(B),c.z+h.z*Q*Math.cos(B)+f.z*he*Math.sin(B)),r.setHex(typeof Me=="function"?Me(Ve,B):Me).toArray(We,We.length)}}for(let Ye=0;Ye<W;Ye++)for(let Ve=0;Ve<ce;Ve++){let dt=Ye*ce+Ve,B=Ye*ce+(Ve+1)%ce,Te=(Ye+1)*ce+Ve,Q=(Ye+1)*ce+(Ve+1)%ce;tt.push(dt,B,Te,B,Q,Te)}let ze=new Ht;return ze.setIndex(tt),ze.setAttribute("position",new lt(Ie,3)),ze.setAttribute("color",new lt(We,3)),ze.computeVertexNormals(),ze}let g=(H,W=.08)=>Math.sqrt(Math.max(.02,Math.min(1,H/W,(1-H)/W))),y=new bt,m=new pn,p=new Jn,_=(H,W,ce,ne,Me)=>(p.set(...ne||[0,0,0]),m.setFromEuler(p),y.compose(ce||n(),m,n(...Me||[1,1,1])),H.applyMatrix4(y),W!==void 0&&a(H,W),H),v=(H,W)=>{let ce=new de(Hi(H.map(ne=>{let Me=ne.index?ne.toNonIndexed():ne;for(let Qe of Object.keys(Me.attributes))["position","normal","color"].includes(Qe)||Me.deleteAttribute(Qe);return Me})),i);return W.add(ce),ce},x=(H,W,ce,ne,Me,Qe)=>_(new Dt(H,W,ce),ne,Me,Qe),A=[],S=new bt().compose(n(4.24,.24,0),new pn().setFromEuler(new Jn(0,0,.3)),n(1,1,1)),C=(H,W,ce,ne,Me)=>{H.translate(ce,ne,Me),H.applyMatrix4(S),A.push(a(H,W))};C(new Dt(.2,.27,.4),s.seat,-.19,.94,0),C(new Dt(.07,.2,.25),s.pad,-.075,.89,0),C(new Dt(.08,.56,.36),s.pad,-.085,.47,0),C(new Dt(.44,.13,.44),s.seat,.16,.045,0);for(let H of[1,-1])C(new Dt(.05,1.06,.035),s.rail,-.13,.52,H*.225);for(let H of[1,-1]){let W=[n(4.22,.36,H*.095),n(4.32,.37,H*.1),n(4.55,.46,H*.12),n(4.77,.5,H*.135),n(4.98,.35,H*.14),n(5.17,.19,H*.14)],ce=l([[0,.088,.075],[.22,.09,.08],[.5,.072,.064],[.6,.06,.06],[.78,.058,.058],[1,.044,.044]]);A.push(d(W,14,8,ne=>ce(ne),ne=>ne>.1&&ne<.84?s.gsuit:s.suit)),A.push(d([n(5.13,.23,H*.14),n(5.2,.19,H*.14),n(5.29,.29,H*.14)],4,6,ne=>[.05*g(ne,.25),.046*g(ne,.25)],s.boot))}A.push(x(.24,.016,.16,s.board,n(4.5,.53,.115),[.12,0,.27])),v(A,Gi);let I=n(4.3,.4,0),w=new it;w.position.copy(I),Gi.add(w);let b=new it;b.position.copy(I).negate(),w.add(b),w.rotation.z=-.07;let T=new us([n(4.33,.3,0),n(4.3,.42,0),n(4.255,.58,0),n(4.215,.74,0),n(4.17,.86,0),n(4.14,.94,0),n(4.13,1,0)],!1,"centripetal"),z=l([[0,.15,.11],[.12,.17,.13],[.33,.165,.13],[.55,.18,.14],[.72,.19,.13],[.84,.15,.1],[.9,.08,.075],[1,.082,.078]]),O=[d(T,14,12,(H,W)=>{let[ce,ne]=z(H);return[ce,ne*(Math.sin(W)>0?1.08:.92)]},(H,W)=>{if(H>.88)return s.suit;let ce=Math.cos(W),ne=Math.sin(W)>0;return ne&&H>.25&&H<.86&&(Math.abs(ce-.42)<.1||Math.abs(ce+.42)<.1)||ne&&Math.abs(H-.6)<.025&&Math.abs(ce)<.45||Math.abs(H-.18)<.03?s.strap:H>.3&&H<.86?s.vest:s.suit})];for(let H of[1,-1])O.push(x(.05,.06,.03,s.metal,n(4.27,.78,H*.085),[0,0,-.3]));let X=[];for(let H of[1,-1]){let W=new Lt;W.position.set(4.16,.84,H*.152),b.add(W),X.push(W)}v(O,b),Xl.position.set(4.11,.955,0),b.add(Xl);let G=[],ue=n(-.012,.086,0),K=.149,ye=.13,k=.124,D=H=>{let W=Math.abs(H);return(_e(5,-50,o(38*t,66*t,W))+_e(0,4,o(115*t,180*t,W)))*t},ie=(H,W,ce=0)=>{let ne=Math.exp(-(((Math.abs(H)-92*t)/(22*t))**2+((W+26*t)/(20*t))**2))*.016,Me=1+(ne+ce)/.14;return n(ue.x+K*Me*Math.cos(W)*Math.cos(H),ue.y+ye*Me*Math.sin(W),ue.z+k*Me*Math.cos(W)*Math.sin(H))};{let ce=[],ne=[],Me=[];for(let Ye=0;Ye<22;Ye++){let Ve=-Math.PI+Ye/22*e,dt=D(Ve);for(let B=0;B<=8;B++){let Te=B/8,Q=dt+(90*t-dt)*Te,he=ie(Ve,Q);ce.push(he.x,he.y,he.z);let Be=Math.abs(Ve)<78*t&&Q>4*t&&Q<40*t;r.setHex(B===0?s.roll:Be?s.housing:Math.abs(Math.abs(Ve)-150*t)<9*t&&B>1&&B<5?8358546:s.shell).toArray(ne,ne.length)}}for(let Ye=0;Ye<22;Ye++)for(let Ve=0;Ve<8;Ve++){let dt=Ye*9+Ve,B=(Ye+1)%22*9+Ve;Me.push(dt,dt+1,B,B,dt+1,B+1)}let Qe=new Ht;Qe.setIndex(Me),Qe.setAttribute("position",new lt(ce,3)),Qe.setAttribute("color",new lt(ne,3)),Qe.computeVertexNormals(),G.push(Qe);let be=[],Ie=[],We=9,tt=3;for(let Ye=0;Ye<=We;Ye++){let Ve=(-70+140*Ye/We)*t;for(let dt=0;dt<=tt;dt++){let B=ie(Ve,(-27+35*dt/tt)*t,.013);be.push(B.x,B.y,B.z)}}for(let Ye=0;Ye<We;Ye++)for(let Ve=0;Ve<tt;Ve++){let dt=Ye*(tt+1)+Ve,B=dt+tt+1;Ie.push(dt,dt+1,B,B,dt+1,B+1)}let ze=new Ht;ze.setIndex(Ie),ze.setAttribute("position",new lt(be,3)),ze.computeVertexNormals(),G.push(a(ze,s.visor))}G.push(_(new Gn(1,10,7),s.skin,n(.012,.03,0),[0,0,-.1],[.1,.115,.076])),G.push(d([n(.03,-.11,0),n(.02,-.02,0)],1,8,()=>[.05,.052],s.skin));let Ce=new us([n(.084,-.012,0),n(.112,-.024,0),n(.14,-.04,0)]),$=l([[0,.04,.049],[.5,.032,.035],[1,.016,.017]]);G.push(d(Ce,4,8,(H,W)=>{let[ce,ne]=$(H);return[ce*(1+.28*Math.min(0,Math.sin(W)))*g(1-H*.5,.1),ne*g(1-H*.5,.1)]},H=>H<.12?s.roll:s.maskC)),G.push(d([n(.145,-.055,0),n(.15,-.12,.01),n(.11,-.2,.03),n(.07,-.25,.04)],8,5,H=>H*8%2<1?.0135:.016,4870208)),v(G,Xl),Gi.userData.head=Xl,Gi.userData.upper=w;let ee=a(new Is(1,2,2,8),16777215);ee.deleteAttribute("uv");let fe=new wl(ee,i,6);fe.frustumCulled=!1,fe.castShadow=!0,Gi.add(fe),[s.suit,s.suit,s.suit,s.suit,s.glove,s.glove].forEach((H,W)=>fe.setColorAt(W,r.setHex(H)));let te=[];function re(H,W){let ce=(ne,Me,Qe,be)=>{let Ie=new Lt;Ie.position.copy(Me),Ie.rotation.x=Qe,ne.add(Ie);let We=new Lt;return We.position.copy(be),ne.add(We),{g:Ie,wr:We}};te.push(ce(H,n(-.008,0,.012),0,n(-.056,-.085,.039))),te.push(ce(W,n(-.012,.172,-.022),Math.PI/2,n(-.065,.178,-.022)))}let ge=new bt,ve=n(),He=n(),se=n(),ae=n(),U=n(),Fe=n(0,1,0),pe=new pn,Ne=new bt,Re=n(),at=[n(-.15,-1,.75).normalize(),n(-.15,-1,-.75).normalize()],Ue=.315,L=.3,R=(H,W,ce,ne)=>{ae.subVectors(ce,W);let Me=ae.length();pe.setFromUnitVectors(Fe,ae.normalize()),Ne.compose(U.addVectors(W,ce).multiplyScalar(.5),pe,Re.set(ne,(Me+ne)/4,ne)),fe.setMatrixAt(H,Ne)};function Z(){if(te.length){ge.copy(Gi.matrixWorld).invert();for(let H=0;H<2;H++){let W=te[H];X[H].getWorldPosition(ve).applyMatrix4(ge),W.wr.getWorldPosition(He).applyMatrix4(ge),ae.subVectors(He,ve);let ce=Math.min(ae.length(),(Ue+L)*.995);ae.normalize();let ne=(Ue*Ue-L*L+ce*ce)/(2*ce),Me=Math.sqrt(Math.max(0,Ue*Ue-ne*ne));U.copy(at[H]).addScaledVector(ae,-at[H].dot(ae)).normalize(),se.copy(ve).addScaledVector(ae,ne).addScaledVector(U,Me);let Qe=se.clone();R(H*2,ve,Qe,.052),R(H*2+1,Qe,He,.042),Ne.multiplyMatrices(ge,W.g.matrixWorld).multiply(y.makeScale(.04,.028,.042)),fe.setMatrixAt(4+H,Ne)}fe.instanceMatrix.needsUpdate=!0}}function le(H,W){w.rotation.x=Rt(w.rotation.x,oe(-H.p*.035,-.06,.06),3,W),w.rotation.z=Rt(w.rotation.z,-.07-oe((H.n-1)*.004,-.01,.03),4,W)}return{attachHands:re,updateArms:Z,lean:le,MAT:i,upper:w,arms:fe}})();function wd(n,e,t,i){let s=new Ls(n.map(([a,o])=>new xe(a,o))),r=new pr(s,{depth:e,bevelEnabled:t>0,bevelThickness:t,bevelSize:t*.9,bevelSegments:3,curveSegments:8});return r.rotateX(Math.PI/2),r.translate(0,e/2,0),new de(r,i)}var Ti=4.82,jl=6.55,oc=1,Ca=n=>n<=Ti?9.62+(n-2.74)*.532:10.62+(n-Ti)*.4335,Td=n=>13.65-(n-1.2)*.039,ms=n=>.06-(n-oc)*Math.tan(3.5*Bt),d0=n=>Ze(Td(n)),hd=(n,e)=>5*e*(.2969*Math.sqrt(n)-.126*n-.3516*n*n+.2843*n**3-.1036*n**4);function Us(n,e,t,i,s=10,r=10){let a=[];for(let o=0;o<=s;o++){let l=_e(n,e,o/s),c=Ca(l),u=Td(l),h=u-c,f=_e(.05,.034,(l-oc)/(jl-oc)),d=[],g=[];for(let y=0;y<=r;y++){let m=y/r;g.push(_e(t,i,t===0?m*m:m))}for(let y=r;y>=0;y--){let m=g[y];d.push([Ze(c+m*h),ms(l)+hd(Math.max(m,1e-4),f)*h,l])}for(let y=1;y<r;y++){let m=g[y];d.push([Ze(c+m*h),ms(l)-hd(Math.max(m,1e-4),f)*h,l])}a.push(d)}return ni(a,!0,!0,!0)}function Ql(n,e,t,i,s){let r=new it;return r.position.copy(t),e.translate(-t.x,-t.y,-t.z),r.add(new de(e,s)),n.add(r),r.userData.axis=new F().subVectors(i,t).normalize(),r.userData.set=a=>r.quaternion.setFromAxisAngle(r.userData.axis,a),r}var wa=(n,e)=>{let t=Ca(n),i=Td(n)-t;return new F(Ze(t+e*i),ms(n),n)},qn={},Lr={};for(let n of[1,-1]){let e=new it;e.scale.z=n,$e.add(e);let t=(T,z=st.paint)=>{let N=new de(T,z);return e.add(N),N},i=.14,s=.75,r=1.35,a=6.4;t(Us(oc,r,0,1,3)),t(Us(r,Ti,i,s,12)),t(Us(Ti,jl,i,s,8)),t(Us(a,jl,s,1,2));let o=new it;e.add(o);let l=wa(r,i),c=wa(Ti,i),u=Ql(o,Us(r,Ti,0,i,12),l,c,st.paint);u.add(new de(Us(Ti,jl,0,i,8).translate(-l.x,-l.y,-l.z),st.paint));let h=Ql(e,Us(r,Ti,s,1,10),wa(r,s),wa(Ti,s),st.paint),f=Ql(e,Us(Ti,a,s,1,8),wa(Ti,s),wa(a,s),st.paint),d=ms(6.62),g=new de(new Dt(2.75,.13,.11),st.paintDark);g.position.set(Ze(12.2),d,6.62),e.add(g);let y=new it,m=new de(new an(.064,.064,2.9,14),st.missile);m.rotation.z=Math.PI/2,y.add(m);let p=new de(new Gn(.064,14,8,0,Math.PI*2,0,Math.PI/2),st.glass);p.rotation.z=-Math.PI/2,p.position.x=1.45,y.add(p);for(let T=0;T<4;T++){let z=new de(new Dt(.28,.005,.22),st.missile);z.position.x=-1.25,z.rotation.x=T*Math.PI/2+Math.PI/4,z.geometry.translate(0,0,.11),y.add(z)}for(let T=0;T<4;T++){let z=new de(new Dt(.14,.004,.12),st.missile);z.position.x=1,z.rotation.x=T*Math.PI/2+Math.PI/4,z.geometry.translate(0,0,.06),y.add(z)}y.position.set(Ze(12),d-.14,6.66),e.add(y);let _=new Lt;_.position.set(Ze(13.5),d,6.6),e.add(_);let v=new de(new Gn(.05,10,8),n>0?st.navG:st.navR);v.position.set(Ze(11.6),d,6.5),v.userData.fx=!0,e.add(v);let x=new de(new Dt(.5,.02,.05),st.slime);x.position.set(Ze(12.6),d+.08,6.45),x.userData.fx=!0,e.add(x);let A=(T,z)=>{let N=ms(T),O=wd([[Ze(Ca(T)+.5),-.05],[Ze(Ca(T)+.5+z),-.05],[Ze(Ca(T)+.4+z),.05],[Ze(Ca(T)+.7),.05]],.44,.02,st.paintDark);O.rotation.x=Math.PI/2;let X=new it;return X.add(O),X.position.set(0,N-.28,T),X.rotation.y=.07,X.rotation.x=-.06,e.add(X),X};A(2.9,2.2),A(4.35,2.1);let S=new it,C=new de(new va([[0,1.9],[.12,1.7],[.2,1.2],[.2,-.6],[.14,-1.3],[0,-1.35]].map(([T,z])=>new xe(T,z)),18),st.bomb);C.rotation.z=-Math.PI/2,S.add(C);for(let T=0;T<4;T++){let z=new de(new Dt(.5,.006,.3),st.bomb);z.position.x=-1,z.rotation.x=T*Math.PI/2+Math.PI/4,z.geometry.translate(0,0,.2),S.add(z)}S.position.set(Ze(11),ms(2.9)-.76,2.95),S.rotation.y=.07,e.add(S);let I=new it,w=new de(new an(.089,.089,3.4,14),st.missile);w.rotation.z=Math.PI/2,I.add(w);let b=new de(new hs(.089,.42,14),st.missile);b.rotation.z=-Math.PI/2,b.position.x=1.9,I.add(b);for(let T=0;T<4;T++){let z=new de(new Dt(.3,.005,.2),st.missile);z.position.x=.55,z.rotation.x=T*Math.PI/2+Math.PI/4,z.geometry.translate(0,0,.13),I.add(z);let N=new de(new Dt(.25,.005,.17),st.missile);N.position.x=-1.55,N.rotation.x=T*Math.PI/2+Math.PI/4,N.geometry.translate(0,0,.12),I.add(N)}I.position.set(Ze(11),ms(4.35)-.48,4.38),I.rotation.y=.07,e.add(I),Lr[n>0?"R":"L"]={w:e,tip:_,gbu:S},n>0?Object.assign(qn,{lefR:u,flapR:h,ailR:f}):Object.assign(qn,{lefL:u,flapL:h,ailL:f})}{let n=new de(new va([[0,2.27],[.17,2.22],[.3,2],[.38,1],[.4,0],[.37,-1.2],[.2,-2.05],[0,-2.27]].map(([r,a])=>new xe(r,a)),24),st.tank);n.rotation.z=-Math.PI/2,n.position.set(Ze(8.17),-1.14,0),$e.add(n);let e=new it;e.position.set(Ze(8.17)+2.18,-1.14,0),$e.add(e);let t=new de(new an(.3,.33,.12,24,1,!0),st.paintDark);t.rotation.z=Math.PI/2,t.position.x=-.22,e.add(t);let i=new de(new Gn(.14,20,14,0,Math.PI*2,0,Math.PI/2),new zs({color:1711394,metalness:.6,roughness:.12,clearcoat:1,flatShading:!0}));i.rotation.z=-Math.PI/2,i.position.x=.04,e.add(i);let s=wd([[Ze(7),-.06],[Ze(9.6),-.06],[Ze(9.4),.06],[Ze(7.2),.06]],.42,.02,st.paintDark);s.rotation.x=Math.PI/2,s.position.set(0,-.62,0),$e.add(s)}{let n=new de(new Is(.15,.9,6,16),st.paint);n.rotation.z=Math.PI/2,n.scale.set(.55,1,1.15),n.position.set(Ze(7.75),.99,0),$e.add(n)}for(let n of[1,-1]){let e=new de(new an(.012,.02,.22,6),st.metal);e.rotation.x=n*Math.PI/2,e.position.set(Ze(2.1),.05,n*.5),$e.add(e)}{let n=new de(new Is(.07,1.1,4,10),st.paint);n.rotation.z=Math.PI/2,n.position.set(Ze(3),.5,.37),n.scale.set(1,1,.8),$e.add(n)}{let n=new de(new Dt(.28,.02,.08),st.dark);n.position.set(Ze(1.75),.5,0),$e.add(n)}for(let[n,e,t]of[[9.3,.94,.2],[7.6,-.6,.18]]){let i=wd([[0,0],[-.35,0],[-.28,t],[-.2,t]].map(([s,r])=>[s+Ze(n),r]),.025,0,st.paintDark);i.rotation.x=-Math.PI/2,i.position.y=e,e<0&&(i.rotation.x=Math.PI/2),$e.add(i)}function dd(n,e,t=10){let i=[];for(let s=0;s<=n;s++){let r=e(s/n),a=[],o=[],l=Math.hypot(r.te[0]-r.le[0],r.te[1]-r.le[1],r.te[2]-r.le[2]);for(let u=0;u<=t;u++){let h=u/t;o.push(_e(r.u0,r.u1,r.u0===0?h*h:h))}let c=(u,h)=>{let f=hd(Math.max(u,1e-4),r.tc)*l*h;return[_e(r.le[0],r.te[0],u)+r.n[0]*f,_e(r.le[1],r.te[1],u)+r.n[1]*f,_e(r.le[2],r.te[2],u)+r.n[2]*f]};for(let u=t;u>=0;u--)a.push(c(o[u],1));for(let u=1;u<t;u++)a.push(c(o[u],-1));i.push(a)}return ni(i,!0,!0,!0)}var wn={H:2.5,rootLE:12.41,tipLE:14.46,rootTE:15.35,tipTE:15.89,clip:.16,r0:.28,r1:1.45,rc:.56},Fp=n=>wn.rootLE+(wn.tipLE-wn.rootLE)*n/wn.H,Bp=n=>wn.rootTE+(wn.tipTE-wn.rootTE)*n/(wn.H-wn.clip),Ad=[];for(let n of[1,-1]){let e=new it;e.position.set(0,.11,n*.98),e.rotation.x=n*20*Bt,$e.add(e);let t=d=>{let g=d*wn.H,y=d*(wn.H-wn.clip);return{le:[Ze(Fp(g)),g,0],te:[Ze(Bp(y)),y,0],n:[0,0,1],tc:_e(.055,.034,d)}},i=d=>{let g=t(d);return 1-wn.rc/Math.hypot(g.te[0]-g.le[0],g.te[1]-g.le[1])},s=wn.r0/wn.H,r=wn.r1/wn.H,a=(d,g,y,m,p)=>dd(p,_=>{let v=_e(d,g,_);return{...t(v),u0:y(v),u1:m(v)}}),o=()=>0,l=()=>1;for(let d of[a(-.04,s,o,l,2),a(s,r,o,i,6),a(r,1,o,l,10)])e.add(new de(d,st.paint));e.add(new de(dd(5,d=>{let g=_e(-.04,.34,d),y=_e(11.2,Fp(.34),Math.pow(d,.55));return{le:[Ze(y),g,0],te:[Ze(Bp(g)-.2),g,0],n:[0,0,1],tc:_e(.06,.05,d),u0:0,u1:1}}),st.paint));let c=d=>{let g=t(d),y=i(d);return new F(_e(g.le[0],g.te[0],y),_e(g.le[1],g.te[1],y),0)},u=Ql(e,a(s+.004,r-.004,i,l,6),c(s),c(r),st.paint),h=new de(new Dt(.5,.06,.02),st.slime);h.position.set(Ze(14.4),1.5,n*.07),h.userData.fx=!0,e.add(h);let f=new Lt;if(f.position.set(Ze(15.4),wn.H,0),e.add(f),n>0){let d=new de(new Gn(.05,10,8),st.strobe);d.position.set(Ze(16),wn.H-.18,0),d.userData.fx=!0,e.add(d)}Ad.push({fin:e,rud:u,tip:f}),n>0?qn.rudR=u:qn.rudL=u}var Z_=n=>n<=3?_e(17.25,18.31,(n-1.05)/1.95):_e(18.31,17.86,(n-3)/.45);for(let n of[1,-1]){let e=new it;e.scale.z=n,e.rotation.x=n*.05,$e.add(e);let t=Ze(15.9),i=1.12,s=new it;s.position.set(t,-.44,i),e.add(s),s.add(new de(dd(16,r=>{let a=_e(1.05,3.45,r);return{le:[Ze(_e(14.6,17.12,r))-t,0,a-i],te:[Ze(Z_(a))-t,0,a-i],n:[0,1,0],tc:_e(.045,.03,r),u0:0,u1:1}}),st.paint)),s.userData.set=r=>s.quaternion.setFromAxisAngle(new F(0,0,1),-r),n>0?qn.stabR=s:qn.stabL=s}for(let n of[1,-1]){let e=new de(new Dt(.55,.06,.02),st.slime);e.position.set(Ze(2.6),.15,n*.495),e.rotation.y=n*.1,e.userData.fx=!0,$e.add(e)}var Rd=new de(new Gn(.06,10,8),st.strobe);Rd.position.set(Ze(10.6),-.5,0);Rd.userData.fx=!0;$e.add(Rd);{let n=new de(new Gn(.04,8,6),st.navW);n.position.set(Ze(16.7),-.12,0),n.userData.fx=!0,$e.add(n)}var fd=new _t({vertexColors:!0,metalness:.6,roughness:.5,envMapIntensity:.5,side:Ot});function kp(n,e,t,i,s,r,a=6,o=5){let l=[],c=[],u=[],h=new qe(s),f=new qe(r),d=new qe;for(let y=0;y<=o;y++){let m=y/o,p=-e*m,_=t*(1-i*m);for(let v=0;v<=a;v++){let x=(v/a-.5)*_;l.push(p,n*Math.cos(x)-n,n*Math.sin(x)),d.lerpColors(h,f,Math.pow(m,.8)),c.push(d.r,d.g,d.b)}}for(let y=0;y<o;y++)for(let m=0;m<a;m++){let p=y*(a+1)+m,_=p+a+1;u.push(p,_,p+1,p+1,_,_+1)}let g=new Ht;return g.setAttribute("position",new lt(l,3)),g.setAttribute("color",new lt(c,3)),g.setIndex(u),g.computeVertexNormals(),g}var f0=[];for(let n of[1,-1]){let e=new it;e.position.set(Ze(17)+.82,-.33,n*.52),$e.add(e);let t=new de(new an(.43,.445,.34,36,1,!0),fd);t.rotation.z=Math.PI/2,t.position.x=-.09,e.add(t);{let f=t.geometry,d=[];for(let g=0;g<f.attributes.position.count;g++){let y=new qe(5131337);d.push(y.r,y.g,y.b)}f.setAttribute("color",new lt(d,3))}let i=new de(new an(.38,.38,1.2,28,1,!0),new _t({color:723465,side:Cn,roughness:.9}));i.rotation.z=Math.PI/2,i.position.x=.3,e.add(i);{let f=[new mr(.22,.025,8,28).rotateY(Math.PI/2)];for(let g=0;g<8;g++)f.push(new Dt(.02,.36,.03).rotateX(g*Math.PI/8));let d=new de(Hi(f.map(g=>(g.deleteAttribute("uv"),g.index?g.toNonIndexed():g))),st.metal);d.position.x=.43,e.add(d)}let s=new de(new Ds(.37,32),new qt({color:new qe(.03,.012,.006)}));s.rotation.y=-Math.PI/2,s.position.x=.75,s.userData.fx=!0,e.add(s);let r=new de(new Ds(.4,32,0,Math.PI*2),new qt({color:new qe(.02,.008,.004),transparent:!0,opacity:0}));r.rotation.y=-Math.PI/2,r.position.x=-.2,r.userData.fx=!0,e.add(r);let a=[],o=14,l=Math.PI*2/o*1.16,c=kp(.43,.6,l,.16,4867649,2762799),u=kp(.36,.42,l*1.04,-.05,2301983,4863788),h=Hi([c.toNonIndexed(),u.toNonIndexed().applyMatrix4(new bt().compose(new F(-.14,-.07,0),new pn().setFromEuler(new Jn(0,0,-.12)),new F(1,1,1)))]);for(let f=0;f<o;f++){let d=new it;d.rotation.x=(f+f%2*0)/o*Math.PI*2,d.position.x=-.25,e.add(d);let g=new it;g.position.y=.43+f%2*.006,d.add(g),g.add(new de(h,fd)),a.push(g)}e.userData={hot:s,petals:a,liner:i,glowRing:r},f0.push(e)}function $_(n){let e=new Map;for(let t of[...n.children])t.isMesh&&!t.userData.fx&&t.material!==st.glass&&t.material!==fd&&(e.has(t.material)||e.set(t.material,[]),e.get(t.material).push(t));for(let[t,i]of e){if(i.length<2)continue;let s=i.map(a=>{a.updateMatrix();let o=a.geometry.index?a.geometry.toNonIndexed():a.geometry.clone();o.applyMatrix4(a.matrix);for(let l of Object.keys(o.attributes))l!=="position"&&l!=="normal"&&o.deleteAttribute(l);return o.attributes.normal||o.computeVertexNormals(),o}),r=new de(Hi(s),t);n.add(r),i.forEach(a=>n.remove(a))}}function Cd(n,e=256,t=128){let i=document.createElement("canvas");i.width=e,i.height=t;let s=i.getContext("2d");n(s,e,t);let r=new ki(i);return r.colorSpace=fn,r.anisotropy=4,r}var pd="rgba(58,64,72,0.85)",Pd=Cd((n,e,t)=>{n.strokeStyle=pd,n.fillStyle=pd,n.lineWidth=5;let i=e/2,s=t/2,r=t*.36;n.beginPath(),n.arc(i,s,r,0,Math.PI*2),n.stroke(),n.beginPath();for(let a=0;a<10;a++){let o=-Math.PI/2+a*Math.PI/5,l=a%2?r*.38:r*.95;n.lineTo(i+Math.cos(o)*l,s+Math.sin(o)*l)}n.closePath(),n.stroke(),n.strokeRect(i+r*.95,s-r*.25,r*1.25,r*.5),n.strokeRect(i-r*2.2,s-r*.25,r*1.25,r*.5)}),p0=(n,e=92,t=256,i=128)=>Cd(s=>{s.fillStyle=pd,s.font=`700 ${e}px Inter, Arial, sans-serif`,s.textAlign="center",s.textBaseline="middle",s.fillText(n,t/2,i/2+4)},t,i),Op=p0("106"),K_=p0("NAVY",84,320,128),J_=Cd((n,e,t)=>{for(let i=0;i<3;i++){n.fillStyle=i%2?"rgba(240,240,236,0.9)":"rgba(176,40,34,0.9)",n.beginPath();let s=i*34;n.moveTo(20+s,10),n.lineTo(70+s,64),n.lineTo(20+s,118),n.lineTo(44+s,118),n.lineTo(94+s,64),n.lineTo(44+s,10),n.closePath(),n.fill()}},160,128);function Er(n,e,t,i,s,r,a,o=0,l=$e){let c=new de(new hi(r,a),new _t({map:n,transparent:!0,depthWrite:!1,roughness:.7,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));return c.position.set(e,t,i),c.rotation.set(o,s,0),c.userData.fx=!0,l.add(c),c}var Hp=(n,e)=>{let t=Jl(n).slice(0,Rr);for(let i=0;i<t.length-1;i++){let s=t[i],r=t[i+1];if(s[2]>0&&(s[1]-e)*(r[1]-e)<=0)return _e(s[2],r[2],(e-s[1])/(r[1]-s[1]||1))}return .6};for(let n of[1,-1]){let e=n>0?0:Math.PI;Er(Pd,Ze(4.75),-.1,n*(Hp(4.75,-.1)+.03),e,.92,.46),Er(Op,Ze(2.8),.36,n*(Hp(2.8,.36)+.012),e,.62,.31),Er(K_,Ze(13.6),-.32,n*1.02,e,.95,.38),Er(J_,Ze(6.1),-.08,n*1.14,e+n*.08,.3,.24),Er(Op,Ze(15.2),2.15,n*.07,e,.44,.22,0,Ad[n>0?0:1].fin)}{let n=Er(Pd,Ze(12.2),ms(5.4)+.06,-5.4,0,1.3,.65,-Math.PI/2);n.rotation.z=Math.PI/2}{let n=Er(Pd,Ze(12.2),ms(5.4)-.06,5.4,0,1.3,.65,Math.PI/2);n.rotation.z=-Math.PI/2}for(let n of[$e,Lr.L.w,Lr.R.w,...Ad.map(e=>e.fin)])$_(n);O_($e);var m0=new F(4.27,1.07,0),g0=(()=>{let n=new it;$e.add(n);let e={tub:new _t({color:2830132,roughness:.85,metalness:.1,side:Ot}),panel:new _t({color:2303787,roughness:.8,metalness:.1}),bezel:new _t({color:1382170,roughness:.6,metalness:.2}),btn:new _t({color:3817028,roughness:.5}),grip:new _t({color:1710620,roughness:.55}),chrome:new _t({color:10133156,roughness:.25,metalness:.9}),mirror:new _t({color:9082790,roughness:.15,metalness:.9,envMapIntensity:.8}),red:new _t({color:11544092,roughness:.5})},t=(k,D,ie,Ce,$,ee,fe,te=n)=>{let re=new de(new Dt(k,D,ie),Ce);return re.position.set($,ee,fe),te.add(re),re};t(1.8,.02,.98,e.tub,4.45,.04,0);for(let k of[1,-1])t(1.8,.72,.02,e.tub,4.45,.4,k*.5);t(.02,.72,.98,e.tub,3.58,.4,0),t(.02,.32,.98,e.tub,5.42,.18,0),t(.3,.02,.98,e.tub,5.28,.32,0);function i(k){let D=document.createElement("canvas");D.width=512,D.height=96;let ie=D.getContext("2d");ie.fillStyle="#25292e",ie.fillRect(0,0,512,96);let Ce=k,$=()=>(Ce=Ce*16807%2147483647)/2147483647,ee=4;for(;ee<500;){let te=60+Math.floor($()*70);ie.fillStyle="#2f343a",ie.fillRect(ee,4,te-5,88),ie.strokeStyle="#0d0f11",ie.lineWidth=2,ie.strokeRect(ee,4,te-5,88);for(let re=0;re<4;re++){let ge=ee+10+$()*(te-26),ve=14+re*20;$()<.5?(ie.fillStyle="#111",ie.beginPath(),ie.arc(ge,ve,6,0,7),ie.fill(),ie.fillStyle="#ddd",ie.fillRect(ge-1,ve-6,2,6)):(ie.fillStyle="#0c0c0c",ie.fillRect(ge-4,ve-5,8,10),ie.fillStyle="#bbb",ie.fillRect(ge-1.5,ve-8,3,7)),ie.fillStyle="rgba(230,230,230,0.6)",ie.fillRect(ge+9,ve-1,12,2)}ee+=te}let fe=new ki(D);return fe.colorSpace=fn,fe}for(let k of[1,-1]){let D=t(1.05,.38,.15,e.panel,4.42,.28,k*.41),ie=new de(new hi(1,.16),new _t({map:i(k>0?7:13),roughness:.7}));ie.rotation.x=-Math.PI/2,ie.position.set(4.42,.472,k*.41),n.add(ie);for(let Ce=0;Ce<8;Ce++){let $=new de(new an(.008,.009,.014,10),e.grip);$.position.set(4+Ce*.1,.48,k*(.37+Ce%3*.025)),n.add($)}}let s=new it;s.position.set(5.12,.58,0),s.rotation.z=14*Bt,n.add(s),t(.03,.46,.58,e.panel,0,-.01,0,s),t(.3,.035,.62,e.panel,5.1,.842,0),t(.12,.05,.58,e.panel,5.17,.812,0);let r={};function a(k,D,ie,Ce,$,ee,fe,te=0){let re=document.createElement("canvas");re.width=Ce,re.height=$;let ge=re.getContext("2d"),ve=new ki(re);ve.colorSpace=fn;let He=t(.012,ie+.04,D+.04,e.bezel,-.018,fe,ee,s),se=new de(new hi(D,ie),new qt({map:ve,toneMapped:!0}));se.rotation.y=-Math.PI/2,se.position.set(-.026,fe,ee),se.userData.fx=!0,s.add(se);for(let U=0;U<te;U++){let Fe=U%5/4-.5,pe=Math.floor(U/5),Ne=[[Fe*D,ie/2+.013],[D/2+.013,-Fe*ie],[-Fe*D,-ie/2-.013],[-D/2-.013,Fe*ie]][pe];t(.012,.012,.016,e.btn,-.026,fe+Ne[1],ee+Ne[0],s)}let ae=new Lt;ae.position.set(-.03,fe,ee),s.add(ae),r[k]={c:re,ctx:ge,tex:ve,anchor:ae}}a("lad",.483,.254,2048,1076,0,-.03,0),a("ufcd",.15,.07,256,120,0,.155,0),a("caution",.08,.045,160,88,-.2,.155,0);let o=(k,D,ie,Ce,$)=>{let ee=document.createElement("canvas");ee.width=D*2,ee.height=ie*2;let fe=ee.getContext("2d");fe.scale(2,2);let te=new Lt;te.position.set(-.03,Ce,$),s.add(te),r[k]={c:ee,ctx:fe,tex:{},anchor:te}};o("ddiL",256,256,.024,-.18),o("ddiR",256,256,-.095,-.18),o("mpcd",320,256,-.014,0);{let k=new Lt;k.position.set(-.03,-.036,.182),s.add(k),r.stores={anchor:k}}for(let k=0;k<3;k++)for(let D=0;D<2;D++)t(.01,.016,.022,e.btn,-.024,.18-k*.022,-.14+D*.026,s);let l=new it;s.add(l);let c={};{let k=(te,re,ge)=>{let ve=document.createElement("canvas");ve.width=te,ve.height=re;let He=ve.getContext("2d");ge(He,te,re);let se=new ki(ve);return se.colorSpace=fn,{c:ve,x:He,t:se}},D=(te,re,ge,ve,He,se)=>k(160,160,ae=>{ae.fillStyle="#0b0c0d",ae.beginPath(),ae.arc(80,80,78,0,7),ae.fill(),ae.strokeStyle="#e6e6e0",ae.fillStyle="#e6e6e0",ae.textAlign="center",ae.textBaseline="middle";for(let U=0;U<=ve+1e-6;U+=se){let Fe=-Math.PI/2+U/ve*ge,pe=Math.abs(U/He-Math.round(U/He))<1e-6;ae.lineWidth=pe?3:1.5,ae.beginPath(),ae.moveTo(80+Math.cos(Fe)*(pe?56:62),80+Math.sin(Fe)*(pe?56:62)),ae.lineTo(80+Math.cos(Fe)*70,80+Math.sin(Fe)*70),ae.stroke()}ae.font="bold 17px monospace",te.forEach(([U,Fe])=>{let pe=-Math.PI/2+U/ve*ge;ae.fillText(Fe,80+Math.cos(pe)*43,80+Math.sin(pe)*43)}),ae.font="12px monospace",ae.fillStyle="#9aa0a0",ae.fillText(re,80,108)}),ie=(te,re)=>{let ge=new de(new Ds(.028,28),new qt({map:te}));ge.rotation.y=-Math.PI/2,ge.position.set(-.024,.155,re),ge.userData.fx=!0,s.add(ge);let ve=new de(new mr(.03,.004,6,24),e.bezel);return ve.rotation.y=Math.PI/2,ve.position.set(-.022,.155,re),s.add(ve),ge},Ce=(te,re,ge=15921898)=>{let ve=new it;ve.position.set(-.0262,.155,te),s.add(ve);let He=new de(new Dt(.0012,re,.0026),new qt({color:ge}));He.position.y=re*.42,He.userData.fx=!0,ve.add(He);let se=new de(new an(.0035,.0035,.002,10),new qt({color:2236962}));return se.rotation.z=Math.PI/2,se.userData.fx=!0,ve.add(se),ve};ie(D([[0,"0"],[100,"1"],[200,"2"],[300,"3"],[400,"4"],[500,"5"],[600,"6"],[700,"7"]],"KT x100",Math.PI*1.83,800,100,50).t,.11),c.asi=Ce(.11,.024);let $=k(128,512,te=>{te.fillStyle="#3f86c2",te.fillRect(0,0,128,256),te.fillStyle="#6b4a2a",te.fillRect(0,256,128,256),te.fillStyle="#fff",te.fillRect(0,254,128,4),te.font="bold 14px monospace",te.textAlign="center",te.textBaseline="middle";for(let re=-80;re<=80;re+=10){if(!re)continue;let ge=256-re*(256/90);te.fillRect(64-(re%20?10:22),ge-1,re%20?20:44,2),re%20||(te.fillText(Math.abs(re),18,ge),te.fillText(Math.abs(re),110,ge))}});$.t.wrapS=Ni,$.t.center.set(.5,.5),c.adi=$.t,ie($.t,.17);let ee=new de(new Dt(.001,.0025,.03),new qt({color:16763955}));ee.position.set(-.0262,.155,.17),ee.userData.fx=!0,s.add(ee),ie(D([[0,"0"],[100,"1"],[200,"2"],[300,"3"],[400,"4"],[500,"5"],[600,"6"],[700,"7"],[800,"8"],[900,"9"]],"AGL FT",Math.PI*2*.999,1e3,100,20).t,.23),c.alt=Ce(.23,.022),c.drum=k(96,32,()=>{}),c.drumV=-1;let fe=new de(new hi(.022,.0075),new qt({map:c.drum.t}));fe.rotation.y=-Math.PI/2,fe.position.set(-.0258,.147,.23),fe.userData.fx=!0,s.add(fe),c.v={asi:0,alt:0,p:0,r:0}}let u=new Lt;u.position.set(-.03,.155,.17),s.add(u),t(.012,.03,.09,e.bezel,-.02,-.205,.17,s);let h=[];for(let k=0;k<3;k++){let D=t(.006,.016,.018,new qt({color:2234888}),-.028,-.205,.145+k*.025,s);h.push(D)}let f=new it;f.position.set(-.02,-.205,-.22),s.add(f),t(.06,.012,.012,e.chrome,-.03,0,0,f);let d=new de(new an(.022,.022,.016,16),new _t({color:15263976,roughness:.4}));d.rotation.z=Math.PI/2,d.position.x=-.065,f.add(d);let g=new Lt;g.position.x=-.065,f.add(g);let y=new it;y.position.set(5,.868,0),n.add(y),t(.12,.05,.2,e.bezel,.03,0,0,y);let m=[];for(let k of[0,.025]){let D=new de(new hi(.26,.24),new qt({color:6265464,transparent:!0,opacity:.045,fog:!1,depthWrite:!1,side:Ot}));D.rotation.y=Math.PI/2,D.rotation.x=0,D.position.set(-.02+k,.202,0),D.userData.fx=!0,y.add(D),m.push(D)}for(let k of[.22,.5,.78]){let{p:D,n:ie}=h0(3.86,k);D.addScaledVector(ie,-.045),t(.075,.032,.008,e.mirror,D.x,D.y,D.z).lookAt(m0)}let p=new it;p.position.set(4.72,.16,0),n.add(p);let _=new de(new hs(.06,.08,12),e.grip);_.position.y=.02,p.add(_);let v=new de(new an(.012,.014,.34,10),e.chrome);v.position.y=.2,p.add(v);let x=new it;x.position.y=.4,x.rotation.z=.15,p.add(x);let A=new de(new Is(.022,.09,4,10),e.grip);A.scale.set(1.15,1,.9),x.add(A),t(.02,.012,.016,e.btn,.012,.075,0,x),t(.012,.012,.012,e.red,-.01,.072,.016,x),t(.012,.03,.01,e.btn,.03,.02,0,x),t(.03,.006,.02,e.btn,-.02,-.05,0,x);let S=new Lt;S.position.set(-.005,.01,.02),x.add(S);let C=new it;C.position.set(4.45,.47,-.4),n.add(C);let I=[];for(let k of[-.022,.022]){let D=new it;D.position.z=k,C.add(D),t(.014,.13,.012,e.chrome,0,.065,0,D);let ie=new de(new Is(.024,.05,4,10),e.grip);ie.rotation.x=Math.PI/2,ie.position.set(0,.14,0),ie.scale.set(1.1,.9,1),D.add(ie),I.push(D)}let w=new Lt;w.position.set(0,.16,.01),I[1].add(w),t(.25,.006,.06,e.bezel,.03,0,0,C),t(.004,.02,.07,e.red,.07,.01,0,C);let b=[];for(let k of[1,-1]){let D=t(.03,.12,.08,e.grip,5.32,.16,k*.14);b.push(D)}let T=(()=>{let k=document.createElement("canvas");k.width=64,k.height=8;let D=k.getContext("2d");for(let Ce=0;Ce<8;Ce++)D.fillStyle=Ce%2?"#111":"#e0b828",D.fillRect(Ce*8,0,8,8);let ie=new ki(k);return ie.wrapS=or,ie.repeat.set(3,1),ie.colorSpace=fn,ie})(),z=new de(new mr(.06,.01,6,24,Math.PI*1.4),new _t({map:T,roughness:.5}));z.position.set(4.28,.36,0),z.rotation.set(0,Math.PI/2,Math.PI*.8),n.add(z),ud.attachHands(x,I[1]),n.traverse(k=>{k.isMesh&&!k.userData.fx&&(k.castShadow=!1,k.receiveShadow=!0)});let N=new F,O=new bt,X={pitch:0,roll:0,thr:.8,yaw:0};function G(k,D){let ie=1-Math.exp(-12*D);{let ee=Ld(),fe=k.v*e0,te=Math.max(0,iM(k.pos)*Qp),re=c.v,ge=1-Math.exp(-8*D);re.asi=_e(re.asi,fe,ge),re.alt=_e(re.alt,te,ge),re.p=_e(re.p,ee.pitch,ge),re.r=re.r+((ee.bank-re.r+540)%360-180)*ge,c.asi.rotation.x=oe(re.asi/800,0,1)*Math.PI*1.83,c.alt.rotation.x=re.alt%1e3/1e3*Math.PI*2,c.adi.repeat.set(1,.36),c.adi.offset.set(0,oe(re.p,-85,85)/180),c.adi.rotation=re.r*Bt;let ve=Math.round(re.alt/10)*10;if(ve!==c.drumV){c.drumV=ve;let He=c.drum.x;He.fillStyle="#050505",He.fillRect(0,0,96,32),He.fillStyle="#f2f2ea",He.font="bold 24px monospace",He.textAlign="center",He.textBaseline="middle",He.fillText(String(Math.min(9999,ve)).padStart(4,"0"),48,17),c.drum.t.needsUpdate=!0}}X.pitch=_e(X.pitch,oe(k.q*.9+(k.n-1)*.012,-.25,.32),ie),X.roll=_e(X.roll,oe(k.p*.07,-.3,.3),ie),X.thr=_e(X.thr,k.thr,ie),X.yaw=_e(X.yaw,oe(-k.r*1.5,-1,1),ie),p.rotation.set(X.roll,0,X.pitch,"XZY");let Ce=k.thr,$=Ce<=.85?_e(-30,12,oe((Ce-.3)/.55)):_e(12,26,(Ce-.85)/.15);I.forEach(ee=>ee.rotation.z=-$*Bt),b[0].position.x=5.32+X.yaw*.04,b[1].position.x=5.32-X.yaw*.04,$e.updateMatrixWorld(!0),ud.updateArms()}let ue=(()=>{let k=document.createElement("canvas");k.width=320,k.height=256;let D=k.getContext("2d");D.fillStyle="#1c1a14",D.fillRect(0,0,320,256);let ie=900,Ce=St.maxX-St.minX+ie*2,$=St.maxZ-St.minZ+ie*2,ee=Math.min(300/Ce,200/$),fe=(ge,ve)=>[160+(ge-(St.minX+St.maxX)/2)*ee,140+(ve-(St.minZ+St.maxZ)/2)*ee];D.strokeStyle="rgba(200,150,90,0.35)",D.lineWidth=7,D.beginPath();for(let ge=0;ge<St.n;ge+=40){let[ve,He]=fe(St.X[ge],St.Z[ge]);ge?D.lineTo(ve,He):D.moveTo(ve,He)}D.stroke(),D.strokeStyle="#4fd3ff",D.lineWidth=1.6,D.beginPath();for(let ge=0;ge<Kh.N;ge+=20){let[ve,He]=fe(Kh.pos[ge*3],Kh.pos[ge*3+2]);ge?D.lineTo(ve,He):D.moveTo(ve,He)}D.stroke();let[te,re]=fe(cn.x,cn.z);return D.strokeStyle="#ff5e5b",D.lineWidth=2,D.beginPath(),D.arc(te,re,7,0,7),D.stroke(),{c:k,map:fe}})();function K(k){{let{ctx:D}=r.ddiL,ie=256,Ce=256;D.save(),D.fillStyle="#000",D.fillRect(0,0,ie,Ce),D.translate(ie/2,Ce/2),D.rotate(-k.bank*Bt);let $=k.pitch*3.2;D.fillStyle="#1f5f9e",D.fillRect(-300,-600+$,600,600),D.fillStyle="#6b4320",D.fillRect(-300,$,600,600),D.strokeStyle="#fff",D.lineWidth=2,D.fillStyle="#fff",D.font="12px monospace",D.textAlign="center";for(let ee=-40;ee<=40;ee+=10){let fe=$-ee*3.2;D.beginPath(),D.moveTo(ee?-36:-120,fe),D.lineTo(ee?36:120,fe),D.stroke(),ee&&D.fillText(Math.abs(ee),52,fe+4)}D.restore(),D.strokeStyle="#ffd24a",D.lineWidth=3,D.beginPath(),D.moveTo(78,128),D.lineTo(112,128),D.lineTo(120,138),D.moveTo(178,128),D.lineTo(144,128),D.lineTo(136,138),D.stroke(),D.fillStyle="#7dff9a",D.font="bold 16px monospace",D.textAlign="left",D.fillText(Math.round(k.kts),8,24),D.textAlign="right",D.fillText(Math.round(k.agl)+"R",248,24),D.textAlign="center",D.fillText(String(Math.round(k.hdg)).padStart(3,"0"),128,24),D.fillText("G "+k.n.toFixed(1),128,246),D.font="11px monospace",D.fillStyle="#9fb",D.fillText("ADI",128,230),r.ddiL.tex.needsUpdate=!0}{let{ctx:D}=r.ddiR;D.fillStyle="#000",D.fillRect(0,0,256,256),D.fillStyle="#7dff9a",D.font="bold 13px monospace",D.textAlign="center";let ie=62+38*oe((k.thr-.3)/.55),Ce=420+430*oe((k.thr-.3)/.55)+70*k.ab,$=1100+8200*oe((k.thr-.3)/.55)+26e3*k.ab,ee=k.ab>.02?30+55*k.ab:8+12*oe((k.thr-.6)/.25),fe=[["N2 %",ie.toFixed(0)],["EGT C",Ce.toFixed(0)],["FF PPH",($/1e3).toFixed(1)+"K"],["NOZ %",ee.toFixed(0)]];D.fillText("ENG",128,22),D.fillText("L",84,46),D.fillText("R",172,46),fe.forEach(([te,re],ge)=>{let ve=78+ge*38;D.fillStyle="#9fb",D.fillText(te,128,ve),D.fillStyle="#fff",D.fillText(re,84,ve),D.fillText(re,172,ve)}),D.fillStyle=k.ab>.02?"#ffb347":"#2b3a2e",D.fillRect(78,222,100,22),D.fillStyle="#000",D.fillText("A/B",128,238),r.ddiR.tex.needsUpdate=!0}{let{ctx:D}=r.mpcd;D.drawImage(ue.c,0,0);let[ie,Ce]=ue.map(k.x,k.z);D.save(),D.translate(ie,Ce),D.rotate(k.hdgRad),D.fillStyle="#ffd24a",D.beginPath(),D.moveTo(0,-9),D.lineTo(6,7),D.lineTo(0,3),D.lineTo(-6,7),D.closePath(),D.fill(),D.restore(),D.fillStyle="#9fb",D.font="12px monospace",D.textAlign="left",D.fillText("TSD  "+k.phase,8,18),D.textAlign="right",D.fillText("TGT "+k.tgtKm.toFixed(1),312,18),r.mpcd.tex.needsUpdate=!0}{let{ctx:D}=r.lad,ie=1024,Ce=538;D.setTransform(2,0,0,2,0,0),D.fillStyle="#04060a",D.fillRect(0,0,ie,Ce),D.fillStyle="#0d1520",D.fillRect(0,0,ie,24),D.font="bold 14px monospace",D.textBaseline="middle",["SA","TSD","ENG","STORES","FUEL","IRST","D/L"].forEach((te,re)=>{D.fillStyle=re===1?"#3a6f94":"#16212d",D.fillRect(8+re*86,3,80,18),D.fillStyle="#cfe6ff",D.textAlign="center",D.fillText(te,48+re*86,13)}),D.textAlign="right",D.fillStyle="#7dff9a",D.fillText("BLK III  "+k.time,ie-10,13);let $=(te,re,ge,ve,He,se)=>{te&&D.drawImage(te,re,ge,ve,He),D.strokeStyle="#2b4458",D.lineWidth=2,D.strokeRect(re,ge,ve,He),D.fillStyle="rgba(12,20,28,0.9)",D.fillRect(re+1,ge+1,76,18),D.fillStyle="#9fd4ff",D.textAlign="left",D.fillText(se,re+6,ge+10)};$(r.ddiL.c,8,32,246,246,"ADI"),$(r.ddiR.c,8,284,246,246,"ENG"),$(r.mpcd.c,262,32,510,408,"TSD"),$(null,262,446,510,84,"D/L"),D.fillStyle="#7dff9a",D.font="13px monospace",D.textAlign="left",D.fillText("TTNT  NET OK   TRK 0   SATCOM  LINK",274,486),D.fillText("PHASE "+k.phase+"   TGT "+k.tgtKm.toFixed(1)+" KM",274,510),$(null,780,32,236,498,"STORES"),D.font="bold 14px monospace",[["AIM-9X","L1 R1",2],["AIM-120","L3 R3",2],["GBU","L4 R4",k.gbu],["TANK","C 480",1],["IRST",k.ab>.02?"STBY":"SRCH",1]].forEach(([te,re,ge],ve)=>{let He=70+ve*34;D.fillStyle=ge?"#e8f4ff":"#4b5866",D.fillText(te,792,He),D.textAlign="right",D.fillText(ge?re:"REL",1006,He),D.textAlign="left"});let fe=Math.max(0,14200-k.secs*23-120*k.ab*k.secs*.05);D.fillStyle="#9fd4ff",D.fillText("FUEL",792,270),D.fillStyle="#7dff9a",D.font="bold 26px monospace",D.fillText((fe/1e3).toFixed(1)+"K",792,302),D.font="13px monospace",D.fillStyle="#9fd4ff",D.fillText("INT "+Math.round(fe-3200),792,330),D.fillText("EXT 3200",792,350),D.fillStyle="#16212d",D.fillRect(792,372,212,14),D.fillStyle="#4fd3ff",D.fillRect(792,372,212*oe(fe/14200),14),D.fillStyle="#9fd4ff",D.fillText("G "+k.n.toFixed(1)+"   "+Math.round(k.kts)+" KT",792,420),D.fillText(Math.round(k.agl)+" FT AGL",792,444),r.lad.tex.needsUpdate=!0}{let{ctx:D}=r.ufcd;D.fillStyle="#04120a",D.fillRect(0,0,256,144),D.fillStyle="#7dff9a",D.font="bold 26px monospace",D.textAlign="center",D.fillText("HDG "+String(Math.round(k.hdg)).padStart(3,"0"),128,42),D.font="bold 22px monospace",D.fillText("T "+k.time,128,82),D.font="12px monospace",D.fillStyle="#5fbf7a",["ILS","TCN","D/L","BCN","ON"].forEach((ie,Ce)=>D.fillText(ie,26+Ce*51,114)),r.ufcd.tex.needsUpdate=!0}{let{ctx:D}=r.caution;D.fillStyle="#080808",D.fillRect(0,0,160,88),D.font="bold 15px monospace",D.textAlign="center";let ie=(Ce,$,ee,fe)=>{D.fillStyle=Ce?fe:"#1d1d1d",D.fillRect(8,ee,144,32),D.fillStyle=Ce?"#111":"#3a3a3a",D.fillText($,80,ee+22)};ie(k.altLow,"ALT LOW",6,"#ffb000"),ie(k.overG,"OVER-G",48,"#ff4a3a"),r.caution.tex.needsUpdate=!0}h[0].material.color.setHex(k.ab>.02?16752688:2234888),h[1].material.color.setHex(3211104),h[2].material.color.setHex(k.altLow||k.overG?16724e3:2234888)}let ye={hud:m[0],lad:r.lad.anchor,ddiL:r.ddiL.anchor,ddiR:r.ddiR.anchor,ufcd:r.ufcd.anchor,mpcd:r.mpcd.anchor,stores:r.stores.anchor,stick:x,throttle:I[0],gear:g,standby:u,eject:z,mirrors:n.children.find(k=>k.material===e.mirror)||y,pedals:b[0]};return{G:n,update:G,drawDisplays:K,anchors:ye,comb:m,hud:y}})(),wc={uTime:{value:0}};function j_(n){return new jt({uniforms:{uTime:wc.uTime,uAB:{value:0},uPow:{value:0},uInner:{value:n?1:0}},vertexShader:`varying vec2 vUv; varying vec3 vN; varying vec3 vV;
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
      }`,transparent:!0,depthWrite:!1,blending:ui,side:Ot})}var Yl=null;function v0(){if(Yl)return Yl;let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,0.55)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),Yl=new ki(n),Yl}var Q_=(()=>{let n=new an(.45,1.6,1,24,1,!0);return n.translate(0,-.5,0),n.rotateZ(-Math.PI/2),n})();function eM(){return new jt({uniforms:{uAmt:{value:0},uTime:wc.uTime},vertexShader:"varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main(){ vUv = uv; vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }",fragmentShader:"uniform float uAmt; varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main(){ float a = 1.0 - vUv.y; float rim = pow(abs(dot(normalize(vN), normalize(vV))), 1.5); float f = smoothstep(0.0, 0.08, a) * (1.0 - smoothstep(0.35, 1.0, a)); gl_FragColor = vec4(uAmt * rim * f, 0.0, 0.0, 1.0); }",transparent:!0,depthWrite:!1,blending:ui,side:Ot})}var x0=[];for(let n of f0){let e=new it;e.position.x=-.82,n.add(e);let t=(l,c,u)=>{let h=new an(l,c,1,28,1,!0);h.translate(0,-.5,0),h.rotateZ(-Math.PI/2);let f=new de(h,j_(u));return f.userData.fx=!0,f.frustumCulled=!1,e.add(f),f},i=t(.42,.16,!1),s=t(.26,.04,!0),r=[];for(let l=0;l<5;l++){let c=new de(new Gn(.085,12,8),new qt({color:new qe(2.6,1.9,2.3),transparent:!0,blending:ui,depthWrite:!1}));c.userData.fx=!0,c.scale.set(1.8,1,1),e.add(c),r.push(c)}let a=new so(new ga({map:v0(),color:new qe(2.2,1.25,.5),transparent:!0,blending:ui,depthWrite:!1,opacity:0}));a.userData.fx=!0,a.position.x=-.25,e.add(a);let o=new de(Q_,eM());o.userData.fx=!0,o.layers.set(2),o.frustumCulled=!1,e.add(o),x0.push({g:e,outer:i,core:s,diamonds:r,hot:n.userData.hot,flash:a,haze:o,nozzle:n})}var y0=n=>new jt({uniforms:{uTime:wc.uTime,uAmt:{value:0},uKind:{value:n}},vertexShader:`varying vec3 vP; varying vec3 vN; varying vec3 vV; varying vec2 vUv;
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
    }`,transparent:!0,depthWrite:!1,side:Ot}),lc={lex:[],sheet:[]};for(let n of[1,-1]){let e=new an(.12,.9,9,20,1,!0);e.translate(0,-4.5,0),e.rotateZ(-Math.PI/2);let t=new de(e,y0(0));t.position.set(3.7,.44,n*1),t.rotation.y=n*-.2,t.rotation.x=0,t.userData.fx=!0,t.renderOrder=4,$e.add(t),lc.lex.push(t)}for(let n=0;n<5;n++){let e=new hi(7,13,1,1);e.rotateX(-Math.PI/2),e.translate(-1.6,0,0);let t=new de(e,y0(1-n*.17));t.position.y=.2+n*.14,t.userData.fx=!0,t.renderOrder=4,$e.add(t),lc.sheet.push(t)}var Pa=class{constructor(e=60,t=.5){this.n=e,this.w=t,this.pts=[],this.life=.6;let i=new Ht;this.pos=new Float32Array(e*2*3),this.al=new Float32Array(e*2),i.setAttribute("position",new rn(this.pos,3)),i.setAttribute("aA",new rn(this.al,1));let s=[];for(let r=0;r<e-1;r++){let a=r*2;s.push(a,a+1,a+2,a+1,a+3,a+2)}i.setIndex(s),this.mesh=new de(i,new jt({vertexShader:"attribute float aA; varying float vA; void main(){ vA = aA; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"varying float vA; void main(){ gl_FragColor = vec4(vec3(1.0), vA); }",transparent:!0,depthWrite:!1,side:Ot})),this.mesh.frustumCulled=!1,this.mesh.userData.fx=!0,gt.add(this.mesh)}reset(){this.pts.length=0}push(e,t,i){this.pts.unshift({p:e.clone(),a:t,t:i}),this.pts.length>this.n&&this.pts.pop()}update(e,t){let i=this.pts,s=new F,r=new F,a=new F;for(let o=0;o<this.n;o++){let l=Math.min(o,i.length-1);if(l<0){this.al[o*2]=this.al[o*2+1]=0;continue}let c=i[l],u=i[Math.min(l+1,i.length-1)],h=i[Math.max(l-1,0)];a.subVectors(h.p,u.p),a.lengthSq()<1e-6&&a.set(1,0,0),s.subVectors(e,c.p),r.crossVectors(a,s).normalize();let f=(t-c.t)/this.life,d=this.w*(1+f*4),g=zt(6,40,s.length()),y=o<i.length?c.a*Math.pow(oe(1-f),1.5)*Math.min(1,o/3)*g:0;this.pos.set([c.p.x+r.x*d,c.p.y+r.y*d,c.p.z+r.z*d,c.p.x-r.x*d,c.p.y-r.y*d,c.p.z-r.z*d],o*6),this.al[o*2]=this.al[o*2+1]=y*.55}this.mesh.geometry.attributes.position.needsUpdate=!0,this.mesh.geometry.attributes.aA.needsUpdate=!0}},md=[new Pa(60,.11),new Pa(60,.11),new Pa(40,.22),new Pa(40,.22)],Id=new Lt;Id.position.set(d0(4.08),.05,4.08);Lr.L.w.add(Id);var Dd=new Lt;Dd.position.set(d0(4.08),.05,4.08);Lr.R.w.add(Dd);var tM=[Lr.L.tip,Lr.R.tip,Id,Dd],Xe={pos:Ee(),quat:new pn,vel:Ee(250,0,0),v:250,n:1,aoa:2,thr:.8,ab:0,p:0,q:0,r:0},nM={stab:0,dstab:0,ail:0,flap:0,lef:0,rud:0},_0=Ee(),Ws=Ee(),Vp=-1,iM=n=>n.y-At(n.x,n.z),Ld=()=>{let n=Ws.set(1,0,0).applyQuaternion(Xe.quat),e=Ee(0,0,1).applyQuaternion(Xe.quat),t=_0.set(0,1,0).applyQuaternion(Xe.quat);return{pitch:Math.asin(oe(n.y,-1,1))/Bt,bank:Math.atan2(-e.y,t.y)/Bt,hdg:(Math.atan2(n.x,-n.z)/Bt+360)%360}};$e.traverse(n=>{n.isMesh&&!n.userData.fx&&n.layers.enable(4),n.layers.mask!==4&&n.layers.enable(5)});Xn.layers.enable(5);xo.layers.enable(5);function gd(n,e){$e.position.copy(Xe.pos),$e.quaternion.copy(Xe.quat),$e.updateMatrixWorld(!0),u0.value.copy($e.matrixWorld).invert();let t=1-Math.exp(-10*n),i=nM;i.stab=_e(i.stab,oe(1.1*(Xe.n-1)+16*Xe.q,-12,20),t),i.dstab=_e(i.dstab,oe(Xe.p*2.4,-9,9),t),i.ail=_e(i.ail,oe(Xe.p*7.5,-25,25),t),i.flap=_e(i.flap,oe((Xe.aoa-4)*1.1,0,22),t),i.lef=_e(i.lef,oe((Xe.aoa-2)*1.25,0,26),t),i.rud=_e(i.rud,oe(-Xe.r*25+Xe.p*1.2,-18,18),t),qn.stabR.userData.set((i.stab+i.dstab)*Bt),qn.stabL.userData.set((i.stab-i.dstab)*Bt),qn.ailR.userData.set((-i.ail+i.flap*.25)*Bt),qn.ailL.userData.set((i.ail+i.flap*.25)*Bt),qn.flapR.userData.set((i.flap-i.ail*.35)*Bt),qn.flapL.userData.set((i.flap+i.ail*.35)*Bt),qn.lefR.userData.set(-i.lef*Bt),qn.lefL.userData.set(-i.lef*Bt),qn.rudR.userData.set(i.rud*Bt),qn.rudL.userData.set(i.rud*Bt);let s=Xe.ab,r=oe((Xe.thr-.3)/.55),a=_e(_e(7,13,r),-3,zt(0,.5,s))*Bt;for(let g of x0){let y=.4+7.5*s*(.75+.25*zt(.3,1,s));g.g.scale.set(1,1+s*.15,1+s*.15),g.outer.scale.x=y,g.core.scale.x=y*.85,g.outer.material.uniforms.uAB.value=g.core.material.uniforms.uAB.value=s,g.outer.material.uniforms.uPow.value=s*2.4,g.core.material.uniforms.uPow.value=s*3,g.outer.visible=g.core.visible=s>.01,g.diamonds.forEach((p,_)=>{p.position.x=-(.55+_*.95)*(y/6.4),p.material.opacity=zt(.25+_*.1,.7+_*.06,s)*(1-_/5)*(.7+.3*Math.sin(e*40+_)),p.visible=s>.2,p.scale.set(3.2*(1-_*.1),1-_*.12,1-_*.12)});let m=.06+.5*r*r;g.hot.material.color.setRGB(m*1.8+7*s,m*.44+2.8*s,m*.1+.7*s),g.flash.visible=s>.05,g.flash.material.opacity=.35*s*(.85+.15*Math.sin(e*57)),g.flash.scale.setScalar(1.6+s),g.haze.visible=!1,g.nozzle.userData.petals.forEach(p=>p.rotation.z=a)}let o=Xe.v/340,l=zt(6,8.8,Math.abs(Xe.n))*zt(.5,.75,o),c=zt(8,15,Xe.aoa)+zt(5.5,8.5,Xe.n)*.5;lc.sheet.forEach(g=>{g.material.uniforms.uAmt.value=l*.42,g.visible=l>.01}),lc.lex.forEach(g=>{g.material.uniforms.uAmt.value=oe(c)*.45,g.visible=c>.01});let u=zt(4.2,7,Math.abs(Xe.n));e-Vp>.012&&(tM.forEach((g,y)=>{g.getWorldPosition(Ws),md[y].push(Ws,$e.visible?y<2?u:u*.6*zt(6,8.5,Math.abs(Xe.n)):0,e)}),Vp=e),md.forEach(g=>g.update(De.position,e)),st.strobe.color.setScalar(Math.sin(e*7)>.93?10:.05);let h=Ld(),f=Gi.userData.head,d=Math.abs(h.bank)>22&&Math.abs(Xe.n)>2?oe(h.bank*Bt,-1.2,1.2)*.5:0;f.rotation.y=Rt(f.rotation.y,-d,3,n),f.rotation.z=Rt(f.rotation.z,oe((Xe.n-1)*.03,0,.25),4,n),ud.lean(Xe,n),g0.update(Xe,n),rd.value=Rt(rd.value,A_(Xe.pos.x,Xe.pos.y,Xe.pos.z),8,n),Xn.position.copy(Xe.pos).addScaledVector(Yi,45),Xn.target.position.copy(Xe.pos)}var M0=()=>{md.forEach(n=>n.reset())},b0=(()=>{let e=new Uint8Array(65536),t=Mc(3),i={},s=(o,l,c,u)=>{let h=o+","+(l%o+o)%o+","+(c%o+o)%o+","+u;return i[h]??=t()},r=(o,l,c,u)=>{let h=l*o,f=c*o,d=Math.floor(h),g=Math.floor(f),y=h-d,m=f-g;return y=y*y*(3-2*y),m=m*m*(3-2*m),_e(_e(s(o,d,g,u),s(o,d+1,g,u),y),_e(s(o,d,g+1,u),s(o,d+1,g+1,u),y),m)};for(let o=0;o<128;o++)for(let l=0;l<128;l++)for(let c=0;c<2;c++){let u=l/128,h=o/128;e[(o*128+l)*4+c]=255*oe(r(4,u,h,c)*.5+r(9,u,h,c)*.28+r(19,u,h,c)*.15+r(41,u,h,c)*.09),e[(o*128+l)*4+3]=255}let a=new dr(e,128,128);return a.wrapS=a.wrapT=or,a.magFilter=Un,a.minFilter=Ui,a.generateMipmaps=!0,a.needsUpdate=!0,a})(),hn=(()=>{let t=new Float32Array(52e3),i=0,s=new Ns;s.setAttribute("position",new lt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),s.setIndex([0,1,2,0,2,3]);let r=(d,g)=>{let y=new ei(new Float32Array(2600*g),g);return y.setUsage(_a),s.setAttribute(d,y),y},a=r("aP",4),o=r("aC",4),l=r("aM",4),c=new jt({uniforms:{...yn,tN:{value:b0}},transparent:!0,depthWrite:!1,blending:Bh,blendSrc:kh,blendDst:to,blendEquation:ss,vertexShader:`attribute vec4 aP, aC, aM; varying vec2 vQ; varying vec4 vC, vM; varying vec3 vW, vR, vU; void main(){ vQ = position.xy; vC = aC; vM = aM; float a = aM.z; vec2 r = vec2(cos(a)*vQ.x - sin(a)*vQ.y, sin(a)*vQ.x + cos(a)*vQ.y);
      vec4 mv = viewMatrix*vec4(aP.xyz, 1.0); mv.xy += r*aP.w; vC.a *= smoothstep(1.0, 6.0 + aP.w*0.8, -mv.z); vW = aP.xyz; vR = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]); vU = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
      vQ = position.xy; gl_Position = projectionMatrix*mv; }`,fragmentShader:`varying vec2 vQ; varying vec4 vC, vM; varying vec3 vW, vR, vU; uniform sampler2D tN; ${Nr}
      void main(){ float r = length(vQ); if (r > 1.0) discard; vec2 nuv = vQ*0.32 + vM.w*vec2(7.13, 3.7) + vec2(0.0, vM.y*0.12); float a0 = texture2D(tN, nuv).r, a1 = texture2D(tN, nuv*2.3 + 0.3).g; float d = clamp((a0*0.6 + a1*0.4 - 0.5)*2.3 + 0.5, 0.0, 1.0);
        float s = smoothstep(1.0, 0.45, r + (0.5 - d)*0.75); float dens = clamp(s*(0.45 + 1.1*d), 0.0, 1.0);
        float a = vM.z; vec2 q = vec2(cos(a)*vQ.x - sin(a)*vQ.y, sin(a)*vQ.x + cos(a)*vQ.y); vec3 vf = normalize(cross(vR, vU)); vec3 n = normalize(vR*q.x + vU*q.y + vf*(0.7 - 0.5*r) + vec3(d - 0.45)*0.8);
        float w = 0.5 + 0.5*dot(n, uSunDir); vec3 c = vC.rgb*(uSunCol*(0.12 + 0.62*w*w) + uAmb*0.75 + uBounce*0.7)*(0.35 + 1.1*d);
        float heat = vM.x; float h = heat*(0.12 + 1.35*d*d)*smoothstep(1.05, 0.2, r); vec3 fire = vec3(1.0, 0.0, 0.0)*0.0 + vec3(6.5, 1.5, 0.18)*pow(h, 1.5) + vec3(4.0, 3.6, 1.6)*min(pow(h, 4.0), 4.0);
        float al = dens*vC.a; c = applyFog(c, vW); gl_FragColor = vec4(c*al + fire*al*(0.6 + 0.4*heat), al*(1.0 - 0.75*clamp(heat, 0.0, 1.0))); }`}),u=new de(s,c);u.frustumCulled=!1,u.renderOrder=6,gt.add(u);let h=new Float32Array(2600),f=new Uint16Array(2600);return{get n(){return i},add(d,g,y,m,p,_,v,x,A,S,C,I,w,b=0,T=1,z=0,N=0){if(i>=2600){let X=Math.random()*2600|0;i--,t.copyWithin(X*20,i*20,i*20+20)}let O=i++*20;t.set([d,g,y,m,p,_,N,v,x,A,S,C,I,w,b,0,T,z,Math.random(),Math.random()*6.28],O)},step(d){for(let g=0;g<i;g++){let y=g*20;if(t[y+6]+=d,t[y+6]>=t[y+7]){i--,g<i&&t.copyWithin(y,i*20,i*20+20),g--;continue}let m=Math.exp(-t[y+16]*d);t[y+3]*=m,t[y+4]=t[y+4]*m+t[y+17]*d,t[y+5]*=m,t[y]+=t[y+3]*d,t[y+1]+=t[y+4]*d,t[y+2]+=t[y+5]*d}},draw(d){d.getWorldDirection(Ws);let g=d.position.x,y=d.position.y,m=d.position.z;for(let v=0;v<i;v++){let x=v*20;h[v]=(t[x]-g)*Ws.x+(t[x+1]-y)*Ws.y+(t[x+2]-m)*Ws.z,f[v]=v}let p=f.subarray(0,i).sort((v,x)=>h[x]-h[v]),_=0;for(let v=0;v<i;v++){let x=p[v]*20;if(h[p[v]]<-30)continue;let A=t[x+6]/t[x+7],S=1-(1-A)*(1-A),C=_e(t[x+8],t[x+9],S),I=t[x+13]*Math.min(1,A*14)*(1-A)**1.3;a.array.set([t[x],t[x+1],t[x+2],C],_*4),o.array.set([t[x+10],t[x+11],t[x+12],I],_*4),l.array.set([t[x+14]*Math.max(0,1-A*(t[x+14]>.9?1.45:4.5)),t[x+6],t[x+19]+t[x+6]*(t[x+18]-.5)*.9,t[x+18]],_*4),_++}s.instanceCount=_;for(let v of[a,o,l])v.clearUpdateRanges(),v.addUpdateRange(0,_*4),v.needsUpdate=!0;u.visible=_>0},clear(){i=0}}})(),ri=(()=>{let e=new Ns;e.setAttribute("position",new lt([0,-1,0,1,-1,0,1,1,0,0,1,0],3)),e.setIndex([0,1,2,0,2,3]);let t=new ei(new Float32Array(900*4),4),i=new ei(new Float32Array(900*3),3),s=new ei(new Float32Array(900*3),3);e.setAttribute("aA",t),e.setAttribute("aB",i),e.setAttribute("aC",s);let r=new jt({transparent:!0,depthWrite:!1,blending:ui,uniforms:{},vertexShader:"attribute vec4 aA; attribute vec3 aB, aC; varying vec3 vC; varying vec2 vQ; void main(){ vec4 a = viewMatrix*vec4(aA.xyz,1.0), b = viewMatrix*vec4(aB,1.0); vec4 p = mix(a, b, position.x); vec2 d = normalize((b.xy/max(-b.z,1.0) - a.xy/max(-a.z,1.0)) + vec2(1e-5)); float w = aA.w + 0.0011*max(-p.z, 0.0); p.xy += vec2(-d.y, d.x)*position.y*w; vC = aC*min(1.0, aA.w*3.0/w + 0.25); vQ = position.xy; gl_Position = projectionMatrix*p; }",fragmentShader:"varying vec3 vC; varying vec2 vQ; void main(){ float e = 1.0 - abs(vQ.y); float t = smoothstep(0.0, 0.15, vQ.x)*(1.0 - 0.0*vQ.x); gl_FragColor = vec4(vC*(e*e + 2.0*pow(e, 8.0))*t*vQ.x, 1.0); }"}),a=new de(e,r);a.frustumCulled=!1,a.renderOrder=7,gt.add(a);let o=0,l=[];return{begin(){o=0},line(c,u,h,f,d,g,y,m,p,_){o>=900||(t.array.set([c,u,h,y],o*4),i.array.set([f,d,g],o*3),s.array.set([m,p,_],o*3),o++)},spark(c,u,h,f=.12,d=[9,4.2,1.2]){l.length<360&&l.push({x:c.x,y:c.y,z:c.z,vx:u.x,vy:u.y,vz:u.z,t:0,life:h,w:f,col:d})},step(c){for(let u=l.length-1;u>=0;u--){let h=l[u];if(h.t+=c,h.t>h.life){l[u]=l[l.length-1],l.pop();continue}h.vy-=14*c;let f=Math.exp(-.7*c);h.vx*=f,h.vy*=f,h.vz*=f,h.x+=h.vx*c,h.y+=h.vy*c,h.z+=h.vz*c}},end(){for(let c of l){let u=1-c.t/c.life;this.line(c.x-c.vx*.035,c.y-c.vy*.035,c.z-c.vz*.035,c.x,c.y,c.z,c.w,c.col[0]*u,c.col[1]*u*u,c.col[2]*u*u)}e.instanceCount=o,a.visible=o>0,t.needsUpdate=i.needsUpdate=s.needsUpdate=!0},clear(){l.length=0}}})(),Ia=(()=>{let e=new Ns;e.setAttribute("position",new lt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]);let t=new ei(new Float32Array(420*4),4),i=new ei(new Float32Array(420),1);t.setUsage(_a),i.setUsage(_a),e.setAttribute("aA",t),e.setAttribute("aB",i);let s=new jt({transparent:!0,depthWrite:!1,blending:ui,vertexShader:"attribute vec4 aA; attribute float aB; varying vec2 vQ; varying float vB; void main(){ vec4 p = viewMatrix*vec4(aA.xyz, 1.0); vB = aB*smoothstep(2.0, 11.0, -p.z); p.xy += position.xy*(aA.w + 0.004*max(-p.z, 0.0)); vQ = position.xy; gl_Position = projectionMatrix*p; }",fragmentShader:"varying vec2 vQ; varying float vB; void main(){ float r = length(vQ); if (r > 1.0) discard; float e = 1.0 - r, k = smoothstep(0.24, 0.08, r), s = max(0.0, 1.0 - abs(vQ.y)*16.0)*e*e + max(0.0, 1.0 - abs(vQ.x)*16.0)*e*e*0.6; gl_FragColor = vec4((vec3(16.0, 13.0, 8.5)*k + vec3(5.0, 2.3, 0.7)*pow(e, 4.0) + vec3(3.0, 1.7, 0.8)*s)*vB, 1.0); }"}),r=new de(e,s);r.frustumCulled=!1,r.renderOrder=8,gt.add(r);let a=0;return{begin(){a=0},add(o,l,c){a>=420||(t.array.set([o.x,o.y,o.z,l],a*4),i.array[a++]=c)},end(){e.instanceCount=a,r.visible=a>0,t.needsUpdate=i.needsUpdate=!0}}})(),cc=class n{constructor(e=110){this.n=e;let t=new Ht;this.pos=new Float32Array(e*6),this.a=new Float32Array(e*4),t.setAttribute("position",new rn(this.pos,3)),t.setAttribute("aA",new rn(this.a,2));let i=[];for(let s=0;s<e-1;s++){let r=s*2;i.push(r,r+1,r+2,r+1,r+3,r+2)}t.setIndex(i),this.m=new jt({uniforms:{...yn,tN:{value:b0},uC:{value:Ee(1,1,1)}},transparent:!0,depthWrite:!1,side:Ot,vertexShader:"attribute vec2 aA; varying vec2 vA; varying vec3 vW; varying float vS; void main(){ vA = aA; vS = float(gl_VertexID % 2)*2.0 - 1.0; vW = position; gl_Position = projectionMatrix*viewMatrix*vec4(position, 1.0); }",fragmentShader:`varying vec2 vA; varying vec3 vW; varying float vS; uniform vec3 uC; uniform sampler2D tN; ${Nr} void main(){ float n = texture2D(tN, vec2(vA.y*0.018, vS*0.22)).r*0.6 + texture2D(tN, vec2(vA.y*0.05, vS*0.4 + 0.5)).g*0.4; float e = smoothstep(1.0, 0.2, abs(vS) + (n - 0.45)*0.9); vec3 c = uC*(uSunCol*(0.28 + 0.12*vS) + uAmb*0.8)*(0.7 + 0.5*n); gl_FragColor = vec4(applyFog(c, vW), e*vA.x*(0.5 + 0.8*n)); }`}),this.mesh=new de(t,this.m),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,this.mesh.visible=!1,gt.add(this.mesh),this.P=[],this.busy=!1,this.live=!1}start(e={}){return this.P.length=0,this.busy=this.live=!0,this.w0=e.w0??.7,this.w1=e.w1??4.5,this.life=e.life??3.2,this.al=e.a??.8,this.len=0,this.tl=-1,this.m.uniforms.uC.value.set(...e.c||[.92,.9,.88]),this}push(e,t){if(t-this.tl<this.life/this.n*1.05)return;this.tl=t;let i=this.P[0];i&&(this.len+=i.p.distanceTo(e)),this.P.unshift({p:e.clone(),t,l:this.len,j:Ee(Y(-1,1),Y(0,1.2),Y(-1,1))}),this.P.length>this.n&&this.P.pop()}stop(){this.live=!1}update(e,t,i){let s=this.P;for(;s.length&&t-s[s.length-1].t>this.life;)s.pop();if(!s.length){this.live||(this.busy=!1),this.mesh.visible=!1;return}this.mesh.visible=!0;let r=Ws,a=_0,o=n.s,l=0;for(;l<s.length;l++){let u=s[l],h=s[Math.max(0,l-1)].p,f=s[Math.min(s.length-1,l+1)].p,d=oe((t-u.t)/this.life);a.subVectors(h,f),a.lengthSq()<1e-6&&a.set(1,0,0),r.subVectors(e,u.p),o.crossVectors(a,r).normalize();let g=_e(this.w0,this.w1,Math.sqrt(d)),y=d*1.6,m=u.p.x+u.j.x*y,p=u.p.y+u.j.y*y,_=u.p.z+u.j.z*y,v=l*6;this.pos[v]=m-o.x*g,this.pos[v+1]=p-o.y*g,this.pos[v+2]=_-o.z*g,this.pos[v+3]=m+o.x*g,this.pos[v+4]=p+o.y*g,this.pos[v+5]=_+o.z*g;let x=this.al*(1-d)**1.4*zt(3,22,r.length());this.a[l*4]=this.a[l*4+2]=x,this.a[l*4+1]=this.a[l*4+3]=u.l}let c=this.mesh.geometry;c.setDrawRange(0,Math.max(0,(l-1)*6)),c.attributes.position.needsUpdate=c.attributes.aA.needsUpdate=!0}};cc.s=Ee();var So=[...Array(26)].map(()=>new cc),zd=n=>{let e=So.find(t=>!t.busy);return e||(e=So.reduce((t,i)=>(t.P[0]?.t??0)<(i.P[0]?.t??0)?t:i)),e.start(n)},Ta=[{t:9,k:0,c:Ee()},{t:9,k:0,c:Ee()}];function Nd(n,e,t=[30,15,6]){let i=Ta[0].t>Ta[1].t?0:1;Ta[i].t=0,Ta[i].k=1,Ta[i].c.set(...t),yn.uFlashP.value[i].set(n.x,n.y+e*.3,n.z,e*2.2)}var sM=new Il(.8,1,64),E0=[...Array(5)].map(()=>{let n=new de(sM,new qt({color:new qe(1.3,1.15,1),transparent:!0,depthWrite:!1,side:Ot,fog:!1}));return n.visible=!1,n.userData.t=9,n.renderOrder=6,gt.add(n),n});function Fa(n,e=1,t={}){let i=t.ground,s=t.v?.x??0,r=t.v?.y??0,a=t.v?.z??0;Nd(n,Math.min(46,18+9*e),[15,7.5,3]);let o=Math.round(oe(10+9*e,10,46)),l=Math.round(oe(8+9*e,8,44));for(let h=0;h<o;h++){let f=Y(6.283),d=Y(i?.05:-1,1),g=Math.sqrt(1-d*d),y=Y(6,24)*Math.sqrt(e);hn.add(n.x,n.y+(i?e*2:0),n.z,Math.cos(f)*g*y+s*.4,d*y+r*.3,Math.sin(f)*g*y+a*.4,Y(.9,2.1)*(.8+.25*e),Y(2.5,4.5)*e,Y(7,13)*e,.05,.043,.038,1,Y(1.1,1.7),2.2,9)}for(let h=0;h<l*1.5;h++){let f=Y(6.283),d=Y(4,17)*Math.sqrt(e),g=Y(.02,.07);hn.add(n.x+Y(-2,2)*e,n.y+Y(0,3)*e,n.z+Y(-2,2)*e,Math.cos(f)*d+s*.25,Y(3,i?22:8)*Math.sqrt(e)+r*.2,Math.sin(f)*d+a*.25,Y(2.5,5.5)*(.8+.3*e),Y(3,5)*e,Y(11,19)*e,g,g*.92,g*.86,.9,Y(0,.5),.9,2.2)}if(i)for(let h=0;h<10+3*e;h++){let f=Y(6.283),d=Y(30,62)*Math.sqrt(e);hn.add(n.x,n.y+1,n.z,Math.cos(f)*d,Y(1,5),Math.sin(f)*d,Y(1.6,3.2),1.6*e,Y(5,8)*e,.42,.27,.18,.34,0,1.7,0)}let c=Ee();for(let h=0;h<oe(14*e,10,60);h++)c.set(Y(-1,1),i?Y(.1,1.3):Y(-1,1),Y(-1,1)).normalize().multiplyScalar(Y(25,85)*Math.sqrt(e)),c.x+=s*.5,c.y+=r*.4,c.z+=a*.5,ri.spark(n,c,Y(.5,1.7),.1+.06*e);let u=i&&E0.find(h=>h.userData.t>1);u&&(u.position.copy(n),u.position.y+=i?1.5:0,u.userData.t=0,u.userData.s=e,u.userData.g=i,u.visible=!0)}var rM=Ee(),Gp=Ee();function aM(n,e){let t=0,i=1;for(let y=0;y<5;y++){let m=(t+i)/2;_e(n.y,e.y,m)<At(_e(n.x,e.x,m),_e(n.z,e.z,m))?i=m:t=m}let s=_e(n.x,e.x,t),r=_e(n.z,e.z,t),a=Math.max(_e(n.y,e.y,t),At(s,r)),o=De.position.distanceTo(Gp.set(s,a,r));if(o>1900)return;let l=oe(o/210,.8,3.2),c=xs?.55:1;if(ii(s,r)<.05){for(let y=0;y<3;y++)hn.add(s,.4,r,Y(-2,2),Y(12,26),Y(-2,2),Y(.6,1.2),.5*l,Y(1.6,3.2)*l,.78,.79,.78,.75,0,1.4,-14);return}let u=Ir(s,r,rM),h=Y(.8,1.15),f=s+u.x*.6,d=a+u.y*.6,g=r+u.z*.6;for(let y=0;y<2;y++){let m=Y(12,34);hn.add(f,d,g,u.x*m+Y(-4,4),u.y*m+Y(0,6),u.z*m+Y(-4,4),Y(.5,1),.6*l,Y(2.4,4.4)*l,.6*h,.42*h,.3*h,.95,0,2,-5)}Math.random()<.5*c&&hn.add(f,d,g,u.x*5+Y(-1,2),u.y*5+Y(1,3),u.z*5+Y(-1,1),Y(1.8,3.4),1.2*l,Y(5,8.5)*l,.5*h,.38*h,.3*h,.6,0,1.3,.8);for(let y=0;y<4*c;y++){let m=Y(12,34),p=Y(.07,.2);hn.add(f,d,g,u.x*m+Y(-13,13),u.y*m+Y(2,15),u.z*m+Y(-13,13),Y(.7,1.4),Y(.22,.5)*l,.2*l,p,p*.62,p*.45,1,0,.3,-24)}if(Math.random()<.55)for(let y=0;y<2;y++)ri.spark(Gp.set(f,d,g),{x:u.x*24+Y(-24,24),y:u.y*24+Y(0,26),z:u.z*24+Y(-24,24)},Y(.15,.45),.07)}var Zs=[],Ao=(n,e,t)=>{Zs.length>14&&Zs.shift(),Zs.push({p:n.clone(),S:e,t:0,life:t,e:0})};function oM(n,e){hn.step(n),ri.step(n),Ta.forEach((t,i)=>{t.t+=n,yn.uFlashC.value[i].copy(t.c).multiplyScalar(t.k*Math.exp(-t.t*7)*(t.t<1.2?1:0))});for(let t of E0)if(t.visible){let i=(t.userData.t+=n)/.55;if(i>1){t.visible=!1;continue}t.scale.setScalar(t.userData.s*(6+95*Math.sqrt(i))),t.material.opacity=.3*(1-i)**2,t.userData.g?t.rotation.set(-Math.PI/2,0,0):t.quaternion.copy(De.quaternion)}for(let t=Zs.length-1;t>=0;t--){let i=Zs[t];if(i.t+=n,i.e-=n,i.t>i.life){Zs.splice(t,1);continue}if(i.e<0&&De.position.distanceToSquared(i.p)<36e6){i.e=.11;let s=i.S*(1-.6*i.t/i.life);hn.add(i.p.x+Y(-1,1)*s,i.p.y+1,i.p.z+Y(-1,1)*s,Y(-1,3),Y(7,12),Y(-1,2),Y(3.5,6),1.6*s,Y(7,11)*s,.07,.065,.06,.7,.25,.25,.4),hn.add(i.p.x+Y(-1,1)*s,i.p.y+.6,i.p.z+Y(-1,1)*s,0,Y(4,8),0,Y(.4,.9),1.8*s,.8*s,.1,.08,.07,.9,1.1,.5,0)}}}var lM=(()=>{let e=[...Array(260)].map(()=>Ee(Y(-60,60),Y(-40,40),Y(-60,60)));return(t,i,s)=>{let r=i.length();if(r<60)return;let a=.01;for(let o of e){for(let c of["x","y","z"]){let u=c==="y"?40:60,h=o[c]-t.position[c];h>u?o[c]-=2*u:h<-u&&(o[c]+=2*u),Math.abs(o[c]-t.position[c])>u*3&&(o[c]=t.position[c]+Y(-u,u))}let l=.1*zt(150,380,r)*zt(3,12,o.distanceTo(t.position));l>.004&&ri.line(o.x,o.y,o.z,o.x+i.x*a,o.y+i.y*a,o.z+i.z*a,.012,l,l*.95,l*.85)}}})(),Bn=(n,e,t=.12)=>{n=n.index?n.toNonIndexed():n;for(let a of Object.keys(n.attributes))["position","normal"].includes(a)||n.deleteAttribute(a);let i=n.attributes.position.count,s=new Float32Array(i*3),r=new qe(e);for(let a=0;a<i;a+=3){let o=1+(Math.random()-.5)*t;for(let l=0;l<3;l++)s.set([r.r*o,r.g*o,r.b*o],(a+l)*3)}return n.setAttribute("color",new rn(s,3)),n},pt=(n,e,t,i,s,r,a,o=0,l=0)=>Bn(new Dt(n,e,t).rotateZ(o).rotateY(l).translate(i,s,r),a),mn=(n,e,t,i,s,r,a,o="y",l=12)=>{let c=new an(n,e,t,l);return o==="x"&&c.rotateZ(-Math.PI/2),o==="z"&&c.rotateX(Math.PI/2),Bn(c.translate(i,s,r),a,.03)},cM=new _t({vertexColors:!0,roughness:.72,metalness:.15}),Wp=new _t({vertexColors:!0,roughness:.5,metalness:.35,side:Ot}),In=(n,e=cM)=>new de(Hi(n),e),Wn={};{let a=(o,l,c)=>{let u=[];for(let h=0;h<c;h++)for(let f of[-1,1])u.push(mn(.55,.55,.4,_e(-o,o,h/(c-1)),.55,f*l,2368543,"z"));return u};Wn.truck=()=>{let o=new it;return o.add(In([...a(2.7,1.1,3),pt(7,.35,2.3,0,1.15,0,2368543),pt(1.9,1.7,2.3,2.6,2.1,0,6117948),pt(.1,.7,2,3.56,2.4,0,1053720),pt(4.4,1.9,2.5,-1.1,2.3,0,4539182),pt(4.4,.4,2,-1.1,3.4,0,4539182)])),o},Wn.aaa=()=>{let o=new it;o.add(In([pt(6.4,1.1,3,0,1,0,6117948),pt(6.8,.8,.6,0,.6,1.45,2368543),pt(6.8,.8,.6,0,.6,-1.45,2368543),pt(1.4,.6,2.7,3.4,1.1,0,6117948,-.5)]));let l=new it;l.position.y=1.6,l.add(In([pt(3,1.4,2.7,-.2,.7,0,4539182),mn(.7,.8,.3,-1.4,2.2,0,6974570)]));let c=new it;return c.position.set(1,.8,0),c.add(In([-.55,-.2,.2,.55].flatMap(u=>[mn(.07,.09,3.6,1.8,0,u,2368543,"x",8),mn(.12,.12,.5,3.4,0,u,2368543,"x",8)]))),l.add(c),o.add(l),o.userData={turret:l,barrel:c},o.scale.setScalar(1.25),o},Wn.sam=()=>{let o=new it;o.add(In([...a(3.6,1.35,4),pt(9.6,.5,2.9,0,1.3,0,4539182),pt(2,1.8,2.9,3.9,2.4,0,6117948),pt(.1,.8,2.6,4.92,2.7,0,1053720)]));let l=new it;l.position.set(-1.2,1.9,0);let c=new it;return c.rotation.z=.6,c.add(In([pt(6,.3,2.2,.4,0,0,4539182),...[-.75,0,.75].flatMap(u=>[mn(.26,.26,5.4,.8,.5,u,13223612,"x"),Bn(new hs(.26,.9,12).rotateZ(-Math.PI/2).translate(3.95,.5,u),10697258),pt(.8,.05,1.1,-1.4,.5,u,6974570)])])),l.add(c),o.add(l),o.userData={turret:l},o.scale.setScalar(1.25),o},Wn.radar=()=>{let o=new it;o.add(In([pt(6,2.4,4,0,1.4,0,9139536),pt(6.3,.2,4.3,0,2.7,0,4539182),mn(.4,.7,5,0,5,0,6974570),pt(2,1.4,2,5,.8,1,6117948)]));let l=new it;l.position.y=7.8;let c=new an(5.2,5.2,3.2,18,1,!0,-.8,1.6);return c.translate(0,0,-4.4),l.add(new de(Bn(c,10263176),Wp),In([pt(.3,.3,2.8,0,0,-.4,6974570),pt(.6,.6,.6,0,0,1.4,2368543)])),o.add(l),o.userData={dish:l},o},Wn.tank=()=>{let o=new it,l=[mn(6,6,7,0,3.5,0,13223612,"y",28),Bn(new Gn(8.6,28,6,0,6.3,0,.77).translate(0,.84,0),12104872),mn(6.06,6.06,.5,0,5.2,0,10697258,"y",28)];for(let c=0;c<12;c++)l.push(pt(.9,.08,.3,Math.cos(c*.14)*6.4,.6+c*.6,Math.sin(c*.14)*6.4,6974570,0,-c*.14));return o.add(In(l)),o},Wn.bunker=()=>{let o=new it,l=9405554,c=7300695,u=[],h=new an(30,46,13,4,1);h.rotateY(Math.PI/4),u.push(Bn(h.translate(0,6.5,0),l));let f=new an(15,21,8,4,1);f.rotateY(Math.PI/4),u.push(Bn(f.translate(0,17,0),c));for(let d of[-1,1]){u.push(pt(9,9,1.5,33,4.5,d*7,c),pt(10,1.5,17,33,9.4,0,c));for(let g=0;g<4;g++)u.push(mn(1.6,1.6,5,-16+g*11,14.5,d*17,6974570),mn(1.9,1.9,.6,-16+g*11,17,d*17,2368543))}return u.push(pt(.6,8,12,32,4,0,2895667),mn(.4,.9,34,-9,36,0,6974570),mn(.25,.25,9,-9,57,0,10697258),pt(.3,.3,9,-9,44,0,6974570),pt(.3,.3,7,-9,49,0,6974570)),o.add(In(u)),o},Wn.boat=()=>{let o=new it,l=new Ls([[-6,-1.7],[3,-1.7],[7,0],[3,1.7],[-6,1.7]].map(([u,h])=>new xe(u,h))),c=new pr(l,{depth:1.5,bevelEnabled:!1});return c.rotateX(Math.PI/2),c.translate(0,1.2,0),o.add(In([Bn(c,5002326),pt(3.6,1.8,2.3,-1,2.1,0,7042166),pt(.1,.7,2,.85,2.4,0,1053720),mn(.08,.08,3,-2,4.3,0,2368543),mn(.1,.1,1.8,3.4,1.9,0,2368543,"x"),pt(.8,.8,.8,2.6,1.6,0,2368543)])),o},Wn.heli=()=>{let o=new it,l=new Gn(1,20,14);l.scale(3.9,1.35,1.15),o.add(In([Bn(l,4869432,.05),Bn(new Gn(1,14,10).scale(1.5,.95,.85).translate(2.5,.45,0),922134,.02),mn(.25,.7,6.4,-5.6,.45,0,4869432,"x"),pt(1.3,2.4,.18,-8.8,1.3,0,4869432,-.35),pt(.8,.12,2.6,-7.8,.6,0,4014127),pt(2.4,.8,1.2,-.6,1.5,0,4014127),pt(.9,.16,5.4,-.4,-.2,0,4014127),...[-1,1].flatMap(d=>[mn(.32,.32,1.9,-.3,-.5,d*1.9,2368543,"x"),mn(.14,.14,1.9,-.2,-.5,d*2.6,13223612,"x"),pt(3,.1,.12,0,-1.7,d*1,2368543)]),mn(.12,.12,.9,-.2,2.2,0,6974570)]));let c=new qt({color:1382170,transparent:!0,opacity:.22,side:Ot,depthWrite:!1}),u=new it;u.position.set(-.2,2.6,0);let h=new de(new Ds(6.6,40).rotateX(-Math.PI/2),c);u.add(h,In([0,1,2,3].map(d=>pt(6.4,.06,.36,3.2,0,0,2368543).rotateY(d*Math.PI/2)))),o.add(u);let f=new it;return f.position.set(-9.1,2.1,.25),f.add(In([pt(2.4,.2,.05,0,0,0,2368543),pt(.2,2.4,.05,0,0,0,2368543)])),o.add(f),o.userData={rotor:u,tail:f},o.scale.setScalar(1.35),o},Wn.fighter=o=>{let l=new it,c=o?2366494:4147797,u=o?8264212:5924722,h=[[10.6,.02,.02,.05],[9.2,.42,.36,-.02],[7.4,.78,.62,.02],[5.4,1.02,.86,.12],[3.2,1.6,.86,.12],[.8,2.3,.72,.04],[-2.4,2.4,.66,0],[-5.6,2.1,.55,0],[-8.2,1.7,.3,0],[-9.6,.5,.12,0]],f=[];for(let _=0;_<=50;_++){let v=_e(10.6,-9.6,_/50),x=0;for(;x<h.length-2&&h[x+1][0]>v;)x++;let A=(h[x][0]-v)/(h[x][0]-h[x+1][0]),S=_e(h[x][1],h[x+1][1],A),C=_e(h[x][2],h[x+1][2],A),I=_e(h[x][3],h[x+1][3],A),w=[];for(let b=0;b<28;b++){let T=b/28*6.2832,z=Math.cos(T),N=Math.sin(T),O=Math.sign(z)*Math.pow(Math.abs(z),.8),X=Math.sign(N)*Math.pow(Math.abs(N),1.25);w.push([v,I+X*C,O*S])}f.push(w)}let d=ni(f,!0,!0,!0),g=[Bn(d,c,.05)],y=new Gn(1,20,12);y.scale(2.1,.62,.55),y.translate(5.2,.98,0),g.push(Bn(y,1314826,.02));let m=(_,v,x)=>{let A=new pr(new Ls(_.map(([S,C])=>new xe(S,C))),{depth:v,bevelEnabled:!0,bevelThickness:v*.45,bevelSize:.12,bevelSegments:1});return Bn(A.rotateX(Math.PI/2).translate(0,v/2,0),x,.05)};for(let _ of[1,-1]){let v=S=>(S=S.map(([C,I])=>[C,I*_]),_>0?S:S.reverse());g.push(m(v([[3.6,1.2],[-1.6,7.4],[-3.4,7.4],[-4.6,1.2]]),.14,c),m(v([[-1.1,6.6],[-1.6,7.4],[-3.4,7.4],[-3.3,6.6]]),.2,u),m(v([[-5.4,1.6],[-8.6,4.8],[-9.8,4.7],[-8.9,1.6]]),.1,c),m(v([[6.2,.7],[3.4,2.1],[1,2.2],[1,.7]]),.1,c));let x=m([[0,0],[-2.7,3.1],[-4.1,3.1],[-3.8,0]],.12,u);x.rotateX(-Math.PI/2+_*.42).translate(-4.6,.3,_*1.9),g.push(x);let A=new an(.62,.74,5.4,20);A.rotateZ(Math.PI/2),g.push(Bn(A.translate(-7,-.18,_*1.15),2829358,.03),pt(2.6,.9,.9,2.2,-.6,_*1.3,c))}l.add(In(g,Wp));let p=[];for(let _ of[1,-1]){let v=new de(new Ds(.56,18).rotateY(-Math.PI/2).translate(-9.72,-.18,_*1.15),new qt({color:new qe(9,3.4,.9)}));l.add(v);let x=new de(new hs(.5,5,14,1,!0).rotateZ(Math.PI/2).translate(-12.2,-.18,_*1.15),new qt({color:new qe(1.6,.7,.3),transparent:!0,opacity:.55,blending:ui,depthWrite:!1}));l.add(x),p.push(x)}return l.userData={flame:p},l},Wn.missile=()=>{let o=new it;o.add(In([mn(.12,.12,3,0,0,0,14210768,"x"),Bn(new hs(.12,.5,12).rotateZ(-Math.PI/2).translate(1.75,0,0),3816510),pt(.5,.03,.9,-1.2,0,0,6974570),pt(.5,.9,.03,-1.2,0,0,6974570)]));let l=new so(new ga({map:v0(),color:new qe(14,7,2.6),blending:ui,transparent:!0,depthWrite:!1,fog:!1}));return l.position.x=-1.9,l.scale.setScalar(2.4),o.add(l),o.userData={glow:l},o},Wn.bomb=()=>{let o=new it;return o.add(In([mn(.24,.24,2,0,0,0,6187598,"x"),Bn(new hs(.24,.8,12).rotateZ(-Math.PI/2).translate(1.4,0,0),6187598),pt(.6,.03,1.1,-1.1,0,0,4539182),pt(.6,1.1,.03,-1.1,0,0,4539182)])),o}}var uc=[],uM=()=>new jt({uniforms:{...yn,...Mo},vertexShader:"varying vec3 vW, vN; void main(){ vW = (modelMatrix*vec4(position,1.0)).xyz; vN = normalize(mat3(modelMatrix)*normal); gl_Position = projectionMatrix*viewMatrix*vec4(vW,1.0); }",fragmentShader:`varying vec3 vW, vN; ${Ua} ${Nr} ${Ec} void main(){ vec3 a, n, N = normalize(vN); rock(vW, normalize(vec3(N.x, max(N.y, 0.0)*0.8, N.z)), 0.0, a, n); n = normalize(mix(n, N, 0.55)); gl_FragColor = vec4(applyFog(lit(a, n, cloudSh(vW.xz), 0.55 + 0.35*N.y, vW), vW), 1.0); }`});function qp(n,e,t){let i=Xt(n),s=-Math.sin(i.h)*e,r=Math.cos(i.h)*e;for(let a=10;a<520;a+=4)if(ii(i.x+s*a,i.z+r*a)>t)return a;return-1}function hM(){let n=uM(),e=new _t({vertexColors:!0,roughness:.6,metalness:.45}),t=(s,r,a,o)=>{let l=null;for(let c=-700;c<=700;c+=40){let u=s+c;if(Math.abs(Xt(u).k)>.0011)continue;let h=[-36,0,36].map(m=>[qp(u+m,-1,r),qp(u+m,1,r)]);if(h.some(m=>m[0]<0||m[1]<0))continue;let f=Math.max(...h.map(m=>m[0])),d=Math.max(...h.map(m=>m[1])),g=f+d,y=Math.abs(g-(a+o)/2)+Math.abs(f-d)*.5+Math.abs(c)*.05;g>a&&g<o*1.4&&(!l||y<l.c)&&(l={s:u,l:f,r:d,c:y})}return l},i=s=>{let r=Xt(s.s),a=-Math.sin(r.h),o=Math.cos(r.h);return{p:r,nx:a,nz:o,A:[r.x-a*s.l,r.z-o*s.l],B:[r.x+a*s.r,r.z+o*s.r]}};for(let[s,r]of[[6800,135],[14300,120],[35600,140],[49800,110],[54200,130]]){let a=t(s,r,120,330);if(!a)continue;let o=i(a),l=a.l+a.r,c=70,u=[];for(let S=0;S<=12;S++){let C=S/12,I=_e(-c,l+c,C)-a.l,w=2*C-1;u.push(Ee(o.p.x+o.nx*I,r+62*(1-w*w)-60*Math.pow(Math.abs(w),6),o.p.z+o.nz*I))}let h=new us(u),f=[],d=26,g=90,y=Ee(Math.cos(o.p.h),0,Math.sin(o.p.h)),m=Ee(),p=Ee(),_=(S,C)=>Math.sin(S*12.9+C*78.2+s)*.5+Math.sin(S*31.1-C*17.3)*.3;for(let S=0;S<=g;S++){let C=S/g,I=h.getPoint(C);h.getTangent(C,m),p.crossVectors(y,m).normalize(),p.y<0&&p.negate();let w=Math.abs(2*C-1),b=_e(14,30,Math.pow(w,1.8)),T=[];for(let z=0;z<d;z++){let N=z/d*6.2832,O=1+.16*_(Math.cos(N)*.12+C*.9,Math.sin(N)*.05)+.07*Math.sin(C*70+N*3),X=Math.sign(Math.sin(N))*Math.pow(Math.abs(Math.sin(N)),.7),G=Math.sign(Math.cos(N))*Math.pow(Math.abs(Math.cos(N)),.8);T.push([I.x+p.x*X*b*.78*O+y.x*G*b*O,I.y+p.y*X*b*.78*O,I.z+p.z*X*b*.78*O+y.z*G*b*O])}f.push(T)}let v=ni(f,!0,!0,!0);{let S=v.index.array,C=v.attributes.normal,I=h.getPoint(.5),w=0,b=v.attributes.position;for(let T=0;T<d;T++){let z=(g/2|0)*d+T;w+=(b.getY(z)-I.y)*C.getY(z)}if(w<0){for(let T=0;T<S.length;T+=3){let z=S[T];S[T]=S[T+1],S[T+1]=z}v.computeVertexNormals()}}let x=new de(v,n);gt.add(x);let A=[];for(let S=0;S<=40;S++){let C=S/40,I=Math.abs(2*C-1);A.push({p:h.getPoint(C),r:_e(12,27,Math.pow(I,1.8))})}uc.push({kind:"arch",name:"바위 아치",s:a.s,p:o.p,h:o.p.h,top:r+62,half:l/2+20,col:A,x:o.p.x,z:o.p.z})}for(let[s,r]of[[10800,95],[29200,105],[33800,88],[38600,100]]){let a=t(s,r,130,420);if(!a)continue;let o=i(a),l=a.l+a.r+24,c=[],u=8142120,h=5593178,f=Math.round(l/9),d=l*.17,g=(_,v,x,A,S,C,I,w)=>{let b=Math.hypot(A-_,S-v,C-x),T=new Dt(b,I,I),z=new pn().setFromUnitVectors(_c,Ee(A-_,S-v,C-x).normalize());T.applyQuaternion(z),T.translate((_+A)/2,(v+S)/2,(x+C)/2),c.push(Bn(T,w,.1))};c.push(pt(l,1.3,11,0,0,0,h),pt(l,.12,9.4,0,.72,0,2829357));let y=_=>-d*(2*_-1)**2*1-2.4;for(let _ of[-4.6,4.6])for(let v=0;v<f;v++){let x=v/f,A=(v+1)/f,S=(x-.5)*l,C=(A-.5)*l;g(S,y(x),_,C,y(A),_,1.3,u),g(S,y(x)-2.6,_,C,y(A)-2.6,_,1,u),g(S,y(x)-2.6,_,C,y(A),_,.45,u),g(C,y(A),_,C,-.6,_,.6,u),v%2&&g(S,1.9,_*1.12,C,1.9,_*1.12,.12,h),g(C,.6,_*1.12,C,1.9,_*1.12,.14,h)}for(let _=1;_<f;_+=2){let v=_/f,x=(v-.5)*l;g(x,y(v),-4.6,x,y(v),4.6,.6,u),g(x,y(v)-2.6,-4.6,x,y(v)-2.6,4.6,.5,u)}let m=In(c,e),p=(a.r-a.l)/2;m.position.set(o.p.x+o.nx*p,r,o.p.z+o.nz*p),m.rotation.y=-Math.atan2(o.nz,o.nx),gt.add(m),uc.push({kind:"bridge",name:"철교",s:a.s,p:o.p,h:o.p.h,top:r,half:l/2,x:m.position.x,z:m.position.z,nx:o.nx,nz:o.nz,w:l,rise:d,y:r})}}function S0(n){for(let e of uc)if(!(Math.abs(n.x-e.x)>330||Math.abs(n.z-e.z)>330))if(e.kind==="arch"){for(let t of e.col)if(n.distanceToSquared(t.p)<(t.r+1.5)**2)return e}else{let t=n.x-e.x,i=n.z-e.z,s=t*e.nx+i*e.nz,r=-t*e.nz+i*e.nx;if(Math.abs(s)<e.w/2&&Math.abs(r)<7.5&&n.y<e.y+3){let a=e.y-e.rise*(2*s/e.w)**2-6.5;if(n.y>a)return e}}return null}var _n=(()=>{let n=["engine_mil","engine_ab","cockpit","wind","glide","fire"],e=["ab_ignite","flyby_fast","flyby_canyon","air_rip","bomb_release","bomb_fall","explosion","explosion_far","crash"],t={flyby_canyon:1.86,flyby_fast:2.22},i={ctx:null,ok:!1,muted:!1,vol:.2,buf:{},status:{},loops:{},last:{},mixLog:[]},s=()=>i.ctx.currentTime,r=(o,l,c=.08)=>{try{o.cancelScheduledValues(s()),o.setTargetAtTime(l,s(),c)}catch{}};function a(o,l){let c=o.numberOfChannels,u=o.length,h=o.sampleRate,f=0;for(let m=0;m<c;m++){let p=o.getChannelData(m);for(let _=0;_<u;_++)f=Math.max(f,Math.abs(p[_]))}let d=f>0?Math.min(1,.89/f):1,g=l?Math.floor(.3*h):0,y=i.ctx.createBuffer(c,u-g,h);for(let m=0;m<c;m++){let p=o.getChannelData(m),_=y.getChannelData(m);for(let v=0;v<u-g;v++)_[v]=p[v]*d;for(let v=0;v<g;v++){let x=v/g;_[v]=(p[v]*Math.sqrt(x)+p[u-g+v]*Math.sqrt(1-x))*d}if(!l){let v=Math.min(u-1,Math.floor(.004*h));for(let x=0;x<v;x++)_[x]*=x/v,_[u-1-x]*=x/v}}return y}return i.init=async()=>{if(i.ctx){try{await i.ctx.resume()}catch{}return}try{let o=window.AudioContext||window.webkitAudioContext;if(!o)return;let l=new o;i.ctx=l,i.master=l.createGain(),i.master.gain.value=i.muted?0:i.vol,i.comp=l.createDynamicsCompressor(),Object.assign(i.comp,{}),i.comp.threshold.value=-16,i.comp.knee.value=8,i.comp.ratio.value=5,i.comp.attack.value=.004,i.comp.release.value=.25,i.lim=l.createDynamicsCompressor(),i.lim.threshold.value=-2,i.lim.knee.value=0,i.lim.ratio.value=20,i.lim.attack.value=.001,i.lim.release.value=.1,i.comp.connect(i.lim),i.lim.connect(i.master),i.master.connect(l.destination),i.extF=l.createBiquadFilter(),i.extF.type="lowpass",i.extF.frequency.value=18e3,i.extF.Q.value=.5,i.ext=l.createGain(),i.ext.connect(i.extF),i.extF.connect(i.comp),i.cab=l.createGain(),i.cab.connect(i.comp),i.fx=l.createGain(),i.fx.connect(i.comp),i.ok=!0}catch{i.ok=!1;return}await Promise.all([...n,...e].map(async o=>{try{let l,c=200;try{if(location.protocol==="file:")throw new Error("file");let f=await fetch(`audio/${o}.mp3`);if(!f.ok)throw new Error(f.status);l=await f.arrayBuffer()}catch(f){i.sfxJs||(i.sfxJs=new Promise(m=>{let p=document.createElement("script");p.src="audio/sounds.js",p.onload=()=>m(!0),p.onerror=()=>m(!1),document.head.appendChild(p)})),await i.sfxJs;let d=window.__SFX&&window.__SFX[o];if(!d)throw f;let g=atob(d),y=new Uint8Array(g.length);for(let m=0;m<g.length;m++)y[m]=g.charCodeAt(m);l=y.buffer,c="js"}let u={status:c},h=await i.ctx.decodeAudioData(l);i.buf[o]=a(h,n.includes(o)),i.status[o]={ok:!0,http:u.status,dur:+h.duration.toFixed(2),ch:h.numberOfChannels}}catch(l){i.status[o]={ok:!1,err:String(l&&l.message||l)}}}));for(let o of n){if(!i.buf[o])continue;let l=i.ctx.createBufferSource();l.buffer=i.buf[o],l.loop=!0;let c=i.ctx.createGain();c.gain.value=0;let u=o==="cockpit"?i.cab:o==="fire"?i.fx:i.ext;if(o==="fire"){let h=i.ctx.createStereoPanner();l.connect(c),c.connect(h),h.connect(u),i.firePan=h}else l.connect(c),c.connect(u);l.start(s()+.05+Math.random()*.1,Math.random()*(l.buffer.duration-.5)),i.loops[o]={s:l,g:c}}},i.play=(o,{gain:l=1,delay:c=0,rate:u=1,bus:h="fx",offset:f=0}={})=>{if(!i.ok||!i.buf[o])return null;let d=s()+Math.max(0,c),g=i.ctx.createBufferSource(),y=i.ctx.createGain();return g.buffer=i.buf[o],g.playbackRate.value=u,y.gain.setValueAtTime(0,d),y.gain.linearRampToValueAtTime(l,d+.012),g.connect(y),y.connect(h==="cab"?i.cab:i.fx),g.start(d,Math.max(0,f)),i.last[o]=performance.now(),{stop:(m=.25)=>{try{let p=s();y.gain.cancelScheduledValues(p),y.gain.setValueAtTime(y.gain.value,p),y.gain.linearRampToValueAtTime(0,p+m),g.stop(p+m+.05)}catch{}}}},i.cooled=(o,l)=>!i.last[o]||performance.now()-i.last[o]>l,i.mix=o=>{let l=1/(1+Math.pow(Math.max(0,o.dist-8)/60,1.25)),c=oe((o.thr-.3)/.55),u=o.ab,h=o.interior?1:0,f=oe(o.doppler,.6,1.6),d=h?.32:1;return{engine_mil:(.28+.62*c)*(1-.85*u)*l*d,engine_mil_rate:(.82+.3*c)*f,engine_ab:.95*u*l*d,engine_ab_rate:(.94+.08*u)*f,glide:.55*(1-zt(.45,.72,o.thr))*(h?.5:l),wind:(h?.28:.5)*Math.pow(oe(o.mach/.9),2)*(h?1:.4+.6*l)*(1+.9*(o.prox||0)),wind_rate:.85+.3*oe(o.mach),cockpit:h*.75,extCut:h?650:oe(18e3*Math.pow(l,.45),1200,18e3),fire:o.fireAmt*oe(1/(1+o.fireDist/450))}},i.update=o=>{if(!i.ok)return;let l=i.mix(o);i.lastMix=l;let c=i.loops;c.engine_mil&&(r(c.engine_mil.g.gain,l.engine_mil),r(c.engine_mil.s.playbackRate,l.engine_mil_rate,.15)),c.engine_ab&&(r(c.engine_ab.g.gain,l.engine_ab,.12),r(c.engine_ab.s.playbackRate,l.engine_ab_rate,.15)),c.glide&&r(c.glide.g.gain,l.glide,.2),c.wind&&(r(c.wind.g.gain,l.wind,.2),r(c.wind.s.playbackRate,l.wind_rate,.3)),c.cockpit&&r(c.cockpit.g.gain,l.cockpit,.15),c.fire&&(r(c.fire.g.gain,l.fire,.3),i.firePan&&r(i.firePan.pan,oe(o.firePan,-.9,.9),.2)),r(i.extF.frequency,l.extCut,.1)},i.setMuted=o=>{i.muted=o,i.ok&&r(i.master.gain,o?0:i.vol,.05)},i.setVol=o=>{i.vol=o,i.ok&&!i.muted&&r(i.master.gain,o,.05)},i.PEAK_AT=t,i.LOOPS=n,i.SHOTS=e,i})(),mt=(()=>{let n={ready:!1,gunOn:0},e,t,i,s,r,a,o,l;n.init=()=>{if(n.ready||!_n.ok)return;e=_n.ctx,t=e.createGain(),t.gain.value=.9,t.connect(_n.comp),i=e.createBuffer(1,e.sampleRate*2,e.sampleRate);{let m=i.getChannelData(0);for(let p=0;p<m.length;p++)m[p]=Math.random()*2-1}let d=e.createBuffer(1,e.sampleRate,e.sampleRate);{let m=d.getChannelData(0),p=62,_=0;for(let v=0;v<m.length;v++){let x=v/e.sampleRate,A=x*p%1,S=Math.exp(-A*5.5);_+=(Math.random()*2-1-_)*.32,m[v]=Math.tanh((_*2.1+Math.sin(A*6.283*1.6)*.9)*S*1.5)*.8}}let g=e.createBufferSource();g.buffer=d,g.loop=!0,s=e.createGain(),s.gain.value=0,g.connect(s),s.connect(t),g.start(),r=e.createOscillator(),r.type="square",r.frequency.value=900,a=e.createGain(),a.gain.value=0;let y=e.createBiquadFilter();y.type="lowpass",y.frequency.value=2400,r.connect(y),y.connect(a),a.connect(t),r.start(),n.ready=!0,n.music.start()};let c=()=>e.currentTime;n.gun=d=>{n.ready&&d!==n.gunOn&&(n.gunOn=d,s.gain.setTargetAtTime(d?.5:0,c(),d?.008:.035))};let u=0;n.lock=d=>{if(!n.ready||d===u)return;u=d;let g=a.gain,y=c();if(g.cancelScheduledValues(y),g.setValueAtTime(0,y),r.frequency.setValueAtTime(d===2?1480:820,y),d===2)g.setValueAtTime(.035,y+.01);else if(d===1)for(let m=0;m<40;m++)g.setValueAtTime(.03,y+m*.16),g.setValueAtTime(0,y+m*.16+.07)},n.beep=(d,g=.07,y=.08,m="square",p=0)=>{if(!n.ready)return;let _=e.createOscillator(),v=e.createGain(),x=c()+p;_.type=m,_.frequency.value=d,v.gain.setValueAtTime(0,x),v.gain.linearRampToValueAtTime(y,x+.004),v.gain.setValueAtTime(y,x+g*.7),v.gain.linearRampToValueAtTime(0,x+g),_.connect(v),v.connect(t),_.start(x),_.stop(x+g+.02)},n.whoosh=(d=.5,g=1.6,y=2600,m=260,p=0)=>{if(!n.ready||d<.01)return;let _=e.createBufferSource(),v=e.createBiquadFilter(),x=e.createGain(),A=e.createStereoPanner(),S=c();_.buffer=i,v.type="bandpass",v.Q.value=.7,v.frequency.setValueAtTime(y,S),v.frequency.exponentialRampToValueAtTime(m,S+g),x.gain.setValueAtTime(0,S),x.gain.linearRampToValueAtTime(d,S+.04),x.gain.exponentialRampToValueAtTime(.001,S+g),A.pan.value=p,_.connect(v),v.connect(x),x.connect(A),A.connect(t),_.start(S,Math.random()),_.stop(S+g+.05)},n.hit=()=>{n.whoosh(.5,.16,3200,900),n.beep(150,.1,.22,"triangle")},n.kill=()=>{n.beep(880,.07,.05,"triangle"),n.beep(1320,.12,.05,"triangle",.07)},n.boom=(d,g=1)=>{let y=De.position.distanceTo(d);_n.play(y>900||g<.8?"explosion_far":"explosion",{delay:Math.min(1.6,y/900),gain:oe(g*.9/(1+y/520),.05,1),rate:Y(.88,1.12)})};let h={},f=null;return n.say=(d,g=5)=>{let y=performance.now();if(!(_n.muted||y-(h[d]||-1e9)<g*1e3||!("speechSynthesis"in window))){h[d]=y;try{speechSynthesis.speaking&&speechSynthesis.cancel();let m=new SpeechSynthesisUtterance(d);f??=speechSynthesis.getVoices().find(p=>/en[-_]US/i.test(p.lang)&&/zira|aria|jenny|samantha|female/i.test(p.name))||speechSynthesis.getVoices().find(p=>/^en/i.test(p.lang))||null,f&&(m.voice=f),m.lang="en-US",m.rate=1.2,m.pitch=1.05,m.volume=oe(ot.vol*1.3),speechSynthesis.speak(m)}catch{}}},n.music=(()=>{let d={level:0,on:!1},g=126,y=60/g/4,m=0,p=0,_,v,x=[38,38,34,36],A=I=>440*2**((I-69)/12);d.start=()=>{_=e.createGain(),_.gain.value=0,v=e.createBiquadFilter(),v.type="lowpass",v.frequency.value=500,v.Q.value=3,_.connect(_n.comp),v.connect(_),m=c()+.1,d.on=!0,setInterval(d.tick,60)};let S=(I,w,b,T,z,N)=>{let O=e.createOscillator(),X=e.createGain();O.type=z,O.frequency.value=I,X.gain.setValueAtTime(1e-4,w),X.gain.linearRampToValueAtTime(T,w+.006),X.gain.exponentialRampToValueAtTime(8e-4,w+b),O.connect(X),X.connect(N),O.start(w),O.stop(w+b+.02)},C=(I,w,b,T)=>{let z=e.createBufferSource(),N=e.createBiquadFilter(),O=e.createGain();z.buffer=i,N.type="highpass",N.frequency.value=T,O.gain.setValueAtTime(w,I),O.gain.exponentialRampToValueAtTime(8e-4,I+b),z.connect(N),N.connect(O),O.connect(_),z.start(I,Math.random()),z.stop(I+b+.02)};return d.tick=()=>{if(e.state!=="running"){m=c()+.1;return}let I=d.level;for(_.gain.setTargetAtTime(ot.music*.55*(E.paused?.25:1),c(),.3),v.frequency.setTargetAtTime(320+2300*I,c(),.6),m<c()-.3&&(m=c()+.05);m<c()+.16;){let w=(p>>4)%8,b=p%16,T=x[w>>1],z=[0,0,12,0,0,7,0,10,0,0,12,0,3,0,10,7][b];if(S(A(T+z),m,y*1.5,.16,"sawtooth",v),b%8===0&&S(A(T-12),m,y*7,.24,"triangle",_),I>.15&&b%4===0){let N=e.createOscillator(),O=e.createGain();N.frequency.setValueAtTime(140,m),N.frequency.exponentialRampToValueAtTime(42,m+.11),O.gain.setValueAtTime(.5,m),O.gain.exponentialRampToValueAtTime(.001,m+.22),N.connect(O),O.connect(_),N.start(m),N.stop(m+.24)}if(I>.3&&b%2===0&&C(m,b%4===2?.09:.035,.05,7500),I>.45&&b%8===4&&(C(m,.2,.16,1500),S(190,m,.1,.14,"triangle",_)),I>.55&&b%16===0)for(let N of[0,3,7])S(A(T+24+N),m,y*14,.045,"sawtooth",v);I>.7&&[0,3,6,10,12].includes(b)&&S(A(T+36+[0,7,10,12,15][(w+b)%5]),m,y*2.4,.05,"square",v),p++,m+=y}},d})(),n})(),Ud={easy:{name:"쉬움",assist:1.3,clr:26,turn:1.4,crash:175,dmg:.3,aim:2,eRate:.55,mult:.2,magnet:2.2,pull:1,auto:!0,autoFlare:!0,fill:4,reload:3,freeMsl:!0},normal:{name:"보통",assist:.85,clr:20,turn:1.2,crash:125,dmg:.6,aim:1.3,eRate:.8,mult:1,magnet:1.5,pull:.92,auto:!0,autoFlare:!1,fill:2.2,reload:1.7,freeMsl:!1},hard:{name:"어려움",assist:0,clr:15,turn:1,crash:62,dmg:1.25,aim:.65,eRate:1.35,mult:5,magnet:.6,pull:.8,auto:!1,autoFlare:!1,fill:1,reload:1,freeMsl:!1}},E={mode:"menu",state:"menu",paused:!1,t:0,time:0,slow:1,score:0,combo:0,comboT:0,best:0,kills:0,shots:0,hits:0,deaths:0,dmgTaken:0,s:0,sMax:0,objective:"",cp:null,feed:[],radio:[],trig:[],D:Ud.normal,over:null,near:0,expo:0,nearScore:0,topV:0,minAgl:999},M={pos:Ee(),quat:new pn,fwd:Ee(1,0,0),up:Ee(0,1,0),right:Ee(0,0,1),vel:Ee(),v:260,p:0,q:0,r:0,hp:100,boost:100,ab:0,aim:Ee(1,0,0),kb:0,hold:null,dead:0,gun:0,heat:0,jam:!1,gunT:0,msl:6,mslT:0,side:1,bomb:2,bombT:0,flare:3,flareT:0,flareOn:0,hitT:9,inv:0,scrape:0},Ae={pitch:0,roll:0,yaw:0,boost:!1,brake:!1,gun:!1,msl:!1,bomb:!1,flare:!1,next:!1,mouse:!1},nn=[],si=[],Wi=[],Da=[],Vs=[],Pe=Ee(),ut=Ee(),Pt=Ee(),gi=Ee(),hc=new pn,dc=new bt,dM=n=>n&&!n.dead,Fd=(n,e,t)=>(Pt.crossVectors(n,e).normalize(),gi.crossVectors(Pt,n).normalize(),dc.makeBasis(n,gi,Pt),t.setFromRotationMatrix(dc)),fc=(n,e,t)=>{let i=e.x-n.x,s=e.y-n.y,r=e.z-n.z,a=i*i+s*s+r*r||1,o=oe(((t.x-n.x)*i+(t.y-n.y)*s+(t.z-n.z)*r)/a);return Math.hypot(n.x+i*o-t.x,n.y+s*o-t.y,n.z+r*o-t.z)},pc=(n,e,t)=>{let i=oe(n.dot(e),-1,1),s=Math.acos(i);return s<1e-4?n:s<=t?n.copy(e):(gi.crossVectors(n,e),gi.lengthSq()<1e-8&&gi.set(0,1,0),gi.normalize(),n.applyAxisAngle(gi,t).normalize())},un=(n,e,t)=>{E.mode!=="menu"&&(e=rt(e),tn.on&&(e=e.replace(/\([GX]\)/,"")),E.radio.push({who:rt(n),foe:n==="붉은 늑대",txt:e,dur:t||2.2+e.length*et.pace,t:0}),E.radio.length>4&&E.radio.splice(1,E.radio.length-4))},Ks=(n,e=0,t="#fff")=>{E.feed.unshift({txt:rt(n),pts:e,col:t,t:0}),E.feed.length>6&&E.feed.pop()};function $s(n,e,t=!0,i){if(E.over)return;t&&(E.combo=Math.min(10,E.combo+1),E.comboT=7,E.best=Math.max(E.best,E.combo));let s=t?1+(E.combo-1)*.25:1,r=Math.round(n*s*E.D.mult/10)*10;E.score+=r,Ks(rt(e)+(t&&E.combo>1?`  ×${s.toFixed(2).replace(/0$/,"")}`:""),r,i)}var Gs=0,Cr=n=>{Gs=Math.min(1,Gs+n)};function Ro(n,e){let t=Xt(n),i=Xt(n+60);M.fwd.set(i.x-t.x,0,i.z-t.z).normalize(),M.pos.set(t.x,e??Math.max(70,At(t.x,t.z)+60),t.z),Fd(M.fwd,qs,M.quat),M.v=260,M.vel.copy(M.fwd).multiplyScalar(M.v),M.p=M.q=M.r=0,M.guide=E.mode!=="survive"&&E.mode!=="menu",M.gm=0,M.g0=performance.now(),M.aim.copy(M.fwd),M.hp=100,M.boost=Math.max(M.boost,60),M.dead=0,M.heat=0,M.jam=!1,M.hold=null,M.inv=2.5,M.msl=6,M.bomb=2,M.flare=3,E.s=n,Ge.init=!1,$e.visible=!0,M0(),E.expo=0,Tn=null,Dn=0;for(let s of si)s.friendly||(s.life=0)}function fM(n){let e=hc.copy(M.quat).invert(),t=Pe.copy(M.aim).applyQuaternion(e),i=Math.atan2(-M.right.y,M.up.y),s=_e(.72,.46,zt(200,400,M.v))*(Ae.brake?1.15:1)*E.D.turn,r=0,a=0,o=0,l=Math.abs(Ae.pitch)+Math.abs(Ae.roll)+Math.abs(Ae.yaw)>.04;l?M.kb=.35:M.kb-=n;let c=Math.abs(M.fwd.y)>.86;if(l||!Ae.mouse){let f=Ae.roll*82*Bt-i;f=Math.atan2(Math.sin(f),Math.cos(f)),Math.abs(Ae.roll)<.04&&(c||Ae.pitch>.3&&Math.abs(M.fwd.y)>.5)&&(f=0),r=oe(f*5,-4.2,4.2),a=Ae.pitch*s;let d=Math.abs(Ae.roll)*Math.abs(Math.sin(i));if(Math.sign(Ae.roll)===Math.sign(i)&&(a+=d*s*.72*(1-Math.max(0,Ae.pitch)*.4)),a=oe(a,-s*.7,s*1.1),o=-Ae.yaw*.32,Math.abs(Ae.pitch)<.05&&!c){M.hold??=oe(M.fwd.y,-.6,.6);let g=oe((M.hold-M.fwd.y)*3,-.5,.5);a+=g*Math.cos(i),o+=g*Math.sin(i),Math.abs(Ae.roll)<.05&&(M.hold=Rt(M.hold,0,.5,n))}else M.hold=null;M.aim.copy(M.fwd)}else{M.hold=null;let h=Math.acos(oe(t.x,-1,1)),f;if(c||h>1)f=Math.atan2(t.z,t.y)*zt(.03,.2,h);else{let d=Math.atan2(M.aim.z,M.aim.x)-Math.atan2(M.fwd.z,M.fwd.x),g=Math.atan2(Math.sin(d),Math.cos(d));f=oe(g*5.2,-84*Bt,84*Bt)-i,f=Math.atan2(Math.sin(f),Math.cos(f))}r=oe(f*5.5,-4.4,4.4),a=oe(Math.atan2(t.y,Math.max(t.x,.05))*5.2,-s*.75,s*1.1),o=oe(-Math.atan2(t.z,Math.max(t.x,.05))*1.6,-.3,.3)}let u=E.D.assist*(tn.on?1.6:1);if(u>0&&!M.dead)for(let h of[.45,.9,1.4]){ut.copy(M.pos).addScaledVector(M.vel,h);let f=ut.y-Math.max(0,ii(ut.x,ut.z));if(f<E.D.clr){Ir(ut.x,ut.z,Pt),Pt.y=Math.max(Pt.y,.25);let d=gi.crossVectors(M.fwd,Pt).multiplyScalar(u*oe((E.D.clr-f)/40,.1,1)*(1.15-h*.45)).applyQuaternion(hc.copy(M.quat).invert());a+=d.z*1.2,o+=d.y*.6,Ae.mouse&&!l&&M.aim.addScaledVector(Pt,.35*u*n).normalize();break}}M.p=Rt(M.p,r,9,n),M.q=Rt(M.q,a,7,n),M.r=Rt(M.r,o,6,n)}function pM(){if(Ae.roll||Ae.pitch||E.over||E.mode==="menu"){M.guide=!1;return}let n=Xt(E.s+260);Ae.mouse=!0,M.aim.set(n.x-M.pos.x,Math.max(75,At(n.x,n.z)+55)-M.pos.y,n.z-M.pos.z).normalize()}var ps=new pn,ec=Ee();function mM(n){if(M.dead)return;ec.copy(M.pos),M.guide&&pM(),fM(n),ps.setFromAxisAngle(_c,M.p*n),M.quat.multiply(ps),ps.setFromAxisAngle(t0,M.q*n),M.quat.multiply(ps),ps.setFromAxisAngle(qs,M.r*n),M.quat.multiply(ps).normalize(),M.fwd.set(1,0,0).applyQuaternion(M.quat),M.up.set(0,1,0).applyQuaternion(M.quat),M.right.set(0,0,1).applyQuaternion(M.quat);let e=Ae.boost&&M.boost>0&&!M.lockout;M.boost<=0&&(M.lockout=!0),(M.boost>18||!Ae.boost)&&(M.lockout=!1),M.ab=Rt(M.ab,e?1:0,e?7:4,n),e&&!M.wasBo&&(_n.play("ab_ignite",{gain:.55}),Cr(.18)),M.wasBo=e;let t=(e?395:Ae.brake?165:262)-M.fwd.y*55-Math.abs(M.q)*34;M.v=Rt(M.v,t,e?1.15:Ae.brake?1.3:.75,n),M.boost=oe(M.boost+(e?-15:3.5*E.D.fill+24*E.near)*n,0,100),Pe.copy(M.vel).normalize().lerp(M.fwd,1-Math.exp(-6.5*n)).normalize(),M.vel.copy(Pe).multiplyScalar(M.v),M.pos.addScaledVector(M.vel,n);let i=M.pos.y-At(M.pos.x,M.pos.z),s=99;for(let a of[-1,1])for(let o of[16,30,46])if(ut.copy(M.pos).addScaledVector(M.right,a*o),ut.y=M.pos.y+M.right.y*a*o,ii(ut.x,ut.z)>ut.y){s=Math.min(s,o);break}let r=Math.max(zt(34,9,i),s<99?zt(60,14,s):0)*zt(170,240,M.v);E.near=Rt(E.near,r,6,n),M.agl=i,E.near>.35&&E.mode!=="menu"&&(E.nearScore+=n*E.near*(M.v/260),E.nearScore>3&&(E.nearScore=0,$s(100,"초저공 비행",!1,"#ffd27a"),E.combo&&(E.comboT=Math.max(E.comboT,5)))),E.topV=Math.max(E.topV,M.v),E.minAgl=Math.min(E.minAgl,i),gM(n),M.inv-=n,M.hitT+=n,M.hitT>7&&M.hp<60&&(M.hp=Math.min(60,M.hp+5*n))}function mc(n,e){M.dead||M.inv>0||E.over||E.mode==="menu"||(n*=e==="rock"?Math.max(.6,E.D.dmg):E.D.dmg,M.hp-=n,E.dmgTaken+=n,M.hitT=0,ht.dmgT=Math.min(1,(ht.dmgT||0)+.25+n*.012),Cr(.2+n*.012),mt.hit(),M.hp<=0?vd(e):M.hp<30&&mt.say("Warning. Damage critical",12))}function vd(n){M.dead||(M.dead=1e-4,M.why=n,$e.visible=!1,E.combo=0,Fa(M.pos,2.2,{v:Pe.copy(M.vel).multiplyScalar(n==="rock"?-.1:.5),ground:n==="rock"}),Ao(Pe.set(M.pos.x,Math.min(M.pos.y,At(M.pos.x,M.pos.z)+1),M.pos.z),3,20),Cr(1),_n.play("crash",{gain:.9}),mt.lock(0),mt.gun(0),E.mode!=="menu"&&(E.deaths++,Ks(n==="rock"?"지형 충돌":"격추당함",0,"#ff6b5a")))}function gM(n){if(S0(M.pos))return vd("rock");let e=0;Pt.set(0,0,0);for(let[r,a,o]of[[8,0,0],[-3,6.4,-.4],[-3,-6.4,-.4],[-8,0,-.6],[0,0,-1.4]]){Pe.copy(M.pos).addScaledVector(M.fwd,r).addScaledVector(M.right,a).addScaledVector(M.up,o);let l=At(Pe.x,Pe.z),c=l-Pe.y;if(c>0){l<=.01?ut.set(0,1,0):Ir(Pe.x,Pe.z,ut);let u=c*Math.max(.2,ut.y);u>e&&(e=u,Pt.copy(ut))}}if(M.scrape-=n,e<=0)return;let t=-M.vel.dot(Pt),i=E.D.crash;if(t>i||e>14)return vd("rock");M.pos.addScaledVector(Pt,e+.6),Pe.copy(M.vel).addScaledVector(Pt,Math.max(0,t)*1.25).normalize(),M.vel.copy(Pe).multiplyScalar(M.v);let s=ut.copy(M.fwd).lerp(Pe,.65).addScaledVector(Pt,.1).normalize();Fd(s,M.up,M.quat),M.fwd.copy(s),M.aim.lerp(s,.6).normalize(),M.v*=.94;for(let r=0;r<14;r++)ri.spark(M.pos,ut.copy(M.vel).multiplyScalar(Y(.3,.8)).add(gi.set(Y(-25,25),Y(0,30),Y(-25,25))),Y(.3,.8),.1);for(let r=0;r<5;r++)hn.add(M.pos.x,M.pos.y,M.pos.z,M.vel.x*.3+Y(-9,9),Y(2,12),M.vel.z*.3+Y(-9,9),Y(.8,1.8),1.5,Y(6,11),.42,.27,.18,.6,0,1.6);M.scrape<=0&&(M.scrape=.35,mc(10+t*.32,"rock"))}var Tc=1150;function w0(n,e,t,i,s,r=1.5,a){Wi.length>420&&Wi.shift(),Wi.push({x:n.x,y:n.y,z:n.z,vx:e.x*t,vy:e.y*t,vz:e.z*t,t:0,life:r,friendly:i,dmg:s,col:a||(i?[9,5.2,1.6]:[9,1.7,.7]),w:i?.13:.17})}var Ac=(n,e,t,i)=>{let s=n.pos.distanceTo(e)/t;return i.copy(n.pos).addScaledVector(n.vel,s)};function T0(n,e,t){let i=null,s=.052*E.D.magnet*(tn.on?1.7:1);for(let r of nn){if(r.dead||r.noAim)continue;Ac(r,n,Tc+M.v,Pt).sub(n);let a=Pt.length();if(a>e)continue;let o=Math.acos(oe(Pt.dot(M.fwd)/a,-1,1));o<s&&(s=o,i=r,t.copy(Pt).divideScalar(a))}return i}var xd=Ee(),vM=Ee();function xM(n){if(!E.D.auto||M.dead||E.over||E.mode==="menu"){M.auto=null;return}if(M.heat>.85?M.rest=!0:M.heat<.4&&(M.rest=!1),M.autoT=(M.autoT||0)-n,M.autoT<=0){M.autoT=.1;let e=T0(M.pos,1400,xd);M.auto=e&&Dr(M.pos,vM.set(e.pos.x,e.pos.y+e.cy+3,e.pos.z),1)?e:null}(M.rest||M.auto?.dead)&&(M.auto=null)}function yM(n){xM(n);let e=Ae.gun||!!M.auto;M.gunT-=n,M.heat=Math.max(0,M.heat-(e&&!M.jam?0:.42)*n),M.jam&&M.heat<.25&&(M.jam=!1);let t=e&&!M.dead&&!M.jam&&!E.over;if(mt.gun(t?1:0),M.gun=Rt(M.gun,t?1:0,25,n),t){for(M.heat+=.2*n,M.heat>=1&&(M.jam=!0,mt.beep(220,.25,.1));M.gunT<=0;){M.gunT+=.026;let s=Pe.copy(M.pos).addScaledVector(M.fwd,8.5).addScaledVector(M.up,.6),r=ut.copy(M.fwd);T0(s,1900,xd)&&r.lerp(xd,E.D.pull).normalize(),r.x+=Y(-1,1)*.0035,r.y+=Y(-1,1)*.0035,r.z+=Y(-1,1)*.0035,w0(s,r,Tc+M.v,!0,5.5),E.shots++,Cr(.012),Math.random()<.3&&hn.add(s.x,s.y,s.z,M.vel.x*.9,M.vel.y*.9+2,M.vel.z*.9,.25,.4,1.6,.5,.48,.45,.35,.5,.5)}_M=1}else M.gunT=Math.max(M.gunT,0);for(let s=Wi.length-1;s>=0;s--){let r=Wi[s];r.t+=n,Pe.set(r.x,r.y,r.z),r.x+=r.vx*n,r.y+=r.vy*n,r.z+=r.vz*n,ut.set(r.x,r.y,r.z);let a=r.t>r.life;if(r.friendly)for(let l of nn){if(l.dead)continue;let c=l.r*(l.air?1.15:1.2);if(!(Math.abs(l.pos.x-r.x)>60+c||Math.abs(l.pos.z-r.z)>60+c)&&(Pt.copy(l.pos),Pt.y+=l.cy,fc(Pe,ut,Pt)<c)){a=!0,E.hits++,E.hitMark=1,gc(l,r.dmg,"gun");for(let u=0;u<3;u++)ri.spark(Pt.set(r.x,r.y,r.z).lerp(l.pos,.6),gi.set(Y(-30,30),Y(0,35),Y(-30,30)).add(l.vel),Y(.2,.5),.08);break}}else if(!M.dead){let l=fc(Pe,ut,M.pos);l<5.5?(a=!0,mc(r.dmg,"gun")):l<26&&!r.w1&&(r.w1=!0,mt.whoosh(.22*(1-l/30),.12,5200,1600,Y(-.8,.8)))}if(!a&&r.y<At(r.x,r.z)&&(a=!0,aM(Pe.set(r.x-r.vx*n,r.y-r.vy*n,r.z-r.vz*n),ut)),a){Wi[s]=Wi[Wi.length-1],Wi.pop();continue}let o=.018;r.t>.012&&ri.line(r.x-r.vx*o,r.y-r.vy*o,r.z-r.vz*o,r.x,r.y,r.z,r.w,...r.col)}EM(n);let i=n*E.D.reload;if(M.mslT+=i,M.mslGap=(M.mslGap||0)-n,E.D.freeMsl&&(M.msl=6),M.msl<6&&M.mslT>3.6&&(M.msl++,M.mslT=0,mt.beep(660,.04,.03)),M.msl>=6&&(M.mslT=0),M.bombT+=i,M.bomb<2&&M.bombT>11&&(M.bomb++,M.bombT=0),M.bomb>=2&&(M.bombT=0),M.flareT+=i,M.flare<3&&M.flareT>9&&(M.flare++,M.flareT=0),M.flare>=3&&(M.flareT=0),M.flareOn-=n,E.D.autoFlare&&M.flare>0&&M.flareOn<=0&&si.some(s=>!s.friendly&&!s.lost&&s.pos.distanceTo(M.pos)<750)&&(Ae.flare=!0),!M.dead&&!E.over){if(Ae.msl&&M.msl>0&&M.mslGap<=0){let s=Pe.copy(M.pos).addScaledVector(M.right,4.4*M.side).addScaledVector(M.up,-.9);kd(s,M.fwd,!0,Dn>=1&&dM(Tn)?Tn:null,M.v),M.side*=-1,M.mslGap=.18,E.D.freeMsl||M.msl--,M.mslT=0,Cr(.12),mt.whoosh(.7,1.5)}if(Ae.bomb&&M.bomb>0){M.bomb--,M.bombT=0;let s=Wn.bomb();gt.add(s),Da.push({m:s,pos:M.pos.clone().addScaledVector(M.up,-2),vel:M.vel.clone(),aim:A0(Ee()),t:0}),_n.play("bomb_release",{gain:.8}),_n.play("bomb_fall",{gain:.35,delay:.4})}if(Ae.flare&&M.flare>0){M.flare--,M.flareT=0,M.flareOn=2.2;for(let s=0;s<10;s++)Vs.push({p:M.pos.clone(),t:-(s>>1)*.085,leg:s>>1,side:s%2?1:-1,on:!1});mt.whoosh(.4,.7,4e3,900)}}Ae.msl=Ae.bomb=Ae.flare=!1,MM(n);for(let s=Da.length-1;s>=0;s--){let r=Da[s];if(r.t+=n,r.vel.y-=9.81*1.7*n,r.t>.5){Pe.subVectors(r.aim,r.pos);let o=Math.max(.3,Pe.length()/Math.max(120,r.vel.length()));Pe.divideScalar(o),r.vel.x=Rt(r.vel.x,Pe.x,1.3,n),r.vel.z=Rt(r.vel.z,Pe.z,1.3,n)}r.pos.addScaledVector(r.vel,n),r.m.position.copy(r.pos),r.m.quaternion.setFromUnitVectors(_c,Pe.copy(r.vel).normalize());let a=At(r.pos.x,r.pos.z);if(r.pos.y<a+1||nn.some(o=>!o.dead&&o.type==="bunker"&&Math.hypot(o.pos.x-r.pos.x,o.pos.z-r.pos.z)<30&&r.pos.y<a+17)){gt.remove(r.m),Da.splice(s,1),r.pos.y=a+1,Fa(r.pos,4.6,{ground:!0}),Ao(r.pos,4,12),mt.boom(r.pos,1.4),Cr(oe(420/r.pos.distanceTo(M.pos),0,.7));let o=0;for(let l of[...nn])if(!l.dead){let c=l.pos.distanceTo(r.pos);c<105&&(gc(l,420*(1-c/150),"bomb"),l.dead&&o++)}o>1&&$s(200*o,rt("폭탄 한 발에 {0}개 파괴",o),!1,"#ffd27a"),!M.dead&&r.pos.distanceTo(M.pos)<50&&mc(35,"blast")}}}var _M=0;function MM(n){Ia.begin();for(let e=Vs.length-1;e>=0;e--){let t=Vs[e];if(t.t+=n,t.t<0)continue;if(!t.on){if(M.dead){Vs.splice(e,1);continue}let s=t.leg/4;t.on=!0,t.e=t.em=0,t.life=2.5,t.p.copy(M.pos).addScaledVector(M.fwd,-2).addScaledVector(M.up,-1.7).addScaledVector(M.right,t.side*1.3),t.b=M.vel.clone(),t.r=Ee().addScaledVector(M.fwd,30).addScaledVector(M.right,t.side*_e(37,6,s)).addScaledVector(M.up,_e(15,-13,s)),t.side>0&&(t.leg%3===0&&Nd(t.p,12,[9,6.5,4]),mt.whoosh(.16,.16,5200,1500))}if(t.b.multiplyScalar(Math.exp(-(t.ember?.5:.1)*n)),t.r.multiplyScalar(Math.exp(-.6*n)),t.r.y-=(t.ember?16:23)*n,t.p.addScaledVector(t.b,n).addScaledVector(t.r,n),t.t>t.life||t.p.y<At(t.p.x,t.p.z)){Vs.splice(e,1);continue}let i=1-t.t/t.life;if(t.ember){Ia.add(t.p,.8,.5*i);continue}Ia.add(t.p,3.4*Y(.88,1.12),Math.min(1,i*4)*Y(.75,1.1)),t.e-=n,t.e<=0&&(t.e=xs?.035:.022,hn.add(t.p.x-t.b.x*n,t.p.y-t.b.y*n,t.p.z-t.b.z*n,t.b.x+t.r.x*.2,t.b.y+t.r.y*.2,t.b.z+t.r.z*.2,Y(1.5,1.9),.4,Y(.75,1.05),.8,.78,.76,.75,.6,.12,0,.12)),t.em-=n,t.em<=0&&(t.em=xs?.12:.06,Vs.push({p:t.p.clone(),b:t.b.clone(),r:Ee(t.r.x*.6+Y(-5,5),t.r.y*.6+Y(-5,5),t.r.z*.6+Y(-5,5)),t:0,life:Y(.3,.7),on:!0,ember:!0}))}Ia.end()}function A0(n){let e=Pt.copy(M.pos),t=gi.copy(M.vel);for(let r=0;r<160;r++){t.y-=9.81*1.7*.08,e.addScaledVector(t,.08);let a=At(e.x,e.z);if(e.y<a){e.y=a;break}}let i=null,s=90;for(let r of nn)if(!r.dead&&!r.air){let a=Math.hypot(r.pos.x-e.x,r.pos.z-e.z);a<s&&(s=a,i=r)}return n.copy(i?i.pos:e)}var Tn=null,Dn=0,bM=n=>{Pe.copy(n.pos),Pe.y+=n.cy,Pe.sub(M.pos);let e=Pe.length();if(e>4200||e<60)return 9;ut.copy(M.fwd),Ae.mouse&&M.kb<=0&&ut.lerp(M.aim,.5).normalize();let t=Math.acos(oe(Pe.dot(ut)/e,-1,1));return t>.42?9:t+e/16e3};function EM(n){if(M.dead||E.over){Tn=null,Dn=0,mt.lock(0);return}if(M.lkT=(M.lkT||0)-n,M.lkT<=0||Ae.next){M.lkT=.12,gi.copy(M.pos);let e=nn.filter(i=>!i.dead&&!i.noLock).map(i=>[i,bM(i)]).filter(i=>i[1]<9).sort((i,s)=>i[1]-s[1]).filter(([i],s)=>s<6&&Dr(Ee().copy(M.pos),Ee(i.pos.x,i.pos.y+i.cy+3,i.pos.z),1)),t=e.findIndex(i=>i[0]===Tn);Ae.next&&e.length?(Tn=e[(t+1)%e.length][0],Dn=0):t<0?(Tn=e[0]?.[0]||null,Dn=0):e[0][1]<e[t][1]-.13&&(Tn=e[0][0],Dn=0),Ae.next=!1}Tn&&(Dn=Math.min(1,Dn+n/.55)),mt.lock(!Tn||E.mode==="race"?0:Dn>=1?2:1),Dn>=1&&!M.wasLock?M.wasLock=!0:Dn<1&&(M.wasLock=!1)}var Bd=[];function kd(n,e,t,i,s,r={}){let a=Bd.pop()||Wn.missile();a.visible=!0,gt.add(a);let o={m:a,pos:n.clone(),dir:e.clone().normalize(),v:Math.max(r.v0??s+40,60),vmax:r.vmax??(t?860:560),turn:r.turn??(t?2.6:1.12),friendly:t,target:i,life:r.life??(t?7:11),t:0,trail:zd({life:t?2.2:3.6,w0:.5,w1:t?3:4.4,a:.85}),vel:Ee(),boost:r.boost||0,from:r.from};return si.push(o),Nd(o.pos,7,[10,6,3]),o}function SM(n){for(let t=si.length-1;t>=0;t--){let i=si[t];i.t+=n,i.life-=n,i.v=Math.min(i.vmax,i.v+(i.friendly?620:380)*n);let s=i.friendly?i.target:M;ec.copy(i.pos);let r=i.life<=0;if(i.friendly&&i.target?.dead&&(i.target=null),!i.friendly&&M.dead&&(i.lost=!0),!i.friendly&&!i.lost&&M.flareOn>0&&i.pos.distanceTo(M.pos)<1500&&(!i.rolled||M.flareOn>i.rolled)&&(i.rolled=M.flareOn+.1,Math.random()<.86)){i.lost=!0;let a=Vs.find(o=>o.on);i.decoy=a?a.p.clone():null,i.life=Math.min(i.life,1.6),$s(60,"미사일 기만",!1,"#9fe3ff")}if(s&&!i.lost&&i.t>(i.friendly?.18:.35)){let a=i.friendly?s.cy:0;Pe.copy(s.pos),Pe.y+=a;let o=Pe.distanceTo(i.pos);if(Pe.addScaledVector(s.vel,Math.min(o/i.v,2.2)).sub(i.pos).normalize(),!i.friendly&&o>300){let l=At(i.pos.x+i.dir.x*140,i.pos.z+i.dir.z*140);i.pos.y+i.dir.y*140<l+18&&(Pe.y+=.55),Pe.normalize()}if(i.friendly&&s.air===!1&&o>450){let l=At(i.pos.x+i.dir.x*160,i.pos.z+i.dir.z*160);i.pos.y+i.dir.y*160<l+12&&(Pe.y+=.5),Pe.normalize()}pc(i.dir,Pe,i.turn*n*(i.boost>0?.5:1)),i.dir.dot(ut.copy(s.pos).sub(i.pos).normalize())<-.1&&i.t>1&&(i.lost=!0,i.life=Math.min(i.life,1.1),i.friendly||$s(80,"미사일 회피",!1,"#9fe3ff"))}else i.decoy&&(Pe.subVectors(i.decoy,i.pos).normalize(),pc(i.dir,Pe,1.6*n));if(i.vel.copy(i.dir).multiplyScalar(i.v),i.pos.addScaledVector(i.vel,n),i.m.position.copy(i.pos),i.m.quaternion.setFromUnitVectors(_c,i.dir),i.m.userData.glow.scale.setScalar(Y(1.9,2.9)),i.trail.push(Pe.copy(i.pos).addScaledVector(i.dir,-2),E.time),i.friendly){for(let a of nn)if(!a.dead&&(Pt.copy(a.pos),Pt.y+=a.cy,fc(ec,i.pos,Pt)<a.r+5)){r=!0,gc(a,100,"msl");break}}else!M.dead&&!i.lost&&fc(ec,i.pos,M.pos)<11&&(r=!0,mc(40,"msl"));!r&&(i.pos.y<At(i.pos.x,i.pos.z)||S0(i.pos))&&(r=!0,!i.friendly&&!i.lost&&$s(80,"지형으로 미사일 회피",!1,"#9fe3ff")),r&&(Fa(i.pos,.75,{ground:i.pos.y<At(i.pos.x,i.pos.z)+6}),mt.boom(i.pos,.6),i.trail.stop(),gt.remove(i.m),Bd.push(i.m),si.splice(t,1))}let e=1e9;for(let t of si)!t.friendly&&!t.lost&&(e=Math.min(e,t.pos.distanceTo(M.pos)));E.threat=e<1e8&&!M.dead?e:0,E.beepT=(E.beepT||0)-n,E.threat&&E.beepT<=0&&(E.beepT=oe(e/3800,.07,.5),mt.beep(e<700?1750:1250,.05,.1),e<3e3&&mt.say("Missile. Missile",6))}var wM={truck:{name:"보급 트럭",hp:20,r:6,cy:2,pts:100,S:1},aaa:{name:"대공포",hp:45,r:7,cy:2.5,pts:200,S:1.1},sam:{name:"지대공 미사일",hp:55,r:9,cy:3.5,pts:300,S:1.5},radar:{name:"레이더",hp:60,r:9,cy:6,pts:300,S:1.4},tank:{name:"연료 탱크",hp:40,r:10,cy:4,pts:150,S:2.7},boat:{name:"초계정",hp:45,r:9,cy:2,pts:200,S:1.3},bunker:{name:"지휘 벙커",hp:560,r:36,cy:10,pts:3e3,S:6},heli:{name:"공격 헬기",hp:70,r:9,cy:0,pts:350,air:!0,S:1.5},fighter:{name:"적 전투기",hp:90,r:11,cy:0,pts:500,air:!0,S:1.8},ace:{name:"붉은 늑대",hp:420,r:11,cy:0,pts:2500,air:!0,S:2.4}};function vi(n,e,t={}){let i=wM[n],s=Wn[n==="ace"?"fighter":n](n==="ace");s.position.copy(e),s.traverse(a=>{a.isMesh&&(a.receiveShadow=!1)}),gt.add(s);let r={type:n,...i,air:!!i.air,hp:i.hp,max:i.hp,g:s,pos:e.clone(),vel:Ee(),dir:Ee(1,0,0),up:Ee(0,1,0),v:0,dead:!1,t:Y(0,3),cool:Y(.8,2.5),...t};return!r.air&&t.h!==void 0&&(s.rotation.y=-t.h),nn.push(r),r}function TM(n,e,t,i={}){let s=Xt(n),r=-Math.sin(s.h)*e,a=Math.cos(s.h)*e;for(let o=0;o<60;o++){let l=Math.max(0,t+(o&1?1:-1)*Math.ceil(o/2)*6),c=s.x+r*l,u=s.z+a*l,h=ii(c,u);if(h>(i.lo??2.2)&&h<(i.hi??60)&&Ir(c,u,Pe).y>(i.flat??.955))return Ee(c,h,u)}return null}function AM(n,e){let t=Xt(n),i=-Math.sin(t.h)*e,s=Math.cos(t.h)*e;for(let r=t.w+150;r<t.w+1500;r+=20){let a=t.x+i*r,o=t.z+s*r,l=ii(a,o);if(l>330&&Ir(a,o,Pe).y>.96&&Ir(a+15,o,Pe).y>.95)return Ee(a,l,o)}return null}function RM(n,e,t,i,s){let r=TM(e,t,i,s);return r&&vi(n,r,{h:Xt(e).h+(s?.rot||0),s:e,...s?.e})}function CM(n,e,t){let i=AM(e,t);return i&&vi(n,i,{h:Y(6.28),s:e,rim:!0})}function PM(n,e,t={}){let i=Xt(n),s=Xt(n+60),r=vi(t.type||"fighter",Ee(i.x+Y(-30,30),e,i.z+Y(-30,30)),{ai:"chase",v:270,s:n,cool:Y(2,4),mcool:Y(5,9),jt:Y(6),...t});return r.dir.set(s.x-i.x,0,s.z-i.z).normalize(),t.back&&r.dir.negate(),r.trail=null,r}function gc(n,e,t){if(n.dead||(n.type==="bunker"&&(e*=t==="gun"?.12:t==="msl"?.8:1),n.hp-=e,n.hitT=.12,n.air&&n.hp<n.max*.55&&Math.random()<.6&&hn.add(n.pos.x,n.pos.y,n.pos.z,n.vel.x*.4,n.vel.y*.4,n.vel.z*.4,Y(1,2),1.2,5,.08,.075,.07,.7,.5,.8),n.hp>0))return;n.dead=!0,E.kills++,E.killMark=1;let i=Pe.copy(n.pos);i.y+=n.air?0:1;let s=i.clone();if(Fa(s,n.S,{ground:!n.air,v:n.vel}),mt.boom(s,n.S>2?1.25:.85),mt.kill(),Cr(oe(170*n.S/s.distanceTo(M.pos),0,.5)),$s(n.pts,rt("{0} 파괴",rt(n.name)),!0,"#fff"),n.air||Ao(s,Math.min(5,1.4*n.S+.6),26),n.type==="fighter"||n.type==="heli"||n.type==="ace"?(n.fall=0,n.spin=Y(-5,5),n.ftrail=zd({life:3,w0:1.2,w1:7,a:.9,c:[.16,.145,.135]})):gt.remove(n.g),n.type==="tank")for(let r of nn)!r.dead&&r!==n&&r.pos.distanceTo(n.pos)<46&&setTimeout(()=>!E.paused&&gc(r,90,"chain"),Y(180,520));n.onDead?.(n)}function yd(n){let e=nn[n];gt.remove(e.g),e.trail?.stop(),e.ftrail?.stop(),nn.splice(n,1)}function R0(){for(;nn.length;)yd(0);for(;si.length;){let n=si.pop();n.trail.stop(),gt.remove(n.m),Bd.push(n.m)}for(Wi.length=0;Da.length;)gt.remove(Da.pop().m);Vs.length=0,Ia.begin(),Ia.end(),Zs.length=0,hn.clear(),ri.clear(),So.forEach(n=>{n.P.length=0,n.live=n.busy=!1,n.mesh.visible=!1})}function _d(n,e,t,i,s){Ac({pos:M.pos,vel:M.vel},e,t,ut).sub(e).normalize();let r=i*E.D.aim;ut.x+=Y(-1,1)*r,ut.y+=Y(-1,1)*r,ut.z+=Y(-1,1)*r,w0(e,ut.normalize(),t,!1,s,1.9)}function IM(n){let e=De.position;for(let t=nn.length-1;t>=0;t--){let i=nn[t];if(i.t+=n,i.hitT=(i.hitT||0)-n,i.dead){if(i.fall===void 0){nn.splice(t,1);continue}i.fall+=n,i.vel.y-=22*n,i.vel.multiplyScalar(Math.exp(-.12*n)),i.pos.addScaledVector(i.vel,n),i.g.position.copy(i.pos),i.g.rotateX(i.spin*n),i.g.rotateZ(-.8*n),i.ftrail.push(i.pos,E.time),Math.random()<n*45&&hn.add(i.pos.x,i.pos.y,i.pos.z,i.vel.x*.7,i.vel.y*.7,i.vel.z*.7,Y(.3,.7),2,3.5,.1,.09,.08,.9,1.1,.5),(i.pos.y<At(i.pos.x,i.pos.z)||i.fall>7)&&(Fa(i.pos,2,{ground:!0,v:i.vel}),mt.boom(i.pos,.9),Ao(Pe.set(i.pos.x,At(i.pos.x,i.pos.z),i.pos.z),3,18),yd(t));continue}let s=i.pos.distanceTo(M.pos),r=!M.dead&&!E.over&&E.mode!=="menu";if(i.d=s,i.g.visible=s<9e3,i.type==="radar"&&(i.g.userData.dish.rotation.y+=n*1.5),i.path){i.s+=i.spd*n;let a=Xt(i.s),o=i.latf?i.latf(i.s):0,l=a.x-Math.sin(a.h)*o,c=a.z+Math.cos(a.h)*o;i.vel.set((l-i.pos.x)/n,0,(c-i.pos.z)/n),i.vel.length()>60&&i.vel.setLength(i.spd),i.pos.set(l,At(l,c),c),i.g.position.copy(i.pos),i.g.rotation.y=-Math.atan2(i.vel.z,i.vel.x)}if((i.type==="aaa"||i.type==="boat")&&s<2100&&r){let a=i.g.userData;if(Pe.copy(i.pos),Pe.y+=4,a.turret){let o=Math.atan2(-(M.pos.z-i.pos.z),M.pos.x-i.pos.x)-i.g.rotation.y;a.turret.rotation.y=o,a.barrel.rotation.z=Math.asin(oe((M.pos.y-i.pos.y)/s,-.2,.98))}i.cool-=n*E.D.eRate,i.cool<0&&(i.burst>0?(i.bt=(i.bt||0)-n,i.bt<=0&&(i.bt=.075,i.burst--,_d(i,Pe,880,.026,5),s<700&&i.burst%3===0&&mt.whoosh(.12,.09,1500,400))):(i.cool=Y(1,2.3),i.burst=s<1700&&Dr(Ee().copy(Pe),M.pos,2)?14:0,i.burst&&(i.cool=-.01),i.fired&&i.burst?(i.fired=!1,i.burst=0,i.cool=Y(1.1,2)):i.fired=!0))}if(i.type==="sam"){let a=i.g.userData;a.turret.rotation.y=Rt(a.turret.rotation.y,Math.atan2(-(M.pos.z-i.pos.z),M.pos.x-i.pos.x)-i.g.rotation.y,2,n),i.cool-=n*E.D.eRate,i.cool<0&&r&&(i.cool=.5,s<3600&&s>350&&si.filter(o=>!o.friendly).length<3&&Dr(Ee(i.pos.x,i.pos.y+7,i.pos.z),M.pos,2)&&(C0(i.pos),i.cool=Y(6,9)))}if(i.type==="heli"){i.g.userData.rotor.rotation.y+=n*30,i.g.userData.tail.rotation.z+=n*40;let a=i.home??=i.pos.clone();Pe.set(Math.sin(i.t*.5+a.x)*22,Math.sin(i.t*.8)*5,Math.cos(i.t*.43)*22).add(a),i.vel.subVectors(Pe,i.pos).multiplyScalar(.9),i.vel.length()>40&&i.vel.setLength(40),i.pos.addScaledVector(i.vel,n);let o=Math.atan2(-(M.pos.z-i.pos.z),M.pos.x-i.pos.x);i.g.position.copy(i.pos),i.yaw=(i.yaw??o)+oe(Math.atan2(Math.sin(o-(i.yaw??o)),Math.cos(o-(i.yaw??o))),-1.4*n,1.4*n),i.g.rotation.set(0,i.yaw,-.08+Math.sin(i.t)*.04,"YXZ"),i.cool-=n*E.D.eRate,s<1500&&r&&i.cool<0&&(i.bt=(i.bt||0)-n,i.bt<0&&(i.bt=.1,i.n=(i.n||0)+1,_d(i,Ee().copy(i.pos),820,.022,4.5),i.n>11&&(i.n=0,i.cool=Y(1.4,2.6))))}(i.type==="fighter"||i.type==="ace")&&DM(i,n,s,r),!i.air&&E.mode==="strike"&&i.s!==void 0&&E.s-i.s>5200&&s>3500&&yd(t)}}var C0=(n,e={})=>{let t=Ee(n.x,n.y+6,n.z);Pe.subVectors(M.pos,t).normalize(),Pe.y=Math.max(Pe.y,.45),kd(t,Pe.normalize(),!1,M,60,{v0:90,...e});for(let i=0;i<10;i++)hn.add(t.x,t.y-3,t.z,Y(-14,14),Y(0,6),Y(-14,14),Y(1.5,3),2,Y(6,10),.6,.52,.45,.7,.2,1.4);mt.whoosh(oe(500/t.distanceTo(M.pos),.05,.6),1.8,1600,200)};function DM(n,e,t,i){let s=_o(n.pos.x,n.pos.z,n.s??-1,900);n.s=s.s;let r=Xt(n.s),a=r.w<300&&n.pos.y<420&&s.d<r.w+260,o=265,l=n.type==="ace",c=Pe.subVectors(M.pos,n.pos),u=E.s-n.s,h=n.goal??=Ee();if(a||n.ai==="canyon"){let y=Xt(n.s+(n.rev?-1:1)*240),m=Math.sin(n.t*.9+n.jt)*Math.min(34,r.w*.35),p=oe(i?M.pos.y+12*Math.sin(n.t*.7+n.jt):90,40,330);h.set(y.x-Math.sin(y.h)*m-n.pos.x,p-n.pos.y,y.z+Math.cos(y.h)*m-n.pos.z),h.y>90&&(h.y=90),h.normalize(),u>0?(t<900&&Dr(Ee().copy(n.pos),M.pos,3)&&h.lerp(ut.copy(M.pos).addScaledVector(M.vel,t/1100).sub(n.pos).normalize(),.75).normalize(),o=M.v+oe((t-430)*.14,-55,85)):o=M.v*(n.rev?.9:.93)+oe((520-t)*.1,-45,45)}else{ut.copy(n.pos).sub(M.pos).normalize();let y=ut.dot(M.fwd)>.93&&t<1300&&n.dir.dot(M.fwd)>-.2;n.evade=(n.evade||0)-e,y&&n.evade<-2.2&&(n.evade=Y(1.6,3),n.ev=Ee(Y(-1,1),Y(-.35,.7),Y(-1,1)).cross(n.dir).normalize()),n.evade>0?h.copy(n.dir).addScaledVector(n.ev,1.3).normalize():t<260&&n.dir.dot(c)>0?h.copy(n.dir).addScaledVector(n.up,.8).normalize():h.copy(M.pos).addScaledVector(M.vel,oe(t/1100,0,1.5)).sub(n.pos).normalize(),o=l?310:268;let m=E.arena;if(m){let p=n.pos.x-m.x,_=n.pos.z-m.z,v=Math.hypot(p,_);v>m.r&&h.add(Pt.set(-p/v,0,-_/v).multiplyScalar(oe((v-m.r)/500,0,2))).normalize(),n.pos.y>760&&(h.y-=.5)}}for(let y of[.7,1.5,2.6]){ut.copy(n.pos).addScaledVector(n.dir,n.v*y);let m=ut.y-At(ut.x,ut.z);if(m<38){Ir(ut.x,ut.z,Pt),h.addScaledVector(Pt,.6+(38-m)/60),h.y+=.7/y,h.normalize();break}}ut.copy(n.dir),pc(n.dir,h,(l?.72:.52)*(a?1.5:1)*e),n.v=Rt(n.v,o,.9,e),n.vel.copy(n.dir).multiplyScalar(n.v),n.pos.addScaledVector(n.vel,e);let f=At(n.pos.x,n.pos.z)+14;n.pos.y<f&&(n.pos.y=Rt(n.pos.y,f+6,9,e)),Pt.subVectors(n.dir,ut).divideScalar(Math.max(e,.001)).multiplyScalar(n.v*.9),Pt.y+=9.81,Pt.normalize(),n.up.lerp(Pt,1-Math.exp(-3.2*e)).normalize(),Fd(n.dir,n.up,n.g.quaternion),n.g.position.copy(n.pos);let d=oe((n.v-240)/90,.25,1);for(let y of n.g.userData.flame)y.scale.set(d*Y(.85,1.1),1,1);if(l&&(n.trail??=zd({life:2.6,w0:.3,w1:1.8,a:.5,c:[1.1,.5,.42]}),n.trail.push(Pe.copy(n.pos).addScaledVector(n.dir,-10),E.time)),!i)return;n.cool-=e*E.D.eRate,n.mcool-=e*E.D.eRate;let g=n.dir.dot(Pe.copy(M.pos).addScaledVector(M.vel,t/1300).sub(n.pos).normalize());n.cool<0&&t<950&&g>.988&&(n.bt=(n.bt||0)-e,n.bt<0&&(n.bt=.06,n.n=(n.n||0)+1,_d(n,Ee().copy(n.pos).addScaledVector(n.dir,11),1150+n.v*.5,.013,5),n.n>(l?24:14)&&(n.n=0,n.cool=Y(1.4,3)))),n.mcool<0&&t>550&&t<2800&&g>.93&&si.filter(y=>!y.friendly).length<2&&Dr(Ee().copy(n.pos),M.pos,2)&&(n.mcool=l?Y(6,9):Y(10,16),kd(Ee().copy(n.pos).addScaledVector(n.up,-2),n.dir,!1,M,n.v,{life:7,vmax:600,turn:1.2}))}var Ge={mode:0,init:!1,q:new pn,dist:17,fov:62,shot:null,shotT:0,look:Ee(),kick:Ee()},P0=["추적","근접 추적","조종석"],An=Ee(),gs=Ee(),yo=Ee(),Pi=new pn,Rc=(n,e,t)=>(dc.lookAt(yo.set(0,0,0),n,e),t.setFromRotationMatrix(dc));function LM(n){An.copy(M.vel).normalize(),Ae.mouse&&M.kb<=0&&An.lerp(M.aim,.38).normalize(),Ae.back&&An.negate();let e=zt(.7,.97,Math.abs(M.fwd.y));gs.copy(qs).lerp(M.up,.26+.74*e).normalize(),Rc(An,gs,Pi),Ge.init||(Ge.q.copy(Pi),Ge.dist=25,Ge.init=!0),Ge.q.slerp(Pi,Ae.back?1:1-Math.exp(-7.5*n));let t=Ge.mode===1;Ge.dist=Rt(Ge.dist,(t?16.5:25)+M.ab*6-(Ae.brake?4:0),3.5,n),An.set(0,0,-1).applyQuaternion(Ge.q),gs.set(0,1,0).applyQuaternion(Ge.q),De.position.copy(M.pos).addScaledVector(An,-Ge.dist).addScaledVector(gs,t?4.2:7.2);let i=At(De.position.x,De.position.z)+2.6;De.position.y<i&&(De.position.y=i),De.quaternion.copy(Ge.q),Ge.fov=Rt(Ge.fov,60+zt(200,400,M.v)*20,4,n)}function zM(n){An.copy(m0).applyQuaternion(M.quat).add(M.pos),De.position.copy(An),Rc(gs.set(1,-.035,0),qs,Pi);let e=yo.copy(M.aim).applyQuaternion(hc.copy(M.quat).invert()),t=Ae.mouse?oe(Math.atan2(e.z,e.x),-.6,.6)*.45:0,i=Ae.mouse?oe(Math.atan2(e.y,e.x),-.3,.6)*.4:0;Ge.hy=Rt(Ge.hy||0,t,5,n),Ge.hp=Rt(Ge.hp||0,i,5,n),De.quaternion.copy(M.quat).multiply(ps.setFromAxisAngle(qs,-Ge.hy)).multiply(ps.setFromAxisAngle(t0,Ge.hp)).multiply(Pi),Ae.back&&De.quaternion.copy(M.quat).multiply(ps.setFromAxisAngle(qs,2.6)).multiply(Pi),Ge.fov=Rt(Ge.fov,70+zt(200,400,M.v)*10,4,n),Ge.init=!1}function NM(n){M.dead+=n;let e=M.dead*.25+1;An.set(M.pos.x+Math.cos(e)*95,0,M.pos.z+Math.sin(e)*95),An.y=Math.max(M.pos.y+34,At(An.x,An.z)+12),De.position.lerp(An,1-Math.exp(-1.7*n));let t=At(De.position.x,De.position.z)+4;De.position.y<t&&(De.position.y=t),Rc(gs.subVectors(M.pos,De.position).normalize(),qs,Pi),De.quaternion.slerp(Pi,1-Math.exp(-5*n)),Ge.fov=Rt(Ge.fov,55,3,n)}var Xp=["flyby","wing","front","low","flyby","chase","over"];function UM(n,e=M){Ge.shotT-=n;let t=Ge.shot;if(!t||Ge.shotT<=0||t.k==="flyby"&&t.p.distanceTo(e.pos)>520&&t.t>2.4){Ge.si=((Ge.si??-1)+1)%Xp.length;let o=E.mode==="menu"?Ci.shot():Xp[Ge.si];if(Ge.shot={k:o,t:0,p:Ee(),o:Y()<.5?1:-1},Ge.shotT=o==="flyby"?9:6.5,o==="flyby"){let l=Xt(E.s+640),c=Ge.shot.o,u=Math.min(26,l.w*.5),h=l.x-Math.sin(l.h)*c*u,f=l.z+Math.cos(l.h)*c*u;Ge.shot.p.set(h,Math.max(At(h,f)+5,e.pos.y-28),f)}}let i=Ge.shot;i.t+=n;let s=M.fwd,r=45;if(i.k==="flyby"){De.position.copy(i.p),An.copy(e.pos);let o=An.distanceTo(i.p);r=oe(1700/Math.max(o,10),16,62)}else{let o={wing:[3-i.t*.8,1.6,17*i.o],front:[27-i.t,.5,9*i.o],low:[-15,-3.4+i.t*.3,6*i.o],chase:[-25,5.5,0],over:[-8+i.t*1.5,20,7*i.o]}[i.k];yo.set(-M.vel.z,0,M.vel.x).normalize(),gs.copy(M.vel).normalize(),An.crossVectors(yo,gs),De.position.copy(M.pos).addScaledVector(gs,o[0]).addScaledVector(An,o[1]).addScaledVector(yo,o[2]),An.copy(M.pos).addScaledVector(s,i.k==="chase"?40:1),r=i.k==="chase"?58:48}let a=At(De.position.x,De.position.z)+2.5;De.position.y<a&&(De.position.y=a),Rc(An.sub(De.position).normalize(),qs,Pi),i.k==="flyby"&&i.t>.05?De.quaternion.slerp(Pi,1-Math.exp(-14*n)):De.quaternion.copy(Pi),Ge.fov=i.t<.05?r:Rt(Ge.fov,r,6,n),Ge.init=!1}function FM(n,e){Gs=Math.max(0,Gs-n*1.25);let t=Gs*Gs+.012*M.ab+.02*E.near*zt(200,380,M.v)+.012*zt(5,9,Xe.n),i=r=>Math.sin(e*(31+r*7.3)+r*2)*.6+Math.sin(e*(57+r*11.1)+r*5)*.4;(E.mode!=="menu"||Gs>0)&&(De.rotateX(i(1)*t*.045),De.rotateY(i(2)*t*.045),De.rotateZ(i(3)*t*.05));let s=De.aspect<1.25?2*Math.atan(Math.tan(Ge.fov*Bt/2)*Math.min(1.3,1.25/De.aspect))/Bt:Ge.fov;Math.abs(De.fov-s)>.01&&(De.fov=s,De.updateProjectionMatrix()),De.updateMatrixWorld()}function BM(){let n=[];$e.traverse(v=>{v!==$e&&n.push(v)});let{pos:e,quat:t,vel:i,...s}=Xe,r=Xe.quat.clone(),a=new Set([$e,Gi.userData.head]),o=()=>n.map(v=>(v.updateMatrix(),v.matrix.clone())),l=(v,x)=>v.elements.every((A,S)=>Math.abs(A-x.elements[S])<1e-7),c=()=>{Object.assign(Xe,{v:250,n:1,aoa:2,thr:.8,ab:0,p:0,q:0,r:0}),Xe.quat.identity();for(let v=0;v<12;v++)gd(.5,v*.5)};c();let u=o(),h=10;for(let v of[{n:7,aoa:16,thr:1,ab:1,p:3,q:1,r:.8,v:390},{n:-3,aoa:0,thr:.3,p:-3,q:-1,r:-.8,v:130}]){Object.assign(Xe,v),Xe.quat.setFromEuler(new Jn(v.n*.13,.4*v.n,.05*v.n));for(let x=0;x<8;x++)gd(.4,h+=.37),o().forEach((A,S)=>{l(A,u[S])||a.add(n[S])})}c(),Object.assign(Xe,s),Xe.quat.copy(r),M0(),$e.position.set(0,0,0),$e.quaternion.identity(),$e.updateMatrixWorld(!0);let f=new Map,d=[],g=new bt,y=v=>(v=v.clone(),v.index||v.setIndex([...Array(v.attributes.position.count).keys()]),v),m=v=>{let x=v.index.array;for(let A=0;A<x.length;A+=3){let S=x[A];x[A]=x[A+1],x[A+1]=S}};for(let v of n){if(!v.isMesh||v.isInstancedMesh||v.userData.fx||Array.isArray(v.material)||v.children.length||Object.keys(v.geometry.morphAttributes).length)continue;let x=v,A=!1;for(let I=v;I&&I!==gt;I=I.parent)I.visible||(A=!0);if(A)continue;for(;!a.has(x);)x=x.parent;{let I=new Ht;I.setAttribute("position",v.geometry.attributes.position),v.geometry.index&&I.setIndex(v.geometry.index),d.push(y(I).applyMatrix4(v.matrixWorld))}if(x===v)continue;let S=Object.entries(v.geometry.attributes).map(([I,w])=>`${I}${w.itemSize}${w.normalized}${w.array.constructor.name}`).sort().join(),C=[x.id,v.material.uuid,v.layers.mask,v.castShadow,v.receiveShadow,v.renderOrder,S].join("|");f.has(C)||f.set(C,{r:x,list:[]}),f.get(C).list.push(v)}let p=0;for(let{r:v,list:x}of f.values()){if(x.length<2)continue;let A=v.matrixWorld.clone().invert(),S=Hi(x.map(w=>{let b=y(w.geometry);return g.multiplyMatrices(A,w.matrixWorld),b.applyMatrix4(g),g.determinant()<0&&m(b),b}));if(!S)continue;let C=x[0],I=new de(S,C.material);I.castShadow=C.castShadow,I.receiveShadow=C.receiveShadow,I.renderOrder=C.renderOrder,I.layers.mask=C.layers.mask,v.add(I);for(let w of x)w.parent.remove(w),p++}let _=Hi(d);if(_){$e.traverse(x=>{x.isMesh&&x.layers.disable(4)});let v=new de(_,c0);v.layers.set(4),v.frustumCulled=!1,v.userData.fx=!0,$e.add(v)}return p}var I0=[{dpr:1,msaa:0,scale:.6,k:1.35,far:.5,sh:512,mips:3,rays:!1,hud:1,skip:2,aniso:2},{dpr:1,msaa:0,scale:.75,k:1.75,far:.7,sh:1024,mips:4,rays:!1,hud:1.25,skip:2,aniso:4},{dpr:1,msaa:2,scale:.85,k:2.3,far:1,sh:2048,mips:6,rays:!0,hud:2,skip:1,aniso:8},{dpr:1.5,msaa:4,scale:1,k:2.3,far:1,sh:2048,mips:6,rays:!0,hud:2,skip:1,aniso:8}];xs&&[[1.25,.72],[1.25,.85],[1.5,1],[2.25,1]].forEach(([n,e],t)=>Object.assign(I0[t],{dpr:n,scale:e}));var kM={min:0,low:1,mid:2,high:3};function vc(n,e){let t=I0[n],i=ot.quality==="auto";Ln.level=n,Ln.dpr=i&&n===3?xs?2:1.25:t.dpr,Ln.msaa=t.msaa,Ln.mips=t.mips,Ln.rays=t.rays,Ln.hud=t.hud,Ln.skip=t.skip,Ln.far=t.far,Sn.K=t.k,ht.scale=e||t.scale,Xn.shadow.mapSize.x!==t.sh&&(Xn.shadow.mapSize.set(t.sh,t.sh),Xn.shadow.map?.dispose(),Xn.shadow.map=null);for(let s in ti)if(ti[s].anisotropy!==t.aniso&&!s.startsWith("sky")){ti[s].anisotropy=t.aniso;let r=wt.properties.get(ti[s]).__webglTexture,a=r&&Ri.getExtension("EXT_texture_filter_anisotropic");a&&(wt.state.bindTexture(Ri.TEXTURE_2D,r),Ri.texParameterf(Ri.TEXTURE_2D,a.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.aniso,Ri.getParameter(a.MAX_TEXTURE_MAX_ANISOTROPY_EXT))),wt.state.unbindTexture())}ac(!0),N0()}var vn={acc:0,n:0,hold:0,bad:9,half:!1},OM=()=>{if(ot.auto>=0)return ot.auto;let n="";try{let e=Ri.getExtension("WEBGL_debug_renderer_info");n=e?Ri.getParameter(e.UNMASKED_RENDERER_WEBGL):""}catch{}return/swiftshader|llvmpipe|basic render/i.test(n)||(navigator.deviceMemory||8)<=2||(navigator.hardwareConcurrency||8)<=2?0:xs||(navigator.deviceMemory||8)<=4||(navigator.hardwareConcurrency||8)<=4?2:3};function D0(){if(vn.acc=vn.n=0,vn.hold=0,vn.bad=9,vn.half=!1,ot.quality==="auto"){let n=OM();vc(n,n===3?1:void 0)}else vc(kM[ot.quality]??2)}function HM(n){if(ot.quality!=="auto"||document.hidden||n>.25||vn.half||ot.fps==="30"||(vn.acc+=n,++vn.n<45))return;let e=vn.acc/vn.n*1e3;vn.acc=vn.n=0,vn.ms=e;let t=Ln.level,i=()=>{ot.auto=Ln.level,bc.save()};if(e>21){vn.hold=14;let s=t?.7:.45;ht.scale>s+.01?(ht.scale=Math.max(s,ht.scale*(e>30?.78:.9)),ac(!0)):t>0?(vn.bad=t,vc(e>45?0:t-1),i()):e>24&&(vn.half=!0)}else e<17.4&&--vn.hold<0&&(vn.hold=14,ht.scale<.99?(ht.scale=Math.min(1,ht.scale*1.1),ac(!0)):t<3&&t+1<vn.bad&&(vc(t+1,.8),i()))}var VM=()=>ot.fps==="30"||vn.half?31:0,Et=St.cpS,Zl=n=>(n/1e3).toFixed(1),gn=(n,e,t)=>E.trig.push({s:n,fn:e,cp:t}),ks=[[0,"1구역  강의 입구"],[Et[3]-400,"2구역  좁은 목"],[Et[5]+800,"3구역  기념비 분지"],[Et[7]+700,"4구역  철교 협곡"],[Et[12]+800,"5구역  연료 기지"],[Et[14]+700,"6구역  악마의 목구멍"],[Et[18]+1400,"7구역  붉은 요새"]],GM=()=>!ot.best.strike;function WM(){let n=0,e=(l,c,u,h,f)=>{let d=RM(l,c,u,h,f);return d&&n++,d},t=(l,c,u)=>{let h=CM(l,c,u);return h&&n++,h},i=(l,c,u,h=14)=>{for(let f=0;f<u;f++){let d=_=>{let v=Xt(_);return v.w*_e(.15,.45,zt(60,150,v.w))*Math.sin(_/560+.6*Math.sin(_/1700))+c*46},g=Xt(l+f*34),y=d(l+f*34),m=g.x-Math.sin(g.h)*y,p=g.z+Math.cos(g.h)*y;vi("truck",Ee(m,At(m,p),p),{path:!0,s:l+f*34,spd:h,latf:d,h:g.h}),n++}};i(2500,1,3),e("tank",3300,-1,90),e("tank",3330,-1,90),e("truck",3360,-1,100),e("radar",5e3,1,95,{hi:90,flat:.93}),e("aaa",4850,1,80),e("aaa",5150,-1,80),e("boat",7600,1,0,{lo:-9,hi:.5,flat:0}),e("aaa",8800,1,55,{flat:.92}),e("aaa",11300,-1,45,{flat:.9}),e("aaa",13e3,1,45,{flat:.9}),e("sam",15600,-1,95),t("sam",9800,1),t("sam",14200,-1),e("radar",Et[6]+150,1,330),e("aaa",Et[6]+250,1,270),e("aaa",Et[6]+60,1,400),e("sam",Et[7]-300,-1,260),i(Et[8]-600,1,4,17),e("boat",Et[8]+1200,1,0,{lo:-9,hi:.5,flat:0}),e("boat",Et[8]+1330,1,0,{lo:-9,hi:.5,flat:0}),e("aaa",Et[9],1,65),t("sam",Et[9]+900,1),e("sam",Et[10],-1,110),e("aaa",Et[10]+90,-1,140),i(Et[10]+900,-1,3,16),t("sam",Et[11]-300,-1),e("aaa",Et[11]+100,1,50,{flat:.9});for(let l=0;l<9;l++)e("tank",Et[13]-120+l%3*34,1,250+Math.floor(l/3)*32);for(let[l,c,u]of[[-330,1,200],[120,1,220],[-60,-1,150],[240,-1,190]])e("aaa",Et[13]+l,c,u);e("radar",Et[13]+60,1,420),e("sam",Et[13]+420,1,260),e("truck",Et[13]-200,1,330),e("truck",Et[13]-180,1,345),e("aaa",Et[15],1,45,{flat:.88}),e("aaa",Et[16]-500,-1,40,{flat:.88}),e("sam",Et[17],1,48,{flat:.88}),e("aaa",Et[17]+1400,-1,45,{flat:.88});let s=vi("bunker",Ee(cn.x,At(cn.x,cn.z),cn.z),{h:Xt(Et[19]).h+Math.PI});n++,E.boss=s,s.onDead=qM;for(let l=0;l<6;l++){let c=l*1.047+.4,u=l%2?150:215,h=cn.x+Math.cos(c)*u,f=cn.z+Math.sin(c)*u;vi(l%2?"aaa":l===4?"radar":"sam",Ee(h,At(h,f),f),{h:c}),n++}for(let l=0;l<4;l++){let c=cn.x-95+l*26,u=cn.z+105;vi("tank",Ee(c,At(c,u),u)),n++}let r=(l,c,u)=>(n++,()=>PM(E.s+l,c,u)),a=(l,c,u)=>(n++,()=>{let h=Xt(E.s+l);vi("heli",Ee(h.x-Math.sin(h.h)*u*26,c,h.z+Math.cos(h.h)*u*26),{s:E.s+l})});gn(150,()=>un("관제","이글 1, 여기는 관제. 협곡 끝의 지휘 벙커를 파괴하라. 능선 위로 올라가면 지대공 미사일에 노출된다.")),GM()&&gn(900,()=>un("관제","벽과 지면에 붙어 날수록 애프터버너가 빨리 찬다.")),gn(1500,()=>un("관제","전방에 보급 차량과 연료 탱크. 기총과 미사일 사용을 허가한다.")),gn(4e3,()=>un("윙맨","레이더 진지 확인. 대공포가 지키고 있다.")),gn(6900,a(1500,95,1)),gn(7e3,a(1900,80,-1)),gn(7100,()=>un("윙맨","적 헬기 두 대, 협곡 안에서 정지 비행 중.")),gn(ks[1][0],()=>un("관제","여기부터 좁아진다. 벽 간격 120미터. 속도를 조절해."),!0);let o=r(1300,120,{ai:"canyon"});gn(11800,()=>{o(),un("윙맨","적기가 앞에 있다. 꼬리를 물어!")});{let l=r(2300,300,{back:!0}),c=r(2500,380,{back:!0}),u=r(2700,330,{back:!0});gn(ks[2][0],()=>{l(),c(),u(),un("관제","분지에 적 전투기 3기. 교전을 허가한다.")},!0)}gn(ks[3][0],()=>un("관제","철교 아래로 통과하라. 강변 도로에 수송대가 이동 중이다."),!0);{let l=r(-900,110,{}),c=r(-1200,140,{});gn(Et[9]+600,()=>{l(),c(),un("윙맨","6시 방향에 적기 2기! 감속해서 앞으로 보내.")})}gn(Et[11]+500,a(1500,90,1)),gn(Et[11]+700,a(1700,70,-1)),gn(ks[4][0],()=>un("관제","연료 기지 진입. 탱크는 연쇄 폭발한다. 폭탄(G)이 효과적이다."),!0);{let l=r(2600,350,{back:!0}),c=r(2800,300,{back:!0});gn(Et[13]-900,()=>{l(),c()})}gn(ks[5][0],()=>un("관제","악마의 목구멍이다. 벽을 조심하고 끝까지 낮게 날아라."),!0);{let l=r(1200,90,{ai:"canyon"}),c=r(-1e3,110,{});gn(Et[15]+700,l),gn(Et[16]+900,()=>{c(),un("윙맨","뒤에 붙었다! 플레어(X)를 아끼지 마!")})}gn(ks[6][0],()=>{un("관제","붉은 요새가 보인다. 벙커는 장갑이 두껍다. 폭탄을 떨어뜨려라."),E.objective="지휘 벙커 파괴"},!0),E.total=n+3,E.objective="협곡을 따라 지휘 벙커로 이동"}function qM(){E.slowT=1.6;for(let n=0;n<9;n++)setTimeout(()=>{let e=Ee(cn.x+Y(-45,45),At(cn.x,cn.z)+2,cn.z+Y(-45,45));Fa(e,Y(2.5,5),{ground:!0}),mt.boom(e,1)},200+n*230);Ao(Ee(cn.x,9,cn.z),9,90),un("관제","벙커 파괴 확인. 잠깐, 고속으로 접근하는 적기가 있다."),E.objective="적 에이스 격추",setTimeout(()=>{if(E.over||E.mode!=="strike")return;let n=vs[2],e=(i,s,r)=>{let a=vi(i,Ee(n.x+Math.cos(s)*1500,r,n.z+Math.sin(s)*1500),{ai:"dog",v:300,cool:2,mcool:5,jt:1,s:n.s});return a.dir.set(-Math.cos(s),0,-Math.sin(s)),a},t=e("ace",2.6,560);e("fighter",2.4,600),e("fighter",2.8,600),E.boss=t,t.onDead=()=>{un("관제","붉은 늑대 격추. 임무 완료, 귀환하라."),E.slowT=1.8,setTimeout(()=>xc(!0),2600)},un("붉은 늑대","내 하늘에서 살아 나갈 생각은 버려라."),mt.beep(110,.7,.18,"sawtooth")},4200)}function XM(){E.wave=0,E.waveT=3,E.total=0,E.objective="적기를 막아내십시오",un("관제","분지 상공을 사수하라. 적기가 물결처럼 몰려온다.")}function YM(n){if(nn.some(r=>!r.dead)||(E.waveT-=n,E.waveT>0))return;E.waveT=5;let e=++E.wave;e>1&&(M.hp=Math.min(100,M.hp+35),M.msl=6,M.bomb=2,M.flare=3,$s(300*e,rt("{0}차 공격 격퇴",e-1),!1,"#ffd27a"));let t=vs[0],i=Math.min(7,1+Math.ceil(e*.8)),s=e%2===0?Math.min(4,1+(e>>1)):0;for(let r=0;r<i;r++){let a=Y(6.28);vi("fighter",Ee(t.x+Math.cos(a)*1900,Y(560,680),t.z+Math.sin(a)*1900),{ai:"dog",v:280,jt:Y(6),cool:Y(2,5),mcool:Y(4,14),s:t.s}).dir.set(-Math.cos(a),0,-Math.sin(a))}for(let r=0;r<s;r++){let a=Xt(t.s-500+r*330);vi("heli",Ee(a.x+Y(-90,90),Y(80,200),a.z+Y(-90,90)))}e%4===0?(vi("ace",Ee(t.x-1700,620,t.z),{ai:"dog",v:300,jt:0,cool:3,mcool:5,s:t.s}).dir.set(1,0,0),un("관제","붉은 늑대가 나타났다!")):un("관제",s?rt("{0}차 공격. 전투기 {1}기, 헬기 {2}대.",e,i,s):rt("{0}차 공격. 전투기 {1}기.",e,i))}var Nn=[],ed=n=>new qt({color:new qe(...n),transparent:!0,opacity:.85,blending:ui,depthWrite:!1,fog:!1}),tc={on:ed([6,3,.7]),next:ed([.9,.95,1]),done:ed([.3,2.2,.9])},zn=null;function ZM(){let n=new mr(30,1.3,8,6),e=Et[6]-200;for(let i=1100,s=0;i<e;i+=640,s++){let r=Xt(i),a=oe(62+34*Math.sin(s*1.3),34,105),o=Math.min(24,r.w*.25)*Math.sin(s*2.1),l=new de(n,tc.next);l.position.set(r.x-Math.sin(r.h)*o,a,r.z+Math.cos(r.h)*o),l.rotation.y=-r.h+Math.PI/2,gt.add(l),Nn.push({m:l,p:l.position,d:Ee(Math.cos(r.h),0,Math.sin(r.h)),s:i,st:0})}if(E.gate=0,E.miss=0,E.rec=[],E.recT=0,E.count=3.2,E.total=Nn.length,E.objective="관문을 통과해 최단 시간에 도달",ot.best.raceGhost&&!zn){zn=Wn.fighter();let i=new qt({color:6539519,transparent:!0,opacity:.28,depthWrite:!1,fog:!1});zn.traverse(s=>{s.isMesh&&(s.material=i)})}zn&&(gt.add(zn),zn.visible=!1)}function L0(n){if(E.count>0){let i=Math.ceil(E.count);E.count-=n,Math.ceil(E.count)!==i&&mt.beep(E.count>0?660:1320,E.count>0?.12:.4,.1),E.count<=0&&(E.t=0);return}let e=Nn[E.gate];if(Nn.forEach((i,s)=>{i.m.material=s<E.gate?tc.done:s===E.gate?tc.on:tc.next,i.m.visible=s>=E.gate-1&&s<E.gate+5,i.m.scale.setScalar(s===E.gate?1+.04*Math.sin(E.time*8):1)}),e&&!M.dead){let i=Pe.subVectors(M.pos,e.p).dot(e.d);if(i>0&&(Pe.addScaledVector(e.d,-i).length()<34?(M.boost=Math.min(100,M.boost+30),mt.beep(990,.08,.08,"triangle"),mt.beep(1480,.12,.07,"triangle",.06),Ks("관문 통과",0,"#ffd27a")):(E.miss++,Ks("관문 놓침  +2초",0,"#ff6b5a"),mt.beep(180,.3,.12)),E.gate++,E.gate>=Nn.length))return xc(!0)}if(E.recT-=n,E.recT<=0){E.recT+=.1;let i=(s,r)=>Math.round(s*r)/r;E.rec.push(i(M.pos.x,10),i(M.pos.y,10),i(M.pos.z,10),i(M.quat.x,1e3),i(M.quat.y,1e3),i(M.quat.z,1e3),i(M.quat.w,1e3))}let t=ot.best.raceGhost;if(zn&&t){let i=E.t*10,s=Math.floor(i)*7;s+14<=t.length?(zn.visible=!0,zn.position.set(t[s],t[s+1],t[s+2]).lerp(ut.set(t[s+7],t[s+8],t[s+9]),i%1),zn.quaternion.set(t[s+3],t[s+4],t[s+5],t[s+6]).slerp(hc.set(t[s+10],t[s+11],t[s+12],t[s+13]),i%1),zn.position.distanceTo(M.pos)<14&&(zn.visible=!1)):zn.visible=!1}}function z0(){for(;Nn.length;)gt.remove(Nn.pop().m);zn&&gt.remove(zn),zn=null}var td={strike:200,race:200,survive:()=>vs[0].s-1500,free:200,menu:1200};function $M(n){R0(),z0(),Object.assign(E,{mode:n,state:"play",paused:!1,t:0,slow:1,slowT:0,score:0,combo:0,comboT:0,best:0,kills:0,shots:0,hits:0,deaths:0,dmgTaken:0,sMax:0,feed:[],radio:[],trig:[],over:null,near:0,expo:0,total:0,boss:null,arena:null,D:Ud[ot.diff],topV:0,minAgl:999,wave:0,sect:"",sectT:0,objective:"",hint:0}),M.boost=70;let e=typeof td[n]=="function"?td[n]():td[n];E.cp=e,Ro(e,n==="survive"?480:void 0),E.s=E.sMax=e,ht.dmgT=0,Gs=0,Ge.shot=null,n==="strike"?WM():n==="race"?ZM():n==="survive"?XM():n==="free"&&(E.objective="자유 비행"),E.trig.sort((t,i)=>t.s-i.s)}function KM(n){if(E.mode==="menu")return Yp(55);if(E.over)return Yp(E.mode==="survive"?300:160);!M.dead&&!(E.count>0)&&(E.t+=n),E.comboT-=n,E.comboT<=0&&(E.combo=0);let e=_o(M.pos.x,M.pos.z,E.s,1600);if(e.d<2400)E.s=e.s;else{let r=_o(M.pos.x,M.pos.z);E.s=r.s}E.off=e.d;let t=null;for(let r of vs)Math.hypot(M.pos.x-r.x,M.pos.z-r.z)<2300&&(t=r);if(E.arena=t?{x:t.x,z:t.z,r:1250}:null,E.mode==="strike"){for(E.s>E.sMax&&E.s-E.sMax<4e3&&(E.sMax=E.s);E.trig.length&&E.trig[0].s<=E.sMax;){let a=E.trig.shift();a.cp&&(E.cp=a.s,M.hp=Math.min(100,M.hp+40),M.msl=6,M.bomb=2),a.fn()}let r=ks[0][1];for(let[a,o]of ks)E.sMax>=a&&(r=o);r!==E.sect&&(E.sect=r,E.sectT=4)}E.sectT-=n,E.mode==="race"&&L0(n),E.mode==="survive"&&YM(n);for(let r of uc){let a=M.pos.x-r.x,o=M.pos.z-r.z,l=a*Math.cos(r.h)+o*Math.sin(r.h);r.pf!==void 0&&r.pf*l<0&&Math.abs(l)<60&&Math.abs(-a*Math.sin(r.h)+o*Math.cos(r.h))<r.half&&M.pos.y<r.top&&!M.dead&&($s(r.kind==="arch"?300:400,rt("{0} 아래 통과",rt(r.name)),E.mode==="strike","#ffd27a"),M.boost=Math.min(100,M.boost+25),mt.beep(990,.08,.05,"triangle")),r.pf=l}let i=E.arena?780:490;if(E.mode==="strike"&&!M.dead){let r=M.pos.y>i;if(E.expo=oe(E.expo+(r?n/3:-n/1.5)),r&&E.expo>.3&&mt.say("Altitude",5),E.expo>=1){E.expo=.45;let a=Math.atan2(M.vel.z,M.vel.x)+Y(-.7,.7),o=M.pos.x+Math.cos(a)*2300,l=M.pos.z+Math.sin(a)*2300;C0(Ee(o,At(o,l),l),{vmax:640,turn:1.35}),un("관제","레이더에 포착됐다. 협곡 안으로 내려가!",2.5)}}else E.expo=0;let s=9900;if(M.out=Math.abs(M.pos.x)>s||Math.abs(M.pos.z)>s||M.pos.y>2600,M.out&&M.aim.set(-M.pos.x,400-M.pos.y,-M.pos.z).normalize(),M.dead>3){if(E.mode==="survive"||E.mode==="strike"&&ot.diff==="hard"&&E.deaths>3)return xc(!1);let r=E.mode==="strike"?Math.max(E.cp,Math.min(E.sMax-700,E.cp+1e9)):E.mode==="race"?Math.max(200,(Nn[E.gate]?.s??1e3)-520):Math.max(200,E.s-500);E.mode==="strike"&&(E.score=Math.max(0,E.score-500),Ks("재출격  -500",0,"#ff6b5a"));for(let a of nn)a.type==="fighter"&&!a.dead&&a.pos.distanceTo(Pe.set(Xt(r).x,80,Xt(r).z))<900&&(a.pos.y=600);Ro(r),E.s=r}!M.dead&&E.D.assist<1&&(Pe.copy(M.pos).addScaledVector(M.vel,1.3),Pe.y<At(Pe.x,Pe.z)-8&&M.fwd.y<.05&&(E.pull=.4,mt.say("Pull up. Pull up",5))),E.pull=Math.max(0,(E.pull||0)-n)}function Yp(n){let e=_o(M.pos.x,M.pos.z,E.s,1500);E.s=e.s,(E.s>St.len-2600||e.d>1500)&&E.mode==="menu"&&(Ro(1200),Ge.shot=null);let t=Xt(E.s+300),i=E.time;M.aim.set(t.x-M.pos.x,Math.max(At(t.x,t.z),5)+n+18*Math.sin(i*.35)-M.pos.y,t.z-M.pos.z).normalize(),Ae.mouse=!0,Ae.pitch=Ae.roll=Ae.yaw=0,Ae.gun=Ae.brake=!1,Ae.boost=E.mode==="menu"&&(Ci.sel==="race"||Math.sin(i*.22)>.55)}function xc(n){if(E.over)return;let e=E.shots?E.hits/E.shots:0,t={win:n,mode:E.mode,t:E.t};if(E.over=t,mt.lock(0),mt.gun(0),Ae.gun=!1,E.mode==="strike"){let i=50*Math.min(1,E.kills/(E.total*.55))+20*oe(1-E.dmgTaken/260)+15*oe(1-E.deaths/4)+15*oe((560-E.t)/260);if(t.rank=n?i>=86?"S":i>=72?"A":i>=55?"B":"C":"F",n){let s=Math.round(Math.max(0,600-E.t)*E.D.mult)*10;E.score+=s}t.rows=[["점수",E.score.toLocaleString(et.num)],["임무 시간",Xi(E.t)],["격파",`${E.kills} / ${E.total}`],["최고 연쇄",rt("{0}회",E.best)],["기총 명중률",`${Math.round(e*100)}%`],["추락",rt("{0}회",E.deaths)]],t.val=E.score,t.best=n&&E.score>(ot.best.strike||0),t.best&&(ot.best.strike=E.score)}else if(E.mode==="race"){let i=E.t+E.miss*2;t.rank=i<62?"S":i<70?"A":i<82?"B":"C",t.rows=[["기록",Xi(i,2)],["놓친 관문",`${E.miss} / ${Nn.length}`],["추락",rt("{0}회",E.deaths)],["최고 속도",`${Math.round(E.topV*3.6)} km/h`],["이전 최고",ot.best.race?Xi(ot.best.race,2):rt("없음")]],t.best=!ot.best.race||i<ot.best.race,t.best&&(ot.best.race=i,ot.best.raceGhost=E.rec)}else t.rank=E.wave>9?"S":E.wave>6?"A":E.wave>3?"B":"C",t.rows=[["점수",E.score.toLocaleString(et.num)],["버틴 공격",rt("{0}차",Math.max(0,E.wave-1))],["격추",rt("{0}기",E.kills)],["생존 시간",Xi(E.t)],["최고 연쇄",rt("{0}회",E.best)]],t.best=E.score>(ot.best.survive||0),t.best&&(ot.best.survive=E.score);bc.save(),M.dead&&Ro(E.s,320),setTimeout(()=>ib(t),n?900:300)}var Xi=(n,e=0)=>(n=e?n:Math.floor(n))>=0&&`${Math.floor(n/60)}:${(n%60).toFixed(e).padStart(e?3+e:2,"0")}`,Md=Tt("hud"),Se=Md.getContext("2d"),Zt=0,on=0,en=1,me={w:"#f6f1e7",a:"#ffc45e",r:"#ff5b45",d:"#d8cdbc",c:"#9fe3ff"};function N0(){let n=Math.min(devicePixelRatio||1,Ln.hud||2);Zt=Bs.w,on=Bs.h,en=tn.on?oe(Math.min(Zt,on)/400,.84,1.35):oe(Math.min(Zt/1500,on/820),.72,1.5),Md.width=Zt*n,Md.height=on*n,Se.setTransform(n,0,0,n,0,0)}var ct=(n,e,t,i=16,s=me.w,r="left",a=1)=>{n=rt(n),Se.font=et.fn.replace("{s}",Math.round(i*en)),Se.textAlign=r,Se.direction=/[\u0600-\u06ff]/.test(n)?"rtl":"ltr",Se.globalAlpha=a,Se.lineWidth=3.2*en,Se.lineJoin="round",Se.strokeStyle="rgba(16,8,4,.55)",Se.strokeText(n,e,t),Se.fillStyle=s,Se.fillText(n,e,t),Se.globalAlpha=1},wi=(n,e=me.w,t=1.6,i=1)=>{Se.globalAlpha=i,Se.lineCap="round";for(let[s,r]of[["rgba(16,8,4,.45)",t+2],[e,t]])Se.strokeStyle=s,Se.lineWidth=r*en,Se.beginPath(),n.forEach(([a,o],l)=>l?Se.lineTo(a,o):Se.moveTo(a,o)),Se.stroke();Se.globalAlpha=1},Sr=(n,e,t,i,s,r=me.w,a=1.6,o=1)=>{Se.globalAlpha=o;for(let[l,c]of[["rgba(16,8,4,.45)",a+2],[r,a]])Se.strokeStyle=l,Se.lineWidth=c*en,Se.beginPath(),Se.arc(n,e,t,i,s),Se.stroke();Se.globalAlpha=1},ds=(n,e,t,i,s,r,a="rgba(16,8,4,.5)")=>{Se.fillStyle=a,Se.fillRect(n,e,t,i),Se.fillStyle=r,Se.fillRect(n,e,t*oe(s),i)},bd=(n,e,t)=>{Se.font=et.fn.replace("{s}",Math.round(e*en));let i=[""],s=et.cjk?"":" ";for(let r of et.cjk?n.match(/[A-Za-z0-9.()]+|\s+|[^\s][、。，！？)」]*/g)||[""]:n.split(" ")){let a=i[i.length-1],o=a?a+s+r:r;a&&Se.measureText(o).width>t?i.push(r.trimStart()):i[i.length-1]=o}return i},JM=(n,e,t)=>{let i=bd(n,e,t);if(i.length<2)return i;for(let s=.55;s<1;s+=.05){let r=bd(n,e,t*s);if(r.length===i.length)return r}return i},fo=Ee(),Fs=(n,e=0)=>{fo.set(n.x,n.y+e,n.z).applyMatrix4(De.matrixWorldInverse);let t=fo.z>-.5;return fo.applyMatrix4(De.projectionMatrix),{x:(fo.x*.5+.5)*Zt,y:(.5-fo.y*.5)*on,b:t}},U0=null,Zp=null;function jM(){U0=F0(1024)}function F0(n){let e=document.createElement("canvas");e.width=e.height=n;let t=e.getContext("2d"),i=t.createImageData(n,n),s=jn/n;for(let r=0;r<n;r++)for(let a=0;a<n;a++){let o=(r*s|0)*jn+(a*s|0),l=xn.h[o],c=xn.h[Math.min(o+8,jn*jn-1)],u=oe(.5+(l-c)/90,0,1),h=(r*n+a)*4,f,d,g,y=215;if(l<0)f=96,d=168,g=196;else if(l<32)f=226,d=178,g=118,y=200;else{let m=oe(l/600);f=_e(74,128,m)*(.5+u),d=_e(38,74,m)*(.5+u),g=_e(26,50,m)*(.5+u)}i.data[h]=f,i.data[h+1]=d,i.data[h+2]=g,i.data[h+3]=y}return t.putImageData(i,0,0),e}function QM(n,e,t){let s=Math.atan2(M.vel.z,M.vel.x),r=t/2600;Se.save(),Se.beginPath(),Se.arc(n,e,t,0,7),Se.fillStyle="rgba(24,12,7,.62)",Se.fill(),Se.clip(),Se.translate(n,e),Se.rotate(-s-Math.PI/2);let a=r*(Nt*2/1024);Se.globalAlpha=.9,Se.drawImage(U0,(-Nt-M.pos.x)*r,(-Nt-M.pos.z)*r,1024*a,1024*a),Se.globalAlpha=1,Se.restore();let o=l=>{let c=l.x-M.pos.x,u=l.z-M.pos.z,h=Math.cos(-s-Math.PI/2),f=Math.sin(-s-Math.PI/2),d=(c*h-u*f)*r,g=(c*f+u*h)*r,y=Math.hypot(d,g),m=y>t-5;return m&&(d*=(t-5)/y,g*=(t-5)/y),[n+d,e+g,m]};for(let l of nn)if(!l.dead&&l.d<5200){let[c,u,h]=o(l.pos);if(h&&!l.air&&l.type!=="bunker")continue;Se.fillStyle=l.type==="ace"||l.type==="bunker"?"#ff2f1c":me.r,Se.globalAlpha=h?.6:1,Se.beginPath(),l.air?(Se.moveTo(c,u-5*en),Se.lineTo(c+4*en,u+4*en),Se.lineTo(c-4*en,u+4*en)):Se.rect(c-2.7*en,u-2.7*en,5.4*en,5.4*en),Se.fill(),Se.globalAlpha=1}for(let l of si)if(!l.friendly&&!l.lost){let[c,u]=o(l.pos);Se.fillStyle=Math.sin(E.time*25)>0?"#fff":me.r,Se.beginPath(),Se.arc(c,u,3.4*en,0,7),Se.fill()}if(E.mode==="race"&&Nn[E.gate]){let[l,c]=o(Nn[E.gate].p);Sr(l,c,4*en,0,7,me.a,2)}Se.fillStyle=me.w,Se.beginPath(),Se.moveTo(n,e-8*en),Se.lineTo(n+5.5*en,e+6*en),Se.lineTo(n,e+3*en),Se.lineTo(n-5.5*en,e+6*en),Se.fill(),Sr(n,e,t,0,7,me.w,1.3,.75)}function B0(){let n=Tt("map-c"),e=innerWidth,t=innerHeight,i=Math.min(devicePixelRatio||1,2),s=tn.ins,r=n.getContext("2d");n.width=e*i,n.height=t*i,r.setTransform(i,0,0,i,0,0),Zp??=F0(Math.min(2048,jn));let a=e-s.l-s.r,o=t-s.t-s.b,l=Math.min(a,o)/(Nt*2),c=s.l+a/2,u=s.t+o/2,h=_=>[c+_.x*l,u+_.z*l],f=oe(Math.min(e,t)/620,.8,1.5);r.fillStyle="#1b0f09",r.fillRect(0,0,e,t),r.imageSmoothingQuality="high",r.drawImage(Zp,c-Nt*l,u-Nt*l,Nt*2*l,Nt*2*l);let d=(_,v,x)=>{let[A,S]=h(_);r.beginPath(),r.arc(A,S,v*f,0,7),r.fillStyle=x,r.fill(),r.lineWidth=1.5*f,r.strokeStyle="rgba(16,8,4,.75)",r.stroke()},g=(_,v,x)=>{let[A,S]=h(v);r.font=et.fn.replace("{s}",Math.round(15*f));let C=r.measureText(_).width/2+6;r.textAlign="center",r.direction=et.rtl?"rtl":"ltr",r.lineJoin="round",r.lineWidth=4*f,r.strokeStyle="rgba(16,8,4,.8)";let I=oe(A,s.l+C,e-s.r-C),w=S<u?S+25*f:S-13*f;r.strokeText(_,I,w),r.fillStyle=x,r.fillText(_,I,w)},y=(_,v,x,A)=>{r.beginPath();for(let S=_;S<v;S+=60)r.lineTo(...h(Xt(S)));r.lineWidth=A*f,r.strokeStyle=x,r.lineJoin=r.lineCap="round",r.stroke()};if(E.mode==="strike"||E.mode==="race"){let _=E.mode==="race"?Nn[Nn.length-1].s:St.cpS[19];y(E.s,_,"rgba(16,8,4,.5)",5),y(E.s,_,me.a,2.2)}E.mode==="race"&&Nn.forEach((_,v)=>v>=E.gate&&d(_.p,v===E.gate?6:3.2,v===E.gate?me.a:me.w));for(let _ of nn)!_.dead&&_!==E.boss&&d(_.pos,_.air?4.5:3,_.air?"#ff2f1c":me.r);for(let _ of si)!_.friendly&&!_.lost&&d(_.pos,3,"#fff");E.boss&&!E.boss.dead&&(d(E.boss.pos,8,"#ff2f1c"),g(rt(E.boss.name),E.boss.pos,me.w));let[m,p]=h(M.pos);r.save(),r.translate(m,p),r.rotate(Math.atan2(M.vel.z,M.vel.x)+Math.PI/2),r.scale(f,f),r.beginPath(),r.moveTo(0,-15),r.lineTo(10,11),r.lineTo(0,5),r.lineTo(-10,11),r.closePath(),r.lineWidth=4,r.strokeStyle="rgba(16,8,4,.85)",r.lineJoin="round",r.stroke(),r.fillStyle=me.c,r.fill(),r.restore()}function eb(n){if(Se.clearRect(0,0,Zt,on),E.mode==="menu"||E.over||E.paused||$t.hideHud)return;let e=en,t=Zt/2,i=on/2,s=30*e,r=Ge.mode===2;if(!M.dead){let b=Fs(Pe.copy(M.pos).addScaledVector(M.fwd,900));if(!b.b){wi([[b.x-15*e,b.y],[b.x-6*e,b.y]]),wi([[b.x+6*e,b.y],[b.x+15*e,b.y]]),wi([[b.x,b.y-13*e],[b.x,b.y-6*e]]),Se.fillStyle=me.w,Se.fillRect(b.x-1,b.y-1,2.4,2.4),E.hitMark=Math.max(0,(E.hitMark||0)-n*6),E.killMark=Math.max(0,(E.killMark||0)-n*2);let T=Math.max(E.hitMark,E.killMark);if(T>0)for(let[z,N]of[[1,1],[1,-1],[-1,1],[-1,-1]])wi([[b.x+z*7*e,b.y+N*7*e],[b.x+z*14*e,b.y+N*14*e]],E.killMark>0?me.r:me.w,2.2,T);M.heat>.02&&Sr(b.x,b.y,24*e,Math.PI*.75,Math.PI*(.75+1.5*M.heat),M.jam?me.r:M.heat>.7?me.a:me.w,2.4,.85)}if(Ae.mouse&&M.kb<=0){let T=Fs(Pe.copy(M.pos).addScaledVector(M.aim,900));T.b||Sr(T.x,T.y,12*e,0,7,me.a,1.8,.95)}for(let T of nn){if(T.dead||T.d>4600&&!(T===E.boss&&T.d<7e3))continue;let z=T===E.boss&&T.d<7e3,N=Fs(T.pos,T.cy),O=T===Tn;if(N.b||N.x<20||N.x>Zt-20||N.y<20||N.y>on-20){if(!T.air&&!z||T.d>2600&&!z)continue;let k=N.x-t,D=N.y-i;N.b&&(k=-k,D=-D);let ie=Math.atan2(D,k),Ce=Math.min(on*.36,Zt*.36),$=t+Math.cos(ie)*Ce,ee=i+Math.sin(ie)*Ce;Se.save(),Se.translate($,ee),Se.rotate(ie),Se.fillStyle=me.r,Se.globalAlpha=oe(1.3-T.d/3400,.35,1),Se.beginPath(),Se.moveTo(11*e,0),Se.lineTo(-5*e,7*e),Se.lineTo(-1*e,0),Se.lineTo(-5*e,-7*e),Se.fill(),Se.restore(),Se.globalAlpha=1;continue}let G=oe(T.r*on/T.d*.95,9*e,90*e),ue=O?Dn>=1?me.r:me.a:me.w,K=O||z?1:oe(1.15-T.d/4600,.25,.75),ye=G*.42;if(!(T.d<260&&!T.air)){for(let[k,D]of[[1,1],[1,-1],[-1,1],[-1,-1]])wi([[N.x+k*G,N.y+D*(G-ye)],[N.x+k*G,N.y+D*G],[N.x+k*(G-ye),N.y+D*G]],ue,O?2.2:1.4,K);if(O){let k=_e(G*2.6+26*e,G*1.05,Dn),D=Dn>=1?Math.PI/4:Dn*2;Se.save(),Se.translate(N.x,N.y),Se.rotate(D),wi([[-k,-k],[k,-k],[k,k],[-k,k],[-k,-k]],ue,1.8,.95),Se.restore(),ct(`${rt(T.name)}  ${Kl(T.d>995?Zl(T.d)+" km":Math.round(T.d)+" m")}`,N.x,N.y+(Dn>=1?G*1.55:G)+22*e,14,ue,"center")}else(T.air&&T.d<2400||T.d<1100||z)&&ct(z?`${rt(T.name)}  ${Kl(Zl(T.d)+" km")}`:T.d>995?Zl(T.d):Math.round(T.d),N.x,N.y+G+15*e,12.5,me.w,"center",K);if(T.hp<T.max||z){let k=Math.max(G*1.6,34*e);ds(N.x-k/2,N.y-G-9*e,k,3.6*e,T.hp/T.max,me.r)}if(T.air&&T.d<1500){let k=Fs(Ac(T,M.pos,Tc+M.v,ut));k.b||(Sr(k.x,k.y,7*e,0,7,me.a,1.8),wi([[N.x,N.y],[k.x,k.y]],me.a,1,.45))}}}if(M.bomb>0&&M.agl>25&&E.mode!=="race"&&nn.some(z=>!z.dead&&!z.air&&z.d<2600&&Pe.subVectors(z.pos,M.pos).dot(M.fwd)>0)){let z=Fs(A0(ut));!z.b&&z.y<on*1.1&&(Sr(z.x,z.y,19*e,0,7,me.c,1.6,.9),wi([[z.x-5*e,z.y],[z.x+5*e,z.y]],me.c,1.6),wi([[z.x,z.y-5*e],[z.x,z.y+5*e]],me.c,1.6))}if(E.mode==="strike"&&(E.off>260||Xt(E.s).w>330)&&!(E.boss&&!E.boss.dead&&E.boss.d<2600)){let T=Xt(Math.min(St.len-800,E.s+1500)),z=Fs(Pe.set(T.x,90,T.z));z.b||(wi([[z.x-9*e,z.y-6*e],[z.x,z.y+3*e],[z.x+9*e,z.y-6*e]],me.a,2.4),ct("진행 방향",z.x,z.y-13*e,13,me.a,"center"))}if(E.mode==="race"&&Nn[E.gate]){let T=Fs(Nn[E.gate].p);T.b||ct(`${Math.round(Nn[E.gate].p.distanceTo(M.pos))} m`,T.x,T.y+5*e,15,me.a,"center")}}let a=tn.on,o=a&&tn.up,l=tn.ins,c=a?l.t+12*e:s,u=a?(o?0:l.l)+14*e:s,h=a?(o?0:l.r)+14*e:s,f=o?Zt*.5-14*e:a?Math.min(Zt*.245,t-l.l-142*tn.u-75*e):r?Zt*.31:Zt*.27,d=o?on-34*e:i+(a&&Zt<on*1.9?-26:8)*e;if(o&&!M.dead){let b=String(Math.max(0,Math.round(M.agl||0))),T=String(Math.round(M.v*3.6));ct(T,u,d,30),Se.font=et.fn.replace("{s}",Math.round(30*e));let z=Se.measureText(T).width;ct("km/h",u+z+5*e,d,13,me.d),ct(`${Xe.n.toFixed(1)} G`,u,d+20*e,14,Xe.n>7?me.a:me.d),ct("m",Zt-h,d,13,me.d,"right"),ct(b,Zt-h-15*e,d,30,+b<30?me.a:me.w,"right")}else if(!M.dead){ct(String(Math.round(M.v*3.6)),t-f,d,34,me.w,"right"),ct("km/h",t-f+6*e,d,13,me.d);let b=Math.max(0,Math.round(M.agl||0));ct(String(b),t+f,d,34,b<30?me.a:me.w,"left"),Se.font=et.fn.replace("{s}",Math.round(34*e)),ct("m",t+f+Se.measureText(String(b)).width+5*e,d,13,me.d),ct(`${Xe.n.toFixed(1)} G`,t-f,d+22*e,14,Xe.n>7?me.a:me.d,"right")}E.near>.25&&ct("초저공  충전 중",t+f,d+21*e,14,me.a,o?"right":"left",E.near);let g=(a?36:88)*e,y=u+g,m=a?c+g:on-s-g;QM(y,m,g),$t.mini={x:y,y:m,r:g};let p=y+g+(a?12:20)*e,_=(a?96:188)*e;if(a){let b=(T,z,N,O)=>{ct(T,p,z,12.5,me.d),ds(p,z+6*e,_,5*e,N,O)};b("기체",m-20*e,M.hp/100,M.hp<30?me.r:me.w),b("애프터버너",m+14*e,M.boost/100,M.lockout?me.r:me.a)}else ct("기체",p,m+22*e,14,me.d),ct(`${Math.ceil(oe(M.hp,0,100))}`,p+_,m+22*e,19,M.hp<30?me.r:me.w,"right"),ds(p,m+29*e,_,7*e,M.hp/100,M.hp<30?me.r:me.w),ct("애프터버너",p,m+60*e,14,me.d),ds(p,m+67*e,_,7*e,M.boost/100,M.lockout?me.r:me.a),E.near>.3&&(Se.fillStyle="rgba(255,255,255,.8)",Se.fillRect(p+_*M.boost/100-3,m+65*e,3,11*e));if(E.mode!=="race"&&!a){let b=Zt-s,T=on-s-6*e,z=(N,O,X,G,ue,K)=>{if(ct(O,b-132*e,T,16,X?me.w:me.d,"right"),ct(N,b-212*e,T,13,me.d,"right"),N==="F"&&E.D.freeMsl)ct("무제한",b,T,16,K,"right");else for(let ye=0;ye<G;ye++){let k=(G>3?14:30)*e,D=b-(G-ye)*(k+5*e);ds(D,T-11*e,k,10*e,ye<X?1:ye===X?ue:0,ye<X?K:"rgba(246,241,231,.4)")}T-=29*e};z("X","플레어",M.flare,3,M.flareT/9,me.c),z("G","폭탄",M.bomb,2,M.bombT/11,me.w),z("F","미사일",M.msl,6,M.mslT/3.6,Dn>=1&&Tn?me.r:me.w)}let v=o?c+2*g+12*e:a?c:s,x=v;if(E.mode==="race"){x+=(ot.best.race?96:76)*e;let b=E.t+E.miss*2;ct(E.count>0?"0:00.00":Xi(b,2),t,v+22*e,a?30:38,me.w,"center"),ct(rt("관문 {0} / {1}",E.gate,Nn.length),t,v+46*e,16,me.a,"center"),ot.best.race&&ct(rt("최고 {0}",Xi(ot.best.race,2)),t,v+67*e,14,me.d,"center"),E.count>0&&ct(String(Math.ceil(E.count)),t,on*(a?.6:.34),110,me.a,"center")}else{if(E.mode!=="free"){if(a){let N=o?Zt-h:u,O=o?"right":"left",X=o?c+18*e:c+2*g+26*e;ct(E.score.toLocaleString(et.num),N,X,25,me.w,O),E.combo>1&&(ct(rt("연쇄 {0}  ×{1}",E.combo,(1+(E.combo-1)*.25).toFixed(2)),N,X+20*e,14.5,me.a,O),ds(o?N-90*e:N,X+26*e,90*e,3*e,E.comboT/7,me.a))}else if(ct(E.score.toLocaleString(et.num),s,s+22*e,36),E.combo>1){let N=1+(E.combo-1)*.25;ct(rt("연쇄 {0}  ×{1}",E.combo,N.toFixed(2)),s,s+47*e,18,me.a),ds(s,s+55*e,130*e,3.5*e,E.comboT/7,me.a)}}let b=a&&E.sectT>0&&E.sect,T=b||E.objective?bd(rt(b||E.objective),a?15.5:17,o?Zt-28*e:Zt*(a?.38:.5)):[];T.forEach((N,O)=>ct(N,t,v+(12+O*20)*e,a?15.5:17,b?me.a:me.w,"center")),x=v+(12+T.length*20)*e;let z=x-32*e;if(E.mode==="strike"&&!E.boss?.dead){let N=Math.max(0,Et[19]-E.sMax),O=(a?200:260)*e;ds(t-O/2,z+22*e,O,3*e,E.sMax/Et[19],me.a),N>0&&ct(rt("벙커까지 {0} km",Zl(N)),t,z+41*e,a?13:14,me.d,"center"),x=z+62*e}E.mode==="survive"&&E.wave&&ct(rt("{0}차 공격  남은 적 {1}",E.wave,nn.filter(N=>!N.dead).length),t,z+36*e,15,me.a,"center"),E.mode==="survive"&&(x=z+58*e),o?ct(Xi(E.t),Zt-h,c+66*e,16,me.d,"right"):ct(Xi(E.t),Zt-h,c+(a?60:16)*e,a?17:22,me.w,"right")}let A=E.radio[0];if(A)if(A.t+=n,A.t>A.dur)E.radio.shift();else{let b=a?15:18.5,T=oe(A.t*5)*oe((A.dur-A.t)*4),z=b*1.32*e,N=x+(a?6:14)*e,O=JM(`${A.who}  ${A.txt}`,b,o?Zt-28*e:a?Zt*.42:Math.min(Zt*.5,760*e));O.forEach((X,G)=>{if(G)return ct(X,t,N+G*z,b,me.w,"center",T);let ue=Se.measureText(X).width,K=Se.measureText(A.who).width,ye=t-ue/2;if(et.rtl)return ct(A.who,ye+ue,N,b,A.foe?me.r:me.a,"right",T),ct(X.slice(A.who.length).trimStart(),ye+ue-K-Se.measureText("  ").width,N,b,me.w,"right",T);ct(A.who,ye,N,b,A.foe?me.r:me.a,"left",T),ct(X.slice(A.who.length).trimStart(),ye+K+Se.measureText("  ").width,N,b,me.w,"left",T)}),x=N+O.length*z}let S=Math.max(on*(a?.36:.3),x+24*e);E.sectT>0&&!a&&ct(E.sect,t,Math.max(on*.24,x+26*e),34,me.w,"center",oe(E.sectT,0,1)*oe((4-E.sectT)*2,0,1));let C=a?14:16.5,I=o?on*.7:a?c+86*e:i+92*e;for(let b of[...E.feed].reverse().slice(a?-3:-5)){b.t+=n;let T=oe(b.t*8)*oe((3.6-b.t)*1.6);T>0&&(ct((b.pts?Kl(`+${b.pts}`)+"  ":"")+b.txt,(a?Zt-h:t+120*e)+(1-oe(b.t*6))*24*e,I,C,b.col,a?"right":"left",T),I+=C*1.4*e)}E.feed=E.feed.filter(b=>b.t<3.7);let w=Math.sin(E.time*14)>-.2;if(E.threat){w&&ct("미사일 접근",t,S,26,me.r,"center"),ct(rt(a?"{0} m   플레어":"{0} m   X 플레어",Math.round(E.threat)),t,S+22*e,15,me.w,"center");for(let b of si)if(!b.friendly&&!b.lost){let T=Fs(b.pos),z=T.x-t,N=T.y-i;T.b&&(z=-z,N=-N);let O=Math.atan2(N,z),X=b.pos.distanceTo(M.pos),G=120*e;Sr(t,i,G,O-.16,O+.16,me.r,3+4*oe(1-X/2500)),T.b||wi([[T.x-8*e,T.y],[T.x,T.y-8*e],[T.x+8*e,T.y],[T.x,T.y+8*e],[T.x-8*e,T.y]],me.r,2)}}else E.pull>0&&w?ct("상승",t,S,30,me.r,"center"):M.out&&w?ct("작전 구역 이탈",t,S,26,me.r,"center"):E.expo>.02&&(ct("레이더 노출",t,S,22,me.a,"center"),ds(t-80*e,S+9*e,160*e,5*e,E.expo,me.r));M.dead&&(ct(M.why==="rock"?"지형 충돌":"격추당함",t,on*.4,44,me.r,"center",oe(M.dead*2)),ct("곧 다시 출격합니다",t,on*.4+32*e,17,me.w,"center",oe(M.dead*2-1))),M.guide&&!M.dead&&!(E.count>0)&&ct(a?"조이스틱을 밀면 직접 조종합니다":"마우스나 A D 키를 움직이면 직접 조종합니다",t,o?on-66*e:on*(a?.95:.68),a?15:18,me.a,"center")}var tn=(()=>{let n={on:!1,up:!1,ins:{t:0,r:0,b:0,l:0},u:1,x:0,y:0,tx:0,ty:0,held:new Set,specs:[],pad:null,shown:null},e=document.documentElement,t=Tt("deck"),i=Xs.has("touch"),s=()=>matchMedia("(pointer: coarse)").matches,r={gun:["기총","act","hold"],boost:["가속","drive","hold"],msl:["미사일","act","tap"],bomb:["폭탄","act","tap"],flare:["플레어","act","tap"],brake:["감속","drive","hold"],next:["표적","act","tap"],back:["뒤 보기","view","hold"],cam:["시점","view","tap"],pause:["정지","sys","tap"]},a=new Set(["gun","msl","bomb","flare","next"]);n.layout=(m,p,_,v,x,A=!0)=>{let S=[],C=(X,G,ue,K)=>S.push({id:X,x:G,y:ue,r:K}),I=(X,G,ue,K,ye=36)=>S.push({id:X,x:G,y:ue,w:K*v,h:ye*v}),w=72*v,b=_?54*v:0,T=_?b+(p-x.b-b)/2+100*v:p-x.b-12*v,z=m-x.r-(_?8:14)*v-220*v,N=T-200*v,O={x:x.l+(_?12:20)*v+w,y:_?b+(p-x.b-b)/2:p-x.b-16*v-w,r:w};if(A?(C("gun",z+172*v,N+154*v,41*v),C("boost",z+84*v,N+164*v,33*v),C("msl",z+180*v,N+62*v,32*v),C("flare",z+104*v,N+92*v,26*v),C("bomb",z+34*v,N+104*v,26*v)):C("boost",z+164*v,N+140*v,46*v),_){let X=A?[["brake",80],["next",62],["back",68],["cam",62],["pause",62]]:[["brake",80],["back",76],["cam",76],["pause",76]],G=X.reduce((ye,k)=>ye+k[1]*v,0),ue=(m-24*v-G)/(X.length-1),K=12*v;for(let[ye,k]of X)I(ye,K+k*v/2,32*v,k),K+=k*v+ue}else{let X=m-x.r-12*v;for(let[G,ue]of[["pause",56],["cam",56],["back",68]])I(G,X-ue*v/2,x.t+28*v,ue,34),X-=(ue+8)*v;I("brake",O.x,O.y-w-28*v,84,34),A&&I("next",z+112*v,N+38*v,62,32)}return{pad:O,s:S}},n.draw=(m,p)=>{let _={};m.replaceChildren();let v=document.createElement("div");v.className="dpad",v.style.cssText=`left:${p.pad.x-p.pad.r}px;top:${p.pad.y-p.pad.r}px;width:${p.pad.r*2}px;height:${p.pad.r*2}px`,v.innerHTML='<svg viewBox="0 0 144 144"><circle class="base" cx="72" cy="72" r="68"/><circle class="well" cx="72" cy="72" r="47"/><path data-d="u" d="M72 9l10 12H62z"/><path data-d="d" d="M72 135l10-12H62z"/><path data-d="l" d="M9 72l12-10v20z"/><path data-d="r" d="M135 72l-12-10v20z"/><g class="nub"><circle cx="72" cy="72" r="25"/><circle class="cap" cx="72" cy="72" r="16"/></g></svg>',m.append(v),_.pad=v;for(let x of p.s){let A=document.createElement("div"),S=x.r?x.r*2:x.w,C=x.r?x.r*2:x.h;A.className=`tb k-${r[x.id][1]}${x.r?"":" pill"}`,A.style.cssText=`left:${x.x-S/2}px;top:${x.y-C/2}px;width:${S}px;height:${C}px;font-size:${(x.r?oe(x.r*.44,12.5,19):13.5*n.u).toFixed(1)}px`;let I=document.createElement("b");if(I.textContent=rt(r[x.id][0]),A.append(I),["msl","bomb","flare"].includes(x.id)){let w=document.createElement("i");A.append(w)}m.append(A),_[x.id]=A}return _},n.fit=()=>{let m=getComputedStyle(Tt("safe")),p=innerWidth,_=innerHeight,v=S=>parseFloat(m[S])||0;n.ins={t:v("paddingTop"),r:v("paddingRight"),b:v("paddingBottom"),l:v("paddingLeft")},n.up=_>p*1.05;let x=n.on&&E.state==="play"&&!E.over;n.shown=x,n.u=n.up?oe(Math.min(p/390,_/700),.8,1.45):oe(_/390,.78,1.35);let A=n.up?Math.round(oe(_*.4,276*n.u,330*n.u)+n.ins.b):0;if(document.body.classList.toggle("touch",n.on),t.hidden=!x,t.className=n.up?"up":"side",e.style.setProperty("--deck",(x?A:0)+"px"),t.style.height=n.up?A+"px":"100%",n.clear(),x){let S=n.layout(p,n.up?A:_,n.up,n.u,n.ins,E.mode!=="race");n.specs=S.s,n.pad=S.pad,n.el=n.draw(t,S),n.txt={}}},n.set=m=>{n.on!==m&&(n.on=m,za())},n.full=()=>{if(!(!n.on||document.fullscreenElement||/iPhone|iPad|Macintosh/.test(navigator.userAgent)))try{e.requestFullscreen?.({navigationUI:"hide"})?.catch?.(()=>{})}catch{}};let o=new Map;n.clear=()=>{o.clear(),n.tx=n.ty=0,n.held.clear(),h()};let l=(m,p,_)=>m.r?Math.hypot(p-m.x,_-m.y)-m.r:Math.max(Math.abs(p-m.x)-m.w/2,Math.abs(_-m.y)-m.h/2),c=(m,p)=>{let _=n.specs.map(v=>[v,l(v,m,p)]).filter(v=>v[1]<13*n.u).sort((v,x)=>v[1]-x[1]);return _.length?_[0][1]<=0||!_[1]||!_[0][0].r||!_[1][0].r?[_[0][0].id]:[_[0][0].id,_[1][0].id]:[]},u=(m,p)=>{let _=(m-n.pad.x)/n.pad.r,v=(p-n.pad.y)/n.pad.r,x=Math.hypot(_,v);if(x<.16){n.tx=n.ty=0;return}let A=oe((x-.16)/.62)/x;_*=A,v*=A,Math.abs(v)<Math.abs(_)*.36?v=0:Math.abs(_)<Math.abs(v)*.36&&(_=0),n.tx=oe(_*1.12,-1,1),n.ty=oe(v*1.12,-1,1)},h=()=>{if(!n.el)return;for(let p of n.specs)n.el[p.id]?.classList.toggle("down",n.held.has(p.id));let m={l:n.tx<-.2,r:n.tx>.2,u:n.ty<-.2,d:n.ty>.2};n.el.pad.querySelectorAll("[data-d]").forEach(p=>p.classList.toggle("lit",m[p.dataset.d])),n.el.pad.querySelector(".nub").setAttribute("transform",`translate(${(n.tx*22).toFixed(1)} ${(n.ty*22).toFixed(1)})`)},f=()=>{n.held.clear();let m=!1;for(let p of o.values())p.pad?m=!0:p.ids.forEach(_=>n.held.add(_));m||(n.tx=n.ty=0),h()},d=m=>{if(m==="pause")return zr(!0);m==="cam"?(Ge.mode=(Ge.mode+1)%3,Ge.init=!1,Ks(rt("시점: {0}",rt(P0[Ge.mode])))):Ae[m]=!0},g=m=>{let p=t.getBoundingClientRect();return[m.clientX-p.left,m.clientY-p.top]};t.addEventListener("pointerdown",m=>{if(m.preventDefault(),!Zi())return;let[p,_]=g(m);try{t.setPointerCapture(m.pointerId)}catch{}let v={pad:![...o.values()].some(A=>A.pad)&&Math.hypot(p-n.pad.x,_-n.pad.y)<n.pad.r*1.3,ids:[]};if(!v.pad||y(p,_)){let A=c(p,_);A.length&&(v.pad=!1,v.ids=A)}o.set(m.pointerId,v),v.pad&&u(p,_),f();let x=v.ids.filter(A=>r[A][2]==="tap");v.ids.length&&navigator.vibrate?.(10),x.forEach(d)});let y=(m,p)=>n.specs.some(_=>l(_,m,p)<=0);t.addEventListener("pointermove",m=>{let p=o.get(m.pointerId);if(!p)return;m.preventDefault();let[_,v]=g(m);if(p.pad)u(_,v);else{let x=c(_,v).filter(A=>r[A][2]==="hold"||p.ids.includes(A));p.ids=x}f()});for(let m of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(m,p=>{o.delete(p.pointerId)&&f()});for(let m of["touchstart","touchmove","gesturestart"])t.addEventListener(m,p=>{p.cancelable&&p.preventDefault()},{passive:!1});return addEventListener("pointerdown",m=>{m.pointerType==="touch"?n.set(!0):m.pointerType==="mouse"&&!i&&!s()&&n.set(!1)},!0),document.addEventListener("visibilitychange",()=>{document.hidden&&Zi()&&zr(!0)}),n.read=m=>{if(!n.on)return;let p=1-Math.exp(-(n.tx||n.ty?9*ot.sens:13)*m);if(n.x+=(n.tx-n.x)*p,n.y+=(n.ty-n.y)*p,Math.abs(n.x)<.02&&!n.tx&&(n.x=0),Math.abs(n.y)<.02&&!n.ty&&(n.y=0),(n.x||n.y)&&(M.guide=!1),!M.guide&&!M.out&&!M.dead&&!Ae.roll&&!Ae.pitch){Ae.mouse=!0;let _=Math.max(Math.abs(n.x),Math.abs(n.y)),v=Math.atan2(M.fwd.z,M.fwd.x)+Math.sign(n.x)*Math.abs(n.x)**1.6*.6*E.D.turn,x=Math.asin(oe(M.fwd.y,-1,1)),A=oe(-n.y*(ot.invert?-1:1)*.85,x-.55,x+.55);if(ot.diff!=="hard")for(let S of[.6,1.1,1.7]){let C=M.pos.y+M.vel.y*S-At(M.pos.x+M.vel.x*S,M.pos.z+M.vel.z*S);if(C<16){A=Math.max(A,x+oe((16-C)/60,0,.45));break}}M.aim.set(Math.cos(A)*Math.cos(v),Math.sin(A),Math.cos(A)*Math.sin(v)),(n.held.has("gun")||M.auto&&M.auto===Tn&&Tn.air)&&Tn&&!Tn.dead&&Tn.d<1900&&(Ac(Tn,M.pos,Tc+M.v,ut).sub(M.pos).normalize(),ut.dot(M.fwd)>.95&&M.aim.lerp(ut,(ot.diff==="hard"?.45:.85)*(1-.65*_)).normalize())}for(let _ of["gun","boost","brake","back"])n.held.has(_)&&(Ae[_]=!0)},n.sync=()=>{let m=n.on&&E.state==="play"&&!E.over,p=E.mode!=="race";if(document.body.classList.toggle("paused",E.paused),(m!==n.shown||m&&p!==n.arms)&&(n.arms=p,za()),!m)return;let _=(v,x,A,S)=>{let C=n.el[v],I=`${x}|${A}|${S}`;!C||n.txt[v]===I||(n.txt[v]=I,x!==""&&(C.querySelector("i").textContent=x),C.classList.toggle("off",A),C.classList.toggle("hot",S))};_("msl",E.D.freeMsl?"∞":M.msl,!M.msl,Dn>=1&&!!Tn&&M.msl>0),_("bomb",M.bomb,!M.bomb,!1),_("flare",M.flare,!M.flare,!!E.threat&&M.flare>0&&Math.sin(E.time*14)>0),_("gun","",M.jam,!1),_("boost","",M.lockout||M.boost<1,!1)},n.on=i||s(),n})();function za(){tn.fit(),ac(!0),N0()}var po={touch:[["drive","비행",[["조이스틱","위는 상승, 아래는 하강, 좌우는 선회. 끝까지 밀수록 크게 꺾이고, 손을 떼면 수평으로 돌아옵니다"],["가속","애프터버너. 벽과 지면 가까이 날면 빨리 찹니다"],["감속","급선회하거나 적을 앞으로 보낼 때"]]],["act","무기",[["기총","누르는 동안 발사. 쉬움과 보통에서는 표적이 조준선 가까이 오면 저절로 나갑니다"],["미사일","버튼이 붉게 켜지면 유도됩니다"],["폭탄","하늘색 원에 떨어집니다"],["플레어","날아오는 미사일을 속입니다"],["표적","다음 표적 고르기"]]],["view","시야",[["시점","추적, 근접 추적, 조종석"],["뒤 보기","누르는 동안 뒤를 봅니다"],["작은 지도","누르면 게임이 멈추고 전체 지도가 열립니다. 다시 누르면 닫힙니다"]]],["sys","게임",[["정지","일시 정지"]]]],keys:{KeyW:["drive","기수 ↓"],KeyS:["drive","기수 ↑"],KeyA:["drive","왼쪽"],KeyD:["drive","오른쪽"],ArrowUp:["drive","기수 ↓"],ArrowDown:["drive","기수 ↑"],ArrowLeft:["drive","왼쪽"],ArrowRight:["drive","오른쪽"],ShiftLeft:["drive","가속"],ShiftRight:["drive","가속"],KeyQ:["drive","감속"],Space:["act","기총"],KeyF:["act","미사일"],KeyG:["act","폭탄"],KeyX:["act","플레어"],KeyR:["act","표적"],Tab:["act","표적"],KeyC:["view","시점"],KeyB:["view","뒤 보기"],KeyN:["view","지도"],Escape:["sys","정지"],KeyM:["sys","소리"]},mouse:{left:["act","기총"],right:["act","미사일"],move:["drive","기체 방향"]},groups:[["drive","비행",[["마우스","노란 원을 움직이면 기체가 따라갑니다"],["A|D","좌우 선회"],["W|S","기수 내리기, 올리기"],["Shift","애프터버너. 벽과 지면 가까이 날면 빨리 찹니다"],["Q","감속. 급선회하거나 적을 앞으로 보낼 때"],["방향키","W A S D와 같음"]]],["act","무기",[["왼쪽 버튼|Space","기총. 쉬움과 보통에서는 표적이 조준선 가까이 오면 저절로 나갑니다"],["오른쪽 버튼|F","미사일. 표적 테두리가 붉어지면 유도됩니다"],["G","폭탄. 하늘색 원에 떨어집니다"],["X","플레어. 날아오는 미사일을 속입니다"],["R|Tab","표적 바꾸기"]]],["view","시야",[["C","시점 바꾸기"],["B","누르는 동안 뒤 보기"],["N","전체 지도 열기, 닫기. 보는 동안 게임이 멈춥니다"]]],["sys","게임",[["Esc","일시 정지"],["M","소리 끄기, 켜기"]]]],pad:[["drive","왼쪽 스틱","조종"],["drive","RB","애프터버너"],["drive","LB","감속"],["act","RT","기총"],["act","A","미사일"],["act","B","폭탄"],["act","X","플레어"],["act","Y","표적"],["view","LT","뒤 보기"],["view","Back","시점"],["sys","Start","일시 정지"]]},k0={draw:null};(()=>{let n=(x,A,S=1)=>({c:x,l:A,w:S}),e=x=>[...x].map(A=>n("Key"+A,A)),t=[[n("Escape","Esc"),...[..."1234567890"].map(x=>n("Digit"+x,x)),n("","-"),n("","="),n("","←",2)],[n("Tab","Tab",1.5),...e("QWERTYUIOP"),n("","["),n("","]"),n("","\\",1.5)],[n("","Caps",1.75),...e("ASDFGHJKL"),n("",";"),n("","'"),n("","Enter",2.25)],[n("ShiftLeft","Shift",2.25),...e("ZXCVBNM"),n("",","),n("","."),n("","/"),n("ShiftRight","Shift",2.75)],[n("","Ctrl",1.5),n("","Win",1.25),n("","Alt",1.25),n("Space","Space",6.5),n("","한/영",1.5),n("","Alt",1.5),n("","Ctrl",1.5)]],i=(x,A,S)=>{let C=document.createElement(x);return A&&(C.className=A),S!==void 0&&(C.textContent=S),C},s=Tt("keymap"),r=({c:x,l:A,w:S})=>{let C=po.keys[x],I=i("div","key"+(C?" on k-"+C[0]:""));return I.style.flexGrow=S,x&&(I.dataset.code=x),I.append(i("b","",A)),C&&I.append(i("span","",C[1])),I},a=i("div","kb");a.setAttribute("aria-hidden","true");for(let x of t){let A=i("div","kr");A.append(...x.map(r)),a.append(A)}let o=i("div","kside");o.setAttribute("aria-hidden","true");let l=po.mouse,c=i("div","mouse");c.innerHTML='<svg viewBox="0 0 100 132"><path class="k-'+l.left[0]+'" d="M47 4C22 4 8 20 8 44v14h39z"/><path class="k-'+l.right[0]+'" d="M53 4c25 0 39 16 39 40v14H53z"/><path class="body" d="M8 64h84v22c0 26-17 42-42 42S8 112 8 86z"/><rect x="45" y="20" width="10" height="24" rx="5"/><path class="mv k-'+l.move[0]+'" d="M50 76l7 9h-14zM50 116l7-9h-14zM30 96l9-7v14zM70 96l-9-7v14z"/></svg>';for(let x of["left","right","move"]){let A=i("p","m-"+x+" t-"+l[x][0]);A.append(i("small","",{left:"왼쪽 버튼",right:"오른쪽 버튼",move:"움직이기"}[x]),i("b","",l[x][1])),c.append(A)}let u=i("div","arrows"),h=()=>i("i");u.append(h(),r(n("ArrowUp","↑")),h(),r(n("ArrowLeft","←")),r(n("ArrowDown","↓")),r(n("ArrowRight","→"))),o.append(c,u);let f=i("div","kbwrap");f.dir="ltr",f.append(a,o);let d=x=>{let A=i("div","kgroups");for(let[S,C,I]of x){let w=i("section"),b=i("dl");w.append(i("h3","t-"+S,C),b);for(let[T,z]of I){let N=i("dt");T.split("|").forEach(O=>N.append(i("kbd","k-"+S,O))),b.append(N,i("dd","",z))}A.append(w)}return A},g=i("section","pad"),y=i("ul");g.append(i("h3","","게임패드"),y);for(let[x,A,S]of po.pad){let C=i("li");C.append(i("kbd","k-"+x,A),document.createTextNode(S)),y.append(C)}let m=i("div","for-keys"),p=i("div","for-touch"),_=i("div","demo");_.setAttribute("aria-hidden","true"),m.append(f,d(po.groups)),p.append(_,i("p","note","버튼 두 개 사이를 누르면 두 개가 함께 눌립니다. 휴대폰을 돌리면 화면 배치가 바뀝니다."),d(po.touch)),s.append(m,p,g),k0.draw=()=>{_.style.width="";let x=Math.min(_.clientWidth||0,innerHeight<480?300:460);if(!x)return;let A=x/390,S=290*A,C=tn.u;_.style.width=x+"px",_.style.height=S+"px",tn.u=A,tn.draw(_,tn.layout(x,S,!0,A,{t:0,r:0,b:0,l:0})),tn.u=C};let v=(x,A)=>{if(Tt("help").hidden)return;let S=s.querySelector(`[data-code="${x.code}"]`);S&&(A&&["Space","ArrowUp","ArrowDown","Tab"].includes(x.code)&&!(x.target.closest?.("button")&&x.code!=="Tab")&&x.code!=="Tab"&&x.preventDefault(),S.classList.toggle("down",A))};addEventListener("keydown",x=>v(x,!0)),addEventListener("keyup",x=>v(x,!1)),addEventListener("blur",()=>s.querySelectorAll(".down").forEach(x=>x.classList.remove("down")))})();var Ci=(()=>{let n={sel:"strike",busy:!1},e=["strike","survive","race","free"],t=Tt("title"),i=Tt("cursor"),s=a=>t.querySelector(`[data-mode="${a}"]`),r={strike:{go:"출격",note:330,shots:["low","wing"],text:"능선 위에는 미사일이 기다립니다. 협곡 바닥으로 숨어 60 km를 날아가 요새를 무너뜨리십시오."},race:{go:"출발",note:660,shots:["chase","flyby"],text:"관문을 놓치면 2초가 더해집니다. 벽과 바닥에 붙어 날수록 애프터버너가 빨리 찹니다."},survive:{go:"교전",note:440,shots:["front","wing"],text:"한 번 추락하면 끝납니다. 공격을 막아낼 때마다 기체를 고치고 무장을 다시 채웁니다."},free:{go:"이륙",note:550,shots:["over","flyby"],text:"적도 미사일도 없습니다. 바위 아치와 철교 아래로 마음껏 날아 보십시오."}};return n.list=()=>s("strike").offsetTop!==s("race").offsetTop,n.place=()=>{let a=s(n.sel);if(!a.offsetWidth)return;let o=n.list()?et.rtl?a.offsetLeft+10:a.offsetLeft+a.offsetWidth-i.offsetWidth-10:a.offsetLeft+(a.offsetWidth-i.offsetWidth)/2,l=n.list()?a.offsetTop+(a.offsetHeight-i.offsetHeight)/2:a.offsetTop-i.offsetHeight-(innerHeight>480?12:4);i.style.transform=`translate(${o}px, ${l}px)`},n.pick=(a,o)=>{let l=a!==n.sel;n.sel=a,t.dataset.sel=a;for(let c of e){let u=s(c),h=c===a;u.setAttribute("aria-current",h),u.tabIndex=h?0:-1}Tt("brief").textContent=rt(r[a].text),Tt("go-t").textContent=rt(r[a].go),n.place(),!o&&(s(a).focus({preventScroll:!0}),l&&(Ge.shot=null,n.i=0,ht.fade=Math.max(ht.fade,.45),Ed().then(()=>{mt.beep(r[a].note,.06,.05,"triangle"),mt.beep(r[a].note*1.5,.09,.04,"triangle",.05)}).catch(()=>{})))},n.move=a=>n.pick(e[(e.indexOf(n.sel)+a+e.length)%e.length]),n.level=a=>{let o=["easy","normal","hard"],l=o[oe(o.indexOf(ot.diff)+a,0,2)];l!==ot.diff&&(Hd("diff",l),mt.ready&&mt.beep(500,.05,.04,"triangle"))},n.start=()=>{n.busy||(n.busy=!0,Ed(),t.classList.add("launch"),setTimeout(()=>{n.busy=!1,t.classList.remove("launch"),H0(n.sel)},matchMedia("(prefers-reduced-motion: reduce)").matches?0:380))},n.tap=a=>{n.busy||(a===n.sel?n.start():n.pick(a))},n.shot=()=>{let a=r[n.sel].shots;return n.i=((n.i??-1)+1)%a.length,a[n.i]},n.key=a=>{if(t.hidden||$t.open||a.target.tagName==="SELECT"||a.ctrlKey||a.altKey||a.metaKey)return!1;if(n.busy)return a.preventDefault(),!0;let o=({ArrowRight:1,KeyD:1,ArrowLeft:-1,KeyA:-1}[a.code]||0)*(et.rtl?-1:1),l={ArrowDown:1,KeyS:1,ArrowUp:-1,KeyW:-1}[a.code]||0;if(o||l){a.preventDefault();let c=n.list(),u=c?l:o,h=c?o:-l;return u?n.move(u):n.level(h),!0}return["Enter","NumpadEnter","Space"].includes(a.code)&&(document.activeElement===document.body||!document.activeElement)?(a.preventDefault(),n.start(),!0):!1},n.open=()=>{n.pick(n.sel,!0),s(n.sel).focus({preventScroll:!0})},new ResizeObserver(()=>{i.style.transition="none",n.place(),requestAnimationFrame(()=>i.style.transition="")}).observe(Tt("modes")),n})(),Js=new Set,$t={open:null,hideHud:!1,busy:!1},Zi=()=>E.state==="play"&&!E.paused&&!E.over,Cc=()=>{if(tn.on)return tn.full();try{Na.requestPointerLock?.({unadjustedMovement:!0})?.catch?.(()=>{try{Na.requestPointerLock()?.catch?.(()=>{})}catch{}})}catch{}};document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&Zi()&&zr(!0)});addEventListener("mousemove",n=>{if(tn.on||!Zi()||M.dead||Math.abs(n.movementX)>400||Math.abs(n.movementY)>400||M.guide&&(E.count>0||performance.now()-M.g0<700)||M.guide&&(M.gm+=Math.abs(n.movementX)+Math.abs(n.movementY))<40)return;M.guide=!1,Ae.mouse=!0;let e=.00135*ot.sens*(De.fov/65);if(Pe.set(1,0,0).applyQuaternion(De.quaternion),ut.set(0,1,0).applyQuaternion(De.quaternion),Ae.back)return;M.aim.applyAxisAngle(ut,-n.movementX*e).applyAxisAngle(Pe,-n.movementY*e*(ot.invert?-1:1));let t=Math.acos(oe(M.aim.dot(M.fwd),-1,1)),i=Ge.mode===2?.5:.62;t>i&&(Pe.copy(M.fwd),M.aim.copy(pc(Pe,M.aim,i))),M.aim.normalize()});addEventListener("mousedown",n=>{tn.on||!Zi()||n.target!==Na||(document.pointerLockElement||Cc(),n.button===0&&Js.add("LMB"),n.button===2&&(Ae.msl=!0))});addEventListener("mouseup",n=>{n.button===0&&Js.delete("LMB")});addEventListener("contextmenu",n=>n.preventDefault());addEventListener("keydown",n=>{if(["Space","ArrowUp","ArrowDown","Tab"].includes(n.code)&&Zi()&&n.preventDefault(),!n.repeat){if($t.map){(n.code==="Escape"||n.code==="KeyN")&&(n.preventDefault(),O0());return}if(n.code==="KeyN"&&Zi())return Od();if(n.code==="Escape"){if($t.open)return wo();E.state==="play"&&!E.over&&zr(!E.paused);return}if(n.code==="KeyM"){_n.setMuted(!_n.muted),Ks(_n.muted?"소리 끔":"소리 켬");return}Ci.key(n)||!Zi()||(Js.add(n.code),n.code==="KeyF"&&(Ae.msl=!0),n.code==="KeyG"&&(Ae.bomb=!0),n.code==="KeyX"&&(Ae.flare=!0),(n.code==="KeyR"||n.code==="Tab")&&(Ae.next=!0),n.code==="KeyC"&&(Ge.mode=(Ge.mode+1)%3,Ge.init=!1,Ks(rt("시점: {0}",rt(P0[Ge.mode])))))}});addEventListener("keyup",n=>Js.delete(n.code));addEventListener("blur",()=>{Js.clear(),Zi()&&!Xs.has("dev")&&zr(!0)});var $p={};function tb(n){if(E.mode==="menu"||E.over||$t.bot)return;let e=(...s)=>s.some(r=>Js.has(r))?1:0,t=ot.invert?-1:1;Ae.pitch=e("KeyS","ArrowDown")-e("KeyW","ArrowUp"),Ae.roll=e("KeyD","ArrowRight")-e("KeyA","ArrowLeft"),Ae.yaw=0,Ae.boost=!!e("ShiftLeft","ShiftRight"),Ae.brake=!!e("KeyQ"),Ae.gun=!!e("LMB","Space"),Ae.back=!!e("KeyB");let i=[...navigator.getGamepads?.()||[]].find(s=>s&&s.connected&&s.mapping==="standard");if(i){let s=c=>Math.abs(c)<.14?0:(c-Math.sign(c)*.14)/.86,r=c=>i.buttons[c]?.value>.4,a=c=>{let u=r(c),h=u&&!$p[c];return $p[c]=u,h},o=s(i.axes[0]),l=s(i.axes[1]);(o||l)&&(Ae.roll=o,Ae.pitch=l*t,Ae.mouse=!1),r(7)&&(Ae.gun=!0),r(5)&&(Ae.boost=!0),r(4)&&(Ae.brake=!0),(r(10)||r(6))&&(Ae.back=!0),a(0)&&(Ae.msl=!0),a(1)&&(Ae.bomb=!0),a(2)&&(Ae.flare=!0),a(3)&&(Ae.next=!0),a(9)&&zr(!0),a(8)&&(Ge.mode=(Ge.mode+1)%3,Ge.init=!1)}tn.read(n)}var Pc=n=>["title","pause","result"].forEach(e=>Tt(e).hidden=e!==n);function zr(n){E.state!=="play"||E.over||n===E.paused||(E.paused=n,Js.clear(),tn.clear(),Pc(n?"pause":null),Tt("pause-obj").textContent=rt(E.objective),n?(mt.gun(0),mt.lock(0),document.exitPointerLock?.(),Tt("resume").focus()):(wo(),Cc(),_n.ctx?.resume?.()))}function Od(){E.state!=="play"||E.over||$t.map||($t.map={resume:!E.paused,armed:!1},E.paused=!0,Js.clear(),tn.clear(),mt.gun(0),mt.lock(0),document.exitPointerLock?.(),Tt("map").hidden=!1,B0())}function O0(){let n=$t.map;n&&($t.map=null,Tt("map").hidden=!0,n.resume&&(E.paused=!1,Cc(),_n.ctx?.resume?.()))}addEventListener("pointerdown",n=>{let e=$t.mini;!tn.on||!e||!Zi()||Math.hypot(n.clientX-e.x,n.clientY-e.y)>e.r*1.15||(n.preventDefault(),n.stopPropagation(),Od())},!0);Tt("map").addEventListener("pointerdown",()=>{$t.map&&($t.map.armed=!0)});Tt("map").addEventListener("click",n=>{n.stopPropagation(),($t.map?.armed||n.detail===0)&&O0()});addEventListener("resize",()=>{$t.map&&requestAnimationFrame(B0)});function nb(n){$t.open=n,Tt(n).hidden=!1,yc(),n==="help"&&k0.draw(),Tt(n).querySelector(n==="help"?"h2":"button")?.focus()}function wo(){$t.open&&(Tt($t.open).hidden=!0),$t.open=null}var Ed=async()=>{_n.vol=ot.vol,await _n.init(),mt.init()};function H0(n){Ed(),Pc(null),wo(),ht.fade=1,Ae.mouse=!0,$t.last=n,$M(n),Cc(),document.activeElement?.blur()}function V0(){E.mode="menu",R0(),z0(),Object.assign(E,{state:"menu",paused:!1,over:null,radio:[],feed:[],trig:[],slowT:0,arena:null,count:0,near:0}),E.s=1200,Ro(1200),Ge.shot=null,ht.fade=1,ht.dmgT=0,document.exitPointerLock?.(),G0(),Pc("title"),Ci.open()}function ib(n){E.over===n&&(document.exitPointerLock?.(),Tt("r-title").textContent=rt(n.mode==="strike"?n.win?"임무 완료":"임무 실패":n.mode==="race"?"완주":"전투 종료"),Tt("r-sub").textContent=rt(n.best?"새로운 최고 기록입니다.":n.win||n.mode!=="strike"?"수고하셨습니다.":"세 번 넘게 추락했습니다. 난이도는 메인 화면에서 낮출 수 있습니다."),Tt("r-rank").textContent=n.rank,Tt("r-rank").className=n.rank,Tt("r-rows").replaceChildren(...n.rows.flatMap(([e,t])=>{let i=document.createElement("dt"),s=document.createElement("dd");return i.textContent=rt(e),s.textContent=t,[i,s]})),Pc("result"),Tt("again").focus())}var sb={easy:"기총과 플레어가 저절로 나가고 미사일은 무제한입니다. 애프터버너가 아주 빨리 차고, 기체가 잘 돌며 벽을 알아서 피합니다. 받는 피해도 크게 줄어듭니다. 점수 0.2배.",normal:"표적이 조준선 가까이 오면 기총이 저절로 나갑니다. 애프터버너와 무기가 빨리 찹니다. 벽을 피하도록 도와주지만 정면으로 부딪치면 추락합니다. 점수 1배.",hard:"보조 없이 직접 조종하고 직접 쏩니다. 작전에서 네 번 추락하면 실패합니다. 점수 5배."},rb={easy:"자동 기총과 플레어, 미사일 무제한, 점수 0.2배",normal:"자동 기총, 빠른 무기 충전, 점수 1배",hard:"보조 없이 직접 조종, 점수 5배"};function yc(){document.querySelectorAll("[data-opt]").forEach(n=>{let e=n.dataset.opt;n.classList.contains("seg")?n.querySelectorAll("button").forEach(t=>t.setAttribute("aria-pressed",t.dataset.v===ot[e])):n.type==="checkbox"?n.checked=ot[e]:n.value=ot[e]}),Tt("diff-note").textContent=rt(sb[ot.diff]),Tt("level-note").textContent=rt(rb[ot.diff])}function G0(){let n=ot.best;for(let e of document.querySelectorAll("[data-best]")){let t=n[e.dataset.best];e.textContent=t?e.dataset.best==="race"?rt("최고 기록 {0}",Xi(t,2)):rt("최고 점수 {0}",t.toLocaleString(et.num)):""}}async function Hd(n,e){if(ot[n]=e,bc.save(),yc(),n==="lang"&&(et.set(e),yc(),G0(),Ci.pick(Ci.sel,!0),za(),!Tt("title").hidden&&!$t.open&&!et.keys&&Ci.open(),E.paused&&(Tt("pause-obj").textContent=rt(E.objective))),n==="vol"&&_n.setVol(e),(n==="quality"||n==="fps")&&(n==="quality"&&delete ot.auto,D0()),n==="diff"&&(E.D=Ud[e]),n==="time"&&bo.time!==e){$t.busy=!0;try{await n0(To[e].key),a0(e),await s0()}finally{$t.busy=!1}}}document.addEventListener("click",n=>{let e=n.target.closest("button");if(!e){n.target.classList?.contains("sheet")&&wo();return}if(!Ci.busy)if(e.dataset.mode)Ci.tap(e.dataset.mode);else if(e.id==="go")Ci.start();else if(e.id==="show-map")Od();else if(e.dataset.open)nb(e.dataset.open);else if("close"in e.dataset)wo();else if(e.dataset.v)Hd(e.parentNode.dataset.opt,e.dataset.v),n.detail&&e.closest("#title")&&Ci.open();else if(e.id==="resume")zr(!1);else if(e.id==="restart"||e.id==="again"){let t=$t.last;E.paused=!1,H0(t)}else(e.id==="quit"||e.id==="home")&&V0()});document.addEventListener("input",n=>{let e=n.target.dataset?.opt;e&&Hd(e,n.target.type==="checkbox"?n.target.checked:n.target.type==="range"?+n.target.value:n.target.value)});var $l=Ee(),nd=0,Kp=0,nc=0,Jp=0,id=0,sd=1,jp=0;function ab(n){if(M.dead||(id-=n,id>0))return;let e=M.agl;if(e>26||M.v<120)return;id=.022;let t=1-e/26,i=M.pos.x-M.fwd.x*14,s=M.pos.z-M.fwd.z*14,r=At(i,s),a=ii(i,s)<.05;for(let o of[-1,1])hn.add(i+M.right.x*o*3+Y(-1,1),r+.6,s+M.right.z*o*3+Y(-1,1),M.vel.x*.12+M.right.x*o*Y(6,16),Y(3,11)*t+1,M.vel.z*.12+M.right.z*o*Y(6,16),Y(.8,a?1.6:3),1.2,Y(5,9)*(.5+t),...a?[.82,.84,.84]:[.48,.31,.21],(a?.5:.42)*t,0,1.5,a?-5:.5)}function ob(n){M.dead||M.hp>45||Math.random()>n*40||hn.add(M.pos.x-M.fwd.x*6,M.pos.y-M.fwd.y*6,M.pos.z-M.fwd.z*6,M.vel.x*.35,M.vel.y*.35,M.vel.z*.35,Y(.8,1.6),.7,4.5,.09,.085,.08,.5,M.hp<20?.6:0,.8)}function lb(n){mM(n),yM(n),SM(n),IM(n),KM(n),ab(n),ob(n),oM(n,E.time),E.time+=n}function W0(n){requestAnimationFrame(W0);let e=VM();if(e&&n-nc<e)return;let t=Math.min(1,(n-nc)/1e3);nc=n,!($t.busy||$t.manual)&&(HM(t),q0(Math.min(t,.05),n/1e3))}function q0(n,e){let t=E.paused?0:n;E.slowT>0?(E.slowT-=n,E.slow=Rt(E.slow,.3,10,n)):E.slow=Rt(E.slow,1,4,n),t*=E.slow,E.count>0&&!E.paused&&(L0(t),E.time+=t),tn.sync(),E.paused||tb(n);let i=t>0&&!(E.count>0),s=t>.021?2:1;if(ri.begin(),i)for(let d=0;d<s;d++)d&&ri.begin(),lb(t/s);let r=M.v*M.q/E.D.turn/9.81*.45+M.up.y;Xe.pos.copy(M.pos),Xe.quat.copy(M.quat),Xe.vel.copy(M.vel),Xe.v=M.v,Xe.n=Rt(Xe.n,r,8,t),Xe.aoa=2+Math.max(0,Xe.n-1)*1.7,Xe.p=M.p,Xe.q=M.q*.5,Xe.r=M.r,Xe.ab=M.ab,Xe.thr=Rt(Xe.thr,Ae.brake?.35:Ae.boost&&M.ab>.1?.85:.72,5,t),gd(t,E.time),t>0&&(E.mode==="menu"||E.over?UM(t):M.dead?NM(t):Ge.mode===2?zM(t):LM(t),FM(t,E.time)),t>0&&lM(De,M.vel,t);for(let d of So)d.busy&&d.update(De.position,E.time);ri.end(),hn.draw(De),yn.uTime.value=wc.uTime.value=E.time,ht.dmgT=Rt(ht.dmgT||0,0,2.2,n),ht.dmg=oe(ht.dmgT+(M.hp<30&&!M.dead&&E.mode!=="menu"?.14+.08*Math.sin(E.time*6):0)),ht.gloc=Ge.mode===2?.35*zt(7,10,Xe.n):.12*zt(7.5,10,Xe.n),ht.fade=Rt(ht.fade,0,3,n);let a=E.mode!=="menu"&&!E.over&&!M.dead;ht.blur=a?.022*zt(250,400,M.v)+.01*M.ab:0,$l.copy(M.pos).addScaledVector(M.fwd,-13).project(De);let o=De.position.distanceTo(M.pos);if(ht.haze.set($l.x*.5+.5,$l.y*.5+.5,oe(3.4/o/Math.tan(De.fov*Bt/2),0,.3),$l.z<1&&$e.visible&&Ge.mode!==2?.35+.5*M.ab:0),t>0){let d=(o-jp)/t;jp=o,sd=Rt(sd,Math.abs(d)<500&&!a?340/(340+oe(d,-190,400)):1,6,t)}let l=9999,c=0;for(let d of Zs){let g=d.p.distanceTo(De.position);g<l&&(l=g,Pe.copy(d.p).applyMatrix4(De.matrixWorldInverse),c=Pe.x/Math.max(g,1))}let u=E.paused?0:1;_n.ok&&_n.update({dist:M.dead?2e3:o,thr:Xe.thr*u,ab:M.ab*u,interior:Ge.mode===2&&a,doppler:sd,mach:M.dead?.2:M.v/340*u,prox:E.near,fireAmt:l<2e3?.5*u:0,fireDist:l,firePan:c});{let d=nn.filter(m=>!m.dead&&m.air&&m.d<2600).length,g=nn.filter(m=>!m.dead&&!m.air&&m.d<1500).length,y=E.mode==="menu"?.12:E.over?.3:E.mode==="race"?.68:E.mode==="free"?.2:oe(.32+d*.2+g*.05+(E.threat?.25:0));mt.music.level=Rt(mt.music.level,y,.8,n)}let h=Ge.mode===2&&a;if(fs.userData.glass.forEach(d=>d.visible=!h),Gi.userData.head.visible=!h,h&&(Jp-=n)<0){Jp=.2;let d=Ld();g0.drawDisplays({...d,hdgRad:d.hdg*Bt,kts:M.v*e0,agl:(M.agl||0)*Qp,n:Xe.n,thr:Xe.thr,ab:M.ab,x:M.pos.x,z:M.pos.z,phase:E.threat?"MISSILE":"LOW LVL",tgtKm:Math.hypot(M.pos.x-cn.x,M.pos.z-cn.z)/1e3,secs:E.t,gbu:M.bomb,time:Xi(E.t),altLow:M.agl<25,overG:Xe.n>8.5})}let f=$e.visible;if(E.mode==="race"&&zn?.visible&&(zn.children[0].visible=!0),P_(De),N_(De),k_(),wt.setRenderTarget(Ys),wt.setClearColor(0,1),wt.clear(),h&&($e.visible=!1),wt.render(gt,De),h){$e.visible=f;let d=De.near,g=De.far;De.near=.03,De.far=60,De.updateProjectionMatrix(),De.layers.set(5),wt.setRenderTarget(Ys),wt.clearDepth(),wt.render(gt,De),De.layers.set(0),De.near=d,De.far=g,De.updateProjectionMatrix()}F_(),nd+=E.paused?0:n,(++Kp>=(Ln.skip||1)||E.paused)&&(eb(nd),nd=Kp=0)}(async()=>{if(et.scan(),et.nodes.forEach(i=>i()),!wt.capabilities.isWebGL2)throw new Error(rt("WebGL2 를 지원하지 않는 브라우저입니다."));if(!x_)throw new Error(rt("이 기기의 그래픽 칩은 지형 계산을 지원하지 않습니다."));Tr("바위 사진을 푸는 중",.08),await wr();let n=To[Xs.get("time")]?Xs.get("time"):ot.time;await b_(n);let e=()=>{wt.setRenderTarget(Ys),wt.compile(gt,De),wt.setRenderTarget(null)};I_(),C_(),L_(),z_(),a0(n),D0(),e(),Tr("협곡을 깎는 중",.3),await wr(),await R_(),Tr("햇빛을 계산하는 중",.6),await wr(),hM(),jM(),await s0(.6,.85),Tr("기체를 점검하는 중",.92),await wr(),Xs.has("nomerge")||BM();try{await Promise.race([Promise.all([document.fonts.load("600 20px 'Saira Semi Condensed'","0123"),document.fonts.load("600 20px 'Pretendard Variable'","협곡")]),new Promise(i=>setTimeout(i,1500))])}catch{}let t=["truck","fighter","heli","missile","bunker"].map(i=>{let s=Wn[i]();return s.position.copy(M.pos),gt.add(s),s});So[0].start().push(Ee(),0),hn.add(0,0,0,0,0,0,.1,1,1,1,1,1,1),ri.begin(),ri.line(0,0,0,1,1,1,1,1,1,1),ri.end(),e(),t.forEach(i=>gt.remove(i)),V0(),q0(.016,0),yc(),Tt("load").classList.add("done"),setTimeout(()=>Tt("load").remove(),1e3),za(),addEventListener("resize",za),addEventListener("orientationchange",()=>setTimeout(za,250)),requestAnimationFrame(i=>{nc=i,W0(i)}),window.__ready=!0})().catch(n=>{console.error(n.stack||n),Tt("load-msg").textContent=rt("실행하지 못했습니다. ")+(n.message||n),window.__err=String(n)});})();
