window.onload = () => {
    ScrollReveal().reveal('.site', {delay: 250});
}

// CLAUDE CODE USED TO SAVE COLOR SCHEME PREFERENCE TO LOCAL STORAGE
const lightModeButton = document.getElementById('light-mode-button');
const rootStyle = document.documentElement.style;
const savedScheme = localStorage.getItem('colorScheme');

if (savedScheme)
{
    rootStyle.colorScheme = savedScheme;
    lightModeButton.setAttribute('aria-pressed', savedScheme === 'light');
}
else
{
    lightModeButton.setAttribute('aria-pressed', !window.matchMedia('(prefers-color-scheme: dark)').matches);
}

lightModeButton.addEventListener('click', () => {
    let currentScheme = rootStyle.colorScheme;
    if (!currentScheme)
        currentScheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';

    const newScheme = currentScheme === 'dark' ? 'light' : 'dark';
    rootStyle.colorScheme = newScheme;
    lightModeButton.setAttribute('aria-pressed', newScheme === 'light');
    localStorage.setItem('colorScheme', newScheme);
});