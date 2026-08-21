import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface GuestbookEntry {
  id: string;
  name: string;
  role: string;
  message: string;
  avatarColor: string;
  timestamp: string;
}

interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  timestamp: string;
}

const contactSubmissions: ContactSubmission[] = [];
let pageViews = 4820;

const guestbookEntries: GuestbookEntry[] = [
  {
    id: "gb-1",
    name: "Vikram Malhotra",
    role: "Senior Engineering Lead @ HyperScale",
    message: "Arnav's attention to 60fps motion fidelity and design tokens is genuinely world-class. Worked together on a WebRTC project—lightning fast execution!",
    avatarColor: "from-indigo-500 to-purple-600",
    timestamp: "2 days ago",
  },
  {
    id: "gb-2",
    name: "Elena Rostova",
    role: "Product Designer @ Atelier",
    message: "Rarely do you find a frontend developer who treats micro-interactions, spring physics, and typography hierarchy with this level of reverence.",
    avatarColor: "from-cyan-500 to-blue-600",
    timestamp: "5 days ago",
  },
  {
    id: "gb-3",
    name: "Aman Sharma",
    role: "Founder @ Elevate Gaming",
    message: "Elevate's tactical coaching board built with Arnav was a game changer for our 15,000+ Valorant players. Exceptional architecture!",
    avatarColor: "from-rose-500 to-amber-600",
    timestamp: "1 week ago",
  },
];

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/health", (_req, res) => {
    res.json({ status: "healthy", timestamp: new Date().toISOString() });
  });

  app.get("/api/stats", (_req, res) => {
    pageViews += 1;
    res.json({
      views: pageViews,
      projectsCount: 40,
      yearsShipping: 3,
      pixelPrecision: 100,
      uptime: "99.98%",
      location: "India (IST, UTC+5:30)",
      status: "Available for freelance & full-time engineering roles",
    });
  });

  app.get("/api/guestbook", (_req, res) => {
    res.json({ entries: guestbookEntries });
  });

  app.post("/api/guestbook", (req, res) => {
    const { name, role, message } = req.body;
    if (!name || !message) {
      return res.status(400).json({ error: "Name and message are required" });
    }

    const colors = [
      "from-indigo-500 to-purple-600",
      "from-cyan-500 to-blue-600",
      "from-emerald-500 to-teal-600",
      "from-rose-500 to-amber-600",
      "from-violet-500 to-fuchsia-600",
    ];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    const newEntry: GuestbookEntry = {
      id: `gb-${Date.now()}`,
      name: String(name).slice(0, 60),
      role: role ? String(role).slice(0, 80) : "Fellow Builder",
      message: String(message).slice(0, 300),
      avatarColor: randomColor,
      timestamp: "Just now",
    };

    guestbookEntries.unshift(newEntry);
    return res.status(201).json({ success: true, entry: newEntry });
  });

  app.post("/api/contact", async (req, res) => {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ error: "Name, email, and message are required" });
    }

    // Email format check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: "Please provide a valid email address" });
    }

    const targetRecipient = "captainbl1z3.in@gmail.com";
    const submissionId = `msg-${Date.now()}`;
    const timestamp = new Date().toISOString();

    const submission: ContactSubmission = {
      id: submissionId,
      name: String(name).slice(0, 100),
      email: String(email).slice(0, 150),
      subject: subject ? String(subject).slice(0, 150) : "TP x STUDIO Commission Inquiry",
      message: String(message).slice(0, 2000),
      timestamp,
    };

    contactSubmissions.push(submission);
    console.log(`[Contact API] New message from ${name} (${email}) for recipient ${targetRecipient}`);

    // Forward notification to captainbl1z3.in@gmail.com via free FormSubmit relay
    let emailDispatched = false;
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${targetRecipient}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
        body: JSON.stringify({
          _subject: `⚡ TP x STUDIO Commission: ${subject || 'New Inquiry'} from ${name}`,
          _replyto: email,
          name: name,
          email: email,
          subject: subject || "Commission Inquiry",
          message: message,
          submissionId: submissionId,
          timestamp: timestamp,
          _template: "table",
        }),
      });

      if (response.ok) {
        emailDispatched = true;
        console.log(`[Contact API] Email notification successfully forwarded to ${targetRecipient}`);
      } else {
        console.warn(`[Contact API] FormSubmit returned status ${response.status}`);
      }
    } catch (err) {
      console.warn(`[Contact API] FormSubmit relay attempt failed:`, err);
    }

    return res.status(200).json({
      success: true,
      message: "Commission transmission dispatched! Direct notification routed to captainbl1z3.in@gmail.com.",
      submissionId,
      emailDispatched,
      recipient: targetRecipient,
      receivedAt: timestamp,
    });
  });

  // SEO Crawler Routes
  app.get("/robots.txt", (_req, res) => {
    res.type("text/plain").send(
`User-agent: Googlebot
Allow: /

User-agent: *
Allow: /

Sitemap: https://tpxstudio.vercel.app/sitemap.xml`
    );
  });

  app.get("/sitemap.xml", (_req, res) => {
    res.type("application/xml").send(
`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://tpxstudio.vercel.app/</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://tpxstudio.vercel.app/#services</loc>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://tpxstudio.vercel.app/#work</loc>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://tpxstudio.vercel.app/#contact</loc>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
</urlset>`
    );
  });

  // Vite middleware in dev or static files in production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Arnav Upadhyay Portfolio server running on http://localhost:${PORT}`);
  });
}

startServer();
