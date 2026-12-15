import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveHighRiskTransmission {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    approvalId: {
      displayName: 'ApprovalId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    approverId: {
      displayName: 'ApproverId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decidedAt: {
      displayName: 'DecidedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    decision: {
      displayName: 'Decision';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    riskLevel: {
      displayName: 'RiskLevel';
      multiplicity: false;
      nullable: true;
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
   * Record human sign-off for a high or safety-critical broadcast action gated by the Radio Broadcast Governor.
   */
  export interface Params {
    readonly approvalId: ActionParam.PrimitiveType<'string'>;

    readonly approverId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decidedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly decision: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly riskLevel?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record human sign-off for a high or safety-critical broadcast action gated by the Radio Broadcast Governor.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveHighRiskTransmission.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveHighRiskTransmission.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record human sign-off for a high or safety-critical broadcast action gated by the Radio Broadcast Governor.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} approvalId
 * @param {ActionParam.PrimitiveType<"string">} approverId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [decidedAt]
 * @param {ActionParam.PrimitiveType<"string">} decision
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [riskLevel]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveHighRiskTransmission extends ActionDefinition<approveHighRiskTransmission.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveHighRiskTransmission';
    description: 'Record human sign-off for a high or safety-critical broadcast action gated by the Radio Broadcast Governor.';
    displayName: 'Approve High-Risk Transmission';
    modifiedEntities: {
      GovernanceApprovalRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: approveHighRiskTransmission.ParamsDefinition;
    rid: 'ri.action.approve-high-risk-transmission';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-high-risk-transmission';

    signatures: approveHighRiskTransmission.Signatures;
  };
  apiName: 'approveHighRiskTransmission';
  type: 'action';
  unsanitizedApiName: 'approve-high-risk-transmission';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveHighRiskTransmission: approveHighRiskTransmission = {
  apiName: 'approveHighRiskTransmission',
  type: 'action',
  unsanitizedApiName: 'approve-high-risk-transmission',
  osdkMetadata: $osdkMetadata,
};
