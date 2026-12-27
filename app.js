'use strict';

(function () {
  const EXAM_CONFIG = {
    monthly_feb: { label: 'মাসিক টেস্ট (ফেব্রুয়ারি)', fullMark: 50, passMark: 17 },
    monthly_mar: { label: 'মাসিক টেস্ট (মার্চ)', fullMark: 50, passMark: 17 },
    term1: { label: 'প্রথম সাময়িক পরীক্ষা', fullMark: 100, passMark: 33 },
    monthly_may: { label: 'মাসিক টেস্ট (মে)', fullMark: 50, passMark: 17 },
    monthly_jun: { label: 'মাসিক টেস্ট (জুন)', fullMark: 50, passMark: 17 },
    monthly_jul: { label: 'মাসিক টেস্ট (জুলাই)', fullMark: 50, passMark: 17 },
    term2: { label: 'দ্বিতীয় সাময়িক পরীক্ষা', fullMark: 100, passMark: 33 },
    monthly_sep: { label: 'মাসিক টেস্ট (সেপ্টেম্বর)', fullMark: 50, passMark: 17 },
    monthly_oct: { label: 'মাসিক টেস্ট (অক্টোবর)', fullMark: 50, passMark: 17 },
    monthly_nov: { label: 'মাসিক টেস্ট (নভেম্বর)', fullMark: 50, passMark: 17 },
    annual: { label: 'বার্ষিক পরীক্ষা', fullMark: 100, passMark: 33 },
  };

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
    if (typeof merit === 'string') return merit.trim();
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

  function computeSubjectGrade(mark, fullMark, passMark) {
    if (typeof mark !== 'number' || !Number.isFinite(mark)) return '—';
    if (mark < passMark) return 'F';
    const pct = (mark / fullMark) * 100;
    if (pct >= 80) return 'A+';
    if (pct >= 70) return 'A';
    if (pct >= 60) return 'A-';
    if (pct >= 50) return 'B';
    if (pct >= 40) return 'C';
    return 'D';
  }

  function gradeStyleClass(grade) {
    if (grade === 'Pending') return 'grade-pending';
    if (grade === 'A+' || grade === 'A') return 'grade-top';
    if (grade === 'A-' || grade === 'B') return 'grade-good';
    if (grade === 'F') return 'grade-fail';
    return 'grade-mid';
  }

  function computeResultStatus(grade) {
    if (grade === 'Pending') return { label: 'Pending', cls: 'grade-pending' };
    if (grade === 'F') return { label: 'অকৃতকার্য', cls: 'grade-fail' };
    return { label: 'উত্তীর্ণ', cls: 'grade-top' };
  }

  let dataPromise = null;
  function loadResultsData() {
    if (!dataPromise) {
      dataPromise = fetch('./results.json', { cache: 'no-cache' })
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
  const examSelect = document.getElementById('exam-select');
  const yearSelect = document.getElementById('year-select');
  const classSelect = document.getElementById('class-select');
  const rollInput = document.getElementById('roll-input');
  const resetBtn = document.getElementById('reset-btn');
  const searchBtn = document.getElementById('search-btn');

  const errorBox = document.getElementById('error-box');
  const errorMark = document.getElementById('error-mark');
  const errorMessage = document.getElementById('error-message');
  const resultCard = document.getElementById('result-card');

  const resMadrasa = document.getElementById('res-madrasa');
  const resAddress = document.getElementById('res-address');
  const resExam = document.getElementById('res-exam');
  const resExamShort = document.getElementById('res-exam-short');
  const resName = document.getElementById('res-name');
  const resClass = document.getElementById('res-class');
  const resRoll = document.getElementById('res-roll');
  const resYear = document.getElementById('res-year');

  const pendingBanner = document.getElementById('pending-banner');
  const pendingText = document.getElementById('pending-text');
  const marksTbody = document.getElementById('marks-tbody');
  const tfootFull = document.getElementById('tfoot-full');
  const tfootTotal = document.getElementById('tfoot-total');
  const tfootGrade = document.getElementById('tfoot-grade');

  const summaryGrid = document.getElementById('summary-grid');
  const resTotal = document.getElementById('res-total');
  const resAverage = document.getElementById('res-average');
  const resGrade = document.getElementById('res-grade');
  const meritItem = document.getElementById('merit-item');
  const resMerit = document.getElementById('res-merit');
  const resStatus = document.getElementById('res-status');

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

  function showNotice(message, isUnpublished) {
    lastResult = null;
    resultCard.classList.add('hidden');
    errorBox.classList.toggle('notice-info', Boolean(isUnpublished));
    errorMark.textContent = isUnpublished ? 'i' : '!';
    errorMessage.textContent = message;
    errorBox.classList.remove('hidden');
  }

  function renderResult(payload) {
    lastResult = payload;
    errorBox.classList.add('hidden');

    resMadrasa.textContent = payload.madrasa;
    resAddress.textContent = payload.address;
    resExam.textContent = `${payload.examName} — ${toBnDigits(payload.year)}`;
    resExamShort.textContent = payload.examName;
    resName.textContent = payload.student.name;
    resClass.textContent = payload.className;
    resRoll.textContent = toBnDigits(payload.student.roll);
    resYear.textContent = toBnDigits(payload.year);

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
      tdFull.textContent = toBnDigits(payload.fullMarkPerSubject);

      const tdPass = document.createElement('td');
      tdPass.className = 'num-cell';
      tdPass.textContent = toBnDigits(payload.passMarkPerSubject);

      const tdMark = document.createElement('td');
      tdMark.className = 'num-cell mark-val';
      const rawMark = payload.student.marks[subject];
      if (typeof rawMark === 'number' && Number.isFinite(rawMark)) {
        tdMark.textContent = toBnDigits(rawMark);
      } else if (rawMark !== undefined && rawMark !== null && String(rawMark).trim() !== '') {
        tdMark.textContent = String(rawMark);
      } else {
        tdMark.textContent = '—';
      }

      const tdGrade = document.createElement('td');
      tdGrade.className = 'num-cell';
      const subjGrade = computeSubjectGrade(
        rawMark,
        payload.fullMarkPerSubject,
        payload.passMarkPerSubject
      );
      const gSpan = document.createElement('span');
      gSpan.className = `subj-grade ${subjGrade === '—' ? 'grade-mid' : gradeStyleClass(subjGrade)}`;
      gSpan.textContent = subjGrade;
      tdGrade.appendChild(gSpan);

      tr.appendChild(tdSl);
      tr.appendChild(tdSubj);
      tr.appendChild(tdFull);
      tr.appendChild(tdPass);
      tr.appendChild(tdMark);
      tr.appendChild(tdGrade);
      marksTbody.appendChild(tr);
    });

    tfootFull.textContent = toBnDigits(payload.fullTotalMarks);
    tfootTotal.textContent = toBnDigits(payload.student.total);
    tfootGrade.textContent = payload.student.grade;

    resTotal.textContent = `${toBnDigits(payload.student.total)} / ${toBnDigits(payload.fullTotalMarks)}`;
    resAverage.textContent = toBnDigits(payload.student.average);

    resGrade.textContent = payload.student.grade;
    resGrade.className = `grade-pill ${gradeStyleClass(payload.student.grade)}`;

    const meritDisplay = formatMerit(payload.student.merit);
    if (meritDisplay) {
      resMerit.textContent = meritDisplay;
      meritItem.classList.remove('hidden');
      summaryGrid.classList.remove('cols-4');
      summaryGrid.classList.add('cols-5');
    } else {
      resMerit.textContent = '';
      meritItem.classList.add('hidden');
      summaryGrid.classList.remove('cols-5');
      summaryGrid.classList.add('cols-4');
    }

    const statusObj = computeResultStatus(payload.student.grade);
    resStatus.textContent = statusObj.label;
    resStatus.className = `status-pill ${statusObj.cls}`;

    resultCard.classList.remove('hidden');
    resultCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function buildShareUrl() {
    const url = new URL(window.location.href);
    url.search = '';
    if (lastResult) {
      url.searchParams.set('year', lastResult.year);
      url.searchParams.set('exam', lastResult.examKey);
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

  async function lookupResult(year, examKey, cls, rawRoll, updateHistory) {
    const examMeta = EXAM_CONFIG[examKey];
    if (!examMeta) {
      showNotice('এই পরীক্ষার ফল এখনো প্রকাশ হয়নি', true);
      return;
    }

    searchBtn.disabled = true;
    const btnLabel = searchBtn.querySelector('.btn-label');
    if (btnLabel) btnLabel.textContent = 'খোঁজা হচ্ছে...';

    try {
      const data = await loadResultsData();
      const yearObj = data.years && data.years[year];
      const examObj = yearObj && yearObj[examKey];

      // Check if this exam & year has published data before checking roll
      const hasPublishedClasses =
        examObj &&
        examObj.classes &&
        Object.keys(examObj.classes).some(
          (k) => Array.isArray(examObj.classes[k].students) && examObj.classes[k].students.length > 0
        );

      if (!hasPublishedClasses) {
        showNotice('এই পরীক্ষার ফল এখনো প্রকাশ হয়নি', true);
        return;
      }

      const classKey = resolveClassKey(cls);
      if (!classKey) {
        showNotice('অনুগ্রহ করে শ্রেণি নির্বাচন করুন', false);
        return;
      }

      const clsObj = examObj.classes[classKey];
      if (!clsObj || !Array.isArray(clsObj.students) || clsObj.students.length === 0) {
        showNotice('এই পরীক্ষার ফল এখনো প্রকাশ হয়নি', true);
        return;
      }

      const rollNum = normalizeRoll(rawRoll);
      if (rollNum === null) {
        showNotice('এই রোলের ফল পাওয়া যায়নি', false);
        return;
      }

      const found = clsObj.students.find((s) => s.roll === rollNum);
      if (!found) {
        showNotice('এই রোলের ফল পাওয়া যায়নি', false);
        return;
      }

      const subjects = Array.isArray(clsObj.subjects) ? clsObj.subjects : [];
      const safeMarks = {};
      subjects.forEach((subj) => {
        if (found.marks && Object.prototype.hasOwnProperty.call(found.marks, subj)) {
          safeMarks[subj] = found.marks[subj];
        }
      });

      const fullMarkPerSubject = examObj.fullMarkPerSubject || examMeta.fullMark;
      const passMarkPerSubject = examObj.passMarkPerSubject || examMeta.passMark;
      const isPendingBoard =
        year === '2026' && examKey === 'annual' && classKey === 'class3' && found.grade === 'Pending';

      const payload = {
        madrasa: data.madrasa || 'দারুত তাকওয়া নূরানী মাদ্রাসা',
        address:
          data.address || 'নুনু চৌধুরী বাড়ি জামে মসজিদ সংলগ্ন, ছদাহা, সাতকানিয়া, চট্টগ্রাম',
        year,
        examKey,
        examName: examObj.examName || examMeta.label,
        classKey,
        className: CLASS_LABELS[classKey],
        fullMarkPerSubject,
        passMarkPerSubject,
        fullTotalMarks: subjects.length * fullMarkPerSubject,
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
        nextUrl.searchParams.set('year', payload.year);
        nextUrl.searchParams.set('exam', payload.examKey);
        nextUrl.searchParams.set('class', payload.classKey);
        nextUrl.searchParams.set('roll', String(payload.student.roll));
        window.history.replaceState({}, '', nextUrl.toString());
      }
    } catch (_err) {
      showNotice('ফলাফল লোড করতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।', false);
    } finally {
      searchBtn.disabled = false;
      if (btnLabel) btnLabel.textContent = 'ফলাফল দেখুন';
    }
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    lookupResult(yearSelect.value, examSelect.value, classSelect.value, rollInput.value, true);
  });

  resetBtn.addEventListener('click', () => {
    examSelect.value = 'annual';
    yearSelect.value = '2026';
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
      ? `${lastResult.student.name} — ${lastResult.examName} ${toBnDigits(lastResult.year)} | ${lastResult.madrasa}`
      : 'পরীক্ষার ফলাফল (মার্কশিটসহ)';
    const text = lastResult
      ? `${lastResult.madrasa} (${lastResult.examName} ${toBnDigits(lastResult.year)})\nশিক্ষার্থী: ${lastResult.student.name}\nশ্রেণি: ${lastResult.className}, রোল: ${toBnDigits(lastResult.student.roll)}\nমোট নম্বর: ${toBnDigits(lastResult.student.total)}/${toBnDigits(lastResult.fullTotalMarks)}, গ্রেড: ${lastResult.student.grade}`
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

  // Preload results.json in background
  loadResultsData().catch(() => {});

  // Auto-load from deep link query params (?year=2026&exam=annual&class=nursery&roll=5)
  const params = new URLSearchParams(window.location.search);
  const initYear = params.get('year');
  const initExam = params.get('exam');
  const initClass = params.get('class');
  const initRoll = params.get('roll');

  if (initYear && (initYear === '2026' || initYear === '2027')) {
    yearSelect.value = initYear;
  }
  if (initExam && EXAM_CONFIG[initExam]) {
    examSelect.value = initExam;
  }
  if (initClass) {
    const resolved = resolveClassKey(initClass);
    if (resolved) classSelect.value = resolved;
  }

  if (initClass && initRoll) {
    rollInput.value = initRoll;
    lookupResult(yearSelect.value, examSelect.value, classSelect.value, initRoll, false);
  }
})();
