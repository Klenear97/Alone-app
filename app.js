// ALONE starter. Add your Supabase project URL and anon/publishable key below.
const SUPABASE_URL = https://voosqqesckylroagcpzc.supabase.co/rest/v1/;
const SUPABASE_ANON_KEY = sb_publishable_jl1_QtGq39ZyJlwDYZldlQ_2Rc0cP3G;
const hasConfig = SUPABASE_URL.startsWith("https://") && !SUPABASE_URL.includes("YOUR_") && !SUPABASE_ANON_KEY.includes("YOUR_");
const supabaseClient = hasConfig && window.supabase ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;

const roomNames = ["The Lounge","New Here","Late Night","Music & Vibes","Games","Relationships","Random Talk","The After Hours"];
let activeRoom = null;
let channel = null;
const $ = id => document.getElementById(id);
const escapeHTML = value => String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

function renderRooms(){
  $("rooms").innerHTML = roomNames.map((name,i)=>`<button class="room ${activeRoom===i?'active':''}" data-room="${i}">${escapeHTML(name)}</button>`).join("");
  document.querySelectorAll(".room").forEach(btn=>btn.addEventListener("click",()=>selectRoom(Number(btn.dataset.room))));
}
function addMessage(name, body){
  const node=document.createElement("div"); node.className="message";
  node.innerHTML=`<strong>${escapeHTML(name)}</strong> ${escapeHTML(body)}`;
  $("messages").appendChild(node); $("messages").scrollTop=$("messages").scrollHeight;
}
async function selectRoom(index){
  activeRoom=index; renderRooms(); $("roomTitle").textContent=roomNames[index]; $("messages").innerHTML="";
  if(channel){await supabaseClient?.removeChannel(channel);channel=null;}
  if(!supabaseClient){$("connection").textContent="Add Supabase keys to connect";$("messages").innerHTML='<p class="muted">Supabase is not configured yet. Add your project URL and anon key in app.js.</p>';return;}
  $("connection").textContent="Connecting…";
  const {data,error}=await supabaseClient.from("messages").select("id,display_name,body,created_at").eq("room",roomNames[index]).order("created_at",{ascending:true}).limit(100);
  if(error){$("connection").textContent="Database setup needed";addMessage("ALONE",error.message);return;}
  (data||[]).forEach(m=>addMessage(m.display_name,m.body));
  channel=supabaseClient.channel("room-"+index).on("postgres_changes",{event:"INSERT",schema:"public",table:"messages",filter:`room=eq.${roomNames[index]}`},payload=>addMessage(payload.new.display_name,payload.new.body)).subscribe(status=>{$("connection").textContent=status==="SUBSCRIBED"?"Live":"Connecting…";});
}
$("enterBtn").addEventListener("click",()=>{if(!$("ageCheck").checked){$("notice").textContent="Please confirm you are 21 or older.";return;}$("hero")?.classList.add("hidden");document.querySelector(".hero").classList.add("hidden");$("app").classList.remove("hidden");renderRooms();selectRoom(0);});
$("messageForm").addEventListener("submit",async e=>{
  e.preventDefault(); const body=$("messageInput").value.trim(); if(!body||activeRoom===null)return;
  const displayName=$("displayName").value.trim()||"Guest";
  if(!supabaseClient){$("connection").textContent="Demo disabled — configure Supabase";return;}
  const {error}=await supabaseClient.from("messages").insert({room:roomNames[activeRoom],display_name:displayName,body});
  if(error){addMessage("ALONE",error.message);return;} $("messageInput").value="";
});
