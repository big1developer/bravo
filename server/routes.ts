import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import express from "express";
import path from "path";
import fs from "fs";
import multer from "multer";
import { storage } from "./storage";

const uploadDir = path.resolve(process.cwd(), "attached_assets");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const uploadStorage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, uploadDir);
  },
  filename: (_req, file, cb) => {
    const uniqueSuffix = `${Date.now()}_${Math.round(Math.random() * 1e9)}`;
    const ext = path.extname(file.originalname);
    const name = path.basename(file.originalname, ext).replace(/[^a-zA-Z0-9_-]/g, "_");
    cb(null, `${name}_${uniqueSuffix}${ext}`);
  },
});

const upload = multer({
  storage: uploadStorage,
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const allowed = ["image/jpeg", "image/png", "image/webp", "image/gif"];
    if (allowed.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("Invalid file type. Only JPEG, PNG, WebP, and GIF are allowed."));
    }
  },
});
import { 
  insertCareerRequestSchema, 
  insertContactRequestSchema,
  insertProjectSchema,
  insertNewsArticleSchema,
  insertSiteSettingSchema
} from "@shared/schema";

interface AuthRequest extends Request {
  user?: { id: string; username: string };
}

const adminAuth = (req: AuthRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  const token = authHeader.split(" ")[1];
  try {
    const decoded = JSON.parse(Buffer.from(token, "base64").toString());
    req.user = decoded;
    next();
  } catch {
    return res.status(401).json({ error: "Invalid token" });
  }
};

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  app.use("/attached_assets", express.static(path.resolve(process.cwd(), "attached_assets")));

  app.post("/api/admin/login", async (req, res) => {
    const { username, password } = req.body;
    const user = await storage.getUserByUsername(username);
    if (!user || user.password !== password) {
      return res.status(401).json({ error: "Invalid credentials" });
    }
    const token = Buffer.from(JSON.stringify({ id: user.id, username: user.username })).toString("base64");
    res.json({ token, user: { id: user.id, username: user.username } });
  });

  app.post("/api/admin/upload", adminAuth, (req: AuthRequest, res: Response, next: NextFunction) => {
    upload.single("image")(req, res, (err: any) => {
      if (err) {
        if (err instanceof multer.MulterError) {
          return res.status(400).json({ error: `Upload error: ${err.message}` });
        }
        return res.status(400).json({ error: err.message || "File upload failed" });
      }
      if (!req.file) {
        return res.status(400).json({ error: "No file uploaded" });
      }
      const imageUrl = `/attached_assets/${req.file.filename}`;
      res.json({ imageUrl, filename: req.file.filename });
    });
  });

  app.post("/api/contact", async (req, res) => {
    try {
      const data = insertContactRequestSchema.parse(req.body);
      const result = await storage.createContactRequest(data);
      res.json(result);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.post("/api/careers", async (req, res) => {
    try {
      const data = insertCareerRequestSchema.parse(req.body);
      const result = await storage.createCareerRequest(data);
      res.json(result);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.get("/api/projects", async (req, res) => {
    const projects = await storage.getProjects();
    res.json(projects);
  });

  app.get("/api/projects/:id", async (req, res) => {
    const project = await storage.getProject(req.params.id);
    if (!project) return res.status(404).json({ error: "Project not found" });
    res.json(project);
  });

  app.get("/api/admin/careers", adminAuth, async (req, res) => {
    const requests = await storage.getCareerRequests();
    res.json(requests);
  });

  app.get("/api/admin/careers/:id", adminAuth, async (req, res) => {
    const request = await storage.getCareerRequest(req.params.id);
    if (!request) return res.status(404).json({ error: "Not found" });
    res.json(request);
  });

  app.patch("/api/admin/careers/:id", adminAuth, async (req, res) => {
    const updated = await storage.updateCareerRequest(req.params.id, req.body);
    if (!updated) return res.status(404).json({ error: "Not found" });
    res.json(updated);
  });

  app.delete("/api/admin/careers/:id", adminAuth, async (req, res) => {
    const deleted = await storage.deleteCareerRequest(req.params.id);
    res.json({ success: deleted });
  });

  app.get("/api/admin/contacts", adminAuth, async (req, res) => {
    const requests = await storage.getContactRequests();
    res.json(requests);
  });

  app.get("/api/admin/contacts/:id", adminAuth, async (req, res) => {
    const request = await storage.getContactRequest(req.params.id);
    if (!request) return res.status(404).json({ error: "Not found" });
    res.json(request);
  });

  app.patch("/api/admin/contacts/:id", adminAuth, async (req, res) => {
    const updated = await storage.updateContactRequest(req.params.id, req.body);
    if (!updated) return res.status(404).json({ error: "Not found" });
    res.json(updated);
  });

  app.delete("/api/admin/contacts/:id", adminAuth, async (req, res) => {
    const deleted = await storage.deleteContactRequest(req.params.id);
    res.json({ success: deleted });
  });

  app.get("/api/admin/projects", adminAuth, async (req, res) => {
    const projects = await storage.getProjects();
    res.json(projects);
  });

  app.get("/api/admin/projects/:id", adminAuth, async (req, res) => {
    const project = await storage.getProject(req.params.id);
    if (!project) return res.status(404).json({ error: "Not found" });
    res.json(project);
  });

  app.post("/api/admin/projects", adminAuth, async (req, res) => {
    try {
      const data = insertProjectSchema.parse(req.body);
      const result = await storage.createProject(data);
      res.json(result);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.patch("/api/admin/projects/:id", adminAuth, async (req, res) => {
    const updated = await storage.updateProject(req.params.id, req.body);
    if (!updated) return res.status(404).json({ error: "Not found" });
    res.json(updated);
  });

  app.delete("/api/admin/projects/:id", adminAuth, async (req, res) => {
    const deleted = await storage.deleteProject(req.params.id);
    res.json({ success: deleted });
  });

  app.get("/api/admin/news", adminAuth, async (req, res) => {
    const articles = await storage.getNewsArticles();
    res.json(articles);
  });

  app.get("/api/admin/news/:id", adminAuth, async (req, res) => {
    const article = await storage.getNewsArticle(req.params.id);
    if (!article) return res.status(404).json({ error: "Not found" });
    res.json(article);
  });

  app.post("/api/admin/news", adminAuth, async (req, res) => {
    try {
      const data = insertNewsArticleSchema.parse(req.body);
      const result = await storage.createNewsArticle(data);
      res.json(result);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.patch("/api/admin/news/:id", adminAuth, async (req, res) => {
    const updated = await storage.updateNewsArticle(req.params.id, req.body);
    if (!updated) return res.status(404).json({ error: "Not found" });
    res.json(updated);
  });

  app.delete("/api/admin/news/:id", adminAuth, async (req, res) => {
    const deleted = await storage.deleteNewsArticle(req.params.id);
    res.json({ success: deleted });
  });

  app.get("/api/admin/settings", adminAuth, async (req, res) => {
    const settings = await storage.getSiteSettings();
    res.json(settings);
  });

  app.post("/api/admin/settings", adminAuth, async (req, res) => {
    try {
      const data = insertSiteSettingSchema.parse(req.body);
      const result = await storage.upsertSiteSetting(data);
      res.json(result);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  return httpServer;
}
