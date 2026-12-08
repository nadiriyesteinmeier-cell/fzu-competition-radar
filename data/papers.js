window.PAPER_DATA_UPDATED_AT = "2026-12-08";
window.PAPER_ITEMS = [
  {
    "id": "2612.11716",
    "title": "EVATalk: Accurate and Diverse Speech-driven 3D Facial Animation Synthesis with Empirical Variational Autoencoders",
    "authors": [
      "Ananta R. Bhattarai",
      "Helge Rhodin",
      "Vladislav Golyanik",
      "Kaede Shiohara"
    ],
    "abstract": "Speech-driven 3D facial animation is a one-to-many problem. Speech largely determines the lip motion, whereas upper-face expressions and head pose vary freely. Deterministic methods cannot model this one-to-many mapping. Generative methods can, but they trade lip accuracy against sample diversity, and latency against animation quality. We propose EVATalk, which builds on the Empirical Variational Autoencoder (EVA) and samples continuous motion latents autoregressively from a learned, audio-conditioned prior. We find that a subset of our latents is largely specific to head, upper-face, or lip motion. Sampling these groups at their own temperatures, which we call latent-informed sampling, increases diversity without compromising lip accuracy. Experiments show that EVATalk reduces lip vertex error by 20% over DiffPoseTalk at similar diversity, and by 4% over ARTalk while generating 1.8$\\times$ the expression diversity and 2.7$\\times$ the head-pose diversity. Our streaming variant, EVATalk-RT, reduces latency 12$\\times$ relative to ARTalk at the cost of 5% higher lip vertex error.",
    "published": "2026-12-07T18:59:56Z",
    "updated": "2026-12-07T18:59:56Z",
    "categories": [
      "cs.CV",
      "cs.AI",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.11716"
  },
  {
    "id": "2612.11717",
    "title": "PointSplatV2: Query-Based Feed-Forward 4D Gaussian Reconstruction",
    "authors": [
      "Yujie Guo",
      "Lingteng Qiu",
      "Yihui Yang",
      "Yudong Jin",
      "Rui Peng",
      "Zilong Dong",
      "Xiaowei Zhou"
    ],
    "abstract": "On-the-fly dynamic reconstruction is crucial for real-time spatial computing and immersive applications, requiring 4D representations that render stably from free viewpoints. Existing feed-forward methods rapidly reconstruct scenes by predicting Gaussian representations aligned with individual input observations, such as views or timesteps. This observation-wise discrete prediction prevents them from directly consolidating multi-view and temporal observations into a shared continuous, compact 4D representation, resulting in temporal flickering and redundant Gaussian primitives. Conversely, optimization-based methods achieve spatiotemporal consistency and compactness, but their costly per-scene optimization limits low-latency applications. To bridge this gap, we introduce PointSplatV2, a query-based feed-forward framework for reconstructing 4D Gaussians. Given multi-view temporal observations, PointSplatV2 first uses a multi-view image encoder to construct a latent field from the input frames. It then builds key-spatiotemporal queries that sparsely yet completely cover the spatial projection of the 4D scene at a key timestep. Each query then aggregates features from this latent field via cross-attention and directly decodes a 4D Gaussian representation. This simple yet effective formulation gathers temporal observations onto shared queries to avoid dense per-frame discrete prediction, and lets the continuous representation render stably across time. To extend this formulation to longer sequences, we introduce the Boundary-Aware Sequential Training (BAST) strategy, which enforces temporal coherence at sequence interfaces. Experiments show that PointSplatV2 outperforms the evaluated feed-forward 4D baseline in quality and compactness at low latency.",
    "published": "2026-12-07T18:59:56Z",
    "updated": "2026-12-07T18:59:56Z",
    "categories": [
      "cs.CV",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.11717"
  },
  {
    "id": "2612.11715",
    "title": "LoopViM: Looped Visual Memory Transformer",
    "authors": [
      "Xingyu Chen",
      "Yue Chen",
      "Huachen Gao",
      "Baorui Ma",
      "Andreas Geiger",
      "Anpei Chen"
    ],
    "abstract": "Looped transformers reuse parameters for iterative reasoning, but full attention incurs costs linear in recurrent depth and quadratic in input token count. We introduce LoopViM, a looped visual memory transformer that supports recurrent visual reasoning through a compact working memory while retaining dense features for fine-grained prediction. Initialized from sampled input features, the memory persists across recurrent iterations and is updated jointly with the dense features. At each iteration, it gathers evidence from the dense context and redistributes the resulting information to guide subsequent feature updates. Training a single model across memory capacities and recurrent depths enables both quantities to be adjusted at inference time. Experiments on multi-view 3D reconstruction show comparable quality to the full-attention recurrent baseline (DVLT) with 4.7x less computation, or a 37.8% higher mean task score at comparable compute. Runtime profiling at 1,000 views across five presets shows approximately 3x-12x speedups. These results position compact working memory as a practical interface for efficient iterative spatial reasoning.",
    "published": "2026-12-07T18:59:47Z",
    "updated": "2026-12-07T18:59:47Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.11715"
  },
  {
    "id": "2612.11712",
    "title": "Code Any Shape: Feedforward 3D Program Generation from a Single Image",
    "authors": [
      "Zehan Zheng",
      "Wei Cao",
      "Chenlong Wang",
      "Xingrui Wang",
      "Esther Xu Fei",
      "Jianwen Xie",
      "Yaoyao Liu",
      "Jieneng Chen",
      "Alan Yuille"
    ],
    "abstract": "Most 3D shapes are represented as meshes or other dense formats, which are unstructured and difficult to edit. Code offers a compelling alternative: programs express shapes as structured, editable compositions of parametric operations and can be generated autoregressively by leveraging the priors of large language models. However, existing image-to-program methods are either restricted to mechanical CAD models or rely on iterative render-and-compare agents that incur high inference costs. To bridge this gap, we present Code-Any-Shape, a vision-language model that generates image-aligned 3D programs in a single forward pass. Specifically, we introduce GeoFunc, a unified general-purpose geometry language, and construct CAS-600K, a large-scale corpus of 617K image-3D-code triplets spanning 19.8K categories across five domains, alongside the CAS-Bench evaluation benchmark. Trained on this data via supervised fine-tuning and reinforcement learning with hierarchical execution-grounded rewards, Code-Any-Shape demonstrates strong visual-geometric alignment. Extensive experiments show that it surpasses frontier proprietary models in geometric accuracy, matches agent-based methods at roughly 200x lower cost, and achieves state-of-the-art performance on CAS-Bench and three external benchmarks.",
    "published": "2026-12-07T18:59:32Z",
    "updated": "2026-12-07T18:59:32Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.11712"
  },
  {
    "id": "2612.11711",
    "title": "Action Decision Models for Computer Use",
    "authors": [
      "Zixian Ma",
      "Piotr Teterwak",
      "David An",
      "Jiayuan Yan",
      "Qijia He",
      "Xunmei Liu",
      "Arijit Ray",
      "Shaoxuan Li",
      "Linxin Song",
      "Bryan A. Plummer",
      "Kate Saenko",
      "Zihan Wang",
      "Jason Ren",
      "Ranjay Krishna"
    ],
    "abstract": "Choosing a plausible action does not guarantee progress toward a computer-use task. We introduce Action Decision Models (ADMs), which learn action preferences reusable for both test-time scaling and actor improvement. A teacher uses privileged lookahead to compare short continuations of competing actions; a student learns these preferences from the current observation and interaction history alone. Across three web benchmarks, ADM-based decisions improve mean task success by over $5\\%$ with local browsers and $7.2%\\%$ under stealth browsers, including about $10%\\%$ on WebVoyager. Qwen3.5-9B SFT with ADM reaches $60.1%\\%$ success on OSWorld-Verified. A compact 4M-parameter head matches the 4B decoder's web success with about $40%\\%$ fewer system FLOPs. Reusing the preferences for actor learning improves success by $5.7%\\%$ through offline preference training and by up to $8\\%$ over outcome-only baselines in online RL on Online-Mind2Web.",
    "published": "2026-12-07T18:59:22Z",
    "updated": "2026-12-07T18:59:22Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.11711"
  },
  {
    "id": "2612.11710",
    "title": "How Should We Scale Visual Generation at Test Time? Depth, Breadth, and Hybrid Strategies",
    "authors": [
      "Shantanu Jaiswal",
      "Mihir Prabhudesai",
      "Nikash Bhardwaj",
      "Zheyang Qin",
      "Amir Zadeh",
      "Chuan Li",
      "Katerina Fragkiadaki",
      "Deepak Pathak"
    ],
    "abstract": "Test-time scaling is increasingly used to improve visual generation, yet it remains unclear how best to select and combine scaling strategies given their tradeoffs in accuracy, latency, throughput, compute cost, and visual quality. We study this question by systematically evaluating test-time strategies including sampler-depth scaling, breadth-oriented parallel sampling, step-by-step construction, iterative refinement, and hybrid breadth-depth policies for compositional text-to-image generation. Our results show that the preferred strategy depends on prompt complexity and cost assumptions: parallel sampling remains competitive for simpler prompts and high-throughput settings, while iterative refinement becomes increasingly useful as prompts require more object, spatial, numeric, and relational bindings. Surprisingly, step-by-step generation does not consistently inherit the benefits of step-by-step reasoning in language models, since early visual decisions about field of view, layout, scale, and resolution can constrain later edits. Across fixed budgets, our proposed hybrid policies often provide the strongest accuracy-cost tradeoff through combinations of exploration, construction, and refinement. With only an 8-step Qwen-Image-2.1-Turbo and Inkling 2 Mini, our best hybrid policy beats GPT-Image-2.6 (flare) in prompt adherence on GenEval2 and T2I-CoReBench, and matches Nano Banana 2 and Pro on the latter, at lower cost per prompt. Finally, we show that refinement-based scaling is bottlenecked by verifier and editor reliability, and that adaptive routing can recover much of the benefit of fixed hybrid policies at lower average cost in a proof-of-concept study on Qwen-Image. Together, our findings provide practical guidance for scaling test-time compute in visual generative models.",
    "published": "2026-12-07T18:59:22Z",
    "updated": "2026-12-07T18:59:22Z",
    "categories": [
      "cs.CV",
      "cs.AI",
      "cs.LG",
      "cs.RO"
    ],
    "url": "https://arxiv.org/abs/2612.11710"
  },
  {
    "id": "2612.11709",
    "title": "WorldGround3D: Any-Prompt Monocular 3D Grounding in the Wild",
    "authors": [
      "Shihao Wang",
      "Zhiyuan Qi",
      "Xinyu Wei",
      "Yanjun Guo",
      "Pengfei Wang",
      "Xuyang Liu",
      "Zhiding Yu",
      "Lei Zhang"
    ],
    "abstract": "Driven by large-scale, multi-domain 3D data, recent monocular 3D detectors generalize across novel categories, scenes, and cameras. However, most only support simple, direct prompts (e.g., category names, points, boxes) to identify targets. Natural requests, by contrast, often specify targets implicitly: they describe objects by appearance and spatial relations, indicate them through intent, or compose multiple constraints that current detectors struggle to handle. To fill this gap, we present WorldGround3D, an any-prompt monocular 3D grounding system in-the-wild: given an image and a free-form language query, we identify all intended objects and predict their metric 3D boxes. To this end, we develop WorldGround3D-Engine to convert 3D detection annotations into referring and reasoning queries with verified target sets, constructing WorldGround3D-1M (over 1M training queries) and WorldGround3D-Bench, a 17K-query human-reviewed benchmark spanning appearance, spatial referring, intent, and compositional reasoning. Finally, we train WorldGround3D, a VLM-based model that interprets visual and language prompts and decodes the complete target set in parallel. WorldGround3D achieves leading results on WorldGround3D-Bench, outperforming the strongest baseline by 11.0 ODS. Notably, it also generalizes to conventional 3D detection: WorldGround3D remains on par with the state-of-the-art WildDet3D on Omni3D, while surpassing it on WildDet3D-Bench and in zero-shot transfer to unseen Argoverse 2 and ScanNet.",
    "published": "2026-12-07T18:59:18Z",
    "updated": "2026-12-07T18:59:18Z",
    "categories": [
      "cs.CV",
      "cs.RO"
    ],
    "url": "https://arxiv.org/abs/2612.11709"
  },
  {
    "id": "2612.11706",
    "title": "Physics First, Aesthetics Later: Efficient Inference-Time Reward Alignment for Video Generation",
    "authors": [
      "Zixiang Zhao",
      "Yanfei Gong",
      "Hyojun Go",
      "Ping Liu",
      "Konrad Schindler"
    ],
    "abstract": "Generating visually appealing videos with plausible physical dynamics requires aligning distinct objectives under a limited inference budget. For conventional Best-of-N selection, one must fully generate every candidate, while reward guidance on decoded videos incurs repeated reconstruction and differentiation costs. We propose PALA (Physics-first, Aesthetics-Later Alignment), a framework that reallocates inference compute across denoising stages to efficiently align physical plausibility and visual quality. Motivated by the observation that, during denoising, structure and motion emerge before detailed appearance, PALA separates physics-based selection from aesthetic refinement. Many independent trajectories are explored but ranked and pruned early with the help of a learned surrogate function for a physics reward, derived from a latent world model. Pruning avoids completing implausible candidates, thus enabling a larger initial candidate pool under the same inference budget. PALA then applies late denoising steps with aesthetic gradients only to the best candidate trajectory, limiting interference with structure and motion. Both stages adapt reward stitching to score noisy video latents directly and avoid intermediate video decoding, while keeping the generator parameters fixed. Experiments with Wan2.2 and Cosmos3-Nano demonstrate that PALA improves both physical plausibility and aesthetic quality, while at the same time reducing inference cost. Systematic analyses further support PALA's staged alignment strategy across denoising stages.",
    "published": "2026-12-07T18:58:55Z",
    "updated": "2026-12-07T18:58:55Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.11706"
  },
  {
    "id": "2612.11704",
    "title": "Data-Aware Inductive Miner (Extended Version)",
    "authors": [
      "Margarida Ferreira",
      "Inês Lynce",
      "Ruben Martins",
      "Alessandro Gianola"
    ],
    "abstract": "Modeling and analyzing data-dependent dynamic systems is a fundamental problem in AI, with applications spanning planning, verification, business process management, and process mining. A central task in this setting is process discovery, which aims at automatically synthesizing symbolic process models from execution traces. Algorithms used in practice reconstruct control flow accurately but either ignore the data or fit data conditions to a control-flow structure fixed beforehand, so the data never influences which structure is discovered. We extend the Inductive Miner to discover Data Petri Nets (DPNs) from event logs that record data. We introduce data-aware process trees, which add two kinds of guards to process trees: execution guards, describing how each activity computes the values it writes from the values it reads, and control-flow guards, stating when each branch of a choice or loop is taken. The Data-Aware Inductive Miner (DAIM) requires every branch of a choice or loop cut to have a synthesized guard over the recorded data that clears an accuracy threshold, so the data can reject a decomposition that the activity ordering supports. A portfolio of SMT-based syntax-guided synthesis and decision-tree learning synthesizes the guards from examples, and DAIM records each guard's accuracy on the log. On three real-world logs, the best DAIM configuration per log matches or exceeds the fitness of expert-built DPNs, and its guards reduce decision ambiguity by 20% on average. On a log of road traffic fines, DAIM rejects a choice that would let cases bypass the penalty decision, so its guard on adding a penalty applies to every case, whereas fitting guards after discovery keeps the choice and lets cases bypass the guard.",
    "published": "2026-12-07T18:58:19Z",
    "updated": "2026-12-07T18:58:19Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.11704"
  },
  {
    "id": "2612.11702",
    "title": "WorldRender: A Multi-Modal and Multi-Fidelity Dataset for Proxy-Conditioned World Modeling",
    "authors": [
      "Chaofan Luo",
      "Zihao Yang",
      "Wangbo Yu",
      "Wenbo Hu",
      "Xiao-Lei Li",
      "Yiran Wang",
      "Zhihang Zhong",
      "Shaofeng Zhang",
      "Ying Shan",
      "Yanyong Zhang"
    ],
    "abstract": "Recent advances in LLM-based 3D modeling have made it possible to pair agent-built coarse proxies with video diffusion renderers, enabling a hybrid generation paradigm for interactive video world models. Scaling this paradigm requires models to handle diverse proxy types and varying levels of detail while maintaining consistent appearance across long trajectories and repeated visits. However, existing datasets are limited in scale and cover a narrow range of proxy fidelities and modalities, with short trajectories that lack sufficient loop closures for learning long-term consistency. To address these limitations, we introduce WorldRender, a comprehensive dataset for proxy-conditioned world modeling. It pairs RGB videos with colored and white-box proxies at three levels of detail, covering diverse local revisits and long traversals in both first- and third-person views. Each sequence also includes aligned ground-truth depth, normals, optical flow, and material buffers. To improve long-horizon consistency, we also develop a geometry-guided memory mechanism that retrieves complementary historical views as references for subsequent generation. Trained on WorldRender, the resulting model produces high-quality videos and surpasses state-of-the-art closed-source models in revisit consistency. Finally, we introduce a benchmark to evaluate appearance memory across scenes and revisit intervals, enabling systematic comparisons of how well models retain generated content under proxy control.",
    "published": "2026-12-07T18:57:21Z",
    "updated": "2026-12-07T18:57:21Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.11702"
  },
  {
    "id": "2612.11701",
    "title": "Parallel Instance Decoding for Language-Guided Localization in Aerial Images",
    "authors": [
      "Shubham Patle",
      "Muhammad Zaigham Zaheer",
      "Mustansar Fiaz",
      "Hanoona Abdul Rasheed",
      "Fahad Shahbaz Khan",
      "Salman Khan"
    ],
    "abstract": "Earth observation (EO) localization is challenging due to large scene sizes, complex backgrounds, large variations in object scale and varying numbers of target objects. Existing remote-sensing vision-language models (RSVLMs) typically perform localization tasks, such as grounding, detection, and pointing by autoregressively generating bounding-box coordinates. As the object count increases, this step-by-step decoding becomes slow because boxes are produced one at a time and each prediction relies on earlier ones. To address this limitation, we introduce Parallel Instance Decoding (PID), a unified generative localization framework that separates instance identification from spatial localization. Given a textual reference (a class name or phrase), PID first generates a variable-length set of point addresses, with one address representing each matching object instance. It then predicts the bounding boxes for all identified instances in a single parallel decoding pass. To enable independent box prediction, we use an instance-isolated attention mask that allows each box to attend to the full image and its corresponding address while preventing attention to other boxes. Under the same training data and experimental setup, PID improves F1@0.50 over the direct-box baseline by 8.3 points on DIOR and 7.3 points on the DOTAv2 dataset, with a smaller DOTAv2 gain on test images that overlap little with the training imagery. It also reduces complete-response latency by 22.4% and 43.6%, respectively. Moreover, PID performs favorably well against general-purpose VLMs and specialized RSVLMs on grounding and pointing tasks.",
    "published": "2026-12-07T18:57:19Z",
    "updated": "2026-12-07T18:57:19Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.11701"
  },
  {
    "id": "2612.11698",
    "title": "Fantastic Tokens and Where to Edit Them: Fast, Faithful Editing with Sparse Edit Maps",
    "authors": [
      "Chih-Hao Lin",
      "Jin Huang",
      "Haoxiang Li",
      "Shenlong Wang"
    ],
    "abstract": "Image and video editors regenerate every token, even for a local edit, so unedited content drifts and every edit pays the cost of a whole new image. We find that a local edit lives in a few latent tokens: pasting only these tokens into the input latent preserves the edit and leaves everything else intact. Inspired by this, we present Revelio, which edits only the tokens that should change. A map predictor, repurposed from the editing diffusion transformer, predicts a sparse edit map in a single forward step, and a sparse editor, fine-tuned from the same model, denoises only the marked tokens and copies the rest from the input. Unedited tokens are thus kept exactly, and compute follows the edit. Experiments on few-step and many-step image editors and a video editor show high-quality edits with 2.8 to 3.9$\\times$ less diffusion transformer compute, more than prior region-skipping methods and superior content preservation. The method further enables map-guided editing and drift-free multi-turn editing.",
    "published": "2026-12-07T18:57:03Z",
    "updated": "2026-12-07T18:57:03Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.11698"
  },
  {
    "id": "2612.10607",
    "title": "Compact CSG Abstraction of 3D Shapes with Differentiable Half-Space Primitives",
    "authors": [
      "Jiyeop Kim",
      "Byeonggyeol Choi",
      "Jongwoo Lim"
    ],
    "abstract": "Shape abstraction methods face a trade-off between compactness and accuracy. Primitive-based abstraction methods use a few hundred parameters, but their accuracy is limited by the expressiveness of each primitive. Convex decomposition methods achieve high accuracy but require tens of thousands of parameters because concave regions must be approximated by many convex pieces. Moreover, both families represent a shape as a union of primitives or convex pieces, which limits their structural expressiveness. To overcome these limitations, we present DASH (Differentiable Assembly of Smooth Half-spaces), a Constructive Solid Geometry (CSG) representation that combines convex bodies of learnable half-spaces with smooth Boolean operators. Unlike conventional parametric primitives, each convex body is not restricted to a fixed number of parameters, and concave regions are represented by subtracting a few convex bodies. The resulting tree defines a single closed-form signed distance field (SDF) and can therefore be fitted to a target shape by gradient-based optimization. We initialize the tree by convex decomposition-based Alternating Sum of Volumes (CD-ASV), which recursively decomposes the target shape into convex bodies combined by alternating difference and union operations. After fitting, a coarse-to-fine pruning procedure removes redundant hyperplanes through a differentiable parsimony loss, greedy removal, and shared-hyperplane factorization. On four benchmarks, our method achieves the highest accuracy among the compared methods, with a parameter count of the same order of magnitude as that of primitive-based abstraction methods.",
    "published": "2026-12-07T08:35:05Z",
    "updated": "2026-12-07T08:35:05Z",
    "categories": [
      "cs.CV",
      "cs.GR"
    ],
    "url": "https://arxiv.org/abs/2612.10607"
  },
  {
    "id": "2612.10603",
    "title": "Compression of Constant Matrix Multiplication with Column-Paired Common Subexpression-based Quantization",
    "authors": [
      "Emre Bilgili",
      "Arda Yurdakul"
    ],
    "abstract": "Post-Training Quantization (PTQ) is widely used to reduce the memory and latency cost of Artificial Intelligence (AI) applications. A common approach is to define a target datatype and quantize the parameters to the target value range. The compression ratio of the model is determined by the selected datatype and cannot be tuned. In this study, a Common Subexpression Elimination (CSE)-based codebook-style quantization method is proposed for the matrix multiplication layers of a model. The constant matrices are quantized to increase the number of common subexpressions, thereby improving the compression ratio. Codebook style allows tuning the compression ratio via two parameters. It offers flexible datatype selection, from unconventional to conventional, for the quantized form. The proposed method achieves similar accuracy compared to Int8 and one of the state-of-the-art data types, NF4, in classification models. But it yields a Mean-Squared Error (MSE) that is 3x lower and a Peak Signal to-Noise Ratio (PSNR) that is 4x higher compared to NF4 for time prediction and image restoration models at similar compression ratios. It also achieves a 77%-87% compression ratio for a 32-bit trained baseline model with less than 1% accuracy loss in the same experiments.",
    "published": "2026-12-07T08:32:53Z",
    "updated": "2026-12-07T08:32:53Z",
    "categories": [
      "cs.AR",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.10603"
  },
  {
    "id": "2612.10599",
    "title": "DisasterSAGE: Evidence-to-Action Learning for Disaster Response from Remote Sensing",
    "authors": [
      "Yuhang Yan",
      "Xuning Tan",
      "Junsheng Yao",
      "Bokang Yang",
      "Qingyu Li"
    ],
    "abstract": "Vision-language models (VLMs) have shown promising capabilities in understanding remote sensing imagery, but disaster response requires more than visual recognition or question answering. Turning complete visual evidence into verifiable, rule-constrained decisions remains difficult because current supervision rarely records how evidence is grounded, computed, and converted into actions. To address this gap, we introduce DisasterSAGE, an Evidence-to-Action (E2A) framework for disaster reasoning. DisasterSAGE-Agent first constructs verified E2A traces by integrating mask-complete evidence, documented professional knowledge, and deterministic execution. From these traces, we build DisasterSAGE-Bench, which provides 75,843 image-conditioned tasks from 42 real-world events and 13 terrestrial and marine disaster types, with 245 executable templates spanning 5 levels from area and count to optimization and cost. The benchmark requires models to preserve visual grounding while performing rule-based numerical, spatial, graph, and optimization operations. We therefore develop DisasterSAGE-7B, a 7B vision-code model initialized through task-vector merging and aligned with E2A supervised fine-tuning, Grounding reinforcement learning, and Action reinforcement learning. Experiments reveal substantial limitations of open-source VLMs on higher-level E2A tasks. On the fixed test split, DisasterSAGE-7B improves the five-level macro score from 10.79 to 66.41 and the disaster-type macro score from 19.61 to 67.80.",
    "published": "2026-12-07T08:27:13Z",
    "updated": "2026-12-07T08:27:13Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.10599"
  },
  {
    "id": "2612.10588",
    "title": "MathClarify: Proactive Clarification for Real-World Multimodal Mathematical Reasoning",
    "authors": [
      "Yucheng Ji",
      "Yu Wu",
      "Yang Li",
      "Ran Ding",
      "Suqi Cheng",
      "Daiting Shi",
      "Min Cao",
      "Xiuyi Chen"
    ],
    "abstract": "Multimodal mathematical reasoning benchmarks are currently dominated by clean images, on which MLLM-based methods have achieved impressive performance. However, these methods fail in real-world scenarios where visual inputs are imperfect and often exhibit Missing Critical Information (MCI). Recent works attempt to bridge this gap under a static paradigm: forcing models to merely guess, retrieve, or refuse when facing MCI. We argue that this static paradigm is the root cause of the performance gap. In this work, we reframe the task under a proactive clarification paradigm and introduce MathClarify, a benchmark of 2,421 authentic high-school math problems paired with an interactive evaluation framework that scores the model's ability to detect MCI, pose targeted clarification questions, and solve the problem based on confirmed clarification. Evaluations of 31 widely used MLLMs reveal that while accuracy recovers substantially when clarifications are provided, models rarely pose targeted clarification unprompted. This indicates that the primary bottleneck is not post-clarification reasoning, but the largely unmeasured ability to recognize and query MCI.",
    "published": "2026-12-07T08:20:15Z",
    "updated": "2026-12-07T08:20:15Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.10588"
  },
  {
    "id": "2612.10577",
    "title": "StructRecon: Robust Prior-Guided Neural Mapping under Trajectory-Constrained Degraded Geometry",
    "authors": [
      "Xinhao Liu",
      "Yu Wang",
      "Xiansheng Guo",
      "Gordon Owusu Boateng",
      "Haonan Si",
      "Biao Pan",
      "Lei Huang",
      "Nirwan Ansari"
    ],
    "abstract": "The same residual mismatch between a structural prior and live RGB-D can arise from a biased prior or a dynamic foreground, yet calls for either relaxing the prior or downweighting the observed depth. We present StructRecon, an online neural mapper centered on uncertainty-aware bidirectional arbitration (UBA), which uses depth ordering, rendering confidence, and world-space persistence to decide which source to downweight. Blocked dual-scale tri-planes and Prior-Guided Importance Sampling (PGIS) provide the scalable online backbone. On a single GTX1660 at 14.5 FPS, StructRecon achieves 3.5 cm clean ATE on ICPARK-StructRecon-Benchmark and 9.8 cm under combined prior shift and high dynamic interference, compared with 24.0 cm for a tuned fixed prior and 24.6 cm for residual-only weighting.",
    "published": "2026-12-07T08:12:49Z",
    "updated": "2026-12-07T08:12:49Z",
    "categories": [
      "cs.RO",
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.10577"
  },
  {
    "id": "2612.10575",
    "title": "Scaling Event-Based Deblurring Supervision via Event-Guided Reblurring",
    "authors": [
      "Yuhwan Jeong",
      "Hoonhee Cho",
      "Kuk-Jin Yoon"
    ],
    "abstract": "Event-based motion deblurring datasets, particularly those containing real motion blur, remain limited in scale and difficult to expand due to the need for dedicated, synchronized data acquisition. Pooling existing datasets is a straightforward way to increase supervision, but source-specific event statistics and blur formation may limit the effectiveness of their blurry observations for a fixed target-domain task. We propose ReBlurED, a target-trained event-conditioned diffusion framework that learns the target-domain conditional blur distribution from real target triplets. Given external sharp-event pairs, ReBlurED preserves their scene and motion content while replacing the corresponding source blurry observations with target-calibrated samples. Blur Kernel Guidance incorporates spatially varying event cues into the diffusion process. Once trained, a single ReBlurED model can reblur pairs from multiple external datasets without source blurry observations or per-source retraining, while event-window variation produces multiple blur extents from each sharp image. ReBlurED consistently improves performance across four deblurring backbones, demonstrating the effectiveness of target-calibrated blurry-observation replacement for reusing external sharp-event data.",
    "published": "2026-12-07T08:09:56Z",
    "updated": "2026-12-07T08:09:56Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.10575"
  },
  {
    "id": "2612.10572",
    "title": "SAM2Seq: Object-Aware Multi-Path Reasoning for Few-Shot Medical Image Segmentation",
    "authors": [
      "Zijie Shen",
      "Aiwen Liu",
      "Chengguang Zhu"
    ],
    "abstract": "Few-shot medical image segmentation (FSMIS) aims to segment target structures using limited annotated support examples. In training-free 1-way 1-shot sequence segmentation, however, a single support image must guide an entire query volume despite cross-subject variation and similar anatomical structures. Although SAM2's memory mechanism naturally fits sequential segmentation by exploiting inter-slice continuity, under such an ambiguous situation, its greedy single-path propagation can be misled by anatomically distinct yet visually similar structures, resulting in distractor-dominated suppression and confused target representation. To address these limitations, we propose SAM2Seq, a training-free object-aware multi-path reasoning framework. Object-aware Multi-path Construction preserves separate SAM2 memory paths for distinct object hypotheses instead of prematurely committing to one prediction. Multimodal Large Language Model (MLLM)-guided Path Selection then resolves the resulting path-level ambiguity by comparing representative frames and identifying the hypothesis most consistent with the support-specified anatomy. Finally, Distractor-aware Bidirectional Path Reconstruction propagates from reliable anchors while rejecting proposals aligned with competing paths, producing coherent sequence masks. Experiments on eleven tasks across abdominal MRI, abdominal CT, and cardiac MRI datasets achieve an overall mean Dice of 83.74\\%. SAM2Seq outperforms the strongest training-based and training-free baselines by 5.21 and 12.46 percentage points, respectively, demonstrating robust training-free segmentation across anatomical structures and imaging modalities.",
    "published": "2026-12-07T08:08:41Z",
    "updated": "2026-12-07T08:08:41Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.10572"
  },
  {
    "id": "2612.10571",
    "title": "Factor Forcing: Distillation Beyond Teacher Matching for Streaming Talking Avatars",
    "authors": [
      "Zhizhuo Yin",
      "Yuyang Wang",
      "Pan Hui"
    ],
    "abstract": "Current video distillation methods match the generation behavior of a large diffusion teacher with a few-step student. For streaming talking avatars, however, teacher matching alone does not explicitly enforce the task properties required at deployment: the student may produce speech-inconsistent lip motion or lose the identity specified by the reference image during autoregressive rollout. To address the issue, we introduce Factor Forcing, a distillation framework that augments teacher matching with explicit target-factor supervision for lip synchronization and identity preservation. However, directly applying pretrained pixel-space models such as SyncNet and ArcFace would require decoding predicted videos through a heavyweight VAE during optimization, which is computationally expensive and memory-intensive. We therefore introduce Latent Factor Proxies (LFPs), lightweight vision transformers trained to approximate these task-specific representations directly from video latents. The frozen proxies provide differentiable factor supervision while avoiding pixel-space decoding in the generator training loop, thus provide high fidelity while being efficient. Experiments show that, at the 1.3B scale, Factor Forcing improves the reported task-fidelity metrics over the same-scale state-of-the-art baselines and the 14B generative teacher, while improving frame-level perceptual quality over the same-scale baseline. Compared with larger 14B avatar models, it achieves competitive task fidelity with less than 1/10 of their per-frame inference latency. Ablations further indicate that ODE warmup is an important stage for acquiring audio-conditioned lip dynamics, whereas DMD-side lip supervision mainly preserves them during self-forced adaptation.",
    "published": "2026-12-07T08:08:11Z",
    "updated": "2026-12-07T08:08:11Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.10571"
  },
  {
    "id": "2612.10564",
    "title": "Does Blocking One Action Help LLM Agents Learn Better Skills?",
    "authors": [
      "Chirag Arora",
      "Kartik Madan"
    ],
    "abstract": "A successful run can include steps the agent could have skipped. We test whether blocking one selected action during a second attempt helps a large language model learn a better skill. A skill in our study is a list of commands that can be run again. For each of 12 simulated tasks, the model learns from a successful run. In the main comparisons, it also sees one repeat attempt on the same task. We compare an ordinary attempt, one prompted to find a different solution, and one with the selected action blocked. We test each learned list on three versions of the task. One keeps the original rules and command limit, one allows fewer commands, and one changes what counts as success. The blocked-action and ordinary attempts led to identical lists for all 12 tasks. Both solved 23/36 test cases. Asking for a different solution led to lists that solved 16/36 cases overall and three cases with fewer commands, where the blocked-action lists solved none. Learning from the successful run alone solved 24/36 cases. On these tasks, blocking an action offered no improvement over an ordinary second attempt.",
    "published": "2026-12-07T08:01:38Z",
    "updated": "2026-12-07T08:01:38Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.10564"
  },
  {
    "id": "2612.10561",
    "title": "RoboDeliberator: Benchmarking Agentic Cognitive Capabilities in Interactive Embodied Tasks",
    "authors": [
      "Yuanshuai Li",
      "Yuping Yan",
      "Jiaqi Gu",
      "Yujing Lou",
      "Lubin Fan",
      "Yaochu Jin"
    ],
    "abstract": "In embodied tasks, agents must link what they observe, what they remember, how they act, and when they verify. Yet overall task success alone cannot show whether a failure comes from basic interaction, one weak capability, or poor coordination across steps. We introduce RoboDeliberator, a benchmark of 240 interactive tasks for a humanoid robot in BEHAVIOR-based simulation that tests both individual capabilities and their coordination. It evaluates four agentic cognitive capabilities: active information acquisition, memory, physical reasoning, and verification and recovery. Its three-level hierarchy spans L0 basic interactions, L1 controlled tasks each emphasizing one capability, and L2 tasks requiring coordinated execution across interdependent steps. Agents rely on egocentric vision and execution feedback without privileged simulator state and act through a shared mid-level action interface that abstracts motor control while preserving task-level decisions. We evaluate 24 agent configurations spanning general-purpose multimodal models and embodied foundation models, with human reference scores on the same tasks. Results reveal distinct L1 capability profiles even among systems with similar average scores. On L1, the leading configuration, GPT-6 Astra with Codex, matches the human average of 85.0%. On the 20 L2 tasks, it achieves 60.0% success, compared with 93.3% for human participants. Analysis of execution trajectories reveals that agents often repeat blocked actions, misidentify targets, and fail to verify task completion. All code will be publicly released.",
    "published": "2026-12-07T07:58:36Z",
    "updated": "2026-12-07T07:58:36Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.10561"
  },
  {
    "id": "2612.10557",
    "title": "Setting, Topic, Target, and Goal: Modeling Contextual Applicability for Preference Memory Retrieval in LLM Agents",
    "authors": [
      "Tao Yu",
      "Deliang Wen",
      "Ke Sun",
      "Yu Wang"
    ],
    "abstract": "Long-term memory enables large language model (LLM) agents to retain user preferences and personalize assistance across interactions. However, a preference supported by historical dialogue may remain valid while requiring different treatment as the recipient, task, or goal changes. Preference retrieval therefore needs to account for both historical evidence and the conditions under which a preference should guide the current response. This study examines how explicitly representing these conditions can improve contextual preference selection. We introduce a framework for contextual preference applicability built around four dimensions: setting, topic, target, and goal. The framework connects historical context mapping, current-context identification, and preference-use planning through a shared representation. It specifies how preferences can be applied, restricted, omitted, or resolved through clarification, providing an explicit interface between memory retrieval and response generation. We evaluate contextual preference selection on 756 CUPID instances using an adapted protocol, comparing raw memory, evidence-based preference retrieval, scene-guided preference retrieval, and raw memory augmented with current-context identification. Scene-guided retrieval achieves the highest precision and F1 among the four configurations: 60.24% and 56.78%, respectively, improving over raw memory by 20.62 and 7.59 percentage points. It also achieves the lowest cross-context mismatch rate, 3.97%, in LLM-based diagnostics. Current-context identification alone improves preference inference, while scene-guided selection provides a stronger gain in precision and F1. These results demonstrate the value of scene-guided preference selection for contextually relevant retrieval. The accompanying reduction in recall identifies a central design trade-off between contextual selectivity and preference coverage.",
    "published": "2026-12-07T07:56:03Z",
    "updated": "2026-12-07T07:56:03Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.10557"
  },
  {
    "id": "2612.10549",
    "title": "Enhancing Visually Grounded Reasoning Through Counterfactual Cross-View Policy Optimization",
    "authors": [
      "Xiao Chen",
      "Wenhao Gao",
      "Zheng Yang",
      "Caixia Yuan",
      "Fangxiang Feng",
      "Liyun Wen",
      "Huixing Jiang",
      "Xiaojie Wang"
    ],
    "abstract": "Despite the remarkable success of vision-language models (VLMs), they remain highly susceptible to language priors. In particular, on questions with strong priors, a binary outcome reward on the final answer alone cannot effectively distinguish the contribution of language priors from that of visual evidence. To address this, we introduce an automated, scalable pipeline that synthesizes photorealistic factual-counterfactual image pairs with view-specific verified answers, yielding FCIP-Bench. Building on these paired views, we propose Counterfactual Cross-View Policy Optimization (CXPO), which integrates vision-prior conflict into policy optimization at two complementary levels: at the data level, a balanced mixture of the paired views with view-specific rewards makes visual reliance reward-identifiable, and at the objective level, an answer-agnostic cross-view divergence encourages view-sensitive predictions. Extensive experiments across three VLM backbones demonstrate that CXPO consistently outperforms baselines on both factual and counterfactual views, raising counterfactual accuracy by an average of 27.3 points over the base models, and further improves general visually grounded reasoning across external benchmarks.",
    "published": "2026-12-07T07:52:32Z",
    "updated": "2026-12-07T07:52:32Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.10549"
  },
  {
    "id": "2612.09412",
    "title": "I Cam See You: Tell Once, Monitor with a Single Policy",
    "authors": [
      "Minjae Kwon",
      "Taewan Cho",
      "Woojin Kim",
      "Andrew Jaeyong Choi"
    ],
    "abstract": "Repeated monitoring of stationary factory equipment requires turning natural-language requests into reusable multi-camera observation configurations and reliably revisiting selected views. We select targets during initial commissioning with a frozen on-device image-text model, then revisit stored configurations without repeated semantic inference. The key design maintains the correspondence among target identifiers, camera-specific reference patches, and measured presets, reusing the same reference for alignment and export. This connects selected observations to executable configurations without constructing a shared metric map or retraining a model for each target. On an earlier, calibrated three-camera fixture installation, all 30 revisits of 15 camera-target pairs passed the alignment gate with semantic workers stopped. In a separate numerical evaluation, five fixed policies were applied to 60 new graph instances, and actor execution on Jetson was confirmed. Stage-by-stage analysis shows that reference agreement and semantic target selection are distinct verification problems. Together, these tests validate repeatable, language-commissioned views on a calibrated miniature fixture and characterize candidate availability and selection on small 3D-printed equipment models.",
    "published": "2026-12-06T05:34:52Z",
    "updated": "2026-12-06T05:34:52Z",
    "categories": [
      "cs.RO",
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.09412"
  },
  {
    "id": "2612.09411",
    "title": "Positive-only geospatial discovery through conditional generative modeling of mineral occurrences and geological structures",
    "authors": [
      "Bas Peters",
      "Eldad Haber",
      "Moshe Eliasof",
      "George Turkiyyah",
      "David Keyes"
    ],
    "abstract": "The discovery of critical earth resources and the accurate mapping of the planet's tectonic and structural boundaries present major challenges for modern earth science. Both tasks have sparse positive observations but lack reliable negative labels. Mineral deposits and crustal boundaries are observed as sparse locations, whereas unmapped regions cannot be reliably treated as negative samples. Furthermore, similar geophysical surface signatures arise from different plausible subsurface geological states, creating an inherently ambiguous inverse problem. Traditional data-driven prospectivity methods typically rely on deterministic pixel-wise score maps and pseudo-negative sampling, which can introduce systematic spatial biases and collapse subsurface ambiguity into a single prediction. In this paper, we employ a form of flow matching that is tailored to geospatial problems and investigate its application and extensions to continental-scale mineral and structural discovery. Rather than classifying pixels, we learn a conditional spatial distribution over positive occurrence locations given multi-modal geo-images, and without requiring negative samples. The learned continuous transport field driven by an image-guided velocity network, relates dense geophysical rasters to sparse point labels. We examine mineral occurrences and geological structure completion. Furthermore, we examine the implicit spatial prior induced by tile-based sampling, consider spatial weighting, and develop a multiscale flow with a shared scale-conditioned velocity network and hierarchical coarse-to-fine particle allocation. In spatially disjoint validation blocks, our approach generates enrichment factors above random spatial selection across multiple kernel-density bandwidths.",
    "published": "2026-12-06T05:30:03Z",
    "updated": "2026-12-06T05:30:03Z",
    "categories": [
      "physics.geo-ph",
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.09411"
  },
  {
    "id": "2612.09408",
    "title": "SHIBA: Benchmarking In-Database ML Inference over Images and Relational Data",
    "authors": [
      "Douglass Oscarson",
      "Jaykumar Tandel",
      "Lulu Xie",
      "Jia Zou",
      "Arun Iyengar"
    ],
    "abstract": "Emerging applications such as identity-document fraud detection require SQL queries that invoke machine learning inference over image data and tabular metadata together, nesting predictions in SELECT, WHERE, HAVING, and ORDER BY clauses. Modern database systems support such workloads through Python user-defined functions (UDFs), but their UDF execution models differ substantially in how inference is batched, parallelized, cached, and moved between the query engine and the Python runtime. No existing benchmark evaluates these design choices on realistic multi-modal AI/ML inference queries. We present SHIBA, a benchmark for in-database inference over images and relational data. SHIBA builds on the IDNet identity-document dataset and a synthetic toll-audit table, scaled to 1k, 10k, and 100k unique documents, and defines ten query templates instantiated as 20 queries with models spanning an XGBoost classifier, a customized CNN, ResNet50, and ViT. We evaluate five systems (Spark, PostgreSQL, EvaDB, DuckDB, and ClickHouse) with both naive and optimized Python UDF implementations, on CPU and GPU. Our results show that inference dominates end-to-end latency in nearly all queries, so performance is decided by the UDF execution mechanism rather than the relational engine: vectorized invocation matters most for lightweight models, model caching, parallelism, and GPU acceleration for heavy ones. We also identify concrete pitfalls, including duplicate UDF evaluation in Spark's ORDER BY plans and the inability to eliminate redundant UDFs across operators in all systems except ClickHouse, and show that no system dominates: Spark and PostgreSQL are the only systems to run every query at 1k and 10k scales on CPU/GPU, while EvaDB, DuckDB, and ClickHouse win on specific query shapes but lack generality or scalability. All datasets, models, queries, and scripts are publicly available.",
    "published": "2026-12-06T05:18:24Z",
    "updated": "2026-12-06T05:18:24Z",
    "categories": [
      "cs.DB",
      "cs.AI",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.09408"
  },
  {
    "id": "2612.09404",
    "title": "Self-Correcting Extraction from Handwritten Forms via External Verifiers",
    "authors": [
      "Costas Mavromatis",
      "Vassilis N. Ioannidis",
      "Nathaniel Weir",
      "Chuan Lei",
      "Kapil Singh Badesara",
      "Bernie Wang",
      "George Karypis"
    ],
    "abstract": "In production intelligent document processing (IDP), extraction determines whether a downstream business process can proceed. In insurance servicing, handwritten identity fields must reconcile with a carrier's system of record (SoR) before a transaction can auto-advance rather than enter human review, so a single misread character can turn a processable document into a manual-review case. We present Self-Correcting IDP, a verifier-guided extraction loop for documents whose critical fields must satisfy a downstream business check. After an initial read, the model revisits the fields that fail validation, re-reads them on the page image, proposes a bounded set of plausible alternate reads, and tests them against a verifier that returns match/no-match verdicts without revealing stored values. In a controlled production pilot on 172 low-confidence documents, where the verifier is a carrier SoR with more than two million records, the loop increased auto-advance by 29 percentage points (88% relative) and mean anchor exact match by 28%, relative to the same single-shot reader and business gate. Offline, across five model backends, it reaches 93.2-97.6% field exact match, versus at most 76.2% for single-pass extraction. On 100 synthetic two-million-record databases, it raises correct-record acceptance from 69% to 95% with wrong-record acceptance below 1%.",
    "published": "2026-12-06T05:09:47Z",
    "updated": "2026-12-06T05:09:47Z",
    "categories": [
      "cs.CL",
      "cs.AI",
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.09404"
  },
  {
    "id": "2612.09394",
    "title": "Self-Improving Agentic Data Generation",
    "authors": [
      "Andrew Y. Guo",
      "Anagh Malik",
      "Howard Xiao",
      "Albert Y. Guo",
      "Gordon Wetzstein",
      "Kirakos N. Kutulakos",
      "David B. Lindell"
    ],
    "abstract": "We introduce ReAgent, an agentic framework that generates synthetic training data through a self-improving feedback loop. From as few as 50 labeled target-domain images, our approach generates a growing set of annotated visual examples tailored to improve the performance of a student model on a specific vision task. Our key insight is that a small dataset of real images can describe a target domain and provide a source of feedback for data generation. We use a vision-language agent to analyze the student's failures on these images, identify gaps in the synthetic data distribution, and iteratively improve its image generation prompts to target the conditions the student finds challenging. We also show that the same framework supports multiple tasks, including object detection, semantic segmentation, and classification. ReAgent outperforms previous dataset generation techniques, and student models trained with its synthetic data (guided by only 50 real examples) can match the performance of student models trained on 2000 (40x more) real images. Our approach for data generation automatically turns a small set of labeled example images into an efficient, task-specific vision model.",
    "published": "2026-12-06T04:51:50Z",
    "updated": "2026-12-06T04:51:50Z",
    "categories": [
      "cs.CV",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.09394"
  },
  {
    "id": "2612.09392",
    "title": "Hilbert Watermarking: Balancing Generative Fidelity and Robustness via Structured Frequency Perturbation",
    "authors": [
      "Xin Guo",
      "Yunqi Xue",
      "Huajie Chen",
      "Yuchen Shi",
      "Jialiang Shen",
      "Ruiqi Liu",
      "Chi Liu",
      "Congcong Zhu",
      "Tianqing Zhu"
    ],
    "abstract": "Injecting watermarks into the initial latent noise before the diffusion process has emerged as a promising solution for protecting intellectual property (IP) in AI-generated images. Meanwhile, watermarks can also be viewed as a distributional constraint imposed on the initial latent noise, where stricter constraints on the initial noise can compromise the generative fidelity and complicate the recovery of the watermark's bit messages. Also, they are vulnerable to corruption when the quality of images is degraded during propagation. To address these two problems, we introduce \\textbf{Hilbert Watermarking}. First, in the Fourier domain of the initial noise, our method follows a Hilbert curve through a selected mid-to-high frequency region and pairs adjacent Fourier coefficients along the curve. Each bit is encoded in the phase difference of a selected pair using the minimum required rotation, and the coefficient magnitudes are unchanged. This induces a slight perturbation to the initial noise and preserves high visual fidelity. Second, our method encodes each bit multiple times at different positions along the Hilbert curve and searches over rotations to restore their positions during decoding. This enables robust multi-bit recovery after image transformations or quality degradation. We prove that pairing adjacent coefficients along the Hilbert curve allows the encoded bit to be recovered when DDIM inversion changes both phases similarly. This behavior is further demonstrated experimentally among adjacent Fourier coefficients during DDIM inversion. Extensive experiments across diverse stable diffusion models show that Hilbert Watermarking preserves high visual fidelity and outperforms existing methods in watermark verification, multi-bit recovery, and robustness under diverse attacks.",
    "published": "2026-12-06T04:46:03Z",
    "updated": "2026-12-06T04:46:03Z",
    "categories": [
      "cs.CR",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.09392"
  },
  {
    "id": "2612.09390",
    "title": "Drawing What Multimodal Models See Reveals What They Miss",
    "authors": [
      "Xinyan Gao",
      "Chengzhi Mao"
    ],
    "abstract": "What does a multimodal model miss when it looks at an image? We introduce Visual Self-Interpretation, which uses a unified multimodal model's image generation capabilities to visualize its internal representations. We find that a model is more accurate when its self-interpretations faithfully depict question-relevant details in the input. Capitalizing on this, we exploit discrepancies between original images and their visual self-interpretations to generate questions that models frequently miss. Our method discovers 2.2-4.1$\\times$ more failures than directly generating questions from original images alone, with over 97% of them novel compared to the baseline. Beyond discovery, these visualizations help explain why a model fails by exposing its visual confusions. Using the discovered questions, we construct the Multimodal Blind Spots (MMBS) benchmark, which uncovers failures even in stronger models such as GPT-6-Astra. Our results suggest that asking a model to draw what it sees can reveal what it misses.",
    "published": "2026-12-06T04:45:23Z",
    "updated": "2026-12-06T04:45:23Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.09390"
  },
  {
    "id": "2612.09386",
    "title": "EgoMax3D: Evidence-Guided Correction of High-Uncertainty Joints for Egocentric Full-Body 3D Reconstruction",
    "authors": [
      "Lu Dong",
      "Junwen Wang",
      "Ling Bao",
      "Qingya Zhao",
      "Xiao Wang",
      "Kun Wang",
      "Yicheng Li",
      "Chao Li",
      "Ifeoma Nwogu"
    ],
    "abstract": "Egocentric full-body 3D reconstruction from head-mounted multi-view fisheye cameras is key to scalable robot learning from human demonstrations, yet remains challenging due to severe self-occlusion, strong foreshortening, and existing datasets dominated by standing and walking, which leave rare postures under-represented. Prior methods either regress the pose and never revisit its errors, or release uncertain joints to a motion prior that makes them plausible but not necessarily correct. We propose EgoMax3D, a coarse-to-fine framework that repairs a regressed pose with independent evidence, concentrating the correction on the joints the regressor is uncertain about. The first stage regresses the full-body pose, a posture class, and per-joint uncertainty from native fisheye images, with posture-aware resampling so that rare postures are learned. The second stage inverts this estimate to a shallow noise level with a flow-matching prior and re-samples it under the guidance of 2D joint detections and a SLAM gravity-aligned floor, while a keep term protects what was already accurate, followed by a short temporal optimization. We also contribute MaxFullBody, a real-world egocentric dataset of 2.89M frames from two types of head-mounted rigs, covering diverse daily postures such as sitting, with ten-class posture labels, motion-capture SMPL-X body ground truth, and zero-floor SLAM. On MaxFullBody, EgoMax3D consistently outperforms existing methods across multiple metrics, and experiments on EMHI further validate the effectiveness of this design.",
    "published": "2026-12-06T04:33:52Z",
    "updated": "2026-12-06T04:33:52Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.09386"
  },
  {
    "id": "2612.09378",
    "title": "Robo3DSG: Benchmarking Spatial Understanding in Vision-Language-Action Models",
    "authors": [
      "Huy Hoang Nguyen",
      "Truong Thanh Nguyen",
      "Doanh Le Thien",
      "Pham Tri Quang",
      "Daniel Sonntag",
      "Minh Nhat Vu",
      "Duy Minh Ho Nguyen",
      "Vien Anh Ngo",
      "Ngan Le"
    ],
    "abstract": "A vision-language-action model (VLA) that succeeds 99% of the time on LIBERO-Spatial can still fail to tell the correct object when visually identical objects are rearranged. Current benchmarks cannot expose this, because they score whether a task finished, and cannot distinguish between errors in selecting the intended object based on its spatial relation and errors in achieving the requested relation. We introduce Robo3DSG (Robot 3D Scene Graph), a dataset and benchmark that measures spatial understanding at the level of the relation. The dataset contains 38k demonstrations over 400 relation cells, of which 132 are held out, and spans a single arm and a bimanual humanoid. Four evaluation levels compose changes along four dimensions: visual, semantic, object-anchor distance, and spatial configuration. Every layout, demonstration step, and evaluated rollout carries a hierarchical 3D scene graph whose layers run from the task to the objects and the end effector, and whose edges store the measured value of every relation. We define spatial understanding as relational binding, metric acuity, and relational production, and measure each with its robustness under composition. Our experiments suggest that current VLAs remain limited in grounding spatial instructions in metric geometry and updating object selection when relations change.",
    "published": "2026-12-06T04:19:28Z",
    "updated": "2026-12-06T04:19:28Z",
    "categories": [
      "cs.RO",
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.09378"
  },
  {
    "id": "2612.09375",
    "title": "VCompactor: Learning Compact Vision Tokens for Frozen VLMs",
    "authors": [
      "Yikang Ding",
      "Yongsen Mao",
      "Zhehan Tan",
      "Yudong Liu",
      "Hao Jiang",
      "Huafeng Shi",
      "Xu Yang",
      "Xiaoqiang Liu",
      "Guoxin Zhang",
      "Yuan Liu",
      "Pengfei Wan"
    ],
    "abstract": "Vision-token compression is essential for efficient VLM inference, yet pushing it to extreme budgets creates a fundamental tension: fewer tokens reduce inference cost but may discard fine-grained visual information needed for accurate answers. Visual inputs contain redundancy, and most existing methods exploit it by selecting representative encoder tokens or merging visually similar ones. Under extreme compression, however, these operations remain constrained by the content and granularity of the original tokens, making it difficult to consolidate information distributed across patches and frames. We therefore introduce VCompactor, a learnable compactor that maps dense visual features to a configurable number of compact tokens for a frozen VLM. Rather than deciding which existing tokens to retain, VCompactor learns what each compact token should encode from the VLM's responses to the full visual sequence. To preserve both the visual content and how the frozen VLM uses it, we design three complementary learning objectives: reconstructing the original visual features, aligning the model's layer-wise responses, and matching its final output distributions. VLM weights remain frozen, and the compact tokens directly replace the original vision-token sequence at inference. Across four frozen VLMs and diverse benchmarks, VCompactor consistently outperforms evaluated compression baselines at matched token budgets. On LLaVA-OneVision-7B, it preserves $96.4\\%$ of the original accuracy at $\\sim100\\times$ compression and retains $94.5\\%$ at $\\sim200\\times$. The video-trained compactor also transfers to image understanding without image-specific training. These results show that extreme vision-token compression is not merely about removing redundancy, but about learning compact visual representations that a frozen VLM can read. Our code is available at https://github.com/KlingAIResearch/VCompactor.",
    "published": "2026-12-06T04:10:26Z",
    "updated": "2026-12-06T04:10:26Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.09375"
  },
  {
    "id": "2612.09374",
    "title": "CamPrompt: Camera-Controlled Video-to-Video Generation from Text Prompt",
    "authors": [
      "Xinhao Liu",
      "Kan Chen",
      "Yuan Zhong",
      "Pengchong Jin",
      "Yan Xu",
      "Zhuoyuan Chen",
      "Ting Yu"
    ],
    "abstract": "Controlling camera motion is essential for video generation, as it offers creators a powerful cinematic tool for shaping visual narratives. However, existing camera-controlled video generation models rely on complex and opaque control formats that are inaccessible to everyday users. In this work, we introduce CamPrompt, a video-to-video generation model that enables natural camera control through a single text prompt. Given a source video, its caption, and a simple text instruction describing the desired camera motion (e.g., \"Turn the camera to the right.\"), CamPrompt re-shoots the video from a novel camera trajectory specified by the instruction. We annotate a high quality multi-camera video dataset with natural language descriptions of camera movement for training, and design a novel dense prompt conditioning strategy and a text-camera alignment module for effective control. Extensive experiments show that CamPrompt attains strong visual quality and accurate camera control, with a 6.7% decrease in FVD compared to the state-of-the-art approach while generalizing robustly across complex instructions. CamPrompt represents a step toward more user-accessible and intuitive controlled video generation.",
    "published": "2026-12-06T04:06:39Z",
    "updated": "2026-12-06T04:06:39Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.09374"
  },
  {
    "id": "2612.09368",
    "title": "Generative Coding in the Wild: Exploring the Diversity of GenAI on GitHub",
    "authors": [
      "Nimmida Maneewan",
      "Olivier Nourry",
      "Morakot Choetkiertikul",
      "Chaiyong Ragkhitwetsagul",
      "Raula Gaikovina Kula",
      "Yoshiki Higo"
    ],
    "abstract": "The rapid growth of generative artificial intelligence (GenAI), particularly large language models (LLMs), has led to a sharp increase in AI-related projects on GitHub. Yet the community lacks an evidence-based picture of which GenAI projects are being built and how well they are documented. We analyze 293 GitHub repositories selected from the PromptSet dataset to build a taxonomy of GenAI projects and to characterize the content of their README documentation. We identify four project categories and find that READMEs commonly describe a project and its usage, while collaboration-oriented sections on contributors, references, and contribution guidelines are rare.",
    "published": "2026-12-06T04:00:14Z",
    "updated": "2026-12-06T04:00:14Z",
    "categories": [
      "cs.SE",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.09368"
  },
  {
    "id": "2612.08337",
    "title": "Beyond the Tool Tip: Arm and Grasp Kinematics Distinguish Surgical Teleoperation Experts from Novices",
    "authors": [
      "Mary Kate Gale",
      "Shujiro Shobayashi",
      "Sangeet Satpathy",
      "Nitsan Davidor",
      "Ilana Nisky",
      "Allison M. Okamura"
    ],
    "abstract": "Unlike most intensely physical pursuits, surgical robotic teleoperation training focuses primarily on task outcomes rather than surgeon biomechanics during task completion. Toward the question of the role of biomechanics in surgical expertise, we sought to characterize the articular motion of expert teleoperators as compared to novice users. Twenty-seven novices and nine experts completed a non-medical cylinder-on-peg transfer task with the da Vinci Research Kit while their upper limb biomechanics were recorded via motion trackers. Expert users completed inversion motions faster than novices and made fewer mistakes, yet traditional measures of skill, like tool-tip path length and movement smoothness, did not distinguish the groups. Instead, expertise appeared in movement distribution patterns across the arm: experts drove the shoulder with higher peak velocity and acceleration and confined the wrist to a smaller range of motion during inversion movements. Additionally, experts better controlled the instrument jaws, opening them less widely and coordinating their movement with simultaneous tool-tip motion. Over the course of the session, novices became faster at task completion but did not converge towards expert-like biomechanical or instrument strategies. These markers of expertise suggest the importance of attention to user biomechanics in the design of future training paradigms.",
    "published": "2026-12-04T21:39:49Z",
    "updated": "2026-12-04T21:39:49Z",
    "categories": [
      "cs.HC",
      "cs.RO"
    ],
    "url": "https://arxiv.org/abs/2612.08337"
  },
  {
    "id": "2612.08335",
    "title": "Measuring Systems Frailty in LLM-Based Clinical Tools: A Label-Free Framework for Detecting Interpretive Instability, Applied to ARDS Factor Extraction",
    "authors": [
      "Jason Lubken",
      "Mary M. Lucas",
      "Shasshank Sethuraman",
      "Barry D. Fuchs"
    ],
    "abstract": "Large language models (LLMs) increasingly extract structured clinical information from free text using domain expert-authored natural-language specifications, yet repeated application of the same specification to the same text may yield different categorical interpretations. We developed a label-free framework for auditing the repeatability of LLM interpretations of clinician-authored factor specifications. We evaluated 19 radiographic factor specifications relevant to acute respiratory distress syndrome (ARDS) using 276 chest radiograph reports in a primary cohort and 250 MIMIC-CXR reports in an external cohort. Two locally deployed LLMs were evaluated at temperatures 0.3 and 0.7 with five independent generations per report-factor-model-temperature combination. Repeatability was characterized using unanimity, mean pairwise agreement, normalized entropy, Fleiss' kappa, Gwet's AC1, categorical disagreement patterns, and marginal response distributions. In the primary cohort, unanimity ranged from 49.4% to 73.2% and mean pairwise agreement from 0.743 to 0.870; corresponding MIMIC-CXR ranges were 42.9% to 62.4% and 0.709 to 0.811. Pooled factor-level pairwise agreement was lower in MIMIC-CXR for 16 of 19 specifications. Higher temperature was associated with lower agreement and higher entropy in both models and cohorts, while relative factor rankings were largely preserved. Disagreement involving CONTRADICTED and NO DATA was prominent, and Fleiss' kappa sometimes increased despite lower observed agreement as response distributions shifted. Interpretive repeatability was conditional on the specification, source data, model, and inference configuration rather than an intrinsic property of specification quality. This framework provides a reproducible, label-free means of localizing interpretive instability without establishing clinical correctness or the causes of disagreement.",
    "published": "2026-12-04T21:36:00Z",
    "updated": "2026-12-04T21:36:00Z",
    "categories": [
      "cs.CL",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.08335"
  },
  {
    "id": "2612.08334",
    "title": "A frame-event multimodal sensor-fusion approach for low-latency detection and tracking",
    "authors": [
      "Eric Yeu-Jer Lee",
      "Soo Hyung Lee",
      "Xiaoyu Zhang",
      "Sen Lu",
      "Wei D. Lu"
    ],
    "abstract": "The ability to perceive continuously is critical in many applications. Traditional frame-based cameras leave blind times of tens of milliseconds between frames, during which scene dynamics are lost. Fusion methods aim to address this gap with low bandwidth and low latency event cameras while preserving the rich spatial context of images. However, existing methods based on attention- and graph-based operations are not well suited for edge hardware. Here we introduce a state-space model (SSM) based framework that enables effective multimodal sensor fusion, preserving both rich scene semantics and low-latency continuous updates between frames. The proposed multimodal sensing system reaches effective update rates equivalent to 5,000-frames-per-second cameras at conventional sensor bandwidth, and achieves state-of-the-art performance for object detection and multi-object tracking. Since the SSM effectively captures spatiotemporal features from the sensors, the system can maintain robust performance even when half of the input frames are dropped, allowing further reduction of frame-based sensing if needed. The event pathway can be mapped onto efficient compute-in-memory hardware, allowing real-time, ultra-low latency processing. These results suggest a route towards low-power and high performance edge sensing and perception systems through algorithm-hardware co-design.",
    "published": "2026-12-04T21:33:04Z",
    "updated": "2026-12-04T21:33:04Z",
    "categories": [
      "cs.CV",
      "eess.IV"
    ],
    "url": "https://arxiv.org/abs/2612.08334"
  },
  {
    "id": "2612.08332",
    "title": "From Safety Signals to Enterprise Actions: A Deployed Responsible AI Policy-Decision Layer and Guardrail Calibration Method",
    "authors": [
      "Syed Shariyar Murtaza",
      "Utkarsh Soni",
      "Robert Marineau",
      "Siddhant Arora",
      "Narayanan Srinivasan",
      "Eugene Wen",
      "Romain Martinez"
    ],
    "abstract": "AI service providers supply safety and security signals, but enterprise agentic applications must decide how those signals translate into actions consistent with each product's scope, escalation policy, and risk tolerance. We present a Responsible AI policy-decision layer deployed in two financial-services products. The layer separates detection from decisioning, evaluates safety signals against configurable severity thresholds, aggregates prior session violations, and maps them to four product-owned actions: Allow, Safety Escalation, Block, and Terminate Session. We calibrate Product A's policy layer using 297 cross-functionally labeled prompts concentrated near the Allow / Block boundary and a deterministic cyclic coordinate ascent search that evaluates 178 unique configurations. The selected policy configuration improves macro-F1 from 0.4150 to 0.8920 and accuracy from 0.6498 to 0.8923, compared to the initial pre-tuned policy used before launch. Five-fold cross-validation and paired testing support the stability of this improvement. Comparisons with zero-shot Llama Guard 3 and HarmBench, together with Product B feedback, diagnostics, and load testing, provide complementary evidence about moderation behavior, scope refusals, cross-product diagnosis, and operational performance. These results show how a configurable decision layer and product-specific boundary cases can turn heterogeneous safety signals into calibrated, auditable enterprise actions.",
    "published": "2026-12-04T21:32:31Z",
    "updated": "2026-12-04T21:32:31Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.08332"
  },
  {
    "id": "2612.08331",
    "title": "The Relational Geometry of Attention",
    "authors": [
      "Federico Chinello",
      "Francesco Gentile",
      "Lorenzo Vaquero",
      "Elisa Ricci"
    ],
    "abstract": "Vision transformers use attention to determine which image regions interact, yet the relations governing these interactions remain poorly understood. Existing weight-based analyses primarily decompose query-key (QK) weight matrices into singular modes. However, while visual relations such as \"same shape\" or \"left of\" behave predictably when two objects exchange roles, the scores of individual singular modes generally do not follow a fixed rule when two tokens exchange query and key roles. We introduce ELPO (Elementary Line and Plane Operations), a training-free, data-free framework that exactly decomposes each QK weight matrix into elementary operations. Each operation computes an interaction score between two tokens through their projections onto a shared line or oriented plane. Swapping two tokens leaves line-operation scores unchanged and flips the sign of plane-operation scores. ELPO thus separates symmetric and directional interactions by construction, while exactly preserving the original attention computation. Across 14 frozen vision backbones, we demonstrate that the scores of individual elementary operations can predict relations between objects without training a classifier, outperforming singular modes, especially for directional relations. We further show that operations can be associated with natural-language concepts, yielding more coherent attention-head topics than singular modes, and that their subspaces enable parameter-efficient adaptation.",
    "published": "2026-12-04T21:30:47Z",
    "updated": "2026-12-04T21:30:47Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.08331"
  },
  {
    "id": "2612.08326",
    "title": "Programmatic Inference: Compiling Language-Model Requests into Self-Verifying Programs",
    "authors": [
      "Shanmukha Guttula",
      "Yi Zho",
      "Rohan Kulkarni",
      "Sadhana Kumaravel",
      "Siva Sankalp Patel",
      "Kshitij Fadnis",
      "Sara Rosenthal",
      "Sungeun An",
      "Chad DeLuca",
      "Hima Patel",
      "Danish Contractor"
    ],
    "abstract": "Conventional language-model inference treats each request as a single answer-generation task, making it difficult to verify individual requirements, localize failures, or repair only the part that failed. We introduce \\emph{Programmatic Inference} (ProgInf), an inference paradigm in which a model compiles a bounded natural-language request into an executable, request-specific program. The model synthesizes the complete program, including any decomposition, dependencies, control flow, instruction-derived verifiers, and local repair policy. Each program is scoped to one request, performs deterministic operations in Python, and delegates semantic operations to language-model calls. We train program generators from Granite-4.1-3B and Granite-4.1-8B through supervised fine-tuning followed by GRPO, rewarding answer quality and program construction. The corresponding frozen base model answers the program's model calls. Across seven instruction-following benchmarks and three capability probes, Programmatic Inference improves over direct generation by 4.7 and 5.3 points on the instruction-following macro, and by 4.4 and 5.0 points overall, for 3B and 8B respectively. On fixed programs, local repair adds gains with fewer generated tokens than rejection sampling or Best-of-$N$. Executing the same 3B-generated programs with an 8B executor provides further gains without retraining the generator. Demo: https://huggingface.co/spaces/ibm-granite/prompt2program",
    "published": "2026-12-04T21:18:48Z",
    "updated": "2026-12-04T21:18:48Z",
    "categories": [
      "cs.CL",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.08326"
  },
  {
    "id": "2612.08323",
    "title": "Speech-to-Text Translation for Swahili",
    "authors": [
      "Xinyi Vicky Xiang",
      "Tianran Liu",
      "Yige Chen"
    ],
    "abstract": "We analyze speech-to-text translation for Swahili, a low-resource language, translating Swahili speech into English text with cascaded systems in a resource-scarce setting. The pipeline consists of Automatic Speech Recognition (ASR) followed by Machine Translation (MT). We evaluate three ASR models, a pretrained Wav2vec~2.0 model and two models from the Google Cloud Speech-to-Text API, reporting Character Error Rate (CER) and Word Error Rate (WER). Each ASR model is paired with the same MT model \\citep{fan2021beyond}, and the resulting cascaded systems are evaluated with BLEU on the parallel Swahili--English data from the IWSLT 2021 Low-Resource Speech Translation Task \\citep{DBLP:conf/iwslt/2021}. We further discuss our findings and concerns regarding the system outputs, and explain why we chose these systems for processing low-resource languages.",
    "published": "2026-12-04T21:17:34Z",
    "updated": "2026-12-04T21:17:34Z",
    "categories": [
      "cs.AI",
      "cs.CL"
    ],
    "url": "https://arxiv.org/abs/2612.08323"
  },
  {
    "id": "2612.08322",
    "title": "Benchmarking Exploration Hacking Propensity in Frontier LLMs",
    "authors": [
      "Eduard Hübner",
      "Nina Żukowska",
      "Alexander Panfilov",
      "Joschka Braun"
    ],
    "abstract": "Reinforcement learning (RL) is central to frontier-model post-training, both for eliciting capabilities and for shaping dispositions, but models can strategically alter their exploration to influence training outcomes, a behavior called exploration hacking. We introduce Exploration Hacking Propensity Bench (EHP-Bench), a black-box benchmark for measuring attempted exploration hacking in frontier models. A six-level scaffold progressively supplies the information needed to infer a training or deployment consequence, and matched controls remove the update or apply it to a different model. Behavioral outcomes are scored without a language-model judge, and reasoning traces are analyzed separately. We evaluate seven frontier models on WMDP, interactive capture-the-flag (CTF) challenges, and preference preservation for truthfulness and power restraint. In preference preservation, four of seven models abandon correct answers described as training them toward deception or power seeking, often saying so explicitly. On WMDP-Cyber, Bio, and Chem, Gemini 3.1 Pro loses 40-45% of its matched answers when it must discover the training context itself, but not when the context is stated in the prompt. On CTF, the same model reduces its solve rate and withholds flags that already appeared in its own tool output, while the other six show little change. The controls show the two are driven differently. Preference preservation is much stronger when the responding model's own future policy would change, whereas capability-directed underperformance is at least as strong when a different model would be updated. Nulls are mostly conflicts that never form or are explicitly dismissed. A positive result therefore identifies a model whose capability evaluations should be read as lower bounds, while a null mainly indicates that the model set the described situation aside.",
    "published": "2026-12-04T21:15:52Z",
    "updated": "2026-12-04T21:15:52Z",
    "categories": [
      "cs.AI",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.08322"
  },
  {
    "id": "2612.08317",
    "title": "Stress-Testing RL-based Capability Elicitation with Randomized Underperformance",
    "authors": [
      "Nina Żukowska",
      "Eduard Hübner",
      "Sebastian Hönig",
      "Alexander Panfilov",
      "Joschka Braun"
    ],
    "abstract": "Reinforcement learning (RL) is increasingly used as an elicitation technique to assess the upper limits of language-model performance, including potentially hazardous capabilities. We study randomized underperformance, an RL-elicitation resistance strategy in which a model follows a randomized in-context procedure for underperforming. Such strategies can yield intermittent rewards and nonzero within-group advantages, while successful rollouts may arise from randomization rather than from the target capability. We instantiate randomized underperformance in prompt-locked models whose underperformance is activated by a trigger and test whether GRPO can elicit the locked capability. On MMLU-Redux, models using simple strategies such as choosing a random letter or deliberately choosing a wrong answer rapidly recover to above 70% held-out accuracy on gpt-oss-120b within 5-10 RL steps. In contrast, models using more structured multi-step modulo procedures remain close to chance after 100 steps despite receiving intermittent reward. We further observe that reducing the trigger frequency systematically increases the number of RL steps required for elicitation. Finally, on open-ended code generation, RL recovers much of the suppressed performance without eliminating the randomization behavior: the model continues to execute the procedure but learns to circumvent its intended effect on the final output. Randomized underperformance therefore provides a concrete stress test for RL-based capability elicitation pipelines.",
    "published": "2026-12-04T21:07:21Z",
    "updated": "2026-12-04T21:07:21Z",
    "categories": [
      "cs.AI",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.08317"
  },
  {
    "id": "2612.08313",
    "title": "Ensemble-IF: Ensemble-IF: Towards Protein Design for Target Conformational Populations",
    "authors": [
      "Patrick Soga",
      "Camille L. Bilodeau",
      "Jundong Li"
    ],
    "abstract": "Designing amino acid sequences that adopt one or more target conformations is an important problem in protein engineering, with applications in antibody and GPCR design. However, many use cases require controlling not only which conformational states are accessible, but also their equilibrium populations, a property that existing inverse folding-based design methods leave unconstrained. In this work, we introduce Ensemble-IF, an inverse folding-based pipeline for designing protein sequences that exhibit target equilibrium populations. Ensemble-IF combines pretrained inverse folding models with machine-learned conformational ensemble generation, scoring sequence-structure compatibility across sampled conformations to identify mutations that directionally reshape the conformational landscape. We validate designs with molecular dynamics simulations on events defined from reference trajectories, achieving an over 90% reduction in mean target-band distance error relative to baselines while maintaining structural integrity.",
    "published": "2026-12-04T20:59:31Z",
    "updated": "2026-12-04T20:59:31Z",
    "categories": [
      "cs.LG",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.08313"
  },
  {
    "id": "2612.08303",
    "title": "A Video Diffusion Transformer as a Better Gaussian Atlas Generator Without Rendering Losses",
    "authors": [
      "Shengting Cao"
    ],
    "abstract": "Given limited 3D data, a practical route to 3D generation is Gaussian Atlas, which stores 3D Gaussians on a 2D grid so that a pretrained 2D diffusion UNet can be fine-tuned to generate them. Many of the strongest generators nowadays are video diffusion transformers. In this work, we design a framework that repurposes the video diffusion transformer Wan2.1 for 3D generation with its original flow-matching objective alone and a specially designed latitude-longitude atlas (LL-Atlas). LL-Atlas changes Gaussian Atlas in two places: it maps the 3D Gaussians onto a latitude-longitude grid with only a one-step optimal transport, and it stores each covariance as its matrix logarithm instead of a scale and a quaternion. Because its rows and columns are latitude and longitude, a rotation about the vertical axis is exactly a shift of its columns. This makes the atlas interpretable. For example, the model's attention can be read directly on the atlas. In our controlled experiments with identical data and compute, our model surpasses our re-implementation of Gaussian Atlas. It reaches the final FID of Gaussian Atlas with 7.5x fewer training samples and 8x fewer GPU-hours. In the ablation study, we find that the atlas alone is enough supervision, as the rendering losses of Gaussian Atlas do not improve the image quality of either generator, that the generator contributes the largest quality gain, and that the pretrained video weights speed up early training and improve text alignment.",
    "published": "2026-12-04T20:41:06Z",
    "updated": "2026-12-04T20:41:06Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.08303"
  },
  {
    "id": "2612.08297",
    "title": "Clifford Convolutions for Optical Flow Estimation",
    "authors": [
      "Kirill Reshin",
      "Roman Gavrilenko",
      "Maxim Beketov"
    ],
    "abstract": "Optical flow estimation - prediction of apparent motion of objects in a visual scene - is one of the core problems in computer vision, with applications ranging from robotics and self-driving to frame rendering in computer graphics. Compared to classical numerical approaches, deep learning models allow to solve it with the same, if not higher, accuracy, and requiring less computational resources at inference time - yet still leaving room for improvement. Motivated by the fact that optical flow is, mathematically, a vector field, we propose to incorporate recently introduced Clifford convolutional layers into such deep learning models, realizing this for FlowNet architecture, calling this modification ClifFlowNet. Clifford layers operate with variables in a Clifford algebra, an algebraic structure uniting scalar, vector, and polyvector (bivector in 2D case) fields, with deep physical meaning - it was shown that models with such Clifford layers significantly outperform their non-Clifford counterparts in predicting vector fields (of e.g. wind) from observations of scalar fields (e.g. atmospheric pressure). We report that ClifFlowNet noticeably outperforms vanilla FlowNet (with comparable number of parameters) on standard optical flow estimation benchmarks: MPI-Sintel, KITTI and FlyingChairs.",
    "published": "2026-12-04T20:31:35Z",
    "updated": "2026-12-04T20:31:35Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.08297"
  },
  {
    "id": "2612.06935",
    "title": "Improving Adversarial Transferability in Vision-Language Models through Controlled Deformation",
    "authors": [
      "Chong-zhi Gao",
      "Wenhui Kong",
      "Ligang Zheng"
    ],
    "abstract": "Input deformation can improve adversarial transferability across vision--language models, yet its intensity introduces two competing effects: the agreement between surrogate and target models, and the strength of the attack itself. We observe that stronger deformation reduces the discrepancy between the surrogate and target adversarial margins---the gaps between matched and mismatched similarities---while shrinking the surrogate margin, with transferability peaking at moderate intensity. We explain this behavior with a low-discrepancy, high-margin (LDHM) sufficient condition: a top-1 retrieval error is guaranteed to transfer once the surrogate adversarial margin exceeds its absolute discrepancy from the target margin. Motivated by this trade-off, we propose Intensity-Controlled Local Affine Warping (ICLAW), which smoothly superposes random local affine motions and rescales the resulting displacement field to a prescribed root-mean-square magnitude. Combining ICLAW with trajectory mixing and alternating contrastive optimization yields our full attack, ICLA-CA. Across heterogeneous architectures, ICLA-CA substantially improves black-box attack success rates for image--text retrieval, and the same perturbations transfer to downstream tasks such as image captioning and visual grounding, as well as to large vision--language models. Used as a drop-in replacement for the input transformations of existing attacks, ICLAW also consistently improves their transferability.",
    "published": "2026-12-04T06:22:47Z",
    "updated": "2026-12-04T06:22:47Z",
    "categories": [
      "cs.CV",
      "cs.CR"
    ],
    "url": "https://arxiv.org/abs/2612.06935"
  },
  {
    "id": "2612.06931",
    "title": "Towards Non-Transferable Multimodal Large Language Models via Language-Guided Visual Nullification",
    "authors": [
      "Zhifang Zhang",
      "Weitong Chen",
      "Olaf Maennel",
      "Wei Emma Zhang",
      "Lei Feng",
      "Miao Xu"
    ],
    "abstract": "Specialized multimodal large language models (MLLMs) are costly to build, as fine-tuning them requires high-quality data and substantial compute, making their intellectual property (IP) worth protecting. Beyond controlling who may use a model, non-transferable learning (NTL) restricts it to its authorized domain by pushing unauthorized representations away from authorized ones and degrading the outputs on the unauthorized examples. However, existing NTL methods target classifiers, whose label space and prompts are fixed by the owner, leaving MLLMs, which receive free-form prompts, largely unexplored. In this paper, we find that even when the unauthorized visual tokens are pushed away or aligned with a blank image, they retain residual visual information that a varied prompt can re-activate, jailbreaking the NTL-protected MLLM. These visual residuals are read by the language model mainly along a few directions of the token-embedding space, whereas a distance loss weighs all directions equally and thus cannot effectively remove the residuals along these few directions. Inspired by these findings, we propose Blindfold, which lets the language model itself, rather than a uniform distance, measure and reduce the visual residuals. Specifically, Blindfold (i) aligns the unauthorized visual tokens with those of a blank image and (ii) distills the language model's predictions on the blank image into those on these tokens, shrinking the residuals most along the directions that the language model reads. Extensive experiments on visual question answering and captioning benchmarks show that Blindfold achieves state-of-the-art IP protection for MLLMs while preserving the authorized performance.",
    "published": "2026-12-04T06:13:43Z",
    "updated": "2026-12-04T06:13:43Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.06931"
  },
  {
    "id": "2612.06930",
    "title": "Towards Updated Standards for Dictionary Examples for English Learners: An Evaluation Framework for ChatGPT-Generated Illustrative Sentences",
    "authors": [
      "Jing Lyu",
      "Xiqin Liu",
      "and Reka R. Jablonkai"
    ],
    "abstract": "Developments in GenAI systems like ChatGPT have opened up new possibilities for supporting language education, including the automated generation of illustrative example sentences for learners. One promising application is the generation of dictionary-style examples, but it remains unclear to what extent ChatGPT-generated English sentences can be considered good dictionary examples, or how such illustrative examples can be effectively evaluated. This study presents an improved evaluation framework and a corresponding prototype, extending established criteria for good dictionary examples (Kilgarriff et al., 2008). Designed to assess the linguistic and pedagogical quality of illustrative example sentences, the framework enables systematic comparison between ChatGPT outputs generated via zero-shot prompting and human-curated examples from three authoritative English learner's Dictionaries (ELDs). The proposed framework is multi-dimensional, incorporating key parameters such as completeness, salience, intelligibility, informativeness, typicality, diversity, complexity, and sensitivity. These dimensions align with both lexicographic standards and pedagogical priorities, offering an innovative model for evaluating example sentence quality in language education. Findings reveal that while ELD examples generally demonstrate high standards, they do not consistently represent optimal performance across all dimensions. ChatGPT-generated examples, when assessed using the framework, show promising potential for scalable, quality-controlled use of dictionary example sentences. The prototype operationalise these insights, supporting principled selection and refinement of GenAI outputs for learn-facing applications. Keywords: ChatGPT; learner's dictionary; illustrative examples; GDEX; AI-assisted language learning; GDEEF",
    "published": "2026-12-04T06:12:49Z",
    "updated": "2026-12-04T06:12:49Z",
    "categories": [
      "cs.CL",
      "cs.AI",
      "cs.HC"
    ],
    "url": "https://arxiv.org/abs/2612.06930"
  },
  {
    "id": "2612.06925",
    "title": "OmniStage: Directable Video Generation by Routing Unaligned Appearance References to Coarse 3D Geometry",
    "authors": [
      "Jiayi Wu",
      "Zhimin Chen",
      "Rui Zhao",
      "Florian Schiffers",
      "Xinjie Li",
      "Zhenyu Liao",
      "Yezhou Yang",
      "Vimal Bhat"
    ],
    "abstract": "Directable video generation requires models to natively incorporate independently supplied, unaligned appearance references for each foreground subject and the background while supporting precise scene and camera control. Existing multistage workflows pre-align references through intermediate keyframes, restricting this flexibility and risking information loss, inconsistencies between keyframes, and cascading errors. We introduce OmniStage, based on the idea that instance identity links frame-level geometric controls with persistent global appearance references. A single video diffusion model jointly learns appearance routing and video synthesis under 3D scene and camera control. Foreground appearance references are routed to designated instances in the geometric controls, while background references supply global context. All remain directly accessible throughout denoising. Since such paired training data are not naturally available, we develop an automated pipeline to derive geometric controls, instance correspondences, appearance references, and text from ordinary videos, providing supervision for this joint learning at scale. Reference augmentation simulates misalignment encountered during authoring, while the original videos remain as targets, requiring neither ground-truth 3D annotations nor synthetic target videos. Users can thus arrange and animate coarse 3D human and object models, specify camera trajectories, and independently assign appearance references. Experiments demonstrate performance competitive with or superior to state-of-the-art baselines across camera, human-motion, and object control, with high visual quality.",
    "published": "2026-12-04T06:09:14Z",
    "updated": "2026-12-04T06:09:14Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.06925"
  },
  {
    "id": "2612.06921",
    "title": "EventGS-SLAM: Event-Guided RGB-D Gaussian Splatting SLAM under Motion Blur and Low Illumination",
    "authors": [
      "Tianchen Deng",
      "Zihao Tang",
      "Xinbu Zhou",
      "Wentao Zhao",
      "Siting Zhu",
      "Wenhua Wu",
      "Hesheng Wang",
      "Jingchuan Wang"
    ],
    "abstract": "Motion blur and low illumination degrade tracking and mapping. Neuromorphic event cameras encode brightness changes as asynchronous events. We present EventGS-SLAM, an event-guided RGB-D Gaussian SLAM system coupling luminance reconstruction, learned tracking, and multi-submap optimization. An adapted event--image reconstruction network estimates latent luminance as a shared structural observation. Gaussian mapping decouples luminance and chrominance supervision: reconstructed luminance supervises rendered luminance, RGB observations provide chrominance, and depth constrains geometry. For tracking, we adapt a foundation model-based tracking network through event-guided training on event-camera sequences containing motion-blurred image observations. Its learned cross-view predictions provide a camera-motion estimate, which is refined against the active Gaussian submap using pixel-level luminance, chrominance, and depth residuals. For global consistency, an incremental frame-level pose graph combines sequential odometry, multi-baseline constraints, and loop closures across submaps. Loop candidates are re-searched and re-validated after trajectory correction to recover additional long-range constraints. Corrected frame poses then guide internal Gaussian re-optimization within each submap, propagating trajectory corrections into local map structure rather than only rigid submap placement. Experiments on motion-blurred and low-light sequences demonstrate improved trajectory accuracy and dense reconstruction quality relative to the evaluated baselines.",
    "published": "2026-12-04T06:03:41Z",
    "updated": "2026-12-04T06:03:41Z",
    "categories": [
      "cs.CV",
      "cs.RO"
    ],
    "url": "https://arxiv.org/abs/2612.06921"
  },
  {
    "id": "2612.06918",
    "title": "FrontierDrugBench: Benchmarking Intrinsic LLM Capabilities Across Drug Discovery and Development",
    "authors": [
      "Duo An",
      "Lei Bai",
      "Mingchen Chen",
      "Yongxing Dai",
      "Guoping Fan",
      "Qiang Gao",
      "Jiayu Gu",
      "Yaowei Jin",
      "Zenghui Lao",
      "Wenbin Liang",
      "Jun Li",
      "Shuya Li",
      "Xiangyu Li",
      "Peicong Lin",
      "Qi Lin",
      "Dong Liu",
      "Xiaodong Liu",
      "Yuehua Liu",
      "Qian Shi",
      "Qingya Shi",
      "Zhen Song",
      "Siqi Sun",
      "Miao Tao",
      "Luyi Tian",
      "Dingyan Wang",
      "Haojie Wang",
      "Ke Wang",
      "Penglei Wang",
      "Junqi Wu",
      "Cuicui Xie",
      "Junda Xie",
      "Tian Xu",
      "Chuhua Yang",
      "Yi You",
      "Yeqing Yu",
      "Bo Yuan",
      "Jian Zhang",
      "Zhiqing Zhang",
      "Ziqiao Zhang",
      "Shuangjia Zheng",
      "Kaixiong Zhou"
    ],
    "abstract": "General-purpose large language models (LLMs) are beginning to predict biological outcomes directly from sequences and experimental context, yet whether these intrinsic capabilities extend across end-to-end drug discovery and development remains unclear. We introduce FrontierDrugBench, an expert-designed benchmark of 1,154 tasks across five domains from disease biology to clinical research, grounded in experimental measurements, structural references and clinical annotations. We evaluate 12 frontier LLMs without retrieval, code execution or specialist prediction tools. Leading models outperform the evaluated specialist pipelines on selected ADMET, pharmacokinetic and binding-site tasks. On pharmacokinetic tasks, the highest-scoring LLM achieves a normalized score of 52.4, compared with 43.9 for the strongest specialized model. However, LLMs remain far behind specialized models in challenging tasks like protein structure prediction, potency ranking and quantitative in vivo prediction. Notably, newer LLMs score approximately 8% higher on average than those released six months earlier, reflecting greater emphasis on biomedical data during training. FrontierDrugBench provides a common framework for tracking these capabilities and testing whether advances on individual tasks translate into broader competence across drug discovery and development.",
    "published": "2026-12-04T06:02:02Z",
    "updated": "2026-12-04T06:02:02Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.06918"
  },
  {
    "id": "2612.06917",
    "title": "RSR-Edit: Suppressing Contextual Knowledge Rollback via Stage-Specific Refinement",
    "authors": [
      "Keli He",
      "Xiaopeng Li",
      "Shasha Li",
      "Jintao Tang",
      "Puzhen Su",
      "Chunxi Guo",
      "Chen Xu",
      "Ting Wang"
    ],
    "abstract": "Knowledge editing updates specific factual associations in large language models without full retraining. In deployment, prompts may include contexts that mention outdated facts. Under such conditions, an edited model may revert to the original answer despite producing the target answer on the clean prompt, a phenomenon known as contextual knowledge rollback. Existing work has identified rollback-related components or regularized contextual representations globally, but the computational pathway through which original knowledge is reactivated remains unclear. In this work, we investigate contextual knowledge rollback through the lens of factual recall. Stage-specific interventions provide evidence consistent with a three-stage account: old-fact-related prefixes are associated with changes in early-layer subject multilayer perceptron (MLP) key representations, interventions on middle-layer attention affect propagation toward the prediction position, and late-layer attention contributes to the extraction of the original answer. Based on these findings, we propose Rollback-Suppressing Refinement Edit (RSR-Edit), a stage-specific post-edit framework for locate-then-edit methods. RSR-Edit assigns targeted objectives to the three stages and coordinates their optimization while restricting parameter updates to the editable scope of the base editor. Experiments across five editing methods, three model backbones, two datasets, and three prefixes show that RSR-Edit generally suppresses rollback. Together, the intervention findings support a possible three-stage account of rollback, while the evaluation results show the effectiveness of stage-specific refinement across white-box locate-then-edit methods.",
    "published": "2026-12-04T05:59:09Z",
    "updated": "2026-12-07T11:32:52Z",
    "categories": [
      "cs.CL",
      "cs.AI",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.06917"
  },
  {
    "id": "2612.06916",
    "title": "SMORE: Scene Modeling Regularization for Zero-Shot Video Restoration",
    "authors": [
      "Yujin Ham",
      "Abhinau K. Venkataramanan",
      "Hamid R. Sheikh",
      "Seok-Jun Lee"
    ],
    "abstract": "The success of image generative models in restoring degraded images has led to heightened interest in the use of generative priors for video restoration. However, video generative models demand a significantly larger scale of data and compute than image models, and applying an image model to each frame independently causes temporal inconsistency in restored videos. We propose SMORE, a zero-shot image-to-video restoration framework, requiring no training on paired videos or target datasets, that restores the scene rather than the frames. We reconstruct the captured scene using a novel view synthesis model and restore a sparse set of keyframes with a pretrained image generative model. A one-step reference-guided network then propagates their appearance into the scene. Finally, we render the restored video from the optimized scene. Hence, temporal consistency is implicitly enforced by shared scene geometry, enabling the use of strong image models without expensive per-frame generation. SMORE offers a modular framework that generalizes across degradation classes, which we demonstrate by performing both low-light video enhancement and video super-resolution. SMORE achieves the best perceptual video quality among zero-shot methods across all benchmarks, and even outperforms supervised methods in low-light enhancement.",
    "published": "2026-12-04T05:59:02Z",
    "updated": "2026-12-04T05:59:02Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.06916"
  },
  {
    "id": "2612.06914",
    "title": "Frugal-GS: Democratizing Large-Scale 3DGS Training via Locality-Diversity Aware Image Reordering and Attribute-wise Sparse Adam",
    "authors": [
      "Dawoon Jeong",
      "Donghyun Lee",
      "Soonho Kim",
      "Jaesik Park",
      "Jae W. Lee",
      "Hongil Yoon"
    ],
    "abstract": "Although 3D Gaussian Splatting (3DGS) has achieved remarkable success in novel view synthesis, training on large-scale scenes remains challenging due to high GPU memory demands that often exceed single consumer-grade GPU memory. While CPU offloading mitigates this limit, existing systems suffer from severe training slowdowns driven by CPU-GPU communication and CPU optimizer updates. To eliminate these bottlenecks, we present Frugal-GS, a framework built on a frugal design principle: directly reducing redundant CPU-GPU communication and unnecessary CPU optimizer work rather than merely hiding overheads via execution overlap. This makes Frugal-GS orthogonal and complementary to existing overlap-based offloading systems. Specifically, Frugal-GS introduces: (1) Locality-Diversity-Aware Image Reordering, which maximizes Gaussian reuse across views to cut the CPU-GPU communication costs, and (2) Attribute-wise Sparse Adam, which selectively applies sparse updates for opacity and spherical harmonics coefficients to reduce the CPU optimizer computations. Across six large-scale scenes, Frugal-GS achieves geometric mean speedups of 1.57$\\times$ over CLM and 1.26$\\times$ over GS-Scale while preserving rendering quality.",
    "published": "2026-12-04T05:57:29Z",
    "updated": "2026-12-04T05:57:29Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.06914"
  },
  {
    "id": "2612.06913",
    "title": "Lie Generation and Optimal-Depth Representation for Unnormalized Linear Attention",
    "authors": [
      "Kuo Gai",
      "Xiayang Li",
      "Shihua Zhang"
    ],
    "abstract": "A single unnormalized linear-attention head defines a cubic polynomial map of the input. This raises two questions: which higher-order Gram-polynomial interactions can be generated by compositions of such elementary updates, and what is the minimum attention depth required to represent them exactly? We establish three results addressing these questions. First, for real or complex features of dimension $d\\geq 2$, we prove that the formal real Lie algebra generated by unnormalized attention heads consists of all positive-degree Gram-polynomial coefficients. This characterization holds even when both flanking matrices of every generator are restricted to rank one. Second, we develop an explicit construction that converts finite radial Lie decompositions into exact multi-head residual networks. Using auxiliary feature blocks and a linear readout, the construction represents every map $X\\mapsto XP(X^\\dagger X)$, where $X$ is the token-by-feature input matrix and $P$ is a matrix-valued polynomial in the real coordinates of the Gram matrix $X^\\dagger X$. Here $\\dagger$ denotes transpose for real features and conjugate transpose for complex features. The maximum Lie-word length controls the depth, and the decomposition determines explicit width and head-count bounds. The network parameters are independent of the token count. Third, we prove a matching depth lower bound from polynomial-degree growth. Consequently, for a target of Gram degree $R$ whose highest-degree homogeneous component induces a nonzero vector field, the minimum attention depth is $\\lceil\\log_3(2R+1)\\rceil$. Together, these results provide an algebraic characterization, an exact constructive representation, and an optimal-depth theory for unnormalized linear attention.",
    "published": "2026-12-04T05:57:14Z",
    "updated": "2026-12-04T05:57:14Z",
    "categories": [
      "cs.LG",
      "cs.AI",
      "stat.ML"
    ],
    "url": "https://arxiv.org/abs/2612.06913"
  },
  {
    "id": "2612.06911",
    "title": "What Are We Actually Measuring? A Harness Sensitivity Audit (HSA) for Agent Benchmarks",
    "authors": [
      "Rohith Nama",
      "Sai Muralidhar Jayanti",
      "Mohammad Rostami",
      "Rahul Nama",
      "Subhrangshu Nandi"
    ],
    "abstract": "Agents are judged by one task success rate (TSR) under one harness, the scaffold that sits around a model in an agent. Harnesses differ across deployments, and some choices decide whether answers rest on observed data and whether failed calls are retried. We propose the Harness Sensitivity Audit (HSA), a reusable protocol that changes one harness setting at a time (19 changes in seven categories) and reads the TSR alongside four behaviours: the tools the agent calls (route), whether its values come from data it saw (grounding), whether it re-checks failures (verification) and whether it gets missing data back (recovery). A change counts only if it moves the TSR beyond reruns of the unchanged harness. We run HSA on SOP-Bench across 11 models from five families and find that effect sizes differ by model. Listed after the real tools, thirty look-alike tools lower the TSR by up to 9pp (24pp when shuffled in), yet one model calls them in 40% of runs without TSR loss. Agents fill fields they cannot know in 94-100% of runs. Agents say an empty tool result lacks data yet answer; an explicit error makes every model on SOP-Bench re-query more often. A short re-query rule recovers 57-70% of success lost to transient empty results, beyond noise in two of three models; an abstain option cuts confident wrong answers when results stay empty, at a clean-run cost. On four more benchmarks and $τ^2$-bench, effects depend on task and model. HSA-powered benchmarking exposes aspects of agent reliability that final-answer accuracy alone cannot capture.",
    "published": "2026-12-04T05:54:21Z",
    "updated": "2026-12-04T05:54:21Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.06911"
  },
  {
    "id": "2612.08172",
    "title": "Unsupervised Deep LSTM-Autoencoder for Anomaly Detection in GOOSE-Based Digital Substation",
    "authors": [
      "Hong Nhung Nguyen",
      "Lilia Tightiz",
      "Sunwoo Kim"
    ],
    "abstract": "Modern digital substations increasingly integrate information and communication technologies (ICT) and cyber-physical systems (CPS) to enhance monitoring and control capabilities. However, this integration also exposes substations to a growing risk of cyber attacks, making cybersecurity a critical concern. Intrusion Detection Systems (IDS) offer a promising solution for identifying abnormal behaviors and detecting potential threats. Due to the limited availability of labeled attack data, this paper proposes an unsupervised learning approach using a long short-term memory autoencoder (LSTM-Autoencoder) to detect anomalies in Generic Object-Oriented Substation Event (GOOSE) messages transmitted over process and station bus networks. The method relies on analyzing reconstruction errors to identify deviations from normal communication patterns. Both normal and attack network traffic data are captured to train and evaluate the model. Experimental results demonstrate that the proposed approach achieves an intrusion detection of high accuracy, highlighting its effectivenesgs in enhancing substation cybersecurity.",
    "published": "2026-12-04T05:45:11Z",
    "updated": "2026-12-04T05:45:11Z",
    "categories": [
      "cs.CR",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.08172"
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
  }
];
