import config from "../config";
import { User } from "../modules/user/user.model";

const seedSuperAdmin = async () => {
  const existing = await User.findOne({ role: "superadmin" });
  if (existing) return;

  await User.create({
    name: config.superAdmin.name,
    email: config.superAdmin.email,
    password: config.superAdmin.password,
    role: "superadmin",
    isActive: true,
  });
  console.log(`Super admin created: ${config.superAdmin.email}`);
};

export default seedSuperAdmin;
