import { Request, Response } from "express";
import catchAsync from "../../utils/catchAsync";
import sendResponse from "../../utils/sendResponse";
import { Service } from "../services/services.model";
import { Project } from "../projects/projects.model";
import { Team } from "../team/team.model";
import { Blog } from "../blogs/blogs.model";
import { Product } from "../products/products.model";
import { Testimonial } from "../testimonials/testimonials.model";
import { Faq } from "../faqs/faqs.model";
import { Pricing } from "../pricing/pricing.model";
import { Gallery } from "../gallery/gallery.model";
import { Message } from "../messages/messages.model";
import { Subscriber } from "../subscribers/subscribers.model";
import { IStats } from "./stats.interface";

const getStats = catchAsync(async (_req: Request, res: Response) => {
  const [services, projects, team, blogs, products, testimonials, faqs, pricing, gallery, messages, subscribers, newMessages] =
    await Promise.all([
      Service.countDocuments(),
      Project.countDocuments(),
      Team.countDocuments(),
      Blog.countDocuments(),
      Product.countDocuments(),
      Testimonial.countDocuments(),
      Faq.countDocuments(),
      Pricing.countDocuments(),
      Gallery.countDocuments(),
      Message.countDocuments(),
      Subscriber.countDocuments(),
      Message.countDocuments({ status: "new" }),
    ]);

  const data: IStats = {
    services,
    projects,
    team,
    blogs,
    products,
    testimonials,
    faqs,
    pricing,
    gallery,
    messages,
    subscribers,
    newMessages,
  };

  sendResponse(res, { statusCode: 200, message: "Stats retrieved successfully", data });
});

export const StatsController = { getStats };
