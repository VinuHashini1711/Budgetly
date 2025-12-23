# Export System Testing Guide

## Quick Test Instructions

### Prerequisites
1. Backend must be running on `http://localhost:8080`
2. Frontend must be running on `http://localhost:3000`
3. User must be logged in
4. At least a few transactions should exist in the database

## Test Cases

### 1. PDF Export Test
**Steps:**
1. Navigate to Export page (sidebar → Export)
2. Click "📄 Download PDF" button in the PDF Report card
3. Wait for "Generating..." message
4. Check your Downloads folder

**Expected Result:**
- ✅ Success alert: "✅ PDF report downloaded successfully! Check your Downloads folder."
- ✅ File appears in Downloads: `budgetwise-financial-report-YYYYMMDD-HHMMSS.pdf`
- ✅ PDF opens correctly with:
  - BudgetWise header with purple gradient
  - Summary cards (Income, Expenses, Balance)
  - Category spending chart
  - Transaction history table
  - Budget overview table
  - Financial goals table with progress bars
  - Professional footer

**If it fails:**
- Check browser console for errors
- Check backend console logs
- Verify JWT token is valid
- Try logging out and back in

### 2. CSV Full Export Test
**Steps:**
1. Navigate to Export page
2. Click "📊 Full Export (Advanced)" button in CSV Data card
3. Wait for processing

**Expected Result:**
- ✅ File downloads: `budgetwise-complete-data-YYYYMMDD-HHMMSS.csv`
- ✅ CSV contains:
  - Header with export date and user
  - TRANSACTIONS section
  - BUDGETS section  
  - GOALS section
- ✅ Opens correctly in Excel/Google Sheets

### 3. CSV Quick Export Test
**Steps:**
1. Navigate to Export page
2. Ensure you have transactions
3. Click "⚡ Quick Export CSV" button

**Expected Result:**
- ✅ Instant download (no backend call)
- ✅ File: `budgetwise-transactions-YYYYMMDD-HHMMSS.csv`
- ✅ Contains transaction data only
- ✅ Alert: "✅ Successfully exported X transactions!"

### 4. JSON Export Test
**Steps:**
1. Navigate to Export page
2. Click "📦 Download JSON" button in JSON Data card
3. Wait for processing

**Expected Result:**
- ✅ File downloads: `budgetwise-complete-data-YYYYMMDD-HHMMSS.json`
- ✅ JSON contains:
  - transactions array
  - budgets array
  - goals array
  - exportDate
  - userName
- ✅ Valid JSON format (can be parsed)

### 5. Error Handling Test
**Steps:**
1. Stop the backend server
2. Try to export PDF or CSV
3. Observe error messages

**Expected Result:**
- ❌ Clear error message about server connection
- For CSV: Fallback to quick export if transactions exist

### 6. Empty Data Test
**Steps:**
1. Try quick CSV export with no transactions

**Expected Result:**
- ❌ Alert: "❌ No transactions to export. Please add some transactions first."

## Browser Console Commands

To test programmatically, open browser console and try:

```javascript
// Test if export functions exist
console.log(typeof handleDirectPDFExport);

// Check axios configuration
console.log(axios.defaults.baseURL);

// Check authentication
console.log(localStorage.getItem('token'));
```

## Backend Console Logs

You should see logs like:
```
PDF export requested for sections: all
Calling exportImportService.exportData...
Starting export with format: pdf and options: {transactions=true, budgets=true, goals=true}
Current user: john_doe
Loaded 25 transactions
Loaded 5 budgets
Loaded 3 goals
Starting PDF generation...
PDF document opened successfully
Fonts and colors defined
PDF content added successfully, closing document...
PDF generation complete, size: 145678 bytes
PDF data generated, size: 145678 bytes
Sending PDF response with filename: budgetwise-financial-report-20251221-143045.pdf
```

## Common Issues & Solutions

### Issue: "Network Error"
**Solution:** 
- Check if backend is running: `http://localhost:8080/api/health`
- Verify CORS settings in backend
- Check firewall settings

### Issue: "Empty PDF/CSV received"
**Solution:**
- Check if user has data to export
- Verify user authentication
- Check backend logs for errors

### Issue: "File doesn't download"
**Solution:**
- Check browser download settings
- Try different browser
- Check if popup blocker is interfering
- Look for download in browser's download bar

### Issue: "Authentication failed"
**Solution:**
- Log out and log in again
- Check if token expired
- Verify token in localStorage: `localStorage.getItem('token')`

## Performance Benchmarks

Expected export times (approximate):
- **Quick CSV Export:** < 1 second (instant)
- **Full CSV Export:** 1-3 seconds (100-1000 records)
- **JSON Export:** 1-3 seconds
- **PDF Export:** 3-10 seconds depending on data volume
  - 0-50 transactions: ~3 seconds
  - 50-200 transactions: ~5 seconds
  - 200+ transactions: ~10 seconds

## Success Criteria

✅ All export formats download correctly  
✅ Filenames include timestamps  
✅ Files open in their respective applications  
✅ PDF has professional formatting  
✅ CSV can be imported to Excel/Sheets  
✅ JSON is valid and parseable  
✅ Error messages are clear and helpful  
✅ Loading states work properly  
✅ No console errors during export  
✅ Downloads appear in correct folder  

## Post-Test Verification

After testing, verify:
1. All downloaded files can be opened
2. Data in exports matches database
3. No errors in browser console
4. No errors in backend logs
5. Files have correct extensions
6. Timestamps are accurate
