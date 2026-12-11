// =========================================================================
// DATA DEFAULT & STATE MANAGEMENT (localStorage)
// =========================================================================
const STORAGE_KEY = 'ruang_kita_couple_data_v1';

const defaultData = {
    name1: 'Arka',
    name2: 'Nadia',
    startDate: '2024-02-14T19:00',
    subtitle: 'Ruang Kecil Tempat Cerita Kita Tumbuh',
    quote: '"Dari ribuan kebetulan di dunia ini, bertemu dan berjalan beriringan denganmu adalah hal paling hangat yang pernah terjadi."',
    theme: 'terracotta',
    memories: [
        {
            id: 'm1',
            title: 'Pertama Kali Bertemu',
            date: '14 Februari 2024',
            illustration: 'coffee',
            story: 'Dua cangkir kopi yang mendingin karena kita terlalu asyik bercerita hingga lupa waktu. Dari sinilah semuanya bermula.',
            rotate: '-1.5deg'
        },
        {
            id: 'm2',
            title: 'Menyaksikan Senja Bersama',
            date: '28 April 2024',
            illustration: 'sunset',
            story: 'Langit jingga sore itu terasa jauh lebih indah karena ada kamu di sampingku, tertawa kecil membicarakan hal-hal sederhana.',
            rotate: '1.2deg'
        },
        {
            id: 'm3',
            title: 'Malam Panjang Penuh Tawa',
            date: '19 Agustus 2024',
            illustration: 'stars',
            story: 'Berjalan menyusuri lampu kota sambil berbagi earphone dan menyanyikan lagu favorit kita berdua.',
            rotate: '-1deg'
        }
    ],
    letters: [
        {
            id: 'l1',
            title: 'Buka saat kamu rindu',
            body: 'Hai sayang,\n\nKalau kamu membuka amplop ini, berarti jarak atau kesibukan sedang membuat kita sedikit berjauhan. Pejamkan mata sebentar ya—ingat bahwa di sudut kota ini, ada aku yang selalu memikirkanmu dan tidak sabar untuk segera memelukmu lagi.'
        },
        {
            id: 'l2',
            title: 'Buka saat harimu berat',
            body: 'Tarik napas pelan-pelan, ya.\n\nKamu tidak harus selalu kuat setiap saat. Kalau hari ini terasa melelahkan, bersandarlah sebentar. Aku sangat bangga dengan setiap langkah kecil yang sudah kamu perjuangkan hari ini. Aku selalu ada di timmu.'
        },
        {
            id: 'l3',
            title: 'Alasan aku sayang kamu',
            body: 'Bukan hanya karena senyummu yang menenangkan, tapi karena cara kamu peduli pada hal-hal kecil, caramu mendengarkan ceritaku tanpa menghakimi, dan rasa aman yang selalu hadir setiap kali aku bersamamu.'
        }
    ],
    dailyNotes: [],
    bucketList: [
        { id: 'b1', text: 'Road trip berdua menyusuri pantai saat matahari terbenam', done: true },
        { id: 'b2', text: 'Masak resep makan malam favorit bersama di dapur', done: false },
        { id: 'b3', text: 'Nonton konser musisi kesukaan kita di barisan depan', done: false },
        { id: 'b4', text: 'Piknik sore sambil baca buku dan makan camilan', done: true },
        { id: 'b5', text: 'Foto studio bertema vintage hitam-putih', done: false }
    ]
};

let appState = loadData();
let activeLetterId = null;

function loadData() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            return { ...defaultData, ...JSON.parse(saved) };
        }
    } catch (e) {
        console.error('Gagal memuat data:', e);
    }
    return JSON.parse(JSON.stringify(defaultData));
}

function saveData() {
    if (typeof canEdit === 'function' && !canEdit()) return;
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
    } catch (e) {
        console.error('Gagal menyimpan data:', e);
    }
    if (typeof pushRemote === 'function') pushRemote();
}

