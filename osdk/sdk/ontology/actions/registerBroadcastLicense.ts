import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerBroadcastLicense {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    coverageRadiusKm: {
      displayName: 'CoverageRadiusKm';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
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
    expiresAt: {
      displayName: 'ExpiresAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    frequencyBandKhz: {
      displayName: 'FrequencyBandKhz';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    issuedAt: {
      displayName: 'IssuedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    licenseNumber: {
      displayName: 'LicenseNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Register a new broadcast license scope with frequency, coverage area, and validity dates.
   */
  export interface Params {
    readonly coverageRadiusKm: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expiresAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly frequencyBandKhz: ActionParam.PrimitiveType<'integer'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly issuedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly licenseNumber: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new broadcast license scope with frequency, coverage area, and validity dates.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerBroadcastLicense.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerBroadcastLicense.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new broadcast license scope with frequency, coverage area, and validity dates.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} coverageRadiusKm
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [expiresAt]
 * @param {ActionParam.PrimitiveType<"integer">} frequencyBandKhz
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [issuedAt]
 * @param {ActionParam.PrimitiveType<"string">} licenseNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerBroadcastLicense extends ActionDefinition<registerBroadcastLicense.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerBroadcastLicense';
    description: 'Register a new broadcast license scope with frequency, coverage area, and validity dates.';
    displayName: 'Register Broadcast License';
    modifiedEntities: {
      BroadcastLicenseScope: {
        created: true;
        modified: false;
      };
    };
    parameters: registerBroadcastLicense.ParamsDefinition;
    rid: 'ri.action.register-broadcast-license';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-broadcast-license';

    signatures: registerBroadcastLicense.Signatures;
  };
  apiName: 'registerBroadcastLicense';
  type: 'action';
  unsanitizedApiName: 'register-broadcast-license';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerBroadcastLicense: registerBroadcastLicense = {
  apiName: 'registerBroadcastLicense',
  type: 'action',
  unsanitizedApiName: 'register-broadcast-license',
  osdkMetadata: $osdkMetadata,
};
