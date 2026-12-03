import mongoose, { Schema, type InferSchemaType } from "mongoose";

const ImageSchema = new Schema({ src: String, alt: String }, { _id: false });

const ProjectSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    summary: { type: String, required: true },
    tagline: { type: String, default: "" },
    badge: { type: String, default: "" },
    cardTag: { type: String, default: "" },
    cardTech: { type: [String], default: [] },
    category: { type: String, default: "" },
    status: { type: String, enum: ["live", "in-development", "completed"], default: "completed" },
    statusNote: { type: String, default: "" },
    clientNote: { type: String, default: "" },
    liveUrl: { type: String, default: null },
    description: { type: [String], default: [] }, // plain/legacy paragraphs (**bold** and [text](url) allowed)
    descriptionHtml: { type: String, default: "" }, // rich text from the admin editor (sanitised)
    stack: { type: [{ label: String, items: [String], _id: false }], default: [] },
    image: { type: ImageSchema, default: null }, // card thumbnail
    images: { type: [ImageSchema], default: [] }, // gallery
    art: { type: new Schema({ emoji: String, gradient: String }, { _id: false }), default: null },
    hasDetails: { type: Boolean, default: true },
    featured: { type: Boolean, default: false },
    published: { type: Boolean, default: true },
    order: { type: Number, default: 100 },
  },
  { timestamps: true }
);
ProjectSchema.index({ published: 1, order: 1 });

export type ProjectDoc = InferSchemaType<typeof ProjectSchema>;
export const Project: mongoose.Model<ProjectDoc> =
  mongoose.models.Project || mongoose.model<ProjectDoc>("Project", ProjectSchema);
