// Creates a short feedback form for the 一盏课 workshop page, with a linked response Sheet.
// How to use: script.google.com → New project → paste this file → Save → Run createFeedbackForm → allow access.
// Then copy the links from the Execution log.

function createFeedbackForm() {
  const form = FormApp.create('一盏课 · What would you like to learn?');
  form.setDescription('Is there an area you would like to learn, or focus on, in a future workshop? It takes about one minute.');
  form.setCollectEmail(false);
  form.setConfirmationMessage('Thank you! 谢谢!');

  form.addCheckboxItem()
    .setTitle('Which areas would you like to learn or focus on? Choose all that apply.')
    .setChoiceValues([
      'Interactive lesson basics, step by step, with more hands on time',
      'Adding visuals, audio and games (gamification)',
      'Building a learning game for my course',
      'Getting lessons into Canvas',
      'Tracking student results in Google Sheets',
      'AI Skills (SKILL.md)',
      'Using different AI tools (Claude, Gemini, ChatGPT, Copilot)',
      'AI and assessment, including Turnitin'])
    .showOtherOption(true)
    .setRequired(true);
  form.addParagraphTextItem()
    .setTitle('Anything specific you would like to learn? (optional)')
    .setRequired(false);

  const ss = SpreadsheetApp.create('一盏课 · What would you like to learn (responses)');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());
  try { form.setPublished(true); } catch (e) {}       // newer Forms start unpublished
  form.setAcceptingResponses(true);

  Logger.log('Send this link to Claude (form for participants): ' + form.getPublishedUrl());
  Logger.log('Edit the form: ' + form.getEditUrl());
  Logger.log('Responses Sheet (keep private): ' + ss.getUrl());
}
