
function handleUser(req, res) {
  let body = "";

  // Collect data from POST request--- req.on("data"), come in form of chunks(binary data)
  req.on("data", chunk => {
    body += chunk.toString();
  });

  req.on("end", () => {
    // Parse the form data from username=tanisha&gender=Female to tanisha, female
    const params = new URLSearchParams(body);
    const username = params.get("username");
    const gender = params.get("gender");

    // log in terminal
    console.log("User submitted data:");
    console.log("Name:", username);
    console.log("Gender:", gender);

    // Send response back
    res.setHeader("Content-Type", "text/html");
    res.write("<h1>Form Submitted Successfully!</h1>");
    res.write(`<p>Name: ${username}</p>`);
    res.write(`<p>Gender: ${gender}</p>`);
    res.end();
  });
}

module.exports = handleUser;
