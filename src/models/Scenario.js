import mongoose from "mongoose";
import characterSchema from "./Character.js";
const { Schema } = mongoose;

const scenarioSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: false,
      ref: "User",
    },
    characters: [characterSchema],
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Scenario", scenarioSchema);
