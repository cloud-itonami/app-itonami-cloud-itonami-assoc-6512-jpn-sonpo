import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateMemberMembership {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    admissionDate: {
      displayName: 'AdmissionDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    complianceScore: {
      displayName: 'ComplianceScore';
      multiplicity: false;
      nullable: true;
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
    isAdmitted: {
      displayName: 'IsAdmitted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    membershipType: {
      displayName: 'MembershipType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    organizationName: {
      displayName: 'OrganizationName';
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
   * Sets a member organization as explicitly admitted with isAdmitted=true, establishing its eligibility for rule applicability.
   */
  export interface Params {
    readonly admissionDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly complianceScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAdmitted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly membershipType: ActionParam.PrimitiveType<'string'>;

    readonly organizationName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets a member organization as explicitly admitted with isAdmitted=true, establishing its eligibility for rule applicability.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateMemberMembership.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateMemberMembership.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sets a member organization as explicitly admitted with isAdmitted=true, establishing its eligibility for rule applicability.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} admissionDate
 * @param {ActionParam.PrimitiveType<"double">} [complianceScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAdmitted]
 * @param {ActionParam.PrimitiveType<"string">} membershipType
 * @param {ActionParam.PrimitiveType<"string">} organizationName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateMemberMembership extends ActionDefinition<activateMemberMembership.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateMemberMembership';
    description: 'Sets a member organization as explicitly admitted with isAdmitted=true, establishing its eligibility for rule applicability.';
    displayName: 'Activate Member Membership';
    modifiedEntities: {
      SonpoMemberOrganization: {
        created: true;
        modified: false;
      };
    };
    parameters: activateMemberMembership.ParamsDefinition;
    rid: 'ri.action.activate-member-membership';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-member-membership';

    signatures: activateMemberMembership.Signatures;
  };
  apiName: 'activateMemberMembership';
  type: 'action';
  unsanitizedApiName: 'activate-member-membership';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateMemberMembership: activateMemberMembership = {
  apiName: 'activateMemberMembership',
  type: 'action',
  unsanitizedApiName: 'activate-member-membership',
  osdkMetadata: $osdkMetadata,
};
