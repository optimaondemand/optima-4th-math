/* built by tools/sparkle/build_lesson.py from tools/sparkle/lessons/13-07 — edit there, not here */
window.PQ_VIDEO={"lesson": "13.07", "grade": 4, "prefix": "g4math-13-07", "manifestKey": "g4math-13-07", "title": "Money, Decimals, and Fractions", "other": [], "pics": {}, "redo": [], "slots": {"learn": {"label": "Lesson · the main video: money three ways, then add the cart and make change from $10 (produced: Claire + Stevin; Q4, AUDIO PENDING)", "title": "One Amount, Three Names", "length": "about 2 min", "want": true, "produced": true, "where": "Lesson tab, Learn it station, top", "parts": [{"label": "Three names", "tag": "$2.35", "title": "Dollars, cents, fraction", "col": "#1A6B8E", "body": "Ones, tenths, hundredths. Two digits after the point."}, {"label": "The checkout", "tag": "$2.35 + $1.89", "title": "Add, then make change", "col": "#C2415B", "body": "Change from $10.00, checked by counting up."}], "script": "[Stevin] Goedemorgen. In my book I asked for coins split into tenths and hundredths. Your dimes and cents are exactly that.\n\n[ON SCREEN: Three names]\nA tag says $2.35. That is 2 dollars, 3 dimes and 5 pennies.\n\nThere are three ways to name it. With a dollar sign: $2.35. In cents: each dollar is 100 cents, so 200 and 35 more, 235 cents. As a fraction of a dollar: 2 whole dollars and 35 hundredths, 2 and 35 over 100.\n\nMoney always has two digits after the point. The first is dimes, the second is pennies. Fifty cents is $0.50. Seven cents is $0.07, with a 0 for the dimes.\n\n[ON SCREEN: The checkout]\nMia buys a kite for $2.35 and paint for $1.89. Add like any decimals. Line up the points. Pennies first: 5 and 9 make 14. Write 4 and trade ten pennies for a dime.\n\nDimes: 3 and 8 and the 1 make 12. Write 2 and trade ten dimes for a dollar. Dollars: 2 and 1 and the 1 make 4. The total is $4.24.\n\nShe pays with a $10 bill. Write it as $10.00, so the cents have a place to come from. Break the ten into 9 dollars and 10 dimes, then a dime into 10 pennies.\n\nPennies: 10 take 4 is 6. Dimes: 9 take 2 is 7. Dollars: 9 take 4 is 5. Her change is $5.76.\n\nCount up to check, the way a cashier does: $4.24 and 6 cents is $4.30, and 70 cents is $5.00, and $5 more is $10.00. 6 cents, 70 cents and $5: $5.76.\n\n[Stevin] One amount, three names, and change counted up. Your turn: a balloon bundle for 4 dollars and 60 cents."}}};
/* Lesson 4.13.07 · Money, Decimals, and Fractions · the classical-guide layer (Simon Stevin, Plantijn's print shop, Leiden 1585)
   One amount, three names. Centerpieces: the Price Tag Builder (OAOKit.placeTray coin skin, build mode: ready only at the
   target with the fewest coins), then three typed names (money with two digits after the point, cents, whole dollars and
   hundredths); and the Checkout (OAOKit.columnForm: add the cart, then the change column opens). Windows: a merchant's price
   written three ways, Joost's 0.5 for five hundredths, and the close of the unit with the 1792 half disme (about 200 years
   after De Thiende). Q4 (week 25): scripts only. The IP wins: see notes.md. */
