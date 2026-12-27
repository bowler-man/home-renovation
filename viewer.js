
const T=THREE, scene=new T.Scene(),cam=new T.PerspectiveCamera(48,1,.04,120),r=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true}),main=document.querySelector('main'),$=id=>document.getElementById(id)
const touchUI=matchMedia('(pointer:coarse)').matches||innerWidth<=780
main.prepend(r.domElement);r.shadowMap.enabled=true;r.shadowMap.autoUpdate=!touchUI;r.shadowMap.type=T.PCFSoftShadowMap
const vec=(...a)=>new T.Vector3(...a),sun=new T.DirectionalLight(0xffedd6,2.12)
sun.position.set(-13,25,13);sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-26,right:26,top:25,bottom:-25,near:.1,far:58});sun.shadow.mapSize.setScalar(touchUI?1024:2048);sun.shadow.normalBias=.014;sun.shadow.bias=-.00015
scene.add(sun,new T.HemisphereLight(0xfffaff,0xdbcbb9,1.76))
scene.background=new T.Color(0xc4dce4);let seed=123,rand=()=>((seed=seed*16807%2147483647)/2147483647)
function surface(type,w,h){
let c=document.createElement('canvas');c.width=c.height=1024;let g=c.getContext('2d')
g.fillStyle=type=='brick'?'#a48a76':type=='tile'?'#595858':'#869457';g.fillRect(0,0,1024,1024)
if(type=='drive'){
g.fillStyle='#887567';g.fillRect(0,0,1024,1024)
for(let j=0;j<12;j++)for(let i=0;i<12;i++)for(let k=0;k<2;k++){
g.fillStyle=['#b08972','#b39982','#bd9d83','#ae846b','#b79a83'][Math.floor(rand()*5)]
let q=1024/12,u=(i+j)%2;g.fillRect(i*q+1.45+u*k*q/2,j*q+1.45+(1-u)*k*q/2,q/(1+u)-2.9,q/(2-u)-2.9)}}
if(type=='brick')for(let j=0;j<24;j++)for(let i=-1;i<8;i++){
let x=(i+j%2*.5)*128,y=j*1024/24;g.fillStyle=['#b56649','#b96b51','#b15c40','#b96546','#ad604a','#a85539','#c37959'][Math.floor(rand()*7)];g.fillRect(x+2,y+2,124,39);g.fillStyle='#562c2144';g.fillRect(x,y+39,127,3)}
if(type=='tile')for(let j=0;j<8;j++)for(let i=0;i<12;i++){
let x=i*1024/12,y=j*128,t=g.createLinearGradient(x,y,x+86,y);['#414044','#797778','#595658','#454446'].forEach((a,k)=>t.addColorStop(k/3,a));g.fillStyle=t;g.fillRect(x,y,86,124);g.fillStyle='#22222699';g.fillRect(x,y,86,6)}
let d=g.getImageData(0,0,1024,1024);for(let i=0;i<d.data.length;i+=4){let a=(rand()-.5)*(type=='grass'?70:26);for(let k=0;k<3;k++)d.data[i+k]+=a}g.putImageData(d,0,0);let t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(1/w,1/h);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return new T.MeshStandardMaterial({map:t})}
const brick=surface('brick',1.84,2.04),tile=surface('tile',2.1,2.6),grass=surface('grass',6,6),black=0x24282a,wood=0xac6941,white=0xe9e3d5,glass=0x49565b,stone=0xd2c7b5
let group=()=>{let a=new T.Group();scene.add(a);return a},house=group(),old=group(),deck=group(),roof=group(),screen=group(),path=group(),G=house,materials={},cube=new T.BoxGeometry(),ball=new T.IcosahedronGeometry(1,0),tube=new T.CylinderGeometry(1,1,1,24)
function obj(geo,m,x,y,z,w,h,d,rx=0,ry=0,rz=0){
let a=new T.Mesh(geo,m.isMaterial?m:materials[m]??=new T.MeshStandardMaterial({color:m}));a.position.set(x,y,z);a.scale.set(w,h,d);a.rotation.set(rx,ry,rz);a.castShadow=a.receiveShadow=true;G.add(a);return a}
function B(m,x,y,z,w,h,d,...ang){
if(!m.map)return obj(cube,m,x,y,z,w,h,d,...ang)
let geo=new T.BoxGeometry(w,h,d),uv=geo.attributes.uv;for(let i=0;i<24;i++){uv.setXY(i,uv.getX(i)*(i<8?d:w),uv.getY(i)*(i>=8&&i<16?d:h))}return obj(geo,m,x,y,z,1,1,1,...ang)}
function C(m,x,y,z,r,h,rx=0,rz=0){return obj(tube,m,x,y,z,r,h,r,rx,0,rz)}
B(grass,0,-.42,0,96,.12,88)
const interior=group(),lid=group(),moving=group(),barrier=group(),car=group(),wicket=group(),street=group(),guest=group()
const plaster=0xede6d7,oak=0xa67650,teal=0x466761,linen=0xc6bda9
function outer(x1,x2,z,base=-.36,top=2.64){B(brick,(x1+x2)/2,(base+top)/2,z-.1,x2-x1,top-base,.2);B(plaster,(x1+x2)/2,(base+top)/2,z-.205,x2-x1,top-base,.015)}
outer(-10.3,-2.15,0);outer(2.15,3.08,0);outer(3.08,5.16,0,-.36,.265);outer(3.08,5.16,0,2.125);outer(5.16,9.8,0)
outer(-2.15,-1.965,-1.15);outer(.985,2.15,-1.15);outer(-1.965,.985,-1.15,2.125)
for(let x of [-2.25,2.25])B(brick,x,1.14,-.67,.2,3,1.34)
B(brick,10.9,1,-4.45,2.2,2.72,6.24);B(brick,15.2,1,-4.45,6.4,2.72,6.24)
for(let x of [13.75,16.65]){B(black,x,.84,-1.31,2.64,2.35,.06);for(let j=0;j<30;j++)B(0xaaa69f,x,-.265+j*.075,-1.26,2.52,.071,.05)}
function pitch(x,w,z,d,h){
let angle=.308,L=(d/2+.42)/Math.cos(angle)
for(let s of [-1,1]){B(tile,x,h+L*Math.sin(angle)/2,z+s*L*Math.cos(angle)/2,w,.14,L,s*angle);B(white,x,h-.07,z+s*(d/2+.42),w,.16,.11)}
C(0x595658,x,h+L*Math.sin(angle)+.06,z,.113,w,0,Math.PI/2)
for(let s of [-1,1])for(let j=0;j<33;j++)B(brick,x+s*(w/2-.34),h+.017+j*.035,z,.12,.036,Math.max(.04,d-j*.21))}
G=lid;pitch(-.25,20.7,-3.725,7.45,2.57);B(plaster,-.25,2.605,-3.79,20.05,.095,7.31);G=house;B(0x865849,14.1,2.32,-4.45,8.78,.29,6.55)
function windowBay(x,z,w,h,door=false){
let y=2.125-h/2;B(0x513a30,x,y,z+.015,w+.09,h+.085,.06);B(glass,x,y,z+.05,w,h,.025)
for(let i=0;i<32;i++)B(i%2?0xbcbcb3:0xcacac0,x-w/2+(i+.5)*w/32,y-.07,z+.066,w/32-.003,h-.15,.01)
let a=x+w*(door?0:.17);B(0x503b30,a,y,z+.09,.052,h,.05)
if(!door){for(let j=1;j<(h>1.5?3:2);j++)B(0x503b30,x+w*.335,2.125-j*h/(h>1.5?3:2),z+.1,w*.33,.05,.04);B(brick,x,y-h/2-.08,z+.08,w+.2,.13,.23)}
else{B(0x342721,x-w*.32,y,z+.082,w*.36,h,.026);for(let i=0;i<16;i++)B(black,x-w*.127+i*w*.041,y,z+.115,.013,h,.016);B(white,x-w*.15,1,z+.15,.025,.27,.05)}}
for(let [x,h,w] of [[-8.45,1.34,1.98],[-4.24,1.34,2.1],[7.93,1.38,1.94]])windowBay(x,0,w,h)
G=interior
let glazing=new T.MeshStandardMaterial({color:0xa9dfe8,opacity:.105,transparent:true,depthWrite:false})
function pane(x,z,w,y,h){
 B(glazing,x,y,z,w,h,.014).castShadow=false
 for(let d of [-1,1]){B(0x483b31,x+d*(w/2-.023),y,z,.046,h,.052);B(0x483b31,x,y+d*(h/2-.026),z,w,.052,.052)}}
pane(3.77,-.08,1.38,1.195,1.86);for(let i=0;i<3;i++)pane(4.81,-.08,.7,.575+i*.62,.62)
B(stone,4.12,.239,-.1,2.24,.063,.42)
pane(.245,-1.21,1.48,1.065,2.13)
for(let y of [.018,2.128])B(black,-.49,y,-1.24,2.98,.036,.145)
G=moving;pane(-1.225,-1.29,1.48,1.065,2.13);B(black,-1.86,1.04,-1.339,.037,.25,.044)
G=interior
B(stone,-.25,-.186,-4.29,20.02,.36,6.24);B(stone,-6.23,-.186,-.6065,8.07,.36,1.127);B(stone,5.97,-.186,-.6065,7.57,.36,1.127)
for(let j=0;j<15;j++)for(let k=0;k<22;k++){
 let x=-2.06+k*.402,z=-7.06+j*.47
 if(z> -1.4&&x<2.34)continue
 B([0xc69c73,0xcfa77e,0xd4b187,0xd7b891][Math.floor(rand()*4)],x,-.006,z,.4,.013,.468)}
function wall(x,z,w,d){B(plaster,x,1.29,z,w,2.58,d);B(white,x,.06,z,w+.025,.12,d+.025)}
wall(-5.92,-7.34,8.76,.2);wall(.72,-7.34,.86,.2);wall(6.46,-7.34,6.68,.2)
for(let [x,w,base] of [[-.625,1.83,.68],[1.69,1.08,.99],[2.69,.92,0]]){
 if(base)B(plaster,x,base/2,-7.34,w,base,.2)
 B(plaster,x,2.35,-7.34,w,.46,.2);pane(x,-7.335,w,1.06+base/2,2.12-base)
 B(white,x,base,-7.23,w+.06,.048,.17)
 if(x>2){for(let j=0;j<8;j++)B(black,2.3+j*.11,1.055,-7.36,.015,2.11,.025)}
 else {B(white,x,1.07+base/2,-7.31,.04,2.12-base,.04);B(white,x,2.19,-7.19,w+.25,.03,.03)
 for(let d of [-1,1])for(let j=0;j<7;j++)B(x<0?0x8eabbc:0xeeeade,x+d*(w*.50-j*.037),x<0?1.13:1.59,-7.13+j%2*.018,.046,x<0?2.09:1.16,.04)}}
for(let x of [-10.2,9.7])wall(x,-3.77,.2,7.2)
for(let x of [-2.25,2.25])wall(x+Math.sign(x)*.11,-.73,.035,1.12)
wall(-2.23,-5.87,.125,2.91);wall(-2.23,-1.79,.125,3.3)
wall(6.54,-5.429,.125,3.81);wall(6.54,-1.047,.125,1.894)
B(plaster,6.54,2.371,-2.762,.125,.422,1.53)
const openOffice=group(),shutOffice=group(),openCorner=group(),shutCorner=group()
const walnut=0x704933
for(let z of [-3.527,-1.997])B(walnut,6.54,1.08,z,.197,2.16,.067)
B(walnut,6.54,2.132,-2.762,.197,.07,1.614)
for(let state of [openOffice,shutOffice]){
 G=state
 for(let d of [-1,1]){
 let opened=state===openOffice,x=opened?6.96:6.54,z=-2.762+d*(opened?.724:.365)
 function leaf(m,u,y,v,w,h,b){return B(m,x+(opened?u:v),y,z+(opened?v:-d*u),opened?w:b,h,opened?b:w)}
 for(let t of [-1,1])leaf(walnut,t*.32,1.057,0,.086,2.08,.052)
 for(let y of [.093,.683,2.041])leaf(walnut,0,y,0,.717,.112,.049)
 leaf(oak,0,.395,0,.574,.47,.035)
 leaf(glazing,0,1.36,0,.557,1.265,.014).castShadow=false
 for(let y of [1.14,1.573])leaf(walnut,0,y,0,.56,.026,.034)
 leaf(walnut,0,1.36,0,.025,1.272,.034)
 leaf(0xba985c,.303,.953,0,.043,.149,.112)
 }}
