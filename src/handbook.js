// Print City employee handbook, one policy per section, so staff acknowledge each section and a new
// version asks them to acknowledge again. Seeded inactive: a manager checks each section (ideally with an
// employment adviser), deletes the draft line at the top, then ticks "Active".
// Source: the "Print City Employee Handbook (draft for review)" doc, December 2026.

const DRAFT = '**Draft. Check this with an employment adviser, delete this line, then tick "Active".**';

export const HANDBOOK_CATEGORY = 'Employee handbook';

// Section 04 wording changed on 2026-12-03 when leave moved to Xero. Kept here so the live copy can be updated.
export const LEAVE_REQUEST_OLD = 'Ask your line manager through the intranet leave request at least 2 weeks ahead.';
export const LEAVE_REQUEST_NEW = 'Request it in Xero at least 2 weeks ahead, and your line manager will approve it there.';

export const HANDBOOK_SECTIONS = [
  {
    title: 'Employee handbook 01: Welcome to Print City',
    content: `${DRAFT}

Welcome to the team. This handbook explains how we work, what you can expect from us, and what we expect from you. It is short on purpose: if something isn't covered, ask your line manager or Ryan Hansen.

## What we stand for

Print City is here to help small businesses grow. We work as a team, because many hands make light work. Our golden rule: if we wouldn't pay for it ourselves, it isn't good enough to send to a customer.

## How this handbook works

- It applies to everyone who works at Print City: full-time, part-time and casual.
- It sets out our policies. It is not part of your employment contract, and Print City can update it. We will tell you when it changes, and you will be asked to acknowledge the new version here.
- Your pay and conditions come from the Fair Work Act 2009, the National Employment Standards (NES), the Graphic Arts, Printing and Publishing Award 2020 and your own contract. If this handbook ever says less than those, they apply instead.
- You can read the Award and the NES at any time: [Graphic Arts, Printing and Publishing Award 2020](https://awards.fairwork.gov.au/MA000026.html) and [National Employment Standards](https://www.fairwork.gov.au/employment-conditions/national-employment-standards). A printed copy is available on request.
- Print City is Oliver Bell Pty Ltd, trading as Print City (ABN 42 686 453 565).`,
  },
  {
    title: 'Employee handbook 02: Starting at Print City',
    content: `${DRAFT}

**Your first day.** You will get the Fair Work Information Statement, and casual employees also get the Casual Employment Information Statement. We will collect your tax file number declaration, super fund choice and bank details.

**Induction.** Before you work on the floor you will complete the intranet induction: site tour, emergency exits and assembly point, first aid, hazard reporting, and PPE. You must not operate any machine until a supervisor has signed you off as competent on that machine in the intranet.

**Probation.** Permanent employees have a probation period of 3 months, unless your contract says otherwise. During it we will check in with you regularly about how you are going. Probation is separate from the legal minimum employment period for unfair dismissal, which is 12 months for a business of fewer than 15 employees.

**Training.** We will train you for the work you do. If Print City pays for an external course or licence, any agreement to repay costs if you leave will be put to you in writing before the course starts, and only applies if you sign it.`,
  },
  {
    title: 'Employee handbook 03: Pay, hours and the Award',
    content: `${DRAFT}

**Your Award.** Most roles at Print City are covered by the Graphic Arts, Printing and Publishing Award 2020 (MA000026). It sets minimum pay rates, classifications, penalty rates, overtime, breaks and allowances. Your contract tells you your classification. If you are on a salary, your contract sets it, and it must still be at least what the Award would pay for the hours you actually work.

**Pay.** You are paid weekly by bank transfer, with pay processed on Tuesdays. You will get a payslip within one working day of being paid. If you think your pay is wrong, tell your line manager straight away and we will check it and fix any mistake in the next pay run or sooner.

**Superannuation.** We pay the superannuation guarantee into your chosen fund. From 1 July 2026 the law requires super to reach your fund within 7 days of each payday, and we follow that.

**Hours.** Our normal hours are Monday to Friday, 8:00 am to 4:00 pm. Your contract sets your own ordinary hours. If you are paid by the hour, record your start, finish and break times on your timesheet or the clock-in system, accurately and on the day. Salaried staff must still tell their line manager about extra hours or time away, because we have to keep records of hours worked.

**Breaks.** You get the meal and rest breaks set by the Award. Take them: breaks are part of working safely around machinery.

**Overtime.** Work outside your ordinary hours must be approved by your line manager in advance, except in an emergency. Approved overtime is paid at Award rates, or handled as time off in lieu only where the Award allows it and you agree in writing.

**Casual employees.** Casuals are paid a 25% loading instead of paid leave. Because Print City is a small business, after 12 months a casual employee can notify us that they want to become permanent, under the Fair Work Act's employee choice pathway. We will respond in writing within 21 days.`,
  },
  {
    title: 'Employee handbook 04: Leave',
    content: `${DRAFT}

Your leave comes from the NES, the Award and, for long service leave, the SA Long Service Leave Act 1987. Part-time employees get paid leave pro rata.

## What you get

- **Annual leave:** 4 weeks a year, building up as you work; 5 weeks for shiftworkers as the Award defines them. Casuals: no.
- **Personal / carer's leave:** 10 days a year for your own illness or injury, or to care for a family or household member. Casuals: no.
- **Unpaid carer's leave:** 2 days each time a family or household member needs care. Casuals: yes.
- **Compassionate leave:** 2 days each time a close family or household member dies or has a life-threatening illness or injury. Casuals: unpaid.
- **Family and domestic violence leave:** 10 days paid every 12 months, which does not build up. Casuals: yes, paid.
- **Community service leave:** unpaid time for voluntary emergency work; jury duty topped up to your normal pay for up to 10 days. Casuals: unpaid only.
- **Parental leave:** up to 12 months unpaid after 12 months' service, with a right to ask for 12 more. Government Parental Leave Pay is separate. Casuals: after 12 months of regular casual work.
- **Long service leave (SA):** 13 weeks after 10 years, then 1.3 weeks for each further year; pro rata after 7 years if you leave. Casuals: yes, if continuous.
- **Public holidays:** a paid day off on SA public holidays that fall on your normal working days. Casuals: unpaid.

## How it works here

**Asking for annual leave.** Request it in Xero at least 2 weeks ahead, and your line manager will approve it there. We won't refuse a request unreasonably.

**Christmas shutdown.** Print City usually closes for about 2 weeks over Christmas, from the last Friday before Christmas until the first Monday after New Year. We will confirm the dates in writing at least 4 weeks ahead. Days that aren't public holidays are taken as annual leave. If you don't have enough leave saved, talk to your line manager early about your options.

**Calling in sick.** Phone your line manager before your start time on the day, or as soon as you reasonably can. A text or a message on the intranet is not enough on its own. We may ask for a medical certificate or statutory declaration for an absence of 2 days or more, for the day before or after a public holiday, or whenever your line manager asks for one.

**Family and domestic violence leave** is confidential. You can talk to Ryan directly, and it will not show on your payslip as that type of leave.`,
  },
  {
    title: 'Employee handbook 05: Health and safety',
    content: `${DRAFT}

Under the Work Health and Safety Act 2012 (SA), Print City must keep you safe as far as is reasonably practicable, and you must take reasonable care of yourself and others and follow reasonable safety instructions. The detail lives on this intranet, which is the single source for safety procedures.

**Machines.** Only operate a machine you have been signed off on. Do the pre-start check, keep guards and interlocks in place, and lock out before clearing jams, cleaning or maintenance. Never wear loose clothing, jewellery or untied long hair near moving parts.

**PPE.** Wear the PPE listed for each machine and task on the intranet. If PPE is damaged or missing, stop and tell your line manager.

**Chemicals.** Check the chemical register and safety data sheet before using inks, solvents, cleaners or adhesives, and store them where they belong.

**Report it.** Log every hazard, near miss and injury on the intranet the same day, however small. Tell your line manager immediately about anything serious. You will never be in trouble for raising a safety concern in good faith.

**Stop work.** If you believe a task poses a serious and imminent risk to health or safety, you can stop and tell your line manager straight away.

**Fit for work.** Do not come to work affected by alcohol, illegal drugs, or medication that could make you unsafe around machinery. If you take medication that might, tell your line manager before you start. Fatigue is a hazard too: say so if you are too tired to work safely.

**Injuries.** First aid kits are in several places around the site. For a chemical or ink splash in the eye, rinse it at the nearest sink with running water for at least 15 minutes. Our first aider is Ryan. In an emergency, or if Ryan isn't on site, call 000 first. If you are injured at work, report it, and you may be entitled to workers compensation through ReturnToWorkSA.`,
  },
  {
    title: 'Employee handbook 06: Conduct and standards',
    content: `${DRAFT}

We expect everyone to be honest, reliable and respectful, to customers, suppliers and each other.

- **Turn up on time.** If you will be late, call your line manager before your start time.
- **Customer work is confidential.** Artwork, files, proofs, mailing lists, prices and customer details stay inside Print City. Don't copy, share, photograph or take them home, and don't print private jobs on company equipment without approval.
- **Copyright and legality.** If a job looks like it copies someone else's brand or artwork, or might be unlawful (for example fake IDs, counterfeit tickets or documents), stop and check with your line manager before printing.
- **Quality.** Check your work against the job ticket and proof. If something is wrong, flag it rather than send it.
- **Gifts and conflicts.** Tell your line manager about any gift from a customer or supplier worth more than $50, and about any side business or job that competes with Print City.
- **Property.** Look after tools, stock and equipment. Report damage straight away; honest accidents are not a disciplinary matter.
- **Dress.** Arrive presentable and in an approved Print City uniform. Admin staff wear business casual. Production staff wear suitable pants or shorts, and activewear is not allowed in the production area. Uniforms are requested through the intranet.
- **Smoking and vaping** are not allowed anywhere on Print City premises.`,
  },
  {
    title: 'Employee handbook 07: Phones, IT, email and social media',
    content: `${DRAFT}

**Your phone.** Phones can be on the floor for work purposes only. Personal calls, messages and browsing wait until your breaks. Never use a phone while operating a machine, guillotine or vehicle.

**Work email and the intranet.** Your @printcity.net.au account is for work. Keep your password to yourself, don't reuse it elsewhere, and lock your screen when you step away. Be wary of emails asking you to change bank details, pay invoices or open unexpected attachments: check with your line manager first.

**Monitoring.** Print City's computers, email and intranet are company systems. We may access and review them for legitimate business reasons, such as security, quality or investigating a complaint. Do not store private material you would not want seen.

**Social media.** Only post about Print City, or on Print City's own pages, with your line manager's permission. In every case: never post customer work without the customer's written permission, never share confidential information, and never post anything about colleagues or customers that would breach "Employee handbook 09: A respectful workplace", even from a personal account and outside work hours.`,
  },
  {
    title: 'Employee handbook 08: Right to disconnect',
    content: `${DRAFT}

Outside your working hours you can refuse to monitor, read or respond to contact from Print City, a customer or a supplier, unless refusing would be unreasonable. This right has applied to small businesses since 26 August 2025 under the Fair Work Act.

Whether refusing is unreasonable depends on things like why the contact was made, how urgent it is, whether you are paid to be available, your role, and your personal circumstances. In practice at Print City:

- We won't expect replies to texts or emails after hours for routine matters. They can wait until your next shift.
- We may contact you after hours about a genuine emergency, such as an alarm, a fire or flood at the site, or a safety incident, or to change a shift at short notice. A quick reply in those cases is reasonable.
- If you are asked to be on call, that will be agreed and paid as the Award requires.

If you feel after-hours contact has become unreasonable, raise it with your line manager or Ryan.`,
  },
  {
    title: 'Employee handbook 09: A respectful workplace',
    content: `${DRAFT} This covers the same ground as the draft "Bullying, harassment and sexual harassment" policy: make only one of them active.

Everyone at Print City has the right to work without discrimination, bullying or harassment. This applies at the shop, at customer sites, at work events and online, and covers how we treat customers and suppliers and how they treat us.

**Discrimination.** We make decisions about hiring, pay, training and promotion on merit. We do not treat anyone less favourably because of a protected attribute such as sex, race, age, disability, pregnancy, sexual orientation, gender identity, religion, family responsibilities or political opinion.

**Bullying** is repeated unreasonable behaviour directed at someone that creates a risk to their health and safety. Examples include yelling or swearing at someone, constant unfair criticism, exclusion, practical jokes that target someone, and spreading rumours. Reasonable management action, such as giving feedback or managing performance fairly, is not bullying.

**Sexual harassment** is any unwelcome sexual advance, request for sexual favours, or other unwelcome conduct of a sexual nature that a reasonable person would expect to offend, humiliate or intimidate. It can be a single incident. Examples include comments about someone's body, sexual jokes, unwanted touching, displaying sexual images, and repeated requests for dates. Sex-based harassment and a hostile workplace environment are also unlawful.

**Our duty.** Print City has a positive legal duty to take reasonable steps to prevent sexual harassment, sex discrimination and victimisation, not only to respond when something happens. We meet it by setting these rules, training everyone at induction and yearly, acting on reports, and checking the risks as part of WHS.

**Victimisation.** Nobody will be punished or treated worse for raising a complaint, supporting someone else's, or being a witness. Doing that is itself a serious breach.

Breaking these rules can lead to disciplinary action, including dismissal.`,
  },
  {
    title: 'Employee handbook 10: Raising a concern or complaint',
    content: `${DRAFT}

If something at work is bothering you, whether it's about pay, rosters, safety, how someone is treating you, or a decision you think is unfair, raise it early. Small problems are easier to fix.

1. **Talk to someone.** If you feel comfortable, raise it with the person directly. Otherwise, or if that doesn't work, talk to your line manager. If your concern is about your line manager, go to Ryan Hansen. If it is about Ryan, put it in writing to him, bring a support person, or use the outside options below.
2. **Put it in writing if you want to.** You can send it by email or make a note. You can bring a support person to any meeting about it.
3. **We look into it.** We will treat it seriously and fairly, keep it as confidential as we can, hear from everyone involved, and aim to tell you the outcome within 10 working days, or let you know if it will take longer.
4. **We act.** Outcomes can range from mediation or a change in work arrangements to training or disciplinary action. Where we can, we will tell you what has been done.

## Getting outside help

You can contact these at any time, before or after using this process:

- [Fair Work Ombudsman](https://www.fairwork.gov.au) (13 13 94): pay, leave and workplace rights.
- [Fair Work Commission](https://www.fwc.gov.au): orders to stop bullying or sexual harassment, and unfair dismissal.
- [SafeWork SA](https://www.safework.sa.gov.au): safety concerns.
- [SA Equal Opportunity Commission](https://eoc.sa.gov.au) or the [Australian Human Rights Commission](https://humanrights.gov.au): discrimination and harassment.`,
  },
  {
    title: 'Employee handbook 11: Performance and discipline',
    content: `${DRAFT}

Most issues get sorted with a conversation. When they don't, we follow a fair process based on the Small Business Fair Dismissal Code.

**Performance (can't yet do the job to standard).** We will explain what isn't meeting the standard, agree what good looks like, offer training or support, and give you a reasonable time to improve, with regular check-ins.

**Conduct (breaking a rule).** For conduct concerns:

1. We tell you what the concern is, in writing if it is serious, and give you a chance to respond. You can bring a support person to the meeting.
2. We consider your response before deciding anything.
3. Possible outcomes are no further action, a verbal warning, a written warning, a final written warning, or dismissal. We usually go step by step, but a serious issue can skip steps.
4. Warnings are recorded and say what will happen if the problem continues.

**Serious misconduct** can lead to dismissal without notice. Examples: theft or fraud, violence or threats, sexual harassment, deliberately ignoring a safety rule or bypassing a machine guard, being affected by alcohol or drugs at work, or deliberately leaking customer information.

We may stand you down on full pay while we look into a serious allegation. That is not a finding that you did anything wrong.`,
  },
  {
    title: 'Employee handbook 12: Privacy and your records',
    content: `${DRAFT}

We keep the records the Fair Work Act requires (pay, hours, leave, super) for 7 years, plus your training, licences, inductions and incident reports, which are kept on the intranet. Only Ryan and whoever runs payroll can see personal and pay records. Medical and family and domestic violence information is kept separately and shared only with your consent or where the law requires it.

You can ask to see your pay and leave records at any time. Keep your address, phone, bank details and emergency contact up to date by telling your line manager.

You must also protect other people's personal information, including colleagues' and customers' details and any mailing lists or databases we print from. Use it only for the job it was given for.`,
  },
  {
    title: 'Employee handbook 13: Support and wellbeing',
    content: `${DRAFT}

If work or life is getting on top of you, talk to Ryan or your line manager. We'd rather know early and work something out, such as a change in hours or some leave.

Print City doesn't have an Employee Assistance Program, but we will help you find the right support if you need it. Free, confidential help is also available any time:

- Lifeline: 13 11 14
- Beyond Blue: 1300 22 4636
- 1800RESPECT (family, domestic and sexual violence): 1800 737 732

**Perks.** We help staff with incentives and discounts wherever we can. Ask your line manager what's available.`,
  },
  {
    title: 'Employee handbook 14: Leaving Print City',
    content: `${DRAFT}

**Notice.** Permanent employees give and receive notice in writing based on length of service. Your contract may say more; casuals need no notice unless agreed.

- Up to 1 year: 1 week
- Over 1 year, up to 3 years: 2 weeks
- Over 3 years, up to 5 years: 3 weeks
- Over 5 years: 4 weeks

If Print City ends your employment and you are over 45 with at least 2 years' service, you get one extra week. We may pay you instead of having you work the notice period.

**Final pay.** You will be paid wages owing, unused annual leave and any long service leave owing within 7 days of your last day, as the Award requires.

**Before you go.** Return keys, uniforms, PPE, and any files, devices or customer material. Your intranet and email access ends on your last day. Confidentiality about customers and their work continues after you leave.

**Redundancy.** Businesses with fewer than 15 employees are not required by the NES to pay redundancy pay, but we will always consult with you first and look for alternatives.`,
  },
];

