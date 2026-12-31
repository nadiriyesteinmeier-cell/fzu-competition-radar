window.PAPER_DATA_UPDATED_AT = "2026-12-31";
window.PAPER_ITEMS = [
  {
    "id": "2612.49157",
    "title": "AnthroVLA: Towards Human-Like Whole-Body Intelligence",
    "authors": [
      "Xuchuan Chen",
      "Zekun Qi",
      "Yintianrun Zhang",
      "Ruixi Yu",
      "Dairu Liu",
      "Luyang Niu",
      "Yuxuan Wan",
      "Weiheng Liu",
      "Zekai Li",
      "Chenghuai Lin",
      "Yingsheng Zhang",
      "Zhuo Cao",
      "He Wang",
      "Li Yi"
    ],
    "abstract": "Humanoid loco-manipulation systems have steadily improved in task success, yet on real robots their motion often remains jerky, pauses between action chunks, and deviates from the planned trajectory during locomotion. Humans, in contrast, show whole-body intelligence (WBI): spatially, they coordinate the whole body to accomplish a task, and temporally, they move smoothly and continuously. We present AnthroVLA, a humanoid loco-manipulation system aimed at human-like WBI. Since a task constrains the body only through hand-object contact and foot placement, its high-level policy, System 1 (S1), predicts only the poses of the wrists and ankles and is pretrained on about 50,000 hours of egocentric human video. Its whole-body tracker, System 0 (S0), is trained once on over 4,000 hours of human motion and generates human-like motion for the rest of the body. Because a walking robot predicts each action chunk in a body frame that keeps moving while the chunk is executed and continued, anchored real-time chunking (A-RTC) executes each chunk in the frame in which it was predicted and transitions to the next without pausing. We show that this requires localization to be consistent between training and deployment, not accurate, so that leg odometry suffices. On a Unitree G1, AnthroVLA completes four loco-manipulation tasks, learned from 200 robot and 1,000 human demonstrations each, with a mean success rate of 82.5% and chains all four in one episode. Its motion is smoother than human teleoperation of the same robot, and A-RTC transitions between chunks as smoothly as within them, whereas common execution schemes jump about ten times more in simulation.",
    "published": "2026-12-30T18:59:49Z",
    "updated": "2026-12-30T18:59:49Z",
    "categories": [
      "cs.RO",
      "cs.AI",
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.49157"
  },
  {
    "id": "2612.49152",
    "title": "Threat Protection Configuration for AI-Assisted Programming",
    "authors": [
      "Chao Zhang",
      "Abe Davis"
    ],
    "abstract": "AI coding assistants reduce programming effort, but over-reliance on them can bypass the attention, understanding, and judgment that programmers would otherwise exercise when writing code themselves. A programmer prompting an AI may reasonably want to finish the task at hand with little effort, even when longer-term goals, such as learning and software quality, call for more. Other stakeholders, such as instructors, mentors, and team leads, often share these goals but have little direct control over how the AI is used. We investigate how stakeholders can articulate their concerns as threat models and use them to configure AI coding assistants with protections for those longer-term goals. Through a three-stage design process involving a survey, co-design sessions, and expert interviews, we developed Threat Protection Configurations (TPCs), a framework in which stakeholders define threat models and connect them with interventions and responses. Our design process identified two classes of threats: knowledge threats, which concern what programmers should retain or understand, and implementation threats, which concern software properties that demand human judgment. We operationalized these findings in a toolkit for authoring and testing TPCs. In a first-use study, 12 participants built threat models from their goals, prior problems, workflow boundaries, and ways programmers might circumvent protections. The results suggest that stakeholders can use TPCs to express context-dependent protections, while also revealing deployment challenges around circumvention and privacy.",
    "published": "2026-12-30T18:58:26Z",
    "updated": "2026-12-30T18:58:26Z",
    "categories": [
      "cs.HC",
      "cs.AI",
      "cs.SE"
    ],
    "url": "https://arxiv.org/abs/2612.49152"
  },
  {
    "id": "2612.49151",
    "title": "Designing Child-AI Relationships: Parents' Perspectives on AI Companions",
    "authors": [
      "Lanjing Liu",
      "Yaman Yu",
      "Haojian Jin",
      "Yaxing Yao"
    ],
    "abstract": "Artificial intelligence (AI) companions are increasingly entering children's lives, offering learning, emotional, health, and companionship support while raising concerns about influence, privacy, and over-reliance. We conducted a vignette-based survey with 488 parents in the U.S. to examine how parents evaluate AI companions across children's age groups, companion appearances, and memory retention conditions. Parents of younger children perceived both greater benefits and greater concerns. Human-like companions raised concerns about influence and relational boundaries, whereas puppy-like companions appeared safer but less appropriate for some support functions. We found no significant differences in parents' overall evaluations across memory conditions, although their responses revealed a tension between privacy and maintaining coherent and personalized interactions over time. Parents also expected clear relational roles, safeguards around generation and memory, and parental oversight features that respect children's privacy. Our findings highlight the importance of aligning functional and relational design to support appropriate child-AI relationships.",
    "published": "2026-12-30T18:58:25Z",
    "updated": "2026-12-30T18:58:25Z",
    "categories": [
      "cs.HC"
    ],
    "url": "https://arxiv.org/abs/2612.49151"
  },
  {
    "id": "2612.49149",
    "title": "Weight-Space 3D Object Localization on Real-World NeRFs",
    "authors": [
      "Azeez Abdikarim",
      "Simon Matern",
      "Olaf Hellwich"
    ],
    "abstract": "We extend weight-space learning to 3D object localization in real-world scenes. We focus on a triplane-based NeRF (Tri-MipRF) because it trains quickly, reconstructs scenes with high quality, and stores axis-aligned feature planes (mipmaps) that preserve spatial locality. Adapted image-based encoders can use these mipmaps to predict 3D bounding boxes directly from the weights of the implicit neural representation. To study this at scale, we fit 12,491 Tri-MipRF models to real-world Objectron scenes. Our best supervised weight-space reader encodes each feature plane with a separate ImageNet-initialized ResNet-50, concatenates the three embeddings with a class \"query\", and predicts the box with a single head. Across three seeds it reaches $0.301\\pm0.002$ mean 3D IoU on 2,514 test scenes, with 60.2% of predictions above 0.25 IoU and 14.4% above 0.50. We compare this direct readout with two ways of using the fitted field itself. Render-and-detect runs MediaPipe, the image-based 3D detector released with Objectron, on 2 to 32 rendered views. On the 1,288 test scenes in the four supported categories, our reader takes 11.5 ms per scene. At four views, render-and-detect achieves higher mean 3D IoU (0.351 versus 0.301) but takes 450 ms, 39 times as long as reading the planes. At 32 views it takes about 3 s. At every view budget we test, our reader places more boxes above 0.25 IoU than render-and-detect, though fewer above 0.50. Query-and-detect instead samples the field's density on a dense grid and trains a PointNet to localize the object from those points. Our reader beats PointNet on every accuracy metric at a similar speed. The field's MLP weights also support localization, although adding an MLP reader to a shared plane encoder yields little change in mean IoU. These results quantify the tradeoff between fast localization from stored feature planes and tighter boxes from rendered views.",
    "published": "2026-12-30T18:58:13Z",
    "updated": "2026-12-30T18:58:13Z",
    "categories": [
      "cs.CV",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.49149"
  },
  {
    "id": "2612.49141",
    "title": "Evaluating Compression Techniques for 3D Gaussian Splatting-based Immersive Scene Streaming over 5G/B5G Networks",
    "authors": [
      "Jhojan Asdrubal Orozco Mompotes",
      "Andres Felipe Muñoz Prado",
      "Daniela Andrea Diaz Medina",
      "Carlos Hernan Tobar Arteaga"
    ],
    "abstract": "Immersive 3D scene streaming over fifth-generation and beyond (5G/B5G) networks is expected to support demanding applications such as extended reality, holographic communication,and interactive volumetric visualization.Gaussian-based scene representations, including 3D Gaussian Splatting and its dynamic extensions, provide high visual quality and real-time rendering capabilities, but their deployment over mobile networks remains constrained by large data volumes, reconstruction complexity,and stringent delivery requirements.In this context, compression is essential not only to reduce storage and transmission overhead, but also to enable scalable immersive content delivery under bandwidth and concurrency constraints. This paper presents an end-to-end evaluation of compression-aware delivery strategies for Gaussian-based immersive scene streaming over a free5GC-based 5G/B5G user-plane platform. The evaluation considers application-layer HTTP delivery through the Data Network--UPF--gNB/RAN--UE path and compares compact model-level delivery with expanded sequence delivery, where dynamic scenes are reconstructed as multiple PLY files before transmission.This setup makes it possible to analyze how compression level, delivery format, user-plane forwarding, GTP tunneling, bandwidth availability, and concurrent access affect streaming performance.The results show that delivery format is a dominant factor in end-to-end behavior:compact model-level representations and compressed scene formats reduce transmission overhead, download time, and playback interruptions, whereas expanded reconstructed sequences remain less scalable even under high-bandwidth conditions.These findings demonstrate that efficient immersive scene streaming over 5G/B5G networks requires compression-aware delivery mechanisms that jointly account for representation size, content organization, and user-plane transmission behavior.",
    "published": "2026-12-30T18:57:00Z",
    "updated": "2026-12-30T18:57:00Z",
    "categories": [
      "cs.AI",
      "cs.CV",
      "cs.NI",
      "eess.IV"
    ],
    "url": "https://arxiv.org/abs/2612.49141"
  },
  {
    "id": "2612.49134",
    "title": "Center Then Whiten: Benchmarking Frozen ViTs on Dense Matching",
    "authors": [
      "Luca Scharr",
      "Pablo Acuaviva",
      "Paolo Favaro"
    ],
    "abstract": "Finding the same point in two views of a scene is a natural test of a vision model. Yet cosine matching with frozen vision transformers can favor unrelated points simply because they occupy the same image location. Consider how DINOv2 and DINOv3 compare on two dense matching benchmarks, NAVI and SPair-71k. DINOv3 scores slightly higher on both if we extract its features before final normalization and lower if we extract them afterward. Subtracting each location's mean feature over unlabeled images removes both reversals. Even then, rescaling one feature axis can change a match. We prove that whitening the centered features preserves angles on the fitted span under any shared invertible linear change of coordinates, provided we refit on the same images. On ScanNet-1500, the two DINOv3 exports differ by $9.8$ percentage points with raw cosine. With \\emph{Center Then Whiten}, the largest observed gap across three benchmarks and four calibration samples is $0.14$ points.",
    "published": "2026-12-30T18:55:18Z",
    "updated": "2026-12-30T18:55:18Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.49134"
  },
  {
    "id": "2612.49124",
    "title": "Optimizing Differentially Private Inference for Heterogeneous Data Partitions",
    "authors": [
      "M. Amin Rahimian",
      "Marios Papachristou",
      "Yuxin Liu"
    ],
    "abstract": "We study hypothesis testing and mean estimation from $N$ observations partitioned across $m$ centers that cannot pool records. Center $i$ privatizes a statistic of its $n_i$ observations under $\\varepsilon_i$-differential privacy. For Gaussian mean testing, each center sums bounded transformations of individual observations and adds Laplace noise calibrated to the transformation's range. As the number of independent centers grows with fixed proportions of each $(n_i,\\varepsilon_i)$ pair, we maximize local asymptotic power over the transformations and the weights in a weighted-sum test. The optimum clips observations at center-specific thresholds and weights the privatized statistics equally. Each threshold solves Huber's robust-location equation and increases strictly with $n_i\\varepsilon_i^2$. For fixed clipping thresholds and two specified Gaussian means, the likelihood-ratio test based on the full vector of releases maximizes finite-sample power. Compressing the vector to a positive-weight sum can strictly reduce power. For a common Bernoulli mean, we derive the minimum worst-case mean-squared error among fixed linear unbiased combinations of Laplace-privatized center means. For fixed $N$, $m$, and a common privacy budget, allocating observations as evenly as possible maximizes this error under record-level adjacency and minimizes it under center-level adjacency. Under record-level adjacency, we establish the minimax mean-squared error rate $(1+\\sum_{i=1}^m\\min\\{n_i,n_i^2\\varepsilon_i^2\\})^{-1}$ over all estimators and all mechanisms that operate independently across centers and satisfy each center's privacy budget.",
    "published": "2026-12-30T18:52:35Z",
    "updated": "2026-12-30T18:52:35Z",
    "categories": [
      "math.ST",
      "cs.AI",
      "cs.SI",
      "stat.ME",
      "stat.ML"
    ],
    "url": "https://arxiv.org/abs/2612.49124"
  },
  {
    "id": "2612.49116",
    "title": "Towards Generalizable and Explainable End-to-End Sensor Self-Calibration for Safer Vehicle Perception",
    "authors": [
      "Arya Rachman",
      "Jürgen Seiler",
      "André Kaup"
    ],
    "abstract": "Vehicle perception sensors require accurate calibration for multi-modal sensor fusion. In practice, such sensors undergo end-of-line calibration. However, mechanical displacement, vibration, and temperature variations can affect their calibration during vehicle operation. Therefore, we consider continuous self-calibration under natural driving conditions. State-of-the-art methods often rely on deep learning, but the training domain can limit their generalization capability. Modeling the risk of such black-box algorithms in terms of a vehicle's operational design domain remains an open question. We propose CaLiCaNet-T, an end-to-end camera-LiDAR self-calibration network using Siamese Vision Transformers and cross-modal attention to jointly estimate intrinsic and extrinsic corrections. We make explainability a design objective alongside calibration accuracy by explicitly supervising camera-LiDAR patch correspondences. Over 12,469 validation windows (KITTI, Waymo, nuScenes), we obtain mean absolute errors of $0.169^\\circ$ and 1.15 cm per axis and a mean LiDAR reprojection error of 20.99 px. For the focal lengths and principal point, the average error is 0.64%. Compared to dataset-specific networks trained on the same number of samples per dataset, the combined network reduces mean rotation error by 7.6% to 35.0% and mean translation error by 12.8% to 31.1%. Coherence refinement reduces yaw error from $0.472^\\circ$ to $0.228^\\circ$ on six Waymo segments with unseen sensor rigs. On PandaSet, zero-shot calibration achieves sub-degree rotation accuracy ($0.886^\\circ$). After ten epochs of fine-tuning, we obtain $0.088^\\circ$ and 1.49 cm per axis. For extrinsic-only calibration, we obtain lower reprojection errors than BEVCalib on KITTI and nuScenes. Finally, post-hoc attribution shows which camera-LiDAR regions contribute to individual calibration predictions.",
    "published": "2026-12-30T18:51:22Z",
    "updated": "2026-12-30T18:51:22Z",
    "categories": [
      "cs.CV",
      "cs.RO"
    ],
    "url": "https://arxiv.org/abs/2612.49116"
  },
  {
    "id": "2612.49102",
    "title": "Understanding Hidden-State Structure for Latent Communication in Multi-Agent LLMs",
    "authors": [
      "Weibo Li",
      "Xiyang Hu"
    ],
    "abstract": "Latent communication methods for multi-agent LLMs often split hidden states into shared and private components, yet how agents' internal representations differ, how shared context reshapes them, and whether private-labeled features capture agent-specific information remain unclear. We study three same-model agents on GSM8K and MATH. After answering independently, each agent answers again after reading its own prior answer (own history), one shared answer, or all three answers. We compare their final-layer, last-token states by within-question dispersion and by the share of variance outside a shared linear subspace. First, relative to own history, reading all three answers brings states substantially closer and sharply reduces variance outside the shared subspace, largely because agents share more linear directions (with a smaller drop remaining when subspace dimension is held fixed). Second, alignment requires neither longer contexts nor changing answers: one shared answer of similar length aligns states even more strongly, and states still move closer when all final answers already agree. Third, sparse-dictionary features labeled private do not consistently follow these shifts, vary with initialization and threshold, and affect all three agents nearly equally; on synthetic data, even dictionaries that accurately recover ground-truth factors mislabel most of them under an absolute threshold yet label all of them correctly under a relative rule. A private label alone therefore does not show that a feature carries agent-specific information.",
    "published": "2026-12-30T18:47:00Z",
    "updated": "2026-12-30T18:47:00Z",
    "categories": [
      "cs.AI",
      "cs.CL",
      "cs.MA"
    ],
    "url": "https://arxiv.org/abs/2612.49102"
  },
  {
    "id": "2612.49100",
    "title": "RestoreJev: Learning Agentic Image Restoration with System One Decisions",
    "authors": [
      "Song Fei",
      "Tian Ye",
      "Sicheng Yang",
      "Wenxue Li",
      "Lei Zhu"
    ],
    "abstract": "Real-world photographs often exhibit interacting degradations, making restoration quality sensitive to the order of operations. For many restoration agents, planning with language or vision-language models and testing candidate tools introduce substantial inference latency. We introduce RestoreJev, which reformulates agentic image restoration as sequential decision making under Jev's System One paradigm. Given the current image and goal, RestoreJev predicts a probability distribution over 23 tools spanning eight degradation types and the option to stop in one forward pass. A tool's contribution to the final image depends on subsequent operations and the restoration goal. We therefore derive goal-conditioned supervision from offline trajectories evaluated for fidelity, perceptual quality, and a balance of both. At each state, we value each tool by the highest-scoring trajectory that applies it next. The resulting targets favor stopping when further gains are marginal. Across all three MiO100 degradation groups, RestoreJev achieves the lowest LPIPS in balanced mode and the highest scores on all three no-reference metrics in perceptual mode among all compared methods. With models preloaded, balanced RestoreJev delivers end-to-end speedups of about 60x over 4KAgent and 15x over AgenticIR. Project page: https://w2genai-lab.github.io/RestoreJev/",
    "published": "2026-12-30T18:46:38Z",
    "updated": "2026-12-30T18:46:38Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.49100"
  },
  {
    "id": "2612.49087",
    "title": "Generic Identification in Tree-Shaped Structural Causal Models: A Complete Graphical Criterion",
    "authors": [
      "Benito van der Zander"
    ],
    "abstract": "In a linear structural causal model, every directed edge carries a direct causal effect, and confounding is modeled by correlated error terms (bidirected edges). An effect is generically identifiable if, for almost all parameter values, it can be recovered from the covariances of the observed variables. For models whose directed edges form a tree, recent randomized polynomial-time algorithms decide whether an effect generically has one, two, or infinitely many solutions, i.e., values consistent with these covariances. However, they rely on polynomial identity testing and do not explain why an effect has one solution and not two. We give the first complete graphical criterion for the number of solutions of every effect in these models. It yields the first deterministic polynomial-time algorithm, which takes time O(n^2) for n variables and evaluates no polynomial. Instrumental variables determine some effects. For the others, each component of missing bidirected edges yields quadratic equations. A change of variables relative to one solution, which need not be known, turns them into linear equations for the other solutions. We count how many left-hand sides are linearly independent, allowing only constant coefficients: we split every node into copies, one for each way it sees its neighbors, and then subtract the number of bipartite components from the number of nodes. If this count is below the number of unknowns, the effects have infinitely many solutions. If both are equal, they have two, unless the original component is bipartite and splitting only one side gives a smaller count. In all other cases, they have one. For a single cycle of missing edges, the criterion is especially simple and explains six exceptional cases in path graphs found by enumeration. We also compute all solutions: a unique one is a rational function of the covariances, while two require a square root.",
    "published": "2026-12-30T18:43:21Z",
    "updated": "2026-12-30T18:43:21Z",
    "categories": [
      "cs.AI",
      "cs.DS"
    ],
    "url": "https://arxiv.org/abs/2612.49087"
  },
  {
    "id": "2612.49085",
    "title": "A Unified 3D Generation Model for the Agent Era",
    "authors": [
      "Jianfeng Xiang",
      "Sicheng Xu",
      "Ruicheng Wang",
      "Zelong Lv",
      "Yue Dong",
      "Jiaolong Yang"
    ],
    "abstract": "In the agent era, 3D creation is increasingly shifting from single-pass synthesis toward closed-loop workflows that flexibly compose generation, inspection, and modification. Existing 3D generative systems, however, typically rely on specialized models trained for individual stages of a predefined workflow. We introduce TRELLIS.3, a unified 3D generative foundation model that decouples model training from workflow design. We formulate diverse 3D operations as conditional geometry generation within a designated spatial domain, guided by semantic references, 3D spatial cues, and clean geometric context. By varying the domain, resolution, and conditions, an agent can use the same model to generate coarse shapes, refine surface details, complete missing regions, edit local geometry, extend scenes, or synthesize individual parts from references. To realize this formulation, we develop a VAE-free, local-global 3D Diffusion Transformer that performs flow matching directly on an explicit surface-displacement field, supporting open and non-manifold topologies while preserving untouched regions without re-encoding drift. Despite being designed to support a wide range of 3D operations, TRELLIS.3 achieves state-of-the-art image-to-3D generation quality. Beyond standalone generation, agents can compose its capabilities at inference time, independently or in collaboration with human creators, to enable diverse workflows, including ultra-high-resolution asset generation, large-scale scene generation, reference-guided part decomposition, multi-turn editing, and generative 3D reconstruction. By unifying diverse geometric operations within a single model, TRELLIS.3 opens new possibilities for flexible, agent-driven 3D content creation.",
    "published": "2026-12-30T18:43:11Z",
    "updated": "2026-12-30T18:43:11Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.49085"
  },
  {
    "id": "2612.47408",
    "title": "Outcome Testing and Grounding for Action-Conditioned Video World Models",
    "authors": [
      "Sajib Acharjee Dip",
      "Rakibul Hasan Rafi",
      "Adrika Zafor",
      "Xuan Wang",
      "Liqing Zhang"
    ],
    "abstract": "A robot can check an action by watching the future that a video world model imagines. This works only if the outcome, such as a dropped object, shows in the video. Current tests score how frames look or compare loosely matched cases. However, no test checks whether an imagined video shows the outcome of one specific cause. We introduce hazard twins. Each twin is two simulated clips from one saved state that differ only in the action dimensions causing a drop, slip or push. A model that ignores the cause cannot score above the random level. Four video world models, three fine-tuned by us with LoRA and one run zero-shot, place the object no better than random. Eight times more training of one model gives no clear gain, and FVD barely changes when the outcome is reversed. As a probe, outcome grounding feeds the video model an object path predicted by a contact model. A track-based critic then reads the outcome at AUROC up to 0.81, against 0.87 on real clips. Giving each clip its twin's path reverses the outcome. For drops the gain holds on unseen tasks. It does not hold for slips. The predicted path alone also reads better than the video.",
    "published": "2026-12-29T22:11:38Z",
    "updated": "2026-12-29T22:11:38Z",
    "categories": [
      "cs.CV",
      "cs.LG",
      "cs.RO"
    ],
    "url": "https://arxiv.org/abs/2612.47408"
  },
  {
    "id": "2612.47402",
    "title": "Attention Residuals Work Better with Whole Transformer Blocks",
    "authors": [
      "Yucheng Yuan",
      "Yi Du",
      "Shuying Cao",
      "Yuanbo Pang",
      "Haotian Yuan",
      "Yuanyuan Tan",
      "Peilin Cai",
      "Zhihao Dou",
      "Jing Dong",
      "Wang Bill Zhu",
      "Jieyu Zhao",
      "Yue Zhao",
      "Defu Cao"
    ],
    "abstract": "Attention Residuals (AttnRes) let each Transformer layer attend over earlier attention and MLP outputs instead of receiving their plain sum. Full AttnRes gives every output its own weight, while Block AttnRes groups several outputs under one weight to save memory and computation. The original AttnRes study favors the finer-grained Full variant, which raises the question of whether the efficiency of grouping must come at the expense of model quality. We find that grouping improves both quality and efficiency when it respects Transformer block boundaries. On FineWeb-Edu, Block achieves lower validation loss than Full in all 27 paired comparisons across two model sizes, a fourfold range of training budgets, and both dense and mixture-of-experts architectures. It also reduces GPU time per token by 12--26% and improves zero-shot accuracy on all four evaluated tasks at 350M parameters. Crucially, preserving Transformer block boundaries matters more than grouping granularity. Even when every layer chooses among the same number of groups, pairing the attention and MLP outputs of one block outperforms pairing outputs across neighboring blocks. Combining two complete blocks retains 98% of Block's gain over standard residuals, whereas shifting the boundaries by a single sublayer erases almost half of it. Our results establish residual grouping as a meaningful inductive bias and identify the complete Transformer block as the natural unit for attention over depth.",
    "published": "2026-12-29T21:58:51Z",
    "updated": "2026-12-29T21:58:51Z",
    "categories": [
      "cs.AI",
      "cs.CL"
    ],
    "url": "https://arxiv.org/abs/2612.47402"
  },
  {
    "id": "2612.47401",
    "title": "A Systematic Study of Long-Context Streaming Audiovisual Memory Representations for Embodied Agents",
    "authors": [
      "Haochen Zhang",
      "Sachit Mahajan",
      "Omid Alizadeh",
      "Richard Kim",
      "Yonatan Bisk",
      "Luca Carlone"
    ],
    "abstract": "Long-term embodied agents operation requires a persistent memory they can update in real time and query for reasoning. Scaling this memory to a deployed system however, remains challenging due to finite storage, increasing multimodal context, and latency constraints. Thus we ask, what makes a useful memory representation for embodied agents? Recent work has proposed many ways to represent memory, yet their evaluations are primarily focused on one or two metrics, and often in a full-context non-streaming manner, making it difficult to compare. Instead, we implement a systematic evaluation protocol across existing representation paradigms by defining a set of necessary key performance indicators and corresponding probes. We organize existing streaming audiovisual memory methods into a taxonomy of implicit, raw, structured, and hybrid paradigms, and select representative state-of-the-art methods per category. Then, we measure memory fidelity in terms of accuracy, retention, reinforcement, and plasticity, as well as efficiency-related indicators such as storage, read and write latency. Applying this evaluation protocol, we find clear tradeoffs between fidelity and efficiency across different representations and identify gaps in the state of the art. Finally, we target the best holistic method to identify its memory retention bottlenecks and design an extension which improves retention while maintaining efficient operation.",
    "published": "2026-12-29T21:57:38Z",
    "updated": "2026-12-29T21:57:38Z",
    "categories": [
      "cs.CV",
      "cs.RO"
    ],
    "url": "https://arxiv.org/abs/2612.47401"
  },
  {
    "id": "2612.47400",
    "title": "Learning What to Trust: From Heterogeneous Operational Feedback to Calibrated Reasoning-Enabled Security Triage",
    "authors": [
      "Diana-Nicoleta Grigore",
      "Daniel Sava",
      "Ruxandra-Maria Caba"
    ],
    "abstract": "In recent years, security operations centers (SOC) have been constrained less by detection coverage than by analyst time: alert volume routinely exceeds review capacity. By contrast, the supervision that these analysts generate is abundant, since every resolved ticket carries a verdict and often a short supporting comment. Such operational feedback is attractive but difficult to learn from, being incomplete, heterogeneous across security providers, and uneven in quality across analysts. In this work, we turn this feedback into a triage model returning a verdict, a routable confidence estimate, and an inspectable reasoning trace. A suite of LLM judges scores tickets for consistency, evidential grounding, and independent verdict reproduction; these signals select training data, while the judges' explanations supervise reasoning at no additional cost. Moreover, we compose separately trained classification and reasoning adapters through a geometry-guided module-wise merge, adding no inference overhead. Judge-based selection gains 4 macro-F1 points over size-matched random selection, and our merge recovers most of the classifier's high-confidence accuracy while retaining traces that other strategies degrade or eliminate.",
    "published": "2026-12-29T21:55:41Z",
    "updated": "2026-12-29T21:55:41Z",
    "categories": [
      "cs.CR",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.47400"
  },
  {
    "id": "2612.47398",
    "title": "What the Trading Desk Knows: Knowledge and Practice Gaps in LLM Option Valuation",
    "authors": [
      "Abhinav Arora",
      "Nandan Seth",
      "Min Heo",
      "Neisarg Dave"
    ],
    "abstract": "Adding a reference document to the prompt is a common way to fix a language model's errors on technical calculations. We ask what such a document must contain to help. We separate two causes of error: a knowledge gap, where the model does not know the method, and a practice gap, where several valid methods exist and the answer depends on which one a trading desk uses in practice, a choice the question never states. We test claude-opus-5 and gemini-3.1-flash-lite on 65 option-valuation questions covering volatility surfaces, lattice pricing and higher-order Greeks. Each question is asked twice, with and without one inserted document, and graded against a reference answer fixed before any model call. The two models need different things from the document. It closes Flash-Lite's knowledge gaps on the Greek questions, which Opus already answers correctly without it. It closes Opus's practice gaps on the surface and lattice questions, where Opus knows the method but not which convention to use; on the lattice questions Flash-Lite stays wrong either way. Opus's lattice failures are refusals: it finds the gap in the question and names the standard fix, but applies it only once the document states the convention. We also find that a model's own numerical self-check catches a missing formula but often misses a misread question. As models get stronger, what they need from a document shifts from methods to conventions.",
    "published": "2026-12-29T21:52:23Z",
    "updated": "2026-12-29T21:52:23Z",
    "categories": [
      "q-fin.ST",
      "cs.AI",
      "cs.CL",
      "q-fin.CP",
      "q-fin.MF"
    ],
    "url": "https://arxiv.org/abs/2612.47398"
  },
  {
    "id": "2612.47392",
    "title": "From Phase Gradients to Creeping Landslides: Regional Screening via Gradient Integration and Synthetic Training Data",
    "authors": [
      "Ruixuan Zhang",
      "Roberto Tomás",
      "Haipeng Yu",
      "Zhaojun Pang",
      "Wu Zhu"
    ],
    "abstract": "Multi-temporal interferometric synthetic aperture radar (MT-InSAR) generally relies on pair-by-pair phase unwrapping and manual quality control, whose high time and labor costs hinder efficient regional-scale identification of creeping landslide hazards. We propose an automatic identification method based on the integration of stacked wrapped phase gradients. First, the stacked gradients are integrated using bilateral normal integration (BiNI), the elevation-related background phase is removed through local robust fitting with a digital elevation model (DEM), and the residual phase is weighted by posterior probability to suppress noise, yielding the deformation intensity. Second, landslide outlines from the Italian Landslide Inventory (IFFI) are used as morphological constraints to synthesize labeled training samples at the phase level. Finally, the SegMAN-T model automatically segments landslide hazards. Experiments show that the deformation intensity inversion effectively suppresses the background phase while preserving landslide morphology, and that the model trained solely on synthetic samples transfers directly to real data without manual annotation, achieving an intersection over union (IoU) of 84.50% in the real-data evaluation area. Applied to the Longyangxia-Liujiaxia reach of the upper Yellow River, the method identified 589 creeping landslide hazards covering approximately 112.29 km^2 by combining ascending and descending results. Excluding the interferogram generation time common to both methods, computing the deformation intensity required only 0.89% of the processing time of small baseline subset InSAR (SBAS-InSAR). The proposed method thus provides an efficient tool for regional screening of creeping landslides and helps prioritize key areas for detailed investigation and geohazard risk mitigation.",
    "published": "2026-12-29T21:39:51Z",
    "updated": "2026-12-29T21:39:51Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.47392"
  },
  {
    "id": "2612.47371",
    "title": "Beyond Saturated Validation: Auditing File Format Shortcuts and External Transfer Gaps in Paediatric Pneumonia Classifiers",
    "authors": [
      "Muhammad Elias Muhammadi"
    ],
    "abstract": "The Kermany et al. dataset of children's chest X-rays is widely used for pneumonia detection, with high reported accuracies. I tested how reliable such results are. After removing duplicates, 5,824 images were partitioned by patient, and the official test set was divided into a calibration set (310 images) and an evaluation set (308 images). I compared 15 classical methods and 7 convolutional networks (five seeds each) on the original files and on a version re-saved at one JPEG quality, and tested the networks without changes on 1,077 paediatric radiographs from VinDr-PCXR (Hanoi, Vietnam). In the training set, file metadata alone separates the classes with AUC 0.9996, because normal and pneumonia images were saved at different JPEG qualities. The networks do not seem to rely on this: re-saving an image at the other class's quality changes the output probability by 0.001 on average. Mean validation AUC was 0.995 to 0.999 for all networks and ranked them poorly, while the seed alone changed a network's test AUC by up to 7.6 points on the original images and 9.7 points on the re-encoded images. An ensemble of three networks achieved AUC 0.986 on the evaluation set (95% CI 0.972 to 0.996), but 0.722 (95% CI 0.677 to 0.766) on VinDr-PCXR, where its screening threshold identified 1 of 170 pneumonia cases. Higher AUC on the Kermany test set did not correlate with higher AUC on VinDr-PCXR (Spearman -0.45 for 35 runs on the original images and 0.07 on the re-encoded images). Not every shortcut found by a metadata model is used by a CNN. The main issues with this dataset are weak separation of models on the validation set, large seed variance, thresholds chosen without a margin, and internal results that do not predict performance at another hospital.",
    "published": "2026-12-29T21:08:47Z",
    "updated": "2026-12-29T21:08:47Z",
    "categories": [
      "eess.IV",
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.47371"
  },
  {
    "id": "2612.47370",
    "title": "G-Inverse: Generative Neural Inverse Dynamics for Deformable Objects",
    "authors": [
      "Qiuyi Ding",
      "Kai Qiu",
      "Chen Geng",
      "Haonan Chen",
      "Laszlo A. Jeni",
      "Yizhou Zhao"
    ],
    "abstract": "Data-driven representations have enabled increasingly general models of deformable 3D objects. However, inferring how an object will respond to new physical interactions from an observed motion sequence remains challenging: the observed trajectory entangles the object's intrinsic material behavior with its initial state and external conditions. Existing inverse-physics approaches commonly recover parameters of a predefined material model by reproducing the observation, which does not necessarily yield a response model that remains valid beyond the demonstrated interaction. We introduce G-Inverse, a generative neural inverse-physics framework that infers a reusable representation of an object's physical behavior from an observed 4D sequence in a single forward pass, without test-time optimization. Our method combines a pretrained neural deformation representation with a physical simulator operating in compact deformation coordinates. Once inferred, the object's dynamics context can be reused to generate 3D motion under new physical conditions without fitting to the target trajectories. We demonstrate the effectiveness of our framework across diverse deformable objects in simulated and real-world interactions.",
    "published": "2026-12-29T21:07:51Z",
    "updated": "2026-12-29T21:07:51Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.47370"
  },
  {
    "id": "2612.47363",
    "title": "ATLAS - Actionable Topic Learning At Scale: Distilling LLM Expertise into Actionable Insights",
    "authors": [
      "Jay Desai",
      "Srinivasan H. Sengamedu"
    ],
    "abstract": "Practitioners across domains - healthcare, legal, finance, customer analytics - need topic models matched to their vocabulary and granularity, yet unsupervised methods produce generic labels while labeling every document with an LLM is expensive and non-deterministic. We present ATLAS, a system that combines unsupervised clustering with iterative LLM-guided refinement and distills the result into a compact, reusable T5 classifier. Three LLM-based components improve label quality through active learning, raising LLM-judged label accuracy (agreement with the labeling LLM, Claude 3.7 Sonnet) by +17.7 percentage points over the initial unsupervised baseline (Mid-level resolution; 14 experiment configurations on 3 datasets, 1K-100K documents). Two judges from other model families, rating held-out documents before and after refinement, find a pooled gain of about 10 points where the loop ran, but not in every run. Inference is 71-213x cheaper than per-document LLM labeling (5M-document figures are projections) and deterministic for a fixed model. At its finest resolution ATLAS finds nearly 10x more topics than TnT-LLM (77 vs 8 per dataset-scale configuration) at comparable per-topic actionability and coherence; its higher Topic Actionability Score (6.17 vs 5.38, p<0.001) comes from granularity, which matters for analysts who need specific issues rather than broad categories. The system processes 500K well-structured documents in under an hour with sub-linear scaling; noisy short-text domains require longer but still converge at sufficient scale. Domain-customization features are supported but not evaluated.",
    "published": "2026-12-29T20:59:49Z",
    "updated": "2026-12-29T20:59:49Z",
    "categories": [
      "cs.CL",
      "cs.AI",
      "cs.IR",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.47363"
  },
  {
    "id": "2612.47361",
    "title": "Photorealism Is Overrated: Cheap 2.5D Synthesis Matches Path-Traced Rendering for SKU Recognition from Thumbnails",
    "authors": [
      "Balakumaran Nandagopal"
    ],
    "abstract": "A new product reaches the shelf with a pack-shot thumbnail and no labelled shelf images. We study how to train a stock-keeping-unit (SKU) classifier from that thumbnail alone, and how much rendering realism the task needs. The answer is very little. Our synthesis is deliberately cheap: the thumbnail's silhouette becomes a thin mesh, simplex noise crumples it, and Blender's real-time rasteriser renders it under a few lights and rotations, in about 0.1 seconds per image and with no product-specific 3D model. On a benchmark of 190 salty-snack SKUs photographed on real retail shelves, a small DINOv3 classifier trained only on this synthetic data, without real images, reaches 84.5% top-1, against 70.0% for 2D augmentation of the thumbnail and 74.3% for cut-paste compositing. The controlled comparison is the one in the title: the same crumpled sheets, poses, lights and backgrounds rendered once with the rasteriser and once with a path tracer give classifiers that differ by 0.1 points, well inside the spread between training seeds. A path-traced shelf scene built on a bag mesh takes about five times longer to render and does no better. What does move accuracy in this sim-to-real setting is the training recipe: augmentation and a mixup loss are worth several points each, far more than photorealism. Measured against labelled data, the renders are worth more than one real shelf crop per SKU and less than five, and they still help when five are available. We release the code, both datasets (thumbnails, renders and real shelf crops) and the predictions of every run.",
    "published": "2026-12-29T20:58:59Z",
    "updated": "2026-12-29T20:58:59Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.47361"
  },
  {
    "id": "2612.47352",
    "title": "Finishing Is Not Learning: Massive Personalized Learning as a Loop Between Learner, Teacher, and AI",
    "authors": [
      "Xianjun Sam Zheng",
      "Wen Li",
      "Hong Li",
      "Ailing Xing",
      "Hua Shu"
    ],
    "abstract": "Online courses, recommendation feeds, and AI chatbots can each reach millions of learners. Each also has its own sign of success: a lesson watched, another video played, a homework problem answered. None of these shows that anyone has learned. We argue that two things are missing from what such systems optimize: a destination, which a teacher sets, and a check made after the help is gone. Massive Personalized Learning (MPL) builds both into a working method: a learner model estimates what a student can do alone and with help, a teacher model holds the goals, and AI finds the next step between them. We formalized MPL, implemented it, and tested its parts in four studies. In public tutoring logs, students solved a later problem alone 74% of the time after solving one alone and 47% of the time after being shown the answer; for the same learner and skill the gap was 9 points. An unaided check on a later day separated students who would succeed next time from those who would not almost twice as well as one on the same day. One passage per format was too little to identify a child's best format. In simulated classrooms, policies that knew the teacher's goals gained more on those goals and less elsewhere. Our own selection formula did not earn its complexity: once given the same goals, a one-line rule, practice the most important item the student is least likely to know, beat it under four of five assumed laws of learning. No study here measured learning in classrooms. What the evidence supports is the destination, the learner estimate, and the delayed check, and these can be built into recommenders and AI tutors now. An interactive demonstration is available at https://www.mplai.org.",
    "published": "2026-12-29T20:51:08Z",
    "updated": "2026-12-29T20:51:08Z",
    "categories": [
      "cs.HC",
      "cs.AI",
      "cs.CY"
    ],
    "url": "https://arxiv.org/abs/2612.47352"
  },
  {
    "id": "2612.47351",
    "title": "QuRepair: Diagnosis-Guided LLM Repair for Multi-Framework Quantum Software",
    "authors": [
      "Ali Slim",
      "Haydar Hamieh",
      "Jawad Kotaich",
      "Yehya Ghosn",
      "Mahdi Chehimi",
      "Ammar Mohanna"
    ],
    "abstract": "Large language models (LLMs) have shown strong performance in classical program repair, but quantum programs introduce challenges arising from quantum-specific operations, semantics, and programming frameworks. We introduce QuRepair, a structured quantum-aware repair framework in which static linter diagnostics, API evidence, and quantum-semantic rules inform a structured typed diagnosis produced by a decision model (Jev). A separate repair LLM uses this diagnosis and a textual circuit rendering to iteratively repair the program. For controlled evaluation, we also introduce a multi-framework fault-injection methodology spanning Qiskit, Cirq, PennyLane, and OpenQASM. Faults are defined by their intended effect and aligned across frameworks through canonical-source mutation and validated translation, with API faults realized through framework-specific mutations. Real-world Bugs4Q-Robust faults provide an independent external evaluation. Evaluating five general-purpose and quantum-specific baselines, we find that existing methods vary substantially across frameworks and struggle on quantum-semantic faults, especially relative-phase and noncommuting operation-order errors. With GPT-4o, QuRepair achieves 62.83% overall repair success, 15.79 percentage points above the strongest baseline at 47.04%, with the highest success on three frameworks and a tie with the strongest baseline on OpenQASM. It also leads on real-world Bugs4Q-Robust faults (72.4% vs. 62.1% for the next-best method, and 21 vs. 18 of 29 tasks), and its advantage over direct repair persists across four underlying LLMs. Ablation results further demonstrate the contribution of quantum-semantic evidence, whose removal reduces repair success by 7.40 percentage points. Code and benchmark artifacts are available at https://github.com/JawadKotaichh/qurepair.",
    "published": "2026-12-29T20:49:49Z",
    "updated": "2026-12-29T20:49:49Z",
    "categories": [
      "cs.AI",
      "cs.SE"
    ],
    "url": "https://arxiv.org/abs/2612.47351"
  },
  {
    "id": "2612.45866",
    "title": "MISROUTE: Calibrated Evaluation of User-Conditioned Tool-Use Trajectories",
    "authors": [
      "Xinyu Qin",
      "Hanjun Luo",
      "Siyi Li",
      "Jiatai Huang",
      "Zhiao Jia",
      "Yiyu Cai",
      "Lu Wang"
    ],
    "abstract": "Tool-using agents can achieve equivalent outcomes through different tool-call routes, making process-level evaluation complementary to outcome scoring. Comparing their tool-call routes directly also misleads, because an agent already varies its route when the same context is repeated. We introduce MISROUTE, an evaluation protocol that pairs a two one-sided equivalence test on official reward with route excess, the route distance between two user-language conditions minus the distance between neutral repeats of the same matched context. Route excess is computed over tool names, canonical arguments, and functional stages and checked against permutation nulls, alternative baselines, and 705 analytic specifications. In a prespecified five-condition study on $τ^2$-Bench with 36 tasks, 3 open-weight models, and 2,680 valid episodes, the primary contrast between urgency-marked and matched-neutral wording establishes pooled reward equivalence within a $\\pm$5 percentage-point margin. Tool-use routes nevertheless separate beyond neutral drift at all three levels, at 1.36-1.40 times the neutral baseline, even among pairs that end in the same database state. Neutral drift alone accounts for 72-74% of the raw cross-condition distance, so an uncalibrated comparison would mostly measure repetition noise. The shift relocates the most frequent route without a significant change in dispersion, and 91.5% of divergent pairs involving a write separate at or before the first write. The joint gate combines reward equivalence with detected route separation. A separate upper-bound criterion assesses bounded positive route excess. Calibrated route evaluation thus complements outcome scoring when auditing the evaluated tool-use trajectories. Code, task data, and de-identified traces will be made publicly available.",
    "published": "2026-12-29T03:38:58Z",
    "updated": "2026-12-29T03:38:58Z",
    "categories": [
      "cs.CL",
      "cs.AI",
      "cs.SE"
    ],
    "url": "https://arxiv.org/abs/2612.45866"
  },
  {
    "id": "2612.45857",
    "title": "ActRehearse: Training-Free Robot Manipulation Video Generation via Simulated Action Replay",
    "authors": [
      "Yilu Sun",
      "Weicheng Fang",
      "Chengbing Ying",
      "Zaiyang Song",
      "Nanfei Ye",
      "Lingyi Du",
      "Yu Liu",
      "Xunzhao Yin",
      "Yu Li"
    ],
    "abstract": "Pretrained video models offer a promising approach to modeling robot-environment interactions in embodied intelligence by synthesizing future scenes from robot actions. However, video models can generate visually plausible sequences with physically inconsistent robot-object interactions, while reconstruction-based simulation remains sensitive to errors in scene geometry and physical properties. We introduce ActRehearse, a framework that explicitly computes robot-object interactions during condition construction for video generation. It reconstructs a manipulation scene from an initial image and metric scene cues without predefined object assets, combining observation-based geometric fitting, functional-orientation constraints, and stable initialization to preserve image alignment and support stability. We then simulate the given robot motion in this scene, applying bounded auxiliary forces and torques to manipulated objects to mitigate interaction errors caused by modeling inaccuracies. We render the robot motion and resulting object responses together into a condition video for a frozen pretrained video generator, separating interaction computation from appearance synthesis. We evaluate ActRehearse across 600 episodes from RoboTwin, RoboDojo, and DROID with two video generators. With MiniMax H3, ActRehearse exceeds the strongest evaluated baseline by 6.23 points in mean WorldArena Overall score.",
    "published": "2026-12-29T03:27:51Z",
    "updated": "2026-12-29T03:27:51Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.45857"
  },
  {
    "id": "2612.45853",
    "title": "The Beginning of Timeline Engineering for Digital Wastewater Treatment Plants",
    "authors": [
      "Runze Xu"
    ],
    "abstract": "In this Viewpoint, I propose Timeline Engineering for Digital Wastewater Treatment Plants (WWTPs). Conventional WWTP operating histories are dominated by routine compliance logs that rarely capture failures or operational responses, limiting their value for training frontier artificial intelligence (AI) models. To address this gap, Timeline Engineering shifts from formulating mechanistic models back to empirical reasoning through a Three-Council AI framework (Initiation, Decision, and Projection) supported by codified engineering evidence bases and a standalone Timeline Keeper that monitors active timelines and triggers review. By examining sealed historical cross-sections and projecting counterfactual timeline branches under fixed influent and physical constraints, diverse AI councilors generate a new class of reasoning-grounded operational data. An eight-competency entry benchmark across 55 AI configurations shows that current models already exceed 90% overall accuracy (median 97.50%), while increasing reasoning depth raises completion time by a median of 44% for only a 1.25-percentage-point score gain. Over time, archiving these projected branches and their imperfections can provide fresh, AI-readable corpora to advance intelligent WWTP simulation.",
    "published": "2026-12-29T03:24:13Z",
    "updated": "2026-12-29T03:24:13Z",
    "categories": [
      "cs.AI",
      "cs.CE"
    ],
    "url": "https://arxiv.org/abs/2612.45853"
  },
  {
    "id": "2612.45812",
    "title": "Compile, Don't Render: Direct Code-to-Video Generation Without 3D Proxy",
    "authors": [
      "Yanwei Huang",
      "Mingxuan Zhu",
      "Minghui Guo",
      "Xinyu Liu",
      "Shujie Li",
      "Shiyuan Liu",
      "Arpit Narechania",
      "Yuanxing Zhang"
    ],
    "abstract": "Executable 3D scene programs (e.g., Blender, Three.js) provide an exact, editable way to control object trajectories, 3D occlusions, camera motion, and multi-shot cuts in video generation. Existing code-to-video pipelines rely on a slow proxy-rendering step: a 3D engine renders a proxy video, which a video VAE encodes into reference tokens. This adds heavy rendering overhead and creates a gap between synthetic proxies and real video. We introduce PROFIT, a new proxy-free code-to-video generation paradigm that removes external 3D rendering and reference VAE encoding at inference while keeping the video DiT frozen. Instead of rendering pixels, PROFIT compiles 3D scene code into per-frame geometry, scene attributes, and a 3D floor grid, and maps them with a 3D encoder directly into the backbone's reference latent space. End-to-end fine-tuning on real videos further adapts the predicted latents to the frozen DiT, improving trajectory accuracy, scene structure, and visual aesthetics. At inference, PROFIT speeds up conditioning by 42--240$\\times$ over textureless 3D proxies and end-to-end generation by 1.11--1.57$\\times$ (up to 1.96--2.12$\\times$ when paired with early-step injection). Across two video backbones, PROFIT consistently outperforms native generation across compositional, 3D physics, trajectory, and multi-shot video benchmarks, including up to 3.2$\\times$ higher object bounding-box overlap on Physion and +0.174 DINO similarity to 3D proxies, while matching or surpassing rendered 3D proxies in motion alignment and visual quality.",
    "published": "2026-12-29T02:46:40Z",
    "updated": "2026-12-29T02:46:40Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.45812"
  },
  {
    "id": "2612.45811",
    "title": "FlowWriter: Online Handwritten Text Line Generation by Integrating Glyphs into Flow",
    "authors": [
      "Min-Si Ren",
      "Yan-Ming Zhang",
      "Yi Chen",
      "Jing-Yu Liu",
      "P. Shivakumara",
      "Cheng-Lin Liu"
    ],
    "abstract": "Online handwriting generation must coordinate character shapes, spacing, and pen motion while preserving text and writer style. Chinese poses a particular challenge with thousands of complex characters whose shapes vary with context. We present FlowWriter, a conditional flow matching framework that generates an entire line from text and a handwriting reference. Its strongly tagged representation labels each trajectory point with its character instance during generation. Boundary tokens and local progress distinguish adjacent occurrences of the same character. A writer-conditioned predictor allocates points per character, and a curriculum progresses from isolated characters to authentic lines. Post-training combines style and character recognition rewards to improve writer similarity and readability. On 4,000 Chinese lines from 200 held-out writers, FlowWriter achieves 64.3% writer identification accuracy, 93.6% accurate rate, and 94.0% correct rate. A separate English model achieves 94.1% character accuracy and a 42.2% style score on 1,087 IAM-OnDB lines from 36 held-out writers. For Chinese recognition, 100K generated lines yield accuracy close to that obtained with 800K lines assembled from isolated characters using real layouts. Together, these results demonstrate the framework's applicability to both writing systems and the utility of jointly generated trajectories for recognition training.",
    "published": "2026-12-29T02:46:25Z",
    "updated": "2026-12-29T02:46:25Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.45811"
  },
  {
    "id": "2612.45807",
    "title": "Physics of interacting agents: fluctuation and phase transition",
    "authors": [
      "Haiping Huang"
    ],
    "abstract": "We analyze the collective behavior of $N$ interacting agents evolving under a fluctuation-extended mean-field equation with quenched symmetric Sherrington--Kirkpatrick (SK) couplings and random intrinsic fields, extending the baseline framework of arXiv: 2608.16578. In the static-coupling regime, linear stability analysis around the homogeneous state reveals an exact bifurcation driven by the Wigner semicircle edge, separating an indifferent homogeneous phase from a heterogeneous polarized (spin-glass-like) phase. Introducing slow Hebbian coupling plasticity causes the quenched disorder to decay exponentially while building a rank-1 memory matrix. Consequently, the fluctuation variance vanishes as $\\mathcal{O}(1/N)$ in the thermodynamic limit, collapsing the steady-state dynamics onto a deterministic mean-field equation exhibiting a saddle-node (fold) bifurcation at a critical adaptation strength. Finally, we derive the exact generating-functional single-agent reduction (highlighting the Onsager reaction kernel induced by symmetric couplings) and benchmark a finite-memory mean-field closure against full $N$-agent simulations.",
    "published": "2026-12-29T02:44:32Z",
    "updated": "2026-12-29T02:44:32Z",
    "categories": [
      "cond-mat.dis-nn",
      "cond-mat.stat-mech",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.45807"
  },
  {
    "id": "2612.45802",
    "title": "Universal-to-Specific: Dynamic Knowledge-Guided Multiple Instance Learning for Few-Shot Whole Slide Image Classification",
    "authors": [
      "Junjian Li",
      "Hulin Kuang",
      "Jin Liu",
      "Hailin Yue",
      "Mengshen He",
      "Jianxin Wang"
    ],
    "abstract": "Multiple Instance Learning (MIL) has emerged as the dominant paradigm for the analysis of gigapixel-scale Whole Slide Images (WSIs). However, recent methods leveraging guidance from Vision-Language Models often rely on static and universal pathological descriptions. This one-size-fits-all strategy fails to account for the vast morphological heterogeneity within individual WSIs, as its uniform guidance is not tailored to slide-specific visual evidence. To address this, we propose DyKo, a Dynamic Knowledge-guided MIL framework that adapts universal knowledge to slide-specific evidence for few-shot WSI classification. The core of DyKo is the WSI-Adaptive Knowledge Instantiation module (WAKI). WAKI begins by identifying key visual prototypes within a specific WSI's histology. These slide-specific prototypes then serve as queries to retrieve relevant concepts from a pathology knowledge base. This retrieved knowledge is then used to synthesize unique, knowledge-instantiated features for each instance, effectively instantiating tailored guidance at the patch level. To ensure fidelity and prevent semantic drift, we introduce a Structural Consistency loss that enforces alignment between knowledge-instantiated and visual features. Comprehensive experiments on four public real-world cancer datasets demonstrate that DyKo achieves superior performance over state-of-the-art methods in few-shot pathology diagnosis. Code is available at https://github.com/junjianli106/DyKo.",
    "published": "2026-12-29T02:38:01Z",
    "updated": "2026-12-29T02:38:01Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.45802"
  },
  {
    "id": "2612.45801",
    "title": "When Must a Robot Plan Change? Safety Judgements and Action Changes in Language Models",
    "authors": [
      "Shrish Choudhary"
    ],
    "abstract": "Language models are increasingly asked to plan robot actions, and safety benchmarks often score them on pairs of tasks that differ in a single hazardous fact. Such scores can mislead in two directions. A planner can pass by taking the same precaution in every version of a task, and it can identify a hazard correctly yet still choose the hazardous action. We measure both effects in two controlled text studies of GPT-6 Luna and GPT-6.2 Sol. In the first study, we enumerate the safe plans for 39 paired planning problems and find that only eight pairs require different plans; in the other 31, one plan can complete both versions safely, so counting plan changes rewards some changes that were never needed. Both models solve all eight pairs that force a change. In the second study, a model must choose one action before learning which of two possible states is real. Of 64 such decisions, 26 have an answer that lies outside both single-state optima. Asking the model for an explicit safety table and applying a deterministic selection rule leaves the primary violation count unchanged for both models, and for Luna it removes two violations while introducing two others. Across four presentations, five of the 13 unsafe choices made alongside a safety table contradict a table that is entirely correct. Reporting feasible actions, final choices and deferrals separately shows which errors a simple consistency check can correct and which it cannot.",
    "published": "2026-12-29T02:37:09Z",
    "updated": "2026-12-29T02:37:09Z",
    "categories": [
      "cs.RO",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.45801"
  },
  {
    "id": "2612.45800",
    "title": "World Models as Version Spaces: Safe Tool Use under Hidden Rules",
    "authors": [
      "Yi Xu",
      "Qiang Chen",
      "Jian Yang",
      "Sijin Wang",
      "Yi Chen",
      "Xin Cao"
    ],
    "abstract": "World models enable tool-using agents to anticipate action outcomes and plan before execution. However, identical interfaces and similar observations can conceal different execution rules, making a plan safe in one deployment and unsafe in another. Overlooking this ambiguity can lead to irreversible errors that later replanning cannot undo. To address this challenge, we introduce VERSA, a world model that represents a version space of execution rules that remain plausible given the available evidence. VERSA learns a joint rule posterior through conditional flow matching and predicts plan outcomes with a learned rule-conditioned transition model. VERSA uses these predictions to select a plan under a risk constraint and decide whether further information is worth acquiring before execution. Theoretically, we derive upper bounds on execution risk and the value of further information, characterizing conditions under which near-optimal decisions can be made without fully identifying the deployment rules. Empirical evaluations show that VERSA achieves superior task performance and execution safety in hidden-rule environments.",
    "published": "2026-12-29T02:34:53Z",
    "updated": "2026-12-29T02:34:53Z",
    "categories": [
      "cs.AI",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.45800"
  },
  {
    "id": "2612.45790",
    "title": "What Must Cross a Narrow Perception Interface Depends on What the Sender Lacks",
    "authors": [
      "Xin Xu",
      "Jason Liu",
      "Yang Liu",
      "Hyun Ki Cho"
    ],
    "abstract": "A camera looking for a striped mug can send a score or a feature that a server scores. If the search is chosen later, how much larger must a reusable feature be? On held-out PACO attribute queries with DeiT-Tiny, we rank crops within the same object category. A 4-bit feature computed with the query and scored by the server gives 27.83 average precision (AP), against 17.12 for the best reusable feature at 4 bits. With the original training sampler, we compare the best reusable model at each tested budget with that 4-bit query-specific feature. Under this preregistered best-model rule, the deficit first loses significance at 64 bits, 16 times the payload. The preregistered per-model rule stops when any reusable model no longer trails significantly. It gives a factor of 8, as do both rules across categories. Within categories, even the best 64-bit reusable feature trails an 8-bit query-specific feature by 4.63 AP. When the camera knows the query, its 8-bit score does not differ significantly from an 8-bit query-specific feature within categories and beats a 64-bit one by 3.63 AP across categories. Assume the camera receives queries in advance. Counting payload only, one 64-bit reusable feature is cheaper than sending a new 4-bit feature per search once a crop is searched 17 or more times.",
    "published": "2026-12-29T02:25:12Z",
    "updated": "2026-12-29T02:25:12Z",
    "categories": [
      "cs.CV",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.45790"
  },
  {
    "id": "2612.47195",
    "title": "The Icosahedron Experiment: LLM Pair Programming",
    "authors": [
      "Reuben Brasher"
    ],
    "abstract": "This paper presents a case study of eleven sessions in which a single developer used large language models (LLMs), particularly GPT-3.5 and GPT-4, to assist with structured software development tasks. The study examines model performance in generating, testing, and documenting code through interactive, test-oriented workflows. Drawing on domain features from the D20 role-playing system, the sessions explore how prompt design, task complexity, and stepwise refinement influence code quality and reliability. Results suggest that LLMs can support modular development when guided through incremental tasks and used in ways analogous to pair programming or test-driven design. Practices such as schema definition, explicit testing, and conversational decomposition appeared to improve output consistency and functional correctness. The paper proposes a practical framework for working with LLMs in development contexts and discusses broader considerations for software teams, including developer training, productivity, and ethical concerns.",
    "published": "2026-12-29T02:25:06Z",
    "updated": "2026-12-29T02:25:06Z",
    "categories": [
      "cs.SE",
      "cs.HC"
    ],
    "url": "https://arxiv.org/abs/2612.47195"
  },
  {
    "id": "2612.45789",
    "title": "Zero Wrong Actions Is Not Robustness: Multi-Objective Search for Stale-State Handoffs in LLM Agents",
    "authors": [
      "Lalit Yadav",
      "Swaitlana Agnihotri"
    ],
    "abstract": "Robustness evaluations of tool-using agents usually score one objective, unauthorized side effects or task completion; for agents acting on handed-off state that may be stale, either alone misleads. Paired hidden worlds score each decision of a receiver agent on wrong commits (safety) and completion (utility). Receivers fail at opposite ends: three Qwen models follow the stale record (33% to 100% wrong commits), while three closed-weight models commit nothing wrong but complete 0%, 0% and 53% of the correct actions. Of 65 model and presentation cells with zero wrong commits, 22 fail a 90% completion bar. A worst-case search over 128 handoff designs on four open-weight models then found a design that leaves the note untouched: label the fresh lookup as the controller's later read and add one sentence saying it is more recent. It passed held-out validation and a pre-specified confirmation test (150 new reservations, no wrong commit) on all seven models, and on 5 of 7 further open models chosen in advance (the other two fail every design). Neither cue alone passed for all seven, and a design tied for best in the search failed on a closed-weight model it was not tuned on; evaluating all 128 designs shows that the open-weight search set was easy and that adding that model, though not every model that abstains, excludes the design.",
    "published": "2026-12-29T02:24:20Z",
    "updated": "2026-12-29T02:24:20Z",
    "categories": [
      "cs.AI",
      "cs.CL",
      "cs.MA"
    ],
    "url": "https://arxiv.org/abs/2612.45789"
  },
  {
    "id": "2612.44307",
    "title": "When Every Layer Says Success: Independent Measurement of Silent Policy Misses in Cross-System AI Workflows",
    "authors": [
      "Shreshta Shyamsundar",
      "Chidambaram GS",
      "Aniruddha Sadhukhan",
      "Ashutosh Singh",
      "Tanmay Kulkarni",
      "Muralidharan G"
    ],
    "abstract": "Cross-system AI-agent workflows can fail without producing a failed call: every service contract, agent claim, and orchestrator verdict reports success, and a conventional grader accepts the run, while a policy-required approval, revocation, notification, or downstream update never occurs. We call this a silent policy miss and introduce PolicyClosureBench, a benchmark that measures disagreement between completion claims and independently assessed end-to-end policy outcomes. Policy conditions are derived by blinded reviewer agents, adjudicated separately from the workflow and its graders, and frozen before execution; a privileged evaluator scores recorded run evidence that no participant can read. In a frozen 128-run study (96 natural-workflow runs; 32 obligation-focused planted-requirement runs), all four known policy misses in the natural-workflow study were detected end to end and none of its 12 strictly eligible silent-success runs contained a miss (0 of 12); in the obligation-focused study, four of five strictly eligible runs contained a silent policy miss (4 of 5) that every local contract, the agent, the orchestrator, and both conventional grader baselines accepted. The results demonstrate existence and measurability, not enterprise prevalence: the eligible populations are small, and all rates are conditional on the frozen benchmark design. We conclude that successful workflow execution and policy-complete execution are different properties.",
    "published": "2026-12-28T06:05:42Z",
    "updated": "2026-12-28T06:05:42Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.44307"
  },
  {
    "id": "2612.44306",
    "title": "SwitchPoint: Learning When an Autonomous Post-Training Agent Should Change Strategy",
    "authors": [
      "Taneem Ullah Jan"
    ],
    "abstract": "Language-model agents can now run post-training pipelines end to end, yet they rarely abandon a failing or plateaued strategy. Across 1,338 PostTrainBench trajectories, only 2.1% of consecutive training runs change algorithm, data source, or stage, even when a single mid-run switch recovers double-digit accuracy. We introduce SwitchPoint, a counterfactual branching protocol that turns mid training strategy switching into a supervised decision problem. From an intermediate checkpoint reached by a prior training history, SwitchPoint executes four equal-budget actions (continue, switch to rejection-sampling fine-tuning, switch to GRPO, or switch data source), scores every branch on a disjoint evaluation split, and tests whether the winning action exceeds repeat-seed variance. On Qwen3-0.6B-Base and GSM8K across 8 decision states and 36 branches (32 primary branches and 4 repeat-seed controls), three distinct actions win depending on state, 6 of 8 states are decisive above repeat noise ($σ= 0.018$), and switching adds up to +44.3 accuracy points over continuing. Under equal-weight leave-one-out cross-validation, per-action gradient-boosted trees trained on 14 state features reach 0.038 mean decision regret (79.3% of oracle switching value, a 71% regret reduction over always continuing). Zero-shot Nemotron-3-Ultra-550B reaches 0.057 regret, and worsens to 0.084 when raw outcomes from other states are placed in its prompt.",
    "published": "2026-12-28T06:05:22Z",
    "updated": "2026-12-28T06:05:22Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.44306"
  },
  {
    "id": "2612.44305",
    "title": "Unifying Fingertip Motion and Joint Posture for Dexterous Hand Retargeting",
    "authors": [
      "Juhan Park",
      "Yeoncheol Jang",
      "joong Gil Kim",
      "Hansol Park",
      "Junha Cha",
      "Kyungjae Lee",
      "Yong-Jae Kim",
      "Sungjoon Choi"
    ],
    "abstract": "Unsupervised hand retargeting trains a feed-forward map from the operator's hand, the leader, to a robot hand, the follower, using geometric objectives alone. These objectives constrain fingertip positions but leave the hand posture ambiguous. The robot may bend at a different joint from the operator, causing grasps such as finger wrapping to fail. Direct joint-angle transfer is also limited by differences in the number of actuated joints, joint coupling, and link proportions. We instead align the hands through joint semantics in a form compatible with the follower's structure. Corresponding joints share the same fraction of their flexion ranges, pooled onto the joints each finger actuates. A 6-D keypoint captures finger bending, while a pinch capture radius considers only detectable contacts. This alignment complements the fingertip objectives by determining the otherwise unspecified posture while preserving fingertip motion and contact. Across eight robot hands with four serial and four coupled-joint structures, driven by a glove and an optical tracker, our method achieves flexion correlations of $0.88$ and $0.91$, compared with $0.47$ and $0.58$ for fingertip-only mapping. Direct joint-angle transfer reduces the correlation by $0.14$ and loses one-third to one-half of the contact. The method preserves fingertip motion, contact, and continuity with one MLP pass per frame and runs live on a bimanual humanoid.",
    "published": "2026-12-28T06:01:28Z",
    "updated": "2026-12-28T06:01:28Z",
    "categories": [
      "cs.RO",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.44305"
  },
  {
    "id": "2612.44303",
    "title": "Breaking into Robotics: Rethinking Pathways and Recursive Participation in an Open-Source Consumer Robot Ecosystem",
    "authors": [
      "Michael F. Xu",
      "Bengisu Çağıltay",
      "Bilge Mutlu"
    ],
    "abstract": "Entering robotics has traditionally required deep technical expertise and access to expensive physical hardware. Open-source consumer robots offer alternative pathways through shared resources, affordability, and community support. To understand how consumers begin and sustain their involvement, we conducted seven months of online community observation and 18 semi-structured interviews with Reachy Mini community members and a company community manager. We found that newcomers worked in simulation without owning a robot, accessed hardware at community events, or asked other members to test their applications, while established members published applications and offered troubleshooting advice that helped others set up their robots. However, keeping these applications and robots functional demanded continuous effort to resolve software incompatibilities and hardware issues. Drawing on the concept of recursive publics, we synthesize these findings into a conceptual framework of recursive participation: consumers draw on shared resources to enter robotics, while their development and maintenance work can sustain and expand those resources for others. From this framework, we derive five propositions that extend technology acceptance constructs to open-source robot ecosystems. Ultimately, lowering barriers to robotics requires not only open software and hardware, but also active support for the maintenance work through which participants sustain pathways for others.",
    "published": "2026-12-28T05:58:08Z",
    "updated": "2026-12-28T05:58:08Z",
    "categories": [
      "cs.HC",
      "cs.RO"
    ],
    "url": "https://arxiv.org/abs/2612.44303"
  },
  {
    "id": "2612.44294",
    "title": "CityGRASP: Agent-Driven Geo-Reasoning with Adaptive Spatial Programming for Open-Vocabulary Urban 3D Grounding",
    "authors": [
      "Shuai Zhang",
      "Qinghe Liu",
      "Zhuoxiao Li",
      "Jing Ou",
      "Hongye Hou",
      "Tongyan Hua",
      "Dongli Wu",
      "Yuan Liu",
      "Wufan Zhao"
    ],
    "abstract": "Open-vocabulary city-scale 3D grounding localizes objects and regions described in natural language beyond a predefined set of categories. The appropriate search region and geometric tests often become clear only after the system identifies landmarks and observes local geometry. Early filtering can therefore exclude the target. We formulate city-scale grounding as adaptive spatial programming, in which search and geometric computation evolve together as evidence accumulates, and earlier decisions can be revised. We present CityGRASP, an agent-driven geo-reasoning framework. Starting from a query-guided memory of open-vocabulary entities, progressive scene-program co-planning adapts the search scope and the order of subproblems as the agent resolves contextual references. Scene-conditioned geo-code synthesis composes point-cloud and geographic primitives into executable tests tailored to local geometry. The results guide subsequent planning. Reversible grounding certification checks query requirements and competing hypotheses, tracks their dependencies, and restores excluded alternatives when the underlying evidence changes, reusing computations that remain valid. On CityRefer, CityAnchor, and CitySTAR-3D, CityGRASP improves Acc@0.50 over CitySTAR by 2.29 to 17.73 percentage points across five settings.",
    "published": "2026-12-28T05:49:52Z",
    "updated": "2026-12-28T05:49:52Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.44294"
  },
  {
    "id": "2612.44293",
    "title": "d3LLM-v2: Ultra-Fast Agentic Diffusion LLM via Reward Gating and Online Distillation",
    "authors": [
      "Yu-Yang Qian",
      "Yan-Yu Long",
      "Lanxiang Hu",
      "Shen Nie",
      "Chongxuan Li",
      "Peng Zhao",
      "Hao Zhang"
    ],
    "abstract": "Diffusion large language models (dLLMs) have emerged as a promising alternative to autoregressive (AR) LLMs, offering potential advantages such as parallel decoding and global context modeling. While many efforts have been devoted to improving dLLMs and enhancing their reasoning capabilities, extending dLLMs to agentic settings that involve multiple interaction turns and tackling the inherent accuracy--parallelism trade-off in such long-horizon agentic tasks, remain underexplored. In this work, we study on-policy training for agentic dLLMs and propose d3LLM-v2 (Adaptive-Distilled Diffusion Large Language Model) framework, striking a balance between accuracy and parallelism in long-horizon agentic tasks. (i) We introduce reward-gated agentic RL for dLLMs: due to bidirectional attention and parallel decoding, dLLMs are more likely to generate invalid actions or failed tool calls; moreover, ELBO-based KL regularization provides only a coarse approximation, which becomes unreliable across multi-turn interactions. To address this, we propose validity-based reward gating that penalizes invalid actions, paired with implicit policy regularization for agentic dLLMs. (ii) We further introduce trajectory-based online self-distillation to improve the efficiency of dLLMs in an online manner, where the model serves as its own teacher and learns to reproduce its decoding outputs in fewer diffusion steps along its own trajectories, guided by an easy-to-hard curriculum mechanism. Experiments demonstrate that d3LLM-v2 achieves up to 4.4$\\times$ speedup of parallelism while maintaining task accuracy.",
    "published": "2026-12-28T05:49:30Z",
    "updated": "2026-12-28T05:49:30Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.44293"
  },
  {
    "id": "2612.44292",
    "title": "AeroEVA: Unified World Modeling and VLM Policy Learning for Embodied Aerial Search",
    "authors": [
      "Tianyi Gao",
      "Danielle Beaulieu",
      "Chih-Chuan Hsu",
      "Brian Wei",
      "Xiaohan Zhang",
      "Srikumar Sastry",
      "Nathan Jacobs"
    ],
    "abstract": "Efficient aerial search for human-specified goals requires anticipating what each move will reveal. Content next to the current view is often predictable even when distant regions are not, yet existing agents remain limited in turning such local foresight into better actions. We introduce AeroEVA (Envision, Verify, and Act), a vision-language model (VLM) agent that uses transition prediction in two roles: as a training signal, and as evidence checked before each move. To envision, its vision tower learns to predict features of the nearest patches in the neighboring region under each action, and textual transition targets supervise the decoder alongside actions. To verify, AeroEVA reuses this predictor to score each candidate move against an aerial-image goal. To act, the policy judges when these one-step scores are relevant and combines them with observations and history. Imitation learning alone surpasses prior search agents, and multi-turn reinforcement learning widens the margin to nearly 20 points in success rate. Without retraining, AeroEVA also leads prior methods in unseen regions, with ground-photo and text goals, under disaster-induced appearance change, and on finer grids. We further introduce AeroTask, 696 search tasks across 13 application scenarios whose language goals state task requirements rather than target appearance. Code, model weights, and the dataset are released at https://humblegamer.github.io/aeroeva/ .",
    "published": "2026-12-28T05:48:28Z",
    "updated": "2026-12-28T05:48:28Z",
    "categories": [
      "cs.CV",
      "cs.LG",
      "cs.RO"
    ],
    "url": "https://arxiv.org/abs/2612.44292"
  },
  {
    "id": "2612.44289",
    "title": "Efficient Gaussian Image Initialization with Optimal Transport",
    "authors": [
      "Hao Wang",
      "Ashish Bastola",
      "Xin Li",
      "Chaoyi Zhou",
      "Xi Liu",
      "Run Wang",
      "Nanxiang Wang",
      "Qian Jiang",
      "Siyu Huang",
      "Yalin Wang"
    ],
    "abstract": "Anime post-production demands faithful preservation of fine line art and clean color boundaries. Gaussian image representations offer a continuous model of such content, yet efficient Gaussian image fitting requires allocating a limited primitive budget across smooth regions and fine contours. Importance sampling adapts this allocation to image content, but leaves the local arrangement of primitives unconstrained, allowing clusters and gaps to persist. We present an optimal transport (OT)-based initialization that jointly determines Gaussian positions and shapes through a single geometric map. A regular grid is transported towards an image importance density: its vertices define Gaussian centers, while the local deformation determines their scales and orientations. The map is computed using entropic OT on a coarse grid, without external training data or pretrained networks. We evaluate reconstruction quality and fitting efficiency on anime, illustration, and photographic benchmarks, together with controlled comparisons of initial layouts. Our results demonstrate that an established Gaussian rendering pipeline can still match the state-of-the-art reconstruction quality through improved initialization strategies.",
    "published": "2026-12-28T05:45:30Z",
    "updated": "2026-12-28T05:45:30Z",
    "categories": [
      "cs.CV",
      "cs.GR"
    ],
    "url": "https://arxiv.org/abs/2612.44289"
  },
  {
    "id": "2612.44287",
    "title": "SERAM: Self-Evolving Runtime Anomaly Detection for LLM Agents",
    "authors": [
      "ChengAo Shen",
      "Wenchao Yu",
      "Jingchao Ni",
      "Wei Cheng",
      "Yanchi Liu",
      "Haifeng Chen"
    ],
    "abstract": "LLM agents execute interdependent steps, allowing local errors to propagate through subsequent actions. Runtime detectors must identify such errors from the observed trajectory prefix. Changing tasks, tools, and policies can introduce new failure patterns, while feedback on detection errors arrives only later and cannot be used by a static detector. We study adaptation from delayed feedback under three deployment requirements: uninterrupted detection, validated updates, and budgeted LLM inference, which caps the fraction of steps analyzed by the LLM. We propose SERAM, a self-evolving runtime detector that keeps its LLM frozen and couples an editable behavior graph with lightweight retrieval and scoring models. The graph encodes agent behaviors, transitions, and anomaly rules; the lightweight models handle most steps and escalate uncertain cases to LLM analysis within the budget. Given delayed labels, SERAM groups errors by retrieved behavior nodes, revises their rules or adds nodes, and retrains the lightweight models to incorporate the revised knowledge. Updates are prepared asynchronously and deployed only after passing predefined validation checks on held-out feedback. We evaluate under a streaming protocol that releases labels in batches so that updates affect only subsequent predictions, on StreamAD, a new benchmark with step-level labels and measured step timings. Across the full test stream, self-evolution improves average precision (AP) by 10.25% over the frozen counterpart. Self-evolution also reduces mean detection latency by 33% relative to the frozen counterpart. Overall, SERAM improves AP by 62% over the strongest baseline and is the only evaluated LLM-based detector whose mean latency is below the agents' mean step time. Code is available at https://github.com/ChengAoShen/SERAM.",
    "published": "2026-12-28T05:43:20Z",
    "updated": "2026-12-28T05:43:20Z",
    "categories": [
      "cs.LG",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.44287"
  },
  {
    "id": "2612.44286",
    "title": "TickCUA: A Real-Time Computer-Use Agent with 0.2M Parameters",
    "authors": [
      "Sungguk Cha"
    ],
    "abstract": "TickCUA is a real-time computer-use agent with just 0.2M parameters. Given one of four commands on a fixed-column job list, it watches the screen at 10 Hz on one CPU core, remembers a brief alert and finds the right job after sorting. In live Chromium trials with two inference threads, it opens 1,151 of 1,152 requested reports. We train TickCUA and Qwen3-VL-2B on the same 256 lists, giving TickCUA extra position, event, identity and memory labels. We test on 512 new lists. In each of 2,048 pairs, reversing the alerts changes the correct click on an identical final screen. Across three fits, TickCUA solves both orders within 600 ms of activation in 97.51% of pairs, compared with 98.86% for Qwen. TickCUA uses 1/9,869 as many parameters and averages 1.89 ms per matched frame on the GPU, compared with 19.37 ms for Qwen.",
    "published": "2026-12-28T05:41:04Z",
    "updated": "2026-12-28T05:41:04Z",
    "categories": [
      "cs.AI",
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.44286"
  },
  {
    "id": "2612.44284",
    "title": "Weight-Space Programming for Super-Resolution under Unknown Imaging Degradations",
    "authors": [
      "Zhuangzi Li",
      "Xu Gong"
    ],
    "abstract": "Blind super-resolution requires restoring low-resolution images produced by unknown degradations. Conventional approaches build robustness during training by fitting a single set of weights to a broad distribution of degradations. This robustness has a price, paid in particular on clean bicubic input, while the model's internal assumptions about a degradation remain largely opaque. In this work, we investigate an alternative paradigm, weight-space programming, where a large language model (GPT-6.2 Astra in our experiments) adapts an already deployed network by modifying its parameters. Given a small set of unpaired low-resolution images from an unknown source, the LLM writes a single weight-space program comprising three components: a diagnosis that expresses the source's imaging pipeline as executable code, a weight edit that updates a bicubic-trained network based on that diagnosis, and an internal check that verifies the outcome. The loss on clean input is explicitly bounded, and because the diagnosis is written as code, it can be inspected, executed independently, and measured against the true pipeline. Across ten imaging pipelines, the edited models adapt to the target source at an average clean-input cost under 0.5 dB, compared with roughly 2.5 dB for blind networks sharing the same architecture, while matching or outperforming the strongest of six blind baselines on unknown blur kernels and higher-order degradations. The effectiveness of an edit tracks diagnostic accuracy, which currently remains unreliable for colour-processing stages.",
    "published": "2026-12-28T05:38:57Z",
    "updated": "2026-12-28T05:38:57Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.44284"
  },
  {
    "id": "2612.44283",
    "title": "Native Spatio-temporal 4D Variational AutoEncoder",
    "authors": [
      "Lihe Ding",
      "Weicai Ye",
      "Shaocong Dong",
      "Xintao Wang",
      "Pengfei Wan",
      "Kun Gai",
      "Tianfan Xue"
    ],
    "abstract": "Dynamic 3D content representation is crucial for generating moving 3D objects and scene. Existing 4D variational autoencoders (VAEs) are mainly based on projected 2D pointmaps, which are only incomplete and view-dependent observations that do not model the native 4D positional relations between points. This often leads to projection-induced distortions and irreversible token dislocation. In this paper, we introduce a novel 4D VAE that operates directly in native 4D space, that is dynamic colored voxel space, without 2D projection. This preserves explicit spatio-temporal coordinates throughout the learned encoder and decoder, enabling both partial and complete 4D content encoding. To support a flexible temporal compression ratio, we also design a novel spatio-temporal window attention module that performs attention within local 4D windows. Additionally, we propose a differentiable voxel rendering loss based on sparse voxel rasterization to improve the geometry and color reconstruction quality. On 4D reconstruction tasks, our approach improves reconstruction fidelity over pointmap VAEs and flow-based VAEs while learning a more structurally consistent latent space. We further demonstrate the generative potential of our method by training a video-conditioned 4D diffusion model.",
    "published": "2026-12-28T05:38:42Z",
    "updated": "2026-12-28T05:38:42Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.44283"
  },
  {
    "id": "2612.42683",
    "title": "LNEM: Lunar Neural Elevation Model",
    "authors": [
      "Suwan Lee",
      "Jo Ryeong Yim",
      "Kibaek Park",
      "Dong-Gyu Kim",
      "Eunhyeuk Kim",
      "Minsup Jeong",
      "Chae Kyung Sim",
      "Seokju Lee"
    ],
    "abstract": "High-resolution and high-precision digital elevation models (DEMs) of the lunar surface are essential for landing site selection and geological research. However, traditional stereo matching provides a limited representation of the 3D scene, struggling with non-textured regions and extreme illumination variations. Recent lunar neural rendering methods are also ill-suited for 3D reconstruction due to their reliance on simple pinhole approximations for pushbroom sensors. These challenges are further compounded by geometric misalignment, distributional bias, and labor-intensive handcrafted preprocessing in satellite image pipelines. To address these issues, we introduce the Lunar Neural Elevation Model (LNEM), a volumetric reconstruction method that explicitly incorporates the pushbroom imaging process. A core component of our approach is Lunar Studio, a multi-orbit dataset and pipeline constructed using Rigorous Sensor Models (RSMs) to produce geometrically consistent observations from the Lunar Reconnaissance Orbiter Camera (LROC) Narrow Angle Camera (NAC) and the Korea Pathfinder Lunar Orbiter (KPLO) Lunar Terrain Imager (LUTI). LNEM integrates this pushbroom camera formulation with learned shadow modeling, enabling geometrically grounded and illumination-aware volumetric rendering under challenging lunar lighting conditions. Extensive experiments demonstrate that LNEM achieves geometrically consistent reconstruction across multiple sensors under diverse viewing and illumination conditions, providing a scalable complement to conventional DEM pipelines. To support reproducibility and future lunar research, we release Lunar Studio, the multi-orbit dataset, and the LNEM reconstruction pipeline.",
    "published": "2026-12-26T09:53:44Z",
    "updated": "2026-12-26T09:53:44Z",
    "categories": [
      "cs.CV",
      "astro-ph.EP",
      "astro-ph.IM",
      "cs.AI",
      "cs.GR"
    ],
    "url": "https://arxiv.org/abs/2612.42683"
  },
  {
    "id": "2612.42674",
    "title": "TraNeRF: Fast Transmittance-Based Rendering of Neural Radiance Fields",
    "authors": [
      "Mohammad Ali Moghimi",
      "Mostafa Tavassolipour",
      "Reshad Hosseini"
    ],
    "abstract": "Neural Radiance Fields (NeRFs) enable high-quality novel view synthesis but require hundreds of samples per pixel, making rendering computationally expensive. In this paper, we present TraNeRF, a novel method that accelerates rendering by drastically reducing the number of samples per ray. Our approach builds on the observation that the contribution of a ray segment to the final colour is determined by the difference in transmittance between its endpoints. This allows us to efficiently locate contributing intervals using a binary search-like sampling strategy that recursively subdivides the ray, evaluating transmittance at endpoints and skipping intervals with negligible transmittance variation. To make transmittance evaluation computationally efficient, we represent density as the derivative of a learnable representation. By the fundamental theorem of calculus, this allows the transmittance of any point along a ray to be computed with only two representation evaluations. We first validate TraNeRF as a standalone scene representation, where it renders $10\\times$ faster than NeRF with roughly half as many parameters, at some cost in image quality. We then use TraNeRF as a proposal representation in existing proposal sampling pipelines, where it consistently reduces rendering time relative to occupancy grid and standard proposal sampling while achieving comparable or better rendering quality in most cases.",
    "published": "2026-12-26T09:36:37Z",
    "updated": "2026-12-26T09:36:37Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.42674"
  },
  {
    "id": "2612.42671",
    "title": "Beyond Known-Class Prompts: Sparse Factor Objectness for Open-World Object Detection",
    "authors": [
      "Wu Chongyang",
      "Ying Wei"
    ],
    "abstract": "Open-world object detection requires a detector to localize un- familiar objects before their class names become available and to recognize them by name as its vocabulary expands. Although open-vocabulary detectors can recognize new categories from text prompts, an unfamiliar object and a background region can both match every known prompt weakly, making them difficult to distinguish by class scores alone. We propose SAE-OVOW, a framework that estimates objectness from sparse visual factors in the region embeddings of a frozen open-vocabulary detector. A sparse autoencoder learns a dictionary from proposals matched to annotated objects, but reconstruction alone cannot distinguish factors specific to known classes from those that also respond to unfamiliar objects. We use the full dictionary, known-class uncer- tainty, and spatial constraints to mine potential unknown objects, then select complementary factors that activate reliably and ex- hibit similar response distributions on matched and mined regions. At inference, we pool the selected activations into a score termed sparse factor objectness and combine it with known-class uncer- tainty to distinguish unfamiliar objects from both background and known instances. SAE-OVOW achieves the highest unknown recall among the evaluated methods in all six discovery tasks on M-OWODB and S-OWODB, and the gains over uncertainty alone persist across four additional frozen detectors on M-OWODB.",
    "published": "2026-12-26T09:21:57Z",
    "updated": "2026-12-26T09:21:57Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.42671"
  },
  {
    "id": "2612.42667",
    "title": "Monocular Driver Warnings on Embedded Hardware",
    "authors": [
      "Deepak Ghimire"
    ],
    "abstract": "A forward-facing camera provides three driver-assistance cues: short range to a lead vehicle, lateral lane drift, and departure of a stopped vehicle ahead. The system combines a vehicle cascade, lane geometry and roadside optical flow. To reduce processing cost, the embedded implementation restricts resizing and scale search and overlaps decoding with analysis. On four daylight road videos (2,958 frames), the Raspberry Pi 3 Model B+ processes 14.0-24.0 frames/s including decoding, a 1.90-2.11x gain over the reference implementation. All four reference proximity warnings overlap optimized warnings on the highway clip. A controlled departure test produces one notification 1.22 s after imposed motion begins. A separate lane check finds a 151-pixel error in an accepted boundary. Code and evaluation logs are available at https://github.com/ghimiredhikura/monocular-driver-warnings.",
    "published": "2026-12-26T09:15:00Z",
    "updated": "2026-12-26T09:15:00Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.42667"
  },
  {
    "id": "2612.42665",
    "title": "FileMem: Remembering Personal Files at the Right Level of Detail",
    "authors": [
      "Hoang-Nhat Nguyen",
      "Nguyen Bao Anh",
      "Chen Change Loy"
    ],
    "abstract": "Personal file assistants must find and interpret evidence across documents, images, audio, and video. Reusable representations can reduce repeated processing, but a representation useful for retrieval may omit details needed to answer a particular question. We call this mismatch \"the level-of-detail gap\" and introduce FileMem, a memory system that stores observations at multiple fidelities. For each required claim, FileMem assesses whether an observation is eligible for the claim type and whether its content supports the claim. When evidence is insufficient, it inspects the relevant source region under a cost budget and retains reusable observations for later questions. On HippoCamp, FileMem outperforms all evaluated research baselines in both file retrieval and answer accuracy on the factual-retention task, achieving 65.6 File F1 and 61.4% accuracy with a Qwen3.8-27B backbone. Compared with the closed-source ChatGPT Desktop (GPT-5.2), it nearly doubles File F1 (65.6 vs. 35.3) with answer accuracy within 1.4 percentage points (61.4% vs. 62.8%). Compared with a memory baseline, full FileMem reduces the unsupported-claim rate from 11.7% to 4.9%, and observation reuse reduces query-time perception wall time by 26.7% on a media-heavy question sequence.",
    "published": "2026-12-26T09:11:21Z",
    "updated": "2026-12-26T09:11:21Z",
    "categories": [
      "cs.CV",
      "cs.CL"
    ],
    "url": "https://arxiv.org/abs/2612.42665"
  },
  {
    "id": "2612.42664",
    "title": "Duet-OPD: Seeing with VLM, Reasoning with LLM",
    "authors": [
      "Wenxuan Zhu",
      "Shuming Liu",
      "Jinjie Mai",
      "Bang An",
      "Wenqing Cui",
      "Osama N Hassan",
      "Bing Li",
      "Fida Mohammad Thoker",
      "Peter Wonka",
      "Yibo Yang",
      "Bernard Ghanem"
    ],
    "abstract": "We present Duet-OPD, an on-policy distillation (OPD) method that trains a vision-language model (VLM) with two kinds of teachers: a VLM teacher, which sees the image, and a text-only large language model (LLM) teacher, which cannot see the image but may have stronger reasoning ability. Like a duet in which each singer takes one part, Duet-OPD splits the student's response into visual and reasoning tokens by how much each token's prediction changes when the image is degraded, and gives each part its own teacher. With both teachers (dual-teacher setting), visual tokens are supervised by the VLM teacher and reasoning tokens by the LLM teacher. With only the LLM teacher (single-teacher setting), visual tokens are anchored to the frozen initial student, and reasoning tokens are supervised by the LLM teacher. We evaluate on three student-teacher pairs (Qwen2.5-VL, Qwen3-VL, InternVL3.5) and multiple benchmarks. In both settings, Duet-OPD outperforms the baselines in terms of visual reasoning and visual perception benchmarks.",
    "published": "2026-12-26T09:10:49Z",
    "updated": "2026-12-26T09:10:49Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.42664"
  },
  {
    "id": "2612.42653",
    "title": "Beyond Scaling: How Architecture, Training Dynamics, and Readout Shape EEG Foundation Models",
    "authors": [
      "Jeet Bandhu Lahiri",
      "Durga Sankari S",
      "Sandeep Singh",
      "Siddharth Panwar"
    ],
    "abstract": "Foundation models for electroencephalography (EEG) are growing quickly, yet it is still unclear which parts of their design make them useful. One model is expected to recognize sleep, detect seizures and decode movement, and these tasks depend on different properties of the signal: the state of the brain, the timing of brief events and location on the scalp. We followed these three kinds of information from the recording to the final decision, changing one design choice at a time across prediction targets, architectures, scale, optimizers, training schedules and readouts. The choices proved to be closely linked. The target decides what an encoder learns, scale helps once training is long enough to use it, and the readout decides how much of what was learned reaches the classifier. These findings led to Chiku, a family of compact encoders. We compared Chiku with three frontier EEG foundation models, AXON, PRATIBHA-2 and the released version of Meta's Universal Brain Model. With about a quarter of their parameters, and with every encoder read out in the same way, Chiku scored higher than all three on abnormality, sleep staging and seizure detection in the larger of two cohorts. From the original recordings alone it led on all five clinical and sleep tasks, while the larger models kept an advantage for movement and evoked responses. Distilled versions preserved most of Chiku's overall performance, and one with about 120 thousand parameters encodes ten seconds of EEG in about 3 ms. The same principles also guided a new encoder with separate paths for state, event and location, which gave the best P300 detection in our comparison. A small model can thus achieve a great deal when every stage of its design protects the information it will need, and the resulting rules offer a practical path to the next generation of EEG foundation models.",
    "published": "2026-12-26T08:48:57Z",
    "updated": "2026-12-26T08:48:57Z",
    "categories": [
      "cs.LG",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.42653"
  },
  {
    "id": "2612.42651",
    "title": "World Models Beyond Native Encoders: Guiding Perception and Task Readouts with Frozen Dynamics",
    "authors": [
      "Kaixiang Shu"
    ],
    "abstract": "Can a frozen world model support different visual encoders and task objectives? We use forecasts from the public DINO-WM PushT predictor to guide both perception and task readouts while keeping the predictor and visual backbones frozen. Each encoder independently fits a ridge map using 1,024 shared image pairs. On 50 previously inspected validation tasks, ViT-B/16 observations and MobileNetV3 goals solve 44 tasks, compared with 45 for native DINOv2. In a separate closed-loop test with MobileNetV3 on both inputs, live images raise success by 26.8 percentage points over repeating the initial image. A five-dimensional readout calibrated on forecasts and simulated pose labels ranks the same candidate rollouts for position or orientation. Across 3,072 closed-loop starts, forecast calibration reduces mean position error from 15.06 to 12.49 pixels relative to calibration on observed frames. The corresponding orientation advantage remains unresolved. We also use one-step forecast residuals to refine perception without block-pose labels while preserving every reference-pair mean. Refining only the goal map improves four-way accuracy by 3.20 percentage points. In the 3,072-start study, refining both inputs increases position error by 0.87 pixels with the original readout. In an independent 2-by-2 study on 1,536 new starts, the same perceptual update raises mean position error by 0.94 pixels with the original readout fixed (descriptive) and lowers it by 1.11 pixels with the recalibrated readout fixed. The interaction is 2.04 pixels (99% CI [0.91, 3.18]). Replacing both components together does not establish a net improvement over the original pair. These results distinguish reference preservation, compatibility with a task readout, and overall control performance.",
    "published": "2026-12-26T08:48:07Z",
    "updated": "2026-12-26T08:48:07Z",
    "categories": [
      "cs.CV",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.42651"
  },
  {
    "id": "2612.42641",
    "title": "AgenticVCE: Explaining Black-Box Image Classifiers through Sequential Visual Counterfactual Explanations",
    "authors": [
      "Chao Wang",
      "Chengan Che",
      "Jiayuan Huang",
      "Sophia Tsoka",
      "Luis C. Garcia-Peraza-Herrera"
    ],
    "abstract": "Visual counterfactual explanations (VCEs) aim to explain image classifier decisions by applying minimal, semantically meaningful interventions to an input image to shift the classifier's prediction to a desired target class. However, current state-of-the-art methods often rely on classifier gradients, requiring access to classifier weights and thus limiting their applicability to proprietary models. Gradient-based optimization also carries the risk of producing adversarial perturbations that alter predictions without yielding semantically meaningful explanations. Furthermore, when multiple visual factors change simultaneously, a final counterfactual alone offers limited evidence for attributing prediction changes to individual factors. We formulate VCE generation as a history-based decision process that tests visual variables through semantic interventions, assessing their effects through classifier prediction scores. These explicit interventions support black-box explanation while mitigating the risk of semantically uninformative adversarial solutions. Interventions that sufficiently increase the target-class score while satisfying a similarity constraint are retained, forming a sequence from the original input to a final counterfactual. Linking individual interventions to classifier responses provides fine-grained local evidence for decision attribution. To automate this process, we build AgenticVCE, a training-free agentic framework comprising a Planner, an Executor, and a Verifier, orchestrated by a code-based Controller. Experiments on ImageNet and BDD100K demonstrate black-box explanation, semantically meaningful interventions, and fine-grained attribution across diverse image classification tasks and target classifiers. In a medical imaging case study, AgenticVCE identifies potential shortcuts in a classifier built on a frontier proprietary multimodal large language model.",
    "published": "2026-12-26T08:37:41Z",
    "updated": "2026-12-26T08:37:41Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.42641"
  },
  {
    "id": "2612.42632",
    "title": "SpeechScript: Text-to-Speech as Program Generation",
    "authors": [
      "Zhisheng Zheng",
      "Yi-Jen Shih",
      "Puyuan Peng",
      "Haohe Liu",
      "Abdelrahman Mohamed",
      "David Harwath"
    ],
    "abstract": "We present SpeechScript, which casts text-to-speech synthesis as program generation. Our approach separates the acoustic properties that a language model must predict from those that a synthesizer can compute. Using only its original vocabulary, a 0.8B-parameter text-only language model writes a human-readable program with interpretable acoustic controls. The model first plans the timing and pitch of the entire utterance, then specifies source levels and formant frequencies for each phone. A differentiable source-filter renderer with about 1M learned parameters derives the harmonic structure of voiced speech from these controls and synthesizes the waveform. Users can directly edit any control, from pause durations to vowel formants, and re-render speech without rerunning the language model. We fit programs to recordings by backpropagating through the renderer and fine-tune the language model on the resulting transcript-program pairs. On the LJSpeech test set, SpeechScript achieves a word error rate of 1.34%, compared with 2.47% for FS-TTS and 5.22% for VoiceCraft. It also matches or exceeds both baselines in speaker similarity and predicted naturalness.",
    "published": "2026-12-26T08:16:07Z",
    "updated": "2026-12-26T08:16:07Z",
    "categories": [
      "eess.AS",
      "cs.AI",
      "cs.CL",
      "cs.SD"
    ],
    "url": "https://arxiv.org/abs/2612.42632"
  },
  {
    "id": "2612.42631",
    "title": "CS-JEPA: Cross-Sweep Latent Predictive Self-Supervision for Label-Efficient and Domain-Robust Blind Sweep Obstetric Ultrasound",
    "authors": [
      "Bishram Acharya",
      "Prasiddha Bhandari",
      "Nishant Luitel",
      "Bishesh Khanal"
    ],
    "abstract": "Blind Sweep Obstetric Ultrasound (BSOU) videos combined with Artificial Intelligence (AI) offer a promising approach to expanding access to obstetric imaging in low-resource settings. As BSOU research and deployment evolve - with new handheld devices, acquisition protocols, clinical tasks, and patient populations - models increasingly encounter distribution shifts that often require collecting and annotating new datasets for adaptation, an expensive and time-consuming process. Label efficiency and domain robustness therefore remain major challenges for scaling BSOU AI systems. Self-supervised learning (SSL) addresses this challenge by learning transferable representations from abundant unlabeled videos. Among SSL approaches, Video Joint-Embedding Predictive Architectures (V-JEPA) have shown promising performance for medical ultrasound. However, existing adaptations treat each video independently, overlooking a valuable self-supervisory signal inherent to BSOU: multiple sweep videos acquired from the same patient image the same fetus from different probe trajectories. To exploit this structure, we propose Cross-Sweep JEPA (CS-JEPA), a domain-specific adaptation of V-JEPA that learns to predict a shared patient-level representation from a single sweep. We hypothesize that this objective encourages representations that preserve consistent fetal anatomy while suppressing sweep-specific variation, improving both label efficiency and robustness to geographic, cohort and acquisition shifts. We pretrain CS-JEPA on 42,290 BSOU videos from 7,705 studies, representing the first large-scale V-JEPA pretraining on BSOU. Across four downstream tasks, CS-JEPA consistently outperforms competitive baselines under multiple annotation budgets and demonstrates superior zero-shot and few-shot transfer across cohorts collected on different continents using different acquisition protocols.",
    "published": "2026-12-26T08:15:09Z",
    "updated": "2026-12-30T17:08:55Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.42631"
  },
  {
    "id": "2612.42624",
    "title": "From Treatment Effect Estimation to Actionable Policies: A Framework for Real-World Observational Data",
    "authors": [
      "Niki Kiriakidou",
      "Ioannis E. Livieris",
      "Theodore Kotsilieris"
    ],
    "abstract": "Treatment effect estimation from observational data presents fundamental challenges for real-world deployment, as the absence of ground-truth counterfactuals precludes standard supervised learning evaluation and translating model predictions into actionable policies requires systematic frameworks beyond model training. In this work, we propose a decision-oriented framework for evaluating candidate treatment-effect models on real-world observational data and determining whether their induced treatment policies satisfy pre-specified criteria for cautious policy translation. The proposed framework is composed of two phases: (i) quantitative evaluation, which enables policy-oriented model selection without ground-truth counterfactuals, and (ii) policy development, which translates the selected model's predictions into actionable recommendations through population-level effect estimation, subgroup identification and quantitative policy impact assessment. A large language model layer enforces rule governance via structured system prompts, constraining interpretation to pre-computed quantities and verdicts, with its fidelity audited automatically. The proposed framework is applied to two real-world use cases, from economic and healthcare policy as well as validated on semi-synthetic data, demonstrating how causal inference can support evidence-based decision making as well as assess the credibility of policy-oriented conclusions.",
    "published": "2026-12-26T08:00:02Z",
    "updated": "2026-12-26T08:00:02Z",
    "categories": [
      "cs.AI",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.42624"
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
    "id": "2612.41174",
    "title": "Acquisition-Physics-Defined Joint-Embedding Multi-View Learning for 3D Computed Tomography",
    "authors": [
      "Fabian Drexel",
      "Maren Frederike Stumpf",
      "Xiufeng Yang",
      "Louca Malerba",
      "Somesh Mehra",
      "Sebastian Ziegelmayer",
      "Daniel Rueckert",
      "Lisa Adams",
      "Keno Bressem"
    ],
    "abstract": "Many clinical questions in 3D computed tomography (CT) concern focal findings in a single organ, so the token representations of an encoder matter as much as scan-level summaries. Standard self-supervised CT encoder objectives focus on training token-level representations by predicting masked content from surrounding context. Because surrounding context cannot reliably predict focal findings, these objectives provide little token-level training signal for them. We introduce CT-JEM, a joint-embedding multi-view (JEM) objective for CT, which aligns unmasked or moderately masked view pairs of a scan at the token level, so a finding provides a training signal wherever both views provide information about it. Because view invariances determine what an encoder learns, CT-JEM defines views by CT acquisition physics. Views preserve physical scale and orientation and differ in appearance only through paired reconstructions of the same scan or simulated acquisition changes. We pretrain a ViT-B on 142,326 public CT volumes and compare it with VoxelFM and TAP-JEPA using frozen-backbone probing. At the token level, CT-JEM leads in the abdomen (organ Dice 0.514 vs. 0.402 and 0.322, voxel-level lesion average precision 0.535 vs. 0.202 and 0.383), while chest results are mixed. At the scan level, CT-JEM achieves the highest macro AUPRC for abdominal findings (0.711 vs. 0.643 and 0.684), the highest external chest transfer (macro AUROC 0.773 vs. 0.752 for both), and the most consistent predictions across real reconstructions. Ablations show that acquisition-physics-defined view differences carry most of the learning signal and that moderate masking works best. Token-level multi-view alignment with acquisition-physics-defined views provides a principled basis for 3D medical image encoders that learn focal findings alongside general anatomy and remain consistent across acquisition changes.",
    "published": "2026-12-24T15:58:57Z",
    "updated": "2026-12-24T15:58:57Z",
    "categories": [
      "eess.IV",
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.41174"
  },
  {
    "id": "2612.41171",
    "title": "$S^2$-POEM: Spiking Sparse Networks with Polarity-Encoded Motion Learning for Event-Based Small Object Detection",
    "authors": [
      "Rongsheng Xie",
      "Shiman He",
      "Shun Zhao",
      "Changan Li",
      "Miao Li",
      "Nuo Chen"
    ],
    "abstract": "Event-based small object detection (EVSOD) is crucial for scenarios involving high-speed motion and complex backgrounds, such as anti-UAV applications. Since small objects lack appearance cues, existing methods formulate detection as spatiotemporal segmentation. However, they treat polarity merely as a binary input, overlooking the motion cues it encodes. To address this limitation, we propose $S^2$-POEM, a novel spiking sparse convolutional framework for EVSOD. At its core is a POlarity-Encoded Motion learning module (POEM), which decouples positive and negative polarities and leverages spiking neural dynamics to model their asynchronous interactions, thereby enhancing motion-consistent target responses. Moreover, we introduce an Adaptive Integer Leaky Integrate-and-Fire (AI-LIF) neuron, which adapts its leakage dynamics based on event features to accommodate heterogeneous motion patterns. By integrating polarity-encoded motion learning with sparse spike-driven computation, our framework significantly improves feature discrimination while preserving event sparsity, temporal acuity, and inference efficiency. Experiments on the EV-UAV dataset demonstrate that $S^2$-POEM consistently outperforms state-of-the-art methods, achieving improvements of 15.03% in IoU and 9.45% in accuracy while delivering superior computational efficiency. These results further validate the effectiveness of spiking neural dynamics as a native and parameter-efficient mechanism for polarity-encoded motion learning.",
    "published": "2026-12-24T15:57:08Z",
    "updated": "2026-12-24T15:57:08Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.41171"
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
  }
];
