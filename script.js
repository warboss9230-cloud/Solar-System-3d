import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const data = [
 {id:'sun',en:'Sun',hi:'सूर्य',color:'#ffb52e',size:1.55,orbit:0,period:'—',distance:'0 km',diameter:'1,392,700 km',gravity:'274 m/s²',temp:'≈ 5,500°C (surface)',moons:'—',rotation:'≈ 25–36 days',summary:'The star at the centre of our solar system. It produces energy through nuclear fusion in its core. / हमारे सौरमंडल के केंद्र में स्थित तारा। इसके केंद्र में नाभिकीय संलयन से ऊर्जा बनती है।',fact:'Sunlight takes about 8 minutes 20 seconds to reach Earth. / सूर्य का प्रकाश पृथ्वी तक पहुँचने में लगभग 8 मिनट 20 सेकंड लेता है।'},
 {id:'mercury',en:'Mercury',hi:'बुध',color:'#a9a7a2',size:.28,orbit:2.55,period:'88 Earth days',distance:'57.9 million km',diameter:'4,879 km',gravity:'3.7 m/s²',temp:'−180 to 430°C',moons:'0',rotation:'58.6 Earth days',summary:'The smallest planet and the closest planet to the Sun. It has a heavily cratered rocky surface. / सबसे छोटा और सूर्य के सबसे निकट ग्रह। इसकी चट्टानी सतह पर बहुत से गड्ढे हैं।',fact:'A solar day on Mercury lasts about 176 Earth days. / बुध पर एक सौर दिन लगभग 176 पृथ्वी-दिन का होता है।'},
 {id:'venus',en:'Venus',hi:'शुक्र',color:'#e5b66c',size:.43,orbit:3.55,period:'225 Earth days',distance:'108.2 million km',diameter:'12,104 km',gravity:'8.87 m/s²',temp:'≈ 465°C',moons:'0',rotation:'243 Earth days',summary:'A rocky world with a thick carbon-dioxide atmosphere and intense greenhouse heating. / घने कार्बन-डाइऑक्साइड वातावरण वाला चट्टानी ग्रह, जहाँ ग्रीनहाउस प्रभाव बहुत तीव्र है।',fact:'Venus rotates in the opposite direction to most planets. / शुक्र अधिकांश ग्रहों की तुलना में उल्टी दिशा में घूमता है।'},
 {id:'earth',en:'Earth',hi:'पृथ्वी',color:'#398be8',size:.48,orbit:4.7,period:'365.25 days',distance:'149.6 million km',diameter:'12,742 km',gravity:'9.81 m/s²',temp:'Average ≈ 15°C',moons:'1',rotation:'23 h 56 min',summary:'Our home planet has liquid water on the surface and a life-supporting atmosphere. / हमारा घर। इसकी सतह पर तरल जल और जीवन के अनुकूल वातावरण है।',fact:'About 71% of Earth’s surface is covered by water. / पृथ्वी की लगभग 71% सतह जल से ढकी है।'},
 {id:'mars',en:'Mars',hi:'मंगल',color:'#d66b45',size:.36,orbit:5.9,period:'687 Earth days',distance:'227.9 million km',diameter:'6,779 km',gravity:'3.71 m/s²',temp:'Average ≈ −65°C',moons:'2',rotation:'24 h 37 min',summary:'The Red Planet has iron-rich dust, giant volcanoes and ancient river-like landforms. / लाल ग्रह, जिसकी धूल में लौह ऑक्साइड है। यहाँ विशाल ज्वालामुखी और प्राचीन जल-प्रवाह के निशान हैं।',fact:'Olympus Mons on Mars is the largest known volcano in the solar system. / मंगल का ओलंपस मॉन्स सौरमंडल का सबसे बड़ा ज्ञात ज्वालामुखी है।'},
 {id:'jupiter',en:'Jupiter',hi:'बृहस्पति',color:'#d7a477',size:1.05,orbit:8.0,period:'11.86 Earth years',distance:'778.6 million km',diameter:'139,820 km',gravity:'24.79 m/s²',temp:'Cloud tops ≈ −110°C',moons:'95+ known',rotation:'9 h 56 min',summary:'The largest planet, a gas giant with bands of clouds and the famous Great Red Spot. / सबसे बड़ा ग्रह। यह गैस दानव है, जिस पर बादलों की पट्टियाँ और विशाल लाल धब्बा है।',fact:'Jupiter’s Great Red Spot is a giant storm that has lasted for centuries. / बृहस्पति का ग्रेट रेड स्पॉट सदियों से सक्रिय विशाल तूफान है।'},
 {id:'saturn',en:'Saturn',hi:'शनि',color:'#d9c18a',size:.9,orbit:10.5,period:'29.45 Earth years',distance:'1.43 billion km',diameter:'116,460 km',gravity:'10.44 m/s²',temp:'≈ −140°C',moons:'146+ known',rotation:'≈ 10.7 hours',summary:'A gas giant famous for its extensive rings made mostly of ice and rocky particles. / बर्फ और चट्टानी कणों से बने शानदार छल्लों वाला गैस दानव।',fact:'Saturn is less dense than water on average. / औसतन शनि का घनत्व पानी से भी कम है।'},
 {id:'uranus',en:'Uranus',hi:'अरुण',color:'#83d9dc',size:.66,orbit:13.0,period:'84 Earth years',distance:'2.87 billion km',diameter:'50,724 km',gravity:'8.69 m/s²',temp:'≈ −195°C',moons:'28 known',rotation:'≈ 17 h 14 min',summary:'An ice giant with a blue-green atmosphere. Its rotation axis is tilted dramatically. / नीले-हरे वातावरण वाला हिम दानव। इसका घूर्णन अक्ष बहुत अधिक झुका हुआ है।',fact:'Uranus rotates almost on its side. / अरुण लगभग अपनी करवट पर घूमता है।'},
 {id:'neptune',en:'Neptune',hi:'वरुण',color:'#416de0',size:.64,orbit:15.5,period:'164.8 Earth years',distance:'4.50 billion km',diameter:'49,244 km',gravity:'11.15 m/s²',temp:'≈ −200°C',moons:'16 known',rotation:'≈ 16 hours',summary:'A distant ice giant with deep-blue colour and extremely fast winds. / दूर स्थित नीला हिम दानव, जहाँ अत्यंत तेज हवाएँ चलती हैं।',fact:'Neptune was mathematically predicted before it was directly observed. / वरुण की खोज से पहले गणितीय गणना द्वारा उसके अस्तित्व का अनुमान लगाया गया था।'},
 {id:'ceres',en:'Ceres',hi:'सेरेस',color:'#aaa79e',size:.20,orbit:6.9,period:'4.6 Earth years',distance:'414 million km',diameter:'≈ 940 km',gravity:'0.27 m/s²',temp:'≈ −105°C',moons:'0',rotation:'≈ 9 hours',summary:'Ceres is the largest object in the asteroid belt and is classified as a dwarf planet. / सेरेस क्षुद्रग्रह पट्टी का सबसे बड़ा पिंड और एक बौना ग्रह है।',fact:'Ceres contains water ice and may have had briny liquid water underground. / सेरेस पर जल-बर्फ है और भूमिगत नमकीन पानी रहा हो सकता है।'},
 {id:'pluto',en:'Pluto',hi:'प्लूटो',color:'#b99a80',size:.24,orbit:18.2,period:'248 Earth years',distance:'5.9 billion km',diameter:'2,377 km',gravity:'0.62 m/s²',temp:'≈ −230°C',moons:'5',rotation:'6.4 Earth days',summary:'Pluto is a dwarf planet in the Kuiper Belt, beyond Neptune. / प्लूटो नेपच्यून से आगे काइपर बेल्ट में स्थित एक बौना ग्रह है।',fact:'Pluto has five known moons; its largest moon is Charon. / प्लूटो के पाँच ज्ञात चंद्रमा हैं; सबसे बड़ा कैरन है।'}
];

