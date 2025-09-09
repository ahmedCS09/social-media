import {getAuth, createUserWithEmailAndPassword, signInWithPopup, GoogleAuthProvider, FacebookAuthProvider, updateProfile, getDoc, setDoc, doc, db} from "./config.js";

// submit
const submit = document.querySelector(".create");
submit.addEventListener("click", (e) => {
   e.preventDefault();
  
   // inputs
const username = document.querySelector(".name").value;
const password = document.querySelector(".password").value; 
const email = document.querySelector(".email").value

// Signed up 
const auth = getAuth();
  createUserWithEmailAndPassword(auth, email, password)
  .then((userCredential) => {
    const user = userCredential.user;
    return updateProfile(user, {displayName: username}) // Update profile
    .then(() => {
      return saveUser(user); // Save user to Firestore
    });
  })
  .then(() => {
    // Redirect only after both promises resolve
    alert("creating account...");
    window.location.href = "./dashboard.html";
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    alert(errorMessage);
    // ..
  }); 
});

let saveUser = async(user) => {
const userRef = doc(db, "users", user.uid);
   const docRef = await getDoc(userRef);

    await setDoc(userRef, {
   uid: user?.uid,
   displayName: user?.displayName 
    })
   
}

// GOOGLE LOGIN

const google = document.querySelector(".google");

google.addEventListener("click", async(e) => {
  e.preventDefault();

const auth = getAuth();
const provider = new GoogleAuthProvider();

   signInWithPopup(auth, provider)
  .then(async(result) => {
    // This gives you a Google Access Token. You can use it to access the Google API.
    const credential = GoogleAuthProvider.credentialFromResult(result);
    const token = credential.accessToken;
    // The signed-in user info.
    const user = result.user;

    await saveUser(user);
    // IdP data available using getAdditionalUserInfo(result)
    // ...
    alert("logging in account...");
    window.location.href = "./dashboard.html";

  }).catch((error) => {
    // Handle Errors here.
    const errorCode = error.code;
    const errorMessage = error.message;
    // The email of the user's account used.
    const email = error.customData.email;
    // The AuthCredential type that was used.
    const credential = GoogleAuthProvider.credentialFromError(error);
    // ...
  });
});

// FACEBOOK LOGIN

const fb = document.querySelector(".facebook");

fb.addEventListener("click", (e) => {
   const auth = getAuth();
   const provider = new FacebookAuthProvider();

   signInWithPopup(auth, provider)
  .then(async(result) => {
    // The signed-in user info.
    const user = result.user;

    // This gives you a Facebook Access Token. You can use it to access the Facebook API.
    const credential = FacebookAuthProvider.credentialFromResult(result);
    const accessToken = credential.accessToken;

    await saveUser(user)

    // IdP data available using getAdditionalUserInfo(result)
    // ...
    alert("logging in account...");
    window.location.href = "./dashboard.html";
  })
  .catch((error) => {
    // Handle Errors here.
    const errorCode = error.code;
    const errorMessage = error.message;
    // The email of the user's account used.
    const email = error.customData.email;
    // The AuthCredential type that was used.
    const credential = FacebookAuthProvider.credentialFromError(error);

    // ...
  });
});

gsap.from(".parentMost", {
   scale: 0.5,
   opacity: 0,
   duration: 0.5
});