// =========================================================================
// ILUSTRASI SVG HANGAT UNTUK KARTU POLAROID
// =========================================================================
function getIllustrationSVG(type) {
    const svgs = {
        coffee: `
            <svg viewBox="0 0 320 190" class="w-full h-full object-cover">
                <rect width="320" height="190" fill="#F5E6D8"/>
                <circle cx="245" cy="52" r="28" fill="#E8C3A5" opacity="0.7"/>
                <path d="M0 145 Q160 130 320 145 L320 190 L0 190 Z" fill="#DFC3AC"/>
                <!-- Dua Cangkir Hangat -->
                <g transform="translate(95, 78)">
                    <path d="M10 25 H55 V55 C55 68 45 75 32.5 75 C20 75 10 68 10 55 Z" fill="#C86D51"/>
                    <path d="M55 32 H63 C68 32 71 36 71 42 C71 48 68 52 63 52 H55" fill="none" stroke="#C86D51" stroke-width="5"/>
                    <path d="M24 14 Q20 6 26 0 M38 14 Q34 6 40 0" fill="none" stroke="#9C7A65" stroke-width="2.5" stroke-linecap="round"/>
                </g>
                <g transform="translate(155, 84)">
                    <path d="M10 25 H52 V52 C52 64 42 70 31 70 C20 70 10 64 10 52 Z" fill="#7A9A82"/>
                    <path d="M52 32 H59 C64 32 67 36 67 41 C67 46 64 50 59 50 H52" fill="none" stroke="#7A9A82" stroke-width="4.5"/>
                    <path d="M26 14 Q22 7 28 1" fill="none" stroke="#9C7A65" stroke-width="2.5" stroke-linecap="round"/>
                </g>
                <path d="M158 56 C158 51 151 48 148 53 C145 48 138 51 138 56 C138 63 148 69 148 69 C148 69 158 63 158 56 Z" fill="#C86D51"/>
            </svg>`,
        sunset: `
            <svg viewBox="0 0 320 190" class="w-full h-full object-cover">
                <rect width="320" height="190" fill="#F9DEC9"/>
                <circle cx="160" cy="112" r="46" fill="#E88D67"/>
                <path d="M0 125 Q85 105 170 125 T320 120 L320 190 L0 190 Z" fill="#C86D51" opacity="0.85"/>
                <path d="M0 145 Q110 132 220 148 T320 142 L320 190 L0 190 Z" fill="#593E34"/>
                <path d="M65 55 Q72 48 79 55 Q86 48 93 55" fill="none" stroke="#8C5A48" stroke-width="2" stroke-linecap="round"/>
                <path d="M215 45 Q220 40 225 45 Q230 40 235 45" fill="none" stroke="#8C5A48" stroke-width="2" stroke-linecap="round"/>
            </svg>`,
        stars: `
            <svg viewBox="0 0 320 190" class="w-full h-full object-cover">
                <rect width="320" height="190" fill="#23273D"/>
                <circle cx="245" cy="48" r="22" fill="#F4D598"/>
                <circle cx="236" cy="43" r="20" fill="#23273D"/>
                <circle cx="65" cy="42" r="2.2" fill="#FFFDF9"/>
                <circle cx="115" cy="68" r="1.8" fill="#F4D598"/>
                <circle cx="175" cy="36" r="2.5" fill="#FFFDF9"/>
                <circle cx="140" cy="92" r="1.5" fill="#FFFDF9"/>
                <circle cx="280" cy="88" r="2" fill="#F4D598"/>
                <path d="M0 148 Q160 125 320 152 L320 190 L0 190 Z" fill="#171A29"/>
                <path d="M88 34 L90 41 L97 43 L90 45 L88 52 L86 45 L79 43 L86 41 Z" fill="#F4D598"/>
            </svg>`,
        flowers: `
            <svg viewBox="0 0 320 190" class="w-full h-full object-cover">
                <rect width="320" height="190" fill="#EFECE6"/>
                <circle cx="160" cy="95" r="65" fill="#E3DDD1" opacity="0.6"/>
                <path d="M160 165 V95 M160 135 Q135 120 125 105 M160 125 Q185 110 195 95" stroke="#688B72" stroke-width="4" stroke-linecap="round" fill="none"/>
                <circle cx="160" cy="82" r="16" fill="#D97B66"/>
                <circle cx="160" cy="82" r="6" fill="#F4D598"/>
                <circle cx="122" cy="98" r="13" fill="#E5A99B"/>
                <circle cx="122" cy="98" r="5" fill="#F4D598"/>
                <circle cx="198" cy="88" r="14" fill="#C86D51"/>
                <circle cx="198" cy="88" r="5" fill="#F4D598"/>
            </svg>`
    };
    return svgs[type] || svgs.coffee;
}

