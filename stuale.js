// تحميل الإعدادات عند فتح أي صفحة
window.addEventListener("DOMContentLoaded", () => {
  const isDarkMode = localStorage.getItem("darkMode") === "true";
  const language = localStorage.getItem("language") || "ar";

  // تطبيق الوضع الليلي أو العادي
  applyDarkMode(isDarkMode);

  // تطبيق اللغة
  applyLanguage(language);

  // تحديث الأيقونة وقائمة اللغة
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
  document.body.style.background = isDark ? "linear-gradient(to right, #2c3e50, #34495e)" : "linear-gradient(to right, #b3ecff, #ffcccc)";
  const container = document.querySelector(".container");
  if (container) {
      container.style.background = isDark ? "linear-gradient(to bottom, #34495e, #2c3e50)" : "linear-gradient(to bottom, #ff7e79, #ffb6c1)";
  }
  document.querySelectorAll(".title, .description").forEach(el => {
      el.style.color = isDark ? "#ecf0f1" : "white";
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
  if (lang === "en") {
      // تغيير النصوص إلى الإنجليزية
      document.querySelectorAll("[data-key]").forEach(el => {
          el.textContent = enTexts[el.getAttribute("data-key")];
      });
  } else {
      // تغيير النصوص إلى العربية
      document.querySelectorAll("[data-key]").forEach(el => {
          el.textContent = arTexts[el.getAttribute("data-key")];
      });
  }
}

// النصوص الإنجليزية
const enTexts = {
  "welcome": "Welcome to the Sign Language Translator",
  "startTranslation": "Start Translation",
  "learnSignLanguage": "Learn Sign Language",
  "infoTitle": "Information about Sign Language",
  "infoContent": "Sign language is a communication method that relies on gestures and movements to express words and meanings. It is mainly used by deaf and mute people to communicate with others. Sign language has rules and vocabulary that differ from region to region. It is a rich language that can be learned through courses and educational videos.",
  "courseImage": "Sign Language Course",
  "lettersImage": "Sign Language Letters"
};

// النصوص العربية
const arTexts = {
  "welcome": "مرحبًا بك في مترجم لغة الإشارة",
  "startTranslation": "ابدأ الترجمة",
  "learnSignLanguage": "تعلم لغة الإشارة",
  "infoTitle": "معلومات عن لغة الإشارة",
  "infoContent": "لغة الإشارة هي وسيلة تواصل تعتمد على الإيماءات والحركات للتعبير عن الكلمات والمعاني. تُستخدم بشكل رئيسي من قبل الأشخاص الصم والبكم للتواصل مع الآخرين. تتميز لغة الإشارة بوجود قواعد ومفردات تختلف من منطقة إلى أخرى. وهي لغة غنية بالتعبير ويمكن تعلمها من خلال الكورسات والفيديوهات التعليمية.",
  "courseImage": "كورس لغة الإشارة",
  "lettersImage": "حروف لغة الإشارة"
};
