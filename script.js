/* ===== HOMEBOT SCRIPT.JS ===== */

// ---- Property Data ----
var properties = {
  house: [
    { e: "🏡", n: "Modern Family Villa",   l: "📍 Downtown",     feats: ["🛏 3 Beds","🚿 2 Baths","🌳 Garden"], p: "$245,000", t: "For Sale"   },
    { e: "🏘", n: "Cozy Suburban Home",    l: "📍 Suburbs",      feats: ["🛏 4 Beds","🚿 3 Baths","🏊 Pool"],   p: "$189,000", t: "For Sale"   },
    { e: "🏠", n: "Corner House with View", l: "📍 Hillside",    feats: ["🛏 3 Beds","🌊 Sea View"],           p: "$299,000", t: "For Sale"   }
  ],
  apartment: [
    { e: "🏢", n: "Modern City Apartment", l: "📍 City Center",  feats: ["🛏 2 Beds","🏋 Gym"],              p: "$1,200/mo", t: "For Rent"   },
    { e: "🏙", n: "Studio Apartment",       l: "📍 University",  feats: ["🛏 Studio","📶 WiFi Incl."],        p: "$650/mo",   t: "For Rent"   },
    { e: "🌆", n: "Luxury Penthouse",       l: "📍 CBD Top Floor",feats: ["🛏 3 Beds","🌅 City View"],        p: "$3,500/mo", t: "For Rent"   }
  ],
  luxury: [
    { e: "🏰", n: "Beachfront Villa",       l: "📍 Coastline",   feats: ["🛏 6 Beds","🏊 Private Pool","🚤 Dock"], p: "$2,800,000", t: "For Sale" },
    { e: "🏯", n: "Mountain Retreat",       l: "📍 Mountain Estate", feats: ["🛏 5 Beds","🌄 Panoramic View"], p: "$1,950,000", t: "For Sale" }
  ],
  commercial: [
    { e: "🏪", n: "Prime Retail Space",     l: "📍 Shopping District", feats: ["📐 500 sqm","🅿 Parking"],     p: "$8,500/mo",  t: "For Rent" },
    { e: "🏬", n: "Corporate Office Floor", l: "📍 Business Park",     feats: ["📐 1200 sqm","🤝 Meeting Rms"],p: "$15,000/mo", t: "For Rent" }
  ]
};

// ---- Utility ----
function getTime() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

// ---- Build property cards ----
function buildPropertyCards(items) {
  return '<div class="prop-list">' +
    items.map(function(p) {
      return '<div class="item-card" style="width:100%;display:flex;gap:12px;align-items:flex-start" onclick="viewProperty(\'' + p.n + '\')">' +
        '<div class="ic-emoji" style="font-size:28px;flex-shrink:0">' + p.e + '</div>' +
        '<div style="flex:1;min-width:0">' +
          '<div class="ic-meta" style="text-transform:uppercase;letter-spacing:1px">' + p.t + '</div>' +
          '<div class="ic-name">' + p.n + '</div>' +
          '<div class="ic-sub">' + p.l + '</div>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;margin:4px 0">' +
            p.feats.map(function(f) { return '<span style="font-size:9px;color:var(--muted)">' + f + '</span>'; }).join('') +
          '</div>' +
          '<div class="ic-name" style="font-size:15px;color:var(--s1)">' + p.p + '</div>' +
        '</div>' +
        '<button class="ic-btn" style="align-self:center;padding:7px 12px" onclick="event.stopPropagation();viewProperty(\'' + p.n + '\')">View →</button>' +
        '</div>';
    }).join('') + '</div>';
}

// ---- View property ----
function viewProperty(name) {
  addMessage('Interested in **' + name + '**', true);
  showTyping();
  setTimeout(function() {
    removeTyping();
    addMessage(
      '✨ Great choice!\n\n📅 **Free viewings available:**\n• Tomorrow 10:00 AM\n• Wednesday 2:00 PM\n• Thursday 4:00 PM\n\n📞 Call: +1 (555) 123-4567\n📧 homes@luxuryhomes.com', false
    );
  }, 900);
}

