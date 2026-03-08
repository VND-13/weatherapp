let card = document.querySelector('.card')
let form = document.querySelector('form')
let temperature = document.querySelector('.temperature')
let cityName = document.querySelector('.cityName')
let img = document.querySelector('.img')
let spinner = document.querySelector('.spinner')
let errorMsg = document.querySelector('.error-msg')

form.addEventListener('submit', (e) => {
    e.preventDefault()

    const query = form[0].value.trim()
    if (!query) return

    spinner.classList.add('active')
    card.classList.remove('loaded')
    errorMsg.classList.remove('show')
    cityName.textContent = ''
    temperature.textContent = ''
    img.src = ''

    const url = `https://weatherapi-com.p.rapidapi.com/current.json?q=${query}`
    const options = {
        method: 'GET',
        headers: {
            'x-rapidapi-key': '1fe401fcfcmsh422452f41efedacp198897jsna70e8480f6a8',
            'x-rapidapi-host': 'weatherapi-com.p.rapidapi.com'
        }
    }

    fetch(url, options)
        .then(res => res.json())
        .then(data => {
            spinner.classList.remove('active')

            if (data.error) {
                errorMsg.textContent = 'City not found. Try again.'
                errorMsg.classList.add('show')
                return
            }

            cityName.textContent = data.location.name
            temperature.textContent = data.current.temp_c + '°C  ·  ' + data.current.condition.text
            img.src = 'https:' + data.current.condition.icon
            card.classList.add('loaded')
        })
        .catch(() => {
            spinner.classList.remove('active')
            errorMsg.textContent = 'Something went wrong. Check your connection.'
            errorMsg.classList.add('show')
        })
})


if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js");
}

let installBtn = document.getElementById("installBtn");
let deferredPrompt;

installBtn.style.display = "none";

window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredPrompt = e;
  installBtn.style.display = "block";
});

installBtn.addEventListener("click", async () => {
  if (!deferredPrompt) return;

  deferredPrompt.prompt();

  const { outcome } = await deferredPrompt.userChoice;

  if (outcome === "accepted") {
    console.log("App installed");
  }

  deferredPrompt = null;
  installBtn.style.display = "none";
});