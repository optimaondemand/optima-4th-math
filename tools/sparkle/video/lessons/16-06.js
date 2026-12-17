var META={pill:'Lesson 4.16.06'};
var OPEN={em:'🔳',h1:'Finish the Figure',h2:'A partner for every square',p:'Lesson 4.16.06 · Completing Symmetrical Figures · with Abu\u2019l-Wafa'};
var CLOSE={em:'🧩',h1:'Your turn',h2:'Shade the partners, then fold to check.',p:'Abu\u2019l-Wafa'};
var G6A=[[1,1],[1,2],[2,2],[3,3],[4,4]];
function G6grid(extra){var o={cols:12,rows:8,cell:44,v:6,cells:g16bCells(G6A,BLUE)};for(var k in extra)o[k]=extra[k];return g16bGrid(o);}
at(0,function(S,b){S.title='Line of Symmetry';setVis(S,G6grid({}),b);chip(S,b,'Line of symmetry','the fold line','','gold');});
at(T('Every shaded square needs a partner'),function(S,b){chip(S,b,'Each shaded square','needs a partner','');});
at(T('The same distance from the line'),function(S,b){var c=g16bCells(G6A,BLUE).concat(g16bCells(g16bMir(G6A,6),GOLD,{out:1}));setVis(S,G6grid({cells:c}),b,1);chip(S,b,'Same distance','on the other side of the line','','gold');});
at(T('If the line goes up and down'),function(S,b){S.title='Up-and-Down Line';clearSide(S);setVis(S,G6grid({band:{t:'row',i:3}}),b);chip(S,b,'Vertical line','stay in the same row','','gold');});
at(T('Count the squares from your square'),function(S,b){setVis(S,G6grid({band:{t:'row',i:3},nums:[{c:3,r:3,n:1},{c:4,r:3,n:2},{c:5,r:3,n:3}]}),b,1);chip(S,b,'Count to the line','1, 2, 3','','gold');});
at(T('then count the same number past the line'),function(S,b){setVis(S,G6grid({band:{t:'row',i:3},nums:[{c:3,r:3,n:1},{c:4,r:3,n:2},{c:5,r:3,n:3},{c:6,r:3,n:1,col:NAVY},{c:7,r:3,n:2,col:NAVY},{c:8,r:3,n:3,col:NAVY}]}),b,1);chip(S,b,'Count past the line','1, 2, 3','','gold');});
at(T('and shade'),function(S,b){var c=g16bCells(G6A,BLUE).concat([{c:8,r:3,col:g16bGreen}]);setVis(S,G6grid({band:{t:'row',i:3},cells:c,nums:[{c:3,r:3,n:3},{c:8,r:3,n:3}]}),b,1);chip(S,b,'Shade','3 squares past the line','','green');});
at(T('If the line goes across'),function(S,b){S.title='Across Line';clearSide(S);
  var A=[[2,1],[3,1],[3,2],[6,2],[5,3]];
  setVis(S,g16bGrid({cols:10,rows:8,cell:44,h:4,band:{t:'col',i:3},cells:g16bCells(A,BLUE)}),b);chip(S,b,'Horizontal line','stay in the same column','','gold');});
at(T('count rows'),function(S,b){var A=[[2,1],[3,1],[3,2],[6,2],[5,3]];
  setVis(S,g16bGrid({cols:10,rows:8,cell:44,h:4,band:{t:'col',i:3},cells:g16bCells(A,BLUE).concat([{c:3,r:6,col:g16bGreen}]),nums:[{c:3,r:1,n:1},{c:3,r:2,n:2},{c:3,r:3,n:3},{c:3,r:4,n:1,col:NAVY},{c:3,r:5,n:2,col:NAVY},{c:3,r:6,n:3,col:'#fff'}]}),b,1);chip(S,b,'Count rows','3 up to the line, 3 past it','','green');});
at(T('If the line is slanted'),function(S,b){S.title='Slanted Line';clearSide(S);
  var A=[[3,0],[4,1],[5,3]],P=A.map(function(q){return [q[1],q[0]];});
  setVis(S,g16bGrid({cols:8,rows:8,cell:44,diag:1,cells:g16bCells(A,BLUE).concat(g16bCells(P,GOLD,{out:1}))}),b);chip(S,b,'Slanted line','fold the paper','','gold');});
at(T('and see where each square lands'),function(S,b){var A=[[3,0],[4,1],[5,3]],P=A.map(function(q){return [q[1],q[0]];});
  setVis(S,g16bGrid({cols:8,rows:8,cell:44,diag:1,cells:g16bCells(A,BLUE).concat(g16bCells(P,g16bGreen))}),b,1);chip(S,b,'Each square lands','on its partner','','green');});
at(T('Careful'),function(S,b){S.title='Count From the Line';clearSide(S);
  setVis(S,g16bGrid({cols:12,rows:6,cell:44,v:3,cells:[{c:1,r:2,col:BLUE}]}),b);chip(S,b,'Careful','count from the line','','rust');});
