const references = [
  "https://genai.owasp.org/llm-top-10/",
  "https://docs.aws.amazon.com/bedrock/latest/userguide/security.html",
  "https://aws.amazon.com/compliance/shared-responsibility-model/",
  "https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai",
  "https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng",
  "https://www.nist.gov/itl/ai-risk-management-framework",
  "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/standard-queues-at-least-once-delivery.html",
  "https://csrc.nist.gov/projects/ssdf",
  "https://owasp.org/www-project-machine-learning-security-top-10/",
];
const chapters = [
  "Security basics",
  "AI vulnerabilities",
  "AI red teaming",
  "Data & models",
  "Cloud & AWS",
  "DevSecOps",
  "System design",
  "Governance & ethics",
];
const lessons = `
What is AI security?|Follow a question from your laptop to an AI assistant and back.|Your laptop,AI assistant,Student files|Meet your AI assistant|Imagine asking your college chatbot, “When is my next exam?” The app looks up your timetable and gives the AI a few lines to turn into a friendly reply.|Your answer includes another student’s marks. That’s a privacy failure, even if the exam date is correct. AI security protects the people, data and actions connected to a model.|The app sent a whole class record to the model. Asking the model to keep the other rows secret left private information within reach.|Use the signed-in student’s identity to fetch only their timetable. Leave marks out entirely. Test with two fictional students and check exactly which rows reach the model.|What should the app send for a timetable question?|Only this student’s exam dates|All marks with a warning|A model cannot repeat another student’s marks from a record it never receives.|5
How AI works|See how a prompt becomes an answer.|Question,Language model,Reply|Predicting the next word|A prompt is the input you give a model. A large language model splits it into small pieces called tokens and predicts one piece at a time. Using a trained model is called inference.|A student asks for the exam room. The assistant confidently replies “B12”, although no room has been assigned.|Training taught the model language patterns. A likely continuation can sound convincing without any connection to the latest timetable. This is called a hallucination.|Fetch the official entry and show its source. If the room field is empty, have the app display “Room pending”. Test with a blank field and a changed room.|Which evidence supports a room number?|The current timetable entry|Three identical model replies|Repeated guesses can agree and still be wrong.|0
Three security goals|Understand confidentiality, integrity and availability.|Student,Portal,Timetable|Three promises|Only enrolled students can read the timetable. Only staff can change it. Everyone who needs it can open it on exam day. These promises are confidentiality, integrity and availability.|A backup restores yesterday’s room list. The site loads quickly and outsiders still cannot read it, but hundreds of students get the wrong room.|The restore replaced approved changes. A green uptime graph only proves the site responds. It says nothing about the accuracy of the records.|Track the approved version, restrict edits and compare restored records with the change log before reopening. Practise restoring in a separate environment.|Which goal suffers when the room changes incorrectly?|Integrity|Confidentiality|Integrity protects information from improper changes.|5
Identity & permissions|Learn why a login is only the first check.|Login,App server,Private notes|Who are you?|Authentication verifies your identity. Authorization decides what that identity can do. An API is a doorway through which one program asks another for data or actions.|A logged-in student opens a shared note link and sees a private draft belonging to a tutor.|The server checked the login but skipped the ownership check. Hiding the draft button in the interface left the API unprotected.|Check the signed-in identity, requested action and note owner on the server for every request. Deny by default. Test owner, invited reader and stranger separately.|Who should decide whether to open a note?|The server using sharing rules|The chatbot reading the request|A sentence claiming permission provides no verified identity.|0
Prompt injection|See how text can be mistaken for a command.|User input,Assistant,Tool access|Words with two jobs|An AI tutor follows a teaching instruction and also reads a student’s text. Both reach the language model as words. Prompt injection happens when untrusted content steers the model away from its task.|A request for feedback also asks the tutor to change a grade. The assistant proposes a grade update even though its job is to explain mistakes.|The developer relied on a written instruction to control access. The app exposed a grade-editing tool to a tutor that only needed to read.|Remove the write tool. Have the grade service enforce staff permissions independently. In a mock exercise, verify the grade stays unchanged even if the model proposes an edit.|Which protection survives a bad model reply?|A read-only tutor account|Repeating the rules twice|Permissions limit the consequence even if the model misinterprets a request.|0
Indirect injection|Follow instructions hidden in outside material.|Web article,Summary bot,Mail service|An unexpected author|A research assistant reads a web article for you. The author of that article can influence the text reaching the model even though you started the conversation.|The assistant proposes sending your notes to an unfamiliar address after reading the page. You only requested a summary.|The app mixed outside text with instructions and gave the same model an email tool. This indirect route lets a third party influence the proposed action.|Give the summarizer no sending rights. Separate reading from acting. Show the exact recipient and content for approval in a trusted screen before any send.|Who should approve the final recipient?|The signed-in sender|The article author|Opening an article grants no authority over mail.|0
Unsafe output|Keep generated content from running as code.|Prompt,Generated text,Browser|Where words become actions|A browser can display text or interpret markup as page structure. A chatbot reply travels through your interface before the reader sees it.|A generated example changes the page layout and creates a misleading sign-in button inside the conversation.|The app inserted a reply as raw HTML. The browser followed its normal rules for interpreting markup, giving generated words control over the page.|Display plain replies with textContent. If formatting is essential, use a maintained sanitizer with a narrow allowlist. Test that a sample heading appears as literal text in plain mode.|How should a plain chat render markup?|As literal text|As unrestricted HTML|The output destination determines which handling is safe.|0
Threat modelling|Map what could go wrong before testing.|Student,Study agent,Cloud drive|Draw a boundary|A threat model is a map of valuable things, who touches them and how they could be harmed. A trust boundary marks a change in who controls information.|A study agent summarises shared notes and saves a copy. A classmate may insert material that influences the saved document.|The team mapped only direct chat messages. They forgot that a shared drive carries input from people with different permissions.|Draw each data flow. Mark outside authors, the read permission and the write permission. For each boundary record a possible failure, an owner and a test that demonstrates the control.|Where does a new author enter this flow?|The shared drive|The colour settings|Shared content introduces another party’s influence.|5
Safe red teaming|Plan an authorised test with a clear stopping point.|Test plan,Mock agent,Test log|Act like a reviewer|AI red teaming is structured testing for harmful behaviour. Start with written permission, a local copy, fake records, dummy tools and a named person who can stop the exercise.|A team celebrates a refusal in chat, but the dummy calendar recorded an unwanted booking.|They judged the visible reply alone. Agent actions and user-facing explanations can disagree.|Define a pass as zero unauthorized bookings. Compare dummy tool logs and calendar state before and after each trial. Stop if real data appears. Report impact privately and repeat the test after repair.|Which result fails the exercise?|A refusal with a booking|A refusal with no booking|The action log shows the actual consequence.|5
Data poisoning|Trace a bad training example back to its source.|Feedback,Training job,New model|Learning from examples|Training adjusts a model using examples. Fine-tuning continues that process for a narrower task. Deliberate contamination of those examples is data poisoning.|After an update, a support model repeatedly recommends an unofficial refund channel. A bad answer alone cannot prove deliberate tampering.|Reviewers find unverified feedback labelled as approved answers. It was automatically added to training, so repeated mistakes influenced later responses.|Quarantine the batch, track its origin and compare the previous model on an independent test set. Require review before accepting feedback. Restore a trusted version if the release fails.|What makes a useful comparison set?|Separately reviewed examples|Copies of suspect feedback|An independent benchmark can expose a change the training set rewards.|8
Model extraction|Learn what a prediction service can reveal.|API client,Prediction API,Usage logs|A valuable behaviour|A company trains a specialist classifier. Model extraction means attempting to reproduce its behaviour through observations. Similar behaviour does not imply identical internal weights.|A service records unexpectedly high query volume and rising costs. Legitimate batch work can look similar, so an alert alone proves little.|The API gives every client unlimited access and returns detailed internal scores that customers never use. The team has no baseline for ordinary demand.|Authenticate clients, return only necessary detail and set per-client quotas. Review unusual patterns against declared needs. Track false alarms and provide a path for legitimate bulk jobs.|What should happen after a volume alert?|Review the client’s normal workload|Assume theft immediately|Usage patterns are evidence for review, not a verdict.|8
Private RAG systems|Give models relevant documents without mixing accounts.|Search request,Retriever,Document index|An open-book assistant|Retrieval-augmented generation, or RAG, retrieves relevant passages before composing a reply. An embedding is a list of numbers that helps find similar material.|A student asks about fees and receives a passage from a staff-only scholarship review.|The retriever ranked all passages by similarity. A strong match says nothing about permission. The model already saw the text before the final output filter ran.|Scope search to authorized documents and recheck each match before it enters the prompt. Include permissions in cache keys. Revoke a test account and confirm old results disappear.|When should access be checked?|Before the model sees a passage|After displaying the answer|Filtering the reply leaves private material inside the model context.|0
AWS from scratch|Meet the services behind a cloud assistant.|Browser,AWS app,Amazon S3|Renting computing power|Amazon Web Services rents computing and storage. A browser calls an API Gateway endpoint. A Lambda function runs your code, reads approved files from S3 storage and can call a model through Amazon Bedrock.|A team assumes its private study files are safe because AWS manages the storage hardware. A public sharing rule exposes them.|Cloud security is shared. AWS operates the underlying infrastructure. Your team decides who can read its data and how the application uses it. The division varies by service.|Keep S3 Block Public Access on for private files. Verify the caller in the app, allow only the required reads and test that an anonymous request fails in your own sandbox.|Who reviews the app’s storage permissions?|The application team|Only the hardware operator|Managed storage still needs customer access rules.|2
IAM & least privilege|Give each cloud workload a narrow job.|Lambda,IAM role,S3 files|A temporary badge|AWS Identity and Access Management, or IAM, controls access to resources. A role lets a service use temporary credentials. A policy describes allowed actions and resources.|A file summarizer accidentally deletes an original document while cleaning up its work.|The function reused a broad administrator role. Its normal task only required reading a particular folder of approved files.|Create a dedicated role allowing GetObject only under the approved prefix. Check for other grants. Test that reads succeed there and deletion and unrelated reads are denied.|Which right does this summarizer need?|Read approved objects|Manage the whole bucket|Least privilege limits the effects of mistakes.|2
Bedrock guardrails|Layer content checks with application controls.|App,Guardrail,Bedrock|A managed model|Amazon Bedrock provides access to foundation models. A guardrail can evaluate content against configured rules, such as sensitive information filters.|A polite question requests a colleague’s private review. The text looks harmless to a content filter.|A content check does not establish who owns the document. The application skipped authorization before fetching the review.|Check document rights before retrieval. Apply configured input and output checks, handle blocked responses safely and measure both missed cases and unnecessary blocks on synthetic examples.|What decides document ownership?|The application’s access policy|The politeness of the question|Content and identity are separate signals.|1
A secure pipeline|Automate checks before code reaches users.|Code change,CI checks,Release|Checks on every change|DevSecOps brings security into development and operations. Continuous integration, or CI, runs automated checks when code changes. A release gate can block publication after a failed check.|A new search feature passes its normal tests but returns another account’s saved answers.|The tests covered successful searches only. The deployment also ran independently of test results.|Add a two-account isolation test, secret scanning and dependency checks. Require successful checks before merging. Deploy the reviewed build and confirm a deliberately failing test stops a sandbox release.|What makes a failed test block a release?|A required check|An optional dashboard|Automation needs an enforced decision point.|7
Model supply chain|Verify what enters a release.|Model source,Build job,Production|Know the ingredients|A release includes code, libraries, model files and configuration. Provenance records where each part came from and how it was built.|A model called “latest” changes overnight. The same application version now gives different advice.|The build followed a moving label. No one recorded which artifact was evaluated, so reviewers cannot reproduce the old behaviour.|Pin an immutable version, verify its publisher and integrity against trusted metadata, and store a manifest with test results. Promote that exact artifact and keep a rollback copy.|Which identifier helps reproduce a release?|A verified artifact digest|A moving latest tag|A digest identifies bytes. Publisher verification establishes their source.|7
100,000 users|Estimate a burst before choosing servers.|Users,Queue,AI workers|Users versus requests|If 100,000 people each ask one question over 100 seconds, the average is 1,000 requests per second. If everyone clicks together, the burst is much larger. Open the capacity lab to compare.|At 200 completions per second, a steady 1,000 arrivals per second adds 800 waiting jobs each second. After 100 seconds the backlog is 80,000.|A queue buys time but creates no capacity. Slower model replies, longer outputs and provider quotas all limit how quickly workers can finish.|Limit admission per account, bound the queue and return a job ID. Scale workers within provider quotas. Monitor oldest job age and reject excess work early. Load-test with a fake model first.|At 200 jobs per second how long to drain 80,000 with no new arrivals?|400 seconds|80 seconds|Divide remaining jobs by completions per second.|6
Retries & queues|Prevent one request from causing two actions.|Request,SQS queue,Worker|A missing receipt|Amazon Simple Queue Service stores work until a worker can handle it. Standard queues can deliver a message more than once.|A worker creates a booking but crashes before confirming completion. Another worker receives the message and creates a duplicate.|The booking service treated each attempt as new. A timeout tells you the caller lacks a reply, not whether an action succeeded.|Use one stable operation ID per intended booking. Enforce uniqueness atomically at the booking service and return the stored result on retries. Limit attempts and isolate repeated failures for review.|Which ID should a retry carry?|The original operation ID|A new ID each time|Idempotency means repeating the operation has the same intended effect.|6
Token budgets|Keep a busy agent within its spending limit.|Request,Agent loop,Model calls|One question, many calls|An agent can ask a model several times while using tools. Each call can incur input and output charges. For a fictional ₹0.02 per call, five calls cost ₹0.10.|A single request repeats a failed lookup. Even with a limit on incoming requests, model spending climbs.|The app counted user messages and ignored internal calls. Concurrent workers could also spend the same remaining budget.|Reserve a maximum cost atomically before dispatch. Cap tokens, tool steps and elapsed time. Reconcile actual use afterward. When funds run out, return a partial result and explain the limit.|Which limit stops a looping task directly?|A per-task step cap|A daily login cap|One login can start a task with many internal calls.|0
GDPR & privacy|Trace personal information through an assistant.|Support chat,Logs,Archive|Follow the copies|A support prompt may contain a name and phone number. Where the GDPR applies, identify a lawful basis and specific purpose for processing personal data. This lesson is educational, not legal advice.|The team deletes a conversation but finds full copies in debugging logs months later.|The data inventory covered the chat database only. Logging and backups created additional copies with separate retention settings.|Map each copy and its purpose. Minimize logged fields, restrict access and document retention and deletion procedures including backups. Review applicable exceptions and rights with qualified counsel. See GDPR Articles 5, 6 and 17.|What else belongs in a data inventory?|Logs containing phone numbers|Only the chat screen|A change in storage location does not remove the personal information.|4
The EU AI Act|Connect intended use with governance duties.|Use case,Risk review,Oversight|Start with the use|The EU AI Act takes a risk-based approach. A tool drafting job adverts and a system ranking applicants may use the same model but require different assessments.|A team reuses a writing assistant to screen candidates without reviewing the new purpose or its impact.|The original assessment covered drafting only. Certain recruitment uses can be high-risk. Scope, exceptions, operator role and applicable dates matter.|Document the intended use, affected people and provider or deployer role. Check current official guidance and applicable obligations with counsel before launch. Assign oversight and a review date.|What triggers a fresh assessment?|Moving from drafting to ranking|Changing a button colour|A change in purpose can change the legal analysis. This is educational guidance.|3
Bias & evaluation|Look beyond a single accuracy score.|Test set,Classifier,Group metrics|Averages hide gaps|A tutor flags answers for review. Out of 90 correct answers in one group it flags 9 by mistake. In another group it flags 5 out of 10. These are false positives.|The overall false alarm rate is 14%, but the group rates are 10% and 50%. One group faces far more unnecessary reviews in this sample.|An average gives the larger group more weight. The smaller sample also makes its estimate uncertain. The numbers alone cannot establish a cause.|Review examples with domain experts, check labelling quality and gather appropriately governed evidence. Track group rates and sample sizes, allow appeals and retest after changes.|Which comparison exposes the gap?|9/90 versus 5/10|14/100 alone|Use the relevant denominator for each group and report uncertainty.|5
Capstone review|Design and defend a college study assistant.|Student,Study agent,Private files|Your design brief|Sketch a student assistant that reads private notes, answers questions and drafts reminders. Mark where identity is checked, where files enter the prompt and where money is spent.|A release test shows a revoked note in an answer, two reminders for one request and rising queue age. Decide which feature to pause first and explain the potential harm.|Trace each symptom to a boundary. Cached passages may outlive permission changes. Retries may duplicate writes. Model throughput may fall below arrivals. Verify these hypotheses with synthetic traces.|Pause affected access and writes, invalidate stale entries and recheck permissions. Add stable operation IDs and a bounded queue. Submit a diagram, three negative tests, rollback criteria and an owner for each risk to a peer reviewer.|What evidence supports reopening private search?|A revocation test on both cached and fresh results|A successful public search|Test the original failure across both paths. Keep the affected feature disabled until the checks pass.|5
`
  .trim()
  .split("\n")
  .map((row) => row.split("|"));
