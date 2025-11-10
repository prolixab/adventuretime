// --- WORLD DEFINITION ---
const world = {
  "Entrance": {
    name: "Entrance Hall",
    desc: "You stand in a grand entrance hall, where time has left its mark upon the walls. Above, a once-magnificent chandelier hangs precariously, its crystal facets fractured like frozen tears, casting fractured shadows across the marble floor. A sweeping staircase ascends into darkness, its banister worn smooth by countless hands. To the north, a shadowy corridor beckons, its end lost in the gloom.",
    exits: { north: "Hallway", up: "Upper Landing" },
    objects: {
      "chandelier": "The chandelier is a magnificent relic of a bygone era. Its once-brilliant crystal pendants now hang like shattered dreams, many missing entirely. The remaining crystals catch what little light filters through the dusty windows, creating fractured rainbows that dance across the marble floor. The central frame is wrought iron, intricately designed with floral patterns now obscured by layers of grime. One of the main support chains looks dangerously loose, and you can hear it creak softly in the still air.",
      "staircase": "The grand staircase sweeps upward in a graceful curve, its marble steps worn smooth in the center from generations of footfalls. The banister is carved from dark mahogany, its surface polished to a soft sheen by countless hands. Each baluster is unique, carved with different symbols—some appear to be family crests, others are abstract patterns. The carpet runner that once covered the steps has rotted away, leaving only tattered remnants at the edges. The stairs disappear into shadow above, where the second floor landing awaits.",
      "floor": "The marble floor is a checkerboard pattern of black and white tiles, though many are cracked or missing entirely. Dust and debris have accumulated in the corners, and you can see footprints—some old and faded, others disturbingly fresh. In the center, directly beneath the chandelier, there's a circular pattern inlaid with gold that has mostly tarnished. The marble itself is cold to the touch, and your footsteps echo hollowly across its surface."
    }
  },
  "Hallway": {
    name: "Hallway",
    desc: "A long, narrow corridor stretches before you, its wooden floorboards groaning with each step like the bones of an ancient house. Dust motes dance in the slivers of light that filter through the heavy curtains. Portraits line the walls, their eyes seeming to follow your passage. Heavy doors stand sentinel to the east and west, while the corridor continues its journey both north and south, each direction promising secrets yet untold.",
    exits: { south: "Entrance", east: "Library", west: "Kitchen", north: "Courtyard" },
    objects: {
      "portraits": "The portraits are oil paintings in ornate gilded frames, each depicting a person from a different era. The oldest shows a stern-faced man in military regalia, his eyes seeming to track your movement. Another portrait features a woman in Victorian dress, her expression melancholic. The most recent shows a young man with an enigmatic smile. All the portraits share one thing in common—their eyes appear to follow you as you move. The frames are tarnished, and some paintings have small tears or scratches. Behind one portrait, you notice the wallpaper is slightly different, suggesting it may have been moved recently.",
      "floorboards": "The wooden floorboards are wide planks of dark oak, polished to a shine in the center where countless feet have trodden. Between the boards, you can see gaps where the wood has shrunk with age. Some boards creak alarmingly when stepped upon, while others are completely silent. In one corner, a board is loose and can be lifted slightly, revealing darkness beneath. The wood grain creates patterns that seem to shift in the dim light, almost like faces watching from below.",
      "doors": "The heavy doors are made of solid oak, each carved with different symbols. The eastern door bears a book and quill, while the western door shows a cooking pot and spoon. Both doors have brass handles that have been polished smooth by use, though they're now tarnished. The keyholes are large and ornate, suggesting old-fashioned locks. Neither door appears to be locked, though they look heavy enough to require effort to open."
    }
  },
  "Library": {
    name: "Library",
    desc: "The air here is thick with the scent of old paper and forgotten stories. Towering shelves reach toward the vaulted ceiling, their spines a tapestry of leather-bound volumes and faded cloth covers. Books stand like silent guardians of knowledge, their pages yellowed with age. A strange chill emanates from the north wall, where a subtle draft whispers of hidden passages and secrets that lie beyond the visible world.",
    exits: { west: "Hallway", north: "Secret Room" },
    objects: {
      "books": "The books are a collection spanning centuries. Leather-bound volumes with gold-leaf titles sit alongside cloth-covered books whose spines have faded to illegibility. Some books are so old their pages crumble at the touch. You notice titles in multiple languages—Latin, French, English, and scripts you cannot identify. One book catches your eye: 'The History of Monty Hall' bound in deep red leather. Another volume, 'Secrets of the Manor,' has a lock on it, though the key is nowhere to be seen. The books seem to be organized by some system you cannot discern.",
      "shelves": "The bookshelves are massive structures of dark wood, reaching nearly to the vaulted ceiling. Each shelf is bowed slightly from the weight of the books. Ladders on rails allow access to the higher shelves, though one ladder is missing several rungs. The wood is carved with intricate patterns—vines, leaves, and what appear to be runes. Behind one shelf, you notice the wood is newer, suggesting it may have been replaced or moved recently.",
      "north wall": "The north wall feels distinctly colder than the others, and you can feel a subtle draft coming from it. The bookshelf against this wall seems slightly askew, not quite flush with the others. When you press your ear against it, you can hear a faint whisper of air moving through some hidden passage. The wallpaper behind the shelf is slightly different in pattern, and there's a small gap between the shelf and the wall that shouldn't be there. Something is definitely hidden here."
    }
  },
  "Secret Room": {
    name: "Secret Room",
    desc: "You have discovered a chamber that time itself seems to have forgotten. The walls are lined with shelves overflowing with ancient documents, their parchment brittle and ink faded to sepia. A single scroll lies on a heavy oak table, its secrets waiting to be deciphered. The air is still and heavy, as if holding its breath. This hidden sanctuary feels like the culmination of your journey, a place where mysteries converge and answers await those bold enough to seek them.",
    exits: { south: "Library" },
    objects: {
      "documents": "The documents are a chaotic collection of papers and bound manuscripts lining the shelves. Many are written in fading ink, some in languages you don't recognize. One document appears to be a family tree, with names crossed out and new ones added. Another looks like a will or legal document, heavily annotated. There are maps of the house, some showing rooms that no longer exist. The oldest documents are on parchment, so fragile they might disintegrate if handled roughly.",
      "table": "The oak table is massive and heavy, its surface scarred and stained from years of use. Carved into the edges are symbols that match those you've seen elsewhere in the house. The table legs are thick and ornately carved, ending in clawed feet. In the center of the table, there's a depression where countless hands have rested, polishing the wood smooth. A single scroll rests in the center, tied with a red ribbon. Drawers line the sides, but most are locked. One drawer is slightly ajar, and you can see the corner of a yellowed envelope inside.",
      "scroll": "The scroll is tied with a red ribbon, the only object on the table. As you carefully untie it and unroll the parchment, you see elegant script written in dark ink. The text appears to be a riddle or code. At the bottom, clearly written, you see: 'MONTY2024'. This must be the key to something important. The scroll feels heavier than it should, as if it contains the weight of all the mysteries of this house."
    }
  },
  "Kitchen": {
    name: "Kitchen",
    desc: "The kitchen stands frozen in time, a monument to meals long past. A massive cast-iron stove dominates the room, its surface cold and black as midnight, its fire long extinguished. Heavy iron pots and copper pans hang from hooks above, their surfaces tarnished with age. The lingering aroma of dried herbs and spices still perfumes the air—sage, rosemary, and thyme—whispering of feasts that once filled this space with warmth and laughter. A weathered door to the west leads deeper into the house's culinary heart.",
    exits: { east: "Hallway", west: "Pantry" },
    objects: {
      "stove": "The cast-iron stove is a massive, black behemoth that dominates the kitchen. Its surface is cold to the touch, the fire having been extinguished long ago. The stove has multiple burners and an oven compartment, all now filled with ash and debris. Ornate patterns are cast into the iron—floral designs and geometric shapes. The door to the oven is slightly ajar, and inside you can see the remains of what might have been the last meal cooked here—now just charred fragments. The flue pipe rises to the ceiling, disappearing into darkness above.",
      "pots": "The hanging pots and pans are a collection of cast iron and copper, their surfaces tarnished and darkened with age. Some are large enough to feed a small army, others are delicate saucepans. The copper pans have turned green with patina, while the iron pots show rust in places. They hang from hooks embedded in a heavy beam above, creating a musical clatter when the draft moves them. One pot, smaller than the others, is made of silver and bears an inscription you cannot quite read from this distance.",
      "herbs": "Bundles of dried herbs hang from the ceiling, their fragrances still potent after all these years. Sage, rosemary, thyme, and others you cannot identify create a fragrant canopy. The herbs are tied with twine and hung upside down, a traditional method of preservation. Some bundles are so old they crumble at a touch, while others retain their shape and color. The scent is strongest near the stove, suggesting they were used frequently in cooking."
    }
  },
  "Pantry": {
    name: "Pantry",
    desc: "A small, windowless chamber where provisions once waited. Rough-hewn wooden shelves line the walls, their surfaces scarred by years of use. Ancient barrels stand in the corners, their staves bound with rusted iron hoops, their contents long since turned to dust or memory. The air is cool and earthy, carrying the ghost of pickled vegetables and preserved fruits. This is a place of storage and secrets, where the house kept its sustenance hidden away.",
    exits: { east: "Kitchen" },
    objects: {
      "shelves": "The wooden shelves are rough-hewn planks, their surfaces scarred and stained from years of storing foodstuffs. Many shelves are empty now, but you can see marks where jars and containers once sat. Some shelves have labels carved into the wood—'Preserves,' 'Pickles,' 'Grains'—though most are too faded to read. The wood is dark with age and moisture, and in places it's warped or splintered. Behind one shelf, you notice a small space that might have been used to hide something.",
      "barrels": "The barrels are ancient, their wooden staves bound with rusted iron hoops. Most are empty, their contents long since rotted away or consumed. One barrel still has a faint smell of vinegar, suggesting it once held pickles. Another smells of dust and decay. The largest barrel in the corner has a lid that's slightly ajar, and when you peer inside, you see only darkness and the remnants of whatever was stored there. The iron hoops are rusted through in places, and the wood is splintered and cracked."
    }
  },
  "Courtyard": {
    name: "Courtyard",
    desc: "Nature has reclaimed this once-manicured space with wild abandon. Ivy creeps up the stone walls like green fingers, and weeds push through cracks in the flagstones. A forgotten fountain stands at the center, its basin filled with rainwater and fallen leaves. The air is fresh and alive, carrying the scent of damp earth and growing things. High walls surround you on all sides, creating a secret garden that the outside world cannot see. To the east, a doorway leads to a place of creation and craft.",
    exits: { south: "Hallway", east: "Workshop" },
    objects: {
      "fountain": "The fountain is a beautiful but neglected centerpiece. Carved from stone, it depicts a figure holding a vessel from which water once flowed. Now the basin is filled with rainwater, fallen leaves, and the occasional dead insect. The stone is weathered and covered in moss and lichen. The figure's face is worn smooth, its features barely recognizable. At the bottom of the basin, you can see coins that have been tossed in over the years, now green with corrosion. The fountain's plumbing is long since broken, but you can imagine how lovely it must have been when it was working.",
      "ivy": "The ivy has taken over the courtyard walls, creating a living tapestry of green. It creeps up the stone like fingers, finding every crack and crevice. Some of the ivy is so thick it obscures the wall entirely. The leaves are dark green and waxy, and the vines are thick and gnarled with age. In places, the ivy has pulled stones loose from the wall, creating gaps. The plant seems almost sentient in its determination to claim this space for nature. Small birds have made nests in the thicker patches."
    }
  },
  "Workshop": {
    name: "Workshop",
    desc: "This is a sanctuary of creation and invention, where the boundary between imagination and reality blurs. A massive workbench dominates the space, its surface scarred and stained by countless projects. Tools hang in organized rows—hammers, saws, chisels, and devices whose purpose you can only guess at. Half-finished contraptions litter the room like mechanical dreams interrupted mid-thought: gears that turn nothing, springs that wait to be wound, and mechanisms whose purpose remains a mystery. The air smells of oil, sawdust, and the metallic tang of possibility.",
    exits: { west: "Courtyard" },
    objects: {
      "workbench": "The workbench is a massive slab of wood, its surface scarred and stained from countless projects. You can see marks from saws, chisels, hammers, and tools you cannot identify. The wood is dark with oil and age, and in places it's been burned or gouged. Clamps are still attached to the edges, holding nothing. Drawers line the front of the bench, and when you try to open them, most are locked. One drawer is slightly open, and inside you can see scraps of paper with sketches and notes. The bench has a vise attached, its jaws open and waiting.",
      "tools": "The tools hang in organized rows on the wall, each in its designated place. Hammers, saws, chisels, planes, and devices whose purpose you can only guess at. Some tools are rusted, others are still bright and sharp. One tool catches your eye—it looks like a combination of several tools, with multiple attachments. The handles are worn smooth from use, and some tools have initials carved into them. A set of wrenches hangs from a pegboard, arranged by size. Everything is covered in a fine layer of sawdust.",
      "contraptions": "Half-finished mechanical devices litter the workshop like abandoned dreams. Gears of various sizes, some meshed together, others scattered. Springs of different tensions, some wound tight, others relaxed. There's a device that looks like it was meant to measure something, with dials and gauges. Another contraption appears to be some kind of clockwork mechanism, its gears frozen in place. One device has wires and what might be early electrical components. They all seem to be works in progress, abandoned mid-creation."
    }
  },
  "Upper Landing": {
    name: "Upper Landing",
    desc: "You emerge onto a wide landing where the stairs end their ascent. The walls are adorned with portraits of people whose names have been lost to time—their painted eyes seem to watch you with expressions ranging from curiosity to melancholy. The floorboards here are polished smooth, and a faded rug runs the length of the space. Moonlight filters through a tall window, casting silver patterns across the floor. To the east, a door stands slightly ajar, promising rest and respite in the quiet chamber beyond.",
    exits: { down: "Entrance", east: "Bedroom" },
    objects: {
      "portraits": "The portraits on the landing are smaller and more intimate than those in the hallway below. Each shows a person in formal attire, their expressions carefully composed. One portrait shows a young woman with a sad smile, another an older man with kind eyes. The frames are simpler here, less ornate than downstairs. The paint has cracked in places, and some portraits have darkened with age. As with the other portraits in the house, their eyes seem to follow you. One portrait is slightly askew, as if it was recently moved or bumped.",
      "window": "The tall window dominates one wall of the landing, its panes divided into smaller sections by lead strips. Moonlight filters through, casting silver patterns across the floor. The glass is old and wavy, distorting the view outside. Through it, you can see the overgrown courtyard below and the dark shapes of trees beyond. The window frame is made of dark wood, carved with the same patterns you've seen elsewhere in the house. One pane is cracked, and there's a small hole where a stone might have struck it long ago.",
      "rug": "The rug is faded and worn, its pattern barely visible after years of use. It runs the length of the landing, providing a soft path between the stairs and the bedroom door. The colors were once rich—deep reds and blues—but now they're muted and gray. The edges are frayed, and in places the rug is threadbare. Despite its age, it's still soft underfoot, a remnant of the house's former elegance."
    }
  },
  "Bedroom": {
    name: "Bedroom",
    desc: "Peace settles over you like a gentle shroud as you enter this chamber of rest. A magnificent canopy bed dominates the room, its heavy velvet curtains drawn back to reveal linens that have yellowed with age but still speak of comfort and dreams. The room is sparsely furnished—a wardrobe stands against one wall, a vanity mirror reflects only shadows, and a small writing desk sits beneath the window. The air is still and quiet, as if the very walls are holding their breath, preserving the memory of sleep and the dreams that once filled this sacred space.",
    exits: { west: "Upper Landing" },
    objects: {
      "bed": "The canopy bed is a magnificent piece of furniture, its frame made of dark wood carved with intricate patterns. The heavy velvet curtains are drawn back, revealing linens that have yellowed with age. The mattress is still made, though the sheets are dusty. The canopy itself is supported by four tall posts, each carved with different symbols. The headboard is ornately carved with a scene you cannot quite make out in the dim light. Despite its age, the bed still looks inviting, a place where dreams might still linger.",
      "wardrobe": "The wardrobe is a tall, imposing piece of furniture made of the same dark wood as the bed. Its doors are closed, and when you try to open them, they're locked. The keyhole is ornate, matching the style of the house. The wood is carved with patterns that match those you've seen elsewhere—vines, leaves, and abstract designs. The wardrobe's surface is polished smooth, suggesting it was well-cared for. You can hear something shifting inside when you press your ear against it, but the sound is too faint to identify.",
      "mirror": "The vanity mirror is large and ornate, its frame made of tarnished silver. The glass itself is old and has developed a slight distortion, making reflections appear slightly warped. When you look into it, your reflection seems distant and unclear. The mirror is mounted on a vanity table with drawers, most of which are locked. The surface of the table is covered in a thin layer of dust, and there are marks where objects once sat—a hairbrush, perhaps, or perfume bottles. The mirror reflects the room behind you, but something about the reflection seems off, as if it's showing a slightly different version of the room.",
      "desk": "The writing desk is small and delicate, sitting beneath the window. Its surface is clear except for a thin layer of dust. The desk has a single drawer, which is unlocked. Inside, you find a few sheets of yellowed paper, a dried-up inkwell, and a quill pen. The paper appears to be blank, though when you hold it to the light, you can see faint impressions of writing—ghostly words from a letter that was written on the page above. The desk's wood is lighter than the other furniture, suggesting it might be made of a different type of wood or is simply less aged."
    }
  }
};

