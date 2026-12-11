// JejakOrder - optional Google Apps Script hosting.
// Extensions > Apps Script in the JejakOrder Database sheet, paste this as Code.gs,
// add an HTML file named "index" with the contents of index.html, then
// Deploy > New deployment > Web app (Execute as: Me, Who has access: Anyone).
function doGet() {
  return HtmlService.createHtmlOutputFromFile('index')
    .setTitle('JejakOrder')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
function getData() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  return {
    so: ss.getSheetByName('SO Db').getDataRange().getDisplayValues(),
    do: ss.getSheetByName('DO Db').getDataRange().getDisplayValues()
  };
}
