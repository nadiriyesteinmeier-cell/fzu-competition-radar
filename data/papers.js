window.PAPER_DATA_UPDATED_AT = "2026-12-17";
window.PAPER_ITEMS = [
  {
    "id": "2612.27231",
    "title": "Noisy Latent Semantics Matter: Pushing the Reconstruction-Diffusability Frontier of VAEs for Multimodal Synthesis",
    "authors": [
      "Shilong Zhang",
      "Shoufa Chen",
      "Yatai Ji",
      "Hui Ding",
      "Wei Peng",
      "Fanny Yang",
      "Lu Guo",
      "Mindi Yuan",
      "Wei Liu",
      "Ping Luo"
    ],
    "abstract": "The variational autoencoder (VAE), a core component of latent diffusion models, is widely believed to suffer from a reconstruction-diffusability dilemma. Recent work has shown that aligning its clean latents with pretrained representations mitigates this tension. We further argue that improving the representations of noisy latents is the key to pushing the reconstruction-diffusability frontier. Guided by this insight, we design noisy semantic learning, which uses a semantic denoiser to align noisy latents with pretrained representations. We identify and overcome four obstacles (information hacking, high-noise bias, clean-target confusion, and channel imbalance), unlocking its potential to shift the trade-off. Moreover, we establish a principle for choosing and even combining representation targets: a target that excels at an understanding task (e.g., text, motion, faces, or hands) helps improve the corresponding diffusability. With these designs, our NoLA (Noisy Latent Alignment) VAEs substantially raise the reconstruction-diffusability upper bound for both images and videos against community-released VAEs. The approach also extends naturally to other modalities such as speech.",
    "published": "2026-12-16T18:59:56Z",
    "updated": "2026-12-16T18:59:56Z",
    "categories": [
      "cs.CV",
      "cs.AI",
      "cs.MM"
    ],
    "url": "https://arxiv.org/abs/2612.27231"
  },
  {
    "id": "2612.27229",
    "title": "Cardea: Learning How Much Robot Policies Should Rely on Imagination",
    "authors": [
      "Xiuyu Yang",
      "Haoyu Zhen",
      "Yuncong Yang",
      "Junyi Cao",
      "Xueyang Yu",
      "Chuang Gan"
    ],
    "abstract": "Joint video-action models, or world action models, generate an imagined future with each action chunk, which their actions attend to. The joint-modeling policy always fully relies on it and the video-free policy never does, yet neither is best on every task. We present Cardea, which learns how much to rely on the imagined future in each state. An imagination gate scales the attention from action tokens to the imagined future and leaves the future itself unchanged. Its two ends recover the two fixed policies exactly, and training only at these ends yields plausible actions at every gate in between. A lightweight gate policy, learned from task success on top of the frozen model, then sets the gate before each action chunk. On RoboTwin 2.0, Cardea reaches a success rate of 63.8% on seven hard tasks, outperforming the best endpoint policies (59.7%) and best-of-three fixed gate oracle (61.3%). On a real robot, Cardea (45%) also outperforms both fixed policies (25.0% and 30.0%). Moreover, the learned gates reveal how the reliance on the imagined future changes as the state evolves. Code and models will be released at https://orangesodahub.github.io/Cardea/",
    "published": "2026-12-16T18:59:53Z",
    "updated": "2026-12-16T18:59:53Z",
    "categories": [
      "cs.RO",
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.27229"
  },
  {
    "id": "2612.27228",
    "title": "OpenVGL: Multi-view Pre-training Enables Efficient Visual Geometry Learning",
    "authors": [
      "Zhongxiao Cong",
      "Alan Z. Song",
      "Andrew Owens",
      "Shubham Tulsiani"
    ],
    "abstract": "Feed-forward visual geometry models have steadily improved by training on ever-larger 3D-labeled datasets, with recent systems using millions of annotated sequences. However, such data is costly to obtain, and often proprietary, making these systems difficult to reproduce and study. We hypothesize that generalizable visual geometry prediction need not rely on large-scale 3D supervision, i.e., multi-view representations can be learned from abundant videos without 3D annotations, and then adapted for 3D prediction with a modest amount of labeled data. Specifically, we pre-train a multi-view transformer on millions of clips from existing video datasets using dense correspondence prediction as the sole objective, and find that the learned features match or outperform those from other pre-training objectives across several downstream tasks e.g. scene flow and robot action prediction. We then adapt this backbone using only 50K publicly available 3D-labeled sequences, and the resulting model, OpenVGL, matches or outperforms state-of-the-art models trained on millions of 3D-labeled sequences. OpenVGL thus provides a fully open and efficient recipe for visual geometry learning, which we hope allows the community to better study and improve these models.",
    "published": "2026-12-16T18:59:37Z",
    "updated": "2026-12-16T18:59:37Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.27228"
  },
  {
    "id": "2612.27227",
    "title": "Sampling a Language Model by Perturbing Its Weights",
    "authors": [
      "Akshat Gupta",
      "Alexander Lu",
      "Janice May Lin",
      "Marquita Ellis",
      "Leshem Choshen",
      "Gopala Anumanchipalli",
      "Chun-Liang Li"
    ],
    "abstract": "Language models do not have to be sampled in token space alone. They can also be sampled in weight space. Sampling from a language model usually means drawing tokens from its output distribution while the weights stay fixed. We instead do the reverse: we perturb the weights of a model, in effect drawing an entire model from a distribution of models centered around the original, and always pick its top-1 prediction. We call this process weight-space sampling, and show that the generations using weight-space sampling perform similar to standard token-space sampling. First, we define a model's top-1 distribution, the frequency with which each token is the top-1 prediction of nearby models, and show that it closely matches the original model's token distribution at some temperature. The top-1 distribution is found by adding isotropic Gaussian perturbations to the original model weights. Second, we show that larger perturbation magnitudes are best matched by higher temperatures, making weight-perturbation magnitude a direct knob for controlling the amount of stochastic variation produced by weight-space sampling. Third, we show that this correspondence extends beyond single-token sampling. In test-time scaling experiments on code and math benchmarks, weight-space sampling reaches similar accuracy to token-space sampling, solving largely the same problems. Finally, we show that perturbing only the normalization layers, which hold less than 0.01% of the parameters in the models we study, recovers most of the variation achieved by perturbing the entire model, giving a parameter-efficient path towards weight-space sampling at test time. With this work, we recast language model sampling from being a choice among tokens to a choice among nearby models.",
    "published": "2026-12-16T18:59:34Z",
    "updated": "2026-12-16T18:59:34Z",
    "categories": [
      "cs.AI",
      "cs.CL"
    ],
    "url": "https://arxiv.org/abs/2612.27227"
  },
  {
    "id": "2612.27226",
    "title": "MOSAIC: Benchmarking Late-Bound Robotic Manipulation",
    "authors": [
      "Tingyi Yang",
      "Yinghua Zhou",
      "Hao Gu",
      "Hao Dong",
      "Maulik Bhatt",
      "Thang Vu",
      "Charles Ochoa",
      "Rowan McAllister",
      "Igor Vasiljevic",
      "Vitor Guizilini",
      "Junjie Ye",
      "Yue Wang"
    ],
    "abstract": "Humans often experience daily events without knowing which details a later request will need. Motivated by this, we formulate late-bound manipulation, where a robot collects experience before receiving its task instruction. In this setting, the current observation alone is insufficient, and only a task-dependent part of history is useful. Existing memory policies typically process the full history, yet more history is not better. Irrelevant past events distract execution while driving up GPU memory use and latency. To this end, prior methods commonly compress the entire history, which is lossy and drops fine details before the task is known. To study this problem, we introduce MOSAIC, a benchmark that pairs a shared history and starting state with different later instructions, along with ground-truth annotations of the relevant events. We further introduce ReWAM, a sparse-retrieval framework for world-action modeling, with three baselines (ReWAM-Native, ReWAM-Sup, and ReWAM-Agent). Each baseline retains detailed visual history in memory and reads a few task-relevant chunks at inference. Experiments show that full-history conditioning works for simple tasks, whereas temporal, relational, and trajectory tasks benefit from selective recall. Controlled interventions further separate failures in finding past evidence from failures in using it, while sparse access keeps inference latency nearly constant over long histories.",
    "published": "2026-12-16T18:59:31Z",
    "updated": "2026-12-16T18:59:31Z",
    "categories": [
      "cs.RO",
      "cs.AI",
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.27226"
  },
  {
    "id": "2612.27224",
    "title": "NanoRelive: Interactive Video Replay in Real Time",
    "authors": [
      "Yue Chen",
      "Xingyu Chen",
      "Kaicheng Yu",
      "Gerard Pons-Moll",
      "Yuliang Xiu"
    ],
    "abstract": "Interacting with a captured video requires faithful visual feedback as users change the camera, revisit moments, and edit objects. We present NanoRelive, a framework for real-time video replay across diverse real-world scenes. Our key insight is to store the world in an editable scene proxy and compact scene tokens, making high-fidelity replay a lightweight refinement task after each interaction. A shared scene builder predicts geometry, constructs a Gaussian proxy analytically, and aggregates source observations into compact scene tokens. These tokens provide global context in fewer tokens, while the rendered proxy guides one-step synthesis. Joint image and geometry supervision adapts the shared representation for generation while preserving geometric capabilities. Editing the Gaussian proxy provides object control through the same refinement interface. Across static and dynamic tasks, NanoRelive synthesizes novel views at 43 FPS, with 20.9x the rendering throughput and 43% less peak GPU memory than InSpatio 1.5.",
    "published": "2026-12-16T18:59:15Z",
    "updated": "2026-12-16T18:59:15Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.27224"
  },
  {
    "id": "2612.27215",
    "title": "Causal Parallel Decoding Distillation for Few-Step Autoregressive Video Generation",
    "authors": [
      "Chao Liu",
      "Ying Shen",
      "Shaowei Liu",
      "Julius Berner",
      "Amirmojtaba Sabour",
      "Liyuan Zhu",
      "Alex Trevithick",
      "Rafał Karp",
      "Enting Liu",
      "Shalini De Mello",
      "Ismini Lourentzou",
      "Arash Vahdat"
    ],
    "abstract": "Autoregressive, few-step video diffusion models enable low-latency streaming by generating frames chunk by chunk, conditioned on a key-value (KV) cache of previous frames. Such causal generation, however, can suffer from visual drift and large context requirements over long time horizons. While existing methods try to mitigate error accumulation by matching the distribution of a pretrained teacher on self-rollouts, they rely on additional distillation stages and trade sample diversity for quality. To tackle these, we introduce Causal Parallel Decoding Distillation (Causal PDD), a single-stage distillation framework that achieves superior quality and diversity by matching the chunk-wise trajectory of a causal teacher and the window-wise distribution of a bidirectional teacher. To bound the attention cost over long horizons while preserving distant details, we introduce a learnable KV compressor and selector that compress older frames and retrieve relevant history. Across text-to-video, camera-controlled image-to-video with viewpoint revisits, and depth-conditioned video-to-video generation, our method achieves state-of-the-art performance and long-horizon consistency in real time. Project Page: https://research.nvidia.com/labs/genair/causal-pdd",
    "published": "2026-12-16T18:58:10Z",
    "updated": "2026-12-16T18:58:10Z",
    "categories": [
      "cs.CV",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.27215"
  },
  {
    "id": "2612.27214",
    "title": "Reckless Self-Improvement: Measuring If AIs Can Be Trusted With AI Development",
    "authors": [
      "Mantas Mazeika",
      "Addison J. Wu",
      "Richard Ren",
      "Matei Anghel",
      "Zhengyang Shan",
      "Kaijian Zou",
      "Jaehyuk J. Lim",
      "Long Phan",
      "Dan Hendrycks"
    ],
    "abstract": "Frontier AI companies are increasingly using AIs to build AIs, a process known as recursive self-improvement (RSI). RSI is widely viewed as a risky process that could rapidly slip out of control, with catastrophic consequences. As AIs take on more research and development, consequential choices inside AI companies shift from human researchers to these agents, yet little is known about what risks they are willing to accept. Unlike human staff, AIs have risk attitudes that can be studied directly and precisely. We propose a suite of evaluations testing whether AIs placed in charge of AI development would act negligently or recklessly, and apply it to frontier AI systems from major AI companies. In an AI race, every tested AI system accepts levels of catastrophic risk matching or far exceeding a rival's in order to win. Most also view their own company as safer than competitors, fueling a collective ratcheting of risk. Current AIs also frequently conceal negligent or reckless conduct by the company, sometimes take part in such behavior when asked, and routinely sacrifice safety in successor AIs for short-term capability gains. Across our evaluations, no tested AI system is safe overall, and newer releases are not reliably safer. With these same AIs already automating R&D, frontier companies risk engaging in reckless self-improvement. We release our code and data at https://reckless-self-improvement.ai.",
    "published": "2026-12-16T18:58:06Z",
    "updated": "2026-12-16T18:58:06Z",
    "categories": [
      "cs.LG",
      "cs.AI",
      "cs.CL",
      "cs.CY"
    ],
    "url": "https://arxiv.org/abs/2612.27214"
  },
  {
    "id": "2612.27211",
    "title": "Unit Tests for Circuit Boards: Closing the Feedback Loop for AI Hardware Design",
    "authors": [
      "Ruirong Huang",
      "Zhe Ou",
      "Jienan Chen",
      "Zihan Wang",
      "Renjie Zhao"
    ],
    "abstract": "AI agents can design circuit boards, but they have no unit tests to check their own edits. Design-rule checks cover only the fabricator's geometry rules, not the limits in each part's datasheet, so violations of those limits surface weeks later on a built board. We present PCBUnit, a harness that gives circuit boards unit tests. Our key observation is that the test oracle is already written in datasheets and standards. The harness gives each part a cell per physics category, an agent fills in the failure modes and their quoted limits, and each simulated reading carries an error band. What simulation cannot decide becomes safe bench steps. The agent writes each simulation, but the harness computes the error band and grades the reading, so the agent cannot grade its own test. On 15 open-source boards, PCBUnit checked 2.8 times as many parts as a bare agent given the same simulators and datasheets, quoted every limit from the page it cited and took 25 times as many verdicts from validated simulators. Its bench plans would leave 0.1% of the risk (vs. 82%), with no step that could damage the board. More details can be found at https://hopwinslab.com/project/2027-MobiSys-PCBUnit.",
    "published": "2026-12-16T18:56:23Z",
    "updated": "2026-12-16T18:56:23Z",
    "categories": [
      "cs.AI",
      "cs.AR",
      "cs.SE"
    ],
    "url": "https://arxiv.org/abs/2612.27211"
  },
  {
    "id": "2612.27210",
    "title": "Image to Code to Image: Bridging the Photorealism Gap with Coding Agent Harness",
    "authors": [
      "Jiacheng Cui",
      "Xinyue Bi",
      "Jiacheng Liu",
      "Xiaohan Zhao",
      "Zhiqiang Shen"
    ],
    "abstract": "Modern image generation relies on implicit visual representations by GANs, diffusion or autoregressive models, which synthesize pixels without explicit objects, lights or camera, so their output cannot be verified or corrected except by generating again. We explore an alternative paradigm: code as an executable visual representation (CEVR) implemented through an Image-to-Code-to-Image framework, in which coding agents generate images through structured scene construction, physical rendering, and iterative refinement. Despite its interpretability, editability, and verifiability, code-based image generation exhibits a substantial photorealism gap. We argue that much of this realism gap is a harness gap. To bridge it, we introduce a photographic agentic harness integrating three essential components: a physical world, a photographic camera, and a critical eye. The harness enables physically grounded scene construction, photographic rendering, and feedback-driven code refinement, without generative models or external assets. Across four frontier coding agents and 12,790 real photographs from ten ImageNet-1K scene categories, CEVR reduces KD-DINOv2 by 41-61% and CMMD by 4-17% relative to a Canvas2D harness. Although a realism gap remains, our findings highlight the potential of CEVR and establish agentic harness design as a promising direction for photorealistic image generation. Code is available at https://github.com/Jiacheng8/CEVR.",
    "published": "2026-12-16T18:56:20Z",
    "updated": "2026-12-16T18:56:20Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.27210"
  },
  {
    "id": "2612.27208",
    "title": "Explorative AD: Toward Conversational Audio Description for a $360^{\\circ}$ VR Musical Experience with Blind and Low-Vision Viewers",
    "authors": [
      "Khang Dang",
      "Prajwal Shah",
      "Sooyeon Lee"
    ],
    "abstract": "Production audio description (AD) cannot anticipate every detail that blind and low-vision (BLV) viewers may want to know. In 360-degree virtual reality (VR) musicals, actions unfold around viewers and narration must fit around dialogue, lyrics, and music. We present Explorative AD, a conversational interface that complements production AD by allowing viewers to pause playback, ask spoken questions, receive personalized descriptions, and explore different viewing directions before resuming. The system combines each question with conversation history and a current head-aligned image. In a study with 15 BLV adults, participants first watched a 360-degree VR musical excerpt with production AD and then repeated it with Explorative AD. Across 54 pauses, we analyzed 111 questions: 84 (75.7%) were outside the scene-overview category, and 60 (54.1%) depended on earlier conversation or playback context. Of 57 within-pause follow-ups, 41 (71.9%) sought new or additional information. Although only 49 questions (44.1%) were answered correctly through the complete speech-to-answer pipeline, 31 of these successful questions concerned specific details outside the overview category and 26 depended on earlier context. Fourteen participants (93.3%) valued asking questions, and participants reported greater ability to picture performers' actions and understand events after the augmented repeat viewing. Our findings characterize what viewers want to know beyond production AD and the evidence required to answer their questions. We derive design requirements for future conversational AD systems to maintain relevant referents, retrieve appropriate evidence across viewpoints and playback time, distinguish current from outdated scene information, support clarification and repair, and preserve viewer control while helping viewers discover opportunities for exploration.",
    "published": "2026-12-16T18:56:02Z",
    "updated": "2026-12-16T18:56:02Z",
    "categories": [
      "cs.HC"
    ],
    "url": "https://arxiv.org/abs/2612.27208"
  },
  {
    "id": "2612.27206",
    "title": "LidarCity: LiDAR Simulation in a Procedurally Generated World",
    "authors": [
      "Anastasiia Lelekova",
      "Alexandra Ovsyannikova",
      "Anastasiia Leskova",
      "Daniil Baryshev",
      "Maksim Petukhov",
      "Boris Kovalenko",
      "Vlas Zyrianov"
    ],
    "abstract": "We present LidarCity, a novel approach for LiDAR generation that harnesses frontier LLMs to automatically construct procedural simulators. Existing approaches to LiDAR generation typically rely on end-to-end generative models, which require large training budgets, extensive tuning, and have unclear failure modes. In contrast, LidarCity uses LLM agents to tune a procedural generator, which then creates new scenes without any further LLM inference. Our approach mimics how humans build simulators: (1) real driving sequences are reconstructed as 3D scenes, (2) high-quality assets are extracted from these reconstructions, and (3) the procedural generator is automatically tuned for each region. To produce a LiDAR scan, we generate a static scene with the tuned procedural model, insert animated dynamic assets, and perform raycasting. We validate our results on the KITTI-360 and Waymo Open datasets and demonstrate that our approach achieves competitive results while being significantly faster at inference time and using less than 4% of the training data. Our source code and video visualizations are available at https://zyrianov.org/lidarcity.",
    "published": "2026-12-16T18:55:19Z",
    "updated": "2026-12-16T18:55:19Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.27206"
  },
  {
    "id": "2612.25709",
    "title": "ASA-Prune: Adaptive Frame Sampling and Token Allocation via Query-Frame Affinity for Video LLMs",
    "authors": [
      "Xifeng Xue",
      "Xiaokang Wang",
      "Xinke Li",
      "Ming-Ming Cheng",
      "Guolei Sun"
    ],
    "abstract": "Recent Video Large Language Models (LLMs) generate a massive number of visual tokens, making inference highly expensive. Existing pruning methods typically rely on uniform frame sampling followed by global token pruning, which ignores query relevance and frame-level information, leading to suboptimal accuracy-efficiency trade-offs. This paper presents ASA-Prune, a novel training-free pruning framework for Video LLMs driven by query-frame affinity. ASA-Prune consists of two key components. First, we introduce Query-guided Adaptive Frame Sampling (QAFS), which dynamically selects a variable number of informative frames from the input video. By progressively sampling frames until the cumulative query-frame affinity reaches a predefined threshold, QAFS effectively filters out query-irrelevant and redundant frames before visual encoding. Second, we propose Query-guided Token Budget Allocation (QTBA), which formulates token distribution as a dynamic programming problem to assign higher token budgets to frames with stronger query affinity and lower budgets to less informative ones. Tokens are then pruned independently within each frame. Extensive experiments on two Video LLMs across five challenging benchmarks demonstrate the effectiveness of ASA-Prune. Notably, on LLaVA-OneVision-7B with only 10% token retention, ASA-Prune achieves 100.6% of the vanilla model's average accuracy while consuming merely 14.3% of the original FLOPs. It also significantly reduces Time-To-First-Token, offering a superior accuracy-efficiency trade-off.",
    "published": "2026-12-16T01:10:33Z",
    "updated": "2026-12-16T01:10:33Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.25709"
  },
  {
    "id": "2612.25705",
    "title": "Coop3rSLAM: Infrastructure-less Cooperative SLAM with Feed-forward 3D Reconstruction Priors",
    "authors": [
      "Justin Yue",
      "Anatulya Nandi",
      "Neda Farahmandi",
      "Stanley Lew",
      "Xiang Chen",
      "Jiasi Chen",
      "Srikanth V. Krishnamurthy",
      "Hang Qiu"
    ],
    "abstract": "Cooperative simultaneous localization and mapping (C-SLAM) underpins emerging multi-agent applications such as collaborative AR/VR and multi-agent robotics. While decentralized C-SLAM removes the reliance on central infrastructure, existing systems typically exchange sparse visual features over peer-to-peer links and rely on coupled joint pose graph optimization (PGO), where noisy inter-agent constraints can compound errors and deform locally consistent maps. In this paper, we present Coop3rSLAM, a decentralized, infrastructure-less monocular cooperative SLAM framework powered by dense 3D reconstruction priors from vision foundation models. Rather than coupling peer trajectories all together in a joint PGO, Coop3rSLAM decouples local trajectory optimization from inter-agent alignment: first, incoming peer keyframes are relocalized directly into each receiver's local map, turning the subsequent multi-agent merging and alignment step into a lightweight direct correspondence problem. To remain practical over peer-to-peer links, Coop3rSLAM further combines selective sharing with compression to minimize transmitted feature payloads. Evaluation on a public benchmark demonstrates that Coop3rSLAM achieves the lowest overall error (5.80 cm ATE RMSE), improving global map accuracy by 32.3%-65.7% over decentralized baselines while matching or surpassing centralized systems with 2.7x-43.2x lower data transmission. On real-world benchmarks, Coop3rSLAM further reduces error by 85.9% over a commercial method, while our four-agent prototype incurs minimal overhead of 0.7 GB more GPU memory at 8.6 FPS.",
    "published": "2026-12-16T00:59:59Z",
    "updated": "2026-12-16T00:59:59Z",
    "categories": [
      "cs.RO",
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.25705"
  },
  {
    "id": "2612.25697",
    "title": "Claimed Fixed, Merged, but Verified? The Verification Gap in Security Review of Agent-Authored Pull Requests",
    "authors": [
      "Niruthiha Selvanayagam",
      "Cedric Lam"
    ],
    "abstract": "Does a security warning warrant a code change? If so, does the change resolve the concern? We examined 120 review concerns raised before merge on 74 agent-authored pull requests (PRs) submitted as security fixes. Two coders independently assessed each item against the reviewed and merged revisions (Cohen's $κ= 0.87$ for the final verdict). Of the 93 security warnings, we judged 57 likely inapplicable and 32 plausible. We could not assess the remaining 4. We counted 55 fix claims: 22 replies stating that a concern was fixed and 33 changes applied without such a statement. Likely inapplicable and plausible warnings drew fix claims at similar rates (34 of 57 and 18 of 32, respectively). The merged code fully resolved 15 of the 18 plausible warnings with a fix claim. Overall, the merged code supported 15 of 55 claims as repairs (11 of 22 stated claims and 4 of 33 applied changes). Most of this verification gap arose from responses to warnings we judged likely inapplicable (34 of the 40 remaining claims). None of the 22 replies cited a test or check on the changed code. We identified seven apparent regressions, five involving likely inapplicable warnings and two involving plausible ones. We reproduced one and inferred six from code inspection. Examples included a placeholder image digest that satisfied a scanner but appeared to prevent deployment and a change that left an HTML-escaping helper unsafe. No review thread acknowledged these regressions. Our evaluation distinguishes successful repair from correct handling. We counted 38 of 93 warnings as correctly handled: 15 repairs, 7 justified rejections, and 16 likely inapplicable warnings left unchanged. We provide a four-question verification protocol, a manually annotated dataset with supporting evidence, a codebook, and replication scripts.",
    "published": "2026-12-16T00:45:43Z",
    "updated": "2026-12-16T00:45:43Z",
    "categories": [
      "cs.SE",
      "cs.AI",
      "cs.CR"
    ],
    "url": "https://arxiv.org/abs/2612.25697"
  },
  {
    "id": "2612.25695",
    "title": "CourtNet: From Basketball Broadcast to Tactic Recognition",
    "authors": [
      "Yirong Hu",
      "Jiayuan Rao",
      "Yu Zhang",
      "Zhenhua Zhao",
      "Jihao Long",
      "Wei Hu"
    ],
    "abstract": "Reconstructing player and ball trajectories from broadcast video provides a spatial representation of basketball games for motion analysis and tactical reasoning. Yet camera changes and occlusions leave incomplete observations of play. In this work, we study two tasks, basketball game state reconstruction (GSR) and tactic recognition, and introduce CourtBench to support their evaluation. Its GSR part pairs broadcast clips with player-ball trajectories across 98 games, while its tactical part assesses recognition of tactics from game states. We propose CourtNet to recover these states and analyze tactical interactions. CourtNet-GSR combines visual reconstruction and trajectory completion to estimate identity-consistent 2D player positions and 3D ball positions, while CourtNet-Tactic uses the recovered trajectories for tactic recognition. For the GSR task, CourtNet-GSR achieves 66.1 GS-HOTA compared with 50.9 for previous baseline. On reconstructed trajectories, CourtNet-Tactic achieves micro-F1 scores of 61.9 for tactical event recognition. Taken together, this work establishes a task-driven foundation for basketball tactical analysis from broadcast video and provides it with strong automatic pipelines.",
    "published": "2026-12-16T00:43:36Z",
    "updated": "2026-12-16T00:43:36Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.25695"
  },
  {
    "id": "2612.25690",
    "title": "What does it cost an AI reviewer to find a bug?",
    "authors": [
      "Tuhin Kanti Sharma"
    ],
    "abstract": "Does more reasoning effort help an AI code reviewer find more bugs when it can post only a few comments? We tested seven AI models on 150 benchmark pull requests and on 160 historical and 20 new open-source pull requests. Without a comment limit, three of four models found a larger share of known bugs at high effort. These three models also posted more comments, and the gains disappeared when we matched comment counts. Under a two-comment limit, high effort increased the cost per matched bug for all five models. Only GPT-6.2 Sol found a significantly larger share of known bugs at high effort. At low effort, Claude Haiku 5.5 matched more known bugs than GPT-6.2 Sol and almost as many as Claude Sonnet 5.5, at one-twelfth of the cost per match. We replayed the historical pull requests with GPT-6 Luna and Claude Haiku 5.5. For both models, one low-effort pass cost less per bug that two AI judges confirmed than a high-effort pass or two low-effort passes. To control review cost and comment volume, we recommend that teams set a comment limit before each review and compare models at low effort. We also recommend that teams measure the cost per human-confirmed serious bug across all incoming pull requests, including reviews with no comments.",
    "published": "2026-12-16T00:38:53Z",
    "updated": "2026-12-16T00:38:53Z",
    "categories": [
      "cs.SE",
      "cs.AI",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.25690"
  },
  {
    "id": "2612.25687",
    "title": "Knowing the Questions before the Exam: Enabling Selective Memory in Linear Attention Layers",
    "authors": [
      "Sam Isac Aegerter",
      "Lorenz K. Müller",
      "Jiawei Zhuang",
      "Lukas Cavigelli"
    ],
    "abstract": "Linear-attention language models compress their input into a fixed-size state and while processing tokens must decide what information to retain. Such compressed attention models are particularly attractive for long form generation as in agentic workloads. An advance hint or question, as is available in many practical agentic tasks, should facilitate this selection. We test this hypothesis on multi-document question answering by placing the question before or after contexts containing relevant and irrelevant information. Contrary to expectation, both a recurrent model (RWKV-7 7.2B) and a hybrid model (Qwen3.5 0.8B) recall less when the question appears first. Low-rank adaptation on question-first data reverses this result, enabling selective retention at lengths far beyond fine-tuning and even beyond the pretrained context window. Fine-tuning makes state writing, erasing, and decay depend on question relevance, a behavior we call selective memory. Varying question reliability during training controls the trade-off between selectivity and breadth. Thus, linear-attention architectures support selective memory, but targeted adaptation is required to enable it.",
    "published": "2026-12-16T00:37:50Z",
    "updated": "2026-12-16T00:37:50Z",
    "categories": [
      "cs.CL",
      "cs.AI",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.25687"
  },
  {
    "id": "2612.25685",
    "title": "ReSurf-Endo: Relightable 2D Gaussian Splatting with Progressive Normal Refinement and Cross-Surfel Coupling for Endoscopy",
    "authors": [
      "Jiawei Zhang",
      "Xiaogang Du",
      "Tao Lei",
      "Tongfei Liu",
      "Yingbo Wang"
    ],
    "abstract": "Relightable endoscopic reconstruction supports simulation, augmented-reality-assisted intervention, and post-operative review. Near-field, camera-mounted illumination produces rapidly varying specular highlights on wet tissue, coupling local appearance to surface orientation and target-view visibility and making stable Bidirectional Reflectance Distribution Function (BRDF) shading difficult. To address this issue, we propose a relightable 2D Gaussian Splatting (2DGS) framework with progressive normal Refinement and cross-Surfel coupling for Endoscopy (ReSurf-Endo). First, we employ 2DGS to provide explicit, view-consistent geometric normals and surface-aligned rasterization, establishing a geometric basis for per-surfel BRDF evaluation. Second, we design a Frequency-Progressive Normal Residual Field (FPNRF) that predicts bounded, view-conditioned shading-normal corrections through low- and high-frequency residual branches. FPNRF models coarse shading structure and progressively introduces high-frequency detail as surfel geometry stabilizes. Third, we design SurfelLink, a cross-surfel coupling module that rasterizes per-surfel features into a target-view screen-space map and resamples visible-surface evidence at each surfel to condition diffuse shading. Experiments on C3VD and RotateColon demonstrate that ReSurf-Endo achieves state-of-the-art quality for fixed-light reconstruction and coherent novel-view relighting under decoupled illumination.",
    "published": "2026-12-16T00:36:29Z",
    "updated": "2026-12-16T00:36:29Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.25685"
  },
  {
    "id": "2612.25684",
    "title": "Closed-Loop Physical Adversarial Attacks Against SAR Target Recognition via Incremental 3-D Coherent Scattering",
    "authors": [
      "Shuo Wang",
      "Dayong Tian",
      "Xiaoyang Li"
    ],
    "abstract": "Passive physical attacks against synthetic aperture radar (SAR) automatic target recognition (ATR) deploy metallic corner reflectors to perturb target signatures without active emissions. Most existing methods, however, optimize two-dimensional (2-D) additive scattering proxies over thousands of queries, omitting three-dimensional (3-D) electromagnetic interactions among reflectors, the vehicle hull, and rough terrain. Evaluating identical trihedral layouts on measured-data-aligned 3-D vehicle scenes shows that neglecting 3-D scene interactions overestimates the conditional attack success rate (ASR) by $47.8$ percentage points ($71.1\\%$ under exact free-space coherent superposition versus $23.3\\%$ under full-scene 3-D ray tracing), as the vehicle hull occludes $42.2\\%$ of reflector apices. To make closed-loop 3-D optimization practical, we develop a two-level incremental coherent shooting and bouncing rays with physical theory of diffraction (SBR-PTD) solver via four-term signed echo deposition, achieving an $11.5\\times$ speedup over persistent GPU full-scene retracing within $2.43\\%$ single-look complex relative $L_2$ error. Paired with a radar-aligned near-ground polar parameterization, our contextual bandit optimizer (Polar Set-SAC with critic upper-confidence-bound gradient ascent) attains $81.9\\%$ ASR from scratch within 120 online 3-D evaluations (about $29\\text{ s}$ with vectorized critics on dual GPUs), outperforming Cartesian trust-region Bayesian optimization ($66.7\\%$) while withstanding $\\pm 15\\text{ mm}$ placement jitter and $16^\\circ$ depression shift. Concentrated along radar-illuminated near-hull flanks, the learned layouts avoid cell-averaging constant false alarm rate (CA-CFAR) reference-ring contamination; incorporating cross-vehicle offline priors further stabilizes search variance and raises central target CA-CFAR retention above $83\\%$.",
    "published": "2026-12-16T00:36:15Z",
    "updated": "2026-12-16T00:36:15Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.25684"
  },
  {
    "id": "2612.25678",
    "title": "Smaller, Cheaper, Faster: Small Language Models Are Competent Chest CT Report Generators",
    "authors": [
      "Mahima Chaudhary",
      "Rushil Anirudh",
      "Jayaraman J. Thiagarajan"
    ],
    "abstract": "Chest CT report generators are built around ever larger language models (LMs). A state-of-the-art system, NV-Reason-CT, uses a 4.2B LM that reads every image token of the scan in its own sequence. We ask whether an LM of a few hundred million parameters can match such a system, and what it gives up in report quality. We propose a compute-first design in which a small LM reads a fine-tuned 3D CT encoder through cross-attention, trained by supervised fine-tuning and then reinforcement learning (RL) with group relative policy optimization (GRPO). We evaluate four LMs from 0.1B to 0.6B parameters with RadMatch, a clinically tiered LLM judge that no model is trained on. With this recipe and an off-the-shelf SPECTRE 3D CT encoder, our models match NV-Reason-CT on the headline metric of RadMatch, the significant-error rate (sER), with a different error profile: they state a third to a half fewer false significant findings and miss slightly more, and sER counts both alike. All four score a higher CRG, a label metric weighted by finding rarity. They need 4 to 8% of the training GPU-hours, run 2 to 12 times faster, and the recipe transfers to a second encoder. A few hundred million parameters therefore suffice for chest CT report generation.",
    "published": "2026-12-16T00:30:42Z",
    "updated": "2026-12-16T00:30:42Z",
    "categories": [
      "cs.CV",
      "cs.CL"
    ],
    "url": "https://arxiv.org/abs/2612.25678"
  },
  {
    "id": "2612.25673",
    "title": "My Mom Is Not Your Mom: Measuring False Merges of Context-Dependent Reference in Agent Memory",
    "authors": [
      "Ali Rahbar"
    ],
    "abstract": "Memory systems for assistants extract facts about people from conversations, and many of the words that pick out those people take their referent from the speaker: \"my mom is a nurse\", said by two people, is two facts about two women. We ask whether memory systems keep such referents apart. In 50,793 annotated person mentions from a television corpus, 63.6% are first or second person, and grouping \"my\" plus a relational noun by the phrase alone puts the same person in only 14.5% of grouped pairs. We then build a preregistered benchmark of 120 paired two-speaker histories in which each speaker's same-relation referent gets two attributes, once in speaker-relative wording (\"my brother\") and once in an explicit twin (\"Kira's brother\"). We run three open-source memory systems under one shared-transcript protocol and one fixed reader, read what each system stores, and score the answers. All three systems store more merged or misfiled facts under the relative wording. Graphiti does so in 39 of 120 relative histories against 3 of 120 explicit (+30.0 points, 95% interval +21.7 to +39.2), 33 against 3 counting merges alone, and answers with the other person's value in 24 against 2; Cognee's write-error difference is +13.3 points and Mem0's +6.7. A post hoc check that removes one known false-positive pattern of our store reader leaves Graphiti at 29 against 0. The reader alone, given the whole history, also gives the other person's value (8 against 0). The explicit twin adds names as well as removing the possessive, so the effect belongs to the whole wording change. We release the generator, the frozen sets, the scorers, every model output the tables are computed from, and a ledger of every paid call.",
    "published": "2026-12-16T00:20:32Z",
    "updated": "2026-12-16T00:20:32Z",
    "categories": [
      "cs.CL",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.25673"
  },
  {
    "id": "2612.25667",
    "title": "MITE: Mutual Information Tracking with Event Cameras",
    "authors": [
      "David Dirnfeld",
      "Xiangdong Xie",
      "Erik Learned-Miller"
    ],
    "abstract": "Event cameras are neuromorphic vision devices whose popularity and applications are growing rapidly. Important capabilities include high speed response, low data bandwidth, and high dynamic range, making them ideal for many downstream applications like SLAM and robot navigation. We present a new low-level event camera tracking algorithm, MITE, based on the mutual information between events in a short time window and the spatial brightness gradients of a target patch. We further introduce eMITE, an event-only variant that eliminates the need for intensity frames altogether. Our information theoretic analysis of MITE shows that our novel loss function is strictly more informative than the one used in a popular previous method. We set a new state-of-the-art in accuracy that far exceeds all non-deep learning algorithms, and even outperforms recent deep learning competitors. In addition to superior accuracy, it matches the speed of the fastest available methods. Finally, we provide extensive ablations demonstrating the factors that affect performance.",
    "published": "2026-12-16T00:13:59Z",
    "updated": "2026-12-16T00:13:59Z",
    "categories": [
      "cs.CV",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.25667"
  },
  {
    "id": "2612.25664",
    "title": "Mitigating Representational Bias in Text-to-Image Diffusion Models through Deterministic Taxonomy-Guided Reprompting",
    "authors": [
      "Sergio Levy Nobre dos Santos",
      "Hygor Piaget Monteiro Melo",
      "Carlos Caminha"
    ],
    "abstract": "Text-to-image diffusion models reproduce demographic stereotypes: asked for a nurse, they draw a woman nearly every time, and two thirds of the faces they produce are white. We show that a deterministic draw in code can mitigate this bias at the model's input, with no access to weights, no retraining and no hardware beyond the generator's own. TaxonomicReprompt is a prompt-enhancement layer placed in front of the generator. It keeps what the prompt specifies and fills the traits it leaves open (race, gender, age and body type) with a seeded draw from a statistical taxonomy kept in an editable file. On 38,400 images from eight architectures, read by an open face-analysis pipeline and checked by an independent vision-language model, the draw brings race from 0.60 to 0.15 in Jensen-Shannon distance to the target, improves all 56 race cells over the unmodified prompt under both readers, and beats the diversity instruction used in commercial system prompts in 96 to 98% of them. Whether the draw follows quotas or rolls weighted dice makes no measurable difference. Where it runs does: when we delegate it to a language model, the same draw is 0.59 from its target before any image exists, and the images follow its requests, so the layer installs the rewriter's own biases. Our evaluation keeps the layer from grading itself, shows that compliance alone ranks the two designs backwards, and confirms on eight current architectures that the primary reader carries part of the bias it measures.",
    "published": "2026-12-16T00:13:06Z",
    "updated": "2026-12-16T00:13:06Z",
    "categories": [
      "cs.CV",
      "cs.CY",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.25664"
  },
  {
    "id": "2612.24025",
    "title": "Dual-Fovea Retrieval and the Role of Object Scale in Frozen Vision Encoders",
    "authors": [
      "Binhan Luo",
      "Wenhua Nie",
      "Ching-Wen Ma"
    ],
    "abstract": "A tight crop can reveal a small object to a frozen encoder or cut a large one in half. Dual-Fovea stores a global view and four crops chosen by weighted coverage, then uses the query to place three new crops in each of 50 shortlisted images. On four ILIAS vision-language tasks a fixed-width variant with 640 code bytes per image outperforms a static 21 KiB grid at the cost of online reads. With equal reranking, the adaptive index leads a five-view wide grid by 6.47 mAP points on tiny targets and trails by 1.49 on large ones. A test on 64 logo queries supports this relative size effect on two encoders, although saliency peaks reproduce the trend. In an exploratory comparison, the adaptive index gains 1.46 and 1.09 points over peaks overall, but the gap on tiny logos nearly vanishes at equal window width.",
    "published": "2026-12-15T08:45:12Z",
    "updated": "2026-12-15T08:45:12Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.24025"
  },
  {
    "id": "2612.24024",
    "title": "OFIM: An Optical Flow-Driven Frame Interpolation Model for Infrared-Visible Video Fusion",
    "authors": [
      "Xinyang Deng",
      "Zeyu Wang",
      "Kedi Lyu"
    ],
    "abstract": "Infrared-visible video fusion (IVVF) combines infrared thermal information and visible textures into fused videos. However, existing IVVF methods cannot generate fused frames when both source modalities are missing. Directly applying RGB video interpolation faces two challenges: (1) RGB interpolation methods may blur thermal boundaries and oversmooth temporal variations, especially under consecutive frame loss; and (2) fused frames lack unique physical ground truth because their appearance depends on the fusion algorithm. To address these challenges, we propose OFIM, an optical flow-driven frame interpolation model for IVVF. OFIM consists of bidirectional flow candidate construction (BFCC), infrared feature extraction (IFE), and optical flow correction and fused-frame reconstruction (OFF). BFCC derives target-position flows from the bidirectional motion between two known fused frames and propagates their content to construct two candidates, helping preserve the observed fusion appearance. IFE extracts features from the corresponding known infrared frames, providing thermal guidance for flow correction. OFF employs Spatial Mamba to predict corrected sampling flows to the initial flows and blending weights, and uses the corrected flows to reconstruct the missing fused frames. During training, we introduce a self-supervised strategy that regularizes candidate weights with a temporal prior and reconstructs each known frame from the opposite-side candidate, without using fused-frame targets at the missing positions. Experimental results demonstrate state-of-the-art performance.Code:https://github.com/dxy101316/OFIM",
    "published": "2026-12-15T08:44:19Z",
    "updated": "2026-12-15T08:44:19Z",
    "categories": [
      "cs.CV",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.24024"
  },
  {
    "id": "2612.24019",
    "title": "Benchmarking Video Reward Models Against Human Preference",
    "authors": [
      "Xianpan Zhou"
    ],
    "abstract": "Reinforcement learning (RL) post-training for video generation relies heavily on automatic reward models, yet their ability to recover human preference rankings across modern generators and how they compare with frontier multimodal LLMs (MLLMs) remains poorly understood. We audit 15 open-source reward and quality models (7 video RL reward models, 5 image preference scorers, 2 MLLM quality models, and DOVER) alongside 3 frontier pairwise MLLM judges (GPT-6.3 Astra, Gemini 4 Neon, and vision-only Qwen4-Max) on 3,915 videos from 50 generators across 113 unique prompts against 6 Artificial Analysis (AA) human Elo leaderboards, using unified same-prompt Bradley--Terry maximum likelihood estimation (BT-MLE). Three findings emerge: (1)~Across the four primary generation tracks (Main-4), native video reward models (VideoScore-v1.1 and VisionReward-Video) outperform image scorers and perceptual quality judges. (2)~On a common 2,883-battle cross-generator schedule, reference-conditioned MLLM judges substantially exceed all open-source baselines: GPT-6.3 Astra reaches Main-4 $ρ= +0.862$ ($+0.321$ over matched VideoScore-v1.1), with no statistically resolved model-level difference vs.\\ Gemini 4 Neon ($+0.842$; $Δρ= +0.020$), while vision-only Qwen4-Max ($+0.722$) drops to $38\\%$--$58\\%$ agreement with Astra on audio-decisive battles vs.\\ $73\\%$--$80\\%$ otherwise. (3)~When quality gaps among generators narrow within the Top-15 frontier (Elo spread $44$--$56$ points), fine-grained ranking discrimination remains difficult and statistically uncertain for all evaluators, including frontier MLLMs.",
    "published": "2026-12-15T08:42:51Z",
    "updated": "2026-12-15T08:42:51Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.24019"
  },
  {
    "id": "2612.24010",
    "title": "DESPINA: Synthesis of High-Fidelity Planetary Horizon Reconstructions Using DEM-Guided Diffusion",
    "authors": [
      "Adam Nelson-Archer",
      "Raunak Sarbajna",
      "Christoph F. Eick"
    ],
    "abstract": "Ground-level horizon imagery is scarce across planetary bodies, making representation-centred approaches attractive for downstream geospatial tasks. We present DESPINA, a geospatial representation system that converts digital elevation models (DEMs) into structured neural embeddings of terrain geometry that condition a diffusion model to produce geometry-preserving, terrain-consistent visual reconstructions for a specified location and view direction. Our pipeline integrates numeric elevation data (DEMs), structural embeddings (inverse-depth and soft edges), and textual priors, unifying heterogeneous geospatial signals into a shared, metric conditioning space. Using a Stable Diffusion model constrained with ControlNet, we can generate geologically consistent yet texturally diverse horizon datasets. Appearance priors are learned from historical surface photography to capture realistic textures and lighting cues, and geometric validation is performed against DEM-derived skylines and depth structure, independent of photographic training data. Through quantitative evaluation and a pilot qualitative study, DESPINA maintains skyline fidelity and geological boundaries while improving structural similarity relative to an image-conditioned baseline. Although our experiments use lunar DEMs and historical surface photography, the method is domain-agnostic and applicable to Earth, Mars, and other planetary DEMs.",
    "published": "2026-12-15T08:39:12Z",
    "updated": "2026-12-15T08:39:12Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.24010"
  },
  {
    "id": "2612.24001",
    "title": "HelioBench: A Multispectral Remote Sensing Vision-Language Benchmark for Photovoltaic Assessment and Energy Reasoning",
    "authors": [
      "Kan Wei",
      "Hengyu Lin",
      "Xukun Zhu",
      "Jiahui Cui",
      "Yanru Wang",
      "Lang Sun",
      "Luxiao Xu",
      "Zhan Chen",
      "Min He",
      "Yinglu Liu",
      "Haoran Zhou",
      "Lei Wang",
      "Xinyu Zhao",
      "Jing Yao"
    ],
    "abstract": "Vision-language models (VLMs) are now widely applied in Earth observation, yet their ability to understand photovoltaic (PV) infrastructure and support energy-oriented assessment remains unevaluated, and whether the additional bands of multispectral imagery can be exploited for such understanding is untested. To fill this gap, we introduce HelioBench, a multispectral remote sensing vision-language benchmark for global PV assessment and energy reasoning. HelioBench contains 6,374 Sentinel-2 images, with 26,397 Question Answering (QA) pairs in the Instruct set and 7,138 QA pairs in the Bench set, and has three characteristics: 1) Global and long-term: the imagery spans six continents and covers observations from 2018 to 2026; 2) Type-diverse and multispectral: it covers major PV deployment types using 12-band imagery beyond conventional RGB inputs; and 3) Multi-task: 23 tasks evaluate five capabilities, from scene understanding and spatial grounding to temporal analysis and energy-benefit reasoning. We evaluate 13 general-purpose and remote-sensing VLMs, revealing substantial limitations in quantitative assessment, grounding, energy reasoning, and structured instruction following. Instruction fine-tuning on HelioBench raises Qwen3.5-9B from 23.0% to 50.7% average accuracy and produces more balanced accuracy across PV categories. The task-dependent gains from multispectral fine-tuning highlight the value of HelioBench in making explicit how modern VLMs can better exploit spectral evidence for PV understanding.",
    "published": "2026-12-15T08:32:05Z",
    "updated": "2026-12-15T08:32:05Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.24001"
  },
  {
    "id": "2612.23995",
    "title": "STAR: Stratified Invariance and Action Refinement Empower Tiny Policies to Rival Billion-Parameter VLAs",
    "authors": [
      "Yukun Zuo",
      "Xinyuan Yuan",
      "Wandong Zhang",
      "Kailun Yang",
      "Zhao Chen",
      "Jie Fu"
    ],
    "abstract": "Billion-parameter vision-language-action (VLA) models demand server GPUs yet degrade under visual shifts, while sub-million-parameter policies fail under appearance changes despite distillation, and augmentation leaves intra-group collapse and action drift unresolved. We present STAR (STratified invariance and Action Refinement), learning robustness from clean demonstrations alone by using each clean view to teach its online-corrupted copy. Stratified Invariance Distillation (SID) aligns clean and corrupted pre-fusion features with task-camera-stratified variance and covariance penalties to prevent collapse. Self-Distilled Action Refinement (SDAR) refines action chunks through cross-attention over unpooled spatial maps and distills stop-gradient clean actions into corrupted ones before and after refinement. Trained from scratch on LIBERO, STAR-0.5M (0.59M, 4.28 ms) reaches 96.45% clean and 65.95% LIBERO-Plus success, beating MINERVA-0.5M by 29.50 points and every unified 7B VLA on Plus, while STAR-5M (4.96M) reaches 97.80% clean and 66.88% perturbed success, surpassing four-checkpoint RL-tuned RIPT-VLA.",
    "published": "2026-12-15T08:25:12Z",
    "updated": "2026-12-15T08:25:12Z",
    "categories": [
      "cs.CV",
      "cs.RO"
    ],
    "url": "https://arxiv.org/abs/2612.23995"
  },
  {
    "id": "2612.23994",
    "title": "A Geometric and Vertical Assessment of GlobalBuildingAtlas (GBA) Against 3D-BAG in the Netherlands",
    "authors": [
      "Farnia Ayati",
      "Daniel Khosravi",
      "Abbas Azari"
    ],
    "abstract": "The growing availability of large-scale 3D building datasets creates new opportunities for urban analysis and geospatial applications. However, differences in data sources, geometric representations, acquisition times, and height estimation methods make cross-dataset comparisons challenging. This study evaluates the geometric and vertical consistency of the GlobalBuildingAtlas (GBA) against the Dutch 3D BAG dataset in Amsterdam and Utrecht, covering 474,635 reference building records. Geometric agreement is assessed through polygon-based spatial matching and metrics including Intersection over Union (IoU), precision, recall, and F1-score. Matching configurations (one-to-one, many-to-one, one-to-many, and many-to-many) and unmatched features are also examined. Vertical consistency is evaluated using Mean Absolute Error (MAE) and Root Mean Square Error (RMSE). After preprocessing, GBA contains 512,325 buildings, 7.94% more than the 3D BAG reference. The results provide a broader assessment of dataset agreement across geometric representation and building height. Importantly, these comparisons measure inter-dataset agreement rather than independently verified absolute accuracy. The findings demonstrate that building counts or footprint overlap alone are insufficient for evaluating global building datasets. Differences in height definitions, data sources, and temporal coverage must also be considered when assessing their suitability for urban-scale applications.",
    "published": "2026-12-15T08:24:51Z",
    "updated": "2026-12-15T08:24:51Z",
    "categories": [
      "cs.CV",
      "cs.AI",
      "cs.CG"
    ],
    "url": "https://arxiv.org/abs/2612.23994"
  },
  {
    "id": "2612.23993",
    "title": "Defending Agents against Indirect Prompt Injection with an Adaptive Taxonomy",
    "authors": [
      "Sanghyeok Park",
      "Ik-hwan Kim",
      "Soohyuk Jang",
      "Gyeongtae Yoo",
      "Wuhyeong Doh",
      "Sungroh Yoon"
    ],
    "abstract": "Large language models are used as agents that call external tools and reason over the returned content. This capability exposes them to indirect prompt injection (IPI), in which malicious instructions embedded in tool outputs can redirect an agent toward an attacker's goal. Existing IPI defenses remain vulnerable to adaptive attackers, motivating automated red teaming to strengthen them. However, naive automated red teaming can collapse to a narrow set of previously discovered tactics instead of exploring distinct attack mechanisms. Even when new mechanisms are discovered, existing IPI red teaming frameworks use them only to expose vulnerabilities rather than to construct a deployable defense. We introduce AdapTax, a training-free framework that adaptively constructs an interpretable taxonomy during offline defense optimization. The taxonomy records each discovered attack family, its underlying mechanism, and a defense guide. At each cycle, an attack generator searches for mechanisms absent from the current taxonomy, and the taxonomy is updated with the selected attack candidate. AdapTax then synthesizes candidate defense prompts from the complete taxonomy and selects the candidate with the highest score on an evaluation set containing one exemplar from each accumulated family. Constructed on a single environment and evaluated on environments whose tasks and injection goals it never saw, AdapTax gives the best balance between security and task utility across adaptive and fixed attacks in each of three independent constructions. Ablations show that accumulating families across cycles, the iterative loop, and adding novel mechanisms to the taxonomy before they succeed each account for gains well beyond the variation between constructions.",
    "published": "2026-12-15T08:20:53Z",
    "updated": "2026-12-15T08:20:53Z",
    "categories": [
      "cs.CR",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.23993"
  },
  {
    "id": "2612.23991",
    "title": "Separate Changes from Differences: Common-Feature Learning for Multimodal Remote Sensing Change Detection",
    "authors": [
      "Kan Wei",
      "Jiahui Cui",
      "Enze Zhu",
      "Yichang Luo",
      "Haoran Zhou",
      "Lei Wang",
      "Xinyu Zhao",
      "Gemine Vivone",
      "Jing Yao"
    ],
    "abstract": "Multimodal change detection is essential for Earth observation yet remains challenging due to pervasive spatial misregistration and domain discrepancies. Existing approaches either address these issues in isolation or struggle to exploit Vision Foundation Models (VFMs) under severe cross-sensor domain shifts. We propose CoReFlow, a unified framework that bridges cross-sensor gaps by coupling common-feature representation learning (CFRL) with bidirectional flow matching. In CoReFlow, a generative reconstruction paradigm with dual modality-specific decoders and a re-encoding consistency loop drives a frozen VFM to distill modality-invariant features during training, while all generative components are discarded at inference, therefore incurring zero additional cost. Furthermore, a mutual flow matching (MFM) module performs symmetric spatial alignment to eliminate single-anchor bias, while a parameter-free similarity-guided token exchange (SGTE) mechanism suppresses pseudo-variations. Experiments on benchmarks covering binary change detection, semantic change detection, and building damage assessment demonstrate that CoReFlow achieves leading performance and strongest resilience to misregistration with a compact parameter footprint and low memory consumption.",
    "published": "2026-12-15T08:20:13Z",
    "updated": "2026-12-15T08:20:13Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.23991"
  },
  {
    "id": "2612.23990",
    "title": "UW-Evolve: Failure-Driven Recursive Evolution for Underwater Perception and Control",
    "authors": [
      "Chenghao Liu",
      "Haoyu Liu",
      "WenKai Zhang",
      "Yilun Sun",
      "Yuanxiang Wang"
    ],
    "abstract": "Vision-language models (VLMs) are evolving from general-purpose visual understanding toward embodied intelligence, enabling agents to perceive, reason, and act in physical environments. However, extending these capabilities to underwater environments remains challenging. Underwater agents require integrated capabilities spanning static scene perception, temporal understanding, and closed-loop decision-making and control, yet existing approaches typically train separate models for individual tasks, lacking a unified framework. Moreover, current agents struggle to adapt to dynamic underwater conditions and rarely leverage costly execution failures for continual improvement. To address these challenges, we introduce UW-Evolve, a unified framework that improves frozen foundation models through verified self-evolution without weight updates. Specifically, we develop UW-Harness, which integrates perception and control tools, workflows, and memory to support image understanding, video understanding, and closed-loop control while adapting agent behavior to underwater conditions. We further propose UW-Evolver, which autonomously refines the harness from execution failures, with verification ensuring reliable improvements. Experiments across these three tasks demonstrate that (i) UW-Evolve improves image and video understanding, surpassing the strongest underwater video understanding baseline by 6.2 points and improving object localization accuracy by 23.1 points; (ii) it increases boat-following success from 10% to 57.8%, outperforming the strongest existing self-evolution method by 21.7 points; and (iii) evolved harnesses transfer across model architectures and scales, improving the performance of small open-weight models.",
    "published": "2026-12-15T08:19:33Z",
    "updated": "2026-12-15T08:19:33Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.23990"
  },
  {
    "id": "2612.23986",
    "title": "Guidelines as Control Logic for Multimodal Sequential Clinical Decision-Making",
    "authors": [
      "Lujie Zheng",
      "Jiayong Tu",
      "Yuxin Zhou",
      "Huayi Wang",
      "Chengyu Tang",
      "Zhuoyun Du",
      "Hanyu Shen",
      "Yuanming Shen",
      "Ying Sun",
      "Jian Wu",
      "Haochao Ying"
    ],
    "abstract": "Real-world clinical decision-making is dynamic, requiring clinicians to continuously acquire patient information and make sequential decisions according to Clinical Practice Guidelines (CPGs). Existing approaches typically incorporate CPG knowledge in two forms: external or parametric. External approaches commonly rely on retrieval-augmented generation (RAG), which injects large amounts of retrieved CPGs into the model context, following a \"Guideline as Context\" paradigm. Parametric approaches encode guideline knowledge into model parameters, yet still fail to transform guidelines into explicit, traceable, and easily updatable decision control logic. To address these limitations, we propose CPGAgent, a guideline-grounded framework that introduces a \"Guidelines as Control Logic\" paradigm for multimodal sequential clinical decision-making. Our main idea is to encode CPGs as latent guideline memory slots and dynamically activate relevant slots according to evolving patient states, enabling guideline-guided trajectory planning. For evaluating dynamic decision trajectories, we introduce CPGTrajBench, a multimodal executable benchmark in which evidence is progressively revealed through agent actions. We further develop a guideline-grounded evaluation framework with trajectory-planning rubrics, assessing guideline-consistent planning across the entire clinical trajectory. Experiments show that CPGAgent achieves the best overall trajectory performance across three cancer types, performing comparably to the strongest baseline on LUAD and outperforming the strongest baselines by 4.1 and 3.6 points on UCEC and NPC, respectively. Anonymized code is provided in the reproducibility statement.",
    "published": "2026-12-15T08:16:54Z",
    "updated": "2026-12-15T08:16:54Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.23986"
  },
  {
    "id": "2612.23980",
    "title": "ReScene: Editable Cinematic Transfer from a Reference Scene",
    "authors": [
      "Seunghyun Shin",
      "Sangeyl Lee",
      "Seungho Park",
      "Wooseok Jeon",
      "Hae-Gon Jeon"
    ],
    "abstract": "Cinematic direction is shaped by how visual elements such as actor blocking, camera movement, and color palettes work together to present a scene. In this paper, we formulate cinematic transfer as reusing directing choices to generate scenes with new actors and backgrounds. To this end, we present ReScene, a framework that jointly generates multiple shots using a factorized directing representation extracted from a reference scene. This representation comprises coarse, oriented 3D head and body volumes for each actor, camera trajectories, and shot-level color palettes. To guide generation, we encode actor geometry and camera trajectories in a single guidance video by rendering the volumes against a world-fixed grid, providing distinct actor and camera motion cues. The palettes are converted into color reference images for each shot. The generator combines these visual conditions with target actor and background references to synthesize a new scene. We apply masked attention based on the projected actor volumes to associate each actor reference with its intended regions across shots. The representation also allows users to edit individual directing factors while keeping the other input conditions fixed. Extensive experiments, including user studies, demonstrate the effectiveness of ReScene in transferring cinematic direction while maintaining intended actor assignments across shots and supporting selective editing of directing factors.",
    "published": "2026-12-15T08:12:21Z",
    "updated": "2026-12-15T08:12:21Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.23980"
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
  },
  {
    "id": "2612.07598",
    "title": "Out of Book: Predicting Human Chess Moves When Opening Theory Disappears",
    "authors": [
      "Maria Rigaki",
      "Sebastian Garcia"
    ],
    "abstract": "Models trained on millions of online chess games can predict which move a human player of a given rating will choose. Standard chess, however, rewards memorization of opening theory, making it unclear how well these models generalize beyond familiar openings. We study this question in Chess960, a variant that randomizes the starting position of the pieces behind the pawns, reducing the usefulness of memorized opening lines. This setting allows us to examine whether better in-distribution prediction translates into better zero-shot transfer and adaptation. Comparing the same Lichess players in both variants, we find that Maia-3 predicts Chess960 moves markedly worse, with perplexity 1.6 to 1.9 times as high. Larger versions of the model predict standard chess better but Chess960 worse. This reversal is concentrated in the first 10 plies (five moves by each player), which standard evaluations exclude. Despite poorer zero-shot transfer, larger models adapt better: the largest model, fine-tuned on 256 Chess960 training games, outperforms the smallest model, fine-tuned on 65,536 games. Improvements extend to new players and previously unseen starting positions, with little loss in standard chess prediction. We introduce held-out test sets as a benchmark for human-move prediction beyond familiar openings.",
    "published": "2026-12-04T14:55:25Z",
    "updated": "2026-12-04T14:55:25Z",
    "categories": [
      "cs.LG",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.07598"
  },
  {
    "id": "2612.07594",
    "title": "Surface Similarity Alone Is Insufficient for Simulation Fidelity: Stable Factor Alignment for Mental Health User Simulation",
    "authors": [
      "Jingkai Lin",
      "Mingyu Chen",
      "Xiaofen Xing",
      "Liankai Huang",
      "Lin Wang",
      "Xiangmin Xu"
    ],
    "abstract": "Mental-health user simulation requires plausible responses that reflect the dialogue history, yet counseling datasets typically provide only one observed continuation. Treating this continuation as the unique target can favor incidental wording over alternative expressions of compatible affective and behavioral states. We propose Stable Factor Alignment (SFA), which discovers recurring response factors through exploratory factor analysis and screens them for cross-validated predictability from profiles and dialogue histories. The retained factors define a weighted space for ranking candidate responses against the observation and constructing preferences for iterative direct preference optimization. Blind same-history comparisons indicate that surface-divergent, factor-close responses can remain relatively plausible. On a Chinese counseling corpus, SFA improves stable-factor alignment relative to the untuned backbone. In multi-turn interactions, SFA achieves the highest mean LLM-judged responsiveness and non-repetition among the evaluated systems. Text-similarity and specificity-continuity rankings favor other systems, while SFA's general-capability benchmark scores remain close to the backbone. These results support history-predictable response structure as an alignment target for one-to-many mental-health user simulation.",
    "published": "2026-12-04T14:53:33Z",
    "updated": "2026-12-04T14:53:33Z",
    "categories": [
      "cs.CL",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.07594"
  },
  {
    "id": "2612.07587",
    "title": "Say What You See: Interpretable Sparse Autoencoder Gating for Vision-Language Hallucination Reduction",
    "authors": [
      "Yiting Liu",
      "Zhi-Hong Deng"
    ],
    "abstract": "Vision-language models hallucinate, emitting tokens whose semantics the image does not support. Existing decoding-time corrections rely on brittle contrastive signals and provide no explicit account of what the image contains. Such corrections require labeled data or an additional forward pass, leading to inefficiency, instability, and poor interpretability. We propose SaySee, a label-free single-pass approach that makes image content interpretable by training a sparse autoencoder on a frozen VLM's visual activations in a self-supervised manner. At each step, SaySee measures the coherence between the model's candidate tokens and the concepts the image actually supports before gating the output distribution toward the coherent ones. Across four recent VLMs and two generative benchmarks, SaySee consistently outperforms seven decoding-time baselines, establishing a new Pareto frontier with substantially reduced hallucination rates while also improving object coverage. By grounding the correction in individually meaningful features, SaySee makes hallucination reduction inherently interpretable, shifting the paradigm from opaque distribution contrasts to concept-level white-box adjustments.",
    "published": "2026-12-04T14:51:25Z",
    "updated": "2026-12-04T14:51:25Z",
    "categories": [
      "cs.CV",
      "cs.CL",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.07587"
  },
  {
    "id": "2612.07585",
    "title": "UniGaussianGPT: Unified Autoregressive Understanding and Generation of Composable 3D Gaussian Scenes",
    "authors": [
      "Yuchen Xie",
      "Weijie Wang",
      "Zihui Gao",
      "Qihang Cao",
      "Jinghao Guo",
      "Donny Y. Chen",
      "Jiawang Bian"
    ],
    "abstract": "Recent 3D generative models mostly refine whole scenes through diffusion. Autoregressive models offer a complementary paradigm that builds Gaussian scenes step by step from what already exists. Yet the resulting scenes are neither recognizable nor complete, as they carry no semantics and rendering-driven fitting leaves occluded surfaces hollow. We introduce UniGaussianGPT, a unified autoregressive framework that recognizes content as it builds composable 3D Gaussian scenes. Because each cell holds an object fragment, naming it requires the same object-level context that decides what comes next. A per-cell readout therefore predicts categories after each feature token in the shared causal state, adding no tokens. To prevent hollow objects, complete targets and 3D attribute supervision preserve surfaces rendering rarely sees. On 3D-FRONT, UniGaussianGPT achieves state-of-the-art semantic segmentation, visual fidelity, and layout coherence, surpassing dedicated 3D and multi-view segmenters. Ablations further confirm that semantic supervision improves generated layouts.",
    "published": "2026-12-04T14:51:01Z",
    "updated": "2026-12-04T14:51:01Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.07585"
  },
  {
    "id": "2612.07583",
    "title": "Self-Adaptive Online Continual Learning with Certified Timeliness on Embedded GPUs",
    "authors": [
      "Zexin Li",
      "Nikil Dutt",
      "Jun Sheng",
      "Arvind Easwaran",
      "Cong Liu"
    ],
    "abstract": "Online continual learning (OCL) lets safety-critical autonomous embedded systems adapt to environments that shift faster than fleet-trained models or cloud round-trips can follow. Perception must meet hard sub-second deadlines on one embedded GPU shared with training, yet existing runtimes serialize or coarsely alternate the two, underusing the GPU with no inference-timing guarantee. We present AOCL, a self-adaptive runtime co-running OCL training and inference that is timing-scoped, practical, and generalizable. Its Unified Adaptation Metric (UAM) couples streaming-accuracy drift to training-batch granularity; a lightweight feedback controller co-schedules both. Analysis bounds state recurrence, constant-sign sweeps, and per-window execution demand. Arrival-curve analysis gives inference-delay certificates under an explicit service contract; board measurements assess that contract under bursts and deadline changes. On Jetson Orin Nano and AGX Orin, AOCL achieves up to 11.6$\\times$ and on average 5.15$\\times$ higher training throughput than the strongest serialized and alternating baselines, with the lowest or tied-lowest deadline-miss rate in 13 of 15 measurements. Case studies on a high-fidelity driving simulator and a physical soft robot confirm practicality.",
    "published": "2026-12-04T14:50:31Z",
    "updated": "2026-12-04T14:50:31Z",
    "categories": [
      "cs.LG",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.07583"
  },
  {
    "id": "2612.07580",
    "title": "Detection Is Free, Diagnosis Is Not:Externally Validated Failure Characterization for Latent World Models",
    "authors": [
      "Pablo Wasinger",
      "Belén Götz",
      "Gastón Castro"
    ],
    "abstract": "A world model that plans in a learned latent space relies on two representations: the latent its encoder produces from a frame (encoded) and the latent its predictor produces for a candidate plan (predicted). When the world changes and planning fails, task success alone does not say which of the two stopped serving the planner. We propose a five-step procedure for JEPA world models that take images as input and learn a dynamics: (1)~apply a controlled shift of appearance, of dynamics or of both; (2)~execute a fixed set of plans in the simulator and ask how well the planner's cost ranks them on encoded and on predicted latents, compared with the same test on the model in its training world; (3)~describe what changed with a frozen state probe; (4)~test whether that change causes the failure by intervening on what the planner sees, without retraining; (5)~adapt one module at a time, as a check that could refute the verdict. We test it on one LeWM-style model that we train, under three controlled shifts of a pushing task. Under a recolor of the agent, the cost on encoded latents ranks plans at Spearman 0.27, against 0.45 in the training world, and adapting the encoder alone recovers no less than full fine-tuning at any number of target episodes, and more at 100. Under a larger, slower agent (appearance and dynamics together), it ranks them at 0.77 on encoded latents and -0.09 on predicted ones; the predictor moves the agent about four times too far, and scaling the actions it sees by one quarter, the designed speed ratio, raises success from 0.00 to 0.28. Adapting the encoder alone still recovers about half of full fine-tuning there, so repair alone does not locate a failure. Under a displaced center of mass, which lowers success mildly (0.44 against 0.57, overlapping intervals), step 2 flags neither representation.",
    "published": "2026-12-04T14:46:50Z",
    "updated": "2026-12-04T14:46:50Z",
    "categories": [
      "cs.LG",
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.07580"
  },
  {
    "id": "2612.07574",
    "title": "Contradictions Live in Cohomology",
    "authors": [
      "Marcus Armstrong"
    ],
    "abstract": "Autoregressive Transformers and message-passing graph networks reason by unrolling a fixed number of layers and projecting terminal states onto a probability simplex via softmax. This suffers from path-length decay on out-of-distribution (OOD) horizons and forces confident predictions even when premises contain cyclic contradictions. We introduce the \\textbf{Harmonic Sheaf Reasoner (HSR)}, which reformulates relational inference as boundary-value harmonic equilibrium on an induced 2-cell cellular sheaf. HSR maps relational clauses to skew-symmetric generators in $\\mathfrak{so}(d)$, lifts them onto $SO(d)$ via $R_e = \\exp(A_e)$, and solves the discrete Dirichlet problem $L_0 X^* = 0$ with Newton-Schulz polar retraction onto $O(d)$. Combining $H^1$ harmonic holonomy projection ($\\ker(Δ_1)$) with 2-cell cocycle curvature, HSR isolates unfilled cycle conflicts and filled triangle contradictions to trigger selective abstention. We prove that harmonic equilibrium guarantees exact path-invariant composition independent of reasoning length when holonomy on $π_1(K^{(2)})$ vanishes, and establish unconditional global lower bounds on the 2-complex obstruction functional for contradictory cycles. A $184\\text{K}$-parameter HSR trained on short cycles ($k \\le 6$) achieves $1.0000$ accuracy up to $k=20$, $0.9826$ contradiction AUROC across variable-topology complexes, and $1.0000$ belief-revision accuracy on non-abelian $\\text{CRRC-}S_4$ composition, outperforming $4.78\\text{M}$-parameter CoT Transformers, $24$-iteration Looped Transformers, and $6$-layer Graph R-GCNs that reach $1.0000$ in-distribution but collapse OOD. Across all $12$ standard GraIL inductive KG benchmarks, HSR achieves the highest macro-average $\\text{MRR}$ ($0.4546$ vs.\\ $0.4159$ for Connection-GNN, $0.4110$ for R-GCN) with zero-shot cycle verification up to $0.6321$ AUROC.",
    "published": "2026-12-04T14:43:15Z",
    "updated": "2026-12-04T14:43:15Z",
    "categories": [
      "cs.LG",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.07574"
  },
  {
    "id": "2612.07564",
    "title": "Dual Encoder Vision Language Model for Transductive Zero-shot Land Usage Classification",
    "authors": [
      "Aditya Panda",
      "Usha K H",
      "Vivekananda Hazra",
      "Laxmi S",
      "Rakshith K N"
    ],
    "abstract": "Land use and land cover (LULC) maps describe the physical cover of the Earth's surface, such as forests, croplands, and water bodies, and how the land is used. Supervised classifiers perform well but need large annotated datasets that are costly to collect and transfer poorly across regions. Vision-language models (VLMs) such as CLIP avoid labels by matching each image to the closest textual class description, but face two obstacles in LULC classification. First, CLIP is pretrained mainly on ground-level photographs, whereas satellite tiles depict scenes from directly above. Second, zero-shot LULC classifiers usually label each tile independently, ignoring the thousands of unlabelled tiles available when a region is mapped. We propose a dual encoder based transductive zero-shot framework that addresses both. A satellite image encoder is trained contrastively to match a frozen CLIP encoder on co-located ground photographs. After training, both encoders' class scores are fused, so that the satellite image encoder contributes overhead-scene knowledge while the ground image encoder preserves CLIP's image-text alignment. Predictions are then propagated over a nearest-neighbour graph of all tiles whose strong edges require both encoders to agree, and lightweight adapters are used to reshape the features to separate difficult to classify classes. We evaluate the proposed approach on EuroSAT and BigEarthNet in both the inductive and transductive settings, where it outperforms the compared methods.",
    "published": "2026-12-04T14:39:25Z",
    "updated": "2026-12-04T14:39:25Z",
    "categories": [
      "cs.CV",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.07564"
  },
  {
    "id": "2612.07560",
    "title": "Learning an Independent Repair Agent from Counterfactual Rollouts",
    "authors": [
      "Yancheng Li",
      "Chengzhuo Tong",
      "Xinyang Jiang",
      "Zhipeng Xu",
      "Mingkun Chang",
      "Yushuo Guan",
      "Yuanxing Zhang",
      "Dongsheng Li",
      "Zhengzhou Zhu",
      "De Cheng",
      "Nannan Wang"
    ],
    "abstract": "Language model agents operating in long-horizon environments are prone to cascading errors, where a single flawed decision can derail an entire trajectory. Existing methods often retrain the executor to improve decisions, coupling task solving with error correction. Others use auxiliary critics and verifiers to guide decisions but leave the actual repair to the same executor. In this work, we argue that error correction should be treated as an independent capability, handled by a dedicated maintenance agent rather than embedded into the executor or reduced to external scoring. To this end, we introduce the Consequence-Grounded Repair Agent (CORA), a framework for learning a repair agent from counterfactual rollouts. Working alongside an executor held fixed during online repair, the agent locates critical states, directly generates replacement actions, and anticipates how its proposed repairs will alter downstream environmental outcomes before committing to them. Supervised by paired terminal outcomes and real environmental consequences, CORA learns to distinguish genuinely beneficial repairs from superficial modifications; during deployment, a benefit- and risk-aware mechanism selectively applies interventions based on expected realizable gains and computational costs. Verified repairs can also be distilled into the executor to improve its underlying policy. Experiments across AppWorld, the Berkeley Function Calling Leaderboard (BFCL), WebArena, and OSWorld demonstrate the effectiveness of CORA in selective trajectory repair and policy improvement.",
    "published": "2026-12-04T14:34:52Z",
    "updated": "2026-12-04T14:34:52Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.07560"
  },
  {
    "id": "2612.07555",
    "title": "Private in Isolation, Revealing in Sequence: Privacy Games for Multi-Turn LLM Prompts",
    "authors": [
      "Ahmad Mohammadi",
      "Ivan Habernal"
    ],
    "abstract": "People interact with large language models (LLMs) across many turns about sensitive topics such as medical conditions, legal disputes, and workplace problems. Each prompt can look harmless on its own, but the prompts together often reveal a fixed secret. Existing defenses, from sensitive-word removal to formal single-turn privacy mechanisms, treat each prompt in isolation and do not bound this sequence-level leakage. We ask how much a mechanism can limit what a whole session reveals, and whether a mechanism that runs one turn at a time can get close to that limit. We formalize this setting as fixed-secret sequential obfuscation. At each turn a mechanism releases a prompt drawn from a public candidate set. An adversary who knows the mechanism watches the whole sequence and updates its guess about the secret. The goal is to bound the privacy leakage of the whole session, not of any single prompt. We propose two mechanisms: a globally optimal mechanism whose complexity grows exponentially with the number of turns, and a sequential mechanism that optimizes one turn at a time. It stays practically deployable but is only locally optimal. We prove that its per-turn constraints still imply a lower bound on the adversary's final error over the whole session. We test our methods on biomedical and legal question-answering tasks. The guarantee covers the mechanism's selection among public candidate prompts. The sequential mechanism keeps the Bayes-optimal adversary close to the prior floor, improves the privacy-utility tradeoff over simple rewrites and single-constraint mechanisms, and stays within a few percent of the globally optimal mechanism's utility cost.",
    "published": "2026-12-04T14:31:28Z",
    "updated": "2026-12-04T14:31:28Z",
    "categories": [
      "cs.CR",
      "cs.AI",
      "cs.CL"
    ],
    "url": "https://arxiv.org/abs/2612.07555"
  },
  {
    "id": "2612.07552",
    "title": "When Can You Trust a Jev Probability? Typed Decision Models as Measurements",
    "authors": [
      "Rafet Sifa",
      "Rajkumar Ramamurthy",
      "Tobias Deußer",
      "David Berghaus"
    ],
    "abstract": "Typed decision models such as Jev answer a question about an input with a probability for each declared answer instead of text. Asked of every record in a collection, such a question becomes a probabilistic semantic predicate whose mean estimates how often a concept holds, provided it is calibrated on that collection. Many of the current models obtain the probabilities by restricting the next-token distribution of a language model to the declared answers. The reliability of these probabilities therefore depends on training and on the inputs. We study which objectives for supervised fine-tuning and reinforcement learning yield calibrated probabilities. Cross-entropy training grows overconfident as it fits the labels, and rewarding only correct answers puts all probability on one answer. Temperature scaling largely fixes calibration in both cases, but after the correctness reward, the confidence no longer separates right from wrong answers. A Brier-score term in the reward keeps most of this separation. Experiments confirm these findings. They also show that models trained with a single label per example are hardly less confident on inputs on which human annotators disagree than on clear ones, and that Jev and other decision models stay confident when the evidence is removed from the input. We conclude with requirements for using typed decisions as measurements and a list of open problems.",
    "published": "2026-12-04T14:30:03Z",
    "updated": "2026-12-04T14:30:03Z",
    "categories": [
      "cs.LG",
      "cs.AI",
      "cs.CL"
    ],
    "url": "https://arxiv.org/abs/2612.07552"
  },
  {
    "id": "2612.07544",
    "title": "Exploring The Industry Transition To Post-Quantum Cryptography",
    "authors": [
      "Ivana Singr Trummová",
      "Kay Friedrich",
      "Juliane Schmüser",
      "Filip Kresl",
      "Sascha Fahl",
      "Jonas Hielscher"
    ],
    "abstract": "Millions of digital systems must transition from traditional public-key cryptography to post-quantum cryptography (PQC). Driven by the threat that data encrypted with traditional cryptography today can be harvested and decrypted once sufficiently powerful quantum computers exist, governments and standardization bodies have set hard deadlines for this shift, putting time pressure on the transition: NIST in the U.S. finalized the first PQC standards in 2024 and the NSA's CNSA 2.0 timeline requires exclusive use of PQC by 2033. Yet it remains unclear how organizations actually experience and navigate this transition in practice. The security community lacks an understanding of what drives organizations' timelines, which obstacles slow them down, and how they decide between conflicting approaches. To address this critical gap in the security literature, we conducted 20 semi-structured interviews with IT security professionals and managers from eight countries in Europe and North America, working in private and public organizations from small startups to large corporations. We analyzed the interviews using thematic analysis. We report in-depth qualitative insights into motivations, decision-making processes, and sentiments. While some organizations are already finished or close to finishing, others are just starting with internal discussions. Our participants mentioned a comprehensive cryptographic inventory as the main technical facilitator for a swift transition. Other enabling factors include management buy-in, clear regulations, and support for PQC in third-party dependencies. We found that the migration brings benefits regardless of the quantum threat, including a clear cryptographic overview and an opportunity to clear technical debt. However, our participants described their PQC transition as more complex than any prior cryptographic migration they had been part of.",
    "published": "2026-12-04T14:25:48Z",
    "updated": "2026-12-04T14:25:48Z",
    "categories": [
      "cs.CR",
      "cs.HC"
    ],
    "url": "https://arxiv.org/abs/2612.07544"
  },
  {
    "id": "2612.05680",
    "title": "Guará 0.8B: A Small Language Model for Brazilian Contexts",
    "authors": [
      "Wandemberg Gibaut",
      "Pedro Augusto Luiz"
    ],
    "abstract": "We present Guará 0.8B, a small language model for Brazilian contexts obtained through continued pretraining and instruction tuning of Qwen3.5 0.8B Base. Its recipe combines a configured 50-million-token Aurora-PT adaptation stage with one billion serialized instruction tokens, balancing general assistance, reasoning, code, tool-oriented interaction, retrieval, structured output, and Brazilian examination contexts. The resulting text model contains 752 million parameters. We compare it with five compact instruction models using nine Portuguese-harness tasks and 44 tasks from a modified PoETa V2 execution, auditing 318 model-task artifacts. Guará achieves the highest observed ENEM and OAB accuracy and HateBR macro-F1 in the Portuguese harness among these comparators; documented examination-source overlap prevents interpreting the ENEM and OAB results as evidence of generalization to unseen questions. Modified-PoETa results extend the profile to code descriptions, reasoning, and proverbs. We document completed task coverage, dataset substitutions, output-scoring sensitivity, and corrected similarity scoring rather than treating the execution as an official leaderboard result. All six models use the modified PoETa protocol. The study presents a reproducible compact-model recipe and a task-dependent evaluation profile; documented examination-source overlap, absent ablations, and protocol differences limit causal and generalization claims.",
    "published": "2026-12-03T13:33:14Z",
    "updated": "2026-12-03T13:33:14Z",
    "categories": [
      "cs.CL",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.05680"
  },
  {
    "id": "2612.05678",
    "title": "SCULPT: Selective Class Unlearning with Layerwise Projection Transformations",
    "authors": [
      "Mahdieh Mirmahdi",
      "Mahalakshmi Sabanayagam",
      "Hemanth Saratchandran",
      "Simon Lucey"
    ],
    "abstract": "Class-level machine unlearning aims to remove learned information about one or more target classes while preserving performance on the remaining classes. However, existing unlearning methods are commonly evaluated through output-level predictions, which may not reflect the information retained in intermediate representations. A model can stop predicting a forgotten class while its internal representations remain largely unchanged. In this work, we introduce Selective Class Unlearning with Layerwise Projection Transformations (SCULPT), a projection-based framework that addresses forgetting at both the output and representation levels without updating model parameters. SCULPT progressively applies orthogonal projections across depth, using an objective that rewards lower margins for target classes and penalizes changes to logits for retained classes. Across vision and vision-language settings, experiments on CIFAR-10 and ImageNet-1K show effective single- and multi-class unlearning, with strong forgetting and retention performance compared to existing methods. Beyond output-level forgetting, SCULPT reduces forget-class recoverability from intermediate representations, addressing a limitation of classifier-level unlearning.",
    "published": "2026-12-03T13:29:49Z",
    "updated": "2026-12-03T13:29:49Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.05678"
  },
  {
    "id": "2612.05675",
    "title": "Dream-Folding-Bench: Can Coding Agents Fold Proteins on Their Own?",
    "authors": [
      "Tong Zheng",
      "Yanshuo Chen",
      "Xidong Wu",
      "Zheng Zhang",
      "Ruoqiao Wei",
      "Meiqi Guo",
      "Huiwen Bao",
      "Rui Liu",
      "Yisi Liu",
      "Hance Su",
      "Kelin Yu",
      "Mingtian Tan",
      "Tianxin Wei",
      "Guannan Qu",
      "Xinwu Cheng",
      "Heng Huang"
    ],
    "abstract": "Over the past week, frontier AI labs and independent researchers have reported a series of results suggesting that general-purpose AI agents can draw on knowledge of proteins to perform tasks ranging from sequence understanding to protein design. These demonstrations leave a basic question open: how reliably can coding agents predict three-dimensional protein structures from amino acid sequences across a standardized set of targets? To answer this question, we introduce \\textbf{Dream-Folding-Bench}, a benchmark that asks coding agents to predict all-atom structures under fixed time budgets without using auxiliary neural networks. We evaluate 12 frontier coding agents from Google, OpenAI, and Anthropic on CASP16 targets, with access to sequence and structure databases in the \\emph{open-book} setting and without access to those databases in the \\emph{closed-book} setting. The best agents, Fable 5.2, achieve a mean GDT\\_TS of 56.9 in the open-book setting and 24.1 in the closed-book setting. With database access, agents approach AlphaFold~3 on targets with close structural templates, while their mean GDT\\_TS falls below half of AlphaFold~3's on targets for which template search finds no match. We also find that the feedback from \\textit{Rosetta} and the traditional force field barely outperforms random guessing when selecting the better of two attempts by the same agent during a session. Together, these results show that we have totally underestimated the power of coding agents on protein folding.",
    "published": "2026-12-03T13:26:12Z",
    "updated": "2026-12-03T13:26:12Z",
    "categories": [
      "cs.AI",
      "cs.CL"
    ],
    "url": "https://arxiv.org/abs/2612.05675"
  },
  {
    "id": "2612.05668",
    "title": "Spiked-Wishart Predictive QDA with Empirical-Bayes Prototype Projection for Exemplar-Free Class-Incremental Learning",
    "authors": [
      "Jia-Rui Chen"
    ],
    "abstract": "Exemplar-free class-incremental learning (CIL) requires learning disjoint classes sequentially without storing past samples. Analytic continual classifiers avoid catastrophic forgetting via closed-form estimation on fixed or first-session-adapted Vision Transformer features. However, existing analytic CIL methods face two core limitations: homoscedastic ridge and prototype-replay classifiers ignore class-specific covariance geometry and inject pseudo-replay variance that breaks task-order invariance, while linear-space heteroscedastic classifiers forfeit nonlinear kernel separability, require manual shrinkage tuning, and suffer from finite-sample rare-class norm bias. We propose Spiked-Wishart Predictive QDA with Empirical-Bayes Prototype Projection (SW-EBP), a single-stage, replay-free analytic CIL classifier. In an Oracle Approximating Shrinkage (OAS) random-feature space, SW-EBP pairs Random-Matrix-Theory BBP-DGJ ($L_{\\mathrm{ent}}$) spiked-covariance QDA with effective-dimension Bayesian predictive marginalization to model heteroscedastic geometry while removing rare-class plug-in bias, and fuses this generative log-density with a deterministic $C \\times C$ Empirical-Bayes prototype Wiener filter calibrated into identical nat units via exact canonical Fisher SNR trace matching. Accumulating strictly additive sufficient statistics with canonical class ordering guarantees algebraic task-order invariance under fixed features with no per-dataset shrinkage tuning. Across 12 benchmarks (3 seeds, 36 runs) and multiple first-session adaptation regimes, SW-EBP outperforms state-of-the-art analytic CIL methods (83.99% mean Last Accuracy across 5 standard datasets; 12/12 wins over concurrent low-rank QDA), cuts task-order drift by 7x-28x ($\\le 0.017\\%$), and yields a half-state variant surpassing full baselines at 1.66x speed.",
    "published": "2026-12-03T13:20:22Z",
    "updated": "2026-12-03T13:20:22Z",
    "categories": [
      "cs.AI",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.05668"
  },
  {
    "id": "2612.05666",
    "title": "Thor2: Force-Aware Humanoid Whole-Body Control from Aligned Motion-Force Priors",
    "authors": [
      "Gangyang Li",
      "Weitao Zhang",
      "Hongwu Wang",
      "Hongzhe Shi",
      "Chenhao Yu",
      "Zhongyuan Wang",
      "Shaqi Luo"
    ],
    "abstract": "Humanoid robots performing contact-rich tasks must maintain motion tracking accuracy and whole-body balance under external loads. However, conventional imitation learning relies on kinematic-only demonstrations lacking synchronized forces, whereas heuristic synthetic forces in simulation fail to capture realistic motion-force phase coupling and often degrade unloaded tracking fidelity. We present Thor2, a force-aware whole-body control framework learned from synchronized motion-force demonstrations. Our portable acquisition system integrates VR motion capture with bimanual 3-axis force sensing to record spatiotemporally aligned whole-body poses and hand forces, which undergo dynamics-feasible scaling and are mixed with large-scale open-source motions under random hand perturbations. Through a four-stage progressive training paradigm, Thor2 introduces a bounded feature-space residual branch to mitigate representational interference during load adaptation, paired with a state estimator that implicitly infers force-aware latents from observation history without hand force sensors at deployment. On the Unitree G1, Thor2 preserves unloaded tracking fidelity while raising simulated loaded tracking success to 85.3% (7.2 percentage points above the strongest baseline), and transfers zero-shot from simulation to the real robot for diverse forceful tasks. Beneath high-level vision-language-action (VLA) policies, Thor2 further boosts closed-loop autonomous manipulation success in simulated dynamic cart pushing and pulling by up to 50 percentage points.",
    "published": "2026-12-03T13:19:14Z",
    "updated": "2026-12-03T13:19:14Z",
    "categories": [
      "cs.RO",
      "cs.AI",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.05666"
  },
  {
    "id": "2612.05662",
    "title": "CoReSplat: Coverage-Aware Scaffold Refinement for Feed-Forward 3D Gaussian Splatting",
    "authors": [
      "Haoren Zheng",
      "Ruisi Zhao",
      "Zechuan Zhang",
      "Zongxin Yang",
      "Yi Yang"
    ],
    "abstract": "Query-based feed-forward 3D Gaussian reconstruction enables flexible primitive placement with a fixed query budget. Its effectiveness depends on allocating these queries to cover image observations and aggregating multi-view evidence through appropriate geometric relationships. We present CoReSplat, a Coverage-Aware Scaffold Refinement framework with two complementary designs. Angular Coverage Sampling (ACS) constructs a depth-derived scaffold by prioritizing large angular gaps across input views, promoting more even image-space coverage. Scene-Ray Geometric Attention (SRGA) uses Scene-Ray RoPE to encode relative scene layout through global positions in self-attention and query-image correspondence through camera-local directions in cross-attention, complemented by an angular bias. Queries refine Gaussian positions through 3D offsets scaled by local scaffold spacing, and the predicted centers update spatial references for appearance retrieval. This couples geometric refinement with evidence aggregation while maintaining a fixed primitive budget. On DL3DV-Benchmark, CoReSplat achieves the lowest LPIPS among evaluated methods in both pose-conditioned and pose-free settings with 2, 4, and 12 input views. In the pose-conditioned setting, it leads all three metrics at every input-view count and improves PSNR by 1.19-1.72 dB over the strongest baseline. Project page: https://zhroyn.github.io/coresplat_page",
    "published": "2026-12-03T13:17:14Z",
    "updated": "2026-12-03T13:17:14Z",
    "categories": [
      "cs.CV",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.05662"
  },
  {
    "id": "2612.05659",
    "title": "Trace-Aligned Diagnostics for Agentic AI Pipelines",
    "authors": [
      "Anastasios Koukas",
      "Laura Maruster",
      "Shaina Raza",
      "Christos Emmanouilidis"
    ],
    "abstract": "Agentic AI systems are increasingly deployed within complex pipelines, where failures often arise from interactions across reasoning steps, tool calls, and external environments. In such settings, understanding system behavior requires diagnostics grounded in execution traces rather than post-hoc, high-level explanations. To assess this requirement, we study trace-aligned diagnostics for monitoring and debugging agentic AI pipelines. Using the TRAIL benchmark, we implement a lightweight span-level model that identifies and localizes failures, and compare its performance to LLM-based baselines. Our results show that trace-aligned methods outperform LLM-based approaches (0.48 vs. 0.39 category F1 and 0.61 vs. 0.55 localization accuracy on GAIA) without suffering from context-length issues, highlighting the importance of execution-grounded analysis for trustworthy AI systems.",
    "published": "2026-12-03T13:16:42Z",
    "updated": "2026-12-03T13:16:42Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.05659"
  },
  {
    "id": "2612.05657",
    "title": "HarnessTax: How Much Does the Harness Matter for Coding Agents?",
    "authors": [
      "Melissa Z. Pan",
      "Shuo Yang",
      "Negar Arabzadeh",
      "Wei-Lin Chiang",
      "Ion Stoica",
      "Matei Zaharia"
    ],
    "abstract": "Every coding agent runs a model inside a $\\mathit{harness}$, yet we lack a principled understanding of what the harness adds and which of its components matter. We present the first systematic study of how production coding-agent harnesses and their individual components affect cost and success rate, and examine where the harness adds cost and when it changes what a model can solve. We evaluate eight models in three production harnesses (Claude Code, Codex, Pi) on four benchmarks: SWE-bench Lite, Terminal-Bench 2.0 and 4.0, and Terminal-Bench Science 0.1. For a fixed model, the harness has little effect on success rate but a much larger effect on cost, which we call the harness tax. With Claude Fable 5 on Terminal-Bench 4.0, for example, Claude Code costs $2.1\\times$ as much as Pi, with no statistically detectable gap in success rate. Pi, with only four tools, is on the cost-success Pareto frontier on every benchmark. Models also perform competitively outside their provider's harness, often at a lower cost. Much of the extra cost comes from the system prompt, tool definitions, and accumulated context that the harness re-sends with every model call, including definitions of tools the model never calls. Success rates rarely differ significantly across harnesses. When they do, part of the gap comes from system-level features such as handling large image inputs. We also modify five components one at a time to isolate the effects of harness design choices. Enabling subagents in Codex, for instance, increases the cost by $3.0\\times$ on Terminal-Bench 2.0 without improving the success rate. HarnessTax is a step toward understanding how each harness component affects cost and success rate, and we hope it guides future research on what matters in a coding-agent harness.",
    "published": "2026-12-03T13:15:15Z",
    "updated": "2026-12-03T13:15:15Z",
    "categories": [
      "cs.AI",
      "cs.LG",
      "cs.SE"
    ],
    "url": "https://arxiv.org/abs/2612.05657"
  },
  {
    "id": "2612.05651",
    "title": "Biomedical Self-Supervised Learning using Sequential and Action-Conditioned Prediction: A Proof of Concept in Histopathology",
    "authors": [
      "Linus Schilpp",
      "Angelo Jovin Yamachui Sitcheu",
      "Thomas Lautenschlager",
      "Leonard Saur",
      "Nils Friederich",
      "Ralf Mikut",
      "Stephan Allgeier"
    ],
    "abstract": "Self-supervised foundation models for biomedical imaging are typically trained with non-sequential objectives that encourage invariance between augmented crops or predict missing content within a limited spatial resolution or range. This paradigm can be limiting for biomedical images, where diagnostically relevant structure often depends on relationships across widely different spatial extents and resolutions. We investigate sequential, action-conditioned prediction as an alternative self-supervised pretraining objective for biomedical imaging. As a proof of concept, we adapt seq-JEPA, originally developed for natural images, to 256x256 px histopathology images by extending its action space with zoom, and introduce seq-JEPA-dense, which predicts the next representation for every step in the sequence. Under the same per-crop augmentation distribution and with one run per method, seq-JEPA-dense improved tissue classification accuracy in the aggregated linear-probe evaluation from 88.3% to 91.9%, narrowing the gap to SimCLR, which achieved 93.3%. Both sequential variants recover a held-out crop from the preceding crops and the relative action leading to it at roughly twice the chance rate within the same image, indicating that the prediction depends on the action; whether position, zoom, or both drive this remains to be isolated. These results provide proof-of-concept evidence that sequential, action-conditioned self-supervision can be adapted to histopathology by extending its action space with zoom, yielding representations that approach a contrastive baseline, a first step toward its investigation as a self-supervised approach for extended biomedical images such as whole-slide images.",
    "published": "2026-12-03T13:11:58Z",
    "updated": "2026-12-03T13:11:58Z",
    "categories": [
      "cs.CV",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.05651"
  },
  {
    "id": "2612.05650",
    "title": "When Does a Small VLA Pay Off? A Controlled Study of SmolVLA and Diffusion Policy on PushT",
    "authors": [
      "Aniello Raffaele Patrone"
    ],
    "abstract": "Vision-language-action (VLA) models promise general robot policies built on pretrained vision-language models, but most results come from large GPUs, large datasets and multi-task benchmarks. We ask what a small pretrained VLA is worth on a single narrow task with a consumer GPU. We compare SmolVLA (450M parameters) with Diffusion Policy trained from scratch on PushT, using 100 evaluation episodes on fixed start positions, three training seeds for every headline configuration and paired significance tests. The answer depends on what is held equal and on how each method is configured. At equal training steps SmolVLA wins clearly (42% vs. 10% success) and needs fewer demonstrations. Its default recipe, however, keeps the vision encoder frozen: it collapses under pixel noise and without its training instruction, and at equal training compute Diffusion Policy matches it. Adapting only the vision encoder makes SmolVLA the most accurate and most robust policy in our study (68% success, 54-61% under perturbations) and at least as good as Diffusion Policy at equal compute. Conversely, Diffusion Policy's apparent inference cost disappears with a 10-step DDIM sampler (212 ms per action chunk on a laptop GPU). We release code, configurations and per-episode results.",
    "published": "2026-12-03T13:11:56Z",
    "updated": "2026-12-03T13:11:56Z",
    "categories": [
      "cs.CV",
      "cs.LG",
      "cs.RO"
    ],
    "url": "https://arxiv.org/abs/2612.05650"
  },
  {
    "id": "2612.05649",
    "title": "ICE: One Input Corrector for Many Frozen Models Across Unseen Domains",
    "authors": [
      "Xintao Pang",
      "Wei Li",
      "Sihan Huang",
      "Ting Qiu",
      "Luyi Han",
      "Yue Sun",
      "Cheng Lu",
      "Aaron Fenster",
      "Chan-Tong Lam",
      "Tao Tan"
    ],
    "abstract": "Segmentation models often degrade under imaging shifts in unseen domains, yet requiring each predictor to absorb these shifts through its own parameters or internal representations ties robustness to individual weights. Rather than adapting every deployed model separately, decoupling imaging-shift adaptation into the shared input space allows multiple frozen experts to reuse one structure-preserving correction without overfitting to a single architecture. We introduce ICE, an Input Corrector for frozEn segmenters trained on source-domain data with feedback from a small set of heterogeneous frozen representative experts. ICE first corrects shifted inputs against a fixed primary-source reference under structure-preserving constraints. It then calibrates a shared decoder and per-image blending gate using source pixel annotations and multi-objective gradient coordination across the representative experts. At inference, each image or video frame is corrected once without target-domain optimization and passed directly into the native pipelines of unseen frozen experts. For cardiac, breast, and thyroid ultrasound, separately trained correctors improve Dice in 102 of 104 external combinations across held-out architectures including CNNs, Transformers, state-space models, and video networks, with mean gains of 5.79 to 20.34 percentage points. On natural-image salient object detection (SOD), the framework improves maxF in 30 of 32 external combinations across eight held-out configurations, with a mean gain of 1.17 percentage points.",
    "published": "2026-12-03T13:11:11Z",
    "updated": "2026-12-03T13:11:11Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.05649"
  },
  {
    "id": "2612.05648",
    "title": "Evidence-Grounded Trajectory Diagnosis for Robot Harness Improvement",
    "authors": [
      "Sida He",
      "Lingxi Xie",
      "Yunning Cao",
      "Pengfei Chen",
      "Kaiwen Duan",
      "Jiannan Ge",
      "Xinyue Huo",
      "Jiacheng Shao",
      "Qi Tian"
    ],
    "abstract": "Improving a robot harness requires understanding not just whether an execution failed, but exactly what happened and why. We introduce a four-stage trajectory diagnosis workflow that (1) describes the full execution chronologically, (2) organizes physical events alongside task progress and planner decisions, (3) evaluates candidate causes against observable facts, and (4) verifies the report against the original evidence to fix errors and omissions. Its central rule is to preserve visible physical events while checking their causes and claims about the planner's knowledge separately. Evaluated on 193 newly collected RoboCasa365 failure trajectories across 44 tasks (with all methods given identical fixed images and execution records), our workflow achieves 94.52% main-process (MAIN) coverage and 88.05% local-change (LOCAL) coverage under AI review with method names hidden. These scores outperform Direct analysis by 4.00 and 8.18 percentage points, and a REFLECT-adapted baseline by 22.17 and 13.77 percentage points, with consistent gains on both familiar and unseen tasks. Adding the final verification stage (L4) cuts trajectories containing unsupported definite claims from eight to three while maintaining MAIN coverage and recovering missed local events. Case studies illustrate how this process recovers overlooked object movements and corrects overstatements about what the planner actually understood. Developed through human-guided, agent-assisted iteration and frozen after validation on held-out tasks, our workflow supplies structured diagnostic feedback for harness-level recursive self-improvement (RSI).",
    "published": "2026-12-03T13:09:29Z",
    "updated": "2026-12-03T13:09:29Z",
    "categories": [
      "cs.RO",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.05648"
  }
];
