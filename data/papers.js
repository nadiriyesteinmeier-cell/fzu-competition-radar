window.PAPER_DATA_UPDATED_AT = "2026-12-30";
window.PAPER_ITEMS = [
  {
    "id": "2612.47191",
    "title": "PreciseGen: Enabling Precise Image Generation and Editing in Unified Multimodal Models",
    "authors": [
      "Yawen Luo",
      "Nanxuan Zhao",
      "Ziwen Chen",
      "Difan Liu",
      "Haitian Zheng",
      "Krishna Kumar Singh",
      "Yiran Xu",
      "Tianfan Xue"
    ],
    "abstract": "Existing unified multimodal models (UMMs) struggle with fine-grained image generation and editing, such as multi-object composition and precise spatial manipulation. This limitation mainly stems from an internal capability disconnect: although the understanding tower exhibits strong visual grounding and planning, UMMs lack an effective mechanism to transfer these priors to the generation tower for precise synthesis. To bridge this gap, we propose PreciseGen, a Plan-and-Execute framework where the understanding tower constructs an explicit object-level plan of bounding box coordinates and captions to guide visual token generation. Since the generation tower struggles to directly interpret and follow textual coordinates, we introduce two coarse-to-fine designs to faithfully execute this plan. First, Region-Aware Routing Attention routes each object caption solely to visual tokens within its planned box during joint attention, enabling token-level localization. Second, since visual tokens are downsampled patches, boundary tokens mix inside and outside pixels, leaving exact box edges ambiguous under token-level routing. Boundary-Aligned RoPE therefore shifts the RoPE position indices of these boundary tokens to the box edges when attending to their corresponding object caption, injecting precise boundary information for sub-token alignment. Notably, both designs require no additional trainable parameters or modules. Furthermore, we construct PreciseGen360K, a high-quality dataset providing bounding boxes and descriptions for individual objects in generation and target objects in editing. Extensive experiments demonstrate that PreciseGen significantly boosts fine-grained visual synthesis in UMMs, paving the way for highly controllable and interactive generation systems. Code and dataset are available on our project page: https://luo0207.github.io/PreciseGen/",
    "published": "2026-12-29T18:59:57Z",
    "updated": "2026-12-29T18:59:57Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.47191"
  },
  {
    "id": "2612.47188",
    "title": "Imagine a World with an Evolving Panoramic Memory",
    "authors": [
      "Sibo Wu",
      "Binbin Huang",
      "Shenhan Qian",
      "Huachen Gao",
      "Anpei Chen"
    ],
    "abstract": "We present GenFusion360, a method that generates and progressively revises explorable 3D scenes through an evolving panoramic memory. This memory consists of a compact set of panoramas at distinct camera centers, preserving image-space appearance across rounds while providing broad coverage, parallax, and complementary visibility. Given unposed perspective photographs, a feed-forward model reconstructs an initial scene, whose renderings guide a diffusion model to jointly generate the panoramas. As exploration proceeds, the diffusion model jointly revises relevant panoramas and generates additional ones, allowing existing and new content to be coordinated. New input images, whether captured or edited, guide revisions to the relevant scene memory, while the retained memory provides appearance context. The same reconstruction model converts the panoramic memory into an explorable 3D Gaussian scene in a feed-forward pass. Experiments demonstrate improved novel-view quality and scene coverage, and correction of generated content when new observations arrive.",
    "published": "2026-12-29T18:59:44Z",
    "updated": "2026-12-29T18:59:44Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.47188"
  },
  {
    "id": "2612.47187",
    "title": "Bridging Perceptual and Analytic Dynamics via Function Alignment",
    "authors": [
      "Yuxuan Wu",
      "Gus Xia"
    ],
    "abstract": "Human modeling of complex processes often involves multiple representations that capture different aspects of the same underlying reality. Information available in one representation can help us predict how another will evolve. Many approaches exploit this relationship by mapping the representations into a shared space and predicting their evolution with a single model. Yet the predictive functions best suited to these representations may differ considerably in their structure and inductive biases. We study how to preserve these functions while sharing information across representations. We consider two temporally paired representations of a physical process: high-dimensional perceptual observations and analytic states that capture physical regularities. We learn the perceptual dynamics from data and specify the analytic dynamics through explicit rules. We propose bidirectional function alignment, coupling the two predictors through independently trained adapters. Each adapter allows one predictor to use the other's history to correct errors it would otherwise make in isolation. Given an initial sequence of paired observations and states, the two predictors generate their respective trajectories without further observations. Each prediction then becomes part of the history on which both predictors rely. We analyze when a shared feature space constrains joint prediction and how errors propagate through this feedback loop. Across four settings ranging from controlled simulations to real-world storm nowcasting, the aligned predictors achieve lower mean and final-step errors in both domains than two unified baselines. By disabling each direction in turn, we show that a predictor can benefit from the corrections it supplies. We call for a broader view of multimodal alignment that encompasses both the representations of a process and the functions that predict its evolution.",
    "published": "2026-12-29T18:59:37Z",
    "updated": "2026-12-29T18:59:37Z",
    "categories": [
      "cs.LG",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.47187"
  },
  {
    "id": "2612.47186",
    "title": "WorldBind: Surfel-Anchored Memory for Persistent World Generation",
    "authors": [
      "Zijie Wu",
      "Wenbo Hu",
      "Wangbo Yu",
      "Kunhao Liu",
      "Menghan Xia",
      "Ying Shan",
      "Xiang Bai"
    ],
    "abstract": "Generating persistent scenes across viewpoint changes in video world models requires memory that can reliably consolidate generated observations. Existing explicit 3D memories associate surfaces by noisy 3D proximity and suffer from false splits/merges and in-place overwriting, whereas retrieval-based memories lack consistent 3D surface alignment across novel views and accumulate drifted revisit observations that contaminate future rollouts. We present WorldBind, a video world model equipped with a hybrid surfel-anchored memory that couples explicit 3D surfel geometry with historical keyframe textures. Rather than relying on metric 3D alignment, our approach tracks surface correspondences in 2D space, updates 3D surfel geometry only when multi-view rays are consistent, and anchors appearance to trusted earlier keyframes, which are backward-warped through surfel depth to synthesize geometrically aligned conditioning views. Across controlled memory corruptions, multi-cycle revisits, and long-horizon roaming benchmarks, WorldBind suppresses closed-loop drift, maintains a compact memory footprint, and outperforms existing explicit 3D and retrieval-based systems.",
    "published": "2026-12-29T18:59:33Z",
    "updated": "2026-12-29T18:59:33Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.47186"
  },
  {
    "id": "2612.47170",
    "title": "Selection Regret: Validating Automatic Evaluators for Robot Policies",
    "authors": [
      "Dongda Li",
      "Senem Velipasalar"
    ],
    "abstract": "Automatic evaluators choose which robot policy to deploy, yet they are validated by rank correlation with real-robot success over three to eight policies. A rank correlation does not say whether the evaluator's top pick is the best policy or what a wrong pick costs. We introduce a decision-level audit. It reports the pick, its selection regret (how much worse the pick is than the best policy under a human reference), and the uncertainty of both the regret and the reference. We apply it to eight open-weight evaluator configurations on two real-robot benchmarks. On ArmnetBench, two evaluators whose rank-correlation intervals overlap (+0.52 and +0.43) pick the winner and a policy 12.5 success points worse. Neither correlation is significant under an exact permutation test, and counting suboptimal rollouts as successes swaps them and keeps both picks. A scorer that prefers shorter clips detects success better than every evaluator, yet its pick costs 18.2 points. On RoboArena, we use double-blind human comparisons over 5,106 episodes of seven policies. Every evaluator with a positive rank correlation picks the reference winner or a near-tied runner-up when it sees the exterior camera, so these picks cost little. Of 36 published evaluator-reality correlations over four or more policies, 25 cannot rule out zero. Each finding rests on one benchmark, and the RoboArena cost analyses are exploratory. We release the code, the human reference, and a report-card script at https://github.com/dongdongbh/selection-regret.",
    "published": "2026-12-29T18:53:44Z",
    "updated": "2026-12-29T18:53:44Z",
    "categories": [
      "cs.RO",
      "cs.AI",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.47170"
  },
  {
    "id": "2612.47164",
    "title": "WoRV-0: Native Robot Control with Memory and Reasoning from Simulated Demonstrations",
    "authors": [
      "Suhwan Choi",
      "Jaeyoon Jung",
      "Seonghu Jeon",
      "Woojin Cheong",
      "MinSeo Kim",
      "Tongmin Kim",
      "Jin Hyeon Kim",
      "Junsu Kim",
      "Kyochul Jang",
      "Junhyeok Choi",
      "Hyunkoo Lee",
      "Seungryong Kim",
      "Youngjae Yu",
      "Sunghwan Hong",
      "Yunsung Lee"
    ],
    "abstract": "Frontier vision-language models (VLMs) can control robots through their native text interface even on tasks that require memory and reasoning. On RoboMME, zero-shot success reaches 92.1% for GPT-6 Astra but only 2.6-18.5% for the three open-weight robot control VLMs we evaluate. We introduce WoRV-0, a compact 9B VLM trained in simulation to remember, reason and act. It remembers evidence that is no longer visible, infers rules from the outcomes of its actions and controls the robot through Adaptive Keypose, a text-based action representation that specifies how to move and when to request feedback. Our data engine provides supervision for all three abilities by recording what an expert observes, remembers and decides throughout each demonstration. After just 401 H200 GPU-hours of supervised robot training on 26K simulated demonstrations, a single checkpoint achieves 93.1% success on RoboMME, scores 33.8 on the Mind2Act World Clean validation split and reaches 71.5% success on LIBERO-PRO. WoRV-0 uses about 1/82 of the robot training GPU-hours and 1/84 of the model time per LIBERO-PRO episode reported for PEAR. Our model weights, code, and data are available at https://worv-ai.github.io/worv-0",
    "published": "2026-12-29T18:51:40Z",
    "updated": "2026-12-29T18:51:40Z",
    "categories": [
      "cs.RO",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.47164"
  },
  {
    "id": "2612.47157",
    "title": "Federated Multimodal Learning for Multilabel Thoracic Disease Classification with LLaVA-Med",
    "authors": [
      "Deepti Gupta",
      "Lulu Xie",
      "Akshay Mhatre",
      "Noujoud Nader",
      "Lavanya Elluria",
      "Jia Zou"
    ],
    "abstract": "Automated multilabel thoracic disease classification has substantial clinical value, yet multimodal data and patient privacy constraints complicate AI deployment. We present a federated multimodal learning framework for classifying 14 thoracic conditions using chest X-rays, free-text radiology reports, and structured patient metadata from MIMIC-CXR-JPG, MIMIC-CXR, and MIMIC-IV. We systematically benchmark two embedding pipelines across seven federated aggregation strategies (FedAvg, SCAFFOLD, FedProx, FedNova, FedAdam, FedYogi, and FedAdagrad): a baseline combining independent unimodal encoders (DenseNet-121 and BioBERT) and a medical vision-language model (LLaVA-Med) for joint image-text encoding. Both pipelines use frozen encoders and federated training of lightweight classification heads, keeping patient data local. Experiments under subject-wise client partitions demonstrate that joint vision-language representations consistently outperform independent unimodal features across federated settings. FedAvg achieves the best performance with LLaVA-Med (98.53% micro F1, 97.63% macro F1, and 98.68% AUROC), while SCAFFOLD achieves the best baseline performance (94.15% micro F1, 90.20% macro F1, and 89.26% AUROC). These findings demonstrate the effectiveness of domain-specific joint vision-language representations for privacy-conscious, report-informed federated multilabel thoracic disease classification.",
    "published": "2026-12-29T18:48:09Z",
    "updated": "2026-12-29T18:48:09Z",
    "categories": [
      "cs.LG",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.47157"
  },
  {
    "id": "2612.47153",
    "title": "Trojan Workers in Decentralized LLM Inference",
    "authors": [
      "Niccolò Ronchetti"
    ],
    "abstract": "Decentralized AI worms such as Akvan shard an open-weight large language model (LLM) across compromised edge and IoT devices to generate exploits without a central server or kill switch. Because the weights are public, a defender can join the swarm with a honeypot (Trojan) worker hosting one interior layer to quietly sabotage generated code. Prior work assumes peer-to-peer activation monitors easily catch fake workers. We test whether a Trojan worker can evade those monitors and still achieve defensive disruption. We run an exact local simulation of layer-sharded inference on two open-weight models (Ministral-3-8B and Qwen3-4B) and evaluate generated Python programs in an isolated unit-test sandbox. Our stealthy Trojan worker estimates the next token from its single layer's hidden state alone, then nudges activations strictly along directions typical of normal runs and within normal magnitude bounds. Our single-layer Trojan strategy succeeds at both evading statistical anomaly monitors and altering generated code. Aligning edits with normal activation directions drops per-token detection AUROC from near-perfect on random or norm-matched noise down to near-chance, avoiding rollback alarms so most tokens still flow through the Trojan worker. These stealthy edits alter generated Python programs on roughly half to over two-thirds of affected tasks and break working solutions, though aggregate pass@1 stays flat on compact 4B-8B models because breaking working programs is offset by flipping failing outputs into passing. Overall, single-layer monitor evasion with active output perturbation is achievable in layer-sharded swarms, leaving net functional sabotage to be tested on larger models or with coordinated multi-layer workers.",
    "published": "2026-12-29T18:47:22Z",
    "updated": "2026-12-29T18:47:22Z",
    "categories": [
      "cs.LG",
      "cs.AI",
      "cs.CR"
    ],
    "url": "https://arxiv.org/abs/2612.47153"
  },
  {
    "id": "2612.47147",
    "title": "PixelWorld: Physically Consistent Video Generation with Pixel Programming",
    "authors": [
      "Siyuan Ma",
      "Ruotian Peng",
      "Yuntian Wang",
      "YuAn Wang",
      "Yu Qi",
      "Wenqian Zhang",
      "Feiyang Liu",
      "Cheng Ye",
      "Yixuan Ye",
      "Yatian Pang",
      "Siyuan Wang",
      "Zhen Liu",
      "Yandong Wen",
      "Weiyang Liu"
    ],
    "abstract": "Video generators produce visually realistic videos, yet still struggle with physical consistency. To better model physics, recent hybrid approaches decouple 3D simulation from diffusion rendering, but 3D scene construction can distort geometry or materials and downstream diffusion can still alter the prescribed motion. We observe that LLMs can write code not only to model a scene and its physical dynamics, but also to directly output the resulting RGB frames. Building on this observation, we introduce PixelWorld, a simple, training-free framework for pixel programming, in which an LLM writes and executes Python code to compute scene dynamics and output raw RGB frames directly, without external physics engines, 3D renderers, or diffusion models. Across 9 benchmarks covering physical video, embodied video, and image tasks, PixelWorld with GPT-6.3-Astra outperforms all compared diffusion and hybrid baselines on primary metrics. Evaluating 14 LLMs on the physical video tasks further shows that multiple LLM backbones broadly surpass existing video generators, while PixelWorld consistently outperforms both Blender and Blender-guided diffusion in controlled comparisons with GPT-6.2-Sol. Notably, PixelWorld can achieve lower generation costs than commercial video APIs, and with GPT-6.3-Astra still outperforms video diffusion baselines even without visual tokens. Our work establishes pixel programming as a simple, general paradigm for physical world modeling with LLMs directly in pixel space.",
    "published": "2026-12-29T18:44:12Z",
    "updated": "2026-12-29T18:44:12Z",
    "categories": [
      "cs.AI",
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.47147"
  },
  {
    "id": "2612.47136",
    "title": "Grounding Video Understanding in 4D Motion Evidence",
    "authors": [
      "Xuejun Zhang",
      "Jiateng Liu",
      "Jeonghwan Kim",
      "Cheng Qian",
      "Jiarui Yao",
      "Hui Ren",
      "Heng Ji"
    ],
    "abstract": "Despite recent advances in video understanding, vision-language models (VLMs) still struggle to understand and reason about motion. A key challenge is establishing how a scene changes across frames and connecting those dynamics to the objects and events referenced by a question. To address this challenge, we propose a training-free framework that grounds video understanding in motion evidence from a frozen 4D perception model. Our query grounding localizes the relevant objects over time, while object-initialized point tracking establishes correspondences across frames. These correspondences support measuring the motion of these objects and how it changes over the video. We further incorporate camera motion and organize these complementary observations into query-grounded motion evidence. By connecting geometric measurements to the objects and events in the question, this evidence provides VLMs with an explicit basis for motion reasoning alongside the video's visual context. Experiments across five video benchmarks and five VLMs demonstrate substantial gains in motion understanding and reasoning, outperforming visual prompting and supervised fine-tuning on average. Averaged over these models, accuracy increases from 31.27% to 40.15% on TOMATO, and macro AP on CameraBench increases from 33.70% to 60.21%. Further analyses show that explicit directional meaning and quantitative magnitude are complementary, highlighting the importance of how geometric information is organized for language-based reasoning. The project page is available at https://xuejunzhang2002.github.io/4d-motion-evidence/",
    "published": "2026-12-29T18:35:23Z",
    "updated": "2026-12-29T18:35:23Z",
    "categories": [
      "cs.CV",
      "cs.AI",
      "cs.CL"
    ],
    "url": "https://arxiv.org/abs/2612.47136"
  },
  {
    "id": "2612.47123",
    "title": "Generalisation of monocular altitude estimation from nadir UAV images across flight sessions: an evaluation with laser rangefinder labels",
    "authors": [
      "Ahmet Ertuğrul Arık"
    ],
    "abstract": "A single nadir image could give an unmanned aerial vehicle its height above the surface, but published accuracies mostly come from the flights used for training. We collected 20,640 images in 18 flight sessions over Cappadocia, Türkiye, labelled them with the on-board laser rangefinder and tested a vision transformer on sessions excluded from training. At new places in familiar sessions its mean absolute percentage error is 7.4%, against 47.8% for a constant set to the training median. On eight unseen sessions near 300 m the error is 9.5-11.1% and the constant is better (7.5-8.0%); adding three of them to training lowers the error on the other five to 8.1%, still above the constant. With two sessions spanning 66-569 m held out, the model reaches 10.0% and 16.4%, the constant 43.3% and 51.8%. Images convey coarse height to new flights, but a scale error that varies between flights prevents finer estimates.",
    "published": "2026-12-29T18:28:28Z",
    "updated": "2026-12-29T18:28:28Z",
    "categories": [
      "cs.CV",
      "cs.RO"
    ],
    "url": "https://arxiv.org/abs/2612.47123"
  },
  {
    "id": "2612.47118",
    "title": "PanoExchange: Consistent Multi-Agent World Modeling with a Shared Panoramic State",
    "authors": [
      "Haowen Sun",
      "Yiwei Zhang",
      "Ruian Zeng",
      "Yanran Zhang",
      "Wenzhao Zheng",
      "Jie Zhou",
      "Yap-Peng Tan",
      "Jiwen Lu"
    ],
    "abstract": "Multi-agent world models aim to generate consistent observations of a shared, evolving environment from different viewpoints. However, the limited coverage of individual perspective views makes it difficult to maintain global consistency across agents even when individual predictions are plausible. Our key insight is to reformulate multi-agent generation as joint prediction of an explicit shared scene state and the agents' observations. We use panoramic video since it provides context in all viewing directions while retaining the 2D frame structure used by pretrained video generators. Based on this insight, we present PanoExchange, a two-stage framework for joint panoramic and perspective video generation. We first use depth-guided scene alignment to project the initial observations into a sparse panorama and complete it to initialize the shared panoramic state. During joint generation, we propose PanoExchange Attention for bidirectional feature exchange based on geometry-guided token correspondences, allowing the perspective streams to contribute local evidence and retrieve evolving panoramic context. We further construct the PanoXAgent dataset through an agentic pipeline, pairing synchronized perspective and panoramic videos with camera poses, actions, and text annotations across three levels of camera motion. Quantitative and qualitative results demonstrate the effectiveness of PanoExchange in generating high-quality multi-agent videos with improved consistency in jointly visible regions.",
    "published": "2026-12-29T18:26:53Z",
    "updated": "2026-12-29T18:26:53Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.47118"
  },
  {
    "id": "2612.45632",
    "title": "GhostRepo: Benchmarking Repository Reconstruction from Coding-Agent Sessions",
    "authors": [
      "Yi Sun",
      "David Budziwojski",
      "Kevin Mo",
      "Yangruibo Ding"
    ],
    "abstract": "Cloud coding agents send directory listings, searches, and code from a private repository to an inference provider that can retain and link sessions. A repository's skeleton, its file paths and definition names, shows what a team is building. GhostRepo is a benchmark that tests how much of this skeleton a provider can reconstruct. A single session exposes files and definitions it never mentions. Linking sessions from different agents, or across a repository's issues over time, reveals more. Without an attack, a team can use one small public model to see for itself how much a session gives away and where. Across sessions, the model's estimate follows attackers' reconstruction gain. In its per-token map, names that the issue's fix never mentions carry over 90% of the disclosure from repository identifiers.",
    "published": "2026-12-28T22:35:11Z",
    "updated": "2026-12-28T22:35:11Z",
    "categories": [
      "cs.CR",
      "cs.AI",
      "cs.SE"
    ],
    "url": "https://arxiv.org/abs/2612.45632"
  },
  {
    "id": "2612.45628",
    "title": "Presentation Moves the Judge, and Obscurity Is Not Novelty: Preregistered Tests of Language-Model Novelty Judges",
    "authors": [
      "Soroush Mehri",
      "Mehrdad Mehrbod",
      "Mojtaba Ebadi",
      "Maziar Gomrokchi"
    ],
    "abstract": "Language models are increasingly used as judges of whether a text carries new information, or originality. We report ten preregistered experiments on such LLM-as-a-judge novelty scores, built on a bank of true, unpublished quantitative findings whose absence from the web holds by construction. When surface specificity is matched, a forced-choice judge separates generic claims from genuinely novel ones: 0.9265 [0.8897, 0.9583] on 102 pairs; 0.8785 [0.8415, 0.9138] on 143 pairs with a different judge pair, a run that missed its preregistered precision target; and 0.9271 [0.8896, 0.9604] on 60 answers from a consumer chat interface. Two failures follow. First, a precision cue moves the judge: adding an invented two-decimal value and a 95 percent confidence interval to a claim, without changing what it asserts, raises the share of the 60 chat answers that a single-claim score classifies as novel from 0.60 to 0.95 (paired change +0.3500 [0.2333, 0.4667]), and moves a pairwise score measured against generic references by +0.2063 [0.1521, 0.2667]. Second, obscurity is not novelty: a score that asks how many practitioners already know a claim ranks invented findings above real ones (AUC 0.3276 [o.2809, 0.3778], 143 items per class), although the same score separates real findings from generic text (AUC 0.8735 [O.8570, 0.8893]); the pairwise score is at chance on real vs. invented. Two models told to write authoritative expert copy answering questions they could not know were correct in 0 of 71 answers and committed to a specific value in 52, and of the propositions a model wrote from five search results, 0.5797 [0.5316, 0.6263] (240 of 414) were traced to a quoted line in those results, judged on titles and snippets only, with only 7 of 60 passages fully supported. Telling new from generic and true from invented are different tasks; these judges address only the first. Intervals are 95 percent.",
    "published": "2026-12-28T22:31:15Z",
    "updated": "2026-12-28T22:31:15Z",
    "categories": [
      "cs.CL",
      "cs.AI",
      "cs.IR"
    ],
    "url": "https://arxiv.org/abs/2612.45628"
  },
  {
    "id": "2612.45616",
    "title": "When Offline Evaluation Picks the Wrong In-Context Agent",
    "authors": [
      "Bahiskara Ananda Arryanto"
    ],
    "abstract": "Agents that learn in context, including AI scientists, are often evaluated offline, where each candidate reads a fixed history collected by someone else and is scored on its next decision. Once deployed, however, it must act in closed loop and read its own trajectories. We ask when such fixed-history evaluation still picks the best deployed agent, and show that it can fail even when its rankings look highly reliable. Offline tests measure how well an agent uses given evidence, not whether it collects informative evidence or reads its own noisy histories accurately. We formalize this closed-loop gap, split it into missing evidence and misread evidence, and bound it by how far the agent's own histories diverge from the logged ones. Across four settings, offline selection can fail under identifiable conditions. In one of three BoxingGym environments (peregrines), the LLM picked by our fixed-history variant (Qwen3 32B) incurs 1.7 times the error of the online pick (Phi-4) on 300 new tasks for this pair. In a constructed Dark Room task, an offline-picked Decision-Pretrained Transformer loses 0.51 more (0-1 scale) because it rarely explores the rare-goal region (7% of rare tasks). Fine-tuned LLMs on fault localization show a 0.24 gap across all six seeds, though below the corrected significance bar. By contrast, 15 off-the-shelf open LLMs and a bandit pool show no failure (gaps at most 0.03). Replaying an adaptive online check, successive halving at 10% of full online evaluation cost, avoids the fault-localization failure and picks a near-best agent.",
    "published": "2026-12-28T22:18:31Z",
    "updated": "2026-12-28T22:18:31Z",
    "categories": [
      "cs.LG",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.45616"
  },
  {
    "id": "2612.45615",
    "title": "Hough Regions for Joining Instance Localization and Segmentation",
    "authors": [
      "Hayko Riemenschneider",
      "Sabine Sternig",
      "Michael Donoser",
      "Peter M. Roth",
      "Horst Bischof"
    ],
    "abstract": "Object detection and segmentation are two challenging tasks in computer vision, which are usually considered as independent steps. In this paper, we propose a framework which jointly optimizes for both tasks and implicitly provides detection hypotheses and corresponding segmentations. Our novel approach is attachable to any of the available generalized Hough voting methods. We introduce Hough Regions by formulating the problem of Hough space analysis as Bayesian labeling of a random field. This exploits provided classifier responses, object center votes and low-level cues like color consistency, which are combined into a global energy term. We further propose a greedy approach to solve this energy minimization problem providing a pixel-wise assignment to background or to a specific category instance. This way we bypass the parameter sensitive non-maximum suppression that is required in related methods. The experimental evaluation demonstrates that state-of-the-art detection and segmentation results are achieved and that our method is inherently able to handle overlapping instances and an increased range of articulations, aspect ratios and scales.",
    "published": "2026-12-28T22:17:01Z",
    "updated": "2026-12-28T22:17:01Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.45615"
  },
  {
    "id": "2612.45611",
    "title": "Aevum: Accurate and Scalable Verification of LLM Inference via Deterministic Replay",
    "authors": [
      "You-Liang Huang",
      "Yi Pan",
      "Cheng Tan",
      "Yigong Hu"
    ],
    "abstract": "Cloud platforms have become the primary infrastructure for deploying and serving large language models. However, service providers may deviate from client-specified settings during inference while still generating seemingly correct results. Although proof-based and recomputation-based verification approaches exist, prohibitive proof-generation costs and substantial replay overhead make broad verification coverage expensive. This lack of efficient, scalable verification limits clients' ability to audit whether inference was executed as agreed. We present Aevum, a framework for accurate and scalable verification of LLM inference integrity through deterministic replay. Aevum reduces recomputation costs by replacing token-by-token model re-execution with a single prefill pass and selectively replaying computation regions from their required boundary states. Its shared runtime coordinates verification policies with complementary resource demands to improve throughput, while reducing provider overhead through shared evidence collection and asynchronous state transfer that preserve static CUDA Graph execution. We evaluate Aevum's detection coverage, online serving overhead, and trusted-server scalability. Results show that Aevum outperforms existing verification methods, and its full verification can achieve about $10\\times$ speed-up regarding verification throughput against existing recomputation-based verification.",
    "published": "2026-12-28T22:12:46Z",
    "updated": "2026-12-28T22:12:46Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.45611"
  },
  {
    "id": "2612.45610",
    "title": "Can Large Language Models Directly Construct Neural Robot Policies?",
    "authors": [
      "Qian Ye",
      "Xinlin Wang",
      "Jianyu Wang",
      "Zhen Wang",
      "Lu Chen"
    ],
    "abstract": "Can pretrained large language models (LLMs) use their computational knowledge to directly construct smaller neural policies that independently perform multiple robotic manipulation tasks? We introduce LAW (LLM Authors Weights), a method for constructing neural policies through weight-space programming (WSP). Given task instructions, admissible policy inputs, and access to a development environment, an LLM designs a network architecture and sets its parameters directly or through explicit rules. The LLM iteratively refines both using closed-loop execution traces, without gradient-based policy training. Our analysis examines when a Transformer can represent this mapping and how task information requirements, the value of feedback, and the information a policy retains affect the feasibility of direct construction. We evaluate policies constructed by several LLMs on all 40 LIBERO tasks. On the official LIBERO benchmark, the best artificial neural network (ANN) and spiking neural network (SNN) policies achieve average success rates of 91.60% and 94.25%, respectively. Each policy uses a single set of frozen parameters across all tasks and requires no LLM at inference time. On LIBERO-Plus, although the best policies degrade under changed viewpoints and instructions, they tolerate new object layouts and robot initial states. Selected gradient updates and rollout-based tuning of eight control weights further raise the ANN to 96.15%, whereas training all its control weights on demonstrations lowers success.",
    "published": "2026-12-28T22:12:23Z",
    "updated": "2026-12-28T22:12:23Z",
    "categories": [
      "cs.RO",
      "cs.AI",
      "cs.CL"
    ],
    "url": "https://arxiv.org/abs/2612.45610"
  },
  {
    "id": "2612.45608",
    "title": "On Euler Spline Networks as Implicit Neural Representations",
    "authors": [
      "Przemyslaw Musialski"
    ],
    "abstract": "We introduce Euler spline networks, a family of implicit neural representations generated by repeated integration of a square wave. Each integration raises the polynomial degree by one and attenuates the overtones while preserving the fundamental. With identical weights and biases throughout, the family extends from periodic triangular and quadratic activations to sinusoidal representation networks (SIRENs) in the limit. We derive a signed asymptotic expansion of the field and its spatial derivatives at arbitrary fixed depth. Two sinusoidal networks of identical depth and width can represent exactly the same field yet approach it at different rates under Euler spline substitution. We exploit this freedom to prescribe the convergence rate by canceling successive overtones. For a single affine substitution across degrees, we establish that the minimum width grows linearly in the prescribed convergence base under unit-fundamental normalization and quadratically under unit-peak normalization. Trained directly, cubic Euler spline networks achieve reconstruction accuracy comparable to that of equally sized SIRENs across the tasks studied. The same mathematical construction reveals two ways of approaching any given sinusoidal network. We can increase the polynomial degree while keeping the affine parameters fixed, or increase the width while keeping the polynomial degree fixed. The latter is possible at every positive degree and at unchanged depth. Already at cubic degree, we obtain arbitrary accuracy in the field and its first two derivatives simultaneously on compact domains.",
    "published": "2026-12-28T22:10:59Z",
    "updated": "2026-12-28T22:10:59Z",
    "categories": [
      "cs.LG",
      "cs.CV",
      "cs.GR"
    ],
    "url": "https://arxiv.org/abs/2612.45608"
  },
  {
    "id": "2612.45601",
    "title": "Cetus: Characterizing Energy-Efficient Multi-Tenant MoE Deployment Decisions on Limited Heterogeneous Resources",
    "authors": [
      "Helya Hosseini",
      "Sanjali Yadav",
      "Bahar Asgari"
    ],
    "abstract": "Multi-tenant serving of large language models (LLMs) on resource-constrained heterogeneous workstations can improve resource utilization and aggregate throughput, but energy-efficient resource allocation under diverse tenant latency requirements remains challenging. Mixture-of-Experts (MoE) execution strategies distribute computation and memory differently across GPUs and CPUs, enabling flexible resource allocation and GPU sharing while expanding the deployment design space. Cetus characterizes execution strategies across ten MoE models and one dense model. Our measurements reveal that latency-optimal configurations can incur higher energy consumption and that independently optimizing tenant configurations can reduce system-wide efficiency. Across 580 deployment scenarios, Cetus compares conventional placement approaches and LLM-based agents under five levels of system knowledge, ranging from hardware and model specifications to comprehensive empirical measurements. GPU sharing reduces optimal power by at least 5\\% in 36\\% of power-minimizing multi-tenant scenarios. With hardware and model specifications alone, agents identify deployments within 5\\% of the reference power optimum in 50--63\\% of the 494 power-minimizing scenarios, compared with 39\\% for both the best heuristic and exact search under estimated costs. Selectively profiling four configurations increases the near-optimal rate to 70\\% at a median cost of 1.7 GPU-hours, matching or exceeding the performance of all agents without candidate-specific measurements.",
    "published": "2026-12-28T22:04:19Z",
    "updated": "2026-12-28T22:04:19Z",
    "categories": [
      "cs.AI",
      "cs.DC",
      "cs.PF"
    ],
    "url": "https://arxiv.org/abs/2612.45601"
  },
  {
    "id": "2612.45600",
    "title": "Learning Adaptive Metadata for Generative Space-Time Video Super-Resolution",
    "authors": [
      "Mingzhen Li",
      "Jiaqi Guo",
      "Haohong Wang",
      "Aggelos K. Katsaggelos"
    ],
    "abstract": "Space-time video super-resolution (STVSR) reconstructs high-resolution, high-frame-rate video from sparse, degraded pixels, but a generative receiver cannot reliably recover source-specific structure that was never transmitted. We introduce MetaST, a sender-receiver framework that learns what source information to preserve under a shared transmission budget. Pixel anchors and structural metadata compete for the same bytes, valued by their reconstruction benefit to a fixed receiver system. A lightweight Metadata Value Predictor learns these values from offline receiver responses and guides allocation using source and encoder statistics, without sender-side reconstruction. On HC-Meta, a human-centric benchmark with aligned structural representations, reallocating rate to source structure improves Average PSNR by 3.0 dB over the strongest pixel-only baseline at the lossless-anchor reference budget. On the unpruned candidate grid, learned valuation recovers 79.4% of the oracle allocation gain and reduces regret by 33% relative to a rate-only predictor. H.264/H.266 and general-video experiments further show how the useful representation depends on the relative efficiency of pixel and metadata coding. MetaST provides a modular rate-value formulation for learning what to preserve for a generative receiver.",
    "published": "2026-12-28T21:59:30Z",
    "updated": "2026-12-28T21:59:30Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.45600"
  },
  {
    "id": "2612.45585",
    "title": "From Segmentation to Downstream Tasks: Agentic 3D Segmentation, Refinement, and Application in 3D Slicer",
    "authors": [
      "Letian Ai",
      "Aravindan Kolandaivelu",
      "Junichi Tokuda",
      "Yue Chen"
    ],
    "abstract": "Biomedical imaging tasks, ranging from anatomical modeling to surgical planning, often require accurate 3D segmentations tailored to their specific objectives. Existing segmentation agents primarily focus on mask generation and provide limited support for combining task-specific refinement with downstream operations. We present SlicerAgentKit, an open-source toolkit that enables large language model (LLM) agents to perform 3D segmentation, refinement, and downstream tasks within a unified workflow. We develop four complementary tools for generating initial segmentations from free-text requests, removing disconnected artifacts, trimming unwanted regions, and recovering missing anatomy. The framework connects external LLM agents to 3D Slicer through an extensible interface, allowing users to combine these tools with existing imaging functions in reusable workflows. On Pediatric-CT-SEG, island removal followed by filling increased mean Dice from 76.18 to 78.59. Under simulated user input, refinement improved the mean Dice across all five evaluation datasets, with the largest relative gain of 15.43% on AortaSeg24. The framework was evaluated through four workflows involving cardiac modeling, lung tumor assessment, catheter navigation simulation, and liver resection planning. Distinct LLM agent frameworks executed the workflow, with all 80 runs satisfying predefined task-specific criteria. The four agentic tools supported task-specific segmentation and refinement across datasets, and different agent frameworks successfully completed representative biomedical imaging tasks. SlicerAgentKit bridges the gap between automated segmentation and downstream biomedical imaging applications, enabling LLM agents to orchestrate segmentation, refinement, and task-specific operations within a unified imaging environment. The source code is available at https://github.com/BM2Lab/SlicerAgentKit.",
    "published": "2026-12-28T21:37:41Z",
    "updated": "2026-12-28T21:37:41Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.45585"
  },
  {
    "id": "2612.45583",
    "title": "CacheSplice: An Efficient Self-Speculative System for Long-Context Large Language Model Inference",
    "authors": [
      "Cunyang Wei",
      "Prajwal Singhania",
      "Abhinav Bhatele",
      "Yafan Huang"
    ],
    "abstract": "Large language models (LLMs) are increasingly used in long-context applications, such as code understanding, document analysis, and agents. In long-context inference, the key-value (KV) cache becomes the bottleneck of both GPU memory and decoding speed. Existing optimizations for long-context inference cannot achieve low GPU memory, high speed, and high accuracy at the same time. We present CacheSplice, an efficient self-speculative inference system that tackles these challenges. We introduce an efficient KV representation that keeps a low-bit KV cache in GPU memory for drafting and offloads the residual bits to host memory. To preserve the accuracy with little data movement, we propose mixed-precision verification, which splices the residual bits back for only the important entries and uses the low-bit KV cache for the rest of the context. We further develop efficient attention kernels that compute directly on the low-bit KV cache, and adapt the configuration to the model, hardware, and workload. We evaluate CacheSplice on A100 systems, where it reduces the KV cache in GPU memory by up to 5.5x and improves the decoding throughput by up to 3.3x over vLLM, while matching the accuracy of full-precision inference.",
    "published": "2026-12-28T21:32:48Z",
    "updated": "2026-12-28T21:32:48Z",
    "categories": [
      "cs.DC",
      "cs.AI",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.45583"
  },
  {
    "id": "2612.45560",
    "title": "From Prompt to Impact: A Multi-Agent System for Causal Analysis with Credibility-Gated Estimation",
    "authors": [
      "Xuan Chen",
      "Shuo Wang",
      "Yi Zhang",
      "Wendy Jung",
      "Rui Song",
      "Hengrui Cai",
      "Wei Zhang",
      "Di Zeng",
      "Vincent Gao"
    ],
    "abstract": "Large language models (LLMs) have shown success in data analysis, but causal inference remains difficult to automate, because a correct estimate depends on identifying assumptions that the data may not support. Existing causal agents focus on individual stages, and they largely leave the decision of whether to estimate to the user. In this work, we introduce CAUSA, a multi-agent system that turns a natural-language question into a credibility-scored causal report and refuses to estimate when the data cannot support identification. CAUSA uses a credibility gate that aggregates continuous assumption diagnostics with a weakest-link safeguard, while deterministic code, rather than the LLM, makes every statistical decision and an independent reviewer checks the analysis. By conducting evaluations on 628 labeled datasets, we show that the gate decides correctly 94.3% of the time with a 1.0% false-proceed rate, and that the router and the gate each address a distinct failure mode (overall accuracy 52.5% to 90.5%). Compared with oci-agent, CAUSA covers more designs and makes more accurate proceed/refuse decisions (97.2% vs. 76.6%) at comparable estimation error, and it recovers all nine canonical published estimates within their confidence intervals. Hyperparameter perturbations change at most 6% of decisions, and decisions are identical across three LLM backbones.",
    "published": "2026-12-28T21:02:21Z",
    "updated": "2026-12-28T21:02:21Z",
    "categories": [
      "cs.AI",
      "cs.CL",
      "cs.LG",
      "econ.EM",
      "stat.ME"
    ],
    "url": "https://arxiv.org/abs/2612.45560"
  },
  {
    "id": "2612.44173",
    "title": "SealSense: Spatially Supervised Seal Text Recognition with Constrained Entity Correction",
    "authors": [
      "Fanwei Zhu",
      "Chaosheng Zhu",
      "Junhao Ji",
      "Zulong Chen",
      "Zhangfeng Huang",
      "Zhibo Yang",
      "Zhao Li",
      "Hong Wen",
      "Jianfeng Dong"
    ],
    "abstract": "Enterprise document workflows often require exact recognition of the organization names inscribed on seals. However, irregular character layouts, degraded impressions, and overlapping document content make reliable seal-title recognition challenging. We present SealSense, a geometry-aware system for accurate and efficient seal-title recognition across heterogeneous seal appearances. SealSense introduces a geometry-aware synthesis pipeline that generates diverse training images with character-level geometric annotations. These annotations provide explicit spatial supervision for a lightweight Patch Attention mechanism that emphasizes title-bearing regions without requiring text localization or geometric rectification at inference. To further resolve orientation and character ambiguities, SealSense combines predictions across multiple image orientations and exploits organization-name knowledge through entity correction constrained by recognition confidence, edit distance, and glyph similarity. Extensive experiments on real-world and synthetic benchmarks demonstrate that SealSense outperforms the strongest baselines by at least 5 percentage points in exact-match accuracy while reducing character error rates by over 50%, with an average recognition latency below 220 ms per seal image on both benchmarks. SealSense has been deployed on Alibaba's intelligent business platform, where the human-reported recognition error rate decreased from 15.25% to 4.45%, representing a relative reduction of 70.8%.",
    "published": "2026-12-28T03:21:49Z",
    "updated": "2026-12-28T03:21:49Z",
    "categories": [
      "cs.CV",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.44173"
  },
  {
    "id": "2612.44168",
    "title": "Tidal: Long-Horizon Memory for Streaming Multimodal Understanding",
    "authors": [
      "Ru Yao",
      "Zehua Zhang",
      "Ruoxuan Yu",
      "Biye Li",
      "Bo Zheng"
    ],
    "abstract": "Streaming multimodal models must retain visual evidence before they know what questions will be asked. Yet a model can answer correctly from recent visual tokens without learning to preserve that evidence. We introduce Tidal, a dual-timescale recurrent memory architecture for streaming multimodal understanding. Fast memory updates at every token. At visual boundaries, a learned gate controls how much information passes from fast to slow memory. We train the model with Slow QA, which asks the same question again with slow memory as the sole source of historical context. The answer loss can then supervise earlier writes without adding an inference pass. On the ItemMEM development set, adding Slow QA raises accuracy from 83.8% to 93.0%. On 94 questions that require recognizing the first object after its image leaves the attention window, accuracy rises from 57.4% to 85.1%. Blocking slow memory at inference reduces it to 56.4%, indicating that the model uses the retained history when answering.",
    "published": "2026-12-28T03:18:31Z",
    "updated": "2026-12-28T03:18:31Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.44168"
  },
  {
    "id": "2612.44164",
    "title": "STaR-VL: Capability-Aligned Reinforcement Learning for Visual-Temporal Memory",
    "authors": [
      "Chih-Ting Liao",
      "Zhikai Pan",
      "Qinglong Zheng",
      "Xin Cao"
    ],
    "abstract": "Vision-language models can recognize objects in individual images yet struggle to tell which objects have appeared or disappeared since an earlier observation. We introduce STaR-VL, a three-stage approach to visual-temporal memory that keeps the vision-language backbone frozen. Using low-rank adaptation (LoRA), we train separate adapters for single-frame perception, recurrent memory updates from symbolic observations, and reasoning over image sequences. Each stage combines supervised fine-tuning with reinforcement learning using a reward tailored to that stage. On SpaMEM, a benchmark of changing indoor scenes, STaR-VL outperforms joint rank-48 LoRA on all 13 backbones tested (2B-32B) when both methods train on the same houses. On Qwen2.5-VL-3B, the visual-history score (V-score) rises from 40.80 to 47.60. Detecting object additions and removals accounts for most of this gain, and the advantage on both tasks persists on two additional sets of held-out houses. At 32B, STaR-VL gains 7.4 points over joint LoRA with visual histories and 4.7 with symbolic histories. Beyond SpaMEM, the 3B and 7B models improve over their unadapted backbones on three of four benchmarks, with gains of 12.9 and 13.1 points on VSI-Bench, respectively.",
    "published": "2026-12-28T03:09:23Z",
    "updated": "2026-12-28T03:09:23Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.44164"
  },
  {
    "id": "2612.44159",
    "title": "The Malice Floor: Robots Do Not Need to Be Cheaper Than You",
    "authors": [
      "Yixi Liu",
      "Haoyu Gao"
    ],
    "abstract": "Standard automation models compare machine prices with posted wages, yet certified human output also incurs undetected adversarial losses and ongoing verification overhead. We formalize the Malice Floor ($M_{\\min} > 0$), a strictly positive lower bound on effective human unit cost caused by self-interested worker gaming and persistent checking bills. At a fixed positive wage, those non-wage costs add a fraction $τ$ to payroll and advance replacement parity by $\\log_2(1+τ)$ halvings under exponential machine decline. When wages and monitoring designs adjust jointly, the Malice Floor is the infimum across all admissible contracts, below which even unpaid labor costs more than automation. We characterize when this floor remains strictly positive and show that a recurring human-review bill ($M_R = q_R u_R$ for review share $q_R$ and unit review cost $u_R$) stalls replacement once $M_R \\ge M_{\\min}$. Under independent majority voting near random guessing, how accuracy responds to pay determines whether total voting cost vanishes at zero wage. We calibrate this wedge across nine work categories; in our anonymous micro-task benchmark (USD 2/hr at 200 tasks/hr), one-second screening at USD 8/hr exceeds the wage once usable share drops below 22.22%. Because these thresholds price output under specified protocols, realized adoption also depends on task substitutability and rival employers' choices.",
    "published": "2026-12-28T03:05:28Z",
    "updated": "2026-12-28T03:05:28Z",
    "categories": [
      "cs.AI",
      "cs.CY",
      "cs.GT"
    ],
    "url": "https://arxiv.org/abs/2612.44159"
  },
  {
    "id": "2612.44155",
    "title": "Unifying seismic measurements reveals computational plasticity in a large language model",
    "authors": [
      "Zicheng Gai",
      "Jiahao Zhao",
      "Jingyi Wang",
      "Jiale Tang",
      "Nan Xu",
      "Daniel Dajun Zeng"
    ],
    "abstract": "A central goal of scientific machine learning is to translate complex observations into quantitative descriptions of the physical world. Here we pursue this goal in seismology with SeisAct, a single model that unifies diverse seismic measurements. SeisAct combines high-resolution waveform features with contextual representations learned by a pretrained large language model. Across seven core measurements on five datasets, SeisAct achieves state-of-the-art performance overall, ranking first or second on 14 of 17 metrics and on 15 with token-guided correction. Its frozen representations further enable generalization beyond the original supervision. Surprisingly, increasing backbone size from 0.6 to 4 billion parameters yields no consistent improvement in measurement accuracy. This finding motivates mechanistic experiments that reveal pronounced computational plasticity, whereby models sustain similar accuracy despite substantial changes in component importance with initialization, network topology and training history. SeisAct responds rapidly to natural-language requests, enabling the integration of learned scientific perception with general-purpose reasoning. Together, these findings suggest a division of labor in scientific machine learning between Science System 1 models that make verifiable measurements directly from observations and Science System 2 models that select and interpret them.",
    "published": "2026-12-28T03:02:40Z",
    "updated": "2026-12-28T03:02:40Z",
    "categories": [
      "cs.AI",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.44155"
  },
  {
    "id": "2612.44150",
    "title": "Can Personalized Agents Really Forget? A Multi-Scenario Benchmark for Selective Forgetting",
    "authors": [
      "Wenjing Tan",
      "Xiaowen Huang",
      "Jitao Sang"
    ],
    "abstract": "Long-term memory enables personalized language agents to accumulate user knowledge through ongoing interactions. Reliable memory management also requires selective forgetting: suppressing information and its subsequent influence according to user intent, temporal validity, and long-term value, while preserving valid memories. Existing evaluations emphasize recall and temporal updating, leaving retrieval exposure, indirect leakage, residual behavioral influence, and non-target retention insufficiently assessed. We introduce MEMFORGET, a benchmark covering temporal updating, revoked preference decoupling, user-driven privacy erasure, value-aware discrimination, and localized targeted forgetting. It evaluates both memory retrieval and generated behavior, with data quality supported by rule-based checks, LLM-assisted screening, and human review. Evaluating six long-term memory agents and five full-context LLMs, we find that no system satisfies all forgetting constraints. External memory architectures sometimes underperform a full-context baseline using the same backbone. Revoked preferences can still influence decisions; direct and indirect privacy-erasure accuracy differs by up to 52 percentage points; and agents achieve only 2% to 15% target forgetting. Further analysis shows that adjusting retrieval budgets changes the balance between recall and leakage but cannot provide a safeguard for selective forgetting. These findings indicate that reliable forgetting requires coordinated memory management, retrieval, and generation control. MEMFORGET provides fine-grained diagnostics for developing such systems.",
    "published": "2026-12-28T02:56:46Z",
    "updated": "2026-12-28T02:56:46Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.44150"
  },
  {
    "id": "2612.44148",
    "title": "EgoTUI: Egocentric Tactile Universal Interface from Human to Humanoid",
    "authors": [
      "Junhang Wei",
      "Wenjia Li",
      "Chaofan Zhang",
      "Ziming Dou",
      "Wenkai Xie",
      "Zhentao Fu",
      "Xingyu Zhang",
      "Shengxuan Fan",
      "Ziyi Wang",
      "Wenxuan Ma",
      "Chao Xue",
      "Xin Hu",
      "Shuo Wang",
      "Bibo Fei",
      "Shaowei Cui"
    ],
    "abstract": "Egocentric human video scales dexterous manipulation data collection yet lacks the high-dimensional tactile sensing needed for contact-rich tasks. Parallel-jaw grippers and bulky visuotactile sensors make data collection with bare hands unfeasible, whereas tactile gloves and exoskeletons provide only sparse or scalar tactile measurements while obscuring hand appearance. EgoTUI is an egocentric vision-tactile infrastructure designed to acquire high-dimensional tactile signals without compromising egocentric visual observation or human-robot hardware parity. EgoTUI centers on the Imprint Tactile Universal Interface (Imprint TUI) -- deployed within the Imprint FeelHub capture system -- paired with physics-grounded tactile modeling and a data processing platform (Imprint Workbench). Specifically, identical ImpTac tactile modules mount on human fingers (ImpTac-H) and robotic fingers (ImpTac-R) in a shared coordinate frame, eliminating cross-sensor heterogeneity. Leaving the palm and finger shafts uncovered preserves natural dexterity and bare-skin cues. A sensing model trained with motorized positioning stage calibration and finite-element-method (FEM) data augmentation maps raw tactile images to spatially resolved 3D displacement and contact force fields, along with resultant forces. Imprint Workbench converts raw FeelHub recordings into validated, de-identified multimodal datasets with semantic captions and 3D spatial annotations. For spatial perception, stereo geometry and simultaneous localization and mapping (SLAM) recover 3D hand poses in world coordinates under severe occlusion. The platform retains continuous vision-tactile streams through occlusion and exports 3D trajectories only when geometrically verified.",
    "published": "2026-12-28T02:55:20Z",
    "updated": "2026-12-28T02:55:20Z",
    "categories": [
      "cs.RO",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.44148"
  },
  {
    "id": "2612.44141",
    "title": "LFPV2: Adaptive Light Field Primitive for Generalized Novel View Synthesis",
    "authors": [
      "Liang Chen",
      "Jiahui Ning",
      "Xun Jiang",
      "Yi Bin",
      "Pengpeng Zeng",
      "Xing Xu"
    ],
    "abstract": "This work presents an improved Light Field Primitive (LFP) framework, dubbed LFP V2, for novel view synthesis. LFP represents scenes with differentiable primitives in 4D ray space using a few shared two-plane atlases, but lacks per-primitive adaptivity in both ray-space parameterization and view-dependent contribution: atlas orientations are fixed by the training-view distribution and shared across many primitives, making them suboptimal for individual primitives; and a primitive's compositing contribution is not explicitly modulated by the query direction, which can cause artifacts commonly encountered in image-based rendering. LFP V2 introduces per-primitive adaptivity in both aspects: it replaces shared atlases with learnable primitivespecific local charts, adapting each primitive's ray-space parameterization; and it uses learnable angular windows with a heavy-tailed falloff, allowing each primitive to favor query rays near a learned preferred direction while retaining contributions at larger offsets. LFP V2 extends support to panoramic cameras alongside pinhole and fisheye. Experiments demonstrate consistent improvements over the original LFP and competitive results against current arts.",
    "published": "2026-12-28T02:44:52Z",
    "updated": "2026-12-28T02:44:52Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.44141"
  },
  {
    "id": "2612.44136",
    "title": "Large-Scale Circulation Precursor Pathways for the Prediction of the U.S. Springtime Mesoscale Convective Systems in a Data-Driven Model",
    "authors": [
      "Bo Qin",
      "Yi Deng",
      "Zhenyu You",
      "Shijin Yuan"
    ],
    "abstract": "Springtime mesoscale convective systems (MCSs) bring heavy rainfall and damaging winds to the central and eastern United States, yet their timing and location remain difficult to predict several days in advance. This study examines large-scale circulation precursors of MCSs and their dynamical origins. A two-stage data-driven model forecasts atmospheric evolution from seven days of reanalysis and maps predicted fields to MCS activity corridors. The daily corridor hit rate exceeds the adopted 50% benchmark through day 4 (54.8%), the longest lead evaluated. Input masking shows that circulation history adds predictive information beyond the initial state, highlighting the potential roles of trends, phase evolution, and persistence. Clustering circulation histories for successful day-4 forecasts reveals two distinct pathways that converge on a western trough and eastern ridge (WTER) over North America. In the maintenance pathway, synoptic eddy vorticity forcing helps sustain an existing WTER pattern favorable for MCS initiation. In the propagation pathway, downstream wave energy dispersion followed by enhanced local baroclinic conversion helps establish a similar pattern several days after initialization. These pathways are linked to transitions between high- and low-frequency eddy regimes over the North Pacific. Misses and false alarms show contrasting changes in moisture convergence and local ascent near the event time. Relative to reanalysis, forecasts underestimate the intensification of quasi-geostrophic ascent in misses and its decay at false-alarm locations. These findings clarify the sources and limitations of medium-range MCS predictability and provide a transferable forecast-centered framework for studying other high-impact mesoscale phenomena.",
    "published": "2026-12-28T02:37:32Z",
    "updated": "2026-12-28T02:37:32Z",
    "categories": [
      "physics.ao-ph",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.44136"
  },
  {
    "id": "2612.44131",
    "title": "SurgMotion-V2: A Video-Native Paradigm for Hour-Scale Multimodal Surgical Video Understanding",
    "authors": [
      "Jinlin Wu",
      "Julien Quarez",
      "Haotian Zheng",
      "Rui Tang",
      "Wei Pan",
      "Jing Dai",
      "Miao Xu",
      "Alejandro Granados",
      "Lehan He",
      "Yaxin Hu",
      "Jinpeng Li",
      "Huarui Wu",
      "Qiuyu Yu",
      "Hongkuan Shi",
      "Tao Shi",
      "Tao Lin",
      "Xiaofan Ye",
      "Lei Shi",
      "Huai Liao",
      "Ming Feng",
      "Linbo Cai",
      "Danny T. M. Chan",
      "Wai S. Poon",
      "Sebastien Ourselin",
      "Gaofeng Meng",
      "Dong Yi",
      "Zhen Lei",
      "Hongbin Liu"
    ],
    "abstract": "Surgical videos can span hours. Processing short clips or sparse frames can duplicate work, strain GPU memory, and separate live monitoring from post-operative review. We present SurgMotion-V2, a video-native paradigm for hour-scale multimodal surgical video understanding. Unified sequence and language modeling interleaves video frames and text in one causal stream with task-adaptive prediction slots for frame-by-frame recognition, live dialogue, and full-video review. Natural-language phase names and OSATS rubrics unify procedures and grading scales. SurgMotion-V2 trains on long recordings in continuous chunks and encodes each live frame once, reducing peak training activation memory by 93%-98% and eliminating over 98% of redundant clip re-encodings. Decoupled memory inspects local 2D anatomy without caching dense image patches in sequence memory, reducing 1-hour key-value memory by 89%-96% to support a 1-hour active context and unbounded multi-hour streaming. Evaluated against 27 baselines across 19 public benchmarks and 10 multi-center clinical cohorts spanning online phase, action-triplet, and bleeding recognition, streaming narration, streaming visual question answering (VQA), offline skill assessment, and offline VQA, SurgMotion-V2 ranks first on the primary metric in 28 of 29 evaluations. On public benchmarks, it raises workflow macro-F1 from 70.5% to 82.1%, triplet mAP from 30.0% to 37.3%, and skill macro-F1 from 55.7% to 69.6%, wins 63%-85% of streaming narration comparisons, and lifts the streaming VQA score from 20.0 to 75.4 and offline HeiCo-FOCUS VQA accuracy from 17.7% to 51.1%. The 10 clinical cohorts span 6 tertiary hospitals and an external laparoscopic registry. Without hospital labels, SurgMotion-V2 leads zero-shot external bleeding detection and multi-center workflow recognition. After fine-tuning, it ranks first on all 8 hospital workflow cohorts.",
    "published": "2026-12-28T02:31:40Z",
    "updated": "2026-12-28T02:31:40Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.44131"
  },
  {
    "id": "2612.44115",
    "title": "Latent Hermite Interpolation for AIS Trajectory Reconstruction with Kinematic Constraints",
    "authors": [
      "Gawon Lee",
      "Hyerim Bae",
      "Dohee Kim"
    ],
    "abstract": "While deep learning has significantly advanced maritime route optimization and safety, frequent signal interruptions in Automatic Identification System (AIS) data degrade the performance of trajectory-dependent tasks. Existing imputation approaches face a fundamental trade-off: conventional interpolation methods fail to preserve geometric and kinematic constraints, whereas deep learning models capture complex patterns but often generate physically inconsistent trajectories. To address this limitation, we propose Latent Hermite Interpolation (LHI), a hybrid framework that explicitly enforces kinematic constraints while preserving data-driven flexibility. This design enables LHI to enforce explicit physical boundary conditions while maintaining the flexibility of data-driven modeling. Extensive experiments demonstrate that LHI accurately reconstructs complex vessel trajectories while strictly satisfying kinematic constraints. Moreover, the proposed method significantly reduces computational cost, particularly for long-sequence trajectory prediction tasks. These results highlight the effectiveness of LHI as a robust and efficient solution for AIS trajectory imputation.",
    "published": "2026-12-28T02:16:49Z",
    "updated": "2026-12-28T02:16:49Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.44115"
  },
  {
    "id": "2612.44113",
    "title": "1080p Video Transmission at 1 kbps",
    "authors": [
      "Xuelong Li",
      "Xin Zhang",
      "Yabo Chen",
      "Haibin Huang",
      "Chi Zhang"
    ],
    "abstract": "Conventional video codecs exploit spatial and temporal redundancy but make limited use of generative priors at the receiver. Within the AI Flow framework, we propose action-driven generative transmission. The sender transmits sparse visual references together with actions -- compact signals that describe how the scene evolves. In our implementation, RGB keyframes establish the visual state of the scene, while a compressed sequence of monocular depth maps serves as an action proxy. At the receiver, a pretrained video generator provides a prior over appearance and motion. Conditioned on both streams, the frozen model synthesizes native 1080p video at 24 frames per second (fps), trading additional computation at the receiver for lower bandwidth requirements. We further reduce the bitrate by stabilizing background depth estimates, interpolating depth maps at the receiver, and selectively refreshing foreground regions when the background remains stable. We evaluated the system on 108 sequences spanning fixed surveillance, indoor interactions, general static scenes, and broadcast portraits. With depth sampled at 6 fps and selective RGB updates, the mean payload bitrate was 6.44 kbps. Sending only the initial RGB keyframe and sampling depth at 1.5 fps reduced the mean payload bitrate to 2.33 kbps, with perceptual distance (DISTS) increasing from 0.085 to 0.102. On eight selected sequences, the single-keyframe configuration averaged 0.90 kbps. These results highlight the potential of separating scene appearance from temporal dynamics to enable ultra-low-bitrate video transmission through generative reconstruction.",
    "published": "2026-12-28T02:12:13Z",
    "updated": "2026-12-28T02:12:13Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.44113"
  },
  {
    "id": "2612.42481",
    "title": "Automated virtual forest reconstruction from terrestrial lidar for radiative transfer simulation and synthetic data generation",
    "authors": [
      "Wouter A. J. Van den Broeck",
      "Jennifer S. Adams",
      "Gabriel Castro",
      "Roberto O. Chávez",
      "Wout Cherlet",
      "Zane T. Cooper",
      "Ignacio Lopez",
      "Pietari Mönkkönen",
      "Niall Origo",
      "Kim Calders"
    ],
    "abstract": "Realistic virtual forests combined with 3D radiative transfer (RT) simulation offer a powerful instrument for remote sensing validation, sensitivity analysis, and synthetic data generation. However, detailed reconstruction of virtual forests from terrestrial laser scanning (TLS) data remains labour-intensive. We present a near-automated workflow for reconstructing explicit mesh-based virtual forest replicas from TLS point clouds using open-source tools, combining RayExtract for terrain extraction, individual tree segmentation, and quantitative structure model fitting, with LeafGen for foliage mesh generation. We demonstrate the workflow by reconstructing six 70x70 m leaf-on temperate deciduous forest plots from Patagonia National Park, Chile, and use the virtual forest scenes in two RT experiments: TLS simulation with Helios++ and Sentinel-2 multispectral top-of-atmosphere (TOA) bidirectional reflectance factor (BRF) simulation with Eradiate. Automated tree segmentation substantially reduced reconstruction effort with limited impact on vertical plant area density distributions (relative mean absolute differences on vertical wood and leaf area density profiles of 10.1 % and 11.8 %) and Sentinel-2 TOA BRF simulations (< 1 % mean difference for all spectral bands). Simulated TLS scans showed strong visual agreement with the real data, and Sentinel-2 simulations captured spectral and inter-plot variation. However, discrepancies of up to ~30 % were observed for some spectral bands, indicating remaining limitations and uncertainties in scene reconstruction and RT simulation. Finally, we demonstrate how the virtual forests enable the generation of synthetic point clouds and optical imagery of high spatial resolution with known ground truth. This open, scriptable framework provides a scalable basis for improved physically-based forest remote sensing retrieval across sensors and spatial scales.",
    "published": "2026-12-26T02:29:35Z",
    "updated": "2026-12-26T02:29:35Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.42481"
  },
  {
    "id": "2612.42461",
    "title": "Lightweight Detection of AI-Generated Text Across Domains: A Comparative Study of TF-IDF and Sentence Embedding Classifiers on the HC3 Benchmark",
    "authors": [
      "Kriti Faujdar",
      "Spurthi Tallam",
      "Smit Kadvani"
    ],
    "abstract": "Most detectors of text written by large language models (LLMs) use fine-tuned transformers or score text with a large language model, which needs a graphics processing unit (GPU). This paper compares five classifiers that run on a central processing unit (CPU): TF-IDF features with Logistic Regression, a Support Vector Machine (SVM), or XGBoost, and sentence embeddings with Logistic Regression or XGBoost. They are tested on five domains of the Human ChatGPT Comparison Corpus (HC3), with data split by question and forum templates removed from human Medicine answers. In-domain, TF-IDF+SVM has the highest mean F1-score (0.979 +/- 0.001 over five splits). When the test domain differs from the training domain, mean F1 of the TF-IDF models drops to 0.72 to 0.77, while mean AUC-ROC stays at 0.89 to 0.90. Re-tuning only the decision threshold on 20 labelled target-domain answers recovers 38% to 49% of the F1 gap, or 27% to 36% when the imbalanced Open QA test set is left out. Tuning the embedding classifier or using a larger embedding model does not close its gap to TF-IDF. Removing collection artifacts changes F1 by less than 0.03, but in Open QA much of the signal is answer length. TF-IDF+LR trains in under one second and classifies about 8,500 answers per second on a laptop CPU, about 100 times faster than the embedding models. All results come from one dataset and one generator, the original ChatGPT.",
    "published": "2026-12-26T01:29:22Z",
    "updated": "2026-12-26T01:29:22Z",
    "categories": [
      "cs.CL",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.42461"
  },
  {
    "id": "2612.42458",
    "title": "Put the Gold Labels on the Shortcut-Breaking Data: Label Allocation for Robust Distillation from LLM Teachers",
    "authors": [
      "Seunghui Jwa",
      "Minsu Oh",
      "Chanjun Park",
      "Yeo-Chan Yoon"
    ],
    "abstract": "Small classifiers are distilled from a large language model teacher's labels and made robust by adding training pairs that break a shortcut, a surface cue that often points to the right label but can mislead models that ignore meaning. The out-of-distribution gain of these added pairs is partly lost through the teacher's labels on them: over three sentence-pair tasks and five teachers, it is smaller than under human (gold) labels in 13 of 15 cases. The loss is tied to which pairs the teacher labels, not only how often it errs: gold labels on the added pairs restore the gain, gold labels on the original pairs (the base) do not, and equally many teacher errors cost more on the added pairs. For out-of-distribution accuracy, human labels should go to the added pairs, not where the teacher is least confident. This rule, Gold-on-Added (GoA), significantly beats plain distillation and the reverse allocation in all seven teacher-task combinations and is ahead of or equivalent to uncertainty allocation, which is more accurate in-distribution. If an auxiliary classifier labels the remaining pairs, an eighth of the gold labels, split over both sets, averages within .01 of all-gold in-distribution accuracy and exceeds its out-of-distribution accuracy.",
    "published": "2026-12-26T01:25:12Z",
    "updated": "2026-12-26T01:25:12Z",
    "categories": [
      "cs.CL",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.42458"
  },
  {
    "id": "2612.42455",
    "title": "CA-Seg: An attribute-based medical image segmentation framework for unified out-of-distribution medical image segmentation",
    "authors": [
      "Yunxiang Liu",
      "Johan Verjans",
      "Vu Minh Hieu Phan",
      "Zhibin Liao"
    ],
    "abstract": "Accurate medical image segmentation is challenging due to the high variance of out-of-distribution (OOD) data, which is costly for acquisition and annotation. However, existing methods often focus on the sub-scenarios of the OOD problem (eg, Domain generalization) and approach this via a pretraining and fine-tuning domain adaptation paradigm, which does not explicitly utilize the intrinsic semantic relationship among those OOD tasks. To address this problem, we introduce a novel Attribute-Based Segmentation (CA-Seg) method to unify the OOD problems, where only the OOD object class semantic information is required to bridge the domain gap. CA-Seg contains two stages of learning: high-level semantic abstraction learning and low-level visual pattern learning. In the first stage of the training phase, we extract morphological knowledge of the tissue/organ of interest using an off-the-shelf Vision-Language Model (VLM), leveraging its rich language and image pattern association ability to describe class semantics into a set of human-understandable text attributes. Subsequently, the concepts serve as a condition to guide the low-level visual pattern learning by using the flow-matching or dice loss. During the adaptation phase, CA-Seg only requires the OOD class labels to rebind the attributes and the target object class to achieve good segmentation performance. CA-Seg addresses the limitations of data scarcity in the broad OOD problems and is computationally efficient in adapting to the OOD data, making it ideal in resource-constrained settings. We evaluated CA-Seg on 3 common OOD tasks in medical image segmentation, demonstrating a high cross-domain segmentation performance with limited data availability. Our code is available at https://github.com/iClaude1998/CA-seg",
    "published": "2026-12-26T01:09:11Z",
    "updated": "2026-12-26T01:09:11Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.42455"
  },
  {
    "id": "2612.42451",
    "title": "SEEN: A Student-Directed System for Multipurpose Exploration of Longitudinal Peer Data",
    "authors": [
      "Han Zhang",
      "Dong Whi Yoo",
      "Alex Kale",
      "Mina Lee"
    ],
    "abstract": "College students judge themselves against partial impressions of peers, which can distort perceived norms and contribute to distress. Longitudinal student-life datasets offer a broader view but rarely reach students, and existing peer-data systems usually fix the group or purpose in advance. Informed by formative interviews with 11 students, we built SEEN, a system for contextualizing college experiences by exploring six years of behavioral, wellbeing, and academic data from 745 students. SEEN separates whom students compare with, a reference group they construct and revise, from why they compare, offering where-I-stand, role-model, and solidarity views of the same group. In an exploratory study with 18 students, participants revised questions and groups together as they explored. Seventeen felt better about their situation, and eleven judged their prior sense of where they stood somewhat inaccurate. Yet they wanted finer detail and questioned some inferred measures. We derive design implications for future peer-data systems.",
    "published": "2026-12-26T00:48:25Z",
    "updated": "2026-12-26T00:48:25Z",
    "categories": [
      "cs.HC"
    ],
    "url": "https://arxiv.org/abs/2612.42451"
  },
  {
    "id": "2612.42442",
    "title": "Natural Image and Video Foundation Models Become Strong and Scalable 3D Medical Segmenters",
    "authors": [
      "Yuwen Chen",
      "Guillaume Chabin",
      "Sasa Grbic",
      "Han Liu"
    ],
    "abstract": "Volumetric medical image segmentation is commonly believed to benefit from large-scale 3D medical pretraining. However, such pretraining requires substantial medical data and computational resources, while its necessity remains insufficiently studied, especially as foundation models pretrained on natural images and videos already provide rich and generalizable representations. Meanwhile, existing state-of-the-art methods often require task-specific end-to-end finetuning of large pretrained models, limiting their scalability across diverse medical applications. To address these limitations, we introduce SNIP, a lightweight and Scalable framework that directly adapts frozen Natural Image and video Pretrained foundation models to 3D medical segmentation. Across diverse CT, MRI, and CBCT datasets, SNIP achieves performance comparable to or better than strong 3D medical-pretrained baselines, across multiple data regimes. SNIP also ranks first on the Touchstone benchmark, achieving an average DSC of 91.5%. Our results highlight the strong potential of natural image and video pretrained encoders for effective volumetric medical image segmentation, providing a scalable and competitive alternative to large-scale medical pretraining across diverse medical imaging tasks.",
    "published": "2026-12-26T00:13:53Z",
    "updated": "2026-12-26T00:13:53Z",
    "categories": [
      "cs.CV",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.42442"
  },
  {
    "id": "2612.42439",
    "title": "Reading Is Not Endorsing: Low-Dimensional Control of Religious Claim Endorsement in Language Models",
    "authors": [
      "Yujiao Chen",
      "Jean Farmer"
    ],
    "abstract": "Language models are increasingly used as stand-ins for people, for example to study how customers or voters would respond to a decision. A common way to give a model the views of a group is to have it read the group's texts. This study shows that reading and endorsement can diverge, and identifies an internal intervention that produces endorsement. After reading forty evangelical texts, two open-weight models give affirmative answers to 78% and 89% of questions on twelve religious claims under a direct question, but endorse only 19% and 0% when asked for their own judgment. We train a small adapter to reproduce readers' internal states, then identify sixteen activation directions at a single layer that preserve much of the adapter's effect. Supplying the adapter model's coordinates to a model with no reading texts raises endorsement of the twelve claims from 0% to 58% in Qwen and to 83% in Gemma. In reverse, replacing Qwen religious readers' coordinates with those of unrelated-text readers reduces endorsement from 51% to 17% across 38 claims, without any adapter active. Finally, a small learned map computes the sixteen coordinates from the answering model's own state; without reading texts or a second model at inference, endorsement of 38 claims reaches 74% in Qwen and 89% in Gemma. The belief also carries over into reasoning: after the interventions, models more often give religious explanations for unusual events, while remaining accurate on factual questions.",
    "published": "2026-12-26T00:00:20Z",
    "updated": "2026-12-26T00:00:20Z",
    "categories": [
      "cs.CL",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.42439"
  },
  {
    "id": "2612.42436",
    "title": "Physically Constrained Operational-State Conditioned Reliability Modelling of Borehole Pumps in Decentralised Water Systems",
    "authors": [
      "Blessed Ziyambe",
      "Nnamdi I. Nwulu",
      "Seun O. Olukanmi"
    ],
    "abstract": "Reliability assessments of small pumps in decentralised water systems still rest on a constant, memoryless failure rate, even though such pumps seldom run at a fixed head, flow or water quality. An earlier formulation scaled this rate by a power law of head, flow and total dissolved solids (TDS). We show that the formulation is an exponential proportional-hazards model with log-transformed covariates, and hence a special case of the Cox, Weibull proportional-hazards, and inverse-power-law accelerated-life models. The claim is narrowed to a covariate specification for a small borehole pump, in which head and flow originate from the pump and system curves. The flow enters through a two-sided term about the best-efficiency point, and the exponents are bounded by bearing-life and erosive-wear relations. The only real data available, 41,715 groundwater level measurements and 116 pumping-test records from the National Groundwater Archive for the Cape Winelands, South Africa, contain no failure records and hence these records were utilised in generating physically admissible operating states and not to calibrate the model. Information-matrix, profile-likelihood and Monte-Carlo analyses show that, with the quantities these data can describe, the TDS exponent cannot be identified and the head and flow exponents are confounded (estimator correlation 0.83); some 1,147 failures of monitored pumps would be needed to estimate the head exponent with a standard error of 0.25. In simulation research with known truth, the proposed model predicted held-out failures best only when its own assumptions are held. The contribution of this work is a testable model structure, its data needs, and an open calibration pipeline, not a validated predictive model.",
    "published": "2026-12-25T23:39:18Z",
    "updated": "2026-12-25T23:39:18Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.42436"
  },
  {
    "id": "2612.42431",
    "title": "Evaluating LoRA on Visual Spatial Reasoning with Matched, Shuffled, Blank, and Text-Only Inputs",
    "authors": [
      "Khagendra Khatri"
    ],
    "abstract": "On the Visual Spatial Reasoning (VSR) benchmark, what changes after fine-tuning when a model receives the original image, a substitute image, a blank image, or only the statement? I evaluate Qwen2-VL-7B and SmolVLM2-2.2B before LoRA adaptation and after three fresh training runs per family. Across 2,195 test statements, matched-image accuracy rises by 5.06 percentage points at 7B (paired image-cluster 95% CI [3.53,6.61]) and 3.16 points at 2B ([1.98,4.32]). With one fixed image shuffle, the matched-minus-shuffled gap widens by 4.40 points ([2.77,6.05]) and 3.16 points ([1.84,4.50]), respectively. Shuffled accuracy changes little. On the 1,674 rows whose source image is absent from the full training manifest, matched gains persist at +4.56 [2.74,6.37] (7B) and +2.75 [1.41,4.07] (2B) points. The control predictions reveal a strong preference for one answer that depends on the checkpoint and input format. At 7B, the base checkpoint answers false on every blank-image and text-only input. After tuning, it answers true on 8.0--9.7% of blank-image inputs and 24.7--30.1% of text-only inputs. Relation substitutions elicit more answer changes in both families. On pairs scored as invariant to horizontal reflection, answer agreement stays near 89% while agreement with both assigned labels rises. The edited labels lack independent human validation. No evaluation image--statement pair occurs in the training manifest, although 491 of 2,195 evaluation rows (22.4%) share a source image with the training partition.",
    "published": "2026-12-25T23:29:16Z",
    "updated": "2026-12-25T23:29:16Z",
    "categories": [
      "cs.CV",
      "cs.CL",
      "cs.LG",
      "cs.RO"
    ],
    "url": "https://arxiv.org/abs/2612.42431"
  },
  {
    "id": "2612.42406",
    "title": "Spatial-RSI: Recursive Harness Evolution for Agentic Spatial Reasoning",
    "authors": [
      "Yi Ge",
      "Junru Lin",
      "Yinyi Luo",
      "Xirui Li",
      "Zhaolong Su",
      "Jia-Bin Huang",
      "Heng Huang"
    ],
    "abstract": "Humans reason about space by abstracting a scene into a mental model, forming conjectures within it, and building on what has worked before. Existing spatial agents, by contrast, answer each question with a pre-composed workflow over a set of perception tools. These tools cover many capabilities, from grounding objects to recovering depth and motion. Which of them a given question needs is hard to tell, so a designer fixes the choice by hand. Once the workflow runs, nothing checks whether a step was right, and the experience it carries across remains unchecked. Recursive self-improvement could address these gaps. In spatial reasoning, however, an agent that rewrites itself has no ground truth to tell improvement from drift. We present Spatial-RSI, a spatial harness that evolves itself while the underlying model stays fixed. Like human reasoning, this harness rests on three ideas: abstraction, conjecture, and recursion. Through abstraction, Spatial-RSI maps each query to a spatial problem it can test. Through conjecture, the harness treats every change to its workflow as a hypothesis and keeps the change after a test confirms it. Our simulator, SimSpace, supplies these tests by building simple scenes that pose the spatial problem and computing their answers from geometry. Through recursion, experience accumulates as tested structure that later revisions build on. Across nine spatial reasoning benchmarks spanning four domains, Spatial-RSI consistently improves the Gemma-4-31B backbone by 16.4 points on average, outperforms the strongest spatial agent by 5.1 points, and generalizes across backbones of different scales. Our further analysis of SimSpace and the self-evolving process shows that geometric feedback provides a solid foundation for harness self-improvement in agentic spatial reasoning.",
    "published": "2026-12-25T22:14:07Z",
    "updated": "2026-12-25T22:14:07Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.42406"
  },
  {
    "id": "2612.42403",
    "title": "RaTrack2: Revisiting Moving Object Detection and Tracking with 4D Radar Point Cloud",
    "authors": [
      "Aldrich Zhijun Pan",
      "Hantao Zhong"
    ],
    "abstract": "4D imaging radars offer a robust and affordable means of perceiving dynamic environments. Our previous work, RaTrack, advocated class-agnostic tracking of moving objects without 3D bounding boxes, based on motion segmentation and clustering of radar points. In this work, we present RaTrack2, which builds on this idea and revisits each of its modules. RaTrack2 combines a lightweight backbone network that explicitly exploits the Doppler measurement over several frames, a size-aware clustering of the moving points, and a Kalman filter-based data association. We also refine the point-based evaluation so that all methods are assessed in the same way. On the View-of-Delft dataset, RaTrack2 attains 88.7 HOTA and 96.8 sAMOTA, compared to 69.7 and 80.5 for the best box-based baselines, with a network of 0.52 M parameters that is trained in about six minutes on a laptop GPU.",
    "published": "2026-12-25T22:05:45Z",
    "updated": "2026-12-29T15:10:44Z",
    "categories": [
      "cs.CV",
      "cs.RO"
    ],
    "url": "https://arxiv.org/abs/2612.42403"
  },
  {
    "id": "2612.42395",
    "title": "InkPulse: From Situated Observations to Scalable Analysis of Human-AI Co-writing",
    "authors": [
      "Ruizi Wang",
      "Yuxin Chen",
      "Peilin Li",
      "Qian Yang",
      "Qianwen Wang"
    ],
    "abstract": "Effective human-AI collaborative writing depends not only on AI design choices but also on the interaction strategies people employ. However, studying these interactions at scale is difficult. Qualitative analysis preserves context but is labor-intensive, while automatic analyses obscure fine-grained patterns. We present InkPulse, a visual analytics system that helps analysts turn situated observations of individual writing sessions into inspectable, revisable, and reusable pattern specifications. Specifically, analysts identify a promising fine-grained pattern in the visualization of human-AI interactions, explain its significance in natural language, and iteratively refine its specification to retrieve similar patterns across sessions and datasets. Retrieved results can then reveal the relationship between co-writing outcomes and particular fine-grained patterns. Across 15 case-derived patterns, InkPulse shows higher retrieval precision than LLM-only pattern search. Case studies and a user study with eight researchers show first-time users completing the workflow, operationalizing a described pattern, and independently discovering diverse fine-grained patterns, while revealing a tension between precise retrieval and serendipitous exploration.",
    "published": "2026-12-25T21:37:55Z",
    "updated": "2026-12-25T21:37:55Z",
    "categories": [
      "cs.HC"
    ],
    "url": "https://arxiv.org/abs/2612.42395"
  },
  {
    "id": "2612.41457",
    "title": "Rethinking Scene Graphs in the Foundation Model Era: From Visual Relations to World-State Abstractions",
    "authors": [
      "Shengqiong Wu",
      "Michael Ying Yang",
      "Long Chen",
      "Angela Dai",
      "Ranjay Krishna",
      "Hao Fei"
    ],
    "abstract": "Scene graphs were introduced to describe the objects in an image and the relations between them. Researchers have since extended them to environments observed from many viewpoints, to scenes that change over time, and to states over which embodied agents plan and act. Multimodal foundation models are trained to answer questions about objects, their attributes, and their relations without explicit scene graphs, so it is not evident when an explicit scene graph is worth building. This survey examines that question for scene graphs extracted at test time to reason or act, and for those used in training. We study scene graphs of images, text, videos, 3D scenes, and 4D sequences, how they represent space and time, and how they support downstream tasks. For each task, we ask whether a scene graph keeps all the information that the task needs, which we call state sufficiency, and how far published experiments show it. For construction, foundation models supply the vocabulary and the commonsense knowledge, whereas associating entities across observations and updating their states remain open. For use, controlled comparisons show that scene graphs contribute to retrieval, question answering, generation, and simulated navigation, and in the few studies that test it, a model that reads the scene graph alone scores lower than one that reads the raw input. The object states that manipulation needs come mostly from annotation or simulators, and no system yet learns to predict how a scene graph that it estimates itself changes under its own actions. For evaluation, existing metrics measure agreement with sparse annotation, and no standard protocol tests consistency across views or the correctness of updates. We conclude that explicit scene graphs remain worth maintaining for content that has to be checked independently of a foundation model, queried over time, edited, or reused across tasks.",
    "published": "2026-12-24T18:59:57Z",
    "updated": "2026-12-24T18:59:57Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.41457"
  },
  {
    "id": "2612.41456",
    "title": "One Native MLLM to Unify Streaming Spatial Reasoning and Reconstruction",
    "authors": [
      "Yiran Guan",
      "Cheng Wang",
      "Yuhan Liu",
      "Pei Fu",
      "Zhenbo Luo",
      "Jian Luan",
      "Dingkang Liang",
      "Xiang Bai"
    ],
    "abstract": "Answering spatial questions about a video stream requires understanding its geometry, and recovering depth and camera pose makes this understanding explicit. Yet 3D reconstruction models only recover geometry without reasoning, whereas multimodal large language models (MLLMs) output no or only partial geometry, or rely on a separate 3D module. We present Uspace, a native MLLM that unifies streaming spatial reasoning and 3D reconstruction. In a single causal pass over the incoming video, prediction heads decode per-frame dense depth and camera pose directly from the MLLM's hidden states, while the model draws on the same states to answer questions and decide when to respond as frames arrive. Uspace thus requires no external geometry module, as the MLLM itself serves as the online 3D reconstructor. Since online geometry relies on correspondence across frames while standard ViTs process frames independently, we introduce StreamLink, which adds early temporal modeling to the vision encoder and links each frame to past frames before its tokens enter the LLM. We train Uspace on a mixture of geometric and spatial instruction data, and find that geometric supervision in turn improves spatial reasoning. Uspace-4B matches the streaming reconstruction model CUT3R in Co3Dv2 pose and surpasses it in KITTI video depth, while the same weights reach 74.2 on VSI-Bench, the best among the compared spatial MLLMs. It further attains an answer-timing accuracy of 96.1% on Stream3D-Bench and processes each streamed frame in about 33 ms on a single GPU. These results suggest that 3D reconstruction and spatial reasoning, long handled by separate models, can be served by one simple MLLM.",
    "published": "2026-12-24T18:59:56Z",
    "updated": "2026-12-24T18:59:56Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.41456"
  },
  {
    "id": "2612.41455",
    "title": "WorldShop: Training-Free Scene Editing for Interactive World Models",
    "authors": [
      "Kiymet Akdemir",
      "Yusuf Dalva",
      "Pinar Yanardag"
    ],
    "abstract": "Autoregressive world models turn a single reference image into an explorable environment, generating unseen content chunk by chunk as the user navigates. However, while these models allow users to control how a world is explored, revising content that has already been generated remains challenging. Existing approaches either require specialized training or rely on offline editing pipelines that disrupt interactive generation. We introduce WorldShop, a training-free framework for in-rollout world editing, enabling persistent modifications to previously generated content during ongoing exploration. Our key insight is to treat the model's context memory as the editing interface. WorldShop projects overlapping memory observations into a unified panorama, applies the requested edit, and synchronizes the changes across the stored latent history. The updated memory then guides subsequent generations through the model's existing autoregressive retrieval mechanism, allowing edits to persist across camera motion and revisits. Without requiring additional training or architectural modifications, WorldShop supports object replacement, insertion, removal, and restyling guided by text or reference images. Experiments demonstrate substantial improvements over existing baselines, achieving 97.0% local and 99.0% global edit success, compared with 80.0% and 38.0% for the strongest baseline, respectively.",
    "published": "2026-12-24T18:59:54Z",
    "updated": "2026-12-24T18:59:54Z",
    "categories": [
      "cs.CV",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.41455"
  },
  {
    "id": "2612.41454",
    "title": "WAM Beats VLA on Most Tasks in a Controlled Comparison",
    "authors": [
      "Ying Wu",
      "Boxuan Dong",
      "Heshuai Li",
      "Xuanchen Liu",
      "Yuanhao Guo",
      "Junyi Hu",
      "Weijia Wu",
      "Zhenxiong Tan",
      "Weihao Yu"
    ],
    "abstract": "Comparisons between vision-language-action models (VLAs) and world action models (WAMs) usually conflate differences in pretrained backbones, action experts, and training data. We present a controlled comparison built on two pretrained backbones of comparable scale: Qwen3-VL-8B, and Wan2.2-TI2V-5B with its frozen 5.7B UMT5-XXL text encoder. We pair each backbone with an independently trained 638M-parameter flow-matching action expert of identical design, and train the resulting policies, Q-VLA and W-WAM, on the same robot demonstrations and training schedules. Following Fast-WAM, W-WAM predicts future frames only during training, so both policies generate actions directly from the current observation at inference. W-WAM beats Q-VLA on most tasks: it wins 62 of 114 tasks across LIBERO, RoboTwin, and RoboCasa, with 20 ties, and achieves higher overall success on all three benchmarks. Under perturbations, it wins 29 of 40 tasks on LIBERO-Plus and 32 of 40 on LIBERO-Pro, and its lead in overall success grows from 1.05 percentage points on LIBERO to 6.43 and 9.08, respectively. Across four real-world tasks, W-WAM completes 78% of standard trials versus 72% for Q-VLA, and 40% versus 26.67% with distractors. The gap also widens with more data: on RoboCasa, doubling the demonstrations while halving the epochs raises W-WAM success from 60.25% to 64.92%, while Q-VLA declines from 57.25% to 51.50%. The advantage comes from video supervision: it raises success by 10.65-16.00 points across six benchmark and data-scale settings, and without it W-WAM trails Q-VLA in all six. Letting W-WAM's action expert also attend to future video tokens during both training and inference adds a further 0.50-4.67 points over standard W-WAM. Code repository: https://github.com/iPPLab/WAM-vs-VLA",
    "published": "2026-12-24T18:59:52Z",
    "updated": "2026-12-24T18:59:52Z",
    "categories": [
      "cs.RO",
      "cs.AI",
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.41454"
  },
  {
    "id": "2612.41453",
    "title": "StreamFork: Ultra-Fast Parallel Streaming Video Reasoning",
    "authors": [
      "You Qin",
      "Bobo Li",
      "Roger Zimmermann",
      "Hao Fei"
    ],
    "abstract": "Streaming video assistants decide at every update whether to stay silent, record or reply, but replies are rare, so their cost is dominated by waiting. Common proactive designs call the answer generator for each waiting decision, and separate monitors for concurrent requests re-encode the same frames. We present StreamFork, a dual-system framework for parallel streaming video reasoning. A lightweight monitor scores each decision without decoding and calls a frozen responder only when needed. Each update is encoded once into a bounded cache shared by all requests, and AV-Fork Attention gives each request a private branch that matches a separate pass in exact arithmetic. A cumulative-sum rule and episode tuning time the first alert. With a visual 4B monitor, StreamFork improved all four proactive benchmarks with 41.4% to 99.4% fewer calls to OneStreamer-4B and raised OmniMMI-PA first-alert accuracy from 50.5% to 64.0%. It cut service time per update by 3.53$\\times$ on ProactiveVideoQA, and shared encoding made monitoring 8.36$\\times$ faster with 16 concurrent requests.",
    "published": "2026-12-24T18:59:52Z",
    "updated": "2026-12-24T18:59:52Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.41453"
  },
  {
    "id": "2612.41449",
    "title": "RGBX-SR: RGB-Guided Intrinsic Super-Resolution",
    "authors": [
      "George Z. Wei",
      "Michael Fischer",
      "Krishna Kumar Singh",
      "Jae Shin Yoon"
    ],
    "abstract": "Intrinsic properties such as depth, surface normals, albedo, and irradiance support a range of vision and graphics tasks, yet existing prediction models often produce low-resolution outputs. We address the problem of upsampling and restoring low-resolution intrinsic maps using high-resolution RGB images as guidance. A key challenge is that boundaries in RGB images do not necessarily correspond to those in intrinsic maps, as different intrinsic properties exhibit distinct geometric, material, and illumination discontinuities. This makes it difficult to selectively transfer high-frequency details from RGB images. To address this challenge, we propose RGBX-SR, a unified intrinsic super-resolution framework trained across multiple modalities to leverage shared scene information while accounting for their distinct relationships with RGB guidance. We further introduce multi-task boundary supervision to distinguish intrinsic-specific discontinuities and support structural reconstruction. Building on a pretrained flow-based image prior, we adopt two-stage training to first adapt the model to intrinsic reconstruction through conditional flow matching, then specialize it for deterministic, single-step refinement from low-resolution predictions, eliminating iterative sampling at inference. Experiments on high-resolution benchmarks demonstrate the effectiveness of our approach in recovering fine structures and refining intrinsic predictions. The project page is available at https://gzhihongwei.github.io/rgbx-sr/.",
    "published": "2026-12-24T18:59:34Z",
    "updated": "2026-12-24T18:59:34Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.41449"
  },
  {
    "id": "2612.41447",
    "title": "Strongly Language-Centric Causal World Models",
    "authors": [
      "Shengqu Cai",
      "Jiuhai Chen",
      "Zhiyang Xu",
      "Hansheng Chen",
      "Boyang Deng",
      "Ceyuan Yang",
      "Zhengzhong Liu",
      "Lvmin Zhang",
      "Maneesh Agrawala",
      "Leonidas Guibas",
      "Gordon Wetzstein"
    ],
    "abstract": "World models predict how a scene progresses given actions, instructions, or goals. Much of this progression can be effectively modeled in text, yet today's video world models mostly use language as a shallow prompt or a plan written once per clip. We define language centricity along two dimensions: language granularity, measured by text tokens per frame and text update frequency, and language integration, how closely the language model and video generator work together. Arguing that language is a more effective way than pixels for a world model to handle cause and effect, we push language centricity along both dimensions: every few frames, a language model generates the next dense state, a fine-grained description that tries to capture as much as possible, and a flow-matching video generator acts only as a renderer for whatever the text leaves out. The two share attention over the interleaved history and are trained jointly, narrowing the information gap between text and video. We evaluate on the two central challenges of world models, rollout stability (drifting) and memory, and find that this strongly language-centric design greatly improves both.",
    "published": "2026-12-24T18:59:21Z",
    "updated": "2026-12-24T18:59:21Z",
    "categories": [
      "cs.CV",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.41447"
  },
  {
    "id": "2612.41443",
    "title": "PixRenderer: VAE-Free Streaming Generative Reference Rendering",
    "authors": [
      "Guian Fang",
      "Dongyue Lu",
      "Shengju Qian",
      "Hanlin Chen",
      "Dixuan Lin",
      "Junchao Huang",
      "Lutao Jiang",
      "Yuchao Gu",
      "Xin Wang",
      "Mike Zheng Shou"
    ],
    "abstract": "Generative reference renderers turn the rough output of a game engine or simulator into photorealistic video. Interactive use asks for efficiency, since each chunk must appear with little delay, and for controllability, since a reference can be anything from a precise depth map to a few coarse boxes. The 3D VAE in current renderers works against both: it slows down the input, tints the output with the colours of the reference, and takes longer to decode a chunk than few-step denoising takes to generate it. We present PixRenderer, a 5B VAE-free streaming generative renderer that runs entirely without one at inference. For the input, VAE-Free In-Context Structure Conditioning learns geometry from references with randomly changed colours and reuses the encoded structure across denoising steps, while a user-set adherence strength decides how closely each reference is followed, even after distillation to four steps. For the output, a Feature-Coupled Streaming Decoder maps the internal features of the frozen backbone straight to pixels with 2D convolutions and fuses them over time to keep motion smooth. At the same overall quality as an otherwise identical model with the 3D VAE, PixRenderer runs twice as fast on a single GPU, needs nearly half the peak memory, and responds 2.3x sooner. On two workstation GPUs, it reaches real time at 25.65 FPS. It also outperforms streaming renderers of similar size in general rendering, long-horizon rollouts, and geometry-conflict control, showing that speed need not come at the expense of quality or control.",
    "published": "2026-12-24T18:59:08Z",
    "updated": "2026-12-24T18:59:08Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.41443"
  },
  {
    "id": "2612.41441",
    "title": "Can Video Models Retake Dynamic Scenes from Extreme Viewpoints?",
    "authors": [
      "Wei Cao",
      "Hao Zhang",
      "Jiapeng Tang",
      "Yuxuan Xue",
      "Yulun Wu",
      "Yingying Li",
      "Ning Yu",
      "Yaoyao Liu"
    ],
    "abstract": "Camera redirection aims to replay a monocular source video along a target trajectory. Recent video models generate plausible redirected videos, but evaluations miss clear failures. A generated video may ignore the trajectory, distort the moving subject, or misplace it in the target view. Reliable evaluation needs references along the trajectory, yet existing sources are limited. Synthetic data has a domain gap, multi-camera capture covers only recorded views, and most internet videos come from a single camera. As a result, evaluations on real videos rely on realism or semantic metrics, which do not measure camera following or subject preservation. To tackle this, we introduce RetakeBench, an object-centric benchmark for evaluating camera redirection of real dynamic videos under extreme viewpoint changes. Its training-free pipeline builds pseudo-4D ground truth by reconstructing each source video as a 4D scene and completing the moving subject, so the same dynamics can be retaken along multiple trajectories. Based on this ground truth, we measure camera accuracy and propose object fidelity. On 83 cases and seven models, CLIP, FID/FVD, and VBench often reward videos that miss the trajectory or break the subject, whereas our metrics agree with human judgment.",
    "published": "2026-12-24T18:58:34Z",
    "updated": "2026-12-24T18:58:34Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.41441"
  },
  {
    "id": "2612.41439",
    "title": "Seasoned Place: Benchmarking Spatial Understanding for Seasoned Robots",
    "authors": [
      "Jonguk Cheon",
      "Jeonghwa Heo",
      "Seokjin Park",
      "Yeonsoo Park",
      "Gyeongrak Choe",
      "H. Jin Kim",
      "Youngseok Jang"
    ],
    "abstract": "Robots that repeatedly operate in one place should become seasoned, learning how users' activities change object arrangements. Studying this ability requires long histories linking object states to the activities behind their changes. We introduce Seasoned Place, a real-world benchmark spanning two rooms, 180 chronologically ordered sessions, and 362 object instances. It provides RGB-D, LiDAR, and IMU observations, persistent instance identities, per-session 6DoF poses and complete meshes, and event annotations explaining object changes. Five tasks evaluate both the construction of place histories and their use for mapping, prediction, and event inference. Experiments show that time supports prediction within familiar routines, while events become important when timestamp-event correspondence is disrupted. Under this condition, adding events to an LLM baseline using history and time raises receptacle accuracy on changed objects from 39.5% to 79.9%. These findings establish the importance of evaluating temporal regularities and activity context separately when developing seasoned robots.",
    "published": "2026-12-24T18:58:21Z",
    "updated": "2026-12-24T18:58:21Z",
    "categories": [
      "cs.RO",
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.41439"
  },
  {
    "id": "2612.41437",
    "title": "RUA-R1: Scaling Reinforcement Learning across Heterogeneous Simulators for Robot-Use Agents",
    "authors": [
      "Zhexuan Xu",
      "Yuchen Yan",
      "Zuojun Li",
      "Ke Cheng",
      "Changwei Peng",
      "Hao Lin",
      "Chunyang Zhu",
      "Zhen Guo",
      "Zhanpeng Huang",
      "Ranwen Jia",
      "Caizimu Shen",
      "Jialin Zhang",
      "Xu Fu",
      "Lei Ke",
      "Zhijun Chen",
      "Yanghao Li",
      "Wenhao Tang",
      "Wenbo Li",
      "Yinuo Chen",
      "Qi Yao",
      "Ke Yang",
      "Weiyang Wang",
      "Shengbang Liu",
      "Yufan Chen",
      "Haoyang Yu",
      "Tianlin Li",
      "Quanlu Zhang",
      "Boxun Li",
      "Feng Gao",
      "Chao Yu",
      "Yu Wang"
    ],
    "abstract": "Recent advances in robot-use agents (RUAs) show that vision-language models can learn manipulation via online reinforcement learning (RL) without costly teacher demonstrations. Yet scaling tasks within a single simulator still shares one physical model; training across simulators introduces variations in appearance, dynamics, and embodiment that complicate exploration and training, but can improve generalization. We introduce RUA-R1, a generalist RUA trained from Qwen3.8-27B via online RL alone across 13,890 scenarios spanning seven simulators, five physics engines, and ten robot embodiments. To support learning at this scale, RUA-Harness enables cross-embodiment exploration through 3D geometric perception, action chunking, and a shared coordinate frame; RUA-Infra balances asynchronous rollouts despite a 20x episode-duration skew; and DAGPO (Decoupled Asynchronous Group Policy Optimization) pairs asynchronous optimization with a progressive frontier curriculum. Our central finding is that simulator diversity changes how physical generalization scales with experience. At a fixed update budget, training on more simulators improves sample efficiency and transfer. As interaction scales, uniform training in fixed domains plateaus, whereas pairing broader simulator and task coverage with frontier sampling sustains gains across unseen perturbations, simulators, and embodiments. Across LIBERO, LIBERO-PRO, RoboLab-120, and RoboTwin 2.0, RUA-R1 reaches 80.0% average success (+60.1 percentage points over Qwen3.8-27B), achieving 89.0% on LIBERO and 88.3% on zero-shot LIBERO-PRO while preserving general multimodal, math, and coding capabilities. RUA-R1 transfers zero-shot to four single- and dual-arm physical robot platforms, matching GPT-6 Astra in paired trials with up to a 3.1x end-to-end speedup.",
    "published": "2026-12-24T18:58:11Z",
    "updated": "2026-12-24T18:58:11Z",
    "categories": [
      "cs.RO",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.41437"
  },
  {
    "id": "2612.41435",
    "title": "Ramulus: A Multi-Agent System for Sustained Research, from First Idea to Closure",
    "authors": [
      "Guanlin Mo",
      "Kangke Cheng",
      "Hu Ding"
    ],
    "abstract": "Hard research problems are solved over the long term. A question is posed, partial results accumulate over years, and the line of research ends only when the question is closed. Agents built on large language models can now prove research-level theorems, but one agent covers only a short part of such a line: its judgment degrades over a long session, and its work ends with the session. Here we present Ramulus, a multi-agent system for sustained research. Ramulus keeps each line of research in a tree of claims that an ordinary program maintains, so the research continues from one agent to the next and from one campaign to the next. Ramulus determined the worst-case stretch factor of planar Delaunay triangulations, a problem that had been open for nearly four decades. The best known bounds were 1.5932 from below and 1.5949 from above. Ramulus proved in two different ways that the value is exactly 1.5934986... The first proof took two campaigns: one found a candidate for the exact value, together with constructions that approach it from below, and the next started from its claims and proved the value. The second proof works directly on the triangulations, without the chains of disks through which the best bounds had been proved since 2011. We have checked both proofs, and their numerical steps are verified with interval arithmetic. Ramulus also starts lines of research. From one paragraph that describes a topic, it poses research questions and assesses the impact, novelty and feasibility of each question after a first attempt to answer it. A campaign on one of these questions produced a complete study that certifies, query by query, what a dense retrieval index cannot retrieve. Together, these results span every stage of a line of research, from the first idea to closure.",
    "published": "2026-12-24T18:57:07Z",
    "updated": "2026-12-24T18:57:07Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.41435"
  },
  {
    "id": "2612.41068",
    "title": "Plan Where You Can Predict: Continuous Visual Semantics for Video Generation",
    "authors": [
      "Ye Tian",
      "Chao Tang",
      "Qingyu Shi",
      "Wanggui He",
      "Mushui Liu",
      "Aixi Zhang",
      "Jason Li",
      "Hao Jiang",
      "Yunhai Tong"
    ],
    "abstract": "Text-to-video diffusion models rely on prompts that often leave scene layout and motion underspecified. We propose Prax, a framework where a multimodal large language model (MLLM) autoregressively predicts continuous visual tokens as direct conditioning for a video diffusion transformer. This direct interface avoids both quantization error and secondary MLLM re-encoding. Our key observation is that high-dimensional vision features provide strong oracle guidance, yet lose much of that benefit when predicted from text. We therefore learn a compact channel bottleneck to trade minimal oracle fidelity for much stronger predictability. Within this space, teacher forcing trains on reference histories, whereas inference relies on sampled predictions. Perturbing training histories narrows this gap, but fixed reference targets may conflict with valid choices in the altered history. We therefore introduce History-Adaptive Supervision (HAS), which shifts the next-group target by the preceding group's feature residual, preserving the local reference increment. We further introduce Temporal Semantic Alignment (TSA) to couple sampling noise across groups and inject temporal positions into cross-attention, and post-train the predictor with rewards on synthesized videos. With a 5B synthesizer, Prax reaches 82.83 Semantic Score and 27.93 Overall Consistency on VBench. It also extends naturally to instruction-guided video editing, achieving 3.26 on OpenVE-Bench and remaining competitive with several larger unified models.",
    "published": "2026-12-24T14:43:31Z",
    "updated": "2026-12-24T14:43:31Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.41068"
  },
  {
    "id": "2612.41067",
    "title": "DiffraCSP: Asynchronous Dual-Stream Flows for Crystal Generation and Diffraction Inversion",
    "authors": [
      "Hanyu Gao",
      "Bin Cao",
      "Chenlin Chai",
      "Qiang Liu"
    ],
    "abstract": "De novo crystal generation asks which structures could form, yet materials discovery often demands knowing which structure actually formed. We present DiffraCSP, a continuous-flow framework that unifies de novo generation with diffraction-based structure determination. Its dual-stream Transformer reconstructs 3D crystal structures directly from full 1D powder X-ray diffraction (PXRD) profiles and compositional constraints, without prior indexing or space-group assignment. On PXRD-Bench profiles with known element counts and unseen structural prototypes, DiffraCSP recovers 51.46% of structures within 20 candidates, compared with 11.12% for a composition-only model and 35.89% for the strongest PXRD baseline. Without PXRD, the same model generates 1,000 crystals de novo on MP-20 in 6.4 seconds, with 42.68% satisfying all three criteria of stability, uniqueness, and novelty. DiffraCSP thus bridges predictive and experimental materials discovery by proposing novel structures before synthesis and revealing unknown structures after synthesis.",
    "published": "2026-12-24T14:43:06Z",
    "updated": "2026-12-24T14:43:06Z",
    "categories": [
      "cs.LG",
      "cond-mat.mtrl-sci",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.41067"
  },
  {
    "id": "2612.41065",
    "title": "Turning Sampling Uncertainty into Risk Guarantees for MLLM-Based Video Temporal Grounding",
    "authors": [
      "Ao Li",
      "Yongxin Ge",
      "Huijun Liu",
      "Shuanghong Huang",
      "Heng Zhao",
      "Joey Tianyi Zhou"
    ],
    "abstract": "Multimodal large language models are now the prevailing approach to video temporal grounding, verbalizing the timestamps of a queried moment in a textual response. Such a response is equally fluent whether its timestamps are accurate or erroneous, providing no calibrated indication of how reliable the estimate is. In this paper, we formalize reliable temporal grounding as a risk control problem and turn the point estimate into an interval with a bound on the risk of missing the event. Making such intervals adapt to per-query difficulty requires estimating how far each boundary may deviate outward, typically by training an auxiliary regressor. We show that generative grounders already carry this signal. Sampling the same query multiple times produces a distribution over timestamps whose per-boundary spread estimates the required outward expansion. Building on this observation, we propose Conformal Temporal Grounding (ConfTG), a training-free framework with distribution-free, finite-sample risk guarantees. Specifically, ConfTG calibrates the expansion on calibration data via conformal risk control so that the expected recall exceeds a prescribed level. The validity of this guarantee rests entirely on the calibration step, and a poor spread estimate may widen the intervals but cannot compromise the bound. Experiments confirm that the realized risk matches every prescribed level within split-to-split variation and that the resulting intervals remain practically informative at modest overhead.",
    "published": "2026-12-24T14:42:37Z",
    "updated": "2026-12-24T14:42:37Z",
    "categories": [
      "cs.AI",
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.41065"
  },
  {
    "id": "2612.41059",
    "title": "Signal or Spurious? The Diagnostic Trade-off of Debiasing Medical Vision Foundation Models",
    "authors": [
      "Ritvij Sharma"
    ],
    "abstract": "Removing age and sex from a medical foundation model's features is a standard fairness intervention, and the accuracy it costs is usually read as a fairness-accuracy trade-off. The cost has two explanations. The model may use age or sex as a shortcut, or the disease may change the image along the same directions as aging, as glaucoma and aging both change the optic disc. Only the second is a trade-off against biology. We give a test that separates them: it pairs diseased and healthy patients of the same age and sex, erases again, and subtracts the cost of erasing randomly reassigned demographics. In known-answer experiments, the test ignores added age confounding and detects disease signal planted along the age direction. Across six foundation models on retinal photographs and chest radiographs, erasure costs up to 0.09 AUC, yet after age and sex matching no cost exceeds the test's resolution of 0.005 AUC. Matching on age alone would misread four sex shortcuts as biology, and fine-tuning on a small confounded dataset nearly doubles age dependence at unchanged AUC.",
    "published": "2026-12-24T14:33:48Z",
    "updated": "2026-12-24T14:33:48Z",
    "categories": [
      "cs.CV",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.41059"
  },
  {
    "id": "2612.41051",
    "title": "Mamba-oil: A Compact State-Space Network with Physical Priors for Oil Spill Segmentation in SAR Imagery",
    "authors": [
      "Artem Vrenev",
      "Artem Malyshko",
      "Anton Kanev"
    ],
    "abstract": "Oil spill detection in synthetic aperture radar (SAR) imagery is hindered by a long-tailed class distribution and the systematic confusion of oil slicks with look-alike phenomena. Convolutional networks have limited receptive fields, whereas transformer- and state-space model (SSM)-based methods gain global context at the cost of large parameter budgets. We propose Mamba-oil, a hybrid network that augments a compact visual state-space (VSS) encoder with three priors: a local-variance input channel, a Haar low-frequency bottleneck branch, and prototype-based attention for the oil class. An asymmetric ConvSSM decoder with boundary-aware fusion and attention-gated skip connections restores spatial detail. The network is trained from scratch with a phase-scheduled composite loss designed to improve intersection over union (IoU). On the five-class Oil Spill Detection (M4D) benchmark, Mamba-oil achieves a mean intersection over union (mIoU) of 0.7251 and a look-alike IoU of 0.6123, outperforming the SSM-based OSDMamba by 2.26 and 13.66 percentage points, respectively, with 2.5 times fewer parameters (43.3 M vs. 110 M). Ablation studies quantify the contribution of each component. On the binary Deep-SAR Oil Spill (SOS) benchmark, it is the best of the methods compared under a common protocol on Sentinel-1 and ranks third on PALSAR. Explicit physical priors thus offer an efficient alternative to scaling model capacity.",
    "published": "2026-12-24T14:27:31Z",
    "updated": "2026-12-24T14:27:31Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.41051"
  },
  {
    "id": "2612.41046",
    "title": "A Favorable Regime Between ODE and SDE for Few-Step Diffusion Sampling",
    "authors": [
      "Yihao Bu",
      "Dan Lian",
      "Zhenguo Gao"
    ],
    "abstract": "Few-step diffusion sampling sharpens the tension between ODE and SDE dynamics. At low numbers of function evaluations (NFE), ODE and SDE samplers can reach different quality--coverage operating points, and added stochasticity need not increase Recall. The challenge is therefore not simply whether stochasticity should be added, but which driver properties allow stochastic correction to contribute diffusion without losing finite-step control. We show that this tradeoff is governed by two driver-level quantities, the asymptotic covariance $Q$, which sets the effective diffusion level on the ODE-to-SDE spectrum, and the Poisson solution norm $C_χ$, which controls the finite-step remainder. Gaussian drivers have $C_χ= \\infty$, so this finite-step remainder is not uniformly controlled by the same bound. Balancing the diffusion level set by $Q$ with the finite-step control set by $C_χ$ formalizes a favorable regime for bounded structured drivers with intermediate diffusion strength. This regime directly gives a structured correction method, instantiated as Fast-Driver Sampler (FDS) with the shuffled-Lorenz driver. FDS delivers substantial improvements in few-step sampling quality on DiT-XL/2 and EDM2, outperforming ODE and SDE baselines and advancing the quality--compute frontier of training-free diffusion sampling. At fixed NFE, it reduces FID over ODE by up to 17.5\\% on DiT and 15.4\\% on EDM2. Code is available in our \\href{https://github.com/boolyes1/FDS}{GitHub repository}.",
    "published": "2026-12-24T14:25:51Z",
    "updated": "2026-12-24T14:25:51Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.41046"
  },
  {
    "id": "2612.41040",
    "title": "Manicraft: Agentic Manipulation of Articulated Objects",
    "authors": [
      "Fernando Julio Cendra",
      "Shangzhe Wu",
      "Gül Varol"
    ],
    "abstract": "Learning to manipulate articulated objects requires diverse data that couple hand motion, contact, and part articulation. Capturing such data requires physical objects, human demonstrations, and 3D annotation or reconstruction, and the captured motion must be retargeted and tracked before it can be executed in physics simulation. Agentic coding is emerging as an approach to synthetic data generation, with recent methods constructing articulated 3D assets as executable programs that an agent iteratively runs and revises. We present Manicraft, an agentic framework that extends this approach from asset construction to hand-object interaction, synthesizing manipulation episodes from simulation-ready articulated assets and task instructions. A large language model (LLM) agent selects contact candidates derived from asset geometry, adapts reusable hand templates, assigns hand roles, and writes executable motion programs. It tests these programs in physics simulation and revises them using feedback on contact, articulation progress, and object base motion, without per-object demonstrations or manually annotated affordance keypoints. Using Manicraft, we construct Manicraft-20K, a dataset of 23,316 simulation-ready manipulation episodes over 7,914 object instances from 240 categories. Experiments show that Manicraft outperforms baseline methods on articulated manipulation tasks, and that pretraining on Manicraft-20K data improves performance on hand-object motion generation tasks.",
    "published": "2026-12-24T14:20:46Z",
    "updated": "2026-12-24T14:20:46Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.41040"
  },
  {
    "id": "2612.41038",
    "title": "Explaining Large Entities in Entity Matching",
    "authors": [
      "Muhammed Abdul Majeed Ameen",
      "Balaji Ganesan",
      "Abhishek Seth",
      "Devbrat Sharma",
      "Avirup Saha",
      "Somashekar Naganna"
    ],
    "abstract": "Entity matching decides which records describe the same real-world entity. Matchers link records transitively, so one wrong link can merge two organisations into one large entity that a data steward must explain. We cast this as a counterfactual question, namely which small set of shared values would have to be absent for the entity to fall apart into consistent parts, and we check each explanation by hiding those values from the matcher. Our explainer, LEX-CF, reports the values on the weakest cut of the matcher's links, weighed by counting the fields two records agree on, by querying the matcher or by a graph neural network. On seeded copy errors, chained over-merges and the matcher's own over-merges, with a rule matcher and a learned matcher on synthetic and public data, counting is the most robust choice, querying costs far more without gains, and the graph neural network is the most accurate on synthetic data but transfers poorly. A strong LLM groups records better than either explainer but cites only part of the evidence, and our check makes the values it cites reproduce its split, at some cost in accuracy. The matcher's own over-merges, which mostly hide a single record, remain hard for every method we test.",
    "published": "2026-12-24T14:17:34Z",
    "updated": "2026-12-24T14:17:34Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.41038"
  },
  {
    "id": "2612.41035",
    "title": "WSP4VLA: Cross-Task Generalization in Weight Space Programming for Vision-Language-Action Models",
    "authors": [
      "Hankyeol Kim",
      "Jinwoo Park",
      "Woojun Lee",
      "Jaeik Park",
      "Pilsung Kang"
    ],
    "abstract": "In Weight Space Programming, a large language model writes a program that computes a weight update. To assess the potential of this approach for efficient and stable robot learning, we test how well edits transfer across tasks and which skills the robot retains. We study a program that edits one visual projection in a vision-language-action policy. It uses the projection's original output on a clean image as the target for a perturbed image of the same state. Our experiments with SmolVLA and X-VLA on LIBERO and Meta-World distinguish reuse of the editing rule from reuse of the update itself. Under camera rotation, SmolVLA succeeds in 59.6% of trials before editing and 58.0% with an update from other tasks. Running the same program on each task's images raises success to 77.7%. With one joint edit per visual change, success rises in seven of eight settings on tasks that supply no calibration images. In three of those seven, success falls on clean images. Under blur, however, one X-VLA edit restores 21 of 32 lost successes and retains all 32 successes on clean images. A shared update can thus reduce the need for task-specific observations, but its value depends on which skills the robot retains.",
    "published": "2026-12-24T14:15:06Z",
    "updated": "2026-12-24T14:15:06Z",
    "categories": [
      "cs.RO",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.41035"
  },
  {
    "id": "2612.41032",
    "title": "Human vs. AI: Do Automated Audio Aesthetic Scores By Meta Audiobox Overlap with Human Perceived Music Complexity? A Study of Popular Drum Patterns",
    "authors": [
      "Jakub F. Juranek"
    ],
    "abstract": "Aesthetic judgment of music is increasingly subjected to automated assessment. An important question is whether current models reflect the perceptual dimensions underlying human judgments. We examine the four Music Aesthetic Scores (AES) produced by Meta's Audiobox Aesthetics model using 40 popular-music drum patterns from the Lucerne Drum Patterns (LDP) set, comparing model outputs with complexity judgments collected from 220 participants (Senn et al., 2023). We also investigate which acoustic features influence human and model assessments and whether results are consistent across MP3 and WAV formats. Audiobox Production Complexity showed a weak, non-significant rank correlation with human complexity judgments (rho = +0.29, p = .072, 95% CI [-.03, +.55]). Correlations involving 15 acoustic features revealed that model complexity scores primarily tracked the number and density of note onsets (onset count: rho = +.59). In contrast, human judgments were more strongly associated with the revised syncopation index (rho = +.76), Kolmogorov complexity (rho = +.75), and syncopation index (rho = +.69), although onset count was also relevant (rho = +.62). Random Forest regression further indicated that human perceived complexity was driven primarily by syncopation, whereas model complexity was driven predominantly by onset count. These findings suggest that human listeners and Audiobox rely partly on different acoustic features: listeners respond to both syncopation and event density, while the model primarily captures the latter. Incorporating syncopation-related features or human-derived complexity judgments could improve automated music complexity assessment. The results also highlight limitations of using contemporary aesthetic prediction models as substitutes for human judgments.",
    "published": "2026-12-24T14:13:56Z",
    "updated": "2026-12-24T14:13:56Z",
    "categories": [
      "cs.SD",
      "cs.AI",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.41032"
  },
  {
    "id": "2612.41026",
    "title": "Information-based Invariance, Equivariance, and Expressivity for Graph Neural Networks",
    "authors": [
      "Jasmin Mousavi",
      "Bishwash KC",
      "Kellen Sullivan",
      "Waiyanzaw Tin",
      "Sang Tien Nguyen",
      "Arash Termehchy",
      "Amir Nayyeri",
      "Weng-Keen Wong"
    ],
    "abstract": "Graph Neural Networks (GNNs) leverage the topology of graphs to learn informative representations. It is known that the same information is often represented in nonisomorphic forms. In this paper, we postulate that GNNs should be invariant/equivariant and expressive with respect to these variations. We introduce the notions of invariance/equivariance of GNNs with respect to these variations and prove that current GNN architectures are not invariant/equivariant to these variations. We propose a general approach to modify a GNN to make it invariant/equivariant to these variations. We also generalize the current notion of expressivity to consider these variations and investigate the expressivity of the invariant/equivariant GNNs. Our empirical studies using multiple GNN architectures over real-world graphs indicate that our approach achieves perfect invariance/equivariance and robust accuracy for current GNNs without imposing significant time overhead.",
    "published": "2026-12-24T14:11:33Z",
    "updated": "2026-12-24T14:11:33Z",
    "categories": [
      "cs.LG",
      "cs.AI",
      "cs.DB"
    ],
    "url": "https://arxiv.org/abs/2612.41026"
  },
  {
    "id": "2612.41022",
    "title": "Self Decision Distillation: From Token Prediction to Jev-Like Typed Decision Making",
    "authors": [
      "Haobo Fu",
      "Weiming Liu",
      "Zhengcheng Wang",
      "Hanlin Yang",
      "Xinzhe Ni",
      "Liang Zhu",
      "Zhe Ni",
      "Wentao Zhou",
      "Baofeng Zhang",
      "Liwen Zhu",
      "Wenkai Fang",
      "Yingsha Xie",
      "Xiliang Zhang",
      "Xianliang Wang",
      "Jiahao Wu",
      "Zihang Ma",
      "Xincheng Yao",
      "Haitong Ma",
      "Stefano V. Albrecht",
      "Shumin Deng",
      "Li Shen",
      "Shuai Li",
      "Jialin Liu",
      "Kai Li",
      "Junliang Xing",
      "Fangyun Zhou",
      "Minwen Deng",
      "Qiang Fu",
      "Wei Yang"
    ],
    "abstract": "TypeSafe's System-1 model, Jev, matches frontier large language models (LLMs) on System-1 decision tasks at much lower cost and latency. We study LLM2Jev -- how to adapt a pretrained LLM on labeled tasks into a single-pass Jev model to maximize typed decision quality without autoregressive decoding. Since an LLM's accuracy often relies on autoregressive token-by-token reasoning, we ask whether such reasoning can be distilled into fast intuition, i.e., how Jev makes decisions. To this end, we propose Self Decision Distillation (SDD), where an LLM distills its own reasoning into a Jev student initialized from itself with minimal and effective architectural changes. SDD trains the student with (i) a cross-entropy loss over options via a lightweight scoring head and (ii) an auxiliary, option-conditioned next-token prediction loss supervised by self-generated reasoning rationales via the original pretrained language modeling head (discarded at inference). Moreover, an information bottleneck via an attention mask couples rationale supervision with decision readout, leading to better representations for decision making than label-only supervision. Across multiple System-1 benchmarks, SDD improves data efficiency and final performance over label-only fine-tuning and alternative reasoning distillation baselines. Notably, our SDD-fine-tuned Qwen3-4B-Jev surpasses much larger zero-shot frontier LLMs on the LLM game benchmark Orak, while being on average $\\sim 40\\times$ faster and $\\sim 284\\times$ cheaper in end-to-end serving than the second-best, GPT-6.2 Sol.",
    "published": "2026-12-24T14:09:50Z",
    "updated": "2026-12-24T14:09:50Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.41022"
  },
  {
    "id": "2612.39400",
    "title": "Temporal Prediction and Perception-Guided Compression of Roadside LiDAR Features for Cooperative 3D Detection and Tracking",
    "authors": [
      "Zhenwei Yang",
      "Ruiguo Liu",
      "Yibo Ai",
      "Weidong Zhang"
    ],
    "abstract": "Roadside LiDAR provides geometric information on vehicles that are occluded or outside the field of view of an onboard camera. During transmission, a moving vehicle may travel several meters from its observed position. In this article, we propose a temporal prediction and perception-guided compression method for cooperative 3D detection and tracking under a limited message budget. Given a scheduled query time, the roadside unit estimates a velocity field from two successive scans. A learned gate combines the latest features with those transported to the query time by midpoint integration. To preserve the geometric cues used in camera-LiDAR fusion, we train a multiscale codec with classification and bounding box regression losses from the vehicle perception network. We evaluate the method on real and simulated validation sequences sampled at 10 and 5Hz, respectively, with delays of 200 and 400ms and budgets of 25,000 and 50,000 bytes. We train separate perception-guided codecs for observed and predicted features. At 400ms and 50,000 bytes, replacing the latest observation with the prediction increases the mean average precision for cars from 30.26% to 45.28% on the real sequences and from 47.45% to 53.41% on the simulated sequences. Average multi-object tracking accuracy increases from 32.78% to 52.20% and from 45.39% to 52.54%, respectively. The corresponding average multi-object tracking precision values decrease from 1.405 to 1.141m and from 1.036 to 0.989m. For the predicted features, perception supervision improves all three metrics over reconstruction alone in all eight settings.",
    "published": "2026-12-23T15:57:02Z",
    "updated": "2026-12-23T15:57:02Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.39400"
  },
  {
    "id": "2612.39390",
    "title": "SPM-Nav: Persistent Space--Portal Memory for Zero-Shot Object Navigation",
    "authors": [
      "Yi Liu",
      "Hongda Zhang",
      "Zhongxue Gan",
      "Chun Ouyang"
    ],
    "abstract": "Zero-shot object navigation requires long-horizon search in unseen environments, where effective decisions depend on both target likelihood and accumulated search history. However, existing spatial representations often leave search evidence and progress fragmented, limiting the persistence and reuse of search experience across revisits. To address this issue, SPM-Nav presents a zero-shot object navigation framework centered on Persistent Space-Portal Memory. Each Space maintains a persistent regional search state that consolidates regional semantics, target evidence, historical observations, negative evidence, and search progress across locations and viewpoints. Portals represent traversal-validated inter-Space transitions and preserve reusable connectivity between regions. Building upon this memory, Adaptive Space Search dynamically adjusts local search effort according to accumulated Space states, reducing redundant inspection while preserving essential inter-region connectivity. SPM-Nav is evaluated on HM3D-v1, HM3D-v2, and MP3D, achieving success rates of 70.6%, 83.8%, and 55.7%, respectively. Component ablations and mechanism analyses provide complementary evidence for the roles of persistent search states, reusable inter-Space transitions, and memory-conditioned adaptive allocation.",
    "published": "2026-12-23T15:53:17Z",
    "updated": "2026-12-23T15:53:17Z",
    "categories": [
      "cs.RO",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.39390"
  },
  {
    "id": "2612.39387",
    "title": "Toward autonomous curation of large-scale thermoelectric plot data",
    "authors": [
      "Yifan Sun",
      "Zhi Li",
      "Heyang Chen",
      "Yang Liu",
      "Sunisth Kumar",
      "Ken Kurosaki",
      "Chris Wolverton"
    ],
    "abstract": "Reliable machine learning and data-driven discovery of thermoelectric materials need large amounts of experimental data. In thermoelectrics, much of this data is locked in plots in papers, and digitizing them by hand is prone to error and cannot keep pace with the growing literature. Here we show for the first time, using 50 literature-style figures redrawn from real experimental data, that language models can extract thermoelectric plot data with high accuracy. Closed models are more accurate than open models when queried directly, but the gap largely disappears when the models are equipped with basic coding capabilities to read and measure the images. The best closed and open models accurately extract more than 98% of the symbols with few made-up values, and their performance carries over to six original, unpublished figures. To keep autonomous extraction checkable, we also propose the PixTrace provenance protocol, in which the agent records where in the image each value was read, together with the locations of supporting evidence. On the test figures, keeping this additional provenance record does not negatively impact the agent's extraction accuracy. Together, these results show that accurate, checkable and affordable plot extraction at large scale is possible today. Linked to the corresponding sample information in the text of each paper, the extracted plot data provides a key missing piece of a comprehensive experimental thermoelectric database that can accelerate the design of thermoelectric materials.",
    "published": "2026-12-23T15:50:14Z",
    "updated": "2026-12-23T15:50:14Z",
    "categories": [
      "cond-mat.mtrl-sci",
      "cs.CL",
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.39387"
  },
  {
    "id": "2612.39384",
    "title": "SAIL-JEPA: Bounded Latent Cost Augmentation for Nonlinear Predictive Control of Autonomous Sailboats under Plant Mismatch",
    "authors": [
      "Cosimo Distante"
    ],
    "abstract": "When can a learned forecast change a sailing decision, and does that change improve navigation? SAIL-JEPA uses a joint-embedding predictive architecture to forecast vessel motion over 20\\,s for candidate rudder and wingsail flap commands. A physical model screens the commands. A convex quadratic fitted to their forecast scores augments the nonlinear predictive control objective. Bounding its coefficients limits which physical preferences can be reversed before flap trim. In six-degree-of-freedom simulations across 17 routes and ten operating conditions, the complete system completed 168 of 170 missions, compared with 166 for calibrated control. Solver policy and trim also differed. A factorial experiment attributed one coastal recovery to the learned correction. In a separate comparison on 16 routes with a shared solver policy, the physical objective achieved the highest completion rate (86.11\\%), followed by joint-embedding (84.72\\%) and supervised models (83.80\\%). Across 117 jointly completed cases, joint-embedding models reduced pooled passage time by 0.43\\% relative to physics. Omitting the offshore training route reversed this difference. The bounded interface makes individual interventions auditable, while the evidence for a navigation benefit remains route dependent.",
    "published": "2026-12-23T15:49:11Z",
    "updated": "2026-12-23T15:49:11Z",
    "categories": [
      "cs.RO",
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.39384"
  },
  {
    "id": "2612.38399",
    "title": "Eliciting Applicants' Perceptions of Fairness in Algorithmic Hiring",
    "authors": [
      "Jieyi Zhang",
      "Ye Duan",
      "Liyang Zhang",
      "Chiu Hung Ng",
      "Kaihang Zhang"
    ],
    "abstract": "With the increasing adoption of algorithmic hiring systems, concerns about their fairness have grown. Efforts to enhance fairness largely take the decision-maker's perspective, designing and assessing algorithms at the system level against particular fairness metrics (e.g., statistical parity (SP) and equalized odds (EO)). Applicants, however, may perceive fairness differently. As decision subjects, they typically see only their own outcome and, at best, a few other applicants' outcomes. Their judgment of whether the decision they received was fair is therefore constructed by comparing it with those of other applicants. Drawing on social comparison theory and equity theory, we conceptualize perceived fairness as a judgment constructed through this comparison process, and develop a tool for tracing how it forms and evolves in the algorithmic hiring process. In this tool, a simulated algorithm screens applicants' resumes and selects candidates for the next stage. Participants are instructed to play the role of job applicants and select a resume with structured attributes, after which they are informed of their hiring decisions. Other applicants' resumes and decisions are then disclosed progressively. After each round of disclosure, participants rate how fair they perceive their decision to be. A final questionnaire elicits the referents they compared themselves with and the underlying rationale. A pilot study demonstrates the feasibility of the tool. We further discuss how researchers can configure what is disclosed and how, creating different comparison conditions to study how perceived fairness forms, changes, and diverges from the fairness pursuit at the system level.",
    "published": "2026-12-23T06:02:05Z",
    "updated": "2026-12-23T06:02:05Z",
    "categories": [
      "cs.HC"
    ],
    "url": "https://arxiv.org/abs/2612.38399"
  },
  {
    "id": "2612.38397",
    "title": "Circular Gaze Keyboard with LLM-Assisted Text Entry in Virtual Reality",
    "authors": [
      "Mingyue Tang",
      "Chang Lu",
      "Aiden Wefel",
      "Joseph Torrellas",
      "Elahe Soltanaghai"
    ],
    "abstract": "Gaze-based swipe typing offers a promising approach to silent, hands-free text entry in virtual reality, but conventional QWERTY layouts are poorly suited to imprecise, jittery gaze and lack a natural mechanism for signaling swipe boundaries. We present GazeSwipe, which jointly redesigns the keyboard and decoder for gaze interaction. GazeSwipe places 26 letters on 15 grouped keys arranged in a ring, which reduces visual clutter and the precision required from users. The shared keys make some words ambiguous, and a lookahead LLM decoder resolves them by keeping recent words open and revising them as later words arrive. Evaluation on 180 gaze-swiped phrases from five participants shows that an LLM decoder that looks two words ahead before confirming each word achieves 78.3% word accuracy, 8.4 percentage points higher than a bigram baseline decoder. Our results show the potential of co-designing gaze-adaptive keyboard layouts and contextual language decoding for efficient XR text entry.",
    "published": "2026-12-23T06:00:49Z",
    "updated": "2026-12-23T06:00:49Z",
    "categories": [
      "cs.HC"
    ],
    "url": "https://arxiv.org/abs/2612.38397"
  },
  {
    "id": "2612.38396",
    "title": "Driving-OPD: Learning Complementary Driving Experts with Reward Variance-Aware RL and On-Policy Distillation",
    "authors": [
      "Zhiqi Xia",
      "Yihuan Wang",
      "Jinlong Hu",
      "Yikang Zhou",
      "Congliang Li",
      "Junjie Yao",
      "Chao Lu",
      "Huanran Wang",
      "Zhiyong Cui",
      "Shunping Ji"
    ],
    "abstract": "Reinforcement learning (RL) is increasingly adopted for post-training of Vision-Language-Action (VLA) models in end-to-end autonomous driving. However, existing approaches mainly optimize a single policy, leaving the effect of different RL treatments on driving capabilities underexplored. Under structured driving rewards, we find that GRPO's variance-dependent scaling changes the relative optimization emphasis across rollout groups. Motivated by this, we introduce reward-variance-aware RL, which explores different treatments of variance-dependent scaling to induce complementary driving specializations. Specifically, Dr.GRPO removes standard-deviation normalization and yields a safety-oriented expert, while our Variance-Gated Scaling GRPO (VGS-GRPO) retains controlled variance-dependent scaling and produces a progress-oriented expert from the same base policy and RL data. Building on this finding, we propose Driving-OPD, a three-stage post training framework consisting of supervised fine-tuning (SFT), reward-variance-aware RL for complementary expert learning, and On-Policy Distillation (OPD) for expert integration. We use Win-Margin-Based Scenario Selection and Dual-Teacher Routing to improve multi-expert distillation by providing more effective expert-specific supervision. Without explicit Chain-of-Thought reasoning or additional planning modules, Driving-OPD directly generates trajectories autoregressively and achieves 92.8 PDMS on NAVSIM v1 and 91.4 EPDMS on NAVSIM v2, highlighting the strong post-training potential of autoregressive Driving VLAs.",
    "published": "2026-12-23T06:00:39Z",
    "updated": "2026-12-24T08:07:32Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.38396"
  },
  {
    "id": "2612.38390",
    "title": "S3D-CLIP: Syntactically-Steered Subspace Distillation for Compositional Vision-Language Models",
    "authors": [
      "Siqi Luo",
      "Yuanjun Zhou",
      "Zhenglin Yan",
      "Zhuohao Cao",
      "Chun Ouyang"
    ],
    "abstract": "Contrastive vision-language models enable scalable retrieval through independently indexed global embeddings, but a single global similarity score often obscures attribute bindings and inter-object relations. Existing adaptations either construct composition-specific negatives that can distort CLIP's global space or retain structured, pair-dependent inference, creating a trade-off among compositional accuracy, general capabilities, and retrieval efficiency. We propose S3D-CLIP, a Syntactically-Steered Subspace Distillation framework that uses dependency syntax as training-only privileged supervision, requiring neither constructed negatives nor a test-time parser. Parameter-shared privileged and student paths learn role queries, with feature and relational distillation transferring per-example role targets and cross-example geometry to the parser-free student. These roles condition visual pooling to form attribute and relation cross-modal subspaces, while a preservation objective anchors CLIP's global representation. At inference, cached global embeddings retrieve a top-k shortlist for role-subspace reranking. S3D-CLIP achieves the strongest overall benchmark performance among the evaluated ViT-B-scale models, particularly for grounded attribute binding and inter-object relations, while preserving strong zero-shot classification and bidirectional retrieval. Controlled comparisons and ablations demonstrate the complementary effects of syntax-guided transfer, role-conditioned pooling, and global preservation. A top-k analysis further shows that retrieval accuracy saturates with a small shortlist, yielding a favorable accuracy-latency trade-off.",
    "published": "2026-12-23T05:51:38Z",
    "updated": "2026-12-23T05:51:38Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.38390"
  },
  {
    "id": "2612.38377",
    "title": "Trace Bilevel Skills: Learning Reusable Agent Skills from Execution Traces",
    "authors": [
      "QingChang Ma",
      "Hui Ma",
      "Fei Xing",
      "Yang Xu",
      "Yang Jiao"
    ],
    "abstract": "Large Language Model (LLM) agents are increasingly deployed in long-horizon tasks, yet static parametric knowledge limits their adaptability. Distilling reusable skills from execution traces is promising, but existing methods rely on local heuristics that poorly reflect downstream utility and decouple trace retention from skill updating without provenance control, accumulating noisy, redundant, or conflicting knowledge. To address this, we propose Trace-guided Bilevel Skill Learning (TBS), an optimization-driven framework whose upper level retains high-value, non-redundant traces guided by deployment feedback, while its lower level determines skill additions, deletions, and revisions under evidence-support and edit-compatibility constraints. Exploiting the piecewise-affine lower-level structure, we recast TBS as a response-constrained single-level problem and develop a cutting-plane algorithm with region verification, cut maintenance, and theoretical guarantees. Across diverse benchmarks and LLM backbones, TBS consistently improves task performance with broad cross-model applicability and superior optimization efficiency.",
    "published": "2026-12-23T05:34:27Z",
    "updated": "2026-12-23T05:34:27Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.38377"
  },
  {
    "id": "2612.40615",
    "title": "NetScribe: Learning to Write Robot Policy Networks from Expert Networks",
    "authors": [
      "Wenzhen Li",
      "Haojian Huang",
      "Xiaofang Wu",
      "Chenxu Zhang",
      "Yunlong Jia",
      "Weitao Ma",
      "Xinjie Zhi",
      "Peiwen Wu",
      "Ming Li",
      "Dongfu Yin"
    ],
    "abstract": "Large language models (LLMs) enable zero-shot robotic control without task-specific training: given a language instruction, they either synthesize a control program or directly predict end-effector poses. While effective for quasi-static pick-and-place, both paradigms break down on dynamic and fine-grained manipulation, where the robot must react continuously to visual feedback at every control step. We introduce NetScribe, a vision-language model (VLM) that conditions on a language instruction and initial scene images to autoregressively emit a compact sequence of weight tokens; added to a shared base network, these weights instantiate a closed-loop visual policy that executes immediately with no demonstrations, reward, or gradient updates. Two designs make network writing learnable. First, a writable policy format places all tasks on a frozen visual encoder, a shared base network, and shared low-rank projections so every policy differs only by a short task delta in one coordinate system. Second, we supervise the writer with verified networks rather than trajectories: an automatic expert network factory begins from an LLM-scripted controller, distills it into a state-based policy via DAgger, improves it with PPO, and jointly distills the result into vision-based experts in the writable format. Across Meta-World, ManiSkill3, and RoboDojo, written networks reach 93.2% success on seen tasks and 29.2% zero-shot on held-out objects and tasks under the anytime-success protocol, outperforming fine-tuned $π_{0.5}$ (17.8%); restricting the average to unseen tasks yields 18.5% versus 5.5%. Under the separate fixed-goal, final-state protocol used for code generation, written networks outperform vision-based LLM code generators by over 30 points on dynamic and fine-grained manipulation, and held-out generalization improves steadily as the library of expert networks grows.",
    "published": "2026-12-23T05:32:37Z",
    "updated": "2026-12-23T05:32:37Z",
    "categories": [
      "cs.AI",
      "cs.RO"
    ],
    "url": "https://arxiv.org/abs/2612.40615"
  },
  {
    "id": "2612.38370",
    "title": "APP-DetectLLM: Anti-Parallel Probability for Zero-Shot Detection of LLM-Generated Text",
    "authors": [
      "Wenjun Peng",
      "Fangfang Yuan",
      "Yu Liu",
      "Rushan Geng",
      "Zhiwei Yang",
      "Hongchao Wang",
      "Cong Cao",
      "Yanbing Liu"
    ],
    "abstract": "Large language models (LLMs) can generate text that closely resembles human-written text, highlighting the need for reliable detection of LLM-generated text. However, existing probability-based zero-shot detectors rely on prefix-conditioned token probabilities, which exhibit systematic positional variation and fail to capture complementary information from subsequent context. To address this limitation, we propose APP-DetectLLM, a zero-shot detection method based on Anti-Parallel Probability (APP). Specifically, APP-DetectLLM selectively integrates suffix-conditioned probabilities into forward probability estimates through conditional probability fusion and employs LogRank-based reweighting to emphasize tokens with consistent rankings in both directions. Extensive experiments show that APP-DetectLLM outperforms the strongest baseline by 2.61 and 4.45 percentage points in overall AUROC on HART and DetectRL, respectively, while maintaining robust detection performance across various scenarios.",
    "published": "2026-12-23T05:30:14Z",
    "updated": "2026-12-23T05:30:14Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.38370"
  },
  {
    "id": "2612.38367",
    "title": "Reading More from the Kept Tokens: Receiver-Side Adaptation for Visual Token Compression",
    "authors": [
      "Nihao Niu",
      "Muyun Wu",
      "Jingyuan Zhang",
      "Beibei Han",
      "Yanning Hou",
      "Xiaoyun Wang",
      "Ke Xu"
    ],
    "abstract": "Visual token compression speeds up multimodal LLMs by keeping a small fraction of the visual tokens. Many methods refine which tokens to keep, while the language model that answers from them, the receiver, stays unchanged although, to our knowledge, it was trained only on complete inputs. We ask how much of the loss under compression arises on the receiver side. Holding each compressor fixed and changing only the receiver, we find a loss that is shared across compressors and can be trained away. We trace it to completeness bias: the receiver reads a compressed view as if it were complete. It thus reads only part of the indirect evidence that the vision encoder spreads into other tokens and treats what it no longer sees as absent. We propose Compression-Aware Invariance Tuning (CAIT), which trains a 0.07% LoRA adapter so that predictions on randomly compressed views match the frozen model's own full-view predictions. The full view is a fixed point of this objective, so the objective itself penalizes any change of full-token behavior. The merged adapter adds no inference cost. On Qwen2.5-VL-7B, one adapter improves all nine training-free compressors tested, including merging ones unseen in training, in all 27 settings from 5% to 20% budgets, by up to 6.2 points of mean retention. It also improves a learned compressor, keeps every full-token score within 1.3% of the base model, and transfers to LLaVA-OneVision-1.5-8B.",
    "published": "2026-12-23T05:27:10Z",
    "updated": "2026-12-23T05:27:10Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.38367"
  },
  {
    "id": "2612.36861",
    "title": "ReCASE: Cross-Embodiment Evaluation of Robot Execution Quality",
    "authors": [
      "Weiling Chen",
      "Siyu Liao",
      "Yinhua Wu",
      "Liuxiang Qiu",
      "Tiesong Zhao"
    ],
    "abstract": "Execution quality in robot manipulation is still judged against task-specific rubrics, so the resulting scores are neither comparable across platforms nor reusable on new tasks. In this paper, we show that a single reference behavior video can instead anchor one common quality scale across embodiments. The reference can be a human demonstration or a well-executed robot rollout. Quality is then the similarity between a robot execution and this reference. At deployment, applying this evaluator to a new task needs no per-task criteria or judge tuning and no platform-specific instrumentation. We propose the Reference-anchored Cross-embodiment Action Similarity Evaluator (ReCASE). ReCASE computes this similarity to be insensitive to viewpoint and appearance, to unsynchronized timing, and to kinematic differences. ReCASE instantiates these insensitivities with interaction-centric hand-object features, differentiable stage-level alignment, and a language-conditioned shared human-robot space, and then aggregates multiple views into one score. On a curated RH20T subset covering 104 tasks and three robot configurations, ReCASE reaches PLCC 0.6890 and SRCC 0.7092 against operator ratings, with a mean absolute error of 1.9260 on the 0 to 9 scale. Under brightness, noise, JPEG, and speed perturbations, mean absolute score changes stay below 0.37 points on the 0 to 9 scale. Code will be released after the peer review process.",
    "published": "2026-12-22T11:49:03Z",
    "updated": "2026-12-22T11:49:03Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.36861"
  },
  {
    "id": "2612.36859",
    "title": "Language Models Weigh Reasons: Mechanistic Evidence of Moral Competence",
    "authors": [
      "Pierre Beckmann",
      "Matthieu Queloz",
      "André Freitas"
    ],
    "abstract": "Language models increasingly face choices, as advisors and as agents. Are these choices grounded in moral competence, a responsiveness to what matters in the situation, or merely in surface-level statistical associations? We build a bank of over a thousand normative concepts, spanning values, duties, virtues, emotions and decision procedures, and extract them as linear directions in three open-weight models. We then trace how the models use these concepts on moral dilemmas, both when they answer immediately and when they reason first, i.e. in intuitive and in deliberative moral reasoning. In both modes, they bring a rich variety of concepts to bear, articulating recognisably relevant considerations, and weigh these considerations against one another as reasons for and against each option. This weighing causally drives the choice: turning off the strongest concept often reverses the model's answer. This is mechanistic evidence of moral competence. The same concepts also let us monitor and steer what drives a model's choice. In an agentic-misalignment scenario, they reveal self-preservation as the strongest push towards blackmail in all three models, and steering it changes how often the models blackmail.",
    "published": "2026-12-22T11:48:55Z",
    "updated": "2026-12-22T11:48:55Z",
    "categories": [
      "cs.AI",
      "cs.CL"
    ],
    "url": "https://arxiv.org/abs/2612.36859"
  },
  {
    "id": "2612.36856",
    "title": "Information-Condensed EEG Representations for Open-World Auditory Attention Decoding",
    "authors": [
      "Xue Yuan",
      "Haoran Duan",
      "Haijie Shang",
      "Haotian Liu",
      "Ning Jiang",
      "Jiayuan He"
    ],
    "abstract": "Auditory attention decoding (AAD) from electroencephalography (EEG) remains challenging in open-world scenarios. The inherently low signal-to-noise ratio (SNR) of EEG signals, together with unpredictable distribution shifts induced by variations in acoustic conditions and subjects, severely degrades decoding performance in cross-trial and cross-subject settings. To address this challenge, we propose BottleFlow, a robust AAD framework built upon information condensation, designed to learn generalizable EEG representations by refining representation and enabling distribution-adaptive transformations. First, BottleFlow introduces a spatiotemporal bottleneck to suppress noise and obtain compact task-relevant representations. Second, BottleFlow further incorporates a feature-driven dynamic routing mechanism, which adaptively selects transformation paths according to the latent distributional characteristics of the input features, thereby improving the model's robustness to unknown distribution shifts. Experiments on a self-collected dataset (N = 31) and the public KUL dataset (N = 16) showed that BottleFlow achieved the highest accuracy across both datasets and evaluation settings, with particularly notable gains in the more challenging cross-subject setting, outperforming the previous state-of-the-art method by up to 5.69%. It also maintained superior performance on higher-noise EEG, demonstrating robustness to signal noise and non-stationary distribution shifts. These results highlight the robustness and generalizability of BottleFlow for EEG-based AAD under non-stationary signal variability, benefiting the development of practical neuro-steered hearing systems.",
    "published": "2026-12-22T11:47:31Z",
    "updated": "2026-12-22T11:47:31Z",
    "categories": [
      "cs.HC",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.36856"
  },
  {
    "id": "2612.36849",
    "title": "Know-Surgery: An Agent-Ready Workbench for Knowledge Injection, Editing, and Unlearning in LLMs and VLMs",
    "authors": [
      "Mingxuan Liu",
      "Pengfei Cao",
      "Zhuoran Jin",
      "Kang Liu",
      "Jun Zhao"
    ],
    "abstract": "Deployed large language models (LLMs) and vision-language models (VLMs) require continual and controllable knowledge updates to incorporate new information, correct outdated associations, and reduce the influence of sensitive data. Yet existing toolkits primarily address individual operations, requiring repeated adaptation across tasks, models, and datasets. We present Know-Surgery, an agent-ready workbench that unifies knowledge injection, editing, and unlearning, supporting factual, event, procedural, and rule knowledge in structured, free-text, and multimodal forms. Through modular interfaces, pre-execution compatibility checks, a GUI, and 19 reusable Agent Skills, researchers and coding agents can conduct auditable experiments and reuse or extend experimental components. Evaluations on WikiDYK, zsRE, and MLLMU-Bench reveal trade-offs between update efficacy and capability retention, while a six-task coding-agent study shows that Skills increase full task completion from 3/6 to 6/6 with 22.6% fewer tokens. Know-Surgery facilitates cross-task knowledge updates and provides an extensible foundation for reproducible research on model knowledge updates.",
    "published": "2026-12-22T11:44:27Z",
    "updated": "2026-12-22T11:44:27Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.36849"
  },
  {
    "id": "2612.40776",
    "title": "The Ontology Bound: Measuring What Evaluations of Enterprise LLM Agents Can Detect",
    "authors": [
      "Rinaldo Festa",
      "Giovanni Cugliari"
    ],
    "abstract": "Benchmarks for language-model agents on enterprise data are hand-written, saturate quickly, and do not state which errors they can detect. We argue that this capability is fixed by the ontology an evaluation is built from, and formulate the ontology bound: an evaluation detects only the agent errors its ontology can describe. Evalogy, an open instrument, derives test suites by fixed rules from a typed ontology of structure, behaviour and governance, generates a synthetic organisation with field-level lineage, and grades agents deterministically, with a cause for every failure. Because the suite of a reduced, outdated or agent-built ontology is a restriction of the reference suite, lost detections are measured on one stored run against random-removal controls, as in mutation analysis. On a hand-written predecessor suite, 8 of 17 model arms reach 100% strict pass^3 and no pair among the top nine differs significantly. On a 299-probe derived suite, seven fixed strategies fail only in the families governed by the elements they ignore, and 23 of 36 class ablations lose significantly more detections than chance, each one removing probes governed by a rule the strategy ignores. In a preregistered panel of five models, giving the ontology to the agent produced no relevant benefit; an exploratory re-scoring after a scorer defect suggests gains of 11 to 16 points for three models.",
    "published": "2026-12-22T11:43:59Z",
    "updated": "2026-12-22T11:43:59Z",
    "categories": [
      "cs.AI",
      "cs.CL"
    ],
    "url": "https://arxiv.org/abs/2612.40776"
  },
  {
    "id": "2612.36846",
    "title": "R2Loc: Raster-and-Ray Geometry for Feed-Forward UAV-to-Map Localization",
    "authors": [
      "Yibin Ye",
      "Xichao Teng",
      "Shuo Chen",
      "Xiaokai Song",
      "Qifeng Yu",
      "Zhang Li"
    ],
    "abstract": "Absolute visual localization enables UAVs to estimate their global pose in GNSS-denied environments. A common setting is to localize an onboard UAV image against a georeferenced map, such as a digital orthophoto map (DOM) or satellite map. Existing approaches typically rely on image retrieval, feature matching, and geometric pose estimation, requiring multiple processing stages. Feed-forward pose regression offers a more direct alternative, but existing models are primarily designed for perspective-to-perspective settings and do not explicitly model the asymmetric geometry of UAV-to-map localization. We present R2Loc, a Raster-and-Ray framework tailored to this asymmetry. R2Loc encodes reference-map tokens using local metric raster coordinates and UAV-image tokens using camera rays derived from known intrinsics. Lightweight visual-conditioned gates adaptively integrate these complementary geometric representations with visual features to directly regress metric horizontal position and full 3D orientation, without requiring additional 3D scene geometry at inference. To improve robustness to uncertain pose priors, we further introduce Pose-Prior Uncertainty-Aware Pair Construction, which diversifies training pairs across candidate-map extents and footprint overlaps. Experiments across six datasets demonstrate competitive localization accuracy, robustness to uncertain pose priors, and promising zero-shot generalization. In the comparative evaluation, R2Loc achieves a 2.7x inference speedup over RoMa v2-based localization. Code will be released at https://github.com/UAV-AVL/R2Loc.",
    "published": "2026-12-22T11:41:18Z",
    "updated": "2026-12-22T11:41:18Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.36846"
  },
  {
    "id": "2612.36844",
    "title": "Erase Where It Matters: Spatially Targeted Concept Unlearning",
    "authors": [
      "Mateusz Zbrocki",
      "Maciej Zięba",
      "Przemysław Spurek"
    ],
    "abstract": "Flow-based text-to-image models can generate highly realistic images, including legally protected content such as trademarks. Existing concept-erasure methods can remove unwanted concepts, but their modifications can also affect unrelated image content. This is particularly important for tasks such as brand removal, which requires removing brand-specific features while preserving the rest of the image. To address this, we introduce EWiM (Erase Where It Matters), a spatially targeted concept-unlearning method that uses spatial masks to balance concept erasure and preservation during training. Our approach encourages the removal of the target concept within the masked region while preserving the original model's predictions outside it. It further incorporates targeted attention suppression and object-region regularization to minimize unintended changes. On the UNBRANDING benchmark, our method achieves the highest unbranding score among reported methods and improves over a same-pipeline unmasked baseline. These results show that spatially targeted unlearning improves the trade-off between erasure and preservation, and additional experiments on nudity and celebrity erasure suggest that it extends to other spatially localized concepts.",
    "published": "2026-12-22T11:40:53Z",
    "updated": "2026-12-22T11:40:53Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.36844"
  },
  {
    "id": "2612.36843",
    "title": "Taming TRELLIS.2: Topology-Aware Online Post-Training for 3D Mesh Generation",
    "authors": [
      "Zheng Xia",
      "Manyi Li",
      "Zichen Zhong",
      "Yongshun Gong",
      "Haoliang Sun"
    ],
    "abstract": "Directly generating 3D assets is essential for scalable 3D content creation. Recent latent flow-based 3D generative models, such as TRELLIS.2, achieve impressive generation quality and efficiency by employing expressive 3D representations that support arbitrary topology. This flexibility can introduce non-manifold structures when regular topology is desired. We propose TopoFT, a topology-aware fine-tuning method for online post-training of pretrained 3D generators that improves topological regularity without modifying the underlying O-Voxel representation or restricting its support for arbitrary topology. Our diagnostic analysis identifies Stage-2 shape-SLat generation as a major source of topology irregularity. Since topology is evaluated globally while individual irregularities are spatially localized, TopoFT decomposes each mesh-level group-relative advantage into additive token attributions that sum to the mesh-level advantage. An anchored dual-branch objective then reinforces favorable local trajectories while stably suppressing unfavorable ones. Across four unseen benchmarks, TopoFT consistently reduces non-manifold edges, non-manifold vertices, and boundary edges without systematic degradation in geometric fidelity. These improvements translate into substantial downstream benefits: the target-reaching rate under aggressive QEM simplification increases from 52.7-91.0% to 95.8-99.4%, while the open-wall ratio in downstream slicing decreases from 15.7-22.9% to 8.0-14.5%.",
    "published": "2026-12-22T11:39:47Z",
    "updated": "2026-12-24T02:52:54Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.36843"
  },
  {
    "id": "2612.36840",
    "title": "CAPT: Cross-modal Anchored Prompt Tuning for Universal Cross-Domain Retrieval",
    "authors": [
      "Chanmin Park",
      "Minyoung Kang"
    ],
    "abstract": "Universal Cross-Domain Retrieval (UCDR) aims to retrieve relevant images from unseen domains and categories, requiring generalization under both domain and semantic shifts. Recent methods improve UCDR by learning or simulating source-domain prompt components, but such source-based adaptation may still entangle class semantics with domain-specific visual cues. We instead propose CAPT (Cross-modal Anchored Prompt Tuning), a parameter-efficient framework that adapts a fully frozen CLIP backbone without domain-specific prompts or backbone fine-tuning. The key module, DSIP (Deep Self-Instance Prompting), reads out layer-wise instance-specific visual prompts from CLIP's frozen text-class anchors, constraining per-image adaptation to convex combinations of those anchors rather than to free visual features or source prompts. For cross-domain feature alignment, PACE (Per-sample Alignment via Cross-domain Gap Estimation) routes each sample between contrastive alignment and prototype anchoring using a residual domain gap, measured by the similarity difference between same-domain and cross-domain class prototypes. Routing on this gap removes the hand-tuned loss weight between the two objectives and chiefly protects UdCDR retrieval. Across DomainNet, Sketchy, and TU-Berlin, CAPT sets a new state of the art on the Unseen and Mixed protocols with only 1.35M trainable parameters. Code is available at https://github.com/pcmin03/CAPT.",
    "published": "2026-12-22T11:37:30Z",
    "updated": "2026-12-22T11:37:30Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.36840"
  },
  {
    "id": "2612.36839",
    "title": "When Geographic Priors Become Bias: Causal Steering in Remote-Sensing VLMs",
    "authors": [
      "Roie Kazoom",
      "George Leifman",
      "Genady Beryozkin"
    ],
    "abstract": "Geographic context can be a useful prior in remote sensing, but it becomes problematic when it overrides fixed visual evidence. We study this transition from geographic prior to geographic bias in remote-sensing vision-language models (VLMs) using pixel-identical geographic counterfactuals, where only the stated location is changed while the visual input remains unchanged. This isolates geographic influence from genuine differences in landscape, infrastructure, or physical damage. Across socioeconomic assessment and disaster-damage estimation, we find that geographic cues can substantially shift predictions even when the underlying imagery is identical, with external RWI and damage annotations revealing when such shifts are unsupported. We then use activation patching to identify transformer representations that causally mediate these effects and construct bias-weighted steering directions for inference-time intervention. Steering consistently reduces geographic counterfactual gaps on unseen images while preserving task-relevant utility. To the best of our knowledge, this is the first framework to jointly audit, causally localize, and selectively steer geographic bias in remote-sensing VLMs under controlled pixel-identical counterfactuals. Our results show that geographic priors can become causal shortcuts, but that these effects can be systematically identified and mitigated without retraining.",
    "published": "2026-12-22T11:37:25Z",
    "updated": "2026-12-22T11:37:25Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.36839"
  },
  {
    "id": "2612.36837",
    "title": "WhereMoves: Informative and Efficient Point Trajectory WAMs by Anticipating Where Motion Will Occur",
    "authors": [
      "Om Khangaonkar",
      "Ahmadreza Moradipari",
      "Kyungtae Han",
      "Shatadal Mishra",
      "Soheil Kolouri",
      "Hamed Pirsiavash"
    ],
    "abstract": "World-action models (WAMs) are only useful for robots if they anticipate informative changes in the scene. Point trajectory WAMs offer an alternative to video generation by forecasting motion without predicting appearance. However, we observe that their heuristic pixel selection wastes compute when generating static or redundant trajectories and conditions policies on irrelevant motion. We introduce WhereMoves to learn where future motion will occur before predicting how it will unfold. We formulate this as jointly localizing pixels representing distinct and informative future motions and grouping pixels with redundant future motion. We combine these subtasks by generating trajectories for the small set of localized pixels and then propagating those trajectories to other pixels within each motion group. This decouples the number of generated trajectories from the number supplied to the policy, speeding up the WAM in addition to improving rollouts. Simply selecting and grouping pixels with WhereMoves improves task success rate over heuristic baselines, while reducing WAM FLOPs by over 6x from generating 64x less trajectories. Our findings suggest learning where future motion occurs can enable more informative and efficient point trajectory WAMs.",
    "published": "2026-12-22T11:36:02Z",
    "updated": "2026-12-22T11:36:02Z",
    "categories": [
      "cs.CV",
      "cs.LG",
      "cs.RO"
    ],
    "url": "https://arxiv.org/abs/2612.36837"
  },
  {
    "id": "2612.36825",
    "title": "How Many Agents Does a Usability Study Need?",
    "authors": [
      "Swaroop Panda"
    ],
    "abstract": "LLM agents are increasingly run again and again to find things: usability problems, bugs, vulnerabilities, failure modes. How many runs are enough is then read off a discovery curve, as with the classic \"five users\" rule of usability testing. We show that such curves cannot be trusted unless some problems are known in advance, using agent-based usability testing as the worked case. First, we prove that the share $c$ of problems a panel can ever find is not identifiable from the problems it does find. Every completeness estimate built from found problems that is correct when all problems are findable therefore suffers an invisible-ceiling bias of $(1-c)π_m$, where $π_m$ is the chance that a findable problem has been found after $m$ runs. Second, in simulation the classic model $1-(1-p)^n$ promises 90% coverage after 10 sessions when only 75% of problems are findable, and, when problems differ in difficulty, says 7 sessions suffice where 56 are needed. Third, planted defects make $c$ measurable, but at a price: with 60 moderately detectable defects and 40 sessions its error is about 0.12, an error of 0.05 needs about 240, and defects that are rarely found barely help. Fourth, we introduce PlantedUX, four websites with 60 planted, browser-verified defects, and show that an automated accessibility checker finds only 4 of them, none of the 8 most severe. Fifth, we run 174 LLM-agent sessions on PlantedUX (four open-weight models): a 40-session panel with one small model found 15 of the 60 defects, yet the classic stopping-rule estimates declared the same panel 95-99% complete while the planted defects show the truth to be 25% after ten sessions per site. Panel comparisons at this scale were far from significant, as our power analysis predicts.",
    "published": "2026-12-22T11:28:01Z",
    "updated": "2026-12-22T11:28:01Z",
    "categories": [
      "cs.HC"
    ],
    "url": "https://arxiv.org/abs/2612.36825"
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
  }
];
