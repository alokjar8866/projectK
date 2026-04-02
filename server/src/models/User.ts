import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },
    phone: { type: String, required: true },
    role: {
      type: String,
      enum: ["user", "helper", "admin"],
      default: "user",
    },
    vehicleInfo: {
      type: { type: String },      // e.g. "Car", "Bike", "Truck"
      model: { type: String },
      plateNumber: { type: String },
    },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const UserModel = mongoose.model("User",UserSchema);