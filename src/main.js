import './style.css'
import { createIcons, icons } from 'lucide'

const SERVER_IP = 'Craftlandtr.aternos.me'
const SERVER_VERSION = '1.21.11'

const icon = (name, size = 18) => `<i data-lucide="${name}" style="width:${size}px;height:${size}px"></i>`

const navItems = [
  ['ana-sayfa', 'Ana Sayfa'],
  ['siralamalar', 'Sıralamalar'],
  ['duyurular', 'Duyurular'],
  ['kurallar', 'Kurallar'],
  ['destek', 'Destek'],
  ['basvuru', 'Başvuru']
]

const app = document.querySelector('#app')

function shell(content) {
  return `
    <div class="noise"></div>
    <header class="topbar">
      <a class="brand" href="#ana-sayfa" aria-label="CraftLandTR ana sayfa">
        <span class="brand-mark">${icon('box', 24)}</span>
        <span><strong>CRAFTLAND</strong><em>TR</em></span>
      </a>
      <nav class="desktop-nav" aria-label="Ana navigasyon">
        ${navItems.map(([route, label]) => `<a href="#${route}" data-route="${route}">${label}</a>`).join('')}
      </nav>
      <div class="nav-actions">
        <button class="icon-btn" id="themeBtn" aria-label="Işığı değiştir">${icon('sun', 18)}</button>
        <button class="join-btn" id="joinTop" type="button"><span>Şimdi Katıl</span>${icon('arrow-up-right', 17)}</button>
        <button class="menu-btn" id="menuBtn" aria-label="Menüyü aç">${icon('menu', 21)}</button>
      </div>
    </header>
    <div class="mobile-menu" id="mobileMenu">
      ${navItems.map(([route, label]) => `<a href="#${route}" data-route="${route}"><span>${label}</span>${icon('chevron-right', 16)}</a>`).join('')}
      <a href="#yönetim"><span>Yönetim Paneli</span>${icon('chevron-right', 16)}</a>
    </div>
    <main>${content}</main>
    ${footer()}
    <div class="toast" id="toast">${icon('check-circle-2', 18)}<span>IP adresi başarıyla kopyalandı!</span></div>
  `
}

function footer() {
  return `
    <footer class="footer">
      <div class="footer-grid">
        <div class="footer-brand">
          <a class="brand" href="#ana-sayfa"><span class="brand-mark">${icon('box', 24)}</span><span><strong>CRAFTLAND</strong><em>TR</em></span></a>
          <p>Macera burada başlar.</p>
          <div class="social-row">
            <a href="#" aria-label="Discord">${icon('message-circle', 18)}</a>
            <a href="#" aria-label="YouTube">${icon('youtube', 18)}</a>
            <a href="#" aria-label="Instagram">${icon('instagram', 18)}</a>
          </div>
        </div>
        <div>
          <h4>Keşfet</h4>
          <a href="#ana-sayfa">Ana Sayfa</a>
          <a href="#siralamalar">Sıralamalar</a>
          <a href="#duyurular">Duyurular</a>
        </div>
        <div>
          <h4>Topluluk</h4>
          <a href="#kurallar">Kurallar</a>
          <a href="#destek">Destek</a>
          <a href="#basvuru">Yetkili Başvurusu</a>
          <a href="#şikayet">Şikayet Sistemi</a>
        </div>
        <div class="footer-server">
          <h4>Sunucu</h4>
          <span>${SERVER_IP}</span>
          <span>Minecraft Java Edition</span>
          <span>Sürüm ${SERVER_VERSION}</span>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2026 CraftLandTR. Tüm hakları saklıdır.</span>
        <a href="#gizlilik">Gizlilik Politikası</a>
      </div>
    </footer>`
}

