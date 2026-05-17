import fs from "node:fs";

const workflow = JSON.parse(fs.readFileSync(new URL("../continuous-ops-automation-router.workflow.json", import.meta.url), "utf8"));

const nodeNames = new Set((workflow.nodes || []).map((node) => node.name));
const requiredNodes = [
  "Webhook - Ops Automation Request",
  "Classify Ops Automation Type",
  "Security Readiness Gate",
  "IF Security Ready",
  "Build Dry-Run Plan",
  "Block Until Security Mapped",
  "Summarize Ops Build",
  "Respond With Ops Plan"
];

const missingNodes = requiredNodes.filter((name) => !nodeNames.has(name));
const serialized = JSON.stringify(workflow).toLowerCase();
const requiredSignals = ["order", "pdf", "drive", "email", "lead", "credential", "pii", "access control", "dry-run"];
const missingSignals = requiredSignals.filter((signal) => !serialized.includes(signal));

const result = {
  status: missingNodes.length || missingSignals.length ? "FAIL" : "PASS",
  workflowName: workflow.name,
  nodeCount: workflow.nodes?.length || 0,
  missingNodes,
  missingSignals
};

console.log(JSON.stringify(result, null, 2));
if (result.status !== "PASS") process.exit(1);

