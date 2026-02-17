const otpCreate = document.getElementById("otpCreate");
const otpHtml = document.getElementById("otpHtml");

const btnCreate = document.getElementById("btnCreate");
const btnHtml = document.getElementById("btnHtml");

function randomDigit() {
    return Math.floor(Math.random() * 10); // от 0 до 10
}

//  Первый способ createElement + appendChild
function generateOtpWithCreateElement(container) {
    container.innerHTML = "";

    for (let i = 0; i < 4; i++) {
        const digitBox = document.createElement("div");
        digitBox.className = "digit";
        digitBox.textContent = randomDigit();

        container.appendChild(digitBox);
    }
}

// Второй способ HTML-строкой
function generateOtpWithHtmlString(container) {
    let html = "";

    for (let i = 0; i < 4; i++) {
        html += `<div class="digit">${randomDigit()}</div>`;
    }

    container.innerHTML = html;
}

btnCreate.addEventListener("click", () => {
    generateOtpWithCreateElement(otpCreate);
});

btnHtml.addEventListener("click", () => {
    generateOtpWithHtmlString(otpHtml);
});

// Генерируем при обновлении или загрузке сайта
generateOtpWithCreateElement(otpCreate);
generateOtpWithHtmlString(otpHtml);
