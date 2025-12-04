document.addEventListener('DOMContentLoaded', () => {
    // 1. Ambil semua elemen card interaktif
    const cards = document.querySelectorAll('.interactive-card');
    
    // 2. Tambahkan Event Listener pada setiap card
    cards.forEach(card => {
        card.addEventListener('click', function() {
            const title = this.querySelector('h3').textContent;
            
            // Logika interaktif: Mengubah warna card saat diklik
            this.classList.toggle('is-active');

            // Logika interaktif: Menampilkan detail kustom di konsol
            console.log(`Card ${title} diklik!`);

            // Logika interaktif: Memberi notifikasi berdasarkan card
            if (title === 'hello.html') {
                alert(`Status Detail: UI file telah diakses!`);
            } else if (title === 'style.css') {
                alert(`Visualisasi: CSS telah diterapkan.`);
            }
        });
    });

    // 3. Tambahkan sedikit animasi dinamis saat scroll
    window.addEventListener('scroll', function() {
        const statusBox = document.querySelector('.status-indicator');
        const scrollY = window.scrollY;

        // Jika user scroll ke bawah 100px, tambahkan efek bayangan
        if (scrollY > 100) {
            statusBox.style.boxShadow = '0 10px 20px rgba(0, 255, 255, 0.5)';
        } else {
            statusBox.style.boxShadow = 'none';
        }
    });
});