// =========================================================================
// RENDER UI COMPONENTS
// =========================================================================
function applyTheme(themeName) {
    document.documentElement.setAttribute('data-theme', themeName);
    document.querySelectorAll('.theme-btn').forEach(btn => {
        if (btn.dataset.themeChoice === themeName) {
            btn.classList.add('ring-2', 'ring-accent', 'bg-accentSoft/40');
        } else {
            btn.classList.remove('ring-2', 'ring-accent', 'bg-accentSoft/40');
        }
    });
}

function renderHeaderAndHero() {
    document.getElementById('display-name-1').textContent = appState.name1;
    document.getElementById('display-name-2').textContent = appState.name2;
    document.getElementById('footer-names').textContent = `${appState.name1} & ${appState.name2}`;
    document.getElementById('display-subtitle').textContent = appState.subtitle;
    document.getElementById('display-quote').textContent = appState.quote;

    const d = new Date(appState.startDate);
    if (!isNaN(d.getTime())) {
        const options = { day: 'numeric', month: 'long', year: 'numeric' };
        document.getElementById('display-start-date').textContent = d.toLocaleDateString('id-ID', options);
    }
}

function renderMemories() {
    const grid = document.getElementById('memories-grid');
    grid.innerHTML = appState.memories.map((mem, idx) => {
        const rot = mem.rotate || (idx % 2 === 0 ? '-1deg' : '1.2deg');
        return `
        <article class="polaroid-card rounded-2xl p-4 pb-6 relative flex flex-col justify-between group" style="transform: rotate(${rot});">
            <div class="washi-tape"></div>
            <div>
                <div class="w-full h-44 rounded-xl overflow-hidden mb-4 border border-borderWarm/60 bg-bgSoft">
                    ${mem.photo ? `<img ${mem.photo.startsWith('data:') ? `src="${escapeHTML(mem.photo)}"` : `data-photo-path="${escapeHTML(typeof photoPath === 'function' ? photoPath(mem.photo) : mem.photo)}"`} alt="${escapeHTML(mem.title)}" loading="lazy" class="w-full h-full object-cover">` : getIllustrationSVG(mem.illustration)}
                </div>
                <div class="flex items-center justify-between gap-2 mb-1.5">
                    <span class="font-handwriting text-xl text-accent font-semibold">${escapeHTML(mem.date)}</span>
                    <button onclick="deleteMemory('${mem.id}')" class="opacity-0 group-hover:opacity-100 text-xs text-textMuted hover:text-red-500 transition-opacity" title="Hapus kenangan">Hapus</button>
                </div>
                <h3 class="font-serif text-xl font-bold text-textMain mb-2">${escapeHTML(mem.title)}</h3>
                <p class="text-sm text-textMuted leading-relaxed">${escapeHTML(mem.story)}</p>
            </div>
        </article>`;
    }).join('');
    if (typeof hydratePhotos === 'function') hydratePhotos();
}

function renderLetters() {
    const grid = document.getElementById('letters-grid');
    grid.innerHTML = appState.letters.map((letter, index) => `
        <div onclick="openLetter('${letter.id}')" class="cursor-pointer group bg-bgCard border border-borderWarm hover:border-accent rounded-3xl p-6 shadow-sm hover:shadow-md transition-all relative overflow-hidden flex flex-col justify-between min-h-[185px]">
            <!-- Dekorasi Garis Amplop -->
            <div class="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-accent/40 via-accent to-accent/40"></div>
            
            <div class="flex items-start justify-between">
                <div class="w-11 h-11 rounded-2xl bg-accentSoft text-accent flex items-center justify-center group-hover:scale-110 transition-transform">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                    </svg>
                </div>
                <span class="font-handwriting text-lg text-textMuted">Surat #0${index + 1}</span>
            </div>

            <div class="mt-5">
                <h3 class="font-serif text-xl font-bold text-textMain group-hover:text-accent transition-colors">${escapeHTML(letter.title)}</h3>
                <p class="text-xs text-textMuted mt-1.5 flex items-center gap-1">
                    <span>Ketuk untuk membuka segel</span>
                    <span class="group-hover:translate-x-1 transition-transform">&rarr;</span>
                </p>
            </div>
        </div>
    `).join('');
}