let currentRoomId = "Entrance";
const WIN_CODE = "MONTY2024";
let hasWon = false;

const roomNameEl = document.getElementById("room-name");
const roomArtContainer = document.getElementById("room-art-container");
const roomDescEl = document.getElementById("room-desc");
const exitsEl = document.getElementById("exits");
const logEl = document.getElementById("log");
const commandInput = document.getElementById("command");
const mapContainer = document.getElementById("map-container");
const mapSvg = document.getElementById("map-svg");
const mapToggleBtn = document.getElementById("map-toggle-btn");
const codeInputContainer = document.getElementById("code-input-container");
const codeInput = document.getElementById("code-input");
const submitCodeBtn = document.getElementById("submit-code-btn");
const winMessage = document.getElementById("win-message");
let mapViewMode = "graph"; // "graph" or "tree"

function listExits(room) {
  const dirs = Object.keys(room.exits);
  if (dirs.length === 0) return "No exits.";
  return "Exits: " + dirs.map(d => d.toUpperCase()).join(", ");
}

// --- MAP RENDERING ---
// Manual layout positions for rooms (x, y coordinates)
// Layout reflects spatial relationships: north/south on y-axis, east/west on x-axis
const roomPositions = {
  "Entrance": { x: 300, y: 250 },
  "Hallway": { x: 300, y: 150 },
  "Library": { x: 400, y: 150 },
  "Secret Room": { x: 400, y: 80 },
  "Kitchen": { x: 200, y: 150 },
  "Pantry": { x: 100, y: 150 },
  "Courtyard": { x: 300, y: 80 },
  "Workshop": { x: 450, y: 80 },
  "Upper Landing": { x: 300, y: 350 },
  "Bedroom": { x: 400, y: 350 }
};

