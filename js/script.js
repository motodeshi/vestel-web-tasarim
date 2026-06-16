// Sayfa tamamen yüklendiğinde kodların çalışmasını sağlar
document.addEventListener('DOMContentLoaded', function() {
    
    // Formu ve uyarı mesajını göstereceğimiz alanı seçiyoruz
    const form = document.getElementById('vestelForm');
    const uyariMesaji = document.getElementById('formUyari');

    // Eğer bulunduğumuz sayfada form varsa bu işlemleri yap
    if (form) {
        form.addEventListener('submit', function(event) {
            // Formun sayfayı yenilemesini engeller (böylece mesajı görebiliriz)
            event.preventDefault();

            // Inputların içindeki değerleri alıyoruz (başındaki ve sonundaki boşlukları silerek)
            const adSoyad = document.getElementById('adSoyad').value.trim();
            const mesaj = document.getElementById('mesaj').value.trim();

            // Basit Form Kontrolü
            if (adSoyad === "" || mesaj === "") {
                // Eğer Ad Soyad veya Mesaj boşsa hata ver
                uyariMesaji.textContent = "Lütfen zorunlu alanları (Ad Soyad ve Mesaj) doldurunuz!";
                uyariMesaji.style.color = "#E20613"; // Vestel Kırmızısı
            } else {
                // Her şey doluysa başarı mesajı göster
                uyariMesaji.textContent = "Mesajınız başarıyla gönderilmiştir! En kısa sürede geri dönüş yapacağız.";
                uyariMesaji.style.color = "green";
                
                // Formu temizle
                form.reset();
            }
        });
    }

});
// Sayfa Kaydırıldığında Logo ve Menü Animasyonu
window.addEventListener('scroll', function() {
    const header = document.querySelector('.site-header');
    
    if (header) {
        if (window.scrollY > 50) {
            // Sayfa aşağı kaydırıldıysa 'scrolled' class'ını ekle
            header.classList.add('scrolled');
        } else {
            // Sayfa en üstteyse class'ı kaldır
            header.classList.remove('scrolled');
        }
    }
});