// Section 15 was added on 2026-12-04, after the first 14 went live. It is seeded on its own (not in
// HANDBOOK_SECTIONS) so it starts inactive with the draft line, and the earlier activate fix never touches it.
export const HANDBOOK_CONFIDENTIALITY = {
  title: 'Employee handbook 15: Confidentiality',
  content: `${DRAFT}

Customers trust us with their artwork, data and plans, often before anything is public. Keeping that private is part of the job, and it also protects Print City's own business.

**What is confidential.** Anything you learn through your work that isn't already public, including:

- **Customer work:** artwork, design files, proofs, plates, samples, overs and misprints, especially anything not yet released, such as a product launch, election material, exam papers or an annual report.
- **Customer data:** names, addresses, emails and phone numbers, mailing lists, variable data, and anything else we print from or for a customer.
- **Print City's business:** prices, quotes, margins, supplier terms, customer lists, job volumes, staff pay, and how we run our machines and systems.
- **People's personal information:** colleagues' details, as set out in "Employee handbook 12: Privacy and your records".

If you're not sure whether something is confidential, treat it as confidential and ask your line manager.

**Using it properly.**

- Use confidential information only to do your job. Don't discuss it outside work, including with family, friends or other print businesses.
- Keep customer files on Print City systems. Don't copy them to a personal phone, USB drive, personal email or personal cloud storage.
- Don't upload customer artwork, data or prices to public AI tools, file converters or design websites unless your line manager has approved that tool for work.
- Don't photograph or film jobs, screens or the production floor, except for work purposes your line manager has approved.
- Check before you send: the right file, to the right customer, at the right address. Most leaks are a wrong attachment or a wrong email address.
- Visitors and contractors should not be able to see customer work they have no reason to see. Don't leave proofs or lists lying around the front counter.

**Waste, overs and misprints.** Anything with customer data or unreleased artwork on it is shredded or put aside for secure destruction, never in general waste or recycling. Ask your line manager where it goes. Don't take overs or misprints home, even as scrap paper, unless your line manager says the job is not confidential.

**Mistakes and leaks.** If customer information or files go to the wrong person, are lost, or you think someone has accessed them who shouldn't have, tell your line manager or Ryan straight away, even if you caused it. The sooner we know, the sooner we can limit the damage and tell the customer if we need to. Owning up quickly to an honest mistake is not a disciplinary matter. Hiding one may be.

**Work you create.** Designs, templates, files and processes you create as part of your job belong to Print City (or to the customer, if that's what we've agreed with them). Don't reuse them for private work or another business.

**Social media.** You must never post customer work without the customer's written permission, as set out in "Employee handbook 07: Phones, IT, email and social media".

**When you leave.** On or before your last day, return or, if your line manager asks, permanently delete all Print City and customer material, including anything on a personal phone, computer or account. Your duty to keep this information confidential does not end when you leave. Taking customer lists, prices or files to use at a new job or your own business can breach the law as well as this policy.

**Breaches.** Deliberately or carelessly leaking confidential information can lead to disciplinary action, up to dismissal for serious misconduct (see "Employee handbook 11: Performance and discipline").`,
};