var CW_DATA = {
  key:'g4-4-13-07', room:'press',
  place:{t1:'LEIDEN · 1585'},
  windows:{
    /* Warm-Up opener: one price, three names. */
    price:{title:'One Price, Three Names', sub:'The merchant\'s board', play:'Into the print shop',
      alt:'Plantijn\'s print shop. On the counting tray: three whole coins, seven tenths and five hundredths. A price note is pinned beside it.',
      people:['sim'],
      objects:[{id:'tray',kind:'tray',x:112,y:124,w:108,h:24,cell:3,whole:3,t:7,hd:5,name:'the counting tray'},
               {id:'sheet',kind:'note',x:228,y:100,w:22,h:16,name:'the price note'}],
      exploreText:'Click the 2 things that glow gold to look up close.',
      spots:[
        {id:'tray',label:'The counting tray',x:106,y:118,w:120,h:34,zoom:1.5,
         card:'<b class="h">The price, in pieces</b>3 whole coins, 7 tenths, 5 hundredths.',
         lines:['Three wholes, seven tenths, five hundredths.']},
        {id:'sheet',label:'The price note',x:222,y:94,w:34,h:28,zoom:1.6,
         card:'<b class="h">How Stevin wrote it</b><span class="hand">3⓪ 7① 5②</span>A circled 0 after the wholes, a circled 1 after the tenths, a circled 2 after the hundredths. We write 3.75.',
         lines:['My own marks for the places.']}],
      script:[
        {w:'sim',t:'Goedemorgen. A merchant asked me to write a price the new way, in tenths and hundredths of a coin.'},
        {explore:{need:2}},
        {enter:'joost'},
        {w:'joost',t:'The merchant\'s boy says three and seventy-five hundredths. The clerk says three hundred seventy-five hundredths. The buyer says three coins and seventy-five out of a hundred.'},
        {card:'<b class="h">Three ways</b><span class="hand">3 and 75 hundredths<br>375 hundredths<br>3 coins and 75 out of 100</span>'},
        {focus:['tray']},{tags:['tray:name']},
        {w:'sim',t:'Count the tray. Then count it again in hundredths.',wonder:'How many hundredths are in 3 whole coins?'},
        {prompt:'Who wrote the price right?',save:'predict',choice:[
          {id:'all',say:'All three of them.',then:[{w:'sim',t:'Maybe. Count it three ways and see.'}]},
          {id:'one',say:'Only one of them.',then:[{w:'sim',t:'Maybe. Which one, and why not the others?'}]},
          {id:'none',say:'None of them.',then:[{w:'sim',t:'Hmm. Count the tray and check.'}]}]},
        {w:'sim',t:'Mia\'s class has the same question about a price tag.'}],
      end:{task:'The party game costs <b>$3.75</b>. Build it with the fewest coins, then write it three ways.',
        go:{tab:'warmup',sel:'#mk-think',label:'Go to the price tag ↓'}}},

    /* Lesson, before Find and Fix: Joost writes five hundredths as 0.5. */
    note:{title:'Five Tenths or Five Hundredths?', sub:'A place left empty', play:'Back to the press',
      alt:'Joost holds a price note. The counting tray shows no tenths and five hundredths.',
      people:['sim','joost'],
      objects:[{id:'tray',kind:'tray',x:112,y:122,w:108,h:24,cell:3,whole:0,t:0,hd:5,name:'the counting tray'},
               {id:'sheet',kind:'note',x:228,y:100,w:22,h:16,name:'Joost\'s price note'}],
      script:[
        {w:'joost',t:'A twist of paper costs five hundredths. I wrote it nought point five.'},
        {card:'<b class="h">Joost\'s price note</b><span class="hand">5 hundredths = 0.5</span>'},
        {focus:['tray']},{tags:['tray:name']},
        {w:'sim',t:'Look at the tray. How many tenths are there?'},
        {w:'joost',t:'None. So the tenths place needs a nought. Nought point nought five.'},
        {w:'sim',t:'Yes. Nought point five would be five tenths: ten times the price.',wonder:'Five tenths is how many hundredths?'}],
      end:{task:'Leo made the same slip on a price tag. Find it and write the price three ways.',
        go:{tab:'learn',sel:'#mk-fix',label:'Go to Leo\'s price tag ↓'}}},

    /* Show What You Know, at the end: the account closes, and the coins came about 200 years later. */
    wrap:{title:'The Coins Came Later', sub:'Tenths and hundredths you can hold', play:'Back to the press',
      alt:'Stevin and Joost close the merchant\'s account book by the press in the evening.',
      people:['sim','joost'],
      objects:[{id:'tray',kind:'tray',x:112,y:122,w:108,h:24,cell:3,whole:1,t:0,hd:0,name:'the counting tray'}],
      script:[
        {w:'joost',t:'The account is closed, Master. Every sum in tenths and hundredths, and not one fraction to fight with.'},
        {w:'sim',t:'Now if only the coins were split in tens, like the book.'},
        {card:'<b class="h">The coins he asked for</b>Stevin never saw them. Russia made 100 kopecks to a ruble in 1704. The United States made dollars, dismes and cents in 1792. The first was a silver <b>half disme</b>: five hundredths of a dollar, about 200 years after <i>De Thiende</i>.'},
        {w:'joost',t:'A whole country\'s money, split in tens.'},
        {w:'sim',t:'Wholes, tenths, hundredths. You can add them, take them away, and write them three ways. Goed gedaan.'}],
      end:{lead:'📜 The account is closed',task:'You wrote money three ways and made change. Next, the Unit 13 assessment, then Unit 14.',
        go:{tab:'assignment',sel:'#mk-next',label:'See what\'s next ↓'}}}
  },
  guide:{who:'sim',name:'Simon Stevin',role:'Engineer and writer',ride:'gauge',
    hello:'Goedemorgen! Up here if you need me. Today, money three ways.',
    top:'Goedemorgen!',bottom:'Goed gedaan! Well done!',
    decor:[{at:0.45,kind:'halfdisme',say:'A 1792 half disme: five hundredths of a dollar. The coins I asked for, about 200 years later.'}],
    tabs:{
      warmup:{say:'Warm up with cents and dollars.',
        ask:[{q:'Why cents?',a:'A cent is one hundredth of a dollar. Counting cents is counting hundredths.'}]},
      learn:{say:'One station at a time. Use the bar at the top to see where you are.',
        ask:[{q:'What are the three stations?',a:'Learn it, Practice together, and On your own. Finish one, then press Next station.'}]},
      assignment:{say:'Now you show what you know. Dollars first, then cents.',
        ask:[{q:'How do I check change?',a:'Count up from the total to the bill you paid with.'}]}},
    spots:[
      {sel:'.fluency-box',say:'Cents and dollars, to warm up.',
        ask:[{q:'How many cents in $2.50?',a:'250. Two dollars is 200 cents, and 50 more.'}]},
      {sel:'#mk-mental',say:'Count up in cents to the next dollar.',
        ask:[{q:'Why count up?',a:'It is how a cashier hands back change.'}]},
      {sel:'.mk-board-mount',say:'These are today\'s shopping jobs.',
        ask:[{q:'Do I do the jobs in order?',a:'Yes, please. Each one gets you ready for the next.'}]},
      {sel:'#mk-think',say:'Build the price, then name it three ways.',
        ask:[{q:'What does "fewest coins" mean?',a:'No ten of one kind. Ten pennies should be a dime, and ten dimes a dollar.'},
             {q:'How many cents in 3 dollars?',a:'300. Each dollar is 100 cents.'}]},
      {sel:'#mk-ways',say:'Four friends, four ways. Which is like yours?',
        ask:[{q:'Which way is right?',a:'All of them. Pick the one that makes the most sense to you, and say why.'}]},
      {sel:'#mk-guided',say:'Your turn. Build it, then name it.',
        ask:[{q:'Why two digits after the point?',a:'The first is dimes and the second is pennies. Money always shows both.'}]},
      {sel:'#mk-key',say:'These are my rules for money.',
        ask:[{q:'Why is 3 cents not 3 tenths?',a:'3 tenths of a dollar is 3 dimes: 30 cents. 3 cents is 3 hundredths.'}]},
      {sel:'#mk-worked',say:'Read this one slowly. Add, then subtract.',
        ask:[{q:'Why write $10 as $10.00?',a:'So the cents have a place to come from when you break the dollars.'}]},
      {sel:'#mk-checkout',say:'Add the cart, then make change.',
        ask:[{q:'Where do I start?',a:'With the pennies, the hundredths. Then dimes, then dollars.'}]},
      {sel:'#mk-fix',say:'Leo left a place empty. Can you find it?',
        ask:[{q:'What did he do wrong?',a:'7 cents is 7 hundredths. With no dimes, the tenths digit is 0: $4.07.'}]},
      {sel:'#mk-onepic',say:'The whole lesson in one picture.',
        ask:[{q:'How do I say the big idea?',a:'One amount, three names. Add and subtract money like any decimals.'}]},
      {sel:'#mk-prove',say:'Prove it! 50 cents or 5 cents?',
        ask:[{q:'What makes a good proof?',a:'Build it on the mat, count the cents, and say what the 5 stands for.'}]}
    ]}
};

