function toggleMenu(e) {
        e.preventDefault();
        const submenu = e.target.nextElementSibling;
        submenu.classList.toggle("active");
    }
// DATA MODAL
const timelineData = [
    {
        title: "Sebelum Penjajahan (sebelum abad 16)",
        desc: "Masyarakat Indonesia telah memiliki pengetahuan lokal yang kaya, seperti sistem pertanian tradisional, pengobatan herbal, pelayaran, dan kerajinan tangan yang diwariskan turun-temurun."
    },
    {
        title: "Abad 16–17 (Masuknya Bangsa Eropa)",
        desc: "Bangsa Eropa, terutama Portugis dan Belanda, datang membawa teknologi kapal modern, navigasi, senjata api, dan sistem perdagangan baru yang mengubah tatanan masyarakat lokal."
    },
    {
        title: "Abad 18 (Penguatan Kekuasaan Belanda)",
        desc: "VOC memperkuat monopoli perdagangan. Teknologi militer dan administrasi Belanda diterapkan, namun akses masyarakat pribumi terhadap ilmu pengetahuan tetap sangat terbatas."
    },
    {
        title: "Abad 19 (Tanam Paksa & Infrastruktur)",
        desc: "Sistem tanam paksa diperkenalkan. Belanda membangun jaringan rel kereta api, jalan raya, dan irigasi besar-besaran — semata-mata demi kepentingan ekonomi kolonial."
    },
    {
        title: "Akhir Abad 19 (Awal Pendidikan Barat)",
        desc: "Mulai dibuka sekolah-sekolah bergaya Barat, meski terbatas untuk kaum priyayi dan pegawai kolonial. Ini menjadi awal masuknya ilmu pengetahuan modern ke Indonesia."
    },
    {
        title: "Awal Abad 20 (Perkembangan Ilmu & Kesadaran)",
        desc: "Golongan terpelajar pribumi mulai tumbuh. Kesadaran akan pentingnya ilmu pengetahuan untuk kemajuan bangsa mulai menyebar di kalangan pemuda terdidik."
    },
    {
        title: "Masa Pergerakan Nasional (1908–1945)",
        desc: "Berdirinya Budi Utomo (1908) menandai penggunaan ilmu pengetahuan sebagai alat perjuangan. Organisasi pergerakan memanfaatkan pendidikan dan pers untuk membangkitkan semangat nasionalisme."
    },
    {
        title: "Masa Pendudukan Jepang (1942–1945)",
        desc: "Jepang memperkenalkan pelatihan militer dan teknik kepada pemuda Indonesia. Meski dalam konteks perang, hal ini tanpa sengaja meningkatkan kemampuan teknis sebagian rakyat."
    },
    {
        title: "Awal Kemerdekaan (1945–1960-an)",
        desc: "Indonesia mulai membangun fondasi IPTEK nasional secara mandiri. Didirikan berbagai universitas, lembaga penelitian, dan program beasiswa untuk mencetak ilmuwan dan tenaga ahli bangsa sendiri."
    },
    {
        title: "Era Modern (setelahnya)",
        desc: "Indonesia terus berkembang di bidang teknologi, industri, dan digital. Lembaga seperti BRIN, LAPAN, dan BATAN menjadi simbol kemajuan IPTEK Indonesia di panggung dunia."
    }
];

// MODAL LOGIC
const modal        = document.getElementById("imageModal");
const modalImg     = document.getElementById("modalImg");
const modalTitle   = document.getElementById("modalTitle");
const modalDesc    = document.getElementById("modalDesc");
const modalClose   = document.getElementById("modalClose");

function openModal(index) {
    const data = timelineData[index];
    const articles = document.querySelectorAll(".timeline-container article");
    const img = articles[index].querySelector("img");

    modalImg.src = img.src || "";
    modalImg.alt = img.alt || "";
    modalImg.style.display = img.src ? "block" : "none";

    modalTitle.textContent = data.title;
    modalDesc.textContent  = data.desc;

    modal.classList.add("active");
}

function closeModal() {
    modal.classList.remove("active");
}

// Pasang event ke setiap article timeline
document.querySelectorAll(".timeline-container article").forEach((article, index) => {
    article.style.cursor = "pointer";
    article.addEventListener("click", () => openModal(index));
});

// Tutup modal
modalClose.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
});