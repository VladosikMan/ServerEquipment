import * as db from "../db/dbHelper.js";

export const createTag = (req, res) => {
  try {
    const newTag = req.body;
    db.addTag(newTag)
      .then(() => {
        res.sendStatus(200);
      })
      .catch((err) => {
        console.log(err);
        res.status(500).json({ error: "Database error" });
      });
  } catch (error) {
    res.status(500).json({
      error: "Server error",
    });
  }
};

export const deleteTagById = (req, res) => {
  try {
    const id = req.params.id;
    db.deleteTagById(id)
      .then(() => {
        res.sendStatus(200);
      })
      .catch((err) => {
        console.log(err);
        res.status(500).json({ error: "Database error" });
      });
  } catch (error) {
    res.status(500).json({
      error: "Server error",
    });
  }
};

export const deleteTagByName = (req, res) => {
  try {
    const name = req.query.name;
    db.deleteTagByName(name)
      .then(() => {
        res.sendStatus(200);
      })
      .catch((err) => {
        console.log(err);
        res.status(500).json({ error: "Database error" });
      });
  } catch (error) {
    res.status(500).json({
      error: "Server error",
    });
  }
};

export const updateTag = (req, res) => {
  try {
    const updatedTag = req.body;
    const id = req.params.id;
    db.updateTagById(id, updatedTag)
      .then(() => {
        res.sendStatus(200);
      })
      .catch((err) => {
        console.log(err);
        res.status(500).json({ error: "Database error" });
      });
  } catch (error) {
    res.status(500).json({
      error: "Server error",
    });
  }
};

export const getTagById = (req, res) => {
  try {
    const id = req.params.id;
    db.getTagById(id)
      .then((data) => {
        res.json(data);
      })
      .catch((err) => {
        console.log(err);
        res.status(500).json({ error: "Database error" });
      });
  } catch (error) {
    res.status(500).json({
      error: "Server error",
    });
  }
};

export const getAllTags = (req, res) => {
  try {
    db.getAllTags()
      .then((data) => {
        res.json(data);
      })
      .catch((err) => {
        console.log(err);
        res.status(500).json({ error: "Database error" });
      });
  } catch (error) {
    res.status(500).json({
      error: "Server error",
    });
  }
};

export const getTagsByDetailId = (req, res) => {
  try {
    const detailId = req.params.detailId;
    db.getTagsByDetailId(detailId)
      .then((data) => {
        res.json(data);
      })
      .catch((err) => {
        console.log(err);
        res.status(500).json({ error: "Database error" });
      });
  } catch (error) {
    res.status(500).json({
      error: "Server error",
    });
  }
};