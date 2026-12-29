import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ["income", "expense"],
      required: [true, "Transaction type is required"],
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      trim: true,
    },
    amount: {
      type: Number,
      required: [true, "Amount is required"],
      min: [0.01, "Amount must be greater than 0"],
    },
    date: {
      type: Date,
      default: Date.now,
    },
    paymentMethod: {
      type: String,
      enum: ["cash", "bank_transfer", "upi", "card", "cheque", "other"],
      default: "bank_transfer",
    },
    description: {
      type: String,
      trim: true,
      default: "",
    },
    // Optional link back to the sale/purchase that generated this transaction
    referenceType: {
      type: String,
      enum: ["sale", "purchase", "payroll", "manual"],
      default: "manual",
    },
    referenceId: {
      type: mongoose.Schema.Types.ObjectId,
      default: null,
    },
    business: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Business",
    },
  },
  { timestamps: true }
);

transactionSchema.index({ category: "text", description: "text" });

const Transaction = mongoose.model("Transaction", transactionSchema);

export default Transaction;