const i18n = {
 en:{guide:'Guide',interactive:'INTERACTIVE 3D MODEL',title:'Our Solar System',live:'LIVE SIMULATION',loading:'Loading 3D solar system…',hint:'Drag: Rotate · Scroll/Pinch: Zoom · Select a planet',scale:'Planet sizes and distances are not shown to the same scale.',pause:'Pause',play:'Play',speed:'Speed',orbits:'Orbits',labels:'Labels',explore:'EXPLORE',bodies:'Celestial bodies',tip:'Select a planet to explore its details.',planetProfile:'PLANET PROFILE',didYouKnow:'DID YOU KNOW?',sunFacts:'THE STAR AT THE CENTER',sunTitle:'The Sun — Our Star',sunText:'The Sun is a G-type main-sequence star. Nuclear fusion in its core converts hydrogen into helium and releases energy.',sunDiameter:'Diameter',surfaceTemp:'Surface temperature',sunAge:'Age',quickFacts:'QUICK FACTS',spaceFacts:'Space facts',fact1:'There are 8 officially recognised planets in our solar system.',fact2:'Jupiter is the largest planet.',fact3:'Mercury is the closest planet to the Sun.',fact4:'Neptune takes about 165 Earth years to orbit the Sun.',footer:'Learn science, explore the universe.',howTitle:'How to explore',how1:'Drag the 3D view with your finger or mouse to rotate.',how2:'Pinch or use the mouse wheel to zoom.',how3:'Tap a planet to open its information.',how4:'Change orbital speed with the slider.',howNote:'Internet is required because Three.js is loaded from a CDN.',dwarfTitle:'Dwarf planets',dwarfText:'Objects such as Pluto and Ceres orbit the Sun but do not meet all the criteria for a planet.',missionsTitle:'Space missions'},
 hi:{guide:'जानकारी',interactive:'इंटरैक्टिव 3D मॉडल',title:'हमारा सौरमंडल',live:'लाइव सिमुलेशन',loading:'3D सौरमंडल लोड हो रहा है…',hint:'खींचें: घुमाएँ · Pinch: Zoom · ग्रह चुनें',scale:'ग्रहों का आकार और दूरी एक ही अनुपात में नहीं दिखाए गए हैं।',pause:'रोकें',play:'चलाएँ',speed:'गति',orbits:'कक्षाएँ',labels:'नाम',explore:'खोजें',bodies:'खगोलीय पिंड',tip:'किसी ग्रह को चुनकर उसकी जानकारी देखें।',planetProfile:'ग्रह की जानकारी',didYouKnow:'क्या आप जानते हैं?',sunFacts:'केंद्र में स्थित तारा',sunTitle:'सूर्य — हमारा तारा',sunText:'सूर्य एक G-type मुख्य-अनुक्रम तारा है। इसके केंद्र में नाभिकीय संलयन हाइड्रोजन को हीलियम में बदलता है और ऊर्जा उत्पन्न करता है।',sunDiameter:'व्यास',surfaceTemp:'सतह का तापमान',sunAge:'आयु',quickFacts:'रोचक तथ्य',spaceFacts:'अंतरिक्ष तथ्य',fact1:'हमारे सौरमंडल में 8 मान्य ग्रह हैं।',fact2:'बृहस्पति सबसे बड़ा ग्रह है।',fact3:'बुध सूर्य के सबसे निकट ग्रह है।',fact4:'वरुण को सूर्य की एक परिक्रमा में लगभग 165 पृथ्वी-वर्ष लगते हैं।',footer:'विज्ञान सीखें, ब्रह्मांड खोजें।',howTitle:'कैसे इस्तेमाल करें',how1:'3D दृश्य को उँगली या माउस से खींचकर घुमाएँ।',how2:'Pinch या माउस व्हील से Zoom करें।',how3:'किसी ग्रह पर टैप करके उसकी जानकारी खोलें।',how4:'गति स्लाइडर से परिक्रमा की रफ्तार बदलें।',howNote:'Three.js CDN से लोड होता है, इसलिए इंटरनेट आवश्यक है।',dwarfTitle:'बौने ग्रह / Dwarf planets',dwarfText:'प्लूटो और सेरेस जैसे पिंड सूर्य की परिक्रमा करते हैं, लेकिन ग्रह की सभी शर्तें पूरी नहीं करते।',missionsTitle:'अंतरिक्ष मिशन / Space missions'}
};
let lang='hi', running=true, showOrbits=true, showLabels=true, speed=1, selected='earth';
const $=id=>document.getElementById(id);
function applyLanguage(){document.querySelectorAll('[data-i18n]').forEach(el=>{const k=el.dataset.i18n;el.textContent=i18n[lang][k]||el.textContent;});renderList();showDetails(selected);}
function nameOf(p){return lang==='hi'?p.hi:p.en;}
function renderList(filter=''){
 const list=$('planetList');list.innerHTML='';
 data.forEach(p=>{if(!(p.en+' '+p.hi).toLowerCase().includes(filter.toLowerCase()))return;
 const b=document.createElement('button');b.className='planet-item'+(p.id===selected?' selected':'');b.innerHTML=`<span class="planet-dot" style="background:${p.color}"></span><span class="planet-label">${p.hi} · ${p.en}<span class="planet-sub">${p.id==='sun'?'Star / तारा':'Planet / ग्रह'}</span></span><span class="planet-arrow">›</span>`;
 b.addEventListener('click',()=>selectBody(p.id));list.appendChild(b);
 });
}
function showDetails(id){
 const p=data.find(x=>x.id===id);if(!p)return;
 $('detailName').textContent=`${p.hi} · ${p.en}`;$('detailSummary').textContent=p.summary;$('detailFact').textContent=p.fact;
 const fields=[['Distance from Sun / सूर्य से दूरी',p.distance],['Diameter / व्यास',p.diameter],['Gravity / गुरुत्वाकर्षण',p.gravity],['Temperature / तापमान',p.temp],['Known moons / ज्ञात चंद्रमा',p.moons],['Rotation / घूर्णन',p.rotation],['Orbit / परिक्रमा अवधि',p.period]];
 $('stats').innerHTML=fields.map(([k,v])=>`<div class="stat"><b>${v}</b><small>${k}</small></div>`).join('');
}
function selectBody(id){selected=id;renderList($('search').value);showDetails(id);$('details').classList.add('open');if(objects[id])focusObject(objects[id]);}

