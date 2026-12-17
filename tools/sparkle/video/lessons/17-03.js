var META={pill:'Lesson 4.17.03'};
var OPEN={em:'🥤',h1:'Straws and Edges',h2:'Total edge length of a cuboid',p:'Lesson 4.17.03 · Edge Length of a Cuboid · with Albrecht Dürer'};
var CLOSE={em:'📏',h1:'Your turn',h2:'Add up the straws.',p:'Albrecht Dürer'};
var FB={x:230,y:130,w:240,h:140,dx:100,dy:70};
function f3(o){var k,r={};for(k in FB)r[k]=FB[k];for(k in o)r[k]=o[k];return g17box(r);}
at(0,function(S,b){S.title='12 Edges';setVis(S,f3({}),b);chip(S,b,'A box has','12 edges','','gold');});
at(T('three groups'),function(S,b){setVis(S,f3({eg:{len:G17LEN,wid:G17WID,hei:G17HEI}}),b,1);chip(S,b,'3 groups','of 4 edges each','');});
at(T('along the length'),function(S,b){clearSide(S);setVis(S,f3({eg:{len:G17LEN},glab:1}),b,1);chip(S,b,'Along the length','4 edges','');});
at(T('across the width'),function(S,b){setVis(S,f3({eg:{len:G17LEN,wid:G17WID},glab:1}),b,1);chip(S,b,'Across the width','4 edges','rust');});
at(T('up the height'),function(S,b){setVis(S,f3({eg:{len:G17LEN,wid:G17WID,hei:G17HEI},glab:1}),b,1);chip(S,b,'Up the height','4 edges','green');});
at(T('A frame needs'),function(S,b){S.title='A Straw Frame';clearSide(S);setVis(S,f3({eg:{len:G17LEN,wid:G17WID,hei:G17HEI}}),b,1);chip(S,b,'Frame','a straw on every edge','','gold');});
at(T('each length'),function(S,b){chip(S,b,'Straws','4 of each length','');});
at(T('Add the groups'),function(S,b){S.title='Total Edge Length';clearSide(S);setVis(S,f3({eg:{len:G17LEN,wid:G17WID,hei:G17HEI}}),b,1);chip(S,b,'Add the groups','','','gold');});
at(T('4 times',1),function(S,b){setVis(S,f3({eg:{len:G17LEN,wid:G17WID,hei:G17HEI},extra:g17eqline(1)}),b,1);});
at(T('4 times',2),function(S,b){setVis(S,f3({eg:{len:G17LEN,wid:G17WID,hei:G17HEI},extra:g17eqline(2)}),b,1);});
at(T('4 times',3),function(S,b){setVis(S,f3({eg:{len:G17LEN,wid:G17WID,hei:G17HEI},extra:g17eqline(3)}),b,1);});
at(T('That is the total'),function(S,b){clearSide(S);chip(S,b,'Total edge length','4 × length + 4 × width + 4 × height','','green');});
