import { Router } from "express";
import { AuthRoutes } from "../modules/auth/auth.route";
import { UserRoutes } from "../modules/user/user.route";
import { StatsRoutes } from "../modules/stats/stats.route";
import { ServiceRoutes } from "../modules/services/services.route";
import { ProjectRoutes } from "../modules/projects/projects.route";
import { TeamRoutes } from "../modules/team/team.route";
import { BlogRoutes } from "../modules/blogs/blogs.route";
import { ProductRoutes } from "../modules/products/products.route";
import { TestimonialRoutes } from "../modules/testimonials/testimonials.route";
import { FaqRoutes } from "../modules/faqs/faqs.route";
import { PricingRoutes } from "../modules/pricing/pricing.route";
import { GalleryRoutes } from "../modules/gallery/gallery.route";
import { MessageRoutes } from "../modules/messages/messages.route";
import { SubscriberRoutes } from "../modules/subscribers/subscribers.route";

const router = Router();

const moduleRoutes = [
  { path: "/auth", route: AuthRoutes },
  { path: "/users", route: UserRoutes },
  { path: "/stats", route: StatsRoutes },
  { path: "/services", route: ServiceRoutes },
  { path: "/projects", route: ProjectRoutes },
  { path: "/team", route: TeamRoutes },
  { path: "/blogs", route: BlogRoutes },
  { path: "/products", route: ProductRoutes },
  { path: "/testimonials", route: TestimonialRoutes },
  { path: "/faqs", route: FaqRoutes },
  { path: "/pricing", route: PricingRoutes },
  { path: "/gallery", route: GalleryRoutes },
  { path: "/messages", route: MessageRoutes },
  { path: "/subscribers", route: SubscriberRoutes },
];

moduleRoutes.forEach((item) => router.use(item.path, item.route));

export default router;