// Calculate tree positions using BFS from Entrance
function calculateTreePositions() {
  const positions = {};
  const levels = {}; // roomId -> level (depth from root)
  const levelRooms = {}; // level -> array of roomIds at that level
  const visited = new Set();
  const queue = [["Entrance", 0]];
  
  // BFS to assign levels
  while (queue.length > 0) {
    const [roomId, level] = queue.shift();
    if (visited.has(roomId)) continue;
    visited.add(roomId);
    
    levels[roomId] = level;
    if (!levelRooms[level]) levelRooms[level] = [];
    levelRooms[level].push(roomId);
    
    // Add children to queue
    const room = world[roomId];
    if (room && room.exits) {
      for (const targetId of Object.values(room.exits)) {
        if (!visited.has(targetId)) {
          queue.push([targetId, level + 1]);
        }
      }
    }
  }
  
  // Calculate positions for each level
  const levelHeight = 100;
  const startY = 50;
  const startX = 300;
  
  for (const [level, roomIds] of Object.entries(levelRooms)) {
    const levelNum = parseInt(level);
    const y = startY + levelNum * levelHeight;
    const roomCount = roomIds.length;
    const spacing = Math.max(150, 600 / (roomCount + 1));
    const totalWidth = (roomCount - 1) * spacing;
    const startXForLevel = startX - totalWidth / 2;
    
    roomIds.forEach((roomId, index) => {
      positions[roomId] = {
        x: startXForLevel + index * spacing,
        y: y
      };
    });
  }
  
  return positions;
}

