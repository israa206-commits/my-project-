const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

const noteForm = $('#note-form');
const noteEntry = $('#note-entry');
const noteList = $('#note-list');
const backToTop = $('#back-to-top');

noteForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    const value = noteEntry.value;
    if (!value) return;
    const li = document.createElement('li');
    li.textContent = value;
    noteList.appendChild(li);
    noteEntry.selectedIndex = 0;
});

backToTop?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

const displayButtons = $$('[data-display-value]');
const dimensionInputs = $$('[data-dimension]');

displayButtons.forEach((button) => {
    button.addEventListener('click', () => {
        const targetId = button.dataset.target;
        const value = button.dataset.displayValue;
        const node = document.getElementById(targetId);
        if (!node) return;
        node.style.display = value;
        node.dataset.display = value;
        updateDisplayButtons(targetId, value);
        updateDimensionControls(targetId, value);
    });
});

dimensionInputs.forEach((input) => {
    input.addEventListener('input', () => {
        if (input.disabled) return;
        applyDimension(input.dataset.target, input.dataset.dimension, input.value);
    });
});

function updateDisplayButtons(targetId, value) {
    $$(`[data-target="${targetId}"]`).forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.displayValue === value);
    });
}

function updateDimensionControls(targetId, displayValue) {
    const inputs = $$(`[data-controls-for="${targetId}"] [data-dimension]`);
    const warning = document.querySelector(`[data-message-for="${targetId}"]`);
    const shouldDisable = displayValue === 'inline' || displayValue === 'none';
    inputs.forEach((input) => {
        input.disabled = shouldDisable;
        if (!shouldDisable) {
            applyDimension(input.dataset.target, input.dataset.dimension, input.value);
        }
    });
    if (warning) {
        const inlineMsg = warning.dataset.inlineMsg || 'العناصر من نوع inline لا تقبل width/height مخصصة.';
        const noneMsg = warning.dataset.noneMsg || 'العنصر مخفي حالياً باستخدام display: none.';
        if (displayValue === 'inline') {
            warning.textContent = inlineMsg;
            warning.hidden = false;
        } else if (displayValue === 'none') {
            warning.textContent = noneMsg;
            warning.hidden = false;
        } else {
            warning.hidden = true;
        }
    }
}

function applyDimension(targetId, dimension, value) {
    const node = document.getElementById(targetId);
    if (!node) return;
    node.style[dimension] = `${value}px`;
}

$$('.display-node').forEach((node) => {
    const current = node.dataset.display || getComputedStyle(node).display;
    updateDisplayButtons(node.id, current);
    updateDimensionControls(node.id, current);
});

const fillSpans = $$('[data-span]');
const fillSelects = $$('[data-span-control]');
const fillFeedback = $('#fill-feedback');
const fillSuccess = $('#fill-success');
const fillContainer = document.querySelector('.fill-container');
const defaultFillMessage = fillFeedback?.textContent || '';

fillSelects.forEach((select) => {
    select.addEventListener('change', () => {
        const span = document.querySelector(`[data-span="${select.dataset.spanControl}"]`);
        if (!span) return;
        span.style.display = select.value;
        span.dataset.display = select.value;
        evaluateFillChallenge();
    });
});

evaluateFillChallenge();

function evaluateFillChallenge() {
    const solved = fillSpans.every((span) => (span.dataset.display || '') === 'inline-block');
    if (fillSuccess) fillSuccess.hidden = !solved;
    if (fillContainer) fillContainer.classList.toggle('success', solved);
    if (fillFeedback) {
        fillFeedback.textContent = solved ? 'كل العناصر تعمل كـ inline-block، لذلك اصطفّت داخل نفس السطر مع قابلية ضبط الأبعاد.' : defaultFillMessage;
    }
}

const floatButtons = $$('[data-float]');
const floatArticle = $('#float-article');
const floatStatus = $('#float-status');
const clearfixStatus = $('#clearfix-status');
const clearfixButton = $('#toggle-clearfix');

floatButtons.forEach((button) => {
    button.addEventListener('click', () => {
        const value = button.dataset.float;
        if (!floatArticle) return;
        floatArticle.dataset.float = value;
        updateFloatStatus(value);
    });
});

if (floatArticle) {
    updateFloatStatus(floatArticle.dataset.float || 'none');
}

function updateFloatStatus(value) {
    if (!floatStatus) return;
    const messages = {
        left: 'الصورة تطفو لليسار، والنص يلتف حولها من الجهة المقابلة.',
        right: 'الصورة تطفو لليمين، جرّب قراءة النص ولاحظ اتجاه الالتفاف.',
        none: 'الصورة تعود إلى تدفقها الطبيعي كعنصر block.'
    };
    floatStatus.textContent = messages[value] || 'الصورة داخل التدفق الطبيعي.';
}

clearfixButton?.addEventListener('click', () => {
    if (!floatArticle) return;
    floatArticle.classList.toggle('clearfix-on');
    if (clearfixStatus) {
        const message = floatArticle.classList.contains('clearfix-on')
            ? 'تم تطبيق clearfix. الحاوية تتسع الآن للصورة الطافية.'
            : 'بدون clearfix، تتجاهل الحاوية ارتفاع العنصر الطافي.';
        clearfixStatus.textContent = message;
    }
});

