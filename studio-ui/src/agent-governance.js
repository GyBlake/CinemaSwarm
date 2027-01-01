import { AGENT_GOVERNANCE_V1 } from "./seeds/agent-governance-v1.js";

const PERMISSION_RANK = Object.fromEntries(AGENT_GOVERNANCE_V1.permissionTiers.map((item) => [item.id, item.rank]));
const AUTONOMY_RANK = Object.fromEntries(AGENT_GOVERNANCE_V1.autonomyLevels.map((item) => [item.id, item.rank]));
const MAX_AUTONOMY_BY_PERMISSION = {
  P0_OBSERVE: "A0_MANUAL_ONLY",
  P1_ADVISE: "A2_PROACTIVE_SUGGEST",
  P2_DRAFT: "A3_PROACTIVE_DRAFT",
  P3_SCOPED_EXECUTION: "A4_SCOPED_AUTONOMY",
  P4_EXTERNAL_ACTION: "A5_DELEGATED_MULTI_STEP",
  P5_SYSTEM_ADMIN: "A5_DELEGATED_MULTI_STEP"
};
const ACTION_PERMISSION = {
  read_context: "P0_OBSERVE",
  read_artifacts: "P0_OBSERVE",
  read_provenance: "P0_OBSERVE",
  read_institutionalization_context: "P0_OBSERVE",
  recommend: "P1_ADVISE",
  audit: "P1_ADVISE",
  report_findings: "P1_ADVISE",
  recommend_repairs: "P1_ADVISE",
  verify_receipts: "P1_ADVISE",
  issue_veridex_status: "P1_ADVISE",
  recommend_standards: "P1_ADVISE",
  draft: "P2_DRAFT",
  create_local_task: "P2_DRAFT",
  maintain_companion_context: "P2_DRAFT",
  draft_process_artifacts: "P2_DRAFT",
  execute_scoped: "P3_SCOPED_EXECUTION",
  external_action: "P4_EXTERNAL_ACTION",
  spend: "P4_EXTERNAL_ACTION",
  publish: "P4_EXTERNAL_ACTION",
  delete: "P4_EXTERNAL_ACTION",
  cross_world_access: "P4_EXTERNAL_ACTION",
  canon_lock: "P4_EXTERNAL_ACTION",
  permission_change: "P5_SYSTEM_ADMIN",
  agent_activation: "P5_SYSTEM_ADMIN",
  agent_retirement: "P5_SYSTEM_ADMIN"
};
const HIGH_RISK_ACTIONS = new Set([
  "external_action", "spend", "publish", "delete", "cross_world_access",
  "permission_change", "canon_lock", "agent_activation", "agent_retirement"
]);
const PROACTIVE_AUTONOMY = {
  read_context: "A2_PROACTIVE_SUGGEST",
  read_artifacts: "A2_PROACTIVE_SUGGEST",
  read_provenance: "A2_PROACTIVE_SUGGEST",
  recommend: "A2_PROACTIVE_SUGGEST",
  audit: "A2_PROACTIVE_SUGGEST",
  report_findings: "A2_PROACTIVE_SUGGEST",
  recommend_repairs: "A2_PROACTIVE_SUGGEST",
  verify_receipts: "A2_PROACTIVE_SUGGEST",
  issue_veridex_status: "A2_PROACTIVE_SUGGEST",
  draft: "A3_PROACTIVE_DRAFT",
  create_local_task: "A3_PROACTIVE_DRAFT",
  maintain_companion_context: "A3_PROACTIVE_DRAFT",
  recommend_standards: "A2_PROACTIVE_SUGGEST",
  draft_process_artifacts: "A3_PROACTIVE_DRAFT",
  execute_scoped: "A4_SCOPED_AUTONOMY"
};

function decision(status, reason, extra = {}) {
  return { status, reason, requiresHumanApproval: status === "REQUIRES_APPROVAL", ...extra };
}

export function validateAgentProfile(agent) {
  const errors = [];
  if (!agent || typeof agent !== "object") return { valid: false, errors: ["AGENT_RECORD_REQUIRED"] };
  if (!String(agent.id || "").trim()) errors.push("AGENT_ID_REQUIRED");
  if (!String(agent.name || "").trim()) errors.push("AGENT_NAME_REQUIRED");
  if (!AGENT_GOVERNANCE_V1.lifecycleStates.includes(agent.lifecycleState)) errors.push("INVALID_LIFECYCLE_STATE");
  if (!(agent.permissionTier in PERMISSION_RANK)) errors.push("INVALID_PERMISSION_TIER");
  if (!(agent.autonomyLevel in AUTONOMY_RANK)) errors.push("INVALID_AUTONOMY_LEVEL");
  if (!Array.isArray(agent.roles) || !agent.roles.some((role) => role.id === agent.primaryRole && role.primary)) errors.push("PRIMARY_ROLE_NOT_DECLARED");
  const allowed = agent.jurisdiction?.allowedDomains;
  const blocked = agent.jurisdiction?.blockedDomains || [];
  if (!Array.isArray(allowed) || allowed.length === 0) errors.push("ALLOWED_DOMAIN_REQUIRED");
  if (Array.isArray(allowed) && allowed.some((domain) => blocked.includes(domain))) errors.push("DOMAIN_BOTH_ALLOWED_AND_BLOCKED");
  if (!Array.isArray(agent.capabilities)) errors.push("CAPABILITY_LIST_REQUIRED");
  if (agent.visibility === "private" && agent.publicListing !== false) errors.push("PRIVATE_AGENT_MUST_NOT_BE_PUBLIC");
  if (agent.delegation?.cannotEscalate !== true) errors.push("DELEGATION_MUST_NOT_ESCALATE");
  if (agent.permissionTier in PERMISSION_RANK && agent.autonomyLevel in AUTONOMY_RANK) {
    const maxAutonomy = MAX_AUTONOMY_BY_PERMISSION[agent.permissionTier];
    if (AUTONOMY_RANK[agent.autonomyLevel] > AUTONOMY_RANK[maxAutonomy]) errors.push("AUTONOMY_EXCEEDS_PERMISSION_TIER");
  }
  return { valid: errors.length === 0, errors };
}

