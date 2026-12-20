import Student from "../models/Student.js";

// 1. Add Student
export const addStudent = async (req, res) => {
    try {
        const { name, email, phone, age, course } = req.body;

        const student = await Student.create({
            name,
            email,
            phone,
            age,
            course
        });

        res.status(201).json({
            success: true,
            message: "Student added successfully",
            student
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "This email already exists"
            });
        }

        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};


// 2. Get All Students
export const getStudents = async (req, res) => {
    try {
        const students = await Student.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: students.length,
            students
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// 3. Get Single Student
export const getStudent = async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        res.status(200).json({
            success: true,
            student
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: "Invalid student ID"
        });
    }
};


// 4. Update Student
export const updateStudent = async (req, res) => {
    try {
        const { name, email, phone, age, course } = req.body;

        const student = await Student.findByIdAndUpdate(
            req.params.id,
            {
                name,
                email,
                phone,
                age,
                course
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Student updated successfully",
            student
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "This email already belongs to another student"
            });
        }

        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};


// 5. Delete Student
export const deleteStudent = async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Student deleted successfully"
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: "Invalid student ID"
        });
    }
};