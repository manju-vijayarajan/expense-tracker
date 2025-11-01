export const addTransaction = async (req, res) => {
  try {
    console.log("📥 Received data:", req.body); // 👈 Add this line

    const { text, amount } = req.body;
    if (!text || amount === undefined) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newTransaction = await Transaction.create({ text, amount });
    console.log("✅ Saved to MongoDB:", newTransaction); // 👈 Add this line

    res.status(201).json(newTransaction);
  } catch (err) {
    console.error("❌ Error adding transaction:", err);
    res.status(500).json({ message: "Server Error" });
  }
};
