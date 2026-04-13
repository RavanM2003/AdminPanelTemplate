import { EntityManagementPage } from "@/components/crud/entity-management-page";
import { roomsModuleConfig } from "@/data/module-configs";

export function RoomsPage() {
  return <EntityManagementPage config={roomsModuleConfig} />;
}
