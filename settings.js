// settings.js

// تحميل الإعدادات عند فتح الصفحة
document.addEventListener("DOMContentLoaded", () => {
  const isDarkMode = localStorage.getItem("darkMode") === "true";
  const language = localStorage.getItem("language") || "ar";

  // تطبيق الوضع الليلي أو العادي
  applyDarkMode(isDarkMode);

  // تطبيق اللغة
  applyLanguage(language);

  // تحديث الإعدادات في الصفحة
  document.getElementById("modeIcon").className = isDarkMode ? "fas fa-sun" : "fas fa-moon";
  document.getElementById("language").value = language;
});

// تبديل الوضع الليلي
function toggleMode() {
  const isDarkMode = localStorage.getItem("darkMode") === "true";
  localStorage.setItem("darkMode", !isDarkMode);
  applyDarkMode(!isDarkMode);
}

// تطبيق الوضع الليلي أو العادي
function applyDarkMode(isDark) {
  document.body.style.background = isDark ? "var(--background-dark)" : "var(--background-light)";
  document.querySelector(".container").style.background = isDark ? "var(--container-dark)" : "var(--container-light)";
  document.querySelectorAll(".title, .description, .button").forEach(el => {
      el.style.color = isDark ? "var(--text-dark)" : "var(--text-light)";
  });
}

// تغيير اللغة
function changeLanguage() {
  const language = document.getElementById("language").value;
  localStorage.setItem("language", language);
  applyLanguage(language);
}

// تطبيق اللغة
function applyLanguage(lang) {
  const isEnglish = lang === "en";

  // تغيير النصوص بناءً على اللغة
  document.querySelector(".title").textContent = isEnglish
      ? "Welcome to Sign Language Translator"
      : "مرحبًا بك في مترجم لغة الإشارة";

  document.querySelector(".description").textContent = isEnglish
      ? "This site is designed to help people communicate using sign language. Start learning or translating now!"
      : "هذا الموقع مصمم لمساعدة الأشخاص على التواصل باستخدام لغة الإشارة. ابدأ بالتعلم أو الترجمة الآن!";

  // تغيير النصوص في الأزرار
  document.getElementById("translateButton").textContent = isEnglish
      ? "Start Translation"
      : "ابدأ الترجمة";

  document.getElementById("learnButton").textContent = isEnglish
      ? "Learn Sign Language"
      : "تعلم لغة الإشارة";
}
