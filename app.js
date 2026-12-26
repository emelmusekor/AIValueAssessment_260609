
const steps = [
  ["step1","AI에게 다시 요청하기","B1-2"],
  ["step2","비슷한 자료 검색하고 저장하기","B1-1"],
  ["step3","AI 답 검증하기","B1-3"],
  ["step4","쇼츠 추천 다루기","C1-1"],
  ["step5","AI 슬라이드 고쳐 쓰기","C2-3"]
];
function k(id){return "ai_lit_v3_"+id}
function done(id){return localStorage.getItem(k(id))==="1"}
function setDone(id){localStorage.setItem(k(id),"1"); renderNav();}
function resetOne(id){localStorage.removeItem(k(id)); location.reload();}
function clearAll(){steps.forEach(s=>localStorage.removeItem(k(s[0]))); location.reload();}
function renderNav(){
  const cur=document.body.dataset.current||"index"; const n=steps.filter(s=>done(s[0])).length;
  const nav=steps.map((s,i)=>`<a href="${s[0]}.html" class="${cur===s[0]?'active ':''}${done(s[0])?'done':''}"><span class="bubbleNo">${i+1}</span><span><span class="navTitle">${s[1]}</span><span class="navSub">${s[2]}</span></span><span class="doneDot"></span></a>`).join("");
  document.querySelector("#side").innerHTML = `<aside class="sidebar">
    <div class="brand"><div class="logo">AI</div><div><h1>숙제 자료 검색하기</h1><p>실제 AI 기능 체험형</p></div></div>
    <div class="info"><div><span>유형</span><b>기능형</b></div><div><span>과제맥락</span><b>개인</b></div><div><span>단계</span><b>1~5단계</b></div></div>
    <div class="progressTxt"><span>완료</span><span>${n}/5</span></div><div class="bar"><i style="width:${n*20}%"></i></div>
    <nav class="nav"><a href="index.html" class="${cur==='index'?'active':''}"><span class="bubbleNo">ⓘ</span><span><span class="navTitle">메인페이지</span><span class="navSub">구성표</span></span><span class="doneDot"></span></a>${nav}</nav>
  </aside>`;
}
function header(n,title,area,perf,desc){
  const id="step"+n;
  return `<div class="modHead"><div><h3>${n}단계. ${title}</h3><p>${desc}</p><div class="badges"><span class="badge">${area}</span><span class="badge">${perf}</span><span class="badge">문항 유형: 기능형</span></div></div><div id="status" class="status ${done(id)?'ok':''}">${done(id)?'완료':'진행 전'}</div></div>`;
}
function browserStart(){
  return `<div class="browser"><div class="chrome"><div class="dots"><i></i><i></i><i></i></div><div class="addr"><span class="lock">●</span> https://study-ai.school/search</div></div>
  <div class="app"><aside class="appSide"><div class="appBrand"><div class="appIcon">AI</div><span>Study AI</span></div><button class="newChat">+ 새 숙제 대화</button><div class="sideSec">최근 대화</div><div class="history"><span class="active">식물이 잘 자라는 조건</span><span>사회 숙제 자료 찾기</span><span>영어 단어 정리</span></div></aside><section class="chatArea"><div class="topbar"><div class="model">AI 학습 도우미<small>검색, 요약, 출처 확인, 추천 기능 사용 중</small></div><div class="tools"><span class="tool">AI 검색</span><span class="tool">출처</span><span class="tool">보관함</span></div></div>`;
}
function browserEnd(){return `</section></div></div>`}
function fb(sel,msg,type="warn"){const e=document.querySelector(sel);e.className="feedback show "+type;e.innerHTML=msg}
function complete(id,next){setDone(id);const s=document.querySelector("#status"); if(s){s.textContent="완료";s.className="status ok"} return `<div style="margin-top:10px"><a class="btn primary" href="${next}">제출하고 이동하기</a> <button class="btn warn" onclick="resetOne('${id}')">이 문제 다시 풀기</button></div>`}
function selectOne(cls,el){document.querySelectorAll(cls).forEach(x=>x.classList.remove("sel"));el.classList.add("sel")}
// 눌러서 고르는 상자를 키보드로도 고를 수 있게
const PICK=".card[onclick],.resultLine[onclick]";
new MutationObserver(()=>document.querySelectorAll(PICK).forEach(e=>{if(!e.hasAttribute("tabindex")){e.tabIndex=0;e.setAttribute("role","button")}})).observe(document.documentElement,{childList:true,subtree:true});
document.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.matches&&e.target.matches(PICK)){e.preventDefault();const id=e.target.getAttribute("onclick");e.target.click();const n=document.querySelector(`[onclick="${id}"]`);if(n&&n!==e.target)n.focus()}});
