// import httpClient from './httpClient'; // <--- Uncomment this when using real PHP Backend

/**
 * COMMUNICATION MODULE API
 * ------------------------------------------------
 * This file handles Notifications (Alerts) and Messages (Chat).
 * Currently, it uses Mock Data to simulate different views for Parents, Students, and Teachers.
 */

// =============================================================================
// 1. NOTIFICATIONS (Alerts)
// =============================================================================

/**
 * Fetch notifications based on the logged-in user's role.
 * 
 * Logic:
 * - Parents see: Fees, Attendance, School Events.
 * - Students see: Homework, Exam Dates, Results.
 * - Teachers see: Admin alerts, Deadlines.
 * 
 * @param {string} role - 'admin', 'teacher', 'student', or 'parent'
 */
export const getNotifications = async (role) => {
  console.log(`[Mock API] Fetching notifications for role: ${role}`);

  // --- REAL BACKEND LINK (PHP) ---
  // When using PHP, you don't need to pass the role here. 
  // The Backend knows who is logged in via the Token.
  // const response = await httpClient.get('/notifications.php');
  // return response.data;
  // -------------------------------

  return new Promise((resolve) => {
    setTimeout(() => {
      let data = [];

      // --- MOCK DATA LOGIC ---
      if (role === 'student') {
        data = [
          { id: 1, title: "Homework Due", msg: "Math Algebra worksheet due tomorrow.", type: "warning", date: "2h ago", isRead: false },
          { id: 2, title: "Exam Schedule", msg: "Final term datesheet released.", type: "info", date: "1d ago", isRead: true },
          { id: 3, title: "Library", msg: "Please return 'History of Science' book.", type: "alert", date: "3d ago", isRead: true }
        ];
      } 
      else if (role === 'parent') {
        data = [
          { id: 1, title: "Fee Invoice Generated", msg: "Invoice for April 2024 ($500) is now available.", type: "alert", date: "5h ago", isRead: false },
          { id: 2, title: "Absent Alert", msg: "Your child was marked absent today (First Period).", type: "warning", date: "Yesterday", isRead: true },
          { id: 3, title: "School Event", msg: "Annual Sports Day is scheduled for Friday.", type: "info", date: "2d ago", isRead: true }
        ];
      } 
      else if (role === 'teacher') {
        data = [
          { id: 1, title: "Marks Submission", msg: "Deadline to submit Class 9 results is approaching.", type: "warning", date: "1h ago", isRead: false },
          { id: 2, title: "Leave Approved", msg: "Your leave request for Monday has been approved.", type: "success", date: "2d ago", isRead: true }
        ];
      }
      else { // Admin
        data = [
          { id: 1, title: "System Backup", msg: "Daily database backup completed successfully.", type: "success", date: "10m ago", isRead: false },
          { id: 2, title: "New Registration", msg: "New teacher registration request pending approval.", type: "info", date: "1h ago", isRead: false },
          { id: 3, title: "Server Load", msg: "Server usage is high (85%).", type: "alert", date: "4h ago", isRead: true }
        ];
      }

      resolve(data);
    }, 600); // Simulate network delay
  });
};


// =============================================================================
// 2. MESSAGES (Inbox / Chat)
// =============================================================================

/**
 * Fetch the list of conversation threads (Inbox).
 * 
 * Logic:
 * - Parents usually chat with Teachers or Admin.
 * - Teachers chat with Parents or Admin.
 * 
 * @param {string} role 
 */
export const getMessageThreads = async (role) => {
  console.log(`[Mock API] Fetching inbox threads for role: ${role}`);

  // --- REAL BACKEND LINK (PHP) ---
  // const response = await httpClient.get('/messages/get_threads.php');
  // return response.data;
  // -------------------------------

  return new Promise((resolve) => {
    setTimeout(() => {
      let data = [];

      if (role === 'parent') {
        data = [
          { 
            id: '101', 
            name: "Ms. Sarah (Class Teacher)", 
            role: "Teacher", 
            msg: "Regarding John's progress in Math...", 
            time: "10:30 AM", 
            unread: 1, 
            avatar: "https://i.pravatar.cc/150?u=20" 
          },
          { 
            id: '102', 
            name: "Admin Office", 
            role: "Admin", 
            msg: "Your leave application has been received.", 
            time: "Yesterday", 
            unread: 0, 
            avatar: null 
          }
        ];
      } 
      else if (role === 'teacher') {
        data = [
          { 
            id: '201', 
            name: "Mr. Ali (John's Parent)", 
            role: "Parent", 
            msg: "Is the school open tomorrow due to rain?", 
            time: "09:15 AM", 
            unread: 2, 
            avatar: "https://i.pravatar.cc/150?u=30" 
          },
          { 
            id: '202', 
            name: "Principal", 
            role: "Admin", 
            msg: "Staff meeting at 2 PM in the main hall.", 
            time: "Yesterday", 
            unread: 0, 
            avatar: null 
          }
        ];
      }
      else { // Admin
        data = [
          { id: '301', name: "Staff Group", role: "Group", msg: "Holiday announcement drafted.", time: "11:00 AM", unread: 5, avatar: null },
          { id: '302', name: "IT Support", role: "System", msg: "Server maintenance scheduled.", time: "Mon", unread: 0, avatar: null }
        ];
      }

      resolve(data);
    }, 600);
  });
};

// =============================================================================
// 3. SEND MESSAGE
// =============================================================================

/**
 * Send a new message to a specific thread or user.
 * @param {object} messageData - { receiverId, content }
 */
export const sendMessage = async (messageData) => {
  console.log("[Mock API] Sending message:", messageData);

  // --- REAL BACKEND LINK (PHP) ---
  // const response = await httpClient.post('/messages/send.php', messageData);
  // return response.data;
  // -------------------------------

  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, message: "Message sent successfully" });
    }, 500);
  });
};

const communicationApi = {
  getNotifications,
  getMessageThreads,
  sendMessage
};

export default communicationApi;