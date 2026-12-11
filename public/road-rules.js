{
  const source = (page, section) => ({ page: page + 10, label: `p. ${page} · ${section}` });
  const lesson = (title, text, citation) => ({ title, text, source: citation });
  const question = (prompt, options, correct, explanation, citation) => ({
    prompt, options, correct, explanation, source: citation
  });
  const scene = (title, prompt, options, correct, explanation, citation, visual) => ({
    ...question(prompt, options, correct, explanation, citation), title, visual
  });

  const signal = source(45, "Traffic signals");
  const redSignal = source(46, "Traffic signals and signs");
  const regulatory = source(47, "Regulatory and route signs");
  const warning = source(48, "Warning signs");
  const workSigns = source(49, "Work-zone signs");
  const markings = source(43, "Pavement markings");
  const crosswalk = source(44, "Crosswalks and stop lines");
  const turnLane = source(44, "Shared center left-turn lane");
  const flex = source(39, "Flex lanes");
  const freeway = source(39, "Freeway driving");
  const express = source(40, "Carpool (Express) lane");
  const expressUpdate = {
    ...express,
    label: "UDOT · Clean Vehicle Pass expiration",
    href: "https://connect.udot.utah.gov/public/express-lanes/cleanvehiclepass/"
  };
  const scanning = source(41, "Intersections");
  const layouts = source(42, "Intersections and continuous-flow intersections");
  const interchange = source(43, "Diverging diamond and thru U-turn");
  const speed = source(44, "Speed");
  const conditions = source(45, "Speed and conditions");
  const yieldRules = source(50, "Yielding right-of-way");
  const seat = source(27, "Adjusting your seat");
  const mirrors = source(27, "Adjusting your mirrors");
  const belts = source(27, "Safety belts");
  const childSeats = source(28, "Car seats");
  const airbags = source(29, "Air bags");
  const start = source(30, "Starting the engine");
  const backing = source(30, "Backing");
  const laneChanges = source(30, "Lane changes");
  const checks = source(31, "Traffic checks and head checks");
  const zipper = source(31, "Merging and gore area");
  const parking = source(32, "Parking and hill parking");
  const parkingManeuvers = source(33, "Parallel, perpendicular, and angle parking");
  const passing = source(34, "Passing");
  const signaling = source(35, "Signaling");
  const steering = source(35, "Steering and stopping");
  const turns = source(37, "Turns and lane choice");
  const turnarounds = source(38, "Three-point turns and U-turns");
  const exits = source(40, "Exiting a roadway");
  const meters = source(41, "Ramp meters and runaway vehicle ramps");

  globalThis.roadRulesModules = [
    {
      id: "signs-and-signals",
      title: "Signs and signals",
      intro: "Read roadside clues early and make the right call when signals flash or go dark.",
      group: "Read the road",
      lessons: [
        lesson("Signs that give orders", "An eight-sided red sign requires a stop. A posted speed sign sets a limit, a turn-only sign tells you where to go, and a red slash across an action tells you it is prohibited. Route shields identify the numbered road.", regulatory),
        lesson("Warnings ahead", "Most warning signs use a yellow diamond to flag a hazard such as a curve, merging traffic, a crossing, or slippery pavement. A yield sign calls for slowing and letting traffic with priority go first. An advisory speed helps you judge a feature such as a curve.", warning),
        lesson("Work zones and one-way streets", "The arrow on a one-way sign points in the permitted direction. Orange signs warn about work zones, changes to the road, and detours. Follow flaggers and stay out of areas closed by barriers.", workSigns),
        lesson("Green, yellow, and flashing yellow", "On a green light, check that your route is open. A green arrow applies to the direction it points, and you still yield to anyone remaining in the intersection. Steady yellow warns that red is next; flashing yellow calls for slowing and caution.", signal),
        lesson("Red lights, arrows, and outages", "Stop on steady or flashing red. A right turn on a steady red light may be allowed after a full stop; check signs and yield before turning. A red right-turn arrow requires you to wait. At an ordinary intersection with dark lights, stop and yield to traffic on your right unless an officer directs otherwise.", redSignal),
        lesson("Find your destination", "Green, brown, and blue guide signs help you find places and services. Read them early so you have time to choose your lane.", redSignal)
      ],
      questions: [
        question("A round yellow sign has an X and the letters RR. What is it warning you about?", ["A railroad crossing ahead", "A route-number change", "A rest area ahead"], 0, "The round yellow advance sign gives you time to slow down, look, listen, and prepare to stop for a train.", source(47, "Railroad crossing signs")),
        question("You see a yellow diamond with a curved arrow. What should you expect?", ["A turn you are required to take now", "An upcoming curve in the road", "A route marker for the next highway"], 1, "Yellow diamonds typically warn you about a road feature or hazard, including sharp curves.", warning),
        question("A traffic signal is flashing yellow. How should you approach?", ["Keep your speed since the intersection is yours", "Wait behind the line for a steady green light", "Slow down and proceed with caution if clear"], 2, "A flashing yellow light means use caution and be ready to stop for traffic.", signal),
        question("You want to turn right, but your signal shows a red right arrow. What should you do?", ["Stop and wait for a signal allowing the turn", "Stop, then turn if the path is clear", "Turn if there is a green light for through traffic"], 0, "A red right-turn arrow prohibits the turn until the signal permits it.", redSignal),
        question("Which sign would help you find fuel or a rest area?", ["A red and white yield sign", "A blue guide sign", "An orange work-zone sign"], 1, "Blue guide signs can mark services such as fuel, rest areas, and lodging.", redSignal)
      ],
      scenes: [
        scene("An unlit neighborhood signal", "You approach an ordinary signalized intersection during a power outage. No officer is directing traffic. A vehicle is approaching from your right.", ["Continue at your normal speed", "Let the car yield because you’re going straight", "Stop completely, then yield to the vehicle on your right"], 2, "When lights at an ordinary intersection are out, come to a full stop before entering. Yield to the vehicle on your right when no officer is directing traffic.", redSignal, "intersection"),
        scene("Flashing yellow left arrow", "You want to turn left. The arrow is flashing yellow. An oncoming car is close enough to cross your path.", ["Wait for the car, then turn if the path is clear", "Turn first while the arrow is flashing", "Remain stopped until the arrow turns green even if the path clears"], 0, "A flashing yellow left arrow permits a turn after you yield to oncoming traffic and pedestrians.", redSignal, "intersection"),
        scene("A flagger calls for a stop", "You approach orange construction signs and one open lane. A flagger faces you holding STOP.", ["Go slowly because your lane is open", "Stop and wait for the flagger’s direction", "Follow the car ahead if it makes it past"], 1, "A work-zone flagger directs traffic. Stop when told and proceed only when directed.", workSigns, "street")
      ]
    },
    {
      id: "markings-and-lane-controls",
      title: "Pavement markings and lane controls",
      intro: "Choose a lane using painted lines, arrows, and the signals above it.",
      group: "Read the road",
      lessons: [
        lesson("Yellow lines", "Yellow center markings separate traffic going opposite ways. A dashed yellow line on your side allows a pass only when it is safe and legal. A solid yellow line on your side means you may not pass.", markings),
        lesson("White lines and Express Lanes", "White markings separate lanes moving the same way. A broken white line can mark a place to change lanes when safe. On I-15, use the dotted access area to enter or leave the Express Lane. Double solid white lines mark where crossing is prohibited.", markings),
        lesson("Current Express Lane eligibility", "UDOT ended the Clean Vehicle Pass program on September 30, 2025. Solo drivers can use an Express Pass. Vehicles with at least two occupants qualify as a carpool.", expressUpdate),
        lesson("Stop lines and crossings", "When you must stop for a sign or signal, stop behind the marked stop line or crosswalk. Without markings, stay in front of the intersection. Yield to pedestrians entering or already crossing, including at unmarked crosswalks.", crosswalk),
        lesson("Shared center turn lanes", "Use the center lane to prepare for a left turn. Check your mirrors, signal left, and check the blind spot before steering in. Watch for drivers using the same lane from the opposite direction. This lane is for turns; through traffic belongs in the travel lanes.", turnLane),
        lesson("Flex lanes", "Some lanes reverse direction as traffic patterns change. Look at the signal above your lane each time. A green arrow opens the lane for your direction; a red X closes it.", flex)
      ],
      questions: [
        question("The yellow center markings are solid on your side and dashed on the far side. What does that mean for you?", ["Pass if the vehicle ahead slows down", "Stay on your side and wait to pass", "Cross if you signal first"], 1, "Passing permission follows the line on your own side. A solid yellow line on your side prohibits passing.", markings),
        question("Where can you normally enter the I-15 Express Lane if you are eligible?", ["At any stretch of double solid white", "At the start of any overpass", "At a marked access point with dotted white lines"], 2, "The dotted area is where drivers enter or exit. Crossing double solid white lines is prohibited.", express),
        question("What kind of movement belongs in the shared center lane marked for left turns?", ["Preparing to turn left", "Passing a slower car", "Continuing straight past a queue"], 0, "A shared center left-turn lane is for preparing to turn left. Drivers in both directions can use it for that purpose.", turnLane),
        question("A red X appears over the reversible lane you were about to enter. What do you do?", ["Enter if nobody is coming", "Choose a lane open in your direction", "Enter and turn on your hazard lights"], 1, "A red X closes that flex lane to traffic moving in your direction.", flex),
        question("At an intersection without painted crosswalk lines, someone has started crossing. What should you do?", ["Use the horn and continue", "Go before they get to your lane", "Yield to the person crossing"], 2, "Drivers yield to pedestrians entering or in a crosswalk even when the crossing has no painted lines.", crosswalk)
      ],
      scenes: [
        scene("Room to change lanes", "Two lanes travel in your direction, separated by a broken white line. A car ahead is slowing to turn. The lane beside you looks free in the mirror.", ["Signal, check the blind spot, and change only if clear", "Change lanes using the mirror alone", "Use the shoulder to go around"], 0, "A broken white line can allow the lane change. Check your blind spot and signal before moving into a clear lane.", laneChanges, "street"),
        scene("The lane reverses", "On a road with overhead lane controls, the center lane displays a red X, while your current lane has a green arrow. You see a gap in the center lane.", ["Move over while it is empty", "Use the open lane in your direction", "Move over if the driver behind follows"], 1, "Follow the overhead signal. A gap in a closed flex lane does not make it available.", flex, "highway"),
        scene("The crosswalk is beyond the line", "A red signal controls your approach. A stop line and a marked crosswalk lie ahead, with room for your car between them.", ["Stop at the far side of the intersection", "Pull between the stop line and the crosswalk", "Stop before the painted stop line"], 2, "The stop line marks where to wait. Leave the crosswalk clear.", crosswalk, "intersection")
      ]
    },
    {
      id: "intersections-and-speed",
      title: "Intersections and speed",
      intro: "Find conflicts before you enter and choose a speed the situation allows.",
      group: "Read the road",
      lessons: [
        lesson("Scan before you enter", "Slow down on approach. Look for traffic controls, traffic coming from both sides, people walking or biking, and anything blocking your view. Before entering from a stop, look left, right, and left again. Check that cross traffic has cleared even when your light turns green.", scanning),
        lesson("Stay in your lane through the crossing", "Hold your lane until you are clear of the intersection. When waiting behind another vehicle, leave enough room to see its rear tires. Even when another driver signals a turn, check what they actually do before entering.", layouts),
        lesson("Yield when paths cross", "Give way to oncoming traffic when turning left and to traffic on a public road when pulling out of a driveway or private road. Yield to people who are still in the intersection.", yieldRules),
        lesson("Continuous-flow intersections", "The first signal can direct you across oncoming lanes early. Then a second signal controls when you complete the left turn at the main crossing. Follow signs for right turns, which may be restricted on red.", layouts),
        lesson("Diverging diamonds and thru U-turns", "A diverging diamond can briefly put your lane on the opposite side of the bridge. A thru U-turn layout sends you through first, then to a marked U-turn and a right turn. Follow the markings, signs, and signals at each stage.", interchange),
        lesson("The limit and the conditions", "Choose a reasonable, safe speed below the posted maximum when hazards or visibility call for it. The handbook lists 25 mph in residential or business areas with no sign or special hazard and 20 mph in the listed school-zone conditions.", speed)
      ],
      questions: [
        question("You’re leaving a private driveway. A car is approaching on the public road. Who should go first?", ["You, if you’re turning right", "The driver on the public road", "You, if the driveway has no stop sign"], 1, "Yield to vehicles already on a public road when you enter from a driveway or private road.", yieldRules),
        question("Your traffic signal turns green, but a vehicle is still crossing your path. What should you do?", ["Sound the horn and enter", "Steer around the crossing vehicle", "Wait until your path is clear"], 2, "Check for cross traffic and yield to anyone still in the intersection before you proceed.", scanning),
        question("You’re halfway through the intersection and want the lane next to you. When should you move over?", ["After clearing the intersection, when safe", "While crossing, as long as you signal", "Immediately if the next lane looks less busy"], 0, "Maintain your lane through the crossing. Make the lane change when you have cleared it and can move safely.", layouts),
        question("On an unposted residential street with good visibility and no special hazards, what speed does the handbook list?", ["20 mph", "25 mph", "35 mph"], 1, "The handbook lists 25 mph in business or residential areas in the absence of a posted sign or special hazard.", speed),
        question("You’re approaching a sharp bend in heavy rain. How should you use the posted speed?", ["Match it unless other drivers slow down", "Keep it until halfway through the bend", "Treat it as an upper limit and slow before the bend"], 2, "The basic speed law requires a reasonable speed for conditions. Wet roads, poor visibility, and curves can require much less than the posted limit.", conditions)
      ],
      scenes: [
        scene("The light is green, the crosswalk is busy", "You plan to turn left at a green signal. An approaching vehicle is going straight and a pedestrian is still in the crosswalk you need to cross.", ["Turn after the oncoming car even if the pedestrian is still crossing", "Wait for the oncoming vehicle and the pedestrian", "Start the turn immediately because your light is green"], 1, "Left-turning drivers yield to oncoming traffic and people still crossing. Complete the turn only when the path is clear.", yieldRules, "intersection"),
        scene("A different side of the bridge", "Directional arrows at a diverging diamond guide your lane briefly to the other side of the bridge. Signals allow your lane to proceed.", ["Switch to the opposite lane to stay on the familiar side", "Stop in the middle of the bridge and wait", "Follow the marked lane and the signals"], 2, "This interchange briefly switches the non-freeway traffic to opposite sides. Follow the assigned lane and its controls.", interchange, "highway"),
        scene("A route through a school zone", "At school dismissal, children are walking near the road and the posted school-zone warning lights are flashing.", ["Respect the active school-zone limit and slow further if needed", "Drive at the usual street speed until someone steps out", "Maintain your existing speed and rely on the crossing guard"], 0, "Follow the active school-zone limit and adjust down further when hazards demand it. People near the road may move unpredictably.", speed, "street")
      ]
    },
    {
      id: "before-you-drive",
      title: "Before you drive",
      intro: "Set up the driver’s seat, mirrors, and restraints before the car moves.",
      group: "Control the car",
      lessons: [
        lesson("Seat and head restraint", "Sit upright so you can see well and reach the pedals easily. The handbook recommends 10 inches between your chest and the wheel. Put the head restraint against the back of your head above ear level.", seat),
        lesson("Mirrors", "Adjust the inside mirror to frame the rear window. Set the outside mirrors to give a wide look into the adjacent lanes with just a small view of your car. Use the day or night setting if your inside mirror has one.", mirrors),
        lesson("Buckle every rider", "On every trip, snug the lap belt low across the hips and the shoulder belt across the chest and shoulder. Under an arm or behind the back is a poor fit. Wait to leave until everyone is properly restrained.", belts),
        lesson("Child restraints", "Use an approved restraint that fits the child's age and size and follow the manufacturer’s instructions. Young children move from rear-facing seats to forward-facing harnesses, then to boosters as they grow. A booster helps place the adult belt across the hips and shoulder.", childSeats),
        lesson("Airbags and rear seats", "Airbags add protection when people are buckled. The rear seat is safest for children, and the handbook recommends it for children 12 and younger. Never place an infant in front of a passenger-side airbag.", airbags)
      ],
      questions: [
        question("What should the inside mirror show when you are seated normally?", ["The entire back seat", "The passenger-side door", "The rear window framed in the mirror"], 2, "Set the inside mirror to frame the rear window. Use your outside mirrors and head checks for other angles.", mirrors),
        question("Where should the lap part of the safety belt fit?", ["Snug and low across the hips", "Loosely across the stomach", "Across the upper ribs"], 0, "The lap belt sits low over the hips; the shoulder strap crosses the chest and shoulder.", belts),
        question("A short passenger’s adult belt rides up onto their stomach and neck. What should you check?", ["Whether the shoulder strap can go behind their back", "Whether an appropriate booster gives a proper belt fit", "Whether the belt can be loosened to avoid touching them"], 1, "A correctly matched booster positions the belt so it fits the child. Check the restraint maker’s instructions and choose one appropriate to their size.", childSeats),
        question("A car has front airbags. What should its front-seat riders do?", ["Use lap belts only", "Buckle only for freeway trips", "Wear their properly fitted seat belts on every trip"], 2, "Airbags are designed to work with safety belts. A properly worn lap-and-shoulder belt still matters on short trips.", airbags),
        question("Your seat is so far back that you have to stretch to press the brake. What should you change?", ["Adjust the seat upright so you can reach the pedals easily", "Lean farther back for more airbag room", "Slide to the seat edge only when braking"], 0, "Choose an upright driving position with easy pedal access and about 10 inches between your chest and the wheel.", seat)
      ],
      scenes: [
        scene("A friend is in a hurry", "You’re parked and ready to go. Your back-seat passenger says they’ll buckle after you leave because the trip is short.", ["Leave now and remind them after the first corner", "Wait until everyone is properly buckled", "Drive more slowly so they have time to buckle"], 1, "Buckle every rider before moving, for short trips and low speeds too.", belts, "dashboard"),
        scene("An infant needs a ride", "There’s an available rear seat and an approved rear-facing restraint for the infant. The front passenger seat has an airbag.", ["Use the front seat so you can reach them", "Have a rear-seat adult hold them", "Secure the rear-facing restraint in the back and buckle the infant into it"], 2, "The rear is the safest position for children. A rear-facing infant restraint belongs away from the front passenger airbag.", airbags, "dashboard"),
        scene("The mirrors moved", "Before pulling out, you notice the inside mirror is pointing down and the outside mirrors show mostly the side of your own car.", ["Stay parked and adjust for a clear rear and adjacent-lane view", "Fix them one at a time while driving down the block", "Drive using only the outside mirror on your side"], 0, "With the car parked, frame the rear window in the inside mirror and set the outside mirrors for a wide view of adjacent lanes.", mirrors, "dashboard")
      ]
    },
    {
      id: "basic-maneuvers",
      title: "Basic maneuvers",
      intro: "Start smoothly, turn from the right lane, and make room to back and park.",
      group: "Control the car",
      lessons: [
        lesson("Start and move off", "In an automatic, check that the selector is in Park. Hold the brake as you start and check the gauges. Before moving, select the right gear, scan traffic and blind spots, signal when needed, and accelerate gently.", start),
        lesson("Backing", "Check the area behind the car before getting in. Before reversing, look through the rear window and scan the sides. Back slowly, looking mainly behind you and checking the front and sides as you turn. Never back up on a freeway or interstate.", backing),
        lesson("Smooth steering and braking", "Keep both hands on the outside of the wheel unless using another control. Steer smoothly. Check behind you when slowing, ease onto the brake, and use steady pressure. Come to a complete stop where controls require it.", steering),
        lesson("Turns and turnarounds", "Signal before turning, check traffic, and use the correct lane. Stay in that lane through a multi-lane turn. Check that the area is open and clear before using a driveway or alley for a two-point turn.", turns),
        lesson("Park and secure the car", "For parallel parking, check traffic, signal, and back slowly into the gap. When parking perpendicular or at an angle, signal and center the car in the bay. Put the car in Park and set the parking brake before leaving it.", parkingManeuvers),
        lesson("Choose a legal space", "Find a space that keeps driveways, crosswalks, and hydrants clear. Next to a curb, turn the front wheels toward the curb when facing downhill and away from it when facing uphill. Put the car in Park and set the parking brake.", parking)
      ],
      questions: [
        question("What should you do before backing an unfamiliar car out of a driveway?", ["Check behind it before getting in, then look and reverse slowly", "Rely on the side mirrors alone", "Start backing first so other people know to move"], 0, "Check behind the car on foot for small objects or children, then look behind and back slowly once the area is clear.", backing),
        question("You approach a stop sign with ample room to slow. How should you brake?", ["Wait until the last moment, then brake hard", "Use smooth, steady pressure to stop completely", "Coast through slowly if clear"], 1, "The handbook recommends smooth, steady pressure and a complete stop at a stop sign.", steering),
        question("Two lanes turn left at the same intersection. Where should you go during the turn?", ["Choose whichever receiving lane looks emptiest", "Move into the inside lane if the other car slows", "Follow the lane corresponding to the one you started in"], 2, "Choose the right lane in advance and stay in that lane through a multi-lane turn.", turns),
        question("You park uphill along a curb. Which way should the front wheels face?", ["Away from the curb", "Straight ahead", "Toward the curb"], 0, "Uphill with a curb, turn the front wheels away from it and set the parking brake. Downhill with a curb, turn them toward it.", parking),
        question("You find a marked-looking space just 8 feet from a hydrant. What should you do?", ["Park if you’ll be in the car", "Find a space farther away", "Park if your hazard lights are on"], 1, "The handbook prohibits parking within 15 feet of a fire hydrant.", parking),
        question("You missed a turn and are approaching a hillcrest with a blocked view. How should you turn back?", ["Make a U-turn now if you don't see headlights", "Reverse in the travel lane", "Continue until there is a safe, legal way to turn around"], 2, "Avoid a U-turn on a curve or near a hilltop when you cannot see and be seen far enough in both directions.", turnarounds)
      ],
      scenes: [
        scene("Backing out of an angled space", "You can see the parking aisle through the rear window. A person starts down the aisle toward the area behind you.", ["Stay stopped until the person has cleared and you can check again", "Back slowly so they know you need the space", "Rely on the backup camera and keep backing"], 0, "Wait for a clear path. When backing out of a space, keep checking in all directions and move slowly.", source(34, "Exiting a parking space"), "parking"),
        scene("Downhill at the curb", "You pull alongside a curb facing downhill. You’re ready to secure the car.", ["Turn the front wheels away from the curb and leave the car in Neutral", "Turn the front wheels toward the curb and set the parking brake", "Keep the wheels straight and hold the foot brake after leaving"], 1, "On a downhill slope with a curb, point the front wheels toward the curb, put the car in Park, and set the parking brake.", parking, "parking"),
        scene("The right turn is tight", "You have signaled and checked over your right shoulder. The path is clear, and there are two receiving lanes after the turn.", ["Swing out left before starting", "Finish in the farther lane to avoid the curb", "Turn smoothly into the appropriate near lane"], 2, "Make the turn at a safe speed without cutting the corner or swinging wide, and finish in the correct lane.", turns, "intersection")
      ]
    },
    {
      id: "lane-changes-passing-exits",
      title: "Lane changes, passing, and exits",
      intro: "Make the next move easy for others to predict, even when lanes close or split.",
      group: "Control the car",
      lessons: [
        lesson("Look, signal, and move when clear", "Check ahead and behind, then use your mirrors and a head check toward the other lane. Leave a safe gap and move smoothly. Cancel the signal after completing the lane change, and wait until you have cleared an intersection before changing lanes.", checks),
        lesson("Pass with clear sight and room", "Avoid passing at intersections, near blocked sight lines, and in no-passing zones. The shoulder is for emergencies rather than passing. If someone is passing you, hold your lane and keep a steady speed.", passing),
        lesson("Zipper merges and gore areas", "In a congested lane closure, use both lanes to the merge point, then take turns. At highway ramps and splits, stay out of the wedge between solid white lines, called the gore area. Merge only where markings permit and the gap is safe.", zipper),
        lesson("Freeway habits and exits", "Keep a safe following gap and increase it under adverse conditions. Move into the exit lane early, signal, and slow once in the deceleration lane. If you miss the exit, take a later one.", exits),
        lesson("Ramp controls", "While a ramp meter is active, follow the posted instructions. Unless a sign says otherwise, one vehicle goes per green. A runaway ramp is reserved for a vehicle emergency that requires it to stop.", meters)
      ],
      questions: [
        question("Which check helps you spot a vehicle that your mirrors miss before you change lanes?", ["A glance at the instrument cluster", "A look over your shoulder toward that lane", "An extra look at the same inside mirror"], 1, "A head check toward the target lane helps you see vehicles in your blind spot.", checks),
        question("What does the handbook tell you to do when another driver is passing you?", ["Speed up to shorten the pass", "Move onto the shoulder", "Stay in your lane and keep your speed steady"], 2, "Holding your lane and a steady speed makes your movement predictable during the pass.", passing),
        question("When should you normally begin slowing for a lower freeway exit-ramp speed?", ["After moving into the deceleration lane", "In the through lane before signaling", "Only after reaching the end of the ramp"], 0, "Plan the exit and move into the deceleration lane before slowing for ramp conditions and posted speeds.", exits),
        question("The ramp meter is active and the sign gives no special instruction. The car ahead uses the green light. What do you do?", ["Go as part of the same group", "Wait for your green", "Pass the line and pull over after the light"], 1, "An active ramp meter typically releases one vehicle per green unless posted otherwise.", meters),
        question("Which area is for emergencies only on the freeway?", ["The deceleration lane", "The rightmost through lane", "The shoulder outside the solid white edge line"], 2, "The strip beyond the solid white edge line is the emergency lane, not a lane for overtaking or ordinary stops.", freeway),
        question("How early does the handbook say to signal before beginning a lane change?", ["At least two seconds before moving", "Only after crossing the lane line", "Only if a driver is visible behind you"], 0, "Signal for two seconds before beginning a lane change. You still need to make sure the lane is clear.", signaling)
      ],
      scenes: [
        scene("One lane closes ahead", "Traffic is slow in both of the marked lanes. A construction taper ahead narrows them to one.", ["Block the other lane so everyone gets in line", "Use both lanes to the merge point, then alternate", "Pull into the shoulder to bypass the taper"], 1, "In a congested closure, take turns at the merge point. Blocking a lane early defeats the zipper merge.", zipper, "highway"),
        scene("Your exit just passed", "You are still in a through lane and have already reached the solid white wedge at the ramp split.", ["Cross the wedge before it gets wider", "Stop and back up to the entrance of the exit lane", "Stay in your lane and take the next usable exit"], 2, "Driving in the gore area is prohibited. Continue on the freeway and choose a later exit instead of crossing the solid markings.", zipper, "highway"),
        scene("A slow vehicle ahead", "You are behind a slower car on a two-way road. A hill crest blocks your view of oncoming traffic.", ["Stay behind with a safe gap until a legal, clear pass is possible", "Start passing because the vehicle ahead is moving slowly", "Move onto the shoulder and pass on the right"], 0, "Do not pass when a hill blocks the view. Stay behind at a safe distance until there is sufficient visibility and the markings allow a pass.", passing, "street")
      ]
    }
  ];
}
