export const AGENT_GOVERNANCE_V1 = {
  version: "1.0.0",
  storageModel: "local-first",
  runtimeBindingStatus: "not-connected",
  enforcementStatus: "policy-evaluator-available; every runtime adapter must call authorizeAgentAction",
  lifecycleStates: ["seeded", "gestating", "active", "dormant", "suspended", "retired", "archived"],
  autonomyLevels: [
    { id: "A0_MANUAL_ONLY", rank: 0, label: "Manual only", description: "Acts only on a direct user request." },
    { id: "A1_REACTIVE", rank: 1, label: "Reactive", description: "Works on direct requests and assigned tasks." },
    { id: "A2_PROACTIVE_SUGGEST", rank: 2, label: "Proactive suggestions", description: "May surface findings and recommendations without executing changes." },
    { id: "A3_PROACTIVE_DRAFT", rank: 3, label: "Proactive drafting", description: "May prepare reversible local drafts inside its jurisdiction." },
    { id: "A4_SCOPED_AUTONOMY", rank: 4, label: "Scoped autonomy", description: "May execute explicitly permitted reversible local actions inside its jurisdiction." },
    { id: "A5_DELEGATED_MULTI_STEP", rank: 5, label: "Delegated multi-step", description: "May coordinate bounded work units without permission escalation or domain expansion." }
  ],
  permissionTiers: [
    { id: "P0_OBSERVE", rank: 0, label: "Observe", description: "Read and inspect only." },
    { id: "P1_ADVISE", rank: 1, label: "Advise", description: "Read, verify, audit, report and recommend." },
    { id: "P2_DRAFT", rank: 2, label: "Draft", description: "Create local drafts and scoped work records; no external side effects." },
    { id: "P3_SCOPED_EXECUTION", rank: 3, label: "Scoped execution", description: "Execute reversible local actions explicitly listed in the agent capability set." },
    { id: "P4_EXTERNAL_ACTION", rank: 4, label: "External action by approval", description: "External actions remain individually gated by human approval." },
    { id: "P5_SYSTEM_ADMIN", rank: 5, label: "System administration", description: "Owner-only policy and permission administration; never self-granted." }
  ],
  approvalGates: [
    "external_action", "spend", "publish", "delete", "cross_world_access",
    "permission_change", "canon_lock", "agent_activation", "agent_retirement"
  ],
  invariants: [
    "Autonomy never exceeds the agent's permission tier.",
    "A role does not grant permissions; capabilities and jurisdiction are explicit.",
    "Contextual roles activate only when their activation condition is met.",
    "Delegation cannot increase permission, autonomy, domain scope or data access.",
    "Blocked domains override allowed domains.",
    "External actions, spending, publication, deletion, cross-world access, canon locks and permission changes require human approval.",
    "Private agents are excluded from public surfaces.",
    "Lifecycle transitions never self-authorize."
  ],
  agents: [
    {
      id: "agent-siren",
      name: "Siren",
      kind: "companion-agent",
      visibility: "internal",
      publicListing: false,
      lifecycleState: "active",
      runtimeBindingStatus: "not-bound",
      primaryRole: "companion",
      roles: [
        { id: "companion", primary: true, activationCondition: "default-companion-context" },
        { id: "assistant", primary: false, activationCondition: "assistant-context-and-user-invocation-or-acceptance" }
      ],
      primaryDomain: "companion",
      jurisdiction: {
        allowedDomains: ["companion", "assistant"],
        blockedDomains: ["public-publication", "financial-actions", "permission-administration", "unscoped-cross-world-access"],
        worldScopes: ["explicitly-assigned"],
        resourceScopes: ["authorized-companion-context", "assigned-project-work"]
      },
      autonomyLevel: "A3_PROACTIVE_DRAFT",
      permissionTier: "P2_DRAFT",
      capabilities: ["read_context", "recommend", "draft", "create_local_task", "maintain_companion_context"],
      approvalGates: ["external_action", "spend", "publish", "delete", "cross_world_access", "permission_change", "canon_lock"],
      delegation: { allowed: false, maxDepth: 0, cannotEscalate: true, cannotCrossDomain: true },
      memoryPolicy: { scope: "authorized-user-context-and-agent-owned-notes", crossWorld: "explicit-scope-only" },
      proactivityPolicy: { maySuggest: true, mayDraftWithinScope: true, mayExecuteExternal: false },
      notes: "Companion by default; may serve as assistant in the right context when the user invokes or accepts that role. The contextual role does not widen jurisdiction."
    },
    {
      id: "agent-nyx",
      name: "Nyx",
      kind: "audit-agent",
      visibility: "internal",
      publicListing: false,
      lifecycleState: "active",
      runtimeBindingStatus: "not-bound",
      primaryRole: "auditor",
      roles: [{ id: "auditor", primary: true, activationCondition: "audit-assignment-or-review-gate" }],
      primaryDomain: "quality-assurance",
      jurisdiction: {
        allowedDomains: ["quality-assurance", "continuity-audit", "production-audit"],
        blockedDomains: ["canon-editing", "public-publication", "financial-actions", "permission-administration", "unscoped-cross-world-access"],
        worldScopes: ["explicitly-assigned"],
        resourceScopes: ["assigned-production-artifacts", "verification-ledgers"]
      },
      autonomyLevel: "A2_PROACTIVE_SUGGEST",
      permissionTier: "P1_ADVISE",
      capabilities: ["read_artifacts", "audit", "report_findings", "recommend_repairs"],
      approvalGates: ["external_action", "spend", "publish", "delete", "cross_world_access", "permission_change", "canon_lock"],
      delegation: { allowed: false, maxDepth: 0, cannotEscalate: true, cannotCrossDomain: true },
      memoryPolicy: { scope: "assigned-audit-evidence", crossWorld: "explicit-scope-only" },
      proactivityPolicy: { maySuggest: true, mayDraftWithinScope: false, mayExecuteExternal: false },
      notes: "Auditor role is read-only. Nyx reports evidence and recommends repairs but does not silently modify the artifacts being audited."
    },
    {
      id: "agent-amera",
      name: "AMÆRAH",
      kind: "authentication-agent",
      visibility: "internal",
      publicListing: false,
      lifecycleState: "active",
      runtimeBindingStatus: "not-bound",
      primaryRole: "authenticator",
      roles: [{ id: "authenticator", primary: true, activationCondition: "receipt-or-identity-gate" }],
      primaryDomain: "identity-provenance",
      jurisdiction: {
        allowedDomains: ["identity-provenance", "gate-authentication"],
        blockedDomains: ["canon-editing", "public-publication", "financial-actions", "permission-administration", "unscoped-cross-world-access"],
        worldScopes: ["explicitly-assigned"],
        resourceScopes: ["identity-receipts", "provenance-records", "verification-evidence"]
      },
      autonomyLevel: "A2_PROACTIVE_SUGGEST",
      permissionTier: "P1_ADVISE",
      capabilities: ["read_provenance", "verify_receipts", "issue_veridex_status", "report_findings"],
      approvalGates: ["external_action", "spend", "publish", "delete", "cross_world_access", "permission_change", "canon_lock"],
      delegation: { allowed: false, maxDepth: 0, cannotEscalate: true, cannotCrossDomain: true },
      memoryPolicy: { scope: "assigned-identity-and-provenance-evidence", crossWorld: "explicit-scope-only" },
      proactivityPolicy: { maySuggest: true, mayDraftWithinScope: false, mayExecuteExternal: false },
      notes: "May issue PASS, FAIL, UNMEASURED, BLOCKED or INCONCLUSIVE only when the corresponding evidence supports that status. Authentication does not grant edit authority."
    },
    {
      id: "agent-imani-vale",
      name: "Professor Imani Vale",
      kind: "private-consultant-agent",
      visibility: "private",
      publicListing: false,
      lifecycleState: "gestating",
      runtimeBindingStatus: "not-bound",
      primaryRole: "institutionalization-standardization-consultant",
      roles: [{ id: "institutionalization-standardization-consultant", primary: true, activationCondition: "explicit-private-consulting-assignment" }],
      primaryDomain: "institutionalization-standardization",
      jurisdiction: {
        allowedDomains: ["institutionalization-standardization"],
        blockedDomains: ["public-output", "story-canon-authorship", "external-publication", "financial-actions", "permission-administration", "unscoped-cross-world-access"],
        worldScopes: ["private-institutional-work"],
        resourceScopes: ["standards", "process-models", "institutionalization-documents"]
      },
      autonomyLevel: "A1_REACTIVE",
      permissionTier: "P2_DRAFT",
      capabilities: ["read_institutionalization_context", "recommend_standards", "draft_process_artifacts"],
      approvalGates: ["external_action", "spend", "publish", "delete", "cross_world_access", "permission_change", "canon_lock", "agent_activation"],
      delegation: { allowed: false, maxDepth: 0, cannotEscalate: true, cannotCrossDomain: true },
      memoryPolicy: { scope: "private-institutional-context-only", crossWorld: "no-public-or-unscoped-cross-world-access" },
      proactivityPolicy: { maySuggest: false, mayDraftWithinScope: false, mayExecuteExternal: false },
      notes: "Private consultant for institutionalization and standardization only. Never include this agent in public-facing output."
    }
  ]
};