G=interior
wall(-6.2,-5.92,.11,2.75);wall(-8.69,-5.92,.11,2.75);wall(-3.83,-5.92,.11,2.75)
wall(-6.23,-1.81,.12,3.34)
for(let [x,w] of [[-9.91,.44],[-7.98,1.28],[-5.11,2.37],[-2.55,.61]])wall(x,-4.52,w,.11)
for(let [x,w] of [[-8.77,2.69],[-6.24,.32],[-3.69,2.9]])wall(x,-3.45,w,.12)
wall(8.6,-4.53,2.22,.12);wall(8.08,-5.86,.12,2.72)
function bed(x,z,w){
 B(oak,x,.19,z,w,.36,1.94);B(white,x,.43,z,w,.21,1.94);B(teal,x,.57,z+.31,w+.045,.1,1.37)
 for(let d of [-1,1])B(linen,x+d*w*.24,.59,z-.62,w*.43,.14,.44)}
bed(-8.43,-1.87,1.68);bed(-4.41,-1.88,1.42);bed(-5.04,-6.12,1.31)
for(let x of [-9.48,-3.06,8.93]){B(white,x,.31,-6.66,1.15,.62,.88);B(0xa8cacb,x,.625,-6.66,.92,.02,.66);C(white,x,.205,-5.19,.275,.41)}
function sofa(x,z,w){
 B(teal,x,.235,z,w,.35,.91);B(teal,x,.59,z-.378,w,.67,.185)
 for(let i=-1;i<=1;i++){B(0x69857a,x+i*w*.29,.465,z+.07,w*.283,.13,.7);B(0x57776e,x+i*w*.29,.718,z-.216,w*.278,.476,.19,-.13)}
 for(let d of [-1,1]){B(teal,x+d*(w/2-.091),.45,z,.18,.51,.91);B(d==1?0xc5814d:linen,x+d*(w/2-.43),.72,z,.41,.43,.19,-.2,0,.13*d)}}
// Sectional along the window with its return against the office wall.
const fabric=0x888489,seat=0xa6a0a0
B(0xdad0bc,4.403,.017,-1.959,3.18,.024,2.177)
for(let i=0;i<12;i++)B(0xb5aa99,4.403,.033,-2.964+i*.181,3.1,.009,.012)
B(fabric,4.585,.249,-.768,3.53,.348,.937)
B(fabric,4.585,.589,-.378,3.53,.727,.207)
B(fabric,5.891,.245,-1.552,.917,.349,.668)
B(fabric,6.251,.592,-1.145,.194,.722,1.481)
for(let i=0;i<4;i++){
 let x=3.385+i*.817
 B(seat,x,.462,-.849,.804,.167,.749)
 B(i%2?0x989499:0x999495,x,.757,-.565,.8,.542,.186,.14)}
B(seat,5.836,.46,-1.529,.717,.17,.586)
B(fabric,2.924,.495,-.826,.212,.471,.871)
B(fabric,5.882,.516,-1.819,.899,.455,.146)
for(let x of [3.296,5.287,5.756])B(x==5.287?0xd2b29c:0xe1d6cb,x,.756,-.804,.408,.43,.17,.21,.15,.28)
for(let d of [-1,1])for(let i=0;i<8;i++)B(i%2?0xc5bdb4:0xd6cdc4,4.12+d*(1.31-.037*i),1.148,-.248-.023*(i%2),.045,2.208,.055)
C(walnut,4.245,.419,-2.019,.459,.063);C(black,4.245,.215,-2.019,.234,.389)
plant(4.245,.454,-2.019,.22,true)
B(oak,4.136,.308,-3.613,2.244,.406,.411)
for(let j=0;j<4;j++)B(j==1?walnut:0x97633f,3.306+j*.553,.303,-3.392,.54,.346,.025)
B(0x181a1b,4.136,1.312,-3.779,1.794,1.024,.065)
B(0x29323a,4.136,1.316,-3.742,1.75,.974,.015)
B(black,4.136,.57,-3.589,1.23,.074,.121)
plant(3.233,.519,-3.595,.39,true)

for(let j=0;j<2;j++){let z=-1.427+j*.348;B(oak,6.435,1.587,z,.032,.422,.307);B(white,6.41,1.587,z,.021,.372,.261);B(teal,6.395,1.571,z,.014,.239,.155)}
// Office / spare room
sofa(8.55,-3.924,1.86)
B(oak,8,.759,-.745,2,.068,.69)
for(let x of [7.18,8.82])B(black,x,.38,-.74,.05,.76,.59)
B(black,8,1.13,-.654,.756,.42,.055);B(0x536769,8,1.13,-.687,.716,.376,.014)
B(black,8,.884,-.654,.088,.188,.058);B(black,8,.805,-.947,.472,.023,.149)
C(black,8,.245,-1.542,.066,.47);B(teal,8,.49,-1.542,.544,.091,.48);B(teal,8,.809,-1.756,.521,.581,.095)
plant(8.755,.795,-.695,.447,true)
B(oak,9.447,.922,-2.557,.39,1.844,1.43)
for(let i=0;i<4;i++)B(walnut,9.223,.357+i*.432,-2.557,.061,.055,1.415)
for(let i=0;i<15;i++)B([teal,linen,oak,white][i%4],9.24,.531,-3.123+i*.073,.136,.278,.062)
for(let [x,z] of [[4.33,-2.22],[8.07,-2.46]]){
 let lamp=new T.PointLight(0xfff3df,1.9,4.65,1.64);lamp.position.set(x,2.14,z);scene.add(lamp)}
