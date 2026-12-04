
import { useState } from 'react';
import Navbar from '../components/Navbar';

// DEMO USER
// Change the role manually to test different users.
// Real authentication will be connected later.

const CURRENT_USER = {
  id: 'principal-1',
  name: 'Demo Principal',
  role: 'Principal',
};

const initialThreads = [
  {
    id: 1,
    subject: 'Meal quality',
    message: 'Please improve the quality of the vegetables served.',
    createdById: 'parent-1',
    createdBy: 'Demo Parent',
    role: 'Parent',
    audience: 'Principal',
    date: '2026-11-06',
    replies: [
      {
        id: 101,
        author: 'Principal',
        role: 'Principal',
        message:
          'Thank you for your feedback. We will discuss this with the supplier.',
        date: '2026-11-06',
      },
    ],
  },
  {
    id: 2,
    subject: 'Meal quantity',
    message: 'Please check the meal portions.',
    createdById: 'parent-2',
    createdBy: 'Another Parent',
    role: 'Parent',
    audience: 'Principal',
    date: '2026-11-05',
    replies: [],
  },
  {
    id: 3,
    subject: 'Supplier recommendation',
    message: 'Please provide fresh vegetables for the meals.',
    createdById: 'teacher-1',
    createdBy: 'Demo Teacher',
    role: 'Teacher',
    audience: 'Teacher',
    date: '2026-11-05',
    replies: [],
  },
  {
    id: 4,
    subject: 'Food delivery',
    message: 'Please deliver the meals on time.',
    createdById: 'supplier-1',
    createdBy: 'Demo Supplier',
    role: 'Supplier',
    audience: 'Supplier',
    date: '2026-11-04',
    replies: [],
  },
];

