## 1. Authentication vs Authorisation

- **Authentication:** Checks who you are.user Identity
- Example: Login using email and password.
- **Authorisation:** Checks what you are allowed to do.means which type permission are give.Permission checking
- Example: Admin can delete users, but employees cannot.

## 2. Sessions vs Tokens

**Sessions:**

- Server stores user login information.
- A session allows a server to remember a user after successful login.
- Browser stores a session ID in a cookie.
- Advantage: Easy to manage and logout by deleting the session.

**Tokens (JWT-JSON Web Token.):**

- Server generates a signed token after successful login and send to front end.
- Browser sends the token with every API requests.
- Advantage: Useful for APIs and applications with multiple services.

## 3. Why Do We Hash Passwords?

- We should never store real passwords in the database.
- Hashing converts a password into hashing encrypted
- If someone accesses the database, they cannot directly see the original passwords.
- We use bcrypt for secure password hashing and store in db.
- During login, bcrypt compares the entered password with the stored hash.

**Remember:** Never store plain-text passwords in a database.
