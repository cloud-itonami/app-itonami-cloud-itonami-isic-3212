export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-3212" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-321-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.imitationjewelleryworkshopplantoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic3212" as const;
export const ONTOLOGY_DISPLAY_NAME = "Imitation Jewellery Workshop Plant Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC 3212 imitation-jewellery workshop plant operations covering casting, plating, finishing, quality, maintenance, and shipment coordination." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/imitation-jewellery-workshop-plant-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProductionBatch": "batchId",
  "CastingEquipment": "equipmentId",
  "QualityInspectionRecord": "inspectionId",
  "ShipmentOrder": "shipmentId",
  "SafetyConcernFlag": "concernId",
  "WorkshopOperator": "operatorId"
} as const;
export const ACTION_BINDINGS = {
  "log-production-batch": {
    "objectType": "ProductionBatch",
    "primaryKey": "batchId"
  },
  "flag-safety-concern": {
    "objectType": "SafetyConcernFlag",
    "primaryKey": "concernId"
  },
  "schedule-equipment-maintenance": {
    "objectType": "CastingEquipment",
    "primaryKey": "equipmentId"
  },
  "dispatch-shipment-order": {
    "objectType": "ShipmentOrder",
    "primaryKey": "shipmentId"
  },
  "record-quality-inspection": {
    "objectType": "QualityInspectionRecord",
    "primaryKey": "inspectionId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
