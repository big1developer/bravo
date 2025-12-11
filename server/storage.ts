import { 
  type User, type InsertUser,
  type CareerRequest, type InsertCareerRequest,
  type ContactRequest, type InsertContactRequest,
  type Project, type InsertProject,
  type NewsArticle, type InsertNewsArticle,
  type SiteSetting, type InsertSiteSetting
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  getCareerRequests(): Promise<CareerRequest[]>;
  getCareerRequest(id: string): Promise<CareerRequest | undefined>;
  createCareerRequest(request: InsertCareerRequest): Promise<CareerRequest>;
  updateCareerRequest(id: string, updates: Partial<CareerRequest>): Promise<CareerRequest | undefined>;
  deleteCareerRequest(id: string): Promise<boolean>;

  getContactRequests(): Promise<ContactRequest[]>;
  getContactRequest(id: string): Promise<ContactRequest | undefined>;
  createContactRequest(request: InsertContactRequest): Promise<ContactRequest>;
  updateContactRequest(id: string, updates: Partial<ContactRequest>): Promise<ContactRequest | undefined>;
  deleteContactRequest(id: string): Promise<boolean>;

  getProjects(): Promise<Project[]>;
  getProject(id: string): Promise<Project | undefined>;
  createProject(project: InsertProject): Promise<Project>;
  updateProject(id: string, updates: Partial<Project>): Promise<Project | undefined>;
  deleteProject(id: string): Promise<boolean>;

  getNewsArticles(): Promise<NewsArticle[]>;
  getNewsArticle(id: string): Promise<NewsArticle | undefined>;
  createNewsArticle(article: InsertNewsArticle): Promise<NewsArticle>;
  updateNewsArticle(id: string, updates: Partial<NewsArticle>): Promise<NewsArticle | undefined>;
  deleteNewsArticle(id: string): Promise<boolean>;

  getSiteSettings(): Promise<SiteSetting[]>;
  getSiteSetting(key: string): Promise<SiteSetting | undefined>;
  upsertSiteSetting(setting: InsertSiteSetting): Promise<SiteSetting>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private careerRequests: Map<string, CareerRequest>;
  private contactRequests: Map<string, ContactRequest>;
  private projects: Map<string, Project>;
  private newsArticles: Map<string, NewsArticle>;
  private siteSettings: Map<string, SiteSetting>;

  constructor() {
    this.users = new Map();
    this.careerRequests = new Map();
    this.contactRequests = new Map();
    this.projects = new Map();
    this.newsArticles = new Map();
    this.siteSettings = new Map();
    
    this.seedAdminUser();
    this.seedProjects();
  }

  private async seedAdminUser() {
    const existingAdmin = await this.getUserByUsername("admin");
    if (!existingAdmin) {
      const id = randomUUID();
      const admin: User = {
        id,
        username: "admin",
        password: "admin123",
        role: "admin"
      };
      this.users.set(id, admin);
    }
  }

  private seedProjects() {
    const projectsData = [
      {
        titleEn: "King Abdulaziz Air Base - Eastern Sector",
        titleAr: "قاعدة الملك عبدالعزيز الجوية - القطاع الشرقي",
        clientEn: "Ministry of Defense - Royal Saudi Air Force",
        clientAr: "وزارة الدفاع - القوات الجوية الملكية السعودية",
        categoryEn: "Operation, Maintenance & Cleaning",
        categoryAr: "تشغيل وصيانة ونظافة",
        locationEn: "Eastern Region",
        locationAr: "المنطقة الشرقية",
        imageUrl: "/attached_assets/King-Abdulaziz-Air-Base-1666694818810_1765432670625.webp",
        type: "government" as const,
        contractValue: "384,530,750",
        workers: 870,
        status: "active" as const,
        featured: true
      },
      {
        titleEn: "King Faisal Air Base - Northern Sector",
        titleAr: "قاعدة الملك فيصل الجوية - القطاع الشمالي",
        clientEn: "Ministry of Defense - Royal Saudi Air Force",
        clientAr: "وزارة الدفاع - القوات الجوية الملكية السعودية",
        categoryEn: "Maintenance & Cleaning",
        categoryAr: "صيانة ونظافة",
        locationEn: "Tabuk Region",
        locationAr: "منطقة تبوك",
        imageUrl: "/attached_assets/A_U.S._Marine_Corps_KC-130J_Hercules_aircraft_assigned_to_the__1765432670624.jpg",
        type: "government" as const,
        contractValue: "124,998,761",
        workers: 500,
        status: "active" as const,
        featured: true
      },
      {
        titleEn: "Ministry of Justice Branch - Makkah Region",
        titleAr: "فرع وزارة العدل بمنطقة مكة المكرمة",
        clientEn: "Ministry of Justice",
        clientAr: "وزارة العدل",
        categoryEn: "Maintenance & Cleaning",
        categoryAr: "صيانة ونظافة",
        locationEn: "Makkah Region",
        locationAr: "منطقة مكة المكرمة",
        imageUrl: "/attached_assets/Justice-Ministry-Launches-Unified-Translation-Services-via-e-L_1765432670625.jpg",
        type: "government" as const,
        contractValue: "42,238,161",
        workers: 300,
        status: "active" as const,
        featured: true
      },
      {
        titleEn: "Ministry of Interior Buildings Cleaning",
        titleAr: "نظافة مباني وزارة الداخلية ومرافقها",
        clientEn: "Ministry of Interior",
        clientAr: "وزارة الداخلية",
        categoryEn: "Cleaning & Waste Removal",
        categoryAr: "نظافة وإزالة مخلفات",
        locationEn: "Riyadh City",
        locationAr: "مدينة الرياض",
        imageUrl: "/attached_assets/Ministry_of_Interior_Buildings_Cleaning_1765432912854.jpg",
        type: "government" as const,
        contractValue: "23,994,928",
        workers: 70,
        status: "active" as const,
        featured: true
      },
      {
        titleEn: "Al-Nassr Sports Club",
        titleAr: "نادي النصر الرياضي",
        clientEn: "Ministry of Sports",
        clientAr: "وزارة الرياضة",
        categoryEn: "Operation, Maintenance & Cleaning",
        categoryAr: "تشغيل وصيانة ونظافة",
        locationEn: "Riyadh Region",
        locationAr: "منطقة الرياض",
        imageUrl: "/attached_assets/Al-Nassr_Sports_Club_–_Riyadh_Region_1765432670625.webp",
        type: "private" as const,
        contractValue: "18,025,352",
        workers: 300,
        status: "active" as const,
        featured: true
      },
      {
        titleEn: "Ministry of Industry and Mineral Resources",
        titleAr: "وزارة الصناعة والثروة المعدنية",
        clientEn: "Ministry of Industry and Mineral Resources",
        clientAr: "وزارة الصناعة والثروة المعدنية",
        categoryEn: "Operation, Maintenance & Cleaning",
        categoryAr: "تشغيل وصيانة ونظافة",
        locationEn: "Riyadh City",
        locationAr: "مدينة الرياض",
        imageUrl: "/attached_assets/Ministry_of_Industry_and_Mineral_Resources_–_Riyadh_City_1765432670625.jpg",
        type: "government" as const,
        contractValue: "18,371,763",
        workers: 100,
        status: "active" as const,
        featured: true
      }
    ];

    projectsData.forEach((project) => {
      const id = randomUUID();
      const newProject: Project = {
        id,
        titleEn: project.titleEn,
        titleAr: project.titleAr,
        clientEn: project.clientEn,
        clientAr: project.clientAr,
        categoryEn: project.categoryEn,
        categoryAr: project.categoryAr,
        locationEn: project.locationEn,
        locationAr: project.locationAr,
        descriptionEn: null,
        descriptionAr: null,
        imageUrl: project.imageUrl,
        contractValue: project.contractValue,
        workers: project.workers,
        type: project.type,
        status: project.status,
        featured: project.featured,
        createdAt: new Date()
      };
      this.projects.set(id, newProject);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id, role: "admin" };
    this.users.set(id, user);
    return user;
  }

  async getCareerRequests(): Promise<CareerRequest[]> {
    return Array.from(this.careerRequests.values()).sort(
      (a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime()
    );
  }

  async getCareerRequest(id: string): Promise<CareerRequest | undefined> {
    return this.careerRequests.get(id);
  }

  async createCareerRequest(request: InsertCareerRequest): Promise<CareerRequest> {
    const id = randomUUID();
    const careerRequest: CareerRequest = {
      id,
      fullName: request.fullName,
      email: request.email,
      phone: request.phone,
      position: request.position,
      experience: request.experience ?? null,
      education: request.education ?? null,
      message: request.message ?? null,
      resumeUrl: request.resumeUrl ?? null,
      status: "new",
      notes: null,
      createdAt: new Date()
    };
    this.careerRequests.set(id, careerRequest);
    return careerRequest;
  }

  async updateCareerRequest(id: string, updates: Partial<CareerRequest>): Promise<CareerRequest | undefined> {
    const existing = this.careerRequests.get(id);
    if (!existing) return undefined;
    const updated = { ...existing, ...updates };
    this.careerRequests.set(id, updated);
    return updated;
  }

  async deleteCareerRequest(id: string): Promise<boolean> {
    return this.careerRequests.delete(id);
  }

  async getContactRequests(): Promise<ContactRequest[]> {
    return Array.from(this.contactRequests.values()).sort(
      (a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime()
    );
  }

  async getContactRequest(id: string): Promise<ContactRequest | undefined> {
    return this.contactRequests.get(id);
  }

  async createContactRequest(request: InsertContactRequest): Promise<ContactRequest> {
    const id = randomUUID();
    const contactRequest: ContactRequest = {
      id,
      fullName: request.fullName,
      email: request.email,
      phone: request.phone ?? null,
      company: request.company ?? null,
      subject: request.subject,
      message: request.message,
      status: "new",
      notes: null,
      createdAt: new Date()
    };
    this.contactRequests.set(id, contactRequest);
    return contactRequest;
  }

  async updateContactRequest(id: string, updates: Partial<ContactRequest>): Promise<ContactRequest | undefined> {
    const existing = this.contactRequests.get(id);
    if (!existing) return undefined;
    const updated = { ...existing, ...updates };
    this.contactRequests.set(id, updated);
    return updated;
  }

  async deleteContactRequest(id: string): Promise<boolean> {
    return this.contactRequests.delete(id);
  }

  async getProjects(): Promise<Project[]> {
    return Array.from(this.projects.values()).sort(
      (a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime()
    );
  }

  async getProject(id: string): Promise<Project | undefined> {
    return this.projects.get(id);
  }

  async createProject(project: InsertProject): Promise<Project> {
    const id = randomUUID();
    const newProject: Project = {
      id,
      titleEn: project.titleEn,
      titleAr: project.titleAr,
      clientEn: project.clientEn,
      clientAr: project.clientAr,
      categoryEn: project.categoryEn,
      categoryAr: project.categoryAr,
      locationEn: project.locationEn,
      locationAr: project.locationAr,
      descriptionEn: project.descriptionEn ?? null,
      descriptionAr: project.descriptionAr ?? null,
      imageUrl: project.imageUrl ?? null,
      contractValue: project.contractValue ?? null,
      workers: project.workers ?? null,
      type: project.type ?? "government",
      status: project.status ?? "active",
      featured: project.featured ?? false,
      createdAt: new Date()
    };
    this.projects.set(id, newProject);
    return newProject;
  }

  async updateProject(id: string, updates: Partial<Project>): Promise<Project | undefined> {
    const existing = this.projects.get(id);
    if (!existing) return undefined;
    const updated = { ...existing, ...updates };
    this.projects.set(id, updated);
    return updated;
  }

  async deleteProject(id: string): Promise<boolean> {
    return this.projects.delete(id);
  }

  async getNewsArticles(): Promise<NewsArticle[]> {
    return Array.from(this.newsArticles.values()).sort(
      (a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime()
    );
  }

  async getNewsArticle(id: string): Promise<NewsArticle | undefined> {
    return this.newsArticles.get(id);
  }

  async createNewsArticle(article: InsertNewsArticle): Promise<NewsArticle> {
    const id = randomUUID();
    const newArticle: NewsArticle = {
      id,
      titleEn: article.titleEn,
      titleAr: article.titleAr,
      excerptEn: article.excerptEn ?? null,
      excerptAr: article.excerptAr ?? null,
      contentEn: article.contentEn ?? null,
      contentAr: article.contentAr ?? null,
      imageUrl: article.imageUrl ?? null,
      category: article.category ?? null,
      isDraft: article.isDraft ?? true,
      featured: article.featured ?? false,
      publishDate: article.publishDate ?? null,
      createdAt: new Date()
    };
    this.newsArticles.set(id, newArticle);
    return newArticle;
  }

  async updateNewsArticle(id: string, updates: Partial<NewsArticle>): Promise<NewsArticle | undefined> {
    const existing = this.newsArticles.get(id);
    if (!existing) return undefined;
    const updated = { ...existing, ...updates };
    this.newsArticles.set(id, updated);
    return updated;
  }

  async deleteNewsArticle(id: string): Promise<boolean> {
    return this.newsArticles.delete(id);
  }

  async getSiteSettings(): Promise<SiteSetting[]> {
    return Array.from(this.siteSettings.values());
  }

  async getSiteSetting(key: string): Promise<SiteSetting | undefined> {
    return Array.from(this.siteSettings.values()).find(s => s.key === key);
  }

  async upsertSiteSetting(setting: InsertSiteSetting): Promise<SiteSetting> {
    const existing = await this.getSiteSetting(setting.key);
    if (existing) {
      const updated: SiteSetting = {
        id: existing.id,
        key: setting.key,
        valueEn: setting.valueEn ?? null,
        valueAr: setting.valueAr ?? null,
        updatedAt: new Date()
      };
      this.siteSettings.set(existing.id, updated);
      return updated;
    }
    const id = randomUUID();
    const newSetting: SiteSetting = {
      id,
      key: setting.key,
      valueEn: setting.valueEn ?? null,
      valueAr: setting.valueAr ?? null,
      updatedAt: new Date()
    };
    this.siteSettings.set(id, newSetting);
    return newSetting;
  }
}

export const storage = new MemStorage();