var PQ_LESSON=(function(){
var api;
function setJob(id,src){api.setJob(id,src);}
function sub(m,cls){var d=document.createElement('div');d.className=cls||'';m.appendChild(d);return d;}
function head(m,text){var h=document.createElement('h5');h.className='cw-round';h.innerHTML=text;m.appendChild(h);return h;}
function done(k){var A=OAOKit._ls(k,{});return !!(A&&A.done);}
function frac(n,d){return '<span class="frac"><span class="num">'+n+'</span><span class="den">'+d+'</span></span>';}
/* the Price Tag Builder: build the target with the fewest coins, then three names (the fraction as whole dollars + hundredths) */
function builder(m,key,tg,names,onDone){
  var s1=sub(m),s2=sub(m);
  head(s1,'Step 1 · Build the price with the fewest coins');
  var amt=tg.w*100+tg.t*10+tg.h,dec=tg.w+'.'+tg.t+tg.h;
  OAOKit.placeTray(sub(s1,'u13-tray'),{key:key+'-tray',mode:'build',skin:'coins',hundredths:true,start:{},target:tg,
    todo:names.todo,readySay:'That is the price, with the fewest coins. Now write it three ways.',onReady:show});
  var shown=false;
  function show(){if(shown)return;shown=true;
    head(s2,'Step 2 · Write it three ways');
    OAOKit.asks(sub(s2),key,[
      {q:'As a decimal: $',a:dec,money:true,m:names.mDec||[],hint:'Dollars, then the point, then dimes and pennies.'},
      {q:'In cents:',a:String(amt),u:'¢',m:names.mCents||[],hint:'Each dollar is 100 cents. Add the cents.'},
      {q:'As a fraction of a dollar: how many whole dollars?',a:String(tg.w),hint:'Count the dollar coins.'},
      {q:'…and how many hundredths of a dollar?',a:String(tg.t*10+tg.h),u:'hundredths',m:names.mHund||[],hint:'Each dime is 10 hundredths, each penny 1.'}],
      function(){var p=sub(s2,'ok-msg good');p.innerHTML='✓ $'+dec+' = '+amt+'¢ = '+(tg.w?tg.w+' ':'')+frac(tg.t*10+tg.h,100)+' '+(tg.w===1?'dollar':'dollars');onDone&&onDone();});}
}

/* Warm-Up · Mental Math: count up in cents to the next dollar */
function modelMental(m){
  OAOKit.mentalMath(m,{key:'g4-4-13-07-mm',name:'Up to the Dollar',
    how:'Count up in cents to the next whole dollar. 100 cents make a dollar.',
    example:{q:'340 + ? = 400',steps:['340 and 60 make 400.','60 cents more.']},
    problems:[{q:'82 + ? = 100',a:18,hint:'82 and 8 make 90; 90 and 10 make 100.'},
              {q:'270 + ? = 300',a:30,hint:'270 and 30 make 300.'},
              {q:'425 + ? = 500',a:75,hint:'425 and 5 make 430; 430 and 70 make 500.'}]});
}
/* Warm-Up · Think: $3.75 three ways */
function modelThink(m){
  builder(m,'g4-4-13-07-think',{w:3,t:7,h:5},{todo:'<b>The party game: $3.75.</b> Add dollars, dimes and pennies until the mat shows the price with the fewest coins.',
    mCents:[{v:'75',text:'Don\'t forget the 3 dollars: 300 cents, and 75 more.'}]},function(){setJob('j1',m);});
  if(done('g4-4-13-07-think'))setJob('j1',m);
  var same=sub(m,'cw-same36');same.hidden=true;
  var PRED={all:'Before you built it, you thought all three were right. You were right!',
            one:'Before you built it, you thought only one of them was right.',
            none:'Before you built it, you thought none of them was right.'};
  same.innerHTML='<div class="cw-predict" hidden><canvas width="32" height="32" aria-hidden="true"></canvas><p></p></div>'
    +'<div class="cw-same-h">🔁 One amount, three names</div>'
    +'<p style="text-align:center;font-weight:800;">Leo: 3 dollars 75 cents &nbsp;·&nbsp; Ana: 375 cents &nbsp;·&nbsp; Mia: 3 '+frac(75,100)+' dollars</p>'
    +'<p class="cw-same-q"><b>Think:</b> Which name would a cashier use? Which would a fraction fan use?</p>';
  function predict(){var pr=OAOKit._ls('g4-4-13-07-predict',null),box=same.querySelector('.cw-predict');
    if(!pr||!PRED[pr.id])return;
    box.querySelector('p').innerHTML='<b>Simon Stevin:</b> '+PRED[pr.id]+' Leo, Ana and Mia all named the same amount. What do you think now?';
    box.hidden=false;var pc=box.querySelector('canvas');if(pc&&window.CWART)CWART.portrait(pc,'sim',true);}
  (function wait(){if(done('g4-4-13-07-think')){same.hidden=false;predict();return;}setTimeout(wait,700);})();
}
/* Lesson · Your Turn: $4.60 */
function modelGuided(m){
  builder(m,'g4-4-13-07-guided',{w:4,t:6,h:0},{todo:'<b>Your turn.</b> The balloon bundle costs 4 dollars and 60 cents. Build it with the fewest coins.',
    mDec:[{v:'4.06',text:'4.06 is 4 dollars and 6 pennies. The bundle has 6 dimes.'}],
    mCents:[{v:'46',text:'4 dollars is 400 cents, and 60 more.'}],
    mHund:[{v:'6',text:'6 dimes is 60 hundredths of a dollar.'}]});
}
/* Lesson · Job 2: the Checkout: $0.75 + $3.40, then change from $5.00 */
function modelCheckout(m){
  var a=sub(m),b=sub(m);
  head(a,'Step 1 · The total: $0.75 + $3.40');
  OAOKit.columnForm(sub(a,'u13-col'),{key:'g4-4-13-07-co-add',a:'0.75',b:'3.40',op:'+',okSay:'Total: $4.15.',
    mistakes:[{v:'3.15',text:'7 dimes and 4 dimes make 11 dimes: trade 10 dimes for a dollar.'}],onDone:change});
  var made=false;
  function change(){if(made)return;made=true;
    head(b,'Step 2 · The change: $5.00 − $4.15');
    OAOKit.columnForm(sub(b,'u13-col'),{key:'g4-4-13-07-co-sub',a:'5.00',b:'4.15',op:'-',okSay:'Change: $0.85. Count up: $4.15 + $0.85 = $5.00.',
      mistakes:[{v:'0.95',text:'After you broke a dime into pennies, 9 dimes were left: 9 − 1 = 8.'},{v:'1.15',text:'Hundredths first: 0 − 5 needs a break.'}],
      onDone:function(){setJob('j2',m);}});}
}
/* Lesson · Job 3: Leo wrote 4 dollars 7 cents as $4.7 and 4 7/10. */
function modelFix(m){
  var c=document.createElement('div');c.className='ts-claim';c.style.cssText='background:#FFF0E6;border:2px solid #F5C8A0;border-radius:10px;padding:10px 12px;margin:6px 0;font-weight:800;color:#7a4a1a';
  c.innerHTML='📋 Leo\'s tag: "$4.7" and "4 '+frac(7,10)+' dollars"';m.appendChild(c);
  builder(m,'g4-4-13-07-fix',{w:4,t:0,h:7},{todo:'The streamers cost 4 dollars and 7 cents. Build the price with the fewest coins.',
    mDec:[{v:'4.7',text:'That is Leo\'s tag: 4 dollars and 7 dimes. There are no dimes here, so the tenths digit is 0.'},{v:'4.70',text:'4.70 is 4 dollars and 7 dimes. There are no dimes here.'}],
    mCents:[{v:'47',text:'4 dollars is 400 cents, and 7 more.'},{v:'470',text:'That is 4 dollars and 70 cents. The streamers cost 7 cents more than 4 dollars.'}],
    mHund:[{v:'70',text:'7 pennies is 7 hundredths, not 70.'}]},function(){setJob('j3',m);});
}
/* Show What You Know · Prove It: $0.50 is 50 cents (Jo says 5) */
function modelProve(m){
  builder(m,'g4-4-13-07-prove',{w:0,t:5,h:0},{todo:'Build $0.50 with the fewest coins.',
    mCents:[{v:'5',text:'That is Jo\'s answer. Count the coins on the mat: 5 dimes.'}],
    mHund:[{v:'5',text:'5 dimes is 50 hundredths of a dollar.'}]});
}
/* Show What You Know · the optional bonus: a quarter and a nickel, in simplest form */
function modelBonus(m){
  var wrap=sub(m,'key-concept pq-bonus');
  wrap.innerHTML='<div class="key-concept-label">⭐ Bonus (optional): quarters and nickels</div>'
    +'<p>A quarter is 25 cents: '+frac(25,100)+' of a dollar. A nickel is 5 cents.</p>';
  OAOKit.asks(sub(wrap),'g4-4-13-07-bonus',[
    {q:'A quarter as a decimal: $',a:'0.25',money:true,hint:'25 hundredths: 2 dimes\' worth and 5 pennies.'},
    {q:'How many quarters make a dollar?',a:'4',hint:'25, 50, 75, 100.'},
    {q:'How many nickels make a dollar?',a:'20',hint:'Two nickels make a dime, and 10 dimes make a dollar.'}]);
}
function bind(f){return function(m,a){api=a;return f(m);};}
return {
  id:'4.13.07', key:'g4-4-13-07', title:'Money, Decimals, and Fractions', unit:13, level:'One Amount, Three Names', standard:'MA.4.M.2.2', boss:null,
  problem:{title:'The Party Shopping',text:'Each job builds a price, names it three ways, or makes change. Money always has two digits after the point. Each job below uses today\'s math.',jobWord:'Shopping job',jobsTitle:'Shopping jobs'},
  jobs:[
    {id:'j1',t:'Read the party game tag three ways',w:'Warm-Up · Who Read the Tag Right?',go:'#mk-think',tab:'warmup',coins:0},
    {id:'j2',t:'Ring up the checkout and make change',w:'Lesson · The Checkout',go:'#mk-checkout',tab:'learn',coins:0},
    {id:'j3',t:'Fix Leo\'s price tag',w:'Lesson · Leo\'s Price Tag',go:'#mk-fix',tab:'learn',coins:0}],
  hints:[
    {sel:'#mk-think .cw-round',i:0,inside:false,rungs:['Add 3 dollars, 7 dimes and 5 pennies.',
      'Then: $3.75. In cents: 300 + 75. As a fraction: 3 whole dollars and 75 hundredths.',
      'With other numbers: $5.19 = 519 cents = 5 and 19 hundredths dollars.']},
    {sel:'#mk-guided .cw-round',i:0,inside:false,rungs:['Add 4 dollars and 6 dimes. No pennies.',
      'The pennies place still gets a digit: 0.',
      'With other numbers: $3.80 = 380 cents = 3 and 80 hundredths dollars.']},
    {sel:'#mk-checkout .cw-round',i:0,inside:false,rungs:['Pennies first: 5 + 0. Then dimes: 7 + 4 = 11, trade 10 dimes for a dollar.',
      'Change: write $5 as $5.00. Break a dollar, then a dime.',
      'With other numbers: $0.55 + $1.20 = $1.75, and $5.00 − $1.75 = $3.25.']},
    {sel:'#mk-fix .ts-claim',i:0,inside:false,rungs:['How many dimes are in 4 dollars and 7 cents?',
      'No dimes, so the tenths digit is 0. 7 cents is 7 hundredths.',
      '$4.7 would be 4 dollars and 7 dimes: 70 cents.']},
    {sel:'#tab-assignment .q-block',i:0,inside:true,rungs:['How many whole dollars? How many cents?',
      '6 cents is 6 hundredths of a dollar, not 6 tenths.',
      'With other numbers: $3.04 is 3 and 4 hundredths dollars.']},
    {sel:'#tab-assignment .q-block',i:1,inside:true,rungs:['Add first: line up the points.',
      'Then write $5 as $5.00 and subtract the total.',
      'With other numbers: $2.25 + $0.80 = $3.05, and $5.00 − $3.05 = $1.95.']}],
  writing:{
    'journal-notice':{min:6,chips:[{label:'I notice',words:['notice','see','3.75','375','75','three','same','dollars','cents','leo','ana','mia']},
                                   {label:'I wonder',words:['wonder','how','why','which','if','what','right','who']}]},
    'journal-compare':{min:8,chips:[{label:'a Crew member\'s way',words:['atlas','felix','hazel','cora','coins','hundredths','two digits','count up']},
                                    {label:'why it is like yours',words:['because','like','same','i did','i also','me too','my way','mine']}]},
    'journal-fix':{min:10,chips:[{label:'the mistake',words:['4.7','7 tenths','tenths','dimes','70','empty','left out','forgot']},
                                 {label:'the fix',words:['4.07','407','hundredths','zero','0','7 cents']}]},
    'journal-big':{min:12,chips:[{label:'three names',words:['three','cents','fraction','hundredths','dollar sign','$']},
                                 {label:'two digits after the point',words:['two digits','two places','0.50','point','dimes','pennies']},
                                 {label:'an example of your own',words:['$','¢','cents','=']}]},
    'journal-prove':{min:12,chips:[{label:'the coins',words:['5 dimes','five dimes','dimes','tenths','mat']},
                                   {label:'the answer',words:['50','fifty','half']},
                                   {label:'why Jo is wrong',words:['5 cents','five cents','tenths','not pennies','0','zero']}]}},
  bigIdea:'Money is a decimal. Dollars are ones, dimes are tenths and cents are hundredths, so one amount has three names: $3.75 = 375 cents = 3 and 75 hundredths dollars. Money always has two digits after the point. Add and subtract money the same way you add and subtract any decimals: line up the points, start with the pennies, regroup when you need to, and check change by counting up.',
  words:[{w:'cent',d:'one hundredth of a dollar; a penny is 1 cent, and 100 cents make 1 dollar'},
         {w:'fraction of a dollar',d:'cents written over 100: 75 cents is 75 hundredths of a dollar'},
         {w:'dollar sign',d:'the $ in front of a money amount; $3.75 means 3 dollars and 75 cents'}],
  intendedWrong:['$4.7'],
  models:{mental:bind(modelMental),think:bind(modelThink),guided:bind(modelGuided),checkout:bind(modelCheckout),
          fix:bind(modelFix),prove:bind(modelProve),bonus:bind(modelBonus)}
};
})();
window.CW_ONDONE=function(){};

