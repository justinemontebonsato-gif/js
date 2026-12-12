const statusBox = document.getElementById("status");
const postList = document.getElementById("posts");

const getUser = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/users/1");
  return res.json();
};

const getPosts = async (user) => {
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/posts?userId=${user.userId}`,
  );
  return res.json();
};

const showPosts = async () => {
  statusBox.textContent = "Loading...";
  const user = await getUser();
  const posts = await getPosts(user);

  const items = posts.map((post) => {
    const li = document.createElement("li");
    li.textContent = post.title;
    return li;
  });

  postList.replaceChildren(...items);
  statusBox.textContent = `Showing ${posts.length} posts by ${user.name}`;
};

showPosts();
