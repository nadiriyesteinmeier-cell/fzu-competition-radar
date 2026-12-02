window.PAPER_DATA_UPDATED_AT = "2026-12-03";
window.PAPER_ITEMS = [
  {
    "id": "2612.02457",
    "title": "MARS: Segment Anything via Correspondence Matching",
    "authors": [
      "Yufei Deng",
      "Youmin Zhang",
      "Junchao Yuan",
      "Chenyang Fu",
      "Yuchen Wan",
      "Rong Xiao",
      "Fabio Tosi",
      "Matteo Poggi"
    ],
    "abstract": "Promptable segmentation tells a model where the target is but not what it looks like, so even correct point prompts can leak into the background or leave holes. We recast the task as correspondence matching and introduce MARS: each positive point becomes a visual prompt pairing its position with the image feature sampled there, and a ViT matches these prompts against the whole image before a DPT head decodes the mask. Trained on MARSET, a new dataset of high-resolution renders with pixel-accurate masks, MARS outperforms SAM and HQ-SAM in most settings, keeps improving as prompts are added, and transfers to specialized domains and one-shot segmentation.",
    "published": "2026-12-01T18:59:58Z",
    "updated": "2026-12-01T18:59:58Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.02457"
  },
  {
    "id": "2612.02456",
    "title": "Knowing Where Is Not Enough: Evaluating Multimodal Evidence Acquisition in Search Agents",
    "authors": [
      "John Lau",
      "Ziheng Tan",
      "Chenyu Lu",
      "Sing Wing Shu",
      "Ben Fei",
      "Qiushi Sun",
      "Hao Zhu",
      "Qifeng Chen"
    ],
    "abstract": "Agentic search enables agents to discover relevant sources and acquire evidence to support reasoning, planning, and decision-making. End-to-end evaluations combine these abilities, making failures after source discovery difficult to diagnose. As such, we introduce InSite-Bench, comprising 802 tasks across 145 real-world websites. Each task specifies a starting URL and source boundary for studying evidence acquisition within a site. We measure task success across representative large language models (LLMs) and agent harnesses and inspect selected trajectories for acquisition failures. Our analysis shows that agents can reach the right resource yet fail to inspect the views or moments needed to answer the question. These findings point to evidence selection and observation coverage as practical targets for improving search agents and motivate examining acquisition behavior alongside answer quality. We will open-source the evaluation code soon. The benchmark dataset is available at https://huggingface.co/datasets/John1208/InSite-Bench.",
    "published": "2026-12-01T18:59:57Z",
    "updated": "2026-12-01T18:59:57Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.02456"
  },
  {
    "id": "2612.02454",
    "title": "GaussianDiT: 3D Gaussian Scene Generation with Spatial Latent Diffusion",
    "authors": [
      "Runyi Yang",
      "Mengjiao Ma",
      "Letian Shi",
      "Deheng Zhang",
      "Kanzhi Wu",
      "Lei Sun",
      "Luc Van Gool",
      "Ajad Chhatkuli",
      "Danda Pani Paudel"
    ],
    "abstract": "Structured latent diffusion can now generate high fidelity single 3D object Gaussians, while practical scene-level counterparts remain limited in scope and fidelity. We present GaussianDiT, a framework for fast generation of indoor 3D Gaussian scenes via diffusion. We first learn a compact and structured full scene Gaussian encoder by leveraging a pretrained 3DGS foundation model in our generative architecture. We thus construct the GaussianVAE with a hierarchical adaptive decoder that can produce varying number of Gaussian primitives in hierarchically decoded cells. Consequently, the number of latents remains limited, and generation becomes tractable with a single flow transformer. Despite this simple design, we enable several generative applications with improved performance and a large speedup. On a corpus of more than 7,000 indoor scenes, GaussianDiT improves geometric coverage from 40.6% to 64.1% over the autoregressive baseline and yields better completions. Compared to the state-of-the-art GaussianGPT, sampling a scene takes roughly two seconds, which is 458x faster.",
    "published": "2026-12-01T18:59:51Z",
    "updated": "2026-12-01T18:59:51Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.02454"
  },
  {
    "id": "2612.02452",
    "title": "CohereWorld: Reinforcing Spatial and Long-Horizon Consistency in Interactive World Models",
    "authors": [
      "Junyuan Xiao",
      "Yawen Shao",
      "Siyu Ren",
      "Xin Zhou",
      "Jingqi Tian",
      "Cheng Chen",
      "Kepan Nan",
      "Chen Zhao",
      "Zhennan Chen",
      "Zhehan Kan",
      "Yanlin Liu",
      "FengJiao Chen",
      "Xuezhi Cao",
      "Wenming Yang",
      "Dingkang Liang"
    ],
    "abstract": "Interactive video world models often struggle to preserve scene identity and geometry across viewpoint changes and extended exploration. We present CohereWorld, a reinforcement learning post-training framework that introduces two complementary rewards for spatial and long-horizon consistency. The Cross-Action Branch Consistency Reward aligns jointly visible scene content across noise-matched action branches from a shared history, while the Long-Horizon Loop Consistency Reward evaluates scene recovery at pose-matched revisits along closed camera trajectories. Both rewards combine semantic and geometric feedback, with cross-action supervision additionally anchoring information preservation to the last history observation. Together with action-following and visual-quality feedback, they form a three-level reward framework. Stagewise reward training progresses from action-and-quality warm-up to cross-action training and then loop training, with no reward evaluation or optimization at inference. We further introduce CohereBench and the accompanying CohereData to support consistency training and evaluate cross-action scene preservation and single- and repeated-loop consistency over short, medium, and long horizons. Experiments demonstrate leading cross-action and loop consistency on CohereBench and improved subject and background consistency on VBench. Systematic ablations validate the benefits of our consistency rewards and stagewise training.",
    "published": "2026-12-01T18:59:41Z",
    "updated": "2026-12-01T18:59:41Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.02452"
  },
  {
    "id": "2612.02451",
    "title": "Let the Loop Decide: Training-Free Loop-Guided Caching for Looped Diffusion Transformers",
    "authors": [
      "Shangye Song",
      "Yun Sing Koh",
      "Xinyu Zhang"
    ],
    "abstract": "Larger diffusion transformers (DiTs) generate higher-quality images at the cost of many more parameters. Looped DiTs avoid this by running a shared group of blocks several times per sampling step. However, their sampling remains slow, since every step runs the full network, including several passes of the shared blocks. Training-free caching methods typically reuse cached results after a warm-up of full steps fixed for all prompts, but on Looped-DiT, we find that different images need different numbers of warm-up steps, so a fixed warm-up wastes full steps on some images and is insufficient for others. We thus propose $LoopCache$, a training-free caching method that lets the loop decide when caching starts. Its adaptive warm-up monitors the loop update, i.e. the total change made by the loop passes, and ends once this update settles. Compared with the output change monitored by existing methods, the loop update better separates images that need a long warm-up from those that need a short one. After the warm-up, a drift-corrected velocity cache reuses the velocity on the skipped steps, which is more accurate than the commonly reused residual, and at each refresh applies a correction that adds back the displacement these steps missed. Neither component requires extra forward passes. At $3.5\\times$ and $4.8\\times$ speed-ups, LoopCache generates images closer to the full model's than existing caching methods and keeps over 99% of the original average score.",
    "published": "2026-12-01T18:59:37Z",
    "updated": "2026-12-01T18:59:37Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.02451"
  },
  {
    "id": "2612.02450",
    "title": "RoCoCo: Role-Controllable Co-Generation of Video and 3D Motion for Two-Person Interactions",
    "authors": [
      "Maksat Kengeskanov",
      "Nina Konovalova",
      "Ramazan Fazylov",
      "Fabio Pizzati",
      "Ivan Laptev"
    ],
    "abstract": "Animation of human characters and control of humanoid robots both require generative models of interaction. Generated interactions should adhere to input instructions, scene context, social norms and physical plausibility. While recent work has made great progress in human motion generation, generation of interactions remains agnostic to scene context and person-specific instructions. To address this problem, we introduce RoCoCo, a model that jointly generates video and 3D motion for two interacting humans from an image and a caption. Individual prompts specify which human performs each action, while joint processing allows both motions and the video to inform each other. We further improve physical plausibility through post-training based on body contacts and penetration, and reduce motion jitter through smoothing during denoising. Experiments on Inter-X and unseen interactions show improved text alignment and motion quality over motion-only methods and two-stage baselines. Our approach also improves video consistency over the base video model and assigns actions to the intended humans more reliably. We will release code and models.",
    "published": "2026-12-01T18:59:35Z",
    "updated": "2026-12-01T18:59:35Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.02450"
  },
  {
    "id": "2612.02446",
    "title": "WASD: Writing Agents Steer Dreams",
    "authors": [
      "Xi Lin",
      "Zhixu Li",
      "Wenqian Zhang",
      "Zhenghao Ni",
      "Dayong Fang",
      "Jiachen Li"
    ],
    "abstract": "General-purpose agents offer strong spatial and task reasoning but are too slow for closed-loop control; robotic foundation models (RFMs) act at the control rate but struggle in out-of-distribution states. Combining them is a natural choice but requires a lightweight interface for agents to reliably steer the RFM. We introduce Writing Agents Steer Dreams (WASD), which steers a World Action Model (WAM) by selectively rewriting its imagined future. This interface works across WAMs, improving recovery success by 15.3% absolute over the same correction in language. WASD has two variants: WASD-Zero and WASD-Tune. In WASD-Zero, the agent reads and edits predicted futures once before and once during execution, without retraining. On LIBERO-Recover, it raises OpenWAM from 52.2% to 67.0% and Cosmos from 42.7% to 61.4%, matching oracle guidance with over 40 times fewer tokens than an agent harness. However, even with oracle guidance throughout execution, some failures remain unresolved, suggesting that guidance alone cannot compensate for missing specific execution skills. WASD-Tune therefore additionally incorporates automatically generated successful guided rollouts and a small amount of agent-generated skill data into post-training and calibrates the applicability of runtime guidance, reaching a state-of-the-art 71.8% and exceeding naive post-training (50.1%). Real-robot experiments further demonstrate the effectiveness of the approach. Project website: https://wasd-tasl.github.io/ .",
    "published": "2026-12-01T18:59:27Z",
    "updated": "2026-12-01T18:59:27Z",
    "categories": [
      "cs.RO",
      "cs.AI",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.02446"
  },
  {
    "id": "2612.02447",
    "title": "SpatialPaw: Delegating Spatial Reasoning for Fast, Lightweight Training-Free Agents",
    "authors": [
      "Minkyeong Jeon",
      "Seokju Cho",
      "Eunju Yang",
      "Donghwan Shin",
      "Honggyu An",
      "Seojeong Park",
      "Wooseok Jang",
      "Jaewoo Jung",
      "Mungyeom Kim",
      "Min-Hung Chen",
      "Hyunjung Shim",
      "Seungryong Kim"
    ],
    "abstract": "Multi-step spatial agents achieve strong 3D/4D reasoning by planning and writing tool-calling code across turns, yet this iterative loop incurs heavy multi-turn decoding and tool latency even on large models, and struggles on lightweight vision-language models (VLMs) due to unrecovered code errors, repeated perception calls, and misread visual outputs. We propose SpatialPaw, a training-free agentic framework that delegates 3D spatial computation from the VLM to external modules, replacing multi-turn code generation with direct answering from compact text. Given a question, the VLM selects the relevant objects, keyframes, and viewpoint, whose 3D positions and motion are then computed and summarized in a compact text graph. The VLM prefills the video, question, and text graph only once and reuses the resulting KV cache to generate multiple answers in parallel for majority voting, substantially reducing redundant computation and inference latency. Without any training, SpatialPaw generalizes across model families and backbones from 0.8B to 125B. With a 4B backbone, it ranks first across seven benchmarks, outperforming spatially fine-tuned models and training-based agents while running 2.7x-7.1x faster than training-free agents, and at 125B it achieves accuracy competitive with recent multi-step agents while running up to 10.6x faster.",
    "published": "2026-12-01T18:59:27Z",
    "updated": "2026-12-01T18:59:27Z",
    "categories": [
      "cs.CV",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.02447"
  },
  {
    "id": "2612.02445",
    "title": "CoRest: Multi-View Image Restoration with Geometric Guidance",
    "authors": [
      "Yu-Ju Tsai",
      "Lee Hsin-Ying",
      "Ming-Hsuan Yang"
    ],
    "abstract": "Multi-view image collections often contain both sharp and degraded observations of the same scene. Restoring each image independently overlooks details visible in other views, while generative restoration may introduce plausible content that does not match the scene. Using complementary views is challenging because viewpoint changes, partial overlap, and varying image quality make useful reference content difficult to associate with the target. We propose CoRest, a reference-conditioned restoration method that adapts a pretrained video generative model to recover degraded images using same-scene observations. During training, a frozen VGGT encoder associates target and reference regions. We use these associations to retrieve appearance features from the restoration model's conditioning pathway, providing geometric guidance. At inference, CoRest restores targets using reference conditioning, without running VGGT. Restored views become references for subsequent targets, allowing the method to progressively update the available scene evidence. Experiments on DL3DV, ScanNet++, and ETH3D demonstrate strong perceptual restoration, and the restored images also improve consistency with depth predictions from clean images and increase feature-matching support, showing their utility beyond visual appearance. Project page: https://liagm.github.io/CoRest/",
    "published": "2026-12-01T18:59:21Z",
    "updated": "2026-12-01T18:59:21Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.02445"
  },
  {
    "id": "2612.02444",
    "title": "What if ...? Interventional Resimulation of Physical Interactions from Video",
    "authors": [
      "Rui Zhang",
      "Yuming Li",
      "Yingbang Zang",
      "Runwu Shi",
      "Jiahang Cao",
      "Mu Nan",
      "Weijian Mai",
      "Dafei Qin",
      "Taku Komura",
      "Andrew F. Luo"
    ],
    "abstract": "Humans can mentally rewind a physical scene to envision altered outcomes or new viewpoints. Yet existing controllable video models typically steer motion from a static frame or with 2D cues that leave ongoing momentum ambiguous, while physics-based pipelines rely on test-time 3D reconstruction or external simulators. We study physical scene resimulation from video through an end-to-end approach that generates alternative physical outcomes and novel views directly in the video domain. Since real-world ground truth for alternative futures cannot be recorded, we construct a synthetic dataset of video tetrads pairing each dynamic multi-object scene across four settings: the original rollout, a random-time 3D force perturbation, the prior removal of an interacting object, and synchronized novel viewpoints. With this supervision, we propose a framework that couples observed-clip conditioning with explicit control for 3D force intervention and counterfactual object removal, while encoding relative camera poses to re-render full dynamic scenes from new camera views. Extensive benchmarks and human studies demonstrate clear improvements in physical accuracy, counterfactual consistency, and cross-view dynamics, alongside zero-shot generalization to real-world videos. Together, these capabilities provide a video-based interface for exploring alternative outcomes and views of an observed physical scene.",
    "published": "2026-12-01T18:59:17Z",
    "updated": "2026-12-01T18:59:17Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.02444"
  },
  {
    "id": "2612.02443",
    "title": "4DAnything: Generalizable Feed-Forward 4D Reconstruction In-The-Wild",
    "authors": [
      "Nathalie Claire Chang",
      "Yehonathan Litman",
      "Xiaoxuan Ma",
      "Nicolás Ugrinovic",
      "Fernando De la Torre",
      "Kris Kitani",
      "Shubham Tulsiani"
    ],
    "abstract": "We present 4DAnything, a feed-forward generative model that reconstructs complete 4D object geometry, appearance, deformation, and camera-space transformation from casually captured monocular videos. While optimization-based methods can reconstruct dynamic objects from real-world videos, they require costly per-sequence optimization; conversely, feed-forward alternatives enable efficient inference, but learn only from synthetic 4D assets and do not recover the object's camera-space motion, limiting their robustness on real videos. To bridge this gap, 4DAnything adapts a pretrained single-image 3D generative model to video by introducing cross-frame information sharing during generation and decoding to reason about the complete object and its motion, and extends data-driven training to real-world videos reconstructed offline by test-time optimization. First, we preserve the pretrained 3D prior knowledge and reuse the model's self-attention to attend across frames, so that per-frame shape, appearance, and camera-space transformation stay coherent over time and regions visible in one frame inform those occluded in others. Second, the pretrained decoder is adapted to aggregate per-frame latents into a single set of canonical Gaussians and deformations, producing one consistent object with geometry and appearance correspondence across the video. Finally, to learn from diverse real-world data, we run test-time optimization offline to obtain large scale 4D pseudo-ground truth from videos in-the-wild, and use online direct preference optimization to score 4DAnything's own samples, reducing errors inherited from the pseudo-ground truth. Our method demonstrates state-of-the-art reconstruction performance on diverse sequences with complex motion, occlusions, and scene clutter, outperforming prior work on both synthetic and in-the-wild benchmarks. We will publicly release our code, model and data.",
    "published": "2026-12-01T18:59:13Z",
    "updated": "2026-12-01T18:59:13Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.02443"
  },
  {
    "id": "2612.02442",
    "title": "Freehand: The Bitter Lesson Comes to Agent Harnesses",
    "authors": [
      "Zezi Zeng",
      "Yuke Zhao",
      "Muzhao Tian",
      "Yifan Yang",
      "Qi Dai",
      "Bei Liu",
      "Kai Qiu",
      "Bohan Zhuang",
      "Jihua Zhu",
      "Chong Luo"
    ],
    "abstract": "The Bitter Lesson holds that knowledge we build into AI systems helps at first and is eventually outgrown by general methods. We show that this lesson has now come to agent harnesses. Mainstream harnesses decide a great deal on the model's behalf -- prompts prescribe how to approach a task, tool suites and timeouts fix how to act, and threshold compaction decides what to remember -- and every such decision is fixed before the model has seen the task. For weaker models these presets are a crutch; for frontier models they become a cage. We introduce Freehand, a general-purpose harness built on one rule: give the model a shell, its own memory, and a meter -- and let it decide everything else. Across five domains and three frontier model families, Freehand is better, cheaper, and faster at the same time. It outscores the first-party harness of every model (Codex, Claude Code, and Gemini CLI) in all 11 settings, by 5.1 points on average at 49% lower cost, and runs fastest on average: in a controlled side-by-side rerun, each of the other harnesses takes 17-62% longer. It also outperforms OpenCode, Pi, DeepSeek Harness, and a bash-only harness that still fixes its workflow and timeouts, while with lower-tier models the first-party harnesses win again. As models grow stronger, the best harness is the one that decides the least. Code: https://github.com/microsoft/FreeHand",
    "published": "2026-12-01T18:59:11Z",
    "updated": "2026-12-01T18:59:11Z",
    "categories": [
      "cs.AI",
      "cs.CL",
      "cs.SE"
    ],
    "url": "https://arxiv.org/abs/2612.02442"
  },
  {
    "id": "2612.01326",
    "title": "Infusing Visuophysical Object-World Properties into Generalized Feature Extraction Image Encoders",
    "authors": [
      "Paul Koch",
      "Jörg Krüger"
    ],
    "abstract": "Pretrained vision encoders excel at semantic discrimination but systematically lack physically grounded object representations: metric depth, complete 3D shape including occluded geometry, and object-level properties such as center of mass are absent from their latent spaces because these concepts were never part of their training objective. Motivated by WYSIATI (What You See Is All There Is), we investigate whether dedicated property supervision can make such information deliberately more accessible to downstream models to guide model decision making and increase performance and robustness. We introduce infusion learning, a modular pretraining paradigm that attaches a hierarchical Deformable DETR encoder-decoder to a frozen RGBD backbone and trains it via dedicated geometric objectives to extract per-instance visuophysical properties (visually inferable physical properties): 3D position, scale, visibility, surface point cloud, and volume. On zero-shot GraspNet evaluation, object tokens increase grasp-pose Close\\% from $3.98\\% \\to 6.11\\%$, a gain of $2.13\\,$pp. With the encoder stack frozen, only policy heads trained supervised on ManiSkill demonstrations achieve a mean success rate of $38.28\\%$ across three reported tasks, a $20.95\\,$pp gain compared with $17.33\\%$ for the DINOv2-RGB baseline. Our ablation signals that the geometric scaffold provided by the object-property head is correlated with zero-shot transfer improvement, while leaving in-distribution performance unchanged.",
    "published": "2026-12-01T09:07:40Z",
    "updated": "2026-12-01T09:07:40Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.01326"
  },
  {
    "id": "2612.01323",
    "title": "Revisiting Self-Attention via Tailored Late-Interaction for Basket Completion: Modeling Product Complementarity and Purchase Intent in Retail",
    "authors": [
      "Vincent Auriau",
      "Micha{ë}l Teboul",
      "Martin Mo{\\vz}ina",
      "Emmanuel Malherbe"
    ],
    "abstract": "In large-scale retail environments involving thousands of products, understanding how products are purchased, in particular if and how they interact together -- through complementarity or substitution -- is critical for assortment optimization, promotion planning, and store layout design. While online and offline transaction logs contain rich implicit signals of consumer behavior, effectively modeling an unordered basket of products remains a challenge due to nested purchase intents and high-dimensional product spaces. In this paper, we propose a novel architecture for basket completion that combines self-attention with a custom loss inspired by late-interaction. Our approach explicitly disentangles distinct purchase intents within a single basket, and does not impose an artificial sequence order. We introduce a tailored architecture, training scheme, and scoring function designed specifically for the set-based structure of transaction data, yielding a model that is both computationally efficient and highly interpretable. Extensive evaluations demonstrate that our method achieves state-of-the-art predictive performance on the basket completion task across multiple public benchmarks and a large-scale proprietary retail dataset from Fortenova Group, one of the leading retail company in Southeast Europe. Furthermore, we provide detailed architectural ablations and show how our learned representations can be interpreted to extract meaningful product clusters, popularity dynamics, and cross-product interactions.",
    "published": "2026-12-01T09:06:28Z",
    "updated": "2026-12-01T09:06:28Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.01323"
  },
  {
    "id": "2612.01321",
    "title": "AngleDrone: Benchmarking Full-Range Viewpoint Robustness in UAV Optical Object Detection",
    "authors": [
      "Xianping Ma",
      "Yukun Li",
      "Kunlin Wu",
      "Shan Su",
      "Chao Peng",
      "Xiaokang Zhang",
      "Qing Zhu",
      "Yuanxin Ye"
    ],
    "abstract": "Object detection benchmarks for unmanned aerial vehicles (UAVs) cover limited viewing angles, making it difficult to assess how detectors perform across viewpoints. We present AngleDrone, a benchmark for optical detection of traffic objects across pitch angles from $0^\\circ$ to $90^\\circ$. AngleDrone integrates seven subsets from six public datasets and harmonizes their annotations into eight object categories. It contains 99,271 images and 2,198,848 annotated instances across four viewpoint domains: grazing, low-oblique, high-oblique, and near-nadir. We evaluate thirteen real-time detectors, including YOLO and RT-DETR models. Detection performance varies substantially across viewpoint domains, with accuracy increasing toward nadir for cars and decreasing for pedestrians and cyclists. To examine how geometry relates to these patterns, we compute the normalized projected silhouette area (NPSA) of representative 3D models for the three categories. NPSA measures the orthographic silhouette area at a given view relative to the largest silhouette area of the same model over the sampled views. The resulting profiles follow the overall direction of the corresponding detection trends. AngleDrone provides a protocol for evaluating detector performance across the full pitch-angle range and examining how viewpoint sensitivity varies by category.",
    "published": "2026-12-01T09:04:03Z",
    "updated": "2026-12-01T09:04:03Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.01321"
  },
  {
    "id": "2612.01308",
    "title": "ESAR: How Entropy-Based Methods can improve Hallucination Detection in LLMs",
    "authors": [
      "Jasko Miebs",
      "Falko Baustian"
    ],
    "abstract": "Despite their strong performance across a wide range of tasks, Large Language Models (LLMs) are prone to hallucinations, i.e., plausible-sounding but incorrect outputs. Uncertainty Quantification aims to detect hallucinations by estimating the model's uncertainty in its generation. There exists a variety of methods in uncertainty quantification for LLMs, ranging from methods that require only a single generation to multi-round scores that examine variety over multiple outputs. Many methods are based on either the log-probabilities or the entropy values of the generated probability distributions for each token position. A mathematical analysis of these quantities shows the advantages of entropy methods. We therefore propose the entropy-based single-round score TESAR and its multi-round extension ESAR. We compare our methods with state-of-the-art uncertainty scores and demonstrate that the performance of the considered methods is highly scenario-specific.",
    "published": "2026-12-01T09:01:10Z",
    "updated": "2026-12-01T09:01:10Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.01308"
  },
  {
    "id": "2612.01304",
    "title": "Hybridizing Large Language Models and Ontologies for the Automated Generation of XR Learning Scenarios",
    "authors": [
      "Gabrielle Caneval",
      "Alex Gabriel"
    ],
    "abstract": "The growing adoption of eXtended Reality (XR) in the field of training has sparked interest in automating the creation of pedagogically grounded, semantically structured learning scenarios in order to overcome the technical limitations of users who do not have programming skills. As existing authoring tools often fall short of meeting the needs of educators, however the emergence of generative Artificial Intelligence (GenAI), when combined with structured data such as knowledge graphs and ontologies, offers a promising path toward the automated generation of XR learning scenarios prior to activity implementation. To investigate how this process can be conducted effectively, this study explores the hybridization of Large Language Models (LLMs) and ontologies as a means to automatically generate knowledge graphs tailored to XR training use cases. We compare three approaches, prompt engineering, retrieval-augmented generation, and fine-tuning, using structured prompts about the description of the learning context and a brief description of the output expectation. The generated ontologies are evaluated qualitatively (based on domain-specific modeling criteria). The results suggest retrieval-augmented generation improves semantic fidelity and structural coherence, with implications for AI-assisted authoring tools in immersive learning environments.",
    "published": "2026-12-01T08:59:34Z",
    "updated": "2026-12-01T08:59:34Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.01304"
  },
  {
    "id": "2612.01299",
    "title": "4K4World: Photorealistic Feed-Forward 3D Gaussian Splatting at 4K Resolution",
    "authors": [
      "Weiyi Xue",
      "Jialiang Chen",
      "Jiahao Lu",
      "Yuanhao Su",
      "Siqi Li",
      "Yulou Liu",
      "Yiheng Zhang",
      "Wenhao Hong",
      "Yi Wei",
      "Siwei Liu",
      "Sirui Han",
      "Haiping Wang",
      "Yuan Liu"
    ],
    "abstract": "Feed-forward 3D Gaussian Splatting enables fast novel view synthesis, but scaling to a high resolution, like 4K or 2K, remains costly in memory and computation. We present 4K4World, a framework that reconstructs a 3D Gaussian scene for 4K novel-view rendering from fewer than 10 forward-facing 4K images in approximately 2 seconds. We first fuse multi-view observations in a sparse, non-uniform frustum voxel grid, reducing cross-view redundancy while allocating finer cells nearby and coarser cells farther away. We then progressively incorporate 2K and 4K image features into the fixed grid to update the Gaussian prediction and recover fine detail. Finally, a learned refiner uses differences between renderings and input images to update voxel features and correct the Gaussians. Trained only on DL3DV, 4K4World outperforms feed-forward and per-scene optimization baselines in novel-view synthesis quality across six real and synthetic datasets covering indoor and outdoor scenes.",
    "published": "2026-12-01T08:57:23Z",
    "updated": "2026-12-01T08:57:23Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.01299"
  },
  {
    "id": "2612.01298",
    "title": "Consecutive Action Chunks Generation for Vision-Language-Action Models",
    "authors": [
      "Xiaojie Zhang",
      "Qichen Tan",
      "Jinghao Zhou",
      "Pengfei Zhang",
      "Ziyi Liu",
      "Zhijun Li"
    ],
    "abstract": "Vision-language-action (VLA) models widely adopt action chunking to capture temporal dependencies in action sequences. However, continuity within individual action chunks does not guarantee continuity between successive chunks. Conditioned on the same multimodal context, the action expert can generate different action chunks. At successive replanning steps, resampling may produce action chunks that are incompatible with the ongoing motion, introducing abrupt transitions at chunk boundaries and potentially leading to task failure. To address this issue, we introduce an Attention-based Dispersion Predictor (ADP) and a History-conditioned Reference Predictor (HRP) for selective history guidance. We find that attention patterns in selected heads of the action expert can predict the dispersion of action chunks sampled under the same multimodal context. ADP estimates this dispersion from a single ordinary inference. When predicted dispersion is high, HRP predicts a reference chunk conditioned on the current context and execution history. We select the closest match from multiple VLA-generated action chunks to improve cross-chunk continuity. Our method improves the average success rate of the $π_{0.5}$ baseline from 97.2% to 98.4% across the four LIBERO suites. On two real-world manipulation tasks, it increases the average success rate from 60% to 78%.",
    "published": "2026-12-01T08:57:01Z",
    "updated": "2026-12-01T08:57:01Z",
    "categories": [
      "cs.CV",
      "cs.RO"
    ],
    "url": "https://arxiv.org/abs/2612.01298"
  },
  {
    "id": "2612.01295",
    "title": "Recall Before Glimpse: A Memory-based Device-Cloud Collaborative System for Online Video Understanding on Mobile Devices",
    "authors": [
      "Yihe Weng",
      "Xichong Zhang",
      "Yin Xu",
      "He Sun",
      "Luyao Gao",
      "Mingjun Xiao"
    ],
    "abstract": "Video Large Language Models (VideoLLMs) have demonstrated strong capabilities in online video understanding tasks and are increasingly deployed in mobile web applications. Existing edge-cloud collaborative systems select and upload query-relevant frames to cloud servers instead of transmitting the entire video stream upon query arrival. However, when deployed on mobile devices, these systems suffer severe performance degradation because they indiscriminately upload selected frames for every query over constrained uplink bandwidth. To address this challenge, this paper proposes Muse, a memory-based device-cloud collaborative system for efficient online video understanding. Muse continuously maintains a compact cloud memory of query-irrelevant visual tokens. For each query, Muse first attempts to generate a response from the cloud memory and only selects and uploads additional frames from the mobile device when necessary. To realize this design, Muse introduces a memory-conditioned entropy-based routing mechanism to balance accuracy and end-to-end latency and a memory-guided online Determinantal Point Process (DPP)-based frame selection mechanism to improve accuracy within a limited system cost. Our evaluation shows that Muse achieves a 1.42-1.86x speedup in end-to-end latency and a 2.01%-6.20% accuracy improvement over state-of-the-art edge-cloud collaborative baselines.",
    "published": "2026-12-01T08:54:41Z",
    "updated": "2026-12-01T08:54:41Z",
    "categories": [
      "cs.MM",
      "cs.AI",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.01295"
  },
  {
    "id": "2612.01293",
    "title": "Causality-Adjusted Data Augmentation for Domain Continual Medical Image Segmentation",
    "authors": [
      "Zhanshi Zhu",
      "Qing Dong",
      "Gongning Luo",
      "Wei Wang",
      "Suyu Dong",
      "Kuanquan Wang",
      "Ye Tian",
      "Guohua Wang",
      "Shuo Li"
    ],
    "abstract": "In domain continual medical image segmentation, distillation-based methods mitigate catastrophic forgetting by continuously reviewing old knowledge. However, these approaches often exhibit biases towards both new and old knowledge simultaneously due to confounding factors, which can undermine segmentation performance. To address these biases, we propose the Causality-Adjusted Data Augmentation (CauAug) framework, introducing a novel causal intervention strategy called the Texture-Domain Adjustment Hybrid-Scheme (TDAHS) alongside two causality-targeted data augmentation approaches: the Cross Kernel Network (CKNet) and the Fourier Transformer Generator (FTGen). (1) TDAHS establishes a domain-continual causal model that accounts for two types of knowledge biases by identifying irrelevant local textures (L) and domain-specific features (D) as confounders. It introduces a hybrid causal intervention that combines traditional confounder elimination with a proposed replacement approach to better adapt to domain shifts, thereby promoting causal segmentation. (2) CKNet eliminates confounder L to reduce biases in new knowledge absorption. It decreases reliance on local textures in input images, forcing the model to focus on relevant anatomical structures and thus improving generalization. (3) FTGen causally intervenes on confounder D by selectively replacing it to alleviate biases that impact old knowledge retention. It restores domain-specific features in images, aiding in the comprehensive distillation of old knowledge. Our experiments show that CauAug significantly mitigates catastrophic forgetting and surpasses existing methods in various medical image segmentation tasks. The source code is publicly available at: https://github.com/PerceptionComputingLab/CauAug_DCMIS .",
    "published": "2026-12-01T08:54:15Z",
    "updated": "2026-12-01T08:54:15Z",
    "categories": [
      "cs.CV",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.01293"
  },
  {
    "id": "2612.01292",
    "title": "TKRL: Targeted Knowledge Rectification Learning Against Teacher-Originated Defects in Domain Continual Segmentation",
    "authors": [
      "Zhanshi Zhu",
      "Wenjian Gu",
      "Xiangyu Li",
      "Qince Li",
      "Yongfeng Yuan",
      "Wei Wang",
      "Kuanquan Wang",
      "Suyu Dong",
      "Shuo Li"
    ],
    "abstract": "Knowledge distillation can mitigate catastrophic forgetting in domain continual segmentation by transferring knowledge from the older model to the newer model. However, existing distillation-based methods primarily emphasize knowledge retention while overlooking inherent defects in the older teacher models. As a result, these teacher-originated defects, such as knowledge gaps or biases, are propagated and exacerbate forgetting. To address this challenge, we propose a Targeted Knowledge Rectification Learning framework (TKRL) to probe and correct teacher-originated defects. TKRL consists of two modules: 1) Probe-augmented Class Distillation, which generates gradient-driven probes to uncover underrepresented features in the older model, thereby bridging knowledge gaps by distilling hidden information into the new model; 2) Variance-guided Masked Autoencoder, which selectively masks and reconstructs critical high-uncertainty patches across multi-level semantic regions, thereby correcting biases inherited from the older model. Our experimental results show that TKRL effectively rectifies knowledge gaps and biases, thereby mitigating catastrophic forgetting and enhancing performance in domain continual segmentation.The source code is publicly available at: https://github.com/PerceptionComputingLab/TKRL_DCMIS .",
    "published": "2026-12-01T08:53:48Z",
    "updated": "2026-12-01T08:53:48Z",
    "categories": [
      "cs.CV",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.01292"
  },
  {
    "id": "2612.01291",
    "title": "Beyond a Single Score: No-reference Multi-dimensional Geometric Quality Assessment of Denoised Point Clouds",
    "authors": [
      "Yanke Li",
      "Haoran Xu",
      "Weiqing Li",
      "Zhiyong Su"
    ],
    "abstract": "Point cloud denoising aims to suppress noise and outliers while preserving the underlying geometric structure. However, whether in a full-reference or no-reference manner, existing geometric quality assessment methods for denoised point clouds predominantly rely on a single overall metric. Consequently, they fail to pinpoint specific geometric defects in denoised point clouds, offering limited guidance for the design and optimization of denoising algorithms. In this paper, we argue that the geometric quality of denoised point clouds should be assessed across four complementary dimensions: cleanliness, structural fidelity, surface fidelity, and sampling regularity. Accordingly, we first employ a multimodal large language model (MLLM) to construct a multi-dimensional geometric quality assessment dataset (MDG-Set) for denoised point clouds, which contains four-dimensional quality scores, a summary quality score, and textual rationales for geometric defects. Then, we propose a multi-dimensional geometric quality assessment network MDGQA-Net to evaluate geometric quality of denoised point clouds across the four dimensions, without requiring clean ground-truth. Furthermore, to help MDGQA-Net learn richer geometric quality representations, we introduce a MLLM-assisted multimodal teacher (MAMT) that integrates 3D point clouds, 2D projections, and textual rationales to guide the MDGQA-Net through feature and score distillation. Moving beyond existing single-score evaluation metrics, our framework offers a no-reference and interpretable paradigm for fine-grained geometric quality assessment of denoised point clouds.",
    "published": "2026-12-01T08:53:34Z",
    "updated": "2026-12-01T08:53:34Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.01291"
  },
  {
    "id": "2612.01277",
    "title": "The Price of Imperfect Process Rewards: Bias Floors and Finite-Budget Reversals",
    "authors": [
      "Yunhe Li",
      "Yuke Wang",
      "Mengzhe Ruan",
      "Hao Shi",
      "Congliang Chen",
      "Linqi Song"
    ],
    "abstract": "A learned process reward model (PRM) provides feedback at each step, whereas its reward estimates may be inaccurate, which can lead to suboptimal policies. We compare policy learning from a fixed PRM with learning from unbiased outcome feedback under the same downstream rollout budget. On task families where the PRM preserves most preferences, we establish a reversal through matching bounds: process feedback has lower minimax regret at small positive budgets, while outcome feedback has lower minimax regret at large budgets. With an unknown transition model, the minimax regret of the process learner decreases toward an exact bias floor. Our lower bound accounts for the transition estimation error, establishing the reversal even when actions have an arbitrarily small effect on transition probabilities. In the known-transition family, for trajectories of $H$ steps, the crossover budget scales as $Θ(H^2/b^2)$ for the largest process regret $b$ over a range of per-stage reward gap. For finite tabular MDPs with compact convex occupancy sets, we give exact bounds on the loss in cumulative true reward under policy comparisons with a specified tolerance in PRM value. These bounds account for potential shaping and reward scale, and policy constraints can make these class-specific certificates arbitrarily smaller than the corresponding global STARC guarantees. For a weighted combination of process and outcome rewards, the bias term in the regret bound is proportional to the PRM weight. Our tabular experiments vary PRM accuracy at a fixed true reward, examining how horizon length and transition estimation affect policy regret.",
    "published": "2026-12-01T08:41:28Z",
    "updated": "2026-12-01T08:41:28Z",
    "categories": [
      "cs.LG",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.01277"
  },
  {
    "id": "2612.00077",
    "title": "PureLoRA+: Rethinking Joint Training for Multimodal Continual Instruction Tuning",
    "authors": [
      "Huiyu Yi",
      "Bogang Zhang",
      "Yongqi Xu",
      "Zhiming Xu",
      "Dunwei Tu",
      "Baile Xu",
      "Furao Shen"
    ],
    "abstract": "Full-data joint training is commonly regarded as a performance upper bound for multimodal continual instruction tuning (MCIT). We revisit this view by comparing a shared adapter, jointly trained experts, and independently trained experts under the same LoRA parameter budget. Surprisingly, the simple PureLoRA baseline can outperform joint training by learning task-specific adaptations separately and combining experts through soft routing only at inference. Through update interventions and training trajectories, we reveal two costs of joint optimization: cross-task update interference and asynchronous learning progress. Fixed-pool routing comparisons further show that expert matching and weight allocation jointly affect generation quality. These findings motivate PureLoRA+, which improves how independently learned experts are retained and composed. Expert Checkpoint Selection retains a suitable state for each task based on validation generation quality. Whitened Prototype Matching estimates within-task covariance to improve prototype matching. Routing Scale Calibration solves a one-dimensional convex problem to calibrate the concentration of expert weights. The two routing components share a compact frozen-feature buffer; calibration requires neither raw-image replay nor generative-model forward passes. On the 34-task FLEX benchmark, PureLoRA+ achieves a MacroScore of 59.80, exceeding one- and three-epoch PureLoRA by 5.21 and 1.90 points, respectively. UCIT and TriGap show limited routing gains under near-saturated expert matching. The routing components also improve SAME and DISCO with little additional computation or storage.",
    "published": "2026-11-30T08:55:04Z",
    "updated": "2026-11-30T08:55:04Z",
    "categories": [
      "cs.LG",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.00077"
  },
  {
    "id": "2611.40707",
    "title": "OPAL: Optimizing Proofs at Library Scale via Metric-Driven Coding Agents",
    "authors": [
      "Chengwu Liu",
      "Zijin Feng",
      "Ye Yuan",
      "Yifang Qin",
      "Botao Li",
      "Jiaxuan Xie",
      "Siqi Li",
      "Pu Suo",
      "Haoli Bai",
      "Yichun Yin",
      "Lifeng Shang",
      "Ming Zhang"
    ],
    "abstract": "Driven by rapid progress in autoformalization and automated theorem proving, formal mathematics is scaling up: mathematicians, often with AI assistance, advance large formalization projects around Lean blueprints, which tightly link a LaTeX proof plan to the Lean codebase. As mathlib and proof automation evolve, finished proofs accumulate optimization opportunities. Yet even in the mature mathlib library, 41% of commits add no new mathematics but improve existing proofs (shortening, deduplication, faster compilation), and 62% of these span multiple files, beyond the reach of theorem-level methods. We introduce OPAL, the first repository-level, metric-driven proof-optimization task, where an agent freely refactors a blueprint repository toward repository-level objectives. We instantiate OPAL with six metrics grounded in empirically mined human maintenance tendencies, including proof length, import closure, mathlib duplication, and elaboration cost. Optimizing these metrics freely, however, invites reward hacking, such as deleting a theorem to shorten the code, so evaluation needs a contract on what must stay intact. Our key observation is that blueprint structure itself supplies this contract: \\lean{} links pin down which theorems constitute a project's final targets (5-19% of all declarations), whose statements must be preserved, while the remaining 81-95% of auxiliary code may be freely refactored. We implement this contract as an executable semantic-preservation checker. Building on it, we release OPAL-Bench, comprising 162 task instances from 18 real-world Lean blueprint projects, together with a sandboxed agent harness. Experiments show that coding agents can deliver genuine optimization gains beyond the level of single human commits, while ablations show that with the contract absent from the agent's world nearly half of accepted improvements do not survive semantic verification.",
    "published": "2026-11-30T08:53:20Z",
    "updated": "2026-12-01T15:08:49Z",
    "categories": [
      "cs.AI",
      "cs.LO"
    ],
    "url": "https://arxiv.org/abs/2611.40707"
  },
  {
    "id": "2611.40705",
    "title": "VLA$^3$: Towards Native Spatial Super-Sensing in Vision Language Action Model",
    "authors": [
      "Ziyang Liu",
      "Jamie Tang",
      "Yongyao Jiang",
      "Tian Lan",
      "Hongbin Xu",
      "Yanzhao Yu",
      "Sheng Chen",
      "Peiyu He",
      "Xue Xu",
      "Yuanfei Luo",
      "Xueqian Wang",
      "Yangang Zhang",
      "Hang Li"
    ],
    "abstract": "Built upon remarkable advances in large language models (LLM) and vision-language models (VLM), vision-language-action (VLA) models have emerged as a central research paradigm, inheriting extensive visual-language knowledge to enhance robotic generalization. However, their reliance on pure 2D data inherently constrains spatial reasoning for the 3D physical world, leading to insufficient spatial understanding that hinders dexterous fine-grained manipulation in complex environments. Existing solutions (using raw 3D data, auxiliary geometric models, or text-based 3D reasoning data) remain constrained by data scarcity, architectural and feature misalignment, or limited transfer to real-world interaction. In this work, we present VLA$^3$, a minimally invasive VLA model that achieves native spatial supersensing. Departing from intricate architectural engineering with dedicated designs, we unlock the inherent geometric potential of a standard mixture-of-transformer VLA backbone via lightweight extensions: an understanding expert for unified multimodal perception and geometric reasoning, and an action expert for continuous robot manipulation. The model is jointly optimized under a unified single-stage multi-task paradigm with three complementary objectives: multimodal semantic understanding, metric-space dense geometric reconstruction, and continuous robotic action generation. Comprehensive experiments across three core dimensions validate the effectiveness of VLA$^3$: it obtains competitive dense reconstruction results compared to specialized geometric models, and delivers notable improvements in real-robot manipulation success rates over VLA baselines, while retaining strong general multimodal reasoning capabilities.",
    "published": "2026-11-30T08:51:56Z",
    "updated": "2026-11-30T08:51:56Z",
    "categories": [
      "cs.CV",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2611.40705"
  },
  {
    "id": "2611.40701",
    "title": "MedFork: A Protocol for Evaluating Active Multimodal Verification in Clinical Consultations",
    "authors": [
      "Zhihao Tang"
    ],
    "abstract": "In a multimodal clinical consultation, a model may need to identify and verify an unreliable history item or report field before reaching a diagnosis. Evaluation with only a final diagnosis can miss whether the model requested the evidence that resolved the flaw. MedFork specifies an evaluation protocol that branches consultations from the same dialogue and simulator state. A controlled flaw is introduced into a known field, and verified evidence is delivered on a fixed schedule, released after a qualifying question, or kept unavailable. The protocol records recognition, verification requests, actual evidence release, and diagnostic responses. Paired replay compares a targeted verification query with an unmodified continuation from the same pre-error state. A hand-worked case illustrates how to apply the rules and interpret their outputs. The contribution is the protocol and its scoring definitions. Empirical validation of the simulator and model behavior remains open.",
    "published": "2026-11-30T08:46:07Z",
    "updated": "2026-11-30T08:46:07Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2611.40701"
  },
  {
    "id": "2611.40700",
    "title": "AGIBenchmark: Evaluating General-Purpose AI Agents in Dynamic Stateful Environments",
    "authors": [
      "Genliang Zhu",
      "Ziyuan Wang",
      "Xiaobo Chen",
      "Chu Wang"
    ],
    "abstract": "Stateful AI agents must complete tasks despite revised information and uncertain operation outcomes. AGIBenchmark evaluates these capabilities on twenty-four original synthetic task families in eight scenario groups spanning daily, enterprise, and technical requests. Every configuration receives the same tasks and tools. C0 supplies final information from the start; C1 delivers an explicit correction while preserving the same final obligations. In twelve state-changing families, C2 returns an ambiguous operation status in two hidden worlds: the operation either took effect or did not. Task-specific scorers evaluate final-state goal completion, applicable process constraints, and reported evidence. Fifteen open-weight models run through the official OpenHands Software Agent SDK with Ollama inference and vendor-default reasoning under a frozen resource contract, yielding 72 episodes per configuration and 1,080 overall. A separately implemented scorer reconstructed every goal outcome; task-card adjudication revised three evidence outcomes. Under C0, two configurations completed 22 of the 24 tasks, while three completed none. Across 360 configuration--task pairs, C1 produced 52 success-to-failure and 20 failure-to-success transitions. An exploratory C2 breakdown found 67 completions in 180 committed-world episodes and 14 in 180 uncommitted-world episodes, compared with 70 in 180 matched C0 episodes. Post-hoc operation-matched analysis found neither a successful target-covering state query nor a successful related retry in 0 of 310 triggered episodes. The benchmark separates ordinary completion, correction handling, and outcome verification, with exact task-level outcomes and documented configuration differences.",
    "published": "2026-11-30T08:45:47Z",
    "updated": "2026-11-30T08:45:47Z",
    "categories": [
      "cs.AI",
      "cs.CL"
    ],
    "url": "https://arxiv.org/abs/2611.40700"
  },
  {
    "id": "2611.40699",
    "title": "EZCAM: Data, Benchmark, and Policy for Embodied Photography",
    "authors": [
      "Guanzhou Lan",
      "Xukun Qin",
      "Pingrui Zhang",
      "Yuqi Yang",
      "Zhigang Wang",
      "Bin Zhao"
    ],
    "abstract": "Photography represents one of the largest consumer markets worldwide. However, capturing compelling photographs has long relied on human judgment to actively adjust 3D viewpoints and framing, giving rise to professional photographers. We introduce Embodied Photography, which delegates this decision-making processtoAI:anagentobservesego-centricRGBviewsandexecutescontinuous6-DoFactionsin3Dspacetoseek stronger compositions. Lacking interactive testbeds and aligned trajectory data, prior work relies on 2D edits, open-loop generation, or per-scene search rather than generalizable 3D policies. We build EZCAM: (1) Data: Automated curation and graph search across Internet videos, game engines, and 3D Gaussian Splatting (3DGS) yield 443,811 score-ascending records (347,111 Internet clips, 61,000 game, and 35,700 3DGS trajectories) pairing RGB streams with 6-DoF motions. (2) Benchmark: A 49-scene 3DGS interactive benchmark enables free 6-DoF capture under continuous-path 3D collision checking and unified step budgets. (3) Policy and Insights: We train EZCAM-Policy, a flow-matching Diffusion Transformer with an aesthetic-pretrained encoder and score conditioning that predicts 32-step 6-DoF action chunks for closed-loop control with dynamic onboard top-K shutter selection. Its design reflects two insights: (i) intermediate transitions have locally non-monotonic aesthetics, making long-horizon chunk prediction essential; and (ii) aesthetic pretraining and score features supply compositional priors absent in navigation backbones. EZCAM-Policy outperforms baselines across unseen aesthetic scorers on our benchmark, wins 93.8% of 1,590 blinded human preferences (N= 106) over per-scene best baselines, and transfers zero-shot to live game engines and a DJI Matrice 30T drone with NVIDIA Orin NX.",
    "published": "2026-11-30T08:45:26Z",
    "updated": "2026-11-30T08:45:26Z",
    "categories": [
      "cs.CV",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2611.40699"
  },
  {
    "id": "2611.40694",
    "title": "OPSD-Erase: On-Policy Concept Erasure for Text-to-Image Generative Models",
    "authors": [
      "Yunfei Zheng",
      "Dandan Zheng",
      "Laurence T. Yang",
      "Shenghao Liu",
      "Xiaoxuan Fan",
      "Xianjun Deng"
    ],
    "abstract": "Open-weight text-to-image models can generate high-quality images from natural language prompts, but they can also be induced to produce unsafe content, creating substantial risks in open deployment. Existing defenses are insufficient for two reasons. External detection modules and inference-time guidance can be removed once the weights are released. More durable weight-editing methods, including closed-form editing and existing fine-tuning-based erasure, are typically trained on states that differ from those visited by the edited model during sampling, creating a training-inference inconsistency that leaves concept erasure incomplete. We address this problem by viewing text-to-image generation as a unified reverse process and defining concept erasure as alignment of the one-step reverse update on the states visited during sampling. We propose OPSD-Erase, an on-policy framework that trains on student-visited states, uses a frozen reference model to provide safe one-step targets, and uses anchor conditions to preserve benign generation behavior. A probe on the sampling trajectory reveals two mismatch patterns: under off-policy fixed-data supervision, update error grows as the rollout leaves the training support; more generally, non-on-policy methods retain substantial residual mismatch across visited states. In contrast, OPSD-Erase keeps the one-step reverse update aligned on the states it visits. Experiments on SD1.4 and Z-Image show that OPSD-Erase more reliably suppresses unsafe concept realization while preserving benign utility, and that this safety behavior remains robust under wording shift, multi-concept erasure, and sequential erasure.",
    "published": "2026-11-30T08:42:34Z",
    "updated": "2026-11-30T08:42:34Z",
    "categories": [
      "cs.CV",
      "cs.CR",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2611.40694"
  },
  {
    "id": "2611.40692",
    "title": "SceneWright: Benchmarking Coding Agents on Multi-View Procedural 3D Modeling of Outdoor Scenes",
    "authors": [
      "Yuning Zhang",
      "Haotian Chen",
      "Yangmiao Zhang",
      "Tiexin Li",
      "Yuanbin Zhu",
      "Xiaosong Gao",
      "Binxuan Hu",
      "Linxi Yu",
      "Weikai Huang",
      "Xinke Li"
    ],
    "abstract": "Can a coding agent reconstruct an outdoor scene in code from calibrated views? We study multi-view procedural 3D modeling, in which an agent writes Blender code to build class-labeled entities in the metric frame of posed cameras. Existing evaluations fall short in this setting: scoring 2D rendered views can hide flawed 3D geometry, while aligning predicted meshes to ground truth leaves pose and scale untested. We introduce SceneWright, a benchmark of 50 script-built outdoor scenes paired with exact Blender ground truth. Each scene is posed as both a sparse-view image task and a dense survey-video task, for 100 tasks in total. Submitted scenes are scored directly against ground truth across four dimensions: layout, semantic composition, and geometric and visual fidelity. We test 11 models, each under its vendor CLI and under OpenCode, for 22 configurations. Our results show that the underlying model largely dictates the performance tier, while the effect of the agent harness varies from model to model, and higher token spend does not translate to better reconstructions. Agents differ far more in metric structure than in surface appearance, and under the current interface they gain little from a dense survey video over sparse views, using under 1% of its frames. Finally, turning the inspection, iterative refinement, and photogrammetric practices of top-performing agents into harness skills lifts two weaker models without weight updates, pointing to the harness as a lever worth exploring.",
    "published": "2026-11-30T08:39:45Z",
    "updated": "2026-11-30T08:39:45Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2611.40692"
  },
  {
    "id": "2611.40691",
    "title": "When Instructions Change: Lifecycle-Aware State Tracking for Multi-turn Instruction Following",
    "authors": [
      "Lin Yang"
    ],
    "abstract": "In long multi-turn interactions, instructions rarely stay fixed: users add, override and revoke constraints, declare local exceptions, make requirements conditional, and let others lapse when their scope ends. What a model should do at a given turn therefore depends on which instructions are still in force, and prior evidence suggests that models fail here mainly by losing track of that, rather than by arbitrating conflicts badly. We propose StateIF, which treats every instruction as an object with a lifecycle. Its core is the Instruction State Machine (ISM), in which a small set of discourse actions moves an instruction between six states, among them ACTIVE, SUPERSEDED and REVOKED. On this basis we (i) synthesize dialogues whose instructions keep changing with three agents, one of which maintains and re-reviews the state and labels every turn with it; (ii) cold-start the model to write the current state at the start of its reasoning; and (iii) train with rewards that score the answer against that state and the reasoning against the reference state. Across the Qwen3 series, StateIF improves over the base models on all five public benchmarks we test, by 6.4, 10.3 and 12.7 points on average at 4B, 8B and 32B, and the gains are consistently larger on the multi-turn benchmarks than on the single-turn ones.",
    "published": "2026-11-30T08:39:33Z",
    "updated": "2026-11-30T08:39:33Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2611.40691"
  },
  {
    "id": "2611.40685",
    "title": "IDSet-3D: Benchmarking 3D Reconstruction against What the Views Determine",
    "authors": [
      "Jialang Liu",
      "Tianfang Tong",
      "Yingmei Wei",
      "Yanming Guo"
    ],
    "abstract": "In sparse aerial reconstruction, novel viewpoints reveal surfaces that none of the input cameras observed. Their depths remain ambiguous, but predictions can still contradict the input evidence. Standard depth thresholds can accept predictions that place a surface in space an input camera sees through, and visibility masks can omit the same errors when the true surface is hidden. We propose IDSet-3D, a benchmark that evaluates novel-view depth against a set-valued reference derived from exact, posed input-view depth maps. The benchmark comprises 138 synthetic MatrixCity windows with eight input images each. For each query ray, the reference specifies which first-hit depths the input evidence rules out, exposing contradictions even where the true endpoint is unobserved. On the primary test block, six of seven counted models place more than 10% of their answers on visibility-masked rays in certified free space at the median query, and 81-92% of these violations still pass the standard depth threshold ($δ_1$). Across 40 counterfactual scene pairs with equivalent input depth observations, median $δ_1$ on rays whose reference depths change falls from 0.22-0.33 in the original scenes to 0.00 for all seven models in the modified scenes. The same predictions receive identical evidence verdicts. The endpoint labels also support selective reconstruction. On a frozen VGGT-1B, ID-Head, a 0.35M-parameter selector, reduces evidence-violating hidden-endpoint answers by 22-37% relative to the strongest training-free gate across two test blocks, averaged over matched observed-endpoint recalls from 0.30 to 0.90.",
    "published": "2026-11-30T08:37:36Z",
    "updated": "2026-11-30T08:37:36Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2611.40685"
  },
  {
    "id": "2611.40679",
    "title": "Bridging the Modality Gap in KV-Cache Communication via Visually Conditioned Planning",
    "authors": [
      "Tiancheng Li",
      "Qingyong Li",
      "Minze Chen",
      "ZhiCheng Yan",
      "Yang Liu",
      "Wenju Sun"
    ],
    "abstract": "Inter-agent communication has become a key factor for the efficiency of growing multi-agent systems. KV-cache communication has recently emerged as a promising alternative, as it avoids the computational overhead of repeated prefill and enables layer-wise information propagation. However, we find that KV-cache communication severely degrades cross-modal performance in the VLM-to-LLM regime. We trace this failure to a persistent visual-language distribution gap in the transferred caches. This gap manifests as cross-modal attention decay, where the receiver under-attends to sender-provided visual states due to a mismatch between receiver queries and sender keys. Guided by this insight, we propose Conditioned-on Visual Language Cache Relay (Civil-Relay). Civil-Relay elicits a brief planning phase under visual context to encode additional information into the KV cache, which a lightweight projector then maps into the receiver's decoding prefix. Across five multimodal benchmarks and two model scales, Civil-Relay consistently outperforms existing methods, improving average accuracy by 7.21 and 4.82 points over naive KV-cache projection at 4B and 8B, respectively.",
    "published": "2026-11-30T08:34:07Z",
    "updated": "2026-11-30T08:34:07Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2611.40679"
  },
  {
    "id": "2611.40678",
    "title": "EnLA: Enriching Linear Attention for Diffusion Transformers",
    "authors": [
      "Soumya Banerjee",
      "Vinay Kumar Verma",
      "Xiang Cheng",
      "Ricardo Henao",
      "Lawrence Carin"
    ],
    "abstract": "Diffusion transformers generate high-quality images, but the quadratic cost of softmax attention makes long token sequences expensive. Linear attention removes this cost by summing the key-value outer products of all tokens into one shared state per head, which every query then reads; this uniform aggregation, however, degrades generation quality. We propose EnLA, which enriches the keys and values before they are aggregated. A lightweight spatial mixer network (SMN), built from pointwise and depthwise convolutions, mixes features across attention heads and across neighboring spatial positions, and outputs signed residual corrections to the kernel-transformed keys and to the values. Queries and the key-based normalization are left unchanged, so the operator remains linear in the number of tokens. On ImageNet-1K class-conditional generation, EnLA improves FID over vanilla linear attention, LiT, and softmax attention at every DiT scale from S/2 to XL/2 (e.g., 18.40 vs. 22.03 and 19.68 for linear and softmax attention on DiT-XL/2 without guidance). EnLA also improves FID when finetuning a pretrained SANA text-to-image model on three datasets, and improves ImageNet-1K classification accuracy on DeiT backbones. An analysis of the trained model shows that the key corrections account for most of the change in the attention readout.",
    "published": "2026-11-30T08:33:54Z",
    "updated": "2026-11-30T08:33:54Z",
    "categories": [
      "cs.CV",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2611.40678"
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
  },
  {
    "id": "2611.27547",
    "title": "GameScrub: Learning HUD Removal from Real Gameplay with Recovered Targets",
    "authors": [
      "Mohammad Areeb Qazi",
      "Yiyan Hu",
      "Yanan Wang",
      "Xuezhi Liang",
      "Xin Li",
      "Fan Yang",
      "Xin Gao",
      "Guangyi Liu"
    ],
    "abstract": "Gameplay videos are a rich source of experience for learning virtual-world dynamics, yet their frames contain heads-up displays (HUDs) that follow interface rules rather than scene dynamics. Removing HUDs would make this footage directly usable for learning world dynamics. However, training a removal model requires paired clips with and without HUDs, whereas real recordings contain only HUD-overlaid footage. Existing work synthesizes pairs by compositing HUD graphics onto HUD-free footage, requiring a separately curated clean corpus and producing HUDs that only approximate real ones. Models trained on such pairs leave 40 to 50% of real HUD elements untouched. We instead recover pseudo-clean targets directly from real recordings by inpainting HUD regions with a pretrained video diffusion model. Preventing HUD traces from leaking into recovered targets is challenging because latent video autoencoders mix information across mask boundaries. Our training-free recovery pipeline, GameScrub-Data, pre-fills HUD regions with flow-guided background estimates before encoding, excludes HUDs from scene conditioning, and confines restoration to masked regions through pixel-space compositing. The resulting pairs train GameScrub, a video diffusion removal model that handles diverse HUDs without inference-time masks or clean reference images. On the in-the-wild Game2World benchmark, GameScrub achieves an artifact-adjusted removal score of 71.95, compared with 57.86 for the strongest reference-free GameCleaner configuration, and removes 90.06% of annotated HUD elements versus 59.07%. These results demonstrate that real recordings with recovered targets can support effective HUD removal, advancing HUD-free gameplay data for world models and controllable video generation.",
    "published": "2026-11-20T12:45:33Z",
    "updated": "2026-11-20T12:45:33Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2611.27547"
  },
  {
    "id": "2611.27543",
    "title": "On the Limits of Observability for Evaluating Coverage in Machine Unlearning",
    "authors": [
      "Ziluowen Luo",
      "Jun Yin",
      "Songyang Liu",
      "Ji Qi",
      "Chuang Hu",
      "Kyrie You Wu",
      "Chaozhuo Li",
      "Senzhang Wang"
    ],
    "abstract": "Machine unlearning aims to remove the influence of any requested subset of training data while preserving utility on the remaining data. Empirical evaluations measure predictive accuracy and infer training-set membership (MIAs) from model outputs or intermediate activations. However, by focusing on selected forget sets, these evaluations can overlook Coverage, the range of requests a method can fulfill. To assess this coverage, we first conduct a stress test of observability with 502 retrained models, finding that hidden embeddings reveal known deletions missed in predictions. To characterize capacity limits on coverage, we show that distinguishing all $n$ singleton deletions with linear scores can require a shared representation of rank $Ω(\\log n)$. We further extend the bound to arbitrary subsets and show when partial deletion can appear complete. Building on this analysis, we propose CEO, a framework for evaluating unlearning coverage under limited observability. Its compositional color-shape benchmark makes forgetting and retained utility measurable from the full output distribution and provides a leave-one-out retraining oracle for each target. From a fixed number of oracle observables, we estimate empirical target coverage, the fraction of targets reliably flagged when deleted and rarely flagged under any other deletions. To recover missed deletions, CEO further expands each observable representation into high-dimensional activation space with the frozen encoder of a SAE trained on the original model. Extensive experiments of 20 baselines shows that even on this simple synthetic task, only retraining from scratch covers all deletion targets.",
    "published": "2026-11-20T12:38:56Z",
    "updated": "2026-11-20T12:38:56Z",
    "categories": [
      "cs.LG",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2611.27543"
  },
  {
    "id": "2611.27542",
    "title": "When Visually Rich Documents Meet Multi-Vector Retrieval for Region-level Retrieval-Augmented Generation",
    "authors": [
      "Xu Yuan",
      "Liangbo Ning",
      "Yujuan Ding",
      "Qing Li",
      "Wenqi Fan"
    ],
    "abstract": "Visually rich documents (VRDs) convey knowledge through textual, visual, and layout information that text-centric Retrieval-Augmented Generation (Text-RAG) struggles to fully exploit. Recent Vision-RAG approaches enable retrieval and generation directly from document images, retaining this multimodal information. However, earlier Vision-RAG methods commonly adopt coarse retrieval representations and full-page visual contexts, which can obscure local evidence and introduce substantial redundancy and computational overhead. To address these challenges, we propose MV-VisRAG, a region-level Vision-RAG framework that uses semantically complete regions for both document representation and visual augmentation. Specifically, MV-VisRAG first constructs these regions through a ContentAdaptive Regionalization module. It then encodes them into local region vectors and a page-level global vector using a VLM-based retriever trained through multimodal reconstruction pretraining and retrieval fine-tuning. With this compact multi-vector representation, MV-VisRAG performs late-interaction retrieval and estimates region contributions from the resulting matching scores. These contributions guide the selection of relevant regions, which are then rearranged into a compact visual context for generation. Experiments across five benchmarks demonstrate retrieval and generation gains over corresponding baselines, while region-level augmentation substantially reduces visual tokens and computational cost. Our code will be made publicly available at https://github.com/xandery-geek/MV-VisRAG.",
    "published": "2026-11-20T12:38:38Z",
    "updated": "2026-11-20T12:38:38Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2611.27542"
  },
  {
    "id": "2611.27541",
    "title": "From Tokens to Pixels: Training-Free Guided Upsampling of Frozen CARL Features for Hyperspectral Imaging",
    "authors": [
      "Dominik Fromme",
      "Ellen Markowski",
      "Tim Streckert",
      "Jörg Thiem"
    ],
    "abstract": "Camera-agnostic foundation models such as CARL map spectral images from arbitrary sensors into a shared feature space, but deliver their features only on a token grid at one eighth of the input resolution. The usual bilinear interpolation blurs material boundaries over about one token and rounds off corners. We investigate how much spatial accuracy image-guided upsampling recovers for frozen CARL features without training the encoder or the upsampler. We compare joint bilateral upsampling (JBU), a guided filter and the pretrained AnyUp, each with the hyperspectral image or an RGB rendering as the guide. A hyperspectral ColorChecker dataset acquired specifically for this study, with model-independent reference geometry measured to sub-pixel precision, serves as the evaluation benchmark. JBU with the hyperspectral guide raises the Boundary IoU from 13 to 67 % and reduces the effective edge width of the features from 38 to 4 px, close to the resolution of the raw spectra. The effect occurs in all 24 patches of the ColorChecker and replicates on an additional recording. On placenta and oral cavity images, the feature edges also become markedly qualitatively sharper. For sharp, high-contrast boundaries, JBU is the most accurate and most economical method. On tissue with softer transitions, the pretrained AnyUp yields qualitatively sharper contours. An analysis of 78 simulated band configurations shows that the gain persists in every configuration as long as the head matches the configuration. Image-guided upsampling is thus a simple, training-free step for applications that use CARL frozen with linear heads.",
    "published": "2026-11-20T12:37:51Z",
    "updated": "2026-11-20T12:37:51Z",
    "categories": [
      "eess.IV",
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2611.27541"
  },
  {
    "id": "2611.27533",
    "title": "Standard-Anchored Delegation in Teachers' Use of Generative AI",
    "authors": [
      "Muhammad Saleh Farooq",
      "Muhammad Ahmad Khan",
      "Muhammad Jon Raza"
    ],
    "abstract": "Teachers who use generative AI must decide which parts of their work to hand over, while they remain accountable for what reaches students. We studied these decisions in Punjab, Pakistan, through a qualitatively driven mixed-methods study. We interviewed 13 teachers from government, private, NGO and vocational institutions, four administrators and one student, and coded each teacher's position on twelve educational tasks. Nine teachers accepted AI drafts or substantial assistance with lesson planning, but none accepted AI-drafted learning objectives, and eleven did not use AI to encourage or emotionally support students. Teachers who would accept AI marking required that the model be given a rubric or marking criteria. Building on assessment research and HCI work on verifiability, we call this pattern standard-anchored delegation: teachers handed a component of a task to AI when a standard outside the model, such as a textbook or rubric, defined a correct output and the teacher could apply that standard to the result. Having a standard was not always enough. Several government-school teachers did not use AI to mark quizzes even though the quizzes had answer keys, because they expected students to look for evidence of the teacher's effort. Checking AI output required subject knowledge and time, and private schools gave teachers more support for this than government schools did. Participants also read disclosure of AI use as a statement about whether the teacher had reviewed the work. We propose that teacher-facing AI tools ask for the relevant standard before generating and show each output beside it, and that schools account for the time that checking takes.",
    "published": "2026-11-20T12:29:14Z",
    "updated": "2026-11-20T12:29:14Z",
    "categories": [
      "cs.HC",
      "cs.CY"
    ],
    "url": "https://arxiv.org/abs/2611.27533"
  },
  {
    "id": "2611.27529",
    "title": "Fix Where It Fails: Root-Cause-Guided Agentic Harness Optimization for Scene Graph Generation",
    "authors": [
      "Jee Eun Kim",
      "Donghyeon Choi",
      "Sangjune An",
      "Hae Beom Lee",
      "Kyong Hwan Jin"
    ],
    "abstract": "Scene graph generation (SGG) aims to detect objects in an image and predict the relationships between them. The standard PredCls, SGCls, and SGDet settings show how much performance drops without ground-truth boxes and labels, but not where or why a model fails. Knowing this would allow fixing a model where it fails, without retraining. We propose RoHa-SGG (Root-cause-guided Harness optimization for SGG), which extends agentic harness optimization to SGG. It optimizes the harness, the inference code around a frozen SGG model. RoHa-SGG has two main LLM agents. A root-cause analysis (RCA) agent finds the components where the model fails and diagnoses why, and a proposer agent searches for a harness that fixes these causes. We evaluate RoHa-SGG on Visual Genome and PSG with representative two-stage, one-stage, and multimodal-LLM SGG models. The analysis shows that the components where ground-truth triplets are lost differ across models and datasets. RoHa-SGG improves every metric on all five model-dataset combinations. Graph-constrained R@100 and mR@100 rise by up to 15.8 and 26.4 points for the multimodal LLM and by up to 3.6 and 10.1 points for the two-stage and one-stage models. With root-cause guidance, the harness search reaches the final score of an unguided search up to three times faster.",
    "published": "2026-11-20T12:26:00Z",
    "updated": "2026-11-20T12:26:00Z",
    "categories": [
      "cs.CV",
      "cs.AI",
      "cs.MA"
    ],
    "url": "https://arxiv.org/abs/2611.27529"
  },
  {
    "id": "2611.27521",
    "title": "PaMuk-Bench: A Parallel Multilingual Multitask Benchmark for Vision-Language Tasks",
    "authors": [
      "Silviu-Florin Gheorghe",
      "Radu-Stefan Popa",
      "Adriana Valentina Costache",
      "Adrian-Gabriel Chifu",
      "Alessia Amelio",
      "Paul Irofti",
      "Anders Skaarup Johansen",
      "Lallouani Bouchakour",
      "Mohamed Lichouri",
      "Khaled Lounnas",
      "Neelu Madan",
      "Yashvir Malik",
      "Radu Tudor Ionescu"
    ],
    "abstract": "While vision-language models (VLMs) currently obtain notable results for highly-studied languages, e.g. English, they exhibit significant performance drops in certain low-resource languages, especially due to the lack of annotated datasets. To this end, we propose PaMuk-Bench, a novel parallel multilingual multitask benchmark for vision-language tasks. Our benchmark includes a set of over 10K curated English prompts that are translated into six languages: Arabic, Danish, French, Hindi, Italian, Romanian. Parallel translations, which are obtained via a semi-automatic process, along with accompanying generated and retrieved images enable the comparative development and evaluation of VLMs across a wide range of tasks: text-to-image generation, image captioning, content-based image retrieval, image generation difficulty estimation, image retrieval difficulty estimation. We empirically show that zero-shot English and multilingual pre-trained VLMs compare consistently worse than their fine-tuned counterparts, confirming that PaMuk-Bench is a valuable resource that can drastically reduce the language gap across a variety of VLM architectures and tasks. PaMuk-Bench is available at https://github.com/ghesil/pamuk_bench.",
    "published": "2026-11-20T12:13:25Z",
    "updated": "2026-11-23T10:32:18Z",
    "categories": [
      "cs.CV",
      "cs.AI",
      "cs.CL",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2611.27521"
  },
  {
    "id": "2611.27517",
    "title": "EchoAlign: Echocardiography foundation model with multilevel report alignment",
    "authors": [
      "Ahmed Aly",
      "Darya Taratynova",
      "Lotfi Abdelkrim Mecharbat",
      "Roman A. Sandler",
      "Joseph Z. Sokol",
      "Joshua Penn",
      "Klaus H. Maier-Hein",
      "Numan Saeed",
      "Mohammad Yaqub"
    ],
    "abstract": "Echocardiography assesses the structure and function of the heart. Cardiologists read each study across several standard views and report the findings visible in those views by cardiac structure. AI foundation models can learn to analyze these studies from clinical reports, reducing annotation burden and supporting clinical interpretation. However, existing models are trained by pairing each video with the full clinical report, including structures and findings its view does not show. This mismatch lets a model associate a finding with incidental or spurious signals rather than its visual evidence, which limits accuracy, anatomical grounding and clinical trust. Here we introduce EchoAlign, a vision-language foundation model developed on 2.87 million echocardiographic videos and images from 159 clinical centers. EchoAlign aligns each cardiac structure, video and study with its report text, and a visibility matrix restricts supervision to the views that actually depict each structure. We compare it with five public foundation models on 0.47 million test videos across ten unseen external datasets from more than 25 clinical centers. EchoAlign achieves the highest mean AUROC of 0.890 (95% CI, 0.881 to 0.897) for classification and the highest mean quadratic weighted kappa of 0.530 (95% CI, 0.511 to 0.544) for severity grading. Across 62 clinical findings, EchoAlign provides one model that detects findings, grades their severity, estimates measurements and segments cardiac structures.",
    "published": "2026-11-20T12:08:22Z",
    "updated": "2026-11-20T12:08:22Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2611.27517"
  },
  {
    "id": "2611.27516",
    "title": "PhiJEPA: Denoising Latent Predictions for Visual Representation Learning",
    "authors": [
      "Makoto Yamada",
      "Yao-Hung Hubert Tsai"
    ],
    "abstract": "Can a predictor trained to infer hidden image regions still help a world model plan when part of an object disappears from view and the visible context is blurred? We introduce PhiJEPA, a joint-embedding predictive architecture that adapts PhiNet's two-stage prediction to masked Transformers. From sparse, photometrically corrupted context, a Transformer block predicts hidden tokens of an independently corrupted teacher view. A token-wise MLP then maps these predictions to clean teacher tokens. Controlled ablations show that the combined objective improves dense features over the tested one-stage alternatives. Pre-trained on ImageNet-1K with $5.6\\times10^{19}$ training FLOPs, PhiJEPA achieves 69.3 mIoU on linear PASCAL VOC segmentation, exceeding the evaluated I-JEPA and DSeq-JEPA checkpoints in segmentation accuracy, with 25\\% fewer training FLOPs than I-JEPA. It also improves hidden-region segmentation over Simple I-JEPA (49.1 vs.\\ 44.3 mIoU). As an application, we use the frozen encoder in DINO-WM on PushT, and reuse the pre-training predictor, which JEPAs usually discard, to complete occluded tokens without fine-tuning. In open-loop planning with simultaneous object occlusion and Gaussian blur ($σ=2$ pixels), predictor completion raises success from 33\\% to 65\\%, compared with 25\\% for Simple I-JEPA with its predictor and 40\\% for iBOT with pixel inpainting. Together, these results support two-stage latent prediction as an efficient approach to learning visual representations that remain useful under photometric degradation and support completion under partial observation.",
    "published": "2026-11-20T12:07:30Z",
    "updated": "2026-11-20T12:07:30Z",
    "categories": [
      "cs.CV",
      "cs.AI",
      "stat.ML"
    ],
    "url": "https://arxiv.org/abs/2611.27516"
  },
  {
    "id": "2611.27515",
    "title": "Beyond a Single Human Demonstration: Learning from Scored Trajectory Alternatives for End-to-End Driving",
    "authors": [
      "Xinyao Rao",
      "Zecheng Tang",
      "Liuxuan Sun",
      "Zheyuan Lai",
      "Minjun Yu",
      "Xun Cao",
      "Wei Li"
    ],
    "abstract": "Human driving logs record only one trajectory per scene, leaving other feasible driving choices without explicit trajectory targets or quality labels. This limits supervision for end-to-end planners that generate and refine multiple candidate trajectories. Meanwhile, conditioning refinement on a large vision-language model adds substantial online inference cost. We propose DriveSTA, which extends autoregressive proposal generation and proposal-conditioned residual flow refinement with scored trajectory alternatives. For each training scene, we generate alternatives offline through smooth deformations of the recorded trajectory and evaluate their simulated execution against logged traffic. Diverse, high-quality alternatives supervise distinct proposals and define residual targets for quality-guided denoising, while candidates spanning the full score range train a scorer to assess driving quality. A shared joint-embedding predictive architecture (JEPA), adapted through masked video-feature prediction, encodes observed frames once and provides temporal context for both refinement and scoring. On NAVSIM v1 Navtest, DriveSTA ranks first among the compared planners trained on NAVSIM data alone. With expanded training data, DriveSTA-Scale achieves state-of-the-art results among the compared methods on Navtest and closed-loop HUGSIM, while reducing mean planner forward-pass latency by 73% relative to ChainFlow-VLA in matched evaluations.",
    "published": "2026-11-20T12:07:24Z",
    "updated": "2026-11-20T12:07:24Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2611.27515"
  },
  {
    "id": "2611.27512",
    "title": "PGS-PCQA: Perceptually Gated Synthetic Supervision for No-Reference Point Cloud Quality Assessment",
    "authors": [
      "Qinyuan Fan",
      "Meng Zhang",
      "Clemens Gühmann"
    ],
    "abstract": "Existing no-reference point cloud quality assessment (NR-PCQA) methods perform well within individual datasets but generalize poorly across datasets. We identify insufficient distortion coverage in training data as a key cause: on unseen distortion types, models rank severity levels near chance or even in reverse. We propose perceptually gated synthetic supervision for no-reference point cloud quality assessment (PGS-PCQA), an NR-PCQA model trained with synthetic distortion ranking. It builds a synthetic distortion bank from source reference point clouds and uses within-type severity ranking as supervision in addition to the source mean opinion scores (MOS), requiring no subjective scores for the synthetic samples. Since higher severity does not always mean lower perceived quality, a perceptual gate softens the ranking targets of pairs with small perceptual differences in rendered views. The synthetic supervision is used only during training and needs no target-domain data. In a single training run on SJTU-PCQA, PGS-PCQA achieves Spearman rank correlation coefficients (SRCCs) of 0.709 on WPC and 0.751 on BASICS. The corresponding published DSP-PCQA scores are 0.595 and 0.723. Under reference-disjoint cross-validation, PGS-PCQA achieves SRCCs of 0.955 on SJTU-PCQA, 0.934 on WPC, 0.906 on BASICS, and 0.791 on LS-PCQA Part I. In the exclusion experiment, the reported scores for the reduced synthetic bank represent 58-65% of the full-bank SRCC gain relative to training without the bank. Code is available at https://github.com/Fan-QY/PGS-PCQA.",
    "published": "2026-11-20T12:02:08Z",
    "updated": "2026-11-20T12:02:08Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2611.27512"
  },
  {
    "id": "2611.28185",
    "title": "SAMA: Training-Free Consensus Ridge Tracking for Camera-Based Heart Rate on Five Public Datasets",
    "authors": [
      "Sudhakar Mishra"
    ],
    "abstract": "Remote photoplethysmography (rPPG) is usually benchmarked by one heart rate per video, a figure that hides the short windows in which a tele-consultation would actually read the pulse. We present SAMA, a training-free estimator that (i) forms a quality-weighted consensus of POS and CHROM chrominance spectra, (ii) discounts frequencies occupied by pulse-free references derived from the same frames (frame motion, skin-mask geometry and background brightness), (iii) follows the heart rate through time with a Viterbi ridge under a random-walk prior, and (iv) returns a track-filtered, amplitude-normalised waveform with a per-window confidence. No parameter is learned and no dataset-specific tuning is used. On 218 recordings from 111 participants in five public datasets (UBFC-rPPG, PURE, SUMS, M3PD and a two-participant subset of MMPD), all processed with the same fixed face box and scored with a re-implementation of the rPPG-Toolbox protocol, SAMA has the lowest mean absolute error (MAE) averaged over datasets at every protocol level: 4.40 against 5.13,bpm for POS per video, 4.80 against 5.43 on 30,s windows and 5.05 against 6.59 on 10,s windows. Pooled over participants, the bootstrap interval of its paired difference from POS excludes zero on 30,s and 10,s windows (Wilcoxon p=0.11 and 0.004) but not per video, and it does not beat POS on SUMS per video or on the MMPD subset. Withholding the 20\\% least confident windows lowers the pooled 10,s error from 4.06 to 2.33,bpm. We also show that the per-video protocol has a floor of 1.2--1.6,bpm on datasets where heart rate drifts, and that skin tone cannot be recovered from uncalibrated video, which motivates the instrumented, skin-tone-stratified collection we propose for the Indian population. The method does not surpass the best published neural networks on UBFC-rPPG; we report where it stands against them without re-running them.",
    "published": "2026-11-20T11:57:22Z",
    "updated": "2026-11-20T11:57:22Z",
    "categories": [
      "cs.AI",
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2611.28185"
  },
  {
    "id": "2611.25626",
    "title": "Physical Laws without Physics Loss? Probing Learned Dynamics in Video World Models through Forced Response",
    "authors": [
      "Yutao Li",
      "Chen Wang",
      "Wangmeng Zuo",
      "Hui Li"
    ],
    "abstract": "Do video world models learn physical laws without a physics loss, or merely imitate motion? Overall motion and appearance scores cannot settle it. We investigate this through nonlinear forced response: an excitation shakes the support of a suspended object. We introduce dual visual-numeric conditioning and adapt six image-to-video backbones to predict this motion using only the flow-matching loss. Wan predicts motion accurately and generalizes to unseen excitations, objects, poses, and scenes. Counterfactual tests suggest capabilities beyond replaying training videos. But what laws have they learned? We design three tiers of tests using Taylor expansions of the dynamics and geometry. All six reproduce the linear response, including resonance; five capture higher-order dynamics, including nonlinear softening. Remarkably, softening is barely present in training: only 0.74% of the swing's squared displacement. Extensions to a double pendulum and a rocking block show sustained dynamics are learned more faithfully than brief impacts. Yet learned dynamics may fail to appear when state estimation or propagation goes wrong. We turn these tests and findings into strategies to improve video training and generation.",
    "published": "2026-11-19T07:14:01Z",
    "updated": "2026-11-19T07:14:01Z",
    "categories": [
      "cs.CV",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2611.25626"
  },
  {
    "id": "2611.25621",
    "title": "DAWN: Robust Neural Blind Deconvolution via Alternating Wiener Guidance",
    "authors": [
      "Yida Pan",
      "Yixuan Jia",
      "Chaoyan Huang",
      "Qing Qu",
      "Ismail Alkhouri"
    ],
    "abstract": "Blind image deconvolution (BID) is an ill-posed inverse problem that aims to jointly recover a sharp image and blur kernel from a single degraded observation. Under nontrivial and high noise, which is common in photography and scientific imaging such as microscopy, BID remains particularly challenging, as existing methods suffer from noise overfitting and inaccurate kernel estimation. Existing training-data-free learning methods for BID, such as those based on the deep image prior (DIP), often utilize external guidance by including model-based estimates as additional loss terms, which underexploits the information these estimates carry especially under nontrivial noise. To address these challenges, we propose DAWN, a training-data-free DIP framework that alternates between injecting model-based estimates directly into the model input and refining this imperfect estimate with the network's own prior. To provide more reliable kernel estimates for these injections, we apply autoencoding regularization to both the image and kernel networks. On natural and scientific images under varying levels of Gaussian and Poisson noise, DAWN outperforms state-of-the-art methods in both image and kernel quality (achieving up to +4.5 dB over the next best baseline on the Levin dataset at $σ= 0.1$). Without any training images, DAWN remains highly competitive with a state-of-the-art diffusion model on FFHQ, despite the latter being trained on a massive number of in-distribution images.",
    "published": "2026-11-19T07:06:43Z",
    "updated": "2026-11-19T07:06:43Z",
    "categories": [
      "cs.CV",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2611.25621"
  },
  {
    "id": "2611.25620",
    "title": "CaT-Movie: Balancing Global Planning and Local Rendering for Long Multi-Shot Video Generation",
    "authors": [
      "Jinpeng Lu",
      "Haoyuan Shi",
      "Yuanshen Guan",
      "Jiyuan Xia",
      "Bin Wu",
      "Yinda Chen",
      "Zhiwei Xiong"
    ],
    "abstract": "Current multi-shot video generators render only limited durations per pass, requiring long movies to be stitched from local segments across which narrative progression and visual identity drift. To synthesize long-horizon movies with Coherence across Time, we present CaT-Movie, a multi-shot generation system consisting of a global story planner and a local window renderer. The planner expands user requests via a large language model to preserve, infer, and complete story details, while deterministic code maintains the resulting storyboard across shots to compile self-contained shot prompts and index reference frames from generated history. To execute this guidance, the renderer applies reference-routed sparse self-attention and shot-wise cross-attention to route identities from the indexed frames while isolating per-shot textual conditions. Given the scarcity of high-quality open-source multi-shot data, we construct a dataset of over 350K film shots annotated with semantic state transitions, entity grounding, and multi-granularity requests. We further build CaT-MBench, a benchmark on held-out films with the same annotations. It gives every baseline its native format and counts cross-shot consistency only when a cut opens a new camera setup, preventing repeated framing from passing as consistency. On CaT-MBench, CaT-Movie attains the highest average score and the most consistent characters among all methods. The project page is available at https://jinplu.github.io/CaT-Movie/.",
    "published": "2026-11-19T07:06:36Z",
    "updated": "2026-11-19T07:06:36Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2611.25620"
  },
  {
    "id": "2611.25619",
    "title": "Cyber-Physical RSI for AI-RAN: A Case Study",
    "authors": [
      "Binghan Wu",
      "Kai Zeng",
      "Zhiqi Li",
      "Zhigang Wang",
      "Yang Liu",
      "Ya-Qin Zhang",
      "Joseph Sifakis",
      "Ye Ouyang"
    ],
    "abstract": "Learned models for radio access networks (RANs) are often developed using simulation, yet their predictions can shift when exposed to physical propagation conditions, protocol behavior, and equipment implementations. This paper presents a cyber-physical recursive self-improvement (RSI) framework for AI-RAN that connects a task-oriented student model, an experiment-planning coach agent, a calibratable virtual environment, and a physical host agent. Physical measurements are organized as evidence for both model adaptation and subsequent experiment planning. We examine an implementation of the physical-feedback pathway using ping-pong handover as a case study. The system completes 12 physical executions organized into six baseline--candidate pairs, updates the student from measured outcomes, and evaluates the revised model on reserved physical configurations. In the observed short-window tests, increasing the time-to-trigger from 320 to 1280\\,ms changes the ping-pong count from three to zero. The updated student achieves a grouped-validation mean absolute error (MAE) of 2.673 round trips/min, while a common three-configuration physical evaluation yields MAEs of 1.240 and 1.601 round trips/min for the pre-feedback and post-feedback models, respectively. These results characterize both the operational feedback loop and the parameter-dependent generalization behavior revealed by new physical experiments.",
    "published": "2026-11-19T07:04:55Z",
    "updated": "2026-11-19T07:04:55Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2611.25619"
  },
  {
    "id": "2611.25617",
    "title": "Splice-Core: Low-Order-Bit-Splicing GEMM for Highly Energy-Efficient AI Inference Accelerators",
    "authors": [
      "Prabhu Vellaisamy",
      "Hsien-Fu Hung",
      "Andrew Kim",
      "Shawn Blanton",
      "John Paul Shen"
    ],
    "abstract": "Splice-Core is a temporal-unary/binary (tub) hybrid general matrix multiplication (GEMM) unit that minimizes low-order accumulation latency, while retaining value-dependent execution for high-order activation bits. We present two novel processing element (PE) variants: (i) Splice-BP utilizing bit planes, and (ii) Splice-LUT, which selects a shared weight multiple in a single cycle. Compared to a binary systolic array, Splice-BP/Splice-LUT achieve 77.4%/76.4% geometric-mean tile energy reductions, respectively, across 26 INT4 convolutional neural network (CNN) and large language model (LLM) workloads in 45nm. Splice-LUT further increases geometric-mean tile throughput by 44.4% and reduces geometric-mean energy-delay product (EDP) by 6.13x across the 26 configurations. Across the evaluated W8A8 convolution and expert-projection workloads, Splice-BP and Splice-LUT reduce tile energy by 77.3-88.1%. Post-place-and-route INT4 yields 14%/9% smaller area for Splice-BP/Splice-LUT, compared to the systolic array.",
    "published": "2026-11-19T07:03:38Z",
    "updated": "2026-11-19T07:03:38Z",
    "categories": [
      "cs.AR",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2611.25617"
  },
  {
    "id": "2611.25614",
    "title": "Don't Lose the Future: Latent-Aware 4-Bit Quantization of World Action Models",
    "authors": [
      "Yichen Guo",
      "Yanlong Chen",
      "Xinyue Zhang",
      "Mohan Liu",
      "Song Zhang",
      "Yawei Li"
    ],
    "abstract": "World action models (WAMs) predict how a scene will evolve and condition their actions on this predicted future. Deploying them on a robot's onboard computer calls for 4-bit weights, activations and key-value caches (W4A4KV4). Existing 4-bit quantizers for WAMs preserve the generated action, and estimate sensitivity one denoising step at a time. However, they fail to preserve the fidelity of the predicted future: once the action pathway is protected, the remaining action error enters mostly through a degraded future that none of them deliberately protects. We propose LAQ, a latent-aware quantization framework that preserves the predicted future where it is written, stored and read. Specifically, we introduce a reader metric, which measures future error by its effect on the action, and a read count, which weights each rounding error by the number of denoising steps that read it. Together they give the allocation of precision over activations and caches a closed-form solution. We further develop gaze-guided refinement, which gives the tokens the action attends to a second 4-bit pass in the denoising loop and in the cache. All weights stay at 4 bits, with no high-precision branch and no per-task recalibration. On the LIBERO-Plus benchmark, LAQ reaches 76.4% and 83.3% average success on Fast-WAM and Cosmos-Policy, within 1.2 percentage points of the 16-bit models and all above the baselines with 16-bit KV caches. It compresses the model by 3.8x, reduces the peak GPU memory of the whole policy by 2.3x, and runs 1.66x faster than the 16-bit model. On a real AgileX PiPER arm, it reaches 47.0% average success over three tasks, against 52.0% for the 16-bit model and 30.0% higher than QuaRot.",
    "published": "2026-11-19T06:59:37Z",
    "updated": "2026-11-19T06:59:37Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2611.25614"
  },
  {
    "id": "2611.25613",
    "title": "Can an LLM Repair a Language Model in Weight Space Without Gradient Training?",
    "authors": [
      "Bharath Kumar Bolla",
      "Raghavender Surya Upadhayula",
      "Vishnu Surya Reddy Nandi",
      "Ramesh Nandipalli"
    ],
    "abstract": "Although an external language model can select and test repairs to another model's weights, behavior can also be recovered through fixed numerical edits. We assessed the value of interactive selection in a controlled study of Transformer repair. After inspecting predictions, activation summaries, and weight statistics, the editor selects projection recipes to apply to the target without gradient updates. We analyzed 20 recorded sessions involving five masked and causal language models, comparing the selected edits with fixed projections, scripted and matched-budget black-box search, and low-rank adaptation. Under the core two-layer fault, live selection matches black-box search on SmolLM2 and Qwen2.5. For Pythia, live selection achieves 65.62% completion accuracy, compared with 0% for black-box search and 66.15% for a fixed projection. Under a separate compound fault affecting attention and feed-forward weights, both scripted and LLM-guided selection increase the descriptive five-checkpoint mean from 24.89% to 71.25% using the same operator family. On unmodified checkpoints, scripted projection yields small gains or losses on a separate set of framed questions. The experiments identify cases in which feedback changes an edit decision, operator coverage accounts for recovery, or supervised adaptation performs better. Combined with measurements of parameter restoration and preservation, these comparisons establish the scope of controller-guided repair for the tested faults and completion tasks.",
    "published": "2026-11-19T06:59:01Z",
    "updated": "2026-11-20T13:36:48Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2611.25613"
  },
  {
    "id": "2611.26663",
    "title": "Adding One More Agent: How AI Team Size and Formation Shape Productivity and Diversity in Human-AI Brainstorming Teams",
    "authors": [
      "Rong-Ching Chang",
      "Hao-Chuan Wang"
    ],
    "abstract": "Generative AI has improved individual productivity, but whether adding a plurality of AI partners helps or hurts remains open. We crossed AI partnership (one versus two) with behavioral formation (calibrated to average human behavior versus customized by the participant) in a brainstorming experiment ($N$=168) with human-human dyads as reference. Two-AI rooms posted more ideas to the shared board, but human-authored ideas dropped substantially. With one AI partner, formation mattered: humans paired with an average-calibrated AI posted more than any other condition. With two, this effect vanished. Humans continued talking but converted fewer ideas into board posts. AI social talk predicted more human posts, while AI posting volume predicted fewer. AI presence increased global diversity of human-authored ideas, but only a second AI increased within-session differentiation. The number of AI partners and their formation can reshape what the human contributes; single-agent results do not generalize to multi-agent teams.",
    "published": "2026-11-19T06:58:05Z",
    "updated": "2026-11-19T06:58:05Z",
    "categories": [
      "cs.AI",
      "cs.CL"
    ],
    "url": "https://arxiv.org/abs/2611.26663"
  },
  {
    "id": "2611.25608",
    "title": "MetaScanner: An Empirical Study and Proactive Defense against Deceptive UI Attacks in Social VR",
    "authors": [
      "Junhee Lee",
      "Seungwon Woo",
      "Minseok Kim",
      "Jongseop Kim",
      "Kiyoung Kim",
      "Hwanjo Heo",
      "Jinwoo Kim"
    ],
    "abstract": "Social virtual reality (VR) platforms have surged in popularity but continue to face significant security challenges, including privacy invasion and user manipulation. Yet, the security risks posed by deceptive content remain largely unexplored. In this paper, we introduce four novel deceptive UI attacks that covertly manipulate social VR users into performing unintended actions without their awareness. We show how adversarial content creators can embed seemingly benign scripts and interactive elements within carefully designed virtual worlds, deceiving users into unknowingly carrying out harmful behaviors. We implemented these attacks on VRChat, a leading social VR platform, and an IRB-approved user study involving 30 participants confirmed their effectiveness. To mitigate these threats, we propose MetaScanner, a proactive analysis system that efficiently scans virtual world assets, including scripts and interactive objects, to identify suspicious or deceptive elements before users are exposed to them. We demonstrate that MetaScanner can successfully detect all threats in test worlds where the four attack scenarios were implemented. Additionally, MetaScanner shows its lightweight nature, with an average scanning time of 5 seconds across 38 real-world assets.",
    "published": "2026-11-19T06:55:13Z",
    "updated": "2026-11-19T06:55:13Z",
    "categories": [
      "cs.CR",
      "cs.HC"
    ],
    "url": "https://arxiv.org/abs/2611.25608"
  },
  {
    "id": "2611.25605",
    "title": "Copilot or Culprit? How AI Is Changing Open-Source Bug Reporting and Maintenance",
    "authors": [
      "Yinuo Liu",
      "Yunlong Lyu",
      "Zichao Luo",
      "Tian Dong",
      "Zian Luo",
      "Peng Chen",
      "Hao Chen"
    ],
    "abstract": "AI-generated bug reports have drawn criticism for unreliable claims and faulty reproducers that burden maintainers. However, as LLM capabilities improve, some maintainers have begun to express more positive views on AI use in bug reporting and maintenance. Understanding this evolution requires examining whether AI-involved reports are becoming more reliable, which uses of AI are associated with valid findings, and how maintainers investigate these reports and act on them. To this end, we conduct the first large-scale study of 120,918 bug reports from 101 open-source projects between January 2024 and September 2026, tracing AI involvement from discovery and reporting through validation and resolution. Our findings show that AI-involved reports become more complete over time, with a growing share of reports confirmed as valid. In bug reporting, AI for reproduction and diagnosis are associated with higher validity, whereas report writing is not. Extends into maintenance, maintainers increasingly use AI to investigate code and recommend fixes. However, they devote more effort to AI-assisted reports of human-discovered bugs than to reports of AI-discovered bugs. These findings highlight both AI's growing participation in bug investigation and the continuing need for verification and follow-up. Drawing on these findings, we provide practical guidance for turning AI-generated findings into verifiable reports: emphasizing reproducibility, verification, and accountability. We followed this guidance when submitting 53 reports on AI-discovered bugs, of which 69.81% were accepted by maintainers as of writing.",
    "published": "2026-11-19T06:53:32Z",
    "updated": "2026-11-19T06:53:32Z",
    "categories": [
      "cs.SE",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2611.25605"
  },
  {
    "id": "2611.25603",
    "title": "On the Informativeness of Structural Stability Bounds for GNNs: GINs versus GATs",
    "authors": [
      "Alan Gany",
      "Paul Landrier",
      "Bogdan Cautis",
      "Laks V. S. Lakshmanan",
      "Silviu Maniu"
    ],
    "abstract": "Stability bounds for graph neural networks limit how much node representations can drift when the graph changes, but they are rarely compared with the simplest alternative: a bound on the distance between any two outputs, whatever the graph. We derive structural stability bounds for Graph Isomorphism Networks (GINs) and single-head GATv1 networks under deterministic edge perturbations that need not be small, and compare each with such a perturbation-independent diameter bound. For GINs, we characterize exactly when the stability bound is tighter, through a condition linking perturbation size, depth and maximum degree; it holds with a wide margin on Cora, but fails beyond a few layers on the low-degree MUTAG graphs. For GATv1, the bound is never tighter, which calls for analyses based on attention masses.",
    "published": "2026-11-19T06:49:22Z",
    "updated": "2026-11-19T06:49:22Z",
    "categories": [
      "cs.LG",
      "cs.AI",
      "cs.LO"
    ],
    "url": "https://arxiv.org/abs/2611.25603"
  },
  {
    "id": "2611.25599",
    "title": "Tether: Verified Stateful Policy Engine for System-Level Monitoring of Agents",
    "authors": [
      "Meghana Aparna Sistla",
      "Alaia Solko-Breslin",
      "Somesh Jha",
      "Aditya Kanade",
      "Krishnamurthy Dj Dvijotham"
    ],
    "abstract": "Autonomous AI agents are increasingly deployed for long-running tasks that execute arbitrary shell commands or programs. However, these actions can result in unauthorized network requests or persistent, malicious changes to the user's file system, processes, or privileges. Existing defense mechanisms rely on either LLM-based monitors, which lack provable safety guarantees, or stateless policy enforcement layers, which miss multi-step data flows and execution side-effects unmodeled by the policy language (e.g., network calls initiated inside a Python script). We introduce Tether, a framework for runtime enforcement of stateful security policies over the observed side-effects of an agent's actions. Tether executes each proposed action in an ephemeral, isolated sandbox, inferring abstract action semantics from observed system calls. Tether then enforces stateful policies over these inferred semantics, permitting actions to proceed only if they comply with the policy. Policies and action semantics are defined in an embedded DSL in Lean 4 capable of expressing diverse constraints, including information flow control (IFC), access control, and network security policies. Because actions can propagate labels from sources to destinations, a single rule can enforce fine-grained IFC policies across multi-step execution flows of arbitrary length. Expressing policies in Lean enables formal verification that they satisfy global security invariants (e.g., preventing network access after reading a sensitive file). We evaluate Tether on realistic coding-agent benchmarks across both benign and adversarial trajectories. With a single policy shared across all tasks, Tether blocks 100% of in-scope attacks while maintaining a benign false-positive rate under 5%.",
    "published": "2026-11-19T06:46:27Z",
    "updated": "2026-11-19T06:46:27Z",
    "categories": [
      "cs.CR",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2611.25599"
  },
  {
    "id": "2611.24371",
    "title": "One Affinity, Two Axes: Bidirectional Slot Attention for Iterative Aggregation across the Structure--Detail Spectrum in Visual Retrieval",
    "authors": [
      "Zihang Wang",
      "Wenkai Zhu",
      "Lingdong Kong",
      "Teng Yan",
      "Alan Liang",
      "Shuyuan Li",
      "Xieyuanli Chen",
      "Dong Kong",
      "Guanyu Zong"
    ],
    "abstract": "Aggregating dense patch tokens into compact and discriminative global descriptors is central to visual retrieval. Although foundation models provide rich local features, existing aggregation heads still rely on single-pass mappings and lack an explicit mechanism to coordinate structural and fine-grained cues. Therefore, we propose Bidirectional Slot Attention (BiSA), which reformulates aggregation as an iterative coupled system. Cross-Axis Consensus (CAC) progressively refines learnable slots by interpreting a single shared token--slot affinity along two complementary axes. Along the competition axis, slots vie for each token under a temperature shared across all of them, determining token ownership and inducing a non-redundant scene decomposition. Along the selection axis, a slot-specific temperature governs the breadth of each slot's response, spanning a spectrum from broad layouts to sparse fine-grained details. Their consensus couples non-redundant decomposition with multi-granular slot specialization. Furthermore, the two axes expose intrinsic token-reliability cues at no extra cost: a token's claim strength under competition and its salience under selection. Progressive Token Filtering (PTF) converts these cues into a retention probability that down-weights unreliable tokens before the next CAC iteration, without any segmentation branch or external prior, forming a self-reinforcing loop of competitive decomposition, selective focusing, and feedback purification. Across all three retrieval tasks, BiSA leads on five of six place recognition benchmarks (+4.2 R@1 on Baidu Mall), tops all 16 metrics of drone--satellite geo-localization (+8.4 R@1 at 150 m), and improves instance-level retrieval on ROxford-Hard by 4.5 mAP points. Notably, the selection axis adds only 20 learnable scalars, yet improves average R@1 by 2.8 points.",
    "published": "2026-11-18T13:04:10Z",
    "updated": "2026-11-18T13:04:10Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2611.24371"
  },
  {
    "id": "2611.24366",
    "title": "SCOUT: Risk-Guided Foundation-Model Escalation for Robust Tissue Detection in Whole-Slide Images",
    "authors": [
      "Cristian Tommasino",
      "Antonio M. Rinaldi"
    ],
    "abstract": "Reliable tissue detection is essential for whole-slide image analysis, yet high average segmentation accuracy can conceal failures involving pale tissue, small fragments, and heterogeneous staining. Pathology foundation models offer transferable representations, but exhaustive inference is computationally demanding and may introduce false-positive tissue predictions. We propose SCOUT (Selective Correction of Uncertain Tissue), a risk-guided cascade that selectively refines an initial thumbnail-based tissue mask. A lightweight audit network estimates the spatial distribution of segmentation errors and prioritizes candidate regions for processing by a frozen pathology foundation model. An asymmetric consensus rule integrates the resulting predictions with the initial mask to recover missed tissue while limiting false positives. A calibrated slide-level review score additionally controls the marginal rate of unflagged case-group failures under the calibration assumptions. Evaluation on a public multi-source, multi-stain benchmark shows that SCOUT reduces the proportion of case groups requiring mask correction from 38.1% for the best released detector to 18.6%, with particularly pronounced improvements in immunohistochemistry. Source-held-out experiments demonstrate better generalization than a segmentation network trained on the same annotations, while selective inference achieves an observed failure rate no higher than processing all candidate regions. Downstream, lymph-node classification with SCOUT masks is non-inferior to that obtained with two of the three released detectors evaluated. A variant built on an openly licensed foundation model is publicly released as an installable Python package with trained weights. These results support risk-guided foundation-model inference as an effective approach to tissue detection across heterogeneous histopathology data.",
    "published": "2026-11-18T13:00:38Z",
    "updated": "2026-11-18T13:00:38Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2611.24366"
  },
  {
    "id": "2611.24363",
    "title": "Transferable Named Sparse Features for Morphology-based Gleason Grading",
    "authors": [
      "Argyrios Zafeiriou",
      "Athanasios Kallipolitis",
      "Ilias Maglogiannis"
    ],
    "abstract": "Deep learning systems grade prostate biopsies at the level of pathologists, but most report a grade without the glandular architecture that justifies it. This work presents a grading system built on a sparse code over the tokens of a pathology foundation model. A sparse autoencoder pretrained on biopsies is aligned with multi-reader annotations, so that 69 of its 2048 features are named after Gleason morphologies such as cribriform glands, cords, and comedonecrosis. The same code feeds a grading network, which reads all features to predict Gleason patterns and the Grade Group, while morphology maps read directly from the named features. We evaluate the system on five public datasets that include needle biopsies, tissue-microarray cores, multi-reader annotations, and three scanners. The morphology maps remain stable across alignment runs and, without retraining, detect cribriform glands in external biopsies (area under the receiver operating characteristic curve, AUROC, 0.849) and pattern 5 in unseen cores when evaluated by up to six pathologists (AUROC 0.846 to 0.919). In an independent biopsy cohort, Grade Group agreement with three pathologists on Leica scans is close to their agreement with each other. Removing the named features reduces the corresponding Gleason pattern predictions by 49% to 98%, with effects larger than those from 20 activity-matched random feature removals. These results show that a shared sparse representation can support competitive Gleason grading while providing named morphological evidence that transfers across datasets and whose contribution to grading can be measured directly.",
    "published": "2026-11-18T12:57:35Z",
    "updated": "2026-11-18T12:57:35Z",
    "categories": [
      "eess.IV",
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2611.24363"
  },
  {
    "id": "2611.24362",
    "title": "PIPETTE: Prompt Injection Purple-Teaming for Robust LLM Agents",
    "authors": [
      "Lipeng He",
      "Yihan Wang",
      "Jiawen Zhang",
      "N. Asokan"
    ],
    "abstract": "Large language model (LLM) agents routinely interact with untrusted external data, exposing them to indirect prompt injection (IPI) attacks that hijack agents into executing attacker-chosen tasks. To uncover these vulnerabilities at scale, automated red-teaming methods often leverage reinforcement learning (RL) to generate attacks that achieve high attack success rates (ASR). Model developers use the attacks discovered during internal red-teaming to harden agents through adversarial training before deployment, a collaborative offensive-defensive process known in cybersecurity as purple-teaming. However, we show that achieving high ASR during red-teaming does not guarantee robustness gains from subsequent adversarial training. Specifically, we find that two state-of-the-art RL-based red-teaming methods, RL-Hammer and PISmith, suffer from mode collapse, repeatedly discovering similar attack strategies whose additional successes add no additional robustness improvements to adversarial training. To address this gap, we introduce PIPETTE, a unified prompt injection purple-teaming framework that effectively converts red-teaming discoveries into defender robustness improvements. PIPETTE employs a dictionary learning-based reward that encourages broader coverage of attack strategies during red-teaming. It also integrates an on-policy adversarial training pipeline tailored to IPI defense, enabling agents to resist attacks while completing legitimate user tasks. Extensive evaluations across agentic benchmarks (AgentDojo and ASB) demonstrate that PIPETTE produces defenders that achieve near-zero attack success rates on static attacks and can withstand strong adaptive attacks, while maintaining benign task utility close to that of the undefended baseline.",
    "published": "2026-11-18T12:56:06Z",
    "updated": "2026-11-18T12:56:06Z",
    "categories": [
      "cs.CR",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2611.24362"
  },
  {
    "id": "2611.24360",
    "title": "Towards Pose-Robust Few-Shot Vision-Language-Action Models",
    "authors": [
      "Wenhao Li",
      "Zhongyi Han",
      "Yuhao Wei",
      "Liang Han",
      "Yilong Yin",
      "Liqiang Nie"
    ],
    "abstract": "Fine-tuning a vision-language-action (VLA) model on a few dozen demonstrations is the standard way to put a manipulation policy on a robot, yet the resulting policy silently assumes that the camera and the robot base stay exactly where they were during data collection: a bumped tripod or a base re-docked a few centimetres away makes it reach for the wrong place. We show that both failures are one phenomenon, a change of the camera-to-base extrinsic that the policy has memorised, and that the robot carries everything needed to undo it. We introduce WACO, a world-anchored canonicalization framework for VLA models: the arm, placed by forward kinematics at the measured joint angles, serves as a metric calibration target, and the static scene serves as the world anchor that tells a moved camera from a moved robot. From a single RGB-D frame, WACO estimates both shifts without ground-truth extrinsics or extra data, canonicalises the image to the calibration viewpoint and the state, action and start pose to the calibration base frame, and fine-tunes the unmodified policy under the artefacts of its own estimator. We also introduce LIBERO-PoseShift, the first benchmark for RGB VLAs with graded camera, base and compound shifts. Across LIBERO-PoseShift, the LIBERO-Plus camera track and four real-world tasks on a UR5e robot, WACO consistently outperforms the standard few-shot recipe and prior viewpoint-robust methods, raising shifted success by 13.2 points in simulation and by 36.7 points on the real robot, recovering 90% of the simulation gap to a ground-truth oracle and 87% of the real-robot gap, and establishing a new state of the art among methods that use no perturbed training data, with no test-time calibration. Project page: https://peacelwh.github.io/WACO/.",
    "published": "2026-11-18T12:54:16Z",
    "updated": "2026-11-18T12:54:16Z",
    "categories": [
      "cs.RO",
      "cs.AI",
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2611.24360"
  },
  {
    "id": "2611.24357",
    "title": "Semantic Context Handoff with On-Demand Evidence for Long-Horizon Agents",
    "authors": [
      "Guolong Zheng",
      "Chen Hou",
      "Xu Yang",
      "Jianshan Zhang",
      "Tao Huang"
    ],
    "abstract": "Traditional long-horizon LLM agents often hand off context through full-history prompting, retaining all previous action--observation interactions. As execution proceeds, this history keeps growing, increasing inference cost and potentially degrading accuracy. Existing methods control this growth by preserving compact conclusions while removing earlier observations, but doing so can discard evidence that later becomes relevant. We introduce Semantic Context Handoff (SCH), whose central abstraction is state--evidence separation: a compact semantic state carries the agent's current interpretation, while supporting action--observation evidence remains separately addressable and can re-enter context when later execution makes it relevant, without separate summarization or retrieval-model calls. Empirically, SCH improves long-horizon agent performance while substantially reducing context cost. In a controlled 150-task SWE-bench study, SCH's evidence recovery improves Pass@1 from $80.0\\%$ to $86.9\\%$ at essentially unchanged token use and execution time. In the complete-system comparison, SCH achieves 86.9% Pass@1 while using 43% fewer tokens and 41% less wall-clock time than the strongest baseline by task performance. Across models and benchmarks, SCH consistently reduces token use relative to full-history prompting while remaining competitive with or improving upon the evaluated baselines. Trajectory analysis confirms that SCH recovers evidence from substantially earlier parts of the interaction history rather than merely preserving a recent context window.",
    "published": "2026-11-18T12:49:41Z",
    "updated": "2026-11-18T12:49:41Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2611.24357"
  },
  {
    "id": "2611.24353",
    "title": "When Figures Disagree with Text: Evaluating Autonomous Visual Evidence Verification in Scientific Papers",
    "authors": [
      "Guijia Zhang",
      "Hongbo Qiu",
      "Jiajun Zha",
      "Guohao Cai",
      "Hao Zheng",
      "Huihao Jing",
      "Kexu Cheng",
      "Shipeng Luo",
      "JinYang Huang",
      "Shing-Chi Cheung",
      "Changsheng Lu",
      "Haoxuan Che",
      "Harry Yang"
    ],
    "abstract": "Scientific figures carry evidence for the claims that cite them, so reviewing a paper means checking that a figure agrees with the text, and not only describing what the figure shows. Benchmarks of figure-text verification typically hand the model the figure, the claim, or the knowledge that an inconsistency exists, which leaves untested whether a model can find the figure worth checking in a complete paper, relate a visual element to the claim it conflicts with, and recognize the conflict. We study this autonomous setting on 31 full manuscripts, each carrying a reviewer-documented figure-text inconsistency from PRISMM-Bench that is hidden from the model. Six multimodal models review each PDF under a neutral prompt, and we then add one input at a time to the same manuscripts. Of 1,445 open-ended reviews, 60.6% mention the flawed figure, yet a grading rubric accepts only 3.3% as diagnosing its contradiction; a blind audit finds the rubric lenient, so we read these as rubric-accepted rates and compare conditions rather than absolute values. In a separate controlled run, naming the figure, without stating that it is flawed, raises rubric-accepted diagnosis from 4.3% to 20.4%, while a consistency instruction and coarse visual cues do not. When the contradiction is visible only in the rendered figure, text-only review yields no accepted diagnosis, while review of the rendered pages with the figure named reaches 15.8%. A baseline that lets the model choose which figures to check, ranked by centrality, stays at 4.8%. Deciding what to verify is thus a large part of the difficulty, and the selection rule we tested does not resolve it. Multimodal document understanding should be evaluated on whether a model can propose what to verify, not only answer questions about a figure it is handed.",
    "published": "2026-11-18T12:47:35Z",
    "updated": "2026-11-20T12:11:05Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2611.24353"
  },
  {
    "id": "2611.24352",
    "title": "OCTR2A: Real-Time RGB-to-BEV Trajectory Projection and Forecasting at Urban Intersections",
    "authors": [
      "Emanuele Iacobelli",
      "Simone Teglia",
      "Francesco Pro",
      "Claudia Melis Tonti",
      "Irene Amerini"
    ],
    "abstract": "Trajectory forecasting at urban intersections is often studied assuming that reliable bird's-eye-view (BEV) motion histories are available, which in practice requires costly resources such as LiDAR, aerial views, HD maps, or calibrated infrastructure. We address this upstream perception-to-forecasting problem by reconstructing and predicting agents' BEV trajectories only from paired opposite-corner RGB cameras mounted on existing urban infrastructure at variable heights at inference time. We introduce the Opposite-Corner Trajectory Reconstruction and Anticipation Architecture (OCTR2A), a modular pipeline integrating per-view detection with class refinement, geometric cross-camera matching, transformer-based BEV projection, and egocentric GRU forecasting, trained in cascade and mainly supervised with a soft multi-scale spatial-overlap loss. Since no public benchmark provides this sensing configuration, we introduce R3ST++, a Blender-based synthetic benchmark built from SIND trajectories that provides synchronized opposite-corner views, cross-view correspondences, and BEV ground truth, while also serving as a deployment-support simulator for site-specific fine-tuning. Experiments on these datasets show that, with 12 observed and 12 predicted frames at 10\\,Hz, OCTR2A achieves projection~-~forecasting ADE/FDE of 0.144/0.140~-~0.154/0.241~meters in real time on a single consumer GPU. Evaluated on ground-truth BEV histories, the forecasting module improves over the strongest state-of-the-art methods on SIND by 66.7\\%/41.7\\% ADE/FDE. Transfer experiments on TUMTraf-V2X show that R3ST++ pretraining supports adaptation to real-world roadside domains with different sensing configurations.",
    "published": "2026-11-18T12:47:15Z",
    "updated": "2026-11-18T12:47:15Z",
    "categories": [
      "cs.CV",
      "cs.AI",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2611.24352"
  },
  {
    "id": "2611.24347",
    "title": "automodel: A Skill for Agentic Model Discovery",
    "authors": [
      "Marco Virgolin",
      "Harry Desmond",
      "Ester Bergantin",
      "Giorgio Morales",
      "John W. Sheppard",
      "Luigi Romano",
      "Alessandro Lucantonio"
    ],
    "abstract": "The search for better models, whether expressed as analytical equations or neural architectures, has increasingly shifted from manual design toward data-driven automation. While a multitude of algorithms exist, ranging from exhaustive search to AlphaEvolve, recent advances in general-purpose coding agents such as Claude Code and OpenAI Codex raise the question: could providing such systems with a \"model discovery recipe\" be enough to discover or improve models? We present automodel, an agent skill for general model discovery. With case studies in astrophysics, cardiovascular dynamics, precision agriculture, traffic flow, and vehicle tire dynamics, we show how commercial agents equipped with automodel can successfully identify novel and scientifically-relevant models. Our findings suggest that encoding model-discovery methodology as a portable agent skill can provide a simple, interactive, powerful and broadly applicable alternative to domain-specific automated discovery pipelines. The skill is available at: https://github.com/unlayer-ai/automodel.",
    "published": "2026-11-18T12:43:45Z",
    "updated": "2026-11-18T12:43:45Z",
    "categories": [
      "cs.AI",
      "astro-ph.CO",
      "astro-ph.GA",
      "cs.NE"
    ],
    "url": "https://arxiv.org/abs/2611.24347"
  },
  {
    "id": "2611.24342",
    "title": "Exploring Daily Emotional Well-Being through Personalized Data Analysis",
    "authors": [
      "Adriana Rodríguez Rodríguez"
    ],
    "abstract": "This project analysed daily emotional well-being from a personalized perspective using records of emotional states and contextual information derived from daily life. It was based on the idea that well-being is not a fixed value, but varies from day to day, and can be better understood in relation to individual context and behaviour. The work is framed within the field of Data Science and focuses on emotional states at an individual level. The project focused on constructing an integrated daily dataset from multiple personal data sources and analysing emotional states. The distributions of emotional variables, their temporal evolution and the differences between users were studied, together with their variability over time. Personality and well-being questionnaires were also incorporated as stable references to better contextualize daily emotional results. A simple personalized recommendation approach was then developed by comparing similar days within each user, exploring how past contextual conditions relate to differences in the user's emotional state. Finally, machine learning techniques were used to evaluate whether daily contextual information contains signals that help distinguish between different types of days relative to a person's usual well-being. The project adopted an applied approach, with an exploratory scope focused on understanding patterns rather than building a fully predictive system. The results showed that emotional well-being is very personal and changes from day to day. General models had limited value, while personalized approaches captured these differences much better, highlighting the importance of analysing each person on their own terms.",
    "published": "2026-11-18T12:40:49Z",
    "updated": "2026-11-18T12:40:49Z",
    "categories": [
      "cs.HC",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2611.24342"
  },
  {
    "id": "2611.24334",
    "title": "Exploring multimodal AI--XR interactions for software development: From expert perspectives to semantic code outlines",
    "authors": [
      "Ilya Zakharov",
      "Alexey Markin",
      "Konstantin Ostroukhov",
      "Alexey Perminov",
      "Roham Koohestani",
      "Ekaterina Koshchenko",
      "Agnia Sergeyuk"
    ],
    "abstract": "AI tools can generate code quickly, but developers still need to understand and check the results. We explore how the enriched multimodal context derived from the extended reality (XR) workspace might help developers manage this information. We first interviewed 13 experts in AI, XR, and related fields to identify opportunities and design challenges (Study 1). These interviews informed two prototypes explored with 12 professional developers (Study 2): four tried a version where the code faded to become invisible after it was looked at, and eight tried a version that replaced viewed code sections with short descriptions of their purpose. In the second prototype, head direction helped determine when to offer a change, while manual input let developers apply it and reopen the original code. A separate open-ended demonstration with seven software-engineering researchers provided complementary feedback. Participants' accounts suggested that descriptions could provide an overview of unfamiliar code and serve as reminders when revisiting it. However, difficulty comparing descriptions with source code, headset limitations, and controls that deviates from regular IDE routines could introduce additional effort. These exploratory findings identify requirements for attention support: make summaries easy to recognize and access, preserve straightforward inspection of the original code, and retain familiar navigation and editing practices. The study contributes to human-centered multimodal systems by showing how the coordination of input channels and AI-generated representations must account for users' attention, verification needs, and established ways of working.",
    "published": "2026-11-18T12:36:29Z",
    "updated": "2026-11-18T12:36:29Z",
    "categories": [
      "cs.HC",
      "cs.SE"
    ],
    "url": "https://arxiv.org/abs/2611.24334"
  },
  {
    "id": "2611.24330",
    "title": "Can Weight-Space Programming Alter Learned Ethical Priorities?",
    "authors": [
      "Kai Yi Ji"
    ],
    "abstract": "We investigate whether a weight edit can alter how a model trades off honoring a commitment against benefiting more people. In a concept-supervised text model, we alter fitted choice weights so that the benefit required to override a formal pledge is larger than for an ordinary promise. Across six independently trained text readers, the edit selects the larger group in both orders on 100% of targeted ordinary conflicts and 83.3% of targeted formal conflicts. It preserves the source model's success rates on smaller conflicts and its factual accuracy. The remaining formal-conflict failures coincide with errors reading a beneficiary number. A separate classifier demonstrates why this distinction matters: reusing a factual answer passes an unconditional choice test but fails to preserve small-gap promises. In a YOLO11n pilot on COCO128, a bias edit increased small-target matches from 3/43 to 9/43, and an equivalent score calibration reproduced the retained detections. These exploratory results show a way to test selective changes to learned priorities in a model with an exposed trade-off mechanism. Whether the method can discover such changes in less structured language models remains open.",
    "published": "2026-11-18T12:31:23Z",
    "updated": "2026-11-18T12:31:23Z",
    "categories": [
      "cs.CV",
      "cs.AI",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2611.24330"
  }
];
