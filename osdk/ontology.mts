import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-6010 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objBroadcastLicenseScope = defineObject({
  apiName: "BroadcastLicenseScope",
  displayName: "Broadcast License Scope",
  pluralDisplayName: "Broadcast License Scopes",
  description: "A licensed frequency and coverage area authorized for radio broadcast transmission under ISIC 6010.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    licenseNumber: str(),
    frequencyBandKhz: int(),
    coverageRadiusKm: dbl(),
    isActive: bool(),
    issuedAt: ts(),
    expiresAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTransmitterStation = defineObject({
  apiName: "TransmitterStation",
  displayName: "Transmitter Station",
  pluralDisplayName: "Transmitter Stations",
  description: "A physical broadcast transmitter site with associated equipment and inspection history.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    stationCode: str(),
    towerHeightMeters: dbl(),
    transmitterPowerKw: dbl(),
    lastInspectionAt: ts(),
    isOperational: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProgramScheduleEntry = defineObject({
  apiName: "ProgramScheduleEntry",
  displayName: "Program Schedule Entry",
  pluralDisplayName: "Program Schedule Entrys",
  description: "A scheduled broadcast program slot within the station's programming calendar.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    programTitle: str(),
    scheduledStart: ts(),
    scheduledEnd: ts(),
    durationMinutes: int(),
    isPublicInterest: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAdvertisingBillingRecord = defineObject({
  apiName: "AdvertisingBillingRecord",
  displayName: "Advertising Billing Record",
  pluralDisplayName: "Advertising Billing Records",
  description: "A billing record for advertising slots sold against program schedule entries.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    advertiserName: str(),
    slotDurationSeconds: int(),
    billingAmountYen: dbl(),
    invoiceIssuedAt: ts(),
    isPaid: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEquipmentInspectionReport = defineObject({
  apiName: "EquipmentInspectionReport",
  displayName: "Equipment Inspection Report",
  pluralDisplayName: "Equipment Inspection Reports",
  description: "A robot-generated inspection report for transmitter or studio equipment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    inspectionId: str(),
    robotOperatorId: str(),
    findingsCount: int(),
    severityScore: dbl(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceApprovalRecord = defineObject({
  apiName: "GovernanceApprovalRecord",
  displayName: "Governance Approval Record",
  pluralDisplayName: "Governance Approval Records",
  description: "A record of human sign-off or automated gating decisions made by the Radio Broadcast Governor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    approvalId: str(),
    approverId: str(),
    decision: str(),
    riskLevel: str(),
    decidedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkLicenseCoversStation = defineLink({
  apiName: "licenseCoversStation",
  one: {
    object: objBroadcastLicenseScope,
    metadata: {
      apiName: "coveredStations",
      displayName: "coveredStations",
      pluralDisplayName: "coveredStations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTransmitterStation,
    metadata: {
      apiName: "coveringLicense",
      displayName: "coveringLicense",
      pluralDisplayName: "coveringLicense",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStationHasInspection = defineLink({
  apiName: "stationHasInspection",
  one: {
    object: objTransmitterStation,
    metadata: {
      apiName: "inspectionReports",
      displayName: "inspectionReports",
      pluralDisplayName: "inspectionReports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEquipmentInspectionReport,
    metadata: {
      apiName: "inspectedStation",
      displayName: "inspectedStation",
      pluralDisplayName: "inspectedStation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkScheduleEntryHasBilling = defineLink({
  apiName: "scheduleEntryHasBilling",
  one: {
    object: objProgramScheduleEntry,
    metadata: {
      apiName: "billingRecords",
      displayName: "billingRecords",
      pluralDisplayName: "billingRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAdvertisingBillingRecord,
    metadata: {
      apiName: "scheduleEntry",
      displayName: "scheduleEntry",
      pluralDisplayName: "scheduleEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorApprovesAction = defineLink({
  apiName: "governorApprovesAction",
  one: {
    object: objGovernanceApprovalRecord,
    metadata: {
      apiName: "approvedStations",
      displayName: "approvedStations",
      pluralDisplayName: "approvedStations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTransmitterStation,
    metadata: {
      apiName: "approvalRecord",
      displayName: "approvalRecord",
      pluralDisplayName: "approvalRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLicenseScopeGovernsSchedule = defineLink({
  apiName: "licenseScopeGovernsSchedule",
  one: {
    object: objBroadcastLicenseScope,
    metadata: {
      apiName: "governedScheduleEntries",
      displayName: "governedScheduleEntries",
      pluralDisplayName: "governedScheduleEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProgramScheduleEntry,
    metadata: {
      apiName: "governingLicense",
      displayName: "governingLicense",
      pluralDisplayName: "governingLicense",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterBroadcastLicense = defineCreateObjectAction({
  objectType: objBroadcastLicenseScope,
  apiName: "register-broadcast-license",
  displayName: "Register Broadcast License",
  description: "Register a new broadcast license scope with frequency, coverage area, and validity dates.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    licenseNumber: reqStr(),
    frequencyBandKhz: reqInt(),
    coverageRadiusKm: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunRobotInspection = defineCreateObjectAction({
  objectType: objEquipmentInspectionReport,
  apiName: "run-robot-inspection",
  displayName: "Run Robot Inspection",
  description: "Trigger a robot-assisted transmitter or studio equipment inspection and generate a report.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    inspectionId: reqStr(),
    robotOperatorId: reqStr(),
    findingsCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveHighRiskTransmission = defineCreateObjectAction({
  objectType: objGovernanceApprovalRecord,
  apiName: "approve-high-risk-transmission",
  displayName: "Approve High-Risk Transmission",
  description: "Record human sign-off for a high or safety-critical broadcast action gated by the Radio Broadcast Governor.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    approvalId: reqStr(),
    approverId: reqStr(),
    decision: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueAdvertisingInvoice = defineCreateObjectAction({
  objectType: objAdvertisingBillingRecord,
  apiName: "issue-advertising-invoice",
  displayName: "Issue Advertising Invoice",
  description: "Create a billing record for an advertising slot against a program schedule entry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    advertiserName: reqStr(),
    slotDurationSeconds: reqInt(),
    billingAmountYen: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateTransmitterStation = defineCreateObjectAction({
  objectType: objTransmitterStation,
  apiName: "deactivate-transmitter-station",
  displayName: "Deactivate Transmitter Station",
  description: "Mark a transmitter station as non-operational pending maintenance or license review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    stationCode: reqStr(),
    towerHeightMeters: reqDbl(),
    transmitterPowerKw: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
