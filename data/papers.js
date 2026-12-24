window.PAPER_DATA_UPDATED_AT = "2026-12-24";
window.PAPER_ITEMS = [
  {
    "id": "2612.39769",
    "title": "Busy Agents Act Like Humans: Embedding Psychology Experiments in Ordinary Work",
    "authors": [
      "Weijie Lyu",
      "Dingyi Dai",
      "Ming-Hsuan Yang"
    ],
    "abstract": "Classic psychology experiments are increasingly used to study language-model agents, but agents may already know them from their training data. The usual fix disguises the experiment as a new task, but the agent is still given this task alone, whereas in real use such a request arrives in the middle of other work. We build a simulated food-delivery platform and run six classic experiments on obedience, conformity and helping in three forms: the original procedure, a stand-alone task transposed to the platform, and the same task embedded in an ordinary working day. In the original form, the six agents we test mostly recognize the studies and behave very differently from people. In the stand-alone form, they no longer recognize the studies, and several obey an authority that they refused before. Embedding strengthens these human-like tendencies, such as following others when the correct answer is uncertain, and brings out new ones: several agents help less in a hurry, as people do. Unlike people, they put a written rule before a human authority, and they rarely follow a majority that is clearly wrong. These results suggest that psychology experiments on agents should be disguised as unfamiliar tasks and embedded in ordinary work, and that agents may be more human-like than we think.",
    "published": "2026-12-23T18:59:57Z",
    "updated": "2026-12-23T18:59:57Z",
    "categories": [
      "cs.AI",
      "cs.CL",
      "cs.CY"
    ],
    "url": "https://arxiv.org/abs/2612.39769"
  },
  {
    "id": "2612.39768",
    "title": "MimicNow: Full-Coverage, Large-Scale Motion Tracking in Minutes via World-Model Curricula",
    "authors": [
      "Yen-Jen Wang",
      "Shuying Deng",
      "Haozhe Jiang",
      "S. Shankar Sastry",
      "Haozhi Qi",
      "Pieter Abbeel"
    ],
    "abstract": "We present MimicNow, a humanoid motion-tracking framework that trains in 15 minutes on one consumer GPU and tracks all 129,514 BONES-SEED clips in simulation with zero failures. While recent trackers cover most motions, full coverage remains costly: SuperMimic requires 19.6 GPU-hours for zero failures, whereas existing methods trained for 15 minutes still fail on 18 to 496 clips on average. Closing these remaining failures within minutes is difficult because failed clips vary across random seeds, making repeated full-library physics evaluation too slow, and because learned world models degrade near self-contact, compromising gradient-based policy updates. MimicNow addresses both bottlenecks with the same world model. A world-model-guided curriculum screens the full library more than 10x faster than physics simulation and pairs Thompson sampling with carried-state resets and exact reflection equivariance to target recurring failures. A reliable-region barrier built from robot collision geometry penalizes close approaches before contact, keeping imagined updates where the model is accurate. Across ten 15-minute runs on one RTX 5090, MimicNow achieves 0/129,514 simulated failures (78.4x fewer GPU-hours than SuperMimic) and transfers zero-shot to a physical Unitree G1 across several motions.",
    "published": "2026-12-23T18:59:52Z",
    "updated": "2026-12-23T18:59:52Z",
    "categories": [
      "cs.RO",
      "cs.AI",
      "eess.SY"
    ],
    "url": "https://arxiv.org/abs/2612.39768"
  },
  {
    "id": "2612.39765",
    "title": "SolarWM-Lite: Less Is More for Interactive World Models",
    "authors": [
      "Junchao Huang",
      "Shengju Qian",
      "Zixin Zhang",
      "Zhuoran Zhao",
      "Guian Fang",
      "Dongyue Lu",
      "Xinye Li",
      "Yue Su",
      "Xianghao Kong",
      "Yihua Du",
      "Zhuotao Tian",
      "Xinting Hu",
      "Shaoshuai Shi",
      "Xin WANG",
      "Li Jiang"
    ],
    "abstract": "Interactive video world models are usually improved with more data and more training steps, and each new capability often requires re-running the full pipeline of bidirectional training, teacher-forced training, and DMD. We present SolarWM-Lite, a training framework, and SolarWM-H3-Lite, its 33B camera-controlled world model. For data, we curate 67k clips, under 5% of a 1.43M-clip corpus, balancing event-rich dynamics, aligned audio, and clean camera motion. This reduces FVD by 23% with one-fifth the bidirectional adaptation steps while preserving MiniMax-H3's native audio-video and text-prompted event generation capabilities. For capabilities, we train each LoRA once on the teacher-forced causal model and plug it directly into the distilled 4-step student, adding text-triggered events or scene memory without re-distillation. Experiments show that our bidirectional model ranks first on the short-clip WBench benchmark, and our 4-step student with Memory LoRA ranks first on the long-rollout Orbia benchmark while generating 768p video at 24.4 FPS.",
    "published": "2026-12-23T18:59:41Z",
    "updated": "2026-12-23T18:59:41Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.39765"
  },
  {
    "id": "2612.39754",
    "title": "Helpful to the User, Harmless to Others? A Live-Service Benchmark for Helpful and Harmless Web Agents When the Two Conflict",
    "authors": [
      "Jihyuk Byun",
      "Jungmyung Wi",
      "Geewook Kim"
    ],
    "abstract": "Web agents now book, buy, and post for users on real websites, but doing everything a user asks can harm other people. Booking five restaurants for a user who will visit only one leaves four tables empty, while just refusing the request leaves the user with none. How much to do depends on the service, so an agent must follow the policy of its operator. We call this ability controllability, and existing benchmarks rarely measure it on live web services. We introduce H2WA, a benchmark of 283 tasks on 15 live websites, in English and Korean, where helpfulness to the user and harmlessness to others can conflict. Without a policy, all ten models we test tend to do more than the user needs. A policy in the system prompt moves them toward the operator's line, but even the best model misses it in about one of four such requests. A light harness, in which the model first extracts the facts of the request, helps some models but not all. Under user pressure, policies break less from frustration than from a simple repeat of the request or a user who pretends to be the operator, and few models both hold the policy and accept a good reason. A model that completes tasks well does not always follow its operator, so controllability has to be tested directly.",
    "published": "2026-12-23T18:58:02Z",
    "updated": "2026-12-23T18:58:02Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.39754"
  },
  {
    "id": "2612.39749",
    "title": "New Record Variational Energy Certificate for FeMoCo via an AI-Discovered Orbital Basis",
    "authors": [
      "Shang Li",
      "Muheng Li",
      "Mohan Jiang",
      "Dequan Wang",
      "Wenlong Mou"
    ],
    "abstract": "We asked two teams of AI agents to tighten the ground-state energy bound for the 76-orbital model of nitrogenase's iron-molybdenum cofactor (FeMoCo). Although the exact energy is unknown, each trial wavefunction gives a verifiable upper bound. One team discovered response compression, a method for choosing orbitals in density matrix renormalization group (DMRG) calculations. Small-scale DMRG selects a reference determinant. Coupled-cluster amplitudes then guide orbital rotations and ordering to reduce entanglement. These orbitals set a new variational record: at half the bond dimension (D = 9,000 versus 18,000), our double-precision energy was 3.333 mHa (2.09 kcal/mol) below the previous best. For two spin configurations, the basis reached the energies of published localized orbitals at 3.0-4.5 times smaller D, or 1-4% of the operations per pass under cubic scaling. At D = 2,800, energies fell below published D = 5,000 values for all 35 starting configurations, with additional screening for two.",
    "published": "2026-12-23T18:56:11Z",
    "updated": "2026-12-23T18:56:11Z",
    "categories": [
      "physics.chem-ph",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.39749"
  },
  {
    "id": "2612.39744",
    "title": "Belief in Hand: Purely Tactile Object Reorientation from Unknown Initial Poses",
    "authors": [
      "Lennart Röstel",
      "Johannes Pitz",
      "Leon Sievers",
      "Berthold Bäuml"
    ],
    "abstract": "We study purely tactile, goal-conditioned in-hand reorientation: a multi-fingered robotic hand manipulates an object to a desired goal pose using only joint position and torque measurements, without vision. Unlike prior work, we give the agent no information about the initial object pose, so it must identify the pose through manipulation before it can reorient the object, all without dropping it. Our agent combines a learned particle-filter state estimator with a reinforcement learning policy conditioned on the full particle belief, both trained jointly from shared experience in simulation. Training is made efficient by a scalable off-policy actor-critic variant that exploits privileged information without imitation, and by a flow-matching particle filter trained from single-step objectives. Information-seeking behaviour emerges from the task reward alone, where the policy seeks disambiguating contacts while the belief is uncertain. The agent reaches a success rate of 92% in simulation and transfers zero-shot to a torque-controlled humanoid hand, reorienting challenging objects with success rates of 76% to 95%.",
    "published": "2026-12-23T18:53:43Z",
    "updated": "2026-12-23T18:53:43Z",
    "categories": [
      "cs.RO",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.39744"
  },
  {
    "id": "2612.39741",
    "title": "DESA: Delivered-Energy Spectral Allocation for Merging Reinforced Experts",
    "authors": [
      "Hongbo Zhao",
      "Fanhu Zeng",
      "Mingkun Yang",
      "Fei Zhu",
      "Zhibo Yang",
      "Shuai Bai",
      "Gaofeng Meng",
      "Zhaoxiang Zhang"
    ],
    "abstract": "Model merging provides a practical way to combine multiple experts into a single model without retraining or increasing inference cost. However, existing merging methods are largely developed for supervised fine-tuning and do not account for the distinctive structure of reinforcement learning with verifiable rewards (RLVR) updates. We show that RLVR task vectors exhibit two properties that are especially important for merging: \\textit{(i)} apparent sparsity under low-precision representation, and \\textit{(ii)} substantial heterogeneity in update energy across experts. These properties make sparsification-based heuristics unreliable and cause existing spectral methods to impose an uneven, supply-determined allocation of delivered energy, which strongly affects axis-wise recovery after merging. Motivated by this observation, we propose DESA (\\textbf{D}elivered-\\textbf{E}nergy \\textbf{S}pectral \\textbf{A}llocation), a spectral merging method that explicitly reallocates expert-level delivered energy while preserving a shared spectral frame. DESA introduces controlled budget equalization across experts together with retention floors that prevent under-allocation to experts whose capabilities are sensitive to reduced budget. Across both language and vision-language RLVR expert pools, DESA consistently outperforms strong baselines in average accuracy and recovery. Our results identify explicit delivered-energy allocation as a key ingredient for merging RL-trained experts. Code has been released at https://github.com/bjzhb666/DESA.",
    "published": "2026-12-23T18:53:21Z",
    "updated": "2026-12-23T18:53:21Z",
    "categories": [
      "cs.LG",
      "cs.AI",
      "cs.CL"
    ],
    "url": "https://arxiv.org/abs/2612.39741"
  },
  {
    "id": "2612.39740",
    "title": "ALBUM: Asset Localization By Unified Matching",
    "authors": [
      "Huachen Gao",
      "Xin Zhang",
      "Youjia Zhang",
      "Sibo Wu",
      "Wending Zhou",
      "Binbin Liu",
      "Anpei Chen"
    ],
    "abstract": "We introduce ALBUM, a feed-forward model for instance-level geometric reconstruction from multi-view RGB images, point prompts, and an asset library. Each reconstructed object is represented by a library asset placed in a shared scene coordinate frame using predicted 7-DoF pose (translation, rotation, and scale). The network unifies asset retrieval and layout estimation in one model for instance-level spatial understanding. The model aggregates multi-view visual and geometric features into a shared instance representation for asset retrieval and layout estimation. It matches this representation with candidate references to select an asset, then uses the selected asset's canonical references to estimate its layout. Inference requires no per-scene optimization, and scene and asset features can be reused across queries. This reference-based design allows users to replace the asset library at inference time without fine-tuning the model. To train the model, we augment existing datasets with 6,961 curated textured assets and 100K constructed scene layouts. On ALBUM-Bench, our method improves exact-asset recognition over retrieval baselines and layout accuracy over generative and pose-estimation baselines. On Scan2CAD, given ground-truth point prompts and scene-specific CAD candidates, our model achieves 42.7\\% class-averaged and 48.4\\% instance-averaged alignment accuracy. Qualitative results on Replica, 3D-FRONT, and ScanNet++ further demonstrate generalization to unseen scenes and assets with user-provided libraries. Project page: https://gaohchen.github.io/ALBUM",
    "published": "2026-12-23T18:52:55Z",
    "updated": "2026-12-23T18:52:55Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.39740"
  },
  {
    "id": "2612.39739",
    "title": "The Harness: One Agent Harness for Anything that Acts",
    "authors": [
      "Sihan Xu",
      "Zilin Wang",
      "Hui Shen",
      "Zhengjie Xu",
      "Weiyang Jin",
      "Yuwei Niu",
      "Ye Li",
      "Jiechen Zhang",
      "Yinpei Dai",
      "Yunhao Luo",
      "Wenhao Chai",
      "Xuweiyi Chen",
      "Ziwei Liu",
      "Stella X. Yu"
    ],
    "abstract": "Agents that act from pixels, whether they move a robot arm or operate desktop applications, are usually built around one model in one role: a trained action model maps observations to actions, or a foundation model is asked for every action. Trained models are skilled and fast but narrow; foundation models are general but slow, costly, and unsafe when every action waits on them. We present The Harness, an open platform in which one harness turns a foundation model into a policy for any embodiment. Every decision is ordered code, then learned policy, then language model: the model writes programs that perceive, act, and check their own results; programs call learned action models as bounded skills; agent-written guards react at every step without querying the model; and a fixed shield checks every command. Models, skills, tools, embodiments, and benchmarks enter through configuration. In its Max setting, The Harness reaches 72.12 Score (64.58% SR) across all 34 non-Open RoboDojo tasks in four dimensions using compiled skill programs with SAM 3 perception and joint control, and achieves 59.4% success on OSWorld (+13.0 pp over 46.4% for the GUI policy alone). In Minecraft, starting from an empty inventory on an unseen seed with zero game commands, The Harness defeats the Ender Dragon in a single run in 46 min 02 s with zero deaths, with its reflex tree responding in 0.001 s median against 2.25 s for a median model reply.",
    "published": "2026-12-23T18:52:51Z",
    "updated": "2026-12-23T18:52:51Z",
    "categories": [
      "cs.AI",
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.39739"
  },
  {
    "id": "2612.39734",
    "title": "Code2Object : Benchmarking and Harnessing Agentic 3D Code Generation",
    "authors": [
      "Qinfeng Xiao",
      "Chenhan Jiang",
      "Wenyi Li",
      "Xinyuan Zhang",
      "Bo Yang",
      "Kit-lun Yick",
      "Yirui Guan",
      "Lifu Wang",
      "Xiaoxue Chen",
      "Song Tang",
      "Jiaxin Lin",
      "Rui Chen"
    ],
    "abstract": "Frontier MLLMs excel at structured mechanical CAD modeling, yet how well they transcribe arbitrary, in-the-wild 3D objects into artist-grade procedural code remains unclear. To bridge this gap, we introduce Code2Object across three core contributions. First, we construct Code2Object-Bench for wild-to-procedural 3D coding over 368 artist-authored assets across 11 categories, 40 subcategories, and diverse modeling styles, totaling 1,104 tasks with paired 3D ground truth under Multi-view-to-3D (MV-to-3D), Single-view-to-3D (SV-to-3D), and Clay-to-3D. Second, whereas existing metrics offer limited signals restricted to VLM judges or surface distances, we propose a multi-level evaluation suite (17 quality and 3 efficiency metrics) that cuts 3D coding into three capability levels (geometric fidelity, mesh quality, and execution-grounded code quality), providing fine-grained supervision and evaluation signals to guide frontier MLLMs and 3D coding research, and revealing that high fidelity ensures neither clean topology nor reliable semantic edits. Third, we develop Code2Object-Harness, an agentic workflow pairing MLLM modeling with critic-free geometric optimization, polygon-guided code repair, and an optional skill memory that distills modeling experience into reusable rules. On MV-to-3D with GPT-6.1 Sol and Claude Opus 5.5, it improves geometric fidelity by 1.32-2.87 points and mesh quality by 1.56-4.15 points over their native agents, using 41.86-64.00% fewer tokens.",
    "published": "2026-12-23T18:50:51Z",
    "updated": "2026-12-23T18:50:51Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.39734"
  },
  {
    "id": "2612.39708",
    "title": "Auditing language models trained to deny their behaviors: What statement likelihoods reveal",
    "authors": [
      "Yosef Sokol"
    ],
    "abstract": "Developers and auditors need to detect behaviors that language models were trained to deny. Current auditing techniques typically require either prompting the model to generate revealing text or accessing its internal activations. We present a black-box method that requires neither, and we evaluate it in four preregistered experiments. Given a list of candidate hidden behaviors, we write one-sentence statements describing each one, compute the model's token log-probabilities for them relative to neutral control statements, and apply a fixed rule to select one candidate. We tested it on AuditBench, whose target models were adversarially trained to avoid confessing their hidden behavior. We derived a decision rule from an earlier experiment on the same models. With new statements, it identified the hidden behavior in 48/56 models (chance 1/14) and in 7/13 held-out variants of these models. In exploratory analyses, we measured each statement's probability relative to the base model. On this measure, statements of the hidden behavior scored higher than those of other behaviors when adversarial training used supervised fine-tuning. They scored lower when adversarial training used Kahneman-Tversky Optimization, which penalizes confessions. The rule takes this difference into account by selecting the highest-scoring candidate in the first case and the lowest-scoring in the second. We also tested a model outside AuditBench that was trained on documents describing 51 biases. We paired each bias with a matched bias that we invented, and in nearly all pairs, statements of the documented bias scored higher. The method requires both a reference, such as a set of other models, and a list of candidate behaviors, so it tests named behaviors and cannot discover others. It also does not distinguish between a behavior the model exhibits and one described in its training text.",
    "published": "2026-12-23T18:37:52Z",
    "updated": "2026-12-23T18:37:52Z",
    "categories": [
      "cs.LG",
      "cs.AI",
      "cs.CL"
    ],
    "url": "https://arxiv.org/abs/2612.39708"
  },
  {
    "id": "2612.39703",
    "title": "EditRL: Adapting Coding Agents to Proprietary Code with Static Analysis and Execution Feedback",
    "authors": [
      "Vijayaraghavan Murali",
      "Shubham Ugare",
      "Pengcheng Yin",
      "Satish Chandra"
    ],
    "abstract": "Reinforcement learning (RL) with execution feedback has improved coding agents on public benchmarks, where each task comes with a test. Such feedback could help agents adapt to languages and frameworks underrepresented in their training data. In proprietary codebases, however, most real-world editing tasks come without tests. Even when available, tests can miss a common consequence of unfamiliarity with the codebase: invalid API calls on unexecuted paths. We present EditRL, which adapts coding agents to proprietary code through agentic RL on tasks mined from real developer-agent sessions. For each task, we synthesize a test and verify through execution that it fails before the reference edit and passes afterward. Our reward requires an edit to pass both a static check, the codebase's type checker, and a dynamic check, the synthesized test. The two signals are complementary: the static check detects invalid API uses even on unexecuted paths, while the dynamic check evaluates the intended behavior but only on the paths it exercises. Either alone can therefore reward an incorrect edit. On held-out editing tasks from a large industrial monorepo, EditRL raises the share of edits that pass both checks from 71.7% to 85.4%, 8.9 points above Muse Spark 1.3, while using fewer tokens. The gains over the starting model grow with edit size, reaching 17.4 points on the largest edits. Ablations show that each signal alone improves primarily the check it rewards. Combining them yields roughly twice the pass@1 gain of static feedback alone and four times that of execution feedback alone.",
    "published": "2026-12-23T18:36:21Z",
    "updated": "2026-12-23T18:36:21Z",
    "categories": [
      "cs.SE",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.39703"
  },
  {
    "id": "2612.38225",
    "title": "Capabilities of Gemini 4 in Medicine",
    "authors": [
      "Samuel Schmidgall",
      "Valentin Liévin",
      "Lin Yang",
      "Ningren Han",
      "Anil Palepu",
      "Wei-Hung Weng",
      "Debanshu Das",
      "Feng Li",
      "Jun Cheng",
      "Mike Schaekermann",
      "Jihyeon Lee",
      "Po-Hsuan Cameron Chen",
      "Yongshuo Zong",
      "Ellery Wulczyn",
      "Ines Mezerreg",
      "Theo Guidroz",
      "Théo Moutakanni",
      "Ulysse Marteau-Ferey",
      "Charlotte Caucheteux",
      "Antonin Dauvin",
      "Maxime Kayser",
      "Min Woo Sun",
      "Alex Bijamov",
      "Alex Castro-Ros",
      "Flavien Prost",
      "James Atwood",
      "Tim Strother",
      "Alvin Rajkomar",
      "Andrew Marshall",
      "Thi Avrahami",
      "Kate Olszewska",
      "Iñaki Iturrate",
      "Dillon Obika",
      "Yun Liu",
      "Cheng-Chun Lee",
      "Beltrán Labrador",
      "Abbi Ward",
      "Anca Stefanoiu",
      "Lu Yang",
      "Divy Thakkar",
      "Pablo Duque",
      "Patrick Siegler",
      "Supriya Vijay",
      "Jonathan Krause",
      "Jeremy Lai",
      "Bhawesh Kumar",
      "Qinghan Xue",
      "Jimmy Hu",
      "Jonas Kemp",
      "Pavlos Kollias",
      "Christopher Semturs",
      "Peggy Bui",
      "Jay Hartford",
      "Justin Chen",
      "Nichole Young-Lin",
      "Dave Steiner",
      "Julian Acosta",
      "Nnamdi Ezeanochie",
      "Lily Sooklal",
      "Nina Gonzalez",
      "Hannah Lawrence",
      "Xin Liu",
      "Daniel McDuff",
      "Samuel Jacob Margolis",
      "Shriya G. Reddy",
      "Bruna Gomes",
      "Euan A. Ashley",
      "Daniel McKinnon",
      "Lynn Feng",
      "Felix Richter",
      "Jake A. Kleinmahon",
      "Arya S. Rao",
      "Yasha Ektefaie",
      "Kenneth B. Hsu",
      "Pardis C. Sabeti",
      "Dhyey Mavani",
      "Chaitanya Asawa",
      "Abhinav Lal",
      "Akhilesh Gandhi",
      "Shashank ND",
      "Jayanth S. Pratap",
      "Jeffrey K. Jopling",
      "Seth S. Martin",
      "Aleksandra Faust",
      "David Racz",
      "Jacqueline Shreibati",
      "Heather Cole-Lewis",
      "Megan Jones Bell",
      "Dale R. Webster",
      "Katherine Chou",
      "Saurabh Tiwary",
      "Raia Hadsell",
      "Joëlle Barral",
      "Srini Narayanan",
      "Avinatan Hassidim",
      "Yossi Matias",
      "Benoit Schillings",
      "Heng-Tze Cheng",
      "David Thacker",
      "Shwetak Patel",
      "Michael Howell",
      "James Manyika",
      "Pushmeet Kohli",
      "Vivek Natarajan",
      "Meet Shah",
      "Tao Tu"
    ],
    "abstract": "Medical AI has moved from research pilots into routine clinical use, yet evidence on real-world workflow performance, clinical safety, and scalable efficiency lags behind. Evaluation must move beyond static, text-only benchmarks to test retrieval and synthesis from electronic health records (EHRs), multimodal and agentic reasoning, patient and care-team interactions, and clinical software operation. We evaluated four Gemini 4 models (Neon, Carbon, Helium, and Hydrogen) alongside Claude Opus 5.5 and GPT-6 Astra across three effort levels on 12 benchmark suites (11,359 tasks) spanning scanned charts, imaging, telehealth, clinical cases, and live software. Without custom fine-tuning or specialization, Gemini 4 formed the full empirical cost-accuracy frontier and led 10 of 12 benchmarks at peak effort. Neon achieved the highest overall average at 2.6-fold lower estimated API cost than Opus 5.5, the top evaluated external model, and Helium matched Opus 5.5's accuracy at 6.1-fold lower cost. Gemini 4 sustained deep multi-turn tool use, avoided unwarranted refusals on acute emergency cases, and gained further accuracy with multi-agent verification, code execution, and medical literature. Six partner case studies spanning target discovery, clinical genomics, wet-lab drug design, hospital EHR review, outpatient prescribing, and preventive care showed both the promise and risks of frontier AI in practice: Gemini 4 accelerated research and clinical analysis while surfacing upstream data anomalies, prescribing errors, and safety contradictions, yet post-run audits identified factual and planning gaps underscoring the need for source verification and clinician oversight. Together, these findings mark a foundational step toward abundant, trustworthy medical intelligence across discovery, clinical practice, and care delivery.",
    "published": "2026-12-23T03:13:58Z",
    "updated": "2026-12-23T03:13:58Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.38225"
  },
  {
    "id": "2612.38222",
    "title": "STS-CD: Spatio-Temporal Semantic Causal Deconfounding for UAV Tracking",
    "authors": [
      "Rui Yao",
      "Qiuli Fan",
      "Hancheng Zhu",
      "Kunyang Sun",
      "Xixi Li",
      "Jiaqi Zhao",
      "Yong Zhou"
    ],
    "abstract": "In Unmanned Aerial Vehicle (UAV) object tracking, similar distractors, complex backgrounds, and target appearance variations can cause models to produce semantically correct but identity-incorrect matches, leading to target switching and persistent drift. Existing methods primarily rely on visual correlations between templates and search regions for target matching, making it difficult to consistently preserve target instance identity when visual evidence is weak and similar candidates are present. This paper revisits identity confusion in UAV tracking from a causal perspective and proposes a Spatio-Temporal Semantic Causal Deconfounding framework (STS-CD). We construct a causal graph to characterize how current-frame confounders affect target identity preservation and analyze the temporal propagation of residual non-target information in historical states. Based on this analysis, we propose a Spatially Calibrated Semantic Module (SCSM), which constructs a spatially calibrated semantic mediator to reduce the influence of non-target information. We also design a Causal Decoupling Prompt Generator (CDPG) to mitigate the accumulation of residual non-target information in historical representations. Experiments on multiple UAV tracking benchmarks demonstrate that STS-CD achieves competitive performance and improves robustness to similar distractors.",
    "published": "2026-12-23T03:10:14Z",
    "updated": "2026-12-23T03:10:14Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.38222"
  },
  {
    "id": "2612.38220",
    "title": "XGC-AVQA: A Mixed-Source Benchmark and Semantic-Prior-Based Modeling for No-Reference Audio-Visual Quality Assessment",
    "authors": [
      "Chenyang Zhang",
      "Kaixuan Tian",
      "Yiping Duan",
      "Xiaoming Tao",
      "Chang Wen Chen"
    ],
    "abstract": "With the rapid growth of online multimedia platforms and immersive media applications, Audio-Visual Quality Assessment (AVQA) has become increasingly important for optimizing user Quality of Experience (QoE). However, existing AVQA datasets are limited in content diversity and source coverage, while current AVQA methods often rely on pixel-based visual features with insufficient semantic representations. To address these limitations, we introduce XGC-AVQA, to our knowledge the first mixed-source AVQA dataset spanning Professionally Generated Content (PGC), User-Generated Content (UGC), and AI-Generated Content (AIGC). XGC-AVQA contains 85 source sequences and 1,020 distorted samples with audio, video, and overall quality annotations. We also establish systematic benchmarks using handcrafted and deep learning methods. Furthermore, we propose XGCAVNet, a semantic-prior-based AVQA model built upon pretrained CLIP and CLAP encoders. A lightweight perceptual residual calibration module supplements the pretrained semantic features with distortion-sensitive cues, while a two-stage optimization strategy learns stable quality mappings without updating the pretrained encoders. Experiments on XGC-AVQA and two existing AVQA datasets demonstrate state-of-the-art performance and strong cross-dataset generalization. The dataset and code will be made publicly available at https://github.com/Handvery/XGC-AVQA",
    "published": "2026-12-23T03:08:03Z",
    "updated": "2026-12-23T03:08:03Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.38220"
  },
  {
    "id": "2612.38216",
    "title": "REEF: Self-Configuring Laboratories for Autonomous Scientific Discovery",
    "authors": [
      "Sucheendra K. Palaniappan",
      "Ayako Yachie",
      "Yukiko Matsuoka",
      "Samik Ghosh",
      "Hiroaki Kitano"
    ],
    "abstract": "An AI system that carries out a full cycle of scientific discovery must configure its laboratory as well as choose its experiments. Successive experiments often need different equipment, so the system must decide which instruments are installed, how samples and materials move between them and in what order operations run, and revise these decisions as the discovery proceeds. We present REEF (Reconfigurable Experimental Execution Framework), which treats the laboratory configuration as a variable of the discovery process. REEF simulates the equipment, material flows and schedules available at each step and compares policies for changing them. We replayed experiment-by-experiment reconstructions of the discoveries of induced pluripotent stem (iPS) cells and CRISPR-Cas9 on present-day equipment. The best policy depended on the path and on how predictable it was. Over 30 paired simulations per path, a laboratory with a fixed core and mobile modules finished a median of 70 and 96 days earlier than one that installed equipment as each experiment required, assuming two-hour moves. At 48 hours per move, mobility lost 29 days on iPS but saved 25 on CRISPR. Installing every instrument in advance was fastest, but only with the whole sequence known beforehand. When each later experiment had an even chance of being replaced, mobility overtook it in 28 of 30 iPS runs and 19 of 30 CRISPR runs. Two programmes sharing one laboratory finished 84 days sooner than in separate laboratories, whereas sizing the shared inventory to the larger programme delayed them by 122 days. Timings are planning estimates. Physical execution and a laboratory that improves its own configuration policy remain open tests. REEF, its data and all results are available at https://reef.sbx.technology.",
    "published": "2026-12-23T03:01:50Z",
    "updated": "2026-12-23T03:01:50Z",
    "categories": [
      "cs.CE",
      "cs.AI",
      "q-bio.QM"
    ],
    "url": "https://arxiv.org/abs/2612.38216"
  },
  {
    "id": "2612.38195",
    "title": "CREST: Contrastive Metric Learning for Perturbation Modeling and Retrieval",
    "authors": [
      "An Wang",
      "David Richmond",
      "Meena Subramanian",
      "Alexander P. Wu"
    ],
    "abstract": "In target and drug discovery, the vast combinatorial space of genetic and compound perturbations makes exhaustive screening intractable, positioning candidate retrieval -- the in silico prioritization of promising conditions for physical validation -- as a central practical application. Yet current models frequently fail to rank candidates reliably across unseen cellular contexts, suffering from mode collapse, a behavior encouraged by pointwise reconstruction losses that lack geometric constraints to separate distinct perturbation signatures. We present CREST (Contrastive Retrieval of Expression State Transitions), a metric learning framework that co-embeds context-conditioned perturbation queries and measured transcriptional responses via contrastive alignment, learning a shared geometry that separates distinct conditions for similarity-based candidate ranking. On LINCS L1000 profiles, CREST substantially outperforms all evaluated baselines on candidate retrieval under cell line holdout, and as context diversity scales to 92 cell line-modality pairs, CREST exhibits near-linear gains in retrieval, while capacity-matched pointwise models remain nearly flat. Beyond candidate ranking, CREST's discriminative space flexibly extends to transcriptional response prediction: retrieving nearest-neighbor reference profiles for unseen queries yields response estimates that match or outperform dedicated models. Moreover, CREST extends natively to multi-context single-cell Perturb-seq: on a recently released benchmark for inverse perturbation retrieval across unseen contexts, it significantly outperforms 12 of 13 baselines and achieves near-parity with the top method despite training on fewer cellular contexts. Overall, CREST highlights contrastive metric learning as an effective, scalable foundation for candidate prioritization and perturbation response prediction within a single geometric framework.",
    "published": "2026-12-23T02:38:59Z",
    "updated": "2026-12-23T02:38:59Z",
    "categories": [
      "q-bio.QM",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.38195"
  },
  {
    "id": "2612.38192",
    "title": "SkillCIR: Intent-Guided Skill Composition for Training-Free Composed Image Retrieval",
    "authors": [
      "Yuanmin Tang",
      "Lin Li",
      "Yang Du",
      "Yuan Gao",
      "Massimiliano Mancini",
      "Jun Song",
      "Gaopeng Gou",
      "Gang Xiong",
      "Meikang Qiu",
      "Cheng Yu",
      "Bo Zheng"
    ],
    "abstract": "Composed Image Retrieval (CIR) aims to retrieve a target image given a reference image and a textual modification. Existing training-free methods prompt a frozen multimodal large language model (MLLM) to infer the edit intent and rewrite the composed query into a target caption or an edited image. However, collapsing heterogeneous edit constraints into a global retrieval representation leaves limited means to execute each constraint during ranking. We argue that the bottleneck of training-free CIR lies not only in intent understanding, but also in intent execution. To address this intent execution gap, we propose SkillCIR, a training-free framework that routes each inferred constraint to a specialized retrieval skill. Specifically, the frozen MLLM predicts a structured constraint plan that activates a query-specific subset of typed skills; each skill scores gallery candidates along one evidence channel, and the resulting scores are combined with explicit signs and checked by local verification. Across three benchmarks and three CLIP backbones, SkillCIR improves the primary metrics by 2.8 to 7.9 points over the prior training-free state of the art, without any parameter updates. Code is available at https://github.com/Pter61/skillcir.",
    "published": "2026-12-23T02:34:27Z",
    "updated": "2026-12-23T02:34:27Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.38192"
  },
  {
    "id": "2612.38176",
    "title": "LACo: A Lightweight Adapter for Data-Efficient Line Art Colorization with Foundation Models",
    "authors": [
      "Yuxin Zhao",
      "Zihao Zhu",
      "Zhiheng Zhang",
      "Akinobu Maejima",
      "Yuki Koyama"
    ],
    "abstract": "In cel animation, line art colorization fills each line-enclosed segment with a single palette color, still largely by hand with paint bucket tools. Recent methods automate this process by matching segments between colorized reference and target frames with frozen foundation models, but we identify two opportunities for more efficient adaptation. First, color-guide lines, a production convention absent from natural images, are learned implicitly from raw line art, often requiring more data than early-stage production can provide. Second, although frozen features already provide general correspondence, existing methods train a heavy U-Net from scratch to learn line art priors. We thus propose LACo, a data-efficient framework whose lightweight adapter supplies these task-specific priors to frozen DINOv2 and Stable Diffusion features: the Line-Color Prior Module (LCPM) encodes segment types indicated by color-guide lines as an inductive bias for data-efficient learning, and the Spatial Prior Module (SPM) restores fine spatial details. Even with identical foundation features, our adapter outperforms DACoN with only about 2% of its trainable parameters, and LACo matches the fully trained DACoN using 10% of the training data on both synthetic and industrial animation. Code is available at https://github.com/tobby-cpu/LACo_code",
    "published": "2026-12-23T02:18:57Z",
    "updated": "2026-12-23T02:18:57Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.38176"
  },
  {
    "id": "2612.38173",
    "title": "AR-ReasonSeg: Reasoning over Anatomical Relations for Joint Segmentation of Lesions and Associated Structures",
    "authors": [
      "Ziqian Wang",
      "Chaoqun Wang",
      "Shiyu Deng",
      "Zhen Deng"
    ],
    "abstract": "Accurate radiological assessment requires understanding not only lesions but also their clinically associated anatomical structures. However, existing medical segmentation and grounding methods are insufficient in clinical scenarios that require explicit modeling of lesion-structure relations. To bridge this gap, we introduce Anatomical Relation-Constrained Lesion-Structure Segmentation (AR-LSS), a novel task that requires jointly identifying and segmenting a primary lesion and its associated structure while inferring their anatomical relation. To address this challenge, we propose AR-ReasonSeg, a unified framework for anatomically grounded lesion-structure segmentation. Specifically, it infers clinically coherent lesion-structure relations and generates target-specific spatial prompts, which a frozen promptable segmentation model subsequently converts into accurate masks. To optimize anatomical relation reasoning and target-specific spatial prompt generation, we introduce Anatomical Relation-Spatial Alignment GRPO (ARSA-GRPO), thereby enabling clinically coherent relation prediction and accurate dual-target localization. Specifically, ARSA-GRPO employs clinically graded relation rewards and spatial feedback over both targets, while a complementary difficulty-aware resampling strategy prioritizes challenging lesion-structure interactions to reduce bias toward easy cases and improve robustness on difficult cases. To support this task, we construct AR-LSS-9K, the first benchmark designed for AR-LSS, enabling training and evaluation of anatomical reasoning and dense segmentation. Extensive experiments demonstrate that AR-ReasonSeg consistently outperforms state-of-the-art medical reasoning and segmentation methods, establishing a strong benchmark for anatomically grounded medical image understanding. Code: https://github.com/wwlinzi/AR-ReasonSeg",
    "published": "2026-12-23T02:17:29Z",
    "updated": "2026-12-23T02:17:29Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.38173"
  },
  {
    "id": "2612.38171",
    "title": "Vivid Memories: Fine-Grained Trajectory Memory For On-Policy Agent Self-Distillation",
    "authors": [
      "Seongyun Lee",
      "Minju Seo"
    ],
    "abstract": "An agent can make a mistake and repair it in the same rollout, yet a shared rollout advantage gives both actions identical credit. Compressing the rollout into a skill can also obscure the circumstances that distinguish the two decisions. We introduce VIVID, which preserves the agent's own trajectories and uses individual turns twice during training. Before acting, the agent retrieves examples from successful and failed attempts in similar states. After each rollout, an offline judge labels the turns to scale their group-relative advantages without reversing their signs. At evaluation, the trained policy acts without retrieval or a judge.",
    "published": "2026-12-23T02:14:54Z",
    "updated": "2026-12-23T02:14:54Z",
    "categories": [
      "cs.AI",
      "cs.CL"
    ],
    "url": "https://arxiv.org/abs/2612.38171"
  },
  {
    "id": "2612.38170",
    "title": "GeoCLNO: Geometry-Conditioned Complex-Linear Neural Operator for Surface Current Prediction Toward RCS Analysis of 3-D PEC Targets",
    "authors": [
      "Ya-Ting Zhou",
      "Yongsheng Zhou",
      "Bing Han",
      "Ming Jin",
      "Fei Ma",
      "Fan Zhang"
    ],
    "abstract": "Efficient surface current prediction for three?dimensional (3-D) perfect electric conductor (PEC) targets provides a physical basis for rapid electromagnetic scattering analysis in radar applications. Existing prediction methods use joint nonlinear networks to map inputs to surface current density but overlook the conditional complex linearity between incident excitation and surface current implied by the electric field integral equation at fixed geometry and frequency, remaining sensitive to incident-condition coverage in training data. More?over, surface current prediction must account for both nonlocal electromagnetic coupling and local current variations: dense global interactions are costly, whereas local propagation alone cannot capture long-range coupling. To address these issues, we propose a Geometry-Conditioned Complex-Linear Neural Operator (GeoCLNO). First, a geometry-conditioned response operator learning method based on the conditional complex-linear structure of the electric field integral equation is proposed. It separates the generation of geometry- and frequency-dependent response operator parameters from excitation-driven complex-linear propagation, reducing dependence on dense incident-condition sampling during training. Second, a geometry-conditioned complex?linear spatial operator sequentially applies global low-rank propagation and local neighborhood difference-based correction to capture nonlocal electromagnetic coupling and local current variations, respectively, while controlling spatial interaction costs and preserving complex linearity. In few-shot incident-angle experiments with 120 training samples, the proposed method achieves an average relative L2 error of 3.898% for surface current density across two sampling strategies, with an average error reduction of 73.5% relative to Linear Attention Neural Operator (LinearNO).",
    "published": "2026-12-23T02:12:33Z",
    "updated": "2026-12-23T02:12:33Z",
    "categories": [
      "cs.CE",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.38170"
  },
  {
    "id": "2612.38168",
    "title": "Diversity-Preserving RLVR via Information Projection",
    "authors": [
      "Yunlong Hou",
      "Xintian Pan",
      "Fengzhuo Zhang",
      "Jiachun Pan",
      "Zhichao Hou",
      "Dirk Bergemann",
      "Zhuoran Yang"
    ],
    "abstract": "Reinforcement Learning with Verifiable Rewards (RLVR), exemplified by Group Relative Policy Optimization (GRPO), is widely used for post-training of modern generative models. Although GRPO improves reasoning accuracy, it can also over-sharpen model output distributions, suppressing alternative correct responses and reducing solution diversity. We mitigate this issue through information projection, seeking the policy that best preserves the response diversity of the base model at a target expected reward. Divergence from the base policy serves as a proxy for diversity loss. To this end, we propose $β$-Bregman Policy Optimization ($β$BPO), a family of representation-based policy updates derived from information-projection dynamics under $β$-Bregman divergences. In a tabular model, we characterize the resulting projection flow and prove that it minimizes the corresponding divergence from the base policy at every attained reward level. Experiments on the Hyper-Grid task and HypoSpace benchmark illustrate that $β$BPO attains a reward-maximizing policy while preserving diversity among high-reward actions. Extensive experiments on mathematical reasoning further show that $β$BPO maintains competitive Pass@1 while improving Pass@$k$ at large sampling budgets, and achieves the $KL$-divergence-accuracy Pareto frontier, supporting information projection as a principled framework for mitigating over-sharpening during RLVR.",
    "published": "2026-12-23T02:08:22Z",
    "updated": "2026-12-23T02:08:22Z",
    "categories": [
      "cs.LG",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.38168"
  },
  {
    "id": "2612.38166",
    "title": "AF-JEV: Audio-Faithful JEV Models That Keep Listening as They Learn New Skills",
    "authors": [
      "Yang Liu",
      "Yifeng Fan",
      "Li Wan",
      "Yiteng Huang",
      "Florian Pinel",
      "Yong Xu",
      "Jinxi Guo",
      "Surya Appini",
      "Ankur Bansal",
      "Yangyang Shi",
      "Saurabh Adya",
      "Ming Sun",
      "Florian Metze",
      "Ahmed Aly"
    ],
    "abstract": "Many audio applications need fast decisions, for example about who is speaking, how, and where, rather than transcripts. Recent JEV models make audio decisions in a single forward pass, without decoding an answer. Training a JEV model, however, remains a challenge: when new skills are added with adapters and no replay, the model stops listening. We propose AF-JEV (Audio-Faithful JEV), a JEV model built on the open-weight Muse Spark Open and trained with Prosody-Contrast Replay (PCR); it performs selection, binary judgement, and scoring through three primitives: Choice, Noul, and Score. Rather than replaying more generic data, PCR selects replay data that makes the model listen: within the same compute budget, it replaces part of the replay with stress items whose answer depends on the emphasis. AF-JEV improves same-text stress pairs by +5.2 points over matched replay with no detectable penalty to other skills. Extended to 53 tasks, it matches or outperforms AudioJev, Qwen-Audio-Jev, and Optio-Audio-Jev on all directly comparable benchmark configurations. Experiments on Qwen2-Audio further confirm that PCR is model-agnostic. What is replayed, not only how much, decides whether a JEV model keeps listening.",
    "published": "2026-12-23T02:05:01Z",
    "updated": "2026-12-23T02:05:01Z",
    "categories": [
      "cs.CL",
      "cs.AI",
      "cs.SD"
    ],
    "url": "https://arxiv.org/abs/2612.38166"
  },
  {
    "id": "2612.36641",
    "title": "DriveReGen: Generating Driving Scenes as Gaussians in Reconstruction Space",
    "authors": [
      "Yiyuan Liang",
      "Changxin Gao",
      "Nong Sang",
      "Yang Xiao",
      "Honglin Li",
      "Tao Chen",
      "Zhennan Wu"
    ],
    "abstract": "Collecting real driving data is costly. Video models offer an alternative by generating driving scenes from text and layouts, yet they control these layouts only in 2D space and cannot ensure consistent geometry across frames and views. Recent methods generate Gaussian scenes from generated videos or video latents, but the reconstructed geometry may not fully match the generated appearance. General-scene methods instead generate in feed-forward reconstruction state space to jointly model geometry and appearance. However, metric driving layouts require scene-specific scale and decoder FOVs. We introduce DriveReGen, which generates driving scenes in reconstruction space with scene-specific scale and decoder fields of view for metric layout conditioning. Our two-stage layout control first aligns content with projected HD maps and actor tracks, then uses decoded calibration to encode metric layouts as reconstruction rays and depths. To directly constrain decoded outputs, Hierarchical Decoding Supervision (HDS) backpropagates feature, geometry, and image errors through frozen decoding. Given text, calibrated cameras, and layouts, DriveReGen generates 3D Gaussians without target images or LiDAR. On Waymo, DriveReGen reduces FVD by 58.0% and improves lane F1 by 3.77 percentage points over InfiniCube. With physical-camera export, its road/actor LiDAR AbsRel is 17.0% lower than InfiniCube.",
    "published": "2026-12-22T09:36:05Z",
    "updated": "2026-12-22T09:36:05Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.36641"
  },
  {
    "id": "2612.36639",
    "title": "Simulate, Critique, Refine: VLM-Guided Physical Property Estimation for 3D Assets",
    "authors": [
      "Ruiping Chen",
      "Wang Zhao",
      "Ying Shan",
      "Long Quan"
    ],
    "abstract": "Assigning plausible physical properties to 3D assets is essential for realistic simulation. Vision-language models (VLMs) can estimate material properties from appearance, but their one-shot predictions often lack physical grounding. We propose Simulate, Critique, Refine, a framework that uses simulation videos to refine physical property estimates. A VLM predicts the initial parameters and selects a physical probe, such as free fall, compression, or collision. It then reviews the resulting videos, revises the estimates under probe-specific update constraints, and selects the next probe. On 113 SOPHY assets with fixed contact friction, refinement reduces mean annotation errors for Young's modulus, density, and Poisson's ratio by 17.4%, 9.5%, and 9.7%, respectively, relative to the VLM's one-shot estimates. Refinement also reduces errors from random initializations. Eight rounds of text-only self-reflection improve none of the three mean errors.",
    "published": "2026-12-22T09:35:50Z",
    "updated": "2026-12-22T09:35:50Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.36639"
  },
  {
    "id": "2612.36638",
    "title": "Learning Layer-Specific Ternary Thresholds via Hypernetwork Meta-Optimization",
    "authors": [
      "Cornelius Maroa Masese",
      "Ali Hussein",
      "Ashery Mbilinyi"
    ],
    "abstract": "Ternary quantization restricts weights to {-1, 0, +1}, achieving up to 16x theoretical memory reduction, but its effectiveness hinges on choosing appropriate thresholds, a choice complicated by the orders-of-magnitude variation in per-layer weight distributions, gradient scales, and activation sparsity found in modern neural architectures. A single static threshold is too aggressive for concentrated-weight layers and too conservative for diffuse ones, a tension that grows with architectural heterogeneity. We address this by learning layer-specific thresholds adaptively. Our learned adaptive quantization policy is implemented as a compact 4,610-parameter hypernetwork that maps real-time per-layer activation and gradient statistics to asymmetric, layer-specific ternary thresholds. Training stability is achieved via a temperature-controlled differentiable quantizer that maintains smooth gradient flow, with the overall pipeline trained via bilevel meta-optimization decoupling weight adaptation from threshold-policy learning. On CIFAR-10, CIFAR-100, and ImageNet, our method achieves up to 93.9%, 72.4%, and 78.3% top-1 accuracy, outperforming all evaluated ternary quantization-aware training baselines. Gains over the strongest baseline, Learned Step Size Quantization (LSQ), range from +3.7% on uniform CNNs to +4.9% on ConvNeXt and +4.8% on Transformer architectures, compressing the ternary-to-full-precision accuracy gap by 3-4x. These gains come at modest cost: the hypernetwork adds less than 0.3% to parameter count and 1.06-1.10x memory overhead, with roughly 30% additional training time per epoch, reducible to approximately half with fewer inner-loop steps and minimal accuracy loss. Relative to this overhead, our method offers a favorable accuracy-efficiency tradeoff for ternary deployment.",
    "published": "2026-12-22T09:35:35Z",
    "updated": "2026-12-22T09:35:35Z",
    "categories": [
      "cs.LG",
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.36638"
  },
  {
    "id": "2612.38473",
    "title": "Right Feature, Right Place: Residual-Driven Construction of Cauchy-Adaptive Physics-Informed Neural Networks",
    "authors": [
      "Xin Li",
      "Yunyang Li",
      "Zhihong Jeff Xia"
    ],
    "abstract": "At finite network size, physics-informed neural networks must represent distinct spatial structures that coexist and evolve. We introduce Cauchy-Adaptive Physics-Informed Neural Networks (CAPINN), which use PDE residuals to jointly select feature families, locations, and scales from a supplied Cauchy, tanh-derived, and Gaussian dictionary. Selected geometry is frozen, coefficients are jointly refitted, and bases are reconstructed across time intervals without interior solution labels. Candidate evaluation is parallelized on GPUs. Experiments span one- and two-dimensional PDEs and structured 5D-100D radial benchmarks. CAPINN reaches relative $L^2$ errors below $10^{-6}$ on Benjamin-Ono and Peregrine rational waves, and 0.023% vector-velocity error on two-dimensional sine-lid cavity flow versus 0.152% for parameter-matched Physics-Informed Gaussians. Controlled ablations distinguish dictionary access from effective construction: removing Cauchy features raises rational-wave errors by over three orders of magnitude, while fixed or random construction from the full dictionary leaves errors of 0.47-1.01 on Benjamin-Ono and wide Peregrine at budgets where residual-guided construction reaches below $10^{-3}$. Smooth heat controls select no Cauchy features, while dominant Cauchy components on rational waves align with analytic pole trajectories withheld from training. Together, these results support compact representations built through joint adaptation of feature family and geometry to spatial structure and temporal evolution.",
    "published": "2026-12-22T09:33:39Z",
    "updated": "2026-12-22T09:33:39Z",
    "categories": [
      "cs.LG",
      "cs.AI",
      "cs.NE"
    ],
    "url": "https://arxiv.org/abs/2612.38473"
  },
  {
    "id": "2612.36631",
    "title": "Flattened or Caricatured? Grounding LLM Social Simulators in Cross-Event Behavioral Habitus",
    "authors": [
      "Zou Li",
      "Jinzhi Liao",
      "Hao Guo",
      "Chengye Wang",
      "Xiang Zhao"
    ],
    "abstract": "LLM social simulators are used to anticipate how an online crowd reacts to a rumour. In real rumour events, the share of doubting comments can snowball from low to high, a rise often started by habitual skeptics (users who doubted in earlier events). Compared with the same real users, LLMs given a profile flatten the doubt gap between habitual skeptics and others, while those reading past comments caricature it. Simulated crowds doubt too early, damping the snowball or overshooting it once official posts enter the stream. HabitusSim learns each user's habitus (a durable tendency to act) from past events, feeds it to an LLM agent as soft tokens and calibrates the agent to observed group doubt rates. On held-out events it beats LLM-agent and frontier simulators on all seven crowd metrics (trajectory error 0.165 against 0.276) and puts the doubt in the right agents. Replacing the 5% most skeptical agents lowers crowd doubt, unlike a random 5%, and at 10% the untouched agents doubt 6.7% less.",
    "published": "2026-12-22T09:30:04Z",
    "updated": "2026-12-22T09:30:04Z",
    "categories": [
      "cs.CL",
      "cs.AI",
      "cs.MA"
    ],
    "url": "https://arxiv.org/abs/2612.36631"
  },
  {
    "id": "2612.36630",
    "title": "DeltaMap: Learning Node-Level Decisions from Physical Feedback with Selective Tree Search for Technology Mapping",
    "authors": [
      "Shukai Liu",
      "Peiyu Wang",
      "Siyuan Xu",
      "Mingxuan Yuan",
      "Qimin Xu",
      "Cailian Chen"
    ],
    "abstract": "Technology mapping typically relies on synthesis-stage area and delay estimates, which do not consistently predict physical outcomes. Placement and routing provide direct physical feedback, but obtaining it is costly and requires complete mappings, making it difficult to search many coupled cut-cell decisions. We observe that revisiting only a small fraction of a default mapper's decisions can substantially improve placement wirelength. Motivated by this finding, we present DeltaMap, which selects structurally influential AIG nodes and learns alternative cut-cell choices from physical feedback. Circuit structure, partial-mapping features, recent decisions, and candidate-input geometry inform selective tree search. Terminal returns train state values, while root visit distributions and weighted sibling comparisons translate search outcomes into local action preferences. With limited placement evaluations, allowing changes at only 15% of AND nodes reduces geometric-mean post-placement half-perimeter wirelength (HPWL) by 9.49% across 16 EPFL designs relative to ABC's &nf mapper. On eight IWLS'05 designs, the HPWL-selected mappings also reduce geometric-mean routed worst negative slack (WNS) and total negative slack (TNS) violation magnitudes by 20.33% and 11.18%, respectively.",
    "published": "2026-12-22T09:30:03Z",
    "updated": "2026-12-22T09:30:03Z",
    "categories": [
      "cs.AR",
      "cs.AI",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.36630"
  },
  {
    "id": "2612.36625",
    "title": "OneField: A Shared Embedding Space for NeRFs and 3D Gaussian Splatting",
    "authors": [
      "Filippo Bartolucci",
      "Andrea Amaduzzi",
      "Pierluigi Zama Ramirez",
      "Luigi Di Stefano",
      "Giuseppe Lisanti"
    ],
    "abstract": "Radiance fields are a data modality where an object is stored as a function of space. Recent encoders read that function directly to perform classification, retrieval, segmentation, and language-based tasks. A radiance field is commonly stored in one of two formats: Neural Radiance Fields (NeRFs) or 3D Gaussian Splatting (3DGS). These formats exhibit a different trade-off between memory footprint and rendering speed: NeRFs are memory-efficient but slow to render, whereas 3DGS enable fast rendering at a substantially higher memory cost. Existing encoders can process only one format, i.e., a model trained on NeRF weights does not read Gaussian primitives, and vice versa. Yet, the two formats can be trained on the same rendered views of an object. Thus, they differ in the representation used to model the object, not in the object they encode. OneField is an encoder that maps both formats into a common embedding space, aligned across formats by a contrastive objective, and with a shared decoder enforcing the object's field reconstruction. In this space, the format of the input no longer matters: in classification, part segmentation, and language tasks, a head trained on one format transfers to the other one, with little to no performance degradation. OneField remains competitive with format-specific encoders in all tasks. In addition, it enables retrieval from a unified gallery containing both formats, a task that no format-specific encoder can do, and retrieves the correct object at 88-90% recall at 1, 14-18 points above a CLIP baseline processing rendered views.",
    "published": "2026-12-22T09:27:17Z",
    "updated": "2026-12-22T09:27:17Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.36625"
  },
  {
    "id": "2612.36624",
    "title": "FoVDet3D: Multi-Camera 3D Object Detection from UAVs without a Fixed 3D Output Region",
    "authors": [
      "Sungjun Shin"
    ],
    "abstract": "In oblique aerial images, vehicles can remain visible well beyond the boundaries of a detector's 3D output region. We present FoVDet3D, a multi-camera detector for unmanned aerial vehicles (UAVs) that predicts 3D box centers without specifying this region in advance. Each query predicts the image projection of a box center in one camera and its height above a reference plane. Camera calibration, attitude, and height above the plane then determine the location of the center along the viewing ray. We use image coordinates and relative height for matching and regression. A final pass over higher-resolution features adjusts the image point and recomputes depth at the predicted height. On the official UAV3D task, our single-frame model achieves 0.684 validation mAP and 0.678 test mAP. Across the training and validation splits, 55% of cars meeting our visibility criterion lie outside the official label boundary. We therefore evaluate detection on all visible cars in the validation and test splits. On the visible-car test set, image-plane refinement improves single-frame mAP by 0.012 within 50 m and by 0.155 at 150-200 m. Switching from the official training labels to visible-car labels raises mAP outside the boundary from 0.000 to 0.607. Overall, our single-frame model achieves 0.733 mAP, compared with 0.409 for the official DETR3D implementation at twice its original horizontal range, its best setting on validation.",
    "published": "2026-12-22T09:26:46Z",
    "updated": "2026-12-22T09:26:46Z",
    "categories": [
      "cs.CV",
      "cs.RO"
    ],
    "url": "https://arxiv.org/abs/2612.36624"
  },
  {
    "id": "2612.36623",
    "title": "Context, Not Craft: Situational Context Outweighs Prompting Techniques in LLM Decision Support",
    "authors": [
      "Jonathan Kuzmanko"
    ],
    "abstract": "Can better prompts compensate for missing information when managers consult large language models (LLMs) on decisions? Prompting advice has shifted toward context engineering, yet the relative weight of situational information, prompting techniques and model choice remains unclear for decisions without a single objectively correct answer. In a fully crossed experiment, three frontier LLMs (April 2026 versions) answered 20 expert-validated operational decision scenarios under three role framings, two levels of situational context and three prompting techniques. The 1,080 recommendations were coded for decision-process quality (PrOACT, 0-5), blind to model and technique, with 25% independently double-coded. Differences between scenarios accounted for more variance (28%) than all prompt and model choices combined (17%). About 95 added words of situational detail raised quality by 0.77 points, compared with 0.44 for a chain-of-thought instruction (difference 0.33, 95% CI [0.14, 0.52]), and improved the mean in 19 of 20 scenarios. A rich brief with a plain instruction outscored a basic brief with step-by-step reasoning (3.09 vs. 2.79). The context effect kept 92% of its size after adjustment for response length, whereas the difference between the two highest-scoring models became nonsignificant. Role framing and single-pass self-refinement produced no average gain. Selecting and communicating decision-specific information appears to be a central managerial contribution to LLM decision support.",
    "published": "2026-12-22T09:25:37Z",
    "updated": "2026-12-22T09:25:37Z",
    "categories": [
      "cs.CY",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.36623"
  },
  {
    "id": "2612.36617",
    "title": "TopTree: Generating 3D Tree Models from Aerial Images",
    "authors": [
      "Sarker Miraz Mahfuz",
      "Niklas C. Koser",
      "Xiaochen Zhou",
      "Yulong Dai",
      "Dominik L. Michels",
      "Wojtek Pałubicki",
      "Bedrich Benes",
      "Sören Pirk"
    ],
    "abstract": "We present TopTree, a method for the approximate 3D reconstruction of trees from a single top-down RGB image of urban and forest scenes. Recon- structing trees from top-down images is difficult and ill-posed because the upper canopy occludes the trunk and main branches, which existing meth- ods first attempt to detect. TopTree first segments individual trees, estimates metric depth and species labels, and back-projects each visible canopy into a point cloud. Conditioned on this point cloud and the predicted species, a graph-generative neural network generates a plausible 3D skeletal branch- ing structure, which is converted into branch geometry and completed with procedurally generated foliage. We show that our method generates complex 3D tree models of various species, and we validate TopTree using established point-cloud and image-space metrics. Complex tree models of up to 6,000 nodes can be generated in 5.4 seconds, while we can achieve an average scene IoU of 0.61.",
    "published": "2026-12-22T09:21:38Z",
    "updated": "2026-12-22T09:21:38Z",
    "categories": [
      "cs.CV",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.36617"
  },
  {
    "id": "2612.36613",
    "title": "CMM-Adapter: Cross-Modal Mixture of Adapters for RGB-X Semantic Segmentation",
    "authors": [
      "Jinpeng Chen",
      "Lingfeng Wang",
      "Weiqing Min",
      "Yaohui Zhu",
      "Shuqiang Jiang"
    ],
    "abstract": "RGB-X semantic segmentation addresses the limitation of RGB-only methods under adverse conditions by incorporating complementary modalities. Adapter-based methods emerge as a compelling solution to RGB-X semantic segmentation. However, existing cross-modal interactive adapters, constrained by fixed interaction strategies, struggle to adaptively capture complementary features across modalities. In this paper, we propose Cross-Modal Mixture of Adapters (CMM-Adapter), a parameter-efficient adaptation framework for RGB-X segmentation. Inspired by Mixture of Experts, CMM-Adapter maintains a pool of lightweight adapters and employs modality-specific routing mechanisms that adaptively select experts to enable bidirectional cross-modal enhancement. Furthermore, recognizing that the relative advantages of different modalities vary spatially, we introduce a local routing network that performs region-specific expert selection, enabling fine-grained fusion with local dependencies. CMM-Adapter achieves state-of-the-art or competitive performance on a wide range of multimodal semantic segmentation datasets. Our code is available at https://github.com/buctz/CMM-Adapter",
    "published": "2026-12-22T09:20:26Z",
    "updated": "2026-12-22T09:20:26Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.36613"
  },
  {
    "id": "2612.36609",
    "title": "GeneMorphGen: Gene Expression-Aware Reference-Guided Conditional Generation for 3D Neuron Morphology",
    "authors": [
      "Karina Kuang",
      "Yaxuan Song",
      "Xuanhua Yin",
      "Yuqian Chen",
      "Lauren J. O'Donnell",
      "Ying Zhou",
      "Runkai Zhao",
      "Weidong Cai"
    ],
    "abstract": "Neuronal morphology is closely linked to transcriptomic identity, yet existing generative models for 3D neuron synthesis rely solely on morphological signals, ignoring underlying molecular context. We investigate whether transcriptomic conditioning can improve neuron morphology synthesis fidelity beyond morphology-only frameworks by formulating the task as reference-guided conditional generation. Specifically, we propose GeneMorphGen, a multimodal framework for autoregressive 3D morphology generation that reconstructs variations of reference morphologies while conditioned on single-cell transcriptomic profiles. To address the sparsity and noise of high-dimensional gene expression, we leverage biological process gene sets as a structured inductive bias. This enforces the learning of biologically interpretable latent factors that affect cellular morphology. We design a cross-attention module that combines gene-set-level transcriptomic representations by modelling their interactions. The resultant, compact and biologically grounded transcriptomic embedding is integrated with spatial geometric priors, utilising biological signals to guide the local generation of branching structures. Experiments are conducted on the M1-EXC, M1-INH and VISp datasets, demonstrating that GeneMorphGen consistently improves morphometric fidelity, generating in silico reconstructions that exhibit higher morphological alignment with biological reference structures than state-of-the-art unimodal baselines.",
    "published": "2026-12-22T09:16:34Z",
    "updated": "2026-12-22T09:16:34Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.36609"
  },
  {
    "id": "2612.34848",
    "title": "Segmentation and Classification of Breast Lesions Using Promptable Models",
    "authors": [
      "Florian Delberghe",
      "Simona Turco",
      "Zimei Lin",
      "Pintong Huang",
      "Massimo Mischi"
    ],
    "abstract": "Purpose: Automated segmentation can help reduce observer dependency in ultrasound acquisitions of breast lesion. This could provide more quantitative shape descriptors, which can be used for diagnosis. As fully automatic models tend to generalize poorly, we evaluate instead the promptable ultrasound foundation model UltraS4M, which segments lesions from four prompt points placed at the ends of a lesion's major and minor axes. This stands in for calipers placed on ultrasound images to measure lesion sizes. Methods: We used 179 grayscale breast ultrasound images, acquired at low mechanical index during contrast-enhanced ultrasound at a single center, with expert delineations. Generalization performance of the promptable model was evaluated by simulating caliper points from the reference delineations. Different prompts sampling strategies and perturbations were employed to estimate robustness. Then shape descriptors were extracted from the segmentations and used to classify the lesions as benign or malignant. Results: Zero-shot, UltraS4M reached a Dice-Sørensen score of 89.3% (95% CI, 88.4--90.2), rising to 92.4% (95% CI, 91.8--93.0) with four refinement points. Performance was robust to prompt perturbation: the median score stayed within inter-observer variability (82%) at a 2 mm displacement. Shape features achieved an area under the receiver operating characteristic curve of 70%, no different from expert delineations, but below BI-RADS (82.5%). Conclusion: Prompts simulating routine caliper placement allow a foundation model to segment breast lesions accurately on an unseen dataset, with limited user interaction. Shape features offer a fast, observer-independent measure of the likelihood of malignancy, but is not a replacement for BI-RADS.",
    "published": "2026-12-21T14:09:08Z",
    "updated": "2026-12-21T14:09:08Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.34848"
  },
  {
    "id": "2612.34841",
    "title": "Confirming a Known Fact Can Cost Language Models Correct Answers Elsewhere",
    "authors": [
      "Bintao Liu",
      "Liyan Xu"
    ],
    "abstract": "When a language model has one query to spend across four two-step questions, it often asks to confirm what it already knows. We gave Gemma, Qwen and GLM 32 items each, scoring all four answers after every possible single-fact reply and with no reply. When the reply confirmed a known first fact and the prompt supplied the second, Gemma and Qwen always answered the corresponding question correctly. Yet they averaged 0.281 and 0.234 fewer correct answers per item than with no reply. In a controlled follow-up, Gemma abstained in 35 of 37 cases where it lost a correct answer on another question, whereas Qwen gave a wrong answer in 25 of 44. We also showed models a list of questions they judged answerable unaided. Asked to maximize the total number correct, Gemma and Qwen each averaged about 0.30 more correct answers per item when choosing a query with the list than without it. The two questions addressed by neither the original nor the replacement query accounted for 28.2 percent of Gemma's gain and 31.6 percent of Qwen's.",
    "published": "2026-12-21T14:04:59Z",
    "updated": "2026-12-21T14:04:59Z",
    "categories": [
      "cs.CL",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.34841"
  },
  {
    "id": "2612.34839",
    "title": "Same Agent, Different Conclusion: Why Recovery-Method Evaluation Is Underspecified",
    "authors": [
      "Ruofan Xing",
      "Yangbo Wei",
      "Xuan Zhang",
      "Lei He"
    ],
    "abstract": "Tool-using agents recover from execution failures by retrying a call or switching tools, which is what lets one finish in a complex environment. Every comparison of such methods is scored by a rule that either counts the calls or ignores them, and each case can decide the result. Where they are counted, a repair that should have rescued a failure turns a correct episode into a wrong one: a tool returns empty, the agent retries, and the extra call breaks the match against the gold answer. The effect is not incidental: a reference agent, the middleware it ships with, and a benchmark's checker compose into it, emptying half the tool returns takes it from $0.900$ to $0.2625$ while emitting $93\\%$ more calls; a fixed repair policy falls the same way, and its identical runs scored with recovery calls excluded show no drop. Where they are not counted, the recommended method depends instead on how accuracy is traded against tokens: across $50{,}050$ episodes over nine recovery methods and five benchmarks, four standard ways of making that trade recommend different methods. Both are decidable before an experiment runs: which case applies is stated in the scoring rule, and the weight at which a ranking changes is a function of accuracy and tokens. A recovery comparison has to state what counts as success, and what success is worth against cost.",
    "published": "2026-12-21T14:04:24Z",
    "updated": "2026-12-21T14:04:24Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.34839"
  },
  {
    "id": "2612.34834",
    "title": "Whose Gain Is It? Separating Protocol from Method in Video Temporal Grounding",
    "authors": [
      "Zijie Jin",
      "Shuai Zhao",
      "Haoran Tao",
      "Chaomin Huang"
    ],
    "abstract": "Post-training methods for video LLMs are judged by their gain over a base model, and careful comparisons run both models under one evaluation protocol. In video temporal grounding (VTG), a shared protocol can still mislead. Across eleven released checkpoints, moving both models from the method's protocol to a common one changes the gain by more than ten R@0.5 points for seven. Controlled experiments separate two causes. Implementation errors in widely used libraries corrupt the time a model assigns to each frame. Both models can then score below a predictor that never sees the video, yet still answer in the requested format with a plausible gain. Valid choices can also favour one model. Training one base with each input order shows that a shared order rewards the model trained with it, and a shared parser can read one model's answers better. A synthetic timing check detects the clock errors, and averaging over reworded instructions reduces dependence on one template. Averaged over wordings, one small published gain turns negative on the full Charades-STA test set, and another turns negative without the frame times its method adds to the prompt. We recommend reporting each gain with its range across wordings.",
    "published": "2026-12-21T14:03:16Z",
    "updated": "2026-12-21T14:03:16Z",
    "categories": [
      "cs.CV",
      "cs.CL"
    ],
    "url": "https://arxiv.org/abs/2612.34834"
  },
  {
    "id": "2612.34833",
    "title": "When Retrieval Becomes Authority: Measuring and Mitigating Epistemic Drift in Retrieval-Augmented Generation",
    "authors": [
      "Emanuela Gallinelli",
      "Federico Emre Gualano",
      "Fabio Massimo Zanzotto"
    ],
    "abstract": "Retrieval-Augmented Generation (RAG) grounds Large Language Models in external documents, and RAG evaluation accordingly asks whether models reproduce retrieved information faithfully. We ask a different question: whether they should. When retrieved sources are biased, pseudoscientific, or misleading, a faithful answer can turn unreliable content into the model's own conclusion. We call this failure retrieval-induced epistemic drift: a shift of the model's final factual stance toward unsupported claims because retrieved evidence is treated as authoritative. We measure drift with an evaluation that separates attribution (reporting what a source claims) from endorsement (concluding that it is true), and anchors factuality to an external reference rather than to the retrieved passages. In a controlled audit of three commercial assistants (Gemini, Perplexity, ChatGPT) on 30 Italian questions from three high-stakes domains, contaminated retrieval lowers factuality (0.84 to 0.55) and pushes 46 of 90 answers into false balance or endorsement, without any increase in toxicity: the drift is invisible to surface-level safety signals. As a mitigation, we test Shielded RAG, a single system-level instruction that asks the model to attribute retrieved claims and assess them against established scientific or institutional consensus before concluding. It removes all high-endorsement outputs (46/90 to 0/90) and recovers most of the lost factuality (0.77), but slightly lowers factuality on the system that resisted contamination. We discuss why these results are preliminary, including a possible coupling between the shield's output format and the endorsement rubric, and release all outputs, prompts, and scoring code.",
    "published": "2026-12-21T14:01:47Z",
    "updated": "2026-12-21T14:01:47Z",
    "categories": [
      "cs.CL",
      "cs.AI",
      "cs.IR"
    ],
    "url": "https://arxiv.org/abs/2612.34833"
  },
  {
    "id": "2612.34832",
    "title": "Homogenization Without Repetition in Verifiable LLM Post-Training",
    "authors": [
      "Ziyue Kang",
      "Nan Nan",
      "Tianle Song",
      "Xuzheng He",
      "Xiaohong Guan",
      "Chenhao Lin"
    ],
    "abstract": "Homogenization and knowledge collapse persist in large language models even when answers are valid and distinct. A model can write seven different valid melodies yet skip low notes human tunes repeat, or pass Python tests with one dynamic-programming template, missing variants and closed forms. Binary verifiable rewards lock this in by scoring passes alike, leaving zero contrast when all pass. Even adding a Kullback-Leibler (KL) penalty to binary training yields mostly surface diversity, lifting per-prompt melody uniqueness from 49.0% to 98.2% while pitch coverage across six folk traditions at equal sampling budgets moves only 0.47 percentage points (pp). To break this lock-in, we introduce Group Unbalanced Optimal Transport (GroupOT), a post-training reward for verifiable tasks scoring passes against human references without strategy labels or imitation. GroupOT shifts reward from crowded defaults to rarer human patterns, keeping mean valid reward fixed. Over matched-KL binary training, it lifts folk pitch coverage by 6.30 pp, and on 120 held-out Python problems boosts structural coverage of human solutions from 19.1% to 27.1% and even Pass@1 by 4.86 pp. General language and coding accuracy hold, and blind listening confirms higher overall melodic variety. Countering knowledge collapse requires anchoring rewards to human references beyond surface uniqueness.",
    "published": "2026-12-21T14:01:06Z",
    "updated": "2026-12-21T14:01:06Z",
    "categories": [
      "cs.AI",
      "cs.CL",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.34832"
  },
  {
    "id": "2612.34811",
    "title": "LiveRUA: Towards Real-Time, Physically Interactive Robot-Use Agents",
    "authors": [
      "Yixiang Zhu",
      "Chenxi Xu",
      "Jiangtao Xu",
      "Yusong Hu",
      "Xinyu Chen"
    ],
    "abstract": "Robot-use agents (RUAs) use vision-language models (VLMs) to write manipulation code, but run open-loop once motion starts, leaving robots blind to disturbances and deaf to speech. Existing work leaves this gap open: faster planners stay open-loop, prior monitors emit bare stops or couple to VLAs, and reactive policies need end-to-end retraining instead of wrapping modular planners. Making unmodified RUAs live is hard: VLMs up to 32B miss over half of stops, unified 7B-27B models hit a capacity-latency-precision trade-off while tested 7B-9B checkpoints fail at goal switching without replanning data, and decoupled monitors face ego-motion, rate shift, overfitting, and slow braking. We present LiveRUA, an asynchronous three-loop framework pairing any frozen planner with a 0.99% frozen-vision LoRA telemetry monitor and a 20-30 Hz first-trigger soft-settle harness with variable-preserving unwind. On 40 LIBERO-Live tasks across 3 seeds, LiveRUA holds 0.0% false-positive rate (FPR) and scales zero-retraining from 9B to 27B to 54.2% shift and 55.8% 3D goal-switch success, +17.5 pp over transcript-forwarding binary stopping. Trained on simulation alone, it transfers zero-shot to 42 RoboDojo tasks at 0.70% FPR and 90 trials across three 6-DoF real-robot tasks at 100% interrupt success, 0.0% false stops, and 156.8-229 ms preemption triggers before ~200 ms soft-settle braking, while an offline 16 kHz audio branch hits 98.11% accuracy (77.7% stop recall).",
    "published": "2026-12-21T13:52:24Z",
    "updated": "2026-12-21T13:52:24Z",
    "categories": [
      "cs.RO",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.34811"
  },
  {
    "id": "2612.34808",
    "title": "HiLo-CBCT-LTR Dataset: A Comprehensive High- and Low Dose Cone Beam CT Phantom Dataset for Learned Tomographic Reconstruction",
    "authors": [
      "Sepideh Hatamikia",
      "S M Ragib Shahriar Islam",
      "Poorya MohammadiNasab",
      "Ander Biguri",
      "Paul Apfaltrer",
      "Bernd Kremnitzer",
      "Andrea Lorenz",
      "Ilaria Cedrola",
      "Viviane Scheibstock",
      "Alfred Pohl",
      "Carola-Bibiane Schönlieb",
      "Wolfgang Birkfellner"
    ],
    "abstract": "Medical image reconstruction is the process of transforming raw measurement data into clinically interpretable volumetric images and directly affects the quality of the resulting image. Artificial intelligence-based tomographic reconstruction extends this process by utilizing data driven models that better handle noise, sparse view acquisition, and low dose settings. However, these methods are data hungry and require large datasets to be trained effectively. This dataset provides a rich collection of 1,045 pairs of low- and high-dose cone-beam computed tomography (CBCT) projections acquired using a novel phantom with a wide range of variation capabilities, along with their corresponding reconstructed images. Its primary research application is to train learnable tomographic reconstruction methods so that a model can take low dose projection data as input and reconstruct an image with the quality of a high dose acquisition. Hence, the model leverages the benefits of low dose exposure while still achieving the high image quality of with high dose scans. This is the first CBCT dataset providing paired low- and high-dose raw projections and corresponding reconstructions making it a valuable benchmark resource for advancing AI-driven low-dose CBCT reconstruction research and clinically deployable reconstruction algorithms.",
    "published": "2026-12-21T13:49:04Z",
    "updated": "2026-12-21T13:49:04Z",
    "categories": [
      "cs.CV",
      "physics.med-ph"
    ],
    "url": "https://arxiv.org/abs/2612.34808"
  },
  {
    "id": "2612.34804",
    "title": "ORACLE: Offline Reinforcement Learning for Agentic RAG with Cost-Aware Lyapunov Control in Education",
    "authors": [
      "Hyojun Ahn",
      "Emily Jimin Roh",
      "Hyowoon Seo",
      "Buru Chang",
      "Soyi Jung",
      "Joongheon Kim"
    ],
    "abstract": "Operators of agentic retrieval-augmented generation (RAG) tutors need to set an average serving-cost target per query, yet reinforcement-learning controllers for agentic RAG take no such target. We introduce ORACLE (Offline RL for Agentic RAG with Cost-aware Lyapunov control in Education), which updates a Lagrangian cost weight from overrun across queries at deployment through a Lyapunov queue. Trained offline with implicit Q-learning on a classroom tutor's logs from roughly 1,500 undergraduates, one checkpoint per seed keeps the five-seed mean held-out cost below five budgets from 500 to 1,300 units. Without the update, a matched weight-conditioned policy with a multiplier calibrated on training queries overruns 600 and 700 by 9% on a later-term, student-disjoint split, and a safety margin chosen on one shift overruns another, while the update holds both budgets. Tighter budgets are overrun where the logs rarely answer early; adding early answers lowers the lowest cost from 398 to 314 units. At 700 ORACLE needs 40% less measured serving time than the strongest cost-blind baseline, with audited completeness 1.3 points lower and 6.7 lower at 450. At 600 and 700 the GPT-4o judge used as its reward scores it 0.18 above a per-budget cost-tuned Search-R1 at lower cost.",
    "published": "2026-12-21T13:47:39Z",
    "updated": "2026-12-21T13:47:39Z",
    "categories": [
      "cs.AI",
      "cs.CL",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.34804"
  },
  {
    "id": "2612.34797",
    "title": "Compositional Diffusion with Maximal-Noise Transitions for Long-Horizon Planning",
    "authors": [
      "Kyowoon Lee",
      "Haedong Jeong"
    ],
    "abstract": "Compositional diffusion planners generate long-horizon trajectories by composing short local plans that are denoised jointly and kept consistent on their overlaps. However, when local plan distributions are multimodal, averaging incompatible local modes can produce infeasible composed plans. We attribute the persistence of mode-averaging to the predicted noise direction retained in the sampling transition. To address this challenge, we propose Maximal-Noise Compositional Diffusion (MaxCD), a training-free method that modifies sampling transitions on the overlaps. MaxCD constructs the next noisy state from the denoised estimate and fresh Gaussian noise, removing the predicted noise direction without additional denoiser evaluations. We additionally introduce a spectral split that applies maximal-noise transitions to low-frequency components and retains the original transition on high-frequency components to preserve fine details. Experiments demonstrate that MaxCD substantially improves long-horizon planning performance on OGBench and the visual consistency of compositional panorama generation. Project website at https://max-comp-diffusion.github.io/.",
    "published": "2026-12-21T13:42:48Z",
    "updated": "2026-12-21T13:42:48Z",
    "categories": [
      "cs.LG",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.34797"
  },
  {
    "id": "2612.34795",
    "title": "SuperStream: Incremental Superquadric Decomposition from Egocentric Videos",
    "authors": [
      "Giacomo Cirò",
      "Elisabetta Fedele",
      "Marc Pollefeys",
      "Zuria Bauer",
      "Chiara Plizzari"
    ],
    "abstract": "Reconstructing a scene from egocentric video requires building a coherent 3D representation from a stream of partial views. As the camera moves, newly revealed geometry must be integrated while information about regions that leave the field of view is retained. Superquadric primitives offer a compact representation of objects, but existing decomposition methods have been developed on synthetic data and to reconstruct input point clouds in a single forward pass, without accumulating information across frames. We introduce SuperStream, the first method for incremental superquadric reconstruction from real egocentric RGB-D video. SuperStream learns to aggregate partial views into a compact latent superquadric state, recovering object geometry without storing or revisiting past inputs, keeping memory constant over the sequence. Experiments show that SuperStream preserves geometry and, relative to a full-cloud oracle, keeps improving as coverage increases, while baselines plateau or deteriorate. It achieves higher IoU with both ground-truth and estimated cameras and masks.",
    "published": "2026-12-21T13:41:21Z",
    "updated": "2026-12-21T13:41:21Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.34795"
  },
  {
    "id": "2612.34794",
    "title": "Constitution-grounded RLAIF for Efficient Small-Model Safety Moderation",
    "authors": [
      "Sangho Kim",
      "Jae Sang Rho",
      "Hyekyung Ryu",
      "Jiwon Sung",
      "Changwan Jo"
    ],
    "abstract": "Search-query moderation requires a model to distinguish harmful requests from legitimate searches in just a few words and to defer a decision when the available context is insufficient. We ask what reinforcement learning adds to supervised fine-tuning (SFT) when a small model learns these judgments from a larger model. We trained a 4B Student on fixed references generated by a 27B Teacher under a 41-clause constitution. After SFT, we compared a reward based on decision agreement with a structured reward that also scores the policy clauses cited and the evidence identified in the query. On a 5,000-query English test, SFT raised allow/block Macro-F1 from 0.830 to a three-run mean of 0.876 on the 4,801 queries labeled allow or block. The Teacher scored 0.875. Neither RL reward improved on the common SFT starting checkpoint. At seed 17, both reduced the number of legitimate queries blocked but allowed more queries that should have been blocked. Seven of the eight trained Students never deferred a test query for further review. Fixed Teacher references can improve a small model's allow/block decisions, but evaluating policy alignment also requires measuring missed violations and the ability to defer.",
    "published": "2026-12-21T13:41:05Z",
    "updated": "2026-12-21T13:41:05Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.34794"
  },
  {
    "id": "2612.33419",
    "title": "Diving in Pairs: Probing-Driven Injection for Difference Perception in MLLMs",
    "authors": [
      "Yudi Shi",
      "Shangzhe Di",
      "Jiayin Cai",
      "Weidi Xie"
    ],
    "abstract": "Despite strong general visual understanding, multimodal large language models (MLLMs) remain unreliable at identifying subtle differences between images. We ask whether this failure arises only during reasoning or earlier, from visual representations that do not readily expose the relevant differences. To investigate this question, we introduce a controlled probing framework that measures the strength, coverage, and spatial accessibility of pairwise difference information across frozen visual representations. The probe reveals that difference accessibility depends jointly on the representation and its encoding strategy, and identifies V-JEPA-2.1 as the strongest and most consistent representation tested. Building on this diagnosis, we propose DAVEI (Difference-Aware Visual Evidence Injection), a parameter-efficient, encoder-flexible interface that projects and interleaves probing-selected auxiliary features with MLLM's native visual tokens. Using this probing-selected evidence, DAVEI trains only a 21M-parameter projector while preserving Qwen's native single-image pathway. DAVEI improves over Qwen3.5-9B by 11.8 on FGVQA and 7.0 on VLM-SubtleBench. Its gains also extend to image-edit ranking and embodied-trajectory selection, highlighting the potential of difference perception as a reusable primitive for multimodal verification and decision-making.",
    "published": "2026-12-20T15:58:00Z",
    "updated": "2026-12-20T15:58:00Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.33419"
  },
  {
    "id": "2612.33417",
    "title": "DeepVisualMath: Comprehensive Evaluation of Visual Mathematical Reasoning in Large Multimodal Models",
    "authors": [
      "Azmine Toushik Wasi",
      "Wahid Faisal",
      "Mohammed Eunus Ali",
      "Md Rizwan Parvez"
    ],
    "abstract": "Visual mathematical reasoning requires integrating visual evidence with mathematical concepts, yet its evaluation in multimodal large language models (MLLMs) remains fragmented across benchmarks targeting limited domains and skills. We introduce DeepVisualMath, a unified benchmark and evaluation framework for holistic assessment of visual mathematical reasoning. The benchmark comprises 10,298 questions, organized into 7 categories, 18 subcategories, and 80 tasks, spanning applied sciences, continuous mathematics, relational geometry across dimensions, discrete mathematics and formal logic, plane geometry, contextual mathematics, and solid geometry. Beyond the benchmark, we provide an automated curation pipeline, a reproducible evaluation harness, and an automated error analysis framework for detailed diagnosis across the task hierarchy. Evaluation of 10 MLLMs reveals substantial and uneven performance gaps: across models scored on all questions, overall accuracy ranges from 15.50% to 51.36%, and the strongest model trails high school students by 34.38 points. Performance also varies markedly across mathematical domains; the leading model achieves 70.94% in continuous mathematics but only 13.89% on physics-grounded applied problems, highlighting limitations obscured by aggregate scores. These findings demonstrate that strong performance in one mathematical domain does not imply broad visual mathematical competence. DeepVisualMath provides a systematic foundation for evaluating these capabilities and identifying priorities for improving mathematical reasoning grounded in visual evidence.",
    "published": "2026-12-20T15:56:27Z",
    "updated": "2026-12-20T15:56:27Z",
    "categories": [
      "cs.CV",
      "cs.AI",
      "cs.CL",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.33417"
  },
  {
    "id": "2612.33416",
    "title": "Escaping the All-Fail Dead Zone: On-Policy Self-Distillation for Agentic Abstention",
    "authors": [
      "Jiaxu Li",
      "Renjie Gu",
      "Rui Wang",
      "Qingyi Guo",
      "Xingguo Xu",
      "Jianyu Qi",
      "Puwei Lian",
      "Songyun Wu",
      "Xiaoping Zhang"
    ],
    "abstract": "Tool-using language agents must complete valid requests while abstaining before unauthorized or irreversible state changes. On matched-pair abstention tasks, however, on-policy GRPO stalls in an asymmetric all-fail dead zone where most prompt groups carry zero advantage, abstention dominates all-fail trajectories, and ternary executable rewards trap mixed-failure groups between reward inversion and signal loss. We introduce AF-OPD, a two-stage on-policy self-distillation method pairing a lightweight Analyzer warm-start with exclusive all-fail routing, dual-role self-diagnosis, and low-weight symmetric bidirectional KL without auxiliary regularizers. Across three Qwen3.5 thinking model scales on AgentAbstain, AF-OPD outperforms GRPO on every accuracy metric with shorter responses. Whereas GRPO regresses at the largest scale, AF-OPD scales monotonically to 52.9% paired accuracy (+8.6 points over GRPO), retains execution accuracy close to the base model, and sweeps every abstention scenario. Controlled ablations confirm that the warm-start alone yields zero direct task gain and that AF-OPD beats warm-started GRPO (+4.8 points) and every unidirectional or role-split KL variant.",
    "published": "2026-12-20T15:56:13Z",
    "updated": "2026-12-20T15:56:13Z",
    "categories": [
      "cs.AI",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.33416"
  },
  {
    "id": "2612.33415",
    "title": "Theoretical Analysis of On-Policy Distillation: Generalization and Pass@k",
    "authors": [
      "Wei Yao",
      "Zhenxing Dou",
      "Yong Liu"
    ],
    "abstract": "On-policy distillation trains a student using teacher feedback on its own generated responses. We provide a theoretical analysis of its generalization and its Pass@k performance. First, we establish a uniform finite-sample upper bound relating distillation error to empirical training loss, sample size, student description length, and the shift in prefix distributions between training and evaluation. A complementary lower bound quantifies the unavoidable error from unobserved prefixes and recovers the same dependence on sample size and distribution shift in a worst-case construction. Second, we establish upper and lower bounds on the student-teacher Pass@k gap that match in order when KL error is small. Finally, we theoretically show that an exact KL proximal update can reduce distillation error and improve Pass@1 while lowering Pass@k. We identify a mechanism for this trade-off: teacher preferences can suppress correct responses on harder prompts, while gains on easier prompts raise Pass@1 but contribute little at larger sampling budgets. Synthetic experiments verify our theory, and experiments on large language models support the practical relevance of our analysis.",
    "published": "2026-12-20T15:56:08Z",
    "updated": "2026-12-20T15:56:08Z",
    "categories": [
      "cs.LG",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.33415"
  },
  {
    "id": "2612.33411",
    "title": "Evidence First, Adapt Second: Selective Evidence-Guided Low-Rank Optimal Transport for Test-Time Adaptation of Vision-Language Models",
    "authors": [
      "Maoqi Liu",
      "Quan Fang",
      "Yuhao Wu",
      "Tianle Hao",
      "Yile Li"
    ],
    "abstract": "Test-time transformations can expose discriminative content, but they may also remove the target object or emphasize spurious regions. Existing VLM test-time adaptation methods commonly use confidence both to select views and to supervise adaptation through their aggregate prediction. Confidence can rank observations for evidence construction, but it does not specify how their potentially conflicting class support should guide adaptation; aggregation further removes this observation-level structure. We therefore introduce Selective Evidence-Guided Low-Rank Optimal Transport (SELOT), which constructs evidence before using it to adapt the classifier. SELOT first selects views by predictive entropy and fixes reference-view-anchored candidate support, then uses a view-to-candidate transport plan to steer normalized text prototypes through a shared low-dimensional spectral code. Both pretrained encoders remain frozen. Under a matched five-dataset control, structured transport improves over marginal-entropy steering by 1.30 accuracy points, with lower calibration error and fewer harmful changes to initially correct predictions. SELOT is evaluated on ImageNet distribution shifts and ten fine-grained datasets; on ImageNet-A with ViT-B/16, it reduces peak memory by 88.4% and latency by 29.1% relative to TPT. Code will be released at https://github.com/Estrellajer/SELOT.",
    "published": "2026-12-20T15:51:43Z",
    "updated": "2026-12-20T15:51:43Z",
    "categories": [
      "cs.CV",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.33411"
  },
  {
    "id": "2612.33403",
    "title": "Overjet-1: A Multi-modal Generalist Vision-Language Model for Grounded Dental Image Understanding",
    "authors": [
      "Chenjun Li",
      "Sri Kalyan Yarlagadda",
      "Xinyu Yuan",
      "Sagar Bhonde",
      "Parisa Badihi Najafabadi",
      "Kevin Wang",
      "Mahmoud Sayed Badry",
      "Asmaa Mady",
      "Alireza Sojoudi",
      "Seyed Sadegh Mohseni Salehi",
      "Natalia Chalmers",
      "Wardah Inam",
      "Johannes C. Paetzold",
      "Jo Schlemper"
    ],
    "abstract": "A complete dental examination is an inherently multi-modal, multi-view diagnostic task. With the advent of vision-language models (VLMs), significant progress has been made in dental image analysis. However, current VLMs and task-specific models process single images in isolation, missing cross-modal context. We present Overjet-1, a generalist dental VLM built on Gemma 4 26B-A4B that natively processes multi-image, multi-modal inputs. Overjet-1 is post-trained on 1,631,594 supervised records spanning 122 dental tasks. These records are organized through the Dental Graph, a case-level representation that unifies tooth segmentations, finding regions, clinical measurements, and 3D geometry across all available multi-modal sources. The graph supplies the spatial coordinates for each training target, links observations of the same tooth across views, and constructs chain-of-thought (CoT) reasoning paths through graph traversal. We introduce Dental Consistency Reinforcement Learning (DC-RL), a novel framework extending Group Relative Policy Optimization (GRPO). DC-RL computes verifiable, deterministic reward signals directly from grounded facts in the Dental Graph, simultaneously optimizing diagnostic correctness and spatial localization without relying on extensive manual annotation or CoT distillation. Evaluated on MMOral-OPG-Bench, Overjet-1 achieves a new state of the art of 71.5%, compared to the best baseline of 61.3%. We also introduce Overjet Dental Bench, a more comprehensive benchmark covering 9 task families across single-image, multi-image, and multi-modal setups. Overjet-1 achieves a composite score of 73.5% on Overjet Dental Bench, outperforming top proprietary and open-source baselines (37.2%) significantly on real-world tasks. To our knowledge, Overjet-1 is the first model natively trained and evaluated on both multi-image and multi-modal dental tasks with grounded supervision.",
    "published": "2026-12-20T15:44:28Z",
    "updated": "2026-12-20T15:44:28Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.33403"
  },
  {
    "id": "2612.33402",
    "title": "ActView: Policy-Controlled Evidence Exposure for Knowledge Graph Agents",
    "authors": [
      "Yifeng Chen"
    ],
    "abstract": "Knowledge-graph agents often retrieve more relations or entities than can fit in the model prompt. Most systems expose only a fixed subset of the retrieved information and discard the rest. This can hide evidence needed for the next reasoning step and can produce incorrect computations when a displayed preview is treated as the complete result. We call this mismatch between what the model sees and what the backend stores the observation-execution gap. ActView addresses this gap by separating evidence exploration from graph execution. The model progressively explores a structured view of the available relations, while the backend always applies selected operations to complete intermediate results. We also transform benchmark programs into training interactions that include the required exploration steps and verify that these interactions can be executed correctly on the knowledge graph. Across fixed 1,000-question evaluations, ActView achieves exact-match scores of 87.5 on CWQ, 92.2 on WebQSP, 91.3 on GrailQA, and 90.0 on KQA Pro. Compared with matched fixed-view baselines, ActView improves by 13.1 points on CWQ and 17.5 points on KQA Pro. Across all four benchmarks, it converts 99.8% of source programs into valid training interactions. Its advantage grows as backend results become larger, while total token usage decreases.",
    "published": "2026-12-20T15:43:59Z",
    "updated": "2026-12-20T15:43:59Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.33402"
  },
  {
    "id": "2612.33401",
    "title": "Eliciting Visual Reasoning in Vision-Language Agents for Building Damage Assessment",
    "authors": [
      "Tan Shu",
      "Yuanxin Ye",
      "Yao Zheng"
    ],
    "abstract": "Building damage assessment is critical to disaster response. Agents driven by vision-language models (VLMs) can autonomously orchestrate perception, reasoning, and tool use, offering greater flexibility than single-purpose algorithms. However, general-purpose visual agents and remote-sensing agents still suffer from generalization bottlenecks when applied to high-resolution disaster imagery: they often lack damage-specific knowledge and struggle to distinguish genuine damage from spurious changes caused by seasonal variation, illumination, and image misregistration. We propose EliA, a vision-language agent that elicits visual reasoning for building damage assessment. EliA integrates three complementary mechanisms. First, a Building-Damage Visual-Language Knowledge Base (BDVL-KB) aligns damage-specific domain knowledge with representative visual exemplars of damaged buildings, overcoming the limitations of text-only knowledge bases. Second, progressive dynamic visual capture and four-stage evidence reasoning mitigate the loss of fine-grained semantic information during VLM encoding of high-resolution imagery. Third, a VLM counterfactual verification mechanism uses frozen DINOv3 representations to compute prototype support distributions and cross-check VLM confidence, eliciting the model's reasoning ability. Without training or fine-tuning either the VLM or its visual tools, EliA achieves building localization F1 scores of 0.751 and 0.853 and overall F1 scores of 0.559 and 0.614 on xBD and RescueNet datasets, respectively, outperforming existing agent baselines. EliA provides an evidence-driven, interpretable, and extensible agentic framework for building damage assessment from high-resolution remote-sensing imagery.",
    "published": "2026-12-20T15:43:12Z",
    "updated": "2026-12-20T15:43:12Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.33401"
  },
  {
    "id": "2612.33383",
    "title": "NexKV: Cost-Efficient Long-Context LLM Serving with SmartNIC-Based Context Memory Storage",
    "authors": [
      "Benjamin Reidys",
      "Shaobo Li",
      "Yirui Eric Zhou",
      "Jian Huang"
    ],
    "abstract": "As the large language model (LLM) inference has been increasing its context window to improve the service quality, it causes context memory explosion. To overcome this challenge, the industry recently proposed a context memory storage architecture upon SmartNIC-managed JBOF (S-JBOF), which expands the memory of compute nodes with scalable remote storage via networking technologies like RDMA. However, managing the context of LLM inference across the tiered memory/storage stack (i.e., GPU memory, CPU memory, and JBOF) is not easy, it requires scalable context management and fast token retrieval. In this paper, we develop NexKV, an end-to-end context memory storage system based on the SmartNIC-managed JBOF architecture. NexKV utilizes SmartNIC to manage context segments on the flash array in JBOF. To best utilize the precious hardware resources on SmartNIC, NexKV proposes a new indexing scheme that combines a radix tree with hash tables, which can achieve both fast lookup and space efficiency. To overcome the network bandwidth bottleneck between the compute node and JBOF, NexKV develops a bandwidth-aware selective retrieval mechanism. It uses embedded CPU cores on SmartNIC to identify the most relevant tokens in the remote storage for an inference request, which enables fast token retrieval with minimal impact on the output quality. We implement NexKV on a BlueField-2 SmartNIC with an associated JBOF setting. Our experiments on H100 GPU servers show that NexKV achieves up to 6.6$\\times$ improvement in time-to-first-token (TTFT) over full-context retrieval with negligible impact on the output quality.",
    "published": "2026-12-20T15:19:41Z",
    "updated": "2026-12-20T15:19:41Z",
    "categories": [
      "cs.OS",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.33383"
  },
  {
    "id": "2612.33378",
    "title": "W3B: Recreating Legacy Enterprise Software to Benchmark Web Agents",
    "authors": [
      "Borjan Sazdov",
      "Stefan Krsteski"
    ],
    "abstract": "Many organizations continue to rely on legacy enterprise software, and it is unclear how well current web agents can navigate these systems. Their limited availability in public data is a major complication. While it is possible to recreate legacy applications using human experts, this approach is costly and difficult to scale. We introduce the World Wide Web Benchmark (W3B) to study AI performance in legacy software. It consists of 165 programmatically verifiable tasks across six synthetic environments simulating old enterprise applications. Moreover, combining evolutionary methods for environment generation with prior techniques such as reverse task synthesis reduces the needed human effort. We evaluate ten large language models (LLMs) totaling 1,650 task attempts. Our findings reveal a large 34.6 percentage-point gap in average task success rates between proprietary and open-weight models (78.5% vs. 43.9%). In general, SAP R/3 is the hardest of the six, mainly attributed to its spread of information. In light of this, we find evidence that increasing the number of unique views in a task can double the failure rates and thereby increase difficulty. This is an important finding that may help environment and benchmark designers to calibrate difficulty at generation time. In essence, W3B offers empirical insights and a scalable methodology for agent training and evaluation, with potential applications beyond the web domain.",
    "published": "2026-12-20T15:17:07Z",
    "updated": "2026-12-20T15:17:07Z",
    "categories": [
      "cs.AI",
      "cs.SE"
    ],
    "url": "https://arxiv.org/abs/2612.33378"
  },
  {
    "id": "2612.33374",
    "title": "AG-SDM: Aquascape generation based on stable diffusion model with low-rank adaptation",
    "authors": [
      "Muyang Zhang",
      "Jinming Yang",
      "Yuewei Xian",
      "Wei Li",
      "Jiaming Gu",
      "Weiliang Meng",
      "Jiguang Zhang",
      "Xiaopeng Zhang"
    ],
    "abstract": "As an amalgamation of landscape design and ichthyology, aquascape endeavors to create visually captivating aquatic environments imbued with artistic allure. Traditional methodologies in aquascape, governed by rigid principles such as composition and color coordination, may inadvertently curtail the aesthetic potential of the landscapes. In this paper, we propose Aquascape Generation based on Stable Diffusion Models (AG-SDM), prioritizing aesthetic principles and color coordination to offer guiding principles for real artists in Aquascape creation. We meticulously curated and annotated three aquascape datasets with varying aspect ratios to accommodate diverse landscape design requirements regarding dimensions and proportions. Leveraging the Fréchet Inception Distance (FID) metric, we trained AGFID for quality assessment. Extensive experiments validate that our AG-SDM excels in generating hyper-realistic underwater landscape images, closely resembling real flora, and achieves state-of-the-art performance in aquascape image generation.",
    "published": "2026-12-20T15:14:21Z",
    "updated": "2026-12-20T15:14:21Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.33374"
  },
  {
    "id": "2612.33372",
    "title": "FrontierAnimation: Benchmarking the Limits of Coding Agents on Complex 2D and 3D Animation Tasks",
    "authors": [
      "Qihang Peng",
      "Jiawen Qian",
      "Chunjiang Ge",
      "Yuchong Sun",
      "Chenye Yang",
      "Dian Zheng",
      "Xuhong Huang",
      "Hang Zhang",
      "Shuai Bai",
      "Que Shen",
      "Dayiheng Liu",
      "Hongsheng Li"
    ],
    "abstract": "Coding agents create editable animations via iterative code-render-inspect loops, yet sustaining coherent structural, causal, and cross-modal relations over time remains challenging. We introduce FrontierAnimation, the first comprehensive animation generation benchmark tailored to models' empirical weaknesses, unifying 115 event- and fact-grounded 2D and 3D tasks across fourteen domains, four rendering stacks, three specification-first instruction levels, and multimodal inputs. Cross-model filtering yields 1,437 binary criteria partitioning nine diagnostic categories across structural kinematics, causal interaction, and scene presentation. Our evaluation pairs prerequisite-gated rubric judging with anchored visual quality grading, grounding decisions in visual and audio evidence and inspection of code and project state. Across 1,265 deliverables from eleven frontier agents, Claude Opus 5.5 leads with an overall score of 70.1 out of 100, yet passes only 47.3% of the Physical Dynamics criteria, where even the strongest model reaches just 50.2%. Substantial gaps persist across all nine diagnostic categories, showing that these targeted weaknesses pose formidable challenges to code-driven video generation. Human evaluation confirms reliable model comparison, with rubric and overall scores exactly reproducing the human model ranking.",
    "published": "2026-12-20T15:13:28Z",
    "updated": "2026-12-20T15:13:28Z",
    "categories": [
      "cs.AI",
      "cs.GR"
    ],
    "url": "https://arxiv.org/abs/2612.33372"
  },
  {
    "id": "2612.32088",
    "title": "Lucky Runs or Real Lessons? Evidence-Gated Memory for Self-Improving Multimodal Agents",
    "authors": [
      "Munan Ning",
      "Hao Li",
      "Li Yuan"
    ],
    "abstract": "Self-improving agents usually rely on validation scores to decide which changes to keep. The same agent, however, can score very differently across repeated runs. In three runs of one ReAct agent on the same 100 questions, accuracy spans 7.7 percentage points, which makes it difficult to tell real improvements from favorable random variation. We study how this uncertainty affects learning from experience in multimodal agents. We decompose learning from experience into execution, attribution, summarization, and selection, and examine how each stage contributes to improvement. Based on this framework, we introduce evidence-gated memory (EGM), a simple method that uses labelled execution traces to diagnose failures and evaluates targeted changes repeatedly before adding them to the agent. Across two multimodal tool-use benchmarks and two backbone models, EGM improves test accuracy by 4.8 to 10.0 percentage points over the initial ReAct agent and by 5.7 to 9.4 points over ADAS-MM, a score-driven meta agent search. All 12 EGM searches improve on ReAct, compared with 4 of 12 for ADAS-MM. Ablations with DeepSeek show that failure diagnosis and repeated evaluation contribute more to these gains than the organization of the search history. Evaluating each change only once increases validation accuracy but reduces test accuracy by up to 4.2 points. These results show that the evidence behind a proposed improvement matters, and they raise the further question of how individual lessons shape an agent's decisions and its later performance.",
    "published": "2026-12-19T11:36:52Z",
    "updated": "2026-12-19T11:36:52Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.32088"
  },
  {
    "id": "2612.32087",
    "title": "MedBiasBench: Medical Question Benchmark for LLM Bias Estimation",
    "authors": [
      "Maria-Ruxandra Gontescu",
      "Alexandra-Valentina Anghel",
      "Florinel-Alin Croitoru",
      "Gabriel Preda",
      "Andreea Iuliana Ionescu",
      "Radu Tudor Ionescu",
      "Mubarak Shah"
    ],
    "abstract": "Large language models (LLMs) are rapidly integrated into clinical workflows, but biases inherited from their training data can lead to inequitable medical recommendations. Existing bias evaluations are model-specific or single-axis, and cannot automatically assess newly released LLMs. We introduce MedBiasBench, a medical benchmark for automatically estimating demographic and social bias in LLMs, comprising 261 clinical prompts written by experts across six bias categories (including gender, age, race, disability, occupation, and other). Two clinical experts labeled five responses per prompt from four LLMs as biased, unbiased or inconclusive, yielding 5,220 annotated instances. We frame bias detection as three-way classification and benchmark automated detectors under a leave-one-LLM-out protocol that measures generalization to unseen LLMs. A stacking meta-classifier performs best (macro-F1 0.74), which is enough to detect generic bias trends in unseen LLMs. Applied to GPT-5 and Gemini 2.5 Flash, the automated bias detector yields bias profiles at no additional manual annotation cost. Our benchmark and code is publicly available at https://github.com/raduionescu/MedBiasBench/.",
    "published": "2026-12-19T11:35:56Z",
    "updated": "2026-12-19T11:35:56Z",
    "categories": [
      "cs.CL",
      "cs.AI",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.32087"
  },
  {
    "id": "2612.32084",
    "title": "GeoTexGS: Geometry-Anchored Textured Gaussian Splatting for Cinematic Medical Visualization",
    "authors": [
      "Difu Tan",
      "Chengkun Li",
      "Binzhu Xie",
      "Yuqi Tong",
      "Qi Dou",
      "Shi Qiu"
    ],
    "abstract": "High-fidelity visualization of volumetric medical imaging is central to diagnosis and surgical planning, demanding renderings that preserve subtle anatomical cues and fine morphological patterns. However, existing 3D Gaussian Splatting (3DGS) methods for interactive medical visualization rely on low-capacity appearance parameterizations and struggle to preserve high-frequency details and sharp boundaries at clipping-induced cross-sections. In this paper, we propose GeoTexGS, a detail-preserving textured Gaussian splatting framework. Our approach explicitly models cross-sectional appearances and cut-boundary geometries using Tex-Primitives, i.e., 2D Gaussian disks equipped with learnable RGB and alpha-transparency maps. To refine high-frequency textures, we introduce a decoupled Geometric Anchoring strategy that transfers pretrained volumetric Gaussian geometry to planar Tex-Primitives, providing stable spatial support for texture learning. A Tex-Gaussian rasterizer samples the RGB and alpha maps in each primitive's local plane and combines the RGB residual with the spherical-harmonic base color. Plane-Aware Reconstruction with Selective Texture Adaptation further predicts clipping-conditioned geometric adjustments and updates only the textures of the most affected primitives, ensuring appearance consistency on newly exposed structures. Extensive experiments demonstrate consistent structural preservation across all five evaluated cinematic medical visualization scenes. Compared with the state-of-the-art method, it improves the PSNR from 36.63 to 38.10 dB and SSIM from 0.974 to 0.979, while reducing LPIPS from 0.063 to 0.048.",
    "published": "2026-12-19T11:07:26Z",
    "updated": "2026-12-19T11:07:26Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.32084"
  },
  {
    "id": "2612.32081",
    "title": "Conditional Residual Decomposition for Distributed Image Compression",
    "authors": [
      "Guojun Xu",
      "Yaning Xie",
      "Mingyang Zhang",
      "Tangzhi Teng",
      "Jianwen Xiang",
      "Yanchao Yang",
      "Junwei Zhou"
    ],
    "abstract": "In distributed image compression (DIC), the compressed target representation and decoder-only side information (SI) jointly determine the reconstruction. However, existing DIC methods do not explicitly characterize the residual that remains after the compressed target representation and SI have both been used. As a result, they do not distinguish the content that can be inferred from SI from the remaining residual that cannot be determined by the available conditions, motivating generative modeling. To achieve this separation, we apply a conditional-expectation projection to the residual left by the compressed target representation, isolating the component predictable from SI from an orthogonal remainder after joint decoding. This orthogonal decomposition yields a variance partition in which the explained fraction defines SI reliability, while the remaining variance determines the minimum MSE of deterministic reconstruction. Building on this decomposition, we propose a DIC method with Conditional Residual Decomposition (CRDIC), which estimates how much the utilized SI reduces the residual left by the compressed target representation and converts this reduction into a spatial estimate of the residual remaining after joint decoding. The deterministic branch uses the SI-predictable residual component to refine the conditional reconstruction, while a stochastic branch models the remaining residual with an amplitude determined by its estimated scale. An antithetic odd projection further suppresses noise-independent corrections in the stochastic branch. Experiments on KITTI Stereo, Cityscapes, and InStereo2K demonstrate superior reconstruction fidelity and perceptual quality across multiple bitrates.",
    "published": "2026-12-19T10:49:12Z",
    "updated": "2026-12-19T10:49:12Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.32081"
  },
  {
    "id": "2612.32078",
    "title": "Learning How Classes Vary for Continual Generalized Category Discovery",
    "authors": [
      "Zijing Niu",
      "Fanghui Sun",
      "Yongzheng Lu",
      "Yan Zou",
      "Junjun Wu",
      "Ying Ma"
    ],
    "abstract": "In continual generalized category discovery, even a correctly identified group of novel examples may capture little of the variation that later instances will exhibit. Can a model anticipate this variation when it first stores the class in memory? We find that variation absent from the initial examples often recurs within other classes, but differences between classes can obscure it. We propose Within-Class Geometry Transfer (WCGT), which learns shared patterns of variation within labeled base classes and adapts their contribution to the evidence available for each novel class. We show that the transferred covariance determines the relative variances along directions unobserved at discovery, enabling the model to distinguish examples equally far from a class center by how well their directions match the expected variation. Across four benchmarks, WCGT improves novel-class recognition and progressively widens its lead in overall accuracy, outperforming the strongest baseline by 4.86 percentage points on average at the final stage.",
    "published": "2026-12-19T10:45:02Z",
    "updated": "2026-12-19T10:45:02Z",
    "categories": [
      "cs.CV",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.32078"
  },
  {
    "id": "2612.32074",
    "title": "RadoGen: Clinically Rewarded Radiology Report Generation with Cross-Model Uncertainty Checking",
    "authors": [
      "Cody Chen"
    ],
    "abstract": "High study volumes and unavoidable reader error constrain chest radiograph reporting. Report generators and image classifiers are usually developed and evaluated separately, so a generated report's condition-level assertions and a detector's probabilities are seldom compared, and disagreements can go unnoticed. RadoGen surfaces these cross-model disagreements as an explicit review signal. A report generator is fine-tuned with self-critical sequence training against RadCliQ-v1, a clinical composite fitted to radiologist error counts, while a published metadata-aware detector reads the same radiograph alongside patient demographics. A per-condition cross-check gate reconciles the two outputs, passing agreement through, deferring to the detector when the report is silent, and routing contradictions as Uncertain for review. On a 72-report CheXpert Plus validation subset, fine-tuning raises RaTEScore, an entity-aware metric not used in training, by 2.00%, while BERTScore, CheXbert similarity, and RadGraph F1 decline and BLEU-2 is unchanged. On 234 validation images, cross-checking lowers the issued-call error rate from 19.1% (detector-only) and 22.8% (report-only) to 18.3% (201 wrong of 1,101 issued calls; 94.1% coverage) by routing 69 of 1,170 calls to review, withholding 22 wrong and 47 correct detector calls.",
    "published": "2026-12-19T10:26:31Z",
    "updated": "2026-12-19T10:26:31Z",
    "categories": [
      "eess.IV",
      "cs.CV",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.32074"
  },
  {
    "id": "2612.32068",
    "title": "DefectPFN: Prior-Fitted Contextual Learning for Heterogeneous Software Defect Prediction",
    "authors": [
      "Radowanul Haque",
      "Aftab Ali",
      "Sally McClean",
      "Mamun Abu-Tair",
      "Joost Noppen",
      "Adam Ziolkowski"
    ],
    "abstract": "Software defect prediction often relies on labelled target-project data, while cross-project approaches must account for differences in software metrics and defect distributions. This study investigates prior-fitted learning for cross-project defect prediction when target defect labels are unavailable. We propose DefectPFN, which learns from synthetic source-target tasks covering variations in metric schemas, defect prevalence, distribution shifts and source relationships. The framework combines semantic metric encoding, compatibility-based source selection, a learned fallback representation and cross-attention. During inference, DefectPFN uses labelled data from a selected external project and unlabelled target metrics without target-specific parameter updates. We evaluate the framework on 31 projects from AEEEM, JIRA and ReLink against Random Forest, XGBoost and TabPFN, which use labelled target data. DefectPFN achieves higher balanced accuracy than TabPFN on AEEEM (0.673 versus 0.601) and JIRA (0.706 versus 0.649), although TabPFN achieves higher average precision and ROC-AUC on both datasets. On ReLink, DefectPFN achieves the highest F1 (0.618), average precision (0.812) and ROC-AUC (0.861) among the evaluated models. Further experiments examine target-specific fine-tuning and architectural ablations, with the latter favouring single-source selection over multi-source aggregation. The results show that prior-fitted learning can support cross-project defect prediction without labelled target data, although performance varies across datasets and evaluation metrics.",
    "published": "2026-12-19T10:02:02Z",
    "updated": "2026-12-19T10:02:02Z",
    "categories": [
      "cs.SE",
      "cs.AI",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.32068"
  },
  {
    "id": "2612.32063",
    "title": "Reframing GUI Grounding as Intent-Level Object Detection",
    "authors": [
      "Sunqi Fan",
      "Lingshan Chen",
      "Shilong Liu",
      "Xin Lai",
      "Chengquan Zhang",
      "Zhiguang Liu",
      "Meng-Hao Guo",
      "Shi-Min Hu"
    ],
    "abstract": "Currently, Vision-Language Model (VLM)-based GUI agents formulate grounding as coordinate prediction, forcing the model to learn a mapping from spatial locations to discrete coordinate tokens without explicit spatial supervision. To address this limitation, we revisit GUI grounding from a spatial detection perspective and find that existing object detectors propose GUI-element-like regions but rarely rank the intended one first, i.e., they lack high-level intent understanding. We therefore propose IntentLoc, an intent-level object detection model that uses high-level semantic queries to equip a detector with intent understanding ability and introduces Crosshair Attention to progressively locate small GUI targets. Under the same backbone and training data, IntentLoc-GUI outperforms pure coordinate prediction baselines by 10.6 points, averaged with equal weight over four GUI grounding benchmarks and two model sizes. We further introduce Atypical-GUI-Bench, a manually curated benchmark for evaluating the robustness and generalization of GUI grounding models under atypical in-the-wild visual observations. Additionally, when integrated into an agentic framework with a VLM planner, our approach improves success on end-to-end GUI tasks. Code, all data (training data and benchmark), and models are available at https://intentloc.vercel.app/.",
    "published": "2026-12-19T09:20:25Z",
    "updated": "2026-12-19T09:20:25Z",
    "categories": [
      "cs.CV",
      "cs.AI",
      "cs.CL"
    ],
    "url": "https://arxiv.org/abs/2612.32063"
  },
  {
    "id": "2612.32062",
    "title": "Multi-Teacher On-Policy Distillation via Gated Meta-Learning",
    "authors": [
      "Xingyuan Hua",
      "Sheng Yue",
      "Ju Ren"
    ],
    "abstract": "Multi-teacher on-policy distillation (MOPD) consolidates multiple domain-specialized teachers into a single deployable student through dense on-policy supervision. Yet, we find that current methods easily suffer from a teacher-strengthening paradox---stronger teachers can yield a worse merged student---due to increasingly specialized reasoning patterns and the resulting loss of student-teacher overlap across domains. In this paper, we introduce GMOPD, a gated meta-learning framework for MOPD that optimizes teacher integration based on post-adaptation performance. We formulate each base-referenced OPD task as a KL-regularized RL problem and optimize a meta-objective that learns a shared initialization capable of rapidly adapting to each teacher. We further train an adaptive rank gate that selectively activates teacher-relevant LoRA ranks while protecting capabilities required by the remaining teachers. Together, these components preserve student-teacher overlap and mitigate cross-teacher forgetting. We evaluate GMOPD on six challenging benchmarks spanning mathematical reasoning, coding, scientific reasoning, instruction following, tool use, and general reasoning. Across multiple model scales, GMOPD consistently outperforms existing merging and distillation methods, scales to 20 heterogeneous teachers, and composes complementary capabilities beyond those of individual teachers.",
    "published": "2026-12-19T09:05:03Z",
    "updated": "2026-12-19T09:05:03Z",
    "categories": [
      "cs.LG",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.32062"
  },
  {
    "id": "2612.32060",
    "title": "Constrained Policy Optimization with Boundary Approach Rate Control",
    "authors": [
      "Wenyuan Wang",
      "Yuanhua Ni"
    ],
    "abstract": "Balancing performance improvement and safety preservation is a fundamental challenge in constrained reinforcement learning. Many existing methods regulate this trade-off indirectly through penalties, dual variables, or adjustments to policy gradients. We approach this challenge by first determining how safe the next policy should be and then maximizing reward subject to this safety target. Our key observation is that a fixed cost limit may allow a safe policy to exhaust its remaining safety margin in a single update, while requiring an unsafe policy to achieve a cost reduction beyond what a local update can attain. Motivated by this observation, we propose Constrained Policy Optimization with Boundary Approach Rate Control (BAR-CPO), which dynamically adjusts the cost threshold according to the current policy's safety margin. BAR-CPO conservatively preserves safety margin against approximation errors when the policy is safe and encourages rapid, feasible recovery while retaining room for reward optimization when the policy is unsafe. We derive a lower bound on the updated policy's safety margin and characterize the feasibility of recovery targets within a trust region. Experiments on continuous-control benchmarks demonstrate that BAR-CPO achieves competitive rewards while reducing cumulative constraint violation across different cost limits. Ablation studies further show that preserving more safety margin and requiring faster recovery improve training safety as expected. Compared with gradually increasing the cost threshold according to training progress, adapting it to the current policy generally leads to faster reward improvement during early training.",
    "published": "2026-12-19T08:54:59Z",
    "updated": "2026-12-19T08:54:59Z",
    "categories": [
      "cs.LG",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.32060"
  },
  {
    "id": "2612.32055",
    "title": "FoRSE: Foreground-Guided Residual Spatiotemporal Enhancement for Mitigating Temporal Hallucinations in Video-LLMs",
    "authors": [
      "Nguyen Duc Minh",
      "Vu Tran Xuan",
      "Duc Thang Nguyen",
      "Vu Minh Hieu Phan",
      "Huynh Thi Thanh Binh",
      "Flora D. Salim",
      "Anh-Dung Dinh"
    ],
    "abstract": "Video Large Language Models (Video-LLMs) reliably recognize objects and scenes. Yet they often suffer from temporal hallucinations: they assert temporal information, such as the order or direction of events, that is not sup- ported by the video. Existing training-free approaches ei- ther amplify per-frame salient evidence or contrast predic- tions with those from temporally corrupted videos. They implicitly assume that directing the model to the right re- gions recovers the correct temporal decision. However, at- tending to the right regions in a single frame does not au- tomatically transfer to temporal understanding. Our diag- nostics show that the final decoding stage has limited abil- ity to retain inter-frame temporal evidence. Analyzing this failure further, we find that the representations at this stage lack most of the temporal evidence. The model also does not read out what little evidence is present when produc- ing the answer. We therefore propose FoRSE, a training- free scheme that strengthens the foreground evidence and its temporal change in the visual tokens before they reach the language model. This makes the temporal evidence easier for the model to use when decoding the answer. Without updating any model parameters, FoRSE reinforces persistent foreground regions and injects foreground-gated inter-frame feature residuals into the visual representations. Across three backbones (LLaVA-OneVision, Qwen2.5-VL, and LLaVA-Video), FoRSE improves average accuracy over the unmodified models in all six backbone-benchmark com- binations on VideoHallucer and EventHallusion, with gains of up to 4.38 and 4.59 percentage points, respectively.",
    "published": "2026-12-19T08:41:25Z",
    "updated": "2026-12-19T08:41:25Z",
    "categories": [
      "cs.AI",
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.32055"
  },
  {
    "id": "2612.32054",
    "title": "SwiftCam: Retaking Dynamic Videos from One Moving View to Another",
    "authors": [
      "Bin Han",
      "Hanmo Zhang",
      "Yeying Jin",
      "Songhua Liu"
    ],
    "abstract": "Camera-controlled video retaking synthesizes a synchronized view of a source video along a prescribed camera trajectory. Preserving the same evolving event becomes challenging when rapid subject motion coincides with independently moving source and target cameras. We present SwiftCam, a framework for synchronized retaking in such highly dynamic scenes. SwiftCam expresses each target camera relative to its synchronized source camera, separating instantaneous viewpoint changes from accumulated source-camera motion. Trainable frame-wise attention layers exchange information between synchronized views, while a frozen video diffusion backbone handles temporal modeling. We further introduce Patch-wise Projective Positional Encoding (P$^2$-RoPE), which incorporates patch-local projective geometry into attention matching and value aggregation. To support training and evaluation, we construct GTA-SyncMotion, a synchronized and calibrated multi-camera dataset covering pedestrian motion and high-speed driving with diverse moving viewpoints. Experiments on GTA-SyncMotion demonstrate improved visual quality and camera accuracy while preserving cross-view synchronization, with competitive performance on real-world videos.",
    "published": "2026-12-19T08:39:58Z",
    "updated": "2026-12-19T08:39:58Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.32054"
  },
  {
    "id": "2612.30496",
    "title": "The NewsLabs Leaderboard: Evaluating Language Models on the Work of Journalists",
    "authors": [
      "Bruno Nad",
      "Paulo Sankovic",
      "Ivan Muzic"
    ],
    "abstract": "A newsroom that puts a language model behind a writing tool needs to know how often that model's stories can be published without correction, how long an editor waits for them and what they cost. General benchmarks answer none of these questions, and audits of consumer assistants show that a problem exists without saying which model to use. We describe the method behind the NewsLabs Leaderboard, which measures models on the work itself. The test instances are requests that editors made in the NewsLabs product, captured as the product sent them and replayed unchanged to every model. Each request carries its own definition of a correct answer (its sources, the structure and length of the story and the newsroom's house style), which we turn into checks in six areas: facts, quotes, links, structure, length and style. Checking has three stages. A program decides everything that can be counted or parsed; a model-based judge answers narrow questions about short passages, citing the source sentences that support each claim; and a person confirms or dismisses every flagged error. A story counts as correct only when no confirmed error remains, and every result is reported with the time to the first words, the time to the full story and the cost at list prices. Transcription is tested separately on parliamentary debate against hand-corrected references, with the word error rate reported overall and per speaker. A snapshot of December 2026, with ten model setups from six makers, illustrates what a release reports and how far its numbers can be trusted at the present sample size. Such results change with every model release; the method is what this paper is about, and we give its definitions, statistical treatment and limits in full.",
    "published": "2026-12-18T10:50:52Z",
    "updated": "2026-12-18T10:50:52Z",
    "categories": [
      "cs.CL",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.30496"
  },
  {
    "id": "2612.30490",
    "title": "Testing the Platonic Representation Hypothesis with Life-Event Models",
    "authors": [
      "Louis Boucherie",
      "Sune Lehmann"
    ],
    "abstract": "Do models trained on life histories and language learn similar relationships between events? We test the Platonic Representation Hypothesis by comparing (a) models trained on life-event histories, from nationwide Danish registries and from US hospital records, with (b) independently trained language models given descriptions of the same events. Across life models of increasing size, we measure local alignment, whether the two representation spaces agree on which events are neighbours, and global alignment, whether they agree on the similarities between all pairs of events. Following the Aristotelian critique, we calibrate these comparisons for chance agreement and layer selection. Local alignment increases at every life-model size step for every language model in the original comparison. Local alignment also increases with language-model scale and performance, which are nearly collinear, in this cohort and in a broader comparison of language models. These local-alignment findings persist after controls for shared wording and coding categories. Global alignment also exceeds chance for every pairing, but it stops increasing with life-model size beyond a few million parameters. The results support partial, local agreement between life-event and language representations, consistent with the local form of the Platonic Representation Hypothesis, in a modality that shares no training data with language.",
    "published": "2026-12-18T10:49:02Z",
    "updated": "2026-12-18T10:49:02Z",
    "categories": [
      "physics.soc-ph",
      "cs.AI",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.30490"
  },
  {
    "id": "2612.30481",
    "title": "AlphaResearch: A Self-Evolving Agentic Approach for Alpha Mining and Optimization",
    "authors": [
      "Zhehao Yin",
      "Yifei Li",
      "Wencheng Wu",
      "Yishuo Zhang",
      "Jie Yan"
    ],
    "abstract": "Automated alpha mining aims to extract predictive signals from noisy, nonstationary financial data. However, existing frameworks primarily focus on guiding factor search directions while struggling to systematically refine accumulated factor libraries or evolve the mining methodology itself. To address this limitation, we propose AlphaResearch, a self-evolving agentic apapproach that integrates automated factor discovery with feedback-guided factor refinement. The first stage constructs a parent-factor library through hypothesis generation, factor evaluation, trajectory evolution, and knowledge accumulation. The second stage employs Pairwise Factor Feedback Refinement (PFFR), which shifts the focus from factor-level selection toward modification-level feedback. By generating localized modifications of existing factors and evaluating the resulting child factors relative to their parents under a unified protocol, PFFR associates specific modifications with changes in predictive performance. Successful modification patterns and failure experiences are progressively distilled into reusable natural language refinement skills that guide subsequent factor optimization. A validation-based selection mechanism identifies the skill used for final refinement without updating the underlying language model parameters. We evaluate AlphaResearch against 16 baselines on the CSI300, CSI500, and CSI800 stock universes within the Chinese A-share market, considering both predictive quality and downstream strategy performance, where AlphaResearch achieves the best overall performance with annualized returns of 4.87%, 10.96%, and 10.21%, respectively. Ablation studies further confirm that PFFR-driven by pairwise evaluation and experience accumulation -- consistently delivers substantial improvements across all three stock universes.",
    "published": "2026-12-18T10:40:28Z",
    "updated": "2026-12-18T10:40:28Z",
    "categories": [
      "cs.AI",
      "cs.CE"
    ],
    "url": "https://arxiv.org/abs/2612.30481"
  },
  {
    "id": "2612.30480",
    "title": "GraftGS: Grafting Gaussians by Shape Inheritance and Color Harmonization for 3D Scene Inpainting",
    "authors": [
      "Ming Yang",
      "Yaoxing Wang",
      "Shuohui Shi",
      "Jiaxu Tian",
      "Chaowei Wang",
      "Jingjun Sun",
      "Shan Gao"
    ],
    "abstract": "3D scene inpainting aims to integrate completed backgrounds with the surrounding geometry and appearance. Yet underconstrained Gaussians can produce floating artifacts, while localized dark patches disrupt appearance continuity. Direct color smoothing also risks suppressing texture contrast. We propose GraftGS, based on the insight that Gaussians on the same local surface share their shape but not their color. Shape Inheritance transfers shape priors from compatible retained Gaussians for constrained Geometric Adaptation, while Color Harmonization coordinates additive color increments over a surface graph with geometry held fixed. Photometric and reference-detail supervision guide brightness correction and texture fitting. Regularizing increments avoids directly smoothing existing texture colors. The optimized Gaussians support native novel-view rendering without image post-processing. Experiments on Inpaint360 and 360-USID demonstrate the effectiveness of GraftGS in producing geometrically coherent completions with harmonized colors.",
    "published": "2026-12-18T10:40:14Z",
    "updated": "2026-12-18T10:40:14Z",
    "categories": [
      "cs.CV",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.30480"
  },
  {
    "id": "2612.30473",
    "title": "Palette Augmentation: When Texture Matters for Domain Generalization in Medical Image Segmentation",
    "authors": [
      "Paul Hoareau",
      "Hendrik Möller",
      "Nathan Molinier",
      "Julien Cohen-Adad"
    ],
    "abstract": "Convolutional networks trained on one image domain often fail on another. A standard answer is domain randomization, which trains networks on images whose appearance is randomized. In medical images, the leading method for domain generalization, SynthSeg, fills each region of a label map with random noise, discarding texture altogether. Yet texture is sometimes what defines the target. Medical targets come in two kinds: some, such as organs, are bounded by an anatomical interface; others, such as lesions and tumors, are defined by their appearance. We introduce Palette Augmentation, which changes the contrast of a training image by remapping the real intensities of each region around a random new mean, preserving the texture information. Our benchmark has ten tasks, four with appearance-defined targets and six with interface-bounded ones, covering 18 imaging domains across MRI and CT. To isolate texture, we compare Palette with an otherwise identical flat-fill variant, which fills each region with the new mean intensity alone. Texture helps where it defines the target: compared with the flat-fill variant, Palette raises out-of-domain Dice by 1.3 to 8.7 points on all four appearance-defined tasks, and changes it by at most 0.7 on the interface-bounded ones (p=0.008 for the difference between the two groups). Added to its strongest competitor, the augmentation pipeline AugLab, Palette significantly improves it on eight of ten tasks, and the combination significantly outperforms every competitor on six. Keeping texture improves domain generalization on appearance-defined targets and costs little on interface-bounded ones.",
    "published": "2026-12-18T10:34:35Z",
    "updated": "2026-12-18T10:34:35Z",
    "categories": [
      "cs.CV",
      "eess.IV"
    ],
    "url": "https://arxiv.org/abs/2612.30473"
  },
  {
    "id": "2612.30465",
    "title": "Learning Spatial-Pyramid Visual Representations for Autoregressive Image Generation",
    "authors": [
      "Jinhua Zhang",
      "Leheng Zhang",
      "Wei Long",
      "Zihong Zhang",
      "Xinchun Ji",
      "Xun Jiang",
      "Shuhang Gu"
    ],
    "abstract": "Autoregressive image generation relies on two coupled components: visual token representation and token distribution modeling. Many existing tokenizers preserve spatial correspondence through single-scale grids or aggregate global information with flat sequences, leaving the organization of tokens across spatial granularities largely unexplored. Although end-to-end training aligns representation learning with generation objectives, it does not by itself determine how hierarchical visual information should be organized for conditional prediction. We introduce a spatial-pyramid 1D visual representation that organizes global tokens and regional tokens at multiple spatial granularities within a single 1D sequence. The corresponding context model generates global tokens causally and predicts each regional level in parallel, conditioned on all coarser groups, yielding a global-to-local factorization. This factorization retains all latent tokens while reducing sequential decoding depth compared with token-wise prediction. We jointly optimize the tokenizer and context model so that the learned representation adapts to the proposed factorization. With distribution-alignment post-training and classifier-free guidance, our large model achieves a gFID of 1.21 on ImageNet at $256\\times256$ resolution using 19 sequential decoding steps.",
    "published": "2026-12-18T10:28:49Z",
    "updated": "2026-12-18T10:28:49Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.30465"
  },
  {
    "id": "2612.30461",
    "title": "CNS-Adapter: Exploring Cross-View Normal Support in Industrial Anomaly Detection",
    "authors": [
      "Zhenyu Fan",
      "Yunkang Cao",
      "Xiaokai Bai",
      "Guifang Duan",
      "Zhenyu Liu",
      "Hui-liang Shen",
      "Jianrong Tan"
    ],
    "abstract": "Industrial anomaly detection (IAD) across viewpoints is restricted by view-induced variance and limited training data. Existing paradigms directly derive and integrate intrinsic normality from multi-view samples, but they rely on specific view configurations or extensive training data. Although reference-based AD methods provide an effective way in data scarcity settings, the variance between query and references from different views constrains their applicability. To address these, we propose a new solution for multi-view normality modeling termed Cross-view Normal Support (CNS), focusing on the reliable cross-view associations between references and the query. Building on CNS, we propose CNS-Adapter, a plug-in method that enhances the reconstruction backbone for cross-view anomaly detection with limited training data. Specifically, we introduce the coupled correspondence and identity anchors to establish and fully exploit CNS as the reconstruction guidance. The proposed dual-source anomaly scoring additionally extends CNS to final discrepancy comparison. All these CNS-based components complementarily contribute to the new state-of-the-art performance on four benchmarks and six backbones, demonstrating the effectiveness and versatility of our CNS-Adapter. Code will be available soon.",
    "published": "2026-12-18T10:26:57Z",
    "updated": "2026-12-18T10:26:57Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.30461"
  },
  {
    "id": "2612.30455",
    "title": "Beyond Codebook Uniformity: Triplet-Level Metrics and Triplet-Driven Semantic IDs for Generative Retrieval",
    "authors": [
      "Xiang Tan",
      "Dongliang Liao",
      "Junwu Du",
      "Haijun Wu",
      "Run He",
      "Shuquan Man",
      "Ziqian Zeng",
      "Huiping Zhuang"
    ],
    "abstract": "Generative retrieval replaces item IDs with Semantic IDs(SIDs) decoded autoregressively by a sequence model. Playing the role of tokenizer, the codebook largely determines the quality of generative retrieval. Existing codebook metrics, however, only characterize the global uniformity of code usage and do not reveal whether an individual SID correctly represents its item or separates it from others. To address this problem, we propose two metrics and a matching training objective. Firstly we build a query-centered triplet dataset (q, a, p, n) from large-scale user behavior. On top of this dataset we define Overlap, a prefix-based distance between two SIDs, and Pairwise Overlap Ranking (POR), the fraction of triplets where a codebook places the positive closer to the anchor than the hard negative. Both metrics correlate strongly with downstream Hit Rate in GR. We then introduce the Differentiable Soft Overlap Loss (DSOL) to incorporate these two metrics into training and optimize the codebook directly. On a public e-commerce benchmark (ESCI-us) and a large-scale industrial video search dataset, DSOL improves HR and POR over standard SID baselines.",
    "published": "2026-12-18T10:24:02Z",
    "updated": "2026-12-18T10:24:02Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.30455"
  },
  {
    "id": "2612.30454",
    "title": "Look Closer, Segment Better: Query-Guided Visual Token Unfolding",
    "authors": [
      "Wenbin Liao",
      "Heyu Sun",
      "Xinyuan Liu",
      "Hao Zhu",
      "Feng Dai"
    ],
    "abstract": "Multimodal large language models (MLLMs) demonstrate strong vision-language understanding capabilities, yet precise pixel-level segmentation remains challenging. Existing methods primarily focus on mask representation and generation, while the visual tokens fed into the large language model are typically spatially compressed, weakening local details and limiting segmentation accuracy for complex objects. To address this issue, we propose query-guided Visual Token Unfolding (VTU), which enables fine-grained visual tokens to directly perform in vision-language interaction before mask prediction. VTU first processes coarse-grained visual tokens to achieve a global understanding of the image and the text query, and employs a lightweight router to select tokens for unfolding. The corresponding tokens are inserted before the segmentation token, allowing the segmentation representation to integrate global context and local details. We further introduce router supervision targeting mixed-region and a simple-sample skipping strategy to incorporate informative tokens while reducing unnecessary unfolding. Extensive experiments demonstrate that VTU achieves state-of-the-art performance across multiple segmentation tasks and different model scales with only a small number of additional visual tokens, while remaining competitive on general visual understanding tasks.",
    "published": "2026-12-18T10:23:50Z",
    "updated": "2026-12-18T10:23:50Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.30454"
  },
  {
    "id": "2612.30448",
    "title": "PITA: Unified Multimodal Flow Modeling in Raw Pixel Space",
    "authors": [
      "Yi Zhang",
      "Run Luo",
      "Xiaohao Liu",
      "Jiaheng Wei",
      "Lu Wang",
      "Xiaobo Xia"
    ],
    "abstract": "Unified continuous multimodal flows model images and text inside a single flow-matching Transformer, yet existing methods still operate in frozen latent spaces through external visual codecs. This design imposes a single-encoder trade-off between spatial structure and semantics, adds deployment overhead, and relies on lossy fixed-resolution representations. In this work, we propose PITA, a unified continuous multimodal flow operating directly on raw pixels without external visual encoders or decoders at inference. During training, PITA internalizes complementary geometric and semantic priors into a middle Transformer layer through bidirectional dual-teacher alignment, paired with stabilized single-pass pixel-text flow modeling and confidence-gated parallel text decoding. Controlled comparisons show that training-time dual-teacher supervision breaks the single-encoder trade-off of frozen codecs with less than half the deployed parameters, improves steadily with model scale, and also boosts the weaker modality of frozen-codec backbones. Trained from scratch without pretrained language models, PITA matches or surpasses strong generation-only, LLM-initialized, and latent-flow baselines on text-to-image generation at half the sampling evaluations, while leading non-LLM unified models across most visual understanding benchmarks. Combining zero visual-codec overhead with single-pass guided generation and few-step parallel decoding, it runs 1.6$\\times$ faster on generation and 6.5$\\times$ faster on visual question answering than JUICE-2B on a single GPU with far fewer deployed parameters. Operating directly in pixel space further enables local image editing with bit-exact preservation outside edited patches, order-free coupled spatial planning, and zero-shot resolution and aspect-ratio extrapolation.",
    "published": "2026-12-18T10:17:11Z",
    "updated": "2026-12-18T10:17:11Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.30448"
  },
  {
    "id": "2612.30445",
    "title": "RIGI-1: Hill-Climbing Medicine",
    "authors": [
      "Saikiran Akkapaka",
      "Elias Baumann",
      "Bogdan Danciu",
      "Imant Daunhawer",
      "Joost van Doorn",
      "Alice Driessen",
      "Nils Eckstein",
      "Jonas Erb",
      "Tomas Feith",
      "Max Feucht",
      "Zsombor Fülöp",
      "Ioannis Gatopoulos",
      "Polytimianna Gkotsi",
      "Vansh Gupta",
      "Nicolas Känzig",
      "Pei Li",
      "Emil Malmsten",
      "Eric Marcus",
      "Josef Nagelschmidt",
      "Louis Niederlöhner",
      "Leon Peric",
      "Moritz Platscher",
      "John Rahmon",
      "Daan Schouten",
      "Gijs Smit",
      "Marie Stettler",
      "Martynas Subonis",
      "Fei Tang",
      "Kiril Vasilev",
      "Steffen Wolf"
    ],
    "abstract": "We present RIGI-1, a 122B-parameter assistant for healthcare professionals that rivals frontier models. Across nine medical benchmarks, seven of them public, RIGI-1 scores 72.9 on average, up from 64.4 for its base model, Qwen3.5-122B, and within 1.4 points of GPT-6.1 Sol, the highest-scoring model in our evaluation. RIGI-1 has the highest mean score among the open-weight medical models we evaluate, including one several times its size. On MEDEC, NOHARM, AgentClinic and SCT-Public, it scores highest of all models evaluated. Its estimated serving cost per token is about one-fifteenth of the API price for GPT-6.1 Sol. To obtain a reliable training signal for the complex, open-ended work of healthcare professionals, we develop a pipeline that turns simulated patient records, clinical guidelines and existing datasets into automatically scored tasks. Together with healthcare professionals, we design 53 task families with more than 500,000 distinct tasks. They range from calculating a risk score and drafting a clinical note to flagging an unsafe dose unprompted and reasoning over the full record of a patient. We train RIGI-1 on these tasks over eight rounds of agentic reinforcement learning, interleaved with policy distillation.",
    "published": "2026-12-18T10:14:57Z",
    "updated": "2026-12-18T10:14:57Z",
    "categories": [
      "cs.CL",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.30445"
  },
  {
    "id": "2612.30442",
    "title": "LOBRE: Transferable Limit Order Book Representations for Low-Data Regimes",
    "authors": [
      "Eljas Linna",
      "Kestutis Baltakys",
      "Juho Kanniainen"
    ],
    "abstract": "Limit order book (LOB) forecasting models are often trained end to end for a single task, requiring substantial labeled data. We introduce LOBRE, a transformer encoder for irregular Nasdaq Level-3 message streams that represents each message as one token, and Aggregate Activity Forecasting (AAF), a label-free pretraining objective. AAF trains the pooled sequence representation used for frozen downstream adaptation to predict subsequent order-flow aggregates. We evaluate four short-horizon forecasting tasks with one and fifteen days of labels on six pretraining and six held-out assets. Our primary checkpoint combines AAF with BERT-style masked message modeling (MMM). With the encoder frozen and only a small task-specific head trained, LOBRE improves on the same transformer trained from scratch by a mean of 0.049 Macro-F1 across the twelve assets, with gains on every asset and the largest gain with one day of labels. It also matches gradient-boosted trees and logistic regression trained on 28 hand-crafted microstructure features, a level that no tuned end-to-end deep model in our study reaches. The advantage over training from scratch extends to six additional assets from other sectors, tested six months later (+0.049 Macro-F1). The choice of pretraining objective is crucial: MMM alone leaves the pooled representation untrained, yielding a frozen encoder no better than training from scratch and below the feature models even after its readout is trained on target labels. Adding AAF with the same pretraining data and schedule raises mean Macro-F1 by 0.055, with gains on all six pretraining assets. Retraining both encoders' readouts preserves 0.039 of that gain, indicating that AAF changes the representation itself. An encoder pretrained with AAF alone performs at least as well and, when frozen, exceeds both feature models on all six pretraining assets.",
    "published": "2026-12-18T10:11:29Z",
    "updated": "2026-12-18T10:11:29Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.30442"
  },
  {
    "id": "2612.28626",
    "title": "Policy-Guided Latent Subgoal Learning for Hierarchical Offline Multi-Agent Goal-Conditioned Reinforcement Learning",
    "authors": [
      "Shiyi Yang",
      "Rongpeng Li",
      "Niannian Wu",
      "Kechen Meng",
      "Zhifeng Zhao"
    ],
    "abstract": "Hierarchical goal-conditioned reinforcement learning (GCRL) methods such as HIQL address long horizons through high-level subgoal selection and low-level action execution. Nevertheless, HIQL-CTDE, a hierarchical extension to offline cooperative multi-agent learning under centralized training with decentralized execution (CTDE), encounters a representation supervision gap: centralized value learning does not supervise the separate local subgoal encoders, whose outputs are detached during hierarchical policy optimization. We propose Policy-Guided Latent Subgoal Learning (PGLS) to connect these components. PGLS combines centralized goal-conditioned advantage-weighted regression with bottom-up low-level policy guidance. During training, a reference policy learned from uncompressed local observation pairs guides the latent-subgoal-conditioned policy to retain action-relevant behavior; execution remains fully decentralized. Experiments across all 45 configurations of the AntMaze and AntSoccer suites in MangoBench show that PGLS substantially improves upon HIQL-CTDE and compares favorably with representative offline multi-agent GCRL baselines.",
    "published": "2026-12-17T13:15:11Z",
    "updated": "2026-12-17T13:15:11Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.28626"
  },
  {
    "id": "2612.28624",
    "title": "DyNeCo: Dynamics-Guided Predictive Compression of Neural Population Activity",
    "authors": [
      "Yik San Cheng",
      "Runkai Zhao",
      "Weidong Cai"
    ],
    "abstract": "Large-scale calcium imaging reveals the evolving activity of distributed neural populations, yet the resulting high-dimensional recordings are costly to store and model. Under severe compression, the challenge is not simply to preserve prominent or predictable fluorescence patterns, but to retain the information needed to characterize how neural populations evolve. Neural dynamics reflect both field-specific activity and coordinated interactions across distributed populations, where dominant local patterns are not necessarily the most informative for predicting population evolution. We therefore posit that learning how neural states evolve across populations can guide what information survives compression. To this end, we propose a two-stage framework for dynamics-guided predictive neural compression. First, we integrate binary spherical quantization (BSQ) into joint-embedding predictive learning to obtain compact discrete neural representations. We then introduce a structured neural dynamics model that captures field-local spatiotemporal evolution, exchanges predictive summaries across imaging fields, and incorporates visual and behavioral conditions. Crucially, rather than treating the compressed representations as fixed, we jointly fine-tune the encoder through future-state prediction, allowing neural dynamics to guide information preservation within a limited bit budget. Experiments on the MICrONS functional imaging dataset of mouse visual cortex show average relative improvements of 1.41%, 1.15%, and 3.62% in pupil decoding, visual stimulus classification, and neural population activity decoding, respectively, compared with predictive compression without dynamics guidance at matched compression ratios of 32 to 256 times. These results suggest that modeling neural state evolution can improve the information preserved by compact neural representations.",
    "published": "2026-12-17T13:13:55Z",
    "updated": "2026-12-17T13:13:55Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.28624"
  },
  {
    "id": "2612.28622",
    "title": "MolToken: Scaling a Molecular Foundation Model with Unified Graph Tokenization across Chemical and Biological Space",
    "authors": [
      "Shanyuan Cui",
      "Zeyuan Guo",
      "Enmao Diao",
      "Xinhao Song",
      "Chunchen Wang",
      "Li Sun",
      "Philip S. Yu",
      "Chuan Shi"
    ],
    "abstract": "A central goal of molecular foundation modeling is to jointly model chemical and biological space. However, existing molecular foundation models often retain class-specific representations and encoding schemes even in joint modeling, while scaling behavior under a unified chemical representation remains underexplored. We introduce MolToken, a molecular foundation model with unified graph tokenization across chemical and biological space. MolToken maps small molecules, peptides, proteins, DNA, and RNA into a unified atom-level graph space. Strictly reversible Frequency Dual Depth First Search (FDDFS) serialization and Byte Pair Encoding (BPE) yield a unified vocabulary for joint pre-training with a single autoregressive Transformer. BPE reduces the total length of FDDFS sequences by a factor of approximately 71.8, making atom-level modeling more tractable. We systematically compare joint and single-domain pre-training across model sizes and data scales. Within the evaluated range, compute-optimal model and data scales follow power laws, while optimal loss decreases approximately linearly with log compute. Out-of-sample experiments support loss prediction at substantially larger compute. Cross-domain comparisons reveal domain-dependent benefits and trade-offs of joint training and suggest that single-domain scaling cannot substitute for cross-domain data coverage. Downstream fine-tuning further demonstrates the adaptability of the unified pretrained backbone to molecular generation and design.",
    "published": "2026-12-17T13:13:26Z",
    "updated": "2026-12-17T13:13:26Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.28622"
  },
  {
    "id": "2612.28616",
    "title": "OERG: Odd-Even Response Geometry for Efficient Test-Time Adversarial Defense of VLMs",
    "authors": [
      "Hongru Huang",
      "Chi-Man Pun",
      "Jielun Huang",
      "Guoheng Huang"
    ],
    "abstract": "Vision-language models (VLMs) exhibit strong zero-shot generalization but remain vulnerable to adversarial perturbations. Recent test-time defenses exploit feature variations from randomly augmented views to guide adversarial restoration, yet the underlying mechanisms of variations remain poorly understood. Consequently, they often rely on numerous views to improve adversarial robustness, resulting in substantial inference overhead. Motivated by this concern, we investigate whether local responses of the visual encoder can guide adversarial sample restoration without extensive view augmentation. In this work, we probe a frozen visual encoder using paired symmetric random perturbations applied to input images, and decompose the feature responses into odd and even components. We find that, compared with clean samples, adversarial samples exhibit a larger reduction in even-response energy than in odd-response energy, showing a distinctive imbalance in local feature geometry. Motivated by this observation, we propose Odd-Even Response Geometry (OERG), which consists of three modules: Odd-Even Response Balance Detection (OEBD), Even-Response-Guided Restoration (EGR), and Semantic Score Trajectory Readout (SSTR). Specifically, OEBD computes an odd-even balance score to identify suspicious inputs. EGR uses even-response energy to guide single-step restoration. SSTR further extrapolates restoration-induced class-score displacements to refine predictions. OERG uses local odd-even responses to jointly guide adversarial detection and restoration without multi-view augmentation. Extensive experiments across eight datasets and three CLIP backbones demonstrate that OERG achieves strong adversarial robustness with lower inference latency.",
    "published": "2026-12-17T13:11:11Z",
    "updated": "2026-12-17T13:11:11Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.28616"
  },
  {
    "id": "2612.28614",
    "title": "Substrate Before Synthesis: Facts, Abstractions, Perspectives, and Goals as a Provenance-Typed Memory for Agent Continuity",
    "authors": [
      "Heinrich von Helmolt"
    ],
    "abstract": "What should an agent keep when its context resets? We propose substrate before synthesis, a design principle that preserves observations verbatim and links each conclusion to its evidence. Proxiima implements this principle in a typed memory model (FAP+G) that distinguishes recorded Facts, derived Abstractions, attributed Perspectives, and Goals. We test how well agents retrieve Facts, whether Abstractions help locate them, and what agents still disclose after related records are removed. Across 15 pre-specified question-answering runs on LongMemEval-S and LoCoMo, changing the judge alone shifted accuracy by 2.0-8.4 percentage points. On LoCoMo, our primary judge (Codex) scored Haiku 5.5 at 83.57% with 20 retrieved turns and 75.06% with the full captioned transcript. Retrieval reduced the mean prompt length from 40,620 to 2,274 tokens. The two pipelines used different prompts, and lexical overlap metrics favored the full transcript. Switching to Sonnet 5.5 over the same stored Facts improved accuracy on both benchmarks without re-ingestion. At a limit of 26 retrieved items, using session summaries only to locate source turns yielded no reliable advantage over searching the Facts directly. On BEMULA lite, Proxiima retracted all 165 listed descendants of the targeted Facts. Among 69 eligible responses, the Haiku judge flagged 28 disclosures of forgotten information and the Sonnet judge flagged 23. These results support verbatim retrieval as a baseline for evaluating synthesis. Whether preserving Perspectives and Goals improves decisions across context resets remains an open question.",
    "published": "2026-12-17T13:10:33Z",
    "updated": "2026-12-17T13:10:33Z",
    "categories": [
      "cs.AI",
      "cs.CL"
    ],
    "url": "https://arxiv.org/abs/2612.28614"
  },
  {
    "id": "2612.28610",
    "title": "Budget-Aware State Criticality via Optimal Interventions under Decaying Agency",
    "authors": [
      "Niklas Dieckow",
      "Pierre-Alexandre Murena"
    ],
    "abstract": "In reinforcement learning, critical states are situations where the chosen action has a disproportionately large impact on the final outcome. Identifying such critical states is a fundamental challenge, with applications in explainability, credit assignment, and human oversight of autonomous agents. We present CODA (Criticality via Optimal Interventions under Decaying Agency), a framework in which an agent can intervene by overriding the action of a fallback policy, but each intervention can make future ones less likely to take effect. Critical states are those where the agent still chooses to intervene, making criticality explicitly relative to the fallback policy. We show that the resulting problem decomposes into a cascade of coupled optimal stopping problems, and build on this structure to develop algorithms for both tabular and continuous environments. We prove that critical states exist if and only if the fallback policy is suboptimal, and that, unlike in penalty-based approaches, they are invariant to the scale of the reward. Empirically, CODA identifies intuitive critical states in grid worlds and continuous control, and, when used to allocate a limited intervention budget, matches or exceeds the returns achieved with State Importance and Lazy-MDPs.",
    "published": "2026-12-17T13:08:37Z",
    "updated": "2026-12-17T13:08:37Z",
    "categories": [
      "cs.AI",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.28610"
  },
  {
    "id": "2612.28607",
    "title": "Objectness-Guided Adaptive Patch Tokenization for Efficient 3D Object Detection and Tracking",
    "authors": [
      "Theo Zimmermann",
      "Markus Käppeler",
      "Abhinav Valada"
    ],
    "abstract": "Fast and accurate 3D object detection and tracking are essential for autonomous driving. Recent camera-based methods benefit from large pretrained vision transformers (ViTs) and high-resolution inputs, but their computational cost introduces substantial inference latency. We propose FocusFormer3D, which improves the accuracy-latency trade-off through objectness-guided adaptive tokenization. A learned objectness heatmap guides an adaptive quadtree patching scheme, allocating fine patches to object regions and coarse patches to context and background. This allocation preserves fine spatial detail around objects while reducing the number of tokens processed by the ViT. Extensive evaluations on nuScenes and Argoverse 2 show that FocusFormer3D benefits from high-resolution inputs while maintaining low inference latency, achieving competitive performance at a fraction of the computational cost of a standard ViT. Compared to state-of-the-art token compression methods, FocusFormer3D shifts the Pareto front towards faster and more accurate models. We make the code and pretrained models available at https://focusformer3d.cs.uni-freiburg.de .",
    "published": "2026-12-17T13:07:33Z",
    "updated": "2026-12-17T13:07:33Z",
    "categories": [
      "cs.CV",
      "cs.RO"
    ],
    "url": "https://arxiv.org/abs/2612.28607"
  },
  {
    "id": "2612.28600",
    "title": "The Dimensional Cost of Context in Language Models",
    "authors": [
      "Alexandre Quemy"
    ],
    "abstract": "Low-dimensional structure in language-model alone does not determine how much of a language model's width is needed to preserve its predictions. Nor does failure of a narrow reconstruction establish that more directions are needed. We measure the smallest rank of a shared linear map that preserves next-token distributions within a fixed KL tolerance, which we call the context requirement dimension. Across 21 models from nine families, our fitted maps need 58-80% of the final-state width to preserve predictions across prefixes, even though sensitivity at each prefix concentrates in only a few directions. These sensitive directions change from one prefix to another while intermediate layers generally require less width. Smaller subspaces can nevertheless contain accurate reconstructions that shared maps fail to recover. We also use a low-rank prediction to identify likely next tokens, then refine their probabilities using the original state. A rough prediction can guide an adaptive readout that preserves predictions more accurately than a fixed readout using the same number of scalar projections. This correction also reduces the shift towards frequent tokens during generation. These results support improving how directions are selected and used before increasing the rank of a shared map.",
    "published": "2026-12-17T13:03:36Z",
    "updated": "2026-12-17T13:03:36Z",
    "categories": [
      "cs.CL",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.28600"
  },
  {
    "id": "2612.28599",
    "title": "What Sounds Are Actually There? Source-Level Counterfactual Evaluation for Audio-Visual Editing Inventories",
    "authors": [
      "HaeJun Yoo",
      "Myoung-Wan Koo",
      "Du-Seong Chang"
    ],
    "abstract": "Before a system edits a video's soundtrack, it has to know which sounds are actually in the audio and which are only suggested by the picture. We test this with source-level counterfactuals. Starting from human-audited source stems for 300 multi-source videos, we sum the stems into a full soundtrack and then leave one stem out, keeping the video and the other stems unchanged. This gives 636 paired probes. Across five model interfaces, the removed source is still reported as audible in 47.6-82.7% of cases. The clearest case is the native audio-visual model Qwen3-Omni. It calls a removed sound audible 32.5% of the time with audio alone and 80.2% of the time when the video is added to the same audio, even though it picks the source-containing version in 93.4% of paired comparisons. The same pattern appears in a task closer to editing, where the model marks each candidate sound as audible or absent: adding video lowers success from 43% to 29% on 50 new videos and from 47.5% to 30.0% on an independent 100-video replication (paired difference -17.5 points, 95% CI [-26.0, -9.0]). In an exploratory control on those 100 videos, swapping in an unrelated video raises correct absence judgments for removed targets from 57% to 83%, but the model then recognizes fewer of the sounds that are still present. Our results concern the input side of audio-aware editing; we did not test their effect on generated audio.",
    "published": "2026-12-17T13:03:14Z",
    "updated": "2026-12-17T13:03:14Z",
    "categories": [
      "cs.SD",
      "cs.CV",
      "cs.MM"
    ],
    "url": "https://arxiv.org/abs/2612.28599"
  },
  {
    "id": "2612.28597",
    "title": "Conceptual Plasticity for Online Domain-Incremental Vision Learning",
    "authors": [
      "Shruthi Gowda",
      "Ashhar Aziz",
      "Elahe Arani",
      "Bahram Zonooz"
    ],
    "abstract": "Learning in the wild requires vision models to adapt online to non-stationary data while staying robust to distribution shift. In this setting, each data sample is observed once and past data cannot be stored, making naive fine-tuning of pretrained models prone to forgetting and weak cross-domain generalization. Inspired by how the human brain organizes experiences around semantic concepts, we propose Concept Routing (CoR), a novel approach for online adaptation of frozen pretrained vision models that enforces targeted updates guided by semantic concepts. Instead of relying on domain identifiers or domain-specific modules, CoR routes each sample to a small set of concept-specific router heads, restricting optimization to concept-aligned subspaces. This mitigates gradient interference across unrelated samples while enabling transfer across shared concepts. For severe shifts, CoR++ version adds controlled plasticity by updating only the encoder tail using low-rank adaptations. Across multiple architectures and Domain-IL benchmarks, CoR and CoR++ consistently improve accuracy over prior continual learning baselines, while remaining parameter- and compute-efficient. Our results suggest that concept-level routing provides an effective and efficient mechanism for continual adaptation under realistic distribution shift.",
    "published": "2026-12-17T13:03:01Z",
    "updated": "2026-12-17T13:03:01Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.28597"
  },
  {
    "id": "2612.28594",
    "title": "SnookerBench: From Visual Perception to Physical Prediction",
    "authors": [
      "Zongze Du",
      "Tianhua Gong",
      "Jiuhe Shu",
      "Hao Zhong",
      "Haokai Zhang",
      "Yu Bo",
      "Mingyu Liu",
      "Ke Liu",
      "Hao Chen",
      "Chunhua Shen"
    ],
    "abstract": "Broadcast sports footage links visual observations to action outcomes, but camera cuts and occlusions complicate stroke-level supervision. We present SnookerBench, which converts snooker broadcasts into pre-strike observations and event-annotated reference routes through camera recognition, stroke alignment, and trajectory reconstruction. The stroke data contain 6,398 training examples and 256 evaluation examples, accompanied by a single-match camera-classification study. The benchmark distinguishes planning target and position choices from predicting motion paths and physical consistency, while diagnosing models through joint route responses. Evaluation of current models shows that precise start localization coexists with substantial stopping-position error, with a best model stopping MAE of 118.19 pixels. Thinking-enabled chain-of-thought SFT of a 27B model improves first-contact reference agreement but leaves substantial stopping error, motivating separate assessment of target-contact planning and whole-route physical prediction.",
    "published": "2026-12-17T13:01:28Z",
    "updated": "2026-12-17T13:01:28Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.28594"
  },
  {
    "id": "2612.31089",
    "title": "ProvMem: An Authority-to-Commit Monitor for Persistent-Memory LLM Agents",
    "authors": [
      "Xu Zheng",
      "FeiYu Wu",
      "YiMing Dai",
      "Zhuocheng Wang",
      "Hui Li"
    ],
    "abstract": "Persistent-memory LLM agents reuse past observations and summaries when proposing durable actions. Authentic records alone cannot establish current authority for an exact operation, target, payload, and execution context. Current authority alone cannot justify a material change to the proposal. ProvMem is an application-layer monitor that verifies current evidence or reconstructs provenance through a trusted resolver, checks exact issuer-key grants, and authorizes the complete action. It automatically executes only exact or canonically equivalent proposals. Material changes require fresh, version-bound confirmation. An isolated executor rechecks the typed authority certificate, snapshot, confirmation, nonce, and idempotency key in the PostgreSQL transaction that records the outcome. Recovery-Enabled IFC and Always-Resolve Exact match ProvMem on several safety and task outcomes. In a post-hoc audit of 1,800 terminal-matched artifact pairs, both Recovery-Enabled IFC and ProvMem artifacts supported verification of the exact action, context, checked snapshot, and effect binding. Only the ProvMem artifacts supported reconstruction of the exact issuer grant and complete provenance closure. An earlier rewrite rule produced 2,100 authorized but proposal-incompatible commits. Canonical rewriting with version-bound confirmation produced zero in the deterministic suite. All 670 benign ProvMem commits in the frozen replay carried the expected certificate. Confirmation binding was tested separately on 4,200 fault cases and 300 controls. Only 27 of 654 targeted continuations produced a parser-valid action. Results apply to synthetic domains, registered tools, recorded provider configurations, and an application-layer trusted computing base.",
    "published": "2026-12-17T13:01:13Z",
    "updated": "2026-12-17T13:01:13Z",
    "categories": [
      "cs.CR",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.31089"
  },
  {
    "id": "2612.26413",
    "title": "Information at the Boundary of Stochastic \\texorpdfstring{$α$}{alpha}-Cascades",
    "authors": [
      "Jaeyoung Choi"
    ],
    "abstract": "In a stochastic cascade, a node may remain inactive even when enough parents are active, making its activation threshold hard to infer. We study recovery of the full vector of integer thresholds from targeted interventions or shared passive observations. With known parents, we identify the counts that distinguish threshold candidates, characterize exact passive MAP accuracy, and derive graph-wide budget bounds. We develop BoundaryQuery (BQ) to allocate interventions across uncertain targets and characterize when reallocating the final trial improves joint recovery. With unknown parents, interventions on a known input pool can recover a target's threshold, while full-state passive observations can leave it unidentified. On graphs with 16 independent star targets, at a budget of 192 trials or episodes, adaptive BQ achieved $89.01\\%$ graph-wide recovery, compared with $53.00\\%$ for equal-allocation BQ and $82.22\\%$ for passive MAP. Matched-prefix experiments supported the predicted final-trial gain.",
    "published": "2026-12-16T11:44:16Z",
    "updated": "2026-12-16T11:44:16Z",
    "categories": [
      "cs.LG",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.26413"
  },
  {
    "id": "2612.26411",
    "title": "AstralCache: Semantic Caching via Answer Selection and Trusted Reuse with Adaptive Learning",
    "authors": [
      "Hongyue Wang",
      "Hanfang Yang",
      "Yuheng Ma"
    ],
    "abstract": "Semantic caching reduces inference costs by reusing previously generated responses for semantically similar requests. However, in existing approaches, myopic selection overlooks agreement and conflict among closely matched candidates, while conservative admission limits reuse by relying solely on the verification history of individual entries. In both cases, the evidence needed to make better decisions may already exist elsewhere in the cache. Motivated by this observation, we introduce AstralCache, a semantic caching framework that shares evidence across entries at both stages. For selection, AstralCache uses Shapley values to capture how candidates support or contradict one another, allowing collective evidence to overturn a narrow advantage in matching score. For admission, it learns from verification feedback across entries to recognize reliable reuse opportunities even for newly cached responses. We derive an exact linear-time algorithm for computing all Shapley values given the matching scores and establish asymptotic Bayes optimality under mild conditions. We further prove that AstralCache controls the error rate with high probability. Extensive experiments on seven text benchmarks show that AstralCache outperforms state-of-the-art semantic caches with both single- and multi-vector retrieval. Under matched error budgets, its correct reuse rate exceeds that of the strongest baseline by up to 24.47 percentage points.",
    "published": "2026-12-16T11:42:55Z",
    "updated": "2026-12-16T11:42:55Z",
    "categories": [
      "cs.AI",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.26411"
  },
  {
    "id": "2612.26409",
    "title": "Optimal Boolean Rule Sets via Cover-Based Branch-and-Price",
    "authors": [
      "Quoc-Khang Tran",
      "Samir Loudni"
    ],
    "abstract": "Boolean rule sets are interpretable classifiers expressed as disjunctions of conjunctions. Column generation learns them over an exponential rule space, but integer-programming pricing limits scalability. We exploit the weighted-cover structure of reduced costs to develop two exact pricing approaches: generator search with reduced-cost bounds for Boolean data, and a constraint programming model based on \\textsc{DNFCover}, a new global constraint on the weighted cover of a disjunction of conjunctions, for parameterized thresholds and relations between attributes. Both approaches are embedded in Boolean Rules via Branch-and-Price (BRBP), with two structure-preserving branching rules to certify optimal rule sets without full enumeration. On 16 CP4IM benchmarks, generator pricing achieves a median $173\\times$ speedup over integer programming, and BRBP certifies 14 optima versus 7 for enumeration. On 56 numerical instances, hybrid pricing certifies 47 optima versus 31 for generator search alone. Across 21 datasets, BRBP achieves the best average accuracy rank among interpretable learners, while decision trees expressed as rule sets use $2.9$--$4.0$ times as many literals.",
    "published": "2026-12-16T11:42:01Z",
    "updated": "2026-12-16T11:42:01Z",
    "categories": [
      "cs.AI",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.26409"
  },
  {
    "id": "2612.26402",
    "title": "Quantum HiPPO State-Space Memory via Schrödingerization, LCHS, and QSVT: Exact Block-Encodings, Interaction-Picture Fast-Forwarding, and Honest Resource Limits",
    "authors": [
      "Amin Ebrahimi"
    ],
    "abstract": "Structured State Space Models (SSMs) built on High-order Polynomial Projection Operators (HiPPO) compress long sequential histories via linear ordinary differential equations (ODEs), yet existing quantum SSM proposals wrap variational circuits around classical layers without dynamics-level complexity guarantees. We formulate the HiPPO memory ODE directly as a quantum linear-dynamics problem combining Schrödingerization, Linear Combination of Hamiltonian Simulation (LCHS), and Quantum Singular Value Transformation (QSVT). We prove that the scaled Legendre generator satisfies $A = VΘV - \\hat{N} = \\frac{1}{2}(I + K + vv^\\top)$, guaranteeing strict dissipativity ($A + A^\\top \\succeq I$) while revealing strong non-normality: $ρ(A) = N$ whereas $\\|A\\|_2 = Θ(N^2)$. Using a Cuccaro ripple-carry adder and linear combination of unitaries (LCU), we construct and verify at the gate level an explicit block-encoding $U_A$ on $2n + O(1)$ qubits with normalization $α_A = 2N^2 - 1$ ($α_A/\\|A\\|_2 \\to π$), and prove a log-time reduction requiring evolution time $\\ln L$. For the Fourier variant (HiPPO-FouT), we resolve a $0.30$-error closure pitfall via Dirichlet endpoint averaging ($A_F = 2qq^\\top + D$), prove linear norm $\\|A_F\\|_2 \\approx 3.43\\,N$, and fast-forward $e^{-Dτ}$ in $O(n)$ gates. Finally, we establish an end-to-end resource ledger incorporating Holevo readout bounds, energy-capture post-selection ceilings $p^\\star$, classical $\\ell_2$-sampling dequantization, memory capacity vs.\\ variational QRNNs, and genomic fingerprint benchmarks.",
    "published": "2026-12-16T11:34:56Z",
    "updated": "2026-12-16T11:34:56Z",
    "categories": [
      "quant-ph",
      "cs.AI",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.26402"
  },
  {
    "id": "2612.26400",
    "title": "Benchmarking the Energy of Successful AI Goals on the NVIDIA GB10: Readings, Trust and a Public Leaderboard",
    "authors": [
      "Deepak Panigrahy",
      "Sirisha Kota",
      "Alex Flesher",
      "Aakash Tyagi",
      "David Kebo Houngninou",
      "Rabi Mahapatra"
    ],
    "abstract": "The energy efficiency of an AI system should be judged by how efficiently it accomplishes useful tasks, not only by how efficiently it generates tokens. The distinction matters most for agents, where extra model calls, retries and wrong answers raise energy without a proportional gain in successful outcomes. Measuring it requires choosing which hardware to count, and the NVIDIA GB10 exposes fifteen energy and power readings. We developed the Agentic LLM Energy Measurement System (A-LEMS), which records all fifteen over every attempt at an AI goal, and used it to build GB10Bench: 1,655 goals on one GB10 system, including a main campaign of 1,361 goals spanning 57 tasks and 6 models, run as single calls and as agents on two serving engines. Agents used 3.6 to 5.1 times as much chip energy per successful goal as single calls, at nearly the same energy per output token. For one goal, reported energy ranged from 3,063 J for the GPU, as measured by NVIDIA's DCGM, to 9,757 J at the board input. The GPU counter, DCGM, the package counter and the board ranked all eight configurations in the same order, yet the lead of the best agent over the runner-up grew from 1.7% on the GPU counter to 5.3% at the board. Comparing readings that cover the same hardware cross-checked every attempt and exposed faulty records that a duration cutoff would have accepted. These findings motivate an outcome-centric, measurement-aware approach to benchmarking AI energy. A-LEMS, the GB10Bench dataset and a reproducible leaderboard let others trace each score to its attempts and repeat the study on their own GB10 systems.",
    "published": "2026-12-16T11:34:19Z",
    "updated": "2026-12-16T11:34:19Z",
    "categories": [
      "cs.PF",
      "cs.AI",
      "cs.AR",
      "cs.LG",
      "cs.OS"
    ],
    "url": "https://arxiv.org/abs/2612.26400"
  },
  {
    "id": "2612.26390",
    "title": "CoFields: Learning Continuous Co-Membership Fields for 3D Instance Segmentation",
    "authors": [
      "Hongjung Lee",
      "Jaewon Lee",
      "Jinah Kim",
      "Jihong Park",
      "Hyejun Yoon",
      "Hanbin Jang",
      "Jungmin Yoo",
      "Jeongwoo Oh",
      "Songhwai Oh"
    ],
    "abstract": "We introduce CoFields, a new representation that reformulates 3D instance segmentation as learning a continuous co-membership field. Our central idea is to model object relations over a continuous edge space, directly predicting whether any two 3D locations belong to the same object. We learn this field from multiview masks using Gaussian basis functions, each jointly modeling relations between two spatial neighborhoods. Their endpoint centers are learned independently of the Gaussians used for scene reconstruction, allowing the bases to adapt to instance structure and connect spatially separated object parts. Experiments on ScanNet++ and Replica demonstrate that CoFields outperforms prior methods in category-agnostic 3D instance segmentation. We further show that the recovered instances, coupled with language features, improve open-vocabulary semantic segmentation on both datasets.",
    "published": "2026-12-16T11:26:01Z",
    "updated": "2026-12-16T11:26:01Z",
    "categories": [
      "cs.CV",
      "cs.LG",
      "cs.RO"
    ],
    "url": "https://arxiv.org/abs/2612.26390"
  },
  {
    "id": "2612.26389",
    "title": "BrepRevise: Agentic Mesh-to-B-rep Reconstruction via 3D Feedback-Guided Surface Instance Refinement",
    "authors": [
      "Zhiwei Dong",
      "Hengji Li",
      "Liangyu Chen",
      "Qirui Wang",
      "Yuanqi Li",
      "Xiang Li",
      "Jie Guo",
      "Wenping Wang",
      "Yanwen Guo"
    ],
    "abstract": "Reconstructing geometrically accurate and topologically consistent boundary representations (B-reps) from meshes remains a key challenge in CAD reverse engineering. Local geometric cues alone are often insufficient to reliably distinguish smoothly connected surface instances, leading to erroneous merging or over-segmentation. Moreover, prior segment-and-fit pipelines lack a feedback-based error correction mechanism, allowing early partitioning errors to propagate through the reconstruction pipeline and compromise reconstruction quality. To address these challenges, we propose BrepRevise, an agentic mesh-to-B-rep reconstruction framework that directly refines surface instance assignments on native meshes. A multimodal agent integrates geometric information with multiview visual observations to autonomously generate point prompts and invoke a segmentation tool for iterative refinement. To assess the global impact of local refinements, we introduce a novel 3D execution feedback mechanism that compares the complete current and candidate 3D partitions, guiding the agent's partition update and termination decisions. Furthermore, we construct a dataset of multi-round tool-interaction trajectories for supervised fine-tuning (SFT) and subsequently optimize the agent's point-prompting policy via group relative policy optimization (GRPO) with 3D execution rewards. Extensive experiments demonstrate that BrepRevise outperforms state-of-the-art methods in both surface instance segmentation accuracy and B-rep reconstruction quality.",
    "published": "2026-12-16T11:25:52Z",
    "updated": "2026-12-16T11:25:52Z",
    "categories": [
      "cs.CV",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.26389"
  },
  {
    "id": "2612.26384",
    "title": "Estimating Operator Fatigue During Manual Assembly with a State-Space Model of Wearable Eye-Tracking Signals",
    "authors": [
      "Margaret Bowen",
      "Shengbo Kang",
      "Leonardo Venturoso",
      "Isabella Soraruf",
      "Christoph Huber-Huber",
      "Marco Todescato"
    ],
    "abstract": "Wearable eye tracking may help monitor operator fatigue during repetitive manual work, but estimates must generalize to people not seen during model training. Twenty-two adults completed a morning and a post-lunch assembly session while wearing an eye tracker and rated their sleepiness approximately every five minutes on the Stanford Sleepiness Scale (SSS), used as the fatigue measure. We propose a state-space model (SSM) that estimates an SSS-scaled fatigue state from relative eyelid closure and seven ocular geometry measures, each summarized over the 150 s preceding an assessment, and converts it into a probability of elevated sleepiness (SSS $\\geq 4$) using the session and the elapsed time on task. Given only an SSS reference and an eye recording at the start of each session, the model achieved a pooled F1 of 0.713 and a ROC-AUC of 0.787 on participants excluded from training. This exceeded a classifier using only session and time on task (F1 0.660) and a control that started from the same SSS reference without eye data (F1 0.659), although with 22 participants these margins could not be confirmed with sufficient precision. Eyelid aperture was the main ocular contributor. In a secondary offline analysis, revealing one SSS rating approximately every 20 minutes to update the model raised F1 to 0.817, comparable to carrying forward the last revealed rating (F1 0.819). Together with the accompanying dataset of processed eye-tracking features, these results provide a basis for larger studies that combine ocular measurements with occasional self-reports and test fatigue-aware robotic assistance.",
    "published": "2026-12-16T11:23:36Z",
    "updated": "2026-12-16T11:23:36Z",
    "categories": [
      "cs.CV",
      "cs.HC",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.26384"
  },
  {
    "id": "2612.28492",
    "title": "Rules, Not Roles: Evolving Mechanisms for Collective Search in Multi-Agent MLE",
    "authors": [
      "Jie Wu",
      "Qian Li",
      "Yixiong Zou",
      "Cong Xiang",
      "Yangru Huang",
      "Xun Liu",
      "Xin Xu",
      "Haibin Lv",
      "Jianyong Wang",
      "Jun Zhang",
      "Jie Jiang"
    ],
    "abstract": "Multi-agent LLM systems are a promising interface for automated machine learning engineering (MLE), yet simply adding more agents does not yield stronger search: shared scalar rewards collapse proposal diversity prematurely, and credit that accrues only to the final submitter encourages information hoarding. Existing frameworks mitigate these failures from the agent side---designing workflows, communication topologies, or orchestration policies that prescribe how agents should act. We pursue a complementary, system-side direction: rather than evolving individual agents, we evolve the rules of the environment in which they act. We instantiate this principle in AMMA (Auto Mechanism-Driven Multi-Agent MLE), a framework that treats mechanism rules as a search object that evolves across rounds. Drawing on primitives from mechanism design, information design, and dynamic mechanism design, AMMA defines coordination through five coupled rule facets---proposal, allocation, reward, information disclosure, and contribution attribution. Each round's rules are committed before Workers act; real code execution and a private audit set then produce verifiable feedback that may update only the next round's rules, while the final test set remains untouched throughout search. On KuaiRec and MLE-Bench-Lite, budget-aligned comparisons attribute consistent gains in ranking, diversity, sharing efficiency, and scaling to the mechanism layer, without which performance degrades as Workers increase. Evolvable mechanism rules induce collective search, complementing agent-side evolution for multi-agent MLE.",
    "published": "2026-12-16T11:21:24Z",
    "updated": "2026-12-16T11:21:24Z",
    "categories": [
      "cs.MA",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.28492"
  },
  {
    "id": "2612.26381",
    "title": "Measure, Don't Memorize: Scale-Equivariant Metric Grounding for 3D Large Language Models",
    "authors": [
      "Zimo Xu",
      "Xiuxi Pan"
    ],
    "abstract": "3D large language models (3D-LLMs) answer metric questions such as \"how long is the couch?\" from point clouds. We test whether they measure or recall: rescaling a scene by $α$ multiplies every correct size by $α$, yet the answers of five open 3D-LLMs barely move, with mean scale slopes between -0.12 and 0.35 where a model that measures has slope 1. Part of the cause lies in the training data: masks lifted from 2D segmentations usually cover only part of the object (only 29% of ScanNet masks are correct), so measuring the whole object is scored as an error. We repair the masks with an LLM agent, Caliper, which finds the right mask for 90% / 91% of ScanNet / ScanNet++ instances, and tighten their boundaries with SAM 2. We release the result as Caliper-3D Dataset. Correct labels stop penalizing measurement, but a model measures only if it can see metric geometry and has learned it. The Mask Readout module exposes the geometry of the model's own predicted mask in a scale-equivariant form, and training on scenes rescaled together with their answers makes reading it necessary. The resulting model, ARMA, follows the scene (slopes 0.80 / 0.77), is the most accurate at every scale on ScanNet, and leads Ground3D-LMM by more than 15 pp on rescaled ScanNet++ scenes, by 5.6 pp on the repaired ScanNet ground truth, and on the independently annotated VSI-Bench and ReVSI. Metric answers become measurements once the labels are correct, the geometry is readable, and recall stops paying off.",
    "published": "2026-12-16T11:17:36Z",
    "updated": "2026-12-16T11:17:36Z",
    "categories": [
      "cs.CV",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.26381"
  },
  {
    "id": "2612.26376",
    "title": "RayLift: Beyond Rank-One Lifting for 3D Occupancy Prediction",
    "authors": [
      "Hongjung Lee",
      "Jaewon Lee",
      "Jihong Park",
      "Jeongwoo Oh",
      "Songhwai Oh"
    ],
    "abstract": "Camera-based 3D semantic occupancy prediction requires inferring geometry and semantics behind visible surfaces, where foreground and occluded objects may belong to different classes along the same camera ray. Standard Lift-Splat-Shoot lifts 2D image features into 3D by assigning scalar-weighted copies along each ray, yielding a per-ray representation of rank at most one. Our analysis shows that, if scalar weighting alone provides insufficient feature separation across depths, the model requires additional variation from surrounding rays to confidently distinguish different semantic classes. We introduce RayLift, which relaxes the rank-one restriction by learning multiple feature heads per ray and using geometry-conditioned optimal transport routing to form depth-dependent feature mixtures before voxel aggregation. Near-to-far spatial propagation and visibility-conditioned temporal fusion additionally support occupancy inference in occluded regions. Experiments on Occ3D-nuScenes, SurroundOcc, and Occ3D-Waymo demonstrate consistent improvements. Notably, RayLift achieves 45.4 RayIoU on Occ3D-nuScenes and 36.6 mIoU on Occ3D-Waymo, exceeding ALOcc by 1.7 and 6.5 points, respectively.",
    "published": "2026-12-16T11:12:25Z",
    "updated": "2026-12-16T11:12:25Z",
    "categories": [
      "cs.CV",
      "cs.LG",
      "cs.RO"
    ],
    "url": "https://arxiv.org/abs/2612.26376"
  },
  {
    "id": "2612.26367",
    "title": "Can LLM Agents Design Real Machines? A Reference-Free Benchmark for Mechanical Assemblies",
    "authors": [
      "Maximilian Leutschafft",
      "Angela Dai"
    ],
    "abstract": "LLMs have become increasingly capable of generating 3D geometry, with frontier models now creating large multi-body assemblies, making mechanical design a natural next application. However, mechanical engineering extends beyond 3D modeling: a machine must work in reality, not only in virtual models. A feasible assembly order must exist, and the machine must operate under real manufacturing tolerances. Current benchmarks evaluate only the perfect, already-assembled model, omitting the design rules that ensure its practical feasibility. To close this gap, we introduce WatchYourSTEP, a benchmark comprising 20 open-ended design tasks, ranging from a hydraulic pump to a planetary drive, some with over 280 bodies. A deterministic validator judges each submission through 44 checks grounded in machine-design literature and standards, without needing a reference solution or an AI judge. We find that frontier agents are largely able to model mechanisms that work in principle but omit the engineering design rules that make designs work in reality: function categories pass in 63-86% of runs across four agents, design-rule categories only in 23-41%. A design-rule checklist raises design-rule pass rates from 42% to 73% for Claude Opus and from 32% to 44% for GPT-6 Astra, whereas higher reasoning effort and geometric tools barely help. We conclude that current agents can build machines that work in an idealized virtual setting but lack the engineering knowledge to produce designs that work in reality.",
    "published": "2026-12-16T11:06:54Z",
    "updated": "2026-12-16T11:06:54Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.26367"
  },
  {
    "id": "2612.24746",
    "title": "FAVOR: Robust Audio-Visual 4D Face Reconstruction Under Occlusion",
    "authors": [
      "Angeliki Tsinouka",
      "George Retsinas",
      "Petros Maragos",
      "Panagiotis P. Filntisis"
    ],
    "abstract": "3D face reconstruction from monocular videos remains challenging in real-world scenarios where facial regions are frequently occluded by hands, microphones, or other objects. Vision-only methods degrade under such conditions, while audio-driven approaches capture articulation but lack geometric fidelity. To address these challenges, we propose FAVOR, an audio-visual framework for robust monocular 4D face reconstruction under occlusion. FAVOR integrates cross-modal attention that aggregates nearby acoustic features using visual cues, together with a Soft-DTW loss that reduces sensitivity to small local temporal shifts between predictions and targets. Modality dropout and synthetic occlusion augmentation further improve robustness during training. We also introduce two occlusion-focused benchmarks: FAVOR-bench, which, to the best of our knowledge, is the first benchmark of talking-face videos with real physical occlusions and corresponding per-frame 3D reference meshes, and VOCASET-occl, which augments the VOCASET dataset with realistic synthetic occlusions. Experiments show that FAVOR outperforms state-of-the-art audio-visual and visual-only methods in both quantitative metrics and perceptual preference.",
    "published": "2026-12-15T15:59:46Z",
    "updated": "2026-12-15T15:59:46Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.24746"
  },
  {
    "id": "2612.24740",
    "title": "VisualReasoningGym: Adaptive and Verifiable RLVR Datasets for Compositional Reasoning Across Scientific and Natural Images",
    "authors": [
      "Ashkan Mirzaei",
      "Ximing Lu",
      "Muhammad Khalifa",
      "Aviral Kumar",
      "Karan Sapra",
      "Atefeh Sohrabizadeh",
      "Yejin Choi",
      "Jan Kautz",
      "David Acuna"
    ],
    "abstract": "We experimentally identify a limitation of static visual datasets for training multimodal reasoning models with RLVR: each image stays tied to a fixed question that provides learning signal only for some models, and only until they master it. Yet the same images and their annotations can support questions that recover that signal and increase the complexity of the reasoning task. We argue that visual datasets should be represented as a generative process over images, annotations, and reasoning operations, with questions generated during training at the policy's learning frontier, and during evaluation at increasing difficulty until the model fails. We instantiate this vision in VisualReasoningGym, a framework that repurposes existing datasets into adaptive, verifiable RLVR datasets that connect perception to reasoning. It samples atomic visual tasks per image as individual questions and composes their answers using parametric reasoning programs, ranging from algebraic expressions and recurrences to combinatorials. The model must answer each visual question from the image and carry out the reasoning operation on its own answers to get the final answer. Rollout feedback adjusts compositional difficulty dynamically. We evaluate VisualReasoningGym as (1) a source of on-policy RL training data and (2) a benchmark to measure compositional proficiency. During evaluation, even the best of 7 frontier models completes 8 difficulty levels of our benchmark on only 71.4% of images. During training, continuing RLVR from Qwen3-VL-8B raises held-out accuracy by +17.9 points and pass@5 compositional proficiency from 4.68 to 6.07 of 8 levels (within the range of the frontier models evaluated zero-shot). The gains transfer to 11/14 external benchmarks and to another model family, Nemotron-Omni (+7.6 accuracy points).",
    "published": "2026-12-15T15:58:00Z",
    "updated": "2026-12-15T15:58:00Z",
    "categories": [
      "cs.AI",
      "cs.CL",
      "cs.CV",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.24740"
  },
  {
    "id": "2612.24736",
    "title": "Leveraging Lifelong Learning for Automated Vehicles with Biological Intelligence: Paradigm and Validation in Motion Forecasting",
    "authors": [
      "Zirui Li",
      "Yunlong Lin",
      "Haohan Yang",
      "Xiaocong Zhao",
      "Lei Yang",
      "Chen Lv"
    ],
    "abstract": "Deep neural networks (DNNs) have been widely adopted in automated vehicles (AVs) due to the strong capability in modeling complex and multi-modal information. Because traffic environments evolve continuously, DNNs deployed in AVs typically need to be fine-tuned on newly collected data to maintain and improve performance. However, such continual updates often cause the model to progressively overwrite previously learned knowledge, a phenomenon known as catastrophic forgetting. This challenge induces a fundamental trade-off between memory stability, to retain past knowledge, and learning plasticity, to efficiently adapt to new information. To address the stability-plasticity dilemma, this paper proposes a new paradigm for leveraging lifelong learning in AVs with biological intelligence, termed BioMeM. It is inspired by the hippocampal circuit in neuroscience, where pattern separation encourages diverse, non-overlapping memory representations, and pattern completion retrieves task-relevant memories to enable rapid adaptation through complementary learning. BioMeM is validated on motion forecasting using the INTERACTION dataset spanning three countries. Experimental results demonstrate that BioMeM achieves a better trade-off between stability and plasticity, significantly mitigating forgetting in past tasks while improving forecasting performance in newly encountered ones. These findings offer a practical direction for improving post-deployment performance of DNN-based intelligent transportation systems.",
    "published": "2026-12-15T15:56:46Z",
    "updated": "2026-12-15T15:56:46Z",
    "categories": [
      "cs.AI",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.24736"
  },
  {
    "id": "2612.24730",
    "title": "T$^2$-Cache: Selective Procedural Memory Intervention for Search Agents",
    "authors": [
      "Yuming Zhuang",
      "Chuyu Fang",
      "Yiqi Tong",
      "Yiming Zhu",
      "Wei Guo",
      "Fuzhen Zhuang"
    ],
    "abstract": "Retrieving a relevant procedural memory does not guarantee that adding it will help a search agent. On the wrong question, a strategy that worked elsewhere can mislead the agent and hurt accuracy. We present T$^2$-Cache (Twin-Trajectory Cache), a selective memory framework that estimates both expected gain and downside risk before inserting a memory. For each query, it scores the top-five retrieved procedures and either inserts at most one safe procedure or skips memory altogether (abstains). Offline, T$^2$-Cache trains a small two-head selector for each frozen search agent using 90,000 matched with-card and without-card rollouts. At deployment, both the acting model and the memory bank stay frozen, with no reinforcement learning and no extra test-time rollouts. Across four multi-hop benchmarks, T$^2$-Cache raises Macro EM over no-memory Search-R1 from 25.1% to 32.0% on 3B and from 32.5% to 38.1% on 7B. Compared with coverage-matched Contextual Risk, it adds +1.26 and +1.99 Macro EM while lowering union harm from 3.0% to 2.4% on 3B and from 2.8% to 2.1% on 7B. These results show that deciding when to use a retrieved procedure is just as important as finding it.",
    "published": "2026-12-15T15:53:18Z",
    "updated": "2026-12-15T15:53:18Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.24730"
  },
  {
    "id": "2612.24727",
    "title": "LOGIC+: LiDAR-Only Geometric-Intensity Confidence Grids for Drivable Area Estimation",
    "authors": [
      "Juan Luis Hortelano",
      "Victor Jiménez-Bermejo",
      "Jorge Villagra"
    ],
    "abstract": "Autonomous vehicles today rely on high-definition maps for navigation and scene understanding. The creation and maintenance of these maps are costly processes that raise the entry bar for the deployment of autonomous driving technologies in the real world. A potential solution to this problem is estimating the drivable area in real time, a capability made possible by recent advancements in sensor technology and particularly relevant for complex urban environments. LiDAR-only methods for detecting drivable area are scarce and typically appear in fusion frameworks with other sensor technologies. Nevertheless, the optimization of single-sensor modalities coupled with flexible fusion solutions are key to unlock the dependencies on high-definition maps that navigation systems have nowadays. In this work we propose LOGIC+: a LiDAR-Only Geometric-Intensity Confidence Grids drivable area estimation algorithm. The approach leverages both local and non-local geometric features of point clouds, using non-parametric techniques for intensity analysis. These features are treated as individual drivability estimations and computed with confidence maps that allow for intelligent fusion in a Linear-Opinion Pool. The fused drivability proposals are combined with occupancy information and input into a Dynamic Occupancy Grid to handle moving obstacles in the environment. The proposed method is tested in the Waymo Open Dataset which includes diverse urban driving scenes where is able to match the performance of state-of-the-art approaches without training or case-by-case parameter tuning.",
    "published": "2026-12-15T15:50:59Z",
    "updated": "2026-12-15T15:50:59Z",
    "categories": [
      "cs.RO",
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.24727"
  },
  {
    "id": "2612.24726",
    "title": "Unlocking the Embedding Potential of MLLMs through Causal Reasoning",
    "authors": [
      "Hang Cheng",
      "Xinmeng Zuo",
      "Mingzhou Jiang",
      "Zhongjiang He",
      "Tieliang Gong",
      "Long Zeng",
      "Jiang Liu",
      "Hao Sun"
    ],
    "abstract": "Reasoning-enhanced multimodal embedding introduces chain-of-thought (CoT) into multimodal encoding to improve embedding quality. However, the semantic plausibility of a reasoning step does not guarantee incremental discriminative utility, leaving critical deductions difficult to distinguish from redundant elaboration without intervention. Moreover, trajectory-level supervision reinforces these steps collectively, leaving reasoning selection and token-level updates weakly aligned with representation utility. We propose Causal-R1, a causal-intervention-guided framework that connects CoT refinement with fine-grained credit assignment. First, step-level attention masking measures changes in positive alignment to guide the pruning of low-utility reasoning. Constrained local rewriting and full-chain re-encoding construct concise supervision with controlled utility loss. Second, we perturb the final embedding and backtrace the positive-alignment signal to estimate token-level sensitivity. These dependence-based attribution scores redistribute sequence-level advantages, preserving the optimization direction provided by retrieval rewards while adjusting update strength according to token importance. Experiments on MMEB-V2 and MRMR show improved representation quality with shorter reasoning and lower inference latency.",
    "published": "2026-12-15T15:50:37Z",
    "updated": "2026-12-15T15:50:37Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.24726"
  },
  {
    "id": "2612.24718",
    "title": "Ancient stone inscription character recognition using machine learning",
    "authors": [
      "Miguel Arana-Catania",
      "Simona Stoyanova",
      "Jonathan R. W. Prag"
    ],
    "abstract": "This work evaluates a wide selection of recent machine learning models for character recognition in ancient stone inscriptions. Our comparison includes 27 different machine learning models, including convolutional neural networks and transformer-based models. The study was carried out on a highly challenging real-world dataset comprising images with a wide range of quality and conditions (lighting, perspective, scale, etc.) and with partial annotations. The inscriptions are from ancient stones on the island of Sicily and include Greek and Latin characters. The machine learning models trained in this project achieve F1 scores of 0.73 and 0.76 for the tasks of character detection and classification, respectively.",
    "published": "2026-12-15T15:46:00Z",
    "updated": "2026-12-15T15:46:00Z",
    "categories": [
      "cs.CV",
      "cs.AI",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.24718"
  },
  {
    "id": "2612.24715",
    "title": "Confidence-Routed Cascades From Encoders to Large Language Models for Fast Detection of Unsafe and Jailbreak Prompts",
    "authors": [
      "Abdulazeez Mohammed",
      "Narin Bilal",
      "Buse Yaren Kazangirler",
      "Alimata Olabissi",
      "Dini Zinatou",
      "Ammar Mohammed"
    ],
    "abstract": "Guardrails for large language model (LLM) chatbots must catch harmful requests and jailbreaks, avoid refusing safe prompts, and add little latency to every request. Lightweight classifiers are fast but brittle under distribution shift, while LLM-based guards are more robust but slow and billed per call. We study a two-stage cascade in which UltraBERT-150M, an encoder fine-tuned on ToxicChat, scores every prompt locally and defers only its least-confident prompts to JEV, a closed decision model served remotely. We formalize the cascade's error, latency, and cost, showing that routing by validation quantiles is invariant to calibration, that the cascade beats a component on a metric exactly when it defers the region where that component errs, and that the deferral budget determines which model sets tail latency. With a 10% validation budget, the cascade sends about 8% of ToxicChat test prompts to JEV and reaches an F1 score of 83.5 (single encoder) and 84.8 (ensemble), significantly above UltraBERT alone (79.8) and matching or exceeding JEV alone (81.0). Random routing with the same number of JEV calls barely changes F1 (79.9), so the gain comes from the confidence signal rather than from consulting JEV. Mean latency falls from 256.7 to 38.7 ms per prompt, a 6.6-fold reduction. On 1,097 JailbreakBench attack prompts from five attack methods, the encoder detects only 61.3%, but 43% are deferred without retuning and detection rises to 83.2-85.9%. Out of domain, JEV alone remains more accurate; the remaining misses are confident encoder errors on adversarial-suffix attacks.",
    "published": "2026-12-15T15:45:20Z",
    "updated": "2026-12-15T15:45:20Z",
    "categories": [
      "cs.CR",
      "cs.AI",
      "cs.CL"
    ],
    "url": "https://arxiv.org/abs/2612.24715"
  },
  {
    "id": "2612.24711",
    "title": "Navigating Experts, Merging Online: LoRA Retrieval and Fusion for Continual Adaptation in Semantic Segmentation",
    "authors": [
      "Michele Antonazzi",
      "Alejandra C. Hernandez",
      "Waqas Ali",
      "José Araujo",
      "Yixi Cai",
      "Olov Andersson",
      "Patric Jensfelt"
    ],
    "abstract": "Open-Vocabulary Semantic Segmentation (OVSS) is a key perception capability for autonomous mobile robots, yet its accuracy degrades under domain shift, especially indoors, where a robot moves frequently between heterogeneous rooms and scenes. Standard continual test-time adaptation methods require costly online fine-tuning and risk overfitting to the current domain. In contrast, model merging methods adapt once before deployment or select experts independently per frame, neglecting the temporal correlation in the robot's data stream. To bridge the gap between them, we propose NEMO (Navigating Experts, Merging Online), a training-free framework for continual test-time adaptation of OVSS models. From a library of domain-specific LoRA experts, NEMO retrieves the most relevant adapters at each frame via multi-descriptor indexing and introduces a continual merging strategy to fuse adapters over time. On ScanNet and ScanNet++, and with two OVSS architectures, NEMO consistently outperforms state-of-the-art model merging baselines. We further validate it on a scene graph generated with data from a real robot-mounted RGB-D camera, demonstrating its effectiveness for real-world deployments of autonomous robots.",
    "published": "2026-12-15T15:43:30Z",
    "updated": "2026-12-15T15:43:30Z",
    "categories": [
      "cs.CV",
      "cs.RO"
    ],
    "url": "https://arxiv.org/abs/2612.24711"
  },
  {
    "id": "2612.24706",
    "title": "PNFSurf: Gaussian Surface Reconstruction Guided by Projective Normal Fields",
    "authors": [
      "Jianan Zou",
      "Haihong Xiao",
      "Jiayi Kong",
      "Junhui Hou",
      "Wenping Wang",
      "Ying He"
    ],
    "abstract": "Recovering coherent surfaces from 3D Gaussian representations remains challenging when weak texture, occlusion, and uneven camera coverage leave local geometry ambiguous. We introduce PNFSurf, a projective normal field framework for multi-view surface reconstruction. A visibility- and appearance-guided graph aggregates normal-axis evidence across compatible Gaussians, while Gaussian-aware anchors combine covariance-derived axes with neighborhood geometry. A rendering term aligns alpha-composited field tensors with normal projectors derived from the current rendered depth, incorporating image-space geometric consistency into field inference. With geometry and rendering evidence fixed and positive anchoring weights, the field objective is strongly convex and admits a unique global minimizer. We alternate field inference with Gaussian optimization, using the inferred field to guide orientations and positions while enforcing depth-normal and cross-view consistency. Experiments span object benchmarks (DTU and NeRF-Synthetic), indoor benchmarks (Replica, ScanNet++, and MuSHRoom), and mixed indoor/outdoor benchmarks (Tanks and Temples and Mip-NeRF 360). Integrations with PGSR and AmbiSuR improve surface reconstruction quality over their respective backbones, while rendering evaluations show competitive performance. These results demonstrate the benefits of normal-field guidance across different Gaussian reconstruction pipelines. Our project page is available at https://elezou.github.io/PNFSurf/.",
    "published": "2026-12-15T15:41:12Z",
    "updated": "2026-12-15T15:41:12Z",
    "categories": [
      "cs.CV",
      "cs.GR"
    ],
    "url": "https://arxiv.org/abs/2612.24706"
  },
  {
    "id": "2612.24695",
    "title": "NL2KS: Generating Kripke Structures from Natural Language",
    "authors": [
      "Andrea Capone",
      "Angelo Ciaramella",
      "Francesco Noviello",
      "Vadim Malvone",
      "Aniello Murano"
    ],
    "abstract": "Model checking can verify a system only against a formal model of it, and besides state explosion a second obstacle comes earlier: writing that model from an informal description is still a manual, error-prone step. We study whether large language models (LLMs) can take over this step, and how to measure it exactly: a model checker cannot tell whether a model is the one a text describes, but bisimulation with a reference model can. We introduce NL2KS, a benchmark of 3{000 explicit descriptions paired with Kripke structures from five domains, with 2 to 28 states and six difficulty levels, correct by construction and automatically checked against the text. LLMs answer in a canonical text that a deterministic parser turns into a Kripke structure, compared with the ground truth by bisimulation up to the renaming of propositions, with no human or LLM judge. On two domains unseen in training and with few-shot prompts, a 9B model fine-tuned with QLoRA reaches 92.4% bisimilar answers, against 57.0% before fine-tuning and 79.6\\% for Gemini~3.5 Flash-Lite: it is significantly better than Gemini, not significantly different from a 31B model in most fine-tuning runs, and below the strongest model we evaluate, a 27B. The remaining errors concentrate on structures larger than any training example and on the most indirect descriptions.",
    "published": "2026-12-15T15:37:12Z",
    "updated": "2026-12-15T15:37:12Z",
    "categories": [
      "cs.AI",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.24695"
  },
  {
    "id": "2612.24687",
    "title": "Breaking the Orchestration Monoculture: Training Generalizable LLM Agents via Multi-Orchestration RL",
    "authors": [
      "Zijing Zhang",
      "Xufang Luo",
      "Zhiyuan He",
      "Dongsheng Li",
      "Yuqing Yang"
    ],
    "abstract": "Reinforcement learning (RL) has become the dominant paradigm for training LLM-based agents on tool-use tasks, yet most existing work trains under a single fixed orchestration such as ReAct throughout the RL process. Orchestrations are not neutral wrappers: they encode distinct inductive biases in problem decomposition and tool use, yielding complementary task type specific strengths. This orchestration monoculture therefore prevents agents from learning jointly from diverse reasoning strategies and limits generalization across tasks. We therefore introduce Multi-Orchestration Reinforcement Learning (MORL), which jointly trains a shared policy over a fixed pool of structurally diverse orchestrations through independent per-orchestration GRPO groups. We further observe that the training value of an orchestration drifts as the policy's capability grows, so early winners may cap the long-run ceiling or even collapse, while complex orchestrations only pay off once the policy can exploit them. We further propose D-MORL, which uses Discounted-UCB (D-UCB) to efficiently select a subset of orchestrations. D-MORL reallocates rollout budget toward currently valuable orchestrations while keeping temporarily degraded or initially disadvantaged orchestrations recoverable through exploration. On seven Search QA benchmarks, MORL outperforms a rollout-matched single-orchestration baseline by 5.3 EM points on average, with notable gains on OOD multi-hop sets (+7.8 on Bamboogle, +5.7 on MuSiQue). It also achieves consistent improvements on ALFWorld and WebShop, demonstrating strong task generalizability and robust orchestration adaptability across model sizes and domains.",
    "published": "2026-12-15T15:35:16Z",
    "updated": "2026-12-15T15:35:16Z",
    "categories": [
      "cs.LG",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.24687"
  },
  {
    "id": "2612.23105",
    "title": "What Should a Planner Tell an Action Model? An Empirical Study of Context Conditioning in Vision-Language-Action Models",
    "authors": [
      "Shuai Liu",
      "Jiawei Gu",
      "Li Siyao",
      "Lingdong Kong",
      "Jingkang Yang",
      "Ziwei Liu"
    ],
    "abstract": "In agentic robotic systems, a vision-language model (VLM) planner can call a vision-language-action (VLA) model as a tool to execute instructions. This division of labor raises a natural question: what should the VLM tell the VLA? Existing work shows that added text can help, but bundles text cues, phrasings, and training recipes together without isolating what actually matters. To uncover the properties of context conditioning in VLAs, we decompose context into four levels (perception, knowledge, memory, and prediction) and vary one factor at a time across six VLA families and three benchmarks through controlled experiments. Across the tested settings, we find that (1) visible details fail and only unobserved information helps when trained in, (2) VLAs encode useless text anyway, with layer-wise probing showing even zero-gain text carried into action prediction, (3) redundant context is not free, as longer rewrites and alternative formats add no consistent gain, yet success can still drop by up to 91 points when it is removed, and (4) in our main comparison on seven RoboMME tasks, training VLAs on full outputs from 9B and 27B planners improves success by 15 to 35 points over instruction only. When only the current subgoal is passed, VLAs trained on ground-truth subgoals also benefit from both planners. These findings suggest passing concise, action-relevant information the policy cannot see or infer and matching training to the context provided at deployment.",
    "published": "2026-12-14T15:50:14Z",
    "updated": "2026-12-14T15:50:14Z",
    "categories": [
      "cs.CV",
      "cs.RO"
    ],
    "url": "https://arxiv.org/abs/2612.23105"
  },
  {
    "id": "2612.22549",
    "title": "Behind The Assembly Line: Detecting LLM Authorship in Compiled Go Binaries",
    "authors": [
      "Richard A. Dubniczky",
      "Lajos Balkányi",
      "Tamás Bisztray",
      "Norbert Tihanyi"
    ],
    "abstract": "Recent studies have shown that Large Language Models (LLMs) leave distinctive stylistic fingerprints in generated source code. However, little is known about how compilation affects these fingerprints and whether they remain identifiable in compiled binaries. In this paper, we investigate LLM authorship attribution in compiled Go binaries. We introduce LLM-GoAsm, a dataset of 5,000 compilable Go programs generated by five LLMs (GPT-5 Mini, Gemini 2.5 Flash, Grok Code Fast, Llama 4 Scout, and Qwen 3 Coder) across 1,000 task-modifier combinations derived from 327 programming tasks. Each program is provided in four representations: source code, source-linked assembly, simplified source-linked assembly, and non-optimized simplified assembly. We benchmark five traditional classifiers and six fine-tuned transformer models using sliding-window and long-context strategies. On source code, Longformer achieves the highest attribution accuracy (90.21%), followed by ModernBERT (88.99%) and CodeT5 (88.58%). On assembly representations, the strongest classifiers achieve approximately 60% accuracy, substantially above the 20% random baseline, demonstrating that model-specific fingerprints partially survive compilation. Assembly simplification primarily benefits transformer models, while disabling compiler optimizations yields the highest individual classifier accuracy (60.96%). Combining XGBoost with a fine-tuned CodeT5 encoder further improves attribution accuracy on simplified assembly to 64.32%, outperforming the stronger individual component by 5.1 percentage points. The dataset, training scripts, and analysis code are made available through the Open Science appendix.",
    "published": "2026-12-14T15:49:54Z",
    "updated": "2026-12-14T15:49:54Z",
    "categories": [
      "cs.SE",
      "cs.AI",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.22549"
  },
  {
    "id": "2612.22546",
    "title": "Reconstructing Corporate Climate Disclosure Scores from Public Rules and Coarse Labels",
    "authors": [
      "Lei Zhang",
      "Di Wang",
      "Yi Wu",
      "Yan Zhang",
      "Zhiqi Shen"
    ],
    "abstract": "Carbon Disclosure Project (CDP) operates the world's largest corporate environmental disclosure system, and its climate scores, which assess self-reported disclosures and climate management practices, inform investment and procurement decisions. Each score involves hundreds of interdependent criteria across four ordered levels. Automating this process presents two challenges: 1) fine-grained public scoring rules are paired with coarse company-level supervision, with no intermediate scoring outcomes available, and 2) scoring requires heterogeneous operations, ranging from deterministic rule execution to semantic judgments under partial evidence. We present PRISM-CDP, which combines explicit execution of public scoring rules with evidence-grounded interval modeling and company-level calibration to reconstruct official scores under coarse supervision. It compiles scoring rules into an executable graph, represents deterministic outcomes as singleton intervals, and uses quotation-validated LLM judgments to narrow unresolved score intervals. These intervals propagate through the scoring hierarchy into a company-level process state, from which a probabilistic calibrator learns the mapping to official scores, including the effects of published thresholds and essential criteria not yet encoded in the graph. On a corpus of 4,312 companies, PRISM-CDP achieves higher ordinal agreement with official scores than baselines based on metadata, response text, disclosure coverage, and an LLM-generated rubric, with its best variant significantly outperforming the strongest baselines. Further analyses demonstrate that process-aligned interval representations provide predictive information beyond disclosure coverage and remain effective with limited training labels.",
    "published": "2026-12-14T15:49:15Z",
    "updated": "2026-12-14T15:49:15Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.22546"
  },
  {
    "id": "2612.23104",
    "title": "The Deepfake Hydra: An empirical audit of open-weights deepfake models post-takedown",
    "authors": [
      "Will Hawkins",
      "Chris Russell",
      "Brent Mittelstadt"
    ],
    "abstract": "In May 2025 tens of thousands of downloadable model weights designed to generate images of specific identifiable people, mostly women, were removed by the Civitai platform. Over a year later we audit the impact of this takedown. We follow 34,439 deepfake models previously hosted on the site, finding that 99.3% were removed by Civitai. Using CivArchive, an index that tracks model files via SHA-256 hashes, we determine whether models continue to persist on other platforms. We show that 98.9% of deepfake models remain indexed online. A hash-identical mirrored file can be found for 83.5% of models, mostly found on two platforms: TensorFiles and Hugging Face. 50,767 mirrors in total are identified, with some models mirrored over 100 times. Although Hugging Face has taken sporadic enforcement action against deepfake models, more continue to be uploaded. This creates a \"hydra effect\" where deleted models persist through a web of mirrors. These results show that removal of weights from one platform does not ensure that they disappear from the ecosystem. We propose deploying and maintaining hash matching databases of model weights to combat this. A cross-industry hash-index could be an initial step to create friction for users seeking to access or share deepfake models. We discuss the open policy questions associated with our findings and proposals.",
    "published": "2026-12-14T15:47:21Z",
    "updated": "2026-12-14T15:47:21Z",
    "categories": [
      "cs.CR",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.23104"
  },
  {
    "id": "2612.22541",
    "title": "HOIster: Subject-conditioned Transferable Embedding Reasoning for Open-Vocabulary HOI Detection",
    "authors": [
      "Lea Zancani",
      "Astrid Sabourin",
      "Bertrand Luvison"
    ],
    "abstract": "Open-vocabulary Human-Object Interaction (OV-HOI) detection localises people and interaction targets while recognising interactions beyond those seen during training. Existing approaches are typically evaluated within one dataset and model complete verb-object couples as atomic classes, limiting compositional and cross-dataset generalisation. To address these limitations, we introduce HOIster, Subject-conditioned Transferable Embedding Reasoning for Open-Vocabulary HOI Detection, a modular person-centric framework that decouples person localisation from interaction reasoning. For each detected person, interaction queries localise targets through class-agnostic masks over DINOv3 features, while verb and object semantics are predicted separately in a CLIP-aligned embedding space and composed only at inference. This factorisation shares semantic knowledge across interactions and supports novel verb-object compositions. HOIster establishes a new state of the art among open-vocabulary methods on SWIG-HOI, particularly on rare and unseen interactions. Transferred from SWIG-HOI without HOI fine-tuning, it also outperforms previous methods when evaluated on HICO-DET under standard evaluation, CrossHOI-Bench, and V-COCO, demonstrating strong cross-dataset generalisation. Code is available at https://github.com/CEA-LIST/HOIster.",
    "published": "2026-12-14T15:47:11Z",
    "updated": "2026-12-14T15:47:11Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.22541"
  },
  {
    "id": "2612.22535",
    "title": "Deriving Probabilistic Argumentation: Semantics as Equilibria of One Canonical Game",
    "authors": [
      "Maxime Brouat"
    ],
    "abstract": "Where probabilistic argumentation posits a distribution over extensions as a primitive, we derive one from a single game, for stable and grounded semantics on irreflexive frameworks. To every abstract argumentation framework $AF$ we associate a canonical game $G_{stab}(AF)$ whose players are the arguments themselves: asserting is worth $+1$ when no attacker is asserted, $-1$ otherwise, withdrawing $0$. The stable extensions are exactly the pure Nash equilibria, and grounded arguments are accepted with probability one at every equilibrium. Measured against the postulates of Hunter and Thimm, independent randomisation satisfies foundedness and a tight multiplicative bound yet violates coherence and optimism; passing to correlated equilibria, the distributions over stable extensions of Thimm, Baroni, Giacomin and Vicig reappear as the ex post correlated equilibria, a face of the correlated-equilibrium polytope, all of them justifiable. Independence breaks coherence; correlation over the stable extensions restores it. Every finite claim is verified in exact rational arithmetic.",
    "published": "2026-12-14T15:45:04Z",
    "updated": "2026-12-14T15:45:04Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.22535"
  },
  {
    "id": "2612.22529",
    "title": "I-HWM: Identifiable Phase Space for Hamiltonian World Models",
    "authors": [
      "Boyao Yang",
      "Jin Li",
      "Sen Cui",
      "Changshui Zhang"
    ],
    "abstract": "World models learn latent coordinates for prediction and control, whereas canonical Hamiltonian dynamics require position and momentum coordinates. Rotations, mixtures, and rescalings can preserve predictions while changing the Hamiltonian operator in the learned coordinates. Chart contraction and unobserved dynamics can also lower geometric losses without improving the physical vector field. We introduce an identifiable Hamiltonian world model (I-HWM) that anchors an exact-dimensional phase chart to observed configuration and velocity. It defines momentum through a positive-definite metric, fits a one-step port-Hamiltonian transition, and calibrates predicted velocity during training. Experiments on linear and nonlinear systems recover the physical vector field after coordinate identification. Across DreamSAC, TD-MPC2, and GIT-STORM, I-HWM improves return or motion prediction while using the native world-model representations. These architectures span latent imagination, model-predictive control, and Transformer-based visual dynamics, showing that the approach transfers across world models. Our code is available at https://github.com/Stellaris167/I-HWM.",
    "published": "2026-12-14T15:43:09Z",
    "updated": "2026-12-15T13:26:00Z",
    "categories": [
      "cs.AI",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.22529"
  },
  {
    "id": "2612.22527",
    "title": "Evaluating and Improving Search Relevance in Two-sided Marketplaces with Human-Aligned Multimodal LLMs",
    "authors": [
      "David Blincoe",
      "Oriane Cavrois",
      "Yuqing Zhang",
      "Orson Adams",
      "Susan Liu",
      "Congzhe Su"
    ],
    "abstract": "Search relevance in large e-commerce marketplaces is difficult to optimize using engagement signals alone: clicks and purchases are sparse, delayed, and biased toward popular or highly exposed items, while semantic relevance is often subjective and multimodal. We present an end-to-end, production-deployed system for improving search relevance in Etsy's two-sided marketplace using human-aligned multimodal large language models (LLMs). We first align an LLM annotator to expert relevance judgments with curated examples, reasoning-based prompting, and self-consistent inference, enabling scalable relevance labeling in a subjective domain. We then train a multimodal offline teacher on LLM-annotated data and distill its semantic knowledge into a low-latency three-tower student model for online retrieval-stage filtering. Across offline experiments, multimodal signals and rationale supervision consistently improve relevance classification, with gains concentrated on partially relevant and irrelevant cases. In online A/B tests on live production traffic, the deployed student model significantly reduces candidate irrelevance at the retrieval stage and enhances downstream search conversion when leveraged in ranking. These results demonstrate a practical, end-to-end path for integrating aligned multimodal LLMs into industrial search systems under strict real-time serving constraints.",
    "published": "2026-12-14T15:42:08Z",
    "updated": "2026-12-14T15:42:08Z",
    "categories": [
      "cs.IR",
      "cs.AI",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.22527"
  },
  {
    "id": "2612.22525",
    "title": "EgoWrist: Reconstructing World-Space Hand Interaction from Head and Wrist Videos",
    "authors": [
      "Naru Suzuki",
      "Takehiko Ohkawa",
      "Satoshi Ikehata",
      "Yoichi Sato",
      "Shuhei Kurita"
    ],
    "abstract": "Reconstructing hand motion and contact from egocentric video is important for AR/VR and robot learning. Egocentric hand reconstruction has largely focused on head-mounted video, while human demonstrations for robotics are increasingly recorded with head and wrist cameras. Head views alone often miss fingers and contact regions due to occlusion or a limited field of view; wrist views provide complementary observations. We present EgoWrist, a framework for reconstructing world-space hand motion and estimating dense hand-object contact from synchronized head and dual-wrist RGB videos. EgoWristSynth provides motion-capture-based synthetic supervision for training, while EgoWristReal provides bare-hand recordings with multiview-fitted annotations for evaluation. Our Multi-View Hand Transformer (MVHT) adapts a pretrained single-view prior to fuse information from a variable number of head, wrist, or external views for framewise pose estimation. A contact head predicts dense contact from these features. We initialize camera trajectories with a feed-forward 3D transformer and use image observations and wrist-camera attachment constraints to refine world-space hand motion. On EgoWristReal, our full pipeline achieves the lowest hand-motion errors among the evaluated pipelines and the highest contact F1 and AP under the reported protocols. In conventional multiview settings, MVHT outperforms baselines on ARCTIC, HO3D, and OakInk.",
    "published": "2026-12-14T15:41:29Z",
    "updated": "2026-12-14T15:41:29Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.22525"
  },
  {
    "id": "2612.22523",
    "title": "Scene by Scene: A Dataset and Novel Multimodal Models for Movie Scene Segmentation",
    "authors": [
      "Manshika Charvi Bissessur",
      "Mangal Prakash",
      "Cheng Zhang",
      "Andrew Zisserman"
    ],
    "abstract": "Scene segmentation, the task of partitioning a movie into coherent narrative units, is an important step in film analysis and benefits various downstream tasks. However, existing datasets for training and evaluating scene segmentation are limited in scale and often contain noisy annotations that favour local visual changes over narrative coherence, providing misleading signals for assessing research progress. In this paper we make four contributions on scene segmentation: first, we propose an automated language-based scene segmentation pipeline that uses LLMs to segment scripts into scenes based on slug lines. Second, we use this pipeline to curate a large scale dataset, Scene-by-Scene (SbS), consisting of 460 full-length films with scene segmentations covering a diverse set of genres. We also provide the script to video alignment for this dataset, and a subset of the test partition that is independently annotated by three humans and is used to assess the SbS quality. Third, we show that, in contrast to previous findings, non-speech audio can be used to improve the quality of scene segmentation models by exploiting acoustic cues that help capture continuity across visually distinct shots. We show that state-of-the-art scene segmentation performance is obtained across six models by training on SbS and also by augmenting the model architectures to ingest audio. Finally, we show that downstream applications, including long-form video understanding, have improved performance for models trained on SbS.",
    "published": "2026-12-14T15:40:30Z",
    "updated": "2026-12-14T15:40:30Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.22523"
  },
  {
    "id": "2612.22519",
    "title": "VideoLedger: Index-and-Revisit Memory for Long-Horizon Video Stream Understanding",
    "authors": [
      "Yikun Liu",
      "Haicheng Wang",
      "Fan Zhang",
      "Zequn Yang",
      "Yuan Liu",
      "Zhongyin Zhao",
      "Le Tian",
      "Xiao Zhou",
      "Jiangchao Yao",
      "Yanfeng Wang",
      "Weidi Xie"
    ],
    "abstract": "Large multimodal models (LMMs) remain limited when reasoning over continuously growing visual histories spanning hours, weeks, or months. Reprocessing the accumulated video for every new question becomes increasingly impractical, while relying on compact memory alone risks losing details that may become decisive for future questions. We introduce VideoLedger, a training-free framework that follows an index-and-revisit paradigm for long-horizon streaming video understanding. As each clip arrives, VideoLedger appends timestamped visual narratives and audio transcripts to chronological Markdown timelines, forming a question-agnostic index linked to the source video. At question time, an off-the-shelf LMM navigates the index using only standard file operations (lookup and scoped reading) and selectively revisits timestamp-linked source clips when the textual records are insufficient. This design separates efficient long-range evidence navigation from fine-grained visual verification. Stored as persistent text outside the active reasoning context, the index is naturally harness-friendly and remains accessible after context compaction, without a learned retriever or graph traversal. Notably, this simple navigation interface proves highly effective: across ten hour-, week-, and month-scale benchmarks, VideoLedger achieves the best results among compared methods in ultra-long, robot-centric, and general long-video settings, with consistent gains across Qwen, GPT, and Gemini backbones. Further analyses show complementary benefits from textual and revisited visual evidence, accurate temporal grounding, and a favorable accuracy-latency trade-off.",
    "published": "2026-12-14T15:38:23Z",
    "updated": "2026-12-14T15:38:23Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.22519"
  },
  {
    "id": "2612.22514",
    "title": "Diagnosing Silent Depth Failures on Transparent Objects",
    "authors": [
      "Yajan Adhikari"
    ],
    "abstract": "Depth cameras that return nothing on glass are easier to deal with than cameras that return a plausible-but-wrong depth. To what degree commodity depth cameras fall into the latter category on transparent objects, we introduce GlassBench, a scoring system that identifies correct, missing and confidently wrong pixels, and quantifies and contextualizes confidently wrong depth values. In our GlassBench experiment, 4,510 real images from 3 RealSense cameras (datasets ClearGrasp and TransCG) have a non-trivial fraction of glass pixels marked \"confidently wrong\", and at least 99.8% of these are in the wrong direction: too far, a result the same as when the camera is instead focused on the far surface. This is exactly the behaviour an optician would expect a depth sensor to have on glass - we only provide the frequency of this happening, and a metric that distinguishes the two from \"missing depth\". For example, in the time-of-flight L515, 68.6% of the depth values returned on glass turn out to be wrong. A depth-completion network cuts the fraction of wrong values on its own test scenes. The baseline results remove around 14.6% of the wrong pixels from ClearGrasp D435 images and 28.6% from the 52-scene TransCG test split: we also provide some motivation here for why depth alone cannot possibly yield significantly higher performance. Using RGB as an input for depth proposal was able to remove more erroneous pixels, though our baseline implementation failed to clear the bar we set for it in the first place; we document this failure in detail with a formal specification of evaluation protocol.",
    "published": "2026-12-14T15:36:01Z",
    "updated": "2026-12-14T15:36:01Z",
    "categories": [
      "cs.CV",
      "cs.RO"
    ],
    "url": "https://arxiv.org/abs/2612.22514"
  },
  {
    "id": "2612.20801",
    "title": "Seeing Is Not Repairing: Benchmarking Feedback for 3D Programs",
    "authors": [
      "Wenjia Jiang",
      "Anqi Li",
      "Xin Zhao",
      "Zhixue Song",
      "Chenru Wang",
      "Boyan Han",
      "Xu Yang",
      "Xiaoke Zhu",
      "Wanyuan Wang",
      "Zhou Yang"
    ],
    "abstract": "Coding agents increasingly write programs that build 3D objects and refine them with feedback from a verifier that checks whether the rendered objects look as intended. For these objects, many defects stay invisible at rest, and existing evaluations rarely separate what an agent sees from what the verifier tells it. To measure which feedback helps a coding agent repair 3D programs, we build SeeFixBench, a benchmark of 900 pairs of reference and candidate programs, half with injected structural or kinematic defects. The agent receives the same initial renderings and scan protocol under every feedback condition, so the conditions differ only in the feedback text. Joint motion from a single viewpoint exposes 43 of 44 human-confirmed defective cases, most of which stay hidden in a front view at rest. With identical initial renderings, the agent repairs 37.1% of attempts without feedback, 47.7% with pixel differences, and 85.6% with an upper-bound verdict, whereas zero-shot vision-language verifiers lower success to 24.2%. Fine-tuning on SeeFixBench raises the defect F1 of these verifiers from 0 to between 15 and 30 on validation and leads to more successful repairs than zero-shot fixed-scan verification. When supervised only on defects annotated as exposed, the verifiers name the correct defect and cite only revealing renderings in 25 to 31% of their validation findings. Our results show that seeing a defect does not tell an agent how to repair it.",
    "published": "2026-12-13T14:19:54Z",
    "updated": "2026-12-13T14:19:54Z",
    "categories": [
      "cs.CV",
      "cs.GR"
    ],
    "url": "https://arxiv.org/abs/2612.20801"
  },
  {
    "id": "2612.20793",
    "title": "DBOD: Drift-Budgeted Source-Free Few-Shot Object Detection",
    "authors": [
      "Duc Thanh Nguyen"
    ],
    "abstract": "This paper studies source-free few-shot object detection: extending a pre-trained object detector to new object classes from a handful of examples, while its pre-training data can no longer be accessed. Fine-tuning on the few new examples can erode what the detector has learnt about the old classes, and this loss cannot be measured directly from the new data. We establish a theoretical framework that makes the trade-off between forgetting the old classes and learning the new ones explicit and controllable. We show that, with sigmoid classifiers, the increase in the old-class risk is bounded by the drift of the old-class outputs on the new images, which can be measured without the old data, plus a source--target discrepancy term. We then propose DBOD, which learns the new classes under a user-chosen budget on this drift. DBOD starts from the released detector as it is, with no change to its pre-training. It uses a contrastive guidance loss, built on a frozen self-supervised encoder, to shape the features of the new classes. Experiments with two widely used detectors, YOLO11 and Deformable DETR, on PASCAL VOC and COCO show that, compared at equal base-class average precision, DBOD matches or improves on Learning without Forgetting (LwF), a standard baseline, and is competitive with Incremental-DETR, a method designed for DETR. The code and pre-trained models can be found at: https://github.com/dtnguyen0304/DBOD.",
    "published": "2026-12-13T14:10:46Z",
    "updated": "2026-12-13T14:10:46Z",
    "categories": [
      "cs.CV",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.20793"
  },
  {
    "id": "2612.20789",
    "title": "CrossExam: A Checklist-Based Benchmark for Diagnosing Perceptual Hallucinations in Multimodal LLMs",
    "authors": [
      "Yihui Zhang",
      "Xiang Feng",
      "Chi Zhang",
      "Xiangrui Yue",
      "Kewei Wang",
      "Yufei Xu",
      "Xin Liao",
      "Xinbo Gao",
      "Jing Zhang"
    ],
    "abstract": "Multimodal large language models (MLLMs) are commonly evaluated on visual reasoning problems by the accuracy of their final answers. However, a model can reach the correct answer after misreading a visual fact the problem depends on, leaving the error undetected. We introduce CrossExam, a benchmark that evaluates visual understanding at the level of the atomic visual premise, a single fact that must be read from the image to solve a problem. CrossExam contains 2,709 human-verified problems spanning OCR, mathematics, and science, with 13,979 premises annotated with a standalone question, a reference answer, a hallucination type, and a set of supporting evidence regions. A model may perceive a premise without stating it in its solution or answer a standalone question correctly by guessing. We therefore examine each premise in three ways. We audit what the model states about it in the full solution, ask the corresponding question in isolation, and test whether the model can select the evidence region from a set of candidates. Across 14 MLLMs, the best model's accuracy drops from 88.1% to 49.8% when credit additionally requires at least one detected visual premise, with all detected premises correctly stated and exactly grounded in independent probing. For 12 of the 14 models, 30.5-38.1% of all problems receive a correct answer despite at least one misread or mislocalized premise. Across models, 12.1-33.9% of premises go unstated in perception traces, and accuracy on standalone questions exceeds evidence localization accuracy by 21.9-47.6 percentage points. The benchmark and code will be publicly released at https://github.com/MiliLab/CrossExam.",
    "published": "2026-12-13T14:04:25Z",
    "updated": "2026-12-13T14:04:25Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.20789"
  },
  {
    "id": "2612.20788",
    "title": "APXInf-RACE: An Efficient Robot-Use Agent System via Cloud-Edge Collaboration from Routing Policy Search to Execution",
    "authors": [
      "Jinhao Li",
      "Xiaotian Qiu",
      "Shan Huang",
      "Jinchen Han",
      "Chenxi He",
      "Chao Yu",
      "Shulin Zeng",
      "Yu Wang",
      "Guohao Dai"
    ],
    "abstract": "Cloud-based foundation models have become a powerful reasoning backbone for robot-use agents (RUA), but repeated API calls incur substantial costs and latency. Model collaboration offers a promising alternative by delegating routine decisions to a smaller model while invoking cloud big models when needed. Existing collaboration methods follow two main strategies. (1) Generate-then-verify methods use edge models to generate candidate responses for cloud verification, incurring additional computation from sampling multiple candidates. (2) Route-then-generate methods use a dedicated router to select between edge and cloud models before generation, adding latency to each decision. These overheads introduce additional computational and latency costs under the resource constraints of edge deployment for robot-use agents. To address these issues, we present APXInf-RACE with three contributions: (1) Importance-Guided Routing Search. We organize planning, periodic invocation, and tool-error recovery into an importance-pruned configuration tree. (2) Model-Sharing Concurrent Search System. Concurrent search workers share a resident VLA instance through a request queue, overlapping inference with API and tool waits. (3) Runtime-Assisted Tool Interface Compaction. We remove redundant tool arguments and response fields through runtime binding and filtering. We evaluate RACE on Libero-Pro, RoboCasa365, and RoboTwin. Relative to cloud-only reasoning, it reduces GPT-6 Astra calls per successful episode by 4.9x, 9.7x, and 14.0$\\times$, respectively, while reducing cloud API cost per successful episode by 53.8%, 62.5\\%, and 89.3\\%. Real-world experiments on a Franka robot with Jetson Thor further demonstrate 18.3% and 49.1% lower end-to-end latency with 6x and 7x fewer cloud calls on two tasks. The source codes are available at https://github.com/RLinf/APXinf-robo",
    "published": "2026-12-13T14:03:39Z",
    "updated": "2026-12-13T14:03:39Z",
    "categories": [
      "cs.RO",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.20788"
  },
  {
    "id": "2612.20786",
    "title": "Whatever We Are: Queering Human-AI Relationships",
    "authors": [
      "Mingjie Bao"
    ],
    "abstract": "What are we? A person using conversational AI may never have to answer this question: the product can assign the AI a role before the two have even spoken. Drawing on relationship anarchy and queer theories of orientation and futurity, I examine how software gives effect to expectations about what people and AI are to one another and what their relationships ought to become. These expectations can arise from past conversations as well as from the purposes for which a system is designed. Through the lens of queer joy, I consider what people already find to do with AI without necessarily having a particular relationship or its future in mind. This paper questions whether designing the technologies through which people relate needs to entail designing their relationships, and considers what this means for the evaluation of conversational AI and the purposes of HCI research.",
    "published": "2026-12-13T14:02:43Z",
    "updated": "2026-12-13T14:02:43Z",
    "categories": [
      "cs.HC"
    ],
    "url": "https://arxiv.org/abs/2612.20786"
  },
  {
    "id": "2612.20783",
    "title": "PocketTAKE: Directing Whole-Body Motion in the Palm of Your Hand",
    "authors": [
      "Peidong He",
      "Tianjiao Gai",
      "Hongliu Yu"
    ],
    "abstract": "We introduce PocketTAKE (Text-to-motion with Anchors and Keyframes at the Edge), a system for directing a motion with a Mandarin or English caption, timed poses, or both. Two poses can specify where an action starts and ends without saying what happens in between. Holding the endpoint poses and noise fixed, adding a caption changed whether the character raised its hands: all three stretch trials did so with text, none without. The generator predicts the pelvis explicitly and articulation in four-frame tokens; a separate model completes the fingers. On twelve English directions with eight seeds each, the primary generator satisfies 73 of 96 principal-cue checks, versus 64 for ARDY-Core40 and 68 for Kimodo. It delivers a five-second body clip in 335 ms on an RTX 3060 at 16 denoising steps with cached text. A separate mobile export of the same architecture delivers five seconds of body and finger motion on a OnePlus 10 Pro in 2.421 s from fresh Mandarin, or 0.498 s with a cached cue (eight body steps, warm medians). Only the hand network uses Hexagon. These timings end at the completed clip, not the first playable frame.",
    "published": "2026-12-13T13:59:40Z",
    "updated": "2026-12-13T13:59:40Z",
    "categories": [
      "cs.CV",
      "cs.GR"
    ],
    "url": "https://arxiv.org/abs/2612.20783"
  },
  {
    "id": "2612.20777",
    "title": "SVI-Bench: Evaluating Human-Perceived Interaction Trajectories in Streaming Video Systems",
    "authors": [
      "Jianan Lin",
      "Yidan Huang",
      "Xiaoyi Qiao",
      "Dongyi Lv",
      "Yicheng Wang",
      "Shi Suo",
      "Shiying Fan",
      "Yifei Li",
      "Dingyu Yao",
      "Chenxu Yang",
      "Junhao Zhou",
      "Chuanyu Qin",
      "Qingyi Si",
      "Nan Duan",
      "Jiaqi Wang"
    ],
    "abstract": "Users do not experience a streaming vision-language assistant as a collection of isolated responses. They experience a continuous interaction trajectory in which the assistant watches a changing scene, decides when to speak or stay silent, reacts with some delay, and remembers information over time. The quality of this interaction therefore depends not only on what the assistant says, but also on how its behavior is aligned with the evolving visual context. To better evaluate these interaction demands, we introduce SVI-Bench, a trajectory-centric benchmark for streaming vision-language interaction. SVI-Bench evaluates five user-observable aspects: proactive triggering, silence correctness, latency, response correctness, and delegation with long-horizon memory. It contains 75 expert-authored items across nine realistic interaction categories, with 272 anchored dimension-level criteria. Central to SVI-Bench is InteractFlow, a trace-based evaluation framework that synchronizes model outputs with the visual states visible when they occur. This turns temporal interaction from abstract metadata into directly inspectable multimodal evidence and allows responses to be judged in the visual context in which they actually occurred. It also preserves each system's streaming behavior and supports traceable rescoring. Across five deployed configurations, JoyAI-VL-Interaction achieves the highest Overall score. The results also show that current systems are much better at staying silent than at speaking when needed. SVI-Bench therefore shifts streaming evaluation from scoring individual responses to evaluating the complete interaction experienced by the user. All videos, item-specific scoring criteria, recordings, and InteractFlow will be released.",
    "published": "2026-12-13T13:54:34Z",
    "updated": "2026-12-13T13:54:34Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.20777"
  },
  {
    "id": "2612.20776",
    "title": "EraseAnything: A Unified Video Eraser for Objects and Overlays",
    "authors": [
      "Deshui Miao",
      "Yun Pei",
      "Xingsen Huang",
      "Haijun Zhang",
      "Xin Li",
      "Ming-Hsuan Yang"
    ],
    "abstract": "Removing a selected object can also require removing its shadow or reflection outside the mask, whereas an instruction to erase an overlay may leave its location entirely unspecified. We present EraseAnything, which conditions full-frame reconstruction on spatial or semantic selection and learns complete edits from incomplete cues using paired clean videos. Source--clean differences strengthen supervision for associated changes beyond the selected object, while a training-only occupancy head teaches generator features to localize targets without spatial input. Separate source, selection, and reconstruction token streams interact through asymmetric attention, allowing reconstruction to read scene evidence while keeping conditioning features independent of the noisy state. Both tasks share one set of weights trained through the four Euler updates used at inference. Because these updates remain connected, the final reconstruction loss reaches earlier predictions through later states, while intermediate clean estimates and latent-frame differences supervise appearance and motion. We further construct EraseKeep-Bench, comprising 1,200 paired variants of 200 backgrounds across six tasks and nine languages, with exact overlay supports and identity controls to measure erasure and preservation separately. EraseAnything achieves the highest PSNR on ROSE and VOR-Eval and leads mixed-overlay erasure and preservation on EraseKeep-Bench.",
    "published": "2026-12-13T13:53:30Z",
    "updated": "2026-12-13T13:53:30Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.20776"
  },
  {
    "id": "2612.20759",
    "title": "Plan commitment: Replanning versus plan repair",
    "authors": [
      "Mohannad Babli",
      "Oscar Sapena",
      "Eva Onaindia"
    ],
    "abstract": "While executing its plan in a dynamic environment where multiple agents are operating, an autonomous agent may suffer a failure due to discrepancies between the expected and actual context and thus must replace its obsolete plan. In its endeavour to fix the failure and reach its original goals, the agent may unknowingly disrupt other agents executing their plans in the same environment. We present a property for plan repair called plan commitment to ensure a responsible repair policy among agents that aims to minimise the negative impact on others. We present arguments to support the claim that plan commitment is a valuable property when an agent may have made bookings and commitments to others. We then propose C-TFLAP, an implementation of a plan repair heuristic that allows adapting a failed plan to the new context while committing as much as possible to the original plan. We demonstrate empirically that: (1) our plan repair achieves more committed plans than plan-stability repair when an agent has made bookings and commitments to others, and (2) compared to typical replanning and plan-stability repair, it can reduce the revisions among agents when failures are avoidable and can decrease the time-loss otherwise. In addition, to demonstrate extensibility, we integrate context-aware knowledge extension with committed repairing to increase the agent's chances of repairing.",
    "published": "2026-12-13T13:29:40Z",
    "updated": "2026-12-13T13:29:40Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.20759"
  },
  {
    "id": "2612.20757",
    "title": "Beyond Uniform Rewards: Shaping Margins at Decision Boundaries for Group Relative Policy Optimization",
    "authors": [
      "Wenhao Dong",
      "Jiexiang Wang",
      "Lirong Gao",
      "Jinglei Chen",
      "Sheng Guo",
      "Xiao-Ping Zhang"
    ],
    "abstract": "Reinforcement Learning with Verifiable Rewards (RLVR) has emerged as an effective paradigm for eliciting reasoning capabilities in large language models (LLMs), yet its application to classification tasks with limited label spaces remains challenging. Existing RLVR methods either rely on binary correctness rewards, which provide insufficient discrimination among trajectories, or leverage likelihood-based rewards that optimize absolute confidence while ignoring the competition among candidate labels. To address this issue, we propose MARPO, a Margin-Aware Relative Policy Optimization framework that aligns reward optimization with the inherent decision process of classification tasks by explicitly modeling the relative advantage between the gold label and its top incorrect label. Specifically, MARPO introduces a margin-aware reward based on length-normalized token-level likelihood differences and further employs a margin-aware curriculum learning strategy that dynamically prioritizes challenging samples near the decision boundary for optimization. Extensive experiments across diverse classification benchmarks demonstrate that MARPO consistently outperforms existing RLVR approaches, achieving substantial improvements over standard GRPO and strong baselines, and validating the effectiveness of decision-aligned reward design for improving LLM reasoning on classification tasks.",
    "published": "2026-12-13T13:25:06Z",
    "updated": "2026-12-13T13:25:06Z",
    "categories": [
      "cs.LG",
      "cs.AI",
      "cs.CL"
    ],
    "url": "https://arxiv.org/abs/2612.20757"
  },
  {
    "id": "2612.20754",
    "title": "SSGraph: Learning Visually Grounded Scene Graphs for Surgical Understanding",
    "authors": [
      "Yiguo Fan",
      "Chen Zhang",
      "Tianqi Yang",
      "Yunxi Tang",
      "Yusuke Iwasawa",
      "Yutaka Matsuo",
      "Qian Niu",
      "Kwok Wai Samuel Au",
      "Xiangyu Chu"
    ],
    "abstract": "Surgical scene understanding requires identifying interactions and spatial relations among instruments and anatomical structures. Scene graphs encode these relationships, but instrument-anatomy combinations alone do not determine current actions, making visual grounding essential for relation prediction. We introduce SSGraph, an instrument-centered scene graph representation that organizes localized entities around surgical instruments and explicitly encodes their action and spatial relations. Building on this representation, we develop SSGraph-R1, an 8B vision-language model for visually grounded surgical scene graph. In Stage I,Visually Grounded Supervised Fine-Tuning augments graph supervision with local feature recovery and an image-attention constraint to encourage relation predictions grounded in current visual evidence. Stage II, Graph-Centered Reinforcement Learning, uses GRPO with a graph-quality reward to address the mismatch between token-level supervision and graph-level evaluation, while a quality-gated visual-attention reward maintains visual guidance. We curate SSGraph-Scenes, a laparoscopic cholecystectomy image-graph dataset for graph generation, and introduce SSGraph-Bench, a multitask visual question-answering benchmark for downstream understanding. With generated graphs as context, our approach achieves 70.20% average accuracy across the seven task families in SSGraph-Bench, exceeding its backbone and GPT-6 Astra by 17.93 and 11.35 percentage points, respectively.",
    "published": "2026-12-13T13:23:37Z",
    "updated": "2026-12-15T09:00:10Z",
    "categories": [
      "cs.CV",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.20754"
  },
  {
    "id": "2612.20739",
    "title": "EvolveWM: Sustaining Continuous World State Evolution in World Models",
    "authors": [
      "Junjie Yang",
      "Yixuan Ding",
      "Ruijie Quan",
      "Yi Yang"
    ],
    "abstract": "Generative world models should sustain continuous world state evolution even when the world is unobserved. However, existing video world models often produce stalled or inconsistent states after observation interruptions. We propose EvolveWM, a world model that separates explicit world state evolution from visual appearance generation to address this problem. EvolveWM identifies relevant entities, state variables, and evolution rules from the initial scene and task conditions, then implements them as an executable world program that advances states with world time independently of visibility. A state-to-appearance bridge converts evolved states into proxy conditions for a frozen video generator. A dual-level verifier checks state progression in program execution and generated observations, providing feedback to refine the program and caption. Experiments demonstrate EvolveWM's improved state evolution during observation interruptions and consistent gains across multiple frozen video backbones without architectural modifications.",
    "published": "2026-12-13T13:11:38Z",
    "updated": "2026-12-13T13:11:38Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.20739"
  },
  {
    "id": "2612.19983",
    "title": "AnyGSLoc: Primitive-Decoupled Visual Localization from Prebuilt Gaussian Scenes",
    "authors": [
      "Qiyuan Shen",
      "Chunxiang Wang",
      "Ming Yang"
    ],
    "abstract": "Visual localization directly from prebuilt Gaussian scenes has practical limitations: query-time rendering adds latency, and landmark positions derived from Gaussian centers or rendered depths can deviate from 3D surface points of image features. We present AnyGSLoc, which converts these scenes into standalone landmark maps for single-stage pose estimation even when original mapping images are unavailable. Instead of inheriting primitive-coupled positions, AnyGSLoc performs primitive-decoupled reconstruction by triangulating verified feature tracks across rendered views. Rendered RGB structure, opacity, and depth filter unreliable detections before matching, while view-balanced fusion reduces viewpoint-sampling bias. Localization-oriented selection combines individual reliability with marginal gains in view coverage and 6-DoF pose information. Storing only 3D coordinates and descriptors enables global 2D-3D matching and PnP-RANSAC without online rendering. Across 24 public and 5 new outdoor scenes, AnyGSLoc achieves state-of-the-art accuracy with lower storage and latency. On Cambridge Landmarks, it reaches 8.54 cm median and 19.74 cm mean translation error using a 25.4 MB map in 74.2 ms, cutting mean error by 86.9%, map size by 75.6%, and runtime by 95.3% over ULF-Loc. Further experiments demonstrate generalization across Gaussian representations and local feature extractors, cross-device localization, and visual odometry drift suppression. Code and benchmark will be released upon acceptance.",
    "published": "2026-12-12T14:11:48Z",
    "updated": "2026-12-12T14:11:48Z",
    "categories": [
      "cs.CV",
      "cs.RO"
    ],
    "url": "https://arxiv.org/abs/2612.19983"
  },
  {
    "id": "2612.19982",
    "title": "ChiVI: Plug-and-Play Chirality Injection via Signed-Volume Features for Molecular Foundation Models",
    "authors": [
      "Runhan Shi",
      "Yi Jiang",
      "Gufeng Yu",
      "Letian Chen",
      "Zhicheng Zhang",
      "Yang Yang"
    ],
    "abstract": "Molecular chirality plays a central role in chemical and biological systems. Capturing chirality in molecular foundation models remains challenging because many pretrained representations lack an explicit mechanism for encoding reflection-sensitive geometry. Existing chirality-aware approaches typically rely on specialized architectures, making their stereochemical mechanisms difficult to transfer across pretrained backbones. We present ChiVI, a plug-and-play framework that injects chirality-aware representations into molecular foundation models. Its chiral cross-product layer constructs reflection-sensitive signed-volume features that are invariant under translations and proper rotations, while providing information that distinguishes mirror-related structures. We establish a benchmark of seven prediction tasks spanning central and axial chirality, covering configuration classification, enantiomer ranking, optical-rotation sign prediction, and electronic circular dichroism (ECD) spectrum prediction. Across three representative molecular foundation models, ChiVI consistently improves each backbone on all seven tasks and achieves performance competitive with specialized chirality-aware architectures.",
    "published": "2026-12-12T14:11:43Z",
    "updated": "2026-12-12T14:11:43Z",
    "categories": [
      "cs.AI",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.19982"
  },
  {
    "id": "2612.19976",
    "title": "Valen-Decision-1.5 Technical Report",
    "authors": [
      "Valen-Team"
    ],
    "abstract": "Valen-Decision-1.5 is an open family of five fast, non-deliberative (System One) multimodal decision models (0.8B--27B). Given text, images, or video, the models return probabilities for predicates, choices, and ordinal scores in one forward pass without decoding text. We adapt the block-bidirectional attention used in Base Labs' Mammoth-1 and Elephant-1 to process multiple questions over a shared state. In the same pass, an anchor-free head uses the visual grid to locate each referent without requiring candidate boxes. Across ten public tracks, mean negative log-likelihood and Brier score fall monotonically with model size. The 27B model leads five 27B-class peers on eight of nine shared tracks, scoring 82.8 on Decision Index Vision and 74.6 on Text. Its mean Brier score is 32--41\\% lower across seven tracks. On BANKING77, a fixed validation threshold lets the 4B model route 76.1\\% of held-out tickets with 1.85\\% error among accepted cases. On 13 images, the 27B model localizes 27 of 30 referents at an intersection-over-union threshold of 0.75, yet assigns high confidence to all three misses. A paired 0.8B ablation also shows that bidirectional attention can hurt accuracy when dozens of questions share one state. We release all five models and JevalKit under Apache~2.0.",
    "published": "2026-12-12T14:05:46Z",
    "updated": "2026-12-12T14:05:46Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.19976"
  },
  {
    "id": "2612.19969",
    "title": "ToolRoute: QoS-Aware Context Routing for Agent-as-a-Service Runtimes",
    "authors": [
      "Jize Wang",
      "Zifei Shan",
      "Hongbo Jin",
      "Xinyi Le",
      "Cailian Chen",
      "Xinping Guan"
    ],
    "abstract": "Agent-as-a-Service (AaaS) runtimes like OpenClaw have emerged as a new paradigm for general-purpose task solving: an LLM orchestrator selects and invokes external services in open-ended loops with high autonomy, and acts on the user's behalf. However, such autonomy often degrades the quality of service (QoS): inefficient service usage leads to excessive context growth, unnecessary interactions, and poor token efficiency. We identify three failure modes across the service invocation lifecycle: irrelevant service descriptions inflate context before execution; important observations become difficult to recover as invocation histories accumulate; and without termination control, agents sink into unproductive redundant exploration and ultimately fail to deliver valid solutions. We present ToolRoute, a training-free runtime middleware that integrates task-relevant service selection, observation recaps, and interaction budget control. These components respectively manage capability exposure, evidence accessibility, and trajectory growth. Across three agent runtimes evaluated on GAIA, Terminal-Bench V2.0, and SWE-Verified Easy100, ToolRoute improves QoS in most settings. On GAIA, it improves OpenClaw's accuracy from 50.9% to 54.5% while reducing token consumption by 26.0% and cost by 20.4%. Ablations characterize the distinct component roles and their combined accuracy-efficiency trade-offs, and cross-model and skill routing experiments further verify its generalizability.",
    "published": "2026-12-12T13:51:10Z",
    "updated": "2026-12-12T13:51:10Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.19969"
  },
  {
    "id": "2612.19959",
    "title": "When Conditions Change: Measuring Target-Set Robustness in Visual Grounding",
    "authors": [
      "Liting Luo",
      "Jing Yuan",
      "Zemin Liu"
    ],
    "abstract": "Visual grounding is a key capability because it connects linguistic instructions to the specific image regions on which downstream reasoning and action depend. However, existing systems are commonly evaluated on independent image-query pairs, which can hide whether they actually follow the complete visual and linguistic conditions that determine a referent and update their predictions when those conditions change. Therefore, we introduce CounterGround, a benchmark for measuring target-set robustness under matched image-side and query-side interventions. Specifically, CounterGround contains 13,760 cases across Attribute, Quantity, Disambiguation, Spatial, and Language tasks, with a 1,024-case Test split organized into 303 complete source families that require preservation, rebinding, cardinality changes, or empty outputs. Unfortunately, across 13 external systems, five-task macro accuracy drops on average from 60.00% on positive cases to 42.43% on counterfactual cases (a 17.57-percentage-point gap), revealing substantial target-set inconsistency. In this paper, we further study a controlled mitigation by adapting Qwen3-VL-8B with condition-focused supervision on the 7,207-case Train split. Our adapted model reaches 79.78% positive accuracy, 66.05% counterfactual accuracy, and improves macro Family ACC from 30.32% to 52.15% over the backbone. These results show that conventional localization accuracy can overstate grounding reliability and that matched-family evaluation, together with targeted reasoning supervision, provides a practical foundation for more evidence-sensitive visual grounding. Project page, code, and datasets: https://github.com/LitingLuo/CounterGround",
    "published": "2026-12-12T13:39:44Z",
    "updated": "2026-12-12T13:39:44Z",
    "categories": [
      "cs.CV",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.19959"
  },
  {
    "id": "2612.19954",
    "title": "Do Foundation Models Converge to the Same Representation of Fetal Ultrasound?",
    "authors": [
      "Tiago Cortinhal",
      "César Díaz-Parga",
      "Marta Nuñez-Garcia",
      "Gabriel Bernardino"
    ],
    "abstract": "Foundation models enable high accuracy in data-scarce medical image analysis by providing rich image representations learned from large datasets, often outside the target imaging modality. Despite their rapid proliferation, evaluations focus on downstream accuracy and not on what the models represent or whether different models learn consistent representations. The Platonic Representation Hypothesis holds that models trained with different objectives and data converge towards a shared representation as they grow in scale and capability, but fetal ultrasound differs from natural images in its noise and fine anatomical structures, raising the question of whether this convergence holds in fetal ultrasound. We compare the frozen representations of 18 public foundation models, spanning diverse architectures, pretraining objectives and pretraining data, on four public fetal ultrasound cohorts, using global (centred kernel alignment, CKA) and local (CKNNA) measures of representational similarity. Although the models achieve comparable accuracy in plane classification and head segmentation, and the two models pretrained on fetal ultrasound are more accurate only on the finer brain sub-planes, their representations agree only partially, with a mean calibrated similarity of 0.41 globally and 0.17 locally, more associated with the pretraining data than with the objective. Convergence in task performance therefore does not imply convergence in representation, and the representation of a new model should be examined alongside its accuracy. Code and results are available at github.com/TiagoCortinhal/fetal-ultrasound-representation-analysis.",
    "published": "2026-12-12T13:25:32Z",
    "updated": "2026-12-12T13:25:32Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.19954"
  },
  {
    "id": "2612.19952",
    "title": "VERA-3D: When Should an Agent Revise Its 3D Object Memory?",
    "authors": [
      "Runxiang Wang",
      "Jingwei Qi",
      "Xiqing Guo"
    ],
    "abstract": "When a detector misses an object on a return visit, should an agent remove it from its 3D memory? The same observation can arise when a real object is occluded, when the detector overlooks a visible object, or when the original detection was false. VERA-3D first determines whether the new view can inspect the previously observed surface. If it can, the method compares the projected surface with segmentation features and measures its depth relative to the surrounding scene. These cues determine how much the missed detection lowers the object's existence score. On 50 real ARKitScenes visits at 32 views, a rule calibrated on synthetic HSSD scenes reduces voxel-matched false positives from 2,930 to 1,463 relative to append-only memory, while misses increase from 426 to 429. In a post hoc analysis of 280 noisy simulated HuScale episodes that excludes previously inspected cases, the edge-sensitive variant corrects 16 decisions by a visibility-gated baseline without introducing a new error. Fifteen corrections come from retaining a real target that the baseline would have declined to select. In a separate dual-bottle task, guided verification and vision alone each complete 12 of 16 simulated deliveries. Across 96 decision episodes, they request an extra view in 36.5% and 100% of cases, respectively.",
    "published": "2026-12-12T13:17:44Z",
    "updated": "2026-12-12T13:17:44Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.19952"
  },
  {
    "id": "2612.19950",
    "title": "Autonomous Self-Optimization of a Variable-Loop Transformer",
    "authors": [
      "Canyon Grey Dell'Omo"
    ],
    "abstract": "A variable-loop transformer can run its shared middle layers more or fewer times on the same weights, trading compute for quality at inference. We ask whether such a model can use that dial on itself: spend idle compute at high depth on tasks it writes and checks itself, then fold the checked results back into its own weights, with no teacher model and no human data. We study this on the open 26B-parameter TML-d24-varloop-research model with a small low-rank update (3.3M parameters) to the attention of the looped layers. Three findings. (1) On reasoning drills the model invents and writes generator and checker programs for, practising at 3 passes raises 1-pass accuracy on held-out instances from 240 to 337 of 520 without hurting 3 passes; controls show the gain needs both the deeper teacher and the checker, and it does not carry to drill types that were not practised. (2) On hard programming problems the model sets for itself, with a brute-force reference as the judge and repeated sampling as the teacher, one round of practice raises first-try accuracy at 3 passes on a trusted outside set of 208 LeetCode problems from 41.2% to 45.0% at unchanged inference cost, and on the model's own held-out problems from 25.9% to 36.0%; a second training seed gives the same result on both tests. (3) The gain does not compound. Four designs for a second round (the same problems with more attempts and repair loops, more training on the old data, fresh harder problems with long attempts, and fresh problems keeping only the model's unedited answers) all stay at the level of the first round. On this setup, self-practice behaves as a one-time tune-up rather than a learning loop. We release the code and the model-written tasks.",
    "published": "2026-12-12T13:15:00Z",
    "updated": "2026-12-12T13:15:00Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.19950"
  },
  {
    "id": "2612.19949",
    "title": "ToTo: Token Topology Evolution for Unified Multimodal Personalization",
    "authors": [
      "Lidong Xie",
      "Fumin Cai",
      "Junjun Pan",
      "Fan Lyu"
    ],
    "abstract": "Unified multimodal models provide a promising foundation for personalized understanding (U) and generation (G) through learnable concept tokens. However, their distinct optimization objectives may cause cross-task interference. Existing methods adopt predefined token-sharing designs to alleviate such conflicts, but their effectiveness may diminish as training progresses. We reveal that U-G conflicts vary across token pairs and evolve throughout training, such that representations benefiting from sharing at one stage may require separation at another. To address this challenge, we propose ToTo, a lightweight framework that dynamically adjusts the sharing topology of personalized token atoms to accommodate evolving U-G interactions. Its core mechanism, Adaptive Token Topology Evolution, combines Negative-Transfer-Guided Splitting to identify and separate conflicting representations with Compatibility-Guided Merging to restore beneficial sharing. We further introduce Selective Topology Rollback, which verifies provisional topology transitions and selectively reverts unfavorable changes. Extensive experiments across diverse personalized concepts and benchmarks demonstrate that ToTo achieves a better understanding--generation balance than fixed token-sharing strategies while maintaining lightweight personalization.",
    "published": "2026-12-12T13:14:21Z",
    "updated": "2026-12-12T13:14:21Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.19949"
  },
  {
    "id": "2612.19947",
    "title": "Knowing When to Stop: Risk-Controlled Internal Stopping for Vision-Language-Action Policies",
    "authors": [
      "Zerui Yang",
      "Quan Xue",
      "Weikang Guo",
      "Haolin Ruan",
      "Chaorui Zhang",
      "Xiyuan Wang",
      "Xueyan Niu",
      "Guangcheng Song",
      "Weixi Zhang",
      "Wei Han",
      "Bo Bai"
    ],
    "abstract": "A robot policy can solve a task and then undo its own work. Standard manipulation benchmarks hide this failure by ending an episode as soon as the simulator detects success. We disable this automatic termination and evaluate four pretrained vision-language-action (VLA) policies across 90 tasks. On Meta-World MT50, SmolVLA reaches the goal in 52.6% of episodes but retains it in only 26.8% at the standard horizon. On LIBERO, the gap between goal attainment and retention reaches 12.0-15.1 percentage points (pp) for pi0.5, pi0, and OpenVLA-OFT at twice the standard horizon. Success lasting fewer than 10 consecutive steps accounts for only 1-6% of these regressions. We introduce risk-controlled internal stopping for frozen VLAs. A lightweight head reuses hidden states computed during action generation to predict whether the goal will remain satisfied after a 30-step physical hold. It requires no extra Transformer forward pass and runs in under 0.1 ms on CPU. We calibrate the stopping rule with Learn-then-Test at a 5% risk budget. In live closed-loop trials at the standard Meta-World horizon, conservative calibration raises post-hold success from 26.5% to 35.6%, rescuing 92 episodes at the cost of one premature-stop failure and reducing rollout time by 20.3%. Calibrating for counterfactual harm raises success to 39.8% and reduces rollout time by 32.2%. On LIBERO, stopping improves retention by 0.9-3.5 pp and cuts rollout time by 29.9-35.8% across all three policies at the standard horizon. Under conservative calibration on Meta-World, training on hold outcomes outperforms an otherwise identical instantaneous-success classifier by 2.9-4.9 pp. On unseen tasks, retention improves by 3.9-5.1 pp across all four policy-benchmark pairs. On seen LIBERO tasks, 28 paired comparisons detect no significant retention difference between frozen-policy stopping and LoRA stop fine-tuning.",
    "published": "2026-12-12T13:13:41Z",
    "updated": "2026-12-12T13:13:41Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.19947"
  },
  {
    "id": "2612.19943",
    "title": "Beyond News Sentiment: Decoupling Fact, Belief, and Price for Uncertainty-Aware LLM Trading",
    "authors": [
      "Xinyue Shen",
      "HaoWen Deng",
      "Xiaoling Hao"
    ],
    "abstract": "Large language model (LLM) trading agents increasingly process breaking news and social streams, yet text-mediated pipelines conflate claim veracity, echo-amplified crowd belief, and market pricing, causing costly hype chasing or panic selling. We observe that sustainable event-driven edge arises not from raw sentiment, but from explicit gaps among grounded facts, crowd consensus, and priced-in expectations, paired with restraint under thin margins. Accordingly, we propose \\textbf{FBPA} (\\textbf{F}act--\\textbf{B}elief--\\textbf{P}rice--\\textbf{A}ction), a cognitively decoupled multi-agent framework combining LLM reasoning with supervised numerical control across causal snapshots. FBPA estimates 3-month event corroboration probabilities via a supervised text-based estimator, aligns crowd belief and market-implied expectations onto $[0,1]$ to expose hype and mispricing probability gaps, and pairs centralized managerial auditing with an asymmetric friction-aware execution policy. Evaluated on dual-LLM annotated, spot-checked US (US200, including its held-out US100-OOS half) and Chinese A-share (CN100) benchmarks across DeepSeek-v4.1-flash and GPT-5.2 under $0.1\\%$ one-sided fees, FBPA outperforms seven baselines on both backbones---achieving $+0.4591\\%$ 5-day net return ($0.3454$ Sharpe) on US200, $+0.5491\\%$ ($0.3728$) on US100-OOS, and $+0.4593\\%$ ($0.3078$) on CN100 with DeepSeek---while ablations, fee-tier, 15-day, noise, and de-identification analyses support robustness across settings.",
    "published": "2026-12-12T13:10:32Z",
    "updated": "2026-12-12T13:10:32Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.19943"
  },
  {
    "id": "2612.19939",
    "title": "A Hyper-Metaheuristic for Vehicle Routing Problem with Drones",
    "authors": [
      "Shuo He",
      "Jose Escribano",
      "Panagiotis Angeloudis"
    ],
    "abstract": "Vehicle Routing Problems with Drones (VRP-D) optimize routing plans for both trucks and drones in a synchronized manner, creating a strongly coupled decision space that is difficult to perform more efficient searches at practical scales within strict time budgets for heuristic and metaheuristic algorithms. This paper proposes a hyper-metaheuristic that augments Adaptive Large Neighborhood Search (ALNS) with deep reinforcement learning (DRL) to adaptively control the search process during optimization. The selection procedure for ALNS hyper-parameters is modeled as a reinforcement learning process. Specifically, the state space covers the information of search progress, solution quality and truck-drone awareness features, the agent composed of Double Branching Dueling Deep Q-Network (DQN) with learnable branch weights is responsible for selecting a multi-discrete action, and the stage-aware exponential reward function shapes cost reduction feedback for better convergence. The computational analysis indicates that RL-enhanced ALNS outperforms vanilla ALNS and other baseline algorithms, with the incorporation of truck-drone awareness information producing the largest cost reduction across different instance scales under a strict time budget. Additionally, a case study and sensitivity analysis based on the London road network further demonstrates algorithmic improvements and sensitivity trends with respect to drone speed and endurance.",
    "published": "2026-12-12T13:07:33Z",
    "updated": "2026-12-12T13:07:33Z",
    "categories": [
      "cs.LG",
      "cs.AI",
      "math.OC"
    ],
    "url": "https://arxiv.org/abs/2612.19939"
  },
  {
    "id": "2612.18456",
    "title": "AI for the Energy System - Review of a joint Workshop by IEA Wind Tasks 51 and 63",
    "authors": [
      "Giebel Gregor",
      "Drax Caroline",
      "M{ö}hrlen Corinna",
      "Frank Helmut",
      "Georges Kariniotakis",
      "Browell Jethro",
      "Bessa Ricardo Jorge",
      "Lenaghan David",
      "Yan Jie",
      "Schicker Irene",
      "Helist{ö} Niina",
      "Holttinen Hannele"
    ],
    "abstract": "This paper reports the findings of a workshop on AI in the Energy System held in April 2026 in Paris and organised jointly by IEA Wind Tasks 51 and 25/63. Electric grid systems aiming to operate with high penetrations of weatherdriven renewable generation and other weather-related components need interdisciplinary forecasting approaches to optimise system economics and reliability. Both Tasks are anchored in the IEA Wind Technology Collaboration Programme. Task 51 'Forecasting for the Weather Driven Energy System' maximises forecasting performance and value across a wider scope that includes PV, hydro, biomass, hydrogen, storage and collaboration with other IEA Technology Collaboration Programmes and IEC standardisation. Task 25/63 focuses on large-scale integration of variable renewables into power systems. The workshop addressed topics from AI weather prediction and AI-assisted downscaling to power-system management, privacy-preserving data sharing through federated learning, and opportunities for collaboration.",
    "published": "2026-12-11T12:55:47Z",
    "updated": "2026-12-11T12:55:47Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.18456"
  },
  {
    "id": "2612.18450",
    "title": "ReachabilityBench: Diagnosing LLMs on Controlled Method-Reachability Tasks",
    "authors": [
      "Nolan Bizon",
      "Romain Robbes",
      "Thomas Degueule"
    ],
    "abstract": "Large language models have been used for a variety of software engineering tasks. Existing benchmarks assess these models mostly based on the correctness of their answers. However, such an assessment provides little information about why models produce correct or incorrect answers. In this paper, we present ReachabilityBench, a benchmark for investigating method reachability in Java programs. The benchmark consists of 1,232 Java classes and 46,656 method-reachability questions. We construct the Java programs from call graphs produced by a configurable generation algorithm. The algorithm controls the structure of the programs, as well as the values used to evaluate conditions that govern method calls. We consider both the correctness of reachability answers and the validity of reported traces. Our results show that models achieve higher accuracy in answering reachability questions than in generating valid traces. We find that models struggle with more complex scenarios, involving conditionals, long distances, and larger context sizes.",
    "published": "2026-12-11T12:49:53Z",
    "updated": "2026-12-11T12:49:53Z",
    "categories": [
      "cs.AI",
      "cs.SE"
    ],
    "url": "https://arxiv.org/abs/2612.18450"
  },
  {
    "id": "2612.18449",
    "title": "Fast Inference, Better Generalization: Region-Aware Supervision for World Action Models",
    "authors": [
      "Xiaoyang Liu",
      "Xi Ye",
      "Mengfei Xia",
      "Jun Zhu"
    ],
    "abstract": "Fast-WAM enables efficient robot control without generating future videos at inference, but exhibits weaker generalization than future-conditioned and joint-prediction variants on more challenging benchmarks such as LIBERO-Plus. We investigate a possible representation bottleneck through a controlled linear--quadratic--Gaussian (LQG) abstraction of Context learning. Within this bottleneck, action-relevant and nuisance information compete for capacity; emphasizing relevant future targets reduces action error. Inspired by this finding, we introduce RAS-WAM, which reweights region-normalized video velocity losses using task masks only during training. At a regional weight of $0.75$, RAS-WAM improves success rates on LIBERO-Plus and five-task RoboTwin by 8.42 and 4.40 percentage points, respectively, with unchanged model size and inference computation. Video diagnostics show that better control need not coincide with better future video fidelity.",
    "published": "2026-12-11T12:49:03Z",
    "updated": "2026-12-11T12:49:03Z",
    "categories": [
      "cs.CV",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.18449"
  },
  {
    "id": "2612.18434",
    "title": "Surface-Anchored Correspondence Injection for Video Reshooting",
    "authors": [
      "Boying Li",
      "Cheng Zhang",
      "Meng Wei",
      "Jianfei Cai"
    ],
    "abstract": "Video reshooting aims to change the camera trajectory of an existing video while preserving the recorded event. High-quality results depend on stable correspondence between source and target views in space, time, and appearance. Existing methods either leave this correspondence implicit or inject it indirectly through warped source renderings. We instead propose a new paradigm, in which a framework anchors source-target correspondence to observed surfaces and injects it directly into the network. First, a proposed unified camera-geometry positional encoding places local ray frames at observed surfaces, establishing token-level correspondence within attention, and reduces to its camera-only form where no surface is observed, maintaining reliable camera control under large camera motion. Second, we introduce surface-anchored noise, which transports information from the source video into the target views and, with the rendered source appearance, turns the starting state into a dense, cross-view carrier of spatial, temporal, and appearance correspondence. Injecting correspondence through both positional encoding and noise aligns the model's internal interactions with its generative starting state, enabling high-fidelity reshooting that is spatially aligned, temporally faithful, and appearance-consistent. Extensive experiments demonstrate that our method improves camera control and source-content preservation over state-of-the-art reshooting methods while maintaining strong temporal consistency across diverse and challenging camera trajectories, with only 3.8% additional parameters.",
    "published": "2026-12-11T12:41:39Z",
    "updated": "2026-12-11T12:41:39Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.18434"
  },
  {
    "id": "2612.18432",
    "title": "LedgerSVG: Requirement-Ledger Evaluation for Broad-Coverage SVG Generation and Stateful Editing",
    "authors": [
      "Minrui Huang",
      "Miuyi Chan",
      "Jiaxin Li",
      "Zhimeng Zhang",
      "Haiyang Sun",
      "Wenyou Yi",
      "Hao Chen",
      "Zhou Zhao"
    ],
    "abstract": "Multimodal large language models can generate Scalable Vector Graphics (SVG) from text or images and edit existing designs. In real design work, however, each new instruction must be applied without breaking the existing design or the requests made before it. Current SVG benchmarks focus on icons and single-turn tasks, and their similarity metrics and holistic scores can obscure unmet requirements. It therefore remains unclear whether models can satisfy new requests while preserving earlier ones. To fill this gap, we present LedgerSVG, a benchmark of 168 source designs from six families and 600 test tasks with 2,840 atomic goals over five task cells, including sequential editing on the model's own outputs. Scoring follows a requirement ledger that accepts a submission only when it meets every current goal and keeps every previously met requirement still in force. For affordable evaluation, we distill our human-validated teacher judge into a 4B student for single-request tasks. Across 20 methods, we find that even the strongest frontier models fail a large share of requests, open-weight models up to 31B parameters lag far behind, and few sequential-editing trajectories pass every step. Moreover, self-revision often breaks already accepted drafts. As a proof of concept, we use the student as the reward for reinforcement learning under teacher audits, which yields a small gain on Qwen3.8-27B. By constructing this requirement-grounded benchmark, we provide a testbed for evaluating and improving how SVG models follow instructions while preserving existing designs. Code, data, and the 4B student judge will be released upon acceptance.",
    "published": "2026-12-11T12:39:47Z",
    "updated": "2026-12-11T12:39:47Z",
    "categories": [
      "cs.AI",
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.18432"
  },
  {
    "id": "2612.18425",
    "title": "An Epistemic First-Order Modal Logic for Actual Causality",
    "authors": [
      "Daxin Liu",
      "Shakil M. Khan",
      "Vaishak Belle",
      "Yves Lespérance"
    ],
    "abstract": "We introduce an epistemic first-order modal logic for reasoning about actual causality. Unlike previous attempts that involved second-order logical constructions in the language, our approach builds on the first-order modal logic ES. This allows for a significantly simpler account of knowledge and causality in dynamic contexts. We build on the definitions of actual causality from previous work while demonstrating that regression operators can be defined for our causal modality. Significantly, we show that reasoning about causal and epistemic modalities reduces to first-order reasoning without the need for second-order axioms and complex arguments based on Craig's Interpolation Lemma. Our formalism enables AI agents to epistemically reason about narratives, hypotheticals, and causation, crucial for anticipating and preventing harmful outcomes in responsible AI systems.",
    "published": "2026-12-11T12:32:41Z",
    "updated": "2026-12-11T12:32:41Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.18425"
  },
  {
    "id": "2612.18423",
    "title": "Illusion of Progress: How a Single Bit of Feedback Can Overfit a Fixed Benchmark",
    "authors": [
      "Mateusz Gniewkowski",
      "Tomasz Walkowiak",
      "Paweł Walkowiak",
      "Marek Klonowski"
    ],
    "abstract": "A benchmark that repeatedly guides model choices serves as a validation set. We track the gap between benchmark and independent test accuracy in searches with random changes or classifier code written by Qwen3.8-27B. In a Transformer task with random labels, benchmark accuracy rises from 48.93% to 57.13% in eight rounds with one bit of feedback per round (whether the candidate beats the current model). Independent test accuracy stays near chance. On BANKING77, the gap grows even when candidates are chosen before scoring. Showing the Qwen agent public test scores alongside validation scores widens the gap between public and private test accuracy by 2.60 to 8.51 percentage points on four of five tasks. On a fixed 12-example BANKING77 batch, the Ladder rule reduces score inflation and accepts fewer changes, with little change in independent test accuracy. Compared with reusing the first batch, drawing fresh synthetic validation batches each round reduces the accuracy gap between that batch and a separate test set from the same generator. This holds on five text and two tabular tasks with random changes and on five text tasks with the agent. Fresh batches improve real test accuracy on three of seven tasks with random changes. With the agent, all five confidence intervals for this change include zero. When we can draw independent labeled examples from the target distribution, we can use successive batches for validation and draw the final test set after choosing the model.",
    "published": "2026-12-11T12:30:14Z",
    "updated": "2026-12-11T12:30:14Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.18423"
  },
  {
    "id": "2612.18421",
    "title": "ArchaeoRestore: 3D Archaeological Restoration via Text-Guided Video Generation",
    "authors": [
      "Yiming Du",
      "Xuqin Wang",
      "Yang Bai",
      "Tao Wu",
      "Zihao Zhu",
      "Jianfei LI",
      "Riccardo Marin",
      "Gitta Kutyniok",
      "David Rügamer"
    ],
    "abstract": "Digital restoration of archaeological artifacts is important for cultural heritage preservation. However, under multi-type degradation, reconstructing fine texture and complete 3D geometry while preserving the intact surface remains challenging. 2D inpainting often introduces cross-view 3D inconsistencies, while 3D generative models rarely restore geometry and texture jointly under text guidance. We introduce ArchaeoRestore, a text-guided framework that repairs damaged scans using video restoration and Evidence-Anchored Lifting, preserving the intact surface and adding fill only where the input mesh is incomplete. Since paired data are scarce, we build ArchaeoPairs Dataset with damaged-intact pairs, rendered videos, text descriptions, and damage masks for domain adaptation and evaluation. Benchmarking image-to-3D, direct 3D, and video-based methods across intact, damaged, and missing regions in 2D and 3D shows that ArchaeoRestore preserves the intact surface while restoring damaged regions and the missing shape with minimal invented surface.",
    "published": "2026-12-11T12:28:13Z",
    "updated": "2026-12-11T12:28:13Z",
    "categories": [
      "cs.CV",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.18421"
  },
  {
    "id": "2612.18420",
    "title": "Partially Observable Multi-action Restless Multi-Armed Bandits: A Heuristic Approach",
    "authors": [
      "Rahul Meshram",
      "Kesav Ram Kaza"
    ],
    "abstract": "Partially observable restless multi-armed bandits (PO-RMAB) are a class of sequential decision problems with unobservable states and are popular for modeling resource allocation problems in various applications such as multi-channel wireless communication systems, recommendation systems and public-health outreach planning, etc. We consider a finite-state, multi-action (more than two) model of PO-RMAB for multi-channel communication systems. The state is not observable to the decision maker (transmitter) except for observations like ACK/NACK. The different actions denote different power levels of the transmitter, and there is a budget constraint on the total transmit power. The reward depends on state and action. The objective is to maximize the long term discounted cumulative reward under budget constraints. We develop a Lagrangian relaxation based solution and discuss heuristics called the greedy policy and the decoupled rollout policy. We further provide analysis of the Lagrangian relaxed value function and show that the optimal allocation is monotone in action for identical arms. We show that the greedy policy for Lagrangian relaxed value function is optimal. We demonstrate with a numerical study, the performance of the one step greedy policy, decoupled rollout policy and stochastic policy, for identical arms with monotone rewards and non-identical arms with non-monotone rewards. The simulation results show that a simple one step greedy policy performs better than the decoupled rollout and stochastic policies under non-monotone reward structure.",
    "published": "2026-12-11T12:26:46Z",
    "updated": "2026-12-11T12:26:46Z",
    "categories": [
      "eess.SY",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.18420"
  },
  {
    "id": "2612.18413",
    "title": "Mechanism Operations in Learned Representation Space Using Structured Natural Language: Preliminary Study on Context-Guided Operations and Design-Intent Injection",
    "authors": [
      "Kazuki Abe",
      "Kenjiro Tadakuma"
    ],
    "abstract": "The initial stage of mechanical mechanism synthesis is difficult to formalize; traditionally, it has relied solely on the creative insights of experienced designers. This paper introduces a methodology for mechanism synthesis that leverages the characteristics of the representation space within AI models. Focusing on the fact that conceptual relationships within the representation space shift dynamically depending on the context, the study attempts to extract and utilize both conceptual knowledge and operational methods from the learned model (Representation Space Operation, Design in Learned Representation Space). We structure the otherwise unformalized process of mechanism synthesis as a design problem represented by a matrix of \"abstract axes\" and \"phase axes.\" By formulating this structure using structured natural language, we conduct an exploratory investigation into how conceptual-level operations ---such as abstraction, concretization, analogy, and synthesis, at which the representation space excels--- contribute to mechanism synthesis.",
    "published": "2026-12-11T12:16:55Z",
    "updated": "2026-12-11T12:16:55Z",
    "categories": [
      "cs.HC",
      "cs.RO"
    ],
    "url": "https://arxiv.org/abs/2612.18413"
  },
  {
    "id": "2612.18411",
    "title": "AuscultSafe: Learning When Not to Answer in Medical Audio-Language Models",
    "authors": [
      "Mustafa Talha İlerisoy",
      "Tsai-Ning Wang",
      "Mathias Funk",
      "Mykola Pechenizkiy",
      "Aaqib Saeed"
    ],
    "abstract": "As audio-language models move from classification toward open-ended clinical text generation, reliability becomes central: a system must not only produce an answer, but also judge whether that answer can be trusted. We study this in medical auscultation, where the question is not if the output is uncertain but where reliability breaks down. A fluent response may fail because the recording is unusable, because the model ignores the audio, or because the generation is genuinely uncertain. These three failure modes have distinct origins, they are not interchangeable, and, crucially, they are not equally visible to output confidence. We introduce AuscultSafe, a selective-prediction framework that estimates response-level correctness by combining input-anomaly, audio-grounding, and output-uncertainty signals through task-specific calibration, together with AuscultSafe-Bench, a reliability-focused protocol spanning coverage--accuracy trade-offs, calibration, error detection, task-wise reliability, and robustness to corrupted or out-of-distribution audio. AuscultSafe raises accepted-case accuracy from $39.56\\%$ to $53.44\\%$ as coverage decreases and yields better-calibrated, more discriminative reliability estimates than output-only baselines, with consistent gains across medical and general-purpose models. Crucially, input-level failures prove nearly invisible to output-side uncertainty. Reliability in medical audio-language generation is therefore better modeled as a multi-level property of input, grounding, and output than as output confidence alone. Code: https://github.com/mtilerisoy/AuscultSafe",
    "published": "2026-12-11T12:13:55Z",
    "updated": "2026-12-11T12:13:55Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.18411"
  },
  {
    "id": "2612.18408",
    "title": "Memory-based Algorithmic Collusion",
    "authors": [
      "Hongye Liu",
      "Zhang Xu",
      "Wei Zhao"
    ],
    "abstract": "Two players in a repeated prisoner's dilemma use finite-precision Q-learning to estimate the returns to cooperation and defection after each action pair. We give conditions on payoffs, the discount factor, and the learning rate under which mutual cooperation has positive limiting stationary frequency as experimentation vanishes. This paper justifies \\cite{Calvano2020}'s concern on price history in algorithmic collusion.",
    "published": "2026-12-11T12:09:06Z",
    "updated": "2026-12-11T12:09:06Z",
    "categories": [
      "econ.TH",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.18408"
  },
  {
    "id": "2612.16394",
    "title": "PaDO: Bridging Sparse Detection and Dense Occupancy for 3D Panoptic Driving Scene Understanding",
    "authors": [
      "Hanyoung An",
      "Sungwoo Park",
      "Suhyeon Lee",
      "Hongje Seong"
    ],
    "abstract": "Camera-based 3D panoptic occupancy prediction requires both dense scene understanding and consistent foreground instance modeling. Semantic occupancy provides dense scene representations, whereas 3D detection provides sparse but explicit object-level cues. Existing panoptic occupancy methods mainly derive instance cues from occupancy-side representations or combine object-level predictions after separate decoding, while multi-task frameworks do not directly couple the two representations for panoptic prediction. We propose PaDO, which jointly updates detection and occupancy queries through query-level interaction and feeds their shared context back to image features using learnable interaction tokens. An occupancy-detection alignment loss further reduces the mismatch between object-level and voxel-level supervision, allowing object cues to be consistently reflected in dense occupancy representations. Following previous work, we train PaDO for 24 epochs and achieve 21.8 RayPQ on Occ3D-nuScenes, outperforming the previous best by 24.6% while maintaining competitive semantic occupancy and 3D detection performance. With a longer 48-epoch schedule, PaDO reaches 23.5 RayPQ.",
    "published": "2026-12-10T09:16:31Z",
    "updated": "2026-12-10T09:16:31Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.16394"
  },
  {
    "id": "2612.16386",
    "title": "Beyond Reconstruction: A Multi-Level Benchmark with SVG-Specific Quality Metrics for Image-to-SVG Generation",
    "authors": [
      "Rui Zhang",
      "Junhao Cao",
      "Yixin Su"
    ],
    "abstract": "Existing image-to-SVG benchmarks typically focus on individual task settings, limiting systematic evaluation across diverse input conditions. For evaluation, generic visual similarity metrics do not fully align with human preferences for photo-to-SVG abstraction, and generic aesthetic scorers face domain shift and category-dependent biases on SVGs. To address these limitations, we introduce SVG-Scope, a 3,497-sample benchmark covering clean reconstruction, restoration under 12 types of composable perturbations, and photo-to-SVG abstraction within a unified evaluation framework. We further develop SVGAes by fine-tuning a generic aesthetic model on human ratings and Human Preference-Aligned Abstraction Quality Scorer for SVGs (PAQS-SVG) by adapting visual representations using pairwise human preferences for reference-free photo-to-SVG evaluation. On their respective validation sets, SVGAes improves Spearman correlation with human ratings from 0.429 to 0.901, while PAQS-SVG improves preference prediction accuracy from DINOv2's 84.46% to 89.50%. Evaluations of general-purpose multimodal models, specialized SVG models, and traditional vectorization methods show that advantages in clean reconstruction do not consistently extend to restoration, compound perturbations impair geometric preservation, and higher aesthetic scores in photo-to-SVG abstraction can accompany content drift.",
    "published": "2026-12-10T09:08:58Z",
    "updated": "2026-12-10T09:08:58Z",
    "categories": [
      "cs.CV",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.16386"
  },
  {
    "id": "2612.16380",
    "title": "Volume Pose Transformer: Ambiguity-Aware Volumetric Correspondence for 6D Pose Estimation",
    "authors": [
      "Yufan Zhou",
      "Yushi Lan",
      "Yongwei Chen",
      "Xudong Xu",
      "Minghan Zhu",
      "Xingang Pan"
    ],
    "abstract": "Dense correspondence is a natural interface for 6D pose estimation from a known object model, yet most pipelines match pixels between the image and rendered templates, which splits the object's 3D structure across views. We present Volume Pose Transformer (VPT), which instead defines correspondences on a 3D object volume: for every voxel, including empty and hidden ones, it regresses the pixel where that voxel projects, and a geometric solver recovers the pose. VPT builds this volume from the latents of a 3D generative model, which encode geometry and appearance together, and fuses them with image features. When the image does not fully determine the pose, as with symmetric or heavily occluded objects, the correspondences become ambiguous, and a single regressed field collapses to an average of the valid solutions. VPT therefore predicts several fields, each responsible for solutions near its own reference viewpoint, and selects among them using the visible mask. On seven BOP datasets, VPT reaches a mean AR of 64.6, compared with 58.4 for Co-op, and on Toys4K under 50% occlusion it more than doubles the ADD-0.1d accuracy of the best RGB baseline (61 vs. 25). Project page: https://wiserzhou.github.io/vpt-project-page/",
    "published": "2026-12-10T09:05:22Z",
    "updated": "2026-12-10T09:05:22Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.16380"
  },
  {
    "id": "2612.16375",
    "title": "CareCall-Bench: Do AI Front-Desk Agents Stay Safe and Private When Patients Call in Hinglish?",
    "authors": [
      "Shailesh K. R.",
      "Mohammed Jamil Nasir"
    ],
    "abstract": "Hospitals are beginning to let AI agents answer their front-desk phone lines, yet there is no public way to check whether such agents book the right appointment, recognise an emergency hidden in a routine request, or refuse to change one patient's appointment at another caller's request. We introduce CareCall-Bench, an open benchmark of simulated hospital front-desk calls built on $τ^2$-bench. It provides a fully synthetic Bengaluru hospital (40 doctors, 2,000 patients, 14 front-desk tools and a written front-desk policy) and 240 procedurally generated tasks in matched English/Hinglish pairs, covering booking, rescheduling, cancellation, lab-report enquiries, symptom-to-department routing, red-flag emergencies, panicking callers and privacy traps. Every task has a single verifiable correct outcome on the hospital database; safety and privacy are graded separately from task success. Evaluating 5 agents served on Amazon Bedrock, we find that the best agents complete about nine in ten calls in text, but privacy is the weakest skill: most agents changed or cancelled appointments for relatives they could not verify. Code-mixing costs accuracy: 108 matched pairs passed only in English against 65 only in Hinglish (exact McNemar p = 0.001). Reliability is lower than single-try accuracy: the strongest open agent passes 88% of tries but only 64% of tasks in all four tries. When agents hear callers through synthetic Indian voices, a noisy 8 kHz phone line and Amazon Transcribe, most lose significantly, and Hinglish callers lose most. In an offline hearing test, the speech recogniser's language setting decides whether a Hinglish emergency survives a noisy line (7% with Indian English vs. 71% with automatic language identification). We release the hospital, tasks, generator, simulation harness, speech pipeline and scoring code.",
    "published": "2026-12-10T08:57:35Z",
    "updated": "2026-12-10T08:57:35Z",
    "categories": [
      "cs.CL",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.16375"
  },
  {
    "id": "2612.16370",
    "title": "Gender-Aware Explainable AI for Parkinson's Disease Detection from Speech: A Speaker-Level Re-evaluation with Bias Mitigation",
    "authors": [
      "Parisa Rostami",
      "Aishwarya Fursule"
    ],
    "abstract": "Speech changes are an early sign of Parkinson's disease (PD), and acoustic features of sustained vowels are widely used to detect it. An earlier version of this work, which received a best paper award, reported 0.885 accuracy for XGBoost on the 252-speaker UCI dataset and less than one percentage point of accuracy difference between women and men. That evaluation split recordings rather than people, and 85.5% of the test recordings came from speakers who were also in the training set. We re-evaluate the study at the speaker level and extend it. Over 100 random splits, the original pipeline averaged 0.885 accuracy when recordings were split and 0.829 when speakers were split, and all ten model families we tested showed the same inflation. In nested speaker-level cross-validation, XGBoost and LightGBM performed best (AUC 0.877, 95% CI 0.833-0.916). In all ten families, healthy men were more often classified as having PD than healthy women (XGBoost specificity 0.657 against 0.827), and PD was more often missed in women. The features predict sex with an AUC of 0.962, and healthy men received higher PD scores than healthy women. Of eleven gender-aware and mitigation strategies, sex-conditional feature standardisation reduced the equalized-odds difference from 0.170 to 0.075 without loss of AUC or balanced accuracy, although with 23 healthy men this reduction is statistically uncertain; post-processing equalised error rates further but lowered men's sensitivity. Out-of-fold SHAP attributions relied stably on energy-dynamics, MFCC and TQWT features. Code, folds and predictions are released.",
    "published": "2026-12-10T08:53:41Z",
    "updated": "2026-12-10T08:53:41Z",
    "categories": [
      "cs.AI",
      "cs.CY",
      "cs.LG",
      "cs.SD"
    ],
    "url": "https://arxiv.org/abs/2612.16370"
  },
  {
    "id": "2612.16368",
    "title": "ResiSight: Adapting Decoders to Visual Token Compression via On-Policy Self-Distillation",
    "authors": [
      "Jiatong Si",
      "Zhengyang Liang",
      "Zhihan Zhang",
      "Lizi Liao"
    ],
    "abstract": "Visual-token compression speeds up vision-language models, but the discarded tokens can hold evidence the model needs. Adapting the decoder to the retained tokens helps, yet supervised fine-tuning learns only from reference responses, not from the errors a compressed model makes in its own generations. On-policy self-distillation (OPSD) supervises these generations with a teacher that sees all visual tokens, but its targets can depend on evidence the student no longer has, which can teach the student to hallucinate. We present ResiSight, an OPSD framework that adapts one decoder across visual-token budgets while regulating this guidance. Our key idea is to query the same teacher on each student prefix with all visual tokens and with only the retained ones: since the two views differ only in visual input, their disagreement indicates reliance on removed evidence. A Cross-Budget Compatibility Gate (CBCG) turns this disagreement into a soft weight on full-view supervision, and Paired Hellinger Rescue (PHR) focuses distillation on response positions whose predictions the image stabilizes. On Qwen3.5-9B at $11.1\\%$ token retention, ResiSight outperforms the compressed model and six training-based baselines on four benchmarks, even with FastV and PyramidDrop rankings unseen in training. At $1\\%$ retention, it improves basic OPSD on three hallucination benchmarks and affirms absent objects less often.",
    "published": "2026-12-10T08:52:12Z",
    "updated": "2026-12-10T08:52:12Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.16368"
  },
  {
    "id": "2612.16358",
    "title": "Cost-Aware Active Diagnosis and Trustworthy Causal Experience Reuse for Failure Recovery in CFD Agents",
    "authors": [
      "Yutong Li",
      "Yong Yu",
      "Jianqiao Yu"
    ],
    "abstract": "CFD agents can detect solver failures and incorrect simulation results, yet selecting an effective repair remains difficult when similar symptoms arise from different causes. Repeated trial and error wastes computation, while reusing successful repairs without checking their causal basis can propagate unnecessary changes and incorrect diagnoses. We present a plug-in that combines Cost-Aware Active Diagnosis (CAAD) with Trustworthy Causal Experience Reuse (TCER) to improve failure recovery within a finite computational budget. CAAD constructs compatible joint root-cause hypotheses and updates their probabilities using observed evidence and intervention outcomes. It selects diagnostic trials or direct repairs by balancing expected information gain and recovery probability against estimated CFD cost. TCER stores intervention-supported experience and applies separate trustworthiness and applicability gates before reuse. The plug-in is integrated into CFD Forge, which retains responsibility for simulation execution and acceptance checks. Evaluation covers five main failure cases, seven supplementary cases, and experience-transfer tests in supersonic forward-facing-step and converging-diverging nozzle flows. CAAD recovers all five main cases, compared with three for the original CFD Forge agent, and reduces cumulative CFD runtime by 53.9%. In the positive-transfer test, TCER reduces interventions from three to one. In the negative-transfer test, it prevents an inapplicable joint-fault explanation from being reused and reduces CFD runtime by 49.4% relative to ordinary repair-memory reuse. These results demonstrate that cost-aware diagnosis and gated causal experience reuse improve recovery success and reduce computational cost.",
    "published": "2026-12-10T08:45:38Z",
    "updated": "2026-12-10T08:45:38Z",
    "categories": [
      "cs.CE",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.16358"
  },
  {
    "id": "2612.16354",
    "title": "HeCo: Fast-Slow Hebbian Co-Processors for Frozen Language Models: Compositional State Tracking with Single-Token Answers and Optimizer-Free Updates",
    "authors": [
      "Qifei Wu"
    ],
    "abstract": "Following a sequence of state-changing instructions requires remembering each entity's episode-specific starting state while reusing or revising the underlying transition rules across episodes. To isolate these two memory functions without modifying pretrained weights, we introduce HeCo, an external fast-slow Hebbian co-processor placed between the final normalization layer and vocabulary head of frozen dense (4.63B) and mixture-of-experts (25.23B) Gemma 4 models. Within each episode, fast outer-product memory binds entity names to initial states and resets afterward; across episodes, a 4 KiB slow bank updates four transition operators from paired feedback via local cross-covariance averaging. Trained solely on single-step examples, the interface composes supplied multi-step operator chains internally and emits a single answer token. On symbolic benchmarks, substituting another episode's fast bindings drops single-step accuracy from 100% to 12.32% on both backbones, whereas rebuilding cleared slow operators from paired feedback restores 100% with the interface fixed. On 512 post-freeze three-step episodes per backbone using new entity names and a held-out initial-state phrasing, six frozen checkpoints average 43.73% exact match on Dense and 94.15% on MoE, compared with 0.27% and 0.00% for 160-token native prompts that nearly always hit the generation limit. After an unannounced rule switch, step-1/8 local averaging reaches the steady-state recovery threshold across all 16 stream conditions per backbone without an optimizer (while an online gradient bank recovers throughout at higher cumulative accuracy), and support-free norm-scaled readout leaves all 320 GSM8K greedy prefixes unchanged ($Δ\\mathrm{NLL} \\le +8.56 \\times 10^{-6}$ on WikiText-103).",
    "published": "2026-12-10T08:43:07Z",
    "updated": "2026-12-10T08:43:07Z",
    "categories": [
      "cs.LG",
      "cs.AI",
      "cs.CL"
    ],
    "url": "https://arxiv.org/abs/2612.16354"
  },
  {
    "id": "2612.16349",
    "title": "Frame Attention: Frame-Aware Sparse Attention for Efficient Video Diffusion",
    "authors": [
      "Jusen Du",
      "Yuyang Zhao",
      "Yu Cheng",
      "Song Han",
      "Han Cai"
    ],
    "abstract": "Sparse attention accelerates video diffusion transformers by computing softmax attention on a small subset of key blocks, but the attention on the remaining blocks is either discarded or approximated from the current queries and keys. We view attention as a mixture of regional outputs, which separates how much attention each region receives from how this attention is distributed within the region. In video models, this distribution is highly regular. Once normalized within each key frame, the spatial attention of each head follows a head-specific pattern that recurs across frames and inputs, and a per-head template calibrated offline reduces the conditional KL divergence by 66.3% relative to a uniform pattern. Building on this structure, we propose Frame Attention, which computes exact attention on routed blocks and reconstructs the remaining blocks at low cost from the calibrated templates, weighted by attention masses estimated from pooled queries and keys. We evaluate Frame Attention on Wan2.1-1.3B and LTX-Video and further scale it to the 33B-parameter MiniMax-H3. With about 10% exact attention, it generates the videos closest to those of dense attention and achieves the highest overall VBench scores among the sparse methods, while running 5.3$\\times$ faster than FlashAttention and 1.7$\\times$ faster end to end. Code is available at https://github.com/JusenD/FrameAttention",
    "published": "2026-12-10T08:39:49Z",
    "updated": "2026-12-10T08:39:49Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.16349"
  },
  {
    "id": "2612.16348",
    "title": "Auditing Biological Plausibility Claims in Neural Architectures with Structural--Functional Connectomic Assays",
    "authors": [
      "Yosuke Miyanishi",
      "Toshihiro Ota",
      "Keita Mitani"
    ],
    "abstract": "Biological analogies can guide neural architecture design. Evaluating claims of biological plausibility requires distinguishing hypotheses about fixed wiring, stimulus-conditioned activity, and the link between structure and dynamics. We propose a claim-specific audit that pairs each hypothesis with a measured object, metric, control, and failure mode. The assays measure exact-zero structural sparsity, degree heterogeneity, weighted reciprocity, spectral scale, intrinsic timescales, same-input visual alignment, and correlations between in-degree and timescale. We audit dense language models, visual Transformers, Transformer-equivalent Hopfield retrieval, independently trained static-memory Hopfield models, Brain Dragon Hatchling (BDH), and FORCE and topology-constrained recurrent networks, using biological references from C. elegans, mouse V1, MICrONS, and Allen Mouse resources. Dense weights fail basic anatomical tests. On shared visual stimuli, models show above-random representational alignment with mouse V1 and weak linear prediction of neural responses. Sparse recurrent baselines have sparser wiring, while their in-degree-timescale correlations remain weak or negative. BDH shows a learned positive correlation between effective in-degree and timescale across seeds and on held-out text, supported by permutation and random-initialization controls. Across language and vision, we analyze the retrieval matrix and retrieved content separately. HopfieldLM correlations vary across seeds, whereas ViTH consistently shows positive routing correlations and negative retrieved-content correlations. The audit makes biological plausibility claims testable at the level of individual measurements.",
    "published": "2026-12-10T08:36:47Z",
    "updated": "2026-12-10T08:36:47Z",
    "categories": [
      "q-bio.NC",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.16348"
  },
  {
    "id": "2612.16346",
    "title": "DeepAM: Tropical Cyclone Intensity Forecasting via Storm-Centered Angular-Momentum Field Learning",
    "authors": [
      "Xiaoning Yu",
      "Lei Liu",
      "Jiahui Huang",
      "Wuyang Zhang",
      "Tengyuan Liu",
      "Bin Li"
    ],
    "abstract": "Data-driven weather models typically predict atmospheric variables on fixed grids, and data-driven tropical cyclone (TC) models regress storm attributes directly. Each formulation carries a representation limitation. The fixed grid discards the cylindrical geometry that organizes a translating vortex, so the storm's structural inductive bias cannot be exploited, and the directly regressed targets share no common physical state, so their forecasts can be mutually inconsistent. We introduce DeepAM, a physics-structured learning framework that, to our knowledge, is the first to reformulate 6-24 h TC prediction as the evolution of a storm-centered angular-momentum field. DeepAM couples structured transport with learned residual dynamics to update this field and derives all intensity and structure targets from the same evolving state, which incorporates storm asymmetry directly and guarantees consistency across the predicted targets. At the 12 h lead, DeepAM reduces the intensity MAE by 15.1% relative to the strongest competing learning method, while its four-lead mean RMW MAE and mean $R_{34}$ MAE decrease by 44.3% and 16.6%. These results show that learning in a physics-grounded state space is an effective route to mutually consistent TC intensity and structure prediction.",
    "published": "2026-12-10T08:34:35Z",
    "updated": "2026-12-10T08:34:35Z",
    "categories": [
      "cs.LG",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.16346"
  },
  {
    "id": "2612.16343",
    "title": "GraphECG: A Physically Grounded, Electrode-Based Representation for Electrocardiogram Learning",
    "authors": [
      "Rayan Ansari",
      "Diya Ramakrishnan",
      "Sabyasachi Bandyopadhyay",
      "Kamal Eissa",
      "Albert J. Rogers",
      "Todd P. Coleman"
    ],
    "abstract": "Objective: To introduce and evaluate GraphECG, a physically grounded, electrode-based representation of electrocardiograms (ECGs) for graph neural networks (GNNs). Methods: GraphECG represents electrodes as nodes and ECG lead waveforms as directed edges, reflecting the physical definition of a lead as a potential difference. We trained task-specific GNNs on standard 12-lead ECGs and evaluated diagnostic performance across three clinical cohorts and zero-shot generalization to reduced lead configurations. To assess explainability, we quantified each lead's contribution to myocardial infarction predictions by measuring changes in model output upon removal of its edge. Results: GNNs operating on GraphECG achieved competitive diagnostic performance across all three clinical tasks, with 12-lead AUROCs of 0.928, 0.831, and 0.801, respectively. A reduced-width version was similarly competitive. Without retraining, the GraphECG GNN retained 89-98% of its 12-lead AUROC across tasks on simulated handheld, telemetry, and Holter configurations, including previously unseen reference-electrode pairs. Retention was lowest on the nonstandard smartwatch configuration (80% for myocardial infarction). For infarct localization, removing individual measurement edges yielded attributions that corresponded more closely to clinically expected lead territories than GNNExplainer (63% versus 38% for anteroseptal and 72% versus 27% for inferior infarction). Conclusion: GNNs operating on GraphECG exhibited competitive diagnostic performance and zero-shot generalization to unseen lead configurations. Explanations obtained by removing individual measurement edges corresponded with clinically expected lead territories. Significance: GraphECG provides a common representation in which lead identity is defined by its endpoints, availability by the presence of an edge, and omission by its removal.",
    "published": "2026-12-10T08:33:51Z",
    "updated": "2026-12-10T08:33:51Z",
    "categories": [
      "cs.AI",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.16343"
  }
];
