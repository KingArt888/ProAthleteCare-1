/* Carry an invitation through the existing registration and email flow. */
(function (root) {
  'use strict';
  const key = 'pac:pendingCoachInvite';
  const valid = value => /^[A-Za-z0-9_-]{1,128}$/.test(String(value || ''));
  const query = new URLSearchParams(root.location.search);
  let supplied = query.get('invite');
  if (valid(supplied)) { try { root.sessionStorage.setItem(key, supplied); } catch {} }
  function token() {
    if (valid(supplied)) return supplied;
    try { const saved = root.sessionStorage.getItem(key); return valid(saved) ? saved : ''; } catch { return ''; }
  }
  function language() {
    const raw = root.PAC_REG_I18N?.getLang() || query.get('lang') || root.localStorage.getItem('pac_lang') || root.navigator.language;
    const value = String(raw || 'en').toLowerCase().slice(0,2).replace('ua','uk');
    return ['de','en','uk','ru','es','pt'].includes(value) ? value : 'en';
  }
  function url(page) {
    const result = new URL(page, root.location.href);
    if (token()) result.searchParams.set('invite', token());
    result.searchParams.set('lang', language());
    return result.toString();
  }
  function clear() { supplied = ''; try { root.sessionStorage.removeItem(key); } catch {} }
  root.PACInviteContext = {token, language, url, clear};
})(window);
