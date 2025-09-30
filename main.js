// Projeler
const projeler = [
    { ad: "Kişisel Web Sitesi", aciklama: "Bu siteyi HTML, CSS, JS ve PHP ile yaptım." },
    { ad: "Kütüphane Otomasyon Sistemi", aciklama: "C# diliyle geliştirdiğim Kütüphane Otomasyon Sistemi, kitap ve üye işlemlerinin kolayca yönetilmesini sağlıyor. Projede kitap ekleme, ödünç alma-iade ve üye kayıt gibi temel işlevleri SQL veritabanı ile entegre ettim. Bu projeyi yaparken hem veritabanı yönetimi hem de C# Windows Form uygulamaları konusunda deneyim kazandım." },
    { ad: "Döviz & Kripto Takip Sistemi", aciklama: "HTML, CSS, JavaScript ve PHP kullanarak bir Döviz & Kripto Takip Sistemi geliştirdim. Projede API entegrasyonu ile güncel döviz ve kripto para verilerini çekip kullanıcıya anlık olarak sunabiliyorum. Bu sayede hem frontend hem backend tarafında deneyim kazandım."}
];

const yetenekler = ["HTML", "CSS", "JavaScript", "PHP", "Python" , "C" ,"C#", "VisualBasic" , "WordPress" , "Adobe Programları" , "MS Office Programları" , "SQL" , "Delphi" ];

const blogYazilari = [
    { baslik: "PHP ile API Kullanarak Döviz ve Kripto Takip Uygulaması Geliştirme", icerik: "Son dönemde hem döviz kurları hem de kripto paralar oldukça gündemde. Ben de bunun üzerine HTML, CSS, JavaScript ve PHP kullanarak bir Döviz & Kripto Takip Uygulaması geliştirdim. Bu projede en önemli kısım API kullanımıydı. API sayesinde güncel fiyat verilerini çekip kullanıcıya anlık olarak sunabiliyorum. Proje boyunca hem frontend tasarımını geliştirdim hem de backend tarafında PHP ile veri entegrasyonu öğrendim. Bu deneyim bana gerçek zamanlı veri çekme mantığını ve web projelerinde API kullanımını daha iyi kavrama fırsatı sundu." }
];

// Çoklu dil desteği için temel altyapı
const diller = {
    tr: {
        hakkimda: "Hakkımda",
        projeler: "Projelerim",
        yetenekler: "Yeteneklerim",
        blog: "Blog",
        iletisim: "İletişim",
        sertifikalar: "Sertifikalarım",
        cvIndir: "CV'mi İndir (PDF)",
        // ... diğer metinler ...
    },
    en: {
        hakkimda: "About Me",
        projeler: "My Projects",
        yetenekler: "Skills",
        blog: "Blog",
        iletisim: "Contact",
        sertifikalar: "Certificates",
        cvIndir: "Download My CV (PDF)",
        // ... diğer metinler ...
    }
};

function dilDegistir(lang) {
    document.querySelector('a[href="#hakkimda"]').textContent = diller[lang].hakkimda;
    document.querySelector('a[href="#projeler"]').textContent = diller[lang].projeler;
    document.querySelector('a[href="#yetenekler"]').textContent = diller[lang].yetenekler;
    document.querySelector('a[href="#blog"]').textContent = diller[lang].blog;
    document.querySelector('a[href="#iletisim"]').textContent = diller[lang].iletisim;
    document.querySelector('a[href="#sertifikalar"]').textContent = diller[lang].sertifikalar;
    document.querySelector('#sertifikalar h1').textContent = diller[lang].sertifikalar;
    document.querySelector('#hakkimda h1').textContent = diller[lang].hakkimda;
    document.querySelector('#projeler h1').textContent = diller[lang].projeler;
    document.querySelector('#yetenekler h1').textContent = diller[lang].yetenekler;
    document.querySelector('#blog h1').textContent = diller[lang].blog;
    document.querySelector('#iletisim h1').textContent = diller[lang].iletisim;
    const cvBtn = document.querySelector('.cv-indir-btn');
    if (cvBtn) cvBtn.textContent = diller[lang].cvIndir;
}

// Dil seçici butonları ekle
window.addEventListener('DOMContentLoaded', function() {
    const header = document.querySelector('header nav');
    const dilSecici = document.createElement('div');
    dilSecici.className = 'dil-secici';
    dilSecici.innerHTML = `
        <button id="tr-btn">TR</button>
        <button id="en-btn">EN</button>
    `;
    header.appendChild(dilSecici);
    document.getElementById('tr-btn').onclick = () => dilDegistir('tr');
    document.getElementById('en-btn').onclick = () => dilDegistir('en');
});

function projeleriGoster() {
    const container = document.getElementById('projeler-listesi');
    container.innerHTML = '';
    projeler.forEach(proje => {
        const div = document.createElement('div');
        div.className = 'proje';
        div.innerHTML = `<h3>${proje.ad}</h3><p>${proje.aciklama}</p>`;
        container.appendChild(div);
    });
}

function yetenekleriGoster() {
    const ul = document.getElementById('yetenekler-listesi');
    ul.innerHTML = '';
    yetenekler.forEach(yetenek => {
        const li = document.createElement('li');
        li.textContent = yetenek;
        ul.appendChild(li);
    });
}

function bloglariGoster() {
    const container = document.getElementById('blog-yazilari');
    container.innerHTML = '';
    blogYazilari.forEach((yazi, i) => {
        const div = document.createElement('div');
        div.className = 'blog-yazi';
        div.innerHTML = `<h3>${yazi.baslik}</h3><p>${yazi.icerik}</p>`;
        container.appendChild(div);
    });
}

document.getElementById('yeni-blog-btn').addEventListener('click', function() {
    const baslik = prompt('Blog başlığı:');
    const icerik = prompt('Blog içeriği:');
    if (baslik && icerik) {
        blogYazilari.unshift({ baslik, icerik });
        bloglariGoster();
    }
});

document.getElementById('iletisim-formu').addEventListener('submit', function(e) {
    e.preventDefault();
    document.getElementById('iletisim-sonuc').textContent = 'Mesajınız gönderildi! (Demo)';
    this.reset();
});

// Sayfa yüklendiğinde verileri göster
window.onload = function() {
    projeleriGoster();
    yetenekleriGoster();
    bloglariGoster();
};
