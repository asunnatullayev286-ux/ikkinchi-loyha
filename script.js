const grid = document.querySelector('.grid')

fetch('https://fakestoreapi.com/products')
    .then(malumot => malumot.json())
    .then(data => {
        let html = ''
        data.forEach(qator => {
            html +=
                `
        <div class="card">
            <div class="img-con">
                <img class="photo" src=${qator.image} alt="">
            </div>
            <p class="card-text">${qator.title}</p>
            <button>Sotib olish</button>
        </div>
        `

            grid.innerHTML = html
        });
    })


let token = '7999517768:AAE7m6nz6rb3Vou2aYkmhFXzHBNTM9Znwvw'
let chatId = 5675276759
let manzil = `https://api.telegram.org/bot${token}/sendMessage`

const form = document.getElementById('form');

form.addEventListener('submit', (e) => {
    e.preventDefault()
    let ism = document.getElementById('Ism').value
    let tel = document.getElementById('Tel').value
    let xabar = document.getElementById('Xabar').value
    let yubor = document.querySelector('.yubor')

    yubor.disable = false
    let xabarnoma = `
    📢Yangi xabar:
    👤Foydalanuvchi ismi:${ism}
    📱Abonent - raqam: ${tel}
    💭Izoh:${xabar}
    `
    fetch(manzil, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            chat_id: chatId,
            text: xabarnoma
        })

    })

        .then(res => {
            alert("Muvaffaqiyatli", res)
            yubor.disable = true
            yubor.innerText = "Yuborilmoqda"
            form.reset()
        })
        .catch(err => {
            alert('Xatolik', err)

        })
})
