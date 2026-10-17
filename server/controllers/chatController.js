import mongoose from 'mongoose';
import Message from '../models/Message.js';
import User from '../models/User.js';

const toClient = (m) => ({
  id: String(m._id),
  senderId: m.senderId,
  receiverId: m.receiverId,
  text: m.text,
  image: m.image,
  isRead: m.isRead,
  timestamp: m.timestamp,
  createdAt: m.createdAt,
});

const previewOf = (m) => m.text || (m.image ? '📷 Photo' : '');

// People you can chat with, with last message and unread count
export async function getContacts(req, res) {
  try {
    const me = req.user.id;

    const users = await User.find({ _id: { $ne: req.user._id }, role: { $ne: 'admin' } })
      .select('name organization role verified userType budget lifestyle avatar')
      .lean();

    const msgs = await Message.find({ $or: [{ senderId: me }, { receiverId: me }] })
      .sort({ createdAt: -1 })
      .lean();

    const info = {};
    for (const m of msgs) {
      const other = m.senderId === me ? m.receiverId : m.senderId;
      if (!info[other]) {
        info[other] = { lastMessage: previewOf(m), lastMessageAt: m.createdAt, unreadCount: 0 };
      }
      if (m.receiverId === me && !m.isRead) info[other].unreadCount += 1;
    }

    const contacts = users.map((u) => ({
      id: String(u._id),
      name: u.name,
      avatar: u.avatar,
      organization: u.organization,
      role: u.role,
      verified: u.verified,
      userType: u.userType,
      budget: u.budget,
      lifestyle: u.lifestyle,
      lastMessage: info[String(u._id)]?.lastMessage || '',
      lastMessageAt: info[String(u._id)]?.lastMessageAt || null,
      unreadCount: info[String(u._id)]?.unreadCount || 0,
    }));

    contacts.sort((a, b) => {
      if (a.lastMessageAt && b.lastMessageAt) return new Date(b.lastMessageAt) - new Date(a.lastMessageAt);
      if (a.lastMessageAt) return -1;
      if (b.lastMessageAt) return 1;
      return a.name.localeCompare(b.name);
    });

    res.json(contacts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// Full conversation with one person (also marks their messages as read)
export async function getConversation(req, res) {
  try {
    const me = req.user.id;
    const other = req.params.receiverId;

    const msgs = await Message.find({
      $or: [
        { senderId: me, receiverId: other },
        { senderId: other, receiverId: me },
      ],
    })
      .sort({ createdAt: 1 })
      .lean();

    const result = await Message.updateMany(
      { senderId: other, receiverId: me, isRead: false },
      { isRead: true }
    );
    if (result.modifiedCount) {
      req.app.get('io')?.to(other).emit('messages_read', { by: me });
    }

    res.json(msgs.map((m) => toClient({ ...m, isRead: m.receiverId === me ? true : m.isRead })));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export async function sendMessage(req, res) {
  try {
    const me = req.user.id;
    const { receiverId, text = '', image = null } = req.body;

    if (!receiverId || !mongoose.isValidObjectId(receiverId)) {
      return res.status(400).json({ error: 'A valid receiver is required' });
    }
    if (String(receiverId) === me) {
      return res.status(400).json({ error: 'You cannot message yourself' });
    }
    if (!text.trim() && !image) {
      return res.status(400).json({ error: 'Message cannot be empty' });
    }
    if (!(await User.exists({ _id: receiverId }))) {
      return res.status(404).json({ error: 'Receiver not found' });
    }

    const msg = await Message.create({
      senderId: me,
      receiverId: String(receiverId),
      text: text.trim(),
      image,
    });

    const payload = toClient(msg);

    // Deliver instantly to the receiver if they are online
    req.app.get('io')?.to(String(receiverId)).emit('receive_message', payload);

    res.status(201).json(payload);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export async function markRead(req, res) {
  try {
    const me = req.user.id;
    const other = req.params.senderId;

    const result = await Message.updateMany(
      { senderId: other, receiverId: me, isRead: false },
      { isRead: true }
    );
    if (result.modifiedCount) {
      req.app.get('io')?.to(other).emit('messages_read', { by: me });
    }
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}