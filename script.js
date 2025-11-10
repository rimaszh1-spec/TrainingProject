// ننتظر تحميل الصفحة بالكامل
document.addEventListener("DOMContentLoaded", function() {
    const form = document.querySelector("form");
  
    form.addEventListener("submit", function(event) {
      event.preventDefault(); // منع الإرسال الافتراضي
  
      // الحصول على القيم
      const name = document.getElementById("name").value.trim();
      const department = document.getElementById("department").value.trim();
      const needs = document.getElementById("needs").value.trim();
      const date = document.getElementById("date").value.trim();
  
      // التحقق من الحقول
      if (!name || !department || !needs || !date) {
        alert("يرجى تعبئة جميع الحقول قبل الإرسال!");
        return;
      }
  
      // رسالة نجاح
      alert("تم إرسال النموذج بنجاح 🎉");
  
      // إعادة تعيين النموذج بعد الإرسال
      form.reset();
    });
  });
  