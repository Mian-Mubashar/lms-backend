const express = require('express');
const fs = require('fs');
const path = require('path');
const multer = require('multer');
const { authenticate, authorize } = require('../middleware/auth');
const {
  User,
  Course,
  Enrollment,
  CourseMaterial,
  Assignment,
  AssignmentSubmission,
  Quiz,
  QuizQuestion,
  QuizAttempt,
  Attendance,
  Feedback,
  Notification,
  PasswordReset,
  TeacherApplication
} = require('../models');

const router = express.Router();

const avatarUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (file.mimetype && file.mimetype.startsWith('image/')) {
      cb(null, true);
      return;
    }
    cb(new Error('Only image files are allowed'));
  }
});

const mapUser = (user) => ({
  ...user,
  id: user._id.toString(),
  _id: undefined
});

const deleteAvatarFile = (avatarPath) => {
  if (!avatarPath || /^https?:\/\//i.test(avatarPath) || /^data:/i.test(avatarPath)) return;
  try {
    const normalized = avatarPath.replace(/\\/g, '/');
    const fullPath = path.join(process.cwd(), normalized);
    if (fs.existsSync(fullPath)) {
      fs.unlinkSync(fullPath);
    }
  } catch (err) {
    console.warn('Failed to delete avatar file:', err.message);
  }
};

router.use(authenticate);

router.get('/', authorize('admin'), async (req, res) => {
  try {
    const { role, search } = req.query;
    const filter = {};

    if (role) {
      filter.role = role;
    }

    if (search) {
      const rx = new RegExp(search, 'i');
      filter.$or = [{ firstName: rx }, { lastName: rx }, { email: rx }];
    }

    const users = await User.find(filter)
      .select('email firstName lastName role avatar createdAt')
      .sort({ createdAt: -1 })
      .lean();
    res.json({ users: users.map(mapUser) });
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

router.post('/:id/avatar', (req, res, next) => {
  avatarUpload.single('avatar')(req, res, (err) => {
    if (err) {
      return res.status(400).json({ message: err.message || 'Invalid image upload' });
    }
    next();
  });
}, async (req, res) => {
  try {
    if (req.user.role !== 'admin' && req.user.id !== req.params.id) {
      return res.status(403).json({ message: 'Access denied' });
    }

    if (!req.file) {
      return res.status(400).json({ message: 'No image uploaded' });
    }

    const existing = await User.findById(req.params.id);
    if (!existing) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (existing.avatar) {
      deleteAvatarFile(existing.avatar);
    }

    let avatarData = '';
    if (req.file.buffer) {
      const mime = req.file.mimetype || 'image/jpeg';
      avatarData = `data:${mime};base64,${req.file.buffer.toString('base64')}`;
    } else if (req.file.path) {
      avatarData = req.file.path.replace(/\\/g, '/');
    }

    existing.avatar = avatarData;
    await existing.save();

    res.json({
      message: 'Profile photo updated',
      user: mapUser(existing.toObject())
    });
  } catch (error) {
    console.error('Upload avatar error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

router.delete('/:id/avatar', async (req, res) => {
  try {
    if (req.user.role !== 'admin' && req.user.id !== req.params.id) {
      return res.status(403).json({ message: 'Access denied' });
    }

    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (user.avatar) {
      deleteAvatarFile(user.avatar);
      user.avatar = null;
      await user.save();
    }

    res.json({
      message: 'Profile photo removed',
      user: mapUser(user.toObject())
    });
  } catch (error) {
    console.error('Remove avatar error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    if (req.user.role !== 'admin' && req.user.id !== req.params.id) {
      return res.status(403).json({ message: 'Access denied' });
    }

    const user = await User.findById(req.params.id)
      .select('email firstName lastName role avatar createdAt')
      .lean();
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json({ user: mapUser(user) });
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

const VALID_ROLES = new Set(['admin', 'teacher', 'student']);

router.put('/:id', async (req, res) => {
  try {
    if (req.user.role !== 'admin' && req.user.id !== req.params.id) {
      return res.status(403).json({ message: 'Access denied' });
    }

    const existing = await User.findById(req.params.id).select('_id email role').lean();
    if (!existing) {
      return res.status(404).json({ message: 'User not found' });
    }

    const { firstName, lastName, avatar, email, role } = req.body;
    const updates = {};

    if (firstName !== undefined) {
      const trimmed = String(firstName).trim();
      if (!trimmed) {
        return res.status(400).json({ message: 'First name is required' });
      }
      updates.firstName = trimmed;
    }

    if (lastName !== undefined) {
      const trimmed = String(lastName).trim();
      if (!trimmed) {
        return res.status(400).json({ message: 'Last name is required' });
      }
      updates.lastName = trimmed;
    }

    if (avatar !== undefined) {
      updates.avatar = avatar || null;
    }

    if (email !== undefined) {
      if (req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Only admins can update user email' });
      }
      const normalizedEmail = String(email).trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
        return res.status(400).json({ message: 'Please enter a valid email address' });
      }
      if (normalizedEmail !== existing.email.toLowerCase()) {
        const duplicate = await User.findOne({
          email: normalizedEmail,
          _id: { $ne: req.params.id }
        }).select('_id').lean();
        if (duplicate) {
          return res.status(400).json({ message: 'Email is already in use' });
        }
      }
      updates.email = normalizedEmail;
    }

    if (role !== undefined) {
      if (req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Only admins can update user roles' });
      }
      const normalizedRole = String(role).trim().toLowerCase();
      if (!VALID_ROLES.has(normalizedRole)) {
        return res.status(400).json({ message: 'Invalid role selected' });
      }
      if (req.user.id === req.params.id && normalizedRole !== 'admin') {
        return res.status(400).json({ message: 'You cannot change your own admin role' });
      }
      updates.role = normalizedRole;
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ message: 'No fields to update' });
    }

    const user = await User.findByIdAndUpdate(req.params.id, { $set: updates }, { new: true })
      .select('email firstName lastName role avatar createdAt')
      .lean();

    res.json({ message: 'User updated successfully', user: mapUser(user) });
  } catch (error) {
    console.error('Update user error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

const deleteCoursesCascade = async (courseIds) => {
  if (!courseIds.length) return;

  const [assignments, quizzes] = await Promise.all([
    Assignment.find({ courseId: { $in: courseIds } }).select('_id').lean(),
    Quiz.find({ courseId: { $in: courseIds } }).select('_id').lean()
  ]);

  const assignmentIds = assignments.map((item) => item._id);
  const quizIds = quizzes.map((item) => item._id);

  await Promise.all([
    assignmentIds.length ? AssignmentSubmission.deleteMany({ assignmentId: { $in: assignmentIds } }) : Promise.resolve(),
    quizIds.length ? QuizQuestion.deleteMany({ quizId: { $in: quizIds } }) : Promise.resolve(),
    quizIds.length ? QuizAttempt.deleteMany({ quizId: { $in: quizIds } }) : Promise.resolve(),
    Assignment.deleteMany({ courseId: { $in: courseIds } }),
    Quiz.deleteMany({ courseId: { $in: courseIds } }),
    Enrollment.deleteMany({ courseId: { $in: courseIds } }),
    CourseMaterial.deleteMany({ courseId: { $in: courseIds } }),
    Attendance.deleteMany({ courseId: { $in: courseIds } }),
    Feedback.deleteMany({ courseId: { $in: courseIds } }),
    Course.deleteMany({ _id: { $in: courseIds } })
  ]);
};

router.delete('/:id', authorize('admin'), async (req, res) => {
  try {
    if (req.user.id === req.params.id) {
      return res.status(400).json({ message: 'You cannot delete your own account' });
    }

    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (user.avatar) {
      deleteAvatarFile(user.avatar);
    }

    const instructorCourses = await Course.find({ instructorId: user._id }).select('_id').lean();
    await deleteCoursesCascade(instructorCourses.map((c) => c._id));

    await Promise.all([
      Enrollment.deleteMany({ studentId: user._id }),
      AssignmentSubmission.deleteMany({ studentId: user._id }),
      QuizAttempt.deleteMany({ studentId: user._id }),
      Attendance.deleteMany({ studentId: user._id }),
      Feedback.deleteMany({ studentId: user._id }),
      Notification.deleteMany({ userId: user._id }),
      TeacherApplication.deleteMany({ userId: user._id }),
      PasswordReset.deleteMany({ email: user.email }),
      user.deleteOne()
    ]);

    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    console.error('Delete user error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
