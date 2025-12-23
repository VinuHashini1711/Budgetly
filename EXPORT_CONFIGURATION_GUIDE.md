# Export/Import System Configuration Guide

## Overview
The BudgetWise application includes a comprehensive export/import system that allows users to backup and restore their financial data in multiple formats (PDF, CSV, JSON).

## Components

### 1. Frontend Components

#### Export.js (`frontend/src/pages/Export.js`)
- **Location**: `frontend/src/pages/Export.js`
- **Purpose**: User interface for data export and import operations
- **Features**:
  - PDF export with customizable sections
  - CSV export for spreadsheet compatibility
  - JSON export for complete data backup
  - Import functionality for CSV and JSON files
  - Cloud backup integration (Google Drive, Dropbox)
  - Section-based export (transactions, budgets, goals, AI insights, etc.)
  - Theme-aware UI (light/dark mode)

#### Export.css (`frontend/src/styles/Export.css`)
- **Location**: `frontend/src/styles/Export.css`
- **Purpose**: Styling for export page
- **Features**:
  - Theme-aware styling (light/dark mode)
  - Modal styling for export/import dialogs
  - Card-based layout
  - Responsive design

### 2. Backend Components

#### ExportController.java
- **Location**: `backend/src/main/java/com/budgetwise/controller/ExportController.java`
- **Purpose**: REST API endpoints for export/import operations
- **Endpoints**:
  - `GET /api/export/pdf?sections={sections}` - Export data as PDF
  - `GET /api/export/csv?sections={sections}` - Export data as CSV
  - `GET /api/export/json?sections={sections}` - Export data as JSON
  - `POST /api/export/import` - Import data from file

#### ExportImportService.java
- **Location**: `backend/src/main/java/com/budgetwise/service/ExportImportService.java`
- **Purpose**: Core business logic for export/import operations
- **Features**:
  - PDF generation with iTextPDF library
  - CSV generation and parsing
  - JSON serialization/deserialization
  - Data validation and error handling
  - User-specific data filtering
  - Transaction-safe import operations

#### ExportConfig.java
- **Location**: `backend/src/main/java/com/budgetwise/config/ExportConfig.java`
- **Purpose**: Configuration class for export/import settings
- **Properties**: Maps `export.*` properties from application.properties

## Configuration

### Application Properties (`application.properties`)

```properties
# Multipart upload limits (for import functionality)
spring.servlet.multipart.max-file-size=10MB
spring.servlet.multipart.max-request-size=10MB
spring.servlet.multipart.enabled=true
spring.servlet.multipart.file-size-threshold=2KB
spring.servlet.multipart.location=${java.io.tmpdir}

# Export Configuration
export.pdf.max-transactions=1000
export.pdf.max-budgets=100
export.pdf.max-goals=50
export.csv.delimiter=,
export.csv.charset=UTF-8
export.json.pretty-print=true
export.temp-directory=${java.io.tmpdir}/budgetwise-exports
```

### Property Descriptions

#### Multipart Configuration
- **max-file-size**: Maximum file size for uploads (10MB)
- **max-request-size**: Maximum request size (10MB)
- **enabled**: Enable multipart file upload
- **file-size-threshold**: Threshold before writing to disk (2KB)
- **location**: Temporary directory for file uploads

#### PDF Export Configuration
- **export.pdf.max-transactions**: Maximum transactions to include (1000)
- **export.pdf.max-budgets**: Maximum budgets to include (100)
- **export.pdf.max-goals**: Maximum goals to include (50)

#### CSV Export Configuration
- **export.csv.delimiter**: CSV delimiter character (comma)
- **export.csv.charset**: Character encoding (UTF-8)

#### JSON Export Configuration
- **export.json.pretty-print**: Enable formatted JSON output (true)

#### General Export Configuration
- **export.temp-directory**: Temporary directory for export files

## Dependencies (`pom.xml`)

### Required Dependencies
```xml
<!-- PDF Export -->
<dependency>
    <groupId>com.itextpdf</groupId>
    <artifactId>itextpdf</artifactId>
    <version>5.5.13.4</version>
</dependency>

<!-- CSV Export -->
<dependency>
    <groupId>com.opencsv</groupId>
    <artifactId>opencsv</artifactId>
    <version>5.9</version>
</dependency>

<!-- Configuration Properties Support -->
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-configuration-processor</artifactId>
    <optional>true</optional>
</dependency>
```

