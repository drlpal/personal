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
    const btn = document.getElementById('btn-auth');
    if (!btn) return;
    btn.classList.toggle('hidden', !supabaseReady);
    document.getElementById('btn-auth-label').textContent = isAdmin ? 'Keluar' : 'Masuk';
}

function requireLogin() {
    showToast('Masuk dulu untuk menyesuaikan Ruang Kita 🔒');
    openModal('modal-login');
}

function onAuthButton() {
    if (isAdmin) logout(); else openModal('modal-login');
}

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
    document.getElementById('login-password').value = '';
    closeModal('modal-login');
    showToast('Selamat datang kembali 💛');
}

async function logout() {
    await sb.auth.signOut();
    showToast('Kamu sudah keluar');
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

async function uploadPhoto(blob) {
    const path = `${Date.now()}_${Math.random().toString(36).slice(2, 8)}.jpg`;
    const { error } = await sb.storage.from(PHOTO_BUCKET).upload(path, blob, { contentType: 'image/jpeg' });
    if (error) throw error;
    return sb.storage.from(PHOTO_BUCKET).getPublicUrl(path).data.publicUrl;
}

async function removePhoto(url) {
    if (!supabaseReady || !isAdmin) return;
    const marker = `/${PHOTO_BUCKET}/`;
    const i = url.indexOf(marker);
    if (i === -1) return;
    await sb.storage.from(PHOTO_BUCKET).remove([url.slice(i + marker.length)]);
}

async function pullRemote() {
    const { data, error } = await sb.from('ruang_kita').select('data').eq('id', SB_ROW_ID).maybeSingle();
    if (error) { console.error('Gagal memuat dari Supabase:', error); return; }
    if (data && data.data) {
        appState = { ...defaultData, ...data.data };
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(appState)); } catch (e) {}
        initAll();
    }
}

async function initAuth() {
    updateAuthUI();
    if (!supabaseReady) return;
    const { data } = await sb.auth.getSession();
    isAdmin = !!data.session;
    updateAuthUI();
    sb.auth.onAuthStateChange((_event, session) => {
        isAdmin = !!session;
        updateAuthUI();
    });
    await pullRemote();
}

initAuth();
