const products = [
    { name: 'Портативная колонка', price: 4990, category: 'electronics', img: 'imageselectronics-1.jpg' },
    { name: 'Умные часы', price: 8990, category: 'electronics', img: 'imageselectronics-2.jpg' },
    { name: 'Ноутбук', price: 54990, category: 'electronics', img: 'imageselectronics-3.jpg' },
    { name: 'Наушники', price: 3490, category: 'electronics', img: 'imageselectronics-4.jpg' },
    { name: 'Пауэрбанк', price: 1990, category: 'electronics', img: 'imageselectronics-5.jpg' },
    { name: 'Смартфон', price: 19990, category: 'electronics', img: 'imageselectronics-6.jpg' },
    { name: 'Плед мягкий', price: 1290, category: 'home', img: 'imageshome-1.jpg' },
    { name: 'Разделочная доска', price: 890, category: 'home', img: 'imageshome-2.jpg' },
    { name: 'Керамическая ваза', price: 1590, category: 'home', img: 'imageshome-3.jpg' },
    { name: 'Декоративная подушка', price: 990, category: 'home', img: 'imageshome-4.jpg' },
    { name: 'Керамическая кружка', price: 490, category: 'home', img: 'imageshome-5.jpg' },
    { name: 'Настольная лампа', price: 2190, category: 'home', img: 'imageshome-6.jpg' },
    { name: 'Бейсболка', price: 1190, category: 'clothes', img: 'imagesclothes-1.jpg' },
    { name: 'Чёрная куртка', price: 6990, category: 'clothes', img: 'imagesclothes-2.jpg' },
    { name: 'Белые кроссовки', price: 3990, category: 'clothes', img: 'imagesclothes-3.jpg' },
    { name: 'Серое худи', price: 2890, category: 'clothes', img: 'imagesclothes-4.jpg' },
    { name: 'Синие джинсы', price: 2490, category: 'clothes', img: 'imagesclothes-5.jpg' },
    { name: 'Белая футболка', price: 790, category: 'clothes', img: 'imagesclothes-6.jpg' }
];

const productsContainer = document.getElementById('products');
const filter1 = document.getElementById('filter1');
const filter2 = document.getElementById('filter2');
const filter3 = document.getElementById('filter3');
const searchInput = document.getElementById('search');
const startPrice = document.getElementById('startPrice');
const endPrice = document.getElementById('endPrice');

function getSelectedCategories() {
    const selected = [];
    if (filter1.checked) selected.push('electronics');
    if (filter2.checked) selected.push('clothes');
    if (filter3.checked) selected.push('home');
    return selected;
}

function renderProducts(list) {
    if (list.length === 0) {
        productsContainer.innerHTML = '<p class="empty">Ничего не найдено</p>';
        return;
    }

    productsContainer.innerHTML = list.map(product => `
        <div class="card">
            <img src="${product.img}" alt="${product.name}">
            <h3>${product.name}</h3>
            <div class="card-price">${product.price} ₽</div>
        </div>
    `).join('');
}

function applyFilters() {
    const selected = getSelectedCategories();
    const query = searchInput.value.trim().toLowerCase();
    const min = startPrice.value.trim() === '' ? null : Number(startPrice.value);
    const max = endPrice.value.trim() === '' ? null : Number(endPrice.value);

    const filtered = products.filter(product => {
        const matchesCategory = selected.length === 0 || selected.includes(product.category);
        const matchesSearch = product.name.toLowerCase().includes(query);
        const matchesMin = min === null || Number.isNaN(min) || product.price >= min;
        const matchesMax = max === null || Number.isNaN(max) || product.price <= max;

        return matchesCategory && matchesSearch && matchesMin && matchesMax;
    });

    renderProducts(filtered);
}

filter1.addEventListener('change', applyFilters);
filter2.addEventListener('change', applyFilters);
filter3.addEventListener('change', applyFilters);
searchInput.addEventListener('input', applyFilters);
startPrice.addEventListener('input', applyFilters);
endPrice.addEventListener('input', applyFilters);

applyFilters();