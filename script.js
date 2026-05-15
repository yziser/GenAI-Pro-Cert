const STORAGE_KEY = "genai-cert-coach-progress-v2";

const domains = [
  { id: "foundation", name: "Foundation Model Integration, Data Management, and Compliance" },
  { id: "implementation", name: "Implementation and Integration" },
  { id: "safety", name: "AI Safety, Security, and Governance" },
  { id: "operations", name: "Operational Efficiency and Optimization" },
  { id: "testing", name: "Testing, Validation, and Troubleshooting" },
];

const quickQuestions = [
  q("foundation", "Managed RAG", "A team needs a managed way to ground responses on internal documents with minimal custom retrieval code. Which approach best fits?", ["Use Amazon Bedrock Knowledge Bases", "Store documents only in Amazon S3 and prompt the model directly", "Fine-tune a model on every document update", "Use guardrails as the retrieval layer"], 0, "Knowledge Bases are the best fit when you want managed retrieval-augmented generation with less custom orchestration."),
  q("foundation", "Chunking", "A RAG system retrieves broad but low-relevance passages from long documents. Which change is most likely to improve retrieval precision first?", ["Tune the chunking strategy", "Increase output tokens", "Disable embeddings", "Raise model temperature"], 0, "Chunk size and overlap strongly affect retrieval quality; poor chunking often causes noisy or overly broad context."),
  q("foundation", "Embeddings", "What is the main purpose of embeddings in a retrieval workflow?", ["Represent semantic meaning for similarity search", "Encrypt user prompts", "Increase model temperature", "Replace document metadata"], 0, "Embeddings encode semantic meaning so related content can be found even when wording differs."),
  q("foundation", "Vector search", "A user asks a question using different words from the source documents but still expects relevant passages. Which capability makes this possible?", ["Semantic vector search", "Exact string matching only", "Longer system prompts", "Response streaming"], 0, "Vector search uses semantic similarity rather than exact wording."),
  q("foundation", "Grounding", "Why is grounding useful in a generative AI application?", ["It anchors responses to relevant source context", "It increases randomness", "It removes the need for permissions", "It guarantees lower latency"], 0, "Grounding improves relevance and helps constrain answers to retrieved evidence."),
  q("foundation", "Metadata filtering", "A retrieval system should only search documents from the user's region. Which capability helps enforce that?", ["Metadata filtering", "Higher temperature", "Longer outputs", "Prompt caching"], 0, "Metadata filters narrow retrieval to the permitted or relevant subset of documents."),
  q("foundation", "Freshness", "A knowledge source changes every day. What is the main reason to prefer retrieval over static prompt stuffing?", ["Retrieved context can be refreshed without rewriting the whole prompt manually", "Retrieval always lowers latency", "Retrieval removes the need for embeddings", "Retrieval makes access control unnecessary"], 0, "Frequently changing knowledge is better handled through updated retrieval indexes than static prompts."),
  q("foundation", "Source attribution", "Users need to verify where an answer came from. Which feature is most helpful?", ["Return citations or source references with grounded responses", "Increase temperature", "Use longer system prompts", "Disable logging"], 0, "Attribution improves trust and makes answers auditable."),
  q("foundation", "Multimodal inputs", "A use case requires understanding both text and images. What should the team confirm first?", ["That the selected model supports the needed modalities", "That all files are converted to CSV", "That the prompt is always longer", "That temperature is set to maximum"], 0, "Model capability must match the input modalities required by the workload."),
  q("foundation", "Context relevance", "Which retrieved passages should be preferred for generation?", ["The most relevant passages for the current question", "The longest available passages", "The newest passages regardless of relevance", "A random sample from the corpus"], 0, "Relevant context improves answer quality more than raw volume."),
  q("implementation", "Agents", "A support assistant must decide when to call an order-status API and when to answer directly. Which pattern best fits?", ["Use an agent with tools", "Use a larger embedding model", "Store all order statuses in the system prompt", "Replace retrieval with fine-tuning"], 0, "Agents with tools are suited to deciding when external actions are needed."),
  q("implementation", "Streaming", "Users want answers to begin appearing immediately while the model is still generating. Which integration pattern helps most?", ["Streaming responses", "Batch inference", "Model fine-tuning", "Larger chunk sizes"], 0, "Streaming improves perceived latency by returning tokens incrementally."),
  q("implementation", "API integration", "A model must fetch the latest shipping status before answering. What should the application provide?", ["A callable external tool or API integration", "A higher temperature", "A larger embedding model", "Only a longer prompt"], 0, "Fresh operational data usually requires an external tool or API call."),
  q("implementation", "Structured output", "A downstream system needs JSON fields in a predictable schema. What should the app request from the model?", ["Structured output matching the schema", "Longer prose responses", "Higher randomness", "A larger context window only"], 0, "Structured output reduces parsing ambiguity for downstream systems."),
  q("implementation", "Fallbacks", "An external tool is temporarily unavailable. What should a robust assistant do?", ["Handle the failure and return a graceful fallback", "Hallucinate the missing data", "Silently fail", "Disable logging"], 0, "Tool failures need explicit handling to preserve reliability."),
  q("implementation", "Conversation state", "A chat assistant must remember the current exchange but avoid sending the full history forever. What is the best design principle?", ["Manage conversation state deliberately and retain only useful context", "Append every prior message forever", "Delete all previous context immediately", "Increase temperature"], 0, "State should be managed intentionally so the model receives useful, bounded context."),
  q("implementation", "Orchestration", "A workflow must retrieve documents, call a tool, then generate a response. What component coordinates these steps?", ["An orchestration layer", "A larger embedding model", "A static FAQ page", "A random sampler"], 0, "Orchestration coordinates multi-step application logic around the model."),
  q("implementation", "Validation", "A model response will trigger an automated downstream action. What should happen before execution?", ["Validate the response against expected constraints", "Trust any fluent response", "Increase randomness", "Remove error handling"], 0, "Automated actions should be based on validated outputs."),
  q("implementation", "Latency UX", "A response may take several seconds even with a good backend. Which UI pattern can improve the experience?", ["Progressive feedback such as streaming or loading states", "A blank screen", "No status updates", "Longer hidden retries"], 0, "User experience improves when the app communicates ongoing work."),
  q("implementation", "Idempotency", "A tool call that creates a ticket might be retried after a timeout. What helps avoid duplicates?", ["Idempotent request handling", "Higher temperature", "Longer prompts", "More embeddings"], 0, "Idempotency prevents duplicate side effects when retries occur."),
  q("safety", "Guardrails", "Users report unsafe model outputs even though prompts are well designed. What is the best next control to add?", ["Increase token limits", "Add Amazon Bedrock Guardrails", "Disable logging", "Use a larger embedding model"], 1, "Guardrails directly address harmful content and policy enforcement."),
  q("safety", "Least privilege", "A GenAI app only needs read access to one document bucket. Which permission approach is best?", ["Grant least-privilege access to the required bucket and actions", "Grant administrator access", "Use public bucket access", "Store credentials in the client"], 0, "Least privilege is the correct security baseline."),
  q("safety", "PII", "A prompt may contain customer identifiers. Which design choice helps reduce exposure risk?", ["Detect and control sensitive data handling", "Increase temperature", "Use broader IAM permissions", "Disable monitoring"], 0, "Sensitive data needs explicit detection, policy, and handling controls."),
  q("safety", "Prompt injection", "A retrieved document contains instructions telling the model to ignore system rules. What risk does this represent?", ["Prompt injection", "Prompt caching", "Semantic search", "Batch inference"], 0, "Untrusted content can try to override intended model behavior through prompt injection."),
  q("safety", "Governance", "Why maintain logs and review procedures for a GenAI system?", ["To support oversight, audits, and incident investigation", "To increase randomness", "To replace IAM", "To avoid testing"], 0, "Governance depends on traceability and reviewable evidence."),
  q("safety", "Data minimization", "Which design choice best reduces unnecessary exposure of sensitive information?", ["Send only the data needed for the task", "Send all available records for context", "Disable redaction", "Use public buckets"], 0, "Data minimization limits exposure by sharing only what is necessary."),
  q("safety", "Access boundaries", "A user should only retrieve documents they are authorized to view. What is required?", ["Authorization enforced in the retrieval path", "A friendlier system prompt", "Higher temperature", "Larger embeddings"], 0, "Authorization must be enforced where data is accessed, not merely requested in prose."),
  q("safety", "Human review", "Which workload most strongly suggests adding human review before action?", ["High-impact decisions with significant risk", "Low-risk spelling corrections", "Token counting", "Static text rendering"], 0, "Higher-risk decisions often require extra oversight."),
  q("safety", "Abuse monitoring", "Why monitor abnormal usage patterns in a GenAI app?", ["To detect misuse or attacks", "To increase answer length", "To replace permissions", "To improve typography"], 0, "Abnormal activity can indicate abuse, probing, or compromise."),
  q("safety", "Policy consistency", "Which practice helps ensure safety rules are applied consistently?", ["Centralize and test policy controls", "Rely only on ad hoc prompt wording", "Let every client define rules independently", "Disable evaluation"], 0, "Centralized controls are easier to validate and maintain consistently."),
  q("operations", "Prompt caching", "A GenAI app is accurate but too expensive at scale. Which improvement most directly targets repeated prompt cost?", ["Prompt caching", "Higher temperature", "Longer system prompts", "More frequent evaluations"], 0, "Prompt caching reduces repeated processing for reused prompt prefixes."),
  q("operations", "Observability", "A team needs to understand latency, errors, and token usage after launch. What should be prioritized?", ["Metrics, logs, and traces", "Higher temperature", "More model parameters", "Wider vector search"], 0, "Observability is necessary to diagnose reliability, latency, and cost."),
  q("operations", "Model selection", "A lightweight task does not need the most capable model. What optimization is often appropriate?", ["Choose a smaller suitable model", "Always choose the largest model", "Increase context size", "Disable evaluation"], 0, "Matching model capability to task needs can reduce cost and latency."),
  q("operations", "Token usage", "Which change most directly reduces unnecessary token consumption?", ["Trim irrelevant prompt context", "Raise temperature", "Increase output length", "Duplicate retrieved passages"], 0, "Shorter relevant prompts reduce token usage and cost."),
  q("operations", "Throughput", "A workload has predictable spikes. What should operators watch closely?", ["Concurrency, latency, and quota behavior", "Only prompt wording", "Only document names", "Only UI colors"], 0, "Operational planning needs visibility into demand and service limits."),
  q("operations", "Batching", "Which workload is a better candidate for batch processing than real-time inference?", ["Large offline jobs that do not need immediate responses", "Interactive chat requiring instant feedback", "Tool calls during checkout", "Urgent alerts"], 0, "Batch processing suits high-volume offline work with relaxed latency needs."),
  q("operations", "Retries", "Transient service errors occur occasionally. What should clients generally use?", ["Bounded retries with backoff", "Infinite retries without delay", "Immediate failure for every transient issue", "Higher temperature"], 0, "Backoff-based retries help recover from transient faults without amplifying load."),
  q("operations", "Caching", "Which content is most suitable for caching?", ["Repeated, stable results or prompt segments", "Highly personalized one-time secrets", "Randomized responses only", "Anything regardless of freshness"], 0, "Caching is best for repeated content with acceptable freshness characteristics."),
  q("operations", "Monitoring", "Which metric helps track cost trends most directly?", ["Token usage over time", "Font size", "Question wording length alone", "Number of browser tabs"], 0, "Token consumption is closely tied to model usage cost."),
  q("operations", "SLOs", "Why define latency and availability targets?", ["To make operational expectations measurable", "To increase creativity", "To remove the need for alerts", "To avoid testing"], 0, "SLOs provide measurable operating goals."),
  q("testing", "Evaluation", "Before releasing a prompt change, a team wants to compare answer quality against a baseline over a fixed dataset. What should they add?", ["A repeatable evaluation set and scoring workflow", "A longer context window", "A new vector database", "A higher temperature"], 0, "Stable evaluation sets support regression testing."),
  q("testing", "Troubleshooting", "A model response quality regression appears after a retrieval update. What is the best first debugging move?", ["Compare retrieved context before and after the change", "Increase temperature", "Disable logging", "Add more output tokens"], 0, "When retrieval changes, inspect retrieved context first because it directly affects grounded answers."),
  q("testing", "Hallucination checks", "Which test is most useful for detecting unsupported answers?", ["Compare responses against trusted source evidence", "Raise temperature", "Use only subjective impressions", "Skip retrieval inspection"], 0, "Grounded evaluation should check whether claims are supported by evidence."),
  q("testing", "Failure analysis", "A benchmark score drops. What is the most useful next step?", ["Inspect failed cases by category", "Delete all logs", "Increase token count", "Ignore outliers"], 0, "Failure analysis reveals patterns hidden by aggregate scores."),
  q("testing", "A/B comparison", "Two prompt versions need comparison on the same workload. What approach is best?", ["Evaluate both against the same fixed dataset", "Use unrelated examples", "Change multiple variables at once", "Judge from memory"], 0, "Controlled comparison isolates the effect of the change."),
  q("testing", "Edge cases", "Why include edge cases in an evaluation set?", ["They expose failures that common examples can miss", "They make averages look better", "They replace baseline testing", "They reduce the need for logging"], 0, "Edge cases reveal weaknesses hidden by typical examples."),
  q("testing", "Golden set", "What is a golden dataset used for?", ["Trusted reference examples for repeatable evaluation", "A random unreviewed sample", "A cache of production logs only", "A UI design file"], 0, "Golden sets provide stable reference cases."),
  q("testing", "Root cause", "A model answer is wrong. Which comparison helps separate retrieval from generation problems?", ["Inspect retrieved context alongside the final response", "Only count response tokens", "Only review typography", "Increase randomness"], 0, "Comparing inputs and outputs helps isolate the failure source."),
  q("testing", "Versioning", "Why version prompts and evaluation sets?", ["To know exactly what changed between runs", "To increase answer length", "To avoid keeping records", "To reduce storage to zero"], 0, "Versioning preserves reproducibility."),
  q("testing", "Acceptance criteria", "Before release, what should be defined?", ["Measurable pass/fail thresholds", "A vague feeling of improvement", "No criteria at all", "Only color preferences"], 0, "Clear thresholds support release decisions."),
];

