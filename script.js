const tissues = [
  ["What is a tissue?", "A group of cells with a common structure and function", ["A collection of organ systems", "A single specialized cell", "A fluid that carries nutrients"], "Cells in a tissue share a common structure and work together."],
  ["Which tissue gives rise to carcinomas?", "Epithelial tissue", ["Muscle tissue", "Nervous tissue", "Connective tissue"], "Carcinomas develop from epithelial cells."],
  ["What surrounds the living cells in connective tissue?", "An extracellular matrix", ["A layer of skeletal muscle", "A sheet of neurons", "A collection of glands"], "Connective tissue cells are separated by a noncellular matrix."],
  ["Which are the three main groups of connective tissue in these notes?", "Fibrous, supportive, and fluid", ["Simple, stratified, and pseudostratified", "Skeletal, smooth, and cardiac", "Squamous, cuboidal, and columnar"], "The groups differ in the makeup and consistency of their matrix."],
  ["Which fiber lets connective tissue stretch and recoil?", "Elastic fiber", ["Collagen fiber", "Reticular fiber", "Skeletal muscle fiber"], "Elastic fibers contain elastin, which allows stretch and recoil."],
  ["Which cells produce fibers in connective tissue?", "Fibroblasts", ["Erythrocytes", "Neurons", "Platelets"], "Fibroblasts produce components of the extracellular matrix, including collagen fibers."],
  ["What does adipose tissue store?", "Fat", ["Calcium salts", "Mucus", "Plasma"], "Adipose tissue stores fat and is a form of loose connective tissue."],
  ["What does a tendon connect?", "Muscle to bone", ["Bone to bone", "Nerve to nerve", "Skin to skin"], "A tendon transmits the pull of a muscle to a bone."],
  ["What does a ligament typically connect?", "Bone to bone", ["Muscle to bone", "Muscle to skin", "Nerve to muscle"], "Ligaments connect bones and help stabilize joints."],
  ["What are the small spaces that house cartilage cells called?", "Lacunae", ["Dendrites", "Microvilli", "Intercalated disks"], "Cartilage cells sit in lacunae within the firm, flexible matrix."],
  ["Which cartilage is found in the nose and at the ends of long bones?", "Hyaline cartilage", ["Elastic cartilage", "Fibrocartilage", "Compact bone"], "Hyaline cartilage provides smooth support in the nose and at many joints."],
  ["Which type of cartilage is found in the outer ear?", "Elastic cartilage", ["Hyaline cartilage", "Fibrocartilage", "Spongy bone"], "Elastic cartilage helps the outer ear flex and return to shape."],
  ["Which cartilage cushions bones in the backbone and knee?", "Fibrocartilage", ["Elastic cartilage", "Hyaline cartilage", "Compact bone"], "Fibrocartilage resists compression in structures such as spinal discs and knee menisci."],
  ["What helps make the bone matrix hard?", "Inorganic mineral salts", ["Elastin alone", "Blood plasma", "Stored fat"], "Mineral salts give bone its rigidity."],
  ["What is the liquid matrix of blood called?", "Plasma", ["Elastin", "Marrow", "Myelin"], "Plasma is the fluid that carries blood cells and platelets."],
  ["Which blood components are fragments of larger cells?", "Platelets", ["Red blood cells", "White blood cells", "Fibroblasts"], "Platelets are cell fragments that help blood clot."],
  ["Which muscle has long, cylindrical, striated cells with multiple nuclei?", "Skeletal muscle", ["Smooth muscle", "Cardiac muscle", "Elastic cartilage"], "Skeletal muscle fibers are long, striated, and multinucleated."],
  ["Which muscle has spindle-shaped cells without striations?", "Smooth muscle", ["Skeletal muscle", "Cardiac muscle", "Dense connective tissue"], "Smooth muscle cells are spindle-shaped and typically have one nucleus."],
  ["Which muscle has branched, striated cells connected by intercalated disks?", "Cardiac muscle", ["Skeletal muscle", "Smooth muscle", "Fibrous connective tissue"], "Intercalated disks connect cardiac muscle cells and help them contract in coordination."],
  ["Which part of a neuron generally receives input?", "Dendrites", ["Axon", "Myelin sheath", "Basement membrane"], "Dendrites generally receive signals, and the axon carries output away from the cell body."],
  ["Which glial cells make myelin in the central nervous system?", "Oligodendrocytes", ["Astrocytes", "Microglia", "Fibroblasts"], "Oligodendrocytes form myelin sheaths that help signals travel along axons."],
  ["Which glial cells help nourish and support neurons?", "Astrocytes", ["Oligodendrocytes", "Erythrocytes", "Platelets"], "Astrocytes help maintain the environment neurons need to function."],
  ["What do epithelial microvilli help with?", "Absorption", ["Muscle contraction", "Myelin production", "Fat storage"], "Microvilli increase surface area for absorption."],
  ["Which structures move material across an epithelial surface?", "Cilia", ["Microvilli", "Lacunae", "Dendrites"], "Motile cilia sweep material such as mucus across the surface."],
  ["What shape are squamous epithelial cells?", "Flat and thin", ["Cube-shaped", "Tall and column-shaped", "Spindle-shaped"], "Squamous cells are flat, cuboidal cells resemble cubes, and columnar cells are tall."],
  ["What does stratified epithelium have?", "Multiple layers of cells", ["A single layer of cells", "A liquid matrix", "Intercalated disks"], "Stratified epithelium has multiple layers. Simple epithelium has one layer."],
  ["What thin layer supports and anchors epithelium?", "Basement membrane", ["Myelin sheath", "Elastic cartilage", "Blood plasma"], "The basement membrane lies beneath the epithelium and helps anchor it."],
  ["Which junction seals the space between neighboring epithelial cells?", "Tight junction", ["Gap junction", "Desmosome", "Intercalated disk"], "Tight junctions limit leakage between adjacent cells."],
  ["Which junction lets small molecules and ions pass directly between cells?", "Gap junction", ["Tight junction", "Desmosome", "Basement membrane"], "Gap junctions form channels between neighboring cells."],
  ["Which junction helps hold neighboring cells together under stress?", "Desmosome", ["Gap junction", "Tight junction", "Lacuna"], "A desmosome is an adhesion junction that helps resist pulling forces."],
  ["Is the elbow proximal or distal to the wrist?", "Proximal", ["Distal", "Dorsal", "Cranial"], "Proximal means closer to the limb's point of attachment."],
  ["Which plane divides the body into left and right portions?", "Sagittal", ["Frontal", "Transverse", "Oblique"], "Sagittal divides left and right, frontal divides front and back, and transverse divides upper and lower."],
  ["Which organ system includes the skin?", "Integumentary system", ["Lymphatic system", "Endocrine system", "Urinary system"], "The integumentary system includes skin and associated structures such as hair and nails."],
];

const nervous = [
  ["What makes up the central nervous system?", "Brain and spinal cord", ["Cranial and spinal nerves", "Brain and cranial nerves", "Spinal cord and spinal nerves"], "The brain and spinal cord form the CNS. The PNS connects the CNS to the rest of the body."],
  ["What do neuroglia mainly do?", "Support and protect neurons", ["Carry motor commands to muscles", "Contract to move bones", "Detect light in the eye"], "Neuroglia support neurons in several ways, including maintaining their surroundings and making myelin."],
  ["Which part of a neuron contains its nucleus?", "Cell body", ["Axon terminal", "Dendrite", "Myelin sheath"], "The cell body contains the nucleus. Dendrites typically receive signals, and the axon carries signals away."],
  ["Which neurons carry information from receptors toward the CNS?", "Sensory neurons", ["Motor neurons", "Interneurons", "Schwann cells"], "Sensory neurons carry input from receptors to the brain or spinal cord."],
  ["Which neurons connect and process signals within the CNS?", "Interneurons", ["Sensory neurons", "Motor neurons", "Oligodendrocytes"], "Interneurons relay and integrate signals within the brain and spinal cord."],
  ["Which cells carry commands to effectors such as muscles?", "Motor neurons", ["Sensory neurons", "Interneurons", "Astrocytes"], "Motor neurons carry output to effectors. Effectors are structures such as muscles or glands that produce a response."],
  ["Which cells make myelin in the peripheral nervous system?", "Schwann cells", ["Oligodendrocytes", "Astrocytes", "Interneurons"], "Schwann cells make PNS myelin. Oligodendrocytes make CNS myelin."],
  ["What happens at nodes of Ranvier during saltatory conduction?", "The action potential is regenerated at each node", ["The axon releases neurotransmitters at every node", "Myelin thickens at every node", "The signal ends at the first node"], "Nodes are gaps in myelin. Regenerating the signal at successive nodes speeds conduction."],
  ["At resting potential, how does the inside of a neuron compare with the outside?", "It is more negative", ["It is more positive", "It has the same voltage", "Its voltage switches continuously"], "The inside is negative relative to the outside. Ion gradients and selective membrane permeability, especially potassium leak, help establish this voltage."],
  ["What does the sodium-potassium pump move each cycle?", "Three sodium ions out and two potassium ions in", ["Two sodium ions out and three potassium ions in", "Three sodium ions in and two potassium ions out", "Equal amounts of sodium and potassium out"], "The pump uses ATP to maintain the sodium and potassium gradients."],
  ["What happens when a neuron reaches threshold?", "Voltage-gated sodium channels open rapidly", ["Myelin is released", "The sodium-potassium pump reverses", "Sodium immediately rushes out"], "Threshold triggers an action potential. Sodium enters through voltage-gated channels and depolarizes the membrane."],
  ["What helps repolarize the neuron after depolarization?", "Potassium flowing out", ["Potassium flowing in", "Sodium flowing in", "Neurotransmitters entering"], "Voltage-gated potassium channels open, and potassium leaves the cell as sodium channels inactivate."],
  ["What does the refractory period help prevent?", "Immediate refiring of the same part of the axon", ["Neurotransmitter binding", "Myelin formation", "Sensory receptor activation"], "Sodium channels need time to recover after an action potential. This helps the signal propagate forward along the axon."],
  ["What crosses the synaptic cleft at a chemical synapse?", "Neurotransmitters", ["The axon terminal", "The dendrite", "Myelin"], "The axon terminal releases neurotransmitters, which cross the cleft and bind to receptors on the receiving cell."],
  ["What is synaptic integration?", "Combining excitatory and inhibitory inputs", ["Making myelin around an axon", "Pumping sodium out of the cell", "Moving cerebrospinal fluid"], "A neuron combines incoming signals. Their net effect helps determine whether the neuron reaches threshold."],
  ["Which neurotransmitter helps motor neurons activate skeletal muscle?", "Acetylcholine", ["Norepinephrine", "Dopamine", "Serotonin"], "Motor neurons release acetylcholine at the neuromuscular junction."],
  ["Which neurotransmitter do most sympathetic neurons release onto their target organs?", "Norepinephrine", ["Dopamine", "GABA", "Serotonin"], "Most sympathetic neurons that connect directly to target organs release norepinephrine."],
  ["What are the meninges?", "Protective membranes around the brain and spinal cord", ["Fluid-filled chambers inside the brain", "Bundles of spinal nerves", "Layers of myelin around a neuron"], "The meninges are the dura mater, arachnoid mater, and pia mater."],
  ["What fills the brain's ventricles and helps cushion the CNS?", "Cerebrospinal fluid", ["Blood plasma", "Myelin", "Synovial fluid"], "Cerebrospinal fluid circulates through the ventricles and around the brain and spinal cord."],
  ["What are white matter tracts made mostly of?", "Bundles of myelinated axons", ["Clusters of neuron cell bodies", "Layers of protective membranes", "Bundles of skeletal muscle fibers"], "White matter contains many myelinated axons. Gray matter contains many cell bodies, dendrites, and synapses."],
  ["Where is gray matter in a cross section of the spinal cord?", "In the central butterfly-shaped region", ["Only in the outer rim", "Only in the spinal nerves", "Only in the meninges"], "Spinal gray matter lies inside surrounding white matter. In the cerebrum, gray matter also forms an outer cortex."],
  ["What is the cerebral cortex?", "The outer gray matter layer of the cerebrum", ["The lower part of the brain stem", "A chamber that contains cerebrospinal fluid", "The white matter surrounding the spinal cord"], "The cerebral cortex supports functions such as perception, thinking, and voluntary movement."],
  ["Which major brain structure helps coordinate balance and movement?", "Cerebellum", ["Cerebrum", "Thalamus", "Pineal gland"], "The cerebellum helps fine-tune movement and maintain balance."],
  ["Which lobe helps with planning and voluntary movement?", "Frontal lobe", ["Temporal lobe", "Parietal lobe", "Occipital lobe"], "The frontal lobe includes regions involved in decision-making and voluntary motor control."],
  ["Which lobe is strongly associated with hearing?", "Temporal lobe", ["Frontal lobe", "Parietal lobe", "Occipital lobe"], "The temporal lobe contains the primary auditory cortex."],
  ["Which lobe processes touch and body position?", "Parietal lobe", ["Temporal lobe", "Frontal lobe", "Occipital lobe"], "The parietal lobe receives and integrates information about touch and body position."],
  ["Which lobe is most directly associated with vision?", "Occipital lobe", ["Frontal lobe", "Parietal lobe", "Temporal lobe"], "The occipital lobe contains the primary visual cortex."],
  ["Which part of the diencephalon relays most sensory signals to the cortex?", "Thalamus", ["Pons", "Medulla oblongata", "Cerebellum"], "The thalamus routes most sensory information to the appropriate areas of the cerebral cortex."],
  ["What hormone does the pineal gland release to help regulate sleep timing?", "Melatonin", ["Insulin", "Cortisol", "Adrenaline"], "The pineal gland is part of the diencephalon. Its melatonin output helps regulate the sleep-wake cycle."],
  ["What do the basal nuclei help regulate?", "Selection and control of movement", ["Production of cerebrospinal fluid", "The passage of sound through the ear", "The exchange of oxygen in the lungs"], "The basal nuclei are groups of gray matter deep in the cerebrum that help regulate movement."],
  ["Which three structures make up the brain stem?", "Midbrain, pons, and medulla oblongata", ["Thalamus, pineal gland, and cerebellum", "Frontal, parietal, and temporal lobes", "Cerebrum, cerebellum, and spinal cord"], "The brain stem connects the upper brain with the spinal cord. Its medulla helps regulate breathing and heart rate."],
  ["What is a major role of the reticular formation?", "Maintaining alertness", ["Making peripheral myelin", "Storing fat", "Producing melatonin"], "The reticular formation is a network in the brain stem that helps regulate arousal and alertness."],
  ["What is the limbic system strongly associated with?", "Emotion and memory", ["Bone growth and repair", "Blood filtration", "Skeletal muscle fiber structure"], "Limbic structures help process emotions and form memories."],
  ["Which type of memory briefly holds a number you just heard?", "Short-term memory", ["Semantic memory", "Skill memory", "Episodic memory"], "Short-term memory holds information briefly. Long-term memory can retain learned information for much longer."],
  ["Remembering a fact you learned in class is an example of what?", "Semantic memory", ["Episodic memory", "Skill memory", "A reflex"], "Semantic memory stores facts and concepts."],
  ["Remembering what happened on your last birthday is an example of what?", "Episodic memory", ["Semantic memory", "Skill memory", "A reflex"], "Episodic memory stores personal experiences and events."],
  ["Remembering how to ride a bicycle is an example of what?", "Skill memory", ["Semantic memory", "Episodic memory", "A spinal reflex"], "Skill memory is a type of long-term memory for learned actions."],
  ["Where do spinal nerves connect to the central nervous system?", "The spinal cord", ["The cerebral cortex", "The cerebellum", "The thalamus"], "Spinal nerves connect to the spinal cord. Cranial nerves connect to the brain, usually at the brain stem."],
  ["Which is an example of a somatic reflex?", "Your lower leg kicks after a tap below the kneecap", ["Your heart speeds up when you feel startled", "Your intestines move food after a meal", "Your pupils narrow in bright light"], "A knee-jerk reflex is a rapid, involuntary response that activates skeletal muscle."],
  ["Which division of the autonomic nervous system supports fight or flight?", "Sympathetic division", ["Parasympathetic division", "Somatic division", "Sensory division"], "The sympathetic division prepares the body for action. The parasympathetic division supports rest and digestion."],
  ["Which division of the autonomic nervous system promotes digestion after a meal?", "Parasympathetic division", ["Sympathetic division", "Somatic division", "Sensory division"], "The parasympathetic division helps stimulate digestive activity during rest."],
  ["Which disease commonly causes progressive memory and thinking problems?", "Alzheimer disease", ["Parkinson disease", "A spinal reflex", "An alertness response"], "Alzheimer disease progressively affects memory and other thinking abilities."],
  ["Which disease is associated with dopamine-producing neuron loss and slowed movement?", "Parkinson disease", ["Alzheimer disease", "A spinal reflex", "An alertness response"], "Parkinson disease affects movement and commonly involves slowness, stiffness, or tremor."],
  ["Which substance is a central nervous system depressant?", "Alcohol", ["Nicotine", "Cocaine", "Methamphetamine"], "Alcohol slows CNS activity and can impair coordination, judgment, and reaction time."],
  ["Which receptors does nicotine activate?", "Nicotinic acetylcholine receptors", ["Opioid receptors", "Cannabinoid receptors", "Potassium leak channels"], "Nicotine activates a type of acetylcholine receptor and can increase activity in reward pathways."],
  ["How does cocaine increase dopamine signaling?", "It blocks dopamine reuptake", ["It activates opioid receptors", "It activates cannabinoid receptors", "It blocks all dopamine receptors"], "Blocking reuptake leaves more dopamine available to signal between neurons."],
  ["Which substance acts at opioid receptors and can slow breathing?", "Heroin", ["Nicotine", "Cocaine", "Methamphetamine"], "Heroin acts through opioid receptors and can suppress the brain stem's control of breathing."],
  ["Which receptors does THC in marijuana primarily act on in the brain?", "Cannabinoid receptors", ["Opioid receptors", "Nicotinic acetylcholine receptors", "Voltage-gated sodium channels"], "THC acts mainly at CB1 cannabinoid receptors in the brain and can affect memory and coordination."],
  ["Which stimulant strongly increases the release of dopamine?", "Methamphetamine", ["Alcohol", "Heroin", "THC"], "Methamphetamine increases dopamine signaling in part by promoting dopamine release."],
];

