const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.post("/calculate", (req, res) => {
  const num1 = parseFloat(req.body.num1);
  const num2 = parseFloat(req.body.num2);
  const operation = req.body.operation;

  // Validation
  if (isNaN(num1) || isNaN(num2)) {
    return res.send(`
      <h2>Invalid input! Please enter valid numbers.</h2>
      <a href="/">Go Back</a>
    `);
  }

  let result;

  switch (operation) {
    case "add":
      result = num1 + num2;
      break;
    case "subtract":
      result = num1 - num2;
      break;
    case "multiply":
      result = num1 * num2;
      break;
    case "divide":
      if (num2 === 0) {
        return res.send(`
          <h2>Division by zero is not allowed!</h2>
          <a href="/">Go Back</a>
        `);
      }
      result = num1 / num2;
      break;
    default:
      return res.send(`
        <h2>Invalid operation!</h2>
        <a href="/">Go Back</a>
      `);
  }

  res.send(`
    <h2>Result: ${result}</h2>
    <a href="/">Go Back</a>
  `);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