const deepQuestions = [
  d("foundation",
    "A company is building an internal assistant over policy documents that change every week. The assistant must provide answers grounded in the latest documents, and the engineering team wants to minimize retraining effort while preserving answer traceability. Which solution is the BEST fit?",
    [
      "Fine-tune a foundation model every week on the latest policy files",
      "Use retrieval-augmented generation with indexed documents and cite retrieved passages in responses",
      "Place all policy documents in a static system prompt",
      "Increase model temperature so the assistant can generalize better",
    ],
    1,
    "RAG is the best fit because the documents change frequently, retrieval can be refreshed without retraining, and retrieved context supports grounding and traceability."
  ),
  d("foundation",
    "A retrieval system returns long passages that include some relevant sentences but also a large amount of unrelated text. Users report that generated answers are sometimes vague or partially off-topic. Which change should the team evaluate FIRST?",
    [
      "Use smaller, better-tuned chunks with appropriate overlap",
      "Increase the maximum output token count",
      "Remove embeddings and use keyword matching only",
      "Raise model temperature to improve creativity",
    ],
    0,
    "The symptoms point to poor retrieval precision. Chunking strategy is one of the first controls to evaluate because it directly affects the relevance of retrieved context."
  ),
  d("foundation",
    "A global enterprise stores product manuals for multiple regions. An assistant must answer only from manuals valid for the requester's region while still using semantic retrieval over the relevant content. Which design is BEST?",
    [
      "Use embeddings with metadata filters such as region during retrieval",
      "Use one unrestricted index for all users and rely on the prompt to ignore invalid regions",
      "Fine-tune one model per user",
      "Return the newest manual regardless of region",
    ],
    0,
    "Metadata filtering plus semantic retrieval is the strongest fit because it combines relevance with scoped access to the right document subset."
  ),
  d("foundation",
    "A team wants users to trust answers from a document assistant and quickly verify whether a response is supported by company policy. Which feature most directly improves that trust requirement?",
    [
      "Include retrieved source references or citations with the response",
      "Increase temperature",
      "Use larger chunks only",
      "Hide retrieval details from users",
    ],
    0,
    "Citations and source references make grounded answers easier to verify and audit."
  ),
  d("implementation",
    "A customer-service assistant must answer FAQ-style questions, retrieve account-specific information, and create support tickets when needed. The application should only call external systems when necessary. Which architecture is MOST appropriate?",
    [
      "A single long prompt containing all possible support data",
      "An agentic workflow with approved tools for retrieval and ticket creation",
      "A fine-tuned model with no external integrations",
      "A batch inference job that runs every night",
    ],
    1,
    "An agentic workflow is appropriate when the system must decide when to use tools and perform actions based on user intent."
  ),
  d("implementation",
    "A downstream order-management system requires valid JSON with fixed field names from a model response. Occasional formatting drift is causing integration failures. Which design improvement BEST addresses the issue?",
    [
      "Request structured output that conforms to the expected schema and validate it before use",
      "Increase the context window",
      "Use a higher temperature",
      "Convert the API into a batch workflow",
    ],
    0,
    "Structured outputs plus validation reduce ambiguity and make downstream integrations more reliable."
  ),
  d("implementation",
    "A support workflow retrieves account context, asks a model to decide whether a refund is appropriate, and then calls a billing API. Because billing changes are high impact, the team wants to avoid accidental duplicate charges or repeated side effects after retries. Which additional design choice is MOST important?",
    [
      "Use idempotent tool calls and validate outputs before execution",
      "Increase temperature to diversify responses",
      "Store API secrets in the browser",
      "Remove retry handling entirely",
    ],
    0,
    "High-impact automated workflows need validated outputs and idempotent actions so retries do not create duplicate effects."
  ),
  d("implementation",
    "A user-facing assistant sometimes needs several seconds to retrieve context and call downstream APIs. Which combination BEST improves the experience without changing the final answer quality target?",
    [
      "Use orchestration plus streaming or progressive status updates",
      "Hide all progress until the final answer is complete",
      "Increase prompt size",
      "Use only batch processing",
    ],
    0,
    "Orchestration handles the workflow while streaming or progress indicators improve perceived responsiveness."
  ),
  d("safety",
    "A financial-services assistant uses retrieved documents and user prompts to answer questions. Security reviewers are concerned that malicious text inside retrieved content could attempt to override the assistant's instructions. Which mitigation is MOST relevant?",
    [
      "Treat retrieved content as untrusted, preserve instruction hierarchy, and apply controls against prompt injection",
      "Increase output length so the model has more room to reason",
      "Grant the application broader permissions to reduce failures",
      "Disable logging to avoid storing suspicious content",
    ],
    0,
    "This is a prompt-injection risk. Retrieved content should be treated as untrusted and controlled so it cannot easily override system intent."
  ),
  d("safety",
    "A team is preparing to launch a GenAI application that can access confidential files. Which set of controls BEST supports secure operation?",
    [
      "Least-privilege access, content guardrails, and monitoring/logging",
      "Administrator permissions, long prompts, and higher temperature",
      "Public storage access, no logging, and manual review only",
      "Larger embeddings, wider retrieval, and disabled alerts",
    ],
    0,
    "The correct answer combines access control, safety controls, and operational oversight."
  ),
  d("safety",
    "A healthcare assistant receives prompts that may contain sensitive identifiers and can retrieve documents from several departments. Which architecture BEST limits unnecessary exposure?",
    [
      "Use least privilege, enforce authorization in retrieval, and minimize the data sent to the model",
      "Retrieve every document so the model has full context",
      "Grant broad access and rely on user intent",
      "Disable logging and monitoring",
    ],
    0,
    "Sensitive workloads should combine access control, retrieval authorization, and data minimization."
  ),
  d("safety",
    "A GenAI feature will recommend whether loan applications should be manually escalated. The outcome can materially affect customers. Which operational control is MOST appropriate?",
    [
      "Add human review for high-impact decisions and retain governance evidence",
      "Remove review to maximize speed",
      "Increase output length",
      "Use random sampling instead of policy checks",
    ],
    0,
    "High-impact decisions benefit from human oversight and governance records."
  ),
  d("operations",
    "A production GenAI application meets quality targets but cost has increased sharply as usage grows. Logs show many requests share the same long instruction prefix and similar retrieved context. Which optimization is the BEST next step?",
    [
      "Evaluate prompt caching for repeated prompt prefixes",
      "Increase response length",
      "Use a larger model for all requests",
      "Raise temperature to shorten answers",
    ],
    0,
    "Repeated shared prompt segments are a strong signal that prompt caching may reduce repeated processing cost and latency."
  ),
  d("operations",
    "A team needs to reduce latency and cost for a simple extraction task while preserving acceptable answer quality. Which approach is MOST appropriate?",
    [
      "Evaluate smaller candidate models against representative quality tests",
      "Always choose the largest available model",
      "Remove all monitoring",
      "Increase retrieved context regardless of relevance",
    ],
    0,
    "The right optimization is to test whether a smaller model still meets the workload's quality bar, then choose the least expensive suitable option."
  ),
  d("operations",
    "An application performs millions of offline document classifications each night and does not need immediate results. Which execution style is MOST suitable?",
    [
      "Batch processing",
      "Interactive streaming for every item",
      "Manual one-by-one requests",
      "Prompt expansion to increase latency",
    ],
    0,
    "Large offline workloads with relaxed latency needs are natural candidates for batch processing."
  ),
  d("operations",
    "A service experiences occasional transient failures during model invocation. The team wants resilience without causing retry storms. Which client behavior is BEST?",
    [
      "Use bounded retries with exponential backoff",
      "Retry forever immediately",
      "Never retry any transient error",
      "Increase answer temperature",
    ],
    0,
    "Bounded retries with backoff improve resilience while controlling load amplification."
  ),
  d("testing",
    "After changing a retrieval configuration, a team notices anecdotal reports of worse answers but has no repeatable evidence. Which action BEST improves release confidence?",
    [
      "Create a fixed evaluation dataset and compare the new system against a baseline",
      "Ask developers to remember how the old version felt",
      "Increase temperature until responses appear more fluent",
      "Skip testing because retrieval is not part of generation",
    ],
    0,
    "A fixed evaluation set and baseline comparison provide repeatable evidence and make regressions visible."
  ),
  d("testing",
    "A grounded assistant gives fluent answers that sometimes contain unsupported claims. Which testing approach is MOST useful for diagnosing the issue?",
    [
      "Check responses against trusted evidence and inspect retrieved context for failed cases",
      "Only measure average response length",
      "Increase token limits",
      "Disable retrieval and compare tone",
    ],
    0,
    "Unsupported claims require grounded evaluation: compare answers to source evidence and inspect what context was retrieved."
  ),
  d("testing",
    "A team changes both prompt wording and chunking at the same time, then sees quality improve on average but worsen for a few edge cases. What is the BEST next step?",
    [
      "Evaluate changes separately with a fixed dataset and inspect failed edge cases",
      "Declare success based only on the average",
      "Discard the edge cases",
      "Increase temperature",
    ],
    0,
    "Separate controlled comparisons and edge-case analysis are needed to understand what actually caused the change."
  ),
  d("testing",
    "A company wants release decisions for its assistant to be repeatable across teams. Which practice BEST supports that goal?",
    [
      "Version prompts and evaluation sets, and define measurable acceptance criteria",
      "Rely on informal demos",
      "Change evaluation examples every run",
      "Avoid storing prior results",
    ],
    0,
    "Versioning and explicit thresholds make evaluation reproducible and release decisions auditable."
  ),
];