const endocrine = [
  ["How do endocrine glands deliver hormones to distant target cells?", "Through the bloodstream", ["Through ducts", "Through motor neurons", "Through the digestive tract"], "Endocrine glands are ductless and release hormones into the bloodstream."],
  ["Which is an example of an exocrine gland?", "Salivary gland", ["Pituitary gland", "Thyroid gland", "Pineal gland"], "Salivary glands release saliva through ducts."],
  ["What lets a target cell respond to a specific hormone?", "A receptor for the hormone", ["A duct", "A myelin sheath", "A cilium"], "A cell can respond to a hormone when it has the appropriate receptor."],
  ["How do most peptide hormones signal to target cells?", "They bind to receptors on the cell surface", ["They bind directly to DNA", "They pass through the membrane and bind to nuclear receptors", "They enter the cell through sodium channels"], "Most peptide hormones bind surface receptors and trigger signaling inside the cell."],
  ["Where are receptors for most steroid hormones located?", "Inside the target cell", ["In a gland duct", "In the bloodstream", "On neighboring nerve cells"], "Steroid hormones can cross the cell membrane and bind to receptors inside the cell."],
  ["Which molecule can act as a second messenger inside a cell?", "Cyclic AMP (cAMP)", ["Insulin", "Oxytocin", "Thyroxine"], "A second messenger relays a signal inside the cell. Cyclic AMP and calcium are common examples."],
  ["Which pair of hormones has opposite effects on blood glucose?", "Insulin and glucagon", ["TSH and ACTH", "Oxytocin and prolactin", "FSH and LH"], "Insulin lowers blood glucose, and glucagon raises it."],
  ["Which part of the brain controls the pituitary gland?", "Hypothalamus", ["Cerebellum", "Occipital lobe", "Medulla oblongata"], "The hypothalamus regulates pituitary hormone release and helps control functions such as temperature and water balance."],
  ["Where are ADH and oxytocin made?", "Hypothalamus", ["Posterior pituitary", "Anterior pituitary", "Thyroid gland"], "The hypothalamus makes ADH and oxytocin. The posterior pituitary stores and releases them."],
  ["What does antidiuretic hormone (ADH) help the kidneys do?", "Conserve water", ["Release more glucose", "Make insulin", "Release more calcium into urine"], "ADH increases water reabsorption so less water leaves the body in urine."],
  ["Which hormone triggers milk ejection during nursing?", "Oxytocin", ["Prolactin", "Growth hormone", "Glucagon"], "Oxytocin causes milk ejection. Prolactin stimulates milk production."],
  ["Which event is an example of positive feedback?", "Oxytocin strengthens contractions during childbirth", ["Insulin lowers high blood glucose", "Glucagon raises low blood glucose", "Calcitonin lowers high blood calcium"], "Contractions promote more oxytocin release, which strengthens contractions until delivery."],
  ["Which gland does thyroid-stimulating hormone (TSH) target?", "Thyroid gland", ["Adrenal gland", "Pancreas", "Thymus"], "The anterior pituitary releases TSH, which stimulates the thyroid to produce and release thyroid hormones."],
  ["Which part of the adrenal gland does ACTH mainly stimulate?", "Adrenal cortex", ["Adrenal medulla", "Renal cortex", "Posterior pituitary"], "ACTH from the anterior pituitary stimulates the adrenal cortex to release cortisol."],
  ["What do FSH and LH act on?", "Ovaries and testes", ["Thyroid and parathyroids", "Pancreas and liver", "Thymus and pineal gland"], "FSH and LH are anterior pituitary hormones that act on the gonads."],
  ["Which condition can result from excess growth hormone in adulthood?", "Acromegaly", ["Gigantism", "Hypothyroidism", "Addison disease"], "Excess growth hormone after growth plates close can cause acromegaly. Excess during childhood can cause gigantism."],
  ["How many iodine atoms are in thyroxine (T4)?", "Four", ["One", "Two", "Three"], "T4 contains four iodine atoms. T3 contains three."],
  ["What is a major effect of thyroid hormones T3 and T4?", "They increase metabolic rate", ["They lower blood calcium", "They stimulate milk ejection", "They lower water reabsorption"], "Thyroid hormones help regulate how quickly the body uses energy."],
  ["Which condition involves producing too little thyroid hormone?", "Hypothyroidism", ["Hyperthyroidism", "Acromegaly", "Cushing syndrome"], "Hypothyroidism means thyroid hormone levels are too low. Hyperthyroidism means they are too high."],
  ["Which nutrient deficiency can cause a goiter?", "Iodine", ["Calcium", "Iron", "Potassium"], "The thyroid needs iodine to make T3 and T4. Iodine deficiency can lead to an enlarged thyroid."],
  ["What does parathyroid hormone (PTH) do to blood calcium?", "Raises it", ["Lowers it", "Keeps it from entering the bloodstream", "Has no effect on it"], "PTH raises blood calcium. Calcitonin can help lower it."],
  ["Where are the adrenal glands located?", "On top of the kidneys", ["Behind the thyroid", "In the pancreas", "Under the sternum"], "An adrenal gland sits above each kidney."],
  ["Which part of the adrenal gland releases epinephrine during a short-term stress response?", "Adrenal medulla", ["Adrenal cortex", "Anterior pituitary", "Parathyroid gland"], "The adrenal medulla releases epinephrine and norepinephrine in response to sympathetic nerve signals."],
  ["What does aldosterone make the kidneys do?", "Retain more sodium and excrete more potassium", ["Excrete more sodium and retain more potassium", "Retain more sodium and more potassium", "Excrete more sodium and more potassium"], "Aldosterone increases sodium reabsorption and potassium excretion. Retaining sodium can also help retain water."],
  ["Which organ releases renin to help regulate blood pressure?", "Kidneys", ["Pancreas", "Thymus", "Thyroid"], "Renin starts a pathway that produces angiotensin II, which helps stimulate aldosterone release."],
  ["Which hormone from the heart helps reduce blood volume when it is high?", "Atrial natriuretic peptide (ANP)", ["Aldosterone", "ADH", "Cortisol"], "ANP, also called ANH in the notes, promotes sodium and water loss and suppresses aldosterone."],
  ["Which hormone from the adrenal cortex can raise blood glucose and reduce inflammation?", "Cortisol", ["Calcitonin", "Melatonin", "Prolactin"], "Cortisol is a glucocorticoid involved in the stress response and regulation of inflammation."],
  ["What hormone imbalance defines Cushing syndrome?", "Too much cortisol over time", ["Too little cortisol", "Too much insulin", "Too little thyroid hormone"], "Cushing syndrome results from prolonged exposure to excess cortisol. In Addison disease, the adrenal cortex produces too little cortisol and often too little aldosterone."],
  ["Where in the pancreas are insulin and glucagon made?", "Pancreatic islets", ["Pancreatic ducts", "Gallbladder", "Adrenal cortex"], "The pancreatic islets, also called islets of Langerhans, contain cells that make insulin and glucagon."],
  ["Which hormone rises after a meal and helps lower blood glucose?", "Insulin", ["Glucagon", "Melatonin", "Aldosterone"], "Insulin helps cells take up glucose and promotes its storage as glycogen."],
  ["Which hormone tells the liver to release glucose between meals?", "Glucagon", ["Insulin", "Calcitonin", "Prolactin"], "Glucagon raises blood glucose in part by stimulating the liver to break down glycogen."],
  ["What is a major feature of type 1 diabetes?", "The body makes little or no insulin", ["The thyroid makes too much T4", "The kidneys make too much renin", "The body makes too much insulin after meals"], "In type 1 diabetes, the immune system destroys pancreatic cells that make insulin."],
  ["What does insulin resistance in type 2 diabetes mean?", "Cells respond less effectively to insulin", ["Cells take up glucose too quickly", "Cells no longer respond to glucagon", "Cells produce extra calcium"], "When cells respond less effectively to insulin, blood glucose can stay elevated."],
  ["Which hormone is an androgen produced mainly by the testes?", "Testosterone", ["Progesterone", "Prolactin", "Melatonin"], "Testosterone helps regulate male reproductive development and secondary sex characteristics."],
  ["Which hormones from the ovaries help regulate the menstrual cycle?", "Estrogens and progesterone", ["Insulin and glucagon", "Cortisol and aldosterone", "Melatonin and ADH"], "Estrogens and progesterone help regulate the menstrual cycle and support pregnancy."],
  ["Where do T lymphocytes mature?", "Thymus", ["Pineal gland", "Pancreas", "Adrenal medulla"], "The thymus supports T-cell maturation and produces signaling molecules called thymosins."],
  ["Which gland releases melatonin mainly at night?", "Pineal gland", ["Parathyroid gland", "Adrenal cortex", "Anterior pituitary"], "Melatonin helps signal nighttime and regulate circadian timing."],
  ["Which hormone from the kidneys stimulates red blood cell production?", "Erythropoietin", ["Renin", "Leptin", "Glucagon"], "Erythropoietin stimulates the bone marrow to make more red blood cells."],
  ["Which hormone from adipose tissue helps signal satiety?", "Leptin", ["Aldosterone", "Oxytocin", "Calcitonin"], "Fat cells release leptin, which helps the brain regulate appetite and energy balance."],
];

const skin = [
  ["Which organ system includes the skin, hair, and nails?", "Integumentary system", ["Nervous system", "Endocrine system", "Skeletal system"], "The integumentary system includes the skin and accessory structures such as hair, nails, and skin glands."],
  ["What is the largest organ of the human body?", "Skin", ["Liver", "Brain", "Heart"], "Skin covers the body's external surface and is its largest organ."],
  ["Which is a protective function of the skin?", "Providing a barrier against pathogens", ["Filtering waste from the blood", "Producing red blood cells", "Digesting proteins"], "The skin forms a physical barrier that helps keep pathogens out."],
  ["How does intact skin help maintain the body's water balance?", "It limits water loss to the environment", ["It absorbs most of the water you drink", "It stores water in hair follicles", "It draws water into the blood from the air"], "The outer epidermal barrier helps keep body water from escaping."],
  ["Which vitamin can the skin start making when exposed to UVB light?", "Vitamin D", ["Vitamin C", "Vitamin B12", "Vitamin K"], "UVB light starts vitamin D production in the skin."],
  ["How does vitamin D made with the help of skin support bones?", "It helps the intestines absorb calcium", ["It replaces calcium in bone", "It breaks down keratin", "It stops the body from using calcium"], "Vitamin D supports calcium absorption, which supplies a mineral needed for bone health."],
  ["What is the outermost layer of the skin?", "Epidermis", ["Dermis", "Subcutaneous layer", "Nail bed"], "The epidermis is the layer that faces the external environment."],
  ["What type of tissue makes up the epidermis?", "Keratinized stratified squamous epithelium", ["Loose connective tissue", "Simple cuboidal epithelium", "Smooth muscle"], "The epidermis has layers of epithelial cells and a tough, keratin-rich surface."],
  ["Which protein helps toughen the outer layer of skin?", "Keratin", ["Insulin", "Elastin", "Hemoglobin"], "Keratin strengthens the outer layer and is also a main component of hair and nails."],
  ["Which epidermal cells make melanin?", "Melanocytes", ["Fibroblasts", "Adipocytes", "Red blood cells"], "Melanocytes produce melanin and transfer it to nearby epidermal cells."],
  ["What is one function of melanin in the skin?", "It helps protect cells from UV damage", ["It makes sweat evaporate", "It lubricates hair", "It stores calcium"], "Melanin helps absorb ultraviolet radiation and contributes to skin color."],
  ["Which layer is directly below the epidermis?", "Dermis", ["Subcutaneous layer", "Nail bed", "Nail root"], "The dermis lies below the epidermis and above the subcutaneous layer."],
  ["What structures in the dermis help you feel touch and pressure?", "Sensory receptors", ["Melanocytes", "Sebaceous glands", "Nail roots"], "Sensory receptors in the skin detect stimuli such as touch and pressure."],
  ["Which layer lies beneath the dermis?", "Subcutaneous layer", ["Epidermis", "Outer keratinized layer", "Nail plate"], "The subcutaneous layer, or hypodermis, sits below the skin proper and helps anchor it to underlying tissues."],
  ["Which tissue commonly found in the subcutaneous layer helps insulate the body?", "Adipose tissue", ["Cardiac muscle", "Compact bone", "Hyaline cartilage"], "Subcutaneous fat slows heat loss and cushions underlying structures."],
  ["What do macrophages in skin and nearby tissues do?", "Engulf microbes and debris", ["Make melanin", "Release sweat", "Grow the nail plate"], "Macrophages help defend tissues by engulfing microbes and clearing debris."],
  ["What is a main role of dendritic cells in the skin?", "Help alert the immune system to foreign material", ["Make sebum", "Store fat for insulation", "Produce the hair shaft"], "Skin dendritic cells capture material and can present it to immune cells, helping start an immune response."],
  ["Which structure produces a hair?", "Hair follicle", ["Nail bed", "Sebaceous gland", "Sweat gland"], "Hair grows from cells at the base of a hair follicle."],
  ["Which glands release sebum?", "Sebaceous glands", ["Sweat glands", "Salivary glands", "Thyroid glands"], "Sebaceous glands release sebum, an oily secretion that lubricates skin and hair."],
  ["Where do many sebaceous glands release their oil?", "Into hair follicles", ["Into nail roots", "Directly into the bloodstream", "Into sensory receptors"], "Many sebaceous glands empty into nearby hair follicles."],
  ["How does sweat help cool the body?", "It absorbs heat as it evaporates", ["It hardens the outer epidermis", "It thickens subcutaneous fat", "It slows heat loss at the surface"], "Evaporating sweat removes heat from the skin."],
  ["What usually happens to blood vessels near the skin when you get too hot?", "They widen to help release heat", ["They narrow to help conserve heat", "They close completely", "They begin producing sweat"], "Wider vessels bring more warm blood near the skin surface, increasing heat loss."],
  ["What usually happens to blood vessels near the skin when you get cold?", "They narrow to reduce heat loss", ["They widen to increase heat loss", "They begin producing melanin", "They draw more blood toward the surface"], "Narrowing surface vessels reduces heat loss and helps preserve core temperature."],
  ["What is the nail bed?", "The tissue beneath the nail plate", ["The visible hard part of the nail", "The gland that oils the nail", "The skin ridge beside a hair follicle"], "The nail plate rests on the nail bed."],
  ["Where does most new nail growth occur?", "In the nail matrix near the root", ["At the free edge of the nail", "In the nearby sweat glands", "Evenly across the exposed nail plate"], "Cells in the nail matrix form the nail plate and push it toward the fingertip."],
  ["How does sweating when you overheat illustrate homeostasis?", "It helps bring body temperature back toward normal", ["It raises body temperature further", "It stops blood from reaching the skin", "It permanently changes the body's temperature set point"], "Homeostasis keeps internal conditions within a workable range. Sweating helps counter a rise in body temperature."],
];

