const productsList = [
    {
        image : 'Images/krauthhaker-zelenac.png',
        brand : 'Krauthaker',
        wineName : 'Zelenac',
        abvAndVol : '0.75 L • 13.5 % VOL.',
        price : 1299,
        quantity: 0
    },{
        image : 'Images/kraljevina-DJ8IE14a-removebg-preview.png',
        brand : 'Gregorić',
        wineName : 'Kraljevina Dišeča',
        abvAndVol : '0.75 L • 13.5 % VOL.',
        price : 800,
        quantity: 0
    },{
        image: 'Images/Graševina-Mitrovac.png',
        brand: 'Krauthaker',
        wineName: 'Graševina Mitrovac',
        abvAndVol: '0.75 L • 13.5 % VOL.',
        price: 1400,
        quantity: 0
    },
    {
        image: 'Images/Korlat-Cabernet-Sauvignon-2022-WEB.png',
        brand: 'Korlat',
        wineName: 'Cabernet Sauvignon 2022',
        abvAndVol: '0.75 L • 14.0 % VOL.',
        price: 1690,
        quantity: 0
    },
    {
        image: 'Images/Korlat-Syrah-2022-WEB.png',
        brand: 'Korlat',
        wineName: 'Syrah 2022',
        abvAndVol: '0.75 L • 14.0 % VOL.',
        price: 1690,
        quantity: 0
    },
    {
        image: 'Images/Korlat-Merlot-2022-WEB.png',
        brand: 'Korlat',
        wineName: 'Merlot 2022',
        abvAndVol: '0.75 L • 14.5 % VOL.',
        price: 1690,
        quantity: 0
    },
    {
        image: 'Images/krauthaker-rose-cuvee.png',
        brand: 'Krauthaker',
        wineName: 'Rose Cuvee 2024',
        abvAndVol: '0.75 L • 12.5 % VOL.',
        price: 1059,
        quantity: 0
    },
    {
        image: 'Images/gregoric-rose.png',
        brand: 'Gregorić',
        wineName: 'La Pjen Rose',
        abvAndVol: '0.75 L • 13.0 % VOL.',
        price: 1500,
        quantity: 0
    },
    {
        image: 'Images/gregoric-pjen.png',
        brand: 'Gregorić',
        wineName: 'La Pjen Classic',
        abvAndVol: '0.75 L • 13.0 % VOL.',
        price: 1500,
        quantity: 0
    },
    {
        image: 'Images/krauthaker-julija.png',
        brand: 'Krauthaker',
        wineName: 'Julija',
        abvAndVol: '0.75 L • 11.5 % VOL.',
        price: 1069,
        quantity: 0
    },
    {
        image: 'Images/Korlat-Merlot-Boutique-2022-WEB.png',
        brand: 'Korlat',
        wineName: 'Merlot Boutique 2021',
        abvAndVol: '0.75 L • 13.0 % VOL.',
        price: 1690,
        quantity: 0
    },
    {
        image: 'Images/krauthkaher-ipbb.png',
        brand: 'Krauthaker',
        wineName: 'IPBB 2019',
        abvAndVol: '0.5 L • 12.7 % VOL.',
        price: 3499,
        quantity: 0
    },
    {
        image: 'Images/grasevina-stara-berba-2019.png',
        brand: 'Krauthaker',
        wineName: 'Graševina Kasna Berba 2023',
        abvAndVol: '0.75 L • 14.5 % VOL.',
        price: 1649,
        quantity: 0
    }
];
function emptyCart(){
    localStorage.setItem('productsList', JSON.stringify(productsList));
}


function incrementQuantity(wineName){
    const tempProductsList = JSON.parse(localStorage.getItem('productsList'));
    tempProductsList.forEach((product) => {
        if(product.wineName === wineName){
            product.quantity += 1;
        }
    });
    console.log(tempProductsList);
    localStorage.setItem('productsList', JSON.stringify(tempProductsList));
    alert("Proizvod je dodan u košaricu !");
}

function updateQuantity(wineName, quantity){
    const tempProductsList = JSON.parse(localStorage.getItem('productsList'));
    tempProductsList.forEach((product) => {
        if(product.wineName === wineName){
            product.quantity = parseInt(quantity);
        }
    });
    console.log(tempProductsList);
    localStorage.setItem('productsList', JSON.stringify(tempProductsList));
    location.reload();
}

let currentProductsList = JSON.parse(localStorage.getItem('productsList'));
let addedProductsHTML = '';

const pricingDetails = {
    totalBottles: 0,
    totalNumberOfCartons: 0,
    deliveryPrice: 500,
    totalCost: 0
}

currentProductsList.forEach((product) => {
    if(product.quantity > 0){
        addedProductsHTML +=
            `<div class="cart-item-card">
                <img src="${product.image}">
                <div class="wine-description">
                    <h3>${product.brand}</h3>
                    <p class="wine-name">${product.wineName}</p>
                    <p class="wine-price">CIJENA: ${(product.price / 100).toFixed(2)} € </p>
                </div>
                <div class="quantity">
                        <p>Količina</p>
                        <input type="number" class="quantity-box" value="${product.quantity}" min="0" onchange="
                            updateQuantity('${product.wineName}', this.value);
                        ">
                    </div>
            </div>`;
        pricingDetails.totalBottles += product.quantity;
        if(pricingDetails.totalBottles >= 10) pricingDetails.deliveryPrice = 0;
        pricingDetails.totalCost += (product.price * product.quantity);
    }
})

if(!addedProductsHTML){
    addedProductsHTML = '<p class="empty-cart">Košarica je prazna.</p>';
    pricingDetails.deliveryPrice = 0;
} 



document.querySelector('.js-cart-items').innerHTML = addedProductsHTML;
pricingDetails.totalNumberOfCartons = Math.ceil(pricingDetails.totalBottles / 6);
document.querySelector('.cart-details').innerHTML = `
    <h2>Detalji košarice</h2>
    <p>Ukupno butelja: ${pricingDetails.totalBottles}</p>
    <p>Broj kartona: ${pricingDetails.totalNumberOfCartons}</p>
    <p>Cijena dostave: ${(pricingDetails.deliveryPrice / 100).toFixed(2)} €</p>
    <p class="total-price">Ukupna cijena: ${(pricingDetails.totalCost / 100  + pricingDetails.deliveryPrice / 100 + pricingDetails.totalNumberOfCartons).toFixed(2)} €</p>
    <table class="cart-table">
        <tr>
            <th>Artikl</th>
            <th>Cijena</th>
        </tr>
        <tr>
            <td>Karton</td>
            <td>1.00 €</td>
        </tr>
    </table>
    `;

