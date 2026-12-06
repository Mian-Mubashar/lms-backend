const {
  Enrollment,
  Assignment,
  AssignmentSubmission,
  Quiz,
  QuizAttempt
} = require('../models');

/**
 * Recalculates a student's course progress & completion eligibility from their
 * submitted assignments and attempted quizzes, persisting changes if needed.
 */
async function recalculateCourseProgress(studentId, courseId, existingEnrollment = null) {
  const enrollment =
    existingEnrollment || (await Enrollment.findOne({ studentId, courseId }));

  if (!enrollment) {
    return null;
  }

  const [assignments, quizzes] = await Promise.all([
    Assignment.find({ courseId }).select('_id').lean(),
    Quiz.find({ courseId }).select('_id').lean()
  ]);

  const assignmentIds = assignments.map((a) => a._id);
  const quizIds = quizzes.map((q) => q._id);

  const [completedAssignmentIds, completedQuizIds] = await Promise.all([
    assignmentIds.length
      ? AssignmentSubmission.distinct('assignmentId', {
          studentId,
          assignmentId: { $in: assignmentIds }
        })
      : Promise.resolve([]),
    quizIds.length
      ? QuizAttempt.distinct('quizId', {
          studentId,
          quizId: { $in: quizIds }
        })
      : Promise.resolve([])
  ]);

  const totalAssignments = assignmentIds.length;
  const totalQuizzes = quizIds.length;
  const completedAssignments = completedAssignmentIds.length;
  const completedQuizzes = completedQuizIds.length;

  const totalRequired = totalAssignments + totalQuizzes;
  const totalCompleted = completedAssignments + completedQuizzes;
  const progress =
    totalRequired > 0
      ? Math.min(100, Math.round((totalCompleted / totalRequired) * 100))
      : 0;
  const eligible =
    totalRequired > 0 &&
    completedAssignments >= totalAssignments &&
    completedQuizzes >= totalQuizzes;

  if (enrollment.progress !== progress || Boolean(enrollment.completed) !== eligible) {
    enrollment.progress = progress;
    enrollment.completed = eligible;
    await enrollment.save();
  }

  return {
    eligible,
    progress,
    summary: {
      completedAssignments,
      totalAssignments,
      completedQuizzes,
      totalQuizzes
    }
  };
}

module.exports = { recalculateCourseProgress };