## Export Formats

### 1. PDF Export
- **Format**: Professional PDF report
- **Features**:
  - Header with user info and generation timestamp
  - Financial summary cards (income, expenses, net balance, savings rate)
  - Expense pie chart with category breakdown
  - Monthly income vs expenses comparison table
  - Detailed transaction history table (up to 50 most recent)
  - Budget overview with progress indicators
  - Savings goals with visual progress bars
  - Footer with report metadata
- **Sections**: dashboard, transactions, budgets, goals, ai-insights, all

### 2. CSV Export
- **Format**: Comma-separated values
- **Structure**: Section-based with headers
- **Sections**:
  - Transactions: id, description, amount, category, date, type, paymentMethod, currency
  - Budgets: id, category, amount, startDate, endDate
  - Goals: id, goalName, category, targetAmount, currentAmount, deadline, priority, createdAt
- **Use Case**: Import into Excel, Google Sheets, or other spreadsheet applications

### 3. JSON Export
- **Format**: Structured JSON with metadata
- **Features**:
  - Export date timestamp
  - Username of exporter
  - Complete data arrays for transactions, budgets, and goals
  - Pretty-printed format (configurable)
- **Use Case**: Complete data backup, programmatic data access

## Import Functionality

### Supported Formats
- **CSV**: Section-based CSV files with headers
- **JSON**: Structured JSON files with data arrays

### Import Options
Users can select which data types to import:
- Transactions
- Budgets
- Goals

### Import Process
1. User selects a file (CSV or JSON)
2. System validates file format and size
3. User selects which sections to import
4. System parses and validates data
5. Data is saved to database (transaction-safe)
6. Result summary is displayed with counts

### Error Handling
- Invalid file format detection
- Empty file validation
- Data parsing error handling
- Database constraint validation
- User-friendly error messages

## Security

### Access Control
- All export/import operations require authentication
- User-specific data filtering (users can only export/import their own data)
- JWT token validation on all endpoints

### File Upload Security
- File size limits (10MB)
- File type validation (.csv, .json, .pdf)
- Secure temporary file handling
- Input sanitization and validation

## Usage Examples

### Export PDF (All Sections)
```javascript
GET /api/export/pdf?sections=all
```

### Export CSV (Transactions Only)
```javascript
GET /api/export/csv?sections=transactions
```

### Export PDF (Multiple Sections)
```javascript
GET /api/export/pdf?sections=transactions,budgets,goals
```

### Import Data
```javascript
POST /api/export/import
Content-Type: multipart/form-data

file: [CSV or JSON file]
options: {"transactions": true, "budgets": true, "goals": false}
```

## Testing

### Frontend Testing
1. Navigate to Export page
2. Test PDF export with different section combinations
3. Test CSV export
4. Test import with sample CSV/JSON files
5. Verify error handling with invalid files
6. Test cloud backup buttons

### Backend Testing
1. Test export endpoints with authenticated user
2. Verify generated PDF format and content
3. Verify CSV structure and data accuracy
4. Test JSON export with pretty-print option
5. Test import with various file formats
6. Verify error handling and validation
7. Test file size limits

## Troubleshooting

### Common Issues

#### 1. File Upload Fails
- **Cause**: File size exceeds limit
- **Solution**: Check `spring.servlet.multipart.max-file-size` property

#### 2. PDF Generation Error
- **Cause**: Missing iTextPDF dependency
- **Solution**: Verify `pom.xml` includes iTextPDF dependency and rebuild

#### 3. Import Fails with Parsing Error
- **Cause**: Invalid file format or structure
- **Solution**: Ensure file matches expected format (use exported file as template)

#### 4. Memory Issues with Large Exports
- **Cause**: Too many records in export
- **Solution**: Adjust max limits in application.properties

## Maintenance

### Regular Tasks
1. Monitor temporary export directory size
2. Clean up old temporary files
3. Review and adjust export limits based on usage
4. Update dependencies for security patches

### Configuration Updates
- Export limits can be adjusted in `application.properties`
- No code changes required for configuration updates
- Restart application after property changes

## Future Enhancements

### Planned Features
1. Direct cloud storage integration (Google Drive, Dropbox)
2. Scheduled automatic backups
3. Excel format support (.xlsx)
4. Custom report templates
5. Email export functionality
6. Batch export/import operations
7. Export history and versioning

## Support
For issues or questions, contact: vinuhashini17@gmail.com