const musculoskeletal = [
  ["How does the skeleton help the body move?", "Bones act as levers that muscles pull on", ["Bones contract on their own", "Cartilage sends signals to muscles", "Yellow marrow pulls on tendons"], "Muscles pull on bones across joints to produce movement."],
  ["Which part of a bone produces blood cells?", "Red bone marrow", ["Yellow bone marrow", "Articular cartilage", "Periosteum"], "Red marrow produces red blood cells, white blood cells, and platelets."],
  ["Which mineral is stored in large amounts in bones?", "Calcium", ["Iodine", "Sodium", "Iron"], "Bone matrix stores calcium and phosphate."],
  ["What is the basic structural unit of compact bone called?", "Osteon", ["Trabecula", "Meniscus", "Epiphysis"], "An osteon has layers of bone matrix arranged around a central canal."],
  ["What are the small spaces that hold osteocytes called?", "Lacunae", ["Fontanels", "Bursae", "Sinuses"], "Osteocytes sit in lacunae. In compact bone, these are arranged around central canals."],
  ["What are the thin struts in spongy bone called?", "Trabeculae", ["Sutures", "Tendons", "Costal cartilages"], "Trabeculae form a supportive framework with spaces that can contain marrow."],
  ["Which cells live in cartilage?", "Chondrocytes", ["Osteocytes", "Osteoclasts", "Erythrocytes"], "Chondrocytes sit in lacunae and receive nutrients by diffusion because cartilage lacks blood vessels."],
  ["What type of cartilage covers the ends of long bones at most synovial joints?", "Hyaline cartilage", ["Elastic cartilage", "Fibrocartilage", "Dense fibrous tissue"], "The smooth hyaline cartilage at a joint is called articular cartilage."],
  ["What type of cartilage cushions the spine in the intervertebral discs?", "Fibrocartilage", ["Hyaline cartilage", "Elastic cartilage", "Compact bone"], "Fibrocartilage resists compression and is also found in the knee menisci."],
  ["Which type of cartilage gives the outer ear its flexibility?", "Elastic cartilage", ["Hyaline cartilage", "Fibrocartilage", "Articular cartilage"], "Elastic fibers let the outer ear bend and return to shape."],
  ["What structure attaches muscle to bone?", "Tendon", ["Ligament", "Bursa", "Meniscus"], "Tendons transmit muscle force to bones. Ligaments connect bones to other bones."],
  ["What is the shaft of a long bone called?", "Diaphysis", ["Epiphysis", "Periosteum", "Osteon"], "The diaphysis is the shaft. The epiphyses are the ends."],
  ["Where is yellow marrow typically found in an adult long bone?", "In the medullary cavity of the shaft", ["In the articular cartilage", "Inside ligaments", "On the surface of the periosteum"], "The medullary cavity of the adult shaft typically contains fat-rich yellow marrow."],
  ["What is the fibrous covering around most of the outside of a bone called?", "Periosteum", ["Articular cartilage", "Synovial membrane", "Epiphyseal plate"], "The periosteum covers the outer surface of bone except where articular cartilage covers it."],
  ["Which cells build new bone matrix?", "Osteoblasts", ["Osteoclasts", "Chondrocytes", "Erythrocytes"], "Osteoblasts secrete new bone matrix. Those trapped within it can mature into osteocytes."],
  ["Which cells break down and resorb bone during remodeling?", "Osteoclasts", ["Osteoblasts", "Chondrocytes", "Fibroblasts"], "Osteoclasts remove existing bone, and osteoblasts build new matrix."],
  ["Which process forms many flat bones of the skull directly from connective tissue?", "Intramembranous ossification", ["Endochondral ossification", "Bone resorption", "Callus formation"], "Intramembranous ossification forms bone directly within embryonic connective tissue."],
  ["Which process replaces a cartilage model with bone?", "Endochondral ossification", ["Intramembranous ossification", "Adduction", "Bone resorption"], "Long bones mainly develop through endochondral ossification."],
  ["Where does a growing long bone increase in length?", "At the epiphyseal plate", ["In the medullary cavity", "Inside the central canal", "Under the middle of the periosteum"], "Growth hormone helps stimulate growth at the epiphyseal plates near the ends of long bones."],
  ["What does calcitriol help the intestines absorb?", "Calcium", ["Keratin", "Hemoglobin", "Collagen"], "Calcitriol is the active form of vitamin D and helps the body absorb calcium for bone mineralization."],
  ["Which hormone helps raise blood calcium when it gets too low?", "Parathyroid hormone", ["Calcitonin", "Insulin", "Melatonin"], "Parathyroid hormone helps raise blood calcium through effects on bone, kidneys, and vitamin D activation."],
  ["What happens to bones in osteoporosis?", "They lose strength and fracture more easily", ["They gain mass and become harder to fracture", "Their growth plates reopen", "They turn into cartilage"], "Osteoporosis weakens bones by reducing bone mass and disrupting bone structure."],
  ["What forms first at the site of a bone fracture?", "Hematoma", ["Bony callus", "Fibrocartilaginous callus", "Remodeled compact bone"], "Bleeding from damaged vessels forms a hematoma at the fracture site."],
  ["What replaces the soft fibrocartilaginous callus during bone repair?", "A bony callus", ["A new hematoma", "Hyaline articular cartilage", "A ligament"], "A bony callus bridges the fracture with new bone, which is reshaped during remodeling."],
  ["Which structures belong to the axial skeleton?", "Skull, vertebral column, and rib cage", ["Shoulder girdle, arms, and hands", "Pelvic girdle, legs, and feet", "Clavicles, scapulae, and humeri"], "The axial skeleton forms the central framework and protects organs such as the brain and spinal cord."],
  ["What passes through the foramen magnum at the base of the skull?", "The connection between the brain stem and spinal cord", ["The lower jaw", "The hyoid bone", "The collarbone"], "The foramen magnum is the large opening in the occipital bone where the brain stem continues into the spinal cord."],
  ["What are the soft spots between skull bones in a newborn called?", "Fontanels", ["Osteons", "Bursae", "Menisci"], "Fontanels are flexible gaps that allow the skull to change shape during birth and expand as the brain grows."],
  ["What is the name of the first cervical vertebra that supports the head?", "Atlas", ["Axis", "Sacrum", "Coccyx"], "The atlas is C1. The axis is C2 and helps the head rotate."],
  ["How many pairs of true ribs attach directly to the sternum through their own costal cartilage?", "Seven", ["Two", "Five", "Twelve"], "The first seven pairs are true ribs. Floating ribs have no attachment to the sternum."],
  ["Which two bones make up each side of the pectoral girdle?", "Clavicle and scapula", ["Radius and ulna", "Tibia and fibula", "Femur and patella"], "The clavicle and scapula connect the upper limb to the axial skeleton."],
  ["Which two bones are in the forearm?", "Radius and ulna", ["Tibia and fibula", "Humerus and scapula", "Femur and patella"], "The radius is on the thumb side in anatomical position, and the ulna is on the little-finger side."],
  ["What is the socket in the pelvis that receives the head of the femur?", "Acetabulum", ["Glenoid cavity", "Foramen magnum", "Medullary cavity"], "The acetabulum forms the socket of the hip joint. The glenoid cavity is the socket of the shoulder."],
  ["What is the anatomical name for the kneecap?", "Patella", ["Tibia", "Fibula", "Talus"], "The patella sits at the front of the knee."],
  ["What type of joint are the sutures between skull bones?", "Fibrous joints", ["Cartilaginous joints", "Synovial joints", "Ball-and-socket joints"], "Skull sutures are fibrous joints and allow very little movement."],
  ["What type of joint has a fluid-filled cavity and typically moves freely?", "Synovial joint", ["Fibrous joint", "Cartilaginous joint", "Skull suture"], "The synovial membrane lines the joint cavity and produces lubricating synovial fluid."],
  ["What is the job of a bursa near a joint?", "Reduce friction between moving tissues", ["Produce red blood cells", "Attach muscle to bone", "Make a bone grow longer"], "A bursa is a small fluid-filled sac that cushions tissues as they slide past one another."],
  ["What type of joint mainly lets the elbow bend and straighten?", "Hinge joint", ["Pivot joint", "Ball-and-socket joint", "Fibrous joint"], "A hinge joint mainly allows flexion and extension."],
  ["Which type of joint allows rotation between the radius and ulna?", "Pivot joint", ["Hinge joint", "Ball-and-socket joint", "Fibrous joint"], "The radioulnar pivot joints let the forearm turn the palm up or down."],
  ["What type of joint is the hip?", "Ball-and-socket joint", ["Hinge joint", "Pivot joint", "Fibrous joint"], "At the hip, the rounded head of the femur fits into a socket and can move in several planes."],
  ["What movement decreases the angle at a joint, as when you bend your elbow?", "Flexion", ["Extension", "Abduction", "Eversion"], "Flexion decreases a joint angle. Extension increases it."],
  ["What movement brings your arm back toward the midline after raising it sideways?", "Adduction", ["Abduction", "Inversion", "Flexion"], "Adduction moves a limb toward the midline. Abduction moves it away."],
  ["What movement turns the sole of the foot inward?", "Inversion", ["Eversion", "Extension", "Abduction"], "Inversion turns the sole inward. Eversion turns it outward."],
  ["Which muscle type is involuntary and made of spindle-shaped cells?", "Smooth muscle", ["Cardiac muscle", "Skeletal muscle", "Dense connective tissue"], "Smooth muscle helps move substances through organs such as the intestines."],
  ["Which muscle type has intercalated disks?", "Cardiac muscle", ["Smooth muscle", "Skeletal muscle", "All three muscle types"], "Intercalated disks connect the striated, involuntary cells of heart muscle."],
  ["Which muscle type is usually voluntary and has many nuclei per fiber?", "Skeletal muscle", ["Cardiac muscle", "Smooth muscle", "All three muscle types"], "Skeletal muscle fibers are long, striated cells with multiple nuclei."],
  ["How does shivering help maintain body temperature?", "Rapid skeletal muscle contractions generate heat", ["Tendons produce heat as they tighten", "Smooth muscle cools the skin", "Cardiac muscle stops heat from leaving"], "Shivering generates heat through repeated skeletal muscle contractions."],
  ["How do contracting leg muscles help venous and lymphatic circulation?", "They squeeze nearby vessels and help move fluid", ["They pump blood directly into arteries", "They produce fluid inside tendons", "They stop fluid from returning toward the heart"], "Muscle contractions squeeze nearby veins and lymph vessels, and valves help keep fluid moving in one direction."],
  ["What is the origin of a skeletal muscle?", "Its attachment to the more stationary bone", ["Its attachment to the more movable bone", "The center of its tendon", "The joint cavity closest to the muscle"], "The origin is usually the more fixed attachment. The insertion is on the bone that usually moves more."],
  ["Why are the biceps and triceps called antagonistic at the elbow?", "They produce opposite movements", ["They both extend the elbow", "They both flex the elbow", "They both attach to the same moving bone"], "The biceps helps bend the elbow, and the triceps straightens it."],
  ["What are muscles called when they work together to produce the same movement?", "Synergists", ["Antagonists", "Effectors of a reflex only", "Motor units"], "Synergists assist each other during a movement."],
  ["What does the name biceps tell you about the muscle?", "It has two heads", ["It has two insertions", "It acts across exactly two joints", "It produces two opposite actions"], "Biceps refers to two heads, meaning two points of origin."],
  ["What feature gives the deltoid its name?", "Its triangular shape", ["The direction of its fibers", "Its number of heads", "Its action at the elbow"], "The deltoid is named for its roughly triangular shape and helps raise the arm to the side."],
  ["Which muscle helps close the jaw when you chew?", "Masseter", ["Deltoid", "Triceps brachii", "Gluteus maximus"], "The masseter lifts the lower jaw to close the mouth."],
  ["Which muscle helps extend the hip when you stand up from a chair?", "Gluteus maximus", ["Masseter", "Biceps brachii", "Rectus abdominis"], "The gluteus maximus pulls the thigh backward at the hip and helps you rise from a seated position."],
  ["Which muscle on the front of the upper arm helps flex the elbow?", "Biceps brachii", ["Triceps brachii", "External oblique", "Gluteus maximus"], "The biceps brachii helps bend the elbow and turn the palm up."],
  ["Which muscle on the back of the upper arm extends the elbow?", "Triceps brachii", ["Biceps brachii", "Deltoid", "Masseter"], "The triceps brachii straightens the elbow."],
  ["Which abdominal muscle flexes the trunk during a crunch?", "Rectus abdominis", ["Deltoid", "Gluteus maximus", "Triceps brachii"], "The rectus abdominis runs along the front of the abdomen. The name rectus refers to its straight fiber direction."],
  ["Which muscle on the side of the abdomen helps rotate the trunk?", "External oblique", ["Rectus abdominis", "Biceps brachii", "Masseter"], "The external oblique has diagonal fibers and helps twist the trunk."],
  ["What is the plasma membrane of a muscle fiber called?", "Sarcolemma", ["Sarcoplasm", "Sarcomere", "Sarcoplasmic reticulum"], "The sarcolemma is the cell membrane, and the sarcoplasm is the cytoplasm inside it."],
  ["Which structure stores calcium in a resting skeletal muscle fiber?", "Sarcoplasmic reticulum", ["Sarcolemma", "Myosin head", "Motor neuron axon"], "The sarcoplasmic reticulum releases calcium when the muscle fiber is stimulated."],
  ["What do T tubules do in a skeletal muscle fiber?", "Carry the electrical signal deep into the fiber", ["Store most of the fiber's calcium", "Attach the muscle to bone", "Release acetylcholine into the synapse"], "T tubules carry the signal inward and help trigger calcium release from the sarcoplasmic reticulum."],
  ["What are the repeating contractile units of a myofibril called?", "Sarcomeres", ["Motor units", "T tubules", "Neuromuscular junctions"], "Each myofibril is made of repeating sarcomeres that shorten during contraction."],
  ["Which proteins make up the thick and thin filaments, respectively?", "Myosin and actin", ["Actin and myosin", "Troponin and myosin", "Actin and tropomyosin"], "Thick filaments contain myosin. Thin filaments contain actin and regulatory proteins."],
  ["Which neurotransmitter carries the signal at the neuromuscular junction?", "Acetylcholine", ["Norepinephrine", "Dopamine", "Serotonin"], "A motor neuron releases acetylcholine, which binds receptors on the muscle fiber."],
  ["Which protein binds calcium to start skeletal muscle contraction?", "Troponin", ["Tropomyosin", "Myoglobin", "Collagen"], "Calcium binds troponin, causing tropomyosin to shift and expose myosin-binding sites on actin."],
  ["What happens to actin and myosin in the sliding filament model?", "The filaments slide past each other", ["Both filaments shrink in length", "Actin disappears between contractions", "Myosin leaves the muscle fiber"], "The filaments slide and overlap more, which shortens the sarcomere."],
  ["What causes a myosin head to detach from actin during contraction?", "A new ATP molecule binds to myosin", ["Calcium binds directly to myosin", "Acetylcholine binds directly to actin", "Tropomyosin uses up its stored ATP"], "ATP binding releases the myosin head. ATP breakdown helps reset the head for another cycle."],
  ["Why do muscles stiffen during rigor mortis?", "Without ATP, myosin heads cannot detach from actin", ["Without ATP, muscle cells keep making more myosin", "Actin slides out of the sarcomeres", "Myoglobin replaces calcium in the muscle"], "After death, ATP production stops. Actin and myosin remain attached until the proteins begin to break down."],
  ["What does a myogram record?", "Muscle tension over time", ["Blood pressure inside an artery", "Calcium concentration in bone", "The speed of a motor neuron's axon"], "A myogram shows changes in muscle tension, including the rise and fall of a twitch."],
  ["What is a muscle twitch?", "A brief contraction in response to a single effective stimulus", ["A sustained contraction from repeated stimulation", "The resting tension that supports posture", "A permanent shortening of a tendon"], "A twitch is the contraction and relaxation that follow one stimulus strong enough to trigger a response."],
  ["What is a motor unit?", "One motor neuron and all the muscle fibers it controls", ["One muscle fiber and all the neurons around it", "One sarcomere and its actin filaments", "One muscle and its two tendons"], "The muscle fibers of a motor unit respond together when their motor neuron fires."],
  ["How can a whole muscle produce more force if individual fibers respond all-or-none?", "It can recruit more motor units", ["It can make each fiber contract halfway", "It can stop the motor neurons from firing", "It can recruit more tendons"], "Recruitment activates more muscle fibers, increasing the force of the whole muscle."],
  ["What happens when a second stimulus arrives before a muscle fiber fully relaxes?", "The contractions can add together", ["The muscle always loses all tension", "The sarcomeres stop responding permanently", "The motor neuron changes into a sensory neuron"], "This increase in tension is called summation. Very rapid repeated stimulation can produce a sustained contraction called tetanus."],
  ["How does muscle tone help with posture?", "It maintains a low level of muscle tension at rest", ["It keeps every muscle maximally contracted", "It temporarily stops nerve signals", "It makes tendons contract like muscles"], "Low-level muscle activity helps stabilize joints and hold the body upright."],
  ["Which carbohydrate is stored in muscle fibers for later use?", "Glycogen", ["Starch", "Cellulose", "Lactose"], "Muscles store glycogen and can break it down to help supply fuel during activity."],
  ["Which molecule binds oxygen inside muscle cells?", "Myoglobin", ["Hemoglobin", "Troponin", "Creatinine"], "Myoglobin holds oxygen in muscle cells and contributes to the red color of many slow-twitch fibers."],
  ["How does creatine phosphate help during a short burst of exercise?", "It donates a phosphate to quickly regenerate ATP", ["It carries oxygen from the lungs", "It directly moves actin past myosin", "It pumps calcium into the blood"], "Creatine phosphate helps replenish ATP from ADP during short, intense activity."],
  ["Which process uses oxygen to supply ATP during sustained muscle activity?", "Aerobic cellular respiration", ["Lactic acid fermentation", "Creatine phosphate transfer", "Calcium release"], "Aerobic respiration uses oxygen and can sustain ATP production for prolonged activity."],
  ["Which pathway rapidly supplies some ATP by breaking down glucose without directly using oxygen?", "Anaerobic glycolysis", ["Aerobic cellular respiration", "Calcium pumping", "Creatine phosphate transfer"], "During intense exercise, glycolysis can rapidly supply ATP, and conversion of pyruvate to lactate helps keep glycolysis running."],
  ["Which fibers are better suited for endurance activities?", "Slow-twitch fibers", ["Fast-twitch fibers", "Smooth muscle fibers", "Cardiac muscle fibers"], "Slow-twitch skeletal fibers rely heavily on aerobic metabolism and resist fatigue."],
  ["Which skeletal muscle fibers are suited to quick, powerful movements like sprinting?", "Fast-twitch fibers", ["Slow-twitch fibers", "Smooth muscle fibers", "Cardiac muscle fibers"], "Fast-twitch fibers generate force quickly, and many fatigue faster than slow-twitch fibers."],
  ["What is an increase in muscle fiber size called?", "Hypertrophy", ["Atrophy", "Summation", "Tetanus"], "Hypertrophy is growth in muscle fiber size. Atrophy is a decrease in muscle size."],
  ["What is an injury caused by overstretching or tearing a muscle called?", "Strain", ["Sprain", "Bursitis", "Myalgia"], "A strain affects muscle or tendon. A sprain affects a ligament."],
  ["What is inflammation of a tendon called?", "Tendinitis", ["Bursitis", "Atrophy", "Fibromyalgia"], "Tendinitis affects a tendon. Bursitis affects a bursa, a small cushioning sac."],
  ["What does myalgia mean?", "Muscle pain", ["Muscle growth", "Tendon inflammation", "Loss of bone mass"], "Myalgia means muscle pain. Fibromyalgia can cause long-term widespread pain."],
  ["Which condition is a genetic disorder that causes progressive muscle weakness?", "Duchenne muscular dystrophy", ["Myasthenia gravis", "Bursitis", "A muscle strain"], "Duchenne muscular dystrophy results from changes in the gene for dystrophin, a protein that helps protect muscle fibers."],
  ["Which autoimmune condition can cause muscle weakness and drooping eyelids?", "Myasthenia gravis", ["Duchenne muscular dystrophy", "Tendinitis", "A ligament sprain"], "Myasthenia gravis interferes with signaling at the neuromuscular junction and often affects the muscles controlling the eyes."],
  ["What is a cancer that starts in skeletal muscle tissue classified as?", "A sarcoma", ["A carcinoma", "A leukemia", "A lymphoma"], "Sarcomas arise from tissues such as muscle, fat, or bone. Rhabdomyosarcoma is a type associated with skeletal muscle."],
];

