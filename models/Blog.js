import mongoose from "mongoose";

const BlogSchema = new mongoose.Schema(
  {
    // =========================
    // BASIC INFO
    // =========================
    title: {
      type: String,
      required: true,
      trim: true,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },

    shortDescription: {
      type: String,
      maxlength: 300,
      trim: true,
    },

    content: {
      type: String,
      required: true,
    },

    excerpt: {
      type: String,
      maxlength: 500,
    },

    // =========================
    // BLOG IMAGES
    // =========================
    thumbnail: {
      url: String,
      public_id: String,
      alt: String,
    },

    bannerImage: {
      url: String,
      public_id: String,
      alt: String,
    },

    galleryImages: [
      {
        url: String,
        public_id: String,
        alt: String,
      },
    ],

    // =========================
    // CATEGORY & TAGS
    // =========================
    category: {
      type: String,
      trim: true,
      index: true,
    },

    tags: [
      {
        type: String,
        trim: true,
      },
    ],

    // =========================
    // BLOG STATUS
    // =========================
    status: {
      type: String,
      enum: ["draft", "published"],
      default: "draft",
      index: true,
    },

    featured: {
      type: Boolean,
      default: false,
    },

    trending: {
      type: Boolean,
      default: false,
    },

    // =========================
    // AUTHOR
    // =========================
    author: {
      name: String,
      email: String,
      avatar: String,
    },

    // =========================
    // SEO DETAILS
    // =========================
    seo: {
      metaTitle: {
        type: String,
        maxlength: 70,
      },

      metaDescription: {
        type: String,
        maxlength: 160,
      },

      keywords: [String],

      canonicalUrl: String,

      focusKeyword: String,

      robots: {
        type: String,
        default: "index, follow",
      },

      structuredData: {
        type: Object,
      },

      ogTitle: String,

      ogDescription: String,

      ogImage: String,

      twitterTitle: String,

      twitterDescription: String,

      twitterImage: String,
    },

    // =========================
    // ANALYTICS
    // =========================
    views: {
      type: Number,
      default: 0,
    },

    likes: {
      type: Number,
      default: 0,
    },

    shares: {
      type: Number,
      default: 0,
    },

    readingTime: {
      type: Number, // in minutes
      default: 1,
    },

    // =========================
    // COMMENTS
    // =========================
    allowComments: {
      type: Boolean,
      default: true,
    },

    // =========================
    // PUBLISHING
    // =========================
    publishedAt: {
      type: Date,
    },

    scheduledAt: {
      type: Date,
    },

    // =========================
    // LANGUAGE
    // =========================
    language: {
      type: String,
      default: "en",
    },
  },
  {
    timestamps: true,
  }
);

// =========================
// INDEXING FOR SEO & SEARCH
// =========================
BlogSchema.index({
  title: "text",
  shortDescription: "text",
  tags: "text",
  category: "text",
});

// =========================
// EXPORT MODEL
// =========================
export default mongoose.models.Blog ||
  mongoose.model("Blog", BlogSchema);