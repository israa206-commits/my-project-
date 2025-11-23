// ===================================
// Lesson 7: JS Variables Logic
// ===================================

// ================= Header Live Console Logic =================
const consoleForm = document.getElementById('consoleForm');
const consoleInput = document.getElementById('consoleInput');
const consoleBody = document.getElementById('consoleBody');

// دالة لتنفيذ الكود وإظهار النتيجة
function executeConsoleCommand(code) {
    // إضافة سطر الأمر الذي كتبه المستخدم
    const userLine = document.createElement('div');
    userLine.className = 'log-entry user';
    userLine.textContent = `> ${code}`;
    consoleBody.appendChild(userLine);

    try {
        // تنفيذ الكود بأمان (لأغراض تعليمية)
        // ملاحظة: eval خطير في التطبيقات الحقيقية لكنه مقبول هنا لمحاكاة كونسول تعليمي بسيط
        let result = eval(code);
        
        // معالجة عرض النتائج الخاصة (مثل الكائنات أو المصفوفات)
        if (typeof result === 'object' && result !== null) {
            result = JSON.stringify(result);
        } else if (result === undefined) {
            result = "undefined";
        }

        // إضافة سطر النتيجة
        const resultLine = document.createElement('div');
        resultLine.className = 'log-entry result';
        resultLine.textContent = `<= ${result}`;
        consoleBody.appendChild(resultLine);

    } catch (error) {
        // إضافة سطر الخطأ
        const errorLine = document.createElement('div');
        errorLine.className = 'log-entry error';
        errorLine.textContent = `⛔ Error: ${error.message}`;
        consoleBody.appendChild(errorLine);
    }

    // التمرير لأسفل تلقائياً لرؤية النتيجة الجديدة
    consoleBody.scrollTop = consoleBody.scrollHeight;
}

// التعامل مع إرسال النموذج (الضغط على Enter أو زر نفذ)
consoleForm.addEventListener('submit', (e) => {
    e.preventDefault(); // منع إعادة تحميل الصفحة
    const code = consoleInput.value.trim();
    if (code) {
        executeConsoleCommand(code);
        consoleInput.value = ''; // تفريغ الحقل
    }
});

// التعامل مع الأزرار السريعة
window.runSnippet = function(code) {
    consoleInput.value = code; // وضع الكود في الحقل لرؤيته
    executeConsoleCommand(code); // تنفيذه
};



// --- 1. Let Variable Demo ---
let score = 0; // المتغير الفعلي في الذاكرة
const letValueDisplay = document.getElementById('letValueDisplay');
const letResult = document.getElementById('letResult');

function updateLetVariable() {
    score = 10; // تغيير القيمة مسموح
    letValueDisplay.textContent = score;
    letResult.textContent = "✅ Success: Value updated to 10!";
    letResult.className = "result-msg success-text";
    
    // تأثير بصري بسيط
    letValueDisplay.parentElement.style.borderColor = "#98c379";
    setTimeout(() => letValueDisplay.parentElement.style.borderColor = "transparent", 500);
}

function resetLetVariable() {
    score = 0;
    letValueDisplay.textContent = score;
    letResult.textContent = "🔄 Reset: Value back to 0.";
    letResult.className = "result-msg";
}

// --- 2. Const Variable Demo ---
const pi = 3.14; // المتغير الفعلي
const constResult = document.getElementById('constResult');

function tryUpdateConstVariable() {
    // محاولة تغيير الثابت ستسبب خطأ في الحقيقة، هنا نحاكي الخطأ
    try {
        // في الكود الحقيقي هذا السطر سيرمي خطأ:
        // pi = 3.15; 
        throw new Error("TypeError: Assignment to constant variable.");
    } catch (error) {
        constResult.textContent = "⛔ Error: " + error.message;
        constResult.className = "result-msg error-text";
        
        // تأثير هزاز (Shake Effect) للصندوق للإشارة للخطأ
        const box = constResult.parentElement;
        box.style.transform = "translateX(5px)";
        setTimeout(() => box.style.transform = "translateX(-5px)", 50);
        setTimeout(() => box.style.transform = "translateX(0)", 100);
    }
}