function renderBucketList() {
    const listEl = document.getElementById('bucket-list');
    const total = appState.bucketList.length;
    const doneCount = appState.bucketList.filter(i => i.done).length;
    document.getElementById('bucket-progress-text').textContent = `${doneCount}/${total} Tercapai`;

    listEl.innerHTML = appState.bucketList.map(item => `
        <li class="flex items-center justify-between gap-3 p-3 rounded-2xl border ${item.done ? 'bg-bgSoft/50 border-borderWarm/50' : 'bg-bgMain/60 border-borderWarm'} transition-all group">
            <label class="flex items-center gap-3 cursor-pointer flex-grow select-none">
                <input type="checkbox" ${item.done ? 'checked' : ''} onchange="toggleBucket('${item.id}')" class="w-5 h-5 rounded-lg accent-[var(--accent)] cursor-pointer">
                <span class="text-sm ${item.done ? 'line-through text-textMuted' : 'text-textMain font-medium'}">${escapeHTML(item.text)}</span>
            </label>
            <button onclick="deleteBucket('${item.id}')" class="opacity-0 group-hover:opacity-100 text-xs text-textMuted hover:text-red-500 px-2 py-1 transition-opacity" title="Hapus">&times;</button>
        </li>
    `).join('');
}

// =========================================================================
// LIVE RELATIONSHIP COUNTER
// =========================================================================
function updateCounter() {
    const start = new Date(appState.startDate);
    const now = new Date();
    
    if (isNaN(start.getTime())) return;

    let diffMs = now - start;
    if (diffMs < 0) diffMs = 0;

    // Hitung Tahun, Bulan, Hari secara kalender akurat
    let years = now.getFullYear() - start.getFullYear();
    let months = now.getMonth() - start.getMonth();
    let days = now.getDate() - start.getDate();

    if (days < 0) {
        months--;
        const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
        days += prevMonth.getDate();
    }
    if (months < 0) {
        years--;
        months += 12;
    }
    if (years < 0) {
        years = 0; months = 0; days = 0;
    }

    const totalSeconds = Math.floor(diffMs / 1000);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    const totalDays = Math.floor(totalSeconds / 86400);

    document.getElementById('cnt-years').textContent = years;
    document.getElementById('cnt-months').textContent = months;
    document.getElementById('cnt-days').textContent = days;
    document.getElementById('cnt-hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('cnt-minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('cnt-seconds').textContent = String(seconds).padStart(2, '0');
    document.getElementById('total-days-badge').textContent = `Total ${totalDays.toLocaleString('id-ID')} hari penuh cerita bersama`;
}

// =========================================================================
// INTERAKSI: KENANGAN, SURAT, BUCKET LIST, PENGATURAN
// =========================================================================
// Kompres foto di browser (maks 1200px, JPEG) sebelum diunggah
function compressImage(file, maxSize = 1200, quality = 0.82) {
    return new Promise((resolve, reject) => {
        const img = new Image();
        const url = URL.createObjectURL(file);
        img.onload = () => {
            const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
            const canvas = document.createElement('canvas');
            canvas.width = Math.round(img.width * scale);
            canvas.height = Math.round(img.height * scale);
            canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
            URL.revokeObjectURL(url);
            canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('Gagal memproses foto')), 'image/jpeg', quality);
        };
        img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('File bukan gambar yang valid')); };
        img.src = url;
    });
}

function blobToDataURL(blob) {
    return new Promise((resolve, reject) => {
        const r = new FileReader();
        r.onload = () => resolve(r.result);
        r.onerror = reject;
        r.readAsDataURL(blob);
    });
}