const current=group(),renew=group()
let renovated=true
// Common plan: retain the wall behind the range and the existing scullery.
wall(3.74,-3.91,5.58,.14)
B(white,3.74,2.48,-3.81,5.6,.135,.08)
for(let i=0;i<3;i++)B(0x815538,-1.94,.85,-6.54+i*.73,.42,1.7,.69)
for(let i=0;i<4;i++)B(oak,-1.69,.82+i*.29,-5.81,.19,.044,2.13)
for(let i=0;i<13;i++)B([teal,white,oak,linen][i%4],-1.703,1.25,-6.59+i*.057,.135,.203,.05)
const steel=0x858c8e,ink=0x222426
const deep=group(),middle=group(),pen=group(),wallStore=group(),gear=group(),lights=[],strip=new T.MeshBasicMaterial({color:0xfff9df})
function kitchen(fresh){
 G=fresh?renew:current
 let base=fresh?0x748477:0xeeeae1,upper=fresh?0xf2ead9:0xf6f4ed,top=fresh?0xefe6d5:0x29282a,trim=fresh?0x38362e:black,timber=0xb98151
 for(let i=0;i<11;i++)for(let j=0;j<6;j++)B(fresh?[0xc3b7a6,0xc9bdac,0xcfc4b4][(i+j*3+i*j)%3]:0xa4634e,1.25+i*.5,.014,-4.235-j*.544,.496,.016,.539)
 // Local u runs along the cabinet front and v points into the aisle.
 function bank(x,z,angle){
 let c=Math.cos(angle),a=Math.sin(angle)
 return (m,u,y,v,w,h,d)=>B(m,x+c*u+a*v,y,z-a*u+c*v,w,h,d,0,angle)}
 let run=bank(1.56,-3.99,Math.PI),rear=bank(3.92,-7.235,0),end=bank(6.46,-5.59,-Math.PI/2)
 function unit(q,u,w,drawers=false,high=false){
 let depth=high?.355:.596,b=high?1.465:.105,h=high?(fresh?1.035:.695):.775
 q(high?0xa69d8f:0x49473e,u,b+h/2,depth/2,w-.004,h,depth)
 if(!high)q(ink,u,.056,.253,w,.11,.49)
 let n=drawers?3:w>.74?2:1
 for(let i=0;i<n;i++){
 let fw=drawers?w:w/n,fh=drawers?h/n:h,ox=drawers?u:u-w/2+fw*(i+.5),oy=b+(drawers?fh*i:0)+fh/2
 q(high?upper:base,ox,oy,depth+.012,fw-.012,fh-.011,.023)
 if(high&&fresh)q(0x5b4d3e,ox,oy-fh/2+.045,depth+.027,.128,.012,.018);if(!high||!fresh)q(trim,ox+(drawers||fresh?0:(i?-.14:.14)),oy+(fresh||drawers?fh/2-.049:0),depth+.041,fresh?.23:drawers?.16:.017,fresh||drawers?.014:.139,.027)}
 if(high&&fresh)q(0xffdda0,u,b-.009,.304,w,.017,.024)
 }
 function counter(q,u,w){q(top,u,.901,.328,w,.047,.655)}
 if(fresh){
 // Retain the original 880 mm freestanding cooker.
 const quartz=0xeee6d6,grain=0xad774c,brass=0xce9b56,coal=0x24282a
 function drawer(x,w){
 B(0x4d493c,x,.493,-4.337,w-.005,.775,.687)
 B(ink,x,.065,-4.29,w,.13,.58)
 for(let [y,h] of [[.25,.28],[.527,.257],[.771,.207]]){
 B(base,x,y,-4.698,w-.015,h,.037);B(trim,x,y+h/2-.047,-4.734,.255,.015,.024)}}
 // Four large drawers and two shallower top drawers below the rolling surface
 B(grain,1.295,.466,-4.351,.58,.82,.69)
 for(let x of [2.051,2.963]){
 B(0x524a40,x,.481,-4.029,.909,.791,.058);for(let d of [-1,1])B(0x554f45,x+d*.444,.481,-4.339,.017,.791,.679)
 B(ink,x,.066,-4.297,.904,.11,.54)
 B(base,x,.807,-4.698,.9,.142,.036);B(trim,x,.813,-4.735,.261,.015,.02)
 for(let j=0;j<2;j++){
 G=j?middle:deep
 let y=.262+j*.316
 B(base,x,y,-4.698,.90,.305,.036);B(trim,x,y+.103,-4.734,.275,.017,.023)
 B(oak,x,y-.12,-4.391,.829,.023,.572)
 for(let d of [-1,1])B(timber,x+d*.412,y-.017,-4.391,.015,.215,.579)
 B(timber,x,y-.014,-4.113,.821,.205,.017)
 if(x<2.5&&j==0){
 for(let k=0;k<3;k++){let a=x-.263+k*.264;B(0xe8dbc2,a,y-.014,-4.525,.226,.175,.232);B(0xf9f0d9,a,y+.085,-4.525,.235,.026,.239);B(oak,a,y+.101,-4.525,.092,.009,.034)}
 }else if(x>2.5&&j==0){
 for(let k=0;k<3;k++){let a=x-.25+k*.25;C(steel,a,y-.041,-4.514,.113,.123);C(0x484e50,a,y+.024,-4.514,.105,.01)}
 }else if(x<2.5){
 for(let k=0;k<5;k++){let a=x-.3+k*.15;C(k%2?teal:white,a,y-.023,-4.57,.06,.159);C(oak,a,y+.069,-4.57,.061,.026)}
 }else{
 for(let k=0;k<4;k++)B([teal,linen,white,wood][k],x-.29+.19*k,y-.042,-4.552,.152,.124,.18)}
 G=renew}}
 drawer(4.7,.74);drawer(5.436,.716)
 B(quartz,2.205,.903,-4.38,2.425,.05,.78)
 B(quartz,5.385,.903,-4.38,2.126,.05,.78)
 B(quartz,3.38,1.274,-4.015,4.77,.71,.042)
 for(let i=0;i<26;i++)B(0xd4cab9,1.05+i*.184,1.26,-4.038,.004,.66,.005)
 // Fluted breakfast return
 B(grain,1.254,.452,-5.188,.486,.867,.968)
 B(quartz,1.191,.903,-5.231,.797,.05,.922)
 for(let j=0;j<34;j++)B(j%2?timber:oak,.984,.477,-4.058-j*.048,.044,.801,.034)
 for(let j=0;j<10;j++)B(j%2?timber:oak,1.028+j*.049,.474,-5.688,.04,.81,.02)
 B(ink,1.488,.41,-5.23,.031,.585,.867);B(0x59402e,1.254,.79,-5.23,.48,.17,.867)
 for(let [y,h] of [[.25,.281],[.544,.276],[.788,.183]]){
 G=y>.7?pen:renew
 B(base,1.531,y,-5.236,.041,h,.854)
 B(trim,1.565,y+h*.28,-5.236,.023,.018,.25)
 if(y>.7){
 B(timber,1.315,.715,-5.236,.389,.023,.796)
 for(let d of [-1,1])B(grain,1.315,.76,-5.236+d*.392,.381,.115,.018)
 for(let i=0;i<4;i++){B(oak,1.315,.75,-5.516+i*.187,.382,.075,.012);C(i%2?ink:steel,1.35,.751,-5.45+i*.187,.019,.247,0,Math.PI/2)}
 }}
 G=renew
 function uppers(x,w,n){
 B(0x958873,x,2.016,-4.176,w,.98,.36)
 for(let j=0;j<n;j++){
 let u=x-w/2+(j+.5)*w/n
 B(upper,u,2.016,-4.373,w/n-.008,.969,.032)
 B(trim,u,1.574,-4.401,.138,.012,.016)}
 B(grain,x,1.512,-4.189,w,.035,.4)
 B(strip,x,1.488,-4.344,w-.04,.016,.036)}
 uppers(2.8,1.2,2);uppers(5.066,1.476,3)
 for(let y of [1.55,1.949])B(timber,1.606,y,-4.184,1.155,.042,.337)
 B(strip,1.606,1.521,-4.31,1.1,.014,.018)
 for(let j=0;j<4;j++){let x=1.378+.192*j;C([0xe9d6a8,0xfaf5dc,0xdfc299,0xd1b187][j],x,1.692,-4.194,.076,.236);C(oak,x,1.817,-4.194,.078,.023);B(white,x,1.693,-4.271,.082,.05,.008)}
 plant(1.6,1.97,-4.16,.40,true)
 B(ink,3.868,.45,-4.33,.881,.90,.686)
 B(0x101517,3.868,.394,-4.682,.74,.483,.025)
 B(steel,3.868,.693,-4.726,.728,.036,.067)
 for(let j=0;j<7;j++)C(steel,3.534+j*.111,.801,-4.695,.035,.055,Math.PI/2)
 for(let x of [3.64,4.09])for(let z of [-4.49,-4.18]){C(steel,x,.911,z,.116,.017);C(ink,x,.927,z,.097,.019)}

 B(upper,3.87,2.101,-4.211,.915,.801,.411)
 B(ink,3.87,1.693,-4.239,.935,.054,.482)
 B(strip,3.87,1.662,-4.449,.72,.014,.034)
 // End wall. Doors and equipment face towards the dining room.
 B(0x574f46,5.836,.452,-4.746,.102,.839,.167);B(0x574f46,5.836,.452,-6.589,.102,.839,.118);B(0x504a40,6.161,.469,-5.664,.553,.825,1.773)
 B(quartz,6.131,.903,-5.674,.636,.05,1.80)
 B(quartz,6.432,1.316,-5.302,.033,.796,2.594)
 for(let z of [-5.063,-5.66,-6.261]){
 B(base,5.853,.49,z,.036,.765,.582);B(trim,5.822,.805,z,.023,.018,.17)}
 B(0x827663,6.423,2.146,-5.494,.045,.717,1.982)
 for(let z of [-4.508,-5.59,-6.48])B(grain,6.261,2.14,z,.33,.714,.023)
 for(let j=0;j<9;j++){
 let z=-4.603-j*.109
 B(j%2?steel:ink,6.265,2.026,z,.303,.451,.031)
 B(grain,6.244,1.923,z-.051,.311,.257,.012)}
 B(grain,6.258,2.481,-5.496,.363,.038,1.989)
 for(let j=0;j<3;j++){
 let z=j==2?-5.813:-4.786-j*.534
 if(j<2){
 G=wallStore;B(upper,6.084,2.145,z,.034,.703,.524);B(trim,6.052,1.84,z,.017,.015,.118);G=renew
 }else{
 B(upper,6.084,2.145,z,.034,.703,.425);B(trim,6.052,1.84,z,.017,.015,.118)}
 }
 B(grain,6.243,1.774,-5.496,.417,.036,1.989)
 B(strip,6.103,1.748,-5.99,.019,.021,1.22)
 // Microwave with dark glazed door, keypad, handle and a visible shelf
 B(timber,6.159,1.278,-4.971,.573,.042,.818)
 B(steel,6.151,1.479,-4.971,.447,.354,.621)
 B(0x1d2227,5.918,1.479,-4.971,.025,.341,.606)
 B(0x3c494e,5.901,1.479,-4.906,.011,.241,.399)
 B(steel,5.872,1.483,-5.136,.038,.27,.022)
 B(0x85d1b5,5.901,1.583,-5.213,.01,.039,.073)
 for(let j=0;j<4;j++)for(let k=0;k<3;k++)B(white,5.9,1.521-j*.035,-5.184-k*.028,.012,.011,.014)
 // Two countertop fryers plus kettle beside wash-up
 for(let z of [-5.582,-5.961]){
 B(ink,6.086,1.113,z,.357,.356,.315)
 B(0x424849,5.896,1.059,z,.033,.199,.291)
 B(black,5.844,1.09,z,.084,.132,.048)
 B(steel,5.891,1.217,z,.026,.065,.273)
 for(let d of [-1,1])C(black,5.87,1.218,z+d*.075,.025,.025,0,Math.PI/2)}
 C(black,6.082,.947,-6.329,.116,.027)
 obj(new T.CylinderGeometry(.079,.109,.222,28),steel,6.082,1.073,-6.329,1,1,1)
 C(black,6.082,1.192,-6.329,.084,.025)
 obj(new T.TorusGeometry(.081,.014,8,26),ink,6.082,1.077,-6.236,1,1,1,0,Math.PI/2)
 B(steel,6.082,1.136,-6.43,.062,.05,.073,.47)
 for(let z of [-5.03,-5.82,-6.42]){
 B(0x404240,6.42,1.092,z,.024,.092,.142)
 let light=new T.PointLight(0xfff5e9,.48,1.58,1.4);light.position.set(5.824,1.59,z);scene.add(light);lights.push(light)}
 // Fridge close to entry. Dirty dishes stay on the opposite run.
 B(grain,3.704,1.254,-6.88,.973,2.501,.708)
 B(upper,3.704,2.238,-6.513,.907,.516,.038)
 for(let d of [-1,1]){
 B(steel,3.704+d*.221,1.317,-6.498,.438,1.224,.088)
 B(coal,3.704+d*.04,1.235,-6.436,.023,.495,.037)}
 B(steel,3.704,.393,-6.498,.88,.603,.088)
 B(coal,3.704,.616,-6.444,.586,.019,.028)
 B(ink,3.488,1.245,-6.449,.211,.273,.023)
 B(0x59574b,5.315,.481,-6.937,2.24,.79,.597)
 B(quartz,5.315,.903,-6.908,2.245,.05,.658)
 B(quartz,5.315,1.217,-7.212,2.245,.598,.032)
 B(steel,4.507,.45,-6.607,.598,.847,.073)
 B(coal,4.507,.808,-6.564,.512,.046,.019)
 for(let [x,w] of [[5.05,.451],[5.51,.451],[6.095,.681]]){
 B(base,x,.483,-6.614,w-.009,.78,.034);B(trim,x,.81,-6.582,.178,.017,.033)}
 B(steel,5.284,.932,-6.893,.843,.015,.482)
 B(0x495963,5.284,.942,-6.893,.784,.009,.421)
 C(steel,5.284,1.138,-7.157,.022,.42);C(steel,5.284,1.34,-7.032,.022,.269,Math.PI/2);C(steel,5.284,1.302,-6.913,.022,.1)
 for(let j=0;j<2;j++){
 let x=4.45+j*.516;B(upper,x,2.029,-7.053,.51,.939,.36)
 B(ink,x,1.605,-6.862,.13,.016,.024)}
 B(strip,4.947,1.548,-6.92,1.5,.013,.036)
 // Open shelf return. Adjacent doors pivot from the edges away from the corner.
 for(let x of [5.229,5.705])B(grain,x,2.029,-7.068,.018,.933,.323)
 for(let y of [1.574,2.036,2.483]){
 B(timber,5.83,y,-7.045,1.213,.03,.358)
 if(y>1.6)B(timber,6.265,y,-6.465,.36,.03,.814)}
 B(grain,6.263,2.139,-6.048,.349,.713,.016)
 for(let i=0;i<3;i++){C(white,5.939,1.627+i*.078,-7.021,.098,.076);C(oak,6.279,2.137,-6.715+i*.241,.085,.173)}
 for(let i=0;i<3;i++)C(teal,5.41,1.64+i*.09,-7.015,.107,.08)
 for(let state of [openCorner,shutCorner]){
 G=state
 let open=state===openCorner
 B(upper,open?5.235:5.466,2.029,open?-6.619:-6.855,open?.023:.464,.925,open?.464:.023)
 B(trim,open?5.204:5.626,1.631,open?-6.459:-6.825,open?.022:.095,.014,open?.095:.022)
 B(upper,open?5.852:6.082,2.14,open?-6.045:-6.261,open?.424:.024,.696,open?.024:.424)
 B(trim,open?5.713:6.052,1.842,open?-6.015:-6.392,open?.087:.021,.015,open?.021:.087)
 }
 G=renew
 plant(6.183,.931,-6.93,.352,true)
 // Board, rolling pin, stand mixer and a cooling tray for scale
 G=gear
 const red=0x964435
 B(red,1.36,.962,-4.384,.279,.066,.403)
 B(red,1.361,1.124,-4.25,.132,.313,.125)
 C(red,1.36,1.319,-4.365,.082,.343,Math.PI/2)
 for(let z of [-4.536,-4.198])obj(new T.SphereGeometry(1,20,14),red,1.36,1.319,z,.082,.082,.059)
 C(steel,1.36,1.239,-4.485,.026,.102)
 obj(new T.CylinderGeometry(.132,.078,.177,32),0xa5abad,1.36,1.087,-4.473,1,1,1)
 C(0x485459,1.36,1.177,-4.473,.121,.005)
 B(0xcfa472,2.688,.945,-4.409,.876,.03,.538)
 C(oak,2.685,1.002,-4.318,.044,.383,0,Math.PI/2);C(grain,2.685,1.002,-4.318,.016,.546,0,Math.PI/2)
 B(0x514b42,5.104,.956,-4.423,.579,.031,.403)
 for(let j=0;j<15;j++)B(steel,4.834+j*.038,.979,-4.423,.007,.013,.382)
 for(let j=0;j<6;j++){let x=4.932+(j%3)*.171,z=-4.337-Math.floor(j/3)*.177
 obj(new T.SphereGeometry(1,16,9),0xc47b38,x,1.001,z,.073,.05,.07)}
 G=renew
 for(let [x,z] of [[1.57,-4.40],[2.96,-4.405],[4.15,-4.485],[5.117,-4.4],[4.62,-6.882],[5.79,-6.882]]){
 let l=new T.PointLight(0xfff3db,.32,1.62,1.17);l.position.set(x,1.365,z-.02);scene.add(l);lights.push(l)}
 
 return
 }
 for(let [x,w] of [[1.9,.68],[2.58,.68],[3.17,.50]])unit(run,1.56-x,w,fresh||x>2)
 counter(run,-.93,1.86)
 if(fresh){
  B(0xddd3bd,3.36,1.375,-4.005,4.38,.89,.035)
  for(let j=0;j<23;j++)B(0xc9bea7,1.27+j*.188,1.29,-4.026,.003,.74,.007)
 }else{
  for(let j=0;j<8;j++)for(let k=0;k<16;k++)B([0xd3c0a9,0xb4997c,0xe4dac9,0x967b67][(j*k+k+j*2)%4],1.219+k*.199,1+j*.088,-4.01,.195,.083,.028)
 }
 for(let x of [2.72,3.183])unit(run,1.56-x,.459,false,true)
 if(fresh){
  for(let j=0;j<2;j++)B(timber,1.994,1.5+j*.353,-4.145,.984,.047,.285)
  for(let j=0;j<4;j++)C([linen,teal,white,oak][j],1.68+j*.18,1.604,-4.17,.056,.16)
  plant(2.07,1.88,-4.16,.36,true)
 }else{
  B(white,2.119,1.484,-4.21,.708,.046,.444);B(steel,2.119,1.67,-4.21,.65,.326,.403);B(ink,2.08,1.67,-4.42,.51,.26,.02)
 }
 // Freestanding cooker
 B(ink,3.868,.45,-4.33,.881,.90,.686)
 B(0x101517,3.868,.394,-4.682,.74,.483,.025)
 B(steel,3.868,.693,-4.726,.728,.036,.067)
 for(let j=0;j<7;j++)C(steel,3.534+j*.111,.801,-4.695,.035,.055,Math.PI/2)
 for(let x of [3.64,4.09])for(let z of [-4.49,-4.18]){C(steel,x,.911,z,.116,.017);C(ink,x,.927,z,.097,.019)}
 if(fresh){
  B(upper,3.87,2.059,-4.211,.91,.891,.411);B(0x9f9583,3.87,2.059,-4.421,.006,.885,.006);B(ink,3.87,1.614,-4.239,.935,.054,.482)
  unit(run,-3.28,1.02,true);counter(run,-3.28,1.02);unit(run,-3.28,1.02,false,true)
  B(timber,5.461,1.238,-4.371,.168,2.475,.76)
  B(timber,5.917,2.244,-4.35,1.08,.508,.73)
  B(timber,6.391,1.245,-4.365,.12,2.49,.751)
  for(let i=0;i<2;i++)B(upper,5.939+i*.385-.192,2.24,-4.731,.38,.488,.052)
 }else{
  B(plaster,4.414,1.04,-4.68,.168,2.08,1.39)
  for(let j=0;j<10;j++)for(let k=0;k<7;k++)B([0xcfbaa1,0xb79a80,0xe3d7c9,0xa8907b][(k*j+j+k)%4],4.321,.96+j*.077,-4.09-k*.197,.028,.073,.19)
 }
 let fx=fresh?5.94:4.95
 B(0x626767,fx,.973,-4.36,.786,1.946,.727)
 for(let [y,h] of [[.367,.66],[1.329,1.22]])B(steel,fx,y,-4.75,.776,h,.065)
 B(black,fx,1.28,-4.786,.008,1.15,.016)
 for(let d of [-1,1])B(ink,fx+d*.046,1.23,-4.82,.022,.501,.035)
 B(ink,fx+.217,1.212,-4.791,.198,.303,.026)
 if(!fresh)unit(run,-4.355,1.046)
 // Sink and dishwasher on the rear wall, storage around the far corner
 for(let j=0;j<3;j++){unit(rear,.394+j*.715,.715);unit(rear,.394+j*.715,.715,false,true)}
 counter(rear,.87,2.82)
 for(let j=0;j<2;j++){unit(end,-.66+j*.656,.646);unit(end,-.66+j*.656,.646,false,true)}
 counter(end,-.33,1.315)
 B(steel,3.56,.455,-6.922,.681,.89,.607);B(ink,3.56,.811,-6.611,.58,.056,.022)
 for(let x of [4.326,4.888]){B(steel,x,.932,-6.897,.531,.023,.424);B(0x566166,x,.948,-6.897,.481,.012,.374)}
 C(steel,4.61,1.102,-7.155,.021,.352);C(steel,4.61,1.27,-7.032,.021,.257,Math.PI/2)
 for(let x of [5.391,5.572,5.753]){C(white,x,1.04,-6.97,.069,.23);C(oak,x,1.16,-6.97,.07,.023)}
 // Reuse the footprint of the low breakfast divider.
 B(fresh?timber:white,1.274,.45,-4.851,.53,.895,1.734)
 B(top,1.193,.909,-4.872,.775,.05,1.786)
 if(fresh){
  for(let j=0;j<35;j++)B(j%2?oak:timber,.99,.475,-4.024-j*.049,.045,.82,.036)
  B(timber,1.27,.452,-5.727,.552,.883,.045)
  for(let j=0;j<10;j++)B(oak,1.033+j*.052,.47,-5.752,.04,.813,.018)
  plant(1.17,.939,-4.48,.454,true)
  B(oak,2.72,1.148,-4.094,.36,.451,.028,.12)
  C(teal,2.99,1.052,-4.32,.085,.25)
  for(let i=0;i<5;i++)C(oak,2.96+i*.018,1.24,-4.32,.009,.292,0,(2-i)*.12)
 }else{
  for(let j=0;j<10;j++)for(let i=0;i<7;i++)B(0xe9e1d3,.99,.057+j*.085,-4.119+i*-.244,.053,.08,.235)
  B(oak,1.72,.756,-6.933,1.04,.052,.505)
  for(let x of [1.31,2.14])B(oak,x,.38,-6.94,.051,.76,.458)
 }
 
}
kitchen(false);kitchen(true);G=lid;for(let x of [1.8,3.65,5.47])C(new T.MeshBasicMaterial({color:0xfff5d7}),x,2.542,-5.73,.088,.022);G=interior
for(let x of [2.16,5.17]){
 let light=new T.PointLight(0xfff6e7,2.48,4.8,1.7);light.position.set(x,2.19,-5.63);scene.add(light)
}
let fill=new T.PointLight(0xf1f6ff,2.1,4,1.7);fill.position.set(.28,1.96,-5.1);scene.add(fill)
B(oak,-.73,.76,-5.43,.96,.08,2.18)
for(let d of [-1,1]){
 for(let z of [-6.27,-4.59])B(black,-.73+d*.39,.38,z,.07,.76,.07)
 for(let i=0;i<3;i++){let x=-.73+d*.765,z=-6.16+i*.73;B(white,x,.455,z,.406,.09,.47);B(white,x+d*.184,.719,z,.05,.66,.47);C(oak,x,.21,z,.08,.42)}}
