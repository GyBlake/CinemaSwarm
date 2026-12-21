import test from "node:test";
import assert from "node:assert/strict";
import { AGENT_GOVERNANCE_V1 } from "./seeds/agent-governance-v1.js";
import { authorizeAgentAction, canTransitionAgentLifecycle, validateAgentProfile } from "./agent-governance.js";

const agent = (id) => AGENT_GOVERNANCE_V1.agents.find((item) => item.id === id);

test("all seeded agent profiles satisfy lifecycle, permission and jurisdiction invariants", () => {
  assert.equal(AGENT_GOVERNANCE_V1.agents.length, 4);
  for (const profile of AGENT_GOVERNANCE_V1.agents) {
    const result = validateAgentProfile(profile);
    assert.deepEqual(result, { valid: true, errors: [] }, profile.name);
  }
});

test("Siren is a companion by default and may take the assistant role only when activated", () => {
  const siren = agent("agent-siren");
  assert.equal(siren.primaryRole, "companion");
  assert.ok(siren.roles.some((role) => role.id === "assistant" && !role.primary));
  assert.equal(authorizeAgentAction(siren, {
    action: "draft", domain: "assistant", role: "assistant", trigger: "proactive"
  }).reason, "CONTEXTUAL_ROLE_NOT_ACTIVATED");
  assert.equal(authorizeAgentAction(siren, {
    action: "draft", domain: "assistant", role: "assistant", roleActivated: true, trigger: "proactive"
  }).status, "ALLOW");
});

test("Siren can proactively draft within companion jurisdiction but cannot cross into blocked domains", () => {
  const siren = agent("agent-siren");
  assert.equal(authorizeAgentAction(siren, {
    action: "draft", domain: "companion", role: "companion", trigger: "proactive"
  }).status, "ALLOW");
  assert.equal(authorizeAgentAction(siren, {
    action: "draft", domain: "public-publication", role: "companion", trigger: "proactive"
  }).reason, "DOMAIN_EXPLICITLY_BLOCKED");
});

test("Nyx can audit and recommend but has no write capability", () => {
  const nyx = agent("agent-nyx");
  assert.equal(authorizeAgentAction(nyx, {
    action: "audit", domain: "quality-assurance", role: "auditor", trigger: "proactive"
  }).status, "ALLOW");
  assert.equal(authorizeAgentAction(nyx, {
    action: "draft", domain: "quality-assurance", role: "auditor", trigger: "user_request"
  }).reason, "CAPABILITY_NOT_GRANTED");
});

test("AMÆRAH can authenticate evidence but cannot modify the authenticated artifact", () => {
  const am = agent("agent-amera");
  assert.equal(authorizeAgentAction(am, {
    action: "verify_receipts", domain: "identity-provenance", role: "authenticator", trigger: "proactive"
  }).status, "ALLOW");
  assert.equal(authorizeAgentAction(am, {
    action: "draft", domain: "identity-provenance", role: "authenticator"
  }).reason, "CAPABILITY_NOT_GRANTED");
});

test("private Imani profile is excluded from public surfaces and remains gestating", () => {
  const imani = agent("agent-imani-vale");
  assert.equal(imani.visibility, "private");
  assert.equal(imani.publicListing, false);
  assert.equal(imani.jurisdiction.allowedDomains.length, 1);
  assert.deepEqual(imani.jurisdiction.allowedDomains, ["institutionalization-standardization"]);
  assert.equal(authorizeAgentAction(imani, {
    action: "draft_process_artifacts", domain: "institutionalization-standardization", role: "consultant"
  }).reason, "AGENT_NOT_ACTIVE");
  assert.equal(authorizeAgentAction(imani, {
    action: "draft_process_artifacts", domain: "public-output", role: "consultant"
  }).reason, "AGENT_NOT_ACTIVE");
});

test("high-risk actions require both a sufficient tier and explicit human approval", () => {
  const privileged = {
    ...agent("agent-siren"),
    id: "agent-approval-test",
    permissionTier: "P4_EXTERNAL_ACTION",
    autonomyLevel: "A4_SCOPED_AUTONOMY",
    capabilities: [...agent("agent-siren").capabilities, "publish"],
    jurisdiction: {
      ...agent("agent-siren").jurisdiction,
      allowedDomains: [...agent("agent-siren").jurisdiction.allowedDomains, "publication"]
    }
  };
  assert.equal(authorizeAgentAction(privileged, {
    action: "publish", domain: "publication", trigger: "user_request"
  }).status, "REQUIRES_APPROVAL");
  assert.equal(authorizeAgentAction(privileged, {
    action: "publish", domain: "publication", trigger: "user_request", humanApproval: true
  }).status, "ALLOW");
});

test("delegation cannot be inferred and cannot exceed the parent agent's grant", () => {
  const siren = agent("agent-siren");
  assert.equal(authorizeAgentAction(siren, {
    action: "draft", domain: "companion", role: "companion", delegationDepth: 1
  }).reason, "DELEGATION_NOT_GRANTED");
});

test("inactive agents and unknown domains are denied before execution", () => {
  const siren = { ...agent("agent-siren"), lifecycleState: "suspended" };
  assert.equal(authorizeAgentAction(siren, {
    action: "draft", domain: "companion", role: "companion"
  }).reason, "AGENT_NOT_ACTIVE");
  assert.equal(authorizeAgentAction(agent("agent-siren"), {
    action: "draft", domain: "rendering", role: "companion"
  }).reason, "OUTSIDE_AGENT_JURISDICTION");
});


test("permission-tier floors are enforced even when a capability string is present", () => {
  const limited = {
    ...agent("agent-siren"),
    permissionTier: "P1_ADVISE",
    autonomyLevel: "A2_PROACTIVE_SUGGEST"
  };
  assert.equal(validateAgentProfile(limited).valid, true);
  assert.equal(authorizeAgentAction(limited, {
    action: "draft", domain: "companion", role: "companion", trigger: "user_request"
  }).reason, "PERMISSION_TIER_INSUFFICIENT");
});

test("lifecycle transitions follow the explicit state graph", () => {
  assert.equal(canTransitionAgentLifecycle("gestating", "active"), true);
  assert.equal(canTransitionAgentLifecycle("active", "archived"), false);
  assert.equal(canTransitionAgentLifecycle("retired", "archived"), true);
  assert.equal(canTransitionAgentLifecycle("archived", "active"), false);
});
