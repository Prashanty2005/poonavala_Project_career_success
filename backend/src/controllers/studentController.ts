import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

// Initialize the Prisma Client
const prisma = new PrismaClient();

/**
 * @route   GET /api/students
 * @desc    Get all students
 * @access  Public
 */
export const getAllStudents = async (req: Request, res: Response): Promise<void> => {
  try {
    const students = await prisma.student.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });

    res.status(200).json({ success: true, data: students });
  } catch (error) {
    console.error('Error fetching students:', error);
    res.status(500).json({ success: false, message: 'Internal server error while fetching students.' });
  }
};

/**
 * @route   GET /api/students/alerts
 * @desc    Get only students with a 'HIGH' risk score
 * @access  Public
 */
export const getHighRiskStudents = async (req: Request, res: Response): Promise<void> => {
  try {
    const highRiskStudents = await prisma.student.findMany({
      where: {
        riskScore: 'HIGH',
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    res.status(200).json({ success: true, count: highRiskStudents.length, data: highRiskStudents });
  } catch (error) {
    console.error('Error fetching high risk students:', error);
    res.status(500).json({ success: false, message: 'Internal server error while fetching risk alerts.' });
  }
};

/**
 * @route   GET /api/students/:id
 * @desc    Get a specific student, including their nested Predictions and RiskFactors
 * @access  Public
 */
export const getStudentById = async (req: Request<{ id: string }>, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const student = await prisma.student.findUnique({
      where: { id },
      include: {
        predictions: {
          include: {
            riskFactors: true,
          },
          orderBy: {
            createdAt: 'desc', // Return the most recent prediction first
          },
        },
      },
    });

    if (!student) {
      res.status(404).json({ success: false, message: 'Student not found.' });
      return;
    }

    res.status(200).json({ success: true, data: student });
  } catch (error) {
    console.error(`Error fetching student ${req.params.id}:`, error);
    res.status(500).json({ success: false, message: 'Internal server error while fetching the student profile.' });
  }
};
