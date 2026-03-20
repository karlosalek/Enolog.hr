const productList = [
    {
        image : 'Images/krauthhaker-zelenac.png',
        brand : 'Krauthaker',
        wineName : 'Zelenac',
        abvAndVol : '0.75 L • 13.5 % VOL.',
        price : 1299
    },{
        image : 'Images/kraljevina-DJ8IE14a-removebg-preview.png',
        brand : 'Gregorić',
        wineName : 'Kraljevina Dišeča',
        abvAndVol : '0.75 L • 13.5 % VOL.',
        price : 800
    },{
        image: 'Images/Graševina-Mitrovac.png',
        brand: 'Krauthaker',
        wineName: 'Graševina Mitrovac',
        abvAndVol: '0.75 L • 13.5 % VOL.',
        price: 1400
    },
    {
        image: 'Images/Korlat-Cabernet-Sauvignon-2022-WEB.png',
        brand: 'Korlat',
        wineName: 'Cabernet Sauvignon 2022',
        abvAndVol: '0.75 L • 14.0 % VOL.',
        price: 1690
    },
    {
        image: 'Images/Korlat-Syrah-2022-WEB.png',
        brand: 'Korlat',
        wineName: 'Syrah 2022',
        abvAndVol: '0.75 L • 14.0 % VOL.',
        price: 1690
    },
    {
        image: 'Images/Korlat-Merlot-2022-WEB.png',
        brand: 'Korlat',
        wineName: 'Merlot 2022',
        abvAndVol: '0.75 L • 14.5 % VOL.',
        price: 1690
    },
    {
        image: 'Images/krauthaker-rose-cuvee.png',
        brand: 'Krauthaker',
        wineName: 'Rose Cuvee 2024',
        abvAndVol: '0.75 L • 12.5 % VOL.',
        price: 1059
    },
    {
        image: 'Images/gregoric-rose.png',
        brand: 'Gregorić',
        wineName: 'La Pjen Rose',
        abvAndVol: '0.75 L • 13.0 % VOL.',
        price: 1500
    },
    {
        image: 'Images/gregoric-pjen.png',
        brand: 'Gregorić',
        wineName: 'La Pjen Classic',
        abvAndVol: '0.75 L • 13.0 % VOL.',
        price: 1500
    },
    {
        image: 'Images/krauthaker-julija.png',
        brand: 'Krauthaker',
        wineName: 'Julija',
        abvAndVol: '0.75 L • 11.5 % VOL.',
        price: 1069
    },
    {
        image: 'Images/Korlat-Merlot-Boutique-2022-WEB.png',
        brand: 'Korlat',
        wineName: 'Merlot Boutique 2021',
        abvAndVol: '0.75 L • 13.0 % VOL.',
        price: 1690
    },
    {
        image: 'Images/krauthkaher-ipbb.png',
        brand: 'Krauthaker',
        wineName: 'IPBB 2019',
        abvAndVol: '0.5 L • 12.7 % VOL.',
        price: 3499
    },
    {
        image: 'Images/grasevina-stara-berba-2019.png',
        brand: 'Krauthaker',
        wineName: 'Graševina Kasna Berba 2023',
        abvAndVol: '0.75 L • 14.5 % VOL.',
        price: 1649
    }
];

let productsHTML = '';
    
productList.forEach((product) => {
    productsHTML += `
        <div class="best-sellers-card">
            <img src="${product.image}">
            <div class="wine-description">
                <h3>${product.brand}</h3>
                <p class="wine-name">${product.wineName}</p>
                <p class="wine-abv-vol wine-abv-vol-white">${product.abvAndVol}</p>
                <p class="wine-price">CIJENA: ${(product.price / 100).toFixed(2)} € </p>
                <button class="button button-white" onclick="
                if(isLoggedIn()){
                    incrementQuantity('${product.wineName}');
                }
                ">DODAJ U KOŠARICU</button>
            </div>
        </div>
    `
})

document.querySelector('.js-best-sellers-grid').innerHTML = productsHTML;