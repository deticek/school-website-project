const greetingButton = document.querySelector('#greeting-button')

greetingButton.addEventListener('click', () => {
  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Dobro jutro' : hour < 18 ? 'Dober dan' : 'Dober večer'
  greetingButton.textContent = `${greeting}!`
})
