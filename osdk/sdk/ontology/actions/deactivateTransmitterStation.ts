import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deactivateTransmitterStation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isOperational: {
      displayName: 'IsOperational';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastInspectionAt: {
      displayName: 'LastInspectionAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    stationCode: {
      displayName: 'StationCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    towerHeightMeters: {
      displayName: 'TowerHeightMeters';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    transmitterPowerKw: {
      displayName: 'TransmitterPowerKw';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Mark a transmitter station as non-operational pending maintenance or license review.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOperational?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastInspectionAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly stationCode: ActionParam.PrimitiveType<'string'>;

    readonly towerHeightMeters: ActionParam.PrimitiveType<'double'>;

    readonly transmitterPowerKw: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a transmitter station as non-operational pending maintenance or license review.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deactivateTransmitterStation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deactivateTransmitterStation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a transmitter station as non-operational pending maintenance or license review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isOperational]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastInspectionAt]
 * @param {ActionParam.PrimitiveType<"string">} stationCode
 * @param {ActionParam.PrimitiveType<"double">} towerHeightMeters
 * @param {ActionParam.PrimitiveType<"double">} transmitterPowerKw
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deactivateTransmitterStation extends ActionDefinition<deactivateTransmitterStation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deactivateTransmitterStation';
    description: 'Mark a transmitter station as non-operational pending maintenance or license review.';
    displayName: 'Deactivate Transmitter Station';
    modifiedEntities: {
      TransmitterStation: {
        created: true;
        modified: false;
      };
    };
    parameters: deactivateTransmitterStation.ParamsDefinition;
    rid: 'ri.action.deactivate-transmitter-station';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deactivate-transmitter-station';

    signatures: deactivateTransmitterStation.Signatures;
  };
  apiName: 'deactivateTransmitterStation';
  type: 'action';
  unsanitizedApiName: 'deactivate-transmitter-station';
  osdkMetadata: typeof $osdkMetadata;
}

export const deactivateTransmitterStation: deactivateTransmitterStation = {
  apiName: 'deactivateTransmitterStation',
  type: 'action',
  unsanitizedApiName: 'deactivate-transmitter-station',
  osdkMetadata: $osdkMetadata,
};
