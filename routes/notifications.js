const express = require('express');
const { authenticate, authorize } = require('../middleware/auth');
const { Notification, User } = require('../models');

const router = express.Router();
router.use(authenticate);

router.post('/broadcast', authorize('admin'), async (req, res) => {
  try {
    const title = String(req.body.title || '').trim();
    const message = String(req.body.message || '').trim();
    const audience = String(req.body.audience || 'all_users').trim().toLowerCase();
    const type = String(req.body.type || 'info').trim().toLowerCase();

    if (!title || !message) {
      return res.status(400).json({ message: 'Title and message are required' });
    }

    const userFilter =
      audience === 'teachers'
        ? { role: 'teacher' }
        : audience === 'students'
        ? { role: 'student' }
        : {};

    const recipients = await User.find(userFilter).select('_id').lean();
    if (!recipients.length) {
      return res.status(404).json({ message: 'No matching users found for selected audience' });
    }

    const docs = recipients.map((recipient) => ({
      userId: recipient._id,
      title: title.slice(0, 140),
      message: message.slice(0, 2000),
      type: ['info', 'warning', 'success', 'announcement'].includes(type) ? type : 'info',
      read: false
    }));

    await Notification.insertMany(docs);

    const io = req.app.get('io');
    if (io && typeof io.to === 'function') {
      recipients.forEach((recipient) => {
        io.to(`user-${recipient._id.toString()}`).emit('notification', { title, message, type });
      });
    }

    res.status(201).json({
      message: `Notification sent to ${recipients.length} user(s)`,
      recipientCount: recipients.length
    });
  } catch (error) {
    console.error('Broadcast notification error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

router.get('/', async (req, res) => {
  try {
    const filter = { userId: req.user.id };
    if (req.query.unreadOnly === 'true') filter.read = false;
    const notifications = await Notification.find(filter).sort({ createdAt: -1 }).limit(50).lean();
    res.json({ notifications: notifications.map((n) => ({ ...n, id: n._id.toString(), _id: undefined, userId: n.userId.toString() })) });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

router.put('/:id/read', async (req, res) => {
  try {
    await Notification.updateOne({ _id: req.params.id, userId: req.user.id }, { $set: { read: true } });
    res.json({ message: 'Notification marked as read' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

router.put('/read-all', async (req, res) => {
  try {
    await Notification.updateMany({ userId: req.user.id, read: false }, { $set: { read: true } });
    res.json({ message: 'All notifications marked as read' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    await Notification.deleteOne({ _id: req.params.id, userId: req.user.id });
    res.json({ message: 'Notification deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;

