
import express from "express";
import Ticket from "../models/Ticket.js";
import protect from "../middleware/auth.js";

const router = express.Router();

// Protect all ticket APIs
router.use(protect);

// GET ALL TICKETS
router.get("/", async (req, res) => {
  try {
    const tickets = await Ticket.find({
      createdBy: req.userId
    }).sort({ createdAt: -1 });

    res.json(tickets);

  } catch (error) {
    res.status(500).json({
      message: "Unable to fetch tickets"
    });
  }
});

// CREATE TICKET
router.post("/", async (req, res) => {
  try {
    const {
      title,
      description,
      category,
      priority
    } = req.body;

    if (!title?.trim() || !description?.trim()) {
      return res.status(400).json({
        message: "Title and description are required"
      });
    }

    const ticket = await Ticket.create({
      title,
      description,
      category,
      priority,
      createdBy: req.userId
    });

    res.status(201).json(ticket);

  } catch (error) {
    res.status(500).json({
      message: "Ticket creation failed"
    });
  }
});

// UPDATE TICKET
router.patch("/:id", async (req, res) => {
  try {
    const allowedFields = [
      "title",
      "description",
      "category",
      "priority",
      "status"
    ];

    const updates = Object.fromEntries(
      Object.entries(req.body).filter(
        ([key]) => allowedFields.includes(key)
      )
    );

    const ticket = await Ticket.findOneAndUpdate(
      {
        _id: req.params.id,
        createdBy: req.userId
      },
      updates,
      {
        new: true,
        runValidators: true
      }
    );

    if (!ticket) {
      return res.status(404).json({
        message: "Ticket not found"
      });
    }

    res.json(ticket);

  } catch (error) {
    res.status(500).json({
      message: "Ticket update failed"
    });
  }
});

// DELETE TICKET
router.delete("/:id", async (req, res) => {
  try {
    const ticket = await Ticket.findOneAndDelete({
      _id: req.params.id,
      createdBy: req.userId
    });

    if (!ticket) {
      return res.status(404).json({
        message: "Ticket not found"
      });
    }

    res.json({
      message: "Ticket deleted successfully"
    });

  } catch (error) {
    res.status(500).json({
      message: "Ticket deletion failed"
    });
  }
});

export default router;