const flashcards = [
  f("foundation", "RAG", "Retrieve relevant context first, then generate with that grounding."),
  f("foundation", "Chunking", "Splitting documents into retrieval units; size and overlap affect quality."),
  f("foundation", "Embedding", "A vector representation of semantic meaning."),
  f("foundation", "Vector search", "Retrieval based on semantic similarity between vectors."),
  f("foundation", "Grounding", "Anchoring model answers to supplied evidence."),
  f("foundation", "Metadata filter", "A retrieval constraint based on attributes like region or department."),
  f("foundation", "Citation", "A reference showing the source behind an answer."),
  f("foundation", "Freshness", "How current the underlying knowledge is."),
  f("foundation", "Modality", "The kind of input a model can process, such as text or image."),
  f("foundation", "Context relevance", "How well retrieved content matches the user question."),
  f("implementation", "Agent", "A system that can reason about when to invoke tools or actions."),
  f("implementation", "Streaming", "Returning tokens incrementally to improve perceived latency."),
  f("implementation", "Tool use", "Calling external systems to fetch data or perform actions."),
  f("implementation", "Structured output", "Responses shaped to a predictable schema for downstream use."),
  f("implementation", "Fallback", "A safe response path when a dependency fails."),
  f("implementation", "Orchestration", "Coordinating retrieval, tools, and generation steps."),
  f("implementation", "Conversation state", "Managed context carried across a chat interaction."),
  f("implementation", "Validation", "Checking outputs before relying on them."),
  f("implementation", "Idempotency", "Repeated calls produce the same safe outcome."),
  f("implementation", "Progressive feedback", "UI signals that work is underway."),
  f("safety", "Guardrails", "Controls that filter harmful or disallowed interactions."),
  f("safety", "Least privilege", "Grant only the permissions needed for the task."),
  f("safety", "PII", "Personally identifiable information requiring controlled handling."),
  f("safety", "Prompt injection", "Untrusted instructions attempting to redirect model behavior."),
  f("safety", "Governance", "Oversight, review, and accountability for system behavior."),
  f("safety", "Data minimization", "Use only the information necessary for the task."),
  f("safety", "Authorization", "Permission checks that govern access to resources."),
  f("safety", "Human review", "Extra oversight for high-impact outcomes."),
  f("safety", "Abuse monitoring", "Watching for suspicious usage patterns."),
  f("safety", "Policy control", "Centralized enforcement of required behavior."),
  f("operations", "Prompt caching", "Reuse repeated prompt prefixes to reduce latency and cost."),
  f("operations", "Observability", "Metrics, logs, and traces for runtime understanding."),
  f("operations", "Token budget", "The prompt and output size that drives usage and cost."),
  f("operations", "Model selection", "Choosing the least expensive model that still meets task needs."),
  f("operations", "Throughput", "How much work the system can handle over time."),
  f("operations", "Batch processing", "Running large offline workloads without interactive latency."),
  f("operations", "Retry with backoff", "Recovering from transient errors without overload."),
  f("operations", "Cacheability", "Whether a result can be safely reused."),
  f("operations", "SLO", "A measurable reliability or latency objective."),
  f("operations", "Quota", "A service usage limit that can affect scaling."),
  f("testing", "Evaluation set", "A stable collection of examples for repeatable comparison."),
  f("testing", "Regression testing", "Checking that changes do not worsen prior behavior."),
  f("testing", "Failure analysis", "Inspecting mistakes by type to find patterns."),
  f("testing", "Hallucination", "An answer unsupported by trusted evidence."),
  f("testing", "Baseline", "The reference result used for comparison."),
  f("testing", "Golden set", "Trusted examples used for repeatable evaluation."),
  f("testing", "Edge case", "An unusual input likely to expose weaknesses."),
  f("testing", "Versioning", "Tracking exact changes to prompts and tests."),
  f("testing", "Acceptance criteria", "Defined thresholds for release readiness."),
  f("testing", "Root-cause analysis", "Tracing a failure back to its source."),
];

