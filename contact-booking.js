(() => {
'use strict';
const form = document.getElementById('booking-form');
if (!form) return;
const field = name => document.getElementById('booking-' + name);
const preview = field('preview'), error = field('error'), link = field('whatsapp');
const digits = value => value.replace(/[٠-٩۰-۹]/g, char => String('٠١٢٣٤٥٦٧٨٩'.includes(char) ? '٠١٢٣٤٥٦٧٨٩'.indexOf(char) : '۰۱۲۳۴۵۶۷۸۹'.indexOf(char)));
const dateParts = new Intl.DateTimeFormat('en-CA', {timeZone:'Africa/Cairo',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
const part = type => dateParts.find(p => p.type === type).value;
const today = part('year') + '-' + part('month') + '-' + part('day');
field('date').min = today;
function clearPreview() {
 preview.hidden = true; link.removeAttribute('href'); field('message').value = ''; error.textContent = '';
}
function prepare(event) {
 event.preventDefault();
 clearPreview();
 const phone = field('phone');
 const normalized = digits(phone.value).replace(/[\s()\-]/g, '');
 phone.setCustomValidity(/^\+?[0-9]{8,15}$/.test(normalized) ? '' : 'اكتبي رقم هاتف صحيحًا من 8 إلى 15 رقمًا.');
 const name = field('name'); name.setCustomValidity(name.value.trim() ? '' : 'اكتبي الاسم الكامل.');
 const date = field('date');
 date.setCustomValidity('');
 if (date.value) {
  const day = new Date(date.value + 'T12:00:00Z').getUTCDay();
  if (date.value < today) date.setCustomValidity('اختاري اليوم أو تاريخًا لاحقًا.');
  else if (day === 2 || day === 5) date.setCustomValidity('المركز مغلق يومي الثلاثاء والجمعة. اختاري يومًا آخر.');
 }
 if (!form.reportValidity()) { error.textContent = 'راجعي البيانات المطلوبة واليوم المفضل.'; return; }
 const lines = ['مرحباً، أرغب في حجز موعد / الاستفسار بمركز إنجاب الطبي.',
 'الاسم: ' + name.value.trim(), 'رقم التواصل: ' + normalized,
 'الخدمة: ' + field('service').value];
 if (date.value) lines.push('اليوم المفضل: ' + date.value);
 if (field('time').value.trim()) lines.push('الوقت المفضل: ' + field('time').value.trim());
 if (field('notes').value.trim()) lines.push('ملاحظات: ' + field('notes').value.trim());
 lines.push('يرجى تأكيد الموعد المتاح. شكراً.');
 const message = lines.join('\n');
 field('message').value = message;
 link.href = 'https://wa.me/201070868615?text=' + encodeURIComponent(message);
 preview.hidden = false;
 preview.scrollIntoView({behavior:'smooth',block:'nearest'});
}
form.addEventListener('submit', prepare);
document.getElementById('prepare-booking').addEventListener('click', prepare);
form.addEventListener('input', event => { if (event.target.setCustomValidity) event.target.setCustomValidity(''); clearPreview(); });
form.addEventListener('change', clearPreview);
form.addEventListener('reset', clearPreview);
form.querySelector('fieldset').disabled = false;
})();