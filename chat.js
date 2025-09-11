import { query, doc, db, collection, or, and, onSnapshot, where, addDoc, serverTimestamp, orderBy, onAuthStateChanged, getAuth, setDoc, deleteDoc } from "./config.js";

let post = document.querySelector(".posts");
let frnds = document.querySelector(".friends");
let userBox = document.querySelector(".people");
let chatBg = document.querySelector(".chat-bg");
let chatBg2 = document.querySelector(".chat-bg2");
let backIcon = document.querySelector(".back-icon");

// FOR LONGER SCREENS
let dash = document.querySelector(".dash");

// FOR SHORTER SCREENS
let dash2 = document.querySelector(".dash2");

post.addEventListener("click", () => {
   window.location.href = "./posts.html";
});

frnds.addEventListener("click", () => {
   window.location.href = "./friends.html";
});

// FOR LONGER SCREENS
dash.addEventListener("click", () => {
   window.location.href = "./dashboard.html";
});

// FOR SHORTER SCREENS
dash2.addEventListener("click", () => {
   window.location.href = "./dashboard.html";
});

let isClickedBack = false;

// BACK ICON FROM CHAT
backIcon.addEventListener("click", () => {
   backIcon.style.display = "none";
   isClickedBack = true;
   userBox.style.display = "block";
   chatBg2.style.display = "none";
});

let uid = "";
let messages = [];
let users = [];
let selectedUser = "";
let chatShow = null;

// FOR LONGER SCREEN
let chatBox = chatBg.querySelector(".msg-area");
let realChat = document.querySelector(".real-chat");
let username = document.querySelector(".heading");
let sendBtn = document.querySelector(".send");

// SHORTER SCREEN
let chatBox2 = chatBg2.querySelector(".msg-area");
let realChat2 = chatBg2.querySelector(".real-chat");
let username2 = chatBg2.querySelector(".heading");
let sendBtn2 = chatBg2.querySelector(".send");

const auth = getAuth();
onAuthStateChanged(auth, async (user) => {
   if (user) {
      uid = user.uid;
      // username.innerHTML = `<span>NO USER SELECTED YET</span>`;
      await setDoc(doc(db, "users", user.uid), {
         uid: user?.uid,
         displayName: user?.displayName
      });
   }
})
let getChat = async (user) => {
   selectedUser = user;
   if (typeof chatShow === "function") {
      chatShow();
   }
   try {
      let q = query(collection(db, "messages"), or(
         and(where("from", "==", uid), where("to", "==", selectedUser?.uid)),
         and(where("from", "==", selectedUser?.uid), where("to", "==", uid))
      ), orderBy("createdAt")
      );

      // REAL-TIME FOR CHATS
      chatShow = onSnapshot(q, (snapshot) => {
         messages = [];
         snapshot.forEach((doc) => {

            messages.push({ id: doc?.id, ...doc?.data() })
         });
         // messages = messages.sort((a, b) => b?.createdAt - a?.createdAt);

         // FOR LARGER SCREEN
         renderChats();

         // FOR SHORTER SCREEN
         renderChats2();
      });
   }
   catch (error) {
      console.log(error);
   }
}

let renderUser = () => {
   userBox.innerHTML = "";
   users.map((user) => {
      if (!user?.displayName) {
         return;
      }

      let userDiv = document.createElement("div");
      userDiv.className = "user-card";
      userDiv.innerHTML = user?.displayName;

      // when resizing before clicking on user
      window.addEventListener("resize", () => {
         if (window.innerWidth > 576) {

            if (chatBg2) {
               chatBg2.style.display = "none";
               chatBg.style.display = "block";
               userBox.style.display = "block";
            }
         } else {
            // For small screens, hide the desktop chat and show the mobile one
            if (chatBg) {
               chatBg.style.display = "none";
            }

         }
      });

      userDiv.addEventListener("click", () => {

         // when resizing after clicking on user
         window.addEventListener("resize", () => {

            if (window.innerWidth > 425) {
               backIcon.style.display = "none";
            }
            else {
               backIcon.style.display = "block";
            }

            if (window.innerWidth > 576) {
               chatBg.style.backgroundImage = "url('./Assets/chatting2.jpg')";
               username.style.display = "block";
               chatBox.style.display = "block";
               realChat.style.display = "flex";
               username.innerHTML = `<span>${user?.displayName}</span>`;
            }
            else {
               chatBg2.style.display = "block";
               chatBg2.style.backgroundImage = "url('./Assets/chatting2.jpg')";
               username2.style.display = "block";
               chatBox2.style.display = "block";
               realChat2.style.display = "flex";
               username2.innerHTML = `<span>${user?.displayName}</span>`;
               if (!isClickedBack) {
                  userBox.style.display = "none";
               }
               else {
                  userBox.style.display = "block";
                  chatBg2.style.display = "none";
                  backIcon.style.display = "none";
               }
            }
         });

         if (window.innerWidth <= 576) {
            userBox.style.display = "none";
            chatBg2.style.display = "block";
            chatBg2.style.backgroundImage = "url('./Assets/chatting2.jpg')";
            chatBox2.style.display = "block";
            realChat2.style.display = "flex";
            username2.style.display = "block";
            username2.innerHTML = `<span>${user?.displayName}</span>`;
            backIcon.style.display = "block";
         }

         else {
            chatBg.style.backgroundImage = "url('./Assets/chatting2.jpg')";
            username.style.display = "block";
            chatBox.style.display = "flex";
            realChat.style.display = "flex";
            username.innerHTML = `<span>${user?.displayName}</span>`;
         }

         let userDivs = document.querySelectorAll(".user-card");
         userDivs.forEach((user) => {
            user.style.backgroundColor = "";
            user.style.color = "";
         });
         userDiv.style.backgroundColor = "rgb(75, 75, 75)";
         userDiv.style.color = "white";
         getChat(user);
      });
      userBox.appendChild(userDiv);
   })
};

