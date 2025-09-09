import { getAuth, onAuthStateChanged, query, collection, db, where, onSnapshot, and, or, deleteDoc, doc, deleteUser } from "./config.js";

// FOR LONGER SCREEN
let msg = document.querySelector(".message");
let post = document.querySelector(".posts");
let dash = document.querySelector(".dashboard");

// FOR SHORTER SCREEN
let msg2 = document.querySelector(".message2");
let post2 = document.querySelector(".posts2");
let dash2 = document.querySelector(".dashboard2");

let myFriends = document.querySelector(".my-friends");
let heading = document.querySelector("h1");

msg.addEventListener("click", () => {
    window.location.href = "./chat.html";
});

post.addEventListener("click", () => {
    window.location.href = "./posts.html";
});

dash.addEventListener("click", () => {
    window.location.href = "./dashboard.html";
});

msg2.addEventListener("click", () => {
    window.location.href = "./chat.html";
});

post2.addEventListener("click", () => {
    window.location.href = "./posts.html";
});

dash2.addEventListener("click", () => {
    window.location.href = "./dashboard.html";
});

let items2 = document.querySelector(".items2");
let menuBar = document.querySelector(".menu-bar");

menuBar.addEventListener("click", () => {
  items2.classList.toggle("d-block");
});

const auth = getAuth();
onAuthStateChanged(auth, (user) => {
    if (user) {
        heading.innerHTML = `<span class="spn-friends" style = "color: red;">${user?.displayName}, </span><span>Your Friends ..</span>`

        const q = query(collection(db, "friends"), and(where("status", "==", "accepted"), or(where("to", "==", user.uid), where("from", "==", user.uid))));

        onSnapshot(q, (snapshot) => {
            myFriends.innerHTML = "";
            snapshot.forEach((docc) => {

                console.log(docc)
                let userDiv = document.createElement("div");
                userDiv.className = "user-card";
                userDiv.innerText = docc?.data().from === user?.uid ? docc?.data().toName : docc?.data().fromName;
                let removeBtn = document.createElement("button");
                removeBtn.className = "remove-btn";
                removeBtn.innerText = "Remove";

                removeBtn.addEventListener("click", async () => {

                    if(confirm(`Are you sure to remove ${docc?.data().from === user?.uid ? docc?.data().toName : docc?.data().fromName} as a friend?`))

                    try {
                        await deleteDoc(doc(db, "friends", docc.id));

                            alert("Friend Removed Successfully!!");
                    }
                    catch (error) {
                        console.log(error);
                    }
                });

                userDiv.appendChild(removeBtn);
                myFriends.appendChild(userDiv);
            });

            if (myFriends.innerHTML === "") {
                myFriends.innerHTML = `<h2 class="friends-show">No Friends To Show</h2>`;
            }

        });
    }
    else {
        window.location.href = "./index.html";
    }
});

gsap.from(".my-friends", {
   scale: 0.5,
   opacity: 0,
   duration: 0.5
});

gsap.from("h1", {
   y: -500,
   duration: 0.5
});