import * as db from "../db/dbHelper.js";

export const createGroup = (req, res) => {
  try {
    const newGroup = req.body;
    db.addGroup(newGroup)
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

export const deleteGroupById = (req, res) => {
  try {
    const id = req.params.id;
    db.deleteGroupById(id)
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

export const deleteGroupByName = (req, res) => {
  try {
    const name = req.query.name;
    db.deleteGroupByName(name)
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

export const updateGroup = (req, res) => {
  try {
    const updatedGroup = req.body;
    const id = req.params.id;
    db.updateGroupById(id, updatedGroup)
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

export const getGroupById = (req, res) => {
  try {
    const id = req.params.id;
    db.getGroupById(id)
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

export const getAllGroups = (req, res) => {
  try {
    db.getAllGroups()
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