function homePage() {
  return `
    <section class="hero-section">
      <div class="hero-bg"></div>
      <div class="hero-grid"></div>
      <div class="particles" id="particles"></div>
      <div class="hero-content">
        <div class="live-chip"><span></span><b id="heroStatusText">SUNUCU DURUMU SORGULANIYOR</b></div>
        <h1><span>CRAFTLAND</span><em>TR</em></h1>
        <h2>Macera Burada Başlar.</h2>
        <p>Yeni dünyalar keşfet, kendi hikâyeni yaz ve CraftLandTR<br class="desktop-break"> topluluğunun bir parçası ol!</p>
        <div class="hero-actions">
          <button class="primary-btn" id="joinHero">${icon('gamepad-2', 20)}<span>SUNUCUYA KATIL</span></button>
          <a class="ghost-btn" href="#oyun-modlari">${icon('compass', 20)}<span>KEŞFETMEYE BAŞLA</span></a>
        </div>
      </div>
      <div class="hero-orb orb-one"></div>
      <div class="hero-orb orb-two"></div>
      <a class="scroll-cue" href="#sunucu"><span></span>KEŞFET</a>
    </section>

    <section class="server-strip" id="sunucu">
      <div class="server-main">
        <div class="server-status" id="statusBadge"><span class="status-dot"></span><b id="statusState">Sorgulanıyor</b></div>
        <div class="server-ip">
          <small>SUNUCU ADRESİ</small>
          <strong>${SERVER_IP}</strong>
        </div>
      </div>
      <div class="server-info">
        <div><small>OYUNCULAR</small><strong id="playerCount">— / —</strong></div>
        <div><small>SÜRÜM</small><strong>${SERVER_VERSION}</strong></div>
        <div><small>PLATFORM</small><strong>Java Edition</strong></div>
      </div>
      <button class="copy-btn" id="copyIp">${icon('copy', 18)}<span>IP ADRESİNİ KOPYALA</span></button>
    </section>

    <section class="section modes-section" id="oyun-modlari">
      <div class="section-heading">
        <div><span class="eyebrow">OYUN DÜNYASI</span><h2>Bir macera seç</h2></div>
        <p>Oyunun kendi kurallarınla yeniden başlıyor.</p>
      </div>
      <article class="mode-card">
        <div class="mode-art">
          <div class="mode-fog"></div>
          <span class="mode-number">01</span>
          <span class="mode-label">ÖNE ÇIKAN MOD</span>
        </div>
        <div class="mode-copy">
          <div class="mode-icon">${icon('mountain-snow', 26)}</div>
          <span class="mode-kicker">CLASSIC SURVIVAL</span>
          <h3>SMP Dünyası</h3>
          <p>Vanilla ruhunu topluluk deneyimiyle birleştiren, keşfedilmeyi bekleyen uçsuz bucaksız bir dünya.</p>
          <div class="feature-list">
            <span>${icon('shield-check', 16)} Güvenli oluşumlar</span>
            <span>${icon('users', 16)} Aktif topluluk</span>
            <span>${icon('sparkles', 16)} Ekonomi sistemi</span>
          </div>
          <button class="mode-btn" id="joinMode">Sunucuya Katıl ${icon('arrow-right', 17)}</button>
        </div>
      </article>
    </section>

    <section class="section world-section">
      <div class="world-visual">
        <div class="world-frame"></div>
        <div class="world-card"><span>DÜNYA</span><strong>Yeni sezon</strong><small>Keşfedilmeyi bekliyor</small></div>
      </div>
      <div class="world-copy">
        <span class="eyebrow">GERÇEK TEPKİLER</span>
        <h2>Birlikte inşa et.<br><em>Birlikte hatırla.</em></h2>
        <p>CraftLandTR'de her yolculuk kendi hikâyeni yaratır. Güvenli ekonomi, ölçeklenebilir dönemler ve oyuncularla büyüyen bir dünya seni bekliyor.</p>
        <div class="world-stats">
          <div><strong id="worldStatus">Çevrimiçi</strong><span>Sunucu</span></div>
          <div><strong>Java</strong><span>Platform</span></div>
          <div><strong>TR</strong><span>Bölge</span></div>
        </div>
      </div>
    </section>

    <section class="section rankings-preview">
      <div class="section-heading">
        <div><span class="eyebrow">OYUNCU BAŞARILARI</span><h2>Bu sezonun zirvesi</h2></div>
        <a href="#siralamalar">Tüm sıralamalar ${icon('arrow-right', 16)}</a>
      </div>
      <div class="podium-preview">
        ${rankingPreview()}
      </div>
      <div class="ranking-note">${icon('database', 16)} <span>Oyuncu verileri oyundan gelen API ile güncellenir.</span></div>
    </section>
  `
}