CW_DATA.voice={"dir": "assets/audio/lessons/13-07/", "clips": {"e7e14ba3": "sim-e7e14ba3.mp3?v=dab754c4", "cea6036b": "sim-cea6036b.mp3?v=46261add", "58467cba": "sim-58467cba.mp3?v=0a05e8eb", "a0014990": "sim-a0014990.mp3?v=f4c8dd7b", "e8b66dcd": "sim-e8b66dcd.mp3?v=d60e710a", "c42e8129": "sim-c42e8129.mp3?v=1a27c656", "d55b5d3b": "sim-d55b5d3b.mp3?v=7d8ad376", "57f311b3": "sim-57f311b3.mp3?v=75996395", "3abb251b": "sim-3abb251b.mp3?v=2108542b", "c34427a3": "sim-c34427a3.mp3?v=0a1e993f", "bf75531a": "sim-bf75531a.mp3?v=1dad8cee", "fd013196": "sim-fd013196.mp3?v=7ae18bc9", "526c686c": "joost-526c686c.mp3?v=37b588d2", "8231ccf8": "joost-8231ccf8.mp3?v=7887aed6", "7f26aa6f": "joost-7f26aa6f.mp3?v=6e9db141", "a977effc": "joost-a977effc.mp3?v=28115ac8", "e4392235": "joost-e4392235.mp3?v=76fdfe48"}};
