const url = "https://jsonplaceholder.typicode.com/posts?_limit=10";

export async function getPosts() {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      console.log("Error: ", response.status, response.statusText);
      return {
        ok: false,
        error: "Could not fetch posts",
        status: response.status,
      };
    }

    const data = await response.json();
    if (!Array.isArray(data)) {
      return {
        ok: false,
        error: "Could not fetch posts",
        status: response.status,
      };
    }

    return {
      ok: true,
      data,
      status: response.status,
    };
  } catch (error) {
    console.log("Error: ", error);
    return {
      ok: false,
      error: "Server not reachable",
      status: null,
    };
  }
}
