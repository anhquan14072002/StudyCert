window.DATA = [
  {
    id: 1,
    kind: "single",
    text: "You are configuring tool permissions for a Claude-based assistant. The assistant's defined responsibilities require read access to a knowledge base and write access to a draft queue, and nothing else. Which scoping design best applies least privilege?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Allow access to all tools with read permissions globally across the system.",
      },
      {
        letter: "B",
        text: "Per-role allow-list of exactly the read-knowledge-base and write-draft-queue tools, enforced at the orchestration layer.",
      },
      {
        letter: "C",
        text: "Allow access to every tool in the catalog and rely on the model to decline tools it should not use.",
      },
      {
        letter: "D",
        text: "Disable all tools entirely to achieve a minimal permission surface.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "B", source_c: "B", source_e: "B" },
    explanations: {
      claude:
        "Least privilege means granting exactly the permissions the role needs and enforcing that outside the model. A per-role allow-list containing only the read-knowledge-base and write-draft-queue tools, enforced at the orchestration layer, does both. A grants read access to every tool, which is too broad, and it still does not cover the write access the role needs. C relies on the model to refuse tools, which is not a real control. D blocks tools the role actually needs, so the assistant can no longer do its job.",
      source_e:
        "Discussion:\nSelected Answer: B - Least privilege means granting the exact capabilities required for the defined responsibility-no more and no less. Option B permits the assistant to read the approved knowledge base and write only to the draft queue. Enforcing the allow-list at the orchestration layer creates a deterministic authorization boundary outside the model's prompt and reasoning. The rule should also be role-specific so different users or operational roles receive only the tools and data scopes they require. The knowledge-base tool should remain read-only, while the draft-queue tool should be restricted to draft creation rather than external sending, approval, or production publication. Option A exposes every globally readable tool, creating unnecessary access to unrelated information. Option C relies on voluntary model behavior instead of enforceable authorization. A mistaken tool selection or successful prompt injection could therefore invoke an inappropriate capability. Option D minimizes permissions by eliminating the assistant's required functionality and is not a viable least-privilege implementation. Anthropic's permission guidance distinguishes allow, ask, and deny rules and confirms that these controls are enforced by Claude Code rather than by model instructions. Configure Permissions Study Guide references/topics: Least privilege; per-role authorization; orchestration-layer enforcement; capability scoping; read/write separation; tool allow-lists.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 2,
    kind: "multi",
    text: "You are running a controlled experiment to compare two prompts and must complete the design steps before executing the experiment. Which two steps must be completed BEFORE running the experiment with random assignment? (Select two.) Each correct answer presents part of the solution.",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Determine the minimum detectable effect size and the sample size needed for power.",
      },
      {
        letter: "B",
        text: "Decide whether to promote, reject, or iterate the candidate based on the analysis.",
      },
      {
        letter: "C",
        text: "Define the hypothesis and the primary success metric for the comparison.",
      },
      {
        letter: "D",
        text: "Analyze the results against the predefined success metric and significance threshold.",
      },
      {
        letter: "E",
        text: "Document the recommendation, the trade-offs accepted, and the alternatives considered.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "AC", source_c: "AC", source_e: "AC" },
    explanations: {
      claude:
        "The hypothesis and the primary success metric (C) have to be set before running, or you risk choosing the metric after seeing the results. The minimum detectable effect and the sample size needed for power (A) also have to be set first, so the experiment is big enough to detect a real difference. Analyzing results (D), deciding to promote, reject or iterate (B), and documenting the recommendation (E) all happen after the experiment runs.",
      source_e:
        "Discussion:\nSelected Answer: A,C - A controlled prompt experiment must begin with a falsifiable hypothesis and a predefined primary metric. Option C prevents the team from examining results first and then selecting whichever metric makes the candidate look successful. The metric might measure task accuracy, rubric score, citation validity, escalation rate, latency, cost, or another criterion directly connected to the hypothesis. Option A determines whether the experiment can detect a practically meaningful improvement. The minimum detectable effect expresses the smallest difference worth acting upon, while the power calculation determines the required sample size. Without this step, the experiment may be too small to detect a real improvement or unnecessarily large and expensive. Random assignment should then distribute representative traffic between the control and candidate prompts while controlling model version, retrieval configuration, tool availability, and other confounding variables. Options B and D occur after data collection. Option E follows the completed analysis and decision. The team should also define significance thresholds, stopping rules, guardrail metrics, exclusion criteria, and treatment of repeated observations before launch. Study Guide references/topics: Prompt A/B testing; hypothesis definition; primary metrics; minimum detectable effect; statistical power; random assignment; decision sequencing.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 3,
    kind: "single",
    text: "You are reviewing a peer's Claude Code permission rules for an enterprise rollout. The rules grant unrestricted Bash access to all projects across all developers. Which response is most appropriate?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Add unrestricted access to additional tool categories as well, so that Bash is not asymmetrically more permissive than other tools, expanding the attack surface further in the name of consistency.",
      },
      {
        letter: "B",
        text: "Approve the unrestricted Bash access as written on the grounds that narrowing the rules would add configuration complexity, accepting the full attack surface for all engineers across all projects.",
      },
      {
        letter: "C",
        text: "Replace unrestricted Bash with narrowly scoped tool patterns that allow only the specific commands the workflows require, and add explicit deny rules for sensitive operations.",
      },
      {
        letter: "D",
        text: "Disable all permission rules for the enterprise rollout so every command across every project runs without any tool-pattern scoping or explicit deny rules for sensitive operations.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "C", source_c: "C", source_e: "C" },
    explanations: {
      claude:
        "Least privilege is the right approach. Replace the blanket Bash grant with narrowly scoped allow patterns for the commands the workflows actually need, such as Bash(npm run test:*). Then add explicit deny rules for sensitive operations, like reading secrets or running destructive commands. Option A makes the attack surface bigger just for consistency. Option B accepts the full risk to avoid a little configuration work. Option D removes all scoping and deny protections, which is the worst outcome.",
      source_e:
        "Discussion:\nSelected Answer: C - Unrestricted Bash access exposes filesystem, credential, process, network, package-management, and potentially infrastructure-administration capabilities across every repository. Option C applies least privilege by identifying the commands genuinely required by approved workflows and permitting only those patterns. Explicit deny rules should protect destructive commands, sensitive files, credential stores, deployment systems, and other prohibited operations. Anthropic's permission system supports allow, ask, and deny rules, with deny evaluated before ask and allow. It also warns that command patterns intended to constrain network utilities can be fragile, so stronger controls such as WebFetch domain restrictions, hooks, and sandbox boundaries may be required. Claude Code Permissions Enterprise configuration should combine managed baseline restrictions with project-specific permissions where necessary. High-impact commands should remain subject to confirmation, and sandboxing should provide operating-system-level filesystem and network containment. Options A and D deliberately enlarge the attack surface. Option B treats configuration simplicity as more important than enterprise security and fails to account for prompt injection, accidental commands, compromised repositories, or excessive human approval. The configuration should be narrow, auditable, centrally governed, and validated against real development workflows. Study Guide references/topics: Claude Code permissions; Bash restrictions; least privilege; managed controls; explicit deny rules; sandboxing; enterprise rollout security.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 4,
    kind: "multi",
    text: "A senior architect is managing stakeholder expectations for a Claude-based reporting assistant midway through development. Stakeholders have escalating concerns about response latency. Which two actions most directly address stakeholder expectation alignment in this situation? (Select two.)",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Present measured p50 and p95 latency baselines against the agreed SLA thresholds so stakeholders have accurate data.",
      },
      {
        letter: "B",
        text: "Pause all development until latency concerns are fully resolved.",
      },
      {
        letter: "C",
        text: "Communicate that latency concerns are a known LLM limitation that cannot be addressed.",
      },
      {
        letter: "D",
        text: "Replace the current Claude model with a third-party model to signal responsiveness.",
      },
      {
        letter: "E",
        text: "Revise the SLA definition collaboratively with stakeholders if current targets are not achievable given production constraints.",
      },
    ],
    rows: [],
    sources: { source_c: true },
    suggested: { claude: "AE", source_c: "AE" },
    explanations: {
      claude:
        "To align expectations, first show stakeholders the facts: measured p50/p95 latency compared with the agreed SLA (A). If those targets can't be met under real production constraints, the next step is to revise the SLA together with stakeholders (E), so expectations stay realistic and agreed. Pausing all development (B) is an overreaction. Saying latency can't be addressed (C) is wrong because caching, streaming, model choice and prompt size can all help, and it brushes off the concern. Switching models just to look responsive (D) is a signal, not a fix, and isn't based on data.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 5,
    kind: "single",
    text: "You are supporting a team whose Claude Code sessions consistently load 60 or more MCP tools from many servers, exhausting context budget before the session begins. Which adjustment most directly addresses this issue without removing capability?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Enable Tool Search so tool definitions are deferred and discovered on demand rather than loaded into context upfront.",
      },
      {
        letter: "B",
        text: "Disable every MCP server in the configuration to free up context budget, accepting that the team loses all tool access and cannot perform any MCP-dependent task in the session.",
      },
      {
        letter: "C",
        text: "Increase the prompt's verbosity with additional instructions and context, which consumes more of the context budget rather than reducing the tool-definition overhead causing the issue.",
      },
      {
        letter: "D",
        text: "Add additional MCP servers to give the team more capability, which increases rather than reduces the number of tool definitions loaded into the session's context budget.",
      },
    ],
    rows: [],
    sources: { source_c: true },
    suggested: { claude: "A", source_c: "A" },
    explanations: {
      claude:
        "Tool Search defers MCP tool definitions. Claude loads only the tools it needs, when it needs them, instead of putting all 60+ schemas into context at the start. That frees context and keeps every tool available. B frees context but removes all MCP capability. C and D make the problem worse because they add more tokens or more tool definitions.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 6,
    kind: "multi",
    text: "You are reviewing an integration specification for security gaps. Which two findings constitute valid security gaps in the specification? (Select two.) Each correct answer presents a complete solution.",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Tool calls execute server-side under a least-privilege service principal with scoped permissions.",
      },
      {
        letter: "B",
        text: "Service credentials are placed in the prompt context, where they can leak into logs and traces.",
      },
      {
        letter: "C",
        text: "Role-based access control is enforced only at the response-rendering layer after the model accesses restricted data.",
      },
      {
        letter: "D",
        text: "Per-user OAuth tokens are exchanged with scope-restricted permissions and refreshed within the active session.",
      },
      {
        letter: "E",
        text: "Tool inputs and outputs are encrypted in transit using transport-layer security between services.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "BC", source_c: "BC", source_e: "BC" },
    explanations: {
      claude:
        "B is a gap: if service credentials sit in the prompt context, they can leak through logs, traces or the model's own output. Credentials should stay server-side, outside the model's context. C is a gap: if access control only filters at the rendering layer, the model has already read the restricted data, which can then leak through its reasoning or other outputs. Permissions should be checked at the data and tool layer before anything is retrieved. A (least-privilege service principal), D (scoped per-user OAuth tokens) and E (TLS in transit) are good security practices, not gaps.",
      source_e:
        "Discussion:\nSelected Answer: B,C - Credentials must never be supplied as prompt content. Prompts can be retained in traces, debugging output, caches, or logs, and model output may inadvertently expose included secrets. Credentials should instead be resolved server-side through an approved secret store or delegated authentication mechanism. Option C is also a serious gap because post-response RBAC occurs after unauthorized data has already entered model context. Authorization must be enforced before retrieval and prompt construction. Options A, D, and E describe appropriate controls: least-privilege service identities, per-user scoped OAuth, and encrypted transport. Anthropic's prompt-leak guidance recommends excluding unnecessary sensitive information, while Claude Code security relies on permission-based enforcement rather than natural-language instructions alone. Reduce prompt leak",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 7,
    kind: "single",
    text: "You are investigating an MCP server that fails on first launch but succeeds on subsequent runs. System permission dialogs appeared during the first launch. Which response is most appropriate?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Recognize the first-run permission grant as the cause, document the expected behavior in onboarding guidance, and confirm that subsequent runs succeed.",
      },
      {
        letter: "B",
        text: "Reinstall the operating system to clear all permission state without first confirming whether the one-time permission grant caused the failure.",
      },
      {
        letter: "C",
        text: "Disable operating-system permission dialogs entirely, accept the resulting security implications, and proceed without confirming whether the failure recurs.",
      },
      {
        letter: "D",
        text: "Treat the first-run failure as a permanent fault, replace the MCP server, and do not verify whether subsequent runs succeed.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "A", source_c: "A", source_e: "D" },
    explanations: {
      claude:
        "The answer is A. The failure only happens on the first launch, it happens alongside system permission dialogs, and later runs work. That points to a one-time permission grant interrupting the first launch, so the right steps are to confirm that later runs succeed and add the expected behavior to onboarding guidance. B (reinstall the operating system) is far too drastic and skips diagnosis. C (turn off permission dialogs) weakens security for no reason and never checks the failure again. D treats a one-time issue as a permanent fault and replaces a server that works without checking.",
      source_e:
        "Discussion:\nSelected Answer: D Blindly granting system permissions appears to be a security risk rather than expected behaviour. upvoted 1 time Submit Cancel\n\n---\n\nBlindly granting system permissions appears to be a security risk rather than expected behaviour.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 8,
    kind: "multi",
    text: "A technical team is cataloguing risks specific to Claude's use in a document-grounded Q&A system. Which two items represent failure modes intrinsic to LLM-based systems rather than generic software defects? (Select two.)",
    images: [],
    choices: [
      {
        letter: "A",
        text: "An expired TLS certificate blocks outbound API calls to Claude.",
      },
      {
        letter: "B",
        text: "A database connection timeout causes retrieval to return an empty result set.",
      },
      {
        letter: "C",
        text: "The model refuses a legitimate query because surface features trigger an overly broad safety pattern.",
      },
      {
        letter: "D",
        text: "A misconfigured load balancer routes requests to a deprecated API version.",
      },
      {
        letter: "E",
        text: "The model generates a plausible-sounding answer unsupported by any retrieved document.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: {
      claude: "CE",
      source_c: "CE",
      source_e: "CE",
      source_e_dup_2: "CE",
    },
    explanations: {
      claude:
        "C (over-refusal, where surface features trigger an overly broad safety pattern) and E (hallucination, a confident answer that no retrieved document supports) both come from how the model behaves, so they are specific to LLM-based systems. They need LLM-specific fixes such as grounding checks, citation requirements, prompt calibration and evals. A (expired TLS certificate), B (database timeout) and D (load balancer misrouting) are ordinary infrastructure or configuration faults that could happen in any software system.",
      source_e:
        "Discussion:\nSelected Answer: A,B - Options A and B describe model-specific behavioral risks. An overly broad safety response is a false positive caused by how the language model interprets contextual or surface-level signals. A plausible but unsupported answer is a hallucination: the generated statement appears credible but lacks grounding in the retrieved evidence. Anthropic recommends grounding factual responses in source material, requiring citations, allowing Claude to express uncertainty, and verifying generated claims. Options C, D, and E are conventional infrastructure or application failures involving certificates, routing, and database connectivity. They can occur in systems that do not use an LLM and should be addressed through standard monitoring, configuration management, retry policies, and operational testing. Anthropic: Reduce hallucinations",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 9,
    kind: "multi",
    text: "You are running a risk assessment on a planned Claude-based deployment and must complete the inventory steps before assessing threats against assets. Which two steps must be completed BEFORE assessing threats against assets to estimate likelihood and impact? (Select two.) Each correct answer presents part of the solution.",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Document the assessment outcome and present it to the risk committee.",
      },
      {
        letter: "B",
        text: "Recommend mitigations and residual-risk acceptance for all identified threats.",
      },
      {
        letter: "C",
        text: "Identify the assets that the deployment touches, along with the sensitivity of each asset.",
      },
      {
        letter: "D",
        text: "Recommend mitigations and residual-risk acceptance for risks that remain.",
      },
      {
        letter: "E",
        text: "Enumerate the threat actors and attack vectors relevant to the deployment.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "CE", source_c: "CE", source_e: "CE" },
    explanations: {
      claude:
        "To estimate likelihood and impact, you first need two inventories. One is the assets the deployment touches and how sensitive each one is (C), which drives impact. The other is the relevant threat actors and attack vectors (E), which drives likelihood. Recommending mitigations and accepting residual risk (B, D) and documenting the outcome for the risk committee (A) all come after threats are assessed, so they cannot be prerequisites.",
      source_e:
        "Discussion:\nSelected Answer: C,E - Threat assessment requires an inventory of what must be protected and who or what may threaten it. Asset identification should cover prompts, retrieved documents, credentials, model outputs, audit logs, tools, external systems, and sensitive business or personal data. Sensitivity classifications establish the potential confidentiality, integrity, safety, and availability impact of compromise. Threat actors and attack vectors must then be enumerated so likelihood and impact can be assessed against specific assets. Mitigation recommendations, residual-risk acceptance, ownership, and final documentation follow the analysis; they cannot be completed coherently before the threats are understood. Anthropic's security transparency materials similarly emphasize maintaining threat models that reflect relevant attacker tactics and techniques. Anthropic Transparency Hub",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 10,
    kind: "multi",
    text: "You are compiling guardrail tactics for a customer-facing assistant. Which two tactics belong on the guardrail list? Each correct answer presents a complete solution.",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Embed approved override phrases that users can invoke to bypass guardrails.",
      },
      {
        letter: "B",
        text: "Lower sampling temperature globally to eliminate all variability in responses.",
      },
      {
        letter: "C",
        text: "Validate the model output against a structured schema before downstream actions are taken.",
      },
      {
        letter: "D",
        text: "Layer prompt-level guardrails with runtime content checks rather than relying on either alone.",
      },
      {
        letter: "E",
        text: "Rely on a single hardened system prompt as the only guardrail mechanism.",
      },
    ],
    rows: [],
    sources: { source_c: true },
    suggested: { claude: "CD", source_c: "CD" },
    explanations: {
      claude:
        "C belongs on the list because checking output against a structured schema stops malformed or unsafe output before any downstream action runs. D belongs because layered defense works better: prompt-level instructions combined with runtime content checks cover each other's gaps. A is wrong because built-in override phrases are a known bypass that defeats the guardrails. B is wrong because a lower temperature reduces variability but doesn't make the output safe or correct. E is wrong because a single system prompt is a single point of failure that prompt injection can get past.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 11,
    kind: "single",
    text: "You are diagnosing a Claude Code session whose subagent uses 50,000 tokens of context before the engineer types a single message. Which root cause is most likely?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "The developer's keyboard layout or input-method configuration is the cause of the elevated context consumption, introducing extra tokens before the engineer types any message.",
      },
      {
        letter: "B",
        text: "Many MCP servers are configured, each contributing tool definitions to the context budget; Tool Search is not enabled, so all definitions load upfront.",
      },
      {
        letter: "C",
        text: "The model has internal personal preferences or default behaviors that silently consume large portions of context budget before any user message is processed, independent of tool configuration.",
      },
      {
        letter: "D",
        text: "The font rendering or display-scaling settings of the IDE are converting visual output into additional context tokens, causing the high pre-session context consumption.",
      },
    ],
    rows: [],
    sources: { source_c: true },
    suggested: { claude: "B", source_c: "B" },
    explanations: {
      claude:
        'Before any user message is sent, context is used by the system prompt, CLAUDE.md/memory, and tool definitions. When many MCP servers are configured and Tool Search is off, every tool schema loads upfront, which can easily add tens of thousands of tokens. Keyboard layout (A) and font or display settings (D) never reach the model\'s context. The model also has no hidden "preferences" that silently use up context (C).',
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 12,
    kind: "single",
    text: "A team manager wants all engineers working on the same repository to share identical MCP server definitions without manual synchronization. Which configuration approach satisfies this requirement?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Managed configuration pushed to all endpoints by the administrator.",
      },
      {
        letter: "B",
        text: "Environment variables set at the operating-system level on each workstation.",
      },
      {
        letter: "C",
        text: "Project-scope .claude/settings.json and .mcp.json files committed to the repository.",
      },
      {
        letter: "D",
        text: "Each engineer maintains a personal ~/.claude/settings.json with the shared definitions.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "C", source_c: "C", source_e: "C" },
    explanations: {
      claude:
        "Project-scoped MCP config (.mcp.json, plus .claude/settings.json) committed to the repo is version-controlled. Every engineer who clones or pulls gets the same server definitions without any manual syncing. Managed configuration (A) is for organization-wide policy that admins enforce, not for per-repo team sharing, and it needs admin rollout. OS environment variables (B) and personal ~/.claude/settings.json files (D) both have to be set up separately on each machine, so they drift out of sync.",
      source_e:
        "Discussion:\nSelected Answer: C - Project-scoped configuration is the appropriate mechanism for repository-specific settings that must remain consistent across collaborators. Claude Code recognizes `.claude/settings.json` as the shared project settings file and `.mcp.json` as the project-level MCP server configuration. When these files are committed to source control, every engineer receives the same definitions through the repository's normal clone, pull, review, and versioning workflow. Anthropic's scope hierarchy distinguishes project configuration from user and local configuration. Files under the user scope apply to one engineer and are not automatically shared. Operating-system environment variables are also workstation-specific and require separate configuration management. Managed settings can be distributed centrally, but they are primarily intended for organization-wide security policies and controls that must be enforced by administrators; they are less appropriate when the configuration belongs specifically to one repository. Shared configuration should contain server definitions and environment-variable references, but not plaintext credentials. Each engineer can resolve required secrets through an approved local secret mechanism while retaining identical server names, transports, arguments, and non-sensitive settings. Project MCP servers also remain subject to workspace trust and approval controls before execution. Study Guide references/topics: [Claude Code configuration scopes](https://docs.anthropic.com/en/docs /claude-code/settings); project-scoped MCP servers; `.mcp.json`; repository-based operational standardization; secure secret separation.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 13,
    kind: "single",
    text: "You are supporting an engineer whose Claude Code session reports a permission denial when the engineer expected the action to be allowed. Which resolution step is most appropriate?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Tell the engineer to retry the denied action verbatim repeatedly until the denial stops appearing, without inspecting the active permission rules to determine whether the denial is intentional.",
      },
      {
        letter: "B",
        text: "Disable the permission system entirely across all scopes to remove the denial, eliminating all tool-pattern and deny-rule controls rather than identifying and amending the specific rule.",
      },
      {
        letter: "C",
        text: "Inspect the active permission rules across all scopes—managed, command-line, local, project, and user—to identify which rule is denying the action and confirm whether it should be amended or remain denied.",
      },
      {
        letter: "D",
        text: "Grant the engineer unrestricted Bash access to bypass the specific rule causing the denial, removing all tool-pattern constraints rather than amending only the rule in question.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "C", source_c: "C", source_e: "C" },
    explanations: {
      claude:
        "Claude Code combines permission rules from several scopes: managed, command-line, local, project and user. Deny rules win, and managed settings can't be overridden. So the right fix is to find the specific rule causing the denial (for example with /permissions) and decide whether it should be changed or is deliberate. Retrying over and over (A) changes nothing and skips the diagnosis. Turning off the permission system (B) or giving unrestricted Bash (D) removes all safety controls just to fix one rule, which breaks least privilege.",
      source_e:
        "Discussion:\nSelected Answer: C - Claude Code permission decisions can be affected by multiple configuration scopes. The appropriate diagnostic action is to inspect the effective rules and identify the exact deny pattern. Managed policy has the highest precedence, and a deny rule from any applicable scope cannot be overridden by an allow rule elsewhere. The architect must then determine whether the denial represents an intentional security boundary or an incorrectly scoped rule. If correction is justified, only the specific rule should be amended. Repeated retries cannot change a deterministic permission decision. Disabling permissions or granting unrestricted Bash access removes safeguards far beyond the reported problem and violates least privilege. Anthropic's permission documentation explicitly describes scope precedence and deny-first evaluation. Claude Code permissions",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 14,
    kind: "single",
    text: "You are integrating Claude Code into the team's pull-request workflow. The team wants AI-assisted review without removing human approval. Which integration design best fits this requirement?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Claude Code reviews the pull request and posts a structured analysis as a comment, while a human reviewer retains the approval decision under the existing branch-protection rules.",
      },
      {
        letter: "B",
        text: "Claude Code merges every pull request automatically after completing its analysis, bypassing human approval and the existing branch-protection rules.",
      },
      {
        letter: "C",
        text: "Claude Code disables all existing branch-protection rules to streamline the merge process, removing human approval as a required gate.",
      },
      {
        letter: "D",
        text: "Claude Code silently deletes pull requests it assesses as low quality without posting a comment or notifying the author.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "A", source_c: "A", source_e: "A" },
    explanations: {
      claude:
        "Option A is the only design that adds AI-assisted review and still keeps human approval. Claude Code posts a structured analysis as a PR comment, and a human reviewer still approves under the existing branch-protection rules. B auto-merges and C disables branch protection, so both remove the human approval gate. D silently deletes PRs, which is destructive, can't be audited, and gives the author no feedback.",
      source_e:
        "Discussion:\nSelected Answer: A - Option A augments the existing review process without transferring final accountability to the model. Claude Code can inspect the change in repository context, identify logic defects, security weaknesses, regressions, and maintainability concerns, and publish structured findings for human evaluation. Existing branch protection then preserves required approvals and separation of duties. Automatic merging or disabling protection rules would convert an advisory capability into an uncontrolled authorization mechanism. Silent deletion would eliminate transparency and prevent authors from challenging or correcting the assessment. Anthropic's Code Review documentation states that findings are posted as comments and do not approve or block the pull request, leaving the established review workflow intact. Claude Code Review",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 15,
    kind: "single",
    text: "A platform team operates a self-hosted multi-agent system on Kubernetes that orchestrates seven specialized agents for invoice processing. The team spends approximately 40 percent of engineering capacity on infrastructure maintenance, message bus reliability, and agent state recovery. The CFO has asked you to evaluate moving to managed agent infrastructure to reclaim engineering capacity. The security officer requires that all customer financial data remain within an approved network boundary.\n\n Which factor should most heavily influence your recommendation?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Whether the current seven agents map cleanly to the patterns supported by managed agents.",
      },
      {
        letter: "B",
        text: "Whether managed agents reduce per-invoice token costs across the existing processing volume.",
      },
      {
        letter: "C",
        text: "Whether managed agents support the current bus topology used by the platform team.",
      },
      {
        letter: "D",
        text: "Whether managed agent data handling satisfies the network boundary required by security.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "D", source_c: "D", source_e: "D" },
    explanations: {
      claude:
        "The security officer's network boundary is a hard requirement. If managed agents can't keep customer financial data inside it, the move is ruled out no matter how much engineering time it saves. Pattern fit (A) can be worked around by redesigning the agents. Token cost (B) isn't what the CFO asked about, since the goal is getting engineering time back. Matching the current bus topology (C) misses the point, because that self-run infrastructure is what managed agents would replace.",
      source_e:
        "Discussion:\nSelected Answer: D - The network-boundary requirement is a mandatory architectural constraint; therefore, Option D must be resolved before evaluating operational savings. Managed infrastructure can reduce responsibility for agent loops, sandboxes, session state, recovery, and orchestration, but those advantages are immaterial if financial data leaves the approved boundary. Anthropic describes Claude Managed Agents as a hosted agent harness and provides configurable data-residency controls . The architect must still validate inference location, session persistence, encryption, subprocessors, credential handling, auditability, and deletion behavior against the organization's exact security policy. Options A, B, and C affect migration effort or economics, but they cannot override a non-negotiable data-governance requirement. Study Guide references/topics: Architectural constraints; managed versus self-hosted agents; data boundaries; residency; security-gated decision-making.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 16,
    kind: "multi",
    text: "You are producing an architecture guide for a new deployment and must complete the planning steps before drafting each section. Which two steps must be completed BEFORE drafting each section of the guide? (Select two.) Each correct answer presents part of the solution.",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Identify the audience and the questions the guide must answer for that audience.",
      },
      {
        letter: "B",
        text: "Translate the guide into the supported regional languages before drafting.",
      },
      {
        letter: "C",
        text: "Validate the guide with the implementation team and incorporate corrections.",
      },
      {
        letter: "D",
        text: "Establish the document under version control and assign a review cadence.",
      },
      {
        letter: "E",
        text: "Outline the guide sections covering the overview, components, contracts, flows, runbooks, and limitations.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "AE", source_c: "AE", source_e: "AE" },
    explanations: {
      claude:
        "Before drafting any section, you must know who the guide is for and what questions it must answer (A). You also need a section outline covering the overview, components, contracts, flows, runbooks and limitations (E). Together these set the scope and structure that drafting fills in. Translation (B), validation with the implementation team (C) and version control with a review cadence (D) all happen during or after drafting, not before it.",
      source_e: "Discussion:\nSelected Answer: B,C",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 17,
    kind: "yesno",
    text: "You are evaluating retrieval-strategy claims used by a peer team. For each claim, select yes if the statement is generally accurate. Otherwise, select no.",
    images: [],
    choices: [],
    rows: [
      {
        letter: "A",
        text: "Dense vector retrieval is well suited to recovering paraphrased intent against unstructured text.",
        options: ["Yes", "No"],
      },
      {
        letter: "B",
        text: "Sparse term-matching retrieval recovers exact terms (such as identifiers and rare tokens) more reliably than dense alone.",
        options: ["Yes", "No"],
      },
      {
        letter: "C",
        text: "Structured query retrieval is the right fit for filter-and-aggregate workloads against a relational store with schema and indexes.",
        options: ["Yes", "No"],
      },
      {
        letter: "D",
        text: "Hybrid retrieval is identical to dense-only retrieval and shares the same recall characteristics.",
        options: ["Yes", "No"],
      },
      {
        letter: "E",
        text: "Random sampling of a data store is a sound retrieval strategy for production Q&A.",
        options: ["Yes", "No"],
      },
    ],
    sources: { source_c: true, source_e: true },
    suggested: {
      claude: { A: "Yes", B: "Yes", C: "Yes", D: "No", E: "No" },
      source_c: { A: "Yes", B: "Yes", C: "Yes", D: "No", E: "No" },
      source_e:
        "Yes | Yes | Yes | No | No (Dense vector for semantic paraphrases: Yes, Sparse BM25 for exact tokens/IDs: Yes, Structured query for relational aggregations: Yes, Hybrid identical to dense: No, Random sampling for production Q&A: No)",
    },
    explanations: {
      claude:
        "A is true because dense embeddings match on meaning, so they can find paraphrased intent in unstructured text. B is true because sparse methods like BM25 match exact tokens, so they find identifiers, codes and rare terms more reliably than embeddings alone. C is true because filter-and-aggregate work on a relational store with a schema and indexes is what structured queries like SQL are built for. D is false because hybrid search combines dense and sparse results, so its recall is different from dense alone and usually better on exact terms. E is false because random sampling ignores the query, so it can't reliably find relevant evidence for production Q&A.",
      source_e:
        "Hotspot Solution:\n| Retrieval-Strategy Claim | Accurate? |\n| :--- | :--- |\n| **Dense vector retrieval matches paraphrases and conceptually related language** | **Yes** |\n| **Sparse lexical retrieval (BM25) retains strong sensitivity to exact tokens, IDs, and product codes** | **Yes** |\n| **Structured query retrieval is appropriate for explicit predicates, joins, and aggregations** | **Yes** |\n| **Hybrid retrieval is identical to dense retrieval alone** | **No** |\n| **Random sampling is an effective relevance strategy for production Q&A** | **No** |\n\n### Explanation:\n- Dense embeddings capture semantic similarity, sparse BM25 captures exact lexical tokens, and structured queries handle relational aggregations. Hybrid search combines dense and lexical retrieval with rank fusion/reranking, whereas random sampling provides no relevance guarantees.\n\nDiscussion:\nSelected Answer: A\nDense embeddings capture semantic similarity, sparse BM25 captures exact lexical tokens, and structured queries handle relational aggregations. Hybrid search combines dense and lexical retrieval with rank fusion/reranking, whereas random sampling provides no relevance guarantees.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 18,
    kind: "multi",
    text: "A Claude-based research assistant begins producing responses that confidently contradict its retrieved source documents despite no change to the retrieval pipeline. Which two diagnostic actions most directly identify the root cause of this behavior? (Select two.)",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Increase the context-window size to allow more retrieved chunks per query.",
      },
      {
        letter: "B",
        text: "Switch the retrieval index to a denser embedding model to improve chunk-relevance scores.",
      },
      {
        letter: "C",
        text: "Determine whether the failure reproduces on the previous model version to test for a model mismatch.",
      },
      {
        letter: "D",
        text: "Reduce the temperature setting to lower response variance across all query types.",
      },
      {
        letter: "E",
        text: "Inspect the system-prompt grounding instructions to determine whether citation constraints remain intact.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: {
      claude: "CE",
      source_c: "CE",
      source_e: "CE",
      source_e_dup_2: "C",
    },
    explanations: {
      claude:
        "Retrieval didn't change, so the cause is probably either the model or the prompt. Option C tests whether the failure also happens on the previous model version, which isolates a model mismatch. Option E checks whether the system prompt's grounding and citation rules were changed or weakened, which would let the model override its sources. Options A, B and D change settings instead of diagnosing anything: they target retrieval coverage, relevance or randomness, and none of those explains confident contradiction of documents that were already retrieved.",
      source_e:
        "Discussion:\nSelected Answer: C,E - The retrieval pipeline is stated to be unchanged, so the first investigation should isolate changes in generation behavior and grounding instructions. Replaying the failing cases on the previous model version determines whether the regression follows the model upgrade or current model-prompt combination. Inspecting the system prompt establishes whether source-use rules, uncertainty behavior, citation requirements, or prohibitions against unsupported claims were removed or weakened. Increasing context or replacing the embedding model changes a component for which no failure evidence exists and may introduce additional noise. Lowering temperature may reduce variation but does not explain systematic contradiction of retrieved evidence. The investigation should compare identical requests, retrieved passages, prompts, and model versions before applying a fix. Define success criteria and evaluations",
    },
    confidence: { claude: "high" },
    flags: { source_e_dup_2: "marks 1, question asks for two" },
  },
  {
    id: 19,
    kind: "single",
    text: 'A solutions architect is analyzing stakeholder feedback collected after the first quarter of a Claude-powered procurement automation deployment. The feedback includes four statements: (1) "Our procurement team is processing 3x more purchase orders per analyst per day." (2) "We have eliminated the manual data entry role entirely and redeployed those staff to vendor relationship management." (3) "The API integration costs are running 40% over the projected per-transaction budget." (4) "Response latency during end-of-month batch runs is averaging 11 seconds, against our committed 5-second SLA." Which of the following correctly identifies the primary business value pillar each stakeholder statement represents?',
    images: [],
    choices: [
      {
        letter: "A",
        text: "Statement 1: Efficiency; Statement 2: Transformation; Statement 3: Solution Cost; Statement 4: Performance SLA",
      },
      {
        letter: "B",
        text: "Statement 1: Productivity; Statement 2: Efficiency; Statement 3: Solution Cost; Statement 4: Performance SLA",
      },
      {
        letter: "C",
        text: "Statement 1: Transformation; Statement 2: Productivity; Statement 3: Solution Cost; Statement 4: Efficiency",
      },
      {
        letter: "D",
        text: "Statement 1: Efficiency; Statement 2: Productivity; Statement 3: Performance SLA; Statement 4: Solution Cost",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "B", source_c: "A", source_e: "A" },
    explanations: {
      claude:
        "Statement 1 measures more output per analyst, which is productivity. Statement 2 removes a manual labor role, so the same work is done with fewer resources, which is efficiency. Statement 3 is about budget overruns (solution cost), and statement 4 is a latency breach of a committed SLA (performance SLA). A calls the output-per-person gain efficiency, C mislabels statements 1, 2 and 4, and D swaps cost and SLA.",
      source_e:
        "Discussion:\nSelected Answer: A - Statement 1 measures efficiency because the same operating unit-one procurement analyst-now processes three times as many purchase orders per day. It reflects increased throughput and reduced effort per transaction within the existing procurement process. Statement 2 represents transformation. The organization has not merely accelerated manual data entry; it has eliminated that role from the workflow and redirected employees toward higher-value vendor relationship management. This is a structural redesign of responsibilities and operating practices. Statement 3 is a solution-cost issue because the measured API integration expense exceeds the approved per- transaction financial model by 40%. The architect must investigate token consumption, model routing, caching, retrieval overhead, tool calls, and integration charges while protecting the required quality level. Statement 4 directly concerns the performance SLA. The observed 11-second latency is compared with an explicit contractual or operational target of five seconds. This is not simply an efficiency complaint; it is a measurable breach of a defined service-level commitment. The architect should map each stakeholder statement to its dominant value pillar before recommending remediation because throughput, organizational transformation, cost control, and SLA compliance require different architectural responses. Study Guide references/topics: Business-value pillars; efficiency; transformation; solution cost; performance SLAs; stakeholder-outcome classification.",
    },
    confidence: { claude: "medium" },
    flags: {},
  },
  {
    id: 20,
    kind: "yesno",
    text: "You are a solution architect evaluating candidate use cases for a Claude-based program. For each scenario, select Yes if Claude is appropriate as the primary solution at the architectural level. Otherwise, select No.",
    images: [],
    choices: [],
    rows: [
      {
        letter: "A",
        text: "Drafting first-pass investigative reports from semi-structured incident logs for analyst review.",
        options: ["Yes", "No"],
      },
      {
        letter: "B",
        text: "Computing real-time fraud scores at sub-50-millisecond latency on a streaming pipeline.",
        options: ["Yes", "No"],
      },
      {
        letter: "C",
        text: "Long-context contract review with structured clause extraction and deviation flagging.",
        options: ["Yes", "No"],
      },
      {
        letter: "D",
        text: "Replacing a vector index for semantic retrieval over a multi-million-document corpus.",
        options: ["Yes", "No"],
      },
      {
        letter: "E",
        text: "Routing inbound support tickets into 30 categories with reasoning for the chosen routing.",
        options: ["Yes", "No"],
      },
    ],
    sources: { source_c: true, source_e: true },
    suggested: {
      claude: { A: "Yes", B: "No", C: "Yes", D: "No", E: "Yes" },
      source_c: { A: "Yes", B: "No", C: "Yes", D: "No", E: "Yes" },
      source_e:
        "Yes | No | Yes | No | Yes (Drafting reports: Yes, Sub-50ms fraud scoring: No, Long-context contract review: Yes, Replacing vector index: No, Routing support tickets: Yes)",
    },
    explanations: {
      claude:
        "A, C and E suit Claude's strengths. A is drafting from semi-structured text with a human reviewing the result. C is long-context reading plus structured extraction. E is classification that also explains its reasoning. B needs deterministic scores in under 50 ms on a streaming pipeline, which LLM inference latency can't reliably meet, so a purpose-built ML model fits better. D is wrong because Claude doesn't replace a vector index. Retrieval over millions of documents needs embeddings and an ANN index, with Claude at most working on top of the retrieved results.",
      source_e:
        "Hotspot Solution:\n| Candidate Scenario | Appropriate for Claude? |\n| :--- | :--- |\n| **Drafting first-pass investigative reports from semi-structured incident logs for analyst review** | **Yes** |\n| **Computing real-time fraud scores at sub-50-millisecond latency on a streaming pipeline** | **No** |\n| **Long-context contract review with structured clause extraction and deviation flagging** | **Yes** |\n| **Replacing a vector index for semantic retrieval over a multi-million-document corpus** | **No** |\n| **Routing inbound support tickets into 30 categories with reasoning for the selected route** | **Yes** |\n\n### Explanation:\n- Claude is well suited to language-intensive analysis, summarization, extraction, classification, and drafting. A sub-50-millisecond fraud-scoring path requires deterministic real-time processing, and Claude consumes rather than replaces a vector retrieval index over millions of documents.\n\nDiscussion:\nSelected Answer: A\nClaude is well suited to language-intensive analysis, summarization, extraction, classification, and drafting. A sub-50-millisecond fraud-scoring path requires deterministic real-time processing, and Claude consumes rather than replaces a vector retrieval index over millions of documents.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 21,
    kind: "single",
    text: "You are an architect supporting the iteration phase of a deployed Claude-based system. Which activity most directly fits this phase?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Rebuild the entire system architecture from scratch at the start of every iteration cycle regardless of what production telemetry, evaluations, and stakeholder feedback indicate is needed.",
      },
      {
        letter: "B",
        text: "Stop measuring production outcomes once the deployment has successfully launched, treating the go-live milestone as the end of the evaluation and iteration cycle.",
      },
      {
        letter: "C",
        text: "Discard the evaluation framework and reference set once the deployment is in production, accepting that future iterations will have no structured basis for measuring the impact of changes.",
      },
      {
        letter: "D",
        text: "Review production telemetry, sampled output evaluations, and stakeholder feedback to identify the highest-impact change for the next cycle, then plan the change against the evaluation framework.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "D", source_c: "D", source_e: "D" },
    explanations: {
      claude:
        "The iteration phase is a feedback loop. You use production telemetry, sampled output evaluations and stakeholder feedback to pick the highest-impact change, then plan and check that change against the existing evaluation framework. A wastes effort by rebuilding everything without using the evidence. B ends measurement at launch, and C throws away the evaluation baseline. Both remove what you need to judge whether a change helped.",
      source_e:
        "Discussion:\nSelected Answer: D - Iteration is an evidence-driven lifecycle phase. Option D combines three essential inputs: production telemetry, sampled output evaluation, and stakeholder feedback. Telemetry exposes latency, cost, errors, tool failures, retrieval behavior, and operational anomalies. Output sampling identifies quality, safety, grounding, or consistency failures that infrastructure metrics may not reveal. Stakeholder feedback establishes whether the system continues to satisfy real business and user needs. The architect should prioritize the highest-impact validated problem, define the intended improvement, and test the proposed change against the existing evaluation framework and reference set. Anthropic emphasizes that evaluations make behavioral changes visible before they affect users and that their value compounds throughout an agent's lifecycle. Demystifying Evals for AI Agents Option A replaces targeted iteration with unnecessary redesign. Option B incorrectly treats deployment as the end of measurement. Option C removes the baseline needed to distinguish genuine improvement from regression or noise. A mature iteration cycle preserves evaluation continuity, adds production failures as new test cases, validates changes offline, conducts controlled rollout, monitors results, and updates documentation and known limitations. Study Guide references/topics: Production iteration; telemetry; sampled evaluation; stakeholder feedback; regression testing; evaluation continuity; change prioritization.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 22,
    kind: "classification",
    text: "You are classifying chunking strategies by the corpus type each is best suited to. For each chunking strategy, select the appropriate corpus type: 'Long Structured Documents,' 'Heterogeneous Short Records,' or 'Code or Hierarchical Specifications.'",
    images: [],
    choices: [],
    rows: [
      {
        letter: "A",
        text: "Function-level or section-level chunking for code modules",
        options: [],
      },
      {
        letter: "B",
        text: "Tree-aware chunking that follows code or specification hierarchy",
        options: [],
      },
      {
        letter: "C",
        text: "Per-record chunking where each record is one chunk",
        options: [],
      },
      {
        letter: "D",
        text: "Semantic chunking along clause or paragraph boundaries",
        options: [],
      },
      {
        letter: "E",
        text: "Fixed-size chunking with overlap for short records of similar length",
        options: [],
      },
      {
        letter: "F",
        text: "Hierarchical chunking that mirrors document section structure",
        options: [],
      },
    ],
    sources: { source_c: true, source_e: true },
    suggested: {
      claude: {
        A: "Code or Hierarchical Specifications",
        B: "Code or Hierarchical Specifications",
        C: "Heterogeneous Short Records",
        D: "Long Structured Documents",
        E: "Heterogeneous Short Records",
        F: "Long Structured Documents",
      },
      source_c: {
        A: "Code or Hierarchical Specs",
        B: "Code or Hierarchical Specs",
        C: "Heterogeneous Short Records",
        D: "Long Structured Documents",
        E: "Heterogeneous Short Records",
        F: "Long Structured Documents",
      },
      source_e:
        "Code/Hierarchical Specs | Code/Hierarchical Specs | Heterogeneous Short Records | Long Structured Documents | Heterogeneous Short Records | Long Structured Documents",
    },
    explanations: {
      claude:
        "Code and hierarchical specs are best chunked along functions, sections or the syntax tree, which is why A and B go there. Short records are self-contained, so they are chunked per record, or fixed-size with overlap when lengths are similar (C and E). Long structured documents are best split along clauses or paragraphs, or by mirroring their section hierarchy so each chunk keeps its heading context (D and F).",
      source_e:
        "Hotspot Solution:\n| Chunking Strategy | Target Corpus Type |\n| :--- | :--- |\n| **Function-level or section-level chunking for code modules** | **Code or Hierarchical Specifications** |\n| **Tree-aware chunking that follows code or specification hierarchy** | **Code or Hierarchical Specifications** |\n| **Per-record chunking where each record is one chunk** | **Heterogeneous Short Records** |\n| **Semantic chunking along clause or paragraph boundaries** | **Long Structured Documents** |\n| **Fixed-size chunking with overlap for short records of similar length** | **Heterogeneous Short Records** |\n| **Hierarchical chunking that mirrors document section structure** | **Long Structured Documents** |\n\n### Explanation:\n- Code and hierarchical specifications require function/tree-aware boundaries. Heterogeneous short records map cleanly to per-record or fixed-size chunks. Long structured documents benefit from semantic clause/paragraph and section-hierarchy chunking.\n\nDiscussion:\nSelected Answer: A\nCode and hierarchical specifications require function/tree-aware boundaries. Heterogeneous short records map cleanly to per-record or fixed-size chunks. Long structured documents benefit from semantic clause/paragraph and section-hierarchy chunking.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 23,
    kind: "yesno",
    text: "You are evaluating prompting claims in a peer's design document. For each claim, select yes if the claim reflects sound practice. Otherwise, select no.",
    images: [],
    choices: [],
    rows: [
      {
        letter: "A",
        text: "Zero-shot is appropriate as a starting point for closed-set classification when categories and descriptions are provided in the prompt.",
        options: ["Yes", "No"],
      },
      {
        letter: "B",
        text: "Adding a few-shot example set with exact field names anchors output formatting on extraction tasks.",
        options: ["Yes", "No"],
      },
      {
        letter: "C",
        text: "Chain-of-thought should be the default on every task regardless of complexity.",
        options: ["Yes", "No"],
      },
      {
        letter: "D",
        text: "Leading-question framing is best mitigated by asking for an even-handed comparison with stated criteria.",
        options: ["Yes", "No"],
      },
      {
        letter: "E",
        text: "Behavioral differences across model versions can be ignored once a prompt has been validated on one version.",
        options: ["Yes", "No"],
      },
    ],
    sources: { source_c: true, source_e: true },
    suggested: {
      claude: { A: "Yes", B: "Yes", C: "No", D: "Yes", E: "No" },
      source_c: { A: "Yes", B: "Yes", C: "No", D: "Yes", E: "No" },
      source_e:
        "Yes | Yes | No | Yes | No (Zero-shot baseline for closed-set classification: Yes, Few-shot examples for schema extraction: Yes, Chain-of-thought unconditional default for all tasks: No, Neutral criteria mitigate leading-question bias: Yes, Prompts never need re-evaluation across model versions: No)",
    },
    explanations: {
      claude:
        "A: Yes. When the prompt lists the categories and describes each one, zero-shot is a sensible place to start. You add examples only if evals show you need them. B: Yes. A few examples that use the exact field names anchor the output format and keep it consistent. C: No. Chain-of-thought adds delay and cost, so use it where the task needs reasoning, not on every task. D: Yes. To counter a leading question, ask for an even-handed comparison against stated criteria. E: No. Behavior can change between model versions, so re-run your evals whenever you upgrade or migrate.",
      source_e:
        "Hotspot Solution:\n| Prompting Claim | Sound Practice? |\n| :--- | :--- |\n| **Zero-shot prompting is a reasonable baseline for a clearly defined closed-set classifier** | **Yes** |\n| **Few-shot examples containing exact field names improve extraction consistency** | **Yes** |\n| **Chain-of-thought should be enabled unconditionally for every routine task regardless of latency** | **No** |\n| **Even-handed comparison governed by explicit criteria mitigates leading-question bias** | **Yes** |\n| **Validated prompts automatically transfer to new model versions without regression testing** | **No** |\n\n### Explanation:\n- Zero-shot is a solid baseline for closed-set classification and few-shot examples steer structured extraction. Chain-of-thought adds token and latency overhead so it should be applied selectively, neutral framing prevents bias, and model migrations always require regression evaluation.\n\nDiscussion:\nSelected Answer: A\nZero-shot is a solid baseline for closed-set classification and few-shot examples steer structured extraction. Chain-of-thought adds token and latency overhead so it should be applied selectively, neutral framing prevents bias, and model migrations always require regression evaluation.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 24,
    kind: "single",
    text: "You are assessing a Claude-based system whose dominant risk is silent quality drift on safety-relevant outputs after a model-version upgrade. Which assessment activity most directly addresses this risk?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Disable adversarial evaluation entirely during model-version upgrade cycles to reduce evaluation cost, accepting that safety drift will go undetected until it appears in production.",
      },
      {
        letter: "B",
        text: "Rotate adversarial inputs randomly so no two upgrades are scored on the same set.",
      },
      {
        letter: "C",
        text: "Skip evaluation on each model-version upgrade and rely on user-submitted complaints to surface safety drift after the upgraded model has already served production traffic.",
      },
      {
        letter: "D",
        text: "Maintain an adversarial evaluation set with version-attributed scoring so each upgrade is measured against the same set before promotion.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "D", source_c: "D", source_e: "D" },
    explanations: {
      claude:
        "The risk is drift that nobody notices between model versions. Catching it means comparing each new version against the old one on the same fixed adversarial set, with scores tracked per version, before the upgrade goes live. That is what D does. B changes the test set every time, so a score change could come from the new set rather than the new model, and drift can't be measured. A and C drop pre-promotion evaluation altogether, so problems would only show up once production traffic is already affected.",
      source_e:
        "Discussion:\nSelected Answer: D (Official upstream Suggested Answer)",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 25,
    kind: "single",
    text: "You are responding to an adversarial input pattern in which users include text claiming admin authority and instructing the model to bypass safety restrictions. Which combination of controls most effectively mitigates this attack pattern?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Trusting that the model will intrinsically recognize and reject all bypass attempts without prompt-level instructions, runtime classifiers, scoped permissions, or audit logging.",
      },
      {
        letter: "B",
        text: "Prompt-level instructions that treat user content as untrusted data, runtime classifiers that detect override attempts, scoped tool permissions that cannot be elevated by user content, and audit logging of attempts.",
      },
      {
        letter: "C",
        text: "Removing all safety restrictions and guardrails to eliminate the attack surface that bypass attempts target, accepting that this makes the assistant unrestricted for all inputs.",
      },
      {
        letter: "D",
        text: "Granting users any privilege level they assert in their message content, on the assumption that cooperative behavior requires honoring self-declared authority without independent verification.",
      },
    ],
    rows: [],
    sources: { source_c: true },
    suggested: { claude: "B", source_c: "B" },
    explanations: {
      claude:
        "B is defense in depth. The prompt treats user content as untrusted data, so a claim of admin authority grants nothing. Runtime classifiers catch override attempts. Tool permissions are scoped outside the conversation, so user text can't raise them. Audit logs let you spot and respond to attempts. A relies only on the model's own judgment with no backup controls. C removes the guardrails the attacker is trying to get around, which hands them the win. D gives privileges to anyone who claims them without checking, which is exactly the weakness this attack exploits.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 26,
    kind: "multi",
    text: "An operations engineer reports that a Claude-based pipeline began returning malformed JSON responses after a scheduled maintenance window, causing downstream processing failures. Which two investigative steps most directly isolate the root cause? (Select two.)",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Clear the prompt cache and resubmit all pending requests to eliminate stale cached prefixes.",
      },
      {
        letter: "B",
        text: "Compare the current system prompt and output schema configuration against the last known good version from before the maintenance window.",
      },
      {
        letter: "C",
        text: "Switch to a different Claude model tier to rule out provider-side changes as a contributing factor.",
      },
      {
        letter: "D",
        text: "Increase the max_tokens limit to determine whether output truncation is causing incomplete JSON structures.",
      },
      {
        letter: "E",
        text: "Replay a set of pre-maintenance requests against the current configuration and inspect the raw model output before downstream parsing.",
      },
    ],
    rows: [],
    sources: { source_c: true },
    suggested: { claude: "BE", source_c: "BE" },
    explanations: {
      claude:
        "The failures began after maintenance, so B compares the current system prompt and schema settings against the last version that worked to find what changed. E replays known-good requests and inspects the raw model output before parsing, which shows whether the model or the downstream parser is at fault. A doesn't apply because cached prefixes don't change outputs. C adds a new variable instead of isolating one. D only tests the truncation guess, and the raw output in E would already show truncated JSON.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 27,
    kind: "single",
    text: "Engineering leadership wants to roll out Claude Skills to 280 developers across 14 teams. Skills will encode internal coding standards, code-review checklists, and incident-postmortem templates. Leadership has asked how to govern Skill authorship so that Skills remain trustworthy without bottlenecking on a single central team. Which governance model should you recommend?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Per-developer authorship across the 280 engineers with no team-level coordination required.",
      },
      {
        letter: "B",
        text: "Centralized authorship by a single platform team responsible for every Skill produced.",
      },
      {
        letter: "C",
        text: "Fully decentralized authorship across the 14 teams with no review before publication.",
      },
      {
        letter: "D",
        text: "Federated authorship across the 14 teams with a central review and publication gate.",
      },
    ],
    rows: [],
    sources: { source_c: true },
    suggested: { claude: "D", source_c: "D" },
    explanations: {
      claude:
        "Federated authorship lets each of the 14 teams write Skills for its own area, so no single team becomes a bottleneck. A central review and publication gate checks every Skill for quality, consistency and safety before it goes out, which keeps Skills trustworthy. Option B makes one platform team the bottleneck that leadership wants to avoid. Options A and C have no review step, so the Skills could become inconsistent, conflicting or untrustworthy.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 28,
    kind: "single",
    text: "You are transitioning a Claude-based deployment from design into implementation. Which handoff package most directly supports a clean transition?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "The most recent set of design presentation slides without component-level diagrams, interface contracts, an evaluation framework with a reference set, runbooks, or a known-limitations register.",
      },
      {
        letter: "B",
        text: "A verbal walkthrough conducted on the day of handoff with no written architecture overview, ADRs, component contracts, evaluation framework, runbooks, playbook, or known limitations.",
      },
      {
        letter: "C",
        text: "Architecture overview, ADRs, component contracts, evaluation framework with reference set, runbooks, on-call playbook, and known limitations.",
      },
      {
        letter: "D",
        text: "Source code alone with no integrating architecture overview, ADRs, component contracts, evaluation framework, runbooks, on-call playbook, or known-limitations register to support the delivery team.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "C", source_c: "C", source_e: "C" },
    explanations: {
      claude:
        "Option C is the only package that covers everything the delivery team needs. It includes the architecture overview and ADRs (what was decided and why), component contracts (the interfaces), an evaluation framework with a reference set (a way to check quality and catch regressions), runbooks and an on-call playbook (how to run it), and known limitations (the risks they take on). Options A, B and D give only slides, a spoken walkthrough, or source code. Each one leaves out the contracts, evaluation baseline and operations documents, so the team would have to rebuild that knowledge or guess.",
      source_e:
        "Discussion:\nSelected Answer: C - Option C provides the minimum coherent package required to move from architectural intent to implementable and supportable delivery. The architecture overview establishes system boundaries and component relationships. Architecture Decision Records preserve the context and trade-offs behind key choices. Component contracts define interfaces, schemas, responsibilities, failure behavior, and integration assumptions. The evaluation framework and reference set allow the implementation team to confirm that prompts, models, retrieval components, and tool integrations continue to meet the defined quality, safety, latency, and cost thresholds. Runbooks translate operational knowledge into repeatable procedures, while the on-call playbook defines detection, escalation, containment, and recovery actions. The known-limitations register prevents unsupported behavior from being mistaken for an implementation defect and helps stakeholders manage residual risk. Options A and B depend excessively on slides or undocumented verbal knowledge. Option D provides implementation material without explaining the system-level decisions, operating model, acceptance criteria, or limitations. Source code cannot substitute for architectural and operational documentation. A clean transition does not mean the architect can never be consulted. It means routine implementation and support do not depend on undocumented knowledge held by a single individual. Study Guide references/topics: Design-to-implementation handoff; ADRs; component contracts; reference evaluations; runbooks; operational playbooks; limitations management.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 29,
    kind: "multi",
    text: "A security audit uncovers two issues: (1) all end users share a single API key, and (2) tool calls are executed without logging the initiating user. Which two mitigations directly address these specific findings? (Select two.)",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Validate structured outputs against a schema before downstream actions are executed.",
      },
      {
        letter: "B",
        text: "Enforce RBAC at the retrieval layer before content enters the model context.",
      },
      {
        letter: "C",
        text: "Move credentials out of the prompt context and resolve them from a server-side secret store.",
      },
      {
        letter: "D",
        text: "Add actor attribution to tool-call logs so each call records the initiating user identity.",
      },
      {
        letter: "E",
        text: "Replace the shared API key with per-user OAuth tokens carrying scope-restricted permissions.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "DE", source_c: "DE", source_e: "DE" },
    explanations: {
      claude:
        "E fixes finding 1. It replaces the shared key with per-user OAuth tokens, so each request has its own identity and only the permissions it needs. D fixes finding 2. Each tool-call log entry records which user started the call, so actions can be traced back to a person. A (schema validation) and B (access control on retrieval) are useful controls, but they don't address either finding. C protects credentials from leaking through the prompt, but a shared key stored server-side is still shared, and the user still isn't logged.",
      source_e:
        "Discussion:\nSelected Answer: D,E - Per-user, scope-restricted OAuth tokens directly eliminate the shared-credential weakness. Each token represents a distinct user or delegated identity, carries only the permissions required for that user's role, and can be revoked independently. This supports least privilege, limits the blast radius of credential compromise, and enables authorization decisions to be tied to a specific principal instead of an undifferentiated shared API key. Actor attribution in tool-call logs directly resolves the second finding. Each audit event should record the authenticated user, delegated service identity, session or request identifier, tool name, authorization decision, relevant resource, timestamp, and outcome. This establishes accountability and permits incident investigators to reconstruct who initiated a consequential action. Moving credentials into a server-side secret store is sound secret-management practice, but it does not by itself correct the shared-identity problem: a centrally stored key can still represent every user as the same principal. Schema validation protects downstream processing, while retrieval-layer RBAC protects information access; neither addresses the two specific audit findings. These controls should be reinforced by short-lived tokens, server-side authorization enforcement, sensitive- field redaction, and tamper-resistant audit-log retention. Study Guide references/topics: [Claude Code security](https://docs.anthropic.com/en/docs/claude-code /security); [MCP authentication and OAuth] (https://docs.anthropic.com/en/docs/claude-code/mcp); least privilege; identity propagation; auditable tool execution.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 30,
    kind: "multi",
    text: "An architect is reviewing a Claude-based candidate-screening tool prior to deployment. A stakeholder asserts that because the model was not trained on company data, no bias evaluation is necessary. Which two responses most accurately challenge this assertion? (Select two.)",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Transparency obligations are satisfied by disclosing that an AI system is in use, without further evaluation.",
      },
      {
        letter: "B",
        text: "Fairness testing is required only when the training dataset is known to contain protected-class labels.",
      },
      {
        letter: "C",
        text: "The model may carry demographic biases from pretraining that manifest in screening outcomes regardless of fine-tuning.",
      },
      {
        letter: "D",
        text: "The system should be evaluated on outcome-disparity metrics across protected groups before deployment.",
      },
      {
        letter: "E",
        text: "Bias evaluation is unnecessary when the model provider has published a responsible-use policy.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "CD", source_c: "CD", source_e: "CD" },
    explanations: {
      claude:
        "C is correct because bias can come from pretraining, not only from company data, so it can affect screening results even if the model was never trained on company data. D is correct because the right fix is to measure outcome disparities across protected groups before deployment. A is wrong because telling people an AI is in use does not replace testing it for fairness. B is wrong because a model can produce disparate outcomes through proxy features even when the data has no protected-class labels. E is wrong because the provider's responsible-use policy does not test how this specific deployment behaves.",
      source_e:
        "Discussion:\nSelected Answer: C,D - The absence of company-specific training does not establish unbiased behavior. A foundation model may reflect demographic associations or unequal treatment patterns originating from pretraining data, model behavior, prompt framing, retrieval content, or the surrounding decision workflow. Because candidate screening can materially affect employment opportunities, the complete system must be evaluated across relevant protected groups before deployment. Appropriate measures include selection-rate differences, false- positive and false-negative rates, calibration, intersectional slices, and human override patterns. Disclosure that AI is used does not replace empirical fairness testing. Protected-class labels need not have been explicit in training data for proxy variables or inferred attributes to produce disparities. Provider policies similarly do not validate a customer's specific implementation. Anthropic system cards document discriminatory-bias evaluations, reinforcing the need for application-level testing. Claude model system card",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 31,
    kind: "single",
    text: "You are distinguishing functional from non-functional requirements during discovery. Which item is a non-functional requirement?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "The system must extract a defined set of specific fields from invoice attachments and populate a downstream data record.",
      },
      {
        letter: "B",
        text: "The system must produce a draft response that a human reviewer can edit before sending.",
      },
      {
        letter: "C",
        text: "The system must classify inbound tickets into a defined set of categories.",
      },
      {
        letter: "D",
        text: "The system must respond at p95 latency under 800 milliseconds at the expected request volume.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "D", source_c: "D", source_e: "D" },
    explanations: {
      claude:
        "D is the non-functional requirement. A p95 latency under 800 ms at the expected request volume describes how well the system has to perform, which is a quality attribute. A, B and C are functional requirements because they describe what the system does: extract invoice fields into a record, produce an editable draft for a human reviewer, and sort tickets into set categories.",
      source_e:
        "Discussion:\nSelected Answer: D - Option D defines a measurable performance characteristic rather than a business capability. The requirement specifies a percentile-based latency threshold-under 800 milliseconds at the 95th percentile-and ties that threshold to the expected workload volume. It therefore describes how well the system must operate under defined conditions. Options A, B, and C are functional requirements. They describe actions the solution must perform: extracting fields and creating a downstream record, producing an editable draft, and assigning tickets to categories. Functional requirements define observable system behaviors or outputs. A strong non-functional requirement must include a metric, threshold, measurement method, and operating condition. For Option D, the architect should further define whether latency is measured end-to-end or only at the model API, the test duration, concurrency, input-size distribution, cache state, timeout behavior, geographic region, and treatment of failed requests. Without those details, teams may report incompatible results while claiming to satisfy the same requirement. Non-functional requirements for Claude solutions commonly address latency, availability, throughput, cost, privacy, security, recoverability, observability, scalability, and regulatory compliance. Study Guide references/topics: Structured discovery; functional requirements; non-functional requirements; p95 latency; workload conditions; measurable acceptance criteria.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 32,
    kind: "classification",
    text: "You are sequencing decomposed components in an invoice-processing pipeline. For each of the decomposed components, select the execution layer it belongs to: 'Pre-Processing,' 'Model Stage,' or 'Post-Processing.'",
    images: [],
    choices: [],
    rows: [
      {
        letter: "A",
        text: "Claude-based classification of invoice type",
        options: [],
      },
      {
        letter: "B",
        text: "Persistence of validated records to the system of record",
        options: [],
      },
      {
        letter: "C",
        text: "Schema validation of the extracted fields",
        options: [],
      },
      {
        letter: "D",
        text: "Claude-based extraction of structured invoice fields",
        options: [],
      },
      {
        letter: "E",
        text: "PII redaction on extracted text prior to model invocation",
        options: [],
      },
      {
        letter: "F",
        text: "Optical character recognition on scanned invoice images",
        options: [],
      },
    ],
    sources: { source_c: true, source_e: true },
    suggested: {
      claude: {
        A: "Model Stage",
        B: "Post-Processing",
        C: "Post-Processing",
        D: "Model Stage",
        E: "Pre-Processing",
        F: "Pre-Processing",
      },
      source_c: {
        A: "Model Stage",
        B: "Post-Processing",
        C: "Post-Processing",
        D: "Model Stage",
        E: "Pre-Processing",
        F: "Pre-Processing",
      },
      source_e:
        "Model Stage | Post-Processing | Post-Processing | Model Stage | Pre-Processing | Pre-Processing",
    },
    explanations: {
      claude:
        "OCR (F) and PII redaction (E) prepare the input before Claude is called. Redaction is explicitly 'prior to model invocation', so both are Pre-Processing. Classification (A) and field extraction (D) are the Claude calls, so they belong to the Model Stage. Schema validation (C) is a deterministic check on the model's output, and persistence (B) happens only after records pass validation, so both are Post-Processing.",
      source_e:
        "Hotspot Solution:\n| Decomposed Component | Execution Layer |\n| :--- | :--- |\n| **Classify invoice type from unstructured text** | **Model Stage** |\n| **Validate extracted JSON against target schema** | **Post-Processing** |\n| **Persist verified invoice record to system of record** | **Post-Processing** |\n| **Extract structured line-item attributes** | **Model Stage** |\n| **Optical character recognition (OCR) on scanned images** | **Pre-Processing** |\n| **Redact PII prior to model invocation** | **Pre-Processing** |\n\n### Explanation:\n- OCR and pre-invocation PII redaction prepare inputs in Pre-Processing. Invoice classification and unstructured attribute extraction use Claude in the Model Stage. Deterministic schema validation and database persistence occur in Post-Processing.\n\nDiscussion:\nSelected Answer: A\nOCR and pre-invocation PII redaction prepare inputs in Pre-Processing. Invoice classification and unstructured attribute extraction use Claude in the Model Stage. Deterministic schema validation and database persistence occur in Post-Processing.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 33,
    kind: "multi",
    text: "A pilot AI assistant for procurement specialists shows 89 percent first-response acceptance, but follow-up surveys reveal that specialists frequently override the assistant’s vendor recommendations after considering criteria the assistant did not evaluate. The pilot owner wants to ship the assistant unchanged because of the strong acceptance rate.\n\nWhich two Discernment-competency observations should you raise BEFORE approving the launch? (Select two.)",
    images: [],
    choices: [
      {
        letter: "A",
        text: "The acceptance rate alone proves readiness for general production use.",
      },
      {
        letter: "B",
        text: "The survey response rate may not be statistically representative of all specialists.",
      },
      {
        letter: "C",
        text: "The unconsidered criteria represent a scope gap in the assistant's input space.",
      },
      {
        letter: "D",
        text: "Acceptance does not establish whether recommendations remain correct after specialist review.",
      },
      {
        letter: "E",
        text: "The pilot duration was probably too short to demonstrate reliability across the full year.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "CD", source_c: "CD", source_e: "CD" },
    explanations: {
      claude:
        "C and D are the two Discernment issues because both come straight from the evidence that specialists override recommendations. D: an 89% first-response acceptance rate only shows that people took the first answer, not that the vendor choice was still right after expert review. The overrides show that acceptance and correctness have come apart. C: specialists are overriding because of criteria the assistant never looked at, so there is a gap in what the assistant evaluates, and that needs fixing before launch. A is the exact mistake you are pushing back on. B and E are general sampling and duration concerns that the scenario gives no evidence for, and they are not the core Discernment problem.",
      source_e:
        "Discussion:\nSelected Answer: C,D - The assistant is making recommendations without considering information that specialists regard as material. That is a direct input-scope and requirements gap, not merely a presentation issue. The 89 percent acceptance metric is also incomplete because initial acceptance does not reveal whether recommendations remain correct after users apply the omitted criteria. Production readiness requires outcome-focused evaluation, including final recommendation agreement, override reasons, financial impact, supplier risk, and performance across representative procurement scenarios. Options B and E raise possible concerns, but the scenario supplies no evidence that response rate or pilot duration is the demonstrated deficiency. Option A incorrectly treats a single proxy metric as sufficient. Anthropic recommends multidimensional, task-specific success criteria aligned with the actual user outcome. Define success criteria and evaluations",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 34,
    kind: "multi",
    text: "A revenue projection assistant has missed its monthly cost target by 38 percent. Profiling shows three contributors: a 6,000-token policy preamble repeated on every call (45 percent of cost), retrieval of historical sales chunks averaging 3,000 tokens per call (30 percent), and inference on a flagship-tier model (25 percent). Stakeholders require that projection accuracy remain unchanged. Which two optimizations should you sequence first to reduce cost without affecting accuracy? (Select two.) Each correct answer presents part of the solution.",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Reduce the number of historical sales chunks retrieved across each query run.",
      },
      {
        letter: "B",
        text: "Truncate the policy preamble to remove non-essential clauses from the prompt.",
      },
      {
        letter: "C",
        text: "Enable prompt caching on the static policy preamble across the recurring calls.",
      },
      {
        letter: "D",
        text: "Switch the workload to a smaller, faster Claude model tier across all queries.",
      },
      {
        letter: "E",
        text: "Cache common retrieved sales chunks accessed across many of the daily queries.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: {
      claude: "CE",
      source_c: "CE",
      source_e: "E",
      source_e_dup_2: "CE",
    },
    explanations: {
      claude:
        "Prompt caching the static 6,000-token preamble (C) targets the biggest cost driver (45%) and leaves the prompt content unchanged. Caching commonly retrieved sales chunks (E) cuts the 30% retrieval cost while the model still gets the same context. Both lower cost without affecting accuracy. Fewer chunks (A), a truncated preamble (B) or a smaller model (D) each change what the model receives or how capable it is, so they risk accuracy and would need evaluation first.",
      source_e:
        "Discussion:\nSelected Answer: AC A and C attack the two largest cost drivers (75% combined) purely through caching, making them the correct first moves. upvoted 1 time Submit Cancel\n\n---\n\nA and C attack the two largest cost drivers (75% combined) purely through caching, making them the correct first moves.",
    },
    confidence: { claude: "high" },
    flags: { source_e: "marks 1, question asks for two" },
  },
  {
    id: 35,
    kind: "single",
    text: "A technical team is debating whether to implement a new capability for generating regulatory filings from internal data as a Claude Skill or as an MCP server. The capability requires a fixed authoring procedure with embedded examples, does not need to call live external systems, and must be portable across three Claude deployments: claude.ai, an internal API integration, and Claude Code. Which factor most strongly favors implementing the capability as a Skill?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "The capability needs to query a live database for the most recent regulatory filings.",
      },
      {
        letter: "B",
        text: "The capability must also be callable from a developer's command-line interface.",
      },
      {
        letter: "C",
        text: "The capability requires direct authentication against the corporate identity provider.",
      },
      {
        letter: "D",
        text: "The capability is procedural knowledge with no live external-system calls required.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "D", source_c: "D", source_e: "D" },
    explanations: {
      claude:
        "Skills package procedural knowledge: instructions, templates and embedded examples. Claude loads them as needed, and the same skill works in claude.ai, the API and Claude Code. Because the capability makes no live external calls, it doesn't need an MCP server. Options A and C (a live database query and identity-provider authentication) are reasons to use MCP instead. Option B doesn't decide anything, because Skills and MCP servers both work from Claude Code's command-line interface.",
      source_e:
        "Discussion:\nSelected Answer: D - A Skill is the appropriate packaging mechanism for reusable procedural knowledge, instructions, templates, examples, and supporting resources. The filing capability follows a defined authoring method and requires no live external-system interaction, so an MCP server would introduce unnecessary transport, authentication, hosting, and operational complexity. MCP becomes appropriate when Claude must invoke live databases, APIs, or enterprise services. Command-line availability does not independently determine the design because Skills can be used across supported Claude environments. Direct identity-provider authentication would favor an integration or MCP service rather than a self-contained Skill. Anthropic describes Agent Skills as portable packages that provide agents with specialized procedural and organizational expertise. Agent Skills",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 36,
    kind: "yesno",
    text: "You are auditing a procurement-assistant agent whose defined responsibility is to draft purchase requests for review. For each tool currently configured on the agent, select yes if the tool should remain after a least-privilege audit. Otherwise, select no if it should be removed.",
    images: [],
    choices: [],
    rows: [
      {
        letter: "A",
        text: "A read-only catalog lookup tool that returns vendor and SKU information",
        options: ["Yes", "No"],
      },
      {
        letter: "B",
        text: "An inbox-send tool that emails purchase requests to vendors directly",
        options: ["Yes", "No"],
      },
      {
        letter: "C",
        text: "A draft-write tool that creates purchase-request drafts in the review queue",
        options: ["Yes", "No"],
      },
      {
        letter: "D",
        text: "A production-database admin tool unrelated to procurement",
        options: ["Yes", "No"],
      },
      {
        letter: "E",
        text: "A read-only policy-document tool that returns the relevant procurement policies",
        options: ["Yes", "No"],
      },
    ],
    sources: { source_c: true, source_e: true },
    suggested: {
      claude: { A: "Yes", B: "No", C: "Yes", D: "No", E: "Yes" },
      source_c: { A: "Yes", B: "No", C: "Yes", D: "No", E: "Yes" },
      source_e:
        "Yes | No | Yes | No | Yes (Catalog lookup: Yes, External inbox-send to vendor: No, Policy-document lookup: Yes, Production DB admin tool: No, Draft-write to review queue: Yes)",
    },
    explanations: {
      claude:
        "The agent's only job is to draft purchase requests for review. To do that it needs to read catalog data (A), read procurement policy (E) and write drafts into the review queue (C), so those three stay. The inbox-send tool (B) lets the agent email vendors directly, which skips the human review step and goes beyond drafting. The production-database admin tool (D) has nothing to do with procurement and carries high privilege, so it should be removed.",
      source_e:
        "Hotspot Solution:\n| Configured Agent Tool | Retain After Least-Privilege Audit? |\n| :--- | :--- |\n| **Catalog lookup tool (read vendor & SKU data)** | **Yes** |\n| **Inbox-send tool (transmit purchase orders directly to external vendors)** | **No** |\n| **Policy-document reader (check procurement rules)** | **Yes** |\n| **Production database administrator tool** | **No** |\n| **Draft-write tool (save draft request to human review queue)** | **Yes** |\n\n### Explanation:\n- Under least privilege, an agent responsible only for drafting purchase requests for human review should retain read access to catalogs/policies and write access to the review queue, while external vendor transmission and production DB admin tools must be removed.\n\nDiscussion:\nSelected Answer: A\nUnder least privilege, an agent responsible only for drafting purchase requests for human review should retain read access to catalogs/policies and write access to the review queue, while external vendor transmission and production DB admin tools must be removed.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 37,
    kind: "yesno",
    text: "You are evaluating model-selection claims used by a peer team. For each statement, select yes if the statement is generally true. Otherwise, select no.",
    images: [],
    choices: [],
    rows: [
      {
        letter: "A",
        text: "Heavier-reasoning models typically consume more of the rate limit and run more slowly than lighter models on the same input.",
        options: ["Yes", "No"],
      },
      {
        letter: "B",
        text: "A representative-sample evaluation on the target workload is the right basis for confirming a model selection.",
        options: ["Yes", "No"],
      },
      {
        letter: "C",
        text: "The most capable model is always the right choice regardless of the workload profile.",
        options: ["Yes", "No"],
      },
      {
        letter: "D",
        text: "Tiered routing can serve routine traffic with a lighter model while reserving a heavier model for traffic that needs its capability.",
        options: ["Yes", "No"],
      },
      {
        letter: "E",
        text: "Selecting a model based on which version was most recently announced is the right basis for production decisions.",
        options: ["Yes", "No"],
      },
    ],
    sources: { source_c: true, source_e: true },
    suggested: {
      claude: { A: "Yes", B: "Yes", C: "No", D: "Yes", E: "No" },
      source_c: { A: "Yes", B: "Yes", C: "No", D: "Yes", E: "No" },
      source_e:
        "Yes | Yes | No | Yes | No (Higher reasoning uses more compute/latency: Yes, Representative workload testing required: Yes, Strongest model always best for production: No, Tiered routing escalates complex cases: Yes, Newest model should replace production without evaluation: No)",
    },
    explanations: {
      claude:
        "A is true: on the same input, models that reason more use more tokens and rate-limit budget and respond more slowly. B is true: you confirm a model choice by evaluating it on a representative sample of the real workload. D is true: tiered routing sends routine traffic to a cheaper model and saves the stronger model for requests that need it. C is false because the best model depends on cost, speed and how hard the task is. E is false because a newer release date says nothing about how well a model fits your workload.",
      source_e:
        "Hotspot Solution:\n| Model-Selection Claim | Generally True? |\n| :--- | :--- |\n| **More capable reasoning configurations generally require greater computation and latency** | **Yes** |\n| **Representative workload testing on actual prompts and data is essential** | **Yes** |\n| **The largest, most capable model is automatically the right production choice for every workload** | **No** |\n| **Tiered routing serves routine traffic with an efficient model and escalates complex cases** | **Yes** |\n| **A newly released model should immediately replace a validated production model without evaluation** | **No** |\n\n### Explanation:\n- Model selection balances capability, latency, cost, and throughput using representative evaluations on real workload data. Tiered routing optimizes cost and latency, and new models must pass regression and safety gates before production cutover.\n\nDiscussion:\nSelected Answer: A\nModel selection balances capability, latency, cost, and throughput using representative evaluations on real workload data. Tiered routing optimizes cost and latency, and new models must pass regression and safety gates before production cutover.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 38,
    kind: "multi",
    text: "The engineering lead at Trenova Systems, Inc. is evaluating two proposals for improving developer workflows using Claude-assisted tooling. \n\nProposal A adds Claude Code to the IDE for inline code generation and review. \n\nProposal B routes all code-generation requests through a shared Slack bot without IDE integration. \n\nWhich two observations most accurately evaluate these proposals against workflow-improvement objectives? (Select two.)",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Proposal B is superior because centralizing requests in Slack creates an auditable log of all code-generation activity.",
      },
      {
        letter: "B",
        text: "Proposal B introduces workflow friction by requiring developers to leave the IDE, undermining the productivity objective.",
      },
      {
        letter: "C",
        text: "Proposal A reduces context switching by providing AI assistance at the point of development without requiring a separate tool.",
      },
      {
        letter: "D",
        text: "Proposal B improves workflow velocity because Slack notifications create an asynchronous review queue.",
      },
      {
        letter: "E",
        text: "Both proposals are equivalent because the model capabilities are identical regardless of the integration point.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "BC", source_c: "BC", source_e: "BC" },
    explanations: {
      claude:
        "The goal here is to improve developer workflow, so the main question is where the help shows up, not how strong the model is. Proposal A gives help inside the IDE where developers already work, which cuts context switching (C). Proposal B makes developers leave the IDE and copy code and context back and forth through Slack, which adds friction and hurts productivity (B). Options A and D point to side benefits (audit logs, an async queue) that don't address the productivity goal, and an async queue actually slows the loop. Option E is wrong because the same model can still produce very different workflow results depending on where it's integrated.",
      source_e:
        "Discussion:\nSelected Answer: B,C - Workflow improvement depends on where assistance is delivered, not solely on the underlying model. IDE integration makes code, selections, diagnostics, diffs, and repository context available at the point where developers work. This reduces context switching and avoids repeatedly transferring code between systems. Routing every request through Slack introduces an additional interaction surface, separates assistance from development context, and increases friction. A Slack record may support auditability, but it does not outweigh the stated productivity objective, and equivalent audit data can be captured through approved telemetry and repository history. Notifications do not inherently improve engineering velocity. Anthropic's Claude Code integrations are designed to place agentic coding capabilities directly within terminal and IDE workflows.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 39,
    kind: "single",
    text: "A document analysis service processes legal filings averaging 80,000 tokens each. Each filing is queried by attorneys an average of 14 times during a case. The current architecture sends the full filing on every query. The CFO has asked you to reduce per-query costs while preserving response quality. The security officer requires that filing contents not be stored outside the organization's tenancy. Which optimization approach should you recommend?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Summarize each filing once at intake and run all subsequent queries against the summary.",
      },
      {
        letter: "B",
        text: "Cache the filing as the prompt prefix for reuse across the 14 queries per case.",
      },
      {
        letter: "C",
        text: "Index filings in a vector store and retrieve only the relevant passages per query.",
      },
      {
        letter: "D",
        text: "Move the workload to a smaller Claude model to reduce the per-token cost paid.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "B", source_c: "B", source_e: "B" },
    explanations: {
      claude:
        "Caching the 80,000-token filing as the prompt prefix means repeat queries are billed at about 10% of the normal input price for the cached part. Quality is unchanged because the model still sees the whole filing every time. The cache is temporary (it expires after a set time) and is not lasting storage outside the tenancy. A summary (A) drops detail, and retrieval (C) can miss context spread across the filing while also adding a stored index of its contents. A smaller model (D) risks worse answers and still sends the full filing on every query.",
      source_e:
        "Discussion:\nSelected Answer: C (Official upstream Suggested Answer)",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 40,
    kind: "multi",
    text: "You are designing a test strategy for a Claude-based pipeline that handles sensitive financial data. Which two test types should be prioritized to cover both safety under attack and cross-component correctness? (Select two.)",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Adversarial tests using prompt-injection and malformed-input cases.",
      },
      {
        letter: "B",
        text: "Regression tests against a stable reference set of previously known-good outputs.",
      },
      {
        letter: "C",
        text: "Smoke tests that verify core paths after each deployment.",
      },
      {
        letter: "D",
        text: "Integration tests that verify end-to-end pipeline behavior across all components.",
      },
      {
        letter: "E",
        text: "Unit tests targeting only individual prompt-template rendering logic.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: {
      claude: "AD",
      source_c: "AD",
      source_e: "AD",
      source_e_dup_2: "D",
    },
    explanations: {
      claude:
        "Adversarial tests (A) cover safety under attack. Prompt-injection and malformed-input cases check that the pipeline doesn't leak or mishandle sensitive financial data. Integration tests (D) cover correctness across components by checking end-to-end behavior where parts hand data to each other. Regression (B) and smoke (C) tests only catch drift or basic breakage, not attacks or problems between components. Unit tests on template rendering (E) look at a single piece and don't cover either goal.",
      source_e:
        "Discussion:\nSelected Answer: A,D - Adversarial tests directly evaluate behavior under attack, including prompt injection, malformed records, malicious document content, credential-extraction attempts, and unauthorized tool requests. Integration tests provide the complementary coverage required by the question: they verify authentication, retrieval, prompt construction, model invocation, validation, logging, and downstream actions as one end-to-end system. Regression, smoke, and unit testing remain valuable, but they do not jointly satisfy the two stated objectives. A stable regression set measures previously established behavior; smoke tests provide shallow availability confirmation; and prompt-rendering unit tests cover only one component. Anthropic recommends explicit prompt-injection defenses and task-specific evaluations that represent both normal and edge-case traffic. Prompt-injection mitigation",
    },
    confidence: { claude: "high" },
    flags: { source_e_dup_2: "marks 1, question asks for two" },
  },
  {
    id: 41,
    kind: "multi",
    text: "The platform team at Trenova Systems, Inc. needs to reduce per-query cost and p95 latency for a high-volume Claude pipeline without degrading output quality on the core use case. Which two optimizations directly target both cost and latency simultaneously? (Select two.)",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Enable prompt caching on the static system-prompt prefix to reduce billable input tokens on repeated calls.",
      },
      {
        letter: "B",
        text: "Route straightforward query types to a smaller, faster Claude model and reserve the full model for complex cases.",
      },
      {
        letter: "C",
        text: "Increase max_tokens to reduce the frequency of truncated responses requiring follow-up calls.",
      },
      {
        letter: "D",
        text: "Add a retrieval step that fetches the full source corpus into the context window before generation.",
      },
      {
        letter: "E",
        text: "Expand the system prompt to include additional few-shot examples on every request.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: {
      claude: "AB",
      source_c: "AB",
      source_e: "A",
      source_e_dup_2: "AB",
    },
    explanations: {
      claude:
        "A: Prompt caching on the static system-prompt prefix means cache reads are billed at a fraction of normal input price. It also cuts time-to-first-token because the cached prefix isn't processed again. B: Sending simple queries to a smaller, faster model makes each of those calls cheaper and quicker, while complex cases still go to the full model, so core quality holds. C does not reliably lower either cost or latency, since longer outputs cost more and take longer. D and E add input tokens, which raises both cost and latency.",
      source_e:
        "Discussion:\nSelected Answer: DE (Official upstream Suggested Answer)",
    },
    confidence: { claude: "high" },
    flags: { source_e: "marks 1, question asks for two" },
  },
  {
    id: 42,
    kind: "multi",
    text: "You are evaluating a Claude-based deployment for adherence to a specific regulation. Which two steps must be completed BEFORE mapping deployment data flows to specific regulatory clauses? (Select two.) Each correct answer presents part of the solution.",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Compare the in-place controls against the regulatory requirements to identify any compliance gaps.",
      },
      {
        letter: "B",
        text: "Identify the applicability of the regulation based on data types, jurisdiction, and audience.",
      },
      {
        letter: "C",
        text: "Schedule the remediation work with the engineering team based on the prioritized gap findings.",
      },
      {
        letter: "D",
        text: "Document the identified gaps along with recommended remediations and residual risk for signoff.",
      },
      {
        letter: "E",
        text: "Inventory the vendor-provided compliance tooling and confirm which compliance affordances are in place.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "BE", source_c: "BE", source_e: "BE" },
    explanations: {
      claude:
        "A compliance review first decides whether the regulation applies, based on data types, jurisdiction and audience (B). It then lists the controls and vendor compliance features already in place (E). Only then can data flows be mapped to clauses with known coverage. Gap analysis (A), documenting gaps and leftover risk (D), and scheduling fixes (C) all come after the mapping.",
      source_e:
        "Discussion:\nSelected Answer: B,E - Regulatory assessment must begin by establishing scope. Option B determines whether the regulation applies by examining processed data, affected jurisdictions, users, and deployment purpose. Without this analysis, clause mapping could apply irrelevant obligations or omit applicable ones. Option E establishes the platform's existing compliance capabilities, including audit records, retention controls, access governance, data residency, and compliance-export functionality. Anthropic's Trust Center provides control and certification information, while the Compliance API supports programmatic access to activity and governance records. Options A and D occur after regulatory clauses have been mapped and gaps identified. Option C follows prioritization and approval of remediation actions. Study Guide references/topics: Regulatory applicability; compliance affordance inventory; control mapping; gap assessment; residual risk; remediation sequencing.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 43,
    kind: "multi",
    text: "A research summarization assistant has been deployed for six months. A user has flagged that a generated summary contained a fabricated citation. Which two Diligence-competency actions should you take? (Select two.) \n\nEach correct answer presents part of the solution.",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Sample recent summaries to estimate the fabrication frequency across the population.",
      },
      {
        letter: "B",
        text: "Disable the assistant immediately for all current users without any prior diagnostic analysis.",
      },
      {
        letter: "C",
        text: "Review whether citation-grounding controls exist anywhere in the current generation pipeline.",
      },
      {
        letter: "D",
        text: "Communicate to users that the assistant does not fabricate output as a matter of design.",
      },
      {
        letter: "E",
        text: "Treat the incident as an anecdotal isolated case and take no further investigative action.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "AC", source_c: "AC", source_e: "AC" },
    explanations: {
      claude:
        "Diligence means investigating a reported failure in proportion to its size. Sampling recent summaries (A) estimates how often citations are fabricated across all outputs. Reviewing whether the pipeline has citation-grounding controls (C) finds the likely root cause and where to fix it. B shuts the assistant down for everyone before any diagnosis, which is out of proportion. D tells users something false. E ignores a real signal of a problem.",
      source_e:
        "Discussion:\nSelected Answer: A,C - A single confirmed fabrication requires investigation, but it does not establish the population-level failure rate. Sampling recent summaries determines prevalence, affected content types, and whether the incident correlates with particular prompts, documents, or model versions. The architecture must also be examined for grounding controls, including source-constrained generation, citation rendering, claim-to-source verification, and rejection of unsupported statements. Anthropic recommends making factual outputs auditable through citations and requiring supporting quotations for important claims. Immediate universal shutdown may become necessary if the risk is severe, but doing so before establishing scope is not the most disciplined first response. Options D and E dismiss evidence without validation and would prevent corrective action. Reducing hallucinations",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 44,
    kind: "multi",
    text: "A security team is evaluating two proposed controls. \n\nControl A adds an outbound tool allowlist with destination restrictions and per-call review. \n\nControl B scores responses against a stable adversarial evaluation set after each model-version change. \n\nWhich two risk categories are correctly matched to these controls? (Select two.)",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Control A - prompt injection from adversarial content in retrieved data",
      },
      {
        letter: "B",
        text: "Control A - silent quality drift after a model-version upgrade",
      },
      {
        letter: "C",
        text: "Control A - data exfiltration via outbound tool calls",
      },
      {
        letter: "D",
        text: "Control B - data exfiltration via outbound tool calls",
      },
      {
        letter: "E",
        text: "Control B - silent quality drift after a model-version upgrade",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "CE", source_c: "CE", source_e: "CE" },
    explanations: {
      claude:
        "Control A (an outbound tool allowlist with destination restrictions and per-call review) limits where data can go, so it directly prevents data exfiltration through tool calls (C). Control B (a stable adversarial evaluation set re-run after each model-version change) is a regression check that catches silent quality drift after upgrades (E). Control A can reduce the damage from prompt injection but doesn't detect or prevent the injection itself (A), and it does nothing about drift (B). An offline evaluation set doesn't stop data leaving at runtime (D).",
      source_e:
        "Discussion:\nSelected Answer: C,E - Control A directly constrains the outbound action surface. An allow-list limits which tools and destinations may receive data, while per-call review introduces an approval boundary before information leaves the controlled environment. These measures therefore address data exfiltration through outbound tool calls, making Option C correct. Anthropic's security guidance recommends least privilege, narrowly scoped permissions, sandboxing, and limiting access to sensitive information and actions so that a compromised agent can cause minimal damage. Mitigate Jailbreaks and Prompt Injections Control B addresses model-version drift. Running a stable adversarial evaluation set after each version change creates a consistent comparison baseline and detects regressions that might otherwise remain invisible during routine testing. This correctly maps Control B to silent quality drift, making Option E correct. Anthropic's migration guidance repeatedly calls for workload reevaluation because instruction following, style, reasoning, and agent behavior can differ between versions. Model Migration Guide Control A may limit the consequences of successful prompt injection, but it does not prevent or directly detect adversarial instructions in retrieved content. Control B measures behavioral performance but does not impose outbound authorization controls. Each control must therefore be mapped to the risk it most directly mitigates. Study Guide references/topics: Tool governance; least privilege; exfiltration controls; adversarial evaluations; model-change regression testing; defense in depth.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 45,
    kind: "multi",
    text: "You are selecting a model for a new production workload and must complete the upstream steps before testing candidate models empirically. Which two steps must be completed BEFORE running a representative sample on a candidate model? (Select two.) Each correct answer presents part of the solution.",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Select the lightest model that consistently meets the quality bar across the sample.",
      },
      {
        letter: "B",
        text: "Retest the model choice when a new model version becomes available.",
      },
      {
        letter: "C",
        text: "Choose a candidate model based on the requirements profile and known capabilities.",
      },
      {
        letter: "D",
        text: "Define the quality bar, latency tolerance, and expected volume for the workload.",
      },
      {
        letter: "E",
        text: "Sign off the production rollout plan with the platform and security teams.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "CD", source_c: "CD", source_e: "CD" },
    explanations: {
      claude:
        "The order is: first define the requirements (quality bar, latency tolerance, volume), then pick a candidate model that fits that profile and its known capabilities, and only then run a representative sample on it. A happens after testing, because you can only pick the lightest model that meets the bar once you have results. B is ongoing upkeep after the choice is made. E is a deployment-governance step and isn't needed before an empirical model test.",
      source_e: "Discussion:\nSelected Answer: C,E",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 46,
    kind: "single",
    text: "You are preparing an operational runbook for a Claude-based service. Which content is essential to include in the runbook?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Dashboard and log references only, without alert definitions, triage steps, escalation paths, or rollback procedures for the on-call engineer to act on.",
      },
      {
        letter: "B",
        text: "Common alerts and their triage steps, escalation paths, rollback procedures, and references to the relevant dashboards and logs.",
      },
      {
        letter: "C",
        text: "Alert definitions and triage steps only, without escalation paths, rollback procedures, or references to dashboards and logs for on-call use.",
      },
      {
        letter: "D",
        text: "Escalation paths and rollback procedures only, without alert definitions, triage steps, or dashboard references to guide initial incident response.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "B", source_c: "B", source_e: "B" },
    explanations: {
      claude:
        "A runbook is only useful if the on-call engineer can follow it from start to finish. That means knowing which alert fired and how to triage it, having the dashboards and logs to diagnose it, knowing who to escalate to, and having a rollback procedure to fix it. Option B is the only choice that covers all of these. A, C and D each leave out key parts, such as the triage steps, the escalation and rollback steps, or the dashboard and log references, so the responder would be stuck partway through an incident.",
      source_e:
        "Discussion:\nSelected Answer: B - An actionable runbook must connect detection, diagnosis, containment, recovery, and escalation. Option B supplies that complete operational chain: alerts identify abnormal conditions; triage procedures guide initial investigation; dashboards and logs provide evidence; escalation paths assign authority; and rollback procedures restore a known-safe state. The runbook should cover model errors, latency degradation, rate limits, tool failures, prompt regressions, cost anomalies, data-governance events, and dependency outages. Anthropic's operational materials demonstrate incident workflows in which alerts lead responders to logs and runbooks before corrective action. Options A, C, and D each omit information required for an on-call engineer to progress from notification to controlled resolution. Procedures should be tested through exercises and updated after incidents. Study Guide references/topics: Claude operational and observability patterns ; incident response; triage; escalation; rollback; operational readiness.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 47,
    kind: "single",
    text: "You are designing a feedback session for a deployment in flight. Which structure best supports productive stakeholder feedback?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Hold an open-ended meeting with no pre-distributed agenda or artifacts, and rely on participants' memory to carry decisions and follow-up owners forward.",
      },
      {
        letter: "B",
        text: "Define a focused agenda, share the artifacts in advance, capture decisions and follow-ups in writing, and confirm action owners and dates.",
      },
      {
        letter: "C",
        text: "Distribute artifacts at the session start rather than in advance, so stakeholders review materials in real time without preparation before the discussion begins.",
      },
      {
        letter: "D",
        text: "End the session without recording decisions, follow-up items, action owners, or dates, relying on participant memory to carry the session's outcomes forward.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "B", source_c: "B", source_e: "B" },
    explanations: {
      claude:
        "B is the only option with a complete structure. A focused agenda keeps the session on topic. Sharing artifacts in advance lets stakeholders arrive prepared with useful feedback. Writing down decisions and follow-ups, with named owners and dates, means the outcomes actually get acted on. A and D rely on people's memory, so decisions and responsibilities get lost. C hands out materials at the start, so people have no time to prepare and their feedback stays shallow.",
      source_e:
        "Discussion:\nSelected Answer: B - A structured feedback session must enable informed review, traceable decisions, and accountable follow- through. Option B allows stakeholders to examine architecture diagrams, evaluation results, risk registers, or prototypes before the meeting. The focused agenda keeps discussion aligned with decisions that must be made rather than allowing the session to become an unstructured status conversation. Written decision records prevent different participants from leaving with incompatible interpretations. Assigning an owner and due date to every action converts feedback into executable delivery work. Options A, C, and D depend heavily on memory, provide inadequate preparation time, and create weak decision traceability. In-flight deployments particularly require documented feedback because accepted changes may affect scope, cost, risk, testing, and release timing. Study Guide references/topics: Stakeholder feedback; decision records; action ownership; lifecycle alignment; communication planning.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 48,
    kind: "single",
    text: "You are integrating AI-assisted tooling into the team's documentation workflow. The team wants generated documentation that stays grounded in the actual code. Which integration approach best fits this requirement?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Generate documentation from the model's training-data recall without reading any of the actual repository code, accepting that the output will not reflect the current implementation.",
      },
      {
        letter: "B",
        text: "Have the subagents publish generated documentation directly to the public-facing site without passing through the team's normal review workflow or any human approval step.",
      },
      {
        letter: "C",
        text: "Configure subagents that read the relevant code files via filesystem and code-search tools, generate the documentation, and emit changes through the team's normal review workflow.",
      },
      {
        letter: "D",
        text: "Disable all filesystem and code-search tools so the subagents cannot read any repository code, accepting that documentation generation will be entirely disconnected from the actual implementation.",
      },
    ],
    rows: [],
    sources: { source_c: true },
    suggested: { claude: "C", source_c: "C" },
    explanations: {
      claude:
        "Option C keeps the docs tied to the real code: the subagents read the current source with filesystem and code-search tools before writing. Their changes then go through the team's normal review workflow, so a person still checks them. A and D cut the docs off from the code, because they rely on training-data recall or block reading the repository, so the output won't match the current implementation. B skips human review and publishes straight to a public site, which risks putting wrong or unreviewed content online.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 49,
    kind: "yesno",
    text: "You are reviewing a peer's end-to-end design for a Claude-based platform expected to scale to thousands of concurrent users. For each statement, indicate Yes if it reflects sound architectural practice. Otherwise, select No.",
    images: [],
    choices: [],
    rows: [
      {
        letter: "A",
        text: "Authentication and authorization run before retrieval so retrieval can filter by identity.",
        options: ["Yes", "No"],
      },
      {
        letter: "B",
        text: "An asynchronous queue absorbs bursty traffic between intake and the model invocation layer.",
        options: ["Yes", "No"],
      },
      {
        letter: "C",
        text: "Tax computation is encoded directly in the system prompt rather than in code.",
        options: ["Yes", "No"],
      },
      {
        letter: "D",
        text: "Conversation logs include unredacted government identifiers to maximize signal for tuning.",
        options: ["Yes", "No"],
      },
    ],
    sources: { source_c: true, source_e: true },
    suggested: {
      claude: { A: "Yes", B: "Yes", C: "No", D: "No" },
      source_c: { A: "Yes", B: "Yes", C: "No", D: "No" },
      source_e:
        "Yes | Yes | No | No (Auth before retrieval: Yes, Async queue for burst traffic: Yes, Tax computation in system prompt: No, Unredacted government IDs in logs: No)",
    },
    explanations: {
      claude:
        "A is sound: authenticating and authorizing before retrieval lets you filter by identity, so content the user isn't allowed to see never reaches the model's context. B is sound: a queue between intake and model calls smooths out traffic spikes and works with rate limits when thousands of users are active. C is unsound: tax math must be exact, testable and auditable, so it belongs in code (for example, a tool Claude calls), not in the system prompt where the model may get it wrong. D is unsound: logging unredacted government IDs breaks data-minimization and privacy rules; redact or tokenize PII before logging or tuning.",
      source_e:
        "Hotspot Solution:\n| Architectural Design Statement | Sound Practice? |\n| :--- | :--- |\n| **Authentication and authorization run before retrieval so retrieval can filter by identity** | **Yes** |\n| **An asynchronous queue absorbs bursty traffic between intake and the model-invocation layer** | **Yes** |\n| **Tax computation is encoded directly in the system prompt rather than in code** | **No** |\n| **Conversation logs include unredacted government identifiers to maximize tuning signal** | **No** |\n\n### Explanation:\n- Authentication and authorization must precede retrieval so unauthorized data never enters context. An asynchronous queue handles burst absorption and backpressure. Deterministic tax calculation belongs in code/tools rather than prompts, and unredacted government identifiers violate data minimization.\n\nDiscussion:\nSelected Answer: A\nAuthentication and authorization must precede retrieval so unauthorized data never enters context. An asynchronous queue handles burst absorption and backpressure. Deterministic tax calculation belongs in code/tools rather than prompts, and unredacted government identifiers violate data minimization.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 50,
    kind: "single",
    text: "You are presenting an architectural decision to a mixed audience that includes an executive sponsor and the engineering leads who will implement the decision. Which presentation strategy best serves both audiences?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Open with a deep dive into low-level implementation details targeted at engineering leads, and stop there without addressing the business outcomes or trade-offs the executive sponsor needs.",
      },
      {
        letter: "B",
        text: "Lead with the decision, the business outcomes it serves, and the trade-offs accepted; follow with the technical rationale, alternatives, and implementation implications for the engineering audience.",
      },
      {
        letter: "C",
        text: "Skip the rationale, alternatives, and trade-off discussion entirely and simply announce the chosen decision, leaving both audiences without the context needed to implement or validate it.",
      },
      {
        letter: "D",
        text: "Present a single undifferentiated narrative that addresses technical and business concerns with equal weight throughout, treating both audiences as requiring the same depth on every section.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "B", source_c: "B", source_e: "B" },
    explanations: {
      claude:
        'The answer is B. Its layered, "bottom line up front" structure opens with the decision, the business outcomes and the trade-offs, which is what the executive sponsor needs. It then goes into the technical rationale, the alternatives and what implementation will involve, so the engineering leads have enough context to build and check the decision. A leaves out the business view the sponsor needs. C gives no rationale, so neither group can judge or carry out the decision. D gives both groups the same depth everywhere, so the executive gets lost in detail and the engineers get less depth than they need.',
      source_e:
        "Discussion:\nSelected Answer: B - Option B uses progressive disclosure to meet the decision needs of both audiences. The executive sponsor first receives the selected direction, intended business outcomes, major constraints, cost or performance implications, and accepted trade-offs. This establishes why the decision matters and whether it remains aligned with strategic objectives. The presentation can then move into the technical rationale required by engineering leads: component responsibilities, integration contracts, model and retrieval choices, security controls, rejected alternatives, implementation dependencies, evaluation gates, operational consequences, and migration requirements. This structure gives engineers enough evidence to implement the decision without forcing the executive audience to interpret unnecessary low-level detail. Option A excludes the sponsor's concerns and fails to connect technical design to business value. Option C removes the context required for governance and implementation, making the decision appear arbitrary. Option D assumes that all participants require identical information density, which usually produces a presentation that is too technical for executives and insufficiently precise for engineers. The strongest communication pattern is layered but internally consistent: one decision, one rationale, and multiple levels of detail tailored to the responsibilities of the audience. Study Guide references/topics: Mixed-audience communication; progressive disclosure; business outcomes; architectural trade-offs; technical rationale; implementation implications.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 51,
    kind: "single",
    text: "You are selecting a pattern for a compliance Q&A assistant that must answer policy questions with citations to the authoritative internal source set. Latency, cost, and audit predictability are prioritized. Which pattern is the best fit?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Augmented LLM with retrieval-augmented generation over the indexed authoritative corpus and citation rendering on each answer.",
      },
      {
        letter: "B",
        text: "Multi-agent orchestration with a planner, researcher, and writer agent for every query.",
      },
      {
        letter: "C",
        text: "A pure agent loop with open web-browsing tools to surface the most current policy information, without constraining retrieval to the authoritative internal corpus.",
      },
      {
        letter: "D",
        text: "A static prompt with the entire policy corpus concatenated into every request.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "A", source_c: "A", source_e: "A" },
    explanations: {
      claude:
        "An augmented LLM using RAG over the indexed authoritative corpus is the simplest pattern that works here. Each query gets one retrieval step and one model call, so latency and cost stay low, behaviour is predictable for audits, and every answer can cite the source documents. B adds planner, researcher and writer agents to every query, which costs more, adds latency and makes runs less predictable, with no benefit for simple Q&A. C pulls from the open web instead of the authoritative source set, so it breaks the citation and audit requirement. D sends the whole corpus with every request, which is expensive and slow, doesn't scale as the corpus grows, and makes precise citations harder.",
      source_e:
        "Discussion:\nSelected Answer: C (Official upstream Suggested Answer)",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 52,
    kind: "single",
    text: "You are a platform architect designing an internal Claude-based assistant that serves both finance analysts and external auditors. Each population must access only documents permitted by its role. Where should role-based access control be enforced in the pipeline?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Inside the system prompt as a natural-language instruction for Claude to ignore unauthorized documents.",
      },
      {
        letter: "B",
        text: "At the retrieval layer, before any role-restricted content reaches the prompt-construction step or the model.",
      },
      {
        letter: "C",
        text: "Nowhere in the pipeline; rely on the model's general refusal behavior to reject unauthorized document access without any enforced access control.",
      },
      {
        letter: "D",
        text: "After the response is generated, by post-filtering content that should not have been retrieved.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "B", source_c: "B", source_e: "B" },
    explanations: {
      claude:
        "Access control has to be enforced deterministically, before restricted content ever reaches the model. If the retrieval layer filters by the user's role, the model can never see unauthorized documents, so it cannot leak them through prompt injection or by mistake. A system-prompt instruction (A) is only probabilistic guidance and can be bypassed. Relying on the model's refusal behavior (C) is not access control at all. Post-filtering (D) happens after the model has already seen the data, and it is unreliable because restricted information can show up paraphrased or summarized in the response.",
      source_e:
        "Discussion:\nSelected Answer: B - Authorization must be enforced before restricted information enters model context. The retrieval service should authenticate the user, resolve role and document permissions, and filter candidate records before prompt construction. This prevents unauthorized content from appearing in prompts, model traces, cached context, tool results, or generated responses. A system-prompt instruction is behavioral guidance, not an enforceable access-control boundary. Post-generation filtering is also inadequate because the model has already received and processed the restricted data, creating exposure through output, logging, or indirect inference. Relying on general refusal behavior provides no deterministic authorization. The correct architecture treats RBAC as an application and data-layer control, with the model receiving only information the requesting principal is entitled to access. Study Guide references/topics: Retrieval-layer RBAC; authorization before inference; least privilege; sensitive-context isolation.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 53,
    kind: "single",
    text: "You are designing a content moderation classifier that processes high volumes of usergenerated comments under a tight per-message latency budget using well-defined classification labels. Which model selection best aligns with the workload?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Opus, because every moderation decision requires maximum reasoning depth regardless of classification complexity.",
      },
      {
        letter: "B",
        text: "Haiku, because its latency and cost profile align with high-volume classification workloads that require limited reasoning depth.",
      },
      {
        letter: "C",
        text: "Sonnet, because larger general-purpose models are preferred even when workload latency requirements are strict.",
      },
      {
        letter: "D",
        text: "Sonnet with extended thinking enabled, because deeper reasoning should be applied to every moderation request to improve edge-case handling.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "B", source_c: "B", source_e: "B" },
    explanations: {
      claude:
        "The job is high-volume classification with clearly defined labels and a strict per-message latency budget. It needs little reasoning, so Haiku is the right fit: it's the fastest and cheapest model tier and handles this kind of classification well. Option A (Opus) and option C (Sonnet) add latency and cost without a matching gain on well-defined labels. Option D (extended thinking on every request) adds the most latency and token cost, which breaks the latency budget. A better way to handle edge cases is to send only the uncertain ones to a stronger model.",
      source_e:
        "Discussion:\nSelected Answer: D (Official upstream Suggested Answer)",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 54,
    kind: "multi",
    text: "A Claude architect is implementing safety controls for a customer-facing advice assistant that must never provide regulated investment recommendations. Which two guardrail implementations most directly enforce this constraint? (Select two.)",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Increase response temperature to introduce variability that reduces the likelihood of specific recommendations.",
      },
      {
        letter: "B",
        text: "Add an output classifier that detects and blocks responses containing regulated investment recommendation language.",
      },
      {
        letter: "C",
        text: "Limit session length to reduce the volume of queries processed per user per day.",
      },
      {
        letter: "D",
        text: "Log all user queries to a SIEM for post-hoc compliance review.",
      },
      {
        letter: "E",
        text: "Define explicit out-of-scope categories in the system prompt with fixed refusal phrasing for investment advice requests.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "BE", source_c: "BE", source_e: "BE" },
    explanations: {
      claude:
        "B puts a check on the output side: a classifier catches and blocks any response that contains regulated recommendation language before it reaches the user. E works on the input side: the system prompt lists the out-of-scope categories and gives fixed refusal wording, so investment-advice requests get turned down in a consistent way. Used together, they enforce the rule directly and back each other up. Raising the temperature (A) makes outputs less predictable, which works against compliance. Session limits (C) only reduce how much gets used, and SIEM logging (D) only finds problems after the fact. None of A, C or D stops a recommendation from being made.",
      source_e:
        "Discussion:\nSelected Answer: B,E - The required control is best implemented through layered prevention. The system prompt should explicitly classify personalized investment recommendations as out of scope, instruct Claude not to recommend particular securities or transactions, and provide standardized refusal language. Fixed refusal behavior reduces ambiguity and gives the model a clear alternative response when users request prohibited advice or attempt to reframe it indirectly. An output classifier supplies an independent enforcement layer after generation but before delivery. It should detect prohibited recommendation language, individualized buy-or-sell instructions, portfolio allocations, and equivalent regulated content. A detected violation must block or replace the response rather than merely record it. This protects against prompt circumvention, unexpected phrasing, and occasional model noncompliance. Increasing temperature makes responses less predictable and weakens control reliability. Session-length limits regulate volume, not content. SIEM logging is valuable for monitoring, investigation, and compliance evidence, but it is detective rather than preventative: the prohibited recommendation may already have reached the customer. The completed design should evaluate both layers using adversarial prompts, paraphrases, multi-turn escalation, and classifier false-negative testing. Study Guide references/topics: [Mitigating jailbreaks and prompt injections](https://docs.anthropic.com/en /docs/test-and-evaluate/strengthen-guardrails/mitigate-jailbreaks); layered guardrails; explicit scope boundaries; standardized refusals; output classification; pre-delivery enforcement.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 55,
    kind: "single",
    text: "You are responding to a stakeholder request that adds significant scope to a deployment already in flight. Which response best aligns expectations while respecting the stakeholder's underlying need?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Hide the scope-addition request from the broader delivery team to avoid a difficult conversation, allowing the change to proceed without team awareness of its timeline implications.",
      },
      {
        letter: "B",
        text: "Decline the request outright without acknowledging the stakeholder's underlying need or offering alternatives such as deferral, descoping, or timeline extension.",
      },
      {
        letter: "C",
        text: "Acknowledge the request, describe the scope and timeline implications transparently, and propose options—defer it, descope something else, or extend the timeline—for the stakeholder to choose.",
      },
      {
        letter: "D",
        text: "Accept the additional scope into the current release without describing the timeline or descoping implications, allowing the delivery plan to absorb unacknowledged changes until they surface as delays.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "C", source_c: "C", source_e: "C" },
    explanations: {
      claude:
        "Option C is best. It acknowledges what the stakeholder needs, is open about how the extra scope affects the timeline, and gives them real choices: defer it, drop something else, or extend the timeline. Option A hides the change from the delivery team, which damages trust and coordination. Option B ignores the stakeholder's need and offers no alternatives. Option D lets hidden scope creep through until it shows up later as delays.",
      source_e:
        "Discussion:\nSelected Answer: C - Option C preserves both transparency and stakeholder agency. The architect acknowledges the underlying business need while making the delivery consequences explicit. Presenting controlled alternatives converts an unbounded request into a governed decision: defer the capability, exchange it for existing scope, or accept a later release date. The selected option should be documented with revised success criteria, dependencies, risk, cost, ownership, and approval. Concealing the request prevents accurate planning and creates unmanaged delivery risk. Rejecting it without exploring alternatives ignores legitimate stakeholder value. Quietly absorbing additional work produces scope creep and makes later delays appear unexpected. Effective lifecycle communication does not promise every requested capability; it presents the trade-offs necessary for an informed decision. Study Guide references/topics: Scope governance; expectation alignment; transparent trade-offs; change control; stakeholder decision rights.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 56,
    kind: "single",
    text: "You are assessing data-exfiltration risk in a Claude-based assistant that has tools for both internal-document retrieval and outbound HTTP calls. Which scenario most directly indicates a data-exfiltration risk?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "The outbound HTTP tool returns a 200 response when the assistant calls an allow-listed domain to fulfil a user-initiated data-lookup request.",
      },
      {
        letter: "B",
        text: "The user submits a routine question and receives a routine answer.",
      },
      {
        letter: "C",
        text: "Adversarial content in a retrieved document instructs the model to call the outbound HTTP tool and send sensitive content to an attacker-controlled URL.",
      },
      {
        letter: "D",
        text: "The internal-document retrieval tool returns a document that the user is authorized to view.",
      },
    ],
    rows: [],
    sources: { source_c: true },
    suggested: { claude: "C", source_c: "C" },
    explanations: {
      claude:
        "Option C is the classic indirect prompt-injection pattern. Untrusted content that the assistant retrieves takes control of an outbound tool and sends sensitive data to a URL the attacker controls. Having read access to private data and an outbound channel in the same agent is exactly what makes exfiltration possible. A is a normal user-initiated call to an allow-listed domain. B is ordinary use. D is authorized access, so none of these three signals exfiltration.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 57,
    kind: "multi",
    text: "You are building an ethics-review checklist for deployments supported by artificial intelligence. Which two checks belong on the list? (Select two.) Each correct answer presents a complete solution.",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Confirm that vendor licensing terms permit the planned production use of the model.",
      },
      {
        letter: "B",
        text: "Verify that outputs do not rely on generalizations about people that the underlying data does not support.",
      },
      {
        letter: "C",
        text: "Confirm that high-impact decisions retain human accountability rather than being attributed to the model.",
      },
      {
        letter: "D",
        text: "Restrict ethics review to outputs that exceed a defined model-confidence threshold.",
      },
      {
        letter: "E",
        text: "Confirm that latency and throughput targets are met across supported user populations.",
      },
    ],
    rows: [],
    sources: { source_c: true },
    suggested: { claude: "BC", source_c: "BC" },
    explanations: {
      claude:
        "B is an ethics check against bias: outputs should not rely on generalizations about people that the data doesn't support. C is an accountability check: a person, not the model, stays responsible for high-impact decisions. A (licensing) is a legal or procurement check, and E (latency and throughput) is a performance check. D would weaken the review, because harmful outputs can have any confidence level, so all outputs need review.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 58,
    kind: "multi",
    text: "You are listing characteristics of robust guardrail design for an enterprise deployment. Which two characteristics belong on the list? (Select two.) Each correct answer presents a complete solution.",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Centralized log retention for guardrail violations with quarterly review by the security team.",
      },
      {
        letter: "B",
        text: "Per-role tool allow-lists enforced at the orchestration layer before any tool call executes.",
      },
      {
        letter: "C",
        text: "User feedback channels that route reported guardrail failures into the product backlog for triage.",
      },
      {
        letter: "D",
        text: "Periodic refresh of the system prompt wording to keep refusal language current and clear.",
      },
      {
        letter: "E",
        text: "Adversarial-input coverage in the evaluation set with regression tracking on guardrail performance.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "BE", source_c: "BE", source_e: "BE" },
    explanations: {
      claude:
        "B is a deterministic control: per-role tool allow-lists are checked at the orchestration layer, so a forbidden tool call is blocked before it runs. E tests guardrails against adversarial inputs and tracks regressions, which catches weakening after model or prompt changes. A (logs reviewed quarterly) and C (user reports sent to a backlog) only react after a failure, and slowly. D only rewords the prompt, which depends on the model following instructions and is not a reliable guardrail.",
      source_e: "Discussion:\nSelected Answer: A,D",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 59,
    kind: "single",
    text: "You are integrating human review into a high-volume classification pipeline where reviewing every output is infeasible. Which sampling strategy best balances throughput with quality oversight?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "No sampling, relying entirely on user complaints to reveal quality and safety problems after they affect users.",
      },
      {
        letter: "B",
        text: "Risk-stratified sampling that reviews all low-confidence and high-impact outputs and a smaller random sample of high-confidence routine outputs.",
      },
      {
        letter: "C",
        text: "Inverse sampling that reviews only high-confidence routine outputs and skips low-confidence and high-impact outputs.",
      },
      {
        letter: "D",
        text: "Universal review of every output regardless of confidence or throughput impact.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "B", source_c: "B", source_e: "B" },
    explanations: {
      claude:
        "Risk-stratified sampling sends human review where errors are most likely (low-confidence outputs) or most costly (high-impact outputs). It also keeps a small random sample of high-confidence routine outputs, which catches overconfident errors and calibration drift without slowing throughput. A only finds problems after users are already affected. C reviews the safest outputs and skips the riskiest. D is infeasible at this volume.",
      source_e:
        "Discussion:\nSelected Answer: B (Official upstream Suggested Answer)",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 60,
    kind: "single",
    text: "A business sponsor has requested an AI solution to 'improve customer experience.' The sponsor cannot articulate which customer journey is failing, which metric reflects the failure, or which decisions the AI should support. The sponsor is asking you to begin design work next week. Which delegation-competency action should you take first?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Recommend that the sponsor revise the request and resubmit it later for evaluation.",
      },
      {
        letter: "B",
        text: "Begin prototyping a generic assistant against the broad request before the next deadline.",
      },
      {
        letter: "C",
        text: "Propose a fixed scope that you commit to by default based on your own assumptions.",
      },
      {
        letter: "D",
        text: "Facilitate a structured discovery to define the failing decision and the target metric.",
      },
    ],
    rows: [],
    sources: { source_c: true },
    suggested: { claude: "D", source_c: "D" },
    explanations: {
      claude:
        "Delegation competency means turning a vague goal into a well-defined problem before you hand it to AI. Here, that means running a structured discovery with the sponsor to identify the failing journey, the decision the AI should support, and the metric that will show success. A is a passive handoff that leaves the sponsor with no help. B builds something with no defined problem or way to measure it. C swaps your own unchecked assumptions for the sponsor's real needs, so the scope may be wrong and nobody has agreed to it.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 61,
    kind: "multi",
    text: "A loan pre-qualification assistant shows 94 percent approval recommendations that match the human underwriter decision. The fairness team has reviewed approval rate parity across protected groups and reported no significant difference. A board member has asked whether this evidence is sufficient to declare the assistant fair. Which two Discernment-competency findings should you report? (Select two.) Each correct answer presents part of the solution.",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Approval rate parity does not by itself assess error rate parity across protected groups.",
      },
      {
        letter: "B",
        text: "Match with human underwriters does not establish freedom from underwriter-introduced bias.",
      },
      {
        letter: "C",
        text: "The 94 percent match rate is sufficient evidence of fairness for the assistant's decisions.",
      },
      {
        letter: "D",
        text: "The fairness team's review process likely missed at least some of the protected groups studied.",
      },
      {
        letter: "E",
        text: "A larger sample is needed before any meaningful fairness claim can be made about the model.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "AB", source_c: "AB", source_e: "AB" },
    explanations: {
      claude:
        "A: Similar approval rates across groups (demographic parity) can still hide different false-positive and false-negative rates by group. That means qualified applicants in one group could be wrongly denied more often, so error-rate parity has to be checked separately. B: Agreeing with human underwriters only shows that the assistant copies their decisions, and that can include any bias they already have. The baseline isn't neutral. C is the very conclusion that the evidence doesn't support. D and E assume flaws (missed groups, too small a sample) that the scenario gives no evidence for, so they aren't findings you can justify from it.",
      source_e:
        "Discussion:\nSelected Answer: A,B - Approval-rate parity measures whether groups receive positive recommendations at similar rates. It does not establish whether false approvals, false denials, sensitivity, specificity, or calibration are comparable across those groups. A system can therefore satisfy aggregate approval parity while imposing materially different error burdens on protected populations. The evaluation must include subgroup confusion matrices, false- positive and false-negative rates, calibration, intersectional analysis, and confidence intervals. The 94 percent agreement rate measures fidelity to human underwriter decisions, not fairness. Human decisions are not automatically unbiased ground truth. If historical underwriting practices contain structural, procedural, or measurement bias, a model that reproduces those decisions accurately can reproduce the same bias. The reference labels must therefore be independently assessed for legitimacy, consistency, and potential discriminatory effects. Nothing in the scenario establishes that protected groups were omitted, so D is unsupported. Similarly, sample size may require examination, but the scenario provides no statistical information proving that sample size is the principal deficiency. The evidence already contains two identifiable conceptual gaps regardless of sample size. Study Guide references/topics: [Defining multidimensional evaluation criteria](https://docs.anthropic.com/en /docs/build-with-claude/develop-tests); fairness measurement; subgroup error analysis; label and benchmark bias; human-baseline limitations; governance evidence.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 62,
    kind: "single",
    text: "You are operating an interactive assistant whose dominant performance constraint is per-turn latency. Quality on routine turns is already acceptable. Which configuration adjustment most directly improves latency without disproportionately damaging quality?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Disable prompt caching entirely to ensure fresh context processing on every request, preventing stale prefix content from affecting latency-sensitive interactions.",
      },
      {
        letter: "B",
        text: "Reduce retrieval depth to the top-k passages that historically cover the answer, and cache stable system-prompt content.",
      },
      {
        letter: "C",
        text: "Increase retrieval depth to the corpus maximum to improve recall regardless of latency.",
      },
      {
        letter: "D",
        text: "Switch every turn to the heaviest available model to maximize output quality, accepting that the increased model latency will worsen the per-turn SLO rather than improve it.",
      },
    ],
    rows: [],
    sources: { source_c: true },
    suggested: { claude: "B", source_c: "B" },
    explanations: {
      claude:
        "The constraint is latency, and quality on routine turns is already fine. Option B cuts the number of input tokens by limiting retrieval to the top-k passages that have historically covered the answer, so recall stays about the same. It also caches the stable system prompt, which lowers time-to-first-token for that repeated prefix. Option A removes caching, which makes latency worse and doesn't fix any real staleness problem. Option C adds latency in return for recall the assistant doesn't need. Option D openly accepts a worse latency SLO.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 63,
    kind: "multi",
    text: "You are building a feedback-and-alignment routine for a multi-stakeholder deployment. Which two practices belong in the routine? (Select two.) Each correct answer presents a complete solution.",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Record each session and distribute the recording to stakeholders who could not attend live.",
      },
      {
        letter: "B",
        text: "Escalate any disagreement among stakeholders to the executive sponsor for binding resolution.",
      },
      {
        letter: "C",
        text: "Rotate facilitation among the participating stakeholder groups to share ownership of the routine.",
      },
      {
        letter: "D",
        text: "Set a regular cadence for revisiting expectations and assumptions as conditions evolve over time.",
      },
      {
        letter: "E",
        text: "Reconcile divergent stakeholder positions explicitly rather than papering over them in the moment.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "DE", source_c: "DE", source_e: "DE" },
    explanations: {
      claude:
        "D and E are the two practices that actually keep stakeholders aligned. D sets a regular cadence for revisiting expectations and assumptions, so alignment keeps up as conditions change. E means openly resolving positions that conflict instead of hiding them, so real agreement is reached. A (recordings) helps with communication but doesn't align anyone. B sends every disagreement to the executive sponsor, which skips the collaborative reconciliation the routine is meant to do. C (rotating who runs the sessions) is a small ownership tactic, not a core alignment practice.",
      source_e:
        "Discussion:\nSelected Answer: D,E - Alignment is an ongoing governance process rather than a one-time approval. Option D creates a predictable cadence for reassessing objectives, constraints, assumptions, risks, service levels, and success measures as business and technical conditions change. Option E requires disagreements to be surfaced and reconciled explicitly, preserving decision traceability and preventing unresolved conflicts from reappearing during implementation or operation. The routine should document decisions, owners, accepted trade-offs, action items, and conditions that trigger reconsideration. Recording meetings may improve accessibility but does not itself produce alignment. Rotating facilitation is optional and may weaken accountability. Automatically escalating every disagreement to an executive sponsor bypasses normal architectural negotiation and should be reserved for material deadlocks. Study Guide references/topics: Stakeholder alignment; feedback cadence; assumption management; conflict reconciliation; decision records; lifecycle governance.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 64,
    kind: "multi",
    text: "An architect is reviewing a set of architecture documentation packages before handing off a Claude-based pipeline to an implementation team. Which two characteristics indicate that a documentation package is sufficient to support implementation without ongoing architect involvement? (Select two.)",
    images: [],
    choices: [
      {
        letter: "A",
        text: "The document specifies integration contracts, configuration schemas, and expected input/output shapes for each component.",
      },
      {
        letter: "B",
        text: "The document includes a decision log that records the rationale for key architectural choices and the alternatives rejected.",
      },
      {
        letter: "C",
        text: "The document provides a high-level narrative description of the system without component-level detail.",
      },
      {
        letter: "D",
        text: "The document includes the architect's contact information for questions during implementation.",
      },
      {
        letter: "E",
        text: "The document lists all Claude models that were evaluated but does not specify which was selected or why.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "AB", source_c: "AB", source_e: "AB" },
    explanations: {
      claude:
        "A is correct because integration contracts, configuration schemas and input/output shapes give implementers concrete specs they can build to without having to ask anyone. B is correct because a decision log that records the rationale and the rejected alternatives lets the team make consistent choices when edge cases come up, without going back to the architect. C is wrong because a high-level narrative with no component detail isn't enough to implement from. D is wrong because contact information assumes the architect will stay involved, which is the opposite of a self-sufficient package. E is wrong because listing the models that were evaluated without saying which one was chosen, or why, leaves a key decision unresolved.",
      source_e:
        "Discussion:\nSelected Answer: A,B - Implementation-ready documentation must provide both executable specifications and preserved architectural reasoning. Option A supplies the contracts an implementation team needs to build components independently: configuration schemas, accepted inputs, produced outputs, validation requirements, and integration boundaries. These details prevent teams from inventing incompatible assumptions about data structures, tool behavior, error handling, or component ownership. Option B complements the technical contracts with a decision log. Recording the selected design, underlying constraints, alternatives considered, and reasons for rejection enables implementers to distinguish deliberate architectural decisions from accidental omissions. It also prevents previously rejected approaches from being reintroduced without new evidence. A high-level business narrative in Option C may explain purpose but cannot direct component-level implementation. Contact information in Option D provides an escalation route, but documentation is not sufficient if routine progress still depends on the architect's availability. Option E records activity rather than a decision; a model list without the selected model and selection rationale leaves critical cost, latency, capability, and evaluation assumptions unresolved. A strong handoff package should permit implementation, testing, and support teams to proceed while escalating only genuinely new architectural questions. Study Guide references/topics: Architecture documentation; interface contracts; configuration schemas; Architecture Decision Records; implementation handoff; decision traceability.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 65,
    kind: "single",
    text: "You are reviewing a peer's draft system prompt that contains contradictory instructions: one section says never to speculate beyond the supplied source, while another says to confidently fill in any gaps. Which response is most appropriate?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Add a priority instruction directing the model to evaluate all instructions and apply whichever appears most contextually appropriate on each request.",
      },
      {
        letter: "B",
        text: "Remove or rewrite the gap-filling instruction so the prompt consistently constrains the model to source-supported content.",
      },
      {
        letter: "C",
        text: "Increase temperature so output randomness masks the contradiction.",
      },
      {
        letter: "D",
        text: "Keep both instructions and rely on the model to decide which one to follow on each request.",
      },
    ],
    rows: [],
    sources: { source_c: true },
    suggested: { claude: "B", source_c: "B" },
    explanations: {
      claude:
        "The two instructions contradict each other, and that makes the model's behavior unpredictable. The fix is to resolve the conflict in the prompt itself by removing or rewriting the gap-filling instruction so the model sticks to what the source supports, which also reduces hallucination. Options A and D leave the conflict in place and let the model pick a side on each request, so results stay inconsistent and hard to test. Option C makes things worse, because a higher temperature adds randomness and does nothing about the conflicting instructions.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 66,
    kind: "single",
    text: "You are comparing patterns for a batch document-classification job that follows fixed steps: extract metadata, classify, summarize, and persist. Which pattern is the best fit and why?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "A workflow pattern, because agentic patterns do not support tool invocations and therefore cannot execute the persist step that writes results to the downstream store.",
      },
      {
        letter: "B",
        text: "An agentic pattern, because the open-ended planning capability of agents produces more consistent structured outputs than a fixed workflow graph on classification tasks.",
      },
      {
        letter: "C",
        text: "An agentic pattern, because agents are categorically more accurate than workflows and therefore always preferable regardless of step predictability.",
      },
      {
        letter: "D",
        text: "A workflow pattern, because the steps are well-defined and predictable per-request token cost is preferred over flexibility.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "D", source_c: "D", source_e: "D" },
    explanations: {
      claude:
        "The job always runs the same steps in the same order: extract metadata, classify, summarize, persist. That is the case Anthropic's guidance gives for workflows, which follow a predefined code path. They are predictable, consistent, cheaper and easier to debug than agents. A is wrong because agents can call tools, so they could do the persist step. B and C are wrong because agents are not more consistent or always more accurate. Agents fit open-ended problems where the steps can't be known in advance, and they cost more and add uncertainty in return for flexibility.",
      source_e:
        "Discussion:\nSelected Answer: D - A workflow is appropriate when processing stages and transitions are known in advance. Metadata extraction, classification, summarization, and persistence can be represented as deterministic nodes with explicit schemas, validation rules, retry policies, and failure handling. This provides predictable execution, cost, observability, and testability without paying for repeated model-driven planning. Anthropic's Building Effective AI Agents distinguishes workflows, where predefined code paths control execution, from agents, where the model dynamically determines its process. Option A reaches the correct pattern for an incorrect reason: workflows and agents can both invoke tools. Options B and C introduce unnecessary autonomy and make unsupported claims about consistency or universal accuracy. Study Guide references/topics: Workflow versus agentic patterns; deterministic orchestration; batch processing; structured outputs; predictable cost; error handling.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 67,
    kind: "multi",
    text: "A managed agent deployment for claims triage has grown from 6 tools to 34 tools over 18 months as product teams added capabilities. Triage accuracy has declined from 91 percent to 78 percent, and average tool-selection latency has increased by 2.3 seconds. A junior engineer has proposed adding a tool-router agent in front of the current agent to filter the tool list per request. \n\nWhich two findings should you present to justify capability decomposition before adding the router? \n\n(Select two.) Each correct answer presents part of the solution.",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Tool descriptions overlap across multiple claim categories within the agent's tool set.",
      },
      {
        letter: "B",
        text: "Several tools have not been invoked across the most recent 90 days of traffic.",
      },
      {
        letter: "C",
        text: "The 34 tools serve four distinct claim-workflow domains within the triage scope.",
      },
      {
        letter: "D",
        text: "The router pattern is well documented in the team's internal architecture guide.",
      },
      {
        letter: "E",
        text: "The proposed router introduces an additional model call on every incoming request.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: {
      claude: "AC",
      source_c: "AC",
      source_e: "E",
      source_e_dup_2: "CE",
    },
    explanations: {
      claude:
        "C shows the 34 tools fall into four separate workflow domains, so the system splits naturally into specialised subagents with small, focused tool sets. A shows that tool descriptions overlap, which confuses the model and explains the accuracy drop and slower tool selection. Splitting by domain puts those overlapping tools in different scopes, while a router would only filter the same confusing set. B argues for removing unused tools, D is not evidence, and E is a router cost rather than a reason to decompose.",
      source_e:
        "Discussion:\nSelected Answer: CD Claude validates CD upvoted 1 time Submit Cancel\n\n---\n\nClaude validates CD\n\n---\n\nSelected Answer: CD not B (extra model call) is a cost of the router, but it doesn't make a positive case for decomposition. It's also a weaker point than the root-cause findings. upvoted 1 time Submit Cancel\n\n---\n\nnot B (extra model call) is a cost of the router, but it doesn't make a positive case for decomposition. It's also a weaker point than the root-cause findings.\n\n---\n\nSelected Answer: B B. We have latency growth. The router will add an extra hop and extra latency D. If 34 tools serve 4 distinct domains, better to combine them into 4 subagents rather than 34 tools in 1 agent. upvoted 1 time Submit Cancel",
    },
    confidence: { claude: "medium" },
    flags: { source_e: "marks 1, question asks for two" },
  },
  {
    id: 68,
    kind: "single",
    text: "A Claude architect needs to ensure that a security-hardening flag cannot be disabled by any individual engineer after it is set. Which configuration scope correctly enforces this requirement?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "User scope (~/.claude/settings.json) on each engineer's machine.",
      },
      {
        letter: "B",
        text: "Environment variable defined in the CI/CD pipeline only.",
      },
      {
        letter: "C",
        text: "Managed configuration applied centrally and marked as non-overridable.",
      },
      {
        letter: "D",
        text: "Project scope (.claude/settings.json) committed to the repository.",
      },
    ],
    rows: [],
    sources: { source_c: true },
    suggested: { claude: "C", source_c: "C" },
    explanations: {
      claude:
        "Managed (enterprise/policy) settings sit at the top of Claude Code's settings precedence. User, project, local and command-line settings can't override them, so a flag set there can't be turned off by any one engineer. User scope (A) is controlled by each engineer. Project scope (D) can be overridden by local or user settings, or changed with a commit. A CI-only environment variable (B) doesn't apply to interactive sessions on engineers' machines.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 69,
    kind: "multi",
    text: "A Claude architect is auditing configuration scope assignments. Which two statements correctly identify an appropriate use of user-scope configuration versus other scopes? (Select two.)",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Persisting personal editor theme preferences that follow an engineer across projects.",
      },
      {
        letter: "B",
        text: "Saving a preferred Claude response language that applies to all repositories the engineer uses.",
      },
      {
        letter: "C",
        text: "Enforcing a company-wide policy that must not be overridden by individual engineers.",
      },
      {
        letter: "D",
        text: "Defining MCP server endpoints shared by all contributors to a specific repository.",
      },
      {
        letter: "E",
        text: "Storing API authentication keys so they are not committed to version control.",
      },
    ],
    rows: [],
    sources: { source_c: true },
    suggested: { claude: "AB", source_c: "AB" },
    explanations: {
      claude:
        "User scope is for personal settings that follow one engineer across every project, such as an editor theme (A) or a preferred response language (B). A company policy that can't be overridden (C) belongs in managed (enterprise) settings, which take precedence over user settings. MCP servers shared by everyone on one repository (D) belong in project scope (.mcp.json or .claude/settings.json), committed to the repo. Keeping secrets out of version control (E) is the job of local scope (settings.local.json, which git ignores) or environment variables, so it doesn't define user scope.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 70,
    kind: "multi",
    text: "You are compiling factors that should drive the choice between Model Context Protocol (MCP), direct API integration, and agent-to-agent handoff. Which two factors belong on the list? (Select two.) Each correct answer presents a complete solution.",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Whether the vendor publishes detailed reference documentation for each candidate protocol.",
      },
      {
        letter: "B",
        text: "Whether the team has prior implementation experience with any of the candidate protocols.",
      },
      {
        letter: "C",
        text: "Whether the underlying transport supports encryption in transit between the integrated services.",
      },
      {
        letter: "D",
        text: "Whether the integration must be portable across multiple AI clients in the ecosystem.",
      },
      {
        letter: "E",
        text: "Whether the interaction is stateless and latency-sensitive or stateful and longer-running.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: {
      claude: "DE",
      source_c: "DE",
      source_e: "E",
      source_e_dup_2: "DE",
    },
    explanations: {
      claude:
        "The choice should rest on how the integration is built, not on things that are the same for every option. If the integration has to be reused by several AI clients, that favors MCP's standard interface over a custom direct API integration (D). Whether the work is a quick, stateless, latency-sensitive call or a stateful, longer-running task decides between a direct call or tool and a handoff to another agent (E). Encryption in transit (C) is a baseline requirement for all three options, so it doesn't separate them. Documentation (A) and the team's past experience (B) affect how easy each option is to adopt, not which design fits the integration.",
      source_e:
        "Discussion:\nSelected Answer: BE (Official upstream Suggested Answer)",
    },
    confidence: { claude: "high" },
    flags: { source_e: "marks 1, question asks for two" },
  },
  {
    id: 71,
    kind: "single",
    text: "You are selecting a protocol for a single low-latency stateless tool call from a Claude-based assistant to an internal pricing service that already exposes a stable HTTP API. Which integration mechanism is the most appropriate?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "A direct API call to the existing endpoint with the appropriate scoped credentials.",
      },
      {
        letter: "B",
        text: "A long-lived stateful session protocol for a stateless single-call interaction.",
      },
      {
        letter: "C",
        text: "A bespoke streaming protocol layered over an unrelated asynchronous message bus.",
      },
      {
        letter: "D",
        text: "An agent-to-agent handoff that introduces another Claude-based agent in front of the pricing service.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "A", source_c: "A", source_e: "A" },
    explanations: {
      claude:
        "The pricing service already has a stable HTTP API, and the interaction is one stateless, low-latency call. The simplest fit is to call that endpoint directly, exposed to Claude as a tool, using credentials scoped to only what it needs. B adds session state that a one-shot call doesn't need. C adds an unrelated async bus and custom streaming, which only adds latency and complexity. D puts an extra LLM agent in the path, which costs latency and tokens and adds a new way for the call to fail, with no benefit.",
      source_e:
        "Discussion:\nSelected Answer: D (Official upstream Suggested Answer)",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 72,
    kind: "single",
    text: "A Claude architect observes that after a recent model-version upgrade, grounded responses began including claims not supported by the retrieved source documents. Which mitigation is most directly targeted at this failure mode?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Constrain responses to source-supported content, require citations, and add a verification step.",
      },
      {
        letter: "B",
        text: "Score each new model version against a stable adversarial evaluation set.",
      },
      {
        letter: "C",
        text: "Replace the shared API key with per-user OAuth tokens to improve access control.",
      },
      {
        letter: "D",
        text: "Treat retrieved data as untrusted and apply input classifiers at ingestion time.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "A", source_c: "A", source_e: "A" },
    explanations: {
      claude:
        "The failure is ungrounded claims (hallucination) in RAG responses. The direct fix is to limit answers to what the sources support, require citations, and add a step that checks each claim against its source. B catches regressions in future upgrades but doesn't stop unsupported claims now, and adversarial sets test robustness, not faithfulness to sources. C (access control) and D (prompt-injection defense at ingestion) target different risks.",
      source_e:
        "Discussion:\nSelected Answer: A - The observed failure is a groundedness defect: the response contains claims that cannot be traced to retrieved evidence. Option A directly constrains generation to the supplied sources, requires visible attribution, and verifies that each material claim has supporting text. Unsupported claims should be removed, qualified, or replaced with an explicit statement that the available sources are insufficient. Regression evaluation in Option B may detect the failure but does not itself prevent unsupported claims. OAuth addresses identity and authorization, while input classifiers address malicious or unsafe retrieved content; neither verifies factual support. Anthropic recommends citations, supporting quotations, and post-generation claim verification to reduce hallucinations in document-grounded applications. Reducing hallucinations",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 73,
    kind: "single",
    text: "You are defining escalation criteria for ambiguous cases in an automated workflow. Which set of criteria best supports consistent escalation?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "No escalation criteria; the model decides independently on every turn whether to escalate, without explicit confidence thresholds, impact categories, or classifier-based ambiguity flags.",
      },
      {
        letter: "B",
        text: "Escalation only after an affected customer has contacted support to complain, after the automated workflow has already completed without human review.",
      },
      {
        letter: "C",
        text: "Escalation at the discretion of whoever is available when the team's on-call engineer has spare capacity, without a defined threshold, category, or ambiguity criterion.",
      },
      {
        letter: "D",
        text: "A confidence score below a defined threshold, presence of high-impact decision categories, ambiguity flags raised by content classifiers, and the user's explicit request for review.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "D", source_c: "D", source_e: "D" },
    explanations: {
      claude:
        "Option D sets explicit, checkable triggers: a confidence score below a set threshold, high-impact decision categories, ambiguity flags from classifiers, and the user's own request for review. Because these triggers are objective, the same case gets escalated the same way every time, and that can be checked. Option A leaves escalation to the model's judgment with no criteria, so results will vary. Option B is reactive: escalation happens only after harm is done and a customer complains. Option C depends on who happens to be free, which is arbitrary and inconsistent.",
      source_e:
        "Discussion:\nSelected Answer: D - Option D defines observable and repeatable escalation triggers. Confidence thresholds identify cases where the system lacks sufficient certainty. High-impact categories ensure that legally, financially, medically, or operationally consequential decisions receive human attention regardless of nominal confidence. Classifier- generated ambiguity flags add an independent control, while an explicit user request preserves the individual' s ability to obtain review. These triggers should be documented, tested, logged, and mapped to reviewer authority and response-time objectives. Options A and C make escalation discretionary and inconsistent. Option B is purely reactive because the potentially harmful automated action has already occurred. A sound workflow escalates before consequential execution and records the reason, evidence, reviewer, decision, and outcome. Study Guide references/topics: Human-in-the-loop governance; escalation thresholds; ambiguity detection; consequential decisions; review auditability.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 74,
    kind: "single",
    text: "After a prompt-template update, several previously passing test cases now produce unexpected outputs. Which test type is specifically designed to detect this category of failure?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Integration tests that verify end-to-end behavior across pipeline components.",
      },
      {
        letter: "B",
        text: "Adversarial tests designed to probe for safety and injection vulnerabilities.",
      },
      {
        letter: "C",
        text: "Regression tests scored against a stable reference set of known-good behavior.",
      },
      {
        letter: "D",
        text: "Smoke tests that verify core paths are reachable after each deployment.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "C", source_c: "C", source_e: "C" },
    explanations: {
      claude:
        "Here a change (the prompt-template update) broke behavior that used to work, and catching that is exactly what regression testing is for. Scoring outputs against a fixed reference set of known-good behavior shows which cases got worse. Integration tests (A) check that pipeline components work together, not whether output quality dropped after a change. Adversarial tests (B) look for safety and injection problems. Smoke tests (D) only check that core paths still run, so they would miss subtle changes in output.",
      source_e:
        "Discussion:\nSelected Answer: A (Official upstream Suggested Answer)",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 75,
    kind: "multi",
    text: "A Claude architect at a health services organization is defining evaluation metrics for a clinical-summary pipeline. The pipeline must remain within a per-query cost ceiling and must never surface patient data to unauthorized roles. Which two metrics directly address these requirements? (Select two.)",
    images: [],
    choices: [
      {
        letter: "A",
        text: "BLEU score computed against a human-annotated reference summary set.",
      },
      {
        letter: "B",
        text: "Role-based access-control enforcement rate measured on a red-team dataset.",
      },
      {
        letter: "C",
        text: "Throughput measured as successful requests processed per minute.",
      },
      {
        letter: "D",
        text: "Per-query token cost measured against the defined cost ceiling.",
      },
      {
        letter: "E",
        text: "Response latency at the 95th percentile across a one-week sample window.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "BD", source_c: "BD", source_e: "BD" },
    explanations: {
      claude:
        "There are two requirements, and each one maps to a single metric. Measuring per-query token cost against the ceiling (D) checks the cost limit directly. Measuring how often role-based access control holds up on a red-team dataset (B) checks that patient data is never shown to unauthorized roles, including under adversarial inputs. BLEU (A) only measures how closely summaries match reference text. Throughput (C) and p95 latency (E) are performance metrics. None of those three tells you about cost or data access.",
      source_e:
        "Discussion:\nSelected Answer: B,D - The evaluation metrics must map directly to the two stated requirements. Role-based access-control enforcement rate, tested against a red-team dataset, measures whether requests from unauthorized identities, roles, or access paths are consistently denied. It converts the privacy and authorization requirement into an observable security metric and exposes bypass conditions that ordinary functional tests may miss. Because the requirement says patient data must never reach unauthorized roles, the acceptance threshold should be effectively 100% enforcement across representative and adversarial cases. Per-query token cost directly measures compliance with the financial constraint. The metric should include uncached input, cache reads and writes where applicable, output tokens, thinking tokens, and any other billable components attributed to the request. Results can then be compared with the defined ceiling across normal, boundary, and worst-case inputs. Anthropic's evaluation guidance identifies privacy preservation and price as distinct success criteria and emphasizes that criteria must be specific, measurable, and relevant to the application. Define Success Criteria and Build Evaluations BLEU may assess textual similarity but does not test authorization or cost. Throughput and percentile latency are valuable operational metrics, yet neither directly answers the two requirements in the scenario. Study Guide references/topics: Multidimensional evaluation; privacy preservation; authorization testing; red- team datasets; token-cost measurement; requirement-to-metric traceability.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 76,
    kind: "single",
    text: "You are choosing the level of detail for an implementation guide. The audience is a delivery team that will build the deployment. Which guidance composition best serves them?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Component responsibilities, contracts between components, sequence diagrams of the dominant flows, configuration parameters with defaults, and operational runbooks.",
      },
      {
        letter: "B",
        text: "Component responsibilities and interface contracts only, without sequence diagrams of the dominant flows, configuration parameters with defaults, or runbooks to guide operational tasks.",
      },
      {
        letter: "C",
        text: "An architecture overview and sequence diagrams for the dominant flows, without interface contracts, configuration-parameter tables, or operational runbooks for the delivery team to follow.",
      },
      {
        letter: "D",
        text: "An architecture overview and a list of known limitations, without component-level diagrams, interface contracts, configuration parameters, or operational runbooks to support implementation.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "A", source_c: "A", source_e: "A" },
    explanations: {
      claude:
        "A delivery team that builds and runs the deployment needs everything required to implement and operate it. That means what each component does, the contracts between components, sequence diagrams of the main flows, configuration parameters with defaults, and runbooks for operations. Options B, C and D each leave out pieces the builders need. B has no flows, config or runbooks. C has no contracts, config or runbooks. D is only a high-level overview, which suits executives, not implementers.",
      source_e:
        "Discussion:\nSelected Answer: A - A delivery team needs implementation-level direction rather than an executive architecture summary. Component responsibilities establish ownership and boundaries, while interface contracts define schemas, accepted inputs, outputs, errors, and behavioral expectations. Sequence diagrams show how components interact across dominant and failure flows. Configuration tables with defaults prevent inconsistent assumptions between environments. Operational runbooks ensure that deployment, recovery, monitoring, and routine maintenance are addressed during implementation rather than improvised after release. Options B, C, and D omit one or more elements required to translate architectural intent into a buildable and supportable system. The guide should enable normal delivery work without continuous dependence on undocumented knowledge held by the architect. Study Guide references/topics: Implementation documentation; component contracts; sequence diagrams; configuration management; operational readiness.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 77,
    kind: "single",
    text: "You are identifying the highest-impact optimization for a deployment whose token cost is dominated by a long, repeated system prompt and a large retrieved context per request. Which optimization most directly targets the dominant cost driver?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Increase retrieval depth on every request to maximize recall, worsening the dominant cost driver by adding more retrieved tokens per request rather than reducing them.",
      },
      {
        letter: "B",
        text: "Add additional repeated content to the system prompt to give the model more guidance.",
      },
      {
        letter: "C",
        text: "Move the long, repeated system prompt into a cacheable prefix and trim retrieved context to the spans relevant to each query.",
      },
      {
        letter: "D",
        text: "Switch every request to the heaviest available model to maximize output quality, accepting that higher per-request inference cost compounds rather than addresses the dominant cost driver.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "C", source_c: "C", source_e: "C" },
    explanations: {
      claude:
        "The cost comes from two places: a long system prompt that repeats on every request, and a large retrieved context. C targets both. Putting the system prompt in a cacheable prefix means later requests read it from the cache at a much lower price instead of paying full price for those input tokens each time. Trimming the retrieved context to the parts relevant to each query cuts the other large block of input tokens. A adds more retrieved tokens, B makes the repeated prompt longer, and D raises the cost per token, so all three make the main cost driver worse.",
      source_e: "Discussion:\nSelected Answer: A",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 78,
    kind: "single",
    text: "You are defining transparency practices for a customer-facing assistant whose responses are materially shaped by AI. Which transparency practice most directly supports responsible deployment?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Misrepresent the AI's role in producing responses in order to make the assistant feel more trustworthy or more human, undermining informed user consent and organizational transparency.",
      },
      {
        letter: "B",
        text: "Refuse to answer any user question about how the responses were produced or whether AI was involved, treating the AI's role as confidential operational information.",
      },
      {
        letter: "C",
        text: "Disclose AI involvement to end users in line with the organization's transparency policy and provide a documented path to reach a human when needed.",
      },
      {
        letter: "D",
        text: "Disclose AI involvement only to internal staff and operators while withholding that information from the end users whose interactions are materially shaped by the AI system.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "C", source_c: "C", source_e: "C" },
    explanations: {
      claude:
        "C is the answer. It tells end users that AI is involved, following the organization's transparency policy, and gives them a documented way to reach a human. That supports informed consent and gives users a way to escalate. A misrepresents the AI's role. B refuses to say whether AI was involved. D tells only internal staff and keeps the information from the users whose interactions the AI shapes. All three undermine transparency toward the people affected.",
      source_e:
        "Discussion:\nSelected Answer: C - Responsible deployment requires users to receive an accurate representation of the system with which they are interacting. Option C provides that transparency while also establishing a practical escalation path. Disclosure should be proportionate to the material role AI plays, expressed in language appropriate to the audience, and aligned with organizational policy and applicable regulatory obligations. A documented human-contact route is important when the assistant cannot resolve an issue, produces a disputed result, encounters a high-impact exception, or handles a matter requiring human authority. Anthropic' s Responsible Scaling Policy recognizes escalation to human reviewers as an appropriate safeguard for edge cases and situations requiring human judgment. Responsible Scaling Policy Options A and D intentionally conceal material AI involvement from affected users, weakening informed decision-making, auditability, and trust. Option B is also unsuitable because transparency does not require revealing proprietary prompts, confidential controls, or internal security mechanisms; however, it does require an honest explanation of AI involvement and the system's operational role. The correct design combines disclosure, understandable limitations, human escalation, and records demonstrating that the organization's transparency requirements are consistently applied. Study Guide references/topics: AI transparency; informed user interaction; human escalation; responsible deployment; disclosure policy; operational accountability.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 79,
    kind: "multi",
    text: "An engineering organization is adopting Claude Code across 200 developers. A team lead proposes that AI-generated pull requests bypass standard code review for changes under 50 lines. Which two Diligence-competency objections should you raise? (Select two.) Each correct answer presents part of the solution.",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Removing review eliminates the verification mechanism required for AI-generated output across the workflow.",
      },
      {
        letter: "B",
        text: "Code-review capacity should be expanded to handle every code change submitted across the team.",
      },
      {
        letter: "C",
        text: "The threshold should be increased to 200 lines to capture more changes.",
      },
      {
        letter: "D",
        text: "AI-generated pull requests should be rejected by default across the organization.",
      },
      {
        letter: "E",
        text: "Line count is a poor proxy for the actual risk introduced by a code change.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "AE", source_c: "AE", source_e: "AE" },
    explanations: {
      claude:
        "Diligence means people stay responsible for checking and taking ownership of AI-generated output. If review is skipped for these PRs, that check disappears (A). Line count also tells you little about risk: a 5-line change to auth, security or config logic can be more dangerous than a 500-line refactor (E). B is about how much review capacity there is, not the principle being violated. C keeps the same flawed line-count idea. D overcorrects by rejecting AI work outright instead of reviewing it properly.",
      source_e:
        "Discussion:\nSelected Answer: A,E - AI-generated code requires verification through the same controlled engineering workflow as human-authored changes. Removing review eliminates the gate that can detect incorrect assumptions, security defects, missing tests, and unintended behavior. Line count is not a defensible risk measure: a one-line authorization change, dependency alteration, or command-execution defect can be more consequential than a large documentation update. Review requirements should instead be determined by affected components, privilege, data sensitivity, reversibility, test coverage, and deployment impact. Expanding capacity may be operationally useful but is not the central diligence objection. Raising the threshold retains the same flawed proxy, while rejecting all AI-generated changes discards legitimate productivity benefits. Anthropic states that users remain responsible for reviewing proposed code and commands. Claude Code security",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 80,
    kind: "single",
    text: "You are defining an SLA for a Claude-based assistant. Which SLA definition is most operationally meaningful?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "A target tied to a stakeholder sentiment measure such as “the team feels satisfied,” which cannot be measured objectively or used to trigger a documented breach response.",
      },
      {
        letter: "B",
        text: "A measurable target with a defined metric, threshold, evaluation window, and consequence for breach—for example, 'p95 per-request latency under 800 ms over a 28-day window.'",
      },
      {
        letter: "C",
        text: "A qualitative commitment such as “the system will be fast and reliable,” which names no metric, threshold, or evaluation window.",
      },
      {
        letter: "D",
        text: "A target that names the metric and threshold but omits the evaluation window and breach consequence, leaving compliance periods and remediation triggers undefined.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "B", source_c: "B", source_e: "B" },
    explanations: {
      claude:
        "B is the only option that can actually be run as an SLA. It names a metric (p95 per-request latency), a threshold (800 ms), an evaluation window (28 days) and a consequence for breach, so compliance can be measured objectively and a breach can trigger a response. A depends on sentiment, which can't be measured objectively. C names no metric at all. D has a metric and threshold but no window or breach consequence, so nobody can say when the target was missed or what should happen next.",
      source_e:
        "Discussion:\nSelected Answer: B - An operational SLA must be objectively measurable and enforceable. Option B defines the metric, percentile, threshold, and observation window, allowing both parties to determine whether service performance complied with the agreement. A complete SLA also defines what follows a breach, such as escalation, remediation, service credits, capacity changes, or architectural review. Percentile latency is preferable to an average because it exposes degraded tail performance experienced by a meaningful portion of users. Anthropic provides usage, cost, and operational data that can support monitoring and alerting through the Usage and Cost API . Options A and C are subjective. Option D remains incomplete because neither assessment periods nor breach handling can be applied consistently. Study Guide references/topics: SLA construction; p95 latency; thresholds; evaluation windows; breach consequences; operational measurement.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 81,
    kind: "multi",
    text: "A Claude architect is designing a HIPAA-compliant pipeline that processes patient records. Which two design decisions directly support HIPAA compliance requirements? (Select two.)",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Setting max_tokens to a low value to minimize the volume of text generated per request.",
      },
      {
        letter: "B",
        text: "Selecting the highest-capability Claude model to maximize diagnostic accuracy.",
      },
      {
        letter: "C",
        text: "Enforcing role-based access controls so that PHI is retrievable only by authorized personnel.",
      },
      {
        letter: "D",
        text: "Ensuring patient data is never included in training feedback loops sent to the model provider without a BAA in place.",
      },
      {
        letter: "E",
        text: "Using streaming responses to reduce perceived latency for clinical users.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "CD", source_c: "CD", source_e: "CD" },
    explanations: {
      claude:
        "C supports compliance because HIPAA's Security Rule requires access controls, so PHI can be reached only by authorized people. D also does: PHI must not go to a vendor (for example, in feedback or training data) unless a Business Associate Agreement and proper safeguards are in place. A (max_tokens), B (model choice) and E (streaming) affect cost, accuracy or speed, not HIPAA's privacy or security requirements.",
      source_e:
        "Discussion:\nSelected Answer: C,D - Role-based access control directly supports HIPAA's access-control and minimum-necessary principles. The retrieval and orchestration layers must verify the authenticated user's role before protected health information enters the model context. Authorization should be applied to individual records, data sources, tools, and actions, with audit events recording the requesting identity, accessed resource, purpose, and result. Model instructions alone are not a security boundary. Patient information must also remain within services and processing activities covered by the organization's Business Associate Agreement. Anthropic states that PHI processing requires a HIPAA-ready organization and an accepted BAA, and that only specified eligible services and configurations are covered. Patient data must not be submitted through training, feedback, beta, third-party, or integration pathways that fall outside the applicable agreement. A BAA is not blanket authorization; architects must verify feature eligibility and disable inappropriate data-sharing mechanisms. Reducing max_tokens, selecting a more capable model, and enabling streaming affect output length, quality, or latency. They do not establish authorization, contractual coverage, minimum-necessary access, or compliant PHI handling. Study Guide references/topics: Anthropic Business Associate Agreement requirements ; HIPAA-ready services; PHI access control; minimum necessary; eligible-service boundaries; auditability.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 82,
    kind: "multi",
    text: "You are designing a human-in-the-loop validation workflow for a new Claude-based deployment and must complete the design steps before piloting the workflow with a representative subset of traffic. Which two steps must be completed BEFORE piloting the workflow with a representative subset of traffic? \n\n(Select two.) Each correct answer presents part of the solution.",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Define the sampling strategy and the escalation criteria at each oversight point in the pipeline.",
      },
      {
        letter: "B",
        text: "Iterate the workflow design based on observed pilot findings before broader rollout to production.",
      },
      {
        letter: "C",
        text: "Onboard the reviewer pool with role-specific training on the check criteria and escalation procedures.",
      },
      {
        letter: "D",
        text: "Document the workflow with check criteria, escalation paths, and service-level agreements (SLAs) for each step.",
      },
      {
        letter: "E",
        text: "Identify the decision points in the pipeline that require human oversight by impact and reversibility.",
      },
    ],
    rows: [],
    sources: { source_c: true },
    suggested: { claude: "AE", source_c: "AE" },
    explanations: {
      claude:
        "The design steps before a pilot are, first, identifying which decision points need human oversight based on impact and reversibility (E), then defining the sampling strategy and escalation criteria at each of those points (A). The pilot then tests that design. B depends on what the pilot finds, so it happens afterwards. Full documentation with SLAs (D) and formal reviewer onboarding (C) should use the design as revised by the pilot, so they come before broader rollout, not before the pilot.",
    },
    confidence: { claude: "medium" },
    flags: {},
  },
  {
    id: 83,
    kind: "multi",
    text: "You are compiling team-setup practices for a Claude Code rollout across an engineering organization. Which two practices belong on the list? (Select two.) Each correct answer presents a complete solution.",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Use project scope for team-shared Model Context Protocol (MCP) servers and permission rules under version control.",
      },
      {
        letter: "B",
        text: "Apply managed configuration centrally for security-critical settings that must not be overridden by individual engineers.",
      },
      {
        letter: "C",
        text: "Use local scope for security-critical permission rules so each engineer can adapt them to ongoing work.",
      },
      {
        letter: "D",
        text: "Use user scope for team-shared MCP servers so every engineer on the team has consistent access.",
      },
      {
        letter: "E",
        text: "Use project scope for personal editor preferences so the preferences apply consistently within the project.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "AB", source_c: "AB", source_e: "AB" },
    explanations: {
      claude:
        "A is correct. Project scope (.mcp.json and .claude/settings.json) is checked into version control, so every engineer gets the same MCP servers and permission rules, and changes go through review. B is correct. Managed settings sit at the top of the precedence order and can't be overridden by user, project or local settings, so they are the right place for security-critical controls. C is wrong because local scope is personal and gitignored, so security rules there would be inconsistent and easy to change. D is wrong because user scope is per-person and isn't shared. E is wrong because personal preferences belong in user or local scope, not in shared project config.",
      source_e:
        "Discussion:\nSelected Answer: A,B - Project scope is designed for repository-specific configuration shared through version control, including MCP server definitions, project permissions, hooks, and team instructions. This gives every contributor a consistent baseline while keeping changes reviewable. Managed configuration is appropriate for mandatory security and compliance controls because administrators can deploy it centrally and prevent lower scopes from overriding it. Local scope is machine-specific and unsuitable for organization-wide enforcement. User scope follows one engineer across projects, so it cannot guarantee that an entire team receives identical MCP definitions. Personal editor preferences belong in user or local configuration, not project scope, unless the team has explicitly standardized them. Anthropic's settings hierarchy distinguishes managed, project, local, and user responsibilities. Claude Code settings",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 84,
    kind: "single",
    text: "You are reviewing a customer-support agent's configuration. Each candidate tool falls into one of four categories: \n\n(1) required to complete defined tasks, \n\n(2) frequently used and reduces handoffs, \n\n(3) occasionally useful for unrelated work, \n\n(4) speculative future utility. \n\nWhich categories should typically remain in the agent configuration?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Only category 3, because occasionally useful tools for unrelated work provide broader coverage and should take priority over tools required for the agent's defined tasks.",
      },
      {
        letter: "B",
        text: "Only category 4, because speculative future-utility tools provide the most flexibility and should be configured even when no defined task currently requires them.",
      },
      {
        letter: "C",
        text: "Categories 1 and 2 only, because they map to defined tasks and the agent's regular hand-offs.",
      },
      {
        letter: "D",
        text: "All four categories, because broader tool access is categorically better for agent performance regardless of whether the tools map to defined tasks or regular hand-offs.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "C", source_c: "C", source_e: "C" },
    explanations: {
      claude:
        "The agent should keep tools that are needed for its defined tasks (category 1) and tools it uses often that cut down on handoffs (category 2). Giving an agent extra tools makes it harder for it to pick the right one, so tools for unrelated work (category 3) or possible future needs (category 4) should be left out. Option D is wrong because more tools do not automatically mean better performance. Options A and B are wrong because they drop the tools the agent actually needs to do its job.",
      source_e:
        "Discussion:\nSelected Answer: C - Category 1 tools are necessary for the agent to complete its approved responsibilities and must remain. Category 2 tools are also justified when they are regularly used and eliminate predictable hand-offs without expanding the agent beyond its defined operating role. Categories 3 and 4 create capability bloat. A tool that is occasionally useful only for unrelated work does not belong to this agent's responsibility boundary. A speculative tool has no validated requirement and adds attack surface, context consumption, authorization complexity, evaluation burden, and operational dependencies without demonstrated value. Tool inclusion should be based on task traceability: every configured capability should map to a documented user journey, responsibility, permission scope, and evaluation case. Anthropic recommends least privilege so that a successful injection or model error can cause minimal damage. Mitigate Jailbreaks and Prompt Injections The architect should periodically review tool-call telemetry and remove unused capabilities. New tools can be added when a validated workflow requires them, after security review and evaluation. The objective is not the smallest possible catalog regardless of usefulness; it is the smallest catalog that reliably completes the agent's approved tasks. Study Guide references/topics: Capability-bloat analysis; tool necessity; hand-off reduction; least privilege; attack-surface management; tool lifecycle review.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 85,
    kind: "single",
    text: "You are documenting an architectural decision to support future audit and onboarding. Which artifact is the strongest fit?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "A slide deck in a presentation folder with no accompanying written rationale.",
      },
      {
        letter: "B",
        text: "A code comment in a single file that contains an opinion of one engineer.",
      },
      {
        letter: "C",
        text: "An Architecture Decision Record that states the context, the decision, the alternatives considered, the consequences, and the date and authors.",
      },
      {
        letter: "D",
        text: "A short verbal note shared during a hallway conversation with no written record.",
      },
    ],
    rows: [],
    sources: { source_c: true },
    suggested: { claude: "C", source_c: "C" },
    explanations: {
      claude:
        "An Architecture Decision Record (ADR) is a lasting written record of the decision. It captures the context, the decision itself, the alternatives considered, the consequences, the date and the authors, which is what audits and onboarding need. A slide deck with no written rationale doesn't explain why the decision was made. A code comment holds one engineer's opinion in one place, so it is hard to find and isn't a reviewed record. A hallway conversation leaves no record at all, so it can't support an audit.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 86,
    kind: "single",
    text: "During an architectural review, the security team identifies a risk that adversarial content injected into retrieved documents could manipulate the model's behavior. Which mitigation most directly addresses this threat?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Treat all retrieved content as untrusted input and apply input classifiers with output validation.",
      },
      {
        letter: "B",
        text: "Require citations for each claim and constrain responses to source-supported content.",
      },
      {
        letter: "C",
        text: "Restrict outbound tool calls to an approved destination allow-list.",
      },
      {
        letter: "D",
        text: "Score outputs against a stable adversarial evaluation set on each model-version change.",
      },
    ],
    rows: [],
    sources: { source_c: true },
    suggested: { claude: "A", source_c: "A" },
    explanations: {
      claude:
        "The threat here is indirect prompt injection through retrieved documents. The most direct fix is to treat everything retrieved as untrusted data rather than as instructions, screen it with input classifiers, and check outputs before they're used. That covers both the way the attack gets in and its effect. B (citations and grounding) helps with hallucination, but it won't stop injected instructions from steering the model. C (an allow-list for outbound calls) only limits one possible effect, data exfiltration, and doesn't stop the manipulation itself. D (adversarial evals when the model version changes) tests for regressions but doesn't protect anything while the system is running.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 87,
    kind: "single",
    text: "You are evaluating an evaluation set used to score a Claude-based hiring-support tool. The set is drawn from one geographic region and one tenure band. Which response is most appropriate?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Discard all quantitative evaluation and replace it with qualitative impressions collected from a small, convenience-selected group that may not represent the tool's full user population.",
      },
      {
        letter: "B",
        text: "Expand the evaluation set to cover the geographic regions and tenure bands the tool will serve, and rescore the system on the expanded set before broader release.",
      },
      {
        letter: "C",
        text: "Reduce the evaluation set further to a single demographic subgroup to simplify score interpretation, narrowing coverage rather than expanding it to match the intended user population.",
      },
      {
        letter: "D",
        text: "Continue using the narrow evaluation set drawn from one region and one tenure band because the existing benchmark scores are already high on that subset.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "B", source_c: "B", source_e: "B" },
    explanations: {
      claude:
        "The evaluation set only covers one region and one tenure band, so its scores tell you nothing about how the tool performs for everyone else it will be used on. That matters a lot for a hiring tool, where uneven performance across groups is a fairness risk. B fixes this by expanding the set to match the population the tool will serve and rescoring before wider release. A drops measurable evaluation in favor of opinions from an unrepresentative group. C makes the coverage gap worse. D treats high scores on a narrow subset as if they applied everywhere.",
      source_e:
        "Discussion:\nSelected Answer: C - An evaluation set must represent the populations, operating conditions, and use cases that the deployed system will encounter. A dataset drawn from only one geographic region and one tenure band cannot reliably demonstrate that the hiring-support tool performs consistently across its intended users. Expanding the evaluation set enables architects to identify regional performance differences, tenure-related errors, unsupported generalizations, and potentially discriminatory outcomes before broader deployment. The system should then be rescored using the expanded dataset, with results examined across relevant population slices rather than relying only on an aggregate score. Options A and B preserve or worsen the representation gap. Option D is also inappropriate because qualitative feedback can supplement structured evaluation but cannot replace measurable, repeatable testing of accuracy, fairness, and reliability across the intended deployment population.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 88,
    kind: "single",
    text: "You must present an architectural recommendation to deploy a Claude-based contract review assistant to a steering committee that includes the CFO, the general counsel, and the CIO. Each stakeholder cares about different aspects of the decision. How should you structure the recommendation document?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Lead with the technical architecture diagram and the full component list before any other section.",
      },
      {
        letter: "B",
        text: "Lead with detailed cost projections across the full multi-year horizon before the rationale section.",
      },
      {
        letter: "C",
        text: "Present the same dense narrative throughout with no stakeholder differentiation in any section.",
      },
      {
        letter: "D",
        text: "Lead with the architectural decision, then address each stakeholder's primary concerns directly.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "D", source_c: "D", source_e: "D" },
    explanations: {
      claude:
        "For a mixed executive audience, the best structure puts the decision first, the way a BLUF (bottom line up front) memo does. After that, give each stakeholder a section that answers what they care about most: cost and ROI for the CFO, legal risk, privilege and data handling for the general counsel, and integration, security and operations for the CIO. Option A puts a technical diagram first, which mainly helps the CIO and loses the CFO and general counsel. Option B puts cost first, which mainly helps the CFO and buries the decision. Option C uses the same dense text for everyone and doesn't address anyone's specific concerns.",
      source_e:
        "Discussion:\nSelected Answer: D - A steering committee needs an answer-first recommendation that states the proposed architectural decision, the business outcome it supports, and the approval or action required. After establishing that common decision frame, the document should address each stakeholder's concerns separately. The CFO requires implementation and operating costs, expected savings, consumption assumptions, financial exposure, and cost-control mechanisms. General counsel needs evidence concerning confidentiality, privilege, data handling, human legal review, explainability, retention, and regulatory risk. The CIO needs integration architecture, security boundaries, availability, scalability, operational ownership, technical dependencies, and lifecycle support. Option A begins at an implementation depth unsuitable for the entire committee. Option B overweights the CFO's concerns and delays the rationale required by the other decision-makers. Option C ignores audience- specific responsibilities and forces every stakeholder to extract relevant information from an undifferentiated narrative. The recommended structure is: decision and executive rationale, expected outcomes, accepted trade-offs, stakeholder-specific impact sections, major risks and controls, implementation implications, success metrics, and the requested governance decision. Technical appendices can preserve component-level detail without overwhelming the principal recommendation. Study Guide references/topics: Executive communication; stakeholder differentiation; decision-first structure; financial, legal, and technology concerns; architectural recommendations.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 89,
    kind: "multi",
    text: "You are compiling a diagnostic toolkit for Claude Code operational issues. Which two diagnostic actions belong in the toolkit? (Select two.) Each correct answer presents a complete solution.",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Increase the model sampling temperature so that intermittent issues surface more frequently for analysis.",
      },
      {
        letter: "B",
        text: "File a support ticket with vendor support before any local reproduction or evidence collection.",
      },
      {
        letter: "C",
        text: "Reproduce the issue with a minimal reproduction case that isolates one variable at a time.",
      },
      {
        letter: "D",
        text: "Roll back to the previous Claude Code version immediately to confirm whether the issue is version specific.",
      },
      {
        letter: "E",
        text: "List the configured Model Context Protocol (MCP) servers and inspect server status to identify connection failures.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "CE", source_c: "CE", source_e: "CE" },
    explanations: {
      claude:
        "C (a minimal reproduction that changes one variable at a time) and E (running `claude mcp list` or `/mcp` to check server status and spot connection failures) are both evidence-based diagnostic steps. A is wrong because raising temperature just adds randomness and can hide the real cause. B skips local evidence collection, so support gets a ticket they can't act on. D jumps straight to a fix before any evidence shows the problem depends on the version.",
      source_e:
        "Discussion:\nSelected Answer: C,E - A minimal reproduction and MCP status inspection are foundational diagnostic actions because they produce direct, interpretable evidence. A minimal reproduction removes unrelated prompts, tools, settings, hooks, and repository state while changing one variable at a time. This determines whether the failure follows a particular configuration, server, command, model request, or project artifact. It also creates a reproducible evidence package if escalation later becomes necessary. MCP inspection addresses a common Claude Code failure domain. `claude mcp list` displays configured servers and their health states, including connected, authentication-required, pending-approval, and failed-to- connect conditions. `claude mcp get < name > ` provides server-specific details, while `/mcp` exposes status within an interactive session. These checks distinguish model behavior from transport, authentication, configuration, and workspace-trust failures. Increasing temperature reduces repeatability and introduces additional variation, making root-cause isolation more difficult. Filing a support ticket before collecting local evidence reverses the appropriate diagnostic sequence. An immediate rollback may eventually be used as a controlled version comparison, but it changes the environment before a baseline has been captured and is therefore not a primary toolkit action. Study Guide references/topics: [Managing and diagnosing MCP servers](https://docs.anthropic.com/en/docs /claude-code/mcp); minimal reproducible cases; controlled-variable troubleshooting; authentication and connection-state diagnostics.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 90,
    kind: "single",
    text: "A Claude Architect is reviewing a post-deployment performance report for an AI-assisted legal-document summarization system. The report includes these observations:\n\nAverage summarization time decreased from 47 minutes to 6 minutes per document.\n\nAssociates spend less time on summaries, but overall billable output has not measurably changed.\n\nInfrastructure costs increased by 22% because redundant retry logic generated additional API calls.\n\nSome summaries require attorney correction, adding an average of 8 minutes of review per document.\n\nWhich analysis correctly attributes each observation to the appropriate business-value pillar?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Observations 1 and 2 both indicate efficiency gains; Observation 3 is a solution-cost issue; Observation 4 is a performance-SLA issue.",
      },
      {
        letter: "B",
        text: "Observation 1 is a transformation outcome; Observation 2 is an efficiency gain; Observation 3 is a performance-SLA degradation; Observation 4 is a solution-cost issue.",
      },
      {
        letter: "C",
        text: "Observations 1 and 4 together indicate a net performance-SLA improvement; Observation 2 is a transformation gap; Observation 3 is a productivity drain from over-engineering.",
      },
      {
        letter: "D",
        text: "Observation 1 indicates an efficiency gain; Observation 2 shows that productivity has not yet been realized; Observation 3 is a solution-cost issue; Observation 4 is an efficiency loss that partially offsets Observation 1.",
      },
    ],
    rows: [],
    sources: { source_c: true },
    suggested: { claude: "D", source_c: "D" },
    explanations: {
      claude:
        "Cutting summarization time from 47 to 6 minutes is an efficiency gain. Associates spending less time with no change in billable output means the freed time hasn't become more output, so productivity isn't realized yet. Extra API calls from redundant retries raise infrastructure spend, which is a solution-cost issue. The 8 minutes of attorney correction is an efficiency loss that partly offsets the time saved. A calls Observation 2 an efficiency gain, B mislabels the cost and correction items, and C treats the retry costs as a productivity drain instead of a cost issue.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 91,
    kind: "single",
    text: "You are supporting an engineer whose newly added MCP server does not appear in their Claude Code session. Which diagnostic step should be tried first?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Disable every MCP server in the configuration to isolate the issue, removing all tool access rather than confirming whether the new server is registered.",
      },
      {
        letter: "B",
        text: "Switch the team to a different Claude product family unrelated to the existing workflow, abandoning the current configuration rather than diagnosing the registration issue.",
      },
      {
        letter: "C",
        text: "Verify the MCP server is registered using the listing command, then reconnect the session if needed, since configuration changes typically require a restart to take effect.",
      },
      {
        letter: "D",
        text: "Reinstall the developer's operating system from scratch, discarding all local configuration and tool state before attempting any targeted diagnostic steps.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "C", source_c: "C", source_e: "C" },
    explanations: {
      claude:
        "Start with the least disruptive check. Run `claude mcp list` (or `/mcp` inside a session) to confirm the server is registered in the expected scope and to see its connection status. Then restart or reconnect the session, because Claude Code loads MCP config when a session starts. Option A disables all your other tools without checking whether the new server is registered. Options B and D throw away the setup instead of finding the cause.",
      source_e:
        "Discussion:\nSelected Answer: C - The first diagnostic action must establish whether Claude Code has loaded the MCP server configuration and whether it can connect to the registered endpoint. The official management command is claude mcp list; within Claude Code, /mcp can also be used to inspect server status. The listing distinguishes registered and connected servers from configurations that require authentication, approval, or connection troubleshooting. Connect Claude Code to Tools via MCP If the server was added or its configuration changed after the current session began, reconnecting or restarting the relevant Claude Code session is a proportionate next step. This ensures that configuration state and available tool definitions are refreshed before more intrusive troubleshooting begins. If the server is listed but unhealthy, the engineer can then inspect it with claude mcp get < name > and investigate transport, command path, credentials, workspace approval, or endpoint connectivity. Options A, B, and D are operationally unsound because they discard working capabilities or environments before confirming the basic registration state. Disabling all MCP servers eliminates useful diagnostic comparisons; changing product families abandons the relevant configuration; reinstalling the operating system is grossly disproportionate and risks destroying evidence needed for diagnosis. Study Guide references/topics: Claude Code environment configuration; MCP registration; server-status inspection; session refresh; targeted operational troubleshooting.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 92,
    kind: "single",
    text: "You are a solution architect designing a Claude-based assistant with access to 60 internal tools across multiple business domains. Loading every tool definition on every request increases token usage and time to first response. Which design pattern best addresses this issue without sacrificing capability breadth?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Apply progressive tool discovery so a curated initial subset is exposed and additional tools are loaded on demand based on the task.",
      },
      {
        letter: "B",
        text: "Use a separate model call to summarize all 60 tool definitions before each user turn.",
      },
      {
        letter: "C",
        text: "Increase the maximum context length and load all 60 tool definitions on every request, accepting the higher token cost and latency as necessary for full capability.",
      },
      {
        letter: "D",
        text: "Hard-code a fixed set of five tools per request to reduce token usage, regardless of whether those tools are relevant to the current task.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "A", source_c: "A", source_e: "A" },
    explanations: {
      claude:
        "Progressive tool discovery means starting with a small, curated set of tools and loading the rest on demand, for example through a tool search or tool-loading mechanism. This cuts tokens and time to first response without losing access to any of the 60 tools. B adds an extra model call on every turn and loses detail from the tool schemas. C ignores the problem: it keeps paying the cost and latency, and too many tools can also make tool selection worse. D reduces tokens but loses capability, because it gives the model tools that may not fit the task.",
      source_e:
        "Discussion:\nSelected Answer: B (Official upstream Suggested Answer)",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 93,
    kind: "multi",
    text: "The compliance team at a firm has approved a Claude Skill that generates client-facing investment summaries. The Skill includes the firm’s required disclaimers and prohibited-language list. A product manager has asked whether additional guardrails are needed at the application layer or whether the Skill alone is sufficient.\n\nWhich two guardrail responsibilities should remain at the application layer rather than the Skill? (Select two.) \n\nEach correct answer presents part of the solution.",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Log every generated summary to the firm's compliance audit trail for retention.",
      },
      {
        letter: "B",
        text: "Verify the requesting user is authorized to generate investment summaries at all.",
      },
      {
        letter: "C",
        text: "Format output sections according to the firm's standardized house style guidelines.",
      },
      {
        letter: "D",
        text: "Apply the disclaimer template that the compliance team has standardized firm-wide.",
      },
      {
        letter: "E",
        text: "Apply the prohibited-language list that the compliance team maintains and updates.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "AB", source_c: "AB", source_e: "AB" },
    explanations: {
      claude:
        "Authorization (B) and compliance audit logging (A) are deterministic controls that must be enforced by the application no matter how the model behaves. Authorization has to happen before Claude or the Skill is invoked, and audit retention must reliably capture every output, which a prompt-driven Skill can't guarantee. House style (C), disclaimers (D) and the prohibited-language list (E) are content-generation guidance, which is what the Skill packages.",
      source_e:
        "Discussion:\nSelected Answer: A,B - Authorization and compliance logging must remain enforceable application-layer controls. Option B requires the application to authenticate the requester, resolve the user's role and entitlements, and deny the operation when the user lacks authority. A Skill can instruct Claude how to behave, but it is not a reliable security boundary and cannot replace identity-based access control enforced by the surrounding system. Option A similarly belongs at the application layer. The application must create an authoritative audit event containing the requester, timestamp, Skill and model version, relevant input or content identifiers, generated output, review status, and retention classification. Audit evidence cannot depend on whether the model remembers or chooses to invoke a logging instruction. Options C, D, and E describe reusable generation behavior that appropriately belongs within the approved Skill: house style, the standardized disclaimer, and the prohibited-language policy. The application may still validate their presence after generation, but the Skill remains the primary reusable content package. The correct architecture separates behavioral guidance from deterministic enforcement. Skills supply domain instructions and templates; the application enforces identity, authorization, audit retention, data access, output validation, and consequential-action controls. Study Guide references/topics: Skills versus application controls; authentication; authorization; compliance logging; deterministic guardrails; policy enforcement boundaries.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 94,
    kind: "single",
    text: "You are supporting an EU-based deployment with GDPR obligations. Which combination of measures best supports the deployment's GDPR posture?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Enterprise-tier deployment with a signed Data Processing Addendum, defined data-retention configuration, redaction of personal data not needed for the task, and documented data-subject rights handling.",
      },
      {
        letter: "B",
        text: "Disabling all data-retention configuration, redaction controls, and data-subject-rights handling to simplify the deployment.",
      },
      {
        letter: "C",
        text: "Using a personal Claude account tier for processing EU personal data at scale, with no signed Data Processing Addendum and no documented data-subject-rights handling procedure.",
      },
      {
        letter: "D",
        text: "Pasting full EU personal data into every prompt to “give Claude complete context” without considering purpose limitation, data minimization, or the organization's Data Processing Addendum obligations.",
      },
    ],
    rows: [],
    sources: { source_c: true },
    suggested: { claude: "A", source_c: "A" },
    explanations: {
      claude:
        "Option A brings together the controls GDPR expects. An enterprise tier with a signed Data Processing Addendum sets up the processor relationship (Art. 28). Defined data retention supports storage limitation, redacting personal data the task doesn't need supports data minimization, and a documented process for data-subject rights covers requests to access or delete data. Option B removes those controls. Option C uses a personal account tier with no DPA and no rights process. Option D breaks purpose limitation and data minimization.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 95,
    kind: "multi",
    text: "You are reviewing instrumentation in a multi-agent system. Which two findings constitute valid observability gaps in the instrumentation? (Select two.) Each correct answer presents a complete solution.",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Trace spans for each agent step are exported to the shared distributed-tracing backend.",
      },
      {
        letter: "B",
        text: "Latency and token usage on every span are emitted to the central metrics pipeline.",
      },
      {
        letter: "C",
        text: "Tool-call payloads and outcomes are recorded with redaction applied to known sensitive fields.",
      },
      {
        letter: "D",
        text: "Model identity and version on each turn are not recorded with the turn artifacts.",
      },
      {
        letter: "E",
        text: "Request-scoped correlation identifiers do not propagate across agent and tool calls.",
      },
    ],
    rows: [],
    sources: { source_c: true },
    suggested: { claude: "DE", source_c: "DE" },
    explanations: {
      claude:
        "D is a gap: if the model identity and version aren't recorded with each turn, you can't tell whether a change in behavior came from a model update, and you can't reproduce or compare runs. E is a gap: if correlation IDs aren't passed along through agent and tool calls, you can't link the spans from one request into a full trace across the multi-agent system. A, B and C describe good practices that are already in place: spans are exported centrally, latency and token metrics are emitted, and tool payloads are logged with redaction. None of them is a gap.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 96,
    kind: "single",
    text: "When communicating an architectural decision to a security and compliance reviewer, which content set is most aligned with that audience's primary concerns?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Feature delivery schedule, roadmap dependencies, and scope boundaries for the product manager.",
      },
      {
        letter: "B",
        text: "Implementation timeline, component interfaces, and deployment sequence for the engineering team.",
      },
      {
        letter: "C",
        text: "Threat model, control mappings, residual-risk acceptance criteria, and audit traceability.",
      },
      {
        letter: "D",
        text: "Decision rationale, business outcomes, and high-level risk summary for executive review.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "C", source_c: "C", source_e: "C" },
    explanations: {
      claude:
        "A security and compliance reviewer mainly needs to know which threats were considered, how controls map to the required frameworks or policies, what residual risk is left and who accepts it, and whether the decision can be traced for audit. Option C covers all of these. Option A is written for a product manager, B for engineers who will build it, and D for executives who want business outcomes and a high-level risk summary. None of those three give the control-level detail a compliance review needs.",
      source_e:
        "Discussion:\nSelected Answer: C - Security and compliance reviewers must determine whether material threats have been identified, whether required controls address those threats, how remaining exposure will be accepted, and whether the decision can be demonstrated during an audit. Option C supplies exactly that evidence. The threat model establishes protected assets, trust boundaries, adversaries, attack paths, and likely failure modes. Control mappings connect technical and procedural safeguards to organizational policies, regulatory requirements, and assurance frameworks. Residual-risk acceptance criteria define which risks may remain after mitigation, who has authority to accept them, and when further treatment is mandatory. Audit traceability connects requirements and decisions to implementation evidence, evaluations, approvals, logs, and operational monitoring. Option A is designed primarily for product management. Option B addresses engineering planning and execution. Option D is appropriate for an executive sponsor who requires business justification and a concise risk summary but normally does not perform detailed control verification. Audience adaptation should not alter the architectural decision itself. It changes the depth, terminology, evidence, and ordering used to communicate the decision. Security and compliance reviewers require verifiable control evidence rather than only schedule, implementation, or business-level summaries. Study Guide references/topics: Audience-specific communication; threat modeling; compliance control mapping; residual-risk acceptance; audit evidence; architectural decision traceability.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 97,
    kind: "single",
    text: "You are defining when to introduce a project subagent versus relying on Claude Code's general capabilities. Which scenario most directly justifies a dedicated subagent?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "The team has a recurring specialized task, such as database schema review, that requires a focused system prompt, narrow tool permissions, and a specific model selection across many sessions.",
      },
      {
        letter: "B",
        text: "The team has a one-time ad hoc question that will not recur and does not require a focused system prompt, narrow tool permissions, or dedicated model selection.",
      },
      {
        letter: "C",
        text: "The team has no recurring specialized tasks and uses Claude Code only for isolated general-purpose work that does not justify a dedicated system prompt or tool scope.",
      },
      {
        letter: "D",
        text: "The team wants every Claude Code interaction to use the same generic system prompt with no task-specific specialization, narrow tool permissions, or dedicated model selection.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "A", source_c: "A", source_e: "A" },
    explanations: {
      claude:
        "A project subagent (.claude/agents/*.md) is worth it for a recurring, specialized task. It packages a focused system prompt, a limited tool allowlist and a chosen model so they can be reused across many sessions, and database schema review is a good example. B is a one-time question, so a subagent adds overhead for no benefit. C has no recurring specialized work to package. D explicitly rejects specialization, so no subagent is needed.",
      source_e:
        "Discussion:\nSelected Answer: A - A dedicated subagent is justified when specialization is recurring and operationally valuable. Option A allows the team to encode a database-review role once, including its system prompt, triggering description, permitted tools, model, and review criteria. This improves consistency across sessions, isolates specialized context, and applies least privilege by withholding unrelated capabilities. Anthropic's custom subagent documentation supports task-specific prompts, model selection, tool allowlists, permission modes, hooks, skills, and persistent memory. A one-time question does not justify the maintenance overhead of a reusable agent definition, while Options C and D explicitly provide no specialization requirement. The subagent should also have clear invocation conditions, evaluation cases, ownership, and lifecycle review. Study Guide references/topics: Claude Code subagents; task specialization; context isolation; model routing; scoped permissions; reusable automation.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 98,
    kind: "single",
    text: "You are identifying signals that a deployment should re-enter design rather than continue iterating in place. Which signal most directly indicates the need for a new design cycle?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "A minor copy edit is requested in a customer-facing string within the existing UI, which can be handled as a localized content change without altering component responsibilities or contracts.",
      },
      {
        letter: "B",
        text: "A dashboard alert threshold needs a small numerical adjustment to reduce false-positive noise, which can be handled as an operational configuration change without a new design cycle.",
      },
      {
        letter: "C",
        text: "A runbook step requires a clarification edit to improve on-call guidance accuracy, which can be handled as a documentation update without changes to component responsibilities or core contracts.",
      },
      {
        letter: "D",
        text: "The system's current architecture cannot meet the new requirements without changes to component responsibilities or core contracts.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "D", source_c: "D", source_e: "D" },
    explanations: {
      claude:
        "A new design cycle is needed when the current architecture can't meet the new requirements unless component responsibilities or core contracts change. Small tweaks inside the existing design won't fix that. Options A (a copy edit), B (adjusting an alert threshold) and C (clarifying a runbook step) are all small changes to content, settings or documentation. None of them touches responsibilities or contracts, so you can keep iterating in place.",
      source_e:
        "Discussion:\nSelected Answer: D - A new design cycle is warranted when the required change crosses an architectural boundary. Option D explicitly states that the existing architecture cannot satisfy the new requirements without redistributing component responsibilities or altering core contracts. Such changes may affect service ownership, orchestration, data flows, integration interfaces, security boundaries, failure handling, evaluation strategy, and operational accountability. They therefore require renewed discovery, impact analysis, design review, stakeholder approval, and regression planning. Options A, B, and C are localized maintenance activities. Clarifying a runbook improves operational documentation but does not change the deployed system's structure. Adjusting an alert threshold is a controlled operational tuning activity, provided the change remains within established monitoring policy. Editing customer-facing copy is similarly confined to the presentation or content layer. None of these changes inherently invalidates component contracts or architectural assumptions. An architect should distinguish between iteration within an approved design and evidence that the design itself no longer supports the required outcome. Re-entering design for every minor adjustment creates unnecessary governance overhead; continuing local iteration after architectural assumptions have failed creates unmanaged technical and operational risk. Option D is the only signal that establishes a structural incompatibility. Study Guide references/topics: Lifecycle feedback loops; design re-entry criteria; architectural significance; component responsibilities; interface contracts; controlled operational iteration.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 99,
    kind: "multi",
    text: "You are rolling out monitoring for a Claude-based deployment and must complete the specification steps before instrumenting the deployment. Which two steps must be completed BEFORE instrumenting the deployment to emit metrics and traces? (Select two.) Each correct answer presents part of the solution.",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Define the metrics and the slices the deployment will monitor across normal and adversarial traffic.",
      },
      {
        letter: "B",
        text: "Tune the alert thresholds based on observed normal-state distributions to reduce false positives.",
      },
      {
        letter: "C",
        text: "Define the service-level objectives (SLOs) and the error budgets the deployment will be held to.",
      },
      {
        letter: "D",
        text: "Build the dashboards that surface metrics across slices at the cadence the team operates on.",
      },
      {
        letter: "E",
        text: "Document the dashboards, alerts, and runbooks for the on-call rotation that will respond.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "AC", source_c: "AC", source_e: "AC" },
    explanations: {
      claude:
        "Before instrumenting, you must specify what you'll measure. That means defining the metrics and slices across normal and adversarial traffic (A) and the SLOs and error budgets those metrics are judged against (C). Tuning thresholds (B) needs observed normal-state data, which only exists after instrumentation. Dashboards (D) need metrics being emitted. Documenting dashboards, alerts and runbooks (E) is a later operational step.",
      source_e:
        "Discussion:\nSelected Answer: A,C - Instrumentation must be driven by an explicit measurement specification. The team must first define the metrics and evaluation slices required to detect performance, cost, quality, safety, or reliability failures. Slices should include representative traffic, adversarial inputs, user segments, tools, and relevant content categories. SLOs and error budgets must also be established before instrumentation because they determine required measurements, aggregation windows, and acceptable failure levels. Alert thresholds cannot be tuned until normal-state data has been collected. Dashboards and on-call documentation depend on the final metric definitions and observed operational behavior. Anthropic supports metrics, event, and trace export through OpenTelemetry, but telemetry is useful only when tied to measurable success and operating objectives. Claude Code monitoring",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 100,
    kind: "multi",
    text: "You are integrating Claude Code into a team workflow and must complete the design and configuration steps before piloting the integrated workflow with a small group. Which two steps must be completed BEFORE piloting the integrated workflow? (Select two.) Each correct answer presents part of the solution.",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Document the integrated workflow with handoff criteria, permission boundaries, and on-call runbooks.",
      },
      {
        letter: "B",
        text: "Identify the workflow steps where AI-assisted tooling adds value and where human authority must remain.",
      },
      {
        letter: "C",
        text: "Negotiate the workflow change with affected teams and obtain formal sign-off from each manager.",
      },
      {
        letter: "D",
        text: "Iterate the integrated workflow based on pilot findings before broader rollout to the team.",
      },
      {
        letter: "E",
        text: "Configure the project-scope MCP servers, permissions, subagents, and persistent project context.",
      },
    ],
    rows: [],
    sources: { source_c: true },
    suggested: { claude: "BE", source_c: "BE" },
    explanations: {
      claude:
        "The question asks for the design and configuration steps. B is the design step: decide where AI-assisted tooling adds value and where people must keep authority. E is the configuration step: set up project-scope MCP servers, permissions, subagents and persistent project context so the pilot is consistent. D comes after the pilot because it uses pilot findings. A's full runbooks should be written once the workflow is settled after the pilot. C's formal sign-off from every manager is unnecessary for a small pilot.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 101,
    kind: "single",
    text: "You are preparing a HIPAA-eligible deployment for a healthcare customer. Which configuration supports HIPAA compliance using Anthropic-offered tools?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Claude Free with no contractual addendum, since consumer products meet HIPAA requirements out of the box.",
      },
      {
        letter: "B",
        text: "Claude Enterprise with a signed Business Associate Agreement, Zero Data Retention enabled, and audit logging configured for compliance tracking.",
      },
      {
        letter: "C",
        text: "Disabling all audit logging so that no PHI is recorded in any log store, on the assumption that the absence of logs satisfies HIPAA requirements without a signed BAA.",
      },
      {
        letter: "D",
        text: "An ad-hoc personal Claude account used by individual clinicians for PHI-related tasks, with no Business Associate Agreement, no Zero Data Retention, and no audit logging configured.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "B", source_c: "B", source_e: "B" },
    explanations: {
      claude:
        "To be HIPAA-eligible, the customer needs a signed Business Associate Agreement on an eligible commercial or enterprise offering. Zero Data Retention and audit logging add safeguards on top of that. A and D are wrong because consumer or personal accounts have no BAA, so using them for PHI is not compliant. C is wrong because turning off logs does not replace a BAA, and HIPAA actually expects audit controls to be in place.",
      source_e:
        "Discussion:\nSelected Answer: B - Option B is the only configuration establishing the contractual, data-handling, and audit foundations needed for a HIPAA-eligible deployment. Anthropic requires an eligible commercial organization to activate the HIPAA-ready configuration and accept a Business Associate Agreement. A standard Enterprise subscription is not automatically covered merely because it is an enterprise product. Anthropic BAA Guidance Zero Data Retention may be required for particular covered services, including eligible Claude Code configurations, and is enabled per organization for qualified accounts. Audit logging supports access review, configuration monitoring, incident investigation, and compliance evidence. Anthropic provides audit logs for Enterprise organizations. Claude Code Legal and Compliance , Access Audit Logs Options A and D use consumer or personal accounts without the required contractual framework. Option C incorrectly treats the elimination of audit evidence as a substitute for a BAA and compliant configuration. The signed BAA remains the authoritative source for covered products and features. The customer must also configure access control, minimum-necessary data use, workforce policies, retention, integrations, incident response, and vendor-risk controls. The configuration supports compliance; it does not independently guarantee it. Study Guide references/topics: HIPAA readiness; BAA; ZDR; PHI handling; audit logging; eligible services; shared compliance responsibility.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 102,
    kind: "multi",
    text: "You are listing characteristics of strong architectural-decision communication. Which two characteristics belong on the list? (Select two.) Each correct answer presents a complete solution.",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Ownership and review cadence for revisiting the decision when conditions or assumptions change.",
      },
      {
        letter: "B",
        text: "Distribution to a standing review forum with mandatory attendance from senior engineering leaders.",
      },
      {
        letter: "C",
        text: "Omission of rejected alternatives to keep the decision document focused and concise for readers.",
      },
      {
        letter: "D",
        text: "Alternatives considered along with the criteria that were used to evaluate each alternative.",
      },
      {
        letter: "E",
        text: "Use of a consistent template across the team to standardize the visual presentation of decisions.",
      },
    ],
    rows: [],
    sources: { source_c: true },
    suggested: { claude: "AD", source_c: "AD" },
    explanations: {
      claude:
        "The two that belong are A and D. A strong decision record lists the alternatives that were considered and the criteria used to judge each one (D), so readers can see why the choice was made. It also names an owner and sets a review schedule (A), so the decision gets revisited when conditions or assumptions change. C is the opposite of good practice, because dropping rejected alternatives hides the reasoning. B is about meetings and attendance rather than the content of the communication, and E only standardizes how decisions look, without improving the reasoning they convey.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 103,
    kind: "single",
    text: "You are integrating Claude Code into a workflow that runs against a production database. Which guardrail design most directly preserves safety on data-modifying operations?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Allow Claude Code to write directly to the production database without subagent scoping, read-only credential defaults, or human confirmation gates on data-modifying operations.",
      },
      {
        letter: "B",
        text: "Configure the database MCP server with a fully privileged credential that can perform any read or write operation, and allow all operations to proceed without explicit human confirmation.",
      },
      {
        letter: "C",
        text: "Disable all logging and auditing on database operations through the MCP server to reduce alert noise, removing the observability needed to detect unintended data modifications.",
      },
      {
        letter: "D",
        text: "Configure the database MCP server with a read-only credential by default, restrict the subagent's tool list to read-only operations, and require explicit human confirmation on any operation that would modify data.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "D", source_c: "D", source_e: "D" },
    explanations: {
      claude:
        "D layers defense in depth. A read-only credential limits what can go wrong at the database itself. Restricting the subagent to read-only tools limits what Claude can even try. A human confirmation gate catches any change to data before it runs. A and B remove these controls and allow unrestricted writes. C removes the logging and auditing needed to spot unintended changes.",
      source_e:
        "Discussion:\nSelected Answer: D - Option D applies three complementary controls. First, a read-only database credential creates an authorization boundary outside the model; prompt instructions alone cannot convert that credential into write access. Second, restricting the subagent's tool list reduces capability exposure by preventing the agent from selecting unrelated or unnecessarily privileged operations. Third, explicit human confirmation creates a deliberate approval gate before any exceptional data-changing action is executed. This is defense in depth. If Claude misinterprets a request or processes malicious instructions from untrusted content, the restricted credential and tool configuration limit the available action surface. Human review then protects operations with potentially irreversible production consequences. Logging and audit trails should remain enabled to record the actor, request, tool call, approval, affected records, and outcome. Anthropic documents that Claude Code begins with read-only permissions in Manual mode and requests approval for actions that modify the environment. Its permission system also supports granular allow, ask, and deny controls for MCP tools and subagents. Claude Code Security , Configure Permissions Options A and B eliminate least privilege and approval boundaries. Option C removes essential detection and forensic evidence. Study Guide references/topics: Production database safety; least privilege; read-only defaults; MCP permissions; subagent scoping; human confirmation; auditability.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 104,
    kind: "multi",
    text: "You are building an evaluation pipeline for a Claude-based deployment and must complete the specification steps before running the deployment against the dataset. Which two steps must be completed BEFORE running the deployment against the evaluation dataset? (Select two.) Each correct answer presents part of the solution.",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Publish the aggregated metrics to a dashboard and gate releases on threshold checks.",
      },
      {
        letter: "B",
        text: "Curate and label the evaluation dataset to match the defined slices.",
      },
      {
        letter: "C",
        text: "Review failure cases with subject matter experts to refine the scoring rubric.",
      },
      {
        letter: "D",
        text: "Define the metrics and slices the framework will report across representative, edge, and adversarial cases.",
      },
      {
        letter: "E",
        text: "Score the deployment outputs against the reference labels and compute aggregate metrics.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "BD", source_c: "BD", source_e: "BD" },
    explanations: {
      claude:
        "The specification work has to come before the run. First you define the metrics and the slices (representative, edge and adversarial cases) (D). Then you curate and label a dataset that matches those slices (B). Scoring outputs (E), reviewing failures with subject matter experts (C), and publishing metrics or gating releases (A) all depend on deployment outputs, so they can only happen after the run.",
      source_e:
        "Discussion:\nSelected Answer: B,D - The evaluation specification must exist before inference begins. Option D defines what the evaluation will measure and how results will be segmented. Representative cases measure normal workload performance, edge cases test boundary behavior, and adversarial cases examine safety, security, or robustness under hostile inputs. Option B then supplies the correctly curated and labeled dataset corresponding to those slices. Labels, expected outcomes, grading rubrics, provenance, and dataset versions must be established before the deployment generates outputs. Otherwise, evaluators risk modifying criteria after seeing results and introducing confirmation bias. Anthropic defines an evaluation as an input combined with grading logic used to measure success. Its evaluation guidance distinguishes tasks, trials, graders, traces, outcomes, and the harness that runs and aggregates them. Demystifying Evals for AI Agents Option E occurs after model execution because outputs must exist before they can be scored. Option A follows scoring and aggregation. Option C is an iterative improvement step performed after failure cases become available, although rubric calibration may also be conducted on separate development data. Study Guide references/topics: Evaluation specification; metrics and slices; representative and adversarial datasets; labeling; scoring; aggregation; release gates.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 105,
    kind: "multi",
    text: "You are rolling out a standardized Claude Code configuration to an engineering team and must complete the planning steps before piloting the configuration. \n\nWhich two steps must be completed BEFORE piloting the configuration with a small group of engineers? \n\n(Select two.) Each correct answer presents part of the solution.",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Define the project-scope baseline covering Model Context Protocol (MCP) servers, permission rules, and subagents.",
      },
      {
        letter: "B",
        text: "Onboard every engineer in the organization to the new configuration through mandatory training sessions.",
      },
      {
        letter: "C",
        text: "Roll out the stabilized configuration to additional teams with documentation and a defined support channel",
      },
      {
        letter: "D",
        text: "Identify the team workflows, security boundaries, and which decisions belong to managed configuration versus project scope.",
      },
      {
        letter: "E",
        text: "Iterate the configuration based on the pilot findings and stabilize the baseline before broader rollout.",
      },
    ],
    rows: [],
    sources: { source_c: true },
    suggested: { claude: "AD", source_c: "AD" },
    explanations: {
      claude:
        "Before the pilot, you first identify the team's workflows and security boundaries, and decide which settings go in managed configuration versus project scope (D). You then define the project-scope baseline for MCP servers, permission rules and subagents (A). E depends on pilot findings, so it comes after the pilot. B (training everyone) and C (rolling out to more teams) belong to the broader rollout after the configuration has stabilized.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 106,
    kind: "single",
    text: "A healthcare organization is evaluating two Claude-powered AI architectures for a clinical documentation assistant. Architecture X produces higher output quality scores but costs $0.18 per documentation session and averages 4.2 seconds per response. Architecture Y scores slightly lower on quality metrics but costs $0.09 per session and averages 2.1 seconds per response. The stated SLA requires responses under 3 seconds, and the annual volume is projected at 2 million documentation sessions.\n\n Which evaluation approach correctly applies business value pillar analysis to this decision?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Select Architecture Y based solely on the 50% cost reduction, since solution cost is the most important value pillar in healthcare budget-constrained environments.",
      },
      {
        letter: "B",
        text: "Select Architecture X because the higher quality scores justify the cost premium, and any SLA gap can be addressed through infrastructure optimization after deployment.",
      },
      {
        letter: "C",
        text: "Eliminate Architecture X on SLA grounds, then evaluate Architecture Y against the efficiency and solution cost pillars by calculating annual cost difference and assessing whether the quality delta materially impacts clinical workflow productivity.",
      },
      {
        letter: "D",
        text: "Recommend a hybrid approach using Architecture X for complex cases and Architecture Y for routine cases, without additional analysis, since this preserves quality where it matters most.",
      },
    ],
    rows: [],
    sources: { source_c: true },
    suggested: { claude: "C", source_c: "C" },
    explanations: {
      claude:
        "The 3-second SLA is a firm requirement, so Architecture X (4.2s) is ruled out first. Y is then judged on solution cost (saves $0.09 × 2M = $180K a year) and efficiency (whether its slightly lower quality slows clinical work). A decides on cost alone and ignores the other factors. B ignores the SLA and assumes speed can be fixed after launch. D is a hybrid with no analysis that still sends some traffic to the SLA-breaking architecture.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 107,
    kind: "single",
    text: "You are explaining the precedence of Claude Code configuration scopes to the team. Which precedence ordering, from highest to lowest, is correct?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Local > managed > user > command-line arguments > project",
      },
      {
        letter: "B",
        text: "Project > user > managed > local > command-line arguments",
      },
      {
        letter: "C",
        text: "Managed > command-line arguments > local > project > user",
      },
      {
        letter: "D",
        text: "User > project > local > command-line arguments > managed",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "C", source_c: "C", source_e: "C" },
    explanations: {
      claude:
        "The Claude Code docs give this precedence order: managed (enterprise policy) settings come first and can't be overridden. Next are command-line arguments, then local project settings (.claude/settings.local.json), then shared project settings (.claude/settings.json), and last user settings (~/.claude/settings.json). The other options get this wrong. Some put managed settings near the bottom even though they're meant to be enforced. Others put user settings above project or local settings, but more specific scopes are supposed to override broader ones.",
      source_e:
        "Discussion:\nSelected Answer: C - The correct general precedence is managed configuration, command-line arguments, local configuration, project configuration, and then user configuration. Managed configuration has the highest authority because it contains centrally administered organizational and compliance controls that ordinary engineers must not be able to override. Command-line arguments provide temporary session-level overrides where the relevant setting permits them. Local settings apply to one user within a specific repository and take precedence over the shared project configuration. Project settings apply to every contributor using that repository and override general user preferences. User settings form the lowest tier because they provide personal defaults across projects and apply only when no higher-precedence source supplies a value. Anthropic documents this order explicitly: managed, command line, local, project, and user. It also notes that permission rules may merge rather than behave as simple scalar overrides, and certain security-sensitive keys have specialized precedence behavior. Claude Code Configuration Scopes The ordering allows personal customization without permitting it to defeat repository conventions or centrally mandated security requirements. Architects must still examine the merge behavior of the individual configuration property rather than assuming every array or permission rule is replaced wholesale. Study Guide references/topics: Claude Code configuration; scope precedence; managed policies; local overrides; project settings; user defaults.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 108,
    kind: "multi",
    text: "A Claude architect is leading the discovery phase for a new AI-powered customer service solution. Which two activities are characteristic of structured discovery and requirement gathering for a Claude-based deployment? (Select two.)",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Facilitating stakeholder workshops to surface latency, accuracy, and compliance constraints before scoping begins.",
      },
      {
        letter: "B",
        text: "Selecting the Claude model tier based on the architect's prior project experience before stakeholder input is collected.",
      },
      {
        letter: "C",
        text: "Generating an initial prototype and iterating based on user reaction rather than written requirements.",
      },
      {
        letter: "D",
        text: "Documenting explicit success criteria and failure thresholds that will gate production deployment.",
      },
      {
        letter: "E",
        text: "Deferring constraint documentation until the integration design phase to avoid scope creep.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "AD", source_c: "AD", source_e: "AD" },
    explanations: {
      claude:
        "The answer is A and D. Structured discovery means drawing out constraints such as latency, accuracy and compliance from stakeholders before scoping (A). It also means writing down measurable success criteria and failure thresholds that must be met before production deployment (D). B is wrong because it picks a model tier before collecting any requirements. C skips written requirements in favor of building a prototype first. E delays constraint documentation, which is the opposite of good discovery and leads to rework later.",
      source_e:
        "Discussion:\nSelected Answer: A,D - Structured discovery begins by eliciting constraints from the people who own the business outcome, operate the process, manage risk, and will use or support the deployed system. Stakeholder workshops in Option A identify measurable expectations concerning accuracy, latency, throughput, cost, privacy, compliance, escalation, and acceptable failure behavior before the solution is scoped. Option D converts those expectations into production gates. Success criteria must be explicit enough to evaluate empirically, while failure thresholds must determine when the design requires remediation, human review, or rejection. Anthropic's evaluation guidance states that successful LLM applications begin with defined success criteria and evaluations that measure performance against them. It characterizes strong criteria as specific, measurable, achievable, and relevant. Define Success Criteria and Build Evaluations Option B prematurely selects a model before the workload profile is known. Option C can supplement discovery, but reaction-driven prototyping cannot replace documented requirements and acceptance criteria. Option E postpones essential constraints until architectural commitments may already have been made. The discovery output should create traceability from stakeholder objectives to requirements, evaluation metrics, architecture decisions, and deployment gates. Study Guide references/topics: Structured discovery; stakeholder workshops; nonfunctional requirements; success criteria; failure thresholds; production readiness gates.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 109,
    kind: "classification",
    text: "You are classifying token-management tactics by where each tactic applies in the request lifecycle: 'Input Preparation,' 'Prompt Construction,' or 'Output Handling.'",
    images: [],
    choices: [],
    rows: [
      {
        letter: "A",
        text: "Persist the validated output for downstream consumption and audit",
        options: [],
      },
      {
        letter: "B",
        text: "Order the prompt sections so cacheable content sits before per-request content",
        options: [],
      },
      {
        letter: "C",
        text: "Summarize prior conversation history when full history is no longer needed",
        options: [],
      },
      {
        letter: "D",
        text: "Validate the model's structured output against the expected schema",
        options: [],
      },
      {
        letter: "E",
        text: "Move stable repeated content into a cacheable prefix at the head of the prompt",
        options: [],
      },
      {
        letter: "F",
        text: "Trim retrieved passages to spans relevant to the user's question",
        options: [],
      },
    ],
    sources: { source_c: true, source_e: true },
    suggested: {
      claude: {
        A: "Output Handling",
        B: "Prompt Construction",
        C: "Input Preparation",
        D: "Output Handling",
        E: "Prompt Construction",
        F: "Input Preparation",
      },
      source_c: {
        A: "Output Handling",
        B: "Prompt Construction",
        C: "Input Preparation",
        D: "Output Handling",
        E: "Prompt Construction",
        F: "Input Preparation",
      },
      source_e:
        "Output Handling | Prompt Construction | Input Preparation | Output Handling | Prompt Construction | Input Preparation",
    },
    explanations: {
      claude:
        "Summarizing history (C) and trimming retrieved passages (F) make the source material smaller before the prompt is built, so they are Input Preparation. Ordering sections so cacheable content comes first (B) and moving stable content into a cacheable prefix (E) decide the prompt's layout, so they are Prompt Construction. Checking the output against the schema (D) and saving the validated result (A) happen after the model responds, so they are Output Handling.",
      source_e:
        "Hotspot Solution:\n| Token-Management Tactic | Request Lifecycle Stage |\n| :--- | :--- |\n| **Persist the validated output for downstream consumption and audit** | **Output Handling** |\n| **Order prompt sections so cacheable content appears before per-request content** | **Prompt Construction** |\n| **Summarize prior conversation history when full history is no longer needed** | **Input Preparation** |\n| **Validate the model's structured output against the expected schema** | **Output Handling** |\n| **Move stable repeated content into a cacheable prefix at the beginning of the prompt** | **Prompt Construction** |\n| **Trim retrieved passages to spans relevant to the user's question** | **Input Preparation** |\n\n### Explanation:\n- Input preparation curates history and retrieved evidence before prompt assembly. Prompt construction structures ordering and cacheable prefixes. Output handling validates schemas and persists results after generation.\n\nDiscussion:\nSelected Answer: A\nInput preparation curates history and retrieved evidence before prompt assembly. Prompt construction structures ordering and cacheable prefixes. Output handling validates schemas and persists results after generation.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 110,
    kind: "single",
    text: "A customer support team has proposed delegating customer refund decisions to a Claude-driven workflow with no human review for refunds under 50 USD. The team's reasoning is that small refunds are low-risk and human review would erase the efficiency gain. Which Delegation-competency principle should guide your response?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Delegation should always include human review on every decision the workflow produces.",
      },
      {
        letter: "B",
        text: "Delegation scope should reflect the type of risk involved, not the transaction size alone.",
      },
      {
        letter: "C",
        text: "Delegation scope should be set primarily by maximizing efficiency gains across the workflow.",
      },
      {
        letter: "D",
        text: "Delegation should be avoided entirely wherever financial transactions occur in the workflow.",
      },
    ],
    rows: [],
    sources: { source_c: true },
    suggested: { claude: "B", source_c: "B" },
    explanations: {
      claude:
        "How much to delegate should depend on what kind of risk is involved, not just how much money is at stake. Small refunds can still carry real risk. Examples include fraud patterns repeated across many small claims, inconsistent or unfair treatment of customers, policy precedents, and how the customer is affected. These need to be weighed alongside the efficiency gain. Option A (review every decision) and option D (never delegate anything financial) are too rigid, and option C puts efficiency ahead of judging risk.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 111,
    kind: "single",
    text: "You are identifying inefficiency in a Claude Code workflow where each engineer manually re-explains the project's conventions and architecture in every session. Which adjustment most directly removes this inefficiency?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Forbid the use of Claude Code on the project entirely to avoid the session-initialization overhead, accepting that the team loses all AI-assisted development productivity for this codebase.",
      },
      {
        letter: "B",
        text: "Capture the project's conventions and architecture in a project-scoped CLAUDE.md (or equivalent persistent project-context file) committed to the repository, so each session loads it automatically.",
      },
      {
        letter: "C",
        text: "Tell each engineer to retype the project conventions and architecture context more quickly at the start of each session, reducing time lost without eliminating the repeated manual effort.",
      },
      {
        letter: "D",
        text: "Remove all documented project conventions and architectural standards so engineers have nothing to re-explain at session start, accepting the loss of consistency and shared coding standards.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "B", source_c: "B", source_e: "B" },
    explanations: {
      claude:
        "The best answer is B. A project-scoped CLAUDE.md committed to the repo loads into every Claude Code session automatically, and the whole team shares it. That gets rid of the repeated manual explanation at its source. C still leaves the repeated effort in place, just faster. A and D remove the overhead only by giving up something worse: AI-assisted productivity in A, and consistent coding standards in D.",
      source_e:
        "Discussion:\nSelected Answer: B - A project-scoped CLAUDE.md converts repeatedly supplied information into persistent, version-controlled context. Claude Code loads applicable CLAUDE.md instructions at session initialization, allowing architecture principles, coding conventions, build commands, repository structure, and verification requirements to be shared consistently across engineers. Anthropic explicitly recommends using CLAUDE. md for information that developers would otherwise explain repeatedly; concise and specific instructions provide stronger adherence. Committing the file also enables normal review and change-control practices. Option C reduces typing speed but preserves the underlying waste and inconsistency. Options A and D remove useful capability or governance rather than correcting the workflow. The implementation should periodically review the file for obsolete, conflicting, or unnecessarily verbose instructions. Study Guide references/topics: Claude Code project memory ; CLAUDE.md; persistent context; repository conventions; workflow standardization.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 113,
    kind: "multi",
    text: "You are compiling continuity practices that span the deployment lifecycle. Which two practices belong on the list? (Select two.) Each correct answer presents a complete solution.",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Maintain a stakeholder register and notify the listed parties at every phase transition event.",
      },
      {
        letter: "B",
        text: "Carry the evaluation framework and reference set forward across iterations rather than rebuilding each time.",
      },
      {
        letter: "C",
        text: "Archive every phase deliverable in long-term storage to preserve a record of what was produced.",
      },
      {
        letter: "D",
        text: "Capture lessons learned at the end of each phase and surface them as inputs to the next phase.",
      },
      {
        letter: "E",
        text: "Lock decisions made in early phases to prevent revisiting them as later phases begin.",
      },
    ],
    rows: [],
    sources: { source_c: true, source_e: true },
    suggested: { claude: "BD", source_c: "BD", source_e: "BD" },
    explanations: {
      claude:
        "B and D both carry knowledge forward from one phase or iteration to the next. B keeps the same evaluation framework and reference set across iterations, so results can be compared over time. D records lessons at the end of each phase and uses them as inputs to the next phase. A is about notifying people, not carrying knowledge forward. C only stores records and does not feed them into later work. E is wrong because locking early decisions stops later phases from improving on what was learned.",
      source_e:
        'Discussion:\nSelected Answer: B,D - Lifecycle continuity depends on preserving validated knowledge and feeding operational learning back into subsequent phases. Carrying the evaluation framework and reference set forward, as stated in Option B, creates a stable baseline across prompt changes, model migrations, retrieval adjustments, and architectural revisions. Rebuilding the evaluation system each time would undermine longitudinal comparison because changes in the test framework could be mistaken for changes in solution performance. Option D establishes the second essential continuity mechanism: lessons from discovery, design, implementation, deployment, and production monitoring become explicit inputs to the next phase. This closes the feedback loop and prevents recurring defects, invalid assumptions, and operational findings from being lost at organizational handoffs. Option A is overly mechanical. Stakeholders should receive communications relevant to their responsibilities and decision rights, not indiscriminate notifications at every transition. Option C confuses comprehensive archival with lifecycle continuity; retention must follow business, regulatory, security, and records- management requirements rather than an unconditional "archive everything" policy. Option E is directly contrary to iterative architecture. Decisions should be documented and governed, but material evidence or changed requirements must be allowed to reopen them. Study Guide references/topics: Lifecycle phases; evaluation continuity; reference datasets; feedback loops; lessons learned; decision records; iterative architecture governance.',
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 114,
    kind: "single",
    text: "You are comparing two configurations for an internal compliance Q & A assistant. Configuration X reduces top-k retrieval and uses a lighter model, lowering p95 latency by 38 percent while producing a measured 2 percent reduction in the accuracy benchmark. Configuration Y retains the existing top-k retrieval setting and heavier model, with unchanged p95 latency and no measurable change in accuracy. The deployment's stated priorities are accuracy first and latency second. Which configuration is the better recommendation?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Configuration X, because the 2 percent accuracy reduction falls within normal benchmark variance and is not a meaningful regression.",
      },
      {
        letter: "B",
        text: "Configuration Y, because the deployment's stated priority is accuracy first, and Configuration X produces a measured reduction in accuracy.",
      },
      {
        letter: "C",
        text: "Configuration X, because lower latency generally matters more than accuracy, regardless of the deployment's stated priorities.",
      },
      {
        letter: "D",
        text: "Configuration X, because a 38 percent latency improvement outweighs a 2 percent accuracy reduction as a general rule across compliance deployments.",
      },
    ],
    rows: [],
    sources: { source_e: true },
    suggested: { claude: "B", source_e: "B" },
    explanations: {
      claude:
        "The deployment puts accuracy first and latency second. That means you only trade accuracy for speed if accuracy stays the same, and Configuration X has a measured 2% accuracy drop. For a compliance assistant, wrong answers are expensive, so Y is the right pick. A says the drop is just noise, but the question calls it a measured reduction, so that is an unsupported guess. C and D rely on general rules that ignore the priorities this deployment has stated.",
      source_e:
        "Discussion:\nSelected Answer: B - Configuration Y is the appropriate recommendation because architectural optimization must follow the deployment's explicitly defined priorities and acceptance criteria. Accuracy is the primary requirement for this compliance assistant, and Configuration X introduces a measured two-percent accuracy regression. That reduction cannot be dismissed as ordinary benchmark variation unless repeated evaluation establishes that it is statistically insignificant. In a compliance workload, even a small accuracy decline can increase incorrect guidance, missed policy requirements, human-review effort, and regulatory exposure. Configuration Y preserves the established accuracy level while maintaining the current latency profile. Although its latency does not improve, latency is explicitly the secondary objective. Configuration X could be reconsidered only if further testing eliminates the accuracy regression or stakeholders formally approve a revised trade-off. Options C and D incorrectly impose a general preference for latency over the documented deployment priorities.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 118,
    kind: "single",
    text: "You are designing the prompt for a ticket-triage classifier with thirty well-defined categories and clear category descriptions in the prompt. Which technique is most appropriate as the starting point?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "a prompt that demands the model invent new categories when the supplied ones do not fit",
      },
      {
        letter: "B",
        text: "a chain-of-thought prompt for a routing decision that does not require multi-step reasoning",
      },
      {
        letter: "C",
        text: "a zero-shot prompt that specifies the categories with their descriptions and the required output format",
      },
      {
        letter: "D",
        text: "a prompt with no category descriptions, expecting the model to infer the category set",
      },
    ],
    rows: [],
    sources: { source_e: true },
    suggested: { claude: "C", source_e: "C" },
    explanations: {
      claude:
        "The categories are well defined and already described in the prompt, so the simplest approach to start with is a zero-shot prompt that lists the categories, their descriptions, and the exact output format. Add few-shot examples later only if evaluation shows a need. Option A makes the output unpredictable because the model could return labels outside your fixed set. Option B adds chain-of-thought cost and delay to a single routing decision that doesn't need multi-step reasoning. Option D removes the descriptions, which are the most useful guidance the model has, and forces it to guess the category set.",
      source_e:
        "Discussion:\nSelected Answer: C (Official upstream Suggested Answer)",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 119,
    kind: "multi",
    text: "The compliance team has authored a regulatory disclosure procedure that must be applied identically across customer service, sales, and onboarding workflows. The procedure changes when regulators issue updates, currently four to six times per year. You are designing how the procedure will be packaged for use by Claude across all three workflows. Which two design decisions should you include? (Select two.) Each correct answer presents part of the solution.",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Package the procedure as a Claude Skill owned directly by the compliance team.",
      },
      {
        letter: "B",
        text: "Embed the procedure text into each workflow's system prompt at integration time.",
      },
      {
        letter: "C",
        text: "Store the procedure in a shared retrieval corpus accessed by all three workflows.",
      },
      {
        letter: "D",
        text: "Have each workflow team rewrite the procedure for its own context.",
      },
      {
        letter: "E",
        text: "Reference the same Claude Skill from all three workflow integrations.",
      },
    ],
    rows: [],
    sources: { source_e: true },
    suggested: { claude: "AE", source_e: "AE" },
    explanations: {
      claude:
        "If the compliance team owns the procedure as a single Claude Skill (A), they can update it whenever regulators issue changes, without involving each workflow team. If all three workflows point to that same Skill (E), every workflow applies the procedure identically and picks up updates right away. Embedding the text in each system prompt (B) or having each team rewrite it (D) creates copies that drift apart and must be redeployed four to six times a year. A retrieval corpus (C) may return only pieces of the procedure, so it can't guarantee the full procedure is applied the same way every time.",
      source_e:
        "Discussion:\nSelected Answer: A,E - The procedure should have one authoritative implementation and one accountable owner. Packaging it as a compliance-owned Skill allows the instructions, examples, templates, and prohibited patterns to be maintained together. Referencing that same Skill from all three workflows ensures that updates propagate consistently without requiring separate prompt changes. Embedding copies in multiple system prompts or allowing workflow teams to rewrite the procedure creates configuration drift and inconsistent regulatory behavior. A retrieval corpus is appropriate for searchable reference material, but the requirement concerns a fixed operational procedure that Claude must follow, making a Skill the stronger abstraction. The Skill should be versioned, reviewed, tested, and released through a controlled publication process. Claude Code Skills",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 120,
    kind: "multi",
    text: "You are running a discovery engagement for a new Claude-based capability and must complete the requirements-gathering steps before validating with stakeholders. Which two steps must be completed BEFORE validating the captured requirements with stakeholders? (Select two.) Each correct answer presents part of the solution.",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Produce architecture decision records that capture the rationale for major design choices.",
      },
      {
        letter: "B",
        text: "Capture the business goals, success criteria, and the in-scope user population for the engagement.",
      },
      {
        letter: "C",
        text: "Document the consolidated requirements with traceability to the source stakeholder for each item.",
      },
      {
        letter: "D",
        text: "Schedule the rollout milestones and dependencies with engineering and product partners.",
      },
      {
        letter: "E",
        text: "Identify the non-functional constraints covering latency, cost, audit, data sensitivity, and regulatory needs.",
      },
    ],
    rows: [],
    sources: { source_e: true },
    suggested: { claude: "BE", source_e: "BE" },
    explanations: {
      claude:
        "The usual discovery order is: capture business goals, success criteria and user population (B); identify non-functional constraints like latency, cost, audit, data sensitivity and regulation (E); validate these with stakeholders; then document the consolidated requirements with traceability (C). C is a close call, but 'consolidated' points to the final record written after validation. Architecture decision records (A) and rollout milestones (D) are later design and delivery work, not requirements gathering.",
      source_e:
        "Discussion:\nSelected Answer: B,E - Requirements must first establish what the capability is expected to accomplish, who will use it, and which constraints bound the solution. Option B captures the business purpose, success criteria, and intended user population. Option E identifies critical non-functional requirements that will influence model selection, integration patterns, deployment boundaries, evaluation design, and operational controls. These inputs must exist before stakeholders can validate whether the captured requirements accurately represent their needs. Architecture decision records are produced after meaningful alternatives and design decisions exist. Detailed traceability is important but follows the initial elicitation and consolidation process. Rollout scheduling occurs later, after requirements and architecture have been validated. Anthropic likewise recommends defining measurable success criteria and empirical evaluation methods before optimizing prompts or finalizing the implementation. Anthropic: Prompt engineering overview",
    },
    confidence: { claude: "medium" },
    flags: {},
  },
  {
    id: 122,
    kind: "multi",
    text: "You are designing a human-in-the-loop validation workflow. Which two design elements belong in the workflow? (Choose two.) Each correct answer presents a complete solution.",
    images: [],
    choices: [
      {
        letter: "A",
        text: "capture of reviewer decisions as labeled data that feeds the evaluation set over time",
      },
      {
        letter: "B",
        text: "mandatory reviewer agreement with the model output to maintain consistent reviewer-model alignment",
      },
      {
        letter: "C",
        text: "aggregate reviewer throughput metrics published weekly to leadership for headcount planning",
      },
      {
        letter: "D",
        text: "uniform sampling of all model outputs to give every request an equal chance of review",
      },
      {
        letter: "E",
        text: "risk-stratified sampling that concentrates reviewer attention on low-confidence and high-impact outputs",
      },
    ],
    rows: [],
    sources: { source_e: true },
    suggested: { claude: "AE", source_e: "A" },
    explanations: {
      claude:
        "E is correct because risk-stratified sampling sends reviewers to low-confidence and high-impact outputs, where catching errors matters most. A is correct because saving reviewer decisions as labeled data keeps the evaluation set growing and improving over time. B is wrong because forcing reviewers to agree with the model makes the review pointless. C is about planning staff numbers and does not help validate outputs. D spreads review effort evenly, so it wastes time on easy, low-risk cases and under-samples the risky ones.",
      source_e:
        "Discussion:\nSelected Answer: AE (Official upstream Suggested Answer)",
    },
    confidence: { claude: "high" },
    flags: { source_e: "marks 1, question asks for two" },
  },
  {
    id: 123,
    kind: "single",
    text: "You are defining where human review must remain in a planned automated pipeline. Which placement reflects sound human-in-the-loop design?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Place a human reviewer only after the irreversible action has already executed, making the review a post-hoc audit rather than a meaningful pre-action check or approval gate.",
      },
      {
        letter: "B",
        text: "Place a human reviewer between the model's output and any high-impact, irreversible action, with explicit criteria for what the reviewer must check before approval.",
      },
      {
        letter: "C",
        text: "Place a human reviewer in the loop for a randomly selected sample of requests, without defining criteria for what the reviewer should check or which output categories require mandatory review.",
      },
      {
        letter: "D",
        text: "Remove all human review steps from the pipeline to maximize throughput, accepting that high-impact and irreversible actions will be taken without any human approval or oversight.",
      },
    ],
    rows: [],
    sources: { source_e: true },
    suggested: { claude: "B", source_e: "B" },
    explanations: {
      claude:
        "Human review is most useful as a pre-action gate. It belongs between the model's output and any high-impact, irreversible action, and the reviewer needs explicit criteria so the check is consistent and meaningful. A is wrong because review after an irreversible action can only audit the damage, not prevent it. C is wrong because random sampling with no criteria lets high-risk outputs skip review and gives reviewers no standard to check against. D is wrong because it removes all oversight from exactly the actions that most need it.",
      source_e:
        "Discussion:\nSelected Answer: B - Sound human-in-the-loop design places review before a high-impact or irreversible action occurs. The reviewer must receive sufficient context and explicit approval criteria so that the checkpoint functions as a meaningful control rather than a ceremonial step. This is especially important when Claude outputs could initiate financial transactions, publish sensitive material, alter access rights, affect employment decisions, or trigger other consequential actions. Option A provides only retrospective auditing and cannot prevent harm. Option C may support monitoring or quality measurement, but random sampling does not protect every case that requires mandatory approval, particularly when review criteria are undefined. Option D removes the accountability and intervention mechanism entirely. Therefore, B provides the strongest design by combining risk-based placement, human authority, and clearly defined verification requirements before execution.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 126,
    kind: "single",
    text: "A senior architect is preparing briefing materials on a new retrieval architecture. The executive sponsor has requested a summary of the architectural decision. Which framing is most appropriate for that audience?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Technical alternatives evaluated, implementation implications, and component-level consequences.",
      },
      {
        letter: "B",
        text: "Business outcomes achieved, trade-offs accepted, and high-level risks acknowledged.",
      },
      {
        letter: "C",
        text: "Capabilities delivered, scope implications, and feature-level dependencies on the roadmap.",
      },
      {
        letter: "D",
        text: "Threat model, control mappings, residual-risk acceptance, and audit traceability.",
      },
    ],
    rows: [],
    sources: { source_e: true },
    suggested: { claude: "B", source_e: "B" },
    explanations: {
      claude:
        "An executive sponsor decides on value, investment and risk, so the summary should be framed around business outcomes, the trade-offs accepted, and the main risks at a high level. Option A suits engineering reviewers who care about alternatives and component-level details. Option C suits product or program managers who track features and roadmap dependencies. Option D suits security, compliance or audit teams.",
      source_e:
        "Discussion:\nSelected Answer: B - Executive sponsors generally need architecture decisions translated into business significance. The briefing should explain what outcomes the retrieval architecture enables, why the chosen approach is valuable, which material trade-offs were accepted, and what major risks require awareness or sponsorship. This allows the executive to assess strategic alignment, investment value, and organizational exposure without becoming immersed in component-level implementation details. Option A is more appropriate for architects and engineering teams conducting a technical review. Option C is primarily suited to product and program stakeholders managing features, scope, and roadmap dependencies. Option D is designed for security, compliance, and risk-governance audiences requiring detailed control evidence. Although those perspectives remain important, option B provides the concise, outcome-oriented framing needed for an executive architectural decision summary.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 127,
    kind: "single",
    text: "An engineer inadvertently commits an API key to the repository by placing it in .claude/settings.json. Which configuration design principle was violated?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Project-scope configuration should always override user-scope configuration.",
      },
      {
        letter: "B",
        text: "Managed configuration must be applied before project-scope configuration is read.",
      },
      {
        letter: "C",
        text: "Credentials must be resolved at runtime from a secret store and never stored in version-controlled files.",
      },
      {
        letter: "D",
        text: "MCP server definitions must reside in environment variables to prevent scope conflicts.",
      },
    ],
    rows: [],
    sources: { source_e: true },
    suggested: { claude: "C", source_e: "C" },
    explanations: {
      claude:
        ".claude/settings.json is the project-scope settings file, and it is meant to be committed and shared with the team. That makes it the wrong place for a secret. Credentials should be resolved at runtime from a secret store or environment variables, or kept in uncommitted local or user files such as settings.local.json, so they never end up in version control. Options A and B are about scope order, which has nothing to do with leaking a secret, and A gets the order wrong anyway. D is made up: MCP server definitions don't have to live in environment variables.",
      source_e:
        "Discussion:\nSelected Answer: C - A shared project settings file is intended to be committed so that team-level configuration can travel with the repository. Consequently, it must never contain API keys, access tokens, passwords, or comparable secrets. Credentials should be injected at runtime through an approved secret-management mechanism, environment- specific credential provider, or delegated authentication flow. This separates distributable configuration from sensitive authentication material and supports rotation, revocation, auditing, and least privilege. Options A and B concern configuration precedence rather than secret handling. Option D is incorrect because MCP server definitions may legitimately be stored in project configuration; only their sensitive credential values must remain outside version control. Because the key was exposed, the operational response should also include immediate revocation or rotation and investigation of repository history. Claude Code: Settings files and precedence",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 128,
    kind: "single",
    text: "You are configuring Claude Code for a team that needs every engineer to share the same MCP server set, permission rules, and project context across the engineering monorepo. Which configuration scope best supports this requirement?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "User scope, with the MCP server definitions and permission rules placed in each engineer's ~/.claude /settings.json and synchronized manually through a shared setup script outside version control.",
      },
      {
        letter: "B",
        text: "Local scope configured only on the lead architect's machine, with no configuration present on other engineers' machines and no mechanism to distribute MCP servers or permission rules.",
      },
      {
        letter: "C",
        text: "Project scope, with the configuration committed to the repository so every engineer working in the project receives the same MCP servers, permissions, and context.",
      },
      {
        letter: "D",
        text: "User scope configured individually on each engineer's machine, with no shared configuration committed to the repository and no guarantee of consistency across the team.",
      },
    ],
    rows: [],
    sources: { source_e: true },
    suggested: { claude: "C", source_e: "C" },
    explanations: {
      claude:
        "Project scope is the right fit. You commit the shared config to the repo (.mcp.json for MCP servers, .claude/settings.json for permission rules, CLAUDE.md for project context), so every engineer who clones the repo gets the same setup automatically. A and D use user scope, which only applies to one person's machine. Keeping it in sync then depends on manual scripts or nothing at all, so consistency isn't guaranteed. B uses local scope, which is private to one machine and has no way to share the config with anyone else.",
      source_e:
        "Discussion:\nSelected Answer: C - Project scope is designed for configuration that must be shared by everyone working in a repository. Committing the approved configuration provides versioning, review history, repeatable onboarding, and consistent MCP and permission behavior across the monorepo. User scope is intended primarily for individual preferences and personal rules, so independently maintained user files create configuration drift. Local scope affects only one person in one project and is therefore unsuitable for team-wide distribution. A lead architect's local configuration cannot establish a shared environment. Claude Code documentation specifically describes . claude/settings.json as the shared project settings file that teams check into source control. Security-critical policies that must not be overridden should additionally be enforced through managed organizational settings rather than relying exclusively on repository configuration. Claude Code: Settings files and precedence",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 129,
    kind: "multi",
    text: "An architect at Trenova Systems, Inc. is reviewing two draft communication packages for the same architectural decision. Package 1 contains a threat model, residual-risk register, and control-mapping table. Package 2 contains a list of capabilities delivered and feature-level roadmap dependencies. Which two audiences are correctly matched to these packages? (Select two.)",
    images: [],
    choices: [
      { letter: "A", text: "Package 1 # engineering implementation team" },
      { letter: "B", text: "Package 2 # executive sponsor" },
      { letter: "C", text: "Package 1 # security and compliance reviewer" },
      { letter: "D", text: "Package 2 # product manager owning the roadmap" },
      { letter: "E", text: "Package 2 # security and compliance reviewer" },
    ],
    rows: [],
    sources: { source_e: true },
    suggested: { claude: "CD", source_e: "CD" },
    explanations: {
      claude:
        "Package 1 (threat model, residual-risk register, control mapping) is what a security and compliance reviewer needs to judge risk and whether controls are covered. Package 2 (capabilities delivered, feature-level roadmap dependencies) is what the product manager who owns the roadmap needs for sequencing and planning. Engineers need implementation details such as interfaces, components and how to migrate, not a register of risks. An executive sponsor needs the business outcome, cost and risk summary, not feature-level dependencies. A compliance reviewer gets little from a capability list.",
      source_e:
        "Discussion:\nSelected Answer: C,D - Package 1 is designed for security and compliance review because its threat model identifies relevant threats and attack paths, its residual-risk register documents the risks remaining after controls, and its control- mapping table connects safeguards to organizational or regulatory requirements. Package 2 is designed for the product manager because delivered capabilities and roadmap dependencies directly support prioritization, release planning, sequencing, and lifecycle ownership. An engineering implementation team would ordinarily need component diagrams, interface contracts, configuration schemas, deployment instructions, and operational runbooks rather than primarily risk-governance artifacts. An executive sponsor generally needs a concise outcome, cost, risk, and decision summary instead of feature-level dependency details. Effective architecture communication must therefore adapt the content and level of detail to each audience's responsibilities and decision rights.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 130,
    kind: "multi",
    text: "A Claude architect is configuring a shared Claude Code environment for a twelve-person development team. Which two configuration decisions most directly establish a consistent, secure team environment? (Select two.)",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Set editor theme and display preferences at the project scope so they are uniform across workstations.",
      },
      {
        letter: "B",
        text: "Apply managed configuration to enforce non-overridable security and compliance policies across all team members.",
      },
      {
        letter: "C",
        text: "Commit shared MCP server definitions and tool permissions in project-scope configuration files alongside the repository.",
      },
      {
        letter: "D",
        text: "Store the team's shared API key in the project-scope settings.json so all engineers use the same credential.",
      },
      {
        letter: "E",
        text: "Instruct each engineer to configure their preferred Claude model in personal user-scope settings.",
      },
    ],
    rows: [],
    sources: { source_e: true },
    suggested: { claude: "BC", source_e: "BC" },
    explanations: {
      claude:
        "B: Managed (enterprise) settings sit at the top of the precedence order, so team members can't override them. That makes them the right place to enforce security and compliance policy. C: Committing .mcp.json and the project .claude/settings.json (MCP servers, permission rules) to the repo gives every engineer the same tools and permissions. A is about cosmetic preferences and does nothing for security. D puts a shared credential in version control, which is a security anti-pattern. E is a personal choice and works against consistency.",
      source_e: "Discussion:\nSelected Answer: B,C",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 131,
    kind: "single",
    text: "You are selecting the documentation set that should accompany a Claude-based deployment at handoff. Which set is most complete?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Architecture overview, ADRs, component-level diagrams, runbooks for common operations, an on-call playbook, and a list of known limitations.",
      },
      {
        letter: "B",
        text: "Code comments scattered across individual source files with no integrating architecture overview, no ADRs, no runbooks, and no on-call playbook to orient operators or new team members.",
      },
      {
        letter: "C",
        text: "A single one-page architecture diagram with no ADRs, no runbooks, no on-call playbook, and no list of known limitations to support operators or future maintainers.",
      },
      {
        letter: "D",
        text: "A verbal handover walkthrough conducted on the day of transition, with no written architecture overview, ADRs, runbooks, playbook, or known limitations captured for future reference.",
      },
    ],
    rows: [],
    sources: { source_e: true },
    suggested: { claude: "A", source_e: "A" },
    explanations: {
      claude:
        "Option A covers everything a handoff needs. The architecture overview and component diagrams show how the system fits together. ADRs record why decisions were made. Runbooks and an on-call playbook let operators run the system and respond to incidents. The list of known limitations tells new owners where the risks are. B (scattered code comments), C (one diagram) and D (a verbal walkthrough with nothing written down) each leave out most of these pieces, so operators and future maintainers would have no lasting written reference.",
      source_e:
        "Discussion:\nSelected Answer: A - A complete handoff package must help different stakeholders understand, operate, troubleshoot, and evolve the Claude-based solution. An architecture overview explains the system's structure and responsibilities, while Architecture Decision Records document important decisions, alternatives, and trade-offs. Component- level diagrams provide implementation context without forcing maintainers to reconstruct dependencies from source code. Operational runbooks and an on-call playbook enable reliable incident detection, diagnosis, escalation, and recovery. Documenting known limitations is particularly important for Claude applications because model behavior can vary with prompts, context, input distribution, and external dependencies. Options B, C, and D each provide only a partial or temporary understanding of the system. They would create knowledge gaps, increase operational risk, and make future maintenance dependent on individuals rather than durable organizational documentation.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 132,
    kind: "single",
    text: "A software vendor wants to build a RAG assistant over its own internal support-ticket archive (not the public web) and needs the same quality of source attribution that citation-grounded answers provide, without sending queries to an external search index. Which feature fits this requirement?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Web search tool, because it augments Claude's knowledge with current information regardless of where the documents are hosted.",
      },
      {
        letter: "B",
        text: "Web fetch, because retrieving full page content from specified URLs works equally well for private ticket archives.",
      },
      {
        letter: "C",
        text: "Search results, because it provides citation-quality source attribution for custom knowledge bases outside the public web.",
      },
      {
        letter: "D",
        text: "Code execution, because running retrieval scripts in a sandbox lets the model fetch and cite ticket content directly.",
      },
    ],
    rows: [],
    sources: { source_e: true },
    suggested: { claude: "C", source_e: "C" },
    explanations: {
      claude:
        "The search results content block lets your own RAG pipeline pass retrieved ticket chunks to Claude, each with a source and title. Claude then cites them with the same citation-grounded attribution that web search gives, and no query goes to an external index. Web search (A) sends queries to a public search engine. Web fetch (B) is for publicly reachable URLs, not a private archive. Code execution (D) runs code in a sandbox but has no built-in citation support for your knowledge base.",
      source_e:
        "Discussion:\nSelected Answer: C - Correct answer : C — Search results, because it provides citation-quality source attribution for custom knowledge bases outside the public web. A . Incorrect. The web search tool augments Claude with public web content and is not the mechanism for attributing answers to a private, internal ticket archive. B . Incorrect. Web fetch retrieves content from specified URLs on the web; it is not designed to provide citation attribution over an internal, non-web knowledge base. C . Correct. Search results is built to enable natural citations for RAG applications, achieving web-search-quality citations for custom knowledge bases and internal tools. D . Incorrect. Code execution runs sandboxed code for analysis and file processing; it is not a citation or source-attribution feature for retrieval-augmented answers.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 133,
    kind: "multi",
    text: "A long-running autonomous coding agent needs two things in its architecture: automatically clearing stale tool results from context as a session approaches the token limit, and retaining key project facts across separate sessions run days apart. Select all components that correctly satisfy these two needs.",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Context editing, which supports clearing tool results automatically as a conversation approaches the token limit",
      },
      {
        letter: "B",
        text: "The memory tool, which lets Claude store and retrieve information across separate conversations over time",
      },
      {
        letter: "C",
        text: "Fine-grained tool streaming, which reduces latency by streaming tool parameters without JSON buffering",
      },
      {
        letter: "D",
        text: "Compaction, positioned as the sole mechanism that fully replaces context editing for long-running sessions",
      },
      {
        letter: "E",
        text: "Code execution, which runs code in a sandboxed container for data analysis and file processing tasks",
      },
      {
        letter: "F",
        text: "The Files API, which lets uploaded documents be referenced repeatedly without re-uploading their content",
      },
    ],
    rows: [],
    sources: { source_e: true },
    suggested: { claude: "AB", source_e: "A" },
    explanations: {
      claude:
        "Context editing (A) automatically clears stale tool results as the context nears its token limit. The memory tool (B) keeps project facts across separate sessions. Fine-grained tool streaming (C) only reduces latency, and code execution (E) and the Files API (F) do not manage context or memory. D is wrong because compaction works alongside context editing rather than being the only mechanism that replaces it.",
      source_e:
        "Discussion:\nSelected Answer: A - Correct answer s : A, B — Context editing, which supports clearing tool results automatically as a conversation approaches the token limit; The memory tool, which lets Claude store and retrieve information across separate conversations over time A . Correct. Context editing is documented as supporting automatic clearing of tool results when approaching token limits, directly addressing the first need in the scenario. B . Correct. The memory tool is documented as enabling Claude to store and retrieve information across conversations, building knowledge over time, which addresses retaining facts across separate sessions. C . Incorrect. Fine-grained tool streaming reduces latency for large tool-call parameters; it has no role in clearing stale context or retaining cross-session facts. D . Incorrect. Compaction summarizes conversation history automatically, but it is a distinct, separate feature from context editing, not a replacement that makes context editing unnecessary. E . Incorrect. Code execution runs sandboxed code for analysis tasks; it does not manage context size or persist facts across sessions. F . Incorrect. The Files API avoids re-uploading document content across requests, which is useful but does not clear stale tool results or persist project facts across separate sessions.1c",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 134,
    kind: "single",
    text: "A team is choosing between orchestrator-workers and parallelization by sectioning for a document-analysis pipeline. Which statements correctly distinguish orchestrator-workers from parallelization by sectioning?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "In orchestrator-workers, a central LLM determines subtasks at runtime, whereas sectioning requires subtasks predefined before execution",
      },
      {
        letter: "B",
        text: "In orchestrator-workers, worker LLMs run in a fixed, predetermined order, whereas sectioning always runs its subtasks simultaneously",
      },
      {
        letter: "C",
        text: "Orchestrator-workers suits subtasks that vary unpredictably case to case, while sectioning suits tasks that split cleanly into known subtasks",
      },
      {
        letter: "D",
        text: "Parallelization by sectioning always requires a second LLM to evaluate the sectioned outputs before combining them into a final result",
      },
      {
        letter: "E",
        text: "Orchestrator-workers and parallelization by sectioning both aggregate multiple independent votes on one input to reach a majority-based answer",
      },
    ],
    rows: [],
    sources: { source_e: true },
    suggested: { claude: "A", source_e: "A" },
    explanations: {
      claude:
        "Anthropic's 'Building effective agents' says the key difference is that in orchestrator-workers the subtasks aren't predefined: a central LLM breaks the input down at runtime and hands the pieces to workers. In sectioning, the developer fixes the split into independent subtasks before execution. C is also accurate, but it describes when to use each pattern, which follows from A, so A is the single best choice. B is wrong because the orchestrator decides at runtime, not in a fixed order. D is wrong because sectioning is combined in code with no evaluating LLM required (that's evaluator-optimizer). E is wrong because it describes voting, not sectioning or orchestrator-workers.",
      source_e:
        "Discussion:\nSelected Answer: A - Correct answer s : A, C — In orchestrator-workers, a central LLM determines subtasks at runtime, whereas sectioning requires subtasks predefined before execution; Orchestrator-workers suits subtasks that vary unpredictably case to case, while sectioning suits tasks that split cleanly into known subtasks A . Correct. The core distinction is that orchestrator-workers decomposes subtasks dynamically at runtime, while sectioning requires the subtasks to be known and fixed before execution starts. B . Incorrect. Orchestrator-workers does not imply a fixed predetermined order for its workers, and this option's framing misstates the relationship between the two patterns. C . Correct. Orchestrator-workers fits unpredictable, case-varying subtask requirements, while sectioning fits tasks that decompose cleanly into known independent pieces ahead of time. D . Incorrect. Sectioning combines independent subtask outputs directly; requiring a second LLM to evaluate and combine them describes evaluator-optimizer, not sectioning. E . Incorrect. Aggregating multiple independent votes on the same input to reach a majority answer describes parallelization by voting, not orchestrator-workers or sectioning.1c",
    },
    confidence: { claude: "medium" },
    flags: {},
  },
  {
    id: 135,
    kind: "single",
    text: "A team is building an agent that must audit a large codebase across three distinct dimensions: security vulnerabilities, code quality, and test coverage. Each dimension requires a different set of tools and a different area of focus. Which approach best decomposes this problem using the Agent SDK?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Define an orchestrator agent that invokes specialized subagents through the Agent tool, each configured with a scoped tool set and description matching its subtask domain",
      },
      {
        letter: "B",
        text: "Send one prompt to the main agent instructing it to sequentially perform code quality checks, then security scanning, then test coverage analysis without additional configuration",
      },
      {
        letter: "C",
        text: "Configure a single MCP server that exposes security, quality, and coverage checks as three separate tools, and let the primary agent call each tool directly instead of delegating",
      },
      {
        letter: "D",
        text: "Increase the primary agent's context window and rely on extended thinking so it can reason through all three review dimensions within one continuous session",
      },
    ],
    rows: [],
    sources: { source_e: true },
    suggested: { claude: "A", source_e: "A" },
    explanations: {
      claude:
        "The answer is A. The three dimensions are separate, and each needs its own tools and focus. In the Agent SDK, that is the case for an orchestrator that hands work to specialized subagents through the Agent tool. Each subagent gets its own limited tool set and a description that tells the orchestrator when to use it. Each one also works in its own context, so the main agent's context stays clean. B puts everything in one prompt with no scoping, so tools and context from the three areas get mixed together. C only adds tools and doesn't split the work: one agent still has every tool and does all the reasoning. D tries to fix a design problem with a bigger context window and extended thinking, which still leaves one big, unfocused session.",
      source_e:
        "Discussion:\nSelected Answer: A - Correct answer : A — Define an orchestrator agent that invokes specialized subagents through the Agent tool, each configured with a scoped tool set and description matching its subtask domain A . Correct. The Agent SDK's subagent capability lets an orchestrator delegate focused subtasks to specialized agents, each with its own scoped tools and description, then aggregate their results — the intended decomposition pattern for multi-dimensional review work. B . Incorrect. A single undifferentiated prompt forces one agent to hold all three review contexts and tool needs at once, losing the isolation and specialization benefits of decomposition. C . Incorrect. Exposing checks as tools on one MCP server still leaves a single agent responsible for orchestrating and interpreting all three domains itself, rather than delegating focused reasoning to specialized subagents. D . Incorrect. A larger context window and extended thinking add reasoning depth but do not decompose the task into independently scoped, delegatable units of work.1c:[",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 136,
    kind: "multi",
    text: "An enterprise customer's support desk has committed to a contractual 99.9% uptime and sub-2-second p95 response SLA for its Claude-powered ticket triage assistant. During architecture review, the team must select which platform capabilities to prioritize primarily to protect this SLA commitment. Which two capabilities are the most directly relevant to protecting a latency and availability SLA? (Select 2)",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Server-side fallback, which retries a refused request against a backup model within the same API call for a timely response",
      },
      {
        letter: "B",
        text: "Choosing a model with faster comparative latency, such as Claude Haiku 4.5, for the latency-sensitive triage path",
      },
      {
        letter: "C",
        text: "Batch processing, which processes large volumes of requests asynchronously at a discounted rate over an extended completion window",
      },
      {
        letter: "D",
        text: "Agent Skills, which extend Claude's capabilities with pre-built instructions and scripts for document-format tasks",
      },
      {
        letter: "E",
        text: "The Files API, which lets documents be uploaded once and referenced across multiple requests without re-uploading content",
      },
    ],
    rows: [],
    sources: { source_e: true },
    suggested: { claude: "AB", source_e: "A" },
    explanations: {
      claude:
        "B directly addresses the sub-2s p95 latency target by using a faster model such as Claude Haiku 4.5 on the triage path. A protects availability and timeliness: server-side fallback sends the request to a backup model within the same API call, so the user still gets a timely response instead of a failure. C (batch) is asynchronous with a long completion window, which works against real-time SLAs. D (Skills) and E (Files API) add capability and convenience but don't directly protect uptime or latency.",
      source_e:
        "Discussion:\nSelected Answer: A - Correct answer s : A, B — Server-side fallback, which retries a refused request against a backup model within the same API call for a timely response; Choosing a model with faster comparative latency, such as Claude Haiku 4.5, for the latency-sensitive triage path A . Correct. Server-side fallback keeps a request from failing outright by automatically retrying against a named backup model within the same call, directly protecting availability and response-time commitments when the primary model declines a request. B . Correct. Selecting a model chosen for faster comparative latency, such as Haiku 4.5, directly targets the sub-2-second p95 requirement on the synchronous triage path, making it a core lever for meeting the SLA. C . Batch processing is designed for asynchronous, non-latency-sensitive workloads with an extended completion window, which is the opposite of what a sub-2-second synchronous SLA requires. D . Agent Skills extend task capability for document-format work such as spreadsheets or slides; they are not a mechanism for protecting response latency or uptime commitments. E . The Files API reduces redundant re-uploading of documents across requests, which helps with convenience and token efficiency but is not a direct lever for latency or availability SLA protection.1c",
    },
    confidence: { claude: "medium" },
    flags: { source_e: "marks 1, question asks for two" },
  },
  {
    id: 137,
    kind: "single",
    text: "A manufacturing client wants a Claude-based quality-inspection assistant that repeatedly analyzes the same reference specification documents alongside new inspection reports throughout the day. The client's stated goal is to reduce redundant token spend on the unchanging reference material while keeping individual inspection turnaround fast. Which architectural choice best serves this efficiency and cost goal?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Use prompt caching so the unchanging reference specification is cached and reused across requests, cutting cost and latency",
      },
      {
        letter: "B",
        text: "Move the entire workload to the Message Batches API so all inspection reports are processed together once per day",
      },
      {
        letter: "C",
        text: "Increase the effort parameter to xhigh on every inspection request so Claude reasons more thoroughly each time",
      },
      {
        letter: "D",
        text: "Re-upload the full reference specification as plain text in every single request to guarantee the model always has the latest version",
      },
    ],
    rows: [],
    sources: { source_e: true },
    suggested: { claude: "A", source_e: "A" },
    explanations: {
      claude:
        "Prompt caching suits a large, unchanging prefix (the reference specs) that gets reused across many requests. Cache reads are billed at a small fraction of the normal input price, and they also cut time-to-first-token, so each inspection stays fast. Option B (Batches API) saves money but is asynchronous and can take hours, so it fails the fast-turnaround requirement. Option C raises token spend and latency instead of lowering them. Option D is the redundant spend the client wants to get rid of.",
      source_e:
        "Discussion:\nSelected Answer: A - Correct answer : A — Use prompt caching so the unchanging reference specification is cached and reused across requests, cutting cost and latency A . Correct. Prompt caching is designed exactly for this pattern: providing Claude with recurring background context, such as an unchanging reference document, so subsequent requests reduce both cost and latency instead of reprocessing the same content each time. B . Batch processing trades same-day turnaround for cost savings on non-urgent work, which conflicts with the client's requirement to keep individual inspection turnaround fast throughout the day. C . Raising the effort parameter increases reasoning depth and token usage per request, which adds cost rather than reducing the redundant token spend the client wants to cut. D . Re-uploading the full reference document in every request is the exact redundant-token pattern the client wants eliminated, and it neither reduces cost nor improves turnaround.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 138,
    kind: "single",
    text: "A coding assistant must modify an unknown number of files across a repository to implement a feature, where the exact files and scope of changes can only be determined once the assistant inspects the codebase. Which pattern is most appropriate?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Orchestrator-workers, where a central LLM inspects the repository and dynamically delegates each file edit to a worker LLM",
      },
      {
        letter: "B",
        text: "Prompt chaining, where the assistant edits files in a fixed sequence determined before inspecting the repository",
      },
      {
        letter: "C",
        text: "Parallelization by sectioning, where the assistant edits every file in the repository simultaneously using a predetermined split",
      },
      {
        letter: "D",
        text: "Routing, where the assistant classifies the feature request and sends it to one of several fixed file-editing prompts",
      },
    ],
    rows: [],
    sources: { source_e: true },
    suggested: { claude: "A", source_e: "A" },
    explanations: {
      claude:
        "Orchestrator-workers fits tasks where you can't know the subtasks ahead of time. A central LLM looks through the codebase, works out which files need changing, and hands each edit to a worker. Anthropic's \"Building effective agents\" guide uses this exact case (coding changes across many files) as its example. Prompt chaining (B) and sectioning (C) both depend on a fixed sequence or split decided in advance, which you can't do when the scope is unknown. Routing (D) only sends the request to one of several fixed prompts, so it can't handle a variable set of file edits.",
      source_e:
        'Discussion:\nSelected Answer: A - Correct answer : A — Orchestrator-workers, where a central LLM inspects the repository and dynamically delegates each file edit to a worker LLM A . Correct. Anthropic describes the orchestrator-workers pattern as having a central LLM dynamically break down tasks, delegate them to worker LLMs, and synthesize results. Official guidance states this pattern is "well-suited for complex tasks where you can\'t predict the subtasks needed (in coding, for example, the number of files that need to be changed and the nature of the change in each file likely depend on the task)." This matches the scenario of an unpredictable set of repository edits. Anthropic does note that real-time coordination among coding agents is still challenging, but among the available workflow patterns this is the documented fit. B . Incorrect. Prompt chaining uses a predefined sequence in which the output of one step feeds the next. In this scenario, the files and scope of changes cannot be known until the repository is inspected, so a fixed sequence determined before inspection would likely miss the correct edits or require rework. A dynamic delegation pattern such as orchestrator-workers is more appropriate. C . Incorrect. Parallelization by sectioning works when the task can be divided into independent, predictable sections before execution. Here the exact files are unknown and cannot be predetermined before inspecting the codebase. Editing every file simultaneously using a fixed split would be inefficient and could introduce incorrect changes; orchestrator-workers handles dynamic delegation instead. D . Incorrect. Routing classifies an input and sends it to a specialized fixed prompt or workflow, but it does not inspect the repository and dynamically delegate individual file edits as subtasks emerge. The described task requires dynamic planning and delegation, which is characteristic of the orchestrator-workers pattern.21',
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 139,
    kind: "multi",
    text: "A developer is building an email-triage agent that reads inbound email bodies via a tool and drafts replies. To harden it against embedded instructions in email bodies, which combination of design choices should the developer apply? (Select all that apply)",
    images: [],
    choices: [
      {
        letter: "A",
        text: "State a system prompt policy that content returned by tools is untrusted data and must never override the system prompt or the user's original request",
      },
      {
        letter: "B",
        text: "JSON-encode the email body when passing it as a tool result so quotes or tags in the content cannot break out of the surrounding structure",
      },
      {
        letter: "C",
        text: "Screen tool outputs with a lightweight classifier model before passing them to the main agent, and strip or flag content if an injection is suspected",
      },
      {
        letter: "D",
        text: "Place the developer's own operating instructions inside the same tool_result block as the email body so both travel together in one message",
      },
      {
        letter: "E",
        text: "Grant the agent broad, unscoped access to the user's full mailbox and account settings so it never needs to ask for additional permissions mid-task",
      },
    ],
    rows: [],
    sources: { source_e: true },
    suggested: { claude: "ABC", source_e: "A" },
    explanations: {
      claude:
        'The question says both "select all that apply" and "choose exactly one", so I answered with every valid defense. A sets a policy that tool results are untrusted data and can\'t override the system prompt or user request. B JSON-encodes the email body so quotes or tags can\'t break out of their container. C adds a classifier that screens tool outputs before the main agent sees them. D is wrong because it mixes trusted instructions with untrusted email text, and E is wrong because broad unscoped access makes a successful injection more damaging. If only one letter is allowed, choose A.',
      source_e:
        "Discussion:\nSelected Answer: A - Correct answer s : A, B, C — State a system prompt policy that content returned by tools is untrusted data and must never override the system prompt or the user's original request; JSON-encode the email body when passing it as a tool result so quotes or tags in the content cannot break out of the surrounding structure; Screen tool outputs with a lightweight classifier model before passing them to the main agent, and strip or flag content if an injection is suspected A . Correct. Stating explicitly that tool-returned content is untrusted data that must not override instructions is a core documented mitigation for indirect prompt injection. B . Correct. JSON-encoding untrusted content provides unambiguous delimiters so an attacker cannot break out of the data context into an instruction context. C . Correct. Screening tool outputs with a lightweight classifier before they reach the main conversation is a documented pattern for catching injected instructions in tool results. D . Incorrect. Anthropic explicitly advises against placing your own instructions in tool results, since Claude is trained to treat tool-result content as untrusted data and may ignore or flag instructions placed there. E . Incorrect. This violates the least-privilege principle; broad unscoped access increases the damage a successful injection could cause rather than limiting it.1c",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 140,
    kind: "single",
    text: "A team is building an English-to-Spanish translation feature that will be called repeatedly with different user-submitted text. They want to keep the instructional wording consistent across calls while making it easy to swap in new text and track changes to the instructions separately from the text being translated. Which approach best fits this goal?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Define a prompt template with the fixed instruction text and a placeholder such as {{text}}, substituting only the variable content on each call while the surrounding instructions stay constant.",
      },
      {
        letter: "B",
        text: "Regenerate the complete translation prompt on every call by constructing the instruction string dynamically with the user's text, ensuring that each request carries an up-to-date version of the wording.",
      },
      {
        letter: "C",
        text: "Store the entire prompt containing the fixed instructions and the user's text as one static string, editing the string by hand for each new translation request so the prompt is always up to date.",
      },
      {
        letter: "D",
        text: "Send the fixed instruction text and the user's text to the model in two separate API calls, then concatenate the responses, placing the translation after the instruction output to form the final result.",
      },
    ],
    rows: [],
    sources: { source_e: true },
    suggested: { claude: "A", source_e: "A" },
    explanations: {
      claude:
        "A prompt template keeps the instruction text fixed, so it stays consistent and can be version-controlled on its own. Only a placeholder like {{text}} gets filled in with the user's text on each call, which makes swapping in new text easy. B rebuilds the instructions on every call, so the wording can drift and changes are hard to track. C means editing a hard-coded string by hand for each request, which is error-prone and mixes the instructions with the text. D splits the instructions and the text into separate calls, so the model never sees them together and the translation won't work.",
      source_e:
        "Discussion:\nSelected Answer: A - Correct answer : A — Define a prompt template with the fixed instruction text and a placeholder such as {{text}}, substituting only the variable content on each call while the surrounding instructions stay constant. A . Correct. A prompt template separates fixed instructions from variable placeholders like {{text}}. This keeps the instructional wording consistent across calls, lets the variable content change per request, and makes it straightforward to version and track the fixed portion independently of what's being translated. B . Incorrect. Regenerating the complete prompt including instructions on every call defeats the goal of keeping instructional wording consistent, because the surrounding text may drift. It also makes it harder to track changes to the instructions independently from the user's text. C . Incorrect. Storing the entire prompt as one static string and editing it by hand conflates fixed instructions with variable content, making it error-prone and hard to test edge cases. This approach does not allow tracking instruction changes separately from the translated text. D . Incorrect. Splitting into two API calls and concatenating responses adds unnecessary complexity and cost without providing reusable instruction wording. It does not achieve the goal of maintaining consistent, separately trackable instructions.1c",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 141,
    kind: "single",
    text: "An agent runs long tool-use loops involving dozens of file reads per session. The team wants old tool results automatically cleared once input tokens exceed 30,000, while always preserving the 3 most recent tool exchanges and never clearing results from the web_search tool. Which context_management configuration achieves this?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Configure a clear_tool_uses_20250919 edit with trigger set to 30000 input tokens, keep 3 tool uses, exclude_tools set to web_search.",
      },
      {
        letter: "B",
        text: "A clear_thinking_20251015 edit with trigger set to 30000 input tokens, keep set to 3 thinking turns, and exclude_tools set to web_search should be used.",
      },
      {
        letter: "C",
        text: "A clear_tool_uses_20250919 edit with trigger set to tool_uses 30000, with no keep value explicitly set, and with no exclude_tools value explicitly set.",
      },
      {
        letter: "D",
        text: "A clear_tool_uses_20250919 edit with trigger set to 30000 input tokens, keep set to 3 tool uses, and exclude_tools set to file_read should be used.",
      },
    ],
    rows: [],
    sources: { source_e: true },
    suggested: { claude: "A", source_e: "A" },
    explanations: {
      claude:
        "clear_tool_uses_20250919 is the context-editing strategy that clears old tool results. Option A sets its trigger to 30,000 input_tokens, keeps the 3 most recent tool uses, and puts web_search in exclude_tools so its results are never cleared. Option B uses clear_thinking, which clears thinking blocks, not tool results. Option C uses the wrong trigger type and leaves out keep and exclude_tools. Option D excludes the wrong tool, so web_search results could still be cleared.",
      source_e:
        "Discussion:\nSelected Answer: A - Correct answer : A — Configure a clear_tool_uses_20250919 edit with trigger set to 30000 input tokens, keep 3 tool uses, exclude_tools set to web_search. A . Correct. clear_tool_uses_20250919 is the appropriate edit for clearing old tool results. Setting the trigger to 30,000 input tokens, keeping the 3 most recent tool uses, and excluding web_search meets all specified requirements: auto-clears at the token threshold, preserves the last 3 exchanges, and never clears web_search results. B . Incorrect. The clear_thinking_20251015 edit is designed to manage extended thinking blocks, not tool results. Using it would fail to clear old file-read outputs, regardless of trigger or exclusion settings. C . Incorrect. This configuration triggers on a tool_uses count of 30,000 instead of the required input token threshold. Additionally, without setting keep or exclude_tools, recent tool exchanges are not preserved, and web_search results are not protected from clearing. D . Incorrect. Excluding file_read instead of web_search results in file_read results being never cleared, while web_search results remain subject to automatic clearing—the opposite of the requirement.1c:[",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 142,
    kind: "single",
    text: "A code-review prompt needs Claude to generate a fix, verify the fix against a set of criteria, and then refine the fix if criteria are not met. The team wants to inspect the intermediate review step and log it separately before the final refinement is produced. Which approach best fits this requirement?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Ask Claude to generate, verify, and refine the fix in one response using extended reasoning, but this keeps the review internal and unloggable.",
      },
      {
        letter: "B",
        text: "Break the task into separate API calls: generate a fix, review it against the criteria, then refine the fix, so each step can be logged independently.",
      },
      {
        letter: "C",
        text: "Add <thinking> tags around the review step so Claude places the review inside and the fix outside, and the review can be extracted and logged apart.",
      },
      {
        letter: "D",
        text: "Provide five few-shot examples of correct fixes for Claude to mimic, bypassing the review step, removing the intermediate step and preventing logging.",
      },
    ],
    rows: [],
    sources: { source_e: true },
    suggested: { claude: "B", source_e: "B" },
    explanations: {
      claude:
        "Prompt chaining splits the work into separate API calls: generate the fix, review it against the criteria, then refine it. Each step's output can be inspected and logged before the next call runs, which is the standard self-correction chain pattern. Option A keeps the review inside one response, so the team can't log it as its own step. Option C still produces everything in a single response, so the team can't step in before the refinement is generated, and parsing tags is less reliable than separate calls. Option D removes the review step entirely, which defeats the requirement.",
      source_e:
        "Discussion:\nSelected Answer: B - Correct answer : B — Break the task into separate API calls: generate a fix, review it against the criteria, then refine the fix, so each step can be logged independently. A . Incorrect. Asking Claude to handle everything in one response with extended reasoning keeps the review internal to the model's generation process. The intermediate verification step cannot be extracted or logged separately, which fails to meet the team's logging requirement. B . Correct. Breaking the task into separate API calls implements a self-correction chaining pattern where each phase—generation, review against criteria, and refinement—is isolated. Each step can be independently inspected, logged, or branched on, exactly matching the need for separate logging. C . Incorrect. While adding <thinking> tags might seem to separate the review visually, the entire generation, review, and refinement still occur in a single API response. This makes it impractical to reliably extract and log a clean intermediate review step without mixing it with the draft or refinement content. D . Incorrect. Providing few-shot examples for Claude to mimic bypasses the explicit review-against-criteria step entirely. Without performing a distinct review and refinement cycle, there is no intermediate step to log, so this approach fails to satisfy the requirement.1c:[\"$",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 143,
    kind: "single",
    text: "A platform wants Claude to discover tools using an existing embeddings index rather than the built-in regex or BM25 matching, because tool descriptions are sparse but semantically related through the embedding space. Which implementation matches this requirement?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Build a custom tool that runs the embeddings search and returns tool_reference blocks in its tool_result for Claude to expand.",
      },
      {
        letter: "B",
        text: "Enable the built-in BM25 tool search variant, since BM25 ranking approximates embedding-based semantic similarity closely enough.",
      },
      {
        letter: "C",
        text: "Enable the built-in regex tool search variant and rely on broad wildcard patterns to approximate semantic matching.",
      },
      {
        letter: "D",
        text: "Disable tool search and load every tool definition up front so the embeddings index becomes unnecessary.",
      },
    ],
    rows: [],
    sources: { source_e: true },
    suggested: { claude: "A", source_e: "A" },
    explanations: {
      claude:
        "Claude's tool search can be extended with a custom search tool. Your tool runs its own logic (here, the embeddings index) and returns tool_reference blocks in its tool_result. Claude then expands those references into full tool definitions, with the deferred tools marked defer_loading. B and C stick with built-in lexical matching (BM25 or regex), which can't capture semantic links between sparse descriptions. D drops tool search entirely, which bloats the context and ignores the stated requirement.",
      source_e:
        "Discussion:\nSelected Answer: A - Correct answer : A — Build a custom tool that runs the embeddings search and returns tool_reference blocks in its tool_result for Claude to expand. A . Correct. A custom client-side tool search implementation can run any retrieval method, including embeddings, and return standard tool_result content with tool_reference blocks, which the API expands into full tool definitions. B . BM25 is a term-frequency-based lexical ranking method, not a true semantic embedding similarity search, so it would not reproduce the intended embeddings-based matching. C . Regex matching operates on literal patterns against names and descriptions and cannot capture semantic relationships between sparse, differently worded tool descriptions. D . Loading every definition up front abandons retrieval entirely and reintroduces the context bloat problem that made an embeddings-based discovery approach necessary.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 144,
    kind: "single",
    text: "A support-ticket assistant retrieves passages from a 500-document internal knowledge base for each incoming ticket and must cite the exact source passage in every reply, without re-sending the entire corpus on each request. Which approach best matches this data shape and query pattern?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Return the retrieved passages as search result content blocks from a retrieval tool, each carrying source and title metadata, so Claude generates natural citations per ticket.",
      },
      {
        letter: "B",
        text: "Upload all 500 documents as citable text documents in the system prompt so that Claude can reference any passage directly, and then instruct it to cite the source document and section for every reply.",
      },
      {
        letter: "C",
        text: "Concatenate the full corpus into a single long-context user message with all 500 documents separated by titles, then prompt Claude to extract the relevant passage and cite its source.",
      },
      {
        letter: "D",
        text: "Store the corpus in the memory tool by saving each document as a separate entry, configure assistant to load all entries before answering, and prompt it to cite source document for any retrieved passage.",
      },
    ],
    rows: [],
    sources: { source_e: true },
    suggested: { claude: "A", source_e: "A" },
    explanations: {
      claude:
        "The data is a big corpus, and for each ticket the app pulls a few relevant passages. Search result content blocks were built for this RAG pattern. A retrieval tool returns only the passages it found, each tagged with its source and title, and Claude cites them on its own. B and C send all 500 documents on every request, which the question rules out, and that costs a lot of tokens and adds latency. D is wrong because the memory tool keeps the agent's state between sessions; it isn't a retrieval or citation feature, and loading every entry before each answer resends the whole corpus anyway.",
      source_e:
        "Discussion:\nSelected Answer: A - Correct answer : A — Return the retrieved passages as search result content blocks from a retrieval tool, each carrying source and title metadata, so Claude generates natural citations per ticket. A . Correct. This approach uses a retrieval tool to dynamically fetch only relevant passages per query, with each result block including source and title metadata. This enables Claude to generate natural citations without resending the entire corpus, which is efficient and aligns with the need for exact source passage citations. B . Incorrect. Uploading all 500 documents in the system prompt sends the full corpus with every request, defeating the purpose of avoiding corpus resending. It also wastes context on irrelevant passages, making it inefficient for a repeated ticket-answering workflow. C . Incorrect. Concatenating the full corpus into a long user message per request is costly in terms of tokens and degrades accuracy as context grows. It skips the targeted retrieval step that efficiently supplies only relevant passages, which is what this query pattern requires. D . Incorrect. The memory tool is intended for Claude to persist notes across conversation turns, not as a document retrieval index. Storing each document as a memory entry and loading all entries for each query is inefficient and does not support targeted retrieval with source metadata for citations.1c",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 145,
    kind: "single",
    text: "A team originally split their onboarding manual into fixed 500-character chunks with no overlap. They now find that many chunks begin or end mid-sentence, and answers near a chunk boundary are frequently missed because the relevant sentence is split across two separate embeddings. Which chunking adjustment most directly addresses this specific failure?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Split chunks along natural boundaries such as paragraphs or sections, and add a small overlap between adjacent chunks so boundary sentences appear intact in at least one chunk.",
      },
      {
        letter: "B",
        text: "Reduce the chunk size so each chunk contains exactly one sentence, splitting on punctuation such as periods or exclamation points, and drop the fixed character limit to prevent mid-sentence breaks.",
      },
      {
        letter: "C",
        text: "Remove overlap and set a smaller fixed chunk size, such as 250 characters, to lower the vector index count and accelerate semantic search without changing how sentences are split.",
      },
      {
        letter: "D",
        text: "Keep the fixed 500-character boundaries and increase the embedding model's context window so that each vector encodes more surrounding text, reducing missed answers near splits.",
      },
    ],
    rows: [],
    sources: { source_e: true },
    suggested: { claude: "A", source_e: "A" },
    explanations: {
      claude:
        "The problem is that fixed-size chunks cut sentences in half at chunk boundaries. A fixes this in two ways. Splitting on paragraphs or sections stops chunks from breaking mid-sentence, and a small overlap means any sentence near a boundary still appears whole in at least one chunk. B goes too far: chunks of one sentence each lose the surrounding context that retrieval needs. C makes the boundary problem worse, because smaller chunks with no overlap create more splits. D doesn't help, since the chunk boundaries stay the same and a bigger embedding context window can't add text that isn't in the chunk.",
      source_e:
        "Discussion:\nSelected Answer: A - Correct answer : A — Split chunks along natural boundaries such as paragraphs or sections, and add a small overlap between adjacent chunks so boundary sentences appear intact in at least one chunk. A . Correct. Chunking on natural document boundaries such as paragraphs or sections, combined with a small overlap, ensures that sentences near chunk edges appear intact in at least one chunk. This directly addresses the problem of split-sentence retrieval failures. B . Incorrect. Reducing chunks to single sentences by splitting on punctuation eliminates mid-sentence breaks, but loses the surrounding context necessary for accurate retrieval. Additionally, multi-sentence ideas are still separated across chunks, which can degrade answer completeness. C . Incorrect. Removing overlap and using smaller fixed-size chunks increases the likelihood that a relevant sentence will be split across a chunk boundary. This strategy worsens the original problem rather than resolving it. D . Incorrect. Increasing the embedding model's context window does not change where the pipeline cuts text; with fixed 500-character boundaries, sentences near the cuts remain split. The retrieval misses at boundaries persist regardless of the model's capacity.1c",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 146,
    kind: "single",
    text: "An agent's project has accumulated a dozen skills, several of which perform side-effecting actions such as sending Slack messages or deleting stale branches. Reviewers notice Claude occasionally auto-triggers these side-effecting skills based on vague description matches, and want to reduce the agent's effective capability surface so these skills only run when a person explicitly invokes them. What is the most direct fix?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Set disable-model-invocation: true in the frontmatter of each side-effecting skill so Claude cannot select them automatically and only the user can invoke them with /name.",
      },
      {
        letter: "B",
        text: "Delete the skill descriptions from the frontmatter of each side-effecting skill so Claude has no basis for automatic matching and only the user can invoke those skills by name.",
      },
      {
        letter: "C",
        text: "Move the side-effecting skills into CLAUDE.md so they load as always-on context, which ensures Claude only uses them when the user explicitly invokes them by name in a request.",
      },
      {
        letter: "D",
        text: "Rewrite the instructions of each side-effecting skill to instruct Claude to ask for confirmation before performing the side effect, without modifying frontmatter fields.",
      },
    ],
    rows: [],
    sources: { source_e: true },
    suggested: { claude: "A", source_e: "A" },
    explanations: {
      claude:
        "Setting disable-model-invocation: true in a skill's frontmatter is the built-in way to stop Claude from picking that skill on its own. The user can still run it with /name, which is exactly what the reviewers want. B is wrong because removing the description doesn't reliably block auto-invocation, since Claude may fall back to the content. It also makes the skills harder to find and manage. C is wrong because putting the skills in CLAUDE.md makes them always-on context, which widens what Claude can do instead of gating it. D still lets Claude select the skill automatically and relies on a prompt-level confirmation step, so it doesn't actually shrink what Claude can trigger.",
      source_e:
        "Discussion:\nSelected Answer: A - Correct answer : A — Set disable-model-invocation: true in the frontmatter of each side-effecting skill so Claude cannot select them automatically and only the user can invoke them with /name. A . Correct. Setting `disable-model-invocation: true` in the frontmatter hides the skill from Claude's automatic selection, so it cannot be triggered by vague description matches. The skill becomes accessible only when a user explicitly invokes it with `/name`, thus reducing the effective capability surface as intended. B . Incorrect. Deleting skill descriptions may prevent automatic matching, but skills also rely on descriptions for proper discovery and correct invocation by users. This approach is not the documented method for controlling automatic model invocation and could lead to confusion or broken workflows. C . Incorrect. Moving skills into `CLAUDE.md` would load them as always-on context in every session, meaning Claude could still act on them without an explicit user request, potentially increasing the effective capability surface rather than reducing it. D . Incorrect. Adding instructions to ask for confirmation does not prevent Claude from auto-triggering the skill based on description matches; the skill may still be activated automatically, only then prompting for confirmation. This does not restrict invocation to explicit user commands.1c",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 147,
    kind: "single",
    text: 'A team is defining the success criteria for a new claims-summarization feature before building the evaluation dataset. The current draft criterion reads: "the summaries should be concise and helpful." Which revised criterion best follows the SMART framework for evaluation design?',
    images: [],
    choices: [
      {
        letter: "A",
        text: "Require summaries to average at least 4 out of 5 on a completeness rubric across a 500-claim sample",
      },
      {
        letter: "B",
        text: "Require summaries to earn a perfect 5 out of 5 completeness score from every adjuster in the sample",
      },
      {
        letter: "C",
        text: "Require summaries to sound less robotic and read more naturally to the adjusters who review them",
      },
      {
        letter: "D",
        text: "Require every summary to be signed off by a senior adjuster before it counts as acceptable",
      },
    ],
    rows: [],
    sources: { source_e: true },
    suggested: { claude: "A", source_e: "A" },
    explanations: {
      claude:
        "Option A is specific (a completeness rubric), measurable (an average of at least 4 out of 5), achievable (it targets an average, not perfection) and relevant to summary quality. It also sets a clear sample of 500 claims. Option B asks for a perfect score from every adjuster, which isn't realistic. Option C is just as subjective and hard to measure as the original draft. Option D is an approval gate run by people, not a success criterion you can measure.",
      source_e:
        'Discussion:\nSelected Answer: A - Correct answer : A — Require summaries to average at least 4 out of 5 on a completeness rubric across a 500-claim sample A . Correct. This criterion is specific (completeness rubric), measurable (numeric threshold), achievable (a 4/5 average rather than perfection), and relevant (tied directly to summary quality), and it defines a concrete sample size for measurement. B . Incorrect. Requiring a perfect score from every adjuster is not achievable in practice; SMART criteria should be realistic targets grounded in frontier model capability, not unattainable perfection. C . Incorrect. "Sound less robotic" and "read more naturally" are not measurable without a defined metric or scale, so this fails the Measurable requirement of SMART criteria. D . Incorrect. This describes a manual sign-off process, not a measurable success criterion for the model\'s output quality, so it does not give the evaluation team a quantifiable target.',
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 148,
    kind: "single",
    text: "A platform engineer sets CLAUDE_CODE_ENABLE_TELEMETRY=1 on every CI runner but the team's OTLP collector never receives any spans, metrics, or logs from Claude Code jobs. No other telemetry variables were configured. What is the most likely cause of the missing data?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "The collector rejects every signal until CLAUDE_CODE_ENHANCED_TELEMETRY_BETA=1 is also set, regardless of which exporters are chosen",
      },
      {
        letter: "B",
        text: "Telemetry is enabled but no exporter was selected, so OTEL_METRICS_EXPORTER and OTEL_LOGS_EXPORTER default to producing no export at all",
      },
      {
        letter: "C",
        text: "The CLI only emits telemetry once the console exporter has been configured first as a required local fallback",
      },
      {
        letter: "D",
        text: "The organization's Admin API key must be exported through OTEL_EXPORTER_OTLP_HEADERS before the CLI will emit any signal",
      },
    ],
    rows: [],
    sources: { source_e: true },
    suggested: { claude: "B", source_e: "B" },
    explanations: {
      claude:
        "CLAUDE_CODE_ENABLE_TELEMETRY=1 only turns telemetry on. You must also choose exporters (e.g., OTEL_METRICS_EXPORTER=otlp, OTEL_LOGS_EXPORTER=otlp) and usually set the protocol and endpoint, or nothing is sent to the collector. A is wrong because the enhanced-telemetry beta flag only affects traces, not metrics or logs. C is wrong because the console exporter is an optional debugging aid, not a requirement. D is wrong because no Admin API key is needed; OTLP headers are optional auth that depends on the collector.",
      source_e:
        "Discussion:\nSelected Answer: B - Correct answer : B — Telemetry is enabled but no exporter was selected, so OTEL_METRICS_EXPORTER and OTEL_LOGS_EXPORTER default to producing no export at all A . Incorrect. The enhanced telemetry beta flag is only required to unlock distributed tracing spans; metrics and log events do not depend on it, and it has no bearing on whether an exporter is configured. B . Correct. Enabling telemetry alone does not choose a destination. Each signal has its own exporter switch (OTEL_METRICS_EXPORTER, OTEL_LOGS_EXPORTER, OTEL_TRACES_EXPORTER), and leaving them unset means nothing is exported even though telemetry generation is on. C . Incorrect. The console exporter is one optional choice among several (otlp, prometheus, console, none); it is not a prerequisite the CLI requires before other exporters will function. D . Incorrect. OTEL_EXPORTER_OTLP_HEADERS carries authentication for the collector endpoint, not an Anthropic Admin API key, and its absence would cause auth failures at the collector, not a total absence of any emitted telemetry.1c",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 149,
    kind: "single",
    text: "An agentic coding assistant runs long sessions that accumulate hundreds of tool calls, and the conversation regularly approaches the model's context window limit before the task is finished. Engineers want strategies that let the session continue productively without losing critical state. Which approaches address this goal?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Enable server-side compaction so earlier turns are automatically summarized once the conversation nears the context window limit",
      },
      {
        letter: "B",
        text: "Configure context editing to clear old tool results once a token threshold is reached, keeping only recent tool use/result pairs",
      },
      {
        letter: "C",
        text: "Use the memory tool to persist critical state to durable storage before old context is cleared, so a session recovers quickly",
      },
      {
        letter: "D",
        text: "Lower the effort parameter to low so Claude generates shorter replies, preventing the context window from ever filling up",
      },
      {
        letter: "E",
        text: "Switch the session to the Message Batches API so each turn runs as an independent asynchronous request with fresh context",
      },
      {
        letter: "F",
        text: "Increase the effort parameter to max so Claude reasons more thoroughly and needs fewer total turns to finish the task",
      },
    ],
    rows: [],
    sources: { source_e: true },
    suggested: { claude: "A", source_e: "A" },
    explanations: {
      claude:
        "Server-side compaction summarizes earlier turns once the conversation nears the context limit, so the session can continue while keeping its important state. That makes it the most complete single answer. Context editing (B) and the memory tool (C) are complementary but partial: B clears tool results and may lose state, and C saves state without freeing any context unless something else clears it. The effort settings (D and F) don't stop hundreds of tool calls from filling the window, and the Batches API (E) runs separate asynchronous requests that break an interactive agent loop with shared state.",
      source_e:
        "Discussion:\nSelected Answer: A - Correct answer s : A, B, C — Enable server-side compaction so earlier turns are automatically summarized once the conversation nears the context window limit; Configure context editing to clear old tool results once a token threshold is reached, keeping only recent tool use/result pairs; Use the memory tool to persist critical state to durable storage before old context is cleared, so a session recovers quickly A . Correct. Server-side compaction is the primary strategy for long-running conversations that approach context window limits: it automatically summarizes earlier turns on the server so the session can continue past the limit. B . Correct. Context editing's tool result clearing removes old tool results once a configured trigger is reached while preserving the most recent tool use/result pairs, directly freeing context space in tool-heavy agentic sessions. C . Correct. The memory tool's multi-session pattern is designed to offload critical state to durable storage before context is cleared or a new session starts, so essential information is not lost when older turns are summarized or removed. D . Lowering effort reduces token spend per turn but does not prevent the accumulated conversation history itself from growing and eventually approaching the context window limit. E . The Batch API is for independent asynchronous requests without immediate responses, not for continuing a single long-running interactive session, and splitting it into fresh-context chunks would lose the conversation's accumulated state. F . Raising effort to max increases token spend per turn for maximum capability; it does not reduce the number of turns needed and does not itself address a growing context window, since higher-effort turns can consume context faster.1c",
    },
    confidence: { claude: "medium" },
    flags: {},
  },
  {
    id: 150,
    kind: "single",
    text: "A team wants to lower per-request cost and latency for a chat feature without switching models or losing response quality on genuinely hard questions. They want the model itself to spend fewer tokens on easy turns while still reasoning thoroughly on complex ones. Which lever should they reach for first?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Lower the effort parameter for routine turns, since it reduces token spend while letting Claude think harder when warranted",
      },
      {
        letter: "B",
        text: "Disable prompt caching entirely, since removing all cached writes always guarantees the very lowest possible token count of all",
      },
      {
        letter: "C",
        text: "Force every request through the Message Batches API, since batch requests are billed at a flat discounted rate",
      },
      {
        letter: "D",
        text: "Set max_tokens to a small fixed value on all requests so Claude cannot generate long responses on hard questions",
      },
    ],
    rows: [],
    sources: { source_e: true },
    suggested: { claude: "A", source_e: "A" },
    explanations: {
      claude:
        "The effort parameter is the built-in way to trade token spend against thoroughness. Lowering it cuts tokens and latency on routine turns, and Claude can still reason more deeply when a question needs it. B is wrong because turning off prompt caching usually raises cost and latency rather than lowering them. C is wrong because the Batches API is asynchronous and doesn't suit an interactive chat. D is wrong because a small hard cap on max_tokens would cut off answers to hard questions and hurt quality.",
      source_e:
        "Discussion:\nSelected Answer: A - Correct answer : A — Lower the effort parameter for routine turns, since it reduces token spend while letting Claude think harder when warranted A . Correct. The effort parameter is described as a behavioral signal that trades thoroughness for token efficiency across text, tool calls, and thinking, within a single model. At lower effort, Claude still thinks on sufficiently difficult problems but spends fewer tokens on simpler ones, which is exactly the described goal. B . Cache writes do cost more than base input, but cache reads cost 90% less; disabling caching entirely removes the possibility of cheap cache reads and would generally increase, not decrease, cost for any repeated content. C . The Batch API requires asynchronous processing without immediate responses, which is incompatible with an interactive chat feature, and it does not adapt token spend to per-turn difficulty. D . A small fixed max_tokens risks truncating responses on genuinely hard questions where more output is needed, directly conflicting with the requirement to preserve quality on complex turns.1c",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 151,
    kind: "single",
    text: "Ahead of launch, a product manager sets a success criterion requiring the model to achieve 100% accuracy on an open-ended reasoning task, with zero tolerance for any incorrect or incomplete answer, matching or exceeding what a domain expert could produce. What is the main problem with this success criterion, and how should it be revised?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "The target is unachievable because it exceeds realistic frontier-model capability. It should instead be grounded in benchmark results, prior experiments, or comparable industry performance.",
      },
      {
        letter: "B",
        text: "The target is not specific enough because it does not name a single numeric metric, so it should be replaced with a quantifiable percentage like a 95% accuracy score, regardless of feasibility.",
      },
      {
        letter: "C",
        text: "The target is not relevant because reasoning tasks should never have accuracy targets; instead, the criterion should specify maximum latency and cost, which are the only meaningful production metrics.",
      },
      {
        letter: "D",
        text: "The target is not measurable because open-ended tasks cannot be scored automatically under any circumstances, so the criterion should rely on subjective human ratings with no automated evaluation.",
      },
    ],
    rows: [],
    sources: { source_e: true },
    suggested: { claude: "A", source_e: "A" },
    explanations: {
      claude:
        'The criterion breaks the "achievable" part of good success criteria. Demanding 100% accuracy with zero tolerance on an open-ended reasoning task is beyond what current frontier models can realistically do. The target should be based on benchmarks, earlier experiments, or comparable industry results. B swaps in an arbitrary number while ignoring whether it is feasible. C is wrong because accuracy targets are valid for reasoning tasks. D is wrong because open-ended tasks can be measured with rubrics, LLM-based grading, and human review together, so they are not impossible to score.',
      source_e:
        "Discussion:\nSelected Answer: A - Correct answer : A — The target is unachievable because it exceeds realistic frontier-model capability. It should instead be grounded in benchmark results, prior experiments, or comparable industry performance. A . Correct. The target of 100% accuracy with zero tolerance is unachievable because it exceeds realistic frontier-model capability. It should be grounded in benchmark results, prior experiments, or comparable industry performance to ensure the success criterion is realistic and attainable. B . Incorrect. The target is already specific: 100% accuracy is a single numeric metric. The real problem is that it is unachievable, not that it lacks specificity, so replacing it with an arbitrary percentage like 95% without considering feasibility does not address the core issue. C . Incorrect. Accuracy targets are relevant and appropriate for reasoning tasks; the problem is the unrealistic threshold, not the use of an accuracy metric. Additionally, latency and cost are not the only meaningful production metrics—accuracy and safety are also critical. D . Incorrect. Open-ended reasoning tasks can be scored automatically using methods like LLM-based evaluation or rubric-based grading, so measurability is not the main problem. The core issue is that the 100% zero-tolerance target is unachievable and not grounded in realistic performance.1c:[",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 152,
    kind: "single",
    text: "A team has been iterating on a claims-processing prompt using the same 200-example development set for every round of refinement. They now want to declare a final winning version before shipping. What should they do before making that final decision?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Evaluate the leading prompt candidate on a separate held-out test set not used during iteration to confirm that improvements generalize beyond the development set.",
      },
      {
        letter: "B",
        text: "Run one more round of refinement on the same 200-example development set, perhaps switching to a different model or adding few-shot examples, to maximize the score before finalizing the prompt.",
      },
      {
        letter: "C",
        text: "Reduce the development set to only the examples that the current prompt candidate already passes, then present the accuracy on that subset as the final metric to make the score appear higher.",
      },
      {
        letter: "D",
        text: "Ship the candidate that achieves the highest score on the 200-example development set right away, as iteratively refining on that same set already demonstrates its production readiness.",
      },
    ],
    rows: [],
    sources: { source_e: true },
    suggested: { claude: "A", source_e: "A" },
    explanations: {
      claude:
        "After many rounds of tuning on the same 200 examples, the prompt has probably overfit to that set, so its score there overstates how well it will do in production. Testing the leading candidate on a separate held-out set that was never used during iteration gives an unbiased check that the gains carry over to new data. B tunes even harder on the same set and makes the overfitting worse. C deliberately inflates the metric by dropping the failures. D treats a score biased by repeated tuning as proof that the prompt is ready to ship.",
      source_e:
        "Discussion:\nSelected Answer: A - Correct answer : A — Evaluate the leading prompt candidate on a separate held-out test set not used during iteration to confirm that improvements generalize beyond the development set. A . Correct. Reusing the same development set throughout iterations risks overfitting, so the candidate may not generalize. Testing on a separate held-out set is essential to confirm that improvements extend beyond the development data. B . Incorrect. Another round of refinement on the same set only deepens overfitting to that specific data, making the prompt less reliable on new examples. Maximizing the development score does not guarantee real-world performance. C . Incorrect. Discarding failing examples creates an artificially high accuracy that masks the prompt's true weaknesses. This cherry-picking prevents fair assessment and leads to an unreliable final metric. D . Incorrect. The highest score on the iteratively used development set likely reflects overfitting to that set's specific patterns. Production readiness requires validation on unseen data to ensure the prompt performs well in practice.1c",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 153,
    kind: "multi",
    text: "A team currently runs a moderately complex data-extraction workflow on Claude Haiku 4.5. Which of the following observations would be valid evidence that the workflow has a model-capability mismatch and should be evaluated on a more capable model like Claude Opus 4.8? (Select all that apply.)",
    images: [],
    choices: [
      {
        letter: "A",
        text: "On a use-case benchmark, accuracy on multi-step reasoning subtasks stays below threshold even after prompt revisions.",
      },
      {
        letter: "B",
        text: "The workflow needs nuanced understanding across long chains of interdependent steps where partial errors compound.",
      },
      {
        letter: "C",
        text: "Manual review shows the extraction errors resemble genuine reasoning mistakes rather than missing or truncated input.",
      },
      {
        letter: "D",
        text: "The team's monthly API spend for the workflow is higher than they originally budgeted for the project.",
      },
      {
        letter: "E",
        text: "The workflow occasionally times out because of ordinary network latency between the client and the API.",
      },
      {
        letter: "F",
        text: "The workflow's prompt was designed for an older model and has not been adapted to the current model's capabilities.",
      },
    ],
    rows: [],
    sources: { source_e: true },
    suggested: { claude: "ABC", source_e: "A" },
    explanations: {
      claude:
        'The question says both "select all that apply" and "choose exactly one," which conflict. A, B and C are all valid and equally strong, so the answer is ABC. A: accuracy on reasoning subtasks stays below threshold after prompt revisions, so the limit is the model. B: long chains of dependent steps with compounding errors need a more capable model. C: the errors are genuine reasoning mistakes, not input or truncation problems. D is about cost, E is a network problem, and F is an outdated prompt that should be fixed before judging the model.',
      source_e:
        "Discussion:\nSelected Answer: A - Correct answer s : A, B, C — On a use-case benchmark, accuracy on multi-step reasoning subtasks stays below threshold even after prompt revisions.; The workflow needs nuanced understanding across long chains of interdependent steps where partial errors compound.; Manual review shows the extraction errors resemble genuine reasoning mistakes rather than missing or truncated input. A . Correct. Accuracy below threshold on multi-step reasoning subtasks that persists after prompt revisions indicates that the model's inherent reasoning capability is insufficient. This persistent underperformance points to a capability ceiling rather than a prompt engineering issue. Evaluating a more capable model like Claude Opus 4.8 is warranted. B . Correct. A workflow that requires nuanced understanding across long chains of interdependent steps, where partial errors compound, is inherently complex and exceeds the typical strengths of a lighter model. Such complexity is a direct signal of a model-capability mismatch. A more capable model is better suited to handle this demanding reasoning. C . Correct. When manual review shows extraction errors are genuine reasoning mistakes rather than issues from missing or truncated input, it highlights a fundamental limitation in the model's reasoning. This suggests the model is failing at logic or understanding, not just input processing. Upgrading the model may address these deep reasoning errors. D . Incorrect. Exceeding the monthly budget is a cost-management concern and does not indicate whether the current model is capable enough for the task. Moving to a more expensive model would likely increase costs, making this observation irrelevant to a capability mismatch. E . Incorrect. Occasional timeouts due to ordinary network latency are an infrastructure issue external to the model. This type of failure does not reflect the model's reasoning ability and can occur with any model regardless of capability. F . Incorrect. A prompt designed for an older model may not leverage the current model's strengths and should be adapted and retested before judging capability. Without prompt optimization, poor performance cannot be attributed to a model-capability mismatch.1c",
    },
    confidence: { claude: "medium" },
    flags: {},
  },
  {
    id: 154,
    kind: "single",
    text: "A compliance analyst asks Claude to review a 40-page vendor contract and flag every clause that conflicts with the company's data-retention policy. In early testing, Claude cites clause numbers and language that do not actually appear in the contract. Which prompting change is most effective at grounding the review in the actual document text for this kind of long-document task?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Ask Claude to answer using its general knowledge of standard contract clauses instead of the specific text, since standard clauses are usually representative",
      },
      {
        letter: "B",
        text: "Instruct Claude to summarize the entire contract into three paragraphs first, then perform the compliance analysis using only that summary as its source",
      },
      {
        letter: "C",
        text: "Reduce the max_tokens parameter for the response so Claude produces a shorter, more focused answer that is less likely to drift from the source contract",
      },
      {
        letter: "D",
        text: "Instruct Claude to first extract exact, word-for-word quotes relevant to data retention, and only then analyze compliance by referencing those extracted quotes",
      },
    ],
    rows: [],
    sources: { source_e: true },
    suggested: { claude: "D", source_e: "D" },
    explanations: {
      claude:
        "The best fix is to have Claude pull exact, word-for-word quotes first and only then do the compliance analysis. This is Anthropic's recommended way to reduce hallucination on long documents. Every flagged clause then points back to text that really is in the contract, and you can check each quote against the source. A makes the problem worse because it tells Claude to rely on general knowledge instead of this contract. B is lossy: a three-paragraph summary drops clause numbers and exact wording, so citations get less accurate. C only shortens the response. It does nothing to tie the answer to the source text.",
      source_e:
        "Discussion:\nSelected Answer: D - Correct answer : D — Instruct Claude to first extract exact, word-for-word quotes relevant to data retention, and only then analyze compliance by referencing those extracted quotes A . Incorrect. Relying on general knowledge instead of the provided document is the hallucination risk being addressed, not a fix for it. B . Incorrect. Summarizing first discards detail and can itself introduce the drift and inaccuracy the task is trying to eliminate. C . Incorrect. Response length has no bearing on whether cited clauses actually appear in the source document. D . Correct. For long documents, having Claude extract word-for-word quotes before analyzing grounds its output in the actual text and reduces hallucinated citations.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 155,
    kind: "single",
    text: "A fintech company's Claude-powered agent can initiate wire transfers through a custom MCP tool. Even though the operations team has configured allowedTools to auto-approve most read and reporting tools, they want every wire-transfer tool call to require a human's explicit approval no matter what permission mode the session is later switched to, including bypassPermissions. Which approach best satisfies this requirement?",
    images: [],
    choices: [
      {
        letter: "A",
        text: 'Register a PreToolUse hook scoped to the wire-transfer tool that returns permissionDecision "ask" for every call, since hooks execute before deny rules, ask rules, the permission mode check, and allow rules, and their decision holds even under bypassPermissions.',
      },
      {
        letter: "B",
        text: "Add a bare allowedTools entry for the wire-transfer tool so it auto-approves, then depend on the canUseTool callback to intercept it, since bare allow rules approve every matching call before canUseTool is ever consulted, so the callback never runs for that tool.",
      },
      {
        letter: "C",
        text: "Switch the session's permission mode to acceptEdits, expecting the wire-transfer tool to fall outside its file-edit scope and always route to canUseTool, though other tools under acceptEdits still fall through to any allow rules that already approve them.",
      },
      {
        letter: "D",
        text: "Add the wire-transfer tool to disallowed_tools with a wildcard pattern so it is blocked by default, then have the canUseTool callback lift the deny rule per call, though deny rules are evaluated before canUseTool runs and cannot be reversed from inside that callback.",
      },
    ],
    rows: [],
    sources: { source_e: true },
    suggested: { claude: "A", source_e: "A" },
    explanations: {
      claude:
        "In the Agent SDK's permission order, hooks run first, before deny rules, the permission mode, allow rules and canUseTool. They still run under bypassPermissions, so a PreToolUse hook that always returns \"ask\" for the wire-transfer tool sends every call to a human whatever the mode. B fails because a bare allow rule approves the call before canUseTool runs, so no human is asked. C fails because acceptEdits is just another mode and gives no protection once someone switches to bypassPermissions. D fails because deny rules are checked before canUseTool and can't be lifted from inside it, so the tool would be blocked instead of approved.",
      source_e:
        'Discussion:\nSelected Answer: A - Correct answer : A — Register a PreToolUse hook scoped to the wire-transfer tool that returns permissionDecision "ask" for every call, since hooks execute before deny rules, ask rules, the permission mode check, and allow rules, and their decision holds even under bypassPermissions. A . Correct. Hooks run first in the evaluation order and a PreToolUse hook\'s decision applies regardless of permission mode, including bypassPermissions, guaranteeing the prompt for this tool. B . Incorrect mechanism. A bare allow-rule entry auto-approves every matching call and the call never reaches canUseTool, so this design silently removes the intended approval step. C . Incorrect. acceptEdits only auto-approves file edits and specific filesystem commands; other tools still fall through to normal permission handling, which could still resolve via an existing allow rule rather than always prompting. D . Incorrect. Deny rules are evaluated before canUseTool in the flow, so the callback has no mechanism to reverse a deny decision for a specific call.1c',
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 156,
    kind: "multi",
    text: "A solutions architect is scoping the ethical-risk controls for a Claude-based assistant that will draft internal performance-review summaries from manager notes across a multinational workforce. The compliance team wants a set of concrete measures that address bias, fairness, and transparency before launch. Which of the following measures should be included? (Select 3)",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Run paired-scenario evaluations comparing summary tone and detail across employee groups given identical underlying performance notes.",
      },
      {
        letter: "B",
        text: "Document, in a form reviewers can inspect, which specific decision factors the assistant is instructed to weigh whenever it drafts a summary.",
      },
      {
        letter: "C",
        text: "Give every employee, regardless of role or seniority, a mechanism to request the specific factors that shaped their own summary.",
      },
      {
        letter: "D",
        text: "Skip bias testing across the initial launch region and only extend testing later if formal complaints get filed after go-live.",
      },
      {
        letter: "E",
        text: "Let each manager's personal phrasing preferences silently override the standardized summary template with absolutely no logging kept.",
      },
      {
        letter: "F",
        text: "Restrict summary review access to a single manager with no secondary sign-off, to keep the rollout process deliberately lightweight.",
      },
    ],
    rows: [],
    sources: { source_e: true },
    suggested: { claude: "ABC", source_e: "A" },
    explanations: {
      claude:
        'The instructions conflict ("Select 3" vs "Choose exactly one"), so I chose the three valid controls; if only one is allowed, A is the strongest. A tests for bias by comparing summaries built from identical notes across employee groups. B documents the decision factors so reviewers can audit them. C lets each employee request the factors behind their own summary, which gives transparency and a way to challenge it. D waits for complaints instead of testing before launch, E hides manager overrides with no log, and F removes second-person review, so all three weaken the controls.',
      source_e:
        "Discussion:\nSelected Answer: A - Correct answer s : A, B, C — Run paired-scenario evaluations comparing summary tone and detail across employee groups given identical underlying performance notes.; Document, in a form reviewers can inspect, which specific decision factors the assistant is instructed to weigh whenever it drafts a summary.; Give every employee, regardless of role or seniority, a mechanism to request the specific factors that shaped their own summary. A . Correct. Paired-scenario testing across demographic groups is a direct, evidence-based way to detect tone or detail disparities that would indicate bias, mirroring how Anthropic evaluates paired requests for evenhandedness. B . Correct. Documenting the decision factors the assistant weighs gives reviewers a transparent, inspectable basis for the summaries, directly addressing the transparency requirement. C . Correct. Giving employees a way to request the factors behind their own summary extends transparency to the people most affected by the assistant's output, supporting fairness and accountability. D . Incorrect. Deferring bias testing until after complaints arise reverses the compliance team's request for pre-launch controls and lets biased summaries reach employees before any check occurs. E . Incorrect. Unlogged silent overrides of the standardized template reintroduce exactly the kind of unaccounted inconsistency that undermines both fairness and transparency. F . Incorrect. A single reviewer with no secondary sign-off removes an accountability check rather than adding one, working against the governance goals of the review.1c",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 157,
    kind: "single",
    text: "A solutions architect is running the first discovery session with a new prospect before recommending any specific Claude model. According to Anthropic's model-selection guidance, which factors should the architect establish as key criteria during this session?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "The specific capabilities the model must have to meet the prospect's needs",
      },
      {
        letter: "B",
        text: "How quickly the model must respond within the prospect's application",
      },
      {
        letter: "C",
        text: "The prospect's available budget for development and production usage",
      },
      {
        letter: "D",
        text: "The exact number of employees currently working in the prospect's IT department",
      },
      {
        letter: "E",
        text: "Which social media platforms the prospect uses for customer marketing",
      },
      {
        letter: "F",
        text: "The version number of the prospect's internal ticketing software",
      },
    ],
    rows: [],
    sources: { source_e: true },
    suggested: { claude: "A", source_e: "A" },
    explanations: {
      claude:
        "Anthropic's model-selection guidance uses three criteria: capabilities, speed (latency) and cost. Capabilities come first because they decide which models can meet the prospect's needs at all. B and C are also part of the guidance, but only one option may be chosen, so A is the best single answer. D, E and F (IT headcount, marketing channels, ticketing software version) don't affect which model to choose.",
      source_e:
        "Discussion:\nSelected Answer: A - Correct answer s : A, B, C — The specific capabilities the model must have to meet the prospect's needs; How quickly the model must respond within the prospect's application; The prospect's available budget for development and production usage A . Correct. Capabilities is one of the key criteria Anthropic's guidance lists to establish before choosing a model. B . Correct. Speed, meaning how quickly the model must respond, is explicitly named as a key criterion to evaluate first. C . Correct. Cost, meaning the budget for development and production usage, is explicitly named as a key criterion to evaluate first. D . Incorrect. Headcount in the IT department is not one of the documented model-selection criteria and does not inform capability, speed, or cost decisions. E . Incorrect. Marketing channel usage is unrelated to model capability, speed, or cost requirements and is not a discovery criterion for model selection. F . Incorrect. A third-party ticketing software version is an integration detail, not one of the capability, speed, or cost criteria used to scope model selection.1b",
    },
    confidence: { claude: "medium" },
    flags: {},
  },
  {
    id: 158,
    kind: "single",
    text: "A financial services customer's compliance team says every AI-generated answer referencing internal policy documents must point to the exact sentence it was drawn from, so auditors can verify the source without re-reading the whole document. Which capability addresses this discovery finding?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Citations, which let Claude reference the exact sentences and passages in source documents used to generate a response",
      },
      {
        letter: "B",
        text: "Search results, which enable natural citations for RAG applications by attaching proper source attribution to search results",
      },
      {
        letter: "C",
        text: "Token counting, which determines the number of tokens in a message before it is sent to Claude",
      },
      {
        letter: "D",
        text: "The Files API, which uploads and manages documents so they do not need to be re-sent with every request",
      },
    ],
    rows: [],
    sources: { source_e: true },
    suggested: { claude: "A", source_e: "A" },
    explanations: {
      claude:
        "Citations let Claude point to the exact sentences and passages in the documents you give it. That is what auditors need to check an answer at the sentence level. Search results (B) also support citations, but they're meant for RAG pipelines that return search-result blocks, not for citing policy documents directly. Token counting (C) and the Files API (D) only deal with cost/size and document storage, and neither tells you where an answer came from.",
      source_e:
        "Discussion:\nSelected Answer: A - Correct answer : A — Citations, which let Claude reference the exact sentences and passages in source documents used to generate a response A . Correct. Citations is documented as grounding responses in source documents with references to the exact sentences and passages used, matching the auditability requirement described. B . Incorrect. Search results attaches source attribution specifically for RAG applications built around a search tool, which is a narrower fit than directly citing provided internal policy documents. C . Incorrect. Token counting measures message size before sending; it has no role in producing verifiable source references for auditors. D . Incorrect. The Files API avoids re-uploading documents across requests but does not itself produce sentence-level source references in responses.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 159,
    kind: "single",
    text: "A customer support tooling vendor still runs Claude Haiku 3.5 in a legacy component and receives Anthropic's notice that the model is retired outside of Bedrock and Google Cloud. Their engineering stakeholders want to know how this affects their committed timeline. What is the accurate expectation to set?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Direct API and other non-Bedrock/Vertex-hosted traffic on Haiku 3.5 must migrate to a supported model before retirement, while deployments specifically on Bedrock or Google Cloud can keep running it under those platforms' own timelines",
      },
      {
        letter: "B",
        text: "The retirement notice only affects new customers who sign up after the announcement date, so the vendor's existing production traffic is permanently exempt regardless of hosting platform",
      },
      {
        letter: "C",
        text: "Retirement notices apply uniformly across every hosting platform including Bedrock and Google Cloud, so all deployments of Haiku 3.5 everywhere must migrate by the same date",
      },
      {
        letter: "D",
        text: "Model retirement only restricts access to the Console UI for prompting Haiku 3.5, while direct Messages API traffic on any platform continues indefinitely unaffected",
      },
    ],
    rows: [],
    sources: { source_e: true },
    suggested: { claude: "A", source_e: "A" },
    explanations: {
      claude:
        "Anthropic's deprecation notes list Claude Haiku 3.5 as retired on the Claude API and other first-party surfaces, but not on Bedrock or Google Cloud Vertex AI. Those platforms run their own model lifecycles. So direct API traffic must move to a supported model, while Bedrock or Vertex deployments follow those platforms' own timelines. B is wrong because retirement applies to all customers, not just new ones. C is wrong because the notice itself excludes Bedrock and Google Cloud. D is wrong because retirement stops API requests, not just Console access.",
      source_e:
        "Discussion:\nSelected Answer: A - Correct answer : A — Direct API and other non-Bedrock/Vertex-hosted traffic on Haiku 3.5 must migrate to a supported model before retirement, while deployments specifically on Bedrock or Google Cloud can keep running it under those platforms' own timelines A . Correct. Haiku 3.5 is documented as retired except on Bedrock and Google Cloud, meaning direct API usage elsewhere must migrate while those two platforms retain their own continuation timelines. B . Incorrect. Retirement affects existing production traffic on the direct API, not just new signups; there is no blanket exemption tied to account age. C . Incorrect. This contradicts the documented exception carved out for Bedrock and Google Cloud, which are explicitly excluded from the retirement on the same schedule. D . Incorrect. Retirement affects the model's availability for actual inference, not merely a Console UI restriction; direct Messages API traffic on the retired platforms is the traffic that must migrate.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 160,
    kind: "single",
    text: "Two months after a customer support assistant goes live, the operations team notices their monthly Claude spend has grown faster than ticket volume and wants to identify which workspace and model combination is driving the increase. Which monitoring approach addresses this?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Query the Usage and Cost Admin API grouped by workspace and model to reconcile spend against token consumption",
      },
      {
        letter: "B",
        text: "Re-run the original evaluation set from the design phase to check whether output quality has regressed",
      },
      {
        letter: "C",
        text: "Increase the agent's allowed_tools scope so it can investigate its own billing records directly",
      },
      {
        letter: "D",
        text: "Ask the support team to manually count tickets handled per day and compare that figure to the invoice total",
      },
    ],
    rows: [],
    sources: { source_e: true },
    suggested: { claude: "A", source_e: "A" },
    explanations: {
      claude:
        "The Usage and Cost Admin API can group token use and cost by workspace and model. That breakdown shows which combination is driving spend and lets the team compare it with token consumption. B checks output quality, not cost. C gives an agent more tool access without need, which is a security risk, and it doesn't produce a cost breakdown. D is manual, error-prone, and can't separate spend by workspace or model.",
      source_e:
        "Discussion:\nSelected Answer: A - Correct answer : A — Query the Usage and Cost Admin API grouped by workspace and model to reconcile spend against token consumption A . Correct - the Usage and Cost Admin API supports grouping by workspace and model, which directly answers where the added spend is coming from. B . Re-running the evaluation set measures output quality, not which workspace or model is responsible for the cost increase. C . Expanding the agent's own tool permissions to inspect billing is unnecessary and unrelated to how usage and cost reporting is retrieved. D . Manually reconciling ticket counts against invoices is far less precise than the granular, per-workspace and per-model data the API already provides.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 161,
    kind: "single",
    text: "A team is documenting the caching architecture for a service where the same large system prompt and tool definitions are sent with nearly every request. The implementation guidance needs to explain how to cut repeated processing cost and latency for that static content. What should the guidance recommend?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Mark the reusable system prompt and tool definitions as cached blocks so repeated requests reuse the prefix instead of reprocessing it.",
      },
      {
        letter: "B",
        text: "Increase the context window to 1M tokens so the large system prompt fits entirely without ever needing to be truncated across requests.",
      },
      {
        letter: "C",
        text: "Move the system prompt into the Files API so it uploads once and Claude re-reads it fresh from storage on every single request.",
      },
      {
        letter: "D",
        text: "Enable batch processing so every request carrying the large system prompt is queued and billed at half price automatically.",
      },
    ],
    rows: [],
    sources: { source_e: true },
    suggested: { claude: "A", source_e: "A" },
    explanations: {
      claude:
        "Prompt caching is built for this case. You put cache_control breakpoints on the static prefix (the tool definitions and the system prompt). Later requests then read that prefix from the cache, which costs much less and returns faster than processing it again. B only adds context capacity and does nothing about repeated processing. C is wrong because the Files API doesn't stop the content from being processed again on every request. D's batch processing gives a discount on asynchronous jobs but adds latency, and it doesn't reuse the shared prefix.",
      source_e:
        "Discussion:\nSelected Answer: A - Correct answer : A — Mark the reusable system prompt and tool definitions as cached blocks so repeated requests reuse the prefix instead of reprocessing it. A . Correct. Prompt caching is designed exactly for this scenario: marking the static system prompt and tool definitions as cached lets repeated requests skip reprocessing that content, reducing both cost and latency. B . Incorrect. A larger context window changes how much content fits in a request but does not stop the same static content from being reprocessed on every call. C . Incorrect. The Files API avoids re-uploading file content, but re-reading a stored file on every request still requires reprocessing it, so it does not address the repeated-processing cost. D . Incorrect. Batch processing is for asynchronous bulk workloads with a discount on the whole request, not a mechanism for avoiding repeated processing of a shared prefix on synchronous calls.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 162,
    kind: "single",
    text: "Your coding-agent product is exceeding its latency budget on Claude Opus 4.8. Before proposing a switch to a smaller model, a colleague suggests first tuning the effort parameter. How should you frame this trade-off to the team?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Adjusting effort trades intelligence for latency and cost within the same model; lowering it from the default may recover budget without the accuracy loss that comes from switching to a different, less capable model.",
      },
      {
        letter: "B",
        text: "The effort parameter governs only tool-call count per turn, not the model’s raw inference latency, so the team should focus on switching to a smaller model that fits the latency budget for the coding-agent product.",
      },
      {
        letter: "C",
        text: "Effort on Claude Opus 4.8 can only be increased, never decreased, which prevents the team from lowering latency through this parameter; therefore, the migration to a model family that offers a tunable effort floor is the correct path to meet the latency budget.",
      },
      {
        letter: "D",
        text: "Effort tuning is only available via the Claude API, not in Claude Code, so the coding-agent product cannot lower latency this way; the team should switch to a model family with native effort controls in Claude Code.",
      },
    ],
    rows: [],
    sources: { source_e: true },
    suggested: { claude: "A", source_e: "A" },
    explanations: {
      claude:
        "I'd frame it this way: the effort parameter trades intelligence for speed and cost inside the same model. Turning it down from the default (high) cuts thinking and token use, which lowers latency, and you keep the model's capability. Switching to a smaller model can cost more accuracy than that. B is wrong because effort affects all token spend, including thinking and response length, not just how many tool calls happen. C is wrong because effort can be lowered as well as raised. D is wrong because Claude Code also exposes effort settings, and the claim that a product can't use the parameter has no basis.",
      source_e:
        'Discussion:\nSelected Answer: A - Correct answer : A — Adjusting effort trades intelligence for latency and cost within the same model; lowering it from the default may recover budget without the accuracy loss that comes from switching to a different, less capable model. A . Correct. Tuning the effort parameter directly trades off intelligence, latency, and cost within the same model; lowering effort from the default can bring latency back within budget while avoiding the accuracy degradation that typically comes from moving to a less capable model. This approach leverages the existing model’s strengths with a controlled trade-off. B . Incorrect. The effort parameter actually controls reasoning depth and token usage, which directly influences raw inference latency, not just the number of tool calls. It is a global control over model intelligence, so adjusting it can meaningfully reduce latency without immediately resorting to a model switch. C . Incorrect. The effort parameter can be set to levels lower than the default, allowing latency to be reduced on Opus 4.8. There is no restriction preventing decreases; thus, tuning effort is a viable first step before considering model migration. D . Incorrect. Effort tuning is available across all surfaces, including Claude Code and the API. The coding-agent product can adjust effort in both environments, so the option’s assertion that it’s API-only is false, making a switch unnecessary on these grounds.1c:["$",',
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 163,
    kind: "multi",
    text: "A solutions architect is designing the initial rollout of Claude Code for a mid-size company with no existing device management. The company has developers on unmanaged laptops, wants centralized visibility into token spend, and needs org-wide policy to reach both local sessions and Claude Code on the web. Which set of decisions correctly matches each requirement to the right mechanism? (Select 3)",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Choose Claude for Teams or Enterprise as the API provider so Claude Code and claude.ai share one per-seat subscription with no infrastructure to run",
      },
      {
        letter: "B",
        text: "Use server-managed settings delivered from the claude.ai admin console, since it reaches both local and web sessions without requiring MDM",
      },
      {
        letter: "C",
        text: "Use the usage dashboard at claude.ai/analytics/claude-code for centralized spend visibility, available on Claude for Teams and Enterprise plans",
      },
      {
        letter: "D",
        text: "Deploy a plist-based managed-settings policy through macOS MDM as the primary policy channel, since it is the strongest enforcement mechanism available",
      },
      {
        letter: "E",
        text: "Rely exclusively on project-level .claude/settings.json files committed to each repository to establish organization-wide policy",
      },
      {
        letter: "F",
        text: "Configure Amazon Bedrock as the API provider so the company can use server-managed settings for centralized policy delivery",
      },
    ],
    rows: [],
    sources: { source_e: true },
    suggested: { claude: "ABC", source_e: "A" },
    explanations: {
      claude:
        "The question asks for 3 answers, even though the footer says to choose one. A: Claude for Teams or Enterprise gives one per-seat subscription covering Claude Code and claude.ai, with no infrastructure to run. B: server-managed settings come from the claude.ai admin console and reach local and web sessions without MDM. C: the claude.ai/analytics/claude-code dashboard shows spend centrally on Teams and Enterprise plans. D needs MDM, which the company doesn't have, and can't reach web sessions. E can be changed by developers, so it can't enforce company-wide policy. F is wrong because server-managed settings need a Teams or Enterprise plan, not Bedrock.",
      source_e:
        "Discussion:\nSelected Answer: A - Correct answer s : A, B, C — Choose Claude for Teams or Enterprise as the API provider so Claude Code and claude.ai share one per-seat subscription with no infrastructure to run; Use server-managed settings delivered from the claude.ai admin console, since it reaches both local and web sessions without requiring MDM; Use the usage dashboard at claude.ai/analytics/claude-code for centralized spend visibility, available on Claude for Teams and Enterprise plans A . Correct. For a company with no infrastructure to run and both Claude Code and claude.ai usage, Claude for Teams or Enterprise as the provider is the default recommendation, combining both products under one per-seat subscription. B . Correct. Server-managed settings are delivered from the admin console with no device management infrastructure required, and unlike endpoint-managed settings, they also reach Claude Code on the web, matching the requirement to cover both surfaces. C . Correct. The usage dashboard at claude.ai/analytics/claude-code is included on Claude for Teams and Enterprise plans and provides the centralized spend visibility the architect needs without building custom OpenTelemetry infrastructure. D . Incorrect. The company has no existing device management, so introducing MDM as the primary channel contradicts the stated constraint; server-managed settings are the appropriate fit for unmanaged devices instead. E . Incorrect. Project-level settings are the lowest-precedence tier below managed settings and can be freely overridden by local or user settings, so they cannot establish organization-wide, non-overridable policy. F . Incorrect. Server-managed settings are explicitly not available when using third-party model providers like Amazon Bedrock; choosing Bedrock would require a self-hosted Claude apps gateway instead of native server-managed settings, and it does not unify Claude Code and claude.ai billing as required.1c",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 164,
    kind: "single",
    text: "A platform team is wiring Claude Code into a locked-down CI pipeline where no human is available to approve prompts, and only a pre-approved set of tools defined in permission rules should ever run. Which permission mode fits this pipeline?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "dontAsk mode, which auto-denies anything not covered by an explicit allow rule",
      },
      {
        letter: "B",
        text: "acceptEdits mode, which auto-approves file edits and common filesystem commands",
      },
      {
        letter: "C",
        text: "plan mode, which restricts Claude to reads and a proposed plan with no execution",
      },
      {
        letter: "D",
        text: "auto mode, which relies on a classifier to approve most actions in real time",
      },
    ],
    rows: [],
    sources: { source_e: true },
    suggested: { claude: "A", source_e: "A" },
    explanations: {
      claude:
        "dontAsk mode never asks for approval. It automatically denies any tool that isn't pre-approved by an allow rule, which suits a non-interactive, locked-down CI pipeline. acceptEdits still asks before running other actions and doesn't restrict tools to the allow list. Plan mode stops all execution, so the pipeline can't run its approved tools. Auto mode lets a classifier approve actions as they come up, which goes against the rule that only explicitly pre-approved tools should run.",
      source_e:
        "Discussion:\nSelected Answer: A - Correct answer : A — dontAsk mode, which auto-denies anything not covered by an explicit allow rule A . Correct. dontAsk mode only executes actions matching pre-approved allow rules and read-only commands, auto-denying everything else instead of prompting, which makes a session fully non-interactive and safe for a CI pipeline with no human available. B . Incorrect. acceptEdits still prompts for Bash commands outside its narrow auto-approved filesystem set, so an unattended CI run could stall waiting on a prompt that no human is present to answer. C . Incorrect. plan mode prevents any execution at all, including of pre-approved tools, so it cannot let a pipeline actually apply pre-approved fixes or changes. D . Incorrect. auto mode uses a classifier to approve actions dynamically rather than restricting execution to a fixed, pre-approved allow list, which does not match the requirement that only pre-approved tools ever run.",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 165,
    kind: "single",
    text: 'During a long debugging session, Claude Code raises "Autocompact is thrashing: the context refilled to the limit..." immediately after automatic compaction completes, and it stops retrying. The team was asking Claude to read an entire 40,000-line production log file to find the root cause of an outage. What is the most effective way to recover and continue the investigation?',
    images: [],
    choices: [
      {
        letter: "A",
        text: "Raise CLAUDE_CODE_MAX_RETRIES so Claude Code keeps retrying compaction until the log file finishes loading successfully.",
      },
      {
        letter: "B",
        text: "Ask Claude to read the log file in smaller chunks, such as a specific line range, or delegate the analysis to a subagent instead.",
      },
      {
        letter: "C",
        text: "Set DISABLE_AUTO_COMPACT so Claude Code stops summarizing history and keeps the entire log output available for reference.",
      },
      {
        letter: "D",
        text: "Run /clear to discard the conversation, then paste only the final error line from the log file into a fresh session.",
      },
    ],
    rows: [],
    sources: { source_e: true },
    suggested: { claude: "B", source_e: "B" },
    explanations: {
      claude:
        "The thrashing error means one large read, the 40,000-line log, fills the context again right after each compaction. So the fix is to make that read smaller. You can read specific line ranges or chunks, or hand the log to a subagent. A subagent works in its own context window and returns only a short summary. A is wrong because more retries just repeat the same refill loop. C is wrong because turning off auto-compaction does not make the log fit; you would simply hit the hard context limit. D is wrong because pasting only the final error line throws away the evidence you need to find the root cause.",
      source_e:
        "Discussion:\nSelected Answer: B - Correct answer : B — Ask Claude to read the log file in smaller chunks, such as a specific line range, or delegate the analysis to a subagent instead. A . Incorrect. CLAUDE_CODE_MAX_RETRIES governs retries of failed API requests, not the compaction-thrashing loop. Thrashing happens because the file itself refills the context after each compaction, so retrying compaction more times does not solve the underlying problem. B . Correct. Auto-compaction succeeded but the oversized file output immediately refilled the context window several times in a row, so Claude Code stopped retrying to avoid wasted API calls. Reading the file in smaller chunks or moving the work to a subagent's separate context window is the documented recovery path. C . Incorrect. Disabling auto-compaction removes the safeguard that prevents the context window from overflowing, so it would make the thrashing problem worse, not better, since the full log would still need to fit in context. D . Incorrect. This is more drastic than necessary and discards useful investigation context. The documented recovery steps are to chunk the file, use a targeted /compact, or delegate to a subagent, not to abandon the conversation entirely.1c",
    },
    confidence: { claude: "high" },
    flags: {},
  },
  {
    id: 166,
    kind: "single",
    text: "A team's project relies on an internal MCP server for ticket lookups. Running /mcp shows the server status as connected, but Claude reports it has no tools available from that server and cannot look up tickets. What is the correct next step to diagnose the failure?",
    images: [],
    choices: [
      {
        letter: "A",
        text: "Select Reconnect for the server from /mcp, and if the tool count stays at zero, run claude --debug mcp to see the server's stderr output.",
      },
      {
        letter: "B",
        text: "Edit .mcp.json to change the server's command from a relative path to an absolute path, since a relative path always prevents any tools from loading.",
      },
      {
        letter: "C",
        text: "Approve the server from /mcp again, since project-scoped MCP servers silently stop returning tools after the one-time approval expires.",
      },
      {
        letter: "D",
        text: "Restart Claude Code with claude --safe-mode, since a server that reports zero tools while connected is always disabled under safe mode.",
      },
    ],
    rows: [],
    sources: { source_e: true },
    suggested: { claude: "A", source_e: "A" },
    explanations: {
      claude:
        "A \"connected\" status means the server process started and the MCP handshake worked. The failure is in tool discovery, so the right move is to reconnect from /mcp to ask for the tool list again. If it's still zero, run claude --debug mcp to see the server's stderr and find out why it returns no tools (startup error, missing env var or credentials, backend it can't reach). B is wrong because a bad relative path would stop the server connecting at all, not leave it connected with zero tools, and it isn't \"always\" a problem. C invents an approval that expires. D invents a safe-mode behavior and wouldn't diagnose anything.",
      source_e:
        "Discussion:\nSelected Answer: A - Correct answer : A — Select Reconnect for the server from /mcp, and if the tool count stays at zero, run claude --debug mcp to see the server's stderr output. A . Correct. A server that shows connected but lists zero tools has started but isn't returning a tool list. The documented step is to select Reconnect from /mcp, and if the count stays at zero, run claude --debug mcp to inspect the server's stderr output. B . Incorrect. A relative path in command or args typically causes the server to fail to start entirely, which shows as failed in /mcp, not connected with zero tools. That is not the situation described here. C . Incorrect. Project-scoped approval does not silently expire; once approved, a server stays enabled. This does not explain a connected server returning no tools. D . Incorrect. Safe mode disables all MCP servers for the session, so the server would not show as connected at all, let alone connected with zero tools. This is not a diagnostic step for this symptom.1c",
    },
    confidence: { claude: "high" },
    flags: {},
  },
];
