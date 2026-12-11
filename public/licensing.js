(() => {
  const permitGroup = "Get ready for the real permit";
  const responsibilityGroup = "Know your responsibilities";

  const references = {
    definitions: { page: 11, label: "p. 1 · Definitions" },
    residents: { page: 14, label: "p. 4 · Residents" },
    compact: { page: 15, label: "p. 5 · Driver License Compact" },
    driverEducation: { page: 16, label: "p. 6 · Driver education and learner permits" },
    learnerPermit: { page: 17, label: "p. 7 · Entry-level learner permit" },
    youthfulRestrictions: { page: 18, label: "p. 8 · Youthful driver restrictions" },
    fees: { page: 19, label: "p. 9 · Driver license fees" },
    licenseTypes: { page: 20, label: "p. 10 · License types" },
    endorsements: { page: 22, label: "p. 12 · Endorsements and restrictions" },
    application: { page: 23, label: "p. 13 · Obtaining a driver license" },
    identity: { page: 24, label: "p. 14 · Identity and residency requirements" },
    residencyProof: { page: 25, label: "p. 15 · Residency and mailing address verification" },
    transfers: { page: 28, label: "p. 18 · Out-of-state license and renewal" },
    address: { page: 29, label: "p. 19 · Replacement, expired licenses, address changes, and ID cards" },
    health: { page: 30, label: "p. 20 · Health conditions and driving safety" },
    forms: { page: 31, label: "p. 21 · Visual disorders and medical forms" },
    driverReview: { page: 32, label: "p. 22 · Driver review" },
    examinations: { page: 33, label: "p. 23 · Examinations" },
    skillsTest: { page: 34, label: "p. 24 · Preparing for the driving skills test" },
    effects: { page: 61, label: "p. 51 · Effects of alcohol and drugs" },
    under21: { page: 62, label: "p. 52 · Under 21 and alcohol law" },
    alcoholRestrictions: { page: 63, label: "p. 53 · Implied consent, alcohol restrictions, and boating" },
    interlock: { page: 64, label: "p. 54 · Ignition interlock and impound" },
    interdiction: { page: 65, label: "p. 55 · Alcohol-sale restriction on an ID or license" },
    drivingRecord: { page: 80, label: "p. 70 · License misuse and driving records" },
    suspension: { page: 81, label: "p. 71 · Suspension and revocation" },
    points: { page: 82, label: "p. 72 · Point system" },
    pointRemoval: { page: 83, label: "p. 73 · Removing points" },
    assistance: { page: 100, label: "p. 90 · Driver assistance systems and brakes" },
    equipment: { page: 101, label: "p. 91 · Lights, parking brake, and equipment" },
    visibility: { page: 102, label: "p. 92 · Visibility, safety chains, and lights" },
    towing: { page: 103, label: "p. 93 · Towing and warning devices" },
    fire: { page: 104, label: "p. 94 · Flare and fire safety" }
  };

  function lesson(title, text, source) {
    return { title, text, source };
  }

  function question(prompt, options, correct, explanation, source) {
    return { prompt, options, correct, explanation, source };
  }

  function scene(title, prompt, options, correct, explanation, source, visual = "checklist") {
    return { title, prompt, options, correct, explanation, source, visual };
  }

  globalThis.licensingModules = [
    {
      id: "learner-permit-path",
      title: "Your learner permit",
      intro: "Work out when you can apply, who can supervise you, and how to get from a permit to a license.",
      group: permitGroup,
      lessons: [
        lesson("Start at 15", "Utah residents generally need a valid driving credential to drive on public roads. An entry-level learner permit is available from age 15 and is valid for 18 months. Schedule the permit appointment and bring the required documents.", references.learnerPermit),
        lesson("Practice with a supervisor", "As a minor, keep the permit with you and have a qualified adult beside you in the front seat. Typical options include a licensed parent, stepparent, foster parent, or legal guardian, an approved instructor, or a licensed adult who signed for your permit. The handbook explains the special written-authorization route if your parent or guardian is unlicensed.", references.driverEducation),
        lesson("Count the right hours", "For ages 15–18, Utah requires approved driver education before licensing and 40 hours of supervised practice, including 10 after sunset. For first-time drivers 19 or older, the handbook describes different paths with or without driver education.", references.driverEducation),
        lesson("A permit and a license have different rules", "For a new minor driver, the first full license can come at age 16 or older. The under-18 permit holding period is six months. Use the age chart to review when nighttime and passenger restrictions apply after licensing and their exceptions.", references.youthfulRestrictions),
        lesson("Review who needs a Utah license", "The handbook explains Utah residency and exceptions for certain visitors, military families, and operators of road or farm equipment. A credential that is valid for a visitor may need to be exchanged once residency changes.", references.residents),
        lesson("Check permit fees", "Use the handbook fee table and the current Driver License Division application page to budget for the type of appointment you need.", references.fees)
      ],
      questions: [
        question("You will turn 15 next month and want to apply for a permit now. When is the earliest you can apply?", ["As soon as you finish studying", "On or after your 15th birthday", "Only after your 16th birthday"], 1, "Utah's minimum age for an entry-level learner permit is 15.", references.learnerPermit),
        question("What should you take with you when you drive with your licensed parent beside you?", ["Your learner permit", "A report card", "Only a screenshot of your appointment"], 0, "You must have your learner permit in your possession while driving.", references.learnerPermit),
        question("You are making a practice log. Which plan includes the required after-sunset practice for a teen?", ["40 hours in daylight", "40 total hours, including five after sunset", "40 total hours, including 10 after sunset"], 2, "Ten of the 40 required hours are after sunset.", references.driverEducation),
        question("Which seat should your licensed parent use when they supervise your permit practice?", ["A rear seat", "The front passenger seat next to you", "Either row as long as they can see the road"], 1, "A qualified supervisor sits in the seat beside the permit holder.", references.driverEducation),
        question("Where should you verify the fee for your upcoming permit appointment?", ["In the Driver License Division fee table", "On an old parking receipt", "In the vehicle manual"], 0, "The Driver License Division publishes fees by credential and service.", references.fees),
        question("Which description fits an approved driver education class and supervised practice hours?", ["They are two names for the same requirement", "They apply only to people renewing a license", "They are separate parts of teen license preparation"], 2, "Teen applicants complete approved instruction and supervised practice hours.", references.driverEducation)
      ],
      scenes: [
        scene("Too early to drive alone", "You have your first Utah learner permit and your licensed parent is busy. A friend asks you to make a short drive to the store.", ["Drive if the route is familiar", "Wait until a qualified supervisor can ride beside you", "Drive if you carry your permit"], 1, "The length of the trip does not change the supervision rules.", references.driverEducation, "street"),
        scene("Ready for the next step?", "Your permit was issued when you turned 15. Six months have passed, you are still 15, and you want a full license today.", ["Check the age chart and continue supervised practice", "Apply for the full license because six months have passed", "Start driving alone because the permit is active"], 0, "Holding the permit for six months meets only one requirement. The minimum age for a full Class D license is 16.", references.youthfulRestrictions)
      ]
    },
    {
      id: "license-types-and-documents",
      title: "Licenses and documents",
      intro: "Pick the right Utah credential, prepare your application, and keep your information current.",
      group: permitGroup,
      lessons: [
        lesson("Know which credential fits", "Class D is the standard credential for personal vehicles. Applicants under 21 receive a provisional Class D license. The handbook also covers limited-term licenses, driving privilege cards, commercial licenses, and other credentials with different eligibility and uses.", references.licenseTypes),
        lesson("Endorsements add privileges", "Endorsements identify additional privileges, such as motorcycle operation. A restriction limits how you may drive, such as requiring corrective lenses. A state ID serves as identification; it does not give driving privileges.", references.endorsements),
        lesson("Prepare your documents", "Use the list for your specific credential. A regular license application requires accepted identity and lawful-presence documents, Social Security verification as applicable, and two Utah residency documents. Bring originals or certified copies when the Division requires them.", references.identity),
        lesson("Moving to Utah", "A driver applying for a Utah license surrenders an out-of-state driver license. The Driver License Compact lets member states exchange driver records and traffic convictions. The Nonresident Violator Compact helps states follow up on out-of-state citations.", references.compact),
        lesson("Keep your credential current", "Check the renewal and replacement process if your license is about to expire, has lapsed, or is lost. For a Class D address change, notify the Division within 10 days of moving. You can report your new address online.", references.address)
      ],
      questions: [
        question("A Utah license has a corrective-lenses condition. What kind of marking is that?", ["A new vehicle class", "A driving restriction", "An upgrade to a commercial license"], 1, "A restriction sets a condition the driver must follow.", references.endorsements),
        question("Which organization should receive a Class D driver's new address after a move?", ["The Driver License Division within 10 days", "Only the post office", "Only the vehicle manufacturer"], 0, "The Driver License Division must receive the new address within 10 days.", references.address),
        question("Someone has a Utah identification card but no permit or driver's license. Which activity does the ID allow?", ["Practice driving alone", "Drive any personal vehicle", "Show identity"], 2, "A Utah identification card identifies the holder. Driving requires a driving credential.", references.address),
        question("Your paperwork checklist asks for proof of Utah residence for a regular Class D license. How many accepted documents should you bring?", ["None if you have an appointment", "Two", "One"], 1, "Utah asks for two residency documents showing the information listed in the handbook.", references.residencyProof),
        question("What does the Driver License Compact help member states exchange?", ["Driver records and traffic convictions", "Road construction schedules", "Vehicle fuel economy data"], 0, "Member jurisdictions exchange records and report convictions to the driver's home state.", references.compact),
        question("You are applying for a Utah license using a driver's license from another state. What happens to the out-of-state license?", ["You keep both active", "You submit a photograph and keep the card", "You surrender it when you apply for the Utah license"], 2, "The handbook says you must surrender the out-of-state license upon application.", references.transfers)
      ],
      scenes: [
        scene("Check your folder", "You have an appointment soon and your only birth certificate is a household photocopy. The application asks for an accepted birth certificate.", ["Find an original or certified copy, or check for another accepted document", "Bring the household photocopy without checking", "Skip identity documents if you have an appointment"], 0, "The Division generally requires official originals or copies certified by the issuing authority. Check the application instructions before leaving.", references.application),
        scene("A new address", "Your family moves across town. Your Utah Class D license shows your old address, and you would like to keep using your current card for now.", ["Wait until the current card expires", "Tell only the post office", "Report the move to the Division within 10 days"], 2, "Updating your address with the Division is required. A replacement card is a separate step if you want the new address printed.", references.address)
      ]
    },
    {
      id: "vision-health-and-exams",
      title: "Vision, health, and tests",
      intro: "Prepare for the eye check, the written test, and the supervised driving portions of licensing.",
      group: permitGroup,
      lessons: [
        lesson("Health can affect safe driving", "Report a condition that might affect your ability to drive safely and seek advice from a qualified health professional. Utah's medical guidelines cover areas such as vision, sleep and alertness, seizures, medication, and physical or mental health.", references.health),
        lesson("Vision check and medical forms", "The Division screens vision. If an examiner refers you for a vision report, take the requested form to the specified eye-care professional. If the Division sends a Functional Ability Evaluation, have a qualified health professional complete it for review.", references.forms),
        lesson("Driver review has a purpose", "The Division can request a review exam to understand whether someone can drive safely. An individual review can result in no restriction, an appropriate restriction, or withdrawal of privileges if safe driving is not possible.", references.driverReview),
        lesson("Study for the written knowledge test", "First-time applicants take a 50-question closed-book test based on the handbook. The handbook says it is untimed and requires at least 80 percent. Review mistakes by locating the exact handbook rule.", references.examinations),
        lesson("Know the two other exams", "First-time Class D applicants also take the Division's online Traffic Safety and Trends Exam and earn 100 percent before licensing. The driving skills test evaluates actual driving and maneuvers in a safe, registered vehicle.", references.examinations),
        lesson("Arrive ready for the skills test", "Schedule the test. Check the appointment instructions for your permit, vehicle registration and insurance, and the accompanying driver's license. During the road test itself, the applicant and examiner are the only occupants.", references.skillsTest)
      ],
      questions: [
        question("Where should you study the rules that first-time written knowledge questions are based on?", ["The Utah Driver Handbook", "The vehicle registration form", "The local road-construction map"], 0, "Utah draws the first-time written test from the Driver Handbook.", references.examinations),
        question("What is the written knowledge passing score listed in the handbook?", ["50 percent", "100 percent", "80 percent or higher"], 2, "Section 6 lists a minimum passing score of 80 percent on the written knowledge test.", references.examinations),
        question("A medical condition might affect how safely you drive. Who can help evaluate your condition and advise you?", ["Only another student driver", "A qualified health professional", "The person who sold you the car"], 1, "Discuss your situation with a qualified health professional and report conditions that may affect driving to the Division.", references.health),
        question("Which exam is Utah's separate online exam for first-time Class D applicants?", ["Traffic Safety and Trends", "The vehicle registration exam", "The vision screening"], 0, "The official Traffic Safety and Trends Exam is a separate requirement from the written and behind-the-wheel tests.", references.examinations),
        question("What is the purpose of a Driver License Division review exam?", ["To renew vehicle insurance", "To give every driver a commercial endorsement", "To assess whether a person can drive safely and whether restrictions are needed"], 2, "The Division weighs the findings and can set restrictions appropriate to safe driving.", references.driverReview),
        question("What should you verify when preparing the vehicle for a driving skills test?", ["Its paint color matches the permit photo background", "It is registered, insured, and safe to operate", "It has a second examiner seat in the back"], 1, "Review the official vehicle and documentation requirements before the test.", references.skillsTest)
      ],
      scenes: [
        scene("A form arrives", "The Division mails you a Functional Ability Evaluation after you report a health condition that could affect your driving.", ["Have a qualified health professional complete it and return it as directed", "Fill in the clinician's section yourself", "Save the form until your next vehicle registration"], 0, "A qualified health professional evaluates your functional ability for the Division's review.", references.forms),
        scene("Use the tools allowed", "You are preparing for your driving skills test in a car with automatic parking. What should you practice?", ["Letting the car perform the parking maneuver", "Parking with your own steering and observations", "Using cruise control for the parking maneuver"], 1, "Certain assistance features, including parking assist and cruise control, cannot be used during the driving skills test.", references.assistance, "parking")
      ]
    },
    {
      id: "impairment-and-consequences",
      title: "Impairment and consequences",
      intro: "Recognize how alcohol and drugs affect driving and make a safe plan to get home.",
      group: responsibilityGroup,
      lessons: [
        lesson("Impairment starts before you may notice it", "Alcohol and other drugs can affect judgment, vision, reaction time, and coordination. Even one drink can affect your ability to drive. Some prescription and over-the-counter medicines can also impair driving.", references.effects),
        lesson("Utah has an under-21 zero-tolerance rule", "A driver younger than 21 is subject to Utah's rule against driving with any measurable alcohol in their body. Unsafe impairment can itself violate Utah's DUI law even below the general adult concentration threshold.", references.under21),
        lesson("Chemical testing and motorboats", "Utah's implied-consent rules cover chemical testing when legally requested. Refusing can cost driving privileges. Operating a motorboat while impaired is also covered by Utah law.", references.alcoholRestrictions),
        lesson("Restricted driving has real conditions", "An alcohol-restricted driver cannot drive with any measurable alcohol. An ignition-interlock-restricted driver can drive only an interlock-equipped vehicle after reinstating their driving privilege. The interlock checks a breath sample.", references.interlock),
        lesson("Impound can affect more than the driver", "An officer may impound a vehicle or motorboat after a DUI arrest. The vehicle owner must follow release requirements, which can include paying towing and storage charges.", references.interlock),
        lesson("An interdiction is about alcohol sales", "Utah can mark a driver's license or ID to identify a person who cannot buy alcohol. A court can designate someone as interdicted, and Utah also offers voluntary participation.", references.interdiction)
      ],
      questions: [
        question("Which skill can alcohol affect even when someone feels confident?", ["Reading the fuel gauge only", "Judging distances and reacting to hazards", "Remembering the driver's home address only"], 1, "Impairment can reduce judgment, vision, and reaction time before the driver recognizes the change.", references.effects),
        question("A new medicine has a drowsiness warning. What should a learner do before driving on it?", ["Ask a qualified health professional and defer driving if impaired", "Try the first dose on a familiar route", "Drive only if the prescription is in their name"], 0, "Prescription status does not prevent a drug from affecting alertness or coordination.", references.forms),
        question("What rule applies to a Utah driver under 21 with a measurable amount of alcohol?", ["The rule applies only after midnight", "The driver may drive if accompanied", "Utah's under-21 zero-tolerance rule applies"], 2, "The rule for a driver under 21 applies to any measurable alcohol.", references.under21),
        question("Which vehicle is a properly reinstated ignition-interlock-restricted driver allowed to drive?", ["Any borrowed vehicle", "A vehicle equipped with the required ignition interlock", "Any vehicle with another licensed driver in the back seat"], 1, "The restriction follows the driver, even when the vehicle belongs to someone else.", references.interlock),
        question("What can happen to a vehicle after a DUI arrest?", ["An officer may have it impounded", "The owner automatically receives a replacement vehicle", "It is always returned before any fees are due"], 0, "Utah permits impoundment and requires the owner to meet release requirements.", references.interlock),
        question("What does the interdicted label on a Utah ID tell a seller?", ["The person must drive with corrective lenses", "The person has a motorcycle endorsement", "The person is prohibited from buying alcohol"], 2, "An interdicted credential identifies a restriction on alcohol purchases.", references.interdiction),
        question("Can impaired operation of a motorboat have legal consequences in Utah?", ["Only if another boat is hit", "Yes, impaired motorboat operation is covered by Utah law", "Only if the operator is on a highway ramp"], 1, "Utah's impaired-operation and chemical-testing rules also address motorboats.", references.alcoholRestrictions)
      ],
      scenes: [
        scene("A ride after a party", "A driver who has been drinking offers to take you home, saying the trip is short and they feel fine.", ["Ride along if they promise to drive slowly", "Ask them to take side streets", "Call a sober, trusted adult or arrange another safe ride"], 2, "Feeling fine and driving a short distance do not remove the risk of impairment.", references.effects, "street"),
        scene("The wrong car for the restriction", "Someone with a current ignition interlock restriction asks to borrow a car without an interlock device to run an errand.", ["Arrange another ride or use a permitted vehicle with the required device", "Make one quick trip in the borrowed car", "Use the borrowed car if the owner rides along"], 0, "The restriction requires an equipped vehicle. Driving without it can lead to penalties and impound.", references.interlock)
      ]
    },
    {
      id: "your-driving-record",
      title: "Your driving record",
      intro: "Learn what goes on a record, what Utah's points mean, and what happens when driving privileges change.",
      group: responsibilityGroup,
      lessons: [
        lesson("Know what a record contains", "A motor vehicle record tracks driving and crash information, including moving-violation convictions and suspensions. The handbook lists a longer reporting period for alcohol- and drug-related violations and actions.", references.drivingRecord),
        lesson("Use your own valid license", "Utah prohibits altering a license or knowingly showing one that is canceled, suspended, or altered. Letting another person misuse your license can also result in suspension.", references.drivingRecord),
        lesson("A suspension and a revocation differ", "A suspension temporarily withdraws the privilege to drive. A revocation terminates it. A denial means you do not have the privilege to drive. Driving while denied, suspended, or revoked can produce penalties and extend the loss of privileges.", references.definitions),
        lesson("Points can lead to a hearing", "Utah assesses points for moving violations. For drivers under 21, the handbook threshold for a hearing is 70 points in three years. The adult threshold is 200 points in three years.", references.points),
        lesson("Safe driving can reduce points", "One full year without a moving-violation conviction removes half the points. Two successive years without conviction remove all points. An approved defensive driving course can also reduce points under Division rules.", references.pointRemoval),
        lesson("Some offenses have separate consequences", "Serious conduct can lead to suspension or revocation independently of a points total. Examples in the handbook include causing serious harm, using a license fraudulently, and certain impaired-driving offenses.", references.suspension)
      ],
      questions: [
        question("Which event can appear on a Utah motor vehicle record?", ["A moving-violation conviction", "A visit to an auto repair shop", "A change of the car's radio station"], 0, "Utah records moving traffic convictions and other driver information.", references.drivingRecord),
        question("How many points in three years trigger the handbook's hearing threshold for a driver under 21?", ["200 points", "50 points", "70 points"], 2, "The threshold for a driver under 21 is 70 points within three years.", references.points),
        question("What does a license suspension do?", ["Approves driving only in your neighborhood", "Temporarily withdraws the privilege to drive", "Replaces the license with a new address card"], 1, "A suspension withdraws driving privileges for a period.", references.definitions),
        question("Can a conviction carry a suspension or revocation separately from the point total?", ["Yes, certain serious violations carry their own action", "Only if the driver's points are already at zero", "Only if the driver has a commercial license"], 0, "Some serious violations trigger consequences independent of the accumulated points total.", references.suspension),
        question("How can one full year without a moving-violation conviction affect accumulated points?", ["It doubles them", "It converts them to insurance credits", "It can remove half the points"], 2, "Utah's point-reduction rules recognize a full year of driving without a moving-violation conviction.", references.pointRemoval),
        question("What should you do if someone asks to borrow your driver's license to pass it off as their own?", ["Agree if they bring it back quickly", "Keep your license and decline", "Alter the card so it works for both of you"], 1, "Fraudulent use, and allowing someone else to misuse your license, can lead to a suspension.", references.suspension)
      ],
      scenes: [
        scene("A letter from the Division", "A 17-year-old receives a hearing notice after accumulating moving-violation points. An older friend says to ignore it because the adult threshold is higher.", ["Follow the hearing notice", "Ignore it until the adult threshold is reached", "Drive in another state to clear the record"], 0, "The Division uses a lower points threshold for drivers under 21. Follow its instructions.", references.points),
        scene("No short-trip exception", "Your privilege is suspended and someone asks you to drive two blocks to help them. The suspension is still in effect.", ["Drive slowly with another adult in the car", "Get a ride from a licensed driver or arrange another legal option", "Drive if you still have your physical license"], 1, "Having the card does not restore the privilege to drive. Driving under suspension can increase the consequences.", references.drivingRecord, "street")
      ]
    },
    {
      id: "vehicle-equipment",
      title: "Vehicle equipment",
      intro: "Spot equipment problems before you drive and know when driver-assistance features can help.",
      group: responsibilityGroup,
      lessons: [
        lesson("Driver assistance has limits", "Tools such as blind-spot alerts, backup cameras, lane assistance, and emergency braking can help. Keep checking mirrors and blind spots, learn your system's limits, and keep sensors clear. Rain, snow, ice, fog, hills, and curves can affect performance.", references.assistance),
        lesson("Know your brakes", "Utah's handbook covers required service brakes and a functional parking brake for standard passenger vehicles. When using anti-lock brakes in an emergency, do not pump the pedal.", references.assistance),
        lesson("See and be seen", "Check headlights, taillights, brake lights, turn signals, and the plate light. The handbook also covers the horn and which vehicles may use emergency sirens.", references.equipment),
        lesson("Keep your view clear", "Clear frost, snow, or other material from your windshield and keep the wipers working. Check that objects inside your vehicle do not block your view.", references.visibility),
        lesson("Inspect special equipment before a trip", "The equipment chapter includes requirements for long loads, mudguards on applicable vehicles, reflectors, trailer marker lights, safety chains, and pollution-control equipment. Check the rules for the vehicle and load you will use.", references.visibility)
      ],
      questions: [
        question("Your blind-spot alert is quiet. What should you still do before changing lanes?", ["Trust the alert alone", "Check mirrors and your blind spot", "Turn on the high beams"], 1, "The driver is responsible for checking traffic. An alert is only an aid.", references.assistance),
        question("You are braking in an emergency and your car has functioning anti-lock brakes. Which pedal action belongs with ABS?", ["Use firm, steady pressure", "Pump quickly throughout the stop", "Press and fully release the pedal once per second"], 0, "ABS varies braking pressure for you. Follow the vehicle's braking instructions and avoid pumping an ABS pedal.", references.assistance),
        question("Which light tells following drivers that you are braking?", ["The license plate light", "The high-beam indicator", "The brake lights"], 2, "Brake lights are the rear lights that show when you slow or stop using the brakes.", references.visibility),
        question("What sign tells you a car's view may be unsafe before you leave?", ["The driver's seat is dry", "The windshield is still covered with frost", "The plate is clean"], 1, "Clean and clear the windshield before driving.", references.visibility),
        question("Why should you read the manual for the car's driver-assistance system?", ["To find out what it can detect and where it may not perform reliably", "To learn how to use it instead of checking traffic", "To replace the rules of the road"], 0, "Features differ across cars and have limits. They supplement your judgment and observations.", references.assistance),
        question("What should work on a standard passenger car in addition to its service brakes?", ["An emergency siren", "An amber side marker on the driver's door", "A parking brake"], 2, "The parking brake is separate from the service brakes and must work.", references.equipment)
      ],
      scenes: [
        scene("Snow on the camera", "Before backing out, snow blocks the rear camera and you cannot see whether anyone is behind your car.", ["Wait, clear the view, and check the area before moving", "Back out slowly without checking", "Wait until the obstacle warning beeps, then look"], 0, "Clear the obstruction and actively check around the vehicle. A blocked camera cannot verify the path.", references.assistance, "parking"),
        scene("A dark tail light", "A friend checks your lights before an evening trip. One rear brake light does not illuminate when you press the pedal.", ["Leave as planned because the headlights work", "Repair the light or use a safe, properly equipped vehicle", "Use the horn each time you brake"], 1, "Working brake lights tell drivers behind you when you are slowing and are required equipment.", references.visibility, "dashboard")
      ]
    },
    {
      id: "towing-and-roadside-warnings",
      title: "Towing and roadside warnings",
      intro: "Identify a safe towing setup and learn what the handbook says about warning equipment for disabled vehicles.",
      group: responsibilityGroup,
      lessons: [
        lesson("Check the towing connection", "The handbook limits a connection between towing vehicles to 15 feet. A chain, rope, or cable connection needs a visible flag or signal. Regular hitch or coupling setups also need a safety chain or cable strong enough to prevent separation.", references.towing),
        lesson("Keep a trailer under control", "A towed vehicle or trailer that swerves or whips dangerously may not be driven in that condition. Stop in a safe place and have a qualified person address the problem before continuing.", references.towing),
        lesson("Know when warning equipment is required", "The handbook describes warning-device requirements and exceptions for certain wide or long vehicles stopped by the road. The illustrated guidance covers the number, type, and placement of warning devices, including conditions near a curve or hill.", references.towing),
        lesson("Favor safe warning equipment", "Do not attach a lit flare or fuse to a vehicle or use one near leaking fuel. The handbook describes when to use alternatives such as emergency reflectors and which vehicles cannot carry flares or fuses.", references.fire),
        lesson("Look for tire and brake problems", "Low or flat tires and dragging brakes can build heat. Inspect tires and brakes for problems before a long trip and seek help rather than continuing on damaged equipment.", references.fire)
      ],
      questions: [
        question("What is the maximum connection length between towing vehicles in the handbook?", ["20 feet", "15 feet", "30 feet"], 1, "Section 16 limits a drawbar or other towing connection between vehicles to 15 feet.", references.towing),
        question("What does a chain, rope, or cable serving as the tow connection need to help other people see it?", ["A visible flag or signal as specified in the handbook", "A second driver's license attached to it", "A black cover"], 0, "A visible marker helps others recognize that the two vehicles are connected.", references.towing),
        question("Why is a strong safety chain or cable important on a regular hitch setup?", ["It turns on the trailer headlights", "It shortens stopping distance", "It helps keep the vehicles from separating if the connection fails"], 2, "A backup connection helps prevent separation.", references.visibility),
        question("What is unsafe around a spill of leaking fuel?", ["Keeping people away", "Using a lit flare near the spill", "Using appropriate emergency reflectors where safe"], 1, "A lit flare or fuse must be kept away from spills and fuel leaks.", references.fire),
        question("Which equipment problem can build dangerous heat on a trip?", ["A dragging brake or very low tire", "A correctly closed door", "A clean mirror"], 0, "A dragging brake or underinflated tire can heat up. Check equipment before continuing.", references.fire)
      ],
      scenes: [
        scene("The trailer starts to sway", "On a trip with an adult, you see the trailer whipping side to side. There is a safe place to pull off the roadway ahead.", ["Continue at the intended speed", "Treat it as normal if the brakes still work", "Pull off safely and correct the problem before continuing"], 2, "Utah prohibits operating a trailer or towed vehicle in this condition.", references.towing, "highway"),
        scene("A warning device near a fuel leak", "A stopped vehicle has liquid fuel leaking beneath it. From a safe place, an adult asks which warning device in the kit avoids an open flame.", ["An emergency reflector", "A lit flare attached to the vehicle", "A lit fuse beside the spill"], 0, "Use a suitable warning device that avoids introducing an open flame near fuel. Keep yourself clear of traffic.", references.fire, "highway")
      ]
    }
  ];

  globalThis.handbookReference = [
    lesson("About the handbook", "Find the division's description of the handbook and the Utah Driver License Division services it covers.", { page: 3, label: "Front matter · About the handbook" }),
    lesson("Recent Utah law changes", "Review the handbook's dated changes, including roundabout signaling, electric bikes, license markings, and supervision by stepparents and foster parents. Check each effective date.", { page: 4, label: "Front matter · New 2026 laws" }),
    lesson("Utah licensing history", "See the timeline of Utah licensing services, testing, and identification programs.", { page: 5, label: "Front matter · Driver license history" }),
    lesson("Utah crash trends", "See the handbook's lists of leading crash and traffic-death factors in Utah.", { page: 7, label: "Front matter · Causes of crashes and deaths" }),
    lesson("Find a handbook section", "Use the table of contents to locate a rule or return to a topic after a question.", { page: 8, label: "Front matter · Table of contents" }),
    lesson("Definitions and abbreviations", "Look up terms such as blind spots, head checks, provisional license, alcohol restriction, and ignition interlock.", references.definitions),
    lesson("Organ, eye, and tissue donation", "Learn how applicants can record a donation choice through the state's donor registry.", { page: 105, label: "p. 95 · Appendix A · Organ donation" }),
    lesson("Voluntary contributions", "Find the optional contribution choices described in the license and ID application section.", { page: 105, label: "p. 95 · Appendix A · Voluntary contributions" }),
    lesson("Emergency contacts", "Learn how a Utah license or ID holder can provide two people for law enforcement to contact in emergencies.", { page: 106, label: "p. 96 · Appendix A · Emergency contact database" }),
    lesson("Identity fraud and detection", "Read the Division's explanation of identity fraud and its role in verifying the identity of applicants.", { page: 107, label: "p. 97 · Appendix B · Identity fraud" }),
    lesson("Title, registration, and plates", "Vehicle registration is a DMV service. This appendix explains Utah registration basics and where to check registration or emissions requirements.", { page: 108, label: "p. 98 · Appendix C · Vehicle registration" }),
    lesson("Your car and clean air", "Review how unnecessary driving, poor vehicle maintenance, and careless refueling can contribute to emissions.", { page: 109, label: "p. 99 · Appendix D · Your car and clean air" }),
    lesson("Official sample questions", "Open the example questions and answer key printed in the Utah Driver Handbook.", { page: 112, label: "p. 102 · Sample test questions" }),
    lesson("Driver license offices", "Find the field office list. Check the Division's site for current hours and appointments before visiting.", { page: 113, label: "p. 103 · Driver license field offices" })
  ];
})();