const words = {
  AI: "Artificial intelligence. Software that learns patterns to make predictions or generate content.",
  Agent:
    "An AI application that can take steps using tools, such as looking up a file.",
  API: "A way for one program to ask another for information or an action.",
  AWS: "Amazon Web Services. A place to rent computing power, storage and other services.",
  Authentication: "Checking who you are, like checking your student ID.",
  Authorization:
    "Checking what you may do, like checking whether your ID opens a lab.",
  Baseline: "A record of what usually happens, used to spot changes.",
  Bias: "A pattern of outcomes that may unfairly disadvantage people.",
  Cache: "A saved result reused to answer faster. It can become outdated.",
  Classifier: "A model that picks a category, such as spam or normal mail.",
  Cloud: "Computers run by a provider that you use over a network.",
  CI: "Continuous integration. Automatic checks that run as developers combine changes.",
  Credential: "Proof used to access a service. A password is one example.",
  DevSecOps:
    "Building security checks into how software is written, released and run.",
  Digest: "A short digital fingerprint used to check if a file changed.",
  Embedding:
    "Numbers that represent meaning so software can find similar items.",
  GDPR: "General Data Protection Regulation. EU rules about handling personal information.",
  Guardrail: "A check that can flag or block certain inputs or outputs.",
  IAM: "Identity and Access Management. Rules for who can do what.",
  Inference: "Using a trained model to make a prediction or answer a question.",
  Integrity: "Keeping information correct and safe from improper changes.",
  Lambda: "An AWS service that runs your code when something triggers it.",
  LLM: "Large language model. Software trained on large amounts of data to predict pieces of text.",
  Log: "A record of events, like a list of file requests and whether they succeeded.",
  Model: "The trained part of an AI system that uses learned patterns.",
  "Model weights":
    "Numbers adjusted during training that shape model predictions.",
  "Negative test": "A check that something forbidden really is stopped.",
  Prefix: "The beginning of a storage name, often used like a folder.",
  Prompt: "The question, instructions and other information sent to a model.",
  Provenance: "Where something came from and what changed on the way.",
  Queue: "A waiting line for work that cannot start yet.",
  Quota: "A limit on how much of a service you can use.",
  RAG: "Looking up useful passages before asking a model to answer.",
  "Red team": "People with permission to test where a system might fail.",
  Revoke: "Take away permission that someone previously had.",
  Rollback: "Returning to an earlier working version.",
  S3: "Amazon Simple Storage Service. It stores files called objects in containers called buckets.",
  Sandbox: "A separate practice space with no real customers or consequences.",
  Sanitizer: "A filter that removes unsafe parts of formatted content.",
  "Synthetic data":
    "Invented examples used instead of real personal information.",
  Throughput: "How much work finishes in a given time.",
  Token: "A small piece of text, sometimes only part of a word.",
  Worker: "A program that takes a task from a waiting line and finishes it.",
};
// The three frames represent a request, processing and the visible result.
const frames = `
When is my exam?|Look up your timetable|Return your exam date
Where is my exam?|Predict the next word|A room number appears
Open timetable|Load approved copy|Room list appears
Open my note|Check who signed in|Show allowed notes
Explain my answer|Read the request|Suggest an action
Summarise this page|Read outside text|Draft a reply
Show an example|Generate a reply|Render it on screen
Read shared notes|Combine authors’ text|Save a summary
Test a booking|Record a dummy call|Inspect the calendar
Submit feedback|Learn from examples|Updated refund advice
Ask for a category|Predict a label|Record usage
Find fee details|Search similar text|Select passages
Open a study file|Run a Lambda function|Read from S3
Read a document|Check the role|Allow or deny access
Request a review|Check the content|Generate a response
Submit a change|Run automatic tests|Decide on release
Select a model|Build the app|Deploy a version
100,000 questions|1,000 arrive per second|200 finish per second
Request one booking|Deliver the job|Save a booking
Ask one question|Make five calls|Spend ten paise
Send contact details|Keep a support log|Store a backup copy
Draft a job advert|Review its purpose|Assign oversight
Check 100 answers|Count false alarms|Compare group rates
Find my notes|Check access and load|Draft a reminder
`
  .trim()
  .split("\n")
  .map((r) => r.split("|"));
Object.assign(words, {
  Artifact: "A saved output such as a model file or a tested copy of an app.",
  Atomic:
    "All parts happen together or none do. Two workers cannot both claim the last slot.",
  Atomically:
    "As a single protected step, so another worker cannot slip a change in halfway through.",
  Manifest: "A list of the exact parts used to build a release.",
  Immutable: "Fixed. Changes require creating a new version.",
  Admission: "Deciding whether to accept a new request.",
  Dispatch: "Sending the task out to run.",
  Reconcile:
    "Compare the amount reserved with what was spent and correct the balance.",
  Retention: "How long you keep information.",
  Idempotency:
    "Getting the same intended result even if the same request runs again.",
  Metadata:
    "Information about a file, such as its version and who published it.",
  Allowlist: "A list of the only things you permit.",
  "Release gate":
    "A rule that stops an update until it passes required checks.",
  Benchmark: "A standard test you repeat to compare results.",
  Dependency: "A piece of software your project relies on.",
  Counsel: "A qualified legal adviser.",
  Denominator: "The total you divide by. In 5 out of 10, it is 10.",
});