const overflowButtons = $$('[data-overflow]');
const magicBox = $('#magic-box');
const overflowTip = $('#overflow-tip');

overflowButtons.forEach((button) => {
    button.addEventListener('click', () => {
        const value = button.dataset.overflow;
        if (!magicBox) return;
        magicBox.dataset.overflow = value;
        overflowButtons.forEach((btn) => btn.classList.toggle('active', btn === button));
        if (overflowTip) {
            const tips = {
                visible: 'visible يسمح للمحتوى بالخروج من الصندوق كأنه بلا حدود.',
                hidden: 'hidden يقص كل شيء يتجاوز الحدود مباشرة.',
                scroll: 'scroll يضيف أشرطة تمرير حتى لو لم يكن هناك فائض.',
                auto: 'هذه هي القيمة الأكثر استخداماً وذكاءً، فلا تظهر الأشرطة إلا عند الحاجة.'
            };
            overflowTip.textContent = tips[value] || '';
        }
    });
});

if (magicBox) {
    const currentOverflow = magicBox.dataset.overflow;
    overflowButtons.forEach((button) => {
        button.classList.toggle('active', button.dataset.overflow === currentOverflow);
    });
}

const primaryBox = $('#primary-box');
const secondaryBox = $('#secondary-box');
const positionStageEl = $('#position-stage');
const boxTabs = $$('[data-box-select]');
const positionRadios = $$('input[name="box-position"]');
const offsetInputs = $$('[data-offset]');
const offsetOutputs = {};
$$('[data-output]').forEach((node) => {
    if (node.dataset.output) {
        offsetOutputs[node.dataset.output] = node;
    }
});
const horizontalRadios = $$('input[name="horizontal-anchor"]');
const verticalRadios = $$('input[name="vertical-anchor"]');
const presetButtons = $$('[data-offset-preset]');
const resetOffsetsBtn = $('#reset-offsets');
const zInput = $('#box-z');
const positionStatus = $('#position-status');
const zStatus = $('#zindex-status');

const boxState = {
    primary: {
        label: 'الصندوق الأزرق',
        element: primaryBox,
        position: 'static',
        offsets: { top: 0, right: 0, bottom: 0, left: 0 },
        horizontal: 'right',
        vertical: 'top',
        z: 5
    },
    secondary: {
        label: 'الصندوق البرتقالي',
        element: secondaryBox,
        position: 'absolute',
        offsets: { top: 120, right: 0, bottom: 0, left: 120 },
        horizontal: 'right',
        vertical: 'top',
        z: 2
    }
};

let activeBox = 'primary';

const PRESETS = {
    center: { offsets: { top: 40, left: 40 }, horizontal: 'left', vertical: 'top' },
    'top-right': { offsets: { top: -20, right: 40 }, horizontal: 'right', vertical: 'top' },
    'bottom-left': { offsets: { bottom: -20, left: -20 }, horizontal: 'left', vertical: 'bottom' },
    floating: { offsets: { top: 15, left: -40 }, horizontal: 'left', vertical: 'top' }
};

const offsetRanges = {};
offsetInputs.forEach((input) => {
    const key = input.dataset.offset;
    if (key) {
        offsetRanges[key] = { min: Number(input.min), max: Number(input.max) };
    }
});

boxTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
        selectBox(tab.dataset.boxSelect);
    });
});

positionRadios.forEach((radio) => {
    radio.addEventListener('change', () => {
        if (!radio.checked) return;
        boxState[activeBox].position = radio.value;
        applyBoxState(activeBox);
        loadFormFromState();
    });
});

offsetInputs.forEach((input) => {
    input.addEventListener('input', () => {
        if (input.disabled) return;
        const key = input.dataset.offset;
        if (!key) return;
        boxState[activeBox].offsets[key] = Number(input.value) || 0;
        applyBoxState(activeBox);
        updateOffsetOutputs(activeBox);
    });
});

horizontalRadios.forEach((radio) => {
    radio.addEventListener('change', () => {
        if (!radio.checked) return;
        boxState[activeBox].horizontal = radio.value;
        applyBoxState(activeBox);
    });
});

verticalRadios.forEach((radio) => {
    radio.addEventListener('change', () => {
        if (!radio.checked) return;
        boxState[activeBox].vertical = radio.value;
        applyBoxState(activeBox);
    });
});

presetButtons.forEach((button) => {
    button.addEventListener('click', () => {
        const preset = PRESETS[button.dataset.offsetPreset];
        if (!preset) return;
        setBoxOffsets(activeBox, preset);
    });
});

resetOffsetsBtn?.addEventListener('click', () => {
    if (activeBox === 'secondary') {
        setBoxOffsets(activeBox, {
            offsets: { top: 120, right: 0, bottom: 0, left: 120 },
            horizontal: 'right',
            vertical: 'top'
        });
    } else {
        setBoxOffsets(activeBox, {
            offsets: { top: 0, right: 0, bottom: 0, left: 0 },
            horizontal: 'right',
            vertical: 'top'
        });
    }
});

