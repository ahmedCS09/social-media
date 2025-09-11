import { getAuth, getFirestore, addDoc, getDocs, onAuthStateChanged, query, doc, db, collection, updateDoc, where, deleteDoc } from "./config.js";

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
let imgBtn = document.querySelector(".img-btn");
let postText = document.querySelector(".post-text");
let postText2 = document.querySelector(".post-text2");
let postImg = document.querySelector(".post-img");
let textBtn = document.querySelector(".text-btn");
let createImg = document.querySelector(".create-btn-img");
let posts = [];

let uid;

const auth = getAuth();
onAuthStateChanged(auth, (user) => {
    if (user) {
        uid = user.uid;
        currentUser = user;
        username.innerHTML = `<span class="user-spn">Current User: </span><span class="email-spn">${currentUser?.displayName}</span>`
    }
    else {
        console.log("user is signed out!!");
    }
});

showBtn.addEventListener("click", async () => {
    {
        try {
            const q = query(collection(db, "posts"), where("uid", "==", uid));
            const realTime = await getDocs(q);
            posts = [];
            realTime.forEach((doc) => {
                posts.push({ ...doc.data(), id: doc.id })
            });
            renderPosts2();

        }
        catch (error) {
            console.log(error);
        }
    }
})

// update2.addEventListener("click", async () => {
//     {
//         try {
//             const q = query(collection(db, "posts"), where("uid", "==", uid));
//             const realTime = await getDocs(q);
//             posts = [];
//             realTime.forEach((doc) => {
//                 posts.push({ ...doc.data(), id: doc.id })
//             });
//             renderPosts2();

//         }
//         catch (error) {
//             console.log(error);
//         }
//     }
// });

// Declare the popover instance outside of the event listener
let postImgCountPopover;
let postTextCountPopover;

// CREATE POST TEXT
create.addEventListener("click", async (e) => {
    try {
        let inputVal = document.querySelector("input").value;
        await addDoc(collection(db, "posts"), {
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
        if (!postTextCountPopover) {
            postTextCountPopover = new bootstrap.Popover(create, {
                content: `You have ${postCount} post${postCount !== 1 ? "s" : ""}`,
                trigger: 'manual', // Set trigger to manual for full control.
                placement: 'bottom',
                container: 'body'
            });
        }

        // Update the content of the existing popover and show it.
        postTextCountPopover.setContent({
            '.popover-body': `You have ${postCount} post${postCount !== 1 ? "s" : ""}`,
        });
        postTextCountPopover.show();

        // Optional: Hide the popover after a few seconds.
        setTimeout(() => {
            postTextCountPopover.hide();
        }, 5000);

    } catch (error) {
        console.log(error);
    }
});

imgBtn.addEventListener("click", () => {
    postText.style.display = "none";
    postImg.style.display = "block";
    imgBtn.style.display = "none";
    textBtn.style.display = "block";
    create.style.display = "none";
    createImg.style.display = "block"
});

textBtn.addEventListener("click", () => {
    postImg.style.display = "none";
    createImg.style.display = "none";
    textBtn.style.display = "none";
    postText.style.display = "block";
    create.style.display = "block";
    imgBtn.style.display = "block";
});

//CREATE POST IMAGE
createImg.addEventListener('click', () => {
    const file = postImg.files[0];
    if (!file) {
        alert('Please select a file first.');
        return;
    }

    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', 'first_unsigned_preset'); // Replace with your preset name

    fetch('https://api.cloudinary.com/v1_1/dpr9sky99/upload', { // Replace with your cloud name
        method: 'POST',
        body: formData
    })
        .then(res => res.json())
        .then(async (data) => {

            await addDoc(collection(db, "posts"), {
                imgUrl: data.secure_url,
                public_id: data.public_id,
                uid: currentUser?.uid
            });

            // Get the latest post count right after a post is created.
            const q = query(collection(db, "posts"), where("uid", "==", currentUser.uid));
            const realTime = await getDocs(q);
            const postCount = realTime.size;

            // Initialize the popover only once if it doesn't exist.
            if (!postImgCountPopover) {
                postImgCountPopover = new bootstrap.Popover(createImg, {
                    content: `You have ${postCount} post${postCount !== 1 ? "s" : ""}`,
                    trigger: 'manual', // Set trigger to manual for full control.
                    placement: 'bottom',
                    container: 'body'
                });
            }

            // Update the content of the existing popover and show it.
            postImgCountPopover.setContent({
                '.popover-body': `You have ${postCount} post${postCount !== 1 ? "s" : ""}`,
            });
            postImgCountPopover.show();

            // Optional: Hide the popover after a few seconds.
            setTimeout(() => {
                postImgCountPopover.hide();
            }, 5000);

        })
        .catch(err => {
            console.error(err);
            alert('Upload failed');
        });
});

// UPDATE DATA

let updateData = async (post) => {
    try {
        let inputVal = postText2.value;
        updateDoc(doc(db, "posts", post?.id), {
            text: inputVal
        }).then(async() => {
            postText2.value = "";
            update2.style.display = "none";

             const q = query(collection(db, "posts"), where("uid", "==", uid));
            const realTime = await getDocs(q);
            posts = [];
            realTime.forEach((doc) => {
                posts.push({ ...doc.data(), id: doc.id })
            });
            renderPosts2();
        });
    }
    catch (error) {
        console.log(error);
    }
};

// EDIT DATA 2

let editData2 = (post) => {
    let findPost = posts.find((p) => p?.id === post?.id);
    postText2.value = findPost.text;
    update2.style.display = "flex";
    console.log("clicked");
    update2.addEventListener("click", () => updateData(findPost));
}

// DELETE DATA 2

let deleteData2 = async(post) => {
    try {
        await deleteDoc(doc(db, "posts", post?.id));

        //Here p is random post and post is one which deleted
        posts = posts.filter(p => p?.id !== post?.id);
        renderPosts2()
    }
    catch (error) {
        console.log(error);
    }
}

// RENDER DATA 2

let renderPosts2 = () => {
    showPosts.innerHTML = "";
    posts.map((post) => {

        const postCard = document.createElement("div")
        postCard.className = "post-card2";

        if (post.imgUrl) {
            postCard.innerHTML = `<img style="width: 95%; height: 80%;" src="${post.imgUrl}">
         <button style = "bottom: 0; right: 45%;" class="del-btn">Delete</button>`;

            const deleted = postCard.querySelector(".del-btn");
            deleted.addEventListener("click", () => {
                deleteData2(post);
            });

            postCard.style.height = "300px";
            postCard.style.border = "0";
            postCard.style.display = "flex";
            postCard.style.flexWrap = "wrap";
        }
        else {

            postCard.innerHTML += `<span>${post?.text}</span>
         <button class="edit-btn">Edit</button>
         <button class="del-btn">Delete</button>`

            const edit = postCard.querySelector(".edit-btn");
            edit.addEventListener("click", () => {
                editData2(post);
            });
            const deleted = postCard.querySelector(".del-btn");
            deleted.addEventListener("click", () => {
                deleteData2(post);
            });
        }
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