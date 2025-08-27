import * as db from "../db/dbHelper.js";

export const createDetail = (req, res) => {
  try {
    const newDetail = req.body;
    db.addDetail(newDetail)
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

export const deleteDetailById = (req, res) => {
  try {
    const id = req.params.id;
    db.deleteDetailById(id)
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

export const deleteDetailByArticle = (req, res) => {
  try {
    const article = req.query.article;
    db.deleteDetailByArticle(article)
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

export const updateDetail = (req, res) => {
  try {
    const updatedDetail = req.body;
    const id = req.params.id;
    db.updateDetailById(id, updatedDetail)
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

export const getDetailById = (req, res) => {
  try {
    const id = req.params.id;
    db.getDetailById(id)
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

export const getAllDetails = (req, res) => {
  try {
    db.getAllDetails()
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


export const getLenghtDetails = (req, res) =>{
   try {
    db.getLenghtDetails()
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
}