zInput?.addEventListener('input', () => {
    const value = Number(zInput.value) || 0;
    boxState[activeBox].z = value;
    applyBoxState(activeBox);
    updateStatusMessages();
});

function selectBox(id) {
    if (!boxState[id]) return;
    activeBox = id;
    boxTabs.forEach((tab) => {
        tab.classList.toggle('active', tab.dataset.boxSelect === id);
    });
    loadFormFromState();
}

function loadFormFromState() {
    const state = boxState[activeBox];
    positionRadios.forEach((radio) => {
        radio.checked = radio.value === state.position;
    });
    const isStatic = state.position === 'static';
    offsetInputs.forEach((input) => {
        const key = input.dataset.offset;
        input.value = state.offsets[key] ?? 0;
        input.disabled = isStatic;
    });
    updateOffsetOutputs(activeBox);
    horizontalRadios.forEach((radio) => {
        radio.checked = state.horizontal === radio.value;
        radio.disabled = isStatic;
    });
    verticalRadios.forEach((radio) => {
        radio.checked = state.vertical === radio.value;
        radio.disabled = isStatic;
    });
    presetButtons.forEach((button) => {
        button.disabled = isStatic;
    });
    if (resetOffsetsBtn) resetOffsetsBtn.disabled = isStatic;
    if (zInput) {
        zInput.value = state.z;
        zInput.disabled = false;
    }
    updateStatusMessages();
}

function updateOffsetOutputs(boxId) {
    const state = boxState[boxId];
    Object.entries(offsetOutputs).forEach(([key, node]) => {
        if (!node) return;
        node.textContent = `${state.offsets[key] ?? 0}px`;
    });
}

function applyBoxState(id) {
    const state = boxState[id];
    const element = state.element;
    if (!element) return;
    const mode = state.position === 'fixed' ? 'fixed' : state.position;
    element.style.position = mode;
    element.dataset.static = state.position === 'static' ? 'true' : 'false';
    ['top', 'right', 'bottom', 'left'].forEach((prop) => {
        element.style[prop] = '';
    });
    if (state.position !== 'static') {
        if (state.horizontal && state.offsets[state.horizontal] !== undefined) {
            element.style[state.horizontal] = `${state.offsets[state.horizontal]}px`;
        }
        if (state.vertical && state.offsets[state.vertical] !== undefined) {
            element.style[state.vertical] = `${state.offsets[state.vertical]}px`;
        }
    }
    element.style.zIndex = state.z;
    updateStatusMessages();
}

function setBoxOffsets(id, config) {
    const state = boxState[id];
    Object.assign(state.offsets, config.offsets || {});
    if (config.horizontal) state.horizontal = config.horizontal;
    if (config.vertical) state.vertical = config.vertical;
    applyBoxState(id);
    if (id === activeBox) {
        loadFormFromState();
    }
}

function updateStatusMessages() {
    if (positionStatus) {
        positionStatus.textContent = `${boxState.primary.label}: ${boxState.primary.position} | ${boxState.secondary.label}: ${boxState.secondary.position}`;
    }
    if (zStatus) {
        zStatus.textContent = `طبقات العرض: ${boxState.primary.label} (${boxState.primary.z}) مقابل ${boxState.secondary.label} (${boxState.secondary.z})`;
    }
}

function clampValue(value, key) {
    const range = offsetRanges[key];
    if (!range) return Math.round(value);
    return Math.max(range.min, Math.min(range.max, Math.round(value)));
}

applyBoxState('primary');
applyBoxState('secondary');
loadFormFromState();

if (positionStageEl) {
    positionStageEl.addEventListener('pointerdown', startDragSession);
}

let dragSession = null;

function startDragSession(event) {
    if (event.button !== 0) return;
    const target = event.target.closest('.position-box');
    if (!target || target.dataset.static === 'true') return;
    const boxId = target.id === 'primary-box' ? 'primary' : 'secondary';
    selectBox(boxId);
    const referenceRect = positionStageEl.getBoundingClientRect();
    const rect = target.getBoundingClientRect();
    dragSession = {
        target,
        boxId,
        startX: event.clientX,
        startY: event.clientY,
        startLeft: rect.left - referenceRect.left,
        startTop: rect.top - referenceRect.top
    };
    target.classList.add('dragging');
    positionStageEl.classList.add('drag-active');
    target.setPointerCapture(event.pointerId);
    window.addEventListener('pointermove', handleDragMove);
    window.addEventListener('pointerup', endDragSession);
    window.addEventListener('pointercancel', endDragSession);
}

function handleDragMove(event) {
    if (!dragSession) return;
    const deltaX = event.clientX - dragSession.startX;
    const deltaY = event.clientY - dragSession.startY;
    const state = boxState[dragSession.boxId];
    state.horizontal = 'left';
    state.vertical = 'top';
    state.offsets.left = clampValue(dragSession.startLeft + deltaX, 'left');
    state.offsets.top = clampValue(dragSession.startTop + deltaY, 'top');
    applyBoxState(dragSession.boxId);
    if (dragSession.boxId === activeBox) {
        loadFormFromState();
    }
    event.preventDefault();
}

