import mongoose from "mongoose";

const BreakdownRequestSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    helper: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
    breakdownType: {
      type: String,
      enum: ["flat_tire", "engine_failure", "fuel_shortage", "battery_dead", "locked_out", "other"],
      required: true,
    },
    description: { type: String },
    location: {
      lat: { type: Number, required: true },
      lng: { type: Number, required: true },
      address: { type: String },
    },
    status: {
      type: String,
      enum: ["pending", "accepted", "in_progress", "resolved", "cancelled"],
      default: "pending",
    },
  },
  { timestamps: true }
);

export const BreakdownModel = mongoose.model("BreakdownRequests",BreakdownRequestSchema);