// Independent browser demos are separate from the Persmon client work and statistics.
export const demoGallery = "https://practical-web-apps-ashaba.vercel.app/";

function demo(slug: string, name: string, description: string) {
  return { slug, name, description, url: `https://${slug}-ashaba.vercel.app/` };
}

export const demoGroups = [
  {
    title: "Games and sport",
    items: [
      demo("boda-delivery-3d", "Boda Delivery 3D", "Deliver parcels by motorbike before time runs out."),
      demo("island-mini-golf-3d", "Island Mini Golf 3D", "Play six island holes solo or with a friend."),
      demo("flight-challenge-3d", "Flight Challenge 3D", "Fly a propeller plane through numbered gates."),
      demo("bridge-builder", "Bridge Builder", "Build within budget and test the bridge with a truck."),
      demo("football-tactics-board", "Football Tactics Board", "Draw and replay a set piece on a full pitch."),
    ],
  },
  {
    title: "Creative and data tools",
    items: [
      demo("beat-sequencer", "Beat Sequencer", "Sequence eight tracks and export a stereo WAV."),
      demo("room-planner-3d", "Room Planner 3D", "Place furniture and check door clearance."),
      demo("vector-drawing-editor", "Vector Drawing Editor", "Draw with shapes and type, then export SVG or PNG."),
      demo("subtitle-editor", "Subtitle Editor", "Time SRT and WebVTT captions against a local video."),
      demo("csv-compare", "CSV Compare", "Match rows by key to find changes in two exports."),
    ],
  },
  {
    title: "Business tools",
    items: [
      demo("delivery-route-planner", "Delivery Route Planner", "Fix two missed deliveries and replay a 24-stop day."),
      demo("stock-reorder-planner", "Stock Reorder Planner", "Turn stock levels and a budget into purchase orders."),
      demo("safari-quote-builder", "Safari Quote Builder", "Price a safari in USD or UGX and print a guest quote."),
      demo("event-rental-manager", "Event Rental Manager", "Check equipment availability across bookings."),
      demo("cabinet-cut-planner", "Cabinet Cut Planner", "Lay out cabinet panels and calculate sheet costs."),
    ],
  },
];

export const demos = demoGroups.flatMap((group) => group.items);
