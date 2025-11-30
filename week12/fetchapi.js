// POST : Create new data
async function createPost() {
  const newPost = {
    title: "Hello Fetch!",
    body: "This is content",
    userId: 1,
  };

  const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newPost),
  });

  const data = await res.json();
  console.log("POST result:", data);
}
createPost();

// PUT : Update existing data
async function updatePost() {
  const updatedData = {
    title: "Updated Title Using PUT",
    body: "New Content here",
  };

  const res = await fetch("https://jsonplaceholder.typicode.com/posts/1", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updatedData),
  });

  const data = await res.json();
  console.log("PUT result:", data);
}
updatePost();

// DELETE : Remove a post
async function deletePost() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts/1", {
    method: "DELETE",
  });

  console.log("DELETE status:", res.status);
}
deletePost();

// Display data in DOM (Example)
async function loadUsers() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  const users = await res.json();

  const list = document.getElementById("userList");
  if (list) {
    list.innerHTML = users.map(u => `<li>${u.name}</li>`).join("");
  }
}
// Uncomment below line when running in a browser:
// loadUsers();
