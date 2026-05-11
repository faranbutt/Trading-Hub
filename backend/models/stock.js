import mongoose from "mongoose";

const stockSchema = new mongoose.Schema({
  symnbol: {
    type: String,
    required: true,
    unique: true,
  },
  comapnyName: {
    type: String,
    required: true,
  },
  iconUrl: {
    type: String,
    required: true,
  },
  lastDayTradedPrice: {
    type: String,
    required: true,
  },
  currentPrice: {
    type: String,
    required: true,
  },
  dayTimeSeries: {
    type: [Object],
    default: [],
  },
  tenMinTimeSeries: {
    type: [Object],
    default: [],
  },
});

const stock = mongoose.model("Stock", stockSchema);
export default stock;
