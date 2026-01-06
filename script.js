// Inisialisasi saat halaman dimuat
document.addEventListener('DOMContentLoaded', function() {
    // Set tahun saat ini di footer
    document.getElementById('currentYear').textContent = new Date().getFullYear();
    
    // Inisialisasi tema (cek preferensi pengguna)
    initTheme();
    
    // Inisialisasi navigasi
    initNavigation();
    
    // Inisialisasi tombol cetak dan unduh
    initButtons();
});

// Fungsi untuk menginisialisasi tema
function initTheme() {
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = themeToggle.querySelector('i');
    
    // Cek apakah pengguna memiliki preferensi tema gelap
    const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
    const savedTheme = localStorage.getItem('theme');
    
    // Terapkan tema yang disimpan atau preferensi sistem
    if (savedTheme === 'dark' || (!savedTheme && prefersDarkScheme.matches)) {
        document.body.classList.add('dark-theme');
        themeIcon.className = 'fas fa-sun';
        themeToggle.innerHTML = '<i class="fas fa-sun"></i> Mode Terang';
    }
    
    // Tambahkan event listener untuk toggle tema
    themeToggle.addEventListener('click', function() {
        document.body.classList.toggle('dark-theme');
        
        // Update ikon dan teks tombol
        if (document.body.classList.contains('dark-theme')) {
            themeIcon.className = 'fas fa-sun';
            themeToggle.innerHTML = '<i class="fas fa-sun"></i> Mode Terang';
            localStorage.setItem('theme', 'dark');
        } else {
            themeIcon.className = 'fas fa-moon';
            themeToggle.innerHTML = '<i class="fas fa-moon"></i> Mode Gelap';
            localStorage.setItem('theme', 'light');
        }
    });
}

// Fungsi untuk menginisialisasi navigasi
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.cv-section');
    
    // Tambahkan event listener untuk setiap link navigasi
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Hapus kelas aktif dari semua link
            navLinks.forEach(item => item.classList.remove('active'));
            
            // Tambahkan kelas aktif ke link yang diklik
            this.classList.add('active');
            
            // Dapatkan ID bagian yang dituju
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            // Gulir ke bagian yang dituju dengan animasi halus
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        });
    });
    
    // Fungsi untuk mengupdate link aktif saat menggulir
    function updateActiveLink() {
        let currentSectionId = '';
        
        // Cari bagian yang saat ini terlihat di viewport
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = `#${section.id}`;
            }
        });
        
        // Update link navigasi yang aktif
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === currentSectionId) {
                link.classList.add('active');
            }
        });
    }
    
    // Tambahkan event listener untuk scroll
    window.addEventListener('scroll', updateActiveLink);
}

// Fungsi untuk menginisialisasi tombol
function initButtons() {
    // Tombol cetak CV
    document.getElementById('printCV').addEventListener('click', function(e) {
        e.preventDefault();
        window.print();
    });
    
    // Tombol unduh PDF (simulasi)
    document.getElementById('downloadCV').addEventListener('click', function(e) {
        e.preventDefault();
        alert('Fitur unduh PDF akan tersedia segera. Untuk saat ini, Anda dapat menggunakan fitur cetak (Print) dan simpan sebagai PDF.');
    });
}