function rankingPreview() {
  return [2,1,3].map((rank, i) => `
    <div class="podium-player rank-${rank}">
      <div class="crown">${rank === 1 ? icon('crown', 19) : ''}</div>
      <div class="head-placeholder">${icon('user-round', rank === 1 ? 42 : 34)}</div>
      <span class="podium-rank">${rank}</span>
      <strong>Veri bekleniyor</strong>
      <small>İstatistik yok</small>
    </div>
  `).join('')
}

function rankingsPage() {
  const categories = ['En Zengin Oyuncular', 'En Fazla Öldürme', 'En Fazla Oyun Süresi', 'En Yüksek Seviye']
  return pageHero('OYUNCU BAŞARILARI', 'Sıralamalar', 'Zirvenin mücadelesini izle.')
    + `<section class="section inner-page"><div class="ranking-tabs">${categories.map((c,i)=>`<button class="${i===0?'active':''}" data-category="${i}">${c}</button>`).join('')}</div>
    <div class="empty-ranking"><div class="empty-icon">${icon('trophy', 38)}</div><h3>Sıralama verisi henüz bağlanmadı</h3><p>Gerçek oyuncu istatistikleri sunucudan gönderildiğinde burada görüntülenecek.</p></div></section>`
}

function announcementsPage() {
  const items = [
    ['Sezon 01 Açıldı', 'Yeni dünya, yeni ekonomiler ve yepyeni keşif rotaları artık hazır. İlk iseniz avantajlı olun.','SISTEM','18 Ara 2026'],
    ['SMP Kuralları Güncellendi', 'Oyuncu güvenliği ve topluluk standartlarını kapsayan güncel kuralları inceleyin.','DUYURU','12 Ara 2026']
  ]
  return pageHero('TOPLULUK DUYURU PANOSU', 'Duyurular', 'Gelişmelerden ve sezon açılışlarından haberdar ol.')
    + `<section class="section inner-page"><div class="announcement-list">${items.map(([title,body,cat,date])=>`
      <article class="announcement-card"><div class="announcement-art"><span>${cat}</span></div><div><time>${date}</time><h3>${title}</h3><p>${body}</p><button class="text-btn">Detayı Gör ${icon('arrow-right',16)}</button></div></article>`).join('')}</div></section>`
}

function rulesPage() {
  const sections = [
    ['Genel Kurallar','Toplulukta saygılı davranmak, haksız avantaj kullanmamak ve yetkililerin yönlendirmelerine uymak.'],
    ['Sohbet Kuralları','Taciz, spam, ırkçı veya nefret içeren dil, reklam ve dolandırıcılık yasaktır.'],
    ['Oyun Kuralları','X-ray, kasıtlı sunucu sömürüsü, unfair avantaj ve diğer oyuncuların deneyimini bozma yasaktır.'],
    ['Hile Kuralları','Otomatik tıklama, mod asistleri, görünmezlik açıkları ve izin almayan istemci değişiklikleri yasaktır.'],
    ['Ceza Sistemi','Cezalar ihlal sıklığına ve etkisine göre uyarı, geçici yasak veya kalıcı yasak şeklinde uygulanır.']
  ]
  return pageHero('TOPLULUK STANDARTLARI', 'Kurallar', 'Adil, güvenli ve eğlenceli bir dünya için.')
    + `<section class="section inner-page"><div class="rules-layout"><aside>${sections.map((x,i)=>`<button class="${i===0?'active':''}" data-rule="${i}">${String(i+1).padStart(2,'0')} ${x[0]}</button>`).join('')}</aside><div class="rules-content">${sections.map((x,i)=>`<article class="${i===0?'active':''}" id="rule-${i}"><span>BÖLÜM ${String(i+1).padStart(2,'0')}</span><h3>${x[0]}</h3><p>${x[1]}</p><ul><li>${icon('check',15)} Kuralları ihlal eden davranışlardan uzak dur.</li><li>${icon('check',15)} Şüpheniz varsa destek üzerinden yetkiliye danışın.</li><li>${icon('check',15)} Kanıtlı ve saygılı raporlar hızlı incelenir.</li></ul></article>`).join('')}</div></div></section>`
}

