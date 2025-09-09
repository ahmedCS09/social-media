import {getAuth, getFirestore, addDoc, getDocs, onAuthStateChanged, query, doc, db, collection, onSnapshot, updateDoc, where, deleteDoc} from "./config.js";

// FOR LONGER SCREEN
let msg = document.querySelector(".message");
let frnds = document.querySelector(".friends");
let dash = document.querySelector(".dashboard");

// FOR SHORTER SCREEN
let msg2 = document.querySelector(".message2");
let frnds2 = document.querySelector(".friends2");
let dash2 = document.querySelector(".dashboard2");

// FOR LONGER SCREEN
msg.addEventListener("click", () => {
   window.location.href = "./chat.html";
});

dash.addEventListener("click", () => {
   window.location.href = "./dashboard.html";
});

frnds.addEventListener("click", () => {
   window.location.href = "./friends.html";
});

// FOR SHORTER SCREEN
msg2.addEventListener("click", () => {
   window.location.href = "./chat.html";
});

dash2.addEventListener("click", () => {
   window.location.href = "./dashboard.html";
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


let create = document.querySelector(".create-btn");
let showBtn = document.querySelector(".show-btn");
let showPosts = document.querySelector(".posts");
let update2 = document.querySelector(".update-btn2");
let username = document.querySelector(".username");
let currentUser = JSON.parse(window.localStorage.getItem("uid"));
let posts = [];

let uid;

const auth = getAuth();
onAuthStateChanged(auth, (user) => {
   if (user)
   {
    uid = user.uid;
    currentUser = user;
    username.innerHTML = `<span class="user-spn">Current User: </span><span class="email-spn">${currentUser?.displayName}</span>`
   }
   else{
    console.log("user is signed out!!");
   }
});

showBtn.addEventListener("click", async() => {
    {
        try{
        const q = query(collection(db, "posts"), where("uid", "==", uid));
const realTime = await getDocs(q);
    posts = [];
    realTime.forEach((doc) => {
        posts.push({...doc.data(), id: doc.id})
    });
    localStorage.setItem("userPosts", JSON.stringify(posts));
    renderPosts2();

        }
        catch(error)
        {
            console.log(error);
        }
    }
})
window.addEventListener("DOMContentLoaded", () => {
   const storedPosts = localStorage.getItem("userPosts");
   if(storedPosts)
   {
    posts = JSON.parse(storedPosts);
    renderPosts2();
   }
});

update2.addEventListener("click", async() => {
    {
        try{
        const q = query(collection(db, "posts"), where("uid", "==", uid));
const realTime = await getDocs(q);
    posts = [];
    realTime.forEach((doc) => {
        posts.push({...doc.data(), id: doc.id})
    });
    renderPosts2();

        }
        catch(error)
        {
            console.log(error);
        }
    }
})

// Declare the popover instance outside of the event listener
let postCountPopover;

// CREATE POST
create.addEventListener("click", async (e) => {
    try {
        let inputVal = document.querySelector("input").value;
        const docRef = await addDoc(collection(db, "posts"), {
            text: inputVal,
            uid: currentUser.uid
        });
        console.log("POST CREATED!!");
        document.querySelector("input").value = "";

        // Get the latest post count right after a post is created.
        const q = query(collection(db, "posts"), where("uid", "==", currentUser.uid));
        const realTime = await getDocs(q);
        const postCount = realTime.size;

        // Initialize the popover only once if it doesn't exist.
        if (!postCountPopover) {
            postCountPopover = new bootstrap.Popover(create, {
                // Here is the key change: `content` is a function.
                // This function will be executed every time the popover is shown.
                content: `You have ${postCount} post${postCount !== 1 ? "s" : ""}`,
                trigger: 'manual', // Set trigger to manual for full control.
                placement: 'bottom',
                container: 'body'
            });
        }
        
        // Update the content of the existing popover and show it.
        postCountPopover.setContent({
            '.popover-body': `You have ${postCount} post${postCount !== 1 ? "s" : ""}`,
        });
        postCountPopover.show();

        // Optional: Hide the popover after a few seconds.
        setTimeout(() => {
            postCountPopover.hide();
        }, 5000);

    } catch (error) {
        console.log(error);
    }
});

// UPDATE DATA

let updateData = async (id) => {
   try{
    let inputVal = document.querySelector(".post-text2").value;
       let updateDocRef = updateDoc(doc(db, "posts", id), {
        text: inputVal
       }).then((e) => {
         console.log("POST UPDATED!!");
         document.querySelector(".post-text2").value = "";
         update2.style.display = "none";
        //  create.style.display = "block";
       });
   }
   catch(error)
   {
    console.log(error);
   }
};

// EDIT DATA 2

let editData2 = async (id) => {
    let findPost = posts.find((post) => post.id === id);
    document.querySelector(".post-text2").value = findPost.text;
    update2.style.display = "flex";
    console.log("clicked");
    update2.addEventListener("click", () => updateData(findPost.id));
   }

// DELETE DATA 2

let deleteData2 = async (id) => {
    try{
        await deleteDoc(doc(db, "posts", id)).then(console.log(id));
        posts = posts.filter(post => post.id !== id);
        renderPosts2()
    }
    catch(error)
    {
        console.log(error);
    }
}

// RENDER DATA 2

let renderPosts2 = () => {
    showPosts.innerHTML = "";
    posts.map((post) => {
        const postCard = document.createElement("div")
        postCard.className = "post-card2";
        postCard.innerHTML += `<span>${post?.text}</span>
         <button class="edit-btn">Edit</button>
         <button class="del-btn">Delete</button>`

        const edit = postCard.querySelector(".edit-btn");
        edit.addEventListener("click", () => {
          editData2(post.id);
        });
        const deleted = postCard.querySelector(".del-btn");
        deleted.addEventListener("click", () => {
          deleteData2(post.id);
        });
        showPosts.appendChild(postCard);
    })
}

const popover = new bootstrap.Popover('.popover-dismiss', {
  trigger: 'focus'
});

gsap.from(".card1", {
   x: -1000,
   duration: 0.5
});

gsap.from(".card2", {
   x: 1000,
   duration: 0.5
});

gsap.from("h1", {
   y: -500,
   duration: 0.5
});