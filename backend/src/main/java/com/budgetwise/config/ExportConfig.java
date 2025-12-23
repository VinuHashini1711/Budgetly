package com.budgetwise.config;

import lombok.Data;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.context.annotation.Configuration;

/**
 * Configuration class for export/import functionality
 * Maps export.* properties from application.properties
 */
@Configuration
@ConfigurationProperties(prefix = "export")
@Data
public class ExportConfig {
    
    /**
     * PDF Export Configuration
     */
    private Pdf pdf = new Pdf();
    
    /**
     * CSV Export Configuration
     */
    private Csv csv = new Csv();
    
    /**
     * JSON Export Configuration
     */
    private Json json = new Json();
    
    /**
     * Temporary directory for export files
     */
    private String tempDirectory = System.getProperty("java.io.tmpdir") + "/budgetwise-exports";
    
    @Data
    public static class Pdf {
        /**
         * Maximum number of transactions to include in PDF export
         */
        private int maxTransactions = 1000;
        
        /**
         * Maximum number of budgets to include in PDF export
         */
        private int maxBudgets = 100;
        
        /**
         * Maximum number of goals to include in PDF export
         */
        private int maxGoals = 50;
    }
    
    @Data
    public static class Csv {
        /**
         * CSV delimiter character
         */
        private String delimiter = ",";
        
        /**
         * Character encoding for CSV files
         */
        private String charset = "UTF-8";
    }
    
    @Data
    public static class Json {
        /**
         * Enable pretty printing for JSON export
         */
        private boolean prettyPrint = true;
    }
}
