// تسجيل الـ service worker عشان التطبيق يشتغل من غير نت
if ('serviceWorker' in navigator) {
  window.addEventListener('load', function () {
    navigator.serviceWorker.register('sw.js').catch(function () {});
  });
}
