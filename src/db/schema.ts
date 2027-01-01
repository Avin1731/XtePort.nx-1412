import {
  boolean,
  check,
  index,
  timestamp,
  pgTable,
  text,
  primaryKey,
  integer,
  serial,
  uniqueIndex,
  varchar,
  uuid,
  json
} from "drizzle-orm/pg-core"
import { relations, sql } from "drizzle-orm"
import type { AdapterAccountType } from "next-auth/adapters"

// =========================================
// 1. TABLES
// =========================================

export const users = pgTable("user", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  name: text("name"),
  email: text("email").notNull(),
  emailVerified: timestamp("emailVerified", { mode: "date" }),
  image: text("image"),
  role: text("role").default("user"),
})

export const accounts = pgTable("account", {
    userId: text("userId").notNull().references(() => users.id, { onDelete: "cascade" }),
    type: text("type").$type<AdapterAccountType>().notNull(),
    provider: text("provider").notNull(),
    providerAccountId: text("providerAccountId").notNull(),
    refresh_token: text("refresh_token"),
    access_token: text("access_token"),
    expires_at: integer("expires_at"),
    token_type: text("token_type"),
    scope: text("scope"),
    id_token: text("id_token"),
    session_state: text("session_state"),
  },
  (account) => [primaryKey({ columns: [account.provider, account.providerAccountId] })]
)

export const sessions = pgTable("session", {
  sessionToken: text("sessionToken").primaryKey(),
  userId: text("userId").notNull().references(() => users.id, { onDelete: "cascade" }),
  expires: timestamp("expires", { mode: "date" }).notNull(),
})

export const verificationTokens = pgTable("verificationToken", {
    identifier: text("identifier").notNull(),
    token: text("token").notNull(),
    expires: timestamp("expires", { mode: "date" }).notNull(),
  },
  (verificationToken) => [primaryKey({ columns: [verificationToken.identifier, verificationToken.token] })]
)

export const guestbook = pgTable("guestbook", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  userId: text("userId").notNull().references(() => users.id, { onDelete: "cascade" }),
  message: text("message").notNull(),
  topic: text("topic").default("General").notNull(),
  isRead: boolean("is_read").default(false),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
})

export const semesters = pgTable(
  "semesters",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    number: integer("number").notNull().unique(),
    label: text("label").notNull(),
    startDate: timestamp("start_date", { mode: "date" }).notNull(),
    endDate: timestamp("end_date", { mode: "date" }).notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => [
    check("semesters_number_check", sql`${t.number} >= 1`),
    check("semesters_date_range_check", sql`${t.endDate} >= ${t.startDate}`),
  ]
)

export const projects = pgTable(
  "projects",
  {
    id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
    title: text("title").notNull(),
    description: text("description").notNull(),
    category: text("category").default("Eksperimen").notNull(),
    imageUrl: text("image_url"),
    demoUrl: text("demo_url"),
    repoUrl: text("repo_url"),
    techStack: text("tech_stack"),
    isFeatured: boolean("is_featured").default(false),
    featuredOrder: integer("featured_order"),
    sortDate: timestamp("sort_date", { mode: "date" }).defaultNow().notNull(),
    createdAt: timestamp("created_at").defaultNow(),
  },
  (t) => [
    check(
      "projects_category_check",
      sql`${t.category} IN ('Kampus', 'Eksperimen', 'Lomba', 'Fork')`
    ),
    index("projects_category_sort_idx").on(t.category, t.sortDate),
  ]
)

export const projectSemesters = pgTable(
  "project_semesters",
  {
    projectId: text("project_id")
      .notNull()
      .references(() => projects.id, { onDelete: "cascade" }),
    semesterId: uuid("semester_id")
      .notNull()
      .references(() => semesters.id, { onDelete: "cascade" }),
  },
  (t) => [primaryKey({ columns: [t.projectId, t.semesterId] })]
)

export const projectPeriods = pgTable(
  "project_periods",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    projectId: text("project_id")
      .notNull()
      .references(() => projects.id, { onDelete: "cascade" }),
    startDate: timestamp("start_date", { mode: "date" }).notNull(),
    endDate: timestamp("end_date", { mode: "date" }),
    sortOrder: integer("sort_order").default(0).notNull(),
  },
  (t) => [
    check(
      "project_periods_date_range_check",
      sql`${t.endDate} IS NULL OR ${t.endDate} >= ${t.startDate}`
    ),
    index("project_periods_project_idx").on(t.projectId),
  ]
)

export const projectRepos = pgTable(
  "project_repos",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    projectId: text("project_id")
      .notNull()
      .references(() => projects.id, { onDelete: "cascade" }),
    label: text("label").notNull(),
    url: text("url").notNull(),
    sortOrder: integer("sort_order").default(0).notNull(),
  },
  (t) => [index("project_repos_project_idx").on(t.projectId)]
)