B(oak,1.52,.425,-1.65,1.11,.85,.48)
for(let j=0;j<16;j++)B(0x845c42,1.012+j*.067,.44,-1.9,.038,.71,.025)
plant(1.55,.85,-1.69,.47,true);
G=house
C(white,-2.69,1.06,.11,.051,2.84);B(white,-2.24,2.42,.24,1,.09,.09,0,-.3,.16)
G=lid;B(white,0,2.47,-.36,4.32,.09,1.54)
G=old;B(brick,.41,-.195,1.01,5.36,.33,2.02);B(0xa48069,.41,-.02,1.01,5.38,.04,2.04);B(0xa48069,0,-.18,-.58,4.3,.36,1.16)
function steps(side,z,width){
 for(let j=0;j<2;j++){
 let x=(side>0?3.09:-2.27)+side*(.19+j*.38)
 B(brick,x,-.24-j*.06,z,.38,.235-j*.12,width)
 B(stone,x,-.13-j*.12,z,.393,.028,width)}}
steps(1,1.12,1.7);steps(-1,1.27,1.48)
G=deck
B(brick,.41,-.204,2.8,5.36,.312,5.6);B(stone,0,-.18,-.575,4.29,.36,1.15)
for(let i=0;i<8;i++)for(let j=0;j<8;j++)B(j<3?0xe8dac6:[0xc5b9a6,0xcdbfae,0xd3c6b5][Math.floor(rand()*3)],-1.935+.67*i,-.025,(j+.5)*.7,.664,.05,.694)
steps(1,1.12,1.7);steps(-1,1.33,2.04)
for(let x of [-2.19,3.01])for(let z of [.22,5.51])B(black,x,1.18,z,.115,2.36,.115)
B(black,3.01,1.18,2.83,.115,2.36,.115)
for(let z of [.22,2.83]){B(black,3.085,1.56,z,.075,.34,.112);B(0xffdf93,3.13,1.56,z,.02,.23,.083)}
G=roof
let opal=new T.MeshStandardMaterial({color:0xe3f5f7,transparent:true,opacity:.67,roughness:.65,side:T.DoubleSide})
for(let i=0;i<=8;i++){
let x=-2.27+i*.67;B(black,x,2.38,2.97,.065,.13,5.54,.029)
if(i<8){let clear=[0,1,4].includes(i)
let len=i==7?3.04:5.54,z=.20+len/2,h=2.46-(z-2.97)*.029
B(clear?opal:0x41474a,x+.335,h,z,.664,.036,len,.029).castShadow=!clear
for(let j=0;j<4;j++)B(clear?0xcadadd:0x343a3c,x+.084+j*.1675,h+.028,z,.025,.034,len,.029)
if(i==7)B(0x41474a,x+.335,2.395,5.125,.664,.036,1.23,.029)}}
for(let z of [.21,5.72])B(black,.41,2.34-(z-2.97)*.029,z,5.56,.22,.125)
for(let x of [-2.32,3.14])B(black,x,2.39,2.97,.11,.203,5.6,.029)
C(black,3.01,1.14,5.62,.039,2.28)
G=screen
let fins=[]
for(let y of [.25,1.8]){
 B(black,1.58,y,5.51,2.87,.05,.055)
 for(let [z,l] of [[2.9,.16],[5.13,.76]])B(black,3.01,y,z,.055,.05,l)}
