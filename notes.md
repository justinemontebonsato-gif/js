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