function supportPage() {
  return pageHero('OYUNCU DESTEK MERKEZİ', 'Destek', 'Sorunun için özel bir destek süreci başlat.')
    + `<section class="section inner-page"><div class="support-layout"><div class="support-info"><span class="eyebrow">KİŞİSEL TALEP</span><h2>Nasıl yardımcı olabiliriz?</h2><p>Destek talepleriniz özel görünür ve yalnızca yetkili ekip tarafından işlenir.</p><div class="support-steps"><div><b>01</b><span><strong>Talep oluştur</strong><small>Konuyu ve açıklamayı ekle.</small></span></div><div><b>02</b><span><strong>Yetkili incelemesi</strong><small>Ekibimiz talebini inceler.</small></span></div><div><b>03</b><span><strong>Güvenli mesajlaşma</strong><small>Güncellemeleri takip et.</small></span></div></div></div>
    <form class="form-card" id="supportForm"><h3>Destek talebi aç</h3><div class="field"><label>Minecraft kullanıcı adı</label><input required name="username" placeholder="OyuncuAdın"></div><div class="field"><label>Konu</label><select name="topic"><option>Hesap veya giriş sorunu</option><option>Oyuncu veya yetkili şikayeti</option><option>Sunucu hatası</option><option>Diğer</option></select></div><div class="field"><label>Açıklama</label><textarea required name="description" rows="5" placeholder="Sorunu mümkün olduğunca ayrıntılı açıklayın..."></textarea></div><button class="primary-btn wide" type="submit">${icon('send',17)} Talebi Gönder</button><small class="privacy-note">${icon('lock',14)} Kayıtlar yalnızca bağlı yönetim sistemiyle yetkililere açılır.</small></form></div></section>`
}

function applicationPage() {
  return pageHero('EKİBE KATIL', 'Yetkili Başvurusu', 'Topluluğun bir sonraki büyümesini birlikte planla.')
    + `<section class="section inner-page"><div class="application-layout"><div class="role-cards">${[['guide','Rehber','Oyunculara yol gösterir'],['moderator','Moderatör','Topluluk güvenini korur'],['admin','Admin','Sunucu altyapısını yönetir'],['creator','İçerik Üreticisi','Etkinlikler ve görseller üretir']].map(([id,title,desc])=>`<label class="role-card"><input type="radio" name="roleVisual" value="${title}" ${title==='Rehber'?'checked':''}><span>${icon(id==='creator'?'clapperboard':id==='admin'?'shield':'user-check',22)}</span><strong>${title}</strong><small>${desc}</small></label>`).join('')}</div>
    <form class="form-card" id="applicationForm"><h3>Başvuru formu</h3><div class="field-row"><div class="field"><label>Minecraft kullanıcı adı</label><input required name="username" placeholder="OyuncuAdın"></div><div class="field"><label>Yaş</label><input required name="age" type="number" min="13" max="99" placeholder="18"></div></div><div class="field"><label>Başvuru kategorisi</label><select name="category"><option>Rehber</option><option>Moderatör</option><option>Admin</option><option>İçerik Üreticisi</option></select></div><div class="field"><label>Deneyim</label><textarea required name="experience" rows="3" placeholder="Sunucu ve topluluk deneyimin..."></textarea></div><div class="field"><label>Başvuru açıklaması</label><textarea required name="description" rows="5" placeholder="Neden ekibimize katılmalısın?"></textarea></div><button class="primary-btn wide" type="submit">${icon('send',17)} Başvuruyu Gönder</button></form></div></section>`
}