// ---- Add message ----
function addMessage(text, isUser, extraHTML) {
  var c = document.getElementById('msgs');
  var d = document.createElement('div');
  d.className = 'msg ' + (isUser ? 'user' : 'bot');
  var formatted = text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n/g, '<br>');
  d.innerHTML =
    '<div class="msg-av">' + (isUser ? '👤' : '🏠') + '</div>' +
    '<div><div class="bubble">' + formatted + (extraHTML || '') + '</div>' +
    '<div class="msg-time">' + getTime() + '</div></div>';
  c.appendChild(d);
  c.scrollTop = c.scrollHeight;
}

// ---- Typing ----
function showTyping() {
  var c = document.getElementById('msgs');
  var d = document.createElement('div');
  d.className = 'typing-wrap'; d.id = 'typingDots';
  d.innerHTML =
    '<div class="msg-av" style="width:30px;height:30px;border-radius:50%;background:linear-gradient(135deg,#b45309,#f59e0b);display:flex;align-items:center;justify-content:center;font-size:12px;">🏠</div>' +
    '<div class="typing-bub"><span></span><span></span><span></span></div>';
  c.appendChild(d); c.scrollTop = c.scrollHeight;
}
function removeTyping() {
  var t = document.getElementById('typingDots'); if (t) t.remove();
}

// ---- Get reply ----
function getReply(msg) {
  var m = msg.toLowerCase();
  if (m.includes('house') || m.includes('buy') || m.includes('home'))
    return { text: '🏡 Houses for sale:', extra: buildPropertyCards(properties.house) };
  if (m.includes('rent') || m.includes('apartment') || m.includes('flat'))
    return { text: '🏢 Available rentals:', extra: buildPropertyCards(properties.apartment) };
  if (m.includes('luxury') || m.includes('villa') || m.includes('premium'))
    return { text: '💎 Luxury properties:', extra: buildPropertyCards(properties.luxury) };
  if (m.includes('commercial') || m.includes('office') || m.includes('business'))
    return { text: '🏪 Commercial spaces:', extra: buildPropertyCards(properties.commercial) };
  if (m.includes('price') || m.includes('cost') || m.includes('how much'))
    return { text: '💰 **Our Price Range:**\n\n🏡 Houses: $150K – $3M\n🏢 Rent: $600 – $5K/mo\n🏪 Commercial: from $2K/mo\n💎 Luxury: $1M+\n\nWhat is your budget?' };
  if (m.includes('hi') || m.includes('hello'))
    return { text: '👋 Welcome to **LuxuryHomes**! I can help find houses, apartments, villas, and commercial spaces. What are you looking for?' };
  return { text: 'I can help find:\n🏡 Houses to buy\n🏢 Apartments to rent\n💎 Luxury villas\n🏪 Commercial spaces\n\nTell me your budget and needs!' };
}

// ---- Send ----
function send() {
  var input = document.getElementById('ci');
  var msg = input.value.trim();
  if (!msg) return;
  document.getElementById('qr').style.display = 'none';
  input.value = '';
  addMessage(msg, true);
  showTyping();
  var r = getReply(msg);
  setTimeout(function() {
    removeTyping();
    addMessage(r.text, false, r.extra || '');
  }, 1000);
}

function sq(msg) { document.getElementById('ci').value = msg; send(); }
document.getElementById('ci').addEventListener('keypress', function(e) { if (e.key === 'Enter') send(); });
document.getElementById('hamBtn').addEventListener('click', function() { document.getElementById('mobMenu').classList.toggle('open'); });
window.addEventListener('load', function() {
  setTimeout(function() {
    addMessage(
      '👋 Welcome to **LuxuryHomes Real Estate**! 🏠\n\nI can help find the perfect property for you!\n\n🏡 Houses | 🏢 Apartments | 💎 Luxury | 🏪 Commercial\n\nWhat are you looking for? ✨', false
    );
  }, 600);
});
