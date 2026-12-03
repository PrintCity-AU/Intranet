// Starting content for the machinery pages, loaded once into the database by src/migrations.js.
// Source: the "Print City machine safety drafts (for review)" doc, 2026-12. After it is loaded, edit machines in the app,
// not here: changing this file does not change machines that already exist.
export const SEED_MACHINES = [
  {
    "name": "Ricoh Pro C7200SL digital press",
    "make_model": "Ricoh Pro C7200SL",
    "serial_no": null,
    "category": "Printing",
    "status": "Operational",
    "risk_level": "Medium",
    "authorised_only": 1,
    "content_source": "Generic draft, not from manufacturer manual",
    "description": "Production colour digital press. Prints sheets up to SRA3+, with a fuser that runs hot and toner that is a dust and fire risk.",
    "source_notes": "**Content source: Generic draft, not from manufacturer manual.**\n\nEach line is marked **[M]** if it comes from the manufacturer's own manual or safety material for this model, or **[G]** if it is generic good practice for this type of machine (Safe Work Australia, SafeWork NSW, WorkSafe NZ, HSE UK, AS/NZS 4024). [G] items have not been checked against this exact machine.\n\nRisk level in the draft: Low to Medium.\n\n[likely] for the class of hazards, [guessing] for exact wording, because Ricoh's own safety manual for this model was not publicly available. Check every item against the Read This First booklet and the decals on the machine.\n\nWhen a competent person has checked this page against the real machine, change \"Content source\" to \"Reviewed and approved\" and note who checked it and when.",
    "hazards": [
      "[G] Hot fuser unit and paper path. Burns are possible when clearing jams near the fuser.",
      "[G] Pinch and crush points at trays, the bypass tray, finisher joins and drawer slides.",
      "[G] Toner dust, which irritates the eyes and lungs and is combustible. Never vacuum it with a household vacuum, and never put it near a flame.",
      "[G] Electrical hazard from damaged cords. Don't use power boards.",
      "[G] Heavy paper boxes (a 5-ream box is about 12.5 kg) and loading the large-capacity tray.",
      "[G] Ozone and heat in a poorly ventilated room."
    ],
    "ppe": [
      "hair",
      "no_loose"
    ],
    "sop": "> DRAFT: Generic draft, not from manufacturer manual. Check every step against the machine, its manual and its decals before staff rely on it.\n\n1. [G] Load paper with the drawer fully out, and keep your fingers clear of the lift plate as the drawer closes.\n2. [G] Set the paper type and weight in the tray settings before printing, so the fuser runs at the right temperature.\n3. [G] Clear jams by following the on-screen animation only. Open the marked green levers and don't reach past them.\n4. [G] Let the fuser area cool before touching anything marked with the hot-surface symbol.\n5. [G] Change toner by following the panel prompts. Don't shake an open bottle, and put the used bottle in a bag.\n6. [G] Report repeated jams, burning smells or unusual noises to the supervisor, and don't open service covers that need a tool.",
    "safe_work": "**PPE:** hair, no_loose. Add gloves and mask when changing toner or waste toner bottles. [G]",
    "shutdown": "- [G] Normal shutdown: use the main power switch and wait for it to finish shutting down. Don't pull the plug while it is running.",
    "emergency": "- [G] Before anything beyond operator jam clearing, switch off at the main switch and unplug at the wall. Only a Ricoh technician opens covers that need a tool.\n- [G] If there is smoke, a burning smell or liquid spilled inside, switch off, unplug if safe to do so, and call the supervisor and Ricoh.\n\n**Lockout (isolation) for any work beyond normal operation:** Shut down, identify every energy source, isolate, release stored energy, fit a personal lock and a signed, dated danger tag, then try to restart to prove it is dead. Only the person whose tag it is removes it. A tag on its own is not isolation.",
    "prestart_items": [
      "[G] Area around the press and finisher is clear, with no paper stacked on vents",
      "[G] Power cord and plug undamaged, and the plug goes straight into the wall",
      "[G] All covers and drawers fully closed",
      "[G] No error codes or service warnings on the operation panel",
      "[G] Waste toner bottle not reporting full"
    ],
    "module": {
      "title": "Ricoh Pro C7200SL digital press induction",
      "summary": "Draft induction. Generic draft, not from manufacturer manual.",
      "content": "> DRAFT: Generic draft, not from manufacturer manual. Check every step against the machine, its manual and its decals before staff rely on it.\n\n## What this machine is\n\nProduction colour digital press. Prints sheets up to SRA3+, with a fuser that runs hot and toner that is a dust and fire risk.\n\n## Key hazards\n\n- [G] Hot fuser unit and paper path. Burns are possible when clearing jams near the fuser.\n- [G] Pinch and crush points at trays, the bypass tray, finisher joins and drawer slides.\n- [G] Toner dust, which irritates the eyes and lungs and is combustible. Never vacuum it with a household vacuum, and never put it near a flame.\n- [G] Electrical hazard from damaged cords. Don't use power boards.\n- [G] Heavy paper boxes (a 5-ream box is about 12.5 kg) and loading the large-capacity tray.\n- [G] Ozone and heat in a poorly ventilated room.\n\n## PPE\n\nhair, no_loose. Add gloves and mask when changing toner or waste toner bottles. [G]\n\n## Before you start\n\n- [G] Area around the press and finisher is clear, with no paper stacked on vents\n- [G] Power cord and plug undamaged, and the plug goes straight into the wall\n- [G] All covers and drawers fully closed\n- [G] No error codes or service warnings on the operation panel\n- [G] Waste toner bottle not reporting full\n\n## Operating safely\n\n1. [G] Load paper with the drawer fully out, and keep your fingers clear of the lift plate as the drawer closes.\n2. [G] Set the paper type and weight in the tray settings before printing, so the fuser runs at the right temperature.\n3. [G] Clear jams by following the on-screen animation only. Open the marked green levers and don't reach past them.\n4. [G] Let the fuser area cool before touching anything marked with the hot-surface symbol.\n5. [G] Change toner by following the panel prompts. Don't shake an open bottle, and put the used bottle in a bag.\n6. [G] Report repeated jams, burning smells or unusual noises to the supervisor, and don't open service covers that need a tool.\n\n## Shutting down and isolating\n\n- [G] Normal shutdown: use the main power switch and wait for it to finish shutting down. Don't pull the plug while it is running.\n- [G] Before anything beyond operator jam clearing, switch off at the main switch and unplug at the wall. Only a Ricoh technician opens covers that need a tool.\n- [G] If there is smoke, a burning smell or liquid spilled inside, switch off, unplug if safe to do so, and call the supervisor and Ricoh.",
      "quiz": [
        {
          "q": "A sheet is jammed near the fuser. What do you do first?",
          "options": [
            "Pull it out quickly before it cools",
            "Follow the on-screen jam guide and let hot parts cool",
            "Switch off at the wall",
            "Use a metal ruler to reach it"
          ],
          "answer": 1
        },
        {
          "q": "Toner powder has spilled inside the machine. How should you clean it?",
          "options": [
            "With the shop vacuum",
            "Blow it out with compressed air",
            "Wipe up the loose toner gently with a damp cloth and report it",
            "Leave it, the machine cleans itself"
          ],
          "answer": 2
        },
        {
          "q": "Where should the press be plugged in?",
          "options": [
            "Into a power board with the finisher",
            "Directly into its own wall outlet",
            "Into an extension lead",
            "Anywhere with a free socket"
          ],
          "answer": 1
        },
        {
          "q": "When may you open a cover that needs a screwdriver?",
          "options": [
            "When a jam won't clear",
            "Never, it is for a Ricoh technician only",
            "After switching off",
            "If the supervisor is away"
          ],
          "answer": 1
        },
        {
          "q": "Which PPE applies when working around the paper path?",
          "options": [
            "Long hair tied back and no loose clothing or jewellery",
            "Hearing protection",
            "Face shield",
            "None"
          ],
          "answer": 0
        },
        {
          "q": "You smell burning during a run. What do you do?",
          "options": [
            "Finish the job, then report it",
            "Stop, switch off, and tell the supervisor",
            "Open the fuser cover to look",
            "Turn the fuser temperature down"
          ],
          "answer": 1
        }
      ],
      "practical_items": [
        "Does the pre-start check and explains each item",
        "Wears the right PPE for the task",
        "Shows where the stop and emergency stop controls are, and how to isolate and lock out the machine",
        "Runs a job following the safe operating steps without prompting",
        "Clears a jam or misfeed safely, or explains how",
        "Shuts the machine down correctly"
      ]
    }
  },
  {
    "name": "Ricoh Pro C7500 with Plockmatic 350e and RCT",
    "make_model": "Ricoh Pro C7500 + Plockmatic 350e booklet maker + RCT trimmer",
    "serial_no": null,
    "category": "Printing",
    "status": "Operational",
    "risk_level": "Medium",
    "authorised_only": 1,
    "content_source": "Draft, partly from manufacturer manual",
    "description": "Production colour digital press with an inline Plockmatic 350e booklet maker and RCT (rotate, crease, trim) unit. Makes stapled, folded and trimmed booklets of 2 to 35 sheets at 80 gsm.",
    "source_notes": "**Content source: Draft, partly from manufacturer manual.**\n\nEach line is marked **[M]** if it comes from the manufacturer's own manual or safety material for this model, or **[G]** if it is generic good practice for this type of machine (Safe Work Australia, SafeWork NSW, WorkSafe NZ, HSE UK, AS/NZS 4024). [G] items have not been checked against this exact machine.\n\nRisk level in the draft: Medium, because of the stapler and trimmer.\n\n[likely] for the [M] press items, which come from Ricoh's Pro C7500 safety information leaflet, English section pp. 7–10 (third-party copy). Check them against the leaflet that came with the press. The finishing specs come from Plockmatic's 350e page, which lists Pro C7500 compatibility, 2 to 35 sheet booklets at 80 gsm and bleed trim of 5 to 30 mm a side. No public safety manual was found for the 350e or RCT, so everything on staples, trim waste and finisher jams is [G].\n\nWhen a competent person has checked this page against the real machine, change \"Content source\" to \"Reviewed and approved\" and note who checked it and when.",
    "hazards": [
      "[G] All the press hazards listed on the Ricoh Pro C7200SL page (hot fuser, toner dust, pinch points, heavy paper)",
      "[M] Highly heated parts inside the press. Touch only the areas the jam guide shows, because other areas can burn.",
      "[M] Rollers can still pinch before they stop completely. Paper trays can fall if pulled out fast. The bypass banner guide and the finisher output slot can trap fingers.",
      "[M] Toner (new or used) is a fire risk near flame. Never vacuum a toner spill with an ordinary vacuum, because sparks can ignite it. Don't inhale toner while clearing jams or changing bottles.",
      "[M] Two power cords. To stop power completely, pull out both plugs.",
      "[M] Stapled sheets, foil, carbon or other conductive paper can cause a fire.",
      "[G] The RCT trim blade can cut deeply, and can amputate if you reach in while it can cycle.",
      "[G] Stapler heads can puncture and crush when changing cartridges or clearing a misfeed.",
      "[G] Fold rollers and the crease unit have in-running nips.",
      "[G] Sharp trim offcuts and a heavy, full trim waste bin."
    ],
    "ppe": [
      "hair",
      "no_loose",
      "cut_gloves"
    ],
    "sop": "> DRAFT: Draft, partly from manufacturer manual. Check every step against the machine, its manual and its decals before staff rely on it.\n\n1. [G] Set the booklet job (sheets per set, staple and fold, trim amounts) at the press panel or RIP. Check that the sheet count is within 35 at 80 gsm, and lower for heavier stock.\n2. [G] Run one proof booklet and check the fold, staple position and trim before running the full quantity.\n3. [G] Take booklets only from the stacker exit. Never reach into the fold or trim area while the system is running.\n4. [G] To clear a jam in the finisher, wait for the system to stop, open only the cover the panel tells you to, and follow the on-screen guide.\n5. [G] Change staple cartridges only when prompted, with the machine idle. Keep your fingers away from the stapler anvil.\n6. [G] Empty the trim bin when prompted, wearing cut-resistant gloves.\n\nThe press itself: follow the Ricoh Pro C7200SL steps too (loading paper, jams, toner).",
    "safe_work": "**PPE:** hair, no_loose, plus cut_gloves when emptying trim waste or clearing the trim area. [G]",
    "shutdown": "- [G] Normal shutdown: use the press main switch. The Plockmatic has its own switch (250 W, 100–240 V), so switch it off too.",
    "emergency": "- [M] For maintenance, pull out both press power plugs, gripping the plug and not the cord. [G] Unplug the booklet maker too before reaching past an operator cover into the trim or fold area.\n- [M] If the press smokes, smells, has metal or liquid fall inside, or shows a high-voltage stop error, turn it off immediately, unplug it, and call Ricoh.\n- [M] If the breaker turns off, call Ricoh. Unplug over long breaks such as Christmas. Check the cords and plugs at least once a year.\n- [M] Moving it to another floor is a Ricoh job. Never lift it by the control panel.\n- [G] Trim-knife changes and adjustments are done only by the Ricoh or Plockmatic technician.\n\n**Lockout (isolation) for any work beyond normal operation:** Shut down, identify every energy source, isolate, release stored energy, fit a personal lock and a signed, dated danger tag, then try to restart to prove it is dead. Only the person whose tag it is removes it. A tag on its own is not isolation.",
    "prestart_items": [
      "[G] Area clear, no paper on vents",
      "[G] Both power cords undamaged and plugged straight into wall outlets",
      "[G] All press covers and drawers closed, no error codes",
      "[G] Waste toner bottle not reporting full",
      "[G] Booklet maker covers and the trim unit door are closed, and the panel shows no interlock error",
      "[G] Trim waste bin emptied and seated properly",
      "[G] Staple cartridges loaded, with spares on hand",
      "[G] Booklet stacker area clear, with nothing resting on the belt"
    ],
    "module": {
      "title": "Ricoh Pro C7500 with Plockmatic 350e and RCT induction",
      "summary": "Draft induction. Draft, partly from manufacturer manual.",
      "content": "> DRAFT: Draft, partly from manufacturer manual. Check every step against the machine, its manual and its decals before staff rely on it.\n\n## What this machine is\n\nProduction colour digital press with an inline Plockmatic 350e booklet maker and RCT (rotate, crease, trim) unit. Makes stapled, folded and trimmed booklets of 2 to 35 sheets at 80 gsm.\n\n## Key hazards\n\nAll the Ricoh Pro C7200SL press hazards apply too (hot fuser, toner, pinch points). On top of those:\n\n- [M] Highly heated parts inside the press. Touch only the areas the jam guide shows, because other areas can burn.\n- [M] Rollers can still pinch before they stop completely. Paper trays can fall if pulled out fast. The bypass banner guide and the finisher output slot can trap fingers.\n- [M] Toner (new or used) is a fire risk near flame. Never vacuum a toner spill with an ordinary vacuum, because sparks can ignite it. Don't inhale toner while clearing jams or changing bottles.\n- [M] Two power cords. To stop power completely, pull out both plugs.\n- [M] Stapled sheets, foil, carbon or other conductive paper can cause a fire.\n- [G] The RCT trim blade can cut deeply, and can amputate if you reach in while it can cycle.\n- [G] Stapler heads can puncture and crush when changing cartridges or clearing a misfeed.\n- [G] Fold rollers and the crease unit have in-running nips.\n- [G] Sharp trim offcuts and a heavy, full trim waste bin.\n\n## PPE\n\nhair, no_loose, plus cut_gloves when emptying trim waste or clearing the trim area. [G]\n\n## Before you start\n\n- [G] Every press item from the C7200SL checklist\n- [G] Booklet maker covers and the trim unit door are closed, and the panel shows no interlock error\n- [G] Trim waste bin emptied and seated properly\n- [G] Staple cartridges loaded, with spares on hand\n- [G] Booklet stacker area clear, with nothing resting on the belt\n\n## Operating safely\n\n1. [G] Set the booklet job (sheets per set, staple and fold, trim amounts) at the press panel or RIP. Check that the sheet count is within 35 at 80 gsm, and lower for heavier stock.\n2. [G] Run one proof booklet and check the fold, staple position and trim before running the full quantity.\n3. [G] Take booklets only from the stacker exit. Never reach into the fold or trim area while the system is running.\n4. [G] To clear a jam in the finisher, wait for the system to stop, open only the cover the panel tells you to, and follow the on-screen guide.\n5. [G] Change staple cartridges only when prompted, with the machine idle. Keep your fingers away from the stapler anvil.\n6. [G] Empty the trim bin when prompted, wearing cut-resistant gloves.\n\n## Shutting down and isolating\n\n- [G] Normal shutdown: use the press main switch. The Plockmatic has its own switch (250 W, 100–240 V), so switch it off too.\n- [M] For maintenance, pull out both press power plugs, gripping the plug and not the cord. [G] Unplug the booklet maker too before reaching past an operator cover into the trim or fold area.\n- [M] If the press smokes, smells, has metal or liquid fall inside, or shows a high-voltage stop error, turn it off immediately, unplug it, and call Ricoh.\n- [M] If the breaker turns off, call Ricoh. Unplug over long breaks such as Christmas. Check the cords and plugs at least once a year.\n- [M] Moving it to another floor is a Ricoh job. Never lift it by the control panel.\n- [G] Trim-knife changes and adjustments are done only by the Ricoh or Plockmatic technician.",
      "quiz": [
        {
          "q": "The trim bin is full. What do you do?",
          "options": [
            "Reach in and pull scraps out while it runs",
            "Wait until the system is idle, open the bin and empty it wearing cut-resistant gloves",
            "Ignore it until the end of the job",
            "Tip the machine to empty it"
          ],
          "answer": 1
        },
        {
          "q": "What is the maximum booklet size on the 350e with 80 gsm paper?",
          "options": [
            "20 sheets",
            "35 sheets",
            "50 sheets",
            "No limit"
          ],
          "answer": 1
        },
        {
          "q": "A booklet jams in the fold area. What is the safe first step?",
          "options": [
            "Pull it out while the rollers turn",
            "Let the system stop, then open only the cover the panel shows",
            "Open every cover at once",
            "Switch off the press but leave the booklet maker on"
          ],
          "answer": 1
        },
        {
          "q": "Who changes the trim knife?",
          "options": [
            "Any trained operator",
            "The supervisor",
            "The Ricoh or Plockmatic technician only",
            "Whoever is free"
          ],
          "answer": 2
        },
        {
          "q": "Before reaching beyond an operator cover in the finisher, you must:",
          "options": [
            "Pause the job",
            "Switch off and unplug both the press and the booklet maker",
            "Tell a co-worker",
            "Put gloves on"
          ],
          "answer": 1
        },
        {
          "q": "Why run a single proof booklet first?",
          "options": [
            "To warm up the fuser",
            "To check the fold, staple and trim before running the full quantity",
            "It is required by Ricoh's warranty",
            "To test the interlocks"
          ],
          "answer": 1
        }
      ],
      "practical_items": [
        "Does the pre-start check and explains each item",
        "Wears the right PPE for the task",
        "Shows where the stop and emergency stop controls are, and how to isolate and lock out the machine",
        "Runs a job following the safe operating steps without prompting",
        "Clears a jam or misfeed safely, or explains how",
        "Shuts the machine down correctly"
      ]
    }
  },
  {
    "name": "Heidelberg Speedmaster SM52 offset press",
    "make_model": "Heidelberg Speedmaster SM52",
    "serial_no": null,
    "category": "Printing",
    "status": "Operational",
    "risk_level": "High",
    "authorised_only": 1,
    "content_source": "Generic draft, not from manufacturer manual",
    "description": "Sheet-fed offset press. The cylinders and inking rollers form in-running nips that can draw in and crush hands.",
    "source_notes": "**Content source: Generic draft, not from manufacturer manual.**\n\nEach line is marked **[M]** if it comes from the manufacturer's own manual or safety material for this model, or **[G]** if it is generic good practice for this type of machine (Safe Work Australia, SafeWork NSW, WorkSafe NZ, HSE UK, AS/NZS 4024). [G] items have not been checked against this exact machine.\n\nRisk level in the draft: High.\n\n[likely] for hazards and cleaning rules, which come from HSE's press safeguarding and press cleaning guidance. Those UK pages are good practice, not Australian law. The Heidelberg SM52 operating manual was not available. The exact button names (Inch, Stop, Safe), guard layout and wash-up programs need checking on your press.\n\nWhen a competent person has checked this page against the real machine, change \"Content source\" to \"Reviewed and approved\" and note who checked it and when.",
    "hazards": [
      "[G] In-running nips between the plate, blanket and impression cylinders, and on the inking and damping rollers. Most serious press injuries happen here.",
      "[G] Grippers, chains and transfer cylinders in the feeder and delivery.",
      "[G] Being drawn in while cleaning blankets or rollers on a moving press.",
      "[G] Solvent washes and wipes, which are flammable and harmful to skin, eyes and lungs. Oily rags can self-heat.",
      "[G] Noise from feeder air and running at speed.",
      "[G] Unexpected start-up when two people work on the press.",
      "[G] Pile lifts in the feeder and delivery, with a crush risk under a descending pile."
    ],
    "ppe": [
      "glasses",
      "hearing",
      "boots",
      "gloves",
      "hair",
      "no_loose"
    ],
    "sop": "> DRAFT: Generic draft, not from manufacturer manual. Check every step against the machine, its manual and its decals before staff rely on it.\n\n1. [G] Make sure everyone is clear and call out before starting. On a press with a pre-start warning, wait for it to sound.\n2. [G] Use Inch (hold-to-run) for any movement with guards open. Never use continuous crawl with your hands near cylinders, unless the press has a trip bar that meets the standard.\n3. [G] Change plates using the press's plate-change mode, with the guard open and the press only moving on Inch.\n4. [G] Remove hickeys from moving cylinders only with a hickey picker, never a rag (HSE).\n5. [G] Wash blankets and rollers with the automatic wash-up where fitted. For manual blanket cleaning, use inch, stop, then clean. If two people are on the press, use inch, stop, lock (Safe button), then clean.\n6. [G] Pull test sheets only from the delivery's sample point.\n7. [G] Put used solvent rags straight into the lidded bin.",
    "safe_work": "**PPE:** glasses, hearing, boots, gloves (solvent-resistant nitrile for wash-up), hair, no_loose. [G]",
    "shutdown": "- [G] End of day: stop the press, run the wash-up, lower the piles, and switch off at the main panel.",
    "emergency": "- [G] For maintenance, clearing a wrap, or any reach into cylinders: stop, isolate at the main isolator, lock it with your personal lock and tag it, wait for movement to stop, then try the start buttons to confirm it is dead.\n- [G] Release stored energy too. That means air pressure in the feeder, and raised pile boards (lower them or block them).\n\n**Lockout (isolation) for any work beyond normal operation:** Shut down, identify every energy source, isolate, release stored energy, fit a personal lock and a signed, dated danger tag, then try to restart to prove it is dead. Only the person whose tag it is removes it. A tag on its own is not isolation.",
    "prestart_items": [
      "[G] All guards are closed, and the interlocked guards stop the press when opened. Test one.",
      "[G] Emergency stops at the feeder, delivery and units have been tested",
      "[G] Nip bars and trip bars are in place and undamaged",
      "[G] Nothing left on the press: rags, tools, plate bars",
      "[G] Solvent containers are closed, labelled and in a safety can. The oily rag bin has a closed lid.",
      "[G] The feeder and delivery pile areas are clear of feet and objects"
    ],
    "module": {
      "title": "Heidelberg Speedmaster SM52 offset press induction",
      "summary": "Draft induction. Generic draft, not from manufacturer manual.",
      "content": "> DRAFT: Generic draft, not from manufacturer manual. Check every step against the machine, its manual and its decals before staff rely on it.\n\n## What this machine is\n\nSheet-fed offset press. The cylinders and inking rollers form in-running nips that can draw in and crush hands.\n\n## Key hazards\n\n- [G] In-running nips between the plate, blanket and impression cylinders, and on the inking and damping rollers. Most serious press injuries happen here.\n- [G] Grippers, chains and transfer cylinders in the feeder and delivery.\n- [G] Being drawn in while cleaning blankets or rollers on a moving press.\n- [G] Solvent washes and wipes, which are flammable and harmful to skin, eyes and lungs. Oily rags can self-heat.\n- [G] Noise from feeder air and running at speed.\n- [G] Unexpected start-up when two people work on the press.\n- [G] Pile lifts in the feeder and delivery, with a crush risk under a descending pile.\n\n## PPE\n\nglasses, hearing, boots, gloves (solvent-resistant nitrile for wash-up), hair, no_loose. [G]\n\n## Before you start\n\n- [G] All guards are closed, and the interlocked guards stop the press when opened. Test one.\n- [G] Emergency stops at the feeder, delivery and units have been tested\n- [G] Nip bars and trip bars are in place and undamaged\n- [G] Nothing left on the press: rags, tools, plate bars\n- [G] Solvent containers are closed, labelled and in a safety can. The oily rag bin has a closed lid.\n- [G] The feeder and delivery pile areas are clear of feet and objects\n\n## Operating safely\n\n1. [G] Make sure everyone is clear and call out before starting. On a press with a pre-start warning, wait for it to sound.\n2. [G] Use Inch (hold-to-run) for any movement with guards open. Never use continuous crawl with your hands near cylinders, unless the press has a trip bar that meets the standard.\n3. [G] Change plates using the press's plate-change mode, with the guard open and the press only moving on Inch.\n4. [G] Remove hickeys from moving cylinders only with a hickey picker, never a rag (HSE).\n5. [G] Wash blankets and rollers with the automatic wash-up where fitted. For manual blanket cleaning, use inch, stop, then clean. If two people are on the press, use inch, stop, lock (Safe button), then clean.\n6. [G] Pull test sheets only from the delivery's sample point.\n7. [G] Put used solvent rags straight into the lidded bin.\n\n## Shutting down and isolating\n\n- [G] End of day: stop the press, run the wash-up, lower the piles, and switch off at the main panel.\n- [G] For maintenance, clearing a wrap, or any reach into cylinders: stop, isolate at the main isolator, lock it with your personal lock and tag it, wait for movement to stop, then try the start buttons to confirm it is dead.\n- [G] Release stored energy too. That means air pressure in the feeder, and raised pile boards (lower them or block them).",
      "quiz": [
        {
          "q": "How should a hickey be removed from a moving blanket?",
          "options": [
            "With a rag",
            "With a hickey picker",
            "With a fingernail",
            "With a solvent wipe"
          ],
          "answer": 1
        },
        {
          "q": "Your hands need to be near the cylinders with the guard open. How may the press move?",
          "options": [
            "Continuous crawl",
            "Only on Inch, hold-to-run",
            "At make-ready speed",
            "Any speed if you are careful"
          ],
          "answer": 1
        },
        {
          "q": "Two people are washing blankets by hand. What procedure is used?",
          "options": [
            "Crawl and clean",
            "Inch, stop, lock (Safe), then clean",
            "Clean while running slowly",
            "One person holds the inch button down"
          ],
          "answer": 1
        },
        {
          "q": "Where do solvent rags go?",
          "options": [
            "The general rubbish",
            "On the press for later",
            "Into the lidded oily-rag bin",
            "Into a cardboard box"
          ],
          "answer": 2
        },
        {
          "q": "A sheet has wrapped around a blanket. What must happen before you reach in?",
          "options": [
            "Press Stop",
            "Isolate, lock and tag, then test that it won't start",
            "Open the guard",
            "Wait one minute"
          ],
          "answer": 1
        },
        {
          "q": "Which PPE is required when running the SM52?",
          "options": [
            "Safety glasses, hearing protection and safety boots",
            "Face shield only",
            "Hi-vis",
            "None"
          ],
          "answer": 0
        },
        {
          "q": "What must you check before starting the press?",
          "options": [
            "That the guards are closed, the e-stops work, and nothing is on the press",
            "Only the ink level",
            "Only the paper stock",
            "Nothing, the press checks itself"
          ],
          "answer": 0
        }
      ],
      "practical_items": [
        "Does the pre-start check and explains each item",
        "Wears the right PPE for the task",
        "Shows where the stop and emergency stop controls are, and how to isolate and lock out the machine",
        "Runs a job following the safe operating steps without prompting",
        "Clears a jam or misfeed safely, or explains how",
        "Shuts the machine down correctly"
      ]
    }
  },
  {
    "name": "Heidelberg GTO 52 offset press",
    "make_model": "Heidelberg GTO 52 (single colour)",
    "serial_no": "684787",
    "category": "Printing",
    "status": "Operational",
    "risk_level": "High",
    "authorised_only": 1,
    "content_source": "Generic draft, not from manufacturer manual",
    "description": "Single-colour sheet-fed offset press. An older machine, so its guarding may not meet current standards and must be checked.",
    "source_notes": "**Content source: Generic draft, not from manufacturer manual.**\n\nEach line is marked **[M]** if it comes from the manufacturer's own manual or safety material for this model, or **[G]** if it is generic good practice for this type of machine (Safe Work Australia, SafeWork NSW, WorkSafe NZ, HSE UK, AS/NZS 4024). [G] items have not been checked against this exact machine.\n\nRisk level in the draft: High.\n\n[likely] on hazards, [guessing] on guarding. The asset register shows serial 684787. [guessing] That probably dates it to the 1980s or 1990s, which is before modern EN 1010 guarding. Older GTOs often have fewer interlocks and nip bars than an SM52, so the risk assessment must check what guarding this one actually has. The same HSE sources as the SM52 apply.\n\nWhen a competent person has checked this page against the real machine, change \"Content source\" to \"Reviewed and approved\" and note who checked it and when.",
    "hazards": [
      "[G] Cylinder and roller nips, especially on the inking and damping train, which may be less guarded than on newer presses",
      "[G] Feeder and delivery grippers and chains",
      "[G] Manual blanket and roller wash-up on a press that may have no automatic wash-up or Safe button",
      "[G] Solvents and oily rags",
      "[G] Noise",
      "[G] Guards that have been removed or are missing over years of use. Check that every original guard is fitted."
    ],
    "ppe": [
      "glasses",
      "hearing",
      "boots",
      "gloves",
      "hair",
      "no_loose"
    ],
    "sop": "> DRAFT: Generic draft, not from manufacturer manual. Check every step against the machine, its manual and its decals before staff rely on it.\n\n1. [G] Call out before starting, and make sure no one has hands on the press.\n2. [G] With guards open, move the press only by Inch or by hand-turning with the handwheel where fitted, and only with the power isolated.\n3. [G] Wash up rollers using the wash-up blade or tray, with guards closed. Never hold a rag on moving rollers.\n4. [G] Clean blankets with inch, stop, then clean. Never clean them while the press is turning.\n5. [G] Use a hickey picker for hickeys.\n6. [G] Keep the feed and delivery areas tidy and pile boards lowered when the press is not in use.",
    "safe_work": "**PPE:** glasses, hearing, boots, gloves, hair, no_loose. [G]",
    "shutdown": "- [G] Stop, wash up, and switch off at the isolator.",
    "emergency": "- [G] For any reach into cylinders or rollers, or for maintenance: isolate, lock and tag, then try the start button to confirm it is dead.\n- [G] Bleed or isolate the air supply to the feeder, and lower the piles.\n\n**Lockout (isolation) for any work beyond normal operation:** Shut down, identify every energy source, isolate, release stored energy, fit a personal lock and a signed, dated danger tag, then try to restart to prove it is dead. Only the person whose tag it is removes it. A tag on its own is not isolation.",
    "prestart_items": [
      "[G] Every guard is fitted and closed, and the interlocks work. Report any guard that is missing.",
      "[G] The emergency stop works",
      "[G] Inch (jog) works and stops the press when released",
      "[G] No tools or rags on the press",
      "[G] The solvent safety can and lidded rag bin are in place"
    ],
    "module": {
      "title": "Heidelberg GTO 52 offset press induction",
      "summary": "Draft induction. Generic draft, not from manufacturer manual.",
      "content": "> DRAFT: Generic draft, not from manufacturer manual. Check every step against the machine, its manual and its decals before staff rely on it.\n\n## What this machine is\n\nSingle-colour sheet-fed offset press. An older machine, so its guarding may not meet current standards and must be checked.\n\n## Key hazards\n\n- [G] Cylinder and roller nips, especially on the inking and damping train, which may be less guarded than on newer presses\n- [G] Feeder and delivery grippers and chains\n- [G] Manual blanket and roller wash-up on a press that may have no automatic wash-up or Safe button\n- [G] Solvents and oily rags\n- [G] Noise\n- [G] Guards that have been removed or are missing over years of use. Check that every original guard is fitted.\n\n## PPE\n\nglasses, hearing, boots, gloves, hair, no_loose. [G]\n\n## Before you start\n\n- [G] Every guard is fitted and closed, and the interlocks work. Report any guard that is missing.\n- [G] The emergency stop works\n- [G] Inch (jog) works and stops the press when released\n- [G] No tools or rags on the press\n- [G] The solvent safety can and lidded rag bin are in place\n\n## Operating safely\n\n1. [G] Call out before starting, and make sure no one has hands on the press.\n2. [G] With guards open, move the press only by Inch or by hand-turning with the handwheel where fitted, and only with the power isolated.\n3. [G] Wash up rollers using the wash-up blade or tray, with guards closed. Never hold a rag on moving rollers.\n4. [G] Clean blankets with inch, stop, then clean. Never clean them while the press is turning.\n5. [G] Use a hickey picker for hickeys.\n6. [G] Keep the feed and delivery areas tidy and pile boards lowered when the press is not in use.\n\n## Shutting down and isolating\n\n- [G] Stop, wash up, and switch off at the isolator.\n- [G] For any reach into cylinders or rollers, or for maintenance: isolate, lock and tag, then try the start button to confirm it is dead.\n- [G] Bleed or isolate the air supply to the feeder, and lower the piles.",
      "quiz": [
        {
          "q": "A guard is missing from the GTO. What do you do?",
          "options": [
            "Run the job carefully",
            "Don't run it, and tell the supervisor straight away",
            "Tape a bit of card over the gap",
            "Run it only at slow speed"
          ],
          "answer": 1
        },
        {
          "q": "How should rollers be washed up?",
          "options": [
            "Hold a rag on the moving rollers",
            "Use the wash-up blade or tray with guards closed",
            "Spray solvent while it runs",
            "Remove the rollers every time"
          ],
          "answer": 1
        },
        {
          "q": "How should blankets be cleaned?",
          "options": [
            "While the press is crawling",
            "Inch, stop, then clean",
            "At full speed with a long rag",
            "Only with your fingers"
          ],
          "answer": 1
        },
        {
          "q": "Before reaching into the rollers to fix a fault, you must:",
          "options": [
            "Press Stop",
            "Isolate, lock and tag, then test that it won't start",
            "Open the guard",
            "Turn the speed dial to zero"
          ],
          "answer": 1
        },
        {
          "q": "Which PPE is needed on the GTO?",
          "options": [
            "Safety glasses, hearing protection, safety boots, and long hair tied back",
            "Hi-vis only",
            "Dust mask only",
            "None"
          ],
          "answer": 0
        },
        {
          "q": "Why is an older press like the GTO higher risk?",
          "options": [
            "It is faster",
            "It may have fewer interlocks and nip bars than a modern press",
            "It uses more ink",
            "It is not higher risk"
          ],
          "answer": 1
        }
      ],
      "practical_items": [
        "Does the pre-start check and explains each item",
        "Wears the right PPE for the task",
        "Shows where the stop and emergency stop controls are, and how to isolate and lock out the machine",
        "Runs a job following the safe operating steps without prompting",
        "Clears a jam or misfeed safely, or explains how",
        "Shuts the machine down correctly"
      ]
    }
  },
  {
    "name": "Heidelberg KSBA cylinder (die-cutter)",
    "make_model": "Heidelberg KSBA letterpress cylinder",
    "serial_no": "321601",
    "category": "Cutting",
    "status": "Operational",
    "risk_level": "High",
    "authorised_only": 1,
    "content_source": "Draft, partly from manufacturer manual",
    "description": "Old Heidelberg letterpress cylinder press, used at Print City only for die-cutting. Make-ready at the cylinder and bed is the most dangerous task on it.",
    "source_notes": "**Content source: Draft, partly from manufacturer manual.**\n\nEach line is marked **[M]** if it comes from the manufacturer's own manual or safety material for this model, or **[G]** if it is generic good practice for this type of machine (Safe Work Australia, SafeWork NSW, WorkSafe NZ, HSE UK, AS/NZS 4024). [G] items have not been checked against this exact machine.\n\nRisk level in the draft: High.\n\n[certain] that Print City uses it only for die-cutting (confirmed by the owner). [likely] for the [M] items, which come from Heidelberg's own Supplementary Manual for the KSBA and KSB, including its die-cutting chapter on pp. 70–72, and the 1967 Hints for the Pressman, Heidelberg Cylinder. Both are scanned originals on archive.org, read as OCR text, so check exact wording against the scan. The original manuals are about avoiding machine damage, not injury. All the injury controls are still [G]. This machine should get the first guarding assessment against AS/NZS 4024. On a converted cylinder press, the most dangerous moment is make-ready, with hands at the cylinder and bed while someone else can start it.\n\nWhen a competent person has checked this page against the real machine, change \"Content source\" to \"Reviewed and approved\" and note who checked it and when.",
    "hazards": [
      "[G] The cylinder–bed nip as the bed travels under the impression cylinder. It can crush or amputate hands during make-ready or when clearing sheets.",
      "[G] Cutting and perforating rules in the forme, which cause deep cuts when handling the die or making ready on it",
      "[G] The cutting jacket or plate on the cylinder, which has sharp edges and is heavy to fit",
      "[G] Feeder and delivery grippers and chains, and the flywheel, which keeps turning after power off",
      "[G] Stripping waste from die-cut sheets, which can cut fingers",
      "[G] Guards that are partial or missing on a machine of this age, and old electrical gear",
      "[G] Noise"
    ],
    "ppe": [
      "glasses",
      "hearing",
      "boots",
      "hair",
      "no_loose",
      "cut_gloves"
    ],
    "sop": "> DRAFT: Draft, partly from manufacturer manual. Check every step against the machine, its manual and its decals before staff rely on it.\n\n1. [G] Only trained, signed-off operators run this press. Make-ready is done by the operator alone, so nobody else is at the controls.\n2. [G] Do all make-ready, including fitting the die, patching, and adjusting pressure, with the power isolated and locked.\n3. [M] Heidelberg puts all make-ready under the die-cutting form. The spot sheet goes between the type bed and the steel plate, never on the cylinder side.\n4. [M] Use a steel plate under the die-cutting form to protect the type bed. With a 1 mm plate, the cutting rules must be 1 mm lower than type high. Without a plate, order rules exactly type high, because higher rules damage the bed.\n5. [M] Don't run board thicker than 0.020\" (about 0.5 mm, or 5 ply), and cut it with the grain parallel to the grippers.\n6. [M] Turn the press by the flywheel by hand only with the power switched off, which is how Heidelberg's own setup steps do it.\n7. [G] Handle dies by the wooden base, wearing cut-resistant gloves. Store them rules-down or covered.\n8. [G] Run the first sheets slowly and check the cut before full speed.\n9. [G] Never reach into the bed or cylinder area while the motor is on, even when the press is stopped and off impression.\n10. [G] Clear misfeeds only after a full stop. Isolate first if you have to reach past the grippers.\n11. [G] Strip waste away from the press, on a bench, wearing cut-resistant gloves.\n12. [M] Check the oil level only when the machine is idle. Lubricate the red-marked points daily.",
    "safe_work": "**PPE:** glasses, hearing, boots, hair, no_loose, and cut_gloves when handling dies, rules or the cutting jacket, and when stripping waste. Never wear gloves when hands are near the running grippers or cylinder. [G]",
    "shutdown": "- [G] Stop, wait for the flywheel to stop completely, then switch off at the isolator.",
    "emergency": "- [G] Lockout for make-ready, die changes, jacket changes, cleaning or any fault: isolate, fit your lock and a signed danger tag, wait for the flywheel to stop, then try the start control.\n- [G] Gravity and flywheel momentum are stored energy, so check that nothing can coast or roll before reaching in.\n\n**Lockout (isolation) for any work beyond normal operation:** Shut down, identify every energy source, isolate, release stored energy, fit a personal lock and a signed, dated danger tag, then try to restart to prove it is dead. Only the person whose tag it is removes it. A tag on its own is not isolation.",
    "prestart_items": [
      "[G] Every guard that belongs on the machine is fitted. Keep a photo list of them at the press.",
      "[M] The form and roller guard is down. Heidelberg: \"Before the machine can be started the form and roller guard must be down.\"",
      "[G] The stop button and isolator work",
      "[M] The form is locked up securely in the chase, with no loose rules or ejection rubber",
      "[M] Nothing is left lying on the form, and the quoin key is not left in a quoin",
      "[M] Bearers and racks are free of paper and dirt",
      "[M] The die-cutting jacket is clamped at the front edge and drawn tight at the rear tympan bar",
      "[G] The pressure setting suits the die and stock, and no patching tape or tools are left on the bed or cylinder",
      "[G] The handwheel is disengaged or guarded before running under power"
    ],
    "module": {
      "title": "Heidelberg KSBA cylinder (die-cutter) induction",
      "summary": "Draft induction. Draft, partly from manufacturer manual.",
      "content": "> DRAFT: Draft, partly from manufacturer manual. Check every step against the machine, its manual and its decals before staff rely on it.\n\n## What this machine is\n\nOld Heidelberg letterpress cylinder press, used at Print City only for die-cutting. Make-ready at the cylinder and bed is the most dangerous task on it.\n\n## Key hazards\n\n- [G] The cylinder–bed nip as the bed travels under the impression cylinder. It can crush or amputate hands during make-ready or when clearing sheets.\n- [G] Cutting and perforating rules in the forme, which cause deep cuts when handling the die or making ready on it\n- [G] The cutting jacket or plate on the cylinder, which has sharp edges and is heavy to fit\n- [G] Feeder and delivery grippers and chains, and the flywheel, which keeps turning after power off\n- [G] Stripping waste from die-cut sheets, which can cut fingers\n- [G] Guards that are partial or missing on a machine of this age, and old electrical gear\n- [G] Noise\n\n## PPE\n\nglasses, hearing, boots, hair, no_loose, and cut_gloves when handling dies, rules or the cutting jacket, and when stripping waste. Never wear gloves when hands are near the running grippers or cylinder. [G]\n\n## Before you start\n\n- [G] Every guard that belongs on the machine is fitted. Keep a photo list of them at the press.\n- [M] The form and roller guard is down. Heidelberg: \"Before the machine can be started the form and roller guard must be down.\"\n- [G] The stop button and isolator work\n- [M] The form is locked up securely in the chase, with no loose rules or ejection rubber\n- [M] Nothing is left lying on the form, and the quoin key is not left in a quoin\n- [M] Bearers and racks are free of paper and dirt\n- [M] The die-cutting jacket is clamped at the front edge and drawn tight at the rear tympan bar\n- [G] The pressure setting suits the die and stock, and no patching tape or tools are left on the bed or cylinder\n- [G] The handwheel is disengaged or guarded before running under power\n\n## Operating safely\n\n1. [G] Only trained, signed-off operators run this press. Make-ready is done by the operator alone, so nobody else is at the controls.\n2. [G] Do all make-ready, including fitting the die, patching, and adjusting pressure, with the power isolated and locked.\n3. [M] Heidelberg puts all make-ready under the die-cutting form. The spot sheet goes between the type bed and the steel plate, never on the cylinder side.\n4. [M] Use a steel plate under the die-cutting form to protect the type bed. With a 1 mm plate, the cutting rules must be 1 mm lower than type high. Without a plate, order rules exactly type high, because higher rules damage the bed.\n5. [M] Don't run board thicker than 0.020\" (about 0.5 mm, or 5 ply), and cut it with the grain parallel to the grippers.\n6. [M] Turn the press by the flywheel by hand only with the power switched off, which is how Heidelberg's own setup steps do it.\n7. [G] Handle dies by the wooden base, wearing cut-resistant gloves. Store them rules-down or covered.\n8. [G] Run the first sheets slowly and check the cut before full speed.\n9. [G] Never reach into the bed or cylinder area while the motor is on, even when the press is stopped and off impression.\n10. [G] Clear misfeeds only after a full stop. Isolate first if you have to reach past the grippers.\n11. [G] Strip waste away from the press, on a bench, wearing cut-resistant gloves.\n12. [M] Check the oil level only when the machine is idle. Lubricate the red-marked points daily.\n\n## Shutting down and isolating\n\n- [G] Stop, wait for the flywheel to stop completely, then switch off at the isolator.\n- [G] Lockout for make-ready, die changes, jacket changes, cleaning or any fault: isolate, fit your lock and a signed danger tag, wait for the flywheel to stop, then try the start control.\n- [G] Gravity and flywheel momentum are stored energy, so check that nothing can coast or roll before reaching in.",
      "quiz": [
        {
          "q": "When do you do make-ready on the KSBA?",
          "options": [
            "With the motor running and the press off impression",
            "With the power isolated and locked",
            "At slow speed",
            "Whenever the press is stopped"
          ],
          "answer": 1
        },
        {
          "q": "How do you handle a cutting die?",
          "options": [
            "By the cutting rules",
            "By the wooden base, wearing cut-resistant gloves",
            "By the ejection rubber",
            "Any way that is comfortable"
          ],
          "answer": 1
        },
        {
          "q": "Where is the most dangerous point on this press?",
          "options": [
            "The feed board",
            "The nip between the cylinder and the moving bed",
            "The delivery pile",
            "The control box"
          ],
          "answer": 1
        },
        {
          "q": "What must you wait for after pressing stop, before reaching in?",
          "options": [
            "The flywheel to stop completely, then isolate",
            "The lights to go off",
            "Ten seconds",
            "Nothing"
          ],
          "answer": 0
        },
        {
          "q": "Where should waste be stripped from die-cut sheets?",
          "options": [
            "At the delivery while it runs",
            "On a bench away from the press, wearing cut-resistant gloves",
            "In the feeder",
            "Anywhere"
          ],
          "answer": 1
        },
        {
          "q": "Who may run the KSBA?",
          "options": [
            "Anyone who has watched it",
            "Only trained, signed-off operators",
            "Casual staff",
            "Anyone wearing glasses"
          ],
          "answer": 1
        },
        {
          "q": "Should gloves be worn near the running grippers?",
          "options": [
            "Yes, always",
            "No, gloves can be caught. Cut gloves are only for handling dies and stripping.",
            "Only leather gloves",
            "Only on cold days"
          ],
          "answer": 1
        }
      ],
      "practical_items": [
        "Does the pre-start check and explains each item",
        "Wears the right PPE for the task",
        "Shows where the stop and emergency stop controls are, and how to isolate and lock out the machine",
        "Runs a job following the safe operating steps without prompting",
        "Clears a jam or misfeed safely, or explains how",
        "Shuts the machine down correctly"
      ]
    }
  },
  {
    "name": "Polar 92 EM guillotine",
    "make_model": "Polar 92 EM",
    "serial_no": null,
    "category": "Cutting",
    "status": "Operational",
    "risk_level": "High",
    "authorised_only": 1,
    "content_source": "Generic draft, not from manufacturer manual",
    "description": "Programmable paper-cutting guillotine with a light curtain and two-hand control. The highest-consequence machine on the floor.",
    "source_notes": "**Content source: Generic draft, not from manufacturer manual.**\n\nEach line is marked **[M]** if it comes from the manufacturer's own manual or safety material for this model, or **[G]** if it is generic good practice for this type of machine (Safe Work Australia, SafeWork NSW, WorkSafe NZ, HSE UK, AS/NZS 4024). [G] items have not been checked against this exact machine.\n\nRisk level in the draft: High.\n\n[likely] on hazards and checks, which come from WorkSafe NZ's paper-cutting guillotine guidance and the HSE guide to power-operated paper-cutting guillotines. Polar's own manual has not been checked yet. A US parts dealer [links Polar 92 and 92 EMC operating manuals](https://printerspartsusa.com/pages/polar-manuals); attach the Polar 92 manual under Documents and update this page from it. Knife-change steps must come from that manual or from your Polar service agent. [certain] Australian prosecutions over guillotine guarding have happened (for example, a $30k fine).\n\nWhen a competent person has checked this page against the real machine, change \"Content source\" to \"Reviewed and approved\" and note who checked it and when.",
    "hazards": [
      "[G] The knife: amputation, especially if the light curtain or two-hand control fails or is bypassed",
      "[G] Clamp descent: crushed fingers. HSE says most guillotine injuries happen during clamp descent while gauging, not from the knife.",
      "[G] The back gauge and the rear of the machine, which can crush and shear",
      "[G] Knife changing and cleaning: severe cuts from an exposed blade",
      "[G] Heavy paper stacks: manual handling",
      "[G] Noise"
    ],
    "ppe": [
      "boots",
      "hearing",
      "glasses",
      "hair",
      "no_loose"
    ],
    "sop": "> DRAFT: Generic draft, not from manufacturer manual. Check every step against the machine, its manual and its decals before staff rely on it.\n\n1. [G] Only signed-off operators use the guillotine.\n2. [G] Jog stacks against the back gauge and side lay before cutting, keeping your hands flat on top of the pile.\n3. [G] Check that your fingers and thumbs are clear before bringing the clamp down.\n4. [G] Keep both hands on the two-hand buttons for the whole cut. Never start a cut with a pedal (WorkSafe NZ).\n5. [G] Never reach under the clamp or knife, or behind the back gauge, while the machine can move.\n6. [G] Never bypass, tape or block the light curtain or two-hand controls.\n7. [G] Lift heavy stacks in smaller lifts, and use the air table where fitted.",
    "safe_work": "**PPE:** boots, hearing (WorkSafe NZ lists ear, eye and foot protection), glasses, hair, no_loose, and cut_gloves only for knife changes, never while cutting. [G]",
    "shutdown": "- [G] End of day: knife at the top, clamp up, switch off at the main switch.",
    "emergency": "- [G] Cleaning around the knife: isolate and lock first. Use the manufacturer's cleaning position, or bring the knife down onto the cutting stick. Wipe with a cloth on a holder, never with bare fingers along the edge.\n- [G] Knife changes are done only by trained, authorised people, using the Polar knife-change mode and knife-holding tools, with the area kept clear. Repeat the daily checks afterwards.\n- [G] Polar's own lockout point and knife-change procedure must be added from the manual. [guessing] that it has a lockable main switch.\n- [G] WorkSafe NZ: get regular inspections by a competent person, and remove the guillotine from service if it fails.\n\n**Lockout (isolation) for any work beyond normal operation:** Shut down, identify every energy source, isolate, release stored energy, fit a personal lock and a signed, dated danger tag, then try to restart to prove it is dead. Only the person whose tag it is removes it. A tag on its own is not isolation.",
    "prestart_items": [
      "[G] The light curtain status light is OK. Pass a test piece through the curtain at three heights, and check that the knife and clamp stop if it is broken mid-stroke.",
      "[G] Two-hand control: the cut starts only when both buttons are pressed together (within about 0.5 s) and stops if either is released.",
      "[G] Rear guard or covers in place. Interlocked covers stop the machine when opened.",
      "[G] After a trial cut, the knife doesn't sit below the clamp at the top of the stroke.",
      "[G] Cutting stick in good condition and not cut through",
      "[G] Faults written in the machine log. If any check fails, tag it out of service and tell the supervisor."
    ],
    "module": {
      "title": "Polar 92 EM guillotine induction",
      "summary": "Draft induction. Generic draft, not from manufacturer manual.",
      "content": "> DRAFT: Generic draft, not from manufacturer manual. Check every step against the machine, its manual and its decals before staff rely on it.\n\n## What this machine is\n\nProgrammable paper-cutting guillotine with a light curtain and two-hand control. The highest-consequence machine on the floor.\n\n## Key hazards\n\n- [G] The knife: amputation, especially if the light curtain or two-hand control fails or is bypassed\n- [G] Clamp descent: crushed fingers. HSE says most guillotine injuries happen during clamp descent while gauging, not from the knife.\n- [G] The back gauge and the rear of the machine, which can crush and shear\n- [G] Knife changing and cleaning: severe cuts from an exposed blade\n- [G] Heavy paper stacks: manual handling\n- [G] Noise\n\n## PPE\n\nboots, hearing (WorkSafe NZ lists ear, eye and foot protection), glasses, hair, no_loose, and cut_gloves only for knife changes, never while cutting. [G]\n\n## Before you start\n\n- [G] The light curtain status light is OK. Pass a test piece through the curtain at three heights, and check that the knife and clamp stop if it is broken mid-stroke.\n- [G] Two-hand control: the cut starts only when both buttons are pressed together (within about 0.5 s) and stops if either is released.\n- [G] Rear guard or covers in place. Interlocked covers stop the machine when opened.\n- [G] After a trial cut, the knife doesn't sit below the clamp at the top of the stroke.\n- [G] Cutting stick in good condition and not cut through\n- [G] Faults written in the machine log. If any check fails, tag it out of service and tell the supervisor.\n\n## Operating safely\n\n1. [G] Only signed-off operators use the guillotine.\n2. [G] Jog stacks against the back gauge and side lay before cutting, keeping your hands flat on top of the pile.\n3. [G] Check that your fingers and thumbs are clear before bringing the clamp down.\n4. [G] Keep both hands on the two-hand buttons for the whole cut. Never start a cut with a pedal (WorkSafe NZ).\n5. [G] Never reach under the clamp or knife, or behind the back gauge, while the machine can move.\n6. [G] Never bypass, tape or block the light curtain or two-hand controls.\n7. [G] Lift heavy stacks in smaller lifts, and use the air table where fitted.\n\n## Shutting down and isolating\n\n- [G] End of day: knife at the top, clamp up, switch off at the main switch.\n- [G] Cleaning around the knife: isolate and lock first. Use the manufacturer's cleaning position, or bring the knife down onto the cutting stick. Wipe with a cloth on a holder, never with bare fingers along the edge.\n- [G] Knife changes are done only by trained, authorised people, using the Polar knife-change mode and knife-holding tools, with the area kept clear. Repeat the daily checks afterwards.\n- [G] Polar's own lockout point and knife-change procedure must be added from the manual. [guessing] that it has a lockable main switch.\n- [G] WorkSafe NZ: get regular inspections by a competent person, and remove the guillotine from service if it fails.",
      "quiz": [
        {
          "q": "When do most guillotine injuries happen, according to HSE?",
          "options": [
            "During knife changes",
            "During clamp descent while gauging",
            "When switching on",
            "When stacking paper"
          ],
          "answer": 1
        },
        {
          "q": "The light curtain is not stopping the knife. What do you do?",
          "options": [
            "Keep cutting carefully",
            "Stop, tag it out of service, and tell the supervisor",
            "Turn the curtain off and use two hands",
            "Cut only small stacks"
          ],
          "answer": 1
        },
        {
          "q": "How should a cut be started?",
          "options": [
            "With the foot pedal",
            "With both hands on the two-hand buttons",
            "With one hand while holding the pile",
            "Using the auto program only"
          ],
          "answer": 1
        },
        {
          "q": "Who may change the knife?",
          "options": [
            "Any operator",
            "Only trained, authorised people using the knife-change mode and tools",
            "Whoever is free",
            "The delivery driver"
          ],
          "answer": 1
        },
        {
          "q": "When should you wear cut-resistant gloves?",
          "options": [
            "While cutting",
            "Only when handling or changing the knife",
            "Never",
            "While jogging paper"
          ],
          "answer": 1
        },
        {
          "q": "Before cleaning near the knife you must:",
          "options": [
            "Pause the program",
            "Isolate and lock out, and keep fingers off the edge",
            "Lower the clamp",
            "Turn the lights off"
          ],
          "answer": 1
        },
        {
          "q": "What do you check with a test piece every day?",
          "options": [
            "The light curtain stops the knife and clamp",
            "The paper is square",
            "The cutting stick colour",
            "The screen brightness"
          ],
          "answer": 0
        },
        {
          "q": "Can you reach behind the back gauge to clear scrap?",
          "options": [
            "Yes, if the knife is up",
            "Only when the machine is isolated",
            "Yes, with gloves on",
            "Yes, between cuts"
          ],
          "answer": 1
        }
      ],
      "practical_items": [
        "Does the pre-start check and explains each item",
        "Wears the right PPE for the task",
        "Shows where the stop and emergency stop controls are, and how to isolate and lock out the machine",
        "Runs a job following the safe operating steps without prompting",
        "Clears a jam or misfeed safely, or explains how",
        "Shuts the machine down correctly"
      ]
    }
  },
  {
    "name": "Duplo DSC-10/60i suction collator",
    "make_model": "Duplo DSC-10/60i",
    "serial_no": null,
    "category": "Finishing",
    "status": "Operational",
    "risk_level": "Medium",
    "authorised_only": 1,
    "content_source": "Generic draft, not from manufacturer manual",
    "description": "10-bin suction collator, runs standalone. Takes 52 to 300 gsm stock, about 65 mm of paper per bin, up to 10,000 sets an hour.",
    "source_notes": "**Content source: Generic draft, not from manufacturer manual.**\n\nEach line is marked **[M]** if it comes from the manufacturer's own manual or safety material for this model, or **[G]** if it is generic good practice for this type of machine (Safe Work Australia, SafeWork NSW, WorkSafe NZ, HSE UK, AS/NZS 4024). [G] items have not been checked against this exact machine.\n\nRisk level in the draft: Medium.\n\n[certain] on what the machine is, from Duplo's DSC-10/60i page. It is a 10-bin suction collator with dual fans per bin, double-feed sensors, about 65 mm (2.6\") of paper per bin, 52 to 300 gsm stock and up to 10,000 sets an hour, and it can feed a Duplo booklet maker. [guessing] on the safety items, because the operator manual was not available. All hazards and steps are [G]. [certain] At Print City it runs standalone, separate from the DBM-150 (confirmed by the owner).\n\nWhen a competent person has checked this page against the real machine, change \"Content source\" to \"Reviewed and approved\" and note who checked it and when.",
    "hazards": [
      "[G] Feed rollers and transport belts between the bins and the output, with in-running nips",
      "[G] Bin trays that lift as they feed, which can pinch fingers between the stack and the bin above",
      "[G] Fans and suction, which can draw in loose items, plus noise",
      "[G] The output tray or stacker, where sets can pinch hands against the frame",
      "[G] Repetitive loading of 10 bins, and lifting reams"
    ],
    "ppe": [
      "hair",
      "no_loose"
    ],
    "sop": "> DRAFT: Generic draft, not from manufacturer manual. Check every step against the machine, its manual and its decals before staff rely on it.\n\n1. [G] Load bins with the tower stopped, keeping the stack under about 65 mm and your fingers off the bin edges.\n2. [G] Run the automatic paper calibration for each new stock.\n3. [G] Run one test set and check the page order before the full run.\n4. [G] When a double-feed or misfeed alarm stops the tower, clear only the bin the panel shows.\n5. [G] Never reach into the transport path while it runs.",
    "safe_work": "**PPE:** hair, no_loose, and hearing if a noise check shows over 85 dB(A). [G]",
    "shutdown": "- [G] Stop, then switch off the collator.",
    "emergency": "- [G] For cleaning feed rollers or clearing beyond the operator covers: switch off and unplug, or lock the isolator.\n\n**Lockout (isolation) for any work beyond normal operation:** Shut down, identify every energy source, isolate, release stored energy, fit a personal lock and a signed, dated danger tag, then try to restart to prove it is dead. Only the person whose tag it is removes it. A tag on its own is not isolation.",
    "prestart_items": [
      "[G] Covers closed, and the system reports no interlock or door errors",
      "[G] Emergency stop or stop button tested",
      "[G] Bins empty of scraps and foreign objects",
      "[G] Double-feed detection switched on and calibrated for the stock",
      "[G] Output tray or stacker clear"
    ],
    "module": {
      "title": "Duplo DSC-10/60i suction collator induction",
      "summary": "Draft induction. Generic draft, not from manufacturer manual.",
      "content": "> DRAFT: Generic draft, not from manufacturer manual. Check every step against the machine, its manual and its decals before staff rely on it.\n\n## What this machine is\n\n10-bin suction collator, runs standalone. Takes 52 to 300 gsm stock, about 65 mm of paper per bin, up to 10,000 sets an hour.\n\n## Key hazards\n\n- [G] Feed rollers and transport belts between the bins and the output, with in-running nips\n- [G] Bin trays that lift as they feed, which can pinch fingers between the stack and the bin above\n- [G] Fans and suction, which can draw in loose items, plus noise\n- [G] The output tray or stacker, where sets can pinch hands against the frame\n- [G] Repetitive loading of 10 bins, and lifting reams\n\n## PPE\n\nhair, no_loose, and hearing if a noise check shows over 85 dB(A). [G]\n\n## Before you start\n\n- [G] Covers closed, and the system reports no interlock or door errors\n- [G] Emergency stop or stop button tested\n- [G] Bins empty of scraps and foreign objects\n- [G] Double-feed detection switched on and calibrated for the stock\n- [G] Output tray or stacker clear\n\n## Operating safely\n\n1. [G] Load bins with the tower stopped, keeping the stack under about 65 mm and your fingers off the bin edges.\n2. [G] Run the automatic paper calibration for each new stock.\n3. [G] Run one test set and check the page order before the full run.\n4. [G] When a double-feed or misfeed alarm stops the tower, clear only the bin the panel shows.\n5. [G] Never reach into the transport path while it runs.\n\n## Shutting down and isolating\n\n- [G] Stop, then switch off the collator.\n- [G] For cleaning feed rollers or clearing beyond the operator covers: switch off and unplug, or lock the isolator.",
      "quiz": [
        {
          "q": "How many bins does the DSC-10/60i have?",
          "options": [
            "6",
            "10",
            "20",
            "60"
          ],
          "answer": 1
        },
        {
          "q": "When should you load the bins?",
          "options": [
            "While it is running",
            "With the tower stopped",
            "Only after a jam",
            "Any time"
          ],
          "answer": 1
        },
        {
          "q": "The double-feed alarm stops the run. What do you do?",
          "options": [
            "Switch off detection and carry on",
            "Clear the bin the panel shows, then restart",
            "Run faster",
            "Remove all the paper"
          ],
          "answer": 1
        },
        {
          "q": "Before cleaning the feed rollers you must:",
          "options": [
            "Pause the job",
            "Switch off and unplug, or lock out",
            "Turn off the fans",
            "Empty one bin"
          ],
          "answer": 1
        },
        {
          "q": "Why run a test set first?",
          "options": [
            "To check the page order before the full run",
            "To warm up the fans",
            "It isn't needed",
            "To test the e-stop"
          ],
          "answer": 0
        }
      ],
      "practical_items": [
        "Does the pre-start check and explains each item",
        "Wears the right PPE for the task",
        "Shows where the stop and emergency stop controls are, and how to isolate and lock out the machine",
        "Runs a job following the safe operating steps without prompting",
        "Clears a jam or misfeed safely, or explains how",
        "Shuts the machine down correctly"
      ]
    }
  },
  {
    "name": "Multigraf Touchline CF375 creaser folder",
    "make_model": "Multigraf Touchline CF375",
    "serial_no": null,
    "category": "Finishing",
    "status": "Operational",
    "risk_level": "Medium",
    "authorised_only": 1,
    "content_source": "Generic draft, not from manufacturer manual",
    "description": "Creases, perforates and folds in one pass. Sheets from 105 x 148 mm up to 375 x 660 mm.",
    "source_notes": "**Content source: Generic draft, not from manufacturer manual.**\n\nEach line is marked **[M]** if it comes from the manufacturer's own manual or safety material for this model, or **[G]** if it is generic good practice for this type of machine (Safe Work Australia, SafeWork NSW, WorkSafe NZ, HSE UK, AS/NZS 4024). [G] items have not been checked against this exact machine.\n\nRisk level in the draft: Medium.\n\n[certain] on what the machine is, from Duplo's Touchline CF375 page. It creases and folds in one pass, sets crease depth automatically, uses Multigraf's Pro-Knife fold system, has a perforating device, double-sheet detection and a touchscreen, takes sheets from 105 x 148 mm up to 375 x 660 mm, runs about 5,000 A4 sheets an hour and weighs about 196 kg. [guessing] on the safety items, because no public operator manual was found. The register's \"Major 904222\" was probably a supplier code. The fold-roller guarding rule comes from HSE press safeguarding, which calls for fixed guards or nip bars within 6 mm. Everything else is [G].\n\nWhen a competent person has checked this page against the real machine, change \"Content source\" to \"Reviewed and approved\" and note who checked it and when.",
    "hazards": [
      "[G] In-running nips at the fold rollers, which can draw in fingers, gloves, hair and sleeves",
      "[G] The crease tooling and fold knife, which can crush",
      "[G] The perforating wheel, which can cut",
      "[G] Feed belts and the feed table",
      "[G] Its 196 kg weight. Never move it without a plan."
    ],
    "ppe": [
      "hair",
      "no_loose"
    ],
    "sop": "> DRAFT: Generic draft, not from manufacturer manual. Check every step against the machine, its manual and its decals before staff rely on it.\n\n1. [G] Load or select the job program on the touchscreen and check the crease, perf and fold positions.\n2. [G] Run test sheets and check them before the full run.\n3. [G] When the machine stops on a jam, open only the cover the screen shows and remove the sheet. Never reach into the rollers while they turn.\n4. [G] Change perf or crease tooling only with the machine switched off.",
    "safe_work": "**PPE:** hair, no_loose. No gloves near the rollers, because they can be drawn in. Use cut_gloves only when changing perf wheels with the machine off. [G]",
    "shutdown": "- [G] Stop, then switch off at the main switch.",
    "emergency": "- [G] For roller cleaning, tooling changes or jams deep in the fold unit: switch off and unplug, or lock the isolator.\n\n**Lockout (isolation) for any work beyond normal operation:** Shut down, identify every energy source, isolate, release stored energy, fit a personal lock and a signed, dated danger tag, then try to restart to prove it is dead. Only the person whose tag it is removes it. A tag on its own is not isolation.",
    "prestart_items": [
      "[G] Covers closed, with no interlock errors on the touchscreen",
      "[G] Stop button tested",
      "[G] Crease and perf tooling seated and locked",
      "[G] Feed and delivery areas clear",
      "[G] Double-sheet detection on"
    ],
    "module": {
      "title": "Multigraf Touchline CF375 creaser folder induction",
      "summary": "Draft induction. Generic draft, not from manufacturer manual.",
      "content": "> DRAFT: Generic draft, not from manufacturer manual. Check every step against the machine, its manual and its decals before staff rely on it.\n\n## What this machine is\n\nCreases, perforates and folds in one pass. Sheets from 105 x 148 mm up to 375 x 660 mm.\n\n## Key hazards\n\n- [G] In-running nips at the fold rollers, which can draw in fingers, gloves, hair and sleeves\n- [G] The crease tooling and fold knife, which can crush\n- [G] The perforating wheel, which can cut\n- [G] Feed belts and the feed table\n- [G] Its 196 kg weight. Never move it without a plan.\n\n## PPE\n\nhair, no_loose. No gloves near the rollers, because they can be drawn in. Use cut_gloves only when changing perf wheels with the machine off. [G]\n\n## Before you start\n\n- [G] Covers closed, with no interlock errors on the touchscreen\n- [G] Stop button tested\n- [G] Crease and perf tooling seated and locked\n- [G] Feed and delivery areas clear\n- [G] Double-sheet detection on\n\n## Operating safely\n\n1. [G] Load or select the job program on the touchscreen and check the crease, perf and fold positions.\n2. [G] Run test sheets and check them before the full run.\n3. [G] When the machine stops on a jam, open only the cover the screen shows and remove the sheet. Never reach into the rollers while they turn.\n4. [G] Change perf or crease tooling only with the machine switched off.\n\n## Shutting down and isolating\n\n- [G] Stop, then switch off at the main switch.\n- [G] For roller cleaning, tooling changes or jams deep in the fold unit: switch off and unplug, or lock the isolator.",
      "quiz": [
        {
          "q": "What is the main hazard on the CF375?",
          "options": [
            "The touchscreen",
            "In-running nips at the fold rollers",
            "The paper edges",
            "The delivery tray"
          ],
          "answer": 1
        },
        {
          "q": "Should you wear gloves near the fold rollers?",
          "options": [
            "Yes, always",
            "No, gloves can be drawn in",
            "Only cut-resistant gloves",
            "Only latex gloves"
          ],
          "answer": 1
        },
        {
          "q": "A sheet jams in the fold unit. What do you do?",
          "options": [
            "Reach in while it runs",
            "Let it stop, then open the cover the screen shows",
            "Run more sheets through",
            "Blow it out with air"
          ],
          "answer": 1
        },
        {
          "q": "When do you change the perf wheel?",
          "options": [
            "While running slowly",
            "With the machine switched off",
            "On pause",
            "Between jobs, with it still running"
          ],
          "answer": 1
        },
        {
          "q": "Why run test sheets first?",
          "options": [
            "To check the crease, perf and fold positions",
            "To warm up the motor",
            "It isn't needed",
            "To test the e-stop"
          ],
          "answer": 0
        }
      ],
      "practical_items": [
        "Does the pre-start check and explains each item",
        "Wears the right PPE for the task",
        "Shows where the stop and emergency stop controls are, and how to isolate and lock out the machine",
        "Runs a job following the safe operating steps without prompting",
        "Clears a jam or misfeed safely, or explains how",
        "Shuts the machine down correctly"
      ]
    }
  },
  {
    "name": "Barudan embroidery machine",
    "make_model": "Barudan BEKT-S1501CAII (single head, 15 needle)",
    "serial_no": null,
    "category": "Other",
    "status": "Operational",
    "risk_level": "Medium",
    "authorised_only": 1,
    "content_source": "Generic draft, not from manufacturer manual",
    "description": "Single-head, 15-needle commercial embroidery machine.",
    "source_notes": "**Content source: Generic draft, not from manufacturer manual.**\n\nEach line is marked **[M]** if it comes from the manufacturer's own manual or safety material for this model, or **[G]** if it is generic good practice for this type of machine (Safe Work Australia, SafeWork NSW, WorkSafe NZ, HSE UK, AS/NZS 4024). [G] items have not been checked against this exact machine.\n\nRisk level in the draft: Low to Medium.\n\n[likely] that this is a Barudan single-head, 15-needle machine, going by the model code. [guessing] on everything else. No Barudan manual was checked. All items are [G].\n\nWhen a competent person has checked this page against the real machine, change \"Content source\" to \"Reviewed and approved\" and note who checked it and when.",
    "hazards": [
      "[G] Needle bar at high speed, which can puncture fingers near the needle plate",
      "[G] The take-up levers and pantograph or frame, which move fast and can crush or pinch fingers between the hoop and the frame",
      "[G] Thread trimmer blades under the needle plate",
      "[G] Broken needles flying off. Eye protection helps.",
      "[G] Hoops snapping shut on fingers"
    ],
    "ppe": [
      "glasses",
      "hair",
      "no_loose"
    ],
    "sop": "> DRAFT: Generic draft, not from manufacturer manual. Check every step against the machine, its manual and its decals before staff rely on it.\n\n1. [G] Hoop garments off the machine, and keep your fingers out of the hoop joint as it closes.\n2. [G] Trace the design outline before you sew, to check the frame clears the hoop.\n3. [G] Keep your hands out of the needle and frame area while it sews. Use the stop switch before reaching in.\n4. [G] Rethread and change needles only with the machine stopped. For needle changes, switch it off.",
    "safe_work": "**PPE:** glasses, hair, no_loose. [G]",
    "shutdown": "- [G] Stop, then switch off at the main switch.",
    "emergency": "- [G] For needle changes, bobbin case cleaning, oiling or trimmer work: switch off and unplug.\n\n**Lockout (isolation) for any work beyond normal operation:** Shut down, identify every energy source, isolate, release stored energy, fit a personal lock and a signed, dated danger tag, then try to restart to prove it is dead. Only the person whose tag it is removes it. A tag on its own is not isolation.",
    "prestart_items": [
      "[G] Needle and take-up guards in place",
      "[G] No bent or blunt needles",
      "[G] Hoop secured in the frame, and the frame path clear of objects",
      "[G] Stop switch working"
    ],
    "module": {
      "title": "Barudan embroidery machine induction",
      "summary": "Draft induction. Generic draft, not from manufacturer manual.",
      "content": "> DRAFT: Generic draft, not from manufacturer manual. Check every step against the machine, its manual and its decals before staff rely on it.\n\n## What this machine is\n\nSingle-head, 15-needle commercial embroidery machine.\n\n## Key hazards\n\n- [G] Needle bar at high speed, which can puncture fingers near the needle plate\n- [G] The take-up levers and pantograph or frame, which move fast and can crush or pinch fingers between the hoop and the frame\n- [G] Thread trimmer blades under the needle plate\n- [G] Broken needles flying off. Eye protection helps.\n- [G] Hoops snapping shut on fingers\n\n## PPE\n\nglasses, hair, no_loose. [G]\n\n## Before you start\n\n- [G] Needle and take-up guards in place\n- [G] No bent or blunt needles\n- [G] Hoop secured in the frame, and the frame path clear of objects\n- [G] Stop switch working\n\n## Operating safely\n\n1. [G] Hoop garments off the machine, and keep your fingers out of the hoop joint as it closes.\n2. [G] Trace the design outline before you sew, to check the frame clears the hoop.\n3. [G] Keep your hands out of the needle and frame area while it sews. Use the stop switch before reaching in.\n4. [G] Rethread and change needles only with the machine stopped. For needle changes, switch it off.\n\n## Shutting down and isolating\n\n- [G] Stop, then switch off at the main switch.\n- [G] For needle changes, bobbin case cleaning, oiling or trimmer work: switch off and unplug.",
      "quiz": [
        {
          "q": "A thread breaks mid-design. What do you do?",
          "options": [
            "Rethread while it keeps sewing",
            "Press stop, then rethread",
            "Pull the thread through the needle while it runs",
            "Switch colours"
          ],
          "answer": 1
        },
        {
          "q": "How should you change a needle?",
          "options": [
            "With the machine running slowly",
            "With the machine switched off",
            "On pause",
            "Any time"
          ],
          "answer": 1
        },
        {
          "q": "Why trace the design before sewing?",
          "options": [
            "To check the frame won't hit the hoop",
            "To warm up the motor",
            "To count stitches",
            "It isn't needed"
          ],
          "answer": 0
        },
        {
          "q": "What PPE applies?",
          "options": [
            "Safety glasses and long hair tied back",
            "Hearing protection only",
            "Cut gloves",
            "None"
          ],
          "answer": 0
        },
        {
          "q": "Where are the fingers most at risk?",
          "options": [
            "The needle area and between the hoop and frame",
            "The thread stand",
            "The screen",
            "The table legs"
          ],
          "answer": 0
        }
      ],
      "practical_items": [
        "Does the pre-start check and explains each item",
        "Wears the right PPE for the task",
        "Shows where the stop and emergency stop controls are, and how to isolate and lock out the machine",
        "Runs a job following the safe operating steps without prompting",
        "Clears a jam or misfeed safely, or explains how",
        "Shuts the machine down correctly"
      ]
    }
  },
  {
    "name": "Duplo 618 slitter cutter creaser",
    "make_model": "Duplo DC-618",
    "serial_no": null,
    "category": "Cutting",
    "status": "Operational",
    "risk_level": "Medium",
    "authorised_only": 1,
    "content_source": "Generic draft, not from manufacturer manual",
    "description": "Automated slitter, cutter and creaser for finishing cards, flyers and similar work in one pass.",
    "source_notes": "**Content source: Generic draft, not from manufacturer manual.**\n\nEach line is marked **[M]** if it comes from the manufacturer's own manual or safety material for this model, or **[G]** if it is generic good practice for this type of machine (Safe Work Australia, SafeWork NSW, WorkSafe NZ, HSE UK, AS/NZS 4024). [G] items have not been checked against this exact machine.\n\nRisk level in the draft: Medium.\n\n[likely] that this is the Duplo DC-618, an automated slitter, cutter and creaser. [guessing] on specifics. Duplo's DC-618 manual was not checked. All items are [G].\n\nWhen a competent person has checked this page against the real machine, change \"Content source\" to \"Reviewed and approved\" and note who checked it and when.",
    "hazards": [
      "[G] Slitter blades and the guillotine-style cross cutter inside, with laceration and amputation risk if covers are bypassed",
      "[G] Creasing and perforating modules, which can crush",
      "[G] Feed rollers with in-running nips",
      "[G] Sharp, heavy slitter modules when changing tools",
      "[G] Trim waste: sharp strips, and a full waste bin"
    ],
    "ppe": [
      "hair",
      "no_loose",
      "cut_gloves"
    ],
    "sop": "> DRAFT: Generic draft, not from manufacturer manual. Check every step against the machine, its manual and its decals before staff rely on it.\n\n1. [G] Load the job program, or scan the sheet's barcode or registration mark where it uses them.\n2. [G] Run a test sheet and check the cut and crease positions.\n3. [G] Clear jams only when stopped. Open the top cover, which interlocks it, and remove the sheet as the panel guides you.\n4. [G] Swap modules with the machine stopped, holding them by their handles and keeping your fingers off the blades.",
    "safe_work": "**PPE:** hair, no_loose, cut_gloves when handling slitter modules or emptying waste. [G]",
    "shutdown": "- [G] Stop, then switch off at the main switch.",
    "emergency": "- [G] For blade cleaning or anything beyond operator covers: switch off and unplug.\n\n**Lockout (isolation) for any work beyond normal operation:** Shut down, identify every energy source, isolate, release stored energy, fit a personal lock and a signed, dated danger tag, then try to restart to prove it is dead. Only the person whose tag it is removes it. A tag on its own is not isolation.",
    "prestart_items": [
      "[G] Top cover and waste bin closed, with no interlock errors",
      "[G] Slitter and creaser modules seated and locked",
      "[G] Waste bin emptied",
      "[G] Feed tray clear"
    ],
    "module": {
      "title": "Duplo 618 slitter cutter creaser induction",
      "summary": "Draft induction. Generic draft, not from manufacturer manual.",
      "content": "> DRAFT: Generic draft, not from manufacturer manual. Check every step against the machine, its manual and its decals before staff rely on it.\n\n## What this machine is\n\nAutomated slitter, cutter and creaser for finishing cards, flyers and similar work in one pass.\n\n## Key hazards\n\n- [G] Slitter blades and the guillotine-style cross cutter inside, with laceration and amputation risk if covers are bypassed\n- [G] Creasing and perforating modules, which can crush\n- [G] Feed rollers with in-running nips\n- [G] Sharp, heavy slitter modules when changing tools\n- [G] Trim waste: sharp strips, and a full waste bin\n\n## PPE\n\nhair, no_loose, cut_gloves when handling slitter modules or emptying waste. [G]\n\n## Before you start\n\n- [G] Top cover and waste bin closed, with no interlock errors\n- [G] Slitter and creaser modules seated and locked\n- [G] Waste bin emptied\n- [G] Feed tray clear\n\n## Operating safely\n\n1. [G] Load the job program, or scan the sheet's barcode or registration mark where it uses them.\n2. [G] Run a test sheet and check the cut and crease positions.\n3. [G] Clear jams only when stopped. Open the top cover, which interlocks it, and remove the sheet as the panel guides you.\n4. [G] Swap modules with the machine stopped, holding them by their handles and keeping your fingers off the blades.\n\n## Shutting down and isolating\n\n- [G] Stop, then switch off at the main switch.\n- [G] For blade cleaning or anything beyond operator covers: switch off and unplug.",
      "quiz": [
        {
          "q": "How do you handle a slitter module?",
          "options": [
            "By the blades",
            "By its handles, wearing cut gloves",
            "With pliers",
            "While the machine runs"
          ],
          "answer": 1
        },
        {
          "q": "A sheet jams inside. What is the first step?",
          "options": [
            "Reach in through the feed",
            "Wait for it to stop, then open the top cover",
            "Run the next sheet",
            "Switch off at the wall and shake it"
          ],
          "answer": 1
        },
        {
          "q": "Why run a test sheet?",
          "options": [
            "To check the cut and crease positions",
            "To clean the rollers",
            "To test the e-stop",
            "It isn't needed"
          ],
          "answer": 0
        },
        {
          "q": "When do you empty the waste bin?",
          "options": [
            "When prompted, with the machine stopped",
            "While it runs",
            "Never",
            "Weekly only"
          ],
          "answer": 0
        },
        {
          "q": "Before cleaning the blades you must:",
          "options": [
            "Pause the job",
            "Switch off and unplug",
            "Open the feed tray",
            "Lower the speed"
          ],
          "answer": 1
        }
      ],
      "practical_items": [
        "Does the pre-start check and explains each item",
        "Wears the right PPE for the task",
        "Shows where the stop and emergency stop controls are, and how to isolate and lock out the machine",
        "Runs a job following the safe operating steps without prompting",
        "Clears a jam or misfeed safely, or explains how",
        "Shuts the machine down correctly"
      ]
    }
  },
  {
    "name": "Duplo DBM-150 booklet maker with DSF-2200 feeder",
    "make_model": "Duplo DBM-150 + DSF-2200 suction feeder",
    "serial_no": null,
    "category": "Finishing",
    "status": "Operational",
    "risk_level": "Medium",
    "authorised_only": 1,
    "content_source": "Draft, partly from manufacturer manual",
    "description": "Stitches, folds and (if the trimmer is fitted) trims booklets, fed from the DSF-2200 suction feed tower. Runs separately from the DSC-10/60i collator.",
    "source_notes": "**Content source: Draft, partly from manufacturer manual.**\n\nEach line is marked **[M]** if it comes from the manufacturer's own manual or safety material for this model, or **[G]** if it is generic good practice for this type of machine (Safe Work Australia, SafeWork NSW, WorkSafe NZ, HSE UK, AS/NZS 4024). [G] items have not been checked against this exact machine.\n\nRisk level in the draft: Medium.\n\n[likely] for the [M] items, which come from the Duplo Instruction Manual, Stapler Folder DBM-150 / Trimmer DBM-150T (third-party copy), including its safety pages i–v. The manual doesn't cover the DSF-2200 feeder, so its items stay [G]. The jam and staple steps are still [G] until checked against chapters 3 and 4 of the manual.\n\nWhen a competent person has checked this page against the real machine, change \"Content source\" to \"Reviewed and approved\" and note who checked it and when.",
    "hazards": [
      "[G] Stitcher heads, which can puncture and crush",
      "[G] The fold knife and fold rollers, with in-running nips",
      "[G] The trimmer knife if a trimmer is fitted, which can cause lacerations",
      "[G] Feed tower bins rising and lowering, and suction feed rollers",
      "[G] Noise from the feeder air"
    ],
    "ppe": [
      "hair",
      "no_loose",
      "cut_gloves"
    ],
    "sop": "> DRAFT: Draft, partly from manufacturer manual. Check every step against the machine, its manual and its decals before staff rely on it.\n\n1. [G] Load bins with the tower idle.\n2. [G] Run a test booklet and check the stitch, fold and trim.\n3. [M] Never touch or put anything into a rotating part while it runs. Duplo warns this \"could result in injury\".\n4. [G] Clear jams only after a full stop, opening the cover the panel indicates.\n5. [G] Change staple cartridges and adjust heads with the machine switched off.\n6. [M] If anything falls inside, switch off at the power switch and unplug straight away.\n7. [M] Don't remove the covers or back panel, and don't modify or repair the unit yourself.",
    "safe_work": "**PPE:** hair, no_loose, hearing if loud, cut_gloves for trim waste and stitcher work. [G]",
    "shutdown": "- [G] Stop, then switch off the booklet maker and the feeder.",
    "emergency": "- [M] Before cleaning, switch off at the power switch and pull the plug, gripping the plug and not the cord. Never touch the switch with wet hands.\n- [M] Unplug before moving the unit, and when it won't be used for a long time.\n- [G] For stitcher head work, trimmer knife work or roller cleaning, unplug both units or lock the isolator.\n\n**Lockout (isolation) for any work beyond normal operation:** Shut down, identify every energy source, isolate, release stored energy, fit a personal lock and a signed, dated danger tag, then try to restart to prove it is dead. Only the person whose tag it is removes it. A tag on its own is not isolation.",
    "prestart_items": [
      "[M] Top covers closed. Duplo: the machine \"will not operate if open\".",
      "[M] Supply is within 120–240 V AC, matching the nameplate, and the unit is on a level, stable stand",
      "[G] Emergency stop tested",
      "[G] Staple cartridges loaded",
      "[M] Trimmer scrap box emptied",
      "[M] Nothing sitting on or pushing against the stacker tray, which isn't rated for loads",
      "[G] Feeder bins clear"
    ],
    "module": {
      "title": "Duplo DBM-150 booklet maker with DSF-2200 feeder induction",
      "summary": "Draft induction. Draft, partly from manufacturer manual.",
      "content": "> DRAFT: Draft, partly from manufacturer manual. Check every step against the machine, its manual and its decals before staff rely on it.\n\n## What this machine is\n\nStitches, folds and (if the trimmer is fitted) trims booklets, fed from the DSF-2200 suction feed tower. Runs separately from the DSC-10/60i collator.\n\n## Key hazards\n\n- [G] Stitcher heads, which can puncture and crush\n- [G] The fold knife and fold rollers, with in-running nips\n- [G] The trimmer knife if a trimmer is fitted, which can cause lacerations\n- [G] Feed tower bins rising and lowering, and suction feed rollers\n- [G] Noise from the feeder air\n\n## PPE\n\nhair, no_loose, hearing if loud, cut_gloves for trim waste and stitcher work. [G]\n\n## Before you start\n\n- [M] Top covers closed. Duplo: the machine \"will not operate if open\".\n- [M] Supply is within 120–240 V AC, matching the nameplate, and the unit is on a level, stable stand\n- [G] Emergency stop tested\n- [G] Staple cartridges loaded\n- [M] Trimmer scrap box emptied\n- [M] Nothing sitting on or pushing against the stacker tray, which isn't rated for loads\n- [G] Feeder bins clear\n\n## Operating safely\n\n1. [G] Load bins with the tower idle.\n2. [G] Run a test booklet and check the stitch, fold and trim.\n3. [M] Never touch or put anything into a rotating part while it runs. Duplo warns this \"could result in injury\".\n4. [G] Clear jams only after a full stop, opening the cover the panel indicates.\n5. [G] Change staple cartridges and adjust heads with the machine switched off.\n6. [M] If anything falls inside, switch off at the power switch and unplug straight away.\n7. [M] Don't remove the covers or back panel, and don't modify or repair the unit yourself.\n\n## Shutting down and isolating\n\n- [G] Stop, then switch off the booklet maker and the feeder.\n- [M] Before cleaning, switch off at the power switch and pull the plug, gripping the plug and not the cord. Never touch the switch with wet hands.\n- [M] Unplug before moving the unit, and when it won't be used for a long time.\n- [G] For stitcher head work, trimmer knife work or roller cleaning, unplug both units or lock the isolator.",
      "quiz": [
        {
          "q": "A booklet jams in the fold area. What do you do?",
          "options": [
            "Pull it out while it runs",
            "Wait for a full stop, then open the cover indicated",
            "Run another set",
            "Turn the feeder air off"
          ],
          "answer": 1
        },
        {
          "q": "When do you adjust the stitcher heads?",
          "options": [
            "While running slowly",
            "With the machine switched off",
            "On pause",
            "Between sets"
          ],
          "answer": 1
        },
        {
          "q": "What PPE applies when emptying trim waste?",
          "options": [
            "Cut-resistant gloves",
            "Face shield",
            "Respirator",
            "None"
          ],
          "answer": 0
        },
        {
          "q": "Before servicing the stitcher you must:",
          "options": [
            "Pause the feeder",
            "Switch off and unplug both units or lock out",
            "Open the top cover",
            "Tell the next shift"
          ],
          "answer": 1
        },
        {
          "q": "Why run a test booklet?",
          "options": [
            "To check the stitch, fold and trim",
            "To warm up",
            "It isn't needed",
            "To count sheets"
          ],
          "answer": 0
        }
      ],
      "practical_items": [
        "Does the pre-start check and explains each item",
        "Wears the right PPE for the task",
        "Shows where the stop and emergency stop controls are, and how to isolate and lock out the machine",
        "Runs a job following the safe operating steps without prompting",
        "Clears a jam or misfeed safely, or explains how",
        "Shuts the machine down correctly"
      ]
    }
  },
  {
    "name": "HP Latex 630 Print and Cut Plus",
    "make_model": "HP Latex 630 Print and Cut Plus (HP Latex 64 Plus Cutter)",
    "serial_no": null,
    "category": "Wide format",
    "status": "Operational",
    "risk_level": "Medium",
    "authorised_only": 1,
    "content_source": "Draft, mostly from manufacturer manual",
    "description": "Wide-format latex roll printer (230 kg) with a separate HP Latex 64 Plus vinyl cutter (48 kg). Rolls weigh up to 42 kg and the curing module runs hot.",
    "source_notes": "**Content source: Draft, mostly from manufacturer manual.**\n\nEach line is marked **[M]** if it comes from the manufacturer's own manual or safety material for this model, or **[G]** if it is generic good practice for this type of machine (Safe Work Australia, SafeWork NSW, WorkSafe NZ, HSE UK, AS/NZS 4024). [G] items have not been checked against this exact machine.\n\nRisk level in the draft: Medium.\n\n[certain] on the specs, from HP's Latex 630 Print and Cut Plus specifications. The bundle includes the HP Latex 64 Plus Cutter. The printer weighs 230 kg and the cutter 48 kg. Rolls weigh up to 42 kg. The printer runs on 200 to 240 V with two power cords, a 5 A printer cord and a 12 A curing cord. [likely] on the safety items, which come from the HP Latex 600 family safety precautions and the HP Latex Plus cutter safety pages. Both are third-party copies, and HP's own 630 user guide was not checked. Check them against the guide that came with the printer.\n\nWhen a competent person has checked this page against the real machine, change \"Content source\" to \"Reviewed and approved\" and note who checked it and when.",
    "hazards": [
      "[M] The drying and curing modules run hot enough to burn. Don't touch their inside enclosures, and take care around the substrate path.",
      "[M] Moving parts, rolls and gears on both the printer and the cutter can catch clothing, jewellery, long hair, sleeves and gloves. Avoid standing close to the fans. Don't run either machine with covers bypassed.",
      "[M] Electrical: two printer power cords on their own circuits, and the cutter on an earthed outlet. No power boards. Don't open the curing modules or the electrical cabinet, and don't replace fuses yourself. If the built-in residual current breaker keeps tripping, call HP service.",
      "[M] Fire: only load media rated to 125 °C with an auto-ignition point above 250 °C. No flammable aerosols near either machine. Don't block the vents.",
      "[M] Heavy rolls of up to 42 kg may need more than one person or a lifting aid.",
      "[G] The cutter blade can cut. The cutter carriage and pinch rollers can pinch fingers."
    ],
    "ppe": [
      "hair",
      "no_loose",
      "boots",
      "gloves"
    ],
    "sop": "> DRAFT: Draft, mostly from manufacturer manual. Check every step against the machine, its manual and its decals before staff rely on it.\n\n1. [M] Load rolls with two people or a lifting aid, wearing boots and gloves.\n2. [G] Choose the correct media preset so the curing temperature suits the media.\n3. [M] Keep your hands, sleeves and hair away from moving rolls while printing.\n4. [M] Let the curing zone cool before clearing a media crash or reaching along the substrate path.\n5. [likely] Wear gloves when changing ink cartridges or printhead parts.\n6. [G] On the cutter, keep your hands out of the carriage path. Change blades with the cutter paused or off, and don't touch the blade tip.",
    "safe_work": "**PPE:** hair, no_loose [M], boots and gloves for heavy rolls [M], and gloves for ink cartridges and printhead parts [likely].",
    "shutdown": "- [G] Normal shutdown: use the front power key on the printer and the cutter.",
    "emergency": "- [M] Call HP service and stop using it if there is a damaged cord or curing module, liquid inside, smoke or an odd smell, or repeated breaker trips.\n- [G] Before any work beyond operator maintenance, unplug both printer cords and the cutter cord.\n\n**Lockout (isolation) for any work beyond normal operation:** Shut down, identify every energy source, isolate, release stored energy, fit a personal lock and a signed, dated danger tag, then try to restart to prove it is dead. Only the person whose tag it is removes it. A tag on its own is not isolation.",
    "prestart_items": [
      "[M] Printer cords (5 A printer and 12 A curing) and the cutter cord are undamaged and plugged into their own wall outlets",
      "[M] Vents and fans not blocked",
      "[G] Curing zone and substrate path clear of scraps and tools",
      "[M] The media is rated for curing temperatures (125 °C, auto-ignition above 250 °C)",
      "[G] Cutter blade holder seated, and the cutter bed clear"
    ],
    "module": {
      "title": "HP Latex 630 Print and Cut Plus induction",
      "summary": "Draft induction. Draft, mostly from manufacturer manual.",
      "content": "> DRAFT: Draft, mostly from manufacturer manual. Check every step against the machine, its manual and its decals before staff rely on it.\n\n## What this machine is\n\nWide-format latex roll printer (230 kg) with a separate HP Latex 64 Plus vinyl cutter (48 kg). Rolls weigh up to 42 kg and the curing module runs hot.\n\n## Key hazards\n\n- [M] The drying and curing modules run hot enough to burn. Don't touch their inside enclosures, and take care around the substrate path.\n- [M] Moving parts, rolls and gears on both the printer and the cutter can catch clothing, jewellery, long hair, sleeves and gloves. Avoid standing close to the fans. Don't run either machine with covers bypassed.\n- [M] Electrical: two printer power cords on their own circuits, and the cutter on an earthed outlet. No power boards. Don't open the curing modules or the electrical cabinet, and don't replace fuses yourself. If the built-in residual current breaker keeps tripping, call HP service.\n- [M] Fire: only load media rated to 125 °C with an auto-ignition point above 250 °C. No flammable aerosols near either machine. Don't block the vents.\n- [M] Heavy rolls of up to 42 kg may need more than one person or a lifting aid.\n- [G] The cutter blade can cut. The cutter carriage and pinch rollers can pinch fingers.\n\n## PPE\n\nhair, no_loose [M], boots and gloves for heavy rolls [M], and gloves for ink cartridges and printhead parts [likely].\n\n## Before you start\n\n- [M] Printer cords (5 A printer and 12 A curing) and the cutter cord are undamaged and plugged into their own wall outlets\n- [M] Vents and fans not blocked\n- [G] Curing zone and substrate path clear of scraps and tools\n- [M] The media is rated for curing temperatures (125 °C, auto-ignition above 250 °C)\n- [G] Cutter blade holder seated, and the cutter bed clear\n\n## Operating safely\n\n1. [M] Load rolls with two people or a lifting aid, wearing boots and gloves.\n2. [G] Choose the correct media preset so the curing temperature suits the media.\n3. [M] Keep your hands, sleeves and hair away from moving rolls while printing.\n4. [M] Let the curing zone cool before clearing a media crash or reaching along the substrate path.\n5. [likely] Wear gloves when changing ink cartridges or printhead parts.\n6. [G] On the cutter, keep your hands out of the carriage path. Change blades with the cutter paused or off, and don't touch the blade tip.\n\n## Shutting down and isolating\n\n- [G] Normal shutdown: use the front power key on the printer and the cutter.\n- [M] Call HP service and stop using it if there is a damaged cord or curing module, liquid inside, smoke or an odd smell, or repeated breaker trips.\n- [G] Before any work beyond operator maintenance, unplug both printer cords and the cutter cord.",
      "quiz": [
        {
          "q": "How many power cords does the Latex 630 printer use?",
          "options": [
            "One",
            "Two, a printer cord and a curing cord",
            "Three",
            "It runs on the cutter's cord"
          ],
          "answer": 1
        },
        {
          "q": "Can the printer or cutter be plugged into a power board?",
          "options": [
            "Yes",
            "No, each needs its own wall outlet",
            "Only the cutter",
            "Only overnight"
          ],
          "answer": 1
        },
        {
          "q": "Media has crashed near the curing zone. What do you do?",
          "options": [
            "Pull it out straight away",
            "Let the curing zone cool first",
            "Spray it with water",
            "Keep printing"
          ],
          "answer": 1
        },
        {
          "q": "Which media must not be loaded?",
          "options": [
            "Any vinyl",
            "Media not rated to 125 °C or with an auto-ignition point below 250 °C",
            "Banner material",
            "Paper"
          ],
          "answer": 1
        },
        {
          "q": "A roll can weigh up to 42 kg. How should it be loaded?",
          "options": [
            "By one person",
            "With two people or a lifting aid, wearing boots and gloves",
            "By rolling it along the floor",
            "By dropping it onto the spindle"
          ],
          "answer": 1
        },
        {
          "q": "The breaker on the printer keeps tripping. What do you do?",
          "options": [
            "Reset it and keep going",
            "Replace the fuse",
            "Stop using it and call HP service",
            "Plug it into another circuit with a power board"
          ],
          "answer": 2
        }
      ],
      "practical_items": [
        "Does the pre-start check and explains each item",
        "Wears the right PPE for the task",
        "Shows where the stop and emergency stop controls are, and how to isolate and lock out the machine",
        "Runs a job following the safe operating steps without prompting",
        "Clears a jam or misfeed safely, or explains how",
        "Shuts the machine down correctly"
      ]
    }
  },
  {
    "name": "Mimaki UCJV300-160 UV print and cut",
    "make_model": "Mimaki UCJV300-160",
    "serial_no": null,
    "category": "Wide format",
    "status": "Operational",
    "risk_level": "Medium",
    "authorised_only": 1,
    "content_source": "Draft, mostly from manufacturer manual",
    "description": "1.6 m UV-LED roll printer with a built-in cutter. UV light, hot lamp and UV ink are the main hazards.",
    "source_notes": "**Content source: Draft, mostly from manufacturer manual.**\n\nEach line is marked **[M]** if it comes from the manufacturer's own manual or safety material for this model, or **[G]** if it is generic good practice for this type of machine (Safe Work Australia, SafeWork NSW, WorkSafe NZ, HSE UK, AS/NZS 4024). [G] items have not been checked against this exact machine.\n\nRisk level in the draft: Medium.\n\n[certain] that these items come from Mimaki's own UCJV series Safety Precautions (D203179-27). It covers both the UCJV300 and UCJV150. Items marked [G] are generic additions.\n\nWhen a competent person has checked this page against the real machine, change \"Content source\" to \"Reviewed and approved\" and note who checked it and when.",
    "hazards": [
      "[M] UV light from the UV-LED unit. It can harm eyes (keratitis, conjunctivitis, and cataracts over time) and skin. Never look at the lamp while it is on.",
      "[M] The UV-LED unit gets extremely hot after use, which can cause burns. Don't put combustibles under it or cover it.",
      "[M] UV ink, maintenance liquid and waste ink irritate skin and eyes. Read the SDS. Ventilate the room.",
      "[M] Cutter blade: avoid touching it, and don't swing the cutter holder or the blade can come off.",
      "[M] Moving carriage and parts, the pinch roller lever, and opening or closing covers.",
      "[M] Machine weight is 144 to 188 kg. Never move it yourself. It takes at least six people, and the dealer should do it."
    ],
    "ppe": [
      "glasses",
      "gloves",
      "mask",
      "hair",
      "no_loose"
    ],
    "sop": "> DRAFT: Draft, mostly from manufacturer manual. Check every step against the machine, its manual and its decals before staff rely on it.\n\n1. [M] Read the ink SDS before handling ink. Wear safety glasses, gloves and a mask for ink, maintenance liquid and waste ink.\n2. [M] Keep your face and hands away from moving parts. Tie back long hair.\n3. [M] Don't look at the UV lamp while it's on. Wear the supplied UV glasses.\n4. [M] Opening a cover mid-print aborts the job. Use this only to stop it, not to reach in while it moves.\n5. [M] Change the cutter blade carefully. Don't swing the holder.\n6. [M] If ink gets on skin, wash with soap and plenty of water. If it gets in eyes, rinse with clean water for at least 15 minutes and seek medical attention.\n7. [M] Dispose of waste ink and contaminated wipes through a licensed industrial waste operator, not general rubbish.",
    "safe_work": "**PPE:** glasses (the supplied UV safety glasses) [M], gloves [M], mask when handling ink or waste ink [M], hair, no_loose [M].",
    "shutdown": "- [M] Don't turn off the main power in normal use. The machine needs it to run automatic nozzle maintenance. Use the front power key for normal shutdown.",
    "emergency": "- [M] For smoke, an unusual smell or an ink leak, turn off the main power immediately, unplug it, and call the dealer.\n- [M] Don't take it apart or repair it yourself. [G] For any cleaning beyond the operator maintenance in the Care and Maintenance guide, turn off the main power and unplug.\n\n**Lockout (isolation) for any work beyond normal operation:** Shut down, identify every energy source, isolate, release stored energy, fit a personal lock and a signed, dated danger tag, then try to restart to prove it is dead. Only the person whose tag it is removes it. A tag on its own is not isolation.",
    "prestart_items": [
      "[G] Covers closed, and nothing combustible under the UV-LED unit",
      "[G] UV safety glasses and gloves available at the machine",
      "[M] Power cable undamaged, plugged into an earthed outlet, with no extension leads or power boards",
      "[G] Waste ink tank not full",
      "[M] Room ventilation running, and the room between 20 and 30 °C"
    ],
    "module": {
      "title": "Mimaki UCJV300-160 UV print and cut induction",
      "summary": "Draft induction. Draft, mostly from manufacturer manual.",
      "content": "> DRAFT: Draft, mostly from manufacturer manual. Check every step against the machine, its manual and its decals before staff rely on it.\n\n## What this machine is\n\n1.6 m UV-LED roll printer with a built-in cutter. UV light, hot lamp and UV ink are the main hazards.\n\n## Key hazards\n\n- [M] UV light from the UV-LED unit. It can harm eyes (keratitis, conjunctivitis, and cataracts over time) and skin. Never look at the lamp while it is on.\n- [M] The UV-LED unit gets extremely hot after use, which can cause burns. Don't put combustibles under it or cover it.\n- [M] UV ink, maintenance liquid and waste ink irritate skin and eyes. Read the SDS. Ventilate the room.\n- [M] Cutter blade: avoid touching it, and don't swing the cutter holder or the blade can come off.\n- [M] Moving carriage and parts, the pinch roller lever, and opening or closing covers.\n- [M] Machine weight is 144 to 188 kg. Never move it yourself. It takes at least six people, and the dealer should do it.\n\n## PPE\n\nglasses (the supplied UV safety glasses) [M], gloves [M], mask when handling ink or waste ink [M], hair, no_loose [M].\n\n## Before you start\n\n- [G] Covers closed, and nothing combustible under the UV-LED unit\n- [G] UV safety glasses and gloves available at the machine\n- [M] Power cable undamaged, plugged into an earthed outlet, with no extension leads or power boards\n- [G] Waste ink tank not full\n- [M] Room ventilation running, and the room between 20 and 30 °C\n\n## Operating safely\n\n1. [M] Read the ink SDS before handling ink. Wear safety glasses, gloves and a mask for ink, maintenance liquid and waste ink.\n2. [M] Keep your face and hands away from moving parts. Tie back long hair.\n3. [M] Don't look at the UV lamp while it's on. Wear the supplied UV glasses.\n4. [M] Opening a cover mid-print aborts the job. Use this only to stop it, not to reach in while it moves.\n5. [M] Change the cutter blade carefully. Don't swing the holder.\n6. [M] If ink gets on skin, wash with soap and plenty of water. If it gets in eyes, rinse with clean water for at least 15 minutes and seek medical attention.\n7. [M] Dispose of waste ink and contaminated wipes through a licensed industrial waste operator, not general rubbish.\n\n## Shutting down and isolating\n\n- [M] Don't turn off the main power in normal use. The machine needs it to run automatic nozzle maintenance. Use the front power key for normal shutdown.\n- [M] For smoke, an unusual smell or an ink leak, turn off the main power immediately, unplug it, and call the dealer.\n- [M] Don't take it apart or repair it yourself. [G] For any cleaning beyond the operator maintenance in the Care and Maintenance guide, turn off the main power and unplug.",
      "quiz": [
        {
          "q": "What eye protection do you wear around the UV lamp?",
          "options": [
            "Normal glasses",
            "The supplied UV safety glasses",
            "Sunglasses",
            "None, it is shielded"
          ],
          "answer": 1
        },
        {
          "q": "UV ink gets in your eye. What do you do?",
          "options": [
            "Rub it",
            "Rinse with clean water for at least 15 minutes and get medical attention",
            "Wipe with a dry cloth",
            "Carry on working"
          ],
          "answer": 1
        },
        {
          "q": "Should you switch off the main power every night?",
          "options": [
            "Yes",
            "No, leave the main power on so automatic maintenance can run",
            "Only on Fridays",
            "It doesn't matter"
          ],
          "answer": 1
        },
        {
          "q": "Where does waste ink go?",
          "options": [
            "Down the sink",
            "General rubbish",
            "A licensed industrial waste operator",
            "Back into the ink cartridge"
          ],
          "answer": 2
        },
        {
          "q": "What PPE is needed when handling ink or waste ink?",
          "options": [
            "Safety glasses, gloves and a mask",
            "Hearing protection",
            "Hi-vis",
            "None"
          ],
          "answer": 0
        },
        {
          "q": "How many people does Mimaki say are needed to move the machine?",
          "options": [
            "Two",
            "Four",
            "At least six, and preferably the dealer",
            "One with a trolley"
          ],
          "answer": 2
        },
        {
          "q": "There's an ink leak. What do you do?",
          "options": [
            "Wipe it and continue",
            "Turn off the main power, unplug, and call the dealer",
            "Open the covers to look",
            "Keep printing to finish the job"
          ],
          "answer": 1
        }
      ],
      "practical_items": [
        "Does the pre-start check and explains each item",
        "Wears the right PPE for the task",
        "Shows where the stop and emergency stop controls are, and how to isolate and lock out the machine",
        "Runs a job following the safe operating steps without prompting",
        "Clears a jam or misfeed safely, or explains how",
        "Shuts the machine down correctly"
      ]
    }
  }
];
