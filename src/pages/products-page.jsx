import { EntityManagementPage } from "@/components/crud/entity-management-page";
import { productsModuleConfig } from "@/data/module-configs";

export function ProductsPage() {
  return <EntityManagementPage config={productsModuleConfig} />;
}