function endDragSession() {
    if (!dragSession) return;
    dragSession.target.classList.remove('dragging');
    positionStageEl?.classList.remove('drag-active');
    window.removeEventListener('pointermove', handleDragMove);
    window.removeEventListener('pointerup', endDragSession);
    window.removeEventListener('pointercancel', endDragSession);
    dragSession = null;
}

const parentCheckbox = $('#parent-relative');
const childCheckbox = $('#child-absolute');
const dropdownDemo = document.querySelector('.dropdown-demo');
const dropdownStatus = $('#dropdown-status');

[parentCheckbox, childCheckbox].forEach((control) => {
    control?.addEventListener('change', updateDropdownState);
});

function updateDropdownState() {
    if (!dropdownDemo || !parentCheckbox || !childCheckbox) return;
    dropdownDemo.dataset.parentRel = parentCheckbox.checked;
    dropdownDemo.dataset.childAbs = childCheckbox.checked;
    if (dropdownStatus) {
        if (parentCheckbox.checked && childCheckbox.checked) {
            dropdownStatus.textContent = 'كلا الخاصيتين مفعّلتان؛ القائمة الفرعية تظهر في المكان الصحيح.';
        } else if (!parentCheckbox.checked && !childCheckbox.checked) {
            dropdownStatus.textContent = 'لا مرجع ولا تحرر: القائمة تبقى داخل التدفق ولن تظهر فوق المحتوى.';
        } else if (!parentCheckbox.checked) {
            dropdownStatus.textContent = 'بدون position: relative على الأب، absolute لا يجد مرجعاً مناسباً.';
        } else {
            dropdownStatus.textContent = 'القائمة الفرعية ليست absolute؛ لن تطفو فوق العناصر عند :hover.';
        }
    }
}

updateDropdownState();

const selectorSelect = $('#selector-select');
const selectorFeedback = $('#selector-feedback');
const domSample = $('#dom-sample');

selectorSelect?.addEventListener('change', () => {
    if (!domSample) return;
    domSample.querySelectorAll('.highlight').forEach((node) => node.classList.remove('highlight'));
    const selector = selectorSelect.value.trim();
    if (!selector) {
        if (selectorFeedback) selectorFeedback.textContent = 'اختر محدداً من القائمة لتلوين العناصر المطابقة.';
        return;
    }
    try {
        const matches = domSample.querySelectorAll(selector);
        matches.forEach((el) => el.classList.add('highlight'));
        if (selectorFeedback) {
            selectorFeedback.textContent = matches.length
                ? `تم تمييز ${matches.length} عنصر/عناصر.`
                : 'لا يوجد عناصر تطابق هذا المحدد.';
        }
    } catch (err) {
        if (selectorFeedback) selectorFeedback.textContent = 'المحدد غير صالح، تأكد من الصياغة.';
    }
});

const pseudoButton = $('#pseudo-button');
const pseudoLink = $('#pseudo-link');
const pseudoStyle = $('#button-style');
const toggleDisabled = $('#toggle-disabled');
const pseudoSelects = $$('#button-designer select[data-pseudo]');

const buttonPseudo = { hover: '', active: '', focus: '', disabled: '' };
let visitedRule = '';

pseudoSelects.forEach((select) => {
    select.addEventListener('change', () => {
        const pseudo = select.dataset.pseudo;
        const target = select.dataset.target;
        if (target === 'button') {
            buttonPseudo[pseudo] = select.value;
        } else {
            visitedRule = select.value;
        }
        updatePseudoStyles();
    });
});

toggleDisabled?.addEventListener('change', () => {
    if (!pseudoButton || !toggleDisabled) return;
    pseudoButton.disabled = toggleDisabled.checked;
});

function updatePseudoStyles() {
    if (!pseudoStyle) return;
    pseudoStyle.textContent = `
        #button-designer .pseudo-button:hover { ${buttonPseudo.hover} }
        #button-designer .pseudo-button:active { ${buttonPseudo.active} }
        #button-designer .pseudo-button:focus { ${buttonPseudo.focus} }
        #button-designer .pseudo-button:disabled { ${buttonPseudo.disabled} }
        #button-designer .pseudo-link:visited { ${visitedRule} }
    `;
}

updatePseudoStyles();

const zebraSelect = $('#zebra-selector');
const zebraStyle = $('#zebra-style');
const zebraHint = document.querySelector('#zebra-challenge .hint');

zebraSelect?.addEventListener('change', () => {
    if (!zebraStyle) return;
    const selector = zebraSelect.value.trim();
    if (!selector || /[{}]/.test(selector)) {
        zebraStyle.textContent = '';
        if (zebraHint) zebraHint.textContent = 'اختر محدداً مثل tr:nth-child(even).';
        return;
    }
    zebraStyle.textContent = `#zebra-challenge table tbody ${selector} { background: #fde68a; }`;
    if (zebraHint) zebraHint.textContent = `تم تطبيق النمط على ${selector}.`;
});

const decorStyle = $('#decor-style');
const beforeInput = $('#before-input');
const afterInput = $('#after-input');

[beforeInput, afterInput].forEach((input) => {
    input?.addEventListener('change', updateDecorStyles);
});

