"use client";
import { useEffect, useRef, useState } from "react";

function SectionLabel({ children }: { children: string }) {
  return <span style={{ fontFamily:"var(--font-mono)", fontSize:10, color:"#374151", textTransform:"uppercase", letterSpacing:"0.1em", display:"block", marginBottom:6 }}>{children}</span>;
}

function WidgetCard({ title, icon, children }: { title: string; icon: string; children: React.ReactNode }) {
  return (
    <div style={{ background:"rgba(255,255,255,0.02)", border:"1px solid rgba(255,255,255,0.07)", borderRadius:16, padding:24, transition:"border-color 0.2s" }}
      onMouseEnter={e => (e.currentTarget.style.borderColor="rgba(99,102,241,0.25)")}
      onMouseLeave={e => (e.currentTarget.style.borderColor="rgba(255,255,255,0.07)")}>
      <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:20 }}>
        <span style={{ fontSize:20 }}>{icon}</span>
        <h3 style={{ fontSize:15, fontWeight:600, color:"#D1D5DB" }}>{title}</h3>
      </div>
      {children}
    </div>
  );
}

function CalendarWidget() {
  const days = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
  const cells = [29,30,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,1,2];
  const hasEvent = [3,6,9,11,14,18,21,25];
  const urgent = [4,18];
  const today = 6;
  const events = [
    { time:"09:00", title:"Client onboarding call — Obeduo Enterprise", tag:"Support", color:"#4F46E5" },
    { time:"11:30", title:"VIP follow-up — Wine Club retention", tag:"Urgent", color:"#DC2626" },
    { time:"14:00", title:"Weekly team sync — project update", tag:"Done", color:"#16A34A" },
    { time:"16:30", title:"Shipment tracking review — Q3 report", tag:"Review", color:"#4F46E5" },
  ];
  return (
    <div>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
        <div>
          <div style={{ fontSize:14, fontWeight:600, color:"#F0F4FF" }}>July 2026</div>
          <div style={{ fontSize:11, color:"#4B5563", marginTop:2 }}><span style={{ display:"inline-block", width:6, height:6, borderRadius:"50%", background:"#4ADE80", marginRight:5, animation:"pulse 2s infinite" }} />4 tasks today</div>
        </div>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(7,1fr)", gap:3, marginBottom:16 }}>
        {days.map(d => <div key={d} style={{ fontSize:10, color:"#374151", textAlign:"center", padding:"3px 0", fontWeight:600 }}>{d}</div>)}
        {cells.map((n, i) => {
          const isToday = n === today && i > 6;
          const hasEv = hasEvent.includes(n) && i > 6;
          const isUrgent = urgent.includes(n) && i > 6;
          const isMuted = i < 2 || i > 32;
          return (
            <div key={i} style={{ aspectRatio:"1", borderRadius:6, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", fontSize:11, cursor:"pointer", position:"relative", background: isToday ? "rgba(99,102,241,0.2)" : "rgba(255,255,255,0.02)", border: isToday ? "1px solid rgba(99,102,241,0.5)" : "1px solid transparent", color: isMuted ? "#2D3748" : isToday ? "#818CF8" : "#9CA3AF", fontWeight: isToday ? 700 : 400, transition:"background 0.15s" }}>
              {n}
              {hasEv && <span style={{ position:"absolute", bottom:2, width:4, height:4, borderRadius:"50%", background: isUrgent ? "#DC2626" : "#4F46E5" }} />}
            </div>
          );
        })}
      </div>
      <div style={{ fontSize:10, color:"#374151", textTransform:"uppercase", letterSpacing:"0.08em", marginBottom:8, fontWeight:600 }}>Today's schedule</div>
      <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
        {events.map(ev => (
          <div key={ev.time} style={{ display:"flex", alignItems:"center", gap:10, padding:"10px 12px", background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.06)", borderRadius:8 }}>
            <span style={{ width:6, height:6, borderRadius:"50%", background:ev.color, flexShrink:0 }} />
            <span style={{ fontFamily:"var(--font-mono)", fontSize:10, color:"#374151", minWidth:40 }}>{ev.time}</span>
            <span style={{ fontSize:12, color:"#D1D5DB", flex:1 }}>{ev.title}</span>
            <span style={{ fontSize:10, padding:"2px 8px", borderRadius:99, background:`${ev.color}22`, color:ev.color }}>{ev.tag}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function GanttWidget() {
  const [animate, setAnimate] = useState(false);
  useEffect(() => { setTimeout(() => setAnimate(true), 400); }, []);
  const tasks = [
    { label:"VIP outreach", sub:"Completed", left:0, width:45, color:"#16A34A", text:"Wine Club retention" },
    { label:"Shipment tracking", sub:"Completed", left:10, width:38, color:"#16A34A", text:"Proactive system" },
    { label:"CRM documentation", sub:"In progress", left:20, width:55, color:"#4F46E5", text:"Document workflow" },
    { label:"Customer reports", sub:"In progress", left:40, width:35, color:"#4F46E5", text:"Q3 reporting" },
    { label:"Customs clearance", sub:"Under review", left:55, width:30, color:"#D97706", text:"Import/export docs" },
    { label:"Q3 review", sub:"Pending", left:70, width:30, color:"#374151", text:"Scheduled" },
  ];
  return (
    <div>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
        <div><div style={{ fontSize:14, fontWeight:600, color:"#F0F4FF" }}>Project timeline</div><div style={{ fontSize:11, color:"#4B5563" }}>July 2026 · 5 active tasks</div></div>
        <span style={{ fontSize:11, padding:"3px 10px", borderRadius:99, background:"rgba(74,222,128,0.1)", color:"#4ADE80", border:"1px solid rgba(74,222,128,0.2)" }}>On track</span>
      </div>
      <div style={{ display:"flex", justifyContent:"space-between", marginBottom:8, padding:"0 0 0 140px" }}>
        {["W1","W2","W3","W4"].map(w => <span key={w} style={{ fontFamily:"var(--font-mono)", fontSize:10, color:"#374151" }}>{w}</span>)}
      </div>
      <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
        {tasks.map((t, i) => (
          <div key={i} style={{ display:"grid", gridTemplateColumns:"140px 1fr", gap:12, alignItems:"center" }}>
            <div>
              <div style={{ fontSize:11, fontWeight:600, color:"#9CA3AF" }}>{t.label}</div>
              <div style={{ fontSize:10, color:`${t.color}99`, marginTop:1 }}>{t.sub}</div>
            </div>
            <div style={{ background:"rgba(255,255,255,0.04)", borderRadius:99, height:24, position:"relative", border:"1px solid rgba(255,255,255,0.06)", overflow:"hidden" }}>
              <div style={{ position:"absolute", left:`${t.left}%`, width: animate ? `${t.width}%` : "0", height:"100%", background:t.color, borderRadius:99, display:"flex", alignItems:"center", paddingLeft:10, fontSize:10, color:"rgba(255,255,255,0.9)", fontWeight:500, whiteSpace:"nowrap", overflow:"hidden", transition:`width 0.8s cubic-bezier(0.4,0,0.2,1) ${i*100}ms`, opacity: animate ? 1 : 0 }}>{t.text}</div>
            </div>
          </div>
        ))}
      </div>
      <div style={{ display:"flex", gap:16, marginTop:16, paddingTop:16, borderTop:"1px solid rgba(255,255,255,0.05)", flexWrap:"wrap" }}>
        {[["#16A34A","Completed"],["#4F46E5","In progress"],["#D97706","Under review"],["#374151","Pending"]].map(([c,l]) => (
          <div key={l} style={{ display:"flex", alignItems:"center", gap:6, fontSize:11, color:"#6B7280" }}>
            <span style={{ width:10, height:10, borderRadius:2, background:c, display:"inline-block" }} />{l}
          </div>
        ))}
      </div>
    </div>
  );
}

function KanbanWidget() {
  const cols = [
    { title:"To do", count:3, color:"#374151", cards:[
      { t:"Follow up with 12 inactive subscribers", tag:"High", tagColor:"#DC2626" },
      { t:"Update CRM with Q3 contact records", tag:"Normal", tagColor:"#4F46E5" },
      { t:"Draft email template for cold outreach", tag:"Low", tagColor:"#374151" },
    ]},
    { title:"In progress", count:3, color:"#4F46E5", cards:[
      { t:"VIP Wine Club retention outreach", tag:"Urgent", tagColor:"#DC2626" },
      { t:"Resolve shipment temperature complaint #047", tag:"Normal", tagColor:"#4F46E5" },
      { t:"Document import/export clearance process", tag:"Review", tagColor:"#D97706" },
    ]},
    { title:"Done", count:3, color:"#16A34A", cards:[
      { t:"Onboard new Wine Club members (batch 12)", tag:"Done", tagColor:"#16A34A" },
      { t:"Weekly CSAT report submitted", tag:"Done", tagColor:"#16A34A" },
      { t:"Set up proactive shipment tracking system", tag:"Done", tagColor:"#16A34A" },
    ]},
  ];
  return (
    <div>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
        <div style={{ fontSize:14, fontWeight:600, color:"#F0F4FF" }}>Task board — July 2026</div>
        <span style={{ fontSize:11, color:"#4B5563" }}>9 tasks total</span>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:12 }}>
        {cols.map(col => (
          <div key={col.title} style={{ background:"rgba(255,255,255,0.03)", borderRadius:10, padding:12, border:"1px solid rgba(255,255,255,0.06)" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:10 }}>
              <span style={{ fontSize:11, fontWeight:600, color:"#9CA3AF" }}>{col.title}</span>
              <span style={{ fontSize:10, padding:"1px 7px", borderRadius:99, background:`${col.color}22`, color:col.color, fontWeight:600 }}>{col.count}</span>
            </div>
            <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
              {col.cards.map((card, i) => (
                <div key={i} style={{ background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.07)", borderRadius:8, padding:"10px 10px", cursor:"pointer", transition:"all 0.15s", opacity: col.title === "Done" ? 0.75 : 1 }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor="rgba(255,255,255,0.15)"; e.currentTarget.style.transform="translateY(-1px)"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor="rgba(255,255,255,0.07)"; e.currentTarget.style.transform="translateY(0)"; }}>
                  <div style={{ fontSize:11, fontWeight:500, color:"#D1D5DB", lineHeight:1.4, marginBottom:8 }}>{card.t}</div>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                    <span style={{ fontSize:10, padding:"2px 7px", borderRadius:99, background:`${card.tagColor}22`, color:card.tagColor }}>{card.tag}</span>
                    <div style={{ width:18, height:18, borderRadius:"50%", background:"rgba(99,102,241,0.3)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:8, color:"#818CF8", fontWeight:700 }}>CF</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function EmailWidget() {
  const emails = [
    { initials:"VK", bg:"rgba(220,38,38,0.15)", ic:"#DC2626", from:"Valentina K. — Wine Club VIP", subject:"My shipment arrived damaged — 3rd time this month", preview:"I've been a member for 2 years and this is unacceptable...", time:"08:42", tag:"Urgent", tagColor:"#DC2626", unread:true },
    { initials:"MO", bg:"rgba(79,70,229,0.15)", ic:"#818CF8", from:"Michael O. — New subscriber", subject:"Question about my first order delivery", preview:"Hi, I placed my first order 5 days ago and haven't received a tracking number...", time:"09:15", tag:"New", tagColor:"#4F46E5", unread:true },
    { initials:"SL", bg:"rgba(16,163,74,0.15)", ic:"#16A34A", from:"Sarah L. — VIP Member", subject:"Re: Your refund has been processed", preview:"Thank you so much Chimuanya! You've been incredibly helpful. I'll be staying...", time:"10:03", tag:"Positive", tagColor:"#16A34A", unread:false },
    { initials:"TM", bg:"rgba(255,255,255,0.05)", ic:"#4B5563", from:"Team Manager — Internal", subject:"Weekly CSAT report — great numbers this week!", preview:"CSAT this week came in at 96%. Chimuanya's Wine Club outreach made a huge difference...", time:"11:30", tag:"Read", tagColor:"#16A34A", unread:false },
  ];
  return (
    <div>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
        <div style={{ fontSize:14, fontWeight:600, color:"#F0F4FF" }}>Inbox</div>
        <span style={{ fontSize:11, padding:"2px 10px", borderRadius:99, background:"rgba(220,38,38,0.1)", color:"#DC2626", border:"1px solid rgba(220,38,38,0.2)" }}>4 unread</span>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:8, marginBottom:16 }}>
        {[["24","Total today"],["4","Urgent"],["18","Resolved"],["<2h","Avg. response"]].map(([v,l],i) => (
          <div key={l} style={{ background:"rgba(255,255,255,0.03)", borderRadius:8, padding:"10px 12px", border:"1px solid rgba(255,255,255,0.05)" }}>
            <div style={{ fontSize:20, fontWeight:700, color: i===1?"#DC2626": i===2?"#16A34A": i===3?"#818CF8":"#F0F4FF" }}>{v}</div>
            <div style={{ fontSize:10, color:"#374151", marginTop:2 }}>{l}</div>
          </div>
        ))}
      </div>
      <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
        {emails.map((em, i) => (
          <div key={i} style={{ display:"flex", alignItems:"flex-start", gap:10, padding:"12px", background:"rgba(255,255,255,0.03)", border:`1px solid rgba(255,255,255,0.06)`, borderLeft: em.unread ? `3px solid ${em.tagColor}` : "1px solid rgba(255,255,255,0.06)", borderRadius:8, cursor:"pointer", transition:"all 0.15s" }}
            onMouseEnter={e => (e.currentTarget.style.background="rgba(255,255,255,0.05)")}
            onMouseLeave={e => (e.currentTarget.style.background="rgba(255,255,255,0.03)")}>
            <div style={{ width:32, height:32, borderRadius:"50%", background:em.bg, display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, fontWeight:700, color:em.ic, flexShrink:0 }}>{em.initials}</div>
            <div style={{ flex:1, minWidth:0 }}>
              <div style={{ fontSize:12, fontWeight:600, color:"#D1D5DB" }}>{em.from}</div>
              <div style={{ fontSize:12, color:"#9CA3AF", margin:"2px 0", whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{em.subject}</div>
              <div style={{ fontSize:11, color:"#4B5563", whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{em.preview}</div>
            </div>
            <div style={{ display:"flex", flexDirection:"column", alignItems:"flex-end", gap:4, flexShrink:0 }}>
              <span style={{ fontFamily:"var(--font-mono)", fontSize:10, color:"#374151" }}>{em.time}</span>
              <span style={{ fontSize:10, padding:"2px 7px", borderRadius:99, background:`${em.tagColor}22`, color:em.tagColor }}>{em.tag}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function FileWidget() {
  const folders = [
    { name:"Customer records", count:24, active:true },
    { name:"Compliance docs", count:12 },
    { name:"Shipment reports", count:18 },
    { name:"CSAT reports", count:8 },
    { name:"Templates", count:6 },
  ];
  const files = [
    { name:"VIP_Wine_Club_Retention_Q3.pdf", date:"Jul 3, 2026", tag:"Final", tagColor:"#16A34A", size:"2.4 MB", iconColor:"rgba(79,70,229,0.2)", iconText:"#818CF8" },
    { name:"Customer_CSAT_Tracker_July.xlsx", date:"Jul 2, 2026", tag:"Active", tagColor:"#4F46E5", size:"580 KB", iconColor:"rgba(16,163,74,0.2)", iconText:"#16A34A" },
    { name:"Email_Templates_Support_v3.docx", date:"Jun 28, 2026", tag:"Draft", tagColor:"#D97706", size:"124 KB", iconColor:"rgba(217,119,6,0.2)", iconText:"#D97706" },
    { name:"Shipment_Complaint_Log_June.pdf", date:"Jun 30, 2026", tag:"Archived", tagColor:"#16A34A", size:"1.1 MB", iconColor:"rgba(220,38,38,0.2)", iconText:"#DC2626" },
  ];
  const [storageAnim, setStorageAnim] = useState(false);
  useEffect(() => { setTimeout(() => setStorageAnim(true), 600); }, []);
  return (
    <div style={{ display:"grid", gridTemplateColumns:"160px 1fr", gap:16 }}>
      <div style={{ borderRight:"1px solid rgba(255,255,255,0.06)", paddingRight:16 }}>
        <div style={{ fontSize:10, color:"#374151", textTransform:"uppercase", letterSpacing:"0.08em", marginBottom:8, fontWeight:600 }}>Folders</div>
        {folders.map(f => (
          <div key={f.name} style={{ display:"flex", alignItems:"center", gap:8, padding:"7px 10px", borderRadius:6, cursor:"pointer", marginBottom:2, background: f.active ? "rgba(99,102,241,0.12)" : "transparent", transition:"background 0.15s" }}
            onMouseEnter={e => { if (!f.active) e.currentTarget.style.background="rgba(255,255,255,0.04)"; }}
            onMouseLeave={e => { if (!f.active) e.currentTarget.style.background="transparent"; }}>
            <span style={{ fontSize:13 }}>📁</span>
            <span style={{ fontSize:11, color: f.active ? "#818CF8" : "#6B7280", fontWeight: f.active ? 600 : 400, flex:1 }}>{f.name}</span>
            <span style={{ fontSize:10, color:"#374151" }}>{f.count}</span>
          </div>
        ))}
        <div style={{ marginTop:20, paddingTop:16, borderTop:"1px solid rgba(255,255,255,0.06)" }}>
          <div style={{ fontSize:10, color:"#374151", marginBottom:4 }}>Storage used</div>
          <div style={{ background:"rgba(255,255,255,0.06)", borderRadius:99, height:5, overflow:"hidden" }}>
            <div style={{ height:"100%", borderRadius:99, background:"#4F46E5", width: storageAnim ? "32%" : "0", transition:"width 1s ease" }} />
          </div>
          <div style={{ fontSize:10, color:"#374151", marginTop:4 }}>3.2 GB of 10 GB</div>
        </div>
      </div>
      <div>
        <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
          {files.map((f, i) => (
            <div key={i} style={{ display:"flex", alignItems:"center", gap:10, padding:"10px 12px", background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.06)", borderRadius:8, cursor:"pointer", transition:"border-color 0.15s" }}
              onMouseEnter={e => (e.currentTarget.style.borderColor="rgba(255,255,255,0.12)")}
              onMouseLeave={e => (e.currentTarget.style.borderColor="rgba(255,255,255,0.06)")}>
              <div style={{ width:32, height:32, borderRadius:6, background:f.iconColor, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, fontSize:16, color:f.iconText }}>📄</div>
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ fontSize:12, fontWeight:600, color:"#D1D5DB", whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{f.name}</div>
                <div style={{ fontSize:10, color:"#374151", marginTop:2 }}>Modified {f.date}</div>
              </div>
              <span style={{ fontSize:10, padding:"2px 8px", borderRadius:99, background:`${f.tagColor}22`, color:f.tagColor, flexShrink:0 }}>{f.tag}</span>
              <span style={{ fontFamily:"var(--font-mono)", fontSize:10, color:"#374151", flexShrink:0 }}>{f.size}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CommWidget() {
  const msgs = [
    { from:"VK", bg:"rgba(220,38,38,0.15)", ic:"#DC2626", text:"My wine shipment arrived damaged again. This is the 3rd time! I'm seriously considering cancelling.", time:"09:12", me:false },
    { from:"CF", bg:"rgba(79,70,229,0.3)", ic:"#818CF8", text:"Hi Valentina, I'm so sorry to hear this. I completely understand your frustration — this isn't the experience we want for you. Let me pull up your account right now and make this right.", time:"09:14", me:true },
    { from:"VK", bg:"rgba(220,38,38,0.15)", ic:"#DC2626", text:"Thank you for responding so quickly. I really just want this resolved.", time:"09:15", me:false },
    { from:"CF", bg:"rgba(79,70,229,0.3)", ic:"#818CF8", text:"I've issued a full replacement and added a complimentary bottle to your next order. I've also flagged your address for priority handling. You'll receive a tracking number within 2 hours.", time:"09:17", me:true },
  ];
  const channels = ["VIP support","Email inbox","Live chat","Phone log"];
  return (
    <div style={{ display:"grid", gridTemplateColumns:"150px 1fr", gap:16 }}>
      <div style={{ borderRight:"1px solid rgba(255,255,255,0.06)", paddingRight:16 }}>
        <div style={{ fontSize:10, color:"#374151", textTransform:"uppercase", letterSpacing:"0.08em", marginBottom:8, fontWeight:600 }}>Channels</div>
        {channels.map((ch, i) => (
          <div key={ch} style={{ display:"flex", alignItems:"center", gap:8, padding:"7px 10px", borderRadius:6, cursor:"pointer", marginBottom:2, background: i===0 ? "rgba(99,102,241,0.12)" : "transparent" }}>
            <span style={{ fontSize:12 }}>{i===0?"👥":i===1?"✉️":i===2?"💬":"📞"}</span>
            <span style={{ fontSize:11, color: i===0 ? "#818CF8" : "#6B7280", fontWeight: i===0 ? 600 : 400, flex:1 }}>{ch}</span>
            {i<2 && <span style={{ fontSize:10, padding:"1px 5px", borderRadius:99, background:"#DC2626", color:"white", fontWeight:700 }}>{i===0?3:4}</span>}
          </div>
        ))}
        <div style={{ marginTop:16, paddingTop:12, borderTop:"1px solid rgba(255,255,255,0.06)" }}>
          <div style={{ fontSize:10, color:"#374151", textTransform:"uppercase", letterSpacing:"0.08em", marginBottom:6, fontWeight:600 }}>Team</div>
          <div style={{ display:"flex", alignItems:"center", gap:6, padding:"5px 6px" }}><span style={{ width:6, height:6, borderRadius:"50%", background:"#4ADE80", display:"inline-block" }} /><span style={{ fontSize:11, color:"#6B7280" }}>Manager</span></div>
          <div style={{ display:"flex", alignItems:"center", gap:6, padding:"5px 6px" }}><span style={{ width:6, height:6, borderRadius:"50%", background:"#4B5563", display:"inline-block" }} /><span style={{ fontSize:11, color:"#6B7280" }}>Logistics</span></div>
        </div>
      </div>
      <div>
        <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:16, paddingBottom:12, borderBottom:"1px solid rgba(255,255,255,0.06)" }}>
          <div style={{ width:32, height:32, borderRadius:"50%", background:"rgba(220,38,38,0.15)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, fontWeight:700, color:"#DC2626" }}>VK</div>
          <div><div style={{ fontSize:13, fontWeight:600, color:"#F0F4FF" }}>Valentina K. — VIP Member</div><div style={{ fontSize:11, color:"#4B5563" }}>Typing...</div></div>
        </div>
        <div style={{ display:"flex", flexDirection:"column", gap:12, marginBottom:14 }}>
          {msgs.map((m, i) => (
            <div key={i} style={{ display:"flex", flexDirection: m.me ? "row-reverse" : "row", gap:8, alignItems:"flex-start" }}>
              <div style={{ width:26, height:26, borderRadius:"50%", background:m.bg, display:"flex", alignItems:"center", justifyContent:"center", fontSize:9, fontWeight:700, color:m.ic, flexShrink:0 }}>{m.from}</div>
              <div>
                <div style={{ maxWidth:"75%", padding:"9px 12px", borderRadius:12, fontSize:12, lineHeight:1.6, background: m.me ? "#4F46E5" : "rgba(255,255,255,0.06)", color: m.me ? "#fff" : "#D1D5DB", borderBottomRightRadius: m.me ? 2 : 12, borderBottomLeftRadius: m.me ? 12 : 2 }}>{m.text}</div>
                <div style={{ fontSize:10, color:"#374151", marginTop:3, textAlign: m.me ? "right" : "left" }}>{m.time}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ display:"flex", gap:8, paddingTop:12, borderTop:"1px solid rgba(255,255,255,0.06)" }}>
          <input type="text" placeholder="Type a message..." style={{ flex:1, background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:6, padding:"8px 12px", color:"#F0F4FF", fontSize:12, outline:"none" }} />
          <button style={{ background:"#4F46E5", color:"white", border:"none", borderRadius:6, padding:"8px 16px", fontSize:12, fontWeight:600, cursor:"pointer" }}>Send</button>
        </div>
      </div>
    </div>
  );
}

function ReportWidget() {
  const [animate, setAnimate] = useState(false);
  useEffect(() => { setTimeout(() => setAnimate(true), 500); }, []);
  const bars = [{ val:48, label:"W1" },{ val:62, label:"W2" },{ val:71, label:"W3" },{ val:66, label:"W4" }];
  const maxBar = 71;
  const rows = [
    { issue:"Temperature shipping complaint", vol:87, avg:"1.4h", csat:"98%", status:"Resolved", sc:"#16A34A" },
    { issue:"VIP subscription cancellation", vol:43, avg:"2.1h", csat:"95%", status:"Retained", sc:"#16A34A" },
    { issue:"Delayed delivery follow-up", vol:61, avg:"1.9h", csat:"94%", status:"Resolved", sc:"#16A34A" },
    { issue:"Billing discrepancy", vol:32, avg:"3.2h", csat:"89%", status:"In review", sc:"#D97706" },
  ];
  return (
    <div>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
        <div><div style={{ fontSize:14, fontWeight:600, color:"#F0F4FF" }}>Support report — July 2026</div><div style={{ fontSize:11, color:"#4B5563" }}>Generated by Chimuanya F. · Updated 2 hours ago</div></div>
        <button style={{ fontSize:12, padding:"6px 14px", background:"transparent", border:"1px solid rgba(255,255,255,0.1)", borderRadius:6, color:"#9CA3AF", cursor:"pointer" }}>Export PDF</button>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:10, marginBottom:20 }}>
        {[["96%","CSAT score","↑ 4% vs last month","#16A34A"],["1.8h","Avg. resolution","↓ 35% faster","#818CF8"],["247","Tickets resolved","↑ 12% vs last month","#F0F4FF"],["84%","Retention rate","↑ 18% vs last month","#16A34A"]].map(([v,l,c,col]) => (
          <div key={l} style={{ background:"rgba(255,255,255,0.03)", borderRadius:10, padding:"12px 14px", border:"1px solid rgba(255,255,255,0.06)" }}>
            <div style={{ fontSize:26, fontWeight:700, color:col as string }}>{v}</div>
            <div style={{ fontSize:11, color:"#4B5563", marginTop:2 }}>{l}</div>
            <div style={{ fontSize:11, color:"#16A34A", marginTop:5 }}>{c}</div>
          </div>
        ))}
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14, marginBottom:20 }}>
        <div style={{ background:"rgba(255,255,255,0.03)", borderRadius:10, padding:14, border:"1px solid rgba(255,255,255,0.06)" }}>
          <div style={{ fontSize:12, fontWeight:600, color:"#9CA3AF", marginBottom:12 }}>Tickets resolved — weekly</div>
          <div style={{ display:"flex", alignItems:"flex-end", gap:8, height:80 }}>
            {bars.map(b => (
              <div key={b.label} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:4 }}>
                <span style={{ fontSize:10, color:"#6B7280", fontWeight:600 }}>{b.val}</span>
                <div style={{ width:"100%", borderRadius:"4px 4px 0 0", background:"#4F46E5", height: animate ? `${(b.val/maxBar)*70}px` : "0px", transition:`height 0.8s ease ${bars.indexOf(b)*100}ms` }} />
                <span style={{ fontSize:10, color:"#374151" }}>{b.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div style={{ background:"rgba(255,255,255,0.03)", borderRadius:10, padding:14, border:"1px solid rgba(255,255,255,0.06)" }}>
          <div style={{ fontSize:12, fontWeight:600, color:"#9CA3AF", marginBottom:12 }}>Ticket categories</div>
          <div style={{ display:"flex", alignItems:"center", gap:14 }}>
            <svg width="80" height="80" viewBox="0 0 80 80">
              <circle cx="40" cy="40" r="28" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="14"/>
              <circle cx="40" cy="40" r="28" fill="none" stroke="#4F46E5" strokeWidth="14" strokeDasharray="88 88" strokeDashoffset="22" strokeLinecap="round"/>
              <circle cx="40" cy="40" r="28" fill="none" stroke="#16A34A" strokeWidth="14" strokeDasharray="44 132" strokeDashoffset="-66" strokeLinecap="round"/>
              <circle cx="40" cy="40" r="28" fill="none" stroke="#D97706" strokeWidth="14" strokeDasharray="22 154" strokeDashoffset="-110" strokeLinecap="round"/>
              <text x="40" y="44" textAnchor="middle" fontSize="12" fontWeight="700" fill="#F0F4FF">247</text>
            </svg>
            <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
              {[["#4F46E5","Shipping — 50%"],["#16A34A","General — 25%"],["#D97706","Billing — 13%"],["#374151","Other — 12%"]].map(([c,l]) => (
                <div key={l} style={{ display:"flex", alignItems:"center", gap:6, fontSize:11, color:"#6B7280" }}>
                  <span style={{ width:10, height:10, borderRadius:2, background:c as string, display:"inline-block", flexShrink:0 }} />{l}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div style={{ background:"rgba(255,255,255,0.03)", borderRadius:10, padding:14, border:"1px solid rgba(255,255,255,0.06)" }}>
        <div style={{ fontSize:12, fontWeight:600, color:"#9CA3AF", marginBottom:10 }}>Top resolved issues this month</div>
        <table style={{ width:"100%", borderCollapse:"collapse", fontSize:12 }}>
          <thead>
            <tr>{["Issue type","Volume","Avg. resolution","CSAT","Status"].map(h => <th key={h} style={{ textAlign:"left", fontSize:10, color:"#374151", textTransform:"uppercase", letterSpacing:"0.07em", padding:"6px 8px", borderBottom:"1px solid rgba(255,255,255,0.06)", fontWeight:600 }}>{h}</th>)}</tr>
          </thead>
          <tbody>
            {rows.map(r => (
              <tr key={r.issue}>
                <td style={{ padding:"8px", color:"#9CA3AF", borderBottom:"1px solid rgba(255,255,255,0.04)", fontSize:12 }}>{r.issue}</td>
                <td style={{ padding:"8px", color:"#6B7280", borderBottom:"1px solid rgba(255,255,255,0.04)" }}>{r.vol}</td>
                <td style={{ padding:"8px", color:"#6B7280", borderBottom:"1px solid rgba(255,255,255,0.04)" }}>{r.avg}</td>
                <td style={{ padding:"8px", color:"#16A34A", borderBottom:"1px solid rgba(255,255,255,0.04)", fontWeight:600 }}>{r.csat}</td>
                <td style={{ padding:"8px", borderBottom:"1px solid rgba(255,255,255,0.04)" }}><span style={{ fontSize:10, padding:"2px 8px", borderRadius:99, background:`${r.sc}22`, color:r.sc }}>{r.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function WidgetsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold: 0.05 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <section id="widgets" ref={ref} style={{ padding:"96px 24px", borderTop:"1px solid rgba(255,255,255,0.06)", background:"#0A0F1E" }}>
      <div style={{ maxWidth:1152, margin:"0 auto" }}>
        <span style={{ fontFamily:"var(--font-mono)", fontSize:11, color:"#818CF8", textTransform:"uppercase", letterSpacing:"0.12em" }}>Interactive Tools</span>
        <h2 style={{ fontFamily:"var(--font-display)", fontSize:"clamp(28px,4vw,42px)", fontWeight:700, color:"#F0F4FF", marginTop:8, marginBottom:8, lineHeight:1.2 }}>Skills in Action</h2>
        <p style={{ color:"#4B5563", fontSize:13, marginBottom:48 }}>Live animated widgets showing the tools and workflows I use every day — all based on real work.</p>

        <div style={{ display:"flex", flexDirection:"column", gap:24 }}>
          <div className={inView ? "animate-fade-up opacity-0" : "opacity-0"}>
            <WidgetCard title="Reporting Dashboard" icon="📊"><ReportWidget /></WidgetCard>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:24 }}>
            <div className={inView ? "animate-fade-up opacity-0 delay-100" : "opacity-0"}>
              <WidgetCard title="Kanban Board" icon="📋"><KanbanWidget /></WidgetCard>
            </div>
            <div className={inView ? "animate-fade-up opacity-0 delay-200" : "opacity-0"}>
              <WidgetCard title="Calendar Management" icon="🗓"><CalendarWidget /></WidgetCard>
            </div>
          </div>
          <div className={inView ? "animate-fade-up opacity-0 delay-100" : "opacity-0"}>
            <WidgetCard title="Email Management" icon="📧"><EmailWidget /></WidgetCard>
          </div>
          <div className={inView ? "animate-fade-up opacity-0 delay-200" : "opacity-0"}>
            <WidgetCard title="Communication Management" icon="💬"><CommWidget /></WidgetCard>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:24 }}>
            <div className={inView ? "animate-fade-up opacity-0 delay-100" : "opacity-0"}>
              <WidgetCard title="Gantt Chart" icon="📊"><GanttWidget /></WidgetCard>
            </div>
            <div className={inView ? "animate-fade-up opacity-0 delay-200" : "opacity-0"}>
              <WidgetCard title="File Organization" icon="📁"><FileWidget /></WidgetCard>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
