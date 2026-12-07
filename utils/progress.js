const {
  Enrollment,
  Assignment,
  AssignmentSubmission,
  Quiz,
  QuizAttempt
} = require('../models');
const { calculateGrade } = require('./certificatePdf');

const roundScore = (value) => Math.round((Number(value) || 0) * 10) / 10;

/**
 * Recalculates a student's course progress, completion eligibility, and
 * marks/grade breakdown from submitted assignments and attempted quizzes.
 */
async function recalculateCourseProgress(studentId, courseId, existingEnrollment = null) {
  const enrollment =
    existingEnrollment || (await Enrollment.findOne({ studentId, courseId }));

  if (!enrollment) {
    return null;
  }

  const [assignments, quizzes] = await Promise.all([
    Assignment.find({ courseId }).select('_id maxScore').lean(),
    Quiz.find({ courseId }).select('_id maxScore').lean()
  ]);

  const assignmentIds = assignments.map((a) => a._id);
  const quizIds = quizzes.map((q) => q._id);

  const [submissions, attempts] = await Promise.all([
    assignmentIds.length
      ? AssignmentSubmission.find({
          studentId,
          assignmentId: { $in: assignmentIds }
        })
          .select('assignmentId score')
          .lean()
      : Promise.resolve([]),
    quizIds.length
      ? QuizAttempt.find({
          studentId,
          quizId: { $in: quizIds }
        })
          .select('quizId score')
          .lean()
      : Promise.resolve([])
  ]);

  const submissionMap = new Map();
  for (const sub of submissions) {
    const key = sub.assignmentId.toString();
    submissionMap.set(key, sub);
  }

  const bestQuizScoreMap = new Map();
  for (const att of attempts) {
    const key = att.quizId.toString();
    const numeric = Number(att.score) || 0;
    const prev = bestQuizScoreMap.get(key);
    if (prev === undefined || numeric > prev) {
      bestQuizScoreMap.set(key, numeric);
    }
  }

  const totalAssignments = assignments.length;
  const totalQuizzes = quizzes.length;
  const completedAssignments = submissionMap.size;
  const completedQuizzes = bestQuizScoreMap.size;

  let assignmentEarned = 0;
  let assignmentMax = 0;
  let gradedAssignments = 0;

  for (const a of assignments) {
    const sub = submissionMap.get(a._id.toString());
    if (sub && sub.score !== null && sub.score !== undefined) {
      gradedAssignments += 1;
      assignmentEarned += Number(sub.score) || 0;
      assignmentMax += Number(a.maxScore) || 100;
    }
  }

  let quizEarned = 0;
  let quizMax = 0;
  for (const q of quizzes) {
    const best = bestQuizScoreMap.get(q._id.toString());
    if (best !== undefined) {
      quizEarned += best;
      quizMax += Number(q.maxScore) || 100;
    }
  }

  const overallEarned = roundScore(assignmentEarned + quizEarned);
  const overallMax = roundScore(assignmentMax + quizMax);
  const overallPercentage =
    overallMax > 0
      ? Math.min(100, Math.round((overallEarned / overallMax) * 1000) / 10)
      : null;
  const grade = calculateGrade(overallPercentage);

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
    },
    marks: {
      completedAssignments,
      totalAssignments,
      gradedAssignments,
      assignmentEarned: roundScore(assignmentEarned),
      assignmentMax: roundScore(assignmentMax),
      totalQuizzes,
      quizEarned: roundScore(quizEarned),
      quizMax: roundScore(quizMax),
      overallEarned,
      overallMax,
      overallPercentage,
      grade
    }
  };
}

module.exports = { recalculateCourseProgress };
