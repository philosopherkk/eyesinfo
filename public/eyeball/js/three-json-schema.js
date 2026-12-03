// Three.js ObjectLoader-compatible JSON definition mirrored for seamless file:// and http:// loading
window.EYEBALL_THREE_JSON = {
  metadata: {
    version: 4.6,
    type: "Object",
    generator: "Three.js Human Eyeball Anatomical Schema (ObjectLoader Compatible)"
  },
  geometries: [
    {
      uuid: "geom-fovea-macula",
      type: "RingGeometry",
      innerRadius: 0.015,
      outerRadius: 0.145,
      thetaSegments: 48
    },
    {
      uuid: "geom-fovea-pit",
      type: "CircleGeometry",
      radius: 0.042,
      segments: 32
    },
    {
      uuid: "geom-optic-disc",
      type: "CylinderGeometry",
      radiusTop: 0.115,
      radiusBottom: 0.135,
      height: 0.045,
      radialSegments: 36
    }
  ],
  materials: [
    {
      uuid: "mat-fovea",
      type: "MeshStandardMaterial",
      name: "MaculaLuteaMaterial",
      color: 0xe99a34,
      emissive: 0x3b1d02,
      roughness: 0.36,
      side: 2
    },
    {
      uuid: "mat-fovea-pit",
      type: "MeshStandardMaterial",
      name: "FoveolaCenterMaterial",
      color: 0xb84a18,
      emissive: 0x2a0900,
      roughness: 0.32,
      side: 2
    },
    {
      uuid: "mat-optic-disc",
      type: "MeshStandardMaterial",
      name: "OpticDiscMaterial",
      color: 0xfbe2cc,
      emissive: 0x261408,
      roughness: 0.44
    }
  ],
  object: {
    uuid: "root-human-eyeball",
    type: "Group",
    name: "HumanEyeballRoot",
    userData: {
      anatomicalModel: "Homo sapiens Ocular Globe",
      axialLengthMm: 24.2,
      schemaSource: "model/eyeball.three.json",
      scales: ["macro", "tissue", "molecular"]
    },
    children: [
      {
        uuid: "node-fovea-group",
        type: "Group",
        name: "MaculaAndFovea",
        position: [-0.14, -0.02, -1.022],
        rotation: [0, 0.138, 0],
        userData: { structureId: "fovea" },
        children: [
          {
            uuid: "node-fovea-ring",
            type: "Mesh",
            name: "MaculaLutea",
            geometry: "geom-fovea-macula",
            material: "mat-fovea",
            userData: { structureId: "fovea" }
          },
          {
            uuid: "node-fovea-center",
            type: "Mesh",
            name: "FoveolaPit",
            geometry: "geom-fovea-pit",
            material: "mat-fovea-pit",
            position: [0, 0, 0.004],
            userData: { structureId: "fovea" }
          }
        ]
      },
      {
        uuid: "node-optic-disc",
        type: "Mesh",
        name: "OpticDiscHead",
        geometry: "geom-optic-disc",
        material: "mat-optic-disc",
        position: [0.28, -0.02, -0.99],
        rotation: [1.570796, 0, 0.27],
        userData: { structureId: "optic_nerve" }
      }
    ]
  }
};
