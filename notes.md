# MISTAKES:

- When fetching api, on result Success, don't just return the data, also return the same format: ok, status, and data.

# GAPS:

- Error Handling:
  - Search: JavaScript try catch error object name message
  - Look for: a video that logs error.name and error.message for different failures.

# Scopes and Closures

- Closures are basically the functions you get with an object you created using a function, that can persistently alter the variables from its factory function
- Scopes are basically the valid variables you can access like: global, function, or block-level variables
- when returning fields of an object, including functions, replace all "=" signs with the ":" sign.

# ES6 Modules

- ES Modules is basically just import and export of modules so that we could use files across files

# Fetch

- fetch - syntax is like this:
  const response = await fetch(url, {
  method: "POST", // or "PUT", "PATCH", "DELETE"
  headers: {
  "Content-Type": "application/json",
  "Authorization": "Bearer YOUR_TOKEN"
  },
  body: JSON.stringify(payload), // Convert JS object to JSON string
  });
  - payload - fancy word for "stuff" you send/receive from the database
  - PATCH - just update a specific field of an object or payload
  - PUT - you update the entire object/payload

# Error Handling

- in the catch block when fetching api, user console.error, instead of console.log. console.error is simply better for that (just search it up).
- in error Handling:
  - in whatever success or error, always console.log the status, and statusText, and/or error and related info
  - Try Success: return ok, data, status
  - Try Error: return ok, error(message), status
  - Catch Error: return ok, error(message), status: null (i'm not too sure on the status);

# Object and Array methods

- {...arrayName} - Spread operator. to "deload" fields/objects into a variable.
  - e.g.: postTitles = [...data]; or student = {...data}

- .map() - goes through every item in an array, alters it based on the function you set, and then returns each of it to the new array.
  - e.g.: newArray = array.map((item) => {return adjustedItem});

- Array.isArray(arrayName) - true or false, checks if something is an array.

- array.Length === 0 - checks if an array is empty/null;

- we can use .join("") to join each individual the individual elements together in an array.

- arrayname.replaceChildren() - use this when dealing with updating lists because repeatedly appending will just keep duplicating values. Works just like append, but deletes the current stuff in the element first.
