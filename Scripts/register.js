// Import the functions you need from the Firebase SDKs
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore, collection, getDocs, doc, deleteDoc, setDoc , addDoc} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  // You will find your unique API Key in your Firebase Project Settings.
  apiKey: "AIzaSyBt4QyMmQWnsg20Ecjd5VExH86_kE_K-PI",
  authDomain: "orwma-web-project-enologhr.firebaseapp.com",
  projectId: "orwma-web-project-enologhr",
  storageBucket: "orwma-web-project-enologhr.firebasestorage.app",
  messagingSenderId: "614804561169",
  appId: "1:614804561169:web:c2e514dde957e3d54f80b0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Cloud Firestore and get a reference to the service
const db = getFirestore(app);

//Now 'db' is your Firestore database instance.
//You can use it to interact with your Firestore data, for example:


async function loadUsers() {
  const querySnapshot = await getDocs(collection(db, "usersData"));
  querySnapshot.forEach((doc) => {
    console.log(doc.id, doc.data());
  });
}

async function deleteUser(id){
  await deleteDoc(doc(db, "usersData", id));
}

async function registerUser(name,surname,email,isBusinessUser,password){
  const newUser = await addDoc(collection(db, "usersData"), {
    name: name,
    surname: surname,
    email: email,
    isBusinessUser: isBusinessUser,
    password: password
  });
  console.log(newUser.id, newUser);
}

async function findUserByEmail(emailAddress){
  const querySnapshot = await getDocs(collection(db, "usersData"));
  let containsEmailAddress = false;
  querySnapshot.forEach((doc) => {
    if(doc.data().email === emailAddress) containsEmailAddress = true;
  })
  return containsEmailAddress;
}

async function findUserLoginData(emailAddress) {
  const querySnapshot = await getDocs(collection(db, "usersData"));
  let userData = {};
  querySnapshot.forEach((doc) => {
    if(doc.data().email === emailAddress) {
      userData = doc.data();
    }
  })
  return userData;
}

const form = document.getElementById('registerForm');
if(form){
  form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const name = document.getElementById("name").value;
  const surname = document.getElementById("surname").value;
  const email = document.getElementById("email").value;
  const isBusinessUser = document.getElementById("business").checked;
  const password = document.getElementById("password").value;

  let isEmailUsed = await findUserByEmail(email);
  if(isEmailUsed){
    alert("Email is already in use, log in or try another email address");
    return;
  }
  else{

    registerUser(name,surname,email,isBusinessUser,password); 

    alert("Account created successfully !");
    setTimeout(() => {
    window.location.href = "index.html";
  }, 500);
  }
  })
}

const loginForm = document.getElementById('loginForm');
if(loginForm){
  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const userData = await findUserLoginData(email);
      if(!userData.email){
      alert("Account with this email doesn't exist, please try again");
      return;
    }
    else{
      if(userData.password == password){
        userData.password = "hidden";
        localStorage.setItem("loginData",JSON.stringify(userData));
        setTimeout(() => {
          window.location.href = "index.html";
        }, 500);
      }
      else{
        alert("Password is wrong, please try again");
      }
    }
  })
}
