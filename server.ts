import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import Database from "better-sqlite3";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbPath = process.env.DATABASE_PATH || "community.db";
const db = new Database(dbPath);

// Helper to add columns safely
const addColumnSafely = (table: string, column: string, type: string) => {
  try {
    db.prepare(`ALTER TABLE ${table} ADD COLUMN ${column} ${type}`).run();
  } catch (err) {
    // Ignore error if column already exists
  }
};

// Initialize Database Schema
db.exec(`
  CREATE TABLE IF NOT EXISTS members (
    id TEXT PRIMARY KEY,
    full_name TEXT NOT NULL,
    phone TEXT,
    email TEXT UNIQUE,
    address TEXT,
    lga TEXT,
    dob TEXT,
    occupation TEXT,
    marital_status TEXT,
    year_joined INTEGER,
    status TEXT DEFAULT 'Active',
    role TEXT DEFAULT 'Member',
    points INTEGER DEFAULT 0,
    image_url TEXT,
    dob_month TEXT,
    dob_year TEXT,
    home_town TEXT,
    home_town_address TEXT,
    current_address TEXT,
    nok_name TEXT,
    nok_address TEXT,
    nok_phone TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  -- Add columns if they don't exist (for existing databases)
  -- We use a series of ALTER TABLE statements wrapped in try-catch in the code below
  -- to ensure all columns exist without failing if they already do.

  CREATE TABLE IF NOT EXISTS attendance (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    member_id TEXT,
    meeting_date TEXT,
    status TEXT, -- Present, Absent, Excused
    excuse_reason TEXT,
    points_awarded INTEGER DEFAULT 0,
    FOREIGN KEY(member_id) REFERENCES members(id)
  );

  CREATE TABLE IF NOT EXISTS finances (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    member_id TEXT,
    type TEXT, -- Income, Expense
    transaction_type TEXT, -- Purchase, Sales, Pay
    pay_to TEXT,
    pay_for TEXT,
    category TEXT, -- Monthly, Donation, Welfare, Admin, etc.
    amount REAL,
    description TEXT,
    date TEXT,
    recorded_by TEXT,
    receipt_url TEXT,
    FOREIGN KEY(member_id) REFERENCES members(id)
  );

  CREATE TABLE IF NOT EXISTS projects (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    description TEXT,
    status TEXT DEFAULT 'Proposed',
    budget REAL,
    created_by TEXT
  );

  CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    description TEXT,
    assigned_to TEXT,
    due_date TEXT,
    status TEXT DEFAULT 'Pending',
    FOREIGN KEY(assigned_to) REFERENCES members(id)
  );

  CREATE TABLE IF NOT EXISTS welfare_requests (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    member_id TEXT,
    type TEXT, -- Naming Ceremony, Burial Support, Education Grant, etc.
    amount REAL,
    status TEXT DEFAULT 'Pending', -- Pending, Approved, Completed, Rejected
    request_date TEXT,
    description TEXT,
    FOREIGN KEY(member_id) REFERENCES members(id)
  );

  CREATE TABLE IF NOT EXISTS elections (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    status TEXT DEFAULT 'Upcoming',
    date TEXT
  );

  CREATE TABLE IF NOT EXISTS votes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    election_id INTEGER,
    member_id TEXT,
    candidate_id TEXT,
    FOREIGN KEY(election_id) REFERENCES elections(id),
    FOREIGN KEY(member_id) REFERENCES members(id)
  );

  CREATE TABLE IF NOT EXISTS candidates (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    election_id INTEGER,
    member_id TEXT,
    position TEXT,
    manifesto TEXT,
    FOREIGN KEY(election_id) REFERENCES elections(id),
    FOREIGN KEY(member_id) REFERENCES members(id)
  );

  CREATE TABLE IF NOT EXISTS membership_status_history (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    member_id TEXT,
    old_status TEXT,
    new_status TEXT,
    reason TEXT,
    changed_by TEXT,
    changed_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(member_id) REFERENCES members(id)
  );

  CREATE TABLE IF NOT EXISTS settings (
    key TEXT PRIMARY KEY,
    value TEXT
  );

  INSERT OR IGNORE INTO settings (key, value) VALUES 
  ('community_name', 'Ijebu Forum Abuja'),
  ('currency', '₦'),
  ('points_per_contribution', '20'),
  ('points_per_attendance', '10'),
  ('points_per_qr_checkin', '15'),
  ('notify_welfare', 'true'),
  ('notify_projects', 'true'),
  ('notify_meetings', 'true'),
  ('notify_email', 'true'),
  ('notify_push', 'false'),
  ('email_smtp_host', 'smtp.example.com'),
  ('email_smtp_port', '587'),
  ('email_smtp_user', ''),
  ('email_smtp_pass', ''),
  ('email_from_name', 'Ijebu Forum'),
  ('email_from_address', 'noreply@ijebuforum.org'),
  ('ai_provider', 'gemini'),
  ('ai_api_key', ''),
  ('ai_model', 'gemini-3-flash-preview'),
  ('paystack_public_key', ''),
  ('paystack_secret_key', ''),
  ('flutterwave_public_key', ''),
  ('flutterwave_secret_key', ''),
  ('bank_name', ''),
  ('bank_account_number', ''),
  ('bank_account_name', ''),
  ('offline_payment_instructions', 'Please visit the secretariat to make cash payments.');

  -- Sample Data
  INSERT OR IGNORE INTO members (id, full_name, email, role, points, status) VALUES 
  ('IFA-1001', 'Chief Adeyemi Olatunji', 'adeyemi@example.com', 'Executive', 1250, 'Active'),
  ('IFA-1002', 'Mrs. Funke Balogun', 'funke@example.com', 'Member', 1100, 'Active'),
  ('IFA-1003', 'Engr. Segun Okunola', 'segun@example.com', 'Financial Secretary', 950, 'Active');

  INSERT OR IGNORE INTO finances (member_id, type, category, amount, description, date) VALUES 
  ('IFA-1001', 'Income', 'Monthly Contribution', 5000, 'January 2026', '2026-01-10'),
  ('IFA-1002', 'Income', 'Monthly Contribution', 5000, 'January 2026', '2026-01-12'),
  (NULL, 'Expense', 'Welfare Support', 50000, 'Burial support for late member', '2026-02-15');

  INSERT OR IGNORE INTO projects (title, description, status, budget) VALUES 
  ('Community Borehole', 'Provision of clean water for the community center', 'Ongoing', 1500000),
  ('Education Fund 2026', 'Scholarship for indigent students', 'Proposed', 500000);
`);