// FOR LARGER SCREEN
let renderChats = () => {
   chatBox.innerHTML = "";
   if (messages.length < 1) {
      let noChat = document.createElement("h1");
      noChat.className = "no-chat";
      noChat.innerHTML = `<span>NO CHATS TO SHOW</span>`;
      chatBox.appendChild(noChat);
      return;
   }
   messages.map((msg) => {
      let chatDiv = document.createElement("div");
      chatDiv.className = msg?.from == uid ? "right-msg" : "left-msg";
      let delMsg = document.createElement("button")
      delMsg.innerText = "X";
      delMsg.className = "del-msg";
      if (msg.from === uid) {
         delMsg.style.left = "-23px";
      }
      else {
         delMsg.style.right = "-23px";
      }
      delMsg.addEventListener("click", async () => {
         alert("Message deleted successfully!!");
         await deleteDoc(doc(db, "messages", msg?.id));
      });

      // SHOW TIME IN CHAT
      if (msg?.createdAt) {
         let timeInMins = msg?.createdAt.toMillis();
         const date = new Date(timeInMins);
         const formatTime = date.toLocaleTimeString();
         chatDiv.innerHTML = msg?.text + `<span>${formatTime}</span>`;
      }
      else {
         chatDiv.innerHTML = msg?.text;
      }
      chatDiv.appendChild(delMsg);
      chatBox.appendChild(chatDiv);
   })
   chatBox.scrollTop = chatBox.scrollHeight;
};

// FOR SHORTER SCREEN
let renderChats2 = () => {
   chatBox2.innerHTML = "";
   if (messages.length < 1) {
      let noChat = document.createElement("h2");
      noChat.className = "no-chat";
      noChat.innerHTML = `<span>NO CHATS TO SHOW</span>`;
      chatBox2.appendChild(noChat);
      return;
   }
   messages.map((msg) => {
      let chatDiv = document.createElement("div");
      chatDiv.className = msg?.from == uid ? "right-msg" : "left-msg";

      let delMsg = document.createElement("button")
      delMsg.innerText = "X";
      delMsg.className = "del-msg";

      if (msg.from === uid) {
         delMsg.style.left = "-23px";
      }
      else {
         delMsg.style.right = "-23px";
      }

      delMsg.addEventListener("click", async () => {
         alert("Message deleted successfully!!");
         await deleteDoc(doc(db, "messages", msg?.id));
      });

      // SHOW TIME IN CHAT
      if (msg?.createdAt) {
         let timeInMins = msg?.createdAt.toMillis();
         const date = new Date(timeInMins);
         const formatTime = date.toLocaleTimeString();
         chatDiv.innerHTML = msg?.text + `<span>${formatTime}</span>`;
      }
      else {
         chatDiv.innerHTML = msg?.text;
      }
      chatDiv.appendChild(delMsg);
      chatBox2.appendChild(chatDiv);
   })
   chatBox2.scrollTop = chatBox2.scrollHeight;
};

const q = query(collection(db, "users"));

// REAL-TIME FOR USERS
onSnapshot(q, (snapshot) => {
   users = [];
   snapshot.forEach((doc) => {
      users.push({ id: doc?.id, ...doc?.data() })
   })
   renderUser();
});

// FOR LARGER SCREEN
let sendChat = async () => {
   try {
      let inputVal = document.querySelector("input").value;
      await addDoc(collection(db, "messages"), {
         text: inputVal,
         to: selectedUser.uid,
         from: uid,
         createdAt: serverTimestamp()
      }).then(() => {

         document.querySelector("input").value = "";

         // TOAST
         const toast = document.querySelector(".liveToast");

         // Check if any toast triggers exist on the page
         if (toast) {
            const toastBootstrap = bootstrap.Toast.getOrCreateInstance(toast)
            toastBootstrap.show();
         }
      });

   }
   catch (error) {
      console.log(error);
   }
};

// FOR SHORTER SCREEN
let sendChat2 = async () => {
   try {
      let inputVal = chatBg2.querySelector("input").value;
      await addDoc(collection(db, "messages"), {
         text: inputVal,
         to: selectedUser.uid,
         from: uid,
         createdAt: serverTimestamp()
      }).then(() => {

         chatBg2.querySelector("input").value = "";

         // TOAST
         const toast = document.querySelector(".liveToast");

         // Check if any toast triggers exist on the page
         if (toast) {
            const toastBootstrap = bootstrap.Toast.getOrCreateInstance(toast)
            toastBootstrap.show();
         }
      });

   }
   catch (error) {
      console.log(error);
   }
};

sendBtn.addEventListener("click", () => {
   if (document.querySelector("input").value.length < 1) {
      return
   }
   sendChat(document.querySelector("input").value);
});

sendBtn2.addEventListener("click", () => {
   if (chatBg2.querySelector("input").value.length < 1) {
      return
   }
   sendChat2(chatBg2.querySelector("input").value);
});

gsap.from(".topParent", {
   scale: 0.5,
   opacity: 0,
   duration: 0.5
});