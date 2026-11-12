const $ = document;
const forms = $.querySelectorAll(".form__card");

// پیدا کردن فرم فعلی از روی آدرس
const initialId = window.location.hash.slice(1);

let currentForm =
    $.getElementById(initialId) ||
    $.getElementById("login-form");

// شماره‌ی مرحله‌ی فعلی در تاریخچه
let currentIndex = 0;

// ثبت وضعیت اولیه‌ی صفحه در تاریخچه
history.replaceState(
    { formId: currentForm.id, index: currentIndex },
    "",
    `#${currentForm.id}`
);

// مخفی کردن فرم‌های دیگر
forms.forEach(form => {
    form.hidden = form !== currentForm;
});


// نمایش فرم جدید
function changeForm(newForm, direction) {

    if (newForm === currentForm) return;

    const oldForm = currentForm;

    // انتخاب کلاس خروج بر اساس جهت حرکت
    const exitClass = direction > 0
        ? "flip-out-next"
        : "flip-out-prev";

    // انتخاب کلاس ورود بر اساس جهت حرکت
    const enterClass = direction > 0
        ? "flip-in-next"
        : "flip-in-prev";

    oldForm.classList.add(exitClass);

    // منتظر پایان انیمیشن خروج می‌مانیم
    oldForm.addEventListener("animationend", function handleExit() {

        oldForm.removeEventListener("animationend", handleExit);

        oldForm.hidden = true;
        oldForm.classList.remove(exitClass);

        newForm.hidden = false;
        newForm.classList.add(enterClass);

        currentForm = newForm;

        // پاک کردن کلاس ورود پس از پایان انیمیشن
        newForm.addEventListener("animationend", function handleEnter() {
            newForm.classList.remove(enterClass);
            newForm.removeEventListener("animationend", handleEnter);
        });

    });
}


function navigateToForm(formId) {

    const newForm = $.getElementById(formId);

    if (!newForm || newForm === currentForm) return;

    currentIndex++;

    history.pushState(
        { formId, index: currentIndex },
        "",
        `#${formId}`
    );

    changeForm(newForm, 1);
}


// مدیریت کلیک روی لینک‌های فرم‌ها
document.querySelectorAll("[data-form]").forEach(link => {

    link.addEventListener("click", event => {

        event.preventDefault();

        navigateToForm(link.dataset.form);

    });

});


// مدیریت Back و Forward مرورگر
window.addEventListener("popstate", event => {

    const state = event.state;

    if (!state) return;

    const newForm = $.getElementById(state.formId);

    if (!newForm) return;

    const direction = state.index < currentIndex ? -1 : 1;

    currentIndex = state.index;

    changeForm(newForm, direction);
});


$.querySelectorAll("form[data-next-form]").forEach(form => {

    form.addEventListener("submit", event => {

        event.preventDefault();

        const nextFormId = form.dataset.nextForm;

        navigateToForm(nextFormId);

    });

});