import mongoose from "mongoose";
import Doodle from "../Model/Doodle.js";
import uploadDoodleImage from "../Services/imageService.js";

const VALID_REACTIONS = new Set(["heart", "wow", "laugh"]);
const AUTO_HIDE_REPORT_THRESHOLD = 5;

function formatDoodle(doc) {
  const baseUrl = (process.env.R2_PUBLIC_BASE_URL || "").replace(/\/+$/, "");

  return {
    id: doc._id,
    imageKey: doc.imageKey,
    imageUrl: baseUrl ? `${baseUrl}/${doc.imageKey}` : "",
    reactions: doc.reactions,
    status: doc.status,
    createdAt: doc.createdAt,
  };
}

async function getRandomDoodle(req, res, next) {
  try {
    const excludeIds = String(req.query.exclude || "")
      .split(",")
      .map((s) => s.trim())
      .filter((id) => mongoose.Types.ObjectId.isValid(id))
      .map((id) => new mongoose.Types.ObjectId(id));

    const matchStage = { status: "Approved" };
    if (excludeIds.length > 0) {
      matchStage._id = { $nin: excludeIds };
    }

    let [doodle] = await Doodle.aggregate([
      { $match: matchStage },
      { $sample: { size: 1 } },
    ]);

    // Fallback if user has excluded every approved doodle
    if (!doodle && excludeIds.length > 0) {
      [doodle] = await Doodle.aggregate([
        { $match: { status: "Approved" } },
        { $sample: { size: 1 } },
      ]);
    }

    if (!doodle) {
      return res
        .status(404)
        .json({ error: "No Approved doodles available yet" });
    }

    return res.json({ doodle: formatDoodle(doodle) });
  } catch (err) {
    return next(err);
  }
}

async function createDoodle(req, res, next) {
  try {
    if (!req.file || !req.file.buffer) {
      res.status(400).json({ error: "Doodle image is required" });
    }

    const imageKey = await uploadDoodleImage(req.file.buffer);
    const created = Doodle.create({
      imageKey,
      status: "Approved",
    });

    return res.status(201).json({ doodle: formatDoodle(created) });
  } catch (err) {
    next(err);
  }
}

async function reactToDoodle(req, res, next) {
  try {
    const { id } = req.params;
    const { type } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: "Invalid doodle ID" });
    }
    if (!VALID_REACTIONS.has(type)) {
      return res
        .status(400)
        .json({ error: "Reaction type must be heart, laugh, or wow" });
    }

    const updated = await Doodle.findOneAndUpdate(
      { _id: id, status: "Approved" },
      { $inc: { [`reactions.${type}`]: 1 } },
      { new: true },
    );

    if (!updated) {
      return res.status(404).json({ error: "Doodle not found" });
    }

    return res.json({ id: updated._id, reactions: updated.reactions });
  } catch (err) {
    return next(err);
  }
}

async function reportDoodle(req, res, next) {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: "Invalid doodle ID" });
    }

    const doc = await Doodle.findByIdAndUpdate(
      id,
      { $inc: { reportCount: 1 } },
      { new: true },
    );

    if (!doc) {
      return res.status(404).json({ error: "Doodle not found" });
    }

    if (
      doc.reportCount >= AUTO_HIDE_REPORT_THRESHOLD &&
      doc.status !== "hidden"
    ) {
      doc.status = "hidden";
      await doc.save();
    }

    return res.json({ reported: true, id: doc._id });
  } catch (err) {
    return next(err);
  }
}

async function getStats(req, res, next) {
  try {
    const [summary] = await Doodle.aggregate([
      { $match: { status: "Approved" } },
      {
        $group: {
          _id: null,
          totalDoodles: { $sum: 1 },
          totalHearts: { $sum: "$reactions.heart" },
          totalLaughs: { $sum: "$reactions.laugh" },
          totalWows: { $sum: "$reactions.wow" },
        },
      },
    ]);

    return res.json({
      totalDoodles: summary?.totalDoodles || 0,
      totalReactions:
        (summary?.totalHearts || 0) +
        (summary?.totalLaughs || 0) +
        (summary?.totalWows || 0),
      reactions: {
        heart: summary?.totalHearts || 0,
        laugh: summary?.totalLaughs || 0,
        wow: summary?.totalWows || 0,
      },
    });
  } catch (err) {
    return next(err);
  }
}

export { getRandomDoodle, createDoodle, reactToDoodle, reportDoodle, getStats };