function complaintPage() {
  return pageHero('GÜVENLİ RAPORLAMA', 'Şikayet Sistemi', 'Sorunları kanıtla, yetkili ekip incelesin.')
    + `<section class="section inner-page"><form class="form-card complaint-form" id="complaintForm"><div class="field-row"><div class="field"><label>Şikayet edilen kişi</label><input required name="target" placeholder="Oyuncu veya yetkili adı"></div><div class="field"><label>Kategori</label><select name="category"><option>Oyuncu Davranışı</option><option>Hile Kullanımı</option><option>Yetkili Şikayeti</option><option>Dolandırıcılık</option></select></div></div><div class="field"><label>Açıklama</label><textarea required name="description" rows="6" placeholder="Olayı tarih, saat ve ayrıntılarıyla açıklayın..."></textarea></div><div class="field"><label>Kanıt bağlantısı</label><input name="proof" type="url" placeholder="https://"></div><div class="private-alert">${icon('shield-check',20)}<span><strong>Gizlilik korumalı talep</strong><small>Bu form yetkili ekip dışındaki kişiler tarafından görüntülenemez.</small></span></div><button class="primary-btn wide" type="submit">${icon('flag',17)} Şikayet Oluştur</button></form></section>`
}

function privacyPage() {
  return pageHero('VERİ GÜVENLİĞİ', 'Gizlilik Politikası', 'Bilgilerin nasıl işlendiğini şeffaf biçimde incele.')
    + `<section class="section inner-page prose-page"><h2>Bilgi ve gizlilik</h2><p>CraftLandTR arayüzü GitHub Pages üzerinde statik olarak yayınlanabilir. Destek, başvuru ve şikayet formları bu kurulumda tarayıcıya bağlı demo kayıt olarak tutulur. Gerçek kullanıcı hesabı, yetki kontrolü ve kalıcı veri için Firebase veya Supabase yapılandırması gerekir.</p><h3>Sunucu durumu</h3><p>Çevrimiçi oyuncu bilgisi mcsrvstat.us açık API'si üzerinden sorgulanır. API kullanılabilir değilse durum bilinmeyen olarak gösterilir; sahte oyuncu sayısı üretilmez.</p><h3>API anahtarları</h3><p>Gizli servis anahtarları veya yönetici kimlik bilgileri frontend koduna eklenmemelidir.</p></section>`
}

