// Language switch: German is in the HTML, English is in the data-en attributes.
const button = document.getElementById('lang');
const texts = [...document.querySelectorAll('[data-en]')];
const germanTexts = texts.map((element) => element.innerHTML);

const screenshot = document.querySelector('[data-alt]');
const germanAlt = screenshot.alt;
const germanTitle = document.title;

button.addEventListener('click', () => {
  const toEnglish = document.documentElement.lang === 'de';

  texts.forEach((element, i) => {
    element.innerHTML = toEnglish ? element.dataset.en : germanTexts[i];
  });
  screenshot.alt = toEnglish ? screenshot.dataset.alt : germanAlt;
  document.title = toEnglish
    ? 'Vasileios Vasileris | Software developer / AI engineer'
    : germanTitle;

  document.documentElement.lang = toEnglish ? 'en' : 'de';
  button.textContent = toEnglish ? 'Deutsch' : 'English';
  button.lang = toEnglish ? 'de' : 'en';
});
