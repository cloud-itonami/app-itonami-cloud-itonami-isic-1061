import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objProductionBatch = defineObject({
  apiName: "ProductionBatch",
  displayName: "Production Batch",
  pluralDisplayName: "Production Batchs",
  description: "A logged production batch tracking grain intake, milling parameters, and evidence checklist for a run of flour, meal, semolina, or groats.",
  primaryKeyPropertyApiName: "batchId",
  titlePropertyApiName: "batchId",
  implementsInterfaces: interfaceMapping,
  properties: {
    batchId: str(),
    grainType: str(),
    intakeWeightKg: dbl(),
    millingParameters: str(),
    evidenceChecklist: str(),
    batchOpenedAt: ts(),
    batchClosedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEquipmentMaintenanceRecord = defineObject({
  apiName: "EquipmentMaintenanceRecord",
  displayName: "Equipment Maintenance Record",
  pluralDisplayName: "Equipment Maintenance Records",
  description: "A maintenance scheduling record for roller mills, sifters, purifiers, and magnets used in grain-mill processing.",
  primaryKeyPropertyApiName: "maintenanceId",
  titlePropertyApiName: "maintenanceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    maintenanceId: str(),
    equipmentType: str(),
    scheduledDate: ts(),
    completedDate: ts(),
    technicianId: str(),
    isCompleted: bool(),
    notes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFoodSafetyConcern = defineObject({
  apiName: "FoodSafetyConcern",
  displayName: "Food Safety Concern",
  pluralDisplayName: "Food Safety Concerns",
  description: "An escalated food-safety concern such as mycotoxin contamination or foreign-material detection during grain-mill processing.",
  primaryKeyPropertyApiName: "concernId",
  titlePropertyApiName: "concernId",
  implementsInterfaces: interfaceMapping,
  properties: {
    concernId: str(),
    concernType: str(),
    severityLevel: int(),
    detectedAt: ts(),
    resolvedAt: ts(),
    isResolved: bool(),
    affectedBatchId: str(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFinishedProductShipment = defineObject({
  apiName: "FinishedProductShipment",
  displayName: "Finished Product Shipment",
  pluralDisplayName: "Finished Product Shipments",
  description: "A shipment record for finished grain-mill products (flour, meal, semolina, groats) ready for distribution.",
  primaryKeyPropertyApiName: "shipmentId",
  titlePropertyApiName: "shipmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    shipmentId: str(),
    productType: str(),
    totalWeightKg: dbl(),
    destinationFacility: str(),
    shippedAt: ts(),
    isDelivered: bool(),
    allergenLabelVerified: bool(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An append-only audit ledger entry recording governance decisions, state transitions, and compliance events.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    eventType: str(),
    actorId: str(),
    occurredAt: ts(),
    payloadHash: str(),
    isImmutable: bool(),
    maintenanceId: str(),
    concernId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGrainIntakeRecord = defineObject({
  apiName: "GrainIntakeRecord",
  displayName: "Grain Intake Record",
  pluralDisplayName: "Grain Intake Records",
  description: "A record of raw grain received at the plant, including quality inspection results and supplier information.",
  primaryKeyPropertyApiName: "intakeId",
  titlePropertyApiName: "intakeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    intakeId: str(),
    supplierId: str(),
    grainType: str(),
    weightKg: dbl(),
    moisturePercent: dbl(),
    ashContentPercent: dbl(),
    receivedAt: ts(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBatchContainsIntake = defineLink({
  apiName: "batchContainsIntake",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "intakeRecords",
      displayName: "intakeRecords",
      pluralDisplayName: "intakeRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGrainIntakeRecord,
    metadata: {
      apiName: "parentBatch",
      displayName: "parentBatch",
      pluralDisplayName: "parentBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkBatchHasFoodSafetyConcern = defineLink({
  apiName: "batchHasFoodSafetyConcern",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "foodSafetyConcerns",
      displayName: "foodSafetyConcerns",
      pluralDisplayName: "foodSafetyConcerns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFoodSafetyConcern,
    metadata: {
      apiName: "affectedBatch",
      displayName: "affectedBatch",
      pluralDisplayName: "affectedBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkBatchProducesShipment = defineLink({
  apiName: "batchProducesShipment",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "shipments",
      displayName: "shipments",
      pluralDisplayName: "shipments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFinishedProductShipment,
    metadata: {
      apiName: "sourceBatch",
      displayName: "sourceBatch",
      pluralDisplayName: "sourceBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkEquipmentMaintainedByRecord = defineLink({
  apiName: "equipmentMaintainedByRecord",
  one: {
    object: objEquipmentMaintenanceRecord,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "relatedMaintenance",
      displayName: "relatedMaintenance",
      pluralDisplayName: "relatedMaintenance",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "maintenanceId",
});

export const linkFoodSafetyConcernLoggedInLedger = defineLink({
  apiName: "foodSafetyConcernLoggedInLedger",
  one: {
    object: objFoodSafetyConcern,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "relatedConcern",
      displayName: "relatedConcern",
      pluralDisplayName: "relatedConcern",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "concernId",
});

export const actionOpenProductionBatch = defineCreateObjectAction({
  objectType: objProductionBatch,
  apiName: "open-production-batch",
  displayName: "Open Production Batch",
  description: "Opens a new production batch by recording grain intake details and initializing the evidence checklist.",
  status: "active",
  parameterConfiguration: {
    batchId: reqStr(),
    grainType: reqStr(),
    intakeWeightKg: reqDbl(),
    millingParameters: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateFoodSafetyConcern = defineCreateObjectAction({
  objectType: objFoodSafetyConcern,
  apiName: "escalate-food-safety-concern",
  displayName: "Escalate Food Safety Concern",
  description: "Creates and escalates a food-safety concern (mycotoxin contamination, foreign-material detection) linked to a production batch.",
  status: "active",
  parameterConfiguration: {
    concernId: reqStr(),
    concernType: reqStr(),
    severityLevel: reqInt(),
    detectedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleEquipmentMaintenance = defineCreateObjectAction({
  objectType: objEquipmentMaintenanceRecord,
  apiName: "schedule-equipment-maintenance",
  displayName: "Schedule Equipment Maintenance",
  description: "Schedules maintenance for roller mills, sifters, purifiers, or magnets and assigns licensed plant staff.",
  status: "active",
  parameterConfiguration: {
    maintenanceId: reqStr(),
    equipmentType: reqStr(),
    scheduledDate: reqTs(),
    completedDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchFinishedShipment = defineCreateObjectAction({
  objectType: objFinishedProductShipment,
  apiName: "dispatch-finished-shipment",
  displayName: "Dispatch Finished Product Shipment",
  description: "Dispatches a finished-product shipment after verifying allergen labeling and quality checks.",
  status: "active",
  parameterConfiguration: {
    shipmentId: reqStr(),
    productType: reqStr(),
    totalWeightKg: reqDbl(),
    destinationFacility: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Appends a new immutable entry to the append-only audit ledger recording a governance or compliance event.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    eventType: reqStr(),
    actorId: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGrainIntakeInspection = defineCreateObjectAction({
  objectType: objGrainIntakeRecord,
  apiName: "record-grain-intake-inspection",
  displayName: "Record Grain Intake Inspection",
  description: "Records quality inspection results (moisture, ash content, granulation) for received grain.",
  status: "active",
  parameterConfiguration: {
    intakeId: reqStr(),
    supplierId: reqStr(),
    grainType: reqStr(),
    weightKg: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