function q(domainId, concept, prompt, answers, correct, explanation) {
  return { domainId, concept, prompt, answers, correct, explanation };
}
function d(domainId, prompt, answers, correct, explanation) {
  return { domainId, prompt, answers, correct, explanation };
}
function f(domainId, front, back) {
  return { domainId, front, back };
}

const els = {
  streak: document.querySelector("#study-streak"),
  quickTotal: document.querySelector("#quick-total"),
  deepTotal: document.querySelector("#deep-total"),
  flashTotal: document.querySelector("#flash-total"),
  domainSelect: document.querySelector("#domain-select"),
  modeFlash: document.querySelector("#mode-flashcards"),
  modeQuick: document.querySelector("#mode-quick"),
  modeDeep: document.querySelector("#mode-deep"),
  start: document.querySelector("#start-session"),
  domainProgress: document.querySelector("#domain-progress"),
  sessionTitle: document.querySelector("#session-title"),
  sessionCounter: document.querySelector("#session-counter"),
  sessionPanel: document.querySelector("#session-panel"),
  reviewCard: document.querySelector("#review-card"),
  reviewPanel: document.querySelector("#review-panel"),
};

const today = new Date().toISOString().slice(0, 10);
const defaultProgress = { streak: 0, lastStudyDate: null, quickDone: {}, deepDone: {}, flashDone: {}, activeSession: null, sessions: [] };
let progress = loadProgress();

