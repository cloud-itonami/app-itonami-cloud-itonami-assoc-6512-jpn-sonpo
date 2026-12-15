export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-6512-jpn-sonpo" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-65-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.sonpoindustryrulecatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc6512JpnSo" as const;
export const ONTOLOGY_DISPLAY_NAME = "GIAJ Industry Self-Regulatory Rule Catalog" as const;
export const ONTOLOGY_SUMMARY = "Read-only reference ontology for the General Insurance Association of Japan (日本損害保険協会) self-regulatory rule catalog aligned to ISIC 6512 non-life insurance, enforcing fail-closed spec-basis admission" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/sonpo-industry-rule-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SonpoAssociationRule": "entityId",
  "SonpoMemberOrganization": "entityId",
  "SonpoSpecBasis": "entityId",
  "SonpoAuditLedgerEntry": "entityId",
  "SonpoIscVerticalLink": "entityId",
  "SonpoComplianceFact": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "admit-spec-basis": {
    "objectType": "SonpoSpecBasis",
    "primaryKey": "entityId"
  },
  "register-audit-entry": {
    "objectType": "SonpoAuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "activate-member-membership": {
    "objectType": "SonpoMemberOrganization",
    "primaryKey": "entityId"
  },
  "establish-vertical-link": {
    "objectType": "SonpoIscVerticalLink",
    "primaryKey": "entityId"
  },
  "derive-compliance-fact": {
    "objectType": "SonpoComplianceFact",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
