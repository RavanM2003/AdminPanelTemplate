import { EntityManagementPage } from "@/components/crud/entity-management-page";
import { ordersModuleConfig } from "@/data/module-configs";

export function OrdersPage() {
  return <EntityManagementPage config={ordersModuleConfig} />;
}
