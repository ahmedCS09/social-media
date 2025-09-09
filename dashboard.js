import { signOut, getAuth, onAuthStateChanged, getDocs, query, where, and, or, doc, collection, db, addDoc, onSnapshot, updateDoc, deleteDoc, deleteUser } from "./config.js";

// FOR LONGER SCREEN
let msg = document.querySelector(".message");
let post = document.querySelector(".posts");
let frnds = document.querySelector(".friends");

// FOR SHORTER SCREEN
let msg2 = document.querySelector(".message2");
let post2 = document.querySelector(".posts2");
let frnds2 = document.querySelector(".friends2");

let signout = document.querySelector(".signout");
let heading = document.querySelector("h1");
let delBtn = document.querySelector(".del-btn");
let parentOfPopup = document.querySelector(".parentPopup");
let requests = document.querySelector(".f-requests");

// FOR LONGER SCREEN
msg.addEventListener("click", () => {
   window.location.href = "./chat.html";
});

post.addEventListener("click", () => {
   window.location.href = "./posts.html";
});

frnds.addEventListener("click", () => {
   window.location.href = "./friends.html";
});

// FOR SHORTER SCREEN
msg2.addEventListener("click", () => {
   window.location.href = "./chat.html";
});

post2.addEventListener("click", () => {
   window.location.href = "./posts.html";
});

frnds2.addEventListener("click", () => {
   window.location.href = "./friends.html";
});

// SHOW MENU

let items2 = document.querySelector(".items2");
let menuBar = document.querySelector(".menu-bar");

menuBar.addEventListener("click", () => {
  items2.classList.toggle("d-block");
});


let renderUsers = async (docc) => {

   requests.innerHTML = "";

   const q = query(collection(db, "users"));

   const getUsers = await getDocs(q);

      for(const docc of getUsers.docs){

      // not displaying myself
      if (docc?.data()?.uid === auth?.currentUser?.uid) {
         continue;
      }

      const checkExisting = query(collection(db, "friends"), or(and(where("from", "==", auth?.currentUser?.uid), where("to", "==", docc?.data()?.uid)), and(where("to", "==", auth?.currentUser?.uid), where("from", "==", docc?.data()?.uid))));

      const existing = await getDocs(checkExisting);

      if (!existing.empty) {
         const relation = existing.docs[0].data();
         if (relation?.status === "accepted") {
            continue;
         }
         else if (relation?.status === "pending") {
            let userDiv = document.createElement("div");
            userDiv.className = "user-card";
            userDiv.innerHTML += `<span>${docc?.data()?.displayName}</span>`;
            let addBtn = document.createElement("button");
            addBtn.className = "add";
            addBtn.innerText = "Requested";
            addBtn.style.backgroundColor = "grey";
            userDiv.appendChild(addBtn);
            requests.appendChild(userDiv);
            continue;
         }
      }

         let userDiv = document.createElement("div");
         userDiv.className = "user-card";
         userDiv.innerHTML += `<span>${docc?.data()?.displayName}</span>`;
         let addBtn = document.createElement("button");
         addBtn.className = "add";
         addBtn.innerText = "Add Friend";

      addBtn.addEventListener("click", async () => {
         try {
            await addDoc(collection(db, "friends"), {
               from: auth.currentUser.uid,
               to: docc.data()?.uid,
               status: "pending",
               fromName: auth.currentUser.displayName,
               toName: docc?.data()?.displayName
            });
            alert("Request sent to " + docc?.data().displayName);
            addBtn.innerText = "Requested";
            addBtn.style.backgroundColor = "grey";
         }
         catch (error) {
            console.log(error);
         }
      });

      userDiv.appendChild(addBtn);
      requests.appendChild(userDiv);
   };
};

const auth = getAuth();
onAuthStateChanged(auth, async (user) => {
   if(user)
   {
   heading.innerHTML = `<span>Suggestions For You, </span><span class="heading-name">${user?.displayName}</span>`;

   signout.addEventListener("click", () => {
      signOut(auth).then(() => {
         alert("You Are Signing Out!!");
         window.location.href = "./index.html";
      });
   });
   renderUsers()

   const checkRequest = query(collection(db, "friends"), and(where("to", "==", user.uid), where("status", "==", "pending")));

let counter = document.createElement("span");
         counter.className = "counter-spn";
         document.querySelector(".parentMost").appendChild(counter);

   onSnapshot(checkRequest, (snapshot) => {

      parentOfPopup.innerHTML = "";

      if (snapshot.empty) {
         parentOfPopup.style.display = "none";
         return;
      }

      snapshot.forEach((docc) => {
         let popup = document.createElement("div");
         popup.className = "pop-up";
         popup.innerText = docc?.data().fromName + " sent you a friend request";
         let acceptBtn = document.createElement("button");
         acceptBtn.className = "accept-btn";
         acceptBtn.innerText = "Accept";

         popup.appendChild(acceptBtn);
         parentOfPopup.appendChild(popup);

         acceptBtn.addEventListener("click", async () => {
            popup.style.display = "none";
            alert("Request Accepted!!");

            try {
               await updateDoc(docc.ref, {
                  status: "accepted"
               });

 const currentCount = parseInt(counter.innerText.split("-> ")[1] || "0");
      if (currentCount > 0) {
         counter.innerText = "";
      }
               renderUsers();
            }
            catch (error) {
               console.log(error);
            }
         });
      });

      counter.innerHTML = "Pending requests -> " + snapshot.size;
   });
   delBtn.addEventListener("click", async () => {

   const auth = getAuth();
   const user = auth.currentUser;

   try {
      await deleteDoc(doc(db, "users", user.uid));

      await deleteUser(user).then(() => {
         alert("User Deleted Permanently!!");
         window.location.href = "./index.html";
      });
   }
   catch (error) {
      console.log(error);
   }
});
   }
   else{
      window.location.href = "./index.html";
   }
});

gsap.from(".f-requests", {
   scale: 0.5,
   opacity: 0,
   duration: 0.5
});