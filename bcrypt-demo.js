const bcrypt = require("bcrypt");

async function checkPassword() {
  const password = "pragna123";

  // Generate password hash
  const hashedPassword = await bcrypt.hash(password, 10); //salt/cost

  console.log("Original Password:", password);
  console.log("Hashed Password:", hashedPassword);

  // Check correct password
  const correctPassword = await bcrypt.compare("pragna123", hashedPassword);

  console.log("Correct Password:", correctPassword); //true

  // Check wrong password
  const wrongPassword = await bcrypt.compare("wrong123", hashedPassword);

  console.log("Wrong Password:", wrongPassword); //false
}

checkPassword();
