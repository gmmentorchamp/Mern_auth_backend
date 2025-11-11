import User from "../models/User.js";

export const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });
    return res.json(user);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

export const setPaid = async (req, res) => {
  const { isPaid } = req.body;
  if (typeof isPaid !== "boolean") return res.status(400).json({ message: "isPaid must be boolean" });

  try {
    const user = await User.findByIdAndUpdate(req.user.id, { isPaid }, { new: true }).select("-password");
    return res.json(user);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};
