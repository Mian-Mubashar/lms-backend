const {
  Enrollment,
  Assignment,
  AssignmentSubmission,
  Quiz,
  QuizQuestion,
  QuizAttempt
} = require('../models');
const { calculateGrade } = require('./certificatePdf');

const roundScore = (value) => Math.round((Number(value) || 0) * 10) / 10;

/**
 * Resolves an attempt's score normalized to quiz.maxScore.
 * Legacy attempts stored raw summed question points without scaling.
 */
function resolveQuizAttemptScore(attempt, quizMaxScore, totalQuestionPoints) {
  const numericScore = Number(attempt?.score) || 0;
  const maxScore = Number(quizMaxScore) || 100;
  const qPoints = Number(totalQuestionPoints) || 0;

  if (attempt?.scaledToMax) {
    return roundScore(numericScore);
  }

  if (qPoints > 0 && maxScore > 0 && maxScore !== qPoints && numericScore <= qPoints) {
    return roundScore((numericScore / qPoints) * maxScore);
  }

  return roundScore(numericScore);
}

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

  const [submissions, attempts, questionTotalsAgg] = await Promise.all([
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
          .select('quizId score rawPoints totalQuestionPoints scaledToMax')
          .lean()
      : Promise.resolve([]),
    quizIds.length
      ? QuizQuestion.aggregate([
          { $match: { quizId: { $in: quizIds } } },
          { $group: { _id: '$quizId', totalPoints: { $sum: { $ifNull: ['$points', 1] } } } }
        ])
      : Promise.resolve([])
  ]);

  const quizPointsMap = new Map(
    questionTotalsAgg.map((item) => [item._id.toString(), Number(item.totalPoints) || 0])
  );
  const quizMaxMap = new Map(
    quizzes.map((q) => [q._id.toString(), Number(q.maxScore) || 100])
  );

  const submissionMap = new Map();
  for (const sub of submissions) {
    submissionMap.set(sub.assignmentId.toString(), sub);
  }

  const bestQuizScoreMap = new Map();
  for (const att of attempts) {
    const key = att.quizId.toString();
    const qMax = quizMaxMap.get(key) || 100;
    const qPoints = att.totalQuestionPoints || quizPointsMap.get(key) || 0;
    const resolved = resolveQuizAttemptScore(att, qMax, qPoints);
    const prev = bestQuizScoreMap.get(key);
    if (prev === undefined || resolved > prev) {
      bestQuizScoreMap.set(key, resolved);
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

module.exports = { recalculateCourseProgress, resolveQuizAttemptScore };
