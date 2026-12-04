import Student from "../models/Student";

const registerStudent = async (req, res) => {
  try {
    const { name, email } = req.body;

    if (!name || !email) {
      return res.status(400).json({
        success: false,
        message: "Name and email are required"
      });
    }

    const student = new Student({
      name: name.trim(),
      email : email.trim().toLowerCase()        
    });

    await student.save();

    return res.status(201).json({
      success: true,
      message: "Student saved successfully",
      data: {
        id: student._id,
        name: student.name,
        email: student.email
      }
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

export { registerStudent };