for(let i=0;i<29;i++)fins.push(B(i%2?wood:0x995b37,.21+i*.097,1,5.51,.084,1.8,.077,0,.45))
B(black,.14,.96,5.51,.09,1.92,.09)
for(let i=0;i<9;i++){let a=B(wood,3.01,1,i<1?2.91:4.79+(i-1)*.097,.084,1.8,.077,0,1.98);a.sideFin=true;fins.push(a)}
G=deck
let start=deck.children.length
// Masonry cooking station at the garden end of the right elevation
B(brick,4.68,1.26,2.33,.29,2.52,1.7)
for(let z of [1.6,3.06])B(brick,4.35,1.09,z,.81,2.18,.24)
B(brick,4.35,2.02,2.33,.81,.55,1.7)
B(black,4.505,1.23,2.33,.07,1.03,1.24)
B(black,4.27,1.68,2.33,.7,.15,1.34)
B(0x55514d,4.23,.79,2.33,.93,.118,1.48)
for(let j=0;j<15;j++)B(0x666565,4.23,1,1.79+j*.076,.58,.021,.018)
for(let j=0;j<3;j++)for(let k=0;k<6;k++)C([0x754731,0x8d5d39,0x573626][k%3],4.31,.15+.184*j,1.85+k*.19,.09,.57,0,Math.PI/2)
B(brick,4.95,2.33,2.33,.48,1.28,.98);B(brick,4.99,3.22,2.33,.42,1.08,.74);B(black,4.99,3.79,2.33,.56,.09,.87);B(black,4.99,3.89,2.33,.31,.21,.56);B(black,4.99,4.01,2.33,.59,.05,.9)
B(black,4.29,.42,.92,.6,.84,1.22);B(stone,4.26,.88,.92,.7,.08,1.24)
for(let i=0;i<12;i++)B(wood,3.978,.44,.37+i*.1,.04,.7,.084)
for(let a of deck.children.slice(start)){a.position.x-=1.86;a.position.z+=1.55;if(a.position.y>2.25)a.position.x-=.38}
start=deck.children.length
// Table and two benches
for(let x of [.61,1.52,2.43]){
let n=x==1.52?7:3,y=n==7?.76:.46
for(let j=0;j<n;j++)B(j%2?wood:0xba7e50,x+(j-(n-1)/2)*.13,y,1.96,.125,.065,1.94)
for(let z of [1.21,2.71]){
for(let s of [-1,1])B(black,x+s*(n*.065-.065),y/2,z,.055,y,.065)
B(black,x,.06,z,n*.13-.1,.055,.065);B(black,x,y-.062,z,n*.13-.1,.055,.065)}}
for(let a of deck.children.slice(start)){a.position.x-=1.66;a.position.z+=1.66}
function plant(x,y,z,s,pot=false){
if(pot){C(0x615952,x,y+s*.28,z,s*.33,.56*s);C(0x342920,x,y+s*.56,z,.313*s,.01);y+=s*.53}
for(let i=0;i<26;i++){let a=rand()*6.28,l=s*(.33+rand()*.44),q=rand()*1.35;let v=vec(Math.sin(a)*Math.sin(q),Math.cos(q),Math.cos(a)*Math.sin(q));let leaf=obj(ball,[0x375441,0x58713b,0x718246,0x405f38][i%4],x+v.x*l*.48,y+v.y*l*.48,z+v.z*l*.48,l*.105,l*.57,l*.06);leaf.quaternion.setFromUnitVectors(vec(0,1,0),v)}}
plant(-.14,.795,3.63,.27,true);plant(2.47,.93,2.25,.34,true)
B(0x62594f,1.58,-.135,5.94,2.89,.45,.58);B(0x493529,1.58,.098,5.94,2.79,.02,.5)
for(let i=0;i<9;i++)plant(.31+i*.32,.1,5.94,.6+rand()*.43)
for(let i=0;i<7;i++)plant(3.46,-.36,2.53+i*.45,.65+rand()*.45)
function line(m,x,z,X,Z,w,y=-.342,h=.05){
 return B(m,(x+X)/2,y,(z+Z)/2,w,h,Math.hypot(X-x,Z-z),0,Math.atan2(X-x,Z-z))}
function walk(x,z,X,Z,w,n){for(let i=0;i<n;i++){
 let a=i/n,b=(i+.977)/n
 line(i%2?0xd8cab2:0xe3d3bc,x+a*(X-x),z+a*(Z-z),x+b*(X-x),z+b*(Z-z),w)}}
B(stone,4.6,-.345,1.13,1.52,.05,1.57)
walk(4.6,1.15,12.35,7.76,1.42,16)
B(stone,-3.82,-.343,1.33,1.58,.05,1.95)
walk(-3.81,1.35,-8.54,1.35,1.24,7);walk(-8.32,1.27,-18.16,6.98,1.24,16)
G=path
function trace(m,points){for(let i=1;i<points.length;i++){
let [x,z,y]=points[i-1],[X,Z]=points[i],n=Math.ceil(Math.hypot(X-x,Z-z)/.48)
for(let j=0;j<n;j++){let a=j/n,b=(j+.78)/n;line(m,x+(X-x)*a,z+(Z-z)*a,x+(X-x)*b,z+(Z-z)*b,.135,y,.018)}}}
trace(new T.MeshBasicMaterial({color:0xffa514}),[[12.1,7.55,-.281],[4.6,1.15,-.28],[3.85,1.15,-.21],[3.47,1.15,-.09],[3.09,1.15,.03],[-.58,1.15,.03],[-.58,-.88]])
trace(new T.MeshBasicMaterial({color:0x009ac5}),[[-1.35,-.88,.03],[-1.35,1.35,.03],[-2.27,1.35,-.09],[-2.65,1.35,-.21],[-3.03,1.35,-.28],[-3.81,1.35,-.28],[-8.4,1.35,-.28],[-18.04,6.89]])
G=house

// Drive, garage apron and concrete path
B(0xb3ab9e,15.13,-.355,1.1,6.7,.055,4.72)
B(0xc9beac,7.44,-.353,.76,8.77,.05,1.52)
let paving=surface('drive',2.4,2.4)
B(paving,14.69,-.343,6.29,5.86,.055,5.71)
B(paving,15.24,-.343,11.048,6.96,.055,3.81)
for(let x of [11.76,17.62])line(0x95674f,x,3.45,x,x<12?12.95:9.14,.12,-.344)
for(let z of [9.15,12.95])line(0x966c54,z<10?17.62:11.76,z,18.72,z,.12,-.344)
// Boundary and sliding gate
function fence(x,z,X,Z){
let n=Math.ceil(Math.hypot(X-x,Z-z)/2.1)
for(let i=0;i<=n;i++)B(0x999789,x+(X-x)*i/n,.56,z+(Z-z)*i/n,.17,1.88,.17)
for(let j=0;j<6;j++)line(0xaaa89a,x,z,X,Z,.095,-.205+j*.295,.285)}
// Plan scale: 41 m garden boundary. Street edge turns near the garage.
const rightAt=z=>17.3+.176*(13.25-z)
fence(22.95,-11.4,rightAt(1),1);fence(rightAt(1),1,rightAt(9.06),9.06)
fence(rightAt(13.04),13.04,17.3,13.25)
fence(-23.7,13.25,17.3,13.25);fence(-29.6,-11.4,-23.7,13.25);fence(-29.6,-11.4,22.95,-11.4)
function bars(x,z,Z,y,h,t=.018,spacing=.091){
 let n=Math.ceil((Z-z)/spacing)
 for(let i=0;i<=n;i++)B(black,x,y+h/2,z+(Z-z)*i/n,t,h,t)
 for(let v of [y+.046,y+h-.046])B(black,x,v,(z+Z)/2,.042,.044,Z-z+.028)}
G=street;bars(0,-1.98,1.98,-.291,1.78,.038,.137)
for(let a of street.children){let z=11.05+a.position.z/Math.hypot(1,.176);a.position.set(rightAt(z)-.135,a.position.y,z);a.rotation.y=-Math.atan(.176)}

G=barrier
// Continuous fence against the outside of the patio, with a rear closure
bars(3.17,2.83,6.34,-.313,1.54);bars(3.17,10.26,13.25,-.313,1.54)
for(let z of [2.83,4.57,6.34,10.26,11.74,13.19])B(black,3.17,.47,z,.092,1.65,.092)
bars(16,-11.4,-7.44,-.31,1.58)
bars(3.01,1.55,2.83,.035,1.28,.015)
for(let z of [.11,1.55])B(black,3.01,.67,z,.055,1.34,.055)
bars(3.01,0,.25,.035,1.28);B(black,3.09,.66,2.83,.17,1.32,.05)
const second=group()
G=car;bars(3.263,6.34,8.3,-.308,1.54,.026)
G=second;bars(3.347,8.3,10.26,-.308,1.54,.026)
for(let [g,x,z] of [[car,3.263,7.32],[second,3.347,9.28]]){G=g;for(let d of [-1,1])B(black,x,.46,z+.98*d,.057,1.53,.062)}
G=wicket;bars(3.071,.26,1.55,.035,1.28,.015)
B(black,3.071,.67,.29,.05,1.28,.05);B(0xb29464,3.077,1.12,.37,.115,.072,.16)
G=guest
let skin=0xa76a46
C(0xd82e16,0,1.11,0,.203,.62)
C(skin,0,1.45,0,.081,.13)
obj(new T.SphereGeometry(1,16,12),skin,0,1.605,0,.132,.168,.135)
obj(new T.SphereGeometry(1,16,12),0x3c2d23,0,1.695,.022,.135,.106,.135)
for(let d of [-1,1]){
 C(0x2a3c50,d*.104,.448,d*.055,.084,.797,.1*d)
 B(black,d*.104,.059,d*.101-.052,.162,.118,.259)
 C(0xd82e16,d*.224,1.26,0,.078,.293,0,d*.14)
 C(skin,d*.249,.954,0,.056,.371,0,d*.045)}
G=house
// 6.9 x 4.0 pool, offset towards the far corner on the site drawing
const px=-18.04,pz=9.18
B(stone,px,-.331,pz,8.32,.112,5.64)
function water(m,w,d,y){
 let shape=new T.Shape(),a=w/2,b=d/2,r=.46
 shape.moveTo(-a+r,-b);shape.lineTo(a-r,-b);shape.quadraticCurveTo(a,-b,a,-b+r)
 shape.lineTo(a,b-r);shape.quadraticCurveTo(a,b,a-r,b);shape.lineTo(-a+r,b)
 shape.quadraticCurveTo(-a,b,-a,b-r);shape.lineTo(-a,-b+r);shape.quadraticCurveTo(-a,-b,-a+r,-b)
 obj(new T.ShapeGeometry(shape),m,px,y,pz,1,1,1,-Math.PI/2)}
water(0x24677c,7.05,4.15,-.267);water(0x43b2c6,6.9,4,-.251)
for(let [x,z] of [[px-3.41,pz],[px+2.72,pz-1.94]]){
 C(0x43b2c6,x,-.256,z,.411,.021)
 for(let d of [-1,1])C(steel,x+.20*d,-.043,z,.026,.455)
 C(steel,x,.18,z,.026,.451,0,Math.PI/2)}
for(let i=0;i<160;i++)B(i%2?0x89d7d8:0x56c7cf,px-3.12+rand()*6.24,-.244,pz-1.83+rand()*3.66,.08+rand()*.36,.004,.016,0,rand()*.27)
function tree(x,z,h,pine=false){
 C(0x614c39,x,h*.38-.36,z,.17,h*.76)
 for(let i=0;i<18;i++){
 let a=i*2.4,l=pine?(1-i/20)*h*.26:rand()*h*.26,y=pine?h*(.32+i*.037):h*.69+rand()*h*.22
 obj(ball,[0x435e39,0x52713b,0x364f31,0x627944][i%4],x+Math.sin(a)*l*.54,y,z+Math.cos(a)*l*.54,pine?l:h*.24,pine?.58:h*.218,pine?l:h*.24,0,a)}}
tree(-10.08,11.94,8.6,true);tree(-23.4,2.3,6,true);tree(18.32,4.17,4.2);tree(-23.07,9.28,3.2)
for(let i=0;i<25;i++)obj(ball,0x526944,-10.46+i*.84,.37,12.92,.79,.58+rand()*.4,.44)
for(let i=0;i<14;i++)obj(ball,0x526944,-27.9+i*.272,.4,-9+i*1.13,1.13,1+rand(),1.2)
// Garden seating court
const fire=group(),gravel=group(),paved=group()
const fx=-6.36,fz=4.29
function disc(m,r,y,h){return obj(new T.CylinderGeometry(r,r,h,80),m,fx,y,fz,1,1,1)}
G=fire
disc(0x7d7366,1.98,-.342,.069)
G=gravel
let rock=document.createElement('canvas');rock.width=rock.height=768
let ctx=rock.getContext('2d');ctx.fillStyle='#978979';ctx.fillRect(0,0,768,768)
for(let j=0;j<63000;j++){
 let x=rand()*768,z=rand()*768,l=1.3+rand()*2.38
 ctx.fillStyle=['#bcaa94','#d6c7b1','#b5a994','#958571','#e5d8bf','#aa9b89'][j%6]
 ctx.beginPath();ctx.ellipse(x,z,l,l*.73,rand()*3,0,6.29);ctx.fill()}
let chips=new T.CanvasTexture(rock);chips.colorSpace=T.SRGBColorSpace;chips.anisotropy=4
disc(new T.MeshStandardMaterial({map:chips}),1.913,-.307,.039)
G=paved
disc(0xd0c2ab,1.913,-.307,.039)
for(let j=0;j<24;j++){
 let a=j*Math.PI/12
 B(0x928775,fx+1.56*Math.sin(a),-.286,fz+1.56*Math.cos(a),.011,.003,.7,0,a)}