function renderMap() {
  if (mapContainer.style.display === "none") return;
  
  const svg = mapSvg;
  
  // Get positions based on current view mode
  const positions = mapViewMode === "tree" ? calculateTreePositions() : roomPositions;
  
  // Use a fixed viewBox that encompasses all rooms with padding
  const padding = 50;
  const allPositions = Object.values(positions);
  const minX = Math.min(...allPositions.map(p => p.x)) - padding;
  const maxX = Math.max(...allPositions.map(p => p.x)) + padding;
  const minY = Math.min(...allPositions.map(p => p.y)) - padding;
  const maxY = Math.max(...allPositions.map(p => p.y)) + padding;
  const width = maxX - minX;
  const height = maxY - minY;
  svg.setAttribute("viewBox", `${minX} ${minY} ${width} ${height}`);
  
  // Clear previous content
  svg.innerHTML = "";
  
  // For tree view, only show edges from parent to child (BFS tree structure)
  // For graph view, show all bidirectional edges
  const drawnEdges = new Set();
  
  if (mapViewMode === "tree") {
    // Tree view: only show edges in the BFS tree structure
    const visited = new Set();
    const queue = [["Entrance", null]]; // [roomId, parentId]
    
    while (queue.length > 0) {
      const [roomId, parentId] = queue.shift();
      if (visited.has(roomId)) continue;
      visited.add(roomId);
      
      // Draw edge from parent to child
      if (parentId && positions[parentId] && positions[roomId]) {
        const pos1 = positions[parentId];
        const pos2 = positions[roomId];
        
        const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
        line.setAttribute("x1", pos1.x);
        line.setAttribute("y1", pos1.y);
        line.setAttribute("x2", pos2.x);
        line.setAttribute("y2", pos2.y);
        line.setAttribute("class", "map-edge");
        svg.appendChild(line);
      }
      
      // Add children to queue
      const room = world[roomId];
      if (room && room.exits) {
        for (const targetId of Object.values(room.exits)) {
          if (!visited.has(targetId)) {
            queue.push([targetId, roomId]);
          }
        }
      }
    }
  } else {
    // Graph view: show all bidirectional connections
    for (const [roomId, room] of Object.entries(world)) {
      const pos1 = positions[roomId];
      if (!pos1) continue;
      
      for (const [direction, targetId] of Object.entries(room.exits)) {
        const edgeKey = [roomId, targetId].sort().join("-");
        if (drawnEdges.has(edgeKey)) continue;
        drawnEdges.add(edgeKey);
        
        const pos2 = positions[targetId];
        if (!pos2) continue;
        
        // Draw edge
        const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
        line.setAttribute("x1", pos1.x);
        line.setAttribute("y1", pos1.y);
        line.setAttribute("x2", pos2.x);
        line.setAttribute("y2", pos2.y);
        line.setAttribute("class", "map-edge");
        svg.appendChild(line);
        
        // Add direction label at midpoint
        const midX = (pos1.x + pos2.x) / 2;
        const midY = (pos1.y + pos2.y) / 2;
        const angle = Math.atan2(pos2.y - pos1.y, pos2.x - pos1.x);
        const labelX = midX + Math.cos(angle) * 15;
        const labelY = midY + Math.sin(angle) * 15;
        
        const label = document.createElementNS("http://www.w3.org/2000/svg", "text");
        label.setAttribute("x", labelX);
        label.setAttribute("y", labelY);
        label.setAttribute("class", "map-edge-label");
        label.textContent = direction.charAt(0).toUpperCase();
        svg.appendChild(label);
      }
    }
  }
  
  // Draw nodes (rooms)
  for (const [roomId, pos] of Object.entries(positions)) {
    const isCurrent = roomId === currentRoomId;
    
    // Draw circle
    const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    circle.setAttribute("cx", pos.x);
    circle.setAttribute("cy", pos.y);
    circle.setAttribute("r", isCurrent ? 18 : 15);
    circle.setAttribute("class", `map-node ${isCurrent ? "current" : ""}`);
    circle.setAttribute("data-room", roomId);
    circle.addEventListener("click", () => {
      log(`You see: ${world[roomId].name}`);
    });
    svg.appendChild(circle);
    
    // Draw label
    const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
    text.setAttribute("x", pos.x);
    text.setAttribute("y", pos.y + 4);
    text.setAttribute("class", "map-node-label");
    text.textContent = world[roomId].name.split(" ")[0]; // First word of room name
    svg.appendChild(text);
  }
}

