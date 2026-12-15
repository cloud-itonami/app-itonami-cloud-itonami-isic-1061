export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-1061" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-106-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.grainmillproductscoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic1061" as const;
export const ONTOLOGY_DISPLAY_NAME = "Grain Mill Products Coordination Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for autonomous, compliant coordination of grain-mill-products manufacturing plant operations from grain intake through milling, inspection, allergen labeling, and finished-product logistics." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/grain-mill-products-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProductionBatch": "batchId",
  "EquipmentMaintenanceRecord": "maintenanceId",
  "FoodSafetyConcern": "concernId",
  "FinishedProductShipment": "shipmentId",
  "AuditLedgerEntry": "entryId",
  "GrainIntakeRecord": "intakeId"
} as const;
export const ACTION_BINDINGS = {
  "open-production-batch": {
    "objectType": "ProductionBatch",
    "primaryKey": "batchId"
  },
  "escalate-food-safety-concern": {
    "objectType": "FoodSafetyConcern",
    "primaryKey": "concernId"
  },
  "schedule-equipment-maintenance": {
    "objectType": "EquipmentMaintenanceRecord",
    "primaryKey": "maintenanceId"
  },
  "dispatch-finished-shipment": {
    "objectType": "FinishedProductShipment",
    "primaryKey": "shipmentId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entryId"
  },
  "record-grain-intake-inspection": {
    "objectType": "GrainIntakeRecord",
    "primaryKey": "intakeId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
