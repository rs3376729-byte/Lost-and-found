const STORAGE_KEY = "campusFindItems_v1";
const sampleItems = [
 {id:"sample-1",status:"Found",name:"Blue water bottle",category:"Other",location:"Student Activity Centre",date:"2026-11-24",description:"Blue insulated bottle with a small mountain sticker.",contactName:"Aarav",contactEmail:"aarav@example.edu",createdAt:Date.now()-1000*60*25,returned:false},
 {id:"sample-2",status:"Lost",name:"Wireless earbuds case",category:"Electronics",location:"Central Library, 2nd floor",date:"2026-11-23",description:"White earbuds case, small scratch near the hinge.",contactName:"Maya",contactEmail:"maya@example.edu",createdAt:Date.now()-1000*60*60*3,returned:false},
 {id:"sample-3",status:"Found",name:"Set of keys",category:"Keys",location:"Cafeteria entrance",date:"2026-11-22",description:"Three silver keys on a round green keychain.",contactName:"Kabir",contactEmail:"kabir@example.edu",createdAt:Date.now()-1000*60*60*9,returned:false},
 {id:"sample-4",status:"Returned",name:"Calculus notebook",category:"Books & Notes",location:"Block A lecture hall",date:"2026-11-20",description:"A ruled notebook with a blue cover.",contactName:"Diya",contactEmail:"diya@example.edu",createdAt:Date.now()-1000*60*60*24,returned:true},
 {id:"sample-5",status:"Lost",name:"University ID card",category:"ID & Cards",location:"Sports complex",date:"2026-11-21",description:"Student ID card in a transparent holder.",contactName:"Ishaan",contactEmail:"ishaan@example.edu",createdAt:Date.now()-1000*60*60*30,returned:false},
 {id:"sample-6",status:"Found",name:"Black laptop sleeve",category:"Electronics",location:"Innovation lab",date:"2026-11-19",description:"Black 14-inch laptop sleeve, no visible brand.",contactName:"Anaya",contactEmail:"anaya@example.edu",createdAt:Date.now()-1000*60*60*48,returned:false}
];
const icons = {"Electronics":"💻","ID & Cards":"🪪","Bags & Wallets":"🎒","Books & Notes":"📚","Keys":"🔑","Clothing":"🧥","Other":"🧴"};
const $ = id => document.getElementById(id);
let items = loadItems();
function loadItems(){try{const saved=localStorage.getItem(STORAGE_KEY);return saved?JSON.parse(saved):sampleItems;}catch{return sampleItems;}}
function saveItems(){localStorage.setItem(STORAGE_KEY,JSON.stringify(items));}
function updateStats(){
 $("lostCount").textContent=items.filter(x=>x.status==="Lost").length;
 $("foundCount").textContent=items.filter(x=>x.status==="Found").length;
 $("returnedCount").textContent=items.filter(x=>x.returned||x.status==="Returned").length;
 $("activeCount").textContent=items.filter(x=>x.status!=="Returned").length;
}
function escapeHTML(value){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function renderItems(){
 const query=$("searchInput").value.trim().toLowerCase(), category=$("categoryFilter").value,status=$("statusFilter").value;
 const filtered=[...items].sort((a,b)=>b.createdAt-a.createdAt).filter(x=>{
  const text=[x.name,x.description,x.location,x.category].join(" ").toLowerCase();
  return (!query||text.includes(query))&&(category==="All"||x.category===category)&&(status==="All"||x.status===status);
 });
 $("resultsLabel").textContent=`${filtered.length} ${filtered.length===1?"report":"reports"} found`;
 $("itemGrid").innerHTML=filtered.map(x=>`<article class="item-card">
  <div class="item-visual"><span class="type-pill ${x.status.toLowerCase()}">${x.status==="Returned"?"RETURNED":x.status.toUpperCase()}</span>${icons[x.category]||"📦"}</div>
  <div class="item-content"><h3>${escapeHTML(x.name)}</h3><p>${escapeHTML(x.description)}</p>
  <div class="item-meta"><span>⌖ ${escapeHTML(x.location)}</span><span>${escapeHTML(x.date)}</span></div>
  <div class="item-actions">${x.status!=="Returned"?`<button class="small-btn primary" data-action="contact" data-id="${x.id}">Contact ${x.status==="Lost"?"owner":"finder"}</button><button class="small-btn" data-action="returned" data-id="${x.id}">Mark returned</button>`:`<button class="small-btn" disabled>Successfully returned ✓</button>`}<button class="small-btn" data-action="delete" data-id="${x.id}" aria-label="Delete listing">×</button></div>
  </div></article>`).join("");
 $("emptyState").classList.toggle("hidden",filtered.length!==0);
 $("itemGrid").classList.toggle("hidden",filtered.length===0);
 updateStats();
}
function showToast(message){const toast=$("toast");toast.textContent=message;toast.classList.add("show");clearTimeout(showToast.timer);showToast.timer=setTimeout(()=>toast.classList.remove("show"),2600);}
function openDialog(status="Lost"){
 $("itemStatus").value=status;$("dialogTitle").textContent=status==="Lost"?"Report a lost item":"Report a found item";
 $("itemDate").value=new Date().toISOString().slice(0,10);$("reportDialog").showModal();
}
function closeDialog(){$("reportDialog").close();}
["headerReport","emptyReport"].forEach(id=>$(id).addEventListener("click",()=>openDialog("Lost")));
$("heroLost").addEventListener("click",()=>openDialog("Lost"));
["heroFound","ctaFound"].forEach(id=>$(id).addEventListener("click",()=>openDialog("Found")));
$("closeDialog").addEventListener("click",closeDialog);$("cancelDialog").addEventListener("click",closeDialog);
$("reportForm").addEventListener("submit",e=>{
 e.preventDefault();
 const entry={id:crypto.randomUUID?crypto.randomUUID():String(Date.now()),status:$("itemStatus").value,name:$("itemName").value.trim(),category:$("itemCategory").value,location:$("itemLocation").value.trim(),date:$("itemDate").value,description:$("itemDescription").value.trim(),contactName:$("contactName").value.trim(),contactEmail:$("contactEmail").value.trim(),createdAt:Date.now(),returned:false};
 if(!entry.name||!entry.location||!entry.description||!entry.contactName||!entry.contactEmail){showToast("Please complete all required fields.");return;}
 items.push(entry);saveItems();$("reportForm").reset();closeDialog();$("searchInput").value="";$("categoryFilter").value="All";$("statusFilter").value="All";renderItems();showToast("Your report has been published!");
});
$("itemGrid").addEventListener("click",e=>{
 const button=e.target.closest("button[data-action]");if(!button)return;
 const item=items.find(x=>x.id===button.dataset.id);if(!item)return;
 if(button.dataset.action==="contact"){
  const subject=encodeURIComponent(`CampusFind: ${item.name}`);
  const body=encodeURIComponent(`Hi ${item.contactName}, I saw your ${item.status.toLowerCase()} report for "${item.name}" on CampusFind. I would like to coordinate about it.`);
  window.location.href=`mailto:${encodeURIComponent(item.contactEmail)}?subject=${subject}&body=${body}`;
 }else if(button.dataset.action==="returned"){
  if(confirm("Mark this item as successfully returned?")){item.status="Returned";item.returned=true;saveItems();renderItems();showToast("Great! Item marked as returned.");}
 }else if(button.dataset.action==="delete"){
  if(confirm("Delete this listing from this browser?")){items=items.filter(x=>x.id!==item.id);saveItems();renderItems();showToast("Listing deleted.");}
 }
});
["searchInput","categoryFilter","statusFilter"].forEach(id=>$(id).addEventListener(id==="searchInput"?"input":"change",renderItems));
$("viewAll").addEventListener("click",()=>{$("searchInput").value="";$("categoryFilter").value="All";$("statusFilter").value="All";renderItems();});
$("itemStatus").addEventListener("change",()=>{$("dialogTitle").textContent=$("itemStatus").value==="Lost"?"Report a lost item":"Report a found item";});
renderItems();