function updateDecorStyles() {
    if (!decorStyle) return;
    const before = beforeInput?.value || '';
    const after = afterInput?.value || '';
    decorStyle.textContent = `
        #decor-list li::before { ${before} }
        #decor-list li::after { ${after} }
    `;
}

updateDecorStyles();

const counterInput = $('#counter-input');
const counterStyle = $('#counter-style');

counterInput?.addEventListener('change', updateCounterStyles);

function updateCounterStyles() {
    if (!counterStyle) return;
    const declarations = counterInput?.value || '';
    counterStyle.textContent = `#counter-demo h2::before { ${declarations} }`;
}

updateCounterStyles();

const tooltipInput = $('#tooltip-input');
const tooltipStyle = $('#tooltip-style');

tooltipInput?.addEventListener('change', updateTooltipStyles);

function updateTooltipStyles() {
    if (!tooltipStyle) return;
    const declarations = tooltipInput?.value || '';
    tooltipStyle.textContent = `
        #tooltip-demo [data-tooltip]::after { ${declarations} }
        #tooltip-demo [data-tooltip]:hover::after { opacity: 1; transform: translateY(0); }
    `;
}

updateTooltipStyles();




// ===================================
// 1. منطق Flexbox
// ===================================

const flexContainer = document.getElementById('flexContainer');
const flexPropsCodeSpan = document.getElementById('flexPropsCode');

// تحديد حالة الخواص الحالية لعرضها في شفرة CSS
let currentFlexDirection = 'row';
let currentJustifyContent = 'flex-start';
let currentAlignItems = 'stretch';

/**
 * لتطبيق خاصية Flexbox محددة بقيمة معينة على الحاوية وتحديث شفرة CSS.
 * @param {string} property - اسم الخاصية (مثل 'flex-direction').
 * @param {string} value - القيمة المراد تطبيقها (مثل 'row').
 */
function applyFlex(property, value) {
    // 1. تطبيق الخاصية مباشرة على العنصر
    flexContainer.style[property] = value;

    // 2. تحديث المتغيرات للحفاظ على الحالة
    if (property === 'flex-direction') {
        currentFlexDirection = value;
    } else if (property === 'justify-content') {
        currentJustifyContent = value;
    } else if (property === 'align-items') {
        currentAlignItems = value;
    }

    // 3. تحديث عرض الكود للمستخدم
    flexPropsCodeSpan.innerHTML = `flex-direction: ${currentFlexDirection}; justify-content: ${currentJustifyContent}; align-items: ${currentAlignItems};`;
}



// ===================================
// 2. منطق Grid (المفصل)
// ===================================

const gridContainer = document.getElementById('gridContainer');

// عناصر التحكم الجديدة
const minWidthInput = document.getElementById('minWidth');
const gridGapInput = document.getElementById('gridGap');

// عناصر عرض القيم
const widthValueSpan = document.getElementById('widthValue');
const gapValueSpan = document.getElementById('gapValue');
const cssValueMinMaxSpan = document.getElementById('cssValueMinMax');
const cssValueGapSpan = document.getElementById('cssValueGap');


/**
 * دالة موحدة لتطبيق تخطيط Grid بناءً على الحد الأدنى للعرض والمسافة.
 */
function applyGridControl() {
    const minWidth = minWidthInput.value;
    const gap = gridGapInput.value;

    // 1. تحديث النصوص المعروضة
    widthValueSpan.textContent = `${minWidth}px`;
    gapValueSpan.textContent = `${gap}px`;
    
    cssValueMinMaxSpan.textContent = `${minWidth}px`;
    cssValueGapSpan.textContent = `${gap}px`;
    
    // 2. تطبيق الخاصية grid-template-columns (الاستجابة)
    gridContainer.style.gridTemplateColumns = `repeat(auto-fit, minmax(${minWidth}px, 1fr))`;

    // 3. تطبيق الخاصية gap (المسافة)
    gridContainer.style.gap = `${gap}px`;
}

// تطبيق التحكم عند تحميل الصفحة
applyGridControl();

// إضافة listeners لتفعيل applyGridControl عند تغيير المدخلات
minWidthInput.addEventListener('input', applyGridControl);
gridGapInput.addEventListener('input', applyGridControl);


// ===================================
// 3. منطق Media Queries
// ===================================

const currentWidthSpan = document.getElementById('currentWidth');

/**
 * تحديث عرض الشاشة الحالي المعروض للطالب.
 */
function updateScreenWidth() {
    const width = window.innerWidth;
    currentWidthSpan.textContent = `${width}px`;
}

// إضافة Listener لتحديث العرض عند تغيير حجم النافذة
window.addEventListener('resize', updateScreenWidth);

// تحديث العرض عند تحميل الصفحة لأول مرة
updateScreenWidth();




// ===================================
// 4. منطق CSS Variables (وضع البطل الخارق)
// ===================================

const root = document.documentElement; // للوصول إلى متغيرات :root

/**
 * دالة لتغيير قيم متغيرات CSS بناءً على الثيم المختار.
 * @param {string} themeName - اسم الثيم ('light', 'dark', 'power').
 */
