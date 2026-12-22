'use strict';
// Original diagrams and synthetic values for trying out a palette.
function example(a){
 const dark='#314842',col=i=>a.pal[i%a.pal.length], seed=Number(a.no);
 let state=seed+35,random=()=>((state=Math.imul(1664525,state)+1013904223>>>0)/4294967296);
 let out='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 180" role="img" aria-label="原创配色演示"><rect width="360" height="180" fill="white"/>';
 const rect=(x,y,w,h,c,r=0,stroke='none',opacity=1)=>out+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'" stroke="'+stroke+'" fill-opacity="'+opacity+'"/>';
 const path=(d,c=dark,w=1,fill='none')=>out+='<path d="'+d+'" fill="'+fill+'" stroke="'+c+'" stroke-linecap="round" stroke-linejoin="round" stroke-width="'+w+'"/>';
 const dot=(x,y,r,c,o=1)=>out+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" opacity="'+o+'"/>';
 const text=(x,y,t)=>out+='<text x="'+x+'" y="'+y+'" font-size="10" font-family="monospace" fill="'+dark+'" text-anchor="middle">'+t+'</text>';
 function block(x,y,w,h,i,t){rect(x,y,w,h,col(i),4,dark,.32);rect(x+3,y+3,4,h-6,col(i),2);text(x+w/2+2,y+h/2+3,t)}
 const grid=()=>{for(let j=0;j<5;j++){path('M28 '+(19+j*34)+'H338','#e0e6e6');text(14,23+j*34,100-25*j)}
 path('M28 18V155H338');for(let j=0;j<6;j++)text(28+j*62,170,j*2)};
 switch(a.type){
 case 1:{
 block(12,62,68,56,0,'Input');block(278,62,70,56,2,'Output');
 path('M80 90H100V32V148M278 90H259V32V148');
 let n=seed%2+3;
 for(let i=0;i<n;i++){let y=32+i*116/(n-1);path('M100 '+y+'h25m110 0h24');block(125,y-14,110,28,i+1,'Unit 0'+(i+1));dot(100,y,2,dark);dot(259,y,2,dark)}break}
 case 2:{
 path('M60 43V76M102 90H140M180 113V124M222 138H293V104M220 90H251M180 67V43M222 29H251M293 76V43M176 47l4 -4 4 4M289 47l4 -4 4 4M135 86l5 4 -5 4M176 120l4 4 4 -4M246 86l5 4 -5 4');
 block(18,15,84,28,0,'Source');block(138,15,84,28,1,'Update');block(251,15,84,28,2,'Output');block(18,76,84,28,1,'Encode');block(138,124,84,28,3,'Compute');block(251,76,84,28,0,'Decode');
 path('M140 90L180 67 220 90 180 113Z',dark,1,'#f4f7f6');text(180,93,'Test');break}
 case 3:{
 grid();for(let i=0;i<Math.min(4,a.pal.length);i++){let d='',phase=random()*3;
 for(let k=0;k<=60;k++){let x=28+k*5.15,y=144-(103-i*17)*(1-Math.exp(-k/(10+6*i)))+10*Math.sin(k/7+phase+i)+4*Math.sin(k/3+phase);d+=(k?'L':'M')+x+' '+y;if(k%10===0)dot(x,y,3,col(i))}path(d,col(i),2.6)}break}
 case 4:{
 grid();let n=Math.min(4,a.pal.length);
 for(let i=0;i<6;i++)for(let j=0;j<n;j++){let h=18+random()*105;rect(34+i*51+j*39/n,155-h,37/n,h,col(j),1)}break}
 case 5:{
 grid();for(let i=0;i<4;i++){let x=77+i*63,y=123-i*24;for(let j=0;j<39;j++)dot(x+(random()+random()-1)*50,y+(random()+random()-1)*35,2+random()*2,col(i),.72)}break}
 case 6:{
 grid();for(let i=0;i<3;i++){let s=16+random()*18,m=95+80*i,d='M28 155';for(let j=0;j<310;j+=3)d+='L'+(28+j)+' '+(155-123*Math.exp(-.5*((28+j-m)/s)**2));out+='<g fill-opacity=".32">';path(d+'L337 155Z',col(i),2,col(i));out+='</g>'}break}
 case 7:{
 for(let i=0;i<23;i++)for(let j=0;j<11;j++){let z=Math.sin(i*.4+seed)+Math.cos(j*.6)+random()*.5;rect(19+14*i,13+14*j,13,13,col(Math.floor((z+2)*a.pal.length/4.51)),1,'none',.6+random()*.4)}break}
 case 8:{
 for(let i=0;i<4;i++){let y=38+38*i;text(23,y-6,['CLK','IN','EN','OUT'][i]);path('M45 '+y+'H338','#e1e8e5');let d='M45 '+y;
 for(let k=0;k<16;k++){if(i===0?k%2===0:random()>.55)d+='v-21h18v21';else d+='h18'}path(d,col(i),2.4)}break}
 case 9:{
 for(let i=0;i<2;i++){let y=46+i*86;path('M30 '+y+'h40m-40 14h40M110 '+(y+7)+'H154V90H215',dark,1.7);path('M70 '+(y-12)+'h24a19 19 0 0 1 0 38H70Z',dark,1.3,col(i));dot(154,y+7,3,dark)}
 path('M154 90H250M288 90H334',dark,1.7);path('M210 62L257 90 210 118Z',dark,1.2,col(2));dot(263,90,5,dark);path('M263 90H296',dark,1.7);break}
 case 10:{
 for(let j=3;j>=0;j--){let y=14+29*j;path('M43 '+(y+28)+'l81 -28h188l-81 28Z',dark,1,col(j));path('M43 '+(y+28)+'h188l81 -28v13l-81 28H43Z',dark,1,col(j));path('M43 '+(y+28)+'h188v13H43Z',dark,.5,'#ffffff66')}
 for(let j=0;j<7;j++)path('M'+(63+24*j)+' 38l55 -20','#fff',4);break}
 case 11:{
 rect(65,8,230,164,dark,4);for(let i=0;i<3;i++)for(let j=0;j<2;j++){let x=71+73*i,y=14+79*j;rect(x,y,71,76,col(i+j),1);for(let k=0;k<6;k++)rect(x+4+k*10.7,y+4,9,24,dark,1,'none',.65);rect(x+4,y+32,42,40,dark,1);for(let k=0;k<5;k++)rect(x+49,y+32+8*k,18,6,'white',0,'none',.6)}break}
 case 12:{
 let nodes=[[1,4],[2,5],[3,3],[4,2]].map(([i,n])=>Array.from({length:n},(_,k)=>[i*82-24,90+(k-(n-1)/2)*33]));
 nodes.slice(1).forEach((g,j)=>g.forEach(([x,y])=>nodes[j].forEach(([s,t])=>path('M'+s+' '+t+'L'+x+' '+y,'#a6b5b6'))));nodes.forEach((g,j)=>g.forEach(([x,y])=>{dot(x,y,10,dark);dot(x,y,9,col(j))}));break}
 default:{
 for(let i=0;i<4;i++){let x=19+i%2*170,y=14+Math.floor(i/2)*85;path('M'+x+' '+y+'v64h146');for(let j=0;j<9;j++){let h=random()*48+8;rect(x+7+j*15,y+64-h,12,h,col(i+j),1)}path('M'+x+' '+(y+47)+'l30 -17 30 4 30 -24 30 7 25 -12',dark,2)}}
 }
 return out+'</svg>';
}
