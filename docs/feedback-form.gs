// Creates the "Next steps" feedback form for the 一盏课 workshop page, with a linked response Sheet.
// How to use: script.google.com → New project → paste this file → Save → Run createFeedbackForm → allow access.
// Then open View → Logs (or Execution log) and copy the three links.

function createFeedbackForm() {
  const form = FormApp.create('一盏课 · One Cup, One Lesson: what would you like to learn next?');
  form.setDescription(
    'Thank you for joining, or for using the workshop page. We are planning a series of shorter workshops, ' +
    'one topic at a time. Tell us what you would like to learn, so the next sessions fit your teaching. ' +
    'It takes about 3 minutes. All questions about you are optional.');
  form.setCollectEmail(false);
  form.setAllowResponseEdits(false);
  form.setProgressBar(true);
  form.setConfirmationMessage('Thank you! Your answers will shape the next workshops. 谢谢!');

  form.addSectionHeaderItem().setTitle('About you (optional)');
  form.addTextItem().setTitle('Faculty, school or centre').setRequired(false);
  form.addMultipleChoiceItem().setTitle('Where are you now with interactive lessons?')
    .setChoiceValues([
      'I have not tried yet',
      'I attended the workshop but have not made a lesson yet',
      'I have made one lesson',
      'I make interactive lessons regularly'])
    .setRequired(false);

  form.addSectionHeaderItem().setTitle('Shorter workshops, one topic at a time');
  form.addMultipleChoiceItem().setTitle('Would you join a series of shorter, hands on workshops?')
    .setChoiceValues(['Yes', 'Maybe', 'No']).setRequired(true);

  const topics = [
    'Start again, slowly: Tea Bag (Microsoft Learning Zone) and Gongfu Tea (AI + Google Sites) basics, with more hands on time',
    'Designing better activities: learning goals, feedback that teaches, practice and error clinics',
    'Adding visuals, audio and game elements (gamification)',
    'Building a learning game for your course (like the Knowledge Isles)',
    'Getting lessons into Canvas: Google Sites, embedding, Modules and Student View',
    'Tracking student results in Google Sheets and reading the data',
    'Writing and using AI Skills (SKILL.md) to get the same quality every time',
    'Using different AI tools: Claude, Gemini, ChatGPT and Microsoft Copilot',
    'AI and assessment: academic integrity and Turnitin',
    'Using AI for other teaching tasks: rubrics, question banks, feedback on student work'
  ];
  form.addCheckboxItem().setTitle('Which topics would you like a workshop on? Choose all that apply.')
    .setChoiceValues(topics).showOtherOption(true).setRequired(true);
  form.addListItem().setTitle('Which ONE topic should come first?')
    .setChoiceValues(topics).setRequired(false);

  form.addSectionHeaderItem().setTitle('Format and timing');
  form.addMultipleChoiceItem().setTitle('Preferred format')
    .setChoiceValues([
      'In person, hands on in a computer room',
      'Online (Teams)',
      'Self paced with this page, plus a drop in help clinic'])
    .showOtherOption(true).setRequired(false);
  form.addMultipleChoiceItem().setTitle('Preferred length of each session')
    .setChoiceValues(['1 hour', '1.5 hours', '2 hours', 'Half a day']).setRequired(false);
  form.addCheckboxItem().setTitle('Best times for you (choose all that apply)')
    .setChoiceValues(['Weekday morning', 'Weekday afternoon', 'Semester break', 'During the semester'])
    .setRequired(false);
  form.addCheckboxItem().setTitle('What would help you most before and after each session?')
    .setChoiceValues([
      'Materials and setup steps sent in advance',
      'A practice file to work on',
      'Short videos showing where to click',
      'A finished example to look at',
      'Follow up help after the session'])
    .showOtherOption(true).setRequired(false);

  form.addSectionHeaderItem().setTitle('In your own words');
  form.addParagraphTextItem().setTitle('What would make it easier to use interactive lessons in your own teaching?').setRequired(false);
  form.addParagraphTextItem().setTitle('Anything else you would like to tell us?').setRequired(false);
  form.addTextItem().setTitle('Email, only if you would like to hear about the next workshops (optional)')
    .setHelpText('Used only to tell you about future workshops.').setRequired(false);

  const ss = SpreadsheetApp.create('一盏课 · Next steps feedback (responses)');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());
  try { form.setPublished(true); } catch (e) {}       // newer Forms start unpublished
  form.setAcceptingResponses(true);

  Logger.log('Send this link to Claude (form for participants): ' + form.getPublishedUrl());
  Logger.log('Edit the form: ' + form.getEditUrl());
  Logger.log('Responses Sheet (keep private): ' + ss.getUrl());
}
