// Add ?school=Name&town=Town to the address to preview the design for one school.
const params = new URLSearchParams(location.search);
const school = (params.get('school') || '').slice(0, 60);
const town = (params.get('town') || '').slice(0, 40);

if (school) {
  document.querySelectorAll('[data-school]').forEach((el) => { el.textContent = school; });
  const initials = school.split(/\s+/).map((word) => word[0]).join('').slice(0, 2).toUpperCase();
  document.querySelector('[data-initials]').textContent = initials;
}
if (town) document.querySelectorAll('[data-town]').forEach((el) => { el.textContent = town; });

// Replace with the school's own number, in international format without the plus sign.
const WHATSAPP_NUMBER = '256767024153';

document.getElementById('form').addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(event.target);
  const name = school || 'the school';
  const text = `Hello, I am ${data.get('parent')}. I would like a place at ${name} for my child, age ${data.get('child')}, in ${data.get('cls')}. (Sent from the demo website)`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
});