G=fire
disc(0x827669,1.23,-.279,.04);disc(0xcfc1a9,1.202,-.255,.029)
for(let j=0;j<12;j++){
 let a=j*Math.PI/6
 B(0x8d8475,fx+.74*Math.sin(a),-.239,fz+.74*Math.cos(a),.012,.003,.915,0,a)}
disc(black,.315,-.166,.16)
obj(new T.CylinderGeometry(.522,.308,.24,64),0x332e2a,fx,.024,fz,1,1,1)
disc(0x171615,.495,.146,.008)
obj(new T.TorusGeometry(.524,.02,8,64),black,fx,.15,fz,1,1,1,Math.PI/2)
for(let k=0;k<6;k++){let a=k*1.07
 let log=C(k%2?0x66422f:0x8c5d3c,fx+.119*Math.sin(a),.191+k*.018,fz+.119*Math.cos(a),.052,.518);log.rotation.set(0,a,1.51)}
// Local +z points away from the bowl.
for(let [i,a] of [-1.22,-.155,1.79,2.85].entries()){
 let c=Math.cos(a),si=Math.sin(a)
 function part(m,x,y,z,w,h,d,p=0){
 let o=B(m,fx+c*x+si*(1.472+z),y-.292,fz-si*x+c*(1.472+z),w,h,d)
 o.rotation.set(p,a,0,'YXZ');return o}
 for(let sign of [-1,1]){
 for(let z of [-.285,.285])part(black,sign*.339,.224,z,.041,.459,.045)
 part(black,sign*.339,.514,-.264,.038,.25,.038)
 part(black,sign*.339,.674,.336,.038,.65,.039,.18)
 part(wood,sign*.339,.635,.016,.072,.048,.711)
 part(black,sign*.339,.385,0,.044,.052,.666)}
 for(let j=0;j<8;j++)part(j%2?wood:oak,0,.427,-.289+j*.081,.649,.037,.073)
 for(let j=0;j<7;j++)part(j%2?oak:wood,0,.478+j*.087,.311+j*.016,.678,.076,.038,.18)
 part(i%2?0xdacbb3:0x607369,0,.493,-.032,.6,.098,.562)
 part(i%2?0x597363:0xe1d3be,0,.731,.249,.585,.437,.116,.21)}
for(let i=0;i<5;i++)B(stone,-2.583-i*.424,-.333,4.15,.37,.052,.769)
G=house
// Illustrative car-centre path and a 3.2 m corridor
const traffic=group(),auto=group()
function routePoint(u){
 let t=Math.min(1,u/16),q=1-t
 if(u<=16)return [20-16*t,11.48*q*q*q+3*10.55*q*q*t+3*8.3*q*t*t+8.3*t*t*t,-(3*(10.55-11.48)*q*q+6*(8.3-10.55)*q*t)/16]
 if(u<=25.4)return [20-u,8.3,0]
 let a=Math.min(Math.PI/2,(u-25.4)/7.1)
 return [-5.4-7.1*Math.sin(a),1.2+7.1*Math.cos(a)-Math.max(0,u-25.4-7.1*Math.PI/2),a]}
function edge(u,d){let [x,z,a]=routePoint(u);return [x-Math.sin(a)*d,z+Math.cos(a)*d]}
G=traffic
for(let t=0;t<42;t+=.72){
 for(let d of [-1.6,1.6]){let [x,z]=edge(t,d),[X,Z]=edge(t+.62,d);line(0xffe3a1,x,z,X,Z,.075,-.244,.019)}
 if(Math.round(t/.72)%5==1){
 let [x,z,a]=routePoint(t)
 for(let j of [-1,1])line(0xffd47c,x,z,x+.49*Math.cos(a)-j*.33*Math.sin(a),z+.49*Math.sin(a)+j*.33*Math.cos(a),.106,-.24,.02)}}
G=auto
const paint=0x427785,wind=0x253c48
B(paint,0,.285,0,4.6,.627,1.85);B(black,0,.023,0,4.54,.185,1.819)
B(wind,.24,.863,0,2.539,.582,1.674)
B(paint,.252,1.169,0,2.365,.087,1.646)
B(wind,-1.224,.823,0,.614,.062,1.646,0,0,.924)
B(wind,1.719,.84,0,.698,.052,1.628,0,0,-.93)
for(let d of [-1,1]){
 for(let x of [-1.379,1.379]){C(black,x,-.02,.829*d,.323,.214,Math.PI/2);C(steel,x,-.02,d*.947,.185,.026,Math.PI/2)}
 for(let x of [-.986,.432,1.46])B(paint,x,.862,.838*d,.09,.591,.034)
 B(0xfff3c7,-2.311,.394,.61*d,.033,.136,.452);B(0xa72721,2.311,.37,.634*d,.032,.181,.416)}
B(black,-2.313,.239,0,.024,.18,.696)
function travel(){
 traffic.visible=auto.visible=$('drive').checked
 $('travel').disabled=!auto.visible
 let [x,z,a]=routePoint(42*$('travel').value/100)
 auto.position.set(x,0,z);auto.rotation.y=-a}
G=house
let blocks=[]
for(let g of [fire,openOffice,shutOffice,deep,middle,pen,interior,house,current,renew,moving,deck,barrier,wicket,car,second,street,screen]){
 for(let a of g.children){
 if(a.geometry==ball)continue
 let bounds=new T.Box3().setFromObject(a),lo=bounds.min,hi=bounds.max
 if(hi.y<.31||lo.y>1.59||lo.x>20||hi.x< -20)continue
 blocks.push([g,lo.x-.157,hi.x+.157,lo.z-.157,hi.z+.157])}}
function blocked(x,z){return blocks.some(([g,l,h,b,t])=>g.visible&&x-g.position.x>l&&x-g.position.x<h&&z-g.position.z>b&&z-g.position.z<t)}
for(let g of [fire,house,old,deck,screen,roof,path,interior,lid,barrier,car,second,wicket,street,current,renew]){
let sets=new Map()
for(let a of g.children){if(fins.includes(a))continue;if(a.geometry!=cube&&a.geometry!=ball&&a.geometry!=tube)continue
let key=a.geometry.id+'-'+a.material.id;if(!sets.has(key))sets.set(key,[]);sets.get(key).push(a)}
for(let ar of sets.values()){let a=ar[0],o=new T.InstancedMesh(a.geometry,a.material,ar.length);ar.forEach((b,i)=>{b.updateMatrix();o.setMatrixAt(i,b.matrix);g.remove(b)});o.castShadow=a.castShadow;o.receiveShadow=true;g.add(o)}}

const views=[
['Overview',[10.8,6.4,12.8],[.35,1,2.67],39,'The extension follows the original side edges. The braai and timber screen face the driveway, keeping the pool side open.'],
['From gate',[16.86,1.27,13.57],[2.4,.75,2.19],40,'The gate is at the far corner. Cars follow the paving to the garages. The pale path branches off towards the entrance steps.'],
['On foot',[8.74,1.27,5.61],[1.06,1.06,1.66],57,'Two lights frame the opening beside the house. Guests can reach the slider without passing the braai.'],
['At the table',[-1.96,1.54,1.73],[1.2,1.02,3.87],78,'The hearth faces the pool. The table sits beyond the crossway so the route from the house stays clear.'],
['Patio plan',[.41,12.4,2.94],[.41,0,2.93],46,'The lighter paving links both flights of steps. The lower part of the plan is the new dining area.'],
['Site plan',[0,37,3.4],[0,0,3.39],48,'The gate is on the right, with the garages above and the pool on the left. Gold shows arrivals and blue shows the pool route.'],
['Pool side',[-9.64,1.29,7.25],[0,1,2.65],44,'The open side gives swimmers direct access to the slider via wide steps. The dining area faces the garden.'],
['From slider',[-1.2,1.56,-.16],[-5.2,.33,4.18],78,'The pool path begins at the left steps, clear of the benches and cooking area.'],
['Whole site',[2.6,29,28],[0,0,3.7],48,'The sliding vehicle gate parks along the fixed fence. A short panel behind the garage closes the route around the back.']]
views.push(
['Inside',[-1.54,1.60,-2.94],[-.37,1.12,2.4],73,'Look out from the dining area. Move closer to the opening with Doorway to check the corner gate.'],
['Doorway',[-1.42,1.6,-1.54],[9.8,1.14,7.28],43,'Standing just inside the opening, looking diagonally to the corner. Move the visitor from the gate towards the steps.'],
['Lounge',[5.74,1.46,-2.72],[1.48,1.16,-.63],74,'The lounge looks across the open living area. The recessed wall limits the angle to the gate.'],
['House plan',[.1,18,-1.24],[.1,0,-1.25],54,'Illustrative rooms based on the supplied layouts. The dining space faces the stoep, with the kitchen behind the lounge.'],
['Dog fence',[12.8,7.5,10.8],[3.1,.75,8.85],59,'The pool side stays connected to the house. The vehicle panel slides towards the boundary. The smaller gate slides beside the patio steps.'],
['Kitchen',[1.07,1.56,-5.94],[.6,1.11,-.52],72,'The island faces the living room and slider. Compare this view with the doorway.'],
['Corner gate',[23.7,4.6,17.44],[12,.58,10.8],49,'The main entrance slides along the street wall. The separate internal vehicle gate leads across the lawn.'])
views[14]=['Kitchen',[.52,1.54,-6.36],[4.16,1.211,-4.84],70,'Keep the freestanding cooker. Select End wall for the microwave, kettle and two air fryers. Use Open storage to inspect the drawers.']
views.push(['Bake station',[2.56,1.58,-6.41],[2.53,1.254,-4.216],70,'The 780 mm deep top leaves about 1.8 m between the mixer zone and your existing cooker. Toggle the equipment to see the clear surface.'],
['Wash up',[5.04,1.57,-5.16],[4.79,1.24,-6.953],76,'The dishwasher sits beside the wide single bowl. Check the fridge swing and dishwasher door against actual appliance sizes.'],
['Dining',[.35,1.595,-3.04],[.88,1.22,-5.95],74,'The breakfast return doubles as a place to finish and serve cakes. Access stays beside the window.'],
['Reverse',[5.48,1.56,-5.61],[1.43,1.127,-5.41],70,'Look towards the dining room. Compare the original divider with the new uninterrupted cooking run.'],
['Cooker',[4.11,1.54,-6.18],[4.08,1.09,-4.39],72,'The same freestanding stove and oven as in Existing. About 1.48 m of clear counter to the right allows space for hot trays.'],
['Kitchen plan',[3.67,5.91,-5.59],[3.67,0,-5.591],53,'Top of plan, from left: fridge, dishwasher and sink. Below: mixer, dough counter, cooker and cooling area. The appliances face down the aisle.'],
['End wall',[4.018,1.546,-5.657],[6.15,1.204,-5.579],68,'Microwave on the right shelf, two air fryers below the wall cupboards and a kettle by the sink. Open End wall storage to see the tray slots.'],
['Peninsula',[2.945,1.387,-5.94],[1.36,.79,-5.024],68,'The breakfast return now has a shallow utensil drawer and two deeper drawers facing into the kitchen.'],
['Drawers',[2.53,1.446,-6.344],[2.492,.59,-4.65],70,'Two 900 mm drawer banks beneath the prep counter. Choose Four deep drawers from Open storage to look inside.'])