const respiratory = [
  ["Which gases are exchanged during breathing?", "Oxygen and carbon dioxide", ["Oxygen and nitrogen", "Carbon dioxide and helium", "Nitrogen and hydrogen"], "The body takes up oxygen and releases carbon dioxide."],
  ["What happens to inhaled air in the nasal cavities?", "It is filtered, warmed, and humidified", ["It gives up most of its oxygen to the blood", "It cools and dries out", "It enters the alveoli directly"], "The nasal cavities condition air before it reaches the lower respiratory tract."],
  ["What is a main function of the tonsils?", "Help defend against pathogens", ["Produce sound", "Keep the trachea open", "Exchange gases with the blood"], "Tonsils are lymphatic tissue that helps monitor material entering through the mouth and nose."],
  ["Which passage connects the nasal and oral cavities to the larynx?", "Pharynx", ["Trachea", "Bronchiole", "Alveolus"], "The pharynx is the throat passage through which inhaled air travels toward the larynx."],
  ["Which structure contains the vocal folds?", "Larynx", ["Pharynx", "Trachea", "Epiglottis"], "Air moving past the vocal folds in the larynx can make them vibrate and produce sound."],
  ["What is the glottis?", "The opening between the vocal folds", ["The flap that covers the airway during swallowing", "The branch where the trachea divides", "The membrane surrounding the lungs"], "Air passes through the glottis as it moves through the larynx."],
  ["Which structure helps keep food out of the airway when you swallow?", "Epiglottis", ["Glottis", "Diaphragm", "Pleura"], "The epiglottis folds over the entrance to the larynx during swallowing."],
  ["What keeps the trachea from collapsing?", "C-shaped rings of cartilage", ["Layers of skeletal muscle", "Fluid in the alveoli", "The vocal folds"], "The cartilage rings support the trachea while allowing some flexibility."],
  ["How do goblet cells and cilia help protect the trachea?", "Mucus traps particles and cilia sweep it toward the throat", ["Cilia make surfactant and goblet cells move air", "Goblet cells exchange gases and cilia warm the blood", "Mucus pushes particles deeper into the lungs"], "Goblet cells secrete mucus, and cilia move the mucus and trapped particles toward the throat."],
  ["What lining is typical of the trachea?", "Pseudostratified ciliated columnar epithelium", ["Simple squamous epithelium", "Keratinized stratified squamous epithelium", "Simple cuboidal epithelium"], "The trachea has a ciliated lining with goblet cells that helps trap and clear inhaled particles."],
  ["Which sequence correctly follows air from the trachea to the gas exchange surface?", "Trachea, bronchi, bronchioles, alveoli", ["Trachea, bronchioles, alveoli, bronchi", "Trachea, alveoli, bronchi, bronchioles", "Trachea, bronchioles, bronchi, alveoli"], "The bronchi branch into smaller airways called bronchioles, which lead to alveoli."],
  ["Where does most gas exchange in the lungs occur?", "Alveoli", ["Bronchi", "Trachea", "Larynx"], "Alveoli are tiny air sacs surrounded by capillaries. Their thin, moist walls allow gases to diffuse."],
  ["Why are there so many alveoli in the lungs?", "They provide a large surface area for gas exchange", ["They make the airways more rigid", "They reduce contact between air and blood", "They store mucus from the trachea"], "Millions of small alveoli create a large combined surface area for diffusion."],
  ["How many lobes are in the right and left lungs?", "Three on the right and two on the left", ["Two on the right and three on the left", "Three on each side", "Two on each side"], "The left lung has two lobes and leaves room for the heart."],
  ["What are the membranes that surround the lungs called?", "Pleura", ["Meninges", "Periosteum", "Pericardium"], "One pleural layer covers the lung, and the other lines the chest wall. Fluid between them helps the layers slide."],
  ["What is the main job of surfactant in the alveoli?", "Reduce surface tension and help prevent collapse", ["Increase surface tension to shrink the lungs", "Carry oxygen through the bloodstream", "Trap particles in the trachea"], "Surfactant makes alveoli easier to inflate. Too little surfactant can contribute to respiratory distress in premature infants."],
  ["What does pulmonary ventilation mean?", "Moving air into and out of the lungs", ["Exchanging gases between blood and body tissues", "Making ATP inside cells", "Carrying oxygen on hemoglobin"], "Ventilation consists of inspiration and expiration."],
  ["Where does external respiration take place?", "Between alveolar air and pulmonary capillary blood", ["Between systemic capillaries and body cells", "Inside the mitochondria", "Between the nose and the throat"], "Oxygen enters pulmonary capillary blood, and carbon dioxide enters alveolar air."],
  ["Where does internal respiration take place?", "Between systemic capillary blood and body tissues", ["Between alveoli and pulmonary capillaries", "Inside the mitochondria only", "Between the nose and the outside air"], "At body tissues, oxygen leaves the blood and carbon dioxide enters it."],
  ["What is the main purpose of cellular respiration?", "Make ATP for the cell", ["Move air into the lungs", "Warm air in the nasal cavity", "Attach oxygen to hemoglobin"], "Cells use energy from fuel to make ATP. Aerobic cellular respiration uses oxygen."],
  ["What does the diaphragm do during quiet inspiration?", "It contracts and moves downward", ["It relaxes and moves upward", "It contracts and moves upward", "It stays still while lung volume decreases"], "Diaphragm contraction enlarges the chest cavity and helps air enter."],
  ["Why does air enter the lungs during inspiration?", "Pressure inside the alveoli falls below atmospheric pressure", ["Pressure inside the alveoli rises above atmospheric pressure", "The alveoli actively pump air inward", "Atmospheric pressure falls below the pressure in the lungs"], "As the chest expands, lung volume increases and alveolar pressure falls, so air flows in."],
  ["What normally drives quiet expiration?", "Muscle relaxation and elastic recoil of the lungs", ["Active downward contraction of the diaphragm", "Contraction of the vocal folds", "An increase in lung volume"], "During quiet expiration the diaphragm relaxes, the lungs recoil, and air flows out."],
  ["Which part of the brain contains centers that help set the breathing rhythm?", "Medulla oblongata", ["Occipital lobe", "Cerebellum", "Pineal gland"], "Respiratory centers in the brain stem, including the medulla, help control breathing."],
  ["Where are two groups of peripheral chemoreceptors that help regulate breathing?", "Carotid and aortic bodies", ["Alveoli and bronchioles", "Nasal cavities and tonsils", "Diaphragm and rib muscles"], "These chemoreceptors respond to changes in arterial oxygen, carbon dioxide, and pH."],
  ["What usually happens to ventilation when carbon dioxide in the blood rises?", "Ventilation increases", ["Ventilation always stops", "Ventilation slows sharply", "Ventilation stays fixed"], "Rising carbon dioxide lowers pH. Chemoreceptor signals help increase ventilation to remove more carbon dioxide."],
  ["Which protein carries most oxygen in the blood?", "Hemoglobin", ["Myoglobin", "Insulin", "Carbonic anhydrase"], "Hemoglobin in red blood cells binds oxygen. Hemoglobin with bound oxygen is called oxyhemoglobin."],
  ["In what form is most carbon dioxide transported in the blood?", "Bicarbonate ions", ["Oxyhemoglobin", "Carbon dioxide bound to hemoglobin", "Carbon dioxide dissolved as a gas"], "Most carbon dioxide is converted to bicarbonate, and much of that bicarbonate travels in the plasma."],
  ["What does carbonic anhydrase do in red blood cells?", "Speeds the reversible reaction between carbon dioxide and water", ["Binds oxygen for transport", "Pumps bicarbonate into the alveoli", "Uses oxygen to form ATP"], "This reaction helps convert carbon dioxide to bicarbonate in tissues and back to carbon dioxide in the lungs."],
  ["What happens to much of the bicarbonate carried to the lungs?", "It is converted back to carbon dioxide for exhalation", ["It diffuses into alveoli as bicarbonate", "It stays permanently in red blood cells", "It binds oxygen to make oxyhemoglobin"], "Bicarbonate reenters red blood cells and is converted back to carbon dioxide, which diffuses into the alveoli."],
  ["What is hemoglobin called when carbon dioxide is bound to it?", "Carbaminohemoglobin", ["Oxyhemoglobin", "Myoglobin", "Carbonic anhydrase"], "Some carbon dioxide binds to hemoglobin to form carbaminohemoglobin."],
  ["What does an increase in hydrogen ions do to blood pH?", "It lowers pH", ["It raises pH", "It keeps pH exactly the same", "It makes blood neutral every time"], "More hydrogen ions increase acidity and lower pH. Hemoglobin can bind some hydrogen ions and help buffer the change."],
  ["How do higher temperature and lower pH in active tissue affect hemoglobin?", "They encourage it to release oxygen", ["They make it hold oxygen more tightly", "They prevent carbon dioxide from entering the blood", "They turn it into myoglobin"], "Warm, more acidic active tissues promote oxygen unloading from hemoglobin."],
  ["What does sinusitis affect?", "The sinuses", ["The middle ear", "The larynx", "The alveoli"], "Sinusitis is inflammation of the sinuses, often associated with an infection."],
  ["What part of the ear is affected by otitis media?", "Middle ear", ["Outer ear", "Inner ear", "Ear canal"], "Otitis media affects the middle ear, which connects to the upper throat through the auditory tube."],
  ["What is the surgical removal of the tonsils called?", "Tonsillectomy", ["Tracheotomy", "Bronchoscopy", "Sinusitis"], "A tonsillectomy removes the tonsils. Tonsillitis means inflammation of the tonsils."],
  ["Which condition directly inflames the voice box and can cause hoarseness?", "Laryngitis", ["Sinusitis", "Pneumonia", "Otitis media"], "Laryngitis affects the larynx, where the vocal folds are located."],
  ["Which condition is a short-term inflammation of the bronchi?", "Acute bronchitis", ["Tonsillitis", "Otitis media", "Laryngitis"], "Acute bronchitis often follows a respiratory infection and commonly causes a cough."],
  ["Why can pneumonia impair gas exchange?", "Fluid and inflammatory material can fill alveoli", ["It keeps the nasal passages from warming air", "It makes the rib cage permanently expand", "It replaces the pleura with cartilage"], "When alveoli fill with fluid or inflammatory material, gases have more difficulty moving between air and blood."],
  ["What happens to the airways during an asthma flare?", "They narrow because of muscle tightening and inflammation", ["They widen because smooth muscle relaxes", "Their cartilage forms new rings", "They stop producing all mucus"], "Narrowing of the airways makes it harder for air to flow, especially during exhalation."],
  ["What is typical of chronic bronchitis?", "Long-term airway inflammation and excess mucus", ["Improved mucus clearance by cilia", "Swelling limited to the tonsils", "Too much surfactant in the alveoli"], "Chronic bronchitis can obstruct airflow, and damaged cilia make mucus harder to clear."],
  ["What is the main feature of chronic obstructive pulmonary disease (COPD)?", "Persistent limitation of airflow", ["Brief inflammation of the vocal folds", "An infection limited to the middle ear", "A temporary increase in lung capacity"], "COPD causes long-term airflow obstruction and commonly involves chronic bronchitis, emphysema, or features of both."],
];

const blood = [
  ["What is the fluid portion of blood called?", "Plasma", ["Serum", "Lymph", "Fibrin"], "Plasma is the liquid that carries blood cells, platelets, and dissolved substances."],
  ["Which components are called the formed elements?", "Red blood cells, white blood cells, and platelets", ["Water, salts, and glucose", "Albumin, globulins, and fibrinogen", "Oxygen, carbon dioxide, and bicarbonate"], "The formed elements are the cells and cell fragments suspended in plasma."],
  ["What makes up most of blood plasma?", "Water", ["Albumin", "Sodium", "Glucose"], "Water makes up about 92 percent of plasma."],
  ["Which plasma protein contributes most to the osmotic pull of blood?", "Albumin", ["Fibrin", "Hemoglobin", "Insulin"], "Albumin helps keep water in the bloodstream by contributing to plasma oncotic pressure."],
  ["Which plasma protein is converted into fibrin during clotting?", "Fibrinogen", ["Albumin", "Hemoglobin", "Erythropoietin"], "Thrombin converts soluble fibrinogen into fibrin strands."],
  ["Which protein carries most of the oxygen in blood?", "Hemoglobin", ["Albumin", "Fibrinogen", "Myoglobin"], "Hemoglobin in red blood cells binds and carries oxygen."],
  ["What is hemoglobin called when it has oxygen bound to it?", "Oxyhemoglobin", ["Deoxyhemoglobin", "Carbaminohemoglobin", "Fibrinogen"], "Oxyhemoglobin is the oxygen-bound form of hemoglobin."],
  ["Why does carbon monoxide interfere with oxygen transport?", "It binds strongly to hemoglobin", ["It dissolves fibrin clots", "It increases platelet production", "It destroys plasma proteins"], "Carbon monoxide competes for hemoglobin binding sites and reduces oxygen delivery."],
  ["How is most carbon dioxide transported in blood?", "As bicarbonate ions", ["Bound to albumin", "Attached to platelets", "As dissolved carbon dioxide gas"], "Much of the carbon dioxide enters red blood cells and is converted to bicarbonate, which circulates mainly in plasma."],
  ["Where are new red blood cells made?", "Red bone marrow", ["Yellow bone marrow", "Lymph nodes", "Thyroid gland"], "Blood-forming stem cells in red marrow give rise to new red blood cells."],
  ["Which hormone from the kidneys stimulates red blood cell production?", "Erythropoietin", ["Thrombin", "Histamine", "Aldosterone"], "Erythropoietin, or EPO, signals red bone marrow to make more red blood cells."],
  ["What does hemolysis mean?", "Rupture of red blood cells", ["Clumping of platelets", "Formation of white blood cells", "Conversion of fibrinogen into fibrin"], "When red blood cells rupture, they release their contents, including hemoglobin."],
  ["Which inherited disorder changes hemoglobin and can distort red blood cells into a crescent shape?", "Sickle cell disease", ["Hemophilia", "Leukemia", "Iron deficiency anemia"], "Sickle cell disease involves a variant of hemoglobin that can cause red blood cells to sickle."],
  ["Which white blood cells are usually the most abundant and engulf microbes?", "Neutrophils", ["Basophils", "Eosinophils", "Monocytes"], "Neutrophils have multilobed nuclei and use phagocytosis to engulf microbes."],
  ["Which white blood cells are associated with responses to parasitic worms and allergies?", "Eosinophils", ["Neutrophils", "Monocytes", "B lymphocytes"], "Eosinophils participate in defense against some parasites and in allergic responses."],
  ["Which circulating white blood cells can release histamine during allergic responses?", "Basophils", ["Monocytes", "Neutrophils", "T lymphocytes"], "Basophils can release histamine. Mast cells in tissues can also release histamine."],
  ["Which circulating cells can develop into macrophages after entering tissues?", "Monocytes", ["Platelets", "Erythrocytes", "Basophils"], "Monocytes can enter tissues and differentiate into macrophages, which engulf microbes and debris."],
  ["Which lymphocytes give rise to antibody-secreting plasma cells?", "B lymphocytes", ["Cytotoxic T lymphocytes", "Neutrophils", "Eosinophils"], "Activated B cells can become plasma cells that secrete antibodies."],
  ["Which lymphocytes directly kill certain infected body cells?", "Cytotoxic T lymphocytes", ["B lymphocytes", "Plasma cells", "Basophils"], "Cytotoxic T cells recognize and destroy certain infected or abnormal cells."],
  ["What is leukemia?", "A cancer of blood-forming tissues", ["An inherited deficiency in clot formation", "A rupture of red blood cells", "A shortage of iron in the diet"], "Leukemia involves abnormal blood cell production and often affects white blood cells."],
  ["What large bone marrow cells break into fragments that become platelets?", "Megakaryocytes", ["Erythrocytes", "Monocytes", "Osteocytes"], "Platelets are cell fragments released from megakaryocytes."],
  ["Which enzyme converts fibrinogen into fibrin?", "Thrombin", ["Carbonic anhydrase", "Amylase", "Erythropoietin"], "Thrombin makes fibrin strands that stabilize the platelet plug."],
  ["What is the fluid left after blood has clotted called?", "Serum", ["Plasma", "Lymph", "Marrow"], "Serum is the liquid that remains after clotting has used up fibrinogen and some other clotting factors."],
  ["Which vitamin is needed to make several functional clotting factors?", "Vitamin K", ["Vitamin C", "Vitamin D", "Vitamin B12"], "The liver needs vitamin K to produce functional forms of several clotting proteins, including prothrombin."],
  ["What is hemophilia?", "An inherited disorder involving deficient clotting factors", ["A disorder caused by excess hemoglobin", "An infection of red bone marrow", "A disease in which red blood cells sickle"], "Hemophilia can cause prolonged bleeding because a clotting factor is missing or reduced."],
  ["Which antigens are on type AB red blood cells?", "Both A and B", ["A only", "B only", "Neither A nor B"], "AB red blood cells display both ABO antigens, while type O red blood cells display neither."],
  ["Which ABO antibody is normally found in type A plasma?", "Anti-B", ["Anti-A", "Both anti-A and anti-B", "Neither anti-A nor anti-B"], "Type A red blood cells carry A antigen, and type A plasma normally contains anti-B antibodies."],
  ["What is agglutination in an incompatible blood transfusion?", "Red blood cells clumping together", ["Platelets dissolving a clot", "Red blood cells producing antibodies", "Plasma losing all its water"], "Antibodies can bind incompatible red blood cell antigens and cause the cells to clump."],
  ["What makes someone Rh positive in routine blood typing?", "Their red blood cells have the Rh D antigen", ["Their plasma contains anti-D antibodies", "Their red blood cells carry both A and B", "Their platelets have extra fibrin"], "Rh positive means the D antigen is present on the red blood cells."],
  ["What is the purpose of Rh immune globulin in an Rh-negative pregnancy at risk of Rh incompatibility?", "Help prevent the pregnant person from making anti-D antibodies", ["Change the baby's blood type to Rh negative", "Remove all antibodies from the baby's blood", "Increase platelet counts in the baby's blood"], "Rh immune globulin helps prevent sensitization that could otherwise cause hemolytic disease in an Rh-positive fetus."],
];

