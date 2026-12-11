window.PAPER_DATA_UPDATED_AT = "2026-12-12";
window.PAPER_ITEMS = [
  {
    "id": "2612.17347",
    "title": "MI-MMSearch: Multi-Image Vision Centric Benchmark for Multimodal Agentic Search",
    "authors": [
      "Kartik Narayan",
      "Tian Cao",
      "Zhen Yang",
      "Peng Zhou",
      "Vishal M. Patel",
      "Lunbo Xu",
      "Xiaohui Tao",
      "Zhe Gan"
    ],
    "abstract": "Multimodal large language models (MLLMs) are now capable of leveraging external search tools for visual question answering. However, existing multimodal deep research systems still exhibit shallow multimodal reasoning. Current benchmarks typically rely on a single image, after which retrieval and reasoning proceed largely in the textual domain. Likewise, most data generation pipelines remain text-centric, using images primarily as retrieval cues rather than integral components of reasoning. This setup fails to capture challenges such as cross-image evidence aggregation, visual disambiguation, and reasoning over distributed visual context. To quantify these limitations, we introduce MI-MMSearch, a benchmark of 339 questions spanning 1-image, 2-image, and 3-image settings. Our tasks require joint reasoning over interconnected visual and textual evidence distributed across multiple images and external knowledge sources, preventing reliance on single-image or text-only shortcuts. The evaluations of state-of-the-art multimodal search agents on our benchmark reveals significant performance degradation as image cardinality increases, exposing failures in cross-image grounding, planning, and multimodal tool use. These findings highlight the need for deeper integration of visual evidence in future MLLM-based research agents.",
    "published": "2026-12-10T18:59:59Z",
    "updated": "2026-12-10T18:59:59Z",
    "categories": [
      "cs.CV",
      "cs.AI",
      "cs.IR"
    ],
    "url": "https://arxiv.org/abs/2612.17347"
  },
  {
    "id": "2612.17346",
    "title": "Code as Pixels: Language Model Programs for Better Image Diffusion",
    "authors": [
      "Hongyang Du",
      "Yunfei Xie",
      "Cheng Wan",
      "Xiaoyan Cong",
      "Shihang Gui",
      "Shitian Zhao",
      "Vitor Guizilini",
      "Chen Wei",
      "Junjie Ye",
      "Yue Wang"
    ],
    "abstract": "Traditional computer graphics separates building a scene's layout and geometry from rendering it into pixels. By contrast, diffusion and flow-matching models dominate image generation and editing, yet struggle with text, layout, and structure. Natural language prompts cannot specify exact glyphs, counts, or spatial coordinates. Prior work steers generation in latent space via inversion, velocity editing, or attention manipulation, yet entangled latent representations remain hard to control. We argue that precise control belongs instead in explicit pixel space, and introduce Code as Pixels, a training-free framework that guides image diffusion with language model programs. At an intermediate step, we decode the one-step clean latent estimate for a coding agent to inspect and edit pixels, then re-encode and denoise only the modified region. In single-round text-to-image generation, Code as Pixels sets open-source state of the art on six of seven benchmarks, surpassing Qwen-Image and Nano-Banana-Pro overall. Within three refinement rounds, it enables frozen text-to-image models to perform single-turn and drift-free multi-turn editing without fine-tuning, surpassing Nano-Banana-2 and GPT-Image-2. Scaling test-time compute further lifts frozen MiniMax-H3-Image past proprietary Nano-Banana-3. Code as Pixels thus pairs deterministic code for precise control with diffusion for realistic generation and editing.",
    "published": "2026-12-10T18:59:58Z",
    "updated": "2026-12-10T18:59:58Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.17346"
  },
  {
    "id": "2612.17345",
    "title": "VITRO: Extracting Objects Sealed in Refractive Containers with Gaussian Ray Tracing",
    "authors": [
      "Li-Zhong Szu-Tu",
      "Ting-Lin Wu",
      "Chia-Jui Chang",
      "He Syu",
      "Yi-Ruei Liu",
      "Wei-Lun Chao",
      "Yu-Lun Liu"
    ],
    "abstract": "Museum specimens sealed in jars of preserving fluid or embedded in resin can only be photographed through their containers, where straight-ray methods bake the refraction into the object. Implicit methods trace refracted rays through a closed container but render at less than one frame per second, while fast Gaussian methods handle only one open water surface or thin glass that does not bend light. We present VITRO, a Gaussian ray tracing method that refracts each ray through a closed container and confines a medium to its interior. With the container, medium, and object kept separate, the object renders alone at 394 FPS, over 4,000x faster than implicit methods. In real captures, however, occluders and reflections leave some directions poorly observed, wrapping the extracted object in a semi-transparent haze that the medium hides until the container is removed. We suppress this haze by adapting two priors to refracted rays: a Refracted Visual Hull (RVH) that marks empty space during training, and a Referenced Iterative Dataset Update (Ref-IDU) that repairs object-only renders with a diffusion model guided by the distorted photographs. On seven objects captured in water-filled containers with pseudo ground truth, VITRO halves the Chamfer distance of the best implicit, Gaussian, or coding-agent baseline (1.96 vs. 3.86 mm). On real specimens, including three jars we imaged, adding RVH and Ref-IDU reduces haze magnitude by about two-thirds, particularly in novel views. Project page: https://sytwu.github.io/VITRO/",
    "published": "2026-12-10T18:59:56Z",
    "updated": "2026-12-10T18:59:56Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.17345"
  },
  {
    "id": "2612.17344",
    "title": "SoPhy: Physically Plausible Video Generation via Self-Distillation",
    "authors": [
      "Md Haider Zama",
      "David Romero",
      "Salman Khan",
      "Ivan Laptev",
      "Fabio Pizzati"
    ],
    "abstract": "Video diffusion models can synthesize visually realistic scenes but often struggle to generate physically plausible motion and interactions. Recent approaches address this limitation by transferring knowledge from separately pretrained video understanding models. We investigate whether useful physical guidance can instead be obtained from the generative model itself. Our approach builds on a simple observation: conditioning a video model on sparse keyframes improves the physical plausibility of the videos generated through interpolation. Motivated by this property, we introduce SoPhy, a method for improving physical plausibility with self-distillation. We first adapt a pretrained video diffusion model to keyframe interpolation and use it as a teacher for a student without the additional keyframe information. By aligning pairwise relations between their intermediate features, we transfer the physical plausibility benefits of interpolation to video generation. We update the teacher through an exponential moving average of the student to benefit from improved physical plausibility. Our experiments demonstrate improved physical plausibility over representation alignment baselines using large pretrained models.",
    "published": "2026-12-10T18:59:55Z",
    "updated": "2026-12-10T18:59:55Z",
    "categories": [
      "cs.CV",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.17344"
  },
  {
    "id": "2612.17342",
    "title": "MAGE: Metric Agentic Geometry Estimation using Accidental Rulers",
    "authors": [
      "Guangzhao He",
      "Linyi Jin",
      "Pratul P. Srinivasan",
      "Hadar Averbuch-Elor",
      "Wei-Chiu Ma",
      "George Kopanas",
      "Noah Snavely",
      "Aleksander Holynski",
      "Jonathan T. Barron",
      "Philipp Henzler",
      "Dor Verbin"
    ],
    "abstract": "Modern geometry estimation models can reliably recover relative scene geometry from an image or video, but often struggle to accurately estimate its metric scale. Learning to estimate scale accurately requires large amounts of real-world data, which are difficult to collect outside of controlled indoor environments or driving vehicles. As a result, current metric depth estimators rely heavily on synthetic datasets or narrow sensor domains, causing severe generalization errors when applied to arbitrary and unconstrained real-world inputs. In this work, we unlock vast quantities of in-the-wild supervision by leveraging accidental rulers - objects present in images and videos, whose physical dimensions are known or can be found on the Internet. To utilize these cues, we introduce an agentic pipeline that automatically identifies these rulers, retrieves their physical size distributions, and uses them as scale references to convert relative geometry into accurate metric depth. Using this pipeline, we curate a diverse metric depth dataset of 100K frames derived from 2.3 million video clips, and use it to train a monocular metric depth model. Our model outperforms existing state-of-the-art baselines, reducing average absolute relative error by 24.2% on standard metric depth benchmarks across a varied collection of indoor and outdoor datasets, demonstrating that our agentic data curation pipeline offers a highly effective approach to obtaining scalable 3D vision training data grounded in real-world metric scale.",
    "published": "2026-12-10T18:59:54Z",
    "updated": "2026-12-10T18:59:54Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.17342"
  },
  {
    "id": "2612.17343",
    "title": "SoundingBoxes: What, When, and Where Sounds Occur in Videos",
    "authors": [
      "Mengyu Yang",
      "Oriol Nieto",
      "Johannes Imort",
      "Anqi Yang",
      "Zhiwen Cao",
      "Naji Khosravan",
      "James Hays",
      "Justin Salamon",
      "Bryan Russell",
      "Prem Seetharaman"
    ],
    "abstract": "Understanding the sounds in a video requires knowing what each sound is, when it occurs, and where it is coming from. Existing works address these questions through separate tasks, such as sound source localization, diarization, sound event detection, and captioning, leading to specialized models and disconnected outputs. We instead unify these into one task called dense audio-visual grounding and train a single model, SoundingBoxes, that jointly captions, timestamps, transcribes, and localizes every sound event. To train our model, we develop an annotation pipeline that cascades specialized and reasoning models to generate labels at scale. On a new benchmark that evaluates all three jointly, SoundingBoxes nearly doubles the accuracy of Gemini 3.1 Pro. It also achieves the state of the art on sound source localization and speaker attribution, while remaining competitive on timestamping and captioning.",
    "published": "2026-12-10T18:59:54Z",
    "updated": "2026-12-10T18:59:54Z",
    "categories": [
      "cs.CV",
      "cs.SD"
    ],
    "url": "https://arxiv.org/abs/2612.17343"
  },
  {
    "id": "2612.17336",
    "title": "Agentic Video Motion Editing with Point Tracks",
    "authors": [
      "Cheng-De Fan",
      "Mian-Heng Shan",
      "Ming-Lun Lee",
      "Kun-Ru Wu",
      "Yu-Chee Tseng",
      "Yao-Chih Lee",
      "Jia-Bin Huang",
      "Yu-Lun Liu"
    ],
    "abstract": "Many video edits change what happens rather than how things look: a pass should reach another player, or a ball should knock down all ten pins. Such motion edits must change the actions and the events they cause while keeping the rest of the video intact. Yet existing instruction-based editors and video generation models struggle with these tasks. We present an agentic framework for text-driven video motion editing. First, a coding agent measures the motion of the source video as point tracks with vision tools and writes code that turns these source tracks into target tracks for the prompt. We then use a track-conditioned video-to-video model to generate the edited video. The target tracks specify where each tracked point moves, so the model follows the edit instead of inferring it from text. The unchanged tracks preserve the rest of the scene. Finally, a fresh session of the agent reviews the result and, if the user approves, revises the tracks. Experiments on edits to actions, interactions, and physical events show that our method improves edit accuracy and preservation compared with open video editors and commercial video generation models. Project page: https://agentic-video-motion-editing.github.io/",
    "published": "2026-12-10T18:59:33Z",
    "updated": "2026-12-10T18:59:33Z",
    "categories": [
      "cs.CV",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.17336"
  },
  {
    "id": "2612.17335",
    "title": "Feed-Forward Long Sequence Streaming 3D Gaussian Splatting with Token Memory Retrieval",
    "authors": [
      "Honggyu An",
      "Mungyeom Kim",
      "Minkyeong Jeon",
      "Jisang Han",
      "Jaewoo Jung",
      "Sunghwan Hong",
      "Takuya Narihira",
      "Kazumi Fukuda",
      "Donghwan Shin",
      "Yuki Mitsufuji",
      "Seungryong Kim"
    ],
    "abstract": "Streaming feed-forward 3D Gaussian Splatting (3DGS) processes a stream of input images, enabling scalable reconstruction of long sequences and scene updates as new observations arrive. However, existing methods predict pixel-aligned Gaussians and therefore generate redundant Gaussians in overlapping regions, which make the representation heavy and expensive, accumulate misalignment across chunks, and interfere with one another, corrupting the renderings of other chunks. In this paper, we present ReMemSplat (Retrieval from Token Memory for Gaussian Splatting), which extends query-based feed-forward 3DGS with two memories from which each chunk retrieves information of previous chunks, by rendering and by token selection. Since reconstructed regions need not be generated again, ReMemSplat retrieves previous Gaussians from a 3D Gaussian spatial memory by rendering them into the current views, and initializes queries only in newly observed or poorly reconstructed regions. To better recover these regions, the decoder retrieves relevant tokens from a token memory retrieval. A streaming token refiner further retrieves the existing tokens affected by the current chunk and refines them with the new ones, preventing each chunk from degrading the renderings of the others. Across five datasets, ReMemSplat outperforms offline and streaming baselines, scales to sequence lengths at which offline methods run out of memory, and supports continual scene updates.",
    "published": "2026-12-10T18:59:32Z",
    "updated": "2026-12-10T18:59:32Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.17335"
  },
  {
    "id": "2612.17333",
    "title": "Mini-Frontier-Lab: Can Agents Automate AI Research and Train Language Models from Scratch?",
    "authors": [
      "Jiacheng Zhu",
      "Yuxiang Wei",
      "Fred Zhang",
      "Kilian Lieret",
      "John Yang",
      "Yichuan Wang",
      "Zhifei Li",
      "Andy Su",
      "Dinghuai Zhang",
      "Pengcheng Yin",
      "Yi Zhang",
      "Yining Yang",
      "Chao Zhou",
      "Chen Liang",
      "JX Lin",
      "Joseph E. Gonzalez",
      "Matei Zaharia",
      "Tri Dao",
      "Naila Murray",
      "Luke Zettlemoyer",
      "Tianhe Yu",
      "Zhiqing Sun",
      "Madian Khabsa",
      "Siqi Zuo",
      "Rui Hou"
    ],
    "abstract": "AI systems are becoming increasingly capable of building their successors, turning recursive self-improvement (RSI) from an idea into a measurable capability. However, most existing benchmarks on RSI cover only limited settings with a focus on small models and limited GPU access. We introduce Mini-Frontier-Lab (MFL), a benchmark that emulates the development loop of frontier models. Our benchmark consists of 29 long-horizon, open-ended research tasks on large-scale architectures, realistic LLM training stacks and an 8-GPU node. Key to the realism and difficulty of the benchmark is \\emph{chain-of-environments}, where an agent carries its deliverable from one task into the next, an evaluation setup that mirrors the full R\\&D cycle of frontier models. For instance, in the ``full-loop'' setting, we take 5 of the 29 tasks, on pre-training, mid-training, SFT, RL and RLHF, and evaluate an agent in building an LLM from scratch. We complement each open-ended task with a frontier bar: a level of performance, set by human experts, that an agent must reach to solve the task. We find our benchmark extremely difficult for current models: across 8 frontier models, the best can reach the bar at a rate of 3.4\\% (pass@1). Overall, our benchmark suggests a meaningful gap between current AI capabilities and full RSI.",
    "published": "2026-12-10T18:59:30Z",
    "updated": "2026-12-10T18:59:30Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.17333"
  },
  {
    "id": "2612.17326",
    "title": "Cognitive Zeitgeist: Interactive Framework to map how Tools impact Humans",
    "authors": [
      "Nataliya Kosmyna",
      "Eugene Hauptmann",
      "Diane Balallo",
      "Pattie Maes"
    ],
    "abstract": "Humans are fragile species, we evolved to survive in societies, working together, relying closely on how we model other humans' performance and behaviors, ultimately making information our survival currency. Cognitively, there is a tax on all information we input, output, process, keep, remember, and even when we forget. We built tools to help ourselves with all types of cognitive tasks, from students who are learning to older adults living with neurodegenerative diseases such as Alzheimer's or other forms of dementia. The distribution of our cognitive efforts around how we process information splintered starting with the first songs, cave paintings and all the way to the written books, calculators, websites, mobile phones, Large Language Models (LLMs), Brain-Computer Interfaces (BCIs). This work addresses the spectrum of cognitive abilities impacted by use of multitude of our current and future technologies, providing the summary for future cognitive anthropologists to dig deeper. We offer a multidimensional framework to map the impact on human cognition in temporal, attentional, augmentation, diminishment, and other dimensions. Our framework builds upon analysis of over 160 papers and provides an overview of each tool in the proposed framework and its cognitive impact on each age group. Finally, we introduce KChart interactive tool to be able to track the impact on the human cognition and differentiate between multiple tools.",
    "published": "2026-12-10T18:58:48Z",
    "updated": "2026-12-10T18:58:48Z",
    "categories": [
      "cs.HC",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.17326"
  },
  {
    "id": "2612.17324",
    "title": "PhysHow: Grounding Procedural Knowledge into Physical Experience",
    "authors": [
      "Jieneng Chen",
      "Ruihong Shen",
      "Chengxin Qian",
      "Evans Han",
      "Haowen Zhou",
      "Sean Wu",
      "Joshua B. Tenenbaum",
      "Zhanpeng He",
      "James Zou",
      "Jiajun Wu"
    ],
    "abstract": "Coding agents improve quickly because every software task can be checked by running its tests. Physical procedures, however, have no such check. Over 200,000 online guides tell a person to \"rinse the test tube,\" but not that water enters only beneath the running spout or that a filled tube spills when tilted, details a robot can learn only by trying. We present PhysHow, which grounds written procedures into simulation environments where such details become physical experience. From a guide, a coding agent writes the scene, subgoals with safety constraints, and physical interaction rules, and revises them from simulation diagnostics until the environment passes a physical fail-to-pass check. The goal must stay unmet when the robot stays still, and a closed-loop expert must reach it in every sampled scene, so environments are verified without human inspection. PhysHow achieves over 90% physical validity and produces PhysHow-Studio, a collection of 500 environments. Frontier agentic policies achieve at most 28.9% success on the evaluation set, revealing their limited ability to handle the diverse physical tasks. Practice in PhysHow-Studio raises average success across two models on unseen tasks from 25.0% to 37.5%, while expert demonstrations improve a $π_{0.5}$ policy from 0% to 14.5% without human teleoperation. Surprisingly, PhysHow-derived experience also improves real-world robot execution without live human guidance: on tube insertion, two agentic models each succeed in all five trials, compared with three of five for a human-guided baseline, while more than halving mean trial duration. PhysHow paves a way for robots to turn written procedures into physical experience at scale.",
    "published": "2026-12-10T18:58:45Z",
    "updated": "2026-12-10T18:58:45Z",
    "categories": [
      "cs.RO",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.17324"
  },
  {
    "id": "2612.17323",
    "title": "Thinking with Spatial Evidence: 3D-Grounded Evidence Learning for Video Spatial Understanding",
    "authors": [
      "Deheng Zhang",
      "Letian Shi",
      "Sayan Deb Sarkar",
      "Runyi Yang",
      "Yuqian Fu",
      "Lei Sun",
      "Kanzhi Wu",
      "Luc Van Gool",
      "Ajad Chhatkuli",
      "Danda Pani Paudel"
    ],
    "abstract": "Video spatial reasoning requires models to integrate visual information across frames to understand spatial relationships. Models trained with final-answer-only supervision can exploit biases in the training distribution without learning to identify the visual evidence that supports their predictions. This motivates explicit supervision of both what spatial evidence a model should extract and how it should reason from that evidence. We present Thinking with Spatial Evidence, a framework for learning task-driven 3D evidence grounding and spatial question answering by reasoning on the same geometric evidence. Our approach decomposes spatial question answering into two stages. First, the vision-language model (VLM) predicts task-driven object instances as frame-wise oriented 3D bounding boxes. Using estimated camera poses, these predictions are aligned and fused into a shared reference coordinate frame. Second, the VLM answers the question based on both the video and the predicted 3D evidence. We supervise evidence grounding and evidence-conditioned spatial reasoning with stage-specific objectives. For evidence grounding, we combine structured-output supervision with a multi-view reprojection objective that enforces geometric consistency across views. For question answering, we distill geometric computation rules into the answering VLM through chain-of-thought (CoT) supervision, and generate response from the video, question, and boxes. Compared with a direct-answer-only baseline, our model improves performance by 13.1 points on ReVSI. By directly supervising the 3D evidence underlying spatial answers, Thinking with Spatial Evidence teaches models not only to predict the correct answer, but also to identify and reason from the spatial evidence. Our code, checkpoints will be publicly available. Project page: https://insait-institute.github.io/EvidenceThinker/",
    "published": "2026-12-10T18:58:24Z",
    "updated": "2026-12-10T18:58:24Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.17323"
  },
  {
    "id": "2612.16189",
    "title": "EPIC: Robust Self-Intersection Handling via Early Prevention in Neural Cloth Simulation",
    "authors": [
      "Sinan Wang",
      "Zhouyingcheng Liao",
      "Jinjin He",
      "Yuchen Sun",
      "Duowen Chen",
      "Jihun Yu",
      "Taku Komura",
      "Bo Zhu"
    ],
    "abstract": "Self-intersections remain a major challenge in neural cloth simulation: a small crossing between cloth layers can grow into a tangle that persists for many frames. Existing methods provide weak corrections when crossings are small, yet separating the layers becomes ambiguous once a deep tangle forms. Classical simulators prevent crossings by responding to approaching layers, but a neural simulator can predict an intersecting state in a single step. Our insight is to bring this preventive principle into learning by addressing crossings while they are still shallow, when a small local correction can move the layers back to their original sides. We present EPIC, which combines a Minkowski-based loss that directly penalizes penetration between triangles with inserted, onset-targeted backpropagation through time (iBPTT), which propagates losses from early crossings through the preceding predictions to keep them from developing into persistent tangles. On the benchmark of SENC, a state-of-the-art self-supervised simulator, EPIC has about 40x fewer intersecting triangle pairs on a t-shirt and 10x fewer on a long skirt, and spends 8x fewer frames tangled on the long skirt. Its loss is 12-63x faster to evaluate than SENC's penetration-volume loss, and its predictions more closely match simulated ground truth.",
    "published": "2026-12-10T06:10:11Z",
    "updated": "2026-12-10T06:10:11Z",
    "categories": [
      "cs.GR",
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.16189"
  },
  {
    "id": "2612.16177",
    "title": "Retrieving Surgical Experience: Video Foundation Models for Similar-Case Robotic Surgical Assistance",
    "authors": [
      "Edoardo Fazzari",
      "Nicola Messina",
      "Alberto Vignola",
      "Luca Morgantini",
      "Fabrizio Falchi",
      "Simone Crivellaro",
      "Cesare Stefanini"
    ],
    "abstract": "Video-to-video retrieval in robotic surgery is a challenging yet potentially valuable capability for surgical education, preoperative preparation, and intraoperative decision support. By retrieving relevant segments from previously recorded procedures, surgeons can access reference cases exhibiting similar operative phases, steps, or anatomical situations. However, retrieval from large-scale surgical video archives remains difficult. Existing medical retrieval systems have primarily focused on text-based queries over clinical reports or image-based queries over preoperative imaging, while video-based retrieval remains comparatively underexplored despite video being the primary source of visual information during minimally invasive and robotic procedures. In this work, we present a training-free framework for efficient robotic surgical video retrieval. Our approach leverages foundation video encoders to extract semantic representations of surgical clips and uses FAISS-based similarity search for efficient nearest-neighbor retrieval, enabling real-time querying without task-specific model training. The framework is integrated into \\textbf{SurgiMatch}, a web-based platform that manages surgical videos and their associated feature representations and supports both offline video queries and live-stream-based retrieval. We evaluate the proposed approach on three datasets: two public surgical video datasets, Cholec80 and MultiByPass140, and a private dataset of robotic urological procedures acquired with the daVinci Single-Port system, including prostatectomy and nephrectomy cases. The results demonstrate that foundation video representations enable meaningful retrieval across different surgical procedures and datasets without task-specific training, highlighting the potential of the proposed framework as a generalizable and real-time solution for surgical video retrieval.",
    "published": "2026-12-10T05:58:17Z",
    "updated": "2026-12-10T05:58:17Z",
    "categories": [
      "cs.CV",
      "cs.IR"
    ],
    "url": "https://arxiv.org/abs/2612.16177"
  },
  {
    "id": "2612.16174",
    "title": "Seeing but Not Speaking: Most Token-Mass Interference in Budget-Bounded Video Question Answering Is a Decoding Artifact",
    "authors": [
      "Aman Verma",
      "Anupam Rawat"
    ],
    "abstract": "Budget-bounded video QA methods are often compared at a matched frame count, but the per-frame pixel budget can change visual-token consumption by 4.2x for one answerer; token counts at matched resolution also vary by nearly an order of magnitude across tokenizer families. We measure this confound and find that, at a matched token budget, the split between frame count and resolution, rather than the selector, drives accuracy. Across six Qwen checkpoints (2-8B), three other model families, and seven benchmarks, we map where visual-token mass helps and hurts. A controlled decomposition suggests that reducing tokens in non-evidence frames can improve accuracy by up to 0.28, while increasing evidence-frame resolution contributes almost nothing. This asymmetry is largely an artifact of answer readout, not visual interference: reading the answer at the model's actual emission position rather than using free generation removes 83% of the effect (bootstrap 95% CI [0.689, 1.000], n=1,055). On gold spans, the token-mass impact falls from +0.132 (p=6.2e-11) to +0.022 (p=0.054, paired). The residual is bounded above, not absent. Under high token mass, one susceptible checkpoint produces a near-constant generated answer (92% one letter, chance accuracy), while its discriminative knowledge remains recoverable at zero cost. A label-free diagnostic distinguishes it from five unaffected sibling checkpoints (0.970 vs. 0.222-0.284). A LoRA update to 0.12% of weights also repairs it, but two thirds of the gain concerns generation rather than capability. We contribute a control and detector, tested on one checkpoint with five negative-control siblings. Since generative readout is the field's default, other reported long-context visual degradations may share this confound; we have not tested published results and offer this as a hypothesis that the released protocol makes inexpensive to test.",
    "published": "2026-12-10T05:55:41Z",
    "updated": "2026-12-10T05:55:41Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.16174"
  },
  {
    "id": "2612.16161",
    "title": "SCALE3D: An Indoor Real-world Scene Dataset and Benchmark Beyond Room-scale",
    "authors": [
      "Yiming Hao",
      "Jiewen Xiao",
      "Jinjian Zhao",
      "Huanmin Huang",
      "Yaozhao Gu",
      "Yuancheng Zhou",
      "Xiaoguang Han",
      "Kun Zhou"
    ],
    "abstract": "Indoor 3D scene understanding and generation have advanced rapidly, yet existing real-world datasets rarely combine whole-floor scans with structured architectural ground truth, limiting evaluation in large indoor environments. We introduce SCALE3D, a large-scale indoor dataset and benchmark pairing terrestrial laser scans with professionally constructed and precisely aligned IFC models. It contains 81 floors covering over 178,000 square meters across diverse building types, capturing real scan artifacts and large-scale spatial structures. To evaluate models under these realistic whole-floor conditions, we establish benchmarks for scan-to-CAD reconstruction, semantic and instance segmentation, and floorplan estimation. Room-scale models generalize poorly to whole floors; fine-tuning on SCALE3D improves performance. The project page is available at https://ex2333.github.io/scale3d/",
    "published": "2026-12-10T05:45:21Z",
    "updated": "2026-12-10T05:45:21Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.16161"
  },
  {
    "id": "2612.16158",
    "title": "AutoMind-DCAD: Precise Geometric Question Answering on Engineering Drawings with DXF-Native Geometric Understanding",
    "authors": [
      "Shuiqing Liu",
      "Ying Jiang",
      "Yang Yang",
      "Yuming Li",
      "Jicheng Zhao",
      "Fei Wang",
      "Shunyu Gou",
      "Changwang Zhang",
      "Hanling Yi",
      "Chuang Dai"
    ],
    "abstract": "Vision-language models struggle to recover precise geometry from rasterized engineering drawings. We introduce AutoMind-DCAD, which combines rendered drawings with their native Drawing Exchange Format (DXF) representations for geometric question answering. DXF entities are serialized into compact geo tokens using base-1000 numeric encoding. These tokens enter the backbone's input sequence, while a bidirectional GeoEncoder supplies geometric memory through zero-initialized gated cross-attention. An eight-stage curriculum progressively develops numerical decoding, entity retrieval, and cross-modal grounding. We also construct the DeepGeoCAD benchmark from 904 real drawings, with color-anchored geometric questions and programmatically computed answers. On its 290-question held-out geometric test set, AutoMind-DCAD achieves 82.1% accuracy, compared with 79.0% for a raw-DXF text baseline fine-tuned on the same backbone and data, and 67.2% for zero-shot Qwen3.8-Max.",
    "published": "2026-12-10T05:44:55Z",
    "updated": "2026-12-10T05:44:55Z",
    "categories": [
      "cs.CV",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.16158"
  },
  {
    "id": "2612.16152",
    "title": "Designing participatory AI for pregnancy information seeking across personal networks and social media",
    "authors": [
      "Nastaran Jadidi",
      "Megan Genetti",
      "Vineet Pandey"
    ],
    "abstract": "Pregnancy involves ongoing, stage-specific information needs that existing models of health information seeking do not fully represent, and the information ecosystem pregnant people navigate continues to evolve as new sources such as generative AI emerge. To understand how pregnant people in the United States navigate this landscape, we interviewed 14 participants who were pregnant or had been pregnant within the previous six months. Participants valued offloading the cognitive effort of information seeking, receiving personalized information, and being directed to sources they could verify themselves. They drew on partners, family, and peers with relevant professional or lived expertise, used AI for immediate and tailored responses, and turned to TikTok as an accessible starting point for discovering experiences and topics. Building on these findings, we present two design scenarios: an AI-mediated system that coordinates a pregnant person's trusted social network and synthesizes contributions with attribution and explicit conflict, and a participatory evidence synthesis approach that situates social media health claims within a broader evidence landscape and escalates contested questions to institutional experts.",
    "published": "2026-12-10T05:28:48Z",
    "updated": "2026-12-10T05:28:48Z",
    "categories": [
      "cs.HC"
    ],
    "url": "https://arxiv.org/abs/2612.16152"
  },
  {
    "id": "2612.16150",
    "title": "Heads-Up Agentic Interactions: Opportunities and Challenges",
    "authors": [
      "Shengdong Zhao",
      "Hai-Ning Liang",
      "Haiming Liu",
      "Nuwan Janaka",
      "Ian Oakley"
    ],
    "abstract": "Large language models are moving from question-answering systems toward agents that plan, call tools, and execute tasks over extended periods. Building on recent work that decomposes human-AI collaboration into specification, process, and evaluation alignment, we describe three recurring human actions in delegated work: specifying a goal, monitoring progress, and evaluating output. We refer to this pattern as the Specify-Monitor-Evaluate (S-M-E) cycle. When users coordinate multiple concurrent agents, the cycle creates an intermittent rhythm of attention, with high involvement at the beginning and end of a task and lighter monitoring during autonomous execution. The interaction problem is therefore not only how to control an agent, but how to support repeated specification, monitoring, and evaluation without drawing users away from ongoing physical activity. We argue that optical see-through smart glasses are a promising platform for this problem because they combine persistent availability with situated presentation in the physical world. We identify three research challenges for heads-up agentic interaction: low-friction specification, glanceable but information-rich monitoring, and precise correction.",
    "published": "2026-12-10T05:26:50Z",
    "updated": "2026-12-10T05:26:50Z",
    "categories": [
      "cs.HC",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.16150"
  },
  {
    "id": "2612.16149",
    "title": "A novel Toulmin knowledge graph framework for addressing ill-posed problems in geology: controlled experimental evaluation",
    "authors": [
      "Yixin Wu",
      "Haipeng Li",
      "Jin Ning"
    ],
    "abstract": "Sedimentological interpretations are argumentative: a paper asserts that a facies association records a particular process, supports the assertion with field, core or experimental evidence, and often disagrees with earlier work. Literature search returns passages, not arguments, and a general-purpose language model asked the same question answers fluently while silently inventing or misattributing the underlying evidence, a failure mode familiar from hallucination studies (Ji et al., 2023). We build, from 47 sedimentology and stratigraphy documents, a knowledge base that stores both entity-level knowledge (15,961 entities, 24,765 relations) and an argument layer of 1,470 Toulmin-style claims with 2,144 evidence spans, of which 97.5% are matched verbatim to the source text, plus 1,805 cross-paper stance judgements (292 supporting, 44 contradictory). We then evaluate six retrieval conditions that differ only in what is placed in the context window: no context, text chunks, chunks plus graph, chunks plus graph plus claims, chunks plus claims, and an oracle that receives the evidence known to be relevant. Forty cross-paper questions in five categories are answered by a locally served 27B model and scored blind by an independent LLM judge whose re-rating correlation is r = 0.94. Closed-book answers contain at least one factual error in 75% of cases despite near-identical length and coverage. Adding a graph raises the score from 7.00 to 7.90 (of 15) and adding the claim layer to 8.75, halving the error rate to 35%. The oracle reaches 12.85, so the remaining gap is one of evidence recall rather than reasoning. We release the code, the prompts and the derived claim records, and we discuss what these results imply for evidence synthesis in sedimentology.",
    "published": "2026-12-10T05:26:11Z",
    "updated": "2026-12-10T05:26:11Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.16149"
  },
  {
    "id": "2612.16148",
    "title": "Adaptive Memory-Augmented Large Multimodal Model for Unified Video Segmentation and Understanding",
    "authors": [
      "Jingfeng Gou",
      "Zhengyuan Cao",
      "Chengrui Lu",
      "Jisheng Dang",
      "Bimei Wang",
      "Hong Peng",
      "Jingwen Zhao",
      "Bin Hu",
      "Qi Tian",
      "Tat-Seng Chua"
    ],
    "abstract": "Multimodal large language models exhibit powerful open-ended reasoning for images and short videos. Yet for video segmentation and understanding, existing approaches mostly depend on instant observations or implicit temporal propagation within the backbone, failing to explicitly and efficiently leverage task-related historical visual cues. The limitation is aggravated under difficult conditions such as appearance shifts, occlusion, rapid motion and distracting objects. To mitigate this issue, we present an adaptive memory-augmented multimodal large model for video segmentation and understanding. We store previous observations in an object-centric memory bank and adopt a task-conditioned sparse retrieval scheme, which selectively fetches the most pertinent object-level historical features guided by current instructions and segmentation goals, eliminating costly dense attention over full history. Further, an adaptive gated fusion module dynamically adjusts the weight of retrieved historical information to filter out irrelevant content and prevent noise buildup. For better performance without hurting base-model robustness, we generalize query-driven temporal evidence usage for diverse tasks: object-centric memory retrieval for segmentation and adaptive visual resource allocation for video understanding. This plug-and-play memory component can be seamlessly embedded into general multimodal video systems. Comprehensive evaluations yield steady improvements over competitive baselines on various video segmentation and understanding benchmarks, with prominent boosts for hard cases suffering from occlusion, appearance variation and severe distractors. Our code is available at https://github.com/18180000/AMaSa2VA.",
    "published": "2026-12-10T05:25:51Z",
    "updated": "2026-12-10T05:25:51Z",
    "categories": [
      "cs.CV",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.16148"
  },
  {
    "id": "2612.16144",
    "title": "Film2World: Reconstructing Worlds from Edited Films through Semantic and Geometric Reasoning",
    "authors": [
      "Yijiang Liu",
      "Jie Fan",
      "Takehiko Nagakura"
    ],
    "abstract": "Film editing breaks continuous camera motion, visual overlap, and complete scene coverage, making conventional 3D reconstruction difficult. However, films do not skip information at random. Through shot selection, editing, and narrative, they deliberately organize limited observations, allowing viewers to understand space and events even without the full image. Reconstructing this space requires semantic interpretation alongside geometric inference. We present Film2World, a framework in which semantic world modeling and geometric reconstruction guide each other to build a shared world of scene geometry, human motion, and cameras from films. A vision-language model (VLM) builds an initial programmable world through rendering and comparison, using per-shot camera trajectories and intrinsics from geometric reconstruction. Two complementary paths connect this world with image evidence. The object-based path uses shared object identities to select shots for incremental joint reconstruction and verify their alignment. The setting-based path binds structural directions in the images to the shared world, providing constraints on camera orientation. These geometric measurements restrict subsequent VLM refinement to unconstrained camera degrees of freedom, preserving measured intra-group camera relationships by construction. Aligned point clouds provide observed detail, while incremental video inpainting fills gaps and integrates the 3D points into the shared world. Evaluation against film observations and real filming locations demonstrates coherent recovery of geometry and spatial relationships.",
    "published": "2026-12-10T05:21:30Z",
    "updated": "2026-12-10T05:21:30Z",
    "categories": [
      "cs.CV",
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.16144"
  },
  {
    "id": "2612.16143",
    "title": "Visual State-Attention Stagnation for Detecting and Escaping VLA Failures",
    "authors": [
      "Hyeonbeom Choi",
      "Daechul Ahn",
      "Taewook Kang",
      "Jonghyun Choi"
    ],
    "abstract": "Vision-Language-Action (VLA) models may enable general-purpose robotic manipulation, yet current state of the arts are often trapped in loops of ineffective actions, repeating similar actions from nearly unchanged observations until the execution budget runs out, leading to task failure. Existing approaches to detect or recover from failures typically rely on auxiliary models, labeled failure data, or repeated policy forward passes, limiting their practicality at deployment. In such loops, we instead look inside the policy and observe that its visual state and action-related visual attention jointly change little across decisions, a phenomenon we coin Visual State-Attention Stagnation (VSAS). Building on this, we propose a training-free failure detector that accumulates a per-decision VSAS score over time and raises a failure alarm when VSAS persists. To break these loops, we further propose AVS (Amplified Visual State), a training-free method that amplifies the small differences in the visual state, gated by the stagnation score, aiming to make the outcome of the policy's attempts stand out and shift its attention and, with it, its action. Experiments with four VLA policies show that our detector outperforms existing failure detectors, including training-based ones, and that AVS improves task success in in-distribution and out-of-distribution settings and on a real robot, rivaling training-based mitigation methods, both with a single forward pass per decision.",
    "published": "2026-12-10T05:19:56Z",
    "updated": "2026-12-10T05:19:56Z",
    "categories": [
      "cs.RO",
      "cs.CV",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.16143"
  },
  {
    "id": "2612.16139",
    "title": "MirR3R: Enabling Mirror Reflection Understanding in Feed-Forward 3D Reconstruction",
    "authors": [
      "Sk. Sabit Bin Mosaddek",
      "Jai Nilesh Vasi",
      "Akshat Dave"
    ],
    "abstract": "A pixel on a mirror is not one 3D point but three: the mirror surface, the virtual object behind it, and the real object it reflects. Yet feed-forward 3D models output only one point per pixel, so they read the mirror as a portal or as a poster. We introduce MirR3R, a plug-and-play method that makes any feed-forward 3D model mirror-aware through fine-tuning with two-pass inference. The first pass reads the mirror as a portal and predicts the transmitted points behind it. With the mirror masked, the second pass reads it as a poster and predicts the mirror points. Reflecting the transmitted points across the mirror plane gives the reflected points. We build MirRooms-Syn, which procedurally places mirrors in indoor scenes for training, and MirRooms-Real, which scans each real room twice, with the mirror exposed and covered, for evaluation. Across single-view, pair-view, and multi-view models, MirR3R reduces the combined relative depth error by 60-92% on synthetic and real data, while mostly preserving performance on scenes without mirrors. Project page: https://sa011.github.io/MirR3R/",
    "published": "2026-12-10T05:16:59Z",
    "updated": "2026-12-10T05:16:59Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.16139"
  },
  {
    "id": "2612.14725",
    "title": "See Together, Understand Better, Drive Smarter: A Vision-Language Reasoning and Planning Benchmark for Cooperative Autonomous Driving",
    "authors": [
      "Ying Yuan",
      "Wenze Zhang",
      "Chunmian Lin",
      "Lei Yang",
      "Chuang Zhang",
      "Kan Guo",
      "Zhanwen Liu"
    ],
    "abstract": "Multimodal Large Language Models (MLLMs) have opened a new frontier for individual-vehicle intelligence, yet their potential in vehicle-infrastructure cooperation remains conspicuously untapped. At the core of this gap lies the absence of a rigorous benchmark tailored for the coupled demand of cross-view understanding and trajectory generation. To this end, we introduce CoVL-Bench, the first vision-language reasoning and planning benchmark for cooperative driving. Specifically, a human-in-the-loop pipeline is developed for heterogeneous-view alignment, enrichment, annotation and verification, resulting in CoVL-QA dataset with more than 10K viewpoint-specific scene description and 164K Q&A pairs. On the top of it, we propose CoVL-Drive, an open-ended scene comprehension and end-to-end motion planning framework that incorporates cross-view grounding (CVG) for spatially-valid correspondence with adaptive interaction modeling (AIM) for jointly spatial-temporal association across multimodal tokens. Empirical studies demonstrate that CoVL-Drive achieves the state-of-the-art reasoning and planning performance against all counterparts, with particularly substantial relative reductions in average L2 error and collision rate by 35.8% and 95.0%, respectively.",
    "published": "2026-12-09T10:19:49Z",
    "updated": "2026-12-09T10:19:49Z",
    "categories": [
      "cs.AI",
      "cs.RO"
    ],
    "url": "https://arxiv.org/abs/2612.14725"
  },
  {
    "id": "2612.14714",
    "title": "Visitor Acceptance of a Hybrid Human-AI Walking Tour",
    "authors": [
      "Mark Bugeja",
      "Matthew Kenely",
      "Matthew Mangion",
      "Dylan Seychell"
    ],
    "abstract": "Conversational technologies are reshaping heritage interpretation, yet field evidence from live guided tours remains scarce. This paper presents an exploratory pilot study of a hybrid human-AI walking tour in Valletta, Malta, in which visitors conversed with large language model (LLM) personas of historical figures alongside a licensed human guide. Post-tour questionnaires (n = 34) measured omnichannel seamlessness, parasocial interaction, narrative transportation, and perceived informational value, all showing strong internal consistency (alpha = .85-.88). Results reveal a satisfaction-preference paradox. Nearly all visitors (97%) rated the experience positively, yet a majority (53%) still preferred purely human-guided tours and only 18% preferred the hybrid format. Parasocial interaction with the historical persona, not technical seamlessness, was associated with both satisfaction and format preference. The setting constitutes a most likely case. Respondents were predominantly frequent AI users drawn from one of the EU's most AI-adopting populations, suggesting the relational barrier identified here generalises a fortiori to less AI-primed markets. Implications for persona-centred design and for the guiding profession are discussed.",
    "published": "2026-12-09T10:14:30Z",
    "updated": "2026-12-09T10:14:30Z",
    "categories": [
      "cs.AI",
      "cs.CY",
      "cs.HC"
    ],
    "url": "https://arxiv.org/abs/2612.14714"
  },
  {
    "id": "2612.14713",
    "title": "Unleashing SNNs for Object Detection with Time-Modulated Neuron and Dual-Stream Spiking Attention",
    "authors": [
      "Jianshu Zhang",
      "Yuji Ren",
      "Wei Huang",
      "Xinzhe Yuan",
      "Zhuo Chen",
      "Nanyang Ye",
      "Qinying Gu"
    ],
    "abstract": "Brain-inspired Spiking Neural Networks (SNNs) offer remarkable energy efficiency but still lag behind Artificial Neural Networks (ANNs) in fundamental tasks like object detection, primarily due to the precision bottleneck and limited spatial modeling. To narrow this gap, we propose SpikeDet, a fully spiking object detector that redefines both the microscopic neuron model and macroscopic attention mechanism. At its core, the bio-inspired TM-LIF neuron, with time-modulated membrane dynamics, enhances representational precision and achieves finer input pattern recognition, while maintaining computational efficiency. Building upon this, the proposed Dual-Stream Spiking Attention employs a QV-only design that integrates GlobalMixer and LocalAmplifier modules, facilitating effective spatial semantic modeling with linear complexity. Together, these innovations empower SpikeDet to achieve the state-of-the-art performance across multiple object detection benchmarks with minimal energy consumption. On the widely used COCO dataset, SpikeDet achieves 68.3% mAP@50 and 51.9% mAP@50:95, setting a new milestone in SNN-based detection and even surpassing several popular ANN models. Extensive ablation studies and evaluations across additional vision tasks further validate the effectiveness and generality of our approach.",
    "published": "2026-12-09T10:14:10Z",
    "updated": "2026-12-09T10:14:10Z",
    "categories": [
      "cs.CV",
      "cs.AI",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.14713"
  },
  {
    "id": "2612.14707",
    "title": "Rethinking Mapping Conflicts in Joint Low-Light Image Enhancement and Deblurring",
    "authors": [
      "Ruxue Li",
      "Hansen Feng",
      "Lizhi Wang"
    ],
    "abstract": "Joint low-light image enhancement and deblurring remains challenging in dynamic scenes due to an inherent exposure trade-off: longer exposures improve the signal-to-noise ratio but introduce motion blur, whereas shorter exposures reduce blur but leave significant noise. These degradations place competing demands on joint restoration. Yet existing methods rarely consider potential conflicts in their learned restoration mappings. We rethink this task from the perspective of mapping conflicts: inter-task conflicts between noise suppression and structural reconstruction, and intra-task conflicts arising from multiple plausible luminance targets without explicit conditioning. To alleviate these conflicts, we propose the Dual-Prior Guided Network (DPG-Net), which incorporates structural and illumination priors. Specifically, the Structure Guidance Module (SGM) extracts and refines illumination-robust multi-scale structural priors to guide structural reconstruction via cross-attention, thereby alleviating inter-task conflicts. The Illumination Guidance Module (IGM) constructs a spatially varying illumination prior from the target luminance and input luminance map, explicitly conditioning restoration to enable controllable brightness adjustment while alleviating intra-task conflicts. Experiments on synthetic benchmarks and real-world low-light scenes demonstrate competitive quantitative and perceptual performance.",
    "published": "2026-12-09T10:07:32Z",
    "updated": "2026-12-09T10:07:32Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.14707"
  },
  {
    "id": "2612.14702",
    "title": "Constrained Integration of LLMs into Interactive Decision-Support Systems: A Case Study on African Sleeping Sickness",
    "authors": [
      "Kevin Allain",
      "Chansy Dieudonné Shampa",
      "Erick Mwamba Miaka",
      "Kat S. Rock",
      "Cagatay Turkay"
    ],
    "abstract": "Integrating large language models (LLMs) into visual analytics (VA) for high-stakes decision support raises a question of how much freedom to grant, and where. Our framework places each functionality of an LLM-aided VA system on two axes, the impact of a mistake and the epistemic novelty it can add, characterises candidate implementations on a four-level scale from deterministic response to free generation, and distinguishes functionalities that drive interaction from those that produce knowledge. Designers can evaluate candidate implementations for each part of their system, weighing the benefit of granting the LLM more freedom against the negative impact of the errors that freedom permits. We apply the framework to a VA prototype for African sleeping sickness elimination in the DRC, developed through participatory workshops with programme staff. In this public health context, the LLM must be held at the constrained end of the scale, and we demonstrate how certain LLM generation can be appropriate for certain tasks.",
    "published": "2026-12-09T10:05:02Z",
    "updated": "2026-12-09T10:05:02Z",
    "categories": [
      "cs.HC"
    ],
    "url": "https://arxiv.org/abs/2612.14702"
  },
  {
    "id": "2612.14701",
    "title": "From AI-ready to Agent-ready: Towards New Paradigm of Scientific Data Sharing in Agentic AI Era",
    "authors": [
      "Yuanchun Zhou",
      "Hengshu Zhu",
      "Hao Wang",
      "Qingqing Long"
    ],
    "abstract": "Next-generation artificial intelligence (AI) is evolving from LLM-based applications toward agentic AI systems with autonomous perception, planning, decision-making, and execution capabilities. Meanwhile, the service of scientific data sharing is shifting from \"whether scientists can find and access data\" to \"whether they can use those data effectively to make new scientific discoveries\". Based on this background, the concept of AI-ready scientific data has emerged, aiming to address the key question of how AI models can use scientific data. In the agentic AI era, AI for Science (AI4S) applications further require scientific data to be autonomously discovered, understood, evaluated and traced by AI agents. This paper proposes the new concept of agent-ready scientific data and develops the PACT principles as its basic requirements. It further puts forward a new agent-ready scientific data sharing service design based on scientific data skills. Finally, this paper suggests that China should promote the formulation of standards for scientific data skills and the development of a corresponding global sharing platform, so as to build the scientific data infrastructure and governance system for open science in the agentic AI era.",
    "published": "2026-12-09T10:04:47Z",
    "updated": "2026-12-09T10:04:47Z",
    "categories": [
      "cs.AI"
    ],
    "url": "https://arxiv.org/abs/2612.14701"
  },
  {
    "id": "2612.14699",
    "title": "FARRMAC: Fast Approximate Runtime Robustness Metric with Adversarial Calibration",
    "authors": [
      "Moritz Zink",
      "Daniel Autenrieth",
      "Martin Schön",
      "Eric Sax"
    ],
    "abstract": "Runtime monitors for deep perception classifiers, like in autonomous vehicles, typically read the output distribution and report a confidence, energy, or out-of-distribution score. These scores are functions of the logits at the current frame. Two frames can therefore carry similar logits, and so similar scores, while one of them sits far closer to a class change than the other, and neither score names a unit in which that distance could be stated. Degradation moves the input, so the distance of interest lives in the input space. We introduce FARRMAC, a runtime monitor that measures it there. For every frame it divides the logit margin by the local margin-gradient norm, at the cost of one additional backward pass, and obtains a first-order estimate of the $L_2$ distance from the current input to the nearest decision boundary. Split conformal prediction calibrates this estimate against an offline nearest-$L_2$ attack on held-out clean data and yields a distribution-free finite-sample guarantee: with probability at least $1-α$, $t^{*}(x)/s$ does not exceed the radius that the reference attack measures on a fresh input. Because the attack-measured radius upper-bounds the true boundary distance, the guarantee is relative to the reference rather than to the exact radius, and we quantify how far the reference lies from a minimum-norm attack. Across nine synthetic corruptions and five classifiers on GTSRB and CIFAR-100, the metric predicts from the clean frame alone which inputs fail first, leading all six label-free baselines on every CIFAR-100 corruption type by $0.17$ to $0.29$ Spearman, and tracks correctness under structured and weather corruptions within a 30 FPS (33 ms) budget. The calibrated factor is narrow and architecture-stable on GTSRB, between $1.52$ and $1.65$, but reaches $24$ on CIFAR-100 and varies with architecture, so it must be re-established per deployment setting.",
    "published": "2026-12-09T10:03:40Z",
    "updated": "2026-12-09T10:03:40Z",
    "categories": [
      "cs.LG",
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.14699"
  },
  {
    "id": "2612.14697",
    "title": "Performance Analysis and Optimization for a Multi-tasking Federated Learning Framework",
    "authors": [
      "Xuan-Phuc Phan-Nguyen",
      "Phu-QuocPham",
      "Thao Nguyen-Thi-Thanh",
      "Nga Ly-Tu"
    ],
    "abstract": "Federated learning (FL) has been growing rapidly in recent years, thanks to its advantages in enhancing privacy and security while maintaining high accuracy. However, challenges such as overfitting, adaptive optimization, client heterogeneity, and communication efficiency impact real-world performance. Hence, optimizations for both the server and its clients play an important role in federated learning. This paper suggests FedSAP, a federated learning framework for training multiple models at once. To improve generalization and model convergence, we leverage enhancements such as warm-up rounds, pseudo-gradient, class weighting, and adaptive learning rates with dual cosine decay. Specifically, we conducted one simulated and two distributed experiments covering 7 optimizers, namely FedAvg, FedProx, SCAFFOLD, FedAvgM, FedOpt, FedAdam, and FjORD over 3 different datasets, including our RSSITag, VGG-Face2, and FERPlus, on various edge devices, from highcomputing-power devices like RTX 3090 Ti, 4060 and 4070 to resourceconstrained devices such as Jetson Orin Nano and Jetson Nano. Then, we present general criteria for non-IID data partitioning. Finally, our simulated results on the CIFAR-10 dataset achieve a 1.55% to 7.54%improvement in accuracy compared to the traditional FL framework.",
    "published": "2026-12-09T10:01:21Z",
    "updated": "2026-12-09T10:01:21Z",
    "categories": [
      "cs.LG",
      "cs.CV",
      "cs.DC"
    ],
    "url": "https://arxiv.org/abs/2612.14697"
  },
  {
    "id": "2612.14695",
    "title": "Measuring Visitor Attention through Kiosk Interaction Logs",
    "authors": [
      "Mark Bugeja",
      "Matthew Kenely",
      "Matthew Mangion",
      "Dylan Seychell"
    ],
    "abstract": "Measuring where visitors direct their attention on a work of art usually means eye-tracking or camera-based analytics, approaches that are costly, require recruited participants or biometric capture, and sit uneasily with data-protection expectations in cultural spaces. We ask how much of that insight can instead be recovered from anonymous touch-interaction logs, with no cameras, gaze hardware, or personal data. We deployed an instrumented touch kiosk devoted to a single canvas, Caravaggio's Saint Jerome Writing (1607) at St John's Co-Cathedral, Valletta, across two displays over two days (approximately 67000 visitor interactions across 1139 sessions). Every zoom and pan records the point of the canvas a visitor chose to enlarge. We aggregate these into an elected-attention map and compare it against curator-selected highlight regions and against computational references of where a viewer would look. Elected attention concentrates on the chiaroscuro-lit torso and the writing hand, largely outside the curated highlights. It tracks a simple bottom-up luminance-contrast reference moderately (CC = 0.46, NSS = 1.09, AUC = 0.81) but a learned gaze model, DeepGaze, only weakly (CC = 0.18, NSS = 0.44, AUC = 0.82). Visitors elect to enlarge the dramatic illuminated body rather than the face the gaze model predicts. A crime-narrative panel drawn from the painting's real 1984 theft is the strongest elective attractor, opened by 60% of sessions and prompting 54% to browse the original press clippings, yet that content is sampled rather than read. We frame anonymous interaction logging as a low-cost, non-biometric method for studying elected attention and content engagement in single-object interpretation and its fit with a tightening European regulatory context.",
    "published": "2026-12-09T10:00:11Z",
    "updated": "2026-12-09T10:00:11Z",
    "categories": [
      "cs.AI",
      "cs.CV",
      "cs.HC"
    ],
    "url": "https://arxiv.org/abs/2612.14695"
  },
  {
    "id": "2612.14691",
    "title": "PROVE: Parsing Cross-View Steps, Relating Correspondence and Correctness, and Order-Aware Verification for Ego-to-Exo Imitation Error Detection",
    "authors": [
      "Xiang Li",
      "Heqian Qiu",
      "Zhaofeng Shi",
      "Lanxiao Wang",
      "Linfeng Xu",
      "Hongliang Li"
    ],
    "abstract": "Imitation error detection asks whether an egocentric execution correctly reproduces a standard exocentric demonstration. Existing fusion-based methods directly classify ego steps from aligned cross-view features, leaving the supporting reference relation implicit, while a single similarity score cannot distinguish step correspondence from execution correctness. We introduce PROVE, a structured Parse--Relate--Verify framework. Parse produces localized ego and exo step queries using view-specific encoders, progressive exo-to-ego reference injection, and a shared decoder. Relate separately predicts correspondence and correctness for every retained ego--exo pair, allowing an incorrectly executed step to remain associated with its intended reference. Verify performs order-aware soft reference assignment with a learnable null option and aggregates pairwise correctness into query-level predictions. This factorization exposes localized steps, reference assignments, pairwise execution quality, and null uncertainty, making the decision process inspectable and modular. On EgoMe under the SAVA-X protocol, PROVE achieves a new state of the art with 21.01 test mean error AUPRC and 58.34 tIoU, outperforming SAVA-X by 2.51 AUPRC points (13.6% relative) while preserving temporal localization. Results against a controlled cosine baseline further show that reference-conditioned assessment requires structured correspondence and verification rather than semantic similarity alone.",
    "published": "2026-12-09T09:57:56Z",
    "updated": "2026-12-09T09:57:56Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.14691"
  },
  {
    "id": "2612.14688",
    "title": "Multi-Aspect Affective Representation Enhancement for Low-Shot Single-Source Domain Generalization in Visual Emotion Recognition",
    "authors": [
      "Tingxun Liu",
      "Wei Song",
      "Yanling Du"
    ],
    "abstract": "Cross-Domain Visual Emotion Recognition (CDVER) is a critical yet challenging task. Existing CDVER methods typically rely on abundant labeled source-domain data or access to target-domain data for model training, limiting their applicability in new real-world scenarios. To address this limitation, we introduce Low-Shot Single-Source Domain Generalization for Visual Emotion Recognition (LSSDG-VER) task, where only a few labeled samples per class from a single source domain are available, and the model is required to generalize to multiple stylistically heterogeneous target domains without access to target-domain data. To improve the generalization performance under this setting, we propose MAARE, a Multi-Aspect Affective Representation Enhancement method for LSSDG-VER.The proposed method consists of an Affective Multi-Aspect Discriminative Representation Encoder (AMDRE) and an Emotion Semantic Synthesizer (ESS). AMDRE first initializes semantic queries using fixed semantic anchors derived from CLIP, and uses them to guide the extraction of emotion-related visual cues from six predefined aspects: human actions, objects, scenes, facial expressions, brightness, and color. This design alleviates the excessive compression of certain local affective cues in global visual representations. ESS employs a mixture-of-experts (MoE) mechanism to adaptively weight all aspect experts according to the input image and models dependencies between global visual semantics and aspect-specific affective semantics to enhance emotion-discriminative representations. Experiments across multiple target domains demonstrate that the proposed method effectively improves overall generalization under the low-shot single-source setting and achieves state-of-the-art results on SER30K and Abstract, two target domains exhibiting substantial style gaps relative to the source domain.",
    "published": "2026-12-09T09:56:21Z",
    "updated": "2026-12-09T09:56:21Z",
    "categories": [
      "cs.CV"
    ],
    "url": "https://arxiv.org/abs/2612.14688"
  },
  {
    "id": "2612.14672",
    "title": "Replacing QKV with a Comparison Operator",
    "authors": [
      "Lei Zhang",
      "Zhaoen Qu"
    ],
    "abstract": "Query-key-value (QKV) attention is the default primitive for modeling interacting entities. We replace the entire QKV machinery with a single antisymmetric comparison operator, evaluated by one shared network on both orderings of each pair. Antisymmetric interactions, relative geometric features, and bias-free aggregation provide exact discrete conservation, translation invariance, and layer-wise momentum conservation in the interaction channel, independent of training. The operator unifies antisymmetric attention scores, Bradley-Terry comparison, Plackett-Luce ranking, and Saaty's reciprocal AHP judgments. An odd-even decomposition separates pairwise interactions from shared environmental information while preserving the conservation guarantees. Experiments on N-body dynamics, QM9, and MD17 ethanol demonstrate translation invariance to floating-point precision and a conservation residual 5 million times smaller than attention baselines. The rotation-invariant variant achieves zero rotation gap at initialization for a 180-degree rotation and an MAE of 2.11 on QM9, compared with 15.62 for an identically configured Transformer. On MD17, gradient balancing reduces the energy MAE to 2.30 versus 2.45 for the Transformer in a single-seed experiment, while force prediction still favors the baseline. Symmetric padding masks preserve structural guarantees across variable-size systems. The resulting Comparison Machine establishes a QKV-free interaction architecture for physically grounded neural world models.",
    "published": "2026-12-09T09:52:13Z",
    "updated": "2026-12-09T09:52:13Z",
    "categories": [
      "cs.AI",
      "cs.LG"
    ],
    "url": "https://arxiv.org/abs/2612.14672"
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
  }
];
