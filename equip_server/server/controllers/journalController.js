import * as db from "../db/dbHelper.js";

export const createJournal = (req, res) => {
  try {
    console.log("newJournal");
    const newJournal = req.body;
    console.log(newJournal);
    db.addJournal(newJournal)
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

export const deleteJournalById = (req, res) => {
  try {
    const id = req.params.id;
    db.deleteJournalById(id)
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

export const updateJournal = (req, res) => {
  try {
    const updatedJournal = req.body;
    const id = req.params.id;
    db.updateJournalById(id, updatedJournal)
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

export const getJournalById = (req, res) => {
  try {
    const id = req.params.id;
    db.getJournalById(id)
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

export const getAllJournals = (req, res) => {
  try {
    db.getAllJournals()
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
