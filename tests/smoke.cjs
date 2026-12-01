let g={addColorStop(){}};let mockContext=new Proxy({createRadialGradient(){return g},createLinearGradient(){return g}},{get:(o,k)=>o[k]||(()=>{}),set:(o,k,v)=>(o[k]=v,true)});let elements={world:{getContext:()=>mockContext,style:{},addEventListener(){}}};for(let [id,value] of Object.entries({foodrate:4,cost:3,current:3,speed:1}))elements[id]={value,style:{}};let document={createElement:()=>({getContext:()=>null}),getElementById:id=>elements[id]||(elements[id]={style:{}})};function requestAnimationFrame(){};



const source=require('fs').readFileSync(require('path').join(__dirname,'..','index.html'),'utf8').split('<script>')[1].split('</script>')[0];
new Function('document','requestAnimationFrame',source+"let realTerrain=terrain,realRocks=rocks;terrain=()=>0;rocks=[];let specimen={radius:1,headRatio:1,tailRatio:1,n:[node(30,1.5,30),node(20,1.5,30),node(10,1.5,30),node(40,1.5,30)],parts:[{anchor:0,size:1,shape:.5,taper:1,sides:8}]};meshContacts(specimen);let narrow=specimen.n[3].y;specimen.n.forEach(n=>n.y=1.5);specimen.parts[0].shape=3;meshContacts(specimen);let broad=specimen.n[3].y;terrain=realTerrain;rocks=realRocks;reset();for(let i=0;i<1500;i++)step();draw();if(!(broad>narrow))throw Error('Shape contact check failed');if(FOUNDERS+births-deaths!==agents.length)throw Error('Population accounting mismatch');if(!agents.every(a=>a.n.every(n=>Number.isFinite(n.x+n.y+n.z))))throw Error('Non-finite body position');console.log(JSON.stringify({narrowHeight:narrow,broadHeight:broad,shapeAffectsContact:broad>narrow,wetCells:WM.reduce((a,b)=>a+b,0),gridCells:WM.length,waterFoods:foods.filter(f=>f.kind==='plant'&&!f.land).length,population:agents.length,births,deaths,balance:FOUNDERS+births-deaths===agents.length,finite:agents.every(a=>a.n.every(n=>Number.isFinite(n.x+n.y+n.z)))}));")(document,requestAnimationFrame);

new Function('document','requestAnimationFrame',source+`
  const paddle=siblingTrial(2.8), spike=siblingTrial(.3), repeat=siblingTrial(2.8);
  for(const metric of ['distance','turn','energy']){
    if(!Number.isFinite(paddle[metric]) || !Number.isFinite(spike[metric]) ||
       paddle[metric]===spike[metric] || paddle[metric]!==repeat[metric])
      throw Error('Sibling trial failed for '+metric);
  }
  const n=[node(0,0,0),node(2,0,0),node(4,0,0),node(0,0,2),node(0,0,-2)];
  const body={n,strength:.08,parts:[{anchor:0},{anchor:0}]};
  strokeJoint(body,0,1);
  if(n[4].vx!==0 || n[3].vx===0 || n[0].vx+n[3].vx!==0)
    throw Error('Joint actuation must be local and conserve linear impulse');
  showTrial();
  console.log(document.getElementById('trialResult').innerHTML.replace(/<svg[\\s\\S]*?<\\/svg>/g,'').replace(/<[^>]+>/g,' '));
`)(document,requestAnimationFrame);

new Function('document','requestAnimationFrame',source+`
  if(agents.length!==12)throw Error('Unexpected founding population');
  agents=[agents[0]];foods=[];$('foodrate').value=0;
  const a=agents[0];
  a.age=1000;a.energy=160;a.mealsSinceBirth=2;
  step();
  if(births!==0)throw Error('Two meals must not qualify for reproduction');
  const head=a.n[0];
  foods.push({x:head.x,y:head.y,z:head.z,land:false,kind:'plant'});
  step();
  if(births!==1 || a.mealsSinceBirth!==0 || a.birthCooldown!==1500)
    throw Error('A qualifying meal must start exactly one reproductive recovery');
  if(!recovery.size)throw Error('Eating a plant must delay local regrowth');
`)(document,requestAnimationFrame);

