/* ============================================================================
   NolBowling 2.0 : Systeme de Comptes, Sauvegarde Cloud & Sync Pseudo (FR/EN/ES)
   Authentification identifiant + mot de passe via Firebase Auth (aucun e-mail
   reel requis : identifiant@nolbowling.app), Cloud Save prive (/users/$uid),
   et mise a jour automatique du pseudo sur tous les classements mondiaux.
   ============================================================================ */
(() => {
  'use strict';

  const ACC_USER_KEY = 'nb_acc_user';
  const FB_REFRESH_KEY = 'nb_fb_refresh';
  const SYNTH_DOMAIN = '@nolbowling.app';

  const TXT = {
    fr: {
      title: 'COMPTE & CLOUD',
      close: 'FERMER X',
      tabLogin: 'CONNEXION',
      tabReg: 'CREER COMPTE',
      lblUser: 'IDENTIFIANT (3 A 16 CAR.)',
      phUser: 'ex: striker99',
      lblPass: 'MOT DE PASSE (6 CAR. MIN)',
      lblRegNick: 'PSEUDO AFFICHE (10 CAR. MAX)',
      phRegNick: 'ex: STRIKER',
      btnLogin: 'SE CONNECTER',
      btnReg: 'CREER MON COMPTE',
      note: 'Aucun e-mail requis. Tes records, boules et succes sont sauvegardes automatiquement dans le cloud.',
      lblNewNick: 'CHANGER DE PSEUDO (MAJ CLASSEMENTS)',
      phNewNick: 'NOUVEAU PSEUDO',
      btnUpdateNick: 'METTRE A JOUR LE PSEUDO',
      btnSync: 'SAUVEGARDER DANS LE CLOUD',
      btnLogout: 'DECONNEXION',
      statRec: 'RECORD',
      statStr: 'STRIKES',
      statAch: 'SUCCES',
      errUserShort: 'Identifiant : 3 a 16 car. (lettres, chiffres, _)',
      errUserReq: 'Saisis ton identifiant (3 car. min).',
      errPassShort: 'Mot de passe : 6 caracteres minimum.',
      errPassReq: 'Saisis ton mot de passe (6 car. min).',
      errExists: 'Cet identifiant est deja pris.',
      errCreds: 'Identifiant ou mot de passe incorrect.',
      errWeak: 'Mot de passe trop court (6 car. minimum).',
      errTooMany: 'Trop de tentatives. Reessaie dans 1 minute.',
      errDisabled: 'Ce compte est desactive.',
      errGeneric: 'Erreur reseau ou serveur. Reessaie.',
      errNet: 'Erreur reseau. Verifie ta connexion.',
      errNickBad: 'Pseudo invalide (1 a 10 caracteres).',
      stCreating: 'Creation du compte en cours...',
      stCreated: 'Compte cree et stats sauvegardees dans le cloud !',
      stLoggingIn: 'Connexion en cours...',
      stRestored: 'Connecte ! Progression cloud restauree.',
      stSynced: 'Connecte ! Progression synchronisee.',
      stLoggedOut: 'Deconnecte. Session invite active.',
      stNickUpdating: 'Mise a jour du pseudo et des classements...',
      stNickSaved: 'Pseudo mis a jour et sauvegarde dans le cloud !',
      stNickLb: (n) => 'Pseudo mis a jour + ' + n + ' classement(s) synchronise(s) !',
      stCloudWait: 'Sauvegarde cloud en cours...',
      stCloudOk: 'Sauvegarde cloud effectuee !',
      stCloudErr: 'Echec sauvegarde cloud.'
    },
    en: {
      title: 'ACCOUNT & CLOUD',
      close: 'CLOSE X',
      tabLogin: 'SIGN IN',
      tabReg: 'CREATE ACCOUNT',
      lblUser: 'USERNAME (3 TO 16 CHARS)',
      phUser: 'e.g. striker99',
      lblPass: 'PASSWORD (6 CHARS MIN)',
      lblRegNick: 'DISPLAY NICKNAME (10 MAX)',
      phRegNick: 'e.g. STRIKER',
      btnLogin: 'SIGN IN',
      btnReg: 'CREATE MY ACCOUNT',
      note: 'No real email required. Your records, balls and trophies are automatically saved in the cloud.',
      lblNewNick: 'CHANGE NICKNAME (UPDATES RANKINGS)',
      phNewNick: 'NEW NICKNAME',
      btnUpdateNick: 'UPDATE NICKNAME',
      btnSync: 'SAVE TO CLOUD NOW',
      btnLogout: 'SIGN OUT',
      statRec: 'BEST',
      statStr: 'STRIKES',
      statAch: 'TROPHIES',
      errUserShort: 'Username: 3 to 16 chars (letters, digits, _)',
      errUserReq: 'Enter your username (3 chars min).',
      errPassShort: 'Password: 6 characters minimum.',
      errPassReq: 'Enter your password (6 chars min).',
      errExists: 'This username is already taken.',
      errCreds: 'Invalid username or password.',
      errWeak: 'Password is too short (6 chars minimum).',
      errTooMany: 'Too many attempts. Try again in 1 minute.',
      errDisabled: 'This account is disabled.',
      errGeneric: 'Network or server error. Please retry.',
      errNet: 'Network error. Check your connection.',
      errNickBad: 'Invalid nickname (1 to 10 characters).',
      stCreating: 'Creating account...',
      stCreated: 'Account created and stats saved to cloud!',
      stLoggingIn: 'Signing in...',
      stRestored: 'Signed in! Cloud progress restored.',
      stSynced: 'Signed in! Progress synced.',
      stLoggedOut: 'Signed out. Guest session active.',
      stNickUpdating: 'Updating nickname and leaderboards...',
      stNickSaved: 'Nickname updated and saved to cloud!',
      stNickLb: (n) => 'Nickname updated + ' + n + ' leaderboard(s) synced!',
      stCloudWait: 'Saving to cloud...',
      stCloudOk: 'Cloud save completed!',
      stCloudErr: 'Cloud save failed.'
    },
    es: {
      title: 'CUENTA Y NUBE',
      close: 'CERRAR X',
      tabLogin: 'INICIAR SESION',
      tabReg: 'CREAR CUENTA',
      lblUser: 'USUARIO (3 A 16 CAR.)',
      phUser: 'ej: bolero99',
      lblPass: 'CONTRASENA (MIN. 6 CAR.)',
      lblRegNick: 'APODO VISIBLE (MAX. 10 CAR.)',
      phRegNick: 'ej: CAMPEON',
      btnLogin: 'INICIAR SESION',
      btnReg: 'CREAR MI CUENTA',
      note: 'Sin correo real. Tus records, bolas y logros se guardan automaticamente en la nube.',
      lblNewNick: 'CAMBIAR APODO (ACT. RANKINGS)',
      phNewNick: 'NUEVO APODO',
      btnUpdateNick: 'ACTUALIZAR APODO',
      btnSync: 'GUARDAR EN LA NUBE',
      btnLogout: 'CERRAR SESION',
      statRec: 'RECORD',
      statStr: 'CHUZAS',
      statAch: 'LOGROS',
      errUserShort: 'Usuario: 3 a 16 car. (letras, numeros, _)',
      errUserReq: 'Escribe tu usuario (min. 3 car.).',
      errPassShort: 'Contrasena: minimo 6 caracteres.',
      errPassReq: 'Escribe tu contrasena (min. 6 car.).',
      errExists: 'Ese usuario ya esta ocupado.',
      errCreds: 'Usuario o contrasena incorrectos.',
      errWeak: 'Contrasena muy corta (minimo 6 car.).',
      errTooMany: 'Demasiados intentos. Intenta en 1 minuto.',
      errDisabled: 'Esta cuenta esta desactivada.',
      errGeneric: 'Error de red o servidor. Reintenta.',
      errNet: 'Error de red. Revisa tu conexion.',
      errNickBad: 'Apodo invalido (1 a 10 caracteres).',
      stCreating: 'Creando cuenta...',
      stCreated: 'Cuenta creada y progreso guardado en la nube!',
      stLoggingIn: 'Iniciando sesion...',
      stRestored: 'Conectado! Progreso de la nube restaurado.',
      stSynced: 'Conectado! Progreso sincronizado.',
      stLoggedOut: 'Sesion cerrada. Modo invitado activo.',
      stNickUpdating: 'Actualizando apodo y rankings...',
      stNickSaved: 'Apodo actualizado y guardado en la nube!',
      stNickLb: (n) => 'Apodo actualizado + ' + n + ' ranking(s) sincronizado(s)!',
      stCloudWait: 'Guardando en la nube...',
      stCloudOk: 'Guardado en la nube listo!',
      stCloudErr: 'Error al guardar en la nube.'
    }
  };

  let currentUser = '';
  try { currentUser = String(localStorage.getItem(ACC_USER_KEY) || '').trim().toLowerCase(); } catch (e) {}
  let cloudSaveTimer = null;

  function bridge() { return window.NB_GAME_BRIDGE || null; }

  function getLang() {
    const b = bridge();
    let l = b && b.getLang ? b.getLang() : '';
    if (!l) { try { l = localStorage.getItem('nb_lang') || 'fr'; } catch (e) { l = 'fr'; } }
    return TXT[l] ? l : 'fr';
  }

  function t() { return TXT[getLang()] || TXT.fr; }

  function cleanUsername(raw) {
    return String(raw || '').trim().toLowerCase().replace(/[^a-z0-9_]/g, '').slice(0, 16);
  }

  function toSynthEmail(user) {
    return cleanUsername(user) + SYNTH_DOMAIN;
  }

  function mapFirebaseError(msg) {
    const m = String(msg || '').toUpperCase();
    const d = t();
    if (m.includes('EMAIL_EXISTS')) return d.errExists;
    if (m.includes('INVALID_LOGIN_CREDENTIALS') || m.includes('EMAIL_NOT_FOUND') || m.includes('INVALID_PASSWORD')) {
      return d.errCreds;
    }
    if (m.includes('WEAK_PASSWORD')) return d.errWeak;
    if (m.includes('TOO_MANY_ATTEMPTS')) return d.errTooMany;
    if (m.includes('USER_DISABLED')) return d.errDisabled;
    return d.errGeneric;
  }

  function setStatus(text, type = 'info') {
    const el = document.getElementById('accStatus');
    if (!el) return;
    el.textContent = text || '';
    el.className = 'acc-status ' + (type ? 'acc-' + type : '');
  }

  function mergeStats(local, cloud) {
    if (!cloud || typeof cloud !== 'object') return local;
    const merged = { ...local };
    merged.best = Math.max(Number(local.best) || 0, Number(cloud.best) || 0);
    merged.strikes = Math.max(Number(local.strikes) || 0, Number(cloud.strikes) || 0);
    merged.spares = Math.max(Number(local.spares) || 0, Number(cloud.spares) || 0);
    merged.maxStreak = Math.max(Number(local.maxStreak) || 0, Number(cloud.maxStreak) || 0);
    merged.games = Math.max(Number(local.games) || 0, Number(cloud.games) || 0);
    merged.powerups = Math.max(Number(local.powerups) || 0, Number(cloud.powerups) || 0);
    merged.goldenPins = Math.max(Number(local.goldenPins) || 0, Number(cloud.goldenPins) || 0);
    if (typeof cloud.skin === 'number') merged.skin = cloud.skin;
    if (typeof cloud.theme === 'number') merged.theme = cloud.theme;
    if (typeof cloud.crt === 'boolean') merged.crt = cloud.crt;
    if (cloud.nick && String(cloud.nick).trim()) merged.nick = String(cloud.nick).trim();
    merged.challenges = { ...(local.challenges || {}), ...(cloud.challenges || {}) };
    merged.achievements = { ...(local.achievements || {}), ...(cloud.achievements || {}) };
    return merged;
  }

  async function pushCloudSaveNow() {
    const b = bridge();
    if (!b || !currentUser) return false;
    const ok = await b.ensureAuth();
    const auth = b.getAuth();
    if (!ok || !auth.uid || !auth.idToken) return false;
    try {
      const payload = { username: currentUser, stats: b.getStats(), updatedAt: Date.now() };
      const res = await fetch(b.dbUrl + '/users/' + auth.uid + '/save.json?auth=' + encodeURIComponent(auth.idToken), {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      return res.ok;
    } catch (e) {}
    return false;
  }

  function queueCloudSave() {
    if (!currentUser) return;
    if (cloudSaveTimer) clearTimeout(cloudSaveTimer);
    cloudSaveTimer = setTimeout(() => { cloudSaveTimer = null; pushCloudSaveNow(); }, 1200);
  }

  async function pullCloudSave() {
    const b = bridge();
    if (!b || !currentUser) return false;
    const ok = await b.ensureAuth();
    const auth = b.getAuth();
    if (!ok || !auth.uid || !auth.idToken) return false;
    try {
      const res = await fetch(b.dbUrl + '/users/' + auth.uid + '/save.json?auth=' + encodeURIComponent(auth.idToken), { cache: 'no-store' });
      if (!res.ok) return false;
      const data = await res.json();
      if (data && data.stats && typeof data.stats === 'object') {
        b.applyRestoredStats(mergeStats(b.getStats(), data.stats));
        return true;
      }
    } catch (e) {}
    return false;
  }

  async function updateLeaderboardNicks(newNick) {
    const b = bridge();
    if (!b) return 0;
    const ok = await b.ensureAuth();
    const auth = b.getAuth();
    if (!ok || !auth.uid || !auth.idToken) return 0;
    let updatedCount = 0;
    const cleanNick = b.sanitizeNick(newNick, 'JOUEUR');
    const stObj = b.getStats();
    for (const mIdx of [0, 1, 2]) {
      const path = 'leaderboards/m' + mIdx + '/' + auth.uid;
      try {
        const r = await fetch(b.dbUrl + '/' + path + '.json', { cache: 'no-store' });
        if (!r.ok) continue;
        const existing = await r.json();
        if (existing && typeof existing.score === 'number' && existing.score > 0) {
          const putRes = await fetch(b.dbUrl + '/' + path + '.json?auth=' + encodeURIComponent(auth.idToken), {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              nick: cleanNick,
              score: existing.score,
              strikes: Math.max(0, Math.floor(Number(existing.strikes) || 0)),
              skin: typeof stObj.skin === 'number' ? stObj.skin : (existing.skin || 0),
              ts: existing.ts || Date.now()
            })
          });
          if (putRes.ok) updatedCount++;
        }
      } catch (e) {}
    }
    b.syncLeaderboards(true);
    return updatedCount;
  }

  async function register(rawUser, password, rawNick) {
    const b = bridge();
    if (!b) return;
    const d = t();
    const user = cleanUsername(rawUser);
    if (user.length < 3) { setStatus(d.errUserShort, 'err'); return; }
    if (!password || password.length < 6) { setStatus(d.errPassShort, 'err'); return; }
    const nick = b.sanitizeNick(rawNick || user.toUpperCase(), 'JOUEUR');

    setStatus(d.stCreating, 'info');
    try {
      const res = await fetch('https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=' + b.apiKey, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: toSynthEmail(user), password, returnSecureToken: true })
      });
      const data = await res.json();
      if (!res.ok || !data.idToken || !data.localId) {
        setStatus(mapFirebaseError(data && data.error && data.error.message), 'err');
        return;
      }
      currentUser = user;
      try {
        localStorage.setItem(ACC_USER_KEY, user);
        localStorage.setItem(FB_REFRESH_KEY, data.refreshToken);
      } catch (e) {}
      b.setAuth(data.localId, data.idToken, data.refreshToken, Number(data.expiresIn) || 3600);
      b.setNick(nick);
      await pushCloudSaveNow();
      const stObj = b.getStats();
      if (stObj.best > 0) b.submitBestScore(0, stObj.best, stObj.strikes);
      b.sendPresence();
      setStatus(d.stCreated, 'ok');
      renderModal();
    } catch (e) { setStatus(d.errNet, 'err'); }
  }

  async function login(rawUser, password) {
    const b = bridge();
    if (!b) return;
    const d = t();
    const user = cleanUsername(rawUser);
    if (user.length < 3) { setStatus(d.errUserReq, 'err'); return; }
    if (!password || password.length < 6) { setStatus(d.errPassReq, 'err'); return; }

    setStatus(d.stLoggingIn, 'info');
    try {
      const res = await fetch('https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=' + b.apiKey, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: toSynthEmail(user), password, returnSecureToken: true })
      });
      const data = await res.json();
      if (!res.ok || !data.idToken || !data.localId) {
        setStatus(mapFirebaseError(data && data.error && data.error.message), 'err');
        return;
      }
      currentUser = user;
      try {
        localStorage.setItem(ACC_USER_KEY, user);
        localStorage.setItem(FB_REFRESH_KEY, data.refreshToken);
      } catch (e) {}
      b.setAuth(data.localId, data.idToken, data.refreshToken, Number(data.expiresIn) || 3600);
      const restored = await pullCloudSave();
      await pushCloudSaveNow();
      b.sendPresence();
      b.syncLeaderboards(true);
      setStatus(restored ? d.stRestored : d.stSynced, 'ok');
      renderModal();
    } catch (e) { setStatus(d.errNet, 'err'); }
  }

  async function logout() {
    const b = bridge();
    const d = t();
    currentUser = '';
    try {
      localStorage.removeItem(ACC_USER_KEY);
      localStorage.removeItem(FB_REFRESH_KEY);
    } catch (e) {}
    if (b) {
      b.clearAuth();
      await b.ensureAuth();
      b.sendPresence();
    }
    setStatus(d.stLoggedOut, 'info');
    renderModal();
  }

  async function changeNick(rawNick) {
    const b = bridge();
    if (!b) return;
    const d = t();
    const clean = b.sanitizeNick(rawNick, '');
    if (!clean) { setStatus(d.errNickBad, 'err'); return; }
    setStatus(d.stNickUpdating, 'info');
    b.setNick(clean);
    await pushCloudSaveNow();
    b.sendPresence();
    const cnt = await updateLeaderboardNicks(clean);
    setStatus(cnt > 0 ? d.stNickLb(cnt) : d.stNickSaved, 'ok');
    renderModal();
  }

  let modalTab = 'login';

  function applyModalLang() {
    const d = t();
    const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    const setPh = (id, v) => { const el = document.getElementById(id); if (el) el.placeholder = v; };
    const titleEl = document.querySelector('#accountModal .acc-title');
    if (titleEl) titleEl.textContent = d.title;
    setTxt('accCloseBtn', d.close);
    setTxt('accTabLogin', d.tabLogin);
    setTxt('accTabReg', d.tabReg);
    const lblUser = document.querySelector('label[for="accUserInput"]');
    if (lblUser) lblUser.textContent = d.lblUser;
    setPh('accUserInput', d.phUser);
    const lblPass = document.querySelector('label[for="accPassInput"]');
    if (lblPass) lblPass.textContent = d.lblPass;
    const lblRegNick = document.querySelector('label[for="accRegNickInput"]');
    if (lblRegNick) lblRegNick.textContent = d.lblRegNick;
    setPh('accRegNickInput', d.phRegNick);
    const noteEl = document.querySelector('#accLoggedOut .acc-note');
    if (noteEl) noteEl.textContent = d.note;
    const lblNewNick = document.querySelector('label[for="accNewNick"]');
    if (lblNewNick) lblNewNick.textContent = d.lblNewNick;
    setPh('accNewNick', d.phNewNick);
    const btnUp = document.querySelector('#accNickForm button[type="submit"]');
    if (btnUp) btnUp.textContent = d.btnUpdateNick;
    setTxt('accSyncNowBtn', d.btnSync);
    setTxt('accLogoutBtn', d.btnLogout);
  }

  function renderModal() {
    const loggedOutEl = document.getElementById('accLoggedOut');
    const loggedInEl = document.getElementById('accLoggedIn');
    if (!loggedOutEl || !loggedInEl) return;
    applyModalLang();
    const b = bridge();
    const d = t();

    if (currentUser) {
      loggedOutEl.style.display = 'none';
      loggedInEl.style.display = 'block';
      const stObj = b ? b.getStats() : {};
      const handleEl = document.getElementById('accHandleDisplay');
      const nickInput = document.getElementById('accNewNick');
      const statsEl = document.getElementById('accQuickStats');
      if (handleEl) handleEl.textContent = '@' + currentUser;
      if (nickInput) nickInput.value = b ? b.getNick() : '';
      if (statsEl) {
        const ach = stObj.achievements ? Object.keys(stObj.achievements).length : 0;
        statsEl.textContent = d.statRec + ' ' + String(stObj.best || 0).padStart(5, '0') + ' • ' + (stObj.strikes || 0) + ' ' + d.statStr + ' • ' + ach + ' ' + d.statAch;
      }
    } else {
      loggedOutEl.style.display = 'block';
      loggedInEl.style.display = 'none';
      const tLogin = document.getElementById('accTabLogin');
      const tReg = document.getElementById('accTabReg');
      const nickRow = document.getElementById('accRegNickRow');
      const submitBtn = document.getElementById('accAuthSubmit');
      if (tLogin) tLogin.classList.toggle('active', modalTab === 'login');
      if (tReg) tReg.classList.toggle('active', modalTab === 'register');
      if (nickRow) nickRow.style.display = modalTab === 'register' ? 'block' : 'none';
      if (submitBtn) submitBtn.textContent = modalTab === 'register' ? d.btnReg : d.btnLogin;
    }
  }

  function openModal() {
    const modal = document.getElementById('accountModal');
    if (!modal) return;
    setStatus('', '');
    renderModal();
    modal.classList.add('open');
  }

  function closeModal() {
    const modal = document.getElementById('accountModal');
    if (modal) modal.classList.remove('open');
  }

  function bindUI() {
    const modal = document.getElementById('accountModal');
    if (!modal) return;

    document.getElementById('accCloseBtn')?.addEventListener('click', closeModal);
    modal.addEventListener('click', ev => { if (ev.target === modal) closeModal(); });

    document.getElementById('accTabLogin')?.addEventListener('click', () => {
      modalTab = 'login'; setStatus('', ''); renderModal();
    });
    document.getElementById('accTabReg')?.addEventListener('click', () => {
      modalTab = 'register'; setStatus('', ''); renderModal();
    });

    document.getElementById('accAuthForm')?.addEventListener('submit', ev => {
      ev.preventDefault();
      const u = document.getElementById('accUserInput')?.value || '';
      const p = document.getElementById('accPassInput')?.value || '';
      const n = document.getElementById('accRegNickInput')?.value || '';
      if (modalTab === 'register') register(u, p, n);
      else login(u, p);
    });

    document.getElementById('accNickForm')?.addEventListener('submit', ev => {
      ev.preventDefault();
      const n = document.getElementById('accNewNick')?.value || '';
      changeNick(n);
    });

    document.getElementById('accSyncNowBtn')?.addEventListener('click', async () => {
      const d = t();
      setStatus(d.stCloudWait, 'info');
      const ok = await pushCloudSaveNow();
      setStatus(ok ? d.stCloudOk : d.stCloudErr, ok ? 'ok' : 'err');
    });

    document.getElementById('accLogoutBtn')?.addEventListener('click', logout);
  }

  document.addEventListener('DOMContentLoaded', () => {
    bindUI();
    setTimeout(() => { if (currentUser) pullCloudSave(); }, 900);
  });

  window.NB_ACCOUNTS = {
    isLoggedIn: () => !!currentUser,
    getUsername: () => currentUser,
    openModal,
    closeModal,
    queueCloudSave,
    pushCloudSaveNow,
    pullCloudSave,
    updateLeaderboardNicks
  };
})();