// Simpan foto: ke Supabase Storage bila tersedia, jika tidak sebagai data URL (mode lokal)
async function storePhoto(file) {
    const blob = await compressImage(file);
    if (typeof uploadPhoto === 'function' && supabaseReady) return uploadPhoto(blob);
    return blobToDataURL(blob);
}

function previewMemoryPhoto(input) {
    const box = document.getElementById('mem-photo-preview');
    const file = input.files && input.files[0];
    if (!file) { box.classList.add('hidden'); return; }
    box.src = URL.createObjectURL(file);
    box.classList.remove('hidden');
}

async function handleAddMemory(e) {
    e.preventDefault();
    if (!canEdit()) return requireLogin();
    const title = document.getElementById('mem-title').value.trim();
    const date = document.getElementById('mem-date').value.trim();
    const illustration = document.getElementById('mem-illustration').value;
    const story = document.getElementById('mem-story').value.trim();
    const file = document.getElementById('mem-photo').files[0];

    if (!title || !story) return;

    const submitBtn = e.target.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    let photo = null;
    try {
        if (file) photo = await storePhoto(file);
    } catch (err) {
        console.error(err);
        showToast('Gagal mengunggah foto ⚠️');
        submitBtn.disabled = false;
        return;
    }

    appState.memories.unshift({
        id: 'm_' + Date.now(),
        title,
        date,
        illustration,
        photo,
        story,
        rotate: (Math.random() * 3 - 1.5).toFixed(1) + 'deg'
    });

    saveData();
    renderMemories();
    e.target.reset();
    document.getElementById('mem-photo-preview').classList.add('hidden');
    submitBtn.disabled = false;
    closeModal('modal-add-memory');
    showToast('Kenangan baru berhasil ditambahkan 📸');
}

function deleteMemory(id) {
    const mem = appState.memories.find(m => m.id === id);
    if (mem && mem.photo && typeof removePhoto === 'function') removePhoto(mem.photo);
    appState.memories = appState.memories.filter(m => m.id !== id);
    saveData();
    renderMemories();
    showToast('Kenangan dihapus');
}

function openLetter(id) {
    const letter = appState.letters.find(l => l.id === id);
    if (!letter) return;
    activeLetterId = id;
    document.getElementById('read-letter-title').textContent = letter.title;
    document.getElementById('read-letter-body').textContent = letter.body;
    
    document.getElementById('letter-view-mode').classList.remove('hidden');
    document.getElementById('letter-edit-mode').classList.add('hidden');
    openModal('modal-read-letter');
}

function enableEditLetter() {
    const letter = appState.letters.find(l => l.id === activeLetterId);
    if (!letter) return;
    document.getElementById('edit-letter-title').value = letter.title;
    document.getElementById('edit-letter-body').value = letter.body;
    document.getElementById('letter-view-mode').classList.add('hidden');
    document.getElementById('letter-edit-mode').classList.remove('hidden');
}

function cancelEditLetter() {
    document.getElementById('letter-view-mode').classList.remove('hidden');
    document.getElementById('letter-edit-mode').classList.add('hidden');
}

function saveEditedLetter() {
    const letter = appState.letters.find(l => l.id === activeLetterId);
    if (!letter) return;
    const newTitle = document.getElementById('edit-letter-title').value.trim();
    const newBody = document.getElementById('edit-letter-body').value.trim();
    if (newTitle && newBody) {
        letter.title = newTitle;
        letter.body = newBody;
        saveData();
        renderLetters();
        document.getElementById('read-letter-title').textContent = newTitle;
        document.getElementById('read-letter-body').textContent = newBody;
        cancelEditLetter();
        showToast('Isi surat diperbarui 💌');
    }
}

function handleAddLetter(e) {
    e.preventDefault();
    const title = document.getElementById('new-letter-title').value.trim();
    const body = document.getElementById('new-letter-body').value.trim();
    if (!title || !body) return;

    appState.letters.push({
        id: 'l_' + Date.now(),
        title,
        body
    });
    saveData();
    renderLetters();
    e.target.reset();
    closeModal('modal-add-letter');
    showToast('Amplop surat baru siap dibuka ✉️');
}

