/* ═══ CLASSICAL GUIDE · art (16-bit pixel scenes + guide sprites) ═══
   Shared by every lesson that uses the classical-guide layer (cw-engine.js). Holds no lesson content.
   Canvas is 320 × 180 logical pixels, scaled up with crisp pixels.
   Rules (Bethany, Nov 2026): plain scenes, minimal animation, anything a character mentions is drawn on screen,
   math objects are plain and to scale (the engine draws them from the lesson's data, not here). */
var CWART = (function(){
'use strict';
var W=320,H=180;
function R(c,x,y,w,h,ctx){ctx.fillStyle=c;ctx.fillRect(x|0,y|0,w|0,h|0);}
function dith(c1,c2,x,y,w,h,ctx){for(var j=0;j<h;j++)for(var i=0;i<w;i++){ctx.fillStyle=((i+j)&1)?c1:c2;ctx.fillRect(x+i,y+j,1,1);}}
function mk(w,h,fn,outline){var c=document.createElement('canvas');c.width=w;c.height=h;var x=c.getContext('2d');fn(x);
  if(outline){var d=x.getImageData(0,0,w,h),a=d.data,o=new Uint8ClampedArray(a);
    for(var y=0;y<h;y++)for(var i=0;i<w;i++){var k=(y*w+i)*4;if(a[k+3])continue;
      var n=(i>0&&a[k-1])||(i<w-1&&a[k+7])||(y>0&&a[k-w*4+3])||(y<h-1&&a[k+w*4+3]);
      if(n){o[k]=36;o[k+1]=22;o[k+2]=15;o[k+3]=255;}}
    d.data.set(o);x.putImageData(d,0,0);}
  return c;}

/* ───────── Leonardo's workshop, Milan 1495 ───────── */
function workshop(){return mk(W,H,function(c){
  for(var y=12;y<134;y++){R(y<73?'#cfab70':'#c49f63',0,y,W,1,c);}
  dith('#cfab70','#c49f63',0,72,W,4,c);
  [[96,30],[214,84],[176,112],[34,112]].forEach(function(p){for(var r=0;r<3;r++)for(var q=0;q<4;q++){R((r+q)%2?'#a8794a':'#b5864f',p[0]+q*7+(r%2)*3,p[1]+r*4,6,3,c);}});
  R('#a98451',0,128,W,6,c);R('#8c6a3f',0,133,W,1,c);
  R('#3f2716',0,0,W,12,c);for(var bx=4;bx<W;bx+=38){R('#5a3a22',bx,0,26,10,c);R('#7a5133',bx,0,26,2,c);R('#2e1c10',bx,10,26,2,c);}
  for(var fy=134;fy<H;fy++){R(((fy-134)>>2)%2?'#8a5a32':'#7f522d',0,fy,W,1,c);}
  for(var row=0;row<12;row++){var yy=134+row*4,off=(row%3)*17;for(var sx=-20+off;sx<W;sx+=52)R('#5e3a1f',sx,yy,1,4,c);R('#6f4527',0,yy,W,1,c);}
  // arched window with the Duke's castle outside
  var wx=20,wy=24,ww=52,wh=82,a,hw;
  R('#3f2716',wx-3,wy+20,ww+6,wh-17,c);
  for(a=0;a<=26;a++){hw=Math.round(Math.sqrt(Math.max(0,676-(26-a)*(26-a))));R('#3f2716',wx+23-hw,wy-6+a,hw*2+6,1,c);}
  for(var sy=0;sy<wh;sy++){var col=sy<30?'#9fc3d9':sy<52?'#b9d4e0':'#d6e5e4';var top=sy<26?Math.round(Math.sqrt(Math.max(0,676-(26-sy)*(26-sy)))):26;R(col,wx+26-top,wy-3+sy,top*2,1,c);}
  R('#93ad9a',wx,wy+56,ww,8,c);R('#7d9a86',wx,wy+62,ww,16,c);
  R('#7a8fa3',wx+20,wy+30,10,30,c);for(var cr=0;cr<5;cr++)R('#7a8fa3',wx+19+cr*2.4,wy+27,1.6,3,c);
  R('#6d8296',wx+8,wy+44,40,16,c);for(var cr2=0;cr2<10;cr2++)R('#6d8296',wx+8+cr2*4,wy+42,2,2,c);
  R('#3f2716',wx+25,wy-4,3,wh,c);R('#3f2716',wx,wy+38,ww,3,c);
  R('#5a3a22',wx-6,wy+wh-2,ww+12,5,c);R('#7a5133',wx-6,wy+wh-2,ww+12,1,c);
  // shelf
  R('#5a3a22',86,40,66,4,c);R('#7a5133',86,40,66,1,c);
  [['#6b8f71',90,30,7,10],['#a8553a',99,32,6,8],['#d9c9a3',107,26,5,14],['#7a5f9e',112,28,5,12],['#a35a3a',117,29,5,11],['#3f6d8a',124,33,8,7],['#c9a56b',134,31,6,9],['#8a4a3a',142,34,7,6]]
   .forEach(function(b){R(b[0],b[1],b[2],b[3],b[4],c);R('rgba(255,255,255,.25)',b[1],b[2],1,b[4],c);R('rgba(0,0,0,.2)',b[1]+b[3]-1,b[2],1,b[4],c);});
  // pinned sketches
  function sheet(x,y,w,h,draw){R('#efe3c6',x,y,w,h,c);R('#d7c59d',x+w-1,y,1,h,c);R('#d7c59d',x,y+h-1,w,1,c);R('#9e4552',x+w/2-1,y+1,2,2,c);draw(x,y);}
  sheet(180,46,24,20,function(x,y){for(var t=0;t<16;t++){var an=t/16*6.283;R('#6b4f35',x+12+Math.cos(an)*6,y+11+Math.sin(an)*6,1,1,c);if(t%2===0)R('#6b4f35',x+12+Math.cos(an)*8,y+11+Math.sin(an)*8,1,1,c);}R('#6b4f35',x+11,y+10,2,2,c);});
  sheet(208,50,22,18,function(x,y){R('#6b4f35',x+5,y+8,11,1,c);R('#6b4f35',x+4,y+9,1,5,c);R('#6b4f35',x+15,y+9,1,5,c);R('#6b4f35',x+7,y+9,1,5,c);R('#6b4f35',x+13,y+9,1,5,c);R('#6b4f35',x+15,y+5,1,3,c);R('#6b4f35',x+16,y+4,3,1,c);R('#6b4f35',x+3,y+8,1,2,c);});
  sheet(236,44,20,24,function(x,y){R('#6b4f35',x+6,y+5,8,1,c);R('#6b4f35',x+5,y+6,1,10,c);R('#6b4f35',x+14,y+6,1,10,c);R('#6b4f35',x+6,y+16,8,1,c);});
  // door
  R('#3f2716',288,50,30,84,c);R('#5a3a22',291,56,24,78,c);for(var dk=0;dk<4;dk++)R('#4a2e1a',294+dk*6,58,1,74,c);
  for(a=0;a<=12;a++){hw=Math.round(Math.sqrt(Math.max(0,144-(12-a)*(12-a))));R('#3f2716',300-hw,40+a,hw*2+6,1,c);R('#5a3a22',303-hw,44+a,hw*2,1,c);}
  R('#c9a56b',309,94,3,3,c);
  // wall pegs (for the long strip) + easel + workbench
  R('#3f2716',94,54,3,4,c);R('#3f2716',158,54,3,4,c);
  R('#5a3a22',126,70,3,66,c);R('#5a3a22',150,70,3,66,c);R('#4a2e1a',138,66,3,74,c);R('#6f4527',120,105,38,3,c);R('#7a5133',120,105,38,1,c);
  R('#6f4527',166,110,74,6,c);R('#8a5a32',166,110,74,1,c);R('#4a2e1a',166,116,74,2,c);
  R('#4a2e1a',170,118,4,24,c);R('#4a2e1a',232,118,4,24,c);R('#3f2716',170,130,66,2,c);
  [[150,150],[172,160],[110,158],[205,152]].forEach(function(p){R('#d9b382',p[0],p[1],3,1,c);R('#c49f63',p[0]+1,p[1]+1,2,1,c);});
},false);}

/* bench things (hotspot objects), drawn every frame by the engine at fixed spots */
var bench={
  notebook:mk(26,10,function(c){R('#efe3c6',1,2,11,7,c);R('#e6d6b2',13,2,11,7,c);R('#6b4f35',12,1,1,8,c);for(var i=0;i<3;i++){R('#8a7258',3,4+i*2,7,1,c);R('#8a7258',15,4+i*2,6,1,c);}},true),
  ink:mk(10,14,function(c){R('#2b2118',1,8,6,5,c);R('#4a3a2c',2,8,2,1,c);R('#f4efe2',5,1,1,8,c);R('#f4efe2',6,0,2,3,c);R('#dcd3be',4,2,1,3,c);},true),
  /* the gold sheets: plain kit-yellow squares (the same yellow as the page's unit tiles), no shine */
  gold:mk(12,7,function(c){for(var i=0;i<3;i++){R('#c99204',1,4-i,10,2,c);R('#F2B705',1,4-i,10,1,c);}},true),
  wings:mk(66,24,function(c){R('#5a3a22',31,6,4,12,c);R('#7a5133',31,6,1,12,c);R('#5a3a22',29,16,8,2,c);
    for(var s=-1;s<=1;s+=2){for(var i=0;i<30;i++){var x=s<0?30-i:35+i;var top=6+Math.round(-Math.sin(i/30*2.6)*4);var bot=top+Math.max(2,Math.round(12-i*0.33)-((i%7===6)?2:0));
      for(var y=top+1;y<bot;y++)R(((x+y)&1)?'#efe3c6':'#e2d2ae',x,y,1,1,c);R('#5a3a22',x,top,1,1,c);}
      for(var r=1;r<5;r++){var rx=s<0?30-r*7:35+r*7;var rt=6+Math.round(-Math.sin(r*7/30*2.6)*4);for(var y2=rt;y2<rt+Math.max(2,Math.round(12-r*7*0.33));y2++)R('#8a6a4a',rx,y2,1,1,c);}}},true)
};

/* ───────── people (front-facing, 3 frames: breath, blink, talk) ───────── */
function leo(breath,blink,talk){return mk(30,56,function(c){var cx=15,b=breath?1:0;
  R('#3b2a3a',cx-4,44,3,9,c);R('#3b2a3a',cx+1,44,3,9,c);R('#2a1c14',cx-5,52,4,2,c);R('#2a1c14',cx+1,52,4,2,c);
  for(var y=18;y<46;y++){var hw=6+Math.floor((y-18)/7),yy=y+(y<30?b:0);R('#c4626e',cx-hw,yy,hw*2+1,1,c);R('#9e4552',cx+hw-2,yy,2,1,c);R('#e08a92',cx-hw,yy,1,1,c);}
  R('#9e4552',cx,32,1,13,c);R('#4a2e1a',cx-8,30,17,2,c);R('#d4a62a',cx,30,1,2,c);
  R('#9e4552',cx-10,20+b,3,15,c);R('#c4626e',cx-10,20+b,2,14,c);R('#e8b98f',cx-10,35+b,3,3,c);
  R('#c4626e',cx+7,20+b,3,9,c);R('#9e4552',cx+9,20+b,1,9,c);R('#c4626e',cx+2,27+b,7,3,c);R('#e8b98f',cx+1,25+b,3,3,c);
  R('#f4efe2',cx-1,20+b,1,5,c);R('#f4efe2',cx-2,18+b,1,3,c);R('#f4efe2',cx-3,17+b,1,2,c);R('#c99470',cx-2,15+b,5,3,c);
  R('#e8b98f',cx-4,5+b,9,11,c);R('#c99470',cx+4,6+b,1,8,c);
  R('#6b4f35',cx-6,4+b,2,15,c);R('#6b4f35',cx+5,4+b,2,15,c);R('#8a6a4a',cx-6,5+b,1,12,c);R('#6b4f35',cx-5,3+b,11,3,c);
  R('#5b2a33',cx-6,1+b,13,3,c);R('#7a3a45',cx-4,0+b,9,2,c);R('#43202a',cx-6,3+b,13,1,c);
  R('#6b4f35',cx-3,7+b,2,1,c);R('#6b4f35',cx+1,7+b,2,1,c);
  if(blink){R('#c99470',cx-3,8+b,2,1,c);R('#c99470',cx+1,8+b,2,1,c);}else{R('#2b2118',cx-2,8+b,1,1,c);R('#2b2118',cx+2,8+b,1,1,c);R('#fff',cx-3,8+b,1,1,c);R('#fff',cx+1,8+b,1,1,c);}
  R('#c99470',cx,9+b,1,2,c);
  R('#8d7a66',cx-2,11+b,5,1,c);R('#9c8a76',cx-4,12+b,9,4,c);R('#8d7a66',cx-3,16+b,7,2,c);R('#8d7a66',cx-2,18+b,5,1,c);R('#b3a28e',cx-3,13+b,1,3,c);
  R(talk?'#3a2018':'#7a6856',cx-1,13+b,3,talk?2:1,c);},true);}
function bern(breath,blink,talk){return mk(30,50,function(c){var cx=15,b=breath?1:0;
  R('#8a2a2a',cx-4,40,3,8,c);R('#8a2a2a',cx+1,40,3,8,c);R('#1f1a17',cx-5,47,4,2,c);R('#1f1a17',cx+1,47,4,2,c);
  for(var y=17;y<41;y++){var hw=y<30?6+Math.floor((y-17)/3):10-Math.floor((y-30)/3),yy=y+(y<28?b:0);R('#2f5d4a',cx-hw,yy,hw*2+1,1,c);R('#224536',cx+hw-2,yy,2,1,c);R('#3f7a61',cx-hw,yy,1,1,c);}
  for(var k=0;k<5;k++)R('#d4a62a',cx,20+k*4+b,1,1,c);
  R('#224536',cx-11,19+b,3,12,c);R('#e6b48a',cx-11,31+b,3,3,c);
  R('#224536',cx+8,19+b,3,8,c);R('#224536',cx+4,26+b,6,3,c);R('#f4efe2',cx+1,23+b,4,7,c);R('#9e4552',cx+2,26+b,2,1,c);
  R('#e6b48a',cx-4,5+b,9,11,c);R('#c48e64',cx+4,6+b,1,9,c);R('#d99a7a',cx-4,11+b,2,2,c);R('#d99a7a',cx+3,11+b,2,2,c);
  R('#1f1a17',cx-5,1+b,11,4,c);R('#1f1a17',cx-6,4+b,13,2,c);R('#4a3a2c',cx-5,6+b,1,4,c);R('#4a3a2c',cx+5,6+b,1,4,c);
  if(blink){R('#c48e64',cx-2,9+b,1,1,c);R('#c48e64',cx+2,9+b,1,1,c);}else{R('#2b2118',cx-2,9+b,1,1,c);R('#2b2118',cx+2,9+b,1,1,c);}
  R('#c48e64',cx,10+b,1,2,c);R(talk?'#6a2a20':'#a0644a',cx-1,13+b,3,talk?2:1,c);R('#e6b48a',cx-2,15+b,5,2,c);},true);}
/* Salaì, Leonardo's young apprentice (he joined the workshop as a boy in 1490): curly hair, blue tunic */
function salai(breath,blink,talk){return mk(26,44,function(c){var cx=13,b=breath?1:0;
  R('#5a4a3a',cx-3,34,3,7,c);R('#5a4a3a',cx+1,34,3,7,c);R('#2a1c14',cx-4,40,4,2,c);R('#2a1c14',cx+1,40,4,2,c);
  for(var y=15;y<35;y++){var hw=5+Math.floor((y-15)/8),yy=y+(y<25?b:0);R('#3f6d9e',cx-hw,yy,hw*2+1,1,c);R('#2e5480',cx+hw-1,yy,2,1,c);R('#5b8cc0',cx-hw,yy,1,1,c);}
  R('#4a2e1a',cx-6,26,13,2,c);
  R('#2e5480',cx-8,17+b,3,11,c);R('#e8b98f',cx-8,28+b,3,3,c);R('#2e5480',cx+6,17+b,3,11,c);R('#e8b98f',cx+6,28+b,3,3,c);
  R('#f4efe2',cx-2,15+b,5,2,c);
  R('#ebc29a',cx-4,4+b,9,10,c);R('#d1a47c',cx+4,5+b,1,8,c);
  // curls
  [[-5,2],[-3,1],[-1,0],[1,0],[3,1],[5,2],[-6,4],[6,4],[-6,7],[6,7],[-5,10],[5,10]].forEach(function(p){R('#a8743a',cx+p[0]-1,p[1]+b,3,3,c);R('#c48a4a',cx+p[0]-1,p[1]+b,1,1,c);});
  if(blink){R('#d1a47c',cx-2,8+b,1,1,c);R('#d1a47c',cx+2,8+b,1,1,c);}else{R('#2b2118',cx-2,8+b,1,1,c);R('#2b2118',cx+2,8+b,1,1,c);}
  R('#d1a47c',cx,9+b,1,2,c);R(talk?'#6a2a20':'#b06a50',cx-1,11+b,3,talk?2:1,c);},true);}

/* Simon Stevin, Flemish engineer (Bruges 1548 - 1620); here at the Leiden water-works, ~1585, in dark scholar's robe,
   white ruff, flat cap and grey beard. He wrote De Thiende ("The Tenth"), which showed any measure split into ten. */
function sim(breath,blink,talk){return mk(30,56,function(c){var cx=15,b=breath?1:0;
  R('#2a2420',cx-4,44,3,9,c);R('#2a2420',cx+1,44,3,9,c);R('#17120f',cx-5,52,4,2,c);R('#17120f',cx+1,52,4,2,c);
  for(var y=22;y<46;y++){var hw=6+Math.floor((y-22)/7),yy=y+(y<32?b:0);R('#3a342c',cx-hw,yy,hw*2+1,1,c);R('#2a251f',cx+hw-2,yy,2,1,c);R('#4a4238',cx-hw,yy,1,1,c);}
  R('#2a251f',cx,30,1,14,c);R('#7a5a2a',cx-3,30,7,2,c);
  R('#3a342c',cx-10,24+b,3,15,c);R('#2a251f',cx-10,24+b,1,14,c);R('#e8c6a0',cx-10,37+b,3,3,c);
  R('#3a342c',cx+7,24+b,3,13,c);R('#e8c6a0',cx+7,35+b,3,3,c);
  R('#f2efe6',cx-6,18+b,13,4,c);R('#d8d4c8',cx-6,21+b,13,1,c);R('#f8f6ef',cx-5,18+b,11,1,c);
  R('#e8c6a0',cx-4,6+b,9,10,c);R('#d2ad82',cx+4,7+b,1,7,c);
  for(var by=12;by<18;by++){var bw=4-Math.floor((by-12)/3);R('#cac4b7',cx-bw,by+b,bw*2+1,1,c);}
  R('#cac4b7',cx-4,11+b,3,2,c);R('#cac4b7',cx+2,11+b,3,2,c);
  if(blink){R('#d2ad82',cx-2,9+b,1,1,c);R('#d2ad82',cx+2,9+b,1,1,c);}else{R('#2b2118',cx-2,9+b,1,1,c);R('#2b2118',cx+2,9+b,1,1,c);}
  R(talk?'#6a2a20':'#9a6a50',cx-1,13+b,3,talk?2:1,c);
  R('#241f1a',cx-6,3+b,13,4,c);R('#17120f',cx-6,6+b,13,1,c);R('#352e26',cx-5,2+b,11,1,c);
},true);}
/* Joost, Stevin's young apprentice at the water-works: soft brown cap, teal tunic. */
function joost(breath,blink,talk){return mk(26,44,function(c){var cx=13,b=breath?1:0;
  R('#5a4a3a',cx-3,34,3,7,c);R('#5a4a3a',cx+1,34,3,7,c);R('#2a1c14',cx-4,40,4,2,c);R('#2a1c14',cx+1,40,4,2,c);
  for(var y=15;y<35;y++){var hw=5+Math.floor((y-15)/8),yy=y+(y<25?b:0);R('#2f6d78',cx-hw,yy,hw*2+1,1,c);R('#244f57',cx+hw-1,yy,2,1,c);R('#3f8a96',cx-hw,yy,1,1,c);}
  R('#4a2e1a',cx-6,26,13,2,c);
  R('#244f57',cx-8,17+b,3,11,c);R('#e8b98f',cx-8,28+b,3,3,c);R('#244f57',cx+6,17+b,3,11,c);R('#e8b98f',cx+6,28+b,3,3,c);
  R('#f4efe2',cx-2,15+b,5,2,c);
  R('#ebc29a',cx-4,5+b,9,10,c);R('#d1a47c',cx+4,6+b,1,8,c);
  R('#6b4a2a',cx-5,2+b,11,4,c);R('#8a6a3a',cx-5,2+b,11,1,c);R('#5a3a1f',cx-5,5+b,11,1,c);R('#6b4a2a',cx+4,3+b,3,3,c);
  if(blink){R('#d1a47c',cx-2,9+b,1,1,c);R('#d1a47c',cx+2,9+b,1,1,c);}else{R('#2b2118',cx-2,9+b,1,1,c);R('#2b2118',cx+2,9+b,1,1,c);}
  R('#d1a47c',cx,10+b,1,2,c);R(talk?'#6a2a20':'#b06a50',cx-1,12+b,3,talk?2:1,c);
},true);}

/* al-Biruni (Abu Rayhan al-Biruni, 973-1048, born in Kath, Khwarazm): scholar of the stars and the Earth, who wrote a
   whole book on the astrolabe. Here about 1020, in the Punjab with Sultan Mahmud's court: white wrapped turban, face
   uncovered, a full dark beard touched with grey, a long deep-green robe with a sash. (No portrait from his lifetime survives; the look is plain and of his time.) */
function bir(breath,blink,talk){return mk(30,56,function(c){var cx=15,b=breath?1:0;
  R('#3a2a1e',cx-4,46,3,7,c);R('#3a2a1e',cx+1,46,3,7,c);R('#1f1510',cx-5,52,4,2,c);R('#1f1510',cx+1,52,4,2,c);
  for(var y=21;y<48;y++){var hw=6+Math.floor((y-21)/6),yy=y+(y<31?b:0);R('#2f5a46',cx-hw,yy,hw*2+1,1,c);R('#244638',cx+hw-2,yy,2,1,c);R('#3f7259',cx-hw,yy,1,1,c);}
  R('#244638',cx,29,1,17,c);R('#c9a24a',cx-6,32,13,2,c);R('#e2c46a',cx-6,32,13,1,c);
  R('#2f5a46',cx-10,23+b,3,15,c);R('#244638',cx-10,23+b,1,14,c);R('#c99a72',cx-10,36+b,3,3,c);
  R('#2f5a46',cx+7,23+b,3,13,c);R('#c99a72',cx+7,34+b,3,3,c);
  R('#c99a72',cx-4,8+b,9,9,c);R('#ab7e58',cx+4,9+b,1,6,c);
  // face open: brows, eyes, nose, cheeks; the beard grows from the jaw and chin (no cloth over the face)
  R('#3a2e26',cx-3,10+b,2,1,c);R('#3a2e26',cx+2,10+b,2,1,c);
  if(blink){R('#ab7e58',cx-2,11+b,1,1,c);R('#ab7e58',cx+2,11+b,1,1,c);}else{R('#1b120c',cx-2,11+b,1,1,c);R('#1b120c',cx+2,11+b,1,1,c);}
  R('#ab7e58',cx,12+b,1,2,c);R('#b5866a',cx+1,13+b,1,1,c);
  R('#3a2e26',cx-4,12+b,1,3,c);R('#3a2e26',cx+4,12+b,1,3,c);
  R('#3a2e26',cx-3,14+b,3,1,c);R('#3a2e26',cx+1,14+b,3,1,c);
  R('#3a2e26',cx-4,15+b,2,1,c);R('#3a2e26',cx+3,15+b,2,1,c);
  for(var by=16;by<22;by++){var bw=by<18?4:by<20?3:by<21?2:1;R('#3a2e26',cx-bw,by+b,bw*2+1,1,c);}
  R('#5f564d',cx-3,16+b,1,3,c);R('#5f564d',cx+2,17+b,1,3,c);R('#5f564d',cx,19+b,1,2,c);
  R(talk?'#5a2a20':'#8a5038',cx-1,15+b,3,talk?2:1,c);
  R('#efe9db',cx-6,2+b,13,7,c);R('#efe9db',cx-4,0+b,9,2,c);R('#fbf8ef',cx-3,0+b,5,1,c);
  R('#d8d0bf',cx-6,4+b,4,1,c);R('#d8d0bf',cx-2,5+b,5,1,c);R('#d8d0bf',cx+3,6+b,4,1,c);R('#d8d0bf',cx-5,7+b,4,1,c);R('#d8d0bf',cx+6,3+b,1,5,c);
},true);}
/* Nasir, a young helper who carries the instruments (made up for these windows, like Joost in Units 12-14):
   a small round cap, an ochre tunic. */
function nasir(breath,blink,talk){return mk(26,44,function(c){var cx=13,b=breath?1:0;
  R('#4a3a2e',cx-3,34,3,7,c);R('#4a3a2e',cx+1,34,3,7,c);R('#2a1c14',cx-4,40,4,2,c);R('#2a1c14',cx+1,40,4,2,c);
  for(var y=15;y<35;y++){var hw=5+Math.floor((y-15)/8),yy=y+(y<25?b:0);R('#c98a2e',cx-hw,yy,hw*2+1,1,c);R('#a06a1e',cx+hw-1,yy,2,1,c);R('#e2a84a',cx-hw,yy,1,1,c);}
  R('#5a3a22',cx-6,26,13,2,c);
  R('#a06a1e',cx-8,17+b,3,11,c);R('#b8855a',cx-8,28+b,3,3,c);R('#a06a1e',cx+6,17+b,3,11,c);R('#b8855a',cx+6,28+b,3,3,c);
  R('#b8855a',cx-4,5+b,9,10,c);R('#9a6a44',cx+4,6+b,1,8,c);
  R('#7a2e3a',cx-5,2+b,11,4,c);R('#9a4050',cx-5,2+b,11,1,c);R('#1e140e',cx-5,6+b,2,2,c);R('#1e140e',cx+4,6+b,2,2,c);
  if(blink){R('#9a6a44',cx-2,9+b,1,1,c);R('#9a6a44',cx+2,9+b,1,1,c);}else{R('#1b120c',cx-2,9+b,1,1,c);R('#1b120c',cx+2,9+b,1,1,c);}
  R('#9a6a44',cx,10+b,1,2,c);R(talk?'#5a2a20':'#8a5038',cx-1,12+b,3,talk?2:1,c);
},true);}

/* Abu'l-Wafa al-Buzjani (940-998, born in Buzjan, Khorasan; worked in Baghdad): mathematician and astronomer who wrote
   a book of the geometric constructions craftsmen need, and met with the artisans of Baghdad. Here about 990: a white turban
   wound around a dark cap, face uncovered, a short dark beard, a deep-blue robe over a light undertunic. (No portrait from his
   lifetime survives; the look is plain and of his time.) */
function wafa(breath,blink,talk){return mk(30,56,function(c){var cx=15,b=breath?1:0;
  R('#3a2a1e',cx-4,46,3,7,c);R('#3a2a1e',cx+1,46,3,7,c);R('#1f1510',cx-5,52,4,2,c);R('#1f1510',cx+1,52,4,2,c);
  for(var y=21;y<48;y++){var hw=6+Math.floor((y-21)/6),yy=y+(y<31?b:0);R('#2a3f6e',cx-hw,yy,hw*2+1,1,c);R('#1f2f55',cx+hw-2,yy,2,1,c);R('#3a5590',cx-hw,yy,1,1,c);}
  R('#e9e2cf',cx-2,21,5,24,c);R('#cfc6ad',cx,22,1,22,c);
  R('#2a3f6e',cx-10,23+b,3,15,c);R('#1f2f55',cx-10,23+b,1,14,c);R('#c99a72',cx-10,36+b,3,3,c);
  R('#2a3f6e',cx+7,23+b,3,13,c);R('#c99a72',cx+7,34+b,3,3,c);
  R('#c99a72',cx-4,8+b,9,9,c);R('#ab7e58',cx+4,9+b,1,6,c);
  // face open: brows, eyes, nose, cheeks; a short beard along the jaw and chin (no cloth over the face)
  R('#2b211a',cx-3,10+b,2,1,c);R('#2b211a',cx+2,10+b,2,1,c);
  if(blink){R('#ab7e58',cx-2,11+b,1,1,c);R('#ab7e58',cx+2,11+b,1,1,c);}else{R('#1b120c',cx-2,11+b,1,1,c);R('#1b120c',cx+2,11+b,1,1,c);}
  R('#ab7e58',cx,12+b,1,2,c);R('#b5866a',cx+1,13+b,1,1,c);
  R('#2b211a',cx-4,13+b,1,2,c);R('#2b211a',cx+4,13+b,1,2,c);
  R('#2b211a',cx-2,14+b,2,1,c);R('#2b211a',cx+1,14+b,2,1,c);
  R('#2b211a',cx-4,15+b,2,1,c);R('#2b211a',cx+3,15+b,2,1,c);
  for(var by=16;by<19;by++){var bw=by<17?4:by<18?3:2;R('#2b211a',cx-bw,by+b,bw*2+1,1,c);}
  R(talk?'#5a2a20':'#8a5038',cx-1,15+b,3,talk?2:1,c);
  R('#22201e',cx-4,0+b,9,3,c);R('#3a3632',cx-3,0+b,7,1,c);
  R('#efe9db',cx-6,3+b,13,6,c);R('#fbf8ef',cx-5,3+b,6,1,c);R('#d8d0bf',cx-6,5+b,5,1,c);R('#d8d0bf',cx-1,6+b,6,1,c);R('#d8d0bf',cx-5,8+b,11,1,c);
},true);}
/* Layla, a young tile-maker's apprentice (made up for these windows, like Joost and Nasir): a green headscarf, a rust
   tunic and a work apron with tile chips in its pocket. */
function layla(breath,blink,talk){return mk(26,44,function(c){var cx=13,b=breath?1:0;
  R('#4a3a2e',cx-3,34,3,7,c);R('#4a3a2e',cx+1,34,3,7,c);R('#2a1c14',cx-4,40,4,2,c);R('#2a1c14',cx+1,40,4,2,c);
  for(var y=15;y<35;y++){var hw=5+Math.floor((y-15)/8),yy=y+(y<25?b:0);R('#a4472e',cx-hw,yy,hw*2+1,1,c);R('#7e3522',cx+hw-1,yy,2,1,c);R('#c25c3f',cx-hw,yy,1,1,c);}
  R('#e8dcc0',cx-4,21,9,13,c);R('#cdbf9f',cx-4,21,9,1,c);R('#2f7f9e',cx-2,27,2,2,c);R('#e6bd55',cx+1,27,2,2,c);
  R('#7e3522',cx-8,17+b,3,11,c);R('#c99a72',cx-8,28+b,3,3,c);R('#7e3522',cx+6,17+b,3,11,c);R('#c99a72',cx+6,28+b,3,3,c);
  R('#c99a72',cx-4,5+b,9,10,c);R('#ab7e58',cx+4,6+b,1,8,c);
  R('#2f6b4a',cx-6,2+b,13,4,c);R('#2f6b4a',cx-6,5+b,2,11,c);R('#2f6b4a',cx+5,5+b,2,11,c);R('#3f8a62',cx-5,2+b,11,1,c);R('#2f6b4a',cx-5,15+b,11,2,c);
  if(blink){R('#ab7e58',cx-2,9+b,1,1,c);R('#ab7e58',cx+2,9+b,1,1,c);}else{R('#1b120c',cx-2,9+b,1,1,c);R('#1b120c',cx+2,9+b,1,1,c);}
  R('#ab7e58',cx,10+b,1,2,c);R(talk?'#5a2a20':'#8a5038',cx-1,12+b,3,talk?2:1,c);
},true);}

/* Albrecht Dürer (1471-1528), painter and printmaker of Nuremberg, who in 1525 printed "Instruction in Measurement"
   (Underweysung der Messung) with the first published nets of solids. His self-portraits show long wavy hair to the
   shoulders and a beard; here at 54, in a dark coat with a fur collar and a black cap. */
function durer(breath,blink,talk){return mk(30,56,function(c){var cx=15,b=breath?1:0;
  R('#2a201a',cx-4,46,3,7,c);R('#2a201a',cx+1,46,3,7,c);R('#140e0a',cx-5,52,4,2,c);R('#140e0a',cx+1,52,4,2,c);
  for(var y=20;y<48;y++){var hw=6+Math.floor((y-20)/6),yy=y+(y<30?b:0);R('#3a2c3e',cx-hw,yy,hw*2+1,1,c);R('#2a1f2e',cx+hw-2,yy,2,1,c);R('#4e3c54',cx-hw,yy,1,1,c);}
  R('#7a5a3a',cx-7,19+b,15,4,c);R('#8f6c48',cx-7,19+b,15,1,c);R('#e9e2cf',cx-1,23,3,6,c);
  R('#3a2c3e',cx-10,22+b,3,15,c);R('#2a1f2e',cx-10,22+b,1,14,c);R('#e0b48e',cx-10,35+b,3,3,c);
  R('#3a2c3e',cx+7,22+b,3,13,c);R('#e0b48e',cx+7,33+b,3,3,c);
  R('#a9763c',cx-7,6+b,3,14,c);R('#a9763c',cx+5,6+b,3,14,c);R('#c8924c',cx-7,8+b,1,10,c);R('#8a5e2e',cx+7,8+b,1,11,c);
  R('#e0b48e',cx-4,6+b,9,10,c);R('#c4966e',cx+4,7+b,1,8,c);
  for(var by=12;by<19;by++){var bw=4-Math.floor((by-12)/2);R('#9a6a34',cx-bw,by+b,bw*2+1,1,c);}
  if(blink){R('#c4966e',cx-2,9+b,1,1,c);R('#c4966e',cx+2,9+b,1,1,c);}else{R('#1b120c',cx-2,9+b,1,1,c);R('#1b120c',cx+2,9+b,1,1,c);}
  R(talk?'#5a2a20':'#7a4a28',cx-1,14+b,3,talk?2:1,c);
  R('#1a1416',cx-6,1+b,13,5,c);R('#2e2428',cx-5,1+b,11,1,c);R('#a9763c',cx-5,6+b,11,1,c);
},true);}
/* Hans, an apprentice in Dürer's print shop (made up for these windows, like Layla and Nasir): a brown cap, a blue
   smock, a work apron with ink on it. */
function hans(breath,blink,talk){return mk(26,44,function(c){var cx=13,b=breath?1:0;
  R('#4a3a2e',cx-3,34,3,7,c);R('#4a3a2e',cx+1,34,3,7,c);R('#2a1c14',cx-4,40,4,2,c);R('#2a1c14',cx+1,40,4,2,c);
  for(var y=15;y<35;y++){var hw=5+Math.floor((y-15)/8),yy=y+(y<25?b:0);R('#2e5f8a',cx-hw,yy,hw*2+1,1,c);R('#22486a',cx+hw-1,yy,2,1,c);R('#3f78a8',cx-hw,yy,1,1,c);}
  R('#e8dcc0',cx-4,21,9,13,c);R('#cdbf9f',cx-4,21,9,1,c);R('#1e1e28',cx-2,26,2,2,c);R('#1e1e28',cx+2,29,1,2,c);
  R('#22486a',cx-8,17+b,3,11,c);R('#e2b48c',cx-8,28+b,3,3,c);R('#22486a',cx+6,17+b,3,11,c);R('#e2b48c',cx+6,28+b,3,3,c);
  R('#e2b48c',cx-4,5+b,9,10,c);R('#c4966e',cx+4,6+b,1,8,c);
  R('#c8964c',cx-5,4+b,2,5,c);R('#c8964c',cx+4,4+b,2,5,c);
  R('#6b4a2a',cx-6,1+b,13,4,c);R('#8a6238',cx-5,1+b,11,1,c);
  if(blink){R('#c4966e',cx-2,9+b,1,1,c);R('#c4966e',cx+2,9+b,1,1,c);}else{R('#1b120c',cx-2,9+b,1,1,c);R('#1b120c',cx+2,9+b,1,1,c);}
  R('#c4966e',cx,10+b,1,2,c);R(talk?'#5a2a20':'#a06a50',cx-1,12+b,3,talk?2:1,c);
},true);}

/* the Math Crew: the year-long companions who visit each unit's guide with the student. Same people as Pixel Quest,
   drawn in the 16-bit style; outfit colors match their card colors (Atlas light blue, Felix green, Hazel yellow, Cora orange). */
var CREW={
  atlas:{skin:['#EBC09A','#CF9A6F'],hair:['#5A3A22','#3E2716'],shirt:['#55C8E8','#2f9cbf','#8adcf2'],pants:'#3b4a6b',hat:'#D8B575'},
  felix:{skin:['#9C6640','#7C4C2C'],hair:['#1E1E28','#0E0E16'],shirt:['#2DB87A','#1e8c5a','#5fd39c'],pants:'#3b3b4a',goggles:true},
  hazel:{skin:['#F6D3B3','#E2AE88'],hair:['#C4512E','#963A1E'],shirt:['#F5C518','#c99a06','#ffe066'],pants:'#5a4a6b',beret:'#C93A4A',long:true},
  cora:{skin:['#C98E5E','#A86E42'],hair:['#2A1D18','#160E0A'],shirt:['#E07B39','#b25a22','#f2a066'],pants:'#3b4a6b',puffs:true,glasses:'#5B2E10'}};
function kid(who){var K=CREW[who];return function(breath,blink,talk){return mk(26,44,function(c){var cx=13,b=breath?1:0,sk=K.skin,hr=K.hair,sh=K.shirt;
  R(K.pants,cx-3,34,3,7,c);R(K.pants,cx+1,34,3,7,c);R('#2a1c14',cx-4,40,4,2,c);R('#2a1c14',cx+1,40,4,2,c);
  for(var y=15;y<35;y++){var hw=5+Math.floor((y-15)/9),yy=y+(y<25?b:0);R(sh[0],cx-hw,yy,hw*2+1,1,c);R(sh[1],cx+hw-1,yy,2,1,c);R(sh[2],cx-hw,yy,1,1,c);}
  R(sh[1],cx-8,17+b,3,11,c);R(sk[0],cx-8,28+b,3,3,c);R(sh[1],cx+6,17+b,3,11,c);R(sk[0],cx+6,28+b,3,3,c);
  R(sk[1],cx-2,14+b,5,2,c);
  if(K.long){R(hr[0],cx-6,3+b,3,16,c);R(hr[0],cx+4,3+b,3,16,c);R(hr[1],cx+5,6+b,2,13,c);}
  R(sk[0],cx-4,4+b,9,10,c);R(sk[1],cx+4,5+b,1,8,c);
  R(hr[0],cx-5,2+b,11,3,c);R(hr[1],cx-5,4+b,2,3,c);R(hr[0],cx+4,4+b,2,3,c);
  if(K.puffs){R(hr[0],cx-8,1+b,4,4,c);R(hr[0],cx+5,1+b,4,4,c);R(hr[1],cx-8,4+b,4,1,c);R(hr[1],cx+5,4+b,4,1,c);}
  if(K.goggles){R(hr[0],cx-5,1+b,2,2,c);R(hr[0],cx-1,0+b,2,2,c);R(hr[0],cx+3,1+b,2,2,c);R('#c9a56b',cx-5,4+b,11,2,c);R('#9fd8ef',cx-4,4+b,3,2,c);R('#9fd8ef',cx+2,4+b,3,2,c);}
  if(K.hat){R(K.hat,cx-7,3+b,15,2,c);R(K.hat,cx-4,0+b,9,3,c);R('#b8955a',cx-4,2+b,9,1,c);}
  if(K.beret){R(K.beret,cx-6,1+b,11,3,c);R(K.beret,cx-3,0+b,6,1,c);R('#8e2633',cx-6,3+b,11,1,c);}
  if(blink){R(sk[1],cx-2,8+b,1,1,c);R(sk[1],cx+2,8+b,1,1,c);}else{R('#2b2118',cx-2,8+b,1,1,c);R('#2b2118',cx+2,8+b,1,1,c);}
  if(K.glasses){R(K.glasses,cx-3,7+b,3,3,c);R(K.glasses,cx+1,7+b,3,3,c);R(sk[0],cx-2,8+b,1,1,c);R(sk[0],cx+2,8+b,1,1,c);if(!blink){R('#2b2118',cx-2,8+b,1,1,c);R('#2b2118',cx+2,8+b,1,1,c);}R(K.glasses,cx,8+b,1,1,c);}
  R(sk[1],cx,9+b,1,2,c);R(talk?'#6a2a20':'#b06a50',cx-1,11+b,3,talk?2:1,c);},true);};}

/* Bethany (Nov 2026): the Crew look exactly like their Pixel Quest sprites (pq-art.js), shown at 2× so students recognize them */
var PQLOOK={atlas:{skin:['#EBC09A','#CF9A6F'],hair:['#5A3A22','#3E2716'],style:'short',shirt:'#55C8E8',acc:'hat',acc2:'#D8B575'},
  felix:{skin:['#9C6640','#7C4C2C'],hair:['#1E1E28','#0E0E16'],style:'spiky',shirt:'#2DB87A',acc:'goggles'},
  hazel:{skin:['#F6D3B3','#E2AE88'],hair:['#C4512E','#963A1E'],style:'long',shirt:'#F5C518',acc:'beret',acc2:'#C93A4A'},
  cora:{skin:['#C98E5E','#A86E42'],hair:['#2A1D18','#160E0A'],style:'puffs',shirt:'#E07B39',acc:'glasses',frame:'#5B2E10'}},SHEETS={};
function pqKid(who){return function(breath){if(!window.PQART)return kid(who)(breath);var sh=SHEETS[who]||(SHEETS[who]=PQART.buildChar(PQLOOK[who]));
  return mk(32,41,function(c){c.imageSmoothingEnabled=false;c.drawImage(sh,0,0,16,20,0,breath?1:0,32,40);},false);};}
var DRAW={leo:leo,bern:bern,salai:salai,sim:sim,joost:joost,bir:bir,nasir:nasir,wafa:wafa,layla:layla,durer:durer,hans:hans,atlas:pqKid('atlas'),felix:pqKid('felix'),hazel:pqKid('hazel'),cora:pqKid('cora')},CACHE={};
function person(who,breath,blink,talk){var k=who+(+!!breath)+(+!!blink)+(+!!talk);return CACHE[k]||(CACHE[k]=DRAW[who](breath,blink,talk));}
/* a head-and-shoulders portrait into a small canvas (dialogue box, page tips) */
function portrait(cnv,who,talk){var p=cnv.getContext('2d');p.imageSmoothingEnabled=false;var S=cnv.width;p.clearRect(0,0,S,S);
  R('#c9a56b',0,0,S,S,p);R('#b48c55',0,Math.round(S*0.66),S,S,p);var s=person(who,0,0,talk);
  p.drawImage(s,0,0,s.width,26,Math.round((S-s.width)/2),1,s.width,26);}

/* ───────── the Duke's garden behind the castle, Milan 1495 (4.11.04) ───────── */
function garden(){return mk(W,H,function(c){
  // sky, lightest at the horizon (early morning)
  for(var y=0;y<46;y++)R(y<16?'#9ec4dd':y<32?'#b4d3e4':'#cde3ea',0,y,W,1,c);
  dith('#b4d3e4','#cde3ea',0,30,W,3,c);
  [[30,10,22],[58,14,13],[196,8,26],[228,12,15],[128,6,17]].forEach(function(q){
    R('#e7f1f4',q[0],q[1],q[2],4,c);R('#e7f1f4',q[0]+3,q[1]-3,q[2]-7,3,c);R('#d2e3e9',q[0],q[1]+4,q[2],1,c);});
  // the castle's towers on the skyline, far off
  [[6,18,22],[34,24,16],[262,22,18]].forEach(function(t){
    R('#9aa3ae',t[0],46-t[1],t[2],t[1],c);R('#aab3bd',t[0],46-t[1],2,t[1],c);R('#7f8894',t[0]+t[2]-2,46-t[1],2,t[1],c);
    for(var m=0;m<t[2];m+=5){R('#9aa3ae',t[0]+m,46-t[1]-3,3,3,c);}
    R('#6b4a3a',t[0]+t[2]/2-2,46-t[1]+6,4,5,c);});
  // the long stone wall the garden runs along
  R('#b9ae99',0,46,W,74,c);
  for(var row=0;row<9;row++){var yy=50+row*8,off=(row%2)*13;
    for(var bx=-13+off;bx<W;bx+=26){R('#c3b8a2',bx,yy,24,6,c);R('#aa9f8a',bx,yy+5,24,1,c);R('#aa9f8a',bx+23,yy,1,6,c);}}
  R('#cfc5b0',0,44,W,4,c);R('#9a907c',0,47,W,1,c);                                  // coping along the top
  // ivy spilling over the coping
  [14,52,96,150,206,250].forEach(function(ix){for(var k=0;k<7;k++){
    R(k%2?'#4f7a4a':'#5f8c56',ix+((k*3)%7),44+k*3,5,4,c);R('#6f9c62',ix+((k*3)%7),44+k*3,2,2,c);}});
  // the garden gate (the engine darkens 291,56 → 24 × 78 when someone comes through)
  R('#6b5a46',286,44,34,90,c);
  for(var a=0;a<=12;a++){var hw=Math.round(Math.sqrt(Math.max(0,144-(12-a)*(12-a))));
    R('#6b5a46',303-hw,36+a,hw*2+2,1,c);R('#8a7a63',303-hw+2,40+a,hw*2-2,1,c);}
  R('#5a3a22',289,52,28,82,c);R('#7a5133',289,52,28,2,c);
  for(var dk=0;dk<5;dk++)R('#4a2e1a',292+dk*5,54,1,78,c);
  R('#c9a56b',312,96,3,3,c);
  // the ground: clipped grass, then the gravel path along the front
  for(var gy=118;gy<154;gy++)R(gy<124?'#7fa36a':gy<140?'#769962':'#6c8f5a',0,gy,W,1,c);
  dith('#769962','#7fa36a',0,122,W,4,c);dith('#6c8f5a','#769962',0,138,W,4,c);
  for(var tuft=0;tuft<70;tuft++){var tx=(tuft*37)%W,ty=120+((tuft*13)%32);R('#86ab72',tx,ty,1,2,c);if(tuft%3===0)R('#5f8550',tx+1,ty+1,1,1,c);}
  for(var py=154;py<H;py++)R(((py-154)>>3)%2?'#cbbfa4':'#c6b99c',0,py,W,1,c);
  R('#a89c81',0,152,W,3,c);
  for(var st=0;st<120;st++){var sx=(st*53)%W,sy=155+((st*19)%24);R(st%4?'#b7aa8e':'#d6cbb2',sx,sy,2,1,c);}
  // clipped box hedges either side, and a bay tree in a pot
  [[0,112],[250,112]].forEach(function(h){
    R('#3f6b3c',h[0],h[1],70,26,c);R('#4f7f49',h[0],h[1],70,4,c);R('#345c32',h[0],h[1]+22,70,4,c);
    for(var k=0;k<24;k++)R('#588a50',h[0]+((k*11)%68),h[1]+2+((k*7)%20),3,2,c);});
  R('#a8653f',214,126,16,14,c);R('#b97a52',214,126,16,3,c);R('#8d5030',214,138,16,2,c);
  R('#3f6b3c',216,106,12,22,c);R('#4f7f49',218,104,8,8,c);R('#345c32',217,120,10,6,c);R('#6b4a2a',221,124,2,6,c);
  // a row of stakes and twine where the new garden will go (the math object sits on this)
  for(var sx2=104;sx2<=170;sx2+=11){R('#8a6a4a',sx2,120,2,10,c);R('#a3835f',sx2,120,1,10,c);}
  R('#e4dcc4',104,122,68,1,c);
  // the gardener's board leaning on the wall, with two plans chalked on it
  R('#5a3a22',240,88,42,32,c);R('#2f3a30',243,91,36,26,c);
  R('#e4dcc4',246,96,14,7,c);R('#e4dcc4',265,97,10,9,c);
  R('#9fb79a',246,107,8,1,c);R('#9fb79a',265,110,8,1,c);
  // a watering can and a spade on the path
  R('#8a8f93',24,142,14,11,c);R('#9ba0a4',24,142,14,2,c);R('#8a8f93',37,138,7,3,c);R('#6f7478',22,146,3,3,c);
  R('#6b4a2a',62,132,2,20,c);R('#9aa0a4',59,150,8,5,c);R('#b6bcc0',59,150,8,1,c);
},false);}


/* ───────── the lower courtyard with the old well and the kennels, Milan 1495 (4.11.05) ───────── */
function court(){return mk(W,H,function(c){
  for(var y=0;y<46;y++)R(y<16?'#9ec4dd':y<32?'#b4d3e4':'#cde3ea',0,y,W,1,c);
  dith('#b4d3e4','#cde3ea',0,30,W,3,c);
  [[40,10,20],[200,8,24],[128,6,16]].forEach(function(q){R('#e7f1f4',q[0],q[1],q[2],4,c);R('#e7f1f4',q[0]+3,q[1]-3,q[2]-7,3,c);R('#d2e3e9',q[0],q[1]+4,q[2],1,c);});
  [[10,20,20],[40,26,16],[266,24,18]].forEach(function(t){R('#9aa3ae',t[0],46-t[1],t[2],t[1],c);R('#aab3bd',t[0],46-t[1],2,t[1],c);R('#7f8894',t[0]+t[2]-2,46-t[1],2,t[1],c);for(var m=0;m<t[2];m+=5){R('#9aa3ae',t[0]+m,46-t[1]-3,3,3,c);}});
  R('#b9ae99',0,46,W,70,c);
  for(var row=0;row<8;row++){var yy=50+row*8,off=(row%2)*13;for(var bx=-13+off;bx<W;bx+=26){R('#c3b8a2',bx,yy,24,6,c);R('#aa9f8a',bx,yy+5,24,1,c);R('#aa9f8a',bx+23,yy,1,6,c);}}
  R('#cfc5b0',0,44,W,4,c);R('#9a907c',0,47,W,1,c);
  [30,110,250].forEach(function(ix){for(var k=0;k<6;k++){R(k%2?'#4f7a4a':'#5f8c56',ix+((k*3)%7),44+k*3,5,4,c);R('#6f9c62',ix+((k*3)%7),44+k*3,2,2,c);}});
  R('#6b5a46',286,44,34,86,c);
  for(var a=0;a<=12;a++){var hw=Math.round(Math.sqrt(Math.max(0,144-(12-a)*(12-a))));R('#6b5a46',303-hw,36+a,hw*2+2,1,c);R('#8a7a63',303-hw+2,40+a,hw*2-2,1,c);}
  R('#5a3a22',289,52,28,78,c);R('#7a5133',289,52,28,2,c);for(var dk=0;dk<5;dk++)R('#4a2e1a',292+dk*5,54,1,76,c);R('#c9a56b',312,92,3,3,c);
  for(var gy=116;gy<H;gy++)R(((gy-116)>>3)%2?'#8f8a80':'#857f74',0,gy,W,1,c);
  for(var cob=0;cob<150;cob++){var sx=(cob*47)%W,sy=118+((cob*23)%60);R(cob%3?'#9b968c':'#aba69b',sx,sy,4,2,c);R('#726c62',sx,sy+2,4,1,c);}
  var wx=198,wy=94;
  R('#6b4a2a',wx+2,wy-24,3,24,c);R('#6b4a2a',wx+27,wy-24,3,24,c);
  R('#7a5133',wx-3,wy-29,38,5,c);R('#5a3a22',wx-3,wy-25,38,2,c);
  R('#9a9186',wx,wy,32,22,c);R('#b0a89c',wx,wy,32,3,c);R('#7d756a',wx,wy+19,32,3,c);
  for(var sb=0;sb<4;sb++)R('#857d72',wx+3+sb*8,wy+3,1,16,c);
  R('#2f4a52',wx+4,wy+4,24,13,c);R('#3f6470',wx+6,wy+5,7,3,c);
  R('#5a3a22',20,82,50,16,c);R('#7a5133',20,82,50,3,c);
  R('#6b4a2a',24,96,42,22,c);for(var kp=0;kp<42;kp+=5)R('#5a3a22',24+kp,99,1,19,c);R('#8a6a4a',24,96,42,2,c);
  R('#1f1a17',38,104,16,14,c);R('#120f0d',40,106,12,12,c);
  for(var sx2=104;sx2<=170;sx2+=11){R('#8a6a4a',sx2,120,2,10,c);R('#a3835f',sx2,120,1,10,c);}
  R('#e4dcc4',104,122,68,1,c);
  R('#5a3a22',240,82,42,30,c);R('#2f3a30',243,85,36,24,c);R('#e4dcc4',250,90,16,8,c);R('#9fb79a',250,102,12,1,c);
},false);}


/* the Leiden water-works: a canal lock, a windmill on the far bank, a brick quay, ~1585 (4.12.01) */
function leiden(){return mk(W,H,function(c){
  for(var y=0;y<60;y++)R(y<20?'#a9cbe0':y<40?'#c0dbea':'#d8ebf0',0,y,W,1,c);
  dith('#c0dbea','#d8ebf0',0,38,W,3,c);
  [[30,10,22],[210,8,26],[130,6,16]].forEach(function(q){R('#eef5f8',q[0],q[1],q[2],4,c);R('#eef5f8',q[0]+3,q[1]-3,q[2]-7,3,c);R('#d8e8ee',q[0],q[1]+4,q[2],1,c);});
  R('#7a5a3a',250,30,6,28,c);R('#8a6a46',250,30,2,28,c);R('#5a3f28',247,26,12,6,c);
  for(var sgn=-1;sgn<=1;sgn+=2)for(var a=0;a<15;a++){R('#6b4a2a',253+sgn*a,22+a,1,1,c);R('#6b4a2a',253+sgn*a,37-a,1,1,c);}
  [[0,46,30],[34,44,26],[64,47,24],[120,45,28],[160,47,22],[292,45,28]].forEach(function(r){R('#9a6b4a',r[0],r[1]-10,r[2],10,c);R('#7a5133',r[0],r[1]-10,r[2],2,c);for(var st=0;st<r[2];st+=6)R('#b48a5a',r[0]+st,r[1]-12,3,2,c);});
  R('#b07a52',0,56,W,20,c);
  for(var row=0;row<3;row++){var yy=58+row*6,off=(row%2)*10;for(var bx=-10+off;bx<W;bx+=20){R('#c08a60',bx,yy,18,5,c);R('#9a6440',bx,yy+4,18,1,c);}}
  R('#caa07a',0,54,W,3,c);
  for(var wy=76;wy<H;wy++){R(wy<120?'#2f7f9a':wy<150?'#2a6f87':'#245f74',0,wy,W,1,c);}
  for(var rp=0;rp<80;rp++){var rx=(rp*53)%W,ry=84+((rp*29)%80);R('rgba(255,255,255,.12)',rx,ry,6,1,c);}
  R('#4a3420',250,60,30,70,c);R('#5f4428',252,62,26,66,c);for(var dk=0;dk<4;dk++)R('#3a2816',255+dk*6,64,1,62,c);R('#2a1c10',250,60,30,3,c);
  R('#8a8f93',96,118,80,10,c);R('#a3a8ac',96,118,80,2,c);R('#6f7478',96,126,80,2,c);
},false);}

/* Christoffel Plantijn's print shop in Leiden, 1585, where De Thiende was printed (4.13).
   Plaster wall, a beam ceiling, type cases on the left wall, printed sheets drying on a line, a wooden hand press
   by the door, a leaded window onto Leiden roofs. The floor is low in the picture (ROOMPOS.press in the engine). */
function press(){return mk(W,H,function(c){
  for(var y=12;y<132;y++)R(y<70?'#d9c7a0':'#cfbb92',0,y,W,1,c);
  dith('#d9c7a0','#cfbb92',0,68,W,4,c);
  R('#3f2716',0,0,W,12,c);for(var bx=6;bx<W;bx+=40){R('#5a3a22',bx,0,28,10,c);R('#7a5133',bx,0,28,2,c);R('#2e1c10',bx,10,28,2,c);}
  R('#6f4527',0,120,W,12,c);R('#8a5a32',0,120,W,1,c);
  for(var fy=132;fy<H;fy++)R(((fy-132)>>2)%2?'#8a5a32':'#7f522d',0,fy,W,1,c);
  for(var row=0;row<12;row++){var yy=132+row*4,off=(row%3)*17;for(var sx=-20+off;sx<W;sx+=52)R('#5e3a1f',sx,yy,1,4,c);R('#6f4527',0,yy,W,1,c);}
  // the drying line under the beams, printed sheets pegged on it
  R('#6b5a44',20,22,240,1,c);
  [[34,0],[58,1],[82,0],[106,1],[130,0],[154,1],[178,0],[202,1],[226,0]].forEach(function(q){var x=q[0];
    R('#f4ecd8',x,23,14,18,c);R('#ddd0b0',x+13,23,1,18,c);R('#ddd0b0',x,40,14,1,c);
    for(var l=0;l<5;l++)R('#9a8a70',x+2,26+l*3,q[1]&&l===4?6:10,1,c);R('#5a3a22',x+6,21,2,3,c);});
  // type cases on the left wall: a tall cabinet of shallow drawers
  R('#3f2716',8,54,46,70,c);R('#6f4527',10,56,42,66,c);
  for(var d=0;d<6;d++){R('#5a3a22',12,58+d*11,38,9,c);R('#8a5a32',12,58+d*11,38,1,c);R('#c9a56b',29,62+d*11,4,2,c);}
  // a leaded window onto Leiden roofs
  R('#3f2716',150,30,40,52,c);for(var wy=0;wy<46;wy++)R(wy<20?'#a9cbe0':wy<34?'#c0dbea':'#d8ebf0',153,33+wy,34,1,c);
  R('#9a6b4a',153,64,34,15,c);for(var rf=0;rf<4;rf++){R('#7a5133',155+rf*8,60-rf%2*3,6,6,c);}
  for(var lx=0;lx<=4;lx++)R('#5a4a3a',153+lx*8.5,33,1,46,c);for(var ly=0;ly<=5;ly++)R('#5a4a3a',153,33+ly*9.2,34,1,c);
  R('#5a3a22',146,80,48,4,c);R('#7a5133',146,80,48,1,c);
  // the wooden hand press by the door: two posts, a head beam, the screw and bar, the platen and the bed
  R('#4a2e1a',232,36,6,98,c);R('#4a2e1a',272,36,6,98,c);R('#6b4a2a',233,36,2,98,c);R('#6b4a2a',273,36,2,98,c);
  R('#3f2716',226,32,58,8,c);R('#6b4a2a',226,32,58,2,c);R('#3f2716',230,62,50,5,c);
  R('#8a8f93',253,40,4,22,c);R('#b0b5b9',253,40,1,22,c);R('#5a3a22',240,50,34,2,c);
  R('#6b4a2a',242,67,26,6,c);R('#8a6a4a',242,67,26,1,c);
  R('#3f2716',224,92,62,6,c);R('#7a5133',224,92,62,2,c);R('#f4ecd8',236,88,22,4,c);
  R('#4a2e1a',226,98,4,36,c);R('#4a2e1a',280,98,4,36,c);
  // the door (the engine darkens 291,56 -> 24 x 78 when someone comes through), Plantijn's compass sign above it
  R('#3f2716',288,50,30,84,c);R('#5a3a22',291,56,24,78,c);for(var dk=0;dk<4;dk++)R('#4a2e1a',294+dk*6,58,1,74,c);
  R('#c9a56b',309,94,3,3,c);
  R('#3f2716',292,30,22,16,c);R('#e6bd55',294,32,18,12,c);
  R('#5a3a22',302,33,2,2,c);for(var cc=0;cc<7;cc++){R('#5a3a22',302-cc,35+cc,1,1,c);R('#5a3a22',303+cc,35+cc,1,1,c);}
},false);}

/* The mint in Dordrecht, the mint of Holland (4.14): Stevin wrote De Thiende for people like mint-masters, and the pages
   picture him visiting (no record says he did). Brick wall, a beam ceiling, a long counting table with a great balance
   scale, shelves of coin bags and silver bars, a barred window, a strongbox, the door on the right as in the print shop
   (the engine darkens 291,56 -> 24 x 78 when someone comes through). The floor is low in the picture (ROOMPOS.mint). */
function mint(){return mk(W,H,function(c){
  for(var y=12;y<132;y++)R(y<70?'#b4785a':'#a86f52',0,y,W,1,c);
  for(var br=0;br<15;br++){var by=14+br*8,off=(br%2)*9;R('#8f5a40',0,by,W,1,c);for(var bx=off;bx<W;bx+=18)R('#8f5a40',bx,by,1,8,c);}
  R('#3f2716',0,0,W,12,c);for(var bm=6;bm<W;bm+=40){R('#5a3a22',bm,0,28,10,c);R('#7a5133',bm,0,28,2,c);R('#2e1c10',bm,10,28,2,c);}
  R('#6f4527',0,120,W,12,c);R('#8a5a32',0,120,W,1,c);
  for(var fy=132;fy<H;fy++)R(((fy-132)>>2)%2?'#7c7266':'#6f665b',0,fy,W,1,c);
  for(var row=0;row<12;row++){var yy=132+row*4,of=(row%2)*20;for(var sx=-20+of;sx<W;sx+=40)R('#5b534a',sx,yy,1,4,c);R('#5b534a',0,yy,W,1,c);}
  // shelves on the left wall: coin bags and silver bars
  R('#3f2716',8,40,50,3,c);R('#3f2716',8,72,50,3,c);R('#7a5133',8,40,50,1,c);R('#7a5133',8,72,50,1,c);
  [[11,30],[22,31],[33,29],[45,31]].forEach(function(q){R('#c9b08a',q[0],q[1],9,10,c);R('#a88f68',q[0],q[1]+8,9,2,c);R('#6b4a2a',q[0]+3,q[1]-2,3,3,c);});
  for(var sb=0;sb<4;sb++){R('#9aa3aa',12+sb*11,64,9,8,c);R('#d4dade',12+sb*11,64,9,2,c);R('#6f777e',12+sb*11,71,9,1,c);}
  // a barred window high in the wall
  R('#3f2716',120,28,44,40,c);for(var wy=0;wy<34;wy++)R(wy<14?'#a9cbe0':wy<24?'#c0dbea':'#d8ebf0',123,31+wy,38,1,c);
  R('#8a8f93',123,52,38,13,c);for(var gb=0;gb<5;gb++)R('#6f7478',125+gb*8,50-gb%2*2,6,4,c);
  for(var wb=0;wb<5;wb++)R('#2b2118',126+wb*8,31,2,34,c);R('#5a3a22',116,68,52,4,c);R('#7a5133',116,68,52,1,c);
  // the long counting table with the great balance scale and a few coins
  R('#4a2e1a',70,96,150,6,c);R('#7a5133',70,96,150,2,c);R('#4a2e1a',74,102,5,30,c);R('#4a2e1a',211,102,5,30,c);
  R('#3f2716',143,50,4,46,c);R('#6b4a2a',144,50,1,46,c);R('#3f2716',137,94,16,3,c);
  R('#b9892f',109,52,72,3,c);R('#e6bd55',109,52,72,1,c);R('#b9892f',143,47,4,6,c);
  R('#6b5a44',113,55,1,24,c);R('#6b5a44',131,55,1,24,c);R('#6b5a44',159,55,1,24,c);R('#6b5a44',177,55,1,24,c);
  R('#b9892f',109,79,28,4,c);R('#e6bd55',109,79,28,1,c);R('#b9892f',155,79,28,4,c);R('#e6bd55',155,79,28,1,c);
  // the strongbox under the window side of the room
  R('#3f2716',228,104,40,28,c);R('#5a3a22',230,106,36,24,c);R('#8a8f93',230,112,36,2,c);R('#8a8f93',230,122,36,2,c);R('#c9a56b',246,115,4,5,c);
  // the door, and the mint's sign above it: a round coin
  R('#3f2716',288,50,30,84,c);R('#5a3a22',291,56,24,78,c);for(var dk=0;dk<4;dk++)R('#4a2e1a',294+dk*6,58,1,74,c);
  R('#c9a56b',309,94,3,3,c);
  R('#3f2716',292,28,22,20,c);R('#d4dade',296,30,14,14,c);R('#9aa3aa',296,42,14,2,c);R('#9aa3aa',300,34,6,6,c);R('#e8ecef',297,31,4,2,c);
},false);}

/* A hilltop near Nandana fort, in the Punjab (4.15): about 1020 al-Biruni measured the Earth from a hill here, first a
   hill's height by two sightings, then the dip of the horizon from its top. The windows picture him there (the scenes
   are imagined). Open sky, the fort's walls on the ridge to the left, the wide plain below, a canvas awning on poles,
   and a wooden sighting stand with a large astrolabe hung from it. No door: an outdoor room (the engine skips it). */
function hill(){return mk(W,H,function(c){
  for(var y=0;y<92;y++)R(y<30?'#8fc0dc':y<60?'#a9d0e4':'#c8e2ec',0,y,W,1,c);
  [[40,18,30],[176,12,40],[262,26,26]].forEach(function(q){R('#eef6fa',q[0],q[1],q[2],4,c);R('#eef6fa',q[0]+5,q[1]-3,q[2]-12,3,c);R('#dbeaf2',q[0]+2,q[1]+4,q[2]-4,1,c);});
  // the plain far below: fields in bands, a river, a haze line at the horizon
  R('#b9cfc0',0,90,W,3,c);for(var py=93;py<118;py++)R(py%6<3?'#a9b98a':'#9fb07e',0,py,W,1,c);
  for(var rx=0;rx<W;rx++){var ry=104+Math.round(3*Math.sin(rx/23));R('#7fb0c8',rx,ry,1,2,c);}
  for(var f=0;f<9;f++)R('#8c9c6a',f*36+8,96+(f%3)*6,18,2,c);
  // the ridge with the fort's walls on the left
  for(var x=0;x<120;x++){var top=70+Math.round(Math.max(0,x-60)/3);R('#9c8461',x,top,1,120-top,c);R('#b39a72',x,top,1,1,c);}
  R('#a08c6e',16,52,58,20,c);R('#8a765a',16,70,58,2,c);for(var cr=0;cr<8;cr++)R('#a08c6e',16+cr*8,48,5,4,c);
  R('#8a765a',38,58,8,14,c);R('#5a4a38',40,62,4,10,c);R('#c0ac8a',16,52,58,1,c);
  // the hilltop ground in the front
  for(var gy=118;gy<H;gy++)R(((gy-118)>>3)%2?'#b49a6c':'#a88f62',0,gy,W,1,c);
  for(var st=0;st<30;st++)R('#8f7752',(st*53)%W,122+(st*17)%54,2,1,c);
  [[20,150],[96,164],[250,170],[300,146]].forEach(function(q){R('#7f8a4e',q[0],q[1],1,4,c);R('#7f8a4e',q[0]+2,q[1]+1,1,3,c);R('#93a05c',q[0]-2,q[1]+1,1,3,c);});
  // the awning on two poles, a mat and a low writing desk under it
  R('#6b4a2a',198,58,3,62,c);R('#6b4a2a',300,58,3,62,c);
  for(var aw=0;aw<12;aw++)R(aw%2?'#e8dcc0':'#c9b48a',196,56+aw,110,1,c);R('#a8916a',196,68,110,1,c);
  R('#9a3a3a',214,116,78,6,c);R('#b85454',214,116,78,1,c);R('#5a3a22',236,104,34,4,c);R('#7a5133',236,104,34,1,c);R('#5a3a22',238,108,3,8,c);R('#5a3a22',265,108,3,8,c);
  R('#f4ecd8',242,101,12,3,c);R('#3a2a1a',258,100,2,4,c);
  // the sighting stand: a wooden post with a crossbar, and the big astrolabe hanging from a ring
  R('#5a3a22',150,40,4,82,c);R('#7a5133',150,40,1,82,c);R('#5a3a22',138,40,28,3,c);R('#5a3a22',142,118,20,4,c);
  R('#b9892f',151,44,2,6,c);
  for(var a=0;a<64;a++){var t=a/64*6.283,ax=152+Math.round(15*Math.cos(t)),ay=66+Math.round(15*Math.sin(t));R('#b9892f',ax,ay,2,2,c);}
  for(var a2=0;a2<48;a2++){var t2=a2/48*6.283,bx=152+Math.round(12*Math.cos(t2)),by2=66+Math.round(12*Math.sin(t2));R(a2%4?'#e6bd55':'#7a5a18',bx,by2,1,1,c);}
  R('#d4a63e',140,65,25,2,c);R('#7a5a18',151,54,2,24,c);R('#e6bd55',151,65,2,2,c);
},false);}

/* A craftsmen's workshop in Baghdad (4.16): Abu'l-Wafa met with the artisans of Baghdad to teach them geometric
   constructions; the windows picture one of those meetings (the scenes are imagined). Plastered brick walls, a big
   tile panel of squares and diamonds, a carved wooden lattice screen, a pointed arch window, a workbench with tiles and
   a straightedge, a dust board on a stand for drawing, and the door on the right as in the print shop and the mint
   (the engine darkens 291,56 -> 24 x 78 when someone comes through). The floor is low in the picture (ROOMPOS.baghdad). */
function baghdad(){return mk(W,H,function(c){
  for(var y=12;y<132;y++)R(y<70?'#d9c3a0':'#cfb791',0,y,W,1,c);
  for(var br=0;br<15;br++){var by=14+br*8,off=(br%2)*10;for(var bx=off;bx<W;bx+=20)R('#c4ab85',bx,by,1,8,c);R('#c4ab85',0,by,W,1,c);}
  R('#5a3a22',0,0,W,12,c);for(var bm=8;bm<W;bm+=36){R('#7a5133',bm,0,22,10,c);R('#3f2716',bm,10,22,2,c);}
  R('#8a6a4a',0,120,W,12,c);R('#a8845a',0,120,W,1,c);
  for(var fy=132;fy<H;fy++)R(((fy-132)>>2)%2?'#b8946a':'#ad8a60',0,fy,W,1,c);
  for(var row=0;row<12;row++){var yy=132+row*4;R('#9a7852',0,yy,W,1,c);for(var sx=(row%2)*16;sx<W;sx+=32)R('#9a7852',sx,yy,1,4,c);}
  // the tile panel: squares and diamonds in blue, white and gold
  R('#3f2716',10,24,74,64,c);R('#f4efe2',12,26,70,60,c);
  for(var ty=0;ty<5;ty++)for(var tx=0;tx<6;tx++){var px=13+tx*11.5,py=27+ty*11.6;R('#2f7f9e',px+2,py+2,8,8,c);R('#f4efe2',px+4,py+4,4,4,c);R('#e6bd55',px+5,py+5,2,2,c);}
  for(var d=0;d<70;d+=2){R('#1f5f7a',12+d,26+Math.round(d*60/70),2,1,c);R('#1f5f7a',12+d,86-Math.round(d*60/70),2,1,c);}
  // the carved lattice screen
  R('#5a3a22',100,30,46,60,c);R('#7a5133',102,32,42,56,c);
  for(var lx=0;lx<6;lx++)for(var ly=0;ly<8;ly++){R('#3f2716',104+lx*7,34+ly*7,5,5,c);R('#c9a56b',105+lx*7,35+ly*7,3,3,c);}
  // the pointed arch window
  R('#3f2716',168,28,40,52,c);for(var wy=0;wy<44;wy++){var aw=wy<12?Math.round(16*Math.sqrt(wy/12)):16;R(wy<20?'#a9cbe0':'#c8e2ec',188-aw,34+wy,aw*2,1,c);}
  R('#5a3a22',164,78,48,4,c);
  // the workbench with tiles, a straightedge and a compass
  R('#5a3a22',70,98,120,6,c);R('#7a5133',70,98,120,2,c);R('#4a2e1a',74,104,5,28,c);R('#4a2e1a',181,104,5,28,c);
  [[80,92],[92,93],[104,92]].forEach(function(q,i){R(['#2f7f9e','#e6bd55','#f4efe2'][i],q[0],q[1],9,6,c);R('#3f2716',q[0],q[1]+6,9,1,c);});
  R('#c9a56b',120,95,40,3,c);R('#8a6a2a',120,97,40,1,c);
  R('#7a7f84',168,88,2,10,c);R('#7a7f84',174,88,2,10,c);R('#9aa3aa',169,86,6,3,c);
  // the dust board on its stand
  R('#4a2e1a',226,64,52,36,c);R('#d9c8a0',229,67,46,30,c);for(var dl=0;dl<30;dl++)R('#a8916a',236+dl,90-Math.round(dl*0.66),1,1,c);R('#a8916a',236,70,1,20,c);R('#a8916a',236,90,30,1,c);
  R('#4a2e1a',232,100,4,32,c);R('#4a2e1a',268,100,4,32,c);
  // the door, and a small tile above it
  R('#3f2716',288,50,30,84,c);R('#5a3a22',291,56,24,78,c);for(var dk=0;dk<4;dk++)R('#4a2e1a',294+dk*6,58,1,74,c);
  R('#c9a56b',309,94,3,3,c);R('#3f2716',295,32,16,16,c);R('#2f7f9e',297,34,12,12,c);R('#f4efe2',300,37,6,6,c);R('#e6bd55',302,39,2,2,c);
},false);}

/* Dürer's workshop in Nuremberg, 1525 (4.17): plastered walls between dark timber beams, a wooden printing press on the
   left, paper nets of solids drying on a line, a window of round bullseye panes, a workbench with a wire box frame and
   a paper box, and the door on the right as in the other rooms (the engine darkens 291,56 -> 24 x 78). */
function nuremberg(){return mk(W,H,function(c){
  for(var y=12;y<132;y++)R(y<70?'#e8dcc0':'#e0d2b2',0,y,W,1,c);
  [0,58,150,222,286].forEach(function(x){R('#4a2e1a',x,12,6,120,c);R('#5f3c22',x+1,12,1,120,c);});
  R('#4a2e1a',0,70,W,5,c);R('#5f3c22',0,70,W,1,c);
  for(var k=0;k<4;k++){R('#4a2e1a',6+k*13,76+k*13,6,6,c);R('#4a2e1a',156+k*15,76+k*13,6,6,c);}
  R('#3f2716',0,0,W,12,c);for(var bm=8;bm<W;bm+=36){R('#5f3c22',bm,0,22,10,c);R('#2e1c10',bm,10,22,2,c);}
  R('#7a5a3a',0,120,W,12,c);R('#9a7650',0,120,W,1,c);
  for(var fy=132;fy<H;fy++)R(((fy-132)>>2)%2?'#a8845a':'#9e7a52',0,fy,W,1,c);
  for(var row=0;row<12;row++){var yy=132+row*4;R('#8a6a44',0,yy,W,1,c);for(var sx=(row%2)*20;sx<W;sx+=40)R('#8a6a44',sx,yy,1,4,c);}
  // the printing press: two posts, the beam, the screw and the bed
  R('#5a3a22',12,30,6,100,c);R('#5a3a22',44,30,6,100,c);R('#6f4a2c',10,26,42,7,c);R('#6f4a2c',10,62,42,5,c);
  R('#8a8f94',28,33,4,30,c);R('#a8b0b6',29,33,1,30,c);R('#5a3a22',18,90,26,6,c);R('#f4ecd8',20,86,22,4,c);R('#4a2e1a',8,96,46,4,c);
  // paper nets drying on a line: a cross of six squares, a row with flaps, a box net
  R('#7a5a3a',64,22,82,1,c);
  [[70,24],[98,24],[124,24]].forEach(function(q,i){var x=q[0],y=q[1];R('#c9a56b',x+5,y-2,2,4,c);
    if(i===0){R('#fbf6e8',x+4,y+2,6,6,c);R('#fbf6e8',x-2,y+8,18,6,c);R('#fbf6e8',x+4,y+14,6,12,c);}
    else if(i===1){R('#fbf6e8',x,y+2,8,24,c);R('#fbf6e8',x+8,y+8,6,6,c);R('#fbf6e8',x-6,y+14,6,6,c);}
    else{R('#fbf6e8',x,y+2,10,6,c);R('#fbf6e8',x,y+8,18,8,c);R('#fbf6e8',x,y+16,10,6,c);}
    R('#b8a888',x-2,y+27,22,1,c);});
  // the window of round bullseye panes
  R('#3f2716',166,26,46,40,c);for(var wy=0;wy<4;wy++)for(var wx=0;wx<5;wx++){R('#a9cbe0',169+wx*9,29+wy*9,7,7,c);R('#d4e8f0',171+wx*9,31+wy*9,3,3,c);}
  R('#5a3a22',162,64,54,4,c);
  // the workbench with a wire box frame and a paper box
  R('#5a3a22',70,98,120,6,c);R('#7a5133',70,98,120,2,c);R('#4a2e1a',74,104,5,28,c);R('#4a2e1a',181,104,5,28,c);
  var wf='#7a7f84';R(wf,84,84,20,1,c);R(wf,84,96,20,1,c);R(wf,84,84,1,12,c);R(wf,103,84,1,12,c);R(wf,90,79,20,1,c);R(wf,109,79,1,12,c);
  for(var d=0;d<6;d++){R(wf,84+d,84-d,1,1,c);R(wf,103+d,84-d,1,1,c);R(wf,103+d,96-d,1,1,c);}
  R('#d98a3a',128,86,22,12,c);R('#f0a85a',128,86,22,2,c);R('#b06a22',150,82,6,16,c);R('#e89a4a',134,82,22,4,c);
  R('#2b2118',166,92,14,6,c);R('#e8dcc0',168,93,10,3,c);
  // the door, and a printer's sign above it
  R('#3f2716',288,50,30,84,c);R('#5a3a22',291,56,24,78,c);for(var dk=0;dk<4;dk++)R('#4a2e1a',294+dk*6,58,1,74,c);
  R('#c9a56b',309,94,3,3,c);R('#3f2716',293,30,20,16,c);R('#f4ecd8',295,32,16,12,c);R('#2b2118',299,35,8,1,c);R('#2b2118',299,38,8,1,c);R('#2b2118',299,41,5,1,c);
},false);}
var ROOMS={};
function room(name){return ROOMS[name]||(ROOMS[name]=({workshop:workshop,garden:garden,court:court,leiden:leiden,press:press,mint:mint,hill:hill,baghdad:baghdad,nuremberg:nuremberg})[name]());}
return {W:W,H:H,R:R,mk:mk,room:room,bench:bench,person:person,portrait:portrait,
  heights:{leo:56,bern:50,salai:44,sim:56,joost:44,bir:56,nasir:44,wafa:56,layla:44,durer:56,hans:44,atlas:41,felix:41,hazel:41,cora:41},names:{leo:'Leonardo',bern:'Bernardo',salai:'Salaì',sim:'Simon Stevin',joost:'Joost',bir:'al-Biruni',nasir:'Nasir',wafa:'Abu\'l-Wafa',layla:'Layla',durer:'Dürer',hans:'Hans',atlas:'Atlas',felix:'Felix',hazel:'Hazel',cora:'Cora'},colors:{leo:'#9e4552',bern:'#2f5d4a',salai:'#2e5480',sim:'#1A6B8E',joost:'#2f6d78',bir:'#2f5a46',nasir:'#a06a1e',wafa:'#2a3f6e',layla:'#a4472e',durer:'#3a2c3e',hans:'#2e5f8a',atlas:'#1F8FB4',felix:'#1E8C5A',hazel:'#B08A0A',cora:'#C2601F'}};
})();