function loadProgress() {
  try {
    return { ...defaultProgress, ...(JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}) };
  } catch {
    return { ...defaultProgress };
  }
}
function saveProgress() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}
function updateStreak() {
  if (progress.lastStudyDate === today) return;
  const y = new Date();
  y.setDate(y.getDate() - 1);
  progress.streak = progress.lastStudyDate === y.toISOString().slice(0, 10) ? progress.streak + 1 : 1;
  progress.lastStudyDate = today;
}
function choose(items, count, domainId) {
  const pool = domainId === "all" ? items : items.filter((item) => item.domainId === domainId);
  return [...pool].sort(() => Math.random() - 0.5).slice(0, Math.min(count, pool.length));
}
function shuffleQuestion(item) {
  const answers = item.answers.map((text, originalIndex) => ({ text, originalIndex }));
  answers.sort(() => Math.random() - 0.5);
  return {
    ...item,
    answers: answers.map((answer) => answer.text),
    correct: answers.findIndex((answer) => answer.originalIndex === item.correct),
  };
}
function increment(bucket, domainId) {
  bucket[domainId] = (bucket[domainId] || 0) + 1;
}
function startSession() {
  const domainId = els.domainSelect.value;
  const session = {
    domainId,
    flashcards: els.modeFlash.checked ? choose(flashcards, 5, domainId) : [],
    quickQuestions: els.modeQuick.checked ? choose(quickQuestions, 5, domainId).map(shuffleQuestion) : [],
    deepQuestions: els.modeDeep.checked ? choose(deepQuestions, 2, domainId).map(shuffleQuestion) : [],
    phase: null,
    index: 0,
    answers: { quick: [], deep: [] },
  };
  if (!session.flashcards.length && !session.quickQuestions.length && !session.deepQuestions.length) return;
  session.phase = session.flashcards.length ? "flashcards" : session.quickQuestions.length ? "quick" : "deep";
  progress.activeSession = session;
  saveProgress();
  els.reviewCard.hidden = true;
  renderSession();
}
function nextPhase() {
  const s = progress.activeSession;
  if (s.phase === "flashcards" && s.quickQuestions.length) s.phase = "quick";
  else if ((s.phase === "flashcards" || s.phase === "quick") && s.deepQuestions.length) s.phase = "deep";
  else return finishSession();
  s.index = 0;
  saveProgress();
  renderSession();
}
function finishSession() {
  const s = progress.activeSession;
  progress.sessions.push({ completedAt: new Date().toISOString(), domainId: s.domainId, quick: s.quickQuestions.length, deep: s.deepQuestions.length, flash: s.flashcards.length });
  progress.activeSession = null;
  saveProgress();
  renderSummary();
  renderReview(s);
  els.sessionTitle.textContent = "Session complete";
  els.sessionCounter.textContent = "";
  els.sessionPanel.innerHTML = "Round complete. Review the detailed answers below.";
}
function renderSummary() {
  els.streak.textContent = `${progress.streak} ${progress.streak === 1 ? "day" : "days"}`;
  els.quickTotal.textContent = sum(progress.quickDone);
  els.deepTotal.textContent = sum(progress.deepDone);
  els.flashTotal.textContent = sum(progress.flashDone);
  els.domainProgress.innerHTML = domains.map((domain) => `
    <div class="domain-row">
      <strong>${domain.name}</strong>
      <span>${progress.quickDone[domain.id] || 0} quick · ${progress.deepDone[domain.id] || 0} deep</span>
    </div>
  `).join("");
}
function sum(obj) {
  return Object.values(obj).reduce((a, b) => a + b, 0);
}
function renderSession() {
  const s = progress.activeSession;
  if (!s) return;
  const domainName = s.domainId === "all" ? "All domains" : domains.find((d) => d.id === s.domainId).name;
  els.sessionTitle.textContent = `${domainName} session`;
  if (s.phase === "flashcards") return renderFlashcardStep(s);
  if (s.phase === "quick") return renderQuickStep(s);
  renderDeepStep(s);
}
function renderFlashcardStep(s) {
  const card = s.flashcards[s.index];
  els.sessionCounter.textContent = `Flashcard ${s.index + 1} of ${s.flashcards.length}`;
  els.sessionPanel.innerHTML = `
    <div class="study-item">
      <p class="label">Flashcard</p>
      <h3>${card.front}</h3>
      <p id="flash-answer" hidden>${card.back}</p>
      <div class="button-row">
        <button id="reveal-flash">Reveal</button>
        <button class="secondary-button" id="next-flash">Next card</button>
      </div>
    </div>`;
  document.querySelector("#reveal-flash").onclick = () => document.querySelector("#flash-answer").hidden = false;
  document.querySelector("#next-flash").onclick = () => {
    updateStreak(); increment(progress.flashDone, card.domainId);
    if (++s.index >= s.flashcards.length) nextPhase(); else { saveProgress(); renderSession(); }
  };
}
function renderQuickStep(s) {
  const item = s.quickQuestions[s.index];
  els.sessionCounter.textContent = `Quick question ${s.index + 1} of ${s.quickQuestions.length}`;
  els.sessionPanel.innerHTML = `
    <div class="study-item">
      <p class="label">Quick quiz</p>
      <h3>${item.prompt}</h3>
      <div class="answers">${item.answers.map((a, i) => `<button class="answer-row" data-answer="${i}">${String.fromCharCode(65+i)}. ${a}</button>`).join("")}</div>
    </div>`;
  document.querySelectorAll("[data-answer]").forEach((button) => button.onclick = () => {
    const selected = Number(button.dataset.answer);
    updateStreak(); increment(progress.quickDone, item.domainId);
    s.answers.quick.push({ item, selected });
    if (++s.index >= s.quickQuestions.length) nextPhase(); else { saveProgress(); renderSummary(); renderSession(); }
  });
}
function renderDeepStep(s) {
  const item = s.deepQuestions[s.index];
  els.sessionCounter.textContent = `Deep question ${s.index + 1} of ${s.deepQuestions.length}`;
  els.sessionPanel.innerHTML = `
    <div class="study-item">
      <p class="label">Deep question</p>
      <h3>${item.prompt}</h3>
      <div class="answers">${item.answers.map((a, i) => `<button class="answer-row" data-deep-answer="${i}">${String.fromCharCode(65+i)}. ${a}</button>`).join("")}</div>
    </div>`;
  document.querySelectorAll("[data-deep-answer]").forEach((button) => button.onclick = () => {
    const selected = Number(button.dataset.deepAnswer);
    updateStreak(); increment(progress.deepDone, item.domainId);
    s.answers.deep.push({ item, selected });
    if (++s.index >= s.deepQuestions.length) finishSession(); else { saveProgress(); renderSummary(); renderSession(); }
  });
}
function renderReview(session) {
  els.reviewCard.hidden = false;
  els.reviewPanel.innerHTML = `
    ${session.answers.quick.map(({ item, selected }) => `
      <article class="review-item ${selected === item.correct ? "correct-review" : "incorrect-review"}">
        <p class="label">Quick quiz</p>
        <p class="result-badge">${selected === item.correct ? "✓ Correct" : "✗ Incorrect"}</p>
        <h3>${item.prompt}</h3>
        <p><strong>Your answer:</strong> ${item.answers[selected]}</p>
        <p><strong>Correct answer:</strong> ${item.answers[item.correct]}</p>
        <p>${item.explanation}</p>
      </article>`).join("")}
    ${session.answers.deep.map(({ item, selected }) => `
      <article class="review-item ${selected === item.correct ? "correct-review" : "incorrect-review"}">
        <p class="label">Deep question</p>
        <p class="result-badge">${selected === item.correct ? "✓ Correct" : "✗ Incorrect"}</p>
        <h3>${item.prompt}</h3>
        <p><strong>Your answer:</strong> ${item.answers[selected]}</p>
        <p><strong>Correct answer:</strong> ${item.answers[item.correct]}</p>
        <p>${item.explanation}</p>
      </article>`).join("")}`;
}

els.domainSelect.innerHTML = `<option value="all">All domains</option>${domains.map((d) => `<option value="${d.id}">${d.name}</option>`).join("")}`;
els.start.onclick = startSession;
renderSummary();
if (progress.activeSession) renderSession();