const pressure = [
  ["What does blood pressure measure?", "The pressure blood exerts against vessel walls", ["The oxygen carried by each red blood cell", "The total number of heartbeats per day", "The speed of lymph flow"], "Blood pressure readings usually refer to pressure in systemic arteries."],
  ["What does systolic blood pressure represent?", "Peak arterial pressure during ventricular contraction", ["Lowest arterial pressure between heartbeats", "Pressure in the pulmonary veins only", "Pressure produced by lymphatic valves"], "Ventricular contraction pushes blood into the arteries and produces the systolic peak."],
  ["What does diastolic blood pressure represent?", "Lowest arterial pressure between heartbeats", ["Peak arterial pressure during ventricular contraction", "Pressure inside red blood cells", "Pressure in the veins during exercise"], "Diastolic pressure is the lower pressure recorded as the ventricles relax between beats."],
  ["Which number is systolic in a reading of 120/80?", "120", ["80", "40", "200"], "By convention, systolic pressure is written first and diastolic pressure second."],
  ["What are blood pressure readings usually measured in?", "Millimeters of mercury", ["Beats per minute", "Liters per minute", "Percent oxygen saturation"], "Blood pressure is typically expressed in millimeters of mercury, abbreviated mmHg."],
  ["What is the pulse felt at the wrist?", "A pressure wave traveling along an artery", ["A valve opening inside a vein", "A muscle twitch caused by a tendon", "Air entering the lungs"], "Ventricular ejection creates an arterial pressure wave that can be felt at the wrist."],
  ["Why do arteries generally have thick walls?", "To withstand higher blood pressure", ["To absorb nutrients directly into tissue", "To hold valves at every branch", "To make red blood cells"], "Arteries have strong, elastic or muscular walls suited to the pressures created by the heart."],
  ["Which small vessels branch from arteries and control flow into capillary beds?", "Arterioles", ["Venules", "Lymphatic ducts", "Large veins"], "Arterioles change diameter to regulate resistance and blood flow to tissues."],
  ["If an arteriole narrows, what happens to resistance to blood flow through it?", "Resistance increases", ["Resistance decreases", "Resistance stays the same", "Resistance drops to zero"], "A narrower vessel offers more resistance to blood flow."],
  ["What can close to restrict flow into some capillaries?", "Precapillary sphincters", ["Venous valves", "Heart valves", "Lymphatic ducts"], "Precapillary sphincters are small rings of smooth muscle that can regulate entry into a capillary bed."],
  ["Where does most exchange of oxygen, nutrients, and wastes with body tissues occur?", "Capillaries", ["Large arteries", "Large veins", "Lymphatic ducts"], "Capillary walls are thin, allowing exchange across short distances."],
  ["What does hydrostatic pressure inside a capillary tend to do?", "Push fluid out into surrounding tissue", ["Pull fluid toward plasma proteins", "Keep all fluid inside the capillary", "Turn plasma into lymph inside the vessel"], "Blood pressure promotes filtration from capillaries into the surrounding tissue."],
  ["What effect do plasma proteins have on fluid at a capillary?", "They exert an osmotic pull toward the blood", ["They push fluid into tissues by contracting", "They prevent oxygen from leaving the blood", "They close precapillary sphincters"], "Plasma proteins help retain fluid in the bloodstream through oncotic pressure."],
  ["Which vessels collect blood leaving capillary beds?", "Venules", ["Arterioles", "Large arteries", "Lymphatic ducts"], "Blood passes from capillaries into venules, which join to form larger veins."],
  ["Why do many veins have valves?", "To limit backward flow", ["To raise oxygen levels in the blood", "To move blood into capillaries", "To produce the pulse felt at the wrist"], "Valves support one-way flow toward the heart, especially in the limbs."],
  ["How do contracting leg muscles help return blood to the heart?", "They squeeze nearby veins", ["They release clotting factors into arteries", "They open the aortic valve directly", "They draw blood out of capillaries by diffusion"], "Muscle contractions squeeze veins, and valves help direct blood back toward the heart."],
  ["What collects excess fluid from between body cells?", "Lymphatic capillaries", ["Coronary arteries", "Pulmonary veins", "Arterioles"], "Lymphatic capillaries collect excess tissue fluid, which eventually returns to the bloodstream."],
  ["What is hypertension?", "Persistently high blood pressure", ["A brief increase in pulse during exercise", "Persistently low blood pressure", "A shortage of red blood cells"], "Hypertension refers to elevated blood pressure over time."],
  ["What is atherosclerosis?", "Plaque buildup in artery walls", ["A weakening of heart valves", "Inflammation of a vein valve", "Air entering the bloodstream"], "Atherosclerotic plaque can narrow arteries and contribute to clot formation."],
  ["What is a thrombus?", "A clot that forms in a vessel and stays at its site of formation", ["A clot fragment traveling through the bloodstream", "A bulge in a vessel wall", "A buildup of tissue fluid"], "A thrombus forms in place. A clot fragment that breaks free and travels is a thromboembolus."],
  ["What happens in a thromboembolism?", "A traveling clot or clot fragment blocks a vessel", ["A vessel expands because its wall weakens", "Blood flows backward through a heart valve", "A vein loses all of its plasma proteins"], "A clot fragment can travel and lodge in a vessel elsewhere in the body."],
  ["What can cause a stroke?", "Blood flow to part of the brain is blocked or a brain blood vessel ruptures", ["Blood flow to skeletal muscle increases during exercise", "Pressure rises briefly in a healthy artery", "A valve in a leg vein closes"], "A stroke can result from a blocked vessel or bleeding in or around the brain."],
  ["What is an aneurysm?", "An abnormal bulge in a weakened vessel wall", ["A stationary blood clot", "A thickened heart valve", "A cluster of blocked capillaries"], "An aneurysm can enlarge and may rupture."],
  ["Which vein carries nutrient-rich blood from much of the digestive tract to the liver?", "Hepatic portal vein", ["Hepatic vein", "Pulmonary vein", "Superior vena cava"], "The hepatic portal vein brings blood to the liver for processing. Hepatic veins drain blood from the liver."],
  ["Which vessels have the lowest blood pressure in the systemic circuit?", "Veins near the heart", ["Arteries near the heart", "Arterioles supplying capillary beds", "Capillaries closer to their arterial end"], "Pressure falls as blood moves through the systemic circuit and is low in veins near the heart."],
];

const heart = [
  ["What is the muscular layer of the heart called?", "Myocardium", ["Pericardium", "Endocardium", "Pleura"], "The myocardium contracts to pump blood."],
  ["What is the sac surrounding the heart called?", "Pericardium", ["Myocardium", "Septum", "Diaphragm"], "The pericardium surrounds the heart and helps reduce friction as it beats."],
  ["How many chambers does the human heart have?", "Four", ["Two", "Three", "Six"], "The heart has two atria and two ventricles."],
  ["What separates the right and left sides of the heart?", "Septum", ["Pericardium", "Aortic valve", "Chordae tendineae"], "The septum is the wall separating the right and left sides."],
  ["Which chamber receives blood from the superior and inferior vena cava?", "Right atrium", ["Right ventricle", "Left atrium", "Left ventricle"], "The venae cavae return systemic blood to the right atrium."],
  ["Which chamber pumps blood toward the lungs?", "Right ventricle", ["Left ventricle", "Right atrium", "Left atrium"], "The right ventricle pumps blood into the pulmonary trunk, which divides into the pulmonary arteries."],
  ["Which vessels carry oxygen-rich blood from the lungs to the heart?", "Pulmonary veins", ["Pulmonary arteries", "Venae cavae", "Coronary veins"], "Pulmonary veins return oxygen-rich blood to the left atrium."],
  ["Which chamber pumps blood into the aorta?", "Left ventricle", ["Right ventricle", "Left atrium", "Right atrium"], "The left ventricle supplies the systemic circuit by ejecting blood into the aorta."],
  ["Which valve separates the right atrium from the right ventricle?", "Tricuspid valve", ["Mitral valve", "Pulmonary semilunar valve", "Aortic semilunar valve"], "The tricuspid valve is the right atrioventricular valve."],
  ["Which valve separates the left atrium from the left ventricle?", "Mitral valve", ["Tricuspid valve", "Aortic semilunar valve", "Pulmonary semilunar valve"], "The mitral valve, also called the bicuspid valve, is the left atrioventricular valve."],
  ["What do the chordae tendineae help prevent?", "Atrioventricular valves flipping backward into the atria", ["The aorta widening during ejection", "Semilunar valves opening during ventricular contraction", "The atria filling between heartbeats"], "The chordae attach AV valves to papillary muscles and help keep the valves in place during ventricular contraction."],
  ["Which valve prevents blood in the aorta from flowing back into the left ventricle?", "Aortic semilunar valve", ["Mitral valve", "Tricuspid valve", "Pulmonary semilunar valve"], "The aortic valve closes as the left ventricle relaxes to prevent backflow from the aorta."],
  ["Which vessels supply oxygen-rich blood to the heart muscle itself?", "Coronary arteries", ["Pulmonary veins", "Superior and inferior vena cava", "Coronary veins"], "Coronary arteries branch from the aorta to supply the myocardium."],
  ["What is the pulmonary circuit?", "Blood flow from the heart to the lungs and back", ["Blood flow from the heart to the rest of the body and back", "Blood flow from the intestines to the liver", "Blood flow from the aorta into the heart muscle only"], "The pulmonary circuit sends blood to the lungs for gas exchange and returns it to the left atrium."],
  ["What is the systemic circuit?", "Blood flow from the heart to body tissues and back", ["Blood flow only between the heart and lungs", "Blood flow only between the atria and ventricles", "Blood flow only through veins in the legs"], "The systemic circuit delivers blood to body tissues and returns it to the right atrium."],
  ["What happens during ventricular systole?", "The ventricles contract and eject blood", ["The ventricles relax and refill", "The atria receive no blood", "The semilunar valves remain closed for the whole phase"], "Systole means contraction. Ventricular contraction ejects blood into the pulmonary trunk and aorta."],
  ["What happens during ventricular diastole?", "The ventricles relax and can fill with blood", ["The ventricles eject blood into the arteries", "The ventricles reach maximum contraction", "The AV valves stay closed for the entire phase"], "Diastole is the relaxation phase. Most ventricular filling takes place during it."],
  ["What is the heart's normal pacemaker?", "Sinoatrial node", ["Atrioventricular node", "AV bundle", "Purkinje fibers"], "The SA node starts the electrical signal that normally initiates each heartbeat."],
  ["Why does the AV node briefly delay the electrical signal?", "To give the atria time to empty into the ventricles", ["To let the arteries deliver oxygen to the lungs", "To make the ventricles contract before the atria", "To prevent the SA node from firing again"], "The pause helps coordinate atrial contraction before ventricular contraction."],
  ["Which fibers distribute the electrical signal through the ventricular muscle?", "Purkinje fibers", ["Chordae tendineae", "Coronary arteries", "Tendon fibers"], "The AV bundle and its branches carry the signal toward Purkinje fibers, which spread it through the ventricles."],
  ["Which division of the autonomic nervous system usually speeds the heart during exercise?", "Sympathetic division", ["Parasympathetic division", "Somatic division", "Sensory division"], "Sympathetic activity can increase heart rate and contraction strength."],
  ["Which division usually slows the heart at rest?", "Parasympathetic division", ["Sympathetic division", "Somatic division", "Sensory division"], "Parasympathetic signals to the heart travel mainly through the vagus nerve and slow the heart rate."],
  ["Which hormone can increase heart rate during a fight-or-flight response?", "Epinephrine", ["Melatonin", "Insulin", "Calcitonin"], "Epinephrine released by the adrenal medulla can increase heart rate and contraction strength."],
  ["What does an electrocardiogram (ECG) record?", "The heart's electrical activity", ["Blood pressure in the aorta", "Oxygen levels in the heart muscle", "Blood flow through the coronary arteries"], "An ECG tracks electrical changes associated with the heartbeat."],
  ["What happens in a myocardial infarction?", "Part of the heart muscle is damaged or dies from too little blood flow", ["The heart's outer sac becomes inflamed", "A heart valve opens too early each beat", "A blood vessel in the brain ruptures"], "A myocardial infarction, or heart attack, most often follows an acute blockage of blood flow in a coronary artery."],
  ["What causes angina pectoris?", "The heart muscle temporarily receives too little oxygen-rich blood", ["The lungs produce too little surfactant", "A vein valve closes in the leg", "The SA node stops firing permanently"], "Angina is discomfort caused by inadequate blood supply to the heart muscle, often felt as chest pressure."],
  ["What does a coronary bypass create?", "A new route for blood to flow around a blocked artery", ["A new electrical pathway through the AV node", "A wider opening in the mitral valve", "A direct connection from the right atrium to the aorta"], "Bypass surgery uses a graft to route blood past a narrowed or blocked coronary artery."],
  ["What does balloon angioplasty do to a narrowed coronary artery?", "Inflates a balloon to widen the narrowed area", ["Dissolves every clot in the bloodstream", "Replaces the artery with a vein", "Closes the artery to increase blood pressure"], "Balloon angioplasty widens the artery, and a stent can help hold it open."],
  ["What does heart failure mean?", "The heart cannot fill or pump well enough to meet the body's needs", ["The heart always stops beating suddenly", "Blood cannot carry oxygen because hemoglobin is absent", "All coronary arteries are completely blocked"], "Heart failure involves impaired filling or pumping and can cause fluid to build up."],
];