export function authorizeAgentAction(agent, request = {}) {
  const validation = validateAgentProfile(agent);
  if (!validation.valid) return decision("BLOCKED", "INVALID_AGENT_PROFILE", { errors: validation.errors });
  if (agent.lifecycleState !== "active") return decision("BLOCKED", "AGENT_NOT_ACTIVE");
  const { action, domain, role, roleActivated = false, trigger = "user_request", humanApproval = false, delegationDepth = 0, requestedPermissionTier } = request;
  if (!action) return decision("BLOCKED", "ACTION_REQUIRED");
  if (!domain) return decision("BLOCKED", "DOMAIN_REQUIRED");
  const roleRecord = role ? agent.roles.find((item) => item.id === role) : null;
  if (role && !roleRecord) return decision("BLOCKED", "ROLE_NOT_ASSIGNED");
  if (roleRecord && !roleRecord.primary && !roleActivated) return decision("BLOCKED", "CONTEXTUAL_ROLE_NOT_ACTIVATED");
  const jurisdiction = agent.jurisdiction || {};
  if ((jurisdiction.blockedDomains || []).includes(domain)) return decision("BLOCKED", "DOMAIN_EXPLICITLY_BLOCKED");
  if (!(jurisdiction.allowedDomains || []).includes(domain)) return decision("BLOCKED", "OUTSIDE_AGENT_JURISDICTION");
  if (!(agent.capabilities || []).includes(action)) return decision("BLOCKED", "CAPABILITY_NOT_GRANTED");
  const requiredPermission = ACTION_PERMISSION[action] || "P1_ADVISE";
  if (PERMISSION_RANK[agent.permissionTier] < PERMISSION_RANK[requiredPermission]) return decision("BLOCKED", "PERMISSION_TIER_INSUFFICIENT", { requiredPermission });
  if (requestedPermissionTier && PERMISSION_RANK[requestedPermissionTier] > PERMISSION_RANK[agent.permissionTier]) {
    return decision("BLOCKED", "PERMISSION_ESCALATION_DENIED");
  }
  if (delegationDepth > 0) {
    if (!agent.delegation?.allowed) return decision("BLOCKED", "DELEGATION_NOT_GRANTED");
    if (delegationDepth > Number(agent.delegation.maxDepth || 0)) return decision("BLOCKED", "DELEGATION_DEPTH_EXCEEDED");
    if (agent.delegation.cannotEscalate !== true) return decision("BLOCKED", "DELEGATION_POLICY_INVALID");
  }
  if (HIGH_RISK_ACTIONS.has(action)) {
    if (PERMISSION_RANK[agent.permissionTier] < PERMISSION_RANK.P4_EXTERNAL_ACTION) {
      return decision("BLOCKED", "HIGH_RISK_PERMISSION_TIER_REQUIRED");
    }
    if (!humanApproval) return decision("REQUIRES_APPROVAL", "HUMAN_APPROVAL_REQUIRED");
  }
  if (trigger === "assigned_task" && AUTONOMY_RANK[agent.autonomyLevel] < AUTONOMY_RANK.A1_REACTIVE) {
    return decision("BLOCKED", "REACTIVE_AUTONOMY_REQUIRED");
  }
  if (trigger === "proactive") {
    const required = PROACTIVE_AUTONOMY[action] || "A2_PROACTIVE_SUGGEST";
    if (AUTONOMY_RANK[agent.autonomyLevel] < AUTONOMY_RANK[required]) {
      return decision("BLOCKED", "PROACTIVE_AUTONOMY_INSUFFICIENT", { requiredAutonomy: required });
    }
  } else if (!["user_request", "assigned_task"].includes(trigger)) {
    return decision("BLOCKED", "UNKNOWN_TRIGGER");
  }
  return decision("ALLOW", "WITHIN_GRANTED_JURISDICTION", {
    agentId: agent.id,
    domain,
    action,
    permissionTier: agent.permissionTier,
    autonomyLevel: agent.autonomyLevel
  });
}


const LIFECYCLE_TRANSITIONS = {
  seeded: ["gestating"],
  gestating: ["active", "dormant", "suspended"],
  active: ["dormant", "suspended", "retired"],
  dormant: ["active", "suspended", "retired"],
  suspended: ["active", "dormant", "retired"],
  retired: ["archived"],
  archived: []
};

export function canTransitionAgentLifecycle(from, to) {
  return Boolean(LIFECYCLE_TRANSITIONS[from]?.includes(to));
}

export const AGENT_GOVERNANCE_POLICY = AGENT_GOVERNANCE_V1;