// Ensure all columns exist in members table
[
  ['phone', 'TEXT'], ['email', 'TEXT UNIQUE'], ['address', 'TEXT'], ['lga', 'TEXT'],
  ['dob', 'TEXT'], ['occupation', 'TEXT'], ['marital_status', 'TEXT'], ['year_joined', 'INTEGER'],
  ['status', "TEXT DEFAULT 'Active'"], ['role', "TEXT DEFAULT 'Member'"], ['points', 'INTEGER DEFAULT 0'],
  ['image_url', 'TEXT'], ['dob_month', 'TEXT'], ['dob_year', 'TEXT'], ['home_town', 'TEXT'],
  ['home_town_address', 'TEXT'], ['current_address', 'TEXT'], ['nok_name', 'TEXT'],
  ['nok_address', 'TEXT'], ['nok_phone', 'TEXT']
].forEach(([col, type]) => addColumnSafely('members', col, type));

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/members", (req, res) => {
    const members = db.prepare("SELECT * FROM members").all();
    res.json(members);
  });

  app.post("/api/members", (req, res) => {
    const { 
      full_name, email, phone, role, occupation,
      image_url, dob_month, dob_year, dob_day,
      home_town, home_town_address, current_address,
      nok_name, nok_address, nok_phone
    } = req.body;
    const id = req.body.id || `IFA-${Math.floor(1000 + Math.random() * 9000)}`;

    // Check for duplicates
    const existing = db.prepare("SELECT * FROM members WHERE id = ? OR full_name = ? OR phone = ?").get(id, full_name, phone);
    if (existing) {
      return res.status(400).json({ error: "Member with this ID, Name, or Phone already exists." });
    }

    try {
      db.prepare(`
        INSERT INTO members (
          id, full_name, email, phone, role, occupation,
          image_url, dob_month, dob_year, dob,
          home_town, home_town_address, current_address,
          nok_name, nok_address, nok_phone
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(
        id, full_name, email, phone, role || 'Member', occupation,
        image_url, dob_month, dob_year, dob_day,
        home_town, home_town_address, current_address,
        nok_name, nok_address, nok_phone
      );
      res.status(201).json({ id, full_name, email });
    } catch (err) {
      console.error(err);
      res.status(400).json({ error: "Failed to add member. Please check your data." });
    }
  });

  app.put("/api/members/:id", (req, res) => {
    const { id } = req.params;
    const { 
      full_name, email, phone, role, status, occupation,
      image_url, dob_month, dob_year, dob_day,
      home_town, home_town_address, current_address,
      nok_name, nok_address, nok_phone
    } = req.body;
    
    try {
      const oldMember = db.prepare("SELECT status FROM members WHERE id = ?").get(id);

      db.prepare(`
        UPDATE members SET 
          full_name = ?, email = ?, phone = ?, role = ?, status = ?, occupation = ?,
          image_url = ?, dob_month = ?, dob_year = ?, dob = ?,
          home_town = ?, home_town_address = ?, current_address = ?,
          nok_name = ?, nok_address = ?, nok_phone = ?
        WHERE id = ?
      `).run(
        full_name, email, phone, role, status, occupation,
        image_url, dob_month, dob_year, dob_day,
        home_town, home_town_address, current_address,
        nok_name, nok_address, nok_phone,
        id
      );

      if (oldMember && oldMember.status !== status) {
        db.prepare(`
          INSERT INTO membership_status_history (member_id, old_status, new_status, reason, changed_by)
          VALUES (?, ?, ?, ?, ?)
        `).run(id, oldMember.status, status, 'Manual update', 'Admin');
      }

      res.json({ success: true });
    } catch (err) {
      console.error(err);
      res.status(400).json({ error: "Update failed" });
    }
  });

  app.get("/api/members/:id/history", (req, res) => {
    const { id } = req.params;
    const history = db.prepare("SELECT * FROM membership_status_history WHERE member_id = ? ORDER BY changed_at DESC").all(id);
    res.json(history);
  });

  app.post("/api/members/bulk-action", (req, res) => {
    const { memberIds, action } = req.body;
    if (!memberIds || !Array.isArray(memberIds) || memberIds.length === 0) {
      return res.status(400).json({ error: "No members selected" });
    }

    try {
      const transaction = db.transaction(() => {
        for (const id of memberIds) {
          if (action === 'Delete') {
            db.prepare("DELETE FROM members WHERE id = ?").run(id);
          } else {
            const status = action === 'Activate' ? 'Active' : 'Suspended';
            const oldMember = db.prepare("SELECT status FROM members WHERE id = ?").get(id) as any;
            
            if (oldMember && oldMember.status !== status) {
              db.prepare("UPDATE members SET status = ? WHERE id = ?").run(status, id);
              db.prepare(`
                INSERT INTO membership_status_history (member_id, old_status, new_status, reason, changed_by)
                VALUES (?, ?, ?, ?, ?)
              `).run(id, oldMember.status, status, `Bulk ${action}`, 'Admin');
            }
          }
        }
      });
      transaction();
      res.json({ success: true });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Bulk action failed" });
    }
  });

  app.delete("/api/members/:id", (req, res) => {
    const { id } = req.params;
    try {
      db.prepare("DELETE FROM members WHERE id = ?").run(id);
      res.json({ success: true });
    } catch (err) {
      res.status(400).json({ error: "Delete failed" });
    }
  });

  app.post("/api/members/bulk-action", (req, res) => {
    const { ids, action } = req.body;
    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json({ error: "No members selected" });
    }

    try {
      const transaction = db.transaction((memberIds, memberAction) => {
        if (memberAction === 'Delete') {
          const stmt = db.prepare("DELETE FROM members WHERE id = ?");
          for (const id of memberIds) stmt.run(id);
        } else {
          const status = memberAction === 'Activate' ? 'Active' : 'Suspended';
          const stmt = db.prepare("UPDATE members SET status = ? WHERE id = ?");
          for (const id of memberIds) stmt.run(status, id);
        }
      });
      transaction(ids, action);
      res.json({ success: true });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Bulk action failed" });
    }
  });

  // Finance Routes
  app.get("/api/finances", (req, res) => {
    const finances = db.prepare(`
      SELECT f.*, m.full_name as member_name 
      FROM finances f 
      LEFT JOIN members m ON f.member_id = m.id
      ORDER BY date DESC
    `).all();
    res.json(finances);
  });

  app.post("/api/finances", (req, res) => {
    const { 
      member_id, type, transaction_type, pay_to, pay_for, 
      category, amount, description, date, recorded_by, receipt_url 
    } = req.body;
    try {
      const result = db.prepare(`
        INSERT INTO finances (
          member_id, type, transaction_type, pay_to, pay_for, 
          category, amount, description, date, recorded_by, receipt_url
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(
        member_id, type, transaction_type, pay_to, pay_for,
        category, amount, description, date, recorded_by, receipt_url
      );

      // Award points for contributions (Income)
      if (type === 'Income' && member_id) {
        const pointsSetting = db.prepare("SELECT value FROM settings WHERE key = 'points_per_contribution'").get();
        const points = parseInt(pointsSetting?.value || '20');
        db.prepare("UPDATE members SET points = points + ? WHERE id = ?").run(points, member_id);
      }

      res.status(201).json({ id: result.lastInsertRowid });
    } catch (err) {
      console.error(err);
      res.status(400).json({ error: "Failed to record transaction" });
    }
  });

  app.get("/api/stats", (req, res) => {
    try {
      const totalMembers = db.prepare("SELECT COUNT(*) as count FROM members").get().count;
      const activeProjects = db.prepare("SELECT COUNT(*) as count FROM projects WHERE status = 'Ongoing'").get().count;
      const totalBalance = db.prepare("SELECT SUM(CASE WHEN type='Income' THEN amount ELSE -amount END) as balance FROM finances").get().balance || 0;
      
      res.json({ totalMembers, activeProjects, totalBalance });
    } catch (err: any) {
      console.error("Stats fetch error:", err);
      res.status(500).json({ error: "Failed to fetch stats", details: err.message });
    }
  });

  // Task Routes
  app.get("/api/tasks", (req, res) => {
    const tasks = db.prepare(`
      SELECT t.*, m.full_name as member_name 
      FROM tasks t 
      LEFT JOIN members m ON t.assigned_to = m.id
      ORDER BY due_date ASC
    `).all();
    res.json(tasks);
  });

  app.post("/api/tasks", (req, res) => {
    const { title, description, assigned_to, due_date } = req.body;
    try {
      const result = db.prepare(`
        INSERT INTO tasks (title, description, assigned_to, due_date) 
        VALUES (?, ?, ?, ?)
      `).run(title, description, assigned_to, due_date);
      res.status(201).json({ id: result.lastInsertRowid });
    } catch (err) {
      res.status(400).json({ error: "Failed to create task" });
    }
  });

  app.put("/api/tasks/:id", (req, res) => {
    const { id } = req.params;
    const { status } = req.body;
    try {
      db.prepare("UPDATE tasks SET status = ? WHERE id = ?").run(status, id);
      res.json({ success: true });
    } catch (err) {
      res.status(400).json({ error: "Failed to update task" });
    }
  });

  app.delete("/api/tasks/:id", (req, res) => {
    const { id } = req.params;
    try {
      db.prepare("DELETE FROM tasks WHERE id = ?").run(id);
      res.json({ success: true });
    } catch (err) {
      res.status(400).json({ error: "Failed to delete task" });
    }
  });

  app.get("/api/attendance", (req, res) => {
    const date = req.query.date;
    const attendance = db.prepare(`
      SELECT a.*, m.full_name 
      FROM attendance a 
      JOIN members m ON a.member_id = m.id
      WHERE a.meeting_date = ?
    `).all(date);
    res.json(attendance);
  });

  app.post("/api/attendance", (req, res) => {
    const { member_id, meeting_date, status, excuse_reason } = req.body;
    try {
      const settings = db.prepare("SELECT * FROM settings").get() as any;
      const pointsPerAttendance = parseInt(settings.points_per_attendance) || 10;
      const points = status === 'Present' ? pointsPerAttendance : (status === 'Excused' ? 2 : 0);

      db.prepare("INSERT INTO attendance (member_id, meeting_date, status, excuse_reason, points_awarded) VALUES (?, ?, ?, ?, ?)")
        .run(member_id, meeting_date, status, excuse_reason, points);
      
      // Update member points
      db.prepare("UPDATE members SET points = points + ? WHERE id = ?").run(points, member_id);
      
      res.status(201).json({ success: true });
    } catch (err) {
      res.status(400).json({ error: "Invalid data" });
    }
  });

  app.post("/api/attendance/qr-checkin", (req, res) => {
    const { member_id, qr_code_data } = req.body;
    const today = new Date().toISOString().split('T')[0];
    const secret = process.env.QR_SECRET || 'IFA-SECRET-2024';
    
    // Simple validation: QR code data should match the date for today's meeting + secret
    if (qr_code_data !== `IFA-MEETING-${today}-${secret}`) {
      return res.status(400).json({ error: "Invalid or expired QR code" });
    }

    try {
      // Check if already checked in
      const existing = db.prepare("SELECT * FROM attendance WHERE member_id = ? AND meeting_date = ?")
        .get(member_id, today);
      
      if (existing) {
        return res.status(400).json({ error: "Already checked in for today" });
      }

      const settings = db.prepare("SELECT * FROM settings").get() as any;
      const points = parseInt(settings.points_per_qr_checkin) || 15;
      
      db.prepare("INSERT INTO attendance (member_id, meeting_date, status, points_awarded) VALUES (?, ?, 'Present', ?)")
        .run(member_id, today, points);
      
      db.prepare("UPDATE members SET points = points + ? WHERE id = ?").run(points, member_id);
      
      res.status(201).json({ success: true, points });
    } catch (err) {
      res.status(500).json({ error: "Server error" });
    }
  });

  app.get("/api/projects", (req, res) => {
    const projects = db.prepare("SELECT * FROM projects").all();
    res.json(projects);
  });

  app.post("/api/projects", (req, res) => {
    const { title, description, budget } = req.body;
    db.prepare("INSERT INTO projects (title, description, budget) VALUES (?, ?, ?)")
      .run(title, description, budget);
    res.status(201).json({ success: true });
  });

  app.put("/api/projects/:id", (req, res) => {
    const { id } = req.params;
    const { title, description, budget, status } = req.body;
    try {
      db.prepare("UPDATE projects SET title = ?, description = ?, budget = ?, status = ? WHERE id = ?")
        .run(title, description, budget, status, id);
      res.json({ success: true });
    } catch (err) {
      res.status(400).json({ error: "Update failed" });
    }
  });

  app.delete("/api/projects/:id", (req, res) => {
    const { id } = req.params;
    try {
      db.prepare("DELETE FROM projects WHERE id = ?").run(id);
      res.json({ success: true });
    } catch (err) {
      res.status(400).json({ error: "Delete failed" });
    }
  });

  // Elections & Voting
  app.get("/api/elections", (req, res) => {
    try {
      const elections = db.prepare("SELECT * FROM elections ORDER BY date DESC").all();
      const electionsWithDetails = elections.map((election: any) => {
        const candidates = db.prepare(`
          SELECT c.*, m.full_name, m.image_url,
          (SELECT COUNT(*) FROM votes v WHERE v.candidate_id = m.id AND v.election_id = c.election_id) as vote_count
          FROM candidates c
          JOIN members m ON c.member_id = m.id
          WHERE c.election_id = ?
        `).all(election.id);
        
        const totalVotes = db.prepare("SELECT COUNT(*) as count FROM votes WHERE election_id = ?").get(election.id) as any;
        
        return { ...election, candidates, total_votes: totalVotes.count };
      });
      res.json(electionsWithDetails);
    } catch (err) {
      res.status(500).json({ error: "Failed to fetch elections" });
    }
  });

  app.post("/api/elections", (req, res) => {
    const { title, date } = req.body;
    try {
      const result = db.prepare("INSERT INTO elections (title, date) VALUES (?, ?)")
        .run(title, date);
      res.status(201).json({ success: true, id: result.lastInsertRowid });
    } catch (err) {
      res.status(400).json({ error: "Failed to create election" });
    }
  });

  app.put("/api/elections/:id", (req, res) => {
    const { id } = req.params;
    const { status } = req.body;
    try {
      db.prepare("UPDATE elections SET status = ? WHERE id = ?").run(status, id);
      res.json({ success: true });
    } catch (err) {
      res.status(400).json({ error: "Update failed" });
    }
  });

  app.delete("/api/elections/:id", (req, res) => {
    const { id } = req.params;
    try {
      db.prepare("DELETE FROM votes WHERE election_id = ?").run(id);
      db.prepare("DELETE FROM candidates WHERE election_id = ?").run(id);
      db.prepare("DELETE FROM elections WHERE id = ?").run(id);
      res.json({ success: true });
    } catch (err) {
      res.status(400).json({ error: "Delete failed" });
    }
  });

  app.post("/api/elections/:id/candidates", (req, res) => {
    const { id } = req.params;
    const { member_id, position, manifesto } = req.body;
    try {
      db.prepare("INSERT INTO candidates (election_id, member_id, position, manifesto) VALUES (?, ?, ?, ?)")
        .run(id, member_id, position, manifesto);
      res.status(201).json({ success: true });
    } catch (err) {
      res.status(400).json({ error: "Failed to add candidate" });
    }
  });

  app.post("/api/elections/:id/vote", (req, res) => {
    const { id } = req.params;
    const { member_id, candidate_id } = req.body;
    try {
      // Check if election is active
      const election = db.prepare("SELECT status FROM elections WHERE id = ?").get(id) as any;
      if (election.status !== 'Active') {
        return res.status(400).json({ error: "Election is not active" });
      }

      // Check if member already voted
      const existing = db.prepare("SELECT id FROM votes WHERE election_id = ? AND member_id = ?")
        .get(id, member_id);
      if (existing) {
        return res.status(400).json({ error: "You have already voted in this election" });
      }

      db.prepare("INSERT INTO votes (election_id, member_id, candidate_id) VALUES (?, ?, ?)")
        .run(id, member_id, candidate_id);
      res.status(201).json({ success: true });
    } catch (err) {
      res.status(500).json({ error: "Failed to cast vote" });
    }
  });

  app.get("/api/birthdays", (req, res) => {
    try {
      const members = db.prepare("SELECT id, full_name, dob_month, dob as dob_day, image_url FROM members").all();
      const today = new Date();
      // Force en-US to match the English month names stored in DB
      const currentMonth = today.toLocaleString('en-US', { month: 'long' });
      const currentDay = today.getDate();

      const birthdays = members.filter((m: any) => {
        if (!m.dob_month || !m.dob_day) return false;
        return m.dob_month === currentMonth && parseInt(m.dob_day) === currentDay;
      });

      const upcoming = members.filter((m: any) => {
        if (!m.dob_month || !m.dob_day) return false;
        // Simple upcoming check for the same month
        return m.dob_month === currentMonth && parseInt(m.dob_day) > currentDay && parseInt(m.dob_day) <= currentDay + 7;
      });

      res.json({ today: birthdays, upcoming });
    } catch (err: any) {
      console.error("Birthdays fetch error:", err);
      res.status(500).json({ error: "Failed to fetch birthdays", details: err.message });
    }
  });

  app.get("/api/tasks", (req, res) => {
    const tasks = db.prepare(`
      SELECT t.*, m.full_name as assigned_name 
      FROM tasks t 
      LEFT JOIN members m ON t.assigned_to = m.id
    `).all();
    res.json(tasks);
  });

  app.get("/api/welfare", (req, res) => {
    const requests = db.prepare(`
      SELECT w.*, m.full_name as member_name 
      FROM welfare_requests w 
      LEFT JOIN members m ON w.member_id = m.id
      ORDER BY request_date DESC
    `).all();
    res.json(requests);
  });

  app.post("/api/welfare", (req, res) => {
    const { member_id, type, amount, description, request_date } = req.body;
    try {
      const result = db.prepare(`
        INSERT INTO welfare_requests (member_id, type, amount, description, request_date) 
        VALUES (?, ?, ?, ?, ?)
      `).run(member_id, type, amount, description, request_date || new Date().toISOString().split('T')[0]);
      res.status(201).json({ id: result.lastInsertRowid });
    } catch (err) {
      res.status(400).json({ error: "Failed to create welfare request" });
    }
  });

  app.put("/api/welfare/:id", (req, res) => {
    const { id } = req.params;
    const { status } = req.body;
    try {
      db.prepare("UPDATE welfare_requests SET status = ? WHERE id = ?").run(status, id);
      res.json({ success: true });
    } catch (err) {
      res.status(400).json({ error: "Failed to update welfare request" });
    }
  });

  app.delete("/api/welfare/:id", (req, res) => {
    const { id } = req.params;
    try {
      db.prepare("DELETE FROM welfare_requests WHERE id = ?").run(id);
      res.json({ success: true });
    } catch (err) {
      res.status(400).json({ error: "Failed to delete welfare request" });
    }
  });

  // Settings Routes
  app.get("/api/settings", (req, res) => {
    try {
      const settings = db.prepare("SELECT * FROM settings").all();
      const settingsObj = settings.reduce((acc: any, curr: any) => {
        acc[curr.key] = curr.value;
        return acc;
      }, {});
      
      // Ensure community_name exists to prevent frontend crashes
      if (!settingsObj.community_name) {
        settingsObj.community_name = 'Ijebu Forum Abuja';
      }
      
      res.json(settingsObj);
    } catch (err: any) {
      console.error("Settings fetch error:", err);
      res.status(500).json({ error: "Failed to fetch settings", details: err.message });
    }
  });

  app.put("/api/settings", (req, res) => {
    const settings = req.body;
    try {
      const updateStmt = db.prepare("INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)");
      const transaction = db.transaction((settingsData) => {
        for (const [key, value] of Object.entries(settingsData)) {
          updateStmt.run(key, String(value));
        }
      });
      transaction(settings);
      res.json({ success: true });
    } catch (err) {
      res.status(400).json({ error: "Failed to update settings" });
    }
  });

  // OAuth Auth URL (Placeholder for real Google Auth)
  app.get('/api/auth/url', (req, res) => {
    // In a real app, you'd use a Google Auth library to generate this
    const redirectUri = `${process.env.APP_URL}/auth/callback`;
    const params = new URLSearchParams({
      client_id: process.env.GOOGLE_CLIENT_ID || 'dummy_id',
      redirect_uri: redirectUri,
      response_type: 'code',
      scope: 'openid email profile https://www.googleapis.com/auth/spreadsheets https://www.googleapis.com/auth/calendar',
      access_type: 'offline',
      prompt: 'consent'
    });
    const authUrl = `https://accounts.google.com/o/oauth2/v2/auth?${params}`;
    res.json({ url: authUrl });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
