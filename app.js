// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDmCbF-QE2Nqb5uSRA1IK7-z0UxXSERAFY",
  authDomain: "myfirstauthproject-75c9a.firebaseapp.com",
  projectId: "myfirstauthproject-75c9a",
  storageBucket: "myfirstauthproject-75c9a.firebasestorage.app",
  messagingSenderId: "993336438788",
  appId: "1:993336438788:web:a36ed2198eb33043f80551",
  measurementId: "G-XQ1RGSZXT5"
};
 firebase.initializeApp(firebaseConfig);
 const auth = firebase.auth();

 function signup() {
  document.getElementById("loginForm").classList.remove("active");
  document.getElementById("signupForm").classList.add("active");

  const email = document.getElementById("signup-email").value;
  const password = document.getElementById("signup-password").value;
  auth.createUserWithEmailAndPassword(email, password)
    .then((cred) => {
      document.getElementById("status").innerText = "Signup successful: " + cred.user.email;
    })
    .catch((err) => {
      document.getElementById("status").innerText = "Error: " + err.message;
    });
}

function signin() {
  document.getElementById("signupForm").classList.remove("active");
  document.getElementById("loginForm").classList.add("active");

  const email = document.getElementById("login-email").value;
  const password = document.getElementById("login-password").value;
  auth.signInWithEmailAndPassword(email, password)
    .then((cred) => {
      document.getElementById("status").innerText = "Login successful: " + cred.user.email;
    })
    .catch((err) => {
      document.getElementById("status").innerText = "Error: " + err.message;
    });
}

function logout() {
  auth.signOut().then(() => {
    document.getElementById("status").innerText = "Logged out";
  });
}
auth.onAuthStateChanged((user) => {
  if (user) {
    console.log("Logged in as:", user.email);
  } else {
    console.log("No user logged in");
  }
});