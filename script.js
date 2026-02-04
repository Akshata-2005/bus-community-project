var isVerified = true; 

var posts = JSON.parse(localStorage.getItem("posts")) || [];

/* CREATE POST */
function createPost() {
  if (!isVerified) {
    alert("Only verified users can create posts!");
    return;
  }

  var content = document.getElementById("postContent").value;
  var image = document.getElementById("postImage").value;
  var topic = document.getElementById("postTopic").value;

  if (content === "") {
    alert("Post cannot be empty!");
    return;
  }

  var post = {
    id: Date.now(),
    user: "DemoUser",
    topic: topic,
    content: content,
    image: image,
    likes: 0,
    comments: []
  };

  posts.unshift(post);
  localStorage.setItem("posts", JSON.stringify(posts));

  document.getElementById("postContent").value = "";
  document.getElementById("postImage").value = "";

  renderPosts();
}

/* RENDER HOME FEED */
function renderPosts() {
  var feed = document.getElementById("feed");
  if (!feed) return;

  feed.innerHTML = "";

  posts.forEach(function(post) {
    var div = document.createElement("div");
    div.className = "post-card";

    div.innerHTML = `
      <strong>${post.user}</strong>
      ${post.likes >= 5 ? '<span class="popular">Popular</span>' : ''}
      <p><em>Topic: ${post.topic}</em></p>
      <p>${post.content}</p>
      ${post.image ? `<img src="${post.image}">` : ''}
      <p>
        <span onclick="likePost(${post.id})">👍 ${post.likes}</span>
        <span onclick="addComment(${post.id})"> 💬 ${post.comments.length}</span>
        <span onclick="alert('Post reported!')"> ⚠️ Report</span>
        <span onclick="deletePost(${post.id})" style="color:red"> 🗑️ Delete</span>
      </p>
    `;

    feed.appendChild(div);
  });

  updateProfile();
}

/* LIKE */
function likePost(id) {
  posts.forEach(p => { if (p.id === id) p.likes++; });
  localStorage.setItem("posts", JSON.stringify(posts));
  renderPosts();
}

/* COMMENT */
function addComment(id) {
  var text = prompt("Enter your comment:");
  if (!text) return;

  posts.forEach(p => {
    if (p.id === id) p.comments.push({ user: "DemoUser", text });
  });

  localStorage.setItem("posts", JSON.stringify(posts));
  renderPosts();
}

/* DELETE */
function deletePost(id) {
  if (!confirm("Delete this post?")) return;
  posts = posts.filter(p => p.id !== id);
  localStorage.setItem("posts", JSON.stringify(posts));
  renderPosts();
}

/* FORUM FILTER */
function filterPosts() {
  var forumFeed = document.getElementById("forumFeed");
  if (!forumFeed) return;

  var topic = document.getElementById("filterTopic").value;
  forumFeed.innerHTML = "";

  posts.forEach(post => {
    if (topic === "All" || post.topic === topic) {
      var div = document.createElement("div");
      div.className = "post-card";
      div.textContent = post.user + ": " + post.content;
      forumFeed.appendChild(div);
    }
  });
}

/* PROFILE */
function updateProfile() {
  if (!document.getElementById("totalPosts")) return;

  document.getElementById("totalPosts").textContent = posts.length;

  var likes = posts.reduce((sum, p) => sum + p.likes, 0);
  document.getElementById("totalLikes").textContent = likes;

  var userPosts = document.getElementById("userPosts");
  userPosts.innerHTML = "";

  posts.forEach(p => {
    if (p.user === "DemoUser") {
      var div = document.createElement("div");
      div.className = "post-card";
      div.textContent = p.content;
      userPosts.appendChild(div);
    }
  });
}

/* AUTO LOAD */
renderPosts();
