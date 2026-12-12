const apiUrl = "https://jsonplaceholder.typicode.com/userz";

export const getUsers = async () => {
  try {
    const result = await fetch(apiUrl);

    if (!result.ok) {
      console.log(
        "Error getting users: ",
        result.status,
        result.statusText,
        result,
      );
      return {
        ok: false,
        status: result.status,
        error: "Error getting users",
      };
    }

    const data = await result.json();

    if (!Array.isArray(data) || data.length === 0) {
      console.log(
        "Error getting users: ",
        result.status,
        result.statusText,
        result,
      );
      return {
        ok: false,
        status: result.status,
        error: "No users found",
      };
    }

    return {
      ok: true,
      status: result.status,
      data,
    };
  } catch (error) {
    console.error("Server Error: ", error);
    return {
      ok: false,
      status: null,
      error: "Server not reachable",
    };
  }
};
