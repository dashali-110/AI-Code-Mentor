// =====================================
// AI Code Mentor v2.0
// Final Script
// =====================================

// ==============================
// Navigation
// ==============================

function showPage(id){

    document
    .querySelectorAll(".page")
    .forEach(page=>{
        page.classList.remove("active");
    });

    const target =
    document.getElementById(id);

    if(target){
        target.classList.add("active");
    }

    if(id === "register"){

        setTimeout(()=>{

            const field =
            document.getElementById("regName");

            if(field){
                field.focus();
            }

        },100);

    }

    if(id === "login"){

        setTimeout(()=>{

            const field =
            document.getElementById("loginEmail");

            if(field){
                field.focus();
            }

        },100);

    }

}

// ==============================
// Register
// ==============================

function registerUser(){

    const name =
    document.getElementById("regName")
    .value.trim();

    const email =
    document.getElementById("regEmail")
    .value.trim();

    const password =
    document.getElementById("regPass")
    .value.trim();

    if(
        !name ||
        !email ||
        !password
    ){

        alert(
            "لطفاً تمام فیلدها را تکمیل کنید."
        );

        return;

    }

    const user = {

        name:name,
        email:email,
        password:password,

        xp:0,

        level:"Beginner",

        totalAnalysis:0,

        completedExercises:0,

        badges:[]

    };

    localStorage.setItem(
        "user",
        JSON.stringify(user)
    );

    alert(
        "ثبت نام با موفقیت انجام شد ✅"
    );

    showPage("login");

}

// ==============================
// Login
// ==============================

function loginUser(){

    const email =
    document.getElementById("loginEmail")
    .value.trim();

    const password =
    document.getElementById("loginPass")
    .value.trim();

    const user =
    JSON.parse(
        localStorage.getItem("user")
    );

    if(!user){

        alert(
            "ابتدا ثبت نام کنید."
        );

        return;

    }

    if(
        email === user.email &&
        password === user.password
    ){

        localStorage.setItem(
            "loggedIn",
            "true"
        );

        updateDashboard();

        showPage("dashboard");

    }

    else{

        alert(
            "ایمیل یا رمز عبور اشتباه است."
        );

    }

}

// ==============================
// Dashboard
// ==============================

function updateDashboard(){

    const user =
    JSON.parse(
        localStorage.getItem("user")
    );

    if(!user){
        return;
    }

    const welcome =
    document.getElementById(
        "welcome"
    );

    if(welcome){

        welcome.innerText =
        "خوش آمدی " +
        user.name +
        " 👋";

    }

    const analysis =
    document.getElementById(
        "analysisCount"
    );

    if(analysis){

        analysis.innerText =
        user.totalAnalysis;

    }

    const xp =
    document.getElementById(
        "userXP"
    );

    if(xp){

        xp.innerText =
        user.xp;

    }

    const level =
    document.getElementById(
        "userLevel"
    );

    if(level){

        level.innerText =
        user.level;

    }

    const exercise =
    document.getElementById(
        "exerciseCount"
    );

    if(exercise){

        exercise.innerText =
        user.completedExercises;

    }

    showHistory();

    showBadges();

}

// ==============================
// XP System
// ==============================

function updateUserXP(){

    const user =
    JSON.parse(
        localStorage.getItem("user")
    );

    if(!user){
        return;
    }

    user.totalAnalysis++;

    user.xp += 10;

    if(user.xp >= 50){

        user.level =
        "Intermediate";

    }

    if(user.xp >= 150){

        user.level =
        "Advanced";

    }

    if(user.xp >= 300){

        user.level =
        "Expert";

    }

    localStorage.setItem(
        "user",
        JSON.stringify(user)
    );

}

// ==============================
// Badges
// ==============================

function awardBadges(){

    const user =
    JSON.parse(
        localStorage.getItem("user")
    );

    if(!user){
        return;
    }

    if(
        user.totalAnalysis >= 1 &&
        !user.badges.includes(
            "First Analysis"
        )
    ){

        user.badges.push(
            "First Analysis"
        );

    }

    if(
        user.totalAnalysis >= 10 &&
        !user.badges.includes(
            "Code Explorer"
        )
    ){

        user.badges.push(
            "Code Explorer"
        );

    }

    if(
        user.totalAnalysis >= 25 &&
        !user.badges.includes(
            "Bug Hunter"
        )
    ){

        user.badges.push(
            "Bug Hunter"
        );

    }

    localStorage.setItem(
        "user",
        JSON.stringify(user)
    );

}

// ==============================
// Show Badges
// ==============================

function showBadges(){

    const user =
    JSON.parse(
        localStorage.getItem("user")
    );

    const badgeBox =
    document.getElementById(
        "badgeList"
    );

    if(
        !user ||
        !badgeBox
    ){
        return;
    }

    if(
        user.badges.length === 0
    ){

        badgeBox.innerText =
        "هنوز مدالی دریافت نشده است.";

        return;
    }

    badgeBox.innerHTML =
    user.badges.join(
        "<br>"
    );

}

// ==============================
// Analysis History
// ==============================

function saveHistory(
    language,
    error
){

    const history =
    JSON.parse(
        localStorage.getItem(
            "history"
        )
    ) || [];

    history.push({

        language:language,

        error:error,

        date:new Date()
        .toLocaleString()

    });

    localStorage.setItem(
        "history",
        JSON.stringify(history)
    );

}

// ==============================
// Show History
// ==============================

function showHistory(){

    const history =
    JSON.parse(
        localStorage.getItem(
            "history"
        )
    ) || [];

    const historyBox =
    document.getElementById(
        "historyBox"
    );

    if(!historyBox){
        return;
    }

    if(history.length === 0){

        historyBox.innerHTML =
        "هنوز تحلیلی انجام نشده است.";

        return;
    }

    let html = "";

    history
    .slice(-5)
    .reverse()
    .forEach(item=>{

        html += `
        <p>
        ${item.language}
        |
        ${item.error}
        </p>
        `;

    });

    historyBox.innerHTML =
    html;

}

