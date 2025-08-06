import * as db from "../db/dbHelper.js";
import { Store } from "../models/Store.js";

export const createStore = (req, res) => {
  try {
    const newStore2 = req.body;
    db.addStore(newStore2)
      .then((data) => {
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

export const deleteStoreById = (req, res) => {
  try {
    const id = req.params.id;
    db.deleteStoreById(id)
      .then((data) => {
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

export const deleteStoreByName = (req, res) => {
  try {
    const name = req.query.name;
    db.deleteStoreByName(name)
      .then((data) => {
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

export const updateStore = (req, res) => {
  try {
    const newStore = req.body;
    const id = req.params.id;
    db.updateStoreById(id, newStore)
      .then((data) => {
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

export const getStoreById = (req, res) => {
  try {
    const id = req.params.id;
    db.getStoreById(id)
      .then((data) => {
        console.log(data);
        res.writeHead(200, { "Content-Type": "application/json" });
        res.write(JSON.stringify(data));
        res.end();
      })
      .catch((err) => {
        console.log(err);
      });
  } catch (error) {
    res.status(500).json({
      error: "Server erro 2 2r",
    });
  }
};

export const getAllStore = (req, res) => {
  try {
    db.getAllStore()
      .then((data) => {
        console.log(data);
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