export const profile = pgTable("profile", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  fullName: text("full_name"),
  headline: text("headline"),
  bio: text("bio").notNull().default(""),
  avatarUrl: text("avatar_url"),
  location: text("location"),
  cvUrl: text("cv_url"),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
})

export const experience = pgTable("experience", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  profileId: text("profile_id").notNull().references(() => profile.id, { onDelete: "cascade" }),
  company: text("company").notNull(),
  role: text("role").notNull(),
  description: text("description"),
  startDate: timestamp("start_date", { mode: "date" }).notNull(),
  endDate: timestamp("end_date", { mode: "date" }),
  isCurrent: boolean("is_current").default(false).notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
})

export const techDomains = pgTable("tech_domains", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull().unique(),
  sortOrder: integer("sort_order").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
})

export const techStack = pgTable("tech_stack", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  name: text("name").notNull(),
  category: text("category"),
  iconName: text("icon_name"),
  domainOrder: integer("domain_order").default(0).notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
})

export const visitors = pgTable("visitors", {
  id: serial("id").primaryKey(),
  ipAddress: varchar("ip_address", { length: 45 }),
  userAgent: text("user_agent"),
  visitedAt: timestamp("visited_at").defaultNow(),
});

export const messages = pgTable("messages", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: text("user_id"),
  content: text("content").notNull(),
  isRead: boolean("is_read").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

export const aiChatUsage = pgTable(
  "ai_chat_usage",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    clientHash: text("client_hash").notNull(),
    bucketDate: text("bucket_date").notNull(),
    requestCount: integer("request_count").default(1).notNull(),
    windowStartedAt: timestamp("window_started_at", { mode: "date" })
      .defaultNow()
      .notNull(),
    windowCount: integer("window_count").default(1).notNull(),
    lastRequestAt: timestamp("last_request_at", { mode: "date" })
      .defaultNow()
      .notNull(),
  },
  (t) => [
    uniqueIndex("ai_chat_usage_client_date_idx").on(
      t.clientHash,
      t.bucketDate
    ),
    index("ai_chat_usage_bucket_date_idx").on(t.bucketDate),
    check("ai_chat_usage_req_count_check", sql`${t.requestCount} >= 1`),
    check("ai_chat_usage_win_count_check", sql`${t.windowCount} >= 1`),
  ]
);