function CommentsSuggestions() {
  const [threads, setThreads] = useState(initialThreads);
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [targetRole, setTargetRole] = useState('Teacher');
  const [replyInputs, setReplyInputs] = useState({});

  // Display comments according to the current demo user's role.
  const visibleThreads = threads.filter((thread) => {
    if (
      CURRENT_USER.role === 'Admin' ||
      CURRENT_USER.role === 'Principal'
    ) {
      return true;
    }

    if (CURRENT_USER.role === 'Parent') {
      return thread.createdById === CURRENT_USER.id;
    }

    if (CURRENT_USER.role === 'Teacher') {
      return (
        thread.createdById === CURRENT_USER.id ||
        thread.audience === 'Teacher'
      );
    }

    if (CURRENT_USER.role === 'Supplier') {
      return (
        thread.createdById === CURRENT_USER.id ||
        thread.audience === 'Supplier'
      );
    }

    if (CURRENT_USER.role === 'Nutrition Officer') {
      return (
        thread.createdById === CURRENT_USER.id ||
        thread.audience === 'Nutrition Officer'
      );
    }

    return false;
  });

  // Submit a new comment or recommendation.
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!subject.trim() || !message.trim()) {
      alert('Please enter both a subject and a message.');
      return;
    }

    let audience = CURRENT_USER.role;

    if (CURRENT_USER.role === 'Parent') {
      audience = 'Principal';
    } else if (CURRENT_USER.role === 'Principal') {
      audience = targetRole;
    } else if (CURRENT_USER.role === 'Admin') {
      audience = 'All';
    }

    const newThread = {
      id: Date.now(),
      subject: subject.trim(),
      message: message.trim(),
      createdById: CURRENT_USER.id,
      createdBy: CURRENT_USER.name,
      role: CURRENT_USER.role,
      audience,
      date: new Date().toISOString().slice(0, 10),
      replies: [],
    };

    setThreads((previous) => [newThread, ...previous]);

    setSubject('');
    setMessage('');

    alert('Your comment has been submitted.');
  };

  // Add a reply.
  const handleReply = (threadId) => {
    const replyMessage = replyInputs[threadId];

    if (!replyMessage || !replyMessage.trim()) {
      alert('Please enter a reply.');
      return;
    }

    const newReply = {
      id: Date.now(),
      author: CURRENT_USER.name,
      role: CURRENT_USER.role,
      message: replyMessage.trim(),
      date: new Date().toISOString().slice(0, 10),
    };

    setThreads((previous) =>
      previous.map((thread) =>
        thread.id === threadId
          ? {
              ...thread,
              replies: [...thread.replies, newReply],
            }
          : thread
      )
    );

    setReplyInputs((previous) => ({
      ...previous,
      [threadId]: '',
    }));

    alert('Reply added successfully.');
  };

  return (
    <>
      {/* Navigation bar */}
      <Navbar />

      <div className="container py-4">

        {/* Page heading */}
        <div className="mb-4">
          <h2>Comments & Suggestions</h2>

          <p>
            Share feedback and recommendations to help improve
            the school meal programme.
          </p>

          <span className="badge bg-success">
            Logged in as: {CURRENT_USER.name} ({CURRENT_USER.role})
          </span>
        </div>

        {/* Submit Comment Form */}
        <div className="card shadow-sm mb-4">
          <div className="card-body p-4">

            <h4 className="mb-3">
              {CURRENT_USER.role === 'Principal'
                ? 'Add a Recommendation'
                : 'Submit a Comment or Suggestion'}
            </h4>

            <form onSubmit={handleSubmit}>

              <div className="mb-3">
                <label className="form-label">
                  Subject
                </label>

                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter the subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  required
                />
              </div>

              {CURRENT_USER.role === 'Principal' && (
                <div className="mb-3">
                  <label className="form-label">
                    Send recommendation to
                  </label>

                  <select
                    className="form-select"
                    value={targetRole}
                    onChange={(e) => setTargetRole(e.target.value)}
                  >
                    <option value="Teacher">Teachers</option>
                    <option value="Supplier">Suppliers</option>
                    <option value="Nutrition Officer">
                      Nutrition Officer
                    </option>
                  </select>
                </div>
              )}

              <div className="mb-3">
                <label className="form-label">
                  Message
                </label>

                <textarea
                  className="form-control"
                  rows="4"
                  placeholder="Write your comment or suggestion..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                />
              </div>

              <button type="submit" className="btn btn-success">
                Submit
              </button>

            </form>
          </div>
        </div>

        {/* Display Comments */}
        <h4 className="mb-3">
          Comments and Suggestions
        </h4>

        {visibleThreads.length === 0 ? (
          <div className="alert alert-info">
            No comments or suggestions are available.
          </div>
        ) : (
          visibleThreads.map((thread) => (
            <div className="card shadow-sm mb-3" key={thread.id}>
              <div className="card-body p-4">

                <div className="d-flex justify-content-between flex-wrap gap-2">
                  <h5>{thread.subject}</h5>

                  <small className="text-muted">
                    {thread.date}
                  </small>
                </div>

                <p className="mb-2">
                  {thread.message}
                </p>

                <small className="text-muted">
                  Submitted by: {thread.createdBy} ({thread.role})
                </small>

                <hr />

                <h6>Replies</h6>

                {thread.replies
                  .filter((reply) => {
                    if (CURRENT_USER.role === 'Parent') {
                      return reply.role === 'Principal';
                    }

                    return true;
                  })
                  .map((reply) => (
                    <div
                      className="bg-light rounded p-3 mb-2"
                      key={reply.id}
                    >
                      <div className="d-flex justify-content-between flex-wrap">
                        <strong>
                          {reply.author} ({reply.role})
                        </strong>

                        <small className="text-muted">
                          {reply.date}
                        </small>
                      </div>

                      <p className="mb-0 mt-2">
                        {reply.message}
                      </p>
                    </div>
                  ))}

                {thread.replies.length === 0 && (
                  <p className="text-muted">
                    No replies yet.
                  </p>
                )}

                {/* Principal can reply */}
                {CURRENT_USER.role === 'Principal' && (
                  <div className="mt-3">

                    <label className="form-label">
                      Write a reply
                    </label>

                    <textarea
                      className="form-control mb-2"
                      rows="2"
                      placeholder="Enter your reply..."
                      value={replyInputs[thread.id] || ''}
                      onChange={(e) =>
                        setReplyInputs((previous) => ({
                          ...previous,
                          [thread.id]: e.target.value,
                        }))
                      }
                    />

                    <button
                      type="button"
                      className="btn btn-success btn-sm"
                      onClick={() => handleReply(thread.id)}
                    >
                      Send Reply
                    </button>

                  </div>
                )}

              </div>
            </div>
          ))
        )}

      </div>
    </>
  );
}

export default CommentsSuggestions;
