# CinemaSwarm Agent Governance v1

**State:** schema and policy evaluator registered; runtime bindings are not connected yet.  
**Storage:** local-first IndexedDB registry with optional project-scoped cloud synchronization.  
**Version:** 1.0.0

## Core model

An agent is a governed actor with a stable identity, one or more contextual roles, a bounded jurisdiction, an autonomy level, a permission tier, a lifecycle state and an auditable action policy.

A role describes *what the agent is for*. A domain describes *where it may act*. A permission tier describes *which classes of action it may perform*. An autonomy level describes *when it may initiate permitted work*. These dimensions are separate. A companion role does not silently become administrator authority when the same agent acts as an assistant.

## Lifecycle

| State | Meaning |
|---|---|
| seeded | Profile exists as source data but has not entered gestation |
| gestating | Identity, domain, capabilities and acceptance criteria are being compiled |
| active | Eligible for policy evaluation; runtime binding is still a separate status |
| dormant | Preserved but not scheduled to act |
| suspended | All actions blocked until an authorized reactivation |
| retired | No new work; historical records retained |
| archived | Read-only historical record |

Lifecycle transitions are explicit and recorded. An agent cannot activate, suspend, retire or elevate itself.

## Autonomy

- A0_MANUAL_ONLY: direct user requests only.
- A1_REACTIVE: direct requests and assigned tasks.
- A2_PROACTIVE_SUGGEST: may surface findings and recommendations.
- A3_PROACTIVE_DRAFT: may create reversible local drafts inside its jurisdiction.
- A4_SCOPED_AUTONOMY: may execute explicitly permitted reversible local actions.
- A5_DELEGATED_MULTI_STEP: may coordinate bounded multi-step work without escalation.

Autonomy never exceeds the ceiling imposed by the permission tier.

## Permission tiers

- P0_OBSERVE: read and inspect.
- P1_ADVISE: verify, audit, report and recommend.
- P2_DRAFT: create local drafts and work records.
- P3_SCOPED_EXECUTION: perform explicitly granted reversible local actions.
- P4_EXTERNAL_ACTION: external actions remain individually gated by human approval.
- P5_SYSTEM_ADMIN: owner-only policy and permission administration.

No tier silently grants spending, publication, deletion, canon locking, cross-world access or permission administration. Those actions require explicit human approval and an eligible grant.

## Jurisdiction and delegation

Every profile declares allowed and blocked domains, world scopes and resource scopes. Blocked domains override allowed domains. The policy evaluator requires an exact allowed-domain match and an explicit capability grant.

Delegation is off by default. Where later enabled, a delegate cannot exceed the delegator's permission tier, autonomy, jurisdiction, data scope or delegation depth. Role inheritance is not permission inheritance.

## Contextual roles

Siren's primary role is **companion**. Siren may take the **assistant** role only when the task context fits and the user invokes or accepts that role. This role switch does not widen Siren's domains or permissions.

Nyx is an auditor. AMÆRAH is an authenticator. Their default grants are advisory and read-only: they can report evidence-backed findings but cannot silently alter the artifacts they inspect.

Professor Imani Vale is a **private** consultant restricted to institutionalization and standardization. The profile is excluded from public listings and public-facing output.

## Initial registry profiles

| Agent | Primary role | Lifecycle | Autonomy | Permission | Jurisdiction |
|---|---|---|---|---|---|
| Siren | Companion; contextual assistant | Active profile | A3 proactive draft | P2 draft | Companion, assistant |
| Nyx | Auditor | Active profile | A2 proactive suggestions | P1 advise | QA, continuity audit, production audit |
| AMÆRAH | Authenticator | Active profile | A2 proactive suggestions | P1 advise | Identity provenance, gate authentication |
| Professor Imani Vale | Private consultant | Gestating | A1 reactive | P2 draft | Institutionalization and standardization only |

All four profiles have runtimeBindingStatus: not-bound. These are registered governance profiles, not a claim that a persistent agent runtime has been deployed.

## Enforcement

The module studio-ui/src/agent-governance.js exports:

- validateAgentProfile(agent) to check lifecycle, role, permission, autonomy and jurisdiction invariants.
- authorizeAgentAction(agent, request) to return ALLOW, BLOCKED or REQUIRES_APPROVAL.

Every future agent runner, scheduled task, tool adapter and delegated work queue must call the policy evaluator before executing an action. The registry UI records governance state; it does not by itself make an unconnected runtime autonomous.

## Persistence and cloud boundary

Agent profiles are stored in the local-first agents registry and included in local backup/restore. The optional cloud adapter stores project-scoped profile records separately. No public agent directory is exposed by default; private profiles remain private.
