This system, built using Node.js, Express.js, Sequelize ORM, Passport.jsfor authentication, and EJS for rendering views, allows administrators to manage sports and sessions, and players to join sessions.

Features:

Authentication: Users can register as administrators or players, and securely log in using their email and password.

Authorization: Different routes are protected based on user roles. Administrators have access to the admin dashboard to manage sports and sessions, while players can access the player dashboard to view and join sessions.

CRUD Operations: Administrators can create, read, update, and delete sports and sessions.

Session Management: Players can view available sessions and join them, ensuring team size constraints are met.

CSRF Protection: Cross-Site Request Forgery protection is implemented using the csurf middleware.

Password Hashing: User passwords are securely hashed using bcrypt.
