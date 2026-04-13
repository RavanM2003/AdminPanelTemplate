import { EntityManagementPage } from "@/components/crud/entity-management-page";
import { participantsModuleConfig } from "@/data/module-configs";

export function ParticipantsPage() {
  return <EntityManagementPage config={participantsModuleConfig} />;
}
