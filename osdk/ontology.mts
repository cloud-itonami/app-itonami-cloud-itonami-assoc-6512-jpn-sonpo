import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objSonpoAssociationRule = defineObject({
  apiName: "SonpoAssociationRule",
  displayName: "Association Rule",
  pluralDisplayName: "Association Rules",
  description: "A single self-regulatory rule published by the General Insurance Association of Japan, covering conduct standards, underwriting guidelines, or claims-handling norms within ISIC 651",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleCode: str(),
    ruleTitle: str(),
    ruleCategory: str(),
    effectiveDate: ts(),
    revisionCount: int(),
    isCurrentlyActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSonpoMemberOrganization = defineObject({
  apiName: "SonpoMemberOrganization",
  displayName: "Member Organization",
  pluralDisplayName: "Member Organizations",
  description: "An insurance company or entity that is a member of the General Insurance Association of Japan and is subject to its self-regulatory rules.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    organizationName: str(),
    membershipType: str(),
    admissionDate: ts(),
    isAdmitted: bool(),
    complianceScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSonpoSpecBasis = defineObject({
  apiName: "SonpoSpecBasis",
  displayName: "Spec Basis",
  pluralDisplayName: "Spec Basises",
  description: "A formal specification basis record that establishes whether an association or member has a valid spec-basis for rule applicability. Enforces the fail-closed principle: no spec-bas",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    specBasisCode: str(),
    basisDescription: str(),
    isExplicitlyAdmitted: bool(),
    admissionTimestamp: ts(),
    sourceAuthority: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSonpoAuditLedgerEntry = defineObject({
  apiName: "SonpoAuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable audit record capturing a change or verification event in the rule catalog, ensuring traceability and regulatory transparency.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventTimestamp: ts(),
    eventType: str(),
    actorIdentifier: str(),
    isVerified: bool(),
    ledgerSequence: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSonpoIscVerticalLink = defineObject({
  apiName: "SonpoIscVerticalLink",
  displayName: "ISIC Vertical Link",
  pluralDisplayName: "ISIC Vertical Links",
  description: "A link record connecting a rule or member to the ISIC 6512 non-life insurance vertical within the cloud-itonami compliance-intelligence framework.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    isicCode: str(),
    verticalName: str(),
    iso3166Code: str(),
    linkEstablishedDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSonpoComplianceFact = defineObject({
  apiName: "SonpoComplianceFact",
  displayName: "Compliance Fact",
  pluralDisplayName: "Compliance Facts",
  description: "A derived compliance fact produced by the association_facts.kotoba catalog authority, representing a verified factual assertion about rule applicability or member status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    factStatement: str(),
    factConfidence: dbl(),
    derivationTimestamp: ts(),
    isFailClosed: bool(),
    sourceTxRef: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMemberSubjectToRules = defineLink({
  apiName: "memberSubjectToRules",
  one: {
    object: objSonpoMemberOrganization,
    metadata: {
      apiName: "applicableRules",
      displayName: "applicableRules",
      pluralDisplayName: "applicableRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSonpoAssociationRule,
    metadata: {
      apiName: "subjectMembers",
      displayName: "subjectMembers",
      pluralDisplayName: "subjectMembers",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRuleRequiresSpecBasis = defineLink({
  apiName: "ruleRequiresSpecBasis",
  one: {
    object: objSonpoAssociationRule,
    metadata: {
      apiName: "requiredSpecBases",
      displayName: "requiredSpecBases",
      pluralDisplayName: "requiredSpecBases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSonpoSpecBasis,
    metadata: {
      apiName: "supportingRules",
      displayName: "supportingRules",
      pluralDisplayName: "supportingRules",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditLedgerTracksEntity = defineLink({
  apiName: "auditLedgerTracksEntity",
  one: {
    object: objSonpoAuditLedgerEntry,
    metadata: {
      apiName: "trackedRules",
      displayName: "trackedRules",
      pluralDisplayName: "trackedRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSonpoAssociationRule,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVerticalLinkCoversMember = defineLink({
  apiName: "verticalLinkCoversMember",
  one: {
    object: objSonpoIscVerticalLink,
    metadata: {
      apiName: "coveredMembers",
      displayName: "coveredMembers",
      pluralDisplayName: "coveredMembers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSonpoMemberOrganization,
    metadata: {
      apiName: "verticalLinks",
      displayName: "verticalLinks",
      pluralDisplayName: "verticalLinks",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkComplianceFactDerivedFromRule = defineLink({
  apiName: "complianceFactDerivedFromRule",
  one: {
    object: objSonpoComplianceFact,
    metadata: {
      apiName: "sourceRules",
      displayName: "sourceRules",
      pluralDisplayName: "sourceRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSonpoAssociationRule,
    metadata: {
      apiName: "derivedFacts",
      displayName: "derivedFacts",
      pluralDisplayName: "derivedFacts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionAdmitSpecBasis = defineCreateObjectAction({
  objectType: objSonpoSpecBasis,
  apiName: "admit-spec-basis",
  displayName: "Admit Spec Basis",
  description: "Explicitly admits a specification basis for a member or association, enforcing the fail-closed principle that no spec-basis exists unless explicitly admitted.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    specBasisCode: reqStr(),
    basisDescription: reqStr(),
    isExplicitlyAdmitted: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterAuditEntry = defineCreateObjectAction({
  objectType: objSonpoAuditLedgerEntry,
  apiName: "register-audit-entry",
  displayName: "Register Audit Entry",
  description: "Appends an immutable audit ledger entry recording a catalog change or verification event for regulatory transparency.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventTimestamp: reqTs(),
    eventType: reqStr(),
    actorIdentifier: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateMemberMembership = defineCreateObjectAction({
  objectType: objSonpoMemberOrganization,
  apiName: "activate-member-membership",
  displayName: "Activate Member Membership",
  description: "Sets a member organization as explicitly admitted with isAdmitted=true, establishing its eligibility for rule applicability.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    organizationName: reqStr(),
    membershipType: reqStr(),
    admissionDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEstablishVerticalLink = defineCreateObjectAction({
  objectType: objSonpoIscVerticalLink,
  apiName: "establish-vertical-link",
  displayName: "Establish ISIC Vertical Link",
  description: "Creates or updates a link connecting a member or rule to the ISIC 6512 non-life insurance vertical within the compliance-intelligence framework.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    isicCode: reqStr(),
    verticalName: reqStr(),
    iso3166Code: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeriveComplianceFact = defineCreateObjectAction({
  objectType: objSonpoComplianceFact,
  apiName: "derive-compliance-fact",
  displayName: "Derive Compliance Fact",
  description: "Produces a new compliance fact from the association_facts.kotoba catalog authority, with fail-closed semantics ensuring no fact is fabricated.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    factStatement: reqStr(),
    factConfidence: reqDbl(),
    derivationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