function toggleMap() {
  if (mapContainer.style.display === "none") {
    mapContainer.style.display = "block";
    renderMap();
  } else {
    mapContainer.style.display = "none";
  }
}

function toggleMapView() {
  mapViewMode = mapViewMode === "graph" ? "tree" : "graph";
  mapToggleBtn.textContent = mapViewMode === "graph" ? "Tree View" : "Graph View";
  renderMap();
}

function renderRoom() {
  const room = world[currentRoomId];
  roomNameEl.textContent = room.name;
  
  // Clear existing content
  roomArtContainer.innerHTML = "";
  
  // Create and display image for current room
  const img = document.createElement("img");
  img.src = `img/${currentRoomId}.png`;
  img.alt = room.name;
  img.style.width = "100%";
  img.style.height = "auto";
  img.style.borderRadius = "0.5rem";
  roomArtContainer.appendChild(img);
  
  roomDescEl.textContent = room.desc;
  exitsEl.textContent = listExits(room);
  renderMap(); // Update map when room changes
}

function log(message) {
  logEl.textContent = message + "\n" + logEl.textContent;
}

function move(direction) {
  direction = direction.toLowerCase();
  const room = world[currentRoomId];
  const nextId = room.exits[direction];
  if (nextId) {
    currentRoomId = nextId;
    renderRoom();
    log("You go " + direction + " to the " + world[nextId].name + ".");
  } else {
    log("You can't go " + direction + " from here.");
  }
}