views[12][4]='The kitchen stays behind the lounge wall. Compare both layouts from above.'
views[11]=['Lounge',[1.321,1.558,-2.656],[5.015,1.102,-1.956],63,'The sofa runs under the window and returns along the office wall. The glazed double doors swing into the spare room.']
views.push(['TV wall',[4.412,1.151,-.895],[4.14,1.166,-3.756],66,'Seated view from the window side of the sectional. The television faces the main seats.'],
['Office',[7.286,1.542,-2.727],[8.598,1.124,-1.051],76,'A desk beneath the window and a spare sofa leave space for both doors to open. Furniture is illustrative.'],
['Double doors',[4.823,1.592,-2.687],[6.92,1.13,-2.74],69,'Toggle the doors or walk forward through the opening into the office.'],
['Sink corner',[4.857,1.486,-5.352],[6.07,1.971,-6.928],62,'Open shelves wrap the corner. The adjacent doors hinge away from one another. Toggle both to inspect their clearance.'],
['Stove corner',[4.531,1.6,-6.155],[6.32,1.366,-4.349],59,'The wall now continues behind the microwave to the cooker wall. The office opens only into the lounge.'])
views.push(
['Fire pit',[-11.23,4.83,10.48],[-3.62,.62,6.91],50,'Four chairs face a raised bowl on a paved centre. Compare gravel and paving around the seats. Placement and fire clearances need checking on site.'],
['From patio',[-2.06,1.60,4.07],[-4.46,.15,8.38],65,'Step out from the open side of the patio. The pool path stays separate from the seating circle.'],
['By the pool',[-8.26,1.28,9.35],[-3.6,.49,7.54],67,'Look towards the patio from the pool terrace. Two openings between the chairs keep the circle accessible.'],
['Garden plan',[-4.83,18,6.76],[-4.83,0,6.759],57,'The 5.26 m circle sits on the lawn, clear of the direct walkway. Check trees, nearby structures, wind and local restrictions before choosing a pit.'],
['Front wall',[-10.75,2.23,5.93],[-5.77,.55,.12],48,'The floor slab sits behind the brick face along the front of the house.'])
views[1]=['From gate',[16.38,1.27,10.82],[2.4,.75,2.19],45,'The gate is aligned with the angled street edge near the corner. Its exact post positions are unconfirmed.']
views[5]=['Site plan',[-3.33,52,1.18],[-3.33,0,1.179],42,'Scaled to the 41 m boundary and the 6.9 × 4 m pool. The gold and blue walking routes cross the car approach.']
views[6]=['Pool side',[-14.45,1.24,6.5],[-3.9,.75,2.79],48,'The patio is farther from the pool. The path crosses the lawn access near the bedroom end.']
views[8]=['Whole site',[-1.5,35,34],[-3.66,0,1.04],47,'The garden tapers towards the 41 m boundary. The pool is beyond the bedroom wing, with parking alongside the house.']
views[15]=['Corner gate',[23.45,4.18,15.2],[14.74,.59,9.18],53,'The assumed 3.8 m opening starts near the end of the boundary. The sliding gate follows its angle.']
views[30]=['Fire pit',[-11.39,4.14,7.71],[-5.16,.43,3.96],51,'The seating circle is now 3.96 m across. Confirm fire and tree clearances locally before siting any fire bowl.']
views[31]=['From patio',[-2.09,1.6,3.66],[-6.8,.15,4.44],62,'The four seats are tucked towards the bedrooms. The pool path passes behind them.']
views[32]=['By the pool',[-14.14,1.28,10.43],[-3.6,.64,4.42],42,'Look back towards the house from the pool terrace. The lawn carries occasional vehicle traffic.']
views[33]=['Garden plan',[-10,24.2,5.69],[-10,0,5.689],54,'Pool water measures 6.9 × 4 m. The pale dashed lines show a 3.2 m driving corridor, not new paving.']
views.push(['Car route',[-5.4,33.5,21.4],[-2.41,0,2.73],47,'Slide the car from the gate to the side of the house. The example car measures 4.6 × 1.85 m. The dashed corridor is 3.2 m wide.'],
['The turn',[-14.93,15.04,12.49],[-8.54,0,4.91],53,'The example centre line bends through a 7.1 m radius. Keep the grass crossing and pool path free of raised edges.'],
['Parking',[-18.66,6.52,-8.32],[-11.46,0,-1.78],52,'Illustrative parking beside the bedroom wing. Confirm ground conditions, turning space and the route back out.'])
let target=vec(),sph=new T.Spherical(),index=35,walking=false,keys=new Set(),last=0,frame=0
const currentTips={28:"The existing scullery cupboards before renovation.",29:"Existing partition beside the freestanding cooker.",22:'The existing fridge sits beside the short divider.',23:'The low brick breakfast return.',24:'The existing prep counter.',14:'The short tiled divider separates the freestanding cooker from the fridge. The original sink is at the back.',16:'The freestanding range sits beside the tiled divider.',17:'The existing sink, dishwasher and corner cabinets.',18:'The original brick breakfast counter faces the dining table.',19:'The tiled partition blocks the view back along the worktop.',20:'The fridge sits behind the partition beside the freestanding cooker.',21:'Current kitchen with the short partition, breakfast counter and separate wash-up area.'}
function baking(){
 openOffice.visible=$('office').checked;shutOffice.visible=!openOffice.visible
 $('corner').disabled=!renovated
 openCorner.visible=renovated&&$('corner').checked;shutCorner.visible=renovated&&!$('corner').checked

 let choice=renovated?$('storage').value:'0'
 $('storage').disabled=!renovated
 deep.visible=middle.visible=pen.visible=renovated;wallStore.visible=renovated&&choice!='3'
 deep.position.z=choice=='1'?-.561:0;middle.position.z=choice=='1'?-.255:0;pen.position.x=choice=='2'?.385:0

 gear.visible=renovated&&$('kit').checked
 $('tasks').disabled=$('kit').disabled=!renovated
 let lit=renovated&&$('tasks').checked
 for(let light of lights)light.visible=lit
 strip.color.set(lit?0xfff9df:0x9c988e)
 $('desc').textContent=(!renovated&&currentTips[index])||views[index][4]
 if(choice!='0')$('desc').textContent=['','Two 900 mm banks give four deep drawers for ingredients, tins, attachments and decorating tools. Shown staggered for display.','Three drawers face the kitchen. The shallow one holds utensils. Use the two below for piping bags, cutters and scales.','Cupboard doors hidden to show vertical storage for flat trays and baking sheets. The microwave sits on the shelf below.'][+choice]
}
function compare(newer){
 $('storage').value='0';renovated=newer;current.visible=!newer;renew.visible=newer;r.shadowMap.needsUpdate=true;baking()
 $('before').classList.toggle('on',!newer);$('after').classList.toggle('on',newer)
 if(walking&&blocked(cam.position.x,cam.position.z))pick(14)
 else draw()
}
$('before').onclick=()=>compare(false);$('after').onclick=()=>compare(true)
current.visible=false;baking()

function draw(){cam.position.copy(target).add(vec().setFromSpherical(sph));cam.lookAt(target);r.render(scene,cam);checkView()}
const walkPath=[vec(17.04,-.315,11.05),vec(12.1,-.315,7.55),vec(4.6,-.315,1.15),vec(3.96,-.315,1.12)]
function updateVisitor(){
 let p=+$('progress').value/100*2
 if(p<1)guest.position.lerpVectors(walkPath[0],walkPath[1],p)
 else if(p<1.92)guest.position.lerpVectors(walkPath[1],walkPath[2],(p-1)/.92)
 else guest.position.lerpVectors(walkPath[2],walkPath[3],(p-1.92)/.08)
 guest.rotation.y=.78;guest.visible=$('visitor').checked}
function checkView(){
 let st=$('status')
 if(!guest.visible){st.textContent='Enable the visitor to test the view.';return}
 let point=guest.position.clone().add(vec(0,1.55,0)),q=point.clone().project(cam)
 if(Math.abs(q.x)>1||Math.abs(q.y)>1||q.z>1||q.z< -1){st.textContent='Outside the frame. Use Look towards visitor to check the view.';return}
 let groups=[fire,openOffice,shutOffice,current,renew,house,deck,screen,roof,lid,old,interior,barrier,wicket,car,second,moving,street].filter(a=>a.visible)
 let count=0
 for(let [x,y] of [[0,0],[-.07,.06],[.07,.06],[-.14,-.19],[.14,-.19]]){
 let v=point.clone().add(vec(x,y,-x)).sub(cam.position),dist=v.length()
 let ray=new T.Raycaster(cam.position,v.normalize(),.04,dist-.02)
 if(!ray.intersectObjects(groups,true).some(h=>h.object.material!==glazing))count++}
 st.textContent=(count==5?'Clear view':count?'Partial view':'Blocked')+' · '+count+'/5 points visible on head and shoulders.'}
function sync(){travel();r.shadowMap.needsUpdate=true;baking();fire.visible=$('pit').checked;gravel.visible=fire.visible&&!$('hard').checked;paved.visible=fire.visible&&$('hard').checked;$('hard').disabled=!fire.visible;for(let f of fins){f.rotation.y=(f.sideFin?Math.PI/2:0)+($("airy").checked?.12:.45);f.scale.x=$("airy").checked?.056:.084;f.scale.z=$("airy").checked?.05:.077}let on=$('proposal').checked;old.visible=!on;deck.visible=on;roof.visible=on&&$('canopy').checked;screen.visible=on&&$('privacy').checked;path.visible=on&&$('route').checked;
moving.position.x=$('slider').checked?1.458:0;lid.visible=!$('cut').checked
barrier.visible=car.visible=wicket.visible=on&&$('dog').checked
for(let id of ['vehicle','ped'])$(id).disabled=!barrier.visible
$('dog').disabled=!on;second.visible=car.visible;car.position.z=$('vehicle').checked?4.05:0;second.position.z=$('vehicle').checked?2.09:0;wicket.position.z=$('ped').checked?1.29:0
street.position.z=$('mainGate').checked?-4.07:0;street.position.x=-.176*street.position.z
updateVisitor();draw()}
function pick(i){leavePhoto();filterMenu(i);if(i>=35){$('drive').checked=$('vehicle').checked=$('mainGate').checked=true;$('travel').value=i==35?47:i==36?72:100}
 if(walking&&(i==25||views[i][1][1]>2.5))mode(false);index=i;$('seePhoto').textContent=photos[i]?'Realistic view · '+photos[i][0]:'Realistic views · 6';let [name,p,t,f,desc]=views[i];target.set(...t);sph.setFromVector3(vec(...p).sub(target));cam.fov=2*Math.atan(Math.tan((walking?68:f)*Math.PI/360)*Math.max(1,(i==5?1.47:i==8?1.56:i==35?1.45:i==33?1.37:i==21?1.34:i==30?1.21:i>=9&&i!=12?1:1.23)/cam.aspect))*180/Math.PI;cam.updateProjectionMatrix();$('desc').textContent=desc;document.querySelectorAll('nav button').forEach((a,k)=>a.classList.toggle('on',a.dataset.i==i));$('cut').checked=i==12||i==21;$('canopy').checked=i!=4&&i!=5&&i!=12;$('route').checked=i==5||i==4;sync()}
;const areas=[
 ['Driveway & parking',[35,36,37,5,8,15],['drive','travel','mainGate','vehicle','dog','route']],
 ['Garden & pool',[30,31,32,33,6,34],['pit','hard','drive','travel','route']],
 ['Patio & braai',[0,3,4,7,13],['proposal','canopy','privacy','airy','slider','dog','ped','vehicle','route']],
 ['Entrance & visitors',[10,1,2,9],['slider','mainGate','ped','visitor','progress','look','status']],
 ['Lounge & office',[11,25,27,26,18,12],['office','slider','cut']],
 ['Kitchen',[14,16,17,20,19,21],['before','kit','tasks','cut']],
 ['Kitchen storage',[22,23,24,28,29],['before','storage','corner','kit','tasks']]]
const aside=document.querySelector('aside'),nav=document.querySelector('nav'),settings=document.createElement('section'),controls={}
settings.id='tools'
for(let name of new Set(areas.flatMap(a=>a[2]))){
 let node=$(name)
 controls[name]=['look','status'].includes(name)?node:node.parentElement
 controls[name].remove()}
