import { getUsers } from "./api.js";

const userList = document.getElementById("user-list");
const resultBox = document.getElementById("result-box");

const renderUsers = async () => {
  resultBox.textContent = "Loading users...";
  const result = await getUsers();

  if (!result.ok) {
    resultBox.textContent = result.error;
    return;
  }

  let userNamesList = result.data.map((user) => {
    const li = document.createElement("li");
    li.textContent = user.name;
    return li;
  });

  userList.replaceChildren(...userNamesList);
  resultBox.textContent = "Successfully Loaded Users";
};

renderUsers();
