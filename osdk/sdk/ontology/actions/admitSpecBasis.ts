import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace admitSpecBasis {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    admissionTimestamp: {
      displayName: 'AdmissionTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    basisDescription: {
      displayName: 'BasisDescription';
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
    isExplicitlyAdmitted: {
      displayName: 'IsExplicitlyAdmitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    sourceAuthority: {
      displayName: 'SourceAuthority';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    specBasisCode: {
      displayName: 'SpecBasisCode';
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
   * Explicitly admits a specification basis for a member or association, enforcing the fail-closed principle that no spec-basis exists unless explicitly admitted.
   */
  export interface Params {
    readonly admissionTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly basisDescription: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isExplicitlyAdmitted: ActionParam.PrimitiveType<'boolean'>;

    readonly sourceAuthority?: ActionParam.PrimitiveType<'string'> | null;

    readonly specBasisCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Explicitly admits a specification basis for a member or association, enforcing the fail-closed principle that no spec-basis exists unless explicitly admitted.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: admitSpecBasis.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<admitSpecBasis.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Explicitly admits a specification basis for a member or association, enforcing the fail-closed principle that no spec-basis exists unless explicitly admitted.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [admissionTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} basisDescription
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isExplicitlyAdmitted
 * @param {ActionParam.PrimitiveType<"string">} [sourceAuthority]
 * @param {ActionParam.PrimitiveType<"string">} specBasisCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface admitSpecBasis extends ActionDefinition<admitSpecBasis.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'admitSpecBasis';
    description: 'Explicitly admits a specification basis for a member or association, enforcing the fail-closed principle that no spec-basis exists unless explicitly admitted.';
    displayName: 'Admit Spec Basis';
    modifiedEntities: {
      SonpoSpecBasis: {
        created: true;
        modified: false;
      };
    };
    parameters: admitSpecBasis.ParamsDefinition;
    rid: 'ri.action.admit-spec-basis';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'admit-spec-basis';

    signatures: admitSpecBasis.Signatures;
  };
  apiName: 'admitSpecBasis';
  type: 'action';
  unsanitizedApiName: 'admit-spec-basis';
  osdkMetadata: typeof $osdkMetadata;
}

export const admitSpecBasis: admitSpecBasis = {
  apiName: 'admitSpecBasis',
  type: 'action',
  unsanitizedApiName: 'admit-spec-basis',
  osdkMetadata: $osdkMetadata,
};