export const guestbookReplies = pgTable("guestbook_replies", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  guestbookId: text("guestbook_id").notNull().references(() => guestbook.id, { onDelete: "cascade" }),
  userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  content: text("content").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const guestbookLikes = pgTable("guestbook_likes", {
    guestbookId: text("guestbook_id").notNull().references(() => guestbook.id, { onDelete: "cascade" }),
    userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => [primaryKey({ columns: [table.guestbookId, table.userId] })]
);

export const guestbookReplyLikes = pgTable("guestbook_reply_likes", {
    replyId: text("reply_id").notNull().references(() => guestbookReplies.id, { onDelete: "cascade" }),
    userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => [primaryKey({ columns: [table.replyId, table.userId] })]
);

export const notifications = pgTable("notifications", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  triggerUserId: text("trigger_user_id").references(() => users.id, { onDelete: "set null" }),
  type: text("type").notNull(),
  referenceId: text("reference_id"),
  isRead: boolean("is_read").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// 👇 BLOG POSTS SCHEMA
export const posts = pgTable(
  "posts",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    title: text("title").notNull(),
    slug: text("slug").notNull().unique(),
    excerpt: text("excerpt").notNull(),
    content: text("content").notNull(),
    images: json("images").$type<string[]>().default([]),
    tags: text("tags"),
    projectId: text("project_id").references(() => projects.id, {
      onDelete: "set null",
    }),
    isPublished: boolean("is_published").default(false),
    viewCount: integer("view_count").default(0),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (t) => [index("posts_project_id_idx").on(t.projectId)]
);

export const certificates = pgTable(
  "certificates",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    title: text("title").notNull(),
    issuer: text("issuer").notNull(),
    category: text("category").notNull(),
    issuedAt: timestamp("issued_at", { mode: "date" }).notNull(),
    imageUrl: text("image_url"),
    credentialUrl: text("credential_url"),
    isFeatured: boolean("is_featured").default(false).notNull(),
    featuredOrder: integer("featured_order"),
    projectId: text("project_id").references(() => projects.id, {
      onDelete: "set null",
    }),
    postId: uuid("post_id").references(() => posts.id, {
      onDelete: "set null",
    }),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => [
    check(
      "certificates_category_check",
      sql`${t.category} IN ('Lomba', 'Sertifikasi', 'Penghargaan')`
    ),
    index("certificates_issued_at_idx").on(t.issuedAt),
    index("certificates_project_id_idx").on(t.projectId),
  ]
);

// 👇 BLOG LIKES SCHEMA
export const postLikes = pgTable(
  "post_likes",
  {
    postId: uuid("post_id")
      .notNull()
      .references(() => posts.id, { onDelete: "cascade" }),
    userId: text("user_id") 
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => [primaryKey({ columns: [t.postId, t.userId] })]
);

// =========================================
// 2. RELATIONS - LENGKAP & SIMETRIS
// =========================================

// GUESTBOOK
export const guestbookRelations = relations(guestbook, ({ one, many }) => ({
  user: one(users, {
    fields: [guestbook.userId],
    references: [users.id],
  }),
  replies: many(guestbookReplies),  
  likes: many(guestbookLikes),      
}));

// REPLIES
export const guestbookRepliesRelations = relations(guestbookReplies, ({ one, many }) => ({
  user: one(users, {
    fields: [guestbookReplies.userId],
    references: [users.id],
  }),
  guestbook: one(guestbook, {
    fields: [guestbookReplies.guestbookId],
    references: [guestbook.id],
  }),
  likes: many(guestbookReplyLikes),  
}));

// LIKES
export const guestbookLikesRelations = relations(guestbookLikes, ({ one }) => ({
  user: one(users, {
    fields: [guestbookLikes.userId],
    references: [users.id],
  }),
  guestbook: one(guestbook, {
    fields: [guestbookLikes.guestbookId],
    references: [guestbook.id],
  }),
}));

// REPLY LIKES
export const guestbookReplyLikesRelations = relations(guestbookReplyLikes, ({ one }) => ({
  user: one(users, {
    fields: [guestbookReplyLikes.userId],
    references: [users.id],
  }),
  reply: one(guestbookReplies, {
    fields: [guestbookReplyLikes.replyId],
    references: [guestbookReplies.id],
  }),
}));

// USERS - 🔥 FIX DI SINI (relationName)
export const usersRelations = relations(users, ({ many }) => ({
  guestbooks: many(guestbook),
  guestbookReplies: many(guestbookReplies),
  guestbookLikes: many(guestbookLikes),
  guestbookReplyLikes: many(guestbookReplyLikes),
  
  // Kita beri nama khusus agar Drizzle tau ini relasi ke 'userId' (Penerima)
  notifications: many(notifications, { relationName: "user_notifications" }),
  
  postLikes: many(postLikes), 
}));

// NOTIFICATIONS - 🔥 FIX DI SINI (relationName)
export const notificationsRelations = relations(notifications, ({ one }) => ({
  // Relasi ke User Penerima (userId) -> Pakai nama yg sama: "user_notifications"
  user: one(users, {
    fields: [notifications.userId],
    references: [users.id],
    relationName: "user_notifications", 
  }),
  
  // Relasi ke User Pengirim (triggerUserId) -> Pakai nama beda: "user_triggered_notifications"
  triggerUser: one(users, {
    fields: [notifications.triggerUserId],
    references: [users.id],
    relationName: "user_triggered_notifications",
  }),
}));

// BLOG & PROJECT RELATIONS
export const semestersRelations = relations(semesters, ({ many }) => ({
  projectSemesters: many(projectSemesters),
}));

export const projectsRelations = relations(projects, ({ many }) => ({
  projectSemesters: many(projectSemesters),
  periods: many(projectPeriods),
  repos: many(projectRepos),
  posts: many(posts),
  certificates: many(certificates),
}));

export const projectSemestersRelations = relations(
  projectSemesters,
  ({ one }) => ({
    project: one(projects, {
      fields: [projectSemesters.projectId],
      references: [projects.id],
    }),
    semester: one(semesters, {
      fields: [projectSemesters.semesterId],
      references: [semesters.id],
    }),
  })
);

export const projectPeriodsRelations = relations(projectPeriods, ({ one }) => ({
  project: one(projects, {
    fields: [projectPeriods.projectId],
    references: [projects.id],
  }),
}));

export const projectReposRelations = relations(projectRepos, ({ one }) => ({
  project: one(projects, {
    fields: [projectRepos.projectId],
    references: [projects.id],
  }),
}));

export const postsRelations = relations(posts, ({ one, many }) => ({
  likes: many(postLikes),
  project: one(projects, {
    fields: [posts.projectId],
    references: [projects.id],
  }),
  certificates: many(certificates),
}));

export const certificatesRelations = relations(certificates, ({ one }) => ({
  project: one(projects, {
    fields: [certificates.projectId],
    references: [projects.id],
  }),
  post: one(posts, {
    fields: [certificates.postId],
    references: [posts.id],
  }),
}));

export const postLikesRelations = relations(postLikes, ({ one }) => ({
  post: one(posts, {
    fields: [postLikes.postId],
    references: [posts.id],
  }),
  user: one(users, {
    fields: [postLikes.userId],
    references: [users.id],
  }),
}));

export const profileRelations = relations(profile, ({ many }) => ({
  experiences: many(experience),
}));

export const experienceRelations = relations(experience, ({ one }) => ({
  profile: one(profile, {
    fields: [experience.profileId],
    references: [profile.id],
  }),
}));