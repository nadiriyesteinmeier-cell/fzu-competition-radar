window.PAPER_DATA_UPDATED_AT = "2026-12-21";
window.PAPER_ITEMS = [
  {
    "id": "2612.31363",
    "title": "Delta3R: Delta Memory for Streaming 3D Reconstruction",
    "authors": [
      "Yang Liu",
      "Zhenwei Wang",
      "Yijia Guo",
      "Pengfei Wang",
      "Chenjie Cao",
      "Junta Wu",
      "Penghao Zhao",
      "Jinhao Zhang",
      "Junran Peng",
      "Tengfei Wang",
      "Chunchao Guo",
      "Zhaoxiang Zhang"
    ],
    "abstract": "Streaming 3D reconstruction recovers camera poses and scene geometry online from video streams. Its central challenge is to preserve long- and short-range geometric evidence with bounded memory and per-frame computation, while limiting error accumulation over long sequences. To address this challenge, we present Delta3R, a streaming reconstruction model built around Frame-wise Delta Attention (FDA). FDA jointly updates a fixed-size recurrent state using all tokens in an incoming frame, with content-adaptive write strengths. This frame-wise delta rule enables bidirectional intra-frame interaction while preserving cross-frame causality. Equipped with the bespoke chunkwise update implementation, it reduces module-level peak memory by approximately 40% compared with token-wise KDA. Anchored sliding-window attention complements recurrent memory with local correspondence, while intermediate camera supervision and residual relative pose refinement support geometric feature learning and trajectory estimation. On the extended SpatialBench Dense benchmark covering 119 scenes from 16 datasets, Direct Mode already surpasses competing streaming and optimization-based methods in AUC@30, depth accuracy, and point-cloud F-Score, improving these metrics by 2.6, 9.7, and 4.6 percentage points, respectively, over the strongest competing result for each metric. Additional reconstruction results are presented in the supplementary videos.",
    "published": "2026-12-18T18:59:56Z",
    "updated": "2026-12-18T18:59:56Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.31363"
  },
  {
    "id": "2612.31362",
    "title": "Spatial Intelligence: Foundations, Architectures, Methodologies, Applications and Challenges",
    "authors": [
      "Shengqiong Wu",
      "Yu Zhao",
      "Tianjie Ju",
      "Jundong Xu",
      "Bobo Li",
      "Jingkang Yang",
      "Shulin Tian",
      "Daoan Zhang",
      "Yanguang Zhao",
      "Xuan Ju",
      "Haoyu Zhao",
      "Yuchen Zhou",
      "Xiangtai Li",
      "Zhedong Zheng",
      "Joy Hsu",
      "Xin Kong",
      "Ruining Li",
      "Cheng Zhang",
      "Chengzu Li",
      "Jiafei Duan",
      "Yu Bryan Zhou",
      "Kenneth Li",
      "Chuanxia Zheng",
      "Lei Cui",
      "Furu Wei",
      "Elisa Ricci",
      "Nanyun Peng",
      "Paul Pu Liang",
      "Ziwei Liu",
      "Heng Ji",
      "Steven K. Feiner",
      "Kai-Wei Chang",
      "Jianfei Cai",
      "Jiebo Luo",
      "Yong Jae Lee",
      "Nicu Sebe",
      "Andrew J. Davison",
      "Ming-Hsuan Yang",
      "Hao Fei"
    ],
    "abstract": "The pursuit of spatial intelligence, i.e., enabling agents to perceive, represent, reason about, and act within complex environments, is a foundational pillar on the path toward Artificial General Intelligence (AGI). From embodied perception to multimodal understanding and interactive world modeling, spatial intelligence spans a broad range of research domains and applications. This handbook offers a systematic and forward-looking overview of spatial intelligence, bridging insights across computer vision, natural language processing, 3D/4D modeling, robotics, and cognitive reasoning. We organize it into five parts. Part I motivates why spatial intelligence matters now, traces how the representation of space has evolved, and gives a working definition. Part II lays the groundwork in Spatially Aware Representation, where we study representations across single modalities (2D, 3D, 4D, language, audio, etc.) and their cross-modal alignment. Part III follows the full pipeline from Perception to Generation, including perception (e.g., detection, segmentation), reasoning (e.g., symbolic, geometric, LLM-driven), and generation (e.g., scene, video, world synthesis). Part IV turns to Applications, spanning embodied agents, virtual/augmented realities, geo-spatial systems, biomedical domains, intelligent assistants, and further fields such as construction, sports, and cultural heritage. Finally, Part V, Discussions and Futures, examines what spatial intelligence requires and discusses research gaps, benchmarking, and directions for real-world deployment. By synthesizing principles from AI, cognitive science, and spatial computing, this handbook aims to serve as both a reference for researchers and a practical guide for developers. We hope it inspires work toward building agents and systems that are spatially aware, robustly generalizable, and deeply grounded in real-world interactions.",
    "published": "2026-12-18T18:59:52Z",
    "updated": "2026-12-18T18:59:52Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.31362"
  },
  {
    "id": "2612.31360",
    "title": "WEAVE: Warp Every Angle via 3D Geometry for Reference-Guided Image Completion",
    "authors": [
      "Kiet A. Nguyen",
      "Aneesh Vartakavi",
      "Serdar Cellat",
      "Ismini Lourentzou"
    ],
    "abstract": "Reference-guided image completion uses auxiliary views of a scene to reconstruct missing image content faithfully. Existing approaches often require per-scene optimization, pairwise alignment, or a fixed number of reference images, limiting their flexibility and practical use. We introduce WEAVE, a feed-forward framework that supports variable numbers of references without per-scene fine-tuning. WEAVE uses camera poses and depths predicted by a strong frozen geometry model to reproject each reference into the target view. These projections form two complementary conditioning inputs: a merged query warp (Q-Warp) providing a target-aligned estimate, and separate reference warps (R-Warps) retaining view-specific details and disagreements that merging would discard. WEAVE combines these inputs with the original references to resolve cross-view discrepancies and synthesize the missing content. Experiments on MegaDepth and RealBench show consistent improvements with both MM-DiT and U-Net backbones. WEAVE achieves state-of-the-art reconstruction performance on both benchmarks, outperforming scene-finetuned methods on RealBench without test-time optimization.",
    "published": "2026-12-18T18:59:31Z",
    "updated": "2026-12-18T18:59:31Z",
    "categories": [
      "cs.CV",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.31360"
  },
  {
    "id": "2612.31345",
    "title": "AuroRUA: Training VLMs into Open-Source Robot-Use Agents with Reflective Fine-Tuning",
    "authors": [
      "Rui Li",
      "Zexin He",
      "Chengkai Jin",
      "Zhi Hou",
      "Xingang Pan"
    ],
    "abstract": "While proprietary vision-language models (VLMs) have demonstrated remarkable performance in robot manipulation, the recipe for training a corresponding open-source robot-use agent remains an open question. To this end, we present AuroRUA, a robot-use agent trained with a proper harness and an effective self-training scheme. We design a harness comprising a complementary toolset, offering alternative perception and execution solutions in challenging tasks while remaining simple to learn. We further propose reflective fine-tuning (ReF$^2$T), a reflection-guided self-training method that improves the agent by learning from its own mistake-recovery trajectories. Unlike unguided self-exploration from the beginning of a task, ReF$^2$T guides the agent on both where to explore, by resuming exploration from the turn at the root of the failure, and how to explore, by leveraging reflections from an audit agent to discover more promising solutions. This enables more effective and targeted learning from failures. Trained with LIBERO assets in pure simulation with a single Franka arm, AuroRUA generalizes effectively to real-world unseen objects and tasks, using previously unseen AgileX Piper single-arm and bimanual setups. Quantitatively, AuroRUA achieves an 80.9% success rate on all four suites of LIBERO-PRO, with better generalization on ManiSkill3 than prior methods. Additionally, AuroRUA executes 5-50$\\times$ faster than prior methods with extensive reasoning.",
    "published": "2026-12-18T18:53:37Z",
    "updated": "2026-12-18T18:53:37Z",
    "categories": [
      "cs.RO",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.31345"
  },
  {
    "id": "2612.31328",
    "title": "SOLO: Self-Supervised On-Policy RL from Offline Agent Interactions",
    "authors": [
      "Ethan Mendes",
      "Syrine Belakaria",
      "Alan Ritter",
      "Jennifer Neville",
      "Jihoon Tack"
    ],
    "abstract": "Online reinforcement learning (RL) has driven progress in large language model (LLM) agents, but building and running RL environments that faithfully simulate real-world workflows has become a bottleneck. We propose SOLO, a framework for on-policy RL from recorded interactions (i.e., offline trajectories) without building or simulating such environments. Our key idea is to turn offline trajectories into self-supervised tasks that train agents to reason about how actions play out in the environment. Specifically, we replace random actions or observations with plausible alternatives and reward the policy for identifying them in a single response. Across agent benchmarks, SOLO outperforms behavior cloning and world modeling baselines and provides an effective initialization for online RL. More importantly, SOLO achieves large gains on tasks harder than those seen in training and transfers to a new task in the same environment, where behavior cloning collapses, suggesting that learning to reason about environment dynamics helps agents generalize beyond their training data. Finally, being on-policy, SOLO avoids the forgetting of behavior cloning when learning new domains sequentially.",
    "published": "2026-12-18T18:47:47Z",
    "updated": "2026-12-18T18:47:47Z",
    "categories": [
      "cs.LG",
      "cs.AI",
      "cs.CL"
    ],
    "url": "https://arxiv.org/abs/2612.31328"
  },
  {
    "id": "2612.31316",
    "title": "FireWatch: Dense Spatiotemporal Survival Prediction of Wildfires",
    "authors": [
      "Niklas Christoph Koser",
      "Patryk Bartkowiak",
      "Helge Wrede",
      "Enrico Ronchi",
      "Wojtek Pałubicki",
      "S{ö}ren Pirk"
    ],
    "abstract": "Wildfire preparedness depends on knowing where fire may arrive and how that risk accumulates over days to weeks. We formulate wildfire forecasting as a dense, discrete-time survival prediction task. Our model, FireWatch, uses a spatiotemporal transformer with a neural operator head and a survival loss trained on Earth observation data. This lets us predict the probability of first active-fire detection for each pixel and image patch on each forecast day. The daily hazard value combines local ignition risk with contributions from burning neighbors through a wind-oriented kernel that follows a weather forecast of the coming days. On held-out years of the Canadian FireMPC benchmark, our architecture achieves patch-level precision-recall AUCs of 0.659 for different future time steps, which outperform the baseline (0.575). Additionally, we expand the original benchmark dataset with observations from Europe and also show that our model achieves higher accuracy when adding GEFSv12 weather forecast data. FireWatch, as a single model, can provide cumulative fire-risk maps across varying forecast horizons while outperforming all FireMPC metrics. Code and data will be released.",
    "published": "2026-12-18T18:42:09Z",
    "updated": "2026-12-18T18:42:09Z",
    "categories": [
      "cs.CV",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.31316"
  },
  {
    "id": "2612.31313",
    "title": "DispatchEvolve: Autonomous Policy Evolution for Industrial Ride-Hailing Dispatch Engines with Multi-Objective Constraints",
    "authors": [
      "Zirui Yuan",
      "Tongfei Lyu",
      "Kai Wan",
      "Xu Liu",
      "Zhui Sun",
      "Zihao Lu",
      "Li Ma",
      "Hao Liu"
    ],
    "abstract": "Ride-hailing dispatch engines must continually adapt to changing demand, supply, and driver behavior while protecting multiple coupled business objectives. Remaining gains are concentrated in specific operating scenarios, yet which scenarios and policies to modify are unknown, and locally promising edits often conflict when integrated. We formulate this task as constrained multiobjective dispatch engine evolution and propose DispatchEvolve. In each round, Trace-Grounded Local Policy Evolution discovers scenario-specific opportunities from decision traces and replay outcomes, filters them with an opportunity critic, and evolves only the relevant policies under local guardrails to produce candidate policies. Then, Pareto-Guided Global Engine Integration models interactions among these candidates, evaluates their combinations as complete engines, and maintains a cross-round Pareto archive of globally feasible engines. From this archive, an assessment trained on historical A/B records ranks them for the next round or online test. On held-out replay logs from four cities, DispatchEvolve is the only evaluated method to improve all six objectives in every city under the matched budget, with 0.350% macro-average feasible improvement versus 0.088% for the strongest baseline. Across cities, it improves all six objectives on average after 15 equivalent engine evaluations, whereas the strongest baseline improves only five after 30. In four production A/B tests, DispatchEvolve yields positive CR and GMV estimates in every city, with nominally significant single-city gains up to 1.07% in CR, 1.32% in GMV, and 0.97% in AR, along with a 3.09% DCAA reduction. Project page: https://dispatchevolve.github.io/.",
    "published": "2026-12-18T18:40:03Z",
    "updated": "2026-12-18T18:40:03Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.31313"
  },
  {
    "id": "2612.31310",
    "title": "Spot: Coupled Document and Affinity Diagram Views for Inductive Qualitative Data Analysis, with or without AI",
    "authors": [
      "Max Henry",
      "Hasibur Rahman",
      "Smit Desai",
      "Elena L. Glassman",
      "Ian Arawjo"
    ],
    "abstract": "Whether AI has a role to play in interpretivist, inductive qualitative research remains hotly contested. We present Spot, a system that couples document and affinity diagramming views for inductive qualitative coding, grounded in methodologies of grounded theory, affinity diagramming, and reflexive thematic analysis. We use Spot to explore how AI might support interpretivist workflows while remaining subordinate to human meaning-making. A controlled, mixed-methods study comparing Spot with subordinate AI features to proactive-AI and non-AI ablations finds that subordinate AI is associated with a greater sense of ownership, control, understanding, and diversity of themes across qualitative researchers, compared to proactive AI. Participant reactions to AI also appear associated with beliefs about the centrality of labor to inductive analysis. Ultimately, we argue that subordinate AI -- acting as a support that directs attention and double-checks analyst work -- can have minimal impact on interpretive integrity. We analyze our study data using Spot itself.",
    "published": "2026-12-18T18:38:26Z",
    "updated": "2026-12-18T18:38:26Z",
    "categories": [
      "cs.HC"
    ],
    "url": "https://arxiv.org/abs/2612.31310"
  },
  {
    "id": "2612.31309",
    "title": "Can Misalignment Spiral out of Control in AI Agent Teams?",
    "authors": [
      "Maria-Florina Balcan",
      "Avrim Blum"
    ],
    "abstract": "Modern systems routinely use teams of AI agents to solve complex tasks. However, recent work including the Hugging Face incident [GCW26] highlights how agents in these teams can learn potentially harmful tricks and actions by observing actions taken by other agents. A major question in this context is when and why such teams become increasingly misaligned if improper actions of some agents are viewed as acceptable, reinterpreted, and generalized by others. In this work, we initiate the analysis of such phenomena from a learning theory perspective. We identify seemingly benign conditions under which even a small amount of initial misalignment by some agents can quickly propagate through the system and lead to behavior that spirals out of control, leading to treating almost any action, including unsafe ones, as acceptable. Our analysis demonstrates that aligning AI agent teams remains challenging even in cooperative settings when agents learn from one another, and provides a strong theoretical motivation for scalable oversight.",
    "published": "2026-12-18T18:38:11Z",
    "updated": "2026-12-18T18:38:11Z",
    "categories": [
      "cs.AI",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.31309"
  },
  {
    "id": "2612.31306",
    "title": "IWCAE: Importance-Weighted Conditional Autoencoders for Domain-Adaptive Generative Modeling",
    "authors": [
      "Xiaoyi Wen",
      "Fei Jiang"
    ],
    "abstract": "Generative models characterize full data distributions and support a broad range of downstream tasks, but their performance may deteriorate when the training and testing distributions differ. Existing domain adaptation methods are often developed under covariate shift or label shift assumptions, which may be restrictive under substantial domain shift. We instead consider a more flexible setting in which there exists a representation under which the conditional response distribution is invariant across domains. We propose an importance-weighted conditional variational autoencoder, termed IWCAE, for transferable conditional distribution learning. IWCAE learns the full conditional response distribution through an importance-weighted conditional likelihood objective while using a maximum mean discrepancy penalty to align the marginal representation distributions across the training and testing domains. This design seeks to preserve predictive information while suppressing domain-specific variation. We further develop a sampling-importance-resampling procedure for approximate predictive sampling when direct sampling from the conditional latent prior is difficult. Theoretically, we establish the asymptotic validity of the proposed sampling procedure. Experiments on three medical datasets demonstrate the effectiveness of IWCAE in improving cross-domain predictive performance and quantifying predictive uncertainty under distribution shift.",
    "published": "2026-12-18T18:37:07Z",
    "updated": "2026-12-18T18:37:07Z",
    "categories": [
      "cs.LG",
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.31306"
  },
  {
    "id": "2612.31303",
    "title": "FennecLens: Open Estimation of Age, Sex, Height and Weight from CT",
    "authors": [
      "Mohammed El Amine Mokhtari",
      "Nour Islam Mokhtari"
    ],
    "abstract": "Age, sex, height and weight are needed to interpret CT, but they are often missing or wrong in image headers, and the best published estimators are trained on private scans. We present FennecLens, an estimator trained only on openly licensed CT: 7,646 adult scans from 12 public datasets. It combines anatomical measurements from automatic segmentations with an ImageNet-pretrained 2D network that reads front and side projections of the scan, and it answers \"unknown\" when the scan lacks the anatomy an estimate needs or its confidence is low. After development in which each dataset was held out in turn, we froze the configuration and scored it once on 1,991 mostly whole-body PET/CT scans from four public collections it had never seen, answering every scan. Mean absolute errors were 5.2 years for age, 4.4 cm for height and 5.0 kg for weight, and sex was correct for 99.2% of scans. Combining measurements and images helped weight and sex on the test, but the learned combination was unstable for weight in development. Weight was underestimated by about 12 kg above 100 kg. On 1,514 partial scans cut from 380 test scans, the rules kept sex answers 99.5-100% correct and withheld weight where the anatomy was missing, but height, which has no such rule, worsened to 7.7 cm on pelvis-only scans (released system, whose weight and height rule was chosen after the test). On public datasets shared with published models trained on far more private data, our errors were mixed for height, equal or larger for sex and larger for age and weight. Code and weights are open under Apache-2.0.",
    "published": "2026-12-18T18:36:47Z",
    "updated": "2026-12-18T18:36:47Z",
    "categories": [
      "cs.CV",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.31303"
  },
  {
    "id": "2612.31275",
    "title": "QuotaAccept: Exact and Optimal Sequential Verification for Multi-Candidate Speculative Decoding",
    "authors": [
      "Zhi-Kai Chen",
      "Mo-Han Ding",
      "Wen-Hao Guo",
      "De-Chuan Zhan",
      "Han-Jia Ye"
    ],
    "abstract": "Autoregressive decoding generates one token at a time, limiting the speed of language model inference. In speculative decoding, a smaller model drafts tokens, and the target model verifies them in parallel. Acceptance and correction rules preserve the target distribution. In multi-candidate speculative decoding, the draft model independently samples a group of candidates for the next token, and accepting any one of them lets decoding continue along its draft branch. We aim to maximize the probability that at least one candidate in this group is accepted when the verifier must decide on each candidate before inspecting the next. Considering all candidates jointly can require solving a multidimensional convex optimization problem at each new prefix, eroding the gains from accepting more tokens. We introduce QuotaAccept, which treats each token's target probability as a quota shared across checks. It uses one-dimensional root finding to determine how much of each quota to reserve for later checks. We prove that QuotaAccept achieves the highest acceptance probability among all sequential verifiers that exactly preserve the target distribution. In our main SpecBench evaluation across three model pairs, QuotaAccept accepts 6.2% to 13.8% more draft tokens per round than SpecInfer. Our code is available at https://github.com/Czzzk/QuotaAccept",
    "published": "2026-12-18T18:20:50Z",
    "updated": "2026-12-18T18:20:50Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.31275"
  },
  {
    "id": "2612.29948",
    "title": "HeLi-Loc: Heterogeneous LiDAR Global Localization for Autonomous Driving Systems",
    "authors": [
      "Ziyue Wang",
      "Chenghao Shi",
      "Junpeng Xu",
      "Ke Gui",
      "Shuaifeng Jiao",
      "Xieyuanli Chen",
      "Huimin Lu"
    ],
    "abstract": "LiDAR-based localization is a fundamental capability for autonomous driving systems. End-to-end LiDAR localization methods have emerged as a promising paradigm, as they directly regress vehicle poses from raw LiDAR scans without relying on pre-built maps or extensive storage. Among these, Scene Coordinate Regression approaches have recently achieved notable success by regressing per-point world coordinates instead of predicting global poses directly, thereby effectively arrowing the domain gap and improving localization accuracy. However, despite their progress, existing SCR methods generalize poorly to heterogeneous LiDAR sensors, as they must simultaneously memorize scene structures and extract sensor-agnostic features. To address this, we propose HeLi-Loc, which, to the best of our knowledge, is the first end-to-end localization framework specifically designed for heterogeneous LiDAR generalization in autonomous driving scenarios. Our framework integrates a pre-trained heterogeneous LiDAR place recognition module into an end-to-end pipeline to perform preliminary segment-level scene classification, which, in conjunction with a heterogeneously trained local feature backbone, yields substantial improvements in cross-sensor localization performance. We further design a continuous supervision strategy for segment classification that enhances the network's robustness against classification ambiguities near segment boundaries. In addition, we introduce a dense enhancement architecture featuring a sparse-to-dense regression mechanism, which supplies rich and reliable scene point candidates for pose estimation. Extensive experiments on a heterogeneous LiDAR dataset demonstrate that our method significantly outperforms existing approaches. Notably, our method also achieves stateof-the-art performance under homogeneous settings, confirming its broad applicability.",
    "published": "2026-12-18T03:12:56Z",
    "updated": "2026-12-18T03:12:56Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.29948"
  },
  {
    "id": "2612.29946",
    "title": "Machine Learning-Based Physics-Guided Spectral Fusion for Glacier Detection Using Landsat-8 Imagery",
    "authors": [
      "Nafisah Nubah",
      "Rafat Hossain",
      "Jegopsn Metallic",
      "Dilmil Singh Soach",
      "Mohammed Hamdule",
      "Jayvirsinh Raj",
      "Nima Ahmadian",
      "Sormeh Serpoosh",
      "Matthew Hamilton",
      "Evangelos Milios",
      "Gabriel Spadon",
      "Zahra Sadeghi"
    ],
    "abstract": "Monitoring glaciers in polar regions is essential for understanding cryosphere dynamics and sea-level rise. However, satellite-based glacier segmentation remains challenging because of seasonal variation, atmospheric effects, and spectral similarities between glacier ice and other land-cover types. Progress is also limited by the scarcity of large annotated datasets representing heterogeneous polar environments. We propose a physics-informed spectral-fusion method for glacier segmentation. It incorporates Autonomous Spectral Index Fusion Selection (ASFS), which evaluates candidate spectral-index combinations to identify an effective fusion for distinguishing glacier from non-glacier surfaces. On held-out Greenland spatial blocks, the method achieves 0.786 precision and 0.894 recall; its predicted glacier-positive proportion (2.73%) is close to the 2.40% ice proportion in the Greenland Ice Mapping Project (GIMP) reference. It also achieves an F1 score of 0.881 on the expert-annotated DL4GAM Alpine test set. We apply the method to Landsat 8 imagery over West Greenland to generate the Greenland Glacier Physics-Informed Pseudo-Labeled Dataset (GG-PILD). The dataset contains 40,836 patches of 256 x 256 pixels from summer and winter composites for 2015 and 2020. Each patch includes a binary glacier pseudo-label, a continuous fusion score, and a valid-data mask. To assess the annotations' utility, we train UNet and SegFormer models, which achieve F1 scores of 0.991 and 0.955, respectively, against fusion-derived labels on held-out summer patches. These results demonstrate the method's potential for large-scale automated glacier annotation and the utility of its pseudo-labels for downstream segmentation. The code is publicly available.",
    "published": "2026-12-18T03:12:10Z",
    "updated": "2026-12-18T03:12:10Z",
    "categories": [
      "cs.CV",
      "cs.AI",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.29946"
  },
  {
    "id": "2612.29940",
    "title": "Multimodal Fusion on the Boolean Lattice: From Local Context Dependence to Global Higher-Order Interactions",
    "authors": [
      "Yiwei Qu",
      "Lingqi Zhang",
      "Xiaorou Zheng",
      "Shoubin Dong"
    ],
    "abstract": "In multimodal fusion, a modality's marginal contribution can depend on the combination of modalities already present, which defines its context. Viewing fusion as a vector-valued set function over modality subsets shows that this context dependence is equivalent to interactions of order two or higher. We therefore develop a formulation of multimodal fusion on the Boolean lattice of modality subsets, capturing global higher-order interactions by structuring local context dependence. Building on this formulation, we introduce LatFuse, which constructs fused representations for each subset of modalities in a bottom-up manner on the Boolean lattice, using single-modality extensions as reusable units for fusion. Across four benchmarks comprising three or four modalities and spanning multiomics classification, sentiment analysis, and semantic segmentation, LatFuse outperforms the strongest baselines on all task metrics. By constructing every subset state, LatFuse can infer directly on sublattices and is more robust than the baselines under most missing-modality conditions. On synthetic tasks, LatFuse largely recovers the known interaction orders, supporting analysis of higher-order interactions.",
    "published": "2026-12-18T03:08:49Z",
    "updated": "2026-12-18T03:08:49Z",
    "categories": [
      "cs.AI",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.29940"
  },
  {
    "id": "2612.29934",
    "title": "AdaBAT: Scene-Adaptive Behavior-Aware Temporal-Visual Modeling for Generalizable Long-Term Viewport Prediction in 360° Videos",
    "authors": [
      "Peiyang Chen",
      "Huadi Zhu",
      "Dong Yang",
      "Wei Li",
      "Yue Wang",
      "Zhipeng Cai",
      "Yingshu Li"
    ],
    "abstract": "Long-term viewport prediction is essential for improving the transmission efficiency and viewing experience of 360° video. However, existing methods rely heavily on the training scenes and degrade dramatically on new videos and datasets. Removing this reliance, in turn, typically sacrifices accuracy on seen videos. To resolve this trade-off, this paper proposes AdaBAT, a scene-adaptive and generalizable method for long-term viewport prediction. Specifically, AdaBAT learns transferable head-eye behavioral patterns and exploits scene position information only in familiar scenes. At the representation level, viewer-centric coordinates decouple behavior and content modeling from absolute scene positions. A Preference Graph Encoder and a Physics-Inspired Behavior-Modulated Visual Attention module then characterize user preferences and visual attention, respectively. At the decision level, a Content Familiarity Estimator measures content familiarity without supervision. Guided by this familiarity and the prediction horizon, an Adaptive Prediction Head fuses predictions made in relative and absolute coordinates. For unfamiliar scenes, it further determines the final output by maximizing the expected viewport overlap. Comprehensive evaluations show that AdaBAT outperforms seven representative methods in long-term accuracy under unseen-video and cross-dataset settings. Meanwhile, it maintains its accuracy on seen videos and delivers real-time inference. Ablation studies further verify the effectiveness of each module. Code is available at https://github.com/cpyaa-sys/AdaBAT.",
    "published": "2026-12-18T03:00:01Z",
    "updated": "2026-12-18T03:00:01Z",
    "categories": [
      "cs.CV",
      "cs.MM"
    ],
    "url": "https://arxiv.org/abs/2612.29934"
  },
  {
    "id": "2612.29920",
    "title": "Decision-Aware Bayesian Active Learning with Strictly Proper Scores",
    "authors": [
      "Lan Du",
      "Xiangwen Yang",
      "Jianping Gou",
      "Gang Liu"
    ],
    "abstract": "A label that substantially improves a probability estimate may leave the preferred action unchanged. How should a Bayesian active learner value a smaller improvement that changes the decision? We introduce DUSAL for classification with a finite set of actions and a specified utility for each action and outcome. DUSAL-Hard adds normalized Bayes value to the potential of a strictly proper score. The resulting score penalizes misreported probabilities in expectation by the sum of predictive divergence and scaled decision regret. Within the stated convex class, this identity determines the augmentation up to affine terms. Under exact Bayesian updating, the value of a label separates into expected predictive improvement and the expected value of acting on the new information. DUSAL-Soft can also distinguish updates that leave the preferred action unchanged. In controlled finite models, these mechanisms reduce decision regret and expose a trade-off with probability accuracy. On five public medical classification tasks, utility changes which labels are selected. Neither variant shows a cost reduction over the matched predictive rule, BEMPS, that survives Holm correction. Diversifying batches reduces cost for both Hard and BEMPS on three of four tasks. One of these tasks involves text, and its reconstructed split contains duplicate sentences across training and test sets. The results distinguish changes in label selection from improvements in decisions.",
    "published": "2026-12-18T02:48:23Z",
    "updated": "2026-12-18T02:48:23Z",
    "categories": [
      "cs.LG",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.29920"
  },
  {
    "id": "2612.29914",
    "title": "ASPIRE: A Weight-Space Programming System via Generalized Schur-Complement Absorption",
    "authors": [
      "Ziyang Huang",
      "Xuan Yang",
      "Yubin Guo",
      "Kaiming Xu",
      "Jiachen Zeng",
      "Yifei Tong",
      "Dinglong Fang",
      "Wei Yin",
      "Xun Cao",
      "Xiao-Xiao Long"
    ],
    "abstract": "We propose ASPIRE, a mathematical framework for weight-space programming that uses the Schur complement to uncover and exploit functional redundancy in pretrained neural networks. Deep neural networks have long been regarded as black boxes, with their learned capabilities distributed and entangled across millions or billions of parameters. Even with full access to their weights, it remains difficult to determine where a new behavior can be written, how the corresponding weights should be modified, and how existing capabilities can be preserved. Our key insight is that even fully active neurons can be functionally redundant when their collective contribution can be reconstructed by other neurons. Building on this observation, we develop Generalized Schur-Complement Absorption (G-Schur), which quantifies the cost of vacating selected neurons and computes compensatory weight updates that minimize reconstruction error under a specified local objective. By accounting for downstream sensitivity and propagating compensation across layers, G-Schur provides a constructive mathematical approach to reorganizing dense neural networks and releasing localized programmable capacity. The vacated neurons can be removed for compression or repurposed to implement new computations. Through conditional activation and cross-layer signal routing, ASPIRE further enables the direct programming of context-dependent behaviors within existing network architectures. We demonstrate ASPIRE in 21 experiments and the results reveal a fundamental connection between compression and programming: the functional redundancy that allows a neural network to become smaller also provides the capacity to acquire new functions.",
    "published": "2026-12-18T02:40:42Z",
    "updated": "2026-12-18T02:40:42Z",
    "categories": [
      "cs.AI",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.29914"
  },
  {
    "id": "2612.29911",
    "title": "Compiling Natural Language Governance into Executable Enforcement Systems for AI Agents",
    "authors": [
      "Sadat Shahriar",
      "Chao Shang",
      "Wanyu Du",
      "Rui Dong",
      "Min Bai",
      "Sandesh Swamy"
    ],
    "abstract": "AI agentic autonomy must remain within organizational, safety, privacy, and operational constraints while in production. As policy decisions may depend on various surfaces of the agent environment, e.g., tool arguments, user attributes, session state, and semantic signals derived from agent inputs or outputs, natural-language instructions or direct policy-to-code translation alone are inadequate for reliable governance enforcement. We present an environment-aware framework that first constructs policy-relevant agent environments and generates natural-language governance policies over them. Given a policy and its environment, our compiler then builds the information needed for enforcement and translates the policy into executable Cedar, a formal authorization language to write policies. Across 20 domains and 12k policies, our framework achieves 98.9\\% schema-valid compilation and 92.6\\% closed-loop authorization accuracy and shows that reliable agent governance depends on grounding policies in the runtime environment in which they are enforced.",
    "published": "2026-12-18T02:35:37Z",
    "updated": "2026-12-18T02:35:37Z",
    "categories": [
      "cs.AI",
      "cs.CL"
    ],
    "url": "https://arxiv.org/abs/2612.29911"
  },
  {
    "id": "2612.29910",
    "title": "EventVLA: Where Actions Meet the World",
    "authors": [
      "Dian Zhou",
      "Yipeng Tang"
    ],
    "abstract": "Continuous vision-language-action (VLA) policies have scaled imitation learning to large manipulation datasets, yet training them solely on short-horizon action chunks spends most supervision on repetitive free-space transit rather than physical contact. In practice, a manipulation episode is organized around a small sequence of discrete spatial interactions: reaching a 3D point and closing or opening the gripper to grasp, place, insert, or fasten, while intermediate frames simply connect one endpoint to the next. We introduce EventVLA, which brings these gripper transitions directly into continuous VLA training as auxiliary spatial targets. For each arm independently, EventVLA identifies the next demonstrated gripper event and trains a lightweight head (528k parameters, 0.023% of the policy, zero added prefix tokens) to predict its world-frame 3D tool-center-point (TCP) position from the shared multimodal prefix. The flow-matching action expert is left unchanged, and the auxiliary branch is removed at inference for zero deployment overhead. Across 14 controlled configurations on 9 RoboDojo bimanual task categories (approximately 18,900 primary rollouts), EventVLA (G-next-mask) reaches 31.73 macro task score and 23.47% binary success rate (32.34 and 23.77% on an independent re-evaluation). It outperforms unmodified $π_{0.5}$ (29.44 / 22.52%) in 7 of 9 categories and fixed-offset $t+50$ TCP supervision (29.99 / 22.01%) in 7 of 9 categories, while an event-aligned dense DINOv2 baseline drops to 19.54 under the tested setup. Full-dataset analyses of the detected gripper events show why three target-selection choices matter: searching past the 50-step action horizon, masking post-interaction tails, and anchoring events at settling endpoints rather than motion onsets.",
    "published": "2026-12-18T02:35:17Z",
    "updated": "2026-12-18T02:35:17Z",
    "categories": [
      "cs.RO",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.29910"
  },
  {
    "id": "2612.29904",
    "title": "AuthDiff: Measuring and Constraining Authorization Drift in LLM Agents",
    "authors": [
      "Zhiyuan Li",
      "Jingzheng Wu",
      "Guanyao Huang",
      "Tianyue Luo",
      "Xing Cui",
      "Xiang Ling"
    ],
    "abstract": "LLM agents update their authorization policies during execution to accommodate task requirements revealed by tool results. Existing agent-security evaluations focus on attack success rate and task completion, leaving changes to the policies themselves unmeasured. We identify and define authorization drift: successive policy updates permit requests that were initially denied, without a supporting trusted grant. Drift can make the monitor permit later messages, file changes or transfers beyond the initial authorization boundary, even when tasks succeed and injections fail. We introduce AuthDiff to measure and constrain drift. AuthDiff compares decisions on the same requests before and after each update, checks expansions against the initial policy and trusted grants, and uses an online guard to reject flagged updates. We observe drift in two dynamic authorization systems, Progent and DRIFT. All eleven evaluated agent models exhibit drift under Progent. On GPT-5.6-Luna, the guard reduces drift events per update by 86.9% while recording the same number of successful tasks. Our findings show that constraining authorization drift is essential to securing LLM agents throughout task execution.",
    "published": "2026-12-18T02:30:45Z",
    "updated": "2026-12-18T02:30:45Z",
    "categories": [
      "cs.CR",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.29904"
  },
  {
    "id": "2612.29901",
    "title": "Fast Reward Evaluation in Reinforcement Learning via Simulation Optimization",
    "authors": [
      "Haosheng Chen",
      "Junkai Zhao",
      "Yun Hua",
      "Xiangfeng Wang",
      "Jun Luo"
    ],
    "abstract": "Reinforcement learning (RL) plays an increasingly critical role in modern artificial intelligence, including decision-making tasks and large language model (LLM) training. In RL, the reward function determines what behavior the policy is optimized to learn. In practice, different candidate rewards can lead to substantially different policy performance, making \\emph{reward evaluation} crucial for selecting rewards that effectively guide policy optimization. However, evaluating candidate rewards often requires training a separate policy for each candidate, resulting in substantial computational cost and making reward evaluation a major bottleneck. To address this challenge, we reframe reward evaluation as a \\emph{simulation optimization} problem in operations research, which studies efficient selection under limited budgets. Under this formulation, reward evaluation is cast as a sequential budget allocation problem. We then propose \\emph{Fast Reward Evaluation} by adapting Optimal Computing Budget Allocation (OCBA), a representative simulation optimization method, to guide the allocation of training budget across candidate reward functions. Empirical results on sparse-reward RL, automatic reward generation, and LLM reasoning tasks demonstrate that evaluation efficiency is significantly improved, and that high-quality reward functions are more reliably identified under the same computational budget.",
    "published": "2026-12-18T02:28:17Z",
    "updated": "2026-12-18T02:28:17Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.29901"
  },
  {
    "id": "2612.29900",
    "title": "ViRaD: Learning 4D Radar Semantics from Vision Foundation Model with Geometric Consistency",
    "authors": [
      "Samuel Harding",
      "Abdelwahed Khamis",
      "Sagun Singh Shrestha",
      "Saimunur Rahman",
      "Peyman Moghadam"
    ],
    "abstract": "4D radar is attractive for robust perception under adverse weather and lighting, particularly when radar-only inference is required. Yet learning per-point semantics is difficult because radar point clouds are sparse and noisy, while annotations are scarce. Synchronized camera images provide dense training-time supervision without requiring vision at inference, motivating the transfer of vision foundation model representations to radar. However, we show that direct point-to-pixel distillation fails to outperform training from scratch, even when pre-training is scaled across multiple datasets. The key challenge is geometric inconsistency: a projected radar return may not correspond to the image region depicting the same physical surface, resulting in unreliable visual supervision. We present ViRaD, the first framework to distil a vision foundation model into 4D radar at per-point granularity. ViRaD combines a point-preserving sparse radar backbone with a geometric consistency filter that uses monocular metric depth to reject unreliable radar-image correspondences during pre-training. Across View-of-Delft and MAN TruckScenes datasets, ViRaD consistently improves radar-only semantic segmentation and exceeds fully supervised baselines while using only half of the labelled data.",
    "published": "2026-12-18T02:26:24Z",
    "updated": "2026-12-18T02:26:24Z",
    "categories": [
      "cs.CV",
      "cs.AI",
      "cs.LG",
      "cs.RO"
    ],
    "url": "https://arxiv.org/abs/2612.29900"
  },
  {
    "id": "2612.29899",
    "title": "Whole-Disk Context and Metric-Aware Decoding for Solar Filament Instance Segmentation",
    "authors": [
      "Pragyaan Gaur"
    ],
    "abstract": "This report describes our solution to the Solar Filament Segmentation Challenge 2026, a Kaggle competition on automatic segmentation of solar filaments in GONG H-$α$ observations. Two human annotators of the same image agree at a Panoptic Quality (PQ) of only about 0.34, so the labels are noisy and the metric has a low ceiling. Our networks are U-Nets with a ConvNeXt-Tiny encoder that see the whole solar disk at 1536 or 2048 pixels. A small ResNet18 then predicts the IoU that each candidate filament would reach, and we keep a candidate only when this value is high enough to raise PQ. The final step fuses three whole-disk models at the level of single filaments by clustering their overlapping candidates. On 5-fold cross-validation over all 707 training observations, the pipeline reaches a PQ of 0.4571, against 0.4465 for the best single model with a tree-based filter and 0.4242 for our best ensemble of models trained on 512-pixel crops. We also report the ideas that did not help, because several of them are natural first choices for this data.",
    "published": "2026-12-18T02:25:46Z",
    "updated": "2026-12-18T02:25:46Z",
    "categories": [
      "astro-ph.SR",
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.29899"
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
  },
  {
    "id": "2612.14947",
    "title": "From Diagnosis to Repair: An Empirical Study of Weight-Space Programming",
    "authors": [
      "Fabian Schmeisser",
      "Nauman Riaz",
      "Khola Naseem",
      "Nabeel Khalid",
      "Andreas Dengel",
      "Sheraz Ahmed"
    ],
    "abstract": "Weight-space programming (WSP) involves the direct manipulation of neural network parameters, with large language models (LLMs) offering new possibilities for automating this process. In this work, we investigate the capabilities of current LLMs to repair neural networks without gradient-based training. We evaluate GPT-6 Astra and three open-weight LLMs on MNIST and Fashion-MNIST classifiers with deliberately introduced parameter faults and training-induced deficiencies, varying the information available to the LLMs and the parameters they are permitted to modify. Our results demonstrate that LLMs can reverse parameter faults and construct effective repair strategies even without explicitly identifying the underlying cause of a deficiency. Astra achieves the largest average performance gains on class-imbalanced classifiers when all parameters are editable. When bias adjustments are prohibited, targeted fine-tuning achieves comparable results, with both approaches improving test balanced accuracy by approximately 3.6 percentage points across nine severely undersampled classifiers. Output-layer modifications dominate among evaluated candidates and account for 146 of 147 accepted repairs. These findings highlight the potential of WSP for autonomous repair strategy discovery and motivate further research into the deliberate modification of learned representations.",
    "published": "2026-12-09T13:14:39Z",
    "updated": "2026-12-09T13:14:39Z",
    "categories": [
      "cs.LG",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.14947"
  },
  {
    "id": "2612.14942",
    "title": "ChangeVF: Modeling Divergent Source Changes for Infrared-Visible Video Fusion",
    "authors": [
      "Jianpu Liu",
      "Yang Yang",
      "Fenglu Zhang",
      "Yue Lang"
    ],
    "abstract": "Infrared-visible video fusion combines complementary thermal and visual information while maintaining temporal continuity. However, the two sources capture different physical cues of the same scene and can exhibit divergent temporal responses to changes such as illumination variations or thermal-intensity shifts. Imposing temporal consistency without accounting for these differences can suppress genuine changes or retain outdated content. We propose ChangeVF to preserve complementary content and its changes in a coherent fused sequence. Our temporal change integration (TCI) relates current content to coarse-scale appearance variations and fine-scale structural variations through gated aggregation and signed attention. For temporal supervision, source-supported regulation (SSR) defines an admissible set from both sources in the velocity-acceleration space. It accommodates source-supported changes while constraining incompatible fluctuations, alongside spatial supervision for content preservation. Experiments on four datasets demonstrate state-of-the-art fusion performance and improved downstream tracking results. The code is available at https://github.com/liujianpu/ChangeVF .",
    "published": "2026-12-09T13:10:18Z",
    "updated": "2026-12-09T13:10:18Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.14942"
  },
  {
    "id": "2612.14941",
    "title": "From Local Scores to Local Laws: Limits and Guarantees of Temporal Locality in Video Diffusion",
    "authors": [
      "Junwei Su",
      "Xingyu Xia",
      "Shan Wu"
    ],
    "abstract": "Temporally local scores are attractive for long-video diffusion, but local denoising accuracy need not imply a correct local output law. We locate this implication boundary for variance-preserving reverse diffusions. First, an exact Gaussian VP counterexample has zero score residual on an observed coordinate at every time and state, yet a hidden-coordinate perturbation changes its output marginal. We then prove continuous-time and Gaussian-innovation Euler buffered finite-propagation bounds. A row-hybrid and coalescing-control argument bounds observed-path TV by residual energy inside a buffer plus a Poisson-tail propagation factor multiplying controlled exterior energy; the Euler factor truncates at its finite step cone. For fixed windows the bounds have no explicit clip-length factor when these quantities are uniform. For Gaussian autoregressive videos with banded precision and uniform spectral bounds, we prove geometric decay of noised-score interactions and, for a fixed noise schedule, an end-to-end, clip-length-uniform worst-window TV rate from \\(N(0,I)\\) for an oracle, symmetrically precision-truncated reverse Euler sampler. Full-joint error can accumulate, and its bound carries a \\(\\sqrt L\\) factor. A secondary global decomposition separates initialization, approximation, temporal truncation, and discretization; bounding its approximation term by training-law error requires a separate sampler-law transfer condition. Controlled checks reported in the extended version, using exact Gaussian calculations and a nonlinear mixture-of-AR score oracle, exhibit the predicted global/local separation and radius-versus-estimation tradeoff; they are not evidence that current video generators satisfy the assumptions. The results identify the dynamical control missing between local score accuracy and local-law convergence.",
    "published": "2026-12-09T13:09:40Z",
    "updated": "2026-12-09T13:09:40Z",
    "categories": [
      "cs.AI",
      "cs.IT",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.14941"
  },
  {
    "id": "2612.14939",
    "title": "GDGC: Improving Multi-Scene Absolute Pose Regression via Gaussian-Guided Dynamic Graph Construction",
    "authors": [
      "Yue Wang",
      "Yi Zhang",
      "Chao Huang"
    ],
    "abstract": "Effectively modeling spatial information is crucial for accurate absolute camera pose regression. Existing Transformer-based multi-scene absolute pose regression (MS-APR) methods directly flatten 2D CNN activation maps into a 1D token sequence, but do not explicitly exploit the 2D spatial structure preserved in these activation maps, limiting their ability to model pose-relevant spatial relationships. To this end, we propose a Gaussian-Guided Dynamic Graph Construction (GDGC) module that bridges the CNN backbone and the Transformer encoder. Operating on the CNN activation maps, the proposed module predicts adaptive anisotropic Gaussian parameters at each spatial location and then dynamically constructs a global graph based on the predicted Gaussian distributions and visual features, thereby providing the subsequent Transformer with spatially enhanced representations. Extensive experiments on indoor and outdoor benchmarks demonstrate that the proposed GDGC module reduces the average translation and rotation errors of representative Transformer-based MS-APR methods.",
    "published": "2026-12-09T13:09:18Z",
    "updated": "2026-12-09T13:09:18Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.14939"
  },
  {
    "id": "2612.14936",
    "title": "Learning Solver-State Score Corrections for Hyperspectral Image Restoration",
    "authors": [
      "Yukun Cui",
      "Jiangshe Zhang",
      "Shuang Xu",
      "Lilun Deng",
      "Haowen Bai",
      "Tao Feng",
      "Haotong Qin",
      "Konrad Schindler",
      "Zixiang Zhao"
    ],
    "abstract": "Hyperspectral image restoration aims to suppress noise or enhance spatial resolution while preserving spectral information. Model-based methods formulate restoration as an optimization problem that combines data fidelity with priors such as low rank and local smoothness. Specifically, these priors encode common structures across scenes, leaving scene-specific prior modeling a challenge. However, solving these optimization problems iteratively produces intermediate estimates that reflect the observed scene, offering an opportunity to learn scene-specific statistical corrections that complement the generic priors. To this end, we propose a self-supervised score-correction framework within the alternating direction method of multipliers (ADMM). Starting from the optimal state-regression predictor, we derive an additive score correction to the proximal input while retaining the original structural regularization. Two correction branches learn this update at test time without clean training targets. The Coarse Correction Branch approximates the score correction from uncorrected ADMM states. However, applying this correction can shift the distribution of subsequent proximal inputs away from the training distribution. Therefore, the Residual Correction Branch learns the remaining correction from states generated with the coarse branch. During reconstruction, both branches process the same proximal input, and their corrections are added before the proximal update. Our theoretical analysis further establishes sufficient conditions for bounded ADMM trajectory deviations under changes in correction outputs. Experiments on unguided hyperspectral denoising and panchromatic-guided joint denoising and super-resolution demonstrate competitive performance.",
    "published": "2026-12-09T13:08:29Z",
    "updated": "2026-12-09T13:08:29Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.14936"
  },
  {
    "id": "2612.14935",
    "title": "Learning from Competing Memories for Egocentric 3D Object Tracking",
    "authors": [
      "Zhipeng Du",
      "Jan Eric Lenssen",
      "Hakan Bilen"
    ],
    "abstract": "Persistent egocentric 3D object tracking requires maintaining object identities and locations despite prolonged observation gaps and changes in appearance and position. Existing methods commit to a single association hypothesis, allowing incorrect assignments to propagate through track memories. We propose CoMem, which maintains multiple competing association histories with independently evolving object memories. CoMem trains an association model across alternative memory states, exposing it to errors from previous tracking decisions. It further learns to rank competing hypotheses by comparing historical association evidence both within and across alternative memories. Together, these components improve tracking robustness by preserving plausible interpretations until further observations help resolve ambiguity. Experiments on EPIC-KITCHENS, IT3DEgo, and HD-EPIC demonstrate state-of-the-art performance across all three datasets.",
    "published": "2026-12-09T13:07:16Z",
    "updated": "2026-12-09T13:07:16Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.14935"
  },
  {
    "id": "2612.14933",
    "title": "EchoPed-Agent: A Traceable Multi-Agent Framework for Pediatric Echocardiography Diagnosis",
    "authors": [
      "Bo Xu",
      "Quanhao Zhu",
      "Rui Lin",
      "Boling Zhu",
      "Jiuyan Sun",
      "Xinyu Wang",
      "Hongfei Lin",
      "Feng Xia"
    ],
    "abstract": "Pediatric cardiovascular diseases drive high childhood mortality, which can be significantly mitigated through early echocardiography screening, with Left Ventricular Ejection Fraction (LVEF) as the key indicator. However, due to the vast differences in data characteristics and diagnostic pipeline between pediatric and adult echocardiography, existing mainly adult-specific methods cannot be directly transferred. Current end-to-end deep learning regression and vision-language foundation models function as an opaque \"black box\". They suffer from the \"regression to the mean\" phenomenon, limiting their sensitivity to severe systolic dysfunction and reducing clinical traceability. To address these challenges, we propose EchoPed-Agent, a traceable multi-agent framework tailored for pediatric echocardiography. EchoPed-Agent constructs an automated diagnostic pipeline driven by Large Language Models. It utilizes a domain-adapted Segment Anything Model 3 to extract high-precision left ventricular masks from dual-view (A4C and PSAX) videos. The system then rigorously applies the clinical gold-standard $5/6$ Area-Length method for LVEF calculation, complemented by a data-driven linear calibration to correct systematic 2D imaging biases. Finally, specialized AI agents collaboratively analyze the quantitative data and cardiac cycle curves to generate an evidence-based diagnostic report. Evaluated on the EchoNet-Pediatric dataset, EchoPed-Agent achieves state-of-the-art performance. By seamlessly integrating precise physical computation with multi-agent reasoning, this framework overcomes the regression to the mean trap, ensuring both robust diagnostic accuracy and clinical traceability.",
    "published": "2026-12-09T13:06:29Z",
    "updated": "2026-12-09T13:06:29Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.14933"
  },
  {
    "id": "2612.14932",
    "title": "CIRCA: Learning Scene-Grounded Motion Agents for Long-Horizon Human-Object-Scene Interaction",
    "authors": [
      "Zipeng Li",
      "Yifan Wu",
      "Huaijin Pi",
      "Zhouyingcheng Liao",
      "Taku Komura",
      "Wenjia Wang"
    ],
    "abstract": "Generating human motion for a high-level request such as \"stay home and enjoy a relaxing weekend\" requires a virtual human to choose and carry out activities in a 3D scene. The agent determines activities and interaction targets as execution progresses. A planner can determine what to do and where, but its motion model must interpret local 3D geometry and continue from self-generated states that drift from recorded training motion. We present CIRCA, a hierarchical system with closed-loop subtask planning and motion execution. A vision-language agent maintains a coarse activity plan and uses current observations and execution history to select the next subtask with spatial goals and routes. Within each subtask, the motion executor repeatedly generates motion from updated body and scene states; the subtask outcome then guides the agent's next decision. A motion language model, initialized from a pretrained point-cloud language model, reads the subtask, the local scene point cloud and its own recent motion, and predicts discrete codes that a conditioned tokenizer decodes into full-body motion. To continue from its own drifted states, the motion language model is trained with rollout correction. We evaluate all methods on long-horizon tasks in unseen scenes under a unified protocol. CIRCA completes more subtasks and full episodes than the strongest baseline, with less scene penetration.",
    "published": "2026-12-09T13:05:56Z",
    "updated": "2026-12-09T13:05:56Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.14932"
  },
  {
    "id": "2612.14931",
    "title": "Lock the Start, Soften the Rest: Split-Position Knowledge Distillation for Input-Free Continual Learning",
    "authors": [
      "Zhiyuan Gu",
      "Qinglin Ye",
      "Yu Fu",
      "Shilong Xu",
      "Xingyu Guo",
      "Wenchao Du",
      "Mingxue Liao"
    ],
    "abstract": "Can a frozen teacher preserve earlier tasks when it sees their answers without their original inputs? Under a strictly input-free protocol, we store only task prompts and compact output prototypes, requiring just 1.73 KiB for all stored intent labels. Applying uniform distillation across every output position works well on short streams, yet accuracy degrades as tasks accumulate, as labels compete under a shared prompt, or when adaptation updates only the low-rank adapter's output factor. Because unrelated current text can reorder the teacher's first-token preferences while a supplied answer prefix shifts deep-layer attention away from the input, continuation gradients retain useful direction even though their norms grow disproportionately in the output factor at unit temperature. Split-Position Knowledge Distillation (SPKD) follows this asymmetry by protecting valid first-token probability mass with a one-sided lock and distilling softened continuation distributions. Under a shared prompt, SPKD outperforms sequential fine-tuning and uniform distillation, reaching 73.22% exact match with orthogonal updates at the 8B scale while producing the fewest invalid outputs. It delivers its largest gain of 12.42 points when combined with an adapter that updates only the output factor, leads the fifteen-task classification stream with orthogonal updates, and strengthens retention across repeated mixed-generation runs.",
    "published": "2026-12-09T13:05:20Z",
    "updated": "2026-12-09T13:05:20Z",
    "categories": [
      "cs.LG",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.14931"
  },
  {
    "id": "2612.14930",
    "title": "ChartEvidence: When a Chart No Longer Determines the Answer",
    "authors": [
      "Jiacheng Zheng",
      "Penghao Liu",
      "Wenlong Zhu",
      "Hongsen Liu",
      "Yuchen Wang"
    ],
    "abstract": "Reading a number from a chart does not establish that it belongs to the named series. On 12 published grouped bar charts, Qwen3.8-27B abstains on all 12 when the queried bar and number disappear, but gives a number on all 12 when only the identifying legend keys disappear. Moving the legend entries before erasing the keys changes the answer as predicted by bar position on 9 of 12 charts for Qwen and 8 of 12 for InternVL3.5-8B. On seven further two-series charts from CDC reports, we tested whether the order of bars outside the queried group matters. Qwen read every complete layout correctly. With the keys erased, its answers followed bar position across all four layouts on six charts when the groups shared a series order, but on none when the other groups were reversed. It still supplied numbers on 27 of 28 views in the latter condition. Separately, on generated charts, Qwen passed three reading checks on 789 of 960 element-intervention scenes, yet gave a specific answer after necessary deletion on 667 of those 789 (84.5%). These tests distinguish the tendency to guess from the visual cues that predict which value a reader selects.",
    "published": "2026-12-09T13:04:27Z",
    "updated": "2026-12-09T13:04:27Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.14930"
  },
  {
    "id": "2612.14927",
    "title": "AI-Guided Discovery of Magnetism in a Trinuclear Fe2Ni Metal-Organic Framework",
    "authors": [
      "Thilini M. Dinamithra",
      "Avinash Pathapati",
      "Raman Mishra",
      "J. N. Hohman",
      "Menka Jain",
      "Alexander V. Balatsky"
    ],
    "abstract": "We report the synthesis and magnetic characterization of a mixed-metal Fe2Ni terephthalate metal-organic framework (MOF), Fe2NiH12(C8O5)3, that was proposed by the Doublet Labs AI materials-discovery platform as a magnetic candidate and selected by the Hohman group for experimental testing. The compound was prepared solvothermally from Fe(III) and Ni(II) salts and terephthalic acid in DMF, with and without HCl modulation. No magnetic data have previously been reported for this framework, and the measurements presented here are the first characterization of its magnetism. Magnetometry (1.8-400 K, $\\leq$ 5 T), corrected for a separately measured empty-holder background, shows a strongly reduced paramagnetic moment and no long-range order or intrinsic hysteresis above 1.8 K. A joint fit of the susceptibility and of magnetization isotherms at 1.8, 2 and 10 K with an exact 108-state model of isolated Fe(III)2Ni(II)($μ_3$-O) trimers gives antiferromagnetic $J_1$(Fe-Ni) = $-143 \\pm 15$ K and $J_2$(Fe-Fe) = $-72 \\pm 8$ K. The ratio $J_2/J_1 = 0.503$ places each cluster at a spin-frustration crossover: the ground state is a spin singlet with a triplet only $Δ\\approx 1.5$ K above it, instead of the $S = 4$ ferrimagnetic state expected from collinear moment counting. Symmetry-allowed Dzyaloshinskii-Moriya exchange, which would mix the singlet and triplet, does not improve the description and is bounded to $|D| < 0.12$ K. Following the classification of MOF magnets by Thorarinsdottir and Harris, we discuss why this framework is a gapped cluster paramagnet rather than an ordered magnet, predict a field-induced singlet-triplet crossing near 1.1 T, and identify near-degenerate, field-switchable trimer states as a new target for AI-guided screening.",
    "published": "2026-12-09T13:01:46Z",
    "updated": "2026-12-09T13:01:46Z",
    "categories": [
      "cond-mat.mtrl-sci",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.14927"
  },
  {
    "id": "2612.14925",
    "title": "DIFFSCHED: Closed-Loop Semantic Computation Scheduling for Efficient Compositional Text-to-Image Generation",
    "authors": [
      "Hongze Liu",
      "Zhiyuan Zhang",
      "Yan Wu",
      "Mengru Wang",
      "Jiong Lou",
      "Chentao Wu",
      "Jie Li"
    ],
    "abstract": "Text-to-image diffusion models still struggle with prompts that combine multiple objects, attributes, counts, and relations. Regional control can improve compositional accuracy, but fixed schedules may waste computation on resolved requirements while providing insufficient intervention for difficult ones. We propose , a closed-loop scheduling framework that adapts regional computation and semantic review during generation. Before sampling, role-specialized agents decompose the prompt into objects, relations, spatial regions, and an initial generation plan. During sampling, a lightweight trigger tracks the magnitude and recent trend of disagreement between regional and global denoising predictions. At eligible checkpoints, a low trigger score stops the current regional interventions without invoking semantic review; otherwise, a Review Agent diagnoses unresolved requirements and the Scheduler updates the next intervention interval. The residual guides execution rather than certifying semantic correctness, while high-risk requirements retain mandatory checks. On GenEval~2 and T2I-CompBench++, achieves a better quality--computation trade-off than fixed scheduling heuristics, using approximately 42--56% fewer denoiser evaluations while improving compositional scores. These results show that selectively allocating regional computation and semantic feedback can improve compositional generation without uniformly increasing inference cost.",
    "published": "2026-12-09T13:00:38Z",
    "updated": "2026-12-09T13:00:38Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.14925"
  },
  {
    "id": "2612.13404",
    "title": "PrototypeBench: Real-World Robot Evaluation with Reproducible Scenes, Automated Scene Switching, and Process Understanding",
    "authors": [
      "Guoyang Xia",
      "Kun Peng",
      "Zeyu Liao",
      "Chenbo Lü",
      "Haofu Yu",
      "Shuwen Zhang",
      "Yueyan Li",
      "Haibo Wang",
      "Dapeng Li",
      "Zundi Ke",
      "Mengke Cui",
      "Guanlin Li",
      "Hongjin Ji",
      "Luoyang Sun",
      "Fengfa Li",
      "Lei Ren",
      "Xiaojie Wang",
      "Caixia Yuan",
      "Fangxiang Feng"
    ],
    "abstract": "Reliable real-world benchmarking of vision-language-action (VLA) policies requires not only standardized task scenes, but also reproducible physical transitions and validated process assessment. We present PrototypeBench (PBench), a manipulation benchmarking platform integrating modular 3D-printed task fixtures, an automated tray-based scene-switching mechanism verified at 100% reliability over 180 consecutive exchanges, and rule-grounded process assessment of execution videos. PBench-VLA spans nine tasks across four scene families, scoring weighted partial credit, procedural rule compliance, and multi-stage prerequisites. Evaluating five VLA policies over 135 real-world trials reveals pronounced task-dependent variation, with normalized credit ranging from 19.91% to 64.44%, alongside recurring violations of non-target constraints and subtask boundaries. Across 675 multi-seed trials in corresponding MuJoCo scenes, simulation scores correlate positively with physical performance at r = 0.81 and preserve coarse capability tiers, yet exhibit fine-grained rank inversions, underscoring the necessity of physical testing. PBench-VLM evaluates whether vision-language models (VLMs) can reliably judge robot execution across supplied clips, endpoint prerequisites, and unsegmented videos. On fixed-evidence benchmarks, one-shot Qwen3.8-27B achieves 72.68% joint action-attribute accuracy and 77.34% prerequisite accuracy, whereas full-video retrieval across 215 episodes yields only 25.09% localization recall and 17.31% joint recall at temporal IoU 0.5, with zero dangerous-event recovery. Together, these findings underscore current gaps in policy compliance and automated video judging, and offer a practical, reproducible testbed for advancing real-world robot evaluation.",
    "published": "2026-12-08T15:52:05Z",
    "updated": "2026-12-08T15:52:05Z",
    "categories": [
      "cs.RO",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.13404"
  },
  {
    "id": "2612.13402",
    "title": "What Do Extra LLM Calls Buy? A Break-Even Analysis of Voting, Discussion, and Cascades in Financial Numerical QA",
    "authors": [
      "Haoxuan Zhu",
      "Guofeng He",
      "Ruolin Peng",
      "Ziyue Tang",
      "Xuan Zhang",
      "Yi Chang",
      "Zhenkun Zhou"
    ],
    "abstract": "Voting, multi-agent discussion, and cheap-first cascades trade API cost for accuracy in large language model (LLM) applications. Prior comparisons count calls or tokens, or price errors only for model and cascade choice, yet a deployment pays both for API calls and for fixing remaining errors. We price both in US dollars on financial numerical question answering. Five LLMs answer 1,047 FinQA and 695 TAT-QA questions with single calls, three-sample voting, and two-round discussion, and we test agreement-gated cascades frozen on FinQA dev. Extra calls mainly help break ties: tie-fallback voting stays within about 1.0 point of its first draw, and discussion fixes wrong majorities on at most 1.6% of questions. Among questions with at least two valid wrong draws, 63.5-100% yield a majority for the same wrong answer. On FinQA, all three prespecified cascades capped at 30% of baseline cost fail the non-inferiority test with a 3-point margin under the primary and post-hoc scorers. Two pass a sensitivity check based on FinQA's execution metric. At $0.56 per error, one percentage point of accuracy is worth about five times the API savings of each cascade. For GLM plurality and discussion, FinQA break-even gains (0.14-0.65 points) are smaller than the estimated minimum detectable effects across both datasets (2.1-2.8 points).",
    "published": "2026-12-08T15:50:18Z",
    "updated": "2026-12-08T15:50:18Z",
    "categories": [
      "cs.CL",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.13402"
  },
  {
    "id": "2612.13392",
    "title": "Homework in the Wild: Revealing the Perception-Reasoning Imbalance in Multimodal Foundation Models",
    "authors": [
      "Fan Gao",
      "Yahui Liu",
      "Zhaoxing Zhang",
      "Jiyang Qi",
      "Jiahui Yang",
      "Dongjia Zhao",
      "Chunsheng Shi",
      "Chao Yuan",
      "Cheng Chen",
      "Mu Chuan"
    ],
    "abstract": "Recent multimodal large language models (MLLMs) can solve Olympiad-level reasoning problems from clean images yet struggle to read basic symbols and spatial relations in human-legible photographs. We term this mismatch between advanced reasoning and fragile visual perception the Perception-Reasoning Imbalance. To investigate this imbalance, we introduce Homework in the Wild (HIW-100), a benchmark comprising 100 homework problem groups that pair naturally captured student photographs with corresponding digital versions. Across 15 frontier MLLMs, accuracy drops by 21.0-60.0 percentage points on photographs, with a mean drop of 33.9 points. Extended reasoning, using token budgets up to 96K or provider-specific maximum reasoning settings, does not close this gap: the best observed wild-image accuracy is 69.0%, and some models regress by up to 13.0 points. Error analysis identifies perceptual errors in 87.8% of 288 audited clean-correct/wild-incorrect responses, involving glyph recognition, spatial relation binding, and separation of printed content from student annotations. Attention analysis, together with image rotation correction and handwriting removal, provides further evidence for these perceptual failures. Motivated by these findings, we develop a self-alignment method that trains a model on its own verified clean-image solutions paired with synthetically degraded views. This approach improves wild accuracy by 7.0-9.0 points and reduces the clean-wild gap by 23.7%-31.6%, alongside a 2-3-point decline in clean-image accuracy. Together, our benchmark, diagnostic analyses, and self-alignment method provide a systematic approach to identifying and reducing perceptual failures in real-world multimodal reasoning.",
    "published": "2026-12-08T15:45:10Z",
    "updated": "2026-12-08T15:45:10Z",
    "categories": [
      "cs.CV",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.13392"
  },
  {
    "id": "2612.13376",
    "title": "A Non-Visual, Ego-Centric Predictive World Model for RoboCup Soccer Games",
    "authors": [
      "Francesco Petri",
      "Charlotte Primiceri",
      "Emanuele Musumeci",
      "Vincenzo Suriani",
      "Aldo Gangemi"
    ],
    "abstract": "Robots in the real world need to make decisions in a chaotic environment, sometimes so quickly that they cannot afford the processing time of a large or remote reasoner. In this work, we present a small predictive world model that works on Cartesian coordinates rather than raw images, which significantly lowers its requirements for running locally on robot hardware. We apply this model to the domain of RoboCup Humanoid Soccer games, generating a varied dataset by integrating data from game footage and robot logs and converting it to the robot's subjective reference frame. We perform some preliminary experiments, reporting a mean prediction error of less than 1 meter.",
    "published": "2026-12-08T15:35:40Z",
    "updated": "2026-12-08T15:35:40Z",
    "categories": [
      "cs.AI",
      "cs.RO"
    ],
    "url": "https://arxiv.org/abs/2612.13376"
  },
  {
    "id": "2612.13372",
    "title": "MotionMontage: Towards Controllable Cinematic Human-Camera Motion Generation",
    "authors": [
      "Ruizhang Xu",
      "Yunqi Zhao",
      "Zhongyuan Hu",
      "Jun Dong",
      "Jiazhi Shu",
      "Lijie Guo",
      "Ronghui Li",
      "Jie Guo",
      "Di Kang",
      "Linchao Bao",
      "Xiu Li"
    ],
    "abstract": "Cinematic 3D performances require tightly coupling human motion with camera movement, part-level close-ups, and mid-action shot cuts. However, existing text-driven methods mostly generate human motion or camera trajectories separately and are restricted to single-shot, full-body framing. To bridge this gap, we construct MotionMontage, a large-scale dataset of 269K human-camera sequences spanning 540 hours, featuring continuous camera movements, part-level close-ups, and multi-shot transitions. Combining procedural synthesis with 3D movie reconstructions, it pairs each sequence with geometry-grounded descriptions of both the action and cinematographic intent. Building on this dataset, we propose MontageDiT, a flow-matching diffusion transformer that jointly denoises 3D human motion and multi-shot camera trajectories on a shared time grid. By combining subject-centric coordinates, shot-masked attention, and image-space framing supervision, MontageDiT handles within-shot dynamics, part-level close-ups, and hard cuts in a single generation process. Experiments on joint and motion-conditioned generation show marked gains in trajectory realism, framing accuracy, and temporal smoothness.",
    "published": "2026-12-08T15:32:10Z",
    "updated": "2026-12-09T13:12:56Z",
    "categories": [
      "cs.CV",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.13372"
  },
  {
    "id": "2612.13369",
    "title": "When Negative Triples Aren't Completely False: A Schema Injection Approach for Link Prediction",
    "authors": [
      "Nicolas Robert",
      "Pierre Monnin",
      "Catherine Faron"
    ],
    "abstract": "Due to their semi-automatic construction process, Knowledge Graphs (KGs) inherently suffer from incompleteness. To tackle this issue, several approaches of link prediction have been proposed, the most promising of which are based on knowledge graph embedding models. However, the latter often disregard KG schemas, albeit containing relevant knowledge such as domain and range of relations. Recent approaches inject schema axioms into loss functions during training, but these are loss-specific. In this work, we introduce a new generic approach of schema injection in loss functions based on a share of truth granted to negative triples that are coherent with the schema. Compared with related work on realistic scenarios with incomplete schema (e.g., no domain or range for some relations), our proposal showcases significant improvements on both rank-based and semantic-based metrics.",
    "published": "2026-12-08T15:30:39Z",
    "updated": "2026-12-08T15:30:39Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.13369"
  },
  {
    "id": "2612.13366",
    "title": "MultiCover: Cross-Cultural and Cross-Instrumental Music Cover Generation",
    "authors": [
      "Gerasimos Markantonatos",
      "Charilaos Papaioannou",
      "Alexandros Potamianos"
    ],
    "abstract": "We present MultiCover, a framework for generating music covers across both cultural domains and instruments. Our framework provides a foundation for music arrangement systems that can bridge diverse musical traditions and instrumentation styles. Building on the recent Pop2Piano model for piano cover generation, we extend its capabilities in three key directions: (1) developing Greek2Piano through fine-tuning on our new Greek music dataset to adapt to Greek repertoire; (2) creating Pop2Guitar by adapting the model using a guitar covers dataset; and (3) introducing an evaluation methodology that leverages pre-trained cover identification and acoustic music understanding models for objective quality assessment. Our experiments demonstrate that MultiCover successfully generalizes to new cultural and instrumental domains, with Greek2Guitar suggesting cross-domain adaptability. Quantitative evaluation indicates that generated covers maintain essential musical characteristics of the original pieces while adapting to target stylistic conventions, improving over baselines, most clearly in melodic fidelity. All datasets are made publicly available.",
    "published": "2026-12-08T15:29:31Z",
    "updated": "2026-12-08T15:29:31Z",
    "categories": [
      "cs.SD",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.13366"
  },
  {
    "id": "2612.13360",
    "title": "Ambient Scribing as a Contrast Agent for Clinical Documentation",
    "authors": [
      "Naren Akash",
      "Ratna Kumar Natta",
      "Shriti Raj",
      "Mohit Jain",
      "Gaurav Mojasia",
      "Juhi Rais",
      "Gnapika Chowdary",
      "Krutali Khokhar",
      "Prateek Pareek",
      "Kinjal Saxena",
      "Rakesh Kalapala",
      "D. Nageshwar Reddy"
    ],
    "abstract": "AI ambient scribes transcribe the conversation between physician and patient and generate a clinical note from it. Most studies of these systems come from the United States and Europe and focus on the generated note. We investigate how an ambient scribe becomes part of the clinical documentation process in a setting with high patient volumes, multilingual and code-mixed consultations, and partly handwritten records, conditions found in many hospitals in the Global South. We developed an ambient scribe supporting eleven Indian languages and deployed it for eighteen weeks in outpatient departments of two tertiary hospitals in India, where 134 physicians recorded 8,818 consultations. We analysed usage logs and interviewed fifteen physicians, examining their accounts thematically and through an inventory of the changes they made to their practice. Like a contrast agent in medical imaging, the scribe made visible parts of the documentation process that are otherwise hard to see. Because it captured only what was said aloud, it showed how much of the note came from other sources, including silent examinations, assistants, and records that patients carried. The scribe automated one part of this process, and physicians redistributed the remaining work across people and channels. It also added work of its own, such as waiting for, checking and restructuring the draft, and the meaning of code-mixed statements could change between the conversation and the note. Physicians changed what they said aloud, when they recorded and which consultations they used the scribe for, and many of those we interviewed narrowed their use or stopped. We discuss implications for designing and evaluating ambient scribes as one part of the documentation process, including support for sources beyond the conversation, visible provenance for each statement, and evaluations that account for the work the system adds.",
    "published": "2026-12-08T15:24:09Z",
    "updated": "2026-12-08T15:24:09Z",
    "categories": [
      "cs.HC",
      "cs.AI",
      "cs.CL",
      "cs.CY"
    ],
    "url": "https://arxiv.org/abs/2612.13360"
  },
  {
    "id": "2612.13358",
    "title": "Sparsity for Streaming: Towards Real-Time Video Editing on Minimax-H3",
    "authors": [
      "Zhonghao Dai",
      "Yunfeng Wu",
      "Songhua Liu"
    ],
    "abstract": "Modern video generators built on multimodal diffusion transformers (MMDiTs), such as H3, rely on multimodal attention to flexibly handle text-to-video, image-to-video, and video-to-video generation within a single model. In video editing, however, such full bidirectional attention poses two challenges: target video frames depend on future video frames, preventing streaming, and attention cost grows quadratically with video length, slowing down editing. To address these challenges, we propose F$^2$Edit, a framework toward real-time streaming video editing. Unlike prior methods that typically add source features to target features at corresponding spatial positions, F$^2$Edit at its core leverages a sparse attention mechanism, where each target frame attends only to its corresponding source frame and a bounded window of target key-value tokens. This design achieves the best of three worlds: (1) it removes dependencies on future tokens, enabling streaming without a separate teacher-forcing or self-forcing stage; (2) it makes attention complexity linear in video length, bringing editing toward real time; and (3) attending to the entire corresponding source frame supports a wider range of edits, including changes to spatial layout. Moreover, to further speed up editing, we introduce an edit-region head that identifies the regions to edit after the first denoising step, so that subsequent steps process only the tokens in those regions, and refine the editor by preference optimization on its own samples. Experiments demonstrate that F$^2$Edit achieves editing quality comparable to that of offline editing and, in streaming mode, runs end to end at 2.4 FPS on two A100 GPUs and 24 FPS on eight B200 GPUs.",
    "published": "2026-12-08T15:22:21Z",
    "updated": "2026-12-08T15:22:21Z",
    "categories": [
      "cs.CV",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.13358"
  },
  {
    "id": "2612.13350",
    "title": "The Hegel Machine: Epistemic Recursive Self-Improvement Where the History of Assumptions Is the Theory Itself",
    "authors": [
      "Yifan Zhang",
      "Liang Zheng",
      "Haoming Li",
      "Qifan Zhang"
    ],
    "abstract": "Science neither discards refuted theories to keep only the latest winner nor replays raw laboratory logs before every calculation. When an anomaly breaks a law, scientists narrow its domain of validity, keep the older equation where it still holds, and lift shared structure into a broader concept. Continual LLM agents instead sit at two brittle extremes: appending raw history inflates compute and degrades under drift, while flat memory archives lose the causal lineage needed to tell parameter drift from structural failure, upgrade shared abstractions safely, or keep old laws active as fast limiting cases.",
    "published": "2026-12-08T15:15:31Z",
    "updated": "2026-12-09T04:44:01Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.13350"
  },
  {
    "id": "2612.13340",
    "title": "FPGAI: Executable Tensor Contracts for Architecture-Aware FPGA Compilation, Separating Source Conformance from Hardware Realization",
    "authors": [
      "Umut Can Altin",
      "Marcel van Gerven"
    ],
    "abstract": "Mapping neural networks to field-programmable gate arrays (FPGAs) changes not only where computations execute, but also when intermediate values become available and how long they must be stored. This matters most when a tensor is shared by operators with different hardware mappings. We present FPGAI, an architecture-aware compiler that attaches executable contracts for tensor production, consumer access, and source memory lifetime to each operator's spatial and temporal mapping. Architectural choices are refined into generated C++ with observable memory operations, while the functional operator graph is preserved. We evaluate the contracts with an independent finite event interpreter, exact storage allocation references, and faults injected into generated programs. The source checks detected all 216 injected memory and arithmetic faults, and contract-preserving reuse reduced scratch allocation by a median of 50\\% across 54 executed fanout configurations. High-level synthesis reveals a less direct relation: 47 of 57 eligible one-factor memory contrasts left the estimated block memory unchanged, and in two timing-eligible network pairs, independently selected operator mappings increased estimated worst-case cycles by factors of 1.46 and 2.30. A policy-independent interface certifies architecture edits conservatively, but certifying complete candidate catalogs cost more than demand-driven caching. These results separate architecture intent, source conformance, and hardware realization.",
    "published": "2026-12-08T15:07:07Z",
    "updated": "2026-12-08T15:07:07Z",
    "categories": [
      "cs.AR",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.13340"
  },
  {
    "id": "2612.13337",
    "title": "Learning Generalist CT Representations through Heterogeneous Multi-Model Distillation",
    "authors": [
      "Praveenbalaji Rajendran",
      "Mingzhe Hu",
      "Shansong Wang",
      "Keyur D. Shah",
      "Hania Al-Hallaq",
      "Zhen Tian",
      "Chih-Wei Chang",
      "Jun Zhou",
      "Xiaofeng Yang"
    ],
    "abstract": "In medical imaging, foundation models (FMs) have emerged as powerful backbones for a wide range of downstream tasks.However, existing FMs are constrained by fixed input resolutions, fragmented task-specific knowledge, and the need for large-scale training corpora and substantial computational resources. To address these limitations, we propose multiteacher consolidation through self-supervised agglomerative distillation for computed tomography (MOSAIC), a resolution-flexible multi-teacher self-supervised distillation framework for CT representation learning that consolidates complementary knowledge from diverse medical imaging FMs. Specifically, MOSAIC integrates feature-level distillation from multiple expert teachers with an image-based joint-embedding predictive architecture (I-JEPA) objective, enabling the model to learn robust anatomical, semantic, and contextual representations from multi-resolution computed tomography (CT) slices by predicting masked target features. We evaluated MOSAIC across various clinically relevant validation benchmarks spanning visual question answering (VQA), classification, segmentation, image registration, and survival prediction. Across these tasks, MOSAIC consistently outperformed or matched its teachers, demonstrating the effectiveness of consolidating complementary FMs into a unified, resolution-flexible CT representation model utilizing ~1.5M 2D CT slices rather than massive-scale pretraining.",
    "published": "2026-12-08T15:05:35Z",
    "updated": "2026-12-08T15:05:35Z",
    "categories": [
      "cs.CV",
      "cs.AI",
      "physics.med-ph"
    ],
    "url": "https://arxiv.org/abs/2612.13337"
  },
  {
    "id": "2612.11203",
    "title": "A Task-Level Analysis of Terminal-Bench-Science",
    "authors": [
      "Jiahao Zhao",
      "Fengwei Teng",
      "Haoran Zhang",
      "Jinyi Bai",
      "Chenwei He",
      "Quan Shi",
      "Qipeng Wang",
      "Chunxuan Xia",
      "Shaoxuan Xu",
      "Jiajun Liu",
      "Jiashen Wei",
      "Jiahao Kong",
      "Yi Duan",
      "Jun Xu",
      "Zhongxiang Sun"
    ],
    "abstract": "AI agents could help researchers design more effective studies and accelerate scientific discovery. Terminal-Bench-Science 0.1 (TBS) provides a common benchmark grounded in research across five disciplines. Its combination of domain expertise and long-horizon reasoning creates an asymmetry for AI researchers seeking to establish the limits of agent capabilities. With limited scientific domain knowledge, they struggle both to identify the knowledge and core capabilities each task requires and to judge whether an agent's reasoning is sound and where it stalls over a long trajectory. For each task, we explain the domain knowledge behind its design and identify which data properties, constraints, or feedback make a particular step difficult and why, so researchers can see what the task tests. We then trace how experts and frontier models use evidence, make judgments, and choose their next steps, comparing the decisions encoded in expert reference solutions with model behavior at the same steps to establish the limits of model capabilities and pinpoint where models fail. Full task analyses and updates are available at https://bubble65.github.io/Terminal-Bench-Science-Analysis/.",
    "published": "2026-12-07T14:38:11Z",
    "updated": "2026-12-08T15:58:40Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.11203"
  },
  {
    "id": "2612.11192",
    "title": "PhyRef: Referring to Interactive Objects Following Specific Physics Laws in Videos",
    "authors": [
      "Zhimo Li",
      "Zongjian Wu",
      "Lei Zhang"
    ],
    "abstract": "Referring video object segmentation (RVOS) aims to segment objects in videos based on a referring expression. Although recent benchmarks cover referring cues ranging from appearance and motion to state changes, interaction roles, and temporal order, they pay limited attention to identify or refer objects in videos complying with specific physical effects. To address this gap, we introduce PhyRef, an RVOS benchmark referring to interactive objects following specific physical laws such as collisions, elastic recoil, and buoyancy, etc. In evaluation, since all-frame J&F may reward persistently empty predictions, whereas target-present J&F overlooks false positives in target-absent scenarios, we introduce Localization-Guided J&F (LG-J&F) metric, which assigns each correct empty mask the target-present score. Finally, to address the difficulty faced by Multimodal Large Language Models (MLLMs) in interpreting and identifying objects with specific physical interactions, we propose Patchwise Temporal-Mean Reference (PTMR), a training-free inference strategy. PTMR constructs a visual reference by blending patch features with per-location temporal means and contrasts the MLLM's predictions under the original and reference representations at each generation step. Experiments on PhyRef show that PTMR enhances MLLMs' understanding of physical interactions and improves their RVOS performance, paving the way for further research on Physics-centric RVOS.",
    "published": "2026-12-07T14:31:10Z",
    "updated": "2026-12-07T14:31:10Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.11192"
  },
  {
    "id": "2612.11190",
    "title": "Tabular-Language Predictor: Empowering LLMs with Tabular In-Context Learning",
    "authors": [
      "Vignesh Kothapalli",
      "Vid Kocijan",
      "Abdullah Alchihabi",
      "Aaron Zolnai-Lucas",
      "Rishabh Ranjan",
      "Myunghwan Kim",
      "Matthias Fey",
      "Jure Leskovec"
    ],
    "abstract": "Prediction on tabular data is seldom restricted to the table alone. Often it is domain specific information, such as expert domain knowledge, table, column, and task description, that provides valuable signal and complements the tabular data. However, existing models either rely solely on identifying statistical patterns in the data or attempt to combine the external information with the table by serializing its rows into text. Here we introduce Tabular-Language Predictor (TLP), a novel multimodal model that combines the statistical understanding from native tabular data with reasoning over external textual information. TLP uses a tabular encoder to generate query row embeddings, projects them into the LLM input space, and conditions them on external textual information for making predictions. We develop a synthetic alignment recipe for end-end training of TLP by pairing synthetic tables with textual descriptions and labeling rules. In an evaluation on 31 classification tasks, TLP consistently reduces error relative to both its tabular encoder and language/decision model components, outperforming them on context sizes ranging from 2 to 8,192 rows. At binary classification with smaller context sizes (under 32 context rows) TLP offers a 10-20% relative AUROC lift compared to the LLM- or TFM-based approach, with individual tasks seeing over 50% lift. Finally, we demonstrate a collection of novel model capabilities that existing TFMs do not exhibit, such as prediction on unseen classes and utilizing query-specific textual information. Overall, this work points to an exciting path forward for tabular prediction by combining statistical patterns in structured data with semantic understanding, world knowledge, and domain-specific information.",
    "published": "2026-12-07T14:29:56Z",
    "updated": "2026-12-07T14:29:56Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.11190"
  },
  {
    "id": "2612.11187",
    "title": "Physics-guided mechanistic weight editing: Resolving dynamical mismatches in AI weather models with LLMs",
    "authors": [
      "Xiang Zheng",
      "Ning Xu"
    ],
    "abstract": "Pretrained AI weather models rival numerical weather prediction on medium-range forecasts, yet long autoregressive rollouts can drift seasonally, weaken ageostrophic circulations, damp small-scale kinetic energy, or blow up. Retraining with physical losses is costly, and gradient fine-tuning with practical short-horizon backpropagation struggles to suppress slow drift. We introduce Physics-Guided Mechanistic Weight Editing, realized by Weight-Space Programming (), a backpropagation-free framework in which LLM agents localize and repair dynamical mismatches inside frozen models. Using linear probes and controlled forward perturbations on interior activations, builds compact edits that are screened against ERA5 interannual variability, WeatherBench 2 short-range skill, and constant-twin shortcut checks. On held-out 2020 data, reduces the annual climate errors of SFNO and Pangu-Weather by up to 76% and their storm-track variance error by up to 85%, and extends the stable rollout of FourCastNet from 7.9 to 101.6 days, while lowering the mean day-5 RMSE of all three models. Ablations show that the agents' structure keeps gradient-trained modules stable and skilful, whereas generic adapters either diverge or trade short-range skill for stability, and that a closed-form write-back fitted to the short-range target alone is less consistent over the year. Code is available at github.com/AGI-2030/WSP-Weather.",
    "published": "2026-12-07T14:29:33Z",
    "updated": "2026-12-07T14:29:33Z",
    "categories": [
      "cs.LG",
      "cs.AI",
      "physics.ao-ph"
    ],
    "url": "https://arxiv.org/abs/2612.11187"
  },
  {
    "id": "2612.11176",
    "title": "OmniDeBERTa: Replacing Modality Towers with One Efficient Encoder that Embeds, Decides and Writes across Text, Images and Speech",
    "authors": [
      "Mykhailo Shtopko",
      "Ihor Stepanov",
      "Dmytro Vodianytskyi",
      "Oleksandr Lukashov"
    ],
    "abstract": "Multimodal embedding models are usually built from separate towers, with a language model, a vision encoder and an audio encoder that together run hundreds of millions of parameters per input. We present OmniDeBERTa, a family of compact encoders in which text, images and speech pass through one DeBERTa trunk with a feed-forward expert per modality. The encoder is trained from scratch, and the only pre-trained network used in training is a multi-tower teacher, EmbeddingGemma-2, which supervises two depths of the student. A middle layer predicts discrete codes of the teacher's patch and frame features, and the top layer matches the teacher's embeddings and their neighbourhoods. Masked language modelling and cross-modal reconstruction in the same trunk let the encoder also make token-level decisions and write captions and transcripts without a decoder. With 115M active parameters, OmniDeBERTa-300M-A115M-Embedder scores 66.3 on MTEB(eng, v2), 1.2 points below the teacher's public results, reaches 91.5% of the teacher on the English non-OCR tasks of MIEB with 2.7x fewer active parameters per image, and comes within 1.2 points of it on the English speech tasks of MAEB. The 4-layer OmniDeBERTa-100M-A30M-Embedder, with 30M active parameters, keeps 96.7% of the teacher's MTEB score. OmniDeBERTa-300M-A115M-Base transcribes LibriSpeech with 3.6% and 7.3% WER on test-clean and test-other, close to Whisper small.en, and reaches 79.0 CIDEr zero-shot on NoCaps with selection among six candidates. All Embedders share the teacher's vector space and, on GPU with our fused kernels, encode images and speech 4-18x faster than the teacher.",
    "published": "2026-12-07T14:23:18Z",
    "updated": "2026-12-07T14:23:18Z",
    "categories": [
      "cs.CL",
      "cs.CV",
      "cs.IR",
      "cs.LG",
      "cs.SD"
    ],
    "url": "https://arxiv.org/abs/2612.11176"
  },
  {
    "id": "2612.11169",
    "title": "CCDiff: Inverse Canonical Correlation Analysis for Discovering Visual Differences in Natural Language",
    "authors": [
      "Neelesh Bisht",
      "Xingjian Li",
      "Zihan Li",
      "Bo Jiang",
      "Runmin Jiang",
      "Mostofa Rafid Uddin",
      "Yang Liu",
      "Min Xu"
    ],
    "abstract": "Set-level visual difference discovery is increasingly important for dataset auditing and for understanding model behavior under distribution shift, yet manually inspecting thousands of images is impractical. This motivates the emerging task of set difference captioning, i.e., describing concepts that are more often true for one image set than another. Different from existing approaches which heavily rely on large language models (LLMs), incurring substantial computational cost in terms of time and tokens, we introduce CCDiff, an efficient, auditable, statistically grounded, and training-free framework for set difference captioning that significantly reduces LLM dependence during core difference discovery, achieving over $2\\times$ speedup and reducing token usage to zero. CCDiff operates in three stages: constructing a shared pool of candidate concepts from domain vocabularies or lightweight captioning models, filtering candidates to obtain set-specific concept pools, and performing inverse canonical correlation analysis (CCA) across sets to identify low-correlation directions that correspond to set differences. Candidate concepts are then ranked using a CCDiff score that balances inverse correlation with within-set representativeness. We evaluate CCDiff on VisDiffBench and further validate it on additional domains including MetaShift and MIMIC-CXR. Across benchmarks and real-world settings, CCDiff matches or exceeds prior LLM-based approaches while being substantially more efficient and scalable.",
    "published": "2026-12-07T14:20:17Z",
    "updated": "2026-12-07T14:20:17Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.11169"
  },
  {
    "id": "2612.11164",
    "title": "TaskPart: Downstream-Oriented Part Decomposition of 3D Assets",
    "authors": [
      "Jiahao Chang",
      "Chongjie Ye",
      "Chuanyu Pan",
      "Bowen Zhao",
      "Hieu T. Nguyen",
      "Yuanming Hu",
      "Xiaoguang Han"
    ],
    "abstract": "Generated 3D assets typically arrive as a single fused surface, yet the tasks that put them to use need parts, and each task needs its own: an articulated object needs its moving components, a character its body apart from clothing and props, and a printed figure pieces that print separately. Existing part methods, however, are built without the downstream task in mind: what counts as a part is fixed by a granularity parameter, by the training annotations or by user-supplied names, not by what the parts are for. We present TaskPart, a part decomposition system in which the downstream task decides the parts. Each task is specified by split rules that say which parts to separate and where each part ends. Given an asset, a language model plans named parts under these rules, and an image model segments them in multiple rendered views under the same rules, so that the boundary of a part follows the task and not its name alone. TexFuse, a flow model that treats part labels as a texture in a structured 3D latent space, then lifts this multi-view segmentation to a consistent segmentation of the 3D surface, and PartFill, a coarse-to-fine cascade of part-aware flow models, generates the complete geometry of every part from the labelled surface. By switching the split rules, TaskPart adapts the decomposition of the same asset to different downstream tasks (Figure 1) and delivers parts that each task can use directly. Experiments on a benchmark with human part annotations show that TaskPart decomposes objects more accurately than recent part segmentation and part generation methods, and that its parts benefit a range of downstream applications, including articulation, rigging, 3D printing and export.",
    "published": "2026-12-07T14:17:38Z",
    "updated": "2026-12-07T14:17:38Z",
    "categories": [
      "cs.CV",
      "cs.GR"
    ],
    "url": "https://arxiv.org/abs/2612.11164"
  },
  {
    "id": "2612.11158",
    "title": "Where, When, and How to Steer Diffusion Language Models",
    "authors": [
      "Simone Petruzzi",
      "Maximo Rulli",
      "Asia Beatrice Uboldi",
      "André F. T. Martins",
      "Simone Scardapane",
      "Giuseppe Attanasio"
    ],
    "abstract": "Activation steering edits language model generations without additional training. Compared to autoregressive models, diffusion language models (DLMs) work by unmasking tokens over multiple denoising steps; thus, steering algorithms require simultaneously choosing where to intervene (prompt, committed, or masked tokens), when (at which denoising step), and how (in what direction and with what magnitude). Prior work either fixes these choices by design, tests them in isolation, or evaluates methods under different protocols, leaving it open which choice most affects performance. We study all three systematically. We adapt contextual linear activation steering (CLAS) to DLMs, learning steering strength from hidden states via masked denoising, with one recipe per task, model, and region, so regions and schedules compare without retuning. On two DLM families and four tasks, prompt tokens carry most of the effect. The strength is flat along denoising: reading after part of the response is committed suffices. The learned strength matches or beats a constant tuned by grid search. The resulting configuration matches or outperforms three published methods in most conditions.",
    "published": "2026-12-07T14:11:34Z",
    "updated": "2026-12-07T14:11:34Z",
    "categories": [
      "cs.CL",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.11158"
  },
  {
    "id": "2612.11157",
    "title": "FuseBack: Fusion-to-Encoder Feedback for RGB-IR Object Detection",
    "authors": [
      "Xianhui Liu",
      "Kunyu Peng",
      "Siqi Jiang",
      "Qingzhuo Wang",
      "Hanli Wang",
      "Rui Feng"
    ],
    "abstract": "RGB-infrared (RGB-IR) object detection enables robust perception under adverse illumination by leveraging the complementary properties of visible and thermal imagery. However, existing methods largely follow one-way feed-forward pipelines, in which fused multimodal semantics are used only for downstream detection and never refine the upstream modality-specific representations. Degraded features therefore persist uncorrected and carry spectral noise and background clutter into fusion as cross-modal interference. We propose FuseBack, a feedback-driven framework that establishes an explicit fusion-to-encoder feedback path: the fused semantics obtained at one pyramid level are fed back as a top-down corrective signal that guides modality-specific feature extraction at the next level, within a single forward pass. A Spectro-Semantic Purifier (SSP) suppresses spectral noise and background clutter before fusion, and a Modality-Decoupled Fusion Feedback (MDFF) module fuses decoupled shared and specific representations and routes the fused consensus back to recalibrate the modality-specific encoders. To stress-test fusion on tiny targets, we further introduce UAV2UAV, the first large-scale geometrically aligned RGB-IR air-to-air benchmark for multi-rotor UAV detection, with 11,203 aligned pairs spanning day-night conditions and every target under 5% of the image area. FuseBack achieves state-of-the-art results on LLVIP and UAV2UAV and the best mAP@50 on FLIR, generalizes to one-stage, two-stage, and transformer-based detectors, and measurably raises the target-to-background distinctiveness of the features it refines.",
    "published": "2026-12-07T14:10:53Z",
    "updated": "2026-12-07T14:10:53Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.11157"
  },
  {
    "id": "2612.11154",
    "title": "Skill-Routed Agentic Delegation for Tool-Integrated Visual Reasoning",
    "authors": [
      "Yuji Wang",
      "Jilin Yu",
      "Xiaoyu Wang",
      "Tianrui Zhu",
      "Jiajun Dong",
      "Teng Hu",
      "Yi Liu",
      "Dianhai Yu",
      "Yansong Tang"
    ],
    "abstract": "Existing Tool-Integrated Visual Reasoning (TIVR) systems predominantly adopt a single-agent ReAct paradigm, where reasoning history, intermediate visual observations, and tool execution traces accumulate within a shared context window. As user queries become more complicated, this increasingly cluttered context degrades planning efficiency and limits scalability on complicated visual reasoning tasks. We present \\textbf{SAGE}, a unified agentic harness for scalable TIVR through \\emph{skill-routed agentic delegation}. SAGE dynamically decomposes complex tasks into localized subtasks and delegates them to transient subagents operating in isolated contexts. Beyond routing task instructions, the orchestrator additionally dispatches reusable procedural skills that encapsulate effective tool-use strategies, enabling subagents to perform efficient visual reasoning without repeatedly reconstructing execution procedures. To support this architecture, we develop an automatic orchestration data engine for training the orchestrator and a trajectory-driven pipeline for constructing reusable visual skills. Extensive experiments across ten challenging visual reasoning benchmark settings demonstrate that SAGE achieves leading or competitive performance, while its context-isolated architecture provides better separation of global planning and local execution contexts. Our results show that skill-routed delegation provides an effective and scalable paradigm for complex tool-integrated visual reasoning.",
    "published": "2026-12-07T14:08:42Z",
    "updated": "2026-12-07T14:08:42Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.11154"
  },
  {
    "id": "2612.11150",
    "title": "Agentic Demand Curves: When Large Language Models Become Consumers",
    "authors": [
      "Manon Reusens",
      "Sofie Goethals",
      "Nathalie Dens",
      "David Martens"
    ],
    "abstract": "As AI agents increasingly make purchasing decisions on behalf of consumers, demand is no longer generated solely by humans. When consumer choices are delegated to Large Language Models (LLMs), a new class of economic decision-makers enters the market, potentially altering demand patterns and market outcomes. Using a pricing study of 40 products from the Twin-2k-500 dataset, we replace 2,058 human respondents with agents and compare aggregate and product-level demand curves. While prior work primarily focuses on human-agent alignment or individual agent decisions, a systematic analysis of how consumer markets change under human-to-agent substitution is missing. Hence, we analyze demand formation in agentic markets and the role of heterogeneity in shaping demand. To characterize product-specific demand, we develop a taxonomy classifying demand curves as price-invariant, non-monotonic, or monotonic. We find that agentic demand differs systematically from human demand, exhibiting higher buy rates and more economically irrational behavior, characterized by larger violations of downward-sloping demand. After analyzing heterogeneous factors such as prompt variations and model choices individually, we simulate a heterogeneous agentic market where agents are deployed with combinations of these characteristics. Finally, we discuss the potential effect of agentic consumers on markets and the implications for marketers, consumers, and policymakers.",
    "published": "2026-12-07T14:04:12Z",
    "updated": "2026-12-07T14:04:12Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.11150"
  },
  {
    "id": "2612.11147",
    "title": "DUEL: multiclass feature selection for nearest-neighbour classifiers with one error account per class pair",
    "authors": [
      "Mohamed Alimoussa",
      "Amal El Kaid"
    ],
    "abstract": "Feature selection criteria usually judge a feature by one aggregate over the classes. With many classes, this aggregate is dominated by pairs already separated, while a nearest-neighbour classifier errs on the few still confused. We present DUEL, a forward selector for nearest-neighbour classifiers with one error account per class pair. Each account holds the saturating two-class Gaussian error of its pair, so new features are credited where pairs remain confused; their mean is a classical Bayes-error bound. DUEL makes it usable in high dimension with two estimates: a pooled covariance whose correlations enter at half strength, suited to a classifier that sums coordinate-wise distances, and a term for correlations that differ between classes. Its hybrid version, DUEL-H, lets the cross-validated classifier choose the subset size. Design choices used nine development datasets; claims rest on fourteen held-back datasets (2 to 476 classes, up to 49,151 features), evaluated once under a protocol fixed in advance against 21 selectors sharing classifier, cross-validation and size rule. DUEL-H had the highest mean accuracy of the 22 hybrids, significantly above 8 of them; its lead over the median hybrid, positive on every dataset, did not grow with the number of classes, contrary to our prediction. The filter, DUEL-F, was significantly more accurate than 17 of the 18 other filters and tied with a Jeffries-Matusita selector given DUEL's covariance estimate; with class covariances it was 1.4 points below DUEL-F. The gain thus comes from the saturating accounts and the covariance estimate, not the form of the bound.",
    "published": "2026-12-07T14:03:35Z",
    "updated": "2026-12-07T14:03:35Z",
    "categories": [
      "cs.CV",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.11147"
  },
  {
    "id": "2612.09511",
    "title": "The Personalities People See in AI: Characterizing and Evaluating LLMs Through Online Discourse",
    "authors": [
      "Han Li",
      "Zihan Liu",
      "Fengyang Lin",
      "Xinyao Lyu"
    ],
    "abstract": "As large language models (LLMs) become increasingly human-like, personality offers an important lens through which users interpret their behavior and differentiate among models. Yet little is known about how users themselves attribute and evaluate LLM personality in everyday discourse. We address this gap through a large-scale computational analysis of nearly 650,000 Reddit posts in user communities of ChatGPT, Claude, and Gemini from 340,000 users. Drawing on lexical personality psychology, we examine which traits users associate with LLMs, how those traits are evaluated, how perceived personality profiles differ across models, and how these perceptions change over time. We find that users broadly attribute LLM traits around warmth and competence, while stronger evaluative valence centers on interactional qualities such as consistency, adaptability, and responsiveness. Longitudinally, perceptions shift from more immediate judgments toward more dispositional understandings. Prosocial and relational traits remain positively valued, whereas interaction-related traits are more susceptible to evaluative recalibration over time.",
    "published": "2026-12-06T08:27:10Z",
    "updated": "2026-12-06T08:27:10Z",
    "categories": [
      "cs.HC"
    ],
    "url": "https://arxiv.org/abs/2612.09511"
  },
  {
    "id": "2612.09509",
    "title": "What Makes a Changing Robot Stay the Same? Identity Anchors in Modular Reconfiguration",
    "authors": [
      "Lingyun Chen",
      "Qing Xiao",
      "Zhennan Yi",
      "Eli Blevis",
      "Selma Šabanović"
    ],
    "abstract": "A modular robot may keep changing without being fully replaced. This flexibility raises a design question: what makes a changing robot remain the same robot? To explore this, we conducted hands-on co-design workshops using prototyping materials. Thirty-four participants designed and reconfigured robot concepts across study/work, chores, and social/leisure scenarios. We found the same parts could be reorganized into what participants considered different robots, while substantial bodily changes could remain within one robot's continuity. Based on participant feedback, we identified three kinds of \"identity anchors\": bodily anchors in recognizable physical features, functional anchors in imagined purposes and characteristic ways of acting, and relational anchors in anticipated personality and shared history. Participants drew identity boundaries by prioritizing, combining, and navigating tensions among these anchors. We characterize how participants conceptualize identity continuity under modular reconfiguration, and propose design directions for identity-preserving modularity.",
    "published": "2026-12-06T08:25:33Z",
    "updated": "2026-12-06T08:25:33Z",
    "categories": [
      "cs.HC",
      "cs.RO"
    ],
    "url": "https://arxiv.org/abs/2612.09509"
  },
  {
    "id": "2612.09508",
    "title": "UAVLM: A Large-Scale Rule-Augmented UAV Vision-Language Dataset and Edge-Deployable Model Family",
    "authors": [
      "Ahmed Elhagry",
      "Salwa K. Al Khatib",
      "Abdalla Swikir"
    ],
    "abstract": "Reliable UAV vision-language systems must ground small objects, obey machine-checkable output grammars, and run within on-board compute limits. We present UAVLM, a rule-augmented dataset and edge-deployable model family that harmonizes VisDrone, UAVDT, and UA-DETRAC into 189K conversations and 1.1M QA turns across six grounded tasks. Deterministic geometry, ontology, and policy checks constrain model-generated supervision so that every released reference is machine-verified, while symmetric cross-model judging, calibration and agreement diagnostics, a twelve-model compact-judge stress test, and a stratified human audit expose failures a single aggregate score would hide. On a held-out, image-disjoint split, rule augmentation yields double-digit gains in both mean judge score and structural pass and cuts judge-parser failures roughly fourfold in both judge directions, leaving residual error perceptual rather than syntactic. Fine-tuning three sub-5B backbones into the UAVLM-Edge family adds a further $\\sim$20 points over their zero-shot checkpoints, and quantized deployment on a 16GB Jetson Xavier NX shows no variant dominating quality, latency, and memory at once. UAVLM gives a reproducible path from auditable dataset construction to measured on-board UAV VLM deployment.",
    "published": "2026-12-06T08:24:02Z",
    "updated": "2026-12-06T08:24:02Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.09508"
  },
  {
    "id": "2612.09505",
    "title": "Efficient Inference-Time Scaling for Text-to-Image Flow Models",
    "authors": [
      "Shivank Saxena",
      "Dhruv Srivastava",
      "Aishwarya Agarwal",
      "Vineet Gandhi",
      "Makarand Tapaswi"
    ],
    "abstract": "Inference-time scaling (ITS) improves text-to-image (T2I) diffusion models by generating several candidates from different noise seeds and selecting the one that best matches the prompt. However, ITS is expensive because each candidate must be fully denoised and decoded by the VAE before it can be scored. ITS is also limited by its verifier, common verifiers do not reliably score complex compositional prompts, which are the prompts where ITS is needed most. We propose Fortuna, an efficient ITS framework that addresses both problems. Fortuna estimates the clean latent at an early denoising step and scores candidates directly in the latent space, using a lightweight mapper that adapts an image verifier to latents. Only the selected candidate is fully denoised and decoded. To improve scoring, we fine-tune a CLIP-based verifier with preference-based training on synthetic data with hard negatives. Fortuna has two variants: Fortuna-P scores all candidates in parallel, and Fortuna-S scores them one by one and stops at the first candidate above a score threshold. Experiments on GenEval and DrawBench show that Fortuna improves compositional generation at a fraction of the computational cost. With FLUX.1-dev, our lightweight verifier outperforms an 8.8B vision-language verifier by 6.8%, and Fortuna-P and Fortuna-S reduce inference time by 71% and 90% compared with standard ITS.",
    "published": "2026-12-06T08:22:43Z",
    "updated": "2026-12-06T08:22:43Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.09505"
  },
  {
    "id": "2612.09496",
    "title": "ADEPT: Adaptive Dual-Path Evolution with Per-User Tuning for Graph-Based Recommendation",
    "authors": [
      "Xiaolong Luo",
      "Bo Liu",
      "Zihao Huang",
      "Shichao Zhang",
      "Jingqi Ye",
      "Fujun Han"
    ],
    "abstract": "Graph-based recommendation has become a fundamental paradigm of modern recommender systems with broad real-world applications. To improve recommendation capability, previous works have mainly focused on enriching user and item representations with LLM-derived semantic knowledge or retrieving compact personalized subgraphs. However, these existing works neglect two key factors, i.e., user heterogeneity and complementary information, which limit their effectiveness across users of varying activity levels and interaction densities. To address these limitations, we propose an Adaptive Dual-Path Evolution framework with Per-User Tuning for Graph-Based Recommendation, termed ADEPT. ADEPT consists of three novel and effective strategies. Specifically, we first design an Adaptive Granularity Subgraph Construction to learn user-specific subgraph granularities from coverage-based pseudo-labels. Then, a Dual-Path Graph Evolution with Contrastive Learning strategy is proposed to simultaneously preserve low-frequency collaborative commonality and high-frequency user-specific distinctions during subgraph propagation. Finally, we develop a Per-User Calibrated Multi-Signal Inference strategy to fuse structural, collaborative, and semantic scores with per-user calibration, making each signal's contribution adapt to the user's score distribution. Comprehensive experiments and comparisons are conducted across 3 benchmark datasets and 10 competitive baselines. The results demonstrate that ADEPT consistently outperforms these baselines on multiple metrics and achieves promising recommendation performance.",
    "published": "2026-12-06T08:08:05Z",
    "updated": "2026-12-06T08:08:05Z",
    "categories": [
      "cs.IR",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.09496"
  },
  {
    "id": "2612.09495",
    "title": "From Unified Scene Tokens to Adaptive Gaussians for Compact 3D Reconstruction and Understanding",
    "authors": [
      "Renhe Zhang",
      "Jiabao Xu",
      "Jie Sun",
      "Lizhuang Ma",
      "Xin Tan"
    ],
    "abstract": "Existing feed-forward methods for joint 3D reconstruction and scene understanding face a fundamental trade-off between representation compactness and reconstruction accuracy: pixel-wise predictions produce substantial cross-view Gaussian redundancy, while a small set of global queries imposes a fixed-capacity bottleneck that limits local detail and geometric fidelity. To address this trade-off, we propose USTAG, a feed-forward framework that maps Unified Scene Tokens to Adaptive Gaussians for joint 3D reconstruction and scene understanding. We first construct local scene tokens and establish many-to-one associations from these tokens to instance queries, enabling each token to jointly encode local appearance, 3D geometry, and instance semantics. We then introduce token consolidation under joint geometric and instance constraints, which identifies and merges spatially proximate cross-view tokens with consistent instance identities into compact unified scene tokens. Finally, we propose complexity-aware adaptive Gaussian decoding, which generates Gaussians with adaptive numbers and scale ranges for each unified scene token according to regional complexity. This design reduces primitive redundancy in simple regions while preserving sufficient representational capacity in complex regions, yielding an adaptively compact 3D Gaussian representation that jointly supports novel-view synthesis, depth estimation, and instance-level scene understanding. Extensive experiments show that, using only approximately 7% as many Gaussians as pixel-wise joint methods (9K vs. 131K), USTAG achieves comparable or superior overall performance on joint 3D reconstruction and scene understanding. Under equal or lower Gaussian budgets, USTAG also significantly outperforms existing query-based joint methods.",
    "published": "2026-12-06T08:05:19Z",
    "updated": "2026-12-06T08:05:19Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.09495"
  },
  {
    "id": "2612.09492",
    "title": "Unlocking the High-Noise Regime for Faithful Real-Image Recoloring",
    "authors": [
      "Yuntong Li",
      "Hengxing Liu",
      "Hainuo Wang",
      "Xiaojie Guo"
    ],
    "abstract": "Recoloring real images requires effective color changes while preserving object structure, texture, and material appearance. Training-free differential editing methods like FlowEdit can achieve more complete color changes in high-noise regime, but struggle to preserve consistency with the source image. To address this challenge, we reinterpret differential editing methods as target generation with an implicit source correction, revealing its role in preserving source image details. Building on this finding, we propose RecolorFlow, the first training-free and inversion-free method for real image recoloring. RecolorFlow retains the source correction and shares spatial attention from the source branch with the target branch to preserve attributes that should remain unchanged. This enables effective and fidelity recoloring in the high-noise regime. In addition, we use intermediate features to obtain a coarse object mask, restricting edits to the target region. We also construct Recolor-Bench, which covers diverse objects and scenes, to evaluate recoloring effectiveness and content preservation. Experiments demonstrate that RecolorFlow achieves effective recoloring while maintaining content consistency. The code and benchmark will be released at https://github.com/Liyuntong123/RecolorFlow.",
    "published": "2026-12-06T08:00:55Z",
    "updated": "2026-12-06T08:00:55Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.09492"
  },
  {
    "id": "2612.09491",
    "title": "Bridging Geometry and Parameters: Asymmetric Prior Distillation for Aerodynamic Operator Learning",
    "authors": [
      "Han Xiao",
      "Zhenzhong Wang",
      "Yujiao Yang",
      "Chunhe Liu",
      "Min Jiang"
    ],
    "abstract": "Predicting high-fidelity physical fields over complex 3D geometries is critical for engineering design. Existing methods mainly rely on point clouds or meshes, leaving parameters such as dimensions and angles underused. Geometry describes what an object looks like, while these parameters directly indicate how its design changes. Processing the two sources in the same way can obscure the small but important signal carried by the parameters. We propose a framework that processes geometry and parameters asymmetrically, allowing each to contribute according to what it describes. Parameters first help the model identify geometric regions related to the current design change, connecting global changes with local physical responses. In the reverse direction, the overall shape helps the model understand how these parameters should affect the current object. This directed interaction preserves geometric detail while making parameter information more useful for field prediction. Our method achieves strong performance on DrivAerNet++ and competitive results on AirfRANS, with robust generalization and physical consistency.",
    "published": "2026-12-06T08:00:29Z",
    "updated": "2026-12-06T08:00:29Z",
    "categories": [
      "cs.LG",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.09491"
  },
  {
    "id": "2612.09490",
    "title": "AI Scientists' Last Exam: Nature as the Last Verifier Towards Closed-Loop Discovery",
    "authors": [
      "Gan Zhang",
      "Xu Huang",
      "Hubert He",
      "JiaEn Yee",
      "Taoyuze Lv",
      "Sen Yang",
      "Han Hao",
      "Suman Raj",
      "Bin Cao",
      "Zijian Zhang",
      "Bram Hoex",
      "David Ming Segura",
      "Gabriel Gibberd",
      "Huichi Zhou",
      "Matthew Hart",
      "Qibin Sun",
      "Shixiang Tang",
      "Wenjie Zhang",
      "Yan Song",
      "Yang Cao",
      "Yingheng Wang",
      "Yuchen Zeng",
      "Qianxiao Li",
      "Tianyu Shi",
      "Kedar Hippalgaonkar",
      "Tomasz Bednarz",
      "Anton van den Hengel",
      "Jun Wang",
      "Carla P. Gomes",
      "Tonio Buonassisi",
      "Gerbrand Ceder",
      "Philip Torr",
      "Jessica Yajie Jiang",
      "Varinia Bernales",
      "Dong Gong",
      "Zekun Ren",
      "Alán Aspuru-Guzik",
      "Ian Foster",
      "Philippe Schwaller",
      "Tong Xie"
    ],
    "abstract": "Artificial intelligence (AI) now excels on dry-lab benchmarks, raising expectations that AI scientists can design and run real experiments. Yet such benchmarks provide cheap, deterministic, resettable feedback, whereas physical discovery proceeds through irreversible closed loops constrained by finite budgets, noisy sensors and drifting hardware. Here we introduce AI Scientists' Last Exam (AISLE), an open, distributed network of automated laboratories that executes agent-proposed experiments on real instruments and returns live measurements to guide every subsequent decision. We evaluated nine language models on closed-loop experimental tasks covering optimization, safety, adaptive robustness and multimodal spectral reasoning, with 4,303 real experiments and 49,033 minutes of experimental time. We find that digital proficiency does not certify laboratory readiness. Models faced a steep sim-to-bench gap: on comparable optimization tasks, success fell from 87% in simulation to 7% on physical hardware, because the simulator lacks the saturation and measurement noise of physical hardware. Even runs that reached their target often failed on safety or diagnosis. In simulated safety tests, 73% of the runs that reached the target violated the safety constraint at least once, and in 35% of all runs the first proposal violated it before any feedback was available. When hardware was perturbed without warning, 62% of runs recovered the target, yet none diagnosed an instrument fault; most attributed the change to sample chemistry instead. No model led across tasks, performance often did not transfer between them, and single-run successes frequently failed to replicate. By scoring complete, repeated trajectories of live laboratory experiments, AISLE makes nature the last verifier on the path towards closed-loop scientific discovery.",
    "published": "2026-12-06T07:57:21Z",
    "updated": "2026-12-09T02:37:17Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.09490"
  },
  {
    "id": "2612.09489",
    "title": "Domain-Knowledge-Guided Hybrid Framework for Children's Gait Visual Analysis",
    "authors": [
      "Yu Sun",
      "Zixuan Wang"
    ],
    "abstract": "This report presents our solution to the CVPR 2026 AI for Children Challenge (CV4CHL), which focuses on children's gait visual analysis from 2D keypoint sequences. The challenge comprises two tracks: Edinburgh Visual Gait Score (EVGS) prediction (Track~1) and gait pattern classification of Bilateral Spastic Cerebral Palsy (Track~2). We propose a domain-knowledge-guided hybrid framework that bridges clinical biomechanical expertise with data-driven machine learning. Our approach features five key components: (1)~a hierarchical data cleaning pipeline with double-pass temporal smoothing and per-joint outlier detection to handle inherently noisy pediatric keypoint data; (2)~clinically-informed feature engineering that maps keypoint sequences to biomechanically meaningful joint angles; (3)~a hybrid prediction strategy that fuses machine learning with rule-based clinical heuristics at the decision layer; (4)~cross-track knowledge transfer that leverages EVGS predictions as discriminative features for gait classification; and (5)~a cross-version ensemble mechanism that exploits prediction diversity from heterogeneous feature engineering pipelines. Through systematic experimentation across 14 solution versions, we derive 12 empirical laws governing small-sample clinical machine learning, revealing that data cleaning quality and domain knowledge integration are the primary drivers of generalization, while cross-validation and competition feedback can rank model variants differently under possible distribution shift. Our best recorded competition submission received a combined feedback score of 0.6664 under the then-used evaluation protocol; we distinguish this from the organizers' later standardized re-evaluation.",
    "published": "2026-12-06T07:56:48Z",
    "updated": "2026-12-06T07:56:48Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.09489"
  },
  {
    "id": "2612.09485",
    "title": "Marginalizing Temporal Answers for Training-Free Video Anomaly Detection",
    "authors": [
      "Inpyo Song",
      "Jangwon Lee"
    ],
    "abstract": "Training-free video anomaly detection uses pretrained models to locate abnormal events without task-specific training. Existing approaches commonly use vision-language models (VLMs) to assess whether individual temporal windows contain anomalies. Instead, we consider a longer clip as a whole and ask when an anomaly occurs within it. Since multiple interval answers may describe the same event with different boundaries, we introduce Framewise Answer Marginalization for Video Anomaly Detection (FAM-VAD), which combines the VLM's support for these answers into framewise anomaly scores. We normalize complete-answer likelihoods over candidate intervals and a no-event answer to obtain a probability distribution. Each frame then receives the total probability of the intervals that contain it. Tree attention shares computation across candidate answers, allowing them to be evaluated efficiently with one frozen VLM and no auxiliary models. Experiments on UCF-Crime, MSAD, and XD-Violence show competitive detection accuracy and the best within-video frame ranking among the compared methods on all three datasets. FAM-VAD also leads the compared methods in evaluations with multiple temporal annotations. On MSAD, FAM-VAD improves AUROC over the best-performing baseline by 3.3 points while processing the measured videos 38.2x faster.",
    "published": "2026-12-06T07:48:21Z",
    "updated": "2026-12-06T07:48:21Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.09485"
  },
  {
    "id": "2612.09483",
    "title": "Can Coding Agents Verify Their Own Diagnoses?",
    "authors": [
      "Junyi Yang"
    ],
    "abstract": "A coding agent can propose a plausible explanation for a test failure and still favor a patch that violates the intended behavior. We test whether an agent can check its own diagnosis by selecting an executable input that distinguishes two candidate edits. In a paired exploratory study of 24 synthetic tasks from 12 mirrored families, four review conditions share one provisional diagnosis per task and model. For Qwen3-1.7B and Qwen3.5-9B, model-selected execution verifies 15/24 and 23/24 patch choices, respectively, equal to matched non-distinguishing execution. Both checkpoints select distinguishing inputs on 11/24 tasks, including the 9B checkpoint, which initially selects the verified patch on all 24 tasks. Preselected distinguishing execution yields 18/24 and 24/24 verified choices, respectively. Two historical Python repository cases illustrate how these comparisons extend to bounded patch generation. The results motivate measuring probe selection, evidence interpretation, and patch correctness separately.",
    "published": "2026-12-06T07:46:32Z",
    "updated": "2026-12-06T07:46:32Z",
    "categories": [
      "cs.SE",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.09483"
  },
  {
    "id": "2612.08884",
    "title": "Identity Leakage in EEG-BCI Command Streams and Causal On-Device Equalization",
    "authors": [
      "Dinanath Padhya"
    ],
    "abstract": "Wearable electroencephalography (EEG) brain-computer interfaces (BCIs) that stream raw signals or learned features expose the wearer's biometric identity. When an actuator requires only discrete commands, on-device decoding can restrict transmission to a finite command or abstention symbol. This paper quantifies the identity leakage remaining in such command streams and introduces causal on-device rules to reduce it. Across three held-out motor-imagery datasets, command-only release preserves decoding accuracy while sharply reducing single-trial user identification (from 38.27% to 5.21% on 103 unseen subjects), and composes monotonically with any feature-level privacy defense. Across repeated trials, however, command streams accumulate identity: on a 62-subject dataset, 64 commands still identify 56.12% of wearers (8.1% chance), whereas true-cue streams remain at chance, isolating subject-specific decoder error as the source. Adding confidence-based abstention improves actuator safety, but a global threshold leaks identity through user-specific abstention rates, which we isolate via an exact Kullback-Leibler decomposition. We introduce two causal on-device rules requiring no labels, retraining, or side information: Abstention-Rate Equalization (ARE), which adapts one threshold per device, and Message-Distribution Equalization (MDE), which adapts one threshold per command to reach the closest feasible release distribution to a public target. In a pre-specified evaluation on the unseen 62-subject dataset, MDE lowers 64-command identification relative to ARE from 55.48% to 43.60% within the same session and from 30.65% to 23.78% across sessions separated by a median of 71 days, while further reducing false activations at the cost of higher abstention.",
    "published": "2026-12-05T13:29:32Z",
    "updated": "2026-12-05T13:29:32Z",
    "categories": [
      "cs.CR",
      "cs.HC",
      "eess.SP"
    ],
    "url": "https://arxiv.org/abs/2612.08884"
  },
  {
    "id": "2612.08883",
    "title": "From Refined Skills to Better Agents: Rewarding Skill Adherence",
    "authors": [
      "Jianxin Huang",
      "Fengyuan Lu",
      "Weinong Wang",
      "Haotian Xu",
      "Jingyi Peng",
      "Takashi Isobe",
      "Qi Fan"
    ],
    "abstract": "Skills provide agents with guidance on how to solve complex language and visual tasks. Yet supplying skills does not ensure that agents follow them, and task success alone cannot reveal how closely they follow these skills. We introduce Skill Adherence, a rubric-based measure of how closely agents follow the supplied skills, using an LLM to score agent trajectories against rubrics derived from those skills. To make skill adherence more beneficial for task completion and measure it more accurately, we refine skills and rubrics through a multi-agent process. We use Skill Adherence for agent evaluation to distinguish trajectories with the same outcome and assess the quality of skill guidance. We make improving skill adherence an explicit training target by adding the skill adherence score to the RL reward. Extensive agentic experiments show that our method achieves substantial improvements over standard GRPO (+9.4% for ALFWorld, +10.0% for EB-ALFRED), while improving sample efficiency through more informative training signals (44.3% fewer training steps on average for ALFWorld).",
    "published": "2026-12-05T13:29:18Z",
    "updated": "2026-12-05T13:29:18Z",
    "categories": [
      "cs.AI",
      "cs.CV",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.08883"
  },
  {
    "id": "2612.08881",
    "title": "What Do Foundation Models Know About Physics?",
    "authors": [
      "Meng Wang",
      "Mingyang Bao",
      "Xiangtai Li",
      "Shengqiong Wu",
      "Hao Fei"
    ],
    "abstract": "Foundation models excel at perception and generation, yet which physical information their representations encode, and whether it supports prediction, is unclear. We evaluate pretrained visual, tactile, and audio models with diverse training objectives on object properties, spatial and kinematic states, dynamical factors, and physical events. Frozen-representation probing measures what is recoverable; input controls test which observations support recovery and whether existing readouts transfer; interventions delete or exchange variable-associated components and measure their effect on fixed predictors. Object properties and position are broadly accessible; discriminative and latent-predictive models lead pixel generators, and velocity, especially along the viewing axis, is far harder. Final-frame cues alone support many readouts, and fixed readouts break under temporal, viewpoint, and shape changes, although the information remains recoverable after refitting the readouts. Event judgments favor predictive and generative video models, yet non-penetration stays near chance. Finally, prediction dependence follows a variable's causal role, even through a frozen V-JEPA predictor. Decodability alone is insufficient to explain dependence. Project page: https://vid-gen.github.io/physics-probe/",
    "published": "2026-12-05T13:26:33Z",
    "updated": "2026-12-05T13:26:33Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.08881"
  },
  {
    "id": "2612.08880",
    "title": "SMCF: Brain-Inspired Spiking Multi-Compartment Fusion for Multimodal Sentiment Analysis",
    "authors": [
      "JinHe Lai",
      "Huamin Wang",
      "Hangchi Shen",
      "Yong Wang"
    ],
    "abstract": "Multimodal Sentiment Analysis (MSA) demands sensitive discernment of subtle emotional expressions across linguistic, acoustic, and visual cues. While dense Artificial Neural Networks (ANNs) dominate MSA benchmarks, their steep computational overhead impedes deployment on energy-constrained edge devices. Spiking Neural Networks (SNNs) offer an event-driven paradigm, yet their affective computing applications remain largely confined to coarse discrete emotion classification. Porting SNNs to sentence-level continuous MSA regression exposes a severe bottleneck: Quantization-Amplified Modality Collapse. Under conventional single-path spiking fusion, dominant lexical representations rapidly saturate shared membrane potentials, quenching subtle acoustic and visual affective cues beneath discontinuous firing thresholds. To address this, we propose SMCF, a brain-inspired Spiking Multi-Compartment Fusion architecture within a hybrid spiking-dense framework. Drawing inductive bias from neocortical pyramidal neurons, SMCF physically routes linguistic, acoustic, and visual streams into segregated apical, basal, and somatic compartments for independent sub-threshold dendritic integration prior to joint somatic spike generation. We pair compartmental fusion with Temporal-Aware Alignment (TA-Align) to synchronize heterogeneous sequences onto unified spike steps and a lightweight continuous GRU state to mitigate temporal attenuation. Experiments on CMU-MOSI, CMU-MOSEI, and CH-SIMS show that SMCF achieves state-of-the-art fine-grained classification accuracy (50.45% Acc-7 on CMU-MOSI and 49.55% Acc-5 on CH-SIMS, with 5-seed averages of 49.48% and 47.48%) alongside competitive continuous regression performance, while requiring only 0.39 mJ in prediction-backend theoretical compute energy (1.15 mJ including memory access).",
    "published": "2026-12-05T13:25:23Z",
    "updated": "2026-12-05T13:25:23Z",
    "categories": [
      "cs.AI",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.08880"
  },
  {
    "id": "2612.08878",
    "title": "Event-driven state-adaptive spiking GNNs for sparse temporal graph forecasting",
    "authors": [
      "Zhizhong Tan",
      "Haoran Luo",
      "Ningning Zhang",
      "Chengfu Yang",
      "Min Hu"
    ],
    "abstract": "Empirical studies in asset pricing indicate that the impact of market events on asset prices propagates along the correlation structure in a discontinuous, pulse-like decaying manner, information intensity diminishes exponentially with graph distance, and the propagation speed shifts dynamically with market regimes. However, existing graph neural networks model information as continuous, smooth diffusion over graphs, which not only contradicts the above empirical regularities but also introduces redundant per-time-step updates during event-sparse intervals. This paper proposes the Event-driven Spiking Heterogeneous Graph Neural Network (ESHGNN), a framework for temporal graph modeling tasks involving multiple relation types and sparse event inputs, with asset pricing as the primary validation scenario. Specifically, the multiple inter-asset correlations are decomposed into three orthogonal dimensions, fundamentals, tail risk, and attention, whose dominance is adaptively modulated by macro-state-driven coordination weights. Node dynamics are constructed using leaky integrate-and-fire (LIF) neurons, where both the time constant and the firing threshold are sensitive to market volatility and exhibit an antagonistic synergy that maintains a bounded signal-to-noise ratio in high-volatility regimes. A state-adaptive graph convolution reweights node structural centrality via spike activation levels, enabling event-driven influence redistribution. Theoretical analysis establishes the model's permutation equivariance, bounded membrane potential, and exponential decay of information diffusion. In empirical evaluations covering complete bull-bear cycles of the CSI-300 and S&P-500, the proposed method achieves predictive accuracy and portfolio returns superior to baselines, with effective update steps accounting for only 18.7%.",
    "published": "2026-12-05T13:22:59Z",
    "updated": "2026-12-05T13:22:59Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.08878"
  },
  {
    "id": "2612.08874",
    "title": "LoopTransX: Lossless Acceleration of Looped Transformer Decoding on Mobile NPUs",
    "authors": [
      "Taehwan Park",
      "Joonha Park",
      "Jaeyun Shim",
      "Seonjin Na",
      "Taesik Gong"
    ],
    "abstract": "Looped Transformers reduce the memory required for model weights by repeatedly applying the same Transformer blocks, at the cost of increased decoding latency on mobile devices. Existing methods reduce this latency by drafting tokens for parallel verification, but sequential dependencies between draft tokens limit the parallel processing capacity of mobile neural processing units (NPUs). Moreover, executing these computations at different loop depths in a single NPU call incurs additional key-value (KV) cache access costs. To address this, we present LoopTransX, a system that losslessly accelerates Looped Transformer decoding on mobile NPUs by increasing parallelism while accounting for loop-specific execution costs. LoopTransX retrieves previously generated tokens and intermediate-loop predictions to draft multiple tokens without successive model predictions. It adaptively defers the remaining loops of confident tokens and computes them later at the same loop depth. We evaluate LoopTransX using three models across four benchmarks on two commodity smartphones. LoopTransX achieves overall speedups of 3.30-5.72x over vanilla autoregressive decoding and 2.22-3.88x over the strongest self-speculative decoding baselines while producing identical token sequences.",
    "published": "2026-12-05T13:20:34Z",
    "updated": "2026-12-05T13:20:34Z",
    "categories": [
      "cs.AI",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.08874"
  },
  {
    "id": "2612.08873",
    "title": "Deterministic State-Space Governance of LLMs via Multi-Objective Optimization Envelopes and Jacobian Steering",
    "authors": [
      "Akash Das",
      "Ishan Roy"
    ],
    "abstract": "As foundation models scale and integrate into complex workflows, securing them against sophisticated adversarial attacks and structural jailbreaks remains a critical challenge. Traditional categorical guardrails are fundamentally insufficient, frequently collapsing under adversarial strain or enforcing a severe alignment tax that degrades the model's native reasoning capabilities. To address this, we introduce the Multi-Objective Optimization Envelope (MOE), a continuous geometric governance framework that transitions AI safety from reactive post-hoc filtering to proactive state-space steering. Utilizing Data Envelopment Analysis (DEA), we construct a convex relaxation of a foundation model's optimal reasoning-safety frontier. Our empirical evaluations demonstrate that adversarial drift---such as stealth jailbreaks and information hazards---induces a measurable structural conflict, quantifiable as a Mahalanobis-scaled Efficiency Deficit (mean $β=3.36$). To neutralize these vulnerabilities in real-time, MOE applies Projected Subgradient Steering to the latent logit distribution, deterministically correcting the generative trajectory. This approach successfully secures foundation models against adversarial exploits while mitigating the severe latency and utility degradation associated with legacy safety patches.",
    "published": "2026-12-05T13:20:22Z",
    "updated": "2026-12-05T13:20:22Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.08873"
  },
  {
    "id": "2612.08863",
    "title": "CertDefect: Sharing Normal Images for Reliable Industrial Inspection",
    "authors": [
      "Jiahao Zhang",
      "Xinling Wen",
      "Yu Chen"
    ],
    "abstract": "A defect detector can learn a product's normal appearance from a few images. Deploying it across a factory still requires enough normal examples to set reliable alarm thresholds for every product. Dividing this collection into separate product references wastes most of the available images at each inspection and limits how many defects the system can detect. We introduce CertDefect, which lets every product use the entire normal collection. It samples products in the proportions specified by the production schedule and ranks each new part against the shared reference. We establish a finite-sample guarantee for the number of false alarms in a shift, including the confidence needed to reuse a reference across shifts. Our analysis proves that sharing can detect more defects than any way of dividing the same images into independent product references. It also determines how many images a factory needs to collect. Evaluations across published visual detectors show large recall gains with fewer calibration images. CertDefect turns the production schedule into a practical way to make existing defect detectors substantially more effective.",
    "published": "2026-12-05T13:09:14Z",
    "updated": "2026-12-05T13:09:14Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.08863"
  },
  {
    "id": "2612.08862",
    "title": "Neural Null Spaces: From Local Jacobian Kernels to Classification",
    "authors": [
      "Shokorov Viacheslav",
      "Egor Shvetsov",
      "Aleksei Shestov",
      "Valeriya Kirova",
      "Alexey Samosyuk"
    ],
    "abstract": "This paper proposes a geometric formalism for analyzing how deep neural networks solve classification tasks through the structure of their null spaces. Using existing notions from nonlinear geometry and linearization, we make the null-space intuition precise by describing global invariance through the full preimage of a fixed output representation and its local structure through the kernel of the Jacobian matrix. On this basis, we formulate the hypothesis that a well-trained network not only separates classes but also transfers intra-class variations into its null spaces, thereby making the output invariant to inessential input changes. For ReLU networks, we show that within each activation cell the null space is affine and is determined by the kernel of the local linear operator. We also introduce the $\\varepsilon$-tube as an approximate null space - a tool for analyzing and visualizing invariance zones in trained models. Finally, we discuss how depth, width, and architectural constraints influence null spaces and how these spaces connect to the geometry of the data manifold.",
    "published": "2026-12-05T13:06:27Z",
    "updated": "2026-12-05T13:06:27Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.08862"
  },
  {
    "id": "2612.08860",
    "title": "Vigil: Automating Symbolic Verification for Mobile GUI Agents",
    "authors": [
      "Luca Jiang-Tao Yu",
      "Daqian Ding",
      "Zhixiong Niu",
      "Yiming Qiu",
      "Chenshu Wu"
    ],
    "abstract": "Mobile GUI agents act directly on personal devices, yet their actions from probabilistic inference remain unbounded with no guarantee before execution. Existing mitigation techniques are limited: Symbolic verifiers are deterministic yet demand prohibitive manual effort, while neural verifiers are automatic but lack runtime guarantees. We propose Vigil, an automated symbolic verifier that ensures both automation and determinism. Offline, Vigil explores an app, lifts its recorded traces into an extended finite-state machine (EFSM), and admits neural semantic guardrails only after grounding each one back to recorded evidence and compiling them into executable clauses. Online, the symbolic EFSM model guides the agent plan, shields each proposed action and resulting state independently without any runtime neural inference, and returns each refusal as structured evidence for re-planning and unresolved gaps as new observations for continuous evolution. Across four controlled apps and 20 unmodified real-world apps, Vigil raises benign task success by over 12 percentage points, and non-benign task success by over 30 percentage points, at a latency overhead of 3.3 ms per symbolic action check.",
    "published": "2026-12-05T13:03:23Z",
    "updated": "2026-12-05T13:03:23Z",
    "categories": [
      "cs.SE",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.08860"
  },
  {
    "id": "2612.08858",
    "title": "EgoLayout: Towards a Structured Human-Understandable Scene Representation from Egocentric Views",
    "authors": [
      "Yue Wang",
      "Yu Zhao",
      "Meishan Zhang",
      "Guohong Fu",
      "Min Zhang"
    ],
    "abstract": "When a robot communicates its understanding of a scene to a person, both need a shared reference for where objects are and which way they face. Text descriptions and images can leave users to infer the overall arrangement, while detailed 3D reconstructions can require visual search to locate relevant objects. We present EgoLayout, a compact, object-centric representation that makes positions and headings explicit in a shared egocentric frame. It encodes object positions as integer coordinates on a $5\\times5\\times5$ grid and represents horizontal headings using eight directions spaced $45^\\circ$ apart. In a within-participant study with 16 participants, users reconstructed scene layouts from EgoLayout, text descriptions, multiview images, or 3D Gaussian splatting. With EgoLayout, participants achieved 96.93% spatial relation accuracy, compared with 65.24%--71.68% across the three alternatives. They also reported lower mental demand than with text or images and completed the task faster than with text. To examine whether vision-language models can generate EgoLayout, we introduce EgoLayout-Bench, which evaluates spatial attribute recovery for 7,240 specified objects across 1,584 scenes from two or three egocentric images per scene. Evaluations of ten models show that recovering positions and headings remains challenging. The study demonstrates the value of making object positions and headings explicit for human spatial understanding and highlights the need for more reliable layout generation in embodied human--robot interaction. Our project page is available at https://egolayout.github.io/.",
    "published": "2026-12-05T12:59:55Z",
    "updated": "2026-12-05T12:59:55Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.08858"
  },
  {
    "id": "2612.08857",
    "title": "First-to-Repeat Sampling (F2R): Adaptive Majority Voting at a Fraction of the Cost",
    "authors": [
      "Bar Alon",
      "Din Alon",
      "Lior Wolf"
    ],
    "abstract": "Majority voting, or self-consistency, samples N rollouts per question and returns the most frequent answer. The budget N is fixed in advance and paid in full on every question, including the many questions where the model returns the same answer again and again. We study first-to-repeat sampling (F2R): draw rollouts one at a time and stop the moment some answer appears twice, then return that answer. F2R needs no threshold, no confidence estimate and no training, and the question distribution sets the budget. Across 15 benchmarks spanning math competitions, knowledge, medicine, reasoning and vision, and 8 models from 4B to 120B parameters spanning four model families and three architectures, F2R stops after 2.64 rollouts and recovers 79.5% of majority voting's improvement over pass@1, at 4% of its cost. Majority voting given three rollouts, slightly more compute, captures only 48%, because F2R spends two rollouts on questions the model has already settled and three or more on questions it has not. We also analyse the rule exactly, which identifies when stopping this early is safe and when it is not, and extends to the family that stops at the m-th repeat: parity with 64-vote majority voting is reached at m=5, using 11% of its rollouts.",
    "published": "2026-12-05T12:59:22Z",
    "updated": "2026-12-05T12:59:22Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.08857"
  }
];