aside.querySelectorAll('b:not(:first-child)').forEach(node=>node.remove())
aside.append($('tip'),settings)
let help=document.createElement('details');help.innerHTML='<summary>Model notes and assumptions</summary>';help.append(aside.querySelector('small'));aside.append(help)
const photos={"30": ["Fire pit", "concept-1.webp"], "3": ["Braai", "concept-2.webp"], "2": ["Entrance", "concept-3.webp"], "32": ["From the pool", "concept-4.webp"], "11": ["Lounge", "concept-5.webp"], "14": ["Kitchen", "concept-6.webp"]},sequence=[30,3,2,32,11,14]
let showing=false,photoID=30,swipeStart=0
const photoButtons=new Map()
function leavePhoto(){
 showing=false;main.classList.remove('gallery');aside.classList.remove('gallery');$('photoPanel').hidden=$('photoNav').hidden=true;nav.hidden=false
 if(activeArea>=0)$('area').value=String(activeArea)
}
function preview(id){
 if(walking)mode(false)
 keys.clear();photoID=id;showing=true;main.classList.add('gallery');aside.classList.add('gallery')
 $('photoPanel').hidden=$('photoNav').hidden=false;nav.hidden=true;$('area').value='gallery'
 let [label,url]=photos[id];$('concept').src=url;$('concept').alt=label+' · AI concept'
 $('photoLabel').textContent=(sequence.indexOf(id)+1)+' / 6   ·   '+label+'   ·   AI concept'
 $('desc').textContent='These fixed images illustrate finishes and light. Details may differ from the 3D model. Choose View in 3D to explore the matching viewpoint.'
 photoButtons.forEach((a,k)=>{a.classList.toggle('on',k==id);a.setAttribute('aria-pressed',String(k==id))})
 aside.scrollTop=0
}
function stepPhoto(delta){preview(sequence[(sequence.indexOf(photoID)+delta+6)%6])}
for(let id of sequence){
 let a=document.createElement('button'),image=document.createElement('img'),name=document.createElement('span')
 image.src=photos[id][1];image.alt='';name.textContent=photos[id][0];a.append(image,name);a.onclick=()=>preview(id);photoButtons.set(id,a);$('photoNav').append(a)}
$('nextImage').onclick=()=>stepPhoto(1);$('previousImage').onclick=()=>stepPhoto(-1)
$('concept').onpointerdown=e=>{swipeStart=e.clientX}
$('concept').onpointerup=e=>{if(Math.abs(e.clientX-swipeStart)>50)stepPhoto(e.clientX<swipeStart?1:-1)}
$('seePhoto').onclick=()=>preview(photos[index]?index:([2,30,3,2,11,14,14][activeArea]||30))
$('back3d').onclick=()=>{leavePhoto();$('storage').value='0';if(photoID==14&&!renovated)compare(true);pick(photoID);el.focus({preventScroll:true});aside.scrollTop=0}
let activeArea=-1
function filterMenu(i){
 let n=areas.findIndex(a=>a[1].includes(i));if(n<0||n===activeArea)return
 activeArea=n;$('area').value=String(n)
 let [,ids,tools]=areas[n]
 nav.replaceChildren()
 for(let id of ids){
 let a=document.createElement('button');a.textContent=views[id][0];a.dataset.i=id
 a.onclick=()=>{if(id==28&&renovated)$('corner').checked=true;$('storage').value=renovated&&id==24?'1':renovated&&id==23?'2':'0';pick(id)}
 nav.append(a)}
 for(let [name,c] of Object.entries(controls)){c.hidden=!tools.includes(name);settings.append(c)}
 for(let name of tools)settings.append(controls[name])
 aside.scrollTop=0
}
areas.forEach(([label],i)=>$('area').add(new Option(label,i)))
$('area').add(new Option('Realistic views','gallery'),0)
filterMenu(index)
$('area').onchange=()=>{
 if($('area').value==='gallery'){preview(photos[index]?index:photoID);return}
 let chosen=$('area').value;leavePhoto();$('area').value=chosen
 let n=+$('area').value
 $('storage').value='0'
 if(n===3){$('drive').checked=false;$('mainGate').checked=false;$('vehicle').checked=false;$('visitor').checked=true}
 else if(n!==0){if(activeArea===0){$('drive').checked=false;$('vehicle').checked=false;$('mainGate').checked=false}$('visitor').checked=false}
 else $('visitor').checked=false
 pick(areas[n][1][0]);el.focus({preventScroll:true});aside.scrollTop=0}
document.querySelectorAll('input').forEach(a=>a.oninput=()=>a.id=='gate'?pick(1):sync())
$('look').onclick=()=>{
 $('visitor').checked=true;updateVisitor();let eye=cam.position.clone();target.copy(guest.position).add(vec(0,1.54,0));sph.setFromVector3(eye.sub(target));draw()}
let el=r.domElement;
if(touchUI){document.querySelector('footer').textContent='Drag to orbit · Pinch to zoom · Two fingers to pan';$('fps').textContent='Walk';$('tip').textContent='Choose Walk, then hold the arrows and drag to look around.'}
el.oncontextmenu=e=>e.preventDefault()
let footer=document.querySelector('footer'),original=footer.textContent
function aim(eye){target.copy(eye).sub(vec().setFromSpherical(sph));draw()}
function level(x,z){
 if(z<0)return 1.60
 if(z<($('proposal').checked?5.61:2.02)){
 if(x>=-2.27&&x<=3.09)return 1.60
 if((x>3.09&&x<3.85&&z<2)||(x< -2.27&&x> -3.03&&z<2.33))return (x>3.47||x< -2.65)?1.36:1.48}
 return 1.27}
function mode(enabled){
 walking=enabled;keys.clear()
 $('fps').classList.toggle('on',walking);$('orbit').classList.toggle('on',!walking)
 $('tip').textContent=walking?'↑ ↓ move · ← → turn · WASD move · drag to look · Shift faster · Esc orbit':'Arrow keys start the walkthrough. Drag to orbit.'
 footer.textContent=walking?'↑ ↓ Walk   /   ← → Turn   /   A D Strafe   /   Drag to look   /   Esc Orbit':original
 main.classList.toggle('moving',walking)
 if(touchUI){$('tip').textContent='In Walk mode, hold an arrow to move and drag to look around.';footer.textContent='Drag to orbit · Pinch to zoom · Two fingers to pan'}
 if(walking){
 if(cam.position.y>2.6||cam.position.y<.65||blocked(cam.position.x,cam.position.z)){pick(index>=30?31:14);return}
 let eye=cam.position.clone();eye.y=level(eye.x,eye.z)
 sph.radius=3;cam.fov=68;cam.updateProjectionMatrix();aim(eye)}
 else draw()}
$('fps').onclick=()=>mode(true);$('orbit').onclick=()=>mode(false)
function tick(time){
 frame=0
 if(!walking||!keys.size)return
 let dt=Math.min(.048,(time-last)/1000);last=time
 const hit=k=>keys.has(k)?1:0
 let speed=dt*(hit('ShiftLeft')||hit('ShiftRight')?2.95:1.63)
 let eye=cam.position.clone()
 sph.theta+=(hit('ArrowLeft')-hit('ArrowRight'))*dt*1.7
 let f=(hit('ArrowUp')||hit('KeyW'))-(hit('ArrowDown')||hit('KeyS')),side=hit('KeyD')-hit('KeyA')
 let sn=Math.sin(sph.theta),cs=Math.cos(sph.theta)
 speed/=Math.max(1,Math.hypot(f,side))
 let x=eye.x+speed*(side*cs-f*sn),z=eye.z-speed*(f*cs+side*sn)
 if(!blocked(x,eye.z))eye.x=x
 if(!blocked(eye.x,z))eye.z=z
 eye.y=level(eye.x,eye.z);aim(eye)
 frame=requestAnimationFrame(tick)}
window.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey)return
 if(showing){if(e.code=='Escape'){$('back3d').click();return}
 if(e.target.tagName!='SELECT'&&['ArrowRight','ArrowLeft'].includes(e.code)){e.preventDefault();stepPhoto(e.code=='ArrowRight'?1:-1)}return}
 if(e.code=='Escape'||e.code=='KeyF'){if(!e.repeat)mode(e.code=='KeyF'&&!walking);return}
 if((e.target.type=='range'||e.target.tagName=='SELECT')&&e.code.startsWith('Arrow'))return
 if(!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','KeyW','KeyS','KeyA','KeyD','ShiftLeft','ShiftRight'].includes(e.code))return
 if(!walking&&e.code.startsWith('Shift'))return
 e.preventDefault();if(!walking)mode(true);keys.add(e.code)
 if(!frame){last=performance.now()-23;tick(performance.now())}})
window.addEventListener('keyup',e=>keys.delete(e.code))
window.addEventListener('blur',()=>keys.clear())
el.tabIndex=0;el.style.outline='none'
const pointers=new Map()
for(let button of document.querySelectorAll('#pad button')){
 button.onpointerdown=e=>{e.preventDefault();button.setPointerCapture(e.pointerId);keys.add(button.dataset.key)
 if(!frame){last=performance.now()-23;tick(performance.now())}}
 button.onlostpointercapture=button.onpointercancel=button.onpointerup=()=>keys.delete(button.dataset.key)
 button.oncontextmenu=e=>e.preventDefault()}
el.onpointerdown=e=>{el.focus({preventScroll:true});el.setPointerCapture(e.pointerId);pointers.set(e.pointerId,[e.clientX,e.clientY])}
el.onpointerup=el.onpointercancel=el.onlostpointercapture=e=>pointers.delete(e.pointerId)
el.onpointermove=e=>{
 let old=pointers.get(e.pointerId);if(!old)return
 let dx=e.clientX-old[0],dy=e.clientY-old[1];pointers.set(e.pointerId,[e.clientX,e.clientY])
 if(pointers.size>1){
 let q=[...pointers.entries()].find(([id])=>id!==e.pointerId)[1]
 let factor=Math.max(1,Math.hypot(q[0]-old[0],q[1]-old[1]))/Math.max(1,Math.hypot(q[0]-e.clientX,q[1]-e.clientY))
 if(walking){cam.fov=T.MathUtils.clamp(cam.fov*factor,35,95);cam.updateProjectionMatrix()}
 else{sph.radius=T.MathUtils.clamp(sph.radius*factor,.5,74);target.add(vec(-dx,dy,0).applyQuaternion(cam.quaternion).multiplyScalar(sph.radius/main.clientHeight*.5))}
 draw();return}
 if(walking){let eye=cam.position.clone();sph.theta-=dx*.005;sph.phi=T.MathUtils.clamp(sph.phi-dy*.005,.12,3.02);aim(eye);return}
 if(e.buttons==2||e.shiftKey)target.add(vec(-dx,dy,0).applyQuaternion(cam.quaternion).multiplyScalar(sph.radius/main.clientHeight))
 else{sph.theta-=dx*.006;sph.phi=T.MathUtils.clamp(sph.phi-dy*.006,.001,1.68)}draw()}
el.onwheel=e=>{e.preventDefault();if(walking){cam.fov=T.MathUtils.clamp(cam.fov+e.deltaY*.04,35,88);cam.updateProjectionMatrix()}else sph.radius=T.MathUtils.clamp(sph.radius*Math.exp(e.deltaY*.001),.5,74);draw()}
let loaded=false;function resize(){let w=main.clientWidth,h=main.clientHeight;cam.aspect=w/h;r.setPixelRatio(Math.min(touchUI?1.25:1.6,devicePixelRatio));r.setSize(w,h);if(loaded){cam.updateProjectionMatrix();draw()}else{pick(index);loaded=true}}
$('office').oninput=()=>{if(walking&&cam.position.x>6.27&&cam.position.x<7.56&&cam.position.z< -1.72&&cam.position.z> -3.8)pick(27);sync()}
$('drive').oninput=()=>{$('mainGate').checked=$('vehicle').checked=$('drive').checked;sync()}
for(let id of ['mainGate','vehicle'])$(id).oninput=()=>{if(!$(id).checked)$('drive').checked=false;sync()}
$('visitor').checked=false
window.onresize=resize;resize();preview(30)
