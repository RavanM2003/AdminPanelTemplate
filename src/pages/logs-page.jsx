import { EntityManagementPage } from "@/components/crud/entity-management-page";
import { logsModuleConfig } from "@/data/module-configs";

export function LogsPage() {
  return <EntityManagementPage config={logsModuleConfig} />;
}
