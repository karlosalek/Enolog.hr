const loginData = JSON.parse(localStorage.getItem("loginData"));

function isLoggedIn(){
    if(!loginData || !loginData.email){
        alert("Potrebna je prijava prije stavljanja u košaricu");
        return false;
    }
    return true;
}

function logout(){
    loginData.email = null;
    localStorage.removeItem("loginData");
    emptyCart();
    setTimeout(() => {
          window.location.href = "index.html";
        }, 500);
}

if(!loginData){
    document.querySelector(".header-right-section").innerHTML= `
        <a class="login" href="login-page.html">Prijava</a>
        <img class="profile-logo" src="Images/profile-icon.png">
    `;
}
else {
    document.querySelector(".header-right-section").innerHTML= `
        <p class="login">Dobrodošli, ${loginData.name}</p>
        <button onclick="logout();">ODJAVA</button>
        <a href="cart.html"><img src="Images/shopping-cart.png" class = profile-logo alt="shopping-cart"></a>
    `;
}



