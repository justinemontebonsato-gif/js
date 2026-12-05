import { getPosts } from "./api.js";

const resultBox = document.getElementById("result-box");
const list = document.getElementById("list");

async function showPosts() {
  resultBox.textContent = "Loading posts...";
  const response = await getPosts();

  if (!response.ok) {
    resultBox.textContent = "Error: " + response.error;
    return;
  }

  const postTitles = response.data.map((post) => {
    const li = document.createElement("li");
    li.textContent = post.title;
    return li;
  });

  if (postTitles.length === 0) {
    resultBox.textContent = "No Posts Found...";
    return;
  }

  resultBox.textContent = "Posts Loaded Successfully";

  list.append(...postTitles);
}

showPosts();
