const BASE_URL = "https://potterapi-fedeperin.vercel.app/en";

const catalog = document.getElementById("catalog");

const charactersBtn = document.getElementById("charactersBtn");
const housesBtn = document.getElementById("housesBtn");
const booksBtn = document.getElementById("booksBtn");

async function fetchData(endpoint) {
    try {
        catalog.innerHTML = "<h2>Загрузка...</h2>";

        const response = await fetch(`${BASE_URL}/${endpoint}`);

        if (!response.ok) {
            throw new Error("Ошибка загрузки данных");
        }

        const data = await response.json();

        renderCards(data, endpoint);

    } catch (error) {
        catalog.innerHTML = `
            <p class="error">
                Не удалось загрузить данные. Проверьте интернет или URL.
            </p>
        `;
        console.error(error);
    }
}

function renderCards(data, endpoint) {
    catalog.innerHTML = "";

    data.forEach(item => {
        const card = document.createElement("div");
        card.classList.add("card");

        if (endpoint === "characters") {
            card.innerHTML = `
                <h3>${item.fullName || "Без имени"}</h3>
                <p><strong>Никнейм:</strong> ${item.nickname || "Нет"}</p>
                <p><strong>Факультет:</strong> ${item.hogwartsHouse || "Не указан"}</p>
                <p><strong>Актер:</strong> ${item.interpretedBy || "Неизвестно"}</p>
            `;
        }

        if (endpoint === "houses") {
            card.innerHTML = `
                <h3>${item.house}</h3>
                <p><strong>Основатель:</strong> ${item.founder}</p>
                <p><strong>Животное:</strong> ${item.animal}</p>
                <p><strong>Цвета:</strong> ${item.colors}</p>
            `;
        }

        if (endpoint === "books") {
            card.innerHTML = `
                <h3>${item.title}</h3>
                <p><strong>Дата выхода:</strong> ${item.releaseDate}</p>
                <p><strong>Описание:</strong> ${item.description}</p>
            `;
        }

        catalog.append(card);
    });
}

charactersBtn.addEventListener("click", () => {
    fetchData("characters");
});

housesBtn.addEventListener("click", () => {
    fetchData("houses");
});

booksBtn.addEventListener("click", () => {
    fetchData("books");
});