// ===================================
// Lesson 7: Data Types Logic
// ===================================

const dataValueSpan = document.getElementById('dataValue');
const typeOutputSpan = document.getElementById('typeOutput');

/**
 * دالة لتحليل وعرض نوع البيانات.
 * @param {any} value - القيمة المراد فحصها.
 * @param {string} type - نوع البيانات (يتم تمريره للمساعدة في التنسيق اللوني).
 */
function analyzeType(value, type) {
    let displayValue;
    let valueClass;

    // 1. تحديد كيفية عرض القيمة وتلوينها بناءً على النوع
    if (type === 'string') {
        displayValue = `"${value}"`; // إضافة علامات تنصيص للنصوص
        valueClass = 'value-string';
    } else if (type === 'number') {
        displayValue = value;
        valueClass = 'value-number';
    } else if (type === 'boolean') {
        displayValue = value;
        valueClass = 'value-boolean';
    } else if (type === 'undefined') {
        displayValue = 'undefined';
        valueClass = 'value-undefined';
    } else if (value === null) {
        displayValue = 'null';
        valueClass = 'value-object';
    }

    // 2. تحديث الشاشة
    dataValueSpan.textContent = displayValue;
    dataValueSpan.className = valueClass; // تطبيق اللون المناسب

    // 3. حساب النوع الفعلي باستخدام typeof
    // ملاحظة: typeof null يعود بـ 'object' وهو خطأ تاريخي في JS، لكن سنعرضه كما هو للصدق التقني
    let realType = typeof value;
    
    // تحسين العرض في حالة null ليكون أوضح للمتعلم
    if (value === null) {
        typeOutputSpan.textContent = "object (bug in JS, implies null)";
    } else {
        typeOutputSpan.textContent = realType;
    }
}


// ===================================
// Lesson 7: Operators Logic
// ===================================

// --- 1. Arithmetic Logic ---
const num1Input = document.getElementById('num1');
const num2Input = document.getElementById('num2');
const calcResultSpan = document.getElementById('calcResult');

function calculate(operator) {
    // الحصول على القيم كأرقام (parseFloat يحول النص لرقم عشري)
    const x = parseFloat(num1Input.value);
    const y = parseFloat(num2Input.value);
    let result;

    if (isNaN(x) || isNaN(y)) {
        calcResultSpan.textContent = "Error";
        return;
    }

    // تنفيذ العملية بناءً على الزر المضغوط
    switch (operator) {
        case '+': result = x + y; break;
        case '-': result = x - y; break;
        case '*': result = x * y; break;
        case '/': result = y !== 0 ? (x / y).toFixed(2) : "∞"; break; // منع القسمة على صفر
        case '%': result = x % y; break;
    }

    calcResultSpan.textContent = result;
}

// --- 2. Comparison Logic ---
const compareCodeSpan = document.getElementById('compareCode');
const compareResultSpan = document.getElementById('compareResult');
const compareExplainP = document.getElementById('compareExplain');

function compareValues(operator) {
    // القيم ثابتة للتجربة التعليمية
    const val1 = 5;       // Number
    const val2 = "5";     // String

    let result;
    let explanation;

    if (operator === '==') {
        // مقارنة متساهلة
        result = (val1 == val2); // true
        explanation = "⚠️ كارثة: تجاهل JS النوع واعتبر الرقم 5 مساوياً للنص '5'.";
        compareCodeSpan.textContent = `5 == "5"`;
    } else if (operator === '===') {
        // مقارنة صارمة
        result = (val1 === val2); // false
        explanation = "✅ ممتاز: النوع مختلف (Number vs String)، لذا النتيجة خطأ.";
        compareCodeSpan.textContent = `5 === "5"`;
    }

    compareResultSpan.textContent = result;
    compareExplainP.textContent = explanation;
    
    // تلوين النتيجة
    compareResultSpan.style.color = result ? "#98c379" : "#e06c75";
}

