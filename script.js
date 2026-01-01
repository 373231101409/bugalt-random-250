
let allQ=[], quiz=[], i=0, ans={}, finished=false;
const content=document.getElementById('content');

fetch('questions.json').then(r=>r.json()).then(d=>{allQ=d; newGame();});

function shuffle(a){return a.sort(()=>Math.random()-0.5);}

function newGame(){
 quiz=shuffle([...allQ]).slice(0,40);
 i=0; ans={}; finished=false;
 show();
}

function restart(){
 i=0; ans={}; finished=false;
 show();
}

function show(){
 if(finished){showResult(); return;}
 let q=quiz[i];
 content.innerHTML=`<div class='card'>
 <h3>${i+1}/40</h3>
 <p>${q.question}</p>
 ${q.options.map((o,j)=>`<button onclick='pick(${j})'>${o}</button>`).join('')}
 </div>`;
}

function pick(j){
 let q=quiz[i];
 if(ans[q.id]!==undefined) return;
 ans[q.id]=j;
 let btns=content.querySelectorAll('button');
 btns.forEach((b,k)=>{
  if(k===q.correct)b.classList.add('green');
  else if(k===j)b.classList.add('red');
 });
 setTimeout(()=>{
  i++;
  if(i>=quiz.length) finished=true;
  show();
 },600);
}

function finish(){
 finished=true;
 show();
}

function showResult(){
 let c=0,w=0;
 quiz.forEach(q=>{
  if(ans[q.id]===undefined) return;
  if(ans[q.id]===q.correct)c++; else w++;
 });
 content.innerHTML=`<div class='card'>
 <h2>Результат</h2>
 <p>Правильных: ${c}</p>
 <p>Неправильных: ${w}</p>
 <p>Без ответа: ${40-c-w}</p>
 </div>`;
}