const digestion = [
  ["What is ingestion?", "Taking food into the body", ["Moving food through the esophagus", "Taking nutrients into the blood", "Removing feces"], "Ingestion starts when food enters the mouth."],
  ["What is absorption?", "Moving digested nutrients into blood or lymph", ["Breaking food into smaller pieces by chewing", "Swallowing food", "Removing solid waste"], "Absorption moves nutrients from the digestive tract into circulation."],
  ["What happens during hydrolysis?", "Water is used to break larger molecules into smaller ones", ["Water is removed to join smaller molecules", "Food is broken up by teeth alone", "Fat is separated into droplets"], "Digestive enzymes use hydrolysis to split large molecules such as starch and proteins."],
  ["Which process is an example of mechanical digestion?", "Chewing", ["Starch breakdown by amylase", "Protein breakdown by pepsin", "Lactose breakdown by lactase"], "Chewing breaks food into smaller pieces without changing the molecules that make it up."],
  ["What does salivary amylase start breaking down?", "Starch", ["Protein", "Fat", "Lactose"], "Salivary amylase begins starch digestion in the mouth."],
  ["What is a bolus?", "A mass of chewed food mixed with saliva", ["The mixture that leaves the stomach", "A fold in the stomach lining", "The contents stored in the rectum"], "The tongue shapes chewed food and saliva into a bolus for swallowing."],
  ["Which structure helps keep swallowed food out of the trachea?", "Epiglottis", ["Soft palate", "Lower esophageal sphincter", "Pyloric sphincter"], "The epiglottis folds over the entrance to the larynx during swallowing."],
  ["What moves a swallowed bolus through the esophagus?", "Peristalsis", ["Absorption", "Emulsification", "Filtration"], "Peristalsis is a series of coordinated muscle contractions that propels material along the digestive tract."],
  ["What typically causes heartburn?", "Stomach contents reflux into the esophagus", ["Bile enters the small intestine", "The stomach produces pepsinogen", "The colon absorbs water"], "Reflux can occur when the lower esophageal sphincter fails to keep stomach contents from moving upward."],
  ["What is the lumen of the digestive tract?", "The open space inside the tract", ["The innermost layer of the wall", "The outer covering of the wall", "The ring of muscle that controls passage"], "Food and digestive secretions pass through the lumen."],
  ["Which layer lines the lumen of the digestive tract?", "Mucosa", ["Submucosa", "Muscularis", "Serosa"], "The mucosa is the innermost layer and includes an epithelial lining."],
  ["Which digestive tract layer contains loose connective tissue and larger blood vessels that supply the mucosa?", "Submucosa", ["Serosa", "Muscularis", "Mucosal epithelium"], "The submucosa lies beneath the mucosa and contains blood and lymphatic vessels."],
  ["Which layer uses circular and longitudinal smooth muscle to move food?", "Muscularis", ["Mucosa", "Submucosa", "Serosa"], "The muscularis uses coordinated contractions to mix and propel digestive contents."],
  ["What is the outer slippery covering on digestive organs where a serous membrane is present?", "Serosa", ["Mucosa", "Submucosa", "Muscularis"], "The serosa helps reduce friction as digestive organs move against neighboring surfaces."],
  ["Which extra muscle layer helps the stomach churn food?", "Oblique layer", ["Circular layer", "Longitudinal layer", "Submucosa"], "The stomach adds an oblique muscle layer to the circular and longitudinal layers."],
  ["What are stomach rugae?", "Folds that flatten as the stomach fills", ["Enzymes that digest protein", "Vessels that absorb fat", "Sphincters between chambers"], "Rugae are folds of the mucosa and submucosa that let the stomach expand."],
  ["Which stomach cells release pepsinogen?", "Chief cells", ["Parietal cells", "Goblet cells", "Enterocytes"], "Chief cells release pepsinogen, the inactive precursor of pepsin."],
  ["Which stomach cells secrete hydrochloric acid?", "Parietal cells", ["Chief cells", "Goblet cells", "Pancreatic acinar cells"], "Hydrochloric acid denatures proteins and helps activate pepsinogen."],
  ["What does pepsin digest?", "Proteins", ["Starch", "Triglycerides", "Lactose"], "Pepsin cuts proteins into smaller peptides in the acidic stomach."],
  ["What helps protect the stomach lining from acid and pepsin?", "A mucus and bicarbonate barrier", ["The oblique muscle layer", "Bile salts", "Pancreatic amylase"], "Mucus traps bicarbonate near the lining and helps shield it from acid and enzymes."],
  ["What is the mixture that leaves the stomach for the small intestine called?", "Chyme", ["Bolus", "Bile", "Glycogen"], "Chyme is a semifluid mixture of partially digested food and gastric secretions."],
  ["Where does most chemical digestion and nutrient absorption occur?", "Small intestine", ["Stomach", "Large intestine", "Esophagus"], "The small intestine receives digestive secretions and absorbs most nutrients."],
  ["Which pancreatic enzyme digests starch?", "Amylase", ["Lipase", "Trypsin", "Lactase"], "Pancreatic amylase continues starch digestion in the small intestine."],
  ["Which pancreatic enzyme digests fats?", "Lipase", ["Trypsin", "Amylase", "Pepsin"], "Pancreatic lipase breaks down triglycerides."],
  ["Which pancreatic enzyme helps digest proteins in the small intestine?", "Trypsin", ["Lipase", "Amylase", "Lactase"], "Trypsin is a protease that breaks proteins and peptides into smaller pieces."],
  ["What do bile salts do during digestion?", "Break large fat droplets into smaller droplets", ["Hydrolyze starch into sugars", "Cut proteins into peptides", "Absorb amino acids into blood"], "Emulsification increases the fat surface area available to lipase."],
  ["Which organ makes bile?", "Liver", ["Gallbladder", "Pancreas", "Stomach"], "The liver makes bile, and the gallbladder stores and concentrates it."],
  ["What is the main digestive role of the gallbladder?", "Store and release bile", ["Make insulin and glucagon", "Make pepsinogen", "Absorb most dietary fat"], "The gallbladder releases stored bile into the small intestine. Gallstones can form in it."],
  ["What do villi and microvilli provide in the small intestine?", "More surface area for absorption", ["A solid wall to stop peristalsis", "Extra chambers for storing bile", "A pathway that bypasses the blood"], "Villi are projections of the lining, and microvilli on individual cells form the brush border."],
  ["Where do most absorbed sugars and amino acids enter?", "Blood capillaries in the villi", ["Lacteals in the villi", "The stomach lumen", "The gallbladder"], "Sugars and amino acids generally enter capillaries and travel to the liver through the hepatic portal circulation."],
  ["What is a lacteal?", "A lymphatic vessel inside an intestinal villus", ["A digestive enzyme on a microvillus", "A capillary that releases bile", "A ring of smooth muscle"], "Lacteals take up particles containing most absorbed long-chain dietary fats."],
  ["A shortage of which enzyme causes lactose intolerance?", "Lactase", ["Lipase", "Pepsin", "Trypsin"], "Lactase is a brush-border enzyme that splits lactose, the sugar in milk."],
  ["Why is the pancreas both endocrine and exocrine?", "It releases hormones into blood and digestive enzymes into ducts", ["It produces bile and stores it in the same organ", "It absorbs food and releases waste through the colon", "It makes acid and pepsin in the stomach"], "The endocrine pancreas releases hormones such as insulin. The exocrine pancreas sends enzymes into the small intestine."],
  ["In what form does the liver store glucose?", "Glycogen", ["Bilirubin", "Bile salts", "Urea"], "The liver can store glucose as glycogen and break it down when glucose is needed."],
  ["What builds up and causes the yellow color of jaundice?", "Bilirubin", ["Glycogen", "Pepsin", "Insulin"], "Bilirubin is a product of heme breakdown. Its buildup can make the skin and whites of the eyes appear yellow."],
  ["What does hepatitis mean?", "Inflammation of the liver", ["Scarring of the intestinal lining", "Inflammation of the gallbladder", "A tear in the esophagus"], "Hepatitis means liver inflammation. Viruses are one possible cause."],
  ["What is cirrhosis?", "Advanced scarring of the liver", ["A gallstone trapped in the stomach", "An enzyme deficiency in the pancreas", "A pouch in the colon"], "Cirrhosis is long-term liver damage in which extensive scarring changes the structure of the liver."],
  ["Which pouch receives material from the small intestine at the start of the large intestine?", "Cecum", ["Rectum", "Stomach", "Duodenum"], "The cecum is the first pouch of the large intestine, and the appendix extends from it."],
  ["What is a main function of the colon?", "Absorb water and electrolytes from its contents", ["Digest most proteins with pepsin", "Make bile salts", "Absorb most dietary fats into lacteals"], "The colon reclaims water and electrolytes as its contents become more solid."],
  ["Where are feces stored just before defecation?", "Rectum", ["Cecum", "Appendix", "Small intestine"], "The rectum stores feces before they are expelled through the anus."],
  ["What gives stool much of its usual brown color?", "Pigments made from bilirubin breakdown", ["Unused insulin", "Intact red blood cells", "Chlorophyll from colon bacteria"], "Intestinal bacteria help turn bilirubin into compounds that form brown pigments such as stercobilin."],
  ["What is one contribution of bacteria living in the colon?", "They produce some vitamins", ["They produce all of the body's bile", "They secrete hydrochloric acid into the stomach", "They carry oxygen in the bloodstream"], "Some colon bacteria produce vitamin K and certain B vitamins."],
  ["What describes diarrhea?", "Loose, watery stools", ["Inflamed pouches in the colon wall", "A sore in the stomach lining", "Scarring of the liver"], "Stool can become loose and watery when too much water remains in the intestinal contents."],
  ["What is a peptic ulcer?", "An open sore in the stomach or duodenal lining", ["A pouch in the colon wall", "A stone in the gallbladder", "An inflamed appendix"], "Peptic ulcers occur in areas exposed to stomach acid, often the stomach or the first part of the small intestine."],
  ["What is diverticulosis?", "Small pouches in the colon wall", ["Inflammation of the liver", "A decrease in the enzyme lactase", "An ulcer in the stomach or duodenum"], "Diverticulosis means pouches are present. Inflammation of such a pouch is called diverticulitis."],
  ["Which condition is a form of inflammatory bowel disease (IBD)?", "Crohn's disease", ["Lactose intolerance", "Heartburn", "Gallstones"], "Crohn's disease causes chronic inflammation and can affect different parts of the digestive tract."],
];

const excretory = [
  ["What is excretion?", "Removal of metabolic wastes from the body", ["Mechanical breakdown of food", "Absorption of nutrients from the intestine", "Production of red blood cells"], "Excretion removes wastes that the body's cells make during metabolism."],
  ["Which organ produces urine?", "Kidney", ["Ureter", "Bladder", "Urethra"], "The kidneys form urine as they filter blood and adjust the composition of the filtrate."],
  ["What is the correct path of urine from production to exit?", "Kidney, ureter, bladder, urethra", ["Kidney, urethra, bladder, ureter", "Bladder, ureter, kidney, urethra", "Ureter, kidney, urethra, bladder"], "Urine travels from each kidney through a ureter, collects in the bladder, and exits through the urethra."],
  ["What is the main function of the bladder?", "Store urine", ["Filter blood", "Release renin", "Make urea"], "The muscular bladder stores urine and contracts to empty it."],
  ["What helps you sense that your bladder is filling?", "Stretch receptors in the bladder wall", ["Chemoreceptors in the aorta", "Pressure receptors in the renal artery", "Sensory receptors in the urethral opening only"], "As the bladder fills, its wall stretches and sensory nerves relay that information."],
  ["Which muscle can you voluntarily relax to help start urination?", "External urethral sphincter", ["Bladder wall muscle", "Internal urethral sphincter", "Ureter smooth muscle"], "The external urethral sphincter is skeletal muscle under voluntary control."],
  ["Which vessel carries blood into the kidney?", "Renal artery", ["Renal vein", "Ureter", "Urethra"], "The renal artery brings blood to the kidney, and the renal vein carries it away."],
  ["Which nitrogenous waste is made from ammonia produced during amino acid metabolism?", "Urea", ["Uric acid", "Creatinine", "Bicarbonate"], "The liver converts ammonia to urea, which the kidneys remove from the blood."],
  ["Which nitrogenous waste is associated with gout?", "Uric acid", ["Urea", "Creatinine", "Ammonium"], "Gout involves urate crystals accumulating in joints and triggering inflammation."],
  ["Which waste comes from creatine and creatine phosphate metabolism in muscles?", "Creatinine", ["Uric acid", "Urea", "Bicarbonate"], "Creatinine is released into the blood and removed mainly by the kidneys."],
  ["What is uremia associated with?", "Waste products accumulating in the blood because kidney function is severely impaired", ["Too much water entering the bladder through the urethra", "Too much oxygen in the renal artery", "Increased blood flow to healthy kidneys"], "Uremia is a syndrome that can arise when impaired kidneys cannot adequately clear wastes."],
  ["Which hormone do the kidneys release in response to low oxygen delivery?", "Erythropoietin", ["Aldosterone", "Antidiuretic hormone", "Insulin"], "Erythropoietin stimulates red blood cell production in the bone marrow."],
  ["Which vitamin do the kidneys help convert to its active form?", "Vitamin D", ["Vitamin C", "Vitamin K", "Vitamin B12"], "The kidneys help convert vitamin D to calcitriol, its active hormonal form."],
  ["What is the outer region of the kidney called?", "Renal cortex", ["Renal medulla", "Renal pelvis", "Collecting duct"], "The cortex is the outer region. The medulla lies deeper in the kidney."],
  ["What is the inner region of the kidney called?", "Renal medulla", ["Renal cortex", "Ureter", "Glomerular capsule"], "The renal medulla contains structures that help establish the gradient used to concentrate urine."],
  ["Which funnel-shaped region collects urine and drains into the ureter?", "Renal pelvis", ["Renal cortex", "Glomerulus", "Distal convoluted tubule"], "The renal pelvis receives urine from the kidney and continues into the ureter."],
  ["What is the basic functional unit of the kidney?", "Nephron", ["Neuron", "Osteon", "Alveolus"], "Nephrons filter blood and modify the filtrate as urine forms."],
  ["What is a glomerulus?", "A tuft of capillaries that filters blood", ["A muscle that stores urine", "A duct that carries urine to the bladder", "A capillary that drains lymph"], "Blood pressure in the glomerulus drives water and small solutes into the surrounding capsule."],
  ["Which structure first receives the filtrate from the glomerulus?", "Glomerular capsule", ["Collecting duct", "Renal pelvis", "Loop of Henle"], "The glomerular capsule, also called Bowman's capsule, surrounds the glomerulus."],
  ["Where does filtrate go immediately after leaving Bowman's capsule?", "Proximal convoluted tubule", ["Distal convoluted tubule", "Collecting duct", "Ureter"], "Filtrate enters the proximal convoluted tubule first, then flows toward the loop of Henle."],
  ["Where does tubular fluid go after leaving the loop of Henle?", "Distal convoluted tubule", ["Proximal convoluted tubule", "Glomerulus", "Renal pelvis"], "Fluid passes through the distal convoluted tubule on its way to a collecting duct."],
  ["Which substance normally passes into the initial glomerular filtrate?", "Glucose", ["Red blood cells", "Platelets", "Most large plasma proteins"], "The filtration barrier allows water and small dissolved solutes through while retaining blood cells and most large proteins."],
  ["What is tubular reabsorption?", "Moving substances from tubular fluid back toward the blood", ["Moving substances from blood into the tubule for removal", "Moving urine from the bladder to the outside", "Moving red blood cells into Bowman's capsule"], "Reabsorption recovers useful substances such as glucose, amino acids, salts, and water."],
  ["Which vessels receive many of the substances reabsorbed from the nephron tubules?", "Peritubular capillaries", ["Ureters", "Collecting ducts", "Lymphatic ducts only"], "Reabsorbed materials move through the surrounding tissue fluid and into nearby capillaries."],
  ["Where is most filtered glucose normally reabsorbed?", "Proximal convoluted tubule", ["Loop of Henle", "Distal convoluted tubule", "Collecting duct"], "Transport proteins recover filtered glucose in the proximal tubule under normal conditions."],
  ["When sodium chloride is reabsorbed from a water-permeable part of the tubule, how can water follow?", "By osmosis", ["By active transport through sodium pumps", "By glomerular filtration", "By muscle contraction"], "Water moves toward the higher solute concentration by osmosis when the tubule wall is permeable to it."],
  ["What is tubular secretion?", "Moving substances from blood or tubule cells into the tubular fluid", ["Moving nutrients from tubular fluid back to the blood", "Draining urine from the renal pelvis", "Filtering water out of the bladder"], "Tubular secretion helps remove substances such as hydrogen ions and some creatinine."],
  ["Why is the high solute concentration of the inner medulla useful?", "It provides an osmotic gradient that can draw water out of the collecting duct", ["It prevents the kidney from reabsorbing any water", "It allows red blood cells to enter the collecting duct", "It directly pumps water into the bladder"], "The medullary gradient helps the kidney concentrate urine when collecting ducts are permeable to water."],
  ["What does antidiuretic hormone (ADH) do in the collecting ducts?", "Increases water reabsorption", ["Decreases water reabsorption", "Increases glucose filtration", "Prevents sodium from entering the bloodstream"], "ADH makes collecting ducts more permeable to water, usually producing less urine that is more concentrated."],
  ["What is a main effect of aldosterone on the kidneys?", "Increase sodium reabsorption and potassium secretion", ["Increase potassium reabsorption and sodium secretion", "Block all water reabsorption", "Stop filtration at the glomerulus"], "Aldosterone acts on the distal nephron and promotes sodium retention and potassium excretion."],
  ["Which hormone does the juxtaglomerular apparatus release?", "Renin", ["Insulin", "Melatonin", "Atrial natriuretic peptide"], "Renin starts a pathway that can raise blood pressure and stimulate aldosterone release."],
  ["What does atrial natriuretic peptide (ANP) promote when the atria stretch?", "Sodium and water excretion", ["Sodium retention and water retention", "Glucose secretion into urine", "Urea production in the bladder"], "ANP, also called ANH in the notes, helps reduce blood volume by promoting sodium loss, with water following."],
  ["What is the general effect of a diuretic?", "It increases urine output", ["It stops urine formation", "It prevents all sodium from being filtered", "It directly increases red blood cell production"], "Diuretics promote fluid loss through urine and some are used to help lower blood pressure."],
  ["What is the approximate normal pH of arterial blood?", "7.4", ["2.0", "5.0", "9.5"], "Arterial blood normally stays near pH 7.4 through buffering and regulation by the lungs and kidneys."],
  ["What does bicarbonate do when it buffers excess acid?", "It binds hydrogen ions", ["It releases extra hydrogen ions", "It turns directly into urea", "It prevents carbon dioxide from leaving the lungs"], "Bicarbonate combines with hydrogen ions to form carbonic acid, which can form water and carbon dioxide."],
  ["How can kidneys help correct excess acidity in the blood?", "Excrete more acid and conserve bicarbonate", ["Excrete all bicarbonate and retain hydrogen ions", "Stop filtering the blood", "Increase glucose loss in urine"], "Kidneys eliminate acid in the urine and help maintain bicarbonate in the blood."],
  ["What happens when ammonia binds a hydrogen ion in tubular fluid?", "It forms ammonium that can be excreted", ["It turns into glucose that is reabsorbed", "It becomes oxygen that enters the blood", "It converts directly into creatinine"], "Ammonia can trap secreted hydrogen ions as ammonium, helping the kidneys excrete acid."],
  ["How can faster breathing help raise blood pH?", "It removes more carbon dioxide", ["It retains more carbon dioxide", "It causes the bladder to empty", "It decreases oxygen delivery to the kidneys"], "Removing carbon dioxide shifts the bicarbonate buffer system and can reduce acidity."],
  ["Which term means inflammation of the urethra?", "Urethritis", ["Cystitis", "Pyelonephritis", "Uremia"], "Urethritis affects the urethra and may be caused by an infection."],
  ["Which condition affects the bladder?", "Cystitis", ["Pyelonephritis", "Urethritis", "Gout"], "Cystitis is bladder inflammation, commonly due to a urinary tract infection."],
  ["Which term refers to an infection of the kidney and renal pelvis?", "Pyelonephritis", ["Cystitis", "Urethritis", "Uremia"], "Pyelonephritis involves the upper urinary tract, including the kidney and renal pelvis."],
  ["What are kidney stones made of?", "Hard deposits of crystallized substances", ["Clumps of normal red blood cells", "Pieces of bladder muscle", "Solid layers of urea in the bloodstream"], "Kidney stones form when substances in urine crystallize. A stone can obstruct urine flow."],
  ["How does hemodialysis remove wastes from blood?", "Blood is filtered through a machine using a semipermeable membrane", ["A kidney transplant immediately replaces the blood", "The bladder filters blood through its wall", "Blood is mixed directly with urine"], "A dialysis machine allows wastes and excess water to move out of the blood across a membrane."],
  ["What acts as the exchange membrane in peritoneal dialysis?", "The lining of the abdominal cavity", ["The wall of the bladder", "The wall of the ureter", "The renal artery"], "Dialysis fluid placed in the abdomen exchanges wastes and water across the peritoneal lining."],
  ["Why is a transplanted kidney at risk of rejection?", "The recipient's immune system can recognize it as foreign", ["The new kidney always lacks a renal artery", "The bladder stops storing urine permanently", "The kidney cannot produce any hormones"], "A transplant can trigger an immune response, so matching and medications help reduce rejection risk."],
];

