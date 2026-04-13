import { EntityManagementPage } from "@/components/crud/entity-management-page";
import { meetingsModuleConfig } from "@/data/module-configs";

export function MeetingsPage() {
  return <EntityManagementPage config={meetingsModuleConfig} />;
}
