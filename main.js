import * as THREE from 'three';
import './style.css';
document.querySelector('#app').innerHTML=`
<div id="game"></div><div class="hud">
<header><div class="brand">TERRA RACER<small>INDIA DRIVE EXPERIENCE</small></div>
<select id="vehicle"><option value="bike">Sports Bike</option><option value="car">Racing Car</option></select>
<select id="route"><option value="city">City Road</option><option value="express">Expressway</option></select><select id="region"><option value="city">India City</option><option value="kashmir">Jammu &amp; Kashmir</option><option value="uttarakhand">Uttarakhand</option></select></header>
<div class="panel"><b><span id="speed">0</span> KM/H</b><p id="status">READY TO DRIVE</p><button id="location">◎ My location</button><button id="walk">Walk mode: OFF</button></div>
<div class="landmark" id="landmark">INDIA ROAD • CITY</div>
<div class="controls"><div><button id="left">◀</button><button id="right">▶</button></div><div><button id="brake" class="brake">BRAKE</button><button id="gas" class="gas">GO</button></div></div>
<div id="message"></div>
<div class="overlay" id="welcome"><div class="dialog"><small>WELCOME TO</small><h1>TERRA RACER</h1><p>Explore an India-inspired 3D driving world with city streets, expressways, a sports bike and a racing car.</p><p class="note">Prototype game. GPS needs device permission.</p><button id="start" class="primary">START DRIVE</button></div></div>
<div class="overlay hidden" id="crash"><div class="dialog"><small>DRIVE PAUSED</small><h1>ROAD EXIT</h1><p>Your vehicle left the road corridor. The drive has stopped.</p><button id="restart" class="primary">RESTART DRIVE</button></div></div></div>`;
const scene=new THREE.Scene();scene.background=new THREE.Color(0x8bc9e8);scene.fog=new THREE.Fog(0x8bc9e8,65,240);
const camera=new THREE.PerspectiveCamera(62,innerWidth/innerHeight,.1,700);camera.position.set(0,5.2,10);
const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.8));renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=true;document.querySelector('#game').appendChild(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xeaf7ff,0x536341,2));const sun=new THREE.DirectionalLight(0xffffff,2);sun.position.set(-18,30,12);sun.castShadow=true;scene.add(sun);
const mat=c=>new THREE.MeshStandardMaterial({color:c,roughness:.82});
const regionGroup=new THREE.Group();scene.add(regionGroup);const cityProps=[];
function mountain(x,z,r,h,color){const m=new THREE.Mesh(new THREE.ConeGeometry(r,h,7),mat(color));m.position.set(x,h/2-1,z);regionGroup.add(m);const cap=new THREE.Mesh(new THREE.ConeGeometry(r*.48,h*.43,7),mat(0xf2f8ff));cap.position.set(x,h*.76-1,z);regionGroup.add(cap)}
function buildRegion(kind){while(regionGroup.children.length){const o=regionGroup.children.pop();o.geometry?.dispose();if(Array.isArray(o.material))o.material.forEach(v=>v.dispose());else o.material?.dispose()}
 const snow=kind==='kashmir',green=kind==='uttarakhand';
 for(let z=25;z>-850;z-=42){mountain(-24-(Math.sin(z)*3),z,17,24+Math.abs(Math.sin(z*.07))*22,snow?0x718ba0:0x527b65);mountain(24+(Math.cos(z)*3),z-17,18,26+Math.abs(Math.cos(z*.05))*24,snow?0x8197a8:0x416b58);}
 const verge=new THREE.Mesh(new THREE.PlaneGeometry(65,900),mat(snow?0xe5f1f8:0x3e8552));verge.rotation.x=-Math.PI/2;verge.position.set(0,.025,-390);regionGroup.add(verge);
 if(snow){for(let z=-35;z>-800;z-=115){const ice=new THREE.Mesh(new THREE.BoxGeometry(3.4,10,1.2),new THREE.MeshStandardMaterial({color:0x8eeaff,metalness:.18,roughness:.2,transparent:true,opacity:.88}));ice.position.set(-16,7,z);regionGroup.add(ice);const base=new THREE.Mesh(new THREE.ConeGeometry(3,3,8),mat(0xeaf7ff));base.rotation.x=Math.PI; base.position.set(-16,1.3,z);regionGroup.add(base)}}
 if(green){for(let z=10;z>-800;z-=65){const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.18,.25,3,7),mat(0x62432c));trunk.position.set(18,1.5,z);regionGroup.add(trunk);const crown=new THREE.Mesh(new THREE.ConeGeometry(2.1,5,7),mat(0x1c6943));crown.position.set(18,5,z);regionGroup.add(crown)}}
}
buildRegion('city');
const ground=new THREE.Mesh(new THREE.PlaneGeometry(420,900),mat(0x477d48));ground.rotation.x=-Math.PI/2;ground.position.z=-390;scene.add(ground);
const road=new THREE.Mesh(new THREE.PlaneGeometry(15,900),mat(0x303840));road.rotation.x=-Math.PI/2;road.position.y=.015;road.position.z=-390;scene.add(road);
for(const x of [-7.2,7.2]){const e=new THREE.Mesh(new THREE.BoxGeometry(.16,.06,900),mat(0xf5f0d8));e.position.set(x,.05,-390);scene.add(e)}
for(let z=28;z>-850;z-=13){const d=new THREE.Mesh(new THREE.BoxGeometry(.18,.035,5.2),mat(0xf4e6a5));d.position.set(0,.055,z);scene.add(d)}
function building(x,z,h,c){const b=new THREE.Mesh(new THREE.BoxGeometry(5,h,4),mat(c));b.position.set(x,h/2,z);b.castShadow=true;scene.add(b);for(let y=1.5;y<h-1;y+=3){const w=new THREE.Mesh(new THREE.BoxGeometry(.55,.7,.04),mat(0x31566e));w.position.set(x,y,z+2.03);scene.add(w)}}
function tree(x,z){const t=new THREE.Mesh(new THREE.CylinderGeometry(.16,.22,1.8,7),mat(0x68452b));t.position.set(x,.9,z);scene.add(t);const c=new THREE.Mesh(new THREE.SphereGeometry(1.15,9,8),mat(0x286a3c));c.position.set(x,2.25,z);scene.add(c)}
for(let z=20;z>-820;z-=25){const before=scene.children.length;building(-14,z,9+Math.random()*18,0xc9b99d);building(14,z-10,8+Math.random()*20,0xb6c4cf);tree(-8.8,z-8);tree(8.8,z-18);cityProps.push(...scene.children.slice(before))}
for(const x of [-4.9,4.9]){const p=new THREE.Mesh(new THREE.BoxGeometry(1.25,6.2,1.35),mat(0xc5a477));p.position.set(x,3.1,-82);scene.add(p)}
const gate=new THREE.Mesh(new THREE.BoxGeometry(11,1.35,1.5),mat(0xc5a477));gate.position.set(0,6.1,-82);scene.add(gate);
const player=new THREE.Group();scene.add(player);let vehicle='bike';
function clear(){while(player.children.length){const c=player.children[0];player.remove(c);c.geometry?.dispose();c.material?.dispose()}}
function makeVehicle(){clear();if(vehicle==='car'){const b=new THREE.Mesh(new THREE.BoxGeometry(1.8,.68,3.1),mat(0xd93636));b.position.y=.82;player.add(b);const cab=new THREE.Mesh(new THREE.BoxGeometry(1.35,.68,1.45),mat(0x19374c));cab.position.set(0,1.43,-.12);player.add(cab);for(const x of [-.94,.94])for(const z of [-1.05,1.05]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.34,.34,.2,16),mat(0x111318));w.rotation.z=Math.PI/2;w.position.set(x,.35,z);player.add(w)}}else{const b=new THREE.Mesh(new THREE.BoxGeometry(.42,.72,1.8),mat(0x08a9e8));b.position.y=.82;player.add(b);for(const z of [-.78,.78]){const w=new THREE.Mesh(new THREE.TorusGeometry(.4,.11,9,20),mat(0x111318));w.rotation.y=Math.PI/2;w.position.set(0,.43,z);player.add(w)}const r=new THREE.Mesh(new THREE.SphereGeometry(.3,12,10),mat(0xffc18d));r.position.set(0,1.48,-.1);player.add(r);const h=new THREE.Mesh(new THREE.SphereGeometry(.32,12,10),mat(0x172c46));h.position.set(0,1.78,-.12);player.add(h)}}makeVehicle();
document.querySelector('#vehicle').onchange=e=>{vehicle=e.target.value;makeVehicle()};
document.querySelector('#route').onchange=e=>{const ex=e.target.value==='express';scene.fog.far=ex?290:210;document.querySelector('#status').textContent=ex?'EXPRESSWAY SELECTED':'CITY ROAD SELECTED'};
document.querySelector('#region').onchange=e=>{const v=e.target.value;buildRegion(v);cityProps.forEach(o=>o.visible=v==='city');const labels={city:'INDIA ROAD • CITY',kashmir:'JAMMU & KASHMIR • SNOW & ICEFALL',uttarakhand:'UTTARAKHAND • HIMALAYAN VIEWS'};document.querySelector('#landmark').textContent=labels[v];scene.background=new THREE.Color(v==='kashmir'?0xb8d8ed:v==='uttarakhand'?0x9acde3:0x8bc9e8);scene.fog.color.copy(scene.background);document.querySelector('#status').textContent=labels[v]};
const pressed={gas:false,brake:false,left:false,right:false},state={speed:0,crashed:false,walking:false,steer:0};
function bind(id){const el=document.getElementById(id);el.onpointerdown=e=>{e.preventDefault();pressed[id]=true};['pointerup','pointerleave','pointercancel'].forEach(ev=>el.addEventListener(ev,()=>pressed[id]=false))}
['gas','brake','left','right'].forEach(bind);
document.querySelector('#walk').onclick=()=>{state.walking=!state.walking;state.speed=0;document.querySelector('#walk').textContent=`Walk mode: ${state.walking?'ON':'OFF'}`;document.querySelector('#status').textContent=state.walking?'WALK MODE':'DRIVE MODE'};
document.querySelector('#location').onclick=()=>{const m=document.querySelector('#message');if(!navigator.geolocation){m.textContent='Location is not supported.';return}m.textContent='Requesting location permission…';navigator.geolocation.getCurrentPosition(p=>{m.textContent=`Location: ${p.coords.latitude.toFixed(4)}, ${p.coords.longitude.toFixed(4)}`},()=>{m.textContent='Location unavailable. Check GPS and permission.'},{enableHighAccuracy:true,timeout:10000,maximumAge:10000})};
function stop(){state.crashed=true;state.speed=0;Object.keys(pressed).forEach(k=>pressed[k]=false);document.querySelector('#crash').classList.remove('hidden');document.querySelector('#status').textContent='DRIVE STOPPED'}
document.querySelector('#start').onclick=()=>document.querySelector('#welcome').classList.add('hidden');
document.querySelector('#restart').onclick=()=>{state.crashed=false;state.speed=0;state.steer=0;player.position.set(0,0,0);player.rotation.set(0,0,0);document.querySelector('#crash').classList.add('hidden');document.querySelector('#status').textContent='READY TO DRIVE'};
const clock=new THREE.Clock();function animate(){requestAnimationFrame(animate);const dt=Math.min(clock.getDelta(),.04);
if(!state.crashed&&!state.walking){if(pressed.gas)state.speed=Math.min(170,state.speed+58*dt);else state.speed=Math.max(0,state.speed-12*dt);if(pressed.brake)state.speed=Math.max(0,state.speed-95*dt);const s=(pressed.left?1:0)-(pressed.right?1:0);state.steer+=(s-state.steer)*Math.min(1,dt*7);player.position.x+=state.steer*(.8+state.speed/75)*dt*4.2;player.position.x=THREE.MathUtils.clamp(player.position.x,-10,10);player.rotation.z=-state.steer*.12;if(Math.abs(player.position.x)>7.8&&state.speed>24)stop()}
else if(state.walking){state.speed=0;const s=(pressed.left?1:0)-(pressed.right?1:0);player.position.x=THREE.MathUtils.clamp(player.position.x+s*dt*2,-6,6)}
camera.position.x+=(player.position.x*.34-camera.position.x)*Math.min(1,dt*3);camera.lookAt(player.position.x*.2,1.05,-8);document.querySelector('#speed').textContent=Math.round(state.speed);renderer.render(scene,camera)}
animate();window.addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