const maleReproduction = [
  ["What are the male gonads called?", "Testes", ["Seminal vesicles", "Epididymides", "Bulbourethral glands"], "The testes produce sperm and testosterone."],
  ["What does the scrotum help regulate?", "Testicular temperature", ["Bladder volume", "Blood glucose", "Pituitary hormone release"], "The scrotum helps keep the testes at a temperature suitable for sperm production."],
  ["Where are sperm produced?", "Seminiferous tubules", ["Epididymis", "Vas deferens", "Prostate gland"], "Spermatogenesis occurs in the seminiferous tubules inside the testes."],
  ["What is spermatogenesis?", "The process of making sperm", ["The release of testosterone alone", "The movement of semen through the urethra", "The fusion of sperm and egg"], "Spermatogenesis produces sperm cells from germ cells in the testes."],
  ["What do Sertoli cells do?", "Support developing sperm", ["Produce most seminal fluid", "Carry sperm into the urethra", "Release GnRH"], "Sertoli cells in the seminiferous tubules nourish and support developing sperm."],
  ["Where do sperm mature and become more capable of movement?", "Epididymis", ["Prostate gland", "Seminal vesicles", "Scrotal wall"], "Sperm pass from the testis into the epididymis, where they mature and can be stored."],
  ["Which duct carries sperm away from the epididymis?", "Vas deferens", ["Ureter", "Seminiferous tubule", "Prostatic duct"], "The vas deferens transports sperm toward the ejaculatory duct."],
  ["Which tube carries semen out of the body?", "Urethra", ["Ureter", "Epididymis", "Seminiferous tubule"], "Semen exits through the urethra, which also carries urine at other times."],
  ["What is semen?", "Sperm mixed with secretions from reproductive glands", ["Sperm mixed only with urine", "Fluid from the prostate alone", "Immature germ cells inside the testes"], "Semen contains sperm plus fluids contributed mainly by the seminal vesicles and prostate."],
  ["Which glands contribute fructose-rich fluid to semen?", "Seminal vesicles", ["Bulbourethral glands", "Testes", "Adrenal glands"], "The seminal vesicles contribute much of the fluid volume of semen, including fructose."],
  ["Which gland sits below the bladder and contributes fluid to semen?", "Prostate gland", ["Thyroid gland", "Adrenal gland", "Pituitary gland"], "The prostate surrounds part of the urethra just below the bladder and adds fluid to semen."],
  ["Which glands release lubricating mucus into the urethra before ejaculation?", "Bulbourethral glands", ["Seminal vesicles", "Testes", "Adrenal glands"], "Bulbourethral secretions help lubricate the urethra."],
  ["Which structure caps the head of a sperm cell?", "Acrosome", ["Flagellum", "Midpiece", "Vas deferens"], "The acrosome contains substances that help the sperm get through layers surrounding the egg."],
  ["Which part of the sperm cell contains the nucleus?", "Head", ["Midpiece", "Tail", "Flagellum tip"], "The sperm head holds the haploid nucleus and is capped by the acrosome."],
  ["Which part of the sperm contains many mitochondria that help supply ATP?", "Midpiece", ["Acrosome", "Nucleus", "Tail tip"], "Mitochondria are concentrated in the midpiece and help provide energy for movement."],
  ["What propels a sperm cell?", "Flagellum", ["Acrosome", "Nucleus", "Sertoli cell"], "The flagellum is the sperm's tail and propels it through fluid."],
  ["How many chromosomes are in a typical human sperm cell?", "23", ["46", "44", "92"], "A sperm cell is haploid, with one set of 23 chromosomes."],
  ["Which type of cell division reduces the chromosome number during sperm production?", "Meiosis", ["Mitosis", "Binary fission", "Fertilization"], "Meiosis halves the chromosome number during gamete formation."],
  ["Which structure releases GnRH?", "Hypothalamus", ["Anterior pituitary", "Epididymis", "Prostate"], "The hypothalamus releases GnRH, which signals the anterior pituitary to release FSH and LH."],
  ["Which anterior pituitary hormone acts on Sertoli cells to support sperm production?", "FSH", ["LH", "Insulin", "Oxytocin"], "FSH acts on Sertoli cells and helps support spermatogenesis."],
  ["Which anterior pituitary hormone stimulates Leydig cells to produce testosterone?", "LH", ["FSH", "GnRH", "Prolactin"], "LH, also called ICSH in this context, stimulates interstitial Leydig cells to release testosterone."],
  ["What are interstitial cells of the testes also called?", "Leydig cells", ["Sertoli cells", "Spermatozoa", "Follicle cells"], "Leydig cells lie between the seminiferous tubules and make testosterone."],
  ["What causes the penis to become erect?", "Erectile tissue fills with blood", ["The vas deferens fills with urine", "The prostate stops making fluid", "The scrotum stops regulating temperature"], "An erection occurs as erectile tissue fills with blood."],
  ["What is the glans penis?", "The expanded tip of the penis", ["The duct that carries sperm from the epididymis", "The gland below the bladder", "The skin pouch that holds the testes"], "The glans is the expanded tip of the penis."],
  ["What tissue is removed during circumcision?", "Foreskin", ["Erectile tissue", "Glans penis", "Scrotal skin"], "Circumcision removes the foreskin covering the glans."],
  ["Which duct is interrupted by a vasectomy?", "Vas deferens", ["Ureter", "Urethra", "Seminiferous tubule"], "A vasectomy blocks the passage of sperm through each vas deferens."],
  ["Which is one possible contributor to male infertility?", "Low sperm count", ["A haploid chromosome number in sperm", "Fructose in seminal fluid", "The presence of an acrosome"], "A low sperm count can reduce the likelihood of fertilization."],
  ["What happens in intracytoplasmic sperm injection (ICSI)?", "A single sperm is injected into an egg", ["An embryo is transferred into the uterus", "Sperm are placed in the epididymis", "A mature follicle is transferred into a uterine tube"], "ICSI is a laboratory fertilization technique that injects one sperm directly into an egg."],
];

const womanReproduction = [
  ["What are the female gonads called?", "Ovaries", ["Uterine tubes", "Uterus", "Labia"], "The ovaries contain developing oocytes and produce hormones such as estrogen and progesterone."],
  ["What do fimbriae help do?", "Guide a released oocyte into a uterine tube", ["Hold the uterus closed during pregnancy", "Release eggs from the ovary", "Produce menstrual fluid"], "Fimbriae are fingerlike projections at the end of a uterine tube near the ovary."],
  ["Where does fertilization usually occur?", "Uterine tube", ["Uterus", "Vagina", "Cervix"], "A sperm and oocyte usually unite in a uterine tube before the early embryo moves toward the uterus."],
  ["What is the cervix?", "The lower, narrow part of the uterus", ["The lining of the uterus", "The end of a uterine tube", "A fold of the vulva"], "The cervix connects the uterus to the vagina."],
  ["Where are cells collected for a Pap test?", "Cervix", ["Ovary", "Endometrium", "Uterine tube"], "A Pap test examines cells collected from the cervix for abnormal changes."],
  ["What is the endometrium?", "The inner lining of the uterus", ["The muscle wall of the uterus", "The outer surface of the ovary", "The opening of the vagina"], "The endometrium changes during the uterine cycle and is the usual site of implantation."],
  ["What term refers collectively to the external female genitalia?", "Vulva", ["Vagina", "Cervix", "Endometrium"], "The vulva includes structures such as the labia, mons pubis, and glans clitoris."],
  ["What is oogenesis?", "The process that produces an egg cell", ["The shedding of the uterine lining", "The release of progesterone after ovulation", "The attachment of an embryo to the uterus"], "Oogenesis is the development of female gametes and includes meiosis."],
  ["What is an ovarian follicle?", "An oocyte surrounded by supporting cells", ["A fold of the uterine lining", "A duct that transports an oocyte", "A layer of the placenta"], "A follicle supports a developing oocyte and changes as it matures."],
  ["Which pituitary hormone helps ovarian follicles develop?", "FSH", ["LH", "ADH", "hCG"], "Follicle-stimulating hormone promotes ovarian follicle growth."],
  ["Which hormone surge triggers ovulation?", "LH", ["FSH", "Progesterone", "hCG"], "A surge in luteinizing hormone triggers the release of an oocyte from a mature follicle."],
  ["What is released at ovulation?", "A secondary oocyte", ["The corpus luteum", "The endometrium", "The placenta"], "A mature ovarian follicle ruptures and releases a secondary oocyte."],
  ["What does the ruptured follicle become after ovulation?", "Corpus luteum", ["Corpus callosum", "Endometrium", "Placenta"], "The leftover follicle cells form a temporary endocrine structure called the corpus luteum."],
  ["Which hormone does the corpus luteum mainly produce after ovulation?", "Progesterone", ["FSH", "LH", "GnRH"], "The corpus luteum secretes progesterone and some estrogen to support the uterine lining."],
  ["What happens to the uterine lining during menstruation?", "Its functional layer is shed", ["It is fertilized", "It becomes the corpus luteum", "It stops responding to hormones permanently"], "Menstruation sheds the functional layer of the endometrium when ovarian hormone levels fall."],
  ["What happens during the proliferative phase of the uterine cycle?", "The endometrium regrows and thickens", ["The placenta produces hCG", "The entire uterine lining is shed", "The cervix becomes an ovarian follicle"], "Estrogen from growing follicles helps rebuild the endometrium after menstruation."],
  ["Which hormone drives the secretory phase of the uterine cycle?", "Progesterone", ["FSH", "Renin", "Oxytocin"], "Progesterone from the corpus luteum helps make the endometrium ready for possible implantation."],
  ["In the textbook example of a 28-day cycle, around which day does ovulation occur?", "Day 14", ["Day 1", "Day 5", "Day 28"], "Day 14 is an approximate textbook example. Actual ovulation timing varies."],
  ["What is menopause?", "The end of menstrual cycles due to loss of ovarian follicle activity", ["The first menstrual period", "The release of an oocyte", "The shedding of the endometrium each month"], "Menopause marks the end of menstrual cycling as ovarian follicle activity declines."],
  ["How many chromosomes does a typical human zygote have?", "46", ["23", "22", "92"], "Fertilization combines a haploid sperm and a haploid egg to restore the diploid chromosome number."],
  ["Which process allows a zygote to grow into a multicellular embryo?", "Mitosis", ["Meiosis", "Ovulation", "Fertilization"], "Mitosis increases cell number while maintaining the chromosome number in daughter cells."],
  ["Where does the early embryo usually implant?", "Endometrium", ["Ovary", "Cervical canal", "Vaginal wall"], "The blastocyst implants in the uterine lining after reaching the uterus."],
  ["Which tissues contribute to the placenta?", "Both maternal and embryonic tissues", ["Only maternal tissue", "Only embryonic tissue", "Only ovarian follicle tissue"], "The placenta develops at the interface between embryonic tissue and the uterine lining."],
  ["What does hCG help maintain early in pregnancy?", "Corpus luteum", ["Mature follicle before ovulation", "Menstrual bleeding", "A monthly LH surge"], "hCG keeps the corpus luteum producing hormones until the placenta can take over that role."],
  ["Which method physically covers the cervix to block sperm?", "Diaphragm", ["Contraceptive implant", "Contraceptive injection", "Tubal ligation"], "A diaphragm is a barrier placed over the cervix to reduce passage of sperm."],
  ["What is one common way combined hormonal contraceptives prevent pregnancy?", "They suppress ovulation", ["They physically seal the uterine tubes", "They block sperm with a barrier over the cervix", "They remove the endometrium"], "Combined hormonal contraceptives suppress hormonal signals needed for ovulation."],
  ["Where is an intrauterine device (IUD) placed?", "Inside the uterus", ["Inside an ovary", "Inside a uterine tube", "Over the outside of the cervix"], "An IUD is a contraceptive device placed within the uterus."],
  ["Which structures are blocked or interrupted in tubal ligation?", "Uterine tubes", ["Ovaries", "Cervix", "Uterine ligaments"], "Tubal ligation blocks the pathway through which sperm and an oocyte would normally meet."],
  ["What is endometriosis?", "Growth of tissue similar to the uterine lining outside the uterus", ["Inflammation of the cervix alone", "A normal phase of follicle growth", "Failure of the placenta to form hormones"], "Endometriosis can cause pain and can contribute to infertility."],
  ["What does in vitro fertilization (IVF) mean?", "Fertilization takes place outside the body in a laboratory", ["Fertilization takes place inside a uterine tube", "An embryo develops entirely outside the body", "Sperm and egg are placed together in a uterine tube"], "In IVF, eggs are fertilized in a laboratory and an embryo may then be transferred to the uterus."],
  ["What is transferred into a uterine tube in gamete intrafallopian transfer (GIFT)?", "Eggs and sperm", ["A developed embryo", "A corpus luteum", "Placental tissue"], "GIFT places gametes in a uterine tube so fertilization can occur inside the body."],
];

const sexuallyTransmitted = [
  ["What does STI stand for?", "Sexually transmitted infection", ["Systemic tissue irritation", "Sexual tissue inflammation", "Secondary tract infection"], "STI is the term for an infection that can be transmitted through sexual contact."],
  ["What does asymptomatic mean?", "Having an infection without noticeable symptoms", ["Having symptoms only during treatment", "Having an infection caused only by bacteria", "Having recovered from an infection"], "Many STIs can be present even when a person feels well."],
  ["Which virus can lead to AIDS?", "HIV", ["HPV", "HSV", "Hepatitis B virus"], "AIDS is the most advanced stage of HIV infection."],
  ["Which immune cells does HIV primarily target?", "CD4 T cells", ["Red blood cells", "Platelets", "Neutrophils"], "HIV attacks CD4 T cells, weakening the immune response over time if untreated."],
  ["What happens to immune defenses in advanced untreated HIV infection?", "They weaken as the CD4 T cell count falls", ["They strengthen as platelets increase", "They stop relying on CD4 T cells", "They improve as hemoglobin falls"], "A very low CD4 count is one criterion for diagnosing AIDS in someone with HIV."],
  ["Which virus can cause genital warts?", "Human papillomavirus", ["Herpes simplex virus", "Human immunodeficiency virus", "Hepatitis B virus"], "Certain types of HPV cause genital warts."],
  ["How do wart-causing HPV types usually relate to cancer-causing HPV types?", "They are generally different HPV types", ["They are always the same HPV types", "All HPV types cause both warts and cancer", "Wart-causing types turn into cancer-causing types"], "Most genital warts are caused by low-risk HPV types. Persistent infection with certain high-risk types can cause cancer."],
  ["Which cancer can result from persistent infection with high-risk HPV?", "Cervical cancer", ["Pancreatic cancer", "Leukemia", "Bone cancer"], "Persistent infection with high-risk HPV causes almost all cervical cancers."],
  ["Which viruses can cause genital herpes?", "HSV-1 and HSV-2", ["HPV types 6 and 11", "HIV-1 and HIV-2", "Hepatitis A and hepatitis B viruses"], "Either of the two herpes simplex virus types can cause genital herpes."],
  ["What can a genital herpes outbreak cause?", "Painful blisters or ulcers", ["A painless wart caused by HPV", "Inflammation limited to the liver", "A rash on the palms in every case"], "Genital herpes can cause painful sores, although people can also have mild or no noticeable symptoms."],
  ["Can genital herpes spread when there are no visible sores?", "Yes, the virus can sometimes spread without visible sores", ["Only when a sore is bleeding", "Only if genital warts are also present", "Only when a person has a fever"], "Herpes simplex virus can be present on skin or mucous membranes between noticeable outbreaks."],
  ["Which organ is primarily affected by hepatitis B?", "Liver", ["Kidney", "Heart", "Pancreas"], "Hepatitis B is a viral infection of the liver that can spread through sexual contact."],
  ["What can long-term hepatitis B infection lead to?", "Cirrhosis and liver cancer", ["Genital warts", "Pelvic inflammatory disease", "A yeast infection"], "Chronic hepatitis B can cause serious liver damage over time."],
  ["Which infection is caused by Chlamydia trachomatis?", "Chlamydia", ["Gonorrhea", "Syphilis", "Trichomoniasis"], "Chlamydia is caused by a bacterium and often has no noticeable symptoms."],
  ["What can untreated chlamydia or gonorrhea cause when infection spreads to the upper reproductive tract?", "Pelvic inflammatory disease", ["Genital warts", "Chronic hepatitis", "AIDS"], "Pelvic inflammatory disease, or PID, can affect the uterus, fallopian tubes, and nearby reproductive structures."],
  ["Which bacterium causes gonorrhea?", "Neisseria gonorrhoeae", ["Treponema pallidum", "Chlamydia trachomatis", "Escherichia coli"], "Gonorrhea is a bacterial STI that can occur with or without symptoms."],
  ["Which STI can cause a serious eye infection in a newborn exposed during delivery?", "Gonorrhea", ["Genital warts", "Trichomoniasis", "Bacterial vaginosis"], "Gonorrhea can infect a newborn's eyes and can threaten vision if untreated."],
  ["Which bacterium causes syphilis?", "Treponema pallidum", ["Neisseria gonorrhoeae", "Chlamydia trachomatis", "Escherichia coli"], "Syphilis is a bacterial infection that can progress through multiple stages."],
  ["What is a typical sign of primary syphilis?", "A usually painless sore called a chancre", ["A cluster of painful blisters in every case", "Genital warts", "A rash limited to the palms"], "A chancre can appear where the bacterium entered the body."],
  ["Which sign can occur during secondary syphilis?", "A rash that may involve the palms and soles", ["A single chancre as the only possible sign", "Genital warts caused by HPV", "Yellowing of the eyes in every case"], "Secondary syphilis can cause a skin rash, sometimes on the palms or soles."],
  ["What does latent syphilis mean?", "The infection is present without visible symptoms", ["The infection always causes painful ulcers", "The infection has become a yeast infection", "The infection has cleared in every case"], "The latent stage has no visible signs or symptoms even though the infection remains."],
  ["What can happen if syphilis passes to a fetus during pregnancy?", "Congenital syphilis", ["Pelvic inflammatory disease in the fetus", "Genital warts caused by HPV", "Candidiasis caused by yeast"], "Syphilis can cross the placenta and cause congenital infection."],
  ["What causes bacterial vaginosis (BV)?", "An imbalance in vaginal bacteria", ["An infection with herpes simplex virus", "An overgrowth of Candida yeast", "An infection with a protozoan"], "BV occurs when the balance of bacteria in the vagina shifts. It can occur without sexual activity."],
  ["Which organism causes trichomoniasis?", "A protozoan parasite", ["A bacterium", "A virus", "A yeast"], "Trichomoniasis is caused by the protozoan Trichomonas vaginalis."],
  ["Which organism causes vaginal candidiasis?", "Candida yeast", ["Trichomonas vaginalis", "Treponema pallidum", "Herpes simplex virus"], "Vaginal candidiasis results from an overgrowth of Candida yeast and usually is not sexually acquired."],
  ["Which pair is caused by bacteria?", "Chlamydia and syphilis", ["HIV and genital herpes", "Trichomoniasis and candidiasis", "Hepatitis B and genital warts"], "Chlamydia and syphilis are bacterial infections. The other pairs involve viruses, a parasite, or yeast."],
  ["Which pair can be prevented with vaccines targeted to the respective viruses?", "HPV and hepatitis B", ["HIV and genital herpes", "Chlamydia and gonorrhea", "Syphilis and trichomoniasis"], "Vaccines are available against hepatitis B and the HPV types covered by the vaccine."],
];

