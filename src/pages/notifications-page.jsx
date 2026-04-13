import { EntityManagementPage } from "@/components/crud/entity-management-page";
import { notificationsModuleConfig } from "@/data/module-configs";

export function NotificationsPage() {
  return <EntityManagementPage config={notificationsModuleConfig} />;
}
