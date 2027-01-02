import * as THREE from 'three';
import { OrbitControls } from 'https://cdn.jsdelivr.net/npm/three@0.172.0/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'https://cdn.jsdelivr.net/npm/three@0.172.0/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'https://cdn.jsdelivr.net/npm/three@0.172.0/examples/jsm/libs/meshopt_decoder.module.js';

const host=document.getElementById('fetal-scene');
if(host){
 try{
 const scene=new THREE.Scene();scene.background=null;
 const camera=new THREE.PerspectiveCamera(34,1,.1,100);camera.position.set(0,1.1,5.4);
 const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'});
 renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.7));renderer.outputColorSpace=THREE.SRGBColorSpace;
 renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;
 host.prepend(renderer.domElement);
 const controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=true;controls.dampingFactor=.06;controls.minDistance=2.5;controls.maxDistance=8;controls.target.set(0,.15,0);controls.autoRotate=true;controls.autoRotateSpeed=.55;
 scene.add(new THREE.HemisphereLight(0xffd9e8,0x36213c,2.0));
 const key=new THREE.DirectionalLight(0xffe7d9,3.2);key.position.set(3,4,5);scene.add(key);
 const rim=new THREE.PointLight(0xd77da8,28,10);rim.position.set(-3,1,2);scene.add(rim);
 const fill=new THREE.PointLight(0x9e8aff,13,9);fill.position.set(2,-2,-2);scene.add(fill);
 const skin=new THREE.MeshPhysicalMaterial({color:0xe8ad9f,roughness:.48,metalness:0,clearcoat:.22,clearcoatRoughness:.55});
 const skinLight=new THREE.MeshStandardMaterial({color:0xf3c4b7,roughness:.5});
 const dark=new THREE.MeshStandardMaterial({color:0x754657,roughness:.7});
 const organMats={
 brain:new THREE.MeshStandardMaterial({color:0xe6a0c7,roughness:.55,emissive:0x351023}),
 heart:new THREE.MeshStandardMaterial({color:0xd94c69,roughness:.42,emissive:0x4b0817}),
 lungs:new THREE.MeshStandardMaterial({color:0xd9879b,roughness:.55,emissive:0x260a17}),
 liver:new THREE.MeshStandardMaterial({color:0x9d4e54,roughness:.58}),
 digestive:new THREE.MeshStandardMaterial({color:0xe8a56e,roughness:.58}),
 placenta:new THREE.MeshStandardMaterial({color:0xb85d84,roughness:.62})
 };
 const fetus=new THREE.Group();scene.add(fetus);
 const assetRoot=new THREE.Group();scene.add(assetRoot);assetRoot.visible=false;
 const assetLoader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
 const assetCache=new Map();let activeAsset='illustration';let loadedAsset=null;
 const parts={};
 function ellipsoid(parent,name,pos,scale,mat=skin){const m=new THREE.Mesh(new THREE.SphereGeometry(1,32,24),mat);m.name=name;m.position.set(...pos);m.scale.set(...scale);parent.add(m);parts[name]=m;return m}
 function bone(parent,name,a,b,r1,r2,mat=skin){const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),d=new THREE.Vector3().subVectors(B,A);const m=new THREE.Mesh(new THREE.CylinderGeometry(r2,r1,d.length(),18,1),mat);m.name=name;m.position.copy(A).add(B).multiplyScalar(.5);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());parent.add(m);parts[name]=m;return m}
 ellipsoid(fetus,'torso',[0,.05,0],[.43,.76,.32]);
 ellipsoid(fetus,'pelvis',[0,-.56,0],[.34,.35,.29]);
 ellipsoid(fetus,'head',[.06,.96,0],[.48,.48,.43],skinLight);
 ellipsoid(fetus,'earL',[-.38,1.0,.04],[.09,.13,.08]);ellipsoid(fetus,'earR',[.49,1.0,.04],[.09,.13,.08]);
 ellipsoid(fetus,'eyeL',[-.11,1.03,.386],[.035,.035,.018],dark);ellipsoid(fetus,'eyeR',[.19,1.03,.386],[.035,.035,.018],dark);
 bone(fetus,'neck',[0,.58,0],[.02,.7,0],.16,.13);
 // Curled upper and lower limbs with soft joint forms.
 for(const side of [-1,1]){
  const x=side;
  bone(fetus,'armUpper'+side,[x*.28,.35,0],[x*.54,-.03,.04],.13,.105);
  ellipsoid(fetus,'elbow'+side,[x*.54,-.03,.04],[.11,.11,.11]);
  bone(fetus,'armLower'+side,[x*.54,-.03,.04],[x*.38,-.36,.12],.10,.075);
  ellipsoid(fetus,'hand'+side,[x*.38,-.4,.13],[.11,.13,.09],skinLight);
  bone(fetus,'legUpper'+side,[x*.18,-.65,0],[x*.42,-.98,.03],.17,.13);
  ellipsoid(fetus,'knee'+side,[x*.42,-.98,.03],[.13,.13,.13]);
  bone(fetus,'legLower'+side,[x*.42,-.98,.03],[x*.22,-1.27,.16],.12,.085);
  ellipsoid(fetus,'foot'+side,[x*.18,-1.31,.17],[.13,.08,.09],skinLight);
 }
 // Simplified internal anatomy: intentionally schematic and selectable.
 const organs=new THREE.Group();fetus.add(organs);
 ellipsoid(organs,'brain',[.06,1.0,-.02],[.29,.27,.3],organMats.brain);
 ellipsoid(organs,'heart',[.04,.28,.28],[.13,.17,.11],organMats.heart).rotation.z=-.25;
 ellipsoid(organs,'lungL',[-.18,.12,.23],[.14,.27,.1],organMats.lungs);
 ellipsoid(organs,'lungR',[.2,.12,.23],[.14,.27,.1],organMats.lungs);
 ellipsoid(organs,'liver',[.03,-.18,.25],[.28,.15,.1],organMats.liver);
 ellipsoid(organs,'stomach',[.22,-.31,.24],[.12,.17,.1],organMats.digestive);
 const gut=new THREE.Mesh(new THREE.TorusKnotGeometry(.12,.035,80,12,2,3),organMats.digestive);gut.position.set(-.02,-.48,.27);gut.scale.set(1,1.15,.7);organs.add(gut);parts.digestive=gut;
 // Placenta and umbilical cord sit beside the fetus in the educational scene.
 const placentaGroup=new THREE.Group();scene.add(placentaGroup);
 const disc=new THREE.Mesh(new THREE.SphereGeometry(.48,32,24),organMats.placenta);disc.scale.set(.25,1.2,.65);disc.position.set(-1.1,.35,-.2);placentaGroup.add(disc);parts.placenta=disc;
 const cordCurve=new THREE.CatmullRomCurve3([new THREE.Vector3(-.96,.1,-.12),new THREE.Vector3(-.72,-.05,.05),new THREE.Vector3(-.52,-.12,.2),new THREE.Vector3(-.28,-.02,.26)]);
 const cord=new THREE.Mesh(new THREE.TubeGeometry(cordCurve,32,.045,10,false),new THREE.MeshStandardMaterial({color:0xe5a0b8,roughness:.5}));placentaGroup.add(cord);
 // Decorative, low-contrast translucent fluid halo.
 const halo=new THREE.Mesh(new THREE.SphereGeometry(1.72,48,36),new THREE.MeshBasicMaterial({color:0xe7a4c6,transparent:true,opacity:.055,side:THREE.BackSide}));halo.scale.set(.95,1.05,.72);scene.add(halo);
 let active='whole',week=13;
 const focusNames={brain:['brain'],heart:['heart'],lungs:['lungL','lungR'],liver:['liver'],digestive:['stomach','digestive'],placenta:['placenta']};
 function setFocus(key){
  if(activeAsset!=='illustration'&&loadedAsset){
   const map={brain:['brain'],heart:['heart'],lungs:['lung_l','lung_r','lungL','lungR'],liver:['liver'],digestive:['stomach','intestines','small_intestine','large_intestine'],placenta:['placenta'],whole:[]};
   const targets=map[key]||[];
   let matches=0;
   loadedAsset.traverse(o=>{if(o.isMesh){const hit=targets.some(n=>o.name.toLowerCase().includes(n.toLowerCase()));if(hit)matches++;o.visible=key==='whole'||targets.length===0||hit;}});
   // Never blank an imported model when a source asset lacks a requested structure.
   if(targets.length>0&&matches===0)loadedAsset.traverse(o=>{if(o.isMesh)o.visible=true;});
   const title=document.getElementById('anatomy-title');
   if(title)title.textContent=key==='whole'?'Whole model':key[0].toUpperCase()+key.slice(1);
   const description=document.getElementById('anatomy-description');
   if(description&&targets.length>0&&matches===0)description.textContent='This structure is not separately labelled in the selected reference model. The full model remains visible; switch to Week illustration for the simplified selectable teaching view.';
   else if(description&&targets.length>0)description.textContent='Highlighted structures are based on the labels available in this reference model. This is an educational reference, not a clinical reconstruction.';
   return;
  }
  active=key||'whole';controls.autoRotate=active==='whole'&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const names=focusNames[active]||[];
  fetus.traverse(o=>{if(!o.isMesh)return;if(active==='whole'){if(o.userData.baseMaterial)o.material=o.userData.baseMaterial;o.visible=true;return;}const isTarget=names.includes(o.name)||(active==='digestive'&&o===gut);const isContext=o===parts.head||o===parts.torso||o===parts.pelvis;o.visible=isTarget||isContext;if(isContext&&!isTarget){if(!o.userData.baseMaterial)o.userData.baseMaterial=o.material;if(!o.material.transparent){o.material=o.material.clone();o.material.transparent=true;}o.material.opacity=.12;}});
  placentaGroup.visible=active==='whole'||active==='placenta';
  if(active!=='whole'){const target=names.map(n=>parts[n]).find(Boolean);if(target){const world=new THREE.Vector3();target.getWorldPosition(world);controls.target.lerp(world,.65);camera.position.set(world.x+.45,world.y+.35,world.z+3.0)}}
  else {controls.target.set(0,.15,0);camera.position.set(0,1.1,5.4)}
 }
 function setWeek(w){
  week=Math.max(1,Math.min(40,w));const t=(week-1)/39;
  // Stylized developmental progression: proportions shift by stage; no clinical morphometry implied.
  const headRatio=.48-.20*t, torsoLength=.76+.32*t, limbGrowth=.72+.5*t;
  parts.head.scale.setScalar(headRatio/.48);
  parts.head.position.y=.96+.05*t;
  parts.torso.scale.y=torsoLength/.76;parts.pelvis.scale.setScalar(.9+.12*t);
  
  fetus.scale.setScalar(.76+.3*t);
  if(activeAsset==='illustration')document.getElementById('scene-stage').textContent='Schematic illustration · Week '+week;
  const ageNote=document.getElementById('model-age-note');
  if(ageNote){
   if(activeAsset==='stage20'){
    const matched=week>=9&&week<=10;
    ageNote.textContent=matched
     ? 'Approximate developmental comparison: Carnegie Stage 20 is around 9–10 clinical gestational weeks. Carnegie staging is morphological, not a direct week label.'
     : 'Research specimen only · Carnegie Stage 20 is approximately 9–10 clinical gestational weeks. It is NOT a Week '+week+' model; use it as a separate reference specimen.';
   }else if(activeAsset==='illustration'){
    ageNote.textContent='Illustrative week view · schematic proportions only; not a scan-derived or clinically validated fetal reconstruction.';
   }else{
    ageNote.textContent='Anatomical reference model · not a week-specific fetal specimen.';
   }
  }
  if(active!=='whole')setFocus(active);
 }
 async function showAsset(key){
  const sources={
   stage20:{url:'./assets/models/stage20-repaired-nih3d.glb',rotationX:-Math.PI/2,label:'Carnegie Stage 20 · early embryo research specimen',credit:'Carnegie Human Embryo Stage 20 · NIH 3D (3DPX-016951), submitted by kbrowne. CC BY 4.0. This embryo is approximately 9–10 clinical gestational weeks by age conversion; Carnegie stage is a morphological classification, not a pregnancy-week label. It is not representative of the selected week unless the age range is close.'},
   womb:{url:'https://mint.gg/free-3d-models/download/fetus-in-womb-model.glb',label:'Fetus in womb · CC0 1.0',credit:'Fetus in Womb Model by Mint · CC0 1.0 Universal. Static teaching model; not week-specific.'},
   female:{url:'https://cdn.jsdelivr.net/npm/open-anatomy-3d@0.1.0/models/anatomy-female.glb',label:'Female anatomy · CC BY 4.0',credit:'Open Anatomy 3D. Model data CC BY 4.0; adapted from BodyParts3D (DBCLS), HuBMAP Human Reference Atlas and MakeHuman. See repository attribution.'},
   reproductive:{url:'https://cdn.jsdelivr.net/gh/organui/uterus-3d@fbe69d330f0ee0ccaa7dfb4e8d06e10145e0d53a/public/models/reproductive.glb',label:'Reproductive anatomy · CC BY 4.0',credit:'HuBMAP Human Reference Atlas 3D Reference Object Library, adapted by OrganUI · CC BY 4.0.'},
   chondrocranium13:{urls:['./assets/fetal-anatomy/13-weeks/13weeks_bone.glb','./assets/fetal-anatomy/13-weeks/13weeks_cartilage.glb'],label:'13-week fetal chondrocranium · bone + cartilage · CC0',credit:'13-week human fetal chondrocranium, separate bone and cartilage segmentations. Kaiser et al., Scientific Data (2024), DOI: 10.1038/s41597-024-03455-1. Dataset S-BSST1227 · CC0 1.0. This is a cranial anatomy research specimen, not a whole fetus or clinically validated model.'}
  };
  const source=sources[key];if(!source)return;
  const status=document.getElementById('scene-loading');status.style.display='grid';status.textContent='Loading '+source.label+'…';
  try{
   if(!assetCache.has(key)){
    if(source.urls){
     const combined=new THREE.Group();
     const [boneGltf,cartilageGltf]=await Promise.all(source.urls.map(url=>assetLoader.loadAsync(url)));
     const boneMaterial=new THREE.MeshStandardMaterial({color:0xe9d8bd,roughness:.62,metalness:.02});
     const cartilageMaterial=new THREE.MeshStandardMaterial({color:0xc77da5,roughness:.48,metalness:.02,transparent:true,opacity:.78});
     boneGltf.scene.traverse(o=>{if(o.isMesh){o.material=boneMaterial;o.name='bone_'+o.name;}});
     cartilageGltf.scene.traverse(o=>{if(o.isMesh){o.material=cartilageMaterial;o.name='cartilage_'+o.name;}});
     combined.add(boneGltf.scene,cartilageGltf.scene);assetCache.set(key,combined);
    }else{const gltf=await assetLoader.loadAsync(source.url);assetCache.set(key,gltf.scene);}
   }
   if(loadedAsset)assetRoot.remove(loadedAsset);
   loadedAsset=assetCache.get(key).clone(true);loadedAsset.rotation.x=source.rotationX||0;assetRoot.add(loadedAsset);
   const box=new THREE.Box3().setFromObject(loadedAsset),size=box.getSize(new THREE.Vector3()),center=box.getCenter(new THREE.Vector3());
   loadedAsset.position.sub(center);const maxDim=Math.max(size.x,size.y,size.z)||1;loadedAsset.scale.setScalar(3.0/maxDim);
   assetRoot.visible=true;fetus.visible=false;placentaGroup.visible=false;activeAsset=key;active='whole';
   document.querySelectorAll('.organ-button').forEach(b=>b.classList.toggle('active',b.dataset.organ==='whole'));
   document.getElementById('anatomy-title').textContent='Whole model';
   document.getElementById('anatomy-description').textContent='Rotate this reference model. Some structures may not be separately selectable; use Week illustration for the simplified organ-by-organ teaching view.';
   controls.autoRotate=!window.matchMedia('(prefers-reduced-motion: reduce)').matches;
   controls.target.set(0,0,0);camera.position.set(0,0.55,5.3);controls.update();
   document.getElementById('scene-stage').textContent=source.label;
   const ageNote=document.getElementById('model-age-note');if(ageNote)ageNote.textContent=key==='stage20'?'Carnegie Stage 20 research embryo · approximately 9–10 clinical gestational weeks. Not a week-specific fetal model.':'Anatomical reference model · not a week-specific fetal specimen.';
   document.getElementById('anatomy-stage').textContent=source.label;
   document.getElementById('asset-credit').textContent=source.credit;
   document.querySelectorAll('.model-choice').forEach(b=>b.classList.toggle('active',b.dataset.model===key));
   status.style.display='none';
  }catch(error){
   console.error('3D asset failed to load',key,error);
   status.textContent='Reference model unavailable. Showing the schematic week illustration instead.';
   if(key==='womb'||key==='stage20'){
    assetRoot.visible=false;fetus.visible=true;placentaGroup.visible=true;activeAsset='illustration';active='whole';
    document.querySelectorAll('.model-choice').forEach(b=>b.classList.toggle('active',b.dataset.model==='illustration'));
    document.getElementById('asset-credit').textContent='Fallback: procedural schematic illustration · not clinical anatomy.';
    document.getElementById('scene-stage').textContent='Schematic illustration · Week '+week;
   }
  }
 }
 function showIllustration(){host.style.display='';const anatomyPanel=document.querySelector('.anatomy-panel');if(anatomyPanel)anatomyPanel.style.display='';assetRoot.visible=false;fetus.visible=true;placentaGroup.visible=true;activeAsset='illustration';active='whole';controls.autoRotate=!window.matchMedia('(prefers-reduced-motion: reduce)').matches;document.querySelectorAll('.organ-button').forEach(b=>b.classList.toggle('active',b.dataset.organ==='whole'));document.getElementById('anatomy-title').textContent='Whole baby';document.getElementById('anatomy-description').textContent='Rotate the model to explore the overall form. Select a body system to learn what develops during pregnancy.';document.getElementById('scene-stage').textContent='Illustrative 3D · Week '+week;document.getElementById('asset-credit').textContent='Procedural educational illustration · simplified shapes, not clinical anatomy.';document.querySelectorAll('.model-choice').forEach(b=>b.classList.toggle('active',b.dataset.model==='illustration'));setWeek(week);}
 document.querySelectorAll('.model-choice').forEach(b=>b.addEventListener('click',()=>b.dataset.model==='illustration'?showIllustration():showAsset(b.dataset.model)));
 document.getElementById('show-schematic')?.addEventListener('click',showIllustration);
 function resize(){const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false)}
 new ResizeObserver(resize).observe(host);resize();
 const clock=new THREE.Clock();
 function animate(){requestAnimationFrame(animate);const dt=Math.min(clock.getDelta(),.05);controls.update(dt);renderer.render(scene,camera)}
 animate();
 document.getElementById('scene-loading').style.display='none';
 window.InsideWomb3D={setWeek,focus:setFocus,reset:()=>{active='whole';if(activeAsset!=='illustration')showAsset(activeAsset);else setFocus('whole')},showAsset,showIllustration};
 const initialWeek=Number(document.getElementById('week-title')?.textContent.match(/\d+/)?.[0]||13);setWeek(initialWeek);
 // Start with the locally hosted NIH Carnegie Stage 20 research specimen.
 showAsset('stage20');
 }catch(error){
  console.error('Inside the Womb 3D viewer could not start:',error);
  const loading=document.getElementById('scene-loading');
  if(loading){loading.textContent='3D is unavailable in this browser or device. You can still explore the weekly development information below.';loading.style.padding='24px';loading.style.textAlign='center';}
 }
}