function setTheme(themeName) {
    if (themeName === 'light') {
        // Light Theme (الثيم الفاتح)
        root.style.setProperty('--theme-bg-color', '#f0f0f0');
        root.style.setProperty('--theme-text-color', '#333333');
        root.style.setProperty('--theme-accent-color', '#008cba');
    } else if (themeName === 'dark') {
        // Dark Theme (الوضع المظلم)
        root.style.setProperty('--theme-bg-color', '#121212');
        root.style.setProperty('--theme-text-color', '#ffffff');
        root.style.setProperty('--theme-accent-color', '#64b5f6');
    } else if (themeName === 'power') {
        // Superpower Mode (ثيم فاقع)
        root.style.setProperty('--theme-bg-color', '#ffee58');
        root.style.setProperty('--theme-text-color', '#e91e63');
        root.style.setProperty('--theme-accent-color', '#ff9800');
    }
}




// ===================================
// 6. منطق CSS Animations
// ===================================

const animatedBox = document.getElementById('animatedBox');
const durationInputAnim = document.getElementById('animDuration');
const durationValueSpanAnim = document.getElementById('durationValueAnim');
const countSelectAnim = document.getElementById('animCount');
const animDurationCodeSpan = document.getElementById('animDurationCode');
const animCountCodeSpan = document.getElementById('animCountCode');

/**
 * تطبيق خصائص Animation (المدة وعدد التكرارات) على الصندوق.
 */
function applyAnimationControl() {
    const duration = durationInputAnim.value;
    const count = countSelectAnim.value;

    // تحديث قيم النصوص المعروضة
    durationValueSpanAnim.textContent = `${duration}s`;
    animDurationCodeSpan.textContent = `${duration}s`;
    animCountCodeSpan.textContent = count;

    // إزالة الخاصية أولاً ثم إضافتها لضمان إعادة التشغيل الفوري
    animatedBox.style.animation = 'none'; 
    animatedBox.offsetHeight; // يجبر المتصفح على إعادة رسم العنصر

    // تطبيق الخاصية الجديدة
    animatedBox.style.animation = `spin ${duration}s linear ${count}`;
}

/**
 * لإعادة تشغيل الحركة يدوياً.
 */
function restartAnimation() {
    // الطريقة المعتمدة لإعادة تشغيل حركة CSS
    animatedBox.style.animation = 'none';
    animatedBox.offsetHeight; // يجبر المتصفح على إعادة رسم العنصر
    applyAnimationControl();
}

// تطبيق التحكم عند تحميل الصفحة
applyAnimationControl();

// إضافة listener لتفعيل applyAnimationControl عند تغيير المدخلات
durationInputAnim.addEventListener('input', applyAnimationControl);
countSelectAnim.addEventListener('change', applyAnimationControl);



// ===================================
// 7. منطق Gradients (التدرجات اللونية)
// ===================================

const gradientBox = document.getElementById('gradientBox');
const gradTypeSelect = document.getElementById('gradType');
const gradDirectionSelect = document.getElementById('gradDirection');
const color1Input = document.getElementById('color1');
const color2Input = document.getElementById('color2');
const gradCodeSpan = document.getElementById('gradCode');

/**
 * دالة لتطبيق التدرج اللوني بناءً على مدخلات المستخدم.
 */
function applyGradientControl() {
    const type = gradTypeSelect.value;
    const direction = gradDirectionSelect.value;
    const color1 = color1Input.value;
    const color2 = color2Input.value;
    let gradientCSS;

    // تغيير خيارات الاتجاه بناءً على نوع التدرج المختار
    updateDirectionOptions(type);

    if (type === 'linear') {
        // Linear Gradient (تدرج خطي)
        gradientCSS = `linear-gradient(${direction}, ${color1}, ${color2})`;
    } else if (type === 'radial') {
        // Radial Gradient (تدرج دائري)
        gradientCSS = `radial-gradient(${direction}, ${color1}, ${color2})`;
    }

    // تطبيق الخاصية
    gradientBox.style.backgroundImage = gradientCSS;
    gradCodeSpan.textContent = gradientCSS;
}

/**
 * تحديث خيارات الاتجاه المتاحة بناءً على نوع التدرج (خطي/دائري).
 */
function updateDirectionOptions(type) {
    // حفظ القيمة الحالية قبل المسح
    const currentDirection = gradDirectionSelect.value;
    gradDirectionSelect.innerHTML = '';

    if (type === 'linear') {
        // خيارات التدرج الخطي
        gradDirectionSelect.innerHTML += '<option value="to right">to right</option>';
        gradDirectionSelect.innerHTML += '<option value="to bottom">to bottom</option>';
        gradDirectionSelect.innerHTML += '<option value="45deg">45deg</option>';
        gradDirectionSelect.innerHTML += '<option value="to top left">to top left</option>';
        
        // إعادة تعيين القيمة إذا كانت موجودة
        if (['to right', 'to bottom', '45deg', 'to top left'].includes(currentDirection)) {
            gradDirectionSelect.value = currentDirection;
        }
        
    } else if (type === 'radial') {
        // خيارات التدرج الدائري
        gradDirectionSelect.innerHTML += '<option value="circle">circle</option>';
        gradDirectionSelect.innerHTML += '<option value="ellipse">ellipse</option>';
        
        // إعادة تعيين القيمة إذا كانت موجودة
        if (['circle', 'ellipse'].includes(currentDirection)) {
            gradDirectionSelect.value = currentDirection;
        }
    }
}

