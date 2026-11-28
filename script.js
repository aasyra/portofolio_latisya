document.addEventListener('DOMContentLoaded', () => {
  /* =========================================
1. INTERACTIVE SPARKLES / STARS CANVAS
     ========================================= */
  const canvas = document.getElementById('sparkle-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    let mouse = { x: null, y: null };

    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    window.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });

    window.addEventListener('touchmove', (e) => {
      if (e.touches.length > 0) {
        mouse.x = e.touches[0].clientX;
        mouse.y = e.touches[0].clientY;
      }
    });

    class Sparkle {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 6 + 3;
        this.speedX = (Math.random() - 0.5) * 1.4;
        this.speedY = (Math.random() - 0.5) * 0.5;
        this.alpha = Math.random() * 0.7 + 0.3;
        this.twinkleSpeed = Math.random() * 0.03 + 0.01;
        const colors = ['#ffffff', '#fef08a', '#fbcfe8', '#bae6fd', '#f472b6'];
        this.color = colors[Math.floor(Math.random() * colors.length)];
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.alpha += this.twinkleSpeed;

        if (this.alpha > 1 || this.alpha < 0.25) {
          this.twinkleSpeed = -this.twinkleSpeed;
        }

        if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
        if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;

        if (mouse.x !== null && mouse.y !== null) {
          const dx = this.x - mouse.x;
          const dy = this.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 90) {
            this.x += dx / 25;
            this.y += dy / 25;
          }
        }
      }

      drawStar() {
        ctx.save();
        ctx.globalAlpha = Math.max(0.1, Math.min(1, this.alpha));
        ctx.fillStyle = this.color;
        ctx.beginPath();
        const s = this.size;
        ctx.moveTo(this.x, this.y - s);
        ctx.quadraticCurveTo(this.x, this.y, this.x + s, this.y);
        ctx.quadraticCurveTo(this.x, this.y, this.x, this.y + s);
        ctx.quadraticCurveTo(this.x, this.y, this.x - s, this.y);
        ctx.quadraticCurveTo(this.x, this.y, this.x, this.y - s);
        ctx.fill();
        ctx.restore();
      }
    }

    function initSparkles() {
      particles = [];
      const count = window.innerWidth < 600 ? 35 : 70;
      for (let i = 0; i < count; i++) {
        particles.push(new Sparkle());
      }
    }
    initSparkles();

    function animateSparkles() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.update();
        p.drawStar();
      });
      requestAnimationFrame(animateSparkles);
    }
    animateSparkles();
  }

  /* =========================================
2. SPLASH SCREEN & TRANSISI MASUK
     ========================================= */
  const splashScreen = document.getElementById('splash-screen');
  const sparkleLayer = document.getElementById('sparkle-layer');
  const enterBtn = document.getElementById('enter-btn');
  const mainApp = document.getElementById('main-app');

  if (sparkleLayer) {
    const starSymbols = ['✦', '✧', '★', '⋆'];
    for (let i = 0; i < 24; i++) {
      const star = document.createElement('span');
      star.className = 'sparkle-star';
      star.textContent = starSymbols[Math.floor(Math.random() * starSymbols.length)];
      star.style.left = `${Math.random() * 95}%`;
      star.style.top = `${Math.random() * 85}%`;
      star.style.fontSize = `${Math.random() * 16 + 12}px`;
      star.style.animationDuration = `${Math.random() * 2 + 2}s`;
      star.style.animationDelay = `${Math.random() * 2}s`;
      sparkleLayer.appendChild(star);
    }
  }

  function enterPortfolio() {
    if (splashScreen) {
      splashScreen.classList.add('fade-out');
      setTimeout(() => {
        splashScreen.style.display = 'none';
      }, 600);
    }
    if (mainApp) {
      mainApp.classList.remove('hidden');
    }
  }

  if (enterBtn) {
    enterBtn.addEventListener('click', enterPortfolio);
  }

  if (splashScreen) {
    splashScreen.addEventListener('click', (e) => {
      if (e.target === splashScreen || e.target.classList.contains('splash-card')) {
        enterPortfolio();
      }
    });
  }

  /* =========================================
3. ARCHIVE DATA & MODAL LEMBAR UTUH
     ========================================= */
  const archiveData = [
    {
      partition: 'PARTISI 1 - MATERIAL ARCHIVE 1',
      title: 'Organisasi HMSI dan Kaderisasi',
      speaker: 'Pemateri: Nabil Nur Fauzan dan Syukri Mar-am, S.Kom.',
      image: 'assets/img/archive-1.jpg',
      caption: 'Sejarah, Peran Strategis, dan Visi Inovatif Himpunan Mahasiswa Sistem Informasi (HMSI)',
      summary: `
        <div class="materi-section" style="margin-bottom: 14px;">
          <h4 style="margin-bottom: 4px; color: #1e3a8a;">1. Latar Belakang & Sejarah Pendirian</h4>
          <p style="margin: 0;">Himpunan Mahasiswa Sistem Informasi (HMSI) secara resmi didirikan pada tanggal 23 Juli 2016 sebagai wadah resmi yang menaungi seluruh mahasiswa di program studi tersebut. Organisasi ini lahir dari kesadaran kolektif akan pentingnya ruang aspirasi, pengembangan diri, serta wadah kolaborasi antarmahasiswa di bidang akademik maupun non-akademik.</p>
        </div>
        <div class="materi-section" style="margin-bottom: 14px;">
          <h4 style="margin-bottom: 4px; color: #1e3a8a;">2. Peran Strategis & Fungsi Organisasi</h4>
          <p style="margin: 0;">Dalam ekosistem kampus, HMSI berfungsi sebagai pilar utama yang komunikatif dan akomodatif. Organisasi ini tidak hanya menjembatani berbagai kebutuhan mahasiswa dengan pihak program studi, tetapi juga berperan aktif dalam menyebarluaskan informasi penting terkait ajang kompetisi, peluang karier, serta kesempatan pengembangan prestasi mahasiswa.</p>
        </div>
        <div class="materi-section">
          <h4 style="margin-bottom: 4px; color: #1e3a8a;">3. Visi Inovatif & Arah Pengembangan</h4>
          <p style="margin: 0;">Mengusung visi besar untuk mewujudkan mahasiswa Sistem Informasi MIPA yang senantiasa inovatif, adaptif, dan berdaya saing tinggi, HMSI terus mendorong terciptanya ekosistem kampus yang progresif guna menjawab tantangan di era transformasi digital saat ini.</p>
        </div>
      `,
      reflection: `
        <p style="margin: 0;">Melalui sesi materi ini, aku menyadari bahwa sebuah organisasi mahasiswa bukan sekadar wadah formalitas, melainkan pusat pembentukan karakter, kepemimpinan, dan jejaring yang sangat berharga. Hal ini memotivasi diriku untuk ikut aktif berkontribusi nyata serta memanfaatkan peluang kolaborasi di lingkungan HMSI selama masa perkuliahan.</p>
      `
    },
    {
      partition: 'PARTISI 1 - MATERIAL ARCHIVE 2',
      title: 'Sistem Informasi dan Budaya Kampus',
      speaker: 'Pemateri: Devi Gusmita, S.Kom., M.Kom.',
      image: 'assets/img/archive-2.jpg',
      caption: 'Menyelami Konsep Sistem Informasi Serta Etika Profesional di Lingkungan Akademik',
      summary: `
        <div class="materi-section" style="margin-bottom: 14px;">
          <h4 style="margin-bottom: 4px; color: #1e3a8a;">1. Sinergi Tiga Pilar Sistem Informasi</h4>
          <p style="margin: 0;">Secara mendasar, Sistem Informasi merupakan titik temu strategis yang mengintegrasikan tiga elemen esensial kehidupan modern, yakni Teknologi, Manajemen, dan Bisnis. Ketiga pilar ini saling bersinergi untuk menciptakan solusi berbasis digital yang efektif, terstruktur, dan efisien bagi berbagai kebutuhan organisasi maupun industri.</p>
        </div>
        <div class="materi-section" style="margin-bottom: 14px;">
          <h4 style="margin-bottom: 4px; color: #1e3a8a;">2. Tata Krama & Etika Komunikasi Akademik</h4>
          <p style="margin: 0;">Materi ini memberikan penekanan khusus mengenai urgensi etika dalam berkomunikasi, baik di dalam ruang kelas maupun di lingkungan perkuliahan secara umum. Etika tersebut mencakup penerapan tata krama dan sopan santun yang baik saat menyampaikan gagasan, pendapat, maupun kritik yang membangun.</p>
        </div>
        <div class="materi-section">
          <h4 style="margin-bottom: 4px; color: #1e3a8a;">3. Profesionalisme & Batasan Waktu</h4>
          <p style="margin: 0;">Mahasiswa diajarkan untuk memahami etika dasar profesional sejak dini, seperti menghargai waktu istirahat orang lain serta hanya membangun komunikasi atau konsultasi dengan dosen maupun rekan kerja pada jam-jam operasional yang wajar dengan bahasa yang santun.</p>
        </div>
      `,
      reflection: `
        <p style="margin: 0;">Sesi ini membuka wawasanku bahwa keahlian teknis di bidang IT harus selalu berjalan beriringan dengan kecerdasan emosional dan etika profesional. Membiasakan diri berkomunikasi secara santun dan menghargai waktu dosen maupun rekan sejawat adalah investasi penting sebelum terjun ke dunia kerja yang sesungguhnya.</p>
      `
    },
    {
      partition: 'PARTISI 2 - MATERIAL ARCHIVE 1',
      title: 'Public Speaking',
      speaker: 'Pemateri: Irwansyah, S.Sos., CPSP',
      image: 'assets/img/archive-3.jpg',
      caption: 'Seni Menguasai Panggung, Teknik Retorika, dan Kepercayaan Diri dalam Public Speaking',
      summary: `
        <div class="materi-section" style="margin-bottom: 14px;">
          <h4 style="margin-bottom: 4px; color: #1e3a8a;">1. Hakikat Komunikasi Persuasif</h4>
          <p style="margin: 0;">Public speaking atau seni berbicara di depan umum didefinisikan sebagai sebuah teknik komunikasi persuasif yang bertujuan untuk menyampaikan pesan, gagasan, atau memengaruhi pola pikir pendengar secara positif di hadapan khalayak ramai.</p>
        </div>
        <div class="materi-section" style="margin-bottom: 14px;">
          <h4 style="margin-bottom: 4px; color: #1e3a8a;">2. Kekuatan Aspek Visual & Verbal</h4>
          <p style="margin: 0;">Keberhasilan seorang pembicara sangat dipengaruhi oleh keselarasan aspek visual dan verbal. Hal ini meliputi kerapian berpakaian, pemilihan diksi dan tata bahasa yang terstruktur rapi, intonasi suara yang jelas, serta kemampuan menjaga kontak mata (eye contact) secara konsisten kepada audiens.</p>
        </div>
        <div class="materi-section">
          <h4 style="margin-bottom: 4px; color: #1e3a8a;">3. Bahasa Tubuh & Membangun Kredibilitas</h4>
          <p style="margin: 0;">Penggunaan gestur tubuh yang ekspresif, terbuka, dan natural saat berbicara memegang peranan krusial dalam menciptakan suasana interaksi yang hangat dan nyaman, sekaligus berfungsi untuk membangun rasa percaya serta kredibilitas yang kuat di mata pendengar.</p>
        </div>
      `,
      reflection: `
        <p style="margin: 0;">Sebagai seseorang yang memiliki ketertarikan besar di bidang public speaking, materi ini memberiku sudut pandang baru bahwa rasa percaya diri lahir dari persiapan yang matang dan ketulusan dalam berinteraksi. Aku semakin termotivasi untuk terus mengasah teknik retorika dan penguasaan panggung dalam berbagai kesempatan di kampus.</p>
      `
    },
    {
      partition: 'PARTISI 2 - MATERIAL ARCHIVE 2',
      title: 'Kompas Diri : Memetakan - Menentukan - Menjelajah',
      speaker: 'Pemateri: Fitri Fazrika Sari, M.Psi., Psikolog',
      image: 'assets/img/archive-4.jpg',
      caption: 'Adaptasi Dunia Kuliah, Manajemen Stres, dan Refleksi Diri Melalui "Kompas Jiwa"',
      summary: `
        <div class="materi-section" style="margin-bottom: 14px;">
          <h4 style="margin-bottom: 4px; color: #1e3a8a;">1. Kesehatan Mental & Transisi Dunia Perkuliahan</h4>
          <p style="margin: 0;">Menjaga kesehatan psikologis merupakan fondasi utama bagi mahasiswa baru, terutama dalam menghadapi masa transisi yang cukup drastis dari lingkungan sekolah menengah (SMA) menuju dunia perkuliahan yang menuntut kemandirian tinggi. Perbedaan budaya belajar serta beban tugas yang kompleks sangat berpotensi memicu stres jika tidak dikelola dengan baik.</p>
        </div>
        <div class="materi-section">
          <h4 style="margin-bottom: 4px; color: #1e3a8a;">2. Lima Elemen Reflektif "Kompas Jiwa"</h4>
          <p style="margin-bottom: 6px;">Untuk mengenali potensi diri secara lebih mendalam, mahasiswa diperkenalkan dengan konsep Kompas Jiwa yang memuat 5 elemen penting:</p>
          <ul style="margin: 0; padding-left: 18px;">
            <li><strong>Titik Balik:</strong> Momen krusial atau peristiwa berharga yang mengubah cara pandang hidup seseorang.</li>
            <li><strong>Modal Awal:</strong> Segala bentuk potensi, keterampilan, atau dukungan dasar yang dimiliki saat memulai perjalanan baru.</li>
            <li><strong>Celah Pertumbuhan:</strong> Ruang evaluasi diri atau kekurangan yang dapat terus diperbaiki dari waktu ke waktu.</li>
            <li><strong>Potensi Diri:</strong> Kekuatan tersembunyi, bakat, atau keunggulan spesifik yang bisa dioptimalkan untuk meraih prestasi.</li>
            <li><strong>Arah Hidup:</strong> Visi, tujuan jangka panjang, serta kompas moral yang menuntun langkah masa depan.</li>
          </ul>
        </div>
      `,
      reflection: `
        <p style="margin: 0;">Materi ini terasa sangat personal dan menenangkan bagiku. Konsep Kompas Jiwa membantuku berhenti sejenak untuk memetakan kekuatan diri, menerima kekurangan sebagai celah pertumbuhan, dan merancang tujuan kuliah yang lebih terarah tanpa harus merasa terbebani oleh ekspektasi berlebihan.</p>
      `
    }
  ];

  const modal = document.getElementById('archive-modal');
  const closeModalBtn = document.getElementById('close-modal-btn');
  const folderButtons = document.querySelectorAll('.folder-card');

  folderButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.getAttribute('data-archive'), 10);
      const data = archiveData[idx];
      if (!data) return;

      document.getElementById('sheet-partition').textContent = data.partition;
      document.getElementById('sheet-title').textContent = data.title;
      document.getElementById('sheet-speaker').textContent = data.speaker;
      
      const imgEl = document.getElementById('sheet-image');
      imgEl.src = data.image;
      imgEl.onerror = function () {
        this.src = `https://placehold.co/700x320/bae6fd/1e3a8a?text=Dokumentasi+Visual+${idx + 1}`;
      };

      document.getElementById('sheet-img-caption').textContent = data.caption;
      document.getElementById('sheet-summary').innerHTML = data.summary;
      document.getElementById('sheet-reflection').innerHTML = data.reflection;

      if (modal) {
        modal.classList.remove('hidden');
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
      }
    });
  });

  function closeArchiveModal() {
    if (modal) {
      modal.classList.add('hidden');
      modal.style.display = 'none';
      document.body.style.overflow = '';
    }
  }

  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', closeArchiveModal);
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeArchiveModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && !modal.classList.contains('hidden')) {
      closeArchiveModal();
    }
  });

  /* =========================================
4. ACTIVE NAV HIGHLIGHT ON SCROLL
     ========================================= */
  const sections = document.querySelectorAll('section, footer');
  const navPills = document.querySelectorAll('.nav-pill');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach((sec) => {
      const top = sec.offsetTop - 160;
      if (window.scrollY >= top) {
        current = sec.getAttribute('id');
      }
    });

    navPills.forEach((pill) => {
      pill.classList.remove('active');
      if (pill.getAttribute('href') === `#${current}`) {
        pill.classList.add('active');
      }
    });
  });
});