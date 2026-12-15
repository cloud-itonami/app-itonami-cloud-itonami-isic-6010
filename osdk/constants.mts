export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-6010" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-601-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.radiobroadcastoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic6010" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Radio Broadcasting Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 6010 radio broadcast station operations covering license scope, transmitter inspection, program scheduling, and advertising billing under robotics-assisted governance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/radio-broadcast-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "BroadcastLicenseScope": "entityId",
  "TransmitterStation": "entityId",
  "ProgramScheduleEntry": "entityId",
  "AdvertisingBillingRecord": "entityId",
  "EquipmentInspectionReport": "entityId",
  "GovernanceApprovalRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-broadcast-license": {
    "objectType": "BroadcastLicenseScope",
    "primaryKey": "entityId"
  },
  "run-robot-inspection": {
    "objectType": "EquipmentInspectionReport",
    "primaryKey": "entityId"
  },
  "approve-high-risk-transmission": {
    "objectType": "GovernanceApprovalRecord",
    "primaryKey": "entityId"
  },
  "issue-advertising-invoice": {
    "objectType": "AdvertisingBillingRecord",
    "primaryKey": "entityId"
  },
  "deactivate-transmitter-station": {
    "objectType": "TransmitterStation",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
