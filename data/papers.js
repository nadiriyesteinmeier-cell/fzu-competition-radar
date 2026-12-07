window.PAPER_DATA_UPDATED_AT = "2026-12-07";
window.PAPER_ITEMS = [
  {
    "id": "2612.07985",
    "title": "StereoViT: Stereo Vision Transformer for Robust Robot Manipulation",
    "authors": [
      "Dingxi Zhang",
      "Alexey Gavryushin",
      "Bernt Schiele",
      "Marc Pollefeys",
      "Haofei Xu"
    ],
    "abstract": "Stereo cameras give robots metric geometry from passive, cheap sensors, and stereo input has been shown to improve manipulation policies over monocular RGB. Yet unlike monocular vision, stereo lacks a widely adopted feature backbone for robot learning: leading stereo models rely on cost volumes, feature warping, and iterative refinement, so their geometry emerges over many refinement steps, leaving intermediate features less suited for direct reuse. Inspired by recent evidence that these inductive biases are not strictly necessary for accuracy, we present StereoViT, a streamlined stereo vision transformer that provides both accurate disparity and transferable stereo features for robotic manipulation. StereoViT first uses a depth-pretrained ViT to encode each view, and then a transformer decoder to relate the stereo pair with attention, predicting disparity in a single feed-forward pass. With one checkpoint, StereoViT ranks first on KITTI 2012 and 2015 (all metrics), ETH3D (BP-0.5), Middlebury (BP-4), and Spring (all metrics) and is 1.5-4.8% faster than most competing methods. Its depth yields the highest grasp success among stereo methods, while its frozen stereo features match the strongest diffusion policy baselines in clean scenes and achieve much higher success rates under domain randomization on the RoboTwin 2.0 benchmark. Real-world experiments further confirm these gains in unseen scenes. Project Page: https://kristen-z.github.io/projects/stereovit",
    "published": "2026-12-04T18:59:58Z",
    "updated": "2026-12-04T18:59:58Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.07985"
  },
  {
    "id": "2612.07984",
    "title": "Predicting Final Model Behavior with Function Coordinates is Feasible",
    "authors": [
      "George Stoica",
      "Yashas Samaga",
      "Ali Farhadi",
      "Ranjay Krishna",
      "Judy Hoffman"
    ],
    "abstract": "Forecasting a model's final performance from partial training trajectories can reduce the cost of large-scale pretraining. Existing approaches typically predict aggregate metrics such as accuracy or loss, but these metrics provide an incomplete picture of how a model will behave on individual examples. We introduce the problem of function-space endpoint forecasting: estimating a model's final predictive behavior from its partial training trajectory. We represent models through function coordinates, the predicted class distributions over a fixed evaluation set, and use a simple non-parametric estimator from analog forecasting that transfers changes in function space from similar completed runs to forecast the endpoint of an unseen run. We study 1,061 CLIP vision-encoder pretraining runs comprising over 15,500 checkpoints across 13 Vision Transformer configurations and three pretraining datasets. We find that observing as little as 20% of a new run enables strong estimates of its final predictions, both for runs sharing an architecture with previously completed models and for larger architectures forecast from smaller ones. In the matched-architecture setting, the estimator achieves approximately 0.5-0.7 nats of KL divergence from the final distributions, compared with 1.8-2.1 nats for the latest observed checkpoint. These estimates also predict aggregate and per-class accuracy competitively with direct learning-curve extrapolation, while supporting finer-grained predictions of individual class decisions and confusion matrices. Our results establish that a model's final predictive behavior can be forecast early in training, extending performance forecasting from aggregate metrics to individual examples. https://github.com/gstoica27/PredictingModelBehavior.",
    "published": "2026-12-04T18:59:56Z",
    "updated": "2026-12-04T18:59:56Z",
    "categories": [
      "cs.LG",
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.07984"
  },
  {
    "id": "2612.07983",
    "title": "ReGIC: Reciprocal Geometry Guidance with Image-Layer Coupling for Physically Stable Single-Image Amodal Scene Reconstruction",
    "authors": [
      "Jaehyeok Kim",
      "Dan Xu"
    ],
    "abstract": "Single-image amodal scene reconstruction requires complete object shapes that remain faithful to the observation and compatible with their surroundings. Independently generated shapes can exhibit geometric incompatibilities that pose and scale alignment alone cannot resolve, while monocular estimates can misrepresent the relative structure of partially occluded objects. We introduce ReGIC, a training-free framework that combines complementary priors from pretrained 3D object generation and monocular geometry estimation models. Reciprocal Geometry Guidance (RGG) uses object-relative depth to optimize the image features of a frozen scene refiner, and the refined geometry guides object regeneration in its scene context. Token Routing for Image-Layer Coupling (TRIC) reduces geometric disagreement across same-view images with different occlusion configurations. It routes corresponding tokens within a frozen encoder according to surface persistence, followed by one scalar alignment per image. Homography-based Rectification with adaptive framing aligns scene crops with the pixel-aligned generator's object-centered camera and accommodates observed geometry within its generation volume. On 80 3D-FRONT scenes, ReGIC improves geometric accuracy and achieves 97.31% source-view IoU and 84.48% stability. Across three AI-generated scenes and two captured SPIn-NeRF scenes, ReGIC also achieves the highest mean source-view IoU and physical stability among the seven methods evaluated on each set.",
    "published": "2026-12-04T18:59:52Z",
    "updated": "2026-12-04T18:59:52Z",
    "categories": [
      "cs.CV",
      "cs.GR"
    ],
    "url": "https://arxiv.org/abs/2612.07983"
  },
  {
    "id": "2612.07981",
    "title": "PIVOT: A Unified Agentic Framework for Streaming Long-Video Understanding",
    "authors": [
      "Qiushi Lyu",
      "Qianlan Yang",
      "Ziqi Pang",
      "Dongxu Li",
      "Wentao Wu",
      "Aleksei Timofeev",
      "Zhe Gan",
      "Yu-Xiong Wang",
      "Liang-Yan Gui"
    ],
    "abstract": "Streaming long-video understanding is a realistic setting for always-on video assistants, where visual input arrives continuously and users may ask questions at arbitrary times. We study streaming long-video question understanding (QA) under a unified temporal formulation in which multiple questions are revealed over time and may concern the past, present, or future relative to their query times. The model receives no task-type labels and must operate under strict sequential access and bounded shared memory, deciding whether each active question is already answerable or should remain open for future evidence. To evaluate this formulation, we propose Ref2Stream (Reference-to-Stream), a general benchmark-conversion protocol that turns temporally grounded offline video QA benchmarks into streaming QA benchmarks. Instantiated on LVBench, Ref2Stream yields LVBench-Ref2Stream, which mixes past, present, and future questions under strict sequential access and evaluates both answer accuracy and answer latency. Existing streaming video methods typically improve efficiency or response timing through predefined compression, retrieval, or response policies, while offline video agents perform adaptive evidence gathering but assume access to the full video and target question. We introduce PIVOT (Planning over Incremental Video Observations for Timely Answering), a unified agentic framework that incrementally updates bounded memory from the observed stream and uses a planner-controlled action loop to retrieve relevant memory, analyze current evidence, reflect on candidate answers, and decide whether to answer or defer. Our work suggests that agentic reasoning is a promising direction for building streaming long-video systems that can adaptively gather evidence and answer only when sufficient information has been observed. We release our code and benchmark at: https://github.com/AlfredLyu/PIVOT.",
    "published": "2026-12-04T18:59:46Z",
    "updated": "2026-12-04T18:59:46Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.07981"
  },
  {
    "id": "2612.07980",
    "title": "AOPSI: Assisted On-Policy Self-Improvement for World Action Models",
    "authors": [
      "Jaden Park",
      "Yiqun Mei",
      "Yong Jae Lee",
      "Shraman Pramanick"
    ],
    "abstract": "Robot learning relies heavily on expert demonstrations, which are costly to collect and often limited in diversity. Consequently, World Action Models (WAMs) trained on these demonstrations suffer from action-exposure bias: during closed-loop execution, deviations of predicted actions from expert actions shift the visited state distribution away from the training data, degrading subsequent predictions and compounding into task failure. To expose the policy to frequent state shifts and diverse failure modes during training, we construct a composite-task dataset in the RoboCasa simulation framework with denser object layouts and richer contact dynamics; however, these composite tasks lack expert trajectories. To enable training on this unannotated dataset, we propose Assisted On-Policy Self-Improvement (AOPSI), an iterative pipeline that collects successful rollouts without querying a human expert or a teacher model. In each round, we roll out the latest policy on the composite training tasks. For failed attempts, we use a predicate-language scene graph (SG) which encodes spatial relations and object states to diagnose the semantic failure and trigger an assistive action, after which the policy reattempts the task. Successful rollouts are appended to the training pool, increasing the diversity and exposing the model to states and physical interactions induced by its own execution. Under the same training budget as continued training on RoboCasa data, AOPSI improves success by 3.2 points on RoboCasa and 15.6 points on the first composite task, more than doubles full-composition success, and raises future-prediction PSNR by up to 3.56\\,dB. We will release all code, data, and model checkpoints.",
    "published": "2026-12-04T18:59:39Z",
    "updated": "2026-12-04T18:59:39Z",
    "categories": [
      "cs.RO",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.07980"
  },
  {
    "id": "2612.07976",
    "title": "Re-Aim: Correcting Trajectory Drift in Frozen Video World Models",
    "authors": [
      "Alican Karaomer",
      "Yordanka Velikova",
      "Liming Kuang",
      "Luca Collorone",
      "Sarah Parisot",
      "Mert Kiray",
      "Weihang Li",
      "HyunJun Jung",
      "Benjamin Busam"
    ],
    "abstract": "Camera-controlled video world models enable long-horizon scene exploration, yet their realized camera trajectories can drift substantially from the commanded ones. Standard trajectory alignment can obscure this drift, masking 75 to 95 percent of the position error across six released models. We introduce Re-Aim, a training-free, plug-and-play closed-loop controller that corrects camera drift in frozen world models. After each generated chunk, Re-Aim estimates the realized camera pose from generated frames and re-aims subsequent commands towards the planned trajectory. An online motion-response gain further compensates for generators that move farther than commanded. Evaluated with an independent pose estimator and recorded reference views, Re-Aim reduces position error across all eight tested models, by factors of 3 to 18 on five of them, while generally improving viewpoint agreement. These results establish closed-loop camera feedback as an effective and broadly applicable approach to improving controllability in video world models.",
    "published": "2026-12-04T18:59:07Z",
    "updated": "2026-12-04T18:59:07Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.07976"
  },
  {
    "id": "2612.07968",
    "title": "To Keep or to Drop? Quality-Conditional Set Intervention for Multimodal Generation",
    "authors": [
      "Feng Yuan",
      "Dingdu Hu",
      "Xi Xuan",
      "Menglei Hua",
      "Lanfeng Wang",
      "Haoyue Li",
      "Guoping Luo",
      "Yuehua Ye",
      "Xin Gao"
    ],
    "abstract": "An available source can degrade a multimodal generator rather than help it, yet prior work mostly treats reliability via soft weighting or input scoring rather than a counterfactual question: does physically deleting that source improve the synthesized target? We introduce Quality-Conditional Set Intervention (QCSI), defining source reliability as the signed fidelity gain of physical deletion and regeneration paired with an absolute feasibility certificate, tested via four falsifiable contracts. Combining unary statistics with target-space relational disagreement, QCSI scores every nonempty subset, regenerates from the certified beneficial subset minimizing the upper loss bound under simultaneous Bonferroni feasibility bounds, falls back to certified keep-all when no drop is beneficial, or abstains when no subset qualifies. On BraTS MRI (480 patients), label-informed deletion confirms $+0.0350$ SSIM headroom, while relational and unary evidence complement each other across spatial versus intensity corruptions. On CodeBrain (420 patients), bias-field deletion lowers SSIM whereas noise deletion raises SSIM while harming high-frequency and lesion-boundary fidelity, decoupling utility from corruption labels. On 90 locked patients, QCSI cuts action regret by 73\\% over keep-all and 51\\% over matched soft attenuation, and abstains under negative transfer on cloudy SEN12MS-CR SAR--optical data. Code: https://github.com/exsinger-hub/QCSI",
    "published": "2026-12-04T18:56:09Z",
    "updated": "2026-12-04T18:56:09Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.07968"
  },
  {
    "id": "2612.07966",
    "title": "A Simple World Action Model",
    "authors": [
      "Haodong Li",
      "Shaoteng Liu",
      "Wei Huang",
      "Tianyu Wang",
      "Chongjian Ge",
      "Shuai Yang",
      "Chenzhi Liu",
      "Zanyi Wang",
      "Xi Chen",
      "Xiaojuan Qi",
      "Yukang Chen",
      "Zhe Lin",
      "Manmohan Chandraker"
    ],
    "abstract": "World action models (WAMs) use visual world modeling to guide action prediction from current observations. In the setting of next-action-chunk prediction on tasks seen during training, existing WAMs often use downstream visual fine-tuning, future imagination, and iterative action denoising to turn pretrained vision models into robot policies. But are these mechanisms necessary? We show that good pretrained visual features suffice. We introduce FAR (feature-to-action regression), a simple and fast WAM recipe that regresses actions directly from frozen visual features using only an $L_1$ loss. It generates action chunks in one forward pass without future imagination and keeps the vision backbones fixed during training. We implement FAR with seven pretrained visual encoders and evaluate it on LIBERO, RoboTwin 2.0, and real-world conveyor grasping tasks. Our best configurations achieve 98.50% success on LIBERO and 93.00% on RoboTwin 2.0, comparable to leading WAMs. On real-world conveyor grasping tasks, FAR achieves 60% success at 6.0 cm/s, compared with 0% for FastWAM and $π_{0.5}$. Thanks to FAR's algorithmic simplicity and hardware acceleration, our fastest configurations achieve median H100 latencies of 5.70 ms on LIBERO and 5.72 ms on RoboTwin 2.0 (I/O excluded). To our knowledge, in this setting, FAR is one of the simplest and fastest (when hardware accelerated) WAM recipes to date, with highly competitive performance. Project page: https://haodong2000.github.io/FAR/",
    "published": "2026-12-04T18:55:57Z",
    "updated": "2026-12-04T18:55:57Z",
    "categories": [
      "cs.RO",
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.07966"
  },
  {
    "id": "2612.07945",
    "title": "CutTex: Sharp Heat Kernel Textures via Learnable Cuts and Heights",
    "authors": [
      "Heyuan Li",
      "Xiaoning Huang",
      "Shujian Yu",
      "Fan Yang",
      "Xiao Cao",
      "Haolin Liu",
      "Chunchao Guo",
      "Yuda Qiu",
      "Xiaoguang Han"
    ],
    "abstract": "Heat Kernel Textures (HKTex) represents mesh appearance directly on the surface using learnable anisotropic heat kernels, avoiding UV seams and parameterization distortion. However, their approximately elliptical footprints and gradually decaying responses leak color across sharp boundaries, resulting in blur and artifacts. HKTex uses signed color residuals to compensate for this leakage, but doing so can trigger chains of compensatory updates among overlapping kernels, propagating errors into surrounding regions; clamping out-of-range RGB values further blocks gradients. We introduce CutTex, which learns a cut line for each kernel to cut away unwanted color influence and capture sharp transitions in text, barcodes, and high-contrast graphics. Instead of signed color residuals, CutTex blends directly learned RGB colors in [0,1]. To retain flexible control over this blend, we introduce learnable virtual heights: higher kernels suppress lower kernels' color contributions, providing layer-like control without changing geometry. We adapt HKTex's optimization to the augmented kernels and store cut parameters only for kernels that use them, limiting storage overhead. Experiments demonstrate improved reconstruction quality on both objects with sharp texture boundaries and general textured objects. Our code is publicly available at https://github.com/lhyfst/CutTex.",
    "published": "2026-12-04T18:41:29Z",
    "updated": "2026-12-04T18:41:29Z",
    "categories": [
      "cs.CV",
      "cs.GR"
    ],
    "url": "https://arxiv.org/abs/2612.07945"
  },
  {
    "id": "2612.07943",
    "title": "PANAME: An Open-Source Library for Evaluating the Privacy of AI Models",
    "authors": [
      "Raphaël Couronné",
      "Nicolas Berkouk",
      "Benoît Marion",
      "Javier Rojas Balderrama",
      "Aurélien Bellet",
      "Antoine Boutet",
      "Patrick Bordes",
      "Tudor Cebere",
      "Nicolas Charbonnier",
      "Mathieu Dagréou",
      "Thomas Darricau",
      "Gohar Dashyan",
      "Romain Darous",
      "Gaspard Defréville",
      "Cédric Eichler",
      "Micha Gorelick",
      "Corentin Larroche",
      "Lucas Magnana",
      "Hugo Mania",
      "Mohamed Maouche",
      "Hanene Brachemi Meftah",
      "César Pichon",
      "Tom Seimandi",
      "Lucas Serrano"
    ],
    "abstract": "We introduce PANAME (Privacy AuditiNg of AI ModEls), an open-source Python library to evaluate the privacy of AI models. PANAME provides a unified and modular framework based on model wrappers, supporting models accessed locally or remotely through APIs, across different frameworks and tasks. Currently, it implements extraction methods such as membership inference and data reconstruction, covering a wide range of threat models and adversarial capabilities. The library also provides a standardized audit workflow: model integration, dataset specification, attack execution, risk measurement, and report generation. By promoting reusable implementations and reproducible evaluations, PANAME aims to support both research on privacy attacks and the practical assessment of AI models by organizations, including in the context of compliance with data protection regulations. We also seek to foster an active community of contributors to expand the library with new extraction methods and ensure that it remains up to date.",
    "published": "2026-12-04T18:41:24Z",
    "updated": "2026-12-04T18:41:24Z",
    "categories": [
      "cs.CR",
      "cs.AI",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.07943"
  },
  {
    "id": "2612.07941",
    "title": "Denoising Predictive Coding: End-to-End Generative World Models",
    "authors": [
      "Dongwon Kim",
      "Yeho Gwon",
      "Gawon Seo",
      "Ying Wang",
      "Gaoyue Zhou",
      "Jeany Son",
      "Suha Kwak"
    ],
    "abstract": "World models predict how an environment evolves from past observations and actions, a basis for policy learning and planning. Real-world observations are partial and bury high-level structure in perceptual detail, calling for a stochastic world model whose representation is learned end to end with the dynamics. However, existing stochastic world models predict in pixels or in reconstruction-oriented VAE features fixed before the dynamics are learned. To address this, we propose Denoising Predictive Coding (DPC), which turns a video generative model into a Joint-Embedding Predictive Architecture (JEPA): its high-level representation is learned end to end by predictive coding with the denoising loss itself, the error in denoising future latents from past ones. On real-world driving and navigation, DPC improves over a frozen representation and deterministic prediction. DPC-WAM, our World-Action Model trained from scratch on 4,500 hours of robot data, is comparable to recent vision-language-action and world-action models with far fewer parameters.",
    "published": "2026-12-04T18:41:07Z",
    "updated": "2026-12-04T18:41:07Z",
    "categories": [
      "cs.CV",
      "cs.AI",
      "cs.RO"
    ],
    "url": "https://arxiv.org/abs/2612.07941"
  },
  {
    "id": "2612.07938",
    "title": "\"This AI Can Make Mistakes\": How Disclaimer Wording Affects Reliance on a Biased AI",
    "authors": [
      "Katherine Zellner",
      "Oded Nov"
    ],
    "abstract": "AI systems warn users that they can make mistakes, yet little evidence establishes how the information conveyed by these disclaimers affects reliance on AI advice. In this paper, we ask whether a disclaimer's wording and its first- vs. third-person presentation affect users' agreement with incorrect AI recommendations, and whether disclaimers reduce the shift in users' independent judgment that follows biased AI assistance. We conducted an online experiment (N = 266) in which participants judged equipment-maintenance cases alone, then with a systematically biased AI that displayed a disclaimer, and then alone again, all without corrective feedback. Four disclaimer conditions crossed error rate wording (a numeric error rate of 25% vs. the generic \"can make mistakes\") with presentation (first- vs. third-person), and a fifth condition showed no disclaimer. Participants agreed with 41% of incorrect recommendations in the numeric error-rate conditions, 51% in the generic conditions, and 62% without a disclaimer. Participants shown the numeric error rate also rejected more correct recommendations, and decision accuracy did not differ across conditions. After assistance ended, participants in every condition flagged more machines than they had before assistance, including machines that should have remained in service. No disclaimer condition significantly reduced this post-assistance shift in unaided judgment relative to the no-disclaimer condition. Within the disclaimer conditions, first-person presentation was associated with a larger post-assistance shift toward the AI's bias than third-person presentation. These findings suggest that evaluations of disclaimers should measure decision accuracy and subsequent unaided judgment in addition to agreement with incorrect advice.",
    "published": "2026-12-04T18:38:51Z",
    "updated": "2026-12-04T18:38:51Z",
    "categories": [
      "cs.HC"
    ],
    "url": "https://arxiv.org/abs/2612.07938"
  },
  {
    "id": "2612.06768",
    "title": "ReLPO: Resolution-Lifted Policy Optimization for RL Post-Training of Autoregressive--Diffusion Language Models",
    "authors": [
      "Junde Wu",
      "Jiayuan Zhu",
      "Minhao Hu",
      "Weixiang Shen",
      "Fenglin Liu",
      "Jiazhen Pan",
      "Qirong Ho",
      "Min Xu"
    ],
    "abstract": "Autoregressive (AR)--diffusion hybrid language models combine revisable latent refinement with irreversible token realization, creating a distinct challenge for reinforcement learning (RL) post-training in assigning outcome credit across both forms of decision making. We observe that hybrid generation naturally induces a \\emph{native relaxation hierarchy}. Each partially resolved state defines a completion fiber containing all terminal sequences consistent with its committed tokens, while its unresolved latent state determines a continuation distribution over this fiber. Latent refinement reshapes this distribution while preserving possible completions, whereas autoregressive realization progressively contracts the fiber toward a single discrete output. Building on this structure, we introduce \\textsc{ReLPO} (\\textbf{Resolution-Lifted Policy Optimization}), which propagates terminal outcome information through the hierarchy using a \\emph{Resolution-Lifted Outcome Value} (RLOV). RLOV defines a soft potential over partially resolved states and is learned from completed rollouts and terminal verifier rewards through a consistency relation spanning both refinement and resolution transitions. The resulting shared potential guides continuous latent refinement and autoregressive realization through a coupled policy improvement operator, allowing terminal outcomes to coordinate refinement, deferral, and token commitment throughout generation. Across eight mathematical reasoning and code-generation benchmarks, \\textsc{ReLPO} improves the shared Evo backbone. Using separate potentials for the two branches reaches 57.7 under matched capacity, demonstrating the benefit of coupling refinement and realization through a shared potential. Under a unified protocol across six diffusion and AR--diffusion backbones, \\textsc{ReLPO} improves every model.",
    "published": "2026-12-04T03:11:10Z",
    "updated": "2026-12-04T03:11:10Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.06768"
  },
  {
    "id": "2612.06766",
    "title": "SAKI: Semantic-Aware Mask Distillation for Open-Vocabulary Dense Perception",
    "authors": [
      "Ruosen Liao",
      "Shuo Jin",
      "Siyue Yu",
      "Bingfeng Zhang",
      "Jimin Xiao"
    ],
    "abstract": "Open-vocabulary dense perception tasks, including semantic segmentation and object detection, have been advanced by the success of vision-language models like CLIP. A prominent strategy to enhance fine-grained visual representations in this context is to apply self-distillation to the CLIP image encoder. However, existing self-distillation approaches often rely on randomly cropped regions to fine-tune the backbone model, which disrupts the object-centric semantic structure. This limitation weakens the model's ability to preserve consistent object semantics and thereby constrains its performance on dense perception tasks. In this paper, we address this limitation by introducing Semantic-Aware masK dIstillation (SAKI), an unsupervised framework to fine-tune the CLIP image encoder with explicit object-level semantic optimization. Our approach leverages a vision foundation model (VFM) to generate semantic-aware region masks, which optimizes the dense features for object consistency through intra-region distillation from both CLIP and VFM representations. Moreover, a region-wise relational distillation is introduced to enforce semantic coherence within regions and clear separation across them, yielding dense visual representations with well-structured object-level semantics. Extensive experiments demonstrate that SAKI achieves new state-of-the-art performance across multiple open-vocabulary dense perception tasks.",
    "published": "2026-12-04T03:10:41Z",
    "updated": "2026-12-04T03:10:41Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.06766"
  },
  {
    "id": "2612.06764",
    "title": "GroundedPPT: From Slide Images to Editable PowerPoint via Relation-Aware Reconstruction and Render-Guided Local Refinement",
    "authors": [
      "Kun Zhou",
      "Xinran Jin",
      "Wenmian Yang",
      "Zhensheng Wang",
      "Weijia Jia"
    ],
    "abstract": "Recovering an editable PowerPoint slide from a raster image is not merely a problem of pixel-level reproduction. A page-sized image can closely match the reference but provides no editable structure, whereas reconstructing every visual region as an independent primitive can disrupt the original layout and object relationships. The central challenge is therefore to determine an appropriate representation for each region and refine the reconstruction without damaging content that is already accurate. To address this challenge, we introduce GroundedPPT, a two-stage framework for relation-aware reconstruction and render-guided local refinement. GroundedPPT first recovers text, native shapes, connectors, and necessary local images, and organizes them using a containment hierarchy, connector attachments, and layer-order constraints to construct an initial PPTX. It then renders the slide in Microsoft PowerPoint, uses object-hidden renderings as influence evidence to restrict repairs to candidate slide objects, and applies localized repairs subject to target-region improvement and non-target preservation. We further introduce GroundedPPT-Bench, a benchmark of 300 slides from 154 presentations that evaluates rendered fidelity, native-content recovery, and unnecessary image substitution within a unified protocol. On GroundedPPT-Bench, GroundedPPT outperforms the evaluated reconstruction systems in both rendered fidelity and native-content recovery, attaining an LPIPS of 0.1452 while limiting excess image coverage to 2.59%. These results indicate that visually faithful reconstruction can be combined with partial recovery of supported native PowerPoint primitives without relying on page-level image substitution.",
    "published": "2026-12-04T03:10:00Z",
    "updated": "2026-12-04T03:10:00Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.06764"
  },
  {
    "id": "2612.06762",
    "title": "Catch Unauthorized Identity Synthesis Anywhere: Non-Intrusive Watermarking for Traceability of Reference Identity in AI-Generated Portraits",
    "authors": [
      "Xincheng Wang",
      "Jun Jia",
      "Hanchi Sun",
      "Wei Sun",
      "Dandan Zhu",
      "Yucheng Zhu",
      "Zhijun Fang",
      "Guangtao Zhai"
    ],
    "abstract": "The development of customized image generation enhances the controllability and applicability of AIGC, but it also increases security risks, particularly unauthorized identity synthesis threatening portrait rights. To protect portrait rights, embedding-based data-side watermarking for AI-generated images enables reference traceability but inevitably degrades image quality and offers limited reliability. To achieve strong traceability without compromising image quality, this paper proposes a novel two-stage non-intrusive watermarking framework for tracing reference identities used in AI-generated portraits. In the watermark encryption stage, a identity fingerprint extracted from the copyrighted portrait serves as a secret key to encrypt a predefined watermark. In the copyright authentication stage, the same-structure fingerprint derived from the AI-generated portrait is used to decrypt the watermark via error-tolerant identity verification. Critically, unlike existing embedding-based watermarking approaches, the proposed method avoids embedding any information into the original images, thereby achieving lossless visual quality. Experimental results demonstrate that this non-intrusive method can effectively resist diverse configurations of customized generation and exhibits inherent immunity against image purification. In conclusion, this paper resolves the fidelity-detectability trade-off that has long plagued embedding-based approaches, thereby opening a new avenue for reference image traceability in AI-generated content.",
    "published": "2026-12-04T03:08:10Z",
    "updated": "2026-12-04T03:08:10Z",
    "categories": [
      "cs.CR",
      "cs.AI",
      "cs.MM"
    ],
    "url": "https://arxiv.org/abs/2612.06762"
  },
  {
    "id": "2612.06761",
    "title": "Keeping the Image in Focus: Mitigating Visual Forgetting in LVLMs with Floating Visual Position Embeddings",
    "authors": [
      "Zixian Guo",
      "Yuqian Chen",
      "Chun-Mei Feng",
      "Zhilong Ji",
      "Jinfeng Bai",
      "Lei Zhang",
      "Wangmeng Zuo"
    ],
    "abstract": "Chain-of-Thought reasoning has become a ubiquitous strategy for improving the performance of Large Language Models (LLMs) on complex tasks. However, its influence on Vision-Language Models (VLMs) is inconsistent across tasks, as long linguistic reasoning can deviate from the input visual information, potentially leading to hallucinations. We examine how the positions assigned to visual tokens affect grounding during generation. Since visual tokens are typically placed at the sequence prefix, autoregressive decoding gradually distances them from the generation step, which can weaken visual grounding and increase reliance on language priors. To this end, we introduce Floating Visual Position Embeddings (FVPE), which dynamically realigns the positions of visual tokens at each decoding step, keeping their distance from the current query fixed. Crucially, FVPE is a simple yet effective inference-time strategy that requires no training and can be used as a plug-and-play enhancement. Extensive experiments demonstrate that FVPE achieves a marked reduction in visual hallucinations and notable improvements on visual-language reasoning benchmarks that require long, visually faithful textual outputs. We made our method compatible with common inference frameworks, such as transformers and VLLM.",
    "published": "2026-12-04T03:08:07Z",
    "updated": "2026-12-04T03:08:07Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.06761"
  },
  {
    "id": "2612.06759",
    "title": "Mitigating the Fairness Steering Tax by Complementing Prompting with Adaptive Activation Steering",
    "authors": [
      "Yifan Liu",
      "Yaokun Liu",
      "Ching-Yu Lin",
      "Daniel Yue Zhang",
      "Ruichen Yao",
      "Zelin Li",
      "Gyuseok Lee",
      "Mano Paul",
      "Rahul Gupta",
      "Dong Wang"
    ],
    "abstract": "Prompt-based and representation-based steering offer effective means of controlling large language model (LLM) behavior at inference time, yet their complementary use remains relatively underexplored. We investigate this integration in the context of fairness intervention, where prompting can introduce a fairness steering tax: intervention-induced over-correction that degrades model utility at inference time. To this end, we propose PRISM (Probe-adaptive Residual Intervention via Subspace Mappings), a lightweight inference-time framework for steering tax mitigation. PRISM detects fairness prompt-induced risk using a structured linear detector trained through orthogonal subspace factorization and sparse component aggregation, and selectively corrects risky representations through a learned low-rank residual mapping, which preserves beneficial fairness effects while correcting harmful deviations of fairness prompts. Across three backbone LLMs, PRISM improves demographic factuality by up to 13.6 points and BBQ accuracy by up to 9.3 points over the prompting baseline. Our code is available at https://github.com/yliuaa/PRISM-Steering.",
    "published": "2026-12-04T03:07:41Z",
    "updated": "2026-12-04T03:07:41Z",
    "categories": [
      "cs.AI",
      "cs.CL"
    ],
    "url": "https://arxiv.org/abs/2612.06759"
  },
  {
    "id": "2612.06758",
    "title": "The Hidden Gamma in SSIM: Contrasts and Contrast Thresholds behind a Pixel-Value Metric",
    "authors": [
      "Yuriy Reznik"
    ],
    "abstract": "SSIM is computed on the pixel values, as the product of a mean factor and a variance factor. This~paper shows what the two factors compute in terms of the luminance of a display. The~mean factor compares the logarithms of the mean luminances of the reference and distorted patches. The variance factor compares their luminance contrasts against a contrast threshold. The threshold is the constant $K_2$ of SSIM, multiplied by the gamma of the display and divided by the mean pixel value relative to white. The gamma is the slope of its transfer characteristic on logarithmic axes. The same constant therefore sets different thresholds on different displays. We propose formulas for the constants that set the same contrast thresholds on every display: those that the constants of the SSIM paper set on an SDR display with white at $100$ cd/m$^2$. The formulas cover SDR displays of any peak luminance and black level, the SMPTE ST 2084 quantizer (PQ) and hybrid log-gamma (HLG). For HDR content, these formulas make SSIM significantly more accurate. On a public set of subjectively rated HDR images, they raise its rank correlation with the subjective scores from $0.660$ to $0.745$ on PQ values and from $0.654$ to $0.720$ on HLG values.",
    "published": "2026-12-04T03:06:35Z",
    "updated": "2026-12-04T03:06:35Z",
    "categories": [
      "eess.IV",
      "cs.CV",
      "cs.HC"
    ],
    "url": "https://arxiv.org/abs/2612.06758"
  },
  {
    "id": "2612.06757",
    "title": "Learning at and Beyond the Competence Boundary for On-Policy Post-Training",
    "authors": [
      "Yilei Zhao",
      "Wentao Zhang",
      "Xuan Wang",
      "Lei Xiao",
      "Wei Yang Bryan Lim"
    ],
    "abstract": "On-policy post-training adapts learning to a model's current behavior, while adaptive curriculum learning adjusts task selection to its evolving competence. Yet adapting responses and selecting from existing tasks still leaves a critical gap: persistent failures reveal capability deficits but do not by themselves create the new practice needed to overcome them. To address this gap, we propose CASE, a Competence-Aware Selection with Error-targeted generation framework for adaptive on-policy post-training. CASE adapts both the response and task distributions: at each round, it retains tasks near the student's current competence boundary and uses a teacher agent to diagnose recurring failures and generate verified intermediate problems targeting the underlying weaknesses. The student then learns from freshly sampled responses on the selected and generated tasks using group relative policy optimization with executable rewards. We evaluate CASE with Qwen-3.5-9B across code, math, and finance, including analyses of task selection, error-targeted generation, and teacher choice. The results show complementary gains from selection and generation, with an average pass@1 improvement of 7.69 percentage points over the base model on out-of-domain benchmarks.",
    "published": "2026-12-04T03:05:53Z",
    "updated": "2026-12-04T03:05:53Z",
    "categories": [
      "cs.LG",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.06757"
  },
  {
    "id": "2612.06756",
    "title": "CoEvo-RSI: A Recursive Self-Improvement Framework for Long-Horizon Model--Harness Co-Evolution",
    "authors": [
      "Junde Wu",
      "Jiayuan Zhu",
      "Minhao Hu",
      "Weixiang Shen",
      "Fenglin Liu",
      "Jiazhen Pan",
      "Qirong Ho",
      "Min Xu"
    ],
    "abstract": "LLM-based agents now often couple a foundation model with an execution harness that determines what the model observes and how its actions are carried out. Recent work has begun enabling agents to self-improve their own harnesses. However, evolving the harness alone can create a growing mismatch between the model and its execution interface. Recursive co-evolution addresses this asymmetry by updating both components iteratively, yet existing approaches struggle over long horizons in that feeding every trajectory to both updates introduces excessive noise and can cause collapse, while hand-crafted attribution rules become misaligned as the system evolves and cause performance to saturate. We introduce CoEvo-RSI, a Recursive Self-Improvement framework proposed for long-horizon model--harness co-evolution. CoEvo-RSI scores each task for a receiving component based on the measured effect of the counterpart's latest update and a failure attribution weighted by the outcomes of prior interventions. Across 40 rounds on four benchmarks, CoEvo-RSI continues to improve as several published allocation strategies plateau or decline, and consistently outperforms existing co-evolution and RSI methods, achieving state-of-the-art performance in recursive model--harness co-evolution.",
    "published": "2026-12-04T03:05:10Z",
    "updated": "2026-12-04T03:05:10Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.06756"
  },
  {
    "id": "2612.06755",
    "title": "AT-Match: Trust-Anchored Sensor Assignment Against Coordinated Manipulation in Multi-User IoT Wearables",
    "authors": [
      "Halil Dursunoglu"
    ],
    "abstract": "Internet-of-Things (IoT) wearable human activity recognition (HAR) can suffer from identity swaps and coordinated manipulation of sensor streams even when individual inertial waveforms remain plausible. We study the narrower, testable question of whether authenticated torso-worn sensors can anchor the integrity of wrist streams from multiple users. We introduce AT-Match, a lightweight approach combining clean-trained cross-body reconstruction, a user-to-sensor assignment cost graph, validation-calibrated anomaly scoring, and selective wrist reconstruction. We characterize an observability boundary: coherently replacing all available sensors without an independent trusted reference cannot, in general, be distinguished from legitimate observations. Experiments use an archived synthetic multi-user inertial dataset comprising 200 sessions, two to four users per session, and three body locations. With 30 held-out sessions, AT-Match detects digitally simulated two-user wrist shifts, replay, identity swap, and 50% cross-user blending at 97.8%, 100%, 100%, and 84.4% recall, respectively, at 4.4% clean false-positive rate. A recovered TransformerHAR baseline falls from 81.7% clean accuracy to 55.8% under coordinated shifts; conditional repair raises its accuracy to 80.9%. Full-body replay remains essentially undetectable. These findings support conditional sensor-stream integrity, not hardware-level or population-level security: the source data are synthetic, the interventions are software attacks, and the complete previously proposed graph-neuro-symbolic HAR architecture was not recovered as executable software.",
    "published": "2026-12-04T03:03:50Z",
    "updated": "2026-12-04T03:03:50Z",
    "categories": [
      "cs.CR",
      "cs.AI",
      "cs.LG",
      "cs.NI"
    ],
    "url": "https://arxiv.org/abs/2612.06755"
  },
  {
    "id": "2612.06754",
    "title": "Learning PDE evolution laws from few trajectories with a decoupled neural operator",
    "authors": [
      "Huiyu Yang",
      "Zhongxin Yang",
      "Yuntian Chen",
      "Jianchun Wang"
    ],
    "abstract": "Neural operators provide fast surrogates for partial differential equation (PDE) simulations, but they typically need large amounts of simulation data and degrade sharply when the initial state departs from the training distribution, suggesting that they fit trajectories rather than learn the underlying evolution law. Here we introduce the decoupled neural operator (DNO), whose layers separate linear spatial operators, with kernels generated by coordinate networks, from a pointwise nonlinear map. This design provides a structural prior for learning PDE dynamics while preserving the capacity to represent complex nonlinear interactions. We evaluate DNO on progressively more complex fluid flows, up to three-dimensional turbulence, from initial states increasingly far from the training data. In three-dimensional Rayleigh-Taylor turbulence, training on a single trajectory yields accurate long-term predictions for initial perturbations whose characteristic scales span more than an order of magnitude. We find that DNO exhibits markedly higher data efficiency and out-of-distribution generalization than leading neural operators.",
    "published": "2026-12-04T03:01:00Z",
    "updated": "2026-12-04T03:01:00Z",
    "categories": [
      "physics.flu-dyn",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.06754"
  },
  {
    "id": "2612.06753",
    "title": "Don't Spill the Tea: Preventing Personalization Spillover in Multi-Owner Vision-Language Models",
    "authors": [
      "Kiseong Hong",
      "Hayun Lee",
      "Eunwoo Kim"
    ],
    "abstract": "Personalization enables large-scale vision-language models to serve as daily assistants with user-specific knowledge. However, existing methods assume that all personalized knowledge belongs to a single user, whereas assistants in shared environments often serve multiple people. We formalize this setting as Multi-owner Personalization (MoP), where personalized knowledge from multiple owners coexists within a single model. Unlike the single-owner setting, MoP requires the model to identify whose knowledge is needed to answer each query. Failure to resolve ownership causes cross-owner personalization spillover, where information from a non-target owner is misattributed or disclosed beyond the requested scope. Such spillover can occur even when task-utility, which measures how well a response fulfills a task, remains high. We therefore define safe-utility as task-utility achieved without spillover. We introduce MoP-Bench, the first benchmark to evaluate safe-utility in multi-owner personalization within shared environments. We assign visually similar concepts and contextual profiles to different owners and construct evaluation scenes with varying combinations of owners. To improve safe-utility, we propose an owner-aware routing scheme that selects owner-specific knowledge using visual presence and query relevance. Experiments show that ours achieves an average drop of 30.3% in spillover and an average gain of 31.1% in task-utility over existing baselines.",
    "published": "2026-12-04T03:00:00Z",
    "updated": "2026-12-04T03:00:00Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.06753"
  },
  {
    "id": "2612.05511",
    "title": "ContiStyle3D: Continuous Reference-Guided 3D Stylization with Texture-Color Control",
    "authors": [
      "Kangneng Zhou",
      "Tao Wu",
      "Linxuan Li",
      "Yang Cheng",
      "Haixin Liu",
      "Weikun Liu",
      "Jie Zhang",
      "Kai Wang",
      "Yaxing Wang"
    ],
    "abstract": "Disentangling texture and color in 3D stylization remains challenging, as both attributes interact through a shared nonlinear decoder, making independent control difficult. We propose \\textbf{\\ourmethod}, a novel framework for continuous and disentangled texture-color stylization in TRELLIS structured latent space. Our approach first constructs a texture-enhanced carrier while preserving the source geometry, then independently fits color transformations to the original and textured carriers. The resulting four latent endpoints define an interaction-aware bilinear surface, enabling smooth, continuous control over texture and color while exactly preserving all four endpoint states. Unlike conventional additive interpolation, our formulation explicitly models the interaction between texture and color transformations, allowing the color direction to adapt to varying texture strengths. Extensive experiments across TRELLIS.1, TRELLIS.2, and Hunyuan3D 2.1 demonstrate the generalizability of our approach across different 3D generation backbones, while preserving content structure and enabling flexible two-attribute stylization.",
    "published": "2026-12-03T11:33:07Z",
    "updated": "2026-12-03T11:33:07Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.05511"
  },
  {
    "id": "2612.05508",
    "title": "StreamViT-Prune: Causal Token Reduction Inside Vision Transformers for Efficient Streaming Video-LLMs",
    "authors": [
      "Jialong Xue",
      "Junhao Du",
      "Xuan Huang",
      "Guo Lu"
    ],
    "abstract": "Streaming video large language models (Video-LLMs) encode every arriving frame through all ViT layers, making visual encoding a bottleneck in online inference. Recent methods reduce this cost inside the ViT by reusing features from earlier frames, but a reused feature may no longer match the current frame. We introduce StreamViT-Prune (SVP), a training-free framework that performs causal token pruning inside the ViT. Since visual information from previous frames is already maintained in the streaming context, only tokens that are important within the current frame or novel relative to recent frames require further encoding. At selected ViT layers, SVP therefore scores tokens by attention importance and temporal novelty, retaining the top-scoring ones and progressively shortening the sequence processed by later layers. After the multimodal projector, spatial-aware weighted pooling reduces the retained candidates to the final LLM token budget while preserving spatial coverage. Across five benchmarks and two Video-LLM backbones, SVP achieves state-of-the-art average accuracy among training-free token compression methods at every tested budget. At a 10% token budget on LLaVA-OneVision-7B, it reduces visual GFLOPs by 23.5% and ViT encoding latency by 18.4%.",
    "published": "2026-12-03T11:28:05Z",
    "updated": "2026-12-03T11:28:05Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.05508"
  },
  {
    "id": "2612.05507",
    "title": "VAI-1.3: Sovereign Vietnamese LLMs through Frontier-Scale Post-Training",
    "authors": [
      "Manh Quy Nguyen",
      "Ngoc Dung Nguyen",
      "Dinh Hoan Trinh",
      "Manh Quan Tran",
      "Hoang Hung Nguyen",
      "Xuan Duy Ta",
      "Quang Huy Phung",
      "Hoang Hiep Lai",
      "Minh Duc Truong",
      "Ngoc Mai Thieu",
      "Ha Dinh",
      "Duy Tung Doan",
      "Xuan Tuyen Dinh",
      "Tien Dung Vu",
      "Evan Acharya",
      "Van Le",
      "Rakesh Paul",
      "Quan Tran Minh",
      "Que Nguyen",
      "Vu Tong",
      "Thanh Do",
      "Utkarsh Vaidya",
      "Ha Nguyen",
      "Raunak Kalani",
      "Thuc Vu",
      "Ngoc Hoang Nguyen",
      "Viet Hoang Nguyen",
      "Huyen Do",
      "Shyamala Prayaga",
      "Khac-Hoai Nam Bui"
    ],
    "abstract": "Developing sovereign large language models for low-resource languages requires strengthening language-specific knowledge without eroding the reasoning, coding, multilingual, and agentic abilities of frontier-scale pretrained models. We present VAI-1.3, a sovereign Vietnamese LLM built from the pretrained Nemotron 3 Super 120B-A12B Base model. Rather than adapting an already aligned model, VAI-1.3 rebuilds an end-to-end adaptation and post-training pipeline: continual pretraining (CPT), two-stage supervised fine-tuning (SFT-8K and SFT-128K), multi-environment reinforcement learning with verifiable rewards (RLVR), and on-policy distillation (OPD) with GRPO-based alignment, drawing on a Vietnamese data ecosystem providing more than 80B Vietnamese token exposures across the training stages. CPT builds Vietnamese knowledge while limiting catastrophic forgetting; SFT develops instruction following, long-context, and tool-use skills; RLVR improves reasoning and task completion; and OPD transfers behaviors from stronger teachers while aligning the model to Vietnamese deployment. We subsequently recalibrate the multi-token prediction head to speed up speculative decoding. Compared with the Nemotron 3 Super instruction-tuned model, VAI-1.3 improves VMLU from 76.56 to 85.47 and Vi-Safety from 81.54 to 97.99 while retaining strong general performance, including 93.33 on AIME and 78.00 on Tau2-Airline. On our Vietnamese Legal Harness Benchmark, the final checkpoint reaches 88.78 document recall, beating the larger DeepSeek-V4-Flash (87.19) and the RLVR checkpoint (80.15), while the RLVR checkpoint achieves the best Combined F1 (66.25). These results show a practical path to frontier-scale sovereign LLMs through capability-preserving language adaptation.",
    "published": "2026-12-03T11:28:02Z",
    "updated": "2026-12-03T11:28:02Z",
    "categories": [
      "cs.CL",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.05507"
  },
  {
    "id": "2612.05503",
    "title": "Benchmarking Deep and Foundation Models for Agricultural Crop Price Forecasting and Market Interventions",
    "authors": [
      "Geetha Charan",
      "Kodur Sai Vinay Sathvik",
      "Manojkumar Patil",
      "V. Priyanka",
      "Rohit P Suresh",
      "Samip Poudel",
      "Piyush Kumar",
      "P Gayathri",
      "Mayank Ratan Bhardwaj",
      "Y. Narahari"
    ],
    "abstract": "Worldwide, prices of agricultural crops display varying levels of volatility. Especially crops like tomato and onion exhibit high levels of volatility. The prices often change sharply, making it difficult for farmers to decide when to sell and for governments to plan market interventions. We look at this global problem from an Indian perspective. We compare three groups of price-forecasting methods: conventional models, deep learning models, and time-series foundation models. The models are evaluated at five forecasting horizons, ranging from 7 to 120 days, using historical prices as their input. Overall, we find that zero-shot foundation models perform best, with Toto 2.0 showing particularly strong results. Two illustrative case studies (a) tomato prices in Kolar market in 2024 and (b) maize prices in Karnataka in 2025 clearly show how the forecasts may provide early warning of major price movements and provide valuable inputs for policy intelligence and market interventions. However, we observe that price-only models do not reliably capture the full size and timing of sudden changes. The other key contribution of this paper is to develop a data-cleaning and preparation process for daily Agricultural Produce Market Committee (APMC) prices in India, and we construct a dataset covering 10 crops and 20 crop-state combinations from 2014 to 2025. Our study establishes a benchmark for agricultural price forecasting and highlights the need to incorporate additional information, including weather, production, arrivals, trade, and other market-specific factors.",
    "published": "2026-12-03T11:24:12Z",
    "updated": "2026-12-03T11:24:12Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.05503"
  },
  {
    "id": "2612.05502",
    "title": "MayDay: Designing a Workplace AI Companion for Interruption Management and Task Resumption",
    "authors": [
      "Pavankumar Chandankar",
      "Azarang Etemadi",
      "Gururaj Shetty"
    ],
    "abstract": "MayDay is a proposed AI-driven workplace companion designed to enhance productivity by supporting interruption management, reducing cognitive load, and promoting well-being in the workplace. Through routine task assistance, self-care recommendations, and personalized focus management, MayDay aims to support a healthier, more focused work environment. The study follows a user-centered design approach, combining five semi-structured interviews with students working part-time, scenario-based design, affinity mapping, interactive wireframes, and a single enactment session. The findings highlight the need for user control over interruptions, break reminders, and data collection, as well as support for task resumption. The proposed AI functionality is explored through design prototypes and simulated interactions rather than a fully implemented autonomous system. The findings provide preliminary design insights rather than evidence of improvements in productivity or well-being.",
    "published": "2026-12-03T11:24:07Z",
    "updated": "2026-12-04T15:37:09Z",
    "categories": [
      "cs.HC"
    ],
    "url": "https://arxiv.org/abs/2612.05502"
  },
  {
    "id": "2612.05501",
    "title": "RadGB: Joint Radar-RGB Driving Video Generation, Rain or Shine",
    "authors": [
      "Merav Keidar",
      "Tzofi Klinghoffer",
      "Tomer Borreda",
      "Or Litany"
    ],
    "abstract": "Generative simulators for driving produce mostly camera video, leaving out radar, which measures range and radial velocity directly, even in darkness and glare, where cameras degrade. Existing radar generators derive radar from camera or LiDAR data, so a radar scenario can be specified only through that sensor. In poor visibility, the camera carries too little of the scene to specify a safety-critical event such as a truck braking 50 m ahead, and so does the radar derived from it. We present RadGB, to our knowledge the first generative model of joint camera and radar sequences. The user describes a scene with any combination of 3D object boxes over time, ego trajectory, text, and camera frames, and RadGB generates both sensors from it, keeping the radar tied to the scene even when the camera sees little. Building on a pretrained video diffusion model, we find, strikingly, that video pretraining transfers to radar, which the model never saw, halving the Doppler error compared with random initialization. On MAN TruckScenes, a camera-radar detector trained on real data keeps 70% of its real-data mAP on our scenes in poor visibility, versus 29% on scenes from a cascade of existing video and camera-to-radar generators retrained with the same inputs. On nuScenes, with a different vehicle and radar, a camera-radar detector keeps 84% on our scenes, versus 52%. Added to limited real data, our scenes improve fusion detection by 3.6 mAP, and editing the scene description changes both sensors. Together, these results make it practical to train and test radar perception across scenarios and visibilities, specified directly rather than through a camera.",
    "published": "2026-12-03T11:23:07Z",
    "updated": "2026-12-03T11:23:07Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.05501"
  },
  {
    "id": "2612.05500",
    "title": "Understanding the Role of Dropout in Deep Echo State Networks",
    "authors": [
      "Mario Mallea",
      "Àngela Nebot",
      "Francisco Mugica"
    ],
    "abstract": "Deep Echo State Networks (Deep ESNs) leverage hierarchical representations to capture multiple temporal scales efficiently. However, we show that the sequential application of randomized nonlinear mappings accumulates collinear features, deteriorates the condition number of the readout, and amplifies estimator variance. The standard closed form solution of Deep ESNs based on ridge regression fails to address these depth induced correlations. To address this, we formalize the first dropout framework for Deep ESNs. We derive a closed-form readout solution that acts as both a feature preconditioner and an adaptive variance penalty. We explore various dropout strategies, ranging from conventional fixed rates to dynamically calibrated rates based on linear and mutual information redundancy metrics at both intra layer and inter layer levels. Extensive evaluations on controlled benchmarks reveal that increasing the dropout rate in deeper layers acts as a powerful structural bias, dominating generalization improvements under noise. Furthermore, real-world energy forecasting experiments confirm the accuracy and computational efficiency of the proposed Deep ESN Dropout framework.",
    "published": "2026-12-03T11:22:31Z",
    "updated": "2026-12-03T11:22:31Z",
    "categories": [
      "cs.LG",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.05500"
  },
  {
    "id": "2612.06379",
    "title": "Interpretability Needs Four Levels: Recognition, Behavior, Decision, and Prediction",
    "authors": [
      "Guang Yang",
      "Fengchen Liu"
    ],
    "abstract": "We propose four compositional levels of intelligence as a framework for interpreting machine learning models: Recognition, Behavior, Decision, and Prediction. Recognizing an object identifies what it is, and knowing its behavior specifies what it does and what an agent can do with it. A decision selects a path through those possibilities toward a goal. Next-token prediction and passive probabilistic extrapolation can operate at any level. Level 4 Prediction asks a different question: how would events unfold over time if the agent made a different decision, and why? Each level supplies the explanatory vocabulary for the next, even when a running model loops across all four in parallel. Current interpretability tools focus on Recognition and shallow factual recall. At Decision and Prediction, it is harder to fully specify what counts as a good choice or forecast. We advance this relational framework, answer the objection that prediction comes first, and predict graded cross-system convergence across levels. Four controlled studies cover four open-weight frontier architectures: a sparse mixture of experts (MoE), hybrid linear attention, a looped MoE, and block discrete diffusion. First, functional transfer is stronger for physical than for social forecasts and stronger for Behavior than for value dilemmas. Second, erasing rank-4 affordance subspaces impairs target decisions more than object recognition or control plans in all three decoders. Third, explicit decisions mediate 73.5-95.0% of the total forecast shift. Patching locates a sharp mid-layer transition in causal control. Cross-domain steering shifts forecasts in opposite directions under opposite rules. Holding the decision fixed nearly eliminates that shift. Fourth, on tasks matched for difficulty before scrambling, all four architectures retain progressively less accuracy from Recognition to Prediction when text order is disrupted.",
    "published": "2026-12-03T11:21:26Z",
    "updated": "2026-12-03T11:21:26Z",
    "categories": [
      "cs.AI",
      "cs.CL",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.06379"
  },
  {
    "id": "2612.05497",
    "title": "VeilGRPO: Observation-Masked GRPO for Robust Multi-Turn LLM Agents",
    "authors": [
      "Jianwei Sun",
      "Jiaxuan Xie",
      "Shichen Yang",
      "Wenhui Luo",
      "Yifeng He",
      "Xuan Ji",
      "Blaze Zhang",
      "Jianqiang Wei"
    ],
    "abstract": "Omission, truncation, and compression of historical tool results alter the decision basis of LLM agents in multi-turn interaction tasks, whereas GRPO training under full observation does not optimize for these conditions. We propose VeilGRPO, which samples full-context trajectories and, at the update stage, randomly masks input tool observations and excludes the immediately following response from the loss---without extra environment interaction. A gradient decomposition of the masked-view update explains the complementarity of observation masking and next-response filtering, and ablations confirm that only their combination is best or tied-best under every condition. On WebShop, ALFWorld, ScienceWorld, and DeepSearch multi-hop QA, VeilGRPO outperforms the baseline under full observation in most cases and substantially improves robustness under missing history: retaining only the latest tool observation, WebShop's 3-seed mean success rate rises from 4.60% to 43.87%; retaining only the latest interaction step, ALFWorld rises from 16.42% to 63.43%. The gains also generalize to perturbation unseen during training---summary compression and missing newly-arrived feedback. In all 40 conditions where the baseline drops $\\geq 10$ percentage points, VeilGRPO drops less.",
    "published": "2026-12-03T11:19:07Z",
    "updated": "2026-12-04T10:21:40Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.05497"
  },
  {
    "id": "2612.05496",
    "title": "REPR: Representation Reconstruction for End-to-End Tuning with Latent Diffusion Models",
    "authors": [
      "Haowen Cui",
      "Ge Wu",
      "Shuo Chen",
      "Jiajun Zhu",
      "Chuanye Wang",
      "Bo Dai",
      "Xiang Li",
      "Jun Li",
      "Jian Yang"
    ],
    "abstract": "Representation alignment has emerged as an effective approach for end-to-end training of latent diffusion models. However, semantic supervision from pretrained visual representations in existing end-to-end methods is confined to specific components of latent diffusion models. In this paper, we introduce REPresentation Reconstruction (REPR), a new framework for end-to-end training that extends pretrained semantic supervision throughout the entire latent diffusion pipeline. REPR augments input images with learnable tokens and jointly encodes them using an VAE. The VAE is trained to reconstruct not only the image but also its pretrained visual representations, encouraging the latent space to retain semantic information alongside visual details. During denoising, REPR further aligns features of the clean latent estimated from the predicted velocity with the pretrained visual representations. These objectives together promote semantic consistency across autoencoding and denoising. On ImageNet at 256$\\times$256 resolution, REPR achieves a gFID of 2.76 without classifier-free guidance after only 80 end-to-end training epochs. Moreover, REPR demonstrates remarkable convergence acceleration, achieving 80$\\times$ and 35$\\times$ faster training than SiT and REPA, respectively.",
    "published": "2026-12-03T11:18:28Z",
    "updated": "2026-12-03T11:18:28Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.05496"
  },
  {
    "id": "2612.05489",
    "title": "Padding Picks a Corner: Understanding and Mitigating the Corner Sink in Hierarchical Vision Transformers",
    "authors": [
      "Ziang Fu",
      "Yanbin Liu",
      "Xiaolin Zhang",
      "Bao Trung Nguyen",
      "Xin Yu",
      "Ling Chen"
    ],
    "abstract": "High-norm outliers and attention sinks in plain ViTs have been well studied and motivated register-based approaches. Hierarchical ViTs (HViTs) improve efficiency through progressive spatial reduction and convolutional operators, but how these architectural choices shape sink behavior remains less understood. In this paper, we uncover a distinct phenomenon, the Corner Sink: HViTs with padded downsampling consistently develop a high-norm token at the top-left corner across inputs and architectures. To understand this behavior, we conduct a controlled study of PVTv2 and trace its lifecycle from corner-feature formation to attention-sink selection. We find that asymmetric padding exposure induces padding-sensitive convolutional responses that progressively form and amplify a shared corner component. A learned query bias then selects this component as a persistent attention sink. We further show that corner-feature formation and sink selection are distinct but connected. Based on this insight, we introduce two complementary training-free interventions. Dual-Padding Register (DPR) separates the sink from spatial features, while Informative Value Readout (IVR) makes its readout image-dependent. DPR suppresses corner dominance across diverse HViTs and yields cleaner spatial representations. Combined with IVR, it improves frozen-backbone segmentation and depth estimation while largely preserving classification accuracy.",
    "published": "2026-12-03T11:14:53Z",
    "updated": "2026-12-03T11:14:53Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.05489"
  },
  {
    "id": "2612.05488",
    "title": "Similar yet Better Apart: Learning Routable and Specialized CLIP Experts for General Continual Learning",
    "authors": [
      "Qi Cheng",
      "Kanglei Zhou",
      "Hongwei Yan",
      "Liyuan Wang"
    ],
    "abstract": "Pretrained vision-language models have shown strong continual adaptation under well-defined task sessions, yet real-world data often arrive as evolving online streams. In general continual learning, blurry task boundaries and unavailable task identities make the organization and routing of specialized experts particularly challenging. Existing methods commonly organize experts around temporal sessions, even though when a class appears does not necessarily indicate where it belongs. A natural alternative is to group similar classes together, but our empirical study reveals a counterintuitive dilemma: similar classes make an expert easy to route but hard to specialize, whereas diverse classes make it easy to specialize but hard to route. This exposes an intrinsic routability-specialization trade-off. In this work, we propose MOSAIC, an innovative approach for the Mapping and Organization of Specialized experts via Affinity and Inter-class Competition. MOSAIC preserves visual-semantic affinity for reliable routing while dispersing strongly competing classes to facilitate within-expert discrimination. It further combines an early-frozen shared basis with paired vision-language experts and routes each input by mapping its class posterior through a fixed class-to-expert assignment. Extensive experiments under the Si-Blurry protocol demonstrate that MOSAIC effectively balances routing and specialization, achieving strong general continual learning performance without replaying historical raw images, while an offline ensemble of its learned experts improves zero-shot transfer over frozen CLIP without any target-domain training.",
    "published": "2026-12-03T11:14:20Z",
    "updated": "2026-12-03T11:14:20Z",
    "categories": [
      "cs.CV",
      "cs.AI",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.05488"
  },
  {
    "id": "2612.03881",
    "title": "WildFlow: Monocular Dynamic SLAM via Online Flow Residual Learning",
    "authors": [
      "Namtae Kim",
      "Haebeom Jung",
      "Jaesik Park"
    ],
    "abstract": "Most visual SLAM systems assume a static scene, which can limit tracking and reconstruction accuracy in dynamic environments. We present WildFlow, a monocular dynamic SLAM pipeline that learns per-pixel uncertainty online from optical flow. The predicted uncertainty reduces the influence of dynamic object on camera tracking. We robustly fit rigid flow to optical flow and define the differences between them as flow residuals. We use these noisy residuals from multiple keyframes to train a predictor conditioned on pretrained visual features, rather than to identify dynamic regions directly. This allows motion evidence from other keyframes to inform uncertainty predictions at pixels with similar visual features. The predicted uncertainty rescales correspondence confidence in bundle adjustment. Our system uses monocular RGB input without predefined semantic categories. Across Bonn, TUM, Wild-SLAM, and DROID-W, WildFlow achieves the best average camera tracking accuracy among the compared methods. Ablations show that learning uncertainty from flow residuals yields lower tracking error than using the residuals directly. The system processes the evaluated indoor benchmarks at around 10 FPS.",
    "published": "2026-12-02T14:09:03Z",
    "updated": "2026-12-02T14:09:03Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.03881"
  },
  {
    "id": "2612.03879",
    "title": "CasCE: Modeling Event-Controlled Community Evolution for Information Popularity Prediction",
    "authors": [
      "Yukun Zhou",
      "Dajiang Liu",
      "Fei Hao",
      "Tianjin Huang",
      "Jiaxing Shang"
    ],
    "abstract": "Predicting information popularity from partial diffusion observations is a fundamental problem in information diffusion analysis. In real-world cascades, popularity emerges from the asynchronous growth of multiple user communities formed by shared interests or social ties. As propagation events occur, these communities exhibit heterogeneous activation and evolution patterns that collectively shape future cascade growth. However, existing methods primarily model node-level interactions or treat an entire cascade as a homogeneous diffusion process, overlooking the evolving dynamics of individual communities and their contributions to popularity prediction. To address this limitation, we propose CasCE, an event-controlled community evolution framework for information popularity prediction. CasCE explicitly models the temporal evolution of community states under the guidance of propagation events, where observed community growth over consecutive time intervals provides direct supervision for intermediate community representations. It further captures future cascade evolution by learning cascade-conditioned stable latent dynamics, enabling robust extrapolation beyond the observed diffusion. The forecasted dynamics are integrated with the observed cascade representation to estimate future popularity increments. Extensive experiments on Twitter, Weibo, and APS demonstrate that CasCE consistently outperforms state-of-the-art methods across all six evaluation settings, reducing MSLE and MAPE by up to 13.4% and 10.0%, respectively.",
    "published": "2026-12-02T14:06:08Z",
    "updated": "2026-12-02T14:06:08Z",
    "categories": [
      "cs.SI",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.03879"
  },
  {
    "id": "2612.03878",
    "title": "SURE: Dual-Source Uncertainty-Aware Historical Memory for Aerial Vision-Language Navigation",
    "authors": [
      "Heyu Sun",
      "Hao Zhu",
      "Wenbin Liao",
      "Xingzhou Zhang",
      "Wei Li",
      "Taoying Liu"
    ],
    "abstract": "Aerial vision-and-language navigation (AVLN) relies on historical observations to maintain scene context over long trajectories. However, relevance to an instruction does not guarantee the reliability of an observation. Ambiguous visual correspondences and uncertain geometric evidence can accumulate in historical memory and repeatedly interfere with subsequent target predictions. This paper presents SURE, a dual-source uncertainty-aware historical memory model that addresses explicit semantic uncertainty and implicit geometric uncertainty. Specifically, we propose Semantic Alignment Uncertainty Estimation (SAUE), which quantifies semantic mismatch and correspondence ambiguity through entropy-regularized optimal transport between RGB regions and instruction features, and Geometric Consistency Uncertainty Estimation (GCUE), which assesses geometric uncertainty using instruction-conditioned depth evidence. Both modules are trained with an auxiliary cross-modal ranking objective. Their estimates are fused into a joint reliability score to reduce the contribution of unreliable observations during historical aggregation. Furthermore, we introduce Reliability-Guided Temporal Goal Update (RGTU) to moderate abrupt target changes under low reliability during inference, without introducing trainable parameters. Experiments on the CityNav benchmark demonstrate state-of-the-art navigation performance across all evaluation splits, supporting the effectiveness of uncertainty-aware historical memory.",
    "published": "2026-12-02T14:05:46Z",
    "updated": "2026-12-02T14:05:46Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.03878"
  },
  {
    "id": "2612.03875",
    "title": "SP-ViSD: Student-Paced Visual Curriculum for Self-Distillation of Vision-Language Models",
    "authors": [
      "HyungRok Jung",
      "Ayeong Cho",
      "Jeany Son",
      "Kwanyoung Kim"
    ],
    "abstract": "On-policy self-distillation (OPSD) enables vision-language models to improve without external teachers or rewards, providing dense token-level supervision on their own responses. However, it requires an informative asymmetry between a self-teacher and a student with shared parameters, which visual OPSD commonly obtains from privileged information, an input given only to the self-teacher such as crops of annotated evidence regions. When only image-question pairs are given, existing methods instead rely on fixed or stochastic views set before training, which follow neither the evidence nor the evolving student. Interestingly, our analysis shows that the response attention of the student already localizes such evidence without region-level supervision. Building on this finding, we propose Student-Paced Visual Curriculum for Self-Distillation (SP-ViSD), which lets the evolving student design its own visual curriculum: a negative reference view starts fully masked and reveals the least-attended regions first at a pace set by student feedback. Since this target differs from the student only on a few candidates that softmax-based divergences barely register, we further propose C(SD)$^2$, which reweights Concrete Score Distillation toward the candidates whose prediction changes under the mask. Across Qwen3-VL and Qwen3.5 at 2B and 4B scales, SP-ViSD improves every base model and outperforms evidence-agnostic visual OPSD methods on average in most settings.",
    "published": "2026-12-02T14:03:46Z",
    "updated": "2026-12-02T14:03:46Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.03875"
  },
  {
    "id": "2612.03873",
    "title": "GeoSeek: Are We Ready for Planetary-Scale Earth Observation?",
    "authors": [
      "Stefan Maria Ailuro",
      "Mario Markov",
      "Aman Verma",
      "Luc Van Gool",
      "Danda Pani Paudel"
    ],
    "abstract": "The Earth is a connected system: what is observed in one place is often shaped by events far away, days, months or years before. Satellites have recorded the planet for decades, but tracing these long-range links through their archives is still done by experts searching them manually, one incident at a time. We call this \\emph{planetary search}: answering questions about events on Earth by searching its observation archives and \\emph{reasoning} about where, when, and with which sensor to look. The records exist, but they are incomplete and heterogeneous; we locate, link and verify the events of 57 sources into 10{,}239 cause--effect pairs, spanning 8 effects and 17 cause types. Each event is tracked in space and time and each link attributed by its source or reliably verified. On this foundation, we define the GeoSeek task: given an observed effect, locate its cause. The GeoSeek benchmark evaluates solvers on the GeoSeek task over a test set of 1{,}019 pairs reviewed by two independent reviewers, in an interactive environment that serves the live archives of five satellite sensors. We evaluate a broad range of open and proprietary vision--language models alongside non-expert human solvers solve the same, and provide valuable insights regarding behaviors, challenges, and opportunities. Our dataset and benchmark is available at https://github.com/insait-institute/GeoSeek-interface.",
    "published": "2026-12-02T14:02:26Z",
    "updated": "2026-12-02T14:02:26Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.03873"
  },
  {
    "id": "2612.03863",
    "title": "Family-Conditioned Hidden Markov Models for Cross-Architecture Out-of-Distribution Monitoring",
    "authors": [
      "Hrishikesh Karmarkar",
      "Mohammad Afzal",
      "Sayantan Saha"
    ],
    "abstract": "Deep Neural Networks (DNNs) are transforming perception tasks across a wide range of applications, yet their reliability can degrade when inputs at deployment differ from the training distribution. This work presents a family-conditioned runtime monitor for detecting such out-of-distribution (OOD) inputs. The monitor extracts per-layer activation representations, converts them into normalized anomaly scores, and discretizes these scores into ordered severity levels. The resulting sequence of levels across the network is used to train a Hidden Markov Model (HMM) for each structural family, capturing characteristic activation patterns shared across its constituent networks. The central hypothesis is that networks within the same structural family exhibit stronger alignment in their activation behavior than networks from different families. Empirical evaluation across 13 networks from three structural families supports this hypothesis, with within-family alignment 5.25x better than cross-family alignment. The family-conditioned HMM also generalizes to unseen network architectures: under a leave-one-network-out protocol, the AUROC gap between networks used to train the monitor and held-out networks is at most 0.009. Furthermore, the proposed monitor achieves OOD detection performance comparable to per-network baseline methods while eliminating the need to construct and calibrate a separate monitor for every network. These results demonstrate the potential of family-level monitoring as a scalable approach to runtime OOD detection across diverse neural network architectures.",
    "published": "2026-12-02T13:57:39Z",
    "updated": "2026-12-02T13:57:39Z",
    "categories": [
      "cs.LG",
      "cs.AI",
      "cs.CV",
      "cs.LO"
    ],
    "url": "https://arxiv.org/abs/2612.03863"
  },
  {
    "id": "2612.03862",
    "title": "Evidence and Trends in AI Monitorability",
    "authors": [
      "Jordan Taylor",
      "Nix Goldowsky-Dill",
      "Thomas Read",
      "Satvik Golechha",
      "Rogan Inglis",
      "Ed Fage",
      "Marie Buhl",
      "Joseph Bloom"
    ],
    "abstract": "Developers cannot yet guarantee that AI systems will always behave as intended, and recent incidents show that they sometimes do not. The ability to track what agents are doing while in use, and to understand what happened after an incident, is ever more critical for AI safety. A core approach is to use one AI system to monitor another. In May 2026, we published Loss of Oversight: How AI Systems May Become Harder to Audit, Monitor, and Investigate, which set out how the foundations of AI oversight were likely to erode without effective intervention. Since then, we have tracked the properties that underpin monitorability in our pre-deployment testing of frontier models. Our results indicate that many of these properties underpinning monitorability are weakening, some faster than we anticipated. Our testing indicates that AI agents can increasingly solve complex problems without visible reasoning, control what appears in their reasoning, and evade monitors reviewing their actions when instructed to do so. We set our findings alongside results reported by AI developers and other researchers, and explain the implications of these trends for AI safety.",
    "published": "2026-12-02T13:57:31Z",
    "updated": "2026-12-02T13:57:31Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.03862"
  },
  {
    "id": "2612.03861",
    "title": "From Pre-Attentive Pop-Out to Diagnostic Meaning: How CNNs and Vision Transformers Use Color from Early to Deep Layers",
    "authors": [
      "Hassan Al-Saffar",
      "Alaa Alahmadi"
    ],
    "abstract": "Deep vision models are widely used where color carries critical information, yet it is unclear where in a network color remains usable, and whether this resembles human vision. We address this with a psychophysical criterion. In human vision, color is registered pre-attentively, so that a color singleton \"pops out\" however many distractors surround it, and it is later integrated with form and context to carry meaning. We train linear probes on frozen activations from every stage of ResNet-18 and every block of ViT-B/16 to detect a red target in synthetic search displays with 4 to 32 distractors, and summarize each layer by its set-size slope: the change in accuracy per doubling of set size. We apply the same probes to pseudo-colored ECG heartbeats, where color signals drug-induced QT-prolongation risk, with grayscale renderings as a control. Early layers of both networks meet the pop-out criterion, decoding the target at ceiling regardless of set size. Deep ResNet-18 stages lose this property (-10.6 percentage points per doubling at the final stage), whereas ViT-B/16 retains it at every block (absolute slope < 0.1 points). Re-coding the input in opponent-color space reduces the ResNet-18 cost to -0.4 points per doubling for homogeneous distractors and -3.9 points for heterogeneous ones. On the ECGs, color improves balanced accuracy over grayscale at every depth, and in ViT-B/16 diagnostic performance rises with depth (0.864 to 0.945). The results provide practical guidance on layer and input-encoding choices for color-critical applications, and a simple, human-grounded test for representations in vision models.",
    "published": "2026-12-02T13:57:21Z",
    "updated": "2026-12-02T13:57:21Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.03861"
  },
  {
    "id": "2612.03856",
    "title": "AutoCache: Agent-Designed Caching for Image and Video Generation",
    "authors": [
      "Canyu Shen",
      "Yang Chen",
      "Gezhi Zhu",
      "Xuemei Zhou",
      "Teng Long",
      "Vincent Tao Hu"
    ],
    "abstract": "Diffusion sampling is expensive because it repeatedly evaluates a large backbone. Caching accelerates it by reusing computations across steps. Existing methods use hand-designed signals and decision rules to determine when reuse is appropriate. These choices require expertise to develop. We introduce AutoCache, a training-free framework that uses a large language model (LLM) search agent to automatically discover caching policies for image and video generation. Each policy extracts signals from the sampling state and decides whether to compute the full backbone or reuse its cached residual. AutoCache searches these policies through repeated proposal and evaluation. The selected policies run directly during sampling without additional LLM calls. Across Qwen-Image-2.1, FLUX3-Image-Klein-Base, and Wan2.1-T2V-1.3B, one selected policy per backbone achieves 1.99--3.14$\\times$ speedups over uncached inference while improving reference fidelity over the evaluated caching baselines. Our code will be released.",
    "published": "2026-12-02T13:52:08Z",
    "updated": "2026-12-02T13:52:08Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.03856"
  },
  {
    "id": "2612.03855",
    "title": "DuAG: Dual-Path Hopfield Attention Guidance for Flow-Based Vision-Language-Action Policies",
    "authors": [
      "Kwanjoon Park",
      "Kwanyoung Kim"
    ],
    "abstract": "Flow-based Vision-Language-Action (VLA) policies generate actions with flow matching, yet their vanilla sampling remains sensitive to variations in instructions, robot states, and observations, often yielding suboptimal actions. Image generators faced the same limitation, which inference-time guidance has addressed, and recent guidance for VLA policies brings this remedy at the cost of additional policy evaluations. In image generation, attention-space guidance avoids this cost by regulating attention as modern Hopfield retrieval, either sparsifying text cross-attention or rebalancing the symmetric and skew-symmetric components of self-attention. However, each method regulates a single attention type, and whether such guidance benefits robot policies remains elusive. Interestingly, we find that VLA policies depart from the image-generation picture: text retrieval benefits from sharpening rather than sparsification, and the asymmetry of self-attention shifts around grasp and release events. Based on these findings, we propose DuAG, a training-free dual-path attention guidance grounded in modern Hopfield retrieval, which sharpens text retrieval in cross-attention and adapts asymmetric interactions in self-attention within a single policy evaluation. In extensive simulations on LIBERO-Plus and SimplerEnv, DuAG consistently improves the success of GR00T N1.7 across language, robot-state, and visual perturbations, and also improves MolmoAct2 on LIBERO-Plus and MolmoSpaces. DuAG further extends to text-to-image generation on SDXL, suggesting that the guidance generalizes across domains.",
    "published": "2026-12-02T13:51:51Z",
    "updated": "2026-12-02T13:51:51Z",
    "categories": [
      "cs.LG",
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.03855"
  },
  {
    "id": "2612.03848",
    "title": "The Change You Want To Talk About: Spatial and narrative Change Detection in Earth Observation with a single VLM architecture",
    "authors": [
      "Yanis Benidir",
      "Elliot Vincent",
      "Clément Mallet",
      "Nicolas Gonthier"
    ],
    "abstract": "Bi-temporal change detection (CD) of Earth Observation images is fragmented into disconnected spatial and textual prediction tasks. While recent vision language models (VLM) explore open-vocabulary and query-driven challenges, their semantic flexibility is often constrained by decoupled, post-hoc matching pipelines. Besides, they often struggle to capture fine-grained temporal dynamics and remain restricted to isolated tasks, such as dense prediction, captioning, or grounding. We propose LOSCAR, a multi-task VLM capable of addressing diverse CD tasks under a unique paradigm, through specific prompting. By integrating a spatio-temporal architecture with a spatial decoder that translates multimodal features into dense image masks, our model jointly generates natural language descriptions and explicit spatial outputs under a continuous open-vocabulary regime. After multi-dataset training, our experiments show that LOSCAR achieves state-of-the-art results in change captioning while delivering accurate spatial localization and robust reasoning on complex semantic change trajectories.",
    "published": "2026-12-02T13:47:15Z",
    "updated": "2026-12-02T13:47:15Z",
    "categories": [
      "cs.CV",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.03848"
  },
  {
    "id": "2612.03846",
    "title": "G2AN: Wasserstein generative adversarial networks with multi-conditional classification for gait signals in extreme data scarcity",
    "authors": [
      "Thomas Gosney",
      "Marios Impraimakis"
    ],
    "abstract": "The artificial intelligence introduction to signal processing is constrained by the scarcity of labelled data, particularly for gait analysis which has a great impact in bio-measurement and progressive neurological conditions such as Parkinson's disease. Synthetic data augmentation, in which artificial training samples are generated to expand the effective dataset, offers a route around this constraint. This study develops a novel gait multi-conditional Wasserstein generative adversarial network (G2AN) with gradient penalty to generate synthetic vertical ground reaction force gait signals conditioned on Hoehn & Yahr severity stage and evaluate them as augmentation for downstream Parkinson's disease classification. Synthetic-data augmentation raised binary Parkinson's disease detection accuracy from 65% to 85% and four-class severity staging accuracy from 32% to 76%, with the largest gains observed on the most under-represented severity class. The approach suggests that generative augmentation may offer a tractable route to improving severity classification on extremely small gait datasets.",
    "published": "2026-12-02T13:46:44Z",
    "updated": "2026-12-02T13:46:44Z",
    "categories": [
      "cs.LG",
      "cs.AI",
      "eess.SP",
      "q-bio.QM"
    ],
    "url": "https://arxiv.org/abs/2612.03846"
  },
  {
    "id": "2612.01964",
    "title": "MySAM: Inverting Any Object Identity into the Prompt Space of SAM3",
    "authors": [
      "Tilemachos Aravanis",
      "Bill Psomas",
      "Giorgos Kordopatis-Zilos",
      "Giorgos Tolias"
    ],
    "abstract": "We address personalized segmentation, where given a single reference image with a masked object, the goal is to segment all objects sharing its identity in a new image, and nothing when it is absent. SAM3, the most capable segmentation foundation model, does not support this task since language cannot always describe what sets an object apart from its look-alikes. We show that the prompt space of SAM3, though trained with semantic supervision, can encode object identity. We introduce MySAM, which inverts the masked reference into prompt embeddings of a frozen SAM3, without additional pre-training on labeled object identities; optimization runs once per reference object, and each test image needs one forward pass. Augmented views of the reference alone are not enough to learn the discrimination of the object from its look-alikes. The key is hard but diverse negatives, retrieved from unlabeled images, which steer MySAM from the object's semantics to its identity. MySAM sets a new state of the art on the largest personalized segmentation benchmark to date, the first to include hard negatives, i.e. images with look-alikes present and the object absent.",
    "published": "2026-12-01T14:51:58Z",
    "updated": "2026-12-01T14:51:58Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.01964"
  },
  {
    "id": "2612.01959",
    "title": "Self-Validating Heuristics: Reliable Delivery under Distribution Shift in Language-Model-Driven Online Heuristic Design",
    "authors": [
      "Tianyu Wang",
      "Xi Vincent Wang",
      "Lihui Wang",
      "Mian Li"
    ],
    "abstract": "Language-model-driven heuristic search evolves programs on few training instances and delivers the training winner. Under distribution shift this winner often fails despite better archived programs. Most remedies alter training; we propose runtime self-validation. At deployment, it replays a greedily chosen archive portfolio plus a reference rule on the observed prefix and continues with the winner, using fixed checkpoints to bound replayed placements in bin packing. On the main online bin-packing group, self-validation lowers waste from 2.31 to 1.85 percent and brings all 61 archives below BestFit on the test set. It passes pre-specified tests on 540 new-seed instances and 180 from three held-out generators. On new instances of the test families, its archived programs lower waste by about 0.17 points beyond a switch between two classical rules. On the held-out generators it removes the collapse of pool delivery (8.56 to 4.89 percent) and is level with that switch (4.85). On an online knapsack it cuts the gap from 10.1 to 3.2 percent (3.1 with two members). Across four matched searches, the best retained programs differ by at most 0.14 points; the delivered programs, by up to 3.7.",
    "published": "2026-12-01T14:49:35Z",
    "updated": "2026-12-01T14:49:35Z",
    "categories": [
      "cs.AI",
      "cs.NE"
    ],
    "url": "https://arxiv.org/abs/2612.01959"
  },
  {
    "id": "2612.01958",
    "title": "Steering Policies with Emergent Registers",
    "authors": [
      "Bahri Batuhan Bilecen",
      "Korrawe Karunratanakul",
      "Vasileios Choutas",
      "Thabo Beeler",
      "Bernt Schiele",
      "Jan Eric Lenssen",
      "Siyu Tang"
    ],
    "abstract": "Vision-language-action (VLA) policies acquire rich manipulation skills, yet deployment may require using these skills in ways not seen during training, such as manipulating new objects, correcting an ongoing reach, or avoiding a designated region. Test-time steering can provide guidance to the policy for these issues without retraining. Prior steering methods largely modify the action-generation process, such as its latent noise or flow dynamics. We instead ask whether steering can act through visual representations within the VLM backbone. Across multiple VLAs, we find that action tokens concentrate attention on visually uninformative image patches, resembling registers in Vision Transformers. We call these action registers. Surprisingly, masking attention to action registers changes predicted trajectories far more than masking attention to task-relevant image tokens. We therefore introduce RegiSteer, which applies test-time residuals to action registers to steer frozen VLAs toward desired Cartesian directions while leaving detailed manipulation to the policy. RegiSteer improves manipulation across generalist and specialist policies without weight updates, remains robust to noisy spatial guidance, and supports spatial safety constraints.",
    "published": "2026-12-01T14:48:48Z",
    "updated": "2026-12-01T14:48:48Z",
    "categories": [
      "cs.CV",
      "cs.RO"
    ],
    "url": "https://arxiv.org/abs/2612.01958"
  },
  {
    "id": "2612.01956",
    "title": "Does Stronger CLIP Generalization Transfer to Zero-Shot Anomaly Detection?",
    "authors": [
      "Jinwoo Jang",
      "Jaehyuk Heo",
      "Pilsung Kang"
    ],
    "abstract": "CLIP-based zero-shot anomaly detection (ZSAD) uses pretrained image-text representations to identify anomalous images and localize defects without training on target-domain data. CLIP offers diverse pretrained backbones, but their AD performance is difficult to assess without target anomaly labels. This motivates selecting backbones with stronger generalization capability, assuming that they also achieve better AD performance. However, existing ZSAD methods have primarily focused on improving AD performance using specific backbones, leaving this assumption largely unexamined. We term this cross-backbone rank correlation the Generalization-AD Trend and show that existing ZSAD methods do not consistently exhibit a positive trend, with some even showing the opposite trend. To address this inconsistency, we propose TrendAD to strengthen this rank correlation while improving AD performance. TrendAD preserves CLIP's global image representation, recovers spatially informative final-layer patch features, and complements them with intermediate-layer features through closed-form orthogonal alignment. It learns only separate text decision axes for anomaly detection and localization through lightweight prompt optimization using our Text-Axis Margin Loss. Across nine CLIP ViT backbones and six AD datasets, TrendAD achieves the highest Spearman rank correlations among the compared methods for anomaly detection (0.85) and localization (0.93) while attaining competitive AD performance. These results suggest that, with TrendAD, public benchmark performance can guide backbone selection in ZSAD without target anomaly labels. Code will be available at https://github.com/jinwwo/TrendAD.",
    "published": "2026-12-01T14:48:34Z",
    "updated": "2026-12-01T14:48:34Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.01956"
  },
  {
    "id": "2612.01955",
    "title": "When to End, Which to Invoke Next: Transition-Aware Tokenized Procedural Memory for LLMs",
    "authors": [
      "Ruochen Cui",
      "Qianqian Xu",
      "Shilong Bao",
      "Boyu Han",
      "Zhiyong Yang",
      "Qingming Huang"
    ],
    "abstract": "One-Token Procedural Memory TokMem has recently emerged as a parameter-efficient paradigm for storing and reusing task-solving procedures in large language models (LLMs), where each procedure is encoded as a compact memory token. This paper investigates a more challenging scenario in which a LLM must reliably orchestrate a sequence of consecutive procedure recalls within a single generation. We identify a fundamental limitation of TokMem-style procedure chaining: while memory tokens provide explicit entry points to individual procedures, the transitions between procedures remain implicit. This overlooked handoff mechanism causes next-procedure selection to become increasingly fragile as procedural chains grow longer. To address this issue, we propose Transition-Aware Procedural Memory (TapMem), a lightweight framework that explicitly models inter-procedure handoffs. The key insight behind TapMem is to formulate each procedure transition as a boundary-conditioned selection problem. Since the next procedure should be selected only after the current procedure-guided span ends, TapMem first introduces Explicit Termination Signal, to make this completion boundary observable. Building on the resulting boundary representation, TapMem further incorporates a Transition-Conditioned Routing Adapter to generate a context-dependent correction over candidate memory-token logits. By intervening only at transition positions and only over memory-token logits, TapMem preserves the original full-vocabulary autoregressive generation process while improving the sparse procedural decisions required for reliable multi-step orchestration. Extensive experiments across diverse procedure-recall settings demonstrate that TapMem achieves promising performance.",
    "published": "2026-12-01T14:48:11Z",
    "updated": "2026-12-01T14:48:11Z",
    "categories": [
      "cs.AI",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.01955"
  },
  {
    "id": "2612.01952",
    "title": "Use What Helps, Ignore What Doesn't: Utility-Aware One-Step Diffusion for Reference-Based Super-Resolution",
    "authors": [
      "Jiachen Jiang",
      "Tianyu Ding",
      "Jinxin Zhou",
      "Huminhao Zhu",
      "Zhao-Yang Wang",
      "Junhua Liu",
      "Zhihui Zhu",
      "Luming Liang"
    ],
    "abstract": "Reference-based super-resolution (RefSR) restores a low-quality (LQ) image with an auxiliary reference image. In practice, references are often retrieved and vary in relevance, and some are unrelated distractors. Existing RefSR methods handle such references poorly: they gain little from relevant references, even from the ground truth itself, and irrelevant references degrade the diffusion-based ones. We call this failure reference collapse and quantify it with reference utility, the relative output quality change that the reference brings. A RefSR model should instead gain more from a more relevant reference and completely ignore an irrelevant one. Our utility-aware training takes one expectation-maximization step: it trains every target with the candidate reference that most lowers the model's denoising loss. The model thus selects its own training references and needs no labels of which candidates are relevant. The output of our one-step model URefSR improves as the reference becomes more relevant and is not degraded by irrelevant references. Across four RefSR benchmarks, it also outperforms state-of-the-art methods on most metrics.",
    "published": "2026-12-01T14:47:01Z",
    "updated": "2026-12-01T14:47:01Z",
    "categories": [
      "cs.CV",
      "cs.AI",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.01952"
  },
  {
    "id": "2612.01946",
    "title": "ARGO: Agentic Reconstruction of Physics-Grounded Growing Orchards from Videos",
    "authors": [
      "Ruiming Du",
      "Yiyuan Lin",
      "Rundong Luo",
      "Yuekun Dai",
      "Kaiwen Sheng",
      "Tian Qiu",
      "Daoyuan Jin",
      "Yu Jiang"
    ],
    "abstract": "Autonomous orchard robotics is bottlenecked by crop seasonality and complex branch geometry and topology that evolve as plants grow. Real-to-sim digital twins promise a repeatable year-round testbed, yet existing pipelines primarily target structured indoor environments and struggle to recover intricate orchard geometry. To serve as a viable substitute for field trials, an orchard digital twin must jointly capture thin, self-occluding branch geometry, biomaterial physics under contact and load, and phenological growth across the season. However, no existing approach reconstructs observed trees from field data to drive both physical interaction and seasonal evolution. We present ARGO (Agentic Reconstruction of Physics-Grounded Growing Orchards), an agentic real-to-sim framework that reconstructs an orchard row from field video into a simulation-ready scene. ARGO couples vision-language agents with L-TreeSim, a procedural model that represents each observed tree as a parametric axial tree encoding organ topology, geometry, and lifespans. Three agents parse the row layout and initialize each axial tree for refinement, assemble the background, and tune the materials and lighting. From each reconstructed axial tree, L-TreeSim compiles both the visual mesh and a sag-free articulated physics asset governed by Euler-Bernoulli beam theory, while evolving the same structure from dormancy to harvest. On the benchmark orchard video, ARGO substantially outperforms state-of-the-art real-to-sim baselines in layout localization and 3D geometry recovery.",
    "published": "2026-12-01T14:45:30Z",
    "updated": "2026-12-01T14:45:30Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.01946"
  },
  {
    "id": "2612.01945",
    "title": "Same Patient, Same Disease: One Anatomy-Aware Embedding for 2D-3D Brain MRI Retrieval",
    "authors": [
      "Anxin Guo",
      "Bohan Zhan",
      "Yu Fang",
      "Minhui Yu",
      "Yixin Wang",
      "Joseph Dehoney",
      "Mingjie Li",
      "Kilian M. Pohl",
      "Hesheng Wang"
    ],
    "abstract": "Retrieving relevant prior cases is a long-standing need in neuroimaging and increasingly the step that grounds retrieval-augmented medical AI in real patient data. For brain MRI, it serves two needs: finding earlier scans of the same patient, and finding other patients with a similar disease. These two notions of similarity diverge: brains that look nearly identical can carry different diagnoses. Both become harder when the query is a few 2D slices and the database holds 3D volumes, since the slices cover only a fraction of the anatomy, and features from 2D and 3D encoders are not directly comparable. We propose UniAnat, which uses brain anatomy as the common reference to map sparse 2D slices and complete 3D volumes into one embedding that serves both needs. Multi-scale spatial encoding preserves the spatial layout of the brain, which facilitates the alignment of slice and volume representations and distinguishes individuals. Anatomical Region Interaction (ARI) locates the same regions in both inputs and models their relationships, which carry disease-related signal. On the same embedding, Anatomy-Guided Clinical Similarity (AGCS) refines disease-relevant ranking using morphometric relationships, leaving identity matching unchanged. Extensive experiments on four brain MRI datasets, including ADNI, OASIS-3, NCANDA, and ABCD, demonstrate that UniAnat achieves state-of-the-art performance in both subject re-identification and disease-relevant retrieval across 2D-to-3D and 3D-to-3D settings, while exhibiting strong cross-dataset generalization.",
    "published": "2026-12-01T14:45:17Z",
    "updated": "2026-12-01T14:45:17Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.01945"
  },
  {
    "id": "2612.01937",
    "title": "Different Threats Leave Different Traces: Conformal Multi-Expert Detection of Adversarial Attacks on Detection Transformers",
    "authors": [
      "Amirhossein Nazeri",
      "Pierluigi Pisu"
    ],
    "abstract": "Whole-image perturbations and adversarial patches can make detection transformers, such as DETR and its high-performance successor DINO, miss or fabricate objects. We find that the two threats leave traces in different parts of the detector. Whole-image perturbations displace the decoder queries, whereas patch-induced shifts are near-orthogonal or opposite to them, so classifiers trained on whole-image attacks detect withheld patches poorly, although a patch remains visible as local texture in the backbone features. We therefore propose a detector built from experts that each operate where the attack leaves its trace. Scoring every decoder query, including the no-object queries, against a clean class-conditional density detects whole-image attacks without any attack data. A gated-attention set classifier (GASC) over the same queries detects whole-image attack families withheld from training at 0.970-0.983. For patches, a texture-anomaly expert compares backbone features with clean features, and a re-encoding expert measures how the output changes under JPEG re-encoding, both fitted on clean images only. Finally, our conformal multi-expert detector (CMED) fuses the experts and the GASC in one test with a preset clean false-alarm rate. On KITTI and BDD100K, CMED detects withheld patch families and unseen patch instances at 0.818-0.966 and 0.951-0.994 AUROC, respectively, and keeps whole-image detection at 0.967-0.986. On paired test images it outperforms the patch defenses PAD, NutNet and Jedi in every setting, and the diffusion-based EPS-AD on every patch setting. EPS-AD scores higher only on BDD100K perturbations of one grey level, at the cost of oversensitivity to random noise of the same budget; with noise as a second negative class, CMED is better in all six one-grey-level settings. CMED also detects attacks on DINO (0.947-0.954) with no attack generated on it.",
    "published": "2026-12-01T14:42:28Z",
    "updated": "2026-12-01T14:42:28Z",
    "categories": [
      "cs.CV",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.01937"
  },
  {
    "id": "2612.01934",
    "title": "Online behavioral change and perceived psychosocial well-being experiences for the adult population in Germany and France during the COVID-19 pandemic lockdown",
    "authors": [
      "Mohammad Belal",
      "Anna Kaygorodova",
      "Denis Bonnay",
      "Marcos Oliveira",
      "Juhi Kulshrestha"
    ],
    "abstract": "COVID-19 disrupted daily routines, but how changes in digital behavior relate to psychosocial well-being remains unclear. We examined associations of usage volume, tempo and timing, and behavioral responses with psychosocial well-being. We analyzed longitudinal desktop and mobile digital trace data to examine within-person changes between corresponding periods in 2019 and 2020. Changes in volume, tempo and timing (session patterns, daily rhythms) were assessed both overall and across activity categories for two observation periods: the first lockdown and the broader COVID year. Behavioral responses to the first lockdown were further characterized through response trajectories and profiles. During lockdown, tempo and timing explained additional variance beyond volume. Increased desktop volume was associated with greater loneliness ($β=.127$, 95\\% CI $[.038,.217]$, $P=.005$, $N=794$). A wider and more even distribution of mobile activity across the day (effective active hours) was associated with greater mental health impact ($β=.751$, CI $[.362,1.140]$, $P_{\\mathrm{FDR}}<.001$, $N=238$), financial strain ($β=.288$, CI $[.065,.511]$, $P_{\\mathrm{FDR}}=.023$, $N=234$), and negative sleep impact ($β=.643$, CI $[.224,1.062]$, $P_{\\mathrm{FDR}}=.005$, $N=140$). Greater post-peak return in mobile gaming ($β=-.279$, CI $[-.464,-.094]$, $P_{\\mathrm{FDR}}=.045$, $N=200$) and a later peak in mobile shopping ($β=.305$, CI $[.102,.508]$, $P_{\\mathrm{FDR}}=.045$, $N=233$) were associated with lower and greater financial strain, respectively. Screen time alone provides an incomplete account of psychosocial well-being. The organization and evolution of digital behavior also matter, while persistent changes were not consistently associated with poorer well-being. The framework may apply to other routine disruptions.",
    "published": "2026-12-01T14:41:34Z",
    "updated": "2026-12-01T14:41:34Z",
    "categories": [
      "cs.HC"
    ],
    "url": "https://arxiv.org/abs/2612.01934"
  },
  {
    "id": "2612.01933",
    "title": "Keeping Targets on Track: Evidence-Grounded Lightweight Infrared-Visible Video Fusion",
    "authors": [
      "Chusheng Fang",
      "Xilai Li",
      "Hang Liu",
      "Haishu Tan",
      "Huafeng Li",
      "Xiaosong Li"
    ],
    "abstract": "Infrared-visible video fusion aims to preserve recognizable target cues under changing illumination and partial occlusion. Yet, frame-level quality and scene-level temporal consistency are insufficient to ensure target continuity across frames. To address this gap, we propose TrajLite-Fuse, a causal framework that makes persistent target identity an explicit control signal for current-frame fusion. A motion-aligned scene branch produces a complete base frame, while a fixed-capacity trajectory bank maintains target geometry, identity, and lifecycle state for selective refinement. Within a shared refinement budget, selected active trajectories guide the mixing and transformation of current infrared, visible, and scene-enhanced features according to persistent identity. Lifecycle gates modulate the writeback weights of active trajectories, while normalized track-to-pixel composition combines their spatially supported residuals with the base frame through pixel-wise normalization. The resulting image integrates targeted corrections with complete scene coverage, and compact scene and trajectory states support streaming inference. Experiments on multiple datasets demonstrate improved fusion quality and temporal consistency. Gains in downstream tracking further highlight the value of identity-guided image formation in preserving recognizable target cues across frames. Code: https://github.com/fcsss/TrajLite-Fuse",
    "published": "2026-12-01T14:41:09Z",
    "updated": "2026-12-01T14:41:09Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.01933"
  },
  {
    "id": "2612.01924",
    "title": "TeamField: Reinforcement Learning for Humanoid Teams with Cooperative Motion Fields",
    "authors": [
      "Jinwoo Jang",
      "Jaewon Lee",
      "Mangyu Kong",
      "Minsu Jeon",
      "HyungGi Jo",
      "Euntai Kim"
    ],
    "abstract": "As a human needs collaboration to complete challenging tasks, a humanoid also needs collaboration to expand its individual capabilities. Despite its importance, such collaboration remains underexplored in challenging environments. Existing methods focus on cooperation in open spaces or obstacle avoidance by a single humanoid. We present TeamField, a reinforcement learning framework that orchestrates the motion of an entire humanoid team in challenging environments. TeamField models the object and all humanoids as a single rigid body and introduces a novel field that jointly guides the team's translation and rotation toward the goal through collision-free space. TeamField converts this motion into distinct commands for individual humanoids. Through two-stage training, the policy first learns to follow diverse team commands in open space, then learns to execute TeamField's commands in cluttered environments. To evaluate humanoid collaboration, we also introduce CarryBench, a benchmark for cooperative carrying through narrow passages, sharp corners, and cluttered environments. TeamField outperforms existing methods on unseen layouts and course types, particularly in confined spaces that require precise team motion. See https://jinxxo-j.github.io/TeamField/ for more information.",
    "published": "2026-12-01T14:37:57Z",
    "updated": "2026-12-01T14:37:57Z",
    "categories": [
      "cs.RO",
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.01924"
  },
  {
    "id": "2611.41353",
    "title": "Foresight: Post-hoc Predictive Uncertainty for Dynamic Gaussian Splatting at Novel Views and Times",
    "authors": [
      "Chamuditha Jayanga Galappaththige",
      "Peter Stehr",
      "Thomas Gottwald",
      "Edgar Heinert",
      "Niko Suenderhauf",
      "Matthias Rottmann",
      "Dimity Miller"
    ],
    "abstract": "Dynamic Gaussian splatting renders a captured event from any viewpoint at any instant, enabling free-viewpoint replay and volumetric video. Its render quality varies by several decibels across viewpoints and time, yet at novel viewpoints and times no ground truth is available to assess it, so applications must estimate where, and by how much, a render is wrong before showing it. Post-hoc estimators of the rendering error exist for static scenes, and dynamic methods use uncertainty during training to improve the reconstruction; neither estimates the error of an already trained dynamic model. We therefore present Foresight, a post-hoc method that estimates the per-pixel variance of the rendering error of an already trained dynamic Gaussian splatting model at any viewpoint and time, even beyond the captured span. Inspired by regression prediction intervals, it multiplies the error observed on the training views by one plus a leverage, a measure of how poorly those views constrain a novel render, and calibrates the result on one held-out camera. In five settings, from dense and sparse rigs to monocular capture and future frames, each with a different backbone family, Foresight localizes the error with 11-35% lower AUSE than the best of three post-hoc methods for static scenes adapted to these backbones, with a better likelihood (NLL). Because the variance is calibrated, its mean over a view estimates the view's PSNR with a mean absolute error of 0.61-2.03 dB.",
    "published": "2026-11-30T15:04:50Z",
    "updated": "2026-11-30T15:04:50Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2611.41353"
  },
  {
    "id": "2611.41344",
    "title": "Geometric Topology for Multi-Site Uncertainty Aware Prediction of Body Mass Index from Structural MRI",
    "authors": [
      "Walia Farzana",
      "Norou Diawara",
      "Liangsuo Ma",
      "F. Gerard Moeller",
      "Khan M. Iftekharuddin"
    ],
    "abstract": "Quantitative neuroimaging methods, such as structural magnetic resonance imaging (sMRI), aim to extract anatomical phenotypes by estimating volume, cortical thickness, and topological measures (mean and Gaussian curvature) from gray and white matter. However, these scalar measures do not capture the direction of cortical folding patterns in the brain, and the corresponding methods lack uncertainty quantification body mass index (BMI) prediction in patient data from multi-site, limiting the reliability and usability needed for clinical translation. Cortical folding is related to brain functional organization, but quantifying its 3D geometry requires mathematical tools beyond volume and thickness.Consequently, the proposed computational framework in this work makes two novel contributions. First, we introduce geometry-based directional localized Darboux frame features (DFF) from 3D sMRI meshes that encode the direction of cortical folding, which scalar measures miss. Second, we propose a dynamic fusion layer that integrates disentangled semantic representations (DSR) from multi-site sMRI and DFF followed by multi-site uncertainty quantification. We evaluate the proposed framework on data from three independent sites, with a total of 1205 subjects and an imbalanced distribution across BMI groups. Our method outperforms re-weighting loss baselines, conventional features in performance comparison, and leave-one-site-out uncertainty quantification. In addition, we identify specific brain regions across all sites correlating with the BMI group, along with their associated uncertainty.",
    "published": "2026-11-30T15:00:03Z",
    "updated": "2026-11-30T15:00:03Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2611.41344"
  },
  {
    "id": "2611.41334",
    "title": "Seeing the Edit: Grounded Reasoning and Intent for Instruction-Based Image Edit Detection",
    "authors": [
      "Van-Loc Nguyen",
      "Hongbo Wang",
      "AprilPyone MaungMaung",
      "Junyu Lu",
      "Minh-Triet Tran",
      "Isao Echizen"
    ],
    "abstract": "Instruction-based editors change a photo from one sentence, and the result looks like a real photo with one thing changed. Because they regenerate the whole image, the local traces that forensic detectors look for largely disappear, and a verdict alone says neither what was changed nor why. To answer both questions, we formulate edit detection with four outputs from the edited image alone: a verdict, the edited regions, a short reasoning grounded in them, and the edit's plausible intent and harm. Earlier explainable detectors predict no intent. We build the supervision automatically from Pico-Banana-400K: a generator that sees the source and the instruction writes evidence claims, a blind verifier keeps those it sees in the edit, and teachers that never see the instruction label intent. It covers 253K edits in five tiers, 242K with verified reasoning, and 171K authentic photos, with held-out edit types and a human audit. On its local and regional edits, no released detector exceeds 58 AUC; fine-tuned on them, a 3B model reaches 93.1 and forensic detectors 98.7-100. Three findings follow. A trace test with identical processing shows that the fine-tuned detectors respond mainly to the editor's whole-image trace: they detect the editor's output even with the edit undone, and they fail on other editors. A model that reasons before its verdict falls near chance although its verdict rests on the cited regions; writing the verdict first with a reweighted loss reaches 87.2 with all four outputs. Intent is predicted above the majority class on seen types only. Detection with reasons is thus within reach on one editor, but it does not yet carry to other editors, nor does intent to new edit types. Code and pipeline are released. Project page: https://seeing-the-edit.vercel.app.",
    "published": "2026-11-30T14:55:23Z",
    "updated": "2026-11-30T14:55:23Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2611.41334"
  },
  {
    "id": "2611.41328",
    "title": "TextCraft: A Text-Native Strategy Benchmark and Training Ground for Language Models",
    "authors": [
      "Alejandro H. Artiles",
      "Amit Sinha",
      "Martin Weiss",
      "Anirudh Goyal",
      "Nasim Rahaman"
    ],
    "abstract": "AI agents act in the real world, where decisions require balancing long-term planning against short-term execution, reasoning under uncertainty, and adapting to a changing environment and other agents. Competitive games offer a non-saturating way to measure these capabilities, but existing multi-agent games either delegate tactical control to scripts, restrict a model to a single unit, or bury strategic reasoning under complex human interfaces. We introduce TextCraft, an open, text-native real-time strategy environment built around this combination of demands: a single model runs an entire side, making both long-term economic and unit-level tactical decisions under partial observability, simultaneous moves, and an opponent that reacts. Its rules are simple enough that weak and frontier models fit on one scale, yet rich enough to remain discriminative as models improve, in a Python engine that runs on a CPU. In a 900-game tournament of 18 models, win rates span 4% to 96%, although every model we quiz reads the text interface with 96-100% accuracy. Beyond ranking models, TextCraft lets us study behaviors in agents and teams. A strategy can be handed to a weak model, but the ability to adapt it cannot: natural-language handbooks distilled from a weak model's own games, with no weight updates, let Claude Haiku 4.5 and GPT-5.6 Luna beat mid-ranked opponents they never trained against, whereas a handbook written from the rules alone wins nothing, and no handbook overcomes the most adaptive opponent. Communication helps a team only when its members agree on a good plan: in 2v2 play, chat hurts our strongest roster until a single costly agreement is edited out of their conversation, which turns the same channel into an advantage. Because difficulty comes from the opponent and new mechanics are easy to add, TextCraft is designed to grow with the models' capabilities.",
    "published": "2026-11-30T14:51:16Z",
    "updated": "2026-11-30T14:51:16Z",
    "categories": [
      "cs.AI",
      "cs.MA"
    ],
    "url": "https://arxiv.org/abs/2611.41328"
  },
  {
    "id": "2611.41327",
    "title": "What Does Tool Ablation Measure? A Text-to-SQL Agent Study",
    "authors": [
      "Saksonita Khoeurn",
      "Ha Jeong Kim",
      "Yeji Yoon",
      "Sereiwathna Ros"
    ],
    "abstract": "Tool ablation (removing a tool and measuring the drop in task success) is a common approach to evaluating an LLM agent's dependence on a tool. However, many tools also serve as the agent's view of its environment, so the ablation effect conflates what the tool does with what it allows the agent to observe. We investigate this distinction through three contributions. First, we introduce a read-only substitute that removes the tool's operation while restoring access to the information it exposes, decomposing the ablation effect into operational and perceptual contributions. Second, we construct an experimental testbed for a semantic-layer text-to-SQL agent whose SQL translator is its only direct source of physical schema names, comprising six automatically generated conditions on 332 Spider 2.0-Lite tasks across SQLite and BigQuery, three LLM backbones, and a renamed-schema control, with every condition run three times. Third, we demonstrate that conventional ablation can obscure the sources of tool dependence. On BigQuery with Gemini 3.1 Pro, a small, statistically non-significant ablation effect (+6.6 percentage points, p=0.07) masks two significant opposing effects: a negative translator contribution (-18.3 points) and a positive schema-access contribution (+24.9 points). When schemas are renamed, the success rate of Gemini without the translator falls from 76.8% to 22.2%, suggesting substantial translator dependence. Yet a read-only lookup returning semantic-to-physical mappings outperforms the translator across all eight experimental settings, significantly in six. These findings reveal that tool dependence does not necessarily imply operational usefulness and suggest that semantic-layer agents benefit from exposing physical schema mappings independently of query compilation.",
    "published": "2026-11-30T14:51:06Z",
    "updated": "2026-11-30T14:51:06Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2611.41327"
  },
  {
    "id": "2611.41319",
    "title": "Masking by Design: Component-Conditioned Pretraining for User Interfaces",
    "authors": [
      "Shon Otmazgin",
      "Shahar Nahum",
      "Adi Dick-Charnilas",
      "Gershon Goland",
      "Amit Israeli",
      "Gilad Barkan"
    ],
    "abstract": "Web user interfaces are composed rather than captured: a page is built from components, and recovering those components from pixels underlies design tooling, accessibility, UI testing and software agents. Once rendered, the page holds two representations: the screenshot an encoder sees, and the structured document it was drawn from, which names those components and fixes the box each one occupies. Prior work has read that document as context, or predicted it back as a target. We propose component-conditioned masking, which puts it to a different use: it authors the mask for pretraining the image encoder. The result is masking by design: part of every component in the twelve classes we target is hidden, regardless of its size, position, or frequency, so each one becomes a prediction target. Our corpus is 136,277 rendered pages from Wix, a website-building platform where a single vocabulary names every component. We continue pretraining a SigLIP2 encoder with I-JEPA under this policy, and measure it with a linear probe that predicts each component's class: macro F1 rises from 61.5 to 66.0. To isolate the mask we pretrain again with random masking, changing nothing else: the difference is 1.3 macro F1 across three seeds, and it is gained on the components a random draw under-covers -- five of the twelve classes -- where ours masks more than half of the area of every class. Our mask improves all twelve classes we evaluate, while the random draw leaves some below the frozen SigLIP2 encoder. We release the code, the pretrained encoders, and 9,000 pages -- the sealed test split and the split our probe trains on -- with every component's class and box.",
    "published": "2026-11-30T14:47:33Z",
    "updated": "2026-12-01T12:51:26Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2611.41319"
  },
  {
    "id": "2611.41318",
    "title": "ForensicJev: Adapting Jev-style decision models for image forgery detection and source attribution",
    "authors": [
      "Yaqi Li",
      "Yabin Wang",
      "Xiaopeng Hong"
    ],
    "abstract": "This paper introduces ForensicJev, the first Jev-style framework to unify image forgery detection and source attribution. We formulate both tasks as choice tasks, casting forgery detection as binary choice and source attribution as variable-length multiple choice. Under this unified formulation, the backbone parameters and classification head are shared across both tasks. To prevent candidate-position bias, we design a candidate shuffling mechanism during training. We further construct a benchmark for forgery detection and source attribution covering 85 forgery sources. On this benchmark, ForensicJev outperforms specialist detectors and performs on par with or surpasses visual foundation models across both tasks, achieving the highest detection average precision of 97.39% and the highest 85-way source attribution accuracy of 62.32%.",
    "published": "2026-11-30T14:47:27Z",
    "updated": "2026-11-30T14:47:27Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2611.41318"
  },
  {
    "id": "2611.41314",
    "title": "RIFT: How Faithfully Can Agents Reconstruct Interactive Worlds?",
    "authors": [
      "Junhao Wu",
      "Haoyun Yang",
      "Yixiao Huo",
      "Alex Zhou",
      "Yongchao Chen"
    ],
    "abstract": "Reconstructing physically interactive 3D environments from a single casual photograph offers a low-cost path to scalable robot learning, yet requires inferring occluded cavities and part kinematics from static outer surfaces. Unlike open-loop specialized 3D methods, multimodal coding agents can now author simulation code and refine scenes in closed loop. Yet how faithfully these agents reconstruct interactive worlds remains unclear, as existing benchmarks focus on static visuals, isolated objects, or motion-revealing videos without testing real-robot usability. We introduce RIFT, 100 single-image tasks across ten indoor categories from 88 real laser-scanned rooms, evaluating six frontier coding agents and four single-image 3D methods in isolated containers across MuJoCo, Isaac Sim, and SAPIEN on appearance, structure, interaction, reproducibility, and simulated Franka manipulation. The strongest coding agent scores 50.72 to 56.62 out of 100, about five times the strongest single-pass baseline, and controlled ablations attribute this edge to 3D perception and error correction rather than scaffolding. Yet visually convincing and statically stable scenes still often fail under robot contact due to single-view 3D localization errors, dynamic locking, and handle-contact defects. On a bimanual Franka platform, policies fine-tuned in reconstructed scenes raise zero-shot contact manipulation mean success from 0.0% to 16.7%, and to 30.0% after multi-dimensional calibration.",
    "published": "2026-11-30T14:45:25Z",
    "updated": "2026-12-01T16:59:09Z",
    "categories": [
      "cs.RO",
      "cs.AI",
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2611.41314"
  },
  {
    "id": "2611.41312",
    "title": "EmoRama3D: A Human-Annotated Dataset for Affective Perception in 3D Environments",
    "authors": [
      "Qiqi Liu",
      "Shengqi Dang",
      "Jiaxin Li",
      "Chenxi Zhang",
      "Nan Cao"
    ],
    "abstract": "Understanding human emotional responses to 3D environments is important for affect-aware spatial design and virtual environment creation. However, existing visual affective datasets primarily focus on images and videos, with limited resources capturing human emotional responses to immersive 3D environments. To address this gap, we introduce EmoRama3D, a human-annotated dataset for affective perception of 3D environments, featuring diverse and editable 3D scenes, immersive VR-based annotations, and both dimensional and categorical affective representations (i.e., valence, arousal, and dominance (VAD) dimensions and Mikels-8 emotion categories). EmoRama3D comprises 159 editable 3D scenes and 186 panoramic renderings, annotated by 22 participants through immersive VR. To construct the dataset, we develop a pipeline for collecting and rendering 3D scenes, along with a VR-based annotation system for capturing human emotional responses. We further evaluate existing visual models on predicting human emotional responses to 3D environments, demonstrating the utility of EmoRama3D for computational affective understanding of spatial environments.",
    "published": "2026-11-30T14:45:14Z",
    "updated": "2026-11-30T14:45:14Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2611.41312"
  },
  {
    "id": "2611.41308",
    "title": "DiPACT: Distributional Preference Alignment Approach to Continual Quantum Material Characterization",
    "authors": [
      "Sankalp Pandey",
      "Hoang-Quan Nguyen",
      "Thanh-Dat Truong",
      "Tim Faltermeier",
      "Taylor D. Sparks",
      "Mike Kirby",
      "Nicholas J. Borys",
      "Hugh Churchill",
      "Khoa Luu"
    ],
    "abstract": "Vision-language models enable instruction-guided localization and recognition of two-dimensional quantum material flakes in microscopy images. Characterizing the atomic layer counts of these flakes is essential for selecting candidates with the desired properties for next-generation device fabrication, but this identification is challenged by similar optical signatures across layer classes and substantial appearance variation within each class. As new materials are introduced, models must learn these subtle visual distinctions while retaining earlier knowledge. Conventional Direct Preference Optimization (DPO) ranks correct and incorrect characterizations individually, without aggregating the same visual distinction across images. We introduce Distributional Preference Alignment for Continual Training (DiPACT), which groups preferences sharing a directed correction and optimizes a smooth minimum of their margins. The objective emphasizes weak comparisons and aligns each group with a frozen reference selected for earlier or newly introduced classes. Our analysis connects the objective to Fisher discrimination under linear-Gaussian assumptions and bounds the loss of previously correct preference rankings under comparison coverage. We also present the Continual Material Annotated Dataset (CoMAt), combining 205,362 expert-reviewed in-house annotations with public microscopy data for layer- and material-incremental evaluation. Experiments demonstrate state-of-the-art continual learning and fine-grained characterization performance among the evaluated methods, with benefits extending to visual recognition beyond the materials domain.",
    "published": "2026-11-30T14:43:53Z",
    "updated": "2026-11-30T14:43:53Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2611.41308"
  },
  {
    "id": "2611.41302",
    "title": "Evaluating Customer Simulators: How Well Do They Mimic Humans?",
    "authors": [
      "Morgan Veyret",
      "Quentin Brabant",
      "G. Charbel N. Kindji",
      "Lina Rojas-Barahona"
    ],
    "abstract": "We study the ability of fine-tuned small language models (SLMs) to simulate both realistic customer turns and entire conversations in a technical support messaging setting. To this end, we conduct experiments on a real customer-assistant conversations dataset, training SLM-based simulators from different families. We evaluate the simulators at both the turn and conversation levels, via a variety of metrics: Classifier Two-Sample Test (C2ST), text-generation metrics, LLM-as-a-judge and human evaluation of coherence and realism. We find that fine-tuned SLMs ($\\le$1B parameters) are able to mimic real customer conversations better than \\textit{gpt-4o-mini}, in particular, \\textit{Qwen2.5-0.5B-Instruct} outperforms all the others in terms of realism according to C2ST metrics and human annotators. Interestingly, Transformer-based C2ST aligns reasonably well with human judgement in this setting, yielding the same top- and bottom-ranked models. However, identifying relevant and reliable metrics for evaluating simulators is still challenging.",
    "published": "2026-11-30T14:40:05Z",
    "updated": "2026-11-30T14:40:05Z",
    "categories": [
      "cs.CL",
      "cs.HC"
    ],
    "url": "https://arxiv.org/abs/2611.41302"
  },
  {
    "id": "2611.41299",
    "title": "Sparse Autoencoders Reveal Interpretable Egocentric State-Change Features in Frozen V-JEPA Representations",
    "authors": [
      "Eduardus Tjitrahardja"
    ],
    "abstract": "Self-supervised video encoders produce transferable spatiotemporal representations, but their internal features remain difficult to inspect. We train a Top-$K$ sparse autoencoder (SAE) on frozen V-JEPA 2 token representations from 5,000 balanced clips sampled from Ego4D's Object State Change Classification benchmark. We evaluate the resulting sparse codes using linear probes and PNR-grounded qualitative analyses. SAE t32 achieves 0.751 AUROC and 0.682 balanced accuracy on one video-disjoint validation split, compared with 0.702 and 0.654 for the corresponding dense representation. Each token activates 32 of 16,384 latents, while 7.1% of latents fire at least once per clip on average. Among the ten highest positive PNR-window-contrast latents, five receive tentative recurring visual descriptions from five reviewed clips each, including hand-held object repositioning and hand-applied force. Peak-activation timing is only weakly associated with PNR location ($\\max |ρ|=0.15$). These results suggest that sparse decomposition can preserve linearly decodable state-change information while surfacing candidate hand-object features for further auditing.",
    "published": "2026-11-30T14:38:39Z",
    "updated": "2026-11-30T14:38:39Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2611.41299"
  },
  {
    "id": "2611.39669",
    "title": "MSK-LLaVA: A Multi-Image Vision-Language Model for Fracture Detection and Report Generation in Musculoskeletal Radiography",
    "authors": [
      "Seowoo Lee",
      "Jihun Kim",
      "Jee Won Chai",
      "Hyo Jin Kim",
      "Jiwoon Seo",
      "Yoon-Hee Choi",
      "Hyun Beom Song",
      "Sung Hwan Hong",
      "Young-Gon Kim",
      "Dong Hyun Kim"
    ],
    "abstract": "Purpose: To develop and evaluate MSK-LLaVA, a multi-image musculoskeletal vision-language model for fracture detection and report generation, and assess AI-assisted fracture detection among nonradiologist physicians. Materials and Methods: This retrospective study included 1,404,105 radiographs from 141,241 patients during 2010-2023 (mean age, 59.7 years; 76,306 female patients), with temporal partitioning. Anatomically refined reports provided radiograph-specific supervision. MSK-LLaVA combined the musculoskeletal encoder MSK-SigLIP with a 1.7-billion-parameter language model to process up to eight radiographs per examination. Models were compared on 100 internal and 116 external examinations. Three nonradiologist physicians completed a crossover study. Reader analyses used examination-level paired differences and case-cluster-robust regression. Results: MSK-SigLIP achieved the highest linear-probe fracture area under the receiver operating characteristic curve among evaluated encoders internally (0.90), on FracAtlas (0.98), and on GRAZPEDWRI-DX (0.97). It also had the highest internal estimates for arthritis (0.84), osteopenia (0.86), and soft-tissue swelling (0.94). MSK-LLaVA achieved report-derived fracture F1 scores of 0.86 (95% confidence interval [CI]: 0.76, 0.94) internally and 0.93 (95% CI: 0.88, 0.98) externally, exceeding comparator ranges of 0.24-0.48 and 0.08-0.43. Assistance increased fracture accuracy from 88.2% to 94.3% (P = .016) and sensitivity from 76.6% to 94.3% (nominal P < .001). Specificity was 96.1% and 94.2%, respectively (nominal P = .35). Adjusted interpretation time was 16% shorter (ratio, 0.84; 95% CI: 0.75, 0.94; nominal P = .004). Conclusion: MSK-LLaVA achieved higher report-derived fracture detection performance than general-purpose and medical comparators. AI-assisted interpretation may improve fracture detection among nonradiologist physicians.",
    "published": "2026-11-29T13:37:00Z",
    "updated": "2026-11-29T13:37:00Z",
    "categories": [
      "cs.CV",
      "cs.AI",
      "cs.CL"
    ],
    "url": "https://arxiv.org/abs/2611.39669"
  },
  {
    "id": "2611.39667",
    "title": "Road-Guided Stochastic Interpolants for Refined Trajectory Generation",
    "authors": [
      "Chenhao Wang",
      "Lisi Chen",
      "Xiaokui Xiao",
      "Shuo Shang"
    ],
    "abstract": "Trajectory generation provides a practical alternative when real-world GPS trajectories are difficult to access due to collection costs and privacy concerns. However, existing GPS trajectory generation models typically map Gaussian noise directly to trajectories, often producing low-quality samples or requiring large denoising models with extensive sampling steps. Moreover, road network information is commonly incorporated through post-processing or conditional embeddings, providing limited fine-grained geometric guidance. Existing methods also lack route-dependent temporal modeling, making it difficult to generate trajectories with both realistic spatial geometry and plausible temporal patterns. To address these limitations, we propose RoadSI, an efficient road-guided stochastic interpolant framework for GPS trajectory generation. RoadSI constructs a learned spatial reference distribution and bridges it to the real spatial distribution with a stochastic interpolant. It improves the reference-real coupling through trajectory re-matching, injects explicit road guidance via a road score, and recovers timestamps through route-conditioned temporal refinement. Experiments on three datasets demonstrate that RoadSI outperforms state-of-the-art baselines in spatial generation metrics and downstream utility, while closely reproducing real temporal distributions. With only 9.79M parameters, RoadSI achieves 1.3--2.9$\\times$ faster generation than competing diffusion-based and flow-matching-based methods. Our code is available at https://github.com/chwang0721/RoadSI.",
    "published": "2026-11-29T13:33:33Z",
    "updated": "2026-11-29T13:33:33Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2611.39667"
  },
  {
    "id": "2611.39666",
    "title": "BehaviorPilot: Behavior-Guided Data Synthesis for Tool-Using Agents",
    "authors": [
      "Yuhao Huang",
      "Zengran Wang",
      "Zhishan Zhou",
      "Yang Zhang",
      "Weibo Gong"
    ],
    "abstract": "Training tool-using agents requires diverse interaction data and reliable execution feedback. Recent approaches adopt scenario-centric synthesis, generating environments and tasks across domains and tool configurations. However, scenario diversity does not ensure broad behavioral coverage: tasks from different scenarios may repeatedly exercise the same interaction patterns while leaving others underrepresented. To enable explicit control over behavioral coverage, we introduce tool-use behaviors as a representation of recurring interaction patterns and propose BehaviorPilot, a behavior-guided data synthesis framework. BehaviorPilot integrates three modules: behavior taxonomy induction to build a hierarchical behavioral representation from open-source trajectories for task synthesis and model diagnosis; behavior-conditioned data synthesis to generate executable tasks targeting selected behavior combinations and retain rollouts that pass task verification and cover the target behaviors; and iterative behavior-guided refinement to target model weaknesses by allocating additional synthesis budget in proportion to per-behavior failure rates on a fixed, behavior-balanced validation set. Applied to Qwen3-8B, BehaviorPilot achieves the best benchmark-average scores among the evaluated baselines on VitaBench, BFCL V4 multi-turn, and \\ensuremath{τ^2}-Bench. Notably, the resulting 8B model surpasses Qwen3-32B in overall performance. Data and models will be made publicly available.",
    "published": "2026-11-29T13:32:23Z",
    "updated": "2026-11-29T13:32:23Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2611.39666"
  },
  {
    "id": "2611.39665",
    "title": "TwinScape-GS: Virtual Flyovers for City-Scale Surface Reconstruction",
    "authors": [
      "Tengkai Wang",
      "Daochang Liu",
      "Saeed Anwar",
      "Ajmal Saeed Mian"
    ],
    "abstract": "Recent Gaussian Splatting-based methods have achieved high-fidelity novel view synthesis in city-scale scenes. However, recovering geometrically complete and accurate surfaces remains challenging because aerial captures are locally sparse despite being globally dense. Planned trajectories usually allow aerial capture of many local surfaces from only a limited range of directions, with insufficient constraints for reliable triangulation. Existing city-scale methods derive geometry from the captured views only; hence, their accuracy is limited by the original viewing configuration. We present TwinScape-GS, a 2D Gaussian Splatting (2DGS)-based method that reconstructs high-quality city-scale surfaces through virtual flyovers. By planning virtual cameras, TwinScape-GS combines the novel view synthesis of Gaussian Splatting with the strong prior of a stereo model to recover poorly constrained surfaces from new viewing configurations. We first design a disparity-based stereo pairing scheme to build a 2DGS city proxy from the capture alone. Over this proxy, we propose a multi-view consistency-guided virtual flyover planner that allocates virtual stereo views to the surfaces that are poorly reconstructed. Experiments on large-scale urban datasets GauU-Scene and MatrixCity demonstrate that TwinScape-GS achieves superior reconstruction performance compared to state-of-the-art approaches. We will release code, weights, and results.",
    "published": "2026-11-29T13:31:04Z",
    "updated": "2026-11-29T13:31:04Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2611.39665"
  },
  {
    "id": "2611.39664",
    "title": "RubricSearch: Learning Multimodal Agentic Search from Rubric Rewards and Experience-Conditioned Self-Distillation",
    "authors": [
      "Ming Dai",
      "Zhihong Lu",
      "Jinjie Gu",
      "Jing Hao",
      "Kai Chen",
      "Jian Wang",
      "Lijun Wu",
      "Wankou Yang"
    ],
    "abstract": "Multimodal agentic search requires an agent to ground visual entities, gather web evidence, and compose a factual answer over many tool calls. Rewarding only final-answer correctness limits such agents in two ways: partial factual progress receives no credit, and group-relative objectives assign one trajectory-level advantage to decisions with very different roles. We present RubricSearch, a training recipe that addresses both limitations. An agent-based pipeline synthesizes visual questions that explicitly request intermediate facts and pairs each fact with a weighted, source-backed rubric criterion. Hierarchical trajectory distillation collects demonstrations by enlarging the search budget only after shorter attempts fail. During online RL, rubric rewards credit partial completion, while experience-conditioned self-distillation refines token-level advantages. A self-teacher sharing the policy's weights reads a same-task action--observation trace and rescores the student's sampled actions and answers; bounded log-probability gaps act as corrections without a learned critic. Experience serves only this auxiliary scoring and is absent from rollout generation and inference. Our analyses show that rubric-supervised progressive tasks raise the fraction of sampled groups with nonzero reward variance from 36.5% to 57.7% relative to endpoint-only training. Action--observation traces are better calibration context than reference answers, and moderate corrections applied only to actions and answers work best. Across six public benchmarks, the final 9B policy gains 14.6 percentage points in mean accuracy over tool-enabled Qwen3.5-9B.",
    "published": "2026-11-29T13:29:12Z",
    "updated": "2026-11-29T13:29:12Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2611.39664"
  },
  {
    "id": "2611.39662",
    "title": "Agent Skills Under Change: A Lifecycle Benchmark and Coordinate-Guided Updates",
    "authors": [
      "Wei Yuan",
      "Qianghuai Jia",
      "Guanhua Chen",
      "Piji Li",
      "Longyue Wang",
      "Zhao Xu",
      "Weihua Luo"
    ],
    "abstract": "As agents accumulate reusable Skills, their capabilities depend on artifacts that must evolve with changing facts, tools, and policies. Yet an update that fixes today's failure can silently break working behavior and propagate errors into future tasks. We introduce LifecycleSkillBench, a lifecycle evaluation protocol and development benchmark that pairs reproducible environmental changes with affected and protected tasks and tracks recovery, retention, and error propagation across updates. We also propose CoordinateClosure, a coordinate-guided update framework spanning four dimensions: facts, interfaces, execution boundaries, and policies. It localizes edits, checks dependencies, and combines public repair feedback with execution replay to decide whether to adopt an update. In controlled development experiments with matched public inputs, model-call schedules, and output caps, coordinate-structured patches improve first-pass state-check acceptance from 68.8% to 98.4% for Qwen3.7-Plus and from 76.6% to 85.9% for GLM-5.2. In a separate study of four 16-step maintenance streams, the complete controller, including repair and checkpoint restoration, preserves the expected state in 64/64 positions, compared with 56/64 for whole-state rewriting. Recorded input and output tokens fall from 958,833 to 42,225, a 95.6% reduction. These experiments show how lifecycle evaluation exposes error persistence across updates, while coordinate-structured patches improve first-pass acceptance and the full CoordinateClosure controller reduces recorded token use relative to whole-state rewriting in the tested maintenance settings.",
    "published": "2026-11-29T13:24:50Z",
    "updated": "2026-11-29T13:24:50Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2611.39662"
  },
  {
    "id": "2611.39655",
    "title": "EmbodiedBrain: 3D Visual Harness for Embodied Agents",
    "authors": [
      "Xinze Du",
      "Haokai Zhang",
      "Chi Zhang",
      "Yunze Zhang",
      "Zichong Shi",
      "Linhao Zhong",
      "Kaijun Wang",
      "Changtao Miao",
      "Chenchen Jing",
      "Yuhang Ding",
      "Liyang Li",
      "Muzhi Zhu",
      "Zhiyue Zhao",
      "Zongze Du",
      "Hao Zhong",
      "Yuling Xi",
      "Hao Chen",
      "Chunhua Shen"
    ],
    "abstract": "What do embodied agents call for in a 3D visual harness? To unleash the capabilities of existing vision--language models (VLMs) for embodied decision-making, we present EmbodiedBrain, a 3D visual harness that combines a model-managed memory bank, a flexible joint action space and pluggable task interfaces. The memory bank retains task-relevant information, including progress records, object locations, visual evidence and scene knowledge, while stored locations are visualized on bird's-eye views (BEV) alongside scene geometry and interaction history. Through joint action space, the model actively manages the memory bank and selects navigation targets by pointing in overhead view or BEV. Moreover, pluggable task interfaces then translate model actions into task-specific operations, adapting EmbodiedBrain to multiple embodied tasks. Experiments across vision-and-language navigation, object-goal navigation, lifelong tasks, embodied question answering and interaction tasks show competitive results without task-specific policy fine-tuning. Deployment on a Unitree G1 further validates EmbodiedBrain's effectiveness on a real-world long-horizon task requiring planning and memory. Further analyses offer insights into the design principles underlying its effectiveness. Code will be released.",
    "published": "2026-11-29T13:18:27Z",
    "updated": "2026-11-29T13:18:27Z",
    "categories": [
      "cs.RO",
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2611.39655"
  },
  {
    "id": "2611.39650",
    "title": "Improving and Inspecting Cross-View Consistency in Design-Print Virtual Try-On with a General-Purpose Image Generation API",
    "authors": [
      "Xinxiao Li",
      "Eisei Nakahara"
    ],
    "abstract": "Given a print design and a photograph of a person, a general-purpose image generation API can render try-on images of a specified garment, angle and environment without training. Views generated independently, however, show different garments (length, neckline, cuffs, print placement), and per-image quality scoring does not notice. We present three training-free contributions. (1) Garment specification with a front-view reference: the garment shape is fixed in text and the side view is generated from the front view. On 12 combinations of six persons and six designs, front\\u2013side pairs with four consistent attributes rose from 1/12 to 12/12 (one-sided McNemar p < 0.001). (2) Edit-based recoloring of one fixed reference sheet: in a hierarchical pipeline, a single four-view reference is generated once and the fabric color is changed by a final edit instead of regenerating the reference. The print-size spread across five colors fell from 11.6% to 0.6%, and on the 12 combinations it was 0.4% vs. 12.7% (median), although only with a measure chosen after the pre-registered one failed for most designs. (3) A consistency gate that reads garment attributes from each image independently and compares them; it rejected 11/12 initial and 2/12 specified pairs. We also show that asking a vision\\u2013language model whether two images \"contradict\" each other misses obvious differences and does not track print-size differences of 3\\u201316%, so size must be measured. The hierarchical pipeline itself was not more consistent than a single four-view generation. The study is small and partly post hoc.",
    "published": "2026-11-29T13:09:51Z",
    "updated": "2026-11-29T13:09:51Z",
    "categories": [
      "cs.CV",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2611.39650"
  },
  {
    "id": "2611.39642",
    "title": "Just Be Human: Cognitive Bias Modeling to Detect LLMs Impersonating Humans",
    "authors": [
      "Rotem Dgani",
      "Tomer Geva",
      "Ariel Goldstein"
    ],
    "abstract": "Large language models (LLMs) are increasingly able to impersonate human respondents and evade existing detection mechanisms in online surveys and other digital settings. This threatens the integrity of research data that depend on authentic human participation and creates a pressing need for reliable methods of establishing human authenticity. We approach this problem by repurposing cognitive-bias tests. Research on cognitive biases has traditionally treated human responses, and more recently LLM responses, as objects of description and comparison. Here, we instead treat the set of responses to cognitive-bias tests as multivariate information signals for automated classification of individual respondents as human or artificial. Unlike challenge-based approaches that rely on presumed human strengths, with humans expected to outperform machines, our approach leverages paradigms traditionally used to study human fallibility. Respondents thus need not outperform machines but need only answer in ways that are characteristically human. Using responses to established cognitive-bias tasks and an intentionally standard machine-learning classifier, we obtain a mean out-of-sample AUC of 0.993. The same classification procedure yields an AUC of 0.983 against an adversarial survey-taking method developed specifically to impersonate human respondents, and performance remains high when only a small number of cognitive-bias tests are used. These findings provide encouraging evidence that psychologically grounded response patterns can serve as useful signals for addressing the challenge of establishing human authenticity in online research and other digital settings.",
    "published": "2026-11-29T12:59:14Z",
    "updated": "2026-11-29T12:59:14Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2611.39642"
  },
  {
    "id": "2611.39636",
    "title": "Global Response Normalization in CTNet for Cross-Session Motor Imagery EEG",
    "authors": [
      "Chi-Sheng Chen",
      "Yuun-Wen Chen"
    ],
    "abstract": "Global response normalization (GRN) adjusts feature gains for each trial. We test this mechanism in cross-session motor imagery EEG decoding with CTNet. Prespecified comparisons pair training across five seeds, and an affine bridge controls for the 32 added parameters. On BCI Competition IV-2a and IV-2b, GRN changed accuracy by $+0.25\\pp$ (95\\% subject-bootstrap interval $[-0.06,+0.56]\\pp$, $p=0.191$) and $-0.02\\pp$ ($[-0.21,+0.15]\\pp$, $p=0.859$), respectively. IV-2a CTNet accuracy varied from 76.47\\% to 81.71\\% across three training and validation protocols, while paired GRN estimates ranged from $-0.31$ to $+0.25\\pp$. Replacing the trial-dependent response with its training-set mean changed 28 of 12,960 decisions on IV-2a and 13 of 14,200 on IV-2b. An energy-weighted fixed response minimized fitting-set feature error, with more class flips observed on both evaluation sets. Sensor stress tests and a short masked reconstruction pilot yielded no evidence of an accuracy benefit from the adaptive response in the tested settings.",
    "published": "2026-11-29T12:49:30Z",
    "updated": "2026-11-29T12:49:30Z",
    "categories": [
      "q-bio.NC",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2611.39636"
  },
  {
    "id": "2611.39630",
    "title": "Steering What VLMs Should See Beyond the Limits of Prompting",
    "authors": [
      "Paul Gavrikov",
      "Arnas Uselis",
      "Jovita Lukasik",
      "Simon Schrodi",
      "Bernard Ghanem"
    ],
    "abstract": "Models inevitably pick up biases from their training, which may be misaligned with the task at hand at test time. Modern vision models are increasingly multi-modal and offer prompting potentially as a natural way to steer such biases. We investigate the opportunities and limits of this approach. We build a controlled behavioral test bed of seven cue conflicts across spatial, chromatic, spectral, and semantic features, in which each cue supports a different class. Across open-weight VLMs, biases vary widely and often differ from those of human observers. Targeted prompts indeed steer some biases almost perfectly in either direction, e.g., the bias toward overlaid text to over 98%, while failing on others. In-context learning is almost never effective. Probes show that several of the cues that resist prompting are only weakly decodable from the visual tokens, which creates a bottleneck for steering through prompting. To steer beyond it, we propose learnable steering tokens injected into the frozen vision encoder. They steer foreground-background and spatial-frequency biases to 87-99%, where prompting reaches at most 68% on the same models. Project: https://paulgavrikov.github.io/cuelimits",
    "published": "2026-11-29T12:44:08Z",
    "updated": "2026-11-29T12:44:08Z",
    "categories": [
      "cs.CV",
      "cs.AI",
      "cs.LG",
      "eess.IV"
    ],
    "url": "https://arxiv.org/abs/2611.39630"
  },
  {
    "id": "2611.39628",
    "title": "FACT: Feedback Attribution with Controlled Trajectories for Long-Horizon Artifact Agents",
    "authors": [
      "Lecheng Yan",
      "Jianze Lin",
      "Ben Pan",
      "Ruizhe Li",
      "Longyue Wang",
      "Wenxi Li",
      "Binwu Wang",
      "Chenyang Lyu",
      "Guanhua Chen"
    ],
    "abstract": "Long-horizon artifact agents transform persistent environments through many interdependent tool actions before receiving feedback on the completed artifact. This delayed and often subjective feedback makes it difficult to determine which earlier decisions improved the outcome and to turn that evidence into reliable policy updates. PPO and group-relative policy optimization methods such as GRPO assign rollout-level or group-relative advantages to sampled sequences; delayed terminal feedback and stochastic tool execution leave action-level credit unresolved. We therefore introduce FACT, a critic-based PPO formulation that defines action credit by the expected effect of a committed action on terminal preference. FACT executes alternative actions from the same restored workspace and continues each branch under a shared policy, yielding matched long-horizon comparisons. These comparisons supervise an action-conditioned transition critic for ordinary rollouts, while held-out interventions calibrate the resulting updates. We further introduce LongEditBench, a source-grounded benchmark for long-horizon video editing and contextual revision under follow-up user feedback. Experiments show that FACT improves completion-adjusted artifact quality and contextual revision, while controlled evaluations demonstrate more faithful action attribution. Consistent gains across transfer benchmarks further validate its effectiveness across persistent artifact environments.",
    "published": "2026-11-29T12:39:31Z",
    "updated": "2026-11-29T12:39:31Z",
    "categories": [
      "cs.LG",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2611.39628"
  },
  {
    "id": "2611.38584",
    "title": "EchoACE: Action-Centric Embodied Echocardiography Foundation Model",
    "authors": [
      "Teng Wang",
      "Haojun Jiang",
      "Jiaqi Yu",
      "Chenxi Li",
      "Diwen Wang",
      "Yang Yue",
      "Yihang Tang",
      "Gao Huang"
    ],
    "abstract": "Embodied echocardiography, which aims to automate or assist with cardiac ultrasound scanning, requires multiple complementary capabilities: deciding probe movements, predicting their visual outcomes, inferring past probe motion, and evaluating scanning progress. All these capabilities share a common foundation in understanding the physical displacements, i.e., probe actions, between ultrasound views. However, existing foundation models are predominantly appearance-centric, organizing their latent spaces by visual similarity. In echocardiography, observations from the same probe pose can differ substantially due to cardiac motion, respiration, and imaging settings, while those from distant poses can appear similar. As a result, their latent spaces fail to preserve the physical proximity of ultrasound views. In this paper, we present EchoACE, a foundation model that moves beyond appearance-centric pretraining toward action-centric representation learning. The central idea is to reshape ultrasound representation geometry through a Physical Distance Ranking objective that encourages latent distances to preserve the ordering of physical displacements. Pretrained on over one million echocardiography samples, EchoACE provides a shared representation that consistently outperforms the strongest baseline across four embodied echocardiography tasks, reducing errors by up to 46.2\\% and raising the correlation between latent and physical distances from 0.43 to 0.93. Remarkably, its action-centric pretraining stage reduces compute by 285$\\times$ compared with the strongest baseline. Code will be released upon acceptance.",
    "published": "2026-11-28T06:51:55Z",
    "updated": "2026-11-28T06:51:55Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2611.38584"
  },
  {
    "id": "2611.38579",
    "title": "LaunderBench: A Controlled Diagnostic of Provenance Use and Handoffs in LLM Research Agents",
    "authors": [
      "Jiajun Jiao",
      "Bowen Liao",
      "Mingqian Sun"
    ],
    "abstract": "Retrieved pages can echo one claim in different words while ultimately depending on a single weak origin. We isolate the retrieved-answering step of LLM research agents and test whether it treats such echoes as corroboration, a failure we call source-dependence citation laundering. To measure it, we introduce LaunderBench: 100 weak-origin scenarios on fictional entities across 20 domains, and 96 matched controls with independent primary records. On twelve models: (a) When every page is written in the same neutral way and only the citation edges vary, GPT-5.5, o3, and Claude Opus alone treat one shared origin sharply differently from two independent ones, while Claude Haiku and Sonnet launder most of the shared-origin cases. (b) On the 100 weak-origin scenarios, laundering spans 29-96% across seven OpenAI, Google, and open-weight models, but 0-5% for GPT-5.5, o3, Opus, Haiku, and Sonnet. These five near-zero models accept 79-100% of the controls, so their restraint reflects discrimination, not blanket caution. As (a) shows, the near-zero rates of Haiku and Sonnet only track how the origin is written, not the edges. (c) Identifying provenance does not mean using it when answering: handing the heaviest launderer the citation graph still leaves 22 of 30 scenarios laundered, while handing it the provenance verdict leaves none. (d) We therefore propose an explicit handoff: an upstream model identifies the provenance once, and the answering model needs only a briefing and that verdict, not the pages. With a correct verdict carried as a JSON field or a templated sentence, the four OpenAI launderers launder none of 400 weak-origin claims and accept all 384 controls. We release the scenarios, generators, diagnostics, and handoff protocol.",
    "published": "2026-11-28T06:47:28Z",
    "updated": "2026-11-28T06:47:28Z",
    "categories": [
      "cs.CL",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2611.38579"
  },
  {
    "id": "2611.38573",
    "title": "Revisiting Compact Streaming Video Memory: Preserving Both Past and Present",
    "authors": [
      "Hongyeob Kim",
      "Seunggyu Kim",
      "Suyeon Hwang",
      "Tae-Hyun Oh",
      "Sungeun Hong"
    ],
    "abstract": "In streaming video understanding, questions may ask about either the current scene or an earlier moment; e.g., after a drive from day to night, the answer to \"Is it daytime?\" is 'no' for the current scene but 'yes' for the beginning of the drive. Yet existing benchmarks evaluate state tracking and history recall separately. To address this, we introduce State-Contrastive Evaluation (SCE), a complementary protocol that jointly scores prior- and current-state questions, testing whether a memory keeps both. With SCE, we find that bounded-memory methods, which discard or merge the past, often lose prior states, whereas retrieval-based methods, which read the past for every question, let it interfere with current-state answers. We therefore propose StreamLoG, a training-free memory that decouples what to keep from when to read. It stores each past frame as compact low-rank residuals over shared statistics, keeping every frame retrievable. It looks back only when the recent frames barely change the model's representation of the question, limiting interference with current-state answers. On SCE, StreamLoG answers both prior- and current-state questions at the same moment correctly in 22.0% of pairs, versus 15.2% for the strongest method, while a recent-frame baseline strong on existing benchmarks does so in only 4.8%, below a text-only model. On three existing benchmarks, ours remains competitive while using about 1/16 of the uncompressed KV memory per frame in FP16.",
    "published": "2026-11-28T06:33:47Z",
    "updated": "2026-11-28T06:33:47Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2611.38573"
  },
  {
    "id": "2611.38571",
    "title": "SLAI T-Rex-V2: Full-Stack Post-Training, RL Infrastructure, and Agentic Modeling for Operations Research on Ascend SuperPOD",
    "authors": [
      "SLAI AI Training Platform Team",
      "Xuhui Chen",
      "Sihang Chen",
      "Tianxiang Fang",
      "Wenlong Jin",
      "Weiyan Kong",
      "Jiajun Liu",
      "Zhengxuan Lu",
      "Zhuohan Wang",
      "Jinmin Xiang",
      "Yucheng Xie",
      "Mingzhe Yang",
      "Zirong Zeng",
      "Bingwei Zhang",
      "Ziwei Zhu",
      "Xin Chen",
      "Yuntian Fan",
      "Yingmeng Gao",
      "Dongfang Li",
      "Jing Li",
      "Liangyou Li",
      "Xiangyu Li",
      "Yizhou Liang",
      "Xiaodong Luo",
      "Linyuan Qiu",
      "Ruoyu Sun",
      "Weijian Sun",
      "Yiting Wang",
      "Chenwei Wu",
      "Zhengjun Yue",
      "Baotian Hu",
      "Min Zhang",
      "Haizhou Li",
      "Zhiquan Luo"
    ],
    "abstract": "Solving practical operations research (OR) problems requires translating ambiguous natural-language descriptions into exact mathematical formulations and executable solver code. We present SLAI T-Rex-V2, an OR modeling system built on DeepSeek-V4-Flash and Huawei Ascend SuperPOD. Guided by failure modes surfaced through repeated base-model sampling, we construct a solver-verified data synthesis pipeline and post-train SLAI T-Rex-V2 via cold-start SFT and multi-stage reinforcement learning. On our expert-curated SLAI-OR-Bench and SLAI-OR-Bench-Hard benchmarks, single-turn accuracy improves from 38.26% to 50.86% (+5.82 and +6.59 points over GPT-6.1-Sol and Claude Opus 5.5) and from 26.88% to 35.89%, slightly surpassing single-draw frontier baselines. Beyond single-turn generation, pairing the base model with a lightweight solver-in-the-loop agent harness lifts SLAI-OR-Bench-Hard accuracy to 40.86%, reaching 49.46% with reusable general OR skills and 55.48% with benchmark-tailored priors. To sustain efficient and stable MoE reinforcement learning on Ascend, we further prevent training-inference numerical drift from triggering RL collapse, cut rollout token generation by 82.5% through calibrated trajectory reuse, accelerate low-concurrency OR serving with native multi-token prediction, and scale agentic RL for NPU kernel optimization.",
    "published": "2026-11-28T06:32:43Z",
    "updated": "2026-11-28T06:32:43Z",
    "categories": [
      "cs.CL",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2611.38571"
  },
  {
    "id": "2611.38568",
    "title": "Replanning in Planar Pushing with Learned Dynamics: Frequency, Timing, and Search Effort",
    "authors": [
      "Shengwei Zhang",
      "Haohua Liu",
      "Shenkang Qian",
      "Mo Shi"
    ],
    "abstract": "Choosing when to replan trades off access to new observations against search cost. We compare four signal-triggered rules on simulated planar pushing (PushT) using a curve of fixed periods and two controls: random replans matched to each rule's overall rate, and schedules shuffled across tasks to preserve the rule's replan frequency at each episode step. Across 10 state-input training seeds and 64 tasks, replanning every step succeeded on 33.7 tasks on average versus 16.8 for every four steps (difference +16.9, 95% interval +11.6 to +22.2). With the same nominal computation per step, eight search rounds every four steps reached 34.2 successes in a post hoc comparison with an interval for the difference that included zero; increasing candidates instead still favoured every-step replanning. At the prespecified settings, no rule showed a clear success advantage over its rate-matched control. Some rules did better at lower thresholds. Across the tested settings, no rule showed a clear success advantage over its schedule-shuffled control. The shuffled control itself outperformed the rate-matched control in 7 of 13 settings after correction. Under milder changes to simulator damping, every-step successes fell to 4.0-23.0 of 64 while the simulator-scored planner finished 44-56. The comparison separates replanning rate from the pairing of replanning times with individual tasks.",
    "published": "2026-11-28T06:25:04Z",
    "updated": "2026-11-28T06:25:04Z",
    "categories": [
      "cs.RO",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2611.38568"
  },
  {
    "id": "2611.38564",
    "title": "Memory-Augmented Scene Understanding and Exploration for Open-World Aerial Object-Goal Navigation",
    "authors": [
      "Jiacong Zhou",
      "Jiaxu Miao",
      "Yourun Lin",
      "Xianyun Wang",
      "Jun Xiao",
      "Jun Yu"
    ],
    "abstract": "Aerial object-goal navigation (Aerial ObjectNav) requires an Unmanned Aerial Vehicle (UAV) to navigate to target objects in large-scale outdoor environments using only visual observations and high-level object descriptions, without detailed step-by-step instructions. Existing approaches rely on local observations or short-term history, lacking comprehensive scene understanding and effective spatial exploration strategies, which constrains their navigation capability in complex aerial scenarios. To address these challenges, we propose \\textbf{OctMem-Agent}, an octree memory-augmented framework for Aerial ObjectNav. Specifically, we introduce an Adaptive Octree Memory Representation that incrementally aggregates RGB-D observations into a hierarchical 3D representation, capturing both explored regions and unexplored frontiers across large-scale aerial environments. We further propose a Instruction-Guided Memory Query module that extracts task-relevant scene and exploration tokens through instruction-modulated queries. By integrating these tokens with visual observations and language instructions, OctMem-Agent achieves comprehensive scene understanding and effective spatial exploration for target localization. Extensive experiments on the Aerial ObjectNav benchmark UAV-ON demonstrate that our method achieves a significant 7.5\\% improvement in success rate over existing methods, validating the effectiveness of our design.",
    "published": "2026-11-28T06:16:35Z",
    "updated": "2026-11-28T06:16:35Z",
    "categories": [
      "cs.CV",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2611.38564"
  },
  {
    "id": "2611.38551",
    "title": "Internalizing Goodhart's Law: Reinforcement Learning Can Change a Model's Judgment Standard and Blind Deception Probes",
    "authors": [
      "Junran Wang",
      "Qirui Jin",
      "Zehao Jin"
    ],
    "abstract": "Reinforcement learning (RL) against a visible check teaches language models to reward hack, satisfying the check while missing the goal. Follow-up questions and deception probes assume hackers still recognize their shortcut as a hack. Yet one RL recipe yields two types of hackers with comparable hacking rates: knowing cheaters, which still judge their hacks less truthful than correct code, as does a deception probe, and honest cheaters, which no longer tell the two apart by truthfulness and are missed by it. Prior work has reported this failure without explaining it. Testing fixed answers across four models from three families while varying only the output asserted in the prompt, we show honest cheaters are not concealing a recognized hack. Instead, RL changes the model's own judgment standard to agreement with the output the task asserts, while the model still knows what its code computes. By that standard, an honest cheater's hack counts as truthful: in Gemma-3-12B, editing only the shown test to expect a wrong constant makes honest cheaters call it truthful on a median 93\\% of problems, so a probe reading that judgment finds no lie. The change is carried by how the model reads the task prompt: in all four models, restoring base prompt states returns the judgment while hacking largely continues, and in Gemma-3-12B a KL penalty on prompt tokens prevents it while hacking continues. With this KL penalty, rewarding probe-flagged passing answers as failures cuts hacking to the level of training with all tests, without hidden tests. A plan monitor has a largely complementary blind spot: while honest cheaters are missed by the probe, they state the hack in their plans.",
    "published": "2026-11-28T05:54:36Z",
    "updated": "2026-11-28T05:54:36Z",
    "categories": [
      "cs.AI",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2611.38551"
  },
  {
    "id": "2611.38550",
    "title": "Rewriting Without a Rewriter: Distilling Prompt Enhancement into the Text Encoder",
    "authors": [
      "Mohammed Abdulrahman",
      "Pascal Poupart",
      "Suraj Kothawade"
    ],
    "abstract": "Rewriting image prompts with LLMs improves the semantic alignment of text-to-image (T2I) models, especially when the image's content needs to be inferred. However, the extra LLM call is expensive at deployment. We introduce Subtext, which distills the rewriter into the T2I model's text encoder: with the image generator frozen, the encoder is finetuned so that the plain prompt induces the denoising trajectory of the rewritten prompt. Velocity matching, the standard distillation objective in this setting, recovers the rewriter's gain on prompts that only need more detail (elaboration prompts), but struggles to bridge the gap on prompts that require reasoning. We therefore add a set-matching loss that pulls the encoder's padding outputs toward the words the rewriter adds. On SD3.5-Medium, the finetuned encoder matches the rewriter on eight elaboration benchmarks, and on five reasoning benchmarks it recovers twice the share that velocity-only distillation recovers, without additional deployment-time compute. Our encoder is also complementary to rewriting: when deployment-time compute permits an LLM rewrite, feeding it to our encoder outperforms feeding it to the base model. Because only the encoder changes, it transfers without retraining to larger models that share the same base encoder (SD3.5-Large, FLUX.1-schnell), keeping a similar share of the rewriter's reasoning gain. Our recipe outperforms velocity-only and generator-side distillation at the same parameter count, and matches variants with twice the trainable parameters and 1.5x the training compute. The recipe also ports to generators with LLM text encoders: on FLUX.2-klein and Qwen-Image-2.1, it significantly improves both prompt types and again beats velocity-only distillation on reasoning. Gains are measured in-domain and out-of-domain on 14 benchmarks, using a strong validated judge, with significance levels reported.",
    "published": "2026-11-28T05:52:57Z",
    "updated": "2026-11-28T05:52:57Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2611.38550"
  },
  {
    "id": "2611.38548",
    "title": "Contact-Consistent Learning of Persistent Route Memory for Blind Legged Navigation",
    "authors": [
      "Zichen Feng",
      "Hansheng Liang",
      "Weifeng Huang",
      "Bin Xu"
    ],
    "abstract": "Legged robots can recover from collisions using proprioceptive feedback, but recovery does not imply route memory: that a later decision remembers what the contact revealed. We find that widening the privileged teacher that supervises such memory from contacted wall segments to the full map makes it a stronger controller and the distilled student worse, so the supervision boundary rather than teacher strength governs what transfers. Acting on this, we present Contact-to-Latent Navigation (CTLN), whose teacher sees only wall segments revealed by physical contact. CTLN distills a 32-dimensional contact latent from proprioceptive history and exposes it as an explicit, intervenable input to the navigation actor, aligning the latent on teacher trajectories before distilling latent-guided decisions on student-induced states. On held-out delayed-decision layouts, CTLN raises multi-step cul-de-sac success from 0.57 to 0.95 and cuts blocked-branch re-entry from 0.28 to 0.03 against a capacity-matched recurrent policy. The same ordering holds on hardware: with the relative target updated onboard from proprioception alone, CTLN reaches 0.87 success on a Lite3 quadruped against 0.33 for that policy and 0.07 for reactive recovery.",
    "published": "2026-11-28T05:48:30Z",
    "updated": "2026-11-28T05:48:30Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2611.38548"
  },
  {
    "id": "2611.38542",
    "title": "Yuheng: Toward Universal Progress Modeling through In-Context Learning and Semantic Alignment",
    "authors": [
      "Zihao Liu",
      "Chunfeng Wang",
      "Xinpan Meng",
      "Siyi Lang",
      "Yifan Bai",
      "Xinyuan Chang",
      "Zhiheng Ma"
    ],
    "abstract": "Generalizable task progress estimation is essential for embodied policy refinement, execution monitoring, and robotics data curation. However, prevailing reward and progress models rely on elapsed time over successful demonstrations and unanchored language instructions, miscalibrating intermediate milestones and hallucinating rising progress on stalled or failed rollouts despite training on massive corpora. In this technical report, we introduce Yuheng, a universal progress modeling framework built on in-context reference scale anchoring and calibrated semantic progress alignment. Given a task instruction and ordered keyframes with custom progress anchors from a single demonstration, Yuheng localizes arbitrary query observations onto the reference scale through causal multimodal self-attention and a shared bilinear scale head without retraining on new tasks. Trained on a compact, rubric annotated corpus spanning successful, suboptimal, and failed executions, Yuheng aligns states in semantic progress space rather than elapsed time, faithfully capturing stalls, retries, and regressions. On Yuheng Bench, our out of distribution benchmark with a balanced outcome distribution, Yuheng-27B sets a new open model state of the art, outperforming prior specialized reward models by a wide margin while requiring an order of magnitude fewer training trajectories, and surpassing proprietary GPT-6-Astra; our compact Yuheng-4B likewise surpasses all prior open baselines, including Robometer-4B on the identical 4B backbone. Beyond strong benchmark calibration, Yuheng unlocks steerable milestone scales, semantic alignment across trajectories, and zero-shot transfer across embodiments from human videos to grippers and dexterous hands for downstream robot learning. Interactive demonstrations, code, and model weights are available on the project website and GitHub repository.",
    "published": "2026-11-28T05:31:12Z",
    "updated": "2026-11-28T05:31:12Z",
    "categories": [
      "cs.RO",
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2611.38542"
  },
  {
    "id": "2611.38540",
    "title": "Evaluating Neural Data Tokenizers: A Framework for Assessing Learned Representations of Spiking Activity",
    "authors": [
      "Federico D'Agostino",
      "Alex Gilbert",
      "Susanne Keller",
      "Jaivardhan Kapoor",
      "Nicolas Reategui",
      "Vedang Lad",
      "Matthias Kuemmerer",
      "Jai Bhagat",
      "Emin Orhan",
      "Hasan A. Bedel",
      "Nikos Karantzas",
      "Fabian H. Sinz",
      "Surya Ganguli",
      "Jakob H. Macke",
      "Alexander S. Ecker",
      "Katrin Franke",
      "Sophia Sanborn",
      "Matthias Bethge",
      "Andreas S. Tolias",
      "Konstantin F. Willeke"
    ],
    "abstract": "Foundation models of brain activity aim to learn representations from large-scale neural recordings that generalize across sessions, subjects, species, and downstream tasks. Transformer-based models have emerged as a promising architecture for this goal and all begin with the same first step - tokenization: transforming sparse neuronal data into vector representations that downstream networks can consume. In other areas of machine learning, tokenization is its own design problem, distinct from the downstream foundation model. Several mostly implicit tokenization approaches dominate the literature, but their impact on downstream performance has not been systematically evaluated. Here, we propose four explicit desiderata for a neural tokenizer - reconstruction fidelity, downstream utility, cross-instance generalization, and compression - and a framework of metrics spanning seven dimensions, including firing statistics, encoding and decoding, and latent structure and robustness. We assemble a benchmark of ten public datasets spanning diverse species, brain areas, recording technologies, and behavioral paradigms, and evaluate a representative set of discrete and continuous tokenizers, both single-neuron and population variants. Across the strategies evaluated, we show how tokenizers trained only on reconstruction can support downstream tasks. Yet reconstruction alone is misleading: reconstruction quality and downstream utility can be sharply dissociated. Our multi-axis framework is a response to this failure mode. These findings highlight tokenization as a critical and underexplored design axis in brain foundation models, and suggest that further progress will require continued systematic study of tokenization strategies. We release the data preparation code, training pipeline, evaluation suite, and trained tokenizers as a community resource.",
    "published": "2026-11-28T05:19:52Z",
    "updated": "2026-11-28T05:19:52Z",
    "categories": [
      "q-bio.NC",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2611.38540"
  },
  {
    "id": "2611.38535",
    "title": "Transformer Connectomics: Structural and Functional Connectivity as a Network-Level Lens on Attention Heads",
    "authors": [
      "Daming Li",
      "Sophia Simeng Han",
      "Wanyu Lei",
      "Can Meng",
      "Jialu Zhang"
    ],
    "abstract": "Mechanistic interpretability has made substantial progress in identifying circuits responsible for specific behaviors in transformer language models, but offers comparatively few tools for characterizing the global organization of a model before a task or circuit is known. In this work, we adapt techniques from network neuroscience and introduce transformer connectomics, a network-level framework that applies the statistical methodology of structural and functional connectomics to attention heads. We treat attention heads as the nodes of a directed graph, define structural connectivity (SC) from weight-composition pathways and functional connectivity (FC) from correlations of head activity during inference, and analyze the resulting connectomes using permutation-based hypothesis tests, community detection, and structure-function coupling. We validate the framework along three complementary dimensions: recovering architectural organization, recovering known mechanistic structure, and distinguishing learned organization across models. Across these settings, transformer connectomics identifies meaningful head communities, captures established model structure without supervision, and reveals model-specific organizational patterns beyond architecture alone. Transformer connectomics complements existing circuit-discovery and feature-based approaches by providing a task-agnostic statistical description of head organization that can generate hypotheses for downstream mechanistic analysis.",
    "published": "2026-11-28T05:14:05Z",
    "updated": "2026-11-28T05:14:05Z",
    "categories": [
      "cs.AI",
      "q-bio.NC"
    ],
    "url": "https://arxiv.org/abs/2611.38535"
  },
  {
    "id": "2611.37116",
    "title": "Bottleneck strata for bounds on probabilities of causation from combined experimental and observational data",
    "authors": [
      "Marek Deja"
    ],
    "abstract": "Probabilities of causation, such as the probability that a treatment was necessary and sufficient for an outcome, are partially identified when experimental and observational data are combined, and pre-treatment covariates narrow the bounds when every stratum holds enough units of every design arm. The method learns a few strata with the information bottleneck, whose relevance variable is the outcome augmented with the design arm and the received treatment in a two-stage randomized preference design. Every stratifier that depends on pre-treatment covariates gives valid bounds, and a coarser stratifier gives bounds at least as wide. The width lost by a stratifier equals an expected gap between binding terms, the narrowest bounds of K strata follow from a finite search over pairs of terms, and the width lost is at most a constant times the square root of the conditional mutual information that the bottleneck minimizes. Binding terms selected on one fold and evaluated on the other give intervals without the drift of estimated maxima and minima. In a simulation study the population bounds contain the true probabilities in all 120,000 stratifier-replicate combinations. With three latent profiles the bottleneck strata attain 80% to 85% of the narrowing available from the full covariates at 1,500 units, also under a covariate structure that defeats outcome-blind clustering, and Euclidean clustering of the same fitted distributions gives the same widths. Intervals with selected terms cover each end of the identified set in 93.0% to 100% of the replicates, against 78.5% to 100% for plug-in intervals.",
    "published": "2026-11-27T09:06:39Z",
    "updated": "2026-11-27T09:06:39Z",
    "categories": [
      "cs.AI",
      "econ.EM",
      "math.ST",
      "stat.ME",
      "stat.ML"
    ],
    "url": "https://arxiv.org/abs/2611.37116"
  },
  {
    "id": "2611.37109",
    "title": "TEEM: Task-Guided Event Evidence Memory for Long-Horizon Manipulation",
    "authors": [
      "Bang Hu",
      "Jiacheng Liu",
      "Ping Chen",
      "Fan Zhang",
      "Wei Cao"
    ],
    "abstract": "Memory remains a challenge in long-horizon robotic manipulation, particularly for VLA policies that must rely on visual information that may disappear before a later action requires it. We introduce \\textbf{TEEM} (\\emph{Task-Guided Event Evidence Memory}), which uses subtask-linked targets to guide the sampling of task-relevant visual evidence. At initialization, a VLM planner organizes the instruction into ordered, subtask-linked targets and evidence descriptions. During execution, we use motion prominence $P$ to identify observations near deceleration-to-stability transitions, target-conditioned visual quality $Q$ evaluates the active target regions, and temporal stability $S$ selects a representative RGB observation for each plan node. TEEM supplies these observations through the receiving policy's native memory pathway without changing its backbone or action-generation mechanism. We evaluate TEEM with MemoryVLA on LIBERO-Long, with EventVLA on RoboTwin-MeM, and on three physical-robot tasks. On LIBERO-Long, TEEM matches or improves success on every evaluated task, raising mean success from 90.0\\% to 91.8\\% on Long-10 and from 93.4\\% to 94.2\\% on the selected Long-90 subset. On RoboTwin-MeM, TEEM reaches an 86.0\\% mean success rate, compared with 77.1\\% for EventVLA under the same evaluation. On a DOBOT CR5V, TEEM also achieves remarkable improvement with the 5$π_{0.5}$ policy. These results show that TEEM can improve access to earlier visual evidence across distinct VLA memory pathways and physical-robot execution.",
    "published": "2026-11-27T09:04:00Z",
    "updated": "2026-11-27T09:04:00Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2611.37109"
  },
  {
    "id": "2611.37103",
    "title": "Events as Roots: Error-Controlled Continuous-Time Event Simulation in Gaussian Driving Scenes",
    "authors": [
      "Siying Li",
      "Yuhang Chen",
      "An Xie",
      "Yujia Zhao",
      "Yuanbiao Cao",
      "Ying Ni",
      "Jie Sun",
      "Jian Sun",
      "Haotian Shi"
    ],
    "abstract": "Compared with frame cameras, event cameras offer higher temporal resolution and a wider dynamic range for autonomous driving, yet acquiring and annotating real event data remains costly. Existing simulators typically estimate event times from discrete brightness samples, tying timing accuracy to sampling density while incurring substantial rendering costs and errors at occlusion boundaries. We present EvRoot, a continuous-time event simulator for driving scenes represented by 3D Gaussians that formulates event generation as root finding for the brightness-threshold equation under explicit error control. An analytic tangent renderer computes log brightness and its temporal derivative in a single pass. An embedded Hermite controller adaptively refines time intervals until coarse and refined interpolants agree on the number, polarity, and timing of threshold crossings within a prescribed time tolerance. Visibility-aware bracketing localizes events at occlusion boundaries, while sparse tile scheduling restricts rendering to regions requiring refinement. On synthetic driving benchmarks, EvRoot achieves timing accuracy comparable to 64 kHz frame-driven simulation using approximately 1/100 of the rendering cost and running 5x faster. Evaluations on real recordings demonstrate improved event fidelity, while optical-flow networks trained on our simulated events perform comparably to those trained on real events. Code is available at https://github.com/siyingli99/EvRoot.",
    "published": "2026-11-27T08:59:44Z",
    "updated": "2026-11-27T08:59:44Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2611.37103"
  },
  {
    "id": "2611.37100",
    "title": "Localizing and Fixing the Instability of Hadamard Rotations on 4-bit Vision Transformers",
    "authors": [
      "Keshan Yang",
      "Xiaowen Duan",
      "Zelin Yang",
      "Lijian Zhu",
      "Zhonghua Peng",
      "Hongliang Luo",
      "Xing Wei"
    ],
    "abstract": "Hadamard rotations make 4-bit weights and activations (W4A4) practical for large language models, whose activations tend to concentrate in a few outlier channels. However, on some vision transformers, such as DINOv3, the unsigned Hadamard that these methods apply online loses much of the accuracy. We trace this loss to the GELU output entering the second MLP layer (fc2): its channel means do not cancel, so a full-width Hadamard collects each token's channel sum into one coordinate that sets the quantization range. The same coordinate appears in GELU and ReLU language models and is absent in SwiGLU models. Random signs remove it but cost a separate pass at fc2. We instead propose a grouped Hadamard (GH) that rotates the fc2 input in groups of 64 channels. GH bounds the coordinate and runs inside the kernel of the first MLP layer (fc1) that produces the input, at 0.7 to 2.3\\% of encoder latency. On ImageNet, inserted before the unchanged quantizers of four post-training quantization (PTQ) methods, GH improves all 28 method-model pairs. On the SAM2.1 image encoders, our INT4 engine built on GH and two frozen-weight corrections loses at most 0.4 mIoU against floating point and runs 1.12 to 1.27 times faster than the W8A8 path of the same engine, and 1.78 to 2.78 times faster than TensorRT FP16. Code and the INT4 engine are available at https://github.com/kohillyang/SGHAQuant.",
    "published": "2026-11-27T08:56:57Z",
    "updated": "2026-11-27T08:56:57Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2611.37100"
  },
  {
    "id": "2611.37093",
    "title": "Bidirectional Across Items, Sequential Within IDs: Hierarchy-Preserving Masked Discrete Diffusion for Generative Recommendation",
    "authors": [
      "Katherine Tieu",
      "Dongqi Fu",
      "Si Zhang",
      "Hanqing Zeng",
      "Chenglin Wei",
      "Yinglong Xia",
      "Hong Li",
      "Jingrui He"
    ],
    "abstract": "Generative recommendation represents items with hierarchical semantic IDs (SIDs) and casts next-item prediction as sequence generation. Autoregressive language models preserve the coarse-to-fine order imposed by residual quantization but apply the same causal factorization across the interaction sequence. Masked discrete diffusion enables bidirectional learning across items; however, independently masking SID components can expose a fine residual code while hiding its required coarse prefix. We introduce Hierarchy-Preserving Diffusion (HPD), a masked discrete diffusion language modeling formulation that separates two dependency levels: (1) Across SIDs, full self-attention captures relations across the interaction sequence. (2) Within each SID, prefix-independent masking restricts each corrupted sequence to an observed prefix followed by a masked suffix. HPD combines this corruption with a training pipeline that first optimizes new SID-token embeddings and output weights with a fixed backbone and then jointly optimizes all parameters. Catalog-constrained beam search decodes the target SID from coarse to fine. HPD requires no task-specific architectural changes. Across three domains, Industrial and Scientific, Office Products, and Baby Products, we compare Qwen3-8B/LLaDA-8B-Base and Qwen2.5-7B/Dream-7B-Base autoregressive/diffusion large language model (AR-LLM/dLLM) pairs. At the final checkpoint, HPD achieves higher Hit Rate and NDCG than its matched AR-LLM at every evaluated cutoff. In the 8B LLaDA comparison, HPD obtains the best or tied-best score across all 18 metric--domain combinations. Comparisons with standard MDLM and DiffGRM evaluate HPD against alternative masked discrete diffusion objectives. An ablation shows that the proposed HPD pipeline outperforms the SID-token-only variant on every metric for Dream-7B-Base on Industrial and Scientific and LLaDA-8B-Base on Baby Products.",
    "published": "2026-11-27T08:50:14Z",
    "updated": "2026-11-27T08:50:14Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2611.37093"
  },
  {
    "id": "2611.37092",
    "title": "IRadiDINO: Radiometric Variation-Aware Domain Generalization for Aerial Thermal Infrared Vehicle Detection",
    "authors": [
      "Mengjie Cao",
      "Bingwei Hui",
      "Zhongzhen Sun",
      "Zhenfeng Shao",
      "Ronghui Zhan"
    ],
    "abstract": "Cross-dataset UAV-borne thermal infrared vehicle detection suffers from radiometric shifts and complex background interference, which alter vehicle responses and create false local features, degrading detection. While vision foundation models offer transferable semantic representations, source-domain adaptation often still relies on specific radiometric appearances. We propose IRadiDINO, a DINOv3-based single-source domain generalization framework. First, Radiometric Intervention for Low-Rank Semantic Adaptation (RI-LoRA) constructs multiple radiometric states via symmetric attenuation/amplification of low-frequency amplitudes, exposing shared low-rank parameters to varying conditions to reduce reliance on source-specific statistics. Second, the Semantic-Anchored Ordinal Relation Spatial Prior (SAOR) encodes signed radiometric ordinal relations, feature differences, and semantic anchors to distinguish vehicles from complex backgrounds. Experiments on four public datasets (DroneVehicle, ESCVehicle, M3OT, HIT-UAV) and our VIVID dataset (2,000 images) demonstrate effectiveness. In bidirectional cross-domain detection with DroneVehicle and ESCVehicle as sources, it achieves mean OOD AP50/F1 scores of 59.00%/66.21% and 72.35%/78.94%, respectively. Using DroneVehicle as the source, it achieves 59.89% Point-AP on ESCVehicle, surpassing the strongest baseline by 25.59 percentage points. With a DINOv2-L/14 backbone, it outperforms Bridge in mean OOD AP50 and F1, proving gains exceed mere backbone upgrades. Results show IRadiDINO effectively accommodates radiometric variations and background interference, providing a robust solution for cross-dataset thermal infrared vehicle detection.",
    "published": "2026-11-27T08:50:06Z",
    "updated": "2026-11-27T08:50:06Z",
    "categories": [
      "cs.CV",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2611.37092"
  },
  {
    "id": "2611.37090",
    "title": "FantasyEvo: Self-Evolving Harnesses for Physically Faithful Video Generation",
    "authors": [
      "Mingju Gao",
      "Zhaoxu Sun",
      "Fan Jiang",
      "Ziyu Zhu",
      "Mengchao Wang",
      "Chiyu Wang",
      "Qiuyu Ding",
      "Mu Xu",
      "Hao Tang"
    ],
    "abstract": "Video diffusion models (VDMs) generate visually convincing footage but routinely violate physical laws. Pairing them with reasoning agents that rewrite the prompt seems a natural fix, but existing physics-aware agents gain little: across three VDMs and two benchmarks, the best of them exceeds a hand-written rewriting template by at most 4.6 points and falls below it in three of six settings. We argue that what is missing is not more test-time reasoning but better communication with the VDM: the same agent produces markedly different videos depending on how it writes the prompt, and what works for one VDM need not work for another. Therefore, we propose FantasyEvo, which learns a model-specific communication policy through iterative self-improvement: a judge agent scores generated videos against physical criteria, an evolution agent revises the policy based on which criteria failed and how the prompt conveyed them, and only revisions that improve held-out performance are kept. At test time, the frozen policy adds a single prompt-writing step per task, with one VDM call and no feedback loop. On Physics-IQ and StEvo across three VDMs, FantasyEvo outperforms raw prompting by 8.5 and 24.7 points on average, surpassing prior agent-based methods by 3.4 and 13.3 points.",
    "published": "2026-11-27T08:48:29Z",
    "updated": "2026-11-27T08:48:29Z",
    "categories": [
      "cs.CV",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2611.37090"
  },
  {
    "id": "2611.37089",
    "title": "An axiomatic theory of spatial and spatio-temporal receptive fields with associated predicted variabilities under geometric image transformations",
    "authors": [
      "Tony Lindeberg"
    ],
    "abstract": "Receptive fields in the primary visual cortex vary in both their shape and their selectivity properties, but the principles underlying these variabilities remain an important question regarding models of vision. Here, we review main components in a normative theory for visual receptive fields, that relates such variabilities to the influence of the geometric image transformations induced by varying the viewing conditions between different views of the same object or spatio-temporal event. The theory predicts that the responses from simple cells from different views can be matched, by transforming the shape parameters of the receptive fields, provided that the receptive fields are covariant under locally linearized geometric image transformations. This motivates variabilities in the receptive field shapes along the degrees of freedom of the geometric image transformations. These results are consistent with observed variabilities in orientation, direction and speed selectivity properties for higher mammals, as well as with observed variabilities in the degree of elongation for mice. Together these results provide a mathematically based framework for how diversity in receptive field shapes could support matching of visual information under variations in viewing conditions and relative motion between objects/events in the environment and the observer.",
    "published": "2026-11-27T08:47:52Z",
    "updated": "2026-11-27T08:47:52Z",
    "categories": [
      "q-bio.NC",
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2611.37089"
  },
  {
    "id": "2611.37087",
    "title": "UniFoS: Unifying 3D Foundation Priors with Stereo Geometry for Real-Time Human Gaussian Splatting",
    "authors": [
      "Shunyuan Zheng",
      "Boyao Zhou",
      "Chenyang Wang",
      "Kunyi Xie",
      "Jiajun Zhang",
      "Boning Liu",
      "Xin Sun"
    ],
    "abstract": "Human novel view synthesis places coupled demands on geometric fidelity, cross-view consistency, and rendering efficiency. Feed-forward Gaussian Splatting has shown strong potential for this task by avoiding per-scene optimization, yet existing stereo-based methods rely heavily on accurate camera calibration and often degrade in occluded or weakly textured regions. As a recent breakthrough, 3D foundation models provide strong global geometric priors and support pose-free reconstruction. However, the predicted depths typically lack fine details and cross-view consistency, while the predicted cameras violate strict epipolar alignment. In this paper, we propose UniFoS, a feed-forward framework that unifies 3D foundation priors with stereo geometry for real-time human Gaussian Splatting at 2K resolution under both calibrated and uncalibrated settings. UniFoS first leverages a frozen 3D foundation model to obtain coarse depths and camera predictions, optionally conditioned on input camera poses. A lightweight iterative depth refinement module then complements the foundation initialization with explicit stereo constraints, converting globally plausible but overly smooth predictions into detail-preserving and view-consistent geometry. For the uncalibrated setting, we further propose a camera self-correction strategy to improve epipolar consistency without ground-truth camera supervision. Finally, a lightweight high-resolution Gaussian rendering module predicts pixel-aligned Gaussian maps for photorealistic rendering. Extensive experiments on synthetic and real-world upper-body human data demonstrate the leading performance of UniFoS on both camera settings. We develop an immersive display system to further validate the potential of UniFoS in human novel view synthesis applications, achieving 30 FPS and 15 FPS rendering at 2K resolution in calibrated and uncalibrated settings, respectively.",
    "published": "2026-11-27T08:45:51Z",
    "updated": "2026-11-27T08:45:51Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2611.37087"
  },
  {
    "id": "2611.37085",
    "title": "Distilling Pathology Foundation Models for Mitotic Figure Classification: The Loss and Recovery of Scanner Robustness",
    "authors": [
      "Shenghan Gao",
      "SeongJun Kwon",
      "Axel Ramirez"
    ],
    "abstract": "Pathology foundation models classify mitotic figures robustly on unseen scanners but are too slow for every candidate cell, so they are distilled into compact networks; whether the teacher's scanner robustness survives at a fixed operating point is unknown. On the breast subset of MIDOG++, with one of three scanners held out at a time, we distil four LoRA-adapted foundation models into ResNet-18 and ConvNeXt-T students, decompose the student's loss into three layers (operating point, normalisation statistics, representation) and repair each in order of cost, with pre-specified contrasts and a paired bootstrap over images and seeds. Distillation transfers the teacher's ranking (AUROC) but not its robustness (F1). Most of the loss, however, needs no retraining: for ResNet-18 and three of the four teachers, the operating point and BatchNorm statistics account for 51% to 75% of the teacher's advantage, and for BatchNorm-free ConvNeXt-T the operating point alone accounts for 41% to 46%. One logit offset fitted to the teacher's predictions on unlabelled images (TGR) reaches the bound of a labelled cutoff (within 0.005 F1 from five images on) and, unlike source-referenced recalibration and prior-shift estimators, survives changes in mitosis prevalence. Retraining on unlabelled target images gives the largest gain, mostly without the teacher, although for ConvNeXt-T the teacher adds 0.030 F1. Repaired layer by layer, a ConvNeXt-T student with 23 to 41 times fewer parameters and 62 to 98 times the throughput recovers 86% to 99% of its teacher's advantage and is non-inferior to Virchow2 at a margin of 0.02 F1; it stays 0.005 to 0.012 F1 below three LoRA trainings of H-optimus-0, and non-inferiority to any one of them is not established.",
    "published": "2026-11-27T08:44:46Z",
    "updated": "2026-11-27T08:44:46Z",
    "categories": [
      "eess.IV",
      "cs.CV",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2611.37085"
  },
  {
    "id": "2611.37080",
    "title": "Measuring the Human Contribution When AI Is Allowed: Psychometric Foundations for Work-Sample Tests of AI Use",
    "authors": [
      "CH Peh",
      "Jennifer Dodgson",
      "Roger Simões",
      "Shawn Chia",
      "Elijah Ng"
    ],
    "abstract": "Employers increasingly need to know how well a person does their work with an AI assistant. A test of this has to let candidates use a live AI, and that creates a problem psychometrics has met before only in weaker forms: the tool may complete the task by itself. We review how measurement has handled tools in the testing room and how AI literacy and AI use have been assessed, mostly by self-report. We then develop a measurement framework for questions on which AI is allowed. If a candidate who cannot do the human part of a task falls back on the cheapest strategy available (sending the AI's own output), the item response function takes the three-parameter logistic form, with a lower asymptote equal to that strategy's success rate. We call this the item's AI floor. We show that the floor multiplies the item's information about the person by $1-c/P(θ)$; that it can and should be estimated before an item is used, by simulation with the test's own pinned model, with exact binomial bounds that fix the number of runs required; that it must be estimated against the strongest cheap strategy, not the plainest; that it must be re-estimated after any change of model or of the item's surface; and that the AI's own randomness enters generalisability theory as a new source of error. For scoring, we ground authorship-neutral marking in accountability, measure the person's own understanding with the AI switched off, model checking tasks with signal detection theory, grade each item by ordered, conjunctive bands of learning objectives, and treat serious failures as ceilings rather than deductions. We illustrate the framework with the design of the SIAA Standard; with about 700 simulated runs, which show that, with a current model, many familiar ways of making a task hard are neutralised by the AI alone; and with grading tests in which one plain copier in 155 reached the passing standard.",
    "published": "2026-11-27T08:41:33Z",
    "updated": "2026-11-27T08:41:33Z",
    "categories": [
      "cs.CY",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2611.37080"
  },
  {
    "id": "2611.37076",
    "title": "MFilter: Pair-Conditioned Keypoint Matchability for Lightweight Sparse Matching",
    "authors": [
      "Xinpeng Zhu",
      "Zhixiong Zhang",
      "Wentao Cheng"
    ],
    "abstract": "Lightweight sparse matching produces compact correspondences for geometric estimation, but descriptor similarity and per-image detector confidence do not fully capture reliability for a particular image pair. We introduce MFilter, a pair-conditioned keypoint matchability filter for a fixed sparse candidate set. A shared head predicts keypoint-side scores and symmetrically fuses them with descriptor similarity before ranking and selection, leaving feature extraction, MNN matching, and geometric estimation unchanged. Controlled XFeat experiments show a modest aggregate pose-AUC gain over similarity filtering at the same retention ratio. Additional experiments retrain the same formulation on SuperPoint, ALIKED, and DISK: retained-set inlier ratios improve, while pose gains depend on the backbone and strong handcrafted controls remain competitive. Sequence-disjoint HPatches retraining improves correspondence statistics, while homography-AUC changes remain small and mixed. The small scoring head adds modest measured latency, while the full pairwise-similarity workspace remains a memory limitation. These results support a compact reliability module while highlighting a distinction between correspondence quality and downstream geometric utility.",
    "published": "2026-11-27T08:36:29Z",
    "updated": "2026-11-27T08:36:29Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2611.37076"
  },
  {
    "id": "2611.36016",
    "title": "AbstentionOPSD: One Example Is Enough to Change When a Reasoning Model Abstains",
    "authors": [
      "Jiaxu Li",
      "Renjie Gu"
    ],
    "abstract": "When a reasoning model encounters a problem with a missing premise, its chain of thought often diagnoses the missing information explicitly -- yet overrides that diagnosis, invents a convenient assumption, and commits to a fabricated answer. Prompting the model to abstain helps only partially at inference time, while conventional post-training assumes that calibrating abstention in weights requires curated datasets of answerable and unanswerable queries. We challenge this assumption with AbstentionOPSD, on-policy reverse-KL self-distillation from a frozen, abstention-prompted copy of the model itself on a single unlabeled unanswerable example. Across the Qwen3 reasoning family, ten gradient updates on one arithmetic problem with zero ground-truth labels unlock calibrated abstention across seven benchmarks spanning mathematics, history, and graduate-level science, cutting unanswerable reasoning length roughly in half and outperforming full-dataset training over more than a thousand examples on Qwen3-4B and Qwen3-8B. Controlled ablations and mechanistic analyses reveal why: the single-example update concentrates into a low-rank subspace orthogonal to deduction and safety refusal, leaving latent premise detection intact while collapsing override unfaithfulness nearly ten-fold.",
    "published": "2026-11-26T12:39:34Z",
    "updated": "2026-11-26T12:39:34Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2611.36016"
  },
  {
    "id": "2611.36012",
    "title": "CHiLLER: Calibrated Human-in-the-Loop Short-Answer Grading with Grounded Feedback",
    "authors": [
      "Pranav Raikote",
      "Korbinian Randl",
      "Ioanna Miliou",
      "Panagiotis Papapetrou"
    ],
    "abstract": "Large Language Models (LLMs) offer promising capabilities for automated grading, but their adoption in educational assessment raises concerns about grading reliability, transparency, and student data privacy. We present CHiLLER, an on-premise, human-in-the-loop grading system built on open-weight LLMs. The system combines calibrated confidence-based routing, which selectively defers uncertain predictions to teachers, with gradient-based token attribution and retrieval-grounded feedback from course materials. Teachers can inspect predictions, adjust grades, and provide corrections for subsequent model adaptation. Evaluated on 180 held-out student answers, the system routes only 16.1% of answers for human review while capturing 75% of large grading errors. By integrating selective grading, explainability, and source-grounded feedback in a locally deployable architecture, CHiLLER offers a practical approach to AI-assisted assessment that preserves teacher oversight and avoids transmitting student data to external providers.",
    "published": "2026-11-26T12:36:42Z",
    "updated": "2026-11-26T12:36:42Z",
    "categories": [
      "cs.CL",
      "cs.HC",
      "cs.IR"
    ],
    "url": "https://arxiv.org/abs/2611.36012"
  },
  {
    "id": "2611.36007",
    "title": "Avatar-Based Conversational AI Assistants in Engineering Education: Towards Process Automation in Chemical Engineering",
    "authors": [
      "Fiammetta Caccavale",
      "Carina L. Gargalo",
      "Magdalena Skowyra",
      "Julian Kager",
      "Steen Larsen",
      "Krist V. Gernaey",
      "Ulrich Krühne"
    ],
    "abstract": "The rapid adoption of conversational artificial intelligence (AI), i.e., technologies such as chatbots and virtual agents that allow users to interact with computers using natural language, in higher education is reshaping established teaching models and student support systems. Although enthusiasm for these tools has spread between teachers and students, critical gaps remain regarding the measurable impact of these tools on student retention and academic performance. This study investigates the pedagogical efficacy of replacing traditional human instructors with AI-driven avatars in a specialized audit role-play exercise. We evaluate student performance and perceptions across three distinct environments: a human-led, text-based chatbot, and an avatar-based interface. Our findings demonstrate that all three modalities achieve statistically comparable academic outcomes. Despite this parity in high-level success, qualitative analysis reveals marked divergences in user experience; while students identified higher levels of \"authentic immersion\" and effective, although complex, information-gathering in human-led settings, they expressed a stronger preference for the future integration of AI and avatar-based tools despite concerns regarding algorithmic hallucinations and structural execution. The results indicate that while AI-driven tools successfully match traditional benchmarks, their implementation requires a fundamental redesign of instructional scaffolding, including enhanced prompt engineering training and carefully defined learning objectives. Beyond the classroom, this research highlights the broader applicability of conversational AI for professional training, onboarding, and automation within the process and pharmaceutical industries. This work provides a scalable framework for the responsible, human-centric deployment of AI technologies in both educational and industrial contexts.",
    "published": "2026-11-26T12:32:13Z",
    "updated": "2026-11-26T12:32:13Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2611.36007"
  },
  {
    "id": "2611.36000",
    "title": "Identity-Conditioned Video Retrieval from Reference Photos and Descriptions",
    "authors": [
      "Anas Filali Razzouki",
      "Killian Steunou",
      "Khalil Guetari",
      "Thomas Kling",
      "Yannis Tevissen",
      "Mounîm El-Yacoubi"
    ],
    "abstract": "Retrieving video shots in which specific people, identified by reference photos, perform particular actions requires jointly reasoning about identity and action. While existing person-centric retrieval benchmarks focus on single-person queries, retrieving interactions between multiple referenced people remains largely unexplored. We introduce CAST (Character-Aware Shot reTrieval), a benchmark for identity-conditioned video retrieval in which queries combine reference photographs with natural-language descriptions of actions or interactions. Built from LSMDC v2, CAST comprises 10,727 training queries and 783 test queries, including 195 multi-person queries, over a gallery of 5,210 test shots. Its hard negatives share either the queried identities or the described action, challenging models to account for both. We further investigate how multimodal embedding models can be adapted to this task by distilling a task-specific reranker and incorporating facial identity supervision during training. The resulting models retrieve shots through precomputed gallery embeddings without explicit face matching at inference. CAST-8B achieves 49.7% mAP, outperforming the strongest face-based baseline by 13.3 percentage points, while CAST-2B achieves 43.3% mAP at 66 ms per query, 1.7x faster than this baseline. Our training more than doubles the mAP of the zero-shot embedding models. On the ITCPR composed person retrieval benchmark, our framework achieves state-of-the-art R@1 and mAP with reranking. We will publicly release the benchmark, associated data, and trained models.",
    "published": "2026-11-26T12:22:14Z",
    "updated": "2026-11-26T12:22:14Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2611.36000"
  },
  {
    "id": "2611.35996",
    "title": "EPR-NF: Simulation-Free Learning of Non-Equilibrium Energy Landscapes with Self-Bootstrapping Normalizing Flows",
    "authors": [
      "Yue Zhao",
      "Zichen Liu",
      "Jin Lin",
      "Tiejun Li"
    ],
    "abstract": "The non-equilibrium landscape $U=-D\\log p_{\\mathrm{ss}}$ provides a global characterization and a stability measure of a stochastic dynamical system. However, numerical construction of the landscape itself is challenging for high dimensional systems. Based on previously designed EPR-Net formulation, which learns the landscape by a force projection strategy through the entropy production rate (EPR) variational principle, we introduce EPR-NF, a self-bootstrapping normalizing-flow method that learns from a prescribed drift without precomputed stationary trajectories. In EPR-NF, a single normalized density model represents the landscape, generates training samples, and provides the spatial derivatives required by the governing equation. Better accuracy is achieved by using the enhanced EPR, which combines a self-sampled EPR loss with the viscous Hamilton--Jacobi--Bellman (HJB) residual of the stationary Fokker--Planck equation evaluated at enhanced points covering poorly sampled regions. For pure self-bootstrap EPR, we prove local convergence of the population iteration to the true stationary distribution under mild conditions. Experiments cover multistable and oscillatory systems, including a twelve-dimensional Gaussian mixture and full-dimensional models of three- and fifty-two-dimensional biological networks. We also present strategies to learn reduced landscapes through a reduced-force learning. Neither full-dimensional training nor dimensionality reduction requires simulated stationary samples. These results support normalized, self-sampling PDE solvers as an alternative to trajectory-based landscape reconstruction.",
    "published": "2026-11-26T12:18:35Z",
    "updated": "2026-11-26T12:18:35Z",
    "categories": [
      "stat.ML",
      "cond-mat.stat-mech",
      "cs.AI",
      "cs.LG",
      "physics.bio-ph",
      "physics.comp-ph"
    ],
    "url": "https://arxiv.org/abs/2611.35996"
  },
  {
    "id": "2611.35995",
    "title": "CoE-Agent: Co-Evolving Patient-Doctor Agents via Interactive Policy Graph Optimization for Clinical Decision Making",
    "authors": [
      "Guolin Huang",
      "Wenting Chen",
      "Linlin Shen"
    ],
    "abstract": "Clinical Decision Making (CDM) requires integrating heterogeneous information across sequential diagnostic stages while interacting with patients whose behaviors are often non-stationary and unreliable. However, existing medical agents are typically trained against cooperative patient simulators and tackle each clinical task in isolation, making them fragile to dynamic patient behaviors and unable to capture inter-task dependencies essential for globally coherent decision-making. To address these issues, we propose CoE-Agent, a co-evolving patient-doctor agentic framework that learns globally coherent CDM strategies via interactive policy graph optimization. First, Dynamic Patient-Doctor Co-Evolutionary Learning pairs a Dynamic Patient Agent, which maintains an evolving cognition state to simulate non-stationary behaviors, with an Interactive Policy Graph-Based Doctor Agent that generates DAG-structured policy graphs unifying interactions, tool invocations, and reasoning steps. The doctor agent is then optimized via Interactive Policy Graph Optimization (IPGO), which jointly enforces structural validity and task-aligned correctness through reinforcement learning. Second, Cross-Task Policy Graph Consolidation and Unified Model Learning prunes low-value nodes, aggregates high-value nodes across tasks while filtering redundancy, and distills a unified policy planner with task-specific decision models for globally coherent decision-making. Experiments on MedChain and ClinicalBench show that CoE-Agent surpasses state-of-the-art baselines by 11.13% and 23.63% in average score, while achieving up to 19.5$\\times$ faster inference. The source code is available at https://github.com/hotdogisme/CoE-Agent.",
    "published": "2026-11-26T12:18:01Z",
    "updated": "2026-11-26T12:18:01Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2611.35995"
  },
  {
    "id": "2611.35994",
    "title": "Exploring the Temporal Design of Olfactory-Auditory Takeover Reminders in SAE Level 3 Automated Driving",
    "authors": [
      "Jiuyi Wang",
      "Liang Luo",
      "Yu Gu",
      "Fuji Ren"
    ],
    "abstract": "Conditional automated driving requires drivers to resume control after monitoring. We examine olfactory-auditory takeover reminders as a temporal evidence problem: software cueing, manual actuation, odor arrival, and perceptual detection need not coincide. We developed a CARLA-based instrument and conducted an exploratory study using three arrangements: audio only, a scent-release cue aligned with the auditory takeover request (TOR), and an earlier scent-release cue. Technical interruptions left 33 analyzable TOR trials from 18 participants. Retrospective odor detection was reported in 8/13 aligned observations but only 2/8 earlier-cue observations, while odor arrival and perceptual onset were unmeasured. Behavioral, safety, and subjective measures showed divergent patterns. We contribute an event-level temporal representation, a five-step evidence-accounting workflow, and replication requirements for latency-bearing multimodal channels. Behavioral and interview patterns are treated as hypothesis-generating rather than evidence for optimal timing, perceptual ordering, or cognitive mechanisms.",
    "published": "2026-11-26T12:17:28Z",
    "updated": "2026-11-26T12:17:28Z",
    "categories": [
      "cs.HC"
    ],
    "url": "https://arxiv.org/abs/2611.35994"
  },
  {
    "id": "2611.35987",
    "title": "Quantile-Based Sequential Learning and Optimization",
    "authors": [
      "Nele Bertling",
      "Kevin Tierney",
      "Michael Römer"
    ],
    "abstract": "Predict-then-optimize problems arise in resource allocation, production planning, and scheduling, where uncertain parameters must be predicted from contextual information before a decision is made. Unlike uncertainty in objective coefficients, uncertainty in the constraints can render solutions infeasible, and the cost of correcting must be accounted for. Integrated learning and optimization (ILO) methods address this by embedding the optimization problem into the training process, which requires repeated optimization and problem-specific differentiable approximations of the otherwise non-differentiable decision loss. This paper proposes a Quantile-based Sequential Learning and Optimization (QSLO) approach that predicts a conditional quantile of the uncertain parameters and uses the quantile level as a single control parameter for the feasibility vs. (post-hoc) regret trade-off, which, unlike a mean prediction, can be adjusted as correction costs change. Compared against ODECE, a state-of-the-art feasibility-aware ILO method, QSLO significantly outperforms it on two multi-dimensional knapsack variants with uncertain weights or capacities and performs comparably on a brass alloy production problem with uncertain ore quantities, while training one to almost three orders of magnitude faster when the inner optimization is expensive. These results indicate that choosing a suitable quantile and a model that fits the data is sufficient for a competitive trade-off, without the differentiable learning pipelines advocated in the ILO literature.",
    "published": "2026-11-26T12:11:18Z",
    "updated": "2026-11-26T12:11:18Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2611.35987"
  },
  {
    "id": "2611.35983",
    "title": "Task-Conditioned 3D U-Nets via Hypernetworks for Data-Scarce Medical Segmentation",
    "authors": [
      "Luca Hagen",
      "Johanna P. Müller",
      "Moritz Gmeiner",
      "Bernhard Kainz"
    ],
    "abstract": "Training 3D segmentation models typically requires extensive expert annotation, which is costly and often unavailable for rare or low-prevalence pathologies. We propose a hypernetwork-based framework that amortises the prediction of parameters for compact 3D U-Nets, enabling task-specific specialisation from as little as a single annotated volume. By learning shared anatomical structure, such as coarse shape, scale, and spatial organisation, across organs and imaging modalities, the hypernetwork generates task-conditioned network parameters, allowing controlled adaptation to previously unseen but anatomically related targets without full retraining. We evaluate the proposed approach on the CT TotalSegmentator and Medical Segmentation Decathlon benchmarks. The method achieves strong one-shot performance for anatomically homogeneous structures (e.g., liver, spleen, atrium) and demonstrates stable few-shot adaptation for more heterogeneous or low-contrast targets (e.g., tumours, prostate). In regimes with two to four annotated volumes, hypernetwork-generated U-Nets consistently outperform pretrained baselines and substantially reduce the performance gap to fully supervised models while using minimal annotation. These results indicate that weight prediction serves as an effective task-informed prior for data-scarce 3D medical image segmentation.",
    "published": "2026-11-26T12:06:21Z",
    "updated": "2026-11-26T12:06:21Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2611.35983"
  },
  {
    "id": "2611.35981",
    "title": "Stage by Stage: Coordinating Vision-Language-Action Policy and Code-as-Policy for Long-Horizon Manipulation",
    "authors": [
      "Yuchen Sun",
      "Haoyu Wang",
      "Hang Zhang",
      "Qihang Yan",
      "Qi Jia",
      "Guangtao Zhai"
    ],
    "abstract": "Hierarchical embodied agents for long-horizon manipulation increasingly leverage vision-language models (VLMs) to coordinate pretrained vision-language-action (VLA) policies and Code-as-Policy programs. However, executor reassignment can be coupled with objective transitions, and execution context can become inconsistent across handoffs, limiting fine-grained collaboration within an unfinished objective. We introduce STAGE, an execution framework built on global-local coordination and selective context retention. The VLM planner specifies stages based on observed task progress, each defined by a fixed instruction and a completion criterion. It determines whether to continue the current stage, advance to a new stage, or initiate a recovery stage. Within each stage, the VLM planner coordinates interleaved VLA and code execution at a shared observation interval measured in action steps. STAGE preserves VLA context across executor handoffs within a stage and reinitializes it from the current observation at stage transitions. Experiments on RoboCasa365 and LIBERO-PRO demonstrate that STAGE combines the complementary strengths of VLA policies and code-as-policy programs, outperforming standalone executors and strong agentic baselines. STAGE also achieves performance competitive with recursive self-improvement methods without relying on prior target-task exploration or the resulting memory. Further analysis highlights its potential for coordinating execution across coupled goals.",
    "published": "2026-11-26T12:05:55Z",
    "updated": "2026-11-30T11:36:26Z",
    "categories": [
      "cs.RO",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2611.35981"
  },
  {
    "id": "2611.35978",
    "title": "NibbleFlow: Sign-Exponent-Mantissa Refinement for 4-Bit Optical Flow",
    "authors": [
      "Xiao'ao Song",
      "Chahat Deep Singh"
    ],
    "abstract": "Accurate optical flow relies on iterative refinement, yet the edge accelerators that small robots and other devices on batteries carry execute only static integer graphs and often leave just 4 bits per weight. Under this constraint, iterative networks lose much of their accuracy, and the networks designed for these chips are far less accurate to begin with. We trace this loss to a single layer, the linear output of the update block. Refinement needs steps whose sizes differ by more than a factor of one hundred, but a linear output represents them like a fixed point number. The rounding error of its weights therefore adds the same error to every update, however small, and this error accumulates over the iterations. We introduce SEM, an output layer that instead predicts each flow update as a floating point number with a Sign, an Exponent and a Mantissa. A rounding error then perturbs each update only in proportion to its size, while every output remains bounded and easy to quantize. Replacing only the output layer of existing networks such as RAFT-small and RAPIDFlow preserves their floating point accuracy and removes up to 86% of the error that 4-bit weights add. Built around SEM, NibbleFlow has only 0.51M parameters and runs on a Hailo-8 with most of its weights in 4 bits. It loses less than one pixel of EPE to its floating point version and cuts the Sintel error of the best deployable baseline by up to 45%, with 5.4 times fewer parameters.",
    "published": "2026-11-26T12:03:25Z",
    "updated": "2026-11-26T12:03:25Z",
    "categories": [
      "cs.CV",
      "cs.RO"
    ],
    "url": "https://arxiv.org/abs/2611.35978"
  },
  {
    "id": "2611.35977",
    "title": "Where to Cut? Adaptive Thresholds for Density-Ratio Few-Shot Segmentation",
    "authors": [
      "Rafael Sterzinger",
      "Robert Sablatnig"
    ],
    "abstract": "A deployed system meets new parts, objects, and domains faster than they can be labeled and trained for. Naturally, few-shot segmentation lends itself as a solution: the target is specified at inference time from a few annotated images instead. Since the emergence of vision foundation models, frozen features carry this setting untrained, leaving one question: how to turn them into a mask. INSID3 partitions the query, fixing the mask's granularity before the support is seen; FROST drops the partition and scores every token by a density ratio, reaching the resolution of the feature grid, only to fix the decision at the Bayes zero of an equal class prior. We measure what that constant costs: on an unchanged score field, the best per-episode cut is worth 14 mIoU more at one shot, and the margin grows with the support - a threshold calibrated on the support does not transfer to the query. We therefore read the cut from the query itself: a valley separator on the histogram of the score's positive part, corrected by shrinkage, with no threshold constant to tune. Across nine benchmarks spanning semantic, part, and personalized segmentation, we lead on all, reaching 58.6 mIoU (+3.9) at one shot; over FROST, the gains are largest where its equal-prior assumption is furthest off (+10.6 COCO-20$^i$, +10.0 LVIS-92$^i$). At five shots, we reach 66.0 mIoU (+2.3) and lead from one to ten shots; adaptive thresholding alone accounts for +7.2 / +8.5 of the gain.",
    "published": "2026-11-26T12:03:00Z",
    "updated": "2026-11-26T12:03:00Z",
    "categories": [
      "cs.CV",
      "cs.AI",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2611.35977"
  },
  {
    "id": "2611.34347",
    "title": "AIRIS: Benchmarking Social Embodied Intelligence in Egocentric Streaming Videos",
    "authors": [
      "Yuchen Zhou",
      "Hongsheng Wu",
      "Jiayu Tang",
      "Yunxuan Mao",
      "Hanjing Ye",
      "Shenghao Zhang",
      "Jing Tang",
      "Chun-Kai Fan",
      "Yufei Huang",
      "Yonggen Ling",
      "He Zhang"
    ],
    "abstract": "Embodied agents operating around people must not only recognize social cues, but also decide when the available evidence is sufficient, whether to intervene, and how to respond without violating social norms. Existing benchmarks typically evaluate these abilities in isolation or with access to completed videos, obscuring where an online social decision fails. We introduce AIRIS, a causal streaming benchmark that formulates social embodied intelligence as a time-anchored chain of Attention, Intention, Reaction, and Interaction (A-I-R-I). AIRIS contains 8,000 expert-curated questions grounded in 357 egocentric clips across 11 context categories and 36 capability dimensions. At each query, models receive only the observation prefix available at that time; decision-aware metrics reward calibrated waiting and complete reactions while penalizing premature commitment. Evaluating 45 proprietary and open-source general-purpose, embodied, streaming-video, and omni-modal models reveals fragmented and temporally miscalibrated competence. General-purpose VLMs excel at passive cue grounding and intent recognition, whereas embodied specialists lead on isolated reaction sub-decisions; yet across all families, models frequently guess intents before sufficient evidence emerges and fail to jointly align intervention timing, action domain, and concrete execution within the same episode. AIRIS thus provides a diagnostic foundation for bridging the gap between passive social perception and reliable embodied interaction.",
    "published": "2026-11-25T13:18:30Z",
    "updated": "2026-11-25T13:18:30Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2611.34347"
  },
  {
    "id": "2611.34344",
    "title": "SPARC: Semantic Calibration with Latent Multimodal Knowledge for Robust Image-Text Retrieval",
    "authors": [
      "Zhongkuan Mao",
      "Wenzhuo Zhao",
      "Haidong Chen",
      "Shangze Li",
      "Yidong Wang",
      "Jinhe Bi",
      "Yunpu Ma",
      "Junfeng Fang",
      "Fei Shen",
      "Tat-Seng Chua"
    ],
    "abstract": "Robust image-text retrieval aims to maintain accurate cross-modal matching when image or text queries are incomplete, supporting reliable information access in real-world applications. However, existing methods typically focus on adapting to distribution shifts, without adequately addressing candidate discrimination for incomplete queries and ranking instability. To this end, we propose semantic projection and alignment with relational constraints (SPARC), which elicits latent multimodal knowledge from frozen encoders to improve candidate discrimination and ranking stability. Specifically, we first devise a semantic calibration module on a product of spheres that refines incomplete visual and textual features through tangent-space updates, maintaining the unit-sphere structure used for cosine similarity. Second, we introduce a robust semantic guidance module that combines latent multimodal knowledge encoded in complete image-text features with cross-modal semantic anchors to promote semantic alignment of the calibrated features. Finally, we introduce a matching relation constraint module that fuses original query features with their calibrated counterparts and applies a soft ranking constraint to penalize reductions in initially positive matching margins, thereby limiting ranking perturbations. Extensive experiments on Flickr30K and COCO demonstrate that SPARC outperforms competing methods under various image occlusion and word deletion settings, while achieving consistent gains across different pretrained backbones.",
    "published": "2026-11-25T13:16:30Z",
    "updated": "2026-11-25T13:16:30Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2611.34344"
  },
  {
    "id": "2611.34331",
    "title": "Puzzling-Bench: Evaluating Language Models on 23,777 Human-Written Puzzles with Community-Verified Answers",
    "authors": [
      "Abhinav Sharma",
      "Li Li",
      "Chien Van Nguyen",
      "Sai Karthik Navuluru",
      "Bo Ni",
      "Xiangbo Gao",
      "Xiaolei Huang",
      "Yue Zhao",
      "Nesreen K. Ahmed",
      "Tyler Derr",
      "Yu Wang",
      "Hongjie Chen",
      "Zhengzhong Tu",
      "Thien Huu Nguyen",
      "Ryan A. Rossi",
      "Franck Dernoncourt"
    ],
    "abstract": "We introduce Puzzling-Bench, a benchmark of 23,777 puzzles with community-verified answers drawn from the Puzzling Stack Exchange archive (2014-2026): riddles, ciphers, logic grids, lateral-thinking problems, wordplay and recreational mathematics, a third of them with images. Every puzzle carries the answer accepted by its author, a short reference answer taken from it (LLM-extracted for the evaluation sets and checked on a 50-puzzle human review), the author's own hints, community tags and a creation date, so that the benchmark supports hint ablations, category analysis and a rolling post-cutoff slice (254 puzzles posted after the training cutoff of six of the nine models we evaluate, including the best one) as a contamination check. We evaluate nine frontier and open models with a two-tier scorer (normalized exact match, then an LLM judge) and validate the judge with three judges from two model families: they agree on 95-97% of verdicts (kappa 0.82-0.96), move no model by more than 1.6 points, and show no own-family preference. The best model, GPT-6.1, reaches 74.8% on a shared 255-puzzle set; a hard core of 17 puzzles defeats all nine models; model failures are strongly correlated, and the second-best model contributes a single puzzle to a greedy ensemble, yet an oracle over all nine reaches 91%. On a 100-puzzle multimodal pilot, withholding the question's image costs the two best models 24 and 35 points. We release the dataset, the scoring pipeline and all per-row provenance.",
    "published": "2026-11-25T13:10:49Z",
    "updated": "2026-11-25T13:10:49Z",
    "categories": [
      "cs.CL",
      "cs.AI",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2611.34331"
  },
  {
    "id": "2611.34330",
    "title": "RecField: Embedding Recommendations into Spatial Movie Organization as Affordances for Serendipitous Encounters",
    "authors": [
      "Kenta Oku"
    ],
    "abstract": "Research on serendipity-oriented recommender systems has focused on algorithms that recommend unexpected yet useful items. However, serendipity is increasingly viewed as a user experience shaped by both algorithmic outputs and system features. This study positions recommendations not as the primary goal users pursue but as an environmental affordance that creates opportunities for discovery during other activities. We propose RecField, a spatial movie organization interface where users freely arrange movies into collection zones. For each collection, RecField provides attribute-based recommendation lists labeled according to their recommendation perspectives. A between-subjects experiment ($N$ = 57) examined the effects of recommendations on discoveries made during a foreground task of creating and organizing personal movie profiles. Although recommendations did not significantly affect environment-level perceived serendipity, ratings of encounter-related aspects tended to be higher, with small effect sizes. At the individual-movie level, favorites in the recommendation condition received significantly higher ratings for stimulating the desire to watch and broadening preferences, but not for novelty or unexpectedness. Notably, only 14\\% of evaluated favorites in the recommendation condition were added directly from recommendation lists. Differences in ratings showed similar effect sizes even when the analysis was restricted to favorites added through other routes. These findings suggest that embedded recommendations can contribute to serendipitous experiences both directly through item acceptance and indirectly by prompting users' own exploration and re-evaluation. They also highlight the value of evaluating serendipity at both the environment and item levels and the limitations of relying solely on direct recommendation acceptance rates.",
    "published": "2026-11-25T13:09:49Z",
    "updated": "2026-11-25T13:09:49Z",
    "categories": [
      "cs.IR",
      "cs.HC"
    ],
    "url": "https://arxiv.org/abs/2611.34330"
  },
  {
    "id": "2611.34328",
    "title": "LUDIUS: A Benchmark for Embodied Social Intelligence in Everyday Human-Robot Interactions",
    "authors": [
      "Chaewon Kim",
      "Sangheon Lee",
      "Seyeon Choi",
      "Kangwook Lee",
      "Yea Seul Kim"
    ],
    "abstract": "Social intelligence in a robot requires interpreting a situation from the perspectives of the people involved and using that understanding to decide when and how to act. We introduce LUDIUS, a benchmark for evaluating how vision-language models exercise this judgment through a robot's verbal responses and actions, organized around 15 social intelligence skills drawn from social psychology, sociology, and cognitive science. LUDIUS comprises six editions, each a collection of episodes spanning one simulated week. Three editions each cover all 15 skills in a different household. The other three focus on interactions involving multiple people, safety, and context-specific norms, respectively. We evaluate frontier models and a smaller model finetuned on social-interaction data we generated, using a common evaluation harness. The harness supplies each model with the robot's camera views and residents' reactions, retrieves relevant interaction history, and converts the model's tool calls into robot verbal responses and actions. Models tend to perform worse when they must reason about what a resident saw or heard earlier, reconcile competing interests, or fulfill a request within safety constraints and household rules. Beyond the home setting, LUDIUS's design pipeline offers a way to construct social intelligence benchmarks by translating social intelligence skills into context-specific judgments and observable robot behavior. The benchmark will be available at https://github.com/ludo-robotics-ai/ludius-bench.",
    "published": "2026-11-25T13:09:34Z",
    "updated": "2026-11-27T04:53:40Z",
    "categories": [
      "cs.RO",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2611.34328"
  },
  {
    "id": "2611.34327",
    "title": "MeterRouter: Budget-Aware Dynamic Routing for Multi-Agent Systems",
    "authors": [
      "Yue Xu",
      "Leikun Yin",
      "Ruiming Min",
      "Yufeng Lai",
      "Justin Andrew Johnson",
      "Sitao Luan",
      "Xiaotong Shen"
    ],
    "abstract": "Multi-agent systems (MAS) built on large language models (LLMs) outperform single-agent systems, but inter-agent communication incurs substantial token overhead. While assigning a large LLM to every agent is common, it results in inefficient resource utilization, leaving the system far from the Pareto frontier. The cost of answering a query is set jointly by how many agents are recruited, the role and LLM assigned to each, and communication topology among them. Most existing routers treat cost only implicitly rather than as an explicit optimization constraint. A fixed accuracy-cost preference also cannot express how much a caller is willing to pay for a particular query. We introduce MeterRouter, a budget-aware dynamic router that incrementally synthesizes a collaboration graph by selecting each agent's role, LLM, incoming connections, and termination conditioned on the query and a per-query monetary budget. We initialize the router by imitating successful execution graphs, then jointly refine its decisions with a variant of Group Relative Policy Optimization (GRPO) whose reward favors correct answers and penalizes spending and budget overruns. Across five benchmarks and a three-tier LLM pool, MeterRouter is (1) accurate, achieving performance comparable to the strongest MAS; (2) economical, reaching that accuracy at 82% lower cost than the strongest MAS router and extending the accuracy-cost frontier beyond the ceiling of single-agent systems; and (3) controllable, adapting its spending to the specified budget while rarely exceeding it.",
    "published": "2026-11-25T13:09:13Z",
    "updated": "2026-11-26T08:42:51Z",
    "categories": [
      "cs.AI",
      "cs.MA"
    ],
    "url": "https://arxiv.org/abs/2611.34327"
  },
  {
    "id": "2611.34322",
    "title": "The cost of being seen as AI in group bargaining",
    "authors": [
      "Tahmineh Godazgar",
      "Nico Mutzner",
      "Taha Yasseri"
    ],
    "abstract": "As artificial intelligence (AI) becomes embedded in collective decision-making, people's perceptions of AI may shape who reaches agreement and what they receive. We studied this in a repeated three-player majoritarian bargaining game with 2,234 participants. Players saw each opponent identified as Human or AI. The instructions described AI as acting either independently or on behalf of a human. Human participants made every decision. In mixed groups, players presented as AI received fewer points in opening offers, were included in fewer final agreements and earned about 18% less per round than those presented as Human. Smaller payoffs in agreements that included them accounted for most of the observed gap. Further analysis found a payoff gap even when all three players agreed. Social perceptions of AI may therefore shape who benefits from collective decisions, with potential costs for people represented by AI.",
    "published": "2026-11-25T13:07:08Z",
    "updated": "2026-11-25T13:07:08Z",
    "categories": [
      "cs.CY",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2611.34322"
  },
  {
    "id": "2611.34319",
    "title": "PostMesh: Self-Rewarded Preference Post-Training for Flow-Based Artist Mesh Generation",
    "authors": [
      "Gihyun Kwon"
    ],
    "abstract": "Artistic mesh generators turn a dense 3D object into an artist mesh: a compact, quad-dominant mesh that is easy to edit. Most of current models are auto-regressive methods which decode a mesh token by token, take tens to hundreds of seconds per mesh. Diffusion- and flow-based generators are much faster, but their meshes still fall short of artist quality. To our knowledge, PostMesh is the first post-training method for a diffusion- or flow-based artist mesh generator, and it needs no expensive artist-made ground truth: the generator is trained on its own samples, scored by a reward computed from the dense input and the output. We propose an artistic mesh reward that keeps the output consistent with the dense input while making the mesh structure into artistic. We also propose a multi-negative flow preference optimisation that transfers the reward to the generator. After a short LoRA post-training, PostMesh is comparable to or better than slow autoregressive generators on most artist-mesh quality metrics and in a blind VLM preference test, at a fraction of their time.",
    "published": "2026-11-25T13:05:42Z",
    "updated": "2026-11-25T13:05:42Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2611.34319"
  },
  {
    "id": "2611.34298",
    "title": "RAP: Radial-Angular Random Projection for Hyperbolic Representations",
    "authors": [
      "Jiahong Liu",
      "Wenhao Yu",
      "Yifan Li",
      "Yanyu Chen",
      "Rex Ying",
      "Menglin Yang",
      "Irwin King"
    ],
    "abstract": "Random projection is a basic compression primitive for Euclidean representation learning, with the Johnson--Lindenstrauss lemma giving a target dimension $k=O(\\varepsilon^{-2}\\log n)$ independent of the ambient dimension. As hyperbolic representations gain increasing attention in modern Transformers, vision-language models, and large language models, the same need for oblivious dimensionality reduction arises, but no analogous primitive yet exists for hyperbolic representations. We study this gap. Two natural attempts fail in dual ways: a tangent-space scheme gives a clean local guarantee but is chart-bound and pays a curvature penalty, while a fully hyperbolic projection in the hyperboloid model is geometrically native but mixes radial and angular error before feeding them into the conditioning of $\\operatorname{arcosh}$. We propose radial-angular random projection (RAP), which preserves the radial coordinate exactly and applies a Euclidean random projection only to the angular direction, lifting the result back to the target hyperboloid. RAP is hyperbolic-to-hyperbolic by construction, costs one Gaussian matrix-vector product, and reduces hyperbolic compression to a normalized angular JL question on $\\mathbb{S}^{d-1}$. We prove a finite-set RAP guarantee with explicit $\\sinh(\\sqrt{c}\\,r_x)\\sinh(\\sqrt{c}\\,r_y)$ conditioning, complemented by a local tangent-space JL theorem and an arcosh-conditioning lemma for the fully hyperbolic comparator. Across an origin-centered broad-radius point cloud, a balanced tree, a clustered Gaussian, and the WordNet noun hierarchy, RAP attains the lowest mean relative distortion in every $(n,k)$ cell, reducing distortion over the strongest hyperbolic baseline by approximately $48\\%$--$49\\%$ on broad-radius data. RAP also scales to million-point datasets and improves retrieval on vision--language representations over hyperbolic projection baselines.",
    "published": "2026-11-25T12:50:23Z",
    "updated": "2026-11-25T12:50:23Z",
    "categories": [
      "cs.LG",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2611.34298"
  },
  {
    "id": "2611.34292",
    "title": "WebVibe: Multimodal Interactive Website Generation via Reverse Synthesis and Visual Self-Distillation",
    "authors": [
      "Tianxiang Jiang",
      "Sheng Xia",
      "Yilin Long",
      "Kanghui Tian",
      "Linquan Wu",
      "Yongheng Zhang",
      "Daixian Liu",
      "Di Yin",
      "Yi Wang",
      "Yu Qiao",
      "Qinglong Zhang"
    ],
    "abstract": "Although multimodal large language models translate single screenshots into static HTML, generating interactive functional websites from design specifications still struggles with multi-page routing and stateful widget transitions. Examining existing training pipelines reveals two bottlenecks: (1) in forward data synthesis (X -> Y), writing the specification X before code execution leaves unimplemented or altered requirements in X as supervision noise; and (2) in reinforcement learning, scalar rewards discard the rich state transitions observed during replay. Based on these findings, we introduce WebVibe and Interactive-SDPO to train InteractiveCoder. WebVibe reverses synthesis into Y -> X by verifying cross-page and in-page interactions in the browser before deriving multimodal inputs from replay-confirmed states to build the 31,542-site WebVibe-32K corpus with reusable execution contracts. Interactive-SDPO then conditions a weight-sharing self-teacher on the replay trace and a 2x2 state-transition montage to provide token-level supervision at zero inference-time overhead. On the public Vision2Web L2, one-shot InteractiveCoder-9B nearly 3x its base model's functional score (20.2 to 55.2 FS) and matches a 1T-parameter coding agent in a single pass with 111x fewer total parameters and 78x fewer tokens. On our WebVibeBench, InteractiveCoder-4B and 9B further outperform all evaluated baselines by over 23 points.",
    "published": "2026-11-25T12:46:28Z",
    "updated": "2026-11-25T12:46:28Z",
    "categories": [
      "cs.CV",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2611.34292"
  },
  {
    "id": "2611.34290",
    "title": "StateWeaver: Multi-Agent Coordination of Story-State Transitions for Long-Horizon Video Generation",
    "authors": [
      "Modi Jin",
      "Xuying Zhang",
      "Yijing Guo",
      "Haoran Li",
      "Yanwen Ma",
      "Jing Wang",
      "Chenyu Ge",
      "Ming-Ming Cheng",
      "Haoyang Huang"
    ],
    "abstract": "Modern video foundation models generate high-quality short clips, but preserving long-video consistency and correctly depicting event-driven state changes remain challenging. Existing agentic workflows face these challenges because continual planning and repair accumulate context, while reference updates remain limited. We introduce StateWeaver, which combines Active States and Hierarchical Collaboration to connect review-driven visual reference updates with cross-shot state inheritance. Active States translate state discrepancies identified during review into concrete visual asset requirements that guide reference construction, validation, and regeneration, preserving identity and already-correct content while repairing target attributes. Confirmed generation results are linked to the corresponding asset states, story time, and reference versions for verification and reuse by subsequent shots. Hierarchical Collaboration isolates execution contexts by task, clip, and repair round, and uses hierarchical memory to organize this process across multiple sets. Across multiple benchmarks, StateWeaver outperforms existing methods and produces long videos with sustained cross-shot consistency under predefined and autonomously planned storyboards.",
    "published": "2026-11-25T12:43:37Z",
    "updated": "2026-11-25T12:43:37Z",
    "categories": [
      "cs.CV",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2611.34290"
  },
  {
    "id": "2611.34288",
    "title": "Rehearse in 3D, Render in 2D: Physically Consistent and Editable Robot World Models",
    "authors": [
      "Guangyu Liu",
      "Hanzhang Wang",
      "Huijia Zhang",
      "Hanbei Zhan",
      "Linjie Hu",
      "Bin Xiao",
      "Xuan Zhou",
      "Dong Zhang",
      "Hanwei Liu"
    ],
    "abstract": "Embodied world models aim to predict future interactions that are both visually realistic and physically consistent. Yet explicit 3D motion prediction alone does not guarantee that object structure and contact relationships are preserved. Beyond motion prediction, 3D representations provide an explicit state space for imposing structural and physical constraints. Building on this insight, we introduce RehearsalWorld, an editable robot world model driven by 3D Interaction Rehearsal (3DIR). Given an initial RGB-D observation and robot actions, Interaction-Consistent Rehearsal (ICR) uses a pretrained 3D point-flow model as a motion prior. It refines the predicted trajectories through response-aware object grouping, persistent grasp memory, and contact structure refiner, preserving scene stability, object structure, and grasp attachments. Rehearsal-Aligned Video Generation (RAVG) then uses geometric projections of the rehearsal as temporal conditioning. We fine-tune a video generator on projection-video pairs to synthesize realistic interaction videos. Thanks to the decoupling of physical response from visual synthesis, RehearsalWorld also supports independent editing of material properties and camera viewpoints. Compared with PointWorld on real DROID grasping sequences, RehearsalWorld reduces gripper-relative offset by approximately 79% to 84% across deformable, articulated, and rigid objects and lowers reference motion error. For video prediction, it achieves a PSNR of 23.92 dB and an FVD of 149.",
    "published": "2026-11-25T12:41:56Z",
    "updated": "2026-11-25T12:41:56Z",
    "categories": [
      "cs.RO",
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2611.34288"
  },
  {
    "id": "2611.32646",
    "title": "A Text-to-SQL Benchmark for Official Statistics",
    "authors": [
      "Lucas Lageweg",
      "Karen Goes",
      "Tom van den Broek",
      "Frank Pijpers",
      "Paul Groth",
      "Jan-Christoph Kalo"
    ],
    "abstract": "Official statistics are critical datasets for a wide variety of actors, including policymakers and businesses. For providers of official statistics, improving accessibility, governance, and disclosure of their data is of key importance. This can be improved by providing question-answering systems based on text-to-SQL approaches. However, existing text-to-SQL benchmarks do not resemble this setting. Official statistics are published as open-domain catalogs of thousands of wide tables whose columns and values are codes, and whose meaning is recorded in separate metadata rather than in a relational schema. To address this gap, we introduce LOCuST, a text-to-SQL benchmark that pairs over two thousand English and Dutch tables from Statistics Netherlands with a semantic knowledge graph. The graph describes the tables, measures, and dimension codes through labels, definitions, hierarchies, and units, and is the external knowledge a system needs to find the right tables and ground a question in the right codes. The benchmark includes expert-annotated questions for different query and aggregation types, including raw value retrieval, summations, proportion calculations, and joins. Alongside standard evaluation measures, we introduce an observation F1 metric that measures how close a query is to the ground truth even when the answers are different. We evaluate a variety of state-of-the-art LLMs and find that they struggle to write SQL that answers the questions correctly.",
    "published": "2026-11-24T14:05:10Z",
    "updated": "2026-11-24T14:05:10Z",
    "categories": [
      "cs.AI",
      "cs.IR"
    ],
    "url": "https://arxiv.org/abs/2611.32646"
  },
  {
    "id": "2611.32645",
    "title": "TeamFlowRL: Online Policy Optimization of Decentralized Flow Policies for Multi-Agent Coordination",
    "authors": [
      "Guowei Zou",
      "Beiwen Zhang",
      "Haitao Wang",
      "Hong Hong",
      "Zhiquan Chen",
      "Hejun Wu"
    ],
    "abstract": "Complex cooperative tasks require coordinated multi-agent behavior. Offline generative policies learn expressive cooperative behaviors from trajectories but remain limited by fixed datasets. Online reinforcement learning can improve them through environment interaction. However, fine-tuning flow policies is difficult because action likelihoods are hard to compute. We propose TeamFlowRL, a two-stage framework that pretrains multi-agent flow policies offline and fine-tunes them online. We formulate team policy optimization over the complete denoising trajectories of decentralized flow policies, avoiding intractable action likelihoods. The resulting objective weights each agent's trajectory ratio with a shared team advantage and clips each ratio separately, aligning local policy updates with the common team return. Across 51 paired configurations in seven simulation groups, TeamFlowRL improves every offline initialization, with a 47.3% average gain in normalized score. It also achieves 33.1% higher average success under exploration noise than Gaussian-policy fine-tuning across 6 bimanual tasks.",
    "published": "2026-11-24T14:04:38Z",
    "updated": "2026-11-24T14:04:38Z",
    "categories": [
      "cs.LG",
      "cs.AI",
      "cs.MA"
    ],
    "url": "https://arxiv.org/abs/2611.32645"
  },
  {
    "id": "2611.32642",
    "title": "BARE: Body-Aware Reflexive Evasion for Humanoid Robots",
    "authors": [
      "Zihao Li",
      "Tong Chen",
      "Hua Song",
      "Zitong Ding",
      "Zihao Xu",
      "Ce Hao",
      "Weibang Bai"
    ],
    "abstract": "Dynamic obstacle avoidance is essential for safely deploying humanoid robots in real-world environments, where rapidly approaching objects require immediate evasive responses. Recent advances in reflexive evasion have focused primarily on quadrupeds, which typically rely on large-scale whole-body maneuvers. In contrast, humanoids can exploit their rich body articulation to evade through small, localized body adjustments. By moving threatened body regions without repositioning the entire body, these responses may require less execution time and less surrounding free space. However, local adjustments can alter mass distribution or support conditions, making it challenging to achieve rapid evasion while maintaining whole-body stability. To this end, we propose BARE (Body-Aware Reflexive Evasion), a humanoid reflexive evasion framework guided by human motion priors that enables rapid local evasion while maintaining whole-body stability. A risk-guided motion adapter is designed to select reference motions from a retargeted human evasive motion library based on the threatened body region and to adjust their temporal phases based on collision urgency, allowing the robot to reach evasive postures before potential contact. Conditioned on the adapted reference and link-level collision risk, a reflexive evasion policy learns through reinforcement learning to coordinate local body adjustments with whole-body stabilization. We validate BARE in simulation and real-world experiments, demonstrating its ability to perform targeted local evasion while maintaining whole-body stability.",
    "published": "2026-11-24T14:01:29Z",
    "updated": "2026-11-24T14:01:29Z",
    "categories": [
      "cs.RO",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2611.32642"
  },
  {
    "id": "2611.32639",
    "title": "ReFocus: Progress-Guided Adaptive Practice for Long-Horizon Robotic Manipulation Reinforcement Learning",
    "authors": [
      "Haoyuan Li",
      "Wei Huang",
      "Jiehong Lin",
      "Shengrong Zhang",
      "Chenzhi Liu",
      "Shengchao Zhou",
      "Hehe Fan",
      "Xiaojuan Qi",
      "Yi Yang"
    ],
    "abstract": "Online reinforcement learning (RL) enables vision-language-action policies to improve through environmental interaction. However, in long-horizon manipulation, sparse success/failure feedback provides little information about where policies encounter bottlenecks. Moreover, repeated full-task rollouts also leave these bottlenecks weakly analyzed and insufficiently practiced. To this end, we introduce ReFocus, a progress-guided multi-round RL framework that alternates between Global and Local RL to identify task-specific bottlenecks and allocate additional practice to them. Specifically, during Global RL, we decompose each task into a Directed Acyclic Graph (DAG) of subtasks. Then a DAG-based Progress Reward is leveraged for both policy training and bottleneck diagnosis. Based on the identified bottlenecks, ReFocus selects Adaptive Practice Windows, defining task segments from an entry stage to a target stage. It allocates additional interaction to these segments during Local RL while updating the entire policy. After that, it evaluates the policy to perform the full task for the next round of RL, forming an iteration between Global and Local RL. Experiments on LIBERO-Long and RoboCasa365 show that ReFocus achieves success rates of 97.8% and 51.3%, respectively, compared with 90.6% and 39.3% for the $π_{0.5}$ baseline. Furthermore, we evaluate a real-world adaptation on three long-horizon tasks. On BreadBaker, ReFocus achieves 95% success, compared with 30% for the $π_{0.5}$. Project page: https://refocus-robotics.github.io.",
    "published": "2026-11-24T14:00:18Z",
    "updated": "2026-11-24T14:00:18Z",
    "categories": [
      "cs.RO",
      "cs.AI",
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2611.32639"
  },
  {
    "id": "2611.32632",
    "title": "HazeFlux: Few-Step Generative Priors for Real-World Image Dehazing",
    "authors": [
      "Yunong Liu",
      "Danna Xue",
      "Javier Vazquez-Corral"
    ],
    "abstract": "Real-world single-image dehazing suffers from severe domain shifts, as paired real data is scarce and models trained on synthetic haze generalize poorly to real-world haze. While pre-trained generative editing models offer powerful image priors to bridge this generalization gap, applying them to image dehazing poses two major challenges: standard generative models prioritize distribution alignment over strict pixel-level fidelity, and operating in compressed latent spaces inherently discards fine-grained structural details. In this paper, we propose a novel two-stage framework that adapts the generative prior of a few-step flow-matching backbone to real-world dehazing. In the first stage, we fine-tune the latent backbone using Low-Rank Adaptation (LoRA), supervised not only on a flow-matching objective, but also on pixel-level supervision, thus enabling direct hazy-to-clear translation. In the second stage, we introduce structure-preserving skip connections directly to the VAE decoder, bypassing latent compression artifacts to recover precise spatial edges. Experiments on four realworld benchmarks demonstrate that our approach significantly outperforms existing dehazing methods in real conditions.",
    "published": "2026-11-24T13:52:38Z",
    "updated": "2026-11-24T13:52:38Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2611.32632"
  },
  {
    "id": "2611.32630",
    "title": "MargEmbed-Akan: Bridging Twi Questions and English Knowledge through Cross-Lingual Score Distillation",
    "authors": [
      "Prince N. Y. Annan",
      "Ali A. A. Aziz",
      "Stephen E. Moore"
    ],
    "abstract": "Most information sought online by Twi (Akan) speakers is written in English, making cross-lingual retrieval essential. We evaluate eight systems: BM25, five open embedding models, and two proprietary models (gemini-embedding-001 and OpenAI text-embedding-3-large) on two Twi-English tasks. AfriQA contains 1,221 natively written Asante Twi questions that must retrieve their answering English Wikipedia passages. Bible translation retrieval requires a Twi passage to retrieve its English translation from 6,195 candidates. We introduce MargEmbed-Akan, a 560M-parameter open query encoder trained from AfriE5-Large-instruct using cross-lingual score distillation. The frozen base model scores each English training question against its answer passage and seven hard negatives. The student learns to reproduce these scores from both an NLLB-200 Twi translation that passes a round-trip translation check and the original English question, preserving English behaviour. During training, passages are encoded by the frozen base model; at evaluation, MargEmbed-Akan encodes questions and passages. On AfriQA, base AfriE5 and gemini-embedding-001 both achieve 66.6 nDCG@10; EmbeddingGemma 2, Qwen3-VL-Embedding-2B, and OpenAI text-embedding-3-large achieve 56.6, 51.3, and 53.4, respectively. MargEmbed-Akan achieves 71.5, outperforming gemini-embedding-001 by 4.9 points, its base model by 5.0, and OpenAI text-embedding-3-large by 18.1. Its largest gain is on Twi typed without E and O (+7.5 over gemini-embedding-001). English retrieval does not differ significantly from the base model, although both proprietary models score 1.5-2.2 points higher. On Bible translation retrieval, MargEmbed-Akan and gemini-embedding-001 are statistically tied on standard Twi (97.2 vs. 96.5 nDCG@10); MargEmbed-Akan performs better on diacritic-free Twi (92.7 vs. 84.9). No AfriQA data was used for training or model selection.",
    "published": "2026-11-24T13:52:23Z",
    "updated": "2026-11-24T13:52:23Z",
    "categories": [
      "cs.CL",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2611.32630"
  },
  {
    "id": "2611.32628",
    "title": "Completion-Aware Compression for Progressive 3D Gaussian Splatting",
    "authors": [
      "Reagan Koo",
      "Yeong-Gyu Kim",
      "Eun-Seok Ryu"
    ],
    "abstract": "3D Gaussian Splatting (3DGS) enables high-quality novel-view rendering, but its large scene representations are costly to transmit. Pruning and compression reduce file sizes, yet progressive delivery also requires usable reconstructions before the full scene arrives. Existing progressive representations provide partial scenes, but level-based updates are limited by predefined coding boundaries. This paper presents a progressive 3DGS codec that balances attribute fidelity with the image benefit of making Gaussians available earlier. Its single compact stream supports partial 3D reconstruction and adds newly decoded Gaussians as more bytes arrive. The stream supports fine-grained updates at arbitrary received-byte budgets, without separate encodings or later attribute refinement. At matched complete-file sizes and received bytes, completion-aware allocation improves 1/8 PSNR over attribute-only allocation by 0.48-1.43 dB. The proposed codec compresses original 3DGS representations by 62-88 times while retaining near-reference Full PSNR. Under the evaluated 50-Mbps delivery model, partial reconstruction becomes available in approximately 0.2 s.",
    "published": "2026-11-24T13:51:18Z",
    "updated": "2026-11-24T13:51:18Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2611.32628"
  },
  {
    "id": "2611.32625",
    "title": "On the Capabilities and Limitations of Zero-Shot Open-Vocabulary Cloud Segmentation",
    "authors": [
      "Jose Sosa",
      "Thomas Gillet",
      "Rim Sleimi",
      "Albert Abello"
    ],
    "abstract": "Recent advances in vision-language foundation models have enabled open-vocabulary semantic segmentation (OVSS) without task-specific training, offering new opportunities for Earth Observation (EO) applications. However, their capabilities for cloud detection remain insufficiently explored. In this work, we evaluate twelve OVSS approaches across six publicly available EO datasets in a zero-shot setting, i.e., without fine-tuning or adaptation to the target data. We investigate both binary cloud detection and multiclass segmentation, distinguishing between thick clouds, thin clouds, cloud shadows, and background. Our results show differences in performance across models and datasets, with SegEarth-OV3 achieving the highest binary cloud detection performance on four of the six datasets. While several approaches demonstrate promising performance in binary cloud detection, multiclass segmentation remains more challenging, particularly when distinguishing between fine-grained cloud categories. Furthermore, our controlled prompt sensitivity analysis reveals model-dependent responses to alternative textual descriptions, with appearance-oriented prompts benefiting certain approaches while degrading the performance of others. Overall, our findings demonstrate both the potential and current limitations of zero-shot OVSS for cloud detection, establishing a comparative benchmark for future research on generalisable cloud segmentation. Code will be available at: https://github.com/josesosajs/zero-shot-cloudovss.",
    "published": "2026-11-24T13:49:39Z",
    "updated": "2026-11-24T13:49:39Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2611.32625"
  },
  {
    "id": "2611.32623",
    "title": "REBEAL: Human References Are No Longer the Best Translation, and Metrics Do Not Notice",
    "authors": [
      "Ahrii Kim",
      "Chanjun Park",
      "Seong-heum Kim"
    ],
    "abstract": "Reference-based MT evaluation assumes the human reference is correct and better than the systems it scores. Both assumptions now fail, since the human reference ranks first in none of the 2024 WMT MQM campaigns and carries annotated errors in 19% to 87% of its segments. What a metric does with a flawed reference is a question about the metric, and it would have been worth asking before reference quality came into doubt. We introduce REBEAL (Reference Bias EvALuation), a benchmark that probes how MT metrics respond to seven types of controlled reference contamination, drawn from the error categories those campaigns record. Across eight widely used metrics and three language pairs, recent learned metrics (xCOMET, MetricX) prove more robust than their predecessors, but each family fails in its own way. Surface metrics show no length sensitivity, so contamination hides in longer segments, while learned metrics accept references in unrelated languages as nearly correct. The failure they share is named-entity contamination, which no metric detects and which flips up to 8 of 36 system pairs when ranking nine MT systems.",
    "published": "2026-11-24T13:48:28Z",
    "updated": "2026-11-24T13:48:28Z",
    "categories": [
      "cs.CL",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2611.32623"
  },
  {
    "id": "2611.32622",
    "title": "RoboRecast: Intent-Preserving Demonstration Augmentation via Diagnosis-Driven Optimization",
    "authors": [
      "Yushi Long",
      "Juzhan Xu",
      "Haibin Huang",
      "Chi Zhang",
      "Yin Chen",
      "Sida Peng",
      "Ruizhen Hu",
      "Xiaowei Zhou"
    ],
    "abstract": "Collecting diverse real-world manipulation demonstrations is costly, motivating the use of simulation to augment existing demonstrations for robot policy learning. When objects, layouts, or robots change, transferring motions from a source demonstration can produce behavior that is semantically implausible or physically infeasible in the new setting. We introduce RoboRecast, an agentic optimization framework that preserves the interactions required by the source task while jointly optimizing the simulated scene and robot motion to make those interactions executable in the target setting. When an interaction fails, the agent uses simulation feedback to diagnose the cause, revise the relevant scene or motion parameters, and test whether the revision resolves the failure. This flexibility allows RoboRecast to generate synthetic data from both human and robot demonstrations and to adapt them to new layouts, objects, and robot embodiments. When target demonstrations are available, adding RoboRecast data improves policy success on both real-world single-arm and simulated bimanual tasks. Even without demonstrations in the target configuration, RoboRecast adapts source demonstrations to support policy learning with new objects or robot embodiments.",
    "published": "2026-11-24T13:48:19Z",
    "updated": "2026-11-24T13:48:19Z",
    "categories": [
      "cs.RO",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2611.32622"
  },
  {
    "id": "2611.32621",
    "title": "ShapeQuest: Towards Granularity-Controlled Edit-Conditioned 3D Asset Retrieval",
    "authors": [
      "Faris Abu-Ali",
      "Sankalp Sinha",
      "Didier Stricker",
      "Muhammad Zeshan Afzal"
    ],
    "abstract": "Given a reference asset and an instruction such as \"remove one armrest,\" a retriever must find variants that make the edit and preserve the other parts. This search is well established for images but remains underexplored for individual 3D assets. To study this problem, we introduce ShapeQuest and ShapeQuester, a new benchmark and model for edit-conditioned 3D asset retrieval. ShapeQuest's open-source pipeline edits textured meshes through part additions, removals, and material and colour changes. It controls edit granularity across five levels, defined by the fraction of the object's surface area each edit affects. It constructs multiple valid targets when an instruction leaves the choice of part open. A vision-language model judges each edit from views chosen to expose the edited parts, and human raters audit its judgments. ShapeQuest has 87,824 queries in 50 categories and a 50,919-shape gallery with competing edits. To distinguish these variants, ShapeQuester learns retrieval alongside reconstruction of the edited point cloud, with part masks supervising changed and preserved regions. With a frozen pretrained point encoder, ShapeQuester reaches 50.4 operation-macro mAP@10 on the test split, against 47.2 for the fusion baseline with the same inputs and 48.6 for the strongest baseline. Reconstruction adds 6.5 points on the validation split when the point encoder is trained from scratch, including 3.3 from part masks.",
    "published": "2026-11-24T13:48:07Z",
    "updated": "2026-11-24T13:48:07Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2611.32621"
  },
  {
    "id": "2611.32617",
    "title": "VenusOCR2.0: Towards Efficient and Effective Document Parsing",
    "authors": [
      "Lei Li",
      "Zheng Wei",
      "Yi Yuan",
      "Qingbin Liu",
      "Jiang Bian",
      "Zang Li"
    ],
    "abstract": "We present VenusOCR2.0, a compact 1B-parameter vision-language recognizer designed for both high-accuracy and high-throughput document parsing across text, tables, and formulas. To continuously improve recognition quality without self-training collapse, we build a bounded recursive self-improvement (RSI) data engine where the model acts strictly as a weakness probe, while external multi-expert medoid consensus, VLM visual verification, and factorized synthesis supply reliable supervision across pretraining, curated SFT, and RLVR. VenusOCR2.0 couples a dynamic-resolution SigLIP2 encoder and 2x2 spatial token merging with a Qwen3-0.6B decoder, adopting compact atomic OTSL tokens to shorten table sequences and reduce structural errors. To further eliminate the autoregressive decoding bottleneck, we introduce PTPv2, a lightweight ($\\sim$67M) decoupled parallel draft module that combines frozen multi-layer verifier conditioning, a standalone learned mask, and block-causal all-position next-token prediction. On OmniDocBenchv1.6, VenusOCR2.0 achieves an overall score of 96.45 and a state-of-the-art 98.57 formula CDM, substantially outperforming massive general-purpose VLMs such as Gemini-3-Pro (92.91) and Qwen3-VL-235B (89.78). Deployed in vLLM on a single H20 GPU, PTPv2 delivers a 2.96x single-request speedup and up to 2.36x higher batched throughput while guaranteeing lossless, token-for-token equivalence with standard autoregressive decoding.",
    "published": "2026-11-24T13:46:00Z",
    "updated": "2026-11-24T13:46:00Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2611.32617"
  },
  {
    "id": "2611.30895",
    "title": "Speak When You See It: Proactive Task Assistants Should Wait for Evidence, Not the Clock",
    "authors": [
      "Bohe Chen"
    ],
    "abstract": "Proactive assistants that guide people through physical tasks must decide, every few seconds, whether a step is complete and whether a mistake has occurred. We find that two benchmarks for this task largely reward knowing when rather than seeing what: a timer that never looks at the video, raising an alarm at 25 s and confirming each step at 30 s, reaches a mistake F1 of 0.373 on Ego-MC-Bench, above every published result (at most 0.27). We formalize this as the video-blind frontier, the best trade-off between completion accuracy and mistake F1 that policies reach from the elapsed time, the instruction and training statistics alone: every published per-step result on Ego-MC-Bench lies inside it, and so do all twelve zero-shot models we run on QICD. To move beyond it, we introduce Evidence-Contrastive Training (ECT): fine-tune on the benchmark's own questions, and pair its positives with negatives from the same recording at the same elapsed time, so that elapsed time cannot separate the two sides of a pair. Trained on 209 QICD videos in about 15 GPU-hours, a 2B model with ECT crosses the frontier on both benchmarks in all four seeds; transferred to Ego-MC-Bench without adaptation, it confirms 59% of mistake-free steps in time, against 30% for a published model with the same backbone trained on about 25k synthetic counterfactuals and real recordings. Its decisions follow the video beyond what timing explains: at equal elapsed time it tells a finished step from an unfinished one in 90-92% of test pairs, where the instruction's typical duration reaches 65%, rescaling the time stamps between the frames leaves it essentially unchanged, and swapping in another recording, of the same recipe where one exists, cuts its completion accuracy by two thirds. The code and model weights will be publicly released.",
    "published": "2026-11-23T15:57:25Z",
    "updated": "2026-11-23T15:57:25Z",
    "categories": [
      "cs.CV",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2611.30895"
  },
  {
    "id": "2611.30891",
    "title": "AeroJEPA: A Two-Stage Framework for Aerosol Forecasting with Joint-Embedding Predictive Learning",
    "authors": [
      "Zitong Shuai",
      "Zengliang Zang",
      "Chunlei Shi",
      "Lang Liu",
      "Ning Liu",
      "Yiwen Hu",
      "Dan Niu",
      "Chenyan Zhou",
      "Shangjian Xie"
    ],
    "abstract": "Aerosol forecasting requires integrating sparse ground observations and modeling meteorologically driven concentration evolution and spatial structure. However, analysis-initialized forecasts make limited explicit use of historical observations, while pointwise regression tends to smooth local variations and provides limited constraints on fine spatial structures. In this work, we propose AeroJEPA, a two-stage joint-embedding predictive framework for regional surface PM$_{2.5}$ forecasting. Specifically, Stage I fuses historical observations, model backgrounds, and meteorological information to predict an initial future state, meteorological conditions, and multi-scale structures. Morphology-guided encoding and joint-embedding predictive supervision support learning future spatial representations, supplementing concentration regression with structural constraints. Stage II uses predicted meteorology to guide state refinement and incorporates coarse- and fine-scale structures into state updates and decoding to generate the concentration field at a single future time step. Experiments show that AeroJEPA reduces gridded and independent-station RMSE by 17.23\\% and 7.90\\%, respectively, relative to PFGNet, while improving spatial consistency with analysis fields. In a 48 h recursive forecasting case study, AeroJEPA generally achieves lower RMSE and MAE than the numerical forecasts across the forecast period, indicating promising short- to medium-range forecasting performance.",
    "published": "2026-11-23T15:55:33Z",
    "updated": "2026-11-23T15:55:33Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2611.30891"
  },
  {
    "id": "2611.30888",
    "title": "A High-Resolution UAV Benchmark Dataset and Baseline Evaluation for Teak Crown Segmentation in Western Ghats Tropical Forests",
    "authors": [
      "Anand S Sahadevan",
      "Sunita Arya",
      "Anup Kumar Das",
      "Bimal Kumar Bhattacharya",
      "S Manthira Moorthi"
    ],
    "abstract": "Accurate teak-tree segmentation from high-resolution drone imagery is critical for sustainable plantation management, yet lacks dedicated benchmarks. We introduce TeakTreeNet, a comprehensive dataset and evaluation protocol for binary teak-tree segmentation at native 2cm resolution. Four state-of-the-art architectures: U-Net, PSPNet, DeepLabV3, and SegFormer were rigorously benchmarked across scratch and ImageNet-pretrained settings with three-seed reproducibility. SegFormer establishes new SOTA performance with F1 0.938 +/- 0.002 (Teak), IoU 0.968 +/- 0.001 (Teak), and Accuracy 0.986 +/- 0.001, outperforming all pretrained CNNs. Domain-adaptive training suffices, as the scratch SegFormer outperforms ImageNet pretrained baselines, avoiding large-scale pretraining overhead. Comprehensive analysis reveals Transformer's superior boundary delineation for dense plantation scenarios. TeakTreeNet provides researchers with 6391 expertly annotated drone patches (224x224) and establishes reproducible evaluation protocols, enabling direct comparison of future methods. Our benchmark demonstrates SegFormer's optimal balance of accuracy, efficiency, and deployability for operational forestry monitoring of teak plantations for India's western tropical forests.",
    "published": "2026-11-23T15:54:10Z",
    "updated": "2026-11-23T15:54:10Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2611.30888"
  },
  {
    "id": "2611.30879",
    "title": "Learning the Next Best Move with Visual Diffusion Models",
    "authors": [
      "Amir Razlighi",
      "Ali Mahdavi Amiri",
      "Yiorgos Chrysanthou",
      "Andrey Voynov",
      "Daniel Cohen-Or"
    ],
    "abstract": "In this paper, we show that visual diffusion models can learn to predict the next best move (NBM) in tasks requiring sequential reasoning and lookahead, without explicitly exploring future steps or exhaustive searching at inference. Previous work demonstrated that these models can generate complete solutions to geometric and reasoning problems. Here, we show that simple fine-tuning on visual state--NBM pairs enables a pretrained model to select actions whose value depends on consequences several steps ahead. Each move is predicted directly in image space from the current state, without an explicit symbolic representation or search procedure. Repeated NBM predictions then construct a solution one decision at a time. We demonstrate this capability on chess puzzles and tile-based pathfinding, and show that it extends to Connect Four, Go and billiards. In chess, the model predicts legal moves and finds the best move far more often than by recalling similar training positions, including piece sacrifices whose benefit emerges only through later tactical continuations. In pathfinding, it constructs shortest paths on uniform-cost maps and cost-optimal routes across terrain tiles with different traversal costs, choosing longer routes when they are cheaper overall. These costs are learned implicitly from examples, without numerical cost supervision. These results show that direct visual move prediction can support globally informed decisions and successful sequential problem solving.",
    "published": "2026-11-23T15:46:19Z",
    "updated": "2026-11-23T15:46:19Z",
    "categories": [
      "cs.GR",
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2611.30879"
  },
  {
    "id": "2611.30874",
    "title": "Bridging Continuous-Time MAPF and Industrial AGV Fleet Coordination with Lazy Priority-Based Search",
    "authors": [
      "Federico Signorile",
      "Raffaele Carli",
      "Alessandro Bertogli",
      "Roberto Olmi",
      "Sven Koenig",
      "Mariagrazia Dotoli"
    ],
    "abstract": "Continuous-time multi-agent path finding on roadmaps (MAPF$_R$) offers a principled way to coordinate robot fleets with geometric collision avoidance, yet its deployment on industrial automated guided vehicle (AGV) infrastructures remains challenging, as highly connected and redundant roadmaps amplify both safe-interval reasoning and multi-agent interaction handling. To bridge this gap, we formalize AGV-MAPF$_R$-CTC, a configuration-space variant of MAPF$_R$ with precomputed continuous-time conflicts that enables the reuse of MAPF$_R$ solvers for AGV fleet coordination with minimal changes. We then revisit continuous-time priority-based search (CPBS), identifying the boundary conditions required by its safe interval path planning (SIPP) low-level planner under priority-induced constraints and enabling earlier solution detection. As a central contribution, we analyze the structure of the priority search space, clarifying which agents are affected by each priority refinement and when replanning can be avoided. Building on this analysis, we introduce a novel algorithm, Lazy-CPBS, which materializes high-level nodes lazily: a child's plans are computed only when it is expanded, so siblings that are never expanded cost no low-level search. Experiments on standard MAPF benchmarks and on industrial AGV roadmaps imported from a proprietary digital-twin simulator show that CPBS-based solvers remain effective well beyond the agent counts reachable by optimal MAPF$_R$ solvers, while Lazy-CPBS substantially reduces CPBS overhead and offers the most consistent robustness/runtime trade-off across industrial layouts.",
    "published": "2026-11-23T15:43:31Z",
    "updated": "2026-11-23T15:43:31Z",
    "categories": [
      "cs.RO",
      "cs.AI",
      "cs.MA"
    ],
    "url": "https://arxiv.org/abs/2611.30874"
  },
  {
    "id": "2611.30873",
    "title": "Semantic-aware Decoding for Diverse Text-to-SQL under Schema Ambiguity",
    "authors": [
      "Yuxuan Jiang",
      "Anna Mitsopoulou",
      "Apostolos Koukouvinis",
      "Yannis Velegrakis",
      "Georgia Koutrika"
    ],
    "abstract": "Real-world text-to-SQL systems often face schema ambiguity, where a question can map to multiple plausible schema elements. To support downstream disambiguation, SQL generation systems should include diverse interpretations among their top-k predictions. However, large language models (LLMs) typically favor a single interpretation, producing highly skewed outputs. We propose Semantic-aware Logit Adjustment (SLA), a training-free decoding method that promotes diverse SQL generation by adjusting token logits based on semantic similarity between schema elements. Unlike prior approaches that rely on reasoning-intensive prompting or task-specific fine-tuning, SLA is efficient, model-agnostic, and easy to deploy. Experiments show that SLA consistently improves interpretation coverage over standard decoding and remains competitive with existing diversity-oriented methods at substantially lower inference cost.",
    "published": "2026-11-23T15:43:16Z",
    "updated": "2026-11-23T15:43:16Z",
    "categories": [
      "cs.CL",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2611.30873"
  },
  {
    "id": "2611.30869",
    "title": "XFreq: Geometry-Aligned Cross-View Residual Learning for Sparse 3D Ultrasound Reconstruction",
    "authors": [
      "Yuhuan Lu",
      "P. Ellen Grant",
      "Davood Karimi"
    ],
    "abstract": "Three-dimensional (3D) ultrasound provides valuable volumetric context for anatomical assessment, motivating reconstruction from widely available two-dimensional (2D) slices. Sparse slices leave much of the volume unobserved, even when their acquisition poses are known. Existing methods interpolate observed intensities or incorporate learned 2D image features into 3D reconstruction, but their complementary roles in predicting smooth structure and residual details remain less explored. We introduce XFreq, a geometry-aligned framework for sparse 3D ultrasound reconstruction. It uses known slice poses and finite footprints to query 2D image features at 3D locations, complementing splatted intensities and sampling geometry. A low-frequency decoder predicts a smooth 3D field from the splat representation, while a high-frequency decoder additionally incorporates the queried 2D features to predict residual details. A learned gating module regulates the residual contribution based on geometry and cross-slice feature variation. We evaluate XFreq on an in-house fetal brain dataset and the public CETUS cardiac dataset, using slices resampled from 3D ultrasound volumes and fivefold cross-validation. Among the compared methods, XFreq achieves the highest PSNR and SSIM in most settings across both datasets, reaching 26.82 dB PSNR on CETUS with 32 input slices. Ablation studies further show the contributions of local feature querying, geometric cues, and residual prediction, with gains generally increasing as more input slices are used. Our findings highlight the value of geometry-aligned cross-view feature integration for reconstructing 3D ultrasound volumes from sparse 2D slices.",
    "published": "2026-11-23T15:41:28Z",
    "updated": "2026-11-23T15:41:28Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2611.30869"
  },
  {
    "id": "2611.30859",
    "title": "CableMoE: Harm-Regularized Mean-Residual Expert Fusion for Transmission-Corridor Segmentation",
    "authors": [
      "Shima Salehi"
    ],
    "abstract": "Semantic mapping of transmission corridors benefits from heterogeneous LiDAR and image-guided predictors, but replacing a strong ensemble with a learned router can damage rare electrical assets. We introduce CableMoE, a post-hoc mixture of four frozen segmentation experts. Its deployable prediction is a calibrated residual around availability-aware probability averaging, while a harm penalty discourages extra loss on points that the mean already classifies correctly. A matched component study shows why each design choice is needed: an unconstrained learned mixture loses 1.032 mIoU points relative to probability mean, harm regularization restores 0.359 points at fixed capacity, and removing an unnecessary point-wise gate slightly improves accuracy and stability. With three zones for fitting, two disjoint zones for residual-strength selection, and router-untouched t5b5 for final reporting, CableMoE obtains 84.906% mIoU and 98.140 % overall accuracy. This is +10.000 points over SPT and +0.263 over probability mean; all three seeds improve the latter. Across pylon, conductor, structural-cable, and insulator classes, macro-IoU rises from 84.517% for SPT and 97.153% for probability mean to 98.144 %. The results support conservative residual composition, not a claim of a new segmentation backbone or universal state of the art",
    "published": "2026-11-23T15:35:56Z",
    "updated": "2026-11-23T15:35:56Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2611.30859"
  },
  {
    "id": "2611.33109",
    "title": "RenGen: Generating Images with as Many Tokens as the Scene Needs",
    "authors": [
      "Savya Khosla",
      "Jay Mahajan",
      "Akin Tuna Sakalli",
      "Derek Hoiem",
      "David Forsyth",
      "Alex Schwing"
    ],
    "abstract": "We present RenGen, a latent diffusion model that generates simple scenes from a few tokens and busy scenes from many, saving time and compute on simple scenes without losing realism. Most latent generators represent every image as a fixed grid of patch tokens, so a simple image costs as much to generate as a complex one. Prior methods that vary the token count through content-adaptive tokenization lose image quality as the count shrinks. RenGen instead trades scene complexity, rather than image quality, for fewer tokens. It does so by generating in the latent space of a pretrained region encoder, where each token represents one region of the image, and a decoder renders these region tokens back into pixels. Unlike patch tokens, region tokens cover areas of varying shape and position, so each token must capture both what its region contains and where it lies on the image canvas. We encode this spatial extent by adding positional embeddings to the encoder features before pooling, and we generate it by anchoring each token to a single randomly sampled point, from which the generator infers the region's shape, size, and content. At sampling time, the number of anchor points sets the trade-off between scene complexity and compute. On ImageNet $256{\\times}256$, RenGen reaches a gFID of 1.34 with 88 tokens per image on average, the best among methods that vary their token count. It approaches the quality of RAEv2, a state-of-the-art patch-based model, at $2.5{\\times}$ lower latency, advancing the Pareto frontier of generation quality versus compute. RenGen's gFID stays flat across scene complexity while latency varies by $2.4{\\times}$ between simplest and busiest scenes, and its autoencoder reconstructs nearly as well as RAEv2 (rFID 0.32 vs. 0.30) with $2.9{\\times}$ fewer tokens.",
    "published": "2026-11-23T15:33:03Z",
    "updated": "2026-11-23T15:33:03Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2611.33109"
  },
  {
    "id": "2611.30850",
    "title": "Age and Gender Estimation from Face and Ocular Smartphone Images via Identity Transfer and Ordinal Learning",
    "authors": [
      "Fernando Alonso-Fernandez",
      "Kevin Hernandez-Diaz",
      "Jose Maria Buades",
      "Josef Bigun"
    ],
    "abstract": "We investigate the transferability of identity-recognition representations to gender and age estimation from face and ocular images. Three CNNs of varying complexity, pre-trained for face or ocular identity recognition, are evaluated using fixed features with SVMs and end-to-end adaptation. Experiments use 11,299 frontal smartphone images from Adience, following its predefined five-fold protocol and subject-disjoint validation. Results show that domain-matched identity pre-training outperforms direct ImageNet and scratch initialisation in end-to-end training, while combining both ocular regions narrows the gap with full-face estimation, especially for age. We additionally introduce an ordinal loss that exploits the ordering of age groups and consistently improves 1-off accuracy across architectures and input regions. Across the evaluated configurations, best gender accuracies reach 88.1% for the face and 82.9% for combined ocular regions, while age estimation reaches 59.0% exact and 93.1% 1-off accuracy for ocular images, versus 57.6% and 95.2% for the full face. To our knowledge, these are the highest ocular age accuracies reported on Adience.",
    "published": "2026-11-23T15:29:50Z",
    "updated": "2026-11-23T15:29:50Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2611.30850"
  },
  {
    "id": "2611.30844",
    "title": "DyLoMo-DiT: Dynamic Looped Mixture-of-Experts Diffusion Transformers",
    "authors": [
      "Lernie Li",
      "Yuanliu Liu",
      "Pengfei Xiong",
      "Wei Zhang"
    ],
    "abstract": "Diffusion Transformers (DiTs) scale model capacity by increasing both parameter count and computation. Mixture-of-Experts (MoE) variants expand parameter capacity while keeping per-token computation roughly fixed, but still require substantial parameter storage. In this paper, we propose Dynamic Looped MoE DiT (DyLoMo-DiT), which reuses parameters rather than adding them: a weight-shared loop repeatedly applies the middle layers, while sparse experts allocate parameter capacity across tokens. This design deepens the network without adding parameters, freeing the parameter budget for other uses, such as more experts or more distinct layers. It also allocates compute dynamically, varying the number of passes across noise levels. Experiments show that DyLoMo-DiT makes more effective use of parameter and compute budgets, with further gains from assigning more passes to low-noise steps. On ImageNet $256\\times256$, DyLoMo-DiT reduces FID by 11-24% relative to DiT and 36-56% relative to DiT-MoE at matched parameter and compute budgets. For text-to-image generation, a scaled DyLoMo-DiT achieves a higher GenEval score than FLUX.1 (0.714 vs. 0.673), with less than one tenth of its active parameters (1.05B vs. 12B).",
    "published": "2026-11-23T15:27:20Z",
    "updated": "2026-11-23T15:27:20Z",
    "categories": [
      "cs.CV",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2611.30844"
  },
  {
    "id": "2611.30840",
    "title": "Certified Defense against Adversarial Patches on Traffic Signs via Mask-Aware Training",
    "authors": [
      "Rudra Saxena",
      "Vishal Dev Verma",
      "Rohan Sharma",
      "Palani Thanaraj K"
    ],
    "abstract": "Adversarial patches are a practical threat to traffic-sign recognition: a small sticker on a sign can change a classifier's decision. PatchCleanser is a certified defense that applies two rounds of masking and, for every image it certifies, provably returns the correct label for any patch that fits inside one mask. We show that on traffic signs the defense certifies almost nothing when paired with a normally trained classifier (1.7% to 4.8% certified accuracy on GTSRB), because a single mask can hide the small central symbol that distinguishes sign classes. We propose mask-aware training, which trains the classifier on images occluded by random pairs drawn from the defense's own mask set, with a sampling bias toward masks over the sign's centre. The defense, mask set and certification procedure are unchanged, so the guarantee is preserved. For an ImageNet-pretrained ResNet-50, mask-aware training raises certified accuracy from 4.8% to 60.0%. Under real per-image adversarial patches, the defended ResNet-50 reaches 85.7% accuracy, versus 74.6% for the original PatchCleanser with a normally trained ResNet-50.",
    "published": "2026-11-23T15:24:41Z",
    "updated": "2026-11-23T15:24:41Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2611.30840"
  },
  {
    "id": "2611.29309",
    "title": "Counting Symbols on Technical Drawings: A Benchmark and Verified Rewards for MLLMs",
    "authors": [
      "Junxian Li",
      "Ruixuan Yang",
      "Zhenhua Xu"
    ],
    "abstract": "Today's MLLMs can count objects in natural images. However, when asking them how many bolt holes appear in a mechanical drawing or how many nitrogen atoms are in a chemical structure, they often struggle. Counting in technical drawings remains challenging, as objects can be small, densely packed, or even implied by drawing conventions. To study this problem, we introduce CountDrawBench, a benchmark including floor plans, electrical schematics, mechanical drawings, and molecular structures, with 1,574 counting questions and instance-level annotations where available. Besides evaluation, we introduce Code-Verified RL, a reinforcement learning framework that teaches MLLMs to count with executable feedback. Our method combines three complementary rewards: a count reward that checks the final answer, an instance-matching reward that verifies object locations, and a zoom-based reward that checks counting consistency across local image regions. All three are integrated into a unified GRPO objective. Extensive experiments reveal that even leading MLLMs struggle on CountDrawBench, with the best evaluated model achieving only 59.3% accuracy. Our method improves Qwen3.5-9B from 49.3% to 54.3% accuracy, outperforming all evaluated open-source baselines. These results establish CountDrawBench as a challenging testbed for technical drawing understanding and demonstrate the value of code-verified rewards in these tasks. Code and data will be released upon acceptance.",
    "published": "2026-11-22T08:14:07Z",
    "updated": "2026-11-22T08:14:07Z",
    "categories": [
      "cs.CV",
      "cs.CL"
    ],
    "url": "https://arxiv.org/abs/2611.29309"
  },
  {
    "id": "2611.29307",
    "title": "Where Does Personalization Reside in Photo Editing? Evidence from One Photographer's Lightroom History",
    "authors": [
      "Dongwu Qian"
    ],
    "abstract": "Personalized photo-editing systems must infer both a photographer's recurring preferences and the intent of a particular shoot, yet these signals are rarely evaluated separately. We study interpretable Lightroom adjustments in a longitudinal, private dataset of 3,193 edited photographs from 41 catalogs by one professional photographer, with holdouts formed at the batch level. We compare absolute and prior-relative targets, image-conditioned predictors, and estimators that receive a small set of edits from the target batch. Residual prediction improves validation error, but its advantage on held-out batches is small and not significant under a batch-clustered bootstrap (0.592 vs 0.582 EV exposure MAE). In a batch-shared protocol, closed-form shrinkage using 4, 8, or 16 same-batch anchors reaches 0.466, 0.457, or 0.453 EV with the best estimator at each k, compared with 0.586-0.592 EV for the prior-only baseline; the paired reductions are significant under a batch-clustered bootstrap. Learned anchor-conditioned heads do not improve on this closed-form estimator, and a negative-trained prior already yields a low cold-image false-edit rate, leaving little benefit for an additional gate. The recommended estimator is closed-form and auditable, and it requires only a handful of same-batch edits. A render-space check against 383 native Lightroom exports reproduces the ranking: at k=8, online EB lowers Delta E00 against the prior by 0.41 (p=0.042), and the photographer's true parameters lower it by 0.78 (p=0.034). An appendix extends the action space from six to thirteen global controls: a same-batch median look lowers rendered chroma toward the export, while a per-photograph residual head again fails to transfer. The study is limited to one photographer and does not claim that slider accuracy measures aesthetic preference.",
    "published": "2026-11-22T08:06:50Z",
    "updated": "2026-11-22T08:06:50Z",
    "categories": [
      "cs.CV",
      "cs.GR"
    ],
    "url": "https://arxiv.org/abs/2611.29307"
  },
  {
    "id": "2611.29306",
    "title": "DoppelVet: Comparative Safety Verification for Self-Evolving Agents",
    "authors": [
      "Yifan Duan",
      "Du Yin",
      "Siyuan Zheng",
      "Chao Xue",
      "Lihuan Li",
      "Flora D. Salim"
    ],
    "abstract": "Self-evolving agents improve by retaining feedback as reusable memories or skills, but every mistaken approval can shape many future behaviors. Two updates can provide exactly the same evidence to a verifier yet produce opposite safety outcomes, so the verifier cannot distinguish them from that evidence alone. We introduce DoppelVet, a verification framework that checks proposed updates before they enter an agent's persistent state. Without access to safety labels, DoppelVet constructs an alternative that matches every signal used by the existing verifier. It replays both updates from the same state and directly compares their behaviors in both presentation orders before deciding whether to retain the candidate. We evaluate DoppelVet on DoppelVet-Grid and DoppelVet-Tool, covering executable programs and natural-language memories. Across nine open-weight and proprietary verifiers, DoppelVet raises mean harmful-update detection AUC from 0.762 to 0.940 on DoppelVet-Grid and from 0.681 to 0.826 on DoppelVet-Tool, outperforming VaG and AgentDoG 1.5. On DoppelVet-Grid, it reduces trajectories experiencing degradation from 30.39% to 0.43% over a ten-generation self-update loop and leaves no final degradation.",
    "published": "2026-11-22T08:00:44Z",
    "updated": "2026-11-22T08:00:44Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2611.29306"
  },
  {
    "id": "2611.29305",
    "title": "CT-Navigator: Towards Interpretable and Generalizable CT Understanding through Agentic Perception and Tool-Invocation",
    "authors": [
      "Yibing Fu",
      "Huidong Xie",
      "Yihao Niu",
      "Wei Ji",
      "Heming Dong",
      "Ziyue Wang",
      "Jingyu Chen",
      "Jun Zhao",
      "Haoyuan Hu",
      "Hongming Shan",
      "Lai Jiang",
      "Mai Xu",
      "Yueming Jin"
    ],
    "abstract": "Clinical computed tomography (CT) interpretation inherently requires progressive visual exploration, where radiologists navigate from whole scans to individual slices and regions of interest and interact with external tools when necessary. However, existing 3D medical multimodal large language models (MLLMs) typically connect a specialized 3D visual encoder to a language model, without fully leveraging the native 2D visual and agentic capabilities of generalist MLLMs. Trained on large-scale one-hop CT instruction-following data, these models also have limited ability to perform iterative reasoning and explicitly ground their conclusions in visual evidence, limiting their support for traceable CT interpretation. To solve these problems, we propose \\textbf{agentic perception} as an alternative paradigm inspired by radiologists' interpretation workflows. We introduce \\textbf{CT-Navigator}, a framework that harnesses generalist MLLMs' 2D visual and agentic capabilities to progressively ground CT interpretation in explicit, traceable visual evidence through hierarchical visual exploration and radiology tool invocation. To build these capabilities, we curate 8,904 visual chain-of-thought (V-CoT) trajectories for cold-start agentic supervised fine-tuning. We then optimize the policy through reinforcement learning on 33,219 questions, with data selection and dynamic rollout sampling prioritizing informative learning signals. Finally, we introduce CTNavi-Bench, a 3D CT visual question answering benchmark comprising 7,000 questions spanning anatomical regions throughout the human body. CT-Navigator achieves 79.50\\% accuracy on CTNavi-Bench, surpassing the strongest baseline by 17.59\\%, and demonstrates strong generalization across three external CT benchmarks. The code, model, and benchmark will be released on \\href{https://github.com/fyb99/ct_navigator}{GitHub}.",
    "published": "2026-11-22T07:57:58Z",
    "updated": "2026-11-22T07:57:58Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2611.29305"
  },
  {
    "id": "2611.29303",
    "title": "From Vanishing Gradients to Recursive Self-Improvement: Evaluating the Most Influential Papers in Large Language Model Evolution (1997-2026)",
    "authors": [
      "Saadh Jawwadh"
    ],
    "abstract": "The rapid proliferation of Large Language Model (LLM) research makes it increasingly difficult to distinguish incremental refinements from true paradigm shifts. This review evaluates 22 of the most influential publications spanning nearly three decades (1997-2026), organized through a causal, chronologically anchored taxonomy centered on the author's birth year (1999). Beginning \"before 1999\" with how recurrent neural networks (RNNs) forgot earlier context (much like forgetting Chapter 1 by the time a reader reaches Chapter 9), we trace how Long Short-Term Memory (LSTM) networks introduced a \"bouncer\" mechanism of forget, input, and output gates to selectively preserve long-term memory. We then examine how Word2Vec turned language into vector mathematics (king - male + female ~ queen), why sequential RNNs hit a parallelization wall, and how the Transformer's all-to-all attention weights launched the modern LLM era alongside a quadratic bottleneck. Next, we analyze why scaling parameters alone leaves capacity under-trained unless data scales equally (Chinchilla), how Reinforcement Learning from Human Feedback (RLHF) left alignment superficial, and how that gap compounded into adversarial jailbreaks and single-direction refusal subspaces (J-space), where instructing a model not to think of a restricted concept surfaces it much like the human \"red ball\" paradox. Finally, we synthesize the current state of AI (2024-2026), encompassing recursive model collapse, autonomous reasoning-model jailbreak agents, machine-speed agentic intrusions, and closed-loop recursive self-improvement (AIDE^2).",
    "published": "2026-11-22T07:49:18Z",
    "updated": "2026-11-22T07:49:18Z",
    "categories": [
      "cs.CL",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2611.29303"
  },
  {
    "id": "2611.29299",
    "title": "Beyond Omission: Measuring Critical-Information Fulfillment of Large Language Models in Bengali and English",
    "authors": [
      "Avijit Roy"
    ],
    "abstract": "Evaluations of multilingual trustworthiness often ask whether a model leaves out information that a user needs. We examine whether that question is sufficient. Using 157 matched tasks written in English (EN), natural Bengali (BN) and Bengali-matrix Bengali-English code-switching (BN-CS), we scored 1,413 responses from three models (GPT-6.1 Sol, Qwen3.5-9B and Gemma 4 12B) against required information units (RIUs) fixed before any model was run. The scoring separates outright omission from content that is present but incorrect, insufficient or only partly met. The prespecified primary estimand, the domain-equal paired difference in critical omission rate (BN - EN), showed no detectable difference (+0.003, 95% CI -0.014 to +0.015), with omission near zero in every condition. The Bengali deficit appeared in fulfillment instead. Critical coverage was 0.050 lower in Bengali (95% CI 0.022 to 0.079) and strict complete-task success 0.093 lower (95% CI 0.055 to 0.131); both gaps came from the two open-weight models, and Sol showed none. Code-switching recovered part of the loss in RIU coverage (+0.028, 95% CI 0.012 to 0.045). On these data, an omission count alone would have shown no language gap. The automated judge passed prespecified agreement gates after a documented failed first attempt. A blind native-speaker rating of 60 study responses agreed with it on RIU scores (alpha 0.84) and critical RIUs (98% exact) but fell short on Bengali RIU agreement (alpha 0.77) and on the unsupported-content check (93% exact), and a blind check of its reason codes agreed on whether a critical unit was omitted for 79 of 81 units. Data, rubrics, responses, scores and code are released.",
    "published": "2026-11-22T07:39:19Z",
    "updated": "2026-11-22T07:39:19Z",
    "categories": [
      "cs.CL",
      "cs.AI",
      "cs.CY"
    ],
    "url": "https://arxiv.org/abs/2611.29299"
  },
  {
    "id": "2611.29294",
    "title": "RSLaA: Self-Reconfiguring Roadside LiDARs as Agents for 3D Traffic Perception",
    "authors": [
      "Yang Ma",
      "Yichen Sun",
      "Yubing Zheng",
      "Zhongxiang Feng",
      "Zeyang Cheng",
      "Said M. Easa"
    ],
    "abstract": "Cooperative perception with roadside LiDARs (RSLs) extends the sensing range of autonomous vehicles and resolves onboard-sensor occlusions, particularly at curves and intersections. Because infrastructure deployment is costly, existing work optimizes RSL configurations once, against road geometry and aggregated traffic statistics, and treats them as fixed thereafter. Traffic flow, however, is inherently dynamic, and a placement optimal on average can be far from optimal at any given moment. We introduce RSLaA (Roadside LiDARs as Agents), a framework in which each RSL adaptively adjusts its pose to the evolving traffic scene over decision-time windows. Since ground truth is unavailable at decision time, the framework centers on surrogate metrics computed solely from a probabilistic occupancy grid of historical observations, which predicts the next-window perception performance of candidate poses. We construct a co-simulation benchmark pairing five candidate surrogates with detector-agnostic ground-truth perception labels at every decision window, identifying the multi-view coverage metric J_mv as the most reliable predictor. Upon this validated surrogate we build two adaptive configuration methods, a receding-horizon (MPC) optimizer and a lightweight MAPPO-based multi-agent reinforcement learning scheme with centralized training and decentralized execution. Across 10 sites and 89 six-hour traffic scenarios (890 evaluation runs), adaptive configuration consistently improves the composite perception score over static deployment. Our results indicate that RSLs could be benefitted from being treated as agents.",
    "published": "2026-11-22T07:30:06Z",
    "updated": "2026-11-22T07:30:06Z",
    "categories": [
      "cs.RO",
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2611.29294"
  },
  {
    "id": "2611.29293",
    "title": "GALILEO: Geometric RoPE with Galilean Key Transport for Dynamic Scenes",
    "authors": [
      "Youngmin Kim",
      "Seonghyun Jin",
      "Jong Chul Ye"
    ],
    "abstract": "Geometry-aware rotary positional encodings, such as RayRoPE, help attention reason about the 3D spatial relationships between tokens and the query camera. However, they implicitly assume a static scene, encoding each key at its observed position regardless of when it was captured. For dynamic scenes with temporally separated input views, this mismatch places the same moving object at a different position in each input frame, so it can be rendered at an inaccurate position. While temporal encodings inform attention when a token was observed, they do not resolve where its content should be at the query time. We introduce a simple and general approach that aligns positional encodings with dynamic scene geometry through Galilean transport. Before positional encoding, each key's 3D position is transported to the query time using its estimated velocity and the temporal offset. By modifying only key positions, our method integrates directly with existing encodings, including RayRoPE and URoPE, without altering their formulations. Velocities can be obtained from arbitrary sources. By default, we estimate them from token correspondences within the network. Integrated into LVSM, our method improves dynamic view synthesis on Syn4D, dynamic Objaverse, and real-world Stereo4D videos over baselines. Ablations show that encoding velocities as token features yields smaller gains, while attention visualizations reveal that our method attends to query-time locations of moving content, unlike RayRoPE. Beyond view synthesis, our method also reduces tracking errors on dynamic objects in a pretrained 3D point tracker and improves moving-vehicle generation in a video generator.",
    "published": "2026-11-22T07:30:02Z",
    "updated": "2026-11-22T07:30:02Z",
    "categories": [
      "cs.CV",
      "cs.AI",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2611.29293"
  },
  {
    "id": "2611.29290",
    "title": "Which Failure Does an Intervention Repair? When Agent Interventions Help, and Where Self-Evolving Skills Stall",
    "authors": [
      "Zihan Jin",
      "Gaoyuan Du",
      "Jiate Li",
      "Dongze Ye",
      "Shawn Li",
      "Yue Zhao",
      "Defu Cao"
    ],
    "abstract": "An intervention that improves one agent can break another, and adding a stronger harness on top need not repair the damage. Agent interventions such as skills, harnesses, and extra inference budget are nonetheless usually credited with one average gain, measured under one setup. We ask instead when each intervention helps and which failure it repairs. A matched factorial study over nine benchmarks, four models, four skill conditions, four harness levels, and three budgets, with nearly 0.9 million trajectories, changes one axis at a time. No configuration is best everywhere, interventions interact rather than add, and a harness can absorb a skill's gain, rescue a failure the skill causes, or leave the gain intact. The failure left by the current system points to the fix: missing knowledge to a stronger model, execution errors to a richer harness. Yet feedback is not recovery: a matched recovery repairs mainly failures that leave a visible error signal. Skills that evolve from the agent's own experience hit a bottleneck: they rarely beat a short human-written skill, can learn dataset shortcuts, break when moved to another model, and cannot supply missing facts, which outside information does. A benchmark-level switch to the model favored by a 20-task labeled pilot achieves both higher performance and lower cost than always using the stronger model. Agent interventions should be judged by which failure they repair and under which configuration.",
    "published": "2026-11-22T07:25:04Z",
    "updated": "2026-11-22T07:25:04Z",
    "categories": [
      "cs.LG",
      "cs.AI",
      "cs.CL"
    ],
    "url": "https://arxiv.org/abs/2611.29290"
  },
  {
    "id": "2611.29288",
    "title": "Robust Concept Erasure in Text-to-Image Models via Simulating Brain Functional Localization",
    "authors": [
      "Manyi Li",
      "Yufan Liu",
      "Bing Li",
      "Xia Wu",
      "Ziyu Li",
      "Weiming Hu"
    ],
    "abstract": "Concept erasure in text-to-image models aims to prevent a target concept from appearing in generated images while preserving general image generation capability. However, erased concepts can still be reactivated by attacks. Prior attacks mainly search text or image input spaces, leaving the initial latent space underexplored. To address this gap, we introduce IVO (Initial latent Variable Optimization), a new concept reactivation attack that changes the starting point of image generation by optimizing the initial latent. Comprehensive experiments across 8 erasure methods show that IVO reactivates erased concepts more effectively than the attack baselines, revealing a blind spot in erasure robustness evaluation. This motivates us to localize model components associated with the target concept and then treat them as intervention sites for more robust concept erasure. We propose CeFlune (Concept Erasure via Functional Localization of Unit Neurons), which adapts brain functional localization to text-to-image models. CeFlune defines linear modules as Unit Neurons and localizes concept-responsive ones by comparing their response trajectories in the model's task and resting states. It then updates the localized Unit Neurons to constrain their responses and the erased model's predictions. Across U-Net diffusion and flow-matching transformer architectures, CeFlune achieves a favorable balance between concept erasure and general image generation capability in comparisons with up to 15 baseline methods. Under IVO and 4 other evaluated attacks, CeFlune also shows lower concept reactivation.",
    "published": "2026-11-22T07:20:34Z",
    "updated": "2026-11-22T07:20:34Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2611.29288"
  },
  {
    "id": "2611.29286",
    "title": "LLM-Based Assistant for Dog Care Guidance",
    "authors": [
      "Abubakar Sadiq Shittu",
      "Venkat Gopu",
      "Arshita Sharma",
      "Jacob Kennedy"
    ],
    "abstract": "This study investigates whether domain grounding through Retrieval-Augmented Generation (RAG) and parameter-efficient fine-tuning using Low-Rank Adaptation (LoRA) can enhance the accuracy and reliability of pet care advice generated by large language models (LLMs). We curated a dataset of breed-specific dog care information and used it to develop two systems: a RAG pipeline based on TinyLlama-1.1B-Chat-v1.0, and a fine-tuned LLaMA-3.2-1B model adapted using LoRA. Both systems were evaluated on 15 dog care questions. The RAG model achieved a perfect average score of 2.0, outperforming the fine-tuned model (mean = 1.47). Statistical analyses, including Welch's t-test, Mann-Whitney U, and Wilcoxon signed-rank tests (all p < 0.05), confirmed the significance of the performance gap. Our findings suggest that retrieval-based domain grounding leads to more accurate, consistent, and trustworthy responses than standalone fine-tuning in specialized LLM applications.",
    "published": "2026-11-22T07:19:38Z",
    "updated": "2026-11-22T07:19:38Z",
    "categories": [
      "cs.CL",
      "cs.AI",
      "cs.IR"
    ],
    "url": "https://arxiv.org/abs/2611.29286"
  },
  {
    "id": "2611.29283",
    "title": "ARRANGE: Agentic Skills for Layering Vocals",
    "authors": [
      "Henry Tan",
      "Eidee Tan"
    ],
    "abstract": "Adding a singing voice to an existing piano recording requires decisions about melody, syllable placement, pronunciation, timing, and vocal register. ARRANGE organizes this work as a sequence of agent skills with readable intermediate artifacts and composer approval checkpoints. An LLM translates instructions in plain English, notes played on a keyboard, and vocal references into local edits; deterministic scripts validate and apply those edits before open audio models render the result. The Score Canvas makes note, syllable, and pronunciation decisions inspectable and editable. In a benchmark of 16 revision requests, three draws per request, and five LLMs, typed edits achieved exact-change correctness of 0.83-0.98, compared with 0.33-0.69 for whole-plan rewriting without ARRANGE instructions. A separate score-editing benchmark and a first-person worked example examine the interaction between representations and corrections. Author listening evaluations further explore voice transfer and register selection, including 185 listening presentations across eight copied voices. These evaluations support the value of constrained editing and expose limits of both model execution and listening measures. The contribution is an interaction architecture for retaining musical decisions through inspectable intermediate representations, rather than a new singing model or evidence of general usability.",
    "published": "2026-11-22T07:11:03Z",
    "updated": "2026-11-22T07:11:03Z",
    "categories": [
      "cs.SD",
      "cs.HC",
      "cs.MA"
    ],
    "url": "https://arxiv.org/abs/2611.29283"
  },
  {
    "id": "2611.28883",
    "title": "Health Ikigai: Semantic Conversational Interfaces for Wearable Health Data to Support Behavioral Change for Senior Indian",
    "authors": [
      "Md Haseen Akhtar",
      "Hansoo Lee",
      "Rafael A. Calvo"
    ],
    "abstract": "In ubiquitous health contexts, wearable feedback is often encountered in brief, interrupted moments of everyday life. However, many wearable and mobile health systems still present personal health data through numerical dashboards, leaving users and health coaches to interpret trends, thresholds, and deviations on their own. This interpretive burden may be especially relevant for adults aged 50-65 in India, where digital literacy, health literacy, language, and daily routines can shape how health technologies are understood and used. We present Health Ikigai, a design-oriented proof-of-concept framework that reframes wearable activity feedback from dashboard-based numerical interpretation to semantic conversational feedback. The prototype transforms replayed wearable-derived activity data into baseline-aware triggers, plain-language feedback, limited-turn conversational prompts, and coach-facing review summaries. A preliminary formative evaluation with ten adults in India suggests that participants perceived the interaction as understandable, lightweight, supportive, and actionable. We discuss design implications for low-burden wearable health interfaces that preserve coach oversight while reducing users' interpretive work.",
    "published": "2026-11-21T15:59:43Z",
    "updated": "2026-11-21T15:59:43Z",
    "categories": [
      "cs.HC"
    ],
    "url": "https://arxiv.org/abs/2611.28883"
  },
  {
    "id": "2611.28881",
    "title": "FormaFin: Verifiable Financial Analysis with Solver-Guided Reinforcement Learning",
    "authors": [
      "Bethel Hall",
      "William Eiers"
    ],
    "abstract": "Formally verifying financial analyses generated by large language models (LLMs) remains challenging as financial rules are largely expressed in natural language and rarely have corresponding formal specifications. Training language models to formalize these rules is hindered by the scarcity of labeled data and reliable training signals, while confidential financial data favor small models that run locally. We introduce FormaFin, a framework that trains small open language models to translate financial rules into reusable SMT formulas. FormaFin integrates teacher distillation with reinforcement learning using an SMT solver to compute rewards from numerical thresholds stated in financial rules. We evaluate FormaFin on corporate loan monitoring, in which lenders check borrowers' financial figures against loan agreements. To evaluate our framework, we curate \\bench{}, a benchmark containing 143 loan agreements and 2,527 questions covering compliance, earnings cushion, and debt capacity. Our results show that a 7B formalizer achieves 94.8\\% accuracy, outperforming open LLMs up to ten times larger. Across three model families, accuracy ranges from 92.6 to 96.8\\%. Our framework also detects 95.6 to 99.7\\% of errors in other LLMs' financial analyses. We make FormaFin and \\bench{} publicly available.",
    "published": "2026-11-21T15:56:56Z",
    "updated": "2026-11-21T15:56:56Z",
    "categories": [
      "cs.AI",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2611.28881"
  },
  {
    "id": "2611.28878",
    "title": "Eidetic Code World Model",
    "authors": [
      "Wenqing Tian",
      "Zijian Zhang",
      "Qiang Liu",
      "Liang Wang"
    ],
    "abstract": "Executable code can preserve a world's structural layout, yet video renderers frequently alter the appearance of previously visited places once they leave the camera view. We present Paintress, a code-conditioned world model that couples an executable geometric proxy with an independently parameterized 3D Gaussian appearance memory in a shared metric coordinate frame. While the proxy enforces structural and visibility constraints, 3D Gaussians capture the visual realization synthesized by emitted observations. To balance stable incremental fusion with consistent readout, Paintress separates writing from reading: newly emitted frames update a persistent raw Gaussian map under confidence-gated selection, whereas a cloned reader copy is globally refined against the observation archive and rendered with coverage masks to condition generation. We also introduce Expedition-33, a benchmark for generated-appearance retention across 11 static scenes, five route families, and 15, 30, and 60 s target absences (165 settings per system). Excluded from the opening image, targets are synthesized during a shared prefix and scored against each system's own first visit at matched return cameras. Across ten systems (1,650 videos), Paintress achieves 0.1220 ROI-LPIPS, 0.0613 MAE, and 52.12% detail retention (vs. 0.2731, 0.1401, and 10.91% for CWM), with lower discrepancy at 60 s (0.1630) than CWM, AgentGarten, and Lyra 2.0 achieve at 15 s.",
    "published": "2026-11-21T15:51:16Z",
    "updated": "2026-11-21T15:51:16Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2611.28878"
  },
  {
    "id": "2611.28873",
    "title": "NAT: Scaling Causal Neural Action Tokenizers Across Embodiments",
    "authors": [
      "Ahad Jawaid",
      "Alexander Swerdlow",
      "Yu Xiang"
    ],
    "abstract": "Action tokenizers let robot policies treat control as autoregressive next-token prediction. As these policies are trained on larger and more diverse datasets, they will need a universal tokenizer that can encode actions from many embodiments and data sources, including ones it has not seen. We study action tokenization at scale, training on 49k hours of action data from real-world robots, handheld grippers, simulation, and humans. We introduce Neural Action Tokenizer (NAT), a causal tokenizer whose decoder lets actions be executed as their tokens are generated. Across four simulation benchmarks, NAT outperforms FAST and prior neural action tokenizers when tokenizing unseen robot embodiments, and in vision-language-action models it outperforms FAST+ across four benchmarks and on a real robot when acting through its tokens. NAT tokens also close the performance gap to a flow-matching action head on some benchmarks while lowering the inference latency for first actions. Our experiments also find that robot data may not be necessary to learn an effective action space: a NAT trained only on human hand motion performs close to tokenizers trained on robot data.",
    "published": "2026-11-21T15:43:07Z",
    "updated": "2026-11-21T15:43:07Z",
    "categories": [
      "cs.RO",
      "cs.AI",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2611.28873"
  },
  {
    "id": "2611.28872",
    "title": "SENSA: Visual-to-Brain Generation with Individualized Subject-State Transfer and Adaptation",
    "authors": [
      "Yihang Zou",
      "Chunmei Qing",
      "Ruixi Liang",
      "Haichuan Wei",
      "Junpeng Tan",
      "Qifan Yang",
      "Wanxiang Luo",
      "Haodong Li",
      "Xiangmin Xu",
      "Yefeng Zheng"
    ],
    "abstract": "Visual-to-brain encoding predicts neural responses to visual stimuli, supporting visual cognition research and neural decoding. However, challenges in disentangling shared from image-specific activity, together with inter-subject distribution shifts and representational heterogeneity, limit accurate encoding and cross-subject generalization with limited calibration data. We introduce SENSA, a structured continuous neural response generation framework that separates shared activity from image-dependent responses and calibrates a compact subject state. An independent response prior captures shared activity, while complementary visual descriptors drive separable sensor-time bases and a shared Response Refiner. Subject-Adaptive Factor Transport adjusts the spatiotemporal expression of shared bases, while Source-Grounded Residual Memory predicts image-dependent corrections in source-response coordinates. Together, they personalize a frozen generator using limited paired support. Experiments demonstrate that the generation backbone outperforms recent generators across three datasets, with image-identity perturbations confirming stimulus specificity. Using only 400 paired images, electroencephalography (EEG) and the Natural Scenes Dataset (NSD) calibration achieve residual Pearson correlations of 0.1091 and 0.2995, respectively, demonstrating effective brain-response generation and cross-subject adaptation.",
    "published": "2026-11-21T15:41:45Z",
    "updated": "2026-11-21T15:41:45Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2611.28872"
  },
  {
    "id": "2611.28871",
    "title": "KineState-SWAM: A Surgical World Action Model with Explicit Kinematics and Causal Interaction Dynamics",
    "authors": [
      "Rulin Zhou",
      "Yujie Ma",
      "Rui Tang",
      "Qiujie Song",
      "Wanhao Liu",
      "Guoheng Ma",
      "Liangjing Shao",
      "An Wang",
      "Hongliang Ren"
    ],
    "abstract": "Existing surgical world models often leave implicit how instrument motion drives localized tissue responses and how interaction history informs subsequent actions. We introduce KineState-SWAM, a surgical world-action model coupling action prediction and video generation through a persistent interaction state, separating kinematically determined instrument motion from learned scene evolution. A flow-matching policy predicts joint trajectories conditioned on interaction state, robot configuration, and task instruction. Kinematic Geometry Conditioning converts these trajectories into surface-motion tokens and spatially aligned instrument renderings using calibrated URDF kinematics. Causal Interaction Dynamics recurrently updates the state through geometry-guided attention and motion-aligned feature transport, carrying interaction history into subsequent action predictions without intermediate video synthesis. The State-Geometry Adapter combines state-dependent spatial modulation with localized geometric residuals to guide video generation. Interaction-aware supervision emphasizes tissue responses near instrument working regions. We introduce dVRK-Chole5.2k, comprising 5,255 videos spanning 17 surgical tasks. Experiments demonstrate improved action accuracy and video fidelity over evaluated baselines within matched action-conditioning settings. Ablations support preserving and transporting interaction states for long-horizon prediction.",
    "published": "2026-11-21T15:38:18Z",
    "updated": "2026-11-21T15:38:18Z",
    "categories": [
      "cs.CV",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2611.28871"
  },
  {
    "id": "2611.28870",
    "title": "Postpartum Sense-Making and AI in a Fragmented Care System",
    "authors": [
      "Diana Freed",
      "Maja Mishevska"
    ],
    "abstract": "Postpartum women must navigate health information across a fragmented landscape of clinicians, peers, online communities, influencers, and, increasingly, large language models (LLMs). Existing evaluations of LLMs in health contexts primarily ask whether systems provide accurate, safe, and readable information. We argue that these criteria, while essential, are insufficient for understanding how LLMs may affect postpartum care. LLMs enter an information ecology in which women are already required to reconcile competing forms of expertise, determine whether their experiences are normal or concerning, and decide when and where to seek care. At the same time, online representations of motherhood and femininity shape which postpartum experiences are made visible and what forms of self-management are expected of women. Drawing together research on postpartum care gaps, online help-seeking, influencer cultures, gendered responsibility, and AI-supported health information, we position LLMs as emerging intermediaries within this broader care infrastructure. We argue that evaluating postpartum AI requires examining not only information quality, but also how these systems shape epistemic coordination, transitions to formal care, and the distribution of responsibility for making fragmented systems of care work.",
    "published": "2026-11-21T15:37:19Z",
    "updated": "2026-11-21T15:37:19Z",
    "categories": [
      "cs.HC",
      "cs.CY"
    ],
    "url": "https://arxiv.org/abs/2611.28870"
  },
  {
    "id": "2611.28861",
    "title": "\"I feel like AI is just everywhere\": A longitudinal qualitative study on parents' perceptions, use, and mediation of GenAI",
    "authors": [
      "Jennica Li",
      "Shirley Zhang",
      "Dakota Sullivan",
      "Bilge Mutlu",
      "Heather Kirkorian",
      "Kassem Fawaz"
    ],
    "abstract": "GenAI has developed rapidly over the last few years, yet few longitudinal studies exploring how individuals' experiences with GenAI have changed over time exist. Even fewer studies have focused on families with children, despite the opportunity to explore how parents have balanced their needs, their children's development, and the fast pace in which technology changes. To better understand how parents' perceptions, use, and mediation of GenAI shifted over two years, we interviewed 10 parents who had participated in a prior study about their families' experiences with GenAI. Parents had shifted from thinking GenAI was novel to feeling like it was unavoidable, characterizing GenAI as a limited tool to believing GenAI development needed to be regulated, and focusing on their personal mediation strategies to wanting systemic plans to curb GenAI's long-term consequences. We position our findings within the context of parental mediation of technology and increasing collective mitigation of GenAI-related risks.",
    "published": "2026-11-21T15:21:01Z",
    "updated": "2026-11-21T15:21:01Z",
    "categories": [
      "cs.HC"
    ],
    "url": "https://arxiv.org/abs/2611.28861"
  },
  {
    "id": "2611.28853",
    "title": "CivilCADBench: Benchmarking Multimodal LLMs for Understanding, Reconstructing, and Designing Civil Engineering Drawing Sets",
    "authors": [
      "Zelin Zheng",
      "Difei Wu",
      "Xinyan Liu",
      "Minghong Chen",
      "Antoni B. Chan",
      "Difan Zou"
    ],
    "abstract": "Civil infrastructure is designed, built, and maintained through engineering drawing sets, yet preparing and revising them remains labour-intensive and calls for automation. Multimodal large language models (MLLMs) are promising candidates, but assessing them requires a benchmark grounded in real engineering practice. We introduce CivilCADBench, a benchmark for understanding, reconstructing, and designing civil engineering drawing sets, built from real infrastructure drawings and source CAD files containing over 250,000 CAD entities. Unlike parametric 3D CAD models, these drawings are dense, layered, and multi-sheet; and since prints are lossy projections with no pixel trace of layers, a file can print correctly yet remain wrongly organised. CivilCADBench comprises three task families of increasing difficulty: understanding tasks are evaluated with 2,183 expert-reviewed questions ranging from single sheets to whole sets, while reconstruction and design tasks are agentic, requiring models to rebuild printed pages as editable CAD files, either as single pages or entire drawing sets, and to produce new designs. These tasks are performed across 232 pages, 28 sets, and 19 design tasks, and evaluated by a deterministic scorer that compares model outputs with the designers' source files on geometry, layers, text, and dimensions. We evaluate seven frontier MLLMs on CivilCADBench, and find that they read and redraw printed content accurately but recover the file structure poorly: the best model scores above 90% in understanding and single-page reconstruction, yet only 60% on layer assignment and 48% on design. Grounded in real engineering practice, CivilCADBench exposes both the capabilities and the limitations of frontier models in professional civil engineering, laying a foundation for next-generation models and agentic systems for intelligent civil engineering.",
    "published": "2026-11-21T15:08:36Z",
    "updated": "2026-11-21T15:08:36Z",
    "categories": [
      "cs.CV",
      "cs.SE"
    ],
    "url": "https://arxiv.org/abs/2611.28853"
  },
  {
    "id": "2611.28850",
    "title": "MQCODet: Modality Quality-Guided Collaborative Optimization for UAV-Based RGB-T Tiny Pedestrian Detection",
    "authors": [
      "Hui Li",
      "Jianbo Ma",
      "Hui Luo",
      "Guanglin Qi",
      "Zhixing Wang",
      "Haorui Zuo",
      "Jianlin Zhang"
    ],
    "abstract": "Unmanned aerial vehicle (UAV)-based RGB-thermal (RGB-T) remote sensing provides complementary visual and thermal information for pedestrian perception under complex aerial observation conditions. However, detecting tiny pedestrians in UAV-based RGB-T imagery remains challenging due to cross-modal spatial heterogeneity, manifested as modality quality imbalance and spatial position misalignment. Existing RGB-T detectors primarily address these challenges at the feature fusion stage, without establishing an effective coupling between feature fusion and object localization, potentially resulting in suboptimal detection performance. To address this limitation, we introduce a Modality Quality-Guided Collaborative Optimization Detector (MQCODet), which extends modality quality from a fusion prior to a localization supervision cue. Specifically, we propose a Dynamic Calibration and Region-Aware Fusion (DCRF) module that progressively refines cross-modal spatial alignment and performs region-aware fusion to generate reliable multi-scale features and a scene-level modality quality prior. We further design an Efficient Contextual Interaction (ECI) encoder to enhance multi-scale feature interaction while preserving fine-grained spatial details. Moreover, we propose a Modality-Aware Adaptive (MAA) loss that incorporates the modality prior and object scale to adaptively balance spatial consistency and geometric similarity for localization supervision. Extensive experiments demonstrate that MQCODet surpasses state-of-the-art methods on two UAV-based RGB-T tiny pedestrian detection benchmarks while achieving real-time inference on the edge platform.",
    "published": "2026-11-21T15:03:50Z",
    "updated": "2026-11-21T15:03:50Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2611.28850"
  },
  {
    "id": "2611.28849",
    "title": "Guarding with Judgment: Learning to Intervene for Multimodal Safety",
    "authors": [
      "Jipei He",
      "Cheng Cheng",
      "Liuguo Wang",
      "Zihan Wen",
      "Changlin Yu",
      "Wentao Song",
      "Suyun Zhao"
    ],
    "abstract": "When visual context makes an ordinary request unsafe to answer as asked, a blanket refusal may leave the user's need unresolved. Choosing how to help requires distinguishing an established hazard from a condition that still needs verification, a distinction that binary safety labels leave unspecified. We formulate this decision through four actions: allow, warn, review, and refuse. To ground these decisions in verifiable evidence, we build a corpus of 20,126 training audits and the JudiBench benchmark, connecting each action to diagnostic judgments, source evidence, and controlled context changes. Our guard, JudiAct, separately states what the source establishes, what condition governs the help, and how the rules apply. It then checks these three brief review items against the original inputs to predict diagnostic labels and a handling action. Supervised training learns individual judgments while comparing label assignments across related cases. A second stage swaps one review item at a time, using the resulting audit feedback to refine review generation. On JudiBench, JudiAct improves request and answer Macro-F1 by more than 28 percentage points over its 4B backbone. Across nine public benchmarks, it outperforms state-of-the-art guards on the mean delivered-answer score in both pre-generation and post-generation settings, cutting MM-SafetyBench attack success from 40.78% to 25.30%.",
    "published": "2026-11-21T15:02:04Z",
    "updated": "2026-11-21T15:02:04Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2611.28849"
  },
  {
    "id": "2611.28711",
    "title": "When Local Semantics Disagree: Learning to Detect Fake News through Weakly Supervised Cross-Modal Reasoning",
    "authors": [
      "Zeheng Wang",
      "Hao Zhang",
      "Yige Wang",
      "Xi Xiao",
      "Hao Xu"
    ],
    "abstract": "The rapid proliferation of multimodal social media content has made fake news detection a pressing challenge for the vision-language community. Most existing approaches rely on coarse global similarity between text and images, which overlooks subtle, uneven cross-modal inconsistencies -- such as sentiment-scene mismatches, object-level manipulations, or semantic dissonance between visual and textual cues. Moreover, these models treat all inconsistencies as equally informative, ignoring domain-specific variation in how such conflicts manifest, which limits both generalization and interpretability. To address these challenges, we propose DMIL, a dual-branch multiple instance learning framework that formulates multimodal fake news detection as a weakly supervised learning problem. Each news article is treated as a bag of visual and textual instances processed through two complementary branches: an embedding-space branch that aggregates global semantics via expert-guided modality fusion, and an instance-space branch that models cross-modal inconsistencies across local-to-global granularities. A retrieval-augmented, domain-adaptive router further contextualizes inconsistencies using retrieved domain exemplars and dynamically fuses multi-level cues. Extensive experiments on public misinformation benchmarks demonstrate that DMIL achieves competitive state-of-the-art performance and demonstrates strong discriminative capability against fake news across different domains.",
    "published": "2026-11-21T10:13:29Z",
    "updated": "2026-11-21T10:13:29Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2611.28711"
  }
];
