'use strict';

const eventTime = new Date('2026-12-30T20:00:00+09:00').getTime();
const eventEnd = new Date('2026-12-30T22:30:00+09:00').getTime();
const countdown = document.querySelector('#countdown');
function updateCountdown() {
  const now = Date.now();
  const remaining = eventTime - now;
  if (now >= eventEnd) {
    countdown.textContent = '2026.12.30 진행 일정';
  } else if (remaining <= 0) {
    countdown.textContent = '오늘 오후 8시 · 진행 예정 시간';
  } else {
    const days = Math.floor(remaining / 86400000);
    const hours = Math.floor(remaining % 86400000 / 3600000);
    const minutes = Math.floor(remaining % 3600000 / 60000);
    countdown.textContent = days > 0 ? `${days}일 ${hours}시간 ${minutes}분 후 시작` : `${hours}시간 ${minutes}분 후 시작`;
  }
}
updateCountdown();
setInterval(updateCountdown, 60000);

const tabs = [...document.querySelectorAll('[role="tab"]')];
function activateTab(tab, focus = false) {
  tabs.forEach(item => {
    const active = item === tab;
    item.setAttribute('aria-selected', String(active));
    item.tabIndex = active ? 0 : -1;
    document.getElementById(item.getAttribute('aria-controls')).hidden = !active;
  });
  if (focus) tab.focus();
}
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => activateTab(tab));
  tab.addEventListener('keydown', event => {
    let next;
    if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
    if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = tabs.length - 1;
    if (next !== undefined) {
      event.preventDefault();
      activateTab(tabs[next], true);
    }
  });
});

const checks = [...document.querySelectorAll('[data-check]')];
const storageKey = 'prophunt-ck-20261230-checklist';
try {
  const saved = JSON.parse(localStorage.getItem(storageKey) || '{}');
  checks.forEach(check => { check.checked = saved?.[check.dataset.check] === true; });
} catch { /* Checklists also work when local storage is unavailable. */ }
function updateChecklist() {
  const count = checks.filter(check => check.checked).length;
  document.querySelector('#check-status').textContent = `${count} / 4 준비 완료`;
  document.querySelector('#ready-label').textContent = count === 4 ? '준비 완료! 모집 공지를 기다려 주세요' : '하나씩 체크해 보세요';
}
checks.forEach(check => check.addEventListener('change', () => {
  updateChecklist();
  try { localStorage.setItem(storageKey, JSON.stringify(Object.fromEntries(checks.map(item => [item.dataset.check, item.checked])))); } catch { /* Private browsing may disable storage. */ }
}));
updateChecklist();

let toastTimer;
function showToast(message) {
  const toast = document.querySelector('#toast');
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add('show');
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3500);
}
const shareDialog = document.querySelector('#share-dialog');
document.querySelectorAll('[data-share]').forEach(button => button.addEventListener('click', async () => {
  if (location.protocol === 'file:') {
    showToast('공유 링크는 GitHub Pages에 게시한 뒤 이용해 주세요.');
    return;
  }
  const url = new URL(location.href);
  url.hash = '';
  url.search = '';
  try {
    await navigator.clipboard.writeText(url.href);
    showToast('이벤트 링크를 복사했어요!');
  } catch {
    const input = document.querySelector('#share-url');
    input.value = url.href;
    shareDialog.showModal();
    input.focus();
    input.select();
  }
}));
document.querySelector('#close-share').addEventListener('click', () => shareDialog.close());
document.querySelector('#print-button').addEventListener('click', () => window.print());

if ('IntersectionObserver' in window) {
  const sections = [...document.querySelectorAll('main > section[id]')];
  const navLinks = [...document.querySelectorAll('.site-header nav a')];
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navLinks.forEach(link => {
        const active = link.hash === `#${entry.target.id}`;
        link.classList.toggle('active', active);
        if (active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-15% 0px -60% 0px', threshold: 0 });
  sections.forEach(section => observer.observe(section));
}
