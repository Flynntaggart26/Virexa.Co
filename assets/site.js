
const translations = {
  en: {
    'nav.services':'Services','nav.why':'Why Virexa','nav.process':'Process','nav.contact':'Contact','nav.cta':'Start Project',
    'hero.badge':'Available for new projects',
    'hero.line1':'Building','hero.highlight':'Digital Experiences','hero.line2':'That Help Businesses Grow.',
    'hero.lead':'We create premium websites, AI visuals, professional photo editing, QR code systems, and digital support for modern businesses.',
    'hero.cta1':'Start Your Project','hero.cta2':'View Services',
    'hero.fc1.label':'Delivered','hero.fc1.value':'100+ Projects','hero.fc2.label':'Rated','hero.fc3.label':'Support','hero.fc3.value':'24/7 Available',
    'trusted.label':'Trusted by modern brands',
    'services.tag':'What We Do','services.title':'Services built for growth','services.sub':'A focused suite of premium digital services designed to elevate your brand and accelerate results.',
    'why.tag':'Why Virexa','why.title':'Built different. Built better.','why.sub':'Five principles that define how we work and the results we deliver.',
    'process.tag':'Our Process','process.title':'How we bring ideas to life','process.sub':'A proven five-step workflow that turns vision into measurable results.',
    'stats.s1':'Projects Delivered','stats.s2':'Client Satisfaction %','stats.s3':'Support Available','stats.s4':'Core Services',
    'faq.tag':'FAQ','faq.title':'Common questions','faq.sub':'Everything you need to know before starting a project with us.',
    'contact.tag':'Get In Touch','contact.title':'Let\'s build something great','contact.sub':'Ready to elevate your digital presence? Reach out and let\'s talk.',
    'contact.heading':'Start a conversation','contact.lead':'Whether you have a clear project in mind or just an idea, we\'d love to hear from you. Our team responds within 24 hours.',
    'contact.email.label':'Email','contact.phone.label':'Phone',
    'contact.form.name':'Your name','contact.form.email':'Email address','contact.form.service':'Service interested in','contact.form.message':'Tell us about your project','contact.form.submit':'Send Message',
    'footer.desc':'Digital solutions that drive results. Premium design, development, and modern technology for ambitious brands.',
    'footer.company':'Company','footer.services':'Services','footer.contact':'Contact','footer.rights':'All rights reserved.','footer.crafted':'Crafted with precision.',
    'modal.cta':'Start This Project','modal.close':'Close'
  },
  tr: {
    'nav.services':'Hizmetler','nav.why':'Neden Virexa','nav.process':'Süreç','nav.contact':'İletişim','nav.cta':'Proje Başlat',
    'hero.badge':'Yeni projeler için müsait',
    'hero.line1':'İşletmelerin Büyümesine','hero.highlight':'Dijital Deneyimler','hero.line2':'Yardımcı Olan Çözümler.',
    'hero.lead':'Modern işletmeler için premium web siteleri, AI görseller, profesyonel fotoğraf düzenleme, QR kod sistemleri ve dijital destek sunuyoruz.',
    'hero.cta1':'Projenizi Başlatın','hero.cta2':'Hizmetleri Gör',
    'hero.fc1.label':'Teslim Edildi','hero.fc1.value':'100+ Proje','hero.fc2.label':'Puan','hero.fc3.label':'Destek','hero.fc3.value':'7/24 Aktif',
    'trusted.label':'Modern markaların tercihi',
    'services.tag':'Ne Yapıyoruz','services.title':'Büyüme için tasarlanmış hizmetler','services.sub':'Markanızı yükseltmek ve sonuçları hızlandırmak için özenle hazırlanmış premium dijital hizmet paketi.',
    'why.tag':'Neden Virexa','why.title':'Farklı inşa ettik. Daha iyi inşa ettik.','why.sub':'Nasıl çalıştığımızı ve sunduğumuz sonuçları tanımlayan beş ilke.',
    'process.tag':'Çalışma Sürecimiz','process.title':'Fikirleri hayata nasıl geçiriyoruz','process.sub':'Vizyonu ölçülebilir sonuçlara dönüştüren kanıtlanmış beş adımlı iş akışı.',
    'stats.s1':'Teslim Edilen Proje','stats.s2':'Müşteri Memnuniyeti %','stats.s3':'Destek Hizmeti','stats.s4':'Temel Hizmet',
    'faq.tag':'SSS','faq.title':'Sık sorulan sorular','faq.sub':'Bizimle projeye başlamadan önce bilmeniz gereken her şey.',
    'contact.tag':'İletişime Geçin','contact.title':'Harika bir şey inşa edelim','contact.sub':'Dijital varlığınızı yükseltmeye hazır mısınız? Bize ulaşın, konuşalım.',
    'contact.heading':'Bir konuşma başlatın','contact.lead':'Aklınızda net bir proje ya da sadece bir fikir olsun, sizden duymak isteriz. Ekibimiz 24 saat içinde dönüş yapar.',
    'contact.email.label':'E-posta','contact.phone.label':'Telefon',
    'contact.form.name':'Adınız','contact.form.email':'E-posta adresi','contact.form.service':'İlgilendiğiniz hizmet','contact.form.message':'Projeniz hakkında bilgi verin','contact.form.submit':'Mesaj Gönder',
    'footer.desc':'Sonuç getiren dijital çözümler. İddialı markalar için premium tasarım, geliştirme ve modern teknoloji.',
    'footer.company':'Şirket','footer.services':'Hizmetler','footer.contact':'İletişim','footer.rights':'Tüm hakları saklıdır.','footer.crafted':'Özenle hazırlandı.',
    'modal.cta':'Bu Projeye Başla','modal.close':'Kapat'
  }
};

