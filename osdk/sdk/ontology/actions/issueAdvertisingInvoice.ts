import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueAdvertisingInvoice {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    advertiserName: {
      displayName: 'AdvertiserName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    billingAmountYen: {
      displayName: 'BillingAmountYen';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    invoiceIssuedAt: {
      displayName: 'InvoiceIssuedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    isPaid: {
      displayName: 'IsPaid';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    slotDurationSeconds: {
      displayName: 'SlotDurationSeconds';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Create a billing record for an advertising slot against a program schedule entry.
   */
  export interface Params {
    readonly advertiserName: ActionParam.PrimitiveType<'string'>;

    readonly billingAmountYen: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly invoiceIssuedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly isPaid?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly slotDurationSeconds: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a billing record for an advertising slot against a program schedule entry.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueAdvertisingInvoice.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueAdvertisingInvoice.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a billing record for an advertising slot against a program schedule entry.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} advertiserName
 * @param {ActionParam.PrimitiveType<"double">} billingAmountYen
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [invoiceIssuedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} [isPaid]
 * @param {ActionParam.PrimitiveType<"integer">} slotDurationSeconds
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface issueAdvertisingInvoice extends ActionDefinition<issueAdvertisingInvoice.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueAdvertisingInvoice';
    description: 'Create a billing record for an advertising slot against a program schedule entry.';
    displayName: 'Issue Advertising Invoice';
    modifiedEntities: {
      AdvertisingBillingRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: issueAdvertisingInvoice.ParamsDefinition;
    rid: 'ri.action.issue-advertising-invoice';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-advertising-invoice';

    signatures: issueAdvertisingInvoice.Signatures;
  };
  apiName: 'issueAdvertisingInvoice';
  type: 'action';
  unsanitizedApiName: 'issue-advertising-invoice';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueAdvertisingInvoice: issueAdvertisingInvoice = {
  apiName: 'issueAdvertisingInvoice',
  type: 'action',
  unsanitizedApiName: 'issue-advertising-invoice',
  osdkMetadata: $osdkMetadata,
};