new Function('document','requestAnimationFrame',source+`
  let specimen=agents[0];
  for(let i=0;i<500&&!specimen.parts.length;i++){
    specimen=creature(S/2,60,S/2,specimen);
  }
  if(!specimen.parts.length)throw Error('Missing joint for replay check');
  agents=[specimen];step();
  const baseline=JSON.stringify({agents,foods,ticks,births,deaths,plantMeals,meatMeals});
  const live=feedbackReplay(specimen,false),frozen=feedbackReplay(specimen,true);
  if(JSON.stringify(live)!==JSON.stringify(feedbackReplay(specimen,false))||
      baseline!==JSON.stringify({agents,foods,ticks,births,deaths,plantMeals,meatMeals}))
    throw Error('Feedback replay must be repeatable and isolated');
  for(const result of [live,frozen])if(!Number.isFinite(result.spent+result.forward+result.meals))
    throw Error('Invalid feedback replay metrics');
  for(let i=0;i<120;i++){
    specimen=creature(S/2,60,S/2,specimen);
    const inputs=Object.fromEntries(senses.map(k=>[k,.1]));
    const values=runBrain(specimen,Object.assign(inputs,readJoints(specimen)));
    if(!Object.values(values).every(Number.isFinite))throw Error('Broken inherited circuit');
  }
  console.log('Feedback and inheritance checks passed');
`)(document,requestAnimationFrame);

new Function('document','requestAnimationFrame',source+`
  $('foodrate').value=4;
  for(const map of ['land','ocean','basin']){
    $('mapChoice').value=map;
    reset();
    const wet=WM.reduce((sum,value)=>sum+value,0);
    if(map==='land'&&wet!==0||map==='ocean'&&wet!==WM.length||map==='basin'&&(!wet||wet===WM.length))
      throw Error('Incorrect shoreline on '+map);
    if(agents.length!==12||agents.some(a=>a.n.some(n=>n.y<terrain(n.x,n.z)||
      (map==='land'?n.y<WATER:n.y>=WATER))))throw Error('Invalid founder placement on '+map);
    if(!foods.length)throw Error('Missing initial food on '+map);
    foods=[];
    for(let t=0;t<300;t++)step();
    if(!foods.length||foods.some(f=>map==='land'&&!f.land||map==='ocean'&&f.land))
      throw Error('Incorrect food regrowth on '+map);
    draw();
    console.log(map,wet,'wet cells;',foods.length,'food after regrowth check');
  }
`)(document,requestAnimationFrame);


// A meal starts outside bite range and off the animal's heading. Each founder
// gets a fresh target, a still environment and the same time budget to reach it.
new Function('document','requestAnimationFrame',source+`
  const nativeRandom=Math.random;
  let seed=42;
  Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  try{
    $('current').value=0;
    for(const map of ['land','ocean','basin']){
      $('mapChoice').value=map;
      reset();
      let hits=0;
      for(let i=0;i<12;i++){
        const x=S/2,z=S/2,y=map==='land'?terrain(x,z)+6:60;
        const a=creature(x,y,z);
        agents=[a];
        const head=a.n[0],tail=a.n[2];
        const angle=Math.atan2(head.z-tail.z,head.x-tail.x)+(i%2?1:-1)*.8;
        const tx=x+45*Math.cos(angle),tz=z+45*Math.sin(angle);
        foods=[{x:tx,z:tz,y:map==='land'?terrain(tx,tz)+4:y,land:map==='land',kind:'plant'}];
        const trial={metrics:{spent:0,meals:0,forward:0}};
        for(let t=0;t<650&&foods.length;t++)step(trial);
        hits+=trial.metrics.meals;
      }
      if(hits<(map==='land'?2:9))throw Error('Founders struggle to reach off-axis food on '+map+': '+hits+'/12');
      console.log(map,hits,'of 12 targets reached');
    }
  }finally{Math.random=nativeRandom}
`)(document,requestAnimationFrame);