// تطبيق التحكم عند تحميل الصفحة
applyGradientControl(); 

// إضافة listener لتفعيل applyGradientControl عند تغيير المدخلات
gradTypeSelect.addEventListener('change', applyGradientControl);
gradDirectionSelect.addEventListener('change', applyGradientControl);
color1Input.addEventListener('input', applyGradientControl);
color2Input.addEventListener('input', applyGradientControl);


// ===================================
// 8. منطق Shadows (الظلال)
// ===================================

const shadowBox = document.getElementById('shadowBox');
const shadowText = document.getElementById('shadowText');
const offsetXInput = document.getElementById('offsetX');
const offsetYInput = document.getElementById('offsetY');
const blurRadiusInput = document.getElementById('blurRadius');
const shadowColorInput = document.getElementById('shadowColor');
const boxShadowCodeSpan = document.getElementById('boxShadowCode');

const offsetXValueSpan = document.getElementById('offsetXValue');
const offsetYValueSpan = document.getElementById('offsetYValue');
const blurValueShadowSpan = document.getElementById('blurValueShadow');

/**
 * دالة لتطبيق قيم الظل بناءً على مدخلات المستخدم.
 */
function applyShadowControl() {
    const offsetX = offsetXInput.value;
    const offsetY = offsetYInput.value;
    const blur = blurRadiusInput.value;
    const color = shadowColorInput.value;

    // 1. تحديث نصوص القيم المعروضة
    offsetXValueSpan.textContent = `${offsetX}px`;
    offsetYValueSpan.textContent = `${offsetY}px`;
    blurValueShadowSpan.textContent = `${blur}px`;

    // 2. تجميع وتطبيق box-shadow
    const boxShadowValue = `${offsetX}px ${offsetY}px ${blur}px ${color}`;
    shadowBox.style.boxShadow = boxShadowValue;
    boxShadowCodeSpan.textContent = boxShadowValue;

    // 3. تطبيق text-shadow (باستخدام نفس القيم لسهولة الشرح)
    const textShadowValue = `${offsetX / 4}px ${offsetY / 4}px ${blur / 5}px ${color}`;
    shadowText.style.textShadow = textShadowValue;
}

// تطبيق التحكم عند تحميل الصفحة
applyShadowControl();

// إضافة listeners لتحديث القيم
offsetXInput.addEventListener('input', applyShadowControl);
offsetYInput.addEventListener('input', applyShadowControl);
blurRadiusInput.addEventListener('input', applyShadowControl);
shadowColorInput.addEventListener('input', applyShadowControl);

// ===================================
// 5. منطق Transitions & Transforms (المتقدم)
// ===================================

const transformBox = document.getElementById('transformBox');

// عناصر التحكم الجديدة
const scaleFactorInput = document.getElementById('scaleFactor');
const rotateAngleInput = document.getElementById('rotateAngle');
const translateXInput = document.getElementById('translateX');
const skewAngleInput = document.getElementById('skewAngle');

// العناصر لعرض القيم
const scaleValueSpan = document.getElementById('scaleValue');
const angleValueSpan = document.getElementById('angleValue');
const translateValueSpan = document.getElementById('translateValue');
const skewValueSpan = document.getElementById('skewValue');
const fullTransformCodeSpan = document.getElementById('fullTransformCode');

/**
 * دالة لتطبيق جميع تحويلات Transform الأربعة بشكل ديناميكي عند تفاعل المستخدم.
 */
function applyTransformControl() {
    const scale = scaleFactorInput.value;
    const rotate = rotateAngleInput.value;
    const translate = translateXInput.value;
    const skew = skewAngleInput.value;

    // 1. تحديث نصوص القيم المعروضة
    scaleValueSpan.textContent = scale;
    angleValueSpan.textContent = `${rotate}deg`;
    translateValueSpan.textContent = `${translate}px`;
    skewValueSpan.textContent = `${skew}deg`;

    // 2. تجميع سلسلة Transform (Transform String)
    const transformValue = `
        scale(${scale}) 
        rotate(${rotate}deg) 
        translateX(${translate}px) 
        skewX(${skew}deg)
    `;

    // 3. تحديث الكود المعروض
    fullTransformCodeSpan.textContent = transformValue.trim().replace(/\s+/g, ' ');

    // 4. تطبيق التحويلات عند تفاعل الهوفر (عبر JavaScript)
    // نستخدم mouseenter/mouseleave لتطبيق التحويلات/إزالتها
    transformBox.onmouseenter = () => {
        transformBox.style.transform = transformValue;
        transformBox.style.filter = 'brightness(1.2)';
    };

    transformBox.onmouseleave = () => {
        transformBox.style.transform = 'none'; // العودة إلى الحالة الأصلية
        transformBox.style.filter = 'none';
    };
}

// تطبيق التحكم عند تحميل الصفحة
applyTransformControl();

// إضافة listeners لتحديث القيم عند سحب أي سلايدر
scaleFactorInput.addEventListener('input', applyTransformControl);
rotateAngleInput.addEventListener('input', applyTransformControl);
translateXInput.addEventListener('input', applyTransformControl);
skewAngleInput.addEventListener('input', applyTransformControl);