let scene,camera,renderer,controls,raycaster,mouse,objects={},labels=[],orbitLines=[],clock;
const sceneEl=$('scene');
function makeTexture(base,accent,kind){
 const c=document.createElement('canvas');c.width=512;c.height=256;const ctx=c.getContext('2d');
 const g=ctx.createLinearGradient(0,0,512,256);g.addColorStop(0,base);g.addColorStop(.5,accent);g.addColorStop(1,base);ctx.fillStyle=g;ctx.fillRect(0,0,512,256);
 for(let i=0;i<kind;i++){const y=Math.random()*256;ctx.fillStyle=`rgba(255,255,255,${Math.random()*.13})`;ctx.fillRect(0,y,512,Math.random()*5+1);}
 return new THREE.CanvasTexture(c);
}
function addLabel(text,obj){
 const canvas=document.createElement('canvas');canvas.width=256;canvas.height=64;const ctx=canvas.getContext('2d');ctx.font='bold 25px Arial';ctx.fillStyle='#d9edff';ctx.textAlign='center';ctx.shadowColor='#4ccfff';ctx.shadowBlur=8;ctx.fillText(text,128,40);
 const tex=new THREE.CanvasTexture(canvas);const spr=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,transparent:true,depthTest:false}));spr.scale.set(2.2,.55,1);spr.position.y=obj.scale.y+0.65;obj.add(spr);labels.push(spr);return spr;
}
function createScene(){
 scene=new THREE.Scene();scene.background=new THREE.Color(0x030611);
 camera=new THREE.PerspectiveCamera(48,sceneEl.clientWidth/sceneEl.clientHeight,.1,250);camera.position.set(0,18,25);
 renderer=new THREE.WebGLRenderer({antialias:window.devicePixelRatio<2,alpha:false});renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.7));renderer.setSize(sceneEl.clientWidth,sceneEl.clientHeight);renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.35;sceneEl.prepend(renderer.domElement);
 controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=true;controls.minDistance=5;controls.maxDistance=65;controls.target.set(0,0,0);
 scene.add(new THREE.AmbientLight(0x8aa0ce,.6));const sunLight=new THREE.PointLight(0xffffff,170,100,1.5);scene.add(sunLight);
 // Star field
 const starGeo=new THREE.BufferGeometry(),pos=[];for(let i=0;i<1800;i++){const r=65*Math.random()+22,theta=Math.random()*Math.PI*2,phi=Math.acos(2*Math.random()-1);pos.push(r*Math.sin(phi)*Math.cos(theta),r*Math.cos(phi),r*Math.sin(phi)*Math.sin(theta));}starGeo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));scene.add(new THREE.Points(starGeo,new THREE.PointsMaterial({color:0xbdd9ff,size:.12,transparent:true,opacity:.8})));
 // Sun
 const sun=new THREE.Mesh(new THREE.SphereGeometry(data[0].size,48,32),new THREE.MeshBasicMaterial({color:0xffa928}));sun.position.set(0,0,0);scene.add(sun);sun.userData.id='sun';objects.sun=sun;addLabel('SUN',sun);
 const glow=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTexture(),color:0xff9b26,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));glow.scale.set(6,6,1);sun.add(glow);
 data.slice(1).forEach((p,index)=>{
   const group=new THREE.Group();scene.add(group);const mesh=new THREE.Mesh(new THREE.SphereGeometry(p.size,36,24),new THREE.MeshStandardMaterial({map:makeTexture(p.color,THREE_COLOR_MIX(p.color),p.id==='jupiter'||p.id==='saturn'?30:12),roughness:.92,metalness:0}));
   mesh.position.x=p.orbit;group.add(mesh);objects[p.id]=mesh;mesh.userData.id=p.id;addLabel(p.en.toUpperCase(),mesh);
   const orbitGeo=new THREE.BufferGeometry().setFromPoints(Array.from({length:181},(_,i)=>new THREE.Vector3(Math.cos(i/180*Math.PI*2)*p.orbit,0,Math.sin(i/180*Math.PI*2)*p.orbit)));
   const line=new THREE.LineLoop(orbitGeo,new THREE.LineBasicMaterial({color:0x496184,transparent:true,opacity:.35}));scene.add(line);orbitLines.push(line);
   if(p.id==='saturn'){const ring=new THREE.Mesh(new THREE.RingGeometry(p.size*1.25,p.size*2.05,64),new THREE.MeshStandardMaterial({color:0xcdbb91,side:THREE.DoubleSide,transparent:true,opacity:.8}));ring.rotation.x=Math.PI/2.35;mesh.add(ring);}
   if(p.id==='earth'){const moonPivot=new THREE.Group();mesh.add(moonPivot);const moon=new THREE.Mesh(new THREE.SphereGeometry(.12,20,16),new THREE.MeshStandardMaterial({color:0xb7b8bd}));moon.position.x=.9;moonPivot.add(moon);mesh.userData.moonPivot=moonPivot;}
   mesh.userData.group=group;mesh.userData.orbit=p.orbit;mesh.userData.index=index;
 });

 // Main asteroid belt: a lightweight cloud of small rocks between Mars and Jupiter.
 const beltCount=950, beltPositions=[], beltColors=[];
 for(let i=0;i<beltCount;i++){
   const a=Math.random()*Math.PI*2, r=6.65+Math.random()*1.05, y=(Math.random()-.5)*.22;
   beltPositions.push(Math.cos(a)*r,y,Math.sin(a)*r);
   const shade=.42+Math.random()*.35; beltColors.push(shade,shade*.92,shade*.8);
 }
 const beltGeo=new THREE.BufferGeometry();beltGeo.setAttribute('position',new THREE.Float32BufferAttribute(beltPositions,3));beltGeo.setAttribute('color',new THREE.Float32BufferAttribute(beltColors,3));
 const belt=new THREE.Points(beltGeo,new THREE.PointsMaterial({size:.045,vertexColors:true,transparent:true,opacity:.8}));scene.add(belt);objects.asteroidBelt=belt;
 // A stylised comet with a glowing nucleus and tail.
 const cometGroup=new THREE.Group();const comet=new THREE.Mesh(new THREE.SphereGeometry(.13,18,14),new THREE.MeshBasicMaterial({color:0xbdeeff}));cometGroup.add(comet);
 const tailGeo=new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0,0,0),new THREE.Vector3(-1.5,.12,-.1),new THREE.Vector3(-3,.25,-.2)]);
 const tail=new THREE.Line(tailGeo,new THREE.LineBasicMaterial({color:0x73cfff,transparent:true,opacity:.65}));cometGroup.add(tail);scene.add(cometGroup);objects.comet=cometGroup;

 clock=new THREE.Clock();animate();$('loading').style.display='none';
}
function THREE_COLOR_MIX(hex){const c=new THREE.Color(hex);return '#'+c.clone().multiplyScalar(.62).getHexString();}
function glowTexture(){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,4,64,64,64);g.addColorStop(0,'rgba(255,225,130,1)');g.addColorStop(.25,'rgba(255,160,40,.45)');g.addColorStop(1,'rgba(255,130,20,0)');x.fillStyle=g;x.fillRect(0,0,128,128);return new THREE.CanvasTexture(c);}
function animate(){requestAnimationFrame(animate);const dt=Math.min(clock.getDelta(),.05);if(running){data.slice(1).forEach((p,i)=>{const m=objects[p.id],g=m.userData.group;const rate=.18/(i+1)**.55;g.rotation.y+=dt*rate*speed;m.rotation.y+=dt*.35*speed;if(m.userData.moonPivot)m.userData.moonPivot.rotation.y+=dt*1.2*speed;});objects.sun.rotation.y+=dt*.08*speed;if(objects.asteroidBelt)objects.asteroidBelt.rotation.y+=dt*.025*speed;if(objects.comet){const t=clock.elapsedTime*.12*speed;objects.comet.position.set(Math.cos(t)*20,Math.sin(t*.7)*1.2,Math.sin(t)*13);}}controls.update();renderer.render(scene,camera);}
function focusObject(obj){const target=obj.getWorldPosition(new THREE.Vector3());controls.target.copy(target);camera.position.copy(target).add(new THREE.Vector3(0,3.2,7));controls.update();}
function resize(){if(!renderer)return;const w=sceneEl.clientWidth,h=sceneEl.clientHeight;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h);}
function onTap(e){const rect=renderer.domElement.getBoundingClientRect();mouse.x=((e.clientX-rect.left)/rect.width)*2-1;mouse.y=-((e.clientY-rect.top)/rect.height)*2+1;raycaster.setFromCamera(mouse,camera);const selectable=data.map(p=>objects[p.id]).filter(Boolean);const hits=raycaster.intersectObjects(selectable,false);if(hits.length&&hits[0].object.userData.id)selectBody(hits[0].object.userData.id);}
try{createScene();raycaster=new THREE.Raycaster();mouse=new THREE.Vector2();renderer.domElement.addEventListener('pointerup',onTap);window.addEventListener('resize',resize);}catch(e){$('loading').innerHTML='<b>3D scene could not start.</b><small>Try a modern browser with WebGL enabled.</small>';console.error(e);}

