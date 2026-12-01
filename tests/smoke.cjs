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
