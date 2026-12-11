(() => {
  // The handbook prints page 1 on PDF page 11.
  const handbook = (printedPage, section) => ({
    page: printedPage + 10,
    label: `p. ${printedPage} · ${section}`
  });

  const distractions = handbook(56, "Distractions");
  const aggression = handbook(56, "Aggressive driving");
  const animals = handbook(57, "Avoiding collisions with animals");
  const desert = handbook(57, "Desert driving");
  const fatigue = handbook(58, "Fatigue");
  const flooding = handbook(58, "Flooding");
  const phones = handbook(58, "Handheld wireless communication");
  const workZones = handbook(59, "Highway work zones");
  const lightning = handbook(60, "Lightning");
  const mountains = handbook(60, "Mountain driving");
  const night = handbook(60, "Night driving");
  const rural = handbook(61, "Rural roads");
  const skids = handbook(62, "Skidding");
  const planning = handbook(62, "Trip planning");
  const submerged = handbook(62, "Vehicle submerged underwater");
  const heat = handbook(63, "Hot weather");
  const cold = handbook(63, "Cold weather");
  const crash = handbook(65, "Crashes");
  const defensive = handbook(65, "Defensive driving");
  const emergency = handbook(66, "Emergencies and avoiding crashes");
  const breakdown = handbook(67, "Breakdowns and vehicle failures");
  const dropOffs = handbook(68, "Uneven surfaces and drop-offs");
  const financial = handbook(68, "Financial responsibility");
  const coverage = handbook(69, "Insurance coverage");
  const reports = handbook(69, "Release of crash reports");
  const bicycle = handbook(74, "Bicycles and vulnerable road users");
  const passingBikes = handbook(75, "Passing bicyclists");
  const electricBikes = handbook(76, "Electric-assisted bicycles");
  const emergencyVehicles = handbook(77, "Emergency vehicles and Move Over law");
  const trucks = handbook(79, "Sharing the road with large trucks");
  const truckNoZones = handbook(80, "Truck blind spots");
  const mobility = handbook(81, "Mobility vehicles");
  const scooters = handbook(81, "Motor-assisted scooters");
  const motorcycles = handbook(81, "Motorcycles");
  const filtering = handbook(82, "Motorcycle lane filtering");
  const pedestrians = handbook(82, "Pedestrians");
  const crosswalks = handbook(83, "Pedestrian safety at crosswalks");
  const pedestrianVehicles = handbook(84, "Pedestrian vehicles");
  const trafficStops = handbook(84, "Police and traffic stops");
  const slowVehicles = handbook(84, "Slow-moving vehicles");
  const allTerrain = handbook(85, "Street-legal all-terrain vehicles");
  const buses = handbook(36, "School bus stopping");
  const railSignals = handbook(87, "Railroad crossing signs and signals");
  const railSafety = handbook(88, "Railroad safety and light rail");

  const lesson = (title, text, source) => ({title, text, source});
  const question = (prompt, options, correct, explanation, source) => ({
    prompt, options, correct, explanation, source
  });
  const scene = (title, prompt, options, correct, explanation, source, visual) => ({
    title, prompt, options, correct, explanation, source, visual
  });

  globalThis.hazardModules = [
    {
      id: "people-and-smaller-vehicles",
      title: "People and smaller vehicles",
      intro: "Look twice for people on foot, on wheels, and on two wheels.",
      group: "Share the road",
      lessons: [
        lesson("Crosswalks and white canes", "Slow before turning across a crosswalk. Stop for a pedestrian crossing your side of the roadway. Come to a complete stop when a person crossing uses a white cane or guide dog.", pedestrians),
        lesson("Give bicycles room", "Bicycles have the rights and duties of other vehicles on the road. Yield when a bike lane or path crosses your route, and check for bikes before turning or opening a door.", bicycle),
        lesson("Pass only when there is space", "Give a bicyclist or other vulnerable road user at least three feet when you pass. Wait when the road, visibility, or traffic does not leave room for a safe pass.", passingBikes),
        lesson("Watch for e-bikes and scooters", "The handbook distinguishes pedal-assist and motor-propelled classes of electric-assisted bicycles. Motor-assisted scooters have their own roadway restrictions. Scan for riders and give them room to react.", electricBikes),
        lesson("Motorcycles use a full lane", "Give riders a whole lane and space to react. Utah allows lane filtering under specific conditions around stopped traffic. Riding between moving lanes of traffic at higher speeds is lane splitting.", filtering),
        lesson("Recognize mobility and pedestrian vehicles", "The handbook describes both types as vehicles designed for use by people with disabilities. A mobility vehicle permit may allow use on public roadways under specified conditions.", mobility)
      ],
      questions: [
        question("What is the minimum space to leave when passing a bicyclist who is riding ahead?", ["One foot", "Three feet", "Two feet"], 1, "Utah requires at least three feet when passing a bicyclist or other vulnerable road user. Wait if there is no safe gap.", passingBikes),
        question("A vehicle is stopped just before a crosswalk. Why should you stay behind it?", ["A crossing pedestrian may be hidden by the vehicle", "The crosswalk is closed whenever a car is there", "The stopped vehicle has reserved both lanes"], 0, "Never pass a vehicle stopped at a crosswalk. Pedestrians may be crossing where you cannot see them.", crosswalks),
        question("A motorcyclist is riding near the edge of their lane. How much lane space should you give them?", ["Half the lane", "The full lane only at intersections", "The entire lane"], 2, "Give motorcyclists a whole lane. They may need to move within it to avoid pavement hazards.", motorcycles),
        question("What is true of a Utah motor-assisted scooter?", ["It may use a public parking structure", "It may not use a highway with four or more lanes", "Its rider follows car rules on every road"], 1, "The handbook lists several places where motor-assisted scooter use is prohibited, including highways with four or more lanes.", scooters),
        question("What is a pedestrian vehicle designed for?", ["Use by someone with a disability", "Carrying road maintenance equipment", "Replacing a motorcycle on a freeway"], 0, "Pedestrian vehicles are designed for use by people with disabilities. Stay alert around these and other hard-to-see road users.", pedestrianVehicles)
      ],
      scenes: [
        scene("The hidden crosswalk", "You are in the left lane. A car in the right lane stops just before the crosswalk, blocking your view.", ["Pass slowly to see around it", "Stop before the crosswalk and wait until it is clear", "Flash your lights and keep going"], 1, "Another driver may have stopped for someone you cannot see. Stop before the crosswalk and let anyone crossing clear your path.", crosswalks, "intersection"),
        scene("No room to pass", "A cyclist is ahead. An oncoming car and a bend make it impossible to leave a safe gap.", ["Stay behind until there is a clear, safe passing opportunity", "Squeeze by as long as your tires stay in your lane", "Sound your horn so the cyclist moves off the road"], 0, "Wait for a clear view and enough space to pass safely. Passing requires a gap of at least three feet in Utah.", passingBikes, "street"),
        scene("A rider in the next lane", "You want to change lanes. Your mirror looked clear, but a motorcycle may be beside your rear door.", ["Signal and move over immediately", "Rely on the other rider to brake", "Make a shoulder check before moving"], 2, "Motorcycles can disappear into your blind spot. Use mirrors and a shoulder check and move over only when clear.", motorcycles, "highway")
      ]
    },
    {
      id: "large-and-special-vehicles",
      title: "Large and special vehicles",
      intro: "Recognize when trucks, buses, emergency vehicles, and slow traffic need extra space.",
      group: "Share the road",
      lessons: [
        lesson("Stay visible to truck drivers", "Large trucks have blind spots in front, behind, and on both sides. If you cannot see the driver in a side mirror, assume they cannot see you. Avoid sitting alongside the truck.", truckNoZones),
        lesson("Make room for wide turns", "Large trucks may move left first to complete a right turn. Watch their signals and stay back so the truck has room to finish the turn.", trucks),
        lesson("Red lights on a school bus", "On a two-lane road or a four-lane undivided road, both directions stop for flashing red bus lights. On a divided road with at least four lanes or a road with at least five lanes and a shared center turn lane, traffic going the opposite way may continue with caution.", buses),
        lesson("Yield or move over", "For an approaching emergency vehicle using warning devices, pull to the right and stop. When passing a roadside vehicle with its hazard lights flashing, slow down and make space. Move to a lane farther away when it is safe and practical.", emergencyVehicles),
        lesson("Look for slow-moving traffic", "An orange and red triangle warns of a slow-moving vehicle. Expect farm equipment and horse riders on rural roads. Give them room and avoid startling horses with your horn or engine.", slowVehicles),
        lesson("ATVs on the road", "Some all-terrain and utility vehicles can be registered for street use under Utah requirements. Share the lane safely with them and look for their signals as you would around other vehicles.", allTerrain)
      ],
      questions: [
        question("A truck signals right but first moves toward the left side of its lane. What might it be doing?", ["Making room to turn right", "Inviting you to pass on its right", "Giving you priority to turn"], 0, "Large trucks can need extra width to clear the curb when turning right. Give the truck room to finish.", trucks),
        question("Where is a truck's largest side blind spot?", ["On its left side at the front bumper", "Directly next to both headlights", "On its right side behind the cab"], 2, "The right-side blind spot begins behind the cab and runs along the truck. Avoid lingering beside it.", truckNoZones),
        question("On an ordinary two-lane road, which traffic stops for a school bus with flashing red lights?", ["Traffic behind the bus only", "Traffic in both directions", "Traffic approaching the bus only"], 1, "Both directions must stop on a two-lane road. Stay stopped until the flashing red signal ends.", buses),
        question("A roadside vehicle is stopped outside a legal parking area and its hazard lights are flashing. What does Utah's Move Over guidance call for?", ["Slow down, give room, and move over when safe and practical", "Keep your speed if you can see the vehicle", "Stop alongside it to ask whether anyone needs help"], 0, "Slow down and give the stopped vehicle room. Use a lane farther away if you can safely do so.", emergencyVehicles),
        question("What does an orange and red triangle on the back of a vehicle indicate?", ["The vehicle is about to turn", "The vehicle has a backup camera", "The vehicle moves slowly"], 2, "The triangle marks slow-moving vehicles. Expect to close the distance quickly and adjust your speed.", slowVehicles)
      ],
      scenes: [
        scene("The school bus across the road", "On a two-lane street, an oncoming school bus stops and displays alternating red lights.", ["Continue because the bus is going the other way", "Stop before reaching the bus and wait for the red lights to stop", "Pass at walking speed if the lane looks clear"], 1, "Traffic in both directions stops on a two-lane road. Children can enter the roadway from either side.", buses, "street"),
        scene("Ambulance behind you", "An ambulance approaches from behind with lights and a siren. The right side of the road is clear.", ["Stop in the middle of your lane", "Speed up until the siren is farther away", "Pull to the right and stop until it passes"], 2, "Yield to the approaching ambulance by moving to the right and stopping. Check traffic before pulling back out.", emergencyVehicles, "street"),
        scene("The truck needs its turn", "A truck signals a right turn and swings left. A gap opens between it and the curb.", ["Stay back until the truck finishes turning", "Move through the gap before the truck starts to turn", "Match the truck's speed beside it"], 0, "A gap beside a turning truck can close quickly as its rear wheels follow a tighter path. Stay well back.", truckNoZones, "intersection")
      ]
    },
    {
      id: "rail-crossings-and-traffic-stops",
      title: "Rail crossings and traffic stops",
      intro: "Make safe decisions at train crossings and during a police stop.",
      group: "Share the road",
      lessons: [
        lesson("Read the crossing", "A round railroad warning sign or pavement marking alerts you to tracks ahead. A crossbuck marks the crossing itself. Yield to trains and check all tracks before crossing.", railSignals),
        lesson("Wait for the signals", "Stop when red lights flash, bells ring, or a gate lowers. Stay stopped until gates are raised and lights stop flashing. Look for a second train on a different track.", railSignals),
        lesson("Clear the tracks completely", "Leave space to fit your entire vehicle beyond the tracks before crossing. This applies to light rail as well as freight tracks. A train may come from either direction.", railSafety),
        lesson("Get clear of a stalled vehicle", "If a vehicle stalls on the tracks, get everyone out and away from the tracks immediately and notify authorities. The handbook explains how to move away from an approaching train and its debris path.", railSafety),
        lesson("Stop safely for police", "Move to a safe spot on the right, put the vehicle in park, and switch the engine off. Stay buckled inside unless asked to get out. Keep your hands visible and reach slowly for documents when asked.", trafficStops)
      ],
      questions: [
        question("What do flashing red lights at a railroad crossing require?", ["Cross if the barrier is still upright", "Slow, then cross at your discretion", "Stop and wait until the warning has ended and the way is clear"], 2, "Flashing red lights require a stop. Check all tracks before proceeding when the warning has ended.", railSignals),
        question("When can you enter tracks with backed-up traffic beyond them?", ["When there is room for your entire vehicle beyond the tracks", "When the car behind you starts to honk", "When there is room to stop on the first rail"], 0, "Wait until your entire vehicle can clear the tracks. Standing traffic beyond the crossing can trap your vehicle.", railSafety),
        question("What should you do first if your vehicle stalls on the tracks?", ["Try repeatedly to start it with everyone buckled in", "Get everyone out and away from the tracks", "Wait in the car with your hazard lights on"], 1, "People come first. Get everyone out and clear of the tracks immediately, then notify authorities.", railSafety),
        question("After stopping safely for a police officer, what should you do?", ["Stay inside, keep your seat belt on, and keep hands visible", "Get out and walk back to the patrol car", "Retrieve paperwork before the officer approaches"], 0, "Stay parked and buckled unless asked to get out. Keep hands visible and wait for the officer to ask for documents.", trafficStops),
        question("At a public railroad crossing, what tells you it is a railroad crossing?", ["A rectangular speed limit sign", "A street name sign", "A crossbuck sign"], 2, "A crossbuck marks a public railroad crossing. A sign below it may show the number of tracks.", railSignals)
      ],
      scenes: [
        scene("The second set of tracks", "One train passes. The crossing has two sets of tracks and the red lights are still flashing.", ["Cross after the first train as long as its last car is clear", "Stay stopped until the gates are up, the lights stop, and both tracks are clear", "Follow the next car around the gate"], 1, "Another train could approach on the second track. Wait for the warnings to end and confirm both tracks are clear.", railSignals, "rail"),
        scene("Traffic past the light rail", "The light rail gates are up, but a line of cars has stopped just beyond the tracks. Your whole car will not fit on the far side.", ["Wait before the crossing until there is enough room", "Cross and stop with the rear of your car on the rails", "Follow the next car closely to make room"], 0, "A clear signal is only one check. Leave enough room to clear the crossing completely before you enter.", railSafety, "rail"),
        scene("Flashing lights behind you", "A marked patrol car signals you to pull over. You can see a safe place on the right ahead.", ["Stop in your current travel lane", "Pull to the left even though the right is clear", "Pull to the safe spot on the right and stay buckled in park"], 2, "Move to a safe spot on the right, put the car in park, turn off the engine, and stay buckled with your hands visible.", trafficStops, "street")
      ]
    },
    {
      id: "attention-and-judgment",
      title: "Attention and judgment",
      intro: "Keep your attention on the road in traffic, on long drives, and through construction.",
      group: "Handle hazards",
      lessons: [
        lesson("Set up before you leave", "Set navigation, silence notifications, and secure loose items before driving. If something falls or needs your attention, pull over safely before dealing with it.", distractions),
        lesson("Put your phone away", "Utah restricts manually reading or sending messages, typing, and other handheld device use while driving a moving vehicle. Plan to use your phone after pulling over and parking safely.", phones),
        lesson("Change the plan when you are tired", "Yawning, drifting, missing signs, or forgetting the last few miles can signal drowsiness. Stop driving at a safe rest area or exit. Schedule breaks before a long trip and check medicines for warnings about drowsiness.", fatigue),
        lesson("Let an aggressive driver go", "Give an aggressive driver room and stay calm. Avoid gestures, retaliation, or trying to correct how others drive.", aggression),
        lesson("Orange signs signal a work zone", "Slow down, add following room, and expect cones, narrow lanes, heavy equipment, and flaggers. Follow the posted directions through the zone, even when no workers are visible.", workZones)
      ],
      questions: [
        question("When is the best time to enter your destination into navigation?", ["When the car in front starts moving", "Before you leave while safely parked", "As soon as you miss your turn"], 1, "Set navigation before moving so you can keep your eyes and attention on the road.", distractions),
        question("What can be an early sign of drowsy driving?", ["Not remembering the last few miles", "Seeing an orange road sign", "Hearing normal tire noise on dry pavement"], 0, "Memory gaps, repeated yawning, and drifting from your lane can all warn that you are too tired to drive.", fatigue),
        question("An aggressive driver honks and makes a gesture. What should you do?", ["Get alongside to respond", "Brake to make them back away", "Stay calm and give them room"], 2, "Patience and space help keep an encounter from escalating.", aggression),
        question("A work zone has orange signs and narrow lanes, but you see no workers. How should you drive?", ["Drive faster to clear the area", "Slow down and keep extra following room", "Ignore the work-zone signs until you see a worker"], 1, "Narrow lanes, rough pavement, and changed traffic patterns can still be hazardous. Follow the posted directions until the zone ends.", workZones),
        question("Which activity is restricted when you are operating a moving vehicle?", ["Reading a road sign", "Checking mirrors before turning", "Manually typing a text on a handheld phone"], 2, "Utah restricts manually entering, reading, or sending messages and other handheld tasks while driving a moving vehicle.", phones)
      ],
      scenes: [
        scene("A message comes in", "Your phone lights up while you are moving. You are expecting a message about where to meet a friend.", ["Wait until you can park safely to check it", "Read it while holding the phone below the window", "Slow down and read it while rolling"], 0, "Keep your attention on driving. Check the message after you have pulled over and parked safely.", phones, "dashboard"),
        scene("Lanes get narrow", "Orange barrels funnel traffic through a work zone. The car ahead is braking.", ["Close the gap so nobody gets between you", "Slow down and leave more space to stop", "Drive onto the shoulder to bypass the queue"], 1, "Speed and following room matter in work zones. Expect sudden stops, changing lanes, and workers or equipment.", workZones, "highway"),
        scene("Rumble strip", "After a long evening drive, your tires touch a rumble strip and you realize you cannot remember the last few miles. A rest area exit is ahead.", ["Turn up the radio and keep driving to the destination", "Drive faster so you arrive sooner", "Take the exit and stop driving to rest"], 2, "Drifting and memory gaps can signal fatigue. Use a safe exit or rest area and stop driving to rest.", fatigue, "highway")
      ]
    },
    {
      id: "utah-roads-and-trip-planning",
      title: "Utah roads and trip planning",
      intro: "Plan a route and recognize what changes after dark or far from town.",
      group: "Handle hazards",
      lessons: [
        lesson("Plan what you can", "Check tires, lights, brakes, fluids, and visibility before leaving. Know your route and identify rest, food, and fuel stops before driving.", planning),
        lesson("Desert distances add up", "Bring enough water and fuel and know where your road leads. Watch for temperature changes and long stretches without services.", desert),
        lesson("Mountain grades", "Look for steep-grade and curve warnings. Choose a safe speed and a lower gear on long descents so you can manage your speed without relying on the brakes alone.", mountains),
        lesson("Gravel and narrow rural roads", "Gravel offers less traction. Slow down, leave extra room, and be ready to stop where crops, hills, or trees limit your view. Take turns at a one-lane bridge.", rural),
        lesson("Nighttime takes more room", "Drive at a speed that lets you respond within what you can see. Dim high beams for oncoming traffic and when close behind another vehicle.", night),
        lesson("Look beyond the lane", "Watch both sides of the road for wildlife, especially at dawn or dusk. Slow down if an animal is near the roadway, and expect another one may follow.", animals)
      ],
      questions: [
        question("What should you do before starting a trip to an unfamiliar part of Utah?", ["Decide on fuel stops and check tires and lights", "Wait until you are moving to choose your route", "Check the vehicle only after the first stop"], 0, "Plan the route and rest and fuel stops before departure. Check the vehicle's important systems before you leave.", planning),
        question("Which part of your trip deserves special attention on remote desert roads?", ["The nearest car wash", "How many intersections have turn arrows", "How much fuel and water you have"], 2, "Remote desert roads can lack services. Carry enough fuel and water and stick to routes you understand.", desert),
        question("How should you handle speed on a long downhill mountain grade?", ["Coast in neutral to save fuel", "Select a safe speed and use a lower gear", "Leave it to the vehicle ahead to set your speed"], 1, "Gravity increases speed on a descent. A lower gear and safe speed help you stay in control.", mountains),
        question("What should you do on a loose gravel road?", ["Slow down and increase your following distance", "Use the same speed and gap as on dry pavement", "Follow the vehicle ahead closely so you can see its path"], 0, "Gravel reduces traction, so leave more time and room for slowing and stopping.", rural),
        question("When another car approaches at night and your high beams are on, what should you do?", ["Keep them on until the car is alongside you", "Look directly at its headlights", "Switch to low beams before the vehicles reach each other"], 2, "Dim high beams early enough to avoid blinding oncoming drivers.", night)
      ],
      scenes: [
        scene("Wildlife at dusk", "A deer is at the edge of the road just after sunset. The area is marked for animal crossings.", ["Keep your speed because the deer is still off the road", "Slow down and watch for that deer and others nearby", "Focus on the center line and ignore the roadside"], 1, "Animals can move suddenly and others may follow. Slow down and scan both sides of the road.", animals, "street"),
        scene("A one-lane bridge", "You approach a one-lane rural bridge. A car from the opposite direction reached the bridge first.", ["Wait for the other car to clear the bridge", "Enter if your car is narrower", "Drive onto the bridge to see whether you both fit"], 0, "Traffic takes turns on a one-lane bridge. Give the first arrival room to get across.", rural, "street"),
        scene("A steep descent", "A warning sign marks a long downhill grade ahead. You have room to adjust your speed before the grade.", ["Accelerate to finish the descent quickly", "Shift into neutral before the slope", "Slow to a safe speed and select a lower gear"], 2, "Prepare before you descend. A lower gear helps control speed so the brakes do not do all the work.", mountains, "highway")
      ]
    },
    {
      id: "weather-and-loss-of-traction",
      title: "Weather and loss of traction",
      intro: "Choose better visibility, more stopping room, or a different route when conditions change.",
      group: "Handle hazards",
      lessons: [
        lesson("Ice can be hard to see", "A shiny wet-looking patch may be black ice. Slow down and leave more room. If you skid, ease off the accelerator, steer gently in the direction the rear wheels are skidding, and avoid slamming on the brakes.", skids),
        lesson("Cold weather reduces visibility", "Clear snow and ice before leaving and use low beams in fog, rain, or snow. Bridges, ramps, and overpasses can freeze before nearby roads.", cold),
        lesson("Do not cross a flooded road", "Turn around and choose another route. Water can hide a washed-out road even if it appears shallow. If there is no other route, wait on higher ground.", flooding),
        lesson("Lightning", "A substantial building provides shelter. In a hard-topped vehicle, close the windows and doors and avoid touching metal surfaces during the storm.", lightning),
        lesson("Heat changes vehicle conditions", "Check tires and fluid levels before driving in extreme heat. Watch the temperature gauge, and stop in a safe place if it shows the engine is overheating.", heat)
      ],
      questions: [
        question("If an otherwise clear road is freezing, where is ice especially likely to form first?", ["In the driest part of a covered garage", "On a bridge or overpass", "Only on roads with a low speed limit"], 1, "Bridges and overpasses can freeze before the road around them. Approach with extra care.", cold),
        question("What response fits an ordinary loss-of-traction skid in the handbook?", ["Ease off the accelerator and steer gently toward the skid", "Accelerate and steer sharply", "Slam on the brakes and jerk the steering wheel"], 0, "Ease off the accelerator, steer gently in the direction the rear wheels are skidding, and straighten when traction returns.", skids),
        question("What should you do if standing floodwater covers your route?", ["Follow another vehicle through", "Drive through if the pavement looks close", "Turn around and use a different route"], 2, "The depth and road condition can be impossible to judge. Turn around instead of entering floodwater.", flooding),
        question("What is appropriate shelter during lightning if you are already in a hard-topped car?", ["Keep doors and windows closed and avoid metal surfaces", "Open the doors to let the air move", "Move into an open vehicle of the same size"], 0, "A closed hard-topped vehicle can provide shelter during lightning. A substantial building is another option.", lightning),
        question("Which headlight setting does the handbook recommend for fog or snow?", ["Parking lights alone", "Low beams", "High beams"], 1, "Use low beams to reduce the glare reflected back from fog, rain, or snow.", cold)
      ],
      scenes: [
        scene("Water across the road", "After heavy rain, water covers the pavement ahead. You cannot tell where the road surface is under it.", ["Drive through slowly in the middle of the road", "Turn around and find another route", "Cross as soon as the first car makes it through"], 1, "Even shallow-looking floodwater can hide a dip or washed-out pavement. Turn around and avoid the flooded road.", flooding, "weather"),
        scene("A foggy climb", "Visibility drops as you enter dense fog. Your high beams make the fog appear brighter.", ["Switch to low beams, slow down, and add space", "Keep high beams on and follow the taillights ahead closely", "Turn off your headlights while moving"], 0, "Low beams reduce glare. Slower speed and more following space give you time to respond to what you can see.", cold, "weather"),
        scene("The gauge is in the red", "On a hot day, the coolant temperature gauge rises above its normal range and stays there.", ["Continue until you reach your destination", "Drive faster for more airflow", "Look for a safe place to stop as soon as possible"], 2, "High coolant temperature can signal a fault. The handbook advises stopping as soon as you safely can when the gauge exceeds the safe range.", heat, "dashboard")
      ]
    },
    {
      id: "vehicle-emergencies",
      title: "Vehicle emergencies",
      intro: "Plan your response before a tire, engine, or other important system fails.",
      group: "Handle hazards",
      lessons: [
        lesson("Drive defensively", "Look ahead, watch other road users, and leave enough room to respond when someone makes a mistake. Keep the vehicle maintained and bring basic supplies for an emergency.", defensive),
        lesson("Take warning lights seriously", "If a brake warning light indicates a brake problem, stop safely and get help. In an emergency stop with working ABS, press the brake firmly and keep pressure on it, even if the pedal pulses.", breakdown),
        lesson("Tire blowout or pavement drop-off", "Grip the wheel, ease off the accelerator, and slow gradually. After a blowout, steer straight and pull off when safe. If your wheels drop off the pavement, slow before steering back onto the road.", dropOffs),
        lesson("Loss of power or stuck accelerator", "If the engine stops, keep a firm grip and brake gently as you look for a safe place to pull off. If the accelerator sticks and the vehicle keeps speeding up, shift to neutral, steer smoothly, and pull off safely.", breakdown),
        lesson("Make a breakdown visible", "When you can, get well away from moving traffic. Use your hazard lights and call for assistance from a safe place.", emergency),
        lesson("Vehicle in water", "Begin getting out immediately. Unbuckle and use a side window if you can open it. Assess the current before trying to swim away.", submerged)
      ],
      questions: [
        question("How does defensive driving help when another road user makes a mistake?", ["You have space and time to respond", "Other drivers must give you priority", "You can always avoid slowing down"], 0, "Scan ahead and leave a cushion of space so an unexpected choice by another driver is less likely to become a crash.", defensive),
        question("How should you brake in an emergency with working anti-lock brakes?", ["Tap the pedal repeatedly", "Release the brake if you feel pulsing", "Press firmly and keep steady pressure"], 2, "ABS can vibrate or pulse. Maintain pressure so it keeps helping you brake and steer.", breakdown),
        question("If a tire blows out, what should you do first?", ["Keep a firm grip, steer straight, and ease off the accelerator", "Brake as hard as possible", "Turn sharply onto the shoulder"], 0, "Hold the wheel firmly and help the vehicle slow gradually before pulling off in a safe place.", breakdown),
        question("Your tires drop off the edge of the pavement. What should you do before returning to the road?", ["Immediately jerk the wheel back onto the road", "Slow down gradually while keeping the vehicle steady", "Speed up to make it easier to get the tires over the edge"], 1, "Keeping the vehicle under control and slowing first helps you return to pavement without overcorrecting.", dropOffs),
        question("If your car enters water and a side window still opens, what is the handbook's immediate priority?", ["Wait for water to enter and level out", "Call someone before unbuckling", "Unbuckle, open the window, and begin getting out"], 2, "The car can sink quickly. Use the available window and begin getting out immediately.", submerged)
      ],
      scenes: [
        scene("A sudden vibration", "You hear a loud pop, the car starts pulling to one side, and there is room to stop off the roadway ahead.", ["Brake hard and turn sharply now", "Grip the wheel, steer straight, and slow gradually before pulling off", "Accelerate until the steering feels normal"], 1, "A blowout can pull the car off course. Maintain steering control, slow gradually, and pull off safely.", breakdown, "highway"),
        scene("A breakdown on the freeway", "The engine loses power, but you still have steering and enough momentum to reach a nearby safe pull-off.", ["Stop in the travel lane and look under the hood", "Continue in the lane until the car stops completely", "Move to the safe pull-off, use hazard lights, and call for help"], 2, "Moving well away from traffic makes a disabled car less likely to be hit. Use your hazards and call for help from a safe place.", emergency, "highway"),
        scene("Engine stops on the road", "The engine suddenly shuts off while the car is still rolling. Steering feels heavier than usual.", ["Keep a firm grip, brake gently, and steer to a safe pull-off", "Let go of the steering wheel until power returns", "Stomp on the brake and stop wherever you are"], 0, "Steering and braking can be harder when the engine stops. Keep control, slow down, and look for a safe place to leave the roadway.", breakdown, "street")
      ]
    },
    {
      id: "crash-response-and-insurance",
      title: "Crash response and insurance",
      intro: "Know what to do after a crash and what information and insurance to keep on hand.",
      group: "Handle hazards",
      lessons: [
        lesson("Stop and check for injuries", "Stop and remain after a crash. Call 911 immediately if someone is injured or killed or the reporting threshold for property damage is met. Give reasonable assistance and avoid moving a seriously injured person unless there is an immediate danger.", crash),
        lesson("Exchange details and clear traffic when appropriate", "For a property-only crash, a drivable vehicle may be moved to a nearby safe spot out of the traffic lanes. Remain there and share your name, address, registration, and insurance details. If you hit an unattended vehicle and cannot find its owner, leave the required information.", crash),
        lesson("Understand financial responsibility", "Utah requires proof of financial responsibility, usually through vehicle insurance. Keep proof of insurance available when driving. In some cases after a suspension or unpaid crash judgment, the state requires future proof such as an SR-22.", financial),
        lesson("Know what coverage is for", "Liability insurance applies to harm you cause to others. Personal injury protection can provide basic injury benefits regardless of fault. Collision and comprehensive coverage cover different kinds of damage to your own vehicle.", coverage),
        lesson("Know who can obtain a crash report", "Crash reports are protected. The handbook lists who may receive them, including involved people and certain authorized representatives and insurers. Publicly released information is limited.", reports)
      ],
      questions: [
        question("If someone is injured in a crash you were involved in, what should you do?", ["Continue driving to find a quieter place", "Stop and call 911 immediately", "Wait to see whether another driver reports it"], 1, "Stop, notify emergency services, and render reasonable assistance. Avoid moving a seriously injured person unless safety requires it.", crash),
        question("Which information should drivers exchange after a crash?", ["Names, addresses, vehicle registration numbers, and insurance information", "Only the vehicles' colors and models", "Only the name of the nearest road"], 0, "The handbook identifies contact details, registration, and insurance information as the items drivers must exchange.", crash),
        question("Which coverage provides some basic injury benefits without first deciding fault?", ["Comprehensive", "Collision", "Personal injury protection"], 2, "Personal injury protection is also called no-fault coverage. It provides some basic benefits for bodily injury regardless of fault.", coverage),
        question("What does Utah's Financial Responsibility Act require?", ["A new vehicle after every crash", "Financial security for driving, usually through insurance", "Collision coverage on every car"], 1, "Drivers must have the required financial security. Vehicle insurance is the usual way to meet that requirement.", financial),
        question("Are full crash reports freely available to anyone who asks?", ["Yes, as long as they know the street name", "Yes, as long as the report involves property damage", "No. Access is limited by law"], 2, "Crash reports are protected, and the law limits who can get them and what may be publicly released.", reports)
      ],
      scenes: [
        scene("Someone is hurt", "Two cars collide. A passenger appears seriously injured. There is no fire or other immediate threat at their location.", ["Move the passenger before calling for help", "Call 911, stay at the scene, and offer reasonable assistance without moving them", "Exchange insurance information and leave first"], 1, "An injury crash requires immediate reporting. Avoid moving someone with a serious injury unless it is necessary to prevent further harm.", crash, "street"),
        scene("A blocked travel lane", "You are involved in a minor crash. Everyone confirms they are unhurt. Both cars can be driven and there is a safe pull-off immediately ahead.", ["Move to the safe pull-off and remain there to exchange details", "Drive home and wait for the other driver to call", "Stand in the travel lane to compare vehicle damage"], 0, "For a property-only crash, the handbook allows moving a vehicle out of traffic to an appropriate safe place. Stay there and complete the required steps.", crash, "street"),
        scene("The parked car is unattended", "You scrape an unattended car while parking. You stop and try to find its owner but cannot.", ["Leave once no one is looking", "Leave only the first name of your insurance company", "Leave a note with your name and address and your vehicle's plate number"], 2, "If the owner cannot be found, leave the required identifying information at the vehicle. Follow any reporting requirements that apply.", crash, "parking")
      ]
    }
  ];
})();
