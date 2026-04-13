import { EntityManagementPage } from "@/components/crud/entity-management-page";
import { rolesModuleConfig } from "@/data/module-configs";

export function RolesPage() {
  return <EntityManagementPage config={rolesModuleConfig} />;
}
