import * as db from "../db/dbHelper.js";

export const createUser = (req, res) => {
  try {
    const newUser = req.body;
    db.addUser(newUser)
      .then(() => {
        res.sendStatus(200);
      })
      .catch((err) => {
        console.log(err);
      });
  } catch (error) {
    res.status(500).json({
      error: "Server error",
    });
  }
};

export const deleteUserById = (req, res) => {
  try {
    const id = req.params.id;
    db.deleteUserById(id)
      .then(() => {
        res.sendStatus(200);
      })
      .catch((err) => {
        console.log(err);
      });
  } catch (error) {
    res.status(500).json({
      error: "Server error",
    });
  }
};

export const deleteUserByName = (req, res) => {
  try {
    const name = req.query.name;
    db.deleteUserByName(name)
      .then(() => {
        res.sendStatus(200);
      })
      .catch((err) => {
        console.log(err);
      });
  } catch (error) {
    res.status(500).json({
      error: "Server error",
    });
  }
};

export const updateUser = (req, res) => {
  try {
    const updatedUser = req.body;
    const id = req.params.id;
    db.updateUserById(id, updatedUser)
      .then(() => {
        res.sendStatus(200);
      })
      .catch((err) => {
        console.log(err);
      });
  } catch (error) {
    res.status(500).json({
      error: "Server error",
    });
  }
};

export const getUserById = (req, res) => {
  try {
    const id = req.params.id;
    db.getUserById(id)
      .then((data) => {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.write(JSON.stringify(data));
        res.end();
      })
      .catch((err) => {
        console.log(err);
      });
  } catch (error) {
    res.status(500).json({
      error: "Server error",
    });
  }
};


export const getAllUsers = (req, res) => {
  try {
    db.getAllUsers()
      .then((data) => {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.write(JSON.stringify(data));
        res.end();
      })
      .catch((err) => {
        console.log(err);
      });
  } catch (error) {
    res.status(500).json({
      error: "Server error",
    });
  }
};