new Function('document','requestAnimationFrame',source+`
  $('mapChoice').value='ocean';reset();
  if(!vents.length||!vents.every(v=>depthOf(v.y)>120)||!foods.some(f=>f.vent))throw Error('Deep vent habitat missing');
  if(!vents.some(v=>chemicalAt(v.x,v.y+8,v.z)>.5))throw Error('Vent chemical signal missing');
  for(let i=0;i<100;i++)ventFood();
  if(foods.some(f=>f.vent&&(f.y<=terrain(f.x,f.z)||chemicalAt(f.x,f.y,f.z)<=0)))throw Error('Invalid plume food');
  const [hunter,victim]=agents;
  agents=[hunter,victim];foods=[];
  victim.n=[node(85,50,100),node(97,50,100),node(109,50,100)];
  hunter.n=[node(110,50,101),node(122,50,101),node(134,50,101)];
  const hit=biteContact(hunter,victim);
  if(hit?.site!=='Tail')throw Error('Bite failed to localise to tail');
  hunter.n[0].vx=.8;
  const sense=senseWorld(victim);
  if(sense.other||sense.sound<=0||sense.hearing<=sense.sight)throw Error('Behind-target hearing and sight mismatch');
  bite(hunter,victim,hit);
  const pain=painSignals(victim);
  if(pain.intensity<=0||pain.ahead>=0||victim.wound.site!=='Tail')throw Error('Directional pain missing');
  victim.aggression=0;defence(victim,pain,{Attack:0});
  if(victim.response!=='Flight')throw Error('Expected flight');
  victim.aggression=1;defence(victim,pain,{Attack:1});
  if(victim.response!=='Fight')throw Error('Expected fight');
  ticks+=500;defence(victim,painSignals(victim),{Attack:1});
  if(victim.response!=='Foraging')throw Error('Pain did not decay');
  victim.health=1;hunter.attackCooldown=0;bite(hunter,victim,hit);bite(hunter,victim,hit);
  step();
  if(kills!==1||hunter.kills!==1||deaths!==1||agents.includes(victim)||foods.filter(f=>f.kind==='meat').length!==1)
    throw Error('Kill/death accounting failed');
  if(speciesBook.get(hunter.species).kills!==1||!ranking().includes('W-'+hunter.species))throw Error('Missing species score');
  console.log('Passed vent, sensory, localised pain, defence and lethal bite checks');
`)(document,requestAnimationFrame);

new Function('document','requestAnimationFrame',source+`
  for(const key of ['titanCoast','titanSea']){
    $('mapChoice').value=key;reset();
    const wet=WM.reduce((sum,n)=>sum+n,0);
    if(gravity()!==1.35||!wet||(key==='titanSea'?wet!==WM.length:wet===WM.length))throw Error('Titan shoreline / gravity');
    for(let tick=0;tick<240;tick++)step();
    if(!agents.length||agents.some(a=>a.n.some(n=>!Number.isFinite(n.y))))throw Error('Invalid Titan habitat');
  }
  foods=[{x:1000,y:80,z:1000,kind:'meat'}];scent=makeScent();emitScent();
  const start=scentSample(1000,80,1000,1);foods=[];transportScent();
  const lingering=scentSample(1000,80,1000,1);
  if(!(start>lingering&&lingering>0)||scentSample(1000,80,1000,0)!==0)throw Error('Meat scent persistence / channel separation');
  for(let i=0;i<150;i++)transportScent();
  if(scentSample(1000,80,1000,1)>=lingering*.05)throw Error('Scent did not dissipate');
  console.log('Titan gravity, shoreline, population, odour channels, persistence and decay passed');
`)(document,requestAnimationFrame);

new Function('document','requestAnimationFrame',source+`
  const before=JSON.stringify({agents,foods,ticks,births,deaths,id,nextPart,book:[...speciesBook],scent:[...scent.field]});
  const comparison=compareEnclosure(agents[0]);
  if(before!==JSON.stringify({agents,foods,ticks,births,deaths,id,nextPart,book:[...speciesBook],scent:[...scent.field]}))throw Error('Enclosure modified ecosystem');
  const first=enclosureRun(agents[0],'open'),second=enclosureRun(agents[0],'open');
  if(JSON.stringify(first)!==JSON.stringify(second))throw Error('Enclosure not repeatable');
  if(comparison.results.some(r=>!Number.isFinite(r.child.spent+r.parent.distance)))throw Error('Invalid enclosure metrics');
  console.log('Isolated, repeatable parent and offspring courses passed');
`)(document,requestAnimationFrame);
