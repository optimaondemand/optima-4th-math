/* render one lesson's Learn video: node render.js 13-01 [fps] [from] [to]  → build/13-01/frames.mp4 */
const {chromium}=require('playwright');const fs=require('fs'),path=require('path'),{spawn}=require('child_process');
(async()=>{const L=process.argv[2],FPS=+(process.argv[3]||25),D=path.join(__dirname,'build',L);
  const T=JSON.parse(fs.readFileSync(path.join(D,'times.json')));const W=fs.readFileSync(path.join(__dirname,'takes',L,'words.json'),'utf8');
  fs.writeFileSync(path.join(D,'data.js'),'var WORDS='+W+';var TIMES='+JSON.stringify(T)+';');
  let html=fs.readFileSync(path.join(__dirname,'stage.html'),'utf8').replace('<script src="engine.js"></script>','<script src="data.js"></script><script src="../../engine.js"></script>').replace('<script src="lesson.js"></script>',fs.readdirSync(path.join(__dirname,'lessons')).filter(f=>/^_.*\.js$/.test(f)).map(f=>'<script src="../../lessons/'+f+'"></script>').join('')+'<script src="../../lessons/'+L+'.js"></script>');
  fs.writeFileSync(path.join(D,'stage.html'),html);
  const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.goto('file://'+path.join(D,'stage.html'));await p.waitForFunction(()=>window.__ready);
  if(errs.length){console.log('ERR',errs);process.exit(1);}
  const from=+(process.argv[4]||0),to=+(process.argv[5]||T.total);
  if(process.argv[6]==='shots'){for(let t=from;t<=to;t+=+process.argv[7]){await p.evaluate(x=>renderAt(x),t);await p.screenshot({path:path.join(D,'s'+t.toFixed(1)+'.png')});}await b.close();return;}
  const ff=spawn('ffmpeg',['-y','-v','error','-f','image2pipe','-framerate',String(FPS),'-c:v','mjpeg','-i','-','-i',path.join(D,'audio.wav'),'-c:v','libx264','-preset','medium','-crf','20','-pix_fmt','yuv420p','-r',String(FPS),'-c:a','aac','-b:a','160k','-shortest','-movflags','+faststart',path.join(D,'learn.mp4')],{stdio:['pipe','inherit','inherit']});
  const n=Math.ceil(T.total*FPS);let last='';
  for(let i=0;i<n;i++){const t=i/FPS;await p.evaluate(x=>renderAt(x),t);const buf=await p.screenshot({type:'jpeg',quality:90});if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));}
  ff.stdin.end();await new Promise(r=>ff.on('close',r));if(errs.length)console.log('ERR',errs);
  await p.evaluate(x=>renderAt(x),T.body+3);await p.screenshot({path:path.join(D,'poster.jpg'),type:'jpeg',quality:88});
  await b.close();console.log(L,'done',n,'frames');})();