// --- BFS over the same graph ---
// returns {pathRooms: [...], pathMoves: [...] } or null
function bfsShortestPath(startId, goalId) {
  if (!world[goalId]) return null;
  const queue = [startId];
  const visited = new Set([startId]);
  const parent = {};
  const moveUsed = {};

  while (queue.length > 0) {
    const current = queue.shift();
    if (current === goalId) break;

    const exits = world[current].exits;
    for (const [dir, nextId] of Object.entries(exits)) {
      if (!visited.has(nextId)) {
        visited.add(nextId);
        queue.push(nextId);
        parent[nextId] = current;
        moveUsed[nextId] = dir;
      }
    }
  }

  if (!parent[goalId] && startId !== goalId) {
    return null; // unreachable
  }

  // Reconstruct
  const pathRooms = [];
  const pathMoves = [];
  let node = goalId;
  while (node) {
    pathRooms.push(node);
    const mv = moveUsed[node];
    if (mv) pathMoves.push(mv);
    node = parent[node];
  }
  pathRooms.reverse();
  pathMoves.reverse();
  return { pathRooms, pathMoves };
}

// --- COMMAND PARSER ---
function handleCommand(input) {
  const original = input.trim();
  const cmd = original.toLowerCase();
  if (!cmd) return;

  // movement shortcuts
  if (cmd === "n") return move("north");
  if (cmd === "s") return move("south");
  if (cmd === "e") return move("east");
  if (cmd === "w") return move("west");
  if (cmd === "u") return move("up");
  if (cmd === "d") return move("down");

  // "go north"
  if (cmd.startsWith("go ")) {
    const dir = cmd.slice(3);
    return move(dir);
  }

  // direction full word
  const dirs = ["north", "south", "east", "west", "up", "down"];
  if (dirs.includes(cmd)) {
    return move(cmd);
  }

  // look
  if (cmd === "look" || cmd === "l") {
    const room = world[currentRoomId];
    log(room.name + ": " + room.desc);
    log(listExits(room));
    if (room.objects && Object.keys(room.objects).length > 0) {
      log("You can examine: " + Object.keys(room.objects).join(", "));
    }
    return;
  }

  // look at / examine object
  if (cmd.startsWith("look at ") || cmd.startsWith("examine ") || cmd.startsWith("inspect ")) {
    const room = world[currentRoomId];
    if (!room.objects) {
      log("There's nothing particular to examine here.");
      return;
    }
    
    let objectName = "";
    if (cmd.startsWith("look at ")) {
      objectName = cmd.slice(8).trim();
    } else if (cmd.startsWith("examine ")) {
      objectName = cmd.slice(8).trim();
    } else if (cmd.startsWith("inspect ")) {
      objectName = cmd.slice(8).trim();
    }
    
    // Try to find the object (case-insensitive, partial match)
    let foundObject = null;
    for (const [key, description] of Object.entries(room.objects)) {
      if (key.toLowerCase() === objectName.toLowerCase() || 
          key.toLowerCase().includes(objectName.toLowerCase()) ||
          objectName.toLowerCase().includes(key.toLowerCase())) {
        foundObject = description;
        break;
      }
    }
    
    if (foundObject) {
      log(foundObject);
      // If examining the scroll in Secret Room, show code input
      if (currentRoomId === "Secret Room" && (objectName.toLowerCase() === "scroll" || objectName.toLowerCase().includes("scroll"))) {
        codeInputContainer.style.display = "block";
        codeInput.focus();
        log("A code input box has appeared. Enter the code you found to solve the mystery!");
      }
    } else {
      log("You don't see any '" + objectName + "' here.");
      if (room.objects && Object.keys(room.objects).length > 0) {
        log("You can examine: " + Object.keys(room.objects).join(", "));
      }
    }
    return;
  }

  // help
  if (cmd === "help") {
    log("Commands: n/s/e/w/u/d, go <dir>, look, look at <object>, examine <object>, help");

    return;
  }

  // map
  if (cmd === "map" || cmd === "show map") {
    toggleMap();
    return;
  }

  // --- solve <room name> ---
  if (cmd.startsWith("solve ")) {
    const targetName = original.slice(6).trim().toLowerCase();

    // find room id by matching name (case-insensitive on name or id)
    let targetId = null;
    for (const [id, room] of Object.entries(world)) {
      if (id.toLowerCase() === targetName || room.name.toLowerCase() === targetName) {
        targetId = id;
        break;
      }
    }

    if (!targetId) {
      log("I don't know that room: " + original.slice(6).trim());
      return;
    }

    const result = bfsShortestPath(currentRoomId, targetId);
    if (!result) {
      log("No path found from here to " + world[targetId].name + ".");
    } else {
      const { pathRooms, pathMoves } = result;
      log("BFS shortest path to " + world[targetId].name + ":");
      log("Rooms: " + pathRooms.join(" -> "));
      log("Commands: " + pathMoves.map(m => "GO " + m.toUpperCase()).join(", "));
    }
    return;
  }

  log("I don't understand: " + original);
}