const finalQuestionsByTopic = {
  digestion: [
    ["Which tube carries swallowed food from the throat to the stomach?", "Esophagus", ["Trachea", "Ureter", "Duodenum"], "Food passes through the pharynx and then down the esophagus to the stomach."],
    ["Which two gastric secretions work together to begin protein digestion?", "Hydrochloric acid and pepsinogen", ["Bile and insulin", "Salivary amylase and mucus", "Trypsin and glucagon"], "Parietal cells release hydrochloric acid and chief cells release pepsinogen. The acidic environment helps activate pepsinogen into pepsin."],
    ["Which three are the large accessory organs of digestion?", "Liver, gallbladder, and pancreas", ["Stomach, liver, and colon", "Pancreas, esophagus, and rectum", "Gallbladder, stomach, and duodenum"], "The liver makes bile, the gallbladder stores it, and the pancreas supplies digestive enzymes."],
    ["Which small organ under the liver stores a substance made by the liver, and what does it store?", "Gallbladder and bile", ["Pancreas and bile", "Gallbladder and insulin", "Stomach and pepsin"], "The gallbladder stores and concentrates bile made by the liver."],
    ["What is chewed food mixed with saliva called before it enters the stomach?", "Bolus", ["Chyme", "Bile", "Filtrate"], "The tongue shapes chewed food and saliva into a bolus for swallowing."],
    ["What is the same food called after it has mixed with gastric juices in the stomach?", "Chyme", ["Bolus", "Bile", "Glycogen"], "Chyme is the semifluid mixture that leaves the stomach for the small intestine."],
    ["Which accessory organ supplies most of the digestive enzymes used in the small intestine?", "Pancreas", ["Gallbladder", "Liver", "Spleen"], "The pancreas supplies digestive enzymes including amylase, lipase, and proteases."],
    ["Which structures increase intestinal surface area and contain blood capillaries and lacteals?", "Villi", ["Microvilli", "Rugae", "Gastric pits"], "Each villus contains capillaries that take up sugars and amino acids and a lacteal that takes up most absorbed long-chain fats."],
  ],
  excretory: [
    ["Which path does filtrate take at the very start of urine formation?", "Glomerulus, Bowman's capsule, proximal convoluted tubule", ["Glomerulus, renal pelvis, ureter", "Bowman's capsule, distal tubule, glomerulus", "Collecting duct, glomerulus, proximal tubule"], "Fluid is filtered from the glomerulus into Bowman's capsule and then flows into the proximal convoluted tubule."],
    ["Which U-shaped part of the nephron dips into the renal medulla?", "Loop of Henle", ["Bowman's capsule", "Proximal convoluted tubule", "Renal pelvis"], "The loop of Henle descends into the medulla and helps build the gradient for concentrating urine."],
    ["Which tubes carry urine from the kidneys to the bladder, and which single tube carries it out?", "Ureters, then urethra", ["Urethra, then ureters", "Renal arteries, then urethra", "Collecting ducts, then renal vein"], "Each kidney drains through a ureter. Urine exits the bladder through the urethra."],
    ["Which hormone helps you conserve water and can be suppressed by alcohol?", "Antidiuretic hormone (ADH)", ["Insulin", "Erythropoietin", "Atrial natriuretic peptide"], "ADH increases water reabsorption by the kidneys. Alcohol can suppress ADH release and increase urine output."],
    ["Which funnel-shaped structure in the middle of the kidney gathers urine before it enters the ureter?", "Renal pelvis", ["Renal cortex", "Glomerulus", "Bowman's capsule"], "Collecting ducts empty at the renal papillae into calyces, which drain into the renal pelvis."],
    ["Which structure filters fluid from the blood, and which structure catches it?", "Glomerulus and Bowman's capsule", ["Bowman's capsule and renal pelvis", "Renal pelvis and ureter", "Collecting duct and glomerulus"], "The glomerulus is a ball of capillaries. Bowman's capsule collects the filtrate."],
    ["After urine leaves a kidney, which tube does it enter, and which tube does it leave the body through?", "A ureter, then the urethra", ["The urethra, then a ureter", "A renal vein, then a ureter", "A ureter, then a collecting duct"], "Ureters lead to the bladder, which stores urine until it exits through the urethra."],
  ],
  blood: [
    ["Where are new blood cells formed in a healthy adult?", "Red bone marrow", ["Yellow bone marrow", "Thymus", "Gallbladder"], "Blood-forming stem cells in red marrow produce blood cells. Some cells mature elsewhere."],
  ],
  immunity: [
    ["Which lymphatic organ filters blood?", "Spleen", ["Thymus", "Tonsils", "Lymph node"], "The spleen monitors and filters blood. Lymph nodes primarily filter lymph."],
    ["B lymphocytes mature in bone marrow. Where do T lymphocytes mature?", "Thymus", ["Spleen", "Pancreas", "Gallbladder"], "T-cell precursors come from bone marrow and mature in the thymus."],
    ["How do you acquire natural active immunity and artificial active immunity, respectively?", "Through infection and through vaccination", ["Through vaccination and through infection", "Through inherited antibodies and through injected antibodies", "Through injected antibodies and through infection"], "Active immunity develops when your own immune system responds. Infection can produce it naturally, and vaccination can induce it artificially."],
    ["What are poisons secreted by some bacteria, such as C. diff, called?", "Exotoxins", ["Antibodies", "Antigens only", "Antibiotics"], "Exotoxins are toxins released by bacteria. C. diff produces toxins that can damage the intestinal lining."],
    ["What spreads the spirochete that causes Lyme disease?", "The bite of an infected tick", ["The bite of an infected mosquito", "The bite of an infected flea", "The bite of an infected louse"], "Lyme disease bacteria can spread through bites from infected blacklegged ticks."],
    ["Which human disease is caused by a protist?", "Malaria", ["Lyme disease", "Syphilis", "Influenza"], "Malaria is caused by Plasmodium, a protozoan parasite."],
  ],
  maleReproduction: [
    ["What are male gonads called?", "Testes", ["Prostate glands", "Seminal vesicles", "Epididymides"], "The testes make sperm and secrete testosterone."],
    ["What is the male gamete called?", "Sperm cell", ["Zygote", "Oocyte", "Sertoli cell"], "A sperm cell is the haploid male gamete."],
    ["Which three glands contribute fluids to semen?", "Seminal vesicles, prostate, and bulbourethral glands", ["Testes, epididymis, and prostate", "Seminal vesicles, testes, and pituitary", "Prostate, adrenal glands, and epididymis"], "These accessory glands add fluid to sperm, forming semen."],
  ],
  womanReproduction: [
    ["Where does an oocyte usually go after it leaves the ovary during ovulation?", "Into a uterine tube", ["Directly into the uterus", "Into the cervix", "Into the vagina"], "Fimbriae help guide the released oocyte into a uterine tube."],
    ["Where is the oocyte usually located when fertilization occurs?", "In a uterine tube", ["In the uterus", "In the cervix", "In the ovary"], "Fertilization usually occurs in the ampulla, the wider part of a uterine tube."],
    ["What portion of the uterus projects into the upper vagina?", "Cervix", ["Endometrium", "Fundus", "Fimbriae"], "The cervix is the lower, narrow portion of the uterus that opens into the vagina."],
  ],
  sexuallyTransmitted: [
    ["What kind of organism causes syphilis?", "A bacterium", ["A virus", "A yeast", "A protozoan"], "Syphilis is caused by Treponema pallidum, a spiral-shaped bacterium."],
    ["In traditional classroom classification, which kingdom includes the protozoan that causes trichomoniasis?", "Protista", ["Fungi", "Animalia", "Plantae"], "Trichomonas vaginalis is a single-celled protozoan parasite. Introductory courses traditionally group protozoa under Protista."],
  ],
};
const finalQuestions = Object.values(finalQuestionsByTopic).flat();

const sectionQuizLength = 10;
const modes = {
  random: { title: "Randomized Quiz", questions: () => [...tissues, ...nervous, ...endocrine, ...skin, ...musculoskeletal, ...respiratory, ...blood, ...pressure, ...heart, ...digestion, ...excretory, ...maleReproduction, ...womanReproduction, ...sexuallyTransmitted, ...finalQuestions] },
  finalQuiz: { title: "Final Quiz Questions", questions: () => finalQuestions },
  immunity: { title: "Lymphatic System & Immunity", questions: () => finalQuestionsByTopic.immunity },
  tissues: { title: "S-13 · Tissues", questions: () => tissues },
  nervous: { title: "S-14 · Nervous System", questions: () => nervous },
  endocrine: { title: "S-15 · Endocrine/Hormones", questions: () => endocrine },
  skin: { title: "S-16 · Skin", questions: () => skin },
  musculoskeletal: { title: "S-17 · Musculoskeletal System", questions: () => musculoskeletal },
  respiratory: { title: "S-18 · Respiratory/Breathing", questions: () => respiratory },
  blood: { title: "S-19 · Blood", questions: () => [...blood, ...finalQuestionsByTopic.blood] },
  pressure: { title: "S-20 · Blood Pressure", questions: () => pressure },
  heart: { title: "S-21 · Heart", questions: () => heart },
  digestion: { title: "S-22 · Digestion", questions: () => [...digestion, ...finalQuestionsByTopic.digestion] },
  excretory: { title: "S-23 · Excretory System", questions: () => [...excretory, ...finalQuestionsByTopic.excretory] },
  maleReproduction: { title: "S-24 · Male Reproductive System", questions: () => [...maleReproduction, ...finalQuestionsByTopic.maleReproduction] },
  womanReproduction: { title: "S-25 · Woman Reproductive System", questions: () => [...womanReproduction, ...finalQuestionsByTopic.womanReproduction] },
  sexuallyTransmitted: { title: "S-26 · Sexually Transmitted Diseases", questions: () => [...sexuallyTransmitted, ...finalQuestionsByTopic.sexuallyTransmitted] },
};

const elements = Object.fromEntries(
  Array.from(document.querySelectorAll("[id]"), (element) => [element.id, element])
);
let mode;
let questions;
let index;
let correct;
let streak;
let quizLength;

const statsKey = "finals-practice-stats";
let stats = { correct: 0, wrong: 0 };

function readStats() {
  try {
    const saved = JSON.parse(localStorage.getItem(statsKey));
    if (saved && Number.isSafeInteger(saved.correct) && saved.correct >= 0 &&
        Number.isSafeInteger(saved.wrong) && saved.wrong >= 0) {
      return saved;
    }
  } catch (error) {
    if (!(error instanceof SyntaxError)) {
      elements["stats-storage-message"].hidden = false;
      return stats;
    }
  }
  return { correct: 0, wrong: 0 };
}

function renderStats() {
  const answered = stats.correct + stats.wrong;
  const accuracy = answered ? Math.round(stats.correct / answered * 100) : 0;
  elements["stats-answered"].textContent = answered;
  elements["stats-correct"].textContent = stats.correct;
  elements["stats-wrong"].textContent = stats.wrong;
  elements["stats-accuracy"].textContent = `${accuracy}%`;
}

function recordAnswer(isCorrect) {
  if (elements["stats-storage-message"].hidden) stats = readStats();
  stats[isCorrect ? "correct" : "wrong"]++;
  try {
    localStorage.setItem(statsKey, JSON.stringify(stats));
    elements["stats-storage-message"].hidden = true;
  } catch {
    elements["stats-storage-message"].hidden = false;
  }
  renderStats();
}

function shuffle(items) {
  const copy = [...items];
  for (let end = copy.length - 1; end > 0; end--) {
    const pick = Math.floor(Math.random() * (end + 1));
    [copy[end], copy[pick]] = [copy[pick], copy[end]];
  }
  return copy;
}

function start(modeName, length = modeName === "finalQuiz" ? finalQuestions.length : sectionQuizLength) {
  mode = modeName;
  quizLength = length;
  questions = shuffle(modes[mode].questions()).slice(0, quizLength);
  index = 0;
  correct = 0;
  streak = 0;
  elements.home.hidden = true;
  elements["random-setup"].hidden = true;
  elements.quiz.hidden = false;
  elements.round.hidden = false;
  elements.results.hidden = true;
  elements["quiz-title"].textContent = modes[mode].title;
  showQuestion();
}

function showQuestion() {
  const [prompt, answer, distractors, explanation] = questions[index];
  elements.progress.max = questions.length;
  elements.progress.value = index + 1;
  elements["progress-label"].textContent = `Question ${index + 1} of ${questions.length}`;
  elements.prompt.textContent = prompt;
  elements.feedback.textContent = "";
  elements["streak-message"].textContent = "";
  elements.next.hidden = true;
  elements.next.textContent = index + 1 === questions.length ? "See results" : "Next question";

  const buttons = shuffle([answer, ...distractors]).map((option) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer";
    button.textContent = option;
    button.addEventListener("click", () => {
      if (button.disabled) return;
      const isCorrect = option === answer;
      correct += Number(isCorrect);
      streak = isCorrect ? streak + 1 : 0;
      for (const choice of buttons) {
        choice.disabled = true;
        if (choice.textContent === answer) choice.classList.add("correct");
      }
      recordAnswer(isCorrect);
      if (!isCorrect) button.classList.add("incorrect");
      const result = isCorrect ? "Correct!" : `Correct answer: ${answer}.`;
      elements.feedback.textContent = `${result} ${explanation}`;
      if (streak > 0 && streak % 5 === 0) {
        elements["streak-message"].textContent = `🔥 You're on fire! ${streak} correct in a row.`;
      }
      elements.next.hidden = false;
      elements.next.focus();
    });
    return button;
  });

  elements.answers.replaceChildren(...buttons);
  elements.prompt.focus();
}

stats = readStats();
renderStats();
window.addEventListener("storage", (event) => {
  if ((event.key === statsKey || event.key === null) && elements["stats-storage-message"].hidden) {
    stats = readStats();
    renderStats();
  }
});

for (const name of Object.keys(modes)) {
  if (name !== "random") elements[name].addEventListener("click", () => start(name));
}

elements.random.addEventListener("click", () => {
  elements.home.hidden = true;
  elements["random-setup"].hidden = false;
  elements["random-setup-title"].focus();
});
for (const button of document.querySelectorAll("[data-question-count]")) {
  button.addEventListener("click", () => start("random", Number(button.dataset.questionCount)));
}
elements["random-back"].addEventListener("click", () => {
  elements["random-setup"].hidden = true;
  elements.home.hidden = false;
  elements.random.focus();
});

const webSwing = document.querySelector(".web-swing");
webSwing.addEventListener("click", () => {
  webSwing.classList.add("is-resetting");
  webSwing.getBoundingClientRect();
  webSwing.classList.remove("is-resetting");
});

elements.retry.addEventListener("click", () => start(mode, quizLength));
elements.back.addEventListener("click", () => {
  elements.quiz.hidden = true;
  elements.home.hidden = false;
  elements[mode].focus();
});
elements.next.addEventListener("click", () => {
  index++;
  if (index < questions.length) {
    showQuestion();
    return;
  }

  elements.round.hidden = true;
  elements.results.hidden = false;
  elements.score.textContent = `${correct} out of ${questions.length} correct`;
  elements["score-detail"].textContent = `Score: ${Math.round(correct / questions.length * 100)}%`;
  elements.score.focus();
});
