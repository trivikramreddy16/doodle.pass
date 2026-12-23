import mongoose from "mongoose";

const doodleSchema = new mongoose.Schema(
  {
    imageKey: {
      type: String,
      required: true,
      trim: true,
    },
    reactions: {
      heart: { type: Number, default: 0, min: 0 },
      laugh: { type: Number, default: 0, min: 0 },
      wow: { type: Number, default: 0, min: 0 },
    },
    status: {
      type: String,
      enum: ["Approved", "Hidden"],
      default: "Approved",
      index: true,
    },
    reportCount: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  {
    timestamps: {
      createdAt: true,
      updatedAt: false,
    },
    toJSON: {
      virtuals: true,
    },
    toObject: {
      virtuals: true,
    },
  },
);

export default mongoose.model("Doodle", doodleSchema);