// --- CODE CHECKING ---
function checkCode() {
  if (hasWon) {
    log("You have already solved the mystery!");
    return;
  }
  
  const enteredCode = codeInput.value.trim().toUpperCase();
  
  if (enteredCode === WIN_CODE) {
    hasWon = true;
    winMessage.style.display = "block";
    codeInputContainer.style.display = "none";
    log("🎉 CONGRATULATIONS! 🎉");
    log("You have successfully solved the Mystery of Monty Hall!");
    log("The code was correct. You have uncovered all the secrets of this ancient house.");
  } else {
    log("The code '" + enteredCode + "' is incorrect. Try again.");
    codeInput.value = "";
    codeInput.focus();
  }
}

// --- START SCREEN ---
const startScreen = document.getElementById("start-screen");
const gameContainer = document.getElementById("game-container");
const startBtn = document.getElementById("start-btn");

function startGame() {
  startScreen.style.display = "none";
  gameContainer.style.display = "block";
  renderRoom();
  log("You arrive in the Entrance Hall. Type 'help' for commands.");
  commandInput.focus();
}

startBtn.addEventListener("click", startGame);

// Allow Enter key to start the game
startBtn.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    startGame();
  }
});

// Game initialization (only runs after start)
commandInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    const value = commandInput.value;
    handleCommand(value);
    commandInput.value = "";
  }
});

// Code input event listeners
submitCodeBtn.addEventListener("click", checkCode);

codeInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    checkCode();
  }
});

mapToggleBtn.addEventListener("click", toggleMapView);

