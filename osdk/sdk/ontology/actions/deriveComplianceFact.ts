import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deriveComplianceFact {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    derivationTimestamp: {
      displayName: 'DerivationTimestamp';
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
    factConfidence: {
      displayName: 'FactConfidence';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    factStatement: {
      displayName: 'FactStatement';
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
    isFailClosed: {
      displayName: 'IsFailClosed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    sourceTxRef: {
      displayName: 'SourceTxRef';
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
   * Produces a new compliance fact from the association_facts.kotoba catalog authority, with fail-closed semantics ensuring no fact is fabricated.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly derivationTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly factConfidence: ActionParam.PrimitiveType<'double'>;

    readonly factStatement: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFailClosed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly sourceTxRef?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Produces a new compliance fact from the association_facts.kotoba catalog authority, with fail-closed semantics ensuring no fact is fabricated.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deriveComplianceFact.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deriveComplianceFact.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Produces a new compliance fact from the association_facts.kotoba catalog authority, with fail-closed semantics ensuring no fact is fabricated.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} derivationTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} factConfidence
 * @param {ActionParam.PrimitiveType<"string">} factStatement
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFailClosed]
 * @param {ActionParam.PrimitiveType<"string">} [sourceTxRef]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deriveComplianceFact extends ActionDefinition<deriveComplianceFact.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deriveComplianceFact';
    description: 'Produces a new compliance fact from the association_facts.kotoba catalog authority, with fail-closed semantics ensuring no fact is fabricated.';
    displayName: 'Derive Compliance Fact';
    modifiedEntities: {
      SonpoComplianceFact: {
        created: true;
        modified: false;
      };
    };
    parameters: deriveComplianceFact.ParamsDefinition;
    rid: 'ri.action.derive-compliance-fact';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'derive-compliance-fact';

    signatures: deriveComplianceFact.Signatures;
  };
  apiName: 'deriveComplianceFact';
  type: 'action';
  unsanitizedApiName: 'derive-compliance-fact';
  osdkMetadata: typeof $osdkMetadata;
}

export const deriveComplianceFact: deriveComplianceFact = {
  apiName: 'deriveComplianceFact',
  type: 'action',
  unsanitizedApiName: 'derive-compliance-fact',
  osdkMetadata: $osdkMetadata,
};