function adminPage() {
  return `<section class="admin-shell"><aside class="admin-sidebar"><a class="brand" href="#ana-sayfa"><span class="brand-mark">${icon('box',22)}</span><span><strong>CRAFTLAND</strong><em>TR</em></span></a><nav><button class="active">${icon('layout-dashboard',18)} Genel Bakış</button><button>${icon('users',18)} Oyuncular</button><button>${icon('inbox',18)} Başvurular <b id="appCount">0</b></button><button>${icon('shield-alert',18)} Şikayetler</button><button>${icon('message-square-text',18)} Destek Taleplerı</button><button>${icon('megaphone',18)} Duyurular</button><button>${icon('user-cog',18)} Kullanıcılar</button></nav><a class="back-site" href="#ana-sayfa">${icon('arrow-left',16)} Siteye dön</a></aside><div class="admin-main"><header><div><small>YÖNETİM PANELİ</small><h1>Genel Bakış</h1></div><div class="admin-user"><span>Y</span><div><strong>Yetkili Oturumu</strong><small>Demo görünümü</small></div></div></header><div class="admin-config">${icon('info',18)}<span><strong>Backend bağlantısı bekleniyor</strong><small>Bu kurulumda gerçek kullanıcı doğrulama ve kalıcı yönetim verisi aktif değildir.</small></span></div><div class="admin-stats"><article><span>${icon('users',20)}</span><div><small>KAYITLI TALEP</small><strong id="adminTotal">0</strong></div></article><article><span>${icon('inbox',20)}</span><div><small>BAŞVURU</small><strong id="adminApps">0</strong></div></article><article><span>${icon('shield-alert',20)}</span><div><small>ŞİKAYET</small><strong id="adminComplaints">0</strong></div></article><article><span>${icon('message-square-text',20)}</span><div><small>DESTEK</small><strong id="adminSupport">0</strong></div></article></div><div class="admin-grid"><article><div class="panel-title"><h3>Son Talepler</h3><button>${icon('ellipsis',18)}</button></div><div id="recentRequests" class="recent-list"></div></article><article><div class="panel-title"><h3>Sunucu Durumu</h3><span class="mini-status" id="adminStatus">Sorgulanıyor</span></div><div class="server-chart"><div class="chart-bars"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><div><span>Aktif oyuncu</span><strong id="adminPlayers">—</strong></div></div></article></div></section>`
}

function profilePage() {
  const name = location.hash.split('/')[1] || 'Oyuncu'
  return pageHero('OYUNCU PROFİLİ', name, 'CraftLandTR topluluk kartı')
    + `<section class="section inner-page profile-layout"><aside class="profile-card"><div class="profile-head"><div class="minecraft-avatar">${icon('user-round',56)}</div><div><span>OYUNCU</span><h2>${name}</h2></div></div><div class="profile-meta"><div><small>RÜTBE</small><strong>Oyuncu</strong></div><div><small>KATILMA</small><strong>Veri bekleniyor</strong></div></div></aside><div class="profile-stats"><article><span>OYUN SÜRESİ</span><strong>—</strong></article><article><span>SEVİYE</span><strong>—</strong></article><article><span>ÖLDÜRMELER</span><strong>—</strong></article><article><span>ZENGİNLİK</span><strong>—</strong></article></div></section>`
}

function pageHero(kicker, title, subtitle) {
  return `<section class="page-hero"><div class="page-hero-bg"></div><div class="page-hero-grid"></div><div><span class="eyebrow">${kicker}</span><h1>${title}</h1><p>${subtitle}</p></div></section>`
}

function route() {
  const hash = location.hash.slice(1) || 'ana-sayfa'
  const [page, param] = hash.split('/')
  const pages = {
    'ana-sayfa': homePage,
    'oyun-modlari': homePage,
    'siralamalar': rankingsPage,
    'duyurular': announcementsPage,
    'kurallar': rulesPage,
    'destek': supportPage,
    'basvuru': applicationPage,
    'şikayet': complaintPage,
    'gizlilik': privacyPage,
    'yönetim': adminPage,
    'profil': profilePage
  }
  app.innerHTML = shell((pages[page] || homePage)(param))
  document.documentElement.scrollTo({top:0,behavior:'instant'})
  createIcons({icons})
  bindGlobal()
  if (page === 'ana-sayfa' || page === 'oyun-modlari') bindHome()
  if (page === 'kurallar') bindRules()
  if (page === 'destek') bindSupport()
  if (page === 'basvuru') bindApplication()
  if (page === 'şikayet') bindComplaint()
  if (page === 'yönetim') bindAdmin()
  if (page === 'siralamalar') bindRankings()
  updateStatus()
  updateActiveNav(page)
}