const services = [
  {icon:'<rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>',title:{en:'Website Design & Development',tr:'Web Site Tasarımı & Geliştirme'},desc:{en:'Premium, responsive websites crafted with precision. From landing pages to full business platforms — built to convert.',tr:'Hassasiyetle hazırlanmış premium, duyarlı web siteleri. Açılış sayfalarından tam ölçekli iş platformlarına — dönüşüm odaklı.'},tags:{en:['Responsive','Landing Pages','UI/UX','SEO'],tr:['Duyarlı','Açılış Sayfası','UI/UX','SEO']},modal:{subtitle:{en:'End-to-end web solutions',tr:'Uçtan uca web çözümleri'},lead:{en:'We design and develop websites that don\'t just look beautiful — they perform. Every project is built from the ground up with conversion, speed, and brand identity in mind.',tr:'Sadece güzel görünmeyen — aynı zamanda performans gösteren web siteleri tasarlıyor ve geliştiriyoruz. Her proje, dönüşüm, hız ve marka kimliği gözetilerek sıfırdan inşa edilir.'},features:{en:['Fully responsive across every device and screen size','Custom UI/UX design tailored to your brand identity','SEO-optimized structure for better search visibility','Fast loading performance with modern frameworks','Landing pages, business sites, and portfolios'],tr:['Her cihaz ve ekran boyutunda tam uyumlu','Marka kimliğinize özel UI/UX tasarımı','Daha iyi arama görünürlüğü için SEO uyumlu yapı','Modern framework\'lerle hızlı yükleme performansı','Açılış sayfaları, kurumsal siteler ve portfolyolar']}}},
  {icon:'<path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>',title:{en:'AI Image Generation',tr:'AI Görsel Üretimi'},desc:{en:'Stunning AI-generated visuals for marketing, product concepts, posters, and social media — tailored to your brand.',tr:'Pazarlama, ürün konseptleri, posterler ve sosyal medya için markanıza özel çarpıcı AI görselleri.'},tags:{en:['Marketing Visuals','Posters','Social Media'],tr:['Pazarlama Görselleri','Posterler','Sosyal Medya']},modal:{subtitle:{en:'Next-gen visual creation',tr:'Yeni nesil görsel oluşturma'},lead:{en:'Our AI image generation service creates stunning, on-brand visuals in a fraction of the time traditional production would take. Perfect for campaigns, product concepts, and social content.',tr:'AI görsel üretim hizmetimiz, geleneksel prodüksiyonun çok kısa bir sürede çarpıcı ve markanıza uygun görseller oluşturur. Kampanyalar, ürün konseptleri ve sosyal içerikler için idealdir.'},features:{en:['AI-generated marketing visuals tailored to your brand','Product concept imagery before physical production','High-impact posters for campaigns and events','Social media graphics optimized for every platform','Fast turnaround with unlimited creative exploration'],tr:['Markanıza özel AI pazarlama görselleri','Fiziksel üretim öncesi ürün konsept görselleri','Kampanya ve etkinlikler için etkileyici posterler','Her platform için optimize edilmiş sosyal medya görselleri','Sınırsız yaratlı keşfi ile hızlı teslim']}}},
  {icon:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>',title:{en:'Photo Editing',tr:'Fotoğraf Düzenleme'},desc:{en:'Professional retouching, background removal, product enhancement, and image restoration — pixel-perfect results.',tr:'Profesyonel rötuş, arka plan kaldırma, ürün geliştirme ve görüntü restorasyonu — piksel mükemmelliğinde sonuçlar.'},tags:{en:['Retouching','Background Removal','Restoration'],tr:['Rötuş','Arka Plan Kaldırma','Restorasyon']},modal:{subtitle:{en:'Pixel-perfect editing',tr:'Piksel mükemmelliğinde düzenleme'},lead:{en:'From subtle retouching to complete image restoration, our photo editing service delivers polished, professional results that elevate your visual content.',tr:'Hafif rötuştan tam görüntü restorasyonuna, fotoğraf düzenleme hizmetimiz görsel içeriğinizi yükselten cilalı, profesyonel sonuçlar sunar.'},features:{en:['Professional retouching for portraits and products','Clean background removal with precision edges','Product enhancement for e-commerce and catalogs','Vintage and damaged photo restoration','Consistent style across entire image libraries'],tr:['Portre ve ürünler için profesyonel rötuş','Hassas kenarlarla temiz arka plan kaldırma','E-ticaret ve kataloglar için ürün iyileştirme','Eski ve hasarlı fotoğrafların restorasyonu','Tüm görsel kütüphanelerinde tutarlı stil']}}},
  {icon:'<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>',title:{en:'QR Code Solutions',tr:'QR Kod Çözümleri'},desc:{en:'Smart QR systems for restaurants, businesses, and marketing. Custom branded designs that integrate seamlessly.',tr:'Restoranlar, işletmeler ve pazarlama için akıllı QR sistemleri. Kusursuz entegre olan özel marka tasarımları.'},tags:{en:['QR Menus','Branded Codes','Marketing'],tr:['QR Menü','Markalı Kodlar','Pazarlama']},modal:{subtitle:{en:'Smart digital access',tr:'Akıllı dijital erişim'},lead:{en:'Our QR code solutions turn physical touchpoints into digital experiences. From restaurant menus to marketing campaigns, we build systems that work beautifully and scale with your business.',tr:'QR kod çözümlerimiz fiziksel temas noktalarını dijital deneyimlere dönüştürür. Restoran menülerinden pazarlama kampanyalarına, işletmenizle birlikte ölçeklenen güzel çalışan sistemler kuruyoruz.'},features:{en:['Digital QR menus for restaurants and cafes','Business QR codes linking to sites, contacts, or WiFi','Custom branded QR designs matching your identity','Marketing QR systems with tracking and analytics','Print-ready files for menus, cards, and packaging'],tr:['Restoran ve kafeler için dijital QR menüler','Siteler, kişiler veya WiFi\'ye bağlanan işletme QR kodları','Kimliğinizle eşleşen özel marka QR tasarımları','İzleme ve analitik içeren pazarlama QR sistemleri','Menüler, kartlar ve ambalajlar için baskıya hazır dosyalar']}}},
  {icon:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',title:{en:'Digital Support',tr:'Dijital Destek'},desc:{en:'Ongoing website maintenance, technical support, updates, and digital consulting to keep your business running smoothly.',tr:'İşletmenizin sorunsuz çalışmasını sağlamak için sürekli web sitesi bakımı, teknik destek, güncellemeler ve dijital danışmanlık.'},tags:{en:['Maintenance','Technical Support','Consulting'],tr:['Bakım','Teknik Destek','Danışmanlık']},modal:{subtitle:{en:'Always by your side',tr:'Her zaman yanınızda'},lead:{en:'Launch day is just the beginning. Our digital support service keeps your website secure, updated, and performing at its best — so you can focus on running your business.',tr:'Yayına alma günü sadece başlangıç. Dijital destek hizmetimiz web sitenizi güvenli, güncel ve en iyi performansında tutar — böylece siz işletmenizi yönetmeye odaklanabilirsiniz.'},features:{en:['Ongoing website maintenance and security updates','Technical support whenever you need it','Content and feature updates on demand','Digital consulting to guide your growth','Performance monitoring and optimization'],tr:['Sürekli web sitesi bakımı ve güvenlik güncellemeleri','İhtiyacınız olduğunda teknik destek','İstek üzerine içerik ve özellik güncellemeleri','Büyümenize yön verecek dijital danışmanlık','Performans izleme ve optimizasyon']}}}
];

const whyData = [
  {icon:'<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',title:{en:'Fast Delivery',tr:'Hızlı Teslimat'},desc:{en:'Projects launched on schedule without compromising quality.',tr:'Kaliteden ödün vermeden zamanında yayına alınan projeler.'}},
  {icon:'<path d="M12 2L15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2z"/>',title:{en:'Premium Design',tr:'Premium Tasarım'},desc:{en:'Every pixel considered. Every detail intentional.',tr:'Her piksel düşünüldü. Her detay özenle seçildi.'}},
  {icon:'<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',title:{en:'Modern Technology',tr:'Modern Teknoloji'},desc:{en:'Built with the latest frameworks and best practices.',tr:'En güncel framework\'ler ve en iyi pratiklerle inşa edildi.'}},
  {icon:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',title:{en:'Reliable Support',tr:'Güvenilir Destek'},desc:{en:'24/7 assistance whenever you need us.',tr:'İhtiyacınız olduğunda 7/24 yanınızdayız.'}},
  {icon:'<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>',title:{en:'Customer Focus',tr:'Müşteri Odaklı'},desc:{en:'Your goals drive every decision we make.',tr:'Aldığımız her kararı hedefleriniz yönlendirir.'}}
];

const processData = [
  {title:{en:'Discovery',tr:'Keşif'},desc:{en:'We dive deep into your brand, goals, audience, and competitors. A clear strategy forms the foundation of everything we build.',tr:'Markanıza, hedeflerinize, kitlenize ve rakiplerinize derinlemesine iniyoruz. Net bir strateji, inşa ettiğimiz her şeyin temelini oluşturur.'}},
  {title:{en:'Design',tr:'Tasarım'},desc:{en:'Wireframes evolve into high-fidelity designs. Every detail is refined until it feels premium, modern, and unmistakably yours.',tr:'Tel kafes taslaklar yüksek sadakatli tasarımlara dönüşür. Her detay, premium, modern ve size özgü hissedilene kadar incelenir.'}},
  {title:{en:'Development',tr:'Geliştirme'},desc:{en:'Clean, performant code brings the design to life. Responsive, accessible, and built with modern standards.',tr:'Temiz, performanslı kod tasarımı hayata geçirir. Duyarlı, erişilebilir ve modern standartlarla inşa edilir.'}},
  {title:{en:'Launch',tr:'Yayına Alma'},desc:{en:'Rigorous testing, optimization, and a smooth deployment. Your project goes live with confidence.',tr:'Titiz test, optimizasyon ve sorunsuz dağıtım. Projeniz güvenle yayına alınır.'}},
  {title:{en:'Support',tr:'Destek'},desc:{en:'We don\'t disappear after launch. Ongoing maintenance, updates, and support keep your project growing.',tr:'Yayından sonra ortadan kaybolmuyoruz. Sürekli bakım, güncellemeler ve destek projenizi büyütmeye devam eder.'}}
];

const faqData = [
  {q:{en:'How long does a typical website project take?',tr:'Tipik bir web sitesi projesi ne kadar sürer?'},a:{en:'Most website projects are completed within 2–4 weeks depending on complexity. Landing pages can be delivered in as little as 5–7 days, while larger platforms may take 6–8 weeks.',tr:'Çoğu web sitesi projesi karmaşıklığa bağlı olarak 2-4 hafta içinde tamamlanır. Açılış sayfaları 5-7 gün gibi kısa sürede teslim edilebilirken, daha büyük platformlar 6-8 hafta sürebilir.'}},
  {q:{en:'Do you offer ongoing support after launch?',tr:'Yayından sonra sürekli destek sunuyor musunuz?'},a:{en:'Absolutely. We offer 24/7 digital support including maintenance, updates, and consulting to keep your project running smoothly long after launch.',tr:'Kesinlikle. Projenizin yayından çok sonra da sorunsuz çalışmasını sağlamak için bakım, güncelleme ve danışmanlık dahil 7/24 dijital destek sunuyoruz.'}},
  {q:{en:'What\'s included in your AI image generation service?',tr:'AI görsel üretim hizmetinize neler dahil?'},a:{en:'We create custom AI-generated marketing visuals, product concepts, posters, and social media graphics tailored to your brand identity and campaign goals.',tr:'Marka kimliğinize ve kampanya hedeflerinize uygun özel AI pazarlama görselleri, ürün konseptleri, posterler ve sosyal medya görselleri oluşturuyoruz.'}},
  {q:{en:'Can I request revisions during the project?',tr:'Proje sırasında revizyon talep edebilir miyim?'},a:{en:'Yes. Every project includes multiple revision rounds. We work closely with you at each stage to make sure the final result exceeds your expectations.',tr:'Evet. Her proje birden fazla revizyon turu içerir. Sonucun beklentilerinizi aşmasını sağlamak için her aşamada sizinle yakın çalışıyoruz.'}},
  {q:{en:'How do I get started with Virexa?',tr:'Virexa ile nasıl başlamış olurum?'},a:{en:'Simply reach out through our contact form, email, or Instagram. We\'ll schedule a discovery call to understand your needs and propose a tailored plan.',tr:'İletişim formumuz, e-posta veya Instagram üzerinden bize ulaşmanız yeterli. İhtiyaçlarınızı anlamak ve özel bir plan önermek için bir keşif görüşmesi planlayacağız.'}}
];

let currentLang = localStorage.getItem('virexa-lang') || 'en';

function renderServices(){
  const grid = document.getElementById('servicesGrid');
  grid.innerHTML = services.map((s,i)=>`
    <div class="service-card reveal ${i%2?'reveal-delay-1':''}" data-service="${i}">
      <div class="service-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${s.icon}</svg></div>
      <h3>${s.title[currentLang]}</h3>
      <p>${s.desc[currentLang]}</p>
      <div class="service-tags">${s.tags[currentLang].map(t=>`<span>${t}</span>`).join('')}</div>
      <span class="service-arrow">${currentLang==='en'?'Learn more':'Daha fazla'} <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg></span>
    </div>
  `).join('');
  attachServiceCards();
  observeReveals();
}

function renderWhy(){
  document.getElementById('whyGrid').innerHTML = whyData.map((w,i)=>`
    <div class="why-card reveal reveal-delay-${i%4+1}">
      <div class="why-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${w.icon}</svg></div>
      <h4>${w.title[currentLang]}</h4>
      <p>${w.desc[currentLang]}</p>
    </div>
  `).join('');
  observeReveals();
}

function renderProcess(){
  document.getElementById('processWrap').innerHTML = `
    <div class="process-line"></div>
    ${processData.map((p,i)=>`
      <div class="process-step reveal">
        <div class="process-num">0${i+1}</div>
        <div class="process-content">
          <h4>${p.title[currentLang]}</h4>
          <p>${p.desc[currentLang]}</p>
        </div>
      </div>
    `).join('')}
  `;
  observeReveals();
}

function renderFaq(){
  document.getElementById('faqWrap').innerHTML = faqData.map((f,i)=>`
    <div class="faq-item reveal">
      <div class="faq-q"><span>${f.q[currentLang]}</span><span class="faq-toggle"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg></span></div>
      <div class="faq-a"><div class="faq-a-inner">${f.a[currentLang]}</div></div>
    </div>
  `).join('');
  document.querySelectorAll('.faq-item').forEach(item=>{
    item.querySelector('.faq-q').addEventListener('click',()=>{
      const wasActive = item.classList.contains('active');
      document.querySelectorAll('.faq-item').forEach(i=>i.classList.remove('active'));
      if(!wasActive) item.classList.add('active');
    });
  });
  observeReveals();
}

function renderFooterServices(){
  document.getElementById('footerServices').innerHTML = services.map((s,i)=>`<li><a href="#services">${s.title[currentLang]}</a></li>`).join('');
}

function setLanguage(lang){
  currentLang = lang;
  localStorage.setItem('virexa-lang',lang);
  document.documentElement.lang = lang;
  document.querySelectorAll('.lang-btn').forEach(b=>b.classList.toggle('active',b.dataset.lang===lang));
  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const key = el.dataset.i18n;
    if(translations[lang][key] !== undefined) {
      const svg = el.querySelector('svg');
      if(svg && el.childNodes.length > 0){
        el.childNodes[0].nodeValue = translations[lang][key];
      } else {
        el.textContent = translations[lang][key];
      }
    }
  });
  renderServices();
  renderWhy();
  renderProcess();
  renderFaq();
  renderFooterServices();
  observeReveals();
}

document.querySelectorAll('.lang-btn').forEach(btn=>{
  btn.addEventListener('click',()=>setLanguage(btn.dataset.lang));
});

const modalOverlay = document.getElementById('modalOverlay');
const modalContent = document.getElementById('modalContent');
const modalClose = document.getElementById('modalClose');

function openModal(index){
  const s = services[index];
  const m = s.modal;
  const t = translations[currentLang];
  modalContent.innerHTML = `
    <div class="modal-icon"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${s.icon}</svg></div>
    <div class="modal-subtitle">${m.subtitle[currentLang]}</div>
    <h3>${s.title[currentLang]}</h3>
    <p class="lead">${m.lead[currentLang]}</p>
    <ul class="modal-features">
      ${m.features[currentLang].map(f=>`<li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg><span>${f}</span></li>`).join('')}
    </ul>
    <div class="modal-cta">
      <a href="#contact" class="btn btn-primary" onclick="closeModal()">${t['modal.cta']}<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg></a>
    </div>
  `;
  modalOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}
function closeModal(){
  modalOverlay.classList.remove('active');
  document.body.style.overflow = '';
}
modalClose.addEventListener('click',closeModal);
modalOverlay.addEventListener('click',e=>{if(e.target===modalOverlay)closeModal()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});

function attachServiceCards(){
  document.querySelectorAll('.service-card').forEach(card=>{
    card.addEventListener('click',()=>openModal(parseInt(card.dataset.service)));
    card.addEventListener('mousemove',e=>{
      const r = card.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      const rx = ((y/r.height)-0.5)*-8;
      const ry = ((x/r.width)-0.5)*8;
      card.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-8px)`;
      card.style.setProperty('--mx',x+'px');
      card.style.setProperty('--my',y+'px');
    });
    card.addEventListener('mouseleave',()=>{card.style.transform=''});
  });
}

const navbar = document.getElementById('navbar');
window.addEventListener('scroll',()=>navbar.classList.toggle('scrolled',window.scrollY>20));
const navToggle = document.getElementById('navToggle'),navLinks = document.getElementById('navLinks');
navToggle.addEventListener('click',()=>navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>navLinks.classList.remove('open')));

let revealObserver;
function observeReveals(){
  if(revealObserver) revealObserver.disconnect();
  revealObserver = new IntersectionObserver(entries=>{
    entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');revealObserver.unobserve(e.target)}});
  },{threshold:0.12,rootMargin:'0px 0px -60px 0px'});
  document.querySelectorAll('.reveal:not(.visible)').forEach(el=>revealObserver.observe(el));
}

const statObserver = new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      const el = entry.target;
      const target = parseInt(el.dataset.target);
      if(!target) return;
      let current = 0;
      const duration = 1800;
      const start = performance.now();
      function tick(now){
        const progress = Math.min((now-start)/duration,1);
        const eased = 1 - Math.pow(1-progress,3);
        current = Math.floor(eased*target);
        el.textContent = current + (target===98?'%':'+');
        if(progress<1) requestAnimationFrame(tick);
        else el.textContent = target + (target===98?'%':'+');
      }
      requestAnimationFrame(tick);
      statObserver.unobserve(el);
    }
  });
},{threshold:0.5});

const heroLogo = document.getElementById('heroLogo');
if(heroLogo){
  document.addEventListener('mousemove',e=>{
    const x = (e.clientX/window.innerWidth-0.5)*40;
    const y = (e.clientY/window.innerHeight-0.5)*40;
    heroLogo.style.transform = `translate(${x}px,${y}px)`;
  });
}

const canvas = document.getElementById('particles'),ctx = canvas.getContext('2d');
let particles = [];
function resize(){canvas.width=window.innerWidth;canvas.height=window.innerHeight}
resize();
window.addEventListener('resize',()=>{resize();createParticles()});
function createParticles(){
  particles=[];
  const count = Math.min(90,Math.floor(window.innerWidth/18));
  for(let i=0;i<count;i++){
    particles.push({x:Math.random()*canvas.width,y:Math.random()*canvas.height,r:Math.random()*1.5+0.3,vx:(Math.random()-0.5)*0.3,vy:(Math.random()-0.5)*0.3,o:Math.random()*0.4+0.1});
  }
}
createParticles();
let mouseX=0,mouseY=0;
document.addEventListener('mousemove',e=>{mouseX=e.clientX;mouseY=e.clientY});
function animate(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  particles.forEach(p=>{
    const dxM = p.x - mouseX;
    const dyM = p.y - mouseY;
    const distM = Math.sqrt(dxM*dxM + dyM*dyM);
    if(distM < 150){
      p.x += (dxM/distM) * 1.5;
      p.y += (dyM/distM) * 1.5;
    }
    p.x+=p.vx;p.y+=p.vy;
    if(p.x<0||p.x>canvas.width)p.vx*=-1;
    if(p.y<0||p.y>canvas.height)p.vy*=-1;
    ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
    ctx.fillStyle=`rgba(167,139,250,${p.o})`;ctx.fill();
  });
  for(let i=0;i<particles.length;i++){
    for(let j=i+1;j<particles.length;j++){
      const dx=particles[i].x-particles[j].x;
      const dy=particles[i].y-particles[j].y;
      const dist=Math.sqrt(dx*dx+dy*dy);
      if(dist<140){
        ctx.beginPath();ctx.moveTo(particles[i].x,particles[i].y);ctx.lineTo(particles[j].x,particles[j].y);
        ctx.strokeStyle=`rgba(124,58,237,${0.12*(1-dist/140)})`;ctx.lineWidth=0.5;ctx.stroke();
      }
    }
  }
  requestAnimationFrame(animate);
}
animate();

document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click',e=>{
    const id = a.getAttribute('href');
    if(id==='#'||id.length<2) return;
    const target = document.querySelector(id);
    if(target){
      e.preventDefault();
      const y = target.getBoundingClientRect().top + window.scrollY - 80;
      smoothScrollTo(y,900);
    }
  });
});
function smoothScrollTo(to,duration){
  const start = window.scrollY;
  const distance = to - start;
  const startTime = performance.now();
  function ease(t){return t<0.5?4*t*t*t:(t-1)*(2*t-2)*(2*t-2)+1}
  function step(now){
    const p = Math.min((now-startTime)/duration,1);
    window.scrollTo(0,start+distance*ease(p));
    if(p<1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

document.querySelectorAll('.stat-num[data-target]').forEach(el=>statObserver.observe(el));
setLanguage(currentLang);
observeReveals();

window.addEventListener('load',()=>{
  setTimeout(()=>document.getElementById('loader').classList.add('hidden'),400);
});
