import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { BroadcastLicenseScope } from './BroadcastLicenseScope.js';
import type { EquipmentInspectionReport } from './EquipmentInspectionReport.js';
import type { GovernanceApprovalRecord } from './GovernanceApprovalRecord.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace TransmitterStation {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isOperational'
    | 'lastInspectionAt'
    | 'stationCode'
    | 'towerHeightMeters'
    | 'transmitterPowerKw'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly approvalRecord: $SingleLinkAccessor<GovernanceApprovalRecord>;
    readonly coveringLicense: $SingleLinkAccessor<BroadcastLicenseScope>;
    readonly inspectionReports: EquipmentInspectionReport.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsOperational'
     */
    readonly isOperational: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastInspectionAt'
     */
    readonly lastInspectionAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StationCode'
     */
    readonly stationCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TowerHeightMeters'
     */
    readonly towerHeightMeters: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TransmitterPowerKw'
     */
    readonly transmitterPowerKw: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<TransmitterStation, TransmitterStation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TransmitterStation.Props = keyof TransmitterStation.Props,
  > = $Osdk.Instance<TransmitterStation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TransmitterStation.Props = keyof TransmitterStation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TransmitterStation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TransmitterStation';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TransmitterStation.ObjectSet;
    props: TransmitterStation.Props;
    linksType: TransmitterStation.Links;
    strictProps: TransmitterStation.StrictProps;
    requiredProps: 'entityId';
    apiName: 'TransmitterStation';
    description: 'A physical broadcast transmitter site with associated equipment and inspection history.';
    displayName: 'Transmitter Station';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      approvalRecord: $ObjectMetadata.Link<GovernanceApprovalRecord, false>;
      coveringLicense: $ObjectMetadata.Link<BroadcastLicenseScope, false>;
      inspectionReports: $ObjectMetadata.Link<EquipmentInspectionReport, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsOperational'
       */
      isOperational: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastInspectionAt'
       */
      lastInspectionAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StationCode'
       */
      stationCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TowerHeightMeters'
       */
      towerHeightMeters: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TransmitterPowerKw'
       */
      transmitterPowerKw: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.TransmitterStation';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const TransmitterStation = {
  type: 'object',
  apiName: 'TransmitterStation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TransmitterStation',
  },
} satisfies TransmitterStation & { internalDoNotUseMetadata: { rid: string } } as TransmitterStation;
