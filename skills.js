function doGet(e) {
  const action = e.parameter.action;
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheets()[0];

  if(action === 'read') {
    const data = sheet.getDataRange().getValues();
    const rows = data.slice(1);
    return ContentService.createTextOutput(JSON.stringify(rows)).setMimeType(ContentService.MimeType.JSON);
  }

  return ContentService.createTextOutput('OK');
}

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheets()[0];

    if(data.action === 'delete') {
      const rowIndex = data.rowIndex + 2;
      sheet.deleteRow(rowIndex);
      return ContentService.createTextOutput('OK');
    }

    sheet.appendRow(data.row);
    return ContentService.createTextOutput('OK');
  } catch(err) {
    return ContentService.createTextOutput('Error: ' + err.message);
  }
}
