const rooms = [
  {id:"cookout",name:"The Cookout",emoji:"🔥",count:32,desc:"Everybody got something to say.",glow:"#ed3434",
   messages:[["Tee","Y'all arguing about WHAT now? 😭","2m"],["BigKev","I just got here and it's already loud lmao","4m"],["NaeNae","Somebody pass the aux 😂","6m"]]},
  {id:"late",name:"Late Night BS",emoji:"🌙",count:18,desc:"For the people still up.",glow:"#8d65ff",
   messages:[["Mook","Who still up? I got a question.","1m"],["Jay","You know ain't nobody sleepin 😂","3m"]]},
  {id:"talk",name:"Talk Yo Shit",emoji:"🗣️",count:46,desc:"Debate me. I said what I said.",glow:"#ff9e36",
   messages:[["Dre","Somebody come debate me.","1m"],["Kiki","You loud AND wrong 😭","5m"]]},
  {id:"messy",name:"The Messy Room",emoji:"👀",count:27,desc:"I KNOW y'all seen that.",glow:"#4b9cff",
   messages:[["Mo","I KNOW y'all seen that.","2m"],["Rell","Not getting involved lmao","7m"]]},
  {id:"music",name:"Pass The Aux",emoji:"🎧",count:21,desc:"Put everybody on to something.",glow:"#c6ff4d",
   messages:[["Bri","Who got a playlist for the ride?","3m"]]},
  {id:"games",name:"Game Room",emoji:"🎮",count:14,desc:"Games, takes, and friendly smoke.",glow:"#ff5c9b",
   messages:[["Ant","Run it back. Best two outta three.","2m"]]},
  {id:"vent",name:"Lemme Vent",emoji:"🫠",count:11,desc:"Get it off your chest.",glow:"#8d8d8d",
   messages:[["Dee","I just need to get this off my chest.","4m"]]},
  {id:"random",name:"Random As Hell",emoji:"🤷",count:24,desc:"No topic. No plan. Just vibes.",glow:"#e5bd45",
   messages:[["Lo","Why cereal taste better at night?","1m"]]}
];

const modeInfo = {
  text:["Text chat","Jump in the conversation. Joke around, debate, or just listen."],
  voice:["Voice chat","Voice rooms are part of the next build. This demo doesn't place calls."],
  video:["Video chat","Video chat is part of the next build. This demo doesn't access your camera."]
};
let currentRoom = rooms[0];
let username = localStorage.getItem("alone_username") || "Newbie";
let tagline = localStorage.getItem("alone_tagline") || "Just cooling...";
let toastTimer;

const $ = id => document.getElementById(id);
function initials(name){return name.trim().split(/\s+/).slice(0,2).map(x=>x[0]).join("").toUpperCase() || "U"}
function showToast(msg){const t=$("toast");t.textContent=msg;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove("show"),2300)}
function renderRooms(){
  $("roomGrid").innerHTML = rooms.map(r=>`<button class="room-card ${r.id===currentRoom.id?"selected":""}" data-room="${r.id}" style="--glow:${r.glow}">
    <span class="room-emoji">${r.emoji}</span><h3>${r.name}</h3><p>${r.count} people · ${r.desc}</p><span class="join">PULL UP ↗</span>
  </button>`).join("");
  document.querySelectorAll(".room-card").forEach(btn=>btn.addEventListener("click",()=>selectRoom(btn.dataset.room)));
}
function renderMessages(){
  $("messages").innerHTML=currentRoom.messages.map(([name,msg,time])=>`<div class="message"><div class="msg-avatar">${initials(name)}</div><div class="msg-body"><div class="msg-meta">${escapeHtml(name)}<span>${time}</span></div><div class="msg-text">${escapeHtml(msg)}</div></div></div>`).join("");
  $("messages").scrollTop=$("messages").scrollHeight;
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function selectRoom(id){
  currentRoom=rooms.find(r=>r.id===id)||rooms[0];
  $("roomTitle").textContent=currentRoom.name+" "+currentRoom.emoji;
  $("roomCount").textContent=currentRoom.count+" in here";
  renderRooms();renderMessages();
}
function updateProfile(){ $("profileBtn").textContent=initials(username); $("usernameInput").value=username; $("taglineInput").value=tagline; }
$("ageConfirm").addEventListener("change",e=>$("enterBtn").disabled=!e.target.checked);
$("enterBtn").addEventListener("click",()=>{if(!$("ageConfirm").checked)return;$("ageGate").classList.add("hidden");$("app").classList.remove("hidden");updateProfile();renderRooms();renderMessages();});
$("messageForm").addEventListener("submit",e=>{
  e.preventDefault();const input=$("messageInput"),msg=input.value.trim();if(!msg)return;
  currentRoom.messages.push([username,msg,"now"]);input.value="";renderMessages();
});
document.querySelectorAll(".mode").forEach(btn=>btn.addEventListener("click",()=>{
  document.querySelectorAll(".mode").forEach(b=>b.classList.toggle("active",b===btn));
  const info=modeInfo[btn.dataset.mode];$("modeTitle").textContent=info[0];$("modeDescription").textContent=info[1];
  if(btn.dataset.mode!=="text")showToast("Coming in a future build — no call is started.");
}));
$("randomBtn").addEventListener("click",()=>{const candidates=rooms.filter(r=>r.id!==currentRoom.id);selectRoom(candidates[Math.floor(Math.random()*candidates.length)].id);showToast("You got dropped into a room 👀");});
$("leaveRoomBtn").addEventListener("click",()=>showToast("You left the room. Pick another one when you're ready."));
$("profileBtn").addEventListener("click",()=>{$("profileDialog").showModal();updateProfile();});
$("saveProfileBtn").addEventListener("click",()=>{
  const name=$("usernameInput").value.trim()||"Newbie";username=name;tagline=$("taglineInput").value.trim();
  localStorage.setItem("alone_username",username);localStorage.setItem("alone_tagline",tagline);updateProfile();$("profileDialog").close();showToast("Profile saved.");
});
$("homeBtn").addEventListener("click",()=>{selectRoom(rooms[0].id);window.scrollTo({top:0,behavior:"smooth"});});
$("onlineCount").textContent=rooms.reduce((sum,r)=>sum+r.count,0);