// ===================================
// Lesson 7: Strings Logic
// ===================================

const userNameInput = document.getElementById('userName');
const userAgeInput = document.getElementById('userAge');
const userJobInput = document.getElementById('userJob');
const stringCodeSpan = document.getElementById('stringCode');
const stringResultSpan = document.getElementById('stringResult');

function generateString(method) {
    const name = userNameInput.value || "User";
    const age = userAgeInput.value || "0";
    const job = userJobInput.value || "Unknown";
    
    let codeHTML = "";
    let finalString = "";

    if (method === 'old') {
        // الطريقة القديمة (Concatenation)
        // نريد عرض: "Hello, I am " + name + ". I am " + age + " years old."
        
        finalString = "Hello, I am " + name + ". I am a " + age + " years old " + job + ".";
        
        // عرض الكود كنص HTML ملون
        codeHTML = `"<span class='string-code'>Hello, I am </span>" + name + "<span class='string-code'>. I am a </span>" + age + "<span class='string-code'> years old </span>" + job + "<span class='string-code'>.</span>"`;
        
    } else if (method === 'modern') {
        // الطريقة الحديثة (Template Literals)
        // نريد عرض: `Hello, I am ${name}. I am ${age} years old.`
        
        finalString = `Hello, I am ${name}. I am a ${age} years old ${job}.`;

        // عرض الكود مع تمييز المتغيرات
        codeHTML = `\`<span class='string-code'>Hello, I am </span><span class='template-var'>\${name}</span><span class='string-code'>. I am a </span><span class='template-var'>\${age}</span><span class='string-code'> years old </span><span class='template-var'>\${job}</span><span class='string-code'>.</span>\``;
    }

    stringCodeSpan.innerHTML = codeHTML;
    stringResultSpan.textContent = finalString;
}

// ===================================
// Lesson 8: Control Flow Logic
// ===================================

// --- 1. Conditionals Demo (The Bouncer) ---
function checkAccess() {
    const ageInput = document.getElementById('ageInput');
    const resultDiv = document.getElementById('accessResult');
    
    // تحويل القيمة إلى رقم
    const age = parseInt(ageInput.value);

    // المنطق الشرطي (if...else)
    if (age >= 18) {
        // حالة السماح
        resultDiv.textContent = "✅ Access Granted (مسموح الدخول)";
        resultDiv.className = "access-display allowed";
    } else {
        // حالة المنع
        resultDiv.textContent = "⛔ Access Denied (ممنوع الدخول - قاصر)";
        resultDiv.className = "access-display denied";
    }
}

// ===================================
// Lesson 8: Loops Lab Logic (Advanced)
// ===================================

// --- 1. For Loop Logic ---
function runForLoop() {
    const limit = document.getElementById('forLimit').value;
    const output = document.getElementById('forOutput');
    output.innerHTML = ""; // مسح القديم

    let i = 1;
    // نستخدم setInterval لمحاكاة الحلقة بصرياً
    const interval = setInterval(() => {
        if (i <= limit) {
            output.innerHTML += `Count: ${i} <br>`;
            // التمرير للأسفل تلقائياً
            output.scrollTop = output.scrollHeight;
            i++;
        } else {
            clearInterval(interval);
            output.innerHTML += "<strong>✅ Done!</strong>";
        }
    }, 500); // كل نصف ثانية
}

// --- 2. While Loop Logic (Fuel Tank) ---
function runWhileLoop() {
    const fuelBar = document.getElementById('fuelLevel');
    const output = document.getElementById('whileOutput');
    let fuel = 0;
    
    // إعادة تعيين
    fuelBar.style.width = "0%";
    output.textContent = "Starting pump...";

    // محاكاة while (fuel < 100)
    const interval = setInterval(() => {
        if (fuel < 100) {
            fuel += 10; // زيادة الوقود
            fuelBar.style.width = `${fuel}%`;
            fuelBar.textContent = `${fuel}%`;
            output.innerHTML = `Condition (fuel < 100) is true. Adding fuel...`;
        } else {
            // الشرط أصبح خطأ (fuel ليس أصغر من 100)
            clearInterval(interval);
            fuelBar.style.backgroundColor = "#27ae60"; // تحول للأخضر عند الامتلاء
            output.innerHTML = `<strong>⛔ Stopped: Fuel is Full (100%)</strong>`;
        }
    }, 300);
}

