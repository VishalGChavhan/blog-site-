// ─── Mobile Nav Toggle ────────────────────────────────────────────────────────
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', navLinks.classList.contains('open'));
  });

  // Close nav when a link is clicked
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });

  // Close nav on outside click
  document.addEventListener('click', (e) => {
    if (!navToggle.contains(e.target) && !navLinks.contains(e.target)) {
      navLinks.classList.remove('open');
    }
  });
}

// ─── Auto-dismiss Flash Messages ─────────────────────────────────────────────
document.querySelectorAll('.flash').forEach(flash => {
  setTimeout(() => {
    flash.style.transition = 'opacity .4s';
    flash.style.opacity = '0';
    setTimeout(() => flash.remove(), 400);
  }, 4000);
});

// ─── Password Visibility Toggle ──────────────────────────────────────────────
function togglePassword(fieldId) {
  const field = document.getElementById(fieldId);
  if (!field) return;
  field.type = field.type === 'password' ? 'text' : 'password';
}

// ─── Admin Editor Helpers ─────────────────────────────────────────────────────
const contentArea = document.getElementById('content');

function wrapText(before, after) {
  if (!contentArea) return;
  const start = contentArea.selectionStart;
  const end   = contentArea.selectionEnd;
  const selected = contentArea.value.substring(start, end);
  const replacement = before + (selected || 'text') + after;
  contentArea.value =
    contentArea.value.substring(0, start) +
    replacement +
    contentArea.value.substring(end);
  contentArea.focus();
  contentArea.setSelectionRange(start + before.length, start + before.length + (selected || 'text').length);
}

function insertHeading() {
  if (!contentArea) return;
  const start = contentArea.selectionStart;
  const lineStart = contentArea.value.lastIndexOf('\n', start - 1) + 1;
  contentArea.value =
    contentArea.value.substring(0, lineStart) +
    '<h2>' +
    contentArea.value.substring(lineStart);
  const newPos = lineStart + 4;
  contentArea.focus();
  contentArea.setSelectionRange(newPos, newPos);
}

function insertCode() {
  if (!contentArea) return;
  const start = contentArea.selectionStart;
  const end   = contentArea.selectionEnd;
  const selected = contentArea.value.substring(start, end);
  const block = `<pre><code>${selected || 'your code here'}</code></pre>`;
  contentArea.value =
    contentArea.value.substring(0, start) +
    block +
    contentArea.value.substring(end);
  contentArea.focus();
}

function insertLink() {
  if (!contentArea) return;
  const url  = prompt('Enter URL:');
  if (!url) return;
  const text = prompt('Link text:') || url;
  const start = contentArea.selectionStart;
  const end   = contentArea.selectionEnd;
  const link  = `<a href="${url}">${text}</a>`;
  contentArea.value =
    contentArea.value.substring(0, start) +
    link +
    contentArea.value.substring(end);
  contentArea.focus();
}

function togglePreview() {
  const preview   = document.getElementById('contentPreview');
  const previewBtn = document.getElementById('previewBtn');
  if (!preview || !contentArea) return;

  const isShowing = preview.style.display !== 'none';
  if (isShowing) {
    preview.style.display = 'none';
    contentArea.style.display = '';
    previewBtn.textContent = 'Preview';
  } else {
    preview.innerHTML = contentArea.value || '<em>Nothing to preview yet.</em>';
    preview.style.display = 'block';
    contentArea.style.display = 'none';
    previewBtn.textContent = 'Edit';
  }
}

// ─── Bio character counter ────────────────────────────────────────────────────
const bioField = document.querySelector('textarea[name="bio"]');
const charCount = document.querySelector('.char-count');
if (bioField && charCount) {
  const update = () => {
    const remaining = 300 - bioField.value.length;
    charCount.textContent = `${bioField.value.length}/300 characters`;
    charCount.style.color = remaining < 30 ? '#dc2626' : '';
  };
  bioField.addEventListener('input', update);
  update();
}