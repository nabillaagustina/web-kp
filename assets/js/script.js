// Register Service Worker for PWA
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('Service Worker registered:', registration);
            })
            .catch(error => {
                console.log('Service Worker registration failed:', error);
            });
    });
}

// Simple script for contact section
document.addEventListener('DOMContentLoaded', function() {
    const contactSection = document.getElementById('kontak');
    contactSection.addEventListener('click', function() {
        alert('Untuk informasi lebih lanjut, silakan hubungi Dinas Perhubungan Provinsi Riau.');
    });
});

// Back to Top Button
const backToTopButton = document.getElementById('backToTop');
window.addEventListener('scroll', function() {
    if (window.pageYOffset > 300) {
        backToTopButton.style.display = 'block';
    } else {
        backToTopButton.style.display = 'none';
    }
});
backToTopButton.addEventListener('click', function() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Animated Counter for Statistics
function animateCounter(element, target) {
    let current = 0;
    const increment = target / 100;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current).toLocaleString();
    }, 20);
}

const observerOptions = {
    threshold: 0.5
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const counters = entry.target.querySelectorAll('h3');
            counters.forEach(counter => {
                const target = parseInt(counter.textContent.replace(/,/g, ''));
                animateCounter(counter, target);
            });
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

const statsSection = document.getElementById('statistik');
if (statsSection) {
    observer.observe(statsSection);
}

// Feedback Form Handler
document.getElementById('feedbackForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('feedbackName').value;
    const email = document.getElementById('feedbackEmail').value;
    const subject = document.getElementById('feedbackSubject').value;
    const message = document.getElementById('feedbackMessage').value;
    
    // In real app, this would send to server
    alert(`Terima kasih ${name}! Masukan Anda tentang "${subject}" telah diterima. Kami akan segera merespons melalui email ${email}.`);
    
    // Reset form
    this.reset();
});

// Pengajuan Form Handler
document.getElementById('pengajuanForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const formData = {
        nama: document.getElementById('namaLengkap').value,
        ktp: document.getElementById('noKtp').value,
        alamat: document.getElementById('alamat').value,
        telp: document.getElementById('noTelp').value,
        email: document.getElementById('email').value,
        noPolisi: document.getElementById('noPolisi').value,
        merkType: document.getElementById('merkType').value,
        tahun: document.getElementById('tahunPembuatan').value,
        rangka: document.getElementById('noRangka').value,
        mesin: document.getElementById('noMesin').value
    };
    
    // In real app, this would send to server with file uploads
    alert(`Pengajuan perizinan atas nama ${formData.nama} untuk kendaraan ${formData.noPolisi} telah diterima!\n\nNomor pengajuan: PZN${Date.now()}\n\nSilakan simpan nomor ini untuk tracking status. Kami akan memproses dalam 3-5 hari kerja.`);
    
    // Reset form
    this.reset();
});