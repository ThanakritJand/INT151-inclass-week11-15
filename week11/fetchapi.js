// Basic GET using promises
fetch("https://jsonplaceholder.typicode.com/posts")
  .then(res => res.json())
  .then(data => console.log("GET (Promise):", data))
  .catch(err => console.error("Error:", err));

// Basic GET using async/await
async function fetchPosts() {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts");
    const data = await res.json();
    console.log("GET (Async/Await):", data);
  } catch (error) {
    console.error("Fetch error:", error);
  }
}
fetchPosts();

// Check status code
async function getWithStatus() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts/1");

  if (!res.ok) {
    console.log("Status Error:", res.status);
    return;
  }

  const data = await res.json();
  console.log("Status Check Successful:", data);
}
getWithStatus();
