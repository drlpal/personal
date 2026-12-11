// =========================================================================
// AUTH & SINKRONISASI SUPABASE
// - Pengunjung: hanya bisa melihat.
// - Setelah login: bisa mengubah; data disimpan ke tabel `ruang_kita`.
// - Jika config.js belum diisi: mode lokal (semua bisa edit, tersimpan di browser).
// =========================================================================
const SB_ROW_ID = 1;
const PROTECTED_MODALS = ['modal-settings', 'modal-add-memory', 'modal-add-letter', 'modal-add-note'];
const supabaseReady = !!(window.supabase && window.SUPABASE_URL && window.SUPABASE_ANON_KEY
    && !window.SUPABASE_URL.includes('YOUR_PROJECT_ID'));
const sb = supabaseReady ? window.supabase.createClient(window.SUPABASE_URL, window.SUPABASE_ANON_KEY) : null;
let isAdmin = !supabaseReady; // mode lokal = bebas edit

function canEdit() { return isAdmin; }

function updateAuthUI() {
    document.body.classList.toggle('is-admin', isAdmin);
    // Tombol Keluar hanya muncul setelah login
    const btn = document.getElementById('btn-auth');
    if (btn) btn.classList.toggle('hidden', !(supabaseReady && isAdmin));
    const lbl = document.getElementById('btn-auth-label');
    if (lbl) lbl.textContent = 'Keluar';
}

function requireLogin() { logout(); }
function onAuthButton() { logout(); }

async function handleLogin(e) {
    e.preventDefault();
    const btn = document.getElementById('login-submit');
    const errEl = document.getElementById('login-error');
    errEl.classList.add('hidden');
    btn.disabled = true;
    const { error } = await sb.auth.signInWithPassword({
        email: document.getElementById('login-email').value.trim(),
        password: document.getElementById('login-password').value
    });
    btn.disabled = false;
    if (error) {
        errEl.textContent = 'Email atau password salah.';
        errEl.classList.remove('hidden');
        return;
    }
    isAdmin = true;
    updateAuthUI();
    document.getElementById('login-password').value = '';
    await pullRemote();
    enterSite();
}

async function logout() {
    try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
    await sb.auth.signOut();
    location.reload();
}

async function pushRemote() {
    if (!supabaseReady || !isAdmin) return;
    const { error } = await sb.from('ruang_kita').upsert({
        id: SB_ROW_ID, data: appState, updated_at: new Date().toISOString()
    });
    if (error) {
        console.error('Gagal sinkron ke Supabase:', error);
        showToast('Gagal menyimpan ke server ⚠️');
    }
}

const PHOTO_BUCKET = 'memories';

// Bucket privat: yang disimpan di data adalah path file; URL bertanda tangan dibuat saat menampilkan.
async function uploadPhoto(blob) {
    const path = `${Date.now()}_${Math.random().toString(36).slice(2, 8)}.jpg`;
    const { error } = await sb.storage.from(PHOTO_BUCKET).upload(path, blob, { contentType: 'image/jpeg' });
    if (error) throw error;
    return path;
}

// Mendukung data lama yang menyimpan URL publik penuh
function photoPath(ref) {
    const marker = `/${PHOTO_BUCKET}/`;
    const i = ref.indexOf(marker);
    return ref.startsWith('http') && i !== -1 ? ref.slice(i + marker.length) : ref;
}

async function removePhoto(ref) {
    if (!supabaseReady || !isAdmin || ref.startsWith('data:')) return;
    await sb.storage.from(PHOTO_BUCKET).remove([photoPath(ref)]);
}

// Ganti <img data-photo-path> dengan URL bertanda tangan (berlaku 1 jam)
async function hydratePhotos() {
    if (!supabaseReady) return;
    const imgs = [...document.querySelectorAll('img[data-photo-path]')];
    if (!imgs.length) return;
    const paths = [...new Set(imgs.map(i => i.dataset.photoPath))];
    const { data, error } = await sb.storage.from(PHOTO_BUCKET).createSignedUrls(paths, 3600);
    if (error || !data) { console.error('Gagal memuat foto:', error); return; }
    const map = Object.fromEntries(data.map(d => [d.path, d.signedUrl]));
    imgs.forEach(i => { if (map[i.dataset.photoPath]) i.src = map[i.dataset.photoPath]; });
}

// Nama di layar pembuka hanya ditampilkan setelah data asli dimuat (tidak menampilkan data contoh)
function setSplashNames() {
    const sn = document.getElementById('splash-names');
    if (sn) sn.textContent = `${appState.name1} & ${appState.name2}`;
}

async function pullRemote() {
    const { data, error } = await sb.from('ruang_kita').select('data').eq('id', SB_ROW_ID).maybeSingle();
    if (error) {
        console.error('Gagal memuat dari Supabase:', error);
        showToast('Gagal memuat data dari server ⚠️');
        return;
    }
    if (data && data.data) {
        appState = { ...defaultData, ...data.data };
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(appState)); } catch (e) {}
        initAll();
        setSplashNames();
    } else if (isAdmin && localStorage.getItem(STORAGE_KEY)) {
        // Jika server masih kosong tapi browser punya data lokal, simpan ke server
        await pushRemote();
        setSplashNames();
    }
}

function showSplashState(state) {
    ['splash-loading', 'splash-login', 'splash-enter'].forEach(id =>
        document.getElementById(id).classList.toggle('hidden', id !== 'splash-' + state));
}

async function initAuth() {
    updateAuthUI();
    if (!supabaseReady) { setSplashNames(); showSplashState('enter'); return; } // mode lokal
    const { data } = await sb.auth.getSession();
    isAdmin = !!data.session;
    updateAuthUI();
    sb.auth.onAuthStateChange((event, session) => {
        isAdmin = !!session;
        updateAuthUI();
    });
    if (isAdmin) { await pullRemote(); showSplashState('enter'); }
    else showSplashState('login');
}

initAuth();
