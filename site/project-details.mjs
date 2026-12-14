// Editorial case-study additions. Counts reflect inspected source on 14 December 2026;
// they are snapshots, not targets or claims of independently verified professional competence.
export const projectDetails={
 "0xfieldbook":{
  access:"Public source",
  design:"A static Astro publication converts structured Markdown into browsable technical documentation, with a dedicated Pagefind search index and a separate publication boundary. The public source is a sanitized snapshot, rather than a transfer of sensitive working history.",
  validation:"The current public repository contains 40 Markdown documents under the maintained vault. Build and post-build source checks are defined, including publication safeguards. This review counted the files and inspected the repository documentation; it did not execute training exercises, rerun the upstream pipeline or independently verify participant-reported outcomes.",
  highlights:[
   ["Documentation architecture","Structured source notes are converted to a consistent static website with navigable sections and linked supporting diagrams."],
   ["Information retrieval","Pagefind indexes the built content so readers can discover relevant documented material without introducing a server-side search service."],
   ["Publication boundary","Public-facing content is separated from private assessment records; the build defines checks intended to detect unintended sensitive material before publication."],
   ["Evidence presentation","Case studies distinguish authorized training observations, interpretation, limitations and remediation-oriented conclusions from unsupported professional claims."]
  ],
  references:[["Public repository","https://github.com/M0stafaAhmed/0xFieldbook"],["Live fieldbook","https://0x-fieldbook.vercel.app/"]]
 },
 pwnref:{
  access:"Public source",
  design:"A data-driven static reference separates content, canonical identifiers, aliases, navigation and presentation. Distinct reference and methodology views share search, reusable cards, favorites and a consistent interface. Versioned reconciliation documentation maps legacy identities to the current catalog.",
  validation:"The current catalog contains 457 canonical entries and 495 original mapped identities; the methodology file contains seven playbooks, 38 phases and 114 steps. These are source inventory observations, not individual command validation, live assessment results or proof of complete operational coverage.",
  highlights:[
   ["Canonical data modeling","The current catalog groups 495 original identities into 457 canonical entries and records 18 relationship families; original identity and canonical entry counts represent different units."],
   ["Information architecture","The organized reference retains 34 original sections and 141 original cards as baseline counts, while the integrated catalog provides a larger current inventory."],
   ["Product interface","Shared presentation, search, route-based navigation and browser-local favorites support browsing and content discovery. The project is a reference, not a remote execution service."],
   ["Reconciliation and testing","Versioned mapping and verification records track legacy anchors, identifiers and content preservation. Integration counts and UI checks are separate from the correctness of individual reference items."]
  ],
  references:[["Public project","https://github.com/M0stafaAhmed/PAWN-Commands-sheet-cheat"],["Live reference","https://pwnref.vercel.app/"]]
 },
 testcraft:{
  access:"Public source",
  design:"An Astro-based, static-first educational product with an independent question bank, structured lesson routes, learner-owned local progress, portable backup and restore, and optional consented completion-record registration. The registration layer is distinct from ordinary learning, which does not require learner accounts.",
  validation:"The public source records a four-week roadmap, 19 lessons, 14 milestones, 244 unique questions (180 original plus 64 objectives), multiple assessment sets and an independent mock. Regression suites cover content, scoring, backups, themes and certificate/registry behavior. The source inventory was checked in this review; full academic review, independent learner outcomes and accredited certification are not established.",
  highlights:[
   ["Learning and assessments","The four-week roadmap integrates 19 lessons and 14 milestones with six chapter sets, six objective sets, a 100-question extended final and a 40-question independent mock. The 244 unique question count is not the sum of every reused assessment set."],
   ["Assessment engineering","Scoring editions, question identifiers, session outcomes and progress evidence are structured so assessment state can be tracked separately from lesson completion."],
   ["Learner-owned portability","Versioned .testcraft backups support optional passphrase protection, import preview, validated replacement and rollback, with earlier progress formats retained for migration."],
   ["Completion records","A downloadable completion record and optional consented registry demonstrate certificate workflow engineering. The record is not independent authentication of competence or an accredited ISTQB credential."],
   ["Quality assurance","The repository contains content, academic, curriculum, scoring, backup, policy, registry and multi-browser end-to-end test suites, with independently reviewed educational accuracy still outstanding."]
  ],
  references:[["Source and inventory","https://github.com/M0stafaAhmed/ISTQB-Roadmap"],["Portable progress","https://github.com/M0stafaAhmed/ISTQB-Roadmap/blob/main/docs/PORTABLE-PROGRESS.md"]]
 },
 linux:{
  access:"Public source",
  design:"A static, modular knowledge and learning system separates lesson content, a manifest-driven navigation hierarchy and structured assessment data. The course presents foundations, professional administration and a separately scoped specialist track, with independent practical capstones.",
  validation:"The source documentation identifies eight foundation modules, ten professional administration modules and sixteen specialist lessons. The current structured assessment bank contains 72 lesson checks across 36 lesson entries plus 18 cumulative review questions in three sets, for 90 total entries. These counts do not establish learner competence or universal Linux distribution compatibility.",
  highlights:[
   ["Curriculum design","Eighteen foundation and administration modules span command-line fundamentals, file handling, users and permissions, resource management, services, networking, storage, observability and operational recovery."],
   ["Structured specialist material","Sixteen separate specialist lessons and practical capstones extend the administrative foundation, with assessment scope and examples maintained separately."],
   ["Assessment center","A structured 90-entry question bank contains two scenario checks for each of 36 lesson entries and three six-question cumulative review sets; interactive scores remain browser-local."],
   ["Learning tools","An interactive access-policy learning aid and structured assessment navigation accompany the reference. These are educational tools, not production policy validators."],
   ["Build and accessibility","Manifest-driven static pages and native disclosure controls preserve readable assessment answers without requiring a backend or even JavaScript for the basic reading experience."]
  ],
  references:[["Public source","https://github.com/M0stafaAhmed/Linux-from-Basics-Professional-"],["Live reference","https://linux-administration-reference.vercel.app/"]]
 },
 zsh:{
  access:"Public source",
  design:"An interactive shell-engineering academy uses a structured curriculum, separated learning and assessment records, portable progress, downloadable completion documents and an optional consented certificate registry. Earlier prototype material is preserved separately from the maintained application.",
  validation:"The latest inspected source has seven levels, 18 topics, 48 topic sections, a 28-question legacy quiz set and a separate 105-question assessment pool. Project verification records document local and automated checks for learning, persistence, backup restoration, certificates, registry and browser behavior. These are software and inventory observations, not independent academic accreditation or a new device-performance measurement.",
  highlights:[
   ["Curriculum architecture","Seven progressive levels contain 18 topics and 48 sections, separating fundamentals, language behavior and advanced engineering material."],
   ["Assessment evolution","The current learning bank has 105 level-assessment questions and preserves a separate 28-question legacy quiz dataset. Historical score-only results are distinct from answer-backed attempts."],
   ["Progress and compatibility","Versioned state, explicit progress tracking and preservation of earlier records allow continued development without silently overwriting old learner state."],
   ["Portable learning records","An Academy-specific backup format supports optional passphrase protection, validated restore, preview before replacement and recovery/undo, preserving learner-owned local records."],
   ["Completion-document engineering","Locally generated PDF completion records and optional consented registration are integrated into the learning flow. The system is not an accredited qualification or independent proof of competence."],
   ["Regression and performance research","Project-specific browser and persistence suites evaluate functionality, migrations and certificate workflows. Historical matched-environment performance tests are separate from real hardware and field measurements."]
  ],
  references:[["Public source","https://github.com/M0stafaAhmed/zsh-academy_final"],["Engineering verification notes","https://github.com/M0stafaAhmed/zsh-academy_final/blob/main/docs/phase5-verification.md"]]
 },
 ceh:{
  access:"Public source",
  design:"A data-driven, browser-local curriculum organizer separates module and topic metadata from the navigation and progress UI. Search, topic navigation, expandable sections and explicit progress export/import provide an independent revision companion.",
  validation:"The current module data was inspected directly: eleven represented module headings and 54 topic labels. This is partial curriculum coverage, not full syllabus completion, exam readiness or accredited certification. No new live deployment or external syllabus review was conducted for this portfolio update.",
  highlights:[
   ["Structured course mapping","The current data file organizes 54 study prompts against 11 of the 20 module headings represented by the documented curriculum outline."],
   ["Independent revision workflow","Focused search, collapsible module navigation and progress summaries help learners organize revision without pretending to replace official learning materials."],
   ["Local progress ownership","The design keeps progress in the current browser profile and supports explicit JSON export and validated import rather than automatic server synchronization."],
   ["Scope visibility","The maintained source explicitly separates represented topics from pending curriculum coverage, preventing a heading-coverage figure from being interpreted as personal mastery."]
  ],
  references:[["Public source and documented scope","https://github.com/M0stafaAhmed/CEH-Study-Reference"]]
 },
 "pdf-extractor":{
  access:"Public source",
  design:"A Windows-oriented Python utility uses Tkinter for file selection, PyMuPDF to enumerate original embedded image objects and a consistent output naming scheme to save extracted bytes. A separate PyInstaller configuration defines the desktop packaging boundary.",
  validation:"The public source includes two explicit regression tests for embedded-image extraction and empty documents, a Windows packaging workflow and a canonical application entry point. This review inspected source inventory, not a newly executed build or every PDF image format. Distribution remains subject to dependency licensing; no installer download or universal format compatibility is claimed.",
  highlights:[
   ["Original image extraction","The application extracts embedded image bytes rather than taking page screenshots, preserving the available source representation when supported."],
   ["Desktop workflow","A simple file-picker interface lets the user choose a document and generates a sibling output directory with deterministic page-and-image filenames."],
   ["Clear application boundary","One maintained Python entry point and a corresponding packaging definition separate the current application from earlier experimental implementations."],
   ["Regression and distribution","Embedded-image and empty-document test cases define initial behavior checks; the repository includes a Windows build workflow and documents dependency licensing boundaries."]
  ],
  references:[["Public source and scope","https://github.com/M0stafaAhmed/PDF-Image-Extractor"]]
 },
 logspire:{
  access:"Private source",
  design:"A modular Windows desktop utility combines a PyQt5 interface, a compiled Cython event parser, date-oriented log review, contextual event inspection and a searchable full-log viewer. Packaging and parser-contract tests are kept separate from the application interface.",
  validation:"The current private source documentation identifies the canonical application, Cython parser, test suite and Windows packaging workflow. Three parser test functions are present; a dedicated workflow is defined to build and verify executable generation without publishing a binary. No new runtime or production deployment was verified in this review. Private source, client logs and internal configuration remain unpublished.",
  highlights:[
   ["Daily operational review","Date-based navigation and configured local log locations organize application diagnostics into manageable investigation sessions."],
   ["Contextual event extraction","Supported event types are presented with surrounding context and file-level summaries so a reader can interpret an event rather than merely count errors."],
   ["Search and inspection","A dedicated viewer supports searchable full logs, syntax coloring, event filtering and navigation; export supports summaries and selected event contexts."],
   ["Desktop engineering","The application separates its Qt interface from a compiled Cython parsing component and Windows executable packaging, with local settings excluded from the public portfolio."],
   ["Testable boundaries","Parser regression tests and build verification are distinct from manual acceptance of the full UI, search experience and export behavior."]
  ],
  references:[]
 },
 "tokens-saver":{
  access:"Public source",
  metrics:[["3","published workflow skills"]],
  highlights:[
   ["Selective retrieval","The general workflow emphasizes retrieving relevant material instead of loading entire context collections."],
   ["Project continuity","The project-oriented workflow defines scoped state, clear handoffs and source-of-truth boundaries between working sessions."],
   ["Specialized documentation workflow","A specialized logging-project guidance package focuses on bounded evidence inspection and decision provenance."],
   ["Measurement boundaries","The public repository documents three reusable guidance packages; no universal token savings, algorithmic improvement or independent model-quality gain is claimed."]
  ],
  references:[["Public source","https://github.com/M0stafaAhmed/Tokens-Saver"]]
 },
 "thinking-framework":{
  summary:"An evolving, version-controlled and selectively retrievable research library of domain-specific reasoning methods for transparent evidence review, decisions and task verification.",
  metrics:[["11","domain families"],["51","major domains"],["211+","registered draft methods · evolving catalog"]],
  validation:"The private registry and direct index both contained 211 unique draft specialist method IDs when inspected on 14 December 2026, across 51 major domains and 11 families. This is a dated minimum snapshot of an expanding research catalog, not a fixed limit or independently certified expertise. Structural checks and controlled acceptance examples exist; runtime retrieval and real-answer effectiveness require separate evidence. Private procedure content remains unpublished.",
  highlights:[
   ["Expanding architecture","The current registry is designed to grow: individual methods have stable identifiers and scope/provenance information rather than a fixed output classification dimension."],
   ["Selective retrieval","Request interpretation, method selection and original-source retrieval are separate responsibilities; relevance is evaluated before choosing specialist support."],
   ["Independent evidence","Structured checks and evaluation examples distinguish a method's existence from its application and effectiveness on an actual task."],
   ["Related research","The decision model and NYX experiments evaluate how the evolving external library might support local reasoning without assuming that a method's inclusion always improves answer quality."]
  ],
  references:[]
 },
 "nyx":{
  highlights:[
   ["Local execution","A quantized third-party reasoning model was exercised on the owner's workstation, with configurable resource budgets and persistent local inference."],
   ["Controlled measurements","Benchmark records distinguish prompt ingestion, token generation, memory use, execution completion and answer quality rather than treating all successful executions as useful reasoning."],
   ["Comparison-driven research","Native and method-assisted paths were compared under controlled settings; the records include cases where guidance did not outperform native reasoning."],
   ["Future evaluation","Conditional help-seeking and resource-aware intervention are research directions, not claimed as a finished autonomous system."]
  ],
  references:[]
 },
 "nyx-decision-model":{
  highlights:[
   ["Training and model selection","A locally fine-tuned relevance-ranking model treats method selection as task–candidate scoring rather than a fixed class list."],
   ["Training evidence","Recorded runs describe 174 tasks, 691 labeled pairs, completed optimization and a saved checkpoint, with resource-aware training adjustments."],
   ["Development measurement","The narrow labeled development comparison improved from 141/160 to 159/160. That is not a general real-world routing accuracy claim."],
   ["Integration versus quality","A local model-ranking and inference integration executed end to end; answer quality, calibration, rejection behavior and broader generalization remain separate research questions."]
  ],
  references:[]
 },
 "alice-cognitive-architecture":{
  highlights:[
   ["Reference runtime","Executable computational state components are treated as software prototypes with explicit updates and state validation."],
   ["Provenance boundaries","Research observations, interpretive conclusions and executed state are maintained as distinct categories of evidence."],
   ["Behavioral evaluation","Versioned regression checks and acceptance examples support iterative research without equating static success with live hosted-model behavior."],
   ["Privacy-preserving presentation","The case study presents high-level engineering work only; personal research material and original private records are not distributed."]
  ],
  references:[]
 },
 "agent-workflow":{
  highlights:[
   ["Scoped context","Task-focused retrieval and compact project continuity limit unnecessary duplication across tools and sessions."],
   ["Specialized engineering support","Selected technical methods complement the broader general-purpose library without implying independently trained models or extra unique general methods."],
   ["Execution evidence","The design separates project requirements, actual code changes, verification records and owner acceptance."],
   ["Evaluation boundaries","Structural validation and live agent behavior are separate acceptance criteria; source presence cannot guarantee automated activation."]
  ],
  references:[]
 },
 "alice-local-integration":{
  highlights:[
   ["Integration boundary","Local inference, exchange and receipt verification are treated as distinct engineering responsibilities."],
   ["Controlled experiments","Historical development records include observed exchanges and separate regression-tested prototypes, not an always-on deployment claim."],
   ["Versioned verification","Different candidate revisions have separate native Windows and offline regression receipts to prevent mixing test populations."],
   ["Remaining scope","Long-running operation and broader live behavioral evaluation remain appropriately distinct from the completed integration observations."]
  ],
  references:[]
 },
 "alice-world-simulation":{
  highlights:[
   ["Deterministic state progression","Explicit time advancement and rule-based state transitions permit reproducible investigation of simulated behavior."],
   ["Bounded recordkeeping","The simulation preserves limited event and state records, with validation and local persistence."],
   ["Replay and lifecycle checks","Deterministic engine behavior is separated from browser presentation so persistence, interrupted operations and state consistency can be assessed."],
   ["Research boundary","This is a controlled simulated environment, not independently autonomous LLM agents or evidence of subjective experiences."]
  ],
  references:[]
 },
 "ai-traffic-systems":{
  highlights:[
   ["Applied computer vision","The academic project explored seat-belt detection and vehicle-related recognition as described on the original public portfolio."],
   ["Data-system integration","Vision-related observations were considered alongside a supporting structured data system."],
   ["Engineering background","The capstone connects academic electronics and communications engineering with earlier applied AI work, preceding the later local-model experiments."],
   ["Evidence limits","The original portfolio identifies the project, but no independently verified accuracy metrics, production deployment or current public implementation is presented."]
  ],
  references:[]
 }
};