function handleAddBucket(e) {
    e.preventDefault();
    const input = document.getElementById('input-bucket');
    const text = input.value.trim();
    if (!text) return;

    appState.bucketList.unshift({
        id: 'b_' + Date.now(),
        text,
        done: false
    });
    saveData();
    renderBucketList();
    input.value = '';
    showToast('Impian baru ditambahkan ✨');
}

function toggleBucket(id) {
    const item = appState.bucketList.find(b => b.id === id);
    if (item) {
        item.done = !item.done;
        saveData();
        renderBucketList();
        if (item.done) {
            sendVirtualHug();
            showToast('Yeay! Satu impian tercapai 🎉');
        }
    }
}

function deleteBucket(id) {
    appState.bucketList = appState.bucketList.filter(b => b.id !== id);
    saveData();
    renderBucketList();
}

// =========================================================================
// PENGATURAN & TEMA
// =========================================================================
let tempTheme = appState.theme;

function previewTheme(themeName) {
    tempTheme = themeName;
    applyTheme(themeName);
}

function saveSettings(e) {
    e.preventDefault();
    appState.name1 = document.getElementById('set-name1').value.trim() || 'Aku';
    appState.name2 = document.getElementById('set-name2').value.trim() || 'Kamu';
    appState.startDate = document.getElementById('set-date').value;
    appState.subtitle = document.getElementById('set-subtitle').value.trim();
    appState.quote = document.getElementById('set-quote').value.trim();
    appState.theme = tempTheme;

    saveData();
    renderHeaderAndHero();
    updateCounter();
    closeModal('modal-settings');
    showToast('Ruang Kita telah diperbarui ✨');
}

function resetDefaultData() {
    if (!canEdit()) return requireLogin();
    localStorage.removeItem(STORAGE_KEY);
    appState = JSON.parse(JSON.stringify(defaultData));
    saveData();
    tempTheme = appState.theme;
    initAll();
    closeModal('modal-settings');
    showToast('Dikembalikan ke pengaturan awal');
}

// =========================================================================
// KAPSUL HARIAN & PELUKAN VIRTUAL
// =========================================================================
const dailyNotes = [
    '"Jangan lupa minum air putih dan istirahat sebentar ya hari ini. Kamu sudah melakukan yang terbaik."',
    '"Kalau dunia terasa terlalu bising, ingat kamu selalu punya tempat pulang di pelukanku."',
    '"Terima kasih sudah hadir dan membuat hari-hari biasa terasa jauh lebih berarti."',
    '"Aku mungkin tidak selalu sempurna, tapi rasa sayangku ke kamu selalu utuh setiap hari."',
    '"Semoga hal-hal baik selalu menemukanmu hari ini, sama seperti aku yang bersyukur menemukanmu."'
];
let noteIdx = 0;

function getAllNotes() {
    return [...(appState.dailyNotes || []).map(n => n.text), ...dailyNotes];
}

// Pesan awal dipilih berdasarkan hari, jadi berganti setiap hari
function renderDailyNote(index) {
    const all = getAllNotes();
    if (index === undefined) index = Math.floor(Date.now() / 86400000) % all.length;
    noteIdx = index % all.length;
    document.getElementById('daily-note-text').textContent = all[noteIdx];
}

function nextDailyNote() {
    const all = getAllNotes();
    noteIdx = (noteIdx + 1) % all.length;
    const el = document.getElementById('daily-note-text');
    el.style.opacity = 0;
    setTimeout(() => {
        el.textContent = all[noteIdx];
        el.style.opacity = 1;
    }, 180);
}

function renderCustomNotes() {
    const list = document.getElementById('custom-notes-list');
    const notes = appState.dailyNotes || [];
    list.innerHTML = notes.length ? notes.map(n => `
        <li class="flex items-start justify-between gap-3 p-3 rounded-xl bg-bgMain border border-borderWarm text-sm text-textMain">
            <span class="leading-relaxed">${escapeHTML(n.text)}</span>
            <button onclick="deleteDailyNote('${n.id}')" class="text-xs text-textMuted hover:text-red-500 shrink-0">Hapus</button>
        </li>`).join('')
        : '<li class="text-xs text-textMuted">Belum ada pesan buatanmu.</li>';
}