$('playBtn').addEventListener('click',()=>{running=!running;$('playBtn').innerHTML=running?'Ⅱ <span data-i18n="pause">'+i18n[lang].pause+'</span>':'▶ <span data-i18n="play">'+i18n[lang].play+'</span>';});
$('speed').addEventListener('input',e=>{speed=+e.target.value;$('speedValue').textContent=speed.toFixed(1)+'×';});
$('orbitBtn').addEventListener('click',()=>{showOrbits=!showOrbits;orbitLines.forEach(o=>o.visible=showOrbits);$('orbitBtn').classList.toggle('active',showOrbits);});
$('labelsBtn').addEventListener('click',()=>{showLabels=!showLabels;labels.forEach(o=>o.visible=showLabels);$('labelsBtn').classList.toggle('active',showLabels);});
$('resetView').addEventListener('click',()=>{controls.target.set(0,0,0);camera.position.set(0,18,25);controls.update();});
$('zoomIn').addEventListener('click',()=>{camera.position.multiplyScalar(.82);controls.update();});
$('zoomOut').addEventListener('click',()=>{camera.position.multiplyScalar(1.22);controls.update();});
$('fullscreen').addEventListener('click',()=>{if(document.fullscreenElement)document.exitFullscreen?.();else sceneEl.requestFullscreen?.();});
$('langBtn').addEventListener('click',()=>{lang=lang==='hi'?'en':'hi';applyLanguage();});
$('search').addEventListener('input',e=>renderList(e.target.value));
$('closeDetails').addEventListener('click',()=>$('details').classList.remove('open'));
$('helpBtn').addEventListener('click',()=>$('helpModal').classList.add('open'));
$('modalClose').addEventListener('click',()=>$('helpModal').classList.remove('open'));
$('helpModal').addEventListener('click',e=>{if(e.target===$('helpModal'))$('helpModal').classList.remove('open');});
renderList();showDetails('earth');$('details').classList.add('open');