function bindGlobal() {
  document.querySelector('#menuBtn')?.addEventListener('click', () => document.querySelector('#mobileMenu').classList.toggle('open'))
  document.querySelector('#joinTop')?.addEventListener('click', () => copyIp(true))
  document.querySelector('#themeBtn')?.addEventListener('click', (e) => {
    document.body.classList.toggle('light-touch')
    e.currentTarget.innerHTML = icon(document.body.classList.contains('light-touch') ? 'moon' : 'sun',18)
    createIcons({icons})
  })
  document.querySelectorAll('.mobile-menu a').forEach(a => a.addEventListener('click', () => document.querySelector('#mobileMenu').classList.remove('open')))
}

function bindHome() {
  ;['joinHero','joinMode','copyIp'].forEach(id => document.querySelector(`#${id}`)?.addEventListener('click', () => id === 'copyIp' ? copyIp() : copyIp(true)))
  createParticles()
  const hero = document.querySelector('.hero-section')
  hero?.addEventListener('mousemove', e => {
    const r = hero.getBoundingClientRect()
    hero.style.setProperty('--mx', `${((e.clientX-r.left)/r.width)*100}%`)
    hero.style.setProperty('--my', `${((e.clientY-r.top)/r.height)*100}%`)
  })
}

function createParticles() {
  const el = document.querySelector('#particles')
  if (!el) return
  for (let i=0;i<34;i++) {
    const p=document.createElement('i')
    p.style.left=`${Math.random()*100}%`; p.style.top=`${Math.random()*100}%`
    p.style.animationDelay=`${Math.random()*8}s`; p.style.animationDuration=`${5+Math.random()*7}s`
    el.appendChild(p)
  }
}

async function copyIp(showJoinMessage=false) {
  try { await navigator.clipboard.writeText(SERVER_IP) } catch {}
  const toast=document.querySelector('#toast')
  if (!toast) return
  toast.querySelector('span').textContent = showJoinMessage ? 'Sunucu adresi kopyalandı — Minecraft’a yapıştır!' : 'IP adresi başarıyla kopyalandı!'
  toast.classList.add('show')
  setTimeout(()=>toast.classList.remove('show'),3000)
}

async function updateStatus() {
  try {
    const res = await fetch(`https://api.mcsrvstat.us/2/${SERVER_IP}`, {cache:'no-store'})
    if (!res.ok) throw new Error('API unavailable')
    const data = await res.json()
    const online = data.online === true
    setStatus(online, online ? data.players?.online : null, online ? data.players?.max : null)
  } catch {
    setStatus(null, null, null)
  }
}

function setStatus(online, players, max) {
  const badge=document.querySelector('#statusBadge')
  const state=document.querySelector('#statusState')
  const heroText=document.querySelector('#heroStatusText')
  const count=document.querySelector('#playerCount')
  const worldStatus=document.querySelector('#worldStatus')
  const adminStatus=document.querySelector('#adminStatus')
  const adminPlayers=document.querySelector('#adminPlayers')
  if (online === true) {
    badge?.classList.add('online'); badge?.classList.remove('offline')
    if(state) state.textContent='SUNUCU ÇEVRİMİÇİ'
    if(heroText) heroText.textContent='SUNUCU ÇEVRİMİÇİ'
    if(count) count.textContent=`${players ?? 0} / ${max ?? 0}`
    if(worldStatus) worldStatus.textContent='Çevrimiçi'
    if(adminStatus) {adminStatus.textContent='Çevrimiçi';adminStatus.className='mini-status online'}
    if(adminPlayers) adminPlayers.textContent=String(players ?? 0)
  } else if (online === false) {
    badge?.classList.add('offline'); badge?.classList.remove('online')
    if(state) state.textContent='SUNUCU ÇEVRIMDIŞI'
    if(heroText) heroText.textContent='SUNUCU ÇEVRIMDIŞI'
    if(count) count.textContent='0 / —'
    if(worldStatus) worldStatus.textContent='Çevrimdışı'
    if(adminStatus) {adminStatus.textContent='Çevrimdışı';adminStatus.className='mini-status offline'}
    if(adminPlayers) adminPlayers.textContent='0'
  } else {
    if(state) state.textContent='DURUM BİLİNMİYOR'
    if(heroText) heroText.textContent='DURUM BİLİNMİYOR'
    if(count) count.textContent='— / —'
    if(worldStatus) worldStatus.textContent='Bilinmiyor'
  }
}

