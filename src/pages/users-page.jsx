import { EntityManagementPage } from "@/components/crud/entity-management-page";
import { usersModuleConfig } from "@/data/module-configs";

export function UsersPage() {
  return <EntityManagementPage config={usersModuleConfig} />;
}
