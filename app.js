'use strict';

(function () {
  const CLASS_LABELS = {
    nursery: 'নার্সারি',
    class1: '১ম শ্রেণি',
    class2: '২য় শ্রেণি',
    class3: '৩য় শ্রেণি',
  };

  const CLASS_ALIASES = {
    nursery: 'nursery',
    'নার্সারি': 'nursery',
    class1: 'class1',
    '1': 'class1',
    '১': 'class1',
    '১ম': 'class1',
    '১ম শ্রেণি': 'class1',
    class2: 'class2',
    '2': 'class2',
    '২': 'class2',
    '২য়': 'class2',
    '২য়': 'class2',
    '২য় শ্রেণি': 'class2',
    '২য় শ্রেণি': 'class2',
    class3: 'class3',
    '3': 'class3',
    '৩': 'class3',
    '৩য়': 'class3',
    '৩য়': 'class3',
    '৩য় শ্রেণি': 'class3',
    '৩য় শ্রেণি': 'class3',
  };

  const EN_TO_BN = {
    '0': '০',
    '1': '১',
    '2': '২',
    '3': '৩',
    '4': '৪',
    '5': '৫',
    '6': '৬',
    '7': '৭',
    '8': '৮',
    '9': '৯',
  };

  const BN_TO_EN = {
    '০': '0',
    '১': '1',
    '২': '2',
    '৩': '3',
    '৪': '4',
    '৫': '5',
    '৬': '6',
    '৭': '7',
    '৮': '8',
    '৯': '9',
  };

  function toBnDigits(value) {
    return String(value).replace(/[0-9]/g, (d) => EN_TO_BN[d]);
  }

  function toEnDigits(value) {
    return String(value).replace(/[০-৯]/g, (d) => BN_TO_EN[d]);
  }

  function normalizeRoll(raw) {
    const trimmed = String(raw || '').trim();
    if (!trimmed) return null;
    const ascii = toEnDigits(trimmed);
    if (!/^\d+$/.test(ascii)) return null;
    const num = Number.parseInt(ascii, 10);
    if (!Number.isSafeInteger(num) || num <= 0) return null;
    return num;
  }

  function resolveClassKey(raw) {
    if (!raw) return '';
    const trimmed = String(raw).trim();
    return CLASS_ALIASES[trimmed.toLowerCase()] || CLASS_ALIASES[trimmed] || '';
  }

  function formatMerit(merit) {
    if (merit === null || merit === undefined) return '';
    if (typeof merit === 'string') {
      return merit.trim();
    }
    if (typeof merit === 'number' && Number.isFinite(merit)) {
      const ordinals = {
        1: '১ম',
        2: '২য়',
        3: '৩য়',
        4: '৪র্থ',
        5: '৫ম',
        6: '৬ষ্ঠ',
        7: '৭ম',
        8: '৮ম',
        9: '৯ম',
        10: '১০ম',
      };
      return ordinals[merit] || `${toBnDigits(merit)}তম`;
    }
    return String(merit).trim();
  }

  function gradeStyleClass(grade) {
    if (grade === 'Pending') return 'grade-pending';
    if (grade === 'A+' || grade === 'A') return 'grade-top';
    if (grade === 'A-' || grade === 'B') return 'grade-good';
    if (grade === 'F') return 'grade-fail';
    return 'grade-mid';
  }

  let dataPromise = null;
  function loadResultsData() {
    if (!dataPromise) {
      dataPromise = fetch('./results-2026.json', { cache: 'no-cache' })
        .then((resp) => {
          if (!resp.ok) throw new Error('HTTP ' + resp.status);
          return resp.json();
        })
        .catch((err) => {
          dataPromise = null;
          throw err;
        });
    }
    return dataPromise;
  }

  const form = document.getElementById('result-form');
  const classSelect = document.getElementById('class-select');
  const rollInput = document.getElementById('roll-input');
  const resetBtn = document.getElementById('reset-btn');
  const searchBtn = document.getElementById('search-btn');
  const errorBox = document.getElementById('error-box');
  const errorMessage = document.getElementById('error-message');
  const resultCard = document.getElementById('result-card');

  const resMadrasa = document.getElementById('res-madrasa');
  const resExam = document.getElementById('res-exam');
  const resName = document.getElementById('res-name');
  const resClass = document.getElementById('res-class');
  const resRoll = document.getElementById('res-roll');
  const resTotal = document.getElementById('res-total');
  const resAverage = document.getElementById('res-average');
  const resGrade = document.getElementById('res-grade');
  const gradeCell = document.getElementById('grade-cell');
  const meritLabelCell = document.getElementById('merit-label-cell');
  const resMerit = document.getElementById('res-merit');
  const pendingBanner = document.getElementById('pending-banner');
  const pendingText = document.getElementById('pending-text');
  const marksTbody = document.getElementById('marks-tbody');
  const tfootFull = document.getElementById('tfoot-full');
  const tfootTotal = document.getElementById('tfoot-total');

  const printBtn = document.getElementById('print-btn');
  const copyBtn = document.getElementById('copy-btn');
  const copyBtnText = document.getElementById('copy-btn-text');
  const shareBtn = document.getElementById('share-btn');
  const toastMsg = document.getElementById('toast-msg');

  let lastResult = null;
  let toastTimer = null;

  function showToast(text) {
    if (toastTimer) clearTimeout(toastTimer);
    toastMsg.textContent = text;
    toastMsg.classList.remove('hidden');
    toastTimer = setTimeout(() => {
      toastMsg.classList.add('hidden');
    }, 3200);
  }

  function showError(message) {
    lastResult = null;
    resultCard.classList.add('hidden');
    errorMessage.textContent = message || 'এই রোলের ফল পাওয়া যায়নি';
    errorBox.classList.remove('hidden');
  }

  function renderResult(payload) {
    lastResult = payload;
    errorBox.classList.add('hidden');

    resMadrasa.textContent = payload.madrasa;
    resExam.textContent = payload.exam;
    resName.textContent = payload.student.name;
    resClass.textContent = payload.className;
    resRoll.textContent = toBnDigits(payload.student.roll);

    const fullTotal = payload.fullTotalMarks || 800;
    resTotal.textContent = `${toBnDigits(payload.student.total)} / ${toBnDigits(fullTotal)}`;
    resAverage.textContent = toBnDigits(payload.student.average);

    resGrade.textContent = payload.student.grade;
    resGrade.className = `grade-pill ${gradeStyleClass(payload.student.grade)}`;

    const meritDisplay = formatMerit(payload.student.merit);
    if (meritDisplay) {
      gradeCell.removeAttribute('colspan');
      meritLabelCell.classList.remove('hidden');
      resMerit.classList.remove('hidden');
      resMerit.textContent = meritDisplay;
    } else {
      meritLabelCell.classList.add('hidden');
      resMerit.classList.add('hidden');
      resMerit.textContent = '';
      gradeCell.setAttribute('colspan', '3');
    }

    if (payload.pendingNotice) {
      pendingText.textContent = payload.pendingNotice;
      pendingBanner.classList.remove('hidden');
    } else {
      pendingText.textContent = '';
      pendingBanner.classList.add('hidden');
    }

    marksTbody.innerHTML = '';
    payload.subjects.forEach((subject, idx) => {
      const tr = document.createElement('tr');

      const tdSl = document.createElement('td');
      tdSl.className = 'sl-cell';
      tdSl.textContent = toBnDigits(idx + 1);

      const tdSubj = document.createElement('td');
      tdSubj.className = 'subj-cell';
      tdSubj.textContent = subject;

      const tdFull = document.createElement('td');
      tdFull.className = 'num-cell';
      tdFull.textContent = toBnDigits(payload.fullMarkPerSubject || 100);

      const tdMark = document.createElement('td');
      tdMark.className = 'num-cell mark-val';
      const rawMark = payload.student.marks[subject];
      tdMark.textContent = rawMark !== undefined && rawMark !== null ? toBnDigits(rawMark) : '—';

      tr.appendChild(tdSl);
      tr.appendChild(tdSubj);
      tr.appendChild(tdFull);
      tr.appendChild(tdMark);
      marksTbody.appendChild(tr);
    });

    tfootFull.textContent = toBnDigits(fullTotal);
    tfootTotal.textContent = toBnDigits(payload.student.total);

    resultCard.classList.remove('hidden');
    resultCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function buildShareUrl() {
    const url = new URL(window.location.href);
    url.search = '';
    if (lastResult) {
      url.searchParams.set('class', lastResult.classKey);
      url.searchParams.set('roll', String(lastResult.student.roll));
    }
    return url.toString();
  }

  async function copyTextToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
  }

  async function lookupResult(cls, rawRoll, updateHistory) {
    const classKey = resolveClassKey(cls);
    if (!classKey) {
      showError('অনুগ্রহ করে শ্রেণি নির্বাচন করুন');
      return;
    }

    const rollNum = normalizeRoll(rawRoll);
    if (rollNum === null) {
      showError('এই রোলের ফল পাওয়া যায়নি');
      return;
    }

    searchBtn.disabled = true;
    const btnLabel = searchBtn.querySelector('.btn-label');
    if (btnLabel) btnLabel.textContent = 'খোঁজা হচ্ছে...';

    try {
      const data = await loadResultsData();
      const clsObj = data.classes && data.classes[classKey];
      const students = clsObj && Array.isArray(clsObj.students) ? clsObj.students : [];
      const found = students.find((s) => s.roll === rollNum);

      if (!found) {
        showError('এই রোলের ফল পাওয়া যায়নি');
        return;
      }

      const subjects = Array.isArray(clsObj.subjects) ? clsObj.subjects : [];
      const safeMarks = {};
      subjects.forEach((subj) => {
        if (found.marks && Object.prototype.hasOwnProperty.call(found.marks, subj)) {
          safeMarks[subj] = found.marks[subj];
        }
      });

      const isPendingBoard = classKey === 'class3' && found.grade === 'Pending';

      const payload = {
        madrasa: data.madrasa,
        exam: data.exam,
        classKey,
        className: CLASS_LABELS[classKey],
        fullMarkPerSubject: 100,
        fullTotalMarks: subjects.length * 100,
        subjects,
        student: {
          roll: found.roll,
          name: found.name,
          marks: safeMarks,
          total: found.total,
          average: found.average,
          grade: found.grade,
          merit: found.merit !== undefined && found.merit !== null ? found.merit : '',
        },
        pendingNotice: isPendingBoard
          ? 'Pending — রি-এক্সাম: শুক্রবার, ৮ জানুয়ারি ২০২৭'
          : null,
      };

      renderResult(payload);

      if (updateHistory) {
        const nextUrl = new URL(window.location.href);
        nextUrl.searchParams.set('class', payload.classKey);
        nextUrl.searchParams.set('roll', String(payload.student.roll));
        window.history.replaceState({}, '', nextUrl.toString());
      }
    } catch (_err) {
      showError('ফলাফল লোড করতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।');
    } finally {
      searchBtn.disabled = false;
      if (btnLabel) btnLabel.textContent = 'ফলাফল দেখুন';
    }
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    lookupResult(classSelect.value, rollInput.value, true);
  });

  resetBtn.addEventListener('click', () => {
    classSelect.value = '';
    rollInput.value = '';
    lastResult = null;
    errorBox.classList.add('hidden');
    resultCard.classList.add('hidden');
    const cleanUrl = new URL(window.location.href);
    cleanUrl.search = '';
    window.history.replaceState({}, '', cleanUrl.toString());
    classSelect.focus();
  });

  printBtn.addEventListener('click', () => {
    window.print();
  });

  copyBtn.addEventListener('click', async () => {
    const shareUrl = buildShareUrl();
    try {
      await copyTextToClipboard(shareUrl);
      copyBtnText.textContent = 'কপি হয়েছে';
      showToast('ফলাফলের লিংক কপি হয়েছে।');
      setTimeout(() => {
        copyBtnText.textContent = 'লিংক কপি করুন';
      }, 2500);
    } catch (_err) {
      showToast('লিংক কপি করা যায়নি।');
    }
  });

  shareBtn.addEventListener('click', async () => {
    const shareUrl = buildShareUrl();
    const title = lastResult
      ? `${lastResult.student.name} — ${lastResult.exam} | ${lastResult.madrasa}`
      : 'বার্ষিক পরীক্ষার ফলাফল (মার্কশিটসহ)';
    const text = lastResult
      ? `${lastResult.madrasa} (${lastResult.exam})\nশিক্ষার্থী: ${lastResult.student.name}\nশ্রেণি: ${lastResult.className}, রোল: ${toBnDigits(lastResult.student.roll)}\nমোট নম্বর: ${toBnDigits(lastResult.student.total)}/৮০০, গ্রেড: ${lastResult.student.grade}`
      : title;

    if (navigator.share) {
      try {
        await navigator.share({ title, text, url: shareUrl });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }

    try {
      await copyTextToClipboard(shareUrl);
      showToast('ফলাফলের লিংক কপি হয়েছে — এখন যেকোনো জায়গায় শেয়ার করতে পারবেন।');
    } catch (_err) {
      showToast('লিংক শেয়ার করা যায়নি।');
    }
  });

  // Preload JSON in background for instant search
  loadResultsData().catch(() => {});

  // Auto-load from deep link query params (?class=...&roll=...)
  const params = new URLSearchParams(window.location.search);
  const initClass = params.get('class');
  const initRoll = params.get('roll');

  if (initClass) {
    const resolved = resolveClassKey(initClass);
    if (resolved) classSelect.value = resolved;
  }

  if (initClass && initRoll) {
    rollInput.value = initRoll;
    lookupResult(classSelect.value, initRoll, false);
  }
})();