function bindRules() {
  document.querySelectorAll('[data-rule]').forEach(btn => btn.addEventListener('click', () => {
    document.querySelectorAll('[data-rule]').forEach(b=>b.classList.remove('active'))
    document.querySelectorAll('.rules-content article').forEach(a=>a.classList.remove('active'))
    btn.classList.add('active'); document.querySelector(`#rule-${btn.dataset.rule}`)?.classList.add('active')
  }))
}

function saveRequest(type, form) {
  const data = Object.fromEntries(new FormData(form))
  const key = type === 'Başvuru' ? 'craftland_applications' : type === 'Şikayet' ? 'craftland_complaints' : 'craftland_support'
  const records = JSON.parse(localStorage.getItem(key) || '[]')
  records.unshift({id:Date.now(),type,status:'Beklemede',created:new Date().toLocaleDateString('tr-TR'),...data})
  localStorage.setItem(key, JSON.stringify(records))
  form.reset()
  showToast(`${type} başarıyla kaydedildi.`, 'check-circle-2')
}

function showToast(message, iconName='check-circle-2') {
  const toast=document.querySelector('#toast')
  if(!toast)return
  toast.innerHTML=`${icon(iconName,18)}<span>${message}</span>`; toast.classList.add('show')
  setTimeout(()=>toast.classList.remove('show'),3000); createIcons({icons})
}

function bindSupport(){document.querySelector('#supportForm')?.addEventListener('submit',e=>{e.preventDefault();saveRequest('Destek',e.currentTarget)})}
function bindApplication(){
  const form=document.querySelector('#applicationForm')
  form?.addEventListener('submit',e=>{e.preventDefault();saveRequest('Başvuru',e.currentTarget)})
  document.querySelectorAll('.role-card input').forEach(input=>input.addEventListener('change',()=>{
    const category=form?.querySelector('[name="category"]')
    if(category) category.value=input.value
  }))
}
function bindComplaint(){document.querySelector('#complaintForm')?.addEventListener('submit',e=>{e.preventDefault();saveRequest('Şikayet',e.currentTarget)})}
function bindRankings(){document.querySelectorAll('[data-category]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-category]').forEach(x=>x.classList.remove('active'));b.classList.add('active')}))}

function bindAdmin() {
  const apps=JSON.parse(localStorage.getItem('craftland_applications')||'[]')
  const complaints=JSON.parse(localStorage.getItem('craftland_complaints')||'[]')
  const support=JSON.parse(localStorage.getItem('craftland_support')||'[]')
  const all=[...apps.map(x=>({...x,type:'Başvuru'})),...complaints.map(x=>({...x,type:'Şikayet'})),...support.map(x=>({...x,type:'Destek'}))]
  document.querySelector('#adminApps').textContent=apps.length
  document.querySelector('#adminComplaints').textContent=complaints.length
  document.querySelector('#adminSupport').textContent=support.length
  document.querySelector('#adminTotal').textContent=all.length
  document.querySelector('#appCount').textContent=apps.length
  const list=document.querySelector('#recentRequests')
  list.innerHTML=all.length ? all.slice(0,5).map(r=>`<div class="recent-item"><span>${icon(r.type==='Başvuru'?'inbox':r.type==='Şikayet'?'shield-alert':'message-square-text',17)}</span><div><strong>${r.type}</strong><small>${r.username||r.target||'Talep'} · ${r.created}</small></div><em>${r.status}</em></div>`).join('') : `<div class="empty-admin"><p>Henüz kayıtlı talep yok.</p></div>`
}

function updateActiveNav(page) {
  document.querySelectorAll('[data-route]').forEach(a => a.classList.toggle('active',a.dataset.route===page))
}

window.addEventListener('hashchange',route)
route()
