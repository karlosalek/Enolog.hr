let isDroppedDown = false;

function displayDropdownMenu(){

    const loginData = JSON.parse(localStorage.getItem("loginData"));

    isDroppedDown = !isDroppedDown;
    if(isDroppedDown){
        document.querySelector('.content').innerHTML = `
            <a href="about-us.html"><button>O nama</button></a>
            <a href="sorts.html"><button>Sorte</button></a>
            <a href="shop.html"><button >Shop</button></a>
            <a href="kontakt.html"><button>Kontakt</button></a>
        `
        if(loginData){
            document.querySelector('.content').innerHTML += `
                <a href="cart.html"><button>Košarica</button></a>
                <p class="login">Dobrodošli, ${loginData.name}</p>
                <button onclick="logout();">ODJAVA</button>
            `
        }
        else{
            document.querySelector('.content').innerHTML += `
                <a href="login-page.html"><button>Prijava</button></a>
            `
        }

    }
    else document.querySelector('.content').innerHTML = "";
}

