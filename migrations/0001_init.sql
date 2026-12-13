PRAGMA foreign_keys = ON;

CREATE TABLE users (
  id TEXT PRIMARY KEY NOT NULL,
  email TEXT NOT NULL COLLATE NOCASE UNIQUE,
  name TEXT NOT NULL,
  password_hash TEXT,
  password_salt TEXT,
  role TEXT NOT NULL CHECK (role IN ('admin', 'candidate')),
  auth_method TEXT NOT NULL CHECK (auth_method IN ('email_code', 'admin_secret')),
  email_verified_at TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  disabled_at TEXT
);

CREATE TABLE sessions (
  token_hash TEXT PRIMARY KEY NOT NULL,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires_at TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX sessions_user_id_idx ON sessions(user_id);
CREATE INDEX sessions_expires_at_idx ON sessions(expires_at);

CREATE TABLE email_tokens (
  token_hash TEXT PRIMARY KEY NOT NULL,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  purpose TEXT NOT NULL CHECK (purpose = 'candidate_login'),
  expires_at TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX email_tokens_user_id_idx ON email_tokens(user_id);

CREATE TABLE login_attempts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT NOT NULL COLLATE NOCASE,
  ip_hash TEXT NOT NULL,
  succeeded INTEGER NOT NULL CHECK (succeeded IN (0, 1)),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX login_attempts_email_created_idx ON login_attempts(email, created_at);
CREATE INDEX login_attempts_ip_created_idx ON login_attempts(ip_hash, created_at);

CREATE TABLE jobs (
  slug TEXT PRIMARY KEY NOT NULL,
  title_de TEXT NOT NULL,
  title_en TEXT NOT NULL,
  company_de TEXT NOT NULL,
  company_en TEXT NOT NULL,
  location_de TEXT NOT NULL,
  location_en TEXT NOT NULL,
  industry_de TEXT NOT NULL,
  industry_en TEXT NOT NULL,
  employment_type TEXT NOT NULL CHECK (employment_type IN ('Full-time', 'Part-time', 'Contract', 'Internship')),
  experience_level TEXT NOT NULL CHECK (experience_level IN ('Entry-level', 'Experienced')),
  description_de TEXT NOT NULL,
  description_en TEXT NOT NULL,
  responsibilities_de TEXT NOT NULL,
  responsibilities_en TEXT NOT NULL,
  requirements_de TEXT NOT NULL,
  requirements_en TEXT NOT NULL,
  application_de TEXT NOT NULL,
  application_en TEXT NOT NULL,
  featured INTEGER NOT NULL DEFAULT 0 CHECK (featured IN (0, 1)),
  is_demo INTEGER NOT NULL DEFAULT 0 CHECK (is_demo IN (0, 1)),
  published INTEGER NOT NULL DEFAULT 1 CHECK (published IN (0, 1)),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX jobs_published_featured_idx ON jobs(published, featured);

CREATE TABLE contacts (
  id TEXT PRIMARY KEY NOT NULL,
  name TEXT NOT NULL,
  company TEXT NOT NULL DEFAULT '',
  email TEXT NOT NULL COLLATE NOCASE,
  phone TEXT NOT NULL DEFAULT '',
  interest TEXT NOT NULL,
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'in_progress', 'closed')),
  notification_status TEXT NOT NULL DEFAULT 'pending' CHECK (notification_status IN ('pending', 'delivered', 'not_configured', 'failed')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX contacts_created_at_idx ON contacts(created_at);
CREATE INDEX contacts_status_idx ON contacts(status);

CREATE TABLE appointments (
  id TEXT PRIMARY KEY NOT NULL,
  name TEXT NOT NULL,
  email TEXT NOT NULL COLLATE NOCASE,
  service TEXT NOT NULL,
  preferred_date TEXT NOT NULL,
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'in_progress', 'confirmed', 'closed')),
  notification_status TEXT NOT NULL DEFAULT 'pending' CHECK (notification_status IN ('pending', 'delivered', 'not_configured', 'failed')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX appointments_created_at_idx ON appointments(created_at);
CREATE INDEX appointments_status_idx ON appointments(status);

CREATE TABLE applications (
  id TEXT PRIMARY KEY NOT NULL,
  candidate_id TEXT REFERENCES users(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  email TEXT NOT NULL COLLATE NOCASE,
  job_slug TEXT REFERENCES jobs(slug) ON DELETE SET NULL,
  job_title TEXT NOT NULL,
  cover_letter TEXT NOT NULL,
  cv_filename TEXT NOT NULL,
  cv_content_type TEXT NOT NULL,
  cv_size INTEGER NOT NULL,
  cv_storage_key TEXT,
  cv_storage_mode TEXT NOT NULL DEFAULT 'email_only' CHECK (cv_storage_mode IN ('email_only', 'r2')),
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'reviewing', 'shortlisted', 'rejected', 'closed')),
  notification_status TEXT NOT NULL DEFAULT 'pending' CHECK (notification_status IN ('pending', 'delivered', 'not_configured', 'failed')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX applications_created_at_idx ON applications(created_at);
CREATE INDEX applications_candidate_id_idx ON applications(candidate_id);
CREATE INDEX applications_status_idx ON applications(status);

INSERT INTO jobs (
  slug, title_de, title_en, company_de, company_en, location_de, location_en,
  industry_de, industry_en, employment_type, experience_level, description_de,
  description_en, responsibilities_de, responsibilities_en, requirements_de,
  requirements_en, application_de, application_en, featured, is_demo
) VALUES
(
  'kundenberater-industrie',
  'Kundenberater Industrie (m/w/d)',
  'Industrial Customer Consultant (m/f/d)',
  'Beispiel-Unternehmen aus dem Industrieumfeld',
  'Example company in the industrial sector',
  'Ulm oder hybrid',
  'Ulm or hybrid',
  'Industrie',
  'Industry',
  'Full-time',
  'Experienced',
  'Diese Demovakanter zeigt eine mögliche Stellenstruktur auf der VOCATIO-Plattform. Das Unternehmen und die Ausschreibung sind noch nicht als reale Stellenvermittlung bestätigt.',
  'This demo vacancy illustrates a possible job structure on the VOCATIO platform. The company and vacancy have not yet been confirmed as a live recruitment opportunity.',
  '["Kundenkontakte und Bedarfsanalyse","Koordination von Angeboten und Projekten","Unterstützung bei der langfristigen Kundenbetreuung"]',
  '["Client contact and needs analysis","Coordination of proposals and projects","Support for long-term client relationships"]',
  '["Kommunikationsstärke","Interesse an technischen und industriellen Themen","Strukturierte Arbeitsweise"]',
  '["Strong communication skills","Interest in technical and industrial topics","Good organisational skills"]',
  'Bewerben Sie sich über das Formular der Stellenseite. Diese Demo-Bewerbung wird noch nicht an einen externen Arbeitgeber übermittelt.',
  'Apply through the vacancy form. This demo application is not yet transmitted to an external employer.',
  1,
  1
),
(
  'werkstudent-personal',
  'Werkstudent Personalmanagement (m/w/d)',
  'Working Student – Human Resources (m/f/d)',
  'Beispiel-Unternehmen aus dem Handwerk',
  'Example company in the skilled trades',
  'Region Ulm',
  'Ulm region',
  'Personalmanagement',
  'Human resources',
  'Part-time',
  'Entry-level',
  'Mögliche Werkstudentenstelle zur Unterstützung allgemeiner Personalprozesse. Dies ist eine klar gekennzeichnete Demo-Stelle.',
  'Possible working-student role supporting general people processes. This is a clearly marked demo vacancy.',
  '["Unterstützung bei Bewerberunterlagen","Vorbereitung von Terminen","Pflege strukturierter Bewerberdaten"]',
  '["Support with applicant documents","Preparation of appointments","Maintenance of structured candidate records"]',
  '["Interesse am Personalmanagement","Gute Organisation","Verbindliche Kommunikation"]',
  '["Interest in human resources","Good organisation","Reliable communication"]',
  'Diese Demo-Stelle demonstriert die Bewerbungsstrecke von VOCATIO.',
  'This demo vacancy demonstrates the application journey of VOCATIO.',
  0,
  1
),
(
  'bewerbungscoach',
  'Career Coach / Bewerbungscoach (m/w/d)',
  'Career Coach / Application Coach (m/f/d)',
  'VOCATIO – Beispielprofil',
  'VOCATIO – Example profile',
  'Deutschland / remote',
  'Germany / remote',
  'Beratung',
  'Consulting',
  'Contract',
  'Experienced',
  'Beispielprofil für eine beratende Tätigkeit rund um Bewerbungsunterlagen, Karriereplanung und Interviewvorbereitung.',
  'Example profile for consulting work covering application documents, career planning and interview preparation.',
  '["Analyse individueller Karrieresituationen","Begleitung bei Bewerbungsunterlagen","Vorbereitung auf Vorstellungsgespräche"]',
  '["Analysis of individual career situations","Support with application documents","Interview preparation"]',
  '["Erfahrung in Beratung oder Coaching","Sprachliche Präzision","Empathische Kommunikation"]',
  '["Experience in consulting or coaching","Linguistic precision","Empathic communication"]',
  'Demonstrationsstelle: Bewerbung führt noch nicht zu einer realen Einstellung.',
  'Demonstration vacancy: application does not lead to a live hiring process.',
  0,
  1
);