// ==============================
// Suggested Exercises
// ==============================

function generateExercises(error){

    const box =
    document.getElementById(
        "exerciseBox"
    );

    if(!box){
        return;
    }

    let exercises = [];

    switch(error){

        case "Type Mismatch":

            exercises = [

                "سه متغیر int تعریف کن.",

                "سه متغیر string تعریف کن.",

                "تفاوت آن ها را مقایسه کن."

            ];

            break;

        case "Missing Semicolon":

            exercises = [

                "یک برنامه ده خطی بنویس.",

                "تمام ; ها را بررسی کن.",

                "خطاها را اصلاح کن."

            ];

            break;

        case "Missing Closing Tag":

            exercises = [

                "یک صفحه HTML بساز.",

                "تمام تگ ها را ببند.",

                "DOM را بررسی کن."

            ];

            break;

        case "Missing Curly Brace":

            exercises = [

                "یک فایل CSS بنویس.",

                "براکت ها را کامل کن.",

                "سه Selector اضافه کن."

            ];

            break;

        default:

            exercises = [

                "یک پروژه کوچک بساز.",

                "کدت را بهینه کن.",

                "یک قابلیت جدید اضافه کن."

            ];

    }

    box.innerHTML = "";

    exercises.forEach(
        (exercise,index)=>{

        const item =
        document.createElement(
            "div"
        );

        item.className =
        "exercise-item";

        item.innerHTML = `
        <p>${exercise}</p>

        <button
        class="exercise-button"
        onclick="completeExercise(${index})">

        انجام شد

        </button>
        `;

        box.appendChild(item);

    });

}

// ==============================
// Complete Exercise
// ==============================

function completeExercise(index){

    const buttons =
    document.querySelectorAll(
        ".exercise-button"
    );

    const button =
    buttons[index];

    if(
        button.classList.contains(
            "done"
        )
    ){
        return;
    }

    button.classList.add(
        "done"
    );

    button.innerText =
    "✅ انجام شد";

    const user =
    JSON.parse(
        localStorage.getItem(
            "user"
        )
    );

    if(!user){
        return;
    }

    user.completedExercises++;

    user.xp += 5;

    localStorage.setItem(
        "user",
        JSON.stringify(user)
    );

    updateDashboard();

}

// ==============================
// Analyzer
// ==============================

function analyzeCode(){

    const textarea =
    document.querySelector(
        "textarea"
    );

    const language =
    document.getElementById(
        "languageSelect"
    );

    if(
        !textarea ||
        !language
    ){
        return;
    }

    const code =
    textarea.value;

    const selected =
    language.value;

    let errorTitle =
    "No Critical Error";

    let errorDescription =
    "خطای بحرانی شناسایی نشد.";

    if(
        selected === "cpp" &&
        code.includes("int") &&
        code.includes('"')
    ){

        errorTitle =
        "Type Mismatch";

        errorDescription =
        "نوع داده متغیر با مقدار سازگار نیست.";

    }

    else if(
        selected === "cpp" &&
        code.includes("cout") &&
        !code.includes(";")
    ){

        errorTitle =
        "Missing Semicolon";

        errorDescription =
        "سمی کالن فراموش شده است.";

    }

    else if(
        selected === "html" &&
        code.includes("<div>") &&
        !code.includes("</div>")
    ){

        errorTitle =
        "Missing Closing Tag";

        errorDescription =
        "تگ div بسته نشده است.";

    }

    else if(
        selected === "css" &&
        code.includes("{") &&
        !code.includes("}")
    ){

        errorTitle =
        "Missing Curly Brace";

        errorDescription =
        "براکت بسته وجود ندارد.";

    }

    else if(
        code.trim() === ""
    ){

        errorTitle =
        "Empty Code";

        errorDescription =
        "هیچ کدی وارد نشده است.";

    }

    localStorage.setItem(
        "lastError",
        errorTitle
    );

    localStorage.setItem(
        "lastDescription",
        errorDescription
    );

    saveHistory(
        selected,
        errorTitle
    );

    updateUserXP();

    awardBadges();

    loadResult();

    generateExercises(
        errorTitle
    );

    updateDashboard();

    showPage("result");

}

// ==============================
// Result
// ==============================

function loadResult(){

    const error =
    localStorage.getItem(
        "lastError"
    ) ||
    "No Critical Error";

    const description =
    localStorage.getItem(
        "lastDescription"
    ) ||
    "توضیحی موجود نیست.";

    const box =
    document.querySelector(
        ".result-box"
    );

    if(!box){
        return;
    }

    box.innerHTML = `
        <h3>خطا</h3>
        <p>${error}</p>

        <br>

        <h3>توضیح</h3>
        <p>${description}</p>
    `;

}

// ==============================
// Logout
// ==============================

function logoutUser(){

    localStorage.removeItem(
        "loggedIn"
    );

    showPage(
        "home"
    );

}

// ==============================
// Enter Support
// ==============================

document.addEventListener(
"keydown",
function(event){

    if(
        event.key !== "Enter"
    ){
        return;
    }

    const register =
    document.getElementById(
        "register"
    );

    const login =
    document.getElementById(
        "login"
    );

    if(
        register &&
        register.classList.contains(
            "active"
        )
    ){

        registerUser();

    }

    if(
        login &&
        login.classList.contains(
            "active"
        )
    ){

        loginUser();

    }

});

// ==============================
// On Load
// ==============================

document.addEventListener(
"DOMContentLoaded",
function(){

    updateDashboard();

    loadResult();

});