// --- 3. Do...While Loop Logic (Dice Roll) ---
function runDoWhileLoop() {
    const diceDisplay = document.getElementById('dice');
    const output = document.getElementById('doWhileOutput');
    output.innerHTML = "";
    
    let diceResult;
    let attempts = 0;

    // دالة مساعدة لتشغيل خطوة واحدة
    const rollStep = () => {
        // 1. DO: ارم النرد
        diceResult = Math.floor(Math.random() * 6) + 1;
        attempts++;
        
        // تحديث الشكل
        const diceIcons = ["1️⃣", "2️⃣", "3️⃣", "4️⃣", "5️⃣", "6️⃣"];
        diceDisplay.textContent = diceIcons[diceResult - 1];
        output.innerHTML += `Roll #${attempts}: You got ${diceResult}<br>`;
        output.scrollTop = output.scrollHeight;

        // 2. WHILE: التحقق من الشرط (هل الرقم ليس 6؟)
        if (diceResult !== 6) {
            output.innerHTML += `Condition (result != 6) is true. Rolling again...<br>`;
            setTimeout(rollStep, 800); // تكرار العملية بعد زمن قصير
        } else {
            output.innerHTML += `<strong>🎉 You got a 6! Loop finished.</strong>`;
        }
    };

    // البدء
    rollStep();
}

// ===================================
// Lesson 8: Functions Logic
// ===================================

const visualRect = document.getElementById('visualRect');
const visualDimensions = document.getElementById('visualDimensions');

// --- 1. Traditional Function Logic ---
function runTraditionalFunc() {
    const w = parseInt(document.getElementById('widthTrad').value);
    const h = parseInt(document.getElementById('heightTrad').value);
    
    // تعريف الدالة التقليدية (لغرض المحاكاة)
    function calculateAreaTraditional(width, height) {
        return width * height;
    }

    // استدعاء الدالة
    const area = calculateAreaTraditional(w, h);

    // تحديث الواجهة
    document.getElementById('resTrad').textContent = area;
    updateVisual(w, h, 'traditional');
}

// --- 2. Arrow Function Logic ---
function runArrowFunc() {
    const w = parseInt(document.getElementById('widthArrow').value);
    const h = parseInt(document.getElementById('heightArrow').value);
    
    // تعريف الدالة السهمية (لغرض المحاكاة)
    const calculateAreaArrow = (width, height) => width * height;

    // استدعاء الدالة
    const area = calculateAreaArrow(w, h);

    // تحديث الواجهة
    document.getElementById('resArrow').textContent = area;
    updateVisual(w, h, 'arrow');
}

// --- Helper: Update Visuals ---
function updateVisual(w, h, type) {
    // 1. تحديث أبعاد المستطيل (مع معامل تكبير لرؤيته بوضوح)
    // نضرب في 10 بكسل لكل وحدة ليكون الشكل واضحاً، مع حد أقصى للحجم
    const scale = 10; 
    
    // نحدد لوناً مختلفاً بناءً على نوع الدالة المستخدمة
    const color = type === 'traditional' ? '#f39c12' : '#61dafb';
    const textColor = type === 'traditional' ? '#fff' : '#333';

    visualRect.style.width = `${w * scale}px`;
    visualRect.style.height = `${h * scale}px`;
    visualRect.style.backgroundColor = color;
    visualRect.style.color = textColor;
    
    // كتابة المساحة داخل المستطيل إذا كان كبيراً بما يكفي
    visualRect.textContent = (w * h);

    // 2. تحديث نص الأبعاد
    visualDimensions.textContent = `Dimensions: ${w} x ${h} (Area: ${w * h})`;
}