function handleAddNote(e) {
    e.preventDefault();
    if (!canEdit()) return requireLogin();
    const input = document.getElementById('new-note-text');
    const text = input.value.trim();
    if (!text) return;
    appState.dailyNotes = appState.dailyNotes || [];
    appState.dailyNotes.unshift({ id: 'n_' + Date.now(), text });
    saveData();
    input.value = '';
    renderCustomNotes();
    renderDailyNote(0); // tampilkan pesan baru
    showToast('Pesan kapsul ditambahkan 💌');
}

function deleteDailyNote(id) {
    if (!canEdit()) return requireLogin();
    appState.dailyNotes = (appState.dailyNotes || []).filter(n => n.id !== id);
    saveData();
    renderCustomNotes();
    renderDailyNote(0);
    showToast('Pesan dihapus');
}

function sendVirtualHug() {
    const container = document.getElementById('hearts-container');
    const emojis = ['🤍', '🧡', '✨', '🤎', '🥰'];
    
    for (let i = 0; i < 14; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'floating-heart text-2xl sm:text-3xl select-none';
            heart.textContent = emojis[Math.floor(Math.random() * emojis.length)];
            heart.style.left = (10 + Math.random() * 80) + 'vw';
            heart.style.animationDuration = (2.5 + Math.random() * 1.5) + 's';
            container.appendChild(heart);
            
            setTimeout(() => heart.remove(), 4000);
        }, i * 110);
    }
    showToast(`Pelukan hangat terkirim untuk ${appState.name2}! 🤗`);
}

// =========================================================================
// PEMUTAR MUSIK (YOUTUBE IFRAME API)
// =========================================================================
const YT_VIDEO_ID = 'grp6FCnioMM'; // Nadhif Basalamah - kota ini tak sama tanpamu
let ytPlayer = null;
let ytReady = false;
let ytPendingPlay = false;
let isPlayingMusic = false;
let lyricTimer = null;

// Musik latar utama: file mp3 lokal. Jika file tidak ada / gagal dimuat, pakai YouTube.
const bgAudio = document.getElementById('bg-audio');
let audioOk = !!bgAudio && bgAudio.networkState !== 3 && !bgAudio.error;

function useYouTubeFallback() {
    audioOk = false;
    document.getElementById('yt-wrap').classList.remove('hidden');
    loadYouTubeAPI();
}

if (bgAudio) {
    bgAudio.volume = 0.4;
    bgAudio.addEventListener('error', useYouTubeFallback);
    bgAudio.addEventListener('play', () => setMusicUI(true, 'Sedang mengalun...'));
    bgAudio.addEventListener('pause', () => setMusicUI(false, 'Dijeda • Ketuk untuk lanjut'));
}

const lyricsList = [
    '"Di antara riuh dunia, suaramu adalah rumah paling tenang..."',
    '"Setiap detik bersamamu adalah melodi yang tak pernah bosan kuulang..."',
    '"Biar waktu berjalan pelan, asal genggamanku tetap di tanganmu..."'
];
let lyricIndex = 0;

function rotateLyric() {
    lyricIndex++;
    document.getElementById('song-lyric').textContent = lyricsList[lyricIndex % lyricsList.length];
}

function setMusicUI(playing, statusText) {
    isPlayingMusic = playing;
    document.getElementById('icon-play').classList.toggle('hidden', playing);
    document.getElementById('icon-pause').classList.toggle('hidden', !playing);
    document.getElementById('audio-eq').classList.toggle('eq-playing', playing);
    if (statusText) document.getElementById('music-status').textContent = statusText;
    clearInterval(lyricTimer);
    if (playing) lyricTimer = setInterval(rotateLyric, 6000);
}

function onYTStateChange(e) {
    const S = window.YT.PlayerState;
    if (e.data === S.PLAYING) setMusicUI(true, 'Sedang mengalun...');
    else if (e.data === S.PAUSED) setMusicUI(false, 'Dijeda • Ketuk untuk lanjut');
    else if (e.data === S.ENDED) { ytPlayer.seekTo(0); ytPlayer.playVideo(); } // ulang terus
}

