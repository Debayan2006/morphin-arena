// Revalidate the launch document. All media URLs contain their content ID.
// Only the menu, shared code and audio are essential for a first launch.
const build='2F2D6DA2';
const scope=self.registration.scope;
const prefix='arcguard-release-'+scope+'-',version=prefix+build;
const entry=new URL('./?v='+build,scope).href;
const index=new URL('index.html',scope).href;
const core=["./a/arena-D2BDB18C.css","./a/arena-6A4540F1.js","./a/cover-BB5E1A75.webp","./a/display-4DD16A94.ttf","./a/hits-6F2E8F88.flac"],optional=["./a/city-BA2B3DE5.webp","./a/harbor-FA689305.webp","./a/wolf-BA05B3BF.webp","./a/atlas-53E4CCBD.webp","./a/spirits-BAFA8218.webp","./a/rig0-50492B16.bin","./a/rig1-4B390315.bin","./a/rig2-EA085981.bin","./a/rig3-79987282.bin","./a/rig4-0B09FAC7.bin","./a/rig5-FEB550D6.bin","./a/rig6-36AAC116.bin","./a/rig7-BE921AC9.bin","./a/rig8-9B278C15.bin","./a/rig9-2EAF294C.bin","./a/rig10-7A23438A.bin","./a/rig11-913AA58E.bin","./a/rig12-C8688203.bin","./a/rig13-861422EA.bin","./a/rig14-6DAC9689.bin","./a/rig15-2813C7D0.bin","./a/rig16-101B801A.bin","./a/rig17-407BD1EB.bin","./a/rig18-B03ACAAE.bin","./a/rig19-1F3A11FB.bin","./a/rig20-9042071F.bin","./a/face0-2C5D62A1.webp","./a/face1-DB6ACC7F.webp","./a/face2-6F5B31C0.webp","./a/face3-42D10F1C.webp","./a/face4-FD629712.webp","./a/face5-B56BDA68.webp","./a/face6-34A35F35.webp","./a/face7-B911A6FB.webp","./a/face8-00128837.webp","./a/face9-84B69515.webp","./a/face10-133D4C8F.webp","./a/face11-20250EBB.webp","./a/face12-57AA570B.webp","./a/face13-5A13F512.webp","./a/face14-4FEF5E16.webp","./a/face15-48DAC8CD.webp","./a/face16-35BAEF6F.webp","./a/face17-EEFCA6C6.webp","./a/face18-89245E04.webp","./a/face19-D81C9822.webp","./a/face20-E43FCDC5.webp","./a/shell0-C712760F.webp","./a/shell1-EA74A7CB.webp","./a/shell2-3BDDA53D.webp","./a/shell3-69E9E0BF.webp","./a/shell4-4A103296.webp","./a/shell5-463AE2BD.webp","./a/shell6-D5158C2A.webp","./a/shell7-3D0502D4.webp","./a/shell8-15C21C80.webp","./a/shell9-3CDBBB1F.webp","./a/shell10-81D2B8EF.webp","./a/shell11-4C030F79.webp","./a/shell12-CE5CDEC4.webp","./a/shell13-8E832C11.webp","./a/shell14-F3C33721.webp","./a/shell15-CFB772CA.webp","./a/shell16-21A65F3B.webp","./a/shell17-46C96DDC.webp","./a/shell18-762149CA.webp","./a/shell19-F4C5C5EA.webp","./a/shell20-5FFF1C26.webp","./a/set0-7D4E6B93.webp","./a/set1-A0ECDB74.webp","./a/set2-288D7C37.webp","./a/set3-937B8348.webp","./a/set4-7095E0F4.webp","./a/set5-EF166ADB.webp","./a/set6-4E79DEA7.webp","./a/set7-AD9370EF.webp","./a/set8-34080415.webp","./a/set9-85F3BD2C.webp","./a/concrete_floor_02_diff-CF37FAA1.webp","./a/concrete_floor_02_nor_gl-033D908E.webp","./a/concrete_floor_02_arm-AAEA376B.webp","./a/metal_plate_diff-50863D23.webp","./a/metal_plate_nor_gl-9143BD05.webp","./a/metal_plate_arm-060B6431.webp","./a/stone_floor_diff-FEF1815E.webp","./a/stone_floor_nor_gl-3863D854.webp","./a/stone_floor_arm-671FF3B3.webp"];
const absolute=name=>new URL(name,scope).href;
const media=new Set(optional.map(absolute));
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(version);
 const shell=[entry,'./manifest.webmanifest','./icon192.png','./icon512.png'];
 await cache.addAll([...shell.map(file=>new Request(absolute(file),{cache:'reload'})),...core.map(absolute)]);
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys()){
  if(k!==version&&(k.startsWith(prefix)||/^arcguard-release-\d+$/.test(k)))await caches.delete(k);
 }
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 const request=e.request;
 if(request.method!=='GET'||!request.url.startsWith(scope))return;
 if(request.mode==='navigate'){
  const path=request.url.split('?')[0];
  if(path!==scope&&path!==index)return;
  e.respondWith((async()=>{
   try{
    const response=await fetch(request,{cache:'no-cache'});
    if(response.ok)return response;
   }catch{}
   return await caches.match(entry,{cacheName:version})||Response.error();
  })());
  return;
 }
 // Never postpone a fighter image until the disk cache finishes writing.
 const job=(async()=>{
  const cache=await caches.open(version);
  const hit=await cache.match(request);
  if(hit)return {response:hit};
  const response=await fetch(request);
  const write=response.ok&&media.has(request.url)?cache.put(request,response.clone()).catch(()=>{}):null;
  return {response,write};
 })();
 e.respondWith(job.then(item=>item.response));
 e.waitUntil(job.then(item=>item.write).catch(()=>{}));
});
// Installed apps and the explicit offline link cache the remaining assets
// between matches. The client requests only a short batch at a time.
self.addEventListener('message',e=>{
 if(e.data?.preload!==build||!e.ports[0])return;
 const reply=e.ports[0];
 e.waitUntil((async()=>{
  const cache=await caches.open(version);
  const have=new Set((await cache.keys()).map(r=>r.url));
  const next=optional.map(absolute).filter(file=>!have.has(file)).slice(0,4);
  if(next.length)await cache.addAll(next);
  reply.postMessage(next.length);
 })().catch(()=>reply.postMessage(-1)));
});
