let currentUser = "";

/* LOGIN */

function login(){

    const username = document.getElementById("username").value;

    if(username.trim() === ""){

        alert("Enter Username");

        return;
    }

    currentUser = username;

    document.getElementById("authPage").style.display = "none";

    document.getElementById("app").style.display = "flex";
}

/* CREATE POST */

function createPost(){

    const postText = document.getElementById("postInput").value;

    const imageInput = document.getElementById("imageInput");

    const postsContainer = document.getElementById("postsContainer");

    if(postText.trim() === ""){

        alert("Write something");

        return;
    }

    const post = document.createElement("div");

    post.classList.add("post");

    let imageHTML = "";

    if(imageInput.files[0]){

        const imageURL = URL.createObjectURL(imageInput.files[0]);

        imageHTML = `<img src="${imageURL}">`;
    }

    post.innerHTML = `
        <h3>${currentUser}</h3>
        <p>${postText}</p>

        ${imageHTML}

        <div class="actions">

            <button onclick="likePost(this)">👍 Like</button>

            <button onclick="commentPost(this)">💬 Comment</button>

        </div>

        <div class="comment-box"></div>
    `;

    postsContainer.prepend(post);

    document.getElementById("postInput").value = "";

    imageInput.value = "";
}

/* LIKE */

function likePost(button){

    button.innerHTML = "❤️ Liked";
}

/* COMMENT */

function commentPost(button){

    const comment = prompt("Enter comment");

    if(comment){

        const commentBox = button.parentElement.nextElementSibling;

        const p = document.createElement("p");

        p.innerHTML = `<strong>${currentUser}:</strong> ${comment}`;

        commentBox.appendChild(p);
    }
}