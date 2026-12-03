// Comprehensive Multi-Scale Anatomical, Histological (Tissue), and Biochemical (Molecular) Dataset
window.EYEBALL_ANATOMY = {
  scaleMeta: {
    macro: {
      id: "macro",
      index: 0,
      label: "01 • Macro Organ",
      shortLabel: "Macro Eye",
      scaleRange: "24.2 mm Globe",
      magnification: "1× – 12×",
      badgeColor: "#38bdf8",
      hint: "Move cursor to inspect ocular structures • Scroll in or click Dive to enter Tissue Architecture"
    },
    tissue: {
      id: "tissue",
      index: 1,
      label: "02 • Tissue & Cellular",
      shortLabel: "Tissue Level",
      scaleRange: "10 – 250 µm",
      magnification: "400× – 1,200×",
      badgeColor: "#a78bfa",
      hint: "Hover individual cell layers & micro-vessels • Scroll in further for Molecular / Nanoscale"
    },
    molecular: {
      id: "molecular",
      index: 2,
      label: "03 • Molecular & Nanoscale",
      shortLabel: "Molecular Level",
      scaleRange: "0.5 – 25 nm",
      magnification: "1,500,000×",
      badgeColor: "#34d399",
      hint: "Inspect proteins, helices, chromophores & ion channels • Scroll out to return to Tissue"
    }
  },

  groups: [
    { id: "fibrous", name: "Fibrous Tunic (Outer Coat)" },
    { id: "uvea", name: "Vascular Uvea (Middle Coat)" },
    { id: "refractive", name: "Refractive Media & Chambers" },
    { id: "neural", name: "Neural Tunic (Inner Coat)" },
    { id: "accessory", name: "Neural Output & Motility" }
  ],

  structures: {
    cornea: {
      id: "cornea",
      name: "Cornea",
      latin: "Tunica fibrosa cornea",
      group: "fibrous",
      color: "#38bdf8",
      emissiveHex: 0x0ea5e9,
      metrics: [
        { label: "Refractive Power", value: "About two-thirds of the eye's focusing power" },
        { label: "Index (IOR)", value: "1.376" },
        { label: "Central Thickness", value: "520 – 550 µm" },
        { label: "Vascularity", value: "Avascular (tear O₂)" }
      ],
      macroSummary:
        "The transparent, dome-shaped anterior window of the eye. Despite being under 0.55 mm thick centrally, its steep air–tear–tissue curvature provides roughly two-thirds of the eye's total focusing power.",
      clinicalNote:
        "Transparency requires strict dehydration by endothelial ion pumps and nanometer-uniform collagen lattice spacing.",
      focusTarget: [0.0, 0.0, 0.98],
      cameraPos: [1.55, 0.65, 2.55],
      explodeOffset: [0, 0, 1.05],

      tissue: {
        title: "5-Layer Stratified Corneal Histology",
        scaleBar: "80 µm",
        subtitle: "Epithelium • Bowman's • Orthogonal Stroma • Descemet's • Endothelium",
        summary:
          "Five distinct histological strata work together as a living optical lens. Nearly 90% of the thickness is the Stroma, composed of ~200 flattened collagen lamellae stacked at orthogonal angles with interspersed stellate keratocytes.",
        substructures: [
          {
            id: "cornea_epi",
            name: "Stratified Squamous Epithelium",
            role: "5–7 cell layers • Rapid regeneration (7 days)",
            detail: "Non-keratinized surface cells anchored by tight junctions (zonula occludens) and microvilli that stabilize the precorneal tear film and block pathogens.",
            color: "#f472b6"
          },
          {
            id: "bowman",
            name: "Bowman's Layer",
            role: "Acellular condensed collagen sheet (8–14 µm)",
            detail: "Tough anterior basement zone of randomly woven Type I & V collagen fibrils protecting the underlying stroma from mechanical trauma.",
            color: "#fbbf24"
          },
          {
            id: "stroma_lamellae",
            name: "Orthogonal Stromal Lamellae",
            role: "200+ orthogonally ply-stacked fibril ribbons",
            detail: "Regularly spaced collagen fibrils arranged like optical diffraction gratings so scattered light undergoes destructive interference in all non-forward directions.",
            color: "#38bdf8"
          },
          {
            id: "keratocyte",
            name: "Corneal Keratocytes",
            role: "Quiescent dendritic stromal cells",
            detail: "Flattened mesenchymal cells containing corneal 'crystallin' proteins (ALDH3A1) to match the refractive index of surrounding matrix.",
            color: "#c084fc"
          },
          {
            id: "endothelium",
            name: "Descemet's & Hexagonal Endothelium",
            role: "Active Na⁺/K⁺-ATPase fluid pump monolayer",
            detail: "Non-dividing hexagonal monolayer continuously pumping excess water out of the stroma into the anterior chamber to maintain deturgescence (clarity).",
            color: "#34d399"
          }
        ]
      },

      molecular: {
        title: "Type I/V Collagen Lattice & Keratan Sulfate Proteoglycans",
        scaleBar: "15 nm",
        pathway: "Destructive Interference Criterion: Fibril Diameter ~31 nm • Center Spacing ~62 nm (< λ/2)",
        summary:
          "At the molecular level, corneal transparency emerges from heterotypic Type I + Type V collagen triple helices tethered at exact ~62 nm intervals by horseshoe-shaped Lumican and Keratocan proteoglycan bridges.",
        substructures: [
          {
            id: "col1_5_helix",
            name: "Type I / Type V Collagen Triple Helix",
            role: "Right-handed supercoil of three α-chains (Gly-X-Y)",
            detail: "Co-assembly of Type V (~15%) with Type I (~85%) sterically limits fibril diameter to a narrow 31 nm so light waves are never scattered.",
            color: "#38bdf8"
          },
          {
            id: "lumican_core",
            name: "Lumican & Keratocan (SLRP Core)",
            role: "Leucine-rich repeat horseshoe protein",
            detail: "Clamps onto specific gap zones of collagen triple helices to prevent lateral fibril fusion.",
            color: "#f59e0b"
          },
          {
            id: "ks_gag",
            name: "Keratan Sulfate GAG Chains",
            role: "Sulfated poly-N-acetyllactosamine spacer bridges",
            detail: "Negatively charged glycosaminoglycan chains bind structured water shells, enforcing uniform 62 nm osmotic spacing between neighbor fibrils.",
            color: "#ec4899"
          }
        ]
      }
    },

    sclera: {
      id: "sclera",
      name: "Sclera",
      latin: "Tunica fibrosa sclera",
      group: "fibrous",
      color: "#e2e8f0",
      emissiveHex: 0x64748b,
      metrics: [
        { label: "Thickness", value: "0.4 mm (equator) – 1.0 mm (posterior)" },
        { label: "Optical State", value: "Opaque (Mie Scattering)" },
        { label: "Dry Weight", value: "~75% Type I Collagen" },
        { label: "IOP Support", value: "10 – 21 mmHg tension" }
      ],
      macroSummary:
        "The dense, viscoelastic fibrous 'white of the eye' enclosing the posterior five-sixths of the globe. It maintains ocular shape against intraocular pressure and anchors the six extraocular muscles.",
      clinicalNote:
        "Continuous with the cornea at the limbus and the dural sheath of the optic nerve posteriorly; thins in high axial myopia.",
      focusTarget: [-0.88, 0.45, -0.35],
      cameraPos: [-2.45, 1.15, 1.65],
      explodeOffset: [-0.45, 0.25, -0.35],

      tissue: {
        title: "Dense Irregular Connective Tissue & Episclera",
        scaleBar: "100 µm",
        subtitle: "Interlaced Collagen Bundles • Elastin Fibers • Episcleral Plexus",
        summary:
          "Unlike the cornea's orderly crystal-like lamellae, scleral collagen bundles vary widely in diameter (25–300 nm) and weave in criss-crossing oblique mats—strongly scattering all visible wavelengths to appear brilliant white.",
        substructures: [
          {
            id: "sclera_bundles",
            name: "Interwoven Scleral Collagen Bundles",
            role: "Polydisperse criss-crossing fiber ribbons",
            detail: "Multi-directional weave resists biaxial tensile stress from intraocular pressure surges and rapid saccadic muscle pulls.",
            color: "#e2e8f0"
          },
          {
            id: "episclera_vessel",
            name: "Episcleral Microvascular Capillary",
            role: "Superficial nutrient & immune supply",
            detail: "Delicate vascular network on the outer scleral surface supplying oxygen to the otherwise largely avascular stroma.",
            color: "#ef4444"
          },
          {
            id: "sclera_fibroblast",
            name: "Scleral Fibroblast (Sclerocyte)",
            role: "Extracellular matrix remodeling cell",
            detail: "Mechanosensitive spindle cells regulating collagen turnover and matrix metalloproteinases (MMPs) in response to visual focus cues.",
            color: "#a78bfa"
          },
          {
            id: "elastin_net",
            name: "Elastic Microfibril Network",
            role: "Reversible recoil fibers (~2% dry weight)",
            detail: "Concentrated near muscle insertions and the peripapillary ring to absorb biomechanical shock.",
            color: "#fbbf24"
          }
        ]
      },

      molecular: {
        title: "Cross-Linked Type I Collagen & Pyridinoline Bridges",
        scaleBar: "4 nm",
        pathway: "Lysyl Oxidase (LOX) → Hydroxylysyl Pyridinoline Trivalent Covalent Cross-Link",
        summary:
          "Scleral biomechanical rigidity arises from thick Type I collagen triple helices locked in quarter-staggered D-periodic (67 nm) arrays by trivalent hydroxylysyl pyridinoline cross-links and Decorin proteoglycans.",
        substructures: [
          {
            id: "sclera_tropocollagen",
            name: "Quarter-Staggered Tropocollagen (α1₂α2)",
            role: "300 nm rod • Glycine every 3rd residue",
            detail: "Steric proline and hydroxyproline rings lock three polypeptide chains into a high-tensile superhelix stronger than steel by weight.",
            color: "#f1f5f9"
          },
          {
            id: "pyridinoline_link",
            name: "Hydroxylysyl Pyridinoline Cross-Link",
            role: "Covalent trivalent intermolecular bridge",
            detail: "Enzymatically forged by lysyl oxidase between telopeptide and helical hydroxylysines to prevent fibril slippage.",
            color: "#f97316"
          },
          {
            id: "decorin_clamp",
            name: "Decorin & Dermatan Sulfate",
            role: "Fibril surface regulator",
            detail: "Permits thick heterogeneous fibril diameters (up to 300 nm), creating refractive inhomogeneities that scatter white light.",
            color: "#2dd4bf"
          }
        ]
      }
    },

    iris: {
      id: "iris",
      name: "Iris & Pupil",
      latin: "Iris • Pupilla",
      group: "uvea",
      color: "#14b8a6",
      emissiveHex: 0x0d9488,
      metrics: [
        { label: "Pupil Aperture", value: "2.0 mm (bright) – 8.0 mm (dark)" },
        { label: "Light Modulation", value: "16× retinal illuminance range" },
        { label: "Muscle Control", value: "Parasympathetic (CN III) / Sympathetic" },
        { label: "Diameter", value: "~12.0 mm" }
      ],
      macroSummary:
        "The pigmented contractile diaphragm suspended between the cornea and lens within the aqueous humor. Its central aperture—the pupil—dynamically adjusts diameter to regulate retinal light flux and depth of focus.",
      clinicalNote:
        "Eye color is determined by stromal melanin concentration and Rayleigh/Tyndall scattering—blue irises contain virtually no blue pigment.",
      focusTarget: [0.0, 0.15, 0.86],
      cameraPos: [0.95, 0.45, 2.35],
      explodeOffset: [0, 0, 0.62],

      tissue: {
        title: "Iris Stroma, Melanocytes & Antagonistic Smooth Muscles",
        scaleBar: "60 µm",
        subtitle: "Trabecular Stroma • Sphincter Pupillae • Dilator Myoepithelium • Pigmented Epithelium",
        summary:
          "A spongy vascular stroma laced with melanocytes sits anterior to two antagonistic smooth muscle systems: a concentric sphincter ring near the pupil margin and radial dilator processes along the posterior bilayer.",
        substructures: [
          {
            id: "sphincter_muscle",
            name: "Sphincter Pupillae Smooth Muscle",
            role: "Circumferential ring • Miosis (constriction)",
            detail: "Innervated by parasympathetic postganglionic fibers (CN III via ciliary ganglion) releasing acetylcholine in bright light.",
            color: "#fb7185"
          },
          {
            id: "dilator_muscle",
            name: "Dilator Pupillae Myoepithelium",
            role: "Radial contractile spokes • Mydriasis (dilation)",
            detail: "Neuroectoderm-derived smooth muscle processes driven by α1-adrenergic sympathetic stimulation in dim light.",
            color: "#f97316"
          },
          {
            id: "iris_melanocyte",
            name: "Stromal Melanocytes & Melanosomes",
            role: "Eye color & stray light absorption",
            detail: "High eumelanin density yields brown eyes; low stromal melanin allows collagen fibers to scatter short blue wavelengths back out.",
            color: "#b45309"
          },
          {
            id: "iris_pe",
            name: "Double-Layered Posterior Pigment Epithelium",
            role: "Light-tight optical baffle",
            detail: "Heavily packed with pitch-black melanosomes on the back of the iris so light can enter the eye exclusively through the pupil.",
            color: "#475569"
          }
        ]
      },

      molecular: {
        title: "Eumelanin Supramolecular Stacks & M3 Receptor Signaling",
        scaleBar: "2.5 nm",
        pathway: "ACh → M3 Muscarinic GPCR → IP₃/Ca²⁺ → Calmodulin-MLCK → Smooth Muscle Miosis",
        summary:
          "Broadband photon absorption in the iris relies on π-stacked oligomers of 5,6-dihydroxyindole (DHI) eumelanin, while pupillary constriction is triggered at the membrane by acetylcholine binding M3 muscarinic GPCRs.",
        substructures: [
          {
            id: "eumelanin_stack",
            name: "Eumelanin π-Stacked Oligomer Sheets",
            role: "Indole-5,6-quinone broadband chromophore",
            detail: "3.4 Å π–π stacked heteropolymer rings dissipate absorbed UV and visible photon energy into harmless picosecond heat.",
            color: "#d97706"
          },
          {
            id: "m3_receptor",
            name: "M3 Muscarinic Acetylcholine Receptor",
            role: "Gq-coupled 7-TM transmembrane protein",
            detail: "Binds synaptic acetylcholine on sphincter muscle membranes, mobilizing intracellular Ca²⁺ stores within milliseconds.",
            color: "#2dd4bf"
          },
          {
            id: "ach_ligand",
            name: "Acetylcholine & Ca²⁺-Calmodulin",
            role: "Neurotransmitter & contractile trigger",
            detail: "Activates myosin light-chain kinase (MLCK) to phosphorylate smooth-muscle myosin and constrict the pupil.",
            color: "#f43f5e"
          }
        ]
      }
    },

    lens: {
      id: "lens",
      name: "Crystalline Lens",
      latin: "Lens crystallina",
      group: "refractive",
      color: "#bae6fd",
      emissiveHex: 0x38bdf8,
      metrics: [
        { label: "Focus range", value: "Relaxed (far) to accommodated (near)" },
        { label: "Gradient IOR", value: "1.386 (cortex) – 1.406 (nucleus)" },
        { label: "Protein Content", value: "60% wet weight (highest in body)" },
        { label: "Dimensions", value: "9.5 mm eq. × 4.0 mm axial" }
      ],
      macroSummary:
        "An avascular, transparent, biconvex biological zoom lens suspended behind the iris. By altering its surface curvature during accommodation, it brings objects from infinity down to reading distance into crisp retinal focus.",
      clinicalNote:
        "Central nuclear lens fibers are formed during embryonic life and never replaced; age-related stiffening causes presbyopia, while protein aggregation causes cataracts.",
      focusTarget: [0.0, 0.0, 0.56],
      cameraPos: [1.35, 0.55, 1.85],
      explodeOffset: [0, 0, 0.28],

      tissue: {
        title: "Hexagonal Anucleate Lens Fiber Array & Capsule",
        scaleBar: "25 µm",
        subtitle: "Elastic Capsule • Anterior Epithelium • Interlocking Hexagonal Fiber Ribbons",
        summary:
          "To eliminate light-scattering organelles, differentiating equatorial lens cells degrade their own nuclei, mitochondria, and ER—packing into thousands of concentric hexagonal ribbon fibers locked by ball-and-socket junctions.",
        substructures: [
          {
            id: "lens_capsule",
            name: "Type IV Collagen Lens Capsule",
            role: "Thickest basement membrane in the human body",
            detail: "Viscoelastic outer envelope (~14 µm anteriorly) whose natural elasticity molds the lens into a steeper sphere during near accommodation.",
            color: "#7dd3fc"
          },
          {
            id: "hex_fibers",
            name: "Anucleate Hexagonal Lens Fiber Cells",
            role: "Organelle-free optical waveguide ribbons (2 × 10 µm)",
            detail: "Crystalline-packed hexagonal cross-section eliminates extracellular air/fluid gaps smaller than the wavelength of light.",
            color: "#38bdf8"
          },
          {
            id: "ball_socket",
            name: "Ball-and-Socket & Aquaporin-0 Junctions",
            role: "Mechanical interlock & microcirculation",
            detail: "Lateral membrane interdigitations coated with MIP/Aquaporin-0 tetramers prevent fiber sliding during accommodation.",
            color: "#fbbf24"
          },
          {
            id: "ant_lens_epi",
            name: "Anterior Cuboidal Lens Epithelium",
            role: "Metabolic pump & lifelong stem zone",
            detail: "Single anterior sheet maintaining ion/antioxidant (glutathione) homeostasis for the metabolically silent deeper fibers.",
            color: "#f472b6"
          }
        ]
      },

      molecular: {
        title: "α-Crystallin Chaperone Holdase & β/γ-Crystallin Greek Keys",
        scaleBar: "8 nm",
        pathway: "Short-Range Liquid-Like Order (450 mg/mL Crystallins) → High IOR Without Scattering",
        summary:
          "Because lens core proteins must survive 80+ years without turnover, α-crystallin acts as a molecular chaperone cage capturing unfolding proteins, while β/γ-crystallins fold into ultra-stable double Greek-key β-barrels.",
        substructures: [
          {
            id: "alpha_crystallin",
            name: "αA/αB-Crystallin Oligomeric Chaperone",
            role: "24–32 subunit small heat-shock complex (~650 kDa)",
            detail: "Binds partially denatured proteins via hydrophobic patches without consuming ATP, preventing light-scattering cataract aggregates.",
            color: "#38bdf8"
          },
          {
            id: "gamma_crystallin",
            name: "γ-Crystallin Double Greek-Key Monomer",
            role: "High-refractive aromatic-rich protein (21 kDa)",
            detail: "Dense clusters of tyrosine, tryptophan, and cysteine residues raise molecular polarizability to achieve IOR = 1.406.",
            color: "#a78bfa"
          },
          {
            id: "glutathione_shield",
            name: "Glutathione (GSH) Redox Buffer",
            role: "Thiol antioxidant tripeptide",
            detail: "Prevents disulfide cross-linking of crystallin cysteines under decades of UV exposure.",
            color: "#34d399"
          }
        ]
      }
    },

    ciliary: {
      id: "ciliary",
      name: "Ciliary Body & Zonules",
      latin: "Corpus ciliare • Zonula ciliaris",
      group: "uvea",
      color: "#f43f5e",
      emissiveHex: 0xe11d48,
      metrics: [
        { label: "Ciliary Processes", value: "~70–80 radial pleated folds" },
        { label: "Aqueous Output", value: "2.5 µL/min continual secretion" },
        { label: "Zonule Fibers", value: "Suspensory ligaments of Zinn" },
        { label: "Accommodation", value: "Contraction slackens zonule tension" }
      ],
      macroSummary:
        "A muscular and secretory ring encircling the lens equator. Its ciliary muscle drives dynamic lens accommodation, while its pleated ciliary processes secrete clear aqueous humor and anchor the delicate zonular fibers.",
      clinicalNote:
        "The ciliary muscle changes lens shape for near focus. The ciliary processes form the aqueous humour that fills the chambers in front of the lens.",
      focusTarget: [0.0, 0.75, 0.60],
      cameraPos: [1.35, 1.15, 1.65],
      explodeOffset: [0, 0.35, 0.42],

      tissue: {
        title: "Ciliary Processes, Bilayer Epithelium & Smooth Muscle",
        scaleBar: "75 µm",
        subtitle: "Non-Pigmented/Pigmented Bilayer • Fenestrated Capillaries • Brücke's Muscle",
        summary:
          "Each ciliary process contains a core of leaky fenestrated capillaries enclosed by an apex-to-apex epithelial bilayer (blood–aqueous barrier) that actively pumps ions and water into the posterior chamber.",
        substructures: [
          {
            id: "npce_layer",
            name: "Non-Pigmented Ciliary Epithelium (NPCE)",
            role: "Blood–aqueous barrier & aqueous secretion",
            detail: "Inner layer joined by tight junctions; secretes aqueous humor and synthesizes fibrillin zonular fibers.",
            color: "#38bdf8"
          },
          {
            id: "pce_layer",
            name: "Pigmented Ciliary Epithelium (PCE)",
            role: "Solute uptake & gap-junction syncytium",
            detail: "Coupled to the NPCE via dense connexin-43 gap junctions to shuttle ions from stromal plasma.",
            color: "#a855f7"
          },
          {
            id: "ciliary_muscle",
            name: "Ciliary Smooth Muscle (Longitudinal/Circular)",
            role: "Sphincter-like accommodation motor",
            detail: "When contracted, moves the ciliary ring forward and inward, releasing tension on zonules so the lens rounds up.",
            color: "#fb7185"
          },
          {
            id: "zonule_bundle",
            name: "Zonule of Zinn Microfibril Bundle",
            role: "1–2 µm acellular elastic guy-wires",
            detail: "Transmits radial resting tension from the pars plana/plicata directly onto the equatorial lens capsule.",
            color: "#fde047"
          }
        ]
      },

      molecular: {
        title: "Fibrillin-1 Beads-on-a-String & Na⁺/K⁺-ATPase Aqueous Pump",
        scaleBar: "12 nm",
        pathway: "3 Na⁺ (out) / 2 K⁺ (in) + Carbonic Anhydrase + Aquaporin-1 → Osmotic Aqueous Flow",
        summary:
          "Zonular cables are polymers of calcium-stabilized Fibrillin-1 glycoproteins (defective in Marfan syndrome / ectopia lentis), while aqueous humor production is powered by transmembrane Na⁺/K⁺-ATPase and Aquaporin-1.",
        substructures: [
          {
            id: "fibrillin_chain",
            name: "Fibrillin-1 cbEGF Microfibril",
            role: "56 nm periodic 'beads-on-a-string' elastic polymer",
            detail: "43 calcium-binding EGF-like domains confer reversible spring elasticity across millions of accommodation cycles.",
            color: "#fde047"
          },
          {
            id: "nak_atpase",
            name: "α/β Na⁺/K⁺-ATPase Ion Pump",
            role: "Primary active electrogenic transporter",
            detail: "Hydrolyzes ATP on the basolateral NPCE membrane to establish the osmotic gradient driving aqueous secretion.",
            color: "#f43f5e"
          },
          {
            id: "aquaporin1",
            name: "Aquaporin-1 (AQP1) Tetramer",
            role: "Selective water channel (~3×10⁹ H₂O/s)",
            detail: "Hourglass transmembrane pore with NPA motifs allowing rapid single-file water flux without leaking protons.",
            color: "#38bdf8"
          }
        ]
      }
    },

    vitreous: {
      id: "vitreous",
      name: "Vitreous Humor",
      latin: "Corpus vitreum",
      group: "refractive",
      color: "#67e8f9",
      emissiveHex: 0x06b6d4,
      metrics: [
        { label: "Globe Volume", value: "~4.0 mL (80% of eyeball)" },
        { label: "Composition", value: "98.5 – 99% Water" },
        { label: "Index (IOR)", value: "1.336" },
        { label: "Ascorbate", value: "10–20× plasma (O₂ scrubber)" }
      ],
      macroSummary:
        "A crystal-clear viscoelastic hydrogel filling the posterior cavity between the lens and retina. Beyond transmitting light, it cushions retinal tissues during rapid eye movements and consumes stray molecular oxygen via high vitamin C.",
      clinicalNote:
        "With age, hyaluronan separates from collagen fibrils and the gel liquefies (synchysis). Collagen fibrils can then clump.",
      focusTarget: [0.0, -0.32, -0.15],
      cameraPos: [1.75, 0.35, 1.55],
      explodeOffset: [0, -0.35, 0],

      tissue: {
        title: "Ultra-Dilute Collagen–Hyaluronan Hydrogel & Hyalocytes",
        scaleBar: "40 µm",
        subtitle: "Nanofibril Scaffold • Hydrated GAG Mesh • Cortical Hyalocytes of Balazs",
        summary:
          "An extraordinary biological gel that stays rigid despite being 99% water: slender 12 nm collagen fibrils form a tensioned 3D scaffold inflated by giant coiled hyaluronic acid domains and patrolled by sparse cortical hyalocytes.",
        substructures: [
          {
            id: "vitreous_fibrils",
            name: "Vitreous Type II/IX/XI Collagen Strands",
            role: "Ultra-thin (~12–15 nm) non-scattering scaffold",
            detail: "So thin and widely spaced that incident light passes straight through without Rayleigh back-scatter.",
            color: "#67e8f9"
          },
          {
            id: "hyalocyte",
            name: "Hyalocyte of Balazs",
            role: "Resident macrophage-like hyaluronan producer",
            detail: "Located in the peripheral vitreous cortex; synthesizes glycosaminoglycans and maintains immunological privilege.",
            color: "#c084fc"
          },
          {
            id: "gag_domain",
            name: "Hydrated Hyaluronan Gel Domains",
            role: "Viscoelastic shock-absorbing water cages",
            detail: "Swollen polyanionic coils keep neighbor collagen fibrils separated so they cannot clump into visible floaters.",
            color: "#34d399"
          }
        ]
      },

      molecular: {
        title: "Hyaluronan Polymer Coils, Type IX Proteoglycan & Ascorbate",
        scaleBar: "6 nm",
        pathway: "[D-Glucuronic Acid – β(1→3) – GlcNAc]ₙ + H₂O Shell + Ascorbate O₂ Trap",
        summary:
          "Linear chains of Hyaluronic Acid (up to 4 million Daltons!) bind thousands of structured water molecules via carboxylate hydrogen bonds, while chondroitin-sulfate chains of Type IX collagen coat Type II cores.",
        substructures: [
          {
            id: "ha_polymer",
            name: "Hyaluronan (Hyaluronic Acid) Ribbon",
            role: "High-MW anionic disaccharide polymer",
            detail: "Repeating glucuronic acid + N-acetylglucosamine units create immense hydrodynamic volume and non-Newtonian damping.",
            color: "#2dd4bf"
          },
          {
            id: "col2_9_hybrid",
            name: "Type II / IX / XI Hybrid Collagen Fibril",
            role: "Shielded heterotypic structural core",
            detail: "Surface Type IX chondroitin sulfate side-chains sterically prevent fibril aggregation; loss with age produces floaters.",
            color: "#38bdf8"
          },
          {
            id: "ascorbate_mol",
            name: "L-Ascorbate (Vitamin C) Antioxidant",
            role: "2 mM oxygen scavenger",
            detail: "Consumes diffusing O₂ in the presence of light, protecting the anterior crystalline lens from oxidative cataract.",
            color: "#facc15"
          }
        ]
      }
    },

    retina: {
      id: "retina",
      name: "Neural Retina",
      latin: "Tunica interna neurosensoria",
      group: "neural",
      color: "#fb923c",
      emissiveHex: 0xf97316,
      metrics: [
        { label: "Photoreceptors", value: "~120M Rods + ~6M Cones" },
        { label: "Thickness", value: "100 µm (ora) – 320 µm (perifovea)" },
        { label: "Sensitivity", value: "Single-photon detection (Rods)" },
        { label: "Origin", value: "Central Nervous System outgrowth" }
      ],
      macroSummary:
        "A ten-layered sheet of central nervous system tissue lining the inner posterior eye. It converts incoming photons into graded electrochemical signals and performs parallel edge, motion, and color preprocessing before brain transmission.",
      clinicalNote:
        "Counterintuitively 'inverted' in vertebrates: light traverses transparent ganglion and bipolar interneurons before striking rods and cones against the RPE.",
      focusTarget: [-0.45, -0.35, -0.82],
      cameraPos: [0.85, 0.45, 1.35],
      explodeOffset: [0.22, -0.15, -0.22],

      tissue: {
        title: "10-Layer Inverted Neural Retinal Circuitry",
        scaleBar: "45 µm",
        subtitle: "RPE • Rods & Cones • Bipolar & Horizontal Interneurons • Retinal Ganglion Cells",
        summary:
          "Photons travel downward through transparent ganglion and bipolar layers to reach stacked membranous discs in Rod and Cone outer segments, while the underlying Retinal Pigment Epithelium (RPE) recycles visual retinoids.",
        substructures: [
          {
            id: "rod_cell",
            name: "Rod Photoreceptor (~120 Million)",
            role: "Scotopic (dim-light) single-photon sensor",
            detail: "Cylindrical outer segment packed with ~1,000 free-floating lipid discs dense with rhodopsin (λmax ≈ 498 nm).",
            color: "#60a5fa"
          },
          {
            id: "cone_cell",
            name: "Cone Photoreceptor (~6 Million)",
            role: "Photopic (daylight) trichromatic color & fast kinetics",
            detail: "Tapered outer segment of continuous membrane infoldings expressing L (564 nm), M (534 nm), or S (420 nm) cone opsins.",
            color: "#fbbf24"
          },
          {
            id: "rpe_monolayer",
            name: "Retinal Pigment Epithelium (RPE)",
            role: "Visual cycle retinoid isomerization & disc phagocytosis",
            detail: "Hexagonal pigmented monolayer absorbing stray photons and daily digesting shed photoreceptor outer-segment tips.",
            color: "#78350f"
          },
          {
            id: "bipolar_cell",
            name: "ON / OFF Bipolar & Horizontal Interneurons",
            role: "Center-surround contrast computation",
            detail: "Splits photoreceptor glutamate signals into parallel ON (light increment) and OFF (light decrement) channels.",
            color: "#a78bfa"
          },
          {
            id: "rgc_neuron",
            name: "Retinal Ganglion Cell (RGC)",
            role: "Action potential spike encoder to brain",
            detail: "Converts graded retinal potentials into digital all-or-none spikes traveling down the optic nerve fiber layer.",
            color: "#fb7185"
          }
        ]
      },

      molecular: {
        title: "Rhodopsin GPCR, 11-cis-Retinal Isomerization & Transducin",
        scaleBar: "3.5 nm",
        pathway: "Photon (hν) + 11-cis-Retinal (200 fs) → all-trans-Retinal → Metarhodopsin II → ~500 Transducins → PDE6 → cGMP↓",
        summary:
          "Human vision begins with one of nature's fastest photochemical reactions: within 200 femtoseconds of absorbing a single photon, 11-cis-retinal straightens into all-trans-retinal inside Rhodopsin's 7-helix pocket, launching a massive G-protein cascade.",
        substructures: [
          {
            id: "rhodopsin_7tm",
            name: "Rhodopsin 7-Transmembrane α-Helix Bundle",
            role: "Class A GPCR embedded in disc lipid bilayer",
            detail: "Seven transmembrane helices form a tuned dielectric pocket shifting retinal's absorption peak to 498 nm blue-green.",
            color: "#c084fc"
          },
          {
            id: "retinal_chromophore",
            name: "11-cis → all-trans-Retinal (Vitamin A Aldehyde)",
            role: "Protonated Schiff base on Lys296 • Photon switch",
            detail: "Bent C11=C12 double bond snaps straight upon photon capture, physically pushing Helix VI outward.",
            color: "#facc15"
          },
          {
            id: "transducin_gt",
            name: "Transducin (Gαtβγ) Heterotrimer",
            role: "500× enzymatic signal amplifier",
            detail: "Exchanges GDP for GTP on activated Metarhodopsin II, releasing Gαt-GTP to activate cGMP phosphodiesterase.",
            color: "#34d399"
          },
          {
            id: "disc_bilayer",
            name: "DHA-Rich Photoreceptor Disc Membrane",
            role: "Ultra-fluid ω-3 (22:6) phospholipid bilayer",
            detail: "Rich in docosahexaenoic acid (DHA) chains that give rhodopsin near-liquid lateral diffusion and conformational freedom.",
            color: "#38bdf8"
          }
        ]
      }
    },

    fovea: {
      id: "fovea",
      name: "Macula & Fovea Centralis",
      latin: "Macula lutea • Foveola",
      group: "neural",
      color: "#f59e0b",
      emissiveHex: 0xd97706,
      metrics: [
        { label: "Visual Acuity", value: "20/20 (1 arcminute resolution)" },
        { label: "Cone Density", value: "~199,000 cones / mm²" },
        { label: "Foveola Diameter", value: "0.35 mm (rod-free & avascular)" },
        { label: "Cortical Share", value: "~50% of Primary Visual Cortex (V1)" }
      ],
      macroSummary:
        "A specialized 5.5 mm xanthophyll-pigmented oval at the exact optical center of the retina, centered on the 1.5 mm Fovea Centralis. It mediates reading, facial recognition, and crisp trichromatic color vision.",
      clinicalNote:
        "Contains the Foveal Avascular Zone (FAZ)—devoid of blood vessels and rods—relying entirely on underlying choriocapillaris diffusion; affected in age-related macular degeneration (AMD).",
      focusTarget: [-0.14, -0.02, -1.02],
      cameraPos: [0.42, 0.22, 0.72],
      explodeOffset: [-0.08, 0, -0.42],

      tissue: {
        title: "Foveal Pit Architecture & Trichromatic Cone Mosaic",
        scaleBar: "30 µm",
        subtitle: "Swept-Aside Henle Fibers • Rod-Free Foveola • L/M/S Hexagonal Cone Array",
        summary:
          "To eliminate every trace of inner-retinal light scattering, bipolar and ganglion cell bodies are displaced laterally via oblique Henle fibers—exposing a ultra-slender, hexagonal L/M/S cone carpet directly to focused light.",
        substructures: [
          {
            id: "l_cone",
            name: "L-Cones (Long-Wavelength / 'Red', 564 nm)",
            role: "High-acuity luminance & red-orange channel",
            detail: "Slender elongated foveal cones wired 1-to-1 to private midget ON and OFF bipolar/ganglion pathways.",
            color: "#ef4444"
          },
          {
            id: "m_cone",
            name: "M-Cones (Medium-Wavelength / 'Green', 534 nm)",
            role: "Red–green opponent chromatic acuity",
            detail: "Paired with L-cones in dense hexagonal crystal-like packing (~2.2 µm center-to-center spacing).",
            color: "#22c55e"
          },
          {
            id: "s_cone",
            name: "S-Cones (Short-Wavelength / 'Blue', 420 nm)",
            role: "Blue–yellow chromatic channel (~7% of cones)",
            detail: "Absent from the central 100 µm foveola to avoid chromatic aberration blur at short blue wavelengths.",
            color: "#3b82f6"
          },
          {
            id: "henle_fibers",
            name: "Henle's Oblique Fiber Layer & Xanthophyll Shield",
            role: "Displaced cone axons + yellow macular pigment",
            detail: "Radially splayed axons enriched in lutein and zeaxanthin, excavating the optical pit while filtering blue glare.",
            color: "#f59e0b"
          }
        ]
      },

      molecular: {
        title: "Spectral Tuning of L/M/S Photopsins & Macular Carotenoids",
        scaleBar: "2.2 nm",
        pathway: "Identical 11-cis-Retinal + 3 Spectral Tuning Residues (Ser180/Tyr277/Thr285) → 30 nm L/M Peak Shift",
        summary:
          "All three human color opsins use the exact same 11-cis-retinal chromophore! Just three hydroxyl-bearing amino acid substitutions between M-opsin and L-opsin electrostatically shift absorption from green (534 nm) to red-yellow (564 nm), shielded by membrane-spanning Lutein & Zeaxanthin.",
        substructures: [
          {
            id: "cone_photopsin",
            name: "L/M Cone Photopsin & Spectral Tuning Triad",
            role: "Electrostatic chromophore color-tuning pocket",
            detail: "Polar OH groups at positions 180, 277, and 285 stabilize retinal's excited-state dipole to red-shift photon capture.",
            color: "#f97316"
          },
          {
            id: "lutein_zeaxanthin",
            name: "Lutein & Meso-Zeaxanthin Carotenoids",
            role: "C40 conjugated polyene blue-light filter (λ 400–500 nm)",
            detail: "Rigid conjugated carbon chains with terminal hydroxylated ionone rings span the lipid bilayer like molecular rivets and quench singlet oxygen (¹O₂).",
            color: "#eab308"
          },
          {
            id: "cone_retinal",
            name: "Fast-Cycling Cone 11-cis-Retinal",
            role: "Müller-cell rapid visual cycle chromophore",
            detail: "Regenerates 5–10× faster than rod rhodopsin so cones never bleach out even in bright noon sunlight.",
            color: "#fde047"
          }
        ]
      }
    },

    choroid: {
      id: "choroid",
      name: "Choroid",
      latin: "Choroidea (Uvea posterior)",
      group: "uvea",
      color: "#be123c",
      emissiveHex: 0x9f1239,
      metrics: [
        { label: "Perfusion Rate", value: "Highest blood flow/gram in body" },
        { label: "Ocular Blood", value: "85% of total eye blood flow" },
        { label: "Thickness", value: "220 µm (subfoveal) – 100 µm (anterior)" },
        { label: "Functions", value: "Outer retina O₂ + Thermal heatsink" }
      ],
      macroSummary:
        "A richly vascularized, darkly pigmented sponge wedged between the retina and sclera. It supplies oxygen and glucose to the metabolically voracious photoreceptors and acts as a liquid radiator dissipating focused solar heat.",
      clinicalNote:
        "Separated from the RPE by the 2–4 µm Bruch's membrane; lipid drusen deposits and choroidal neovascularization here hallmark macular degeneration.",
      focusTarget: [-0.72, -0.58, -0.58],
      cameraPos: [-1.85, -0.65, 1.35],
      explodeOffset: [-0.25, -0.22, -0.28],

      tissue: {
        title: "Bruch's Membrane, Choriocapillaris & Haller's Vessels",
        scaleBar: "65 µm",
        subtitle: "Pentalaminar Bruch's • Fenestrated Choriocapillaris • Erythrocytes • Melanocytes",
        summary:
          "Arranged in tiered vascular strata: huge outer vessels (Haller's layer) feed medium arterioles (Sattler's layer), which empty into the broad, paper-thin, fenestrated Choriocapillaris right beneath Bruch's membrane.",
        substructures: [
          {
            id: "bruchs_membrane",
            name: "Pentalaminar Bruch's Membrane (2–4 µm)",
            role: "Selective molecular sieve between choroid & RPE",
            detail: "Five-layered elastin-collagen filter permitting rapid O₂, Vitamin A, and glucose flux while blocking vessel invasion.",
            color: "#fbbf24"
          },
          {
            id: "choriocapillaris",
            name: "Lobular Fenestrated Choriocapillaris",
            role: "Wide-bore (20–50 µm) high-flux capillary bed",
            detail: "Endothelial walls perforated by 80 nm diaphragmed fenestrations facing the retina for ultra-fast nutrient exchange.",
            color: "#f43f5e"
          },
          {
            id: "rbc_stream",
            name: "Biconcave Erythrocytes (Red Blood Cells)",
            role: "High-velocity O₂ delivery & thermal cooling",
            detail: "Venous blood leaves the choroid still 95% oxygen-saturated due to extraordinary flow velocity.",
            color: "#dc2626"
          },
          {
            id: "choroid_melanocyte",
            name: "Choroidal Melanocytes",
            role: "Camera-obscura optical darkroom lining",
            detail: "Absorbs any photons passing past the RPE so light cannot bounce off the white sclera back into photoreceptors.",
            color: "#78350f"
          }
        ]
      },

      molecular: {
        title: "Hemoglobin α₂β₂ Heme-O₂ Complex & VEGF-VEGFR2 Signaling",
        scaleBar: "5 nm",
        pathway: "Hb(Fe²⁺)₄ + 4 O₂ ⇌ Oxyhemoglobin (R-State) • RPE VEGF-A → VEGFR2 Fenestration Maintenance",
        summary:
          "Photoreceptors consume massive oxygen in complete darkness ('dark current'); Hemoglobin α₂β₂ tetramers offload O₂ from iron-porphyrin heme groups while tonic RPE-secreted VEGF-A binds endothelial VEGFR2 dimers to keep fenestrations open.",
        substructures: [
          {
            id: "hb_tetramer",
            name: "Hemoglobin A (α₂β₂ Globin Tetramer)",
            role: "Allosteric cooperative O₂ carrier (64.5 kDa)",
            detail: "Four folded α-helical globin subunits undergo a 15° T→R quaternary rotation as oxygen binds.",
            color: "#ef4444"
          },
          {
            id: "heme_porphyrin",
            name: "Iron-Protoporphyrin IX Heme + O₂",
            role: "Reversible Fe²⁺ coordination center",
            detail: "Planar tetrapyrrole ring cradles ferrous iron (Fe²⁺) coordinated by proximal HisF8 to bind diatomic oxygen.",
            color: "#facc15"
          },
          {
            id: "vegf_dimer",
            name: "VEGF-A / VEGFR2 Receptor Complex",
            role: "Signal that holds choriocapillaris fenestrations open",
            detail: "Tonic VEGF-A binding keeps physiological choriocapillaris pores open.",
            color: "#38bdf8"
          }
        ]
      }
    },

    optic_nerve: {
      id: "optic_nerve",
      name: "Optic Nerve & Optic Disc",
      latin: "Nervus opticus (CN II) • Papilla",
      group: "accessory",
      color: "#fde047",
      emissiveHex: 0xeab308,
      metrics: [
        { label: "Axon Count", value: "~1.2 Million RGC Axons" },
        { label: "Bandwidth", value: "~10 Megabits/sec to LGN" },
        { label: "Conduction", value: "Saltatory (up to 50 m/s)" },
        { label: "Optic Disc", value: "1.5 mm nasal (Physiological Blind Spot)" }
      ],
      macroSummary:
        "The high-speed neural cable exiting the posterior nasal globe through the sieve-like Lamina Cribrosa. Because the Optic Disc lacks photoreceptors where retinal axons and central vessels converge, it creates each eye's physiological blind spot.",
      clinicalNote:
        "Technically a white-matter tract of the diencephalon wrapped in dura, arachnoid, and pia meninges; cupped in glaucoma and swollen in papilledema.",
      focusTarget: [0.42, -0.04, -1.28],
      cameraPos: [1.85, 0.55, -2.15],
      explodeOffset: [0.35, 0, -0.75],

      tissue: {
        title: "Myelinated Axon Fascicles, Oligodendrocytes & Central Vessels",
        scaleBar: "50 µm",
        subtitle: "Lamina Cribrosa • Oligodendrocyte Myelin • Nodes of Ranvier • Central Retinal Artery/Vein",
        summary:
          "Unmyelinated inside the transparent retina, ganglion cell axons abruptly acquire insulating myelin sheaths immediately behind the Lamina Cribrosa from CNS oligodendrocytes, grouped into ~800 pial-septated fascicles.",
        substructures: [
          {
            id: "myelinated_axon",
            name: "Myelinated RGC Axon & Node of Ranvier",
            role: "Rapid saltatory spike conduction to thalamus",
            detail: "40+ concentric lipid wraps insulate internodes so action potentials leap swiftly from bare Node to Node.",
            color: "#fde047"
          },
          {
            id: "oligodendrocyte",
            name: "CNS Oligodendrocyte",
            role: "Multi-axon myelinating glial cell",
            detail: "Each oligodendrocyte extends processes wrapping up to 30 neighbor optic nerve axons simultaneously.",
            color: "#a78bfa"
          },
          {
            id: "central_vessels",
            name: "Central Retinal Artery & Vein",
            role: "Inner retinal vascular trunk",
            detail: "Pierces the optic nerve 12 mm behind the globe to travel down its core and branch across the inner retina.",
            color: "#ef4444"
          },
          {
            id: "lamina_cribrosa",
            name: "Lamina Cribrosa Astrocytic Sieve",
            role: "Pressure bulkhead across scleral canal",
            detail: "Collagenous beams lined by astrocytes supporting axons across the intraocular-to-intracranial pressure gradient.",
            color: "#94a3b8"
          }
        ]
      },

      molecular: {
        title: "Voltage-Gated Nav1.6 Sodium Channel & Myelin Basic Protein",
        scaleBar: "4.5 nm",
        pathway: "Depolarization (-55 mV) → S4 Voltage Sensor Up → Nav1.6 Pore Opens → Na⁺ Influx (10⁷ ions/s)",
        summary:
          "At each 1 µm Node of Ranvier, ultra-dense clusters (>1,200/µm²) of Nav1.6 voltage-gated sodium channels regenerate crisp spikes, while compact internodal myelin membranes are zippered tight by positively charged Myelin Basic Protein (MBP).",
        substructures: [
          {
            id: "nav16_channel",
            name: "Nav1.6 Voltage-Gated Na⁺ Channel (α-Subunit)",
            role: "4-Domain (DI–DIV) pseudotetrameric ion pore",
            detail: "Arginine-rich S4 helices slide outward upon depolarization, opening the DEKA selectivity filter to hydrated Na⁺ ions.",
            color: "#38bdf8"
          },
          {
            id: "na_ion_stream",
            name: "Dehydrating Na⁺ Ion Stream",
            role: "Regenerative inward action potential current",
            detail: "Selectively conducts sodium 10–30× faster than potassium to drive millisecond spike upstrokes.",
            color: "#fde047"
          },
          {
            id: "mbp_bilayer",
            name: "Myelin Basic Protein (MBP) & Sphingolipid Bilayer",
            role: "Electrostatic cytoplasmic membrane zipper",
            detail: "Cationic protein neutralizing negatively charged phosphatidylserine heads to extrude water and cut capacitance.",
            color: "#c084fc"
          }
        ]
      }
    },

    muscles: {
      id: "muscles",
      name: "Extraocular Rectus Muscles",
      latin: "Musculi bulbi (Recti)",
      group: "accessory",
      color: "#e11d48",
      emissiveHex: 0xbe123c,
      metrics: [
        { label: "Saccade Speed", value: "Up to 700° – 900° / sec" },
        { label: "Motor Unit Ratio", value: "1 Neuron : 3–10 Muscle Fibers" },
        { label: "Insertions", value: "5.5 – 7.7 mm from Limbus (Tillaux)" },
        { label: "Fatigue Resistance", value: "Ultra-high mitochondrial volume" }
      ],
      macroSummary:
        "Four strap-like rectus muscles (Superior, Inferior, Medial, Lateral) inserting via glistening collagenous tendons onto the anterior sclera. They are the fastest, most finely innervated, and most fatigue-resistant skeletal muscles in the human body.",
      clinicalNote:
        "Innervated by Cranial Nerves III (Medial, Superior, Inferior) and VI (Lateral); precise binocular alignment within 0.05° prevents diplopia.",
      focusTarget: [0.0, 1.18, 0.10],
      cameraPos: [1.95, 1.85, 1.75],
      explodeOffset: [0, 0.55, -0.15],

      tissue: {
        title: "Striated Extraocular Myofibers, Sarcomeres & Rich Capillaries",
        scaleBar: "35 µm",
        subtitle: "A/I-Band Striated Myofibers • Multiply-Innervated Tonic Fibers • Sarcoplasmic Reticulum",
        summary:
          "Extraocular muscles express a unique specialized myosin isoform (`MYH13` / EOM-specific) inside slender myofibers packed to ~30% volume with mitochondria—enabling both 700°/s ballistic saccades and rock-steady gaze fixation.",
        substructures: [
          {
            id: "eom_myofiber",
            name: "Fast-Twitch Striated Myofiber (MYH13)",
            role: "Ballistic saccadic eye rotation",
            detail: "Alternating anisotropic (A-band myosin) and isotropic (I-band actin) sarcomere repeats every 2.2 µm.",
            color: "#f43f5e"
          },
          {
            id: "sr_tubules",
            name: "T-Tubule & Sarcoplasmic Reticulum Triad",
            role: "Sub-millisecond Ca²⁺ release & SERCA reuptake",
            detail: "Extensive SR network floods myofibrils with calcium and pumps it back almost instantaneously for crisp saccade stops.",
            color: "#38bdf8"
          },
          {
            id: "eom_mitochondria",
            name: "Subsarcolemmal Mitochondrial Clusters",
            role: "Non-stop oxidative ATP generation",
            detail: "Provides relentless ATP for over 100,000 saccadic eye movements every single waking day without fatigue.",
            color: "#f59e0b"
          },
          {
            id: "motor_endplate",
            name: "En Plaque / En Grappe Neuromuscular Junction",
            role: "Precision oculomotor cranial nerve synapse",
            detail: "Ultra-small motor units give the brain single-arcminute control over gaze direction.",
            color: "#a78bfa"
          }
        ]
      },

      molecular: {
        title: "Actomyosin Cross-Bridge Power Stroke & Ca²⁺-Troponin Switch",
        scaleBar: "10 nm",
        pathway: "Ca²⁺ + Troponin-C → Tropomyosin Shift → Myosin II (MYH13) Binds F-Actin → Pi Release Power Stroke (~8 nm)",
        summary:
          "Inside each sarcomere, double-helical F-Actin thin filaments are unlocked by calcium binding Troponin, allowing EOM-superfast Myosin II motor heads to hydrolyze ATP and row along actin in 8-nanometer mechanical steps.",
        substructures: [
          {
            id: "f_actin_helix",
            name: "F-Actin Double-Stranded Helical Filament",
            role: "Polarized track (36 nm half-pitch) for motor heads",
            detail: "Polymerized G-actin monomers wrapped by coiled-coil Tropomyosin cables along both helical grooves.",
            color: "#38bdf8"
          },
          {
            id: "myosin_motor",
            name: "Superfast Myosin II (MYH13) S1 Motor Head",
            role: "ATPase mechanochemical lever arm",
            detail: "Fastest vertebrate myosin heavy chain—releases ADP ultra-rapidly to reach 900°/s saccade velocities.",
            color: "#f43f5e"
          },
          {
            id: "troponin_atp",
            name: "Troponin Complex (TnC/TnI/TnT) & Mg-ATP",
            role: "Ca²⁺ regulatory gate & chemical fuel",
            detail: "Ca²⁺ binding to Troponin-C rolls Tropomyosin aside to expose myosin-binding sites on actin.",
            color: "#facc15"
          }
        ]
      }
    }
  },

  pathologies: {
    none: {
      id: "none",
      name: "Healthy Eye (Normal)",
      shortName: "Healthy",
      color: "#38bdf8",
      targetStructure: "retina",
      defaultSeverity: 0,
      focusTarget: [0, 0, 0],
      cameraPos: [3.25, 1.25, 4.15],
      stages: ["Normal Optical Media & Attached Retina"],
      symptoms: "Clear visual axis, crisp foveal focus, intact vitreous–retina interface.",
      macroMechanism: "Transparent cornea, lens, and vitreous focus light directly onto the attached Fovea Centralis.",
      microMechanism: "Regular corneal collagen lattice, soluble α/β/γ-crystallins, and hydrated hyaluronan–collagen vitreous gel."
    },
    pvd: {
      id: "pvd",
      name: "Vitreous Floaters & PVD",
      shortName: "Floaters / PVD",
      color: "#fbbf24",
      targetStructure: "vitreous",
      defaultSeverity: 0.76,
      focusTarget: [-0.08, -0.10, -0.25],
      cameraPos: [1.95, 0.55, 1.85],
      stages: ["Healthy Gel", "Syneresis & Floaters", "Early Detachment", "Complete PVD + Weiss Ring"],
      symptoms: "Moving dark spots, cobwebs, or a ring-shaped floater (Weiss ring); brief peripheral light flashes (photopsia) while the gel separates.",
      urgentLink: true,
      macroMechanism: "Liquefied vitreous pockets collapse into drifting collagen clumps that cast shadows on the retina while the posterior hyaloid cortex peels away from the retina and optic disc.",
      microMechanism: "Molecular dissociation of Hyaluronan from Type II/IX/XI collagen removes steric spacing, allowing bare collagen fibrils to cross-link and clump."
    },
    cataract: {
      id: "cataract",
      name: "Cataract (Nuclear & Cortical)",
      shortName: "Cataract",
      color: "#f59e0b",
      targetStructure: "lens",
      defaultSeverity: 0.78,
      focusTarget: [0.0, 0.0, 0.56],
      cameraPos: [1.65, 0.55, 2.25],
      stages: ["Clear Lens", "Early Nuclear Sclerosis", "Cortical Spokes + Haze", "Mature Brunescent Cataract"],
      symptoms: "Painless progressive cloudy/blurred vision, faded yellow-shifted colors, nighttime glare and halos around headlights.",
      macroMechanism: "The biconvex Crystalline Lens turns yellow-brown and cloudy with radial cortical opacities, scattering incoming light rays before they can focus sharply onto the retina.",
      microMechanism: "Decades of UV/oxidative stress deplete glutathione, causing disulfide cross-linking and insolubilization of α/β/γ-crystallin proteins into high-molecular-weight light-scattering aggregates."
    },
    retinal_detachment: {
      id: "retinal_detachment",
      name: "Retinal Detachment (Rhegmatogenous)",
      shortName: "Retinal Detach.",
      color: "#ef4444",
      targetStructure: "retina",
      defaultSeverity: 0.75,
      focusTarget: [-0.42, 0.15, -0.62],
      cameraPos: [1.85, 0.72, 1.95],
      stages: ["Attached Retina", "Horseshoe Tear + Traction", "Bullous Subretinal Fluid", "Macula-Threatening Detachment"],
      symptoms: "Sudden shower of floaters, bright flashes (photopsia), and a progressive dark curtain or shadow across peripheral or central vision.",
      urgentLink: true,
      macroMechanism: "Vitreous traction rips a full-thickness horseshoe tear in the Neural Retina; liquefied vitreous seeps underneath, billowing the neurosensory retina inward away from the RPE and Choroid.",
      microMechanism: "Separation from the Retinal Pigment Epithelium (RPE) and Choriocapillaris starves rod and cone outer segments of oxygen, glucose, and 11-cis-retinal recycling."
    },
    epiretinal_membrane: {
      id: "epiretinal_membrane",
      name: "Epiretinal Membrane (Macular Pucker)",
      shortName: "Epiretinal Memb.",
      color: "#e2e8f0",
      targetStructure: "fovea",
      defaultSeverity: 0.78,
      focusTarget: [-0.14, -0.02, -0.96],
      cameraPos: [1.10, 0.35, 0.78],
      stages: ["Smooth Macula", "Cellophane Maculopathy", "Contractile Striae", "Severe Macular Pucker"],
      symptoms: "Straight lines appear wavy or bent (metamorphopsia), central blur, and distorted image size (macropsia/micropsia).",
      macroMechanism: "A glistening, translucent fibrocellular cellophane sheet grows across the inner Macula & Fovea; as it contracts, it pulls radial wrinkles across the fovea and kinks nearby retinal vessels.",
      microMechanism: "Müller glia, hyalocytes, and RPE cells migrate through ILM micro-breaks (often post-PVD) and transdifferentiate into α-SMA-positive myofibroblasts that exert tangential traction."
    },
    macular_hole: {
      id: "macular_hole",
      name: "Macular Hole (Full-Thickness)",
      shortName: "Macular Hole",
      color: "#fb7185",
      targetStructure: "fovea",
      defaultSeverity: 0.80,
      focusTarget: [-0.14, -0.02, -0.96],
      cameraPos: [0.95, 0.30, 0.58],
      stages: ["Normal Foveola", "Stage 1: Vitreomacular Traction", "Stage 2: Partial Break", "Stage 3–4: Full-Thickness Hole + Operculum"],
      symptoms: "Sharp central distortion and a missing/blurry central patch (central scotoma) affecting reading and facial recognition while peripheral vision remains intact.",
      macroMechanism: "Anteroposterior and tangential vitreous traction tugs open a full-thickness circular defect directly in the center of the Fovea Centralis, surrounded by a swollen cystoid fluid cuff and a lifted operculum.",
      microMechanism: "Disruption of the central Müller cell cone separates the densely packed L/M foveal cone mosaic laterally, leaving bare RPE exposed at the center of the foveola."
    }
  }
};
