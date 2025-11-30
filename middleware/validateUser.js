// middleware/validateUser.js
// Middleware to validate user data in POST and PUT requests

function validateUser(req, res, next) {
  const { firstName, lastName, hobby } = req.body;

  // Check if required fields are present and not empty
  if (!firstName || !lastName || !hobby) {
    return res.status(400).json({
      error: "Invalid input. 'firstName', 'lastName' and 'hobby' are required."
    });
  }

  // If everything is okay, continue to the route handler
  next();
}

module.exports = validateUser;