at(T('not from the edge of the paper'),function(S,b){
  setVis(S,g16bGrid({cols:12,rows:6,cell:44,v:3,cells:[{c:1,r:2,col:BLUE}],nums:[{c:1,r:2,n:1},{c:2,r:2,n:2,col:NAVY}],extra:function(X,Y,ox,oy){return txt(X(0)+10,oy-30,'✗ not from the edge',24,RED,'start')+txt(X(3),oy+6*44+48,'✓ from the line',24,g16bGreen);}}),b,1);chip(S,b,'From the line','not from the paper edge','','gold');});
at(T('The line is not always in the middle'),function(S,b){
  setVis(S,g16bGrid({cols:12,rows:6,cell:44,v:3,cells:[{c:1,r:2,col:BLUE},{c:4,r:2,col:g16bGreen}],nums:[{c:1,r:2,n:2},{c:4,r:2,n:2}],extra:function(X,Y,ox,oy){return seg(X(6),oy-8,X(6),oy+6*44+8,g16bInk,4,'4 8')+txt(X(6),oy-16,'middle',22,g16bInk);}}),b,1);chip(S,b,'Not the middle','the line can sit anywhere','','rust');});
var G6S=[[1,1],[2,1],[5,2],[5,3],[3,4]];
function G6g2(cells,extra){return g16bGrid({cols:12,rows:6,cell:44,v:6,cells:cells,extra:extra});}
at(T('A copy slid across the line'),function(S,b){S.title='A Slid Copy';clearSide(S);
  var slid=G6S.map(function(q){return [q[0]+6,q[1]];});
  setVis(S,G6g2(g16bCells(G6S,BLUE).concat(g16bCells(slid,RED,{op:.85})),function(X,Y,ox,oy){return txt(X(9),oy+6*44+48,'✗ slid copy',26,RED);}),b);chip(S,b,'Slid copy','not a mirror image','','rust');});
at(T('In a mirror image'),function(S,b){S.title='A Mirror Image';clearSide(S);
  setVis(S,G6g2(g16bCells(G6S,BLUE).concat(g16bCells(g16bMir(G6S,6),g16bGreen)),function(X,Y,ox,oy){return txt(X(9),oy+6*44+48,'✓ mirror image',26,g16bGreen);}),b);chip(S,b,'Mirror image','flipped across the line','','green');});
at(T('squares near the line stay near it'),function(S,b){
  var cs=g16bCells(G6S,BLUE).concat(g16bCells(g16bMir(G6S,6),g16bGreen));
  setVis(S,g16bGrid({cols:12,rows:6,cell:44,v:6,cells:cs,boxes:[{c:5,r:2,h:2},{c:6,r:2,h:2}]}),b,1);
  chip(S,b,'Near the line','stay near it','','gold');});
at(T('and squares far away stay far away'),function(S,b){
  var cs=g16bCells(G6S,BLUE).concat(g16bCells(g16bMir(G6S,6),g16bGreen));
  setVis(S,g16bGrid({cols:12,rows:6,cell:44,v:6,cells:cs,boxes:[{c:1,r:1},{c:10,r:1}]}),b,1);
  chip(S,b,'Far away','stay far away','','gold');});
at(T('When you finish'),function(S,b){S.title='Fold to Check';clearSide(S);
  var cs=g16bCells(G6S,BLUE).concat(g16bCells(g16bMir(G6S,6),g16bGreen));
  setVis(S,g16bGrid({cols:12,rows:6,cell:44,v:6,cells:cs,extra:function(X,Y,ox,oy){var cx=X(6),cy=oy+10,e=pol(cx,cy,90,150);return arcp(cx,cy,90,30,150,GOLD,6)+'<polygon points="'+(e[0]-3)+','+(e[1]+16)+' '+(e[0]-13)+','+(e[1]-4)+' '+(e[0]+10)+','+(e[1]-2)+'" fill="'+GOLD+'"/>';}}),b);chip(S,b,'Finished figure','shaded squares on both sides','','gold');});
at(T('fold on the line'),function(S,b){chip(S,b,'Fold','on the line of symmetry','');});
at(T('Every shaded square should land'),function(S,b){
  var L=G6S.map(function(q){return {c:q[0],r:q[1],col:BLUE};}),R=G6S.map(function(q){return {c:q[0],r:q[1],col:GOLD,in:9};});
  setVis(S,g16bGrid({cols:6,rows:6,cell:50,cells:L.concat(R),extra:function(X,Y,ox,oy){return seg(X(6),oy-14,X(6),oy+6*50+14,RED,7)+txt(X(6)+20,oy+6*50+38,'fold edge',22,RED,'start');}}),b);clearSide(S);chip(S,b,'Folded','every square lands on its partner','','green');});