// ===================================
// 5. منطق Transitions (التحكم الشامل)
// ===================================

const transitionBox = document.getElementById('transitionBox');
// Inputs for all four properties
const propertySelect = document.getElementById('transProperty');
const durationSecondsInput = document.getElementById('durationSeconds');
const timingFunctionSelect = document.getElementById('timingFunction');
const transitionDelayInput = document.getElementById('transitionDelay');

// Spans for displaying code
const transPropertyCodeSpan = document.getElementById('transPropertyCode');
const transDurationCodeSpan = document.getElementById('transDurationCode');
const timingFunctionCodeSpan = document.getElementById('timingFunctionCode');
const delayCodeSpan = document.getElementById('delayCode');
const durationValueSpan = document.getElementById('durationValue');
const delayValueSpan = document.getElementById('delayValue');


/**
 * دالة لتطبيق خصائص Transition الأربعة بشكل ديناميكي.
 */
function applyTransitionControl() {
    const property = propertySelect.value;
    const duration = durationSecondsInput.value;
    const timingFunction = timingFunctionSelect.value;
    const delay = transitionDelayInput.value;

    // 1. تحديث نصوص القيم المعروضة
    durationValueSpan.textContent = `${duration}s`;
    delayValueSpan.textContent = `${delay}s`;
    
    transPropertyCodeSpan.textContent = property;
    transDurationCodeSpan.textContent = `${duration}s`;
    timingFunctionCodeSpan.textContent = timingFunction;
    delayCodeSpan.textContent = `${delay}s`;


    // 2. تطبيق الخواص الأربعة بشكل منفصل على الصندوق
    transitionBox.style.transitionProperty = property;
    transitionBox.style.transitionDuration = `${duration}s`;
    transitionBox.style.transitionTimingFunction = timingFunction;
    transitionBox.style.transitionDelay = `${delay}s`;
}

// تطبيق التحكم عند تحميل الصفحة
applyTransitionControl();

// إضافة listeners لتحديث القيم
propertySelect.addEventListener('change', applyTransitionControl);
durationSecondsInput.addEventListener('input', applyTransitionControl);
timingFunctionSelect.addEventListener('change', applyTransitionControl);
transitionDelayInput.addEventListener('input', applyTransitionControl);



// ===================================
// 7. منطق Image Styling (Object-fit & Filter)
// ===================================

const fitableImage = document.getElementById('fitableImage');
const filterableImage = document.getElementById('filterableImage');
const grayscaleInput = document.getElementById('grayscale');
const grayscaleValueSpan = document.getElementById('grayscaleValue');
const blurInput = document.getElementById('blur');
const blurValueSpan = document.getElementById('blurValue');
const grayCodeSpan = document.getElementById('grayCode');
const blurCodeSpan = document.getElementById('blurCode');


// --- Object-fit Logic ---

/**
 * تطبيق خاصية Object-fit المختارة على الصورة.
 * @param {string} fitType - نوع الاحتواء (cover, contain, fill).
 */
function applyObjectFit(fitType) {
    fitableImage.style.objectFit = fitType;
}

// --- Filter Logic ---

/**
 * تطبيق قيم الفلاتر بناءً على مدخلات المستخدم.
 */
function applyFilterControl() {
    const gray = grayscaleInput.value;
    const blur = blurInput.value;

    // 1. تحديث قيم النصوص المعروضة
    grayscaleValueSpan.textContent = `${gray}%`;
    blurValueSpan.textContent = `${blur}px`;
    grayCodeSpan.textContent = `${gray}%`;
    blurCodeSpan.textContent = `${blur}px`;


    // 2. تجميع وتطبيق خاصية filter
    filterableImage.style.filter = `grayscale(${gray}%) blur(${blur}px)`;
}

// تطبيق التحكم عند تحميل الصفحة
applyFilterControl(); 

// إضافة listeners لتفعيل applyFilterControl عند تغيير المدخلات
grayscaleInput.addEventListener('input', applyFilterControl);
blurInput.addEventListener('input', applyFilterControl);


// ================= Header CSS Playground Logic =================
const cssForm = document.getElementById('cssForm');
const cssInput = document.getElementById('cssInput');
const targetBox = document.getElementById('cssTargetBox');

// دالة لتطبيق تنسيقات CSS على الصندوق
function applyCss(styles) {
    // نقوم بإضافة الستايل الجديد مع الحفاظ على الأبعاد الأساسية عبر الكلاس
    // استخدام style.cssText يستبدل الستايلات السابقة (Inline) بالجديدة
    if(targetBox) {
        targetBox.style.cssText = styles;
        
        // تحديث حقل الإدخال ليرى المستخدم الكود المطبق
        if(cssInput) cssInput.value = styles;
    }
}

// التعامل مع إرسال النموذج اليدوي
if(cssForm) {
    cssForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const styles = cssInput.value.trim();
        applyCss(styles);
    });
}

// (اختياري) جعل الأزرار السريعة تعمل
// تم ربطها مباشرة بـ onclick في HTML، لكن يجب التأكد أن الدالة متاحة عالمياً
window.applyCss = applyCss;