// Dipanggil otomatis oleh YouTube IFrame API setelah skrip dimuat
window.onYouTubeIframeAPIReady = function () {
    ytPlayer = new window.YT.Player('yt-player', {
        videoId: YT_VIDEO_ID,
        playerVars: { playsinline: 1, rel: 0, modestbranding: 1 },
        events: {
            onReady: () => {
                ytReady = true;
                if (ytPendingPlay) { ytPendingPlay = false; ytPlayer.playVideo(); }
            },
            onStateChange: onYTStateChange,
            onError: () => setMusicUI(false, 'Video tidak bisa diputar')
        }
    });
};

function loadYouTubeAPI() {
    document.getElementById('yt-wrap').classList.remove('hidden');
    if (document.getElementById('yt-api-script')) return;
    const tag = document.createElement('script');
    tag.id = 'yt-api-script';
    tag.src = 'https://www.youtube.com/iframe_api';
    document.head.appendChild(tag);
}

function toggleAmbientMusic() {
    if (audioOk) {
        if (bgAudio.paused) bgAudio.play().catch(() => {}); else bgAudio.pause();
        return;
    }
    if (!ytReady) {
        // Pemutar belum siap: muat dulu, lalu putar otomatis saat siap
        ytPendingPlay = true;
        document.getElementById('music-status').textContent = 'Memuat lagu...';
        loadYouTubeAPI();
        return;
    }
    if (isPlayingMusic) ytPlayer.pauseVideo(); else ytPlayer.playVideo();
}

// =========================================================================
// MODAL & UTILITY HELPERS
// =========================================================================
function openModal(id) {
    if (PROTECTED_MODALS.includes(id) && !canEdit()) { id = 'modal-login'; showToast('Masuk dulu untuk menyesuaikan Ruang Kita 🔒'); }
    if (id === 'modal-settings') {
        document.getElementById('set-name1').value = appState.name1;
        document.getElementById('set-name2').value = appState.name2;
        document.getElementById('set-date').value = appState.startDate;
        document.getElementById('set-subtitle').value = appState.subtitle;
        document.getElementById('set-quote').value = appState.quote;
        tempTheme = appState.theme;
        applyTheme(tempTheme);
    }
    const modal = document.getElementById(id);
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closeModal(id) {
    if (id === 'modal-settings') {
        applyTheme(appState.theme);
    }
    const modal = document.getElementById(id);
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

let toastTimer = null;
function showToast(msg) {
    const toast = document.getElementById('toast');
    document.getElementById('toast-msg').textContent = msg;
    toast.classList.remove('-translate-y-24', 'opacity-0');
    toast.classList.add('translate-y-0', 'opacity-100');

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        toast.classList.add('-translate-y-24', 'opacity-0');
        toast.classList.remove('translate-y-0', 'opacity-100');
    }, 2800);
}

function escapeHTML(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

// Tutup modal jika klik di luar area kartu
window.addEventListener('click', (e) => {
    ['modal-settings', 'modal-add-memory', 'modal-read-letter', 'modal-add-letter', 'modal-add-note', 'modal-login'].forEach(id => {
        const el = document.getElementById(id);
        if (e.target === el) closeModal(id);
    });
});

function initAll() {
    applyTheme(appState.theme);
    renderHeaderAndHero();
    renderMemories();
    renderLetters();
    renderBucketList();
    renderDailyNote();
    renderCustomNotes();
    const sn = document.getElementById('splash-names');
    if (sn) sn.textContent = `${appState.name1} & ${appState.name2}`;
    updateCounter();
}

// Inisialisasi saat halaman dimuat
initAll();
setInterval(updateCounter, 1000);
if (!audioOk) useYouTubeFallback();

// Layar pembuka: ketukan pengguna mengizinkan browser memutar musik
function enterSite() {
    const splash = document.getElementById('splash');
    splash.classList.add('opacity-0', 'pointer-events-none');
    setTimeout(() => splash.remove(), 700);
    document.body.classList.remove('overflow-hidden', 'locked');
    toggleAmbientMusic();
}
document.body.classList.add('overflow-hidden');
